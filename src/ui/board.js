import { avatarSvg } from '../lib/avatar.js';
import { moodClass, moodLabel } from '../lib/dialogue.js';
import { t } from '../lib/i18n.js';
import { ARENA_SPEEDS, computeLeagueStandings } from '../lib/arena.js';
import { currentDrillLine } from '../lib/drill.js';
import { currentGauntletStage } from '../lib/gauntlet.js';
import { getOpponentForMatch, getUserMatchInCurrentRound, HUMAN_PLAYER_ID } from '../lib/tournament.js';
import { PIECE_SETS, pieceSvg } from '../lib/pieces.js';
import {
  BOARD_THEMES,
  escapeHtml,
  evalWhitePercent,
  formatEvalLabel,
  formatGameDate,
  formatMs,
  pieceName
} from './helpers.js';

export function boardMarkup({
  displayChess,
  viewing,
  legal,
  selectedSquare,
  displayLastMove,
  hint,
  flipped
}) {
  const board = displayChess.board();
  const hintFrom = viewing ? null : hint?.from;
  const hintTo = viewing ? null : hint?.to;
  const inCheck = displayChess.inCheck();
  const turn = displayChess.turn();
  const cells = [];

  for (let visualRow = 0; visualRow < 8; visualRow += 1) {
    for (let visualCol = 0; visualCol < 8; visualCol += 1) {
      const rowIndex = flipped ? 7 - visualRow : visualRow;
      const colIndex = flipped ? 7 - visualCol : visualCol;
      const piece = board[rowIndex][colIndex];
      const square = `${String.fromCharCode(97 + colIndex)}${8 - rowIndex}`;
      const dark = (rowIndex + colIndex) % 2 === 1;
      const selected = !viewing && selectedSquare === square;
      const last = displayLastMove && [displayLastMove.from, displayLastMove.to].includes(square);
      const isLegal = legal.has(square);
      const isHint = square === hintFrom || square === hintTo;
      const isKingInCheck = Boolean(inCheck && piece?.type === 'k' && piece.color === turn);
      const rankCoord = visualCol === 0 ? `<span class="coord rank">${8 - rowIndex}</span>` : '';
      const fileCoord = visualRow === 7 ? `<span class="coord file">${String.fromCharCode(97 + colIndex)}</span>` : '';
      const pieceHtml = piece
        ? `<span class="piece ${piece.color === 'w' ? 'white-piece' : 'black-piece'}">${pieceSvg(piece.color, piece.type)}</span>`
        : '';
      cells.push(
        `<button type="button" class="board-square ${dark ? 'dark' : 'light'} ${piece ? 'has-piece' : ''} ${selected ? 'selected' : ''} ${last ? 'last' : ''} ${isLegal ? 'legal' : ''} ${isHint ? 'hint' : ''} ${isKingInCheck ? 'in-check' : ''}" data-square="${square}" aria-label="${square} ${pieceName(piece)}">${rankCoord}${pieceHtml}${fileCoord}</button>`
      );
    }
  }
  return cells.join('');
}

export function renderEvalBar({ evalCp, evalMate, flipped }) {
  const whitePct = evalWhitePercent(evalCp);
  const label = formatEvalLabel(evalCp, evalMate);
  return `<div class="eval-bar ${flipped ? 'flipped' : ''}" role="img" aria-label="${t('eval.bar')}: ${label}" title="${label}"><span class="eval-bar-fill" style="height:${whitePct}%"></span><i class="eval-bar-mid"></i></div>`;
}

export function renderPlayerStrip(side, captured, { state, displayChess }) {
  let label;
  if (state.arena?.open) {
    const fighter = side === 'w' ? state.arena.whitePack?.profile : state.arena.blackPack?.profile;
    label = fighter?.name || (side === 'w' ? t('arena.white') : t('arena.black'));
  } else {
    const isPlayer = side === state.playerSide;
    label = isPlayer ? `${state.playerName} (${t('match.you')})` : state.profile.name;
  }
  const pieceColor = side === 'w' ? 'b' : 'w';
  const pieces = side === 'w' ? captured.capturedByWhite : captured.capturedByBlack;
  const adv = side === 'w' ? captured.whiteAdvantage : captured.blackAdvantage;
  const isTurn = !state.chess.isGameOver() && !state.clock.timeoutWinner && displayChess.turn() === side;
  const icons = pieces.map((type, idx) => {
    const samePrev = idx > 0 && pieces[idx - 1] === type;
    return `<span class="cap-piece ${samePrev ? 'stack' : ''}">${pieceSvg(pieceColor, type)}</span>`;
  }).join('');
  return `<div class="player-strip ${isTurn ? 'turn' : ''}" data-strip-side="${side}"><div class="strip-identity"><span class="strip-color ${side === 'w' ? 'w' : 'b'}" aria-hidden="true"></span><span class="strip-name">${escapeHtml(label)}</span></div><div class="captured-tray" aria-label="${t('captured.label')}">${icons}${adv ? `<span class="material-adv">+${adv}</span>` : ''}</div></div>`;
}

