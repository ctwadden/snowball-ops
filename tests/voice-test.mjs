// Chat, quick chat and push-to-talk voice between 3 real browsers over PeerJS (fake microphone).
// Run: node voice-test.mjs <game-folder>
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
const host = await open(`${BASE}?auto=host&name=Host%20Red&quality=low&mode=teams`, 'host');
await host.waitForFunction(() => window.__snow?.code, null, { timeout: 30000 });
const code = await host.evaluate(() => window.__snow.code);
const blue = await open(`${BASE}?auto=join&code=${code}&name=Blue%20One&quality=low`, 'blue');
await sleep(1500);
const red2 = await open(`${BASE}?auto=join&code=${code}&name=Red%20Two&quality=low`, 'red2');
for (const p of [blue, red2]) await p.waitForFunction(() => window.__snow?.game?.myId && window.__snow.game.players.size >= 2, null, { timeout: 40000 });
await host.waitForFunction(() => window.__snow.game.players.size >= 2, null, { timeout: 20000 });
const teams = await host.evaluate(() => [...window.__snow.host.players.values()].map((p) => p.name + ':' + p.team));
console.log('teams', teams.join(', '));
const logOf = (p) => p.evaluate(() => document.getElementById('chat-log').innerText);
// 1) chat to all, 2) team chat from blue (only blue sees it), 3) quick chat "Enemy spotted" from red2 (team: host sees + ping)
await blue.evaluate(() => window.__snow.game.send({ t: 'chat', text: 'Hello everyone', team: false }));
await sleep(900);
await blue.evaluate(() => window.__snow.game.send({ t: 'chat', text: 'secret blue plan', team: true }));
await red2.evaluate(() => { const g = window.__snow.game; g.sendCallout(1); });
await sleep(1500);
const [hl, bl, rl] = [await logOf(host), await logOf(blue), await logOf(red2)];
const hostPings = await host.evaluate(() => window.__snow.game.pings.length);
const bluePings = await blue.evaluate(() => window.__snow.game.pings.length);
const chatOk = hl.includes('Hello everyone') && rl.includes('Hello everyone') && bl.includes('secret blue plan') && !hl.includes('secret') && !rl.includes('secret') && hl.includes('Enemy spotted') && !bl.includes('Enemy spotted') && hostPings === 1 && bluePings === 0;
console.log('chat:', JSON.stringify({ host: hl, blue: bl, red2: rl, hostPings, bluePings }), chatOk ? 'OK' : 'BAD');
// Voice: wait for calls to connect, then Red Two holds V.
await sleep(4000);
const calls = await Promise.all([host, blue, red2].map((p) => p.evaluate(() => window.__snow.game.voice ? window.__snow.game.voice.calls.size : -1)));
console.log('voice calls per player', calls.join(','));
await red2.evaluate(async () => { const g = window.__snow.game; g.keys.KeyV = true; await g.pushToTalk(true); });
await sleep(4000);
const callsAfter = await Promise.all([host, blue, red2].map((p) => p.evaluate(() => window.__snow.game.voice.calls.size)));
console.log('voice calls after Red Two turns mic on', callsAfter.join(','));
let hostHeard = false, blueHeard = false, level = 0;
for (let i = 0; i < 30 && !hostHeard; i++) {
  await sleep(300);
  hostHeard = await host.evaluate(() => document.getElementById('talkers').innerText.includes('Red Two'));
  level = await host.evaluate(() => Math.max(0, ...[...window.__snow.game.voice.calls.values()].map((e) => e.level)));
}
blueHeard = await blue.evaluate(() => document.getElementById('talkers').innerText.includes('Red Two'));
const micOn = await red2.evaluate(() => !!window.__snow.game.voice.mic && window.__snow.game.voice.talking);
await red2.evaluate(() => { const g = window.__snow.game; g.keys.KeyV = false; g.pushToTalk(false); });
await sleep(2500);
const stillTalking = await host.evaluate(() => document.getElementById('talkers').innerText.includes('Red Two'));
console.log('voice:', JSON.stringify({ micOn, hostHeardTeammate: hostHeard, peakLevel: +level.toFixed(1), enemyFarAwayHeard: blueHeard, stoppedAfterRelease: !stillTalking }));
const real = errors.filter((e) => !/Lost connection to server|reconnect|ERR_CONNECTION/.test(e));
const voiceOk = calls.every((n) => n === 0) && callsAfter.join() === '1,1,2' && micOn && hostHeard && !blueHeard && !stillTalking;
console.log('errors:', real.length ? real.slice(0, 5) : 0);
console.log(chatOk && voiceOk && !real.length ? 'PASS: chat, team chat, quick chat + ping, and push-to-talk voice (teammate hears, far enemy does not)' : 'FAIL');
await browser.close(); server.close(); process.exit(0);
