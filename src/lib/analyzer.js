import { Chess } from 'chess.js';
import { parsePgnCollection } from './pgn.js';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const average = (items) => items.length ? items.reduce((sum, value) => sum + value, 0) / items.length : 0;

const OPENING_NAMES = [
  { prefix: 'e4 c5', name: 'Sicilian Defense' },
  { prefix: 'e4 e5 Nf3 Nc6 Bc4', name: 'Italian Game' },
  { prefix: 'd4 d5 c4', name: "Queen's Gambit" },
  { prefix: 'e4 e6 d4 d5', name: 'French Defense' },
  { prefix: 'e4 c6 d4 d5', name: 'Caro-Kann Defense' },
  { prefix: 'e4 e5 f4', name: "King's Gambit" }
];

function detectOpening(moves) {
  const san = moves.slice(0, 10).map((move) => move.san).join(' ');
  return OPENING_NAMES.find((entry) => san.startsWith(entry.prefix))?.name || 'Unclassified opening';
}

function materialValue(piece) {
  return { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }[piece?.type] || 0;
}

const MAX_BOOK_PLIES = 24;
const MAX_BOOK_ENTRIES = 300;
const MAX_OPENING_PLIES = 10;

// Keeps names comparable: case, spacing and a rating in brackets do not matter.
export function normalizePlayerName(value = '') {
  return String(value)
    .normalize('NFKC')
    .replace(/[\(\[]\s*\d+\s*[\)\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function headerName(game, side) {
  const key = side === 'w' ? 'White' : 'Black';
  return String(game.headers?.[key] || '').trim();
}

function gameSides(game, targetKey, mode) {
  if (mode === 'all' || !targetKey) return null;
  if (normalizePlayerName(headerName(game, 'w')) === targetKey) return 'w';
  if (normalizePlayerName(headerName(game, 'b')) === targetKey) return 'b';
  return null;
}

// Finds the player whose moves should feed the character.
// An entered name wins. Without it, the most repeated name in the file wins.
export function detectPgnPlayer(games = [], preferredName = '') {
  const tally = new Map();
  for (const game of games) {
    for (const side of ['w', 'b']) {
      const label = headerName(game, side);
      const key = normalizePlayerName(label);
      if (!key) continue;
      const entry = tally.get(key) || { key, label, count: 0 };
      entry.count += 1;
      tally.set(key, entry);
    }
  }
  const preferredKey = normalizePlayerName(preferredName);
  const missingName = preferredName && String(preferredName).trim();
  let chosen = null;
  let mode = 'all';
  if (preferredKey) {
    chosen = tally.get(preferredKey) || null;
    if (!chosen) {
      // Accept partial names too, for example "Selim" for "Selim125".
      chosen = [...tally.values()]
        .filter((entry) => entry.key.includes(preferredKey) || preferredKey.includes(entry.key))
        .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))[0] || null;
    }
    if (chosen) mode = 'input';
  }
  if (!chosen) {
    const repeated = [...tally.values()]
      .filter((entry) => entry.count >= 2)
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))[0] || null;
    if (repeated) {
      chosen = repeated;
      mode = 'auto';
    }
  }
  const info = {
    name: chosen?.label || '',
    mode,
    missingName: mode === 'input' ? '' : (missingName || ''),
    whiteGames: 0,
    blackGames: 0,
    matchedGames: 0,
    skippedGames: 0,
    rotation: 'all'
  };
  if (chosen) {
    info.key = chosen.key;
    for (const game of games) {
      const side = gameSides(game, chosen.key, mode);
      if (side === 'w') info.whiteGames += 1;
      else if (side === 'b') info.blackGames += 1;
      else info.skippedGames += 1;
    }
    info.matchedGames = info.whiteGames + info.blackGames;
    if (!info.matchedGames) {
      info.mode = 'all';
      info.rotation = 'all';
      info.missingName = missingName || '';
    } else if (info.whiteGames && info.blackGames) {
      info.rotation = 'alternating';
    } else {
      info.rotation = info.whiteGames ? 'white' : 'black';
    }
  }
  return info;
}

// Turns the board around and swaps colors. Used to read White moves as Black moves.
export function mirrorFen(fen) {
  const [placement, turn, castling, ep] = fen.split(' ');
  const flipped = placement.split('/').reverse()
    .map((rank) => rank.replace(/[a-zA-Z]/g, (char) => (char === char.toLowerCase() ? char.toUpperCase() : char.toLowerCase())))
    .join('/');
  const swapped = [...(castling || '-')].map((letter) => (letter === letter.toLowerCase() ? letter.toUpperCase() : letter.toLowerCase()));
  const swappedCastling = castling === '-' ? '-' : ['K', 'Q', 'k', 'q']
    .filter((letter) => swapped.includes(letter))
    .join('');
  return `${flipped} ${turn === 'w' ? 'b' : 'w'} ${swappedCastling || '-'} ${ep && ep !== '-' ? mirrorSquare(ep) : '-'}`;
}

