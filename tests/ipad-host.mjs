// iPad host: an iPad runs the game (touch controls), a laptop and an iPhone (sideways) join it.
// Run: node ipad-host.mjs <game-folder>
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
const pad = await open(`${BASE}?auto=host&name=iPad%20Host&quality=low&mode=teams&device=ipad`, 'ipad-host', true);
await pad.waitForFunction(() => window.__snow?.code, null, { timeout: 30000 });
const code = await pad.evaluate(() => window.__snow.code);
const lap = await open(`${BASE}?auto=join&code=${code}&name=Laptop%20Lee&quality=low&device=laptop`, 'laptop');
await lap.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 40000 });
const phone = await open(`${BASE}?auto=join&code=${code}&name=Phone%20Pat&quality=low&device=ipad`, 'iphone', true, { width: 760, height: 380 });
await phone.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 40000 });
await sleep(1500);
const P = (p, js, a) => p.evaluate(js, a);
ok(await P(pad, () => window.__snow.game.touch && window.__snow.game.isHost && !!window.__snow.host), 'iPad is the host and has touch controls');
ok(await P(pad, () => window.__snow.host.players.size >= 3), 'laptop and iPhone joined the iPad host');
// Host taps to play; in the warm-up the START ROUND and QR TO JOIN buttons show.
await P(pad, () => document.getElementById('btn-resume').click()); await sleep(500);
const btns = await P(pad, () => ['tb-start', 'tb-qr'].map((id) => { const b = document.getElementById(id); return !!b && !b.classList.contains('gone') && getComputedStyle(b).display !== 'none' && b.getBoundingClientRect().width > 0; }));
ok(btns[0] && btns[1], 'iPad host sees ▶ START ROUND and 📱 QR TO JOIN in the warm-up');
const tap = (p, id) => P(p, async (id) => { const b = document.getElementById(id), r = b.getBoundingClientRect(), E = (t, el) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, pointerId: 9, pointerType: 'touch' })); E('pointerdown', b); await new Promise((r) => setTimeout(r, 80)); E('pointerup', window); }, id);
await tap(pad, 'tb-qr'); await sleep(300);
const qr = await P(pad, () => { const open = !document.getElementById('qr-big').classList.contains('hidden'); const url = document.getElementById('qr-url').textContent; document.getElementById('btn-qr-close').click(); return { open, url, svg: !!document.querySelector('#qr-big-img svg') }; });
ok(qr.open && qr.svg && qr.url.endsWith('?code=' + code), `📱 QR TO JOIN shows the big join code (${qr.url})`);
await P(pad, () => { window.__snow.game.lock(); }); await sleep(200);
await tap(pad, 'tb-start');
for (let i = 0; i < 16; i++) { await sleep(500); if ((await Promise.all([pad, lap, phone].map((p) => P(p, () => window.__snow.game.phase)))).every((x) => x === 'play')) break; }
const phases = [await P(pad, () => window.__snow.game.phase), await P(lap, () => window.__snow.game.phase), await P(phone, () => window.__snow.game.phase)];
ok(phases.every((x) => x === 'play'), `▶ START ROUND starts the round for everyone (${phases.join(', ')})`);
ok(await P(pad, () => document.getElementById('tb-start').classList.contains('gone')), 'START button hides during the round');
const ids = { pad: 'HOST', lap: await P(lap, () => window.__snow.game.myId), phone: await P(phone, () => window.__snow.game.myId) };
await P(pad, (ids) => { const h = window.__snow.host; const a = h.players.get('HOST'), b = h.players.get(ids.lap); if (a.team === b.team) { b.team = a.team === 'red' ? 'blue' : 'red'; h.broadcastRoster?.(); } }, ids); await sleep(800);
const place = (p, x, z, yaw) => p.evaluate(([x, z, yaw]) => { const g = window.__snow.game; g.pos.set(x, 0, z); g.vel.set(0, 0, 0); g.yaw = yaw; g.pitch = 0.05; g._sendState(); }, [x, z, yaw]);
// iPhone walks with the stick; the laptop sees it move.
await P(phone, () => document.getElementById('btn-resume').click()); await sleep(300);
await place(phone, -6, 14, 0); await sleep(600);
const seen0 = await P(lap, (id) => { const p = window.__snow.game.players.get(id); return p ? [p.tgt.x, p.tgt.z] : null; }, ids.phone);
const moved = await P(phone, async () => {
  const g = window.__snow.game, look = document.getElementById('t-look'), E = (t, el, x, y, id) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: id, pointerType: 'touch' }));
  const p0 = g.pos.clone(); E('pointerdown', look, 100, 300, 1); E('pointermove', window, 100, 250, 1); await new Promise((r) => setTimeout(r, 900)); E('pointerup', window, 100, 250, 1);
  return p0.distanceTo(g.pos);
});
await sleep(900);
const seen1 = await P(lap, (id) => { const p = window.__snow.game.players.get(id); return p ? [p.tgt.x, p.tgt.z] : null; }, ids.phone);
ok(moved > 0.5, `iPhone thumb-stick walks (${moved.toFixed(1)} m)`);
ok(!!seen0 && !!seen1 && Math.hypot(seen1[0] - seen0[0], seen1[1] - seen0[1]) > 0.3, 'laptop sees the iPhone player move (through the iPad host)');
// iPad host and laptop throw at each other.
const hitsOf = (id) => P(pad, (id) => window.__snow.host.players.get(id).hits || 0, id);
// This checks cross-device hits: take the Frosty Patrol (throws at everyone) and spawn shields out of it.
await P(pad, () => { const h = window.__snow.host; h.patrol.length = 0; for (const p of h.players.values()) p.protectUntil = 0; });
const padH0 = await hitsOf('HOST'), lapH0 = await hitsOf(ids.lap);
for (let i = 0; i < 5; i++) {
  await place(pad, 0, 10, 0); await place(lap, 0, 1, Math.PI);
  await P(pad, async () => { const f = document.getElementById('tb-fire'), r = f.getBoundingClientRect(), E = (t, el) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: r.x + 50, clientY: r.y + 50, pointerId: 7, pointerType: 'touch' })); E('pointerdown', f); await new Promise((r) => setTimeout(r, 500)); E('pointerup', window); });
  await sleep(1200);
}
ok(await hitsOf('HOST') > padH0, `iPad host's snowballs hit the laptop player (${(await hitsOf('HOST')) - padH0} hits)`);
// The laptop player may still be frozen from the iPad's hits: wait for both to thaw first.
await pad.waitForFunction((id) => { const h = window.__snow.host; return h.players.get(id).alive && h.players.get('HOST').alive; }, ids.lap, { timeout: 15000 }).catch(() => {});
for (let i = 0; i < 5; i++) {
  await place(pad, 0, 10, 0); await place(lap, 0, 1, Math.PI);
  await P(pad, () => { for (const p of window.__snow.host.players.values()) p.protectUntil = 0; });
  await P(lap, async () => { const g = window.__snow.game; g.locked = true; g.pressFire(); await new Promise((r) => setTimeout(r, 500)); g.releaseFire(); });
  await sleep(1200);
}
ok(await hitsOf(ids.lap) > lapH0, `laptop player's snowballs hit the iPad host (${(await hitsOf(ids.lap)) - lapH0} hits)`);
console.log('errors:', errors.length, errors.slice(0, 5));
ok(errors.length === 0, 'no errors on any device');
console.log(results.every(Boolean) ? 'ALL PASS' : 'SOME FAILED');
await browser.close(); server.close(); process.exit(0);
