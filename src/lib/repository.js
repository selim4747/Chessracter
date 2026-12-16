import { getDefaultCharacter } from '../data/characters.js';

// Characters ship with the app. No network mirror is needed.
export async function loadCharacterPackage(id) {
  const pack = getDefaultCharacter(id);
  return { ...pack, source: pack.profile?.source || 'bundled:local', status: 'local' };
}
