// The Snow Tank: the view from inside, shells that wreck things, ramming, and rebuilding (laptop host + iPad guest + late joiner).
// Run: node tank.mjs <game-folder> [folder for screenshots, or -]
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(process.argv[2] || '.'), SHOTS = !process.argv[3] || process.argv[3] === '-' ? '' : process.argv[3];
const QUAL = process.argv[4] || 'low';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u); if (!f.startsWith(ROOT)) { r.writeHead(403).end(); return; } fs.readFile(f, (e, d) => e ? r.writeHead(404).end() : r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }).end(d)); }).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const BASE = `http://127.0.0.1:${server.address().port}/`, errors = [], results = [];
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
async function open(url, label, size, touch = false) {
  const P = await (await browser.newContext({ viewport: size, hasTouch: touch })).newPage();
  P.on('pageerror', (e) => errors.push(`${label}: ${e.message}`)); P.on('console', (m) => { if (m.type() === 'error' && !/WebGL|GPU|peerjs|ICE|socket/i.test(m.text())) errors.push(`${label}: ${m.text()}`); });
  await P.goto(url); return P;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), ok = (c, m) => { results.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + m); };
const until = async (P, f, arg, ms = 12000) => { try { await P.waitForFunction(f, arg, { timeout: ms }); return true; } catch { return false; } };
const shot = async (P, n) => { if (SHOTS) await P.screenshot({ path: path.join(SHOTS, `tank-${n}.png`) }); };


// ---- two players, free-for-all style snowball fight ----
const H = await open(BASE, 'host', { width: 1280, height: 760 });
await H.fill('#name', 'Dad'); await H.click('#btn-name'); await H.click('#btn-skip'); await H.selectOption('#quality', QUAL); await H.click('#btn-host');
await H.waitForFunction(() => window.__snow?.game?.myId && window.__snow.code, null, { timeout: 60000 });
const code = await H.evaluate(() => window.__snow.code);
async function join(name, size) { const J = await open(`${BASE}?code=${code}&device=ipad`, name, size, true); await J.fill('#name', name); await J.click('#btn-name'); await J.click('#btn-skip'); await J.selectOption('#quality', 'low'); await J.click('#btn-join'); await J.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 60000 }); return J; }
const J = await join('Kid', { width: 1180, height: 820 });
for (const P of [H, J]) await P.evaluate(() => document.getElementById('btn-resume').click());
await H.evaluate(() => { const h = window.__snow.host; for (const q of h.players.values()) q.protectUntil = 0; for (const m of h.patrol) m.nextThrow = 1e12; });
const kid = await J.evaluate(() => window.__snow.game.myId);
const idx = (m) => H.evaluate((m) => window.__snow.game.constructor && window.__snow.boxes.findIndex(m === 'car' ? (b) => b.brk === 'car' && b.x === 6 : m === 'tree' ? (b) => b.brk === 'tree' && b.x === 14 : m === 'castle' ? (b) => b.brk === 'wall' && b.h > 2 && b.z > 44 : (b) => b.brk === 'wall' && b.x === -4 && b.z === 12), m);
const broken = (P, i) => P.evaluate((i) => { const g = window.__snow.game; return !!window.__snow.boxes[i].off && !!g.pieces.get(i)?.[0].keep; }, i);

// ---- climbing in ----
await J.evaluate(() => { const g = window.__snow.game; g.pos.set(3, 0, 18.4); g.vel.set(0, 0, 0); }); await sleep(400);
await J.evaluate(() => window.__snow.game.pressUse?.() ?? window.__snow.game.send({ t: 'use', p: [3, 0, 18.4] }));
ok(await until(J, () => window.__snow.game.inTank && window.__snow.game.cockpit?.root.visible), 'climbing in shows the inside of the tank'); await sleep(500); await shot(J, 'ipad-inside'); await shot(H, 'seen-from-outside');
ok(await J.evaluate(() => { const g = window.__snow.game; return Math.hypot(g.camera.position.x - g.myTank.x, g.camera.position.z - g.myTank.z) < 0.6; }), 'the camera sits in the turret');
await J.tap('#tb-sled'); await sleep(300); ok(await J.evaluate(() => window.__snow.game.tankView === 'out' && !window.__snow.game.cockpit.root.visible), '👁 switches to the outside view'); await shot(J, 'ipad-outside'); await J.tap('#tb-sled');

// ---- shells: aim lands where the bullseye says, and things break on every screen ----
const place = (P, x, z, tx, tz, ty = 0.7) => P.evaluate(([x, z, tx, tz, ty]) => { const g = window.__snow.game, T = g.myTank; T.x = x; T.z = z; T.v = 0; g.yaw = Math.atan2(-(tx - x), -(tz - z)); T.ry = g.yaw; g.pitch = Math.atan2(ty - 1.98, Math.hypot(tx - x, tz - z)); }, [x, z, tx, tz, ty]);
const shoot = (P) => P.evaluate(async () => { const g = window.__snow.game; await new Promise((r) => setTimeout(r, 1300)); const A = g.aimPt.p.slice(); g.lastShell = -9; g.fireShell(performance.now() / 1000); return A; });
for (const [m, x, z, tx, tz, ty] of [['wall', -4, 22, -4, 12, 0.7], ['car', 6, 22, 6, 33.6, 0.8], ['tree', 14, 20, 14, 31, 1.2]]) {
  const i = await idx(m); await H.evaluate(() => { window.__boom = null; const h = window.__snow.host, o = h.broadcast; if (!h.__w) { h.__w = 1; h.broadcast = function (q, ...r) { if (q.t === 'boom') window.__boom = q.at; return o.call(this, q, ...r); }; } });
  await place(J, x, z, tx, tz, ty); const A = await shoot(J); const done = await until(H, (i) => window.__snow.boxes[i].off, i, 4000); await sleep(350); await shot(J, `ipad-${m}`);
  const B = await H.evaluate(() => window.__boom), miss = B ? Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]) : 99;
  ok(done && await broken(J, i) && await broken(H, i), `a shell wrecks the ${m} on both screens`); ok(miss < 0.8, `…and lands on the bullseye (${miss.toFixed(2)} m off)`);
}
const w = await idx('wall');
ok(await H.evaluate(() => { const g = window.__snow.game, h = window.__snow.host; const q = { x: -4, y: 0, z: 12 }; return window.__snow.collideTest(q).z === 12; }), 'you can walk through where the wall was');

