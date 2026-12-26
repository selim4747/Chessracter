// Inline SVG chess piece sets: Staunton (classic), Modern Pixel (high-craft pixel art), and Neo Minimal (geometric).

export const PIECE_SETS = ['staunton', 'pixel', 'minimal'];

let currentPieceSet = 'staunton';

export function getPieceSet() {
  return currentPieceSet;
}

export function setPieceSet(nextSet) {
  currentPieceSet = PIECE_SETS.includes(nextSet) ? nextSet : 'staunton';
  return currentPieceSet;
}

const WHITE_FILL = '#f6f1e4';
const WHITE_STROKE = '#1a2329';
const WHITE_SHADE = '#ddd4c1';
const BLACK_FILL = '#1b242c';
const BLACK_STROKE = '#0d1318';
const BLACK_DETAIL = '#c7d3d9';
const BLACK_HI = '#394957';

const STAUNTON_SHAPES = {
  p: {
    w: `<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="${WHITE_FILL}" stroke="${WHITE_STROKE}" stroke-width="1.6" stroke-linecap="round"/>`,
    b: `<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="${BLACK_FILL}" stroke="${BLACK_STROKE}" stroke-width="1.6" stroke-linecap="round"/><path d="M14.5 36.5h16" stroke="${BLACK_DETAIL}" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>`
  },
  r: {
    w: `<g fill="${WHITE_FILL}" stroke="${WHITE_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none"/></g>`,
    b: `<g fill="${BLACK_FILL}" stroke="${BLACK_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z"/><path d="M14 29.5v-13h17v13H14z"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z"/><path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="${BLACK_DETAIL}" stroke-width="1.1" opacity=".55"/></g>`
  },
  n: {
    w: `<g fill="${WHITE_FILL}" stroke="${WHITE_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="15" cy="15.5" r="1.2" fill="${WHITE_STROKE}" stroke="none"/></g>`,
    b: `<g fill="${BLACK_FILL}" stroke="${BLACK_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="15" cy="15.5" r="1.2" fill="${BLACK_DETAIL}" stroke="none"/><path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="${BLACK_DETAIL}" stroke="none" opacity=".32"/></g>`
  },
  b: {
    w: `<g fill="${WHITE_FILL}" stroke="${WHITE_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none"/></g>`,
    b: `<g fill="${BLACK_FILL}" stroke="${BLACK_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none" stroke="${BLACK_DETAIL}" stroke-width="1.2" opacity=".68"/></g>`
  },
  q: {
    w: `<g fill="${WHITE_FILL}" stroke="${WHITE_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g>`,
    b: `<g fill="${BLACK_FILL}" stroke="${BLACK_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0M11 38.5a35 35 1 0 0 23 0" fill="none" stroke="${BLACK_DETAIL}" stroke-width="1.15" opacity=".62"/></g>`
  },
  k: {
    w: `<g fill="${WHITE_FILL}" stroke="${WHITE_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none"/></g>`,
    b: `<g fill="${BLACK_FILL}" stroke="${BLACK_STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none" stroke="${BLACK_STROKE}" stroke-width="1.8"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none" stroke="${BLACK_DETAIL}" stroke-width="1.15" opacity=".62"/></g>`
  }
};

function pixelRects(rects, color) {
  const fill = color === 'w' ? WHITE_FILL : BLACK_FILL;
  const stroke = color === 'w' ? WHITE_STROKE : BLACK_STROKE;
  const accent = color === 'w' ? WHITE_SHADE : BLACK_HI;
  const rim = color === 'w' ? '#ffffff' : BLACK_DETAIL;
  return `<g shape-rendering="crispEdges">` +
    rects.outline.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${stroke}"/>`).join('') +
    rects.body.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`).join('') +
    rects.shade.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${accent}"/>`).join('') +
    rects.hi.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${rim}" opacity="${color === 'w' ? '.7' : '.55'}"/>`).join('') +
    `</g>`;
}