export function renderBoardThemePicker(boardTheme) {
  return `<div class="board-theme-picker" role="group" aria-label="${t('boardTheme.label')}">${BOARD_THEMES.map((id) => `<button type="button" class="board-swatch swatch-${id} ${boardTheme === id ? 'active' : ''}" data-board-theme="${id}" title="${escapeHtml(t(`boardTheme.${id}`))}" aria-label="${escapeHtml(t(`boardTheme.${id}`))}" aria-pressed="${boardTheme === id}"></button>`).join('')}</div>`;
}

export function renderPieceSetPicker(pieceSet = 'staunton') {
  return `<div class="piece-set-picker" role="group" aria-label="${t('pieceSet.label')}">${PIECE_SETS.map((id) => `<button type="button" class="piece-set-btn ${pieceSet === id ? 'active' : ''}" data-piece-set="${id}" aria-pressed="${pieceSet === id}">${t(`pieceSet.${id}`)}</button>`).join('')}</div>`;
}

export function renderPromotionPicker(state) {
  if (!state.pendingPromotion) return '';
  const options = ['q', 'r', 'b', 'n'];
  return `<div class="promotion-overlay" role="dialog" aria-modal="true" aria-label="${t('promotion.title')}"><div class="promotion-card"><div class="eyebrow">${t('promotion.title')}</div><div class="promotion-choices">${options.map((type) => `<button type="button" class="promotion-choice" data-promote="${type}" aria-label="${t(`piece.${type}`)}">${pieceSvg(state.playerSide, type)}<span>${t(`piece.${type}`)}</span></button>`).join('')}</div><button type="button" class="ghost-button" data-action="cancel-promotion">${t('promotion.cancel')}</button></div></div>`;
}

export function renderBoardBubble(state) {
  const bubble = state.bubble;
  if (!bubble) return '';
  const visible = bubble.coach ? state.coachMode : state.chatEnabled;
  if (!visible) return '';
  const speakerProfile = bubble.speakerProfile || state.profile;
  const speakerName = bubble.coach ? t('coach.tag') : (bubble.speakerName || speakerProfile.name);
  const accent = bubble.speakerAccent || speakerProfile.accent || '#8bbcc8';
  return `<div class="board-bubble ${moodClass(bubble.mood)} ${bubble.coach ? 'coach' : ''}" style="--accent:${escapeHtml(accent)}" role="status" aria-live="polite"><span class="bubble-avatar">${avatarSvg(speakerProfile, { size: 40, mood: bubble.mood })}</span><div class="bubble-body"><div class="bubble-meta"><span>${escapeHtml(speakerName)}</span><span>${escapeHtml(moodLabel(bubble.mood) || 'focused')}</span></div><p>${escapeHtml(bubble.rendered)}</p></div><button type="button" class="bubble-close" data-action="dismiss-bubble" aria-label="${t('bubble.close')}" title="${t('bubble.close')}">×</button></div>`;
}

export function renderSidePicker(sidePref) {
  const opts = [
    { id: 'w', icon: '♔', label: t('side.w') },
    { id: 'random', icon: '⇄', label: t('side.random') },
    { id: 'b', icon: '♚', label: t('side.b') }
  ];
  return `<span class="clock-side" role="group" aria-label="${t('side.label')}">${t('side.label')}: ${opts.map((opt) => `<button type="button" class="trigger-button ${sidePref === opt.id ? 'active' : ''}" data-action="set-side" data-side="${opt.id}" aria-pressed="${sidePref === opt.id}">${opt.icon} ${opt.label}</button>`).join('')}</span>`;
}

