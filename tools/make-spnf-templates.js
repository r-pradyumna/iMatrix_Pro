#!/usr/bin/env node
// Generates SPNF (Subhash Palekar Natural Farming) five-layer block patterns as i-Matrix files.
//   node tools/make-spnf-templates.js [--preview]
//
// GEOMETRY (important)
//   One SPNF block is 36 x 36 ft. At 4.5 ft spacing that is 8 gaps = 9 planting lines per side
//   (0, 4.5, 9 ... 36 ft). The 9th line (36 ft) is the NEXT block's 1st line: neighbouring
//   blocks share their boundary row/column. The block is symmetric about its centre (line 5).
//   The app tiles a pattern by its own size with no overlap, so the pattern stored here is the
//   8 x 8 PITCH of the block (lines 1-8). Line 9 appears automatically as the next block's line 1,
//   and the far edge of a wing is closed with "+1 extra row and +1 extra column" in Fill wing.
//   A wing of n x m blocks is therefore (8n+1) x (8m+1) nodes.
// Every cell needs a crop (an empty cell would fall back to the farm's FIRST crop), so non-fruiting
// support / ground positions use "Biomass" (count 0, no forecast).
const fs = require('fs');
const path = require('path');
const T = 8;                       // tile (pitch) size
const SPACING = 4.5, BLOCK_FT = 36;
const d = r => Math.min(r, T - r);  // distance (in lines) from the nearest shared line: 0..4 (4 = centre line)

/* ---- crop + intercrop catalogues (weights/prices are indicative: existing farm values are never overwritten) ---- */
const CROPS = {
  Coconut: [1.5, 45, 40, '#4caf50'], Areanut: [0.8, 45, 4, '#757575'], Coffee: [2.0, 45, 5, '#8d6e63'],
  Banana: [15, 45, 1, '#fbc02d'], Citrus: [0.3, 45, 30, '#9c27b0'], Biomass: [5, 0, 0, '#e53935'],
  Mango: [0.6, 45, 50, '#ffa000'], Guava: [0.4, 45, 40, '#7cb342'], Sapota: [0.5, 45, 40, '#a1887f'],
  Papaya: [1.0, 20, 30, '#ff7043'], Pomegranate: [0.3, 90, 60, '#c2185b'], 'Custard Apple': [0.25, 60, 50, '#558b2f'],
  Drumstick: [0.08, 40, 150, '#00897b'], Cocoa: [1.0, 250, 2, '#5d4037'],
};
const ICS = {
  'Black Pepper': ['climber', 1.0, 550, '#1b5e20'], 'Beans (Climbing)': ['climber', 0.5, 50, '#9ccc65'],
  'Pigeon Pea': ['between', 0.6, 100, '#f9a825'], Castor: ['between', 0.5, 60, '#6d4c41'],
  Marigold: ['between', 0.4, 40, '#ff8f00'], Brinjal: ['between', 3.0, 30, '#6a1b9a'], Okra: ['between', 0.6, 35, '#aed581'],
  Pineapple: ['between', 1.5, 25, '#fdd835'], Turmeric: ['underground', 0.4, 30, '#ef6c00'], Ginger: ['underground', 0.3, 60, '#bcaaa4'],
  Colocasia: ['underground', 0.6, 30, '#455a64'], Pumpkin: ['crawler', 4.0, 15, '#ffb300'],
};

/* position classes by distance from the shared lines: (a,b) = (d(row), d(col)); order-insensitive helpers */
const is = (r, c, a, b) => d(r) === a && d(c) === b;
const either = (r, c, a, b) => is(r, c, a, b) || is(r, c, b, a);
const even = n => n % 2 === 0, odd = n => n % 2 === 1;

/* ground-layer intercrops for the support ("Biomass") nodes, by distance of the row from the shared line */
const GROUND = {
  fruit: (r, c) => [['Turmeric'], ['Castor', 'Beans (Climbing)'], even(c) ? ['Ginger'] : ['Pumpkin'],
    even(c) ? ['Brinjal', 'Marigold'] : ['Okra', 'Marigold'], ['Pigeon Pea', 'Beans (Climbing)']][d(r)],
  shade: (r, c) => [['Turmeric'], ['Pineapple'], ['Ginger'], ['Pigeon Pea'], ['Colocasia']][d(r)],
  ginger: (r, c) => [['Ginger'], ['Ginger'], ['Turmeric'], ['Ginger'], ['Turmeric']][d(r)],
  coffee: (r, c) => [['Turmeric'], ['Pigeon Pea'], ['Ginger'], ['Pigeon Pea'], ['Pineapple']][d(r)],
};

