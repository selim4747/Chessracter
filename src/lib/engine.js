import { Chess } from 'chess.js';

const PIECE_VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

function centerScore(square) {
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]) - 1;
  return 3.5 - Math.abs(file - 3.5) + 3.5 - Math.abs(rank - 3.5);
}

export function getCandidateMoves(chess, limit = 5) {
  return chess.moves({ verbose: true })
    .map((move) => {
      const tactical = move.captured ? PIECE_VALUE[move.captured] / 100 : 0;
      const promotion = move.promotion ? 9 : 0;
      const check = move.san.includes('+') || move.san.includes('#') ? 2.5 : 0;
      const center = centerScore(move.to) / 10;
      return { ...move, score: Number((tactical + promotion + check + center).toFixed(2)), source: 'local-fallback' };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function analyzePosition(chess) {
  const candidates = getCandidateMoves(chess);
  const top = candidates[0];
  return {
    engine: 'local-fallback',
    ready: true,
    evalCp: Math.round((top?.score || 0) * 31),
    bestMove: top?.san || '—',
    candidates
  };
}

function uciToSan(fen, uci) {
  if (!uci || uci === '(none)') return '—';
  try {
    const position = new Chess(fen);
    const move = position.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci[4] || 'q'
    });
    return move?.san || uci;
  } catch {
    return uci;
  }
}

export function analyzeWithStockfish(chess, { depth = 10, multiPV = 5 } = {}) {
  return new Promise((resolve, reject) => {
    if (typeof Worker === 'undefined') {
      reject(new Error('Web Worker desteklenmiyor'));
      return;
    }
    let worker;
    try { worker = new Worker('/stockfish.wasm.js'); } catch (error) { reject(error); return; }
    const fen = chess.fen();
    const lines = new Map();
    let finished = false;
    let uciReady = false;
    const timeout = window.setTimeout(() => finish(new Error('Stockfish zaman aşımına uğradı')), 6500);

    function finish(error) {
      if (finished) return;
      finished = true;
      window.clearTimeout(timeout);
      worker.terminate();
      if (error) { reject(error); return; }
      const candidates = [...lines.values()].sort((a, b) => a.rank - b.rank);
      const best = candidates[0];
      resolve({
        engine: 'stockfish.js-wasm',
        ready: true,
        evalCp: best?.cp || 0,
        bestMove: best?.san || '—',
        candidates: candidates.length ? candidates : getCandidateMoves(chess, multiPV)
      });
    }

    worker.addEventListener('error', () => finish(new Error('Stockfish worker başlatılamadı')));
    worker.addEventListener('message', (event) => {
      const line = String(event.data || '');
      if (line === 'uciok' && !uciReady) {
        uciReady = true;
        worker.postMessage(`setoption name MultiPV value ${multiPV}`);
        worker.postMessage(`position fen ${fen}`);
        worker.postMessage(`go depth ${depth}`);
        return;
      }
      if (!line.startsWith('info') || !line.includes('multipv') || !line.includes(' pv ')) return;
      const rank = Number(line.match(/multipv (\d+)/)?.[1] || 1);
      const cp = Number(line.match(/score cp (-?\d+)/)?.[1] || 0);
      const pv = line.match(/ pv ([a-h][1-8][a-h][1-8][qrbn]?)/)?.[1];
      if (pv) lines.set(rank, { rank, cp, san: uciToSan(fen, pv), uci: pv, score: Number((cp / 100).toFixed(2)), source: 'stockfish wasm' });
      if (line.startsWith('bestmove')) finish();
    });
    worker.postMessage('uci');
  });
}

export function stockfishConnectionNote() {
  return 'Stockfish.js WASM worker hazır; bağlantı kurulamazsa yerel aday hamle fallback’i kullanılır.';
}
