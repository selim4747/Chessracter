import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { analyzePosition, getCandidateMoves, mateToCp, parseInfoLine, uciToMove } from '../src/lib/engine.js';
import { chooseBotMoveFromCandidates, difficultyEngineOptions } from '../src/lib/bot.js';
import { mirrorFen } from '../src/lib/analyzer.js';
import { getDefaultCharacter } from '../src/data/characters.js';

test('uciToMove converts UCI strings including promotions and castling to legal moves', () => {
  const start = new Chess().fen();
  const e4 = uciToMove(start, 'e2e4');
  assert.deepEqual(e4, { san: 'e4', from: 'e2', to: 'e4', promotion: '', uci: 'e2e4' });

  const promoFen = '4k3/P7/8/8/8/8/8/4K3 w - - 0 1';
  const promo = uciToMove(promoFen, 'a7a8q');
  assert.equal(promo.san, 'a8=Q+');
  assert.equal(promo.promotion, 'q');

  const castleFen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
  const castle = uciToMove(castleFen, 'e1g1');
  assert.equal(castle.san, 'O-O');

  assert.equal(uciToMove(start, '(none)'), null);
  assert.equal(uciToMove(start, 'e2e5'), null);
});

test('parseInfoLine extracts centipawn, MultiPV rank and mate scores cleanly', () => {
  const fen = new Chess().fen();
  const cpLine = 'info depth 10 seldepth 14 multipv 2 score cp 38 nodes 12345 pv d2d4 d7d5';
  const parsedCp = parseInfoLine(cpLine, fen);
  assert.equal(parsedCp.rank, 2);
  assert.equal(parsedCp.depth, 10);
  assert.equal(parsedCp.cp, 38);
  assert.equal(parsedCp.mate, null);
  assert.equal(parsedCp.san, 'd4');
  assert.equal(parsedCp.from, 'd2');
  assert.equal(parsedCp.to, 'd4');
  assert.equal(parsedCp.score, 0.38);

  const mateFen = '6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1';
  const mateLine = 'info depth 8 multipv 1 score mate 1 pv e1e8';
  const parsedMate = parseInfoLine(mateLine, mateFen);
  assert.equal(parsedMate.mate, 1);
  assert.equal(parsedMate.cp, mateToCp(1));
  assert.ok(parsedMate.cp >= 9900);
  assert.equal(parsedMate.san, 'Re8#');

  assert.equal(parseInfoLine('bestmove e2e4 ponder e7e5', fen), null);
  assert.equal(parseInfoLine('info depth 10 nodes 500', fen), null);
});

test('local analyzePosition and getCandidateMoves produce legal ranked moves', () => {
  const chess = new Chess();
  const candidates = getCandidateMoves(chess, 4);
  assert.equal(candidates.length, 4);
  const analysis = analyzePosition(chess);
  assert.equal(analysis.engine, 'local-fallback');
  assert.equal(analysis.fen, chess.fen());
  assert.ok(analysis.bestMove && analysis.bestMove !== '—');
});

test('hybrid Stockfish+DNA selector respects engine strength while expressing character style', () => {
  // Position after 1. e4 e5 2. Nf3 Nc6 3. Bc4 — Black has equal-ish candidates:
  // a quiet developing move (Bc5) vs a capture/check if available.
  const chess = new Chess('r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3');
  const vera = { ...getDefaultCharacter('vera').profile, openingFingerprint: [], moveFingerprint: [] };
  const milo = { ...getDefaultCharacter('milo').profile, openingFingerprint: [], moveFingerprint: [] };

  // Two close candidates: Bxf2+ (aggressive check, slightly worse by 15cp) vs Nf6 (solid, 0cp)
  const candidates = [
    { rank: 1, cp: 0, san: 'Nf6', uci: 'g8f6', from: 'g8', to: 'f6' },
    { rank: 2, cp: -15, san: 'Bxf2+', uci: 'c5f2', from: 'c5', to: 'f2' }
  ];

  // On hard mode with a big blunder (e.g. -350cp), even aggressive Vera refuses to blunder.
  const bigGap = [
    { rank: 1, cp: 20, san: 'Nf6', uci: 'g8f6', from: 'g8', to: 'f6' },
    { rank: 2, cp: -350, san: 'Bxf2+', uci: 'c5f2', from: 'c5', to: 'f2' }
  ];
  const safeVera = chooseBotMoveFromCandidates(chess, vera, bigGap, { difficulty: 'hard', random: () => 0.99 });
  assert.equal(safeVera.san, 'Nf6');
  assert.equal(safeVera.source, 'stockfish+dna');

  // With close candidates on medium, aggressive Vera prefers the sharper check Bxf2+
  const sharpRolls = [0.99, 0];
  const sharpVera = chooseBotMoveFromCandidates(chess, vera, candidates, { difficulty: 'medium', random: () => sharpRolls.shift() ?? 0 });
  assert.equal(sharpVera.san, 'Bxf2+');

  // Fallback works cleanly when Stockfish candidates are empty
  const fallbackMilo = chooseBotMoveFromCandidates(chess, milo, [], { difficulty: 'medium', random: () => 0.99 });
  assert.ok(fallbackMilo && fallbackMilo.from && fallbackMilo.to);

  // Difficulty options scale depth monotonically
  assert.ok(difficultyEngineOptions('easy').depth < difficultyEngineOptions('medium').depth);
  assert.ok(difficultyEngineOptions('medium').depth < difficultyEngineOptions('hard').depth);
});

