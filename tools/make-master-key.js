#!/usr/bin/env node
// Generates the master-access block for farm-config.js
// (PBKDF2-SHA256, 256-bit, random salt) in the format index.html expects.
//
//   node tools/make-master-key.js "your master key"
//   node tools/make-master-key.js --write "your master key"   (updates farm-config.js in place)
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const write = args[0] === '--write';
const pass = write ? args[1] : args[0];
if (!pass || pass.length < 10) {
  console.error('Usage: node tools/make-master-key.js [--write] "<master key, at least 10 characters>"');
  process.exit(1);
}
const iter = 310000;
const salt = crypto.randomBytes(16);
const hash = crypto.pbkdf2Sync(pass, salt, iter, 32, 'sha256');
const block = `master: { v: 1, salt: '${salt.toString('base64')}', hash: '${hash.toString('base64')}', iter: ${iter} }`;

if (!write) { console.log(block); process.exit(0); }
const file = path.join(__dirname, '..', 'farm-config.js');
const src = fs.readFileSync(file, 'utf8');
const re = /master:\s*(?:null|\{[^}]*\})/;
if (!re.test(src)) { console.error('Could not find the master: line in farm-config.js'); process.exit(1); }
fs.writeFileSync(file, src.replace(re, block));
console.log('farm-config.js updated. Commit it, deploy, and reload the app.');
