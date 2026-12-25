// Computes captured pieces and net material advantage for both sides.
// Works accurately with move history (including promotions) and falls back to board diffs for arbitrary FENs.

const PIECE_VALUES = { q: 9, r: 5, b: 3, n: 3, p: 1, k: 0 };
const DISPLAY_ORDER = ['q', 'r', 'b', 'n', 'p'];
const STARTING_COUNTS = { q: 1, r: 2, b: 2, n: 2, p: 8 };

function sortPieces(list) {
  return list.slice().sort((a, b) => DISPLAY_ORDER.indexOf(a) - DISPLAY_ORDER.indexOf(b));
}

export function computeCapturedMaterial(chess) {
  if (!chess || typeof chess.board !== 'function') {
    return {
      capturedByWhite: [],
      capturedByBlack: [],
      whiteAdvantage: 0,
      blackAdvantage: 0,
      balance: 0
    };
  }

  let whiteMaterial = 0;
  let blackMaterial = 0;
  const onBoard = {
    w: { q: 0, r: 0, b: 0, n: 0, p: 0 },
    b: { q: 0, r: 0, b: 0, n: 0, p: 0 }
  };

  for (const row of chess.board()) {
    for (const piece of row) {
      if (!piece) continue;
      const val = PIECE_VALUES[piece.type] || 0;
      if (piece.color === 'w') whiteMaterial += val;
      else blackMaterial += val;
      if (onBoard[piece.color][piece.type] != null) {
        onBoard[piece.color][piece.type] += 1;
      }
    }
  }

  const capturedByWhite = [];
  const capturedByBlack = [];
  const history = typeof chess.history === 'function' ? chess.history({ verbose: true }) : [];

  if (history.length > 0) {
    for (const move of history) {
      if (!move?.captured) continue;
      if (move.color === 'w') capturedByWhite.push(move.captured);
      else capturedByBlack.push(move.captured);
    }
  } else {
    for (const type of DISPLAY_ORDER) {
      const missingBlack = Math.max(0, STARTING_COUNTS[type] - onBoard.b[type]);
      for (let i = 0; i < missingBlack; i += 1) capturedByWhite.push(type);
      const missingWhite = Math.max(0, STARTING_COUNTS[type] - onBoard.w[type]);
      for (let i = 0; i < missingWhite; i += 1) capturedByBlack.push(type);
    }
  }

  const balance = whiteMaterial - blackMaterial;
  return {
    capturedByWhite: sortPieces(capturedByWhite),
    capturedByBlack: sortPieces(capturedByBlack),
    whiteAdvantage: balance > 0 ? balance : 0,
    blackAdvantage: balance < 0 ? -balance : 0,
    balance
  };
}
