// Visual detail for the school grounds: procedural textures, a detailed school facade, the bus, parked cars,
// the portable, lamps, icicles and snow drifts. Pure decoration: collision lives in world.js and is unchanged
// (except the parked cars, which world.js adds as boxes). Small parts are merged per material to keep draw calls low.
import * as THREE from '../vendor/three.module.js';

const rnd = (() => { let s = 12345; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...o });

// ---------- merge many small parts into one mesh per material ----------
class Batch {
  constructor() { this.parts = new Map(); this.frame = null; }
  add(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));
    if (this.frame) m.premultiply(this.frame);
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(m);
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(g);
  }
  box(mat, x, y, z, w, h, d, ry = 0) { this.add(BOX, mat, x, y, z, 0, ry, 0, w, h, d); }
  flush(scene, shadow = true) {
    for (const [mat, list] of this.parts) {
      let n = 0; for (const g of list) n += g.attributes.position.count;
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2); let o = 0;
      for (const g of list) {
        const c = g.attributes.position.count;
        pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
        if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
        o += c; g.dispose();
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = shadow && !mat.transparent; mesh.receiveShadow = true; scene.add(mesh);
    }
    this.parts.clear();
  }
}
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 14);
const CYL8 = new THREE.CylinderGeometry(1, 1, 1, 8);
const SPH = new THREE.SphereGeometry(1, 12, 8);
const HALF = new THREE.SphereGeometry(1, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2);
const CONE = new THREE.ConeGeometry(1, 1, 6);

// ---------- procedural textures ----------
function canvasTex(w, h, draw, repeat = 1, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// Running-bond brick: one tile = 3 m (matches the world UV scale used for 'brick' boxes).
export function brickTextures() {
  const W = 1024, cols = 14, rows = 44, bw = W / cols, bh = W / rows, m = 3;
  const bricks = []; for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) bricks.push([c * bw + (r % 2) * bw / 2, r * bh, 0.75 + rnd() * 0.35, rnd()]);
  const map = canvasTex(W, W, (g) => {
    g.fillStyle = '#bdb6ad'; g.fillRect(0, 0, W, W);
    for (const [x, y, k, v] of bricks) {
      const base = v < 0.08 ? [92, 40, 30] : v < 0.2 ? [150, 72, 50] : [168, 74, 52];
      g.fillStyle = `rgb(${base[0] * k | 0},${base[1] * k | 0},${base[2] * k | 0})`; g.fillRect(x + m / 2, y + m / 2, bw - m, bh - m);
      g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + m / 2, y + m / 2, bw - m, 2);
      for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * 0.12})`; g.fillRect(x + rnd() * bw, y + rnd() * bh, 2 + rnd() * 4, 1 + rnd() * 2); }
    }
    // Grime and a bit of frost near the bottom of each tile.
    const gr = g.createLinearGradient(0, 0, 0, W); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(40,30,25,.12)'); g.fillStyle = gr; g.fillRect(0, 0, W, W);
  });
  const bump = canvasTex(W, W, (g) => {
    g.fillStyle = '#202020'; g.fillRect(0, 0, W, W);
    for (const [x, y] of bricks) { const v = 190 + rnd() * 40 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x + m / 2, y + m / 2, bw - m, bh - m); }
  }, 1, false);
  return { map, bump };
}
function concreteTex() {
  return canvasTex(256, 256, (g) => {
    g.fillStyle = '#c9c4ba'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1600; i++) { const v = 170 + rnd() * 60 | 0; g.fillStyle = `rgba(${v},${v - 4},${v - 10},.5)`; g.fillRect(rnd() * 256, rnd() * 256, 2, 2); }
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 1); g.lineTo(256, 1); g.moveTo(1, 0); g.lineTo(1, 256); g.stroke();
  });
}
// Window glass: sky reflection + a glimpse of blinds/ceiling lights; lit version glows warm.
function glassTex(lit) {
  return canvasTex(128, 128, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 128);
    if (lit) { gr.addColorStop(0, '#ffe7b0'); gr.addColorStop(1, '#d99a4e'); } else { gr.addColorStop(0, '#a9cdeb'); gr.addColorStop(0.5, '#4f7aa3'); gr.addColorStop(1, '#22384f'); }
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const blinds = rnd() * 50 + 10; g.fillStyle = lit ? 'rgba(255,250,235,.8)' : 'rgba(225,230,235,.55)';
    for (let y = 0; y < blinds; y += 5) g.fillRect(0, y, 128, 3);
    if (!lit) { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(20, 128); g.lineTo(60, 128); g.lineTo(110, 0); g.lineTo(70, 0); g.fill(); }
    else { g.fillStyle = 'rgba(120,80,40,.5)'; g.fillRect(14, 96, 40, 32); g.fillRect(74, 90, 30, 38); }
  });
}
function sidingTex() {
  return canvasTex(256, 256, (g) => {
    g.fillStyle = '#d8cfbd'; g.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 16) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, 0, 2, 256); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + 2, 0, 2, 256); }
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,80,60,${rnd() * 0.08})`; g.fillRect(rnd() * 256, rnd() * 256, 3, 6); }
  });
}
function signTex(w, h, draw) { const t = canvasTex(w, h, draw); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; }

