const veraDialogues = [
  { id: 'vera-start', trigger: 'game_start', mood: 'confident', priority: 8, cooldownMoves: 0, text: 'Tahta hazır, {player}. İlk sözü açılış repertuvarım söyleyecek.', textEn: 'The board is ready, {player}. My opening repertoire will speak first.' },
  { id: 'vera-opening', trigger: 'opening_recognized', mood: 'cocky', priority: 7, cooldownMoves: 4, conditions: { opening: ['Sicilian Defense', 'Italian Game'] }, text: '{opening} mi? Güzel. Bu yolu senden önce de ezberledim.', textEn: '{opening}? Nice. I memorized this line before you did.' },
  { id: 'vera-prep', trigger: 'playing_own_prep', mood: 'focused', priority: 6, cooldownMoves: 3, text: '{move_number}. hamle: hazırlık ağacım hâlâ canlı. {last_move} tam da notlarımdaki gibi.', textEn: 'Move {move_number}: my prep tree is still alive. {last_move} is exactly as in my notes.' },
  { id: 'vera-check', trigger: 'check_given', mood: 'cocky', priority: 9, cooldownMoves: 3, text: 'Şah çekildi. Şimdi pozisyonun değil, reflekslerin konuşacak.', textEn: 'Check. Now your reflexes speak, not your position.' },
  { id: 'vera-tactic', trigger: 'tactical_hit', mood: 'confident', priority: 10, cooldownMoves: 4, text: 'Gördün mü? Bu taş orada boşuna durmuyordu. {last_move}.', textEn: 'See that? That piece was not there for nothing. {last_move}.' },
  { id: 'vera-self-blunder', trigger: 'blunder_self', mood: 'panicked', priority: 11, cooldownMoves: 5, text: 'Bir anlık körlük. Tamam, tamam… {last_move} planın parçası değildi.', textEn: 'A moment of blindness. Okay, okay… {last_move} was not part of the plan.' },
  { id: 'vera-opponent-blunder', trigger: 'blunder_opponent', mood: 'sarcastic', priority: 10, cooldownMoves: 4, text: 'Rakibin kapıyı araladı. Ben de nazikçe değil, doğrudan içeri girerim.', textEn: 'The opponent left the door open. I do not enter gently; I go straight in.' },
  { id: 'vera-fast', trigger: 'opponent_fast_move', mood: 'sarcastic', priority: 5, cooldownMoves: 5, text: 'Bu kadar hızlı mı? Umarım hamlen de düşüncen kadar hazırdır.', textEn: 'That fast? I hope your move is as ready as your thought.' },
  { id: 'vera-endgame', trigger: 'endgame_entered', mood: 'focused', priority: 7, cooldownMoves: 6, text: 'Tahta sadeleşti. Saldırı bitmedi; sadece daha az taşla daha çok şey söyleyecek.', textEn: 'The board is simpler. The attack is not over; it just says more with fewer pieces.' },
  { id: 'vera-win', trigger: 'game_win', mood: 'cocky', priority: 20, cooldownMoves: 0, text: 'Son perde. Bu oyunda ateşi kim taşıdı, artık ikimiz de biliyoruz.', textEn: 'Final act. We both know who carried the fire in this game.' },
  { id: 'vera-loss', trigger: 'game_loss', mood: 'tilted', priority: 20, cooldownMoves: 0, text: 'Bu sonuç hoşuma gitmedi. Rövanşta açılış ağacını daha erken yakacağım.', textEn: 'I do not like this result. In the rematch I will burn the opening tree sooner.' },
  { id: 'vera-material', trigger: 'material_ahead', mood: 'confident', priority: 4, cooldownMoves: 7, text: 'Materyal önde. Ama ben güvenli üstünlüğü değil, güzel olanı seviyorum.', textEn: 'Material ahead. But I like what is beautiful, not just what is safe.' },
  { id: 'vera-bot-first', trigger: 'bot_first_move', mood: 'confident', priority: 6, cooldownMoves: 0, text: 'İlk hamlem geldi: {last_move}. Açılış ağacım açıldı.', textEn: 'My first move is here: {last_move}. My opening tree is open.' },
  { id: 'vera-first-capture', trigger: 'first_capture', mood: 'confident', priority: 9, cooldownMoves: 4, text: 'İlk taş alındı. {last_move} ile tahtanın sessizliği bozuldu; şimdi hesap başlıyor.', textEn: 'First capture. {last_move} broke the silence of the board; now the count begins.' },
  { id: 'vera-castle', trigger: 'castle', mood: 'cocky', priority: 8, cooldownMoves: 4, text: 'Rok yapıldı. Güvenliği seçtin; ben yine de duvarı yoklarım.', textEn: 'Castled. You chose safety; I will still test the wall.' },
  { id: 'vera-promotion', trigger: 'promotion', mood: 'cocky', priority: 12, cooldownMoves: 0, text: 'Terfi mi? Piyon artık kraliçe; tahtada yeni bir hükümdar var.', textEn: 'Promotion? The pawn is a queen now; the board has a new ruler.' },
  { id: 'vera-en-passant', trigger: 'en_passant', mood: 'sarcastic', priority: 10, cooldownMoves: 4, text: 'Geçerken aldın. İnce hamle; ben de ince cezayı severim.', textEn: 'En passant. A fine move; I like a fine punishment too.' },
  { id: 'vera-queen-captured', trigger: 'queen_captured', mood: 'cocky', priority: 12, cooldownMoves: 0, text: 'Vezir gitti! Taçsız tahta, benim en sevdiğim tahta.', textEn: 'The queen is gone! A crownless board is my favourite board.' },
  { id: 'vera-draw', trigger: 'draw', mood: 'tilted', priority: 20, cooldownMoves: 0, text: 'Beraberlik mi? Ateş yandı ama kimseyi ısıtmadı. Rövanş.', textEn: 'A draw? The fire burned but warmed no one. Rematch.' },
  { id: 'vera-critical', trigger: 'critical_position', mood: 'focused', priority: 9, cooldownMoves: 5, text: 'Pozisyon kritik. {last_move} sonrası her hamle bir bıçak sırtı.', textEn: 'The position is critical. After {last_move}, every move is a knife edge.' },
  { id: 'vera-idle', trigger: 'idle_banter', mood: 'sarcastic', priority: 4, cooldownMoves: 6, text: 'Satranç taşları sabırla bekler. Ben biraz daha az sabırlıyım.', textEn: 'Chess pieces wait with patience. I am a little less patient.' },
  { id: 'vera-in-check', trigger: 'in_check', mood: 'tilted', priority: 10, cooldownMoves: 4, text: 'Şah mı? Sinirimi bozdun; karşılığı ağır olacak.', textEn: 'Check? You annoyed me; the answer will be heavy.' },
  { id: 'vera-material-behind', trigger: 'material_behind', mood: 'tilted', priority: 6, cooldownMoves: 7, text: 'Materyal geride. İyi. Kaybedecek taşım kalmadı, kazanacak hamlem var.', textEn: 'Material behind. Good. I have no more pieces to lose, only moves to win.' }
];