function mirrorSquare(square) {
  return `${square[0]}${9 - Number(square[1])}`;
}

function positionKey(fen) {
  return fen.split(' ').slice(0, 4).join(' ');
}

function computeGameSignals(game, side = null) {
  const chess = new Chess();
  let captures = 0;
  let checks = 0;
  let pawnMoves = 0;
  let tacticalMoments = 0;
  let trades = 0;
  let centerMoves = 0;
  let annotatedBlunders = 0;
  let materialSwing = 0;
  let previousCaptureValue = 0;
  const moves = [];

  for (const move of game.moves) {
    const before = chess.get(move.from);
    const counts = !side || move.color === side;
    if (counts) moves.push(move);
    if (counts && move.captured) {
      captures += 1;
      const capturedValue = materialValue({ type: move.captured });
      materialSwing += capturedValue;
      if (previousCaptureValue && Math.abs(previousCaptureValue - capturedValue) <= 1) trades += 1;
      previousCaptureValue = capturedValue;
    }
    if (counts && before?.type === 'p') pawnMoves += 1;
    if (counts && (move.san.includes('+') || move.san.includes('#'))) checks += 1;
    if (counts && (move.to[0] === 'd' || move.to[0] === 'e')) centerMoves += 1;
    if (counts && (move.san.includes('x') || move.san.includes('+') || move.san.includes('#') || /[NBRQ]h?[1-8]/.test(move.san))) tacticalMoments += 1;
    if (counts && move.san.includes('?')) annotatedBlunders += 1;
    chess.move(move);
  }

  return { moves, captures, checks, pawnMoves, tacticalMoments, trades, centerMoves, annotatedBlunders, materialSwing };
}

export function analyzePgn(pgnText, existingProfile = {}, options = {}) {
  const collection = parsePgnCollection(pgnText);
  const player = detectPgnPlayer(collection.games, options.playerName);
  const usedGames = collection.games
    .map((game) => ({ game, side: gameSides(game, player.key, player.mode) }))
    .filter(({ side }) => player.mode === 'all' || side !== null);
  const signals = usedGames.map(({ game, side }) => computeGameSignals(game, side));
  const totalMoves = signals.reduce((sum, signal) => sum + signal.moves.length, 0) || 1;
  const totalGames = usedGames.length || 1;
  const totalCaptures = signals.reduce((sum, signal) => sum + signal.captures, 0);
  const totalChecks = signals.reduce((sum, signal) => sum + signal.checks, 0);
  const totalTactics = signals.reduce((sum, signal) => sum + signal.tacticalMoments, 0);
  const totalTrades = signals.reduce((sum, signal) => sum + signal.trades, 0);
  const totalCenter = signals.reduce((sum, signal) => sum + signal.centerMoves, 0);
  const openingCounts = new Map();
  const openingLines = new Map();
  const fingerprint = new Map();

  for (const { game, side } of usedGames) {
    const opening = detectOpening(game.moves);
    openingCounts.set(opening, (openingCounts.get(opening) || 0) + 1);
    if (!openingLines.has(opening)) {
      const plies = game.moves.slice(0, MAX_OPENING_PLIES).map((move) => move.san);
      const chunks = [];
      for (let index = 0; index < plies.length; index += 2) chunks.push(plies.slice(index, index + 2).join(' '));
      openingLines.set(opening, { moves: chunks, playerSide: side || 'all' });
    }
    // Only the player's moves enter the book. White moves are turned into Black moves,
    // because the live bot plays Black.
    const chess = new Chess();
    game.moves.forEach((move, index) => {
      const fenBefore = chess.fen();
      chess.move(move);
      if (side && move.color !== side) return;
      if (index >= MAX_BOOK_PLIES) return;
      const asWhite = move.color === 'w';
      const keyPosition = positionKey(asWhite ? mirrorFen(fenBefore) : fenBefore);
      const from = asWhite ? mirrorSquare(move.from) : move.from;
      const to = asWhite ? mirrorSquare(move.to) : move.to;
      const bookPly = asWhite ? index + 2 : index + 1;
      const key = `${keyPosition}:${from}-${to}`;
      const current = fingerprint.get(key) || { key, ply: bookPly, from, to, move: move.san, promotion: move.promotion || '', count: 0 };
      current.count += 1;
      fingerprint.set(key, current);
    });
  }

  const topOpenings = [...openingCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([opening, count]) => ({
      opening,
      count,
      weight: Number((count / totalGames).toFixed(2)),
      ...(openingLines.get(opening) || {})
    }));

  const base = existingProfile.stats || {};
  const stats = {
    aggressiveness: Number(clamp(0.24 + (totalChecks / totalMoves) * 2.8 + (totalCenter / totalMoves) * 0.35 + (totalCaptures / totalMoves) * 0.22).toFixed(2)),
    tradePreference: Number(clamp(0.1 + (totalTrades / Math.max(totalCaptures, 1)) * 0.75 + (totalCaptures / totalMoves) * 0.12).toFixed(2)),
    blunderRate: Number(clamp(0.03 + signals.reduce((sum, signal) => sum + signal.annotatedBlunders, 0) / totalMoves * 2.5).toFixed(2)),
    tacticalSharpness: Number(clamp(0.3 + (totalTactics / totalMoves) * 1.15 + (totalChecks / totalMoves) * 0.9).toFixed(2))
  };
  const bookMoves = [...fingerprint.values()]
    .sort((a, b) => b.count - a.count || a.ply - b.ply)
    .slice(0, MAX_BOOK_ENTRIES);

  return {
    ...structuredClone(existingProfile),
    id: existingProfile.id || 'imported-dna',
    name: existingProfile.name || 'Imported DNA',
    title: 'PGN’den çıkarılan yerel profil',
    titleEn: 'Local profile from PGN',
    tagline: `${usedGames.length} maçın açılış ve taktik izi`,
    taglineEn: `Opening and tactic trace of ${usedGames.length} games`,
    source: 'local:pgn-analysis',
    analyzedGames: usedGames.length,
    analyzedPlies: totalMoves,
    importedAt: new Date().toISOString(),
    stats: { ...base, ...stats },
    player,
    openingFingerprint: topOpenings,
    moveFingerprint: bookMoves,
    analysisNotes: {
      engine: 'local-heuristic-v0.1',
      captures: totalCaptures,
      checks: totalChecks,
      tacticalMoments: totalTactics,
      trades: totalTrades,
      bookMoves: bookMoves.length,
      format: collection.errors.length ? 'partial' : 'complete'
    },
    errors: collection.errors,
    games: collection.games
  };
}