export function renderClock(state) {
  if (!state.clock.enabled) {
    return `<div class="clock-bar"><button type="button" class="action-button subtle" data-action="toggle-clock"><span>⏱</span> ${t('clock.enable')}</button>
      <select id="clock-preset"><option value="3+2" ${state.clock.preset === '3+2' ? 'selected' : ''}>3+2</option><option value="5+3" ${state.clock.preset === '5+3' ? 'selected' : ''}>5+3</option><option value="10+0" ${state.clock.preset === '10+0' ? 'selected' : ''}>10+0</option></select>
      ${renderSidePicker(state.sidePref)}
      <span class="clock-difficulty">${t('difficulty.label')}: ${['easy', 'medium', 'hard'].map((d) => `<button type="button" class="trigger-button ${state.difficulty === d ? 'active' : ''}" data-action="set-difficulty" data-difficulty="${d}">${t('difficulty.' + d)}</button>`).join('')}</span>
    </div>`;
  }
  const timeout = state.clock.timeoutWinner ? (state.clock.timeoutWinner === 'b' ? t('clock.whiteTimeout') : t('clock.blackTimeout')) : '';
  return `<div class="clock-bar"><button type="button" class="action-button subtle" data-action="toggle-clock"><span>⏱</span> ${t('clock.disable')}</button>
    <span class="clock-time ${state.clock.runningSide === 'w' ? 'active' : ''}" data-clock-side="w">${t('clock.white')}: ${formatMs(state.clock.whiteMs)}</span>
    <span class="clock-time ${state.clock.runningSide === 'b' ? 'active' : ''}" data-clock-side="b">${t('clock.black')}: ${formatMs(state.clock.blackMs)}</span>
    <select id="clock-preset"><option value="3+2" ${state.clock.preset === '3+2' ? 'selected' : ''}>3+2</option><option value="5+3" ${state.clock.preset === '5+3' ? 'selected' : ''}>5+3</option><option value="10+0" ${state.clock.preset === '10+0' ? 'selected' : ''}>10+0</option></select>
    ${renderSidePicker(state.sidePref)}
    <span class="clock-difficulty">${t('difficulty.label')}: ${['easy', 'medium', 'hard'].map((d) => `<button type="button" class="trigger-button ${state.difficulty === d ? 'active' : ''}" data-action="set-difficulty" data-difficulty="${d}">${t('difficulty.' + d)}</button>`).join('')}</span>
    ${timeout ? `<span class="clock-timeout">${timeout}</span>` : ''}
  </div>`;
}

