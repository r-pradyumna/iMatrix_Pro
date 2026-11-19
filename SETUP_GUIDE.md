# i-Matrix 1.5.0

Start with `INSTALL.md`, then use the in-app **Setup & Guide** (button under the app name).

## One app for every farm
- **Setup checklist and user guide** inside the app (progress, standard parameters, install help).
- **Matrix Designer** (Layout Matrix): design one block (default 9 x 9, up to 30 x 30) with crops and intercrops, set plant spacing in feet or metres, then **fill a wing with blocks**. Extra rows/columns handle uneven edges.
- **Layout templates** (Layout Matrix > Farm profile): **Export layout** saves your wings, block patterns, map positions and photo as a `.imxlayout` file. **Import** loads one into another farm or device. Import replaces all wings (a restore point is saved first).
- **Farm Map** with the farm photo, wing positions, cell taps and corner editing.
- Data format 17 (older files open normally; update all devices before saving the shared file).

## Starting a new farm
The app starts clean. The setup checklist opens on first run: name the farm, set spacing, set the weather location, design the block pattern, fill the wings (or import a layout template), add the photo, set irrigation, link a data file.

## Several farms and the master key (master admin only)
- The app can hold several farms on one device, each with its **own data, data file and settings**. Farm owners never see this: it only exists in a deployment whose `farm-config.js` contains a master key fingerprint.
- **One-time setup for you:** open `iMatrix-Master-Key-Tool.html` (a separate file, keep it private), type a long passphrase (12+ characters), copy the text it produces into a file named `farm-config.js`, and upload that file to **your own** deployment, replacing the one in this folder. Never put it in copies you give to owners.
- A **key button** then appears under the app name. Enter the passphrase to unlock; a **Farms** button replaces it. Use it to open a farm, rename it, **add a new clean farm** (the setup checklist opens for it), remove a farm, or find farms already on the device.
- Switching reloads the app and opens the other farm. Your existing farm becomes Farm 1 with nothing to migrate.
- Hand a farm to its owner by saving its data file (Backup panel) or exporting its layout (Farm profile).
- The passphrase cannot be recovered. If you forget it, create a new fingerprint with the tool and replace `farm-config.js`.
- Owners who self-host get the empty `farm-config.js`, so they have no master access.
