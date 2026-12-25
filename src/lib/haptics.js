// Tactile haptic feedback patterns via Vibration API (safe no-op on desktop/unsupported platforms).

export const HAPTIC_PATTERNS = {
  select: 8,
  move: 12,
  capture: [18, 28, 22],
  check: [25, 35, 45],
  castle: [15, 25, 15],
  promotion: [20, 25, 20, 25, 40],
  gameover: [45, 40, 70],
  draw: [25, 35, 25]
};

export function hapticForMove(move = {}) {
  const flags = String(move.flags || '');
  const san = String(move.san || '');
  if (move.promotion || san.includes('=')) return 'promotion';
  if (san.includes('+') || san.includes('#')) return 'check';
  if (flags.includes('k') || flags.includes('q') || san.startsWith('O-O')) return 'castle';
  if (move.captured || san.includes('x')) return 'capture';
  return 'move';
}

export function hapticForGameOver(chess) {
  return chess?.isDraw?.() || chess?.isStalemate?.() ? 'draw' : 'gameover';
}

export function triggerHaptic(kind = 'move', { vibrateImpl } = {}) {
  const pattern = HAPTIC_PATTERNS[kind] ?? HAPTIC_PATTERNS.move;
  const vibrate = typeof vibrateImpl === 'function'
    ? vibrateImpl
    : (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'
      ? navigator.vibrate.bind(navigator)
      : null);
  if (!vibrate) return false;
  try {
    vibrate(pattern);
    return true;
  } catch {
    return false;
  }
}
