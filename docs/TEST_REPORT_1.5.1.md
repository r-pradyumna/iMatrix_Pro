# i-Matrix 1.5.1: test report

Build **1.5.1+8f00a3b8**. Chromium (headless, desktop and phone-sized windows, real touch events) driven by Playwright, with simulated weather, PIN, OpenStreetMap and file-system responses. Every check was written first as "expected-good" behaviour and **run against the untouched 1.5.0 to confirm the problem, then against 1.5.1**.

## Result: 127 checks, all pass on the final build

| Suite | What it covers | 1.5.0 | 1.5.1 |
|---|---|---|---|
| Security | map photo injection (4 paths), template-id injection, fuzz of 28 rendered fields | 1 / 6 | **6 / 6** |
| Data safety | fill-a-wing, layout import, restore point, masks, validator, full browser-storage copy | 4 / 13 | **13 / 13** |
| Dialogs and UI | welcome vs Setup, auto-open rule, layering of confirm/notice, Escape, focus, version label, map labels | 2 / 13 | **13 / 13** |
| Farm Map input (mouse) | wheel scroll, Ctrl+wheel zoom, drag, buttons, edit handles, tap a cell, touch-action | 8 / 14 | **14 / 14** |
| Farm Map input (touch) | pinch zoom, Move toggle, scroll-through, tap | not applicable | **9 / 9** |
| Master key, farms, offline, OpenStreetMap | lock-out, key tool, farm manager, missing config file, Referer, hosting config | 9 / 16 | **17 / 17** |
| Regression | all 9 menu panels, harvest, ledger, jeevamrutha, checklist, wings, crops, grid modes, inspector, weather, irrigation, designer, map, layout round trip, data file, backup, phone layout | 24 / 25 | **25 / 25** |
| Compatibility and upgrade | 1.5.0 file in 1.5.1 and back, in-place update of an installed 1.5.0, offline after update, confirm-box keyboard | not applicable | **13 / 13** |
| PWA package | manifest, 5 icons, installability, precache completeness, version consistency, security headers, offline start, launcher shortcut, package contents | not applicable | **17 / 17** |

The one regression check that differs on 1.5.0 (R18) is the irrigation history that the old layout import erased, i.e. one of the fixes. Everything else behaves the same on both versions.

## Not verified (needs real devices and networks)

- **Real devices:** Safari on Mac, iPhone and iPad; real Android Chrome; real trackpad pinch. Touch behaviour was tested with Chromium's touch events, not Safari's engine.
- **Live services:** Open-Meteo, zippopotam.us and OpenStreetMap Nominatim (the sandbox has no internet; they were simulated). Whether Nominatim accepts the site-address Referer from your host cannot be proven here.
- **Cloud folders:** iCloud, OneDrive and Google Drive file behaviour.
- **Hosts:** the headers were tested on a local server that applies your `staticwebapp.config.json`; Netlify, Azure and Cloudflare reading `_headers` was not tested.
- **Inline scripts** are still permitted by the page policy (see release notes).
