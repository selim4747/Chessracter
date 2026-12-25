// Optional Text-to-Speech (Web Speech API) for reading character dialogue lines aloud.

export function isTtsSupported(speech = globalThis.speechSynthesis) {
  return Boolean(speech && typeof speech.speak === 'function' && typeof globalThis.SpeechSynthesisUtterance === 'function');
}

export function voiceProfileForCharacter(profile = {}, mood = 'focused') {
  const aggression = Number(profile?.stats?.aggressiveness ?? 0.5);
  let rate = aggression >= 0.65 ? 1.06 : aggression <= 0.4 ? 0.96 : 1.0;
  let pitch = aggression >= 0.65 ? 1.04 : 0.95;
  if (mood === 'panicked' || mood === 'tilted') rate += 0.06;
  if (mood === 'sarcastic') pitch -= 0.05;
  if (mood === 'cocky') pitch += 0.04;
  return {
    rate: Number(Math.max(0.8, Math.min(1.25, rate)).toFixed(2)),
    pitch: Number(Math.max(0.75, Math.min(1.25, pitch)).toFixed(2))
  };
}

export function stopSpeaking(speech = globalThis.speechSynthesis) {
  try {
    speech?.cancel?.();
  } catch {
    /* ignore */
  }
}

export function speakDialogue(
  text,
  {
    lang = 'tr',
    profile = null,
    mood = 'focused',
    speech = globalThis.speechSynthesis,
    UtteranceCtor = globalThis.SpeechSynthesisUtterance
  } = {}
) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean || !speech || typeof speech.speak !== 'function' || typeof UtteranceCtor !== 'function') {
    return false;
  }
  try {
    speech.cancel?.();
    const utterance = new UtteranceCtor(clean);
    const targetLang = lang === 'en' ? 'en-US' : 'tr-TR';
    utterance.lang = targetLang;
    const tuning = voiceProfileForCharacter(profile || {}, mood);
    utterance.rate = tuning.rate;
    utterance.pitch = tuning.pitch;
    const voices = typeof speech.getVoices === 'function' ? speech.getVoices() : [];
    const prefix = targetLang.slice(0, 2).toLowerCase();
    const match = Array.isArray(voices)
      ? voices.find((v) => String(v?.lang || '').toLowerCase().startsWith(prefix))
      : null;
    if (match) utterance.voice = match;
    speech.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
