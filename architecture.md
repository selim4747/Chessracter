# Chessracter — Mimari ve tasarım

## Görsel seçenekler

- **Carbon Analysis Lab (seçildi, olasılık 0.72):** Koyu kömür zeminde terminal hassasiyeti, kehribar vurgular ve satranç tahtasını bir laboratuvar ekranı gibi öne çıkaran arayüz.
- **Tournament Ledger (0.16):** Krem kâğıt, serif tipografi ve turnuva not defteri hissi.
- **Neon Blitz Club (0.12):** Mor/siyan neon, daha oyunbaz ve arcade odaklı bir atmosfer.

## Design Movement

Carbon Analysis Lab; veri yoğun araçların kontrol panellerinden, analog skor kâğıdı ayrıntılarından ve turnuva saatinin mekanik disiplininden beslenen bir “satranç araştırma masası” estetiği.

## Core Principles

1. **Tahta önce konuşur:** En kritik oyun alanı geniş, sakin ve yüksek kontrastlıdır.
2. **Sinyal > süs:** Her renk bir duruma işaret eder; dekoratif gürültü yoktur.
3. **İnsan izi:** Karakter replikleri ölçülebilir olaylara bağlanır ama ekranda insan sesi taşır.
4. **Yerel ve dürüst:** Motor, cache ve fallback durumu kullanıcıdan saklanmaz.

## Color Philosophy

Kömür siyahı dikkat ve gece oyununu taşır. Kırık beyaz metin taş yüzeyi gibi okunur. Tek sahiplenilebilir marka rengi olan kehribar (#f4b860), hem saat ışığı hem de “kritik içgörü” hissidir. Zeytin yeşili iyi gidişatı, pas kırmızısı gerilimi, mavi-gri ise teknik altyapıyı temsil eder.

## Layout Paradigm

Merkezdeki tahta, soldaki “karakter dosyası” ve sağdaki diyalog/inceleme yüzeyi arasında asimetrik bir çalışma masası. Alt sekmeler, yoğun bilgiyi aynı sahnede sıkıştırmak yerine bağlama göre değiştirir.

## Signature Elements

- Tahta etrafında ince kehribar analiz halkası.
- Karakter kartlarında DNA meter / mini sinyal çizgileri.
- Diyalog mesajlarında olay etiketi ve zaman kodu.

## Interaction Philosophy

Kullanıcı her kontrolde neden o sonucu gördüğünü anlayabilmeli. “DNA’yı çöz”, “Konumu analiz et” ve “Repliği test et” aksiyonları doğrudan sonuç üretir; harici servis yoksa arayüz bunu “yerel fallback” olarak adlandırır.

## Animation

Kısa (160–240 ms) ease-out geçişler. Taş hamlesi küçük bir yay hareketiyle yerleşir; analiz skoru yatay olarak büyür; yeni diyalog balonu hafif yukarı çıkar. Yanıp sönen veya sonsuz hareket eden dekor yoktur.

## Typography System

Başlıklarda `Space Grotesk`, gövdede `DM Sans`, teknik etiketlerde `IBM Plex Mono` kullanılır; hepsi sistem fallback'leriyle güvenli çalışır. Büyük başlıklar sıkı aralıklı ve cümle biçiminde, veri değerleri mono ve küçük harfli etiketlerle sunulur.

## Brand Essence

**Chessracter, satranç motorundan önce oyuncunun zihinsel izini okuyan karakter laboratuvarıdır.** Meraklı, keskin, oyunbaz.

## Brand Voice

Kısa, gözlemci ve hafif kışkırtıcı: “Bu hamle tesadüf değil.” / “Pozisyon eşit; ama sessizlik gergin.”

## Wordmark & Logo

“C” harfi içinde at başı negatif alanı ve üstte küçük analiz noktası. Bu MVP’de logo, CSS ile çizilmiş monogram ve `public/icon.png` marka metadatasıyla temsil edilir.

## Teknik mimari

- Vite + vanilla ES modules; küçük, hızlı ve Evren gibi standart statik sunuculara uygun.
- `chess.js`: legal hamleler, FEN ve PGN yükleme.
- `src/lib/analyzer.js`: PGN oyunlarını stil heuristikleriyle profile.json şemasına dönüştürür.
- `src/lib/engine.js`: Stockfish WASM için ileride worker bağlanabilecek aday hamle adaptörü; bugün aynı contract üzerinde yerel deterministic fallback.
- `src/lib/repository.js`: raw GitHub yükleme + localStorage cache + default fallback.
- `src/lib/dialogue.js`: trigger/conditions/mood/cooldown/placeholder motoru.
- Diyalog koşulları `opening`, `lastMoveSan` ve `sequenceStep` destekler. `move_sequence` trigger’ı 1., 2. ve 3. hamlede üç ayrı özel repliği ardışık çalıştırır; kayıt sayısında uygulama içi limit yoktur.
- `src/data/characters.js`: iki demo karakterin profile ve dialogues paketleri.
- Responsive CSS’te tahta `repeat(8, minmax(0, 1fr))` satır/sütunları, `aspect-ratio: 1 / 1` kareleri ve taşlar için `max-width/max-height` sınırıyla sabitlenir.
- Sunucu ve veritabanı yok; yüklenen dosya yalnızca tarayıcı belleğinde işlenir.
- `public/manifest.webmanifest` + `public/sw.js` ile Android Chrome’da ana ekrana kurulabilir PWA; portrait-first responsive çalışma alanı.
- `.github/workflows/build.yml` her PR/main push’unda test ve build çalıştırır; `v*.*.*` tag’lerinde web artifact’ı ve GitHub Release tarball’ı üretir.
- PGN parser tek yüklemede 100 oyunu işler; `Event` başlıklarına göre maçları ayırır ve kalan oyunları `truncated` bilgisiyle raporlar.
