// Runs only in the host's browser: the authoritative game (body heat, snowballs, hits, flags, bots, round timer).
import * as THREE from '../vendor/three.module.js';
import { C, TEAMS, MODES, FFA_COLORS, stepBall, sweptHit, throwVelocity, aimVelocity, bounceBall, cleanName, strMul, solveAim, homeRocket, MON } from './shared.js';
import { BOXES, setBroken, boxDist, MAP, SPAWNS, PILES, FLAG_HOMES, HILLS, POWER_SPOTS, TURRETS, TANK_HOME, HELI_HOME, PATROL_ROUTE, setVehicleBox, GYMS, nearGym, collide, groundAt, clearLine, nearPile, solidAt, addSnowman, removeSnowman } from './world.js';
import { defaultFace, safeFaceData } from './face.js';
import { Monsters } from './monsters.js';
import { cleanLook, coatHex, randomLook } from './look.js';
import { CARD_TIME, DIFF, dealCards } from './cards.js';
import { SKIES, autoSky } from './sky.js';
const TRIPLE = [-0.075, 0.075];
const turnY = (v, a) => [v[0] * Math.cos(a) + v[2] * Math.sin(a), v[1], v[2] * Math.cos(a) - v[0] * Math.sin(a)];

const BOT_NAMES = ['Snowbot Sanderson', 'Robo-Sub Reilly', 'Frosty McGrader', 'Bot Ms. Blizzard', 'Mr. Flurry-Bot', 'Coach Icicle', 'Librarian 3000', 'Auto-Vice-Principal', 'Sleetbot Singh', 'Unit Plan Unit'];

export class HostGame {
  constructor(net, opts) {
    this.net = net;
    this.mode = MODES[opts.mode] ? opts.mode : 'ffa';
    this.sky = SKIES[opts.sky] ? opts.sky : 'auto'; this.diff = DIFF[opts.diff] ? opts.diff : 'normal'; this.roundN = 0;
    this.roundSec = opts.roundSec || 300;
    this.players = new Map();
    this.balls = [];
    this.ballSeq = 1;
    this.phase = 'lobby';
    this.endsAt = 0;
    this.toLocal = () => {};   // set by main.js: delivers host messages to the host's own client
    this.snapAcc = 0;
    this.colorSeq = 0;
    this.caps = { red: 0, blue: 0 };
    this.resetFlags();
    this.wrecks = new Map(); for (const b of BOXES) if (b.off) setBroken(b.i, false);
    this.snowmen = new Map(); this.smSeq = 1;
    this.powers = POWER_SPOTS.map((w, i) => ({ ...w, i, on: true, back: 0 }));
    this.turrets = TURRETS.map((u, i) => ({ ...u, y: u.y || 0, i, user: null }));
    this.resetTank(); this.resetHeli();
    this.patrol = PATROL_ROUTE.slice(0, 2).map((_, i) => this.newPatrol(i));
    this.blastSeen = new Map();
    this.strikes = []; this.drones = []; this.firstFreeze = false; this.hill = null;
    this.traps = []; this.trapSeq = 1; this.mind = null; this.mons = new Monsters(this);
    net.onJoin = () => {};
    net.onMessage = (id, msg) => this.handle(id, msg);
    net.onLeave = (id) => this.removePlayer(id);
    this._timer = setInterval(() => this.tick(1 / 30), 1000 / 30);
  }
  destroy() { clearInterval(this._timer); }
  now() { return performance.now() / 1000; }
  get teamMode() { return MODES[this.mode].teams; }
  get coop() { return !!MODES[this.mode].coop; }
  // Your own coat colour shows when it isn't needed to tell the two teams apart.
  colorFor(p) { return this.teamMode && !this.coop ? TEAMS[p.team].color : coatHex(p.look) ?? (p.baseColor ??= FFA_COLORS[this.colorSeq++ % FFA_COLORS.length]); }

  // ---------- messaging ----------
  sendTo(id, msg) { if (id === this.hostId) this.toLocal(msg); else this.net.send(id, msg); }
  broadcast(msg, except) { this.net.broadcast(msg, except); if (except !== this.hostId) this.toLocal(msg); }
  // Sky and difficulty: the host picks, everyone sees the same.
  get D() { return DIFF[this.diff]; }
  env() { return { sky: this.sky === 'auto' ? (this.phase === 'lobby' ? 'sunset' : autoSky(this.roundN, this.coop, this.mons.wave, C.WAVES)) : this.sky, pick: this.sky, diff: this.diff }; }
  sendEnv() { this.broadcast({ t: 'env', env: this.env() }); }
  // Power cards.
  card(p, k) { return p?.cards?.[k] || 0; }
  dealAll() { for (const p of this.players.values()) { p.offer = dealCards(p.cards); if (p.isBot) this.takeCard(p, p.offer[0]); else this.sendTo(p.id, { t: 'cards', k: p.offer, sec: CARD_TIME }); } }
  takeCard(p, k) {
    if (!p.offer?.includes(k)) return;
    p.offer = null; p.cards[k] = (p.cards[k] || 0) + 1;
    if (k === 'strike') p.strike += 2;
    this.broadcast({ t: 'card', id: p.id, k, n: p.cards[k] });
    if (this.mons.nextAt && ![...this.players.values()].some((q) => q.offer)) this.mons.nextAt = Math.min(this.mons.nextAt, this.now() + 3);
  }
  feed(text) { this.broadcast({ t: 'feed', text }); }

  publicInfo(p) {
    return { id: p.id, name: p.name, dom: p.dom, verified: p.verified, team: p.team, color: p.color, isBot: !!p.isBot, hits: p.hits, freezes: p.freezes, outs: p.outs, caps: p.caps, look: p.look, kid: p.kid ? 1 : 0 };
  }
  rosterMsg() { return [...this.players.values()].map((q) => this.publicInfo(q)); }

  pickTeam() {
    if (!this.teamMode) return null;
    if (this.coop) return 'red';
    let r = 0, b = 0; for (const p of this.players.values()) { if (p.team === 'red') r++; else if (p.team === 'blue') b++; }
    return r <= b ? 'red' : 'blue';
  }

  addPlayer(id, info, isBot = false) {
    const team = this.pickTeam();
    const p = {
      id, isBot, team, color: 0, look: isBot ? randomLook() : cleanLook(info.look), kid: !isBot && !!info.kid,
      name: cleanName(info.name), dom: String(info.dom || '').slice(0, 40), verified: !!info.verified,
      face: safeFaceData(info.face) || defaultFace(this.players.size + 3),
      x: 0, y: 0, z: 0, ry: 0, rx: 0, vy: 0, crouch: false, charge: 0,
      alive: true, warmth: C.WARM_MAX, lastHit: 0, frozenAt: 0, protectUntil: 0,
      hits: 0, freezes: 0, outs: 0, caps: 0, ammo: C.AMMO_MAX, lastThrow: 0, lastMelee: 0, snipe: 0, scoop: false, zoom: false, lastBuild: 0, blast: 0, blasting: false, bombs: 0, toastyUntil: 0, mount: -1, inTank: false, inHeli: false, lastMg: 0,
      streak: 0, best: 0, heads: 0, longShot: 0, rides: 0, multi: 0, lastFrz: 0, nemesis: null, drone: 0, strike: 0, hillT: 0,
      heliGun: false, lastRocket: -99, str: 0, reps: 0, lastRep: 0, lifting: false, rockets: 0, lastLRocket: -99, traps: 0, cards: {}, offer: null, sled: 0, sledBonk: 0,
    };
    p.color = this.colorFor(p);
    this.players.set(id, p);
    this.spawn(p, false);
    this.broadcast({ t: 'join', p: this.publicInfo(p) }, id);
    this.sendTo(id, { t: 'welcome', you: id, env: this.env(), wrecks: [...this.wrecks.keys()], mode: this.mode, phase: this.phase, tl: this.timeLeft(), roster: this.rosterMsg(), spawn: [p.x, p.y, p.z, p.ry], caps: this.caps, snowmen: [...this.snowmen.values()].map((m) => this.smInfo(m)), powers: this.powers.map((w) => (w.on ? 1 : 0)), tur: this.turrets.map((u) => u.user), tank: this.tank.driver, heli: this.heli.driver, traps: this.traps.map((r) => this.trapInfo(r)), mind: this.mindInfo() });
    // Faces go one per message (each message must stay under PeerJS's 16 KB limit).
    this.broadcast({ t: 'face', id, face: p.face }, id);
    for (const q of this.players.values()) if (q.id !== id) this.sendTo(id, { t: 'face', id: q.id, face: q.face });
    this.feed(`${p.name} joined`);
    return p;
  }

  removePlayer(id) {
    const p = this.players.get(id); if (!p) return;
    this.dropFlagOf(p); this.leaveVehicle(p);
    for (const m of [...this.snowmen.values()]) if (m.owner === id) this.killSnowman(m, false);
    this.players.delete(id);
    this.broadcast({ t: 'leave', id });
    this.feed(`${p.name} left`);
  }

  addBot() {
    const n = [...this.players.values()].filter((p) => p.isBot).length;
    const id = 'bot' + Math.random().toString(36).slice(2, 7);
    const p = this.addPlayer(id, { name: BOT_NAMES[n % BOT_NAMES.length], face: defaultFace(n + 1) }, true);
    p.bot = { wander: null, strafe: 1, nextThink: 0, nextThrow: this.now() + 2 + Math.random() * 2, target: null, role: n % 2 ? 'attack' : 'defend' };
  }
  removeBot() { const b = [...this.players.values()].reverse().find((p) => p.isBot); if (b) this.removePlayer(b.id); }

