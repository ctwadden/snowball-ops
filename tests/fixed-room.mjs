// Permanent room QR (?room=ABCDEF): first one in hosts, everyone else joins the same lobby.
// Run: node fixed-room.mjs <game-folder>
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
const rnd = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join('');
const ready = (p) => p.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 60000 });
const S = (p) => p.evaluate(() => ({ code: window.__snow.code, isHost: !!window.__snow.host, players: window.__snow.host ? window.__snow.host.players.size : -1 }));

// 1) Three kids scan the same QR one after another.
const R = 'TS' + rnd();
const url = (n) => `${BASE}?room=${R}&auto=room&name=${n}&quality=low&device=ipad`;
const a = await open(url('Kid%20A'), 'A', true); await ready(a);
const b = await open(url('Kid%20B'), 'B', true); await ready(b);
const c = await open(url('Kid%20C'), 'C', true, { width: 760, height: 380 }); await ready(c);
await sleep(1500);
const sa = await S(a), sb = await S(b), sc = await S(c);
ok(sa.isHost && sa.code === R, `first to scan hosts room ${R}`);
ok(!sb.isHost && !sc.isHost && sb.code === R && sc.code === R, 'second and third joined the same room');
ok(sa.players === 3, `host sees all 3 players (${sa.players})`);
ok((await a.evaluate(() => document.getElementById('qr-mini-img').innerHTML.length > 100)) &&
   (await a.evaluate(() => document.querySelector('#btn-join').textContent)) === 'Play in room ' + R, 'room QR shown in lobby; button reads "Play in room"');
await a.evaluate(() => document.getElementById('qr-mini').click());
ok((await a.evaluate(() => document.getElementById('qr-url').textContent)).endsWith('?room=' + R), 'in-game QR is the same permanent room QR');

// 2) Host leaves; the others tap "Play in room" again and one becomes the new host.
await a.close({ runBeforeUnload: true });
await b.waitForFunction(() => !window.__snow?.game, null, { timeout: 30000 }).catch(() => {});
await c.waitForFunction(() => !window.__snow?.game, null, { timeout: 30000 }).catch(() => {});
const bm = await b.evaluate(() => document.getElementById('play-msg').textContent); ok(/Play in room/.test(bm), 'after host leaves, message says to tap Play in room: ' + bm);
await sleep(2500);
await b.evaluate(() => document.getElementById('btn-join').click()); await ready(b);
await c.evaluate(() => document.getElementById('btn-join').click()); await ready(c);
await sleep(1500);
const sb2 = await S(b), sc2 = await S(c);
ok(sb2.isHost && !sc2.isHost && sc2.code === R && sb2.players === 2, 'room reopens: B hosts, C rejoins');

// 3) Two kids scan a brand-new room at the same moment: exactly one hosts.
const R2 = 'TS' + rnd();
const u2 = (n) => `${BASE}?room=${R2}&auto=room&name=${n}&quality=low&device=ipad`;
const [d, e] = await Promise.all([open(u2('Kid%20D'), 'D', true), open(u2('Kid%20E'), 'E', true)]);
await Promise.all([ready(d), ready(e)]); await sleep(1500);
const sd = await S(d), se = await S(e);
ok((sd.isHost ? 1 : 0) + (se.isHost ? 1 : 0) === 1 && sd.code === R2 && se.code === R2 && Math.max(sd.players, se.players) === 2, 'simultaneous scan: one host, one joiner, same room');

const real = errors.filter((x) => !/WebGL|GPU|swiftshader|AudioContext|getUserMedia|Could not start|NotAllowed|Lost connection|peer-unavailable|Could not connect to peer|is taken|Aborting/i.test(x));
ok(real.length === 0, `no errors (${real.length})`); if (real.length) console.log(real.slice(0, 8).join('\n'));
console.log(results.every(Boolean) ? 'ALL PASS' : 'SOME FAILED');
await browser.close(); server.close(); process.exit(results.every(Boolean) ? 0 : 1);
