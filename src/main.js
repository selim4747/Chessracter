import { Chess } from 'chess.js';
import { fillDialogueEnglish, getDefaultCharacter, listDefaultCharacters } from './data/characters.js';
import { analyzePgn, analyzePositionProfile } from './lib/analyzer.js';
import { avatarSvg } from './lib/avatar.js';
import { botAdvantage, chooseBotMove, chooseBotMoveFromCandidates, computeGameMood, difficultyEngineOptions, findBookMove, playstyleLabel, staticEvalWhite } from './lib/bot.js';
import { coachLine, gradeMove, gradeStockfishMove, summarizeGameReview } from './lib/coach.js';
import { analyzePosition, analyzeWithStockfish, cancelLowPriorityAnalysis, getEngineStatus, subscribeEngineStatus, warmupStockfish } from './lib/engine.js';
import { detectMoveEvents } from './lib/events.js';
import { PERSONALITIES, TRIGGERS, createDialogueManager, derivePersonality, dialogueText, humanizeTrigger, moodClass, moodLabel, normalizeDialogueTrigger, normalizeTriggerText, personalityLabel, resolveTrigger } from './lib/dialogue.js';
import { downloadJson, downloadText } from './lib/exporter.js';
import { getLanguage, initLanguage, setLanguage, t } from './lib/i18n.js';
import { loadCharacterPackage } from './lib/repository.js';
import { SAMPLE_PGN, buildGamePgn, parsePgnCollection, formatPgnSummary } from './lib/pgn.js';
import { detectOpeningFromMoves, lookupOpening } from './lib/openings.js';
import { fetchOnlinePgn, normalizeHandle } from './lib/online.js';
import { computeCapturedMaterial } from './lib/captured.js';
import { pieceSvg } from './lib/pieces.js';
import { createCloud, mergeHistory } from './lib/cloud.js';
import { playSound, soundForGameOver, soundForMove } from './lib/sound.js';
import { hapticForGameOver, hapticForMove, triggerHaptic } from './lib/haptics.js';
import { speakDialogue, stopSpeaking } from './lib/tts.js';
import { ACTIVE_CHARACTER_KEY, MAX_SAVED_CHARACTERS, SAVED_CHARACTERS_KEY, createBundle, mergeSavedCharacters, normalizePack, parseBundle } from './lib/storage.js';
import './styles.css';

const app = document.querySelector('#app');
const APP_VERSION = '1.4.0';
if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    const showUpdate = () => {
      if (!state.updateReady) { state.updateReady = true; render(); }
    };
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController) showUpdate();
    });
    navigator.serviceWorker.register('/sw.js').then((registration) => {
      if (registration.waiting && hadController) showUpdate();
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdate();
        });
      });
    }).catch(() => {});
  } else {
    // Keep Vite dev modules fresh; the offline cache is for production builds only.
    navigator.serviceWorker.getRegistrations?.().then((list) => list.forEach((registration) => registration.unregister())).catch(() => {});
  }
}

const PGN_PLAYER_KEY = 'chessracter:pgn-player';
const SCORES_KEY = 'chessracter:scores';
const SAVED_GAMES_KEY = 'chessracter:saved-games';
const DIFFICULTY_KEY = 'chessracter:difficulty';
const CLOCK_KEY = 'chessracter:clock-preset';
const CHAT_ENABLED_KEY = 'chessracter:chat-enabled';
const CHAT_TONE_KEY = 'chessracter:chat-tone';
const COACH_MODE_KEY = 'chessracter:coach-mode';
const SOUND_KEY = 'chessracter:sound-enabled';
const FLIP_KEY = 'chessracter:flip-board';
const COLOR_THEME_KEY = 'chessracter:color-theme';
const PLAYER_SIDE_KEY = 'chessracter:player-side';
const HAPTICS_KEY = 'chessracter:haptics-enabled';
const TTS_KEY = 'chessracter:tts-enabled';
const ONLINE_PLATFORM_KEY = 'chessracter:online-platform';
const BOARD_THEME_KEY = 'chessracter:board-theme';
const BOARD_THEMES = ['carbon', 'tournament', 'wood', 'midnight'];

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

function readScores() {
  try { return JSON.parse(localStorage.getItem(SCORES_KEY) || '{}') || {}; } catch { return {}; }
}
function writeScores(scores) { try { localStorage.setItem(SCORES_KEY, JSON.stringify(scores)); } catch { /* private mode */ } }
function readSavedGames() {
  try { const raw = JSON.parse(localStorage.getItem(SAVED_GAMES_KEY) || '[]'); return Array.isArray(raw) ? raw : []; } catch { return []; }
}
function writeSavedGames(list) { try { localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(list)); } catch { /* private mode */ } }

const state = {
  selectedId: 'vera',
  activePack: getDefaultCharacter('vera'),
  profile: getDefaultCharacter('vera').profile,
  chess: new Chess(),
  selectedSquare: null,
  pendingPromotion: null,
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
  engineStatus: getEngineStatus(),
  gameEpoch: 0,
  evalToken: 0,
  reviewToken: 0,
  gameReview: null,
  lastCoachEntry: null,
  pendingSlide: null,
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
  difficulty: readPref(DIFFICULTY_KEY, 'medium') || 'medium',
  hint: null,
  gameOverRecorded: false,
  clock: { enabled: false, preset: readPref(CLOCK_KEY, '5+3'), whiteMs: 300000, blackMs: 300000, inc: 0, runningSide: 'w', interval: null, timeoutWinner: null },
  savedGames: [],
  soundEnabled: readPref(SOUND_KEY, true) !== false,
  hapticsEnabled: readPref(HAPTICS_KEY, true) !== false,
  ttsEnabled: readPref(TTS_KEY, false) === true,
  onlinePlatform: readPref(ONLINE_PLATFORM_KEY, 'chesscom') === 'lichess' ? 'lichess' : 'chesscom',
  onlineBusy: false,
  cloudUser: null,
  cloudEmail: '',
  cloudBusy: false,
  cloudError: '',
  cloudNote: '',
  showSavedGames: false,
  drawerOpen: false,
  lastSpokenPly: -1,
  lastPlayerMoveAt: null,
  sidePref: ['w', 'b', 'random'].includes(readPref(PLAYER_SIDE_KEY, 'w')) ? readPref(PLAYER_SIDE_KEY, 'w') : 'w',
  playerSide: readPref(PLAYER_SIDE_KEY, 'w') === 'b' ? 'b' : 'w',
  viewPly: null,
  renamingCharacterId: null,
  confirmDeleteId: null,
  flipped: readPref(FLIP_KEY, false) === true,
  colorTheme: readPref(COLOR_THEME_KEY, true) !== false,
  boardTheme: BOARD_THEMES.includes(readPref(BOARD_THEME_KEY, 'carbon')) ? readPref(BOARD_THEME_KEY, 'carbon') : 'carbon',
  showMoreActions: false,
  updateReady: false,
  bubble: null
};
state.repoStatus = t('status.defaultLocal');
state.uploadNote = t('upload.defaultNote');
state.savedGames = readSavedGames();
const cloud = createCloud();

function sound(name) {
  if (state.soundEnabled) playSound(name);
}

function haptic(kind) {
  if (state.hapticsEnabled) triggerHaptic(kind);
}

function speakLine(text, mood = state.gameMood) {
  if (!state.ttsEnabled) return;
  speakDialogue(text, { lang: lang(), profile: state.profile, mood });
}

function cloudErrorText(error) {
  const message = String(error?.message || error || '');
  if (message.includes('Invalid login credentials')) return t('cloud.invalidCredentials');
  if (message.includes('already registered') || message.includes('already been registered')) return t('cloud.alreadyRegistered');
  if (message.includes('Email not confirmed')) return t('cloud.emailUnconfirmed');
  if (message.includes('Password should be at least')) return t('cloud.weakPassword');
  if (message.includes('Unable to fetch') || message.includes('Failed to fetch') || message.includes('fetch')) return t('cloud.network');
  return t('cloud.error', { message: message || 'unknown' });
}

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

function botSide() {
  return state.playerSide === 'w' ? 'b' : 'w';
}

function resolvePlayerSide(pref = state.sidePref) {
  if (pref === 'b') return 'b';
  if (pref === 'random') return Math.random() < 0.5 ? 'w' : 'b';
  return 'w';
}

function isViewingHistory() {
  return state.viewPly != null && state.viewPly < state.moves.length;
}

function getDisplayChess() {
  if (!isViewingHistory()) return state.chess;
  const replay = new Chess();
  for (let i = 0; i < state.viewPly; i += 1) {
    const m = state.moves[i];
    if (!m) break;
    try {
      replay.move({ from: m.from, to: m.to, promotion: m.promotion || 'q' });
    } catch {
      break;
    }
  }
  return replay;
}

function setViewPly(ply) {
  if (!state.moves.length) {
    state.viewPly = null;
    render();
    return;
  }
  const clamped = Math.max(0, Math.min(state.moves.length, Number(ply) || 0));
  state.viewPly = clamped >= state.moves.length ? null : clamped;
  state.selectedSquare = null;
  state.hint = null;
  render();
}

function renameSavedCharacter(id, nextName) {
  const clean = String(nextName || '').trim();
  if (!clean) return;
  const saved = readSavedCharacters();
  const target = saved.find((entry) => entry.profile.id === id);
  if (!target) return;
  target.profile.name = clean;
  writeSavedCharacters(saved);
  if (state.selectedId === id) {
    state.profile.name = clean;
    state.activePack.profile.name = clean;
  }
  state.renamingCharacterId = null;
  state.repoStatus = t('character.renamed', { name: clean });
  render();
}

function deleteSavedCharacter(id) {
  const saved = readSavedCharacters();
  const target = saved.find((entry) => entry.profile.id === id);
  if (!target) return;
  const remaining = saved.filter((entry) => entry.profile.id !== id);
  writeSavedCharacters(remaining);
  try { localStorage.removeItem(`${CUSTOM_DIALOGUE_PREFIX}${id}`); } catch { /* private mode */ }
  state.confirmDeleteId = null;
  if (state.renamingCharacterId === id) state.renamingCharacterId = null;
  state.repoStatus = t('character.deleted', { name: target.profile.name || id });
  if (state.selectedId === id) {
    state.selectedId = 'vera';
    hydrateCharacter('vera');
    return;
  }
  render();
}

function clearTraits() {
  state.traits = [];
}

function addTrait(personality) {
  if (!personality || !PERSONALITIES.includes(personality)) return;
  state.traits = [...state.traits.filter((item) => item !== personality), personality].slice(-4);
}

function activatePack(pack, { reset = true, keepGame = false } = {}) {
  state.activePack = pack;
  state.profile = pack.profile;
  state.selectedId = pack.profile.id;
  state.previewDialogue = null;
  state.pendingPromotion = null;
  state.viewPly = null;
  state.renamingCharacterId = null;
  state.confirmDeleteId = null;
  state.drawerOpen = false;
  state.dialogueManager = createDialogueManager(pack.dialogues);
  clearTraits();
  try { localStorage.setItem(ACTIVE_CHARACTER_KEY, state.selectedId); } catch { /* private mode */ }
  if (reset) {
    resetGame();
    return;
  }
  if (keepGame) {
    // Keep the board, clocks and history; the new opponent takes over the live game.
    state.chat = [];
    state.bubble = null;
    state.lastSpokenPly = state.moves.length;
    state.dialogueManager.reset();
    state.lastGrade = null;
    state.gameMood = computeGameMood({ chess: state.chess, profile: state.profile, lastGrade: null, botColor: botSide() });
    state.repoStatus = t('status.characterSwitched', { name: pack.profile.name });
    if (!state.chess.isGameOver() && !state.clock.timeoutWinner && state.chess.turn() === botSide() && !state.botThinking) {
      scheduleBotMove();
      return;
    }
  }
  render();
}

function effectiveProfile() {
  const profile = state.profile;
  const stats = { ...(profile.stats || {}) };
  if (state.difficulty === 'easy') {
    stats.blunderRate = Math.min(0.45, (stats.blunderRate || 0.03) * 2.2);
    stats.tacticalSharpness = Math.max(0.2, (stats.tacticalSharpness || 0.5) * 0.7);
  } else if (state.difficulty === 'hard') {
    stats.blunderRate = Math.max(0.005, (stats.blunderRate || 0.03) * 0.4);
    stats.tacticalSharpness = Math.min(0.99, (stats.tacticalSharpness || 0.5) * 1.25);
  }
  return { ...profile, stats };
}

function clockPresetMs(preset) {
  const [m, inc] = String(preset || '5+3').split('+');
  const minutes = Number(m) || 5;
  const increment = Number(inc || 0) || 0;
  return { whiteMs: minutes * 60000, blackMs: minutes * 60000, inc: increment * 1000 };
}

function updateClockDisplay() {
  const whiteEl = app.querySelector('[data-clock-side="w"]');
  const blackEl = app.querySelector('[data-clock-side="b"]');
  if (whiteEl) {
    whiteEl.textContent = `${t('clock.white')}: ${formatMs(state.clock.whiteMs)}`;
    whiteEl.classList.toggle('active', state.clock.runningSide === 'w');
  }
  if (blackEl) {
    blackEl.textContent = `${t('clock.black')}: ${formatMs(state.clock.blackMs)}`;
    blackEl.classList.toggle('active', state.clock.runningSide === 'b');
  }
}

