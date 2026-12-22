// Dec 2026 features: bigger map, rocket launcher vs tank/chopper, damage smoke, hidden ice traps, Snow Mind army, school 2nd floor/roof.
// Run: node new-features.mjs <game-folder>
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
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
const errors = [];
async function open(url, label, size = { width: 900, height: 600 }, touch = false) {
  const ctx = await browser.newContext({ viewport: size, hasTouch: touch });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/WebGL|GPU|peerjs|ICE|socket/i.test(m.text())) errors.push(`${label}: ${m.text()}`); });
  await page.goto(url); return page;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = []; const ok = (c, m) => { results.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + m); };

const H = await open(`${BASE}?auto=host&name=Host&quality=low&mode=teams`, 'host');
await H.waitForFunction(() => window.__snow?.game?.myId && window.__snow.code, null, { timeout: 40000 });
const code = await H.evaluate(() => window.__snow.code);
const J = await open(`${BASE}?auto=join&code=${code}&name=Kid&quality=low`, 'kid');
await J.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 40000 });
for (const P of [H, J]) await P.evaluate(() => document.getElementById('btn-resume')?.click());
await H.evaluate(() => { const h = window.__snow.host; if (h.phase !== 'play') h.startRound?.(); });
await sleep(1500);
// Put them on opposite teams, no spawn shield.
const ids = await H.evaluate(() => { const h = window.__snow.host, ps = [...h.players.values()]; ps[0].team = 'red'; ps[1].team = 'blue'; for (const p of ps) p.protectUntil = 0; h.sendRoster?.(); return ps.map((p) => p.id); });
const kidId = await J.evaluate(() => window.__snow.game.myId);
const hostId = await H.evaluate(() => window.__snow.game.myId);
const tp = (P, x, z, y = 0, yaw, pitch) => P.evaluate(([x, y, z, yaw, pitch]) => { const g = window.__snow.game; g.pos.set(x, y, z); g.vel.set(0, 0, 0); if (yaw != null) g.yaw = yaw; if (pitch != null) g.pitch = pitch; }, [x, y, z, yaw, pitch]);
const hp = (who) => H.evaluate((id) => { const p = window.__snow.host.players.get(id); return { alive: p.alive, warmth: p.warmth, x: p.x, z: p.z, y: p.y }; }, who);

// 1. Bigger map: walk past the old south edge into the Back Field, top of Sledding Hill.
{
  const W = await H.evaluate(async () => { const W = await import('./js/world.js'); return { MAP: W.MAP, hill: W.groundAt(W.SLED_HILL.x, W.SLED_HILL.z, 10), n: W.POWER_SPOTS.filter((s) => ['rocket', 'traps', 'mind'].includes(s.kind)).length }; });
  ok(W.MAP.maxZ >= 70 && W.MAP.maxX >= 60 && W.MAP.minX <= -60, `map is bigger (x ${W.MAP.minX}..${W.MAP.maxX}, z ${W.MAP.minZ}..${W.MAP.maxZ}, was -46..46, -34..36)`);
  ok(W.hill > 2, `Sledding Hill top stands at y ${W.hill.toFixed(2)}`);
  ok(W.n === 6, `rocket, ice-trap and Snow Mind pickups placed (${W.n})`);
  await tp(J, 8, 40, 0, Math.PI); // face south (+z), clear of the snow walls
  await J.evaluate(() => { window.__snow.game.keys.KeyW = true; }); await sleep(3500); await J.evaluate(() => { window.__snow.game.keys.KeyW = false; });
  const z = await J.evaluate(() => window.__snow.game.pos.z);
  ok(z > 45, `kid walked south into the Back Field (z 40 → ${z.toFixed(1)}; old wall was z 36)`);
}

