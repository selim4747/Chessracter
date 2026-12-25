import { avatarSvg } from '../lib/avatar.js';
import { moodClass, moodLabel } from '../lib/dialogue.js';
import { t } from '../lib/i18n.js';
import { escapeHtml, formatCandidateScore, localizedField, triggerLabel } from './helpers.js';

export function renderChat(state) {
  const visibleEntries = state.chat.filter((entry) => state.chatEnabled || entry.coach);
  const emptyText = state.chatEnabled ? t('chat.empty') : state.coachMode ? t('coach.empty') : t('chat.offEmpty');
  const entries = visibleEntries.length
    ? visibleEntries
    : [{ rendered: emptyText, mood: state.gameMood, trigger: '', moveNumber: 0, placeholder: true }];
  return `<section class="chat-panel"><div class="chat-heading"><div><span class="eyebrow">${t('chat.eyebrow')}</span><h2>${escapeHtml(state.profile.name)}</h2></div><span class="chat-online ${state.chatEnabled ? '' : 'muted'}"><i></i> ${state.chatEnabled ? t('chat.online') : t('chat.muted')}</span></div><div class="chat-subtitle"><span class="avatar-mark">${avatarSvg(state.profile, { size: 23 })}</span><span>${escapeHtml(localizedField(state.profile, 'title'))}</span><span class="mood-chip ${moodClass(state.gameMood)}">${escapeHtml(moodLabel(state.gameMood))}</span></div><div class="chat-controls"><button type="button" class="chat-toggle ${state.chatEnabled ? 'on' : ''}" data-action="toggle-chat" aria-pressed="${state.chatEnabled}">${state.chatEnabled ? t('chat.toggleOn') : t('chat.toggleOff')}</button><div class="tone-switch" role="group" aria-label="${t('tone.label')}"><button type="button" class="${state.tone === 'friendly' ? 'active' : ''}" data-tone="friendly">${t('tone.friendly')}</button><button type="button" class="${state.tone === 'trash' ? 'active' : ''}" data-tone="trash">${t('tone.trash')}</button></div><button type="button" class="chat-toggle ${state.coachMode ? 'on' : ''}" data-action="toggle-coach" aria-pressed="${state.coachMode}">${state.coachMode ? t('coach.on') : t('coach.off')}</button><button type="button" class="chat-toggle ${state.ttsEnabled ? 'on' : ''}" data-action="toggle-tts" aria-pressed="${state.ttsEnabled}">🗣 ${state.ttsEnabled ? t('tts.on') : t('tts.off')}</button></div><div class="chat-feed">${entries.map((entry) => `<article class="chat-entry ${moodClass(entry.mood)} ${entry.coach ? 'coach-entry' : ''}"><div class="entry-top"><span class="event-tag">${entry.placeholder ? '' : escapeHtml(entry.coach ? t('coach.tag') : triggerLabel(entry.trigger || 'event', entry))}</span><span class="entry-time">${entry.placeholder ? '' : entry.moveNumber ? t('chat.ply', { n: entry.moveNumber }) : t('chat.now')}</span></div><p>${escapeHtml(entry.rendered)}</p></article>`).join('')}</div><div class="chat-footer"><span class="voice-dot"></span><span>${t('chat.footer')}</span></div></section>`;
}

export function renderCandidatesCard(analysis) {
  const candidates = analysis?.candidates || [];
  return `<section class="analysis-card"><div class="card-heading compact"><div><span class="eyebrow">${t('candidates.eyebrow')}</span><h2>${t('candidates.title')}</h2></div><span class="mono tiny">MULTIPV ${candidates.length}</span></div>${candidates.length ? `<div class="candidate-list">${candidates.slice(0, 4).map((candidate, index) => `<div class="candidate-row"><span class="candidate-rank">0${index + 1}</span><b>${escapeHtml(candidate.san)}</b><span class="candidate-score">${escapeHtml(formatCandidateScore(candidate))}</span><span class="candidate-source">${escapeHtml(candidate.source)}</span></div>`).join('')}</div>` : `<div class="move-empty">${t('candidates.empty')}</div>`}</section>`;
}
