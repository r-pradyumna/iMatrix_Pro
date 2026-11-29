# iMatrix App Summary

## 📌 Overview
i-Matrix is a **Progressive Web App (PWA)** for farm asset, crop, and harvest management. It supports **offline-first operation**, **multi-wing irrigation logging**, and **installable PWA features**. Below is a structured summary of its components.

## 🖼️ Screens
| Screen | Description |
|--------|-------------|
| **Home** | Dashboard with quick access to key features (e.g., irrigation logs, crop schedules). |
| **Irrigation** | Log watering entries for multiple wings, view schedules, and track last watered dates. |
| **Assets** | Manage farm assets (e.g., equipment, irrigation systems). |
| **Crops** | Track crop growth stages, planting dates, and harvest readiness. |
| **Harvest** | Record harvest activities, yields, and post-harvest processing. |
| **Settings** | Configure app preferences, data backup, and PWA installation options. |

## 🧠 Key Features
1. **Multi-Select Wing Logging**:
   - Log irrigation for multiple wings simultaneously.
   - Save separate entries for each selected wing.
2. **Offline Support**:
   - Works offline via service worker caching.
   - Syncs data when online.
3. **Installable PWA**:
   - Add to home screen for mobile/desktop use.
4. **Data Backup**:
   - Export irrigation logs to CSV.
   - Save data files for cross-device sync.
5. **Multi-Farm Support**:
   - Master key unlocks a **🌾 Farms** manager in the header (🔑 button until unlocked); farms are added, opened, renamed and removed there.
   - Each farm has its own wings, crops, logs and data file.
   - Data is isolated per farm: every storage key and the IndexedDB database carry the farm's id suffix.
6. **Role-Based Access Control (RBAC)**:
   - `master` access for advanced settings (via `farm-config.js`).

## 📁 File Responsibilities
| File | Purpose |
|------|--------|
| `index.html` | Main app HTML file; loads all components. |
| `sw.js` | Service worker for offline caching and background sync. |
| `manifest.webmanifest` | PWA manifest for installability and metadata. |
| `farm-config.js` | Deployment settings (e.g., `master` access control). |
| `icons/` | App icons (maskable and standard for PWA installation). |

## 📊 Data Structure
- **Irrigation Logs**:
  - Stored locally (likely `IndexedDB` or `localStorage`).
  - Fields: wing IDs, watered/skipped status, time, method, source, notes.
- **Wing Schedules**:
  - Track last watered dates and irrigation intervals.
- **Data Files**:
  - CSV exports of irrigation logs for backup/migration.
- **Farm Data**:
  - Each farm lives in its own browser storage namespace (no shared tables, no `farm_id` column).

## 🛠️ Future Enhancements
- Add **push notifications** for irrigation reminders.
- Implement **background sync** for unsaved logs.
- Expand **crop analytics** with growth tracking metrics.
- Enhance **security** for `farm-config.js` (e.g., encryption).

---
*Last Updated: 20/11/2026*