  handle(id, msg) {
    const p = this.players.get(id);
    switch (msg.t) {
      case 'hello':
        if (this.requireVerified && !msg.verified && id !== this.hostId) { this.net.send(id, { t: 'denied' }); setTimeout(() => this.net.kick(id), 300); return; }
        if (!p) this.addPlayer(id, msg);
        break;
      case 'st':
        if (!p || !Array.isArray(msg.p)) return;
        if (p.alive) {
          const [x, y, z] = msg.p.map(Number);
          if ([x, y, z].every(Number.isFinite)) { p.x = x; p.y = y; p.z = z; }
          if (p.inTank && Array.isArray(msg.tk) && this.tank.alive) {
            const [tx, tz, tr] = msg.tk.map(Number);
            if ([tx, tz, tr].every(Number.isFinite)) { Object.assign(this.tank, { x: tx, z: tz, ry: tr, go: Math.sign(+msg.tk[3] || 0) }); setVehicleBox('tank', tx, tz, true); }
          }
          if (p.inHeli && this.heli.driver === id && Array.isArray(msg.hk) && this.heli.alive) {
            const [hx, hy, hz, hr] = msg.hk.map(Number);
            if ([hx, hy, hz, hr].every(Number.isFinite)) { Object.assign(this.heli, { x: hx, y: Math.max(0, Math.min(C.HELI_MAX_Y, hy)), z: hz, ry: hr }); setVehicleBox('heli', hx, hz, true, this.heli.y); }
          }
        }
        p.sled = p.alive && !p.inTank && !p.inHeli && p.mount < 0 ? Math.max(0, Math.min(C.SLED_MAX, +msg.sl || 0)) : 0;
        p.ry = +msg.ry || 0; p.rx = +msg.rx || 0; p.crouch = !!msg.c; p.charge = Math.max(0, Math.min(1, +msg.ch || 0)); p.scoop = !!msg.sc; p.zoom = !!msg.zm; p.lifting = !!msg.lf && nearGym(p.x, p.z, C.GYM_R + 0.6) >= 0;
        break;
      case 'th': {
        if (!p || !p.alive || this.phase === 'end') return;
        const t = this.now();
        const o = (msg.o || []).map(Number), v = (msg.v || []).map(Number);
        if (o.length !== 3 || v.length !== 3 || ![...o, ...v].every(Number.isFinite)) return;
        const capV = (cap) => { const sp = Math.hypot(v[0], v[1], v[2]); if (sp > cap) { const k = cap / sp; v[0] *= k; v[1] *= k; v[2] *= k; } };
        if (msg.k === 'mg') {
          if ((p.mount < 0 && !p.inHeli) || t - p.lastMg < C.MG_EVERY * 0.75) return;
          p.lastMg = t; capV(C.MG_SPEED + 3); this.spawnBall(id, o, v, id, 'mg'); return;
        }
        if (msg.k === 'shell') {
          if (p.inTank && this.tank.alive && t - this.tank.lastShot >= C.TANK_EVERY * 0.85) { this.tank.lastShot = t; capV(C.TANK_SHELL + 3); this.spawnBall(id, o, v, id, 'shell'); }
          return;
        }
        if (msg.k === 'rocket') {
          if (!p.inHeli || this.heli.driver !== id || !this.heli.alive || t - p.lastRocket < C.ROCKET_EVERY * 0.85) return;
          p.lastRocket = t; capV(C.ROCKET_SPEED + 3); this.spawnBall(id, o, v, id, 'shell'); return;
        }
        if (msg.k === 'lrocket') {
          if (p.rockets < 1 || p.inTank || p.inHeli || p.mount >= 0 || t - p.lastLRocket < C.LROCKET_EVERY * 0.8) return;
          p.rockets--; p.lastLRocket = t; capV(C.LROCKET_SPEED + 3); this.spawnBall(id, o, v, id, 'lrocket'); return;
        }
        if (msg.k === 'bomb') {
          if (p.bombs < 1 || p.inTank || p.inHeli) return;
          p.bombs--; capV(C.BOMB_SPEED + 3); this.spawnBall(id, o, v, id, 'bomb'); return;
        }
        if (p.inTank || p.inHeli || p.mount >= 0 || t - p.lastThrow < C.THROW_COOLDOWN * 0.8 * Math.pow(0.62, this.card(p, 'quick'))) return;
        p.lastThrow = t;
        const snipe = msg.k === 'snipe' && p.snipe > 0;
        if (snipe) p.snipe--;
        const cap = snipe ? C.SNIPE_SPEED + 5 : C.BALL_MAX * strMul(p.str) + 4;
        const sp = Math.hypot(v[0], v[1], v[2]);
        if (sp > cap) { const k = cap / sp; v[0] *= k; v[1] *= k; v[2] *= k; }
        this.spawnBall(id, o, v, id, snipe ? 'snipe' : undefined);
        if (!snipe && this.card(p, 'triple')) for (const a of TRIPLE) this.spawnBall(id, o, turnY(v, a), id);
        break;
      }
      case 'build': if (p && !p.inTank && !p.inHeli && p.mount < 0) this.buildSnowman(p); break;
      case 'trap': if (p) this.setTrap(p); break;
      case 'use':
        if (!p) return;
        if (p.alive && !p.inTank && !p.inHeli && p.mount < 0 && Array.isArray(msg.p)) { const [x, y, z] = msg.p.map(Number); if ([x, y, z].every(Number.isFinite)) { p.x = x; p.y = y; p.z = z; } }
        this.use(p); break;
      case 'bl': if (p) { p.blasting = !!msg.on && p.blast > 0 && p.alive; } break;
      case 'mel': if (p) this.melee(p); break;
      case 'start': if (id === this.hostId) this.startRound(); break;
      case 'card': if (p) this.takeCard(p, msg.k); break;
      case 'env': if (id === this.hostId) { if (msg.sky === 'auto' || SKIES[msg.sky]) this.sky = msg.sky; if (DIFF[msg.diff]) this.diff = msg.diff; this.sendEnv(); } break;
      case 'call': if (p) this.callIn(p, msg.k, msg.at); break;
      case 'rep': if (p) this.addRep(p); break;
      case 'gunner': if (p) this.botGunner(p); break;
      case 'chat': case 'qc': {
        if (!p) break;
        const t = this.now(); if (t - (p.lastChat || 0) < (msg.t === 'qc' ? 0.8 : 0.6)) break; p.lastChat = t;
        const team = this.teamMode && p.team && (msg.t === 'qc' || !!msg.team);
        let out;
        if (msg.t === 'chat') { const text = String(msg.text || '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); if (!text) break; out = { t: 'chat', by: id, text, team: !!team }; }
        else { const i = msg.i | 0; if (i < 0 || i > 7) break; out = { t: 'qc', by: id, i, team: !!team }; if (Array.isArray(msg.at)) out.at = [+msg.at[0] || 0, +msg.at[1] || 0]; }
        if (team) { for (const q of this.players.values()) if (!q.isBot && q.team === p.team) this.sendTo(q.id, out); }
        else this.broadcast(out);
        break;
      }
      case 'bot+': if (id === this.hostId) this.addBot(); break;
      case 'bot-': if (id === this.hostId) this.removeBot(); break;
      case 'mode': if (id === this.hostId && MODES[msg.mode] && msg.mode !== this.mode) { const was = this.coop; this.mode = msg.mode; this.mons.reset(); this.reteam(); if (this.phase === 'play' && (was || this.coop)) this.startRound(); } break;
      // Dress-up and the Little Kid helper: your own, or (host only) switch the helper for somebody else.
      case 'opt': if (p) { if (msg.look) p.look = cleanLook(msg.look); if ('kid' in msg) p.kid = !!msg.kid; this.sendInfo(p); } break;
      case 'kidset': { const q = id === this.hostId && this.players.get(msg.id); if (q && !q.isBot) { q.kid = !!msg.on; this.sendInfo(q); } break; }
      case 'kick':
        if (id === this.hostId && msg.id !== this.hostId) {
          const q = this.players.get(msg.id);
          if (q && !q.isBot) this.net.kick(msg.id);
          this.removePlayer(msg.id);
        }
        break;
    }
  }

  sendInfo(p) { p.color = this.colorFor(p); this.broadcast({ t: 'info', p: this.publicInfo(p) }); }

  reteam() {
    let i = 0;
    for (const p of this.players.values()) {
      p.team = this.coop ? 'red' : this.teamMode ? (i++ % 2 ? 'blue' : 'red') : null;
      p.color = this.colorFor(p);
    }
    this.resetFlags();
    this.broadcast({ t: 'roster', mode: this.mode, roster: this.rosterMsg() });
  }

  timeLeft() { return this.phase === 'play' ? Math.max(0, this.endsAt - this.now()) : this.roundSec; }

  startRound() {
    this.phase = 'play'; this.roundN++;
    const sec = this.coop ? Math.max(C.COOP_SEC, this.roundSec) : this.roundSec;
    this.endsAt = this.now() + sec;
    this.balls = [];
    this.caps = { red: 0, blue: 0 };
    this.resetFlags();
    this.clearSnowmen();
    for (const w of this.powers) if (!w.on) { w.on = true; this.broadcast({ t: 'pw', i: w.i, on: 1 }); }
    for (const p of this.players.values()) this.leaveVehicle(p);
    this.resetTank(); this.broadcast({ t: 'tankback' }); this.resetHeli(); this.broadcast({ t: 'heliback' });
    this.patrol = this.patrol.map((m) => this.newPatrol(m.i));
    this.mons.reset();
    if (this.coop) { this.mons.start(this.now()); for (const m of this.patrol) { m.alive = false; m.back = Infinity; } }
    this.clearWrecks(); this.traps = []; this.broadcast({ t: 'trap', ev: 'clear' }); this.endMind(false);
    this.strikes = []; this.drones = []; this.firstFreeze = false; this.hill = this.mode === 'koth' ? { i: 0, x: HILLS[0][0], z: HILLS[0][1], moveAt: this.now() + C.HILL_MOVE, owner: 0 } : null;
    for (const p of this.players.values()) { Object.assign(p, { streak: 0, best: 0, heads: 0, longShot: 0, rides: 0, multi: 0, nemesis: null, drone: 0, strike: 0, hillT: 0 }); p.snipe = 0; p.blast = 0; p.blasting = false; p.bombs = 0; p.rockets = 0; p.traps = 0; p.toastyUntil = 0; p.hits = p.freezes = p.outs = p.caps = 0; p.ammo = C.AMMO_MAX; p.str = 0; p.reps = 0; p.cards = {}; p.offer = null; p.sled = 0; this.spawn(p, true); }
    this.broadcast({ t: 'phase', phase: 'play', tl: sec, mode: this.mode, roster: this.rosterMsg(), caps: this.caps }); this.sendEnv();
  }

  endRound(win = false) {
    if (this.phase === 'end') return;
    this.phase = 'end'; const reached = this.mons.wave; this.mons.reset();
    this.balls = []; this.strikes = [];
    this.broadcast({ t: 'phase', phase: 'end', tl: 0, mode: this.mode, roster: this.rosterMsg(), caps: this.caps, awards: this.awards(), win: this.coop ? !!win : undefined, reached, stats: [...this.players.values()].map((p) => [p.id, p.best, p.heads, Math.round(p.longShot), Math.round(p.hillT)]) });
  }

  spawn(p, announce = true) {
    const list = p.team ? SPAWNS[p.team] : SPAWNS.any;
    let best = list[0], bestD = -1;
    for (const s of list) {
      let d = Infinity;
      for (const q of this.players.values()) if (q !== p && q.alive) d = Math.min(d, (q.x - s[0]) ** 2 + (q.z - s[1]) ** 2);
      d += Math.random() * 30;
      if (d > bestD) { bestD = d; best = s; }
    }
    p.x = best[0] + (Math.random() - 0.5) * 2; p.z = best[1] + (Math.random() - 0.5) * 2; p.y = groundAt(p.x, p.z, 5);
    p.ry = p.x < 0 ? -Math.PI / 2 : Math.PI / 2;
    p.alive = true; p.vy = 0; p.ammo = C.AMMO_MAX; p.warmth = C.WARM_MAX;
    p.protectUntil = this.now() + C.SPAWN_PROTECT;
    if (announce) this.broadcast({ t: 'spawn', id: p.id, p: [p.x, p.y, p.z, p.ry] });
  }

  spawnBall(by, o, v, exceptEcho, k) {
    const b = { id: this.ballSeq++, by, p: o.slice(), v: v.slice(), life: 0, k };
    if (k === 'snipe') b.g = C.SNIPE_G;
    if (k === 'mg') b.g = 4;
    if (k === 'shell' || k === 'yball') b.g = 9;
    if (k === 'lrocket') b.g = C.LROCKET_G;
    if (k === 'bomb') b.fuse = this.now() + C.BOMB_FUSE;
    const sh = this.players.get(by); if (!k && this.coop) b.big = this.card(sh, 'big');
    this.balls.push(b);
    if (sh) sh.lastShot = this.now();
    this.broadcast({ t: 'th', id: b.id, by, o, v, k, z: b.big || undefined }, exceptEcho);
  }

  // ---------- snowmen ----------
  smInfo(m) { return [m.id, +m.x.toFixed(2), +m.y.toFixed(2), +m.z.toFixed(2), +m.ry.toFixed(2), m.hp, m.owner, m.color]; }
  // ---------- smashing things ----------
  wreck(b, at, by, how) {
    if (!b.brk || b.off) return;
    setBroken(b.i, true); this.wrecks.set(b.i, this.now() + C.WRECK_BACK);
    this.broadcast({ t: 'wreck', i: b.i, at: at.map((n) => +n.toFixed(1)), by: by?.id || null, how });
  }
  wreckNear(at, R, by, how) { if (this.phase !== 'end') for (const b of BOXES) if (b.brk && !b.off && at[1] < b.top + R && boxDist(b, at[0], at[2]) < R) this.wreck(b, at, by, how); }
  // The snow crew puts things back once nobody is standing there.
  wreckTick(t) {
    for (const [i, back] of this.wrecks) {
      if (t < back) continue; const b = BOXES[i];
      const inWay = [...this.players.values(), ...this.mons.list, ...this.snowmen.values(), ...this.patrol].some((q) => q.y < 3 && boxDist(b, q.x, q.z) < 1.3) || (this.tank.alive && boxDist(b, this.tank.x, this.tank.z) < 2.6);
      if (inWay) { this.wrecks.set(i, t + 3); continue; }
      this.wrecks.delete(i); setBroken(i, false); this.broadcast({ t: 'rebuilt', i });
    }
  }
  clearWrecks() { for (const i of this.wrecks.keys()) setBroken(i, false); this.wrecks.clear(); this.broadcast({ t: 'rebuilt', all: 1 }); }
  // Driving the tank into things: walls, trees and parked cars go flying, and so does anyone in the way.
  ramTick(t) {
    const T = this.tank, d = T.alive && T.driver && this.players.get(T.driver); if (!d || !T.go) return;
    const fx = -Math.sin(T.ry) * T.go, fz = -Math.cos(T.ry) * T.go, at = [T.x + fx * 1.4, 0.8, T.z + fz * 1.4];
    for (const b of BOXES) if (b.brk && !b.off && boxDist(b, at[0], at[2]) < 1.15) this.wreck(b, [T.x - fx, 0.8, T.z - fz], d, 'ram');
    for (const s of [...this.snowmen.values()]) if (Math.hypot(s.x - at[0], s.z - at[2]) < 1.8) this.killSnowman(s);
    for (const q of [...this.foes(d)]) {
      if (!q.alive || t < q.protectUntil || q.inTank || q.inHeli || q.y > 1.6 || t < (q.rammedAt || 0) || Math.hypot(q.x - at[0], q.z - at[2]) > 1.6 + (q.type ? MON[q.type].r : 0.3)) continue;
      q.rammedAt = t + 1.2; const p = [q.x, q.y + 1, q.z];
      if (q.type) this.mons.hurt(q, 4, d, p); else { const fz2 = this.chill(q, d, C.TANK_RAM); d.hits++; this.broadcast({ t: 'hit', v: q.id, by: d.id, at: p, fz: fz2, pile: false, k: 'ram', s: this.scoreList() }); }
    }
  }

  // Riding a sled into someone at speed: BONK.
  sledTick(t) {
    if (this.phase === 'end') return;
    for (const p of this.players.values()) {
      if (!p.alive || p.sled < C.SLED_BONK || t < p.sledBonk) continue;
      const carrier = this.mode === 'ctf' && Object.values(this.flags).some((f) => f.carrier === p.id); if (carrier) continue;
      const q = [...this.foes(p)].find((q) => q.alive && t >= q.protectUntil && !q.inTank && !q.inHeli && Math.abs(q.y - p.y) < 1.6 && Math.hypot(q.x - p.x, q.z - p.z) < 1.1 + (q.type ? MON[q.type].r : C.RADIUS));
      if (!q) continue;
      p.sledBonk = t + C.SLED_GAP; const at = [q.x, q.y + 0.8, q.z];
      if (q.type) this.mons.hurt(q, 3, p, at);
      else { const pile = !q.alive, fz = this.chill(q, p, C.SLED_CHILL); p.hits++; this.broadcast({ t: 'hit', v: q.id, by: p.id, at, fz, pile, k: 'sled', s: this.scoreList() }); }
      this.broadcast({ t: 'sledbonk', id: p.id, at });
    }
  }

  buildSnowman(p) {
    const t = this.now();
    if (!p.alive || this.phase === 'end' || t - p.lastBuild < C.SNOWMAN_BUILD) return;
    const fx = -Math.sin(p.ry), fz = -Math.cos(p.ry);
    const x = p.x + fx * 1.7, z = p.z + fz * 1.7, y = groundAt(x, z, p.y + 0.4);
    if (solidAt(x, y + 0.9, z) || Math.abs(y - p.y) > 1.2) { this.sendTo(p.id, { t: 'nobuild' }); return; }
    p.lastBuild = t;
    const mine = [...this.snowmen.values()].filter((m) => m.owner === p.id);
    while (mine.length >= C.SNOWMAN_MAX) this.killSnowman(mine.shift(), true);
    const m = { id: this.smSeq++, owner: p.id, x, y, z, ry: p.ry, hp: C.SNOWMAN_HP, color: p.color };
    this.snowmen.set(m.id, m); addSnowman(m.id, x, z, y);
    this.broadcast({ t: 'sm', s: this.smInfo(m), by: p.id });
  }
  killSnowman(m, announce = true) {
    this.snowmen.delete(m.id); removeSnowman(m.id);
    if (announce) this.broadcast({ t: 'smdie', id: m.id });
  }
  clearSnowmen() { for (const m of [...this.snowmen.values()]) this.killSnowman(m, false); this.broadcast({ t: 'smclear' }); }

  // ---------- Frost Scope pickups ----------
  powerTick(t) {
    for (const w of this.powers) {
      if (!w.on) { if (t >= w.back) { w.on = true; this.broadcast({ t: 'pw', i: w.i, on: 1 }); } continue; }
      for (const p of this.players.values()) {
        if (!p.alive || (p.isBot && w.kind !== 'bombs' && w.kind !== 'cocoa') || p.inTank || p.inHeli || p.mount >= 0) continue;
        if ((p.x - w.x) ** 2 + (p.z - w.z) ** 2 >= C.POWER_GRAB ** 2 || Math.abs(p.y - w.y) > 1.6) continue;
        const k = w.kind; let msg;
        if (k === 'snipe' && p.snipe < 1) { p.snipe = C.SNIPE_SHOTS; msg = { shots: p.snipe }; }
        else if (k === 'blaster' && p.blast <= 0) { p.blast = C.BLAST_FUEL; msg = { fuel: p.blast }; }
        else if (k === 'bombs' && p.bombs < C.BOMBS) { p.bombs = C.BOMBS; msg = { bombs: p.bombs }; }
        else if (k === 'cocoa' && (p.warmth < C.WARM_MAX - 1 || t > p.toastyUntil)) { p.warmth = C.WARM_MAX; p.toastyUntil = t + C.TOASTY; msg = { s: C.TOASTY }; }
        else if (k === 'rocket' && p.rockets < 1) { p.rockets = C.LAUNCHER_ROCKETS; msg = { rockets: p.rockets }; }
        else if (k === 'traps' && p.traps < C.TRAPS) { p.traps = C.TRAPS; msg = { traps: p.traps }; }
        else if (k === 'mind' && !this.mind) { this.startMind(p); msg = { s: C.MIND_TIME }; }
        if (!msg) continue;
        w.on = false; w.back = t + (C.RESPAWN_BY_KIND[k] || C.POWER_RESPAWN);
        this.broadcast({ t: 'pw', i: w.i, on: 0, by: p.id, kind: k });
        this.sendTo(p.id, { t: 'power', kind: k, ...msg });
        break;
      }
    }
  }

  // Everyone this player fights: the other team, or the monsters.
  *foes(p) { for (const q of this.players.values()) if (this.enemies(p, q)) yield q; if (this.coop) yield* this.mons.list; }
  foe(id) { return this.players.get(id) || this.mons.get(id); }

  enemies(a, b) { return a !== b && (!this.teamMode || !a.team || a.team !== b.team); }

  // ---------- body heat ----------
  freeze(victim, by, how) {
    const t = this.now();
    const ended = victim.streak;
    const carrier = this.mode === 'ctf' && Object.values(this.flags).some((f) => f.carrier === victim.id);
    const riding = by && (by.inTank || by.inHeli || by.mount >= 0);
    victim.alive = false; victim.warmth = 0; victim.frozenAt = t; victim.outs++; victim.blasting = false; victim.streak = 0;
    if (victim.mount >= 0 || victim.inTank || victim.inHeli) this.leaveVehicle(victim);
    this.dropFlagOf(victim);
    if (!by || by === victim) return;
    by.freezes++; by.streak++; by.best = Math.max(by.best, by.streak);
    if (riding) by.rides++;
    const d = Math.hypot(by.x - victim.x, by.z - victim.z); by.longShot = Math.max(by.longShot, d);
    by.multi = t - by.lastFrz < 4 ? by.multi + 1 : 1; by.lastFrz = t;
    const m = [];
    if (!this.firstFreeze) { this.firstFreeze = true; m.push('first'); }
    if (by.multi === 2) m.push('double'); else if (by.multi === 3) m.push('triple'); else if (by.multi >= 4) m.push('frenzy');
    if (by.nemesis === victim.id) { m.push('payback'); by.nemesis = null; }
    if (ended >= 3) m.push('shutdown');
    if (carrier) m.push('flagstop');
    if (how === 'jacket') m.push('jacket');
    if (d > 32) m.push('longshot');
    victim.nemesis = by.id;
    if (by.streak === C.STREAK_DRONE) { by.drone++; m.push('drone'); }
    if (by.streak === C.STREAK_STRIKE) { by.strike++; m.push('strike'); }
    if (by.streak === 8) m.push('unstoppable');
    if (m.length) this.broadcast({ t: 'medal', id: by.id, m, n: by.streak, v: victim.id });
    if (by.isBot) this.botCallIn(by);
  }

  // ---------- freeze-streak rewards ----------
  callIn(p, k, at) {
    const t = this.now();
    if (this.phase !== 'play') return;
    if (k === 'drone' && p.drone > 0) {
      p.drone--;
      this.drones.push({ by: p.id, team: p.team, until: t + C.DRONE_TIME });
      this.broadcast({ t: 'drone', by: p.id, team: p.team, s: C.DRONE_TIME });
    } else if (k === 'strike' && p.strike > 0 && Array.isArray(at)) {
      p.strike--;
      const x = Math.max(MAP.minX + 2, Math.min(MAP.maxX - 2, +at[0] || 0)), z = Math.max(MAP.minZ + 2, Math.min(MAP.maxZ - 2, +at[1] || 0));
      const dir = Math.atan2(x - p.x, z - p.z);
      this.strikes.push({ by: p.id, x, z, dir, n: 0, next: t + C.STRIKE_DELAY });
      this.broadcast({ t: 'strike', by: p.id, at: [x, z], dir, d: C.STRIKE_DELAY });
    }
  }
  strikeTick(t) {
    for (let i = this.strikes.length - 1; i >= 0; i--) {
      const S = this.strikes[i];
      if (t < S.next) continue;
      const off = (S.n - (C.STRIKE_N - 1) / 2) * 2.6;
      const x = S.x + Math.sin(S.dir) * off + (Math.random() - 0.5) * 1.5, z = S.z + Math.cos(S.dir) * off + (Math.random() - 0.5) * 1.5;
      const thrower = this.players.get(S.by);
      this.explode([x, groundAt(x, z, 12) + 0.3, z], thrower, S.by, C.STRIKE_R, 2.2, 60, 'strike');
      S.n++; S.next = t + C.STRIKE_GAP;
      if (S.n >= C.STRIKE_N) this.strikes.splice(i, 1);
    }
    this.drones = this.drones.filter((D) => D.until > t);
  }
  botCallIn(p) {
    if (p.drone > 0) setTimeout(() => this.callIn(p, 'drone'), 800);
    if (p.strike > 0) setTimeout(() => {
      let best = null, bn = 0;
      for (const q of this.foes(p)) {
        if (!q.alive) continue;
        let n = 0; for (const r of this.foes(p)) if (Math.hypot(r.x - q.x, r.z - q.z) < 8) n++;
        if (n > bn) { bn = n; best = q; }
      }
      if (best) this.callIn(p, 'strike', [best.x, best.z]);
    }, 1500);
  }

  // ---------- King of the Hill ----------
  hillTick(t, dt) {
    const H = this.hill; if (!H || this.phase !== 'play') return;
    if (t >= H.moveAt) {
      H.i = (H.i + 1) % HILLS.length; [H.x, H.z] = HILLS[H.i]; H.moveAt = t + C.HILL_MOVE;
      this.broadcast({ t: 'hill', ev: 'move', at: [H.x, H.z] });
    }
    let r = 0, b = 0;
    for (const p of this.players.values()) {
      if (!p.alive || !p.team || p.inHeli) continue;
      if ((p.x - H.x) ** 2 + (p.z - H.z) ** 2 < C.HILL_R ** 2) { if (p.team === 'red') r++; else b++; p.hillT += dt; }
    }
    const owner = r && b ? 3 : r ? 1 : b ? 2 : 0;
    if (owner !== H.owner) { H.owner = owner; if (owner === 1 || owner === 2) this.broadcast({ t: 'hill', ev: 'take', team: owner === 1 ? 'red' : 'blue' }); }
    if (owner === 1 || owner === 2) {
      const tm = owner === 1 ? 'red' : 'blue';
      H.acc = (H.acc || 0) + dt;
      if (H.acc >= 1) { H.acc -= 1; this.caps[tm]++; if (this.caps[tm] >= C.HILL_WIN) this.endRound(); }
    } else H.acc = 0;
  }

  // ---------- end-of-round awards ----------
  awards() {
    const ps = [...this.players.values()];
    const top = (f, min = 1) => { let b = null; for (const p of ps) if (f(p) >= min && (!b || f(p) > f(b))) b = p; return b; };
    const out = [];
    const add = (key, p, v) => { if (p) out.push([key, p.id, v]); };
    const mvp = top((p) => p.freezes * 3 + p.hits + p.caps * 8 + p.hillT / 6 - p.outs, -999);
    add('mvp', mvp, mvp ? mvp.freezes : 0);
    { const p = top((p) => p.best, 2); add('streak', p, p?.best); }
    { const p = top((p) => p.heads, 2); add('heads', p, p?.heads); }
    { const p = top((p) => p.longShot, 20); add('long', p, Math.round(p?.longShot || 0)); }
    { const p = top((p) => p.rides, 1); add('rides', p, p?.rides); }
    { const p = top((p) => p.hits, 5); add('hits', p, p?.hits); }
    if (this.mode === 'koth') { const p = top((p) => p.hillT, 10); add('hill', p, Math.round(p?.hillT || 0)); }
    if (this.mode === 'ctf') { const p = top((p) => p.caps, 1); add('caps', p, p?.caps); }
    { const p = top((p) => p.outs, 3); add('frozen', p, p?.outs); }
    return out;
  }

  // Apply a cooling hit. Returns true if this hit froze them.
  chill(victim, by, amount) {
    const t = this.now();
    victim.lastHit = t;
    if (t < victim.toastyUntil) amount *= 0.5;
    if (!by && this.coop) amount *= this.D.hurt;
    if (this.card(victim, 'heart')) amount *= Math.pow(0.6, this.card(victim, 'heart'));
    if (victim.kid) amount = Math.min(C.KID_CAP, amount * C.KID_HURT);
    if (!victim.alive) { victim.warmth = Math.max(0, victim.warmth - C.HIT_FROZEN); return false; }
    victim.warmth -= amount;
    if (victim.warmth <= 0) { this.freeze(victim, by); return true; }
    return false;
  }

  melee(p) {
    const t = this.now();
    if (!p.alive || p.inTank || p.inHeli || this.phase === 'end' || t - p.lastMelee < C.MELEE_COOLDOWN) return;
    p.lastMelee = t;
    const fx = -Math.sin(p.ry), fz = -Math.cos(p.ry);
    let best = null, bd = Infinity;
    for (const q of this.foes(p)) {
      if (!q.alive || t < q.protectUntil || (q.inTank || q.inHeli)) continue;
      const dx = q.x - p.x, dz = q.z - p.z, d = Math.max(0.01, Math.hypot(dx, dz) - (q.type ? MON[q.type].r : 0));
      if (d > C.MELEE_RANGE + 0.4 || Math.abs(q.y - p.y) > 1.4) continue;
      if (d > 0.5 && (dx * fx + dz * fz) / Math.hypot(dx, dz) < 0.35) continue; // must be roughly in front
      if (d < bd) { bd = d; best = q; }
    }
    if (!best) { this.sendTo(p.id, { t: 'whiff' }); return; }
    if (best.type) { this.mons.hurt(best, 3, p, [best.x, best.y + best.aimY, best.z]); return; }
    best.lastHit = t;
    // The Little Kid helper turns an instant freeze into a big chill.
    if (best.kid && best.warmth > C.KID_CAP) { this.chill(best, p, 999); p.hits++; this.broadcast({ t: 'hit', v: best.id, by: p.id, at: [best.x, best.y + 1.4, best.z], fz: false, k: 'jacket', s: this.scoreList() }); return; }
    this.freeze(best, p, 'jacket');
    p.hits++;
    this.broadcast({ t: 'mel', by: p.id, v: best.id, s: this.scoreList() });
  }

  // ---------- capture the flag ----------
  resetFlags() {
    this.flags = {};
    for (const tm of ['red', 'blue']) { const [x, z] = FLAG_HOMES[tm]; this.flags[tm] = { team: tm, x, y: 0, z, carrier: null, home: true, droppedAt: 0 }; }
  }
  returnFlag(tm, by) {
    const f = this.flags[tm]; const [x, z] = FLAG_HOMES[tm];
    Object.assign(f, { x, y: 0, z, carrier: null, home: true });
    this.broadcast({ t: 'flag', ev: 'return', team: tm, by: by?.id || null });
  }
  dropFlagOf(p) {
    if (this.mode !== 'ctf') return;
    for (const f of Object.values(this.flags)) if (f.carrier === p.id) {
      Object.assign(f, { carrier: null, home: false, x: p.x, y: p.y, z: p.z, droppedAt: this.now() });
      this.broadcast({ t: 'flag', ev: 'drop', team: f.team, by: p.id });
    }
  }
  ctfTick(t) {
    if (this.mode !== 'ctf' || this.phase === 'end') return;
    for (const f of Object.values(this.flags)) {
      const c = f.carrier && this.players.get(f.carrier);
      if (f.carrier && !c) { this.returnFlag(f.team); continue; }
      if (c) { f.x = c.x; f.y = c.y; f.z = c.z; }
      if (!f.home && !f.carrier && t - f.droppedAt > C.FLAG_RETURN) this.returnFlag(f.team);
    }
    for (const p of this.players.values()) {
      if (!p.alive || !p.team) continue;
      const enemyTeam = p.team === 'red' ? 'blue' : 'red';
      const ef = this.flags[enemyTeam], own = this.flags[p.team];
      // Pick up the enemy flag.
      if (!ef.carrier && (p.x - ef.x) ** 2 + (p.z - ef.z) ** 2 < C.FLAG_GRAB ** 2 && Math.abs(p.y - ef.y) < 2) {
        ef.carrier = p.id; ef.home = false;
        this.broadcast({ t: 'flag', ev: 'take', team: enemyTeam, by: p.id });
      }
      // Return own dropped flag by touching it.
      if (!own.home && !own.carrier && (p.x - own.x) ** 2 + (p.z - own.z) ** 2 < C.FLAG_GRAB ** 2) this.returnFlag(p.team, p);
      // Score: carry the enemy flag to your own flag while yours is home.
      const [hx, hz] = FLAG_HOMES[p.team];
      if (ef.carrier === p.id && own.home && (p.x - hx) ** 2 + (p.z - hz) ** 2 < C.FLAG_SCORE ** 2) {
        this.caps[p.team]++; p.caps++;
        const [ex, ez] = FLAG_HOMES[enemyTeam]; Object.assign(ef, { carrier: null, home: true, x: ex, y: 0, z: ez });
        this.broadcast({ t: 'flag', ev: 'cap', team: enemyTeam, by: p.id, caps: this.caps, s: this.scoreList() });
        if (this.caps[p.team] >= C.CTF_CAPS) this.endRound();
      }
    }
  }

  // ---------- simulation ----------
  tick(dt) {
    const t = this.now();
    if (this.phase === 'play' && t >= this.endsAt) this.endRound();

    for (const p of this.players.values()) {
      if (p.alive) {
        if (t - p.lastHit > C.REGEN_DELAY) p.warmth = Math.min(C.WARM_MAX, p.warmth + C.REGEN * (p.kid ? C.KID_REGEN : 1) * dt);
      } else {
        // Monsters mode: a teammate standing next to you thaws you much faster.
        let pal = 0; if (this.coop) for (const q of this.players.values()) if (q !== p && q.alive && Math.abs(q.y - p.y) < 1.6) { const s = this.card(q, 'buddy'), d = Math.hypot(q.x - p.x, q.z - p.z); if (d < C.RESCUE_R * (s ? 2.5 : 1)) pal = Math.max(pal, C.RESCUE_X * (s ? 2 : 1)); }
        p.warmth += C.THAW_RATE * (p.kid ? C.KID_REGEN : 1) * (pal || 1) * dt;
        if (p.warmth >= C.THAW_AT || t - p.frozenAt > C.FREEZE_MAX || this.phase === 'end') {
          p.alive = true; p.warmth = Math.max(p.warmth, this.coop ? C.COOP_THAW_AT : C.THAW_AT); p.protectUntil = t + (this.coop ? C.COOP_PROTECT : C.THAW_PROTECT); p.lastHit = t;
          this.broadcast({ t: 'thaw', id: p.id });
        }
      }
      if (p.isBot) this.botThink(p, dt, t);
    }
    this.ctfTick(t); this.sledTick(t);
    if (this.phase !== 'end') { this.powerTick(t); this.blastTick(dt, t); this.patrolTick(dt, t); this.tankTick(t); this.ramTick(t); this.wreckTick(t); this.strikeTick(t); this.hillTick(t, dt); this.trapTick(t); this.mindTick(dt, t); if (this.coop) this.mons.tick(dt, t); }

    for (let i = this.balls.length - 1; i >= 0; i--) {
      const b = this.balls[i];
      const prev = b.p.slice();
      const thrower = this.players.get(b.by);
      if (b.k === 'lrocket') {
        const tg = this.rocketTargets(thrower);
        homeRocket(b, tg, dt);
        // Proximity fuse: burst right next to a vehicle (choppers move fast).
        if (tg.some((T) => Math.hypot(T[0] - b.p[0], T[1] - b.p[1], T[2] - b.p[2]) < C.LROCKET_NEAR)) { this.balls.splice(i, 1); this.explode(b.p, thrower, b.by, C.LROCKET_R, 1.4, 45, 'lrocket'); continue; }
      }
      const res = stepBall(b, dt);
      if (b.k === 'bomb') {
        if (res && res.type === 'world') bounceBall(b, prev);
        if (t >= b.fuse) { this.balls.splice(i, 1); this.explode(b.p, thrower, b.by, C.BOMB_R, C.BOMB_FREEZE_R, C.BOMB_CHILL, 'bomb'); }
        continue;
      }
      let victim = null, where = null;
      for (const p of this.players.values()) {
        if (p.id === b.by || p.inTank || p.inHeli) continue;
        if (thrower && !this.enemies(thrower, p)) continue;
        const h = sweptHit(prev, b.p, p);
        if (h) { victim = p; where = h; break; }
      }
      // Snow monsters: only the family's throws hurt them.
      const mh = !victim && this.coop && thrower ? this.mons.hitBy(prev, b.p, b.big) : null;
      if (mh && b.k !== 'shell' && b.k !== 'lrocket') { this.balls.splice(i, 1); this.mons.hurt(mh.m, b.k === 'snipe' ? 8 : b.k === 'mg' ? 0.34 : (mh.head ? 2 : 1) * (1 + (b.big || 0)), thrower, b.p, mh.head); if (!b.k && this.card(thrower, 'splash')) this.mons.splash(b.p, 2 + this.card(thrower, 'splash'), mh.m, thrower); continue; }
      if (b.k === 'yball' && (victim || res)) { this.balls.splice(i, 1); this.explode(b.p, null, b.by, 3.4, 0, 30, 'yball'); continue; }
      if (b.k === 'shell' && (victim || res || mh)) { this.balls.splice(i, 1); this.explode(b.p, thrower, b.by, C.TANK_SPLASH, 2.3, 55, 'shell'); continue; }
      if (b.k === 'lrocket' && (victim || res || mh)) { this.balls.splice(i, 1); this.explode(b.p, thrower, b.by, C.LROCKET_R, 1.4, 45, 'lrocket'); continue; }
      if (!victim) {
        const m = this.patrol.find((q) => q.alive && q.id !== b.by && sweptHit(prev, b.p, { x: q.x, y: q.y, z: q.z, crouch: false }));
        if (m) { this.balls.splice(i, 1); this.hurtPatrol(m, b.k === 'snipe' ? 99 : b.k === 'mg' ? 0.5 : 1, thrower, b.p); continue; }
      }
      if (!victim && res && res.box && res.box.snowman) {
        const m = this.snowmen.get(res.box.snowman);
        if (m) {
          m.hp -= b.k === 'snipe' ? C.SNOWMAN_HP : b.k === 'mg' ? 0.5 : 1;
          if (m.hp <= 0) this.killSnowman(m); else this.broadcast({ t: 'smhit', id: m.id, hp: m.hp, at: b.p });
        }
      }
      if (!victim && res && res.box && res.box.vehicle === 'heli' && (!thrower || !thrower.inHeli)) this.hurtHeli(b.k === 'snipe' ? 5 : b.k === 'mg' ? 0.34 : 1, thrower, b.p);
      if (!victim && res && res.box && res.box.vehicle === 'tank' && (!thrower || !thrower.inTank)) this.hurtTank(b.k === 'snipe' ? 5 : b.k === 'mg' ? 0.34 : 1, thrower, b.p);
      if (victim) {
        this.balls.splice(i, 1);
        if (t < victim.protectUntil || this.phase === 'end') { this.broadcast({ t: 'poof', at: b.p }); continue; }
        const wasFrozen = !victim.alive;
        const dmg = b.k === 'snipe' ? C.WARM_MAX : b.k === 'mg' ? C.MG_DMG : !thrower && this.coop ? 20 : where === 'head' ? C.HIT_HEAD : C.HIT_BODY;
        const froze = this.chill(victim, thrower, dmg);
        if (thrower) { thrower.hits++; if (where === 'head') thrower.heads++; }
        this.broadcast({ t: 'hit', v: victim.id, by: b.by, at: b.p, head: where === 'head', fz: froze, pile: wasFrozen, snipe: b.k === 'snipe', k: b.k, s: this.scoreList() });
      } else if (res) {
        this.balls.splice(i, 1);
      }
    }

    this.snapAcc += dt;
    if (this.snapAcc >= 1 / C.NET_HZ) {
      this.snapAcc = 0;
      const ps = [];
      for (const p of this.players.values()) {
        const fl = (p.alive ? 1 : 0) | (p.crouch ? 2 : 0) | (t < p.protectUntil ? 4 : 0) | (p.scoop ? 8 : 0) | (p.zoom ? 16 : 0) | (p.snipe > 0 ? 32 : 0) | (p.blasting ? 64 : 0) | (p.inTank || p.inHeli ? 128 : 0) | (p.mount >= 0 ? 256 : 0) | (t < p.toastyUntil ? 512 : 0) | (t - (p.lastShot || 0) < 2 ? 1024 : 0) | (p.lifting && p.alive ? 2048 : 0) | (p.heliGun ? 4096 : 0) | (p.sled ? 8192 : 0);
        ps.push([p.id, +p.x.toFixed(2), +p.y.toFixed(2), +p.z.toFixed(2), +p.ry.toFixed(3), +p.rx.toFixed(3), fl, Math.round(p.charge * 9), Math.round(p.warmth)]);
      }
      const msg = { t: 'snap', ps, tl: Math.round(this.timeLeft()), ph: this.phase };
      msg.pt = this.patrol.map((m) => [+m.x.toFixed(2), +m.y.toFixed(2), +m.z.toFixed(2), +m.ry.toFixed(2), m.alive ? 1 : 0, m.hp]);
      const T = this.tank, dr = T.driver && this.players.get(T.driver);
      msg.tk = [+T.x.toFixed(2), +T.z.toFixed(2), +T.ry.toFixed(3), dr ? +dr.ry.toFixed(3) : T.ry, dr ? +dr.rx.toFixed(3) : 0, Math.ceil(T.hp), T.driver || 0, T.alive ? 1 : 0];
      const H = this.heli, hd = H.driver && this.players.get(H.driver);
      const hg = H.gunner && this.players.get(H.gunner);
      msg.hl = [+H.x.toFixed(2), +H.y.toFixed(2), +H.z.toFixed(2), +H.ry.toFixed(3), hd ? +hd.rx.toFixed(3) : 0, Math.ceil(H.hp), H.driver || 0, H.alive ? 1 : 0, H.gunner || 0, hg ? +hg.ry.toFixed(3) : 0, hg ? +hg.rx.toFixed(3) : 0];
      if (this.mind) { msg.mi = this.mindInfo(); msg.sm = [...this.snowmen.values()].filter((m) => m.army).map((m) => [m.id, +m.x.toFixed(2), +m.y.toFixed(2), +m.z.toFixed(2), +m.ry.toFixed(2)]); }
      if (this.coop && this.phase === 'play') { msg.mo = this.mons.snap(); msg.wv = this.mons.info(); }
      if (this.hill) msg.cp = this.caps;
      if (this.hill) msg.hz = [this.hill.x, this.hill.z, this.hill.owner, Math.max(0, Math.round(this.hill.moveAt - t))];
      if (this.mode === 'ctf') msg.fl = Object.values(this.flags).map((f) => [f.team, +f.x.toFixed(2), +f.y.toFixed(2), +f.z.toFixed(2), f.carrier, f.home ? 1 : 0]);
      this.broadcast(msg);
    }
  }

  // ---------- explosions (snow bombs, tank shells) ----------
  explode(at, thrower, byId, R, freezeR, chillAmt, kind) {
    const t = this.now();
    this.broadcast({ t: 'boom', at, by: byId, k: kind });
    if (this.phase === 'end') return;
    if (kind === 'shell' || kind === 'lrocket' || kind === 'strike') this.wreckNear(at, C.TANK_WRECK, thrower, kind);
    for (const q of this.players.values()) {
      if ((q.inTank || q.inHeli) || (thrower && q !== thrower && !this.enemies(thrower, q)) || q === thrower) continue;
      const d = Math.hypot(q.x - at[0], q.y + 0.9 - at[1], q.z - at[2]);
      if (d > R || t < q.protectUntil) continue;
      const wasFrozen = !q.alive;
      const froze = d < freezeR ? (q.alive ? this.chill(q, thrower, 999) : false) : this.chill(q, thrower, chillAmt * (1 - d / R) + 15);
      if (thrower) thrower.hits++;
      this.broadcast({ t: 'hit', v: q.id, by: byId, at: [q.x, q.y + 1, q.z], fz: froze, pile: wasFrozen, k: kind, s: this.scoreList() });
    }
    if (this.coop && thrower) this.mons.explode(at, R, kind, thrower);
    for (const m of [...this.snowmen.values()]) if (Math.hypot(m.x - at[0], m.z - at[2]) < R - 0.5) this.killSnowman(m);
    for (const m of this.patrol) if (m.alive && Math.hypot(m.x - at[0], m.z - at[2]) < R) this.hurtPatrol(m, kind === 'shell' ? 6 : 4, thrower, at);
    const T = this.tank;
    if (T.alive && (!thrower || !thrower.inTank) && Math.hypot(T.x - at[0], T.z - at[2]) < R + 1.5) this.hurtTank(kind === 'lrocket' ? C.LROCKET_VEH : kind === 'shell' ? 3 : 5, thrower, at);
    const H = this.heli;
    if (H.alive && (!thrower || !thrower.inHeli) && Math.hypot(H.x - at[0], H.y + 1 - at[1], H.z - at[2]) < R + 1.5) this.hurtHeli(kind === 'lrocket' ? C.LROCKET_VEH : kind === 'shell' ? 4 : 5, thrower, at);
  }

  // ---------- Blizzard Blaster ----------
  blastTick(dt, t) {
    for (const p of this.players.values()) {
      if (!p.blasting) continue;
      if (!p.alive || p.blast <= 0) { p.blasting = false; continue; }
      p.blast -= dt;
      if (p.blast <= 0) { p.blast = 0; p.blasting = false; this.sendTo(p.id, { t: 'power', kind: 'blaster', fuel: 0 }); }
      const cp = Math.cos(p.rx), fx = -Math.sin(p.ry) * cp, fy = Math.sin(p.rx), fz = -Math.cos(p.ry) * cp;
      const ex = p.x, ey = p.y + 1.5, ez = p.z, cosCone = Math.cos(C.BLAST_CONE);
      const inCone = (x, y, z) => { const dx = x - ex, dy = y - ey, dz = z - ez, d = Math.hypot(dx, dy, dz); return d < C.BLAST_RANGE && d > 0.01 && (dx * fx + dy * fy + dz * fz) / d > cosCone && clearLine(new THREE.Vector3(ex, ey, ez), new THREE.Vector3(x, y, z)); };
      for (const q of this.players.values()) {
        if (q === p || !q.alive || (q.inTank || q.inHeli) || !this.enemies(p, q) || t < q.protectUntil) continue;
        if (!inCone(q.x, q.y + 1.1, q.z)) continue;
        const froze = this.chill(q, p, C.BLAST_DPS * dt);
        const key = p.id + '>' + q.id;
        if (froze || t - (this.blastSeen.get(key) || 0) > 0.35) {
          this.blastSeen.set(key, t); if (froze) p.hits++;
          this.broadcast({ t: 'hit', v: q.id, by: p.id, at: [q.x, q.y + 1.2, q.z], fz: froze, k: 'blast', s: froze ? this.scoreList() : undefined });
        }
      }
      if (this.coop) for (const m of [...this.mons.list]) if (inCone(m.x, m.y + m.aimY, m.z)) this.mons.hurt(m, dt * 3, p, null);
      for (const m of this.patrol) if (m.alive && inCone(m.x, m.y + 1.2, m.z)) this.hurtPatrol(m, dt * 1.6, p, null);
    }
  }

  // ---------- Frosty Patrol ----------
  newPatrol(i) {
    const [x, z] = PATROL_ROUTE[i * 2 % PATROL_ROUTE.length];
    return { i, id: 'patrol' + i, x, y: 0, z, ry: 0, hp: C.PATROL_HP, alive: true, back: 0, wp: (i * 2 + 1) % PATROL_ROUTE.length, nextThrow: this.now() + 3, target: null, nextLook: 0 };
  }
  hurtPatrol(m, dmg, by, at) {
    if (!m.alive) return;
    m.hp -= dmg;
    if (m.hp <= 0) {
      m.alive = false; m.back = this.now() + C.PATROL_RESPAWN; if (by) { by.hits++; by.freezes++; }
      this.broadcast({ t: 'ptdie', i: m.i, by: by?.id || null, s: this.scoreList() });
    } else if (at) this.broadcast({ t: 'pthit', i: m.i, at });
  }
  patrolTick(dt, t) {
    for (const m of this.patrol) {
      if (!m.alive) { if (t >= m.back) { Object.assign(m, this.newPatrol(m.i)); this.broadcast({ t: 'ptback', i: m.i }); } continue; }
      if (t >= m.nextLook) {
        m.nextLook = t + 0.5; m.target = null; let bd = C.PATROL_SIGHT ** 2;
        const eye = new THREE.Vector3(m.x, m.y + 1.9, m.z);
        const boss = this.mind && this.players.get(this.mind.owner);
        for (const q of this.players.values()) {
          if (!q.alive || (q.inTank || q.inHeli) || t < q.protectUntil) continue;
          if (boss && !this.enemies(boss, q)) continue; // mind-controlled: leaves the controller's team alone
          const d = (q.x - m.x) ** 2 + (q.z - m.z) ** 2;
          if (d < bd && clearLine(eye, new THREE.Vector3(q.x, q.y + 1.3, q.z))) { bd = d; m.target = q.id; }
        }
      }
      const q = m.target && this.players.get(m.target);
      if (q && q.alive) {
        const dx = q.x - m.x, dz = q.z - m.z, d = Math.hypot(dx, dz);
        m.ry = Math.atan2(-dx, -dz);
        if (t >= m.nextThrow) {
          m.nextThrow = t + C.PATROL_EVERY * (0.8 + Math.random() * 0.4);
          const pitch = this.solvePitch(d, q.y + 1.1 - (m.y + 1.9), 0.8) + (Math.random() - 0.5) * 0.07;
          const yaw = m.ry + (Math.random() - 0.5) * 0.08;
          const boss = this.mind && this.players.get(this.mind.owner);
          this.spawnBall(boss ? boss.id : m.id, [m.x - Math.sin(yaw) * 0.7, m.y + 1.9, m.z - Math.cos(yaw) * 0.7], throwVelocity(yaw, pitch, 0.8));
        }
        continue;
      }
      const [wx, wz] = PATROL_ROUTE[m.wp], dx = wx - m.x, dz = wz - m.z, d = Math.hypot(dx, dz);
      if (d < 1) { m.wp = (m.wp + 1) % PATROL_ROUTE.length; continue; }
      m.ry = Math.atan2(-dx, -dz);
      const pos = { x: m.x + (dx / d) * C.PATROL_SPEED * dt, y: m.y, z: m.z + (dz / d) * C.PATROL_SPEED * dt };
      collide(pos, 0.55, 2.0); m.x = pos.x; m.z = pos.z; m.y = groundAt(m.x, m.z, m.y);
    }
  }

  // ---------- mounted guns + snow tank ----------
  resetTank() {
    this.tank = { x: TANK_HOME.x, z: TANK_HOME.z, ry: TANK_HOME.ry, hp: C.TANK_HP, driver: null, alive: true, back: 0, lastShot: 0 };
    setVehicleBox('tank', this.tank.x, this.tank.z, true);
  }
  use(p) {
    if (p.mount >= 0 || p.inTank || p.inHeli) { this.leaveVehicle(p); return; }
    if (!p.alive || this.phase === 'end') return;
    for (const u of this.turrets) {
      if (u.user) continue;
      const sx = u.x + Math.sin(u.ry) * 0.9, sz = u.z + Math.cos(u.ry) * 0.9; // seat behind the gun
      if (Math.hypot(p.x - sx, p.z - sz) < C.USE_RANGE && Math.abs(p.y - u.y) < 1.2) {
        u.user = p.id; p.mount = u.i; this.dropFlagOf(p);
        this.broadcast({ t: 'use', id: p.id, what: 'tur', i: u.i }); return;
      }
    }
    const H = this.heli;
    if (H.alive && Math.hypot(p.x - H.x, p.z - H.z) < 3.6 && Math.abs(p.y - H.y) < 2.5) {
      if (!H.driver) { H.driver = p.id; p.inHeli = true; p.heliGun = false; this.dropFlagOf(p); this.broadcast({ t: 'use', id: p.id, what: 'heli' }); return; }
      const d = this.players.get(H.driver);
      if (!H.gunner && !(this.teamMode && d && d.team !== p.team)) { this.boardGunner(p); return; }
    }
    const T = this.tank;
    if (T.alive && !T.driver && Math.hypot(p.x - T.x, p.z - T.z) < 3.2) {
      T.driver = p.id; p.inTank = true; this.dropFlagOf(p);
      this.broadcast({ t: 'use', id: p.id, what: 'tank' }); return;
    }
    this.sendTo(p.id, { t: 'use', id: p.id, what: 'none' });
  }
  leaveVehicle(p) {
    if (p.mount >= 0) { const u = this.turrets[p.mount]; if (u && u.user === p.id) u.user = null; p.mount = -1; this.broadcast({ t: 'use', id: p.id, what: 'off' }); }
    if (p.inTank) {
      p.inTank = false; const T = this.tank; if (T.driver === p.id) T.driver = null;
      // Climb out beside the tank.
      const pos = { x: T.x + Math.cos(T.ry) * 2.4, y: 0, z: T.z - Math.sin(T.ry) * 2.4 }; collide(pos, C.RADIUS, C.HEIGHT);
      p.x = pos.x; p.z = pos.z; p.y = groundAt(p.x, p.z, 3);
      this.broadcast({ t: 'use', id: p.id, what: 'off', p: [p.x, p.y, p.z] });
    }
    if (p.inHeli && p.heliGun) {
      // Gunner jumps out (and falls if the chopper is up high).
      p.inHeli = false; p.heliGun = false; const H = this.heli; if (H.gunner === p.id) H.gunner = null;
      const pos = { x: H.x - Math.cos(H.ry) * 2.6, y: 0, z: H.z + Math.sin(H.ry) * 2.6 }; collide(pos, C.RADIUS, C.HEIGHT);
      p.x = pos.x; p.z = pos.z; p.y = Math.max(groundAt(p.x, p.z, H.y + 1), H.y);
      this.broadcast({ t: 'use', id: p.id, what: 'off', p: [p.x, p.y, p.z] });
    }
    if (p.inHeli) {
      p.inHeli = false; const H = this.heli; if (H.driver === p.id) H.driver = null;
      // Hop out beside it on the ground; an empty chopper settles down to land.
      H.y = groundAt(H.x, H.z, H.y); setVehicleBox('heli', H.x, H.z, H.alive, H.y);
      const pos = { x: H.x + Math.cos(H.ry) * 2.6, y: 0, z: H.z - Math.sin(H.ry) * 2.6 }; collide(pos, C.RADIUS, C.HEIGHT);
      p.x = pos.x; p.z = pos.z; p.y = groundAt(p.x, p.z, H.y + 1);
      this.broadcast({ t: 'use', id: p.id, what: 'off', p: [p.x, p.y, p.z] });
    }
  }
  resetHeli() {
    this.heli = { x: HELI_HOME.x, y: 0, z: HELI_HOME.z, ry: HELI_HOME.ry, hp: C.HELI_HP, driver: null, gunner: null, alive: true, back: 0, noPilot: 0 };
    setVehicleBox('heli', this.heli.x, this.heli.z, true, 0);
  }
  hurtHeli(dmg, by, at) {
    const H = this.heli; if (!H.alive) return;
    H.hp -= dmg;
    if (H.hp > 0) { if (at) this.broadcast({ t: 'tkhit', at, hp: Math.ceil(H.hp), v: 'heli' }); return; }
    H.alive = false; H.back = this.now() + C.HELI_RESPAWN; setVehicleBox('heli', 0, 0, false);
    const d = H.driver && this.players.get(H.driver), gu = H.gunner && this.players.get(H.gunner);
    if (by) by.hits++;
    if (gu) { this.leaveVehicle(gu); this.freeze(gu, by); }
    if (d) { this.leaveVehicle(d); this.freeze(d, by); }
    this.broadcast({ t: 'helidie', by: by?.id || null, at: [H.x, H.y + 1, H.z], s: this.scoreList() });
  }
  hurtTank(dmg, by, at) {
    const T = this.tank; if (!T.alive) return;
    T.hp -= dmg;
    if (T.hp > 0) { if (at) this.broadcast({ t: 'tkhit', at, hp: Math.ceil(T.hp) }); return; }
    T.alive = false; T.back = this.now() + C.TANK_RESPAWN; setVehicleBox('tank', 0, 0, false);
    const d = T.driver && this.players.get(T.driver);
    if (by) by.hits++;
    if (d) { this.leaveVehicle(d); this.freeze(d, by); }
    this.broadcast({ t: 'tankdie', by: by?.id || null, at: [T.x, 1, T.z], s: this.scoreList() });
  }
  tankTick(t) {
    const T = this.tank;
    if (!T.alive && t >= T.back) { this.resetTank(); this.broadcast({ t: 'tankback' }); }
    for (const u of this.turrets) if (u.user && !this.players.get(u.user)) u.user = null;
    if (T.driver && !this.players.get(T.driver)) T.driver = null;
    const H = this.heli;
    if (!H.alive && t >= H.back) { this.resetHeli(); this.broadcast({ t: 'heliback' }); }
    if (H.driver && !this.players.get(H.driver)) { H.driver = null; H.y = groundAt(H.x, H.z, H.y); setVehicleBox('heli', H.x, H.z, true, H.y); }
    if (H.gunner && !this.players.get(H.gunner)) H.gunner = null;
    // Keep the gunner riding along; a bot gunner hops out if nobody flies for a while.
    const gu = H.gunner && this.players.get(H.gunner);
    if (gu) { gu.x = H.x; gu.y = H.y; gu.z = H.z; if (gu.isBot) { if (H.driver) H.noPilot = t; else if (t - H.noPilot > 6) this.leaveVehicle(gu); } }
  }

  // ---------- rocket launcher ----------
  // Vehicles a rocket from this thrower may chase: not their own team's (an empty vehicle is fair game).
  rocketTargets(thrower) {
    const out = [], ok = (driverId) => { const d = driverId && this.players.get(driverId); return !d || !thrower || (d !== thrower && this.enemies(thrower, d)); };
    if (this.coop) return this.mons.list.map((m) => [m.x, m.y + m.aimY, m.z]);
    const T = this.tank, H = this.heli;
    if (T.alive && ok(T.driver)) out.push([T.x, 1.1, T.z]);
    if (H.alive && ok(H.driver)) out.push([H.x, H.y + 1.2, H.z]);
    return out;
  }
  randomSpot() { return [MAP.minX + 6 + Math.random() * (MAP.maxX - MAP.minX - 12), MAP.minZ + 10 + Math.random() * (MAP.maxZ - MAP.minZ - 16)]; }

  // ---------- hidden ice traps ----------
  trapInfo(r) { return [r.id, +r.x.toFixed(2), +r.y.toFixed(2), +r.z.toFixed(2), r.owner, r.team || 0]; }
  setTrap(p) {
    if (!p.alive || p.traps < 1 || p.inTank || p.inHeli || p.mount >= 0 || this.phase === 'end') return;
    const t = this.now();
    p.traps--;
    const mine = this.traps.filter((r) => r.owner === p.id);
    while (mine.length >= C.TRAP_MAX) { const old = mine.shift(); this.traps.splice(this.traps.indexOf(old), 1); this.broadcast({ t: 'trap', ev: 'gone', id: old.id }); }
    const r = { id: this.trapSeq++, owner: p.id, team: this.teamMode ? p.team : null, x: p.x, y: p.y, z: p.z, until: t + C.TRAP_LIFE, armAt: t + C.TRAP_ARM };
    this.traps.push(r);
    // Everyone gets it; clients only draw their own team's traps.
    this.broadcast({ t: 'trap', ev: 'set', tr: this.trapInfo(r), left: p.traps });
  }
  trapTick(t) {
    for (let i = this.traps.length - 1; i >= 0; i--) {
      const r = this.traps[i];
      if (t >= r.until) { this.traps.splice(i, 1); this.broadcast({ t: 'trap', ev: 'gone', id: r.id }); continue; }
      if (t < r.armAt) continue;
      const owner = this.players.get(r.owner);
      const mo = this.coop && this.mons.list.find((m) => Math.hypot(m.x - r.x, m.z - r.z) < C.TRAP_R + MON[m.type].r * 0.5 && Math.abs(m.y - r.y) < 0.7);
      if (mo) { this.traps.splice(i, 1); this.broadcast({ t: 'trap', ev: 'gone', id: r.id }); this.mons.hurt(mo, 8, owner || null, [mo.x, mo.y + 0.6, mo.z]); continue; }
      for (const q of this.players.values()) {
        if (!q.alive || q.inTank || q.inHeli || q.mount >= 0 || q.id === r.owner || t < q.protectUntil) continue;
        if (this.teamMode ? (r.team && q.team === r.team) : false) continue;
        if (Math.hypot(q.x - r.x, q.z - r.z) > C.TRAP_R || Math.abs(q.y - r.y) > 0.7) continue;
        this.traps.splice(i, 1);
        q.lastHit = t;
        const fz = this.chill(q, owner || null, 999);
        if (owner) owner.hits++;
        this.broadcast({ t: 'trap', ev: 'snap', id: r.id, v: q.id, by: r.owner, at: [q.x, q.y, q.z] });
        this.broadcast({ t: 'hit', v: q.id, by: r.owner, at: [q.x, q.y + 1, q.z], fz, k: 'trap', s: this.scoreList() });
        break;
      }
    }
  }

  // ---------- Snow Mind: snowmen march on the enemy ----------
  mindInfo() { return this.mind ? [this.mind.owner, this.mind.team || 0, Math.max(0, Math.ceil(this.mind.until - this.now()))] : null; }
  startMind(p) {
    const t = this.now();
    this.mind = { owner: p.id, team: this.teamMode ? p.team : null, until: t + C.MIND_TIME };
    for (const m of this.snowmen.values()) { m.army = this.inArmy(m); m.nextThrow = t + 0.5 + Math.random(); }
    this.broadcast({ t: 'mind', ev: 'on', by: p.id, team: this.mind.team || 0, s: C.MIND_TIME, mi: this.mindInfo() });
  }
  inArmy(m) {
    const M = this.mind; if (!M) return false;
    if (m.owner === M.owner) return true;
    const o = this.players.get(m.owner);
    return !!(M.team && o && o.team === M.team);
  }
  endMind(announce = true) {
    if (!this.mind) return;
    this.mind = null;
    for (const m of this.snowmen.values()) m.army = false;
    if (announce) this.broadcast({ t: 'mind', ev: 'off', sm: [...this.snowmen.values()].map((m) => this.smInfo(m)) });
  }
  mindTick(dt, t) {
    const M = this.mind; if (!M) return;
    const boss = this.players.get(M.owner);
    if (!boss || t >= M.until) { this.endMind(); return; }
    for (const m of this.snowmen.values()) {
      if (!m.army) { if (this.inArmy(m)) { m.army = true; m.nextThrow = t + 0.6; } else continue; } // new snowmen join the army
      if (t >= (m.nextLook || 0)) {
        m.nextLook = t + 0.5; m.target = null; let bd = C.MIND_SIGHT ** 2;
        for (const q of this.foes(boss)) {
          if (!q.alive || q.inTank || q.inHeli || t < q.protectUntil) continue;
          const d = (q.x - m.x) ** 2 + (q.z - m.z) ** 2; if (d < bd) { bd = d; m.target = q.id; }
        }
      }
      const q = m.target && this.foe(m.target);
      if (!q || !q.alive) continue; // nothing to attack: stand still
      const dx = q.x - m.x, dz = q.z - m.z, d = Math.hypot(dx, dz) || 1;
      m.ry = Math.atan2(-dx, -dz);
      // Look from just in front of the snowman (its own collider would block the line).
      const see = clearLine(new THREE.Vector3(m.x + (dx / d) * 0.7, m.y + 1.7, m.z + (dz / d) * 0.7), new THREE.Vector3(q.x, q.y + (q.aimY || 1.2), q.z));
      if (d > 8 || !see) {
        // Walk at the target (or a detour point when a wall is in the way).
        removeSnowman(m.id);
        if (m.wp && (t > m.wpT || Math.hypot(m.wp[0] - m.x, m.wp[1] - m.z) < 0.6)) m.wp = null;
        const gx = (m.wp ? m.wp[0] : q.x) - m.x, gz = (m.wp ? m.wp[1] : q.z) - m.z, gd = Math.hypot(gx, gz) || 1, step = C.MIND_SPEED * dt;
        const pos = { x: m.x + (gx / gd) * step, y: m.y, z: m.z + (gz / gd) * step };
        collide(pos, 0.5, 1.75);
        const gy = groundAt(pos.x, pos.z, m.y + 0.5), moved = Math.hypot(pos.x - m.x, pos.z - m.z);
        if (Math.abs(gy - m.y) < 0.6) { m.x = pos.x; m.z = pos.z; m.y = gy; }
        m.stuck = moved < step * 0.5 ? (m.stuck || 0) + dt : 0;
        if (m.stuck > 0.35) { m.stuck = 0; m.wp = this.detour(m, q); m.wpT = t + 3; }
        addSnowman(m.id, m.x, m.z, m.y);
      }
      if (t >= m.nextThrow && d < C.MIND_SIGHT && see) {
        m.nextThrow = t + C.MIND_EVERY * (0.8 + Math.random() * 0.4);
        const pitch = this.solvePitch(d, q.y + (q.aimY || 1.1) - (m.y + 1.7), 0.8) + (Math.random() - 0.5) * 0.06;
        const yaw = m.ry + (Math.random() - 0.5) * 0.07;
        this.spawnBall(boss.id, [m.x - Math.sin(yaw) * 0.6, m.y + 1.7, m.z - Math.cos(yaw) * 0.6], throwVelocity(yaw, pitch, 0.8));
      }
    }
  }

  // A nearby open spot a stuck snowman can walk straight to that gets it closer to (and ideally in sight of) its target.
  detour(m, q) {
    const from = new THREE.Vector3(m.x, m.y + 1.0, m.z), to = new THREE.Vector3(q.x, q.y + 1.2, q.z);
    let best = null, bs = Infinity;
    for (const r of [2.5, 4.5, 7]) for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2, x = m.x + Math.sin(a) * r, z = m.z + Math.cos(a) * r;
      if (x < MAP.minX + 1 || x > MAP.maxX - 1 || z < MAP.minZ + 1 || z > MAP.maxZ - 1) continue;
      const y = groundAt(x, z, m.y + 0.5); if (Math.abs(y - m.y) > 0.6 || solidAt(x, y + 1.0, z)) continue;
      const p = new THREE.Vector3(x, y + 1.0, z); if (!clearLine(from, p)) continue;
      const sc = Math.hypot(q.x - x, q.z - z) + (clearLine(new THREE.Vector3(x, y + 1.7, z), to) ? 0 : 6);
      if (sc < bs) { bs = sc; best = [x, z]; }
    }
    return best;
  }

  scoreList() { return [...this.players.values()].map((p) => [p.id, p.hits, p.outs, p.freezes, p.caps, p.str]); }

  // ---------- weight yard ----------
  addRep(p) {
    const t = this.now();
    if (!p.alive || p.inTank || p.inHeli || p.mount >= 0 || this.phase === 'end' || t - p.lastRep < C.REP_MIN || nearGym(p.x, p.z, C.GYM_R + 0.6) < 0) return;
    p.lastRep = t; if (p.str >= C.STR_MAX) return;
    p.reps++; const s = Math.min(C.STR_MAX, Math.floor(p.reps / C.STR_REPS)), up = s > p.str; p.str = s;
    if (up) this.broadcast({ t: 'str', id: p.id, s, r: p.reps }); else this.sendTo(p.id, { t: 'str', id: p.id, s, r: p.reps });
  }


  // ---------- bots ----------
  botThink(p, dt, t) {
    if (!p.alive || this.phase === 'end') { p.charge = 0; p.lifting = false; return; }
    const B = p.bot;
    if (p.heliGun) { this.botGun(p, dt, t); return; }
    if (p.inHeli || p.inTank || p.mount >= 0) return;
    const ctf = this.mode === 'ctf' && p.team;
    if (t >= B.nextThink) {
      B.nextThink = t + 0.4 + Math.random() * 0.3;
      let best = null, bd = Infinity;
      const eye = new THREE.Vector3(p.x, p.y + 1.5, p.z);
      for (const q of this.foes(p)) {
        if (B.goingPile) break;
        if (!q.alive || (q.inTank || q.inHeli)) continue;
        const d = (q.x - p.x) ** 2 + (q.z - p.z) ** 2;
        if (d < bd && d < 40 * 40 && clearLine(eye, new THREE.Vector3(q.x, q.y + (q.aimY || 1.3), q.z))) { bd = d; best = q; }
      }
      B.target = best ? best.id : null;
      if (Math.random() < 0.25) B.strafe *= -1;
      if (ctf) {
        const enemyTeam = p.team === 'red' ? 'blue' : 'red';
        const ef = this.flags[enemyTeam], own = this.flags[p.team];
        if (ef.carrier === p.id) { B.wander = FLAG_HOMES[p.team]; B.target = null; }      // run home
        else if (!own.home && !own.carrier) B.wander = [own.x, own.z];                     // recover our flag
        else if (own.carrier) { B.target = own.carrier; }                                   // chase the thief
        else if (B.role === 'attack' && !ef.carrier) { B.wander = [ef.x, ef.z]; if (bd > 36) B.target = null; }
        else if (!best) { const h = FLAG_HOMES[p.team]; B.wander = [h[0] + (Math.random() - 0.5) * 10, h[1] + (Math.random() - 0.5) * 10]; }
      } else if (this.hill && p.team) {
        const H = this.hill; B.wander = [H.x + (Math.random() - 0.5) * 4, H.z + (Math.random() - 0.5) * 4];
      } else if (!best && (!B.wander || Math.random() < 0.15)) {
        const want = p.warmth < 50 ? 'cocoa' : p.bombs < 1 && Math.random() < 0.5 ? 'bombs' : null;
        let pw = null, pd = Infinity;
        if (want) for (const w of this.powers) if (w.on && w.kind === want && w.y < 1 && (w.x - p.x) ** 2 + (w.z - p.z) ** 2 < pd) { pd = (w.x - p.x) ** 2 + (w.z - p.z) ** 2; pw = w; }
        const pile = p.ammo < 2 ? PILES[Math.floor(Math.random() * PILES.length)] : null;
        const gym = !pw && !pile && p.str < 3 && Math.random() < 0.35 ? GYMS[Math.floor(Math.random() * GYMS.length)] : null;
        B.wander = pw ? [pw.x, pw.z] : pile ? [pile[0], pile[1]] : gym ? [gym.x, gym.z + (gym.ry ? -0.9 : 0.9)] : this.randomSpot();
        B.gymUntil = gym ? t + 12 : 0;
      }
      // Just got hit: juke.
      if (t - p.lastHit < 0.8 && Math.random() < 0.7) { B.strafe *= -1; if (p.y <= groundAt(p.x, p.z, p.y) + 0.01 && Math.random() < 0.5) p.vy = C.JUMP; }
    }
    const target = B.target && this.foe(B.target);
    let mx = 0, mz = 0;
    const carrying = ctf && Object.values(this.flags).some((f) => f.carrier === p.id);
    if (target && target.alive && !carrying) {
      const dx = target.x - p.x, dz = target.z - p.z, d = Math.hypot(dx, dz) || 1;
      p.ry = Math.atan2(-dx, -dz);
      // Close enough: snow down the jacket.
      if (d < C.MELEE_RANGE && t - p.lastMelee > C.MELEE_COOLDOWN && Math.random() < 0.5) { this.melee(p); return; }
      const want = target.id === this.flags?.[p.team]?.carrier ? 1.5 : 12;
      const fwd = d > want + 4 ? 1 : d < want - 6 ? -1 : 0;
      mx = (dx / d) * fwd + (-dz / d) * B.strafe * 0.8;
      mz = (dz / d) * fwd + (dx / d) * B.strafe * 0.8;
      if (this.hill && p.team) {
        const hx = this.hill.x - p.x, hz = this.hill.z - p.z, hd = Math.hypot(hx, hz) || 1;
        if (hd > C.HILL_R - 1.5) { mx = hx / hd + (-dz / d) * B.strafe * 0.4; mz = hz / hd + (dx / d) * B.strafe * 0.4; }
      }
      if (p.bombs > 0 && d > 7 && d < 24 && t >= (B.nextBomb || 0) && Math.random() < 0.08) {
        B.nextBomb = t + 5;
        const yaw = Math.atan2(-dx, -dz), pitch = this.solveBomb(d * 0.72, target.y - (p.y + 1.5));
        this.spawnBall(p.id, [p.x - Math.sin(yaw) * 0.5, p.y + 1.5, p.z - Math.cos(yaw) * 0.5], aimVelocity(yaw, pitch, C.BOMB_SPEED, 1), undefined, 'bomb');
        p.bombs--; p.rx = pitch;
      }
      if (p.ammo >= 1 && t >= B.nextThrow) {
        p.charge = Math.min(1, p.charge + dt / C.CHARGE_TIME);
        if (p.charge >= Math.min(1, d / 30)) {
          const lead = 0.35;
          const tx = target.x + (target.vx || 0) * lead * d / 20, tz = target.z + (target.vz || 0) * lead * d / 20;
          const dist = Math.hypot(tx - p.x, tz - p.z);
          const yaw = Math.atan2(-(tx - p.x), -(tz - p.z)) + (Math.random() - 0.5) * 0.09 * (this.coop ? 1 : this.D.aim);
          const pitch = this.solvePitch(dist, target.y + (target.aimY || 1.1) - (p.y + 1.5), p.charge, p.str) + (Math.random() - 0.5) * 0.06 * (this.coop ? 1 : this.D.aim);
          this.spawnBall(p.id, [p.x - Math.sin(yaw) * 0.5, p.y + 1.55, p.z - Math.cos(yaw) * 0.5], throwVelocity(yaw, pitch, p.charge, p.str));
          if (this.card(p, 'triple')) for (const a of TRIPLE) this.spawnBall(p.id, [p.x - Math.sin(yaw) * 0.5, p.y + 1.55, p.z - Math.cos(yaw) * 0.5], turnY(throwVelocity(yaw, pitch, p.charge, p.str), a));
          p.ammo--; p.charge = 0; p.rx = pitch;
          B.nextThrow = t + (0.9 + Math.random() * 1.4) * (this.coop ? 1 : this.D.wait) * Math.pow(0.62, this.card(p, 'quick'));
        }
      }
    } else if (B.wander) {
      if (B.gymUntil && t >= B.gymUntil) { B.gymUntil = 0; B.wander = this.randomSpot(); p.lifting = false; }
      const dx = B.wander[0] - p.x, dz = B.wander[1] - p.z, d = Math.hypot(dx, dz);
      const lifting = t < (B.gymUntil || 0) && nearGym(p.x, p.z) >= 0 && d < 1.6;
      p.lifting = lifting;
      if (lifting) { if (t >= (B.nextRep || 0)) { B.nextRep = t + 0.55 + Math.random() * 0.4; if (Math.random() < 0.8) this.addRep(p); } }
      else if (d < 1.2) { if (!ctf) B.wander = null; } else { mx = dx / d; mz = dz / d; p.ry = Math.atan2(-dx, -dz); }
      p.charge = 0;
    }
    if (nearPile(p.x, p.z) && p.ammo < C.AMMO_MAX) p.ammo = Math.min(C.AMMO_MAX, p.ammo + dt * 3);
    if (p.ammo < 1 && !B.goingPile && !carrying) { const pl = PILES[Math.floor(Math.random() * PILES.length)]; B.wander = [pl[0], pl[1]]; B.target = null; B.nextThink = t + 6; B.goingPile = true; }
    if (B.goingPile && p.ammo >= C.AMMO_MAX - 0.01) { B.goingPile = false; B.nextThink = t; }
    const sp = C.WALK * 0.85;
    const ox = p.x, oz = p.z;
    p.x += mx * sp * dt; p.z += mz * sp * dt;
    const pos = { x: p.x, y: p.y, z: p.z };
    collide(pos, C.RADIUS, C.HEIGHT);
    if (Math.hypot(pos.x - p.x, pos.z - p.z) > 0.01) { if (Math.random() < 0.08) B.strafe *= -1; if (Math.random() < 0.03) p.vy = p.y <= groundAt(p.x, p.z, p.y) + 0.01 ? C.JUMP : p.vy; }
    p.x = pos.x; p.z = pos.z;
    const g = groundAt(p.x, p.z, p.y);
    p.vy -= C.GRAVITY * dt; p.y += p.vy * dt;
    if (p.y <= g) { p.y = g; p.vy = 0; }
    p.vx = (p.x - ox) / dt; p.vz = (p.z - oz) / dt;
  }

  boardGunner(p) {
    const H = this.heli; H.gunner = p.id; p.inHeli = true; p.heliGun = true; p.mount = -1; p.lifting = false; this.dropFlagOf(p);
    p.x = H.x; p.y = H.y; p.z = H.z;
    this.broadcast({ t: 'use', id: p.id, what: 'heligun', by: H.driver });
  }
  // The pilot asks for a bot to hop in on the gun (team mates only in team modes).
  botGunner(p) {
    const H = this.heli;
    if (!H.alive || H.driver !== p.id || H.gunner) return;
    if (H.y - groundAt(H.x, H.z, H.y) > 4) { this.sendTo(p.id, { t: 'gunner', ok: 0, why: 'low' }); return; }
    let best = null, bd = Infinity;
    for (const q of this.players.values()) {
      if (!q.isBot || !q.alive || q.inTank || q.inHeli || q.mount >= 0 || (this.teamMode && q.team !== p.team)) continue;
      const d = Math.hypot(q.x - H.x, q.z - H.z); if (d < bd) { bd = d; best = q; }
    }
    if (!best) { this.sendTo(p.id, { t: 'gunner', ok: 0, why: 'none' }); return; }
    this.boardGunner(best);
  }
  // A bot on the chopper gun: short bursts at the nearest enemy it can see.
  botGun(p, dt, t) {
    const H = this.heli, B = p.bot; if (!H.alive) return;
    p.x = H.x; p.y = H.y; p.z = H.z;
    if (t >= (B.gunLook || 0)) {
      B.gunLook = t + 0.5; B.gunTgt = null; let bd = 48 * 48;
      const o = new THREE.Vector3(H.x, H.y + 0.4, H.z);
      for (const q of this.foes(p)) {
        if (q.id === H.driver || !q.alive || q.inTank || q.inHeli || t < q.protectUntil) continue;
        const d = (q.x - H.x) ** 2 + (q.y - H.y) ** 2 + (q.z - H.z) ** 2;
        if (d < bd && clearLine(o, new THREE.Vector3(q.x, q.y + 1.1, q.z))) { bd = d; B.gunTgt = q.id; }
      }
    }
    const q = B.gunTgt && this.foe(B.gunTgt);
    if (!q || !q.alive) { B.burst = 0; return; }
    const d = Math.hypot(q.x - H.x, q.z - H.z), lead = d / C.MG_SPEED;
    const T = [q.x + (q.vx || 0) * lead + (Math.random() - 0.5) * 1.4, q.y + 1.0 + (Math.random() - 0.5) * 0.8, q.z + (q.vz || 0) * lead + (Math.random() - 0.5) * 1.4];
    const c = [H.x, H.y + 0.8, H.z], dl = Math.hypot(T[0] - c[0], T[1] - c[1], T[2] - c[2]) || 1;
    const o = c.map((n, i) => n + (T[i] - c[i]) / dl * 2.6), v = solveAim(o, T, C.MG_SPEED, 4);
    p.ry = Math.atan2(-v[0], -v[2]); p.rx = Math.atan2(v[1], Math.hypot(v[0], v[2]));
    if (t < (B.burstWait || 0)) return;
    if (t - p.lastMg >= C.MG_EVERY * 1.6) {
      p.lastMg = t; this.spawnBall(p.id, o, v, undefined, 'mg');
      if (++B.burst >= 14) { B.burst = 0; B.burstWait = t + 1.1; }
    }
  }

  solveBomb(dist, dy) {
    let best = 0.3, err = Infinity;
    for (let a = -0.2; a <= 1.2; a += 0.02) {
      const v = aimVelocity(0, a, C.BOMB_SPEED, 1), vh = Math.hypot(v[0], v[2]);
      // time to come down to dy: dy = vy t - g t^2 / 2
      const disc = v[1] * v[1] - 2 * C.BALL_G * dy; if (disc < 0) continue;
      const tt = (v[1] + Math.sqrt(disc)) / C.BALL_G, e = Math.abs(vh * tt - dist);
      if (e < err) { err = e; best = a; }
    }
    return best;
  }
  solvePitch(dist, dy, charge, str = 0) {
    let best = 0, err = Infinity;
    for (let a = -0.3; a <= 0.9; a += 0.02) {
      const v = throwVelocity(0, a, charge, str);
      const vh = Math.hypot(v[0], v[2]); if (vh < 1) continue;
      const tt = dist / vh;
      const y = v[1] * tt - 0.5 * C.BALL_G * tt * tt;
      const e = Math.abs(y - dy);
      if (e < err) { err = e; best = a; }
    }
    return best;
  }
}
