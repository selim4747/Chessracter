import { DEFAULT_REPO_BASE, getDefaultCharacter } from '../data/characters.js';

const CACHE_PREFIX = 'chessracter:character:';

function readCache(id) {
  try {
    const value = localStorage.getItem(`${CACHE_PREFIX}${id}`);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function writeCache(id, value) {
  try { localStorage.setItem(`${CACHE_PREFIX}${id}`, JSON.stringify(value)); } catch { /* private mode */ }
}

export async function loadCharacterPackage(id) {
  const fallback = getDefaultCharacter(id);
  const cached = readCache(id);
  const urls = {
    profile: `${DEFAULT_REPO_BASE}/${id}/profile.json`,
    dialogues: `${DEFAULT_REPO_BASE}/${id}/dialogues.json`
  };
  try {
    const [profileResponse, dialogueResponse] = await Promise.all([
      fetch(urls.profile, { cache: 'no-store' }),
      fetch(urls.dialogues, { cache: 'no-store' })
    ]);
    if (!profileResponse.ok || !dialogueResponse.ok) throw new Error(`GitHub ${profileResponse.status}/${dialogueResponse.status}`);
    const remote = { profile: await profileResponse.json(), dialogues: await dialogueResponse.json() };
    writeCache(id, remote);
    return { ...remote, source: 'github:raw', status: 'GitHub deposundan yenilendi', urls };
  } catch (error) {
    if (cached) return { ...cached, source: 'localStorage:cache', status: 'Ağ yok — önbellek kullanılıyor', urls, error: error.message };
    return { ...fallback, source: 'bundled:default', status: 'GitHub erişilemedi — yerel varsayılan kullanılıyor', urls, error: error.message };
  }
}
