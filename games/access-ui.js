(() => {
  const access = window.InkyGamesAccess;
  const screen = document.getElementById("game-pass-screen");
  const library = document.getElementById("games-library");
  const input = document.getElementById("game-pass");
  const toggle = document.getElementById("toggle-password");
  const error = document.getElementById("access-error");

  function render(unlocked, moveFocus = false) {
    screen.hidden = unlocked;
    library.hidden = !unlocked;
    input.value = "";
    input.type = "password";
    toggle.textContent = "Show Password";
    toggle.setAttribute("aria-pressed", "false");
    error.hidden = true;
    input.removeAttribute("aria-invalid");
    document.getElementById("access-storage-note").hidden = access.storageAvailable;
    if (moveFocus) {
      (unlocked ? document.getElementById("page-title") : input).focus();
    }
  }

  document.getElementById("game-pass-form").addEventListener("submit", event => {
    event.preventDefault();
    if (access.unlock(input.value)) render(true, true);
    else {
      error.hidden = false;
      input.setAttribute("aria-invalid", "true");
      input.focus();
    }
  });
  toggle.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.textContent = show ? "Hide Password" : "Show Password";
    toggle.setAttribute("aria-pressed", String(show));
  });
  document.getElementById("lock-games").addEventListener("click", () => {
    access.lock();
    render(false, true);
  });
  // Recheck on back/forward navigation and when access changes in another tab.
  window.addEventListener("pageshow", () => render(access.restore()));
  window.addEventListener("storage", event => {
    if (event.key === window.InkyGamesAccessConfig.storageKey || event.key === null) {
      render(access.restore());
    }
  });
  render(access.restore());
})();
