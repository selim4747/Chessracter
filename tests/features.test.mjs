import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { avatarSvg } from '../src/lib/avatar.js';
import { botAdvantage, chooseBotMove, computeGameMood, findBookMove, playstyleLabel, staticEvalWhite } from '../src/lib/bot.js';
import { coachLine, gradeMove } from '../src/lib/coach.js';
import { TRIGGERS, createDialogueManager, dialogueTone, normalizeDialogueTrigger, resolveTrigger } from '../src/lib/dialogue.js';
import { analyzePgn, detectPgnPlayer, mirrorFen } from '../src/lib/analyzer.js';
import { normalizePack } from '../src/lib/storage.js';
import { DICTIONARY, setLanguage, t } from '../src/lib/i18n.js';
import { SAMPLE_PGN, buildGamePgn, formatPgnSummary, parsePgnCollection } from '../src/lib/pgn.js';
import { detectMoveEvents } from '../src/lib/events.js';
import { getDefaultCharacter } from '../src/data/characters.js';
import { fillDialogueEnglish } from '../src/data/characters.js';

test('new triggers are known and every bundled character speaks with TR and EN text', () => {
  const required = ['first_capture', 'castle', 'promotion', 'en_passant', 'queen_captured', 'draw', 'critical_position', 'idle_banter', 'bot_first_move'];
  for (const trigger of required) {
    assert.ok(TRIGGERS.includes(trigger), trigger);
    setLanguage('tr');
    assert.notEqual(t(`trigger.${trigger}`), `trigger.${trigger}`);
    setLanguage('en');
    assert.notEqual(t(`trigger.${trigger}`), `trigger.${trigger}`);
  }
  setLanguage('tr');
  for (const id of ['vera', 'milo']) {
    const pack = getDefaultCharacter(id);
    for (const trigger of required) {
      const line = pack.dialogues.find((item) => item.trigger === trigger);
      assert.ok(line, `${id} ${trigger}`);
      assert.ok(line.text?.trim() && line.textEn?.trim(), `${id} ${trigger} text`);
    }
  }
});

test('tone preference picks friendly or trash lines, mood match wins inside the tone', () => {
  const dialogues = [
    { id: 'calm-line', trigger: 'tactical_hit', mood: 'focused', cooldownMoves: 0, priority: 5, text: 'sakin' },
    { id: 'cocky-line', trigger: 'tactical_hit', mood: 'cocky', cooldownMoves: 0, priority: 5, text: 'atarlı' },
    { id: 'trash-line', trigger: 'tactical_hit', mood: 'sarcastic', cooldownMoves: 0, priority: 4, text: 'alaycı' }
  ];
  assert.equal(dialogueTone(dialogues[0]), 'friendly');
  assert.equal(dialogueTone(dialogues[1]), 'trash');
  const base = { opening: 'Unclassified opening', evalDiff: 0, move_number: 4 };
  const friendly = createDialogueManager(dialogues).choose('tactical_hit', { ...base, tone: 'friendly' });
  assert.equal(friendly.id, 'calm-line');
  const trashConfident = createDialogueManager(dialogues).choose('tactical_hit', { ...base, tone: 'trash', mood: 'cocky' });
  assert.equal(trashConfident.id, 'cocky-line');
  const trashTilted = createDialogueManager(dialogues).choose('tactical_hit', { ...base, tone: 'trash', mood: 'tilted' });
  assert.equal(trashTilted.id, 'cocky-line');
  const explicit = { id: 'tagged', trigger: 'tactical_hit', mood: 'confident', tone: 'trash', cooldownMoves: 0, priority: 1, text: 'x' };
  assert.equal(dialogueTone(explicit), 'trash');
});

test('bot move style follows character stats and keeps moves legal', () => {
  const chess = new Chess();
  chess.move('e4');
  const aggressive = getDefaultCharacter('vera').profile;
  const calm = getDefaultCharacter('milo').profile;
  const first = chooseBotMove(chess, aggressive, { random: () => 0 });
  assert.ok(first && first.from && first.to);
  const replay = new Chess(chess.fen());
  assert.doesNotThrow(() => replay.move({ from: first.from, to: first.to, promotion: first.promotion || 'q' }));
  assert.equal(playstyleLabel(aggressive.stats), 'attacker');
  assert.equal(playstyleLabel(calm.stats), 'grinder');
  // High blunder rate sometimes picks a weaker move; a safe roll picks the best move.
  const trickster = { ...calm, stats: { ...calm.stats, blunderRate: 0.4 } };
  const weakRolls = [0, 0.999];
  const bestRolls = [0.9, 0];
  const weakRoll = chooseBotMove(chess, trickster, { random: () => weakRolls.shift() ?? 0 });
  const bestRoll = chooseBotMove(chess, trickster, { random: () => bestRolls.shift() ?? 0 });
  assert.ok(weakRoll && bestRoll);
  assert.ok(weakRoll.botScore < bestRoll.botScore, 'blunder roll must pick a lower scored move');
});

