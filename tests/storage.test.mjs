import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { analyzePgn, analyzePositionProfile } from '../src/lib/analyzer.js';
import { analyzePosition } from '../src/lib/engine.js';
import { SAMPLE_PGN } from '../src/lib/pgn.js';
import { createBundle, mergeSavedCharacters, parseBundle } from '../src/lib/storage.js';
import { getDefaultCharacter } from '../src/data/characters.js';

function savedPack(overrides = {}) {
  const { games, ...profile } = analyzePgn(SAMPLE_PGN, {
    id: 'imported-test',
    name: 'Test PGN',
    accent: '#a8a8a8',
    ...overrides
  });
  return { profile, dialogues: getDefaultCharacter('vera').dialogues };
}

test('exported character bundle imports back exactly', () => {
  const pack = savedPack();
  const bundle = createBundle([pack]);
  const parsed = parseBundle(JSON.stringify(bundle));
  assert.equal(parsed.error, null);
  assert.deepEqual(parsed.characters, [pack]);
  const merged = mergeSavedCharacters([], parsed.characters);
  assert.deepEqual(merged.characters, [pack]);
  assert.equal(merged.added, 1);
  assert.equal(merged.updated, 0);
});

test('bulk export and import keeps every character and overrides matching ids', () => {
  const first = savedPack({ id: 'imported-one', name: 'One' });
  const second = savedPack({ id: 'imported-two', name: 'Two' });
  const parsed = parseBundle(JSON.stringify(createBundle([first, second])));
  assert.equal(parsed.characters.length, 2);
  const merged = mergeSavedCharacters([first], parsed.characters);
  assert.equal(merged.characters.length, 2);
  assert.equal(merged.added, 1);
  assert.equal(merged.updated, 1);
  assert.deepEqual(merged.characters.find((entry) => entry.profile.id === 'imported-two'), second);
});

test('import accepts single pack, array, legacy profile, and rejects broken data', () => {
  const pack = savedPack();
  assert.deepEqual(parseBundle(JSON.stringify(pack)).characters, [pack]);
  assert.deepEqual(parseBundle(JSON.stringify([pack])).characters, [pack]);
  assert.deepEqual(parseBundle(JSON.stringify(pack.profile)).characters, [{ profile: pack.profile, dialogues: [] }]);
  assert.equal(parseBundle('{not json').error, 'JSON okunamadı');
  assert.equal(parseBundle(JSON.stringify({ characters: [{ profile: {} }] })).error, 'Geçerli karakter bulunamadı');
});

test('legacy saved characters gain English text, title and tagline on load', () => {
  const profile = { id: 'legacy-pack', name: 'Legacy', title: 'PGN’den çıkarılan yerel profil', tagline: '2 maçın açılış ve taktik izi' };
  const dialogues = getDefaultCharacter('vera').dialogues.map(({ textEn, ...rest }) => rest);
  const parsed = parseBundle(JSON.stringify({ profile, dialogues }));
  const [pack] = parsed.characters;
  assert.equal(pack.profile.titleEn, 'Local profile from PGN');
  assert.equal(pack.profile.taglineEn, 'Opening and tactic trace of 2 games');
  assert.equal(pack.dialogues.length, dialogues.length);
  for (const item of pack.dialogues) assert.ok(item.textEn?.trim(), `${item.id} en`);
  assert.equal(pack.dialogues.find((item) => item.id === 'vera-start').textEn, 'The board is ready, {player}. My opening repertoire will speak first.');
  // Custom Turkish lines keep no textEn (dialogueText falls back to Turkish).
  const custom = parseBundle(JSON.stringify({ profile: { id: 'custom-holder' }, dialogues: [{ id: 'custom-1', trigger: 'special_move', text: 'Benim özel repliğim' }] }));
  assert.equal(custom.characters[0].dialogues[0].textEn, undefined);
  // Old studio templates are translated.
  const template = parseBundle(JSON.stringify({ profile: { id: 'custom-holder' }, dialogues: [{ id: 'custom-2', trigger: 'move_sequence', text: '{last_move}... güzel fikir, ama cevabım hazır.' }] }));
  assert.equal(template.characters[0].dialogues[0].textEn, '{last_move}... nice idea, but my reply is ready.');
});

test('position analysis produces a saved-shape profile from the current board', () => {
  const chess = new Chess();
  chess.move('e4');
  const analysis = analyzePosition(chess);
  const profile = analyzePositionProfile(chess, analysis, { id: 'position-test', name: 'Pozisyon DNA', accent: '#a8a8a8' });
  assert.equal(profile.id, 'position-test');
  assert.equal(profile.source, 'local:position-analysis');
  assert.equal(profile.fen, chess.fen());
  assert.equal(profile.analysisNotes.engine, analysis.engine);
  for (const key of ['aggressiveness', 'tradePreference', 'blunderRate', 'tacticalSharpness']) {
    assert.ok(profile.stats[key] >= 0 && profile.stats[key] <= 1);
  }
  const pack = { profile, dialogues: [] };
  const parsed = parseBundle(JSON.stringify(createBundle([pack])));
  assert.deepEqual(parsed.characters[0], pack);
});