export function analyzePositionProfile(chess, analysis = {}, existingProfile = {}) {
  const legalMoves = chess.moves({ verbose: true });
  const totalMoves = legalMoves.length || 1;
  const captures = legalMoves.filter((move) => move.captured).length;
  const checks = legalMoves.filter((move) => move.san.includes('+') || move.san.includes('#')).length;
  const centerMoves = legalMoves.filter((move) => ['d', 'e'].includes(move.to[0]) && ['4', '5'].includes(move.to[1])).length;
  const evalCp = Number(analysis.evalCp) || 0;
  const candidates = Array.isArray(analysis.candidates) ? analysis.candidates : [];
  const stats = {
    aggressiveness: Number(clamp(0.28 + (checks / totalMoves) * 0.9 + (captures / totalMoves) * 0.8 + Math.abs(evalCp) / 2000).toFixed(2)),
    tradePreference: Number(clamp(0.15 + (captures / totalMoves) * 1.1).toFixed(2)),
    blunderRate: Number(clamp(0.05 + candidates.length * 0.008).toFixed(2)),
    tacticalSharpness: Number(clamp(0.32 + (captures / totalMoves) * 0.9 + (checks / totalMoves) * 0.8 + (centerMoves / totalMoves) * 0.3).toFixed(2))
  };
  const fen = chess.fen();
  return {
    ...structuredClone(existingProfile),
    id: existingProfile.id || 'position-dna',
    name: existingProfile.name || 'Pozisyon DNA',
    title: 'Pozisyon analizinden çıkarılan yerel profil',
    titleEn: 'Local profile from position analysis',
    tagline: `${fen.slice(0, 26)}… konumunun analiz izi`,
    taglineEn: `Analysis trace of position ${fen.slice(0, 26)}…`,
    source: 'local:position-analysis',
    analyzedGames: 1,
    analyzedPlies: chess.history().length,
    importedAt: new Date().toISOString(),
    fen,
    stats,
    openingFingerprint: [],
    moveFingerprint: candidates.slice(0, 5).map((candidate, index) => ({
      key: `candidate-${index + 1}`,
      move: candidate.san,
      ply: index + 1,
      count: 1
    })),
    analysisNotes: {
      engine: analysis.engine || 'local-fallback',
      evalCp,
      bestMove: analysis.bestMove || '—',
      candidates: candidates.slice(0, 5).map((candidate) => candidate.san),
      format: 'position'
    },
    errors: []
  };
}
