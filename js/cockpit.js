// Inside the Snow Tank: an armoured cabin around the camera, with working dials, levers and a gun that kicks.
import * as THREE from '../vendor/three.module.js';
import { C } from './shared.js';

const lam = (color, glow = 0.35) => new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: glow });
export class Cockpit {
  constructor(camera) {
    this.root = new THREE.Group(); this.root.visible = false; camera.add(this.root);
    this.wide = new THREE.Group(); this.mid = new THREE.Group(); this.root.add(this.wide, this.mid);
    const steel = lam(0x55677a, 0.22), dark = lam(0x27313b, 0.25), blue = lam(0x2a6fb8, 0.35), rivet = lam(0xaebccb, 0.35), snow = lam(0xf2f8ff, 0.3), red = lam(0xd8372c, 0.4), leather = lam(0x7a4a2a, 0.3), brass = lam(0xd9a441, 0.4);
    const box = (p, m, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.rotation.set(rx, ry, rz); p.add(b); return b; };
    const cyl = (p, m, x, y, z, r, h, rx = 0, rz = 0) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 12), m); b.position.set(x, y, z); b.rotation.set(rx, 0, rz); p.add(b); return b; };
    // Armour around the window (this part stretches to the width of the screen). Units: at z = -0.7 the screen is 1.07 high.
    const W = this.wide, H = 0.537;
    box(W, steel, 0, H - 0.012, -0.68, 1.2, 0.1, 0.12, 0.35); box(W, dark, 0, H - 0.066, -0.71, 1.2, 0.018, 0.1);
    for (const s of [-1, 1]) { box(W, steel, s * 0.515, 0.03, -0.68, 0.055, 1.1, 0.12, 0, s * 0.5); box(W, dark, s * 0.484, 0.03, -0.71, 0.008, 1.0, 0.1); box(W, steel, s * 0.47, H - 0.09, -0.7, 0.13, 0.05, 0.08, 0, 0, s * -0.7); }
    box(W, steel, 0, -H + 0.09, -0.66, 1.2, 0.26, 0.1, -0.5); box(W, blue, 0, -H + 0.215, -0.695, 1.2, 0.014, 0.06, -0.5);
    for (let i = -5; i <= 5; i++) cyl(W, rivet, i * 0.092, H - 0.035, -0.615, 0.007, 0.01, 1.3);
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) cyl(W, rivet, s * 0.5, -0.22 + i * 0.11, -0.625, 0.006, 0.01, Math.PI / 2);
    // Frost creeping in at the corners of the glass.
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 7, 5), snow); b.position.set(s * (0.47 - i * 0.022), -0.295 - (i % 2) * 0.008, -0.735); b.scale.set(0.022, 0.012 + (4 - i) * 0.003, 0.008); W.add(b); }
    // Middle: instrument panel, levers, gun breech.
    const M = this.mid;
    this.cv = document.createElement('canvas'); this.cv.width = 640; this.cv.height = 170; this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace;
    box(M, dark, 0, -0.377, -0.632, 0.56, 0.165, 0.03, -0.5);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.53, 0.141), new THREE.MeshBasicMaterial({ map: this.tex, toneMapped: false })); scr.position.set(0, -0.37, -0.614); scr.rotation.x = -0.5; M.add(scr);
    this.levers = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.375, -0.5, -0.56); cyl(g, rivet, 0, 0.08, 0, 0.009, 0.17); const k = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 10), s < 0 ? red : brass); k.position.y = 0.17; g.add(k); box(g, leather, 0, 0.02, 0, 0.045, 0.04, 0.05); M.add(g); return g; });
    this.gun = new THREE.Group(); M.add(this.gun);
    cyl(this.gun, blue, 0, 0.47, -0.7, 0.045, 0.2, Math.PI / 2);                               // sight tube hanging from the roof
    box(this.gun, dark, 0, 0.5, -0.68, 0.05, 0.08, 0.05);
    this.lamp = cyl(M, new THREE.MeshBasicMaterial({ color: 0x441111 }), 0.2, 0.452, -0.61, 0.012, 0.02, 1.2);
    this.dice = new THREE.Group(); this.dice.position.set(-0.21, 0.46, -0.62); cyl(this.dice, rivet, 0, -0.045, 0, 0.0015, 0.09);
    for (const [y, r] of [[-0.105, 0.021], [-0.077, 0.015]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), snow); b.position.y = y; this.dice.add(b); } // a little snowman swinging from the roof
    { const n = new THREE.Mesh(new THREE.ConeGeometry(0.0035, 0.014, 6), lam(0xff7a1a, 0.5)); n.rotation.x = Math.PI / 2; n.position.set(0, -0.077, 0.02); this.dice.add(n); cyl(this.dice, dark, 0, -0.06, 0, 0.012, 0.012); }
    M.add(this.dice);
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = o.receiveShadow = false; }); this.root.scale.setScalar(0.35); this.root.renderOrder = 5;
    this.kick = 0; this.sway = 0; this.swayV = 0; this.t = 0; this.smashed = 0;
  }
  fire() { this.kick = 1; this.swayV += 7; }
  update(dt, now, { aspect, fov, v, throttle, turn, reload, hp, off, thrown }) {
    const k = Math.tan(fov * Math.PI / 360) / Math.tan(75 * Math.PI / 360); this.wide.scale.set(aspect * 1.075 * k, k, 1); this.mid.scale.setScalar(Math.min(1, aspect * 0.9)); this.mid.position.y = -(1 - this.mid.scale.y) * 0.45;
    this.kick = Math.max(0, this.kick - dt * 3.2);
    this.gun.position.z = this.kick * this.kick * 0.12; const j = Math.sin(now * 61) * 0.0009 * (1 + Math.abs(v) * 0.25);
    this.root.position.set(-turn * 0.004, j + this.kick * 0.006, this.kick * 0.012);
    this.levers[0].rotation.x += (-throttle * 0.42 - turn * 0.3 - this.levers[0].rotation.x) * Math.min(1, dt * 9); this.levers[1].rotation.x += (-throttle * 0.42 + turn * 0.3 - this.levers[1].rotation.x) * Math.min(1, dt * 9);
    this.swayV += (-this.sway * 60 - this.swayV * 2.2 + turn * 14 + Math.sin(now * 9) * v * 0.35) * dt; this.sway += this.swayV * dt; this.dice.rotation.z = Math.max(-0.9, Math.min(0.9, this.sway * 0.5)); this.dice.rotation.x = this.kick * 0.7;
    this.lamp.material.color.setHex(hp < 0.35 && Math.sin(now * 12) > 0 ? 0xff3020 : 0x441111);
    this.t -= dt; if (this.t > 0) return; this.t = 0.09;
    // Dials: speed, which way the wheels point, shell loading, armour, things smashed.
    const x = this.cv.getContext('2d'); x.fillStyle = '#0d1820'; x.fillRect(0, 0, 640, 170); x.textAlign = 'center'; x.textBaseline = 'middle';
    const dial = (cx, label) => { x.beginPath(); x.arc(cx, 78, 62, 0, 7); x.fillStyle = '#16262f'; x.fill(); x.lineWidth = 5; x.strokeStyle = '#7fa4b8'; x.stroke(); x.fillStyle = '#9fc3d6'; x.font = '800 17px system-ui'; x.fillText(label, cx, 156); };
    dial(76, 'SPEED'); for (let i = 0; i <= 8; i++) { const a = 2.4 + i * 0.56; x.beginPath(); x.moveTo(76 + Math.cos(a) * 48, 78 + Math.sin(a) * 48); x.lineTo(76 + Math.cos(a) * 57, 78 + Math.sin(a) * 57); x.lineWidth = 4; x.strokeStyle = i > 6 ? '#ff6a4a' : '#d9ecf5'; x.stroke(); }
    { const a = 2.4 + Math.min(1, Math.abs(v) / C.TANK_SPEED) * 4.4; x.beginPath(); x.moveTo(76, 78); x.lineTo(76 + Math.cos(a) * 46, 78 + Math.sin(a) * 46); x.lineWidth = 6; x.strokeStyle = '#ffb547'; x.lineCap = 'round'; x.stroke(); x.beginPath(); x.arc(76, 78, 7, 0, 7); x.fillStyle = '#ffb547'; x.fill(); }
    dial(564, 'WHEELS'); x.save(); x.translate(564, 78); x.strokeStyle = '#5be0a0'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -54); x.stroke(); x.rotate(off); x.fillStyle = '#cfe6f2'; x.fillRect(-17, -27, 34, 54); x.fillStyle = '#54707f'; x.fillRect(-25, -31, 9, 62); x.fillRect(16, -31, 9, 62); x.fillStyle = '#ffb547'; x.beginPath(); x.moveTo(0, -44); x.lineTo(-11, -29); x.lineTo(11, -29); x.fill(); x.restore();
    const ready = reload >= 1; x.fillStyle = '#16262f'; x.fillRect(158, 16, 324, 50); x.fillStyle = ready ? '#2fbf71' : '#e8773f'; x.fillRect(162, 20, 316 * Math.min(1, reload), 42); x.fillStyle = '#fff'; x.font = '900 25px system-ui'; x.fillText(ready ? 'SNOW SHELL READY' : 'LOADING…', 320, 42);
    x.textAlign = 'left'; x.font = '800 17px system-ui'; x.fillStyle = '#9fc3d6'; x.fillText('ARMOUR', 158, 90); for (let i = 0; i < 12; i++) { x.fillStyle = i / 12 < hp ? (hp < 0.35 ? '#ff5a45' : '#7fd0ff') : '#22343f'; x.fillRect(244 + i * 20, 79, 15, 22); }
    x.fillStyle = '#9fc3d6'; x.fillText('SMASHED', 158, 128); x.fillStyle = '#ffd36b'; x.font = '900 27px system-ui'; x.fillText(String(this.smashed), 250, 128); x.textAlign = 'right'; x.font = '800 17px system-ui'; x.fillStyle = '#9fc3d6'; x.fillText('SNOW TANK', 482, 128); x.textAlign = 'center'; x.fillText('LOADER', 320, 156);
    this.tex.needsUpdate = true;
  }
}
