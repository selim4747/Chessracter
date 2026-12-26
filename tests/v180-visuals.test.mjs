import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { isKnightJump, renderBoardArrows, sanToArrow, squareToCoords } from '../src/lib/arrows.js';
import { getPieceSet, PIECE_SETS, pieceSvg, setPieceSet } from '../src/lib/pieces.js';
import { buildScorecardData } from '../src/lib/scorecard.js';
import { isDebugVisible, registerSecretTap, resetSecretTapTracker, setDebugVisible } from '../src/lib/debug.js';

test('v1.8.0 arrows compute coordinates, detect L-shaped knight jumps, and render clean SVG', () => {
  assert.deepEqual(squareToCoords('a8', false), { col: 0, row: 0, x: 50, y: 50 });
  assert.deepEqual(squareToCoords('a8', true), { col: 7, row: 7, x: 750, y: 750 });
  assert.deepEqual(squareToCoords('e2', false), { col: 4, row: 6, x: 450, y: 650 });
  assert.equal(squareToCoords('z9', false), null);

  assert.equal(isKnightJump('g1', 'f3'), true);
  assert.equal(isKnightJump('b1', 'c3'), true);
  assert.equal(isKnightJump('e2', 'e4'), false);

  const straightSvg = renderBoardArrows([{ from: 'e2', to: 'e4', kind: 'hint' }], { flipped: false });
  assert.match(straightSvg, /<svg class="board-arrows"/);
  assert.match(straightSvg, /<line /);
  assert.match(straightSvg, /<polygon /);

  const knightSvg = renderBoardArrows([{ from: 'g1', to: 'f3', kind: 'solution' }], { flipped: false });
  assert.match(knightSvg, /<path d="M /);
  assert.match(knightSvg, /arrow-solution/);

  const chess = new Chess();
  const parsed = sanToArrow(chess, 'Nf3', 'best');
  assert.deepEqual(parsed, { from: 'g1', to: 'f3', kind: 'best' });
  assert.equal(sanToArrow(chess, '—', 'best'), null);
});

test('v1.8.0 pieces module renders all 3 sets across all 12 piece variants cleanly', () => {
  assert.deepEqual(PIECE_SETS, ['staunton', 'pixel', 'minimal']);
  const types = ['p', 'r', 'n', 'b', 'q', 'k'];
  const colors = ['w', 'b'];

  for (const setId of PIECE_SETS) {
    assert.equal(setPieceSet(setId), setId);
    assert.equal(getPieceSet(), setId);
    for (const color of colors) {
      for (const type of types) {
        const svg = pieceSvg(color, type);
        assert.match(svg, new RegExp(`piece-set-${setId}`), `expected ${setId} class for ${color}${type}`);
        assert.match(svg, /^<svg .*<\/svg>$/, `valid svg wrapper for ${setId} ${color}${type}`);
      }
    }
  }
  setPieceSet('staunton');
});

test('v1.8.0 scorecard builds structured data for normal and arena matches', () => {
  const chess = new Chess();
  for (const san of ['f3', 'e5', 'g4', 'Qh4#']) chess.move(san);
  const state = {
    playerSide: 'w',
    playerName: 'Selim',
    profile: { id: 'selim', name: 'Selim125', accent: '#f4b860' },
    chess,
    moves: chess.history({ verbose: true }),
    opening: "Fool's Mate",
    chat: [{ rendered: 'Bankai: f6!', mood: 'cocky' }],
    gameReview: { summary: { whiteAccuracy: 42, blackAccuracy: 98 } },
    arena: { open: false }
  };

  const data = buildScorecardData(state, { evalLabel: '-M', appVersion: '1.8.0' });
  assert.equal(data.whiteName, 'Selim');
  assert.equal(data.blackName, 'Selim125');
  assert.equal(data.outcome, '0-1');
  assert.equal(data.movesCount, 4);
  assert.equal(data.whiteAccuracy, 42);
  assert.equal(data.blackAccuracy, 98);
  assert.equal(data.quote, 'Bankai: f6!');
  assert.equal(data.appVersion, '1.8.0');
});

test('v1.8.0 hidden debug console unlocks only after 5 rapid taps and main.js scopes board-theme clicks', () => {
  setDebugVisible(false);
  resetSecretTapTracker();
  assert.equal(isDebugVisible(), false);

  const t0 = 10000;
  for (let i = 0; i < 4; i += 1) {
    const step = registerSecretTap({ now: t0 + i * 200 });
    assert.equal(step.toggled, false);
    assert.equal(isDebugVisible(), false);
  }
  const fifth = registerSecretTap({ now: t0 + 900 });
  assert.equal(fifth.toggled, true);
  assert.equal(fifth.unlocked, true);
  assert.equal(isDebugVisible(), true);

  setDebugVisible(false);
  assert.equal(isDebugVisible(), false);

  const mainSrc = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(mainSrc.includes("closest('button[data-board-theme]')"), 'board-theme selector must stay scoped to button');
  assert.equal(mainSrc.includes("closest('[data-board-theme]')"), false, 'unscoped [data-board-theme] must not return');
});
