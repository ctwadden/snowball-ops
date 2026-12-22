// Laptop in a browser that refuses mouse capture (pointer lock): the menu must still close and the mouse must still aim.
// Run: node no-pointer-lock.mjs <game-folder>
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
const ctx = await browser.newContext({ viewport: { width: 1200, height: 800 } });
await ctx.addInitScript(() => { Element.prototype.requestPointerLock = function () { setTimeout(() => document.dispatchEvent(new Event('pointerlockerror')), 50); return Promise.reject(new DOMException('blocked', 'NotSupportedError')); }; });
const p = await ctx.newPage(); p.on('pageerror', (e) => errors.push(e.message));
await p.goto(`${BASE}?auto=host&name=Dad&quality=low&device=laptop`);
await p.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 40000 }); await sleep(1000);
await p.click('#btn-resume'); await sleep(1200);
const st = await p.evaluate(() => ({ locked: document.body.classList.contains('locked'), menu: getComputedStyle(document.getElementById('menu')).display, soft: window.__snow.game.soft }));
ok(st.locked && st.menu === 'none' && st.soft, `"Click to play" closes the menu even without mouse capture (${JSON.stringify(st)})`);
const y0 = await p.evaluate(() => window.__snow.game.yaw);
await p.mouse.move(600, 400); await p.mouse.move(800, 400, { steps: 10 }); await sleep(200);
ok(Math.abs((await p.evaluate(() => window.__snow.game.yaw)) - y0) > 0.05, 'moving the mouse aims');
const a0 = await p.evaluate(() => window.__snow.game.ammo);
await p.mouse.down(); await sleep(400); await p.mouse.up(); await sleep(500);
ok((await p.evaluate(() => window.__snow.game.ammo)) < a0, 'clicking throws a snowball');
await p.keyboard.press('Escape'); await sleep(400);
ok(await p.evaluate(() => !document.body.classList.contains('locked') && getComputedStyle(document.getElementById('menu')).display !== 'none'), 'Esc opens the menu');
await p.click('#btn-resume'); await sleep(1200);
ok(await p.evaluate(() => document.body.classList.contains('locked')), 'Click to play works again after Esc');
ok(errors.length === 0, `no errors (${errors.length})`); if (errors.length) console.log(errors.slice(0, 5).join('\n'));
console.log(results.every(Boolean) ? 'ALL PASS' : 'SOME FAILED');
await browser.close(); server.close(); process.exit(results.every(Boolean) ? 0 : 1);
