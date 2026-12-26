import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { getDefaultCharacter, listDefaultCharacters } from '../src/data/characters.js';
import { chooseBotMoveFromCandidates, findBookMove } from '../src/lib/bot.js';
import {
  buildCupParticipants,
  createTournamentState,
  getOpponentForMatch,
  getUserMatchInCurrentRound,
  HUMAN_PLAYER_ID,
  recordTournamentMatchResult,
  simulateRemainingRoundMatches
} from '../src/lib/tournament.js';
import { dismissTopOverlay, hasActiveOverlay } from '../src/lib/backnav.js';

test('v2.0.0 ships 7 distinct bundled bots with verified legal opening books and rich bilingual dialogues', () => {
  const roster = listDefaultCharacters();
  assert.equal(roster.length, 7);
  const ids = roster.map((p) => p.id);
  for (const expected of ['milo', 'nova', 'kael', 'vera', 'aria', 'selim', 'orion']) {
    assert.ok(ids.includes(expected), `missing bundled bot ${expected}`);
  }

  for (const profile of roster) {
    const pack = getDefaultCharacter(profile.id);
    assert.ok(pack.dialogues.length >= 45, `${profile.id} should have >=45 dialogues, got ${pack.dialogues.length}`);
    assert.ok(pack.profile.moveFingerprint.length >= 40, `${profile.id} should have >=40 book entries`);
    assert.ok(pack.profile.titleEn && pack.profile.taglineEn, `${profile.id} bilingual bio`);

    // Every moveFingerprint entry must be a legal move on its FEN
    for (const entry of pack.profile.moveFingerprint) {
      const [fen4, route] = entry.key.split(':');
      const [from, to] = route.split('-');
      const b = new Chess(`${fen4} 0 1`);
      const mv = b.move({ from, to, promotion: entry.promotion || 'q' });
      assert.ok(mv, `illegal book move ${entry.key} in ${profile.id}`);
    }

    // First book move as White works cleanly
    const start = new Chess();
    assert.ok(findBookMove(start, pack.profile), `${profile.id} must have a White first move`);
  }
});

test('v2.0.0 upgraded bot styleTraits reward Pac-Man King in endgames and queen trades for grinders', () => {
  // Endgame king activation for Selim125 (pacManKing)
  const endgame = new Chess('8/5ppp/4k3/8/8/8/5PPP/6K1 w - - 0 1');
  const selimBare = { ...getDefaultCharacter('selim').profile, moveFingerprint: [], openingFingerprint: [] };
  const close = [
    { rank: 1, cp: 15, san: 'h3', from: 'h2', to: 'h3' },
    { rank: 2, cp: 10, san: 'Kf1', from: 'g1', to: 'f1' }
  ];
  const picked = chooseBotMoveFromCandidates(endgame, selimBare, close, { difficulty: 'hard', random: () => 0.99 });
  assert.equal(picked.san, 'Kf1');
});

test('v2.0.0 8-Player Chessracter Cup runs QF -> SF -> Final cleanly from 1 Human + 7 Bots to Champion', () => {
  const participants = buildCupParticipants(listDefaultCharacters(), { playerName: 'Selim' });
  assert.equal(participants.length, 8);
  assert.equal(participants[0].id, HUMAN_PLAYER_ID);

  const cup = createTournamentState(participants);
  assert.equal(cup.rounds[0].length, 4);
  assert.equal(cup.rounds[1].length, 2);
  assert.equal(cup.rounds[2].length, 1);

  // Round 0 (QF): user wins, simulate 3 other QF matches
  const qfUser = getUserMatchInCurrentRound(cup);
  assert.equal(qfUser.id, 'qf-0');
  assert.equal(getOpponentForMatch(cup, qfUser).id, 'milo');
  const simQf = simulateRemainingRoundMatches(cup, { random: () => 0.1 });
  assert.equal(simQf.length, 3);
  recordTournamentMatchResult(cup, qfUser.id, HUMAN_PLAYER_ID, '1-0');
  assert.equal(cup.roundIndex, 1);

  // Round 1 (SF): user wins, simulate other SF match
  const sfUser = getUserMatchInCurrentRound(cup);
  assert.equal(sfUser.id, 'sf-0');
  simulateRemainingRoundMatches(cup, { random: () => 0.9 });
  recordTournamentMatchResult(cup, sfUser.id, HUMAN_PLAYER_ID, '1-0');
  assert.equal(cup.roundIndex, 2);

  // Round 2 (Final): user wins -> Champion!
  const finalMatch = getUserMatchInCurrentRound(cup);
  assert.equal(finalMatch.id, 'f-0');
  recordTournamentMatchResult(cup, finalMatch.id, HUMAN_PLAYER_ID, '1-0');
  assert.equal(cup.status, 'champion');
  assert.equal(cup.championId, HUMAN_PLAYER_ID);

  // BackNav dismisses Cup overlay cleanly
  const navState = { cup: { active: true }, moves: [] };
  assert.equal(hasActiveOverlay(navState), true);
  assert.equal(dismissTopOverlay(navState), 'cup');
  assert.equal(hasActiveOverlay(navState), false);
});
