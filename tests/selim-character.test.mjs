import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { getDefaultCharacter } from '../src/data/characters.js';
import { findBookMove, playstyleLabel } from '../src/lib/bot.js';
import { createDialogueManager } from '../src/lib/dialogue.js';

test('evolved Selim125 profile reflects 76-game DNA and both White/Black signature openings', () => {
  const pack = getDefaultCharacter('selim');
  assert.equal(pack.profile.id, 'selim');
  assert.equal(pack.profile.name, 'Selim125');
  assert.equal(pack.profile.analyzedGames, 76);
  assert.equal(playstyleLabel(pack.profile.stats), 'attacker');

  // As White: evolved d4 -> c3 -> Nf3 -> Bf4 pyramid (no early 3. f3 weakness)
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

  // As Black: signature e5 -> f6 AND evolved Damiano refutation Qe7!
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

test('Selim125 custom dialogues cover all triggers in TR/EN plus signature move & sequence lines', () => {
  const pack = getDefaultCharacter('selim');
  for (const item of pack.dialogues) {
    assert.ok(item.text?.trim(), `${item.id} tr`);
    assert.ok(item.textEn?.trim(), `${item.id} en`);
  }

  const manager = createDialogueManager(pack.dialogues);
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
});
