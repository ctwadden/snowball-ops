// Constants and pure helpers shared by host and clients.
import { solidAt } from './world.js';

export const C = {
  EYE: 1.62, EYE_CROUCH: 1.05, RADIUS: 0.4, HEIGHT: 1.8, HEIGHT_CROUCH: 1.25,
  WALK: 6.2, SPRINT: 9.0, CROUCH: 3.2, JUMP: 7.2, GRAVITY: 22,
  BALL_G: 13, BALL_MIN: 17, BALL_MAX: 36, CHARGE_TIME: 0.75, BALL_R: 0.13, BALL_LIFE: 4,
  AMMO_MAX: 6, REFILL_EVERY: 0.33, THROW_COOLDOWN: 0.38,
  RESPAWN: 3.0, SPAWN_PROTECT: 2.0, NET_HZ: 15,
  // Body heat: hits cool you; at 0 you freeze in place and thaw back to THAW_AT.
  WARM_MAX: 100, HIT_BODY: 40, HIT_HEAD: 60, HIT_FROZEN: 12, REGEN: 10, REGEN_DELAY: 2.5,
  THAW_RATE: 9, THAW_AT: 40, FREEZE_MAX: 10, THAW_PROTECT: 1.5,
  // Snow down the jacket.
  MELEE_RANGE: 2.4, MELEE_COOLDOWN: 1.2,
  // Capture the flag.
  HILL_R: 5, HILL_MOVE: 60, HILL_WIN: 100, STREAK_DRONE: 3, STREAK_STRIKE: 5, DRONE_TIME: 20, STRIKE_N: 7, STRIKE_GAP: 0.3, STRIKE_R: 4.6, STRIKE_DELAY: 2.2,
  CTF_CAPS: 3, FLAG_RETURN: 25, FLAG_GRAB: 1.7, FLAG_SCORE: 2.6,
  // Scooping snow from the ground (hold R).
  SCOOP_TIME: 0.7,
  // Snowmen shields (Q).
  SNOWMAN_COST: 3, SNOWMAN_HP: 4, SNOWMAN_MAX: 4, SNOWMAN_BUILD: 0.6,
  // Frost Scope sniper power-up.
  SNIPE_SHOTS: 3, SNIPE_SPEED: 95, SNIPE_G: 1.5, SNIPE_FOV: 18, POWER_RESPAWN: 45, POWER_GRAB: 1.6,
  RESPAWN_BY_KIND: { snipe: 45, blaster: 40, bombs: 30, cocoa: 25, rocket: 50, traps: 35, mind: 60 },
  // Blizzard Blaster: short-range frost spray (seconds of fuel).
  BLAST_FUEL: 6, BLAST_RANGE: 7.5, BLAST_CONE: 0.42, BLAST_DPS: 75,
  // Snow bombs (G): bounce, then burst.
  BOMBS: 2, BOMB_FUSE: 1.7, BOMB_SPEED: 19, BOMB_FREEZE_R: 2.6, BOMB_R: 5, BOMB_CHILL: 55,
  // Hot chocolate: back to full heat and Toasty (half damage).
  TOASTY: 10,
  // Frosty Patrol (evil snowmen that throw at everyone).
  PATROL_HP: 6, PATROL_RESPAWN: 40, PATROL_SPEED: 2.2, PATROL_SIGHT: 24, PATROL_EVERY: 2.2,
  // Mounted snow machine gun (E to man it).
  MG_EVERY: 0.09, MG_SPEED: 46, MG_DMG: 14, MG_HEAT: 3.2, MG_ARC: 1.25, USE_RANGE: 2.2,
  // Snow tank (E to drive).
  HELI_HP: 14, HELI_SPEED: 11, HELI_CLIMB: 5.5, HELI_MAX_Y: 22, HELI_RESPAWN: 35,
  // Two-seat chopper: pilot rockets; weight yard: reps make your arm stronger.
  ROCKET_EVERY: 2.2, ROCKET_SPEED: 42, STR_MAX: 5, STR_REPS: 5, STR_SPEED: 0.07, STR_CHARGE: 0.08, REP_MIN: 0.3, GYM_R: 2.2,
  // Snow rocket launcher (pickup): 2 rockets that steer toward the tank or chopper. Two direct hits wreck either one.
  LAUNCHER_ROCKETS: 2, LROCKET_SPEED: 30, LROCKET_G: 1.5, LROCKET_TURN: 2.2, LROCKET_EVERY: 0.9, LROCKET_VEH: 9, LROCKET_R: 3.4, LROCKET_NEAR: 2.6,
  // Hidden ice traps (pickup): only your team can see them; an enemy who steps on one freezes solid.
  TRAPS: 3, TRAP_MAX: 3, TRAP_R: 1.15, TRAP_LIFE: 150, TRAP_ARM: 1.2,
  // Snow Mind (pickup): your team's snowmen (and the Frosty Patrol) march on the enemy and throw for MIND_TIME seconds.
  MIND_TIME: 20, MIND_SPEED: 3.0, MIND_SIGHT: 30, MIND_EVERY: 1.5,
  // Family vs. Snow Monsters: waves, then the Yeti. Yeti health = YETI_HP + YETI_HP_EACH per player.
  COOP_SEC: 660, WAVES: 6, WAVE_GAP: 5, WAVE_MAX: 75, MON_MAX: 16, YETI_HP: 16, YETI_HP_EACH: 12, STOMP_R: 6.5, STOMP_WAIT: 1.2, COOP_STRIKE: 8, COOP_THAW_AT: 75, COOP_PROTECT: 3, BONK_GAP: 1.1, RESCUE_R: 2.4, RESCUE_X: 3,
  // Little Kid helper: hits do half, one hit never takes more than KID_CAP heat, warms and thaws faster, throws bend toward a target near the crosshair.
  KID_HURT: 0.5, KID_CAP: 50, KID_REGEN: 2, KID_CONE: 0.2, KID_CHARGE: 0.65,
  // Sleds: push speed, top speed, how hard hills pull, and the bonk when you ride into someone.
  SLED_PUSH: 10.5, SLED_MAX: 21, SLED_HILL: 26, SLED_BONK: 9, SLED_CHILL: 35, SLED_GAP: 1.5,
  TANK_HP: 16, TANK_SPEED: 7, TANK_TURN: 1.6, TANK_EVERY: 1.2, TANK_SHELL: 46, TANK_SPLASH: 5, TANK_WRECK: 2.4, TANK_RAM: 45, WRECK_BACK: 50, TANK_RESPAWN: 30,
};

