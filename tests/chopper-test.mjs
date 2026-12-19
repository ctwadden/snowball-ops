// Two-seat Snow Chopper between 3 real browsers: pilot (host), gunner (teammate), enemy target.
// Run: node chopper-test.mjs <game-folder>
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
async function open(url, label) {
  const ctx = await browser.newContext({ viewport: { width: 640, height: 400 }, permissions: ['microphone'] });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${label}: ${m.text()}`); });
  await page.goto(url); return page;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const host = await open(`${BASE}?auto=host&name=Pilot%20Red&quality=low&mode=teams`, 'host');
await host.waitForFunction(() => window.__snow?.code, null, { timeout: 30000 });
const code = await host.evaluate(() => window.__snow.code);
const blue = await open(`${BASE}?auto=join&code=${code}&name=Blue%20Target&quality=low`, 'blue');
await sleep(1500);
const red2 = await open(`${BASE}?auto=join&code=${code}&name=Red%20Gunner&quality=low`, 'red2');
for (const p of [blue, red2]) await p.waitForFunction(() => window.__snow?.game?.myId && window.__snow.game.players.size >= 2, null, { timeout: 40000 });
await host.evaluate(() => window.__snow.host.startRound());
await sleep(2500);
const results = [];
const ok = (c, m) => { results.push(c); console.log((c ? 'PASS ' : 'FAIL ') + m); };
const H0 = await host.evaluate(() => { const H = window.__snow.host.heli; return [H.x, H.z]; });
const goto = (p, x, z) => p.evaluate(([x, z]) => { const g = window.__snow.game; g.pos.set(x, 0, z); g.vel.set(0, 0, 0); g._sendState(); }, [x, z]);
// Pilot boards.
await goto(host, H0[0] + 2.2, H0[1]); await sleep(300);
await host.evaluate(() => window.__snow.game.useKey()); await sleep(600);
ok(await host.evaluate(() => window.__snow.game.inHeli && !window.__snow.game.heliGun), 'host is the pilot');
// Enemy tries the second seat: refused.
await goto(blue, H0[0] - 2.2, H0[1]); await sleep(500);
const blueHint = await blue.evaluate(() => document.getElementById('use-hint').innerText);
await blue.evaluate(() => window.__snow.game.useKey()); await sleep(600);
ok(!(await blue.evaluate(() => window.__snow.game.inHeli)), `enemy can't ride as gunner (hint: "${blueHint}")`);
// Teammate boards as gunner.
await goto(red2, H0[0] - 2.2, H0[1] + 1); await sleep(500);
const redHint = await red2.evaluate(() => document.getElementById('use-hint').innerText);
await red2.evaluate(() => window.__snow.game.useKey()); await sleep(800);
ok(await red2.evaluate(() => window.__snow.game.inHeli && window.__snow.game.heliGun), `teammate becomes the gunner (hint: "${redHint}")`);
ok(await host.evaluate(() => window.__snow.game.heliGunner === window.__snow.host.heli.gunner && !!window.__snow.host.heli.gunner), 'pilot sees the gunner');
const toast = await host.evaluate(() => document.getElementById('toast').innerText);
ok(/on your gun/.test(toast), `pilot told: "${toast}"`);
// Fly up and hover; park the enemy out in the open 22 m away.
await host.evaluate(() => { window.__snow.game.keys.Space = true; });
await host.waitForFunction(() => window.__snow.host.heli.y > 7, null, { timeout: 30000 }).catch(() => {});
await host.evaluate(() => { window.__snow.game.keys.Space = false; });
const hy = await host.evaluate(() => window.__snow.host.heli.y);
ok(hy > 4, `chopper climbs (y=${hy.toFixed(1)})`);
await goto(blue, H0[0] - 6, H0[1] + 20); await sleep(1500);
await host.evaluate(() => { for (const p of window.__snow.host.players.values()) p.protectUntil = 0; });
const ride = await red2.evaluate(() => { const g = window.__snow.game, H = window.__snow.host ? null : g.heliVis; return [g.pos.y, g.heliVis.y]; });
ok(Math.abs(ride[0] - ride[1]) < 0.5 && ride[0] > 3, `gunner rides along (gunner y ${ride[0].toFixed(1)}, chopper y ${ride[1].toFixed(1)})`);
await host.evaluate(() => { const h = window.__snow.host, b = h.broadcast.bind(h); window.__hitLog = []; h.broadcast = (m, ex) => { if (m.t === 'hit') window.__hitLog.push([m.by, m.v, m.k]); return b(m, ex); }; });
// Gunner aims at blue using only the camera crosshair, then holds fire.
const aim = await red2.evaluate(async () => {
  const g = window.__snow.game; const t = [...g.players.values()].find((p) => p.info.name === 'Blue Target');
  let foe = false, d = 0;
  for (let k = 0; k < 150; k++) {
    const c = g.camera.position, dir = new c.constructor(); g.camera.getWorldDirection(dir);
    const want = t.cur.clone().setY(t.cur.y + 1).sub(c).normalize();
    g.pitch += Math.asin(want.y) - Math.asin(dir.y); g.yaw += Math.atan2(-want.x, -want.z) - Math.atan2(-dir.x, -dir.z);
    g.mouseDown = k > 20 && k < 130;
    if (g.aimPt?.foe) { foe = true; d = g.aimPt.d; }
    await new Promise((r) => requestAnimationFrame(r));
  }
  g.mouseDown = false; return { foe, d, info: document.getElementById('aim-info').innerText };
});
ok(aim.foe, `bullseye locks on the enemy (${aim.d.toFixed(1)} m, "${aim.info}")`);
await sleep(1500);
const hostView = await host.evaluate(() => { const ps = [...window.__snow.host.players.values()], B = ps.find((p) => p.name === 'Blue Target'), R = ps.find((p) => p.name === 'Red Gunner'); return { onTarget: window.__hitLog.filter(([by, v, k]) => by === R.id && v === B.id && k === 'mg').length, frozen: !B.alive }; });
ok(hostView.onTarget > 0, `gunner's shots hit the target (${hostView.onTarget} snow-gun hits on Blue, frozen ${hostView.frozen})`);
const gunTurn = await blue.evaluate(() => { const U = window.__snow.game.heliMesh.userData; return Math.abs(U.gun.rotation.y) + Math.abs(U.gun.rotation.x); });
ok(gunTurn > 0.05, `everyone sees the chopper gun swing toward the target (${gunTurn.toFixed(2)} rad)`);
// Gunner jumps out mid-air and falls to the ground.
await red2.evaluate(() => window.__snow.game.useKey()); await sleep(2500);
const fell = await red2.evaluate(() => ({ inHeli: window.__snow.game.inHeli, y: window.__snow.game.pos.y }));
ok(!fell.inHeli && fell.y < 0.6, `gunner jumps out and lands (y=${fell.y.toFixed(2)})`);
ok(await host.evaluate(() => !window.__snow.game.heliGunner), 'pilot sees the seat free again');
console.log('errors', errors.length ? errors.join(' | ') : 'none');
await browser.close(); server.close();
process.exit(results.every(Boolean) && !errors.length ? 0 : 1);
