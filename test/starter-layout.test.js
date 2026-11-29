// Structural checks for templates/iMatrix_Standard_Starter.imxlayout against the app's import rules.
const fs = require('fs');
const path = require('path');
const lay = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'templates', 'iMatrix_Standard_Starter.imxlayout'), 'utf8'));
const combined = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'templates', 'SPNF_All_Patterns.imxtemplates'), 'utf8'));

test('marker, units and block size', () => {
  expect(lay.imxLayout).toBe(1);
  expect(lay.units).toEqual({ spacing: 4.5, unit: 'ft' });
  expect(lay.blockSize).toBe(8);
});

test('1-60 wings with valid names, unique prefixes (1-8 alphanumerics) and rows/cols 1-99', () => {
  expect(lay.wings.length).toBeGreaterThanOrEqual(1);
  expect(lay.wings.length).toBeLessThanOrEqual(60);
  const prefixes = lay.wings.map(w => w.prefix);
  expect(new Set(prefixes).size).toBe(prefixes.length);
  lay.wings.forEach(w => {
    expect(w.name.trim()).not.toBe(''); expect(w.name.length).toBeLessThanOrEqual(60);
    expect(/^[A-Za-z0-9]{1,8}$/.test(w.prefix)).toBe(true);
    expect(Number.isInteger(w.rows) && w.rows >= 1 && w.rows <= 99).toBe(true);
    expect(Number.isInteger(w.cols) && w.cols >= 1 && w.cols <= 99).toBe(true);
  });
});

test('starter wing is whole blocks plus the closing row and column: 8n + 1 nodes per side', () => {
  lay.wings.forEach(w => { expect((w.rows - 1) % 8).toBe(0); expect((w.cols - 1) % 8).toBe(0); });
  expect(lay.wings[0].rows).toBe(17); expect(lay.wings[0].cols).toBe(17);
});

test('every wing points at a pattern that exists in the file', () => {
  const ids = lay.templates.map(t => t.id);
  lay.wings.forEach(w => expect(ids).toContain(w.tpl));
});

test('layout carries the same patterns and catalogue as the add-only templates file', () => {
  expect(lay.templates).toEqual(combined.templates);
  expect(lay.crops).toEqual(combined.crops);
  expect(lay.intercrops).toEqual(combined.intercrops);
});

test('has no map image (a starter must not carry a farm photo)', () => {
  expect(lay.map.image).toBe('');
});
