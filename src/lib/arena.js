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
    mode: 'duel',
    league: null,
    leagueTimer: null,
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

// 4-Bot Mini League (Round-Robin) helpers
export function pickLeagueRoster(allProfiles = [], maxPlayers = 4) {
  const ids = (Array.isArray(allProfiles) ? allProfiles : []).map((p) => p?.id).filter(Boolean);
  const unique = [...new Set(ids)];
  const preferred = ['vera', 'milo', 'selim'].filter((id) => unique.includes(id));
  for (const id of unique) {
    if (preferred.length >= maxPlayers) break;
    if (!preferred.includes(id)) preferred.push(id);
  }
  return preferred.slice(0, maxPlayers);
}

export function createLeagueFixtures(fighterIds = []) {
  const unique = [...new Set((Array.isArray(fighterIds) ? fighterIds : []).filter(Boolean))];
  if (unique.length < 2) return [];
  const fixtures = [];
  let flip = false;
  for (let i = 0; i < unique.length; i += 1) {
    for (let j = i + 1; j < unique.length; j += 1) {
      const whiteId = flip ? unique[j] : unique[i];
      const blackId = flip ? unique[i] : unique[j];
      fixtures.push({
        index: fixtures.length,
        whiteId,
        blackId,
        result: null
      });
      flip = !flip;
    }
  }
  return fixtures;
}

export function createLeagueState(fighterIds = []) {
  const roster = [...new Set((Array.isArray(fighterIds) ? fighterIds : []).filter(Boolean))].slice(0, 4);
  return {
    roster,
    fixtures: createLeagueFixtures(roster),
    currentIndex: 0,
    finished: false
  };
}

export function recordLeagueMatchResult(league, result) {
  if (!league || !Array.isArray(league.fixtures)) return league;
  const fixture = league.fixtures[league.currentIndex];
  if (!fixture || fixture.result) return league;
  fixture.result = result;
  const nextIndex = league.fixtures.findIndex((f) => !f.result);
  if (nextIndex === -1) {
    league.finished = true;
  } else {
    league.currentIndex = nextIndex;
  }
  return league;
}

export function computeLeagueStandings(league, nameById = {}) {
  if (!league?.roster?.length) return [];
  const rows = new Map();
  for (const id of league.roster) {
    rows.set(id, { id, name: nameById[id] || id, played: 0, wins: 0, draws: 0, losses: 0, points: 0 });
  }
  for (const f of league.fixtures || []) {
    if (!f.result) continue;
    const w = rows.get(f.whiteId);
    const b = rows.get(f.blackId);
    if (!w || !b) continue;
    w.played += 1;
    b.played += 1;
    if (f.result === '1-0') {
      w.wins += 1; w.points += 1;
      b.losses += 1;
    } else if (f.result === '0-1') {
      b.wins += 1; b.points += 1;
      w.losses += 1;
    } else {
      w.draws += 1; w.points += 0.5;
      b.draws += 1; b.points += 0.5;
    }
  }
  return [...rows.values()].sort((a, b) => (
    (b.points - a.points) ||
    (b.wins - a.wins) ||
    (a.losses - b.losses) ||
    a.name.localeCompare(b.name)
  ));
}
