import { Chess } from 'chess.js';

export const ACCENT_SWATCHES = [
  '#f4b860', '#8bbcc8', '#7aa6c2', '#8ebd9d',
  '#d87968', '#b58fd6', '#e69b5c', '#c5d1d8'
];

function clamp01(value, fallback = 0.5) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(1, Math.max(0, Number(n.toFixed(2)))) : fallback;
}

export function isValidHexColor(value = '') {
  return /^#[0-9a-fA-F]{6}$/.test(String(value || '').trim());
}

export function parsePlayFromInput(rawInput = '') {
  const text = String(rawInput || '').trim();
  if (!text) return { error: 'training.emptyInput' };

  const singleLine = text.replace(/\s+/g, ' ').trim();
  const fields = singleLine.split(' ');
  const looksLikeFen = !text.includes('\n') && fields.length >= 4 && fields.length <= 6 && fields[0].includes('/');

  if (looksLikeFen) {
    try {
      const fenCandidate = fields.length === 4 ? `${singleLine} 0 1` : singleLine;
      const chess = new Chess(fenCandidate);
      if (chess.isGameOver()) return { error: 'training.gameOver' };
      return {
        error: null,
        kind: 'fen',
        fen: chess.fen(),
        startFen: chess.fen(),
        turn: chess.turn(),
        moves: [],
        chess
      };
    } catch {
      return { error: 'training.invalidInput' };
    }
  }

  try {
    const chess = new Chess();
    const loaded = chess.loadPgn(text, { strict: false });
    if (loaded === false) return { error: 'training.invalidInput' };
    const moves = chess.history({ verbose: true });
    const headerFen = chess.header?.()?.FEN || null;
    if (!moves.length && !headerFen) return { error: 'training.invalidInput' };
    if (chess.isGameOver()) return { error: 'training.gameOver' };
    return {
      error: null,
      kind: 'pgn',
      fen: chess.fen(),
      startFen: headerFen,
      turn: chess.turn(),
      moves,
      chess
    };
  } catch {
    return { error: 'training.invalidInput' };
  }
}

export function buildMistakePuzzle(
  moves = [],
  plyIndex = 0,
  { bestMove = '', grade = 'mistake', startFen = null } = {}
) {
  const index = Number(plyIndex);
  if (!Array.isArray(moves) || !Number.isInteger(index) || index < 0 || index >= moves.length) {
    return null;
  }
  const bestSan = String(bestMove || '').trim();
  if (!bestSan || bestSan === '—') return null;

  const replay = startFen ? new Chess(startFen) : new Chess();
  for (let i = 0; i < index; i += 1) {
    const m = moves[i];
    try {
      replay.move({ from: m.from, to: m.to, promotion: m.promotion || 'q' });
    } catch {
      return null;
    }
  }

  const fen = replay.fen();
  const playedSan = moves[index]?.san || '';
  if (playedSan === bestSan) return null;

  const probe = new Chess(fen);
  let solvedMove = null;
  try {
    solvedMove = probe.move(bestSan);
  } catch {
    return null;
  }
  if (!solvedMove) return null;

  return {
    plyIndex: index,
    moveNumber: Math.floor(index / 2) + 1,
    color: replay.turn(),
    fen,
    playedSan,
    bestSan: solvedMove.san,
    solution: {
      from: solvedMove.from,
      to: solvedMove.to,
      promotion: solvedMove.promotion || '',
      san: solvedMove.san
    },
    grade,
    attempts: 0,
    status: 'active',
    hintShown: false,
    lastTrySan: ''
  };
}

export function evaluatePuzzleAttempt(puzzle, move) {
  if (!puzzle?.solution || !move) return { solved: false, triedSan: '' };
  const exactCoords =
    move.from === puzzle.solution.from &&
    move.to === puzzle.solution.to &&
    (move.promotion || '') === (puzzle.solution.promotion || '');
  const exactSan = Boolean(move.san && puzzle.bestSan && move.san === puzzle.bestSan);
  return {
    solved: exactCoords || exactSan,
    triedSan: move.san || `${move.from}-${move.to}`
  };
}

export function applyCharacterEdits(pack, edits = {}, { presetDialogues = null } = {}) {
  const baseProfile = structuredClone(pack?.profile || {});
  const baseDialogues = structuredClone(pack?.dialogues || []);

  const name = String(edits.name ?? baseProfile.name ?? 'Custom DNA').trim().slice(0, 40) || baseProfile.name || 'Custom DNA';
  const title = String(edits.title ?? baseProfile.title ?? '').trim().slice(0, 70);
  const tagline = String(edits.tagline ?? baseProfile.tagline ?? '').trim().slice(0, 140);
  const accent = isValidHexColor(edits.accent) ? edits.accent.trim() : (baseProfile.accent || '#7aa6c2');

  const prevStats = baseProfile.stats || {};
  const stats = {
    aggressiveness: clamp01(edits.aggressiveness ?? prevStats.aggressiveness, 0.5),
    tradePreference: clamp01(edits.tradePreference ?? prevStats.tradePreference, 0.5),
    blunderRate: clamp01(edits.blunderRate ?? prevStats.blunderRate, 0.05),
    tacticalSharpness: clamp01(edits.tacticalSharpness ?? prevStats.tacticalSharpness, 0.5)
  };

  let dialogues = baseDialogues;
  if (Array.isArray(presetDialogues)) {
    const customLines = baseDialogues.filter((item) => item?.id?.startsWith('custom-'));
    dialogues = [...structuredClone(presetDialogues), ...customLines];
  }

  const nextProfile = {
    ...baseProfile,
    name,
    accent,
    title: title || baseProfile.title || 'Özel karakter DNA’sı',
    titleEn: title || baseProfile.titleEn || 'Custom character DNA',
    tagline: tagline || baseProfile.tagline || '',
    taglineEn: tagline || baseProfile.taglineEn || '',
    archetype: stats.aggressiveness >= 0.6 ? 'aggressive' : 'cautious',
    stats,
    updatedAt: new Date().toISOString()
  };

  return { profile: nextProfile, dialogues };
}
