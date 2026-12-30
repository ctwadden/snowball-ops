// "Family vs. Snow Monsters": waves of snowbots, then the Yeti. Runs only in the host's browser (HostGame owns one).
import * as THREE from '../vendor/three.module.js';
import { C, MON, monHit, throwVelocity, solveAim } from './shared.js';
import { CARD_TIME } from './cards.js';
import { MAP, collide, groundAt, clearLine, solidAt, insideWing } from './world.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export class Monsters {
  constructor(host) { this.h = host; this.seq = 1; this.reset(); }
  reset() { this.list = []; this.wave = 0; this.nextAt = 0; this.waveAt = 0; this.wonAt = 0; this.stomps = []; }
  start(t) { this.reset(); this.nextAt = t + 6; }
  get boss() { return this.list.find((m) => m.type === 'yeti') || null; }
  get(id) { return this.list.find((m) => m.id === id) || null; }

  // How big the family is (bot helpers count half), so two players and ten players both get a fair fight.
  size() { let n = 0; for (const p of this.h.players.values()) n += p.isBot ? 0.5 : 1; return Math.max(1, n); }
  plan(n) {
    const N = this.size() * this.h.D.count, r = (x) => Math.max(1, Math.round(x));
    if (n === 1) return { imp: r(3 + 2 * N) };
    if (n === 2) return { imp: r(2 + N), bandit: r(1 + N) };
    if (n === 3) return { imp: r(2 + N), bandit: r(N), brute: 1 + Math.floor(N / 3) };
    if (n === 4) return { bandit: r(2 + N), imp: r(1 + N * 0.7) };
    if (n === 5) return { imp: r(3 + 2 * N), brute: r(0.6 + N * 0.5) };
    return { yeti: 1, imp: 2 };
  }

  info() {
    const B = this.boss, t = this.h.now();
    return [this.wave, C.WAVES, this.list.length, B ? Math.max(1, Math.ceil(B.hp / B.max * 100)) : -1, this.nextAt ? Math.max(0, Math.ceil(this.nextAt - t)) : 0];
  }
  snap() { return this.list.map((m) => [m.id, +m.x.toFixed(2), +m.y.toFixed(2), +m.z.toFixed(2), +m.ry.toFixed(2), Math.max(1, Math.ceil(m.hp / m.max * 100))]); }

  // An open spot outdoors, near the family but not on top of anyone.
  openSpot(near, min = 16, max = 28, r = 0.6) {
    const ps = [...this.h.players.values()];
    for (let i = 0; i < 80; i++) {
      const a = Math.random() * Math.PI * 2, d = min + Math.random() * (max - min) + (i > 50 ? (i - 50) : 0);
      const x = near.x + Math.sin(a) * d, z = near.z + Math.cos(a) * d;
      if (x < MAP.minX + 3 || x > MAP.maxX - 3 || z < MAP.minZ + 3 || z > MAP.maxZ - 3 || insideWing(x, z)) continue;
      const pos = { x, y: 0, z }; collide(pos, r, 2);
      if (Math.hypot(pos.x - x, pos.z - z) > 0.01 || solidAt(x, 0.6, z)) continue;
      if (i < 60 && ps.some((p) => Math.hypot(p.x - x, p.z - z) < min * 0.75)) continue;
      return [x, z];
    }
    return [0, 10];
  }
  spawn(type, t, near) {
    const K = MON[type], ps = [...this.h.players.values()]; if (!ps.length) return null;
    const p = near || ps[Math.floor(Math.random() * ps.length)];
    const [x, z] = near ? this.openSpot(near, 4, 8, K.r) : this.openSpot(p, 16, 28, K.r);
    const max = type === 'yeti' ? Math.round((C.YETI_HP + C.YETI_HP_EACH * this.size()) * 1.15 * this.h.D.hp) : type === 'brute' ? Math.round(K.hp * this.h.D.hp) : K.hp;
    const m = { id: `mon${this.seq++}:${type}`, type, x, y: 0, z, ry: 0, vx: 0, vz: 0, hp: max, max, alive: true, protectUntil: 0, aimY: K.h * 0.5, target: null, look: 0, swatAt: 0, throwAt: t + 2 + Math.random() * 2, stompAt: t + 4, backTill: 0, stuck: 0, lost: 0, calls: 0, hold: t + (type === 'yeti' ? 2 : 0.6) };
    this.list.push(m); return m;
  }
  nextWave(t) {
    this.wave++; this.nextAt = 0; this.waveAt = t;
    for (const p of this.h.players.values()) if (p.offer) this.h.takeCard(p, p.offer[Math.floor(Math.random() * p.offer.length)]); // ran out of time: lucky dip
    // A breather between waves: everyone still standing warms right up.
    for (const p of this.h.players.values()) if (p.alive) p.warmth = C.WARM_MAX;
    const plan = this.plan(this.wave);
    for (const [type, n] of Object.entries(plan)) for (let i = 0; i < n && this.list.length < C.MON_MAX; i++) this.spawn(type, t);
    this.h.broadcast({ t: 'wave', n: this.wave, of: C.WAVES, boss: this.wave === C.WAVES }); this.h.sendEnv();
  }

  // ---------- getting hit ----------
  hitBy(from, to, big = 0) {
    let best = null;
    for (const m of this.list) { const w = monHit(from, to, m, big * 0.2); if (w && (!best || w === 'head')) best = { m, head: w === 'head' }; }
    return best;
  }
  hurt(m, dmg, by, at, head = false) {
    if (!m.alive) return;
    const h = this.h, t = h.now();
    m.hp -= dmg; m.lost = 0;
    if (by) by.hits += at ? 1 : 0;
    if (by && head) by.heads++;
    if (m.hp > 0) {
      if (at) h.broadcast({ t: 'monhit', i: m.id, at, by: by?.id || null, head, s: h.scoreList() });
      if (m.type === 'yeti') { const f = m.hp / m.max; if ((m.calls === 0 && f < 0.66) || (m.calls === 1 && f < 0.33)) this.callHelp(m, t); }
      return;
    }
    m.alive = false; this.list.splice(this.list.indexOf(m), 1);
    if (by) {
      by.freezes++; by.streak++; by.best = Math.max(by.best, by.streak);
      by.longShot = Math.max(by.longShot, Math.hypot(by.x - m.x, by.z - m.z));
      if (by.inTank || by.inHeli || by.mount >= 0) by.rides++;
    }
    h.broadcast({ t: 'mondie', i: m.id, by: by?.id || null, s: h.scoreList() });
    if (by && by.streak % C.COOP_STRIKE === 0) { by.strike++; h.broadcast({ t: 'medal', id: by.id, m: ['strike'], n: by.streak }); if (by.isBot) h.botCallIn(by); }
    if (m.type === 'yeti') {
      for (const o of this.list.splice(0)) { o.alive = false; h.broadcast({ t: 'mondie', i: o.id, by: null }); }
      this.stomps = []; this.wonAt = t; h.broadcast({ t: 'yetidown', by: by?.id || null });
    }
  }
  splash(at, R, not, by) {
    this.h.broadcast({ t: 'splash', at, r: R });
    for (const m of [...this.list]) if (m !== not && m.alive && Math.hypot(m.x - at[0], m.z - at[2]) < R + MON[m.type].r) this.hurt(m, 1, by, [m.x, m.y + m.aimY, m.z]);
  }
  // Snowman Army card: that player's snowmen throw at the nearest monster.
  army(t) {
    for (const s of this.h.snowmen.values()) {
      const p = this.h.players.get(s.owner), n = this.h.card(p, 'army'); if (!n || t < (s.throwAt || 0)) continue;
      const eye = [s.x, s.y + 2, s.z]; let best = null, bd = 24;
      for (const m of this.list) { const d = Math.hypot(m.x - s.x, m.z - s.z); if (d < bd && clearLine(V(...eye), V(m.x, m.y + m.aimY, m.z))) { bd = d; best = m; } }
      s.throwAt = t + (best ? 1.7 / n : 0.4); if (!best) continue;
      this.h.spawnBall(p.id, eye, solveAim(eye, [best.x + best.vx * bd / 26, best.y + best.aimY, best.z + best.vz * bd / 26], 26, C.BALL_G));
    }
  }
  callHelp(m, t) {
    m.calls++; const n = 2 + Math.round(this.size() / 2);
    for (let i = 0; i < n && this.list.length < C.MON_MAX; i++) this.spawn('imp', t, m);
    this.h.broadcast({ t: 'roar', i: m.id });
  }
  explode(at, R, kind, thrower) {
    const dmg = { strike: 5, lrocket: 10, shell: 8 }[kind] || 4;
    for (const m of [...this.list]) if (Math.hypot(m.x - at[0], Math.max(0, Math.abs(m.y + m.aimY - at[1]) - m.aimY), m.z - at[2]) < R + MON[m.type].r) this.hurt(m, dmg, thrower, [m.x, m.y + m.aimY, m.z]);
  }

  // ---------- each tick ----------
  tick(dt, t) {
    const h = this.h; if (h.phase !== 'play') return;
    if (this.wonAt) { if (t - this.wonAt > 3.5) h.endRound(true); return; }
    if (this.nextAt) { if (t >= this.nextAt) this.nextWave(t); }
    else if (this.wave < C.WAVES && (!this.list.length || (this.list.length <= 3 && t - this.waveAt > C.WAVE_MAX))) { this.nextAt = t + CARD_TIME + 1; h.dealAll(); }
    this.army(t);
    for (let i = this.stomps.length - 1; i >= 0; i--) if (t >= this.stomps[i].at) this.land(this.stomps.splice(i, 1)[0]);
    for (const m of [...this.list]) if (m.alive) this.think(m, dt, t);
  }
  pickTarget(m, t) {
    let best = null, bd = Infinity;
    for (const q of this.h.players.values()) {
      if (!q.alive || t < q.protectUntil) continue;
      // Little Kid helper: monsters would rather chase somebody else.
      const d = (Math.hypot(q.x - m.x, q.z - m.z) + Math.abs(q.y - m.y) * 2) * (q.kid ? 1.5 : 1) * (q.id === m.target ? 0.8 : 1);
      if (d < bd) { bd = d; best = q; }
    }
    return best ? best.id : null;
  }
  think(m, dt, t) {
    const h = this.h, K = MON[m.type], ox = m.x, oz = m.z;
    if (t >= m.look) {
      m.look = t + 0.4; m.target = this.pickTarget(m, t);
      const q = m.target && h.players.get(m.target);
      m.sees = !!q && clearLine(V(m.x, m.y + K.h * 0.8, m.z), V(q.x, q.y + 1.2, q.z));
    }
    const q = m.target && h.players.get(m.target);
    m.vx = m.vz = 0;
    if (!q || !q.alive || t < m.hold) { if (q) m.ry = Math.atan2(-(q.x - m.x), -(q.z - m.z)); return; }
    const dx = q.x - m.x, dz = q.z - m.z, d = Math.hypot(dx, dz) || 0.01, near = Math.abs(q.y - m.y) < K.h * 0.8 + 0.6;
    m.ry = Math.atan2(-dx, -dz);

    // Can't get to anybody for a while (walls, rooftops): pop up somewhere closer.
    m.lost = m.sees || (d < 5 && near) ? 0 : m.lost + dt;
    if (m.lost > 12) { const [x, z] = this.openSpot(q, 10, 18, K.r); m.x = x; m.z = z; m.y = 0; m.lost = 0; m.wp = null; m.hold = t + 0.8; return; }

    // Attacks.
    const reach = K.swatR + K.r;
    if (d < reach && near && t >= m.swatAt && t >= (q.bonkAt || 0) && !q.inTank && !q.inHeli && m.type !== 'yeti') {
      q.bonkAt = t + C.BONK_GAP; // a crowd takes turns
      m.swatAt = t + K.swatEvery; m.backTill = t + 0.9;
      const was = !q.alive, fz = h.chill(q, null, K.swat);
      h.broadcast({ t: 'hit', v: q.id, by: m.id, at: [q.x, q.y + 1.1, q.z], fz, pile: was, k: 'swat', s: h.scoreList() });
    } else if (d < reach && q.inTank && t >= m.swatAt) { m.swatAt = t + K.swatEvery; m.backTill = t + 0.9; h.hurtTank(0.5, null, [h.tank.x, 1, h.tank.z]); }
    if (m.type === 'bandit' && m.sees && d < 24 && t >= m.throwAt) {
      m.throwAt = t + 2.6 + Math.random() * 1.2;
      const yaw = m.ry + (Math.random() - 0.5) * 0.12, pitch = h.solvePitch(d, q.y + 1.1 - (m.y + 1.9), 0.6) + (Math.random() - 0.5) * 0.08;
      h.spawnBall(m.id, [m.x - Math.sin(yaw) * 0.7, m.y + 1.9, m.z - Math.cos(yaw) * 0.7], throwVelocity(yaw, pitch, 0.6));
    }
    if (m.type === 'yeti') {
      if (d < C.STOMP_R && near && t >= m.stompAt) {
        m.stompAt = t + 5; m.throwAt = Math.max(m.throwAt, t + 2.4); m.hold = t + C.STOMP_WAIT + 0.4;
        this.stomps.push({ x: m.x, y: q.y, z: m.z, at: t + C.STOMP_WAIT, by: m.id });
        h.broadcast({ t: 'stomp', i: m.id, at: [m.x, q.y, m.z], d: C.STOMP_WAIT }); return;
      }
      if (m.sees && d > 6 && d < 45 && t >= m.throwAt) {
        m.throwAt = t + 3.2 + Math.random(); m.hold = t + 0.6;
        const o = [m.x - Math.sin(m.ry) * 1.6, m.y + 4, m.z - Math.cos(m.ry) * 1.6];
        const T = [q.x + (Math.random() - 0.5) * 2.4, q.y + 0.6, q.z + (Math.random() - 0.5) * 2.4];
        h.spawnBall(m.id, o, solveAim(o, T, 23, 9), undefined, 'yball'); return;
      }
      for (const s of [...h.snowmen.values()]) if (Math.hypot(s.x - m.x, s.z - m.z) < 2.4) h.killSnowman(s);
    }

    // Moving: chase, keep throwing distance, or hop back after a swat.
    let gx = dx, gz = dz, go = 1;
    if (t < m.backTill) go = -0.8;
    else if (m.sees && d < K.keep) go = 0;
    if (go > 0 && m.wp) { if (t > m.wpT || Math.hypot(m.wp[0] - m.x, m.wp[1] - m.z) < 0.8) m.wp = null; else { gx = m.wp[0] - m.x; gz = m.wp[1] - m.z; } }
    const gd = Math.hypot(gx, gz) || 1, step = K.speed * h.D.speed * dt * go;
    const pos = { x: m.x + gx / gd * step, y: m.y, z: m.z + gz / gd * step };
    // Don't stand inside each other.
    for (const o of this.list) if (o !== m) { const ax = pos.x - o.x, az = pos.z - o.z, ad = Math.hypot(ax, az), w = K.r + MON[o.type].r; if (ad < w && ad > 0.01) { pos.x += ax / ad * Math.min(0.06, w - ad); pos.z += az / ad * Math.min(0.06, w - ad); } }
    // The Yeti climbs straight over cars and low walls; the others walk around.
    const climb = m.type === 'yeti' ? 2 : 0; pos.y += climb;
    collide(pos, Math.min(K.r, 0.9), Math.min(K.h, 2.2));
    const gy = groundAt(pos.x, pos.z, m.y + 0.5 + climb);
    if (Math.abs(gy - m.y) < 1.4 + climb) { m.x = pos.x; m.z = pos.z; m.y = gy; }
    m.vx = (m.x - ox) / dt; m.vz = (m.z - oz) / dt;
    if (go > 0) {
      m.stuck = Math.hypot(m.x - ox, m.z - oz) < Math.abs(step) * 0.4 ? m.stuck + dt : 0;
      if (m.stuck > 0.4) {
        m.stuck = 0;
        const wall = [...h.snowmen.values()].find((s) => Math.hypot(s.x - m.x, s.z - m.z) < K.r + 1.3);
        if (wall) { wall.hp -= m.type === 'brute' ? 4 : 1; if (wall.hp <= 0) h.killSnowman(wall); else h.broadcast({ t: 'smhit', id: wall.id, hp: wall.hp, at: [wall.x, wall.y + 1, wall.z] }); m.stuck = -0.5; }
        else { m.wp = h.detour(m, q); m.wpT = t + 3; }
      }
    }
  }
  // The Yeti's stomp lands. Jump over the shock wave (or run out of the ring) and it misses you.
  land(S) {
    const h = this.h, t = h.now();
    h.broadcast({ t: 'boom', at: [S.x, S.y + 0.2, S.z], by: S.by, k: 'stomp' });
    for (const q of h.players.values()) {
      if (!q.alive || t < q.protectUntil || q.inTank || q.inHeli || Math.hypot(q.x - S.x, q.z - S.z) > C.STOMP_R) continue;
      if (Math.abs(q.y - S.y) > 2 || q.y - groundAt(q.x, q.z, q.y) > 0.4) continue;
      const fz = h.chill(q, null, 40);
      h.broadcast({ t: 'hit', v: q.id, by: S.by, at: [q.x, q.y + 1, q.z], fz, k: 'stomp', s: h.scoreList() });
    }
  }
}
