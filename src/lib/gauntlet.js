// Escalating Boss Ladder (Gauntlet): defeat opponents in sequence with rising difficulty.

export const GAUNTLET_STATS_KEY = 'chessracter:gauntlet-stats';

export function buildGauntletStages(allProfiles = []) {
  const profiles = Array.isArray(allProfiles) ? allProfiles : [];
  const byId = new Map(profiles.map((p) => [p.id, p]));
  const stages = [];

  const pushStage = (id, difficulty, tone, badge) => {
    const p = byId.get(id);
    if (!p || stages.some((s) => s.characterId === id)) return;
    stages.push({
      characterId: p.id,
      name: p.name,
      accent: p.accent || '#f4b860',
      difficulty,
      tone,
      badge
    });
  };

  pushStage('milo', 'easy', 'friendly', '01');
  pushStage('nova', 'easy', 'friendly', '02');
  pushStage('kael', 'medium', 'trash', '03');
  pushStage('vera', 'medium', 'trash', '04');
  pushStage('aria', 'medium', 'friendly', '05');
  pushStage('selim', 'hard', 'trash', '06');
  pushStage('orion', 'hard', 'trash', '07');

  const bundledIds = ['milo', 'nova', 'kael', 'vera', 'aria', 'selim', 'orion'];
  const customBoss = profiles.find((p) => !bundledIds.includes(p.id));
  if (customBoss) {
    pushStage(customBoss.id, 'hard', 'trash', '08');
  }

  if (!stages.length && profiles.length) {
    profiles.slice(0, 3).forEach((p, idx) => {
      const diffs = ['easy', 'medium', 'hard'];
      stages.push({
        characterId: p.id,
        name: p.name,
        accent: p.accent || '#f4b860',
        difficulty: diffs[Math.min(idx, 2)],
        tone: idx === 0 ? 'friendly' : 'trash',
        badge: String(idx + 1).padStart(2, '0')
      });
    });
  }

  return stages;
}

export function createGauntletState(stages = []) {
  return {
    active: true,
    stages: stages.slice(),
    stageIndex: 0,
    wins: 0,
    status: 'playing',
    startedAt: new Date().toISOString()
  };
}

export function currentGauntletStage(gauntlet) {
  if (!gauntlet?.active || !Array.isArray(gauntlet.stages)) return null;
  return gauntlet.stages[gauntlet.stageIndex] || null;
}

export function resolveGauntletMatch(gauntlet, outcome) {
  if (!gauntlet?.active) return gauntlet;
  if (outcome === 'win') {
    const nextWins = gauntlet.wins + 1;
    const isFinal = gauntlet.stageIndex >= gauntlet.stages.length - 1;
    return {
      ...gauntlet,
      wins: nextWins,
      status: isFinal ? 'champion' : 'stage_won'
    };
  }
  if (outcome === 'draw') {
    return { ...gauntlet, status: 'stage_draw' };
  }
  return { ...gauntlet, status: 'failed' };
}

export function nextGauntletStage(gauntlet) {
  if (!gauntlet?.active) return gauntlet;
  if (gauntlet.stageIndex + 1 >= gauntlet.stages.length) return gauntlet;
  return {
    ...gauntlet,
    stageIndex: gauntlet.stageIndex + 1,
    status: 'playing'
  };
}

export function readGauntletStats(storage = null) {
  const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
  try {
    const raw = JSON.parse(store?.getItem?.(GAUNTLET_STATS_KEY) || '{}');
    return {
      clears: Math.max(0, Number(raw?.clears) || 0),
      bestStage: Math.max(0, Number(raw?.bestStage) || 0),
      lastClearAt: raw?.lastClearAt || null
    };
  } catch {
    return { clears: 0, bestStage: 0, lastClearAt: null };
  }
}

export function recordGauntletProgress(gauntlet, storage = null) {
  const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
  const prev = readGauntletStats(store);
  const next = {
    clears: prev.clears + (gauntlet?.status === 'champion' ? 1 : 0),
    bestStage: Math.max(prev.bestStage, gauntlet?.wins || 0),
    lastClearAt: gauntlet?.status === 'champion' ? new Date().toISOString() : prev.lastClearAt
  };
  try {
    store?.setItem?.(GAUNTLET_STATS_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  return next;
}
