// New-farm flow: Start new -> Layout Matrix -> Import file (the standard starter .imxlayout) -> verify.
// Run: npm run test:e2e:starter     (needs: npx playwright install chromium)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const root = path.join(__dirname, '..');
const file = path.join(root, 'templates', 'iMatrix_Standard_Starter.imxlayout');
const spec = JSON.parse(fs.readFileSync(file, 'utf8'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
});
let failed = 0;
const check = (name, ok, extra) => { console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (ok ? '' : '  ' + (extra || ''))); if (!ok) failed++; };

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/index.html';
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 1100, height: 900 } });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(base); await page.waitForTimeout(1800);
  await page.click('.df-overlay [data-v=new]'); await page.waitForTimeout(1000);
  const sc = page.locator('#setupModal [data-sd=close]'); if (await sc.count() && await sc.first().isVisible()) { await sc.first().click(); await page.waitForTimeout(400); }

  // the farm owner already set their own Coconut price: it must survive the import
  await page.evaluate(() => { farmState.cropPrice.Coconut = 99; });

  await page.click('#nav-layout'); await page.waitForSelector('#impBtn', { state: 'visible' });
  const [fc] = await Promise.all([page.waitForEvent('filechooser'), page.click('#impBtn')]);
  await fc.setFiles(file); await page.waitForTimeout(1000);
  const dlg = await page.evaluate(() => { const a = document.getElementById('appConfirm'); return a && getComputedStyle(a).display !== 'none' ? a.innerText : ''; });
  console.log('Confirmation shown to user:\n  ' + dlg.replace(/\n+/g, ' | ').slice(0, 600));
  check('app asks for confirmation', /layout|wing|pattern/i.test(dlg), dlg);
  await page.click('#appConfirm button:has-text("Confirm")'); await page.waitForTimeout(2500);

  const st = await page.evaluate(() => ({
    wings: farmState.wings.map(w => ({ name: w.name, prefix: w.prefix, rows: w.rows, cols: w.cols, tpl: w.tpl })),
    tpls: farmState.farm.templates.map(t => t.id), crops: farmState.cropVarieties, ics: farmState.intercropVarieties.map(v => v.name),
    price: farmState.cropPrice, units: farmState.farm.units, nodes: Object.keys(farmState.nodes).length,
    w: farmState.cropWeights, cnt: farmState.cropDefaultCounts, setupLayoutAck: farmState.farm.setup.ack.layout
  }));
  check('wings replaced by the starter wing', JSON.stringify(st.wings) === JSON.stringify(spec.wings), JSON.stringify(st.wings));
  check('all 5 patterns loaded', JSON.stringify(st.tpls) === JSON.stringify(spec.templates.map(t => t.id)), JSON.stringify(st.tpls));
  check('every catalogue crop present', spec.crops.every(c => st.crops.includes(c.name)));
  check('every catalogue intercrop present', spec.intercrops.every(v => st.ics.includes(v.name)));
  check('starter wing filled from its pattern (17 x 17 = 289 nodes)', st.nodes === 289, String(st.nodes));
  check('units 4.5 ft', st.units.spacing === 4.5 && st.units.unit === 'ft', JSON.stringify(st.units));
  check('owner\'s own Coconut price kept (99)', st.price.Coconut === 99, String(st.price.Coconut));
  check('new crops got the catalogue price + weight + count',
    st.price.Pomegranate === 90 && st.w.Pomegranate === 0.3 && st.cnt.Pomegranate === 60, JSON.stringify([st.price.Pomegranate, st.w.Pomegranate, st.cnt.Pomegranate]));
  const ok = await page.evaluate((cells) => {
    const bad = []; Object.values(farmState.nodes).forEach(n => { const c = cells[((n.row - 1) % 8) * 8 + ((n.col - 1) % 8)]; if (n.crop !== c.c || JSON.stringify((n.intercrops || []).map(x => x.variety)) !== JSON.stringify(c.i)) bad.push(n.id); }); return bad.length;
  }, spec.templates[0].cells);
  check('every starter node matches the Mango pattern', ok === 0, ok + ' mismatches');
  const sh = await page.evaluate(() => {
    const at = k => Object.values(farmState.nodes).filter(n => n.crop === k).map(n => n.row + ',' + n.col).sort().join(' ');
    return { mango: at('Mango'), guava: at('Guava') };
  });
  check('9 Mango trees on the shared corner lines (1,9,17 x 1,9,17)', sh.mango.split(' ').length === 9 && ['1,1', '1,17', '17,1', '17,17', '9,9'].every(p => sh.mango.split(' ').includes(p)), sh.mango);
  check('4 Guava trees at the block centres (5,13 x 5,13)', sh.guava === '13,13 13,5 5,13 5,5', sh.guava);

  await page.reload(); await page.waitForTimeout(1800);
  const kept = await page.evaluate(() => Object.keys(farmState.nodes).length);
  check('data persists after reload', kept === 289, String(kept));
  check('no script errors', errors.length === 0, errors.join(' | '));
  await browser.close(); server.close();
  console.log(failed ? '\n' + failed + ' check(s) FAILED' : '\nStarter layout checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
