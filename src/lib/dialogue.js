import { LANGUAGES, getLanguage, t, translateIn } from './i18n.js';

const MOOD_LABELS = {
  confident: { tr: 'kendinden emin', en: 'confident' },
  cocky: { tr: 'atarlı', en: 'cocky' },
  panicked: { tr: 'panik', en: 'panicked' },
  sarcastic: { tr: 'alaycı', en: 'sarcastic' },
  focused: { tr: 'odaklı', en: 'focused' },
  tilted: { tr: 'gerilmiş', en: 'tilted' }
};

export const PERSONALITIES = ['playful', 'aggressive', 'calm', 'witty', 'confident', 'dramatic'];

const MOOD_TO_PERSONALITY = {
  focused: 'calm',
  confident: 'confident',
  cocky: 'witty',
  sarcastic: 'witty',
  panicked: 'dramatic',
  tilted: 'aggressive'
};

const PLAYFUL_TRIGGERS = ['planned_sequence', 'move_sequence', 'special_move'];

export const TRIGGERS = [
  'game_start', 'opening_recognized', 'playing_own_prep', 'bot_first_move',
  'first_capture', 'tactical_hit', 'queen_captured', 'check_given', 'in_check',
  'castle', 'promotion', 'en_passant', 'blunder_self', 'blunder_opponent',
  'material_ahead', 'material_behind', 'critical_position', 'endgame_entered',
  'idle_banter', 'opponent_fast_move', 'opponent_slow_move',
  'game_win', 'game_loss', 'draw', 'game_draw',
  'special_move', 'move_sequence', 'planned_sequence'
];

export const TONES = ['friendly', 'trash'];

export function dialogueTone(item = {}) {
  if (TONES.includes(item.tone)) return item.tone;
  return ['cocky', 'sarcastic', 'tilted'].includes(item.mood) ? 'trash' : 'friendly';
}

export function derivePersonality(item = {}) {
  if (item.personality && PERSONALITIES.includes(item.personality)) return item.personality;
  if (PLAYFUL_TRIGGERS.includes(item.trigger)) return 'playful';
  return MOOD_TO_PERSONALITY[item.mood] || 'calm';
}

export function personalityLabel(id, lang = getLanguage()) {
  return t(`trait.${PERSONALITIES.includes(id) ? id : 'calm'}`);
}

export function moodLabel(mood, lang = getLanguage()) {
  return MOOD_LABELS[mood]?.[lang] || mood || '';
}

export function dialogueText(item, lang = getLanguage()) {
  if (!item) return '';
  const pick = (value) => (value && typeof value === 'object' ? value[lang] || value.tr || value.en : value);
  if (lang === 'en') return pick(item.textEn) || pick(item.text) || '';
  return pick(item.text) || pick(item.textEn) || '';
}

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
  return String(text || '').replace(/\{(\w+)\}/g, (_, key) => context[key] ?? '—');
}

export function createDialogueManager(dialogues = [], { random = Math.random } = {}) {
  const used = new Map();
  const useCount = new Map();
  const recent = [];
  let lastSpokenMove = -99;

  return {
    choose(trigger, context = {}) {
      const lang = context.lang || getLanguage();
      const currentMove = context.move_number ?? context.moveNumber ?? 0;
      const eligible = dialogues
        .filter((item) => item.trigger === trigger && matchesConditions(item, context))
        .filter((item) => currentMove - (used.get(item.id) ?? -99) >= (item.cooldownMoves || 0))
        .filter((item) => (item.cooldownMoves || 0) > 0 || !recent.slice(-3).includes(item.id));
      if (!eligible.length) return null;

      let pool = eligible;
      if (TONES.includes(context.tone)) {
        const toned = eligible.filter((item) => dialogueTone(item) === context.tone);
        if (toned.length) pool = toned;
      }

      const gameMood = context.mood;
      const scored = pool.map((item) => ({
        item,
        moodMatch: item.mood === gameMood ? 1 : 0,
        priority: item.priority || 0,
        times: useCount.get(item.id) || 0
      })).sort((a, b) => (
        (b.moodMatch - a.moodMatch) ||
        (b.priority - a.priority) ||
        (a.times - b.times)
      ));

      const top = scored[0];
      const tied = scored.filter((entry) => (
        entry.moodMatch === top.moodMatch &&
        entry.priority === top.priority &&
        entry.times === top.times
      ));
      const pickIndex = tied.length > 1 ? Math.min(tied.length - 1, Math.floor(random() * tied.length)) : 0;
      const item = tied[pickIndex].item;

      used.set(item.id, currentMove);
      useCount.set(item.id, (useCount.get(item.id) || 0) + 1);
      recent.push(item.id);
      if (recent.length > 12) recent.shift();
      lastSpokenMove = currentMove;
      return {
        ...item,
        personality: derivePersonality(item),
        rendered: fillPlaceholders(dialogueText(item, lang), context),
        moodLabel: moodLabel(item.mood, lang),
        moveNumber: currentMove,
        trigger
      };
    },
    canSpeak(moveNumber, critical = false) {
      return critical || moveNumber - lastSpokenMove >= 2;
    },
    reset() {
      used.clear();
      useCount.clear();
      recent.length = 0;
      lastSpokenMove = -99;
    }
  };
}

export function moodClass(mood) {
  return `mood-${mood || 'focused'}`;
}

export function normalizeTriggerText(value = '') {
  return String(value).trim().toLowerCase()
    .replace(/ı/g, 'i').replace(/İ/g, 'i').replace(/ş/g, 's').replace(/Ş/g, 's').replace(/ğ/g, 'g').replace(/Ğ/g, 'g')
    .replace(/ü/g, 'u').replace(/Ü/g, 'u').replace(/ö/g, 'o').replace(/Ö/g, 'o').replace(/ç/g, 'c').replace(/Ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}

export function humanizeTrigger(key = '') {
  return String(key).replaceAll('_', ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

export function resolveTrigger(input) {
  const raw = String(input ?? '').trim();
  if (!raw) return { trigger: 'custom_event', custom: false };
  const folded = normalizeTriggerText(raw);
  if (TRIGGERS.includes(raw)) return { trigger: raw, custom: false };
  if (TRIGGERS.includes(folded)) return { trigger: folded, custom: false };
  for (const code of LANGUAGES) {
    for (const id of TRIGGERS) {
      const label = translateIn(code, `trigger.${id}`);
      if (label !== `trigger.${id}` && normalizeTriggerText(label) === folded) return { trigger: id, custom: false };
    }
  }
  return { trigger: folded || 'custom_event', custom: true, raw };
}

const SAFE_TRIGGER_KEY = /^[a-z0-9_]+$/;

export function normalizeDialogueTrigger(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return item;
  const raw = String(item.trigger ?? '').trim();
  if (!raw) return item;
  const resolved = resolveTrigger(raw);
  if (!resolved.custom) return item.trigger === resolved.trigger ? item : { ...item, trigger: resolved.trigger };
  if (item.triggerLabels?.tr && item.triggerLabels?.en) return item;
  if (SAFE_TRIGGER_KEY.test(raw)) return item;
  const trigger = normalizeTriggerText(raw) || 'custom_event';
  return { ...item, trigger, triggerLabels: { tr: raw, en: humanizeTrigger(trigger) } };
}
