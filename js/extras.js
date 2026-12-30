// Client-side models and poses: first-person arms, pickups, Frosty Patrol, mounted snow guns, snow tank.
import * as THREE from '../vendor/three.module.js';
import { compactRig } from './batch.js';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...o });
const glowTex = (() => {
  let t = null;
  return () => {
    if (t) return t;
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); t = new THREE.CanvasTexture(c); return t;
  };
})();
// Soft additive halo: a cheap "bloom" that works on Chromebooks too.
export function glow(color, size) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(size); return s;
}
function cyl(rt, rb, len, mat, seg = 10) {
  const g = new THREE.CylinderGeometry(rt, rb, len, seg); g.rotateX(-Math.PI / 2); g.translate(0, 0, -len / 2);
  return new THREE.Mesh(g, mat);
}

// ---------------- first-person arms ----------------
function makeArm(side, sleeveMat, mittMat, cuffMat) {
  const sh = new THREE.Group(); sh.position.set(0.26 * side, -0.36, 0.06);
  sh.add(cyl(0.062, 0.056, 0.3, sleeveMat, 12));
  const el = new THREE.Group(); el.position.z = -0.3; sh.add(el);
  el.add(new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), sleeveMat));
  el.add(cyl(0.056, 0.05, 0.27, sleeveMat, 12));
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.02, 8, 16), cuffMat); cuff.position.z = -0.26; el.add(cuff);
  const hand = new THREE.Group(); hand.position.z = -0.31; el.add(hand);
  const mitt = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 12), mittMat); mitt.scale.set(1.05, 0.78, 1.3); hand.add(mitt);
  const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), mittMat); thumb.scale.set(1, 1, 1.6); thumb.position.set(-0.05 * side, 0.012, -0.02); hand.add(thumb);
  return { sh, el, hand };
}
export function makeFpArms(color) {
  const group = new THREE.Group();
  const sleeveMat = std(color, { roughness: 0.85 }), mittMat = std(0x26344a, { roughness: 0.95 }), cuffMat = std(0xf4f7fb, { roughness: 1 });
  const R = makeArm(1, sleeveMat, mittMat, cuffMat), L = makeArm(-1, sleeveMat, mittMat, cuffMat);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.058, 16, 12), std(0xffffff, { roughness: 0.55, emissive: 0x335577, emissiveIntensity: 0.15 }));
  ball.position.set(0, 0.04, -0.05); R.hand.add(ball);
  group.add(R.sh, L.sh);
  // Dumbbells for the weight yard (hidden until you lift).
  const dbs = [R, L].map((a) => { const d = makeDumbbell(0.55); d.rotation.y = Math.PI / 2; d.visible = false; a.hand.add(d); return d; });
  const P = { rsx: 0.3, rsy: 0.3, rsz: 0, rel: 0.5, lsx: -0.9, lsy: -0.2, lel: 0.3, px: 0, py: 0, pz: 0 };
  return { group, R, L, ball, sleeveMat, P, dbs };
}
const lerp = (a, b, t) => a + (b - a) * t;
// st: { dt, now, charging, charge, throwT (0.3 → 0), scoop, lunge (0.3 → 0), moveK, bob, swayX, swayY }
export function poseFpArms(A, st) {
  const P = A.P, k = Math.min(1, st.dt * 16);
  // Idle: ball held low and to the right, forearm up.
  let t = { rsx: 0.0, rsy: 0.18, rsz: -0.1, rel: 0.5, lsx: -1.1, lsy: -0.3, lel: 0.2, px: -st.swayX * 0.012, py: st.bob * 0.6 + st.swayY * 0.01, pz: 0 };
  if (st.charging) {
    const c = st.charge;
    // Wind-up: throwing arm cocked back over the shoulder, other arm points at the target.
    t = { rsx: 0.22 + c * 0.08, rsy: -0.06 - c * 0.08, rsz: -0.25, rel: 1.25 + c * 0.3, lsx: 0.45, lsy: -0.25, lel: 0.15, px: 0.01, py: 0.0, pz: 0.03 * c };
  }
  if (st.throwT > 0) {
    const u = 1 - st.throwT / 0.3;
    if (u < 0.35) { const v = u / 0.35; t = { rsx: lerp(0.3, 0.35, v), rsy: lerp(-0.14, 0.35, v), rsz: -0.2, rel: lerp(1.55, 0.1, v), lsx: lerp(0.6, -0.2, v), lsy: -0.4, lel: 0.3, px: 0, py: 0.02, pz: -0.05 * v }; }
    else { const v = (u - 0.35) / 0.65; t = { rsx: lerp(0.35, -0.45, v), rsy: lerp(0.35, 0.7, v), rsz: lerp(-0.2, 0.1, v), rel: lerp(0.12, 0.35, v), lsx: lerp(-0.2, -1.1, v), lsy: -0.45, lel: 0.3, px: 0, py: -0.02 * v, pz: -0.05 }; }
    Object.assign(P, t);   // snap: a throw is fast
  } else if (st.scoop) {
    const w = Math.sin(st.now * 10);
    t = { rsx: -0.45 + w * 0.12, rsy: 0.25, rsz: 0, rel: 0.3, lsx: -0.45 - w * 0.12, lsy: -0.25, lel: 0.3, px: 0, py: -0.06, pz: 0 };
  } else if (st.lift != null) {
    // Bicep curls: alternate arms, the "up" arm follows the rep.
    const c = st.lift, o = st.liftAlt ? 1 : 0;
    t = { rsx: -0.3, rsy: 0.22, rsz: 0, rel: 0.15 + (o ? 0.15 : c) * 1.6, lsx: -0.3, lsy: -0.22, lel: 0.15 + (o ? c : 0.15) * 1.6, px: 0, py: 0.02 + st.bob * 0.3, pz: 0.04 };
  } else if (st.lunge > 0) {
    const q = Math.sin((st.lunge / 0.3) * Math.PI);
    t = { rsx: 0.5, rsy: 0.6 * q + 0.2, rsz: 0, rel: 0.1, lsx: 0.4 * q - 0.6, lsy: -0.5, lel: 0.2, px: -0.05 * q, py: 0.02, pz: -0.18 * q };
    Object.assign(P, t);
  }
  for (const key in t) P[key] = lerp(P[key], t[key], k);
  // Walk sway: arms bob opposite each other.
  const sw = Math.sin(st.now * 5.5) * st.moveK;
  A.R.sh.rotation.set(P.rsx + sw * 0.04, P.rsy, P.rsz, 'YXZ');
  A.R.el.rotation.x = P.rel;
  A.L.sh.rotation.set(P.lsx - sw * 0.04, P.lsy, 0, 'YXZ');
  A.L.el.rotation.x = P.lel;
  A.group.position.set(P.px, P.py, P.pz);
  if (A.dbs) A.dbs.forEach((d) => { d.visible = st.lift != null; });
}

