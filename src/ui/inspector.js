import { Chess } from 'chess.js';
import { playstyleLabel, staticEvalWhite } from '../lib/bot.js';
import { gradeMove } from '../lib/coach.js';
import { PERSONALITIES, TRIGGERS, derivePersonality, dialogueText, moodClass, moodLabel, personalityLabel } from '../lib/dialogue.js';
import { analyzePosition } from '../lib/engine.js';
import { getLanguage, t } from '../lib/i18n.js';
import { avatarSvg } from '../lib/avatar.js';
import { lookupOpening } from '../lib/openings.js';
import { ACCENT_SWATCHES } from '../lib/training.js';
import { escapeHtml, formatEvalLabel, gradeDisplay, localizedField, pct, triggerLabel } from './helpers.js';

function renderStats(profile) {
  const stats = ['aggressiveness', 'tradePreference', 'blunderRate', 'tacticalSharpness'];
  return stats.map((key) => `<div class="stat-row"><div class="stat-copy"><div><span>${t(`stat.${key}`)}</span><b>${pct(profile.stats?.[key])}</b></div><small>${t(`stat.${key}Note`)}</small></div><div class="stat-bar"><span style="width:${pct(profile.stats?.[key])}"></span></div></div>`).join('');
}

function renderTraits(traits = []) {
  if (!traits.length) return `<span class="trait-empty">${t('dna.personalityEmpty')}</span>`;
  return traits.map((trait) => `<span class="trait-chip" data-trait="${trait}">${escapeHtml(personalityLabel(trait))}</span>`).join('');
}

function renderDnaEditor(state, { isSaved = false } = {}) {
  const profile = state.profile;
  const stats = profile.stats || {};
  const accent = state.dnaDraftAccent || profile.accent || '#7aa6c2';
  const statFields = [
    { key: 'aggressiveness', val: Math.round((stats.aggressiveness ?? 0.5) * 100) },
    { key: 'tradePreference', val: Math.round((stats.tradePreference ?? 0.5) * 100) },
    { key: 'blunderRate', val: Math.round((stats.blunderRate ?? 0.05) * 100) },
    { key: 'tacticalSharpness', val: Math.round((stats.tacticalSharpness ?? 0.5) * 100) }
  ];
  return `<form id="dna-editor-form" class="dna-editor-form">
    <div class="dna-editor-head">
      <div class="dna-editor-avatar">${avatarSvg({ ...profile, accent }, { size: 52, mood: state.gameMood })}</div>
      <div>
        <div class="studio-label">${t('dna.editTitle')}</div>
        ${!isSaved ? `<small class="dna-clone-note">${t('dna.editCloneNote')}</small>` : ''}
      </div>
    </div>
    <div class="dna-editor-grid">
      <label>${t('dna.editName')}<input type="text" name="name" maxlength="40" required value="${escapeHtml(profile.name)}" /></label>
      <label>${t('dna.editBioTitle')}<input type="text" name="title" maxlength="70" value="${escapeHtml(localizedField(profile, 'title'))}" /></label>
    </div>
    <label>${t('dna.editTagline')}<input type="text" name="tagline" maxlength="140" value="${escapeHtml(localizedField(profile, 'tagline'))}" /></label>
    <div class="dna-accent-row">
      <span>${t('dna.editAccent')}</span>
      <div class="accent-swatches">${ACCENT_SWATCHES.map((hex) => `<button type="button" class="accent-swatch ${accent.toLowerCase() === hex ? 'active' : ''}" data-dna-accent="${hex}" style="background:${hex}" aria-label="${hex}"></button>`).join('')}<input type="color" name="accent" value="${escapeHtml(accent)}" aria-label="${t('dna.editAccent')}" /></div>
    </div>
    <div class="dna-sliders">${statFields.map(({ key, val }) => `<label class="dna-slider"><div><span>${t(`stat.${key}`)}</span><b data-slider-out="${key}">${val}%</b></div><input type="range" name="${key}" min="0" max="100" step="1" value="${val}" /></label>`).join('')}</div>
    <label>${t('dna.editDialogues')}<select name="dialoguePreset"><option value="">${t('dna.dialoguesKeep')}</option><option value="selim">Selim125</option><option value="vera">Vera Vortex</option><option value="milo">Milo Quietus</option></select></label>
    <div class="dna-editor-actions"><button type="button" class="ghost-button" data-action="toggle-dna-editor">${t('character.cancel')}</button><button type="submit" class="primary-button">${t('dna.editSave')}</button></div>
  </form>`;
}

