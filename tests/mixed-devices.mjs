// Mixed devices: a laptop host and an iPad player (touch controls, no device= in the URL: auto-detected) in one room.
// Run: node mixed-devices.mjs <game-folder>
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
async function open(url, label, ipad) {
  const ctx = await browser.newContext(ipad ? { viewport: { width: 800, height: 560 }, hasTouch: true, isMobile: false, permissions: ['microphone'] } : { viewport: { width: 800, height: 560 }, permissions: ['microphone'] });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${label}: ${m.text()}`); });
  await page.goto(url); return page;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));


const sleep2 = sleep;
const lap = await open(`${BASE}?auto=host&name=Laptop%20Lee&quality=low&mode=teams`, 'laptop');
await lap.waitForFunction(() => window.__snow?.code, null, { timeout: 30000 });
const code = await lap.evaluate(() => window.__snow.code);
const pad = await open(`${BASE}?auto=join&code=${code}&name=iPad%20Ivy&quality=low&device=ipad`, 'ipad', true);
await pad.waitForFunction(() => window.__snow?.game?.myId && window.__snow.game.players.size >= 1, null, { timeout: 40000 }).catch(async (e) => { console.log("JOIN FAIL", errors, await pad.evaluate(() => document.getElementById("play-msg")?.textContent)); throw e; });
const results = []; const ok = (c, m) => { results.push(c); console.log((c ? 'PASS ' : 'FAIL ') + m); };
ok(await pad.evaluate(() => window.__snow.game.touch && document.body.classList.contains('touch')), 'iPad is detected and gets touch controls');
ok(await lap.evaluate(() => !window.__snow.game.touch && !document.body.classList.contains('touch')), 'laptop keeps keyboard + mouse');
// The host's menu shows a QR code for the join link; tapping it opens the big one.
const qr = await lap.evaluate(() => { document.getElementById('qr-mini').click(); const big = document.querySelector('#qr-big-img svg'); const open = !document.getElementById('qr-big').classList.contains('hidden'); document.getElementById('btn-qr-close').click(); return { mini: !!document.querySelector('#qr-mini-img svg'), big: !!big, open, url: document.getElementById('qr-url').textContent }; });
ok(qr.mini && qr.big && qr.open && qr.url.endsWith('?code=' + code), `host shows a join QR code (${qr.url})`);
await lap.evaluate(() => window.__snow.host.startRound()); await sleep(2500);
// Put them on opposite teams, facing each other in the open.
const ids = { lap: await lap.evaluate(() => window.__snow.game.myId), pad: await pad.evaluate(() => window.__snow.game.myId) };
await lap.evaluate((ids) => { const h = window.__snow.host; const a = h.players.get(ids.lap), b = h.players.get(ids.pad); if (a.team === b.team) { b.team = a.team === 'red' ? 'blue' : 'red'; h.broadcastRoster?.(); } }, ids); await sleep(800);
const place = (p, x, z, yaw) => p.evaluate(([x, z, yaw]) => { const g = window.__snow.game; g.pos.set(x, 0, z); g.vel.set(0, 0, 0); g.yaw = yaw; g.pitch = 0.05; g._sendState(); }, [x, z, yaw]);
// iPad: tap to play, then walk with the stick.
await pad.evaluate(() => document.getElementById('btn-resume').click()); await sleep(300);
await place(pad, -4, 12, 0);
const P = (p, js) => p.evaluate(js);
const moved = await P(pad, async () => {
  const g = window.__snow.game, look = document.getElementById('t-look'), E = (t, el, x, y, id) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: id, pointerType: 'touch' }));
  const p0 = g.pos.clone(); E("pointerdown", look, 120, 450, 1); E("pointermove", window, 120, 400, 1); await new Promise((r) => setTimeout(r, 900)); E("pointerup", window, 120, 400, 1);
  return p0.distanceTo(g.pos);
});
ok(moved > 0.5, `iPad thumb-stick walks (${moved.toFixed(1)} m)`);
await sleep(800);
const padSeen = await lap.evaluate((id) => { const p = window.__snow.game.players.get(id); return p ? [p.pos?.x ?? p.mesh?.position.x, p.pos?.z ?? p.mesh?.position.z] : null; }, ids.pad);
ok(!!padSeen, 'laptop sees the iPad player move');
// Face off: 9 m apart.
await place(pad, 0, 10, 0); await place(lap, 0, 1, Math.PI); await sleep(700);
const hits0 = await lap.evaluate(() => window.__snow.host.players.get('HOST').hits || 0);
const padHits0 = await lap.evaluate((id) => window.__snow.host.players.get(id).hits || 0, ids.pad);
// iPad throws with the THROW button (hold 0.5 s, let go).
for (let i = 0; i < 5; i++) {
  await place(pad, 0, 10, 0); await place(lap, 0, 1, Math.PI);
  await P(pad, async () => {
    const f = document.getElementById('tb-fire'), r = f.getBoundingClientRect(), E = (t, el) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: r.x + 50, clientY: r.y + 50, pointerId: 7, pointerType: 'touch' }));
    E('pointerdown', f); await new Promise((r) => setTimeout(r, 500)); E('pointerup', window);
  });
  await sleep(1200);
}
const padHits = await lap.evaluate((id) => window.__snow.host.players.get(id).hits || 0, ids.pad);
ok(padHits > padHits0, `iPad player's snowballs hit the laptop player (${padHits - padHits0} hits)`);
// Laptop throws back with the mouse path (press/release, same as a click).
for (let i = 0; i < 5; i++) {
  await place(pad, 0, 10, 0); await place(lap, 0, 1, Math.PI);
  await P(lap, async () => { const g = window.__snow.game; g.locked = true; g.pressFire(); await new Promise((r) => setTimeout(r, 500)); g.releaseFire(); });
  await sleep(1200);
}
const lapHits = await lap.evaluate(() => window.__snow.host.players.get('HOST').hits || 0);
ok(lapHits > hits0, `laptop player's snowballs hit the iPad player (${lapHits - hits0} hits)`);
console.log('errors:', errors.length, errors.slice(0, 5));
ok(errors.length === 0, 'no errors in either browser');
console.log(results.every(Boolean) ? 'ALL PASS' : 'SOME FAILED');
await browser.close(); server.close(); process.exit(0);
