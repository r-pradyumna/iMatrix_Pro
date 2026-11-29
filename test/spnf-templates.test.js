// Structural checks for templates/*.imxtemplates against the rules the app enforces on import.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'templates');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.imxtemplates'));
const IC_TYPES = ['between', 'climber', 'crawler', 'underground', 'other'];
const hex = c => /^#[0-9a-f]{6}$/i.test(c);

test('there is a combined file plus one file per pattern', () => {
  expect(files).toContain('SPNF_All_Patterns.imxtemplates');
  expect(files.length).toBeGreaterThanOrEqual(6);
});

describe.each(files)('%s', (file) => {
  const spec = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const cropNames = spec.crops.map(c => c.name);
  const icNames = spec.intercrops.map(v => v.name);

  test('has the marker the app looks for and 4.5 ft / 36 ft geometry', () => {
    expect(spec.imxTemplates).toBe(1);
    expect(spec.units).toEqual({ spacing: 4.5, unit: 'ft' });
    spec.templates.forEach(t => expect(t.rows * spec.units.spacing).toBe(36));
  });

  test('block is mirror-symmetric about its centre line (line 5 of 9), so shared lines match on all sides', () => {
    // tile index r (0..7) mirrors to (8 - r) % 8: line 1<->9 (same line), 2<->8, 3<->7, 4<->6, 5 is the centre
    spec.templates.forEach(t => {
      const cell = (r, c) => t.cells[(r % 8) * 8 + (c % 8)];
      for (let r = 0; r <= 8; r++) for (let c = 0; c <= 8; c++) {
        expect(cell(8 - r, c).c).toBe(cell(r, c).c);
        expect(cell(r, 8 - c).c).toBe(cell(r, c).c);
        expect(cell(8 - r, c).i).toEqual(cell(r, c).i);
        expect(cell(r, 8 - c).i).toEqual(cell(r, c).i);
      }
    });
  });

  test('patterns are 8x8 pitch tiles (36 ft block at 4.5 ft = 8 gaps) with unique ids and names <= 40 chars', () => {
    const ids = spec.templates.map(t => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    spec.templates.forEach(t => {
      expect(t.rows).toBe(8); expect(t.cols).toBe(8);
      expect(t.cells).toHaveLength(64);
      expect(t.name.length).toBeLessThanOrEqual(40);
      expect(/^[A-Za-z0-9_-]+$/.test(t.id)).toBe(true);
    });
  });

  test('every cell has a defined crop (an empty cell would fall back to the farm\'s first crop)', () => {
    spec.templates.forEach(t => t.cells.forEach(x => {
      expect(x.c).not.toBe('');
      expect(cropNames).toContain(x.c);
      expect(x.i.length).toBeLessThanOrEqual(5);
      x.i.forEach(v => expect(icNames).toContain(v));
    }));
  });

  test('crop and intercrop definitions are valid', () => {
    spec.crops.forEach(c => {
      expect(c.name.length).toBeLessThanOrEqual(40);
      expect(c.weight).toBeGreaterThanOrEqual(0); expect(c.price).toBeGreaterThanOrEqual(0);
      expect(Number.isInteger(c.count)).toBe(true); expect(hex(c.color)).toBe(true);
    });
    expect(new Set(spec.crops.map(c => c.color)).size).toBe(spec.crops.length);
    spec.intercrops.forEach(v => {
      expect(IC_TYPES).toContain(v.type);
      expect(v.avgKg).toBeGreaterThanOrEqual(0); expect(v.price).toBeGreaterThanOrEqual(0); expect(hex(v.color)).toBe(true);
    });
  });
});