const DEFS = [
  { id: 'spnf_mango', name: 'SPNF Mango 5-Layer 36x36', ground: GROUND.fruit,
    note: 'Model I fruit orchard: Mango tall layer on the shared corners, Guava at the centre, Pomegranate / Custard Apple / Citrus shrubs, Drumstick, Castor + beans, vegetables and pulses on the ground.',
    rules: [['Mango', (r, c) => is(r, c, 0, 0)], ['Guava', (r, c) => is(r, c, 4, 4)], ['Citrus', (r, c) => either(r, c, 0, 4)],
            ['Pomegranate', (r, c) => is(r, c, 2, 2)], ['Custard Apple', (r, c) => either(r, c, 2, 4)], ['Drumstick', (r, c) => either(r, c, 0, 2)]] },
  { id: 'spnf_sapota', name: 'SPNF Sapota 5-Layer 36x36', ground: GROUND.fruit,
    note: 'Model I fruit orchard with Sapota as the tall layer and Banana / Papaya as quick-income supports.',
    rules: [['Sapota', (r, c) => is(r, c, 0, 0)], ['Guava', (r, c) => is(r, c, 4, 4)], ['Banana', (r, c) => either(r, c, 0, 4)],
            ['Papaya', (r, c) => is(r, c, 2, 2)], ['Pomegranate', (r, c) => is(r, c, 2, 4)], ['Citrus', (r, c) => is(r, c, 4, 2)],
            ['Drumstick', (r, c) => either(r, c, 0, 2)]] },
  { id: 'spnf_coconut', name: 'SPNF Coconut 5-Layer 36x36', ground: GROUND.shade, pepperOn: ['Coconut', 'Areanut'],
    note: 'Model II plantation: Coconut on the shared corners (36 ft), Areca nut on a staggered 9 ft lattice, Banana, Cocoa, Black Pepper on the palms, shade-loving ground crops.',
    rules: [['Coconut', (r, c) => is(r, c, 0, 0)], ['Areanut', (r, c) => even(r) && even(c) && odd(r / 2 + c / 2)],
            ['Banana', (r, c) => is(r, c, 1, 1) || is(r, c, 3, 3)], ['Cocoa', (r, c) => either(r, c, 1, 3)]] },
  { id: 'spnf_areca', name: 'SPNF Areca Nut 5-Layer 36x36', ground: GROUND.ginger, pepperOn: ['Areanut'],
    note: 'Model II plantation (Karnataka farmer model): Areca nut on a 9 ft lattice (corners of each 9 x 9 ft cell) with Black Pepper, Banana and Coffee at the cell centres, Biomass (gliricidia-type) on the cell edges and a Ginger / Turmeric floor.',
    rules: [['Areanut', (r, c) => even(r) && even(c)], ['Banana', (r, c) => is(r, c, 1, 1) || is(r, c, 3, 3)], ['Coffee', (r, c) => either(r, c, 1, 3)]] },
  { id: 'spnf_coffee', name: 'SPNF Coffee Shade 5-Layer 36x36', ground: GROUND.coffee,
    pepperIf: (r, c, crop) => crop === 'Biomass' && (is(r, c, 0, 0) || either(r, c, 0, 4) || is(r, c, 4, 4)),
    note: 'Model II adaptation for shade coffee: Biomass shade trees (corners, edge midpoints, centre) carrying Black Pepper, Coffee on a 9 ft lattice, Citrus and Banana, Ginger / Turmeric / Pineapple floor.',
    rules: [['Coffee', (r, c) => is(r, c, 1, 1) || either(r, c, 1, 3)], ['Citrus', (r, c) => is(r, c, 3, 3)], ['Banana', (r, c) => is(r, c, 2, 2)]] },
];

