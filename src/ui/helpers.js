import { getLanguage, t } from '../lib/i18n.js';

export const BOARD_THEMES = ['carbon', 'tournament', 'wood', 'midnight'];

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[char]));
}

export function pct(value) {
  return `${Math.round((value || 0) * 100)}%`;
}

export function titleCase(value = '') {
  return String(value).replaceAll('_', ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

export function localizedField(object, field, lang = getLanguage()) {
  if (!object) return '';
  if (lang === 'en') return object[`${field}En`] || object[field] || '';
  return object[field] || object[`${field}En`] || '';
}

export function pieceName(piece, lang = getLanguage()) {
  if (!piece) return '';
  const colorLabel = piece.color === 'w'
    ? (lang === 'en' ? 'White' : 'Beyaz')
    : (lang === 'en' ? 'Black' : 'Siyah');
  return `${colorLabel} ${piece.type.toUpperCase()}`;
}

export function triggerLabel(trigger, item = null, lang = getLanguage()) {
  const labels = item?.triggerLabels;
  if (labels && typeof labels === 'object') {
    const label = lang === 'en' ? labels.en || labels.tr : labels.tr || labels.en;
    if (label) return label;
  }
  const key = `trigger.${trigger}`;
  const translated = t(key);
  return translated === key ? titleCase(trigger) : translated;
}

export function evalWhitePercent(cp) {
  if (cp >= 9000) return 100;
  if (cp <= -9000) return 0;
  return Math.max(4, Math.min(96, Math.round(50 + 46 * Math.tanh(cp / 450))));
}

export function formatEvalLabel(cp, mate = null) {
  if (mate != null && mate !== 0) return `${mate > 0 ? '+' : '-'}M${Math.abs(mate)}`;
  if (cp >= 9000) return '+M';
  if (cp <= -9000) return '-M';
  return `${cp >= 0 ? '+' : ''}${(cp / 100).toFixed(2)}`;
}

export function formatCandidateScore(candidate) {
  if (candidate?.mate != null && candidate.mate !== 0) {
    return `${candidate.mate > 0 ? '+' : '-'}M${Math.abs(candidate.mate)}`;
  }
  const value = Number(candidate?.score) || 0;
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}`;
}

export function formatMs(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatGameDate(value, lang = getLanguage()) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return date.toLocaleString(lang === 'en' ? 'en-US' : 'tr-TR', { dateStyle: 'short', timeStyle: 'short' });
  } catch {
    return date.toLocaleDateString();
  }
}

export function gradeDisplay(grade) {
  if (!grade || grade === '—') return '—';
  const key = `grade.${grade}`;
  const label = t(key);
  return label === key ? grade : label;
}
