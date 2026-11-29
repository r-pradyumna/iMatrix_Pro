// Imports every SPNF .imxtemplates file through the real UI, fills a wing, and checks every node.
// Run: npm run test:e2e:spnf     (needs: npx playwright install chromium)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'templates');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
});

let failed = 0;
const check = (name, ok, extra) => { console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (ok ? '' : '  ' + (extra || ''))); if (!ok) failed++; };

async function run(browser, base, file) {
  const spec = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const ctx = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 1100, height: 900 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(base); await page.waitForTimeout(1800);
  await page.click('.df-overlay [data-v=new]'); await page.waitForTimeout(1200);
  await page.locator('#setupModal button:has-text("Open")').nth(2).click(); await page.waitForTimeout(700);
  await page.evaluate(() => { farmState.farm.units = { spacing: 4.5, unit: 'ft' }; });   // .imxtemplates import does not change spacing

  const [fc] = await Promise.all([page.waitForEvent('filechooser'), page.click('#mdImp')]);
  await fc.setFiles(path.join(dir, file)); await page.waitForTimeout(900);
  await page.click('#appConfirm button:has-text("Confirm")'); await page.waitForTimeout(1200);

  const st = await page.evaluate(() => ({ t: farmState.farm.templates.map(t => t.id), c: farmState.cropVarieties, i: farmState.intercropVarieties.map(v => v.name) }));
  check(file + ': imported ' + spec.templates.length + ' pattern(s)', JSON.stringify(st.t) === JSON.stringify(spec.templates.map(t => t.id)), JSON.stringify(st.t));
  check(file + ': all crops + intercrops defined in farm',
    spec.crops.every(c => st.c.includes(c.name)) && spec.intercrops.every(v => st.i.includes(v.name)));

  // fill the North Wing with 2 x 2 blocks + the closing row and column (8n+1 = 17) for every pattern in the file
  for (const t of spec.templates) {
    await page.selectOption('#mfW', 'NW'); await page.selectOption('#mfT', t.id);
    await page.fill('#mfA', '2'); await page.fill('#mfD', '2'); await page.fill('#mfEC', '1'); await page.fill('#mfER', '1');
    await page.waitForTimeout(300);
    const prev = await page.textContent('#mfPrev');
    check(t.name + ': preview says 17 x 17', /17 rows × 17 columns/.test(prev), prev);
    await page.click('#mfGo'); await page.waitForTimeout(1500);
    if (await page.locator('#appConfirm:visible').count()) { await page.click('#appConfirm button:has-text("Confirm")'); await page.waitForTimeout(1000); }

    const res = await page.evaluate(() => {
      const nodes = Object.values(farmState.nodes).filter(n => n.wing === 'NW');
      return nodes.map(n => ({ r: n.row, c: n.col, crop: n.crop, ic: (n.intercrops || []).map(x => x.variety), host: (n.intercrops || []).map(x => x.hostNodeId) }));
    });
    check(t.name + ': 289 nodes created', res.length === 289, String(res.length));
    let bad = 0;
    res.forEach(n => {
      const cell = t.cells[((n.r - 1) % 8) * 8 + ((n.c - 1) % 8)];
      if (n.crop !== cell.c || JSON.stringify(n.ic) !== JSON.stringify(cell.i)) bad++;
    });
    check(t.name + ': every node matches its pattern cell (crop + intercrops)', bad === 0, bad + ' mismatches');
    // shared lines: row 9 / 17 and column 9 / 17 hold the same plants as row 1 / column 1
    const at = (r, c) => res.find(n => n.r === r && n.c === c);
    let sharedBad = 0;
    for (let k = 1; k <= 17; k++) for (const e of [9, 17]) {
      if (at(e, k).crop !== at(1, k).crop || at(k, e).crop !== at(k, 1).crop) sharedBad++;
    }
    check(t.name + ': shared lines (rows/cols 9 and 17) repeat line 1', sharedBad === 0, sharedBad + ' differences');
    await page.selectOption('#mdSel', t.id); await page.waitForTimeout(300);
    check(t.name + ': designer shows 8 x 8 plants, block 36 x 36 ft', /8 × 8 plants.*36 × 36 ft/.test(await page.textContent('#mdSize')), await page.textContent('#mdSize'));
    const climbers = spec.intercrops.filter(v => v.type === 'climber').map(v => v.name);
    const hostOk = res.every(n => n.ic.every((v, k) => !climbers.includes(v) || n.host[k] === 'NW-R' + n.r + '-C' + n.c));
    check(t.name + ': climbers are hosted on their own node', hostOk);
  }

  // survives a reload
  await page.reload(); await page.waitForTimeout(1800);
  const kept = await page.evaluate(() => Object.values(farmState.nodes).filter(n => n.wing === 'NW').length);
  check(file + ': data persists after reload', kept === 289, String(kept));
  check(file + ': no script errors', errors.length === 0, errors.join(' | '));
  await ctx.close();
}

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/index.html';
  const browser = await chromium.launch();
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.imxtemplates')).sort();
  for (const f of files) await run(browser, base, f);
  await browser.close(); server.close();
  console.log(failed ? '\n' + failed + ' check(s) FAILED' : '\nAll SPNF template checks passed (' + files.length + ' files)');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
