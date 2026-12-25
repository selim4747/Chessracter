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

const COACH_KEY = {
  best: 'coach.best',
  good: 'coach.good',
  inaccuracy: 'coach.inaccuracy',
  mistake: 'coach.mistake',
  blunder: 'coach.blunder'
};

export function coachLine(grade, context = {}) {
  const lastMove = context.last_move ?? context.lastMove ?? '—';
  return t(COACH_KEY[grade] || COACH_KEY.good, { last_move: lastMove, name: context.name || '' });
}
