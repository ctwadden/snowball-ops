// Headless rounds of Family vs. Snow Monsters played by bots: does every wave end, does the Yeti stomp, is it beatable?
// Run: node monsters-sim.mjs <game-folder> [players] [rounds] [easy|normal|hard]
import path from 'node:path';
const ctx = new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => ctx), set: (o, k, v) => { o[k] = v; return true; } });
globalThis.document = { createElement: () => ({ getContext: () => ctx, toDataURL: () => 'data:image/jpeg;base64,AA' }) };
const N = +(process.argv[3] || 2), R = +(process.argv[4] || 4), DIFF = process.argv[5] || 'normal', root = path.resolve(process.argv[2] || '.') + '/js/';
let s = 7 + N; Math.random = () => ((s = (s * 16807) % 2147483647) / 2147483647);
const { HostGame } = await import(root + 'host.js');
let wins = 0, stomps = 0;
for (let r = 0; r < R; r++) {
  let T = 0, swats = 0, st = 0, by = 0, pops = 0, most = 0; const marks = [];
  const h = new HostGame({ send() {}, broadcast() {}, kick() {} }, { mode: 'yeti', roundSec: 300, diff: DIFF }); clearInterval(h._timer);
  h.now = () => T; h.hostId = 'HOST'; let end = null;
  h.broadcast = (m) => { if (m.t === 'wave') marks.push(Math.round(T)); if (m.t === 'stomp') st++; if (m.t === 'hit' && m.k === 'swat') swats++; if (m.t === 'th' && m.k === 'yball') by++; if (m.t === 'phase' && m.phase === 'end') end = m; };
  h.sendTo = () => {};
  for (let i = 0; i < N; i++) h.addBot();
  h.mons.size = () => N; // these bots stand in for real players
  const os = h.mons.openSpot.bind(h.mons); h.mons.openSpot = (...a) => { if (a[1] === 10) pops++; return os(...a); };
  h.startRound();
  while (!end && T < 660) { T += 1 / 30; h.tick(1 / 30); most = Math.max(most, h.mons.list.length); }
  if (end?.win) wins++; stomps += st;
  console.log(`${N} players: ${end?.win ? 'WON ' : 'LOST'} at ${Math.round(T)}s, waves at ${marks.join('/')}, bonks ${swats}, stomps ${st}, giant snowballs ${by}, frozen ${end?.roster.map((p) => p.outs)}, melted ${end?.roster.map((p) => p.freezes)}, most at once ${most}, popped closer ${pops}`);
}
const ok = (DIFF === 'hard' || wins >= Math.ceil(R / 2)) && stomps > 0;
console.log(`${ok ? 'PASS' : 'FAIL'} ${N} players ${DIFF}: won ${wins}/${R}, ${stomps} stomps`);
process.exit(ok ? 0 : 1);
