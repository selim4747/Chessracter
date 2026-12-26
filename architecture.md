# Chessracter — Mimari ve Tasarım (v2.0.0)

## 7 Botluk Kadro & 8'li Turnuva Laboratuvarı
- **`src/data/characters.js`:** 7 yerleşik karakter (`milo`, `nova`, `kael`, `vera`, `aria`, `selim`, `orion`), 454 doğrulanmış açılış kitabı konumu ve 422 çift dilli (TR/EN) diyalog.
- **`src/lib/bot.js`:** Hibrit Stockfish WASM + DNA seçici; `knightAffinity`, `antiCastle`, `flankRaid`, `centerPush`, `queenTradeBonus`, `pacManKing` ve `varietyPool` karakter ağırlıkları.
- **`src/lib/tournament.js`:** 8 kişilik tek eleme **Chessracter Cup** (Çeyrek Final → Yarı Final → Büyük Final), DNA simülasyonu ve şampiyonluk rozeti kaydı.
- **`src/lib/gauntlet.js`, `arena.js`, `drill.js`, `chess960.js`:** 7 aşamalı Boss Merdiveni, 4'lü Bot Mini Ligi, Kişisel Açılış Drill'i ve Scharnagl `#000–#959` Chess960.
- **`src/lib/arrows.js`, `pieces.js`, `scorecard.js`, `debug.js`:** SVG taktik oklar, 3 taş seti (Staunton/Pixel/Minimal), 960×540 PNG Maç Karnesi ve 5 dokunuşlu gizli geliştirici konsolu.
