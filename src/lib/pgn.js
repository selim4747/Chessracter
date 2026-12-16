import { Chess } from 'chess.js';
import { t } from './i18n.js';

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
  const summary = t(collection.games.length === 1 ? 'pgn.summaryOne' : 'pgn.summary', { games: collection.games.length, plies });
  return collection.truncated ? `${summary}${t('pgn.summaryTruncated', { max: collection.maxGames })}` : summary;
}

// Builds a PGN of the live match, including the moves played by the bot.
export function buildGamePgn(moves = [], { white = 'Player', black = 'Bot', event = 'Chessracter live match', date = new Date() } = {}) {
  const chess = new Chess();
  for (const move of moves) {
    try {
      chess.move({ from: move.from, to: move.to, promotion: move.promotion || 'q' });
    } catch {
      break;
    }
  }
  const iso = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  const dateTag = `${iso.getUTCFullYear()}.${String(iso.getUTCMonth() + 1).padStart(2, '0')}.${String(iso.getUTCDate()).padStart(2, '0')}`;
  const result = chess.isCheckmate() ? (chess.turn() === 'w' ? '0-1' : '1-0') : chess.isDraw() || chess.isStalemate() ? '1/2-1/2' : '*';
  chess.header('Event', event, 'Site', 'Chessracter', 'Date', dateTag, 'White', white, 'Black', black, 'Result', result);
  return chess.pgn();
}