// ---- a player who joins late sees the same mess ----
const L = await join('Late', { width: 844, height: 390 }); await L.evaluate(() => document.getElementById('btn-resume').click()); await sleep(500);
ok(await broken(L, w), 'someone who joins late sees the same wrecked things');

// ---- ramming ----
const c = await idx('castle'), cb = await H.evaluate((i) => { const b = window.__snow.boxes[i]; return [b.x, b.z, b.w, b.d]; }, c); console.log('castle wall', cb);
const alongX = cb[2] > cb[3]; await place(J, cb[0] + (alongX ? 0 : -9), cb[1] + (alongX ? -9 : 0), cb[0], cb[1], 1.6);
await J.evaluate(() => { window.__snow.game.keys.KeyW = true; }); const rammed = await until(H, (i) => window.__snow.boxes[i].off, c, 6000); await sleep(250); await shot(J, 'ipad-ram'); await sleep(500);
const past = await J.evaluate(() => { const g = window.__snow.game; g.keys.KeyW = false; return [g.myTank.x, g.myTank.z, g.cockpit.smashed]; }); ok(rammed, 'driving into a wall smashes it'); ok(past[2] >= 4, `the dashboard counts what you smashed (${past[2]})`);
const chill = await H.evaluate(async (k) => { const h = window.__snow.host, d = [...h.players.values()].find((p) => p.id !== k && p.id === window.__snow.game.myId), T = h.tank; d.alive = true; d.team = 'x'; d.protectUntil = 0; d.warmth = 100; T.go = 1; const g = window.__snow.game; const x = T.x - Math.sin(T.ry) * 1.8, z = T.z - Math.cos(T.ry) * 1.8; g.pos.set(x, 0, z); d.x = x; d.y = 0; d.z = z; d.team = h.players.get(k).team === 'red' ? 'blue' : 'red'; h.ramTick(h.now()); return d.warmth; }, kid);
ok(chill < 100, `getting run into by the tank chills you (${Math.round(chill)} warmth left)`);

// ---- laptop driver, phone screen, rebuilding ----
await J.evaluate(() => { window.__snow.game.send({ t: 'use', p: [0, 0, 0] }); }); await until(J, () => !window.__snow.game.inTank);
ok(await J.evaluate(() => new Promise((r) => setTimeout(() => r(!window.__snow.game.cockpit.root.visible && !document.body.classList.contains('in-tank')), 200))), 'climbing out puts the normal view back');
for (const [P, n] of [[L, 'phone'], [H, 'laptop']]) {
  const T = await H.evaluate(() => { const h = window.__snow.host; for (const q of h.players.values()) { q.alive = true; q.warmth = 100; q.lastUse = 0; h.broadcast({ t: 'thaw', id: q.id }); } return [h.tank.x, h.tank.z]; }); await sleep(300);
  await P.evaluate(([x, z]) => { const g = window.__snow.game; g.pos.set(x + 2.2, 0, z); g.vel.set(0, 0, 0); }, T); await sleep(500); await P.evaluate(([x, z]) => window.__snow.game.send({ t: 'use', p: [x + 2.2, 0, z] }), T);
  ok(await until(P, () => window.__snow.game.inTank, null, 5000), `${n}: can drive too`); if (await P.evaluate(() => !window.__snow.game.myTank)) continue; await place(P, 0, 40, 8, 58, 1.8); await P.evaluate(() => { window.__snow.game.keys.KeyW = true; }); await sleep(500); await shot(P, `${n}-inside`); await P.evaluate(() => { window.__snow.game.keys.KeyW = false; window.__snow.game.tankCam(); }); await sleep(300); await shot(P, `${n}-outside`); await P.evaluate(() => { window.__snow.game.tankCam(); window.__snow.game.send({ t: 'use', p: [0, 0, 0] }); }); await until(P, () => !window.__snow.game.inTank);
}
await H.evaluate((i) => { const h = window.__snow.host; for (const k of h.wrecks.keys()) h.wrecks.set(k, 0); }, w);
ok(await until(J, (i) => !window.__snow.boxes[i].off && !window.__snow.game.pieces.get(i)[0].keep, w, 5000), 'smashed things get rebuilt after a while');
await H.evaluate(() => { const h = window.__snow.host, b = window.__snow.boxes.find((q) => q.brk === 'car'); h.wreck(b, [b.x, 0.5, b.z - 2], null, 'shell'); }); await sleep(300); await H.evaluate(() => window.__snow.host.handle('HOST', { t: 'start' }));
ok(await until(J, () => window.__snow.boxes.every((b) => !b.off) && [...window.__snow.game.pieces.values()].every((l) => !l[0].keep), null, 5000), 'a new round starts with everything back');
ok(errors.length === 0, `no errors (${errors.length})`); if (errors.length) console.log([...new Set(errors)].slice(0, 6).join('\n'));
console.log(results.every(Boolean) ? 'ALL PASS' : 'SOME FAILED'); await browser.close(); server.close(); process.exit(results.every(Boolean) ? 0 : 1);
