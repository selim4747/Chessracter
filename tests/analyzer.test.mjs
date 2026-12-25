import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzePgn } from '../src/lib/analyzer.js';
import { SAMPLE_PGN, parsePgnCollection } from '../src/lib/pgn.js';
import { createDialogueManager, derivePersonality, dialogueText } from '../src/lib/dialogue.js';
import { setLanguage, t } from '../src/lib/i18n.js';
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

test('dialogue manager supports special SAN and three-move sequences', () => {
  const manager = createDialogueManager([
    { id: 'special', trigger: 'special_move', mood: 'cocky', cooldownMoves: 0, conditions: { lastMoveSan: 'Qh5+' }, text: 'Qh5+ için özel yanıt' },
    { id: 'seq1', trigger: 'move_sequence', mood: 'focused', cooldownMoves: 0, conditions: { sequenceStep: 1 }, text: 'Birinci' },
    { id: 'seq2', trigger: 'move_sequence', mood: 'focused', cooldownMoves: 0, conditions: { sequenceStep: 2 }, text: 'İkinci' },
    { id: 'seq3', trigger: 'move_sequence', mood: 'focused', cooldownMoves: 0, conditions: { sequenceStep: 3 }, text: 'Üçüncü' }
  ]);
  const base = { player: 'Selim', opponent: 'Bot', opening: 'Sicilian Defense', evalDiff: 0, last_move: 'Qh5+' };
  assert.equal(manager.choose('special_move', { ...base, move_number: 1 }).rendered, 'Qh5+ için özel yanıt');
  assert.equal(manager.choose('move_sequence', { ...base, move_number: 1, sequenceStep: 1 }).rendered, 'Birinci');
  assert.equal(manager.choose('move_sequence', { ...base, move_number: 2, sequenceStep: 2 }).rendered, 'İkinci');
  assert.equal(manager.choose('move_sequence', { ...base, move_number: 3, sequenceStep: 3 }).rendered, 'Üçüncü');
});

test('planned d4 c3 dialogue derives playful personality without a personality field', () => {
  const item = {
    id: 'd4c3', trigger: 'planned_sequence', cooldownMoves: 0,
    conditions: { plannedMoves: ['d4', 'c3'], sequenceStep: 2 },
    text: 'Piyon ikilisi tamam!', textEn: 'Pawn duo complete!'
  };
  assert.equal(item.personality, undefined);
  assert.equal(derivePersonality(item), 'playful');
  const manager = createDialogueManager([item]);
  const chosen = manager.choose('planned_sequence', { opening: 'Unclassified opening', evalDiff: 0, move_number: 2, sequenceStep: 2, moveHistorySan: ['d4', 'c3'] });
  assert.equal(chosen.personality, 'playful');
  assert.equal(chosen.rendered, 'Piyon ikilisi tamam!');
  setLanguage('en');
  assert.equal(dialogueText(item, 'en'), 'Pawn duo complete!');
  assert.equal(t('tab.studio'), 'Dialogue studio');
  setLanguage('tr');
  assert.equal(t('tab.studio'), 'Diyalog stüdyosu');
  assert.equal(dialogueText({ id: 'only-tr', text: 'Sadece Türkçe' }, 'en'), 'Sadece Türkçe');
});

test('every bundled dialogue has Turkish and English text', () => {
  for (const id of ['vera', 'milo']) {
    const pack = getDefaultCharacter(id);
    for (const item of pack.dialogues) {
      assert.ok(item.text?.trim(), `${item.id} tr`);
      assert.ok(item.textEn?.trim(), `${item.id} en`);
    }
    assert.ok(pack.profile.titleEn && pack.profile.taglineEn);
  }
});

test('PGN collection is capped at 100 games and reports truncation', () => {
  const oneGame = SAMPLE_PGN.replace('[Round "1"]', '[Round "x"]');
  const hundredAndOne = Array.from({ length: 101 }, (_, index) => oneGame.replace('[Round "x"]', `[Round "${index + 1}"]`)).join('\n');
  const collection = parsePgnCollection(hundredAndOne);
  assert.equal(collection.games.length, 100);
  assert.equal(collection.truncated, true);
  assert.equal(collection.totalDetected, 101);
});

test('planned dialogue follows SAN history in order', () => {
  const manager = createDialogueManager([
    { id: 'p1', trigger: 'planned_sequence', cooldownMoves: 0, conditions: { plannedMoves: ['d4', 'c3', 'Be3'], sequenceStep: 1 }, text: 'plan one' },
    { id: 'p2', trigger: 'planned_sequence', cooldownMoves: 0, conditions: { plannedMoves: ['d4', 'c3', 'Be3'], sequenceStep: 2 }, text: 'plan two' },
    { id: 'p3', trigger: 'planned_sequence', cooldownMoves: 0, conditions: { plannedMoves: ['d4', 'c3', 'Be3'], sequenceStep: 3 }, text: 'plan three' }
  ]);
  const base = { opening: 'Unclassified opening', evalDiff: 0 };
  assert.equal(manager.choose('planned_sequence', { ...base, move_number: 1, sequenceStep: 1, moveHistorySan: ['d4'] }).rendered, 'plan one');
  assert.equal(manager.choose('planned_sequence', { ...base, move_number: 2, sequenceStep: 2, moveHistorySan: ['d4', 'c3'] }).rendered, 'plan two');
  assert.equal(manager.choose('planned_sequence', { ...base, move_number: 3, sequenceStep: 3, moveHistorySan: ['d4', 'c3', 'Be3'] }).rendered, 'plan three');
  const interleaved = createDialogueManager([
    { id: 'interleaved', trigger: 'planned_sequence', cooldownMoves: 0, conditions: { plannedMoves: ['d4', 'c3', 'Be3'], sequenceStep: 2 }, text: 'same side plan' }
  ]);
  assert.equal(interleaved.choose('planned_sequence', { ...base, move_number: 2, sequenceStep: 2, moveHistorySan: ['d4', 'c3'] }).rendered, 'same side plan');
});