function startClock() {
  stopClock();
  if (!state.clock.enabled) return;
  const preset = clockPresetMs(state.clock.preset);
  state.clock.whiteMs = preset.whiteMs;
  state.clock.blackMs = preset.blackMs;
  state.clock.inc = preset.inc;
  state.clock.runningSide = 'w';
  state.clock.timeoutWinner = null;
  state.clock.interval = window.setInterval(() => {
    if (!state.clock.enabled || state.chess.isGameOver() || state.clock.timeoutWinner) { stopClock(); return; }
    if (state.clock.runningSide === 'w') state.clock.whiteMs -= 1000;
    else state.clock.blackMs -= 1000;
    if (state.clock.whiteMs <= 0) { state.clock.whiteMs = 0; handleTimeout('w'); return; }
    if (state.clock.blackMs <= 0) { state.clock.blackMs = 0; handleTimeout('b'); return; }
    updateClockDisplay();
  }, 1000);
}

function stopClock() {
  if (state.clock.interval) { window.clearInterval(state.clock.interval); state.clock.interval = null; }
}

function handleTimeout(side) {
  stopClock();
  if (state.chess.isGameOver() || state.clock.timeoutWinner) return;
  state.clock.timeoutWinner = side === 'w' ? 'b' : 'w';
  state.pendingPromotion = null;
  state.gameOverRecorded = true;
  recordGameResultTimeout(side);
  sound('gameover');
  render();
}

function recordGameResultTimeout(losingSide) {
  const scores = readScores();
  const id = state.profile.id || 'unknown';
  scores[id] = scores[id] || { w: 0, l: 0, d: 0 };
  if (losingSide === state.playerSide) scores[id].l += 1; else scores[id].w += 1;
  writeScores(scores);
}

function recordGameResult() {
  const scores = readScores();
  const id = state.profile.id || 'unknown';
  scores[id] = scores[id] || { w: 0, l: 0, d: 0 };
  if (state.chess.isDraw() || state.chess.isStalemate()) scores[id].d += 1;
  else {
    const winner = state.chess.turn() === 'w' ? 'b' : 'w';
    if (winner === state.playerSide) scores[id].w += 1;
    else scores[id].l += 1;
  }
  writeScores(scores);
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

function currentEvalWhiteCp() {
  if (state.chess.isCheckmate()) {
    return state.chess.turn() === 'w' ? -10000 : 10000;
  }
  if (state.chess.isDraw() || state.chess.isStalemate()) return 0;
  if (state.analysis?.engine === 'stockfish.js-wasm' && state.analysis.fen === state.chess.fen() && typeof state.analysis.evalCp === 'number') {
    return state.chess.turn() === 'w' ? state.analysis.evalCp : -state.analysis.evalCp;
  }
  return staticEvalWhite(state.chess);
}

function currentEvalWhiteMate() {
  if (state.chess.isCheckmate()) return 0;
  if (state.analysis?.engine === 'stockfish.js-wasm' && state.analysis.fen === state.chess.fen() && state.analysis.evalMate != null) {
    return state.chess.turn() === 'w' ? state.analysis.evalMate : -state.analysis.evalMate;
  }
  return null;
}

function evalWhitePercent(cp) {
  if (cp >= 9000) return 100;
  if (cp <= -9000) return 0;
  return Math.max(4, Math.min(96, Math.round(50 + 46 * Math.tanh(cp / 450))));
}

function formatEvalLabel(cp, mate = null) {
  if (mate != null && mate !== 0) return `${mate > 0 ? '+' : '-'}M${Math.abs(mate)}`;
  if (cp >= 9000) return '+M';
  if (cp <= -9000) return '-M';
  return `${cp >= 0 ? '+' : ''}${(cp / 100).toFixed(2)}`;
}

function formatCandidateScore(candidate) {
  if (candidate?.mate != null && candidate.mate !== 0) {
    return `${candidate.mate > 0 ? '+' : '-'}M${Math.abs(candidate.mate)}`;
  }
  const value = Number(candidate?.score) || 0;
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}`;
}

function engineStatusLabel() {
  if (state.engineStatus === 'fallback') return t('match.evalNote');
  return t('engine.ready');
}

function updateAnalysisDisplay() {
  const cp = currentEvalWhiteCp();
  const mate = currentEvalWhiteMate();
  const label = formatEvalLabel(cp, mate);
  const pctWhite = evalWhitePercent(cp);
  const evalSource = state.analysis?.engine === 'stockfish.js-wasm' ? 'stockfish wasm' : t('match.evalNote');

  const scoreEl = app.querySelector('.match-score strong');
  if (scoreEl) scoreEl.textContent = label;
  const sourceEl = app.querySelector('.match-score .eval-label');
  if (sourceEl) sourceEl.textContent = evalSource;

  const barEl = app.querySelector('.eval-bar');
  if (barEl) {
    barEl.title = label;
    barEl.setAttribute('aria-label', `${t('eval.bar')}: ${label}`);
    const fill = barEl.querySelector('.eval-bar-fill');
    if (fill) fill.style.height = `${pctWhite}%`;
  }

  const card = app.querySelector('.analysis-card');
  if (card) {
    const countEl = card.querySelector('.card-heading .mono');
    if (countEl) countEl.textContent = `MULTIPV ${state.analysis?.candidates?.length || 0}`;
    const listWrap = card.querySelector('.candidate-list, .move-empty');
    if (listWrap) {
      const html = state.analysis?.candidates?.length
        ? `<div class="candidate-list">${state.analysis.candidates.slice(0, 4).map((candidate, index) => `<div class="candidate-row"><span class="candidate-rank">0${index + 1}</span><b>${escapeHtml(candidate.san)}</b><span class="candidate-score">${escapeHtml(formatCandidateScore(candidate))}</span><span class="candidate-source">${escapeHtml(candidate.source)}</span></div>`).join('')}</div>`
        : `<div class="move-empty">${t('candidates.empty')}</div>`;
      listWrap.outerHTML = html;
    }
  }

  const statusEl = app.querySelector('.engine-status');
  if (statusEl) {
    statusEl.innerHTML = `<i></i> ${escapeHtml(engineStatusLabel())}`;
  }
}

function refreshLiveEval() {
  if (state.chess.isGameOver() || state.botThinking) return;
  const fen = state.chess.fen();
  const epoch = state.gameEpoch;
  const token = ++state.evalToken;
  analyzeWithStockfish(state.chess, { depth: 9, multiPV: 4, movetime: 550, timeoutMs: 3500, priority: 'low' })
    .then((analysis) => {
      if (epoch !== state.gameEpoch || token !== state.evalToken || state.chess.fen() !== fen) return;
      state.analysis = analysis;
      updateAnalysisDisplay();
    })
    .catch(() => {
      // Quietly keep the local heuristic analysis when cancelled or offline.
    });
}

function currentOpening() {
  const played = state.moves.map((move) => move.san).slice(0, 14);
  const ecoMatch = detectOpeningFromMoves(played);
  if (ecoMatch?.opening) return ecoMatch.opening;
  const known = state.profile.openingFingerprint?.find((entry) => {
    const tokens = (entry.moves || []).flatMap((line) => String(line).trim().split(/\s+/)).filter(Boolean);
    const overlap = Math.min(tokens.length, played.length);
    return overlap >= 2 && tokens.slice(0, overlap).join(' ') === played.slice(0, overlap).join(' ');
  });
  return known?.opening || (state.moves.length >= 2 ? 'Unclassified opening' : 'Opening not locked');
}

function baseContext(extra = {}) {
  const evalCp = currentEvalWhiteCp();
  return {
    player: state.playerName,
    opponent: state.profile.name,
    opening: state.opening,
    move_number: moveNumber(),
    moveNumber: moveNumber(),
    last_move: state.lastMove?.san || '—',
    eval_diff: formatEvalLabel(evalCp),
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
  if (trigger !== 'game_start') speakLine(chosen.rendered, chosen.mood);
  return chosen;
}

function pushCoach(graded, move, { bestMove = '' } = {}) {
  if (!state.coachMode) return null;
  const entry = {
    id: `coach-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    trigger: 'coach',
    coach: true,
    grade: graded.grade,
    mood: state.gameMood,
    personality: 'calm',
    moveNumber: moveNumber(),
    rendered: coachLine(graded.grade, { last_move: move?.san || '—', name: state.profile.name, bestMove })
  };
  state.chat.push(entry);
  if (state.chat.length > 8) state.chat.shift();
  setBubble(entry);
  return entry;
}

function refineCoachWithStockfish(postAnalysis, postFen) {
  const pending = state.lastCoachEntry;
  if (!pending || pending.postFen !== postFen || !postAnalysis || postAnalysis.engine !== 'stockfish.js-wasm') return;
  state.lastCoachEntry = null;
  const evalAfterWhite = postAnalysis.fen && new Chess(postAnalysis.fen).turn() === 'w'
    ? postAnalysis.evalCp
    : -postAnalysis.evalCp;
  const graded = gradeStockfishMove({
    evalBeforeWhite: pending.evalBeforeWhite,
    evalAfterWhite,
    playedSan: pending.playedSan,
    bestSan: pending.bestSan,
    color: pending.color
  });
  state.lastGrade = graded.grade;
  state.gameMood = computeGameMood({ chess: state.chess, profile: state.profile, lastGrade: state.lastGrade, botColor: botSide() });
  const refinedText = coachLine(graded.grade, {
    last_move: pending.playedSan,
    name: state.profile.name,
    bestMove: pending.bestSan
  });
  const target = state.chat.find((item) => item.id === pending.entryId);
  if (target) {
    target.grade = graded.grade;
    target.rendered = refinedText;
  }
  if (state.bubble?.coach && state.bubble.rendered !== refinedText) {
    state.bubble.grade = graded.grade;
    state.bubble.rendered = refinedText;
  }
  render();
}

function movesReviewKey() {
  return state.moves.map((m) => m.san).join(' ');
}

function cancelGameReview() {
  state.reviewToken += 1;
  if (state.gameReview) {
    state.gameReview.busy = false;
    state.gameReview.cancelled = true;
  }
  render();
}

async function runFullStockfishReview() {
  if (!state.moves.length) return;
  const key = movesReviewKey();
  const epoch = state.gameEpoch;
  const token = ++state.reviewToken;
  const history = state.moves.slice();
  const total = history.length;

  state.gameReview = {
    key,
    busy: true,
    progress: 0,
    total,
    engine: 'stockfish.js-wasm',
    rows: [],
    summary: null,
    cancelled: false
  };
  render();

  const replay = new Chess();
  let usedStockfish = false;

  const evalForChess = async (position) => {
    if (position.isGameOver()) {
      const cpWhite = position.isCheckmate() ? (position.turn() === 'w' ? -10000 : 10000) : 0;
      return { evalWhite: cpWhite, bestMove: '—', engine: 'stockfish.js-wasm' };
    }
    try {
      const res = await analyzeWithStockfish(position, {
        depth: 9,
        multiPV: 1,
        movetime: 240,
        timeoutMs: 2600,
        priority: 'high'
      });
      usedStockfish = true;
      const evalWhite = position.turn() === 'w' ? res.evalCp : -res.evalCp;
      return { evalWhite, bestMove: res.bestMove || '—', engine: res.engine };
    } catch {
      const local = analyzePosition(position);
      return {
        evalWhite: staticEvalWhite(position),
        bestMove: local.bestMove || '—',
        engine: 'local-fallback'
      };
    }
  };

  let before = await evalForChess(replay);
  const rows = [];

  for (let i = 0; i < total; i += 1) {
    if (epoch !== state.gameEpoch || token !== state.reviewToken) return;
    const move = history[i];
    try {
      replay.move({ from: move.from, to: move.to, promotion: move.promotion || 'q' });
    } catch {
      break;
    }
    const after = await evalForChess(replay);
    if (epoch !== state.gameEpoch || token !== state.reviewToken) return;

    const graded = gradeStockfishMove({
      evalBeforeWhite: before.evalWhite,
      evalAfterWhite: after.evalWhite,
      playedSan: move.san,
      bestSan: before.bestMove,
      color: move.color
    });

    rows.push({
      i,
      san: move.san,
      color: move.color,
      grade: graded.grade,
      accuracy: graded.accuracy,
      cpLoss: graded.cpLoss,
      bestMove: before.bestMove,
      evalBefore: before.evalWhite,
      evalAfter: after.evalWhite
    });

    state.gameReview = {
      key,
      busy: i + 1 < total,
      progress: i + 1,
      total,
      engine: usedStockfish ? 'stockfish.js-wasm' : 'local-fallback',
      rows: rows.slice(),
      summary: summarizeGameReview(rows),
      cancelled: false
    };
    before = after;
    render();
  }

  if (epoch !== state.gameEpoch || token !== state.reviewToken) return;
  state.gameReview.busy = false;
  state.repoStatus = usedStockfish ? t('analysis.doneStockfish') : t('analysis.doneFallback');
  render();
}

function resetGame({ speak = true } = {}) {
  state.gameEpoch += 1;
  state.reviewToken += 1;
  state.gameReview = null;
  state.lastCoachEntry = null;
  state.pendingSlide = null;
  stopSpeaking();
  cancelLowPriorityAnalysis();
  state.playerSide = resolvePlayerSide(state.sidePref);
  state.flipped = state.playerSide === 'b';
  writePref(FLIP_KEY, state.flipped);
  state.chess = new Chess();
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.viewPly = null;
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
  state.hint = null;
  state.gameOverRecorded = false;
  state.clock.timeoutWinner = null;
  stopClock();
  if (state.clock.enabled) startClock();
  clearTraits();
  if (speak) pushDialogue('game_start', {}, true);
  render();
  if (state.chess.turn() === botSide()) scheduleBotMove();
  else refreshLiveEval();
}

