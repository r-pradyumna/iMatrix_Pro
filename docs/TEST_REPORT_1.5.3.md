# i-Matrix 1.5.3: test report

Build **1.5.3+d6d13c5d**. Chromium (headless, desktop and phone-sized windows, real touch events) driven by Playwright, with simulated weather, PIN, OpenStreetMap and file-picker responses. Both requests were first checked against the untouched **1.5.2** to confirm the problem, then tested on 1.5.3.

## Result: 134 checks, all pass on the final package (tested from the unzipped files)

| Suite | What it covers | Checks |
|---|---|---|
| Wing table sorting | headings sortable and keyboard-focusable; Actions not sortable; text sort A to Z ignoring case; descending; natural prefix order (W2 before W10); numeric Rows and Columns; arrows and `aria-sort` state; only one heading marked; ties keep their original order; Enter and Space keys (page does not scroll); saved wing order and grid order unchanged; data not marked changed; sort survives adding a wing; Edit and Delete act on the right wing in a sorted table; hostile wing names shown as text; panel closed and reopened; 62 wings; phone tap | 38 |
| Colour swatch | crop and intercrop add-form swatches identical (size, padding, border, radius, colour, cursor, alignment) at 1920x1080, 1366x860, 1024x768, 820x1180, 390x844 and 360x740; other fields keep their sizes; chosen colours are saved and shown for both forms; edit-row swatches identical; no duplicate ids | 37 |
| Regression | all 9 menu panels, harvest, ledger, jeevamrutha, checklist, add and remove wing, crop and intercrop varieties, crop table sort, grid bulk / quick / inspector modes, grid search, CSV export, 10-day weather with warnings, irrigation tiles, Matrix Designer, Farm Map, layout export and re-import, data file save and Ctrl+S, Reset card, CSP, phone layout | 26 |
| Upgrade and compatibility | a 1.5.2 data file opens in 1.5.3 and a 1.5.3 file opens in 1.5.2; an installed 1.5.2 updates itself to 1.5.3 keeping its data, replaces its cache, works offline, and sorts offline | 13 |
| PWA package and security | manifest, 5 icons, installability, offline cache list, version consistency, headers and policy, offline start and launcher shortcut, package contents; injected map-photo markup rejected; hostile wing names cannot run script | 20 |

**Confirming the problems on 1.5.2 first (not counted above):** the wing table had no sortable headings and clicking "Wing name" changed nothing (2 checks); the intercrop swatch was 256 px wide against the crop swatch's 50 px (375 px on a tablet, 145 px on a small phone) at all six screen sizes (6 checks).

**Change check:** a line-by-line comparison with 1.5.2 shows exactly seven changed places (the version label, the line that attaches the sorter, three internal version strings and the style block). The manifest, headers, config, robots file and all icons are byte-identical, and `sw.js` differs only in its version.

## Not verified (needs real devices and networks)
- Safari on Mac, iPhone and iPad, and real Android Chrome. Touch was tested with Chromium touch events, not Safari's engine.
- Live Open-Meteo, zippopotam.us and Nominatim services (simulated).
- Real iCloud, OneDrive and Google Drive file behaviour.
- Netlify, Azure and Cloudflare applying the `_headers` file (tested on a local server that applies `staticwebapp.config.json`).
- The native colour-picker pop-up differs between browsers; only the size of the swatch box was changed.
