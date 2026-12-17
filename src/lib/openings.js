// Small lookup table of common openings. Names come from the character DNA opening fingerprints.
const OPENINGS = {
  'Sicilian Defense': { eco: 'B20-B99', description: 'Sharp, asymmetrical counterplay for Black.' },
  'Italian Game': { eco: 'C50-C54', description: 'Classical center control and quick development.' },
  'Ruy Lopez': { eco: 'C60-C99', description: 'Long-term pressure on the center and e5 pawn.' },
  'French Defense': { eco: 'C00-C19', description: 'Solid pawn chain with counterplay on the queenside.' },
  'Caro-Kann Defense': { eco: 'B10-B19', description: 'Solid structure and a safe king.' },
  'Queen\'s Gambit': { eco: 'D06-D69', description: 'Central pawn tension and piece activity.' },
  'King\'s Indian Defense': { eco: 'E60-E99', description: 'Hypermodern counterattack against White\'s center.' },
  'English Opening': { eco: 'A10-A39', description: 'Flexible flank play and transpositions.' },
  'Scandinavian Defense': { eco: 'B01', description: 'Early queen activity and simple plans.' },
  'Pirc Defense': { eco: 'B07-B09', description: 'Hypermodern setup with a fianchettoed bishop.' }
};

export function lookupOpening(name) {
  if (!name) return null;
  const key = String(name).trim().toLowerCase();
  for (const [opening, info] of Object.entries(OPENINGS)) {
    if (opening.toLowerCase() === key) return { opening, ...info };
  }
  // Partial match fallback.
  for (const [opening, info] of Object.entries(OPENINGS)) {
    if (opening.toLowerCase().includes(key) || key.includes(opening.toLowerCase())) return { opening, ...info };
  }
  return null;
}
