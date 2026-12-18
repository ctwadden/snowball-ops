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
  CTF_CAPS: 3, FLAG_RETURN: 25, FLAG_GRAB: 1.7, FLAG_SCORE: 2.6,
  // Scooping snow from the ground (hold R).
  SCOOP_TIME: 0.7,
  // Snowmen shields (Q).
  SNOWMAN_COST: 3, SNOWMAN_HP: 4, SNOWMAN_MAX: 2, SNOWMAN_BUILD: 0.6,
  // Frost Scope sniper power-up.
  SNIPE_SHOTS: 3, SNIPE_SPEED: 95, SNIPE_G: 1.5, SNIPE_FOV: 18, POWER_RESPAWN: 45, POWER_GRAB: 1.6,
};

export const MODES = {
  ffa: { name: 'Free-for-all', teams: false },
  teams: { name: 'Team Freeze', teams: true },
  ctf: { name: 'Capture the Flag', teams: true },
};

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

export function throwVelocity(yaw, pitch, charge) {
  const s = C.BALL_MIN + (C.BALL_MAX - C.BALL_MIN) * Math.min(1, charge);
  const cp = Math.cos(pitch);
  // Slight upward bias so a flat throw still arcs nicely.
  return [-Math.sin(yaw) * cp * s, Math.sin(pitch) * s + 1.5, -Math.cos(yaw) * cp * s];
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
