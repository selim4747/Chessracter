// 8-Player Single-Elimination Tournament Engine (Chessracter Cup: You + 7 Bots).

export const CUP_STATS_KEY = 'chessracter:cup-stats';
export const HUMAN_PLAYER_ID = '__human__';

const PREFERRED_BOT_ORDER = ['milo', 'nova', 'kael', 'vera', 'aria', 'selim', 'orion'];

export function computeBotStrength(profile = {}) {
  const s = profile?.stats || {};
  const sharpness = Number(s.tacticalSharpness ?? 0.65);
  const blunder = Number(s.blunderRate ?? 0.08);
  const agg = Number(s.aggressiveness ?? 0.55);
  return Math.max(0.15, Math.min(0.99, sharpness * 0.68 + (1 - blunder) * 0.25 + agg * 0.07));
}

// Builds an 8-participant bracket (User at Seed #1 + 7 bots seeded by escalating challenge).
export function buildCupParticipants(allProfiles = [], { playerName = 'Selim' } = {}) {
  const list = Array.isArray(allProfiles) ? allProfiles : [];
  const byId = new Map(list.map((p) => [p.id, p]));
  const chosenBots = [];

  for (const id of PREFERRED_BOT_ORDER) {
    if (byId.has(id) && chosenBots.length < 7) {
      chosenBots.push(byId.get(id));
    }
  }
  for (const p of list) {
    if (chosenBots.length >= 7) break;
    if (!chosenBots.some((b) => b.id === p.id)) chosenBots.push(p);
  }

  // Fallback clone if fewer than 7 profiles were passed
  while (chosenBots.length < 7 && list.length) {
    const src = list[chosenBots.length % list.length];
    chosenBots.push({ ...src, id: `${src.id}-clone-${chosenBots.length}`, name: `${src.name} #${chosenBots.length + 1}` });
  }

  const participants = [
    {
      id: HUMAN_PLAYER_ID,
      name: String(playerName || 'Selim').trim() || 'Selim',
      isHuman: true,
      accent: '#f4b860',
      strength: 0.78
    },
    ...chosenBots.slice(0, 7).map((p) => ({
      id: p.id,
      name: p.name,
      isHuman: false,
      accent: p.accent || '#8bbcc8',
      strength: computeBotStrength(p)
    }))
  ];

  return participants;
}

export function createTournamentState(participants = []) {
  const p = participants.slice(0, 8);
  const byId = Object.fromEntries(p.map((entry) => [entry.id, entry]));

  // Classic 8-seed bracket: User (#1) starts against Milo (#2), Orion (#8) sits on the far side for a dramatic Final!
  // QF0: p[0] (Human) vs p[1] (Milo)
  // QF1: p[2] (Nova)  vs p[3] (Kael)
  // QF2: p[4] (Vera)  vs p[5] (Aria)
  // QF3: p[6] (Selim125) vs p[7] (Orion 0x9)
  const qf = [
    { id: 'qf-0', round: 0, slot: 0, aId: p[0]?.id || null, bId: p[1]?.id || null, winnerId: null, score: '' },
    { id: 'qf-1', round: 0, slot: 1, aId: p[2]?.id || null, bId: p[3]?.id || null, winnerId: null, score: '' },
    { id: 'qf-2', round: 0, slot: 2, aId: p[4]?.id || null, bId: p[5]?.id || null, winnerId: null, score: '' },
    { id: 'qf-3', round: 0, slot: 3, aId: p[6]?.id || null, bId: p[7]?.id || null, winnerId: null, score: '' }
  ];
  const sf = [
    { id: 'sf-0', round: 1, slot: 0, aId: null, bId: null, winnerId: null, score: '' },
    { id: 'sf-1', round: 1, slot: 1, aId: null, bId: null, winnerId: null, score: '' }
  ];
  const final = [
    { id: 'f-0', round: 2, slot: 0, aId: null, bId: null, winnerId: null, score: '' }
  ];

  return {
    active: true,
    participants: p,
    byId,
    rounds: [qf, sf, final],
    roundIndex: 0, // 0=QF, 1=SF, 2=Final
    activeMatchId: 'qf-0',
    playerSide: 'w',
    status: 'playing_user', // 'playing_user' | 'draw_rematch' | 'round_ready' | 'eliminated' | 'champion'
    championId: null,
    startedAt: new Date().toISOString()
  };
}

export function findTournamentMatch(cup, matchId) {
  if (!cup?.rounds) return null;
  for (const round of cup.rounds) {
    const found = round.find((m) => m.id === matchId);
    if (found) return found;
  }
  return null;
}

