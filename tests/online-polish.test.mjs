import test from 'node:test';
import assert from 'node:assert/strict';
import { OPENING_BOOK, detectOpeningFromMoves, detectOpeningName, lookupOpening } from '../src/lib/openings.js';
import { fetchChessComPgn, fetchLichessPgn, fetchOnlinePgn, normalizeHandle } from '../src/lib/online.js';
import { hapticForMove, triggerHaptic } from '../src/lib/haptics.js';
import { speakDialogue, stopSpeaking, voiceProfileForCharacter } from '../src/lib/tts.js';
import { analyzePgn } from '../src/lib/analyzer.js';

test('expanded opening book recognizes 50+ distinct ECO openings accurately', () => {
  const uniqueNames = new Set(OPENING_BOOK.map((entry) => entry.opening));
  assert.ok(uniqueNames.size >= 50, `expected >= 50 unique openings, got ${uniqueNames.size}`);

  assert.equal(detectOpeningName(['e4', 'c5', 'Nf3', 'd6']), 'Sicilian Defense');
  assert.equal(detectOpeningName(['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6']), 'Ruy Lopez');
  assert.equal(detectOpeningName(['d4', 'd5', 'Bf4', 'Nf6']), 'London System');
  assert.equal(detectOpeningName(['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7']), "King's Indian Defense");
  assert.equal(detectOpeningName(['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'd5']), 'Grünfeld Defense');
  assert.equal(detectOpeningName(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4']), 'Evans Gambit');
  assert.equal(detectOpeningName(['e4', 'd5', 'exd5', 'Qxd5']), 'Scandinavian Defense');
  assert.equal(detectOpeningName(['c4', 'e5']), 'English Opening');

  const london = detectOpeningFromMoves(['d4', 'Nf6', 'Bf4']);
  assert.equal(london.eco, 'D02');
  assert.equal(lookupOpening('London System')?.eco, 'D02');

  const pgn = `[Event "London Test"]
[White "Selim125"]
[Black "Rival"]

1. d4 d5 2. Bf4 Nf6 3. e3 e6 1-0`;
  const profile = analyzePgn(pgn, {}, { playerName: 'Selim125' });
  assert.equal(profile.openingFingerprint[0].opening, 'London System');
});

test('fetchChessComPgn pulls latest archives, skips non-standard variants and handles 404', async () => {
  assert.equal(normalizeHandle(' @Selim125 '), 'Selim125');

  const mockFetch = async (url) => {
    if (url.includes('/player/ghost/')) return new Response('{}', { status: 404 });
    if (url.endsWith('/games/archives')) {
      return new Response(JSON.stringify({
        archives: ['https://api.chess.com/pub/player/selim125/games/2026/12']
      }), { status: 200 });
    }
    return new Response(JSON.stringify({
      games: [
        { rules: 'chess960', pgn: '[Event "960"]\n\n1. e4 e5 *' },
        { rules: 'chess', pgn: '[Event "Live Chess"]\n[White "Selim125"]\n[Black "Opp"]\n\n1. d4 d5 2. Bf4 Nf6 1-0' }
      ]
    }), { status: 200 });
  };

  const result = await fetchChessComPgn('Selim125', { fetchImpl: mockFetch });
  assert.equal(result.platform, 'chesscom');
  assert.equal(result.gamesCount, 1);
  assert.match(result.pgn, /1\. d4 d5 2\. Bf4 Nf6/);

  await assert.rejects(() => fetchChessComPgn('ghost', { fetchImpl: mockFetch }), { code: 'online.notFound' });
});

test('fetchLichessPgn returns PGN text via unified fetchOnlinePgn', async () => {
  const mockFetch = async () => new Response('[Event "Rated Blitz"]\n[White "Selim125"]\n[Black "Bot"]\n\n1. e4 c5 1-0', { status: 200 });
  const res = await fetchOnlinePgn({ platform: 'lichess', username: 'Selim125', fetchImpl: mockFetch });
  assert.equal(res.platform, 'lichess');
  assert.equal(res.gamesCount, 1);
  assert.match(res.pgn, /1\. e4 c5/);
});

test('haptics and TTS safely trigger patterns and voice profiles', () => {
  assert.equal(hapticForMove({ san: 'Qh5+' }), 'check');
  assert.equal(hapticForMove({ san: 'e8=Q', promotion: 'q' }), 'promotion');
  assert.equal(hapticForMove({ san: 'O-O', flags: 'k' }), 'castle');
  assert.equal(hapticForMove({ san: 'Nxd4', captured: 'p' }), 'capture');
  assert.equal(hapticForMove({ san: 'Nf3' }), 'move');

  let vibrated = null;
  assert.equal(triggerHaptic('check', { vibrateImpl: (p) => { vibrated = p; } }), true);
  assert.ok(Array.isArray(vibrated));

  const aggressiveVoice = voiceProfileForCharacter({ stats: { aggressiveness: 0.85 } }, 'cocky');
  const calmVoice = voiceProfileForCharacter({ stats: { aggressiveness: 0.3 } }, 'sarcastic');
  assert.ok(aggressiveVoice.rate > calmVoice.rate);

  const spoken = [];
  let cancelled = false;
  class FakeUtterance { constructor(text) { this.text = text; } }
  const fakeSpeech = {
    cancel: () => { cancelled = true; },
    getVoices: () => [{ lang: 'tr-TR', name: 'TR' }],
    speak: (u) => spoken.push(u)
  };
  assert.equal(speakDialogue('Güzel hamle!', { lang: 'tr', speech: fakeSpeech, UtteranceCtor: FakeUtterance }), true);
  assert.equal(cancelled, true);
  assert.equal(spoken.length, 1);
  assert.equal(spoken[0].lang, 'tr-TR');
  stopSpeaking(fakeSpeech);
});
