import { Chess } from 'chess.js';
import { fillDialogueEnglish, getDefaultCharacter, listDefaultCharacters } from './data/characters.js';
import { analyzePgn, analyzePositionProfile } from './lib/analyzer.js';
import { avatarSvg } from './lib/avatar.js';
import { botAdvantage, chooseBotMove, computeGameMood, playstyleLabel, staticEvalWhite } from './lib/bot.js';
import { coachLine, gradeMove } from './lib/coach.js';
import { analyzePosition, analyzeWithStockfish } from './lib/engine.js';
import { detectMoveEvents } from './lib/events.js';
import { PERSONALITIES, TRIGGERS, createDialogueManager, derivePersonality, dialogueText, humanizeTrigger, moodClass, moodLabel, normalizeDialogueTrigger, normalizeTriggerText, personalityLabel, resolveTrigger } from './lib/dialogue.js';
import { downloadJson, downloadText } from './lib/exporter.js';
import { getLanguage, initLanguage, setLanguage, t } from './lib/i18n.js';
import { loadCharacterPackage } from './lib/repository.js';
import { SAMPLE_PGN, buildGamePgn, parsePgnCollection, formatPgnSummary } from './lib/pgn.js';
import { ACTIVE_CHARACTER_KEY, MAX_SAVED_CHARACTERS, SAVED_CHARACTERS_KEY, createBundle, mergeSavedCharacters, normalizePack, parseBundle } from './lib/storage.js';
import './styles.css';

const app = document.querySelector('#app');
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
const PIECES = {
  w: { p: '♙', n: '♘', b: '♗', r: '♖', q: '♕', k: '♔' },
  b: { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚' }
};

const PGN_PLAYER_KEY = 'chessracter:pgn-player';
const CHAT_ENABLED_KEY = 'chessracter:chat-enabled';
const CHAT_TONE_KEY = 'chessracter:chat-tone';
const COACH_MODE_KEY = 'chessracter:coach-mode';

function readPref(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writePref(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
}

const state = {
  selectedId: 'vera',
  activePack: getDefaultCharacter('vera'),
  profile: getDefaultCharacter('vera').profile,
  chess: new Chess(),
  selectedSquare: null,
  lastMove: null,
  moves: [],
  chat: [],
  tab: 'dna',
  repoStatus: '',
  repoSource: 'bundled:local',
  uploadNote: '',
  analysis: null,
  analysisBusy: false,
  botThinking: false,
  opening: 'Unclassified opening',
  pgnSummary: null,
  previewDialogue: null,
  dialogueManager: createDialogueManager(getDefaultCharacter('vera').dialogues),
  playerName: 'Selim',
  playerHandle: String(readPref(PGN_PLAYER_KEY, '') || ''),
  traits: [],
  lang: initLanguage(),
  chatEnabled: readPref(CHAT_ENABLED_KEY, true) !== false,
  tone: readPref(CHAT_TONE_KEY, 'friendly') === 'trash' ? 'trash' : 'friendly',
  coachMode: readPref(COACH_MODE_KEY, false) === true,
  gameMood: 'focused',
  lastGrade: null,
  lastSpokenPly: -1,
  lastPlayerMoveAt: null,
  bubble: null
};
state.repoStatus = t('status.defaultLocal');
state.uploadNote = t('upload.defaultNote');

const CUSTOM_DIALOGUE_PREFIX = 'chessracter:custom-dialogues:';

function lang() { return getLanguage(); }

function localizedField(object, field) {
  if (!object) return '';
  if (lang() === 'en') return object[`${field}En`] || object[field] || '';
  return object[field] || object[`${field}En`] || '';
}

function readSavedCharacters() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED_CHARACTERS_KEY) || '[]');
    const saved = Array.isArray(raw) ? raw.filter((entry) => entry?.profile?.id) : [];
    // Migration: add English text/title/tagline to characters saved before the bilingual version.
    const normalized = saved.map(normalizePack).filter(Boolean);
    if (normalized.length && JSON.stringify(normalized) !== JSON.stringify(raw)) {
      try { localStorage.setItem(SAVED_CHARACTERS_KEY, JSON.stringify(normalized)); } catch { /* private mode or quota */ }
    }
    return normalized;
  } catch {
    return [];
  }
}

function writeSavedCharacters(list) {
  try { localStorage.setItem(SAVED_CHARACTERS_KEY, JSON.stringify(list)); } catch { /* private mode or quota */ }
}

function findSavedCharacter(id) {
  return readSavedCharacters().find((entry) => entry.profile.id === id) || null;
}

function saveAnalyzedCharacter(profile, dialogues) {
  const { games, ...savedProfile } = profile;
  const pack = { profile: savedProfile, dialogues: structuredClone(dialogues || []) };
  const saved = readSavedCharacters().filter((entry) => entry.profile.id !== savedProfile.id);
  saved.unshift(pack);
  writeSavedCharacters(saved.slice(0, MAX_SAVED_CHARACTERS));
  return pack;
}

function clearTraits() {
  state.traits = [];
}

function addTrait(personality) {
  if (!personality || !PERSONALITIES.includes(personality)) return;
  state.traits = [...state.traits.filter((item) => item !== personality), personality].slice(-4);
}

function activatePack(pack, { reset = true } = {}) {
  state.activePack = pack;
  state.profile = pack.profile;
  state.selectedId = pack.profile.id;
  state.previewDialogue = null;
  state.dialogueManager = createDialogueManager(pack.dialogues);
  clearTraits();
  try { localStorage.setItem(ACTIVE_CHARACTER_KEY, state.selectedId); } catch { /* private mode */ }
  if (reset) resetGame();
  else render();
}

function nextCharacterId(prefix) {
  return `${prefix}-${Date.now().toString(36)}`;
}

function readCustomDialogues(id) {
  try {
    const saved = localStorage.getItem(`${CUSTOM_DIALOGUE_PREFIX}${id}`);
    const list = saved ? JSON.parse(saved) : [];
    return Array.isArray(list) ? list.map(fillDialogueEnglish).map(normalizeDialogueTrigger) : [];
  } catch {
    return [];
  }
}

