# Chessracter (v1.5.0)

Chessracter is a local-first, bilingual (TR/EN) chess character laboratory for web, PWA, and Android (Capacitor). It extracts opening and playstyle DNA from up to 100 PGN games—or fetches them in one click from Chess.com / Lichess—runs a persistent Stockfish.js WASM engine locally, and pairs tactical play with personality-driven dialogue rules.

## Key Features

- **Hybrid Stockfish WASM + DNA Bot:** A persistent Stockfish Web Worker generates MultiPV candidate moves (`Easy` / `Medium` / `Hard`) which are then weighted by each character's aggressiveness, trade preference, tactical sharpness, blunder rate, and personal PGN opening book.
- **One-Click Online DNA & 54 ECO Openings:** Pull recent public standard games directly from **Chess.com** or **Lichess** by username, or upload local `.pgn` collections (up to 100 games). Recognizes 54 ECO openings across both PGN analysis and live play.
- **Play White, Black, or Random:** Automatic board flip, Black/White piece promotion picker, and mirrored/un-mirrored PGN opening books for both sides.
- **Tactile Tabletop Experience:** Crisp inline SVG Staunton pieces, touch & mouse drag-and-drop, GPU piece slide animations, captured material strips with net `+N` advantage, 4 board color themes (Carbon, Tournament Green, Classic Wood, Midnight Blue), synthesized wooden piece audio, optional haptic vibration, and optional Text-to-Speech (TTS).
- **Full Stockfish Game Review & Replay:** Step through any move (`|< < > >|` or arrow keys), run a full Stockfish WASM game review for White/Black accuracy percentages and move grades, and get live Stockfish-refined coach feedback.
- **Unlimited Dialogue Studio:** Author custom TR/EN triggers, SAN reactions (`special_move`), 1-2-3 move sequences, and planned opening chains (`planned_sequence`), with tone (`Friendly` / `Trash talk`), cooldowns, and JSON import/export.
- **Optional Cloud Sync:** Connect Supabase (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) to sync match history across devices with Row-Level Security.

## Development

```bash
npm install
npm test
npm run dev
npm run build
```

## Android & Release CI

- **PWA:** Open the HTTPS deployment in Android Chrome and tap **Add to Home screen** (`public/sw.js` precaches the full shell and Stockfish WASM for offline play). Hardware Back closes open drawers, pickers, and overlays cleanly.
- **Capacitor APK:** `.github/workflows/build.yml` runs tests, builds the Vite bundle, syncs Capacitor Android, and produces an APK on every push. When `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, and `ANDROID_KEY_PASSWORD` secrets are configured, CI automatically builds and signs a Release APK (`zipalign` + `apksigner`); otherwise it falls back to a Debug APK.
- **GitHub Releases:** Push a matching semantic tag (e.g. `v1.5.0`) to publish both the web tarball and Android APK automatically.