// ---------- shared materials ----------
export function decorMaterials(quality) {
  const glass = std(0xffffff, { map: glassTex(false), roughness: 0.08, metalness: 0.6, envMapIntensity: 1.4 });
  const lit = std(0xffffff, { map: glassTex(true), emissive: 0xffc977, emissiveIntensity: 0.55, emissiveMap: glassTex(true), roughness: 0.2 });
  const conc = concreteTex(); conc.repeat.set(2, 2);
  return {
    q: quality, glass, lit,
    stone: std(0xffffff, { map: conc, roughness: 0.85 }),
    trim: std(0xe9edf1, { roughness: 0.5, metalness: 0.2 }),
    frame: std(0x3a4450, { roughness: 0.45, metalness: 0.5 }),
    snow: std(0xffffff, { roughness: 0.95 }),
    ice: std(0xd8f3ff, { roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.8, emissive: 0x6fb8de, emissiveIntensity: 0.25 }),
    dark: std(0x1c2026, { roughness: 0.85 }),
    rubber: std(0x16181b, { roughness: 0.95 }),
    chrome: std(0xdfe5ea, { roughness: 0.2, metalness: 0.9 }),
    hvac: std(0xaab3bc, { roughness: 0.55, metalness: 0.5 }),
    door: std(0x6b2f2a, { roughness: 0.6 }),
    red: std(0xd9261c, { roughness: 0.45 }),
    amber: std(0xffb020, { emissive: 0xff8a00, emissiveIntensity: 0.8, roughness: 0.3 }),
    redLight: std(0xff3030, { emissive: 0xff1010, emissiveIntensity: 0.9, roughness: 0.3 }),
    headlight: std(0xfffbe8, { emissive: 0xfff2c4, emissiveIntensity: 1.2, roughness: 0.2 }),
    lamp: new THREE.MeshBasicMaterial({ color: 0xfff1c8 }),
    siding: std(0xffffff, { map: sidingTex(), roughness: 0.8 }),
    yellow: std(0xf6b70c, { roughness: 0.4, metalness: 0.15 }),
    asphalt: std(0x3a3f46, { roughness: 0.95 }),
    paint: new THREE.MeshBasicMaterial({ color: 0xe9eef2 }),
  };
}

