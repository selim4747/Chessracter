import { Chess } from 'chess.js';
import { getDefaultCharacter, listDefaultCharacters } from './data/characters.js';
import { analyzePgn } from './lib/analyzer.js';
import { analyzePosition, analyzeWithStockfish, getCandidateMoves, stockfishConnectionNote } from './lib/engine.js';
import { createDialogueManager, moodClass } from './lib/dialogue.js';
import { downloadJson } from './lib/exporter.js';
import { loadCharacterPackage } from './lib/repository.js';
import { SAMPLE_PGN, parsePgnCollection, formatPgnSummary } from './lib/pgn.js';
import './styles.css';

const app = document.querySelector('#app');
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
const PIECES = {
  w: { p: '♙', n: '♘', b: '♗', r: '♖', q: '♕', k: '♔' },
  b: { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚' }
};
const MOOD_TONES = { confident: 'confident', cocky: 'cocky', panicked: 'panicked', sarcastic: 'sarcastic', focused: 'focused', tilted: 'tilted' };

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
  repoStatus: 'Bundled demo paketi hazır',
  repoSource: 'bundled:default',
  uploadNote: '100 maça kadar PGN yükle',
  analysis: null,
  analysisBusy: false,
  botThinking: false,
  opening: 'Unclassified opening',
  pgnSummary: null,
  previewDialogue: null,
  dialogueManager: createDialogueManager(getDefaultCharacter('vera').dialogues),
  playerName: 'Selim'
};

const defaultPreviewText = 'Bir tetikleyici seç; repliğin bu pozisyonda nasıl durduğunu gör.';
const CUSTOM_DIALOGUE_PREFIX = 'chessracter:custom-dialogues:';
const SAVED_CHARACTERS_KEY = 'chessracter:saved-characters';
const ACTIVE_CHARACTER_KEY = 'chessracter:active-character';

function readSavedCharacters() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_CHARACTERS_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter((entry) => entry?.profile?.id) : [];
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
  writeSavedCharacters(saved.slice(0, 20));
  return pack;
}

function activatePack(pack) {
  state.activePack = pack;
  state.profile = pack.profile;
  state.selectedId = pack.profile.id;
  state.previewDialogue = null;
  state.dialogueManager = createDialogueManager(pack.dialogues);
  try { localStorage.setItem(ACTIVE_CHARACTER_KEY, state.selectedId); } catch { /* private mode */ }
  resetGame();
}

function nextCharacterId(prefix) {
  return `${prefix}-${Date.now().toString(36)}`;
}