export function renderDNA(state, { isSaved = false } = {}) {
  const profile = state.profile;
  const openings = (profile.openingFingerprint || []).slice(0, 4);
  return `<section class="inspector-card dna-card">
    <div class="card-heading"><div><span class="eyebrow">${t('dna.eyebrow')}</span><h2>${t('dna.title')}</h2></div><div class="dna-actions"><span class="live-chip"><i></i> ${t('dna.local')}</span><button type="button" class="ghost-button" data-action="toggle-dna-editor">${state.editingDna ? t('action.close') : t('dna.edit')}</button>${isSaved ? `<button type="button" class="ghost-button" data-action="export-saved">${t('dna.export')}</button>` : ''}</div></div>
    ${state.editingDna ? renderDnaEditor(state, { isSaved }) : ''}
    <div class="dna-hero"><div class="dna-ring" style="--value:${Math.round((profile.stats?.tacticalSharpness || 0) * 100)}%"><div><strong>${pct(profile.stats?.tacticalSharpness)}</strong><span>${t('dna.tactics')}</span></div></div><div><h3>${escapeHtml(profile.name)}</h3><p>${escapeHtml(localizedField(profile, 'tagline'))}</p><span class="source-line">${escapeHtml(profile.source || 'local:pgn-analysis')}</span><span class="style-line">${t('dna.style')}: ${escapeHtml(t(`style.${playstyleLabel(profile.stats)}`))}</span></div></div>
    <div class="personality-row"><span class="studio-label">${t('dna.personality')}</span><div class="trait-list">${renderTraits(state.traits)}</div></div>
    <div class="stats-list">${renderStats(profile)}</div>
    <div class="opening-strip"><div class="section-label"><span>${t('dna.openings')}</span><small>${profile.analyzedGames ? t('dna.gamesScanned', { count: profile.analyzedGames }) : t('dna.demoFingerprint')}</small></div>${openings.length ? openings.map((entry) => { const info = lookupOpening(entry.opening); return `<div class="opening-row"><span>${escapeHtml(entry.opening)}${info ? ` <span class="mono tiny">${info.eco}</span>` : ''}</span><b>${pct(entry.weight)}</b><div class="micro-bar"><i style="width:${pct(entry.weight)}"></i></div></div>`; }).join('') : `<div class="move-empty">${t('dna.noOpenings')}</div>`}</div>
  </section>`;
}

function renderPersonalityOptions(selected = '') {
  return PERSONALITIES.map((id) => `<option value="${id}" ${selected === id ? 'selected' : ''}>${escapeHtml(personalityLabel(id))}</option>`).join('');
}

function renderDialogueList(dialogues = []) {
  const lang = getLanguage();
  const custom = dialogues.filter((item) => item.id?.startsWith('custom-'));
  if (!custom.length) return `<div class="dialogue-empty">${t('studio.noLines')}</div>`;
  return custom.slice().reverse().map((item) => {
    const personality = derivePersonality(item);
    const conditions = [];
    if (item.conditions?.plannedMoves?.length) conditions.push(item.conditions.plannedMoves.join(' '));
    if (item.conditions?.lastMoveSan) conditions.push(item.conditions.lastMoveSan);
    if (item.conditions?.opening?.length) conditions.push(item.conditions.opening.join(', '));
    return `<article class="dialogue-item" data-dialogue-id="${escapeHtml(item.id)}">
      <div class="dialogue-item-top"><span class="event-tag">${escapeHtml(triggerLabel(item.trigger, item))}</span><span class="trait-chip small">${escapeHtml(personalityLabel(personality))}</span><button type="button" class="dialogue-delete" data-dialogue-delete="${escapeHtml(item.id)}">${t('studio.delete')}</button></div>
      <p>${escapeHtml(dialogueText(item, lang))}</p>
      ${conditions.length ? `<small class="dialogue-condition">${escapeHtml(conditions.join(' · '))}</small>` : ''}
    </article>`;
  }).join('');
}

