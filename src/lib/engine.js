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
    evalMate: null,
    bestMove: top?.san || '—',
    fen: chess.fen(),
    candidates
  };
}

export function uciToMove(fen, uci) {
  if (!uci || uci === '(none)' || uci.length < 4) return null;
  try {
    const position = new Chess(fen);
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const promotion = uci[4] || undefined;
    const move = position.move(promotion ? { from, to, promotion } : { from, to });
    if (!move) return null;
    return {
      san: move.san,
      from: move.from,
      to: move.to,
      promotion: move.promotion || '',
      uci
    };
  } catch {
    return null;
  }
}

export function mateToCp(mate) {
  const n = Number(mate);
  if (!Number.isFinite(n)) return 0;
  if (n === 0) return -10000;
  const sign = n > 0 ? 1 : -1;
  return sign * Math.max(9000, 10000 - Math.min(99, Math.abs(n)) * 10);
}

export function parseInfoLine(line, fen) {
  const text = String(line || '');
  if (!text.startsWith('info') || !text.includes(' pv ')) return null;
  const pvMatch = text.match(/\bpv ([a-h][1-8][a-h][1-8][qrbn]?)/);
  if (!pvMatch) return null;
  const uci = pvMatch[1];
  const rank = Number(text.match(/\bmultipv (\d+)/)?.[1] || 1);
  const depth = Number(text.match(/\bdepth (\d+)/)?.[1] || 0);
  const isBound = text.includes('upperbound') || text.includes('lowerbound');
  const mateMatch = text.match(/\bscore mate (-?\d+)/);
  const cpMatch = text.match(/\bscore cp (-?\d+)/);
  if (!mateMatch && !cpMatch) return null;
  const mate = mateMatch ? Number(mateMatch[1]) : null;
  const cp = mate != null ? mateToCp(mate) : Number(cpMatch[1]);
  const parsed = uciToMove(fen, uci);
  if (!parsed) return null;
  return {
    rank,
    depth,
    isBound,
    cp,
    mate,
    san: parsed.san,
    uci: parsed.uci,
    from: parsed.from,
    to: parsed.to,
    promotion: parsed.promotion,
    score: Number((cp / 100).toFixed(2)),
    source: 'stockfish wasm'
  };
}

// Persistent single Stockfish WASM worker shared across live eval, hints, and bot moves.
let sharedWorker = null;
let workerStatus = 'idle'; // 'idle' | 'loading' | 'ready' | 'fallback'
let bootPromise = null;
let activeJob = null;
const pendingJobs = [];
const statusListeners = new Set();

function setStatus(next) {
  if (workerStatus === next) return;
  workerStatus = next;
  for (const listener of statusListeners) {
    try { listener(next); } catch { /* ignore listener errors */ }
  }
}

export function getEngineStatus() {
  return workerStatus;
}

export function subscribeEngineStatus(listener) {
  statusListeners.add(listener);
  return () => statusListeners.delete(listener);
}

function resetWorker(reason) {
  if (sharedWorker) {
    try { sharedWorker.terminate(); } catch { /* ignore */ }
    sharedWorker = null;
  }
  bootPromise = null;
  if (activeJob) {
    const job = activeJob;
    activeJob = null;
    if (job.timeout) clearTimeout(job.timeout);
    job.reject(reason || new Error('Stockfish worker sıfırlandı'));
  }
  while (pendingJobs.length) {
    const next = pendingJobs.shift();
    next.reject(reason || new Error('Stockfish worker sıfırlandı'));
  }
}

function handleWorkerLine(rawLine) {
  const line = String(rawLine || '').trim();
  if (!line || !activeJob) return;

  if (line.startsWith('bestmove')) {
    const job = activeJob;
    activeJob = null;
    if (job.timeout) clearTimeout(job.timeout);

    if (job.cancelled) {
      job.reject(new Error('Stockfish araması iptal edildi'));
      pumpQueue();
      return;
    }

    const bestUci = line.split(/\s+/)[1];
    if (!job.lines.size && bestUci && bestUci !== '(none)') {
      const parsed = uciToMove(job.fen, bestUci);
      if (parsed) {
        job.lines.set(1, {
          rank: 1,
          depth: job.depth,
          isBound: false,
          cp: 0,
          mate: null,
          san: parsed.san,
          uci: parsed.uci,
          from: parsed.from,
          to: parsed.to,
          promotion: parsed.promotion,
          score: 0,
          source: 'stockfish wasm'
        });
      }
    }

    const candidates = [...job.lines.values()]
      .sort((a, b) => a.rank - b.rank)
      .slice(0, job.multiPV);
    const best = candidates[0];
    job.resolve({
      engine: 'stockfish.js-wasm',
      ready: true,
      evalCp: best?.cp ?? 0,
      evalMate: best?.mate ?? null,
      bestMove: best?.san || '—',
      fen: job.fen,
      candidates: candidates.length ? candidates : getCandidateMoves(new Chess(job.fen), job.multiPV)
    });
    pumpQueue();
    return;
  }

  const info = parseInfoLine(line, activeJob.fen);
  if (!info) return;
  const existing = activeJob.lines.get(info.rank);
  if (info.isBound && existing && existing.depth >= info.depth) return;
  activeJob.lines.set(info.rank, info);
}