export function renderGameOver(state, scores = {}) {
  if (state.drill?.active) return '';
  const isOver = state.chess.isGameOver() || state.clock.timeoutWinner;
  if (!isOver) return '';
  if (state.arena?.open) {
    const wName = state.arena.whitePack?.profile?.name || t('arena.white');
    const bName = state.arena.blackPack?.profile?.name || t('arena.black');
    const isDraw = state.chess.isDraw() || state.chess.isStalemate();
    const winnerName = state.chess.turn() === 'w' ? bName : wName;
    const title = isDraw ? t('gameover.draw') : t('arena.winner', { name: winnerName });
    const inLeague = state.arena.mode === 'league' && state.arena.league;
    const primaryBtn = inLeague && !state.arena.league.finished
      ? `<button type="button" class="primary-button" data-action="league-next">${t('league.nextMatch')}</button>`
      : inLeague
        ? `<button type="button" class="primary-button" data-action="league-start">${t('league.start')}</button>`
        : `<button type="button" class="primary-button" data-action="arena-start">${t('arena.newDuel')}</button>`;
    return `<div class="gameover-overlay"><div class="gameover-card"><h3>${escapeHtml(title)}</h3><p>♔ ${escapeHtml(wName)} vs ♚ ${escapeHtml(bName)}</p><div class="gameover-actions">${primaryBtn}<button type="button" class="ghost-button" data-action="share-scorecard">🎴 ${t('scorecard.share')}</button><button type="button" class="ghost-button" data-action="save-game">${t('action.saveGame')}</button><button type="button" class="ghost-button" data-action="arena-exit">${t('arena.exit')}</button></div></div></div>`;
  }
  if (state.cup?.active) {
    const cup = state.cup;
    const champName = cup.championId ? (cup.byId[cup.championId]?.name || '') : '';
    const isChamp = cup.status === 'champion';
    const isDrawRematch = cup.status === 'draw_rematch';
    const isElim = cup.status === 'eliminated';
    const title = isChamp
      ? t('cup.champion', { name: champName, titles: state.cupStats?.titles || 1 })
      : isDrawRematch
        ? t('cup.rematch')
        : isElim
          ? t('cup.eliminated', { winner: state.profile.name })
          : t('cup.vsLabel', {
            name: getOpponentForMatch(cup, getUserMatchInCurrentRound(cup))?.name || state.profile.name,
            round: t(`cup.round${cup.roundIndex}`)
          });
    const primaryBtn = isChamp || isElim
      ? `<button type="button" class="primary-button" data-action="cup-restart">🏆 ${t('cup.newCup')}</button>`
      : isDrawRematch
        ? `<button type="button" class="primary-button" data-action="cup-rematch">${t('cup.rematch')}</button>`
        : `<button type="button" class="primary-button" data-action="cup-next">${t('cup.playNext')}</button>`;
    return `<div class="gameover-overlay"><div class="gameover-card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(state.profile.name)}</p><div class="gameover-actions">${primaryBtn}<button type="button" class="ghost-button" data-action="share-scorecard">🎴 ${t('scorecard.share')}</button><button type="button" class="ghost-button" data-action="cup-exit">${t('cup.exit')}</button></div></div></div>`;
  }
  if (state.gauntlet?.active) {
    const g = state.gauntlet;
    const stage = currentGauntletStage(g);
    const title = g.status === 'champion'
      ? t('gauntlet.champion', { clears: state.gauntletStats?.clears || 1 })
      : g.status === 'stage_won'
        ? t('gauntlet.wonStage', { name: stage?.name || '' })
        : g.status === 'stage_draw'
          ? t('gauntlet.drawStage')
          : t('gauntlet.lostStage');
    const primaryBtn = g.status === 'stage_won'
      ? `<button type="button" class="primary-button" data-action="gauntlet-next">${t('gauntlet.next')}</button>`
      : g.status === 'stage_draw'
        ? `<button type="button" class="primary-button" data-action="gauntlet-retry">${t('gauntlet.retryStage')}</button>`
        : `<button type="button" class="primary-button" data-action="gauntlet-restart">${t('gauntlet.restart')}</button>`;
    return `<div class="gameover-overlay"><div class="gameover-card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(stage?.name || state.profile.name)}</p><div class="gameover-actions">${primaryBtn}<button type="button" class="ghost-button" data-action="share-scorecard">🎴 ${t('scorecard.share')}</button><button type="button" class="ghost-button" data-action="gauntlet-exit">${t('gauntlet.exit')}</button></div></div></div>`;
  }
  let result = '';
  if (state.clock.timeoutWinner) result = state.clock.timeoutWinner === 'w' ? t('gameover.whiteWins') : t('gameover.blackWins');
  else if (state.chess.isDraw() || state.chess.isStalemate()) result = t('gameover.draw');
  else result = state.chess.turn() === 'w' ? t('gameover.blackWins') : t('gameover.whiteWins');
  const s = scores[state.profile.id] || { w: 0, l: 0, d: 0 };
  return `<div class="gameover-overlay"><div class="gameover-card"><h3>${result}</h3><p>${escapeHtml(state.profile.name)}</p><div class="scoreboard"><span>${t('scoreboard.w')}: ${s.w}</span><span>${t('scoreboard.l')}: ${s.l}</span><span>${t('scoreboard.d')}: ${s.d}</span></div><div class="gameover-actions"><button type="button" class="primary-button" data-action="reset">${t('action.newGame')}</button><button type="button" class="ghost-button" data-action="share-scorecard">🎴 ${t('scorecard.share')}</button><button type="button" class="ghost-button" data-action="save-game">${t('action.saveGame')}</button></div></div></div>`;
}

export function renderSavedGames(savedGames = []) {
  if (!savedGames.length) return `<div class="saved-games"><p>${t('savedGames.empty')}</p><button type="button" class="ghost-button" data-action="toggle-saved">${t('action.close')}</button></div>`;
  return `<div class="saved-games"><div class="saved-games-head"><span>${t('savedGames.title')}</span><button type="button" class="ghost-button" data-action="toggle-saved">${t('action.close')}</button></div>${savedGames.map((g) => {
    const result = g.result === '*' ? t('savedGames.ongoing') : g.result;
    const character = g.characterName ? ` · ${escapeHtml(g.characterName)}` : '';
    const id = escapeHtml(g.id || '');
    return `<div class="saved-game-row"><span class="saved-game-name">${escapeHtml(g.white)} vs ${escapeHtml(g.black)}</span><span class="saved-game-meta mono tiny">${escapeHtml(result)}${character} · ${escapeHtml(formatGameDate(g.date))}</span><button type="button" class="ghost-button" data-action="load-game" data-game-id="${id}">${t('savedGames.load')}</button><button type="button" class="ghost-button" data-action="delete-game" data-game-id="${id}">${t('savedGames.delete')}</button></div>`;
  }).join('')}</div>`;
}

