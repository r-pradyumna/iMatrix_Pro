# i-Matrix v1.5.7 — Setup and User Guide

## What is new in 1.5.7
**Log irrigation now supports several wings at once.** The "Wing" field is a multi-select dropdown.
Tick one or more wings (or *Select all wings*), enter the minutes / litres / method / source (or the skip reason), and press **Save entry**.
One separate log entry is saved for every selected wing, so each wing's schedule, "last watered" date, the log table, the audit trail and the CSV export stay correct.
Works for both *Watered* and *Skipped* entries. At least one wing must be selected.

## What is in this folder
| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Offline support (service worker); its version changes with every release |
| `manifest.webmanifest` | Makes the app installable |
| `farm-config.js` | Optional deployment settings (Master access). **If you already have one, keep yours.** |
| `icons/` | App and home-screen icons |

## Update an existing install (GitHub Pages or any HTTPS host)
1. Upload and replace `index.html`, `sw.js` and `farm-config.js` (the files that changed). Replacing the others is optional.
2. Open the app online. A "new version is ready" message appears: tap **Reload now**.
3. The header badge should read **v1.5.7**. Your data is not touched by an update.
4. If it still shows v1.5.6, close every app window or tab and reopen, then check again.

## Fresh install
1. Upload the whole folder to an HTTPS host, keeping the `icons` folder as is. (`file://` or plain `http://` will not install or work offline.)
2. Open the address once online.
3. Install: **Chrome / Edge** use the install icon in the address bar. **iPhone / iPad** use Share, then Add to Home Screen. **Mac Safari** use File, then Add to Dock. **Android Chrome** use Menu, then Install app.

## Using the multi-select wing dropdown
1. Open **Irrigation** in the side menu, then press **Log watering** (top of Wing schedules, or on a wing's own card).
2. Press the **Wings** box. Tick the wings, or tick **Select all wings**. Press **Done**, or click anywhere outside the list.
3. Fill in the details and press **Save entry**.
- Keyboard: Down Arrow opens the list; Space ticks a wing; Esc closes the list.
- The button text shows the choice: a wing name, two names, "3 of 5 wings selected" or "All wings (5)".
- Minutes and litres are recorded **for each wing**. Five wings at 45 min = five entries of 45 min.

## Using several farms
1. Press **🔑** in the header (next to Setup), enter the master key, press **Unlock**. Tick *Keep unlocked for 12 hours* if you like.
2. The button becomes **🌾 Farms**. Type a name and press **Add farm**: the app reloads into the new empty farm.
3. Use **Open** to switch farms, edit a name to rename it, **Remove** to delete a farm and its data (save its data file first).
4. Each farm has its own data and data file. Switching reloads the app.
- To change the master key: `node tools/make-master-key.js --write "new key"`, then deploy `farm-config.js` and `sw.js`/`index.html` with a bumped version.
- Keep the master key private. Anyone who knows it can add or remove farms on their own device.

## Ready-made SPNF block patterns
The `templates/` folder holds five SPNF five-layer block patterns (Mango, Sapota, Coconut, Areca nut, Coffee) for a 36 × 36 ft block at **4.5 ft spacing** (9 planting lines, the 9th shared with the next block). For a new farm: Start new → Layout Matrix → Import file… → `iMatrix_Standard_Starter.imxlayout`. When filling your own wings, add **1 extra row and 1 extra column** to close the far shared edge (a wing is 8 × blocks + 1 nodes per side). See `docs/SPNF_TEMPLATES.md` for the geometry, layouts, sources and caveats.

## Back up your data
Data File panel: link a data file and save after each work session. To move to another device, open the same file there. Save on the old device first and use one device at a time.
