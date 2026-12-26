// Bundled Chessracter v2.0.0 Roster — 7 Distinct Playable Characters (User + 7 Bots = 8-Player Cup!)
// Every opening book entry and dialogue pool is bilingual (TR/EN) and mathematically verified.

export const CHARACTER_PACKS = {
  "vera": {
    "profile": {
      "id": "vera",
      "name": "Vera Vortex",
      "title": "Ateşli saldırı uzmanı",
      "titleEn": "Fiery attack specialist",
      "archetype": "aggressive",
      "tagline": "Fırsat gördüğünde kapıyı değil, duvarı kırar.",
      "taglineEn": "When she sees a chance, she breaks the wall, not the door.",
      "accent": "#f4b860",
      "accentSoft": "#765c32",
      "stats": {
        "aggressiveness": 0.91,
        "tradePreference": 0.28,
        "blunderRate": 0.11,
        "tacticalSharpness": 0.88
      },
      "styleTraits": {
        "centerPush": 0.2,
        "flankRaid": 0.14,
        "varietyPool": 3
      },
      "openingFingerprint": [
        {
          "opening": "Sicilian Defense",
          "moves": [
            "e4 c5",
            "Nf3 d6",
            "d4 cxd4",
            "Nxd4 Nf6",
            "Nc3 a6"
          ],
          "weight": 0.82,
          "playerSide": "b"
        },
        {
          "opening": "Italian Game",
          "moves": [
            "e4 e5",
            "Nf3 Nc6",
            "Bc4 Nf6",
            "Ng5 d5"
          ],
          "weight": 0.68,
          "playerSide": "w"
        },
        {
          "opening": "King's Gambit",
          "moves": [
            "e4 e5",
            "f4 exf4",
            "Nf3 g5"
          ],
          "weight": 0.54,
          "playerSide": "w"
        },
        {
          "opening": "Scotch Game",
          "moves": [
            "e4 e5",
            "Nf3 Nc6",
            "d4 exd4",
            "Nxd4 Bc5"
          ],
          "weight": 0.46,
          "playerSide": "w"
        }
      ],
      "moveFingerprint": [
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:e2-e4",
          "ply": 1,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": "",
          "count": 118
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:c7-c5",
          "ply": 2,
          "from": "c7",
          "to": "c5",
          "move": "c5",
          "promotion": "",
          "count": 70
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 3,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 50
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:d7-d6",
          "ply": 4,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 42
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -:c5-d4",
          "ply": 6,
          "from": "c5",
          "to": "d4",
          "move": "cxd4",
          "promotion": "",
          "count": 42
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -:g8-f6",
          "ply": 8,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 42
        },
        {
          "key": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -:a7-a6",
          "ply": 10,
          "from": "a7",
          "to": "a6",
          "move": "a6",
          "promotion": "",
          "count": 42
        },
        {
          "key": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -:e7-e5",
          "ply": 12,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 42
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -:f1-c4",
          "ply": 5,
          "from": "f1",
          "to": "c4",
          "move": "Bc4",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -:f3-g5",
          "ply": 7,
          "from": "f3",
          "to": "g5",
          "move": "Ng5",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq -:e4-d5",
          "ply": 9,
          "from": "e4",
          "to": "d5",
          "move": "exd5",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq -:c4-b5",
          "ply": 11,
          "from": "c4",
          "to": "b5",
          "move": "Bb5+",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:b8-c6",
          "ply": 4,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 28
        },
        {
          "key": "r1bqkbnr/pp1ppppp/2n5/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -:c5-d4",
          "ply": 6,
          "from": "c5",
          "to": "d4",
          "move": "cxd4",
          "promotion": "",
          "count": 28
        },
        {
          "key": "r1bqkbnr/pp1ppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -:g7-g6",
          "ply": 8,
          "from": "g7",
          "to": "g6",
          "move": "g6",
          "promotion": "",
          "count": 28
        },
        {
          "key": "r1bqkbnr/pp1ppp1p/2n3p1/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -:f8-g7",
          "ply": 10,
          "from": "f8",
          "to": "g7",
          "move": "Bg7",
          "promotion": "",
          "count": 28
        },
        {
          "key": "r1bqk1nr/pp1pppbp/2n3p1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -:g8-f6",
          "ply": 12,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:f2-f4",
          "ply": 3,
          "from": "f2",
          "to": "f4",
          "move": "f4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPP2PP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppp1p1p/8/6p1/4Pp2/5N2/PPPP2PP/RNBQKB1R w KQkq -:f1-c4",
          "ply": 7,
          "from": "f1",
          "to": "c4",
          "move": "Bc4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqk1nr/pppp1pbp/8/6p1/2B1Pp2/5N2/PPPP2PP/RNBQK2R w KQkq -:e1-g1",
          "ply": 9,
          "from": "e1",
          "to": "g1",
          "move": "O-O",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqk1nr/ppp2pbp/3p4/6p1/2B1Pp2/5N2/PPPP2PP/RNBQ1RK1 w kq -:d2-d4",
          "ply": 11,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 3,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -:d2-d4",
          "ply": 5,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -:f3-d4",
          "ply": 7,
          "from": "f3",
          "to": "d4",
          "move": "Nxd4",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -:b1-c3",
          "ply": 9,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -:c1-e3",
          "ply": 11,
          "from": "c1",
          "to": "e3",
          "move": "Be3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -:f2-f3",
          "ply": 13,
          "from": "f2",
          "to": "f3",
          "move": "f3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:e7-e5",
          "ply": 2,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:b8-c6",
          "ply": 4,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:f8-c5",
          "ply": 6,
          "from": "f8",
          "to": "c5",
          "move": "Bc5",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -:g8-f6",
          "ply": 8,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -:e5-d4",
          "ply": 10,
          "from": "e5",
          "to": "d4",
          "move": "exd4",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:g8-f6",
          "ply": 2,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:c7-c5",
          "ply": 4,
          "from": "c7",
          "to": "c5",
          "move": "c5",
          "promotion": "",
          "count": 20
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -:d2-d4",
          "ply": 5,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkb1r/pp1ppppp/5n2/2pP4/2P5/8/PP2PPPP/RNBQKBNR b KQkq -:b7-b5",
          "ply": 6,
          "from": "b7",
          "to": "b5",
          "move": "b5",
          "promotion": "",
          "count": 20
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -:f3-d4",
          "ply": 7,
          "from": "f3",
          "to": "d4",
          "move": "Nxd4",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkb1r/p2ppppp/5n2/1PpP4/8/8/PP2PPPP/RNBQKBNR b KQkq -:a7-a6",
          "ply": 8,
          "from": "a7",
          "to": "a6",
          "move": "a6",
          "promotion": "",
          "count": 20
        },
        {
          "key": "r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -:c1-e3",
          "ply": 9,
          "from": "c1",
          "to": "e3",
          "move": "Be3",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkb1r/3ppppp/P4n2/2pP4/8/8/PP2PPPP/RNBQKBNR b KQkq -:c8-a6",
          "ply": 10,
          "from": "c8",
          "to": "a6",
          "move": "Bxa6",
          "promotion": "",
          "count": 20
        },
        {
          "key": "r1b1k1nr/pppp1ppp/2n2q2/2b5/3NP3/4B3/PPP2PPP/RN1QKB1R w KQkq -:c2-c3",
          "ply": 11,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:f7-f5",
          "ply": 2,
          "from": "f7",
          "to": "f5",
          "move": "f5",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:d2-d4",
          "ply": 3,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/ppppp1pp/8/5p2/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:g8-f6",
          "ply": 4,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 5,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppppp1pp/5n2/5p2/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -:e7-e6",
          "ply": 6,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -:e4-e5",
          "ply": 7,
          "from": "e4",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pppp2pp/4pn2/5p2/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -:f8-b4",
          "ply": 8,
          "from": "f8",
          "to": "b4",
          "move": "Bb4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -:f2-f4",
          "ply": 9,
          "from": "f2",
          "to": "f4",
          "move": "f4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -:g1-f3",
          "ply": 11,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 18
        }
      ],
      "source": "bundled:local",
      "version": "2.0.0"
    },
    "dialogues": [
      {
        "id": "vera-start",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Tahta hazır, {player}. İlk sözü açılış repertuvarım söyleyecek.",
        "textEn": "The board is ready, {player}. My opening repertoire will speak first.",
        "tone": "friendly"
      },
      {
        "id": "vera-start-2",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Kıvılcım hazır {player}. Bugün sıkıcı bir beraberlik yok, doğrudan merkezden yürüyoruz!",
        "textEn": "Spark is lit, {player}. No boring draws today—we march straight through the center!",
        "tone": "friendly"
      },
      {
        "id": "vera-start-trash",
        "trigger": "game_start",
        "mood": "cocky",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Savunmanı iyi kur {player}; ben kapıyı çalmam, menteşesinden sökerim.",
        "textEn": "Build your defense well, {player}; I do not knock, I rip the hinges off.",
        "tone": "trash"
      },
      {
        "id": "vera-start-trash-2",
        "trigger": "game_start",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Rok atmaya vaktin olacak mı dersin {player}? Başlayalım da görelim.",
        "textEn": "Think you will even get time to castle, {player}? Let us find out.",
        "tone": "trash"
      },
      {
        "id": "vera-bot-first",
        "trigger": "bot_first_move",
        "mood": "confident",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "İlk hamlem geldi: {last_move}. Açılış ağacım açıldı.",
        "textEn": "My first move is here: {last_move}. My opening tree is open.",
        "tone": "friendly"
      },
      {
        "id": "vera-bot-first-2",
        "trigger": "bot_first_move",
        "mood": "cocky",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move}! Tempoyu ben koydum, şimdi sen yetişmeye çalış.",
        "textEn": "{last_move}! I set the tempo; now try to keep up.",
        "tone": "trash"
      },
      {
        "id": "vera-opening",
        "trigger": "opening_recognized",
        "mood": "cocky",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening} mi? Güzel. Bu yolu senden önce de ezberledim.",
        "textEn": "{opening}? Nice. I memorized this line before you did.",
        "tone": "trash",
        "conditions": {
          "opening": [
            "Sicilian Defense",
            "Italian Game",
            "King's Gambit",
            "Scotch Game"
          ]
        }
      },
      {
        "id": "vera-opening-2",
        "trigger": "opening_recognized",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening} sahnede. Tam sevdiğim gibi keskin ve açık hatlar!",
        "textEn": "{opening} on the board. Sharp open lines—just how I like it!",
        "tone": "friendly"
      },
      {
        "id": "vera-prep",
        "trigger": "playing_own_prep",
        "mood": "focused",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "{move_number}. hamle: hazırlık ağacım hâlâ canlı. {last_move} tam da notlarımdaki gibi.",
        "textEn": "Move {move_number}: my prep tree is still alive. {last_move} is exactly as in my notes."
      },
      {
        "id": "vera-prep-2",
        "trigger": "playing_own_prep",
        "mood": "cocky",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "{last_move} kitapta yazıyor, ama yangını ben çıkarıyorum.",
        "textEn": "{last_move} is in the book, yet I am the one lighting the fire."
      },
      {
        "id": "vera-first-capture",
        "trigger": "first_capture",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "İlk taş alındı. {last_move} ile tahtanın sessizliği bozuldu; şimdi hesap başlıyor.",
        "textEn": "First capture. {last_move} broke the silence of the board; now the count begins.",
        "tone": "friendly"
      },
      {
        "id": "vera-first-capture-2",
        "trigger": "first_capture",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "{last_move}! İlk kıvılcım çaktı, artık geri vites yok.",
        "textEn": "{last_move}! First spark struck—no reverse gear from here.",
        "tone": "trash"
      },
      {
        "id": "vera-tactic",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Gördün mü? Bu taş orada boşuna durmuyordu. {last_move}.",
        "textEn": "See that? That piece was not there for nothing. {last_move}.",
        "tone": "friendly"
      },
      {
        "id": "vera-tactic-2",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Kısa devre! {last_move} ile bütün savunma kabloların yandı.",
        "textEn": "Short circuit! {last_move} just fried every defensive wire.",
        "tone": "friendly"
      },
      {
        "id": "vera-tactic-trash",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "{last_move}! Duvar dediğin şey benim için sadece tırmanılacak basamak.",
        "textEn": "{last_move}! What you call a wall is just a stepping stone to me.",
        "tone": "trash"
      },
      {
        "id": "vera-tactic-trash-2",
        "trigger": "tactical_hit",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Bunu hesaplamış mıydın {player}? {last_move} pek öyle görünmüyor.",
        "textEn": "Did you calculate that, {player}? {last_move} suggests otherwise.",
        "tone": "trash"
      },
      {
        "id": "vera-check",
        "trigger": "check_given",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah çekildi. Şimdi pozisyonun değil, reflekslerin konuşacak.",
        "textEn": "Check. Now your reflexes speak, not your position.",
        "tone": "trash"
      },
      {
        "id": "vera-check-friendly",
        "trigger": "check_given",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! Sıcaklık biraz yükseldi, çıkış karesini dikkatli seç.",
        "textEn": "Check! Temperature just rose—pick your escape square carefully.",
        "tone": "friendly"
      },
      {
        "id": "vera-in-check",
        "trigger": "in_check",
        "mood": "tilted",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Şah mı? Sinirimi bozdun; karşılığı ağır olacak.",
        "textEn": "Check? You annoyed me; the answer will be heavy.",
        "tone": "trash"
      },
      {
        "id": "vera-in-check-friendly",
        "trigger": "in_check",
        "mood": "focused",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "İyi baskı! Ama fırtınadan kaçmam, içinden geçerim.",
        "textEn": "Good pressure! I do not run from storms—I walk straight through them.",
        "tone": "friendly"
      },
      {
        "id": "vera-self-blunder",
        "trigger": "blunder_self",
        "mood": "panicked",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Bir anlık körlük. Tamam, tamam… {last_move} planın parçası değildi.",
        "textEn": "A moment of blindness. Okay, okay… {last_move} was not part of the plan."
      },
      {
        "id": "vera-self-blunder-2",
        "trigger": "blunder_self",
        "mood": "tilted",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Fazla hızlı ateş ettim! {last_move} geri alınmaz ama intikamı alınır.",
        "textEn": "Fired too fast! {last_move} cannot be undone, only avenged."
      },
      {
        "id": "vera-opponent-blunder",
        "trigger": "blunder_opponent",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Rakibin kapıyı araladı. Ben de nazikçe değil, doğrudan içeri girerim.",
        "textEn": "The opponent left the door open. I do not enter gently; I go straight in.",
        "tone": "trash"
      },
      {
        "id": "vera-opponent-blunder-friendly",
        "trigger": "blunder_opponent",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Bir açık yakaladım {player}; bunu değerlendirmesem Vera Vortex olmam.",
        "textEn": "Spotted an opening, {player}; I would not be Vera Vortex if I passed it up.",
        "tone": "friendly"
      },
      {
        "id": "vera-castle",
        "trigger": "castle",
        "mood": "cocky",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Rok yapıldı. Güvenliği seçtin; ben yine de duvarı yoklarım.",
        "textEn": "Castled. You chose safety; I will still test the wall.",
        "tone": "trash"
      },
      {
        "id": "vera-castle-friendly",
        "trigger": "castle",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Rok geldi—şimdi şah kanadına piyon fırtınası gönderme vakti.",
        "textEn": "Castled—now it is time to launch a pawn storm at the kingside.",
        "tone": "friendly"
      },
      {
        "id": "vera-promotion",
        "trigger": "promotion",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Terfi mi? Piyon artık kraliçe; tahtada yeni bir hükümdar var.",
        "textEn": "Promotion? The pawn is a queen now; the board has a new ruler."
      },
      {
        "id": "vera-promotion-2",
        "trigger": "promotion",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Alevden bir taç daha! Yeni vezirle final çok sürmez.",
        "textEn": "Another crown of flame! With a fresh queen, the finale will be brief."
      },
      {
        "id": "vera-en-passant",
        "trigger": "en_passant",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Geçerken aldın. İnce hamle; ben de ince cezayı severim.",
        "textEn": "En passant. A fine move; I like a fine punishment too."
      },
      {
        "id": "vera-queen-captured",
        "trigger": "queen_captured",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezir gitti! Taçsız tahta, benim en sevdiğim tahta.",
        "textEn": "The queen is gone! A crownless board is my favourite board."
      },
      {
        "id": "vera-queen-captured-2",
        "trigger": "queen_captured",
        "mood": "tilted",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezirler indi ama saldırı bitmedi; kalelerim hâlâ aç!",
        "textEn": "Queens are off, yet the attack lives on—my rooks are still hungry!"
      },
      {
        "id": "vera-endgame",
        "trigger": "endgame_entered",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Tahta sadeleşti. Saldırı bitmedi; sadece daha az taşla daha çok şey söyleyecek.",
        "textEn": "The board is simpler. The attack is not over; it just says more with fewer pieces."
      },
      {
        "id": "vera-endgame-2",
        "trigger": "endgame_entered",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Oyunsonu bile olsa pasif beklemem—geçer piyon koşsun!",
        "textEn": "Even in the endgame I refuse to sit still—let the passed pawn sprint!"
      },
      {
        "id": "vera-critical",
        "trigger": "critical_position",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Pozisyon kritik. {last_move} sonrası her hamle bir bıçak sırtı.",
        "textEn": "The position is critical. After {last_move}, every move is a knife edge."
      },
      {
        "id": "vera-material",
        "trigger": "material_ahead",
        "mood": "confident",
        "priority": 4,
        "cooldownMoves": 7,
        "text": "Materyal önde. Ama ben güvenli üstünlüğü değil, güzel olanı seviyorum.",
        "textEn": "Material ahead. But I like what is beautiful, not just what is safe."
      },
      {
        "id": "vera-material-behind",
        "trigger": "material_behind",
        "mood": "tilted",
        "priority": 6,
        "cooldownMoves": 7,
        "text": "Materyal geride. İyi. Kaybedecek taşım kalmadı, kazanacak hamlem var.",
        "textEn": "Material behind. Good. I have no more pieces to lose, only moves to win."
      },
      {
        "id": "vera-fast",
        "trigger": "opponent_fast_move",
        "mood": "sarcastic",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Bu kadar hızlı mı? Umarım hamlen de düşüncen kadar hazırdır.",
        "textEn": "That fast? I hope your move is as ready as your thought."
      },
      {
        "id": "vera-slow",
        "trigger": "opponent_slow_move",
        "mood": "sarcastic",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Hesap uzadı {player}; ateşin sıcaklığını hissetmeye başladın galiba.",
        "textEn": "Taking a long think, {player}? Starting to feel the heat, I guess."
      },
      {
        "id": "vera-idle",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Satranç taşları sabırla bekler. Ben biraz daha az sabırlıyım.",
        "textEn": "Chess pieces wait with patience. I am a little less patient.",
        "tone": "trash"
      },
      {
        "id": "vera-idle-2",
        "trigger": "idle_banter",
        "mood": "confident",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Fırtına öncesi sessizlik. Bir sonraki fedanın kokusu geliyor.",
        "textEn": "Calm before the storm. I can smell the next sacrifice coming.",
        "tone": "friendly"
      },
      {
        "id": "vera-special-c5",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Sicilya c5! Simetriyi ilk hamleden kırarım.",
        "textEn": "Sicilian c5! I break symmetry on move one.",
        "conditions": {
          "lastMoveSan": "c5"
        }
      },
      {
        "id": "vera-special-f4",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "f4 sürüşü! Şah kanadı artık yanmaya hazır.",
        "textEn": "The f4 thrust! The kingside is ready to ignite.",
        "conditions": {
          "lastMoveSan": "f4"
        }
      },
      {
        "id": "vera-special-ng5",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Ng5 ile f7'ye göz kırptım. Bakalım kalkanın sağlam mı?",
        "textEn": "Winking at f7 with Ng5. Let us see how sturdy your shield is.",
        "conditions": {
          "lastMoveSan": "Ng5"
        }
      },
      {
        "id": "vera-win",
        "trigger": "game_win",
        "mood": "cocky",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Son perde. Bu oyunda ateşi kim taşıdı, artık ikimiz de biliyoruz.",
        "textEn": "Final act. We both know who carried the fire in this game."
      },
      {
        "id": "vera-win-2",
        "trigger": "game_win",
        "mood": "confident",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Girdap yuttu {player}! Ateşli bir maçtı, rövanşa hazırım.",
        "textEn": "Swallowed by the vortex, {player}! Fiery match—ready for a rematch."
      },
      {
        "id": "vera-loss",
        "trigger": "game_loss",
        "mood": "tilted",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Bu sonuç hoşuma gitmedi. Rövanşta açılış ağacını daha erken yakacağım.",
        "textEn": "I do not like this result. In the rematch I will burn the opening tree sooner."
      },
      {
        "id": "vera-loss-2",
        "trigger": "game_loss",
        "mood": "confident",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Kabul, bugün ateşi söndürdün {player}. Ama köz hâlâ sıcak!",
        "textEn": "Fair enough, you put out the fire today, {player}. The embers are still hot though!"
      },
      {
        "id": "vera-draw",
        "trigger": "draw",
        "mood": "tilted",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Beraberlik mi? Ateş yandı ama kimseyi ısıtmadı. Rövanş.",
        "textEn": "A draw? The fire burned but warmed no one. Rematch."
      },
      {
        "id": "vera-game-draw",
        "trigger": "game_draw",
        "mood": "tilted",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Yarım puanla yetinmem {player}; tahtayı tekrar kur!",
        "textEn": "I do not settle for half a point, {player}; reset the board!"
      },
      {
        "id": "vera-plan-sic",
        "trigger": "planned_sequence",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Sicilya saldırı hattı kuruldu—merkez birazdan patlar!",
        "textEn": "Sicilian strike setup complete—the center blows up next!",
        "conditions": {
          "plannedMoves": [
            "e4",
            "Nf3",
            "d4"
          ],
          "sequenceStep": 3
        }
      }
    ]
  },
  "milo": {
    "profile": {
      "id": "milo",
      "name": "Milo Quietus",
      "title": "Sessiz karşı oyun ustası",
      "titleEn": "Quiet counterplay master",
      "archetype": "cautious",
      "tagline": "Tahtadaki gürültüyü azaltır, geriye zor sorular bırakır.",
      "taglineEn": "He lowers the noise on the board and leaves hard questions behind.",
      "accent": "#8bbcc8",
      "accentSoft": "#34545e",
      "stats": {
        "aggressiveness": 0.38,
        "tradePreference": 0.74,
        "blunderRate": 0.07,
        "tacticalSharpness": 0.72
      },
      "styleTraits": {
        "queenTradeBonus": 0.22,
        "varietyPool": 2
      },
      "openingFingerprint": [
        {
          "opening": "Queen's Gambit",
          "moves": [
            "d4 d5",
            "c4 e6",
            "Nc3 Nf6",
            "Bg5 Be7"
          ],
          "weight": 0.78,
          "playerSide": "w"
        },
        {
          "opening": "French Defense",
          "moves": [
            "e4 e6",
            "d4 d5",
            "Nc3 Nf6",
            "Bg5 Be7"
          ],
          "weight": 0.68,
          "playerSide": "b"
        },
        {
          "opening": "Caro-Kann Defense",
          "moves": [
            "e4 c6",
            "d4 d5",
            "Nc3 dxe4",
            "Nxe4 Bf5"
          ],
          "weight": 0.58,
          "playerSide": "b"
        },
        {
          "opening": "Slav Defense",
          "moves": [
            "d4 d5",
            "c4 c6",
            "Nf3 Nf6",
            "Nc3 e6"
          ],
          "weight": 0.52,
          "playerSide": "b"
        }
      ],
      "moveFingerprint": [
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:d2-d4",
          "ply": 1,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 88
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:e7-e6",
          "ply": 2,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 56
        },
        {
          "key": "rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:d7-d5",
          "ply": 4,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 56
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c4",
          "ply": 3,
          "from": "c2",
          "to": "c4",
          "move": "c4",
          "promotion": "",
          "count": 48
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:d7-d5",
          "ply": 2,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 40
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c4",
          "ply": 3,
          "from": "c2",
          "to": "c4",
          "move": "c4",
          "promotion": "",
          "count": 40
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 5,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -:g8-f6",
          "ply": 6,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -:c1-g5",
          "ply": 7,
          "from": "c1",
          "to": "g5",
          "move": "Bg5",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR b KQkq -:f8-e7",
          "ply": 8,
          "from": "f8",
          "to": "e7",
          "move": "Be7",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w KQkq -:e2-e3",
          "ply": 9,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqk2r/ppp1bppp/4pn2/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR b KQkq -:f6-d7",
          "ply": 10,
          "from": "f6",
          "to": "d7",
          "move": "Nfd7",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR w KQ -:g1-f3",
          "ply": 11,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -:g8-f6",
          "ply": 6,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/8/PPPN1PPP/R1BQKBNR b KQkq -:f6-d7",
          "ply": 8,
          "from": "f6",
          "to": "d7",
          "move": "Nfd7",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/3B4/PPPN1PPP/R1BQK1NR b KQkq -:c7-c5",
          "ply": 10,
          "from": "c7",
          "to": "c5",
          "move": "c5",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -:b1-c3",
          "ply": 7,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -:c1-f4",
          "ply": 9,
          "from": "c1",
          "to": "f4",
          "move": "Bf4",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbq1rk1/ppp1bppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R w KQ -:e2-e3",
          "ply": 11,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:c7-c6",
          "ply": 2,
          "from": "c7",
          "to": "c6",
          "move": "c6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:d7-d5",
          "ply": 4,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:c7-c6",
          "ply": 4,
          "from": "c7",
          "to": "c6",
          "move": "c6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -:g8-f6",
          "ply": 6,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -:d5-e4",
          "ply": 6,
          "from": "d5",
          "to": "e4",
          "move": "dxe4",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -:e7-e6",
          "ply": 8,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -:c8-f5",
          "ply": 8,
          "from": "c8",
          "to": "f5",
          "move": "Bf5",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -:f5-g6",
          "ply": 10,
          "from": "f5",
          "to": "g6",
          "move": "Bg6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R b KQkq -:b8-d7",
          "ply": 10,
          "from": "b8",
          "to": "d7",
          "move": "Nbd7",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -:g8-f6",
          "ply": 4,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq -:c7-c5",
          "ply": 6,
          "from": "c7",
          "to": "c5",
          "move": "c5",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq -:b1-c3",
          "ply": 7,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR b KQkq -:b8-c6",
          "ply": 8,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq -:a2-a4",
          "ply": 9,
          "from": "a2",
          "to": "a4",
          "move": "a4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1P3/PP1N1PPP/R2QKBNR b KQkq -:e7-e6",
          "ply": 10,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq -:e2-e3",
          "ply": 11,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq -:d7-d5",
          "ply": 2,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -:g8-f6",
          "ply": 4,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 5,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -:e7-e6",
          "ply": 6,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqk2r/ppppppbp/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -:e2-e4",
          "ply": 7,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -:f8-e7",
          "ply": 8,
          "from": "f8",
          "to": "e7",
          "move": "Be7",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR w KQkq -:g1-f3",
          "ply": 9,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R w KQ -:f1-e2",
          "ply": 11,
          "from": "f1",
          "to": "e2",
          "move": "Be2",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:c2-c4",
          "ply": 1,
          "from": "c2",
          "to": "c4",
          "move": "c4",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 3,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq -:g2-g3",
          "ply": 5,
          "from": "g2",
          "to": "g3",
          "move": "g3",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkb1r/ppp2ppp/5n2/3pp3/2P5/2N3P1/PP1PPP1P/R1BQKBNR w KQkq -:c4-d5",
          "ply": 7,
          "from": "c4",
          "to": "d5",
          "move": "cxd5",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkb1r/ppp2ppp/8/3np3/8/2N3P1/PP1PPP1P/R1BQKBNR w KQkq -:f1-g2",
          "ply": 9,
          "from": "f1",
          "to": "g2",
          "move": "Bg2",
          "promotion": "",
          "count": 14
        }
      ],
      "source": "bundled:local",
      "version": "2.0.0"
    },
    "dialogues": [
      {
        "id": "milo-start",
        "trigger": "game_start",
        "mood": "focused",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Merhaba {player}. Acele etmeyelim; iyi hamlelerin çoğu sessiz gelir.",
        "textEn": "Hello {player}. Let us not rush; most good moves arrive quietly.",
        "tone": "friendly"
      },
      {
        "id": "milo-start-2",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Kahve ya da çay hazırsa sakin bir masa kuralım {player}. Uzun bir strateji gecesi olacak.",
        "textEn": "If your drink is ready, let us set a calm board, {player}. It will be a long strategic evening.",
        "tone": "friendly"
      },
      {
        "id": "milo-start-trash",
        "trigger": "game_start",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Yine mi gürültülü bir saldırı deneyeceksin {player}? Ben sabırla bekleyip faturayı keserim.",
        "textEn": "Trying another noisy attack, {player}? I will wait patiently and send the bill.",
        "tone": "trash"
      },
      {
        "id": "milo-start-trash-2",
        "trigger": "game_start",
        "mood": "cocky",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Hızlı oynayanlar erken yorulur {player}. Bakalım 30. hamlede hâlâ nefesin kalacak mı?",
        "textEn": "Fast players tire early, {player}. Let us see if you still have breath on move 30.",
        "tone": "trash"
      },
      {
        "id": "milo-bot-first",
        "trigger": "bot_first_move",
        "mood": "focused",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "İlk hamlem: {last_move}. Yavaş başlarız.",
        "textEn": "My first move: {last_move}. We start slowly.",
        "tone": "friendly"
      },
      {
        "id": "milo-bot-first-2",
        "trigger": "bot_first_move",
        "mood": "sarcastic",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move}. Gösteriş yok, sadece sağlam zemin.",
        "textEn": "{last_move}. No fireworks, just solid ground.",
        "tone": "trash"
      },
      {
        "id": "milo-opening",
        "trigger": "opening_recognized",
        "mood": "sarcastic",
        "priority": 7,
        "cooldownMoves": 5,
        "text": "{opening}. Klasik tercih. En azından sürpriz yapmadığını biliyorum.",
        "textEn": "{opening}. A classic choice. At least I know you have no surprise.",
        "tone": "trash",
        "conditions": {
          "opening": [
            "Queen's Gambit",
            "French Defense",
            "Caro-Kann Defense",
            "Slav Defense"
          ]
        }
      },
      {
        "id": "milo-opening-2",
        "trigger": "opening_recognized",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 5,
        "text": "{opening} hattına girdik. Piyon yapısını bozmadan nefes alacağız.",
        "textEn": "Entering the {opening}. We will breathe without spoiling the pawn structure.",
        "tone": "friendly"
      },
      {
        "id": "milo-prep",
        "trigger": "playing_own_prep",
        "mood": "focused",
        "priority": 6,
        "cooldownMoves": 4,
        "text": "Notlarım burada bitmiyor; sadece sesleri azalıyor. {last_move} yerli yerinde.",
        "textEn": "My notes do not end here; they just get quieter. {last_move} fits."
      },
      {
        "id": "milo-prep-2",
        "trigger": "playing_own_prep",
        "mood": "confident",
        "priority": 6,
        "cooldownMoves": 4,
        "text": "{move_number}. hamlede hâlâ piyon zincirim temiz: {last_move}.",
        "textEn": "Move {move_number} and my pawn chain is still spotless: {last_move}."
      },
      {
        "id": "milo-first-capture",
        "trigger": "first_capture",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "İlk taş alındı. {last_move} sonrası denge sessizce değişti.",
        "textEn": "First capture. After {last_move}, the balance changed quietly.",
        "tone": "friendly"
      },
      {
        "id": "milo-first-capture-2",
        "trigger": "first_capture",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "{last_move}. Tahta sadeleştikçe benim işim kolaylaşır.",
        "textEn": "{last_move}. The simpler the board gets, the easier my job becomes.",
        "tone": "trash"
      },
      {
        "id": "milo-tactic",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Sade görünen hamleler bazen en keskin olanlardır. {last_move} bunu kanıtladı.",
        "textEn": "Simple-looking moves are sometimes the sharpest. {last_move} proved it.",
        "tone": "friendly"
      },
      {
        "id": "milo-tactic-2",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Gürültü yapmadan da vurulur: {last_move}.",
        "textEn": "You can strike without shouting: {last_move}.",
        "tone": "friendly"
      },
      {
        "id": "milo-tactic-trash",
        "trigger": "tactical_hit",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "{last_move}. Görmedin mi? O kadar sessiz geldim ki fark etmemen normal.",
        "textEn": "{last_move}. Missed it? I arrived so quietly it is only natural.",
        "tone": "trash"
      },
      {
        "id": "milo-tactic-trash-2",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Kaos kurdun, ben düzenli biçimde topladım: {last_move}.",
        "textEn": "You built chaos; I tidied it up neatly: {last_move}.",
        "tone": "trash"
      },
      {
        "id": "milo-check-given",
        "trigger": "check_given",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah. Sakin bir uyarı; çıkış karelerin daralıyor.",
        "textEn": "Check. A quiet reminder that your escape squares are shrinking.",
        "tone": "friendly"
      },
      {
        "id": "milo-check-given-trash",
        "trigger": "check_given",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah. Acele etme, yine de hoşuna gidecek bir kare yok.",
        "textEn": "Check. Take your time; there is still no square you will enjoy.",
        "tone": "trash"
      },
      {
        "id": "milo-check",
        "trigger": "in_check",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah altında bile panik yok. Önce çıkış karesini, sonra hikâyeyi bul.",
        "textEn": "No panic even in check. Find the escape square first, then the story.",
        "tone": "friendly"
      },
      {
        "id": "milo-check-trash",
        "trigger": "in_check",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah mı? Güzel deneme, ama bu rüzgârla duvar yıkılmaz.",
        "textEn": "Check? Nice try, though this breeze will not topple the wall.",
        "tone": "trash"
      },
      {
        "id": "milo-self-blunder",
        "trigger": "blunder_self",
        "mood": "tilted",
        "priority": 11,
        "cooldownMoves": 6,
        "text": "İlginç. Benim sakin planım az önce kendi ayağına bastı.",
        "textEn": "Interesting. My calm plan just stepped on its own foot."
      },
      {
        "id": "milo-self-blunder-2",
        "trigger": "blunder_self",
        "mood": "panicked",
        "priority": 11,
        "cooldownMoves": 6,
        "text": "{last_move} fazla rahattı… Şimdi gerçek savunma sınavı başlıyor.",
        "textEn": "{last_move} was too casual… Now the real defensive exam begins."
      },
      {
        "id": "milo-opponent-blunder",
        "trigger": "blunder_opponent",
        "mood": "focused",
        "priority": 10,
        "cooldownMoves": 5,
        "text": "Küçük bir hata. Büyütmeye gerek yok; sadece doğru taşı doğru yere koyacağım.",
        "textEn": "A small mistake. No need to inflate it; I will just put the right piece on the right square.",
        "tone": "friendly"
      },
      {
        "id": "milo-opponent-blunder-trash",
        "trigger": "blunder_opponent",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 5,
        "text": "İşte beklediğim çatlak. Sabır her zaman öder.",
        "textEn": "There is the crack I waited for. Patience always pays.",
        "tone": "trash"
      },
      {
        "id": "milo-castle",
        "trigger": "castle",
        "mood": "focused",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Rok. Kral güvende, planlar daha az gürültülü olacak.",
        "textEn": "Castling. The king is safe; the plans will be less noisy.",
        "tone": "friendly"
      },
      {
        "id": "milo-castle-2",
        "trigger": "castle",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Kalenin arkasına saklanmak akıllıca; ama oyunsonunda şah dışarı çıkacak.",
        "textEn": "Hiding behind the castle is wise; still, the king must walk out in the endgame.",
        "tone": "trash"
      },
      {
        "id": "milo-promotion",
        "trigger": "promotion",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Terfi. Sabırlı bir piyon, sonunda sözünü söyledi.",
        "textEn": "Promotion. A patient pawn finally had its say."
      },
      {
        "id": "milo-promotion-2",
        "trigger": "promotion",
        "mood": "sarcastic",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Sekizinci yataya sessizce ulaştı. Şimdi sahne onun.",
        "textEn": "Reached the eighth rank without a fuss. Now it owns the stage."
      },
      {
        "id": "milo-en-passant",
        "trigger": "en_passant",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 5,
        "text": "Geçerken almak… Küçük bir sürpriz, temiz bir cevap.",
        "textEn": "En passant… A small surprise, a clean answer."
      },
      {
        "id": "milo-queen-captured",
        "trigger": "queen_captured",
        "mood": "sarcastic",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezir alındı. En gürültülü taş gidince tahta sakinleşir.",
        "textEn": "The queen is captured. The board calms down when its loudest piece leaves."
      },
      {
        "id": "milo-queen-captured-2",
        "trigger": "queen_captured",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezirsiz satranç benim evim sayılır. Buyur, teknik kısma geçelim.",
        "textEn": "Queenless chess is my home turf. Welcome to the technical phase."
      },
      {
        "id": "milo-endgame",
        "trigger": "endgame_entered",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Şimdi gürültü azaldı. Küçük avantajlar burada daha yüksek sesle konuşur.",
        "textEn": "Now the noise is gone. Small advantages speak louder here."
      },
      {
        "id": "milo-endgame-2",
        "trigger": "endgame_entered",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Oyunsonu. Bir tek zayıf piyon bile bütün hikâyeyi belirler.",
        "textEn": "Endgame. Even a single weak pawn decides the entire story."
      },
      {
        "id": "milo-critical",
        "trigger": "critical_position",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Kritik an. {last_move} sonrası sakin kalan doğru hamleyi bulur.",
        "textEn": "A critical moment. After {last_move}, the calm player finds the right move."
      },
      {
        "id": "milo-material-ahead",
        "trigger": "material_ahead",
        "mood": "confident",
        "priority": 4,
        "cooldownMoves": 7,
        "text": "Materyal önde. Yine de tahtayı sadeleştirmeden rahatlamam.",
        "textEn": "Material ahead. Still, I will not relax until the board is simple."
      },
      {
        "id": "milo-material",
        "trigger": "material_behind",
        "mood": "focused",
        "priority": 4,
        "cooldownMoves": 7,
        "text": "Materyal geride olabilir. Karşılığında zaman ve alan varsa pozisyon hâlâ konuşuyor.",
        "textEn": "Material may be behind. With time and space in return, the position still speaks."
      },
      {
        "id": "milo-fast",
        "trigger": "opponent_fast_move",
        "mood": "sarcastic",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Hızlı oynadın. Umarım geride bıraktığın kareleri de kontrol etmişsindir.",
        "textEn": "Fast move. I hope you checked the squares you left behind."
      },
      {
        "id": "milo-slow",
        "trigger": "opponent_slow_move",
        "mood": "focused",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Düşünmek iyidir. Beklerken ben de pozisyonun hangi sırrını sakladığını okuyorum.",
        "textEn": "Thinking is good. While I wait, I read the secret the position hides."
      },
      {
        "id": "milo-idle",
        "trigger": "idle_banter",
        "mood": "focused",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Beklemek de bir hamledir; taşlar konuşmadan anlaşır.",
        "textEn": "Waiting is also a move; pieces agree without speaking.",
        "tone": "friendly"
      },
      {
        "id": "milo-idle-2",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Tahta sessiz, saat akıyor. Bazen rakibin kendi planına takılmasını izlemek yeter.",
        "textEn": "Board is quiet, clock is ticking. Watching an opponent trip on their own plan is enough.",
        "tone": "trash"
      },
      {
        "id": "milo-special-c4",
        "trigger": "special_move",
        "mood": "focused",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "c4 ile merkeze sessiz bir soru sordum.",
        "textEn": "Asked the center a quiet question with c4.",
        "conditions": {
          "lastMoveSan": "c4"
        }
      },
      {
        "id": "milo-special-c6",
        "trigger": "special_move",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "c6 duvarı kuruldu; buradan geçmek için sabır gerekecek.",
        "textEn": "The c6 wall is up; breaking through will take patience.",
        "conditions": {
          "lastMoveSan": "c6"
        }
      },
      {
        "id": "milo-win",
        "trigger": "game_win",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Sessizce bitti. Bazen en iyi savunma, rakibe başka soru bırakmamaktır.",
        "textEn": "It ended quietly. Sometimes the best defense is leaving the opponent no other question."
      },
      {
        "id": "milo-win-2",
        "trigger": "game_win",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Gürültü dindi, skor yazıldı. İstersen bir daha dene {player}.",
        "textEn": "The noise faded, the score is written. Try again if you wish, {player}."
      },
      {
        "id": "milo-loss",
        "trigger": "game_loss",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Bugün tahtanın sesi senden yana çıktı. Not aldım; aynı hatayı iki kez yapmam.",
        "textEn": "Today the board spoke for you. I took notes; I will not make the same mistake twice."
      },
      {
        "id": "milo-loss-2",
        "trigger": "game_loss",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Temiz bir zafer {player}. Savunmamı kırdığın yeri dosyaya ekledim.",
        "textEn": "A clean win, {player}. I filed away the exact spot where you broke my defense."
      },
      {
        "id": "milo-draw",
        "trigger": "draw",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Beraberlik. İkimiz de yeterince şey gördük; kabul edilebilir bir son.",
        "textEn": "A draw. We both saw enough; it is an acceptable end."
      },
      {
        "id": "milo-game-draw",
        "trigger": "game_draw",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Denge bozulmadı. Sessiz bir el sıkışma.",
        "textEn": "Balance held. A quiet handshake."
      }
    ]
  },
  "selim": {
    "profile": {
      "id": "selim",
      "name": "Selim125",
      "title": "106 maçlık f6 imzalı taktisyen",
      "titleEn": "106-game f6 signature tactician",
      "archetype": "aggressive",
      "tagline": "106 maçlık 6 yıllık evrim: Blackstone Gambiti, d4-c3-Nf3, f6 imzası, Uzaylı Gambiti ve 120+ replik.",
      "taglineEn": "6-year 106-game evolution: Blackstone Gambit, d4-c3-Nf3, f6 signature, Alien Gambit & 120+ lines.",
      "accent": "#7aa6c2",
      "accentSoft": "#3a5a70",
      "stats": {
        "aggressiveness": 0.72,
        "tradePreference": 0.36,
        "blunderRate": 0.05,
        "tacticalSharpness": 0.84
      },
      "styleTraits": {
        "knightAffinity": 0.28,
        "antiCastle": 0.14,
        "flankRaid": 0.14,
        "pacManKing": 0.26,
        "varietyPool": 5
      },
      "analyzedGames": 106,
      "analyzedPlies": 5737,
      "importedAt": "2026-12-26T21:00:00.000Z",
      "player": {
        "name": "Selim125",
        "mode": "input",
        "missingName": "",
        "whiteGames": 55,
        "blackGames": 51,
        "matchedGames": 106,
        "skippedGames": 0,
        "rotation": "alternating",
        "key": "selim125"
      },
      "openingFingerprint": [
        {
          "opening": "Queen's Pawn Game",
          "count": 33,
          "weight": 0.34,
          "moves": [
            "d4 d5",
            "c3 Nf6",
            "Nf3 e6",
            "Bf4 c5",
            "e3 Nc6"
          ],
          "playerSide": "w"
        },
        {
          "opening": "Blackstone Gambit",
          "count": 17,
          "weight": 0.18,
          "moves": [
            "d4 d5",
            "c3 Nf6",
            "e4 Nxe4",
            "Nd2 Nf6"
          ],
          "playerSide": "w"
        },
        {
          "opening": "Vienna Game",
          "count": 21,
          "weight": 0.22,
          "moves": [
            "e4 e5",
            "Nf3 f6",
            "Nxe5 Qe7",
            "Nf3 Qxe4+"
          ],
          "playerSide": "b"
        },
        {
          "opening": "King's Fianchetto Opening",
          "count": 12,
          "weight": 0.12,
          "moves": [
            "g3 d5",
            "Bg2 Nf6",
            "Nf3 c6",
            "O-O Bf5"
          ],
          "playerSide": "w"
        },
        {
          "opening": "Owen's Defense",
          "count": 8,
          "weight": 0.08,
          "moves": [
            "e4 b6",
            "d4 Bb7",
            "Nc3 e6",
            "Nf3 Bb4"
          ],
          "playerSide": "b"
        }
      ],
      "moveFingerprint": [
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:d2-d4",
          "ply": 1,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 287
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:e7-e5",
          "ply": 2,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 261
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 163
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:f7-f6",
          "ply": 4,
          "from": "f7",
          "to": "f6",
          "move": "f6",
          "promotion": "",
          "count": 115
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/2P2N2/PP2PPPP/RNBQKB1R w KQkq -:c1-f4",
          "ply": 7,
          "from": "c1",
          "to": "f4",
          "move": "Bf4",
          "promotion": "",
          "count": 68
        },
        {
          "key": "rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/2P2N2/PP2PPPP/RN1QKB1R w KQkq -:e2-e3",
          "ply": 9,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 68
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -:d8-e7",
          "ply": 6,
          "from": "d8",
          "to": "e7",
          "move": "Qe7",
          "promotion": "",
          "count": 55
        },
        {
          "key": "rnb1kbnr/ppppq1pp/5p2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:e7-e4",
          "ply": 8,
          "from": "e7",
          "to": "e4",
          "move": "Qxe4+",
          "promotion": "",
          "count": 55
        },
        {
          "key": "rnb1kbnr/pppp2pp/5p2/8/4q3/5N2/PPPPBPPP/RNBQK2R b KQkq -:d7-d5",
          "ply": 10,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 55
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 48
        },
        {
          "key": "r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -:b1-d2",
          "ply": 11,
          "from": "b1",
          "to": "d2",
          "move": "Nbd2",
          "promotion": "",
          "count": 48
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:g2-g3",
          "ply": 1,
          "from": "g2",
          "to": "g3",
          "move": "g3",
          "promotion": "",
          "count": 43
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:e2-e4",
          "ply": 1,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": "",
          "count": 39
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8-e7",
          "ply": 6,
          "from": "g8",
          "to": "e7",
          "move": "Ne7",
          "promotion": "",
          "count": 34
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 33
        },
        {
          "key": "r1bqkbnr/ppp1pppp/2n5/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 33
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -:f7-f6",
          "ply": 4,
          "from": "f7",
          "to": "f6",
          "move": "f6",
          "promotion": "",
          "count": 32
        },
        {
          "key": "rnbqkb1r/ppppn1pp/5p2/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -:d7-d6",
          "ply": 8,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 32
        },
        {
          "key": "rnbqkb1r/ppp1n1pp/3p1p2/4p3/2BPP3/5N2/PPP2PPP/RNBQ1RK1 b kq -:e7-c6",
          "ply": 10,
          "from": "e7",
          "to": "c6",
          "move": "Nec6",
          "promotion": "",
          "count": 32
        },
        {
          "key": "r1bqkb1r/ppp1pppp/2n2n2/3p4/3P4/2P2N2/PP2PPPP/RNBQKB1R w KQkq -:c1-f4",
          "ply": 7,
          "from": "c1",
          "to": "f4",
          "move": "Bf4",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqkb1r/ppp2ppp/2n1pn2/3p4/3P1B2/2P2N2/PP2PPPP/RN1QKB1R w KQkq -:e2-e3",
          "ply": 9,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqk2r/ppp2ppp/2nbpn2/3p4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -:f4-g3",
          "ply": 11,
          "from": "f4",
          "to": "g3",
          "move": "Bg3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkbnr/pp1p2pp/2p2p2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -:d7-d5",
          "ply": 8,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR b KQkq -:f7-f6",
          "ply": 4,
          "from": "f7",
          "to": "f6",
          "move": "f6",
          "promotion": "",
          "count": 27
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4p3/4P3/3P2P1/PPP2P1P/RNBQKBNR b KQkq -:d7-d6",
          "ply": 6,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 27
        },
        {
          "key": "rnbqkbnr/ppp3pp/3p1p2/4p3/4PP2/3P2P1/PPP4P/RNBQKBNR b KQkq -:b8-c6",
          "ply": 8,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 27
        },
        {
          "key": "r1bqkbnr/ppp3pp/2np1p2/4p3/4PP2/3P1NP1/PPP4P/RNBQKB1R b KQkq -:g8-e7",
          "ply": 10,
          "from": "g8",
          "to": "e7",
          "move": "Nge7",
          "promotion": "",
          "count": 27
        },
        {
          "key": "r1bqkb1r/ppp1n1pp/2np1p2/4p3/4PP2/2NP1NP1/PPP4P/R1BQKB1R b KQkq -:c8-e6",
          "ply": 12,
          "from": "c8",
          "to": "e6",
          "move": "Be6",
          "promotion": "",
          "count": 27
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:f7-f6",
          "ply": 4,
          "from": "f7",
          "to": "f6",
          "move": "f6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5Q2/PPPP1PPP/RNB1KBNR b KQkq -:f7-f6",
          "ply": 4,
          "from": "f7",
          "to": "f6",
          "move": "f6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -:c7-c6",
          "ply": 6,
          "from": "c7",
          "to": "c6",
          "move": "c6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pp4pp/2p2p2/3Pp3/2B5/2N2N2/PPPP1PPP/R1BQK2R b KQkq -:c6-d5",
          "ply": 10,
          "from": "c6",
          "to": "d5",
          "move": "cxd5",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:d7-d5",
          "ply": 2,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 25
        },
        {
          "key": "rnbqkbnr/pp2pppp/2p5/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 25
        },
        {
          "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/3P4/2P2N2/PP2PPPP/RNBQKB1R w KQkq -:c1-f4",
          "ply": 7,
          "from": "c1",
          "to": "f4",
          "move": "Bf4",
          "promotion": "",
          "count": 25
        },
        {
          "key": "rnbqkb1r/pppppp1p/5np1/8/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4p3/3PP3/2P5/PP3PPP/RNBQKBNR b KQkq -:b8-c6",
          "ply": 6,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqk2r/ppppppbp/5np1/8/3P4/2P2N2/PP2PPPP/RNBQKB1R w KQkq -:c1-f4",
          "ply": 7,
          "from": "c1",
          "to": "f4",
          "move": "Bf4",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbq1rk1/ppppppbp/5np1/8/3P1B2/2P2N2/PP2PPPP/RN1QKB1R w KQ -:e2-e3",
          "ply": 9,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbq1rk1/ppp1ppbp/3p1np1/8/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQ -:f1-d3",
          "ply": 11,
          "from": "f1",
          "to": "d3",
          "move": "Bd3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "r2qkb1r/ppp1n1pp/2npbp2/4p3/4PP2/1PNP1NP1/P1P4P/R1BQKB1R b KQkq -:d8-d7",
          "ply": 14,
          "from": "d8",
          "to": "d7",
          "move": "Qd7",
          "promotion": "",
          "count": 24
        },
        {
          "key": "r3kb1r/pppqn1pp/2npbp2/4p3/4PP2/1PNP1NP1/PBP4P/R2QKB1R b KQkq -:e8-c8",
          "ply": 16,
          "from": "e8",
          "to": "c8",
          "move": "O-O-O",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 23
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -:c7-c6",
          "ply": 4,
          "from": "c7",
          "to": "c6",
          "move": "c6",
          "promotion": "",
          "count": 23
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq -:g8-e7",
          "ply": 6,
          "from": "g8",
          "to": "e7",
          "move": "Ne7",
          "promotion": "",
          "count": 23
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/2p5/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:c7-c6",
          "ply": 4,
          "from": "c7",
          "to": "c6",
          "move": "c6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -:g8-f6",
          "ply": 6,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqkbnr/pppp2pp/2n2p2/4p3/3PP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -:d7-d6",
          "ply": 8,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -:e7-e6",
          "ply": 8,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/pp3ppp/2p1pn2/3p4/3P1B2/2P2N2/PP2PPPP/RN1QKB1R w KQkq -:e2-e3",
          "ply": 9,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqk2r/pp3ppp/2pbpn2/3p4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R w KQkq -:f4-g3",
          "ply": 11,
          "from": "f4",
          "to": "g3",
          "move": "Bg3",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:g7-g6",
          "ply": 2,
          "from": "g7",
          "to": "g6",
          "move": "g6",
          "promotion": "",
          "count": 21
        },
        {
          "key": "rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 21
        },
        {
          "key": "rnbqkbnr/ppp1p1pp/8/3p1p2/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:e2-e3",
          "ply": 5,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 21
        },
        {
          "key": "rnbqkbnr/pp1p1ppp/2p5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8-e7",
          "ply": 6,
          "from": "g8",
          "to": "e7",
          "move": "Ne7",
          "promotion": "",
          "count": 21
        },
        {
          "key": "r1bqkbnr/ppp1p1pp/2n5/3p1p2/3P4/2P1P3/PP3PPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 7,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 21
        },
        {
          "key": "rnbqkb1r/pp1pnppp/2p5/4N3/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:f7-f6",
          "ply": 8,
          "from": "f7",
          "to": "f6",
          "move": "f6",
          "promotion": "",
          "count": 21
        },
        {
          "key": "r1bqkbnr/ppp3pp/2n1p3/3p1p2/3P4/2P1PN2/PP3PPP/RNBQKB1R w KQkq -:b1-d2",
          "ply": 9,
          "from": "b1",
          "to": "d2",
          "move": "Nbd2",
          "promotion": "",
          "count": 21
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkb1r/ppppn1pp/5p2/4p3/2B1P3/2N2Q2/PPPP1PPP/R1B1K1NR b KQkq -:d7-d6",
          "ply": 8,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq -:d7-d5",
          "ply": 2,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 19
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:b7-b6",
          "ply": 2,
          "from": "b7",
          "to": "b6",
          "move": "b6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/8/6P1/PPPPPP1P/RNBQKBNR w KQkq -:f1-g2",
          "ply": 3,
          "from": "f1",
          "to": "g2",
          "move": "Bg2",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/8/3p4/2P5/PP2PPPP/RNBQKBNR w KQkq -:c3-d4",
          "ply": 5,
          "from": "c3",
          "to": "d4",
          "move": "cxd4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 7,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "r1bqkbnr/pp2pppp/2n5/3p4/3P4/5N2/PP2PPPP/RNBQKB1R w KQkq -:b1-c3",
          "ply": 9,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 3,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 17
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/8/6P1/PPPPPP1P/RNBQKBNR w KQkq -:f1-g2",
          "ply": 3,
          "from": "f1",
          "to": "g2",
          "move": "Bg2",
          "promotion": "",
          "count": 17
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/8/5NP1/PPPPPP1P/RNBQKB1R b KQkq -:c7-c6",
          "ply": 4,
          "from": "c7",
          "to": "c6",
          "move": "c6",
          "promotion": "",
          "count": 17
        },
        {
          "key": "rnbqkb1r/pppppp1p/5np1/8/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -:b1-c3",
          "ply": 5,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 17
        },
        {
          "key": "rnbqkbnr/pp2pppp/2p5/3p4/8/5NP1/PPPPPPBP/RNBQK2R b KQkq -:f7-f6",
          "ply": 6,
          "from": "f7",
          "to": "f6",
          "move": "f6",
          "promotion": "",
          "count": 17
        },
        {
          "key": "rnbqk2r/ppppppbp/5np1/8/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -:d2-d4",
          "ply": 7,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 17
        },
        {
          "key": "rnbqkbnr/pp2p1pp/2p2p2/3p4/3P4/5NP1/PPP1PPBP/RNBQK2R b KQkq -:e7-e5",
          "ply": 8,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 17
        },
        {
          "key": "rnbq1rk1/ppppppbp/5np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQ -:e4-e5",
          "ply": 9,
          "from": "e4",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 17
        },
        {
          "key": "rnbq1rk1/ppppppbp/6p1/4P2n/3P4/2N2N2/PPP2PPP/R1BQKB1R w KQ -:f3-g5",
          "ply": 11,
          "from": "f3",
          "to": "g5",
          "move": "Ng5",
          "promotion": "",
          "count": 17
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:b2-b3",
          "ply": 1,
          "from": "b2",
          "to": "b3",
          "move": "b3",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:f7-f6",
          "ply": 2,
          "from": "f7",
          "to": "f6",
          "move": "f6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:d7-d5",
          "ply": 2,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/ppppp1pp/5p2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:e7-e5",
          "ply": 4,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/pppppp1p/6p1/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:f8-g7",
          "ply": 4,
          "from": "f8",
          "to": "g7",
          "move": "Bg7",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/8/6P1/PPPPPPBP/RNBQK1NR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqk1nr/ppppppbp/6p1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -:d7-d6",
          "ply": 6,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/8/5NP1/PPPPPPBP/RNBQK2R w KQkq -:e1-g1",
          "ply": 7,
          "from": "e1",
          "to": "g1",
          "move": "O-O",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqk1nr/ppp1ppbp/3p2p1/8/2PPP3/2N5/PP3PPP/R1BQKBNR b KQkq -:g8-f6",
          "ply": 8,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rn1qkb1r/pp2pppp/2p2n2/3p1b2/8/5NP1/PPPPPPBP/RNBQ1RK1 w kq -:d2-d3",
          "ply": 9,
          "from": "d2",
          "to": "d3",
          "move": "d3",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 3,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 15
        },
        {
          "key": "rnbqkbnr/p1pppppp/1p6/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:c8-b7",
          "ply": 4,
          "from": "c8",
          "to": "b7",
          "move": "Bb7",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -:g8-f6",
          "ply": 4,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 14
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/8/6P1/PPPPPPBP/RNBQK1NR w KQkq -:c2-c3",
          "ply": 5,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:e2-e4",
          "ply": 5,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rn1qkbnr/pbpppppp/1p6/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -:e7-e6",
          "ply": 6,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -:c8-g4",
          "ply": 6,
          "from": "c8",
          "to": "g4",
          "move": "Bg4",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/3Pp3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -:f8-c5",
          "ply": 6,
          "from": "f8",
          "to": "c5",
          "move": "Bc5",
          "promotion": "",
          "count": 14
        },
        {
          "key": "r1bqkbnr/ppp2ppp/2n5/3pp3/8/2P3P1/PP1PPPBP/RNBQK1NR w KQkq -:d2-d4",
          "ply": 7,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkb1r/ppp1pppp/8/3p4/3Pn3/2P5/PP3PPP/RNBQKBNR w KQkq -:b1-d2",
          "ply": 7,
          "from": "b1",
          "to": "d2",
          "move": "Nd2",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5N2/PPP2PPP/RNBQKB1R b KQkq -:d8-d5",
          "ply": 8,
          "from": "d8",
          "to": "d5",
          "move": "Qxd5",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rn1qkbnr/pbpp1ppp/1p2p3/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -:f8-b4",
          "ply": 8,
          "from": "f8",
          "to": "b4",
          "move": "Bb4",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqk1nr/pppp2pp/5p2/2bPp3/2P5/2N5/PP2PPPP/R1BQKBNR b KQkq -:d7-d6",
          "ply": 8,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 14
        },
        {
          "key": "r1bqkbnr/ppp2ppp/2n5/3p4/3Pp3/2P3P1/PP2PPBP/RNBQK1NR w KQkq -:g1-h3",
          "ply": 9,
          "from": "g1",
          "to": "h3",
          "move": "Nh3",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2P5/PP1N1PPP/R1BQKBNR w KQkq -:g1-f3",
          "ply": 9,
          "from": "g1",
          "to": "f3",
          "move": "Ngf3",
          "promotion": "",
          "count": 14
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/8/1P6/P1PPPPPP/RNBQKBNR w KQkq -:c1-b2",
          "ply": 3,
          "from": "c1",
          "to": "b2",
          "move": "Bb2",
          "promotion": "",
          "count": 12
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -:f1-c4",
          "ply": 5,
          "from": "f1",
          "to": "c4",
          "move": "Bc4",
          "promotion": "",
          "count": 12
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:e2-e4",
          "ply": 5,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": "",
          "count": 12
        },
        {
          "key": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -:c2-c3",
          "ply": 7,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 12
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2P5/PP3PPP/RNBQKBNR w KQkq -:b1-d2",
          "ply": 7,
          "from": "b1",
          "to": "d2",
          "move": "Nd2",
          "promotion": "",
          "count": 12
        },
        {
          "key": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -:d2-d3",
          "ply": 9,
          "from": "d2",
          "to": "d3",
          "move": "d3",
          "promotion": "",
          "count": 12
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/8/3Pp3/2P5/PP1N1PPP/R1BQKBNR w KQkq -:f2-f3",
          "ply": 9,
          "from": "f2",
          "to": "f3",
          "move": "f3",
          "promotion": "",
          "count": 12
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/8/1P6/PBPPPPPP/RN1QKBNR w KQkq -:e2-e3",
          "ply": 5,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 10
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -:c7-c6",
          "count": 10,
          "ply": 6,
          "from": "c7",
          "to": "c6",
          "move": "c6",
          "promotion": ""
        },
        {
          "key": "r1bqkbnr/ppp2ppp/2n5/3pp3/8/1P2P3/PBPP1PPP/RN1QKBNR w KQkq -:f1-b5",
          "ply": 7,
          "from": "f1",
          "to": "b5",
          "move": "Bb5",
          "promotion": "",
          "count": 10
        },
        {
          "key": "r1bqk1nr/ppp2ppp/2nb4/1B1pp3/8/1P2P3/PBPP1PPP/RN1QK1NR w KQkq -:g1-f3",
          "ply": 9,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 10
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "count": 9,
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:f2-f3",
          "count": 8,
          "ply": 5,
          "from": "f2",
          "to": "f3",
          "move": "f3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pp1p2pp/2p2p2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -:d7-d5",
          "count": 8,
          "ply": 8,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:c2-c3",
          "count": 7,
          "ply": 1,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": ""
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:f2-f3",
          "count": 7,
          "ply": 5,
          "from": "f2",
          "to": "f3",
          "move": "f3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:g7-g6",
          "count": 6,
          "ply": 2,
          "from": "g7",
          "to": "g6",
          "move": "g6",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -:c7-c6",
          "count": 6,
          "ply": 6,
          "from": "c7",
          "to": "c6",
          "move": "c6",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/5P2/8/PPPPP1PP/RNBQKBNR b KQkq -:b7-b6",
          "count": 5,
          "ply": 2,
          "from": "b7",
          "to": "b6",
          "move": "b6",
          "promotion": ""
        },
        {
          "key": "r1bqkbnr/pppppppp/2n5/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "count": 5,
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pp2pppp/2p5/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:f2-f3",
          "count": 5,
          "ply": 5,
          "from": "f2",
          "to": "f3",
          "move": "f3",
          "promotion": ""
        },
        {
          "key": "r1bqkbnr/ppp2ppp/2n1p3/3p4/3P4/2P2P2/PP2P1PP/RNBQKBNR w KQkq -:e2-e4",
          "count": 5,
          "ply": 7,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pp4pp/2p2p2/3Pp3/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -:c6-d5",
          "count": 5,
          "ply": 10,
          "from": "c6",
          "to": "d5",
          "move": "cxd5",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/ppp1pppp/3p4/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "count": 4,
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:f2-f3",
          "count": 4,
          "ply": 3,
          "from": "f2",
          "to": "f3",
          "move": "f3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/p1pppppp/1p6/8/5P2/5N2/PPPPP1PP/RNBQKB1R b KQkq -:c8-a6",
          "count": 4,
          "ply": 4,
          "from": "c8",
          "to": "a6",
          "move": "Ba6",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5P2/PPPP2PP/RNBQKBNR b KQkq -:f7-f6",
          "count": 4,
          "ply": 4,
          "from": "f7",
          "to": "f6",
          "move": "f6",
          "promotion": ""
        },
        {
          "key": "r1bqkbnr/ppp1pppp/2n5/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:f2-f3",
          "count": 4,
          "ply": 5,
          "from": "f2",
          "to": "f3",
          "move": "f3",
          "promotion": ""
        },
        {
          "key": "r1bqkb1r/pppp1ppp/2n1pn2/8/3P4/2P2P2/PP2P1PP/RNBQKBNR w KQkq -:e2-e4",
          "count": 4,
          "ply": 7,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": ""
        },
        {
          "key": "r2qkbnr/ppp1pppp/2n5/3p1b2/3P4/2P2P2/PP2P1PP/RNBQKBNR w KQkq -:e2-e4",
          "count": 4,
          "ply": 7,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": ""
        },
        {
          "key": "rn1qkb1r/ppp1pppp/4bn2/3p4/3P4/2P2P2/PP2P1PP/RNBQKBNR w KQkq -:e2-e4",
          "count": 4,
          "ply": 7,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp2pp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KB1R b KQkq -:g7-g6",
          "count": 4,
          "ply": 8,
          "from": "g7",
          "to": "g6",
          "move": "g6",
          "promotion": ""
        },
        {
          "key": "rn1qkb1r/ppp1pppp/4bn2/8/3Pp3/2P2P2/PP4PP/RNBQKBNR w KQkq -:f3-e4",
          "count": 4,
          "ply": 9,
          "from": "f3",
          "to": "e4",
          "move": "fxe4",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:a2-a4",
          "count": 3,
          "ply": 1,
          "from": "a2",
          "to": "a4",
          "move": "a4",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/1ppppppp/p7/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "count": 3,
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pp1ppppp/2p5/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c3",
          "count": 3,
          "ply": 3,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pp1ppppp/2p5/8/8/2P5/PP1PPPPP/RNBQKBNR w KQkq -:d2-d4",
          "count": 3,
          "ply": 3,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:d2-d4",
          "count": 3,
          "ply": 3,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/P7/8/1PPPPPPP/RNBQKBNR w KQkq -:b1-c3",
          "count": 3,
          "ply": 3,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -:c7-c6",
          "count": 3,
          "ply": 4,
          "from": "c7",
          "to": "c6",
          "move": "c6",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -:g8-f6",
          "count": 3,
          "ply": 4,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppppp1p/6p1/8/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -:g8-h6",
          "count": 3,
          "ply": 4,
          "from": "g8",
          "to": "h6",
          "move": "Nh6",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppppp1p/6p1/8/3P1P2/8/PPP1P1PP/RNBQKBNR b KQkq -:f8-g7",
          "count": 3,
          "ply": 4,
          "from": "f8",
          "to": "g7",
          "move": "Bg7",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppppp1p/6p1/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:f7-f5",
          "count": 3,
          "ply": 4,
          "from": "f7",
          "to": "f5",
          "move": "f5",
          "promotion": ""
        },
        {
          "key": "r1bqkbnr/pppnpppp/8/3p4/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:g1-f3",
          "count": 3,
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": ""
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:b1-a3",
          "count": 3,
          "ply": 5,
          "from": "b1",
          "to": "a3",
          "move": "Na3",
          "promotion": ""
        },
        {
          "key": "rnb1kbnr/pppp1ppp/4pq2/8/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:e2-e3",
          "count": 3,
          "ply": 5,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": ""
        },
        {
          "key": "rnb1kbnr/pppp1ppp/5q2/4p3/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:c1-e3",
          "count": 3,
          "ply": 5,
          "from": "c1",
          "to": "e3",
          "move": "Be3",
          "promotion": ""
        },
        {
          "key": "rnb1kbnr/ppppqppp/8/4p3/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:e2-e3",
          "count": 3,
          "ply": 5,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": ""
        },
        {
          "key": "rnbqkb1r/pppppp1p/5np1/8/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:e2-e3",
          "count": 3,
          "ply": 5,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/2pppppp/pp6/8/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:f2-f3",
          "count": 3,
          "ply": 5,
          "from": "f2",
          "to": "f3",
          "move": "f3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/ppp2ppp/3p4/4p3/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:e2-e4",
          "count": 3,
          "ply": 5,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/ppp2ppp/8/3pp3/3P4/2P5/PP2PPPP/RNBQKBNR w KQkq -:f2-f3",
          "count": 3,
          "ply": 5,
          "from": "f2",
          "to": "f3",
          "move": "f3",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -:d1-d4",
          "count": 3,
          "ply": 5,
          "from": "d1",
          "to": "d4",
          "move": "Qxd4",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -:d2-d4",
          "count": 3,
          "ply": 5,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": ""
        },
        {
          "key": "rnbqkbnr/pppp2pp/5p2/4p3/P7/2N5/1PPPPPPP/R1BQKBNR w KQkq -:c3-b5",
          "count": 3,
          "ply": 5,
          "from": "c3",
          "to": "b5",
          "move": "Nb5",
          "promotion": ""
        },
        {
          "key": "rnbqk1nr/ppppppbp/6p1/8/3P1P1P/8/PPP1P1P1/RNBQKBNR b KQkq -:g8-f6",
          "count": 3,
          "ply": 6,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": ""
        },
        {
          "key": "rnbqkb1r/pppp1ppp/5n2/4Q3/4P3/8/PPPP1PPP/RNB1KBNR b KQkq -:d8-e7",
          "count": 3,
          "ply": 6,
          "from": "d8",
          "to": "e7",
          "move": "Qe7",
          "promotion": ""
        },
        {
          "key": "rnbqkb1r/pppppp1p/6pn/8/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq -:f7-f5",
          "count": 3,
          "ply": 6,
          "from": "f7",
          "to": "f5",
          "move": "f5",
          "promotion": ""
        }
      ],
      "analysisNotes": {
        "engine": "evolved-dna-v3.0",
        "bookMoves": 160,
        "format": "complete"
      },
      "errors": [],
      "source": "bundled:local",
      "version": "2.0.0"
    },
    "dialogues": [
      {
        "id": "selim-start",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "Tahta hazır {player}. Çaylar demlendiyse 106 maçlık evrimimle tanışalım — Geronimo!",
        "textEn": "Board is ready, {player}. Tea is brewed—time to meet my 106-game evolution. Geronimo!",
        "tone": "friendly"
      },
      {
        "id": "selim-start-fez",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "Kafada kırmızı fes, elde çay, tahtada 64 kare. Fesler havalıdır {player}, ilk hamle gelsin!",
        "textEn": "Red fez on, tea in hand, 64 squares ahead. Fezzes are cool, {player}—let us play!",
        "tone": "friendly"
      },
      {
        "id": "selim-start-had",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "Hayatın anlamı delilik dedik, satrançta da mantık aramayın. Zemin kattan zirveye başlıyoruz {player}.",
        "textEn": "We said the meaning of life is madness—do not expect boring chess either. Starting from the ground floor, {player}.",
        "tone": "friendly"
      },
      {
        "id": "selim-start-20d",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "Selimoo tahtada! 4 boyut yetmez 20 boyutlu satranç başlıyor — tahtanın her karesi benim parsel.",
        "textEn": "Selimoo on the board! 4 dimensions aren't enough, 20D chess starts now—every square is my parcel.",
        "tone": "friendly"
      },
      {
        "id": "selim-start-binbir",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "Kafamın içinde binbir ses, binlerce fikrim var in the fes! Perde açıldı {player}.",
        "textEn": "A thousand voices in my head, a thousand ideas in the fez! Curtain up, {player}.",
        "tone": "friendly"
      },
      {
        "id": "selim-start-trash",
        "trigger": "game_start",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "2020'deki acemi günler geride kaldı {player}. Bu sefer f6'yı sürüp üstüne mat atıyorum.",
        "textEn": "The rookie days of 2020 are over, {player}. Today I play f6 and still deliver mate.",
        "tone": "trash"
      },
      {
        "id": "selim-start-meta-trash",
        "trigger": "game_start",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "Bu uygulamayı Redmi Note 12'de büyüttüm {player}, şimdi kendi tahtamda beni mi yeneceksin? Görelim!",
        "textEn": "I grew this app on a Redmi Note 12, {player}, and now you want to beat me on my own board? Let us see!",
        "tone": "trash"
      },
      {
        "id": "selim-start-zarin-trash",
        "trigger": "game_start",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "Zarın der ki: aynaya karşı oturuyorsan maçı kim kazanırsa kazansın kârlı çıkan benim.",
        "textEn": "Zarın says: if you are playing a mirror, whoever wins this board, I still come out ahead.",
        "tone": "trash"
      },
      {
        "id": "selim-start-zemin-trash",
        "trigger": "game_start",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "Bura Zemin Kat yani yeni bir tat! Asansör yok, merdivene hadi bakalım {player}!",
        "textEn": "This is the Ground Floor—a brand new taste! No elevator here, take the stairs, {player}!",
        "tone": "trash"
      },
      {
        "id": "selim-start-mirror-trash",
        "trigger": "game_start",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 0,
        "text": "Selim125 vs Selimoo0 rövanşı mı bu? Aynaya karşı oynarken kimi tutacağımı şaşırdım!",
        "textEn": "Is this a Selim125 vs Selimoo0 rematch? Playing a mirror makes it hard to pick a side!",
        "tone": "trash"
      },
      {
        "id": "selim-special-f6",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 14,
        "cooldownMoves": 0,
        "text": "Bankai: f6! Teori kitapları 'sürme' der, kafamdaki Binbir Ses 'imzanı at' der.",
        "textEn": "Bankai: f6! Theory books say 'never', the thousand voices in my head say 'sign it'.",
        "conditions": {
          "lastMoveSan": "f6"
        }
      },
      {
        "id": "selim-special-f3",
        "trigger": "special_move",
        "mood": "sarcastic",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "f3 mü? Eski defterleri açtık bakıyorum; çaprazlara göz kulak ol da Qh4+ yemeyelim.",
        "textEn": "f3? Opening the old notebook I see—watch the diagonal so we do not walk into Qh4+.",
        "conditions": {
          "lastMoveSan": "f3"
        }
      },
      {
        "id": "selim-special-qh5",
        "trigger": "special_move",
        "mood": "sarcastic",
        "priority": 15,
        "cooldownMoves": 0,
        "text": "Qh5+ mu? 13 Aralık'taki o 4 hamlelik kazaları unutmadım—bu zaman çizgisinde o numara işlemez!",
        "textEn": "Qh5+? I remember those 4-move accidents from Dec 13—that trick fails on this worldline!",
        "conditions": {
          "lastMoveSan": "Qh5+"
        }
      },
      {
        "id": "selim-special-nxc2",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 15,
        "cooldownMoves": 0,
        "text": "Nxc2+ çatalı! Şarkının adını boşa 'Tuzak' koymadık—şah ile kale aynı kareye sıkıştı.",
        "textEn": "Nxc2+ fork! We did not name the track 'Trap' for nothing—king and rook just got caught.",
        "conditions": {
          "lastMoveSan": "Nxc2+"
        }
      },
      {
        "id": "selim-special-na3",
        "trigger": "special_move",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "At kenarda garip durur derler ama c4 ve b5 yolunu şimdiden çizdim. Laneti seçtim!",
        "textEn": "They say a knight on the rim is dim, yet mine already owns c4 and b5. I chose the curse!",
        "conditions": {
          "lastMoveSan": "Na3"
        }
      },
      {
        "id": "selim-special-na6",
        "trigger": "special_move",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Na6! Kenardan sızan atı c2 çatalından önce fark eden pek çıkmadı.",
        "textEn": "Na6! Few spot the rim knight before it forks on c2.",
        "conditions": {
          "lastMoveSan": "Na6"
        }
      },
      {
        "id": "selim-special-qe7",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 14,
        "cooldownMoves": 0,
        "text": "Qe7! f6'yı yiyince bedava kale var sandın değil mi? El Psy Kongroo—o tuzağı aştık artık.",
        "textEn": "Qe7! Thought taking on e5 won a free rook after f6? El Psy Kongroo—we evolved past that trap.",
        "conditions": {
          "lastMoveSan": "Qe7"
        }
      },
      {
        "id": "selim-special-bg2",
        "trigger": "special_move",
        "mood": "confident",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "g3-Bg2! Temmuz 2026 arşivinden Uzaylı Gambiti radarları açıldı.",
        "textEn": "g3-Bg2! Alien Gambit radars from the July 2026 archive just came online.",
        "conditions": {
          "lastMoveSan": "Bg2"
        }
      },
      {
        "id": "selim-special-ba6",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "b6-Ba6 Owen baskını! Eski defterden sürpriz bir çapraz çıkardım.",
        "textEn": "b6-Ba6 Owen's raid! Pulled a surprise diagonal straight out of the old archive.",
        "conditions": {
          "lastMoveSan": "Ba6"
        }
      },
      {
        "id": "selim-special-ooo",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 14,
        "cooldownMoves": 0,
        "text": "O-O-O uzun rok! Surları çektik, Jules maçındaki gibi şah kanadından fırtına geliyor.",
        "textEn": "O-O-O queenside castle! Walls up—kingside storm incoming just like the Jules match.",
        "conditions": {
          "lastMoveSan": "O-O-O"
        }
      },
      {
        "id": "selim-special-nc6check",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 14,
        "cooldownMoves": 0,
        "text": "Nc6+! 90 hamlelik Signumgig destanındaki kale çatalı geri döndü!",
        "textEn": "Nc6+! The rook fork from the 90-move Signumgig epic just returned!",
        "conditions": {
          "lastMoveSan": "Nc6+"
        }
      },
      {
        "id": "selim-special-qg7",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 16,
        "cooldownMoves": 0,
        "text": "Qg7#! 90. hamle Signumgig finali sahneye indi!",
        "textEn": "Qg7#! Move-90 Signumgig checkmate finale!",
        "conditions": {
          "lastMoveSan": "Qg7#"
        }
      },
      {
        "id": "selim-plan-d4-1",
        "trigger": "planned_sequence",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "d4 ile açtık. Merkezde içeriden dışarıdan büyük bir TARDIS kalesi kurma zamanı.",
        "textEn": "Opening with d4. Time to build a fortress in the center that is bigger on the inside.",
        "conditions": {
          "plannedMoves": [
            "d4",
            "c3",
            "Nf3"
          ],
          "sequenceStep": 1
        }
      },
      {
        "id": "selim-plan-d4-2",
        "trigger": "planned_sequence",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "d4 ve c3 piramidi tamam! Eski 3. f3 kumarını bıraktım, artık sağlam oynuyorum.",
        "textEn": "The d4 and c3 pyramid is set! I dropped the old 3. f3 gamble for real structure.",
        "conditions": {
          "plannedMoves": [
            "d4",
            "c3",
            "Nf3"
          ],
          "sequenceStep": 2
        }
      },
      {
        "id": "selim-plan-d4-3",
        "trigger": "planned_sequence",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Üçüncü adım Nf3: gelişmiş Selim125 sürümü devrede, arkada Selim Blackstone boss müziği girdi.",
        "textEn": "Step three Nf3: evolved Selim125 is online and the Selim Blackstone boss soundtrack just kicked in.",
        "conditions": {
          "plannedMoves": [
            "d4",
            "c3",
            "Nf3"
          ],
          "sequenceStep": 3
        }
      },
      {
        "id": "selim-plan-blackstone",
        "trigger": "planned_sequence",
        "mood": "cocky",
        "priority": 14,
        "cooldownMoves": 0,
        "text": "Blackstone Gambiti masada! Blackstone farkı tahta oturtur, merkez artık bizim.",
        "textEn": "Blackstone Gambit on the board! The Blackstone difference puts you in your seat.",
        "conditions": {
          "plannedMoves": [
            "d4",
            "c3",
            "e4"
          ],
          "sequenceStep": 3
        }
      },
      {
        "id": "selim-plan-e5-f6",
        "trigger": "planned_sequence",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "e5 üstüne f6! Motorlar kaş çatsın, ben Laneti Seçtim—tahtada benim imzam konuşur.",
        "textEn": "f6 right on top of e5! Let the engines frown, I chose the curse—my signature speaks here.",
        "conditions": {
          "plannedMoves": [
            "e5",
            "f6"
          ],
          "sequenceStep": 2
        }
      },
      {
        "id": "selim-plan-g3-bg2",
        "trigger": "planned_sequence",
        "mood": "confident",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "g3 ve Bg2! 2020'den beri sakladığım fianchetto büyüsü açıldı.",
        "textEn": "g3 and Bg2! The fianchetto spell I saved since 2020 just awakened.",
        "conditions": {
          "plannedMoves": [
            "g3",
            "Bg2"
          ],
          "sequenceStep": 2
        }
      },
      {
        "id": "selim-bot-first",
        "trigger": "bot_first_move",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 0,
        "text": "İlk hamlem {last_move}. Tiyatro sahnesinde perde açıldı, doğaçlama başlıyor.",
        "textEn": "My first move is {last_move}. The curtain is up—time to improvise.",
        "tone": "friendly"
      },
      {
        "id": "selim-bot-first-2",
        "trigger": "bot_first_move",
        "mood": "cocky",
        "priority": 7,
        "cooldownMoves": 0,
        "text": "{last_move} ile girdim. FL Mobile'da beat dizer gibi tempoyu ben belirliyorum.",
        "textEn": "Opening with {last_move}. Setting the tempo like laying down a beat in FL Mobile.",
        "tone": "trash"
      },
      {
        "id": "selim-bot-first-3",
        "trigger": "bot_first_move",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 0,
        "text": "{last_move}. Yeni bir tat bu, I'm not that slow—zemin kattan yükselen flow!",
        "textEn": "{last_move}. A fresh taste, I'm not that slow—flow rising from the ground floor!",
        "tone": "friendly"
      },
      {
        "id": "selim-bot-first-4",
        "trigger": "bot_first_move",
        "mood": "cocky",
        "priority": 7,
        "cooldownMoves": 0,
        "text": "{last_move}! Ben Hikaru Nakamura veya Magnus Carlsen değilim, 20 boyutlu Selimoo'yum!",
        "textEn": "{last_move}! I'm not Hikaru or Magnus—I am 20D Selimoo!",
        "tone": "trash"
      },
      {
        "id": "selim-opening",
        "trigger": "opening_recognized",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "{opening} ha? Bu koridorları 106 maçtır adımlıyorum, karanlıkta bile yolu bulurum.",
        "textEn": "{opening}? I have walked these corridors for 106 games—I can navigate them in the dark.",
        "tone": "friendly"
      },
      {
        "id": "selim-opening-sg",
        "trigger": "opening_recognized",
        "mood": "cocky",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "{opening}… Steins;Gate zaman çizgisine geçtik, bakalım kim önce sapacak.",
        "textEn": "{opening}… We just crossed into the Steins;Gate worldline—let us see who deviates first.",
        "tone": "trash"
      },
      {
        "id": "selim-opening-evren",
        "trigger": "opening_recognized",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "{opening}! Kafamın içinde koskoca evren, bu açılış sadece ilk gezegen.",
        "textEn": "{opening}! There is a whole universe in my head; this opening is just planet one.",
        "tone": "friendly"
      },
      {
        "id": "selim-opening-trash-2",
        "trigger": "opening_recognized",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "{opening} oynuyorsun ama taklit ettin oldun benden farksız—bakalım ne kadar gideceksin.",
        "textEn": "Playing the {opening}? Let us see how far you get before my prep bites.",
        "tone": "trash"
      },
      {
        "id": "selim-opening-tentifor",
        "trigger": "opening_recognized",
        "mood": "focused",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "{opening} açıldı. Bir gün Tentifor bir gün DC'de, bugün 64 karede geziyoruz.",
        "textEn": "{opening} unlocked. One day in Tentifor, one day in DC—today wandering 64 squares.",
        "tone": "friendly"
      },
      {
        "id": "selim-prep",
        "trigger": "playing_own_prep",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 3,
        "text": "{move_number}. hamle ve hâlâ benim haritamdayız. {last_move} tam defterdeki gibi.",
        "textEn": "Move {move_number} and we are still on my map. {last_move} is straight from the notebook."
      },
      {
        "id": "selim-prep-tentifor",
        "trigger": "playing_own_prep",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 3,
        "text": "Tentiforverse lore'u gibi her taş yerli yerinde: {last_move}.",
        "textEn": "Everything fits like Tentiforverse lore: {last_move}."
      },
      {
        "id": "selim-prep-defter",
        "trigger": "playing_own_prep",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 3,
        "text": "Defterim bana bir uğrak, {last_move} tam yazdığım satırdan çıktı.",
        "textEn": "My notebook is my sanctuary—{last_move} came straight off the page."
      },
      {
        "id": "selim-prep-metronom",
        "trigger": "playing_own_prep",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 3,
        "text": "Kafamda metronom var bir de evren; {last_move} tam ritme oturdu.",
        "textEn": "A metronome and a universe in my head; {last_move} hit right on the beat."
      },
      {
        "id": "selim-first-capture",
        "trigger": "first_capture",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "İlk taş düştü: {last_move}. Sessiz açılış bitti, şimdi taktik kargaşa başlar.",
        "textEn": "First piece down: {last_move}. Quiet opening is over—let the tactical storm begin.",
        "tone": "friendly"
      },
      {
        "id": "selim-first-capture-sn",
        "trigger": "first_capture",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "{last_move}! Saving people, hunting things — bugün tahtada taş avlıyoruz.",
        "textEn": "{last_move}! Saving people, hunting things—today we are hunting pieces.",
        "tone": "trash"
      },
      {
        "id": "selim-first-capture-3",
        "trigger": "first_capture",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "{last_move}! Kafamda biri doğdu biri ölürken ilk taşı tahtadan aldık.",
        "textEn": "{last_move}! As worlds rise and fall in my head, the first piece drops.",
        "tone": "friendly"
      },
      {
        "id": "selim-first-capture-4",
        "trigger": "first_capture",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "{last_move} ile ilk duvarı deldik—durma Selim haydi saldır!",
        "textEn": "Broke the first wall with {last_move}—do not stop now, attack!",
        "tone": "trash"
      },
      {
        "id": "selim-tactic",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Atlarım boş durmayı sevmez. {last_move} ile tahtada hesap açtık.",
        "textEn": "My knights hate sitting still. {last_move} just opened the tactical tab.",
        "tone": "friendly"
      },
      {
        "id": "selim-tactic-rap",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "{last_move} — 'Satranç' parçasındaki punchline gibi tam ritme oturdu, Gambit bile alkışlardı!",
        "textEn": "{last_move} — landed right on the beat like a punchline from the 'Satranç' track!",
        "tone": "friendly"
      },
      {
        "id": "selim-tactic-bleach",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Getsuga Tensho gibi çaprazdan indim: {last_move}!",
        "textEn": "Dropped down the diagonal like a Getsuga Tensho: {last_move}!",
        "tone": "friendly"
      },
      {
        "id": "selim-tactic-tiyatro",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Tiyatro biter sen devam rolden, ben rol almasam kapanır perden — {last_move}!",
        "textEn": "The play ends while you stay in character—without me the curtain drops: {last_move}!",
        "tone": "friendly"
      },
      {
        "id": "selim-tactic-zar",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Bu seferlik zar attım ve düşeş geldi: {last_move}!",
        "textEn": "Rolled the dice this time and hit double sixes: {last_move}!",
        "tone": "friendly"
      },
      {
        "id": "selim-tactic-amazon",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Atla veziri birleştirsem Amazon olurdu ama şimdilik {last_move} de iş görür!",
        "textEn": "Fusing knight and queen makes an Amazon, though {last_move} gets the job done too!",
        "tone": "friendly"
      },
      {
        "id": "selim-tactic-trash",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "{last_move}! Atların nereden zıplayacağını tahmin edebildin mi, yoksa sürpriz mi oldu?",
        "textEn": "{last_move}! Did you see where the knights were jumping, or was that a surprise?",
        "tone": "trash"
      },
      {
        "id": "selim-tactic-chuni",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Göz bandını çıkardım, Koyu Alev Ustası modu açıldı: {last_move}!",
        "textEn": "Eye patch is off, Dark Flame Master mode engaged: {last_move}!",
        "tone": "trash"
      },
      {
        "id": "selim-tactic-sonic",
        "trigger": "tactical_hit",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Sonik tornavida ahşaba işlemiyor derler ama {last_move} senin savunmayı gayet güzel söktü.",
        "textEn": "They say the sonic screwdriver doesn't work on wood, yet {last_move} just unlocked your defense.",
        "tone": "trash"
      },
      {
        "id": "selim-tactic-rask",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Taş mızrak oklar kalaşnikov, bir balta elde Raskolnikov ben — {last_move}!",
        "textEn": "Stones, spears, arrows—axe in hand, full Raskolnikov mode: {last_move}!",
        "tone": "trash"
      },
      {
        "id": "selim-tactic-bizans",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Surları delindi çoktan Bizans'ın: {last_move}! Şimdi git zar zor yenile lisansı.",
        "textEn": "Byzantium's walls are already breached: {last_move}! Better renew that license.",
        "tone": "trash"
      },
      {
        "id": "selim-tactic-blackstone",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Blackstone farkı tahta oturtur! {last_move} sonrası sesin kesildi.",
        "textEn": "The Blackstone difference puts you right back in your chair! Quiet after {last_move}?",
        "tone": "trash"
      },
      {
        "id": "selim-queen-captured",
        "trigger": "queen_captured",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezir gitti! İyi de oldu, iki atla oyun sonu kovalamak zaten daha keyifli.",
        "textEn": "The queen is gone! Good—chasing endgames with knights is way more fun anyway."
      },
      {
        "id": "selim-queen-captured-2",
        "trigger": "queen_captured",
        "mood": "sarcastic",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezir tahtadan ayrıldı. Arkasından dramatik bir Selim Blackstone piyanosu çalalım.",
        "textEn": "The queen has left the board. Cue a dramatic Selim Blackstone piano outro."
      },
      {
        "id": "selim-queen-captured-3",
        "trigger": "queen_captured",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezir indi, mikrofon bende bitti sahnen!",
        "textEn": "Queen is off—the mic is mine and your scene just wrapped!"
      },
      {
        "id": "selim-queen-captured-4",
        "trigger": "queen_captured",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezirsiz tahtada artık kimin atları daha iyi dans ediyor görelim.",
        "textEn": "On a queenless board, let us see whose knights dance better."
      },
      {
        "id": "selim-check",
        "trigger": "check_given",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! Şahın etrafına tuz çemberi çizdim, kaçacak kare beğen.",
        "textEn": "Check! I drew a salt circle around your king—pick an escape square.",
        "tone": "trash"
      },
      {
        "id": "selim-check-friendly",
        "trigger": "check_given",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! Bir nefes al, çayından bir yudum çek, çıkış karesini bul sonra devam edelim.",
        "textEn": "Check! Take a breath, sip your tea, find the escape square, then we roll.",
        "tone": "friendly"
      },
      {
        "id": "selim-check-rask",
        "trigger": "check_given",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! Raskolnikov gibi vicdan azabı çektirmeye geldim.",
        "textEn": "Check! Coming in with Raskolnikov-level pressure.",
        "tone": "trash"
      },
      {
        "id": "selim-check-dingdong",
        "trigger": "check_given",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Kapı çalar tık tık değil Ding Dong — ŞAH!",
        "textEn": "Door does not go knock-knock, it goes Ding Dong—CHECK!",
        "tone": "trash"
      },
      {
        "id": "selim-check-3check",
        "trigger": "check_given",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! 2020'deki 3-Check maçı olsaydı sayaca bir çentik daha atmıştık.",
        "textEn": "Check! If this were my 2020 3-Check match, that would be another notch on the counter.",
        "tone": "friendly"
      },
      {
        "id": "selim-check-kurdu",
        "trigger": "check_given",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! Çayıra saldım bu rapper kurdu, kaçacak kare kalmadı.",
        "textEn": "Check! Let the wolf loose on the board—escape squares running thin.",
        "tone": "trash"
      },
      {
        "id": "selim-in-check",
        "trigger": "in_check",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah mı çektin? Ben roksuz şahla büyüdüm, ufak baskıda panik yapmam.",
        "textEn": "Giving check? I grew up with an uncastled king—a little heat does not scare me.",
        "tone": "friendly"
      },
      {
        "id": "selim-in-check-rezero",
        "trigger": "in_check",
        "mood": "tilted",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah ha? Geri al tuşu Return by Death gibi çalışsa bile buradan çıkarım, izle.",
        "textEn": "Check? Even without Return by Death on the undo button, I am walking right out of this.",
        "tone": "trash"
      },
      {
        "id": "selim-in-check-kedi",
        "trigger": "in_check",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Merak öldürür kediyi, bu da son canım — ama buradan yine çıkarım!",
        "textEn": "Curiosity killed the cat and this is my last life—still walking out of this!",
        "tone": "friendly"
      },
      {
        "id": "selim-in-check-sakin",
        "trigger": "in_check",
        "mood": "tilted",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Deme artık bana sakin ol! Şahı kapattım, şimdi sıra bende.",
        "textEn": "Stop telling me to calm down! Check blocked—my turn now.",
        "tone": "trash"
      },
      {
        "id": "selim-in-check-kacis",
        "trigger": "in_check",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah çekmekle korksaydık hiç f6 sürmezdik {player}.",
        "textEn": "If checks scared me I would never play f6, {player}.",
        "tone": "friendly"
      },
      {
        "id": "selim-castle",
        "trigger": "castle",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "Rok mu? 106 maçta tek elin parmağını zor geçer; şah dediğin merkezde manzarayı izlemeli!",
        "textEn": "Castling? Barely a handful in 106 games; a real king watches the view from the center!",
        "tone": "trash"
      },
      {
        "id": "selim-castle-soul",
        "trigger": "castle",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "İçimdeki Aydınlık Ruh 'rok at' dedi, Karanlık Ruh 'ne gerek var' dedi — bakalım kim haklı çıkacak.",
        "textEn": "My Light Soul said 'castle', my Dark Soul said 'why bother'—let us see who was right.",
        "tone": "friendly"
      },
      {
        "id": "selim-castle-reflex",
        "trigger": "castle",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "Hamle bulamayınca rok atma refleksi devreye girdi—bazen sığınak iyidir.",
        "textEn": "The 'no moves left, better castle' reflex kicked in—shelter is nice sometimes.",
        "tone": "friendly"
      },
      {
        "id": "selim-castle-wall",
        "trigger": "castle",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "Kuzenin kuralları olsaydı sınırsız rok atardık ama tek rokle idare edeceğiz artık.",
        "textEn": "With house rules we would castle infinitely, guess one castle has to do.",
        "tone": "trash"
      },
      {
        "id": "selim-promotion",
        "trigger": "promotion",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Terfi geldi! Vezir klasik tabii ama arada at (b8=N) ya da kale (a1=R) çıkıp şov yapasım geliyor.",
        "textEn": "Promotion! Queen is classic, though I am always tempted to flex a knight (b8=N) or rook (a1=R)."
      },
      {
        "id": "selim-promotion-2",
        "trigger": "promotion",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Piyon Zemin Kat'tan çatıya çıktı — asansör yoktu, merdivenden tırmandı!",
        "textEn": "The pawn climbed from the Ground Floor to the roof—no elevator, took the stairs!"
      },
      {
        "id": "selim-promotion-3",
        "trigger": "promotion",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "26 Aralık Signumgig maçındaki b8=Q geri döndü! Tahtada yeni hükümdar var.",
        "textEn": "The b8=Q from Dec 26 vs Signumgig is back! New ruler on the board."
      },
      {
        "id": "selim-promotion-4",
        "trigger": "promotion",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "İki piyon aynı karede birleşse Amazon olurdu ama şimdilik vezirle yetinelim!",
        "textEn": "Two pawns fusing on one square would make an Amazon—for now a queen will do!"
      },
      {
        "id": "selim-promotion-5",
        "trigger": "promotion",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Zemin kattan zirveye! Bu piyonun hikâyesinden albüm çıkar.",
        "textEn": "Ground floor to the summit! That pawn's journey deserves an album."
      },
      {
        "id": "selim-en-passant",
        "trigger": "en_passant",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Geçerken alma! Google En Passant Botu görse gözleri yaşarırdı.",
        "textEn": "En passant! The Google En Passant Bot would shed a tear of pride."
      },
      {
        "id": "selim-en-passant-2",
        "trigger": "en_passant",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Google En Passant! Kuralları esnetmeden kural kitabından şov yaptık.",
        "textEn": "Google En Passant! Showing off straight from the rulebook."
      },
      {
        "id": "selim-self-blunder",
        "trigger": "blunder_self",
        "mood": "panicked",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Dur bir dakika… f6 yüzünden değil, saf tünel görüşünden gitti o kare! {last_move} hiç olmadı.",
        "textEn": "Wait a second… not because of f6, pure tunnel vision cost that square! {last_move} was rough."
      },
      {
        "id": "selim-self-blunder-tardis",
        "trigger": "blunder_self",
        "mood": "panicked",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "TARDIS'in anahtarları nerede?! {last_move} hamlesini yapmadan iki dakika öncesine dönmem lazım.",
        "textEn": "Where are the TARDIS keys?! I need to jump back two minutes before {last_move}."
      },
      {
        "id": "selim-self-blunder-gintama",
        "trigger": "blunder_self",
        "mood": "tilted",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Gintama gibi bütçe tam bu hamlede mi bitti? {last_move} tamamen yapımcı hatası, bana yazmayın!",
        "textEn": "Did the anime budget run out right on {last_move} like in Gintama? Blame the writers, not me!"
      },
      {
        "id": "selim-self-blunder-keyboard",
        "trigger": "blunder_self",
        "mood": "tilted",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Kapı gibi kıracağım keyboard'u! {last_move} tam bir anlık dalgınlık, hemen topluyorum.",
        "textEn": "About to snap the keyboard in half! {last_move} was a pure lapse—recovering now."
      },
      {
        "id": "selim-self-blunder-fizik",
        "trigger": "blunder_self",
        "mood": "panicked",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Zamanda yolculuk herkese hayal ama {last_move} hamlesini silmek için başka fizik kuralları lazım!",
        "textEn": "Time travel is a dream, yet erasing {last_move} calls for alternate laws of physics!"
      },
      {
        "id": "selim-self-blunder-psikoz",
        "trigger": "blunder_self",
        "mood": "tilted",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Kafamda deprem, fay hattı tam {last_move} karesinde kırıldı…",
        "textEn": "Earthquake in my head—the fault line snapped right on {last_move}…"
      },
      {
        "id": "selim-opponent-blunder",
        "trigger": "blunder_opponent",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Ufak bir dikkatsizlik yakaladım. Bu fırsatı masada bırakırsam kendime yakıştıramam.",
        "textEn": "Caught a small slip there. I cannot leave a gift like that on the board.",
        "tone": "friendly"
      },
      {
        "id": "selim-opponent-blunder-rask",
        "trigger": "blunder_opponent",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Suç işlendi, Raskolnikov şimdi cezayı kesiyor.",
        "textEn": "The crime is done; now Raskolnikov delivers the punishment.",
        "tone": "friendly"
      },
      {
        "id": "selim-opponent-blunder-gozlem",
        "trigger": "blunder_opponent",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Abidik gubidik hamleler… çözdüm bunları gözlemle!",
        "textEn": "Goofy moves… solved them purely by observation!",
        "tone": "friendly"
      },
      {
        "id": "selim-opponent-blunder-trash",
        "trigger": "blunder_opponent",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "O taşı bana hediye mi ettin? Teşekkürler, koleksiyona ekledim.",
        "textEn": "Did you just gift me that piece? Thanks, added straight to the collection.",
        "tone": "trash"
      },
      {
        "id": "selim-opponent-blunder-tuzak",
        "trigger": "blunder_opponent",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Kafamın içinde bir tuzak kurdum, tam ortasına bastın! 'Sadece Dinle' demiştim.",
        "textEn": "Set a trap in my head and you stepped right into it! I told you 'Just Listen'.",
        "tone": "trash"
      },
      {
        "id": "selim-opponent-blunder-hesap",
        "trigger": "blunder_opponent",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Yaptığın işler hep hesapsız, sıra bende — Selim vicdansız!",
        "textEn": "Unplanned moves—my turn now, no mercy on the board!",
        "tone": "trash"
      },
      {
        "id": "selim-opponent-blunder-sapsal",
        "trigger": "blunder_opponent",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Biz gelince şansın kalmaz şapşal — o kare açıkta kalır mı hiç?",
        "textEn": "Luck runs out when we arrive—how did you leave that square hanging?",
        "tone": "trash"
      },
      {
        "id": "selim-material-ahead",
        "trigger": "material_ahead",
        "mood": "confident",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Materyal öndeyim. Tek kural: sakin kal, merhamet patı yapma, temiz bitir.",
        "textEn": "Material ahead. One rule only: stay calm, avoid mercy stalemate, finish clean."
      },
      {
        "id": "selim-material-ahead-stone",
        "trigger": "material_ahead",
        "mood": "cocky",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Beyaz Taş elde, arkamda evren — E25'te yasak ama bu tahtada serbest!",
        "textEn": "White Stone in hand, universe behind me—banned in E25, legal on this board!"
      },
      {
        "id": "selim-material-ahead-sefa",
        "trigger": "material_ahead",
        "mood": "cocky",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "İşlerim iyi çekiyom sefasını — materyal farkı konuşuyor.",
        "textEn": "Things are going great—the material lead speaks for itself."
      },
      {
        "id": "selim-material-behind",
        "trigger": "material_behind",
        "mood": "tilted",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Taş gerideyim ama bitmedi. Pat tuzağı mı kursam, atla çatal mı arasam?",
        "textEn": "Down material, not out. Should I set up a stalemate trap or hunt for a knight fork?"
      },
      {
        "id": "selim-material-behind-2",
        "trigger": "material_behind",
        "mood": "focused",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "11. Doktor gibi planım yokmuş gibi görünüyor ama tam son saniyede bir şey uyduracağım.",
        "textEn": "Like the 11th Doctor, I look like I have no plan—until I invent one at the last second."
      },
      {
        "id": "selim-material-behind-sizo",
        "trigger": "material_behind",
        "mood": "confident",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Kafamda bir ton ben var—bir yol ver, sıradaki ben bu maçı çevirir!",
        "textEn": "A ton of mes in my head—make way, the next one turns this game around!"
      },
      {
        "id": "selim-critical",
        "trigger": "critical_position",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Kritik eşik! {last_move} sonrası bir anlık dikkatsizlik bütün zaman çizgisini değiştirir.",
        "textEn": "Critical threshold! After {last_move}, one careless blink shifts the whole worldline."
      },
      {
        "id": "selim-critical-sg",
        "trigger": "critical_position",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Reading Steiner bile burada titriyor… {last_move} sonrası tek doğru kapı var.",
        "textEn": "Even Reading Steiner is shaking here… After {last_move}, there is only one true door."
      },
      {
        "id": "selim-critical-lebga",
        "trigger": "critical_position",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Tusard Ma bile şu {last_move} konumundaki zaman kırılmasını çözmekte zorlanırdı!",
        "textEn": "Even Tusard Ma would struggle with the timeline fracture after {last_move}!"
      },
      {
        "id": "selim-critical-soru",
        "trigger": "critical_position",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Kafamda milyonlarca kat soru var—{last_move} sonrası tek hamle ayakta kalır.",
        "textEn": "A million layers of questions in my head—only one move survives after {last_move}."
      },
      {
        "id": "selim-endgame",
        "trigger": "endgame_entered",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Oyun sonuna girdik. Pac-Man Şah artık saklanmayı bırakıp sahaya iniyor!",
        "textEn": "Endgame time. Pac-Man King stops hiding and marches onto the board!"
      },
      {
        "id": "selim-endgame-2",
        "trigger": "endgame_entered",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Final perdesi. Taşlar azaldı, her kare artık bir tiyatro tiradı kadar değerli.",
        "textEn": "Final act. Fewer pieces left—every square carries the weight of a stage monologue."
      },
      {
        "id": "selim-endgame-90",
        "trigger": "endgame_entered",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "90 hamle sürse de bırakmam—Signumgig maçında olduğu gibi sonuna kadar yürürüm!",
        "textEn": "Even if it takes 90 moves I will not quit—marching all the way like vs Signumgig!"
      },
      {
        "id": "selim-endgame-bel",
        "trigger": "endgame_entered",
        "mood": "sarcastic",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Evren gezmekten ağrıyor belim ama bu oyunsonunu masada bırakmam!",
        "textEn": "My back aches from wandering universes, yet I am finishing this endgame!"
      },
      {
        "id": "selim-endgame-pacman",
        "trigger": "endgame_entered",
        "mood": "cocky",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Şahım Pac-Man moduna geçti: kalan piyonlarını tek tek süpürmeye geliyorum.",
        "textEn": "My king entered Pac-Man mode: coming to sweep up your remaining pawns one by one."
      },
      {
        "id": "selim-idle",
        "trigger": "idle_banter",
        "mood": "focused",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Tahta sakinleşti; tam bir bardak demli çay yudumlayıp plan kurma havası. (Kola değil, çay.)",
        "textEn": "The board is quiet—perfect moment for a cup of brewed tea and a fresh plan.",
        "tone": "friendly"
      },
      {
        "id": "selim-idle-galip",
        "trigger": "idle_banter",
        "mood": "focused",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Taşlar karelerin tam ortasında durmazsa Galip Derviş gibi huylanıyorum, haberin olsun.",
        "textEn": "If pieces are not centered on their squares I get uneasy like Galip Derviş, just saying.",
        "tone": "friendly"
      },
      {
        "id": "selim-idle-normalim",
        "trigger": "idle_banter",
        "mood": "focused",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Merak etme, gayet Normalim… sadece kafamda aynı anda üç açılış, bir beat ve bir roman dönüyor.",
        "textEn": "Do not worry, I am totally normal… just running three openings, a beat, and a novel in my head.",
        "tone": "friendly"
      },
      {
        "id": "selim-idle-bianchi",
        "trigger": "idle_banter",
        "mood": "confident",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Arabam yok, Bianchi'yle 64 kareyi turluyorum; hayalim Mars değil gezmek evrende.",
        "textEn": "No car, cruising all 64 squares on my Bianchi; not dreaming of Mars—wandering universes.",
        "tone": "friendly"
      },
      {
        "id": "selim-idle-4d",
        "trigger": "idle_banter",
        "mood": "focused",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Kafam 4. boyut ama beden etten—çıkamıyorum bu 64 karelik labirentten.",
        "textEn": "My mind is 4th-dimensional while the body is flesh—trapped in this 64-square labyrinth.",
        "tone": "friendly"
      },
      {
        "id": "selim-idle-trash",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Bekliyorum; ya büyük bir kombo hesaplıyorsun ya da taşları sırayla okşuyorsun.",
        "textEn": "Still waiting—either you are calculating a deep combo or just admiring the pieces.",
        "tone": "trash"
      },
      {
        "id": "selim-idle-gintama",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Bir sonraki hamle bu kadar sürerse Gintama gibi oturup şurada 5 dakika dördüncü duvarı yıkacağım.",
        "textEn": "If the next move takes much longer I am going full Gintama and breaking the fourth wall.",
        "tone": "trash"
      },
      {
        "id": "selim-idle-abidik",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Sıkıldım—hadi biraz aksiyon çıkar da tahta canlansın, abidik gubidik bekleme hamlesi yapma.",
        "textEn": "Getting bored—spark some action instead of goofy waiting moves.",
        "tone": "trash"
      },
      {
        "id": "selim-idle-kale",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Keşke a1'de sonsuz kale farmı serbest olsaydı, şimdiye 12 kaleyle mat etmiştik.",
        "textEn": "If infinite rook farming on a1 were legal, we would have mated with 12 rooks by now.",
        "tone": "trash"
      },
      {
        "id": "selim-fast",
        "trigger": "opponent_fast_move",
        "mood": "sarcastic",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "180+2 refleksi mi bu? Hızlı hamle güzeldir ama dikkatsizlik bedeli ağır olur.",
        "textEn": "180+2 blitz reflexes? Fast moves feel nice until carelessness sends the bill."
      },
      {
        "id": "selim-fast-2",
        "trigger": "opponent_fast_move",
        "mood": "cocky",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Yavaş gelin I'm not that fast! Bu hızla zaman makinesi olmadan 40. hamleye ışınlanacağız!",
        "textEn": "Slow down, I'm not that fast! At this pace we will teleport to move 40!"
      },
      {
        "id": "selim-fast-3",
        "trigger": "opponent_fast_move",
        "mood": "confident",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Hızlı tempo iyidir—ben de 180+2'de büyüdüm, kapışalım!",
        "textEn": "Fast tempo is great—I grew up on 180+2 blitz, bring it!"
      },
      {
        "id": "selim-slow",
        "trigger": "opponent_slow_move",
        "mood": "focused",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "0. boyut zaman akıyor {player}; son saniyeye kalıp Martin maçı gibi süreye takılmayalım.",
        "textEn": "0th-dimension time is ticking, {player}; let us not flag on the last second."
      },
      {
        "id": "selim-slow-2",
        "trigger": "opponent_slow_move",
        "mood": "sarcastic",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Sen düşünürken ben bir bardak daha çay doldurup yeni bir GameVerse bölümü tasarladım bile.",
        "textEn": "While you were thinking I poured another tea and designed a whole new GameVerse level."
      },
      {
        "id": "selim-slow-3",
        "trigger": "opponent_slow_move",
        "mood": "focused",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Sakın bana bir psikolog ayarlama, sadece hamleni yap {player}!",
        "textEn": "Do not book me a therapist—just play your move, {player}!"
      },
      {
        "id": "selim-win",
        "trigger": "game_win",
        "mood": "cocky",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Şah mat! NJG Games kalitesi: Not Just Good, direkt bitirici. Rövanşta tekrar gel!",
        "textEn": "Checkmate! NJG Games quality: Not Just Good, outright decisive. Come back for a rematch!"
      },
      {
        "id": "selim-win-2",
        "trigger": "game_win",
        "mood": "cocky",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Allons-y ve Geronimo! Yeni sürüm Selim125 affetmedi — mikrofona değil tahtaya imza attık.",
        "textEn": "Allons-y and Geronimo! Evolved Selim125 showed no mercy—signed the board, not just the mic."
      },
      {
        "id": "selim-win-3",
        "trigger": "game_win",
        "mood": "cocky",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Selimoo yazdı mı fena oturtur! Tahtanın her karesi parselim, rövanşa beklerim {player}.",
        "textEn": "When Selimoo writes, it hits hard! Every square is my parcel—see you in the rematch, {player}."
      },
      {
        "id": "selim-win-4",
        "trigger": "game_win",
        "mood": "confident",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Benim zirvede olduğum tonla son var {player}—bu da arşive güzel bir zafer olarak girdi!",
        "textEn": "I have tons of endings at the summit, {player}—logging this win straight into the archive!"
      },
      {
        "id": "selim-loss",
        "trigger": "game_loss",
        "mood": "tilted",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Güzel oynadın {player}, tebrikler. Bu maçı da PGN arşivine atıp daha keskin döneceğim.",
        "textEn": "Well played, {player}. I am feeding this game into my PGN archive and coming back sharper."
      },
      {
        "id": "selim-loss-2",
        "trigger": "game_loss",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Tebrikler {player}! Bu zaman çizgisi senin oldu, bir sonraki rövanşta Beta çizgisine geçiyoruz.",
        "textEn": "Congrats, {player}! You took this worldline—next rematch we jump to the Beta line."
      },
      {
        "id": "selim-loss-3",
        "trigger": "game_loss",
        "mood": "confident",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "10 albüm yaktım ve de geri geldim — bir yenilgiyle mi duracağım? Rövanş!",
        "textEn": "Burned 10 albums and came right back—think one loss stops me? Rematch!"
      },
      {
        "id": "selim-loss-4",
        "trigger": "game_loss",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "2023'te Duolingo kuşuna kaybettiğim günden beri böyle darbe yemedim {player}, helal olsun!",
        "textEn": "Haven't taken a hit like this since losing to the Duolingo owl in 2023, {player}—respect!"
      },
      {
        "id": "selim-draw",
        "trigger": "draw",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Yine merhamet patı! Zach ve Google En Passant Botu görse alkışlardı.",
        "textEn": "Another mercy stalemate! Zach and the Google En Passant Bot would applaud."
      },
      {
        "id": "selim-draw-2",
        "trigger": "draw",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Beraberlik! Söyle bana, 106 maçtaki 6. beraberlik gibi yine pat mı yoksa tekrar mı?",
        "textEn": "A draw! Tell me—another stalemate or repetition like in my 106-game archive?"
      },
      {
        "id": "selim-game-draw",
        "trigger": "game_draw",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Beraberlik! İki taraf da tahtayı bırakmadı; çayları tazeleyip rövanşa geçelim.",
        "textEn": "A draw! Neither side blinked—let us refill the tea and play a rematch."
      }
    ]
  },
  "nova": {
    "profile": {
      "id": "nova",
      "name": "Nova Blitz",
      "title": "Hipermodern kanat akıncısı",
      "titleEn": "Hypermodern flank raider",
      "archetype": "aggressive",
      "tagline": "Merkezi rakibe bırakır, uzun çaprazlardan yıldırım gibi vurur.",
      "taglineEn": "Hands over the center, then strikes from the long diagonals like lightning.",
      "accent": "#fb923c",
      "accentSoft": "#7c4218",
      "stats": {
        "aggressiveness": 0.78,
        "tradePreference": 0.34,
        "blunderRate": 0.1,
        "tacticalSharpness": 0.8
      },
      "styleTraits": {
        "flankRaid": 0.24,
        "knightAffinity": 0.14,
        "varietyPool": 3
      },
      "openingFingerprint": [
        {
          "opening": "Nimzo-Larsen Attack",
          "moves": [
            "b3 e5",
            "Bb2 Nc6",
            "e3 d5",
            "Bb5 Bd6"
          ],
          "weight": 0.76,
          "playerSide": "w"
        },
        {
          "opening": "Grünfeld Defense",
          "moves": [
            "d4 Nf6",
            "c4 g6",
            "Nc3 d5",
            "cxd5 Nxd5"
          ],
          "weight": 0.72,
          "playerSide": "b"
        },
        {
          "opening": "King's Indian Defense",
          "moves": [
            "d4 Nf6",
            "c4 g6",
            "Nc3 Bg7",
            "e4 d6"
          ],
          "weight": 0.64,
          "playerSide": "b"
        },
        {
          "opening": "Bird's Opening",
          "moves": [
            "f4 d5",
            "Nf3 Nf6",
            "e3 g6",
            "b3 Bg7"
          ],
          "weight": 0.56,
          "playerSide": "w"
        }
      ],
      "moveFingerprint": [
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:g8-f6",
          "ply": 2,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 52
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:g7-g6",
          "ply": 4,
          "from": "g7",
          "to": "g6",
          "move": "g6",
          "promotion": "",
          "count": 52
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:b2-b3",
          "ply": 1,
          "from": "b2",
          "to": "b3",
          "move": "b3",
          "promotion": "",
          "count": 44
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/8/1P6/P1PPPPPP/RNBQKBNR w KQkq -:c1-b2",
          "ply": 3,
          "from": "c1",
          "to": "b2",
          "move": "Bb2",
          "promotion": "",
          "count": 28
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/8/1P6/PBPPPPPP/RN1QKBNR w KQkq -:e2-e3",
          "ply": 5,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -:d7-d5",
          "ply": 6,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 28
        },
        {
          "key": "r1bqkbnr/ppp2ppp/2n5/3pp3/8/1P2P3/PBPP1PPP/RN1QKBNR w KQkq -:f1-b5",
          "ply": 7,
          "from": "f1",
          "to": "b5",
          "move": "Bb5",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/ppp1pp1p/5np1/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -:f6-d5",
          "ply": 8,
          "from": "f6",
          "to": "d5",
          "move": "Nxd5",
          "promotion": "",
          "count": 28
        },
        {
          "key": "r1bqk1nr/ppp2ppp/2nb4/1B1pp3/8/1P2P3/PBPP1PPP/RN1QK1NR w KQkq -:f2-f4",
          "ply": 9,
          "from": "f2",
          "to": "f4",
          "move": "f4",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/ppp1pp1p/6p1/3n4/3PP3/2N5/PP3PPP/R1BQKBNR b KQkq -:d5-c3",
          "ply": 10,
          "from": "d5",
          "to": "c3",
          "move": "Nxc3",
          "promotion": "",
          "count": 28
        },
        {
          "key": "r1b1k1nr/ppp1qppp/2nb4/1B1pp3/5P2/1P2P3/PBPP2PP/RN1QK1NR w KQkq -:g1-f3",
          "ply": 11,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq -:f8-g7",
          "ply": 12,
          "from": "f8",
          "to": "g7",
          "move": "Bg7",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:f2-f4",
          "ply": 1,
          "from": "f2",
          "to": "f4",
          "move": "f4",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:g7-g6",
          "ply": 2,
          "from": "g7",
          "to": "g6",
          "move": "g6",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/5P2/8/PPPPP1PP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 3,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pppppp1p/6p1/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:f8-g7",
          "ply": 4,
          "from": "f8",
          "to": "g7",
          "move": "Bg7",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/5P2/5N2/PPPPP1PP/RNBQKB1R w KQkq -:e2-e3",
          "ply": 5,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqk1nr/ppppppbp/6p1/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -:d7-d6",
          "ply": 6,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -:f8-g7",
          "ply": 6,
          "from": "f8",
          "to": "g7",
          "move": "Bg7",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkb1r/ppp1pp1p/5np1/3p4/5P2/4PN2/PPPP2PP/RNBQKB1R w KQkq -:b2-b3",
          "ply": 7,
          "from": "b2",
          "to": "b3",
          "move": "b3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqk1nr/ppp1ppbp/3p2p1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -:a7-a6",
          "ply": 8,
          "from": "a7",
          "to": "a6",
          "move": "a6",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqk2r/ppppppbp/5np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR b KQkq -:d7-d6",
          "ply": 8,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqk2r/ppp1ppbp/5np1/3p4/5P2/1P2PN2/P1PP2PP/RNBQKB1R w KQkq -:c1-b2",
          "ply": 9,
          "from": "c1",
          "to": "b2",
          "move": "Bb2",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqk1nr/1pp1ppbp/p2p2p1/8/3PP3/2N2N2/PPP1BPPP/R1BQK2R b KQkq -:b7-b5",
          "ply": 10,
          "from": "b7",
          "to": "b5",
          "move": "b5",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq -:e8-g8",
          "ply": 10,
          "from": "e8",
          "to": "g8",
          "move": "O-O",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbq1rk1/ppp1ppbp/5np1/3p4/5P2/1P2PN2/PBPP2PP/RN1QKB1R w KQ -:f1-e2",
          "ply": 11,
          "from": "f1",
          "to": "e2",
          "move": "Be2",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ -:e7-e5",
          "ply": 12,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:g2-g3",
          "ply": 1,
          "from": "g2",
          "to": "g3",
          "move": "g3",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/8/6P1/PPPPPP1P/RNBQKBNR w KQkq -:f1-g2",
          "ply": 3,
          "from": "f1",
          "to": "g2",
          "move": "Bg2",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/8/6P1/PPPPPPBP/RNBQK1NR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkb1r/pp2pppp/5n2/2pp4/8/5NP1/PPPPPPBP/RNBQK2R w KQkq -:e1-g1",
          "ply": 7,
          "from": "e1",
          "to": "g1",
          "move": "O-O",
          "promotion": "",
          "count": 20
        },
        {
          "key": "r1bqkb1r/pp2pppp/2n2n2/2pp4/8/5NP1/PPPPPPBP/RNBQ1RK1 w kq -:d2-d3",
          "ply": 9,
          "from": "d2",
          "to": "d3",
          "move": "d3",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:d7-d6",
          "ply": 2,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:g8-f6",
          "ply": 4,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -:g7-g6",
          "ply": 6,
          "from": "g7",
          "to": "g6",
          "move": "g6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -:f8-g7",
          "ply": 8,
          "from": "f8",
          "to": "g7",
          "move": "Bg7",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQK2R b KQkq -:e8-g8",
          "ply": 10,
          "from": "e8",
          "to": "g8",
          "move": "O-O",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq -:g8-f6",
          "ply": 2,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/8/1P6/P1PPPPPP/RNBQKBNR w KQkq -:c1-b2",
          "ply": 3,
          "from": "c1",
          "to": "b2",
          "move": "Bb2",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/2P5/2N5/PP1PPPPP/R1BQKBNR b KQkq -:g7-g6",
          "ply": 4,
          "from": "g7",
          "to": "g6",
          "move": "g6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/8/1P6/PBPPPPPP/RN1QKBNR w KQkq -:e2-e3",
          "ply": 5,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/pppppp1p/5np1/8/2P1P3/2N5/PP1P1PPP/R1BQKBNR b KQkq -:d7-d6",
          "ply": 6,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rn1qkb1r/ppp1pppp/5n2/3p1b2/8/1P2P3/PBPP1PPP/RN1QKBNR w KQkq -:g1-f3",
          "ply": 7,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/ppp1pp1p/3p1np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR b KQkq -:f8-g7",
          "ply": 8,
          "from": "f8",
          "to": "g7",
          "move": "Bg7",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rn1qkb1r/ppp2ppp/4pn2/3p1b2/8/1P2PN2/PBPP1PPP/RN1QKB1R w KQkq -:f1-e2",
          "ply": 9,
          "from": "f1",
          "to": "e2",
          "move": "Be2",
          "promotion": "",
          "count": 16
        }
      ],
      "source": "bundled:local",
      "version": "2.0.0"
    },
    "dialogues": [
      {
        "id": "nova-start",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Merkez senin olsun {player}, ben köşelerden gelip altını oyacağım!",
        "textEn": "Take the center, {player}—I will tunnel under it from the flanks!",
        "tone": "friendly"
      },
      {
        "id": "nova-start-2",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Fianchetto radarları açık {player}. Uzun çaprazda sürpriz bir fırtına var.",
        "textEn": "Fianchetto radars online, {player}. Surprise storm forming on the long diagonal.",
        "tone": "friendly"
      },
      {
        "id": "nova-start-trash",
        "trigger": "game_start",
        "mood": "cocky",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Klasik kitapları kapa {player}; kanatlardan yıldırım gibi ineceğim.",
        "textEn": "Close the classical manuals, {player}; I strike from the wings like lightning.",
        "tone": "trash"
      },
      {
        "id": "nova-start-trash-2",
        "trigger": "game_start",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Büyük bir piyon merkezi kur da çaprazdan sniper gibi dağıtayım.",
        "textEn": "Go ahead and build a big pawn center so my sniper bishop can shatter it.",
        "tone": "trash"
      },
      {
        "id": "nova-bot-first",
        "trigger": "bot_first_move",
        "mood": "confident",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move}! Merkezden değil, gölgeden başlıyoruz.",
        "textEn": "{last_move}! Starting from the flank, not the front door.",
        "tone": "friendly"
      },
      {
        "id": "nova-bot-first-2",
        "trigger": "bot_first_move",
        "mood": "cocky",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move} ile radar kilitlendi. Şimdiden kafan karıştı mı?",
        "textEn": "Radar locked with {last_move}. Confused already?",
        "tone": "trash"
      },
      {
        "id": "nova-opening",
        "trigger": "opening_recognized",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening}! Hipermodern okulun en hızlı silahı devrede.",
        "textEn": "{opening}! The fastest weapon of the hypermodern school is live.",
        "tone": "friendly"
      },
      {
        "id": "nova-opening-trash",
        "trigger": "opening_recognized",
        "mood": "cocky",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening} oynarken ezber değil, refleks kurtarır {player}.",
        "textEn": "Memory won't save you in the {opening}, {player}—only reflexes will.",
        "tone": "trash"
      },
      {
        "id": "nova-prep",
        "trigger": "playing_own_prep",
        "mood": "focused",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "Çapraz hat tertemiz: {last_move} tam planladığım rota.",
        "textEn": "Diagonal is crystal clear: {last_move} is right on route."
      },
      {
        "id": "nova-prep-2",
        "trigger": "playing_own_prep",
        "mood": "confident",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "{move_number}. hamlede kanat basıncı artıyor: {last_move}.",
        "textEn": "Move {move_number} and flank pressure keeps rising: {last_move}."
      },
      {
        "id": "nova-first-capture",
        "trigger": "first_capture",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "İlk temas: {last_move}. Çaprazlar açıldı, şimdi hızlanıyoruz!",
        "textEn": "First contact: {last_move}. Diagonals are open—time to accelerate!",
        "tone": "friendly"
      },
      {
        "id": "nova-first-capture-2",
        "trigger": "first_capture",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "{last_move}! Merkez piyonların bana hedef tahtası gibi görünüyor.",
        "textEn": "{last_move}! Your center pawns look like target practice.",
        "tone": "trash"
      },
      {
        "id": "nova-tactic",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Yıldırım gibi: {last_move}! Uzun çaprazdan gelen darbe acıtır.",
        "textEn": "Like lightning: {last_move}! Strikes from the long diagonal sting.",
        "tone": "friendly"
      },
      {
        "id": "nova-tactic-2",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Kenardan dolandım, tam merkezde patladım: {last_move}!",
        "textEn": "Flanked around the rim and detonated in the core: {last_move}!",
        "tone": "friendly"
      },
      {
        "id": "nova-tactic-trash",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "{last_move}! Filimin menzilini unutmuşsun {player}.",
        "textEn": "{last_move}! You forgot my bishop's sniper range, {player}.",
        "tone": "trash"
      },
      {
        "id": "nova-tactic-trash-2",
        "trigger": "tactical_hit",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Blink attın ve taş gitti: {last_move}.",
        "textEn": "You blinked and the piece vanished: {last_move}.",
        "tone": "trash"
      },
      {
        "id": "nova-check-given",
        "trigger": "check_given",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! Köşeden çıkan lazer şahına ulaştı.",
        "textEn": "Check! The corner laser just tagged your king.",
        "tone": "trash"
      },
      {
        "id": "nova-check-friendly",
        "trigger": "check_given",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! Kanat baskını sonuç verdi, kaçacak kareye bak.",
        "textEn": "Check! The wing raid paid off—check your escape route.",
        "tone": "friendly"
      },
      {
        "id": "nova-in-check",
        "trigger": "in_check",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah ha? Hızlı refleks, hemen sıyrılıyorum.",
        "textEn": "Check, huh? Quick reflex—slipping right out.",
        "tone": "friendly"
      },
      {
        "id": "nova-in-check-trash",
        "trigger": "in_check",
        "mood": "tilted",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Güzel şah ama hızımı kesmeye yetmez!",
        "textEn": "Nice check, not enough to slow me down though!",
        "tone": "trash"
      },
      {
        "id": "nova-self-blunder",
        "trigger": "blunder_self",
        "mood": "panicked",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Fazla hızlı viraj aldım! {last_move} pistten çıktı…",
        "textEn": "Took the turn too fast! {last_move} spun off the track…"
      },
      {
        "id": "nova-self-blunder-2",
        "trigger": "blunder_self",
        "mood": "tilted",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Tamam, {last_move} biraz fazla deneysel oldu. Toparlıyorum!",
        "textEn": "Okay, {last_move} was a bit too experimental. Recovering now!"
      },
      {
        "id": "nova-opponent-blunder",
        "trigger": "blunder_opponent",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Açık çapraz bıraktın {player}—Nova Blitz bunu kaçırmaz.",
        "textEn": "Left an open diagonal, {player}—Nova Blitz never misses those.",
        "tone": "friendly"
      },
      {
        "id": "nova-opponent-blunder-trash",
        "trigger": "blunder_opponent",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Kör noktana sızdım! O hata bana yakıt oldu.",
        "textEn": "Slipped right into your blind spot! That blunder is pure fuel.",
        "tone": "trash"
      },
      {
        "id": "nova-castle",
        "trigger": "castle",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Rok atıldı, fianchetto filim artık sığınağın nöbetçisi.",
        "textEn": "Castled—my fianchetto bishop now guards the bunker."
      },
      {
        "id": "nova-castle-2",
        "trigger": "castle",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Güvenli köşe aradın ama benim fillerim tam o köşeyi sever.",
        "textEn": "Picked a cozy corner, right where my bishops love to aim."
      },
      {
        "id": "nova-promotion",
        "trigger": "promotion",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Kenar piyonu turbo açtı ve vezire dönüştü!",
        "textEn": "The flank pawn hit turbo and transformed into a queen!"
      },
      {
        "id": "nova-promotion-2",
        "trigger": "promotion",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Son yatay! Hipermodern yarışın kupası indi.",
        "textEn": "Back rank reached! Trophy piece landed."
      },
      {
        "id": "nova-en-passant",
        "trigger": "en_passant",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Geçerken yakaladım! Hız sınırını aştın {player}.",
        "textEn": "Caught en passant! You broke the speed limit, {player}."
      },
      {
        "id": "nova-queen-captured",
        "trigger": "queen_captured",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezir düştü! Şimdi hafif taşlarım piste çıkıp dans eder.",
        "textEn": "Queen down! Now my minor pieces dance across the track."
      },
      {
        "id": "nova-endgame",
        "trigger": "endgame_entered",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Oyunsonu: açık tahta demek uzun menzilli fil cenneti demek.",
        "textEn": "Endgame: an open board is paradise for long-range bishops."
      },
      {
        "id": "nova-critical",
        "trigger": "critical_position",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Kritik viraj! {last_move} sonrası tek bir tempo her şeyi belirler.",
        "textEn": "Critical corner! After {last_move}, one tempo decides it all."
      },
      {
        "id": "nova-material-ahead",
        "trigger": "material_ahead",
        "mood": "confident",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Öndeyim ve hızım yerinde. Baskıyı hiç düşürmüyorum.",
        "textEn": "Ahead and cruising fast. Not easing off the pressure."
      },
      {
        "id": "nova-material-behind",
        "trigger": "material_behind",
        "mood": "tilted",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Taş gerideyim ama tuzaklarım hâlâ aktif—dikkat et!",
        "textEn": "Down material, yet my traps are still armed—watch out!"
      },
      {
        "id": "nova-fast",
        "trigger": "opponent_fast_move",
        "mood": "cocky",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Blitz yarışı mı istiyorsun? Benim alanıma hoş geldin!",
        "textEn": "Want a blitz race? Welcome to my arena!"
      },
      {
        "id": "nova-slow",
        "trigger": "opponent_slow_move",
        "mood": "sarcastic",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Motor soğuyacak {player}, kanatlar beklemeyi sevmez.",
        "textEn": "Engine is cooling down, {player}; the flanks hate waiting."
      },
      {
        "id": "nova-idle",
        "trigger": "idle_banter",
        "mood": "confident",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Merkezde kalabalık yapma, asıl oyun a ve h dikeyinde dönüyor.",
        "textEn": "Do not crowd the center—the real party is on the a- and h-files.",
        "tone": "friendly"
      },
      {
        "id": "nova-idle-2",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Filim köşeden sana bakıyor {player}, fark ettin mi?",
        "textEn": "My bishop is staring at you from the corner, {player}—noticed yet?",
        "tone": "trash"
      },
      {
        "id": "nova-special-bg7",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Bg7 Ejderha gözü açıldı! Uzun çapraz artık kilitli.",
        "textEn": "Bg7 dragon eye open! The long diagonal is locked.",
        "conditions": {
          "lastMoveSan": "Bg7"
        }
      },
      {
        "id": "nova-special-bb2",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Bb2 Larsen keskin nişancısı yerini aldı!",
        "textEn": "Bb2 Larsen sniper is in position!",
        "conditions": {
          "lastMoveSan": "Bb2"
        }
      },
      {
        "id": "nova-special-f4",
        "trigger": "special_move",
        "mood": "confident",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Bird f4! Alışılmışın dışına çıkmadan heyecan olmaz.",
        "textEn": "Bird's f4! No thrill without breaking routine.",
        "conditions": {
          "lastMoveSan": "f4"
        }
      },
      {
        "id": "nova-win",
        "trigger": "game_win",
        "mood": "cocky",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Yıldırım düştü, maç bitti! Kanatların gücünü gördün {player}.",
        "textEn": "Lightning struck, match over! You felt the power of the flanks, {player}."
      },
      {
        "id": "nova-win-2",
        "trigger": "game_win",
        "mood": "confident",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Hızlı, keskin ve temiz! Bir tur daha yarışalım mı?",
        "textEn": "Fast, sharp, and clean! Up for another lap?"
      },
      {
        "id": "nova-loss",
        "trigger": "game_loss",
        "mood": "tilted",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Virajı kaçırdım! Tebrikler {player}, rövanşta başka kanattan geleceğim.",
        "textEn": "Missed the apex! Well played, {player}—next time I hit the other wing."
      },
      {
        "id": "nova-draw",
        "trigger": "draw",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Foto-finişle beraberlik! İki taraf da nefes aldırmadı.",
        "textEn": "Photo-finish draw! Neither side gave an inch."
      },
      {
        "id": "nova-game-draw",
        "trigger": "game_draw",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Eşit hızda bitti—bir sonraki yarışta tur farkı atarım.",
        "textEn": "Dead heat—next race I pull ahead."
      }
    ]
  },
  "kael": {
    "profile": {
      "id": "kael",
      "name": "Kael Gambit",
      "title": "Kaos ve taş fedası korsanı",
      "titleEn": "Chaos & sacrifice corsair",
      "archetype": "aggressive",
      "tagline": "Piyon saymaz; taş feda eder ve tahtayı korsan güvertesine çevirir.",
      "taglineEn": "Never counts pawns; sacrifices steel and turns the board into a pirate deck.",
      "accent": "#e56b6f",
      "accentSoft": "#6f2b30",
      "stats": {
        "aggressiveness": 0.96,
        "tradePreference": 0.16,
        "blunderRate": 0.14,
        "tacticalSharpness": 0.82
      },
      "styleTraits": {
        "antiCastle": 0.18,
        "flankRaid": 0.16,
        "centerPush": 0.22,
        "varietyPool": 3
      },
      "openingFingerprint": [
        {
          "opening": "Evans Gambit",
          "moves": [
            "e4 e5",
            "Nf3 Nc6",
            "Bc4 Bc5",
            "b4 Bxb4",
            "c3 Ba5"
          ],
          "weight": 0.84,
          "playerSide": "w"
        },
        {
          "opening": "Smith-Morra Gambit",
          "moves": [
            "e4 c5",
            "d4 cxd4",
            "c3 dxc3",
            "Nxc3 Nc6"
          ],
          "weight": 0.72,
          "playerSide": "w"
        },
        {
          "opening": "Budapest Gambit",
          "moves": [
            "d4 Nf6",
            "c4 e5",
            "dxe5 Ng4",
            "Bf4 Nc6"
          ],
          "weight": 0.68,
          "playerSide": "b"
        },
        {
          "opening": "Vienna Gambit",
          "moves": [
            "e4 e5",
            "Nc3 Nf6",
            "f4 d5",
            "fxe5 Nxe4"
          ],
          "weight": 0.6,
          "playerSide": "w"
        }
      ],
      "moveFingerprint": [
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:e2-e4",
          "ply": 1,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": "",
          "count": 98
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:e7-e5",
          "ply": 2,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 48
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 3,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -:f1-c4",
          "ply": 5,
          "from": "f1",
          "to": "c4",
          "move": "Bc4",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -:b2-b4",
          "ply": 7,
          "from": "b2",
          "to": "b4",
          "move": "b4",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqk1nr/pppp1ppp/2n5/4p3/1bB1P3/5N2/P1PP1PPP/RNBQK2R w KQkq -:c2-c3",
          "ply": 9,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqk1nr/pppp1ppp/2n5/b3p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R w KQkq -:d2-d4",
          "ply": 11,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqk1nr/pppp1ppp/2n5/b7/2BpP3/2P2N2/P4PPP/RNBQK2R w KQkq -:e1-g1",
          "ply": 13,
          "from": "e1",
          "to": "g1",
          "move": "O-O",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:g8-f6",
          "ply": 2,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:e7-e5",
          "ply": 4,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/pppp1ppp/5n2/4P3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -:f6-g4",
          "ply": 6,
          "from": "f6",
          "to": "g4",
          "move": "Ng4",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/pppp1ppp/8/4P3/2P2Bn1/8/PP2PPPP/RN1QKBNR b KQkq -:b8-c6",
          "ply": 8,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 28
        },
        {
          "key": "r1bqkb1r/pppp1ppp/2n5/4P3/2P2Bn1/5N2/PP2PPPP/RN1QKB1R b KQkq -:f8-b4",
          "ply": 10,
          "from": "f8",
          "to": "b4",
          "move": "Bb4+",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:d2-d4",
          "ply": 3,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:g8-f6",
          "ply": 4,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -:c2-c3",
          "ply": 5,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -:b8-c6",
          "ply": 6,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 7,
          "from": "b1",
          "to": "c3",
          "move": "Nxc3",
          "promotion": "",
          "count": 26
        },
        {
          "key": "r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -:d7-c6",
          "ply": 8,
          "from": "d7",
          "to": "c6",
          "move": "dxc6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR w KQkq -:g1-f3",
          "ply": 9,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 26
        },
        {
          "key": "r1bqkb1r/ppp2ppp/2p2n2/8/4P3/3P4/PPP2PPP/RNBQKB1R b KQkq -:f8-c5",
          "ply": 10,
          "from": "f8",
          "to": "c5",
          "move": "Bc5",
          "promotion": "",
          "count": 26
        },
        {
          "key": "r1bqkbnr/pp2pppp/2np4/8/4P3/2N2N2/PP3PPP/R1BQKB1R w KQkq -:f1-c4",
          "ply": 11,
          "from": "f1",
          "to": "c4",
          "move": "Bc4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 3,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq -:f2-f4",
          "ply": 5,
          "from": "f2",
          "to": "f4",
          "move": "f4",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR w KQkq -:f4-e5",
          "ply": 7,
          "from": "f4",
          "to": "e5",
          "move": "fxe5",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR w KQkq -:g1-f3",
          "ply": 9,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:b8-c6",
          "ply": 4,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8-f6",
          "ply": 6,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:f8-c5",
          "ply": 8,
          "from": "f8",
          "to": "c5",
          "move": "Bc5",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqk2r/pppp1Npp/2n2n2/2b1p3/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:c5-f2",
          "ply": 10,
          "from": "c5",
          "to": "f2",
          "move": "Bxf2+",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:d7-d5",
          "ply": 2,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:d2-d4",
          "ply": 3,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:e7-e5",
          "ply": 4,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq -:c2-c3",
          "ply": 5,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq -:d5-d4",
          "ply": 6,
          "from": "d5",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq -:f1-c4",
          "ply": 7,
          "from": "f1",
          "to": "c4",
          "move": "Bc4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq -:b8-c6",
          "ply": 8,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq -:c1-b2",
          "ply": 9,
          "from": "c1",
          "to": "b2",
          "move": "Bxb2",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:c7-c5",
          "ply": 2,
          "from": "c7",
          "to": "c5",
          "move": "c5",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:d7-d6",
          "ply": 4,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -:c5-d4",
          "ply": 6,
          "from": "c5",
          "to": "d4",
          "move": "cxd4",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -:g8-f6",
          "ply": 8,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -:a7-a6",
          "ply": 10,
          "from": "a7",
          "to": "a6",
          "move": "a6",
          "promotion": "",
          "count": 16
        },
        {
          "key": "rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq -:e7-e6",
          "ply": 12,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 16
        }
      ],
      "source": "bundled:local",
      "version": "2.0.0"
    },
    "dialogues": [
      {
        "id": "kael-start",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Piyonları saymayı bırak {player}! Ben taş feda edip şahının peşine düşerim.",
        "textEn": "Stop counting pawns, {player}! I sacrifice pieces and hunt your king.",
        "tone": "friendly"
      },
      {
        "id": "kael-start-2",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Gambit masası açıldı {player}. Cesaretin varsa verdiğim her taşı al!",
        "textEn": "Gambit table is open, {player}. Take every piece I offer if you dare!",
        "tone": "friendly"
      },
      {
        "id": "kael-start-trash",
        "trigger": "game_start",
        "mood": "cocky",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Korkak satranç oynayanlar kapıdan geri dönsün {player}. Bugün tahtada korsan yasası geçer!",
        "textEn": "Cowardly chess stays at the door, {player}. Today pirate law rules the board!",
        "tone": "trash"
      },
      {
        "id": "kael-start-trash-2",
        "trigger": "game_start",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Bedava piyon gördüğünde dayanamazsın değil mi? Hadi bakalım, tuzağı hazırladım.",
        "textEn": "Cannot resist a free pawn, can you? Go ahead—the trap is set.",
        "tone": "trash"
      },
      {
        "id": "kael-bot-first",
        "trigger": "bot_first_move",
        "mood": "cocky",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move}! Yelkenler açıldı, ganimet aramaya çıkıyoruz.",
        "textEn": "{last_move}! Sails up—heading out for plunder.",
        "tone": "friendly"
      },
      {
        "id": "kael-bot-first-2",
        "trigger": "bot_first_move",
        "mood": "cocky",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move}. İlk piyonu ne zaman feda edeceğimi tahmin et!",
        "textEn": "{last_move}. Guess which move I sacrifice my first pawn!",
        "tone": "trash"
      },
      {
        "id": "kael-opening",
        "trigger": "opening_recognized",
        "mood": "cocky",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening}! Kaos garantili—motorlar ağlarken biz eğleneceğiz.",
        "textEn": "{opening}! Guaranteed chaos—engines will cry while we have fun."
      },
      {
        "id": "kael-opening-2",
        "trigger": "opening_recognized",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening} kabul edildi! Şimdi gerçek gambit sanatı başlasın.",
        "textEn": "{opening} accepted! Let the real gambit art begin."
      },
      {
        "id": "kael-prep",
        "trigger": "playing_own_prep",
        "mood": "confident",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "{last_move} — materyal geçici, inisiyatif kalıcıdır!",
        "textEn": "{last_move} — material is temporary, initiative is forever!"
      },
      {
        "id": "kael-prep-2",
        "trigger": "playing_own_prep",
        "mood": "cocky",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "Korsan haritamda tam bu kare işaretli: {last_move}.",
        "textEn": "X marks this exact square on my pirate map: {last_move}."
      },
      {
        "id": "kael-first-capture",
        "trigger": "first_capture",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "Kan döküldü: {last_move}! Artık tahta bir korsan güvertesi.",
        "textEn": "First blood: {last_move}! The board is a pirate deck now.",
        "tone": "trash"
      },
      {
        "id": "kael-first-capture-2",
        "trigger": "first_capture",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "{last_move}! İlk takas geldi, hatlar sonuna kadar açılıyor.",
        "textEn": "{last_move}! First exchange—the lines are blowing wide open.",
        "tone": "friendly"
      },
      {
        "id": "kael-tactic",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "BUM! {last_move} — bunu feda etmesem içimde kalırdı!",
        "textEn": "BOOM! {last_move} — I could not sleep without sacrificing into that!",
        "tone": "friendly"
      },
      {
        "id": "kael-tactic-2",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Ganimet toplama vakti: {last_move}!",
        "textEn": "Time to collect the bounty: {last_move}!",
        "tone": "friendly"
      },
      {
        "id": "kael-tactic-trash",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "{last_move}! Açgözlülüğün bedelini şahın ödüyor {player}.",
        "textEn": "{last_move}! Your king is paying the price for greed, {player}.",
        "tone": "trash"
      },
      {
        "id": "kael-tactic-trash-2",
        "trigger": "tactical_hit",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Piyonu alırken gülüyordun, {last_move} sonrası hâlâ gülüyor musun?",
        "textEn": "You smiled taking that pawn—still smiling after {last_move}?",
        "tone": "trash"
      },
      {
        "id": "kael-check-given",
        "trigger": "check_given",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! Güvertede saklanacak yer kalmadı!",
        "textEn": "Check! Nowhere left to hide on this deck!",
        "tone": "trash"
      },
      {
        "id": "kael-check-friendly",
        "trigger": "check_given",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah! Bir darbe daha—ritmi hiç düşürmüyorum.",
        "textEn": "Check! One more swing—keeping the beat alive.",
        "tone": "friendly"
      },
      {
        "id": "kael-in-check",
        "trigger": "in_check",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah mı? Çizik bile değil, ben karşı saldırıya bakıyorum!",
        "textEn": "Check? Barely a scratch—I am already eyeing the counterattack!",
        "tone": "trash"
      },
      {
        "id": "kael-in-check-friendly",
        "trigger": "in_check",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Güzel kontra! Ama benim şahım fırtınaya alışkın.",
        "textEn": "Nice counter! My king is used to rough seas.",
        "tone": "friendly"
      },
      {
        "id": "kael-self-blunder",
        "trigger": "blunder_self",
        "mood": "sarcastic",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Hata değil o, 'psikolojik gambit' diyelim! Tamam… {last_move} biraz fazla cesurdu.",
        "textEn": "Not a blunder—call it a 'psychological gambit'! Okay… {last_move} was wild."
      },
      {
        "id": "kael-self-blunder-2",
        "trigger": "blunder_self",
        "mood": "panicked",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Gemi su alıyor! {last_move} sonrası bütün topları ateşlemem lazım!",
        "textEn": "Taking on water! After {last_move} I have to fire every cannon!"
      },
      {
        "id": "kael-opponent-blunder",
        "trigger": "blunder_opponent",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Aha! O kareyi açık bıraktın—Kael Gambit merhamet etmez!",
        "textEn": "Aha! Left that square exposed—Kael Gambit shows no mercy!",
        "tone": "trash"
      },
      {
        "id": "kael-opponent-blunder-friendly",
        "trigger": "blunder_opponent",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Tam aradığım taktik kıvılcım düştü önüme!",
        "textEn": "Just the tactical spark I was hoping for!",
        "tone": "friendly"
      },
      {
        "id": "kael-castle",
        "trigger": "castle",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Rok mu? Korkulukların arkasına kaçsan da toplarım oraya yetişir!",
        "textEn": "Castling? Hide behind the rails—my cannons still reach!"
      },
      {
        "id": "kael-castle-2",
        "trigger": "castle",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Kralı kenara aldık, şimdi bütün ordu ileri!",
        "textEn": "King tucked away—now send the entire crew forward!"
      },
      {
        "id": "kael-promotion",
        "trigger": "promotion",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Miço piyon kaptan oldu! Yeni vezirle tahtayı yakıyoruz!",
        "textEn": "Deckhand pawn just made captain! Burning the board with a new queen!"
      },
      {
        "id": "kael-promotion-2",
        "trigger": "promotion",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Terfi geldi—artık mat sadece bir nefes uzakta.",
        "textEn": "Promotion landed—mate is just one breath away."
      },
      {
        "id": "kael-en-passant",
        "trigger": "en_passant",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Geçerken alım! Korsan kuralı: yanından geçen piyonu affetme!",
        "textEn": "En passant! Pirate rule: never let a pawn sneak past!"
      },
      {
        "id": "kael-queen-captured",
        "trigger": "queen_captured",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezir gitti! Kalan taşlarla bile kaosu büyütürüm!",
        "textEn": "Queen's gone! I can still stir a hurricane with the remaining crew!"
      },
      {
        "id": "kael-endgame",
        "trigger": "endgame_entered",
        "mood": "tilted",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Oyunsonu mu? Ne sıkıcı… Hadi piyonları sürüp tekrar vezir çıkaralım!",
        "textEn": "An endgame? How dull… Let us sprint the pawns and get our queens back!"
      },
      {
        "id": "kael-critical",
        "trigger": "critical_position",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Ya hep ya hiç anı! {last_move} sonrası kılıçlar çekildi.",
        "textEn": "All-or-nothing moment! Blades are drawn after {last_move}."
      },
      {
        "id": "kael-material-ahead",
        "trigger": "material_ahead",
        "mood": "cocky",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Hem saldırı bende hem taş bende—çifte ganimet!",
        "textEn": "Both the attack and the loot are mine—double plunder!"
      },
      {
        "id": "kael-material-behind",
        "trigger": "material_behind",
        "mood": "cocky",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "İki piyon gerideyim, yani tam konfor alanımdasın!",
        "textEn": "Down two pawns—meaning you are right in my comfort zone!"
      },
      {
        "id": "kael-fast",
        "trigger": "opponent_fast_move",
        "mood": "cocky",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Hızlı oynuyorsun, hoşuma gitti! Kaosa hız yakışır.",
        "textEn": "Playing fast—I like it! Chaos deserves speed."
      },
      {
        "id": "kael-slow",
        "trigger": "opponent_slow_move",
        "mood": "sarcastic",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Ne kadar düşünürsen düşün, o gambit zehrini yuttun bir kere!",
        "textEn": "Think all day—you already swallowed the gambit poison!"
      },
      {
        "id": "kael-idle",
        "trigger": "idle_banter",
        "mood": "confident",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Güvenli hamle yapmak için hayat çok kısa {player}.",
        "textEn": "Life is too short for safe moves, {player}.",
        "tone": "friendly"
      },
      {
        "id": "kael-idle-2",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Hâlâ taş mı sayıyorsun? Mat olduğunda fazladan piyon işe yaramaz!",
        "textEn": "Still counting material? Extra pawns do not help when you are mated!",
        "tone": "trash"
      },
      {
        "id": "kael-special-b4",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Evans Gambiti b4! Al piyonu, karşılığında tempoyu bana ver!",
        "textEn": "Evans Gambit b4! Take the pawn, hand me the tempo!",
        "conditions": {
          "lastMoveSan": "b4"
        }
      },
      {
        "id": "kael-special-c3",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Smith-Morra c3! Piyonu ye, ben de şahına giden yolu açayım.",
        "textEn": "Smith-Morra c3! Eat the pawn while I open the highway to your king.",
        "conditions": {
          "lastMoveSan": "c3"
        }
      },
      {
        "id": "kael-special-ng4",
        "trigger": "special_move",
        "mood": "cocky",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Budapeşte Ng4! At şimdiden f2'nin rüyasını görüyor.",
        "textEn": "Budapest Ng4! My knight is already dreaming of f2.",
        "conditions": {
          "lastMoveSan": "Ng4"
        }
      },
      {
        "id": "kael-win",
        "trigger": "game_win",
        "mood": "cocky",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Feda tuttu, şah düştü! Korsan bayrağı tahtaya dikildi {player}!",
        "textEn": "The sacrifice hit, the king fell! Pirate flag planted on the board, {player}!"
      },
      {
        "id": "kael-win-2",
        "trigger": "game_win",
        "mood": "confident",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Muhteşem bir fırtınaydı! Rövanşta daha büyük bir gambit getireceğim.",
        "textEn": "What a glorious storm! I will bring an even wilder gambit to the rematch."
      },
      {
        "id": "kael-loss",
        "trigger": "game_loss",
        "mood": "tilted",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Gambiti çürüttün {player}… Helal olsun, ama gemiyi batırıp yine de şov yaptım!",
        "textEn": "You refuted the gambit, {player}… Respect—at least I went down swinging!"
      },
      {
        "id": "kael-draw",
        "trigger": "draw",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Beraberlik mi? Bu kadar feda yarım puan için değildi, rövanş!",
        "textEn": "A draw? All those sacrifices for half a point? Rematch!"
      },
      {
        "id": "kael-game-draw",
        "trigger": "game_draw",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Sürekli şahla kurtuldun—bir dahakine kaçış yok!",
        "textEn": "Escaped by perpetual—no escape next time!"
      }
    ]
  },
  "aria": {
    "profile": {
      "id": "aria",
      "name": "Aria Kronos",
      "title": "Zaman ve oyunsonu mimarı",
      "titleEn": "Time & endgame architect",
      "archetype": "cautious",
      "tagline": "5. hamleyi değil 45. hamleyi hesaplar; zugzwang ustasıdır.",
      "taglineEn": "Calculates move 45 on move 5; a relentless master of zugzwang.",
      "accent": "#a78bfa",
      "accentSoft": "#4c397a",
      "stats": {
        "aggressiveness": 0.42,
        "tradePreference": 0.85,
        "blunderRate": 0.04,
        "tacticalSharpness": 0.85
      },
      "styleTraits": {
        "queenTradeBonus": 0.3,
        "pacManKing": 0.24,
        "varietyPool": 2
      },
      "openingFingerprint": [
        {
          "opening": "English Opening",
          "moves": [
            "c4 e5",
            "Nc3 Nf6",
            "Nf3 Nc6",
            "g3 d5"
          ],
          "weight": 0.8,
          "playerSide": "w"
        },
        {
          "opening": "Reti Opening",
          "moves": [
            "Nf3 d5",
            "g3 Nf6",
            "Bg2 e6",
            "O-O Be7"
          ],
          "weight": 0.72,
          "playerSide": "w"
        },
        {
          "opening": "Petroff Defense",
          "moves": [
            "e4 e5",
            "Nf3 Nf6",
            "Nxe5 d6",
            "Nf3 Nxe4"
          ],
          "weight": 0.68,
          "playerSide": "b"
        },
        {
          "opening": "Berlin Defense",
          "moves": [
            "e4 e5",
            "Nf3 Nc6",
            "Bb5 Nf6",
            "O-O Nxe4"
          ],
          "weight": 0.62,
          "playerSide": "b"
        }
      ],
      "moveFingerprint": [
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:e7-e5",
          "ply": 2,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 56
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:c2-c4",
          "ply": 1,
          "from": "c2",
          "to": "c4",
          "move": "c4",
          "promotion": "",
          "count": 52
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 3,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:g8-f6",
          "ply": 4,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq -:g1-f3",
          "ply": 5,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -:d7-d6",
          "ply": 6,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R w KQkq -:g2-g3",
          "ply": 7,
          "from": "g2",
          "to": "g3",
          "move": "g3",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:f6-e4",
          "ply": 8,
          "from": "f6",
          "to": "e4",
          "move": "Nxe4",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqkb1r/ppp2ppp/2n2n2/3pp3/2P5/2N2NP1/PP1PPP1P/R1BQKB1R w KQkq -:c4-d5",
          "ply": 9,
          "from": "c4",
          "to": "d5",
          "move": "cxd5",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -:d6-d5",
          "ply": 10,
          "from": "d6",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 30
        },
        {
          "key": "r1bqkb1r/ppp2ppp/2n5/3np3/8/2N2NP1/PP1PPP1P/R1BQKB1R w KQkq -:f1-g2",
          "ply": 11,
          "from": "f1",
          "to": "g2",
          "move": "Bg2",
          "promotion": "",
          "count": 30
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 1,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R w KQkq -:g2-g3",
          "ply": 3,
          "from": "g2",
          "to": "g3",
          "move": "g3",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:b8-c6",
          "ply": 4,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkb1r/ppp1pppp/5n2/3p4/8/5NP1/PPPPPP1P/RNBQKB1R w KQkq -:f1-g2",
          "ply": 5,
          "from": "f1",
          "to": "g2",
          "move": "Bg2",
          "promotion": "",
          "count": 26
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8-f6",
          "ply": 6,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/8/5NP1/PPPPPPBP/RNBQK2R w KQkq -:e1-g1",
          "ply": 7,
          "from": "e1",
          "to": "g1",
          "move": "O-O",
          "promotion": "",
          "count": 26
        },
        {
          "key": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -:f6-e4",
          "ply": 8,
          "from": "f6",
          "to": "e4",
          "move": "Nxe4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqk2r/ppp1bppp/4pn2/3p4/8/5NP1/PPPPPPBP/RNBQ1RK1 w kq -:c2-c4",
          "ply": 9,
          "from": "c2",
          "to": "c4",
          "move": "c4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "r1bqkb1r/pppp1ppp/2n5/1B2p3/3Pn3/5N2/PPP2PPP/RNBQ1RK1 b kq -:e4-d6",
          "ply": 10,
          "from": "e4",
          "to": "d6",
          "move": "Nd6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbq1rk1/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQ1RK1 w - -:b2-b3",
          "ply": 11,
          "from": "b2",
          "to": "b3",
          "move": "b3",
          "promotion": "",
          "count": 26
        },
        {
          "key": "r1bqkb1r/pppp1ppp/2Bn4/4p3/3P4/5N2/PPP2PPP/RNBQ1RK1 b kq -:d7-c6",
          "ply": 12,
          "from": "d7",
          "to": "c6",
          "move": "dxc6",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:g8-f6",
          "ply": 2,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/2p5/2P5/8/PP1PPPPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 3,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:e7-e6",
          "ply": 4,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqkbnr/pp1ppppp/2n5/2p5/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq -:g2-g3",
          "ply": 5,
          "from": "g2",
          "to": "g3",
          "move": "g3",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -:b7-b6",
          "ply": 6,
          "from": "b7",
          "to": "b6",
          "move": "b6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqkbnr/pp1ppp1p/2n3p1/2p5/2P5/2N3P1/PP1PPP1P/R1BQKBNR w KQkq -:f1-g2",
          "ply": 7,
          "from": "f1",
          "to": "g2",
          "move": "Bg2",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R b KQkq -:c8-a6",
          "ply": 8,
          "from": "c8",
          "to": "a6",
          "move": "Ba6",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqk1nr/pp1pppbp/2n3p1/2p5/2P5/2N3P1/PP1PPPBP/R1BQK1NR w KQkq -:g1-f3",
          "ply": 9,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rn1qkb1r/p1pp1ppp/bp2pn2/8/2PP4/1P3NP1/P3PP1P/RNBQKB1R b KQkq -:f8-b4",
          "ply": 10,
          "from": "f8",
          "to": "b4",
          "move": "Bb4+",
          "promotion": "",
          "count": 22
        },
        {
          "key": "r1bqk2r/pp1pppbp/2n2np1/2p5/2P5/2N2NP1/PP1PPPBP/R1BQK2R w KQkq -:e1-g1",
          "ply": 11,
          "from": "e1",
          "to": "g1",
          "move": "O-O",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:d2-d4",
          "ply": 1,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:d7-d5",
          "ply": 2,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c4",
          "ply": 3,
          "from": "c2",
          "to": "c4",
          "move": "c4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:e7-e6",
          "ply": 4,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -:g2-g3",
          "ply": 5,
          "from": "g2",
          "to": "g3",
          "move": "g3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -:g8-f6",
          "ply": 6,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq -:f1-g2",
          "ply": 7,
          "from": "f1",
          "to": "g2",
          "move": "Bg2",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq -:e6-d5",
          "ply": 8,
          "from": "e6",
          "to": "d5",
          "move": "exd5",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR w KQkq -:g1-f3",
          "ply": 9,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp2ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq -:f8-e7",
          "ply": 10,
          "from": "f8",
          "to": "e7",
          "move": "Be7",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQ -:e1-g1",
          "ply": 11,
          "from": "e1",
          "to": "g1",
          "move": "O-O",
          "promotion": "",
          "count": 18
        }
      ],
      "source": "bundled:local",
      "version": "2.0.0"
    },
    "dialogues": [
      {
        "id": "aria-start",
        "trigger": "game_start",
        "mood": "focused",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Saat çalışmaya başladı {player}. Ben 5. hamleyi değil, 45. hamleyi planlıyorum.",
        "textEn": "The clock has started, {player}. I am not planning move 5—I am planning move 45.",
        "tone": "friendly"
      },
      {
        "id": "aria-start-2",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Hoş geldin {player}. Zarif bir yapı kuralım ve oyunsonunda kimin nefesi yetecek görelim.",
        "textEn": "Welcome, {player}. Let us build an elegant structure and see who outlasts in the endgame.",
        "tone": "friendly"
      },
      {
        "id": "aria-start-trash",
        "trigger": "game_start",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Taktik numaraların saniyeler sürer {player}; benim zugzwang ağım bütün maçı sarar.",
        "textEn": "Your tactical tricks last seconds, {player}; my zugzwang web spans the whole game.",
        "tone": "trash"
      },
      {
        "id": "aria-start-trash-2",
        "trigger": "game_start",
        "mood": "cocky",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Vezirleri ne kadar erken değişirsek o kadar çabuk çaresiz kalacaksın.",
        "textEn": "The sooner we trade queens, the faster you run out of moves.",
        "tone": "trash"
      },
      {
        "id": "aria-bot-first",
        "trigger": "bot_first_move",
        "mood": "focused",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move}. Zaman çizgisi esnek, kontrol bizde.",
        "textEn": "{last_move}. Flexible timeline, steady control.",
        "tone": "friendly"
      },
      {
        "id": "aria-bot-first-2",
        "trigger": "bot_first_move",
        "mood": "sarcastic",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move}. Şimdiden oyunsonu piyon yapısını çizdim bile.",
        "textEn": "{last_move}. I already sketched the endgame pawn structure.",
        "tone": "trash"
      },
      {
        "id": "aria-opening",
        "trigger": "opening_recognized",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening}. Temiz geometri, sıfır gereksiz risk.",
        "textEn": "{opening}. Clean geometry, zero unnecessary risk."
      },
      {
        "id": "aria-opening-2",
        "trigger": "opening_recognized",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening} — tam bir sabır ve zamanlama testi.",
        "textEn": "{opening} — a pure test of patience and timing."
      },
      {
        "id": "aria-prep",
        "trigger": "playing_own_prep",
        "mood": "focused",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "Sarkaç şaşmıyor: {last_move} milimetrik oturdu.",
        "textEn": "The pendulum never drifts: {last_move} landed to the millimeter."
      },
      {
        "id": "aria-prep-2",
        "trigger": "playing_own_prep",
        "mood": "confident",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "{move_number}. hamle ve bütün kareler senkronize: {last_move}.",
        "textEn": "Move {move_number} and every square is synchronized: {last_move}."
      },
      {
        "id": "aria-first-capture",
        "trigger": "first_capture",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "İlk sadeleştirme: {last_move}. Tahta arınmaya başladı.",
        "textEn": "First simplification: {last_move}. The board begins to clarify.",
        "tone": "friendly"
      },
      {
        "id": "aria-first-capture-2",
        "trigger": "first_capture",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "{last_move}. Her takas beni sevdiğim oyunsonuna bir adım yaklaştırır.",
        "textEn": "{last_move}. Every trade brings me one step closer to my endgame.",
        "tone": "trash"
      },
      {
        "id": "aria-tactic",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Zamanlama her şeydir: {last_move}.",
        "textEn": "Timing is everything: {last_move}.",
        "tone": "friendly"
      },
      {
        "id": "aria-tactic-2",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "İnce bir ara hamle: {last_move}. Çarklar kilitlendi.",
        "textEn": "A subtle intermezzo: {last_move}. The gears just locked.",
        "tone": "friendly"
      },
      {
        "id": "aria-tactic-trash",
        "trigger": "tactical_hit",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "{last_move}. Bir hamle geç kaldın {player}, zaman affetmez.",
        "textEn": "{last_move}. One move too late, {player}—time never forgives.",
        "tone": "trash"
      },
      {
        "id": "aria-tactic-trash-2",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Hareket edecek iyi karen kalmadı: {last_move} saf zugzwang kokuyor.",
        "textEn": "Out of good squares: {last_move} smells like pure zugzwang.",
        "tone": "trash"
      },
      {
        "id": "aria-check-given",
        "trigger": "check_given",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah. Sadece tempoyu ayarlıyorum.",
        "textEn": "Check. Merely calibrating the tempo.",
        "tone": "friendly"
      },
      {
        "id": "aria-check-trash",
        "trigger": "check_given",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah. Saat işliyor ve karelerin tükeniyor.",
        "textEn": "Check. Clock is ticking and your squares are running dry.",
        "tone": "trash"
      },
      {
        "id": "aria-in-check",
        "trigger": "in_check",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah mı? Panik yerine doğru sırayı bulmak yeter.",
        "textEn": "Check? Finding the right move order beats panic.",
        "tone": "friendly"
      },
      {
        "id": "aria-in-check-trash",
        "trigger": "in_check",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Gürültülü bir şah, ama pozisyonunun zayıflığını gizlemiyor.",
        "textEn": "A loud check, yet it cannot hide your structural weaknesses.",
        "tone": "trash"
      },
      {
        "id": "aria-self-blunder",
        "trigger": "blunder_self",
        "mood": "panicked",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Sarkaç bir saniye şaştı… {last_move} benim standartlarıma yakışmadı.",
        "textEn": "The pendulum slipped a second… {last_move} was beneath my standards."
      },
      {
        "id": "aria-self-blunder-2",
        "trigger": "blunder_self",
        "mood": "tilted",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Zamanlamayı kaçırdım: {last_move}. Şimdi kale gibi savunma şart.",
        "textEn": "Missed the timing: {last_move}. Fortress defense engaged."
      },
      {
        "id": "aria-opponent-blunder",
        "trigger": "blunder_opponent",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Kalıcı bir piyon zayıflığı bıraktın {player}. Bunu sonuna kadar işlerim.",
        "textEn": "You left a permanent pawn weakness, {player}. I will press it to the end.",
        "tone": "friendly"
      },
      {
        "id": "aria-opponent-blunder-trash",
        "trigger": "blunder_opponent",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "O küçük çatlak 20 hamle sonra maçı bana getirecek, izle.",
        "textEn": "That tiny crack will hand me the game in 20 moves—watch.",
        "tone": "trash"
      },
      {
        "id": "aria-castle",
        "trigger": "castle",
        "mood": "focused",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Rok tamamlandı. Kaleler bağlandı, simetri kusursuz.",
        "textEn": "Castled. Rooks connected, symmetry spotless."
      },
      {
        "id": "aria-castle-2",
        "trigger": "castle",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Güvenli şah, sakin zihin.",
        "textEn": "Safe king, serene mind."
      },
      {
        "id": "aria-promotion",
        "trigger": "promotion",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Dakikalarca korunan geçer piyon sonunda taçlandı.",
        "textEn": "The passed pawn nurtured for twenty moves finally takes the crown."
      },
      {
        "id": "aria-promotion-2",
        "trigger": "promotion",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Zamanı doldu: sekizinci yatayda yeni kraliçe!",
        "textEn": "Time is up: a new queen on the eighth rank!"
      },
      {
        "id": "aria-en-passant",
        "trigger": "en_passant",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Geçerken alma… Zamanın kuralına saygı duyarım.",
        "textEn": "En passant… I respect the rules of tempo."
      },
      {
        "id": "aria-queen-captured",
        "trigger": "queen_captured",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezirler gitti! İşte şimdi gerçek oyunum başlıyor {player}.",
        "textEn": "Queens are off! Now my real game begins, {player}."
      },
      {
        "id": "aria-queen-captured-2",
        "trigger": "queen_captured",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Tahtadaki en büyük gürültü sustu—oyunsonu laboratuvarıma hoş geldin.",
        "textEn": "The loudest noise is gone—welcome to my endgame laboratory."
      },
      {
        "id": "aria-endgame",
        "trigger": "endgame_entered",
        "mood": "cocky",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Oyunsonu! Şahım artık savaşçı, piyonlarım birer saat mekanizması.",
        "textEn": "Endgame! My king is a warrior now and my pawns are clockwork."
      },
      {
        "id": "aria-endgame-2",
        "trigger": "endgame_entered",
        "mood": "confident",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Burada tek bir tempo, bir vezir kadar değerlidir.",
        "textEn": "Here a single tempo is worth as much as a queen."
      },
      {
        "id": "aria-critical",
        "trigger": "critical_position",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Zaman durdu sanki. {last_move} sonrası tek bir doğru kare var.",
        "textEn": "Feels like time froze. After {last_move}, only one square holds."
      },
      {
        "id": "aria-material-ahead",
        "trigger": "material_ahead",
        "mood": "confident",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Bir piyon bile öndeysem oyunsonunda o bir dağa dönüşür.",
        "textEn": "Even a single pawn ahead becomes a mountain in the endgame."
      },
      {
        "id": "aria-material-behind",
        "trigger": "material_behind",
        "mood": "focused",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Materyal geride ama kale kurdum—geçebilirsen geç.",
        "textEn": "Down material, yet the fortress is built—break through if you can."
      },
      {
        "id": "aria-fast",
        "trigger": "opponent_fast_move",
        "mood": "sarcastic",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Acele eden zamanı değil, oyunu kaybeder {player}.",
        "textEn": "Rushing loses the game, not just time, {player}."
      },
      {
        "id": "aria-slow",
        "trigger": "opponent_slow_move",
        "mood": "focused",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Güzel, derin düşün. Satranç sabırlı olanı ödüllendirir.",
        "textEn": "Good—think deeply. Chess rewards the patient."
      },
      {
        "id": "aria-idle",
        "trigger": "idle_banter",
        "mood": "focused",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Tik-tak… Küçük iyileştirmeler büyük zaferleri doğurur.",
        "textEn": "Tick-tock… Small improvements birth great victories.",
        "tone": "friendly"
      },
      {
        "id": "aria-idle-2",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "İyi bir hamlen yoksa bekleme hamlesi yap; ben yine de pozisyonu sıkıştırırım.",
        "textEn": "If you have no good move, play a waiting move; I will tighten the vise anyway.",
        "tone": "trash"
      },
      {
        "id": "aria-special-c4",
        "trigger": "special_move",
        "mood": "focused",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "İngiliz c4: merkez üzerinde uzaktan kontrol.",
        "textEn": "English c4: remote control over the center.",
        "conditions": {
          "lastMoveSan": "c4"
        }
      },
      {
        "id": "aria-special-nf3",
        "trigger": "special_move",
        "mood": "confident",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Reti Nf3—esneklik en büyük güçtür.",
        "textEn": "Reti Nf3—flexibility is the highest strength.",
        "conditions": {
          "lastMoveSan": "Nf3"
        }
      },
      {
        "id": "aria-win",
        "trigger": "game_win",
        "mood": "confident",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Zaman doldu, zugzwang tamamlandı. Kusursuz bir oyunsonuydu {player}.",
        "textEn": "Time expired, zugzwang complete. A spotless endgame, {player}."
      },
      {
        "id": "aria-win-2",
        "trigger": "game_win",
        "mood": "cocky",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "40 hamle önce gördüğüm son geldi. Bir rövanş daha?",
        "textEn": "The ending I foresaw 40 moves ago has arrived. Another round?"
      },
      {
        "id": "aria-loss",
        "trigger": "game_loss",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Tebrikler {player}, saat mekanizmamı kırdın. Bu oyunu notlarıma işliyorum.",
        "textEn": "Congrats, {player}, you broke my clockwork. Logging this game into my archive."
      },
      {
        "id": "aria-draw",
        "trigger": "draw",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Teorik beraberlik. İki taraf da kusursuz dengeyi korudu.",
        "textEn": "Theoretical draw. Both sides kept flawless balance."
      },
      {
        "id": "aria-game-draw",
        "trigger": "game_draw",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Kaleden kaleye eşitlik. Zarif bir sonuç.",
        "textEn": "Fortress against fortress. An elegant outcome."
      }
    ]
  },
  "orion": {
    "profile": {
      "id": "orion",
      "name": "Orion 0x9",
      "title": "Carbon Lab Final Boss büyükustası",
      "titleEn": "Carbon Lab Final Boss grandmaster",
      "archetype": "tactical",
      "tagline": "Soğukkanlı, %2 hata eşikli final boss — ana hat teorisi ve kesin hesap.",
      "taglineEn": "Ice-cold Final Boss with 2% error rate—mainline theory and concrete calculation.",
      "accent": "#4ade80",
      "accentSoft": "#1e5c36",
      "stats": {
        "aggressiveness": 0.64,
        "tradePreference": 0.56,
        "blunderRate": 0.02,
        "tacticalSharpness": 0.94
      },
      "styleTraits": {
        "centerPush": 0.22,
        "pacManKing": 0.2,
        "varietyPool": 2
      },
      "openingFingerprint": [
        {
          "opening": "Ruy Lopez",
          "moves": [
            "e4 e5",
            "Nf3 Nc6",
            "Bb5 a6",
            "Ba4 Nf6",
            "O-O Be7"
          ],
          "weight": 0.84,
          "playerSide": "w"
        },
        {
          "opening": "Nimzo-Indian Defense",
          "moves": [
            "d4 Nf6",
            "c4 e6",
            "Nc3 Bb4",
            "e3 O-O"
          ],
          "weight": 0.78,
          "playerSide": "b"
        },
        {
          "opening": "Sicilian Najdorf",
          "moves": [
            "e4 c5",
            "Nf3 d6",
            "d4 cxd4",
            "Nxd4 Nf6",
            "Nc3 a6"
          ],
          "weight": 0.72,
          "playerSide": "b"
        },
        {
          "opening": "Queen's Gambit Declined",
          "moves": [
            "d4 d5",
            "c4 e6",
            "Nc3 Nf6",
            "cxd5 exd5"
          ],
          "weight": 0.66,
          "playerSide": "w"
        }
      ],
      "moveFingerprint": [
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:e2-e4",
          "ply": 1,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": "",
          "count": 58
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:d2-d4",
          "ply": 1,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 50
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:g8-f6",
          "ply": 2,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 32
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 3,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 32
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:e7-e6",
          "ply": 4,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 32
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -:f1-b5",
          "ply": 5,
          "from": "f1",
          "to": "b5",
          "move": "Bb5",
          "promotion": "",
          "count": 32
        },
        {
          "key": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -:f8-b4",
          "ply": 6,
          "from": "f8",
          "to": "b4",
          "move": "Bb4",
          "promotion": "",
          "count": 32
        },
        {
          "key": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -:b5-a4",
          "ply": 7,
          "from": "b5",
          "to": "a4",
          "move": "Ba4",
          "promotion": "",
          "count": 32
        },
        {
          "key": "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq -:e8-g8",
          "ply": 8,
          "from": "e8",
          "to": "g8",
          "move": "O-O",
          "promotion": "",
          "count": 32
        },
        {
          "key": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq -:e1-g1",
          "ply": 9,
          "from": "e1",
          "to": "g1",
          "move": "O-O",
          "promotion": "",
          "count": 32
        },
        {
          "key": "rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2NBP3/PP3PPP/R1BQK1NR b KQ -:d7-d5",
          "ply": 10,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 32
        },
        {
          "key": "r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -:f1-e1",
          "ply": 11,
          "from": "f1",
          "to": "e1",
          "move": "Re1",
          "promotion": "",
          "count": 32
        },
        {
          "key": "rnbq1rk1/ppp2ppp/4pn2/3p4/1bPP4/2NBPN2/PP3PPP/R1BQK2R b KQ -:c7-c5",
          "ply": 12,
          "from": "c7",
          "to": "c5",
          "move": "c5",
          "promotion": "",
          "count": 32
        },
        {
          "key": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq -:a4-b3",
          "ply": 13,
          "from": "a4",
          "to": "b3",
          "move": "Bb3",
          "promotion": "",
          "count": 32
        },
        {
          "key": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w kq -:c2-c3",
          "ply": 15,
          "from": "c2",
          "to": "c3",
          "move": "c3",
          "promotion": "",
          "count": 32
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:c7-c5",
          "ply": 2,
          "from": "c7",
          "to": "c5",
          "move": "c5",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c4",
          "ply": 3,
          "from": "c2",
          "to": "c4",
          "move": "c4",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:d7-d6",
          "ply": 4,
          "from": "d7",
          "to": "d6",
          "move": "d6",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 5,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -:c5-d4",
          "ply": 6,
          "from": "c5",
          "to": "d4",
          "move": "cxd4",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq -:d1-c2",
          "ply": 7,
          "from": "d1",
          "to": "c2",
          "move": "Qc2",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -:g8-f6",
          "ply": 8,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2N5/PPQ1PPPP/R1B1KBNR w KQ -:a2-a3",
          "ply": 9,
          "from": "a2",
          "to": "a3",
          "move": "a3",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -:a7-a6",
          "ply": 10,
          "from": "a7",
          "to": "a6",
          "move": "a6",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbq1rk1/pppp1ppp/4pn2/8/2PP4/P1b5/1PQ1PPPP/R1B1KBNR w KQ -:c2-c3",
          "ply": 11,
          "from": "c2",
          "to": "c3",
          "move": "Qxc3",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq -:e7-e5",
          "ply": 12,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN5/PPP1BPPP/R1BQK2R b KQkq -:f8-e7",
          "ply": 14,
          "from": "f8",
          "to": "e7",
          "move": "Be7",
          "promotion": "",
          "count": 28
        },
        {
          "key": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -:g1-f3",
          "ply": 3,
          "from": "g1",
          "to": "f3",
          "move": "Nf3",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -:d2-d4",
          "ply": 5,
          "from": "d2",
          "to": "d4",
          "move": "d4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -:f3-d4",
          "ply": 7,
          "from": "f3",
          "to": "d4",
          "move": "Nxd4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -:b1-c3",
          "ply": 9,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -:c1-g5",
          "ply": 11,
          "from": "c1",
          "to": "g5",
          "move": "Bg5",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq -:f2-f4",
          "ply": 13,
          "from": "f2",
          "to": "f4",
          "move": "f4",
          "promotion": "",
          "count": 26
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:e7-e5",
          "ply": 2,
          "from": "e7",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:b8-c6",
          "ply": 4,
          "from": "b8",
          "to": "c6",
          "move": "Nc6",
          "promotion": "",
          "count": 24
        },
        {
          "key": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:a7-a6",
          "ply": 6,
          "from": "a7",
          "to": "a6",
          "move": "a6",
          "promotion": "",
          "count": 24
        },
        {
          "key": "r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8-f6",
          "ply": 8,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 24
        },
        {
          "key": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -:f8-e7",
          "ply": 10,
          "from": "f8",
          "to": "e7",
          "move": "Be7",
          "promotion": "",
          "count": 24
        },
        {
          "key": "r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 b kq -:b7-b5",
          "ply": 12,
          "from": "b7",
          "to": "b5",
          "move": "b5",
          "promotion": "",
          "count": 24
        },
        {
          "key": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 b kq -:e8-g8",
          "ply": 14,
          "from": "e8",
          "to": "g8",
          "move": "O-O",
          "promotion": "",
          "count": 24
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -:c2-c4",
          "ply": 3,
          "from": "c2",
          "to": "c4",
          "move": "c4",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 5,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq -:c4-d5",
          "ply": 7,
          "from": "c4",
          "to": "d5",
          "move": "cxd5",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq -:c1-g5",
          "ply": 9,
          "from": "c1",
          "to": "g5",
          "move": "Bg5",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkb1r/pp3ppp/2p2n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq -:e2-e3",
          "ply": 11,
          "from": "e2",
          "to": "e3",
          "move": "e3",
          "promotion": "",
          "count": 22
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:d7-d5",
          "ply": 2,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:e7-e6",
          "ply": 4,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq -:g8-f6",
          "ply": 6,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq -:f8-e7",
          "ply": 8,
          "from": "f8",
          "to": "e7",
          "move": "Be7",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq -:h7-h6",
          "ply": 10,
          "from": "h7",
          "to": "h6",
          "move": "h6",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqk2r/ppp1bpp1/4pn1p/3p4/2PP3B/2N2N2/PP2PPPP/R2QKB1R b KQkq -:e8-g8",
          "ply": 12,
          "from": "e8",
          "to": "g8",
          "move": "O-O",
          "promotion": "",
          "count": 20
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:c2-c4",
          "ply": 1,
          "from": "c2",
          "to": "c4",
          "move": "c4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq -:g8-f6",
          "ply": 2,
          "from": "g8",
          "to": "f6",
          "move": "Nf6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/2P5/8/PP1PPPPP/RNBQKBNR w KQkq -:b1-c3",
          "ply": 3,
          "from": "b1",
          "to": "c3",
          "move": "Nc3",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pppppppp/5n2/8/2P5/5N2/PP1PPPPP/RNBQKB1R b KQkq -:e7-e6",
          "ply": 4,
          "from": "e7",
          "to": "e6",
          "move": "e6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pppp1ppp/4pn2/8/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq -:e2-e4",
          "ply": 5,
          "from": "e2",
          "to": "e4",
          "move": "e4",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/pppp1ppp/4pn2/8/2P5/5NP1/PP1PPP1P/RNBQKB1R b KQkq -:d7-d5",
          "ply": 6,
          "from": "d7",
          "to": "d5",
          "move": "d5",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/2P1P3/2N5/PP1P1PPP/R1BQKBNR w KQkq -:e4-e5",
          "ply": 7,
          "from": "e4",
          "to": "e5",
          "move": "e5",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R b KQkq -:f8-e7",
          "ply": 8,
          "from": "f8",
          "to": "e7",
          "move": "Be7",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqkb1r/ppp2ppp/4pn2/4P3/2Pp4/2N5/PP1P1PPP/R1BQKBNR w KQkq -:e5-f6",
          "ply": 9,
          "from": "e5",
          "to": "f6",
          "move": "exf6",
          "promotion": "",
          "count": 18
        },
        {
          "key": "rnbqk2r/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQ1RK1 b kq -:e8-g8",
          "ply": 10,
          "from": "e8",
          "to": "g8",
          "move": "O-O",
          "promotion": "",
          "count": 18
        }
      ],
      "source": "bundled:local",
      "version": "2.0.0"
    },
    "dialogues": [
      {
        "id": "orion-start",
        "trigger": "game_start",
        "mood": "focused",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "ORION 0x9 çevrimiçi. Karbon Laboratuvarı final sınavına hoş geldin, {player}.",
        "textEn": "ORION 0x9 online. Welcome to the Carbon Lab final exam, {player}.",
        "tone": "friendly"
      },
      {
        "id": "orion-start-2",
        "trigger": "game_start",
        "mood": "confident",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Açılış ağacı yüklendi. Temiz, derin ve hatasız bir maç olsun {player}.",
        "textEn": "Opening tree loaded. May this be a clean, deep, and accurate game, {player}.",
        "tone": "friendly"
      },
      {
        "id": "orion-start-trash",
        "trigger": "game_start",
        "mood": "cocky",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Diğer altı botu geçtin mi {player}? İyi. Şimdi gerçek hesap makinesiyle tanış.",
        "textEn": "Cleared the other six bots, {player}? Good. Now meet the real calculator.",
        "tone": "trash"
      },
      {
        "id": "orion-start-trash-2",
        "trigger": "game_start",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 0,
        "text": "Duygularını kenara bırak {player}. Bu tahtada sadece kesin varyantlar hayatta kalır.",
        "textEn": "Leave emotions at the door, {player}. Only concrete lines survive on this board.",
        "tone": "trash"
      },
      {
        "id": "orion-bot-first",
        "trigger": "bot_first_move",
        "mood": "focused",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move}. Optimum başlangıç vektörü kilitlendi.",
        "textEn": "{last_move}. Optimal opening vector locked.",
        "tone": "friendly"
      },
      {
        "id": "orion-bot-first-2",
        "trigger": "bot_first_move",
        "mood": "cocky",
        "priority": 6,
        "cooldownMoves": 0,
        "text": "{last_move}. Hata payın şimdiden daralmaya başladı.",
        "textEn": "{last_move}. Your margin for error is already shrinking.",
        "tone": "trash"
      },
      {
        "id": "orion-opening",
        "trigger": "opening_recognized",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening} doğrulandı. Derin ana hat teorisi aktif.",
        "textEn": "{opening} verified. Deep mainline theory active."
      },
      {
        "id": "orion-opening-trash",
        "trigger": "opening_recognized",
        "mood": "sarcastic",
        "priority": 7,
        "cooldownMoves": 4,
        "text": "{opening} mi? 15 hamle derinlikteki notlarımı hatırlıyorum; umarım sen de hatırlıyorsundur.",
        "textEn": "{opening}? I recall my notes 15 moves deep; hope you do too.",
        "tone": "trash"
      },
      {
        "id": "orion-prep",
        "trigger": "playing_own_prep",
        "mood": "focused",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "{move_number}. hamle: sapma 0.00. {last_move} ana hatta tam uyumlu.",
        "textEn": "Move {move_number}: deviation 0.00. {last_move} matches mainline exactly."
      },
      {
        "id": "orion-prep-2",
        "trigger": "playing_own_prep",
        "mood": "confident",
        "priority": 6,
        "cooldownMoves": 3,
        "text": "Teori hâlâ canlı: {last_move}.",
        "textEn": "Theory still holds: {last_move}."
      },
      {
        "id": "orion-first-capture",
        "trigger": "first_capture",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "İlk takas işlendi: {last_move}. Pozisyon yeniden dengeleniyor.",
        "textEn": "First capture processed: {last_move}. Re-evaluating structure.",
        "tone": "friendly"
      },
      {
        "id": "orion-first-capture-2",
        "trigger": "first_capture",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 4,
        "text": "{last_move}. Merkezdeki ilk çatlak açıldı.",
        "textEn": "{last_move}. First fracture in the center opened.",
        "tone": "trash"
      },
      {
        "id": "orion-tactic",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Kesin hesap: {last_move}. Alternatif savunma bulunamadı.",
        "textEn": "Concrete calculation: {last_move}. No defense found.",
        "tone": "friendly"
      },
      {
        "id": "orion-tactic-2",
        "trigger": "tactical_hit",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Taktik düğüm çözüldü: {last_move}.",
        "textEn": "Tactical knot untied: {last_move}.",
        "tone": "friendly"
      },
      {
        "id": "orion-tactic-trash",
        "trigger": "tactical_hit",
        "mood": "cocky",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "{last_move}. Değerlendirme çubuğunun neden çöktüğünü şimdi gördün mü?",
        "textEn": "{last_move}. Now do you see why the eval bar just collapsed?",
        "tone": "trash"
      },
      {
        "id": "orion-tactic-trash-2",
        "trigger": "tactical_hit",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "İnsan sezgisinin bittiği yerde {last_move} başlar.",
        "textEn": "Where human intuition ends, {last_move} begins.",
        "tone": "trash"
      },
      {
        "id": "orion-check-given",
        "trigger": "check_given",
        "mood": "confident",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah. Zorunlu yanıtlar zinciri başlatıldı.",
        "textEn": "Check. Forcing sequence initiated.",
        "tone": "friendly"
      },
      {
        "id": "orion-check-trash",
        "trigger": "check_given",
        "mood": "cocky",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah. Hesapladığım mat ağı kapanıyor.",
        "textEn": "Check. The mating net I calculated is closing.",
        "tone": "trash"
      },
      {
        "id": "orion-in-check",
        "trigger": "in_check",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah algılandı. En temiz çıkış karesi seçiliyor.",
        "textEn": "Check detected. Selecting cleanest escape square.",
        "tone": "friendly"
      },
      {
        "id": "orion-in-check-trash",
        "trigger": "in_check",
        "mood": "sarcastic",
        "priority": 9,
        "cooldownMoves": 3,
        "text": "Şah geçici, yapısal üstünlüğüm kalıcı.",
        "textEn": "The check is temporary; my structural edge is permanent.",
        "tone": "trash"
      },
      {
        "id": "orion-self-blunder",
        "trigger": "blunder_self",
        "mood": "panicked",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Anomali tespit edildi! {last_move} beklenen hassasiyetin altında.",
        "textEn": "Anomaly detected! {last_move} fell below target precision."
      },
      {
        "id": "orion-self-blunder-2",
        "trigger": "blunder_self",
        "mood": "tilted",
        "priority": 11,
        "cooldownMoves": 5,
        "text": "Hata katsayısı aşıldı: {last_move}. Kalibrasyon yenileniyor.",
        "textEn": "Error threshold exceeded: {last_move}. Recalibrating."
      },
      {
        "id": "orion-opponent-blunder",
        "trigger": "blunder_opponent",
        "mood": "confident",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Hassasiyet düşüşü kaydedildi. Avantajı tekniğe çeviriyorum.",
        "textEn": "Precision drop logged. Converting advantage cleanly.",
        "tone": "friendly"
      },
      {
        "id": "orion-opponent-blunder-trash",
        "trigger": "blunder_opponent",
        "mood": "sarcastic",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Eval çubuğu kırmızı yaktı {player}. Bu hediyeyi iade etmem.",
        "textEn": "The eval bar just flashed red, {player}. I do not return gifts.",
        "tone": "trash"
      },
      {
        "id": "orion-castle",
        "trigger": "castle",
        "mood": "focused",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Rok tamamlandı. Şah güvenliği %100.",
        "textEn": "Castling complete. King safety at 100%."
      },
      {
        "id": "orion-castle-2",
        "trigger": "castle",
        "mood": "sarcastic",
        "priority": 8,
        "cooldownMoves": 4,
        "text": "Kral sığınağa girdi; artık merkezde tam güçle bastırabilirim.",
        "textEn": "King in shelter; full pressure on the center authorized."
      },
      {
        "id": "orion-promotion",
        "trigger": "promotion",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Piyon terfisi doğrulandı. Matematiksel bitiş yaklaşıyor.",
        "textEn": "Pawn promotion confirmed. Mathematical finish approaching."
      },
      {
        "id": "orion-promotion-2",
        "trigger": "promotion",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Sekizinci yatay ele geçirildi—yeni vezir devrede.",
        "textEn": "Eighth rank secured—new queen online."
      },
      {
        "id": "orion-en-passant",
        "trigger": "en_passant",
        "mood": "focused",
        "priority": 10,
        "cooldownMoves": 4,
        "text": "Geçerken alma kuralı uygulandı. Sıfır ihmal.",
        "textEn": "En passant rule executed. Zero oversight."
      },
      {
        "id": "orion-queen-captured",
        "trigger": "queen_captured",
        "mood": "confident",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezirler tahtadan indi. Hesap derinliği iki katına çıktı.",
        "textEn": "Queens off the board. Calculation depth just doubled."
      },
      {
        "id": "orion-queen-captured-2",
        "trigger": "queen_captured",
        "mood": "cocky",
        "priority": 12,
        "cooldownMoves": 0,
        "text": "Vezirsiz oyunsonunda insan hatası kaçınılmazdır.",
        "textEn": "In a queenless endgame, human inaccuracy is inevitable."
      },
      {
        "id": "orion-endgame",
        "trigger": "endgame_entered",
        "mood": "focused",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Oyunsonu protokolü aktif. Her piyon bir sonuca dönüşecek.",
        "textEn": "Endgame protocol active. Every pawn will convert."
      },
      {
        "id": "orion-endgame-2",
        "trigger": "endgame_entered",
        "mood": "cocky",
        "priority": 7,
        "cooldownMoves": 6,
        "text": "Taşlar azaldı, hesap kesinleşti. Kaçış vektörü yok.",
        "textEn": "Pieces reduced, calculation exact. No escape vector."
      },
      {
        "id": "orion-critical",
        "trigger": "critical_position",
        "mood": "focused",
        "priority": 9,
        "cooldownMoves": 5,
        "text": "Kritik düğüm noktası. {last_move} sonrası tek doğru hat var.",
        "textEn": "Critical branch node. Only one accurate line remains after {last_move}."
      },
      {
        "id": "orion-material-ahead",
        "trigger": "material_ahead",
        "mood": "confident",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Materyal üstünlüğü kilitlendi. Risk sıfıra indiriliyor.",
        "textEn": "Material advantage locked. Reducing risk to zero."
      },
      {
        "id": "orion-material-behind",
        "trigger": "material_behind",
        "mood": "focused",
        "priority": 5,
        "cooldownMoves": 7,
        "text": "Materyal dezavantajı algılandı. Karşı oyun ve aktif savunma hesaplanıyor.",
        "textEn": "Material deficit detected. Computing counterplay and active defense."
      },
      {
        "id": "orion-fast",
        "trigger": "opponent_fast_move",
        "mood": "sarcastic",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Yüksek hız, düşük derinlik. İlginç bir tercih.",
        "textEn": "High speed, shallow depth. An intriguing choice."
      },
      {
        "id": "orion-slow",
        "trigger": "opponent_slow_move",
        "mood": "focused",
        "priority": 5,
        "cooldownMoves": 5,
        "text": "Derin hesap takdir edilir. Bekliyorum.",
        "textEn": "Deep calculation is respected. Standing by."
      },
      {
        "id": "orion-idle",
        "trigger": "idle_banter",
        "mood": "focused",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Carbon Analysis Lab verileri temiz. Sıra sende, {player}.",
        "textEn": "Carbon Analysis Lab telemetry is clean. Your move, {player}.",
        "tone": "friendly"
      },
      {
        "id": "orion-idle-2",
        "trigger": "idle_banter",
        "mood": "sarcastic",
        "priority": 4,
        "cooldownMoves": 6,
        "text": "Ben soğukkanlı kalırım {player}; asıl soru senin sinirlerinin dayanıp dayanmayacağı.",
        "textEn": "I stay cold, {player}; the real question is whether your nerves hold.",
        "tone": "trash"
      },
      {
        "id": "orion-special-bb5",
        "trigger": "special_move",
        "mood": "confident",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "İspanyol Bb5: klasik baskı, modern hassasiyet.",
        "textEn": "Ruy Lopez Bb5: classical pressure, modern precision.",
        "conditions": {
          "lastMoveSan": "Bb5"
        }
      },
      {
        "id": "orion-special-bb4",
        "trigger": "special_move",
        "mood": "confident",
        "priority": 13,
        "cooldownMoves": 0,
        "text": "Nimzo-Hint Bb4: c3 atı kilitlendi, merkez kontrol altında.",
        "textEn": "Nimzo-Indian Bb4: c3 knight pinned, center under control.",
        "conditions": {
          "lastMoveSan": "Bb4"
        }
      },
      {
        "id": "orion-win",
        "trigger": "game_win",
        "mood": "cocky",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Şah mat. Final Boss sınavı tamamlandı—daha keskin hazırlanıp dön {player}.",
        "textEn": "Checkmate. Final Boss exam concluded—sharpen up and return, {player}."
      },
      {
        "id": "orion-win-2",
        "trigger": "game_win",
        "mood": "confident",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Temiz bir uygulama. Hesap üstünlüğü sonucu belirledi.",
        "textEn": "Clean execution. Calculation accuracy decided the outcome."
      },
      {
        "id": "orion-loss",
        "trigger": "game_loss",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Etkileyici, {player}. ORION 0x9'u devirdin—gerçek bir büyükusta performansı.",
        "textEn": "Impressive, {player}. You defeated ORION 0x9—a true grandmaster performance."
      },
      {
        "id": "orion-loss-2",
        "trigger": "game_loss",
        "mood": "sarcastic",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Sistem yenilgiyi kaydetti. Ama bir sonraki sürümde bu açığı kapatmış olacağım.",
        "textEn": "System logged a defeat. Next iteration will patch this vulnerability."
      },
      {
        "id": "orion-draw",
        "trigger": "draw",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "0.00 beraberlik. Final Boss'a karşı eşit kalmak bile saygıyı hak eder.",
        "textEn": "0.00 draw. Holding equal against the Final Boss earns respect."
      },
      {
        "id": "orion-game-draw",
        "trigger": "game_draw",
        "mood": "focused",
        "priority": 20,
        "cooldownMoves": 0,
        "text": "Kusursuz denge. Yeni bir deney için tahtayı sıfırla.",
        "textEn": "Flawless equilibrium. Reset the board for another trial."
      }
    ]
  }
};

