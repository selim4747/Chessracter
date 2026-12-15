export const DEFAULT_REPO_BASE = 'https://raw.githubusercontent.com/chessracter/characters/main/characters';

const veraDialogues = [
  { id: 'vera-start', trigger: 'game_start', mood: 'confident', priority: 8, cooldownMoves: 0, text: 'Tahta hazır, {player}. İlk sözü açılış repertuvarım söyleyecek.' },
  { id: 'vera-opening', trigger: 'opening_recognized', mood: 'cocky', priority: 7, cooldownMoves: 4, conditions: { opening: ['Sicilian Defense', 'Italian Game'] }, text: '{opening} mi? Güzel. Bu yolu senden önce de ezberledim.' },
  { id: 'vera-prep', trigger: 'playing_own_prep', mood: 'focused', priority: 6, cooldownMoves: 3, text: '{move_number}. hamle: hazırlık ağacım hâlâ canlı. {last_move} tam da notlarımdaki gibi.' },
  { id: 'vera-check', trigger: 'check_given', mood: 'cocky', priority: 9, cooldownMoves: 3, text: 'Şah çekildi. Şimdi pozisyonun değil, reflekslerin konuşacak.' },
  { id: 'vera-tactic', trigger: 'tactical_hit', mood: 'confident', priority: 10, cooldownMoves: 4, text: 'Gördün mü? Bu taş orada boşuna durmuyordu. {last_move}.' },
  { id: 'vera-self-blunder', trigger: 'blunder_self', mood: 'panicked', priority: 11, cooldownMoves: 5, text: 'Bir anlık körlük. Tamam, tamam… {last_move} planın parçası değildi.' },
  { id: 'vera-opponent-blunder', trigger: 'blunder_opponent', mood: 'sarcastic', priority: 10, cooldownMoves: 4, text: 'Rakibin kapıyı araladı. Ben de nazikçe değil, doğrudan içeri girerim.' },
  { id: 'vera-fast', trigger: 'opponent_fast_move', mood: 'sarcastic', priority: 5, cooldownMoves: 5, text: 'Bu kadar hızlı mı? Umarım hamlen de düşüncen kadar hazırdır.' },
  { id: 'vera-endgame', trigger: 'endgame_entered', mood: 'focused', priority: 7, cooldownMoves: 6, text: 'Tahta sadeleşti. Saldırı bitmedi; sadece daha az taşla daha çok şey söyleyecek.' },
  { id: 'vera-win', trigger: 'game_win', mood: 'cocky', priority: 20, cooldownMoves: 0, text: 'Son perde. Bu oyunda ateşi kim taşıdı, artık ikimiz de biliyoruz.' },
  { id: 'vera-loss', trigger: 'game_loss', mood: 'tilted', priority: 20, cooldownMoves: 0, text: 'Bu sonuç hoşuma gitmedi. Rövanşta açılış ağacını daha erken yakacağım.' },
  { id: 'vera-material', trigger: 'material_ahead', mood: 'confident', priority: 4, cooldownMoves: 7, text: 'Materyal önde. Ama ben güvenli üstünlüğü değil, güzel olanı seviyorum.' }
];

