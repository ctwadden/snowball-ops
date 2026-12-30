// Family vs. Snow Monsters, the Little Kid helper and dress-up (laptop host + iPad kid).
// Run: node monsters.mjs <game-folder> [folder for screenshots, or -] [part: 1 = helper and waves, 2 = Yeti and outfits; default both]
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


const SHOTS = process.argv[3] === '-' ? '' : process.argv[3], PART = process.argv[4] || '12'; const shot = async (P, n) => { if (SHOTS) await P.screenshot({ path: path.join(SHOTS, n + '.png') }); };
const until = async (P, f, arg, ms = 15000) => { try { await P.waitForFunction(f, arg, { timeout: ms }); return true; } catch { return false; } };
const H = await open(`${BASE}?auto=host&name=Dad&quality=low&mode=yeti&device=laptop`, 'host', { width: 1100, height: 700 });
await H.waitForFunction(() => window.__snow?.game?.myId && window.__snow.code, null, { timeout: 90000 });
const code = await H.evaluate(() => window.__snow.code);

// ---- 1. dress-up + helper on the iPad, before joining ----
const J = await open(`${BASE}?code=${code}&device=ipad`, 'kid', { width: 1180, height: 820 }, true);
await J.fill('#name', 'Kid'); await J.click('#btn-name'); await J.click('#btn-skip');
ok(await J.isVisible('#btn-dress') && await J.isVisible('#kid'), 'invited iPad player sees Dress up and the Little Kid helper before joining');
await shot(J, 'play-ipad');
await J.click('#btn-dress'); await sleep(900);
await J.click('[data-p=hat][data-k=bunny]'); await J.click('[data-p=coat][data-k=pink]'); await J.click('[data-p=acc][data-k=purple]'); await J.click('[data-p=trail][data-k=sparkle]');
await J.click('[data-p=hat][data-k=crown]');
ok(/unlocks at 8,000 XP/.test(await J.textContent('#dress-msg')), 'a locked hat says how to unlock it and is not put on');
await sleep(500); await shot(J, 'dress-ipad');
ok(await J.evaluate(() => { const c = document.querySelector('#dress .card').getBoundingClientRect(), d = document.getElementById('btn-dress-done').getBoundingClientRect(); return c.top >= 0 && c.bottom <= innerHeight && d.bottom <= c.bottom && !!document.querySelector('#dress-view canvas'); }), 'dress-up window fits the iPad, with a preview');
await J.click('#btn-dress-done'); await J.check('#kid'); await J.selectOption('#quality', 'low'); await J.click('#btn-join');
await J.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 90000 });
const kidId = await J.evaluate(() => window.__snow.game.myId), hostId = await H.evaluate(() => window.__snow.game.myId);
await sleep(600);
const seen = await H.evaluate((id) => { const p = window.__snow.game.players.get(id); return { look: p.info.look, kid: p.info.kid, color: p.info.color, team: p.info.team, mine: window.__snow.game.selfInfo.team }; }, kidId);
ok(seen.look.hat === 'bunny' && seen.look.trail === 'sparkle' && seen.color === 0xff6fb5, 'the other player sees the pink coat, bunny ears and trail');
ok(seen.kid === 1 && seen.team === 'red' && seen.mine === 'red', 'helper is on for the kid, and everyone is on one team');
for (const P of [H, J]) await P.evaluate(() => document.getElementById('btn-resume').click());

