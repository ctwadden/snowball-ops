// Cousins: the girls scan their room QR (6-digit room); cousins elsewhere scan the cousins card (?join=1) and type the 6 digits.
// Run: node cousins.mjs <game-folder>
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
const six = () => String(100000 + Math.floor(Math.random() * 900000));
const ready = (p) => p.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 60000 });
const S = (p) => p.evaluate(() => ({ code: window.__snow.code, isHost: !!window.__snow.host, players: window.__snow.host ? window.__snow.host.players.size : -1 }));

// Cousins card page, before typing anything.
const look = await open(`${BASE}?join=1`, 'look', true);
const L = await look.evaluate(() => ({ banner: document.getElementById('join-banner').textContent, hidden: document.getElementById('join-banner').classList.contains('hidden') }));
ok(!L.hidden && /6-digit code/.test(L.banner), 'cousins card shows "type the 6-digit code" banner');
await look.close();

// 1) Girls first, then a cousin types the code (with a space, like it's shown).
const R = six(); const sp = R.slice(0, 3) + ' ' + R.slice(3);
const g1 = await open(`${BASE}?room=${R}&auto=room&name=Girl%20One&quality=low&device=ipad`, 'g1', true); await ready(g1);
const g2 = await open(`${BASE}?room=${R}&auto=room&name=Girl%20Two&quality=low&device=ipad`, 'g2', true); await ready(g2);
const c1 = await open(`${BASE}?join=1&auto=join&code=${encodeURIComponent(sp)}&name=Cousin%20Sam&quality=low&device=ipad`, 'c1', true, { width: 760, height: 380 }); await ready(c1);
await sleep(1500);
const s1 = await S(g1), s3 = await S(c1);
ok(s1.isHost && s1.code === R && s1.players === 3, `girls host room ${R}; cousin typed "${sp}" and joined (${s1.players} players)`);
ok(!s3.isHost && s3.code === R, 'cousin is in the girls\' game, not a new one');
ok(await c1.evaluate(() => document.getElementById('btn-join').textContent) === 'Join my cousins', 'cousins button reads "Join my cousins"');
ok(await g1.evaluate((sp) => document.getElementById('room-code').textContent === sp, sp), `lobby shows the code as "${sp}"`);
for (const p of [g1, g2, c1]) await p.close({ runBeforeUnload: true });

// 2) Cousin types the code before the girls are on: cousin opens the room, girls' QR lands them in it.
const R2 = six();
const c2 = await open(`${BASE}?join=1&auto=join&code=${R2}&name=Cousin%20Jo&quality=low&device=ipad`, 'c2', true); await ready(c2);
const g3 = await open(`${BASE}?room=${R2}&auto=room&name=Girl%20Three&quality=low&device=ipad`, 'g3', true); await ready(g3);
await sleep(1500);
const s4 = await S(c2), s5 = await S(g3);
ok(s4.isHost && s4.players === 2 && !s5.isHost && s5.code === R2, 'cousin first: cousin opens the room, girl joins it');

const real = errors.filter((x) => !/WebGL|GPU|swiftshader|AudioContext|getUserMedia|Could not start|NotAllowed|Lost connection|peer-unavailable|Could not connect to peer/i.test(x));
ok(real.length === 0, `no errors (${real.length})`); if (real.length) console.log(real.slice(0, 8).join('\n'));
console.log(results.every(Boolean) ? 'ALL PASS' : 'SOME FAILED');
await browser.close(); server.close(); process.exit(results.every(Boolean) ? 0 : 1);