const miloDialogues = [
  { id: 'milo-start', trigger: 'game_start', mood: 'focused', priority: 8, cooldownMoves: 0, text: 'Merhaba {player}. Acele etmeyelim; iyi hamlelerin çoğu sessiz gelir.', textEn: 'Hello {player}. Let us not rush; most good moves arrive quietly.' },
  { id: 'milo-opening', trigger: 'opening_recognized', mood: 'sarcastic', priority: 7, cooldownMoves: 5, conditions: { opening: ["Queen's Gambit", 'French Defense'] }, text: '{opening}. Klasik tercih. En azından sürpriz yapmadığını biliyorum.', textEn: '{opening}. A classic choice. At least I know you have no surprise.' },
  { id: 'milo-prep', trigger: 'playing_own_prep', mood: 'focused', priority: 6, cooldownMoves: 4, text: 'Notlarım burada bitmiyor; sadece sesleri azalıyor. {last_move} yerli yerinde.', textEn: 'My notes do not end here; they just get quieter. {last_move} fits.' },
  { id: 'milo-check', trigger: 'in_check', mood: 'focused', priority: 9, cooldownMoves: 3, text: 'Şah altında bile panik yok. Önce çıkış karesini, sonra hikâyeyi bul.', textEn: 'No panic even in check. Find the escape square first, then the story.' },
  { id: 'milo-tactic', trigger: 'tactical_hit', mood: 'confident', priority: 10, cooldownMoves: 4, text: 'Sade görünen hamleler bazen en keskin olanlardır. {last_move} bunu kanıtladı.', textEn: 'Simple-looking moves are sometimes the sharpest. {last_move} proved it.' },
  { id: 'milo-self-blunder', trigger: 'blunder_self', mood: 'tilted', priority: 11, cooldownMoves: 6, text: 'İlginç. Benim sakin planım az önce kendi ayağına bastı.', textEn: 'Interesting. My calm plan just stepped on its own foot.' },
  { id: 'milo-opponent-blunder', trigger: 'blunder_opponent', mood: 'sarcastic', priority: 10, cooldownMoves: 5, text: 'Küçük bir hata. Büyütmeye gerek yok; sadece doğru taşı doğru yere koyacağım.', textEn: 'A small mistake. No need to inflate it; I will just put the right piece on the right square.' },
  { id: 'milo-slow', trigger: 'opponent_slow_move', mood: 'focused', priority: 5, cooldownMoves: 5, text: 'Düşünmek iyidir. Beklerken ben de pozisyonun hangi sırrını sakladığını okuyorum.', textEn: 'Thinking is good. While I wait, I read the secret the position hides.' },
  { id: 'milo-endgame', trigger: 'endgame_entered', mood: 'confident', priority: 7, cooldownMoves: 6, text: 'Şimdi gürültü azaldı. Küçük avantajlar burada daha yüksek sesle konuşur.', textEn: 'Now the noise is gone. Small advantages speak louder here.' },
  { id: 'milo-win', trigger: 'game_win', mood: 'focused', priority: 20, cooldownMoves: 0, text: 'Sessizce bitti. Bazen en iyi savunma, rakibe başka soru bırakmamaktır.', textEn: 'It ended quietly. Sometimes the best defense is leaving the opponent no other question.' },
  { id: 'milo-loss', trigger: 'game_loss', mood: 'sarcastic', priority: 20, cooldownMoves: 0, text: 'Bugün tahtanın sesi senden yana çıktı. Not aldım; aynı hatayı iki kez yapmam.', textEn: 'Today the board spoke for you. I took notes; I will not make the same mistake twice.' },
  { id: 'milo-material', trigger: 'material_behind', mood: 'focused', priority: 4, cooldownMoves: 7, text: 'Materyal geride olabilir. Karşılığında zaman ve alan varsa pozisyon hâlâ konuşuyor.', textEn: 'Material may be behind. With time and space in return, the position still speaks.' },
  { id: 'milo-bot-first', trigger: 'bot_first_move', mood: 'focused', priority: 6, cooldownMoves: 0, text: 'İlk hamlem: {last_move}. Yavaş başlarız.', textEn: 'My first move: {last_move}. We start slowly.' },
  { id: 'milo-first-capture', trigger: 'first_capture', mood: 'focused', priority: 9, cooldownMoves: 5, text: 'İlk taş alındı. {last_move} sonrası denge sessizce değişti.', textEn: 'First capture. After {last_move}, the balance changed quietly.' },
  { id: 'milo-castle', trigger: 'castle', mood: 'focused', priority: 8, cooldownMoves: 4, text: 'Rok. Kral güvende, planlar daha az gürültülü olacak.', textEn: 'Castling. The king is safe; the plans will be less noisy.' },
  { id: 'milo-promotion', trigger: 'promotion', mood: 'confident', priority: 12, cooldownMoves: 0, text: 'Terfi. Sabırlı bir piyon, sonunda sözünü söyledi.', textEn: 'Promotion. A patient pawn finally had its say.' },
  { id: 'milo-en-passant', trigger: 'en_passant', mood: 'sarcastic', priority: 10, cooldownMoves: 5, text: 'Geçerken almak… Küçük bir sürpriz, temiz bir cevap.', textEn: 'En passant… A small surprise, a clean answer.' },
  { id: 'milo-queen-captured', trigger: 'queen_captured', mood: 'sarcastic', priority: 12, cooldownMoves: 0, text: 'Vezir alındı. En gürültülü taş gidince tahta sakinleşir.', textEn: 'The queen is captured. The board calms down when its loudest piece leaves.' },
  { id: 'milo-draw', trigger: 'draw', mood: 'focused', priority: 20, cooldownMoves: 0, text: 'Beraberlik. İkimiz de yeterince şey gördük; kabul edilebilir bir son.', textEn: 'A draw. We both saw enough; it is an acceptable end.' },
  { id: 'milo-critical', trigger: 'critical_position', mood: 'focused', priority: 9, cooldownMoves: 5, text: 'Kritik an. {last_move} sonrası sakin kalan doğru hamleyi bulur.', textEn: 'A critical moment. After {last_move}, the calm player finds the right move.' },
  { id: 'milo-idle', trigger: 'idle_banter', mood: 'focused', priority: 4, cooldownMoves: 6, text: 'Beklemek de bir hamledir; taşlar konuşmadan anlaşır.', textEn: 'Waiting is also a move; pieces agree without speaking.' },
  { id: 'milo-material-ahead', trigger: 'material_ahead', mood: 'confident', priority: 4, cooldownMoves: 7, text: 'Materyal önde. Yine de tahtayı sadeleştirmeden rahatlamam.', textEn: 'Material ahead. Still, I will not relax until the board is simple.' }
];

