import { fillDialogueEnglish, fillProfileEnglish } from '../data/characters.js';
import { normalizeDialogueTrigger } from './dialogue.js';

export const SAVED_CHARACTERS_KEY = 'chessracter:saved-characters';
export const ACTIVE_CHARACTER_KEY = 'chessracter:active-character';
export const BUNDLE_FORMAT = 'chessracter-characters';
export const BUNDLE_VERSION = 1;
export const MAX_SAVED_CHARACTERS = 50;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function normalizePack(entry) {
  if (!entry || typeof entry !== 'object') return null;
  const profile = entry.profile;
  if (!profile || typeof profile !== 'object' || Array.isArray(profile)) return null;
  if (typeof profile.id !== 'string' || !profile.id.trim()) return null;
  const dialogues = Array.isArray(entry.dialogues) ? entry.dialogues.filter((item) => item && typeof item === 'object') : [];
  // Fill missing English text on legacy saved characters (bundled lines, studio templates, old titles).
  return {
    profile: fillProfileEnglish(clone(profile)),
    dialogues: clone(dialogues).map(fillDialogueEnglish).map(normalizeDialogueTrigger)
  };
}

export function createBundle(packs = []) {
  return {
    app: 'chessracter',
    format: BUNDLE_FORMAT,
    version: BUNDLE_VERSION,
    exportedAt: new Date().toISOString(),
    characters: packs.map(normalizePack).filter(Boolean)
  };
}

export function parseBundle(input) {
  let data = input;
  if (typeof input === 'string') {
    try {
      data = JSON.parse(input);
    } catch {
      return { characters: [], error: 'JSON okunamadı' };
    }
  }
  if (!data || typeof data !== 'object') return { characters: [], error: 'Geçerli karakter bulunamadı' };
  const raw = Array.isArray(data)
    ? data
    : Array.isArray(data.characters)
      ? data.characters
      : data.profile
        ? [data]
        : data.id
          ? [{ profile: data, dialogues: [] }]
          : [];
  const characters = [];
  const seen = new Set();
  for (const item of raw) {
    const pack = normalizePack(item);
    if (!pack || seen.has(pack.profile.id)) continue;
    seen.add(pack.profile.id);
    characters.push(pack);
  }
  if (!characters.length) return { characters: [], error: 'Geçerli karakter bulunamadı' };
  return { characters, error: null };
}

export function mergeSavedCharacters(existing = [], incoming = []) {
  const byId = new Map();
  for (const item of existing) {
    const pack = normalizePack(item);
    if (pack) byId.set(pack.profile.id, pack);
  }
  let added = 0;
  let updated = 0;
  for (const item of incoming) {
    const pack = normalizePack(item);
    if (!pack) continue;
    if (byId.has(pack.profile.id)) updated += 1;
    else added += 1;
    byId.set(pack.profile.id, pack);
  }
  const all = [...byId.values()];
  const truncated = all.length > MAX_SAVED_CHARACTERS;
  return { characters: all.slice(0, MAX_SAVED_CHARACTERS), added, updated, truncated };
}
