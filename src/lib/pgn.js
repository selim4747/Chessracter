import { Chess } from 'chess.js';

export const SAMPLE_PGN = `[Event "Chessracter sample"]
[Site "Local Lab"]
[Date "2026.01.01"]
[Round "1"]
[White "Vera Vortex"]
[Black "Milo Quietus"]
[Result "1-0"]

1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7 1-0`;

function splitGames(pgnText) {
  const normalized = pgnText.replace(/\r/g, '').trim();
  if (!normalized) return [];
  const chunks = normalized.split(/\n(?=\[Event\s)/g).map((chunk) => chunk.trim()).filter(Boolean);
  return chunks.length ? chunks : [normalized];
}

export function parsePgnCollection(pgnText, maxGames = 100) {
  const games = [];
  const errors = [];
  const chunks = splitGames(pgnText);
  const truncated = chunks.length > maxGames;
  for (const [index, raw] of chunks.slice(0, maxGames).entries()) {
    try {
      const chess = new Chess();
      const loaded = chess.loadPgn(raw, { strict: false });
      if (loaded === false) throw new Error('PGN okunamadı');
      const verbose = chess.history({ verbose: true });
      games.push({
        index: index + 1,
        headers: chess.header(),
        raw,
        moves: verbose,
        result: chess.header().Result || '*',
        plyCount: verbose.length,
        finalFen: chess.fen()
      });
    } catch (error) {
      errors.push({ index: index + 1, message: error.message || 'Bilinmeyen PGN hatası' });
    }
  }
  return { games, errors, truncated, totalDetected: chunks.length, maxGames };
}

export function formatPgnSummary(collection) {
  const plies = collection.games.reduce((sum, game) => sum + game.plyCount, 0);
  return `${collection.games.length} oyun · ${plies} yarım hamle${collection.truncated ? ` · ilk ${collection.maxGames} işlendi` : ''}`;
}
