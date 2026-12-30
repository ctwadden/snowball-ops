// Sleds: how they slide, and how they look.
import * as THREE from '../vendor/three.module.js';
import { C } from './shared.js';
import { MAP, POND, collide, groundAt } from './world.js';
import { compactRig } from './batch.js';

const lam = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...o });
// A wooden toboggan with red runners. Front is -z, sits on the ground.
export function makeSled(color = 0xd8372c) {
  const g = new THREE.Group(), wood = lam(0xb87b45), dark = lam(0x8a5a30), red = lam(color), rope = lam(0xe9dcc0);
  const box = (m, x, y, z, w, h, d, rx = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.rotation.x = rx; b.castShadow = true; g.add(b); };
  for (let i = -2; i <= 2; i++) box(i % 2 ? dark : wood, i * 0.14, 0.2, 0.05, 0.13, 0.05, 1.5);
  for (const s of [-1, 1]) { box(red, s * 0.3, 0.07, 0, 0.06, 0.08, 1.7); for (const z of [-0.5, 0.5]) box(red, s * 0.3, 0.14, z, 0.06, 0.1, 0.08); }
  // The curl at the front, in small steps.
  let y = 0.2, z = -0.7; for (let i = 0; i < 6; i++) { const a = 0.25 + i * 0.42; const ny = y + Math.sin(a) * 0.13, nz = z - Math.cos(a) * 0.13; box(i % 2 ? dark : wood, 0, (y + ny) / 2, (z + nz) / 2, 0.7, 0.05, 0.16, a); y = ny; z = nz; }
  for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.95, 5), rope); r.position.set(s * 0.16, 0.52, -0.42); r.rotation.x = 1.25; g.add(r); }
  return compactRig(g, { key: 'sled' + color });
}

// One step of riding. S = { v, h } speed and heading; pos/vel = the rider's. Returns how hard we hit something (0 = nothing).
export function stepSled(S, pos, vel, st, dt, f, yaw, jump) {
  // Steer: the sled swings round to where you look, slower when you go fast.
  let d = yaw - S.h; d = Math.atan2(Math.sin(d), Math.cos(d)); S.h += d * Math.min(1, dt * (5.2 - Math.min(3, S.v * 0.14)));
  const dx = -Math.sin(S.h), dz = -Math.cos(S.h);
  if (st.onGround) {
    const slope = (groundAt(pos.x, pos.z, pos.y + 0.3) - groundAt(pos.x + dx * 0.7, pos.z + dz * 0.7, pos.y + 0.3)) / 0.7;
    const ice = Math.hypot(pos.x - POND.x, pos.z - POND.z) < POND.r;
    S.v += Math.max(-1.2, Math.min(1.2, slope)) * C.SLED_HILL * dt;
    if (f > 0 && S.v < C.SLED_PUSH) S.v += f * 11 * dt; else if (f < 0) S.v -= 20 * dt;
    S.v -= S.v * (ice ? 0.05 : f > 0 ? 0.16 : 0.42) * dt + Math.abs(d) * S.v * 0.25 * dt;
    S.v = Math.max(f < 0 ? -2.5 : slope < -0.2 && f <= 0 ? -6 : 0, Math.min(C.SLED_MAX, S.v));
  }
  vel.x = dx * S.v; vel.z = dz * S.v;
  if (jump && st.onGround) { vel.y = C.JUMP * 0.85; st.onGround = false; }
  const was = st.onGround, oy = pos.y; vel.y -= C.GRAVITY * dt;
  const p = { x: pos.x + vel.x * dt, y: pos.y + vel.y * dt, z: pos.z + vel.z * dt }, wx = p.x, wz = p.z;
  collide(p, C.RADIUS + 0.1, C.HEIGHT_CROUCH);
  p.x = Math.max(MAP.minX + 0.5, Math.min(MAP.maxX - 0.5, p.x)); p.z = Math.max(MAP.minZ + 0.5, Math.min(MAP.maxZ - 0.5, p.z));
  const g = groundAt(p.x, p.z, Math.max(oy, p.y)); let land = 0;
  // Hug the snow downhill, but fly off a bump taken at speed.
  if (p.y <= g || (was && vel.y < 2 && p.y - g < 0.4)) {
    if (!was) land = -vel.y;
    const rise = (g - oy) / Math.max(dt, 1e-3); p.y = g; vel.y = was && S.v > 5 && rise > 1 ? Math.min(9, rise) : 0; st.onGround = true;
  } else st.onGround = false;
  const want = Math.hypot(wx - pos.x, wz - pos.z), got = Math.hypot(p.x - pos.x, p.z - pos.z); let bump = 0;
  if (want > 0.01 && got < want * 0.55) { bump = Math.abs(S.v); S.v *= -0.18; }
  pos.set(p.x, p.y, p.z); st.land = land; return bump;
}
