// Official Scharnagl Chess960 (Fischer Random) position generator (IDs 0..959; #518 is standard chess).

const KNIGHT_PAIRS = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [1, 2], [1, 3], [1, 4],
  [2, 3], [2, 4],
  [3, 4]
];

export const STANDARD_CHESS960_ID = 518;

export function normalizeChess960Id(id) {
  const n = Math.floor(Number(id));
  if (!Number.isFinite(n)) return 0;
  return ((n % 960) + 960) % 960;
}

export function generateChess960BackRank(rawId = STANDARD_CHESS960_ID) {
  const id = normalizeChess960Id(rawId);
  const rank = new Array(8).fill(null);

  let n = id;
  const b1 = n % 4;
  n = Math.floor(n / 4);
  rank[b1 * 2 + 1] = 'B';

  const b2 = n % 4;
  n = Math.floor(n / 4);
  rank[b2 * 2] = 'B';

  const qIdx = n % 6;
  n = Math.floor(n / 6);
  let empty = rank.map((v, i) => (v == null ? i : -1)).filter((i) => i >= 0);
  rank[empty[qIdx]] = 'Q';

  empty = rank.map((v, i) => (v == null ? i : -1)).filter((i) => i >= 0);
  const [kn1, kn2] = KNIGHT_PAIRS[n % 10];
  rank[empty[kn1]] = 'N';
  rank[empty[kn2]] = 'N';

  empty = rank.map((v, i) => (v == null ? i : -1)).filter((i) => i >= 0);
  rank[empty[0]] = 'R';
  rank[empty[1]] = 'K';
  rank[empty[2]] = 'R';

  return rank.join('');
}

export function generateChess960Fen(rawId = STANDARD_CHESS960_ID) {
  const id = normalizeChess960Id(rawId);
  const backRank = generateChess960BackRank(id);
  const blackRank = backRank.toLowerCase();

  let castling = '';
  if (backRank[4] === 'K') {
    if (backRank[7] === 'R') castling += 'K';
    if (backRank[0] === 'R') castling += 'Q';
    if (backRank[7] === 'R') castling += 'k';
    if (backRank[0] === 'R') castling += 'q';
  }
  const castleField = castling || '-';

  return {
    id,
    backRank,
    fen: `${blackRank}/pppppppp/8/8/8/8/PPPPPPPP/${backRank} w ${castleField} - 0 1`
  };
}

export function randomChess960Id({ random = Math.random, excludeStandard = true } = {}) {
  let id = Math.floor(random() * 960) % 960;
  if (excludeStandard && id === STANDARD_CHESS960_ID) {
    id = (id + 1 + Math.floor(random() * 958)) % 960;
    if (id === STANDARD_CHESS960_ID) id = 519;
  }
  return id;
}