function readCustomDialogues(id) {
  try {
    const saved = localStorage.getItem(`${CUSTOM_DIALOGUE_PREFIX}${id}`);
    return saved ? JSON.parse(saved) : [];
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
function pieceName(piece) { return piece ? `${piece.color === 'w' ? 'Beyaz' : 'Siyah'} ${piece.type.toUpperCase()}` : ''; }

function currentOpening() {
  const sans = state.moves.map((move) => move.san).slice(0, 10).join(' ');
  const known = state.profile.openingFingerprint?.find((entry) => sans.startsWith((entry.moves || []).join(' ')));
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
    ...extra
  };
}

function pushDialogue(trigger, extra = {}, force = false) {
  const critical = ['game_start', 'game_win', 'game_loss', 'tactical_hit', 'check_given'].includes(trigger);
  if (!force && !state.dialogueManager.canSpeak(moveNumber(), critical)) return null;
  const chosen = state.dialogueManager.choose(trigger, baseContext(extra));
  if (!chosen && trigger === 'game_start') {
    const fallback = {
      id: 'system-start', trigger, mood: 'focused', moodLabel: 'odaklı', moveNumber: 0,
      rendered: `Tahta hazır, ${state.playerName}. İlk hamleni bekliyorum.`
    };
    state.chat.push(fallback);
    return fallback;
  }
  if (!chosen) return null;
  state.chat.push(chosen);
  if (state.chat.length > 8) state.chat.shift();
  return chosen;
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
  if (speak) pushDialogue('game_start', {}, true);
  render();
}

function afterMove(move) {
  state.lastMove = move;
  state.moves = state.chess.history({ verbose: true });
  state.analysis = analyzePosition(state.chess);
  state.opening = currentOpening();
  const specialLine = pushDialogue('special_move', {}, true);
  const sequenceStep = Math.min(state.moves.length, 3);
  const sequenceLine = pushDialogue('move_sequence', { sequenceStep }, true);
  const sameSideHistory = state.moves.filter((playedMove) => playedMove.color === move.color).map((playedMove) => playedMove.san);
  const plannedLine = pushDialogue('planned_sequence', { sequenceStep: sameSideHistory.length, moveHistorySan: sameSideHistory }, true);
  const firstOpeningHit = state.moves.length === 2 && state.opening !== 'Unclassified opening' && state.opening !== 'Opening not locked';
  if (!specialLine && !sequenceLine && !plannedLine) {
    if (firstOpeningHit) pushDialogue('opening_recognized', {}, true);
    if (move.san.includes('+') || move.san.includes('#')) pushDialogue('check_given', {}, true);
    else if (move.captured || move.san.includes('x')) pushDialogue('tactical_hit', {}, true);
    else if (state.moves.length === 4) pushDialogue('playing_own_prep');
  }
  if (state.chess.isGameOver()) pushDialogue(state.chess.isDraw() ? 'game_draw' : state.chess.turn() === 'w' ? 'game_loss' : 'game_win', {}, true);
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
    const candidate = getCandidateMoves(state.chess, 5)[0];
    if (!candidate) {
      state.botThinking = false;
      render();
      return;
    }
    try {
      const move = state.chess.move({ from: candidate.from, to: candidate.to, promotion: candidate.promotion || 'q' });
      state.botThinking = false;
      afterMove(move);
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
    const move = state.chess.move({ from: state.selectedSquare, to: square, promotion: 'q' });
    state.selectedSquare = null;
    afterMove(move);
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
  const mode = saved ? 'SAVED DNA' : profile.archetype === 'aggressive' ? 'ATTACK MODE' : 'POSITIONAL MODE';
  const code = saved ? 'ANALYSIS' : profile.id === 'vera' ? 'VORTEX / 01' : 'QUIETUS / 02';
  const sharpness = profile.stats?.tacticalSharpness || 0;
  return `<button class="character-card ${profile.id === state.selectedId ? 'active' : ''}" data-character="${escapeHtml(profile.id)}" style="--accent:${escapeHtml(profile.accent || '#a8a8a8')}">
      <div class="character-card-top"><span class="status-dot"></span><span class="mono tiny">${mode}</span><span class="more">···</span></div>
      <div class="character-name">${escapeHtml(profile.name)}</div>
      <div class="character-title">${escapeHtml(profile.title)}</div>
      <div class="mini-signal"><span style="width:${Math.round(sharpness * 100)}%"></span></div>
      <div class="character-foot"><span>${code}</span><b>${pct(sharpness)} tact.</b></div>
    </button>`;
}

function renderCharacterList() {
  const defaults = listDefaultCharacters().map((profile) => renderCharacterCard(profile));
  const saved = readSavedCharacters().map((entry) => renderCharacterCard(entry.profile, true));
  return [...defaults, ...saved].join('');
}

function renderStats(profile) {
  const stats = [
    ['aggressiveness', 'Agresiflik', 'Şah kanadı ve merkez baskısı'],
    ['tradePreference', 'Değişim isteği', 'Taşları tahtada tutma eğilimi'],
    ['blunderRate', 'Hata payı', 'İnsan sürprizi için boşluk'],
    ['tacticalSharpness', 'Taktik keskinlik', 'Çatal, açmaz, saldırı tutarlılığı']
  ];
  return stats.map(([key, label, note]) => `<div class="stat-row"><div class="stat-copy"><div><span>${label}</span><b>${pct(profile.stats?.[key])}</b></div><small>${note}</small></div><div class="stat-bar"><span style="width:${pct(profile.stats?.[key])}"></span></div></div>`).join('');
}

function renderDNA() {
  const profile = state.profile;
  const openings = (profile.openingFingerprint || []).slice(0, 4);
  return `<section class="inspector-card dna-card">
    <div class="card-heading"><div><span class="eyebrow">01 / DNA PROFILE</span><h2>Oyuncu izi</h2></div><span class="live-chip"><i></i> LOCAL MODEL</span></div>
    <div class="dna-hero"><div class="dna-ring" style="--value:${Math.round((profile.stats?.tacticalSharpness || 0) * 100)}%"><div><strong>${pct(profile.stats?.tacticalSharpness)}</strong><span>taktik</span></div></div><div><h3>${escapeHtml(profile.name)}</h3><p>${escapeHtml(profile.tagline || '')}</p><span class="source-line">${escapeHtml(profile.source || 'local:pgn-analysis')}</span></div></div>
    <div class="stats-list">${renderStats(profile)}</div>
    <div class="opening-strip"><div class="section-label"><span>Açılış hafızası</span><small>${profile.analyzedGames ? `${profile.analyzedGames} oyun tarandı` : 'demo fingerprint'}</small></div>${openings.map((entry) => `<div class="opening-row"><span>${escapeHtml(entry.opening)}</span><b>${pct(entry.weight)}</b><div class="micro-bar"><i style="width:${pct(entry.weight)}"></i></div></div>`).join('')}</div>
  </section>`;
}

function renderDialogueStudio() {
  const current = state.previewDialogue;
  const preview = current ? `<div class="preview-bubble ${moodClass(current.mood)}"><div class="bubble-meta"><span>${escapeHtml(current.mood || 'focused')}</span><span>preview</span></div><p>${escapeHtml(current.rendered || current.text)}</p></div>` : `<div class="empty-preview"><span class="quote-mark">“</span><p>${defaultPreviewText}</p></div>`;
  return `<section class="inspector-card studio-card"><div class="card-heading"><div><span class="eyebrow">02 / DIALOGUE STUDIO</span><h2>Replik laboratuvarı</h2></div><button class="ghost-button" data-action="export-dialogues">Export JSON</button></div>
    <div class="studio-grid"><div class="preview-column"><div class="studio-label">ÖNİZLEME</div>${preview}<div class="trigger-grid">${['tactical_hit','opening_recognized','blunder_opponent','endgame_entered'].map((trigger) => `<button class="trigger-button" data-preview-trigger="${trigger}">${titleCase(trigger)}</button>`).join('')}</div><div class="studio-help"><b>Nasıl kullanılır?</b><span>Önce hızlı bir şablon seç, sonra metni değiştir. Her kayıt telefonda otomatik saklanır.</span></div></div>
    <form class="dialogue-form" id="dialogue-form"><div class="studio-label">YENİ REPLİK EKLE</div><div class="dialogue-templates"><span>Hızlı başlat</span><button type="button" class="trigger-button" data-dialogue-template="move">Hamleye cevap</button><button type="button" class="trigger-button" data-dialogue-template="plan">Planlı dizi</button><button type="button" class="trigger-button" data-dialogue-template="san">Özel SAN</button></div><label>Ne zaman konuşsun?<small>Olay adı veya listeden hazır tetikleyici</small><input name="trigger" list="trigger-options" placeholder="Örn. tactical_hit" value="tactical_hit"/><datalist id="trigger-options"><option value="planned_sequence">Planlı hamle dizisi</option><option value="move_sequence">1-2-3 hamle sekansı</option><option value="special_move">Özel SAN hamlesi</option><option value="tactical_hit">Taktik hamle</option><option value="opening_recognized">Açılış tanındı</option><option value="check_given">Şah çekildi</option><option value="game_win">Oyun kazanıldı</option><option value="game_loss">Oyun kaybedildi</option></datalist></label><label>Açılış (isteğe bağlı)<small>Sadece bu açılışta konuşması için</small><input name="opening" placeholder="Örn. Sicilian Defense" /></label><label>Planlı hamleler (isteğe bağlı)<small>Rakibin araya giren hamleleri planı bozmaz</small><input name="plannedMoves" placeholder="Örn. d4 c3 Be3" /></label><label>Özel hamle / SAN (isteğe bağlı)<small>Şah ve rok dahil: Qh5+, Nxd4, O-O</small><input name="lastMoveSan" placeholder="Örn. Qh5+" /></label><div class="form-inline"><label>Ruh hali<select name="mood"><option>focused</option><option>confident</option><option>cocky</option><option>sarcastic</option><option>panicked</option><option>tilted</option></select></label><label>Sıra<select name="sequenceStep"><option value="">Normal</option><option value="1">1. hamle</option><option value="2">2. hamle</option><option value="3">3. hamle</option></select></label></div><label>Botun söyleyeceği cümle<textarea name="text" rows="4" placeholder="Örn. {last_move}... bunu beklemiyordum."></textarea></label><div class="form-foot"><span>Sınırsız kayıt · yerel otomatik kayıt</span><button class="primary-button" type="submit">Repliği kaydet</button></div></form></div>
    <div class="dialogue-count"><span>${state.activePack.dialogues.length} replik aktif</span><span>Cooldown + anti-spam açık</span><span>Yerel otomatik kayıt açık</span></div></section>`;
}

function renderChat() {
  const entries = state.chat.length ? state.chat : [{ rendered: 'Tahta sessiz. İlk hamleyi yap; karakterin düşünce çizgisi burada belirecek.', mood: 'focused', trigger: 'idle', moveNumber: 0 }];
  return `<section class="chat-panel"><div class="chat-heading"><div><span class="eyebrow">LIVE DIALOGUE</span><h2>${escapeHtml(state.profile.name)}</h2></div><span class="chat-online"><i></i> ONLINE</span></div><div class="chat-subtitle"><span class="avatar-mark" style="--accent:${state.profile.accent}">${state.profile.name.slice(0, 1)}</span><span>${escapeHtml(state.profile.title)}</span><span class="chat-separator"></span><span class="mono tiny">${state.chat.length} EVENT</span></div><div class="chat-feed">${entries.map((entry) => `<article class="chat-entry ${moodClass(entry.mood)}"><div class="entry-top"><span class="event-tag">${escapeHtml(titleCase(entry.trigger || 'event'))}</span><span class="entry-time">${entry.moveNumber ? `ply ${entry.moveNumber}` : 'now'}</span></div><p>${escapeHtml(entry.rendered)}</p></article>`).join('')}</div><div class="chat-footer"><span class="voice-dot"></span><span>Karakter motoru yerel kurallarla konuşuyor</span></div></section>`;
}

function renderMoveList() {
  const pairs = [];
  for (let i = 0; i < state.moves.length; i += 2) pairs.push({ no: i / 2 + 1, white: state.moves[i]?.san, black: state.moves[i + 1]?.san });
  return `<section class="move-card"><div class="card-heading compact"><div><span class="eyebrow">MOVE LOG</span><h2>Hamle akışı</h2></div><span class="mono tiny">${state.moves.length} ply</span></div><div class="move-list">${pairs.length ? pairs.map((pair) => `<div class="move-row"><span>${String(pair.no).padStart(2, '0')}</span><b>${pair.white || '—'}</b><b>${pair.black || '—'}</b></div>`).join('') : '<div class="move-empty">İlk hamleni seçmek için tahtadaki bir taşa dokun.</div>'}</div></section>`;
}

function renderMain() {
  const profile = state.profile;
  return `<div class="workspace"><aside class="sidebar"><div class="sidebar-header"><div><span class="eyebrow">CHARACTER LAB</span><h1>Chessracter<span class="brand-dot">.</span></h1></div><button class="icon-button" title="Yerel çalışma alanı">⌘</button></div><div class="sidebar-note"><span class="signal-bars"><i></i><i></i><i></i></span><div><b>Yerel mod açık</b><span>Ücretli API yok · cache hazır</span></div></div><div class="sidebar-section"><div class="section-label"><span>Karakter dosyaları</span><span class="mono tiny">${String(2 + readSavedCharacters().length).padStart(2, '0')}</span></div><div class="character-list">${renderCharacterList()}</div></div><div class="sidebar-section upload-section"><div class="section-label"><span>Yeni DNA</span><span class="mono tiny">PGN</span></div><label class="upload-drop" for="pgn-input"><input id="pgn-input" type="file" accept=".pgn,text/plain"/><span class="upload-icon">↑</span><b>100 maça kadar PGN yükle</b><small>${escapeHtml(state.uploadNote)}</small></label><button class="sample-button" data-action="load-sample">Örnek maçı yükle <span>↗</span></button></div><div class="sidebar-bottom"><div class="sync-state"><span class="sync-icon">↻</span><div><b>GitHub mirror</b><span>${escapeHtml(state.repoStatus)}</span></div></div><div class="sidebar-credits"><span>CHESSRACTER / MVP 0.1</span><span>EVREN READY</span></div></div></aside><main class="main-area"><header class="topbar"><div class="breadcrumb"><span>WORKSPACE</span><b>/</b><strong>LIVE MATCH</strong></div><div class="top-actions"><span class="engine-status"><i></i> ${escapeHtml(stockfishConnectionNote().split(';')[0])}</span><button class="ghost-button" data-action="reset">Yeni oyun</button><button class="primary-button" data-action="export-profile">Profile.json <span>↓</span></button></div></header><div class="content-grid"><section class="board-column"><div class="match-heading"><div><div class="eyebrow">LIVE MATCH / ${state.opening === 'Opening not locked' ? 'OPENING SCAN' : escapeHtml(state.opening.toUpperCase())}</div><h2>${escapeHtml(profile.name)} <span>vs</span> you</h2><p>${escapeHtml(profile.tagline || '')}</p></div><div class="match-score"><span class="mono tiny">POSITION EVAL</span><strong>${state.analysis ? `${state.analysis.evalCp >= 0 ? '+' : ''}${(state.analysis.evalCp / 100).toFixed(2)}` : '+0.00'}</strong><span class="eval-label">local heuristic</span></div></div><div class="board-frame"><div class="board-shell"><div class="board-top-labels"><span></span>${['a','b','c','d','e','f','g','h'].map((file) => `<span>${file}</span>`).join('')}</div><div class="board-body"><div class="board-ranks">${[8,7,6,5,4,3,2,1].map((rank) => `<span>${rank}</span>`).join('')}</div><div class="chess-board">${boardMarkup()}</div></div></div><div class="board-caption"><span><i class="turn-dot"></i>${state.botThinking ? `${escapeHtml(state.profile.name)} oynuyor` : state.chess.turn() === 'w' ? 'Sen oynuyorsun' : 'Bot sırasını tamamlıyor'}</span><span class="mono tiny">FEN ${escapeHtml(state.chess.fen().slice(0, 23))}…</span></div></div><div class="board-actions"><button class="action-button" data-action="analyze"><span>◌</span> Pozisyonu analiz et</button><button class="action-button" data-action="simulate" data-trigger="blunder_opponent"><span>◈</span> Olay simüle et</button><button class="action-button subtle" data-action="reset"><span>↺</span> Sıfırla</button></div>${renderMoveList()}</section><aside class="right-column">${renderChat()}<section class="analysis-card"><div class="card-heading compact"><div><span class="eyebrow">ENGINE SNAPSHOT</span><h2>Aday hamleler</h2></div><span class="mono tiny">MULTIPV ${state.analysis?.candidates?.length || 0}</span></div>${state.analysis?.candidates?.length ? `<div class="candidate-list">${state.analysis.candidates.slice(0, 4).map((candidate, index) => `<div class="candidate-row"><span class="candidate-rank">0${index + 1}</span><b>${candidate.san}</b><span class="candidate-score">${candidate.score.toFixed(2)}</span><span class="candidate-source">${candidate.source}</span></div>`).join('')}</div>` : '<div class="move-empty">Pozisyonu analiz et düğmesine bas.</div>'}</section></aside></div><div class="lower-area"><div class="tab-bar"><button class="tab ${state.tab === 'dna' ? 'active' : ''}" data-tab="dna">DNA profili <span>01</span></button><button class="tab ${state.tab === 'studio' ? 'active' : ''}" data-tab="studio">Diyalog stüdyosu <span>02</span></button><div class="tab-spacer"></div><span class="lower-note">${escapeHtml(state.pgnSummary || 'Demo verisi · 2 karakter · 12+ replik')}</span></div>${state.tab === 'dna' ? renderDNA() : renderDialogueStudio()}</div></main></div>`;
}

function render() {
  app.innerHTML = renderMain();
}

function hydrateCharacter(id) {
  const saved = findSavedCharacter(id);
  if (saved) {
    state.repoStatus = 'Cihazda kayıtlı analiz kullanılıyor';
    state.repoSource = 'local:storage';
    activatePack(saved);
    return;
  }
  state.repoStatus = 'GitHub mirror aranıyor…';
  render();
  loadCharacterPackage(id).then((pack) => {
    if (id !== state.selectedId) return;
    pack.dialogues = [...pack.dialogues, ...readCustomDialogues(id)];
    state.repoStatus = pack.status;
    state.repoSource = pack.source;
    activatePack(pack);
  });
}

function previewTrigger(trigger) {
  const previewManager = createDialogueManager(state.activePack.dialogues);
  const selected = previewManager.choose(trigger, baseContext({ moveNumber: Math.max(6, moveNumber()), evalDiff: 120 }));
  state.previewDialogue = selected || { mood: 'focused', rendered: `${titleCase(trigger)} için uygun koşul bulunamadı.`, text: '' };
  render();
}

function handlePgnUpload(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const text = String(reader.result || '');
    const collection = parsePgnCollection(text);
    if (!collection.games.length) {
      state.uploadNote = 'PGN okunamadı; örnek veriyi dene';
      render();
      return;
    }
    const baseName = String(file.name || 'PGN').replace(/\.[^.]+$/, '').trim() || 'PGN karakteri';
    const profile = analyzePgn(text, { id: nextCharacterId('imported'), name: baseName, accent: state.profile.accent });
    state.uploadNote = `${formatPgnSummary(collection)} analiz edildi`;
    if (collection.truncated) state.uploadNote += ` · ${collection.totalDetected} bulundu`;
    state.pgnSummary = `${formatPgnSummary(collection)} · ${profile.analysisNotes.engine}`;
    state.repoStatus = 'PGN DNA’sı kaydedildi';
    state.repoSource = 'local:pgn-analysis';
    activatePack(saveAnalyzedCharacter(profile, state.activePack.dialogues));
  };
  reader.readAsText(file);
}

app.addEventListener('click', (event) => {
  const template = event.target.closest('[data-dialogue-template]')?.dataset.dialogueTemplate;
  if (template) {
    const form = document.querySelector('#dialogue-form');
    if (!form) return;
    const values = {
      move: { trigger: 'move_sequence', plannedMoves: '', lastMoveSan: '', text: '{last_move}... güzel fikir, ama cevabım hazır.' },
      plan: { trigger: 'planned_sequence', plannedMoves: 'd4 c3 Be3', lastMoveSan: '', text: 'Planının ikinci adımını da gördüm: {last_move}.' },
      san: { trigger: 'special_move', plannedMoves: '', lastMoveSan: 'Qh5+', text: '{last_move} — şimdi hesap zamanı.' }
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
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'reset') return resetGame();
  if (action === 'load-sample') {
    const profile = analyzePgn(SAMPLE_PGN, { id: nextCharacterId('sample'), name: 'Örnek PGN', accent: state.profile.accent });
    state.uploadNote = '1 örnek oyun · DNA kaydedildi';
    state.pgnSummary = '1 örnek oyun · 40 yarım hamle · local heuristic';
    state.repoStatus = 'Örnek PGN’den yerel DNA kaydedildi';
    state.repoSource = 'local:pgn-analysis';
    activatePack(saveAnalyzedCharacter(profile, state.activePack.dialogues));
    return;
  }
  if (action === 'analyze') {
    state.analysisBusy = true;
    render();
    analyzeWithStockfish(state.chess).then((analysis) => {
      state.analysis = analysis;
      state.analysisBusy = false;
      render();
    }).catch(() => {
      state.analysis = analyzePosition(state.chess);
      state.analysisBusy = false;
      state.repoStatus = 'WASM kullanılamadı — yerel fallback aktif';
      render();
    });
    return;
  }
  if (action === 'simulate') { pushDialogue(event.target.closest('[data-action]')?.dataset.trigger || 'blunder_opponent', {}, true); render(); return; }
  if (action === 'export-profile') { downloadJson(`${state.profile.id || 'chessracter'}-profile.json`, state.profile); return; }
  if (action === 'export-dialogues') { downloadJson(`${state.profile.id || 'chessracter'}-dialogues.json`, { character: state.profile.name, dialogues: state.activePack.dialogues }); return; }
  const preview = event.target.closest('[data-preview-trigger]')?.dataset.previewTrigger;
  if (preview) { previewTrigger(preview); return; }
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'pgn-input' && event.target.files?.[0]) handlePgnUpload(event.target.files[0]);
});

app.addEventListener('submit', (event) => {
  if (event.target.id !== 'dialogue-form') return;
  event.preventDefault();
  const form = new FormData(event.target);
  const text = String(form.get('text') || '').trim();
  if (!text) return;
  const trigger = String(form.get('trigger') || 'custom_event').trim() || 'custom_event';
  const opening = String(form.get('opening') || '').trim();
  const lastMoveSan = String(form.get('lastMoveSan') || '').trim();
  const plannedMoves = String(form.get('plannedMoves') || '').trim().split(/\s+/).filter(Boolean);
  const sequenceStep = String(form.get('sequenceStep') || '').trim();
  const conditions = {};
  if (opening) conditions.opening = [opening];
  if (sequenceStep) conditions.sequenceStep = Number(sequenceStep);
  if (lastMoveSan) conditions.lastMoveSan = lastMoveSan;
  if (plannedMoves.length) conditions.plannedMoves = plannedMoves;
  state.activePack.dialogues.push({
    id: `custom-${Date.now()}`,
    trigger,
    mood: form.get('mood'),
    priority: 8,
    cooldownMoves: sequenceStep ? 0 : 3,
    ...(Object.keys(conditions).length ? { conditions } : {}),
    text
  });
  saveCustomDialogues();
  state.dialogueManager = createDialogueManager(state.activePack.dialogues);
  state.previewDialogue = { mood: form.get('mood'), rendered: text.replace('{last_move}', state.lastMove?.san || 'Qh5'), text };
  render();
});

state.analysis = analyzePosition(state.chess);
resetGame();
// Saved analysis characters restore offline; otherwise load the bundled Vera pack.
let initialCharacter = 'vera';
try { initialCharacter = localStorage.getItem(ACTIVE_CHARACTER_KEY) || 'vera'; } catch { /* private mode */ }
hydrateCharacter(findSavedCharacter(initialCharacter) ? initialCharacter : 'vera');