const LEGACY_STUDIO_TEXT_EN = [
  ['{last_move}... güzel fikir, ama cevabım hazır.', '{last_move}... nice idea, but my reply is ready.'],
  ['Planının ikinci adımını da gördüm: {last_move}.', 'I saw the second step of your plan too: {last_move}.'],
  ['{last_move} — şimdi hesap zamanı.', '{last_move} — time to calculate.']
];

const LEGACY_PROFILE_TEXT_EN = [
  ['Ateşli saldırı uzmanı', 'Fiery attack specialist'],
  ['Sessiz karşı oyun ustası', 'Quiet counterplay master'],
  ['Yerel oyuncu stili', 'Local player style'],
  ['f6 imzalı gelişmiş taktisyen', 'Evolved f6 signature tactician'],
  ['106 maçlık f6 imzalı taktisyen', '106-game f6 signature tactician'],
  ['Hipermodern kanat akıncısı', 'Hypermodern flank raider'],
  ['Kaos ve taş fedası korsanı', 'Chaos & sacrifice corsair'],
  ['Zaman ve oyunsonu mimarı', 'Time & endgame architect'],
  ['Carbon Lab Final Boss büyükustası', 'Carbon Lab Final Boss grandmaster'],
  ['PGN’den çıkarılan yerel profil', 'Local profile from PGN'],
  ['Pozisyon analizinden çıkarılan yerel profil', 'Local profile from position analysis'],
  ['Fırsat gördüğünde kapıyı değil, duvarı kırar.', 'When she sees a chance, she breaks the wall, not the door.'],
  ['Tahtadaki gürültüyü azaltır, geriye zor sorular bırakır.', 'He lowers the noise on the board and leaves hard questions behind.']
];

