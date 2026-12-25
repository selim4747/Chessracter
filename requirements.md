# Chessracter — MVP gereksinimleri

## Ürün amacı

Chessracter, kullanıcıya 50 civarı PGN maçından çıkarılmış bir “satranç karakter DNA’sı” ile oynama ve karakterin veri güdümlü replikleriyle konuşma deneyimi sunar. İlk sürüm harici ücretli LLM/Vision API kullanmaz; analiz ve diyalog seçimi istemci tarafında çalışır.

## MVP kapsamı

- İki örnek karakter: agresif ve atak Vera Vortex; temkinli ve alaycı Milo Quietus.
- PGN dosyası yükleme; oyun sayısı, hamle sayısı, açılış izi ve stil katsayılarının tarayıcıda çıkarılması. Tek yüklemede 100 oyuna kadar işlenmeli; geçersiz oyunlar raporlanırken geçerli oyunlar analizden düşmemeli.
- Chess.js tabanlı oynanabilir tahta, hamle listesi, sıfırlama ve örnek konum akışı.
- Yerel motor adaptörü: Stockfish WASM bağlanabilecek arayüz; demo fallback olarak tarayıcı içi aday hamle sıralaması.
- GitHub/raw karakter deposu adaptörü; localStorage cache ve yerel varsayılan fallback.
- Tetikleyici, ruh hali, cooldown, anti-spam ve placeholder doldurma destekli diyalog seçimi.
- Diyalog editörü; yeni replik ekleme ve `dialogues.json` ile `profile.json` indirme.
- Diyalog editörü sınırsız sayıda kayıt almalı; kullanıcı özel trigger, açılış adı, SAN hamlesi ve 1/2/3 hamle sekans adımı tanımlayabilmeli.
- Mobil düzen dokunmatik ekranlarda kullanılabilir olmalı; satranç tahtası 8x8 karelerini hiçbir durumda daraltmamalı.
- Hata durumlarında kullanıcıya net ve düşük gürültülü durum mesajı.

## Kabul kriterleri

1. Uygulama, ağ olmadan varsayılan karakterlerle açılabilmeli.
2. Kullanıcı `.pgn` seçtiğinde analiz sonucu DNA panelinde görünmeli.
3. Tahtada hamle yapılınca hamle listesi, pozisyon özeti ve diyalog akışı güncellenmeli.
4. Aynı replik art arda veya cooldown süresi dolmadan tekrarlanmamalı.
5. Diyalog editöründeki yeni replik, önizlemede seçilebilmeli ve JSON dosyaları indirilebilmeli.
6. Tarayıcı konsoluna hata saçmadan Vite build tamamlanmalı.
7. `move_sequence` için 1., 2. ve 3. adım replikleri art arda üç hamlede seçilebilmeli.
8. `special_move` ve `lastMoveSan` koşullarıyla belirli SAN hamlelerine özel yanıt verilebilmeli.

## Sonraki aşamaya bırakılanlar

- Gerçek Stockfish WASM worker bundle'ının asset olarak projeye alınması.
- GitHub deposuna doğrudan commit/push için OAuth veya kullanıcı kopyala-yükle akışı.
- Çok kullanıcılı hesap, maç geçmişi ve kalıcı sunucu veritabanı.
