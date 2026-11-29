// Unit tests for farm-config.js (deployment settings + master access block).
// The multi-farm behaviour itself runs in the browser: see e2e/multi-farm.e2e.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const file = path.join(__dirname, '..', 'farm-config.js');
const src = fs.readFileSync(file, 'utf8');

function load() {
  jest.resetModules();
  delete globalThis.IMX_CONFIG;
  return require('../farm-config');
}

test('farm-config.js is a classic script (no ES module syntax, since index.html loads it with <script>)', () => {
  expect(src).not.toMatch(/^\s*(export|import)\s/m);
});

test('sets window.IMX_CONFIG and keeps an existing one', () => {
  const cfg = load();
  expect(globalThis.IMX_CONFIG).toBe(cfg);
  globalThis.IMX_CONFIG = { master: null, custom: true };
  jest.resetModules();
  require('../farm-config');
  expect(globalThis.IMX_CONFIG.custom).toBe(true);
});

test('master block, when present, matches what index.html accepts', () => {
  const { master } = load();
  if (master === null) return; // single-farm deployment is valid
  expect(master.v).toBe(1);
  expect(typeof master.salt).toBe('string');
  expect(typeof master.hash).toBe('string');
  expect(master.iter).toBeGreaterThanOrEqual(100000);
  expect(Buffer.from(master.salt, 'base64').length).toBeGreaterThanOrEqual(16);
  expect(Buffer.from(master.hash, 'base64').length).toBe(32);
});

test('tools/make-master-key.js produces a verifiable block', () => {
  const { execFileSync } = require('child_process');
  const out = execFileSync('node', [path.join(__dirname, '..', 'tools', 'make-master-key.js'), 'correct horse battery']).toString();
  const m = /salt: '([^']+)', hash: '([^']+)', iter: (\d+)/.exec(out);
  expect(m).not.toBeNull();
  const h = crypto.pbkdf2Sync('correct horse battery', Buffer.from(m[1], 'base64'), +m[3], 32, 'sha256');
  expect(h.toString('base64')).toBe(m[2]);
});
