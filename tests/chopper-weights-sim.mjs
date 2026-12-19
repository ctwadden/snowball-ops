// Headless host sim: two-seat chopper, bot gunner, rockets, weight yard.
{ let s = 42; Math.random = () => ((s = (s * 16807) % 2147483647) / 2147483647); } // same bots every run
const ctx = new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => ctx), set: (o, k, v) => { o[k] = v; return true; } });
globalThis.document = { createElement: () => ({ getContext: () => ctx, toDataURL: () => 'data:image/jpeg;base64,AA' }) };
const root = '/Users/cdawg/Claude Code/snowball-ops/js/';
const { HostGame } = await import(root + 'host.js');
const { GYMS } = await import(root + 'world.js');
const { C } = await import(root + 'shared.js');
let T = 0; const sent = [];
const net = { send: (id, m) => sent.push([id, m]), broadcast: (m) => sent.push(['*', m]), kick() {} };
const h = new HostGame(net, { mode: 'teams', roundSec: 600 }); clearInterval(h._timer);
h.now = () => T; h.hostId = 'HOST';
h.broadcast = (m) => sent.push(['*', m]); h.sendTo = (id, m) => sent.push([id, m]);
const step = (sec) => { for (let i = 0; i < sec * 30; i++) { T += 1 / 30; h.tick(1 / 30); } };
h.handle('P', { t: 'hello', name: 'Pilot' }); h.handle('Q', { t: 'hello', name: 'Gunner' });
for (let i = 0; i < 8; i++) h.addBot();
h.startRound(); step(1);
const P = h.players.get('P'), Q = h.players.get('Q');
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
// Same team for P and Q.
Q.team = P.team;
const H = h.heli;
Object.assign(P, { x: H.x + 1, y: 0, z: H.z, alive: true }); h.handle('P', { t: 'use', p: [P.x, 0, P.z] });
ok(H.driver === 'P' && P.inHeli, 'first E = pilot');
Object.assign(Q, { x: H.x - 1, y: 0, z: H.z, alive: true, protectUntil: 0 }); h.handle('Q', { t: 'use', p: [Q.x, 0, Q.z] });
ok(H.gunner === 'Q' && Q.heliGun, 'second teammate E = gunner');
ok(sent.some(([, m]) => m.t === 'use' && m.what === 'heligun' && m.id === 'Q'), 'heligun broadcast');
h.handle('Q', { t: 'th', o: [H.x + 2.6, 1, H.z], v: [46, 0, 0], k: 'mg' }); ok(h.balls.some((b) => b.by === 'Q' && b.k === 'mg'), 'gunner can fire the gun');
h.handle('Q', { t: 'use', p: [0, 0, 0] }); ok(!H.gunner && !Q.inHeli, 'gunner E = jump out');
// Rockets.
h.handle('P', { t: 'th', o: [H.x, 2, H.z - 3], v: [0, 0, -42], k: 'rocket' }); ok(h.balls.some((b) => b.by === 'P' && b.k === 'shell'), 'pilot rocket spawns a shell');
h.handle('P', { t: 'th', o: [H.x, 2, H.z - 3], v: [0, 0, -42], k: 'rocket' }); ok(h.balls.filter((b) => b.by === 'P' && b.k === 'shell').length === 1, 'rocket cooldown holds');
// Bot gunner.
h.handle('P', { t: 'gunner' });
const g = H.gunner && h.players.get(H.gunner);
ok(g && g.isBot && g.team === P.team, 'B calls a bot teammate onto the gun');
// Hover the chopper over the middle and let the bot shoot.
let fired = 0, hits = 0; const g0 = g.hits;
for (let i = 0; i < 40 * 30; i++) {
  T += 1 / 30; const a = T * 0.2; h.handle('P', { t: 'st', p: [0, 9, 0], ry: 0, rx: 0, hk: [Math.sin(a) * 12, 9, Math.cos(a) * 8, a] }); h.tick(1 / 30);
}
fired = sent.filter(([, m]) => m.t === 'th' && m.by === g.id && m.k === 'mg').length;
ok(fired > 5, `bot gunner fires bursts (${fired} shots in 40s)`);
ok(g.hits - g0 > 0, `bot gunner hits enemies (${g.hits - g0} hits)`);
ok(Math.abs(g.x - H.x) < 0.01 && Math.abs(g.y - H.y) < 0.01, 'gunner rides with the chopper');
// Pilot leaves: bot gunner hops out after ~6s.
h.handle('P', { t: 'use', p: [H.x, H.y, H.z] }); step(7.5);
ok(!H.gunner && !g.inHeli, 'bot gunner leaves an empty chopper');
// Weight yard.
const G = GYMS[0]; Object.assign(P, { x: G.x, z: G.z + 0.3, y: 0, alive: true });
for (let i = 0; i < 12; i++) { h.handle('P', { t: 'rep' }); T += 0.35; }
ok(P.str === 2 && P.reps === 12, `12 good reps = strength 2 (got ${P.str}, reps ${P.reps})`);
for (let i = 0; i < 10; i++) { h.handle('P', { t: 'rep' }); T += 0.05; }
ok(P.reps <= 14, `reps faster than ${C.REP_MIN}s are ignored (reps ${P.reps})`);
const r0 = P.reps; T += 1; Object.assign(P, { x: 0, z: 0 }); h.handle('P', { t: 'rep' }); T += 0.4; h.handle('P', { t: 'rep' });
ok(P.reps === r0, 'no reps away from the weight yard');
const cap = C.BALL_MAX * (1 + 2 * C.STR_SPEED);
h.handle('P', { t: 'th', o: [0, 1.5, 0], v: [0, 0, -cap], k: undefined }); const b = h.balls.find((x) => x.by === 'P' && !x.k);
ok(b && Math.abs(Math.hypot(...b.v) - cap) < 0.01, `strength-2 throw keeps its speed (${b && Math.hypot(...b.v).toFixed(1)} m/s vs base max ${C.BALL_MAX})`);
// Bots visit the weight yard over time.
step(150);
const strong = [...h.players.values()].filter((p) => p.isBot && p.str > 0).length;
ok(strong > 0, `bots lift too (${strong} bots have strength after a few minutes)`);
ok(sent.some(([, m]) => m.t === 'snap' && m.hl && m.hl.length === 11), 'snapshot carries gunner aim');
console.log('done');
