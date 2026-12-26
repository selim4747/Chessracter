import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { generateChess960BackRank, generateChess960Fen, randomChess960Id, STANDARD_CHESS960_ID } from '../src/lib/chess960.js';
import { computeLeagueStandings, createLeagueFixtures, createLeagueState, pickLeagueRoster, recordLeagueMatchResult } from '../src/lib/arena.js';
import { buildGauntletStages, createGauntletState, currentGauntletStage, nextGauntletStage, resolveGauntletMatch } from '../src/lib/gauntlet.js';
import { createDrillSession, currentDrillLine, evaluateDrillMove, extractDrillLines, getExpectedDrillMove } from '../src/lib/drill.js';
import { dismissTopOverlay, hasActiveOverlay } from '../src/lib/backnav.js';
import { getDefaultCharacter, listDefaultCharacters } from '../src/data/characters.js';

test('v1.9.0 Chess960 matches Scharnagl #518 standard and produces valid chess.js FENs for all sampled IDs', () => {
  assert.equal(generateChess960BackRank(STANDARD_CHESS960_ID), 'RNBQKBNR');
  assert.equal(generateChess960Fen(518).fen, 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');

  for (const id of [0, 1, 17, 250, 518, 777, 959]) {
    const pos = generateChess960Fen(id);
    const r = pos.backRank;
    assert.equal(r.length, 8);
    const bishopIdx = [...r].map((c, i) => (c === 'B' ? i : -1)).filter((i) => i >= 0);
    assert.equal(bishopIdx.length, 2);
    assert.notEqual(bishopIdx[0] % 2, bishopIdx[1] % 2, `bishops must be opposite colors for #${id}`);

    const rookIdx = [...r].map((c, i) => (c === 'R' ? i : -1)).filter((i) => i >= 0);
    const kingIdx = r.indexOf('K');
    assert.ok(rookIdx[0] < kingIdx && kingIdx < rookIdx[1], `king must sit between rooks for #${id}`);

    const board = new Chess(pos.fen);
    assert.ok(board.moves().length > 0, `chess.js must play legal moves in #${id}`);
  }

  const randId = randomChess960Id({ random: () => 518 / 960, excludeStandard: true });
  assert.notEqual(randId, 518);
});

test('v1.9.0 Arena Mini League generates 6 round-robin fixtures for 4 bots and ranks standings accurately', () => {
  const roster = pickLeagueRoster([
    ...listDefaultCharacters(),
    { id: 'custom-gambit', name: 'Gambit' }
  ], 4);
  assert.equal(roster.length, 4);

  const fixtures = createLeagueFixtures(roster);
  assert.equal(fixtures.length, 6);

  const league = createLeagueState(roster);
  const star = roster[0];
  while (!league.finished) {
    const f = league.fixtures[league.currentIndex];
    const res = f.whiteId === star ? '1-0' : f.blackId === star ? '0-1' : '1/2-1/2';
    recordLeagueMatchResult(league, res);
  }

  assert.equal(league.finished, true);
  const standings = computeLeagueStandings(league, {
    vera: 'Vera Vortex',
    milo: 'Milo Quietus',
    selim: 'Selim125',
    'custom-gambit': 'Gambit'
  });
  assert.equal(standings[0].id, star);
  assert.equal(standings[0].points, 3);
  assert.equal(standings[0].wins, 3);
  assert.equal(standings[0].played, 3);
});

test('v1.9.0 Gauntlet Boss Ladder escalates difficulty and crowns champion after final boss', () => {
  const stages = buildGauntletStages([
    ...listDefaultCharacters(),
    { id: 'shadow-1', name: 'Gölge Boss', accent: '#b58fd6' }
  ]);
  assert.equal(stages.length, 8);
  assert.equal(stages[0].characterId, 'milo');
  assert.equal(stages[0].difficulty, 'easy');
  assert.equal(stages[5].characterId, 'selim');
  assert.equal(stages[5].difficulty, 'hard');
  assert.equal(stages[6].characterId, 'orion');
  assert.equal(stages[7].characterId, 'shadow-1');

  let g = createGauntletState(stages.slice(0, 2));
  assert.equal(currentGauntletStage(g).characterId, 'milo');

  g = resolveGauntletMatch(g, 'draw');
  assert.equal(g.status, 'stage_draw');

  g = resolveGauntletMatch(g, 'win');
  assert.equal(g.status, 'stage_won');
  assert.equal(g.wins, 1);

  g = nextGauntletStage(g);
  assert.equal(currentGauntletStage(g).characterId, 'nova');

  g = resolveGauntletMatch(g, 'win');
  assert.equal(g.status, 'champion');
  assert.equal(g.wins, 2);
});

test('v1.9.0 Opening Drill extracts playable character lines and grades book moves + backnav dismissal', () => {
  const selim = getDefaultCharacter('selim').profile;
  const lines = extractDrillLines(selim, { side: 'both' });
  assert.ok(lines.length >= 2);

  const session = createDrillSession(selim, { side: 'w', lineIndex: 0 });
  const line = currentDrillLine(session);
  assert.ok(line && line.moves.length >= 3);

  const firstExpected = getExpectedDrillMove(session);
  const wrong = evaluateDrillMove(session, { from: 'a2', to: 'a3', san: 'a3' });
  assert.equal(wrong.correct, false);
  assert.equal(session.mistakes, 1);
  assert.equal(session.streak, 0);

  const right = evaluateDrillMove(session, firstExpected);
  assert.equal(right.correct, true);
  assert.equal(session.streak, 1);
  assert.equal(session.ply, 1);

  const navState = { drill: { active: true }, drillChess: {}, gauntlet: { active: true }, moves: [] };
  assert.equal(hasActiveOverlay(navState), true);
  assert.equal(dismissTopOverlay(navState), 'drill');
  assert.equal(dismissTopOverlay(navState), 'gauntlet');
  assert.equal(hasActiveOverlay(navState), false);
});