// ---------- the school ----------
// A front wall from x0 to x1, its face at z = f, facing +z, height H, with window bays.
function facade(B, D, { x0, x1, f, H, floors = [2.4, 6.2], bay = 4.2, skip = () => false, pilasterEvery = 2, icicles = true }) {
  const L = x1 - x0, cx = (x0 + x1) / 2;
  B.box(D.stone, cx, 0.45, f + 0.1, L, 0.9, 0.22);                   // plinth
  B.box(D.stone, cx, 4.45, f + 0.08, L, 0.28, 0.16);                 // belt course between floors
  B.box(D.stone, cx, H - 0.35, f + 0.14, L + 0.2, 0.5, 0.3);         // parapet coping
  B.box(D.snow, cx, H - 0.06, f + 0.2, L + 0.2, 0.1, 0.32);
  // Snow drift along the base.
  for (let x = x0 + 1.5; x < x1 - 1; x += 3 + rnd() * 2) B.add(HALF, D.snow, x, 0, f + 0.2, 0, 0, 0, 1.4 + rnd(), 0.35 + rnd() * 0.2, 0.55);
  let i = 0;
  for (let x = x0 + bay / 2; x < x1 - 0.5; x += bay, i++) {
    // Pilasters between some bays.
    if (i % pilasterEvery === 0 && x - bay / 2 > x0 + 0.2) B.box(D.brickDark, x - bay / 2, (H - 0.6) / 2 + 0.45, f + 0.12, 0.7, H - 0.9, 0.24);
    for (const y of floors) {
      if (skip(x, y)) continue;
      window_(B, D, x, y, f, 2.4, 1.6);
    }
  }
  if (icicles && D.q === 'high') for (let x = x0 + 0.3; x < x1; x += 0.35 + rnd() * 0.5) { const l = 0.15 + rnd() * 0.55; B.add(CONE, D.ice, x, H - 0.6 - l / 2, f + 0.26, Math.PI, 0, 0, 0.05 + rnd() * 0.03, l, 0.05); }
}
// One framed window with mullions, a stone sill (with snow) and lintel. Faces +z at z = f.
function window_(B, D, x, y, f, w, h, lit = rnd() < 0.3) {
  B.box(lit ? D.lit : D.glass, x, y, f + 0.02, w, h, 0.04);
  B.box(D.frame, x, y + h / 2, f + 0.07, w + 0.16, 0.1, 0.12); B.box(D.frame, x, y - h / 2, f + 0.07, w + 0.16, 0.1, 0.12);
  B.box(D.frame, x - w / 2, y, f + 0.07, 0.1, h, 0.12); B.box(D.frame, x + w / 2, y, f + 0.07, 0.1, h, 0.12);
  B.box(D.frame, x, y, f + 0.06, 0.06, h, 0.08); B.box(D.frame, x, y + h * 0.18, f + 0.06, w, 0.05, 0.08);
  B.box(D.stone, x, y - h / 2 - 0.1, f + 0.16, w + 0.4, 0.12, 0.32); B.box(D.snow, x, y - h / 2 - 0.02, f + 0.18, w + 0.3, 0.06, 0.3);
  B.box(D.stone, x, y + h / 2 + 0.16, f + 0.06, w + 0.3, 0.26, 0.12);
}
// Window on a wall facing +x or -x (sx = ±1) at x = f.
function sideWindow(B, D, z, y, f, sx, w, h) {
  const old = B.frame; B.frame = new THREE.Matrix4().makeTranslation(f, 0, z).multiply(new THREE.Matrix4().makeRotationY(sx > 0 ? Math.PI / 2 : -Math.PI / 2));
  if (old) B.frame.premultiply(old);
  window_(B, D, 0, y, 0, w, h); B.frame = old;
}
function roofUnit(B, D, x, y, z, s = 1) {
  B.box(D.hvac, x, y + 0.55 * s, z, 2.2 * s, 1.1 * s, 1.5 * s);
  B.box(D.snow, x, y + 1.14 * s, z, 2.25 * s, 0.1, 1.55 * s);
  B.add(CYL, D.dark, x + 0.5 * s, y + 1.12 * s, z, 0, 0, 0, 0.5 * s, 0.06, 0.5 * s);
  for (let i = 0; i < 5; i++) B.box(D.frame, x - 1.1 * s - 0.01, y + 0.2 * s + i * 0.17 * s, z, 0.02, 0.06, 1.3 * s);
}
function vent(B, D, x, y, z) {
  B.add(CYL8, D.hvac, x, y + 0.45, z, 0, 0, 0, 0.18, 0.9, 0.18);
  B.add(CONE, D.hvac, x, y + 1.0, z, 0, 0, 0, 0.32, 0.25, 0.32); B.add(CONE, D.snow, x, y + 1.1, z, 0, 0, 0, 0.3, 0.12, 0.3);
}
function lettering(text, opts = {}) {
  const { w = 1024, h = 160, bg = '#163a63', fg = '#fff', font = '800 86px system-ui, sans-serif', sub, border } = opts;
  return signTex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (border) { g.strokeStyle = border; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20); }
    g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, sub ? h * 0.42 : h / 2 + 4);
    if (sub) { g.font = `700 ${h * 0.16 | 0}px system-ui`; g.globalAlpha = 0.85; g.fillText(sub, w / 2, h * 0.78); }
  });
}
function plane(scene, tex, w, h, x, y, z, ry = 0, emissive = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, emissive: emissive ? 0xffffff : 0, emissiveMap: emissive ? tex : null, emissiveIntensity: emissive }));
  m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); return m;
}