// ---------------- weight yard ----------------
const iron = () => std(0x2a2f36, { roughness: 0.45, metalness: 0.6 });
export function makeDumbbell(s = 1) {
  const g = new THREE.Group(), m = iron(), bar = std(0xb9c2cc, { roughness: 0.3, metalness: 0.8 });
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 8), bar); h.rotation.z = Math.PI / 2; g.add(h);
  for (const x of [-0.17, 0.17]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.09, 10), m); w.rotation.z = Math.PI / 2; w.position.x = x; g.add(w); }
  g.scale.setScalar(s); return g;
}
// One lifting station: bench, barbell on a rack, dumbbells, a glowing ring to stand in. Faces +z (ry 0).
export function makeGymStation() {
  const g = new THREE.Group(), pad = std(0xc0392b, { roughness: 0.8 }), frame = iron(), bar = std(0xb9c2cc, { roughness: 0.3, metalness: 0.8 });
  const bench = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 1.5), pad); bench.position.set(0, 0.48, -0.9); bench.castShadow = true; g.add(bench);
  for (const z of [-1.5, -0.3]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.42, 0.08), frame); l.position.set(0, 0.21, z); g.add(l); }
  for (const x of [-0.55, 0.55]) { const u = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.2, 0.07), frame); u.position.set(x, 0.6, -1.55); g.add(u); }
  const bb = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.9, 8), bar); bb.rotation.z = Math.PI / 2; bb.position.set(0, 1.18, -1.55); g.add(bb);
  for (const x of [-0.78, 0.78]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.1, 14), frame); w.rotation.z = Math.PI / 2; w.position.set(x, 1.18, -1.55); w.castShadow = true; g.add(w); }
  for (const x of [-0.5, 0.5]) { const d = makeDumbbell(1.2); d.position.set(x, 0.08, 0.3); d.rotation.y = 0.3 * x; g.add(d); }
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.95, 28), new THREE.MeshBasicMaterial({ color: 0xffa630, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(0, 0.04, 0.3); g.add(ring);
  g.userData = { ring };
  return g;
}
// A sign over a weight yard.
export function makeGymSign() {
  const g = new THREE.Group(), post = iron();
  for (const x of [-1.9, 1.9]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.2, 6), post); p.position.set(x, 1.6, 0); g.add(p); }
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#1b2430'; x.fillRect(0, 0, 512, 128); x.strokeStyle = '#ffa630'; x.lineWidth = 8; x.strokeRect(6, 6, 500, 116);
  x.fillStyle = '#fff'; x.font = '900 54px system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('💪 WEIGHT YARD', 256, 52);
  x.font = '700 24px system-ui'; x.fillStyle = '#ffd08a'; x.fillText('E to lift · stronger arm = farther throws', 256, 100);
  const m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(4, 1), m); sign.position.y = 2.75; g.add(sign);
  return g;
}

// Bullseye that sits where vehicle guns (and charged throws) will land.
export function makeBullseye() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const ring = (r, col, w) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.arc(64, 64, r, 0, 7); x.stroke(); };
  ring(56, 'rgba(0,0,0,.55)', 12); ring(56, '#ffffff', 6); ring(36, 'rgba(0,0,0,.55)', 10); ring(36, '#ff4a3a', 5);
  x.fillStyle = '#ff4a3a'; x.beginPath(); x.arc(64, 64, 10, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 3; x.stroke();
  const mat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true });
  const s = new THREE.Sprite(mat); s.renderOrder = 30; s.visible = false; s.frustumCulled = false;
  return s;
}

