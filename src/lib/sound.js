// Realistic wooden chess piece sound synthesizer using pure Web Audio API (zero external audio files).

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
let noiseBuffer = null;

function getNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const length = Math.floor(ctx.sampleRate * 0.08);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    const decay = Math.exp(-i / (ctx.sampleRate * 0.014));
    data[i] = (Math.random() * 2 - 1) * decay;
  }
  noiseBuffer = buffer;
  return buffer;
}

function playWoodTap(ctx, startTime, {
  bodyStartHz = 230,
  bodyEndHz = 88,
  clickHz = 1150,
  clickQ = 2.4,
  bodyGain = 0.22,
  clickGain = 0.16,
  duration = 0.055
} = {}) {
  const osc = ctx.createOscillator();
  const bodyEnv = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(bodyStartHz, startTime);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, bodyEndHz), startTime + duration);
  bodyEnv.gain.setValueAtTime(0.0001, startTime);
  bodyEnv.gain.linearRampToValueAtTime(bodyGain, startTime + 0.003);
  bodyEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.015);
  osc.connect(bodyEnv);
  bodyEnv.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);

  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(clickHz, startTime);
  filter.Q.setValueAtTime(clickQ, startTime);
  const clickEnv = ctx.createGain();
  clickEnv.gain.setValueAtTime(0.0001, startTime);
  clickEnv.gain.linearRampToValueAtTime(clickGain, startTime + 0.002);
  clickEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.032);
  noise.connect(filter);
  filter.connect(clickEnv);
  clickEnv.connect(ctx.destination);
  noise.start(startTime);
  noise.stop(startTime + 0.045);
}

function playTone(ctx, startTime, { freq = 520, duration = 0.09, gain = 0.05, type = 'sine' } = {}) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(gain, startTime + 0.006);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  osc.connect(env);
  env.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.015);
}

export function playSound(kind = 'move') {
  if (typeof window === 'undefined') return false;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return false;
  try {
    if (!audioContext) audioContext = new AudioCtor();
    if (audioContext.state === 'suspended') audioContext.resume?.();
    const now = audioContext.currentTime + 0.004;

    if (kind === 'capture') {
      playWoodTap(audioContext, now, { bodyStartHz: 320, bodyEndHz: 135, clickHz: 1650, clickQ: 2.0, bodyGain: 0.18, clickGain: 0.22, duration: 0.04 });
      playWoodTap(audioContext, now + 0.028, { bodyStartHz: 195, bodyEndHz: 72, clickHz: 950, clickQ: 2.2, bodyGain: 0.28, clickGain: 0.16, duration: 0.068 });
    } else if (kind === 'castle') {
      playWoodTap(audioContext, now, { bodyStartHz: 220, bodyEndHz: 86, clickHz: 1100, bodyGain: 0.22, clickGain: 0.15, duration: 0.05 });
      playWoodTap(audioContext, now + 0.095, { bodyStartHz: 265, bodyEndHz: 102, clickHz: 1320, bodyGain: 0.20, clickGain: 0.16, duration: 0.05 });
    } else if (kind === 'check') {
      playWoodTap(audioContext, now, { bodyStartHz: 270, bodyEndHz: 105, clickHz: 1500, bodyGain: 0.24, clickGain: 0.20, duration: 0.055 });
      playTone(audioContext, now + 0.012, { freq: 740, duration: 0.095, gain: 0.045, type: 'triangle' });
      playTone(audioContext, now + 0.055, { freq: 988, duration: 0.11, gain: 0.038, type: 'sine' });
    } else if (kind === 'promotion') {
      playWoodTap(audioContext, now, { bodyStartHz: 240, bodyEndHz: 95, clickHz: 1280, bodyGain: 0.22, clickGain: 0.16, duration: 0.05 });
      playTone(audioContext, now + 0.03, { freq: 523.25, duration: 0.09, gain: 0.05, type: 'triangle' });
      playTone(audioContext, now + 0.09, { freq: 659.25, duration: 0.10, gain: 0.05, type: 'triangle' });
      playTone(audioContext, now + 0.155, { freq: 783.99, duration: 0.15, gain: 0.055, type: 'sine' });
    } else if (kind === 'gameover') {
      playWoodTap(audioContext, now, { bodyStartHz: 185, bodyEndHz: 68, clickHz: 880, bodyGain: 0.25, clickGain: 0.14, duration: 0.075 });
      playTone(audioContext, now + 0.04, { freq: 392, duration: 0.16, gain: 0.055, type: 'triangle' });
      playTone(audioContext, now + 0.14, { freq: 293.66, duration: 0.24, gain: 0.06, type: 'triangle' });
    } else if (kind === 'draw') {
      playWoodTap(audioContext, now, { bodyStartHz: 210, bodyEndHz: 85, clickHz: 1050, bodyGain: 0.18, clickGain: 0.12, duration: 0.05 });
      playTone(audioContext, now + 0.05, { freq: 349.23, duration: 0.12, gain: 0.045, type: 'sine' });
      playTone(audioContext, now + 0.15, { freq: 349.23, duration: 0.14, gain: 0.04, type: 'sine' });
    } else {
      playWoodTap(audioContext, now, { bodyStartHz: 235, bodyEndHz: 90, clickHz: 1180, bodyGain: 0.22, clickGain: 0.15, duration: 0.052 });
    }
    return true;
  } catch {
    return false;
  }
}
