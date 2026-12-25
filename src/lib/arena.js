// Pure helpers for the Bot vs Bot Arena (two character DNA packs dueling live).

export const ARENA_SPEEDS = [
  { id: 'fast', ms: 400, label: '0.4s' },
  { id: 'normal', ms: 900, label: '0.9s' },
  { id: 'slow', ms: 1600, label: '1.6s' }
];

export function createArenaState({ whiteId = 'vera', blackId = 'selim', speedMs = 900 } = {}) {
  return {
    open: false,
    running: false,
    thinking: false,
    whiteId,
    blackId,
    speedMs,
    timer: null,
    whitePack: null,
    blackPack: null,
    managers: { w: null, b: null },
    moods: { w: 'focused', b: 'focused' }
  };
}

export function scaleProfileForDifficulty(profile = {}, difficulty = 'medium') {
  const stats = { ...(profile?.stats || {}) };
  if (difficulty === 'easy') {
    stats.blunderRate = Math.min(0.45, (stats.blunderRate || 0.03) * 2.2);
    stats.tacticalSharpness = Math.max(0.2, (stats.tacticalSharpness || 0.5) * 0.7);
  } else if (difficulty === 'hard') {
    stats.blunderRate = Math.max(0.005, (stats.blunderRate || 0.03) * 0.4);
    stats.tacticalSharpness = Math.min(0.99, (stats.tacticalSharpness || 0.5) * 1.25);
  }
  return { ...profile, stats };
}

export function pickArenaDefaultOpponents(availableIds = []) {
  const ids = Array.isArray(availableIds) ? availableIds.filter(Boolean) : [];
  const whiteId = ids.includes('vera') ? 'vera' : (ids[0] || 'vera');
  const blackId = ids.includes('selim') && whiteId !== 'selim'
    ? 'selim'
    : (ids.find((id) => id !== whiteId) || whiteId);
  return { whiteId, blackId };
}

export function arenaSpeedMs(value) {
  const n = Number(value);
  return ARENA_SPEEDS.some((s) => s.ms === n) ? n : 900;
}