// ---------------- pickups ----------------
const BEAM = { snipe: 0x7fd0ff, blaster: 0x8ff7ff, bombs: 0xff6a5a, cocoa: 0xffb347, rocket: 0xff9a3a, traps: 0x7ff0ff, mind: 0xc77dff };
export function makeBlasterModel() {
  const g = new THREE.Group();
  const body = std(0x2c7be5, { roughness: 0.35, metalness: 0.3 }), white = std(0xf2f6fb, { roughness: 0.5 }), ice = std(0xbff4ff, { emissive: 0x39c6ff, emissiveIntensity: 1.2, roughness: 0.1 });
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.24, 14), white); tank.rotation.z = Math.PI / 2; tank.position.set(0, 0.07, 0.06); g.add(tank);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 0.3), body); g.add(box);
  const nozzle = cyl(0.03, 0.065, 0.22, body, 14); nozzle.position.z = -0.15; g.add(nozzle);
  const tip = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 8, 16), ice); tip.position.z = -0.37; g.add(tip);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.13, 0.06), std(0x1d2128)); grip.position.set(0, -0.1, 0.08); grip.rotation.x = 0.3; g.add(grip);
  return g;
}
export function makeBombModel() {
  // A faceted ice grenade: crystal body, metal band, fuse cap with a pull ring and a blinking light.
  const g = new THREE.Group();
  const iceM = std(0xc9f1ff, { roughness: 0.15, metalness: 0.1, emissive: 0x2a8fd0, emissiveIntensity: 0.35, flatShading: true });
  const metal = std(0x3a4654, { roughness: 0.4, metalness: 0.6, flatShading: true });
  const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13, 0), iceM); body.scale.set(1, 1.2, 1); g.add(body);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.045, 8), metal); g.add(band);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.07, 8), metal); cap.position.y = 0.17; g.add(cap);
  const lever = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.02), metal); lever.position.set(0.075, 0.1, 0); lever.rotation.z = -0.25; g.add(lever);
  const pin = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 6, 12), std(0xd6dde5, { metalness: 0.8, roughness: 0.3 })); pin.position.set(-0.06, 0.19, 0); pin.rotation.y = Math.PI / 2; g.add(pin);
  const light = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff3b30 })); light.position.y = 0.215; g.add(light);
  g.userData.light = light; return g;
}
export function makeCocoaModel() {
  const g = new THREE.Group();
  const mug = std(0xd8432f, { roughness: 0.4 });
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.32, 20, 1, true), mug); cup.material.side = THREE.DoubleSide; g.add(cup);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 20), mug); base.position.y = -0.15; g.add(base);
  const choc = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.02, 20), std(0x5a2e17, { roughness: 0.3 })); choc.position.y = 0.12; g.add(choc);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 16, Math.PI * 1.3), mug); handle.position.set(0.18, 0, 0); handle.rotation.z = -Math.PI * 0.65; g.add(handle);
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.06), std(0xfff6ea, { roughness: 1 })); m.position.set(Math.cos(i * 1.7) * 0.07, 0.14, Math.sin(i * 1.7) * 0.07); m.rotation.y = i; g.add(m); }
  return g;
}
// Snow rocket launcher: a green tube with a sight and grip (also the first-person model).
export function makeLauncherModel() {
  const g = new THREE.Group(), tube = std(0x3d6b3a, { roughness: 0.6, metalness: 0.2 }), dark = std(0x1d2128, { roughness: 0.5 }), band = std(0xffb347, { roughness: 0.5 });
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.95, 14), tube); t.rotation.x = Math.PI / 2; g.add(t);
  for (const z of [-0.47, 0.47]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.08, 14), dark); r.rotation.x = Math.PI / 2; r.position.z = z; g.add(r); }
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.079, 0.079, 0.06, 14), band); b.rotation.x = Math.PI / 2; b.position.z = -0.2; g.add(b);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.07), dark); grip.position.set(0, -0.13, 0.08); grip.rotation.x = 0.25; g.add(grip);
  const sight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.07, 0.12), dark); sight.position.set(0.06, 0.1, -0.05); g.add(sight);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 12), std(0xe8f4ff, { roughness: 0.3 })); tip.rotation.x = -Math.PI / 2; tip.position.z = -0.56; g.add(tip);
  return g;
}
// The rocket in flight: snow-white body, orange fins, glowing tail.
export function makeRocketModel() {
  const g = new THREE.Group(), body = std(0xf4f9ff, { roughness: 0.35 }), fin = std(0xff8a2a, { roughness: 0.5 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 10), body); b.rotation.x = Math.PI / 2; g.add(b);
  const n = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 10), body); n.rotation.x = -Math.PI / 2; n.position.z = -0.35; g.add(n);
  for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.14), fin); f.position.z = 0.2; f.rotation.z = i * Math.PI / 2; f.translateY(0.09); g.add(f); }
  const fl = glow(0xffa040, 1.1); fl.position.z = 0.32; g.add(fl);
  return g;
}
// Ice trap: a pale six-sided ice crystal.
export function makeTrapModel() {
  const g = new THREE.Group(), ice = std(0xbff4ff, { roughness: 0.05, metalness: 0.2, emissive: 0x2a9fd0, emissiveIntensity: 0.7, transparent: true, opacity: 0.85 });
  const c = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), ice); c.scale.y = 1.6; g.add(c);
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 6), ice); const a = i * Math.PI / 3; s.position.set(Math.cos(a) * 0.3, -0.2, Math.sin(a) * 0.3); s.rotation.z = Math.cos(a) * 0.9; s.rotation.x = -Math.sin(a) * 0.9; g.add(s); }
  return g;
}
// Snow Mind: a glowing purple snow globe with a tiny snowman inside.
export function makeMindModel() {
  const g = new THREE.Group();
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16), std(0xd9b8ff, { roughness: 0.05, metalness: 0.1, emissive: 0x7b2fd0, emissiveIntensity: 0.8, transparent: true, opacity: 0.55 })); g.add(globe);
  const snow = std(0xffffff, { roughness: 0.8 });
  for (const [r, y] of [[0.11, -0.12], [0.08, 0.02], [0.06, 0.12]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), snow); b.position.y = y; g.add(b); }
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.14, 18), std(0x4a2a6b, { roughness: 0.5 })); base.position.y = -0.36; g.add(base);
  g.add(glow(0xc77dff, 1.6));
  return g;
}
export function makePickup(kind, rifleModel) {
  const g = new THREE.Group();
  let model;
  if (kind === 'snipe') { model = rifleModel.clone(); model.visible = true; model.scale.setScalar(2.6); }
  else if (kind === 'blaster') { model = makeBlasterModel(); model.scale.setScalar(2.4); }
  else if (kind === 'bombs') { model = makeBombModel(); model.scale.setScalar(2.6); }
  else if (kind === 'rocket') { model = makeLauncherModel(); model.scale.setScalar(1.6); model.rotation.y = Math.PI / 2; }
  else if (kind === 'traps') { model = makeTrapModel(); model.scale.setScalar(1.4); }
  else if (kind === 'mind') { model = makeMindModel(); model.scale.setScalar(1.2); }
  else { model = makeCocoaModel(); model.scale.setScalar(1.3); }
  g.add(model);
  const col = BEAM[kind];
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 30, 16, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: kind === 'cocoa' ? 0.07 : 0.12, side: THREE.DoubleSide, depthWrite: false }));
  beam.position.y = 14; g.add(beam);
  g.add(glow(col, 2.4));
  g.userData.kind = kind;
  return g;
}