function saveCustomDialogues() {
  const custom = state.activePack.dialogues.filter((item) => item.id?.startsWith('custom-'));
  try { localStorage.setItem(`${CUSTOM_DIALOGUE_PREFIX}${state.selectedId}`, JSON.stringify(custom)); } catch { /* private mode or quota */ }
  const saved = readSavedCharacters();
  const entry = saved.find((item) => item.profile.id === state.selectedId);
  if (entry) {
    entry.dialogues = structuredClone(state.activePack.dialogues);
    writeSavedCharacters(saved);
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function pct(value) { return `${Math.round((value || 0) * 100)}%`; }
function titleCase(value = '') { return value.replaceAll('_', ' ').replace(/\b\w/g, (char) => char.toUpperCase()); }
function moveNumber() { return Math.ceil(state.moves.length / 2); }
function pieceName(piece) { return piece ? `${piece.color === 'w' ? (lang() === 'en' ? 'White' : 'Beyaz') : (lang() === 'en' ? 'Black' : 'Siyah')} ${piece.type.toUpperCase()}` : ''; }

function currentOpening() {
  const played = state.moves.map((move) => move.san).slice(0, 10);
  const known = state.profile.openingFingerprint?.find((entry) => {
    const tokens = (entry.moves || []).flatMap((line) => String(line).trim().split(/\s+/)).filter(Boolean);
    const overlap = Math.min(tokens.length, played.length);
    return overlap >= 2 && tokens.slice(0, overlap).join(' ') === played.slice(0, overlap).join(' ');
  });
  return known?.opening || (state.moves.length >= 2 ? 'Unclassified opening' : 'Opening not locked');
}

function baseContext(extra = {}) {
  const evalCp = state.analysis?.evalCp || 0;
  return {
    player: state.playerName,
    opponent: state.profile.name,
    opening: state.opening,
    move_number: moveNumber(),
    moveNumber: moveNumber(),
    last_move: state.lastMove?.san || '—',
    eval_diff: `${evalCp >= 0 ? '+' : ''}${(evalCp / 100).toFixed(2)}`,
    evalDiff: evalCp,
    moveHistorySan: state.moves.map((playedMove) => playedMove.san),
    lang: lang(),
    tone: state.tone,
    mood: state.gameMood,
    ...extra
  };
}

function setBubble(entry) {
  state.bubble = entry ? {
    rendered: entry.rendered,
    mood: entry.mood,
    trigger: entry.trigger,
    coach: Boolean(entry.coach),
    grade: entry.grade || null
  } : null;
}

function pushDialogue(trigger, extra = {}, force = false) {
  if (!state.chatEnabled) return null;
  const ply = state.moves.length;
  // At most one non-forced line per ply; cooldowns in the dialogue manager prevent spam.
  if (!force && state.lastSpokenPly === ply) return null;
  const chosen = state.dialogueManager.choose(trigger, baseContext(extra));
  if (!chosen && trigger === 'game_start') {
    const fallback = {
      id: 'system-start', trigger, mood: 'focused', moodLabel: moodLabel('focused'),
      moveNumber: 0, personality: 'calm', rendered: t('analyzer.startLine', { player: state.playerName })
    };
    state.chat.push(fallback);
    state.lastSpokenPly = ply;
    setBubble(fallback);
    addTrait('calm');
    return fallback;
  }
  if (!chosen) return null;
  state.chat.push(chosen);
  state.lastSpokenPly = ply;
  setBubble(chosen);
  addTrait(chosen.personality);
  if (state.chat.length > 8) state.chat.shift();
  return chosen;
}

function pushCoach(graded, move) {
  if (!state.coachMode) return null;
  const entry = {
    id: `coach-${Date.now()}`,
    trigger: 'coach',
    coach: true,
    grade: graded.grade,
    mood: state.gameMood,
    personality: 'calm',
    moveNumber: moveNumber(),
    rendered: coachLine(graded.grade, { last_move: move?.san || '—', name: state.profile.name })
  };
  state.chat.push(entry);
  if (state.chat.length > 8) state.chat.shift();
  setBubble(entry);
  return entry;
}

function resetGame({ speak = true } = {}) {
  state.chess = new Chess();
  state.selectedSquare = null;
  state.lastMove = null;
  state.moves = [];
  state.analysis = analyzePosition(state.chess);
  state.botThinking = false;
  state.opening = 'Opening not locked';
  state.dialogueManager.reset();
  state.chat = [];
  state.gameMood = 'focused';
  state.lastGrade = null;
  state.lastSpokenPly = -1;
  state.lastPlayerMoveAt = null;
  state.bubble = null;
  clearTraits();
  if (speak) pushDialogue('game_start', {}, true);
  render();
}

function afterMove(move, { evalBefore = null, thinkMs = null } = {}) {
  const before = evalBefore == null ? staticEvalWhite(state.chess) : evalBefore;
  state.lastMove = move;
  state.moves = state.chess.history({ verbose: true });
  state.analysis = analyzePosition(state.chess);
  state.opening = currentOpening();
  const afterEval = staticEvalWhite(state.chess);
  // Coach mode grades the player's own moves; the mood follows the real position.
  if (move.color === 'w') {
    const graded = gradeMove(before, afterEval);
    state.lastGrade = graded.grade;
    state.gameMood = computeGameMood({ chess: state.chess, profile: state.profile, lastGrade: state.lastGrade });
    pushCoach(graded, move);
  } else {
    state.gameMood = computeGameMood({ chess: state.chess, profile: state.profile, lastGrade: state.lastGrade });
  }
  const moves = state.moves;
  const specialLine = pushDialogue('special_move', {}, true);
  const sequenceStep = Math.min(moves.length, 3);
  const sequenceLine = pushDialogue('move_sequence', { sequenceStep }, true);
  const sameSideHistory = moves.filter((playedMove) => playedMove.color === move.color).map((playedMove) => playedMove.san);
  const plannedLine = pushDialogue('planned_sequence', { sequenceStep: sameSideHistory.length, moveHistorySan: sameSideHistory }, true);

  const events = detectMoveEvents({
    move,
    moves,
    beforeEval: before,
    afterEval,
    opening: state.opening,
    openingLocked: state.opening !== 'Opening not locked',
    botAdv: botAdvantage(state.chess),
    pieceCount: state.chess.board().flat().filter(Boolean).length,
    thinkMs: move.color === 'w' ? thinkMs : null
  });
  const spoken = [];
  for (const event of events) {
    if (pushDialogue(event.trigger, event.extra || {}, Boolean(event.force))) spoken.push(event.trigger);
  }
  if (state.chess.isGameOver()) {
    if (state.chess.isDraw() || state.chess.isStalemate()) {
      pushDialogue('draw', {}, true);
      pushDialogue('game_draw', {}, true);
    } else {
      pushDialogue(state.chess.turn() === 'w' ? 'game_loss' : 'game_win', {}, true);
    }
  } else if (!specialLine && !sequenceLine && !plannedLine && !spoken.length && moves.length >= 6 && moves.length % 6 === 0) {
    pushDialogue('idle_banter');
  }
  render();
  if (!state.chess.isGameOver() && state.chess.turn() === 'b') scheduleBotMove();
}

function scheduleBotMove() {
  if (state.botThinking) return;
  state.botThinking = true;
  render();
  window.setTimeout(() => {
    if (state.chess.isGameOver() || state.chess.turn() !== 'b') {
      state.botThinking = false;
      render();
      return;
    }
    // The bot plays in the style of the character: stats + PGN book decide the move.
    const candidate = chooseBotMove(state.chess, state.profile);
    if (!candidate) {
      state.botThinking = false;
      render();
      return;
    }
    try {
      const evalBefore = staticEvalWhite(state.chess);
      const move = state.chess.move({ from: candidate.from, to: candidate.to, promotion: candidate.promotion || 'q' });
      state.botThinking = false;
      afterMove(move, { evalBefore });
    } catch {
      state.botThinking = false;
      render();
    }
  }, 400);
}

function tryMove(square) {
  if (state.botThinking || state.chess.turn() !== 'w') return;
  const piece = state.chess.get(square);
  if (!state.selectedSquare) {
    if (piece?.color === state.chess.turn()) state.selectedSquare = square;
    render();
    return;
  }
  if (piece?.color === state.chess.turn()) {
    state.selectedSquare = square;
    render();
    return;
  }
  try {
    const evalBefore = staticEvalWhite(state.chess);
    const now = Date.now();
    const thinkMs = state.lastPlayerMoveAt == null ? null : now - state.lastPlayerMoveAt;
    const move = state.chess.move({ from: state.selectedSquare, to: square, promotion: 'q' });
    state.lastPlayerMoveAt = now;
    state.selectedSquare = null;
    afterMove(move, { evalBefore, thinkMs });
  } catch {
    state.selectedSquare = null;
    render();
  }
}

function boardMarkup() {
  const board = state.chess.board();
  return board.flatMap((row, rowIndex) => row.map((piece, colIndex) => {
    const square = `${String.fromCharCode(97 + colIndex)}${8 - rowIndex}`;
    const dark = (rowIndex + colIndex) % 2 === 1;
    const selected = state.selectedSquare === square;
    const last = state.lastMove && [state.lastMove.from, state.lastMove.to].includes(square);
    const glyph = piece ? PIECES[piece.color][piece.type] : '';
    return `<button class="board-square ${dark ? 'dark' : 'light'} ${selected ? 'selected' : ''} ${last ? 'last' : ''}" data-square="${square}" aria-label="${square} ${pieceName(piece)}"><span class="coord rank">${colIndex === 0 ? 8 - rowIndex : ''}</span><span class="piece ${piece?.color === 'w' ? 'white-piece' : 'black-piece'}">${glyph}</span><span class="coord file">${rowIndex === 7 ? String.fromCharCode(97 + colIndex) : ''}</span></button>`;
  })).join('');
}

function renderCharacterCard(profile, saved = false) {
  const mode = saved ? (lang() === 'en' ? 'SAVED DNA' : 'KAYITLI DNA') : profile.archetype === 'aggressive' ? (lang() === 'en' ? 'ATTACK MODE' : 'SALDIRI MODU') : (lang() === 'en' ? 'POSITIONAL MODE' : 'KONUM MODU');
  const code = saved ? 'ANALYSIS' : profile.id === 'vera' ? 'VORTEX / 01' : profile.id === 'selim' ? 'SELIM / 03' : 'QUIETUS / 02';
  const sharpness = profile.stats?.tacticalSharpness || 0;
  const tactLabel = lang() === 'en' ? 'tact.' : 'taktik';
  return `<button class="character-card ${profile.id === state.selectedId ? 'active' : ''}" data-character="${escapeHtml(profile.id)}" style="--accent:${escapeHtml(profile.accent || '#a8a8a8')}">
      <div class="character-card-top"><span class="status-dot"></span><span class="mono tiny">${mode}</span><span class="more">···</span></div>
      <div class="character-name">${escapeHtml(profile.name)}</div>
      <div class="character-title">${escapeHtml(localizedField(profile, 'title'))}</div>
      <div class="mini-signal"><span style="width:${Math.round(sharpness * 100)}%"></span></div>
      <div class="character-foot"><span>${code}</span><b>${pct(sharpness)} ${tactLabel}</b></div>
    </button>`;
}

function renderCharacterList() {
  const defaults = listDefaultCharacters().map((profile) => renderCharacterCard(profile));
  const saved = readSavedCharacters().map((entry) => renderCharacterCard(entry.profile, true));
  return [...defaults, ...saved].join('');
}

function renderStats(profile) {
  const stats = ['aggressiveness', 'tradePreference', 'blunderRate', 'tacticalSharpness'];
  return stats.map((key) => `<div class="stat-row"><div class="stat-copy"><div><span>${t(`stat.${key}`)}</span><b>${pct(profile.stats?.[key])}</b></div><small>${t(`stat.${key}Note`)}</small></div><div class="stat-bar"><span style="width:${pct(profile.stats?.[key])}"></span></div></div>`).join('');
}

function renderTraits() {
  if (!state.traits.length) return `<span class="trait-empty">${t('dna.personalityEmpty')}</span>`;
  return state.traits.map((trait) => `<span class="trait-chip" data-trait="${trait}">${escapeHtml(personalityLabel(trait))}</span>`).join('');
}

function renderDNA() {
  const profile = state.profile;
  const openings = (profile.openingFingerprint || []).slice(0, 4);
  return `<section class="inspector-card dna-card">
    <div class="card-heading"><div><span class="eyebrow">${t('dna.eyebrow')}</span><h2>${t('dna.title')}</h2></div><div class="dna-actions"><span class="live-chip"><i></i> ${t('dna.local')}</span>${findSavedCharacter(profile.id) ? `<button class="ghost-button" data-action="export-saved">${t('dna.export')}</button>` : ''}</div></div>
    <div class="dna-hero"><div class="dna-ring" style="--value:${Math.round((profile.stats?.tacticalSharpness || 0) * 100)}%"><div><strong>${pct(profile.stats?.tacticalSharpness)}</strong><span>${t('dna.tactics')}</span></div></div><div><h3>${escapeHtml(profile.name)}</h3><p>${escapeHtml(localizedField(profile, 'tagline'))}</p><span class="source-line">${escapeHtml(profile.source || 'local:pgn-analysis')}</span><span class="style-line">${t('dna.style')}: ${escapeHtml(t(`style.${playstyleLabel(profile.stats)}`))}</span></div></div>
    <div class="personality-row"><span class="studio-label">${t('dna.personality')}</span><div class="trait-list">${renderTraits()}</div></div>
    <div class="stats-list">${renderStats(profile)}</div>
    <div class="opening-strip"><div class="section-label"><span>${t('dna.openings')}</span><small>${profile.analyzedGames ? t('dna.gamesScanned', { count: profile.analyzedGames }) : t('dna.demoFingerprint')}</small></div>${openings.length ? openings.map((entry) => `<div class="opening-row"><span>${escapeHtml(entry.opening)}</span><b>${pct(entry.weight)}</b><div class="micro-bar"><i style="width:${pct(entry.weight)}"></i></div></div>`).join('') : `<div class="move-empty">${t('dna.noOpenings')}</div>`}</div>
  </section>`;
}

function triggerLabel(trigger, item = null) {
  // Custom triggers store their TR/EN display names; built-in triggers use the i18n dictionary.
  const labels = item?.triggerLabels;
  if (labels && typeof labels === 'object') {
    const label = lang() === 'en' ? labels.en || labels.tr : labels.tr || labels.en;
    if (label) return label;
  }
  const key = `trigger.${trigger}`;
  const translated = t(key);
  return translated === key ? titleCase(trigger) : translated;
}

function renderPersonalityOptions(selected = '') {
  return PERSONALITIES.map((id) => `<option value="${id}" ${selected === id ? 'selected' : ''}>${escapeHtml(personalityLabel(id))}</option>`).join('');
}

function renderDialogueList() {
  const custom = state.activePack.dialogues.filter((item) => item.id?.startsWith('custom-'));
  if (!custom.length) return `<div class="dialogue-empty">${t('studio.noLines')}</div>`;
  return custom.slice().reverse().map((item) => {
    const personality = derivePersonality(item);
    const conditions = [];
    if (item.conditions?.plannedMoves?.length) conditions.push(item.conditions.plannedMoves.join(' '));
    if (item.conditions?.lastMoveSan) conditions.push(item.conditions.lastMoveSan);
    if (item.conditions?.opening?.length) conditions.push(item.conditions.opening.join(', '));
    return `<article class="dialogue-item" data-dialogue-id="${escapeHtml(item.id)}">
      <div class="dialogue-item-top"><span class="event-tag">${escapeHtml(triggerLabel(item.trigger, item))}</span><span class="trait-chip small">${escapeHtml(personalityLabel(personality))}</span><button type="button" class="dialogue-delete" data-dialogue-delete="${escapeHtml(item.id)}">${t('studio.delete')}</button></div>
      <p>${escapeHtml(dialogueText(item, lang()))}</p>
      ${conditions.length ? `<small class="dialogue-condition">${escapeHtml(conditions.join(' · '))}</small>` : ''}
    </article>`;
  }).join('');
}

function renderDialogueStudio() {
  const current = state.previewDialogue;
  const previewPersonality = current?.personality ? `<span class="trait-chip small">${escapeHtml(personalityLabel(current.personality))}</span>` : '';
  const preview = current ? `<div class="preview-bubble ${moodClass(current.mood)}"><div class="bubble-meta"><span>${escapeHtml(moodLabel(current.mood) || 'focused')}</span><span>${escapeHtml(current.previewLabel || t('studio.previewTag'))}</span></div><p>${escapeHtml(current.rendered || current.text)}</p>${previewPersonality ? `<div class="bubble-foot">${previewPersonality}</div>` : ''}</div>` : `<div class="empty-preview"><span class="quote-mark">“</span><p>${t('studio.empty')}</p></div>`;
  const moods = ['focused', 'confident', 'cocky', 'sarcastic', 'panicked', 'tilted'];
  return `<section class="inspector-card studio-card"><div class="card-heading"><div><span class="eyebrow">${t('studio.eyebrow')}</span><h2>${t('studio.title')}</h2></div><button class="ghost-button" data-action="export-dialogues">${t('studio.export')}</button></div>
    <div class="studio-grid"><div class="preview-column"><div class="studio-label">${t('studio.preview')}</div>${preview}<div class="trigger-grid">${['tactical_hit', 'first_capture', 'castle', 'promotion', 'opening_recognized', 'blunder_opponent', 'critical_position', 'idle_banter'].map((trigger) => `<button class="trigger-button" data-preview-trigger="${trigger}">${escapeHtml(triggerLabel(trigger))}</button>`).join('')}</div><div class="studio-help"><b>${t('studio.howTitle')}</b><span>${t('studio.howBody')}</span></div><div class="studio-label lines-label">${t('studio.linesTitle')} <small>${state.activePack.dialogues.filter((item) => item.id?.startsWith('custom-')).length}</small></div><div class="dialogue-list">${renderDialogueList()}</div></div>
    <form class="dialogue-form" id="dialogue-form"><div class="studio-label">${t('studio.addTitle')}</div><div class="dialogue-templates"><span>${t('studio.quickStart')}</span><button type="button" class="trigger-button" data-dialogue-template="move">${t('tpl.move')}</button><button type="button" class="trigger-button" data-dialogue-template="plan">${t('tpl.plan')}</button><button type="button" class="trigger-button" data-dialogue-template="san">${t('tpl.san')}</button></div><label>${t('form.trigger')}<small>${t('form.triggerHint')}</small><input name="trigger" list="trigger-options" placeholder="${t('form.triggerPlaceholder')}" value="tactical_hit"/><datalist id="trigger-options">${TRIGGERS.map((trigger) => `<option value="${trigger}">${escapeHtml(triggerLabel(trigger))}</option>`).join('')}</datalist></label><label>${t('form.triggerEn')}<small>${t('form.triggerEnHint')}</small><input name="triggerEn" placeholder="${t('form.triggerEnPlaceholder')}" /></label><label>${t('form.opening')}<small>${t('form.openingHint')}</small><input name="opening" placeholder="${t('form.openingPlaceholder')}" /></label><label>${t('form.planned')}<small>${t('form.plannedHint')}</small><input name="plannedMoves" placeholder="${t('form.plannedPlaceholder')}" /></label><label>${t('form.san')}<small>${t('form.sanHint')}</small><input name="lastMoveSan" placeholder="${t('form.sanPlaceholder')}" /></label><div class="form-inline"><label>${t('form.mood')}<select name="mood">${moods.map((mood) => `<option value="${mood}">${escapeHtml(moodLabel(mood))}</option>`).join('')}</select></label><label>${t('form.sequence')}<select name="sequenceStep"><option value="">${t('form.sequenceNormal')}</option><option value="1">${t('form.sequenceStep', { n: 1 })}</option><option value="2">${t('form.sequenceStep', { n: 2 })}</option><option value="3">${t('form.sequenceStep', { n: 3 })}</option></select></label></div><label>${t('form.personality')}<small>${t('form.personalityHint')}</small><select name="personality"><option value="">${t('form.personalityAuto')}</option>${renderPersonalityOptions()}</select></label><label>${t('form.text')}<textarea name="text" rows="4" placeholder="${t('form.textPlaceholder')}"></textarea></label><label>${t('form.textEn')}<small>${t('form.textEnHint')}</small><textarea name="textEn" rows="2" placeholder="${t('form.textEnPlaceholder')}"></textarea></label><div class="form-foot"><span>${t('form.foot')}</span><button class="primary-button" type="submit">${t('form.submit')}</button></div></form></div>
    <div class="dialogue-count"><span>${t('studio.countLines', { count: state.activePack.dialogues.length })}</span><span>${t('studio.countCooldown')}</span><span>${t('studio.countSaved')}</span></div></section>`;
}

function renderBoardBubble() {
  const bubble = state.bubble;
  if (!bubble) return '';
  const visible = bubble.coach ? state.coachMode : state.chatEnabled;
  if (!visible) return '';
  return `<div class="board-bubble ${moodClass(bubble.mood)} ${bubble.coach ? 'coach' : ''}" style="--accent:${escapeHtml(state.profile.accent || '#8bbcc8')}" role="status" aria-live="polite"><span class="bubble-avatar">${avatarSvg(state.profile, { size: 40, mood: bubble.mood })}</span><div class="bubble-body"><div class="bubble-meta"><span>${bubble.coach ? t('coach.tag') : escapeHtml(state.profile.name)}</span><span>${escapeHtml(moodLabel(bubble.mood) || 'focused')}</span></div><p>${escapeHtml(bubble.rendered)}</p></div></div>`;
}

function renderChat() {
  const visibleEntries = state.chat.filter((entry) => state.chatEnabled || entry.coach);
  const emptyText = state.chatEnabled ? t('chat.empty') : state.coachMode ? t('coach.empty') : t('chat.offEmpty');
  const entries = visibleEntries.length ? visibleEntries : [{ rendered: emptyText, mood: state.gameMood, trigger: '', moveNumber: 0, placeholder: true }];
  return `<section class="chat-panel"><div class="chat-heading"><div><span class="eyebrow">${t('chat.eyebrow')}</span><h2>${escapeHtml(state.profile.name)}</h2></div><span class="chat-online ${state.chatEnabled ? '' : 'muted'}"><i></i> ${state.chatEnabled ? t('chat.online') : t('chat.muted')}</span></div><div class="chat-subtitle"><span class="avatar-mark">${avatarSvg(state.profile, { size: 23 })}</span><span>${escapeHtml(localizedField(state.profile, 'title'))}</span><span class="mood-chip ${moodClass(state.gameMood)}">${escapeHtml(moodLabel(state.gameMood))}</span></div><div class="chat-controls"><button type="button" class="chat-toggle ${state.chatEnabled ? 'on' : ''}" data-action="toggle-chat" aria-pressed="${state.chatEnabled}">${state.chatEnabled ? t('chat.toggleOn') : t('chat.toggleOff')}</button><div class="tone-switch" role="group" aria-label="${t('tone.label')}"><button type="button" class="${state.tone === 'friendly' ? 'active' : ''}" data-tone="friendly">${t('tone.friendly')}</button><button type="button" class="${state.tone === 'trash' ? 'active' : ''}" data-tone="trash">${t('tone.trash')}</button></div><button type="button" class="chat-toggle ${state.coachMode ? 'on' : ''}" data-action="toggle-coach" aria-pressed="${state.coachMode}">${state.coachMode ? t('coach.on') : t('coach.off')}</button></div><div class="chat-feed">${entries.map((entry) => `<article class="chat-entry ${moodClass(entry.mood)} ${entry.coach ? 'coach-entry' : ''}"><div class="entry-top"><span class="event-tag">${entry.placeholder ? '' : escapeHtml(entry.coach ? t('coach.tag') : triggerLabel(entry.trigger || 'event', entry))}</span><span class="entry-time">${entry.placeholder ? '' : entry.moveNumber ? t('chat.ply', { n: entry.moveNumber }) : t('chat.now')}</span></div><p>${escapeHtml(entry.rendered)}</p></article>`).join('')}</div><div class="chat-footer"><span class="voice-dot"></span><span>${t('chat.footer')}</span></div></section>`;
}

function renderMoveList() {
  const pairs = [];
  for (let i = 0; i < state.moves.length; i += 2) pairs.push({ no: i / 2 + 1, white: state.moves[i]?.san, black: state.moves[i + 1]?.san });
  return `<section class="move-card"><div class="card-heading compact"><div><span class="eyebrow">${t('moves.eyebrow')}</span><h2>${t('moves.title')}</h2></div><span class="mono tiny">${state.moves.length} ply</span></div><div class="move-list">${pairs.length ? pairs.map((pair) => `<div class="move-row"><span>${String(pair.no).padStart(2, '0')}</span><b>${pair.white || '—'}</b><b>${pair.black || '—'}</b></div>`).join('') : `<div class="move-empty">${t('moves.empty')}</div>`}</div></section>`;
}

function renderMain() {
  const profile = state.profile;
  const savedCount = readSavedCharacters().length;
  const openLabel = state.opening === 'Opening not locked' ? t('match.openingScan') : state.opening === 'Unclassified opening' ? t('match.unclassified') : escapeHtml(state.opening.toUpperCase());
  return `<div class="workspace"><aside class="sidebar"><div class="sidebar-header"><div><span class="eyebrow">${t('brand.tag')}</span><h1>Chessracter<span class="brand-dot">.</span></h1></div><div class="lang-switch" role="group" aria-label="${t('lang.label')}"><button type="button" class="${lang() === 'tr' ? 'active' : ''}" data-lang="tr">TR</button><button type="button" class="${lang() === 'en' ? 'active' : ''}" data-lang="en">EN</button></div></div><div class="sidebar-note"><span class="signal-bars"><i></i><i></i><i></i></span><div><b>${t('sidebar.localTitle')}</b><span>${t('sidebar.localNote')}</span></div></div><div class="sidebar-section"><div class="section-label"><span>${t('sidebar.characters')}</span><span class="mono tiny">${String(listDefaultCharacters().length + savedCount).padStart(2, '0')}</span></div><div class="character-list">${renderCharacterList()}</div>${savedCount ? `<div class="saved-tools"><button class="sample-button" data-action="export-all">${t('sidebar.exportAll', { count: savedCount })}</button></div>` : ''}<label class="sample-button import-button">${t('sidebar.import')}<input id="import-input" type="file" accept=".json,application/json"/></label></div><div class="sidebar-section upload-section"><div class="section-label"><span>${t('sidebar.newDna')}</span><span class="mono tiny">PGN</span></div><label class="player-field"><span>${t('upload.playerLabel')}</span><input id="pgn-player-input" type="text" autocomplete="off" spellcheck="false" placeholder="${t('upload.playerPlaceholder')}" value="${escapeHtml(state.playerHandle)}"/></label><label class="upload-drop" for="pgn-input"><input id="pgn-input" type="file" accept=".pgn,text/plain"/><span class="upload-icon">↑</span><b>${t('upload.title')}</b><small>${escapeHtml(state.uploadNote)}</small></label><button class="sample-button" data-action="load-sample">${t('upload.sample')} <span>↗</span></button></div><div class="sidebar-bottom"><div class="sync-state"><span class="sync-icon">↻</span><div><b>${t('sync.local')}</b><span>${escapeHtml(state.repoStatus)}</span></div></div><div class="sidebar-credits"><span>CHESSRACTER / MVP 0.1</span><span>EVREN READY</span></div></div></aside><main class="main-area"><header class="topbar"><div class="breadcrumb"><span>${t('topbar.workspace')}</span><b>/</b><strong>${t('topbar.liveMatch')}</strong></div><div class="top-actions"><span class="engine-status"><i></i> ${t('engine.ready')}</span><button class="ghost-button" data-action="reset">${t('action.newGame')}</button><button class="primary-button" data-action="export-profile">${t('action.exportCharacter')}</button></div></header><div class="content-grid"><section class="board-column"><div class="match-heading"><div><div class="eyebrow">${t('topbar.liveMatch')} / ${openLabel}</div><h2>${escapeHtml(profile.name)} <span>vs</span> ${t('match.you')}</h2><p>${escapeHtml(localizedField(profile, 'tagline'))}</p></div><div class="match-score"><span class="mono tiny">${t('match.eval')}</span><strong>${state.analysis ? `${state.analysis.evalCp >= 0 ? '+' : ''}${(state.analysis.evalCp / 100).toFixed(2)}` : '+0.00'}</strong><span class="eval-label">${t('match.evalNote')}</span></div></div><div class="board-frame">${renderBoardBubble()}<div class="board-shell"><div class="board-top-labels"><span></span>${['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((file) => `<span>${file}</span>`).join('')}</div><div class="board-body"><div class="board-ranks">${[8, 7, 6, 5, 4, 3, 2, 1].map((rank) => `<span>${rank}</span>`).join('')}</div><div class="chess-board">${boardMarkup()}</div></div></div><div class="board-caption"><span><i class="turn-dot"></i>${state.botThinking ? t('turn.thinking', { name: escapeHtml(state.profile.name) }) : state.chess.turn() === 'w' ? t('turn.you') : t('turn.bot')}</span><span class="mono tiny">FEN ${escapeHtml(state.chess.fen().slice(0, 23))}…</span></div></div><div class="board-actions"><button class="action-button" data-action="analyze"><span>◌</span> ${t('action.analyze')}</button><button class="action-button" data-action="export-pgn"><span>↓</span> ${t('action.exportPgn')}</button><button class="action-button" data-action="simulate" data-trigger="blunder_opponent"><span>◈</span> ${t('action.simulate')}</button><button class="action-button subtle" data-action="reset"><span>↺</span> ${t('action.reset')}</button></div>${renderMoveList()}</section><aside class="right-column">${renderChat()}<section class="analysis-card"><div class="card-heading compact"><div><span class="eyebrow">${t('candidates.eyebrow')}</span><h2>${t('candidates.title')}</h2></div><span class="mono tiny">MULTIPV ${state.analysis?.candidates?.length || 0}</span></div>${state.analysis?.candidates?.length ? `<div class="candidate-list">${state.analysis.candidates.slice(0, 4).map((candidate, index) => `<div class="candidate-row"><span class="candidate-rank">0${index + 1}</span><b>${candidate.san}</b><span class="candidate-score">${candidate.score.toFixed(2)}</span><span class="candidate-source">${candidate.source}</span></div>`).join('')}</div>` : `<div class="move-empty">${t('candidates.empty')}</div>`}</section></aside></div><div class="lower-area"><div class="tab-bar"><button class="tab ${state.tab === 'dna' ? 'active' : ''}" data-tab="dna">${t('tab.dna')} <span>01</span></button><button class="tab ${state.tab === 'studio' ? 'active' : ''}" data-tab="studio">${t('tab.studio')} <span>02</span></button><div class="tab-spacer"></div><span class="lower-note">${escapeHtml(state.pgnSummary || t('lower.note'))}</span></div>${state.tab === 'dna' ? renderDNA() : renderDialogueStudio()}</div></main></div>`;
}

function render() {
  document.documentElement.lang = lang();
  document.title = t('app.title');
  app.innerHTML = renderMain();
}

function hydrateCharacter(id) {
  const saved = findSavedCharacter(id);
  if (saved) {
    state.repoStatus = t('status.savedActive');
    state.repoSource = 'local:storage';
    activatePack(saved);
    return;
  }
  state.repoStatus = t('status.defaultLocal');
  render();
  loadCharacterPackage(id).then((pack) => {
    if (id !== state.selectedId) return;
    pack.dialogues = [...pack.dialogues, ...readCustomDialogues(id)];
    state.repoStatus = t('status.defaultLocal');
    state.repoSource = pack.source;
    activatePack(pack);
  });
}

function previewTrigger(trigger) {
  const previewManager = createDialogueManager(state.activePack.dialogues);
  const selected = previewManager.choose(trigger, baseContext({ moveNumber: Math.max(6, moveNumber()), evalDiff: 120 }));
  state.previewDialogue = selected || { mood: 'focused', rendered: t('studio.notFound', { trigger: triggerLabel(trigger) }), text: '' };
  render();
}

function handlePgnUpload(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const text = String(reader.result || '');
    const collection = parsePgnCollection(text);
    if (!collection.games.length) {
      state.uploadNote = t('status.uploadFailed');
      render();
      return;
    }
    const baseName = String(file.name || 'PGN').replace(/\.[^.]+$/, '').trim() || (lang() === 'en' ? 'PGN character' : 'PGN karakteri');
    const profile = analyzePgn(text, { id: nextCharacterId('imported'), name: baseName, accent: state.profile.accent }, { playerName: state.playerHandle });
    const player = profile.player || {};
    const book = profile.moveFingerprint?.length || 0;
    const noteKey = player.mode === 'input' ? 'status.uploadPlayer' : player.mode === 'auto' ? 'status.uploadAutoPlayer' : 'status.uploadAllMoves';
    const note = t(noteKey, { name: player.name || '', games: player.matchedGames || collection.games.length, white: player.whiteGames || 0, black: player.blackGames || 0, book });
    state.uploadNote = player.missingName ? `${t('status.uploadPlayerMissing', { name: player.missingName })} · ${note}` : note;
    if (collection.truncated) state.uploadNote = t('status.uploadFound', { summary: formatPgnSummary(collection), count: collection.totalDetected });
    const playerSummary = t(profile.analyzedGames === 1 ? 'pgn.summaryOne' : 'pgn.summary', { games: profile.analyzedGames, plies: profile.analyzedPlies });
    state.pgnSummary = player.mode === 'all'
      ? `${formatPgnSummary(collection)} · ${profile.analysisNotes.engine}`
      : `${player.name} · ${t(`player.rotation.${player.rotation}`)} · ${playerSummary} · ${profile.analysisNotes.engine}`;
    state.repoStatus = t('status.pgnSaved');
    state.repoSource = 'local:pgn-analysis';
    activatePack(saveAnalyzedCharacter(profile, state.activePack.dialogues));
  };
  reader.readAsText(file);
}

function errorLabel(error) {
  if (error === 'JSON okunamadı') return t('error.json');
  if (error === 'Geçerli karakter bulunamadı') return t('error.invalid');
  return error;
}

function handleCharacterImport(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const result = parseBundle(String(reader.result || ''));
    if (result.error) {
      state.repoStatus = t('status.importFailed', { error: errorLabel(result.error) });
      state.uploadNote = state.repoStatus;
      render();
      return;
    }
    const merged = mergeSavedCharacters(readSavedCharacters(), result.characters);
    writeSavedCharacters(merged.characters);
    const count = merged.added + merged.updated;
    state.repoStatus = merged.truncated ? t('status.importedTruncated', { count }) : t('status.imported', { count });
    state.uploadNote = state.repoStatus;
    const activeSaved = findSavedCharacter(state.selectedId);
    if (activeSaved) activatePack(activeSaved, { reset: false });
    else render();
  };
  reader.readAsText(file);
}

