import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { CLOUD_SESSION_KEY, cloudConfig, createCloud, fromCloudRow, mergeHistory, readCloudSession, toCloudRow } from '../src/lib/cloud.js';
import { soundForGameOver, soundForMove } from '../src/lib/sound.js';

function memoryStorage() {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key)
  };
}

test('cloud config stays disabled without keys and normalizes the URL', () => {
  assert.equal(cloudConfig({}).enabled, false);
  assert.equal(cloudConfig({ VITE_SUPABASE_URL: 'https://x.supabase.co' }).enabled, false);
  const config = cloudConfig({ VITE_SUPABASE_URL: ' https://demo.supabase.co/ ', VITE_SUPABASE_ANON_KEY: ' key ' });
  assert.deepEqual(config, { url: 'https://demo.supabase.co', anonKey: 'key', enabled: true });
});

test('cloud history rows map both ways and merge without duplicates', () => {
  const row = toCloudRow({ id: 'g1', date: '2026-12-17T00:00:00.000Z', white: 'Selim', black: 'Selim125', result: '1-0', pgn: '1. e4 *', characterId: 'selim', characterName: 'Selim125' }, 'user-1');
  assert.equal(row.user_id, 'user-1');
  assert.equal(row.character_id, 'selim');
  const mapped = fromCloudRow(row);
  assert.equal(mapped.id, 'g1');
  assert.equal(mapped.source, 'cloud');
  assert.equal(mapped.characterName, 'Selim125');
  const merged = mergeHistory(
    [{ id: 'g1', date: '2026-12-17T00:00:00.000Z', source: 'local' }, { id: 'local-2', date: '2026-12-16T00:00:00.000Z' }],
    [{ id: 'g1', date: '2026-12-17T00:00:00.000Z', source: 'cloud' }, { id: 'cloud-1', date: '2026-12-18T00:00:00.000Z' }]
  );
  assert.equal(merged.length, 3);
  assert.equal(merged[0].id, 'cloud-1');
  assert.equal(merged.find((game) => game.id === 'g1').source, 'cloud');
});

test('cloud client signs in, lists, saves and deletes games with auth headers', async () => {
  const storage = memoryStorage();
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url, init });
    if (url.endsWith('/auth/v1/token?grant_type=password')) {
      return new Response(JSON.stringify({ access_token: 'tok-1', refresh_token: 'ref-1', expires_in: 3600, user: { id: 'user-1', email: 'selim@example.com' } }), { status: 200 });
    }
    if (url.includes('/rest/v1/game_history') && init.method === 'GET') {
      return new Response(JSON.stringify([{ id: 'g1', user_id: 'user-1', played_at: '2026-12-17T00:00:00.000Z', white: 'Selim', black: 'Selim125', result: '1-0', pgn: '1. e4 *', character_id: 'selim', character_name: 'Selim125' }]), { status: 200 });
    }
    if (url.includes('/rest/v1/game_history') && init.method === 'POST') {
      return new Response(JSON.stringify([{ id: 'g2' }]), { status: 201 });
    }
    if (url.includes('/rest/v1/game_history') && init.method === 'DELETE') {
      return new Response(null, { status: 204 });
    }
    if (url.endsWith('/auth/v1/logout')) {
      return new Response(null, { status: 204 });
    }
    return new Response('{}', { status: 404 });
  };
  const cloud = createCloud({ env: { VITE_SUPABASE_URL: 'https://demo.supabase.co/', VITE_SUPABASE_ANON_KEY: 'anon-key' }, fetchImpl, storage });
  assert.equal(cloud.config.enabled, true);
  assert.equal(cloud.config.url, 'https://demo.supabase.co');
  const session = await cloud.signIn('selim@example.com', 'secret123');
  assert.equal(session.user.id, 'user-1');
  assert.equal(cloud.session().accessToken, 'tok-1');
  assert.equal(readCloudSession(storage).user.email, 'selim@example.com');

  const games = await cloud.listGames();
  assert.equal(games.length, 1);
  assert.equal(games[0].source, 'cloud');

  const saved = await cloud.saveGame({ id: 'g2', date: '2026-12-17T01:00:00.000Z', white: 'Selim', black: 'Selim125', result: '0-1', pgn: '1. e4 c5 *', characterId: 'selim', characterName: 'Selim125' });
  assert.equal(saved.id, 'g2');
  const postCall = calls.find((call) => call.init.method === 'POST' && call.url.includes('/rest/v1/game_history'));
  assert.equal(postCall.init.headers.apikey, 'anon-key');
  assert.equal(postCall.init.headers.Authorization, 'Bearer tok-1');
  assert.equal(postCall.init.headers.Prefer, 'resolution=merge-duplicates,return=representation');
  assert.equal(JSON.parse(postCall.init.body).user_id, 'user-1');
  assert.equal(JSON.parse(postCall.init.body).character_id, 'selim');

  await cloud.deleteGame('g2');
  const deleteCall = calls.find((call) => call.init.method === 'DELETE');
  assert.match(deleteCall.url, /id=eq\.g2/);
  assert.match(deleteCall.url, /user_id=eq\.user-1/);

  await cloud.signOut();
  assert.equal(cloud.session(), null);
  assert.equal(storage.getItem(CLOUD_SESSION_KEY), null);
});

test('move sounds follow the move type and game result', () => {
  assert.equal(soundForMove({ san: 'e4', flags: 'b' }), 'move');
  assert.equal(soundForMove({ san: 'exd5', flags: 'c', captured: 'p' }), 'capture');
  assert.equal(soundForMove({ san: 'O-O', flags: 'k' }), 'castle');
  assert.equal(soundForMove({ san: 'Qh5+', flags: 'n' }), 'check');
  assert.equal(soundForMove({ san: 'e8=Q+', flags: 'n', promotion: 'q' }), 'promotion');
  assert.equal(soundForGameOver(new Chess()), 'gameover');
  const stalemate = new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');
  assert.equal(soundForGameOver(stalemate), 'draw');
});
