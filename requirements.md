# Chessracter — Ürün Gereksinimleri ve Yol Haritası (v1.5.0)

## Tamamlanan Yetenekler (v1.0.0 – v1.5.0)

- **Karakter Laboratuvarı:** Üç hazır karakter (Vera Vortex, Milo Quietus, 76 maçtan evrilmiş Selim125), sınırsız özel PGN karakteri oluşturma, satır içi ad değiştirme/silme ve K/M/B skor karnesi.
- **PGN & Çevrimiçi Veri:** Tek yüklemede 100 maça kadar PGN analizi, Chess.com ve Lichess'ten kullanıcı adıyla tek tık maç çekme, 54 ECO açılışı tanıma.
- **Motor & Yapay Zekâ:** Kalıcı Stockfish.js WASM Web Worker, zorluk ölçekli (`Kolay` / `Orta` / `Zor`) hibrit Stockfish + DNA hamle seçimi, canlı Eval Bar ve tam Stockfish oyun analizi (doğruluk yüzdesi + en iyi hamle önerileri).
- **Oynanış & Arayüz:** Beyaz/Siyah/Rastgele taraf seçimi, dokunmatik sürükle-bırak, GPU taş kayma animasyonu, piyon terfi seçici, alınan taşlar & materyal farkı şeridi, 4 tahta renk teması, ahşap taş sesi sentezi, titreşim (haptics), isteğe bağlı sesli replik (TTS) ve hamle geçmişi replay (`|< < > >|`).
- **Diyalog Stüdyosu:** TR/EN iki dilli tetikleyiciler, `special_move`, `move_sequence`, `planned_sequence`, dostça/laf sokan ton seçimi, cooldown ve JSON dışa/içe aktarma.
- **Altyapı & Mobil:** Modüler `src/ui/` mimarisi, Android geri tuşu katman desteği (`backnav.js`), çevrimdışı PWA (`chessracter-v7`), isteğe bağlı Supabase maç geçmişi senkronizasyonu ve imzalı Release / Debug Android APK CI hattı.

## Sıradaki Sürümler

### v1.6.0 — Antrenman Lab
- FEN / PGN yapıştırarak herhangi bir konumdan "Buradan Oyna" akışı.
- Stockfish tam analizindeki hata/vahim satırlarından tek tıkla "Hatayı Düzelt" mini bulmaca modu.
- Kayıtlı karakterler için vurgu rengi, biyografi ve başlangıç diyalog paketi düzenleyici.

### v1.7.0 — Arena & Zırh
- İki karakterin canlı hamle ve diyalogla kapıştığı **Bot vs Bot Arenası**.
- `localStorage` 5 MB doluluk göstergesi ve eski kayıtları güvenli temizleme aracı.
