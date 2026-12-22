// Frost Scope on iPad/iPhone: left thumb zooms (tap on/off) and shoots, right thumb aims at the same time.
// Run: node ipad-sniper.mjs <game-folder>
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
for (const [label, size] of [['iPad', { width: 1024, height: 768 }], ['iPhone', { width: 844, height: 390 }]]) {
  const p = await open(`${BASE}?auto=host&name=Sniper&quality=low&device=ipad`, label, true, size);
  await p.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 40000 }); await sleep(800);
  await p.evaluate(() => document.getElementById('btn-resume').click()); await sleep(300);
  await p.evaluate(() => { const g = window.__snow.game; g.snipe = 3; g.onHud?.(); }); await sleep(200);
  const R = (id) => p.evaluate((id) => { const r = document.getElementById(id).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, vis: getComputedStyle(document.getElementById(id)).display !== 'none' }; }, id);
  const lf = await R('tb-lfire'), sc = await R('tb-scope');
  ok(lf.vis && sc.vis && lf.r < size.width * 0.45 && sc.r < size.width * 0.45, `${label}: SHOOT and ZOOM show on the left side with the Frost Scope`);
  // No overlap with any other visible button.
  const hits = await p.evaluate(() => { const ids = ['tb-lfire', 'tb-scope']; const vis = [...document.querySelectorAll('.tb')].filter((b) => getComputedStyle(b).display !== 'none'); const out = []; for (const id of ids) { const a = document.getElementById(id).getBoundingClientRect(); for (const b of vis) { if (b.id === id) continue; const c = b.getBoundingClientRect(); if (a.left < c.right && c.left < a.right && a.top < c.bottom && c.top < a.bottom) out.push(id + '×' + b.id); } if (a.top < 0 || a.bottom > innerHeight || a.left < 0) out.push(id + ' off-screen'); } return out; });
  ok(hits.length === 0, `${label}: no overlaps (${hits.join(', ') || 'none'})`);
  await p.touchscreen.tap(sc.x, sc.y); await sleep(300);
  ok(await p.evaluate(() => window.__snow.game.zoom === true), `${label}: tap ZOOM once: zoomed in and stays zoomed (no holding)`);
  // Two thumbs: right drags to aim while left holds SHOOT.
  const cdp = await p.context().newCDPSession(p);
  const y0 = await p.evaluate(() => window.__snow.game.yaw), s0 = await p.evaluate(() => window.__snow.game.snipe);
  const rx = size.width * 0.7, ry = size.height * 0.45;
  const tp = (pts) => pts.map(([x, y, id]) => ({ x, y, id }));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp([[rx, ry, 1]]) });
  for (let i = 1; i <= 6; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp([[rx + i * 15, ry, 1]]) }); await sleep(30); }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp([[rx + 90, ry, 1], [lf.x, lf.y, 2]]) }); await sleep(120);
  for (let i = 7; i <= 10; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp([[rx + i * 15, ry, 1], [lf.x, lf.y, 2]]) }); await sleep(30); }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: tp([[rx + 150, ry, 1]]) }); await sleep(50);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(400);
  const y1 = await p.evaluate(() => window.__snow.game.yaw), s1 = await p.evaluate(() => window.__snow.game.snipe);
  ok(Math.abs(y1 - y0) > 0.02 && s1 === s0 - 1, `${label}: right thumb aimed while left thumb fired a scope shot (shots ${s0}→${s1})`);
  await p.touchscreen.tap(sc.x, sc.y); await sleep(300);
  ok(await p.evaluate(() => window.__snow.game.zoom === false), `${label}: tap ZOOM again: zoomed out`);
  if (label === 'iPad') { await p.touchscreen.tap(sc.x, sc.y); await sleep(300); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT }); }
  else { await p.touchscreen.tap(sc.x, sc.y); await sleep(300); if (process.env.SHOT2) await p.screenshot({ path: process.env.SHOT2 }); }
  await p.evaluate(() => { window.__snow.game.snipe = 0; window.__snow.game.onHud?.(); }); await sleep(200);
  ok(await p.evaluate(() => getComputedStyle(document.getElementById('tb-lfire')).display === 'none' && !window.__snow.game.zoom), `${label}: out of scope shots: left buttons hide and view zooms out`);
  await p.close();
}
ok(errors.length === 0, `no errors (${errors.length})`); if (errors.length) console.log(errors.slice(0, 5).join('\n'));
console.log(results.every(Boolean) ? 'ALL PASS' : 'SOME FAILED');
await browser.close(); server.close(); process.exit(results.every(Boolean) ? 0 : 1);
