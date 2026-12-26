import { Chess } from 'chess.js';

const FALLBACK_DRILL_LINES = [
  { id: 'core-d4-c3', opening: "Queen's Pawn Pyramid (d4-c3-Nf3)", playerSide: 'w', moves: ['d4', 'd5', 'c3', 'Nf6', 'Nf3', 'e6', 'Bf4'] },
  { id: 'core-f6-refute', opening: 'Damiano Signature (e5-f6-Qe7)', playerSide: 'b', moves: ['e4', 'e5', 'Nf3', 'f6', 'Nxe5', 'Qe7', 'Nf3', 'Qxe4+'] },
  { id: 'core-italian', opening: 'Italian Game', playerSide: 'w', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3'] },
  { id: 'core-scandi', opening: 'Scandinavian Raid', playerSide: 'b', moves: ['e4', 'd5', 'exd5', 'Nf6', 'd4', 'Bg4'] }
];

function validateSanSequence(tokens = []) {
  const chess = new Chess();
  const valid = [];
  for (const raw of tokens) {
    const san = String(raw || '').trim();
    if (!san) continue;
    try {
      const mv = chess.move(san);
      if (!mv) break;
      valid.push({
        san: mv.san,
        from: mv.from,
        to: mv.to,
        promotion: mv.promotion || '',
        color: mv.color
      });
    } catch {
      break;
    }
  }
  return valid;
}

export function extractDrillLines(profile = {}, { side = 'both' } = {}) {
  const collected = [];
  const seen = new Set();

  const tryAdd = (id, opening, rawMoves, playerSide) => {
    const tokens = (Array.isArray(rawMoves) ? rawMoves : [])
      .flatMap((chunk) => String(chunk || '').trim().split(/\s+/))
      .filter(Boolean);
    const validated = validateSanSequence(tokens);
    if (validated.length < 3) return;
    const key = `${playerSide}:${validated.map((m) => m.san).join(' ')}`;
    if (seen.has(key)) return;
    seen.add(key);
    collected.push({
      id,
      opening: opening || 'Opening Line',
      playerSide: playerSide === 'b' ? 'b' : 'w',
      moves: validated
    });
  };

  const fp = Array.isArray(profile?.openingFingerprint) ? profile.openingFingerprint : [];
  fp.forEach((entry, idx) => {
    const pSide = entry?.playerSide === 'b' ? 'b' : (entry?.playerSide === 'w' ? 'w' : (idx % 2 === 0 ? 'w' : 'b'));
    tryAdd(`fp-${idx}`, entry?.opening, entry?.moves, pSide);
  });

  for (const fb of FALLBACK_DRILL_LINES) {
    if (collected.length >= 6) break;
    tryAdd(fb.id, fb.opening, fb.moves, fb.playerSide);
  }

  if (side === 'w' || side === 'b') {
    const filtered = collected.filter((line) => line.playerSide === side);
    if (filtered.length) return filtered;
  }
  return collected;
}

export function createDrillSession(profile = {}, { side = 'both', lineIndex = 0 } = {}) {
  const lines = extractDrillLines(profile, { side });
  const safeIndex = lines.length ? ((lineIndex % lines.length) + lines.length) % lines.length : 0;
  return {
    active: true,
    sidePref: ['both', 'w', 'b'].includes(side) ? side : 'both',
    lines,
    lineIndex: safeIndex,
    ply: 0,
    streak: 0,
    completed: 0,
    mistakes: 0,
    status: 'active',
    lastWrongSan: '',
    hintShown: false
  };
}

export function currentDrillLine(session) {
  if (!session?.active || !Array.isArray(session.lines)) return null;
  return session.lines[session.lineIndex] || null;
}

export function getExpectedDrillMove(session) {
  const line = currentDrillLine(session);
  if (!line || session.ply >= line.moves.length) return null;
  return line.moves[session.ply];
}

export function evaluateDrillMove(session, playedMove) {
  const expected = getExpectedDrillMove(session);
  if (!expected || !playedMove) return { correct: false, finished: false, expected: null };

  const matchCoords =
    playedMove.from === expected.from &&
    playedMove.to === expected.to &&
    (playedMove.promotion || '') === (expected.promotion || '');
  const matchSan = Boolean(playedMove.san && playedMove.san === expected.san);
  const correct = matchCoords || matchSan;

  if (!correct) {
    session.mistakes += 1;
    session.streak = 0;
    session.lastWrongSan = playedMove.san || `${playedMove.from}-${playedMove.to}`;
    return { correct: false, finished: false, expected };
  }

  session.ply += 1;
  session.streak += 1;
  session.lastWrongSan = '';
  session.hintShown = false;

  const line = currentDrillLine(session);
  const finished = Boolean(line && session.ply >= line.moves.length);
  if (finished) {
    session.status = 'line_done';
    session.completed += 1;
  }
  return { correct: true, finished, expected };
}