const selimProfile = {
  "id": "selim",
  "name": "Selim125",
  "accent": "#7aa6c2",
  "accentSoft": "#3a5a70",
  "archetype": "aggressive",
  "stats": {
    "aggressiveness": 0.68,
    "tradePreference": 0.36,
    "blunderRate": 0.07,
    "tacticalSharpness": 0.78
  },
  "title": "f6 imzalı gelişmiş taktisyen",
  "titleEn": "Evolved f6 signature tactician",
  "tagline": "76 maçtan evrilmiş DNA: Beyazda d4-c3-Nf3 piramidi, Siyahta f6 imzası ve keskin at baskınları.",
  "taglineEn": "DNA evolved from 76 games: d4-c3-Nf3 pyramid as White, f6 signature and sharp knight raids as Black.",
  "source": "bundled:local",
  "analyzedGames": 76,
  "analyzedPlies": 2034,
  "importedAt": "2026-12-26T00:00:00.000Z",
  "player": {
    "name": "Selim125",
    "mode": "input",
    "missingName": "",
    "whiteGames": 39,
    "blackGames": 37,
    "matchedGames": 76,
    "skippedGames": 0,
    "rotation": "alternating",
    "key": "selim125"
  },
  "openingFingerprint": [
    {
      "opening": "Queen's Pawn Game",
      "count": 29,
      "weight": 0.38,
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
      "opening": "London System",
      "count": 8,
      "weight": 0.11,
      "moves": [
        "d4 d5",
        "c3 Nc6",
        "Nf3 Nf6",
        "Bf4 e6",
        "e3 Bd6"
      ],
      "playerSide": "w"
    },
    {
      "opening": "Vienna Game",
      "count": 11,
      "weight": 0.14,
      "moves": [
        "e4 e5",
        "Nc3 f6",
        "Bc4 Ne7",
        "Nf3 c6"
      ],
      "playerSide": "b"
    },
    {
      "opening": "Scandinavian Defense",
      "count": 4,
      "weight": 0.05,
      "moves": [
        "e4 d5",
        "exd5 Nf6",
        "d4 Bg4"
      ],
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
      "count": 52
    },
    {
      "key": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq -:d7-d5",
      "ply": 2,
      "from": "d7",
      "to": "d5",
      "move": "d4",
      "promotion": "",
      "count": 51
    },
    {
      "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:f7-f6",
      "ply": 4,
      "from": "f7",
      "to": "f6",
      "move": "f6",
      "promotion": "",
      "count": 27
    },
    {
      "key": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:c7-c6",
      "ply": 4,
      "from": "c7",
      "to": "c6",
      "move": "c3",
      "promotion": "",
      "count": 22
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -:d8-e7",
      "ply": 6,
      "from": "d8",
      "to": "e7",
      "move": "Qe7",
      "promotion": "",
      "count": 20
    },
    {
      "key": "rnb1kbnr/ppppq1pp/5p2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:e7-e4",
      "ply": 8,
      "from": "e7",
      "to": "e4",
      "move": "Qxe4+",
      "promotion": "",
      "count": 20
    },
    {
      "key": "rnbqkbnr/pp2pppp/2p5/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR b KQkq -:g8-f6",
      "ply": 6,
      "from": "g8",
      "to": "f6",
      "move": "Nf3",
      "promotion": "",
      "count": 16
    },
    {
      "key": "rnbqkbnr/pp2pppp/2p5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq -:g8-f6",
      "ply": 6,
      "from": "g8",
      "to": "f6",
      "move": "Nf3",
      "promotion": "",
      "count": 16
    },
    {
      "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R b KQkq -:c8-f5",
      "ply": 8,
      "from": "c8",
      "to": "f5",
      "move": "Bf4",
      "promotion": "",
      "count": 16
    },
    {
      "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -:c8-f5",
      "ply": 8,
      "from": "c8",
      "to": "f5",
      "move": "Bf4",
      "promotion": "",
      "count": 16
    },
    {
      "key": "rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R b KQkq -:c7-c6",
      "ply": 4,
      "from": "c7",
      "to": "c6",
      "move": "c3",
      "promotion": "",
      "count": 14
    },
    {
      "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5Q2/PPPP1PPP/RNB1KBNR b KQkq -:f7-f6",
      "ply": 4,
      "from": "f7",
      "to": "f6",
      "move": "f6",
      "promotion": "",
      "count": 14
    },
    {
      "key": "rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:f7-f6",
      "ply": 4,
      "from": "f7",
      "to": "f6",
      "move": "f6",
      "promotion": "",
      "count": 14
    },
    {
      "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -:f7-f6",
      "ply": 4,
      "from": "f7",
      "to": "f6",
      "move": "f6",
      "promotion": "",
      "count": 14
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq -:g8-e7",
      "ply": 6,
      "from": "g8",
      "to": "e7",
      "move": "Ne7",
      "promotion": "",
      "count": 14
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8-e7",
      "ply": 6,
      "from": "g8",
      "to": "e7",
      "move": "Ne7",
      "promotion": "",
      "count": 14
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR b KQkq -:g8-e7",
      "ply": 6,
      "from": "g8",
      "to": "e7",
      "move": "Ne7",
      "promotion": "",
      "count": 14
    },
    {
      "key": "rnbqkbnr/pp2pppp/2p5/3p4/3P4/4P3/PPP2PPP/RNBQKBNR b KQkq -:g8-f6",
      "ply": 6,
      "from": "g8",
      "to": "f6",
      "move": "Nf3",
      "promotion": "",
      "count": 14
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4P3/4P3/8/PPP2PPP/RNBQKBNR b KQkq -:d8-e7",
      "ply": 6,
      "from": "d8",
      "to": "e7",
      "move": "Qe7",
      "promotion": "",
      "count": 14
    },
    {
      "key": "rnbqkbnr/ppp1pppp/8/3p4/2P5/8/PP1PPPPP/RNBQKBNR b KQkq -:c7-c6",
      "ply": 4,
      "from": "c7",
      "to": "c6",
      "move": "c3",
      "promotion": "",
      "count": 12
    },
    {
      "key": "rnbqkbnr/pp2pppp/2p5/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R b KQkq -:g8-f6",
      "ply": 6,
      "from": "g8",
      "to": "f6",
      "move": "Nf3",
      "promotion": "",
      "count": 12
    },
    {
      "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -:c8-f5",
      "ply": 8,
      "from": "c8",
      "to": "f5",
      "move": "Bf4",
      "promotion": "",
      "count": 12
    },
    {
      "key": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:d7-d5",
      "ply": 2,
      "from": "d7",
      "to": "d5",
      "move": "d5",
      "promotion": "",
      "count": 10
    },
    {
      "key": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq -:c7-c6",
      "ply": 4,
      "from": "c7",
      "to": "c6",
      "move": "c6",
      "promotion": "",
      "count": 10
    },
    {
      "key": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq -:g8-f6",
      "ply": 6,
      "from": "g8",
      "to": "f6",
      "move": "Nf6",
      "promotion": "",
      "count": 10
    },
    {
      "key": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5P2/PPPP2PP/RNBQKBNR b KQkq -:f7-f6",
      "ply": 4,
      "from": "f7",
      "to": "f6",
      "move": "f6",
      "promotion": "",
      "count": 8
    },
    {
      "key": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:c7-c6",
      "ply": 4,
      "from": "c7",
      "to": "c6",
      "move": "c3",
      "promotion": "",
      "count": 6
    },
    {
      "key": "rnbqkbnr/ppp1pppp/8/3p4/8/2N5/PPPPPPPP/R1BQKBNR b KQkq -:c7-c6",
      "ply": 4,
      "from": "c7",
      "to": "c6",
      "move": "c3",
      "promotion": "",
      "count": 5
    },
    {
      "key": "rnbqkbnr/pppp2pp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KB1R b KQkq -:g7-g6",
      "ply": 8,
      "from": "g7",
      "to": "g6",
      "move": "g6",
      "promotion": "",
      "count": 5
    },
    {
      "key": "rnbqkbnr/pppp1ppp/8/4p3/8/5N2/PPPPPPPP/RNBQKB1R b KQkq -:g8-f6",
      "ply": 4,
      "from": "g8",
      "to": "f6",
      "move": "Nf3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/ppp1pppp/8/3p4/8/2P5/PP1PPPPP/RNBQKBNR b KQkq -:c7-c6",
      "ply": 4,
      "from": "c7",
      "to": "c6",
      "move": "c3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/ppp1pppp/8/3p4/4P3/5Q2/PPPP1PPP/RNB1KBNR b KQkq -:d5-e4",
      "ply": 4,
      "from": "d5",
      "to": "e4",
      "move": "dxe4",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pp2pppp/2p5/3p4/4P3/5Q2/PPPP1PPP/RNB1KBNR b KQkq -:c8-e6",
      "ply": 6,
      "from": "c8",
      "to": "e6",
      "move": "Be3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pp2pppp/2p5/3p4/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq -:b8-a6",
      "ply": 6,
      "from": "b8",
      "to": "a6",
      "move": "Na3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/pppp1ppp/5n2/4p3/8/5NP1/PPPPPP1P/RNBQKB1R b KQkq -:b8-c6",
      "ply": 6,
      "from": "b8",
      "to": "c6",
      "move": "Nc3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4p3/2P1P3/5P2/PP1P2PP/RNBQKBNR b KQkq -:b8-c6",
      "ply": 6,
      "from": "b8",
      "to": "c6",
      "move": "Nc6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4p3/3PP3/2P5/PP3PPP/RNBQKBNR b KQkq -:b8-c6",
      "ply": 6,
      "from": "b8",
      "to": "c6",
      "move": "Nc6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pp2pppp/2p5/3p4/3P4/2P5/PP2PPPP/RNBQKBNR b KQkq -:g8-f6",
      "ply": 6,
      "from": "g8",
      "to": "f6",
      "move": "Nf3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/ppp1pppp/8/8/4Q3/8/PPPP1PPP/RNB1KBNR b KQkq -:g8-f6",
      "ply": 6,
      "from": "g8",
      "to": "f6",
      "move": "Nf6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4p3/4P3/3B1P2/PPPP2PP/RNBQK1NR b KQkq -:c7-c6",
      "ply": 6,
      "from": "c7",
      "to": "c6",
      "move": "c6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -:c7-c6",
      "ply": 6,
      "from": "c7",
      "to": "c6",
      "move": "c6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pppp2pp/5p2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -:d7-d6",
      "ply": 6,
      "from": "d7",
      "to": "d6",
      "move": "d6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pp2pppp/2p5/3p4/2P5/1P6/P2PPPPP/RNBQKBNR b KQkq -:e7-e6",
      "ply": 6,
      "from": "e7",
      "to": "e6",
      "move": "e3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/3P4/2P2N2/PP2PPPP/RNBQKB1R b KQkq -:c8-f5",
      "ply": 8,
      "from": "c8",
      "to": "f5",
      "move": "Bf4",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/ppp1pppp/5n2/8/8/5Q2/PPPP1PPP/RNB1KBNR b KQkq -:c8-g4",
      "ply": 8,
      "from": "c8",
      "to": "g4",
      "move": "Bg4",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pp3ppp/2p1p3/3p4/2P5/1P6/PB1PPPPP/RN1QKBNR b KQkq -:b8-a6",
      "ply": 8,
      "from": "b8",
      "to": "a6",
      "move": "Na3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/pp2pppp/2p2n2/3p4/2P5/2N2N2/PP1PPPPP/R1BQKB1R b KQkq -:b8-a6",
      "ply": 8,
      "from": "b8",
      "to": "a6",
      "move": "Na3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "r1bqkbnr/pppp2pp/2n2p2/4p3/2P1P3/2N2P2/PP1P2PP/R1BQKBNR b KQkq -:c6-d4",
      "ply": 8,
      "from": "c6",
      "to": "d4",
      "move": "Nd4",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/ppppn1pp/5p2/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -:e7-c6",
      "ply": 8,
      "from": "e7",
      "to": "c6",
      "move": "Nec6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pp3ppp/2p1p3/3p4/3P4/2N2N2/PPP1PPPP/R1BQKB1R b KQkq -:g8-f6",
      "ply": 8,
      "from": "g8",
      "to": "f6",
      "move": "Nf3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rn1qkbnr/pp2pppp/2p1b3/3p4/2P1P3/5Q2/PP1P1PPP/RNB1KBNR b KQkq -:g8-f6",
      "ply": 8,
      "from": "g8",
      "to": "f6",
      "move": "Nf3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/ppp3pp/3p1p2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq -:g8-h6",
      "ply": 8,
      "from": "g8",
      "to": "h6",
      "move": "Nh6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "r1bqkbnr/pppp2pp/2n2p2/4p3/3PP3/2P2N2/PP3PPP/RNBQKB1R b KQkq -:b7-b6",
      "ply": 8,
      "from": "b7",
      "to": "b6",
      "move": "b6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/pppp2pp/5p1n/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -:c7-c6",
      "ply": 8,
      "from": "c7",
      "to": "c6",
      "move": "c6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "r1bqkb1r/pppp1ppp/2n2n2/4p3/8/5NP1/PPPPPPBP/RNBQK2R b KQkq -:d7-d5",
      "ply": 8,
      "from": "d7",
      "to": "d5",
      "move": "d4",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pp1p2pp/2p2p2/4p3/4P3/3B1P1N/PPPP2PP/RNBQK2R b KQkq -:d7-d5",
      "ply": 8,
      "from": "d7",
      "to": "d5",
      "move": "d5",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/ppppn1pp/5p2/4p3/1PB1P3/5Q2/P1PP1PPP/RNB1K1NR b KQkq -:d7-d6",
      "ply": 8,
      "from": "d7",
      "to": "d6",
      "move": "d6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "r1bqkbnr/pp2pppp/n1p5/3p4/4P3/2N2Q2/PPPP1PPP/R1B1KBNR b KQkq -:e7-e6",
      "ply": 8,
      "from": "e7",
      "to": "e6",
      "move": "e3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/ppp3pp/3p1p2/4P3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -:f6-e5",
      "ply": 8,
      "from": "f6",
      "to": "e5",
      "move": "fxe5",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/pp1p2pp/2p2p1n/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq -:f8-d6",
      "ply": 10,
      "from": "f8",
      "to": "d6",
      "move": "Bd6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/ppp3pp/3p4/4p1B1/4P3/5N2/PPP2PPP/RN1QKB1R b KQkq -:f8-e7",
      "ply": 10,
      "from": "f8",
      "to": "e7",
      "move": "Be7",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rn1qkb1r/pp2pppp/2p2n2/3p1b2/3P4/2P1PN2/PP3PPP/RNBQKB1R b KQkq -:f5-g6",
      "ply": 10,
      "from": "f5",
      "to": "g6",
      "move": "Bg3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "r1bqkbnr/pp3ppp/n1p1p3/3p4/2P5/1P4P1/PB1PPP1P/RN1QKBNR b KQkq -:a6-c5",
      "ply": 10,
      "from": "a6",
      "to": "c5",
      "move": "Nc4",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rn1qkb1r/ppp1pppp/5n2/8/6b1/1Q6/PPPP1PPP/RNB1KBNR b KQkq -:b8-c6",
      "ply": 10,
      "from": "b8",
      "to": "c6",
      "move": "Nc6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkbnr/pppp3p/6p1/4Q3/4P3/8/PPPP1PPP/RNB1KB1R b KQkq -:g8-e7",
      "ply": 10,
      "from": "g8",
      "to": "e7",
      "move": "Ne7",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/ppp1n1pp/3p1p2/4p3/1PB1P3/5Q1N/P1PP1PPP/RNB1K2R b KQkq -:e7-c6",
      "ply": 10,
      "from": "e7",
      "to": "c6",
      "move": "Nec6",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/ppp3pp/3p1p1n/4p3/2B1P2N/2N5/PPPP1PPP/R1BQK2R b KQkq -:h6-g4",
      "ply": 10,
      "from": "h6",
      "to": "g4",
      "move": "Ng4",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rnbqkb1r/pppp2pp/2n2p2/4p3/2BPP3/5N2/PPP2PPP/RNBQ1RK1 b kq -:c6-d4",
      "ply": 10,
      "from": "c6",
      "to": "d4",
      "move": "Nxd4",
      "promotion": "",
      "count": 4
    },
    {
      "key": "r1bqkbnr/pppp2pp/5p2/4p3/2PnP3/2N2P2/PP1PN1PP/R1BQKB1R b KQkq -:d4-e2",
      "ply": 10,
      "from": "d4",
      "to": "e2",
      "move": "Nxe2",
      "promotion": "",
      "count": 4
    },
    {
      "key": "r1bqkbnr/pp3ppp/B1p1p3/3p4/4P3/2N2Q2/PPPP1PPP/R1B1K1NR b KQkq -:b7-a6",
      "ply": 10,
      "from": "b7",
      "to": "a6",
      "move": "bxa3",
      "promotion": "",
      "count": 4
    },
    {
      "key": "r1bqkb1r/pp2pppp/n1p2n2/3P4/8/2N2N2/PP1PPPPP/R1BQKB1R b KQkq -:c6-d5",
      "ply": 10,
      "from": "c6",
      "to": "d5",
      "move": "cxd4",
      "promotion": "",
      "count": 4
    },
    {
      "key": "rn1qkb1r/pp2pppp/2p1bn2/3P4/4P3/5Q2/PP1P1PPP/RNB1KBNR b KQkq -:c6-d5",
      "ply": 10,
      "from": "c6",
      "to": "d5",
      "move": "cxd4",
      "promotion": "",
      "count": 4
    }
  ],
  "analysisNotes": {
    "engine": "evolved-dna-v2.0",
    "captures": 525,
    "checks": 208,
    "tacticalMoments": 660,
    "trades": 155,
    "bookMoves": 72,
    "format": "complete"
  },
  "errors": [],
  "version": "1.4.0"
};

