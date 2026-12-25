import { avatarSvg } from '../lib/avatar.js';
import { moodClass, moodLabel } from '../lib/dialogue.js';
import { t } from '../lib/i18n.js';
import { escapeHtml, formatCandidateScore, localizedField, triggerLabel } from './helpers.js';

export function renderChat(state) {
  const inArena = Boolean(state.arena?.open);
  const visibleEntries = state.chat.filter((entry) => state.chatEnabled || entry.coach);
  const emptyText = inArena
    ? t('arena.ready')
    : (state.chatEnabled ? t('chat.empty') : state.coachMode ? t('coach.empty') : t('chat.offEmpty'));
  const entries = visibleEntries.length
    ? visibleEntries
    : [{ rendered: emptyText, mood: state.gameMood, trigger: '', moveNumber: 0, placeholder: true }];
  const wName = state.arena?.whitePack?.profile?.name || t('arena.white');
  const bName = state.arena?.blackPack?.profile?.name || t('arena.black');
  const headingTitle = inArena ? `${wName} vs ${bName}` : state.profile.name;
  const subtitleHtml = inArena
    ? `<div class="chat-subtitle arena-subtitle"><span class="avatar-mark">${avatarSvg(state.arena.whitePack?.profile || state.profile, { size: 22, mood: state.arena.moods?.w || 'focused' })}</span><span>♔ ${escapeHtml(wName)}</span><span class="arena-vs">vs</span><span class="avatar-mark">${avatarSvg(state.arena.blackPack?.profile || state.profile, { size: 22, mood: state.arena.moods?.b || 'focused' })}</span><span>♚ ${escapeHtml(bName)}</span></div>`
    : `<div class="chat-subtitle"><span class="avatar-mark">${avatarSvg(state.profile, { size: 23 })}</span><span>${escapeHtml(localizedField(state.profile, 'title'))}</span><span class="mood-chip ${moodClass(state.gameMood)}">${escapeHtml(moodLabel(state.gameMood))}</span></div>`;

  return `<section class="chat-panel"><div class="chat-heading"><div><span class="eyebrow">${inArena ? t('arena.eyebrow') : t('chat.eyebrow')}</span><h2>${escapeHtml(headingTitle)}</h2></div><span class="chat-online ${state.chatEnabled ? '' : 'muted'}"><i></i> ${state.chatEnabled ? t('chat.online') : t('chat.muted')}</span></div>${subtitleHtml}<div class="chat-controls"><button type="button" class="chat-toggle ${state.chatEnabled ? 'on' : ''}" data-action="toggle-chat" aria-pressed="${state.chatEnabled}">${state.chatEnabled ? t('chat.toggleOn') : t('chat.toggleOff')}</button><div class="tone-switch" role="group" aria-label="${t('tone.label')}"><button type="button" class="${state.tone === 'friendly' ? 'active' : ''}" data-tone="friendly">${t('tone.friendly')}</button><button type="button" class="${state.tone === 'trash' ? 'active' : ''}" data-tone="trash">${t('tone.trash')}</button></div>${!inArena ? `<button type="button" class="chat-toggle ${state.coachMode ? 'on' : ''}" data-action="toggle-coach" aria-pressed="${state.coachMode}">${state.coachMode ? t('coach.on') : t('coach.off')}</button>` : ''}<button type="button" class="chat-toggle ${state.ttsEnabled ? 'on' : ''}" data-action="toggle-tts" aria-pressed="${state.ttsEnabled}">🗣 ${state.ttsEnabled ? t('tts.on') : t('tts.off')}</button></div><div class="chat-feed">${entries.map((entry) => {
    const speakerTag = !entry.placeholder && entry.speakerName
      ? `<span class="speaker-pill" style="--speaker-accent:${escapeHtml(entry.speakerAccent || '#8bbcc8')}">${escapeHtml(entry.speakerName)}</span>`
      : '';
    return `<article class="chat-entry ${moodClass(entry.mood)} ${entry.coach ? 'coach-entry' : ''} ${entry.speakerName ? 'arena-entry' : ''}" ${entry.speakerAccent ? `style="border-left-color:${escapeHtml(entry.speakerAccent)}"` : ''}><div class="entry-top"><span class="event-tag">${speakerTag}${entry.placeholder ? '' : escapeHtml(entry.coach ? t('coach.tag') : triggerLabel(entry.trigger || 'event', entry))}</span><span class="entry-time">${entry.placeholder ? '' : entry.moveNumber ? t('chat.ply', { n: entry.moveNumber }) : t('chat.now')}</span></div><p>${escapeHtml(entry.rendered)}</p></article>`;
  }).join('')}</div><div class="chat-footer"><span class="voice-dot"></span><span>${inArena ? t('arena.chatFooter') : t('chat.footer')}</span></div></section>`;
}

export function renderCandidatesCard(analysis) {
  const candidates = analysis?.candidates || [];
  return `<section class="analysis-card"><div class="card-heading compact"><div><span class="eyebrow">${t('candidates.eyebrow')}</span><h2>${t('candidates.title')}</h2></div><span class="mono tiny">MULTIPV ${candidates.length}</span></div>${candidates.length ? `<div class="candidate-list">${candidates.slice(0, 4).map((candidate, index) => `<div class="candidate-row"><span class="candidate-rank">0${index + 1}</span><b>${escapeHtml(candidate.san)}</b><span class="candidate-score">${escapeHtml(formatCandidateScore(candidate))}</span><span class="candidate-source">${escapeHtml(candidate.source)}</span></div>`).join('')}</div>` : `<div class="move-empty">${t('candidates.empty')}</div>`}</section>`;
}