const PIXEL_BLUEPRINTS = {
  p: {
    outline: [[9,4,6,1],[8,5,8,5],[9,10,6,2],[7,12,10,2],[8,14,8,3],[6,17,12,2],[5,19,14,3]],
    body: [[9,5,6,5],[10,10,4,2],[8,12,8,1],[9,13,6,4],[7,17,10,2],[6,19,12,2]],
    shade: [[13,6,2,4],[13,14,2,3],[15,18,2,3]],
    hi: [[9,6,1,2],[8,18,4,1]]
  },
  r: {
    outline: [[5,3,3,4],[10,3,4,4],[16,3,3,4],[5,6,14,4],[6,10,12,7],[5,17,14,2],[4,19,16,3]],
    body: [[6,4,1,3],[11,4,2,3],[17,4,1,3],[6,7,12,2],[7,10,10,7],[6,17,12,2],[5,19,14,2]],
    shade: [[15,7,3,2],[14,10,3,7],[16,19,3,2]],
    hi: [[7,8,8,1],[7,11,1,5],[6,20,10,1]]
  },
  n: {
    outline: [[9,3,5,2],[7,5,9,2],[6,7,11,4],[5,9,4,3],[8,11,10,6],[6,17,13,2],[5,19,15,3]],
    body: [[10,4,4,2],[8,6,8,3],[7,8,9,3],[6,10,3,1],[9,11,8,6],[7,17,11,2],[6,19,13,2]],
    shade: [[14,6,2,4],[15,11,2,6],[16,19,3,2]],
    hi: [[9,7,1,1],[10,5,2,1],[7,18,6,1]]
  },
  b: {
    outline: [[11,2,2,2],[9,4,6,2],[7,6,10,5],[8,11,8,3],[9,14,6,3],[6,17,12,2],[5,19,14,3]],
    body: [[11,3,2,1],[10,5,4,2],[8,7,8,4],[9,11,6,3],[10,14,4,3],[7,17,10,2],[6,19,12,2]],
    shade: [[14,7,2,4],[13,12,2,5],[15,19,3,2]],
    hi: [[11,7,2,3],[10,8,4,1],[7,20,8,1]]
  },
  q: {
    outline: [[3,5,2,2],[8,3,2,2],[11,2,2,2],[14,3,2,2],[19,5,2,2],[4,7,16,3],[5,10,14,4],[7,14,10,3],[6,17,12,2],[5,19,14,3]],
    body: [[4,6,1,1],[9,4,1,1],[11,3,2,1],[14,4,1,1],[19,6,1,1],[5,8,14,2],[6,10,12,4],[8,14,8,3],[7,17,10,2],[6,19,12,2]],
    shade: [[16,8,3,6],[14,14,2,3],[15,19,3,2]],
    hi: [[7,11,10,1],[8,15,8,1],[7,20,9,1]]
  },
  k: {
    outline: [[11,1,2,5],[9,3,6,2],[8,6,8,2],[5,8,14,5],[6,13,12,4],[6,17,12,2],[5,19,14,3]],
    body: [[11,2,2,4],[10,3,4,1],[9,7,6,1],[6,9,12,4],[7,13,10,4],[7,17,10,2],[6,19,12,2]],
    shade: [[15,9,3,4],[14,13,3,4],[15,19,3,2]],
    hi: [[11,2,2,2],[8,11,8,1],[7,15,10,1],[7,20,9,1]]
  }
};

function minimalPiece(color, type) {
  const fill = color === 'w' ? WHITE_FILL : BLACK_FILL;
  const stroke = color === 'w' ? WHITE_STROKE : BLACK_STROKE;
  const detail = color === 'w' ? WHITE_STROKE : BLACK_DETAIL;
  const base = `<rect x="10" y="34" width="25" height="4.5" rx="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
  const bodyByType = {
    p: `<circle cx="22.5" cy="14.5" r="5.4" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/><path d="M15 34 L18.5 21 H26.5 L30 34 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>${base}`,
    r: `<path d="M12 10 H16.5 V14 H20.2 V10 H24.8 V14 H28.5 V10 H33 V18 L29.5 20.5 V34 H15.5 V20.5 L12 18 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/><line x1="15.5" y1="20.5" x2="29.5" y2="20.5" stroke="${detail}" stroke-width="1.3" opacity=".65"/>${base}`,
    n: `<path d="M14 34 L17 22 L11.5 21.5 L14.5 14 L20.5 9.5 L23 12.5 C29 12.5 33 17.5 32.5 34 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="19" cy="16" r="1.4" fill="${detail}"/>${base}`,
    b: `<circle cx="22.5" cy="8.5" r="2.4" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/><path d="M22.5 11.5 C15 16 14 24 16.5 34 H28.5 C31 24 30 16 22.5 11.5 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/><path d="M22.5 17 V24 M19 20.5 H26" stroke="${detail}" stroke-width="1.5" stroke-linecap="round" opacity=".75"/>${base}`,
    q: `<path d="M13 34 L9.5 14 L16.5 21.5 L22.5 11 L28.5 21.5 L35.5 14 L32 34 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="9.5" cy="12" r="2" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><circle cx="22.5" cy="9" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><circle cx="35.5" cy="12" r="2" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><line x1="15" y1="29.5" x2="30" y2="29.5" stroke="${detail}" stroke-width="1.3" opacity=".65"/>${base}`,
    k: `<path d="M22.5 6 V13 M19 9.5 H26" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/><path d="M13.5 34 L11.5 19.5 C11.5 15 16 13.5 22.5 15.5 C29 13.5 33.5 15 33.5 19.5 L31.5 34 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/><line x1="15" y1="28.5" x2="30" y2="28.5" stroke="${detail}" stroke-width="1.3" opacity=".65"/>${base}`
  };
  return bodyByType[type] || '';
}

export function pieceSvg(color, type, set = currentPieceSet) {
  const activeSet = PIECE_SETS.includes(set) ? set : 'staunton';
  if (activeSet === 'pixel') {
    const bp = PIXEL_BLUEPRINTS[type];
    if (!bp) return '';
    return `<svg class="piece-svg piece-${color} piece-set-pixel" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${pixelRects(bp, color)}</svg>`;
  }
  if (activeSet === 'minimal') {
    const body = minimalPiece(color, type);
    if (!body) return '';
    return `<svg class="piece-svg piece-${color} piece-set-minimal" viewBox="0 0 45 45" aria-hidden="true" focusable="false">${body}</svg>`;
  }
  const body = STAUNTON_SHAPES[type]?.[color];
  if (!body) return '';
  return `<svg class="piece-svg piece-${color} piece-set-staunton" viewBox="0 0 45 45" aria-hidden="true" focusable="false">${body}</svg>`;
}
