# Chessracter — Mimari ve Tasarım (v1.7.0)

## Görsel Estetik: Carbon Analysis Lab
Koyu kömür zeminde terminal hassasiyeti, kehribar (`#f4b860`) analiz vurguları, 4 tahta renk paleti (Carbon, Turnuva Yeşili, Klasik Ahşap, Gece Mavisi) ve değişken tabanlı monokrom mod.

## Modüler Dosya Mimarisi

### Arayüz Katmanı (`src/ui/`)
- **`src/ui/helpers.js`:** Biçimlendirme, HTML kaçış, değerlendirme etiketi ve lokalizasyon yardımcıları.
- **`src/ui/board.js`:** Tahta kareleri, dikey Eval Bar, alınan taş/materyal şeritleri, tahta teması seçici, terfi penceresi, FEN/PGN yükleyici, hata bulmacası şeridi, **Bot vs Bot Arena kontrol paneli** ve hamle replay kontrolleri.
- **`src/ui/sidebar.js`:** Karakter kartları, K/M/B karne rozetleri, satır içi yönetim, Arena başlatıcı, Chess.com/Lichess çekici, bulut paneli ve **Depolama Kotası Göstergesi**.
- **`src/ui/chat.js`:** Tek botlu ve iki botlu (Arena) canlı diyalog akışı, ton/antrenör/TTS kontrolleri ve Stockfish MultiPV kartı.
- **`src/ui/inspector.js`:** DNA Profili + Avatar/DNA Editörü, Diyalog Stüdyosu ve bulmaca destekli tam Stockfish Oyun Analizi.

### Çekirdek Motor ve Veri Katmanı (`src/lib/` & `src/data/`)
- **`src/main.js`:** Uygulama durumu, oyun/arena döngüsü, olay delegasyonu, Pointer Events sürükle-bırak ve GPU kayma animasyonu.
- **`src/lib/engine.js` & `bot.js`:** Kalıcı Stockfish WASM worker + hibrit DNA hamle seçicisi ve Beyaz/Siyah PGN kitap araması.
- **`src/lib/arena.js`:** Bot vs Bot Arena hız, eşleşme ve zorluk ölçekleme yardımcıları.
- **`src/lib/training.js`:** FEN/PGN konum ayrıştırıcı, hata bulmacası üreticisi/doğrulayıcısı ve karakter DNA/avatar editörü.
- **`src/lib/quota.js`:** `localStorage` 5 MB kullanım ölçümü, `QuotaExceededError` koruması ve güvenli kayıt budama.
- **`src/lib/analyzer.js`, `openings.js`, `online.js`, `coach.js`, `dialogue.js`, `events.js`, `captured.js`, `pieces.js`, `sound.js`, `haptics.js`, `tts.js`, `backnav.js`, `storage.js`, `cloud.js`:** Çekirdek satranç, analiz, ses sentezi, geri tuşu ve senkronizasyon modülleri.