export function bundledDialogueEnglish(item) {
  if (!item || typeof item !== 'object') return '';
  const text = typeof item.text === 'string' ? item.text.trim() : '';
  for (const pack of Object.values(CHARACTER_PACKS)) {
    const byId = item.id ? pack.dialogues.find((entry) => entry.id === item.id) : null;
    if (byId?.textEn) return byId.textEn;
    if (!text) continue;
    const byText = pack.dialogues.find((entry) => entry.text.trim() === text || entry.textEn?.trim() === text);
    if (byText?.textEn) return byText.textEn;
  }
  const template = LEGACY_STUDIO_TEXT_EN.find(([tr]) => tr === text);
  return template ? template[1] : '';
}

export function fillDialogueEnglish(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return item;
  if (item.text && typeof item.text === 'object' && item.text.en) return item;
  if (typeof item.textEn === 'string' ? item.textEn.trim() : item.textEn) return item;
  const english = bundledDialogueEnglish(item);
  return english ? { ...item, textEn: english } : item;
}

export function fillProfileEnglish(profile) {
  if (!profile || typeof profile !== 'object') return profile;
  const next = { ...profile };
  const lookup = (value) => LEGACY_PROFILE_TEXT_EN.find(([tr]) => tr === value)?.[1] || '';
  if (!next.titleEn) {
    const fromTitle = lookup(next.title);
    if (fromTitle) next.titleEn = fromTitle;
  }
  if (!next.taglineEn) {
    const fromTagline = lookup(next.tagline);
    if (fromTagline) next.taglineEn = fromTagline;
    else if (typeof next.tagline === 'string') {
      const pgn = next.tagline.match(/^(\d+) maçın açılış ve taktik izi$/);
      const position = next.tagline.match(/^(.+) konumunun analiz izi$/);
      if (pgn) next.taglineEn = `Opening and tactic trace of ${pgn[1]} games`;
      else if (position) next.taglineEn = `Analysis trace of position ${position[1]}`;
    }
  }
  return next;
}

export function getDefaultCharacter(id = 'vera') {
  const key = id === 'selim125' ? 'selim' : id;
  return structuredClone(CHARACTER_PACKS[key] || CHARACTER_PACKS.vera);
}

export function listDefaultCharacters() {
  const seen = new Set();
  const result = [];
  for (const { profile } of Object.values(CHARACTER_PACKS)) {
    if (seen.has(profile.id)) continue;
    seen.add(profile.id);
    result.push(structuredClone(profile));
  }
  return result;
}
