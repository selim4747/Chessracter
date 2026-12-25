# Chessracter (v1.7.0)

Chessracter is a local-first, bilingual (TR/EN) chess character laboratory for web, PWA, and Android (Capacitor). It extracts opening and playstyle DNA from up to 100 PGN games—or pulls them in one click from Chess.com / Lichess—runs a persistent Stockfish.js WASM engine locally, lets you train from custom positions or your own mistakes, and pits any two characters against each other in a live Bot vs Bot Arena.

## Key Features

- **Hybrid Stockfish WASM + DNA Engine:** A persistent Stockfish Web Worker generates MultiPV candidate moves (`Easy` / `Medium` / `Hard`) weighted by each character's aggressiveness, trade preference, tactical sharpness, blunder rate, and PGN opening book.
- **Bot vs Bot Arena:** Pit any two characters (e.g., Vera Vortex vs evolved Selim125) against each other with speed controls (`0.4s` / `0.9s` / `1.6s`), pause/resume, single-step, side swap, and live two-way character banter.
- **Training Lab:** Paste any FEN or PGN to **Play from Position**, turn your own Stockfish-detected inaccuracies/blunders into interactive **"Fix Your Mistake" mini-puzzles**, and customize any character's avatar color, bio, DNA sliders, and starter dialogue pack.
- **One-Click Online DNA & 54 ECO Openings:** Fetch recent public games directly from **Chess.com** or **Lichess** by username, or upload local `.pgn` collections (up to 100 games) with 54 recognized ECO openings.
- **Tactile Tabletop Experience:** Play White, Black, or Random with crisp inline SVG Staunton pieces, touch/mouse drag-and-drop, GPU piece slide animations, captured material strips (`+N`), 4 board color themes, synthesized wooden piece audio, haptics, optional TTS, and move replay (`|< < > >|`).
- **Storage Quota Shield & Cloud Sync:** Live `localStorage` usage meter (5 MB budget) with warning thresholds, `QuotaExceededError` guards, one-click safe pruning of older games/characters, and optional Supabase RLS match history sync.

## Development

```bash
npm install
npm test
npm run dev
npm run build
```

## Android & Release CI

- **PWA:** Offline-ready via `public/sw.js` (`chessracter-v9`) with Android hardware Back / `popstate` overlay dismissal.
- **Capacitor APK:** `.github/workflows/build.yml` runs all tests, builds Vite assets, syncs Capacitor Android, and produces a signed Release APK (`zipalign` + `apksigner`) when keystore secrets are configured—or falls back cleanly to a Debug APK.