app.addEventListener('click', (event) => {
  const langButton = event.target.closest('[data-lang]')?.dataset.lang;
  if (langButton) {
    if (langButton !== lang()) {
      setLanguage(langButton);
      state.lang = lang();
      state.uploadNote = t('upload.defaultNote');
      state.previewDialogue = null;
      // Restart the live dialogue in the new language; keep the board and moves.
      state.chat = [];
      clearTraits();
      if (!state.chatEnabled) setBubble(null);
      pushDialogue('game_start', {}, true);
      render();
    }
    return;
  }
  const deleteId = event.target.closest('[data-dialogue-delete]')?.dataset.dialogueDelete;
  if (deleteId) {
    state.activePack.dialogues = state.activePack.dialogues.filter((item) => item.id !== deleteId);
    saveCustomDialogues();
    state.dialogueManager = createDialogueManager(state.activePack.dialogues);
    state.previewDialogue = null;
    render();
    return;
  }
  const template = event.target.closest('[data-dialogue-template]')?.dataset.dialogueTemplate;
  if (template) {
    const form = document.querySelector('#dialogue-form');
    if (!form) return;
    const values = {
      move: { trigger: 'move_sequence', plannedMoves: '', lastMoveSan: '', text: t('tpl.moveText') },
      plan: { trigger: 'planned_sequence', plannedMoves: 'd4 c3', lastMoveSan: '', text: t('tpl.planText') },
      san: { trigger: 'special_move', plannedMoves: '', lastMoveSan: 'Qh5+', text: t('tpl.sanText') }
    }[template];
    if (values) Object.entries(values).forEach(([name, value]) => { const field = form.elements.namedItem(name); if (field) field.value = value; });
    return;
  }
  const square = event.target.closest('[data-square]')?.dataset.square;
  if (square) return tryMove(square);
  const character = event.target.closest('[data-character]')?.dataset.character;
  if (character && character !== state.selectedId) {
    state.selectedId = character;
    state.previewDialogue = null;
    hydrateCharacter(character);
    return;
  }
  const tab = event.target.closest('[data-tab]')?.dataset.tab;
  if (tab) { state.tab = tab; render(); return; }
  const toneButton = event.target.closest('[data-tone]')?.dataset.tone;
  if (toneButton) {
    state.tone = toneButton === 'trash' ? 'trash' : 'friendly';
    writePref(CHAT_TONE_KEY, state.tone);
    render();
    return;
  }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'reset') return resetGame();
  if (action === 'toggle-chat') {
    state.chatEnabled = !state.chatEnabled;
    writePref(CHAT_ENABLED_KEY, state.chatEnabled);
    if (state.chatEnabled) {
      const last = [...state.chat].reverse().find((entry) => !entry.coach);
      if (last) setBubble(last);
    } else if (state.bubble && !state.bubble.coach) {
      setBubble(null);
    }
    render();
    return;
  }
  if (action === 'toggle-coach') {
    state.coachMode = !state.coachMode;
    writePref(COACH_MODE_KEY, state.coachMode);
    if (state.coachMode) {
      const lastEntry = [...state.chat].reverse().find((entry) => entry.coach);
      if (lastEntry) setBubble(lastEntry);
    } else if (state.bubble?.coach) {
      setBubble(null);
    }
    render();
    return;
  }
  if (action === 'export-pgn') {
    if (!state.moves.length) { state.repoStatus = t('status.pgnEmpty'); render(); return; }
    const pgn = buildGamePgn(state.moves, { white: state.playerName, black: state.profile.name });
    downloadText(`${state.profile.id || 'chessracter'}-game.pgn`, `${pgn.trim()}\n`, 'application/x-chess-pgn');
    state.repoStatus = t('status.pgnExported');
    render();
    return;
  }
  if (action === 'load-sample') {
    const profile = analyzePgn(SAMPLE_PGN, { id: nextCharacterId('sample'), name: lang() === 'en' ? 'Sample PGN' : 'Örnek PGN', accent: state.profile.accent });
    state.uploadNote = t('status.sampleNote');
    state.pgnSummary = t('status.sampleSummary');
    state.repoStatus = t('status.sampleSaved');
    state.repoSource = 'local:pgn-analysis';
    activatePack(saveAnalyzedCharacter(profile, state.activePack.dialogues));
    return;
  }
  if (action === 'analyze') {
    state.analysisBusy = true;
    render();
    const savePositionCharacter = (analysis, engineNote) => {
      state.analysis = analysis;
      state.analysisBusy = false;
      const positionName = `${t('analyzer.positionName')} ${state.moves.length ? `#${state.moves.length}` : t('analyzer.positionStart')}`;
      const profile = analyzePositionProfile(state.chess, analysis, {
        id: nextCharacterId('position'),
        name: positionName,
        accent: state.profile.accent
      });
      const pack = saveAnalyzedCharacter(profile, state.activePack.dialogues);
      state.repoStatus = engineNote || t('status.positionSaved');
      state.repoSource = 'local:position-analysis';
      state.uploadNote = t('status.positionNote', { engine: analysis.engine });
      activatePack(pack, { reset: false });
    };
    analyzeWithStockfish(state.chess).then((analysis) => {
      savePositionCharacter(analysis);
    }).catch(() => {
      savePositionCharacter(analyzePosition(state.chess), t('status.fallback'));
    });
    return;
  }
  if (action === 'simulate') { pushDialogue(event.target.closest('[data-action]')?.dataset.trigger || 'blunder_opponent', {}, true); render(); return; }
  if (action === 'export-profile' || action === 'export-saved') {
    const saved = action === 'export-saved' ? findSavedCharacter(state.selectedId) : null;
    const pack = saved || { profile: state.profile, dialogues: structuredClone(state.activePack.dialogues) };
    downloadJson(`${pack.profile.id || 'chessracter'}.chessracter.json`, createBundle([pack]));
    state.repoStatus = t('status.exportedOne');
    render();
    return;
  }
  if (action === 'export-all') {
    const saved = readSavedCharacters();
    if (!saved.length) { state.repoStatus = t('status.exportNone'); render(); return; }
    downloadJson('chessracter-kayitli-karakterler.json', createBundle(saved));
    state.repoStatus = t('status.exported', { count: saved.length });
    render();
    return;
  }
  if (action === 'export-dialogues') {
    downloadJson(`${state.profile.id || 'chessracter'}-dialogues.json`, { character: state.profile.name, dialogues: state.activePack.dialogues });
    state.repoStatus = t('status.exportedDialogues');
    render();
    return;
  }
  const preview = event.target.closest('[data-preview-trigger]')?.dataset.previewTrigger;
  if (preview) { previewTrigger(preview); return; }
});

