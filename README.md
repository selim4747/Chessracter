# Chessracter

Chessracter is a local-first chess character lab. It analyzes up to 100 PGN games in the browser, extracts opening and style DNA, runs Stockfish.js WASM locally, and lets you author unlimited character dialogue rules.

## Android

The app is a responsive installable PWA. Open the deployed HTTPS site in Chrome on Android and choose **Add to Home screen**. The build includes a manifest, service worker, portrait orientation, touch-friendly controls, and a fixed 8×8 square board.

## Custom planned dialogue

Create three dialogue entries with the same `planned_sequence` and the same move sequence, for example `d4 c3 Be3`. Set the sequence step to 1, 2, and 3. The bot will only select each line when the played SAN history matches that prefix in order.

## PGN

The upload flow accepts a PGN collection containing up to 100 games. Games are split by PGN `Event` headers, parsed independently, and invalid games are reported without stopping valid games from being analyzed.

## Release

Push a semantic version tag such as `v0.1.0`. `.github/workflows/build.yml` runs tests and the production build, uploads the web artifact, and creates a GitHub Release with a tarball.