test('bot uses PGN book moves from the character profile', () => {
  const chess = new Chess();
  chess.move('e4');
  const vera = getDefaultCharacter('vera').profile;
  const book = findBookMove(chess, vera);
  assert.equal(book?.san, 'c5');
  const rolls = [0.9, 0];
  const chosen = chooseBotMove(chess, vera, { random: () => rolls.shift() ?? 0 });
  assert.equal(chosen.san, 'c5');
  const imported = { id: 'from-pgn', stats: {}, openingFingerprint: [], moveFingerprint: [{ key: '2:e7-e5', move: 'e5', count: 3 }] };
  assert.equal(findBookMove(chess, imported)?.san, 'e5');
});

test('game mood reacts to material, last grade and character aggression', () => {
  const aggressive = getDefaultCharacter('vera').profile;
  const calm = getDefaultCharacter('milo').profile;
  const chess = new Chess();
  chess.move('e4');
  chess.move('d5');
  chess.move('exd5');
  assert.equal(botAdvantage(chess), -1);
  assert.equal(computeGameMood({ chess, profile: calm, lastGrade: null }), 'focused');
  assert.equal(computeGameMood({ chess, profile: calm, lastGrade: 'blunder' }), 'focused');
  const queenLoss = new Chess();
  queenLoss.move('e4');
  queenLoss.move('e5');
  queenLoss.move('Qh5');
  queenLoss.move('Nc6');
  queenLoss.move('Qxe5+');
  queenLoss.move('Nxe5');
  assert.equal(computeGameMood({ chess: queenLoss, profile: calm, lastGrade: 'blunder' }), 'confident');
  assert.equal(computeGameMood({ chess: queenLoss, profile: aggressive, lastGrade: 'blunder' }), 'cocky');
  const start = new Chess();
  assert.equal(computeGameMood({ chess: start, profile: calm, lastGrade: 'mistake' }), 'sarcastic');
  assert.equal(computeGameMood({ chess: start, profile: aggressive, lastGrade: 'blunder' }), 'cocky');
});

test('coach grading and lines change with the move quality and language', () => {
  assert.equal(gradeMove(0, 0).grade, 'good');
  assert.equal(gradeMove(0, 260).grade, 'best');
  assert.equal(gradeMove(0, -60).grade, 'inaccuracy');
  assert.equal(gradeMove(0, -150).grade, 'mistake');
  assert.equal(gradeMove(0, -400).grade, 'blunder');
  const hanging = new Chess();
  hanging.move('e4');
  hanging.move('e5');
  const before = staticEvalWhite(hanging);
  hanging.move('Qh5');
  hanging.move('Nc6');
  hanging.move('Qxe5+');
  hanging.move('Nxe5');
  const after = staticEvalWhite(hanging);
  assert.ok(after < before, 'losing the queen must lower the evaluation');
  assert.equal(gradeMove(before, after).grade, 'blunder');
  setLanguage('en');
  assert.match(coachLine('blunder', { last_move: 'Qxe5+', name: 'Vera' }), /Qxe5\+.*Vera/);
  setLanguage('tr');
  assert.match(coachLine('best', { last_move: 'Nxd5', name: 'Vera' }), /Nxd5/);
});