// ---------------- Frosty Patrol ----------------
export function makePatrol() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const snow = std(0xf3f8ff, { roughness: 0.75 }), coal = std(0x111318, { roughness: 0.5 }), hat = std(0x141416, { roughness: 0.4 });
  for (const [r, h] of [[0.68, 0.62], [0.5, 1.45], [0.36, 2.07]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 16), snow); b.position.y = h; b.castShadow = true; body.add(b); }
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff2a1a });
  for (const sx of [-0.12, 0.12]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), eyeMat); e.position.set(sx, 2.16, -0.31); body.add(e);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.03), coal); brow.position.set(sx, 2.26, -0.31); brow.rotation.z = sx > 0 ? 0.45 : -0.45; body.add(brow);
    const gl = glow(0xff3a1a, 0.35); gl.position.set(sx, 2.16, -0.36); body.add(gl);
  }
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 5), coal); const a = (i - 2) * 0.22; m.position.set(Math.sin(a) * 0.2, 1.93 + Math.abs(a) * 0.25, -0.31 + Math.abs(a) * 0.05); body.add(m); }
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.34, 8), std(0xff7a1a)); nose.rotation.x = -Math.PI / 2; nose.position.set(0, 2.07, -0.5); body.add(nose);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 20), hat); brim.position.y = 2.36; body.add(brim);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.29, 0.5, 20), hat); top.position.y = 2.62; body.add(top);
  const bandM = new THREE.Mesh(new THREE.CylinderGeometry(0.295, 0.295, 0.08, 20), std(0xb01818)); bandM.position.y = 2.42; body.add(bandM);
  const stick = std(0x4a2f1c, { roughness: 1 });
  const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 1.0, 6), stick); armL.position.set(-0.75, 1.6, 0); armL.rotation.z = 1.1; body.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.45, 1.6, 0); body.add(armR);
  const ra = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 1.0, 6), stick); ra.position.y = 0.45; armR.add(ra);
  const held = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), snow); held.position.y = 0.95; armR.add(held);
  armR.rotation.z = -0.9;
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), coal); b.position.set(0, 1.3 + i * 0.2, -0.49 + Math.abs(i - 1) * 0.02); body.add(b); }
  const tagC = document.createElement('canvas'); tagC.width = 256; tagC.height = 48; const tg = tagC.getContext('2d');
  tg.fillStyle = 'rgba(120,10,10,.85)'; tg.beginPath(); tg.roundRect(0, 0, 256, 48, 14); tg.fill(); tg.fillStyle = '#fff'; tg.font = '800 26px system-ui'; tg.textAlign = 'center'; tg.textBaseline = 'middle'; tg.fillText('☃ FROSTY PATROL', 128, 25);
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(tagC), depthTest: false, transparent: true })); tag.scale.set(1.6, 0.3, 1); tag.position.y = 3.15; g.add(tag);
  g.userData = { body, armR, held };
  return compactRig(g, { key: 'patrol' });
}

