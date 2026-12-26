import { Chess } from 'chess.js';
import { fillDialogueEnglish, getDefaultCharacter, listDefaultCharacters } from './data/characters.js';
import { analyzePgn, analyzePositionProfile } from './lib/analyzer.js';
import { botAdvantage, chooseBotMove, chooseBotMoveFromCandidates, computeGameMood, difficultyEngineOptions, findBookMove, staticEvalWhite } from './lib/bot.js';
import { coachLine, gradeMove, gradeStockfishMove, summarizeGameReview } from './lib/coach.js';
import { analyzePosition, analyzeWithStockfish, cancelLowPriorityAnalysis, getEngineStatus, subscribeEngineStatus, warmupStockfish } from './lib/engine.js';
import { detectMoveEvents } from './lib/events.js';
import { PERSONALITIES, createDialogueManager, derivePersonality, humanizeTrigger, moodLabel, normalizeDialogueTrigger, normalizeTriggerText, resolveTrigger } from './lib/dialogue.js';
import { downloadJson, downloadText } from './lib/exporter.js';
import { getLanguage, initLanguage, setLanguage, t } from './lib/i18n.js';
import { loadCharacterPackage } from './lib/repository.js';
import { SAMPLE_PGN, buildGamePgn, parsePgnCollection, formatPgnSummary } from './lib/pgn.js';
import { detectOpeningFromMoves } from './lib/openings.js';
import { fetchOnlinePgn, normalizeHandle } from './lib/online.js';
import { computeCapturedMaterial } from './lib/captured.js';
import { PIECE_SETS, pieceSvg, setPieceSet } from './lib/pieces.js';
import { renderBoardArrows, sanToArrow } from './lib/arrows.js';
import { buildScorecardData, shareScorecard } from './lib/scorecard.js';
import { createCloud, mergeHistory } from './lib/cloud.js';
import { playSound, soundForGameOver, soundForMove } from './lib/sound.js';
import { hapticForGameOver, hapticForMove, triggerHaptic } from './lib/haptics.js';
import { speakDialogue, stopSpeaking } from './lib/tts.js';
import { ACTIVE_CHARACTER_KEY, MAX_SAVED_CHARACTERS, SAVED_CHARACTERS_KEY, createBundle, mergeSavedCharacters, normalizePack, parseBundle } from './lib/storage.js';
import { createBackNavController, dismissTopOverlay } from './lib/backnav.js';
import { debugLog, initDebugConsole, registerSecretTap } from './lib/debug.js';
import { applyCharacterEdits, buildMistakePuzzle, evaluatePuzzleAttempt, parsePlayFromInput } from './lib/training.js';
import { arenaSpeedMs, createArenaState, createLeagueState, pickArenaDefaultOpponents, pickLeagueRoster, recordLeagueMatchResult, scaleProfileForDifficulty } from './lib/arena.js';
import { generateChess960Fen, randomChess960Id } from './lib/chess960.js';
import { buildGauntletStages, createGauntletState, currentGauntletStage, nextGauntletStage, readGauntletStats, recordGauntletProgress, resolveGauntletMatch } from './lib/gauntlet.js';
import { createDrillSession, currentDrillLine, evaluateDrillMove, getExpectedDrillMove } from './lib/drill.js';
import { buildCupParticipants, createTournamentState, getOpponentForMatch, getUserMatchInCurrentRound, HUMAN_PLAYER_ID, readCupStats, recordCupOutcome, recordTournamentMatchResult, simulateRemainingRoundMatches } from './lib/tournament.js';
import { measureStorageUsage, pruneOldCharacters, pruneOldGames, safeSetItem } from './lib/quota.js';
import { BOARD_THEMES, escapeHtml, evalWhitePercent, formatCandidateScore, formatEvalLabel, formatMs, localizedField, triggerLabel } from './ui/helpers.js';
import { boardMarkup, renderArenaPanel, renderBoardBubble, renderBoardThemePicker, renderClock, renderCupPanel, renderDrillBanner, renderEvalBar, renderFenLoader, renderGameOver, renderGauntletBanner, renderMoveList, renderPieceSetPicker, renderPlayerStrip, renderPromotionPicker, renderPuzzleBanner, renderSavedGames, renderUpdateToast } from './ui/board.js';
import { renderSidebar } from './ui/sidebar.js';
import { renderCandidatesCard, renderChat } from './ui/chat.js';
import { renderAnalysis, renderDNA, renderDialogueStudio } from './ui/inspector.js';
import './styles.css';

const app = document.querySelector('#app');
const APP_VERSION = '2.0.0';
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
const PIECE_SET_KEY = 'chessracter:piece-set';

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
function writeSavedGames(list) {
  const res = safeSetItem(SAVED_GAMES_KEY, JSON.stringify(list));
  if (res.quotaExceeded) {
    state.repoStatus = t('storage.quotaExceeded');
    state.showStoragePanel = true;
  }
  return res.ok;
}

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
  showStoragePanel: false,
  arena: createArenaState(),
  showFenLoader: false,
  fenInputDraft: '',
  fenSidePref: 'auto',
  fenError: '',
  startFen: null,
  puzzle: null,
  puzzleChess: null,
  gauntlet: null,
  gauntletStats: readGauntletStats(),
  cup: null,
  cupStats: readCupStats(),
  drill: null,
  drillChess: null,
  drillTimer: null,
  chess960Id: null,
  editingDna: false,
  dnaDraftAccent: '',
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
  pieceSet: PIECE_SETS.includes(readPref(PIECE_SET_KEY, 'staunton')) ? readPref(PIECE_SET_KEY, 'staunton') : 'staunton',
  showMoreActions: false,
  updateReady: false,
  toast: null,
  bubble: null
};
setPieceSet(state.pieceSet);
state.repoStatus = t('status.defaultLocal');
state.uploadNote = t('upload.defaultNote');
state.savedGames = readSavedGames();
const cloud = createCloud();
const backNav = createBackNavController({
  getState: () => state,
  onDismiss: (layer) => {
    debugLog('BACKNAV', 'dismissed', { layer });
    if (layer === 'arena') stopArenaLoop();
    if (layer === 'drill') stopDrillTimer();
    render();
  }
});
initDebugConsole({ getState: () => state });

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
let toastTimer = null;

function showToast(message, { duration = 2600 } = {}) {
  const text = String(message || '').trim();
  if (!text) return;
  state.toast = text;
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastTimer = null;
    if (state.toast === text) {
      state.toast = null;
      const el = app.querySelector('.app-toast');
      if (el) el.remove();
    }
  }, duration);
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
  const res = safeSetItem(SAVED_CHARACTERS_KEY, JSON.stringify(list));
  if (res.quotaExceeded) {
    state.repoStatus = t('storage.quotaExceeded');
    state.showStoragePanel = true;
  }
  return res.ok;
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
  if (state.drill?.active && state.drillChess) return state.drillChess;
  if (state.puzzle && state.puzzleChess) return state.puzzleChess;
  if (!isViewingHistory()) return state.chess;
  const replay = state.startFen ? new Chess(state.startFen) : new Chess();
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
  if (state.arena?.open) {
    stopArenaLoop();
    state.arena.open = false;
  }
  state.botThinking = false;
  state.activePack = pack;
  state.profile = pack.profile;
  state.selectedId = pack.profile.id;
  state.previewDialogue = null;
  state.pendingPromotion = null;
  state.viewPly = null;
  state.editingDna = false;
  state.dnaDraftAccent = '';
  state.puzzle = null;
  state.puzzleChess = null;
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
  handleGauntletGameOver();
  handleCupGameOver();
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

function moveNumber() { return Math.ceil(state.moves.length / 2); }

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
    grade: entry.grade || null,
    speakerName: entry.speakerName || null,
    speakerAccent: entry.speakerAccent || null,
    speakerProfile: entry.speakerProfile || null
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

  const replay = state.startFen ? new Chess(state.startFen) : new Chess();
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