function undoMove() {
  if (state.botThinking) return;
  const history = state.chess.history({ verbose: true });
  if (!history.length) return;
  if (state.playerSide === 'b' && history.length === 1) return;
  if (history.length >= 2 && history[history.length - 1].color === botSide()) {
    state.chess.undo();
    state.chess.undo();
  } else {
    state.chess.undo();
  }
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.viewPly = null;
  state.hint = null;
  state.moves = state.chess.history({ verbose: true });
  state.lastMove = state.moves.length ? state.moves[state.moves.length - 1] : null;
  state.analysis = analyzePosition(state.chess);
  state.opening = currentOpening();
  state.gameMood = computeGameMood({ chess: state.chess, profile: state.profile, lastGrade: state.lastGrade, botColor: botSide() });
  state.gameEpoch += 1;
  state.reviewToken += 1;
  state.gameReview = null;
  state.lastCoachEntry = null;
  state.pendingSlide = null;
  stopSpeaking();
  cancelLowPriorityAnalysis();
  state.gameOverRecorded = false;
  state.clock.timeoutWinner = null;
  render();
  if (!state.chess.isGameOver() && state.chess.turn() === botSide()) scheduleBotMove();
  else refreshLiveEval();
}

function showHint() {
  if (state.botThinking || state.chess.isGameOver()) return;
  const fen = state.chess.fen();
  const cached = state.analysis?.engine === 'stockfish.js-wasm' && state.analysis.fen === fen
    ? state.analysis.candidates?.[0]
    : null;
  if (cached?.from && cached?.to) {
    state.hint = { from: cached.from, to: cached.to, san: cached.san };
    render();
    return;
  }
  const epoch = state.gameEpoch;
  analyzeWithStockfish(state.chess, { depth: 10, multiPV: 3, movetime: 650, timeoutMs: 3500, priority: 'high' })
    .then((analysis) => {
      if (epoch !== state.gameEpoch || state.chess.fen() !== fen) return;
      state.analysis = analysis;
      const top = analysis.candidates?.[0];
      if (top?.from && top?.to) {
        state.hint = { from: top.from, to: top.to, san: top.san };
        render();
      }
    })
    .catch(() => {
      if (epoch !== state.gameEpoch || state.chess.fen() !== fen) return;
      const fallback = analyzePosition(state.chess).candidates?.[0];
      if (!fallback) return;
      state.hint = { from: fallback.from, to: fallback.to, san: fallback.san };
      render();
    });
}

function makeGameEntry({ source = 'manual' } = {}) {
  const white = state.playerSide === 'w' ? state.playerName : state.profile.name;
  const black = state.playerSide === 'w' ? state.profile.name : state.playerName;
  const pgn = `${buildGamePgn(state.moves, { white, black }).trim()}\n`;
  const result = state.chess.isDraw() || state.chess.isStalemate()
    ? '1/2-1/2'
    : state.chess.isGameOver() ? (state.chess.turn() === 'w' ? '0-1' : '1-0') : '*';
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date: new Date().toISOString(),
    pgn,
    white,
    black,
    result,
    characterId: state.profile.id || 'unknown',
    characterName: state.profile.name || '',
    source
  };
}

function pushSavedGameToCloud(entry) {
  if (!cloud.config.enabled || !state.cloudUser || !entry) return;
  cloud.saveGame(entry).catch((error) => {
    state.cloudError = cloudErrorText(error);
    render();
  });
}

function recordCompletedGame() {
  if (!state.moves.length) return null;
  const entry = makeGameEntry({ source: 'auto' });
  if (state.savedGames.some((game) => game.pgn === entry.pgn)) return null;
  state.savedGames = [entry, ...state.savedGames].slice(0, 100);
  writeSavedGames(state.savedGames);
  pushSavedGameToCloud(entry);
  return entry;
}

function saveCurrentGame() {
  if (!state.moves.length) { state.repoStatus = t('status.pgnEmpty'); render(); return; }
  const entry = makeGameEntry({ source: 'manual' });
  if (state.savedGames.some((game) => game.pgn === entry.pgn)) {
    state.repoStatus = t('status.gameAlreadySaved');
    render();
    return;
  }
  state.savedGames = [entry, ...state.savedGames].slice(0, 100);
  writeSavedGames(state.savedGames);
  pushSavedGameToCloud(entry);
  state.repoStatus = t('status.gameSaved');
  render();
}

function loadGame(id) {
  const entry = state.savedGames.find((g) => g.id === id);
  if (!entry) return;
  state.gameEpoch += 1;
  state.reviewToken += 1;
  state.gameReview = null;
  state.lastCoachEntry = null;
  state.pendingSlide = null;
  stopSpeaking();
  cancelLowPriorityAnalysis();
  stopClock();
  state.chess = new Chess();
  let loadFailed = false;
  try {
    state.chess.loadPgn(entry.pgn);
  } catch {
    state.chess = new Chess();
    loadFailed = true;
  }
  if (loadFailed) state.repoStatus = t('status.uploadFailed');
  const loadedAsBlack = entry.black === state.playerName && entry.white !== state.playerName;
  state.playerSide = loadedAsBlack ? 'b' : 'w';
  state.flipped = state.playerSide === 'b';
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.viewPly = null;
  state.hint = null;
  state.moves = state.chess.history({ verbose: true });
  state.lastMove = state.moves.length ? state.moves[state.moves.length - 1] : null;
  state.analysis = analyzePosition(state.chess);
  state.opening = currentOpening();
  state.gameMood = computeGameMood({ chess: state.chess, profile: state.profile, lastGrade: null, botColor: botSide() });
  state.gameOverRecorded = state.chess.isGameOver();
  state.clock.timeoutWinner = null;
  state.chat = [];
  state.lastSpokenPly = -1;
  state.bubble = null;
  clearTraits();
  pushDialogue('game_start', {}, true);
  if (state.clock.enabled) startClock();
  state.showSavedGames = false;
  render();
  if (!state.chess.isGameOver() && state.chess.turn() === botSide()) scheduleBotMove();
  else refreshLiveEval();
}

function deleteGame(id) {
  state.savedGames = state.savedGames.filter((g) => g.id !== id);
  writeSavedGames(state.savedGames);
  if (cloud.config.enabled && state.cloudUser) {
    cloud.deleteGame(id).catch((error) => { state.cloudError = cloudErrorText(error); render(); });
  }
  render();
}

async function syncCloudHistory({ silent = false } = {}) {
  if (!cloud.config.enabled) return;
  state.cloudBusy = true;
  state.cloudError = '';
  if (!silent) render();
  try {
    const active = await cloud.current();
    state.cloudUser = active?.user || null;
    if (!active) {
      state.cloudBusy = false;
      if (!silent) render();
      return;
    }
    const games = await cloud.listGames();
    const cloudIds = new Set(games.map((game) => game.id));
    const pending = state.savedGames.filter((game) => game.source !== 'cloud' && !cloudIds.has(game.id));
    for (const game of pending.slice(0, 100)) {
      try { await cloud.saveGame(game); } catch (error) { state.cloudError = cloudErrorText(error); break; }
    }
    state.savedGames = mergeHistory(state.savedGames, games);
    writeSavedGames(state.savedGames);
    state.cloudNote = t('cloud.synced', { count: games.length });
  } catch (error) {
    state.cloudError = cloudErrorText(error);
    if (error?.status === 401) state.cloudUser = null;
  }
  state.cloudBusy = false;
  render();
}

async function cloudAuth(mode, email, password) {
  state.cloudBusy = true;
  state.cloudError = '';
  state.cloudNote = '';
  render();
  try {
    if (mode === 'signup') {
      const result = await cloud.signUp(email, password);
      if (result.needsConfirmation) {
        state.cloudUser = null;
        state.cloudNote = t('cloud.checkEmail');
        state.cloudBusy = false;
        render();
        return;
      }
      state.cloudUser = result.session?.user || null;
    } else {
      const next = await cloud.signIn(email, password);
      state.cloudUser = next.user;
    }
    state.cloudBusy = false;
    await syncCloudHistory();
  } catch (error) {
    state.cloudError = cloudErrorText(error);
    state.cloudBusy = false;
    render();
  }
}

async function cloudSignOut() {
  state.cloudBusy = true;
  render();
  try { await cloud.signOut(); } catch { /* local sign-out still succeeds */ }
  state.cloudUser = null;
  state.cloudNote = '';
  state.cloudError = '';
  state.cloudBusy = false;
  render();
}

function afterMove(move, { evalBefore = null, thinkMs = null, sfBeforeWhite = null, sfBestSan = '', skipSlide = false } = {}) {
  const before = evalBefore == null ? staticEvalWhite(state.chess) : evalBefore;
  state.lastMove = move;
  state.viewPly = null;
  state.gameReview = null;
  state.reviewToken += 1;
  state.pendingSlide = skipSlide ? null : { from: move.from, to: move.to };
  sound(soundForMove(move));
  haptic(hapticForMove(move));
  state.moves = state.chess.history({ verbose: true });
  state.analysis = analyzePosition(state.chess);
  state.opening = currentOpening();
  const afterEval = staticEvalWhite(state.chess);
  // Coach mode grades the player's own moves immediately, then refines with Stockfish once available.
  if (move.color === state.playerSide) {
    const graded = state.playerSide === 'w'
      ? gradeMove(before, afterEval)
      : gradeMove(-before, -afterEval);
    state.lastGrade = graded.grade;
    state.gameMood = computeGameMood({ chess: state.chess, profile: state.profile, lastGrade: state.lastGrade, botColor: botSide() });
    const entry = pushCoach(graded, move, { bestMove: sfBestSan });
    state.lastCoachEntry = (entry && sfBeforeWhite != null)
      ? {
          entryId: entry.id,
          postFen: state.chess.fen(),
          evalBeforeWhite: sfBeforeWhite,
          bestSan: sfBestSan,
          playedSan: move.san,
          color: move.color
        }
      : null;
  } else {
    state.gameMood = computeGameMood({ chess: state.chess, profile: state.profile, lastGrade: state.lastGrade, botColor: botSide() });
  }
  const moves = state.moves;
  const specialLine = pushDialogue('special_move', {}, true);
  const sequenceStep = moves.length <= 3 ? moves.length : 0;
  const sequenceLine = sequenceStep ? pushDialogue('move_sequence', { sequenceStep }, true) : null;
  const sameSideHistory = moves.filter((playedMove) => playedMove.color === move.color).map((playedMove) => playedMove.san);
  const plannedLine = pushDialogue('planned_sequence', { sequenceStep: sameSideHistory.length, moveHistorySan: sameSideHistory }, true);

  const events = detectMoveEvents({
    move,
    moves,
    beforeEval: before,
    afterEval,
    opening: state.opening,
    openingLocked: state.opening !== 'Opening not locked',
    botAdv: botAdvantage(state.chess, botSide()),
    pieceCount: state.chess.board().flat().filter(Boolean).length,
    thinkMs: move.color === state.playerSide ? thinkMs : null,
    playerColor: state.playerSide
  });
  const spoken = [];
  for (const event of events) {
    if (pushDialogue(event.trigger, event.extra || {}, Boolean(event.force))) spoken.push(event.trigger);
  }
  if (state.chess.isGameOver()) {
    if (!state.gameOverRecorded) {
      state.gameOverRecorded = true;
      recordGameResult();
      recordCompletedGame();
    }
    stopClock();
    sound(soundForGameOver(state.chess));
    haptic(hapticForGameOver(state.chess));
    if (state.chess.isDraw() || state.chess.isStalemate()) {
      pushDialogue('draw', {}, true);
      pushDialogue('game_draw', {}, true);
    } else {
      const winner = state.chess.turn() === 'w' ? 'b' : 'w';
      pushDialogue(winner === botSide() ? 'game_win' : 'game_loss', {}, true);
    }
  } else {
    // Clock: add increment to mover, switch running side.
    if (state.clock.enabled && state.clock.runningSide) {
      const mover = move.color === 'w' ? 'w' : 'b';
      if (mover === 'w') state.clock.whiteMs += state.clock.inc;
      else state.clock.blackMs += state.clock.inc;
      state.clock.runningSide = move.color === 'w' ? 'b' : 'w';
    }
  }
  if (state.chess.isGameOver()) {
    // no idle
  } else if (!specialLine && !sequenceLine && !plannedLine && !spoken.length && moves.length >= 6 && moves.length % 6 === 0) {
    pushDialogue('idle_banter');
  }
  render();
  if (!state.chess.isGameOver() && state.chess.turn() === botSide()) scheduleBotMove();
  else if (!state.chess.isGameOver()) refreshLiveEval();
}

