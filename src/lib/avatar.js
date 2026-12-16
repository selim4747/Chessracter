function safeAccent(accent) {
  return /^#[0-9a-fA-F]{3,8}$/.test(String(accent || '')) ? accent : '#a8a8a8';
}

// Small deterministic avatar portrait for a character. It uses the profile id as seed,
// the accent color and the game mood (face changes with the mood).
export function avatarSvg(profile = {}, { size = 44, mood = 'focused' } = {}) {
  const accent = safeAccent(profile.accent);
  const seed = [...String(profile.id || profile.name || 'bot')].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 9973, 7);
  const hair = seed % 3;
  const aggressive = (profile.stats?.aggressiveness ?? 0.5) >= 0.6;
  const happy = ['confident', 'cocky'].includes(mood);
  const annoyed = ['tilted', 'panicked'].includes(mood);
  const mouth = annoyed ? 'M14 30 Q22 25 30 30' : happy ? 'M14 28 Q22 35 30 28' : 'M15 30 H29';
  const brows = annoyed || aggressive ? 'M13 18 L19 20 M31 18 L25 20' : 'M13 19 H19 M25 19 H31';
  const hairShape = hair === 0
    ? `<path d="M11 18 Q11 6 22 6 Q33 6 33 18 Q28 12 22 12 Q16 12 11 18 Z" fill="${accent}"/>`
    : hair === 1
      ? `<path d="M10 17 Q22 2 34 17 L34 19 L10 19 Z" fill="${accent}"/><rect x="10" y="17" width="24" height="3" fill="#1a1f24" opacity=".55"/>`
      : `<path d="M10 19 Q9 5 20 7 Q22 2 27 7 Q36 5 34 19 Q29 11 22 13 Q15 11 10 19 Z" fill="${accent}"/>`;
  return `<svg class="bot-avatar" width="${size}" height="${size}" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><circle cx="22" cy="22" r="22" fill="#1b232a"/><circle cx="22" cy="22" r="21" fill="none" stroke="${accent}" stroke-opacity=".55" stroke-width="1.5"/><path d="M8 44 Q9 32 22 32 Q35 32 36 44 Z" fill="${accent}" fill-opacity=".8"/><circle cx="22" cy="21" r="11" fill="#e9e4d8"/>${hairShape}<circle cx="17.5" cy="22.5" r="1.5" fill="#23282c"/><circle cx="26.5" cy="22.5" r="1.5" fill="#23282c"/><path d="${brows}" fill="none" stroke="#2a2f33" stroke-width="1.6" stroke-linecap="round"/><path d="${mouth}" fill="none" stroke="#2a2f33" stroke-width="1.6" stroke-linecap="round"/></svg>`;
}
