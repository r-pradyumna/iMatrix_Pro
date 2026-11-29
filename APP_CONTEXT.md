# i-Matrix App Context Document

## 📌 Overview
i-Matrix is a Progressive Web App (PWA) designed for farm asset, crop, and irrigation management. It supports offline-first operation, multi-wing irrigation logging, and installable PWA features. The app focuses on streamlining farm operations, tracking irrigation schedules, and managing crop data.

## 📦 Key Features
- **Offline Support**: Works without internet via service workers (`sw.js`).
- **Multi-Wing Irrigation Logging**: Log watering entries for multiple wings simultaneously.
- **Installable PWA**: Available via `manifest.webmanifest`.
- **Data Backup & Sync**: Cross-device data synchronization.
- **Multi-Farm Support**: Several farms on one device, each with its own data, data file and settings. Protected by a master key.

## 📦 Current State
- **Done**: Updated `APP_SUMMARY.md` with refined structure and content.
- **In Progress**: None.
- **Blocked**: None.

## 🔍 Codebase Analysis
### 🌾 Farm Support
- **Current State**: Implemented in `index.html` (script `app-v15-js`). A farm registry (`imxFarms` in localStorage) tracks the farms. The active farm sets `window.IMX_NS` (`''` for farm 1, `-<id>` for others), which suffixes every storage key and the IndexedDB name, so farms never share data. Switching reloads the app. The Farms manager (add / open / rename / remove / find farms on this device) appears after the master key is entered.
- **Files**: `index.html` (logic), `farm-config.js` (master key), `tools/make-master-key.js` (key generator), `e2e/multi-farm.e2e.js` (browser test).

### 🎯 Access Control
- **Current State**: `master` access (key hash in `farm-config.js`) unlocks the Farms manager. Within a farm there is an optional Owner/PIN mode.
- **Files**: `APP_SUMMARY.md`, `index.html`.

### 📁 File Responsibilities
- `APP_SUMMARY.md`: App structure, screens, and key features.
- `README-SETUP-AND-USER-GUIDE.md`: Setup instructions and user guide.
- `farm-config.js`: Farm configuration and master access settings.
- `manifest.webmanifest`: PWA installability.
- `sw.js`: Offline support.

## 🚀 Next Steps
1. (Done) Multi-farm support.
2. Define role-based access control (RBAC) for `master admin`, `owner`, and `user`.
3. Update `APP_SUMMARY.md` and PRD to reflect new features.
4. Create user manuals, release notes, and test documents.

## 📁 File Structure
- `APP_SUMMARY.md`: App structure and features.
- `README-SETUP-AND-USER-GUIDE.md`: Setup and user guide.
- `farm-config.js`: Farm configuration.
- `manifest.webmanifest`: PWA manifest.
- `sw.js`: Service worker for offline support.
- `docs/`: Contains PRD, user manuals, and test documents.

## 📄 Documentation Updates
- **PRD**: Updated from PDF to markdown (`iMatrix_PRD_v1.5.7.md`) to include multi-farm features.
- **Test Cases**: Documented in `Test_Cases.md`.
- **User Manual**: Enhanced in `README-SETUP-AND-USER-GUIDE.md`.
- **Release Notes**: Created in `RELEASE_NOTES.md`.

## 📌 Notes
- Avoid direct PDF edits; use markdown for documentation updates.
- Multi-farm support and role-based access require backend/frontend code changes.

## 📌 Confirmation Requests
- **Multiple Farms**: Supported (see Farm Support above).
- **Access Rights**: `master` key hash in `farm-config.js` unlocks the Farms manager.

## 📌 Future Enhancements
- Crop analytics and security enhancements (outlined in "Future Enhancements" section of `APP_SUMMARY.md`).
- Role-based access control (RBAC) implementation.

## 📌 File Creation Summary
- Created: `APP_CONTEXT.md`, `RELEASE_NOTES.md`, `TEMPLATES_AND_WINGS_GUIDE.md`, `TEST_REPORT.md`, `Test_Cases.md`, `iMatrix_PRD_v1.5.7.md`.