function scheduleBotMove() {
  if (state.botThinking || state.clock.timeoutWinner) return;
  state.botThinking = true;
  const epoch = state.gameEpoch;
  const fen = state.chess.fen();
  const profile = effectiveProfile();
  const difficulty = state.difficulty;
  const startedAt = Date.now();
  render();

  const applyCandidate = (candidate) => {
    if (epoch !== state.gameEpoch || state.chess.fen() !== fen || state.chess.isGameOver() || state.chess.turn() !== botSide() || state.clock.timeoutWinner) {
      state.botThinking = false;
      render();
      return;
    }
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
  };

  // If the character has an opening book move from PGN, play it naturally after a short pause.
  const book = findBookMove(state.chess, profile);
  if (book && Math.random() < 0.85) {
    window.setTimeout(() => applyCandidate(book), 320);
    return;
  }

  // Otherwise ask Stockfish WASM for top MultiPV candidates and let the character's DNA choose.
  const engineOpts = { ...difficultyEngineOptions(difficulty), priority: 'high' };
  analyzeWithStockfish(state.chess, engineOpts)
    .then((analysis) => {
      if (epoch !== state.gameEpoch || state.chess.fen() !== fen) return;
      refineCoachWithStockfish(analysis, fen);
      const candidate = chooseBotMoveFromCandidates(state.chess, profile, analysis.candidates, { difficulty });
      const wait = Math.max(0, 260 - (Date.now() - startedAt));
      window.setTimeout(() => applyCandidate(candidate), wait);
    })
    .catch(() => {
      if (epoch !== state.gameEpoch || state.chess.fen() !== fen) return;
      const candidate = chooseBotMove(state.chess, profile);
      const wait = Math.max(0, 260 - (Date.now() - startedAt));
      window.setTimeout(() => applyCandidate(candidate), wait);
    });
}

function commitPlayerMove(from, to, promotion = 'q', { evalBefore = null, thinkMs = null, skipSlide = false } = {}) {
  try {
    const preFen = state.chess.fen();
    const hasSfBefore = state.analysis?.engine === 'stockfish.js-wasm' && state.analysis.fen === preFen;
    const sfBeforeWhite = hasSfBefore
      ? (state.chess.turn() === 'w' ? state.analysis.evalCp : -state.analysis.evalCp)
      : null;
    const sfBestSan = hasSfBefore ? (state.analysis.bestMove || '') : '';
    const before = evalBefore == null ? staticEvalWhite(state.chess) : evalBefore;
    const now = Date.now();
    const move = state.chess.move({ from, to, promotion });
    state.lastPlayerMoveAt = now;
    state.selectedSquare = null;
    state.pendingPromotion = null;
    state.hint = null;
    afterMove(move, { evalBefore: before, thinkMs, sfBeforeWhite, sfBestSan, skipSlide });
  } catch {
    state.selectedSquare = null;
    state.pendingPromotion = null;
    render();
  }
}

function tryMove(square, { fromSquare = null, skipSlide = false } = {}) {
  if (state.botThinking || isViewingHistory() || state.chess.turn() !== state.playerSide || state.clock.timeoutWinner || state.pendingPromotion) return;
  const origin = fromSquare || state.selectedSquare;
  const piece = state.chess.get(square);
  if (!origin) {
    if (piece?.color === state.chess.turn()) {
      state.selectedSquare = square;
      updateBoardOnly();
    }
    return;
  }
  if (!fromSquare && piece?.color === state.chess.turn()) {
    state.selectedSquare = state.selectedSquare === square ? null : square;
    updateBoardOnly();
    return;
  }
  const legalFromSelected = state.chess.moves({ square: origin, verbose: true });
  const matching = legalFromSelected.filter((m) => m.to === square);
  if (!matching.length) {
    state.selectedSquare = null;
    updateBoardOnly();
    return;
  }
  const evalBefore = staticEvalWhite(state.chess);
  const now = Date.now();
  const thinkMs = state.lastPlayerMoveAt == null ? null : now - state.lastPlayerMoveAt;
  if (matching.some((m) => m.promotion)) {
    state.pendingPromotion = { from: origin, to: square, evalBefore, thinkMs, skipSlide };
    render();
    return;
  }
  commitPlayerMove(origin, square, 'q', { evalBefore, thinkMs, skipSlide });
}

function legalTargets() {
  if (!state.selectedSquare) return new Set();
  return new Set(state.chess.moves({ square: state.selectedSquare, verbose: true }).map((m) => m.to));
}

function boardMarkup() {
  const viewing = isViewingHistory();
  const displayChess = getDisplayChess();
  const board = displayChess.board();
  const legal = viewing ? new Set() : legalTargets();
  const hintFrom = viewing ? null : state.hint?.from;
  const hintTo = viewing ? null : state.hint?.to;
  const flipped = Boolean(state.flipped);
  const inCheck = displayChess.inCheck();
  const turn = displayChess.turn();
  const displayLastMove = viewing
    ? (state.viewPly > 0 ? state.moves[state.viewPly - 1] : null)
    : state.lastMove;
  const cells = [];
  for (let visualRow = 0; visualRow < 8; visualRow++) {
    for (let visualCol = 0; visualCol < 8; visualCol++) {
      const rowIndex = flipped ? 7 - visualRow : visualRow;
      const colIndex = flipped ? 7 - visualCol : visualCol;
      const piece = board[rowIndex][colIndex];
      const square = `${String.fromCharCode(97 + colIndex)}${8 - rowIndex}`;
      const dark = (rowIndex + colIndex) % 2 === 1;
      const selected = !viewing && state.selectedSquare === square;
      const last = displayLastMove && [displayLastMove.from, displayLastMove.to].includes(square);
      const isLegal = legal.has(square);
      const isHint = square === hintFrom || square === hintTo;
      const isKingInCheck = Boolean(inCheck && piece?.type === 'k' && piece.color === turn);
      const rankCoord = visualCol === 0 ? `<span class="coord rank">${8 - rowIndex}</span>` : '';
      const fileCoord = visualRow === 7 ? `<span class="coord file">${String.fromCharCode(97 + colIndex)}</span>` : '';
      const pieceHtml = piece ? `<span class="piece ${piece.color === 'w' ? 'white-piece' : 'black-piece'}">${pieceSvg(piece.color, piece.type)}</span>` : '';
      cells.push(`<button type="button" class="board-square ${dark ? 'dark' : 'light'} ${piece ? 'has-piece' : ''} ${selected ? 'selected' : ''} ${last ? 'last' : ''} ${isLegal ? 'legal' : ''} ${isHint ? 'hint' : ''} ${isKingInCheck ? 'in-check' : ''}" data-square="${square}" aria-label="${square} ${pieceName(piece)}">${rankCoord}${pieceHtml}${fileCoord}</button>`);
    }
  }
  return cells.join('');
}

function renderEvalBar() {
  const cp = currentEvalWhiteCp();
  const mate = currentEvalWhiteMate();
  const whitePct = evalWhitePercent(cp);
  const label = formatEvalLabel(cp, mate);
  return `<div class="eval-bar ${state.flipped ? 'flipped' : ''}" role="img" aria-label="${t('eval.bar')}: ${label}" title="${label}"><span class="eval-bar-fill" style="height:${whitePct}%"></span><i class="eval-bar-mid"></i></div>`;
}

function renderPlayerStrip(side, captured) {
  const isPlayer = side === state.playerSide;
  const label = isPlayer ? `${state.playerName} (${t('match.you')})` : state.profile.name;
  const pieceColor = side === 'w' ? 'b' : 'w';
  const pieces = side === 'w' ? captured.capturedByWhite : captured.capturedByBlack;
  const adv = side === 'w' ? captured.whiteAdvantage : captured.blackAdvantage;
  const isTurn = !state.chess.isGameOver() && !state.clock.timeoutWinner && getDisplayChess().turn() === side;
  const icons = pieces.map((type, idx) => {
    const samePrev = idx > 0 && pieces[idx - 1] === type;
    return `<span class="cap-piece ${samePrev ? 'stack' : ''}">${pieceSvg(pieceColor, type)}</span>`;
  }).join('');
  return `<div class="player-strip ${isTurn ? 'turn' : ''}" data-strip-side="${side}"><div class="strip-identity"><span class="strip-color ${side === 'w' ? 'w' : 'b'}" aria-hidden="true"></span><span class="strip-name">${escapeHtml(label)}</span></div><div class="captured-tray" aria-label="${t('captured.label')}">${icons}${adv ? `<span class="material-adv">+${adv}</span>` : ''}</div></div>`;
}

function renderBoardThemePicker() {
  return `<div class="board-theme-picker" role="group" aria-label="${t('boardTheme.label')}">${BOARD_THEMES.map((id) => `<button type="button" class="board-swatch swatch-${id} ${state.boardTheme === id ? 'active' : ''}" data-board-theme="${id}" title="${escapeHtml(t(`boardTheme.${id}`))}" aria-label="${escapeHtml(t(`boardTheme.${id}`))}" aria-pressed="${state.boardTheme === id}"></button>`).join('')}</div>`;
}

function renderPromotionPicker() {
  if (!state.pendingPromotion) return '';
  const options = ['q', 'r', 'b', 'n'];
  return `<div class="promotion-overlay" role="dialog" aria-modal="true" aria-label="${t('promotion.title')}"><div class="promotion-card"><div class="eyebrow">${t('promotion.title')}</div><div class="promotion-choices">${options.map((type) => `<button type="button" class="promotion-choice" data-promote="${type}" aria-label="${t(`piece.${type}`)}">${pieceSvg(state.playerSide, type)}<span>${t(`piece.${type}`)}</span></button>`).join('')}</div><button type="button" class="ghost-button" data-action="cancel-promotion">${t('promotion.cancel')}</button></div></div>`;
}

function formatCharacterScore(id) {
  const s = readScores()[id];
  if (!s || (s.w + s.l + s.d) === 0) return '';
  return `${s.w}${t('scoreboard.w')}·${s.l}${t('scoreboard.l')}·${s.d}${t('scoreboard.d')}`;
}

