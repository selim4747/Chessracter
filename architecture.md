# Chessracter — Mimari ve Tasarım (v1.9.0)

## Modüler Dosya Mimarisi

### Arayüz Katmanı (`src/ui/`)
- **`src/ui/board.js`:** Tahta kareleri, Eval Bar, alınan taş şeritleri, tahta & taş stili seçicileri, **1v1 Düello + 4'lü Mini Lig Arena paneli**, **Gauntlet Boss Merdiveni**, **Kişisel Açılış Drill şeridi** ve Karne Paylaş destekli oyun sonu kartı.
- **`src/ui/sidebar.js`:** 2x2 Oyun Modları başlatıcıları (`Bot Arenası`, `Boss Merdiveni`, `Açılış Drill`, `Chess960`), karakter kartları, çevrimiçi PGN çekici, 5 MB depolama kotası göstergesi ve 5 dokunuşlu gizli debug tetikleyicisi.
- **`src/ui/chat.js`, `inspector.js`, `helpers.js`:** Canlı sohbet, Stockfish MultiPV kartı, DNA/Avatar editörü, Diyalog Stüdyosu ve tam Stockfish Oyun Analizi.

### Çekirdek Motor ve Modlar (`src/lib/`)
- **`src/lib/arena.js`:** 1v1 düello + 4'lü round-robin Mini Lig fikstür ve puan durumu motoru.
- **`src/lib/gauntlet.js`:** Artan zorluklu Boss Merdiveni aşama ve rozet kayıt yöneticisi.
- **`src/lib/drill.js`:** Karakterin açılış kitabından etkileşimli açılış pratiği üretici ve doğrulayıcı.
- **`src/lib/chess960.js`:** Resmi Scharnagl `#000–#959` Fischer Random konum üreticisi.
- **`src/lib/arrows.js`, `pieces.js`, `scorecard.js`, `debug.js`, `engine.js`, `bot.js`, `training.js`, `quota.js`, `backnav.js`, `exporter.js`, ...:** Çekirdek satranç, görsel oklar, taş setleri, PNG karne ve altyapı modülleri.