export function renderDialogueStudio(state) {
  const current = state.previewDialogue;
  const previewPersonality = current?.personality ? `<span class="trait-chip small">${escapeHtml(personalityLabel(current.personality))}</span>` : '';
  const preview = current
    ? `<div class="preview-bubble ${moodClass(current.mood)}"><div class="bubble-meta"><span>${escapeHtml(moodLabel(current.mood) || 'focused')}</span><span>${escapeHtml(current.previewLabel || t('studio.previewTag'))}</span></div><p>${escapeHtml(current.rendered || current.text)}</p>${previewPersonality ? `<div class="bubble-foot">${previewPersonality}</div>` : ''}</div>`
    : `<div class="empty-preview"><span class="quote-mark">“</span><p>${t('studio.empty')}</p></div>`;
  const moods = ['focused', 'confident', 'cocky', 'sarcastic', 'panicked', 'tilted'];
  const dialogues = state.activePack.dialogues || [];
  return `<section class="inspector-card studio-card"><div class="card-heading"><div><span class="eyebrow">${t('studio.eyebrow')}</span><h2>${t('studio.title')}</h2></div><button type="button" class="ghost-button" data-action="export-dialogues">${t('studio.export')}</button></div>
    <div class="studio-grid"><div class="preview-column"><div class="studio-label">${t('studio.preview')}</div>${preview}<div class="trigger-grid">${['tactical_hit', 'first_capture', 'castle', 'promotion', 'opening_recognized', 'blunder_opponent', 'critical_position', 'idle_banter'].map((trigger) => `<button type="button" class="trigger-button" data-preview-trigger="${trigger}">${escapeHtml(triggerLabel(trigger))}</button>`).join('')}</div><div class="studio-help"><b>${t('studio.howTitle')}</b><span>${t('studio.howBody')}</span></div><div class="studio-label lines-label">${t('studio.linesTitle')} <small>${dialogues.filter((item) => item.id?.startsWith('custom-')).length}</small></div><div class="dialogue-list">${renderDialogueList(dialogues)}</div></div>
    <form class="dialogue-form" id="dialogue-form"><div class="studio-label">${t('studio.addTitle')}</div><div class="dialogue-templates"><span>${t('studio.quickStart')}</span><button type="button" class="trigger-button" data-dialogue-template="move">${t('tpl.move')}</button><button type="button" class="trigger-button" data-dialogue-template="plan">${t('tpl.plan')}</button><button type="button" class="trigger-button" data-dialogue-template="san">${t('tpl.san')}</button></div><label>${t('form.trigger')}<small>${t('form.triggerHint')}</small><input name="trigger" list="trigger-options" placeholder="${t('form.triggerPlaceholder')}" value="tactical_hit"/><datalist id="trigger-options">${TRIGGERS.map((trigger) => `<option value="${trigger}">${escapeHtml(triggerLabel(trigger))}</option>`).join('')}</datalist></label><label>${t('form.triggerEn')}<small>${t('form.triggerEnHint')}</small><input name="triggerEn" placeholder="${t('form.triggerEnPlaceholder')}" /></label><label>${t('form.opening')}<small>${t('form.openingHint')}</small><input name="opening" placeholder="${t('form.openingPlaceholder')}" /></label><label>${t('form.planned')}<small>${t('form.plannedHint')}</small><input name="plannedMoves" placeholder="${t('form.plannedPlaceholder')}" /></label><label>${t('form.san')}<small>${t('form.sanHint')}</small><input name="lastMoveSan" placeholder="${t('form.sanPlaceholder')}" /></label><div class="form-inline"><label>${t('form.mood')}<select name="mood">${moods.map((mood) => `<option value="${mood}">${escapeHtml(moodLabel(mood))}</option>`).join('')}</select></label><label>${t('form.sequence')}<select name="sequenceStep"><option value="">${t('form.sequenceNormal')}</option><option value="1">${t('form.sequenceStep', { n: 1 })}</option><option value="2">${t('form.sequenceStep', { n: 2 })}</option><option value="3">${t('form.sequenceStep', { n: 3 })}</option></select></label></div><label>${t('form.personality')}<small>${t('form.personalityHint')}</small><select name="personality"><option value="">${t('form.personalityAuto')}</option>${renderPersonalityOptions()}</select></label><label>${t('form.text')}<textarea name="text" rows="4" placeholder="${t('form.textPlaceholder')}"></textarea></label><label>${t('form.textEn')}<small>${t('form.textEnHint')}</small><textarea name="textEn" rows="2" placeholder="${t('form.textEnPlaceholder')}"></textarea></label><div class="form-foot"><span>${t('form.foot')}</span><button class="primary-button" type="submit">${t('form.submit')}</button></div></form></div>
    <div class="dialogue-count"><span>${t('studio.countLines', { count: dialogues.length })}</span><span>${t('studio.countCooldown')}</span><span>${t('studio.countSaved')}</span></div></section>`;
}

function renderReviewSummary(review, state) {
  if (!review?.summary) return '';
  const { whiteAccuracy, blackAccuracy, counts } = review.summary;
  const sideCard = (label, acc, c) => `<div class="review-side-card">
    <div class="review-side-head"><span>${escapeHtml(label)}</span><strong>${acc == null ? '—' : `${acc}%`}</strong></div>
    <div class="stat-bar"><span style="width:${acc ?? 0}%"></span></div>
    <div class="review-counts">
      <span class="rc-best">${t('grade.best')}: ${c.best}</span>
      <span class="rc-inacc">${t('grade.inaccuracy')}: ${c.inaccuracy}</span>
      <span class="rc-mist">${t('grade.mistake')}: ${c.mistake}</span>
      <span class="rc-blund">${t('grade.blunder')}: ${c.blunder}</span>
    </div>
  </div>`;
  const whiteName = state.playerSide === 'w' ? `${t('clock.white')} (${t('match.you')})` : `${t('clock.white')} (${state.profile.name})`;
  const blackName = state.playerSide === 'b' ? `${t('clock.black')} (${t('match.you')})` : `${t('clock.black')} (${state.profile.name})`;
  return `<div class="review-summary">${sideCard(whiteName, whiteAccuracy, counts.w)}${sideCard(blackName, blackAccuracy, counts.b)}</div>`;
}