test('mirrorFen swaps colors, castling rights and en passant squares accurately', () => {
  const mirrored = mirrorFen('r3k2r/8/8/3pP3/8/8/8/R3K2R w Kq d6 0 1');
  assert.equal(mirrored, 'r3k2r/8/8/8/3Pp3/8/8/R3K2R b Qk d3');
});

test('botAdvantage, computeGameMood and findBookMove work when bot plays White', async () => {
  const { botAdvantage, computeGameMood, findBookMove } = await import('../src/lib/bot.js');
  const { analyzePgn } = await import('../src/lib/analyzer.js');

  // White up a pawn -> botAdvantage(chess, 'w') === +1, botAdvantage(chess, 'b') === -1
  const upPawn = new Chess();
  upPawn.move('e4');
  upPawn.move('d5');
  upPawn.move('exd5');
  assert.equal(botAdvantage(upPawn, 'w'), 1);
  assert.equal(botAdvantage(upPawn, 'b'), -1);
  assert.equal(computeGameMood({ chess: upPawn, profile: getDefaultCharacter('vera').profile, botColor: 'w' }), 'confident');

  // Player's White PGN moves are un-mirrored when the bot plays White!
  const selimWhitePgn = `[Event "W"]
[White "Selim125"]
[Black "Rival"]

1. d4 d5 2. c3 Nf6 1-0`;
  const profile = analyzePgn(selimWhitePgn, {}, { playerName: 'Selim125' });
  const start = new Chess();
  assert.equal(findBookMove(start, profile)?.san, 'd4');
  start.move('d4');
  start.move('d5');
  assert.equal(findBookMove(start, profile)?.san, 'c3');
});

test('detectMoveEvents supports playing as Black (bot as White)', async () => {
  const { detectMoveEvents } = await import('../src/lib/events.js');
  const whiteFirst = { color: 'w', san: 'e4', flags: '' };
  const botFirstEvents = detectMoveEvents({
    move: whiteFirst,
    moves: [whiteFirst],
    playerColor: 'b'
  });
  assert.ok(botFirstEvents.some((e) => e.trigger === 'bot_first_move'));

  // Player (Black) blunders -> White eval jumps from 0 to +400 (playerDelta = -400)
  const blackBlunder = { color: 'b', san: 'Qh4', flags: '' };
  const blunderEvents = detectMoveEvents({
    move: blackBlunder,
    moves: [whiteFirst, blackBlunder],
    beforeEval: 0,
    afterEval: 400,
    playerColor: 'b'
  });
  assert.ok(blunderEvents.some((e) => e.trigger === 'blunder_opponent'));

  // Bot (White) blunders -> White eval drops from 0 to -400 (playerDelta = +400)
  const whiteBlunder = { color: 'w', san: 'g4', flags: '' };
  const selfBlunderEvents = detectMoveEvents({
    move: whiteBlunder,
    moves: [whiteFirst, blackBlunder, whiteBlunder],
    beforeEval: 0,
    afterEval: -400,
    playerColor: 'b'
  });
  assert.ok(selfBlunderEvents.some((e) => e.trigger === 'blunder_self'));
});

test('gradeStockfishMove and summarizeGameReview compute accurate grades and accuracy %', async () => {
  const { gradeStockfishMove, summarizeGameReview, coachLine } = await import('../src/lib/coach.js');
  const { setLanguage } = await import('../src/lib/i18n.js');

  const exact = gradeStockfishMove({ evalBeforeWhite: 40, evalAfterWhite: 30, playedSan: 'Nf3', bestSan: 'Nf3', color: 'w' });
  assert.equal(exact.grade, 'best');
  assert.equal(exact.accuracy, 100);

  const whiteBlunder = gradeStockfishMove({ evalBeforeWhite: 120, evalAfterWhite: -380, playedSan: 'Qh5', bestSan: 'Be2', color: 'w' });
  assert.equal(whiteBlunder.grade, 'blunder');
  assert.ok(whiteBlunder.cpLoss >= 450);
  assert.ok(whiteBlunder.accuracy < 30);

  const blackBlunder = gradeStockfishMove({ evalBeforeWhite: -50, evalAfterWhite: 450, playedSan: 'f6', bestSan: 'Nf6', color: 'b' });
  assert.equal(blackBlunder.grade, 'blunder');
  assert.ok(blackBlunder.cpLoss >= 450);

  const blackGood = gradeStockfishMove({ evalBeforeWhite: 20, evalAfterWhite: 45, playedSan: 'd6', bestSan: 'e6', color: 'b' });
  assert.ok(['best', 'good'].includes(blackGood.grade));

  const summary = summarizeGameReview([
    { color: 'w', ...exact },
    { color: 'b', ...blackGood },
    { color: 'w', ...whiteBlunder },
    { color: 'b', ...blackBlunder }
  ]);
  assert.equal(summary.counts.w.best, 1);
  assert.equal(summary.counts.w.blunder, 1);
  assert.equal(summary.counts.b.blunder, 1);
  assert.ok(summary.whiteAccuracy > 0 && summary.whiteAccuracy < 100);
  assert.ok(summary.blackAccuracy > 0 && summary.blackAccuracy < 100);

  setLanguage('en');
  assert.match(coachLine('blunder', { last_move: 'Qh5', name: 'Vera', bestMove: 'Be2' }), /best: Be2/);
  setLanguage('tr');
  assert.match(coachLine('blunder', { last_move: 'Qh5', name: 'Vera', bestMove: 'Be2' }), /en iyi: Be2/);
});