// 2. Rocket launcher vs the tank: two rockets wreck it, smoke shows when it's damaged.
{
  await H.evaluate(() => { const h = window.__snow.host; const p = h.players.get(window.__snow.game.myId); p.rockets = 2; const g = window.__snow.game; g.rockets = 2; g.weapon = 'rocket'; });
  const T = await H.evaluate(() => { const t = window.__snow.host.tank; return { x: t.x, z: t.z, hp: t.hp }; });
  const sx = T.x + 9, sz = T.z + 9, yaw = Math.atan2(-(T.x - sx), -(T.z - sz));
  await tp(H, sx, sz, 0, yaw + 0.12, -0.02); await sleep(600); // a little off target: the rocket has to steer
  await H.evaluate(() => window.__snow.game.pressFire()); await sleep(80); await H.evaluate(() => window.__snow.game.releaseFire?.());
  await sleep(1800);
  const hp1 = await H.evaluate(() => window.__snow.host.tank.hp);
  ok(hp1 <= T.hp - 9 + 0.01, `rocket 1 steered into the tank (hp ${T.hp} → ${hp1})`);
  await sleep(1200);
  const smoke = await J.evaluate(() => window.__snow.game.particles.filter((q) => q.size0).length);
  ok(smoke > 0, `damaged tank is smoking on the kid's screen (${smoke} smoke puffs)`);
  if (process.env.SHOT) { await tp(J, T.x - 7, T.z + 5, 0, Math.atan2(-7, -(-5)), -0.12); await sleep(900); await J.screenshot({ path: process.env.SHOT }); await tp(J, 8, 49, 0); await sleep(300); }
  await H.evaluate(() => window.__snow.game.pressFire()); await sleep(80); await H.evaluate(() => window.__snow.game.releaseFire?.());
  await sleep(1800);
  const t2 = await H.evaluate(() => ({ hp: window.__snow.host.tank.hp, alive: window.__snow.host.tank.alive }));
  ok(!t2.alive, `rocket 2 wrecked the tank (alive ${t2.alive})`);
  ok(await H.evaluate(() => window.__snow.game.rockets === 0 && window.__snow.game.weapon === 'balls'), 'out of rockets: back to snowballs');
}

// 3. Rocket vs a flying chopper (proximity fuse).
{
  await H.evaluate(() => { const h = window.__snow.host; h.heli.y = 7; const p = h.players.get(window.__snow.game.myId); p.rockets = 1; p.lastLRocket = -99; const g = window.__snow.game; g.rockets = 1; g.weapon = 'rocket'; g.lastLRocket = 0; });
  const Hl = await H.evaluate(() => { const c = window.__snow.host.heli; return { x: c.x, y: c.y, z: c.z, hp: c.hp }; });
  const sx = Hl.x - 10, sz = Hl.z + 10, d = Math.hypot(10, 10), yaw = Math.atan2(-(Hl.x - sx), -(Hl.z - sz)), pitch = Math.atan2(Hl.y + 1.2 - 1.6, d);
  await tp(H, sx, sz, 0, yaw - 0.1, pitch); await sleep(700);
  await H.evaluate(() => window.__snow.game.pressFire()); await sleep(1800);
  const hp2 = await H.evaluate(() => window.__snow.host.heli.hp);
  ok(hp2 <= Hl.hp - 9 + 0.01, `rocket hit the hovering chopper (hp ${Hl.hp} → ${hp2})`);
  await H.evaluate(() => { window.__snow.host.heli.y = 0; });
}

// 4. Hidden ice trap: host's team sees it, the kid doesn't, the kid steps on it and freezes.
{
  await sleep(500);
  await H.evaluate(() => { const h = window.__snow.host; for (const p of h.players.values()) { p.alive = true; p.warmth = 100; p.protectUntil = 0; } const p = h.players.get(window.__snow.game.myId); p.traps = 3; window.__snow.game.traps = 3; });
  await tp(H, -20, 52, 0); await tp(J, -10, 52, 0); await sleep(700);
  await H.evaluate(() => window.__snow.game.placeTrap()); await sleep(700);
  const seen = await H.evaluate(() => [...window.__snow.game.trapMeshes.values()].map((g) => g.children.length));
  const kidSeen = await J.evaluate(() => [...window.__snow.game.trapMeshes.values()].map((g) => g.children.length));
  ok(seen.length === 1 && seen[0] > 0, `host sees the trap they hid (${seen})`);
  ok(kidSeen.length === 1 && kidSeen[0] === 0, `the enemy kid can't see it (${kidSeen.length} trap, ${kidSeen[0]} visible parts)`);
  await tp(H, -26, 52, 0); await sleep(1600);
  const before = await hp(kidId);
  await tp(J, -20, 52, 0); await sleep(900);
  const after = await hp(kidId);
  ok(before.alive && !after.alive, `kid stepped on the hidden trap and froze (alive ${before.alive} → ${after.alive})`);
  ok(await H.evaluate(() => window.__snow.game.trapMeshes.size === 0), 'the sprung trap is gone');
}