// ---------------- mounted snow machine gun ----------------
export function makeTurret() {
  const g = new THREE.Group();
  const metal = std(0x5d6b7a, { roughness: 0.35, metalness: 0.6 }), dark = std(0x23292f, { roughness: 0.5, metalness: 0.4 }), snow = std(0xf4f8fc, { roughness: 0.8 }), blue = std(0x2f8cff, { roughness: 0.4 });
  // Snow-block base + tripod.
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 0.5, 14), snow); base.position.y = 0.25; base.castShadow = true; g.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.7, 10), dark); post.position.y = 0.85; g.add(post);
  const yaw = new THREE.Group(); yaw.position.y = 1.22; g.add(yaw);
  const pitch = new THREE.Group(); yaw.add(pitch);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.62), metal); body.castShadow = true; pitch.add(body);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.16, 18), snow); drum.rotation.z = Math.PI / 2; drum.position.set(0.24, -0.1, -0.05); pitch.add(drum);
  const drumCap = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.03, 18), blue); drumCap.rotation.z = Math.PI / 2; drumCap.position.set(0.33, -0.1, -0.05); pitch.add(drumCap);
  const barrels = new THREE.Group(); barrels.position.z = -0.3; pitch.add(barrels);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; const b = cyl(0.028, 0.028, 0.75, dark, 8); b.position.set(Math.cos(a) * 0.06, Math.sin(a) * 0.06, 0); barrels.add(b); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 8, 16), metal); ring.position.z = -0.6; barrels.add(ring);
  for (const sx of [-1, 1]) { const h = cyl(0.02, 0.02, 0.22, dark, 6); h.position.set(sx * 0.12, -0.02, 0.5); h.rotation.y = Math.PI; pitch.add(h); }
  const shield = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.05), std(0xbfe6ff, { roughness: 0.1, transparent: true, opacity: 0.55 })); shield.position.set(0, 0.12, -0.12); pitch.add(shield);
  g.userData = { yaw, pitch, barrels };
  return compactRig(g, { key: 'turret' });
}

// ---------------- snow tank ----------------
export function makeTank() {
  const g = new THREE.Group();
  const hullMat = std(0xe9f1f8, { roughness: 0.55 }), blue = std(0x2a6fb8, { roughness: 0.45, metalness: 0.2 }), dark = std(0x1f252c, { roughness: 0.8 }), ice = std(0xbff4ff, { emissive: 0x39c6ff, emissiveIntensity: 0.9, roughness: 0.1 });
  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.75, 3.2), hullMat); hull.position.y = 0.75; hull.castShadow = hull.receiveShadow = true; g.add(hull);
  const front = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.5, 0.6), hullMat); front.position.set(0, 0.6, -1.75); front.rotation.x = 0.6; g.add(front);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.14, 3.22), blue); stripe.position.y = 0.95; g.add(stripe);
  for (const sx of [-1.25, 1.25]) {
    const tread = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.62, 3.5), dark); tread.position.set(sx, 0.36, 0); tread.castShadow = true; g.add(tread);
    for (let i = 0; i < 5; i++) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.52, 14), std(0x48515c, { metalness: 0.4 })); w.rotation.z = Math.PI / 2; w.position.set(sx, 0.32, -1.3 + i * 0.65); g.add(w); }
    const snowT = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.06, 3.5), std(0xffffff, { roughness: 1 })); snowT.position.set(sx, 0.68, 0); g.add(snowT);
  }
  const tur = new THREE.Group(); tur.position.y = 1.12; g.add(tur);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.85, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2), hullMat); dome.scale.set(1, 0.75, 1.1); dome.castShadow = true; tur.add(dome);
  const hatch = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 16), blue); hatch.position.set(0.15, 0.64, 0.2); tur.add(hatch);
  const pitch = new THREE.Group(); pitch.position.set(0, 0.32, -0.6); tur.add(pitch);
  const barrel = cyl(0.12, 0.15, 1.9, blue, 14); pitch.add(barrel);
  const muzzle = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.05, 8, 18), ice); muzzle.position.z = -1.9; pitch.add(muzzle);
  // Snowflake emblem on the sides.
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.strokeStyle = '#2a6fb8'; x.lineWidth = 10; x.lineCap = 'round'; x.translate(64, 64);
  for (let i = 0; i < 6; i++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 50); x.moveTo(0, 32); x.lineTo(14, 44); x.moveTo(0, 32); x.lineTo(-14, 44); x.stroke(); }
  const em = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true });
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), em); p.position.set(sx * 1.161, 0.78, 0.3); p.rotation.y = sx * Math.PI / 2; g.add(p); }
  const tagC = document.createElement('canvas'); tagC.width = 256; tagC.height = 48; const tg = tagC.getContext('2d');
  tg.fillStyle = 'rgba(20,60,110,.85)'; tg.beginPath(); tg.roundRect(0, 0, 256, 48, 14); tg.fill(); tg.fillStyle = '#fff'; tg.font = '800 26px system-ui'; tg.textAlign = 'center'; tg.textBaseline = 'middle'; tg.fillText('❄ SNOW TANK', 128, 25);
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(tagC), depthTest: false, transparent: true })); tag.scale.set(1.8, 0.34, 1); tag.position.y = 2.9; g.add(tag);
  g.userData = { tur, pitch, tag };
  return compactRig(g);
}

