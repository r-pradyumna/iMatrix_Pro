## i-Matrix 1.5.3

Start with INSTALL.md, then use the in-app **Setup & Guide** (button under the app name).
The app version is shown next to the name in the header (and under Data File > App status).

### What is new in 1.5.3

**Sortable wing table (Layout Matrix > Layout Matrix Configurator).** Click a column heading in the wing details table to sort it:
- **Wing name** and **Prefix** sort A to Z, ignoring upper/lower case. Prefixes sort naturally (W2 before W10).
- **Rows** and **Columns** sort as numbers (3, 5, 12, not 12 before 3).
- The first click sorts **ascending** (up arrow); click again for **descending** (down arrow). Clicking another heading starts again at ascending. The **Actions** heading does not sort.
- Works with the keyboard (focus a heading, press Enter or Space) and by touch.
- Wings with equal values keep their original order. The sort is **only a view**: it never changes the order of your wings in the data file, on the grid or on the map. It stays in place when you add, edit or delete a wing, and while the app is open.
- Edit and Delete always act on the wing in that row, whatever the sort.

**Same colour swatch in both add forms (Crop & Intercrop Varieties).** The colour box in "Add intercrop variety" was stretched across the whole form. It is now the same compact swatch as in "Add variety with settings".

### What was new in 1.5.2

**Reset this farm** (Data File panel, last card). Erases this farm from this device and restarts the app as a new, empty farm.
1. **Back up first.** The first window lists what will be erased and shows your backup status. **Save a backup copy...** writes a complete backup file (a normal i-Matrix data file named `iMatrix-Backup-<farm>-<date>.json`) through the same file picker, Share sheet (iPhone/iPad) or download (Safari on Mac) that your data file uses. It does not link the device to that file. If your data file is already up to date the window says so and **Continue** is the main button; otherwise it warns and the main button stays on **Save a backup copy...**.
2. **Type RESET** to confirm. A box lets you **keep a safety copy** on this device (Data File > Restore points > "Before reset") so you can undo. It is ticked by default when you skipped the backup, and unticked after a backup (a complete erase).
3. The app restarts. You see the welcome window like on a new install: **Open data file...** (pick your backup to get everything back) or **Start new** (the Setup checklist opens).

What it does and does not touch:
- Erases: all records, layout, photo and map positions, weather location, irrigation, settings, checklist progress, restore points (unless you keep the safety copy), and the **link** to your data file.
- Does **not** touch: your data file and backup files, other farms on this device (with the master key, each farm has its own storage), or the app itself.
- If the same farm is open in another window or tab, that window is told, stops writing and reloads, so it cannot put the old data back.
- A reset on a device that still holds older-version copies of the data erases those too, so they cannot "migrate" back.

**Interactive Grid Map scrolls inside its own box.** The grid now has **both a vertical and a horizontal scroll bar** and a height that fits your screen, so the title, view switch, layout selector, **search box** and legend stay on screen while you move around a big farm.
- Wheel or swipe over the grid scrolls the grid first; at its end the scroll carries on to the page. Shift + wheel scrolls sideways.
- The block name stays pinned at the top while you scroll through that block.
- **Search** jumps to the first match, shows how many cells match ("12 matches"), and still dims the rest.
- If the whole farm fits on your screen no scroll bars appear at all and the wheel simply scrolls the page, as before.
- The box re-fits when you resize the window, rotate the phone, or open the Quick-health options.

**Irrigation Status is now tiles** like the 10-day weather strip: one tile per block with its name, a colour-coded drop (red overdue, orange due today, yellow tomorrow, green later, grey paused/not started), the status, when it was last watered, its watering plan and a **Log watering** button. The summary above the tiles is unchanged: **Needs water / Tomorrow / Later / Paused / All** with counts; tap one to filter. With many blocks the first 18 are shown with a **Show all N wings** button.

### One app for every farm
- **Setup checklist and user guide** inside the app (progress, standard parameters, install help).
- **Matrix Designer** (Layout Matrix): design one block (default 9 x 9, up to 30 x 30) with crops and intercrops, set plant spacing in feet or metres, then **fill a wing with blocks**. Extra rows/columns handle uneven edges.
- **Layout templates** (Layout Matrix > Farm profile): **Export layout** saves your wings, block patterns, map positions and photo as a .imxlayout file. **Import** loads one into another farm or device.
- **Farm Map** with the farm photo, wing positions, cell taps and corner editing.
- Data format 17 (unchanged in 1.5.3; files move freely between 1.5.0, 1.5.1, 1.5.2 and 1.5.3 devices).

