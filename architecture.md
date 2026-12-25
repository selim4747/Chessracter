# Chessracter — Mimari ve Tasarım (v1.5.0)

## Görsel Estetik: Carbon Analysis Lab

Koyu kömür zeminde terminal hassasiyeti, kehribar (`#f4b860`) analiz vurguları ve tahtayı merkeze alan yüksek kontrastlı "satranç araştırma masası" estetiği. Kullanıcı tahta altından **Carbon**, **Turnuva Yeşili**, **Klasik Ahşap** veya **Gece Mavisi** tahta paletlerine ya da değişken tabanlı monokrom moda tek dokunuşla geçebilir.

### Temel İlkeler
1. **Tahta önce konuşur:** Mobilde açılır karakter çekmecesi sayesinde ilk ekranda doğrudan tahta, dikey eval bar ve alınan taş şeritleri açılır.
2. **Sinyal > süs:** Her renk bir duruma işaret eder (şah kırmızısı, son hamle vurgusu, değerlendirme çubuğu, doğruluk derecesi).
3. **İnsan izi:** Karakter replikleri ölçülebilir satranç olaylarına, özel SAN hamlelerine ve planlı dizilere bağlanır; gerçek insan sesi taşır.
4. **Yerel öncelikli ve dürüst:** Motor, açılış kitabı, ses sentezi ve analiz tamamen cihazda çalışır; isteğe bağlı bulut senkronizasyonu (Supabase) yalnızca yapılandırıldığında açılır.

## Modüler Dosya Mimarisi

### Arayüz Katmanı (`src/ui/`)
- **`src/ui/helpers.js`:** Saf biçimlendirme, HTML kaçış (`escapeHtml`), değerlendirme metni ve lokalizasyon yardımcıları.
- **`src/ui/board.js`:** Tahta kareleri (`boardMarkup`), dikey Eval Bar, üst/alt alınan taş ve materyal farkı şeritleri, 4 tahta teması seçici, terfi penceresi, saat/taraf/zorluk barı, kayıtlı oyunlar ve hamle replay kontrolleri.
- **`src/ui/sidebar.js`:** Karakter kartları, K/M/B karne rozetleri, satır içi ad değiştirme/silme, Chess.com/Lichess tek tık çekme alanı, PGN yükleyici ve bulut hesap paneli.
- **`src/ui/chat.js`:** Canlı diyalog akışı (Dostça/Laf sokan ton, Antrenör, TTS seslendirme) ve Stockfish MultiPV aday hamle kartı.
- **`src/ui/inspector.js`:** Alt sekmeler — DNA Profili, Diyalog Stüdyosu ve tam Stockfish Oyun Analizi (doğruluk yüzdeleri ve hamle dereceleri).

### Çekirdek Motor ve Veri Katmanı (`src/lib/` & `src/data/`)
- **`src/main.js`:** Uygulama durumu, oyun döngüsü, olay delegasyonu, Pointer Events sürükle-bırak ve GPU kayma animasyonu orkestratörü.
- **`src/lib/engine.js`:** Kalıcı tek **Stockfish.js WASM** Web Worker yöneticisi; öncelikli kuyruk, `MultiPV`, `score mate` ayrıştırıcı ve yerel fallback.
- **`src/lib/bot.js`:** Hibrit Stockfish + Karakter DNA hamle seçicisi (`chooseBotMoveFromCandidates`), Beyaz/Siyah ters aynalamalı PGN kitap araması (`findBookMove`) ve oyun ruh hali hesabı.
- **`src/lib/analyzer.js` & `src/lib/openings.js`:** 100 maça kadar PGN ayrıştırma, oyuncu algılama, `mirrorFen` ve 54 ECO açılış sözlüğü.
- **`src/lib/online.js`:** Şifresiz Chess.com ve Lichess Public API PGN çekicisi.
- **`src/lib/coach.js`:** Stockfish tabanlı kazanma olasılığı ve doğruluk (`0–100%`) hesabı ile canlı antrenör değerlendirmesi.
- **`src/lib/dialogue.js` & `src/lib/events.js`:** 28 tetikleyici, ruh hali/ton/kişilik filtresi, cooldown ve anti-spam diyalog motoru.
- **`src/lib/captured.js`, `src/lib/pieces.js`, `src/lib/sound.js`, `src/lib/haptics.js`, `src/lib/tts.js`:** Materyal farkı hesabı, inline SVG Staunton taşları, Web Audio ahşap taş sesi sentezi, titreşim ve Web Speech TTS.
- **`src/lib/backnav.js`:** Android donanım geri tuşu (Capacitor) ve PWA `history.pushState`/`popstate` katman kapatma yöneticisi.
- **`src/lib/storage.js` & `src/lib/cloud.js`:** `localStorage` paket yedekleme ve isteğe bağlı Supabase Auth + `game_history` RLS senkronizasyonu.
- **`src/data/characters.js`:** Hazır karakter paketleri (Vera Vortex, Milo Quietus ve 76 maçtan evrilmiş Selim125).

## Çevrimdışı PWA ve Android Derlemesi
- **`vite.config.js` + `public/sw.js` (`chessracter-v7`):** Derlenen tüm varlıklar ve `stockfish.wasm` otomatik önbelleklenir.
- **`.github/workflows/build.yml`:** Node 22 test + Vite build → Capacitor Android senkronu → imzalı Release APK (keystore secret'ları varsa) veya Debug APK.
