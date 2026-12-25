// Measures localStorage usage for Chessracter keys, protects writes against QuotaExceededError,
// and provides safe pruning helpers for older saved games and characters.

export const STORAGE_BUDGET_BYTES = 5 * 1024 * 1024; // 5 MiB typical browser/WebView limit
export const WARN_THRESHOLD = 0.7;
export const CRITICAL_THRESHOLD = 0.88;

function resolveStorage(storage) {
  if (storage) return storage;
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

export function utf16Bytes(str = '') {
  return String(str).length * 2;
}

export function formatBytes(bytes = 0) {
  const n = Math.max(0, Number(bytes) || 0);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10 * 1024 ? 1 : 0)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

export function measureStorageUsage(storage = null, { budgetBytes = STORAGE_BUDGET_BYTES } = {}) {
  const store = resolveStorage(storage);
  const categories = { characters: 0, games: 0, dialogues: 0, other: 0 };
  let keyCount = 0;

  if (store && typeof store.length === 'number' && typeof store.key === 'function') {
    for (let i = 0; i < store.length; i += 1) {
      const key = store.key(i);
      if (!key || !key.startsWith('chessracter:')) continue;
      let val = '';
      try { val = store.getItem(key) || ''; } catch { val = ''; }
      const size = utf16Bytes(key) + utf16Bytes(val);
      keyCount += 1;
      if (key === 'chessracter:saved-characters') categories.characters += size;
      else if (key === 'chessracter:saved-games') categories.games += size;
      else if (key.startsWith('chessracter:custom-dialogues:')) categories.dialogues += size;
      else categories.other += size;
    }
  }

  const totalBytes = categories.characters + categories.games + categories.dialogues + categories.other;
  const budget = Math.max(1024, Number(budgetBytes) || STORAGE_BUDGET_BYTES);
  const ratio = Math.min(1, totalBytes / budget);
  const percent = Math.min(100, Math.round(ratio * 100));
  const level = ratio >= CRITICAL_THRESHOLD ? 'critical' : ratio >= WARN_THRESHOLD ? 'warn' : 'ok';

  return {
    totalBytes,
    budgetBytes: budget,
    ratio,
    percent,
    level,
    categories,
    keyCount
  };
}

export function isQuotaError(error) {
  if (!error) return false;
  const name = String(error.name || '');
  const code = Number(error.code);
  const msg = String(error.message || '').toLowerCase();
  return (
    name === 'QuotaExceededError' ||
    name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    code === 22 ||
    code === 1014 ||
    msg.includes('quota')
  );
}

export function safeSetItem(key, value, storage = null) {
  const store = resolveStorage(storage);
  if (!store) return { ok: false, quotaExceeded: false, error: new Error('storage.unavailable') };
  try {
    store.setItem(key, String(value));
    return { ok: true, quotaExceeded: false, error: null };
  } catch (error) {
    return { ok: false, quotaExceeded: isQuotaError(error), error };
  }
}

export function pruneOldGames(games = [], keep = 20) {
  const list = Array.isArray(games) ? games : [];
  const limit = Math.max(0, Number(keep) || 0);
  if (list.length <= limit) return { kept: list.slice(), removed: 0 };
  const kept = list.slice(0, limit);
  return { kept, removed: list.length - kept.length };
}

export function pruneOldCharacters(characters = [], { protectedIds = [], keep = 10 } = {}) {
  const list = Array.isArray(characters) ? characters : [];
  const limit = Math.max(1, Number(keep) || 1);
  if (list.length <= limit) return { kept: list.slice(), removed: 0 };

  const protectedSet = new Set((protectedIds || []).filter(Boolean));
  const kept = [];
  const seen = new Set();

  // Always retain protected characters (currently active or fighting in Arena) first.
  for (const entry of list) {
    const id = entry?.profile?.id;
    if (id && protectedSet.has(id) && !seen.has(id)) {
      kept.push(entry);
      seen.add(id);
    }
  }
  for (const entry of list) {
    if (kept.length >= limit) break;
    const id = entry?.profile?.id;
    if (!id || seen.has(id)) continue;
    kept.push(entry);
    seen.add(id);
  }

  return { kept, removed: Math.max(0, list.length - kept.length) };
}
