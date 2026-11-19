# i-Matrix 1.5.3: release notes

Build **1.5.3+d6d13c5d**. Based on 1.5.2. A small release with two requested changes. The data format is unchanged (17), so 1.5.0 to 1.5.3 devices share one data file without any conversion.

## 1. Wing details table can be sorted (Layout Matrix Configurator)

Click a column heading to sort the table. First click = ascending (up arrow), second click = descending (down arrow), as in the crop and intercrop variety tables.

| Column | How it sorts |
|---|---|
| Wing name | Text, A to Z, ignoring upper/lower case |
| Prefix | Text with natural order (W2 before W10) |
| Rows | Number |
| Columns | Number |
| Actions | Not sortable |

- Keyboard: focus a heading and press Enter or Space. Touch: tap a heading.
- Ties keep their original order.
- **The sort is only a view.** Your wings stay in their saved order in the data file, on the grid map and on the Farm Map. Nothing is marked as changed and nothing needs saving.
- The sort stays when you add, edit or delete a wing. Edit and Delete act on the right wing in a sorted table.
- It uses the same sorting code as the crop and intercrop tables, so all three behave the same.

## 2. One colour swatch size in the crop and intercrop add forms

In "Add intercrop variety" the colour box was stretched to the full column (256 px wide on a laptop, 375 px on a tablet) while the crop form's swatch is a compact 50 x 36 px. Cause: a rule that made every intercrop input 100% wide also hit the colour box. Both add forms now use exactly the same 50 x 36 px swatch at every screen size. The colour boxes in the tables' edit rows were already identical, and every other field keeps its size.

## What did not change
Only seven places differ from 1.5.2: the version label, one line that attaches the sorter to the wing table, three internal version strings, and a short block of styles. Everything else (the manifest, icons, headers, offline cache list, data format and all other code) is identical.

## Noticed, not changed
The wing tiles in Irrigation Status are ordered by status and then by name using a case-sensitive comparison, so a wing named in lower case (for example "beta Block") is listed after "West Wing". This was not part of the request, so it is untouched.

## Upgrading
1. Upload the contents of the `app` folder over your existing site. **Master admin: keep your own `farm-config.js` in the folder** (the package ships the default one).
2. Devices show "A new version is ready" (or update on their own) and keep their data. 1.5.2 devices keep working with 1.5.3 devices and the shared data file.

## Known limits (unchanged)
- The master key is a convenience lock, not a security boundary.
- The page still allows inline scripts; the known injection paths were closed in 1.5.1.
- Nominatim's usage limits apply to the whole app; `nominatim: false` in `farm-config.js` switches the place-name lookup off.
- Not tested on real devices: see the test report.
