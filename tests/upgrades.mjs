// Skies, sleds, power cards, difficulty, music and the picture buttons (laptop host + iPad guest).
// Run: node upgrades.mjs <game-folder> [folder for screenshots, or -]
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(process.argv[2] || '.'), SHOTS = !process.argv[3] || process.argv[3] === '-' ? '' : process.argv[3];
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
const shot = async (P, n) => { if (SHOTS) await P.screenshot({ path: path.join(SHOTS, `up-${n}.png`) }); };

// ---- picture buttons before hosting ----
const H = await open(BASE, 'host', { width: 1180, height: 760 });
await H.fill('#name', 'Dad'); await H.click('#btn-name'); await H.click('#btn-skip');
await H.click('#mode-tiles [data-v=yeti]'); await H.click('#diff-pick [data-v=easy]'); await sleep(200); await shot(H, 'picker');
ok(await H.evaluate(() => document.getElementById('mode').value === 'yeti' && document.querySelectorAll('#mode-tiles .tile').length === 5), 'picture buttons choose the game');
await H.selectOption('#quality', 'low'); await H.click('#btn-host');
await H.waitForFunction(() => window.__snow?.game?.myId && window.__snow.code, null, { timeout: 60000 });
const code = await H.evaluate(() => window.__snow.code);
ok(await H.evaluate(() => window.__snow.host.mode === 'yeti' && window.__snow.host.diff === 'easy'), 'the game starts with that mode and Easy');
const J = await open(`${BASE}?code=${code}&device=ipad`, 'iPad', { width: 1180, height: 820 }, true);
await J.fill('#name', 'Kid'); await J.click('#btn-name'); await J.click('#btn-skip'); await J.selectOption('#quality', 'low'); await J.click('#btn-join');
await J.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 60000 }); await sleep(500); await shot(H, 'menu');
const kid = await J.evaluate(() => window.__snow.game.myId), dad = await H.evaluate(() => window.__snow.game.myId);

// ---- sky, difficulty and music ----
await H.click('#sky-live [data-v=night]');
ok(await until(J, () => window.__snow.game.sky.name === 'night' && window.__snow.game.sky.cur.aurora > 0.9), 'host picks northern lights: the iPad’s sky changes too');
await J.evaluate(() => window.__snow.game.send({ t: 'env', sky: 'day', diff: 'hard' })); await sleep(400);
ok(await H.evaluate(() => window.__snow.host.sky === 'night' && window.__snow.host.diff === 'easy'), 'a guest cannot change the sky or difficulty');
await H.click('#sky-live [data-v=auto]');
for (const P of [H, J]) await P.evaluate(() => document.getElementById('btn-resume').click());
await sleep(700);
ok(await J.evaluate(() => { const m = window.__snow.game.music; return !!m.out && m.ctx.state === 'running' && m.step > 0; }), 'music is playing');

// ---- sled ----
const ride = (P, x, z, yaw, sec, keys = {}) => P.evaluate(async ([x, z, yaw, sec, keys]) => {
  const g = window.__snow.game; g.toggleSled(false); g.pos.set(x, 6, z); g.vel.set(0, 0, 0); g.yaw = yaw; g.pitch = -0.05; await new Promise((r) => setTimeout(r, 900)); g.pos.y = Math.max(0, g.pos.y);
  g.toggleSled(true); g.sled.v = 3; g.sled.h = yaw; Object.assign(g.keys, keys); let top = 0, air = 0; const t0 = performance.now(), y0 = g.pos.y;
  while (performance.now() - t0 < sec * 1000) { await new Promise((r) => setTimeout(r, 30)); if (g.sled) top = Math.max(top, g.sled.v); if (!g.onGround) air++; }
  for (const k of Object.keys(keys)) g.keys[k] = false; return { y0, top, air, y: g.pos.y, d: Math.hypot(g.pos.x - x, g.pos.z - z), on: !!g.sled };
}, [x, z, yaw, sec, keys]);
const hill = await ride(J, -36, 58.5, Math.PI, 2.2);
ok(hill.y0 > 4 && hill.top > 13 && hill.d > 10, `sledding down the hill reaches ${hill.top.toFixed(1)} m/s without pushing`);
ok(await until(H, (id) => window.__snow.game.players.get(id).av.sled?.visible, kid), 'the laptop sees the iPad player on a sled');
const flat = await ride(J, -20, 44, Math.PI, 3, { KeyW: true });
ok(flat.air >= 3 && flat.top > 9, `a snow bump makes the sled fly (${flat.air} checks in the air)`);
await J.evaluate(() => { const b = document.getElementById('tb-sled'); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 9 })); }); await sleep(150);
ok(await J.evaluate(() => !window.__snow.game.sled), 'the 🛷 button gets off again');

