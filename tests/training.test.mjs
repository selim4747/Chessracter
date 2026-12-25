import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { applyCharacterEdits, buildMistakePuzzle, evaluatePuzzleAttempt, parsePlayFromInput } from '../src/lib/training.js';
import { dismissTopOverlay, hasActiveOverlay } from '../src/lib/backnav.js';
import { getDefaultCharacter } from '../src/data/characters.js';

test('parsePlayFromInput loads valid FENs, PGNs and rejects invalid or finished games', () => {
  const fenRes = parsePlayFromInput('r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3');
  assert.equal(fenRes.error, null);
  assert.equal(fenRes.kind, 'fen');
  assert.equal(fenRes.turn, 'b');

  const pgnRes = parsePlayFromInput('1. d4 d5 2. c3 Nf6 3. Nf3 e6');
  assert.equal(pgnRes.error, null);
  assert.equal(pgnRes.kind, 'pgn');
  assert.equal(pgnRes.moves.length, 6);
  assert.equal(pgnRes.turn, 'w');

  const mateRes = parsePlayFromInput('rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3');
  assert.equal(mateRes.error, 'training.gameOver');

  assert.equal(parsePlayFromInput('   ').error, 'training.emptyInput');
  assert.equal(parsePlayFromInput('not a fen or pgn $$$').error, 'training.invalidInput');
});

test('buildMistakePuzzle and evaluatePuzzleAttempt create and verify a playable mistake puzzle', () => {
  const chess = new Chess();
  for (const san of ['e4', 'e5', 'Nf3', 'f6', 'Nxe5', 'fxe5']) chess.move(san);
  const moves = chess.history({ verbose: true });

  const puzzle = buildMistakePuzzle(moves, 5, { bestMove: 'Qe7', grade: 'blunder' });
  assert.ok(puzzle);
  assert.equal(puzzle.color, 'b');
  assert.equal(puzzle.playedSan, 'fxe5');
  assert.equal(puzzle.bestSan, 'Qe7');
  assert.equal(puzzle.solution.from, 'd8');
  assert.equal(puzzle.solution.to, 'e7');

  const wrong = evaluatePuzzleAttempt(puzzle, { from: 'g8', to: 'e7', san: 'Ne7' });
  assert.equal(wrong.solved, false);

  const right = evaluatePuzzleAttempt(puzzle, { from: 'd8', to: 'e7', san: 'Qe7' });
  assert.equal(right.solved, true);
});

test('applyCharacterEdits updates DNA stats, accent, bio and swaps preset while keeping custom lines', () => {
  const vera = getDefaultCharacter('vera');
  const selim = getDefaultCharacter('selim');
  const customLine = { id: 'custom-1', trigger: 'special_move', text: 'Benim özel repliğim' };
  const pack = { profile: vera.profile, dialogues: [...vera.dialogues, customLine] };

  const edited = applyCharacterEdits(pack, {
    name: 'Karanlık Taktisyen',
    title: 'Gece ustası',
    tagline: 'Atlarla baskın yapar.',
    accent: '#b58fd6',
    aggressiveness: 0.88,
    tradePreference: 0.22,
    blunderRate: 0.04,
    tacticalSharpness: 0.92
  }, { presetDialogues: selim.dialogues });

  assert.equal(edited.profile.name, 'Karanlık Taktisyen');
  assert.equal(edited.profile.accent, '#b58fd6');
  assert.equal(edited.profile.archetype, 'aggressive');
  assert.equal(edited.profile.stats.tacticalSharpness, 0.92);
  assert.ok(edited.dialogues.some((d) => d.id === 'custom-1'), 'custom lines must survive preset switch');
  assert.ok(edited.dialogues.some((d) => d.id === 'selim-special-f6'), 'preset lines must be applied');
});

test('backnav recognizes and dismisses v1.6.0 overlays (fen-loader, dna-editor, puzzle)', () => {
  const state = { showFenLoader: true, editingDna: true, puzzle: { status: 'active' }, puzzleChess: {}, moves: [] };
  assert.equal(hasActiveOverlay(state), true);
  assert.equal(dismissTopOverlay(state), 'fen-loader');
  assert.equal(dismissTopOverlay(state), 'dna-editor');
  assert.equal(dismissTopOverlay(state), 'puzzle');
  assert.equal(state.puzzle, null);
  assert.equal(hasActiveOverlay(state), false);
});