export function renderMoveList(state) {
  const total = state.moves.length;
  const activePly = state.viewPly == null ? total : state.viewPly;
  const pairs = [];
  for (let i = 0; i < total; i += 2) {
    pairs.push({
      no: i / 2 + 1,
      white: state.moves[i]?.san,
      whitePly: i + 1,
      black: state.moves[i + 1]?.san,
      blackPly: i + 2
    });
  }
  const controls = total
    ? `<div class="replay-controls" role="group" aria-label="${t('moves.title')}"><button type="button" class="replay-btn" data-replay="first" title="${t('replay.first')}" ${activePly <= 0 ? 'disabled' : ''}>|&lt;</button><button type="button" class="replay-btn" data-replay="prev" title="${t('replay.prev')}" ${activePly <= 0 ? 'disabled' : ''}>&lt;</button><button type="button" class="replay-btn" data-replay="next" title="${t('replay.next')}" ${activePly >= total ? 'disabled' : ''}>&gt;</button><button type="button" class="replay-btn" data-replay="live" title="${t('replay.live')}" ${activePly >= total ? 'disabled' : ''}>&gt;|</button></div>`
    : `<span class="mono tiny">0 ply</span>`;
  return `<section class="move-card"><div class="card-heading compact"><div><span class="eyebrow">${t('moves.eyebrow')}</span><h2>${t('moves.title')}</h2></div>${controls}</div><div class="move-list">${pairs.length ? pairs.map((pair) => `<div class="move-row"><span>${String(pair.no).padStart(2, '0')}</span><button type="button" class="move-ply ${activePly === pair.whitePly ? 'active' : ''}" data-view-ply="${pair.whitePly}">${escapeHtml(pair.white || '—')}</button>${pair.black ? `<button type="button" class="move-ply ${activePly === pair.blackPly ? 'active' : ''}" data-view-ply="${pair.blackPly}">${escapeHtml(pair.black)}</button>` : '<span class="move-ply-empty">—</span>'}</div>`).join('') : `<div class="move-empty">${t('moves.empty')}</div>`}</div></section>`;
}

export function renderUpdateToast(updateReady) {
  if (!updateReady) return '';
  return `<div class="update-toast" role="status" aria-live="polite"><span>${t('update.ready')}</span><button type="button" class="primary-button" data-action="reload-app">${t('update.reload')}</button></div>`;
}

export function renderFenLoader(state) {
  if (!state.showFenLoader) return '';
  const sideVal = state.fenSidePref || 'auto';
  return `<div class="fen-loader-card"><div class="saved-games-head"><span>${t('training.title')}</span><button type="button" class="ghost-button" data-action="toggle-fen-loader">${t('action.close')}</button></div><form id="fen-loader-form" class="fen-loader-form"><textarea name="position" rows="3" placeholder="${t('training.placeholder')}">${escapeHtml(state.fenInputDraft || '')}</textarea><div class="fen-loader-controls"><select name="side" aria-label="${t('side.label')}"><option value="auto" ${sideVal === 'auto' ? 'selected' : ''}>${t('training.sideAuto')}</option><option value="w" ${sideVal === 'w' ? 'selected' : ''}>♔ ${t('side.w')}</option><option value="b" ${sideVal === 'b' ? 'selected' : ''}>♚ ${t('side.b')}</option></select><button type="button" class="ghost-button" data-action="copy-fen">${t('training.copyFen')}</button><button type="submit" class="primary-button">${t('training.start')}</button></div>${state.fenError ? `<p class="fen-error">${escapeHtml(state.fenError)}</p>` : ''}</form></div>`;
}

export function renderPuzzleBanner(puzzle) {
  if (!puzzle) return '';
  const statusClass = puzzle.status === 'solved' ? 'solved' : puzzle.status === 'revealed' ? 'revealed' : puzzle.lastTrySan ? 'wrong' : '';
  const message = puzzle.status === 'solved'
    ? t('puzzle.solved', { best: puzzle.bestSan })
    : puzzle.status === 'revealed'
      ? t('puzzle.revealed', { best: puzzle.bestSan })
      : puzzle.lastTrySan
        ? t('puzzle.wrong', { tried: puzzle.lastTrySan, attempts: puzzle.attempts })
        : t('puzzle.prompt', { move: puzzle.moveNumber, played: puzzle.playedSan });
  const done = puzzle.status !== 'active';
  return `<div class="puzzle-banner ${statusClass}" role="status" aria-live="polite"><div class="puzzle-copy"><span class="puzzle-tag">${t('puzzle.badge')}</span><p>${escapeHtml(message)}</p></div><div class="puzzle-actions">${!done ? `<button type="button" class="ghost-button" data-action="puzzle-hint">${t('puzzle.hint')}</button><button type="button" class="ghost-button" data-action="puzzle-reveal">${t('puzzle.reveal')}</button>` : ''}<button type="button" class="${done ? 'primary-button' : 'ghost-button'}" data-action="puzzle-exit">${t('puzzle.exit')}</button></div></div>`;
}

