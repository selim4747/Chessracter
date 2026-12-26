const DEBUG_STORAGE_KEY = 'chessracter:debug-log';
const DEBUG_UNLOCK_KEY = 'chessracter:debug-unlocked';
const MAX_LOGS = 120;

let entries = [];
let panelOpen = false;
let unlocked = false;
let rootEl = null;
let panelEl = null;
let listEl = null;
let badgeEl = null;
let errorCount = 0;
let tapTimestamps = [];

function nowStamp() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  const ms = String(d.getMilliseconds()).padStart(3, '0');
  return `${hh}:${mm}:${ss}.${ms}`;
}

function loadPersisted() {
  try {
    const raw = JSON.parse(localStorage.getItem(DEBUG_STORAGE_KEY) || '[]');
    if (Array.isArray(raw)) entries = raw.slice(-MAX_LOGS);
  } catch {
    entries = [];
  }
  try {
    unlocked = localStorage.getItem(DEBUG_UNLOCK_KEY) === '1';
  } catch {
    unlocked = false;
  }
}

function persist() {
  try {
    localStorage.setItem(DEBUG_STORAGE_KEY, JSON.stringify(entries.slice(-MAX_LOGS)));
  } catch {
    /* quota or private mode */
  }
}

function persistUnlock(next) {
  unlocked = Boolean(next);
  try {
    if (unlocked) localStorage.setItem(DEBUG_UNLOCK_KEY, '1');
    else localStorage.removeItem(DEBUG_UNLOCK_KEY);
  } catch {
    /* ignore */
  }
}

