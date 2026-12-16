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
  return structuredClone(CHARACTER_PACKS[id] || CHARACTER_PACKS.vera);
}

export function listDefaultCharacters() {
  return Object.values(CHARACTER_PACKS).map(({ profile }) => structuredClone(profile));
}