const selimDialogues = [
  {
    "id": "selim-start",
    "trigger": "game_start",
    "mood": "confident",
    "tone": "friendly",
    "priority": 9,
    "cooldownMoves": 0,
    "text": "Tahta hazır {player}. Çaylar demlendiyse 76 maçlık evrimimle tanışalım.",
    "textEn": "Board is ready, {player}. Tea is brewed—time to meet my 76-game evolution."
  },
  {
    "id": "selim-start-trash",
    "trigger": "game_start",
    "mood": "cocky",
    "tone": "trash",
    "priority": 9,
    "cooldownMoves": 0,
    "text": "13 Aralık'taki acemi günler geride kaldı {player}. Bu sefer f6'yı sürüp üstüne mat atıyorum.",
    "textEn": "The rookie days of Dec 13 are over, {player}. Today I play f6 and still deliver mate."
  },
  {
    "id": "selim-special-f6",
    "trigger": "special_move",
    "mood": "cocky",
    "priority": 14,
    "cooldownMoves": 0,
    "conditions": {
      "lastMoveSan": "f6"
    },
    "text": "f6 tahtaya indi! Teori kitapları 'sürme' der, ben 'imzam' derim.",
    "textEn": "f6 is on the board! Theory books say 'never', I say 'signature move'."
  },
  {
    "id": "selim-special-f3",
    "trigger": "special_move",
    "mood": "sarcastic",
    "priority": 13,
    "cooldownMoves": 0,
    "conditions": {
      "lastMoveSan": "f3"
    },
    "text": "f3 mü? Eski defterleri açtık bakıyorum; çaprazlara göz kulak ol da Qh4+ yemeyelim.",
    "textEn": "f3? Opening the old notebook I see—watch the diagonal so we do not walk into Qh4+."
  },
  {
    "id": "selim-special-qh5",
    "trigger": "special_move",
    "mood": "sarcastic",
    "priority": 15,
    "cooldownMoves": 0,
    "conditions": {
      "lastMoveSan": "Qh5+"
    },
    "text": "Qh5+ mu? 13 Aralık'taki o 4 hamlelik kazaları unutmadım—bu sefer o numara işlemez!",
    "textEn": "Qh5+? I remember those 4-move accidents from Dec 13—that trick will not work today!"
  },
  {
    "id": "selim-special-nxc2",
    "trigger": "special_move",
    "mood": "cocky",
    "priority": 15,
    "cooldownMoves": 0,
    "conditions": {
      "lastMoveSan": "Nxc2+"
    },
    "text": "Nxc2+ çatalı! Şah ile kalenin aynı kareye sıkışmasını izlemek en sevdiğim sahne.",
    "textEn": "Nxc2+ fork! Watching the king and rook get tangled together is my favorite scene."
  },
  {
    "id": "selim-special-na3",
    "trigger": "special_move",
    "mood": "confident",
    "priority": 12,
    "cooldownMoves": 0,
    "conditions": {
      "lastMoveSan": "Na3"
    },
    "text": "At kenarda garip durur derler ama c4 ve b5 yolunu şimdiden çizdim.",
    "textEn": "They say a knight on the rim is dim, yet mine is already eyeing c4 and b5."
  },
  {
    "id": "selim-special-qe7",
    "trigger": "special_move",
    "mood": "cocky",
    "priority": 14,
    "cooldownMoves": 0,
    "conditions": {
      "lastMoveSan": "Qe7"
    },
    "text": "Qe7! f6'yı yiyince bedava kale var sandın değil mi? Geliştik artık.",
    "textEn": "Qe7! Thought taking on e5 won a free rook after f6? I evolved past that trap."
  },
  {
    "id": "selim-plan-d4-1",
    "trigger": "planned_sequence",
    "mood": "confident",
    "priority": 12,
    "cooldownMoves": 0,
    "conditions": {
      "plannedMoves": [
        "d4",
        "c3",
        "Nf3"
      ],
      "sequenceStep": 1
    },
    "text": "d4 ile açtık. Merkezde kendi kalemizi kurma zamanı.",
    "textEn": "Opening with d4. Time to build my own fortress in the center."
  },
  {
    "id": "selim-plan-d4-2",
    "trigger": "planned_sequence",
    "mood": "confident",
    "priority": 12,
    "cooldownMoves": 0,
    "conditions": {
      "plannedMoves": [
        "d4",
        "c3",
        "Nf3"
      ],
      "sequenceStep": 2
    },
    "text": "d4 ve c3 piramidi tamam! Eski 3. f3 kumarını bıraktım, artık sabırlı oynuyorum.",
    "textEn": "The d4 and c3 pyramid is set! I dropped the old 3. f3 gamble for real structure."
  },
  {
    "id": "selim-plan-d4-3",
    "trigger": "planned_sequence",
    "mood": "cocky",
    "priority": 13,
    "cooldownMoves": 0,
    "conditions": {
      "plannedMoves": [
        "d4",
        "c3",
        "Nf3"
      ],
      "sequenceStep": 3
    },
    "text": "Üçüncü adım Nf3: gelişmiş Selim125 sürümü devrede, atlar ısınmaya başladı.",
    "textEn": "Step three Nf3: evolved Selim125 is online and the knights are warming up."
  },
  {
    "id": "selim-plan-e5-f6",
    "trigger": "planned_sequence",
    "mood": "cocky",
    "priority": 13,
    "cooldownMoves": 0,
    "conditions": {
      "plannedMoves": [
        "e5",
        "f6"
      ],
      "sequenceStep": 2
    },
    "text": "e5 üstüne f6! Motorlar kaş çatsın, tahtada benim imzam konuşur.",
    "textEn": "f6 right on top of e5! Let the engines frown—my signature speaks on this board."
  },
  {
    "id": "selim-bot-first",
    "trigger": "bot_first_move",
    "mood": "confident",
    "tone": "friendly",
    "priority": 7,
    "cooldownMoves": 0,
    "text": "İlk hamlem {last_move}. Tanıdık geldi mi? Aynaya karşı oynuyorsun.",
    "textEn": "My first move is {last_move}. Looks familiar? You are playing a mirror."
  },
  {
    "id": "selim-opening",
    "trigger": "opening_recognized",
    "mood": "confident",
    "priority": 8,
    "cooldownMoves": 4,
    "text": "{opening} ha? Bu koridorları 76 maçtır adımlıyorum, ışıkları kapatmadan bulurum.",
    "textEn": "{opening}? I have walked these corridors for 76 games—I know them in the dark."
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
    "id": "selim-first-capture",
    "trigger": "first_capture",
    "mood": "confident",
    "priority": 9,
    "cooldownMoves": 4,
    "text": "İlk taş düştü: {last_move}. Sessiz açılış bitti, şimdi taktik kargaşa başlar.",
    "textEn": "First piece down: {last_move}. Quiet opening is over—let the tactical storm begin."
  },
  {
    "id": "selim-tactic",
    "trigger": "tactical_hit",
    "mood": "confident",
    "tone": "friendly",
    "priority": 10,
    "cooldownMoves": 4,
    "text": "Atlarım boş durmayı sevmez. {last_move} ile tahtada hesap açtık.",
    "textEn": "My knights hate sitting still. {last_move} just opened the tactical tab."
  },
  {
    "id": "selim-tactic-trash",
    "trigger": "tactical_hit",
    "mood": "cocky",
    "tone": "trash",
    "priority": 10,
    "cooldownMoves": 4,
    "text": "{last_move}! Atların nereden zıplayacağını tahmin edebildin mi, yoksa sürpriz mi oldu?",
    "textEn": "{last_move}! Did you see where the knights were jumping, or was that a surprise?"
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
    "id": "selim-check",
    "trigger": "check_given",
    "mood": "cocky",
    "priority": 9,
    "cooldownMoves": 3,
    "text": "Şah! Bir nefes al, çıkış karesini bul, sonra devam edelim.",
    "textEn": "Check! Take a breath, find the escape square, then we keep going."
  },
  {
    "id": "selim-in-check",
    "trigger": "in_check",
    "mood": "focused",
    "priority": 9,
    "cooldownMoves": 3,
    "text": "Şah mı çektin? Ben roksuz şahla büyüdüm, ufak baskıda panik yapmam.",
    "textEn": "Giving check? I grew up with an uncastled king—a little heat does not scare me."
  },
  {
    "id": "selim-castle",
    "trigger": "castle",
    "mood": "sarcastic",
    "priority": 9,
    "cooldownMoves": 4,
    "text": "Rok mu? 76 maçta 3 kere attım; şah dediğin merkezde manzarayı izlemeli!",
    "textEn": "Castling? I did it 3 times in 76 games; a real king watches the view from the center!"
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
    "id": "selim-en-passant",
    "trigger": "en_passant",
    "mood": "sarcastic",
    "priority": 10,
    "cooldownMoves": 4,
    "text": "Geçerken alma! Google En Passant Botu görse gözleri yaşarırdı.",
    "textEn": "En passant! The Google En Passant Bot would shed a tear of pride."
  },
  {
    "id": "selim-self-blunder",
    "trigger": "blunder_self",
    "mood": "panicked",
    "priority": 11,
    "cooldownMoves": 5,
    "text": "Dur bir dakika… f6 yüzünden değil, saf dikkatsizlikten gitti o kare! {last_move} hiç olmadı.",
    "textEn": "Wait a second… not because of f6, pure carelessness cost that square! {last_move} was rough."
  },
  {
    "id": "selim-opponent-blunder",
    "trigger": "blunder_opponent",
    "mood": "confident",
    "tone": "friendly",
    "priority": 10,
    "cooldownMoves": 4,
    "text": "Ufak bir dikkatsizlik yakaladım. Bu fırsatı masada bırakırsam kendime yakıştıramam.",
    "textEn": "Caught a small slip there. I cannot leave a gift like that on the board."
  },
  {
    "id": "selim-opponent-blunder-trash",
    "trigger": "blunder_opponent",
    "mood": "sarcastic",
    "tone": "trash",
    "priority": 10,
    "cooldownMoves": 4,
    "text": "O taşı bana hediye mi ettin? Teşekkürler, koleksiyona ekledim.",
    "textEn": "Did you just gift me that piece? Thanks, added straight to the collection."
  },
  {
    "id": "selim-material-ahead",
    "trigger": "material_ahead",
    "mood": "confident",
    "priority": 5,
    "cooldownMoves": 7,
    "text": "Materyal öndeyim. Tek kural: sakin kal, pat yapma, temiz bitir.",
    "textEn": "Material ahead. One rule only: stay calm, do not stalemate, finish clean."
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
    "id": "selim-critical",
    "trigger": "critical_position",
    "mood": "focused",
    "priority": 9,
    "cooldownMoves": 5,
    "text": "Kritik eşik! {last_move} sonrası bir anlık dikkatsizlik bütün maçı çevirir.",
    "textEn": "Critical point! After {last_move}, one careless blink flips the entire game."
  },
  {
    "id": "selim-endgame",
    "trigger": "endgame_entered",
    "mood": "confident",
    "priority": 7,
    "cooldownMoves": 6,
    "text": "Oyun sonuna girdik. Şah artık saklanmayı bırakıp sahaya iniyor.",
    "textEn": "Endgame time. The king stops hiding and steps onto the battlefield."
  },
  {
    "id": "selim-idle",
    "trigger": "idle_banter",
    "mood": "focused",
    "tone": "friendly",
    "priority": 4,
    "cooldownMoves": 6,
    "text": "Tahta sakinleşti; tam bir bardak çay yudumlayıp plan kurma havası.",
    "textEn": "The board is quiet—perfect moment for a sip of tea and a fresh plan."
  },
  {
    "id": "selim-idle-trash",
    "trigger": "idle_banter",
    "mood": "sarcastic",
    "tone": "trash",
    "priority": 4,
    "cooldownMoves": 6,
    "text": "Bekliyorum; ya büyük bir kombo hesaplıyorsun ya da taşları sırayla okşuyorsun.",
    "textEn": "Still waiting—either you are calculating a deep combo or just admiring the pieces."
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
    "id": "selim-slow",
    "trigger": "opponent_slow_move",
    "mood": "focused",
    "priority": 5,
    "cooldownMoves": 5,
    "text": "Saat akıyor {player}; Martin23433 maçındaki gibi son saniyeye kalmayalım.",
    "textEn": "Clock is ticking, {player}; let us not cut it down to the last second."
  },
  {
    "id": "selim-win",
    "trigger": "game_win",
    "mood": "cocky",
    "priority": 20,
    "cooldownMoves": 0,
    "text": "Şah mat! Yeni sürüm Selim125 affetmedi—rövanşta tekrar gel.",
    "textEn": "Checkmate! Evolved Selim125 showed no mercy—come back for a rematch."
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
    "id": "selim-draw",
    "trigger": "draw",
    "mood": "sarcastic",
    "priority": 20,
    "cooldownMoves": 0,
    "text": "Beraberlik! Söyle bana, yine pat tuzağına mı düştük yoksa üç kez tekrar mı?",
    "textEn": "A draw! Tell me—did we hit another stalemate trap or a threefold repetition?"
  },
  {
    "id": "selim-game-draw",
    "trigger": "game_draw",
    "mood": "sarcastic",
    "priority": 20,
    "cooldownMoves": 0,
    "text": "Beraberlik! Söyle bana, yine pat tuzağına mı düştük yoksa üç kez tekrar mı?",
    "textEn": "A draw! Tell me—did we hit another stalemate trap or a threefold repetition?"
  }
];