export function buildSchool(scene, D, brickMat) {
  const B = new Batch();
  D.brickDark = brickMat.clone(); D.brickDark.color = new THREE.Color(0xd9c4bc);
  // East wing front (x 12..40, face z -28) and the strip of the west wing between the gym and the middle wing.
  facade(B, D, { x0: 12, x1: 40, f: -28, H: 9 });
  facade(B, D, { x0: -21, x1: -12, f: -28, H: 9, bay: 4.5 });
  // West wing above the gym: just the parapet + icicles.
  B.box(D.stone, -30.5, 8.65, -27.86, 19.2, 0.5, 0.3); B.box(D.snow, -30.5, 8.94, -27.8, 19.2, 0.1, 0.32);
  // East wing end wall (faces +x at x = 40).
  for (const z of [-32.5, -29.5]) for (const y of [2.4, 6.2]) sideWindow(B, D, z, y, 40, 1, 2, 1.5);
  // Middle (walk-in) wing: frames around the four upstairs openings, framed ground-floor panes, trim bands.
  const F = -22.0;
  B.box(D.stone, 0, 0.45, F + 0.1, 24, 0.9, 0.2); B.box(D.stone, 0, 4.45, F + 0.1, 24, 0.28, 0.16);
  B.box(D.stone, 0, 8.65, F + 0.14, 24.2, 0.5, 0.3); B.box(D.snow, 0, 8.94, F + 0.2, 24.2, 0.1, 0.32);
  for (const [a, b] of [[-9, -7], [-4, -2], [2, 4], [7, 9]]) {
    const x = (a + b) / 2;
    B.box(D.frame, x, 6.85, F + 0.06, 2.2, 0.1, 0.14); B.box(D.frame, a, 6.1, F + 0.06, 0.1, 1.5, 0.14); B.box(D.frame, b, 6.1, F + 0.06, 0.1, 1.5, 0.14);
    B.box(D.stone, x, 5.32, F + 0.16, 2.5, 0.12, 0.34); B.box(D.snow, x, 5.4, F + 0.2, 2.4, 0.06, 0.3);
    B.box(D.stone, x, 7.05, F + 0.06, 2.4, 0.26, 0.12);
  }
  for (const x of [-8.5, -4.5, 4.5, 8.5]) window_(B, D, x, 2.1, F, 2.4, 1.5, true);
  for (const x of [-11.8, 11.8]) B.box(D.brickDark, x, 4.5, F + 0.14, 0.8, 8.2, 0.28);
  // Entrance portal: stone columns, lintel, open double doors, lights.
  for (const x of [-2.05, 2.05]) { B.box(D.stone, x, 1.55, F + 0.25, 0.6, 3.1, 0.5); B.box(D.stone, x, 0.12, F + 0.25, 0.8, 0.24, 0.7); }
  B.box(D.stone, 0, 3.0, F + 0.25, 4.8, 0.3, 0.55);
  for (const s of [-1, 1]) { B.box(D.frame, s * 1.55, 1.4, F - 0.65, 0.06, 2.75, 1.4); B.box(D.glass, s * 1.53, 1.6, F - 0.65, 0.02, 1.6, 1.0); B.box(D.chrome, s * 1.48, 1.1, F - 1.0, 0.06, 0.06, 0.7); }
  B.box(D.frame, 0, 2.85, F - 0.02, 3.4, 0.12, 0.2);
  // Canopy fascia + lights + support posts.
  B.box(D.frame, 0, 3.08, -19.6, 6.2, 0.36, 0.08); for (const x of [-2.9, 2.9]) B.add(CYL8, D.frame, x, 1.55, -19.75, 0, 0, 0, 0.08, 3.1, 0.08);
  for (const x of [-1.8, 0, 1.8]) B.box(D.lamp, x, 3.04, -20.8, 0.5, 0.03, 0.5);
  // Steps.
  B.box(D.stone, 0, 0.06, -21.2, 5, 0.12, 1.6);
  // Downspouts and wall lamps.
  for (const x of [12.3, 39.6, -12.3]) { B.box(D.frame, x, 4.4, -27.86, 0.14, 8.6, 0.14); B.box(D.frame, x, 0.25, -27.6, 0.16, 0.14, 0.5); }
  for (const x of [16.2, 24.6, 33, -16.5]) { B.box(D.frame, x, 3.6, -27.84, 0.26, 0.4, 0.2); B.box(D.lamp, x, 3.45, -27.72, 0.22, 0.1, 0.12); }
  // Gym front (face z -20): doors with push bars, frames around the high windows, plinth, coping.
  B.box(D.stone, -30, 0.45, -19.9, 18, 0.9, 0.2); B.box(D.stone, -30, 6.75, -19.86, 18.2, 0.5, 0.3); B.box(D.snow, -30, 7.04, -19.8, 18.2, 0.1, 0.32);
  for (let x = -37; x <= -23; x += 3.5) { B.box(D.frame, x, 6.12, -19.93, 2.4, 0.1, 0.1); B.box(D.frame, x, 5.08, -19.93, 2.4, 0.1, 0.1); B.box(D.stone, x, 4.98, -19.8, 2.6, 0.12, 0.3); }
  for (const s of [-1, 1]) {
    const x = -30 + s * 0.62; B.box(D.door, x, 1.25, -19.94, 1.2, 2.5, 0.08); B.box(D.glass, x, 1.75, -19.89, 0.5, 0.8, 0.02); B.box(D.chrome, x, 1.1, -19.86, 1.0, 0.06, 0.06);
  }
  B.box(D.frame, -30, 2.56, -19.92, 2.7, 0.12, 0.14); B.box(D.redLight, -30, 2.85, -19.9, 0.6, 0.22, 0.08);
  for (let x = -38.5; x < -21.5; x += 0.4 + rnd() * 0.5) if (D.q === 'high') { const l = 0.15 + rnd() * 0.5; B.add(CONE, D.ice, x, 6.4 - l / 2, -19.7, Math.PI, 0, 0, 0.05, l, 0.05); }
  for (let x = -38; x < -22; x += 3 + rnd() * 2) B.add(HALF, D.snow, x, 0, -19.8, 0, 0, 0, 1.3 + rnd(), 0.3 + rnd() * 0.2, 0.5);
  // Roof gear.
  roofUnit(B, D, 20, 9, -31); roofUnit(B, D, 30, 9, -30.6, 1.2); roofUnit(B, D, -24, 9, -31.5); roofUnit(B, D, -5, 9, -30, 0.9);
  for (const [x, z] of [[16, -29.5], [35, -32], [-17, -32.5], [4, -24], [-34, -30]]) vent(B, D, x, 9, z);
  B.box(D.hvac, -30, 7.5, -24, 6, 1.0, 3.5); B.box(D.snow, -30, 8.04, -24, 6.1, 0.1, 3.6);    // gym skylight housing
  B.box(D.glass, -30, 8.0, -24, 5.6, 0.02, 3.1);
  B.flush(scene);
  // Signs.
  plane(scene, lettering('SNOWBALL OPS', { sub: 'STAFF  SNOWBALL  ACADEMY  ·  EST. 1962', h: 200, border: '#e9d38b' }), 9, 1.75, 0, 7.75, F + 0.32);
  plane(scene, lettering('GYMNASIUM', { bg: '#7a1f1a', font: '900 96px system-ui', border: '#f3d27a' }), 6, 0.95, -30, 3.6, -19.92);
  plane(scene, lettering('EXIT', { w: 256, h: 96, bg: '#0a6b2a', font: '900 70px system-ui' }), 0.56, 0.21, -30, 2.85, -19.84, 0, 0.8);
  // Clock above the gym doors.
  const ct = signTex(256, 256, (g) => {
    g.fillStyle = '#f8f5ee'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#222'; g.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillStyle = '#222'; g.fillRect(128 + Math.sin(a) * 96 - 4, 128 - Math.cos(a) * 96 - 10, 8, 20); }
    g.lineCap = 'round'; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 50, 128 - 30); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 - 10, 128 - 90); g.stroke();
  });
  const clock = new THREE.Mesh(new THREE.CircleGeometry(0.55, 32), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.4 })); clock.position.set(-26, 3.6, -19.9); scene.add(clock);
}

