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
  { id: 'milo-opening', trigger: 'opening_recognized', mood: 'sarcastic', priority: 7, cooldownMoves: 5, conditions: { opening: ['Queen\'s Gambit', 'French Defense'] }, text: '{opening}. Klasik tercih. En azından sürpriz yapmadığını biliyorum.', textEn: '{opening}. A classic choice. At least I know you have no surprise.' },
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

const selimProfile = {"id":"selim","name":"Selim125","accent":"#7aa6c2","accentSoft":"#3a5a70","archetype":"balanced","stats":{"aggressiveness":0.55,"tradePreference":0.35,"blunderRate":0.03,"tacticalSharpness":0.65},"title":"Yerel oyuncu stili","titleEn":"Local player style","tagline":"Kendi oyunlarından çıkarılan DNA.","taglineEn":"DNA extracted from own games.","source":"bundled:local","analyzedGames":3,"analyzedPlies":84,"importedAt":"2026-12-16T15:45:16.881Z","player":{"name":"Selim125","mode":"input","missingName":"","whiteGames":1,"blackGames":2,"matchedGames":3,"skippedGames":0,"rotation":"alternating","key":"selim125"},"openingFingerprint":[{"opening":"Unclassified opening","count":3,"weight":1,"moves":["d4 d5","c3 c6","f3 f6","e4 e5","Bd3 Be6"],"playerSide":"w"}],"moveFingerprint":[{"key":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -:e7-e5","ply":2,"from":"e7","to":"e5","move":"e5","promotion":"","count":2},{"key":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq -:d7-d5","ply":2,"from":"d7","to":"d5","move":"d4","promotion":"","count":1},{"key":"rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -:c7-c6","ply":4,"from":"c7","to":"c6","move":"c3","promotion":"","count":1},{"key":"rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq -:c7-c6","ply":4,"from":"c7","to":"c6","move":"c6","promotion":"","count":1},{"key":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:f7-f6","ply":4,"from":"f7","to":"f6","move":"f6","promotion":"","count":1},{"key":"rnbqkbnr/pp2pppp/2p5/3p4/3P4/2P5/PP2PPPP/RNBQKBNR b KQkq -:f7-f6","ply":6,"from":"f7","to":"f6","move":"f3","promotion":"","count":1},{"key":"rnbqkbnr/pp1p1ppp/2p5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8-e7","ply":6,"from":"g8","to":"e7","move":"Ne7","promotion":"","count":1},{"key":"rnbqkbnr/pppp2pp/5p2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -:c7-c6","ply":6,"from":"c7","to":"c6","move":"c6","promotion":"","count":1},{"key":"rnbqkbnr/pp2p1pp/2p2p2/3p4/3P4/2P2P2/PP2P1PP/RNBQKBNR b KQkq -:e7-e5","ply":8,"from":"e7","to":"e5","move":"e4","promotion":"","count":1},{"key":"rnbqkb1r/pp1pnppp/2p5/4N3/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:f7-f6","ply":8,"from":"f7","to":"f6","move":"f6","promotion":"","count":1},{"key":"rnbqkbnr/pp1p2pp/2p2p2/4P3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -:f6-e5","ply":8,"from":"f6","to":"e5","move":"fxe5","promotion":"","count":1},{"key":"rnbqkbnr/pp4pp/2p2p2/3pp3/3PP3/2P2P2/PP4PP/RNBQKBNR b KQkq -:f8-d6","ply":10,"from":"f8","to":"d6","move":"Bd3","promotion":"","count":1},{"key":"rnbqkb1r/pp1pn1pp/2p2p2/4N3/2B1P3/5Q2/PPPP1PPP/RNB1K2R b KQkq -:d7-d5","ply":10,"from":"d7","to":"d5","move":"d5","promotion":"","count":1},{"key":"rnbqkbnr/pp1p2pp/2p5/4N3/4P3/8/PPP2PPP/RNBQKB1R b KQkq -:d7-d6","ply":10,"from":"d7","to":"d6","move":"d6","promotion":"","count":1},{"key":"rnbqk1nr/pp4pp/2pb1p2/3pp3/3PP3/2P1BP2/PP4PP/RN1QKBNR b KQkq -:c8-e6","ply":12,"from":"c8","to":"e6","move":"Be3","promotion":"","count":1},{"key":"rnbqkb1r/pp2n1pp/2p2p2/3PN3/2B5/5Q2/PPPP1PPP/RNB1K2R b KQkq -:c6-d5","ply":12,"from":"c6","to":"d5","move":"cxd5","promotion":"","count":1},{"key":"rnbqkbnr/pp4pp/2pp4/8/2N1P3/8/PPP2PPP/RNBQKB1R b KQkq -:d6-d5","ply":12,"from":"d6","to":"d5","move":"d5","promotion":"","count":1},{"key":"rn1qk1nr/pp4pp/2pbbp2/3pp3/3PP3/2PBBP2/PP4PP/RN1QK1NR b KQkq -:g8-e7","ply":14,"from":"g8","to":"e7","move":"Ne2","promotion":"","count":1},{"key":"rnbqkb1r/pp2n1pp/5p2/3pN3/8/1B3Q2/PPPP1PPP/RNB1K2R b KQkq -:f6-e5","ply":14,"from":"f6","to":"e5","move":"fxe5","promotion":"","count":1},{"key":"rnbqkbnr/pp4pp/2p5/3pN3/4P3/8/PPP2PPP/RNBQKB1R b KQkq -:f8-b4","ply":14,"from":"f8","to":"b4","move":"Bb4+","promotion":"","count":1},{"key":"rn1qk2r/pp2n1pp/2pbbp2/3pp3/3PP3/2PBBP2/PP1N2PP/R2QK1NR b KQkq -:b8-d7","ply":16,"from":"b8","to":"d7","move":"Nd2","promotion":"","count":1},{"key":"rnbqkb1r/pp2n1pp/8/3pp3/8/1BN2Q2/PPPP1PPP/R1B1K2R b KQkq -:e5-e4","ply":16,"from":"e5","to":"e4","move":"e4","promotion":"","count":1},{"key":"rnbqk1nr/pp4pp/2p5/3pN3/1b2P3/2P5/PP3PPP/RNBQKB1R b KQkq -:b4-d6","ply":16,"from":"b4","to":"d6","move":"Bd6","promotion":"","count":1},{"key":"r2qk2r/pp1nn1pp/2pbbp2/3pp3/3PP3/2PBBP2/PP1NN1PP/R2QK2R b KQkq -:d5-e4","ply":18,"from":"d5","to":"e4","move":"dxe5","promotion":"","count":1},{"key":"rnbqkb1r/pp2n1pp/8/3p4/4pQ2/1BN5/PPPP1PPP/R1B1K2R b KQkq -:b8-a6","ply":18,"from":"b8","to":"a6","move":"Na6","promotion":"","count":1},{"key":"rnbqk1nr/pp4pp/2pb4/3pN2Q/4P3/2P5/PP3PPP/RNB1KB1R b KQkq -:g7-g6","ply":18,"from":"g7","to":"g6","move":"g6","promotion":"","count":1},{"key":"r2qk2r/pp1nn1pp/2pbbp2/4p3/3PP3/2PBB3/PP1NN1PP/R2QK2R b KQkq -:e5-d4","ply":20,"from":"e5","to":"d4","move":"exd5","promotion":"","count":1},{"key":"r1bqkb1r/pp2n1pp/n7/3N4/4pQ2/1B6/PPPP1PPP/R1B1K2R b KQkq -:e7-d5","ply":20,"from":"e7","to":"d5","move":"Nxd5","promotion":"","count":1},{"key":"rnbqk1nr/pp3N1p/2pb2p1/3p3Q/4P3/2P5/PP3PPP/RNB1KB1R b KQkq -:e8-f7","ply":20,"from":"e8","to":"f7","move":"Kxf7","promotion":"","count":1},{"key":"r2qk2r/pp1nn1pp/2pbbp2/8/3BP3/2PB4/PP1NN1PP/R2QK2R b KQkq -:e7-f5","ply":22,"from":"e7","to":"f5","move":"Nf4","promotion":"","count":1},{"key":"r1bqkb1r/pp4pp/n7/3B4/4pQ2/8/PPPP1PPP/R1B1K2R b KQkq -:d8-d5","ply":22,"from":"d8","to":"d5","move":"Qxd5","promotion":"","count":1},{"key":"rnbq2nr/pp3k1p/2pb2p1/3p4/4P3/2P2Q2/PP3PPP/RNB1KB1R b KQ -:f7-g7","ply":22,"from":"f7","to":"g7","move":"Kg7","promotion":"","count":1},{"key":"r2qk2r/pp1n2pp/2pbbp2/5P2/3B4/2PB4/PP1NN1PP/R2QK2R b KQkq -:e6-f5","ply":24,"from":"e6","to":"f5","move":"Bxf4","promotion":"","count":1},{"key":"r1b1kb1r/pp4pp/n7/3q4/4pQ2/8/PPPP1PPP/R1B2RK1 b kq -:b7-b6","ply":24,"from":"b7","to":"b6","move":"b6","promotion":"","count":1},{"key":"rnbq2nr/pp4kp/2pb2p1/3P4/8/2P2Q2/PP3PPP/RNB1KB1R b KQ -:d8-e8","ply":24,"from":"d8","to":"e8","move":"Qe8+","promotion":"","count":1}],"analysisNotes":{"engine":"local-heuristic-v0.1","captures":20,"checks":3,"tacticalMoments":23,"trades":6,"bookMoves":35,"format":"complete"},"errors":[],"version":"0.2.0"};

const selimDialogues = [
  { id: 'selim-start', trigger: 'game_start', mood: 'focused', priority: 8, cooldownMoves: 0, text: 'Merhaba {player}. Bugün senin tarzınla oynayacağız.', textEn: 'Hello {player}. Today we play in your style.' },
  { id: 'selim-opening', trigger: 'opening_recognized', mood: 'focused', priority: 7, cooldownMoves: 4, text: '{opening}. Bu yolu ben de biliyorum; çünkü senin yolun.', textEn: '{opening}. I know this road too; it is yours.' },
  { id: 'selim-prep', trigger: 'playing_own_prep', mood: 'focused', priority: 6, cooldownMoves: 3, text: '{move_number}. hamle: notlarım burada. {last_move} yerli yerinde.', textEn: 'Move {move_number}: my notes are here. {last_move} fits.' },
  { id: 'selim-bot-first', trigger: 'bot_first_move', mood: 'focused', priority: 6, cooldownMoves: 0, text: 'İlk hamlem: {last_move}. Tanıdık mı geldi?', textEn: 'My first move: {last_move}. Does it look familiar?' },
  { id: 'selim-first-capture', trigger: 'first_capture', mood: 'focused', priority: 9, cooldownMoves: 4, text: 'İlk taş alındı. {last_move} ile denge değişti.', textEn: 'First capture. After {last_move}, the balance changed.' },
  { id: 'selim-tactic', trigger: 'tactical_hit', mood: 'confident', priority: 10, cooldownMoves: 4, text: 'Sade hamleler bazen en keskin olanlardır. {last_move}.', textEn: 'Simple moves are sometimes the sharpest. {last_move}.' },
  { id: 'selim-queen-captured', trigger: 'queen_captured', mood: 'focused', priority: 12, cooldownMoves: 0, text: 'Vezir alındı. Tahta sakinleşti.', textEn: 'The queen is captured. The board calmed down.' },
  { id: 'selim-check', trigger: 'check_given', mood: 'confident', priority: 9, cooldownMoves: 3, text: 'Şah çekildi. Şimdi refleksler konuşacak.', textEn: 'Check. Now reflexes speak.' },
  { id: 'selim-in-check', trigger: 'in_check', mood: 'focused', priority: 9, cooldownMoves: 3, text: 'Şah altında bile panik yok. Önce çıkış karesini bul.', textEn: 'No panic even in check. Find the escape square first.' },
  { id: 'selim-castle', trigger: 'castle', mood: 'focused', priority: 8, cooldownMoves: 4, text: 'Rok. Kral güvende, planlar daha az gürültülü.', textEn: 'Castling. The king is safe; the plans get quieter.' },
  { id: 'selim-promotion', trigger: 'promotion', mood: 'confident', priority: 12, cooldownMoves: 0, text: 'Terfi. Sabırlı bir piyon sözünü söyledi.', textEn: 'Promotion. A patient pawn had its say.' },
  { id: 'selim-en-passant', trigger: 'en_passant', mood: 'focused', priority: 10, cooldownMoves: 4, text: 'Geçerken almak. İnce hamle.', textEn: 'En passant. A fine move.' },
  { id: 'selim-self-blunder', trigger: 'blunder_self', mood: 'tilted', priority: 11, cooldownMoves: 6, text: 'İlginç. Planım az önce kendi ayağına bastı.', textEn: 'Interesting. My plan just stepped on its own foot.' },
  { id: 'selim-opponent-blunder', trigger: 'blunder_opponent', mood: 'confident', priority: 10, cooldownMoves: 5, text: 'Küçük bir hata. Doğru taşı doğru yere koyacağım.', textEn: 'A small mistake. I will put the right piece on the right square.' },
  { id: 'selim-material-ahead', trigger: 'material_ahead', mood: 'confident', priority: 4, cooldownMoves: 7, text: 'Materyal önde. Yine de tahtayı sadeleştirmeden rahatlamam.', textEn: 'Material ahead. Still, I will not relax until the board is simple.' },
  { id: 'selim-material-behind', trigger: 'material_behind', mood: 'focused', priority: 4, cooldownMoves: 7, text: 'Materyal geride. Karşılığında zaman ve alan varsa pozisyon hâlâ konuşuyor.', textEn: 'Material behind. With time and space in return, the position still speaks.' },
  { id: 'selim-critical', trigger: 'critical_position', mood: 'focused', priority: 9, cooldownMoves: 5, text: 'Kritik an. {last_move} sonrası sakin kalan doğru hamleyi bulur.', textEn: 'A critical moment. After {last_move}, the calm player finds the right move.' },
  { id: 'selim-endgame', trigger: 'endgame_entered', mood: 'confident', priority: 7, cooldownMoves: 6, text: 'Şimdi gürültü azaldı. Küçük avantajlar burada daha yüksek sesle konuşur.', textEn: 'Now the noise is gone. Small advantages speak louder here.' },
  { id: 'selim-idle', trigger: 'idle_banter', mood: 'focused', priority: 4, cooldownMoves: 6, text: 'Beklemek de bir hamledir; taşlar konuşmadan anlaşır.', textEn: 'Waiting is also a move; pieces agree without speaking.' },
  { id: 'selim-fast', trigger: 'opponent_fast_move', mood: 'focused', priority: 5, cooldownMoves: 5, text: 'Bu kadar hızlı mı? Umarım hamlen de düşüncen kadar hazırdır.', textEn: 'That fast? I hope your move is as ready as your thought.' },
  { id: 'selim-slow', trigger: 'opponent_slow_move', mood: 'focused', priority: 5, cooldownMoves: 5, text: 'Düşünmek iyidir. Beklerken pozisyonun sırrını okuyorum.', textEn: 'Thinking is good. While I wait, I read the secret the position hides.' },
  { id: 'selim-win', trigger: 'game_win', mood: 'focused', priority: 20, cooldownMoves: 0, text: 'Sessizce bitti. Bazen en iyi savunma, rakibe başka soru bırakmamaktır.', textEn: 'It ended quietly. Sometimes the best defense is leaving the opponent no other question.' },
  { id: 'selim-loss', trigger: 'game_loss', mood: 'focused', priority: 20, cooldownMoves: 0, text: 'Bugün tahtanın sesi senden yana çıktı. Not aldım; aynı hatayı iki kez yapmam.', textEn: 'Today the board spoke for you. I took notes; I will not make the same mistake twice.' },
  { id: 'selim-draw', trigger: 'draw', mood: 'focused', priority: 20, cooldownMoves: 0, text: 'Beraberlik. İkimiz de yeterince şey gördük; kabul edilebilir bir son.', textEn: 'A draw. We both saw enough; it is an acceptable end.' },
  { id: 'selim-game-draw', trigger: 'game_draw', mood: 'focused', priority: 20, cooldownMoves: 0, text: 'Beraberlik. İkimiz de yeterince şey gördük; kabul edilebilir bir son.', textEn: 'A draw. We both saw enough; it is an acceptable end.' }
];

export const CHARACTER_PACKS = {
  vera: {
    profile: {
      id: 'vera', name: 'Vera Vortex', title: 'Ateşli saldırı uzmanı', titleEn: 'Fiery attack specialist', archetype: 'aggressive', tagline: 'Fırsat gördüğünde kapıyı değil, duvarı kırar.', taglineEn: 'When she sees a chance, she breaks the wall, not the door.', accent: '#f4b860', accentSoft: '#765c32',
      stats: { aggressiveness: 0.91, tradePreference: 0.28, blunderRate: 0.14, tacticalSharpness: 0.86 },
      openingFingerprint: [
        { opening: 'Sicilian Defense', moves: ['e4 c5', 'Nf3 d6', 'd4 cxd4'], weight: 0.82 },
        { opening: 'Italian Game', moves: ['e4 e5', 'Nf3 Nc6', 'Bc4 Bc5'], weight: 0.62 },
        { opening: 'King\'s Gambit', moves: ['e4 e5', 'f4 exf4'], weight: 0.48 }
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
        { opening: 'Queen\'s Gambit', moves: ['d4 d5', 'c4 e6', 'Nc3 Nf6'], weight: 0.78 },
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
