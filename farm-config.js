// farm-config.js — deployment settings for i-Matrix (v1.5.7)
//
// Loaded by index.html as a plain <script>, so do NOT use `export` here.
// Multi-farm support itself lives in index.html. This file only decides who may
// manage farms: when `master` is set, a 🔑 button appears in the header; after the
// master key is entered it becomes "🌾 Farms" (add / open / rename / remove farms).
// When `master` is null, the app runs as a normal single-farm app.
//
// To change the master key, run:   node tools/make-master-key.js --write "new key"
(function (root) {
  'use strict';
  var config = {
    master: { v: 1, salt: 'QNlsJaGD2qZoeGdXdWfHxA==', hash: '2Ejij9rEluWFPmbNNG3ipPvG02hGmnu/+lIabPentJY=', iter: 310000 },
    // nominatim: false,   // uncomment to switch off the PIN/place lookup
  };
  root.IMX_CONFIG = root.IMX_CONFIG || config;
  if (typeof module !== 'undefined' && module.exports) module.exports = config;
})(typeof window !== 'undefined' ? window : globalThis);
