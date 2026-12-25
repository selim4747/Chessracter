import { Chess } from 'chess.js';
import { mirrorFen } from './analyzer.js';

const PIECE_VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

function clamp01(value, fallback = 0.5) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : fallback;
}

function centerScore(square = 'a1') {
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]) - 1;
  return Math.max(0, Math.min(1, (3.5 - Math.abs(file - 3.5) + 3.5 - Math.abs(rank - 3.5)) / 7));
}

export function materialBalance(chess) {
  let white = 0;
  let black = 0;
  for (const row of chess.board()) {
    for (const piece of row) {
      if (!piece) continue;
      if (piece.color === 'w') white += PIECE_VALUE[piece.type] || 0;
      else black += PIECE_VALUE[piece.type] || 0;
    }
  }
  return white - black;
}

// Positive values mean the bot is ahead (supports both Black and White bots).
export function botAdvantage(chess, botColor = 'b') {
  const diff = materialBalance(chess);
  return botColor === 'w' ? diff : -diff;
}

function maxAttackedValue(chess, victimColor) {
  const attacker = victimColor === 'w' ? 'b' : 'w';
  const board = chess.board();
  let best = 0;
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (!piece || piece.color !== victimColor) continue;
      const square = `${String.fromCharCode(97 + col)}${8 - row}`;
      if (chess.isAttacked(square, attacker)) best = Math.max(best, PIECE_VALUE[piece.type] || 0);
    }
  }
  return best;
}

// Static evaluation from White's (the player's) point of view, in centipawns.
// It includes hanging pieces: a piece attacked by the other side counts as a threat.
export function staticEvalWhite(chess) {
  const material = materialBalance(chess) * 100;
  const whiteThreat = maxAttackedValue(chess, 'b') * 55;
  const blackThreat = maxAttackedValue(chess, 'w') * 55;
  const check = chess.inCheck() ? (chess.turn() === 'b' ? 25 : -25) : 0;
  return Math.round(material + whiteThreat - blackThreat + check);
}

export const PLAYSTYLES = ['attacker', 'tactician', 'grinder', 'trickster', 'counterpuncher', 'balanced'];

export function playstyleLabel(stats = {}) {
  const aggression = clamp01(stats.aggressiveness);
  const trade = clamp01(stats.tradePreference);
  const blunder = clamp01(stats.blunderRate, 0.05);
  const sharpness = clamp01(stats.tacticalSharpness);
  if (blunder >= 0.22) return 'trickster';
  if (aggression >= 0.65 && sharpness >= 0.65) return 'attacker';
  if (sharpness >= 0.72) return 'tactician';
  if (trade >= 0.6) return 'grinder';
  if (aggression <= 0.4) return 'counterpuncher';
  return 'balanced';
}

function bookMatch(legal, from, to, promotion = '') {
  return legal.find((move) => move.from === from && move.to === to && (move.promotion || '') === promotion);
}

function mirrorSq(square = '') {
  if (!square || square.length < 2) return square;
  return `${square[0]}${9 - Number(square[1])}`;
}

