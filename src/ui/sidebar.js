import { listDefaultCharacters } from '../data/characters.js';
import { getLanguage, t } from '../lib/i18n.js';
import { formatBytes } from '../lib/quota.js';
import { escapeHtml, localizedField, pct } from './helpers.js';

export function formatCharacterScore(id, scores = {}) {
  const s = scores[id];
  if (!s || (s.w + s.l + s.d) === 0) return '';
  return `${s.w}${t('scoreboard.w')}·${s.l}${t('scoreboard.l')}·${s.d}${t('scoreboard.d')}`;
}

export function renderCharacterCard(profile, { state, scores = {}, saved = false } = {}) {
  const lang = getLanguage();
  const mode = saved
    ? (lang === 'en' ? 'SAVED DNA' : 'KAYITLI DNA')
    : profile.archetype === 'aggressive'
      ? (lang === 'en' ? 'ATTACK MODE' : 'SALDIRI MODU')
      : (lang === 'en' ? 'POSITIONAL MODE' : 'KONUM MODU');
  const code = saved ? 'ANALYSIS' : profile.id === 'vera' ? 'VORTEX / 01' : profile.id === 'selim' ? 'SELIM / 03' : 'QUIETUS / 02';
  const sharpness = profile.stats?.tacticalSharpness || 0;
  const tactLabel = lang === 'en' ? 'tact.' : 'taktik';
  const scoreBadge = formatCharacterScore(profile.id, scores);
  const idAttr = escapeHtml(profile.id);
  const isRenaming = saved && state.renamingCharacterId === profile.id;
  const isDeleting = saved && state.confirmDeleteId === profile.id;
  const manageControls = saved
    ? (isDeleting
      ? `<div class="character-manage confirm"><span>${t('character.confirmDelete')}</span><button type="button" class="char-btn danger" data-character-confirm-delete="${idAttr}">${t('character.confirmYes')}</button><button type="button" class="char-btn" data-action="cancel-char-manage">${t('character.cancel')}</button></div>`
      : isRenaming
        ? `<form class="character-rename-form" data-rename-id="${idAttr}"><input type="text" name="name" value="${escapeHtml(profile.name)}" maxlength="40" required /><button type="submit" class="char-btn ok">${t('character.save')}</button><button type="button" class="char-btn" data-action="cancel-char-manage">×</button></form>`
        : `<div class="character-manage"><button type="button" class="char-icon-btn" data-character-rename="${idAttr}" title="${t('character.rename')}" aria-label="${t('character.rename')}">✎</button><button type="button" class="char-icon-btn danger" data-character-delete="${idAttr}" title="${t('character.delete')}" aria-label="${t('character.delete')}">✕</button></div>`)
    : '';
  return `<div class="character-card-wrap ${profile.id === state.selectedId ? 'active' : ''}" style="--accent:${escapeHtml(profile.accent || '#a8a8a8')}">
    <button type="button" class="character-card ${profile.id === state.selectedId ? 'active' : ''}" data-character="${idAttr}">
      <div class="character-card-top"><span class="status-dot"></span><span class="mono tiny">${mode}</span>${scoreBadge ? `<span class="char-score-pill">${escapeHtml(scoreBadge)}</span>` : '<span class="more">···</span>'}</div>
      <div class="character-name">${escapeHtml(profile.name)}</div>
      <div class="character-title">${escapeHtml(localizedField(profile, 'title'))}</div>
      <div class="mini-signal"><span style="width:${Math.round(sharpness * 100)}%"></span></div>
      <div class="character-foot"><span>${code}</span><b>${pct(sharpness)} ${tactLabel}</b></div>
    </button>${manageControls}
  </div>`;
}

export function renderCharacterList({ state, savedCharacters = [], scores = {} }) {
  const defaults = listDefaultCharacters().map((profile) => renderCharacterCard(profile, { state, scores, saved: false }));
  const saved = savedCharacters.map((entry) => renderCharacterCard(entry.profile, { state, scores, saved: true }));
  return [...defaults, ...saved].join('');
}

