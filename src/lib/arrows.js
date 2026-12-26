import { Chess } from 'chess.js';

const ARROW_PALETTE = {
  hint: { fill: '#f4b860', stroke: '#f4b860', opacity: 0.84 },
  best: { fill: '#58c7d9', stroke: '#58c7d9', opacity: 0.82 },
  solution: { fill: '#6ed491', stroke: '#6ed491', opacity: 0.88 }
};

export function squareToCoords(square, flipped = false) {
  const s = String(square || '').trim().toLowerCase();
  if (!/^[a-h][1-8]$/.test(s)) return null;
  const file = s.charCodeAt(0) - 97;
  const rank = Number(s[1]) - 1;
  const visualCol = flipped ? 7 - file : file;
  const visualRow = flipped ? rank : 7 - rank;
  return {
    col: visualCol,
    row: visualRow,
    x: visualCol * 100 + 50,
    y: visualRow * 100 + 50
  };
}

export function isKnightJump(from, to) {
  const a = squareToCoords(from, false);
  const b = squareToCoords(to, false);
  if (!a || !b) return false;
  const dx = Math.abs(a.col - b.col);
  const dy = Math.abs(a.row - b.row);
  return (dx === 1 && dy === 2) || (dx === 2 && dy === 1);
}

export function sanToArrow(chessOrFen, san, kind = 'best') {
  const moveSan = String(san || '').trim();
  if (!moveSan || moveSan === '—') return null;
  const fen = typeof chessOrFen === 'string' ? chessOrFen : chessOrFen?.fen?.();
  if (!fen) return null;
  try {
    const probe = new Chess(fen);
    const mv = probe.move(moveSan);
    if (!mv?.from || !mv?.to) return null;
    return { from: mv.from, to: mv.to, kind };
  } catch {
    return null;
  }
}

function buildArrowHead(tipX, tipY, dirX, dirY, headLen = 30, headWidth = 28) {
  const len = Math.hypot(dirX, dirY) || 1;
  const ux = dirX / len;
  const uy = dirY / len;
  const px = -uy;
  const py = ux;
  const baseX = tipX - ux * headLen;
  const baseY = tipY - uy * headLen;
  const leftX = (baseX + px * (headWidth / 2)).toFixed(1);
  const leftY = (baseY + py * (headWidth / 2)).toFixed(1);
  const rightX = (baseX - px * (headWidth / 2)).toFixed(1);
  const rightY = (baseY - py * (headWidth / 2)).toFixed(1);
  return `${tipX.toFixed(1)},${tipY.toFixed(1)} ${leftX},${leftY} ${rightX},${rightY}`;
}

export function renderBoardArrows(arrows = [], { flipped = false } = {}) {
  const valid = (Array.isArray(arrows) ? arrows : []).filter((a) => a?.from && a?.to && a.from !== a.to);
  if (!valid.length) return '';

  const shapes = [];
  for (const arrow of valid) {
    const start = squareToCoords(arrow.from, flipped);
    const end = squareToCoords(arrow.to, flipped);
    if (!start || !end) continue;
    const style = ARROW_PALETTE[arrow.kind] || ARROW_PALETTE.hint;

    if (isKnightJump(arrow.from, arrow.to)) {
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const elbowX = Math.abs(dx) > Math.abs(dy) ? end.x : start.x;
      const elbowY = Math.abs(dx) > Math.abs(dy) ? start.y : end.y;
      const startOffX = Math.sign(elbowX - start.x) * 18;
      const startOffY = Math.sign(elbowY - start.y) * 18;
      const seg2X = end.x - elbowX;
      const seg2Y = end.y - elbowY;
      const tipX = end.x - Math.sign(seg2X) * 14;
      const tipY = end.y - Math.sign(seg2Y) * 14;
      const shaftEndX = tipX - Math.sign(seg2X) * 22;
      const shaftEndY = tipY - Math.sign(seg2Y) * 22;
      const headPts = buildArrowHead(tipX, tipY, seg2X, seg2Y, 30, 32);
      shapes.push(
        `<g class="arrow-item arrow-${arrow.kind || 'hint'}" opacity="${style.opacity}">` +
        `<path d="M ${(start.x + startOffX).toFixed(1)} ${(start.y + startOffY).toFixed(1)} L ${elbowX.toFixed(1)} ${elbowY.toFixed(1)} L ${shaftEndX.toFixed(1)} ${shaftEndY.toFixed(1)}" fill="none" stroke="${style.stroke}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<polygon points="${headPts}" fill="${style.fill}"/>` +
        `</g>`
      );
    } else {
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const sx = start.x + ux * 18;
      const sy = start.y + uy * 18;
      const tipX = end.x - ux * 14;
      const tipY = end.y - uy * 14;
      const shaftEndX = tipX - ux * 22;
      const shaftEndY = tipY - uy * 22;
      const headPts = buildArrowHead(tipX, tipY, dx, dy, 30, 32);
      shapes.push(
        `<g class="arrow-item arrow-${arrow.kind || 'hint'}" opacity="${style.opacity}">` +
        `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${shaftEndX.toFixed(1)}" y2="${shaftEndY.toFixed(1)}" stroke="${style.stroke}" stroke-width="15" stroke-linecap="round"/>` +
        `<polygon points="${headPts}" fill="${style.fill}"/>` +
        `</g>`
      );
    }
  }

  if (!shapes.length) return '';
  return `<svg class="board-arrows" viewBox="0 0 800 800" aria-hidden="true" focusable="false">${shapes.join('')}</svg>`;
}