// ---------- school bus (front = +x) ----------
export function buildBus(scene, D, bx, bz) {
  const B = new Batch(), Y = D.yellow, L = 12, W = 2.7, top = 3.35;
  const sideSign = lettering('SNOWBALL OPS DISTRICT', { w: 1024, h: 96, bg: '#f6b70c', fg: '#111', font: '900 70px system-ui' });
  B.box(Y, bx, 1.6, bz, L - 0.1, 1.9, W);                   // lower body (0.65 .. 2.55)
  // Window band: pillars between dark-framed windows.
  for (const s of [-1, 1]) {
    const z = bz + s * (W / 2 - 0.03);
    for (let i = 0; i < 9; i++) { const x = bx - 4.9 + i * 1.18; B.box(D.frame, x, 2.95, z, 1.0, 0.78, 0.04); B.box(D.glass, x, 2.97, z + s * 0.01, 0.9, 0.66, 0.02); }
    for (let i = 0; i <= 9; i++) B.box(Y, bx - 5.49 + i * 1.18, 2.95, z - s * 0.02, 0.18, 0.8, 0.06);
    for (const y of [2.5, 1.85, 1.2]) B.box(D.rubber, bx, y, z + s * 0.03, L - 0.3, 0.07, 0.04);      // rub rails
    for (const wx of [-3.8, 3.4]) {
      const wz = bz + s * 1.2;
      B.add(CYL, D.rubber, bx + wx, 0.55, wz, Math.PI / 2, 0, 0, 0.55, 0.38, 0.55);
      B.add(CYL, D.chrome, bx + wx, 0.55, wz + s * 0.2, Math.PI / 2, 0, 0, 0.3, 0.02, 0.3);
      B.add(CYL8, D.dark, bx + wx, 0.55, wz + s * 0.215, Math.PI / 2, 0, 0, 0.12, 0.02, 0.12);
      B.add(new THREE.TorusGeometry(0.66, 0.08, 6, 16, Math.PI), D.dark, bx + wx, 0.62, bz + s * (W / 2 + 0.01));   // wheel arch
    }
    B.box(D.amber, bx + 5.85, 1.7, z + s * 0.02, 0.12, 0.12, 0.03); B.box(D.redLight, bx - 5.85, 1.7, z + s * 0.02, 0.12, 0.12, 0.03);
  }
  // Rounded roof + snow.
  B.box(D.dark, bx, 2.8, bz, L - 0.25, 0.6, W - 0.12);           // interior behind the windows
  B.add(CYL, Y, bx, 2.99, bz, 0, 0, Math.PI / 2, 0.37, L - 0.1, W / 2);
  B.box(Y, bx, 3.33, bz + 0.0, L - 0.4, 0.03, 0.3);
  B.box(D.snow, bx, top + 0.03, bz, L - 0.6, 0.08, W - 0.5);
  for (let i = 0; i < 6; i++) B.add(HALF, D.snow, bx - 5 + rnd() * 10, top, bz + (rnd() - 0.5) * 1.4, 0, 0, 0, 0.6 + rnd() * 0.6, 0.12, 0.4);
  // Front: big windshield, black grille, headlights, bumper, stop sign arm, mirrors, door.
  const fx = bx + L / 2;
  B.box(D.frame, fx - 0.02, 2.85, bz, 0.06, 1.05, W - 0.2); B.box(D.glass, fx + 0.01, 2.85, bz, 0.02, 0.92, W - 0.5); B.box(D.frame, fx + 0.02, 2.85, bz, 0.03, 0.95, 0.08);
  B.box(D.dark, fx + 0.02, 1.3, bz, 0.05, 0.8, 1.3); for (let i = 0; i < 5; i++) B.box(D.chrome, fx + 0.05, 1.0 + i * 0.15, bz, 0.02, 0.04, 1.2);
  for (const s of [-1, 1]) { B.add(CYL, D.headlight, fx + 0.04, 1.3, bz + s * 0.95, 0, 0, Math.PI / 2, 0.14, 0.05, 0.14); B.add(CYL, D.amber, fx + 0.04, 3.48, bz + s * 1.05, 0, 0, Math.PI / 2, 0.12, 0.08, 0.12); B.add(CYL, D.redLight, fx + 0.04, 3.48, bz + s * 0.75, 0, 0, Math.PI / 2, 0.12, 0.08, 0.12); }
  B.box(D.rubber, fx + 0.15, 0.75, bz, 0.25, 0.3, W + 0.1);
  for (const s of [-1, 1]) { B.box(D.frame, fx + 0.35, 2.6, bz + s * 1.55, 0.6, 0.05, 0.05); B.box(D.dark, fx + 0.6, 2.4, bz + s * 1.6, 0.08, 0.45, 0.25); }
  B.box(D.frame, fx - 0.7, 1.75, bz + W / 2 + 0.01, 0.9, 2.1, 0.03); B.box(D.glass, fx - 0.7, 1.95, bz + W / 2 + 0.03, 0.75, 1.5, 0.02);
  // Stop arm (driver side, -z).
  const stopT = signTex(128, 128, (g) => { g.fillStyle = '#c4161c'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; g.lineTo(64 + Math.cos(a) * 62, 64 + Math.sin(a) * 62); } g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#fff'; g.font = '900 38px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', 64, 66); });
  // Rear: emergency door, tail lights, bumper, exhaust.
  const rx = bx - L / 2;
  B.box(D.frame, rx - 0.02, 1.9, bz, 0.04, 2.4, 1.1); B.box(D.glass, rx - 0.04, 2.7, bz, 0.02, 0.8, 0.9); B.box(D.chrome, rx - 0.06, 1.7, bz + 0.4, 0.04, 0.05, 0.3);
  for (const s of [-1, 1]) { B.add(CYL, D.redLight, rx - 0.04, 1.3, bz + s * 1.0, 0, 0, Math.PI / 2, 0.13, 0.05, 0.13); B.add(CYL, D.amber, rx - 0.04, 3.48, bz + s * 1.05, 0, 0, Math.PI / 2, 0.12, 0.08, 0.12); }
  B.box(D.rubber, rx - 0.15, 0.75, bz, 0.25, 0.3, W + 0.1); B.add(CYL8, D.chrome, rx - 0.1, 0.5, bz - 0.9, 0, 0, Math.PI / 2, 0.06, 0.4, 0.06);
  B.flush(scene);
  // Signs (front, rear, both sides) and the stop arm.
  const sb = lettering('SCHOOL BUS', { w: 512, h: 128, bg: '#f6b70c', fg: '#111', font: '900 84px system-ui' });
  plane(scene, sb, 1.8, 0.42, fx + 0.06, 3.5, bz, Math.PI / 2); plane(scene, sb, 1.8, 0.42, rx - 0.06, 3.5, bz, -Math.PI / 2);
  plane(scene, sideSign, 5.5, 0.5, bx - 0.5, 2.2, bz + W / 2 + 0.035, 0); plane(scene, sideSign, 5.5, 0.5, bx + 0.5, 2.2, bz - W / 2 - 0.035, Math.PI);
  const num = lettering('12', { w: 128, h: 128, bg: '#f6b70c', fg: '#111', font: '900 100px system-ui' });
  plane(scene, num, 0.45, 0.45, fx + 0.06, 2.1, bz + 0.95, Math.PI / 2);
  const stop = new THREE.Mesh(new THREE.CircleGeometry(0.32, 8), new THREE.MeshStandardMaterial({ map: stopT, roughness: 0.5, side: THREE.DoubleSide }));
  stop.position.set(bx + 3.9, 1.95, bz - W / 2 - 0.12); stop.rotation.y = Math.PI; scene.add(stop);
}

// ---------- parked cars (length along x before rotation) ----------
function carShape(van) {
  const s = new THREE.Shape();
  const P = van
    ? [[-2.4, 0.3], [-2.4, 1.3], [1.9, 1.3], [2.4, 1.02], [2.4, 0.3]]
    : [[-2.15, 0.32], [-2.15, 0.92], [-1.88, 1.02], [1.15, 1.02], [2.0, 0.9], [2.15, 0.68], [2.15, 0.32]];
  s.moveTo(P[0][0], P[0][1]); for (const [x, y] of P.slice(1)) s.lineTo(x, y); s.closePath(); return s;
}
function cabinShape(van) {
  const s = new THREE.Shape();
  const P = van ? [[-2.38, 1.28], [-2.38, 1.9], [1.2, 1.9], [1.85, 1.28]] : [[-1.32, 1.0], [-0.92, 1.42], [0.55, 1.44], [1.2, 1.0]];
  s.moveTo(P[0][0], P[0][1]); for (const [x, y] of P.slice(1)) s.lineTo(x, y); s.closePath(); return s;
}
const carGeoCache = {};
function carGeos(van) {
  const k = van ? 'v' : 'c'; if (carGeoCache[k]) return carGeoCache[k];
  const body = new THREE.ExtrudeGeometry(carShape(van), { depth: 1.8, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 2 }); body.translate(0, 0, -0.9);
  const cw = van ? 1.9 : 1.74, cab = new THREE.ExtrudeGeometry(cabinShape(van), { depth: cw, bevelEnabled: false }); cab.translate(0, 0, -cw / 2);
  return (carGeoCache[k] = { body, cab });
}
export function buildCars(scene, D, cars) {
  const B = new Batch(); const paints = new Map();
  for (const c of cars) {
    if (!paints.has(c.color)) paints.set(c.color, std(c.color, { roughness: 0.25, metalness: 0.55, envMapIntensity: 1.2 }));
    const paint = paints.get(c.color), { body, cab } = carGeos(c.van);
    B.frame = new THREE.Matrix4().makeTranslation(c.x, 0, c.z).multiply(new THREE.Matrix4().makeRotationY(c.ry));
    B.add(body, paint, 0, 0, 0); B.add(cab, D.glass, 0, 0, 0);
    const len = c.van ? 2.5 : 2.25, roof = c.van ? 1.96 : 1.47;
    if (c.van) { B.box(paint, -0.6, 1.93, 0, 3.6, 0.08, 1.96); for (const x of [-2.36, -0.9, 0.5]) B.box(paint, x, 1.6, 0, 0.1, 0.62, 1.96); }
    else { B.box(paint, -0.18, 1.45, 0, 1.5, 0.06, 1.76); B.box(paint, -0.2, 1.22, 0, 0.1, 0.44, 1.78); }
    for (const wx of [-len + 0.75, len - 0.75]) for (const s of [-1, 1]) {
      B.add(CYL, D.rubber, wx, 0.34, s * 0.86, Math.PI / 2, 0, 0, 0.34, 0.24, 0.34);
      B.add(CYL, D.chrome, wx, 0.34, s * 0.99, Math.PI / 2, 0, 0, 0.2, 0.02, 0.2);
    }
    for (const s of [-1, 1]) { B.box(D.headlight, len + 0.04, 0.75, s * 0.62, 0.05, 0.14, 0.34); B.box(D.redLight, -len - 0.04, 0.78, s * 0.66, 0.05, 0.16, 0.3); B.box(D.dark, 0.95, c.van ? 1.4 : 1.05, s * 0.98, 0.18, 0.1, 0.12); }
    B.box(D.rubber, len + 0.06, 0.42, 0, 0.14, 0.2, 1.9); B.box(D.rubber, -len - 0.06, 0.42, 0, 0.14, 0.2, 1.9);
    B.box(D.chrome, len + 0.03, 0.6, 0, 0.04, 0.16, 0.8);
    // Snow on the roof and hood, banked against the wheels.
    B.add(HALF, D.snow, c.van ? -0.4 : -0.2, roof + 0.02, 0, 0, 0, 0, c.van ? 1.6 : 0.75, 0.16, 0.8);
    if (!c.van) B.add(HALF, D.snow, 1.6, 0.92, 0, 0, 0, 0.12, 0.5, 0.08, 0.75);
    for (const s of [-1, 1]) B.add(HALF, D.snow, (rnd() - 0.5) * 2, 0, s * 1.05, 0, 0, 0, 1.2, 0.22, 0.35);
  }
  B.frame = null; B.flush(scene);
}

// ---------- parking lot, lamps ----------
export function buildGrounds(scene, D, cars) {
  const lotTex = canvasTex(1024, 128, (g) => {
    g.fillStyle = '#3b4047'; g.fillRect(0, 0, 1024, 128);
    for (let i = 0; i < 4000; i++) { const v = 45 + rnd() * 40 | 0; g.fillStyle = `rgb(${v},${v + 3},${v + 8})`; g.fillRect(rnd() * 1024, rnd() * 128, 2, 2); }
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(240,246,252,${0.4 + rnd() * 0.5})`; g.beginPath(); g.ellipse(rnd() * 1024, rnd() * 128, 6 + rnd() * 30, 2 + rnd() * 6, rnd() * 3, 0, 7); g.fill(); }
    const e = g.createLinearGradient(0, 0, 0, 128); e.addColorStop(0, 'rgba(245,248,252,.9)'); e.addColorStop(0.12, 'rgba(245,248,252,0)'); e.addColorStop(0.88, 'rgba(245,248,252,0)'); e.addColorStop(1, 'rgba(245,248,252,.9)'); g.fillStyle = e; g.fillRect(0, 0, 1024, 128);
  }); lotTex.wrapS = lotTex.wrapT = THREE.ClampToEdgeWrapping;
  const lot = new THREE.Mesh(new THREE.PlaneGeometry(52, 5.2), std(0xffffff, { map: lotTex, roughness: 0.92 }));
  lot.rotation.x = -Math.PI / 2; lot.position.set(12, 0.014, 33.6); lot.receiveShadow = true; scene.add(lot);
  const B = new Batch();
  for (let x = -14; x <= 38; x += 5.5) B.box(D.paint, x, 0.02, 33.6, 0.12, 0.005, 4.4);
  for (const c of cars) B.box(D.stone, c.x, 0.08, 35.6, 1.6, 0.16, 0.3);                     // parking stops
  for (const [x, z] of [[-14, 30.6], [10, 30.6], [26, 30.6], [-14, 12.6], [26, -12.6], [-40, 4], [40, -4]]) {
    B.add(CYL8, D.frame, x, 2.6, z, 0, 0, 0, 0.08, 5.2, 0.08); B.add(CYL8, D.stone, x, 0.2, z, 0, 0, 0, 0.22, 0.4, 0.22);
    B.box(D.frame, x + 0.4, 5.2, z, 0.9, 0.08, 0.12); B.box(D.frame, x + 0.8, 5.12, z, 0.5, 0.14, 0.32); B.box(D.lamp, x + 0.8, 5.04, z, 0.42, 0.02, 0.24);
    B.box(D.snow, x + 0.8, 5.22, z, 0.5, 0.05, 0.32);
  }
  B.flush(scene);
}

// ---------- the portable classroom (box x -32..-20, z 10.5..17.5, y 0.4..3.8) ----------
export function buildPortable(scene, D) {
  const B = new Batch(), px = -26, pz = 14;
  for (const s of [-1, 1]) {
    const f = pz + s * 3.5;
    for (const x of [-3.5, 0, 3.5]) {
      if (s > 0 && x === 0) continue;
      const old = B.frame; B.frame = new THREE.Matrix4().makeTranslation(px + x, 0, f).multiply(new THREE.Matrix4().makeRotationY(s > 0 ? 0 : Math.PI)); window_(B, D, 0, 2.4, 0, 1.8, 1.1); B.frame = old;
    }
    B.box(D.trim, px, 3.75, f + s * 0.05, 12.2, 0.14, 0.08); B.box(D.trim, px, 0.46, f + s * 0.05, 12.2, 0.12, 0.08);
    B.box(D.frame, px, 3.92, f + s * 0.18, 12.6, 0.12, 0.16);                                                     // gutter
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.box(D.trim, px + sx * 5.98, 2.1, pz + sz * 3.48, 0.1, 3.4, 0.1);
  // Door with frame and handle, railing on the steps, AC unit, lattice skirt shadows.
  B.box(D.trim, px, 1.55, pz + 3.52, 1.3, 2.3, 0.06); B.box(D.door, px, 1.5, pz + 3.56, 1.1, 2.1, 0.04); B.box(D.chrome, px + 0.4, 1.45, pz + 3.6, 0.06, 0.06, 0.06);
  B.box(D.glass, px, 2.1, pz + 3.59, 0.4, 0.6, 0.02);
  for (const sx of [-1, 1]) { B.add(CYL8, D.chrome, px + sx * 1.05, 0.95, pz + 4.6, 0, 0, 0, 0.03, 1.0, 0.03); B.add(CYL8, D.chrome, px + sx * 1.05, 1.45, pz + 4.1, Math.PI / 2, 0, 0, 0.03, 1.4, 0.03); }
  B.box(D.hvac, px - 6.25, 1.6, pz - 1, 0.5, 1.2, 1.0); B.box(D.snow, px - 6.25, 2.24, pz - 1, 0.55, 0.08, 1.05);
  for (let i = 0; i < 5; i++) B.box(D.frame, px - 6.51, 1.2 + i * 0.18, pz - 1, 0.02, 0.06, 0.9);
  for (let x = -5.5; x <= 5.5; x += 0.5) for (const s of [-1, 1]) B.box(D.dark, px + x, 0.2, pz + s * 3.51, 0.06, 0.36, 0.02);
  for (let x = px - 5.5; x < px + 6; x += 2.5 + rnd() * 1.5) for (const s of [-1, 1]) B.add(HALF, D.snow, x, 0, pz + s * 3.7, 0, 0, 0, 1.1, 0.3, 0.45);
  if (D.q === 'high') for (let x = px - 6; x < px + 6; x += 0.4 + rnd() * 0.5) for (const s of [-1, 1]) { const l = 0.12 + rnd() * 0.4; B.add(CONE, D.ice, x, 3.86 - l / 2, pz + s * 3.9, Math.PI, 0, 0, 0.04, l, 0.04); }
  B.flush(scene);
}