function resetGame({ speak = true, keepGauntlet = false, keepCup = false, customStartFen = null, chess960Id = null } = {}) {
  debugLog('RESET', 'called', { moves: state.moves.length, arena: state.arena?.open, botThink: state.botThinking });
  stopArenaLoop();
  stopDrillTimer();
  state.arena.open = false;
  state.drill = null;
  state.drillChess = null;
  if (!keepGauntlet) state.gauntlet = null;
  if (!keepCup) state.cup = null;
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
  state.chess = customStartFen ? new Chess(customStartFen) : new Chess();
  state.startFen = customStartFen || null;
  state.chess960Id = chess960Id;
  state.puzzle = null;
  state.puzzleChess = null;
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

function canUndo() {
  if (state.drill?.active) {
    return state.drill.ply > 0 || Boolean(state.drill.lastWrongSan);
  }
  if (state.puzzle) {
    return state.puzzle.status !== 'active' || state.puzzle.attempts > 0 || Boolean(state.puzzle.lastTrySan);
  }
  if (state.arena?.open) {
    return state.moves.length > 0;
  }
  if (!state.moves.length) return false;
  if (state.playerSide === 'b' && state.moves.length === 1 && state.chess.turn() === 'b') return false;
  return true;
}

function undoMove() {
  debugLog('UNDO', 'called', { moves: state.moves.length, botThink: state.botThinking, side: state.playerSide, turn: state.chess.turn(), arena: state.arena?.open, puzzle: Boolean(state.puzzle) });
  // Drill mode: restart current opening line from ply 0.
  if (state.drill?.active) {
    restartCurrentDrillLine();
    return;
  }
  // Puzzle mode: reset the current puzzle attempt cleanly without touching the live game.
  if (state.puzzle) {
    state.puzzleChess = new Chess(state.puzzle.fen);
    state.puzzle.status = 'active';
    state.puzzle.lastTrySan = '';
    state.puzzle.hintShown = false;
    state.selectedSquare = null;
    state.pendingPromotion = null;
    state.hint = null;
    render();
    return;
  }

  // Arena mode: pause the duel and step back 1 ply.
  if (state.arena?.open) {
    stopArenaLoop();
    const history = state.chess.history({ verbose: true });
    if (!history.length) return;
    state.chess.undo();
    state.selectedSquare = null;
    state.pendingPromotion = null;
    state.viewPly = null;
    state.hint = null;
    state.moves = state.chess.history({ verbose: true });
    state.lastMove = state.moves.length ? state.moves[state.moves.length - 1] : null;
    state.analysis = analyzePosition(state.chess);
    state.opening = currentOpening();
    state.gameEpoch += 1;
    state.reviewToken += 1;
    state.gameReview = null;
    state.pendingSlide = null;
    stopSpeaking();
    cancelLowPriorityAnalysis();
    render();
    return;
  }

  // Normal mode: break any pending botThinking lock immediately so Undo always responds.
  const wasThinking = state.botThinking;
  state.botThinking = false;
  const history = state.chess.history({ verbose: true });
  if (!history.length) {
    if (wasThinking) render();
    return;
  }
  if (state.playerSide === 'b' && history.length === 1 && !wasThinking) return;
  if (wasThinking) {
    // Player just moved and bot hasn't replied yet -> undo the player's 1 ply.
    state.chess.undo();
  } else if (history.length >= 2 && history[history.length - 1].color === botSide()) {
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
  if (state.drill?.active) {
    if (state.drill.status === 'active') {
      state.drill.hintShown = true;
      render();
    }
    return;
  }
  if (state.puzzle) {
    if (state.puzzle.status === 'active') {
      state.puzzle.hintShown = true;
      render();
    }
    return;
  }
  if (state.arena?.open || state.botThinking || state.chess.isGameOver()) return;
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
  const white = state.arena?.open ? (state.arena.whitePack?.profile?.name || t('arena.white')) : (state.playerSide === 'w' ? state.playerName : state.profile.name);
  const black = state.arena?.open ? (state.arena.blackPack?.profile?.name || t('arena.black')) : (state.playerSide === 'w' ? state.profile.name : state.playerName);
  const pgn = state.startFen ? `${state.chess.pgn().trim()}\n` : `${buildGamePgn(state.moves, { white, black }).trim()}\n`;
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
  if (!state.moves.length) { state.repoStatus = t('status.pgnEmpty'); showToast(state.repoStatus); render(); return; }
  const entry = makeGameEntry({ source: 'manual' });
  if (state.savedGames.some((game) => game.pgn === entry.pgn)) {
    state.repoStatus = t('status.gameAlreadySaved');
    showToast(state.repoStatus);
    render();
    return;
  }
  state.savedGames = [entry, ...state.savedGames].slice(0, 100);
  writeSavedGames(state.savedGames);
  pushSavedGameToCloud(entry);
  state.repoStatus = t('status.gameSaved');
  showToast(state.repoStatus);
  render();
}

function loadGame(id) {
  const entry = state.savedGames.find((g) => g.id === id);
  if (!entry) return;
  stopArenaLoop();
  state.arena.open = false;
  state.botThinking = false;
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
  state.startFen = state.chess.header?.()?.FEN || null;
  state.puzzle = null;
  state.puzzleChess = null;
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


function startFromCustomPosition(rawText, sideChoice = 'auto') {
  state.fenInputDraft = String(rawText || '');
  state.fenSidePref = ['auto', 'w', 'b'].includes(sideChoice) ? sideChoice : 'auto';
  const parsed = parsePlayFromInput(rawText);
  if (parsed.error) {
    state.fenError = t(parsed.error);
    render();
    return;
  }
  stopArenaLoop();
  state.arena.open = false;
  state.botThinking = false;
  state.gameEpoch += 1;
  state.reviewToken += 1;
  state.gameReview = null;
  state.lastCoachEntry = null;
  state.pendingSlide = null;
  state.puzzle = null;
  state.puzzleChess = null;
  stopSpeaking();
  cancelLowPriorityAnalysis();
  stopClock();

  state.chess = parsed.chess;
  state.startFen = parsed.startFen;
  state.playerSide = state.fenSidePref === 'auto' ? parsed.turn : state.fenSidePref;
  state.flipped = state.playerSide === 'b';
  writePref(FLIP_KEY, state.flipped);
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.viewPly = null;
  state.hint = null;
  state.moves = state.chess.history({ verbose: true });
  state.lastMove = state.moves.length ? state.moves[state.moves.length - 1] : null;
  state.analysis = analyzePosition(state.chess);
  state.opening = currentOpening();
  state.gameMood = computeGameMood({ chess: state.chess, profile: state.profile, lastGrade: null, botColor: botSide() });
  state.gameOverRecorded = false;
  state.clock.timeoutWinner = null;
  state.chat = [];
  state.lastSpokenPly = state.moves.length;
  state.bubble = null;
  state.showFenLoader = false;
  state.fenError = '';
  state.repoStatus = parsed.kind === 'pgn'
    ? t('training.loadedPgn', { plies: state.moves.length })
    : t('training.loadedFen');
  clearTraits();
  pushDialogue('game_start', {}, true);
  if (state.clock.enabled) startClock();
  render();
  if (!state.chess.isGameOver() && state.chess.turn() === botSide()) scheduleBotMove();
  else refreshLiveEval();
}

function startMistakePuzzle(plyIndex, bestMove, grade) {
  const puzzle = buildMistakePuzzle(state.moves, plyIndex, {
    bestMove,
    grade,
    startFen: state.startFen
  });
  if (!puzzle) return;
  state.puzzle = puzzle;
  state.puzzleChess = new Chess(puzzle.fen);
  state.viewPly = null;
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.hint = null;
  state.flipped = puzzle.color === 'b';
  render();
  app.querySelector('.board-frame')?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
}

function exitMistakePuzzle() {
  state.puzzle = null;
  state.puzzleChess = null;
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.hint = null;
  state.flipped = state.playerSide === 'b';
  render();
}

function attemptPuzzleMove(from, to, promotion = 'q', { skipSlide = false } = {}) {
  if (!state.puzzle || !state.puzzleChess || state.puzzle.status !== 'active') return;
  const probe = new Chess(state.puzzle.fen);
  let played = null;
  try {
    played = probe.move({ from, to, promotion });
  } catch {
    state.selectedSquare = null;
    updateBoardOnly();
    return;
  }
  const result = evaluatePuzzleAttempt(state.puzzle, played);
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.hint = null;

  if (result.solved) {
    state.puzzleChess = probe;
    state.puzzle.status = 'solved';
    state.puzzle.lastTrySan = '';
    state.pendingSlide = skipSlide ? null : { from: played.from, to: played.to };
    sound('promotion');
    haptic('promotion');
    render();
    return;
  }

  state.puzzle.attempts += 1;
  state.puzzle.lastTrySan = result.triedSan;
  sound('move');
  haptic('capture');
  render();
}

function revealPuzzleSolution() {
  if (!state.puzzle || state.puzzle.status !== 'active') return;
  const { from, to, promotion } = state.puzzle.solution;
  const probe = new Chess(state.puzzle.fen);
  try {
    probe.move({ from, to, promotion: promotion || 'q' });
    state.puzzleChess = probe;
    state.puzzle.status = 'revealed';
    state.puzzle.lastTrySan = '';
    state.selectedSquare = null;
    state.hint = null;
    state.pendingSlide = { from, to };
    sound('check');
    render();
  } catch {
    /* ignore */
  }
}

function saveDnaProfileEdits(formData) {
  const edits = {
    name: formData.get('name'),
    title: formData.get('title'),
    tagline: formData.get('tagline'),
    accent: formData.get('accent') || state.dnaDraftAccent || state.profile.accent,
    aggressiveness: Number(formData.get('aggressiveness')) / 100,
    tradePreference: Number(formData.get('tradePreference')) / 100,
    blunderRate: Number(formData.get('blunderRate')) / 100,
    tacticalSharpness: Number(formData.get('tacticalSharpness')) / 100
  };
  const presetId = String(formData.get('dialoguePreset') || '').trim();
  const presetDialogues = presetId ? getDefaultCharacter(presetId).dialogues : null;

  const isSaved = Boolean(findSavedCharacter(state.selectedId));
  const sourcePack = isSaved
    ? state.activePack
    : {
        profile: { ...structuredClone(state.profile), id: nextCharacterId('custom'), source: 'local:custom-dna' },
        dialogues: structuredClone(state.activePack.dialogues)
      };

  const updated = applyCharacterEdits(sourcePack, edits, { presetDialogues });
  const persisted = saveAnalyzedCharacter(updated.profile, updated.dialogues);
  state.editingDna = false;
  state.dnaDraftAccent = '';
  state.repoStatus = t('dna.savedEdits', { name: persisted.profile.name });
  activatePack(persisted, { reset: false, keepGame: true });
}


function resolvePackById(id) {
  const saved = findSavedCharacter(id);
  if (saved) return structuredClone(saved);
  const pack = getDefaultCharacter(id);
  pack.dialogues = [...pack.dialogues, ...readCustomDialogues(pack.profile.id)];
  return pack;
}

function listAllCharacterProfiles() {
  return [...listDefaultCharacters(), ...readSavedCharacters().map((entry) => entry.profile)];
}

function stopArenaLoop() {
  if (state.arena.timer) {
    window.clearTimeout(state.arena.timer);
    state.arena.timer = null;
  }
  if (state.arena.leagueTimer) {
    window.clearTimeout(state.arena.leagueTimer);
    state.arena.leagueTimer = null;
  }
  state.arena.running = false;
  state.arena.thinking = false;
}

function ensureArenaPacks() {
  const allIds = listAllCharacterProfiles().map((p) => p.id);
  const fallback = pickArenaDefaultOpponents(allIds);
  if (!allIds.includes(state.arena.whiteId)) state.arena.whiteId = fallback.whiteId;
  if (!allIds.includes(state.arena.blackId)) state.arena.blackId = fallback.blackId;
  state.arena.whitePack = resolvePackById(state.arena.whiteId);
  state.arena.blackPack = resolvePackById(state.arena.blackId);
  state.arena.managers = {
    w: createDialogueManager(state.arena.whitePack.dialogues),
    b: createDialogueManager(state.arena.blackPack.dialogues)
  };
  state.arena.moods = { w: 'focused', b: 'focused' };
}

function pushArenaDialogue(side, trigger, extra = {}, force = false) {
  if (!state.chatEnabled || !state.arena.open) return null;
  const pack = side === 'w' ? state.arena.whitePack : state.arena.blackPack;
  const oppPack = side === 'w' ? state.arena.blackPack : state.arena.whitePack;
  const manager = state.arena.managers[side];
  if (!pack || !manager) return null;
  const ply = state.moves.length;
  if (!force && state.lastSpokenPly === ply) return null;
  const evalCp = currentEvalWhiteCp();
  const context = {
    player: oppPack?.profile?.name || 'Rival',
    opponent: pack.profile.name,
    opening: state.opening,
    move_number: moveNumber(),
    moveNumber: moveNumber(),
    last_move: state.lastMove?.san || '—',
    eval_diff: formatEvalLabel(evalCp),
    evalDiff: evalCp,
    moveHistorySan: state.moves.map((m) => m.san),
    lang: lang(),
    tone: state.tone,
    mood: state.arena.moods[side] || 'focused',
    ...extra
  };
  const chosen = manager.choose(trigger, context);
  if (!chosen) return null;
  const enriched = {
    ...chosen,
    speakerSide: side,
    speakerName: `${side === 'w' ? '♔' : '♚'} ${pack.profile.name}`,
    speakerAccent: pack.profile.accent || '#8bbcc8',
    speakerProfile: pack.profile
  };
  state.chat.push(enriched);
  state.lastSpokenPly = ply;
  setBubble(enriched);
  if (state.chat.length > 10) state.chat.shift();
  if (trigger !== 'game_start') speakLine(enriched.rendered, enriched.mood);
  return enriched;
}

function openArenaMode({ preserveMode = false } = {}) {
  stopArenaLoop();
  stopDrillTimer();
  state.botThinking = false;
  state.gauntlet = null;
  state.cup = null;
  state.drill = null;
  state.drillChess = null;
  if (!preserveMode && !state.arena.mode) state.arena.mode = 'duel';
  stopClock();
  stopSpeaking();
  cancelLowPriorityAnalysis();
  state.gameEpoch += 1;
  state.reviewToken += 1;
  state.gameReview = null;
  state.puzzle = null;
  state.puzzleChess = null;
  state.showFenLoader = false;
  state.drawerOpen = false;
  state.arena.open = true;
  ensureArenaPacks();
  state.chess = new Chess();
  state.startFen = null;
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.viewPly = null;
  state.lastMove = null;
  state.moves = [];
  state.analysis = analyzePosition(state.chess);
  state.opening = 'Opening not locked';
  state.chat = [];
  state.bubble = null;
  state.lastSpokenPly = -1;
  state.flipped = false;
  pushArenaDialogue('w', 'game_start', {}, true);
  pushArenaDialogue('b', 'game_start', {}, true);
  render();
}

function exitArenaMode() {
  stopArenaLoop();
  state.arena.open = false;
  resetGame();
}

function startArenaDuel() {
  if (!state.arena.open) state.arena.open = true;
  stopArenaLoop();
  state.botThinking = false;
  stopClock();
  stopSpeaking();
  cancelLowPriorityAnalysis();
  state.gameEpoch += 1;
  state.reviewToken += 1;
  state.gameReview = null;
  ensureArenaPacks();
  state.chess = new Chess();
  state.startFen = null;
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.viewPly = null;
  state.lastMove = null;
  state.moves = [];
  state.analysis = analyzePosition(state.chess);
  state.opening = 'Opening not locked';
  state.chat = [];
  state.bubble = null;
  state.lastSpokenPly = -1;
  state.arena.running = true;
  pushArenaDialogue('w', 'game_start', {}, true);
  pushArenaDialogue('b', 'game_start', {}, true);
  render();
  scheduleArenaTurn();
}

function pauseArenaDuel() {
  stopArenaLoop();
  state.repoStatus = t('arena.paused');
  render();
}

function resumeArenaDuel() {
  if (!state.arena.open || state.chess.isGameOver()) return;
  state.arena.running = true;
  render();
  scheduleArenaTurn();
}

function afterArenaMove(move, evalBeforeWhite) {
  state.lastMove = move;
  state.viewPly = null;
  state.gameReview = null;
  state.reviewToken += 1;
  state.pendingSlide = { from: move.from, to: move.to };
  sound(soundForMove(move));
  haptic(hapticForMove(move));
  state.moves = state.chess.history({ verbose: true });
  state.opening = currentOpening();
  const afterEvalWhite = staticEvalWhite(state.chess);
  const moverSide = move.color;
  const oppSide = moverSide === 'w' ? 'b' : 'w';
  state.arena.moods.w = computeGameMood({ chess: state.chess, profile: state.arena.whitePack.profile, botColor: 'w' });
  state.arena.moods.b = computeGameMood({ chess: state.chess, profile: state.arena.blackPack.profile, botColor: 'b' });

  const moves = state.moves;
  const sameSideHistory = moves.filter((m) => m.color === moverSide).map((m) => m.san);
  pushArenaDialogue(moverSide, 'special_move', {}, true);
  pushArenaDialogue(moverSide, 'planned_sequence', { sequenceStep: sameSideHistory.length, moveHistorySan: sameSideHistory }, true);

  const events = detectMoveEvents({
    move,
    moves,
    beforeEval: evalBeforeWhite,
    afterEval: afterEvalWhite,
    opening: state.opening,
    openingLocked: state.opening !== 'Opening not locked',
    botAdv: botAdvantage(state.chess, moverSide),
    pieceCount: state.chess.board().flat().filter(Boolean).length,
    playerColor: oppSide
  });
  for (const ev of events) {
    const speaker = ev.trigger === 'in_check' || ev.trigger === 'blunder_opponent' ? oppSide : moverSide;
    if (pushArenaDialogue(speaker, ev.trigger, ev.extra || {}, Boolean(ev.force))) break;
  }

  if (state.chess.isGameOver()) {
    const wasRunning = state.arena.running;
    stopArenaLoop();
    sound(soundForGameOver(state.chess));
    haptic(hapticForGameOver(state.chess));
    let leagueRes = '1/2-1/2';
    if (state.chess.isDraw() || state.chess.isStalemate()) {
      pushArenaDialogue('w', 'draw', {}, true);
      pushArenaDialogue('b', 'draw', {}, true);
    } else {
      const winnerSide = state.chess.turn() === 'w' ? 'b' : 'w';
      const loserSide = winnerSide === 'w' ? 'b' : 'w';
      leagueRes = winnerSide === 'w' ? '1-0' : '0-1';
      pushArenaDialogue(winnerSide, 'game_win', {}, true);
      pushArenaDialogue(loserSide, 'game_loss', {}, true);
    }
    if (state.arena.mode === 'league' && state.arena.league) {
      recordLeagueMatchResult(state.arena.league, leagueRes);
      if (wasRunning && !state.arena.league.finished) {
        const epoch = state.gameEpoch;
        state.arena.leagueTimer = window.setTimeout(() => {
          state.arena.leagueTimer = null;
          if (epoch === state.gameEpoch && state.arena.open && state.arena.mode === 'league') {
            advanceArenaLeagueMatch();
          }
        }, 1600);
      }
    }
  }
  render();
}

function executeArenaMove({ singleStep = false } = {}) {
  if (!state.arena.open || state.arena.thinking || state.chess.isGameOver()) return;
  const side = state.chess.turn();
  const pack = side === 'w' ? state.arena.whitePack : state.arena.blackPack;
  if (!pack) return;
  const epoch = state.gameEpoch;
  const fen = state.chess.fen();
  const scaled = scaleProfileForDifficulty(pack.profile, state.difficulty);
  state.arena.thinking = true;
  render();

  const finishMove = (candidate, engineAnalysis = null) => {
    if (epoch !== state.gameEpoch || !state.arena.open || state.chess.fen() !== fen || state.chess.isGameOver()) {
      state.arena.thinking = false;
      render();
      return;
    }
    state.arena.thinking = false;
    if (!candidate) {
      stopArenaLoop();
      render();
      return;
    }
    if (engineAnalysis) state.analysis = engineAnalysis;
    const evalBefore = staticEvalWhite(state.chess);
    try {
      const move = state.chess.move({ from: candidate.from, to: candidate.to, promotion: candidate.promotion || 'q' });
      afterArenaMove(move, evalBefore);
      if (!singleStep && state.arena.running && !state.chess.isGameOver()) {
        scheduleArenaTurn();
      }
    } catch {
      stopArenaLoop();
      render();
    }
  };

  const book = findBookMove(state.chess, scaled, { weighted: true });
  if (book && Math.random() < 0.85) {
    finishMove(book, analyzePosition(state.chess));
    return;
  }

  const opts = { ...difficultyEngineOptions(state.difficulty), movetime: Math.min(480, difficultyEngineOptions(state.difficulty).movetime), priority: 'high' };
  analyzeWithStockfish(state.chess, opts)
    .then((analysis) => {
      if (epoch !== state.gameEpoch || !state.arena.open || state.chess.fen() !== fen) return;
      const candidate = chooseBotMoveFromCandidates(state.chess, scaled, analysis.candidates, { difficulty: state.difficulty });
      finishMove(candidate, analysis);
    })
    .catch(() => {
      if (epoch !== state.gameEpoch || !state.arena.open || state.chess.fen() !== fen) return;
      const candidate = chooseBotMove(state.chess, scaled);
      finishMove(candidate, analyzePosition(state.chess));
    });
}

function scheduleArenaTurn() {
  if (!state.arena.open || !state.arena.running || state.arena.thinking || state.chess.isGameOver()) return;
  if (state.arena.timer) window.clearTimeout(state.arena.timer);
  const epoch = state.gameEpoch;
  state.arena.timer = window.setTimeout(() => {
    state.arena.timer = null;
    if (epoch !== state.gameEpoch || !state.arena.open || !state.arena.running) return;
    executeArenaMove({ singleStep: false });
  }, arenaSpeedMs(state.arena.speedMs));
}

function handlePruneGames() {
  const { kept, removed } = pruneOldGames(state.savedGames, 20);
  if (!removed) {
    state.repoStatus = t('storage.nothingToPrune');
    render();
    return;
  }
  state.savedGames = kept;
  writeSavedGames(kept);
  state.repoStatus = t('storage.prunedGames', { count: removed });
  showToast(state.repoStatus);
  render();
}

function handlePruneCharacters() {
  const saved = readSavedCharacters();
  const protectedIds = [state.selectedId, state.arena.whiteId, state.arena.blackId];
  const { kept, removed } = pruneOldCharacters(saved, { protectedIds, keep: 10 });
  if (!removed) {
    state.repoStatus = t('storage.nothingToPrune');
    render();
    return;
  }
  writeSavedCharacters(kept);
  state.repoStatus = t('storage.prunedChars', { count: removed });
  showToast(state.repoStatus);
  render();
}


// --- v1.9.0: Arena Mini League ---
function ensureArenaLeague() {
  const allProfiles = listAllCharacterProfiles();
  if (!state.arena.league || !state.arena.league.roster?.length) {
    state.arena.league = createLeagueState(pickLeagueRoster(allProfiles, 4));
  }
  const f = state.arena.league.fixtures[state.arena.league.currentIndex];
  if (f) {
    state.arena.whiteId = f.whiteId;
    state.arena.blackId = f.blackId;
  }
}

function setArenaMode(mode) {
  stopArenaLoop();
  state.arena.mode = mode === 'league' ? 'league' : 'duel';
  if (state.arena.mode === 'league') {
    ensureArenaLeague();
  }
  openArenaMode({ preserveMode: true });
}

function startArenaLeague() {
  stopArenaLoop();
  state.arena.open = true;
  state.arena.mode = 'league';
  const allProfiles = listAllCharacterProfiles();
  const roster = (state.arena.league?.roster?.length >= 2)
    ? state.arena.league.roster
    : pickLeagueRoster(allProfiles, 4);
  state.arena.league = createLeagueState(roster);
  const first = state.arena.league.fixtures[0];
  if (!first) {
    render();
    return;
  }
  state.arena.whiteId = first.whiteId;
  state.arena.blackId = first.blackId;
  startArenaDuel();
}

function advanceArenaLeagueMatch() {
  if (!state.arena.open || state.arena.mode !== 'league' || !state.arena.league) return;
  if (state.arena.league.finished) {
    render();
    return;
  }
  const nextFixture = state.arena.league.fixtures[state.arena.league.currentIndex];
  if (!nextFixture) return;
  state.arena.whiteId = nextFixture.whiteId;
  state.arena.blackId = nextFixture.blackId;
  startArenaDuel();
}

function updateLeagueSlot(slotIndex, charId) {
  if (state.arena.running) return;
  const allProfiles = listAllCharacterProfiles();
  const current = state.arena.league?.roster?.slice() || pickLeagueRoster(allProfiles, 4);
  while (current.length < 4) current.push('');
  current[slotIndex] = charId;
  const clean = [...new Set(current.filter(Boolean))];
  if (clean.length < 2) return;
  state.arena.league = createLeagueState(clean);
  const f = state.arena.league.fixtures[0];
  if (f) {
    state.arena.whiteId = f.whiteId;
    state.arena.blackId = f.blackId;
  }
  openArenaMode({ preserveMode: true });
}

// --- v1.9.0: Gauntlet Boss Ladder ---
function launchGauntletStage() {
  const stage = currentGauntletStage(state.gauntlet);
  if (!stage) return;
  state.difficulty = stage.difficulty;
  writePref(DIFFICULTY_KEY, stage.difficulty);
  state.tone = stage.tone;
  writePref(CHAT_TONE_KEY, stage.tone);
  state.sidePref = 'w';
  writePref(PLAYER_SIDE_KEY, 'w');
  const pack = resolvePackById(stage.characterId);
  state.activePack = pack;
  state.profile = pack.profile;
  state.selectedId = pack.profile.id;
  state.dialogueManager = createDialogueManager(pack.dialogues);
  state.drawerOpen = false;
  resetGame({ speak: true, keepGauntlet: true });
}

function startGauntletMode() {
  stopArenaLoop();
  stopDrillTimer();
  state.arena.open = false;
  state.cup = null;
  state.drill = null;
  state.drillChess = null;
  state.puzzle = null;
  state.puzzleChess = null;
  const stages = buildGauntletStages(listAllCharacterProfiles());
  state.gauntlet = createGauntletState(stages);
  state.gauntletStats = readGauntletStats();
  launchGauntletStage();
}

function exitGauntletMode() {
  state.gauntlet = null;
  resetGame();
}

function handleGauntletGameOver() {
  if (!state.gauntlet?.active || state.gauntlet.status !== 'playing') return;
  let outcome = 'draw';
  if (state.clock.timeoutWinner) {
    outcome = state.clock.timeoutWinner === state.playerSide ? 'win' : 'loss';
  } else if (state.chess.isDraw() || state.chess.isStalemate()) {
    outcome = 'draw';
  } else {
    const winner = state.chess.turn() === 'w' ? 'b' : 'w';
    outcome = winner === state.playerSide ? 'win' : 'loss';
  }
  state.gauntlet = resolveGauntletMatch(state.gauntlet, outcome);
  state.gauntletStats = recordGauntletProgress(state.gauntlet);
}

// --- v1.9.0: Personal Opening Drill ---
function stopDrillTimer() {
  if (state.drillTimer) {
    window.clearTimeout(state.drillTimer);
    state.drillTimer = null;
  }
}

function scheduleDrillBotStep() {
  stopDrillTimer();
  if (!state.drill?.active || state.drill.status !== 'active' || !state.drillChess) return;
  const line = currentDrillLine(state.drill);
  const expected = getExpectedDrillMove(state.drill);
  if (!line || !expected) return;
  if (expected.color === line.playerSide) return;

  state.drillTimer = window.setTimeout(() => {
    state.drillTimer = null;
    if (!state.drill?.active || state.drill.status !== 'active' || !state.drillChess) return;
    const exp = getExpectedDrillMove(state.drill);
    if (!exp) return;
    try {
      const mv = state.drillChess.move({ from: exp.from, to: exp.to, promotion: exp.promotion || 'q' });
      state.drill.ply += 1;
      state.pendingSlide = { from: mv.from, to: mv.to };
      sound(soundForMove(mv));
      const curLine = currentDrillLine(state.drill);
      if (curLine && state.drill.ply >= curLine.moves.length) {
        state.drill.status = 'line_done';
        state.drill.completed += 1;
      }
      render();
      if (state.drill.status === 'active') scheduleDrillBotStep();
    } catch {
      /* ignore */
    }
  }, 360);
}

function restartCurrentDrillLine() {
  if (!state.drill?.active) return;
  stopDrillTimer();
  const line = currentDrillLine(state.drill);
  state.drill.ply = 0;
  state.drill.status = 'active';
  state.drill.lastWrongSan = '';
  state.drill.hintShown = false;
  state.drillChess = new Chess();
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.flipped = line?.playerSide === 'b';
  render();
  scheduleDrillBotStep();
}

function startOpeningDrill({ side = 'both' } = {}) {
  stopArenaLoop();
  stopClock();
  stopDrillTimer();
  state.arena.open = false;
  state.gauntlet = null;
  state.cup = null;
  state.puzzle = null;
  state.puzzleChess = null;
  state.drawerOpen = false;
  state.drill = createDrillSession(state.profile, { side });
  restartCurrentDrillLine();
}

function nextDrillLine() {
  if (!state.drill?.active || !state.drill.lines.length) return;
  state.drill.lineIndex = (state.drill.lineIndex + 1) % state.drill.lines.length;
  restartCurrentDrillLine();
}

function exitOpeningDrill() {
  stopDrillTimer();
  state.drill = null;
  state.drillChess = null;
  state.selectedSquare = null;
  state.pendingPromotion = null;
  state.flipped = state.playerSide === 'b';
  render();
}

function attemptDrillMove(from, to, promotion = 'q', { skipSlide = false } = {}) {
  if (!state.drill?.active || !state.drillChess || state.drill.status !== 'active') return;
  const probe = new Chess(state.drillChess.fen());
  let played = null;
  try {
    played = probe.move({ from, to, promotion });
  } catch {
    state.selectedSquare = null;
    updateBoardOnly();
    return;
  }
  const result = evaluateDrillMove(state.drill, played);
  state.selectedSquare = null;
  state.pendingPromotion = null;

  if (result.correct) {
    state.drillChess = probe;
    state.pendingSlide = skipSlide ? null : { from: played.from, to: played.to };
    sound(result.finished ? 'promotion' : soundForMove(played));
    haptic(result.finished ? 'promotion' : 'move');
    render();
    if (!result.finished) scheduleDrillBotStep();
    return;
  }

  sound('move');
  haptic('capture');
  render();
}


// --- v2.0.0: 8-Player Chessracter Cup ---
function launchCupMatch({ swapSide = false } = {}) {
  if (!state.cup?.active) return;
  const match = getUserMatchInCurrentRound(state.cup);
  if (!match || match.winnerId) {
    render();
    return;
  }
  const opp = getOpponentForMatch(state.cup, match);
  if (!opp) {
    render();
    return;
  }
  if (swapSide) {
    state.cup.playerSide = state.cup.playerSide === 'w' ? 'b' : 'w';
  } else {
    state.cup.playerSide = state.cup.roundIndex === 1 ? 'b' : 'w';
  }
  state.cup.activeMatchId = match.id;
  state.cup.status = 'playing_user';

  // Escalate difficulty across QF (medium) -> SF (medium) -> Final (hard)
  const diff = state.cup.roundIndex === 2 ? 'hard' : 'medium';
  state.difficulty = diff;
  writePref(DIFFICULTY_KEY, diff);
  state.sidePref = state.cup.playerSide;
  writePref(PLAYER_SIDE_KEY, state.cup.playerSide);

  const pack = resolvePackById(opp.id);
  state.activePack = pack;
  state.profile = pack.profile;
  state.selectedId = pack.profile.id;
  state.dialogueManager = createDialogueManager(pack.dialogues);
  state.drawerOpen = false;
  resetGame({ speak: true, keepCup: true });
}

function startCupTournament() {
  stopArenaLoop();
  stopDrillTimer();
  state.arena.open = false;
  state.gauntlet = null;
  state.drill = null;
  state.drillChess = null;
  state.puzzle = null;
  state.puzzleChess = null;
  const participants = buildCupParticipants(listAllCharacterProfiles(), { playerName: state.playerName });
  state.cup = createTournamentState(participants);
  state.cupStats = readCupStats();
  launchCupMatch();
}

function exitCupTournament() {
  state.cup = null;
  resetGame();
}

function handleCupGameOver() {
  if (!state.cup?.active || state.cup.status !== 'playing_user') return;
  const match = getUserMatchInCurrentRound(state.cup);
  if (!match || match.winnerId) return;

  let outcome = 'draw';
  if (state.clock.timeoutWinner) {
    outcome = state.clock.timeoutWinner === state.playerSide ? 'win' : 'loss';
  } else if (state.chess.isDraw() || state.chess.isStalemate()) {
    outcome = 'draw';
  } else {
    const winner = state.chess.turn() === 'w' ? 'b' : 'w';
    outcome = winner === state.playerSide ? 'win' : 'loss';
  }

  if (outcome === 'draw') {
    state.cup.status = 'draw_rematch';
    return;
  }

  const opp = getOpponentForMatch(state.cup, match);
  const winnerId = outcome === 'win' ? HUMAN_PLAYER_ID : (opp?.id || match.bId);
  const score = outcome === 'win' ? '1-0' : '0-1';

  // Auto-simulate remaining bot matches in this round so the next round bracket fills immediately!
  simulateRemainingRoundMatches(state.cup);
  recordTournamentMatchResult(state.cup, match.id, winnerId, score);

  if (state.cup.status === 'champion' || state.cup.status === 'eliminated') {
    state.cupStats = recordCupOutcome(state.cup);
  }
}

// --- v1.9.0: Chess960 (Fischer Random) ---
function startChess960Game(id = randomChess960Id()) {
  const pos = generateChess960Fen(id);
  state.drawerOpen = false;
  state.repoStatus = t('chess960.started', { id: pos.id });
  showToast(state.repoStatus);
  resetGame({ speak: true, customStartFen: pos.fen, chess960Id: pos.id });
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
      handleGauntletGameOver();
      handleCupGameOver();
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
  const book = findBookMove(state.chess, profile, { weighted: true });
  if (book && Math.random() < 0.85) {
    window.setTimeout(() => applyCandidate(book), 320);
    return;
  }

  // Otherwise ask Stockfish WASM for top MultiPV candidates and let the character's DNA choose.
  const engineOpts = { ...difficultyEngineOptions(difficulty), priority: 'high' };
  analyzeWithStockfish(state.chess, engineOpts)
    .then((analysis) => {
      if (epoch !== state.gameEpoch || state.chess.fen() !== fen) {
        if (epoch === state.gameEpoch) state.botThinking = false;
        return;
      }
      refineCoachWithStockfish(analysis, fen);
      const candidate = chooseBotMoveFromCandidates(state.chess, profile, analysis.candidates, { difficulty });
      const wait = Math.max(0, 260 - (Date.now() - startedAt));
      window.setTimeout(() => applyCandidate(candidate), wait);
    })
    .catch(() => {
      if (epoch !== state.gameEpoch || state.chess.fen() !== fen) {
        if (epoch === state.gameEpoch) state.botThinking = false;
        return;
      }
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

function activeInteractiveChess() {
  if (state.arena?.open) return null;
  if (state.drill?.active) {
    const line = currentDrillLine(state.drill);
    if (state.drill.status !== 'active' || !state.drillChess || !line) return null;
    return state.drillChess.turn() === line.playerSide ? state.drillChess : null;
  }
  if (state.puzzle) {
    return state.puzzle.status === 'active' ? state.puzzleChess : null;
  }
  if (state.botThinking || isViewingHistory() || state.clock.timeoutWinner) return null;
  return state.chess.turn() === state.playerSide ? state.chess : null;
}

function tryMove(square, { fromSquare = null, skipSlide = false } = {}) {
  if (state.pendingPromotion) return;
  const activeChess = activeInteractiveChess();
  if (!activeChess) return;
  const sideToMove = activeChess.turn();
  const origin = fromSquare || state.selectedSquare;
  const piece = activeChess.get(square);
  if (!origin) {
    if (piece?.color === sideToMove) {
      state.selectedSquare = square;
      updateBoardOnly();
    }
    return;
  }
  if (!fromSquare && piece?.color === sideToMove) {
    state.selectedSquare = state.selectedSquare === square ? null : square;
    updateBoardOnly();
    return;
  }
  const legalFromSelected = activeChess.moves({ square: origin, verbose: true });
  const matching = legalFromSelected.filter((m) => m.to === square);
  if (!matching.length) {
    state.selectedSquare = null;
    updateBoardOnly();
    return;
  }
  if (state.drill?.active) {
    if (matching.some((m) => m.promotion)) {
      state.pendingPromotion = { from: origin, to: square, isDrill: true, skipSlide };
      render();
      return;
    }
    attemptDrillMove(origin, square, 'q', { skipSlide });
    return;
  }
  if (state.puzzle) {
    if (matching.some((m) => m.promotion)) {
      state.pendingPromotion = { from: origin, to: square, isPuzzle: true, skipSlide };
      render();
      return;
    }
    attemptPuzzleMove(origin, square, 'q', { skipSlide });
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
  const activeChess = activeInteractiveChess();
  if (!activeChess) return new Set();
  return new Set(activeChess.moves({ square: state.selectedSquare, verbose: true }).map((m) => m.to));
}

function activeBoardArrows() {
  const arrows = [];
  if (state.drill?.active) {
    if (state.drill.hintShown && state.drill.status === 'active') {
      const exp = getExpectedDrillMove(state.drill);
      if (exp?.from && exp?.to) arrows.push({ from: exp.from, to: exp.to, kind: 'hint' });
    }
    return arrows;
  }
  if (state.puzzle) {
    if (state.puzzle.status !== 'active' && state.puzzle.solution?.from && state.puzzle.solution?.to) {
      arrows.push({ from: state.puzzle.solution.from, to: state.puzzle.solution.to, kind: 'solution' });
    }
    return arrows;
  }
  if (isViewingHistory()) {
    const ply = Number(state.viewPly);
    const review = state.gameReview && state.gameReview.key === movesReviewKey() ? state.gameReview : null;
    const row = review?.rows?.[ply];
    if (row?.bestMove && row.bestMove !== '—') {
      const arrow = sanToArrow(getDisplayChess(), row.bestMove, 'best');
      if (arrow) arrows.push(arrow);
    }
    return arrows;
  }
  if (state.hint?.from && state.hint?.to) {
    arrows.push({ from: state.hint.from, to: state.hint.to, kind: 'hint' });
  }
  return arrows;
}

async function handleShareScorecard() {
  const openLabel = state.opening === 'Opening not locked'
    ? t('match.openingScan')
    : state.opening === 'Unclassified opening'
      ? t('match.unclassified')
      : state.opening;
  const data = buildScorecardData(state, {
    evalLabel: formatEvalLabel(currentEvalWhiteCp(), currentEvalWhiteMate()),
    openingLabel: openLabel,
    appVersion: APP_VERSION
  });
  const method = await shareScorecard(data, {
    filename: `chessracter-${state.profile?.id || 'match'}.png`
  });
  if (method === 'share') {
    showToast(t('scorecard.shared'));
    render();
  } else if (method === 'download') {
    showToast(t('scorecard.downloaded'));
    render();
  } else if (method === 'none') {
    showToast(t('scorecard.failed'));
    render();
  }
}

function buildBoardMarkup() {
  const inDrill = Boolean(state.drill?.active);
  const inPuzzle = Boolean(state.puzzle);
  const viewing = !inPuzzle && !inDrill && isViewingHistory();
  const displayChess = getDisplayChess();
  const drillHistory = inDrill && state.drillChess ? state.drillChess.history({ verbose: true }) : [];
  const displayLastMove = inDrill
    ? (drillHistory.length ? drillHistory[drillHistory.length - 1] : null)
    : inPuzzle
      ? (state.puzzle.status !== 'active' ? state.puzzle.solution : null)
      : (viewing ? (state.viewPly > 0 ? state.moves[state.viewPly - 1] : null) : state.lastMove);
  const activeHint = inPuzzle
    ? (state.puzzle.hintShown ? { from: state.puzzle.solution.from, to: null } : null)
    : state.hint;
  return boardMarkup({
    displayChess,
    viewing,
    legal: viewing ? new Set() : legalTargets(),
    selectedSquare: state.selectedSquare,
    displayLastMove,
    hint: activeHint,
    flipped: Boolean(state.flipped)
  });
}

function renderMain() {
  const profile = state.profile;
  const savedCharacters = readSavedCharacters();
  const scores = readScores();
  const storageUsage = measureStorageUsage();
  const inArena = Boolean(state.arena?.open);
  const allProfiles = inArena ? listAllCharacterProfiles() : [];
  const openLabel = state.opening === 'Opening not locked'
    ? t('match.openingScan')
    : state.opening === 'Unclassified opening'
      ? t('match.unclassified')
      : escapeHtml(state.opening.toUpperCase());
  const evalCp = currentEvalWhiteCp();
  const evalMate = currentEvalWhiteMate();
  const evalLabel = formatEvalLabel(evalCp, evalMate);
  const evalSource = state.analysis?.engine === 'stockfish.js-wasm' ? 'stockfish wasm' : t('match.evalNote');
  const displayChess = getDisplayChess();
  const captured = computeCapturedMaterial(displayChess);
  const viewing = isViewingHistory();
  const lowerTabContent = state.tab === 'dna'
    ? renderDNA(state, { isSaved: Boolean(findSavedCharacter(profile.id)) })
    : state.tab === 'studio'
      ? renderDialogueStudio(state)
      : renderAnalysis(state, { reviewKey: movesReviewKey() });

  return `<div class="workspace">${state.drawerOpen ? '<div class="drawer-backdrop" data-action="close-drawer" aria-hidden="true"></div>' : ''}${renderSidebar({ state, savedCharacters, scores, cloudEnabled: cloud.config.enabled, appVersion: APP_VERSION, storageUsage })}<main class="main-area"><header class="topbar"><div class="topbar-left"><button type="button" class="drawer-toggle" data-action="toggle-drawer" aria-expanded="${state.drawerOpen}" aria-controls="sidebar-drawer"><span>☰</span> ${t('drawer.open')}</button><div class="breadcrumb"><span>${t('topbar.workspace')}</span><b>/</b><strong>${t('topbar.liveMatch')}</strong></div></div><div class="top-actions"><span class="engine-status"><i></i> ${escapeHtml(engineStatusLabel())}</span><button type="button" class="ghost-button" data-action="reset">${t('action.newGame')}</button><button type="button" class="primary-button" data-action="export-profile">${t('action.exportCharacter')}</button></div></header><div class="content-grid"><section class="board-column">${inArena ? renderArenaPanel(state, allProfiles) : ''}${renderCupPanel(state)}${renderGauntletBanner(state)}${renderDrillBanner(state)}<div class="match-heading"><div><div class="eyebrow">${inArena ? t('arena.eyebrow') : t('topbar.liveMatch')} / ${openLabel}${state.chess960Id != null ? ` <span class="chess960-pill">${t('chess960.badge', { id: state.chess960Id })}</span> <button type="button" class="chess960-reroll" data-action="start-chess960">🎲 ${t('chess960.new')}</button>` : ''}</div><h2>${inArena ? `<span class="side-chip">♔</span>${escapeHtml(state.arena.whitePack?.profile?.name || t('arena.white'))} <span>vs</span> <span class="side-chip">♚</span>${escapeHtml(state.arena.blackPack?.profile?.name || t('arena.black'))}` : `<span class="side-chip">${botSide() === 'w' ? '♔' : '♚'}</span>${escapeHtml(profile.name)} <span>vs</span> <span class="side-chip">${state.playerSide === 'w' ? '♔' : '♚'}</span>${t('match.you')}`}</h2><p>${escapeHtml(inArena ? t('arena.chatFooter') : localizedField(profile, 'tagline'))}</p></div><div class="match-score"><span class="mono tiny">${t('match.eval')}</span><strong>${evalLabel}</strong><span class="eval-label">${escapeHtml(evalSource)}</span></div></div><div class="board-bubble-slot">${renderBoardBubble(state)}</div><div class="board-frame"><div class="board-shell ${viewing ? 'viewing-history' : ''} ${state.puzzle ? 'puzzle-mode' : ''}">${renderPlayerStrip(state.flipped ? 'w' : 'b', captured, { state, displayChess })}<div class="board-stage">${renderEvalBar({ evalCp, evalMate, flipped: state.flipped })}<div class="chess-board-wrap"><div class="chess-board">${buildBoardMarkup()}</div>${renderBoardArrows(activeBoardArrows(), { flipped: state.flipped })}</div></div>${renderPlayerStrip(state.flipped ? 'b' : 'w', captured, { state, displayChess })}</div>${state.puzzle ? renderPuzzleBanner(state.puzzle) : (viewing ? `<div class="replay-banner"><span>${t('replay.banner', { ply: state.viewPly, total: state.moves.length })}</span><button type="button" class="ghost-button" data-replay="live">${t('replay.returnLive')}</button></div>` : '')}<div class="board-caption"><span><i class="turn-dot"></i>${inArena ? (state.arena.thinking ? t('turn.thinking', { name: escapeHtml((state.chess.turn() === 'w' ? state.arena.whitePack : state.arena.blackPack)?.profile?.name || '') }) : (state.arena.running ? t('arena.eyebrow') : t('arena.paused'))) : (state.botThinking ? t('turn.thinking', { name: escapeHtml(state.profile.name) }) : state.chess.turn() === state.playerSide ? t('turn.you') : t('turn.bot'))}</span><div class="board-style-controls">${renderBoardThemePicker(state.boardTheme)}${renderPieceSetPicker(state.pieceSet)}</div><span class="mono tiny board-fen">FEN ${escapeHtml(displayChess.fen().slice(0, 23))}…</span></div>${renderPromotionPicker(state)}${renderGameOver(state, scores)}</div><div class="board-actions ${state.showMoreActions ? 'more-open' : ''}"><button type="button" class="action-button" data-action="undo" ${canUndo() ? '' : 'disabled'} title="${t('shortcut.undo')}" aria-keyshortcuts="U"><span>↶</span> ${t('action.undo')}</button><button type="button" class="action-button" data-action="hint" title="${t('shortcut.hint')}" aria-keyshortcuts="H"><span>?</span> ${t('action.hint')}</button><button type="button" class="action-button" data-action="flip-board" aria-pressed="${state.flipped}" title="${t('shortcut.flip')}" aria-keyshortcuts="F"><span>⇅</span> ${t('action.flipBoard')}</button><button type="button" class="action-button" data-action="analyze" ${state.analysisBusy ? 'disabled' : ''}><span>◌</span> ${t('action.analyze')}</button><button type="button" class="action-button extra-action" data-action="save-game"><span>💾</span> ${t('action.saveGame')}</button><button type="button" class="action-button extra-action" data-action="toggle-fen-loader"><span>⌖</span> ${t('action.playFrom')}</button><button type="button" class="action-button extra-action" data-action="toggle-saved"><span>☰</span> ${t('action.savedGames')}</button><button type="button" class="action-button extra-action" data-action="export-pgn"><span>↓</span> ${t('action.exportPgn')}</button><button type="button" class="action-button extra-action" data-action="simulate" data-trigger="blunder_opponent"><span>◈</span> ${t('action.simulate')}</button><button type="button" class="action-button extra-action" data-action="toggle-sound" aria-pressed="${state.soundEnabled}" title="${t('shortcut.sound')}" aria-keyshortcuts="M"><span>${state.soundEnabled ? '♪' : '×'}</span> ${state.soundEnabled ? t('sound.on') : t('sound.off')}</button><button type="button" class="action-button extra-action" data-action="toggle-haptics" aria-pressed="${state.hapticsEnabled}"><span>📳</span> ${state.hapticsEnabled ? t('haptics.on') : t('haptics.off')}</button><button type="button" class="action-button more-toggle" data-action="toggle-more" aria-expanded="${state.showMoreActions}"><span>⋯</span> ${state.showMoreActions ? t('action.less') : t('action.more')}</button><button type="button" class="action-button subtle" data-action="reset" title="${t('shortcut.newGame')}" aria-keyshortcuts="N"><span>↺</span> ${t('action.reset')}</button></div>
${renderClock(state)}
${renderFenLoader(state)}
${state.showSavedGames ? renderSavedGames(state.savedGames) : ''}
${renderMoveList(state)}</section><aside class="right-column">${renderChat(state)}${renderCandidatesCard(state.analysis)}</aside></div><div class="lower-area"><div class="tab-bar"><button type="button" class="tab ${state.tab === 'dna' ? 'active' : ''}" data-tab="dna">${t('tab.dna')} <span>01</span></button><button type="button" class="tab ${state.tab === 'studio' ? 'active' : ''}" data-tab="studio">${t('tab.studio')} <span>02</span></button><button type="button" class="tab ${state.tab === 'analysis' ? 'active' : ''}" data-tab="analysis">${t('tab.analysis')} <span>03</span></button><div class="tab-spacer"></div><span class="lower-note">${escapeHtml(state.pgnSummary || t('lower.note'))}</span></div>${lowerTabContent}</div></main></div>${state.toast ? `<div class="app-toast" role="status" aria-live="polite">${escapeHtml(state.toast)}</div>` : ''}${renderUpdateToast(state.updateReady)}`;
}

function updateBoardOnly() {
  const boardEl = app.querySelector('.chess-board');
  if (!boardEl) {
    render();
    return;
  }
  boardEl.innerHTML = buildBoardMarkup();
  const wrap = boardEl.closest('.chess-board-wrap');
  if (wrap) {
    wrap.querySelector('.board-arrows')?.remove();
    const arrowsHtml = renderBoardArrows(activeBoardArrows(), { flipped: state.flipped });
    if (arrowsHtml) wrap.insertAdjacentHTML('beforeend', arrowsHtml);
  }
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
  backNav.sync();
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
  const dbgAction = event.target.closest?.('[data-action]')?.dataset?.action || '';
  const dbgSq = event.target.closest?.('[data-square]')?.dataset?.square || '';
  if (suppressNextClick) {
    debugLog('CLICK_BLOCKED', 'suppressNextClick=true', { action: dbgAction, sq: dbgSq }, 'warn');
    suppressNextClick = false;
    return;
  }
  if (dbgAction || !dbgSq) {
    debugLog('CLICK', dbgAction || event.target?.tagName || 'unknown', {
      cls: String(event.target?.className || '').slice(0, 32),
      disabled: Boolean(event.target.closest?.('button')?.disabled),
      botThink: state.botThinking,
      moves: state.moves.length
    });
  }
  const promoteType = event.target.closest('[data-promote]')?.dataset.promote;
  if (promoteType && state.pendingPromotion) {
    const { from, to, evalBefore, thinkMs, skipSlide, isPuzzle, isDrill } = state.pendingPromotion;
    if (isDrill) {
      attemptDrillMove(from, to, promoteType, { skipSlide });
    } else if (isPuzzle) {
      attemptPuzzleMove(from, to, promoteType, { skipSlide });
    } else {
      commitPlayerMove(from, to, promoteType, { evalBefore, thinkMs, skipSlide });
    }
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
  const puzzleBtn = event.target.closest('[data-puzzle-ply]');
  if (puzzleBtn) {
    startMistakePuzzle(Number(puzzleBtn.dataset.puzzlePly), puzzleBtn.dataset.puzzleBest, puzzleBtn.dataset.puzzleGrade);
    return;
  }
  const dnaAccent = event.target.closest('[data-dna-accent]')?.dataset.dnaAccent;
  if (dnaAccent) {
    state.dnaDraftAccent = dnaAccent;
    const form = app.querySelector('#dna-editor-form');
    const colorInput = form?.querySelector('input[name="accent"]');
    if (colorInput) colorInput.value = dnaAccent;
    form?.querySelectorAll('[data-dna-accent]').forEach((btn) => btn.classList.toggle('active', btn.dataset.dnaAccent === dnaAccent));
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
    const wasArena = Boolean(state.arena?.open);
    if (wasArena) {
      stopArenaLoop();
      state.arena.open = false;
    }
    state.selectedId = character;
    state.previewDialogue = null;
    state.drawerOpen = false;
    const keepGame = !wasArena && state.moves.length > 0 && !state.chess.isGameOver() && !state.clock.timeoutWinner;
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
  if (action === 'toggle-fen-loader') {
    state.showFenLoader = !state.showFenLoader;
    state.fenError = '';
    render();
    return;
  }
  if (action === 'copy-fen') {
    const fen = getDisplayChess().fen();
    state.fenInputDraft = fen;
    navigator.clipboard?.writeText?.(fen).catch(() => {});
    state.repoStatus = t('training.fenCopied');
    showToast(state.repoStatus);
    render();
    return;
  }
  if (action === 'puzzle-hint') {
    if (state.puzzle && state.puzzle.status === 'active') {
      state.puzzle.hintShown = true;
      render();
    }
    return;
  }
  if (action === 'puzzle-reveal') { revealPuzzleSolution(); return; }
  if (action === 'puzzle-exit') { exitMistakePuzzle(); return; }
  const arenaSpeed = event.target.closest('[data-arena-speed]')?.dataset.arenaSpeed;
  if (arenaSpeed) {
    state.arena.speedMs = arenaSpeedMs(arenaSpeed);
    render();
    return;
  }
  if (action === 'toggle-arena') {
    if (state.arena.open) exitArenaMode();
    else openArenaMode();
    return;
  }
  if (action === 'arena-start') { startArenaDuel(); return; }
  if (action === 'arena-pause') { pauseArenaDuel(); return; }
  if (action === 'arena-resume') { resumeArenaDuel(); return; }
  if (action === 'arena-step') { executeArenaMove({ singleStep: true }); return; }
  if (action === 'arena-swap') {
    if (state.arena.running) return;
    const tmp = state.arena.whiteId;
    state.arena.whiteId = state.arena.blackId;
    state.arena.blackId = tmp;
    openArenaMode();
    return;
  }
  if (action === 'arena-exit') { exitArenaMode(); return; }
  const arenaModeBtn = event.target.closest('button[data-arena-mode]')?.dataset.arenaMode;
  if (arenaModeBtn) { setArenaMode(arenaModeBtn); return; }
  if (action === 'league-start') { startArenaLeague(); return; }
  if (action === 'league-next') { advanceArenaLeagueMatch(); return; }
  if (action === 'toggle-gauntlet') {
    if (state.gauntlet?.active) exitGauntletMode();
    else startGauntletMode();
    return;
  }
  if (action === 'gauntlet-next') {
    if (state.gauntlet?.active) {
      state.gauntlet = nextGauntletStage(state.gauntlet);
      launchGauntletStage();
    }
    return;
  }
  if (action === 'gauntlet-retry') {
    if (state.gauntlet?.active) {
      state.gauntlet.status = 'playing';
      launchGauntletStage();
    }
    return;
  }
  if (action === 'gauntlet-restart') { startGauntletMode(); return; }
  if (action === 'gauntlet-exit') { exitGauntletMode(); return; }
  if (action === 'toggle-drill') {
    if (state.drill?.active) exitOpeningDrill();
    else startOpeningDrill();
    return;
  }
  const drillSide = event.target.closest('button[data-drill-side]')?.dataset.drillSide;
  if (drillSide) { startOpeningDrill({ side: drillSide }); return; }
  if (action === 'drill-hint') {
    if (state.drill?.active && state.drill.status === 'active') {
      state.drill.hintShown = true;
      render();
    }
    return;
  }
  if (action === 'drill-next') { nextDrillLine(); return; }
  if (action === 'drill-exit') { exitOpeningDrill(); return; }
  if (action === 'start-chess960') { startChess960Game(); return; }
  if (action === 'toggle-cup') {
    if (state.cup?.active) exitCupTournament();
    else startCupTournament();
    return;
  }
  if (action === 'cup-next') { launchCupMatch(); return; }
  if (action === 'cup-rematch') { launchCupMatch({ swapSide: true }); return; }
  if (action === 'cup-sim') {
    if (state.cup?.active) {
      simulateRemainingRoundMatches(state.cup);
      render();
    }
    return;
  }
  if (action === 'cup-restart') { startCupTournament(); return; }
  if (action === 'cup-exit') { exitCupTournament(); return; }
  if (action === 'toggle-storage') {
    state.showStoragePanel = !state.showStoragePanel;
    render();
    return;
  }
  if (action === 'prune-games') { handlePruneGames(); return; }
  if (action === 'prune-chars') { handlePruneCharacters(); return; }
  if (action === 'toggle-dna-editor') {
    state.editingDna = !state.editingDna;
    state.dnaDraftAccent = state.profile.accent || '#7aa6c2';
    render();
    return;
  }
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
  const nextBoardTheme = event.target.closest('button[data-board-theme]')?.dataset.boardTheme;
  if (nextBoardTheme && BOARD_THEMES.includes(nextBoardTheme)) {
    state.boardTheme = nextBoardTheme;
    writePref(BOARD_THEME_KEY, nextBoardTheme);
    document.documentElement.dataset.boardTheme = nextBoardTheme;
    render();
    return;
  }
  const nextPieceSet = event.target.closest('button[data-piece-set]')?.dataset.pieceSet;
  if (nextPieceSet && PIECE_SETS.includes(nextPieceSet)) {
    state.pieceSet = setPieceSet(nextPieceSet);
    writePref(PIECE_SET_KEY, state.pieceSet);
    render();
    return;
  }
  if (action === 'secret-version-tap') {
    const res = registerSecretTap();
    if (res.toggled) {
      showToast(res.unlocked ? t('debug.unlocked') : t('debug.hidden'));
      render();
    }
    return;
  }
  if (action === 'share-scorecard') {
    handleShareScorecard();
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
    if (!state.moves.length) { state.repoStatus = t('status.pgnEmpty'); showToast(state.repoStatus); render(); return; }
    const white = state.arena?.open ? (state.arena.whitePack?.profile?.name || t('arena.white')) : (state.playerSide === 'w' ? state.playerName : state.profile.name);
    const black = state.arena?.open ? (state.arena.blackPack?.profile?.name || t('arena.black')) : (state.playerSide === 'w' ? state.profile.name : state.playerName);
    const pgn = state.startFen ? state.chess.pgn() : buildGamePgn(state.moves, { white, black });
    downloadText(`${state.profile.id || 'chessracter'}-game.pgn`, `${pgn.trim()}\n`, 'application/x-chess-pgn');
    state.repoStatus = t('status.pgnExported');
    showToast(state.repoStatus);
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
    showToast(state.repoStatus);
    render();
    return;
  }
  if (action === 'export-all') {
    const saved = readSavedCharacters();
    if (!saved.length) { state.repoStatus = t('status.exportNone'); render(); return; }
    downloadJson('chessracter-kayitli-karakterler.json', createBundle(saved));
    state.repoStatus = t('status.exported', { count: saved.length });
    showToast(state.repoStatus);
    render();
    return;
  }
  if (action === 'export-dialogues') {
    downloadJson(`${state.profile.id || 'chessracter'}-dialogues.json`, { character: state.profile.name, dialogues: state.activePack.dialogues });
    state.repoStatus = t('status.exportedDialogues');
    showToast(state.repoStatus);
    render();
    return;
  }
  const preview = event.target.closest('[data-preview-trigger]')?.dataset.previewTrigger;
  if (preview) { previewTrigger(preview); return; }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'pgn-player-input') {
    state.playerHandle = event.target.value;
    writePref(PGN_PLAYER_KEY, String(event.target.value || '').trim());
    return;
  }
  if (event.target.closest?.('#dna-editor-form')) {
    if (event.target.type === 'range') {
      const out = app.querySelector(`[data-slider-out="${event.target.name}"]`);
      if (out) out.textContent = `${event.target.value}%`;
    } else if (event.target.name === 'accent') {
      state.dnaDraftAccent = event.target.value;
    }
  }
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'pgn-input' && event.target.files?.[0]) handlePgnUpload(event.target.files[0]);
  if (event.target.id === 'arena-white-select') {
    state.arena.whiteId = event.target.value;
    openArenaMode();
    return;
  }
  if (event.target.id === 'arena-black-select') {
    state.arena.blackId = event.target.value;
    openArenaMode();
    return;
  }
  if (event.target.dataset?.leagueSlot != null) {
    updateLeagueSlot(Number(event.target.dataset.leagueSlot), event.target.value);
    return;
  }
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
    if (dismissTopOverlay(state)) render();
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
  if (event.target.id === 'fen-loader-form') {
    event.preventDefault();
    const form = new FormData(event.target);
    startFromCustomPosition(form.get('position'), String(form.get('side') || 'auto'));
    return;
  }
  if (event.target.id === 'dna-editor-form') {
    event.preventDefault();
    saveDnaProfileEdits(new FormData(event.target));
    return;
  }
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
  if (state.pendingPromotion) return;
  const activeChess = activeInteractiveChess();
  if (!activeChess) return;
  const sqBtn = event.target.closest('.board-square[data-square]');
  if (!sqBtn) return;
  const from = sqBtn.dataset.square;
  const piece = activeChess.get(from);
  if (!piece || piece.color !== activeChess.turn()) return;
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
