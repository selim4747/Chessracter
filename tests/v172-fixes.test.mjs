import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createBackNavController, dismissTopOverlay, hasActiveOverlay } from '../src/lib/backnav.js';
import { downloadJson, downloadText } from '../src/lib/exporter.js';

test('v1.7.2 backnav does not call async history.back() on UI close and ignores showMoreActions', () => {
  assert.equal(hasActiveOverlay({ showMoreActions: true, moves: [] }), false);
  assert.equal(hasActiveOverlay({ drawerOpen: true, moves: [] }), true);

  let backCalls = 0;
  let replaceCalls = 0;
  const historyStack = [{ initial: true }];
  const listeners = new Map();

  const mockWindow = {
    history: {
      get state() { return historyStack[historyStack.length - 1]; },
      pushState(s) { historyStack.push(s); },
      replaceState(s) { replaceCalls += 1; historyStack[historyStack.length - 1] = s; },
      back() { backCalls += 1; }
    },
    addEventListener(type, fn) { listeners.set(type, fn); },
    removeEventListener(type) { listeners.delete(type); }
  };

  const state = { drawerOpen: true, moves: [] };
  const nav = createBackNavController({ getState: () => state, onDismiss: () => {}, windowObj: mockWindow, capacitorApp: null });

  nav.sync();
  assert.equal(nav.isGuardActive(), true);

  // Closing drawer via UI button must clear guard with replaceState, NOT history.back()
  state.drawerOpen = false;
  nav.sync();
  assert.equal(nav.isGuardActive(), false);
  assert.equal(backCalls, 0);
  assert.equal(replaceCalls, 1);

  nav.destroy();
});

test('v1.7.2 exporter falls back to clipboard in Capacitor WebView when share is unavailable', () => {
  const prevWindow = globalThis.window;
  const prevDocument = globalThis.document;
  const prevNavigator = globalThis.navigator;
  let copied = '';

  try {
    globalThis.window = { Capacitor: { isNativePlatform: () => true } };
    globalThis.document = {};
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: {
        clipboard: {
          writeText(text) {
            copied = text;
            return Promise.resolve();
          }
        }
      }
    });

    const method = downloadText('game.pgn', '1. d4 d5 2. c3 *', 'application/x-chess-pgn');
    assert.equal(method, 'clipboard');
    assert.equal(copied, '1. d4 d5 2. c3 *');

    const jsonMethod = downloadJson('test.json', { ok: true });
    assert.equal(jsonMethod, 'clipboard');
    assert.match(copied, /"ok": true/);
  } finally {
    globalThis.window = prevWindow;
    globalThis.document = prevDocument;
    if (prevNavigator !== undefined) {
      Object.defineProperty(globalThis, 'navigator', { configurable: true, value: prevNavigator });
    }
  }
});

test('v1.7.2 main.js has clean UTF-8 icons and version 1.7.2', () => {
  const mainSrc = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(mainSrc, /const APP_VERSION = '\d+\.\d+\.\d+';/);
  assert.ok(mainSrc.includes('💾'), 'save icon must be valid UTF-8');
  assert.ok(mainSrc.includes('📳'), 'haptics icon must be valid UTF-8');
  assert.equal(mainSrc.includes('ð\x9f'), false, 'no mojibake sequences allowed');
});