function renderCharacterCard(profile, saved = false) {
  const mode = saved ? (lang() === 'en' ? 'SAVED DNA' : 'KAYITLI DNA') : profile.archetype === 'aggressive' ? (lang() === 'en' ? 'ATTACK MODE' : 'SALDIRI MODU') : (lang() === 'en' ? 'POSITIONAL MODE' : 'KONUM MODU');
  const code = saved ? 'ANALYSIS' : profile.id === 'vera' ? 'VORTEX / 01' : profile.id === 'selim' ? 'SELIM / 03' : 'QUIETUS / 02';
  const sharpness = profile.stats?.tacticalSharpness || 0;
  const tactLabel = lang() === 'en' ? 'tact.' : 'taktik';
  const scoreBadge = formatCharacterScore(profile.id);
  const idAttr = escapeHtml(profile.id);
  const isRenaming = saved && state.renamingCharacterId === profile.id;
  const isDeleting = saved && state.confirmDeleteId === profile.id;
  const manageControls = saved
    ? (isDeleting
      ? `<div class="character-manage confirm"><span>${t('character.confirmDelete')}</span><button type="button" class="char-btn danger" data-character-confirm-delete="${idAttr}">${t('character.confirmYes')}</button><button type="button" class="char-btn" data-action="cancel-char-manage">${t('character.cancel')}</button></div>`
      : isRenaming
        ? `<form class="character-rename-form" data-rename-id="${idAttr}"><input type="text" name="name" value="${escapeHtml(profile.name)}" maxlength="40" required /><button type="submit" class="char-btn ok">${t('character.save')}</button><button type="button" class="char-btn" data-action="cancel-char-manage">×</button></form>`
        : `<div class="character-manage"><button type="button" class="char-icon-btn" data-character-rename="${idAttr}" title="${t('character.rename')}" aria-label="${t('character.rename')}">✎</button><button type="button" class="char-icon-btn danger" data-character-delete="${idAttr}" title="${t('character.delete')}" aria-label="${t('character.delete')}">✕</button></div>`)
    : '';
  return `<div class="character-card-wrap ${profile.id === state.selectedId ? 'active' : ''}" style="--accent:${escapeHtml(profile.accent || '#a8a8a8')}">
    <button type="button" class="character-card ${profile.id === state.selectedId ? 'active' : ''}" data-character="${idAttr}">
      <div class="character-card-top"><span class="status-dot"></span><span class="mono tiny">${mode}</span>${scoreBadge ? `<span class="char-score-pill">${escapeHtml(scoreBadge)}</span>` : '<span class="more">···</span>'}</div>
      <div class="character-name">${escapeHtml(profile.name)}</div>
      <div class="character-title">${escapeHtml(localizedField(profile, 'title'))}</div>
      <div class="mini-signal"><span style="width:${Math.round(sharpness * 100)}%"></span></div>
      <div class="character-foot"><span>${code}</span><b>${pct(sharpness)} ${tactLabel}</b></div>
    </button>${manageControls}
  </div>`;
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
    <div class="card-heading"><div><span class="eyebrow">${t('dna.eyebrow')}</span><h2>${t('dna.title')}</h2></div><div class="dna-actions"><span class="live-chip"><i></i> ${t('dna.local')}</span>${findSavedCharacter(profile.id) ? `<button type="button" class="ghost-button" data-action="export-saved">${t('dna.export')}</button>` : ''}</div></div>
    <div class="dna-hero"><div class="dna-ring" style="--value:${Math.round((profile.stats?.tacticalSharpness || 0) * 100)}%"><div><strong>${pct(profile.stats?.tacticalSharpness)}</strong><span>${t('dna.tactics')}</span></div></div><div><h3>${escapeHtml(profile.name)}</h3><p>${escapeHtml(localizedField(profile, 'tagline'))}</p><span class="source-line">${escapeHtml(profile.source || 'local:pgn-analysis')}</span><span class="style-line">${t('dna.style')}: ${escapeHtml(t(`style.${playstyleLabel(profile.stats)}`))}</span></div></div>
    <div class="personality-row"><span class="studio-label">${t('dna.personality')}</span><div class="trait-list">${renderTraits()}</div></div>
    <div class="stats-list">${renderStats(profile)}</div>
    <div class="opening-strip"><div class="section-label"><span>${t('dna.openings')}</span><small>${profile.analyzedGames ? t('dna.gamesScanned', { count: profile.analyzedGames }) : t('dna.demoFingerprint')}</small></div>${openings.length ? openings.map((entry) => { const info = lookupOpening(entry.opening); return `<div class="opening-row"><span>${escapeHtml(entry.opening)}${info ? ` <span class="mono tiny">${info.eco}</span>` : ''}</span><b>${pct(entry.weight)}</b><div class="micro-bar"><i style="width:${pct(entry.weight)}"></i></div></div>`; }).join('') : `<div class="move-empty">${t('dna.noOpenings')}</div>`}</div>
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
  return `<section class="inspector-card studio-card"><div class="card-heading"><div><span class="eyebrow">${t('studio.eyebrow')}</span><h2>${t('studio.title')}</h2></div><button type="button" class="ghost-button" data-action="export-dialogues">${t('studio.export')}</button></div>
    <div class="studio-grid"><div class="preview-column"><div class="studio-label">${t('studio.preview')}</div>${preview}<div class="trigger-grid">${['tactical_hit', 'first_capture', 'castle', 'promotion', 'opening_recognized', 'blunder_opponent', 'critical_position', 'idle_banter'].map((trigger) => `<button type="button" class="trigger-button" data-preview-trigger="${trigger}">${escapeHtml(triggerLabel(trigger))}</button>`).join('')}</div><div class="studio-help"><b>${t('studio.howTitle')}</b><span>${t('studio.howBody')}</span></div><div class="studio-label lines-label">${t('studio.linesTitle')} <small>${state.activePack.dialogues.filter((item) => item.id?.startsWith('custom-')).length}</small></div><div class="dialogue-list">${renderDialogueList()}</div></div>
    <form class="dialogue-form" id="dialogue-form"><div class="studio-label">${t('studio.addTitle')}</div><div class="dialogue-templates"><span>${t('studio.quickStart')}</span><button type="button" class="trigger-button" data-dialogue-template="move">${t('tpl.move')}</button><button type="button" class="trigger-button" data-dialogue-template="plan">${t('tpl.plan')}</button><button type="button" class="trigger-button" data-dialogue-template="san">${t('tpl.san')}</button></div><label>${t('form.trigger')}<small>${t('form.triggerHint')}</small><input name="trigger" list="trigger-options" placeholder="${t('form.triggerPlaceholder')}" value="tactical_hit"/><datalist id="trigger-options">${TRIGGERS.map((trigger) => `<option value="${trigger}">${escapeHtml(triggerLabel(trigger))}</option>`).join('')}</datalist></label><label>${t('form.triggerEn')}<small>${t('form.triggerEnHint')}</small><input name="triggerEn" placeholder="${t('form.triggerEnPlaceholder')}" /></label><label>${t('form.opening')}<small>${t('form.openingHint')}</small><input name="opening" placeholder="${t('form.openingPlaceholder')}" /></label><label>${t('form.planned')}<small>${t('form.plannedHint')}</small><input name="plannedMoves" placeholder="${t('form.plannedPlaceholder')}" /></label><label>${t('form.san')}<small>${t('form.sanHint')}</small><input name="lastMoveSan" placeholder="${t('form.sanPlaceholder')}" /></label><div class="form-inline"><label>${t('form.mood')}<select name="mood">${moods.map((mood) => `<option value="${mood}">${escapeHtml(moodLabel(mood))}</option>`).join('')}</select></label><label>${t('form.sequence')}<select name="sequenceStep"><option value="">${t('form.sequenceNormal')}</option><option value="1">${t('form.sequenceStep', { n: 1 })}</option><option value="2">${t('form.sequenceStep', { n: 2 })}</option><option value="3">${t('form.sequenceStep', { n: 3 })}</option></select></label></div><label>${t('form.personality')}<small>${t('form.personalityHint')}</small><select name="personality"><option value="">${t('form.personalityAuto')}</option>${renderPersonalityOptions()}</select></label><label>${t('form.text')}<textarea name="text" rows="4" placeholder="${t('form.textPlaceholder')}"></textarea></label><label>${t('form.textEn')}<small>${t('form.textEnHint')}</small><textarea name="textEn" rows="2" placeholder="${t('form.textEnPlaceholder')}"></textarea></label><div class="form-foot"><span>${t('form.foot')}</span><button class="primary-button" type="submit">${t('form.submit')}</button></div></form></div>
    <div class="dialogue-count"><span>${t('studio.countLines', { count: state.activePack.dialogues.length })}</span><span>${t('studio.countCooldown')}</span><span>${t('studio.countSaved')}</span></div></section>`;
}

function renderBoardBubble() {
  const bubble = state.bubble;
  if (!bubble) return '';
  const visible = bubble.coach ? state.coachMode : state.chatEnabled;
  if (!visible) return '';
  return `<div class="board-bubble ${moodClass(bubble.mood)} ${bubble.coach ? 'coach' : ''}" style="--accent:${escapeHtml(state.profile.accent || '#8bbcc8')}" role="status" aria-live="polite"><span class="bubble-avatar">${avatarSvg(state.profile, { size: 40, mood: bubble.mood })}</span><div class="bubble-body"><div class="bubble-meta"><span>${bubble.coach ? t('coach.tag') : escapeHtml(state.profile.name)}</span><span>${escapeHtml(moodLabel(bubble.mood) || 'focused')}</span></div><p>${escapeHtml(bubble.rendered)}</p></div><button type="button" class="bubble-close" data-action="dismiss-bubble" aria-label="${t('bubble.close')}" title="${t('bubble.close')}">×</button></div>`;
}

function renderChat() {
  const visibleEntries = state.chat.filter((entry) => state.chatEnabled || entry.coach);
  const emptyText = state.chatEnabled ? t('chat.empty') : state.coachMode ? t('coach.empty') : t('chat.offEmpty');
  const entries = visibleEntries.length ? visibleEntries : [{ rendered: emptyText, mood: state.gameMood, trigger: '', moveNumber: 0, placeholder: true }];
  return `<section class="chat-panel"><div class="chat-heading"><div><span class="eyebrow">${t('chat.eyebrow')}</span><h2>${escapeHtml(state.profile.name)}</h2></div><span class="chat-online ${state.chatEnabled ? '' : 'muted'}"><i></i> ${state.chatEnabled ? t('chat.online') : t('chat.muted')}</span></div><div class="chat-subtitle"><span class="avatar-mark">${avatarSvg(state.profile, { size: 23 })}</span><span>${escapeHtml(localizedField(state.profile, 'title'))}</span><span class="mood-chip ${moodClass(state.gameMood)}">${escapeHtml(moodLabel(state.gameMood))}</span></div><div class="chat-controls"><button type="button" class="chat-toggle ${state.chatEnabled ? 'on' : ''}" data-action="toggle-chat" aria-pressed="${state.chatEnabled}">${state.chatEnabled ? t('chat.toggleOn') : t('chat.toggleOff')}</button><div class="tone-switch" role="group" aria-label="${t('tone.label')}"><button type="button" class="${state.tone === 'friendly' ? 'active' : ''}" data-tone="friendly">${t('tone.friendly')}</button><button type="button" class="${state.tone === 'trash' ? 'active' : ''}" data-tone="trash">${t('tone.trash')}</button></div><button type="button" class="chat-toggle ${state.coachMode ? 'on' : ''}" data-action="toggle-coach" aria-pressed="${state.coachMode}">${state.coachMode ? t('coach.on') : t('coach.off')}</button><button type="button" class="chat-toggle ${state.ttsEnabled ? 'on' : ''}" data-action="toggle-tts" aria-pressed="${state.ttsEnabled}">🗣 ${state.ttsEnabled ? t('tts.on') : t('tts.off')}</button></div><div class="chat-feed">${entries.map((entry) => `<article class="chat-entry ${moodClass(entry.mood)} ${entry.coach ? 'coach-entry' : ''}"><div class="entry-top"><span class="event-tag">${entry.placeholder ? '' : escapeHtml(entry.coach ? t('coach.tag') : triggerLabel(entry.trigger || 'event', entry))}</span><span class="entry-time">${entry.placeholder ? '' : entry.moveNumber ? t('chat.ply', { n: entry.moveNumber }) : t('chat.now')}</span></div><p>${escapeHtml(entry.rendered)}</p></article>`).join('')}</div><div class="chat-footer"><span class="voice-dot"></span><span>${t('chat.footer')}</span></div></section>`;
}

function renderMoveList() {
  const total = state.moves.length;
  const activePly = state.viewPly == null ? total : state.viewPly;
  const pairs = [];
  for (let i = 0; i < total; i += 2) {
    pairs.push({
      no: i / 2 + 1,
      white: state.moves[i]?.san,
      whitePly: i + 1,
      black: state.moves[i + 1]?.san,
      blackPly: i + 2
    });
  }
  const controls = total ? `<div class="replay-controls" role="group" aria-label="${t('moves.title')}"><button type="button" class="replay-btn" data-replay="first" title="${t('replay.first')}" ${activePly <= 0 ? 'disabled' : ''}>|&lt;</button><button type="button" class="replay-btn" data-replay="prev" title="${t('replay.prev')}" ${activePly <= 0 ? 'disabled' : ''}>&lt;</button><button type="button" class="replay-btn" data-replay="next" title="${t('replay.next')}" ${activePly >= total ? 'disabled' : ''}>&gt;</button><button type="button" class="replay-btn" data-replay="live" title="${t('replay.live')}" ${activePly >= total ? 'disabled' : ''}>&gt;|</button></div>` : `<span class="mono tiny">0 ply</span>`;
  return `<section class="move-card"><div class="card-heading compact"><div><span class="eyebrow">${t('moves.eyebrow')}</span><h2>${t('moves.title')}</h2></div>${controls}</div><div class="move-list">${pairs.length ? pairs.map((pair) => `<div class="move-row"><span>${String(pair.no).padStart(2, '0')}</span><button type="button" class="move-ply ${activePly === pair.whitePly ? 'active' : ''}" data-view-ply="${pair.whitePly}">${escapeHtml(pair.white || '—')}</button>${pair.black ? `<button type="button" class="move-ply ${activePly === pair.blackPly ? 'active' : ''}" data-view-ply="${pair.blackPly}">${escapeHtml(pair.black)}</button>` : '<span class="move-ply-empty">—</span>'}</div>`).join('') : `<div class="move-empty">${t('moves.empty')}</div>`}</div></section>`;
}

function formatMs(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function renderSidePicker() {
  const opts = [
    { id: 'w', icon: '♔', label: t('side.w') },
    { id: 'random', icon: '⇄', label: t('side.random') },
    { id: 'b', icon: '♚', label: t('side.b') }
  ];
  return `<span class="clock-side" role="group" aria-label="${t('side.label')}">${t('side.label')}: ${opts.map((opt) => `<button type="button" class="trigger-button ${state.sidePref === opt.id ? 'active' : ''}" data-action="set-side" data-side="${opt.id}" aria-pressed="${state.sidePref === opt.id}">${opt.icon} ${opt.label}</button>`).join('')}</span>`;
}

function renderClock() {
  if (!state.clock.enabled) {
    return `<div class="clock-bar"><button type="button" class="action-button subtle" data-action="toggle-clock"><span>⏱</span> ${t('clock.enable')}</button>
      <select id="clock-preset"><option value="3+2" ${state.clock.preset === '3+2' ? 'selected' : ''}>3+2</option><option value="5+3" ${state.clock.preset === '5+3' ? 'selected' : ''}>5+3</option><option value="10+0" ${state.clock.preset === '10+0' ? 'selected' : ''}>10+0</option></select>
      ${renderSidePicker()}
      <span class="clock-difficulty">${t('difficulty.label')}: ${['easy', 'medium', 'hard'].map((d) => `<button type="button" class="trigger-button ${state.difficulty === d ? 'active' : ''}" data-action="set-difficulty" data-difficulty="${d}">${t('difficulty.' + d)}</button>`).join('')}</span>
    </div>`;
  }
  const timeout = state.clock.timeoutWinner ? (state.clock.timeoutWinner === 'b' ? t('clock.whiteTimeout') : t('clock.blackTimeout')) : '';
  return `<div class="clock-bar"><button type="button" class="action-button subtle" data-action="toggle-clock"><span>⏱</span> ${t('clock.disable')}</button>
    <span class="clock-time ${state.clock.runningSide === 'w' ? 'active' : ''}" data-clock-side="w">${t('clock.white')}: ${formatMs(state.clock.whiteMs)}</span>
    <span class="clock-time ${state.clock.runningSide === 'b' ? 'active' : ''}" data-clock-side="b">${t('clock.black')}: ${formatMs(state.clock.blackMs)}</span>
    <select id="clock-preset"><option value="3+2" ${state.clock.preset === '3+2' ? 'selected' : ''}>3+2</option><option value="5+3" ${state.clock.preset === '5+3' ? 'selected' : ''}>5+3</option><option value="10+0" ${state.clock.preset === '10+0' ? 'selected' : ''}>10+0</option></select>
    ${renderSidePicker()}
    <span class="clock-difficulty">${t('difficulty.label')}: ${['easy', 'medium', 'hard'].map((d) => `<button type="button" class="trigger-button ${state.difficulty === d ? 'active' : ''}" data-action="set-difficulty" data-difficulty="${d}">${t('difficulty.' + d)}</button>`).join('')}</span>
    ${timeout ? `<span class="clock-timeout">${timeout}</span>` : ''}
  </div>`;
}

function renderGameOver() {
  const isOver = state.chess.isGameOver() || state.clock.timeoutWinner;
  if (!isOver) return '';
  let result = '';
  if (state.clock.timeoutWinner) result = state.clock.timeoutWinner === 'w' ? t('gameover.whiteWins') : t('gameover.blackWins');
  else if (state.chess.isDraw() || state.chess.isStalemate()) result = t('gameover.draw');
  else result = state.chess.turn() === 'w' ? t('gameover.blackWins') : t('gameover.whiteWins');
  const scores = readScores();
  const s = scores[state.profile.id] || { w: 0, l: 0, d: 0 };
  return `<div class="gameover-overlay"><div class="gameover-card"><h3>${result}</h3><p>${escapeHtml(state.profile.name)}</p><div class="scoreboard"><span>${t('scoreboard.w')}: ${s.w}</span><span>${t('scoreboard.l')}: ${s.l}</span><span>${t('scoreboard.d')}: ${s.d}</span></div><div class="gameover-actions"><button type="button" class="primary-button" data-action="reset">${t('action.newGame')}</button><button type="button" class="ghost-button" data-action="save-game">${t('action.saveGame')}</button></div></div></div>`;
}

function formatGameDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return date.toLocaleString(lang() === 'en' ? 'en-US' : 'tr-TR', { dateStyle: 'short', timeStyle: 'short' });
  } catch {
    return date.toLocaleDateString();
  }
}

