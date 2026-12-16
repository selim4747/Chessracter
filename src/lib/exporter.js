export function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  triggerDownload(filename, blob);
}

export function downloadText(filename, text, type = 'text/plain;charset=utf-8') {
  triggerDownload(filename, new Blob([text], { type }));
}

function triggerDownload(filename, blob) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  // Delay revoke so the browser can finish reading the blob.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
