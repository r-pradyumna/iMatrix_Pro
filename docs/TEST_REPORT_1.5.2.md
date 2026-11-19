# i-Matrix 1.5.2: test report

Build **1.5.2+84fae031**. Chromium (headless, desktop and phone-sized windows, real touch events) driven by Playwright, with simulated weather, PIN, OpenStreetMap, file-picker and Share-sheet responses. Each of the three requests was first checked against the untouched **1.5.1** to confirm the problem, then tested on 1.5.2.

## Result: 288 checks, all pass on the final build

### New in 1.5.2 (161 checks)
| Suite | What it covers | Checks |
|---|---|---|
| Grid scrolling | both scroll bars visible (13 px), box ends on screen at 8 screen sizes (1280x720 to 360x740 phone), wheel scrolls the grid then carries on to the page, wheel outside the box scrolls the page, Shift+wheel sideways, pinned block titles, focus/Tab brings a cell into view, search jumps to the first match with a count, Quick-health row refits the box, small farms show no bars, Farm Map toggle refits, click / hover / Shift-range bulk select still work | 43 |
| Irrigation tiles | summary pills unchanged (labels, counts, order, above the tiles), filters, urgency order, tile content, colours, 4 px weather-style top edge, "Log watering" opens the planner for that wing, live update after logging, date roll-over, 46 wings with "Show all", escaping of wing names, accessibility, phone (2 columns) and wide (1 row) layouts | 29 |
| Reset: dialogs and backup | card position, step 1 text with real counts, three backup states (none / file up to date / file behind), backup copy via file picker, cancel, failure message, iPhone Share sheet, Safari download, step 2 typing rules, safety-copy default, Back, Escape, Tab trap, focus return, dialog above the side panel | 31 |
| Reset: erase effects | complete erase deletes the database and browser storage; nothing writes back (save, page-hide, hidden-tab events fired); linked file byte-identical; real restart with unsaved changes and a linked file (no leave-page prompt); brand-new farm afterwards; Setup opens; safety copy kept and **undo restores everything**; complete erase leaves no copy of the old farm anywhere | 25 |
| Reset: edge cases | backup then erase then **open the backup in the welcome window = full round trip**; older-version copies erased too; same farm open in a second window; safety copy impossible = nothing erased; browser without an app database; double press refused; Enter key | 20 |
| Reset: several farms | resetting farm 2 leaves farm 1 untouched and the farm list intact; resetting farm 1 leaves farm 2 untouched | 13 |

### Regression on 1.5.2 (127 checks)
Security and injection (6), data safety (13), dialogs and UI (13), Farm Map with mouse (14) and touch (9), master key / farms / offline / OpenStreetMap (17), full feature regression (25), upgrade and compatibility (13), PWA package (17). Highlights: an **installed 1.5.1 updates itself to 1.5.2 with its data intact and then opens offline**; a data file saved by 1.5.2 opens in 1.5.1 and the other way round; manifest, icons, installability, precache, headers and the master-key tool are unchanged.

### Bugs the tests found in my own work (fixed before release)
1. Two resets pressed at the same instant both started (now the second is refused).
2. A second window of the same farm could write the old data back after a reset (now it is signalled and stops).
3. The reset dialog first showed "0 wings" because it read the farm size from the wrong variable.
4. The first grid-height constant overran the screen by about 45 px (now computed from the real layout).
5. Wide blocks scrolled in their own strip instead of the main box (now one pair of bars).

## Not verified (needs real devices and networks)
- **Real devices:** Safari on Mac, iPhone and iPad; real Android Chrome. Touch was tested with Chromium touch events, not Safari's engine. Overlay scroll bars on macOS or iOS may look different from the 13 px bars shown in Chromium.
- **Trackpad momentum:** wheel scrolling was simulated; how a real trackpad hands over from the grid to the page at the end of a fling is not verified.
- **Share sheet and file pickers:** simulated; real iCloud, OneDrive and Google Drive behaviour is not verified.
- **Live services** (Open-Meteo, zippopotam.us, Nominatim) were simulated.
- **Hosts:** headers were tested on a local server applying `staticwebapp.config.json`; Netlify, Azure and Cloudflare reading `_headers` was not tested.
