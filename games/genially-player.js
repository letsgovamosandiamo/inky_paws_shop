(() => {
  const library = document.getElementById("games-library");
  const grid = library.querySelector(".game-grid");
  const player = document.getElementById("genially-player");
  const title = document.getElementById("genially-title");
  const frameHost = document.getElementById("genially-frame");
  const fullscreen = document.getElementById("genially-fullscreen");
  const notice = document.getElementById("genially-notice");
  const cards = [];
  let activeButton = null;

  function allowed(game) {
    if (library.hidden) return false;
    if (game.accessGroups.includes("*")) return true;
    try {
      const config = window.InkyGamesAccessConfig;
      const session = JSON.parse(localStorage.getItem(config.storageKey));
      return session && session.version === config.version &&
        config.passes.some(pass => pass.id === session.passId) &&
        game.accessGroups.includes(session.passId);
    } catch (_) { return false; }
  }

  function closePlayer(restoreFocus = false) {
    frameHost.replaceChildren();
    player.hidden = true;
    notice.textContent = "";
    if (restoreFocus && activeButton && !library.hidden) activeButton.focus();
    activeButton = null;
  }

  function openPlayer(game, button) {
    if (!allowed(game)) return;
    closePlayer();
    activeButton = button;
    title.textContent = game.title;
    const iframe = document.createElement("iframe");
    iframe.title = game.title;
    iframe.src = game.url;
    iframe.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
    iframe.allowFullscreen = true;
    // No sandbox or overlay: Genially handles its own interactions and navigation.
    frameHost.append(iframe);
    player.hidden = false;
    title.focus({ preventScroll: true });
    player.scrollIntoView({ block: "start", behavior: "auto" });
  }

  const existingCount = grid.querySelectorAll(".game-card").length;
  window.InkyGeniallyGames.forEach((game, index) => {
    const url = new URL(game.url);
    if (url.protocol !== "https:" || url.hostname !== "view.genially.com") return;
    const card = document.createElement("article");
    card.className = "game-card";
    card.hidden = true;
    const illustration = document.createElement("div");
    illustration.className = "game-illustration";
    const image = document.createElement("img");
    image.className = "game-cover";
    image.src = game.thumbnail;
    image.alt = `${game.title} thumbnail`;
    illustration.append(image);
    const content = document.createElement("div");
    content.className = "game-content";
    const category = document.createElement("span");
    category.className = "category";
    category.textContent = `CASE #${String(existingCount + index + 1).padStart(3, "0")}`;
    const heading = document.createElement("h2");
    heading.textContent = game.title;
    const description = document.createElement("p");
    description.textContent = "Explore an interactive Genially challenge.";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "play-button genially-open";
    button.textContent = "▶ Open Case";
    button.setAttribute("aria-label", `Open ${game.title} case`);
    button.addEventListener("click", () => openPlayer(game, button));
    content.append(category, heading, description, button);
    card.append(illustration, content);
    grid.append(card);
    cards.push({ card, game });
  });

  function syncAccess() {
    cards.forEach(({ card, game }) => { card.hidden = !allowed(game); });
    if (library.hidden || (activeButton && activeButton.closest("article").hidden)) {
      closePlayer();
    }
  }
  new MutationObserver(syncAccess).observe(library, { attributes: true, attributeFilter: ["hidden"] });
  window.addEventListener("storage", syncAccess);
  document.getElementById("genially-close").addEventListener("click", () => closePlayer(true));
  fullscreen.hidden = !frameHost.requestFullscreen;
  fullscreen.addEventListener("click", async () => {
    try {
      await frameHost.requestFullscreen();
      notice.textContent = "";
    } catch (_) {
      notice.textContent = "Fullscreen is unavailable. You can continue playing here.";
    }
  });
  syncAccess();
})();
