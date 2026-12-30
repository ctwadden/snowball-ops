// Load test: 1 host + 7 joining "teachers" in separate headless Chrome contexts, over real PeerJS/WebRTC.
// Run (from a folder with playwright installed): node eight-players.mjs <game-folder> [seconds]
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
// Built-in static server for the game folder (argv[2]), so the test doesn't depend on another server.
const ROOT = path.resolve(process.argv[2] || '.');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u);
  if (!f.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404).end(); return; } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }).end(data); });
}).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const BASE = `http://127.0.0.1:${server.address().port}/`;
const SECS = +(process.argv[3] || 60);
const N = 8;
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--autoplay-policy=no-user-gesture-required'] });
const errors = [];
const pages = [];
async function open(url, label) {
  const ctx = await browser.newContext({ viewport: { width: 640, height: 400 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${label}: ${m.text()}`); });
  await page.goto(url);
  pages.push({ page, label });
  return page;
}
const t0 = Date.now();
const host = await open(`${BASE}?auto=host&name=Host%20Teacher&quality=low&mode=ctf&autoplay=1`, 'host');
await host.waitForFunction(() => window.__snow?.code, null, { timeout: 30000 });
const code = await host.evaluate(() => window.__snow.code);
console.log('room code', code, `(${((Date.now() - t0) / 1000).toFixed(1)}s)`);
for (let i = 1; i < N; i++) {
  // Render only some clients so the test machine isn't the bottleneck.
  const nr = i > 2 ? '&norender=1' : '';
  await new Promise((r) => setTimeout(r, 1500));
  await open(`${BASE}?auto=join&code=${code}&name=Teacher%20${i}&quality=low&autoplay=1${nr}`, `t${i}`);
}
try {
  await Promise.all(pages.map(({ page }) => page.waitForFunction(() => window.__snow?.game?.myId, null, { timeout: 30000 })));
} catch (e) {
  for (const { page, label } of pages) console.log(label, await page.evaluate(() => ({ id: window.__snow?.game?.myId, msg: document.getElementById('play-msg').textContent, net: !!window.__snow })));
  console.log(errors.join('\n')); await browser.close(); process.exit(1);
}
console.log('all joined', `(${((Date.now() - t0) / 1000).toFixed(1)}s)`);
await host.evaluate(() => window.__snow.host.handle('HOST', { t: 'start' }));
const start = Date.now();
await new Promise((r) => setTimeout(r, SECS * 1000));
const elapsed = (Date.now() - start) / 1000;
// Scripted combat over the network: t1 (blue) puts snow down the host's (red) jacket; t3 (blue) throws at t4 (red).
async function scripted(page, targetId, kind) {
  return page.evaluate(async ({ targetId, kind }) => {
    const g = window.__snow.game; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    window.__noAuto = true;
    let tries = 0;
    for (let i = 0; i < 6; i++) {
      const tp = g.players.get(targetId); if (!tp || !g.alive) { await sleep(800); continue; }
      const d = kind === 'mel' ? 1.4 : 4;
      g.pos.set(tp.cur.x + d, tp.cur.y, tp.cur.z); g.vel.set(0, 0, 0);
      g.yaw = Math.PI / 2; g.pitch = 0; // face -x, toward the target
      await sleep(250);
      const t2 = g.players.get(targetId); g.pos.set(t2.cur.x + d, t2.cur.y, t2.cur.z);
      if (kind === 'mel') { g.lastMelee = 0; g.meleeAttack(); } else { g.ammo = 6; g.lastThrow = 0; g.throwBall(g.yaw, -0.08, 0.3); }
      tries++; await sleep(1400);
    }
    return tries;
  }, { targetId, kind });
}
const ids = {};
for (const { page, label } of pages) ids[label] = await page.evaluate(() => window.__snow.game.myId);
// The Frosty Patrol throws at everyone; pause it so the scripted checks below are deterministic.
await host.evaluate(() => window.__snow.host.patrol.forEach((m) => { m.nextThrow = 1e12; }));
const patrolSeen = (await Promise.all(pages.map(({ page }) => page.evaluate(() => window.__snow.game.patrolMeshes.filter((m) => m.alive).length)))).every((n) => n === 2);
// Players stop wandering, and the snowball target stands on open ground, so a miss means a real fault.
await Promise.all(pages.map(({ page }, i) => page.evaluate((i) => { window.__noAuto = true; const g = window.__snow.game; for (const c in g.keys) g.keys[c] = false; if (i === 4) g.pos.set(-20, 0, -2); g.vel.set(0, 0, 0); }, i)));
await host.evaluate((id) => { const h = window.__snow.host, p = h.players.get(id); p.alive = true; p.warmth = 100; p.protectUntil = 0; h.broadcast({ t: 'thaw', id }); }, ids.t4);
await new Promise((r) => setTimeout(r, 500));
await Promise.all([scripted(pages[1].page, ids.host, 'mel'), scripted(pages[3].page, ids.t4, 'th')]);
// Snow bomb: Teacher 7 (blue) lobs one at Teacher 2 (red).
await host.evaluate((id) => { window.__snow.host.players.get(id).bombs = 2; }, ids.t7);
const bombHits0 = await host.evaluate((id) => window.__snow.host.players.get(id).hits, ids.t7);
await pages[2].page.evaluate(() => { const g = window.__snow.game; window.__noAuto = true; window.__pin = setInterval(() => { g.pos.set(-20, 0, -2); g.vel.set(0, 0, 0); }, 30); });
await new Promise((r) => setTimeout(r, 600));
await pages[7].page.evaluate(async (targetId) => {
  const g = window.__snow.game; window.__noAuto = true; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 2; i++) {
    const tp = g.players.get(targetId); if (!tp || !g.alive) { await sleep(1500); continue; }
    g.pos.set(tp.cur.x + 7, tp.cur.y, tp.cur.z); g.vel.set(0, 0, 0); g.yaw = Math.PI / 2; g.pitch = -0.5; g.bombs = 2;
    await sleep(250); g.throwBomb(); await sleep(2600);
  }
}, ids.t2);
await pages[2].page.evaluate(() => clearInterval(window.__pin));
const bombHits = (await host.evaluate((id) => window.__snow.host.players.get(id).hits, ids.t7)) - bombHits0;
console.log('patrol on all 8:', patrolSeen, '| bomb hits:', bombHits);
// Sniper: give Teacher 5 (blue) the Frost Scope and shoot Teacher 6 (red) from 15 m.
await host.evaluate((ids) => { const h = window.__snow.host; for (const id of ids) { const p = h.players.get(id); if (p) { p.alive = true; p.warmth = 100; p.protectUntil = 0; h.broadcast({ t: 'thaw', id }); } } }, [ids.t5, ids.t6, ids.t7, ids.t2]);
await pages[6].page.evaluate(() => { window.__noAuto = true; const g = window.__snow.game, k = g.keys; for (const c in k) k[c] = false; g.pos.set(-4, 0, 20); g.vel.set(0, 0, 0); g._sendState(); }); // open ground, so the shooter 15 m east isn't inside a building
await new Promise((r) => setTimeout(r, 800));
await host.evaluate((id) => { window.__snow.host.players.get(id).snipe = 3; }, ids.t5);
const snipeShots = await pages[5].page.evaluate(async (targetId) => {
  const g = window.__snow.game; const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); window.__noAuto = true; g.snipe = 3; let n = 0;
  for (let i = 0; i < 3; i++) {
    const tp = g.players.get(targetId); if (!tp || !g.alive || !tp.alive) { await sleep(1500); continue; }
    g.pos.set(tp.cur.x + 15, tp.cur.y, tp.cur.z); g.vel.set(0, 0, 0); g.yaw = Math.PI / 2; g.pitch = -0.03;
    await sleep(250); const t2 = g.players.get(targetId); g.pos.set(t2.cur.x + 15, t2.cur.y, t2.cur.z);
    g.zoomHeld = true; await sleep(50); const before = g.snipe; g.fireSnipe(); n++; window.__dbg = (window.__dbg || []).concat([[+g.pos.x.toFixed(1), +g.pos.y.toFixed(1), +g.pos.z.toFixed(1), +t2.cur.x.toFixed(1), +t2.cur.y.toFixed(1), +t2.cur.z.toFixed(1), before, g.snipe, g.alive, t2.alive]]); await sleep(1500);
  }
  return n;
}, ids.t6);
console.log('snipe debug', JSON.stringify(await pages[5].page.evaluate(() => window.__dbg)), JSON.stringify(await host.evaluate((id) => { const p = window.__snow.host.players.get(id); return [p.x, p.y, p.z, p.alive, p.inTank, p.mount]; }, ids.t6)));
// Snowman: Teacher 2 (red) builds one, Teacher 7 (blue) throws into it.
const smBuilt = await pages[2].page.evaluate(async () => {
  const g = window.__snow.game; window.__noAuto = true; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  g.pos.set(-12, 0, 20); g.vel.set(0, 0, 0); g.yaw = -Math.PI / 2; // face +x
  await sleep(300); g.ammo = 6; g.buildSnowman(); await sleep(800); return g.snowmen.size;
});
await host.evaluate((ids) => { const h = window.__snow.host; for (const id of ids) { const p = h.players.get(id); if (p) { p.alive = true; p.warmth = 100; p.protectUntil = 0; h.broadcast({ t: 'thaw', id }); } } }, [ids.t5, ids.t6, ids.t7, ids.t2]);
const smBefore = await host.evaluate(() => [...window.__snow.host.snowmen.values()].map((m) => [m.id, m.x, m.z, m.hp]));
// Everyone else steps well away first, so nobody bumps the thrower or walks into the throw.
await Promise.all(pages.map(({ page }, i) => i === 7 ? 0 : page.evaluate((i) => { window.__noAuto = true; const g = window.__snow.game; for (const c in g.keys) g.keys[c] = false; g.pos.set(-40 + i * 3, 0, 22 - 26); g.vel.set(0, 0, 0); }, i)));
await new Promise((r) => setTimeout(r, 500));
await pages[7].page.evaluate(async (sm) => {
  const g = window.__snow.game; window.__noAuto = true; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const [, x, z] = sm;
  for (let i = 0; i < 2; i++) { g.pos.set(x + 4, 0, z); g.vel.set(0, 0, 0); g.yaw = Math.PI / 2; g.pitch = 0; await sleep(250); g.pos.set(x + 4, 0, z); g.ammo = 6; g.lastThrow = 0; g.throwBall(g.yaw, -0.12, 0.25); await sleep(900); }
}, smBefore[0] || [0, -10, 20]);
const smAfter = await host.evaluate(() => [...window.__snow.host.snowmen.values()].map((m) => [m.id, m.hp]));
const smSeenEverywhere = (await Promise.all(pages.map(({ page }) => page.evaluate(() => window.__snow.game.snowmen.size)))).every((n) => n === 1);
console.log('sniper shots fired:', snipeShots, '| snowman built:', smBuilt, 'before:', JSON.stringify(smBefore), 'after:', JSON.stringify(smAfter), '| snowman visible on all 8:', smSeenEverywhere);
const hostState = await host.evaluate(() => {
  const h = window.__snow.host;
  return { phase: h.phase, caps: h.caps, players: [...h.players.values()].map((p) => ({ name: p.name, team: p.team, hits: p.hits, freezes: p.freezes, outs: p.outs })), conns: h.net.conns.size };
});
const clients = [];
for (const { page, label } of pages) {
  clients.push(await page.evaluate((label) => {
    const g = window.__snow.game;
    return { label, others: g.players.size, snaps: g.stats.snaps, throwsSeen: g.stats.throwsSeen, hitsSeen: g.stats.hitsSeen, jacketsSeen: g.stats.jacketsSeen, phase: g.phase, fps: null };
  }, label));
}
console.log('host:', JSON.stringify(hostState, null, 0));
console.table(clients.map((c) => ({ ...c, snapsPerSec: +(c.snaps / elapsed).toFixed(1) })));
const realErrors = errors.filter((e) => !/ERR_CONNECTION_RESET/.test(e));
const ok = realErrors.length === 0 && hostState.players.find((p) => p.name === 'Teacher 1').freezes > 0 && hostState.players.find((p) => p.name === 'Teacher 3').hits > 0 && hostState.players.find((p) => p.name === 'Teacher 5').freezes > 0 && smBefore.length === 1 && (smAfter.length === 0 || smAfter[0][1] < smBefore[0][3]) && smSeenEverywhere && patrolSeen && bombHits > 0 && hostState.players.length === N && clients.every((c) => c.others === N - 1 && c.snaps / elapsed > 10);
const totalHits = hostState.players.reduce((s, p) => s + p.hits, 0);
console.log(`players on host: ${hostState.players.length}, total hits: ${totalHits}, errors: ${realErrors.length} (+${errors.length - realErrors.length} local-server resets ignored)`);
if (realErrors.length) console.log(realErrors.slice(0, 15).join('\n'));
console.log(JSON.stringify({t1f: hostState.players.find((p) => p.name === "Teacher 1").freezes, t3h: hostState.players.find((p) => p.name === "Teacher 3").hits, t5f: hostState.players.find((p) => p.name === "Teacher 5").freezes, smBefore: smBefore.length, smAfter, smSeenEverywhere, patrolSeen, bombHits}));
console.log(ok ? 'PASS: 8 players, >10 updates/sec each; snowball hit, jacket freeze, sniper freeze, snow bomb and snowman block all registered; patrol seen by all over the network' : 'FAIL');
await browser.close(); server.close();
process.exit(ok ? 0 : 1);