function build(def) {
  const cells = [];
  for (let r = 0; r < T; r++) for (let c = 0; c < T; c++) {
    let crop = 'Biomass';
    for (const [name, fn] of def.rules) if (fn(r, c)) { crop = name; break; }
    let i = [];
    if (crop === 'Biomass') i = (def.ground(r, c) || []).slice();
    if ((def.pepperOn || []).includes(crop) || (def.pepperIf && def.pepperIf(r, c, crop))) i = ['Black Pepper'];
    cells.push({ c: crop, i });
  }
  return { id: def.id, name: def.name, rows: T, cols: T, cells, note: def.note };
}
const templates = DEFS.map(build);

function fileFor(tpls, name) {
  const used = new Set(), usedI = new Set();
  tpls.forEach(t => t.cells.forEach(x => { used.add(x.c); x.i.forEach(v => usedI.add(v)); }));
  return {
    imxTemplates: 1, name, created: new Date().toISOString(), units: { spacing: SPACING, unit: 'ft' },
    templates: tpls.map(t => ({ id: t.id, name: t.name, rows: t.rows, cols: t.cols, cells: t.cells })),
    crops: [...used].map(n => ({ name: n, weight: CROPS[n][0], price: CROPS[n][1], count: CROPS[n][2], color: CROPS[n][3] })),
    intercrops: [...usedI].map(n => ({ name: n, type: ICS[n][0], avgKg: ICS[n][1], price: ICS[n][2], color: ICS[n][3] })),
  };
}

const out = path.join(__dirname, '..', 'templates');
fs.mkdirSync(out, { recursive: true });
fs.readdirSync(out).filter(f => /\.(imxtemplates|imxlayout)$/.test(f)).forEach(f => fs.unlinkSync(path.join(out, f)));
fs.writeFileSync(path.join(out, 'SPNF_All_Patterns.imxtemplates'), JSON.stringify(fileFor(templates, 'SPNF five-layer block patterns')));

/* New-farm starter: full crop + intercrop catalogue, all patterns, one starter wing of 2 x 2 blocks closed with
   the extra row and column = 17 x 17 nodes. Loaded with Layout Matrix > Import file. It REPLACES the farm's
   wings and patterns, so it is for new setups. */
const all = fileFor(templates, 'i-Matrix Standard Starter (SPNF)');
const STARTER_BLOCKS = 2, STARTER_N = STARTER_BLOCKS * T + 1;
const layout = {
  imxLayout: 1, name: all.name, farmName: '', created: all.created, units: all.units, blockSize: T,
  templates: all.templates, crops: all.crops, intercrops: all.intercrops,
  map: { image: '', w: 0, h: 0, credit: '' },
  wings: [{ name: 'Wing 1', prefix: 'W1', rows: STARTER_N, cols: STARTER_N, tpl: templates[0].id }],
};
fs.writeFileSync(path.join(out, 'iMatrix_Standard_Starter.imxlayout'), JSON.stringify(layout));
templates.forEach(t => fs.writeFileSync(path.join(out, t.name.replace(/[^A-Za-z0-9]+/g, '_').replace(/_$/, '') + '.imxtemplates'), JSON.stringify(fileFor([t], t.name))));

if (process.argv.includes('--preview')) {
  const ab = { Mango: 'Mg', Guava: 'Gv', Pomegranate: 'Po', 'Custard Apple': 'CA', Citrus: 'Ct', Drumstick: 'Dr', Sapota: 'Sp', Banana: 'Bn', Papaya: 'Pp', Coconut: 'Cn', Areanut: 'Ar', Cocoa: 'Co', Coffee: 'Cf', Biomass: '..' };
  templates.forEach(t => {
    console.log('\n' + t.name + '\n' + t.note);
    const cnt = {}; t.cells.forEach(x => cnt[x.c] = (cnt[x.c] || 0) + 1);
    console.log('Per block (8x8 pitch): ' + Object.entries(cnt).filter(([k]) => k !== 'Biomass').map(([k, v]) => k + ' x' + v).join(', ') + ', Biomass/support x' + cnt.Biomass + '   (blocks per acre = ' + (43560 / (BLOCK_FT * BLOCK_FT)).toFixed(1) + ')');
    for (let r = 0; r <= T; r++) console.log(Array.from({ length: T + 1 }, (_, c) => ab[t.cells[(r % T) * T + (c % T)].c]).join(' '));
  });
}
console.log('Wrote ' + (templates.length + 2) + ' files to templates/ (tile ' + T + 'x' + T + ', spacing ' + SPACING + ' ft, starter wing ' + STARTER_N + 'x' + STARTER_N + ')');