test('live game PGN export includes player and bot moves', () => {
  const chess = new Chess();
  const moves = [];
  for (const san of ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4']) moves.push(chess.move(san));
  const pgn = buildGamePgn(moves, { white: 'Selim', black: 'Vera Vortex', date: new Date(Date.UTC(2026, 11, 16)) });
  assert.match(pgn, /\[White "Selim"\]/);
  assert.match(pgn, /\[Black "Vera Vortex"\]/);
  assert.match(pgn, /\[Date "2026\.12\.16"\]/);
  assert.match(pgn, /1\. e4 c5 2\. Nf3 d6 3\. d4 cxd4 \*/);
  const parsed = parsePgnCollection(pgn);
  assert.equal(parsed.errors.length, 0);
  assert.equal(parsed.games[0].plyCount, 6);
  assert.equal(parsed.games[0].moves[5].san, 'cxd4');
  assert.equal(parsed.games[0].moves[5].color, 'b');
});

test('move event detection fires every play trigger', () => {
  const triggered = new Set();
  const run = (context) => {
    for (const event of detectMoveEvents(context)) triggered.add(event.trigger);
  };
  const white = (san, extra = {}) => ({ color: 'w', san, flags: '', ...extra });
  const black = (san, extra = {}) => ({ color: 'b', san, flags: '', ...extra });
  const twoPlies = [{ color: 'w' }, { color: 'b' }];
  const opening = { opening: 'Sicilian Defense', openingLocked: true };
  // Bot first move + opening recognised (ply 2).
  run({ move: black('c5'), moves: twoPlies, ...opening });
  // First capture, tactical capture, castling, en passant, promotion, queen capture, checks.
  const firstCapture = white('exd5', { captured: 'p' });
  run({ move: firstCapture, moves: [...twoPlies, firstCapture], ...opening, beforeEval: 0, afterEval: 100 });
  const tacticalCapture = white('Nxf7', { captured: 'p' });
  run({ move: tacticalCapture, moves: [...twoPlies, firstCapture, black('e5'), tacticalCapture], ...opening, beforeEval: 0, afterEval: 100 });
  run({ move: white('O-O'), moves: [...twoPlies, white('O-O')], ...opening });
  const enPassant = white('exd6', { flags: 'e', captured: 'p' });
  run({ move: enPassant, moves: [...twoPlies, enPassant], ...opening });
  const promotion = white('e8=Q', { promotion: 'q' });
  run({ move: promotion, moves: [...twoPlies, promotion], ...opening });
  const queenCapture = white('Qxd8', { captured: 'q' });
  run({ move: queenCapture, moves: [...twoPlies, queenCapture], ...opening });
  run({ move: white('Qh5+'), moves: [...twoPlies, white('Qh5+')], ...opening });
  // Own prep at ply 4 with a known opening.
  run({ move: black('d6'), moves: [...twoPlies, white('Nf3'), black('d6')], ...opening });
  // Blunders, critical position, material, endgame, fast and slow player moves.
  run({ move: white('Qxe5+'), moves: [...twoPlies, white('Qxe5+')], ...opening, beforeEval: 100, afterEval: -400 });
  run({ move: black('Nxe5'), moves: [...twoPlies, white('Qxe5+'), black('Nxe5')], ...opening, beforeEval: -400, afterEval: 200 });
  run({ move: black('Qxh1'), moves: [...twoPlies], ...opening, botAdv: 5 });
  run({ move: black('Qxh1'), moves: [...twoPlies], ...opening, botAdv: -5 });
  run({ move: black('Kf1'), moves: Array.from({ length: 16 }, () => ({ color: 'w' })), ...opening, pieceCount: 8 });
  run({ move: white('d4'), moves: [...twoPlies, white('d4')], ...opening, thinkMs: 600 });
  run({ move: white('d4'), moves: [...twoPlies, white('d4')], ...opening, thinkMs: 30000 });
  const expected = [
    'bot_first_move', 'opening_recognized', 'castle', 'en_passant', 'promotion', 'queen_captured',
    'first_capture', 'tactical_hit', 'check_given', 'in_check', 'playing_own_prep',
    'blunder_opponent', 'blunder_self', 'critical_position', 'material_ahead', 'material_behind',
    'endgame_entered', 'opponent_fast_move', 'opponent_slow_move'
  ];
  for (const trigger of expected) assert.ok(triggered.has(trigger), `missing ${trigger}`);
  // Every non-boundary, non-custom trigger is covered by move events.
  const boundaries = ['game_start', 'idle_banter', 'game_win', 'game_loss', 'draw', 'game_draw', 'special_move', 'move_sequence', 'planned_sequence'];
  for (const trigger of TRIGGERS) {
    if (!boundaries.includes(trigger)) assert.ok(triggered.has(trigger), `uncovered trigger ${trigger}`);
  }
  for (const trigger of ['first_capture', 'castle', 'promotion', 'queen_captured', 'critical_position']) {
    const line = getDefaultCharacter('vera').dialogues.find((item) => item.trigger === trigger);
    assert.ok(line, `vera has a line for ${trigger}`);
  }
});

test('triggers are stored with English keys and resolve labels in both languages', () => {
  assert.equal(resolveTrigger('Rok yapıldı').trigger, 'castle');
  assert.equal(resolveTrigger('rok yapildi').trigger, 'castle');
  assert.equal(resolveTrigger('Castled').trigger, 'castle');
  assert.equal(resolveTrigger('İlk taş alındı').trigger, 'first_capture');
  assert.equal(resolveTrigger('First capture').trigger, 'first_capture');
  assert.equal(resolveTrigger('tactical_hit').trigger, 'tactical_hit');
  const custom = resolveTrigger('Kendi Olayım');
  assert.equal(custom.custom, true);
  assert.equal(custom.trigger, 'kendi_olayim');
  // Legacy Turkish trigger on a custom line becomes an English key plus TR/EN labels.
  const migrated = normalizeDialogueTrigger({ id: 'custom-old', trigger: 'Kendi Olayım', text: 'özel' });
  assert.equal(migrated.trigger, 'kendi_olayim');
  assert.deepEqual(migrated.triggerLabels, { tr: 'Kendi Olayım', en: 'Kendi Olayim' });
  // Built-in trigger typed in Turkish is stored with the English key and needs no custom labels.
  const builtin = normalizeDialogueTrigger({ id: 'custom-old-2', trigger: 'Rok yapıldı', text: 'özel' });
  assert.equal(builtin.trigger, 'castle');
  assert.equal(builtin.triggerLabels, undefined);
  // The migration also runs when a saved character is normalized on load.
  const pack = normalizePack({ profile: { id: 'legacy-trigger' }, dialogues: [{ id: 'c1', trigger: 'Rok yapıldı', text: 'kale' }] });
  assert.equal(pack.dialogues[0].trigger, 'castle');
  assert.equal(pack.dialogues[0].triggerLabels, undefined);
});

test('studio lines keep an optional English text and fall back to Turkish when it is empty', () => {
  const withEn = { id: 'custom-en', trigger: 'castle', text: 'Rok yaptın.', textEn: 'You castled.' };
  const kept = fillDialogueEnglish({ ...withEn });
  assert.equal(kept.textEn, 'You castled.');
  const trOnly = fillDialogueEnglish({ id: 'custom-tr', trigger: 'castle', text: 'Rok yaptın.' });
  assert.equal(trOnly.textEn, undefined);
});

const SELIM_GAMES = `[Event "A"]
[White "Selim125"]
[Black "RivalA"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O Nf6 1-0

[Event "B"]
[White "RivalB"]
[Black "Selim125 (1500)"]

1. e4 c5 2. Nf3 d6 3. d4 cxd4 1-0`;

test('PGN analysis reads only the entered player moves and finds both colors', () => {
  const profile = analyzePgn(SELIM_GAMES, {}, { playerName: 'selim125' });
  assert.equal(profile.player.mode, 'input');
  assert.equal(profile.player.name, 'Selim125');
  assert.equal(profile.player.whiteGames, 1);
  assert.equal(profile.player.blackGames, 1);
  assert.equal(profile.player.rotation, 'alternating');
  assert.equal(profile.player.matchedGames, 2);
  assert.equal(profile.analyzedPlies, 7);
  const moves = profile.moveFingerprint.map((entry) => entry.move);
  for (const own of ['e4', 'Nf3', 'Bc4', 'O-O', 'c5', 'd6', 'cxd4']) assert.ok(moves.includes(own), own);
  for (const rival of ['e5', 'Nc6', 'Bc5', 'Nf6', 'd4']) assert.ok(!moves.includes(rival), rival);
  assert.ok(profile.openingFingerprint.some((entry) => entry.opening === 'Sicilian Defense' && entry.moves.length));
});

test('PGN player falls back to the repeated name, then to a warning when it is missing', () => {
  const auto = detectPgnPlayer(parsePgnCollection(SELIM_GAMES).games);
  assert.equal(auto.mode, 'auto');
  assert.equal(auto.name, 'Selim125');
  assert.equal(auto.rotation, 'alternating');
  const missing = detectPgnPlayer(parsePgnCollection(SELIM_GAMES).games, 'Nobody');
  assert.equal(missing.mode, 'auto');
  assert.equal(missing.missingName, 'Nobody');
  const none = analyzePgn(SAMPLE_PGN, {}, { playerName: 'Nobody' });
  assert.equal(none.player.mode, 'all');
  assert.equal(none.analyzedPlies, 20);
});

test('PGN book uses position keys and reads White moves as Black moves', () => {
  const profile = analyzePgn(SELIM_GAMES, {}, { playerName: 'Selim125' });
  const afterE4 = new Chess();
  afterE4.move('e4');
  assert.equal(findBookMove(afterE4, profile)?.san, 'c5');
  const whiteOnly = analyzePgn(`[Event "W"]
[White "Selim125"]
[Black "RivalC"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 1-0`, {}, { playerName: 'Selim125' });
  assert.equal(whiteOnly.player.rotation, 'white');
  const position = new Chess();
  position.move('e4');
  assert.equal(findBookMove(position, whiteOnly)?.san, 'e5');
  position.move('e5');
  position.move('Nf3');
  assert.equal(findBookMove(position, whiteOnly)?.san, 'Nf6');
  assert.equal(mirrorFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e3 0 1'), 'rnbqkbnr/pppp1ppp/8/4p3/8/8/PPPPPPPP/RNBQKBNR b KQkq e6');
});

test('real Chess.com PGN with Selim125 on both colors feeds only his moves', () => {
  const pgn = readFileSync(new URL('./fixtures/selim125-chesscom.pgn', import.meta.url), 'utf8');
  const collection = parsePgnCollection(pgn);
  assert.equal(collection.errors.length, 0);
  assert.equal(collection.games.length, 3);
  const profile = analyzePgn(pgn, {}, { playerName: 'Selim125' });
  assert.equal(profile.player.mode, 'input');
  assert.equal(profile.player.whiteGames, 1);
  assert.equal(profile.player.blackGames, 2);
  assert.equal(profile.player.matchedGames, 3);
  assert.equal(profile.player.rotation, 'alternating');
  const moves = profile.moveFingerprint.map((entry) => entry.move);
  for (const own of ['d4', 'c3', 'e5', 'c6', 'Ne7', 'f6']) assert.ok(moves.includes(own), own);
  for (const rival of ['Qxa5', 'Bb3', 'Qh5+']) assert.ok(!moves.includes(rival), rival);
  // As Black in two games Selim answered 1. e4 with 1...e5, so the live bot does the same.
  const afterE4 = new Chess();
  afterE4.move('e4');
  assert.equal(findBookMove(afterE4, profile)?.san, 'e5');
});

test('TR and EN dictionaries have the same keys with no empty values', () => {
  const trKeys = Object.keys(DICTIONARY.tr).sort();
  const enKeys = Object.keys(DICTIONARY.en).sort();
  assert.deepEqual(trKeys, enKeys);
  for (const key of trKeys) {
    assert.ok(String(DICTIONARY.tr[key]).trim(), `tr empty: ${key}`);
    assert.ok(String(DICTIONARY.en[key]).trim(), `en empty: ${key}`);
  }
});

test('PGN summary and opening status follow the selected language', () => {
  const collection = parsePgnCollection(SAMPLE_PGN);
  setLanguage('tr');
  assert.match(formatPgnSummary(collection), /^1 oyun · 20 yarım hamle$/);
  assert.equal(t('match.unclassified'), 'AÇILIŞ BELİRLENEMEDİ');
  setLanguage('en');
  assert.match(formatPgnSummary(collection), /^1 game · 20 plies$/);
  assert.equal(t('match.unclassified'), 'UNCLASSIFIED OPENING');
  assert.equal(t('dna.eyebrow'), '01 / DNA PROFILE');
  setLanguage('tr');
  assert.equal(t('dna.local'), 'YEREL MODEL');
  assert.equal(t('dna.eyebrow'), '01 / DNA PROFİLİ');
  assert.equal(t('moves.eyebrow'), 'HAMLE KAYDI');
  assert.equal(t('chat.eyebrow'), 'CANLI DİYALOG');
});

test('avatar is deterministic SVG and reacts to the mood', () => {
  const profile = getDefaultCharacter('vera').profile;
  const first = avatarSvg(profile, { size: 40 });
  assert.equal(first, avatarSvg(profile, { size: 40 }));
  assert.match(first, /^<svg /);
  assert.match(first, /width="40"/);
  const happy = avatarSvg(profile, { size: 40, mood: 'cocky' });
  const tilted = avatarSvg(profile, { size: 40, mood: 'tilted' });
  assert.notEqual(happy, tilted);
  const clean = avatarSvg({ id: 'x', accent: 'javascript:alert(1)' });
  assert.ok(!clean.includes('javascript'));
});
