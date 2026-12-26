# Chessracter (v1.9.0)

Chessracter is a local-first, bilingual (TR/EN) chess character laboratory for web, PWA, and Android (Capacitor). It builds playable chess DNA profiles from PGNs or one-click Chess.com/Lichess imports, runs persistent Stockfish.js WASM locally, and delivers tournament & mastery modes for solo training and bot duels.

## Key Features

- **Tournament & Mastery Modes (v1.9.0):**
  - **4-Bot Arena Mini League:** Round-robin tournament for 3–4 characters with live standings (`P / W / D / L / Pts`), automatic fixture progression, two-way banter, and League Champion trophy.
  - **Gauntlet Boss Ladder:** Escalating boss sequence (`Milo [Easy] → Vera [Medium] → Selim125 [Hard]` + custom Shadow Boss) with streak tracking and saved completion badges.
  - **Personal Opening Drill:** Interactive repertoire trainer generated from any character's opening fingerprint with SVG hint arrows and streak counter.
  - **Chess960 (Fischer Random):** Official Scharnagl `#000–#959` back-rank generator integrated with replay, Stockfish eval, and saved games.
- **Visual Intelligence (v1.8.0):** Straight + L-shaped knight SVG tactical arrows, 3 inline SVG piece sets (**Classic Staunton**, **Modern Pixel**, **Neo Minimal**), 4 board themes, shareable 960×540 PNG Match Scorecards, and a stealth 5-tap developer console.
- **Training Lab & Storage Shield:** FEN/PGN "Play from Position", Stockfish "Fix Your Mistake" mini-puzzles, DNA & Avatar editor, 5 MB `localStorage` quota shield, and optional Supabase RLS cloud sync.

## Development

```bash
npm install
npm test
npm run dev
npm run build
```
