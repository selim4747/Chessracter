# Chessracter (v1.8.0)

Chessracter is a local-first, bilingual (TR/EN) chess character laboratory for web, PWA, and Android (Capacitor). It extracts opening and playstyle DNA from up to 100 PGN games—or pulls them in one click from Chess.com / Lichess—runs a persistent Stockfish.js WASM engine locally, draws tactical SVG arrows, offers 3 custom inline piece sets, generates shareable PNG match scorecards, and pits characters against each other in a live Bot vs Bot Arena.

## Key Features

- **Hybrid Stockfish WASM + DNA Engine:** Persistent Stockfish Web Worker generates MultiPV candidate moves (`Easy` / `Medium` / `Hard`) weighted by each character's aggressiveness, trade preference, tactical sharpness, blunder rate, and personal PGN opening book.
- **Visual Intelligence (v1.8.0):**
  - **SVG Tactical Arrows:** Straight and L-shaped knight arrows overlaid on the board for Hints, Stockfish best moves during replay, and puzzle solutions.
  - **3 Inline Piece Sets:** Switch instantly between **Classic Staunton**, **Modern Pixel**, and **Neo Minimal** pieces alongside 4 board themes.
  - **Shareable PNG Match Scorecard:** Export a Carbon Analysis Lab match card with accuracy bars, opening info, and the bot's final quote via Web Share API or PNG download.
  - **Stealth Developer Console:** Silent error/click logger hidden by default; tap the sidebar version label **5 times** to unlock or hide.
- **Bot vs Bot Arena & Training Lab:** 1v1 live bot duels with two-way banter, FEN/PGN "Play from Position", Stockfish "Fix Your Mistake" puzzles, and DNA/Avatar editor.
- **Storage Quota Shield & Cloud Sync:** Live 5 MB `localStorage` meter, `QuotaExceededError` guards, safe pruning, and optional Supabase RLS sync.

## Development

```bash
npm install
npm test
npm run dev
npm run build
```
