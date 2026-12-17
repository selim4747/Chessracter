const TONES = {
  move: [[420, 0.04, 0.06]],
  capture: [[210, 0.045, 0.11], [160, 0.07, 0.12]],
  check: [[660, 0.045, 0.08], [880, 0.08, 0.07]],
  castle: [[330, 0.04, 0.07], [440, 0.05, 0.07]],
  promotion: [[523, 0.05, 0.07], [659, 0.06, 0.07], [784, 0.1, 0.07]],
  gameover: [[392, 0.08, 0.09], [294, 0.16, 0.1]],
  draw: [[330, 0.1, 0.08], [330, 0.1, 0.08]]
};

export function soundForMove(move = {}) {
  const flags = String(move.flags || '');
  const san = String(move.san || '');
  if (move.promotion || san.includes('=')) return 'promotion';
  if (san.includes('+') || san.includes('#')) return 'check';
  if (flags.includes('k') || flags.includes('q') || san.startsWith('O-O')) return 'castle';
  if (move.captured || san.includes('x')) return 'capture';
  return 'move';
}

export function soundForGameOver(chess) {
  return chess?.isDraw?.() || chess?.isStalemate?.() ? 'draw' : 'gameover';
}

let audioContext = null;

export function playSound(kind) {
  const tones = TONES[kind] || TONES.move;
  if (typeof window === 'undefined') return false;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return false;
  try {
    if (!audioContext) audioContext = new AudioCtor();
    if (audioContext.state === 'suspended') audioContext.resume?.();
    let offset = 0;
    for (const [frequency, duration, volume] of tones) {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = kind === 'capture' || kind === 'gameover' ? 'triangle' : 'sine';
      oscillator.frequency.value = frequency;
      const start = audioContext.currentTime + offset;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.02);
      offset += duration * 0.65;
    }
    return true;
  } catch {
    return false;
  }
}