function escapeText(s = '') {
  return String(s).replace(/[&<>'"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
}

function formatData(data) {
  if (data == null) return '';
  if (typeof data === 'string') return data;
  try {
    return JSON.stringify(data);
  } catch {
    return String(data);
  }
}

function syncVisibility() {
  if (!rootEl) return;
  rootEl.style.display = unlocked ? 'block' : 'none';
  if (!unlocked && panelEl) {
    panelOpen = false;
    panelEl.style.display = 'none';
  }
}

function renderList() {
  if (badgeEl) {
    badgeEl.textContent = errorCount > 0 ? `🐛 ${errorCount}` : `🐛 DBG (${entries.length})`;
    badgeEl.style.borderColor = errorCount > 0 ? '#d87968' : '#f4b860';
  }
  if (!listEl || !panelOpen) return;
  listEl.innerHTML = entries.slice().reverse().map((e) => {
    const color = e.level === 'error' ? '#ff8b7b' : e.level === 'warn' ? '#f4b860' : '#9ed4df';
    return `<div style="padding:4px 6px;border-bottom:1px solid #22303a;font:10.5px/1.35 monospace;word-break:break-word;"><span style="color:#6d808c;">${escapeText(e.ts)}</span> <b style="color:${color};">[${escapeText(e.tag)}]</b> <span style="color:#e6eef0;">${escapeText(e.msg)}</span>${e.data ? ` <span style="color:#8da0ab;">${escapeText(e.data)}</span>` : ''}</div>`;
  }).join('') || '<div style="padding:10px;color:#7a8b94;font:11px monospace;">Henüz log yok.</div>';
}

export function debugLog(tag, msg, data = null, level = 'info') {
  const entry = {
    ts: nowStamp(),
    level,
    tag: String(tag || 'log'),
    msg: String(msg || ''),
    data: data == null ? '' : formatData(data)
  };
  entries.push(entry);
  if (entries.length > MAX_LOGS) entries.shift();
  if (level === 'error') errorCount += 1;
  persist();
  renderList();
  return entry;
}

export function getDebugText() {
  return entries.map((e) => `${e.ts} [${e.level.toUpperCase()}][${e.tag}] ${e.msg}${e.data ? ' ' + e.data : ''}`).join('\n');
}

export function clearDebugLogs() {
  entries = [];
  errorCount = 0;
  persist();
  renderList();
}

export function isDebugVisible() {
  return unlocked;
}

export function setDebugVisible(show, { openPanel = false } = {}) {
  persistUnlock(show);
  syncVisibility();
  if (unlocked && openPanel && panelEl) {
    panelOpen = true;
    panelEl.style.display = 'flex';
  }
  renderList();
  return unlocked;
}

export function registerSecretTap({ now = Date.now(), threshold = 5, windowMs = 3000 } = {}) {
  tapTimestamps = tapTimestamps.filter((ts) => now - ts <= windowMs);
  tapTimestamps.push(now);
  if (tapTimestamps.length >= threshold) {
    tapTimestamps = [];
    const next = setDebugVisible(!unlocked, { openPanel: !unlocked });
    debugLog('DEBUG', next ? 'Gizli konsol açıldı' : 'Gizli konsol gizlendi');
    return { toggled: true, unlocked: next, remaining: 0 };
  }
  return { toggled: false, unlocked, remaining: threshold - tapTimestamps.length };
}

export function resetSecretTapTracker() {
  tapTimestamps = [];
}

export function initDebugConsole({ getState } = {}) {
  if (typeof document === 'undefined' || rootEl) return;
  loadPersisted();

  window.addEventListener('error', (ev) => {
    debugLog('JS_ERR', ev.message || 'Unknown error', {
      file: ev.filename ? ev.filename.split('/').pop() : '',
      line: ev.lineno,
      col: ev.colno
    }, 'error');
  });

  window.addEventListener('unhandledrejection', (ev) => {
    const reason = ev.reason;
    debugLog('PROMISE_ERR', reason?.message || String(reason || 'Unhandled rejection'), null, 'error');
  });

  rootEl = document.createElement('div');
  rootEl.id = 'chessracter-debug-root';
  rootEl.style.cssText = 'display:none;position:fixed;left:10px;bottom:10px;z-index:9999;font-family:monospace;';

  badgeEl = document.createElement('button');
  badgeEl.type = 'button';
  badgeEl.textContent = '🐛 DBG';
  badgeEl.style.cssText = 'padding:6px 10px;border-radius:999px;border:1px solid #f4b860;background:rgba(12,17,22,0.92);color:#eef5f6;font:700 11px monospace;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.5);';

  panelEl = document.createElement('div');
  panelEl.style.cssText = 'display:none;position:fixed;left:8px;right:8px;bottom:48px;max-height:52vh;background:#0c1217;border:1px solid #3c4d59;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,0.75);flex-direction:column;overflow:hidden;z-index:9999;';

  const header = document.createElement('div');
  header.style.cssText = 'display:flex;align-items:center;gap:6px;padding:7px 9px;background:#141e26;border-bottom:1px solid #2b3a44;flex-wrap:wrap;';
  header.innerHTML = '<b style="color:#f4b860;font-size:11px;margin-right:auto;">CHESSRACTER DEBUG</b>';

  const mkBtn = (label, onClick) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'padding:4px 8px;border-radius:5px;border:1px solid #3a4a55;background:#1b2832;color:#e6eef0;font:600 10px monospace;cursor:pointer;';
    b.addEventListener('click', onClick);
    return b;
  };

  header.appendChild(mkBtn('Durum', () => {
    const s = getState?.();
    if (!s) return;
    debugLog('STATE', 'snapshot', {
      moves: s.moves?.length,
      turn: s.chess?.turn?.(),
      side: s.playerSide,
      botThink: s.botThinking,
      arena: s.arena?.open,
      puzzle: Boolean(s.puzzle),
      pieceSet: s.pieceSet,
      viewPly: s.viewPly
    }, 'warn');
  }));

  header.appendChild(mkBtn('Kopyala', () => {
    const text = getDebugText();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        debugLog('DEBUG', 'Loglar panoya kopyalandı', { lines: entries.length });
      }).catch(() => {
        window.prompt('Logları buradan kopyala:', text);
      });
    } else {
      window.prompt('Logları buradan kopyala:', text);
    }
  }));

  header.appendChild(mkBtn('Temizle', () => clearDebugLogs()));
  header.appendChild(mkBtn('Gizle', () => setDebugVisible(false)));
  header.appendChild(mkBtn('×', () => {
    panelOpen = false;
    panelEl.style.display = 'none';
  }));

  listEl = document.createElement('div');
  listEl.style.cssText = 'overflow-y:auto;flex:1;max-height:42vh;-webkit-overflow-scrolling:touch;';

  panelEl.appendChild(header);
  panelEl.appendChild(listEl);

  badgeEl.addEventListener('click', () => {
    panelOpen = !panelOpen;
    panelEl.style.display = panelOpen ? 'flex' : 'none';
    renderList();
  });

  rootEl.appendChild(badgeEl);
  rootEl.appendChild(panelEl);
  document.body.appendChild(rootEl);

  syncVisibility();
  debugLog('BOOT', 'Sessiz debug izleyici aktif', { unlocked });
}