// A bomb or shell bounces off whatever it hit instead of stopping.
export function bounceBall(b, prev) {
  const [vx, vy, vz] = b.v;
  const floorHit = prev[1] > 0.05 ? !solidAt(prev[0], prev[1] + 0.05, prev[2]) && solidAt(prev[0], prev[1] + vy * 0.03, prev[2]) : true;
  b.p = prev.slice();
  if (floorHit || b.p[1] <= 0.06) { b.v = [vx * 0.4, Math.abs(vy) * 0.3, vz * 0.4]; b.p[1] = Math.max(b.p[1], 0.06); }
  else if (solidAt(prev[0] + vx * 0.03, prev[1], prev[2])) b.v = [-vx * 0.45, vy, vz * 0.6];
  else b.v = [vx * 0.6, vy, -vz * 0.45];
}

export function aimVelocity(yaw, pitch, speed, lift = 0) {
  const cp = Math.cos(pitch);
  return [-Math.sin(yaw) * cp * speed, Math.sin(pitch) * speed + lift, -Math.cos(yaw) * cp * speed];
}

export const MODES = {
  ffa: { name: 'Free-for-all', teams: false },
  teams: { name: 'Team Freeze', teams: true },
  ctf: { name: 'Capture the Flag', teams: true },
  koth: { name: 'King of the Hill', teams: true },
  yeti: { name: 'Family vs. Snow Monsters', teams: true, coop: true },
};

