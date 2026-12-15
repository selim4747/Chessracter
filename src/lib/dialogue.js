const MOOD_LABELS = {
  confident: 'kendinden emin', cocky: 'atarli', panicked: 'panik', sarcastic: 'alaycı', focused: 'odaklı', tilted: 'gerilmiş'
};

function matchesConditions(item, context) {
  const conditions = item.conditions || {};
  const currentMove = context.move_number ?? context.moveNumber ?? 0;
  if (conditions.opening?.length && !conditions.opening.includes(context.opening)) return false;
  if (conditions.minEvalDiff != null && context.evalDiff < conditions.minEvalDiff) return false;
  if (conditions.maxEvalDiff != null && context.evalDiff > conditions.maxEvalDiff) return false;
  if (conditions.minMoveNumber != null && currentMove < conditions.minMoveNumber) return false;
  if (conditions.sequenceStep != null && Number(context.sequenceStep) !== Number(conditions.sequenceStep)) return false;
  if (conditions.lastMoveSan && context.last_move !== conditions.lastMoveSan) return false;
  if (conditions.plannedMoves?.length) {
    const played = context.moveHistorySan || [];
    const step = Number(conditions.sequenceStep || played.length);
    const expected = conditions.plannedMoves.slice(0, step);
    if (played.length < step || expected.some((san, index) => played[index] !== san)) return false;
  }
  return true;
}

export function fillPlaceholders(text, context) {
  return text.replace(/\{(\w+)\}/g, (_, key) => context[key] ?? '—');
}

export function createDialogueManager(dialogues = []) {
  const used = new Map();
  const recent = [];
  let lastSpokenMove = -99;

  return {
    choose(trigger, context) {
      const currentMove = context.move_number ?? context.moveNumber ?? 0;
      const eligible = dialogues
        .filter((item) => item.trigger === trigger && matchesConditions(item, context))
        .filter((item) => currentMove - (used.get(item.id) ?? -99) >= (item.cooldownMoves || 0))
        .filter((item) => (item.cooldownMoves || 0) > 0 || !recent.slice(-3).includes(item.id))
        .sort((a, b) => (b.priority || 0) - (a.priority || 0));
      if (!eligible.length) return null;
      const item = eligible[0];
      used.set(item.id, currentMove);
      recent.push(item.id);
      if (recent.length > 12) recent.shift();
      lastSpokenMove = currentMove;
      return {
        ...item,
        rendered: fillPlaceholders(item.text, context),
        moodLabel: MOOD_LABELS[item.mood] || item.mood,
        moveNumber: currentMove,
        trigger
      };
    },
    canSpeak(moveNumber, critical = false) {
      return critical || moveNumber - lastSpokenMove >= 2;
    },
    reset() { used.clear(); recent.length = 0; lastSpokenMove = -99; }
  };
}

export function moodClass(mood) {
  return `mood-${mood || 'focused'}`;
}