// ---------------- snow helicopter ----------------
export function makeHeli() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const F = { flatShading: true };
  const white = std(0xeef4fa, { roughness: 0.5, ...F }), blue = std(0x2a6fb8, { roughness: 0.45, metalness: 0.2, ...F }), dark = std(0x20262d, { roughness: 0.6, metalness: 0.4, ...F });
  const glass = std(0x9fd8ff, { roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.6, emissive: 0x1b4f7a, emissiveIntensity: 0.4 });
  const hull = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 7), white); hull.scale.set(1, 0.85, 1.55); hull.position.y = 1.25; hull.castShadow = true; body.add(hull);
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.16, 0.22, 10), blue); stripe.scale.set(1, 1, 1.55); stripe.position.y = 1.15; body.add(stripe);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.85, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), glass); canopy.scale.set(1, 0.8, 1.1); canopy.position.set(0, 1.45, -0.75); canopy.rotation.x = -0.5; body.add(canopy);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.32, 3.2, 8), white); boom.rotation.x = Math.PI / 2; boom.position.set(0, 1.45, 2.8); boom.castShadow = true; body.add(boom);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.6), blue); fin.position.set(0, 1.85, 4.3); body.add(fin);
  const tail = new THREE.Group(); tail.position.set(0.14, 1.9, 4.35); body.add(tail);
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.9, 0.1), dark); b.rotation.x = i * Math.PI / 2; tail.add(b); }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.45, 8), dark); mast.position.y = 2.3; body.add(mast);
  const rotor = new THREE.Group(); rotor.position.y = 2.55; body.add(rotor);
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 4.6), dark); b.position.z = 2.3; const arm = new THREE.Group(); arm.rotation.y = (i * Math.PI * 2) / 3; arm.add(b); rotor.add(arm); }
  const blur = new THREE.Mesh(new THREE.CircleGeometry(4.6, 24), new THREE.MeshBasicMaterial({ color: 0x9aa8b8, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); blur.rotation.x = -Math.PI / 2; rotor.add(blur);
  for (const sx of [-0.85, 0.85]) {
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.9, 6), dark); skid.rotation.x = Math.PI / 2; skid.position.set(sx, 0.08, 0); body.add(skid);
    for (const sz of [-0.7, 0.7]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.55, 6), dark); leg.position.set(sx * 0.85, 0.35, sz); leg.rotation.z = sx * 0.3; body.add(leg); }
  }
  // Nose snow gun.
  const gun = new THREE.Group(); gun.position.set(0, 0.62, -1.55); body.add(gun);
  const gunBody = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.4), dark); gun.add(gunBody);
  const barrels = new THREE.Group(); barrels.position.z = -0.2; gun.add(barrels);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; const b = cyl(0.025, 0.025, 0.65, dark, 6); b.position.set(Math.cos(a) * 0.055, Math.sin(a) * 0.055, 0); barrels.add(b); }
  const tagC = document.createElement('canvas'); tagC.width = 256; tagC.height = 48; const tg = tagC.getContext('2d');
  tg.fillStyle = 'rgba(20,60,110,.85)'; tg.beginPath(); tg.roundRect(0, 0, 256, 48, 14); tg.fill(); tg.fillStyle = '#fff'; tg.font = '800 24px system-ui'; tg.textAlign = 'center'; tg.textBaseline = 'middle'; tg.fillText('🚁 SNOW CHOPPER', 128, 25);
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(tagC), depthTest: false, transparent: true })); tag.scale.set(2.0, 0.38, 1); tag.position.y = 3.4; g.add(tag);
  g.userData = { body, rotor, blur, tail, gun, barrels, tag };
  return compactRig(g);
}

// Low-poly chunks of snow (for snowmen blowing apart and hit splashes).
const chunkGeo = new THREE.IcosahedronGeometry(1, 0);
const chunkMat = new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.8, flatShading: true });
export function snowChunk(size) { const m = new THREE.Mesh(chunkGeo, chunkMat); m.scale.setScalar(size); m.castShadow = true; return m; }

// ---------- streak rewards + King of the Hill ----------
const flat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.6, ...o });

// Low-poly snow jet that flies over for the Blizzard Strike. Nose points -z.
export function makeJet() {
  const g = new THREE.Group(), white = flat(0xeef6ff), blue = flat(0x2f6fd6), dark = flat(0x1b2533);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.8, 7, 6), white); body.rotation.x = Math.PI / 2; g.add(body);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.8, 6), white); nose.rotation.x = -Math.PI / 2; nose.position.z = -4.4; g.add(nose);
  const can = new THREE.Mesh(new THREE.SphereGeometry(0.5, 6, 4, 0, Math.PI * 2, 0, Math.PI / 2), flat(0x8fd8ff, { metalness: 0.3 })); can.scale.set(0.8, 0.8, 1.8); can.position.set(0, 0.45, -2.2); g.add(can);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(9, 0.18, 2.4), blue); wing.position.z = 0.4; g.add(wing);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 1.2), blue); tail.position.z = 3.2; g.add(tail);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.8, 1.4), blue); fin.position.set(0, 0.95, 3.1); g.add(fin);
  for (const x of [-2.4, 2.4]) { const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.6, 6), dark); pod.rotation.x = Math.PI / 2; pod.position.set(x, -0.35, 0.2); g.add(pod); }
  const flame = glow(0x9fe8ff, 3); flame.position.z = 4; g.add(flame);
  return g;
}