export function renderAnalysis(state, { reviewKey = '' } = {}) {
  const review = state.gameReview && state.gameReview.key === reviewKey ? state.gameReview : null;
  let rows = review ? review.rows : [];
  if (!review) {
    const chess = state.startFen ? new Chess(state.startFen) : new Chess();
    const history = state.moves.slice();
    let evalBefore = staticEvalWhite(chess);
    rows = [];
    for (let i = 0; i < history.length; i += 1) {
      const move = history[i];
      let bestMove = '—';
      try {
        const cand = analyzePosition(chess).candidates?.[0];
        if (cand) bestMove = cand.san;
      } catch { /* ignore */ }
      chess.move(move.san);
      const evalAfter = staticEvalWhite(chess);
      const grade = move.color === state.playerSide
        ? (state.playerSide === 'w' ? gradeMove(evalBefore, evalAfter) : gradeMove(-evalBefore, -evalAfter)).grade
        : '—';
      rows.push({ i, san: move.san, color: move.color, grade, bestMove, evalBefore, evalAfter });
      evalBefore = evalAfter;
    }
  }
  const activePly = state.viewPly == null ? state.moves.length : state.viewPly;
  const gradeColor = (g) => g === 'blunder' ? 'var(--red)' : g === 'mistake' ? 'var(--red)' : g === 'inaccuracy' ? 'var(--amber)' : g === 'best' ? 'var(--green)' : 'var(--soft)';
  const actionBtn = state.moves.length
    ? (review?.busy
      ? `<button type="button" class="ghost-button" data-action="stop-review">${t('analysis.stop')}</button>`
      : `<button type="button" class="primary-button" data-action="run-review">${t('analysis.runStockfish')}</button>`)
    : '';
  const progressBar = review?.busy
    ? `<div class="review-progress"><div class="review-progress-meta"><span>${t('analysis.running', { done: review.progress, total: review.total })}</span><span class="mono tiny">${Math.round((review.progress / Math.max(1, review.total)) * 100)}%</span></div><div class="stat-bar"><span style="width:${Math.round((review.progress / Math.max(1, review.total)) * 100)}%"></span></div></div>`
    : (!review && state.moves.length ? `<div class="review-hint">${t('analysis.quickHint')}</div>` : '');
  return `<section class="inspector-card analysis-inspector"><div class="card-heading"><div><span class="eyebrow">${t('analysis.eyebrow')}</span><h2>${t('analysis.title')}</h2></div><div class="dna-actions">${state.moves.length ? `<button type="button" class="ghost-button" data-action="share-scorecard">🎴 ${t('scorecard.share')}</button>` : ''}${actionBtn}</div></div>
    ${progressBar}
    ${review ? renderReviewSummary(review, state) : ''}
    <div class="move-list analysis-list">${rows.length ? rows.map((r) => {
      const canPuzzle = ['inaccuracy', 'mistake', 'blunder'].includes(r.grade) && r.bestMove && r.bestMove !== '—' && r.bestMove !== r.san;
      const isActivePuzzle = state.puzzle?.plyIndex === r.i;
      return `<div class="analysis-row-wrap ${activePly === r.i + 1 ? 'active' : ''} ${isActivePuzzle ? 'puzzle-active' : ''}"><button type="button" class="analysis-row" data-view-ply="${r.i + 1}"><span class="analysis-num">${Math.floor(r.i / 2) + 1}${r.color === 'w' ? '.' : '…'}</span><b style="color:${gradeColor(r.grade)}">${escapeHtml(r.san)}</b><span class="analysis-grade grade-${escapeHtml(r.grade)}">${escapeHtml(gradeDisplay(r.grade))}</span><span class="analysis-eval mono tiny">${escapeHtml(formatEvalLabel(r.evalAfter ?? 0))}</span><span class="analysis-best mono tiny">${t('analysis.best')}: ${escapeHtml(r.bestMove)}</span></button>${canPuzzle ? `<button type="button" class="puzzle-try-btn" data-puzzle-ply="${r.i}" data-puzzle-best="${escapeHtml(r.bestMove)}" data-puzzle-grade="${escapeHtml(r.grade)}">${t('puzzle.try')}</button>` : ''}</div>`;
    }).join('') : `<div class="move-empty">${t('analysis.empty')}</div>`}</div>
  </section>`;
}