export function renderArenaPanel(state, allProfiles = []) {
  const arena = state.arena;
  if (!arena?.open) return '';
  const optionsHtml = (selectedId, allowEmpty = false) => {
    const emptyOpt = allowEmpty ? `<option value="" ${!selectedId ? 'selected' : ''}>${t('league.emptySlot')}</option>` : '';
    return emptyOpt + allProfiles
      .map((p) => `<option value="${escapeHtml(p.id)}" ${p.id === selectedId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`)
      .join('');
  };
  const mode = arena.mode === 'league' ? 'league' : 'duel';
  const isOver = state.chess.isGameOver();
  const hasMoves = state.moves.length > 0;
  const nameMap = Object.fromEntries(allProfiles.map((p) => [p.id, p.name]));

  const modeTabs = `<div class="arena-mode-tabs" role="group"><button type="button" class="trigger-button ${mode === 'duel' ? 'active' : ''}" data-arena-mode="duel">${t('arena.tabDuel')}</button><button type="button" class="trigger-button ${mode === 'league' ? 'active' : ''}" data-arena-mode="league">🏆 ${t('arena.tabLeague')}</button></div>`;

  if (mode === 'league') {
    const league = arena.league;
    const roster = league?.roster || [];
    const standings = league ? computeLeagueStandings(league, nameMap) : [];
    const totalFixtures = league?.fixtures?.length || 0;
    const doneCount = (league?.fixtures || []).filter((f) => f.result).length;
    const champion = league?.finished && standings.length ? standings[0] : null;
    const playBtn = arena.running
      ? `<button type="button" class="ghost-button" data-action="arena-pause">⏸ ${t('arena.pause')}</button>`
      : (hasMoves && !isOver
        ? `<button type="button" class="primary-button" data-action="arena-resume">▶ ${t('arena.resume')}</button>`
        : (league && !league.finished && doneCount > 0
          ? `<button type="button" class="primary-button" data-action="league-next">${t('league.nextMatch')}</button>`
          : `<button type="button" class="primary-button" data-action="league-start">🏆 ${t('league.start')}</button>`));

    const slotsHtml = [0, 1, 2, 3].map((idx) => `<label class="league-slot"><span>${t('league.slot', { n: idx + 1 })}</span><select data-league-slot="${idx}" ${arena.running ? 'disabled' : ''}>${optionsHtml(roster[idx] || '', idx === 3)}</select></label>`).join('');

    const tableHtml = standings.length
      ? `<table class="league-table"><thead><tr><th>#</th><th>${t('league.colBot')}</th><th>${t('league.colP')}</th><th>${t('league.colW')}</th><th>${t('league.colD')}</th><th>${t('league.colL')}</th><th>${t('league.colPts')}</th></tr></thead><tbody>${standings.map((r, i) => `<tr class="${i === 0 && champion ? 'champ' : ''}"><td>${i + 1}</td><td>${escapeHtml(r.name)}</td><td>${r.played}</td><td>${r.wins}</td><td>${r.draws}</td><td>${r.losses}</td><td><b>${r.points}</b></td></tr>`).join('')}</tbody></table>`
      : '';

    return `<section class="arena-panel league-mode"><div class="arena-head"><div><span class="eyebrow">${t('arena.eyebrow')}</span><h3>${t('league.title')}</h3></div><div class="arena-head-right">${modeTabs}<button type="button" class="ghost-button" data-action="arena-exit">${t('arena.exit')}</button></div></div>
      <div class="league-roster">${slotsHtml}</div>
      ${champion ? `<div class="league-champion">${escapeHtml(t('league.champion', { name: champion.name, pts: champion.points }))}</div>` : (totalFixtures ? `<div class="league-progress mono tiny">${t('league.progress', { cur: Math.min(totalFixtures, doneCount + (league.finished ? 0 : 1)), total: totalFixtures })}</div>` : '')}
      ${tableHtml}
      <div class="arena-controls">
        ${playBtn}
        <button type="button" class="ghost-button" data-action="arena-step" ${arena.running || arena.thinking || isOver || league?.finished ? 'disabled' : ''}>⏭ ${t('arena.step')}</button>
        <div class="arena-speed" role="group" aria-label="${t('arena.speed')}"><span>${t('arena.speed')}:</span>${ARENA_SPEEDS.map((s) => `<button type="button" class="trigger-button ${arena.speedMs === s.ms ? 'active' : ''}" data-arena-speed="${s.ms}">${s.label}</button>`).join('')}</div>
      </div>
    </section>`;
  }

  const playAction = arena.running
    ? `<button type="button" class="ghost-button" data-action="arena-pause">⏸ ${t('arena.pause')}</button>`
    : (hasMoves && !isOver
      ? `<button type="button" class="primary-button" data-action="arena-resume">▶ ${t('arena.resume')}</button>`
      : `<button type="button" class="primary-button" data-action="arena-start">⚔ ${t('arena.start')}</button>`);
  return `<section class="arena-panel"><div class="arena-head"><div><span class="eyebrow">${t('arena.eyebrow')}</span><h3>${t('arena.title')}</h3></div><div class="arena-head-right">${modeTabs}<button type="button" class="ghost-button" data-action="arena-exit">${t('arena.exit')}</button></div></div>
    <div class="arena-fighters">
      <label class="arena-fighter"><span>♔ ${t('arena.white')}</span><select id="arena-white-select" ${arena.running ? 'disabled' : ''}>${optionsHtml(arena.whiteId)}</select></label>
      <button type="button" class="arena-swap-btn" data-action="arena-swap" title="${t('arena.swap')}" ${arena.running ? 'disabled' : ''}>⇄</button>
      <label class="arena-fighter"><span>♚ ${t('arena.black')}</span><select id="arena-black-select" ${arena.running ? 'disabled' : ''}>${optionsHtml(arena.blackId)}</select></label>
    </div>
    <div class="arena-controls">
      ${playAction}
      <button type="button" class="ghost-button" data-action="arena-step" ${arena.running || arena.thinking || isOver ? 'disabled' : ''}>⏭ ${t('arena.step')}</button>
      <div class="arena-speed" role="group" aria-label="${t('arena.speed')}"><span>${t('arena.speed')}:</span>${ARENA_SPEEDS.map((s) => `<button type="button" class="trigger-button ${arena.speedMs === s.ms ? 'active' : ''}" data-arena-speed="${s.ms}">${s.label}</button>`).join('')}</div>
    </div>
  </section>`;
}

