# Games Hub access

Only games/index.html loads the access layer. Individual game files, launch links,
site navigation, and other public sections are unchanged.

- access-config.js: edit the passes array to add/remove passes. Keep IDs unique
  and stable, and passwords uppercase. The supplied passwords have 9 characters;
  they are preserved exactly as requested despite the stated 10-character length.
- access-service.js: validation and localStorage persistence, independent of DOM,
  game metadata, and rendering. All valid passes currently grant the full library.
- access-ui.js and access.css: entry form, visibility, show/hide, and lock control.

Saved access contains only version and passId, never the entered password. Removing
an ID invalidates its sessions. Increment config.version when changing passwords
or when all existing sessions should be invalidated. Sessions have no expiration.
The service boundary can later be replaced with an authentication provider; no
collections, accounts, expiration, or session limits are implemented now.

This is a client-side convenience gate. Configuration is public, saved access can
be forged, and published games remain accessible through direct URLs. Clearing
site data loses access. Storage restrictions/private browsing may prevent access
from surviving browser closure; a storage failure displays a notice.

## Verification

Run `node tests/games-access.test.cjs` from the repository root for service tests.
The implementation environment lacked Node and a browser; equivalent service
checks were run in the tool's JavaScript runtime with mocked localStorage and
passed. Source checks confirmed all four game cards were byte-for-byte unchanged,
all launch targets exist, and individual games/public sections were not modified.

Browser acceptance checks still required on a local HTTP server or GitHub Pages:

1. Test all six passes, mixed case, surrounding spaces, and an incorrect pass.
2. Toggle password visibility and submit using Enter; check error announcement.
3. Refresh, then fully close/reopen the browser: access should persist.
4. Lock Games: storage should clear and the form should return. Check another tab
   and back/forward navigation also reflect the saved state.
5. Launch each of the four games and exercise controls/fullscreen as supported.
6. Visit the homepage and other sections without a Game Pass.
7. Check the form and unlocked library at desktop, tablet, and mobile widths.