const miloDialogues = [
  { id: 'milo-start', trigger: 'game_start', mood: 'focused', priority: 8, cooldownMoves: 0, text: 'Merhaba {player}. Acele etmeyelim; iyi hamlelerin çoğu sessiz gelir.' },
  { id: 'milo-opening', trigger: 'opening_recognized', mood: 'sarcastic', priority: 7, cooldownMoves: 5, conditions: { opening: ['Queen\'s Gambit', 'French Defense'] }, text: '{opening}. Klasik tercih. En azından sürpriz yapmadığını biliyorum.' },
  { id: 'milo-prep', trigger: 'playing_own_prep', mood: 'focused', priority: 6, cooldownMoves: 4, text: 'Notlarım burada bitmiyor; sadece sesleri azalıyor. {last_move} yerli yerinde.' },
  { id: 'milo-check', trigger: 'in_check', mood: 'focused', priority: 9, cooldownMoves: 3, text: 'Şah altında bile panik yok. Önce çıkış karesini, sonra hikâyeyi bul.' },
  { id: 'milo-tactic', trigger: 'tactical_hit', mood: 'confident', priority: 10, cooldownMoves: 4, text: 'Sade görünen hamleler bazen en keskin olanlardır. {last_move} bunu kanıtladı.' },
  { id: 'milo-self-blunder', trigger: 'blunder_self', mood: 'tilted', priority: 11, cooldownMoves: 6, text: 'İlginç. Benim sakin planım az önce kendi ayağına bastı.' },
  { id: 'milo-opponent-blunder', trigger: 'blunder_opponent', mood: 'sarcastic', priority: 10, cooldownMoves: 5, text: 'Küçük bir hata. Büyütmeye gerek yok; sadece doğru taşı doğru yere koyacağım.' },
  { id: 'milo-slow', trigger: 'opponent_slow_move', mood: 'focused', priority: 5, cooldownMoves: 5, text: 'Düşünmek iyidir. Beklerken ben de pozisyonun hangi sırrını sakladığını okuyorum.' },
  { id: 'milo-endgame', trigger: 'endgame_entered', mood: 'confident', priority: 7, cooldownMoves: 6, text: 'Şimdi gürültü azaldı. Küçük avantajlar burada daha yüksek sesle konuşur.' },
  { id: 'milo-win', trigger: 'game_win', mood: 'focused', priority: 20, cooldownMoves: 0, text: 'Sessizce bitti. Bazen en iyi savunma, rakibe başka soru bırakmamaktır.' },
  { id: 'milo-loss', trigger: 'game_loss', mood: 'sarcastic', priority: 20, cooldownMoves: 0, text: 'Bugün tahtanın sesi senden yana çıktı. Not aldım; aynı hatayı iki kez yapmam.' },
  { id: 'milo-material', trigger: 'material_behind', mood: 'focused', priority: 4, cooldownMoves: 7, text: 'Materyal geride olabilir. Karşılığında zaman ve alan varsa pozisyon hâlâ konuşuyor.' }
];

export const CHARACTER_PACKS = {
  vera: {
    profile: {
      id: 'vera', name: 'Vera Vortex', title: 'Ateşli saldırı uzmanı', archetype: 'aggressive', tagline: 'Fırsat gördüğünde kapıyı değil, duvarı kırar.', accent: '#f4b860', accentSoft: '#765c32',
      stats: { aggressiveness: 0.91, tradePreference: 0.28, blunderRate: 0.14, tacticalSharpness: 0.86 },
      openingFingerprint: [
        { opening: 'Sicilian Defense', moves: ['e4 c5', 'Nf3 d6', 'd4 cxd4'], weight: 0.82 },
        { opening: 'Italian Game', moves: ['e4 e5', 'Nf3 Nc6', 'Bc4 Bc5'], weight: 0.62 },
        { opening: 'King\'s Gambit', moves: ['e4 e5', 'f4 exf4'], weight: 0.48 }
      ],
      source: 'github:chessracter/characters/vera/profile.json', version: '0.1.0'
    },
    dialogues: veraDialogues
  },
  milo: {
    profile: {
      id: 'milo', name: 'Milo Quietus', title: 'Sessiz karşı oyun ustası', archetype: 'cautious', tagline: 'Tahtadaki gürültüyü azaltır, geriye zor sorular bırakır.', accent: '#8bbcc8', accentSoft: '#34545e',
      stats: { aggressiveness: 0.38, tradePreference: 0.74, blunderRate: 0.08, tacticalSharpness: 0.69 },
      openingFingerprint: [
        { opening: 'Queen\'s Gambit', moves: ['d4 d5', 'c4 e6', 'Nc3 Nf6'], weight: 0.78 },
        { opening: 'French Defense', moves: ['e4 e6', 'd4 d5', 'Nc3 Nf6'], weight: 0.66 },
        { opening: 'Caro-Kann Defense', moves: ['e4 c6', 'd4 d5'], weight: 0.55 }
      ],
      source: 'github:chessracter/characters/milo/profile.json', version: '0.1.0'
    },
    dialogues: miloDialogues
  }
};

export function getDefaultCharacter(id = 'vera') {
  return structuredClone(CHARACTER_PACKS[id] || CHARACTER_PACKS.vera);
}

export function listDefaultCharacters() {
  return Object.values(CHARACTER_PACKS).map(({ profile }) => structuredClone(profile));
}
