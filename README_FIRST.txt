i-Matrix 1.5.2
==============

  app/                   Upload THIS folder to your web host (see docs/INSTALL.md).
  docs/                  INSTALL.md, SETUP_GUIDE.md, RELEASE_NOTES_1.5.2.md, TEST_REPORT_1.5.2.md
  master-admin-only/     The master-key tool. Keep private. Never give it to farm owners.

New in 1.5.2: Reset this farm (with a backup step), Irrigation Status as tiles,
and an Interactive Grid Map with its own vertical + horizontal scroll bars.

If you are the master admin: before uploading, put YOUR farm-config.js into the app folder
(replace the default one). A host that replaces the whole site (for example Netlify Drop) would
otherwise remove your master key.

Version: 1.5.2+84fae031