// Little quad-rotor spy drone for the Snow Drone reward.
export function makeDrone() {
  const g = new THREE.Group(), body = flat(0x2a3442), arm = flat(0x55606e), red = flat(0xff3b30, { emissive: 0xff3b30, emissiveIntensity: 1.5 });
  g.add(new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.35, 1.1), body));
  const rotors = [];
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const a = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 1.5), arm); a.position.set(x * 0.5, 0.1, z * 0.5); a.rotation.y = Math.atan2(x, z); g.add(a);
    const r = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.03, 0.12), arm); r.position.set(x * 0.9, 0.25, z * 0.9); g.add(r); rotors.push(r);
  }
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 4), red); eye.position.set(0, -0.22, -0.4); g.add(eye);
  const l = glow(0xff3b30, 1.6); l.position.copy(eye.position); g.add(l);
  g.userData.rotors = rotors;
  return g;
}

// King of the Hill zone: ground ring, see-through wall, beacon beam.
export function makeHill(r) {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 2.6, 40, 1, true), wallMat); wall.position.y = 1.3; g.add(wall);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.35, r, 48), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; g.add(ring);
  const fill = new THREE.Mesh(new THREE.CircleGeometry(r - 0.35, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, depthWrite: false })); fill.rotation.x = -Math.PI / 2; fill.position.y = 0.04; g.add(fill);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 60, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 30; g.add(beam);
  // A big steaming mug in the middle, so it reads as the "Hot Cocoa Hill".
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.48, 1.0, 10), flat(0xd8463a)); mug.position.y = 0.5; g.add(mug);
  const cocoa = new THREE.Mesh(new THREE.CircleGeometry(0.5, 10), flat(0x5a321c)); cocoa.rotation.x = -Math.PI / 2; cocoa.position.y = 0.96; g.add(cocoa);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 6, 10, Math.PI), flat(0xd8463a)); handle.rotation.z = -Math.PI / 2; handle.position.set(0.55, 0.5, 0); g.add(handle);
  g.userData = { mats: [wallMat, ringMat, fill.material, beam.material], wall };
  return g;
}

