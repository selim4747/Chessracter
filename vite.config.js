import { defineConfig } from 'vite';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

function walk(dir, base = dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full, base));
    else out.push(relative(base, full).split(sep).join('/'));
  }
  return out;
}

// Adds the hashed Vite build files to the service worker precache list.
function offlinePrecache() {
  return {
    name: 'chessracter-offline-precache',
    apply: 'build',
    closeBundle() {
      const dist = 'dist';
      const files = walk(dist);
      const precache = files
        .filter((file) => file !== 'sw.js' && (/\.(?:html|js|css|svg|png|webmanifest)$/.test(file) || file === 'stockfish.wasm'))
        .map((file) => `/${file}`);
      const swPath = join(dist, 'sw.js');
      const source = readFileSync(swPath, 'utf8');
      writeFileSync(swPath, source.replace('/* __PRECACHE_ASSETS__ */ []', JSON.stringify([...new Set(precache)])));
    }
  };
}

export default defineConfig({
  plugins: [offlinePrecache()]
});
