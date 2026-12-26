import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { getDefaultCharacter } from '../src/data/characters.js';
import { chooseBotMoveFromCandidates, findBookMove, playstyleLabel } from '../src/lib/bot.js';
import { createDialogueManager } from '../src/lib/dialogue.js';

test('evolved Selim125 profile reflects 106-game DNA and keeps signature openings as #1', () => {
  const pack = getDefaultCharacter('selim');
  assert.equal(pack.profile.id, 'selim');
  assert.equal(pack.profile.name, 'Selim125');
  assert.equal(pack.profile.analyzedGames, 106);
  assert.equal(playstyleLabel(pack.profile.stats), 'attacker');

  const asWhite = new Chess();
  assert.equal(findBookMove(asWhite, pack.profile)?.san, 'd4');
  asWhite.move('d4');
  asWhite.move('d5');
  assert.equal(findBookMove(asWhite, pack.profile)?.san, 'c3');
  asWhite.move('c3');
  asWhite.move('Nf6');
  assert.equal(findBookMove(asWhite, pack.profile)?.san, 'Nf3');
  asWhite.move('Nf3');
  asWhite.move('e6');
  assert.equal(findBookMove(asWhite, pack.profile)?.san, 'Bf4');

  const asBlack = new Chess();
  asBlack.move('e4');
  assert.equal(findBookMove(asBlack, pack.profile)?.san, 'e5');
  asBlack.move('e5');
  asBlack.move('Nf3');
  assert.equal(findBookMove(asBlack, pack.profile)?.san, 'f6');
  asBlack.move('f6');
  asBlack.move('Nxe5');
  assert.equal(findBookMove(asBlack, pack.profile)?.san, 'Qe7');
});

test('Selim125 plays varied authentic openings in weighted mode without losing identity', () => {
  const profile = getDefaultCharacter('selim').profile;

  const whiteMoves = new Set();
  const start = new Chess();
  for (const r of [0, 0.25, 0.5, 0.78, 0.95]) {
    const mv = findBookMove(start, profile, { weighted: true, random: () => r });
    if (mv) whiteMoves.add(mv.san);
  }
  assert.ok(whiteMoves.has('d4'), 'must retain primary d4');
  assert.ok(whiteMoves.size >= 2, `expected varied White openings, got ${[...whiteMoves]}`);

  const blackMoves = new Set();
  const afterE4 = new Chess();
  afterE4.move('e4');
  for (const r of [0, 0.4, 0.88, 0.96]) {
    const mv = findBookMove(afterE4, profile, { weighted: true, random: () => r });
    if (mv) blackMoves.add(mv.san);
  }
  assert.ok(blackMoves.has('e5'), 'must retain primary e5');
  assert.ok(blackMoves.size >= 2, `expected varied Black replies, got ${[...blackMoves]}`);

  const mid = new Chess('r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 4 4');
  const bareSelim = { ...profile, moveFingerprint: [], openingFingerprint: [] };
  const close = [
    { rank: 1, cp: 10, san: 'd3', from: 'd2', to: 'd3' },
    { rank: 2, cp: 8, san: 'Na3', from: 'b1', to: 'a3' }
  ];
  const chosen = chooseBotMoveFromCandidates(mid, bareSelim, close, { difficulty: 'hard', random: () => 0.99 });
  assert.equal(chosen.san, 'Na3');
});

test('Selim125 personal dialogues cover 120+ TR/EN lines and rotate fresh references', () => {
  const pack = getDefaultCharacter('selim');
  assert.ok(pack.dialogues.length >= 120, `expected 120+ rich dialogue pool, got ${pack.dialogues.length}`);
  for (const item of pack.dialogues) {
    assert.ok(item.text?.trim(), `${item.id} tr`);
    assert.ok(item.textEn?.trim(), `${item.id} en`);
  }

  const manager = createDialogueManager(pack.dialogues, { random: () => 0 });
  const base = { player: 'Selim', opponent: 'Selim125', opening: "Queen's Pawn Game", evalDiff: 0 };

  const f6Line = manager.choose('special_move', { ...base, move_number: 2, last_move: 'f6' });
  assert.match(f6Line.rendered, /f6/);

  const qh5Line = manager.choose('special_move', { ...base, move_number: 4, last_move: 'Qh5+' });
  assert.match(qh5Line.rendered, /Qh5\+/);

  const forkLine = manager.choose('special_move', { ...base, move_number: 10, last_move: 'Nxc2+' });
  assert.match(forkLine.rendered, /Nxc2\+/);

  const plan2 = manager.choose('planned_sequence', {
    ...base,
    move_number: 2,
    sequenceStep: 2,
    moveHistorySan: ['d4', 'c3']
  });
  assert.match(plan2.rendered, /d4 ve c3/);

  const plan3 = manager.choose('planned_sequence', {
    ...base,
    move_number: 3,
    sequenceStep: 3,
    moveHistorySan: ['d4', 'c3', 'Nf3']
  });
  assert.match(plan3.rendered, /Nf3/);

  const blackstone = manager.choose('planned_sequence', {
    ...base,
    move_number: 3,
    sequenceStep: 3,
    moveHistorySan: ['d4', 'c3', 'e4']
  });
  assert.match(blackstone.rendered, /Blackstone/);

  const t1 = manager.choose('tactical_hit', { ...base, tone: 'friendly', mood: 'confident', move_number: 6, last_move: 'Nd5' });
  const t2 = manager.choose('tactical_hit', { ...base, tone: 'friendly', mood: 'confident', move_number: 12, last_move: 'Nf6+' });
  const t3 = manager.choose('tactical_hit', { ...base, tone: 'friendly', mood: 'confident', move_number: 18, last_move: 'Bxf7+' });
  assert.equal(new Set([t1.id, t2.id, t3.id]).size, 3, 'least-used rotation must surface 3 distinct lines');
});