// Snow monsters. r/h = body size, keep = how close they like to get, swat = heat lost when they bonk you.
export const MON = {
  imp: { name: 'Snow Imp', hp: 1, r: 0.45, h: 1.25, speed: 3.3, keep: 1.2, swat: 18, swatR: 1.1, swatEvery: 1.6 },
  bandit: { name: 'Snow Bandit', hp: 2, r: 0.55, h: 2.4, speed: 2.4, keep: 11, swat: 18, swatR: 1.0, swatEvery: 2 },
  brute: { name: 'Ice Brute', hp: 6, r: 0.85, h: 3.2, speed: 2.0, keep: 1.8, swat: 32, swatR: 1.4, swatEvery: 2.2 },
  yeti: { name: 'the Yeti', hp: 0, r: 1.3, h: 4.6, speed: 2.8, keep: 3.5, swat: 0, swatR: 0, swatEvery: 9 },
};
export const monType = (id) => { const m = /^mon\d+:(\w+)$/.exec(String(id)); return m && MON[m[1]] ? m[1] : null; };
// Did a ball going from -> to touch this monster (feet at x,y,z)? A bit generous: they're for all ages.
export function monHit(from, to, m, extra = 0) {
  const K = MON[m.type], d = Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]), n = Math.max(1, Math.ceil(d / 0.25)), rr = (K.r + C.BALL_R + 0.12 + extra) ** 2;
  for (let i = 1; i <= n; i++) {
    const t = i / n, y = from[1] + (to[1] - from[1]) * t - m.y;
    if (y < -0.1 || y > K.h + 0.15) continue;
    if ((from[0] + (to[0] - from[0]) * t - m.x) ** 2 + (from[2] + (to[2] - from[2]) * t - m.z) ** 2 < rr) return y > K.h * 0.72 ? 'head' : 'body';
  }
  return null;
}

export const TEAMS = {
  red: { name: 'Staff Room', color: 0xe8483f, css: '#e8483f' },
  blue: { name: 'Hallway', color: 0x2f8cff, css: '#2f8cff' },
};
export const FFA_COLORS = [0xe8483f, 0x2f8cff, 0x2fbf71, 0xf2b632, 0x9b5de5, 0xff7a2f, 0x14b8c4, 0xf15bb5, 0x8d99ae, 0x7cb518, 0xb5651d, 0x3d5a80];

// Step a ball; returns null while flying, or {type:'world'|'expire', at:[x,y,z]}.
export function stepBall(b, dt) {
  b.life += dt;
  b.v[1] -= (b.g ?? C.BALL_G) * dt;
  const nx = b.p[0] + b.v[0] * dt, ny = b.p[1] + b.v[1] * dt, nz = b.p[2] + b.v[2] * dt;
  // Sub-sample to avoid tunnelling through thin walls.
  const n = Math.max(3, Math.ceil(Math.hypot(nx - b.p[0], ny - b.p[1], nz - b.p[2]) / 0.3));
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const x = b.p[0] + (nx - b.p[0]) * t, y = b.p[1] + (ny - b.p[1]) * t, z = b.p[2] + (nz - b.p[2]) * t;
    const hit = solidAt(x, y, z);
    if (hit) { b.p = [x, Math.max(y, 0.02), z]; return { type: 'world', at: b.p, box: hit }; }
  }
  b.p = [nx, ny, nz];
  if (b.life > C.BALL_LIFE) return { type: 'expire', at: b.p };
  return null;
}