// Moves that come from the PGN data of the character.
// Position keys win: they are the player's own moves in the same position.
// When the bot plays White, analyzer.js's mirrored Black keys are un-mirrored back to White.
export function findBookMove(chess, profile = {}) {
  const legal = chess.moves({ verbose: true });
  if (!legal.length) return null;
  const turn = chess.turn();
  const history = chess.history();
  const ply = history.length + 1;
  const currentPosition = chess.fen().split(' ').slice(0, 4).join(' ');
  const mirroredPosition = turn === 'w' ? mirrorFen(chess.fen()) : null;
  const bookEntries = Array.isArray(profile.moveFingerprint) ? profile.moveFingerprint : [];
  const positionEntries = [];
  const plyEntries = [];
  for (const entry of bookEntries) {
    const key = String(entry?.key || '');
    const parts = key.split(':');
    if (parts.length === 2 && parts[1] && !/^\d+$/.test(parts[0])) {
      // Position key: "<fen position>:<from>-<to>".
      const [from, to] = parts[1].split('-');
      const promotion = entry.promotion || '';
      if (parts[0] === currentPosition) {
        const match = bookMatch(legal, from, to, promotion);
        if (match) return match;
      }
      if (mirroredPosition && parts[0] === mirroredPosition) {
        const match = bookMatch(legal, mirrorSq(from), mirrorSq(to), promotion);
        if (match) return match;
      }
      positionEntries.push({ from, to, promotion, count: Number(entry.count) || 1, ply: Number(entry.ply) || 0 });
      continue;
    }
    // Legacy key format: "2:e7-e5".
    const [entryPly, route] = parts;
    if (!route) continue;
    const [from, to] = route.split('-');
    plyEntries.push({ from, to, promotion: '', count: Number(entry.count) || 1, ply: Number(entryPly) || 0 });
  }
  const bestPlyMove = (entries, targetPly) => entries
    .filter((entry) => entry.ply === targetPly)
    .sort((a, b) => b.count - a.count)[0];
  for (const entries of [plyEntries, positionEntries]) {
    const direct = bestPlyMove(entries, ply);
    if (direct) {
      const match = bookMatch(legal, direct.from, direct.to, direct.promotion);
      if (match) return match;
    }
    if (turn === 'w') {
      const mirrored = bestPlyMove(entries, ply + 1);
      if (mirrored) {
        const match = bookMatch(legal, mirrorSq(mirrored.from), mirrorSq(mirrored.to), mirrored.promotion);
        if (match) return match;
      }
    }
  }
  for (const opening of Array.isArray(profile.openingFingerprint) ? profile.openingFingerprint : []) {
    // Only use opening lines that actually belong to the bot's current color (or generic demo lines).
    if (opening?.playerSide && opening.playerSide !== 'all' && opening.playerSide !== turn) continue;
    const tokens = (opening?.moves || []).flatMap((line) => String(line).trim().split(/\s+/)).filter(Boolean);
    if (!tokens.length || tokens.length < history.length) continue;
    if (!history.every((san, index) => tokens[index] === san)) continue;
    const expected = tokens[history.length];
    const match = legal.find((move) => move.san === expected);
    if (match) return match;
  }
  return null;
}

export function difficultyEngineOptions(difficulty = 'medium') {
  if (difficulty === 'easy') return { depth: 5, multiPV: 6, movetime: 350, timeoutMs: 3500 };
  if (difficulty === 'hard') return { depth: 11, multiPV: 5, movetime: 1100, timeoutMs: 5500 };
  return { depth: 8, multiPV: 5, movetime: 650, timeoutMs: 4500 };
}

function matchLegalMove(legal, candidate) {
  if (!candidate) return null;
  if (candidate.from && candidate.to) {
    const promo = candidate.promotion || '';
    const byCoords = legal.find((m) => m.from === candidate.from && m.to === candidate.to && (m.promotion || '') === promo);
    if (byCoords) return byCoords;
  }
  if (typeof candidate.uci === 'string' && candidate.uci.length >= 4) {
    const from = candidate.uci.slice(0, 2);
    const to = candidate.uci.slice(2, 4);
    const promo = candidate.uci[4] || '';
    const byUci = legal.find((m) => m.from === from && m.to === to && (m.promotion || '') === promo);
    if (byUci) return byUci;
  }
  if (candidate.san) {
    return legal.find((m) => m.san === candidate.san) || null;
  }
  return null;
}