app.addEventListener('input', (event) => {
  if (event.target.id !== 'pgn-player-input') return;
  state.playerHandle = event.target.value;
  writePref(PGN_PLAYER_KEY, String(event.target.value || '').trim());
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'pgn-input' && event.target.files?.[0]) handlePgnUpload(event.target.files[0]);
  if (event.target.id === 'import-input' && event.target.files?.[0]) {
    handleCharacterImport(event.target.files[0]);
    event.target.value = '';
  }
});

app.addEventListener('submit', (event) => {
  if (event.target.id !== 'dialogue-form') return;
  event.preventDefault();
  const form = new FormData(event.target);
  const text = String(form.get('text') || '').trim();
  if (!text) return;
  const triggerInput = String(form.get('trigger') || 'custom_event').trim() || 'custom_event';
  const triggerEn = String(form.get('triggerEn') || '').trim();
  const textEn = String(form.get('textEn') || '').trim();
  // Triggers are saved with their English key; the UI shows them in the selected language.
  const resolvedTrigger = resolveTrigger(triggerInput);
  let trigger = resolvedTrigger.trigger;
  let triggerLabels;
  if (resolvedTrigger.custom) {
    if (triggerEn) {
      trigger = normalizeTriggerText(triggerEn) || trigger;
      triggerLabels = { tr: triggerInput, en: triggerEn };
    } else if (triggerInput !== trigger) {
      triggerLabels = { tr: triggerInput, en: humanizeTrigger(trigger) };
    }
  }
  const opening = String(form.get('opening') || '').trim();
  const lastMoveSan = String(form.get('lastMoveSan') || '').trim();
  const plannedMoves = String(form.get('plannedMoves') || '').trim().split(/\s+/).filter(Boolean);
  const sequenceStep = String(form.get('sequenceStep') || '').trim();
  const personality = String(form.get('personality') || '').trim();
  const mood = String(form.get('mood') || 'focused');
  const conditions = {};
  if (opening) conditions.opening = [opening];
  if (sequenceStep) conditions.sequenceStep = Number(sequenceStep);
  if (lastMoveSan) conditions.lastMoveSan = lastMoveSan;
  if (plannedMoves.length) conditions.plannedMoves = plannedMoves;
  const newDialogue = {
    id: `custom-${Date.now()}`,
    trigger,
    ...(triggerLabels ? { triggerLabels } : {}),
    mood,
    priority: 8,
    cooldownMoves: sequenceStep ? 0 : 3,
    ...(personality ? { personality } : {}),
    ...(Object.keys(conditions).length ? { conditions } : {}),
    text,
    ...(textEn ? { textEn } : {})
  };
  state.activePack.dialogues.push(newDialogue);
  saveCustomDialogues();
  state.dialogueManager = createDialogueManager(state.activePack.dialogues);
  const derived = derivePersonality(newDialogue);
  state.previewDialogue = {
    mood,
    personality: derived,
    rendered: text.replace(/\{last_move\}/g, state.lastMove?.san || 'Qh5'),
    text
  };
  render();
});

state.analysis = analyzePosition(state.chess);
resetGame();
// Saved analysis characters restore offline; otherwise load the bundled Vera pack.
let initialCharacter = 'vera';
try { initialCharacter = localStorage.getItem(ACTIVE_CHARACTER_KEY) || 'vera'; } catch { /* private mode */ }
hydrateCharacter(findSavedCharacter(initialCharacter) ? initialCharacter : 'vera');
