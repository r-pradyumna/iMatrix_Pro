// End-to-end check of multi-farm support in a real browser.
// Run:  npm run test:e2e     (needs:  npx playwright install chromium)
// Master key comes from env MASTER_KEY.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const KEY = process.env.MASTER_KEY;
if (!KEY) { console.error('Set MASTER_KEY=<your master key>'); process.exit(2); }
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
});

let failed = 0;
const check = (name, ok, extra) => { console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (ok ? '' : '  ' + (extra || ''))); if (!ok) failed++; };
const stateKey = (id) => 'SPNF_FarmState_DataV12' + (id === 'f1' ? '' : '-' + id);

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const url = 'http://127.0.0.1:' + server.address().port + '/index.html';
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  const settle = async () => {
    await page.waitForTimeout(1800);
    // a farm with no data shows a welcome dialog: start it empty
    const nb = page.locator('.df-overlay [data-v=new]');
    if (await nb.count()) { await nb.first().click(); await page.waitForTimeout(600); }
    // a new farm also opens the Setup wizard: close it
    await page.waitForTimeout(800);
    const sc = page.locator('#setupModal [data-sd=close]');
    if (await sc.count() && await sc.first().isVisible()) { await sc.first().click(); await page.waitForTimeout(400); }
  };

  await page.goto(url); await settle();
  check('app loads without script errors', errors.length === 0, errors.join(' | '));
  check('master key is configured (🔑 button visible)', await page.locator('#masterBtn').count() === 1);
  check('Farms button hidden before unlock', await page.locator('#farmsBtn').count() === 0);

  // wrong key rejected
  await page.click('#masterBtn'); await page.fill('#mkPass', 'wrong-key-123'); await page.click('[data-fm=unlock]');
  await page.waitForFunction(() => /not correct/.test((document.getElementById('mkMsg') || {}).textContent || ''));
  check('wrong master key is rejected', true);

  // correct key
  await page.fill('#mkPass', KEY); await page.click('[data-fm=unlock]');
  await page.waitForSelector('#fmNew');
  check('correct master key opens the Farms manager', true);

  // add farm -> reload into new farm
  await Promise.all([page.waitForNavigation(), (async () => { await page.fill('#fmNew', 'Second Farm'); await page.click('[data-fm=add]'); })()]);
  await settle();
  const reg1 = await page.evaluate(() => JSON.parse(localStorage.getItem('imxFarms')));
  const f2 = reg1.active;
  check('new farm created and opened', reg1.farms.length === 2 && f2 !== 'f1', JSON.stringify(reg1));
  check('IMX_NS points to the new farm', await page.evaluate(() => window.IMX_NS) === '-' + f2);

  // data isolation: write marker data into farm 2, then compare with farm 1
  await page.evaluate((k) => { const s = JSON.parse(localStorage.getItem(k) || '{}'); s.__marker = 'FARM2'; localStorage.setItem(k, JSON.stringify(s)); }, stateKey(f2));
  check('farm 2 uses its own storage key', await page.evaluate((k) => !!localStorage.getItem(k), stateKey(f2)));
  check('farm 1 storage untouched by farm 2', await page.evaluate((k) => !(localStorage.getItem(k) || '').includes('FARM2'), stateKey('f1')));

  // switch back to farm 1
  await page.click('#farmsBtn'); await page.waitForSelector('[data-fm=switch][data-id=f1]');
  await Promise.all([page.waitForNavigation(), page.click('[data-fm=switch][data-id=f1]')]); await settle();
  check('switch back to Farm 1', await page.evaluate(() => window.IMX_NS) === '');
  check('Farm 1 does not see Farm 2 data', await page.evaluate(() => !(localStorage.getItem('SPNF_FarmState_DataV12') || '').includes('FARM2')));
  check('Farms button persists after reload (unlocked)', await page.locator('#farmsBtn').count() === 1);

  // rename
  await page.click('#farmsBtn'); await page.waitForSelector('[data-fname]');
  const inp = page.locator('[data-fname="' + f2 + '"]'); await inp.fill('Renamed Farm'); await inp.dispatchEvent('change');
  check('rename saved to registry', await page.evaluate((id) => JSON.parse(localStorage.getItem('imxFarms')).farms.find(f => f.id === id).name, f2) === 'Renamed Farm');

  // remove farm 2 (confirm dialog)
  await page.click('[data-fm=remove][data-id="' + f2 + '"]');
  await page.waitForTimeout(400);
  await page.click('#appConfirm button.btn-danger');
  await page.waitForTimeout(800);
  const reg2 = await page.evaluate(() => JSON.parse(localStorage.getItem('imxFarms')));
  check('farm 2 removed from registry', reg2.farms.length === 1 && reg2.farms[0].id === 'f1', JSON.stringify(reg2));
  check('farm 2 data wiped', await page.evaluate((k) => localStorage.getItem(k) === null, stateKey(f2)));

  check('no script errors during whole flow', errors.length === 0, errors.join(' | '));
  await browser.close(); server.close();
  console.log(failed ? '\n' + failed + ' check(s) FAILED' : '\nAll multi-farm checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
