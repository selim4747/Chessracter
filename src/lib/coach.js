import { t } from './i18n.js';

export function gradeMove(evalBefore = 0, evalAfter = 0) {
  const delta = Math.round((Number(evalAfter) || 0) - (Number(evalBefore) || 0));
  let grade = 'good';
  if (delta >= 120) grade = 'best';
  else if (delta >= -35) grade = 'good';
  else if (delta >= -110) grade = 'inaccuracy';
  else if (delta >= -260) grade = 'mistake';
  else grade = 'blunder';
  return { grade, delta };
}

// Converts centipawn advantage (from the mover's perspective) into a 0..100 win probability.
export function winChance(cp = 0) {
  const clamped = Math.max(-1500, Math.min(1500, Number(cp) || 0));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * clamped)) - 1);
}

// Standard exponential accuracy curve from win-probability drop (0..100).
export function moveAccuracy(winBefore = 50, winAfter = 50) {
  const drop = Math.max(0, Number(winBefore) - Number(winAfter));
  const raw = 103.1668 * Math.exp(-0.04354 * drop) - 3.1669;
  return Math.max(0, Math.min(100, raw));
}

// Grades a played move using true engine (Stockfish) centipawn evaluations (both in White's POV).
export function gradeStockfishMove({
  evalBeforeWhite = 0,
  evalAfterWhite = 0,
  playedSan = '',
  bestSan = '',
  color = 'w'
} = {}) {
  const sign = color === 'w' ? 1 : -1;
  const beforePov = (Number(evalBeforeWhite) || 0) * sign;
  const afterPov = (Number(evalAfterWhite) || 0) * sign;
  const delta = Math.round(afterPov - beforePov);
  const cpLoss = Math.max(0, Math.round(beforePov - afterPov));
  const wb = winChance(beforePov);
  const wa = winChance(afterPov);
  const winLoss = Math.max(0, wb - wa);

  const matchedBest = Boolean(bestSan && playedSan && bestSan === playedSan);
  let grade = 'good';
  let accuracy = moveAccuracy(wb, wa);

  if (matchedBest) {
    grade = 'best';
    accuracy = 100;
  } else if (cpLoss <= 20 || winLoss <= 2) {
    grade = 'best';
    accuracy = Math.max(96, accuracy);
  } else if (cpLoss <= 55 && winLoss <= 6) {
    grade = 'good';
  } else if (cpLoss <= 125 && winLoss <= 13) {
    grade = 'inaccuracy';
  } else if (cpLoss <= 250 && winLoss <= 24) {
    grade = 'mistake';
  } else {
    grade = 'blunder';
  }

  return {
    grade,
    delta,
    cpLoss,
    accuracy: Math.round(accuracy),
    isBest: grade === 'best'
  };
}

export function summarizeGameReview(rows = []) {
  const emptyCounts = () => ({ best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 });
  const counts = { w: emptyCounts(), b: emptyCounts() };
  const sums = { w: 0, b: 0 };
  const totals = { w: 0, b: 0 };

  for (const row of Array.isArray(rows) ? rows : []) {
    const side = row?.color === 'b' ? 'b' : 'w';
    if (typeof row?.accuracy === 'number' && Number.isFinite(row.accuracy)) {
      sums[side] += row.accuracy;
      totals[side] += 1;
    }
    if (row?.grade && counts[side][row.grade] != null) {
      counts[side][row.grade] += 1;
    }
  }

  return {
    whiteAccuracy: totals.w ? Math.round(sums.w / totals.w) : null,
    blackAccuracy: totals.b ? Math.round(sums.b / totals.b) : null,
    counts
  };
}

const COACH_KEY = {
  best: 'coach.best',
  good: 'coach.good',
  inaccuracy: 'coach.inaccuracy',
  mistake: 'coach.mistake',
  blunder: 'coach.blunder'
};

export function coachLine(grade, context = {}) {
  const lastMove = context.last_move ?? context.lastMove ?? '—';
  const base = t(COACH_KEY[grade] || COACH_KEY.good, { last_move: lastMove, name: context.name || '' });
  const best = context.bestMove && context.bestMove !== '—' && context.bestMove !== lastMove ? context.bestMove : '';
  if (best && ['inaccuracy', 'mistake', 'blunder'].includes(grade)) {
    return `${base} (${t('analysis.best')}: ${best})`;
  }
  return base;
}