// ---- waves, cards ----
await H.evaluate(() => window.__snow.host.handle('HOST', { t: 'start' })); await sleep(500);
ok(await J.evaluate(() => window.__snow.game.sky.name === 'sunset'), 'Surprise me starts the monsters evening at sunset');
await H.evaluate(() => { const M = window.__snow.host.mons; M.think = () => {}; M.nextAt = window.__snow.host.now(); });
await until(H, () => window.__snow.host.mons.wave === 1);
await H.evaluate(() => { for (const m of window.__snow.host.mons.list.splice(0)) m.alive = false; });
ok(await until(J, () => document.querySelectorAll('#cards:not(.hidden) .pc').length === 3) && await until(H, () => !!window.__snow.game.offer), 'after a wave both players are offered 3 power cards');
await shot(J, 'cards-ipad'); await shot(H, 'cards-laptop');
ok(await J.evaluate(() => { const r = document.getElementById('cards').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom < innerHeight * 0.45; }), 'the cards stay in the top part of the screen');
await H.evaluate(([k, d]) => { const h = window.__snow.host; h.players.get(k).offer[0] = 'triple'; h.players.get(d).offer[0] = 'big'; }, [kid, dad]);
await J.evaluate(() => { const g = window.__snow.game; g.showCards(['triple', ...g.offer.slice(1)], 9); }); const c = await J.locator('#cards .pc').first().boundingBox();
await J.touchscreen.tap(c.x + c.width / 2, c.y + c.height / 2);
await H.evaluate(() => { const g = window.__snow.game; g.offer[0] = 'big'; dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit1' })); });
ok(await until(J, () => window.__snow.game.cards.triple === 1) && await until(H, () => window.__snow.game.cards.big === 1), 'tap a card on the iPad, press 1 on the laptop');
ok(await H.evaluate((k) => { const h = window.__snow.host; h.handle(k, { t: 'card', k: 'army' }); return !h.players.get(k).cards.army; }, kid), 'nobody can take a second card');
ok(await until(H, () => window.__snow.host.mons.wave === 2, null, 6000), 'the next wave comes soon after everyone has picked');
const n = await H.evaluate(async (k) => { const h = window.__snow.host; h.balls = []; const p = h.players.get(k); p.lastThrow = 0; h.handle(k, { t: 'th', o: [0, 30, 40], v: [0, 10, 5] }); const b = h.balls.filter((b) => b.by === k).length; h.handle('HOST', { t: 'th', o: [0, 30, 40], v: [0, 10, 5] }); return [b, h.balls.find((b) => b.by === 'HOST')?.big]; }, kid);
ok(n[0] === 3 && n[1] === 1, 'Triple Throw throws 3, Giant Snowballs are giant');
await H.evaluate(() => { const h = window.__snow.host; for (const m of h.mons.list.splice(0)) m.alive = false; h.mons.waveAt = h.now(); });
await until(H, () => window.__snow.host.mons.nextAt > 0); await H.evaluate(() => { window.__snow.host.mons.nextAt = window.__snow.host.now(); });
ok(await until(J, () => { const g = window.__snow.game; return !g.offer && Object.values(g.cards).reduce((a, b) => a + b, 0) === 2; }), 'run out of time: a card is picked for you');
const army = await H.evaluate(async (k) => { const h = window.__snow.host, p = h.players.get(k); p.cards.army = 1; p.x = -20; p.y = 0; p.z = 46; p.ry = 0; p.alive = true; p.lastBuild = 0; h.buildSnowman(p); for (const m of h.mons.list) { m.x = -20; m.z = 36; m.y = 0; } h.balls = []; for (let i = 0; i < 60; i++) { await new Promise((r) => setTimeout(r, 50)); if (h.balls.some((b) => b.by === k) || h.mons.list.some((m) => m.hp < m.max)) return true; } return false; }, kid);
ok(army, 'Snowman Army: a snowman throws at the monsters');

// ---- sled bonk, and the round ends clean ----
const bonk = await H.evaluate(async (k) => { const h = window.__snow.host, p = h.players.get(k); h.mons.list.splice(0); const m = h.mons.spawn('bandit', h.now()); m.hp = m.max = 5; Object.assign(p, { alive: true, sledBonk: 0 }); m.x = p.x + 0.8; m.z = p.z; m.y = p.y; p.sled = 14; h.sledTick(h.now()); return m.hp; }, kid);
ok(bonk === 2, 'riding into a monster bonks it');
await H.evaluate(() => { const h = window.__snow.host; h.mons.wave = 5; for (const m of h.mons.list.splice(0)) m.alive = false; h.mons.nextAt = h.now(); });
ok(await until(J, () => window.__snow.game.sky.name === 'night' && window.__snow.game.music.song === 'boss'), 'the Yeti brings the northern lights and the big music');
await sleep(6500); await shot(J, 'yeti-ipad'); await shot(H, 'yeti-laptop');
await H.evaluate(() => { const h = window.__snow.host; h.endRound(true); }); await sleep(500); await H.evaluate(() => window.__snow.host.handle('HOST', { t: 'start' }));
ok(await until(J, () => window.__snow.game.phase === 'play' && !Object.keys(window.__snow.game.cards).length), 'a new round starts without the old powers');
ok(!errors.length, 'no errors ' + errors.slice(0, 4).join(' | '));
await browser.close(); server.close();
console.log(`${results.filter(Boolean).length}/${results.length} passed`); process.exit(results.every(Boolean) ? 0 : 1);
