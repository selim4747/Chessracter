// Manages Android hardware Back button (Capacitor) and browser/PWA popstate
// so pressing Back closes open overlays/drawers instead of exiting the app.
// Never calls history.back() on UI-triggered closes to avoid async popstate races on Android WebView.

export function hasActiveOverlay(state = {}) {
  const viewingHistory = state.viewPly != null && Array.isArray(state.moves) && state.viewPly < state.moves.length;
  return Boolean(
    state.pendingPromotion ||
    state.renamingCharacterId ||
    state.confirmDeleteId ||
    state.drawerOpen ||
    state.showFenLoader ||
    state.showSavedGames ||
    state.showStoragePanel ||
    state.editingDna ||
    state.puzzle ||
    state.drill?.active ||
    state.gauntlet?.active ||
    state.cup?.active ||
    state.arena?.open ||
    viewingHistory
  );
}

// Closes the single highest-priority transient overlay in place. Returns the dismissed layer name or null.
export function dismissTopOverlay(state) {
  if (!state) return null;
  if (state.pendingPromotion) {
    state.pendingPromotion = null;
    state.selectedSquare = null;
    return 'promotion';
  }
  if (state.renamingCharacterId || state.confirmDeleteId) {
    state.renamingCharacterId = null;
    state.confirmDeleteId = null;
    return 'character-manage';
  }
  if (state.drawerOpen) {
    state.drawerOpen = false;
    return 'drawer';
  }
  if (state.showFenLoader) {
    state.showFenLoader = false;
    return 'fen-loader';
  }
  if (state.showStoragePanel) {
    state.showStoragePanel = false;
    return 'storage-panel';
  }
  if (state.showSavedGames) {
    state.showSavedGames = false;
    return 'saved-games';
  }
  if (state.editingDna) {
    state.editingDna = false;
    return 'dna-editor';
  }
  if (state.puzzle) {
    state.puzzle = null;
    state.puzzleChess = null;
    state.selectedSquare = null;
    return 'puzzle';
  }
  if (state.drill?.active) {
    state.drill = null;
    state.drillChess = null;
    state.selectedSquare = null;
    return 'drill';
  }
  if (state.gauntlet?.active) {
    state.gauntlet = null;
    return 'gauntlet';
  }
  if (state.cup?.active) {
    state.cup = null;
    return 'cup';
  }
  if (state.arena?.open) {
    state.arena.running = false;
    state.arena.open = false;
    return 'arena';
  }
  if (state.showMoreActions) {
    state.showMoreActions = false;
    return 'more-actions';
  }
  if (state.viewPly != null && Array.isArray(state.moves) && state.viewPly < state.moves.length) {
    state.viewPly = null;
    return 'replay';
  }
  if (state.selectedSquare) {
    state.selectedSquare = null;
    return 'selection';
  }
  return null;
}

export function createBackNavController({
  getState,
  onDismiss,
  windowObj = typeof window !== 'undefined' ? window : null,
  capacitorApp = typeof window !== 'undefined' ? window?.Capacitor?.Plugins?.App : null
} = {}) {
  let guardActive = false;
  let capHandle = null;

  const historyApi = windowObj?.history || null;
  const isNativeCapacitor = Boolean(capacitorApp && typeof capacitorApp.addListener === 'function');

  function sync() {
    // On native Capacitor Android, hardware Back is handled directly by backButton listener;
    // avoid mutating WebView history stack.
    if (!historyApi || isNativeCapacitor) return;
    const open = hasActiveOverlay(getState?.());
    if (open && !guardActive) {
      try {
        historyApi.pushState({ ...(historyApi.state || {}), chessracterOverlay: true }, '');
        guardActive = true;
      } catch {
        /* sandboxed history */
      }
    } else if (!open && guardActive) {
      // Clear guard flag cleanly without calling async history.back(), which can swallow taps.
      guardActive = false;
      try {
        if (historyApi.state?.chessracterOverlay && typeof historyApi.replaceState === 'function') {
          const nextState = { ...historyApi.state };
          delete nextState.chessracterOverlay;
          historyApi.replaceState(nextState, '');
        }
      } catch {
        /* ignore */
      }
    }
  }

  function handlePopState() {
    guardActive = false;
    const state = getState?.();
    const dismissed = dismissTopOverlay(state);
    if (dismissed) {
      onDismiss?.(dismissed);
      sync();
    }
  }

  function handleHardwareBack({ canGoBack = false } = {}) {
    const state = getState?.();
    const dismissed = dismissTopOverlay(state);
    if (dismissed) {
      onDismiss?.(dismissed);
      return true;
    }
    if (!canGoBack && typeof capacitorApp?.minimizeApp === 'function') {
      capacitorApp.minimizeApp();
      return false;
    }
    return false;
  }

  if (windowObj && typeof windowObj.addEventListener === 'function') {
    windowObj.addEventListener('popstate', handlePopState);
  }

  if (isNativeCapacitor) {
    try {
      capHandle = capacitorApp.addListener('backButton', handleHardwareBack);
    } catch {
      /* ignore non-native environments */
    }
  }

  function destroy() {
    if (windowObj && typeof windowObj.removeEventListener === 'function') {
      windowObj.removeEventListener('popstate', handlePopState);
    }
    try {
      if (capHandle && typeof capHandle.then === 'function') {
        capHandle.then((h) => h?.remove?.()).catch(() => {});
      } else {
        capHandle?.remove?.();
      }
    } catch {
      /* ignore */
    }
  }

  return {
    sync,
    destroy,
    handleHardwareBack,
    isGuardActive: () => guardActive
  };
}
