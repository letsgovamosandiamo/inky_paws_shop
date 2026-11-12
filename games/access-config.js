// Public client-side configuration. These passes are not secrets.
window.InkyGamesAccessConfig = Object.freeze({
  storageKey: "inky-paws.games-access",
  version: 1,
  passes: Object.freeze([
    { id: "look-3b", password: "IP26LOOK3B" },
    { id: "look-4a", password: "IP26LOOK4A" },
    { id: "look-3c", password: "IP26LOOK3C" },
    { id: "look-4c", password: "IP26LOOK4C" },
    { id: "kind-3b", password: "IP26KIND3B" },
    { id: "kind-3c", password: "IP26KIND3C" }
  ].map(Object.freeze))
});
