// Comprehensive 55+ ECO opening book used by both PGN DNA analysis and live game detection.
// Main opening names preserve backward compatibility with character dialogue rules (e.g. 'Sicilian Defense', 'Italian Game').

export const OPENING_BOOK = [
  // Open Games (1. e4 e5)
  { eco: 'C51-C52', opening: 'Evans Gambit', prefix: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4', description: 'Romantic wing gambit sacrificing a pawn for rapid development.' },
  { eco: 'C57-C59', opening: 'Two Knights Defense', prefix: 'e4 e5 Nf3 Nc6 Bc4 Nf6', description: 'Sharp counterattacking reply to the Italian Bishop.' },
  { eco: 'C50-C54', opening: 'Italian Game', prefix: 'e4 e5 Nf3 Nc6 Bc4', description: 'Classical center control and quick kingside development.' },
  { eco: 'C60-C99', opening: 'Ruy Lopez', prefix: 'e4 e5 Nf3 Nc6 Bb5', description: 'Long-term strategic pressure on the center and e5 pawn.' },
  { eco: 'C45', opening: 'Scotch Game', prefix: 'e4 e5 Nf3 Nc6 d4', description: 'Immediate central tension opening lines for active pieces.' },
  { eco: 'C47-C49', opening: 'Four Knights Game', prefix: 'e4 e5 Nf3 Nc6 Nc3 Nf6', description: 'Solid, symmetrical classical development.' },
  { eco: 'C44', opening: 'Ponziani Opening', prefix: 'e4 e5 Nf3 Nc6 c3', description: 'Unusual preparation for a strong d4 central push.' },
  { eco: 'C42-C43', opening: "Petrov's Defense", prefix: 'e4 e5 Nf3 Nf6', description: 'Resilient counterattack on White’s e4 pawn.' },
  { eco: 'C41', opening: 'Philidor Defense', prefix: 'e4 e5 Nf3 d6', description: 'Compact pawn structure aiming for solid counterplay.' },
  { eco: 'C40', opening: 'Latvian Gambit', prefix: 'e4 e5 Nf3 f5', description: 'Wild, aggressive counter-gambit on move two.' },
  { eco: 'C40', opening: 'Elephant Gambit', prefix: 'e4 e5 Nf3 d5', description: 'Provocative central gambit seeking tactical chaos.' },
  { eco: 'C25-C29', opening: 'Vienna Game', prefix: 'e4 e5 Nc3', description: 'Flexible setup delaying Nf3 to prepare f4 attacks.' },
  { eco: 'C30-C39', opening: "King's Gambit", prefix: 'e4 e5 f4', description: 'Fearless flank sacrifice for central domination and open f-file.' },
  { eco: 'C23-C24', opening: "Bishop's Opening", prefix: 'e4 e5 Bc4', description: 'Direct pressure on f7 while keeping the f-pawn free.' },
  { eco: 'C21', opening: 'Danish Gambit', prefix: 'e4 e5 d4 exd4 c3', description: 'Double-pawn sacrifice for blistering bishop diagonals.' },
  { eco: 'C21-C22', opening: 'Center Game', prefix: 'e4 e5 d4 exd4 Qxd4', description: 'Immediate central confrontation with an early queen sortie.' },
  { eco: 'C20', opening: 'Wayward Queen Attack', prefix: 'e4 e5 Qh5', description: 'Early queen pressure targeting e5 and f7.' },

  // Semi-Open Games (1. e4, Black avoids 1...e5)
  { eco: 'B20-B99', opening: 'Sicilian Defense', prefix: 'e4 c5', description: 'Sharp, asymmetrical counterplay fighting for the d4 square.' },
  { eco: 'C00-C19', opening: 'French Defense', prefix: 'e4 e6', description: 'Solid pawn chain with counterplay against White’s center.' },
  { eco: 'B10-B19', opening: 'Caro-Kann Defense', prefix: 'e4 c6', description: 'Sturdy pawn structure and a safe endgame profile.' },
  { eco: 'B01', opening: 'Scandinavian Defense', prefix: 'e4 d5', description: 'Immediate challenge to the e4 pawn and open files.' },
  { eco: 'B07-B09', opening: 'Pirc Defense', prefix: 'e4 d6 d4 Nf6', description: 'Hypermodern setup allowing a broad center to counterattack later.' },
  { eco: 'B06', opening: 'Modern Defense', prefix: 'e4 g6', description: 'Flexible fianchetto delaying knight development.' },
  { eco: 'B02-B05', opening: "Alekhine's Defense", prefix: 'e4 Nf6', description: 'Provoking White’s central pawns forward to undermine them.' },
  { eco: 'B00', opening: 'Nimzowitsch Defense', prefix: 'e4 Nc6', description: 'Unconventional knight jump inviting tactical imbalances.' },
  { eco: 'B00', opening: "Owen's Defense", prefix: 'e4 b6', description: 'Queenside fianchetto aiming straight at e4 and g2.' },

  // Closed Games (1. d4 d5)
  { eco: 'D20-D29', opening: "Queen's Gambit Accepted", prefix: 'd4 d5 c4 dxc4', description: 'Black accepts the c4 pawn for active piece play.' },
  { eco: 'D10-D19', opening: 'Slav Defense', prefix: 'd4 d5 c4 c6', description: 'Reinforces d5 without blocking the light-squared bishop.' },
  { eco: 'D30-D69', opening: "Queen's Gambit Declined", prefix: 'd4 d5 c4 e6', description: 'Classical, rock-solid fight for central squares.' },
  { eco: 'D08-D09', opening: 'Albin Countergambit', prefix: 'd4 d5 c4 e5', description: 'Aggressive central counter-sacrifice by Black.' },
  { eco: 'D07', opening: 'Chigorin Defense', prefix: 'd4 d5 c4 Nc6', description: 'Dynamic piece-focused counterplay against the c4 pawn.' },
  { eco: 'D06-D69', opening: "Queen's Gambit", prefix: 'd4 d5 c4', description: 'Central pawn tension and long-term space advantage.' },
  { eco: 'D02', opening: 'London System', prefix: 'd4 d5 Bf4', description: 'Reliable dark-squared bishop setup with a sturdy pyramid.' },
  { eco: 'D02', opening: 'London System', prefix: 'd4 Nf6 Bf4', description: 'Reliable dark-squared bishop setup with a sturdy pyramid.' },
  { eco: 'D02', opening: 'London System', prefix: 'd4 d5 Nf3 Nf6 Bf4', description: 'Reliable dark-squared bishop setup with a sturdy pyramid.' },
  { eco: 'D04-D05', opening: 'Colle System', prefix: 'd4 d5 Nf3 Nf6 e3', description: 'Compact kingside-attacking setup preparing e4.' },
  { eco: 'D00', opening: 'Blackmar-Diemer Gambit', prefix: 'd4 d5 e4', description: 'Direct central pawn sacrifice for rapid piece assault.' },
  { eco: 'D01', opening: 'Richter-Veresov Attack', prefix: 'd4 d5 Nc3 Nf6 Bg5', description: 'Active piece setup aiming for quick queenside castling.' },
  { eco: 'D00', opening: 'Jobava London', prefix: 'd4 d5 Nc3 Nf6 Bf4', description: 'Sharp hybrid of the London bishop and Nc3 pressure.' },
  { eco: 'D00', opening: "Queen's Pawn Game", prefix: 'd4 d5', description: 'Solid classical struggle for the central squares.' },

  // Indian Defenses & Other 1. d4 Replies
  { eco: 'E01-E09', opening: 'Catalan Opening', prefix: 'd4 Nf6 c4 e6 g3', description: 'Positional squeeze combining the Queen’s Gambit with a g2 bishop.' },
  { eco: 'E20-E59', opening: 'Nimzo-Indian Defense', prefix: 'd4 Nf6 c4 e6 Nc3 Bb4', description: 'Strategic pin targeting White’s center and pawn structure.' },
  { eco: 'E12-E19', opening: "Queen's Indian Defense", prefix: 'd4 Nf6 c4 e6 Nf3 b6', description: 'Hypermodern control of the e4 square via b7.' },
  { eco: 'E11', opening: 'Bogo-Indian Defense', prefix: 'd4 Nf6 c4 e6 Nf3 Bb4+', description: 'Quick check simplifying into a solid positional game.' },
  { eco: 'D80-D99', opening: 'Grünfeld Defense', prefix: 'd4 Nf6 c4 g6 Nc3 d5', description: 'Dynamic strike directly at White’s central pawn wall.' },
  { eco: 'E60-E99', opening: "King's Indian Defense", prefix: 'd4 Nf6 c4 g6', description: 'Hypermodern counterattack targeting White’s kingside.' },
  { eco: 'A57-A59', opening: 'Benko Gambit', prefix: 'd4 Nf6 c4 c5 d5 b5', description: 'Long-term queenside pressure in exchange for a flank pawn.' },
  { eco: 'A60-A79', opening: 'Benoni Defense', prefix: 'd4 Nf6 c4 c5', description: 'Asymmetrical pawn structure offering sharp counterchances.' },
  { eco: 'A51-A52', opening: 'Budapest Gambit', prefix: 'd4 Nf6 c4 e5', description: 'Tricky second-move gambit aiming for swift piece activity.' },
  { eco: 'A53-A55', opening: 'Old Indian Defense', prefix: 'd4 Nf6 c4 d6', description: 'Flexible dark-square strategy preparing e5.' },
  { eco: 'A45', opening: 'Trompowsky Attack', prefix: 'd4 Nf6 Bg5', description: 'Immediate bishop pin sidelining main Indian theory.' },
  { eco: 'A48', opening: 'Torre Attack', prefix: 'd4 Nf6 Nf3 e6 Bg5', description: 'Solid piece play focusing on kingside pressure.' },
  { eco: 'A80-A99', opening: 'Dutch Defense', prefix: 'd4 f5', description: 'Ambitious flank counterattack clamping down on e4.' },
  { eco: 'A40', opening: 'Englund Gambit', prefix: 'd4 e5', description: 'Surprise central gambit fishing for quick traps.' },

  // Flank & Irregular Openings
  { eco: 'A10-A39', opening: 'English Opening', prefix: 'c4', description: 'Flexible flank control with rich transpositions.' },
  { eco: 'A04-A09', opening: 'Réti Opening', prefix: 'Nf3 d5 c4', description: 'Hypermodern flank strike challenging d5 from the side.' },
  { eco: 'A07-A08', opening: "King's Indian Attack", prefix: 'Nf3 d5 g3', description: 'Universal attacking setup with Bg2, O-O, and e4.' },
  { eco: 'A04-A06', opening: 'Zukertort Opening', prefix: 'Nf3', description: 'Flexible knight development keeping all central options open.' },
  { eco: 'A02-A03', opening: "Bird's Opening", prefix: 'f4', description: 'Reversed Dutch fighting for the e5 outpost from move one.' },
  { eco: 'A01', opening: 'Nimzowitsch-Larsen Attack', prefix: 'b3', description: 'Queenside fianchetto aiming straight through the center.' },
  { eco: 'A00', opening: 'Polish Opening', prefix: 'b4', description: 'Offbeat wing expansion grabbing queenside space.' },
  { eco: 'A00', opening: "Grob's Attack", prefix: 'g4', description: 'Ultra-provocative kingside flank push.' }
];

// Sort longest prefix first so specific lines (e.g. Evans Gambit, Slav) beat shorter parent lines (e.g. Italian, QG).
const SORTED_BOOK = OPENING_BOOK.slice().sort((a, b) => {
  const diff = b.prefix.split(' ').length - a.prefix.split(' ').length;
  return diff || b.prefix.length - a.prefix.length;
});

function toSanString(moves = []) {
  if (typeof moves === 'string') return moves.trim().replace(/\s+/g, ' ');
  if (!Array.isArray(moves)) return '';
  return moves
    .slice(0, 14)
    .map((m) => (typeof m === 'string' ? m : m?.san || ''))
    .filter(Boolean)
    .join(' ');
}

export function detectOpeningFromMoves(moves = []) {
  const san = toSanString(moves);
  if (!san) return null;
  for (const entry of SORTED_BOOK) {
    if (san === entry.prefix || san.startsWith(`${entry.prefix} `)) {
      return { eco: entry.eco, opening: entry.opening, description: entry.description };
    }
  }
  return null;
}

export function detectOpeningName(moves = []) {
  return detectOpeningFromMoves(moves)?.opening || 'Unclassified opening';
}

export function lookupOpening(name) {
  if (!name) return null;
  const key = String(name).trim().toLowerCase();
  for (const entry of OPENING_BOOK) {
    if (entry.opening.toLowerCase() === key) {
      return { opening: entry.opening, eco: entry.eco, description: entry.description };
    }
  }
  for (const entry of OPENING_BOOK) {
    if (entry.opening.toLowerCase().includes(key) || key.includes(entry.opening.toLowerCase())) {
      return { opening: entry.opening, eco: entry.eco, description: entry.description };
    }
  }
  return null;
}
