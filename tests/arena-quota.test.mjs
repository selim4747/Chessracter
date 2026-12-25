import test from 'node:test';
import assert from 'node:assert/strict';
import { arenaSpeedMs, createArenaState, pickArenaDefaultOpponents, scaleProfileForDifficulty } from '../src/lib/arena.js';
import { formatBytes, measureStorageUsage, pruneOldCharacters, pruneOldGames, safeSetItem } from '../src/lib/quota.js';
import { dismissTopOverlay, hasActiveOverlay } from '../src/lib/backnav.js';
import { renderArenaPanel } from '../src/ui/board.js';
import { renderStorageMeter } from '../src/ui/sidebar.js';
import { getDefaultCharacter } from '../src/data/characters.js';

function createMemoryStorage(quotaBytes = Infinity) {
  const map = new Map();
  const usedBytes = () => {
    let total = 0;
    for (const [k, v] of map.entries()) total += (k.length + v.length) * 2;
    return total;
  };
  return {
    get length() { return map.size; },
    key(index) { return [...map.keys()][index] ?? null; },
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) {
      const nextSize = usedBytes() + (k.length + String(v).length) * 2;
      if (nextSize > quotaBytes) {
        const err = new Error('QuotaExceededError');
        err.name = 'QuotaExceededError';
        throw err;
      }
      map.set(k, String(v));
    },
    removeItem(k) { map.delete(k); }
  };
}

test('measureStorageUsage computes UTF-16 byte breakdown and warning/critical levels', () => {
  const store = createMemoryStorage();
  store.setItem('chessracter:saved-characters', 'x'.repeat(2000));
  store.setItem('chessracter:saved-games', 'g'.repeat(1000));
  store.setItem('chessracter:custom-dialogues:vera', 'd'.repeat(500));
  store.setItem('unrelated-app-key', 'z'.repeat(9000));

  const okUsage = measureStorageUsage(store, { budgetBytes: 100000 });
  assert.equal(okUsage.keyCount, 3);
  assert.equal(okUsage.level, 'ok');
  assert.ok(okUsage.categories.characters > okUsage.categories.games);
  assert.ok(okUsage.categories.games > okUsage.categories.dialogues);

  const warnUsage = measureStorageUsage(store, { budgetBytes: 9000 });
  assert.equal(warnUsage.level, 'warn');

  const critUsage = measureStorageUsage(store, { budgetBytes: 7500 });
  assert.equal(critUsage.level, 'critical');

  assert.equal(formatBytes(512), '512 B');
  assert.equal(formatBytes(2048), '2.0 KB');
  assert.equal(formatBytes(2 * 1024 * 1024), '2.00 MB');
});

test('safeSetItem detects QuotaExceededError and pruning preserves protected characters', () => {
  const tinyStore = createMemoryStorage(64);
  const res = safeSetItem('chessracter:saved-games', 'a'.repeat(100), tinyStore);
  assert.equal(res.ok, false);
  assert.equal(res.quotaExceeded, true);

  const games = Array.from({ length: 30 }, (_, i) => ({ id: `g-${i}` }));
  const prunedGames = pruneOldGames(games, 20);
  assert.equal(prunedGames.kept.length, 20);
  assert.equal(prunedGames.removed, 10);

  const chars = Array.from({ length: 15 }, (_, i) => ({ profile: { id: `c-${i}` } }));
  const prunedChars = pruneOldCharacters(chars, { protectedIds: ['c-14'], keep: 10 });
  assert.equal(prunedChars.kept.length, 10);
  assert.equal(prunedChars.removed, 5);
  assert.ok(prunedChars.kept.some((c) => c.profile.id === 'c-14'), 'protected active/arena character must survive pruning');
});

test('arena helpers pick default fighters, scale difficulty, and render Arena & Storage UI', () => {
  assert.deepEqual(pickArenaDefaultOpponents(['vera', 'milo', 'selim']), { whiteId: 'vera', blackId: 'selim' });
  assert.equal(arenaSpeedMs(400), 400);
  assert.equal(arenaSpeedMs(99999), 900);

  const selim = getDefaultCharacter('selim').profile;
  const hard = scaleProfileForDifficulty(selim, 'hard');
  const easy = scaleProfileForDifficulty(selim, 'easy');
  assert.ok(hard.stats.blunderRate < easy.stats.blunderRate);
  assert.ok(hard.stats.tacticalSharpness > easy.stats.tacticalSharpness);

  const arena = createArenaState({ whiteId: 'vera', blackId: 'selim' });
  arena.open = true;
  const state = { arena, chess: { isGameOver: () => false }, moves: [] };
  const panelHtml = renderArenaPanel(state, [getDefaultCharacter('vera').profile, selim]);
  assert.match(panelHtml, /arena-white-select/);
  assert.match(panelHtml, /Selim125/);

  const meterHtml = renderStorageMeter({
    totalBytes: 4200000,
    budgetBytes: 5242880,
    percent: 80,
    level: 'warn',
    categories: { characters: 3000000, games: 1000000, dialogues: 200000 }
  }, { expanded: true });
  assert.match(meterHtml, /storage-meter warn/);
  assert.match(meterHtml, /prune-games/);

  // Back navigation closes storage panel first, then Arena
  const navState = { showStoragePanel: true, arena: { open: true, running: true }, moves: [] };
  assert.equal(hasActiveOverlay(navState), true);
  assert.equal(dismissTopOverlay(navState), 'storage-panel');
  assert.equal(dismissTopOverlay(navState), 'arena');
  assert.equal(navState.arena.open, false);
  assert.equal(navState.arena.running, false);
});