export function getUserMatchInCurrentRound(cup) {
  if (!cup?.rounds) return null;
  const round = cup.rounds[cup.roundIndex] || [];
  return round.find((m) => m.aId === HUMAN_PLAYER_ID || m.bId === HUMAN_PLAYER_ID) || null;
}

export function getOpponentForMatch(cup, match) {
  if (!cup || !match) return null;
  const oppId = match.aId === HUMAN_PLAYER_ID ? match.bId : match.aId;
  return oppId ? cup.byId[oppId] || null : null;
}

export function simulateBotMatch(pA, pB, { random = Math.random } = {}) {
  const strA = Number(pA?.strength ?? 0.65);
  const strB = Number(pB?.strength ?? 0.65);
  const diff = (strA - strB) * 3.2;
  const probA = 1 / (1 + Math.exp(-diff));
  const winner = random() < probA ? pA : pB;
  const score = winner.id === pA.id ? '1-0' : '0-1';
  return { winnerId: winner.id, score };
}

function advanceWinnerToNextRound(cup, match) {
  if (!match?.winnerId) return;
  if (match.round >= 2) {
    cup.championId = match.winnerId;
    return;
  }
  const nextRound = cup.rounds[match.round + 1];
  const target = nextRound?.[Math.floor(match.slot / 2)];
  if (!target) return;
  if (match.slot % 2 === 0) target.aId = match.winnerId;
  else target.bId = match.winnerId;
}

export function recordTournamentMatchResult(cup, matchId, winnerId, score = '1-0') {
  const match = findTournamentMatch(cup, matchId);
  if (!match || match.winnerId) return cup;
  match.winnerId = winnerId;
  match.score = score;
  advanceWinnerToNextRound(cup, match);

  // Check if all matches in current round are complete
  const curRound = cup.rounds[cup.roundIndex] || [];
  if (curRound.every((m) => Boolean(m.winnerId))) {
    if (cup.roundIndex < 2) {
      cup.roundIndex += 1;
    }
  }

  // Update overall Cup status
  if (cup.championId) {
    cup.status = cup.championId === HUMAN_PLAYER_ID ? 'champion' : 'eliminated';
    cup.activeMatchId = null;
  } else if ((match.aId === HUMAN_PLAYER_ID || match.bId === HUMAN_PLAYER_ID) && winnerId !== HUMAN_PLAYER_ID) {
    cup.status = 'eliminated';
    cup.activeMatchId = null;
  } else {
    const nextUserMatch = getUserMatchInCurrentRound(cup);
    if (nextUserMatch && !nextUserMatch.winnerId && nextUserMatch.aId && nextUserMatch.bId) {
      cup.activeMatchId = nextUserMatch.id;
      cup.status = 'round_ready';
    } else {
      cup.status = 'round_ready';
    }
  }
  return cup;
}

export function simulateRemainingRoundMatches(cup, { random = Math.random } = {}) {
  if (!cup?.active || cup.championId) return [];
  const curRound = cup.rounds[cup.roundIndex] || [];
  const simulated = [];
  for (const match of curRound) {
    if (match.winnerId) continue;
    if (match.aId === HUMAN_PLAYER_ID || match.bId === HUMAN_PLAYER_ID) continue;
    if (!match.aId || !match.bId) continue;
    const pA = cup.byId[match.aId];
    const pB = cup.byId[match.bId];
    const res = simulateBotMatch(pA, pB, { random });
    recordTournamentMatchResult(cup, match.id, res.winnerId, res.score);
    simulated.push({ matchId: match.id, ...res });
  }
  return simulated;
}

export function readCupStats(storage = null) {
  const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
  try {
    const raw = JSON.parse(store?.getItem?.(CUP_STATS_KEY) || '{}');
    return {
      titles: Math.max(0, Number(raw?.titles) || 0),
      finals: Math.max(0, Number(raw?.finals) || 0),
      lastTitleAt: raw?.lastTitleAt || null
    };
  } catch {
    return { titles: 0, finals: 0, lastTitleAt: null };
  }
}

export function recordCupOutcome(cup, storage = null) {
  const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
  const prev = readCupStats(store);
  const wonCup = cup?.championId === HUMAN_PLAYER_ID;
  const reachedFinal = Boolean(cup?.rounds?.[2]?.[0] && (cup.rounds[2][0].aId === HUMAN_PLAYER_ID || cup.rounds[2][0].bId === HUMAN_PLAYER_ID));
  const next = {
    titles: prev.titles + (wonCup ? 1 : 0),
    finals: prev.finals + (reachedFinal ? 1 : 0),
    lastTitleAt: wonCup ? new Date().toISOString() : prev.lastTitleAt
  };
  try {
    store?.setItem?.(CUP_STATS_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  return next;
}
