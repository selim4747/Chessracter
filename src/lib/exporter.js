// Exports text and JSON files with automatic Web Share API / Clipboard fallback for Android WebView & Capacitor.

function isCapacitorWebView() {
  return typeof window !== 'undefined' && Boolean(window.Capacitor?.isNativePlatform?.());
}

function tryShareOrCopy(filename, text, mimeType) {
  // 1) Try native Web Share API with File (supported on modern Android Chrome/WebView)
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      if (typeof File === 'function') {
        const file = new File([text], filename, { type: mimeType });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          navigator.share({ title: filename, files: [file] }).catch(() => {
            navigator.clipboard?.writeText?.(text).catch(() => {});
          });
          return 'share';
        }
      }
      navigator.share({ title: filename, text }).catch(() => {
        navigator.clipboard?.writeText?.(text).catch(() => {});
      });
      return 'share';
    }
  } catch {
    /* fall through to clipboard */
  }

  // 2) Fallback: copy raw content to clipboard
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
      return 'clipboard';
    }
  } catch {
    /* ignore */
  }
  return 'none';
}

export function downloadText(filename, text, mimeType = 'text/plain;charset=utf-8') {
  const payload = String(text ?? '');
  if (typeof document === 'undefined') return 'none';

  // In Capacitor Android WebView, blob: <a download> is often silently ignored by WebView;
  // prefer native Share sheet / Clipboard directly.
  if (isCapacitorWebView()) {
    const method = tryShareOrCopy(filename, payload, mimeType);
    if (method !== 'none') return method;
  }

  try {
    const blob = new Blob([payload], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    return 'download';
  } catch {
    return tryShareOrCopy(filename, payload, mimeType);
  }
}

export function downloadJson(filename, data) {
  const json = `${JSON.stringify(data, null, 2)}\n`;
  return downloadText(filename, json, 'application/json;charset=utf-8');
}
