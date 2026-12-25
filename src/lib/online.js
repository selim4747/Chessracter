// Fetches recent public PGN games directly from Chess.com or Lichess (no API key required).

export function normalizeHandle(value = '') {
  return String(value || '').trim().replace(/^@+/, '');
}

function makeError(code, status = 0) {
  const err = new Error(code);
  err.code = code;
  if (status) err.status = status;
  return err;
}

export async function fetchChessComPgn(
  username,
  { maxGames = 50, maxArchives = 4, fetchImpl = globalThis.fetch } = {}
) {
  const handle = normalizeHandle(username);
  if (!handle) throw makeError('online.emptyUser');
  if (typeof fetchImpl !== 'function') throw makeError('online.network');

  const slug = encodeURIComponent(handle.toLowerCase());
  const archivesRes = await fetchImpl(`https://api.chess.com/pub/player/${slug}/games/archives`, {
    headers: { Accept: 'application/json' }
  });
  if (archivesRes.status === 404) throw makeError('online.notFound', 404);
  if (!archivesRes.ok) throw makeError('online.network', archivesRes.status);

  const archivesData = await archivesRes.json();
  const urls = Array.isArray(archivesData?.archives) ? archivesData.archives.slice(-maxArchives).reverse() : [];
  if (!urls.length) throw makeError('online.noGames');

  const pgns = [];
  let archivesChecked = 0;

  for (const url of urls) {
    if (pgns.length >= maxGames) break;
    archivesChecked += 1;
    const res = await fetchImpl(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) continue;
    const data = await res.json();
    const games = Array.isArray(data?.games) ? data.games.slice().reverse() : [];
    for (const game of games) {
      if (pgns.length >= maxGames) break;
      if (game?.rules && game.rules !== 'chess') continue;
      if (typeof game?.pgn === 'string' && game.pgn.trim()) {
        pgns.push(game.pgn.trim());
      }
    }
  }

  if (!pgns.length) throw makeError('online.noGames');
  return {
    platform: 'chesscom',
    username: handle,
    pgn: pgns.join('\n\n'),
    gamesCount: pgns.length,
    archivesChecked
  };
}

export async function fetchLichessPgn(
  username,
  { maxGames = 50, fetchImpl = globalThis.fetch } = {}
) {
  const handle = normalizeHandle(username);
  if (!handle) throw makeError('online.emptyUser');
  if (typeof fetchImpl !== 'function') throw makeError('online.network');

  const slug = encodeURIComponent(handle);
  const res = await fetchImpl(
    `https://lichess.org/api/games/user/${slug}?max=${maxGames}&pgnInJson=false&clocks=false&evals=false&perfType=bullet,blitz,rapid,classical,correspondence`,
    { headers: { Accept: 'application/x-chess-pgn' } }
  );
  if (res.status === 404) throw makeError('online.notFound', 404);
  if (!res.ok) throw makeError('online.network', res.status);

  const pgn = (await res.text()).trim();
  if (!pgn || !pgn.includes('[Event ')) throw makeError('online.noGames');
  const gamesCount = (pgn.match(/^\[Event\s/gm) || []).length || 1;
  return {
    platform: 'lichess',
    username: handle,
    pgn,
    gamesCount,
    archivesChecked: 1
  };
}

export function fetchOnlinePgn({ platform = 'chesscom', username = '', maxGames = 50, fetchImpl = globalThis.fetch } = {}) {
  if (platform === 'lichess') return fetchLichessPgn(username, { maxGames, fetchImpl });
  return fetchChessComPgn(username, { maxGames, fetchImpl });
}
