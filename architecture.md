# Chessracter — Mimari ve Tasarım (v1.8.0)

## Görsel Estetik: Carbon Analysis Lab
Koyu kömür zeminde kehribar (`#f4b860`) analiz vurguları, 4 tahta renk paleti (Carbon, Turnuva Yeşili, Klasik Ahşap, Gece Mavisi), 3 inline SVG taş seti (Klasik Staunton, Modern Pixel, Neo Minimal) ve tahta üstü taktik SVG ok katmanı.

## Modüler Dosya Mimarisi

### Arayüz Katmanı (`src/ui/`)
- **`src/ui/helpers.js`:** Biçimlendirme, HTML kaçış, değerlendirme etiketi ve lokalizasyon yardımcıları.
- **`src/ui/board.js`:** Tahta kareleri, dikey Eval Bar, alınan taş şeritleri, tahta teması & taş seti seçici, terfi penceresi, FEN/PGN yükleyici, hata bulmacası şeridi, Bot vs Bot Arena paneli ve karne paylaşım destekli oyun sonu kartı.
- **`src/ui/sidebar.js`:** Karakter kartları, Arena başlatıcı, Chess.com/Lichess çekici, depolama kotası göstergesi ve 5 dokunuşlu gizli geliştirici tetikleyicisi.
- **`src/ui/chat.js`:** Tek botlu ve iki botlu canlı diyalog akışı + Stockfish MultiPV kartı.
- **`src/ui/inspector.js`:** DNA Profili + Avatar/DNA Editörü, Diyalog Stüdyosu ve Karne Paylaş düğmeli Stockfish Oyun Analizi.

### Çekirdek Motor ve Veri Katmanı (`src/lib/` & `src/data/`)
- **`src/lib/arrows.js`:** Tahta üstü düz ve L-şekilli at SVG ok üreticisi + SAN→ok dönüştürücü.
- **`src/lib/pieces.js`:** Klasik Staunton, Modern Pixel ve Neo Minimal inline SVG taş motoru.
- **`src/lib/scorecard.js`:** Sıfır bağımlılıklı HTML5 Canvas PNG maç karnesi üretici ve Web Share / indirme dışa aktarıcısı.
- **`src/lib/debug.js`:** Arka planda sessiz çalışan, 5 dokunuşla açılıp gizlenen geliştirici log konsolu.
- **`src/main.js`, `engine.js`, `bot.js`, `arena.js`, `training.js`, `quota.js`, `backnav.js`, `exporter.js`, `analyzer.js`, `openings.js`, `online.js`, `coach.js`, `dialogue.js`, `events.js`, `captured.js`, `sound.js`, `haptics.js`, `tts.js`, `storage.js`, `cloud.js`:** Çekirdek satranç, analiz ve senkronizasyon modülleri.
