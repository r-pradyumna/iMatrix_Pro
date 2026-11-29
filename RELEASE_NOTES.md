# iMatrix Release Notes (v1.5.7)

## 📌 New Features
- **Multi-Farm Support**: Manage several farms on one device from the 🌾 Farms manager (unlocked with a master key). Each farm has fully isolated data. Verified by `npm run test:e2e`.

## 📌 Improvements
- `farm-config.js` now carries the master key hash (generate with `node tools/make-master-key.js --write "key"`). Without it the Farms button is hidden.
- Fixed: `npm test` failures (bad test imports, ES-module `export` in a classic script). Tests rewritten; added a browser end-to-end test.
- Removed dead `main.js`.
- Improved data synchronization across devices.

## 📌 Bug Fixes
- None in this release.

## 📌 Known Issues
- No critical issues reported.

## 📌 Documentation
- Updated `APP_SUMMARY.md` and `iMatrix_PRD_v1.5.7.md` with multi-farm implementation details.
- Created `Test_Cases.md` for multi-farm functionality validation.
- Added five SPNF five-layer block patterns (`templates/*.imxtemplates`: Mango, Sapota, Coconut, Areca nut, Coffee) with a generator (`npm run build:templates`) and tests (`npm run test:e2e:spnf`). Geometry: 36 ft block at 4.5 ft spacing = 9 lines with the 9th shared; patterns are the 8 × 8 pitch and wings are closed with +1 row / +1 column (8n + 1 nodes). No app code changed.
- Added `templates/iMatrix_Standard_Starter.imxlayout` (new-farm starter: crop + intercrop catalogue, 5 SPNF patterns, 1 starter wing of 17 × 17 = 2 × 2 blocks with shared lines), a validation workbook in `docs/`, and `npm run test:e2e:starter`.