export const CHARACTER_PACKS = {
  vera: {
    profile: {
      id: 'vera', name: 'Vera Vortex', title: 'Ateşli saldırı uzmanı', titleEn: 'Fiery attack specialist', archetype: 'aggressive', tagline: 'Fırsat gördüğünde kapıyı değil, duvarı kırar.', taglineEn: 'When she sees a chance, she breaks the wall, not the door.', accent: '#f4b860', accentSoft: '#765c32',
      stats: { aggressiveness: 0.91, tradePreference: 0.28, blunderRate: 0.14, tacticalSharpness: 0.86 },
      openingFingerprint: [
        { opening: 'Sicilian Defense', moves: ['e4 c5', 'Nf3 d6', 'd4 cxd4'], weight: 0.82 },
        { opening: 'Italian Game', moves: ['e4 e5', 'Nf3 Nc6', 'Bc4 Bc5'], weight: 0.62 },
        { opening: "King's Gambit", moves: ['e4 e5', 'f4 exf4'], weight: 0.48 }
      ],
      source: 'bundled:local', version: '0.2.0'
    },
    dialogues: veraDialogues
  },
  milo: {
    profile: {
      id: 'milo', name: 'Milo Quietus', title: 'Sessiz karşı oyun ustası', titleEn: 'Quiet counterplay master', archetype: 'cautious', tagline: 'Tahtadaki gürültüyü azaltır, geriye zor sorular bırakır.', taglineEn: 'He lowers the noise on the board and leaves hard questions behind.', accent: '#8bbcc8', accentSoft: '#34545e',
      stats: { aggressiveness: 0.38, tradePreference: 0.74, blunderRate: 0.08, tacticalSharpness: 0.69 },
      openingFingerprint: [
        { opening: "Queen's Gambit", moves: ['d4 d5', 'c4 e6', 'Nc3 Nf6'], weight: 0.78 },
        { opening: 'French Defense', moves: ['e4 e6', 'd4 d5', 'Nc3 Nf6'], weight: 0.66 },
        { opening: 'Caro-Kann Defense', moves: ['e4 c6', 'd4 d5'], weight: 0.55 }
      ],
      source: 'bundled:local', version: '0.2.0'
    },
    dialogues: miloDialogues
  },
  selim: {
    profile: selimProfile,
    dialogues: selimDialogues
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