function ensureWorker() {
  if (sharedWorker && workerStatus === 'ready') return Promise.resolve(sharedWorker);
  if (bootPromise) return bootPromise;
  if (typeof Worker === 'undefined') {
    setStatus('fallback');
    return Promise.reject(new Error('Web Worker desteklenmiyor'));
  }

  setStatus('loading');
  bootPromise = new Promise((resolve, reject) => {
    let worker;
    try {
      worker = new Worker('/stockfish.wasm.js');
    } catch (error) {
      setStatus('fallback');
      bootPromise = null;
      reject(error);
      return;
    }

    let settled = false;
    let uciOk = false;
    const bootTimer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try { worker.terminate(); } catch { /* ignore */ }
      sharedWorker = null;
      bootPromise = null;
      setStatus('fallback');
      reject(new Error('Stockfish başlatma zaman aşımı'));
    }, 8000);

    worker.addEventListener('error', () => {
      if (!settled) {
        settled = true;
        clearTimeout(bootTimer);
        try { worker.terminate(); } catch { /* ignore */ }
        sharedWorker = null;
        bootPromise = null;
        setStatus('fallback');
        reject(new Error('Stockfish worker başlatılamadı'));
        return;
      }
      setStatus('fallback');
      resetWorker(new Error('Stockfish worker hatası'));
    });

    worker.addEventListener('message', (event) => {
      const line = String(event.data || '').trim();
      if (!settled) {
        if (line === 'uciok' && !uciOk) {
          uciOk = true;
          worker.postMessage('isready');
          return;
        }
        if (line === 'readyok') {
          settled = true;
          clearTimeout(bootTimer);
          sharedWorker = worker;
          setStatus('ready');
          resolve(worker);
          return;
        }
        return;
      }
      handleWorkerLine(line);
    });

    worker.postMessage('uci');
  });

  return bootPromise;
}

function pumpQueue() {
  if (activeJob || !pendingJobs.length || !sharedWorker) return;
  const job = pendingJobs.shift();
  if (job.cancelled) {
    job.reject(new Error('Stockfish araması iptal edildi'));
    pumpQueue();
    return;
  }
  activeJob = job;
  job.timeout = setTimeout(() => {
    if (activeJob !== job) return;
    job.cancelled = true;
    try { sharedWorker?.postMessage('stop'); } catch { /* ignore */ }
    // If stop doesn't flush bestmove quickly, hard-reset the worker.
    setTimeout(() => {
      if (activeJob === job) resetWorker(new Error('Stockfish zaman aşımına uğradı'));
    }, 600);
  }, job.timeoutMs);

  sharedWorker.postMessage(`setoption name MultiPV value ${job.multiPV}`);
  sharedWorker.postMessage(`position fen ${job.fen}`);
  const goCmd = job.movetime
    ? `go depth ${job.depth} movetime ${job.movetime}`
    : `go depth ${job.depth}`;
  sharedWorker.postMessage(goCmd);
}

export function warmupStockfish() {
  return ensureWorker().then(() => true).catch(() => false);
}

export function cancelLowPriorityAnalysis() {
  for (let i = pendingJobs.length - 1; i >= 0; i -= 1) {
    if (pendingJobs[i].priority === 'low') {
      const removed = pendingJobs.splice(i, 1)[0];
      removed.cancelled = true;
      removed.reject(new Error('Stockfish araması iptal edildi'));
    }
  }
  if (activeJob && activeJob.priority === 'low' && !activeJob.cancelled) {
    activeJob.cancelled = true;
    try { sharedWorker?.postMessage('stop'); } catch { /* ignore */ }
  }
}

export function analyzeWithStockfish(
  chess,
  { depth = 10, multiPV = 5, movetime = null, timeoutMs = 6500, priority = 'high' } = {}
) {
  const fen = chess.fen();
  if (chess.isGameOver()) {
    const evalCp = chess.isCheckmate() ? -10000 : 0;
    return Promise.resolve({
      engine: workerStatus === 'ready' ? 'stockfish.js-wasm' : 'local-fallback',
      ready: true,
      evalCp,
      evalMate: chess.isCheckmate() ? 0 : null,
      bestMove: '—',
      fen,
      candidates: []
    });
  }

  return ensureWorker().then(() => new Promise((resolve, reject) => {
    if (priority === 'high') {
      cancelLowPriorityAnalysis();
    } else {
      // Replace any earlier queued low-priority eval with the latest position.
      cancelLowPriorityAnalysis();
    }

    const legalCount = Math.max(1, chess.moves().length);
    const effectiveMultiPV = Math.max(1, Math.min(multiPV, legalCount));
    pendingJobs.push({
      fen,
      depth,
      multiPV: effectiveMultiPV,
      movetime,
      timeoutMs,
      priority,
      cancelled: false,
      timeout: null,
      lines: new Map(),
      resolve,
      reject
    });
    pumpQueue();
  }));
}

export function stockfishConnectionNote() {
  return 'Stockfish.js WASM kalıcı worker hazır; bağlantı kurulamazsa yerel aday hamle fallback’i kullanılır.';
}
