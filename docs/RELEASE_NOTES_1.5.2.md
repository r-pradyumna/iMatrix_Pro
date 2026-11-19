# i-Matrix 1.5.2: release notes

Build **1.5.2+84fae031**. Based on 1.5.1. The data format is unchanged (17), so 1.5.0, 1.5.1 and 1.5.2 devices share one data file without any conversion.

## 1. Reset this farm (new)

Data File panel > **Reset this farm...** (a red card at the bottom).
- **Step 1, back up:** lists what will be erased (wings, positions, harvest, ledger and irrigation entries, weather, photo, settings, the data-file link) and what is not touched. **Save a backup copy...** writes a complete backup (through the file picker on Windows/Mac Chrome and Edge, the Share sheet on iPhone/iPad, a download in Safari). If your data file is already up to date it says so; if it is behind it warns you.
- **Step 2, confirm:** type **RESET**. Optional **safety copy** kept under Restore points so the reset can be undone (ticked by default when no backup was taken).
- **Result:** the app restarts as a brand-new farm (welcome window, then the Setup checklist). Open your backup in the welcome window to get everything back.
- **Safe by design:** the linked data file is never touched and is unlinked (so a later Save cannot overwrite it); nothing can write the old data back after the wipe; other farms on the device are untouched; a second window of the same farm is told to stop and reload; older-version copies of the data are removed too; if a safety copy cannot be stored, **nothing is erased**.

## 2. Irrigation Status as tiles (changed)

One tile per block, in the same style as the 10-day weather strip: block name and code, a colour-coded drop, the status (Overdue N d, Due today, Tomorrow, Next date, Paused, Not started), when it was last watered, its plan (every N days, minutes) and a **Log watering** button. The **summary pills (Needs water, Tomorrow, Later, Paused, All, with counts) are unchanged** and still filter the tiles. Tiles wrap to the screen (2 per row on a phone); with more than 18 blocks a **Show all N wings** button reveals the rest.

## 3. Interactive Grid Map scroll bars (changed)

The grid is now one scroll box with **vertical and horizontal scroll bars**, sized to fit the screen (computed from the real layout, so it also adapts to the Quick-health row, phones with a bottom menu bar and rotation). The title, view switch, layout selector, **search** and legend stay on screen while you scroll the grid. Also:
- Block names stay pinned while you scroll through a block.
- **Search jumps to the first match** and shows a match count.
- Wide blocks scroll sideways in the same box (one pair of bars, not one per block).
- If the farm fits on screen there are no scroll bars and the wheel scrolls the page, as before.
- When the wheel reaches the end of the grid it carries on to the page.

Background: in 1.5.1 the grid had no vertical scrolling at all, so on a big farm you had to scroll the whole page past the grid and lost the search box. (The 1.2 fix for a "swallowed" mouse wheel is preserved: that was a hidden 10 px scroll box; this one is deliberate, has visible bars and is only as tall as needed.)

## Found and fixed during testing
- Pressing reset twice at the same instant could start two erases; the second is now refused.
- A second window of the same farm could have written the old data back after a reset; it is now signalled and stops.
- The first draft of the reset dialog read the farm size from the wrong variable (showed "0 wings"); caught by checking the dialog text against real counts.

## Upgrading
1. Upload the contents of the `app` folder over your existing site. **Master admin: keep your own `farm-config.js` in the folder** (the package ships the default one).
2. Devices show "A new version is ready" (or update on their own) and keep their data. 1.5.1 devices keep working with 1.5.2 devices and the shared data file.

## Known limits (unchanged)
- The master key is a convenience lock, not a security boundary.
- The page still allows inline scripts; the known injection paths were closed in 1.5.1.
- Nominatim's usage limits apply to the whole app; `nominatim: false` in `farm-config.js` switches the place-name lookup off.
- Not tested on real devices: see the test report.