### What the layout tools do to your records (1.5.1)
- **Fill a wing with blocks** and **Import a layout** always save a **restore point first** (Data File > Restore points).
- Nodes outside a smaller wing are deleted **unless a harvest record or an intercrop host refers to them**; those are kept (hidden) so no harvest history is ever orphaned.
- A wing's **landscape mask** is kept when the size does not change, and reset (with a message) when it does.
- Importing a layout replaces the wings and their node records. **Harvest, ledger and irrigation history are kept.**

### Using the Farm Map
- **Computer:** scroll normally; the page scrolls even over the map. **Hold Ctrl (or Cmd) and scroll**, or pinch on a trackpad, to zoom. Drag to pan. The + / - / home buttons also work.
- **Phone/tablet:** a one-finger swipe scrolls the page, two fingers pinch-zoom the map. Press the **Move** button (the cross arrows) when you want one finger to drag the map. While you edit the layout the map takes the touch so corners can be dragged.

### Starting a new farm
The app opens with a small **sample layout** (a North and a West wing and ten pre-set crops) so the screen is never empty. For a brand-new farm the setup checklist opens right after the welcome window: name the farm, set spacing, set the weather location, design the block pattern, fill the wings (or import a layout template), add the photo, set irrigation, link a data file. Existing farms (including upgrades) are never interrupted by the checklist; use the **Setup** button to open it on purpose.

### Weather place names and what leaves your device
- Forecasts come from **Open-Meteo**; PIN/ZIP lookups from **zippopotam.us** and the Open-Meteo geocoder.
- When you enter **custom coordinates**, the app asks **OpenStreetMap Nominatim** once for a place name and keeps it on the device (attribution: (c) OpenStreetMap contributors). That request carries your site address as the Referer, as Nominatim's usage policy requires; a failed lookup is retried at most once a day.
- **To switch the place-name lookup off** (for example at OpenStreetMap's request, or for a large deployment), add `nominatim: false` to `farm-config.js`: `window.IMX_CONFIG = { master: null, nominatim: false };`. Nothing else changes.
- No analytics, adverts or accounts. The only addresses the app may contact are api.open-meteo.com, geocoding-api.open-meteo.com, api.zippopotam.us and nominatim.openstreetmap.org.

### Several farms and the master key (master admin only)
- The app can hold several farms on one device, each with its **own data, data file and settings**. Farm owners never see this: it only exists in a deployment whose farm-config.js contains a master key fingerprint.
- **One-time setup for you:** open `master-admin-only/iMatrix-Master-Key-Tool.html` (keep it private; open it from an https address), type a long passphrase (12+ characters), copy the text it produces into a file named farm-config.js, and upload that file to **your own** deployment. Never put it in copies you give to owners. (1.5.1 makes the fingerprint 600,000 rounds slower to guess; older fingerprints keep working.)
- A **key button** then appears under the app name. Enter the passphrase to unlock; a **Farms** button replaces it. Use it to open a farm, rename it, **add a new clean farm** (its welcome window and setup checklist open for it), remove a farm, or find farms already on the device.
- Switching reloads the app and opens the other farm. Your existing farm becomes Farm 1 with nothing to migrate.
- Hand a farm to its owner by saving its data file (Data File panel) or exporting its layout (Farm profile).
- The passphrase cannot be recovered. If you forget it, create a new fingerprint with the tool and replace farm-config.js.
- **Be clear about what this is:** it is a convenience lock that keeps farm owners out of the multi-farm tools. It is **not a security boundary**: the fingerprint is public in farm-config.js, and anyone with browser developer tools on that device can bypass the lock (three wrong guesses cause a short delay that survives clearing the counter, but not a determined attacker). Do not treat it as protecting data; the data sits on the device in any case.
- Owners who self-host get the default farm-config.js, so they have no master access.

### Known limits
- The page still allows inline scripts (`'unsafe-inline'`) because the app is built from inline code. 1.5.1 closes the injection paths found in review (map photo, template ids) and a fuzz test over 28 rendered fields finds none; removing inline scripts entirely would need a larger rewrite.
- Keep each farm's browser-storage copy in mind: farm photos are stored inside the data (about 1 MB each). The app database (IndexedDB) is the main store and is not limited like browser storage; 1.5.1 no longer shows a storage alert while it is working.