// Does a ball at p touch a player standing with feet at (x,y,z)? Body + head spheres.
export function ballHitsPlayer(p, pl) {
  const h = pl.crouch ? C.HEIGHT_CROUCH : C.HEIGHT;
  const spheres = [[h * 0.32, 0.42], [h * 0.62, 0.4], [h * 1.06, 0.42]];
  for (const [oy, r] of spheres) {
    const dx = p[0] - pl.x, dy = p[1] - (pl.y + oy), dz = p[2] - pl.z;
    const rr = r + C.BALL_R;
    if (dx * dx + dy * dy + dz * dz < rr * rr) return oy > h * 0.9 ? 'head' : 'body';
  }
  return null;
}

// Swept test: did the ball touch the player anywhere between from and to?
export function sweptHit(from, to, pl) {
  const d = Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
  const n = Math.max(1, Math.ceil(d / 0.25));
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const h = ballHitsPlayer([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, from[2] + (to[2] - from[2]) * t], pl);
    if (h) return h;
  }
  return null;
}

// Arm strength (0..STR_MAX from the weight yard) makes every throw faster and farther.
export function strMul(str = 0) { return 1 + Math.max(0, Math.min(C.STR_MAX, str | 0)) * C.STR_SPEED; }
export function throwVelocity(yaw, pitch, charge, str = 0) {
  const s = (C.BALL_MIN + (C.BALL_MAX - C.BALL_MIN) * Math.min(1, charge)) * strMul(str);
  const cp = Math.cos(pitch);
  // Slight upward bias so a flat throw still arcs nicely.
  return [-Math.sin(yaw) * cp * s, Math.sin(pitch) * s + 1.5, -Math.cos(yaw) * cp * s];
}

// Snow rockets steer toward the nearest vehicle ahead of them (targets: [[x,y,z], ...]).
export function homeRocket(b, targets, dt) {
  const sp = Math.hypot(b.v[0], b.v[1], b.v[2]); if (!sp || !targets.length) return;
  let best = null, bd = 45;
  for (const T of targets) {
    const dx = T[0] - b.p[0], dy = T[1] - b.p[1], dz = T[2] - b.p[2], d = Math.hypot(dx, dy, dz);
    if (d > 0.01 && d < bd && (dx * b.v[0] + dy * b.v[1] + dz * b.v[2]) / (d * sp) > 0.6) { bd = d; best = [dx / d, dy / d, dz / d]; }
  }
  if (!best) return;
  const k = Math.min(1, C.LROCKET_TURN * dt);
  const n = [b.v[0] / sp + (best[0] - b.v[0] / sp) * k, b.v[1] / sp + (best[1] - b.v[1] / sp) * k, b.v[2] / sp + (best[2] - b.v[2] / sp) * k];
  const l = Math.hypot(n[0], n[1], n[2]) || 1;
  b.v = [n[0] / l * sp, n[1] / l * sp, n[2] / l * sp];
}

export function snipeVelocity(yaw, pitch) {
  const cp = Math.cos(pitch);
  return [-Math.sin(yaw) * cp * C.SNIPE_SPEED, Math.sin(pitch) * C.SNIPE_SPEED, -Math.cos(yaw) * cp * C.SNIPE_SPEED];
}

export function roomCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  let s = '';
  for (let i = 0; i < 4; i++) s += A[Math.floor(Math.random() * A.length)];
  return s;
}

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function cleanName(s) {
  return String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 24) || 'Teacher';
}

// Velocity (speed sp, gravity g) from o that lands on target T: used so vehicle guns hit the bullseye.
export function solveAim(o, T, sp, g) {
  const dx = T[0] - o[0], dy = T[1] - o[1], dz = T[2] - o[2];
  let t = Math.max(0.02, Math.hypot(dx, dy, dz) / sp), v = [0, 0, 0];
  for (let i = 0; i < 4; i++) { v = [dx / t, dy / t + 0.5 * g * t, dz / t]; t *= Math.hypot(v[0], v[1], v[2]) / sp; }
  v = [dx / t, dy / t + 0.5 * g * t, dz / t];
  const k = sp / (Math.hypot(v[0], v[1], v[2]) || 1); return v.map((n) => n * k);
}