// Hybrid Stockfish + Character DNA move selector.
// Uses true engine MultiPV evaluations to stay tactically sound, then re-weights close
// candidates using the character's aggressiveness, trade preference, sharpness and blunder rate.
export function chooseBotMoveFromCandidates(
  chess,
  profile = {},
  candidates = [],
  { random = Math.random, difficulty = 'medium' } = {}
) {
  const legal = chess.moves({ verbose: true });
  if (!legal.length) return null;

  const book = findBookMove(chess, profile);
  if (book && random() < 0.85) {
    return { ...book, botScore: 10, source: 'pgn-book' };
  }

  const mapped = [];
  const seen = new Set();
  for (const candidate of Array.isArray(candidates) ? candidates : []) {
    const move = matchLegalMove(legal, candidate);
    if (!move) continue;
    const key = `${move.from}-${move.to}-${move.promotion || ''}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const cp = typeof candidate.cp === 'number' && Number.isFinite(candidate.cp)
      ? candidate.cp
      : Math.round((Number(candidate.score) || 0) * 100);
    mapped.push({ move, cp, mate: candidate.mate ?? null });
  }

  if (!mapped.length) {
    return chooseBotMove(chess, profile, { random });
  }

  const stats = profile.stats || {};
  const aggression = clamp01(stats.aggressiveness);
  const trade = clamp01(stats.tradePreference);
  const sharpness = clamp01(stats.tacticalSharpness);
  const blunder = clamp01(stats.blunderRate, 0.05);

  const settings = difficulty === 'easy'
    ? { blunderChance: Math.min(0.45, blunder * 2.0 + 0.14), styleScale: 1.2, maxDropCp: 260 }
    : difficulty === 'hard'
      ? { blunderChance: Math.min(0.06, blunder * 0.22), styleScale: 0.7, maxDropCp: 50 }
      : { blunderChance: Math.min(0.28, blunder * 0.85), styleScale: 1.0, maxDropCp: 130 };

  const bestCp = Math.max(...mapped.map((entry) => entry.cp));

  const scored = mapped.map((entry) => {
    const { move, cp } = entry;
    const isCheck = move.san.includes('+') || move.san.includes('#');
    const isCapture = Boolean(move.captured);
    const isCastle = move.san === 'O-O' || move.san === 'O-O-O';
    let styleBonus = 0;

    if (isCheck) styleBonus += 0.16 + aggression * 0.48;
    if (isCapture) {
      styleBonus += trade >= 0.5 ? (trade - 0.35) * 0.65 : -(0.5 - trade) * 0.35;
    }
    if (move.promotion) styleBonus += 0.45;
    if (isCastle) styleBonus += 0.12 + (1 - aggression) * 0.26;
    styleBonus += centerScore(move.to) * aggression * 0.25;
    if (move.flags.includes('e')) styleBonus += 0.2;
    if (book && move.from === book.from && move.to === book.to && (move.promotion || '') === (book.promotion || '')) {
      styleBonus += 0.6;
    }

    const hybridScore = (cp / 100) + styleBonus * settings.styleScale;
    return { ...entry, hybridScore: Number(hybridScore.toFixed(2)) };
  }).sort((a, b) => b.cp - a.cp);

  // Forced mate: always play it on hard/medium (unless an easy blunder triggers).
  if (bestCp >= 9000 && difficulty !== 'easy') {
    const mateEntry = scored[0];
    return { ...mateEntry.move, botScore: mateEntry.hybridScore, engineCp: mateEntry.cp, source: 'stockfish+dna' };
  }

  // Human-like blunder roll: pick one of the lower-ranked Stockfish candidates.
  if (scored.length > 1 && random() < settings.blunderChance) {
    const idx = 1 + Math.floor(random() * (scored.length - 1));
    const blunderEntry = scored[Math.min(idx, scored.length - 1)];
    return { ...blunderEntry.move, botScore: blunderEntry.hybridScore, engineCp: blunderEntry.cp, source: 'stockfish+dna' };
  }

  // Keep only tactically viable moves within the difficulty's cp tolerance, then let DNA style win.
  const viable = scored
    .filter((entry) => bestCp - entry.cp <= settings.maxDropCp)
    .sort((a, b) => b.hybridScore - a.hybridScore || b.cp - a.cp);

  const pool = viable.length ? viable : scored;
  const topN = (difficulty === 'hard' || sharpness >= 0.72) ? 1 : Math.min(pool.length, 2);
  const chosen = pool[Math.min(topN - 1, Math.floor(random() * topN))];
  return { ...chosen.move, botScore: chosen.hybridScore, engineCp: chosen.cp, source: 'stockfish+dna' };
}

// Local synchronous fallback move selector (used when Stockfish WASM is unavailable).
export function chooseBotMove(chess, profile = {}, { random = Math.random } = {}) {
  const legal = chess.moves({ verbose: true });
  if (!legal.length) return null;
  const stats = profile.stats || {};
  const aggression = clamp01(stats.aggressiveness);
  const trade = clamp01(stats.tradePreference);
  const sharpness = clamp01(stats.tacticalSharpness);
  const blunder = clamp01(stats.blunderRate, 0.05);
  const book = findBookMove(chess, profile);
  const scored = legal.map((move) => {
    const capturedValue = move.captured ? PIECE_VALUE[move.captured] || 0 : 0;
    const check = move.san.includes('+') || move.san.includes('#');
    const movingValue = PIECE_VALUE[move.piece] || 0;
    let score = capturedValue * (4 + trade * 6);
    if (check) score += 2 + aggression * 3 + sharpness * 2;
    if (move.promotion) score += 12 + sharpness * 4;
    if (move.san === 'O-O' || move.san === 'O-O-O') score += 1.5 + sharpness;
    score += centerScore(move.to) * (0.2 + aggression * 0.9);
    if (move.flags.includes('e')) score += 1.5;
    if (book && move.from === book.from && move.to === book.to && (move.promotion || '') === (book.promotion || '')) score += 7;
    if (movingValue >= 3) {
      try {
        const probe = new Chess(chess.fen());
        probe.move({ from: move.from, to: move.to, promotion: move.promotion || 'q' });
        if (probe.isAttacked(move.to, probe.turn())) score -= movingValue * (0.3 + sharpness * 0.5);
      } catch { /* ignore illegal probe */ }
    }
    return { ...move, botScore: Number(score.toFixed(2)) };
  }).sort((a, b) => b.botScore - a.botScore || a.san.localeCompare(b.san));
  if (random() < blunder * 0.55 && scored.length > 2) {
    const pool = Math.min(scored.length, 3 + Math.round(blunder * 8));
    const index = 1 + Math.floor(random() * (pool - 1));
    return scored[Math.min(index, scored.length - 1)];
  }
  // PGN book moves from the character profile are followed most of the time.
  const bookMove = book && scored.find((move) => move.from === book.from && move.to === book.to && (move.promotion || '') === (book.promotion || ''));
  if (bookMove && random() < 0.85) return bookMove;
  const topN = Math.min(scored.length, 1 + Math.round(aggression * 2));
  return scored[Math.min(topN - 1, Math.floor(random() * topN))];
}

// Game mood: the character reacts to the real position, not only to its fixed lines.
export function computeGameMood({ chess, profile = {}, lastGrade = null, botColor = 'b' } = {}) {
  const stats = profile.stats || {};
  const aggressive = clamp01(stats.aggressiveness) >= 0.6;
  const advantage = botAdvantage(chess, botColor);
  const playerBlundered = lastGrade === 'blunder' || lastGrade === 'mistake';
  if (advantage >= 3) return aggressive ? 'cocky' : 'confident';
  if (advantage >= 1) return 'confident';
  if (advantage <= -3) return aggressive ? 'tilted' : 'panicked';
  if (advantage <= -1) return aggressive ? 'tilted' : 'focused';
  if (playerBlundered) return aggressive ? 'cocky' : 'sarcastic';
  return 'focused';
}
