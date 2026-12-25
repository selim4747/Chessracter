import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { computeCapturedMaterial } from '../src/lib/captured.js';
import { soundForGameOver, soundForMove } from '../src/lib/sound.js';

test('computeCapturedMaterial tracks captures in descending order and computes advantage', () => {
  const chess = new Chess();
  const initial = computeCapturedMaterial(chess);
  assert.deepEqual(initial.capturedByWhite, []);
  assert.deepEqual(initial.capturedByBlack, []);
  assert.equal(initial.whiteAdvantage, 0);
  assert.equal(initial.blackAdvantage, 0);

  chess.move('e4');
  chess.move('d5');
  chess.move('exd5');
  chess.move('Qxd5');
  chess.move('Nc3');
  chess.move('Qe4+');
  chess.move('Nxe4');

  const mid = computeCapturedMaterial(chess);
  assert.deepEqual(mid.capturedByWhite, ['q', 'p']);
  assert.deepEqual(mid.capturedByBlack, ['p']);
  assert.equal(mid.whiteAdvantage, 9);
  assert.equal(mid.blackAdvantage, 0);
});

test('computeCapturedMaterial falls back to board piece counts for custom FENs without history', () => {
  const fenChess = new Chess('3qk3/p7/8/8/8/8/8/R3K3 w - - 0 1');
  const res = computeCapturedMaterial(fenChess);
  assert.equal(res.blackAdvantage, 5);
  assert.equal(res.whiteAdvantage, 0);
  assert.ok(res.capturedByWhite.includes('r'));
  assert.ok(res.capturedByBlack.includes('q'));
});

test('wooden sound dispatcher preserves move and gameover categories', () => {
  assert.equal(soundForMove({ san: 'Nf3' }), 'move');
  assert.equal(soundForMove({ san: 'Nxd5', captured: 'p' }), 'capture');
  assert.equal(soundForMove({ san: 'O-O', flags: 'k' }), 'castle');
  assert.equal(soundForMove({ san: 'Qh5+' }), 'check');
  assert.equal(soundForMove({ san: 'e8=Q', promotion: 'q' }), 'promotion');
  assert.equal(soundForGameOver({ isDraw: () => true }), 'draw');
  assert.equal(soundForGameOver({ isDraw: () => false, isStalemate: () => false }), 'gameover');
});