// ---------------- snow monsters ----------------
// Shapes and materials are shared by every monster, so a full wave stays light on an iPad.
let MM = null;
function monKit() {
  if (MM) return MM;
  const sph = new THREE.SphereGeometry(1, 14, 10), blob = new THREE.IcosahedronGeometry(1, 1), cone = new THREE.ConeGeometry(1, 1, 7), box = new THREE.BoxGeometry(1, 1, 1), cy = new THREE.CylinderGeometry(1, 1, 1, 8);
  return (MM = { sph, blob, cone, box, cy,
    snow: std(0xeaf4ff, { roughness: 0.8, emissive: 0x223a55, emissiveIntensity: 0.15 }), imp: std(0xbfe4ff, { roughness: 0.6, emissive: 0x1f5f9a, emissiveIntensity: 0.25 }), ice: std(0x8fd4ff, { roughness: 0.2, metalness: 0.1, emissive: 0x1d6fb0, emissiveIntensity: 0.35, flatShading: true }),
    dark: std(0x15181f, { roughness: 0.5 }), carrot: std(0xff7a1a), scarf: std(0x8e3bd1, { roughness: 0.85 }), stick: std(0x4a2f1c, { roughness: 1 }), fur: std(0xf4f8ff, { roughness: 1, flatShading: true }), furDark: std(0xc7d9ee, { roughness: 1, flatShading: true }), skin: std(0x5f93d6, { roughness: 0.7, flatShading: true }), horn: std(0x6b5a48, { roughness: 0.7, flatShading: true }), white: std(0xffffff, { roughness: 0.4 }),
    eye: new THREE.MeshBasicMaterial({ color: 0xff3a1a }), eyeY: new THREE.MeshBasicMaterial({ color: 0xffd23f }) });
}
export function makeMonster(type) {
  const K = monKit(), g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const add = (geo, mat, x, y, z, sx, sy = sx, sz = sx, p = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); p.add(m); return m; };
  const arm = (side, x, y) => { const a = new THREE.Group(); a.position.set(x * side, y, 0); body.add(a); return a; };
  let armL, armR, held;
  if (type === 'yeti') {
    // Big, shaggy and a little bit silly.
    add(K.blob, K.fur, 0, 1.75, 0, 1.25, 1.35, 1.05).castShadow = true; add(K.blob, K.fur, 0, 2.75, 0, 1.35, 0.95, 1.0).castShadow = true; add(K.sph, K.furDark, 0, 1.7, -0.62, 0.8, 0.95, 0.5);
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const f = add(K.cone, K.furDark, Math.sin(a) * 1.05, 1.05, Math.cos(a) * 0.9, 0.3, 0.75, 0.3); f.rotation.x = Math.PI; }
    for (const s of [-1, 1]) { add(K.blob, K.fur, 0.55 * s, 0.6, 0, 0.45, 0.65, 0.45); add(K.blob, K.skin, 0.58 * s, 0.16, -0.22, 0.4, 0.18, 0.58); }
    const head = new THREE.Group(); head.position.set(0, 3.65, -0.25); body.add(head);
    add(K.blob, K.fur, 0, 0.1, 0.1, 0.82, 0.8, 0.75, head).castShadow = true; add(K.sph, K.skin, 0, 0.02, -0.38, 0.55, 0.5, 0.36, head);
    for (const s of [-1, 1]) {
      add(K.sph, K.white, 0.21 * s, 0.17, -0.66, 0.15, 0.15, 0.08, head); add(K.sph, K.dark, 0.19 * s, 0.15, -0.73, 0.065, 0.065, 0.04, head);
      const br = add(K.box, K.furDark, 0.22 * s, 0.37, -0.68, 0.36, 0.1, 0.12, head); br.rotation.z = 0.35 * s;
      const h1 = add(K.cone, K.horn, 0.62 * s, 0.62, 0, 0.17, 0.75, 0.17, head); h1.rotation.z = -0.75 * s;
      const fang = add(K.cone, K.white, 0.17 * s, -0.22, -0.7, 0.06, 0.2, 0.06, head); fang.rotation.x = Math.PI;
    }
    add(K.sph, K.dark, 0, 0.02, -0.75, 0.1, 0.07, 0.06, head); add(K.sph, K.dark, 0, -0.2, -0.64, 0.27, 0.1, 0.1, head);
    for (const s of [-1, 1]) {
      const a = arm(s, 1.25, 3.0); add(K.blob, K.fur, 0.12 * s, -0.55, 0, 0.42, 0.75, 0.42, a).castShadow = true; add(K.blob, K.fur, 0.18 * s, -1.4, -0.1, 0.4, 0.6, 0.4, a); add(K.blob, K.skin, 0.18 * s, -1.95, -0.15, 0.34, 0.3, 0.34, a);
      if (s < 0) armL = a; else { armR = a; held = add(K.sph, K.white, 0.18, -2.3, -0.2, 0.42, 0.42, 0.42, a); }
    }
    g.userData.head = head;
  } else {
    const S = { imp: 0.52, bandit: 0.9, brute: 1.3 }[type], snow = type === 'imp' ? K.imp : type === 'brute' ? K.ice : K.snow; body.scale.setScalar(S); g.userData.base = S;
    add(type === 'brute' ? K.blob : K.sph, snow, 0, 0.6, 0, 0.7, 0.64, 0.68).castShadow = true; add(type === 'brute' ? K.blob : K.sph, snow, 0, 1.4, 0, 0.55, 0.5, 0.5).castShadow = true; add(K.sph, snow, 0, 2.05, 0, 0.4).castShadow = true;
    for (const s of [-1, 1]) { add(K.sph, type === 'imp' ? K.eyeY : K.eye, 0.14 * s, 2.13, -0.34, 0.085, 0.085, 0.05); const b = add(K.box, K.dark, 0.15 * s, 2.27, -0.36, 0.2, 0.05, 0.05); b.rotation.z = 0.5 * s; }
    const nose = add(K.cone, K.carrot, 0, 2.02, -0.52, 0.07, 0.34, 0.07); nose.rotation.x = -Math.PI / 2;
    if (type === 'imp') for (const s of [-1, 1]) { const h = add(K.cone, K.ice, 0.2 * s, 2.5, 0, 0.1, 0.35, 0.1); h.rotation.z = -0.35 * s; }
    if (type === 'bandit') { add(K.cy, K.dark, 0, 2.4, 0, 0.46, 0.05, 0.46); add(K.cy, K.dark, 0, 2.58, 0, 0.3, 0.34, 0.3); add(K.cy, K.scarf, 0, 1.76, 0, 0.42, 0.16, 0.42); add(K.box, K.scarf, 0.2, 1.5, -0.44, 0.16, 0.42, 0.06); }
    if (type === 'brute') { for (const s of [-1, 1]) { const h = add(K.cone, K.white, 0.36 * s, 2.45, 0, 0.12, 0.6, 0.12); h.rotation.z = -0.6 * s; } for (let i = 0; i < 4; i++) { const c = add(K.cone, K.white, (i - 1.5) * 0.24, 1.85, 0.35, 0.09, 0.4, 0.09); c.rotation.x = 0.6; } }
    armL = arm(-1, 0.5, 1.5); armR = arm(1, 0.5, 1.5);
    for (const [a, s] of [[armL, -1], [armR, 1]]) {
      if (type === 'brute') { add(K.blob, snow, 0.3 * s, -0.25, -0.1, 0.24, 0.45, 0.24, a); add(K.blob, snow, 0.38 * s, -0.7, -0.2, 0.3, 0.3, 0.3, a); }
      else { const t = add(K.cy, K.stick, 0.35 * s, 0.12, 0, 0.035, 0.8, 0.035, a); t.rotation.z = -1.15 * s; }
    }
    if (type === 'bandit') held = add(K.sph, K.white, 0.75, 0.32, 0, 0.16, 0.16, 0.16, armR);
  }
  Object.assign(g.userData, { body, armL, armR, held });
  return compactRig(g, { key: 'mon-' + type });
}