// 5. Snow Mind: snowmen stand still, then march and throw at the enemy for the timer, then stand still again.
{
  await H.evaluate((kid) => { const h = window.__snow.host; for (const p of h.players.values()) { p.alive = true; p.warmth = 100; p.protectUntil = 0; } h.patrol.forEach((m) => { m.alive = false; }); }, kidId);
  await tp(J, 0, 72, 0); await tp(H, -40, 30, 0, 0);
  await sleep(500);
  const built = await H.evaluate(() => { const h = window.__snow.host, p = h.players.get(window.__snow.game.myId); const out = []; for (const [x, z] of [[-14, 56], [14, 56]]) { p.x = x; p.z = z + 1.7; p.y = 0; p.ry = 0; p.lastBuild = -99; h.buildSnowman(p); } return [...h.snowmen.values()].map((m) => [m.x, m.z]); });
  await tp(H, -40, 30, 0); await sleep(2500);
  const still = await H.evaluate(() => [...window.__snow.host.snowmen.values()].map((m) => [m.x, m.z]));
  ok(built.length === 2 && JSON.stringify(built) === JSON.stringify(still), `before the power, the ${built.length} snowmen stand still`);
  const w0 = (await hp(kidId)).warmth;
  await H.evaluate((kid) => {
    const h = window.__snow.host; window.__army = { thrown: 0, hits: 0, minW: 100 };
    const sb = h.spawnBall.bind(h); h.spawnBall = (...a) => { if (h.mind) window.__army.thrown++; return sb(...a); };
    const ch = h.chill.bind(h); h.chill = (v, by, amt) => { if (v.id === kid && h.mind) window.__army.hits++; const r = ch(v, by, amt); window.__army.minW = Math.min(window.__army.minW, v.warmth); return r; };
    h.startMind(h.players.get(window.__snow.game.myId));
  }, kidId);
  await sleep(4000);
  const moved = await H.evaluate(() => [...window.__snow.host.snowmen.values()].map((m) => [m.x, m.z, m.army]));
  const dist0 = Math.hypot(built[0][0] - 0, built[0][1] - 72), dist1 = Math.hypot(moved[0][0] - 0, moved[0][1] - 72);
  ok(moved.every((m) => m[2]) && dist1 < dist0 - 3, `Snow Mind: snowmen march on the kid (${dist0.toFixed(1)} m → ${dist1.toFixed(1)} m)`);
  const kidSees = await J.evaluate(() => [...window.__snow.game.snowmen.values()].map((m) => [+m.g.position.x.toFixed(1), +m.g.position.z.toFixed(1)]));
  ok(kidSees.length === 2 && Math.hypot(kidSees[0][0] - moved[0][0], kidSees[0][1] - moved[0][1]) < 2.5, `kid sees them moving too (${JSON.stringify(kidSees[0])})`);
  await sleep(3000);
  const A = await H.evaluate(() => ({ ...window.__army, sm: [...window.__snow.host.snowmen.values()].map((m) => [+m.x.toFixed(1), +m.z.toFixed(1), m.target]) }));
  const k = await hp(kidId);
  ok(A.thrown > 0 && A.hits > 0, `the snowman army threw at the kid (${A.thrown} snowballs, ${A.hits} hits, warmth down to ${A.minW.toFixed(0)}) ${A.hits ? '' : JSON.stringify(A.sm) + ' kid ' + k.x.toFixed(1) + ',' + k.z.toFixed(1)}`);
  // 3rd snowman built during the power joins the army.
  await H.evaluate(() => { const h = window.__snow.host, p = h.players.get(window.__snow.game.myId); p.x = -24; p.z = 60; p.ry = Math.PI; p.lastBuild = -99; h.buildSnowman(p); });
  await sleep(1500);
  ok(await H.evaluate(() => [...window.__snow.host.snowmen.values()].filter((m) => m.army).length === 3), 'a snowman built during the power joins the army');
  ok(await J.evaluate(() => /ENEMY SNOW MIND/.test(document.getElementById('powerhud')?.textContent || document.body.textContent)), 'kid gets the enemy Snow Mind warning');
  await H.evaluate(() => { window.__snow.host.mind.until = 0; }); await sleep(1000);
  const p1 = await H.evaluate(() => [...window.__snow.host.snowmen.values()].map((m) => [m.x, m.z, m.army]));
  await sleep(2000);
  const p2 = await H.evaluate(() => [...window.__snow.host.snowmen.values()].map((m) => [m.x, m.z, m.army]));
  ok(p1.every((m) => !m[2]) && JSON.stringify(p1) === JSON.stringify(p2), 'power over: snowmen stand still again');
}

// 6. School: the stairs lead to the 2nd floor and the roof (collision only, no walking sim here).
{
  const s = await H.evaluate(async () => { const W = await import('./js/world.js'); return { floor: W.groundAt(1.6, -28, 6), roof: W.groundAt(-3, -28, 12) }; });
  ok(s.floor > 4 && s.floor < 5 && s.roof > 8.5, `school 2nd floor at y ${s.floor.toFixed(2)}, roof at y ${s.roof.toFixed(2)}`);
}

ok(errors.length === 0, `no page errors (${errors.length})`); if (errors.length) console.log(errors.slice(0, 6).join('\n'));
console.log(results.every(Boolean) ? 'ALL PASS' : 'SOME FAILED');
await browser.close(); server.close(); process.exit(results.every(Boolean) ? 0 : 1);
