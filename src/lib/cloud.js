export const CLOUD_SESSION_KEY = 'chessracter:cloud-session';
export const CLOUD_GAMES_TABLE = 'game_history';

function defaultEnv() {
  try {
    return import.meta.env || {};
  } catch {
    return {};
  }
}

export function cloudConfig(env = defaultEnv()) {
  const source = env || {};
  const url = String(source.VITE_SUPABASE_URL || source.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const anonKey = String(source.VITE_SUPABASE_ANON_KEY || source.SUPABASE_ANON_KEY || '').trim();
  return { url, anonKey, enabled: Boolean(url && anonKey) };
}

function safeStorage(storage) {
  if (storage) return storage;
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

export function readCloudSession(storage) {
  const store = safeStorage(storage);
  if (!store) return null;
  try {
    const raw = JSON.parse(store.getItem(CLOUD_SESSION_KEY) || 'null');
    return raw?.accessToken && raw?.user?.id ? raw : null;
  } catch {
    return null;
  }
}

export function writeCloudSession(session, storage) {
  const store = safeStorage(storage);
  if (!store) return;
  try {
    if (session) store.setItem(CLOUD_SESSION_KEY, JSON.stringify(session));
    else store.removeItem(CLOUD_SESSION_KEY);
  } catch { /* private mode or quota */ }
}

export function toCloudRow(game = {}, userId = '') {
  return {
    id: String(game.id || `${Date.now()}`),
    user_id: userId,
    played_at: game.date || new Date().toISOString(),
    white: game.white || 'Player',
    black: game.black || 'Bot',
    result: game.result || '*',
    pgn: String(game.pgn || ''),
    character_id: game.characterId || 'unknown',
    character_name: game.characterName || ''
  };
}

export function fromCloudRow(row = {}) {
  return {
    id: String(row.id || ''),
    date: row.played_at || new Date().toISOString(),
    pgn: String(row.pgn || ''),
    white: row.white || '',
    black: row.black || '',
    result: row.result || '*',
    characterId: row.character_id || '',
    characterName: row.character_name || '',
    source: 'cloud'
  };
}

export function mergeHistory(local = [], cloud = []) {
  const byId = new Map();
  for (const item of [...local, ...cloud]) {
    if (!item?.id) continue;
    byId.set(String(item.id), item);
  }
  return [...byId.values()]
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
    .slice(0, 100);
}

export function createCloud({ env = defaultEnv(), fetchImpl, storage } = {}) {
  const config = cloudConfig(env);
  const store = safeStorage(storage);
  const doFetch = fetchImpl || (typeof fetch !== 'undefined' ? fetch.bind(globalThis) : null);
  let session = readCloudSession(store);
  const listeners = new Set();

  function setSession(next) {
    session = next?.accessToken && next?.user?.id ? next : null;
    writeCloudSession(session, store);
    for (const listener of listeners) {
      try { listener(session); } catch { /* listener errors must not break auth */ }
    }
    return session;
  }

  function normalizeSession(data) {
    if (!data?.access_token || !data?.user?.id) return null;
    return {
      accessToken: data.access_token,
      refreshToken: data.refresh_token || '',
      expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000,
      user: { id: data.user.id, email: data.user.email || '' }
    };
  }

  async function request(path, { method = 'GET', token, body, headers = {} } = {}) {
    if (!config.enabled) throw new Error('cloud.disabled');
    if (!doFetch) throw new Error('cloud.fetchUnavailable');
    const response = await doFetch(`${config.url}${path}`, {
      method,
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${token || config.anonKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...headers
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    });
    const text = await response.text();
    let data = null;
    if (text) {
      try { data = JSON.parse(text); } catch { data = text; }
    }
    if (!response.ok) {
      const error = new Error(data?.msg || data?.error_description || data?.message || data?.error || `cloud.http.${response.status}`);
      error.status = response.status;
      throw error;
    }
    return data;
  }

  async function refresh() {
    if (!session?.refreshToken) return setSession(null);
    const data = await request('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: { refresh_token: session.refreshToken }
    });
    return setSession(normalizeSession(data));
  }

  async function current() {
    if (!session) return null;
    if (session.expiresAt && session.expiresAt <= Date.now() + 30000) {
      try {
        return await refresh();
      } catch {
        return setSession(null);
      }
    }
    return session;
  }

  async function authed(path, options = {}) {
    const active = await current();
    if (!active) {
      const error = new Error('cloud.signedOut');
      error.status = 401;
      throw error;
    }
    try {
      return await request(path, { ...options, token: active.accessToken });
    } catch (error) {
      if (error.status === 401 && active.refreshToken) {
        const next = await refresh().catch(() => null);
        if (next) return request(path, { ...options, token: next.accessToken });
      }
      throw error;
    }
  }

  async function signUp(email, password) {
    const data = await request('/auth/v1/signup', { method: 'POST', body: { email, password } });
    const next = normalizeSession(data);
    if (next) {
      setSession(next);
      return { session: next, needsConfirmation: false };
    }
    return { session: null, needsConfirmation: true, user: data?.user || null };
  }

  async function signIn(email, password) {
    const data = await request('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } });
    const next = setSession(normalizeSession(data));
    if (!next) throw new Error('cloud.noSession');
    return next;
  }

  async function signOut() {
    const active = await current().catch(() => null);
    if (active?.accessToken) {
      try {
        await request('/auth/v1/logout', { method: 'POST', token: active.accessToken });
      } catch { /* local sign-out still succeeds */ }
    }
    setSession(null);
    return null;
  }

  async function listGames() {
    const rows = await authed(`/rest/v1/${CLOUD_GAMES_TABLE}?select=*&order=played_at.desc&limit=100`);
    return (Array.isArray(rows) ? rows : []).map(fromCloudRow);
  }

  async function saveGame(game) {
    const active = await current();
    if (!active) return null;
    const rows = await authed(`/rest/v1/${CLOUD_GAMES_TABLE}?on_conflict=id`, {
      method: 'POST',
      body: toCloudRow(game, active.user.id),
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' }
    });
    return Array.isArray(rows) ? rows[0] : rows;
  }

  async function deleteGame(id) {
    const active = await current();
    if (!active) return null;
    return authed(`/rest/v1/${CLOUD_GAMES_TABLE}?id=eq.${encodeURIComponent(id)}&user_id=eq.${encodeURIComponent(active.user.id)}`, { method: 'DELETE' });
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return { config, session: () => session, current, subscribe, signUp, signIn, signOut, refresh, listGames, saveGame, deleteGame };
}
