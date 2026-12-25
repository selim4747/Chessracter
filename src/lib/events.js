// Pure event detection for a played move. afterMove in main.js fires these triggers.
export function detectMoveEvents({
  move,
  moves = [],
  beforeEval = 0,
  afterEval = 0,
  opening = '',
  openingLocked = false,
  botAdv = 0,
  pieceCount = 32,
  thinkMs = null,
  playerColor = 'w'
} = {}) {
  const events = [];
  if (!move) return events;
  const botColor = playerColor === 'w' ? 'b' : 'w';
  const playerMove = move.color === playerColor;
  const openingKnown = Boolean(openingLocked && opening && opening !== 'Unclassified opening' && opening !== 'Opening not locked');
  const san = move.san || '';
  const isCheck = san.includes('+') || san.includes('#');
  // beforeEval and afterEval are always from White's point of view.
  const deltaWhite = afterEval - beforeEval;
  const playerDelta = playerColor === 'w' ? deltaWhite : -deltaWhite;

  if (move.color === botColor && moves.filter((playedMove) => playedMove.color === botColor).length === 1) {
    events.push({ trigger: 'bot_first_move', extra: { last_move: san }, force: true });
  }
  if (moves.length === 2 && openingKnown) {
    events.push({ trigger: 'opening_recognized', extra: { last_move: san }, force: true });
  }
  const captures = moves.filter((playedMove) => playedMove.captured).length;
  if (san === 'O-O' || san === 'O-O-O') events.push({ trigger: 'castle', extra: { last_move: san } });
  else if (move.flags?.includes('e')) events.push({ trigger: 'en_passant', extra: { last_move: san } });
  else if (move.promotion) events.push({ trigger: 'promotion', extra: { last_move: san } });
  else if (move.captured === 'q') events.push({ trigger: 'queen_captured', extra: { last_move: san } });
  else if (move.captured) events.push({ trigger: captures === 1 ? 'first_capture' : 'tactical_hit', extra: { last_move: san } });
  if (isCheck) events.push({ trigger: 'check_given', extra: { last_move: san } });
  if (playerMove && isCheck) events.push({ trigger: 'in_check', extra: { last_move: san } });
  if (moves.length === 4 && openingKnown) events.push({ trigger: 'playing_own_prep', extra: { last_move: san } });
  // Player's POV eval swing: <= -250 means player blundered; >= +250 on bot's move means bot blundered.
  if (playerMove && playerDelta <= -250) events.push({ trigger: 'blunder_opponent', extra: { last_move: san } });
  if (!playerMove && playerDelta >= 250) events.push({ trigger: 'blunder_self', extra: { last_move: san } });
  if (Math.abs(deltaWhite) >= 250 && moves.length >= 4) events.push({ trigger: 'critical_position', extra: { last_move: san } });
  if (botAdv >= 3) events.push({ trigger: 'material_ahead' });
  else if (botAdv <= -3) events.push({ trigger: 'material_behind' });
  if (moves.length >= 16 && pieceCount <= 10) events.push({ trigger: 'endgame_entered', extra: { last_move: san } });
  if (playerMove && thinkMs != null) {
    if (thinkMs < 2500) events.push({ trigger: 'opponent_fast_move', extra: { last_move: san } });
    else if (thinkMs > 20000) events.push({ trigger: 'opponent_slow_move', extra: { last_move: san } });
  }
  return events;
}
