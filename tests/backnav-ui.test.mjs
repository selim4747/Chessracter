import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { createBackNavController, dismissTopOverlay, hasActiveOverlay } from '../src/lib/backnav.js';
import { escapeHtml, evalWhitePercent, formatCandidateScore, formatEvalLabel, formatMs, pct } from '../src/ui/helpers.js';
import { boardMarkup, renderEvalBar, renderMoveList, renderPlayerStrip } from '../src/ui/board.js';
import { renderCandidatesCard, renderChat } from '../src/ui/chat.js';
import { renderAnalysis, renderDNA, renderDialogueStudio } from '../src/ui/inspector.js';
import { renderSidebar } from '../src/ui/sidebar.js';
import { computeCapturedMaterial } from '../src/lib/captured.js';
import { getDefaultCharacter } from '../src/data/characters.js';

test('dismissTopOverlay closes overlays in strict priority order', () => {
  const state = {
    pendingPromotion: { from: 'a7', to: 'a8' },
    renamingCharacterId: 'c1',
    confirmDeleteId: null,
    drawerOpen: true,
    showSavedGames: true,
    showMoreActions: true,
    moves: [{ san: 'e4' }, { san: 'e5' }],
    viewPly: 1,
    selectedSquare: 'e2'
  };

  assert.equal(hasActiveOverlay(state), true);
  assert.equal(dismissTopOverlay(state), 'promotion');
  assert.equal(state.pendingPromotion, null);
  assert.equal(state.selectedSquare, null);

  state.selectedSquare = 'd2';
  assert.equal(dismissTopOverlay(state), 'character-manage');
  assert.equal(dismissTopOverlay(state), 'drawer');
  assert.equal(dismissTopOverlay(state), 'saved-games');
  assert.equal(dismissTopOverlay(state), 'more-actions');
  assert.equal(dismissTopOverlay(state), 'replay');
  assert.equal(hasActiveOverlay(state), false);
  assert.equal(dismissTopOverlay(state), 'selection');
  assert.equal(dismissTopOverlay(state), null);
});

test('createBackNavController guards PWA history popstate and Capacitor hardware Back', () => {
  const state = { drawerOpen: false, showSavedGames: false, moves: [] };
  const listeners = new Map();
  let capCallback = null;
  let minimized = false;
  const historyStack = [{ initial: true }];

  const mockWindow = {
    history: {
      get state() { return historyStack[historyStack.length - 1]; },
      pushState(s) { historyStack.push(s); },
      back() {
        historyStack.pop();
        listeners.get('popstate')?.();
      }
    },
    addEventListener(type, fn) { listeners.set(type, fn); },
    removeEventListener(type) { listeners.delete(type); }
  };

  const mockCapApp = {
    addListener(event, fn) {
      if (event === 'backButton') capCallback = fn;
      return { remove() {} };
    },
    minimizeApp() { minimized = true; }
  };

  const dismissedLog = [];
  const nav = createBackNavController({
    getState: () => state,
    onDismiss: (layer) => dismissedLog.push(layer),
    windowObj: mockWindow,
    capacitorApp: null
  });
  const capNav = createBackNavController({
    getState: () => state,
    onDismiss: (layer) => dismissedLog.push(layer),
    windowObj: null,
    capacitorApp: mockCapApp
  });

  // Opening drawer pushes a guard history state
  state.drawerOpen = true;
  nav.sync();
  assert.equal(nav.isGuardActive(), true);
  assert.equal(historyStack.length, 2);

  // Simulating browser/PWA Back closes the drawer instead of leaving the page
  historyStack.pop();
  listeners.get('popstate')();
  assert.equal(state.drawerOpen, false);
  assert.deepEqual(dismissedLog, ['drawer']);

  // Capacitor hardware Back closes saved games overlay first, then minimizes when none remain
  state.showSavedGames = true;
  nav.sync();
  assert.equal(capCallback({ canGoBack: false }), true);
  assert.equal(state.showSavedGames, false);
  assert.equal(minimized, false);

  assert.equal(capCallback({ canGoBack: false }), false);
  assert.equal(minimized, true);

  nav.destroy();
  capNav.destroy();
});

test('src/ui helpers and modular renderers output clean, XSS-safe markup', () => {
  assert.equal(escapeHtml('<script>"x"</script>'), '&lt;script&gt;&quot;x&quot;&lt;/script&gt;');
  assert.equal(pct(0.784), '78%');
  assert.equal(formatMs(65000), '1:05');
  assert.equal(formatEvalLabel(145), '+1.45');
  assert.equal(formatEvalLabel(9990, 2), '+M2');
  assert.equal(formatCandidateScore({ score: -0.4, mate: null }), '-0.40');
  assert.equal(evalWhitePercent(0), 50);

  const pack = getDefaultCharacter('selim');
  const chess = new Chess();
  chess.move('d4');
  chess.move('d5');
  const state = {
    selectedId: pack.profile.id,
    activePack: pack,
    profile: pack.profile,
    chess,
    selectedSquare: null,
    pendingPromotion: null,
    moves: chess.history({ verbose: true }),
    viewPly: null,
    chat: [],
    traits: ['witty'],
    chatEnabled: true,
    tone: 'friendly',
    coachMode: false,
    ttsEnabled: false,
    gameMood: 'focused',
    playerName: 'Selim',
    playerHandle: 'Selim125',
    playerSide: 'w',
    sidePref: 'w',
    flipped: false,
    colorTheme: true,
    boardTheme: 'wood',
    drawerOpen: false,
    onlinePlatform: 'chesscom',
    onlineBusy: false,
    uploadNote: '',
    repoStatus: '',
    cloudUser: null,
    cloudEmail: '',
    cloudBusy: false,
    cloudError: '',
    cloudNote: '',
    previewDialogue: null,
    gameReview: null,
    clock: { enabled: false, preset: '5+3', whiteMs: 300000, blackMs: 300000, runningSide: 'w', timeoutWinner: null },
    difficulty: 'medium',
    bubble: null,
    hint: null
  };

  const boardHtml = boardMarkup({
    displayChess: chess,
    viewing: false,
    legal: new Set(),
    selectedSquare: null,
    displayLastMove: state.moves[1],
    hint: null,
    flipped: false
  });
  assert.equal((boardHtml.match(/class="board-square /g) || []).length, 64);

  const captured = computeCapturedMaterial(chess);
  assert.match(renderPlayerStrip('w', captured, { state, displayChess: chess }), /Selim/);
  assert.match(renderEvalBar({ evalCp: 50, evalMate: null, flipped: false }), /eval-bar-fill/);
  assert.match(renderMoveList(state), /data-view-ply="2"/);
  assert.match(renderSidebar({ state, savedCharacters: [], scores: {}, cloudEnabled: false, appVersion: '1.5.0' }), /v1\.5\.0/);
  assert.match(renderChat(state), /Selim125/);
  assert.match(renderCandidatesCard({ candidates: [{ san: 'c3', score: 0.25, source: 'stockfish wasm' }] }), /MULTIPV 1/);
  assert.match(renderDNA(state, { isSaved: false }), /Selim125/);
  assert.match(renderDialogueStudio(state), /dialogue-form/);
  assert.match(renderAnalysis(state, { reviewKey: 'd4 d5' }), /analysis-row/);
});