export function renderCloudPanel(state, cloudEnabled) {
  if (!cloudEnabled) {
    return `<div class="cloud-card"><p>${t('cloud.notConfigured')}</p></div>`;
  }
  const notes = `${state.cloudNote ? `<p class="cloud-note">${escapeHtml(state.cloudNote)}</p>` : ''}${state.cloudError ? `<p class="cloud-note error">${escapeHtml(state.cloudError)}</p>` : ''}`;
  if (state.cloudUser) {
    return `<div class="cloud-card"><b class="cloud-user">${escapeHtml(state.cloudUser.email || state.cloudUser.id)}</b><div class="cloud-actions"><button type="button" class="ghost-button" data-action="cloud-sync" ${state.cloudBusy ? 'disabled' : ''}>${state.cloudBusy ? t('cloud.working') : t('cloud.sync')}</button><button type="button" class="ghost-button" data-action="cloud-signout" ${state.cloudBusy ? 'disabled' : ''}>${t('cloud.signOut')}</button></div>${notes}</div>`;
  }
  return `<div class="cloud-card"><form id="cloud-form" class="cloud-form"><input name="email" type="email" autocomplete="email" placeholder="${t('cloud.email')}" value="${escapeHtml(state.cloudEmail)}"/><input name="password" type="password" autocomplete="current-password" placeholder="${t('cloud.password')}"/><div class="cloud-actions"><button class="ghost-button" type="submit" name="cloudAction" value="signin" ${state.cloudBusy ? 'disabled' : ''}>${state.cloudBusy ? t('cloud.working') : t('cloud.signIn')}</button><button class="primary-button" type="submit" name="cloudAction" value="signup" ${state.cloudBusy ? 'disabled' : ''}>${state.cloudBusy ? t('cloud.working') : t('cloud.signUp')}</button></div></form>${notes}</div>`;
}


export function renderStorageMeter(usage, { expanded = false } = {}) {
  if (!usage) return '';
  const levelClass = usage.level === 'critical' ? 'critical' : usage.level === 'warn' ? 'warn' : 'ok';
  const summary = t('storage.used', {
    used: formatBytes(usage.totalBytes),
    budget: formatBytes(usage.budgetBytes),
    percent: usage.percent
  });
  const alertText = usage.level === 'critical'
    ? `<p class="quota-alert critical">${t('storage.critical')}</p>`
    : usage.level === 'warn'
      ? `<p class="quota-alert warn">${t('storage.warn')}</p>`
      : '';
  const details = expanded ? `<div class="quota-details">
    <div class="quota-breakdown">
      <div><span>${t('storage.characters')}</span><b>${formatBytes(usage.categories?.characters || 0)}</b></div>
      <div><span>${t('storage.games')}</span><b>${formatBytes(usage.categories?.games || 0)}</b></div>
      <div><span>${t('storage.dialogues')}</span><b>${formatBytes(usage.categories?.dialogues || 0)}</b></div>
    </div>
    <div class="quota-actions">
      <button type="button" class="ghost-button" data-action="prune-games">${t('storage.pruneGames')}</button>
      <button type="button" class="ghost-button" data-action="prune-chars">${t('storage.pruneChars')}</button>
    </div>
  </div>` : '';
  return `<div class="storage-meter ${levelClass}">
    <div class="quota-head">
      <span class="mono tiny">${t('storage.title')}</span>
      <button type="button" class="quota-toggle" data-action="toggle-storage">${expanded ? t('action.close') : t('storage.manage')}</button>
    </div>
    <div class="quota-bar"><span style="width:${Math.max(2, usage.percent)}%"></span></div>
    <div class="quota-meta">${escapeHtml(summary)}</div>
    ${alertText}
    ${details}
  </div>`;
}