export function renderGauntletBanner(state) {
  const g = state.gauntlet;
  if (!g?.active) return '';
  const stage = currentGauntletStage(g);
  const stepsHtml = g.stages.map((s, idx) => {
    const cls = idx < g.wins ? 'done' : idx === g.stageIndex ? 'current' : '';
    return `<span class="gauntlet-step ${cls}" style="--boss-accent:${escapeHtml(s.accent)}"><b>${escapeHtml(s.badge)}</b> ${escapeHtml(s.name)}</span>`;
  }).join('');
  return `<section class="mode-banner gauntlet-banner">
    <div class="mode-banner-head">
      <div><span class="eyebrow">${t('gauntlet.eyebrow')}</span><p>${escapeHtml(t('gauntlet.stage', { cur: g.stageIndex + 1, total: g.stages.length, name: stage?.name || '', diff: t(`difficulty.${stage?.difficulty || 'medium'}`) }))}</p></div>
      <button type="button" class="ghost-button" data-action="gauntlet-exit">${t('gauntlet.exit')}</button>
    </div>
    <div class="gauntlet-steps">${stepsHtml}</div>
  </section>`;
}

export function renderDrillBanner(state) {
  const d = state.drill;
  if (!d?.active) return '';
  const line = currentDrillLine(d);
  const total = line?.moves?.length || 0;
  const done = d.status === 'line_done';
  const statusClass = done ? 'solved' : d.lastWrongSan ? 'wrong' : '';
  const msg = done
    ? t('drill.done', { streak: d.streak })
    : d.lastWrongSan
      ? t('drill.wrong', { tried: d.lastWrongSan })
      : t('drill.prompt', { opening: line?.opening || '', ply: d.ply, total });
  const sideBtns = ['both', 'w', 'b'].map((s) => {
    const label = s === 'both' ? t('drill.sideAll') : s === 'w' ? `♔ ${t('side.w')}` : `♚ ${t('side.b')}`;
    return `<button type="button" class="trigger-button ${d.sidePref === s ? 'active' : ''}" data-drill-side="${s}">${label}</button>`;
  }).join('');
  return `<section class="mode-banner drill-banner ${statusClass}">
    <div class="mode-banner-head">
      <div><span class="eyebrow">${t('drill.eyebrow')} · ${escapeHtml(t('drill.streak', { n: d.streak }))}</span><p>${escapeHtml(msg)}</p></div>
      <div class="drill-actions">
        ${!done ? `<button type="button" class="ghost-button" data-action="drill-hint">${t('puzzle.hint')}</button>` : `<button type="button" class="primary-button" data-action="drill-next">${t('drill.nextLine')}</button>`}
        <button type="button" class="ghost-button" data-action="drill-exit">${t('drill.exit')}</button>
      </div>
    </div>
    <div class="drill-controls"><div class="drill-side-switch" role="group">${sideBtns}</div><button type="button" class="ghost-button" data-action="drill-next">${t('drill.nextLine')}</button></div>
  </section>`;
}