function renderSavedGames() {
  if (!state.savedGames.length) return `<div class="saved-games"><p>${t('savedGames.empty')}</p><button type="button" class="ghost-button" data-action="toggle-saved">${t('action.close')}</button></div>`;
  return `<div class="saved-games"><div class="saved-games-head"><span>${t('savedGames.title')}</span><button type="button" class="ghost-button" data-action="toggle-saved">${t('action.close')}</button></div>${state.savedGames.map((g) => {
    const result = g.result === '*' ? t('savedGames.ongoing') : g.result;
    const character = g.characterName ? ` · ${escapeHtml(g.characterName)}` : '';
    const id = escapeHtml(g.id || '');
    return `<div class="saved-game-row"><span class="saved-game-name">${escapeHtml(g.white)} vs ${escapeHtml(g.black)}</span><span class="saved-game-meta mono tiny">${escapeHtml(result)}${character} · ${escapeHtml(formatGameDate(g.date))}</span><button type="button" class="ghost-button" data-action="load-game" data-game-id="${id}">${t('savedGames.load')}</button><button type="button" class="ghost-button" data-action="delete-game" data-game-id="${id}">${t('savedGames.delete')}</button></div>`;
  }).join('')}</div>`;
}

function renderUpdateToast() {
  if (!state.updateReady) return '';
  return `<div class="update-toast" role="status" aria-live="polite"><span>${t('update.ready')}</span><button type="button" class="primary-button" data-action="reload-app">${t('update.reload')}</button></div>`;
}

function gradeDisplay(grade) {
  if (!grade || grade === '—') return '—';
  const key = `grade.${grade}`;
  const label = t(key);
  return label === key ? grade : label;
}

function renderReviewSummary(review) {
  if (!review?.summary) return '';
  const { whiteAccuracy, blackAccuracy, counts } = review.summary;
  const sideCard = (label, acc, c) => `<div class="review-side-card">
    <div class="review-side-head"><span>${escapeHtml(label)}</span><strong>${acc == null ? '—' : `${acc}%`}</strong></div>
    <div class="stat-bar"><span style="width:${acc ?? 0}%"></span></div>
    <div class="review-counts">
      <span class="rc-best">${t('grade.best')}: ${c.best}</span>
      <span class="rc-inacc">${t('grade.inaccuracy')}: ${c.inaccuracy}</span>
      <span class="rc-mist">${t('grade.mistake')}: ${c.mistake}</span>
      <span class="rc-blund">${t('grade.blunder')}: ${c.blunder}</span>
    </div>
  </div>`;
  const whiteName = state.playerSide === 'w' ? `${t('clock.white')} (${t('match.you')})` : `${t('clock.white')} (${state.profile.name})`;
  const blackName = state.playerSide === 'b' ? `${t('clock.black')} (${t('match.you')})` : `${t('clock.black')} (${state.profile.name})`;
  return `<div class="review-summary">${sideCard(whiteName, whiteAccuracy, counts.w)}${sideCard(blackName, blackAccuracy, counts.b)}</div>`;
}

function renderAnalysis() {
  const key = movesReviewKey();
  const review = state.gameReview && state.gameReview.key === key ? state.gameReview : null;
  let rows = review ? review.rows : [];
  if (!review) {
    // Quick local preview before the user launches full Stockfish review.
    const chess = new Chess();
    const history = state.moves.slice();
    let evalBefore = staticEvalWhite(chess);
    rows = [];
    for (let i = 0; i < history.length; i += 1) {
      const move = history[i];
      let bestMove = '—';
      try {
        const cand = analyzePosition(chess).candidates?.[0];
        if (cand) bestMove = cand.san;
      } catch { /* ignore */ }
      chess.move(move.san);
      const evalAfter = staticEvalWhite(chess);
      const grade = move.color === state.playerSide
        ? (state.playerSide === 'w' ? gradeMove(evalBefore, evalAfter) : gradeMove(-evalBefore, -evalAfter)).grade
        : '—';
      rows.push({ i, san: move.san, color: move.color, grade, bestMove, evalBefore, evalAfter });
      evalBefore = evalAfter;
    }
  }
  const activePly = state.viewPly == null ? state.moves.length : state.viewPly;
  const gradeColor = (g) => g === 'blunder' ? 'var(--red)' : g === 'mistake' ? 'var(--red)' : g === 'inaccuracy' ? 'var(--amber)' : g === 'best' ? 'var(--green)' : 'var(--soft)';
  const actionBtn = state.moves.length
    ? (review?.busy
      ? `<button type="button" class="ghost-button" data-action="stop-review">${t('analysis.stop')}</button>`
      : `<button type="button" class="primary-button" data-action="run-review">${t('analysis.runStockfish')}</button>`)
    : '';
  const progressBar = review?.busy
    ? `<div class="review-progress"><div class="review-progress-meta"><span>${t('analysis.running', { done: review.progress, total: review.total })}</span><span class="mono tiny">${Math.round((review.progress / Math.max(1, review.total)) * 100)}%</span></div><div class="stat-bar"><span style="width:${Math.round((review.progress / Math.max(1, review.total)) * 100)}%"></span></div></div>`
    : (!review && state.moves.length ? `<div class="review-hint">${t('analysis.quickHint')}</div>` : '');
  return `<section class="inspector-card analysis-inspector"><div class="card-heading"><div><span class="eyebrow">${t('analysis.eyebrow')}</span><h2>${t('analysis.title')}</h2></div><div class="dna-actions">${actionBtn}</div></div>
    ${progressBar}
    ${review ? renderReviewSummary(review) : ''}
    <div class="move-list analysis-list">${rows.length ? rows.map((r) => `<button type="button" class="analysis-row ${activePly === r.i + 1 ? 'active' : ''}" data-view-ply="${r.i + 1}"><span class="analysis-num">${Math.floor(r.i / 2) + 1}${r.color === 'w' ? '.' : '…'}</span><b style="color:${gradeColor(r.grade)}">${escapeHtml(r.san)}</b><span class="analysis-grade grade-${escapeHtml(r.grade)}">${escapeHtml(gradeDisplay(r.grade))}</span><span class="analysis-eval mono tiny">${escapeHtml(formatEvalLabel(r.evalAfter ?? 0))}</span><span class="analysis-best mono tiny">${t('analysis.best')}: ${escapeHtml(r.bestMove)}</span></button>`).join('') : `<div class="move-empty">${t('analysis.empty')}</div>`}</div>
  </section>`;
}

function renderCloudPanel() {
  if (!cloud.config.enabled) {
    return `<div class="cloud-card"><p>${t('cloud.notConfigured')}</p></div>`;
  }
  const notes = `${state.cloudNote ? `<p class="cloud-note">${escapeHtml(state.cloudNote)}</p>` : ''}${state.cloudError ? `<p class="cloud-note error">${escapeHtml(state.cloudError)}</p>` : ''}`;
  if (state.cloudUser) {
    return `<div class="cloud-card"><b class="cloud-user">${escapeHtml(state.cloudUser.email || state.cloudUser.id)}</b><div class="cloud-actions"><button type="button" class="ghost-button" data-action="cloud-sync" ${state.cloudBusy ? 'disabled' : ''}>${state.cloudBusy ? t('cloud.working') : t('cloud.sync')}</button><button type="button" class="ghost-button" data-action="cloud-signout" ${state.cloudBusy ? 'disabled' : ''}>${t('cloud.signOut')}</button></div>${notes}</div>`;
  }
  return `<div class="cloud-card"><form id="cloud-form" class="cloud-form"><input name="email" type="email" autocomplete="email" placeholder="${t('cloud.email')}" value="${escapeHtml(state.cloudEmail)}"/><input name="password" type="password" autocomplete="current-password" placeholder="${t('cloud.password')}"/><div class="cloud-actions"><button class="ghost-button" type="submit" name="cloudAction" value="signin" ${state.cloudBusy ? 'disabled' : ''}>${state.cloudBusy ? t('cloud.working') : t('cloud.signIn')}</button><button class="primary-button" type="submit" name="cloudAction" value="signup" ${state.cloudBusy ? 'disabled' : ''}>${state.cloudBusy ? t('cloud.working') : t('cloud.signUp')}</button></div></form>${notes}</div>`;
}