export function renderSidebar({ state, savedCharacters = [], scores = {}, cloudEnabled = false, appVersion = '2.0.0', storageUsage = null }) {
  const lang = getLanguage();
  const savedCount = savedCharacters.length;
  const totalChars = listDefaultCharacters().length + savedCount;
  return `<aside id="sidebar-drawer" class="sidebar ${state.drawerOpen ? 'open' : ''}"><div class="sidebar-header"><div><span class="eyebrow">${t('brand.tag')}</span><h1>Chessracter<span class="brand-dot">.</span></h1></div><div class="sidebar-tools"><div class="lang-switch" role="group" aria-label="${t('lang.label')}"><button type="button" class="${lang === 'tr' ? 'active' : ''}" data-lang="tr">TR</button><button type="button" class="${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button></div><button type="button" class="theme-toggle ${state.colorTheme ? 'active' : ''}" data-action="toggle-color" aria-pressed="${state.colorTheme}" title="${t('theme.label')}">${state.colorTheme ? t('theme.color') : t('theme.gray')}</button><button type="button" class="drawer-close" data-action="close-drawer" aria-label="${t('drawer.close')}">×</button></div></div><div class="sidebar-note"><span class="signal-bars"><i></i><i></i><i></i></span><div><b>${t('sidebar.localTitle')}</b><span>${t('sidebar.localNote')}</span></div></div><button type="button" class="cup-launch-btn ${state.cup?.active ? 'active' : ''}" data-action="toggle-cup"><span>🏆</span> ${t('cup.open')}</button><div class="mode-launcher-grid" role="group" aria-label="${t('modes.title')}"><button type="button" class="arena-launch-btn ${state.arena?.open ? 'active' : ''}" data-action="toggle-arena"><span>⚔</span> ${t('arena.open')}</button><button type="button" class="arena-launch-btn ${state.gauntlet?.active ? 'active' : ''}" data-action="toggle-gauntlet"><span>👑</span> ${t('gauntlet.open')}</button><button type="button" class="arena-launch-btn ${state.drill?.active ? 'active' : ''}" data-action="toggle-drill"><span>🎯</span> ${t('drill.open')}</button><button type="button" class="arena-launch-btn ${state.chess960Id != null ? 'active' : ''}" data-action="start-chess960"><span>🎲</span> ${t('chess960.open')}</button></div><div class="sidebar-section"><div class="section-label"><span>${t('sidebar.characters')}</span><span class="mono tiny">${String(totalChars).padStart(2, '0')}</span></div><div class="character-list">${renderCharacterList({ state, savedCharacters, scores })}</div>${savedCount ? `<div class="saved-tools"><button type="button" class="sample-button" data-action="export-all">${t('sidebar.exportAll', { count: savedCount })}</button></div>` : ''}<label class="sample-button import-button">${t('sidebar.import')}<input id="import-input" type="file" accept=".json,application/json"/></label></div><div class="sidebar-section upload-section"><div class="section-label"><span>${t('sidebar.newDna')}</span><span class="mono tiny">PGN</span></div><label class="player-field"><span>${t('upload.playerLabel')}</span><input id="pgn-player-input" type="text" autocomplete="off" spellcheck="false" placeholder="${t('upload.playerPlaceholder')}" value="${escapeHtml(state.playerHandle)}"/></label><div class="online-fetch-row"><div class="platform-switch" role="group"><button type="button" class="${state.onlinePlatform === 'chesscom' ? 'active' : ''}" data-online-platform="chesscom">Chess.com</button><button type="button" class="${state.onlinePlatform === 'lichess' ? 'active' : ''}" data-online-platform="lichess">Lichess</button></div><button type="button" class="primary-button online-fetch-btn" data-action="fetch-online" ${state.onlineBusy ? 'disabled' : ''}>${state.onlineBusy ? t('online.fetching') : t('online.fetch')}</button></div><label class="upload-drop" for="pgn-input"><input id="pgn-input" type="file" accept=".pgn,text/plain"/><span class="upload-icon">↑</span><b>${t('upload.title')}</b><small>${escapeHtml(state.uploadNote)}</small></label><button type="button" class="sample-button" data-action="load-sample">${t('upload.sample')} <span>↗</span></button></div>${cloudEnabled ? `<div class="sidebar-section cloud-section"><div class="section-label"><span>${t('cloud.title')}</span><span class="mono tiny">${state.cloudUser ? 'ONLINE' : 'AUTH'}</span></div>${renderCloudPanel(state, cloudEnabled)}</div>` : ''}<div class="sidebar-bottom">${renderStorageMeter(storageUsage, { expanded: state.showStoragePanel })}<div class="sync-state"><span class="sync-icon">↻</span><div><b>${t('sync.local')}</b><span>${escapeHtml(state.repoStatus)}</span></div></div><div class="sidebar-credits"><button type="button" class="version-secret-btn" data-action="secret-version-tap">CHESSRACTER / v${escapeHtml(appVersion)}</button><span>EVREN READY</span></div></div></aside>`;
}
