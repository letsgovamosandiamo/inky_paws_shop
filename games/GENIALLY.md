# Genially games

Edit `genially-games.js` to add another object with only these four fields:

```js
{
  title: "My next game",
  thumbnail: "assets/icons/detective-icon.png",
  url: "https://view.genially.com/PRESENTATION_ID",
  accessGroups: ["*"]
}
```

Use a comma between objects. Thumbnail paths are relative to games/index.html.
Replace the placeholder icon with your own image when ready. Cards receive the
next case number automatically and use the existing hub card classes.

`["*"]` means every valid Game Pass, including all six current codes. To restrict
an added game, use pass IDs from access-config.js, for example
`["look-3b", "kind-3c"]`. Restricted entries require readable saved access;
the all-groups entry also works when browser storage is unavailable. These are
client-side visibility rules, not secure authorization.

The player loads an iframe only when Open Case is clicked. Back to games or
locking the hub removes it, stopping playback. No game opens in a new tab.
The iframe uses a responsive 16:9 container and delegates fullscreen, autoplay,
encrypted media and picture-in-picture. The extra Fullscreen control appears
only when the browser exposes the Fullscreen API. Genially's own fullscreen
controls can also work where supported. Browser policies may require a tap for
audio; external links authored inside the presentation remain Genially-controlled.

Test locally via an HTTP server, for example `python3 -m http.server 8000`, then
visit http://localhost:8000/games/. Unlock, open the card, try interactions,
audio and fullscreen, return to the cards, and lock while playing. Repeat on
desktop and a tablet in both orientations. Verify all six passes show the card.
The presentation must remain published/accessible on Genially and needs internet.