function renderMain() {
  const profile = state.profile;
  const savedCount = readSavedCharacters().length;
  const openLabel = state.opening === 'Opening not locked' ? t('match.openingScan') : state.opening === 'Unclassified opening' ? t('match.unclassified') : escapeHtml(state.opening.toUpperCase());
  const evalCp = currentEvalWhiteCp();
  const evalLabel = formatEvalLabel(evalCp, currentEvalWhiteMate());
  const evalSource = state.analysis?.engine === 'stockfish.js-wasm' ? 'stockfish wasm' : t('match.evalNote');
  const captured = computeCapturedMaterial(getDisplayChess());
  return `<div class="workspace">${state.drawerOpen ? '<div class="drawer-backdrop" data-action="close-drawer" aria-hidden="true"></div>' : ''}<aside id="sidebar-drawer" class="sidebar ${state.drawerOpen ? 'open' : ''}"><div class="sidebar-header"><div><span class="eyebrow">${t('brand.tag')}</span><h1>Chessracter<span class="brand-dot">.</span></h1></div><div class="sidebar-tools"><div class="lang-switch" role="group" aria-label="${t('lang.label')}"><button type="button" class="${lang() === 'tr' ? 'active' : ''}" data-lang="tr">TR</button><button type="button" class="${lang() === 'en' ? 'active' : ''}" data-lang="en">EN</button></div><button type="button" class="theme-toggle ${state.colorTheme ? 'active' : ''}" data-action="toggle-color" aria-pressed="${state.colorTheme}" title="${t('theme.label')}">${state.colorTheme ? t('theme.color') : t('theme.gray')}</button><button type="button" class="drawer-close" data-action="close-drawer" aria-label="${t('drawer.close')}">×</button></div></div><div class="sidebar-note"><span class="signal-bars"><i></i><i></i><i></i></span><div><b>${t('sidebar.localTitle')}</b><span>${t('sidebar.localNote')}</span></div></div><div class="sidebar-section"><div class="section-label"><span>${t('sidebar.characters')}</span><span class="mono tiny">${String(listDefaultCharacters().length + savedCount).padStart(2, '0')}</span></div><div class="character-list">${renderCharacterList()}</div>${savedCount ? `<div class="saved-tools"><button type="button" class="sample-button" data-action="export-all">${t('sidebar.exportAll', { count: savedCount })}</button></div>` : ''}<label class="sample-button import-button">${t('sidebar.import')}<input id="import-input" type="file" accept=".json,application/json"/></label></div><div class="sidebar-section upload-section"><div class="section-label"><span>${t('sidebar.newDna')}</span><span class="mono tiny">PGN</span></div><label class="player-field"><span>${t('upload.playerLabel')}</span><input id="pgn-player-input" type="text" autocomplete="off" spellcheck="false" placeholder="${t('upload.playerPlaceholder')}" value="${escapeHtml(state.playerHandle)}"/></label><div class="online-fetch-row"><div class="platform-switch" role="group"><button type="button" class="${state.onlinePlatform === 'chesscom' ? 'active' : ''}" data-online-platform="chesscom">Chess.com</button><button type="button" class="${state.onlinePlatform === 'lichess' ? 'active' : ''}" data-online-platform="lichess">Lichess</button></div><button type="button" class="primary-button online-fetch-btn" data-action="fetch-online" ${state.onlineBusy ? 'disabled' : ''}>${state.onlineBusy ? t('online.fetching') : t('online.fetch')}</button></div><label class="upload-drop" for="pgn-input"><input id="pgn-input" type="file" accept=".pgn,text/plain"/><span class="upload-icon">↑</span><b>${t('upload.title')}</b><small>${escapeHtml(state.uploadNote)}</small></label><button type="button" class="sample-button" data-action="load-sample">${t('upload.sample')} <span>↗</span></button></div>${cloud.config.enabled ? `<div class="sidebar-section cloud-section"><div class="section-label"><span>${t('cloud.title')}</span><span class="mono tiny">${state.cloudUser ? 'ONLINE' : 'AUTH'}</span></div>${renderCloudPanel()}</div>` : ''}<div class="sidebar-bottom"><div class="sync-state"><span class="sync-icon">↻</span><div><b>${t('sync.local')}</b><span>${escapeHtml(state.repoStatus)}</span></div></div><div class="sidebar-credits"><span>CHESSRACTER / v${APP_VERSION}</span><span>EVREN READY</span></div></div></aside><main class="main-area"><header class="topbar"><div class="topbar-left"><button type="button" class="drawer-toggle" data-action="toggle-drawer" aria-expanded="${state.drawerOpen}" aria-controls="sidebar-drawer"><span>☰</span> ${t('drawer.open')}</button><div class="breadcrumb"><span>${t('topbar.workspace')}</span><b>/</b><strong>${t('topbar.liveMatch')}</strong></div></div><div class="top-actions"><span class="engine-status"><i></i> ${escapeHtml(engineStatusLabel())}</span><button type="button" class="ghost-button" data-action="reset">${t('action.newGame')}</button><button type="button" class="primary-button" data-action="export-profile">${t('action.exportCharacter')}</button></div></header><div class="content-grid"><section class="board-column"><div class="match-heading"><div><div class="eyebrow">${t('topbar.liveMatch')} / ${openLabel}</div><h2><span class="side-chip">${botSide() === 'w' ? '♔' : '♚'}</span>${escapeHtml(profile.name)} <span>vs</span> <span class="side-chip">${state.playerSide === 'w' ? '♔' : '♚'}</span>${t('match.you')}</h2><p>${escapeHtml(localizedField(profile, 'tagline'))}</p></div><div class="match-score"><span class="mono tiny">${t('match.eval')}</span><strong>${evalLabel}</strong><span class="eval-label">${escapeHtml(evalSource)}</span></div></div><div class="board-bubble-slot">${renderBoardBubble()}</div><div class="board-frame"><div class="board-shell ${isViewingHistory() ? 'viewing-history' : ''}">${renderPlayerStrip(state.flipped ? 'w' : 'b', captured)}<div class="board-stage">${renderEvalBar()}<div class="chess-board">${boardMarkup()}</div></div>${renderPlayerStrip(state.flipped ? 'b' : 'w', captured)}</div>${isViewingHistory() ? `<div class="replay-banner"><span>${t('replay.banner', { ply: state.viewPly, total: state.moves.length })}</span><button type="button" class="ghost-button" data-replay="live">${t('replay.returnLive')}</button></div>` : ''}<div class="board-caption"><span><i class="turn-dot"></i>${state.botThinking ? t('turn.thinking', { name: escapeHtml(state.profile.name) }) : state.chess.turn() === state.playerSide ? t('turn.you') : t('turn.bot')}</span>${renderBoardThemePicker()}<span class="mono tiny board-fen">FEN ${escapeHtml(getDisplayChess().fen().slice(0, 23))}…</span></div>${renderPromotionPicker()}${renderGameOver()}</div><div class="board-actions ${state.showMoreActions ? 'more-open' : ''}"><button type="button" class="action-button" data-action="undo" title="${t('shortcut.undo')}" aria-keyshortcuts="U"><span>↶</span> ${t('action.undo')}</button><button type="button" class="action-button" data-action="hint" title="${t('shortcut.hint')}" aria-keyshortcuts="H"><span>?</span> ${t('action.hint')}</button><button type="button" class="action-button" data-action="flip-board" aria-pressed="${state.flipped}" title="${t('shortcut.flip')}" aria-keyshortcuts="F"><span>⇅</span> ${t('action.flipBoard')}</button><button type="button" class="action-button" data-action="analyze" ${state.analysisBusy ? 'disabled' : ''}><span>◌</span> ${t('action.analyze')}</button><button type="button" class="action-button extra-action" data-action="save-game"><span>💾</span> ${t('action.saveGame')}</button><button type="button" class="action-button extra-action" data-action="toggle-saved"><span>☰</span> ${t('action.savedGames')}</button><button type="button" class="action-button extra-action" data-action="export-pgn"><span>↓</span> ${t('action.exportPgn')}</button><button type="button" class="action-button extra-action" data-action="simulate" data-trigger="blunder_opponent"><span>◈</span> ${t('action.simulate')}</button><button type="button" class="action-button extra-action" data-action="toggle-sound" aria-pressed="${state.soundEnabled}" title="${t('shortcut.sound')}" aria-keyshortcuts="M"><span>${state.soundEnabled ? '♪' : '×'}</span> ${state.soundEnabled ? t('sound.on') : t('sound.off')}</button><button type="button" class="action-button extra-action" data-action="toggle-haptics" aria-pressed="${state.hapticsEnabled}"><span>📳</span> ${state.hapticsEnabled ? t('haptics.on') : t('haptics.off')}</button><button type="button" class="action-button more-toggle" data-action="toggle-more" aria-expanded="${state.showMoreActions}"><span>⋯</span> ${state.showMoreActions ? t('action.less') : t('action.more')}</button><button type="button" class="action-button subtle" data-action="reset" title="${t('shortcut.newGame')}" aria-keyshortcuts="N"><span>↺</span> ${t('action.reset')}</button></div>
${renderClock()}
${state.showSavedGames ? renderSavedGames() : ''}
${renderMoveList()}</section><aside class="right-column">${renderChat()}<section class="analysis-card"><div class="card-heading compact"><div><span class="eyebrow">${t('candidates.eyebrow')}</span><h2>${t('candidates.title')}</h2></div><span class="mono tiny">MULTIPV ${state.analysis?.candidates?.length || 0}</span></div>${state.analysis?.candidates?.length ? `<div class="candidate-list">${state.analysis.candidates.slice(0, 4).map((candidate, index) => `<div class="candidate-row"><span class="candidate-rank">0${index + 1}</span><b>${candidate.san}</b><span class="candidate-score">${escapeHtml(formatCandidateScore(candidate))}</span><span class="candidate-source">${candidate.source}</span></div>`).join('')}</div>` : `<div class="move-empty">${t('candidates.empty')}</div>`}</section></aside></div><div class="lower-area"><div class="tab-bar"><button type="button" class="tab ${state.tab === 'dna' ? 'active' : ''}" data-tab="dna">${t('tab.dna')} <span>01</span></button><button type="button" class="tab ${state.tab === 'studio' ? 'active' : ''}" data-tab="studio">${t('tab.studio')} <span>02</span></button><button type="button" class="tab ${state.tab === 'analysis' ? 'active' : ''}" data-tab="analysis">${t('tab.analysis')} <span>03</span></button><div class="tab-spacer"></div><span class="lower-note">${escapeHtml(state.pgnSummary || t('lower.note'))}</span></div>${state.tab === 'dna' ? renderDNA() : state.tab === 'studio' ? renderDialogueStudio() : renderAnalysis()}</div></main></div>${renderUpdateToast()}`;
}

function updateBoardOnly() {
  const boardEl = app.querySelector('.chess-board');
  if (!boardEl) {
    render();
    return;
  }
  boardEl.innerHTML = boardMarkup();
}

function playPieceSlide(slide) {
  if (!slide?.from || !slide?.to) return;
  const fromEl = app.querySelector(`.board-square[data-square="${slide.from}"]`);
  const toEl = app.querySelector(`.board-square[data-square="${slide.to}"]`);
  const pieceEl = toEl?.querySelector('.piece');
  if (!fromEl || !toEl || !pieceEl) return;
  const fromRect = fromEl.getBoundingClientRect();
  const toRect = toEl.getBoundingClientRect();
  const dx = fromRect.left - toRect.left;
  const dy = fromRect.top - toRect.top;
  if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
  pieceEl.style.transition = 'none';
  pieceEl.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  pieceEl.style.zIndex = '6';
  void pieceEl.offsetWidth;
  pieceEl.style.transition = 'transform 185ms cubic-bezier(0.22, 1, 0.36, 1)';
  pieceEl.style.transform = 'translate3d(0, 0, 0)';
  window.setTimeout(() => {
    if (pieceEl.isConnected) {
      pieceEl.style.transition = '';
      pieceEl.style.transform = '';
      pieceEl.style.zIndex = '';
    }
  }, 210);
}

function captureScrollState() {
  const selectors = ['.chat-feed', '.move-list', '.analysis-list', '.dialogue-list', '.sidebar'];
  const saved = {};
  for (const sel of selectors) {
    const el = app.querySelector(sel);
    if (!el) continue;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
    saved[sel] = { top: el.scrollTop, atBottom };
  }
  return saved;
}

function restoreScrollState(saved) {
  for (const [sel, info] of Object.entries(saved)) {
    const el = app.querySelector(sel);
    if (!el) continue;
    if ((sel === '.chat-feed' || sel === '.move-list') && info.atBottom) {
      el.scrollTop = el.scrollHeight;
    } else {
      el.scrollTop = info.top;
    }
  }
}

function render() {
  const scrolls = captureScrollState();
  const slide = state.pendingSlide;
  state.pendingSlide = null;
  document.documentElement.lang = lang();
  document.documentElement.classList.toggle('mono-theme', !state.colorTheme);
  document.documentElement.dataset.boardTheme = state.boardTheme;
  document.body.classList.toggle('drawer-open', Boolean(state.drawerOpen));
  document.title = t('app.title');
  app.innerHTML = renderMain();
  restoreScrollState(scrolls);
  if (slide) playPieceSlide(slide);
}

