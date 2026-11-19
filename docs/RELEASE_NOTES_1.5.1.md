# i-Matrix 1.5.1: release notes

Build **1.5.1+8f00a3b8**. Based on your 1.5.0. Data format is unchanged (17), so files move freely between 1.5.0 and 1.5.1 devices during the roll-out.

## Fixed (from the 1.5.0 review)

| # | Issue in 1.5.0 | Fix in 1.5.1 |
|---|---|---|
| 1 | **A farm-map photo field with injected markup ran script** (layout template, data file, backup or stored data) | The photo must now be strict base64 JPEG in four places (validator, data upgrade, layout parser, map drawing) and is attached to the map as an element, never pasted into markup. |
| 1b | **Found while fixing:** a template ID such as `t"><img onerror=...>` also ran script in the Matrix Designer | Template IDs are limited to letters, digits, `_` and `-`, kept unique, and escaped on output. |
| 2 | **"Fill a wing with blocks" could delete nodes, orphan harvest records and leave a file that would not re-open; no restore point; masks silently cleared** | A restore point is saved first. Nodes that a harvest record or an intercrop host refers to are kept (hidden), never deleted. The landscape mask is kept when the size is unchanged. The confirm text and audit entry say exactly what happens. |
| 2b | **Layout import** rolled back with a cryptic message and (when it worked) erased irrigation history | Import keeps harvest, ledger and irrigation history and the same node safety; the failure message is explained. |
| 3 | **A missing `farm-config.js` silently broke offline install** | The service worker treats it as optional; the hosting config no longer rewrites a missing file to the app page; the page has a built-in default. |
| 4 | **The welcome dialog was hidden behind Setup; Setup reopened on every launch for farms without a name** | Setup opens only for a brand-new farm, only after the welcome dialog is answered. Existing and upgraded farms are never interrupted. A farm added by the master key now gets its setup checklist, as documented. |
| 5 | **The Farm Map swallowed the mouse wheel and one-finger swipes** (page could not scroll over it) | Scrolling passes through. **Ctrl/Cmd + scroll or pinch zooms**; a **Move** button lets one finger drag the map; edit mode takes the touch. A hint explains it. The map is a little shorter on phones. |
| 6 | **Master key lock-out could be reset by clearing one browser entry; fingerprint cost** | The lock-out is also remembered in memory; the key tool uses 600,000 rounds (old fingerprints still work); the farm registry is sanitised. See "What the master key is" below. |
| 7 | **OpenStreetMap place-name lookup sent no identifying Referer, repeated failures, one shared cache** | The request sends the site address as Referer (as Nominatim's policy requires), caches per farm, retries a failure at most once a day, shows the OSM attribution, and can be switched off with `nominatim: false` in `farm-config.js`. |

Smaller items: storage alert no longer appears while the app database works; the version is visible in the header; wings called B1 to B9 are labelled on the map; Setup and Farms dialogs close with Escape and handle focus; confirm and alert boxes now appear above every dialog (the Remove-farm confirmation was hidden behind the Farms dialog); a confirm box starts on Cancel and Escape cancels it; `validateState` no longer changes what it checks.

## Found during testing and fixed

- **Data-loss bug:** if the browser-storage copy could not be written (for example a large farm photo, or several farms), the next restart loaded the **older** copy and overwrote the newer app-database copy. The newest copy now always wins and an older copy is never left behind.

## Upgrading

1. Upload the contents of the `app` folder over your existing site. **Master admin: put your own `farm-config.js` in the folder first** (Netlify Drop replaces the whole site).
2. Devices show "A new version is ready" (or update by themselves within seconds of opening) and keep their data.
3. 1.5.0 and 1.5.1 devices can share one data file.

## What the master key is (and is not)

It is a **convenience lock** that keeps owners out of the multi-farm tools. It is **not a security boundary**: the fingerprint is public in `farm-config.js` and anyone with developer tools on the device can bypass it.

## Known limits

- The page still allows inline scripts (`'unsafe-inline'`); the known injection paths are closed and a fuzz test over 28 rendered fields finds none, but a policy without inline scripts would need a larger rewrite.
- Nominatim's policy sets a maximum of 1 request per second for the whole application, summed over all users, and asks apps to be switchable without a software update. For a handful of farms this is fine; for a large number, use `nominatim: false` or run your own proxy.
- Not tested on real devices (see the test report).
