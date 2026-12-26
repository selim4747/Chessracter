// Generates a sleek shareable PNG match scorecard using HTML5 Canvas (zero external dependencies).

export function buildScorecardData(state, {
  evalLabel = '0.00',
  openingLabel = '',
  resultLabel = '',
  appVersion = '1.8.0'
} = {}) {
  const inArena = Boolean(state?.arena?.open);
  const whiteName = inArena
    ? (state.arena.whitePack?.profile?.name || 'White Bot')
    : (state?.playerSide === 'w' ? (state.playerName || 'Player') : (state?.profile?.name || 'Bot'));
  const blackName = inArena
    ? (state.arena.blackPack?.profile?.name || 'Black Bot')
    : (state?.playerSide === 'b' ? (state.playerName || 'Player') : (state?.profile?.name || 'Bot'));

  const review = state?.gameReview?.summary || null;
  const lastLine = [...(state?.chat || [])].reverse().find((item) => item?.rendered && !item.placeholder && !item.coach) || null;
  const quote = lastLine?.rendered || state?.bubble?.rendered || '';
  const quoteAuthor = lastLine?.speakerName || state?.profile?.name || 'Chessracter';
  const accent = state?.profile?.accent || '#f4b860';
  const moves = Array.isArray(state?.moves) ? state.moves.length : 0;

  let outcome = resultLabel;
  if (!outcome && state?.chess) {
    if (state.clock?.timeoutWinner) outcome = state.clock.timeoutWinner === 'w' ? '1-0' : '0-1';
    else if (state.chess.isDraw?.() || state.chess.isStalemate?.()) outcome = '½–½';
    else if (state.chess.isGameOver?.()) outcome = state.chess.turn() === 'w' ? '0-1' : '1-0';
    else outcome = '*';
  }

  return {
    whiteName,
    blackName,
    outcome: outcome || '*',
    movesCount: moves,
    fullMoves: Math.ceil(moves / 2),
    opening: openingLabel || state?.opening || 'Unclassified opening',
    evalLabel,
    whiteAccuracy: review?.whiteAccuracy ?? null,
    blackAccuracy: review?.blackAccuracy ?? null,
    quote: String(quote).slice(0, 150),
    quoteAuthor,
    accent,
    appVersion,
    inArena
  };
}

function drawRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  let line = '';
  let drawn = 0;
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      drawn += 1;
      ctx.fillText(drawn >= maxLines && i < words.length - 1 ? `${line}…` : line, x, y);
      if (drawn >= maxLines) return;
      line = words[i];
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if (line && drawn < maxLines) ctx.fillText(line, x, y);
}

export async function renderScorecardPng(data) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 960, 540);
  grad.addColorStop(0, '#0d1319');
  grad.addColorStop(1, '#151f28');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 960, 540);

  ctx.strokeStyle = 'rgba(139, 188, 200, 0.06)';
  ctx.lineWidth = 1;
  for (let gx = 40; gx < 960; gx += 48) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 540); ctx.stroke();
  }
  for (let gy = 40; gy < 540; gy += 48) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(960, gy); ctx.stroke();
  }

  ctx.fillStyle = data.accent || '#f4b860';
  ctx.fillRect(0, 0, 960, 6);

  drawRoundRect(ctx, 36, 36, 888, 468, 18);
  ctx.fillStyle = 'rgba(15, 22, 29, 0.88)';
  ctx.fill();
  ctx.strokeStyle = '#293844';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#f4b860';
  ctx.font = '700 15px monospace';
  ctx.fillText(data.inArena ? 'CHESSRACTER // BOT ARENA SCORECARD' : 'CHESSRACTER // MATCH SCORECARD', 68, 82);

  drawRoundRect(ctx, 730, 56, 162, 42, 21);
  ctx.fillStyle = 'rgba(244, 184, 96, 0.16)';
  ctx.fill();
  ctx.strokeStyle = '#f4b860';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f4b860';
  ctx.font = '700 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(String(data.outcome || '*').slice(0, 14), 811, 83);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#eef5f6';
  ctx.font = '700 34px sans-serif';
  ctx.fillText(`♔ ${data.whiteName}  vs  ♚ ${data.blackName}`, 68, 144);

  ctx.fillStyle = '#8fa4b0';
  ctx.font = '500 18px monospace';
  ctx.fillText(`${data.opening}  ·  ${data.fullMoves} moves (${data.movesCount} ply)  ·  Eval ${data.evalLabel}`, 68, 184);

  const drawStatBox = (x, label, value, pct) => {
    drawRoundRect(ctx, x, 214, 396, 108, 12);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.fill();
    ctx.strokeStyle = '#263440';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#9db0bc';
    ctx.font = '600 15px monospace';
    ctx.fillText(label, x + 22, 248);

    ctx.fillStyle = '#eef5f6';
    ctx.font = '700 30px monospace';
    ctx.fillText(value, x + 22, 290);

    if (pct != null) {
      drawRoundRect(ctx, x + 160, 272, 210, 12, 6);
      ctx.fillStyle = '#22303a';
      ctx.fill();
      drawRoundRect(ctx, x + 160, 272, Math.max(12, Math.round(210 * (pct / 100))), 12, 6);
      ctx.fillStyle = pct >= 80 ? '#6ed491' : pct >= 60 ? '#f4b860' : '#d87968';
      ctx.fill();
    }
  };

  drawStatBox(68, `♔ ${data.whiteName.toUpperCase()}`, data.whiteAccuracy != null ? `${data.whiteAccuracy}%` : `${data.fullMoves}m`, data.whiteAccuracy);
  drawStatBox(496, `♚ ${data.blackName.toUpperCase()}`, data.blackAccuracy != null ? `${data.blackAccuracy}%` : data.evalLabel, data.blackAccuracy);

  drawRoundRect(ctx, 68, 344, 824, 114, 12);
  ctx.fillStyle = 'rgba(244, 184, 96, 0.07)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(244, 184, 96, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = data.accent || '#f4b860';
  ctx.font = '700 14px monospace';
  ctx.fillText(String(data.quoteAuthor || 'Chessracter').toUpperCase(), 90, 372);

  ctx.fillStyle = '#e8f0f2';
  ctx.font = 'italic 19px sans-serif';
  wrapText(ctx, data.quote ? `“${data.quote}”` : '“64 kare, tek imza.”', 90, 404, 780, 26, 2);

  ctx.fillStyle = '#6c7f8a';
  ctx.font = '600 13px monospace';
  ctx.fillText(`CHESSRACTER v${data.appVersion}  ·  CARBON ANALYSIS LAB`, 68, 486);

  return new Promise((resolve) => {
    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    } else {
      resolve(null);
    }
  });
}

export async function shareScorecard(data, { filename = 'chessracter-scorecard.png' } = {}) {
  const blob = await renderScorecardPng(data);
  if (!blob) return 'none';

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function' && typeof File === 'function') {
      const file = new File([blob], filename, { type: 'image/png' });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Chessracter: ${data.whiteName} vs ${data.blackName}`,
          files: [file]
        });
        return 'share';
      }
    }
  } catch (err) {
    if (err?.name === 'AbortError') return 'cancelled';
  }

  try {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    return 'download';
  } catch {
    return 'none';
  }
}