function hydrateCharacter(id, { keepGame = false } = {}) {
  const saved = findSavedCharacter(id);
  if (saved) {
    state.repoStatus = t('status.savedActive');
    state.repoSource = 'local:storage';
    activatePack(saved, { reset: !keepGame, keepGame });
    return;
  }
  state.repoStatus = t('status.defaultLocal');
  if (!keepGame) render();
  loadCharacterPackage(id).then((pack) => {
    if (id !== state.selectedId) return;
    pack.dialogues = [...pack.dialogues, ...readCustomDialogues(id)];
    state.repoStatus = t('status.defaultLocal');
    state.repoSource = pack.source;
    activatePack(pack, { reset: !keepGame, keepGame });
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
    activatePack(saveAnalyzedCharacter(profile, getDefaultCharacter('vera').dialogues));
  };
  reader.readAsText(file);
}

async function handleOnlineFetch() {
  if (state.onlineBusy) return;
  const handle = normalizeHandle(state.playerHandle);
  if (!handle) {
    state.uploadNote = t('online.emptyUser');
    render();
    app.querySelector('#pgn-player-input')?.focus();
    return;
  }
  state.onlineBusy = true;
  state.uploadNote = t('online.fetching');
  render();
  try {
    const fetched = await fetchOnlinePgn({ platform: state.onlinePlatform, username: handle, maxGames: 50 });
    const platformLabel = fetched.platform === 'lichess' ? 'Lichess' : 'Chess.com';
    const profile = analyzePgn(
      fetched.pgn,
      {
        id: nextCharacterId(fetched.platform),
        name: handle,
        accent: state.profile.accent,
        source: `online:${fetched.platform}`
      },
      { playerName: handle }
    );
    const player = profile.player || {};
    const book = profile.moveFingerprint?.length || 0;
    const summaryText = t('online.saved', { platform: platformLabel, count: profile.analyzedGames });
    state.uploadNote = `${summaryText} · ${book} book`;
    const playerSummary = t(profile.analyzedGames === 1 ? 'pgn.summaryOne' : 'pgn.summary', { games: profile.analyzedGames, plies: profile.analyzedPlies });
    state.pgnSummary = `${platformLabel} · ${player.name || handle} · ${playerSummary}`;
    state.repoStatus = summaryText;
    state.repoSource = `online:${fetched.platform}`;
    state.onlineBusy = false;
    haptic('promotion');
    activatePack(saveAnalyzedCharacter(profile, getDefaultCharacter('vera').dialogues));
  } catch (error) {
    const code = error?.code || 'online.network';
    state.onlineBusy = false;
    state.uploadNote = t(code);
    state.repoStatus = state.uploadNote;
    render();
  }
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

let suppressNextClick = false;

app.addEventListener('click', (event) => {
  if (suppressNextClick) {
    suppressNextClick = false;
    return;
  }
  const promoteType = event.target.closest('[data-promote]')?.dataset.promote;
  if (promoteType && state.pendingPromotion) {
    const { from, to, evalBefore, thinkMs, skipSlide } = state.pendingPromotion;
    commitPlayerMove(from, to, promoteType, { evalBefore, thinkMs, skipSlide });
    return;
  }
  const replayCmd = event.target.closest('[data-replay]')?.dataset.replay;
  if (replayCmd) {
    const cur = state.viewPly == null ? state.moves.length : state.viewPly;
    if (replayCmd === 'first') setViewPly(0);
    else if (replayCmd === 'prev') setViewPly(cur - 1);
    else if (replayCmd === 'next') setViewPly(cur + 1);
    else if (replayCmd === 'live') setViewPly(state.moves.length);
    return;
  }
  const viewPlyAttr = event.target.closest('[data-view-ply]')?.dataset.viewPly;
  if (viewPlyAttr != null) {
    setViewPly(Number(viewPlyAttr));
    return;
  }
  const renameId = event.target.closest('[data-character-rename]')?.dataset.characterRename;
  if (renameId) {
    state.renamingCharacterId = renameId;
    state.confirmDeleteId = null;
    render();
    const input = app.querySelector('.character-rename-form input');
    input?.focus();
    input?.select();
    return;
  }
  const askDeleteId = event.target.closest('[data-character-delete]')?.dataset.characterDelete;
  if (askDeleteId) {
    state.confirmDeleteId = askDeleteId;
    state.renamingCharacterId = null;
    render();
    return;
  }
  const confirmDeleteId = event.target.closest('[data-character-confirm-delete]')?.dataset.characterConfirmDelete;
  if (confirmDeleteId) {
    deleteSavedCharacter(confirmDeleteId);
    return;
  }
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
    state.drawerOpen = false;
    const keepGame = state.moves.length > 0 && !state.chess.isGameOver() && !state.clock.timeoutWinner;
    hydrateCharacter(character, { keepGame });
    return;
  }
  if (character && character === state.selectedId && state.drawerOpen) {
    state.drawerOpen = false;
    render();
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
  if (action === 'toggle-drawer') { state.drawerOpen = !state.drawerOpen; render(); return; }
  if (action === 'close-drawer') { state.drawerOpen = false; render(); return; }
  if (action === 'cancel-promotion') { state.pendingPromotion = null; state.selectedSquare = null; render(); return; }
  if (action === 'run-review') { runFullStockfishReview(); return; }
  if (action === 'stop-review') { cancelGameReview(); return; }
  if (action === 'cancel-char-manage') { state.renamingCharacterId = null; state.confirmDeleteId = null; render(); return; }
  if (action === 'set-side') {
    const side = event.target.closest('[data-side]')?.dataset.side;
    if (side && ['w', 'b', 'random'].includes(side)) {
      state.sidePref = side;
      writePref(PLAYER_SIDE_KEY, side);
      resetGame();
    }
    return;
  }
  if (action === 'flip-board') { state.flipped = !state.flipped; writePref(FLIP_KEY, state.flipped); render(); return; }
  if (action === 'toggle-color') { state.colorTheme = !state.colorTheme; writePref(COLOR_THEME_KEY, state.colorTheme); render(); return; }
  if (action === 'toggle-more') { state.showMoreActions = !state.showMoreActions; render(); return; }
  if (action === 'dismiss-bubble') { setBubble(null); render(); return; }
  if (action === 'reload-app') { window.location.reload(); return; }
  const nextBoardTheme = event.target.closest('[data-board-theme]')?.dataset.boardTheme;
  if (nextBoardTheme && BOARD_THEMES.includes(nextBoardTheme)) {
    state.boardTheme = nextBoardTheme;
    writePref(BOARD_THEME_KEY, nextBoardTheme);
    document.documentElement.dataset.boardTheme = nextBoardTheme;
    render();
    return;
  }
  const onlinePlat = event.target.closest('[data-online-platform]')?.dataset.onlinePlatform;
  if (onlinePlat && ['chesscom', 'lichess'].includes(onlinePlat)) {
    state.onlinePlatform = onlinePlat;
    writePref(ONLINE_PLATFORM_KEY, onlinePlat);
    render();
    return;
  }
  if (action === 'fetch-online') { handleOnlineFetch(); return; }
  if (action === 'toggle-haptics') {
    state.hapticsEnabled = !state.hapticsEnabled;
    writePref(HAPTICS_KEY, state.hapticsEnabled);
    if (state.hapticsEnabled) triggerHaptic('move');
    render();
    return;
  }
  if (action === 'toggle-tts') {
    state.ttsEnabled = !state.ttsEnabled;
    writePref(TTS_KEY, state.ttsEnabled);
    if (!state.ttsEnabled) stopSpeaking();
    else if (state.bubble?.rendered) speakLine(state.bubble.rendered, state.bubble.mood);
    render();
    return;
  }
  if (action === 'toggle-sound') {
    state.soundEnabled = !state.soundEnabled;
    writePref(SOUND_KEY, state.soundEnabled);
    if (state.soundEnabled) playSound('move');
    render();
    return;
  }
  if (action === 'cloud-sync') return syncCloudHistory();
  if (action === 'cloud-signout') return cloudSignOut();
  if (action === 'reset') return resetGame();
  if (action === 'undo') return undoMove();
  if (action === 'hint') return showHint();
  if (action === 'toggle-clock') {
    state.clock.enabled = !state.clock.enabled;
    writePref(CLOCK_KEY, state.clock.preset);
    if (state.clock.enabled) startClock(); else stopClock();
    render();
    return;
  }
  if (action === 'save-game') return saveCurrentGame();
  if (action === 'toggle-saved') { state.showSavedGames = !state.showSavedGames; render(); return; }
  if (action === 'load-game') {
    const id = event.target.closest('[data-game-id]')?.dataset.gameId;
    if (id) loadGame(id);
    return;
  }
  if (action === 'delete-game') {
    const id = event.target.closest('[data-game-id]')?.dataset.gameId;
    if (id) deleteGame(id);
    return;
  }
  if (action === 'set-difficulty') {
    const d = event.target.closest('[data-difficulty]')?.dataset.difficulty;
    if (d) { state.difficulty = d; writePref(DIFFICULTY_KEY, d); render(); }
    return;
  }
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
    const white = state.playerSide === 'w' ? state.playerName : state.profile.name;
    const black = state.playerSide === 'w' ? state.profile.name : state.playerName;
    const pgn = buildGamePgn(state.moves, { white, black });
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
    activatePack(saveAnalyzedCharacter(profile, getDefaultCharacter('vera').dialogues));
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
      const pack = saveAnalyzedCharacter(profile, getDefaultCharacter('vera').dialogues);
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
  if (event.target.id === 'clock-preset') {
    state.clock.preset = event.target.value;
    writePref(CLOCK_KEY, state.clock.preset);
    if (state.clock.enabled) startClock();
    render();
  }
  if (event.target.id === 'import-input' && event.target.files?.[0]) {
    handleCharacterImport(event.target.files[0]);
    event.target.value = '';
  }
});

window.addEventListener('keydown', (event) => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target;
  const tag = target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;
  if (event.key === 'Escape') {
    const changed = Boolean(state.selectedSquare) || Boolean(state.pendingPromotion) || Boolean(state.renamingCharacterId) || Boolean(state.confirmDeleteId) || isViewingHistory() || state.showSavedGames || state.showMoreActions || state.drawerOpen;
    state.selectedSquare = null;
    state.pendingPromotion = null;
    state.renamingCharacterId = null;
    state.confirmDeleteId = null;
    state.viewPly = null;
    state.showSavedGames = false;
    state.showMoreActions = false;
    state.drawerOpen = false;
    if (changed) render();
    return;
  }
  if (event.key === 'ArrowLeft' && state.moves.length) {
    event.preventDefault();
    setViewPly((state.viewPly ?? state.moves.length) - 1);
    return;
  }
  if (event.key === 'ArrowRight' && state.moves.length) {
    event.preventDefault();
    setViewPly((state.viewPly ?? state.moves.length) + 1);
    return;
  }
  if (event.key === 'Home' && state.moves.length) {
    event.preventDefault();
    setViewPly(0);
    return;
  }
  if (event.key === 'End' && isViewingHistory()) {
    event.preventDefault();
    setViewPly(state.moves.length);
    return;
  }
  const key = String(event.key || '').toLowerCase();
  if (key === 'u') { event.preventDefault(); undoMove(); }
  else if (key === 'h') { event.preventDefault(); showHint(); }
  else if (key === 'f') { event.preventDefault(); state.flipped = !state.flipped; writePref(FLIP_KEY, state.flipped); render(); }
  else if (key === 'n') { event.preventDefault(); resetGame(); }
  else if (key === 'm') { event.preventDefault(); state.soundEnabled = !state.soundEnabled; writePref(SOUND_KEY, state.soundEnabled); if (state.soundEnabled) playSound('move'); render(); }
});

app.addEventListener('submit', (event) => {
  const renameForm = event.target.closest('[data-rename-id]');
  if (renameForm) {
    event.preventDefault();
    const form = new FormData(renameForm);
    renameSavedCharacter(renameForm.dataset.renameId, form.get('name'));
    return;
  }
  if (event.target.id === 'cloud-form') {
    event.preventDefault();
    const form = new FormData(event.target);
    const email = String(form.get('email') || '').trim();
    const password = String(form.get('password') || '');
    const mode = event.submitter?.value === 'signup' ? 'signup' : 'signin';
    state.cloudEmail = email;
    if (!email || !password) {
      state.cloudError = t('cloud.fillFields');
      render();
      return;
    }
    cloudAuth(mode, email, password);
    return;
  }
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


// Touch & mouse Drag-and-Drop using Pointer Events (falls back cleanly to tap-to-move under 6px).
let dragState = null;

function cleanupDrag() {
  if (!dragState) return;
  if (dragState.ghost?.isConnected) dragState.ghost.remove();
  if (dragState.overEl) dragState.overEl.classList.remove('drag-over');
  app.querySelector('.board-square.dragging-source')?.classList.remove('dragging-source');
  dragState = null;
}

function positionGhost(ghost, clientX, clientY, size, isTouch) {
  const liftY = isTouch ? -Math.round(size * 0.45) : 0;
  const x = clientX - size / 2;
  const y = clientY - size / 2 + liftY;
  ghost.style.transform = `translate3d(${x}px, ${y}px, 0)`;
}

app.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 && event.pointerType === 'mouse') return;
  if (state.botThinking || isViewingHistory() || state.clock.timeoutWinner || state.pendingPromotion) return;
  if (state.chess.turn() !== state.playerSide) return;
  const sqBtn = event.target.closest('.board-square[data-square]');
  if (!sqBtn) return;
  const from = sqBtn.dataset.square;
  const piece = state.chess.get(from);
  if (!piece || piece.color !== state.playerSide) return;
  cleanupDrag();
  const rect = sqBtn.getBoundingClientRect();
  dragState = {
    from,
    piece,
    pointerId: event.pointerId,
    isTouch: event.pointerType === 'touch',
    startX: event.clientX,
    startY: event.clientY,
    size: Math.round(rect.width * 1.14),
    dragging: false,
    ghost: null,
    overEl: null,
    overSquare: null
  };
});

window.addEventListener('pointermove', (event) => {
  if (!dragState || event.pointerId !== dragState.pointerId) return;
  const dx = event.clientX - dragState.startX;
  const dy = event.clientY - dragState.startY;
  if (!dragState.dragging) {
    if (Math.hypot(dx, dy) < 6) return;
    dragState.dragging = true;
    haptic('select');
    state.selectedSquare = dragState.from;
    updateBoardOnly();
    const originEl = app.querySelector(`.board-square[data-square="${dragState.from}"]`);
    if (originEl) originEl.classList.add('dragging-source');
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.style.width = `${dragState.size}px`;
    ghost.style.height = `${dragState.size}px`;
    ghost.innerHTML = pieceSvg(dragState.piece.color, dragState.piece.type);
    document.body.appendChild(ghost);
    dragState.ghost = ghost;
  }
  event.preventDefault();
  positionGhost(dragState.ghost, event.clientX, event.clientY, dragState.size, dragState.isTouch);
  const hitY = dragState.isTouch ? event.clientY - Math.round(dragState.size * 0.25) : event.clientY;
  const hit = document.elementFromPoint(event.clientX, hitY)?.closest?.('.board-square[data-square]') || null;
  if (dragState.overEl !== hit) {
    if (dragState.overEl) dragState.overEl.classList.remove('drag-over');
    dragState.overEl = hit;
    dragState.overSquare = hit?.dataset.square || null;
    if (hit) hit.classList.add('drag-over');
  }
}, { passive: false });

window.addEventListener('pointerup', (event) => {
  if (!dragState || event.pointerId !== dragState.pointerId) return;
  const current = dragState;
  cleanupDrag();
  if (!current.dragging) return;
  suppressNextClick = true;
  window.setTimeout(() => { suppressNextClick = false; }, 0);
  const targetSquare = current.overSquare;
  if (targetSquare && targetSquare !== current.from) {
    tryMove(targetSquare, { fromSquare: current.from, skipSlide: true });
    return;
  }
  if (targetSquare === current.from) {
    state.selectedSquare = current.from;
  } else {
    state.selectedSquare = null;
  }
  updateBoardOnly();
});

window.addEventListener('pointercancel', () => {
  if (!dragState) return;
  const wasDragging = dragState.dragging;
  cleanupDrag();
  if (wasDragging) {
    state.selectedSquare = null;
    updateBoardOnly();
  }
});

subscribeEngineStatus((next) => {
  state.engineStatus = next;
  updateAnalysisDisplay();
});
warmupStockfish();
state.analysis = analyzePosition(state.chess);
resetGame();
// Saved analysis characters restore offline; otherwise load the bundled Vera pack.
let initialCharacter = 'vera';
try { initialCharacter = localStorage.getItem(ACTIVE_CHARACTER_KEY) || 'vera'; } catch { /* private mode */ }
hydrateCharacter(findSavedCharacter(initialCharacter) ? initialCharacter : 'vera');
if (cloud.config.enabled) {
  cloud.current().then((active) => {
    state.cloudUser = active?.user || null;
    if (active) return syncCloudHistory({ silent: true });
    render();
    return null;
  }).catch(() => { render(); });
}