if (PART.includes('1')) {
// ---- 2. host switches the helper from the player list; the kid's own switch follows ----
await H.evaluate((id) => document.querySelector(`[data-kid="${id}"]`).click(), kidId);
ok(await until(J, () => document.getElementById('kid-live').checked === false && !window.__snow.game.selfInfo.kid), 'host can switch the helper off for a player');
await H.evaluate((id) => window.__snow.host.handle('HOST', { t: 'kidset', id, on: true }), kidId);
ok(await until(J, () => document.getElementById('kid-live').checked && !!window.__snow.game.selfInfo.kid), 'and back on');
const guest = await H.evaluate(([k, h]) => { const H = window.__snow.host; H.handle(k, { t: 'kidset', id: h, on: true }); return H.players.get(h).kid; }, [kidId, hostId]);
ok(!guest, 'a guest cannot switch it for somebody else');

// ---- 3. waves ----
await H.evaluate(() => window.__snow.host.handle('HOST', { t: 'start' }));
const freezeAi = () => H.evaluate(() => { const M = window.__snow.host.mons; M.think = () => {}; });
ok(await until(J, () => window.__snow.game.mons.size >= 5 && /Wave 1 of 6/.test(document.getElementById('mini').textContent), null, 20000), 'wave 1 arrives on the iPad');
ok(await H.evaluate(() => window.__snow.host.patrol.every((m) => !m.alive) && window.__snow.host.timeLeft() > 400), 'the old Frosty Patrol stays home and the round is 8 minutes');
const d0 = await H.evaluate(() => Math.min(...window.__snow.host.mons.list.map((m) => Math.min(...[...window.__snow.host.players.values()].map((p) => Math.hypot(p.x - m.x, p.z - m.z))))));
await sleep(3000);
const d1 = await H.evaluate(() => Math.min(...window.__snow.host.mons.list.map((m) => Math.min(...[...window.__snow.host.players.values()].map((p) => Math.hypot(p.x - m.x, p.z - m.z))))));
ok(d1 < d0 - 2 || d1 < 3, `monsters come for the players (${d0.toFixed(1)} m -> ${d1.toFixed(1)} m)`);
ok(await until(H, () => [...window.__snow.host.players.values()].some((p) => p.warmth < 95 || !p.alive), null, 25000), 'a Snow Imp bonk costs body heat');
await freezeAi(); await sleep(200);

// Put one monster in the open in front of a player and throw for real.
const stage = async (type, dist, off) => {
  const id = await H.evaluate(([type, dist]) => { const h = window.__snow.host, t = h.now(); for (const m of h.mons.list.splice(0)) m.alive = false; h.mons.waveAt = t; h.mons.nextAt = 0; const m = h.mons.spawn(type, t); m.x = -6; m.z = 40 - dist; m.y = 0; m.ry = Math.PI; for (const p of h.players.values()) { p.alive = true; p.warmth = 100; p.protectUntil = 0; } return m.id; }, [type, dist]);
  for (const [P, x] of [[H, -9], [J, -6]]) await P.evaluate(([x, off]) => { const g = window.__snow.game; g.pos.set(x, 0, 40); g.vel.set(0, 0, 0); g.yaw = off; g.pitch = 0.02; g.alive = true; g.ammo = 6; }, [x, off]);
  await sleep(1200); return id;
};
const hpOf = (id) => H.evaluate((id) => window.__snow.host.mons.get(id)?.hp ?? 0, id);
{
  // The same crooked throw (9 degrees off) with and without the helper.
  const id = await stage('brute', 16, 0.16), a = await hpOf(id);
  const go = async () => { await J.evaluate(() => { const g = window.__snow.game; g.yaw = 0.16; g.pitch = 0.02; g.throwBall(g.yaw, g.pitch, 0.4); }); await sleep(1600); };
  await go(); const b = await hpOf(id); ok(b < a, `helper on: a throw 9 degrees off still hits (health ${a} -> ${b})`);
  await H.evaluate((id) => window.__snow.host.handle('HOST', { t: 'kidset', id, on: false }), kidId); await sleep(400);
  await go(); ok(await hpOf(id) === b, 'helper off: the same throw misses');
  await H.evaluate((id) => window.__snow.host.handle('HOST', { t: 'kidset', id, on: true }), kidId); await sleep(300);
  await H.evaluate((id) => { const g = window.__snow.game, m = g.players.get(id); g.pos.set(-4, 0, 34); g.yaw = Math.PI * 0.9; }, kidId); await sleep(700); await shot(H, 'kid-outfit');
}
{
  const id = await stage('imp', 5, 0), before = await H.evaluate((id) => window.__snow.host.players.get(id).freezes, kidId);
  await J.evaluate(() => { const g = window.__snow.game; g.throwBall(0, 0, 0.5); });
  ok(await until(J, (id) => !window.__snow.game.mons.has(id), id, 5000) && await H.evaluate((id) => window.__snow.host.players.get(id).freezes, kidId) === before + 1, 'one snowball melts a Snow Imp and counts for the kid');
  const id2 = await stage('imp', 1.6, 0);
  await J.evaluate(() => window.__snow.game.meleeAttack());
  ok(await until(J, (id) => !window.__snow.game.mons.has(id), id2, 5000), 'the jacket button bonks a monster up close');
}
{
  // Friendly fire and the helper's softer hits.
  const r = await H.evaluate(([k, h]) => { const G = window.__snow.host, a = G.players.get(k), b = G.players.get(h); a.warmth = b.warmth = 100; a.toastyUntil = b.toastyUntil = 0;
    G.explode([a.x, 1, a.z], b, h, 5, 3, 60, 'bomb'); const friendly = a.warmth; G.chill(a, null, 40); G.chill(b, null, 40); const kid = a.warmth, dad = b.warmth; a.warmth = 100; const one = G.chill(a, null, 999); const left = a.warmth; a.warmth = b.warmth = 100; return { friendly, kid, dad, one, left }; }, [kidId, hostId]);
  ok(r.friendly === 100, 'family members cannot freeze each other'); ok(r.kid === 80 && r.dad === 60, `helper halves hits (kid ${r.kid}%, dad ${r.dad}%)`); ok(!r.one && r.left === 50, 'no single hit can freeze a player with the helper on');
}
{
  // A teammate next to you thaws you faster.
  const T = await H.evaluate(async ([k, h]) => { const G = window.__snow.host, a = G.players.get(h), b = G.players.get(k); const run = (near) => { a.alive = false; a.warmth = 0; a.frozenAt = G.now(); a.x = 0; a.z = 45; b.x = near ? 1 : 30; b.z = 45; b.alive = true; b.y = a.y = 0; const w0 = a.warmth; G.tick(1 / 30); return a.warmth - w0; }; const alone = run(false), pal = run(true); a.alive = true; a.warmth = 100; return { alone, pal }; }, [kidId, hostId]);
  ok(T.pal > T.alone * 2.5, `a teammate beside you thaws you ${(T.pal / T.alone).toFixed(1)}x faster`);
}

}
if (PART.includes('2')) {
// ---- 4. the Yeti ----
if (PART === '2') await H.evaluate(() => window.__snow.host.handle('HOST', { t: 'start' }));
await H.evaluate(() => { const M = window.__snow.host.mons; delete M.think; for (const m of M.list.splice(0)) m.alive = false; M.wave = 5; M.nextAt = window.__snow.host.now(); });
ok(await until(J, () => [...window.__snow.game.mons.values()].some((m) => m.type === 'yeti') && !!document.querySelector('#mini .boss'), null, 8000), 'the last wave brings the Yeti, with a health bar in the corner');
await H.evaluate(([k, h]) => { const G = window.__snow.host, B = G.mons.boss; for (const m of [...G.mons.list]) if (m !== B) G.mons.list.splice(G.mons.list.indexOf(m), 1); B.x = -6; B.z = 30; B.hold = G.now() + 2.5; B.stompAt = B.throwAt = G.now() + 2.5; }, [kidId, hostId]);
for (const [P, x] of [[H, -9], [J, -4]]) await P.evaluate((x) => { const g = window.__snow.game; g.pos.set(x, 0, 41); g.vel.set(0, 0, 0); g.yaw = 0; g.pitch = 0.12; }, x);
await sleep(1800); await shot(J, 'yeti-ipad'); await shot(H, 'yeti-laptop');
ok(await until(J, () => window.__snow.game.stompFx.length > 0, null, 20000), 'the Yeti walks up and a red stomp ring warns you'); await shot(J, 'stomp-ipad');
{
  // Standing in the ring hurts; jumping over it does not.
  const r = await H.evaluate(([k, h]) => { const G = window.__snow.host, a = G.players.get(h), b = G.players.get(k), B = G.mons.boss; const S = { x: 0, y: 0, z: 45, by: B.id }; for (const p of [a, b]) Object.assign(p, { alive: true, warmth: 100, protectUntil: 0, toastyUntil: 0, z: 45 }); a.x = 1; a.y = 0; b.x = 2; b.y = 1; G.mons.land(S); return [a.warmth, b.warmth]; }, [kidId, hostId]);
  ok(r[0] === 60 && r[1] === 100, `stomp: standing ${r[0]}%, jumping ${r[1]}%`);
}
const helpers = await H.evaluate(() => { const G = window.__snow.host, B = G.mons.boss, p = [...G.players.values()][0]; const n = G.mons.list.length; G.mons.hurt(B, B.max * 0.4, p, [B.x, 2, B.z]); return G.mons.list.length - n; });
ok(helpers >= 2, `hurt Yeti calls ${helpers} imps`);
await H.evaluate(() => { const G = window.__snow.host, B = G.mons.boss; G.mons.hurt(B, 999, [...G.players.values()][0], [B.x, 2, B.z]); });
ok(await until(J, () => /You beat the Yeti/.test(document.getElementById('sb-title').textContent), null, 9000), 'beating the Yeti wins the round for everyone');
ok(await J.evaluate(() => /Yeti horns/.test(document.getElementById('sb-title').textContent) && localStorage.getItem('snowops.yetiwin') === '1' && window.__snow.game.mons.size === 0), 'the win unlocks the Yeti horns, and the monsters are gone');
await sleep(900); await shot(J, 'win-ipad');

// ---- 5. switching modes puts everything back ----
await H.evaluate(() => { const h = window.__snow.host; h.handle('HOST', { t: 'mode', mode: 'teams' }); h.handle('HOST', { t: 'start' }); }); await sleep(900);
const back = await J.evaluate(() => { const g = window.__snow.game; return { m: g.mons.size, mode: g.mode, mine: g.selfInfo.team, color: g.selfInfo.color, other: [...g.players.values()][0].info.team, hat: g.selfInfo.look.hat }; });
ok(back.m === 0 && back.mode === 'teams' && back.mine !== back.other && back.color !== 0xff6fb5 && back.hat === 'bunny', 'Team Freeze: two teams again, coats show team colours, hats stay');
ok(await H.evaluate(() => window.__snow.host.patrol.every((m) => m.alive)), 'the Frosty Patrol is back in the other modes');

// ---- 6. iPhone: the dress-up window fits ----
{
  const P = await open(`${BASE}?device=ipad`, 'phone', { width: 740, height: 360 }, true);
  await P.fill('#name', 'Small'); await P.click('#btn-name'); await P.click('#btn-skip'); await P.click('#btn-dress'); await sleep(900); await shot(P, 'dress-phone');
  ok(await P.evaluate(() => { const d = document.getElementById('btn-dress-done').getBoundingClientRect(), l = document.getElementById('dress-parts').getBoundingClientRect(); return d.bottom <= innerHeight && d.top >= 0 && l.height > 120; }), 'dress-up fits an iPhone held sideways');
}
}
ok(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
console.log(`${results.filter(Boolean).length}/${results.length} passed`);
await browser.close(); server.close(); process.exit(results.every(Boolean) ? 0 : 1);
