// No zooming on iPad/iPhone: pinch, double-tap and tapping a text box must not zoom the page.
// Run: node no-zoom.mjs <game-folder>
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(process.argv[2] || '.');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname); const f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u);
  if (!f.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404).end(); return; } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }).end(data); });
}).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const BASE = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
const errors = [];
async function open(url, label, ipad, size = { width: 800, height: 560 }) {
  const ctx = await browser.newContext(ipad ? { viewport: size, hasTouch: true, isMobile: false, permissions: ['microphone'] } : { viewport: size, permissions: ['microphone'] });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${label}: ${m.text()}`); });
  await page.goto(url); return page;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const results = []; const ok = (c, m) => { results.push(c); console.log((c ? 'PASS ' : 'FAIL ') + m); };
const ctx = await browser.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
const p = await ctx.newPage(); p.on('pageerror', (e) => errors.push(e.message));
await p.goto(`${BASE}?auto=host&name=Zoomy&quality=low&device=ipad`);
await p.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 40000 });
const r = await p.evaluate(() => {
  const ta = (el) => getComputedStyle(el).touchAction;
  const fire = (type, init = {}) => { const e = new Event(type, { bubbles: true, cancelable: true }); Object.assign(e, init); document.body.dispatchEvent(e); return e.defaultPrevented; };
  return {
    btn: ta(document.querySelector('button')), body: ta(document.body), tb: ta(document.querySelector('.tb') || document.body),
    gesture: fire('gesturestart') && fire('gesturechange'), dbl: fire('dblclick'),
    inputs: [...document.querySelectorAll('input[type=text], input:not([type]), select')].map((i) => parseFloat(getComputedStyle(i).fontSize)),
  };
});
ok(['manipulation', 'none'].includes(r.btn) && ['manipulation', 'none'].includes(r.body), `double-tap zoom off (button: ${r.btn}, page: ${r.body}, game buttons: ${r.tb})`);
ok(r.gesture, 'pinch-zoom gestures blocked');
ok(r.dbl, 'double-click zoom blocked');
ok(r.inputs.length > 0 && r.inputs.every((f) => f >= 16), `text boxes are 16px+ so Safari won't zoom on tap (${[...new Set(r.inputs)].join(',')})`);
// Double-tap on the page with real touch events: zoom must stay 1.
const scale0 = await p.evaluate(() => window.visualViewport.scale);
await p.touchscreen.tap(512, 400); await p.touchscreen.tap(512, 400); await sleep(600);
ok(Math.abs((await p.evaluate(() => window.visualViewport.scale)) - scale0) < 0.01, 'double-tap leaves zoom at 1');
ok(errors.length === 0, `no errors (${errors.length})`);
console.log(results.every(Boolean) ? 'ALL PASS' : 'SOME FAILED');
await browser.close(); server.close(); process.exit(results.every(Boolean) ? 0 : 1);
