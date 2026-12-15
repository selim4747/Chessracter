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

function computeGameSignals(game) {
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
    if (move.captured) {
      captures += 1;
      const capturedValue = materialValue({ type: move.captured });
      materialSwing += capturedValue;
      if (previousCaptureValue && Math.abs(previousCaptureValue - capturedValue) <= 1) trades += 1;
      previousCaptureValue = capturedValue;
    }
    if (before?.type === 'p') pawnMoves += 1;
    if (move.san.includes('+') || move.san.includes('#')) checks += 1;
    if (move.to[0] === 'd' || move.to[0] === 'e') centerMoves += 1;
    if (move.san.includes('x') || move.san.includes('+') || move.san.includes('#') || /[NBRQ]h?[1-8]/.test(move.san)) tacticalMoments += 1;
    if (move.san.includes('?')) annotatedBlunders += 1;
    chess.move(move);
    moves.push(move);
  }

  return { moves, captures, checks, pawnMoves, tacticalMoments, trades, centerMoves, annotatedBlunders, materialSwing };
}

export function analyzePgn(pgnText, existingProfile = {}) {
  const collection = parsePgnCollection(pgnText);
  const signals = collection.games.map(computeGameSignals);
  const totalMoves = signals.reduce((sum, signal) => sum + signal.moves.length, 0) || 1;
  const totalGames = collection.games.length || 1;
  const totalCaptures = signals.reduce((sum, signal) => sum + signal.captures, 0);
  const totalChecks = signals.reduce((sum, signal) => sum + signal.checks, 0);
  const totalTactics = signals.reduce((sum, signal) => sum + signal.tacticalMoments, 0);
  const totalTrades = signals.reduce((sum, signal) => sum + signal.trades, 0);
  const totalCenter = signals.reduce((sum, signal) => sum + signal.centerMoves, 0);
  const openingCounts = new Map();
  const fingerprint = new Map();

  for (const game of collection.games) {
    const opening = detectOpening(game.moves);
    openingCounts.set(opening, (openingCounts.get(opening) || 0) + 1);
    game.moves.slice(0, 12).forEach((move, index) => {
      const key = `${index + 1}:${move.from}-${move.to}`;
      const current = fingerprint.get(key) || { key, move: move.san, ply: index + 1, count: 0 };
      current.count += 1;
      fingerprint.set(key, current);
    });
  }

  const topOpenings = [...openingCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([opening, count]) => ({ opening, count, weight: Number((count / totalGames).toFixed(2)) }));

  const base = existingProfile.stats || {};
  const stats = {
    aggressiveness: Number(clamp(0.24 + (totalChecks / totalMoves) * 2.8 + (totalCenter / totalMoves) * 0.35 + (totalCaptures / totalMoves) * 0.22).toFixed(2)),
    tradePreference: Number(clamp(0.1 + (totalTrades / Math.max(totalCaptures, 1)) * 0.75 + (totalCaptures / totalMoves) * 0.12).toFixed(2)),
    blunderRate: Number(clamp(0.03 + signals.reduce((sum, signal) => sum + signal.annotatedBlunders, 0) / totalMoves * 2.5).toFixed(2)),
    tacticalSharpness: Number(clamp(0.3 + (totalTactics / totalMoves) * 1.15 + (totalChecks / totalMoves) * 0.9).toFixed(2))
  };

  return {
    ...structuredClone(existingProfile),
    id: existingProfile.id || 'imported-dna',
    name: existingProfile.name || 'Imported DNA',
    title: 'PGN’den çıkarılan yerel profil',
    tagline: `${collection.games.length} maçın açılış ve taktik izi`,
    source: 'local:pgn-analysis',
    analyzedGames: collection.games.length,
    analyzedPlies: totalMoves,
    importedAt: new Date().toISOString(),
    stats: { ...base, ...stats },
    openingFingerprint: topOpenings,
    moveFingerprint: [...fingerprint.values()].sort((a, b) => b.count - a.count).slice(0, 8),
    analysisNotes: {
      engine: 'local-heuristic-v0.1',
      captures: totalCaptures,
      checks: totalChecks,
      tacticalMoments: totalTactics,
      trades: totalTrades,
      format: collection.errors.length ? 'partial' : 'complete'
    },
    errors: collection.errors,
    games: collection.games
  };
}
