import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzePgn } from '../src/lib/analyzer.js';
import { SAMPLE_PGN, parsePgnCollection } from '../src/lib/pgn.js';
import { createDialogueManager } from '../src/lib/dialogue.js';
import { getDefaultCharacter } from '../src/data/characters.js';

test('sample PGN becomes a usable DNA profile', () => {
  const collection = parsePgnCollection(SAMPLE_PGN);
  assert.equal(collection.errors.length, 0);
  assert.equal(collection.games.length, 1);
  const profile = analyzePgn(SAMPLE_PGN, getDefaultCharacter('vera').profile);
  assert.equal(profile.analyzedGames, 1);
  assert.equal(profile.analyzedPlies, 20);
  for (const key of ['aggressiveness', 'tradePreference', 'blunderRate', 'tacticalSharpness']) {
    assert.equal(typeof profile.stats[key], 'number');
    assert.ok(profile.stats[key] >= 0 && profile.stats[key] <= 1);
  }
  assert.ok(profile.openingFingerprint.length >= 1);
});

test('dialogue manager respects cooldown and fills placeholders', () => {
  const manager = createDialogueManager([
    { id: 'one', trigger: 'tactical_hit', mood: 'focused', cooldownMoves: 3, priority: 5, text: '{last_move} at {move_number}' },
    { id: 'two', trigger: 'tactical_hit', mood: 'focused', cooldownMoves: 0, priority: 4, text: 'alternate line' }
  ]);
  const context = { player: 'Selim', opponent: 'Vera', opening: 'Sicilian Defense', move_number: 4, last_move: 'Nxd4', evalDiff: 80 };
  const first = manager.choose('tactical_hit', context);
  assert.equal(first.rendered, 'Nxd4 at 4');
  const alternate = manager.choose('tactical_hit', { ...context, move_number: 5 });
  assert.equal(alternate.rendered, 'alternate line');
  const second = manager.choose('tactical_hit', { ...context, move_number: 7 });
  assert.equal(second.rendered, 'Nxd4 at 7');
});