export function renderCupPanel(state) {
  const cup = state.cup;
  if (!cup?.active) return '';

  const roundLabels = [t('cup.round0'), t('cup.round1'), t('cup.round2')];
  const nameOf = (id) => (id ? (cup.byId[id]?.name || id) : '—');
  const isHuman = (id) => id === HUMAN_PLAYER_ID;

  const renderMatchBox = (m) => {
    const aCls = m.winnerId ? (m.winnerId === m.aId ? 'win' : 'lose') : '';
    const bCls = m.winnerId ? (m.winnerId === m.bId ? 'win' : 'lose') : '';
    const activeCls = cup.activeMatchId === m.id ? 'active' : '';
    return `<div class="cup-match ${activeCls}">
      <div class="cup-row ${aCls} ${isHuman(m.aId) ? 'human' : ''}"><span>${isHuman(m.aId) ? '★ ' : ''}${escapeHtml(nameOf(m.aId))}</span>${m.winnerId === m.aId ? '<b>✓</b>' : ''}</div>
      <div class="cup-row ${bCls} ${isHuman(m.bId) ? 'human' : ''}"><span>${isHuman(m.bId) ? '★ ' : ''}${escapeHtml(nameOf(m.bId))}</span>${m.winnerId === m.bId ? '<b>✓</b>' : ''}</div>
    </div>`;
  };

  const colsHtml = cup.rounds.map((round, idx) => `<div class="cup-col ${idx === cup.roundIndex ? 'current' : ''}"><div class="cup-col-title">${escapeHtml(roundLabels[idx] || '')}</div>${round.map(renderMatchBox).join('')}</div>`).join('');

  const curMatch = getUserMatchInCurrentRound(cup);
  const nextOpp = curMatch ? getOpponentForMatch(cup, curMatch) : null;
  const hasPendingBotMatches = (cup.rounds[cup.roundIndex] || []).some((m) => !m.winnerId && m.aId && m.bId && m.aId !== HUMAN_PLAYER_ID && m.bId !== HUMAN_PLAYER_ID);

  let statusLine = nextOpp
    ? t('cup.vsLabel', { name: nextOpp.name, round: roundLabels[cup.roundIndex] || '' })
    : roundLabels[cup.roundIndex] || '';
  if (cup.status === 'champion') {
    statusLine = t('cup.champion', { name: nameOf(cup.championId), titles: state.cupStats?.titles || 1 });
  } else if (cup.status === 'eliminated') {
    statusLine = t('cup.eliminated', { winner: cup.championId ? nameOf(cup.championId) : state.profile.name });
  } else if (cup.status === 'draw_rematch') {
    statusLine = t('cup.rematch');
  }

  return `<section class="mode-banner cup-panel ${cup.status === 'champion' ? 'champion' : ''}">
    <div class="mode-banner-head">
      <div><span class="eyebrow">${t('cup.eyebrow')}</span><p>${escapeHtml(statusLine)}</p></div>
      <div class="cup-actions">
        ${cup.status === 'round_ready' && curMatch && !curMatch.winnerId && curMatch.aId && curMatch.bId ? `<button type="button" class="primary-button" data-action="cup-next">${t('cup.playNext')}</button>` : ''}
        ${cup.status === 'draw_rematch' ? `<button type="button" class="primary-button" data-action="cup-rematch">${t('cup.rematch')}</button>` : ''}
        ${hasPendingBotMatches ? `<button type="button" class="ghost-button" data-action="cup-sim">⚡ ${t('cup.simRest')}</button>` : ''}
        ${cup.status === 'champion' || cup.status === 'eliminated' ? `<button type="button" class="primary-button" data-action="cup-restart">🏆 ${t('cup.newCup')}</button>` : ''}
        <button type="button" class="ghost-button" data-action="cup-exit">${t('cup.exit')}</button>
      </div>
    </div>
    <div class="cup-bracket">${colsHtml}</div>
  </section>`;
}
