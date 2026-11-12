// Access policy and persistence are independent of the library and its UI.
window.InkyGamesAccess = (() => {
  const config = window.InkyGamesAccessConfig;
  let currentSession = null;
  let storageAvailable = true;

  function valid(session) {
    return session && session.version === config.version &&
      config.passes.some(pass => pass.id === session.passId);
  }

  function clearSaved() {
    try { localStorage.removeItem(config.storageKey); }
    catch (_) { storageAvailable = false; }
  }

  function restore() {
    try {
      const saved = localStorage.getItem(config.storageKey);
      currentSession = saved ? JSON.parse(saved) : null;
      if (!valid(currentSession)) {
        currentSession = null;
        clearSaved();
      }
    } catch (_) {
      currentSession = null;
      clearSaved();
    }
    return Boolean(currentSession);
  }

  function unlock(value) {
    const normalized = String(value).trim().toUpperCase();
    const pass = config.passes.find(item => item.password === normalized);
    if (!pass) return false;
    currentSession = { version: config.version, passId: pass.id };
    try { localStorage.setItem(config.storageKey, JSON.stringify(currentSession)); }
    catch (_) { storageAvailable = false; }
    return true;
  }

  function lock() {
    currentSession = null;
    clearSaved();
  }

  return Object.freeze({ restore, unlock, lock,
    get storageAvailable() { return storageAvailable; }
  });
})();
