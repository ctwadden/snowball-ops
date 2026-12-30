// Low-poly tactical teacher: faceted parka in team colour, plate carrier, snow goggles, pack, knee pads, face photo.
import * as THREE from '../vendor/three.module.js';
import { accHex } from './look.js';
import { compactRig } from './batch.js';

const geo = {
  body: new THREE.CylinderGeometry(0.34, 0.42, 0.95, 7),
  hips: new THREE.CylinderGeometry(0.42, 0.36, 0.25, 7),
  thigh: new THREE.CylinderGeometry(0.14, 0.12, 0.4, 6),
  shin: new THREE.CylinderGeometry(0.12, 0.11, 0.36, 6),
  boot: new THREE.BoxGeometry(0.26, 0.18, 0.4),
  upper: new THREE.CylinderGeometry(0.105, 0.095, 0.34, 6),
  fore: new THREE.CylinderGeometry(0.095, 0.085, 0.3, 6),
  mitt: new THREE.BoxGeometry(0.17, 0.2, 0.16),
  head: new THREE.SphereGeometry(0.3, 10, 8),
  face: new THREE.SphereGeometry(0.303, 24, 16, Math.PI / 2 - 0.72, 1.44, 1.1, 1.3),
  toque: new THREE.SphereGeometry(0.315, 9, 5, 0, Math.PI * 2, 0, 1.12),
  cuff: new THREE.TorusGeometry(0.29, 0.06, 4, 9),
  pom: new THREE.IcosahedronGeometry(0.1, 0),
  scarf: new THREE.TorusGeometry(0.24, 0.08, 4, 9),
  blob: new THREE.IcosahedronGeometry(1, 0),
  tail: new THREE.BoxGeometry(0.14, 0.42, 0.05),
  ball: new THREE.SphereGeometry(0.13, 12, 10),
  ring: new THREE.RingGeometry(0.5, 0.62, 24),
};
const mats = {
  pants: new THREE.MeshStandardMaterial({ color: 0x2a3140, roughness: 0.9, flatShading: true }),
  boot: new THREE.MeshStandardMaterial({ color: 0x3b2a1f, roughness: 0.8, flatShading: true }),
  gear: new THREE.MeshStandardMaterial({ color: 0x3e4537, roughness: 0.85, flatShading: true }),
  gearDark: new THREE.MeshStandardMaterial({ color: 0x23272b, roughness: 0.7, flatShading: true }),
  lens: new THREE.MeshStandardMaterial({ color: 0xffa94d, roughness: 0.1, metalness: 0.7, emissive: 0x7a3a00, emissiveIntensity: 0.5, flatShading: true }),
  splat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, flatShading: true, emissive: 0x334455, emissiveIntensity: 0.2 }),
  snow: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, emissive: 0x223344, emissiveIntensity: 0.15 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.9 }),
  iceRifle: new THREE.MeshStandardMaterial({ color: 0x9fe3ff, roughness: 0.1, metalness: 0.3, emissive: 0x2a8fd0, emissiveIntensity: 0.9 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x1d2128, roughness: 0.6 }),
  ice: new THREE.MeshStandardMaterial({ color: 0xbfe6ff, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.55 }),
};

function tagTexture(name, sub, color, verified) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.font = '700 46px system-ui, -apple-system, Segoe UI, sans-serif';
  const label = name + (verified ? '  ✓' : '');
  const w = Math.min(500, g.measureText(label).width + 48);
  g.fillStyle = 'rgba(10,20,35,.72)';
  g.beginPath(); g.roundRect((512 - w) / 2, 18, w, 70, 34); g.fill();
  g.fillStyle = color; g.fillRect((512 - w) / 2 + 24, 80, w - 48, 5);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(label, 256, 54, 470);
  if (sub) { g.font = '600 24px system-ui, sans-serif'; g.fillStyle = '#cfe3ff'; g.fillText(sub, 256, 108); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// Dress-up hats. They sit in head space (head centre y 0.2, top of the toque about 0.55).
const hatMat = {
  pink: new THREE.MeshStandardMaterial({ color: 0xff9ecb, roughness: 0.9 }), gold: new THREE.MeshStandardMaterial({ color: 0xffc93c, roughness: 0.25, metalness: 0.7, emissive: 0x7a4a00, emissiveIntensity: 0.4 }),
  brown: new THREE.MeshStandardMaterial({ color: 0x7a5534, roughness: 0.9, flatShading: true }), gem: new THREE.MeshStandardMaterial({ color: 0xff4d8d, roughness: 0.1, emissive: 0xb01050, emissiveIntensity: 0.6 }), horn: new THREE.MeshStandardMaterial({ color: 0xfff0fb, roughness: 0.25, metalness: 0.2, emissive: 0xd58cff, emissiveIntensity: 0.45, flatShading: true }),
};
function makeHat(kind, acc) {
  const g = new THREE.Group();
  const add = (geom, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geom, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; };
  if (kind === 'bunny') for (const s of [-1, 1]) { const e = add(geo.blob, mats.white, 0.13 * s, 0.76, 0, 0, 0, -0.15 * s); e.scale.set(0.075, 0.27, 0.05); const i = add(geo.blob, hatMat.pink, 0.13 * s, 0.75, 0.035, 0, 0, -0.15 * s); i.scale.set(0.042, 0.2, 0.035); }
  else if (kind === 'cat') for (const s of [-1, 1]) { add(new THREE.ConeGeometry(0.115, 0.24, 4), acc, 0.19 * s, 0.57, 0, 0, 0, -0.35 * s); add(new THREE.ConeGeometry(0.065, 0.15, 4), hatMat.pink, 0.19 * s, 0.56, 0.055, 0, 0, -0.35 * s); }
  else if (kind === 'bow') { for (const s of [-1, 1]) add(new THREE.ConeGeometry(0.15, 0.27, 7), hatMat.pink, 0.15 * s, 0.6, 0.03, 0, 0, Math.PI / 2 * s).scale.z = 0.5; add(geo.pom, hatMat.gem, 0, 0.6, 0.05).scale.setScalar(0.75); }
  else if (kind === 'elf') { add(new THREE.ConeGeometry(0.3, 0.55, 9), acc, 0, 0.66, 0, -0.15); add(geo.pom, hatMat.gold, 0, 0.95, -0.06).scale.setScalar(0.7); for (const s of [-1, 1]) add(new THREE.ConeGeometry(0.06, 0.24, 5), hatMat.pink, 0.34 * s, 0.2, 0, 0, 0, -1.3 * s); }
  else if (kind === 'antlers') for (const s of [-1, 1]) { const b = new THREE.CylinderGeometry(0.022, 0.035, 0.42, 6), t = new THREE.CylinderGeometry(0.016, 0.022, 0.2, 5); add(b, hatMat.brown, 0.22 * s, 0.7, 0, 0, 0, -0.45 * s); add(t, hatMat.brown, 0.33 * s, 0.75, 0, 0, 0, -1.2 * s); add(t, hatMat.brown, 0.24 * s, 0.9, 0, 0, 0, 0.35 * s); }
  else if (kind === 'tophat') { add(new THREE.CylinderGeometry(0.44, 0.44, 0.035, 20), mats.dark, 0, 0.44, 0); add(new THREE.CylinderGeometry(0.27, 0.25, 0.42, 18), mats.dark, 0, 0.66, 0); add(new THREE.CylinderGeometry(0.266, 0.262, 0.08, 18), acc, 0, 0.5, 0); }
  else if (kind === 'unicorn') { add(new THREE.ConeGeometry(0.07, 0.42, 7), hatMat.horn, 0, 0.7, 0.13, 0.35); for (const s of [-1, 1]) add(new THREE.ConeGeometry(0.065, 0.17, 5), mats.white, 0.2 * s, 0.56, 0, 0, 0, -0.3 * s); }
  else if (kind === 'crown') { add(new THREE.CylinderGeometry(0.27, 0.25, 0.13, 12, 1, true), hatMat.gold, 0, 0.55, 0).material.side = THREE.DoubleSide; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(new THREE.ConeGeometry(0.06, 0.17, 4), hatMat.gold, Math.sin(a) * 0.255, 0.69, Math.cos(a) * 0.255); add(geo.pom, hatMat.gem, Math.sin(a) * 0.27, 0.55, Math.cos(a) * 0.27).scale.setScalar(0.32); } }
  else if (kind === 'yeti') { for (const s of [-1, 1]) add(new THREE.ConeGeometry(0.075, 0.36, 7), hatMat.brown, 0.3 * s, 0.55, 0, 0, 0, -0.85 * s); for (let i = 0; i < 7; i++) add(new THREE.ConeGeometry(0.07, 0.2, 5), mats.white, (i - 3) * 0.075, 0.53 - Math.abs(i - 3) * 0.02, 0.02 + (i % 2) * 0.08, 0.2, 0, (3 - i) * 0.18); }
  return g;
}

export function makeAvatar({ name, color, faceImg, verified, sub, look }) {
  const root = new THREE.Group();
  const fall = new THREE.Group(); root.add(fall);            // tips over backwards when frozen
  const bob = new THREE.Group(); fall.add(bob);              // bounce + lean while moving
  const rig = new THREE.Group(); rig.rotation.y = Math.PI; bob.add(rig); // model front (+z) faces -z
  const coat = new THREE.MeshStandardMaterial({ color, roughness: 0.75, flatShading: true });
  const coatDark = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.55), roughness: 0.8, flatShading: true });

  const acc = accHex(look), accM = acc == null ? coat : new THREE.MeshStandardMaterial({ color: acc, roughness: 0.75, flatShading: true }), scarfM = acc == null ? coatDark : accM;
  const hatKind = look?.hat || 'pom';

  const hips = new THREE.Mesh(geo.hips, mats.pants); hips.position.y = 0.78; rig.add(hips);
  const torso = new THREE.Group(); torso.position.y = 0.8; rig.add(torso);
  const body = new THREE.Mesh(geo.body, coat); body.position.y = 0.35; torso.add(body);
  const zip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.8, 0.02), coatDark); zip.position.set(0, 0.35, 0.39); torso.add(zip);
  const pocketL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.03), coatDark); pocketL.position.set(-0.2, 0.1, 0.39); torso.add(pocketL);
  const pocketR = pocketL.clone(); pocketR.position.x = 0.2; torso.add(pocketR);
  // Tactical kit: plate carrier with pouches, shoulder straps, belt, pack with a bedroll.
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.5, 0.1), mats.gear); plate.position.set(0, 0.47, 0.38); plate.rotation.x = -0.06; torso.add(plate);
  const back = plate.clone(); back.position.z = -0.38; back.rotation.x = 0.06; torso.add(back);
  for (const x of [-0.17, 0, 0.17]) { const pch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.15, 0.08), mats.gearDark); pch.position.set(x, 0.33, 0.46); torso.add(pch); }
  for (const x of [-0.2, 0.2]) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.8), mats.gear); st.position.set(x, 0.75, 0); torso.add(st); }
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.09, 7), mats.gearDark); belt.position.y = 0.88; rig.add(belt);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.52, 0.22), mats.gear); pack.position.set(0, 0.42, -0.53); torso.add(pack);
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.48, 6), mats.white); roll.rotation.z = Math.PI / 2; roll.position.set(0, 0.74, -0.53); torso.add(roll);
  const chestSnow = new THREE.Group(); chestSnow.position.set(0, 0.5, 0.47); torso.add(chestSnow);

  const legs = [];
  for (const s of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(0.17 * s, 0.75, 0); rig.add(hip);
    const thigh = new THREE.Mesh(geo.thigh, mats.pants); thigh.position.y = -0.19; hip.add(thigh);
    const knee = new THREE.Group(); knee.position.y = -0.38; hip.add(knee);
    const shin = new THREE.Mesh(geo.shin, mats.pants); shin.position.y = -0.17; knee.add(shin);
    const boot = new THREE.Mesh(geo.boot, mats.boot); boot.position.set(0, -0.33, 0.05); knee.add(boot);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.15, 0.08), mats.gearDark); pad.position.set(0, -0.02, 0.13); knee.add(pad);
    legs.push({ hip, knee });
  }
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(0.45 * s, 0.7, 0); torso.add(sh);
    const upper = new THREE.Mesh(geo.upper, coat); upper.position.y = -0.16; sh.add(upper);
    const elbow = new THREE.Group(); elbow.position.y = -0.32; sh.add(elbow);
    const fore = new THREE.Mesh(geo.fore, coat); fore.position.y = -0.14; elbow.add(fore);
    const mitt = new THREE.Mesh(geo.mitt, coatDark); mitt.position.y = -0.32; elbow.add(mitt);
    arms.push({ sh, elbow, mitt, s });
  }
  const held = new THREE.Mesh(geo.ball, mats.snow); held.position.y = -0.42; arms[1].elbow.add(held);
  // Frost Scope rifle (shown while the player has sniper shots).
  const rifle = new THREE.Group();
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.9, 8), mats.iceRifle); barrel.rotation.x = Math.PI / 2; barrel.position.z = 0.3; rifle.add(barrel);
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.35), mats.iceRifle); stock.position.z = -0.15; rifle.add(stock);
  const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.28, 8), mats.dark); scope.rotation.x = Math.PI / 2; scope.position.set(0, 0.09, 0.1); rifle.add(scope);
  rifle.position.set(0, -0.38, 0.05); rifle.rotation.x = Math.PI / 2; rifle.visible = false; arms[1].elbow.add(rifle);

  const neck = new THREE.Group(); neck.position.y = 0.78; neck.scale.setScalar(1.5); torso.add(neck);
  const head = new THREE.Mesh(geo.head, new THREE.MeshStandardMaterial({ color: 0xf0c8a8, roughness: 0.7, flatShading: true })); head.position.y = 0.2; neck.add(head);
  const faceTex = new THREE.Texture(); faceTex.colorSpace = THREE.SRGBColorSpace;
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.65 });
  const face = new THREE.Mesh(geo.face, faceMat); face.position.y = 0.2; neck.add(face);
  const toque = new THREE.Mesh(geo.toque, accM); toque.position.y = 0.24; neck.add(toque);
  const cuff = new THREE.Mesh(geo.cuff, mats.white); cuff.rotation.x = Math.PI / 2; cuff.position.y = 0.335; cuff.scale.set(1.05, 1.05, 0.8); neck.add(cuff);
  const pom = new THREE.Mesh(geo.pom, mats.white); pom.position.y = 0.58; neck.add(pom); pom.visible = hatKind === 'pom';
  if (hatKind !== 'pom') neck.add(makeHat(hatKind, accM));
  const scarf = new THREE.Mesh(geo.scarf, scarfM); scarf.rotation.x = Math.PI / 2; scarf.position.y = -0.07; neck.add(scarf);
  const tail = new THREE.Mesh(geo.tail, scarfM); tail.position.set(0.12, -0.2, 0.25); tail.rotation.z = 0.2; neck.add(tail);
  // Snow goggles pushed up on the toque.
  const gog = new THREE.Group(); gog.position.set(0, 0.43, 0.2); gog.rotation.x = -0.75; neck.add(gog); gog.visible = hatKind === 'pom' || hatKind === 'antlers';
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.13, 0.07), mats.gearDark); gog.add(frame);
  const lens = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.09, 0.03), mats.lens); lens.position.z = 0.04; gog.add(lens);
  const faceSnow = new THREE.Group(); faceSnow.position.set(0, 0.2, 0.3); neck.add(faceSnow);

  // Ice block shown while frozen (lies down with the body).
  const ice = new THREE.Mesh(new THREE.BoxGeometry(1.25, 2.7, 1.2), mats.ice); ice.position.y = 1.3; ice.visible = false; fall.add(ice);
  const ring = new THREE.Mesh(geo.ring, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; ring.visible = false; root.add(ring);

  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: tagTexture(name, sub, '#' + new THREE.Color(color).getHexString(), verified), depthTest: false, transparent: true }));
  tag.scale.set(2.2, 0.55, 1); tag.position.y = 2.95; tag.renderOrder = 10; root.add(tag);

  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  ice.castShadow = false; ring.castShadow = false;

  compactRig(root, { keep: [head, face, held, ice, ring] });
  const av = { root, fall, bob, rig, torso, legs, arms, neck, head, held, rifle, ice, ring, tag, faceTex, faceSnow, chestSnow, walk: 0, throwT: 0, hitT: 0, hitHead: false, splats: [], t: Math.random() * 10, fallK: 0, prevY: 0, vy: 0 };
  setFace(av, faceImg);
  return av;
}

export function setFace(av, img) {
  if (!img) return;
  const S = 192;
  const src = document.createElement('canvas'); src.width = src.height = S;
  const sg = src.getContext('2d'); sg.drawImage(img, 0, 0, S, S);
  // Skin tone = average of the cheeks/chin area, used for the rest of the head.
  let r = 0, g = 0, b = 0, n = 0;
  try {
    const d = sg.getImageData(S * 0.3, S * 0.5, S * 0.4, S * 0.3).data;
    for (let i = 0; i < d.length; i += 16) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
  } catch { n = 0; }
  const skin = n ? `rgb(${(r / n) | 0},${(g / n) | 0},${(b / n) | 0})` : '#f0c8a8';
  // Feather the photo's edges into that tone so no square corners show.
  sg.globalCompositeOperation = 'destination-in';
  const gr = sg.createRadialGradient(S / 2, S * 0.48, S * 0.3, S / 2, S * 0.48, S * 0.52);
  gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = gr; sg.fillRect(0, 0, S, S);
  const out = document.createElement('canvas'); out.width = out.height = S;
  const og = out.getContext('2d'); og.fillStyle = skin; og.fillRect(0, 0, S, S); og.drawImage(src, 0, 0);
  av.faceTex.image = out; av.faceTex.needsUpdate = true;
  av.head.material.color.setStyle(skin);
}

const lerp = (a, b, k) => a + (b - a) * k;

// Per-frame animation. speed m/s, y = feet height (for jumps), charge 0..1, pitch radians.
export function animateAvatar(av, dt, { speed = 0, y = 0, charge = 0, crouch = false, pitch = 0, frozen = false, protect = false, scoop = false, zoom = false, snipe = false, lift = false, sled = false, str = 0 }) {
  const k = Math.min(1, dt * 14);
  av.t += dt;
  updateSplats(av, dt);
  av.vy = lerp(av.vy, (y - av.prevY) / Math.max(dt, 1e-3), Math.min(1, dt * 10)); av.prevY = y;
  av.ring.visible = protect && !frozen;
  if (protect) av.ring.rotation.z += dt * 2;

  // Frozen: topple over backwards in an ice block, arms out.
  av.fallK = lerp(av.fallK, frozen ? 1 : 0, Math.min(1, dt * (frozen ? 7 : 4)));
  av.fall.rotation.x = av.fallK * 1.38;
  av.fall.position.y = av.fallK * 0.32;
  av.fall.position.z = av.fallK * 0.3;
  av.ice.visible = frozen;
  if (frozen) {
    av.arms.forEach((a) => { a.sh.rotation.x = lerp(a.sh.rotation.x, -0.4, k); a.sh.rotation.z = lerp(a.sh.rotation.z, 1.3 * a.s, k); a.elbow.rotation.x = lerp(a.elbow.rotation.x, -0.3, k); });
    av.legs.forEach((l, i) => { l.hip.rotation.x = lerp(l.hip.rotation.x, i ? -0.25 : 0.15, k); l.knee.rotation.x = lerp(l.knee.rotation.x, 0.3, k); });
    av.held.visible = false;
    return;
  }

  if (sled) speed = 0;
  const air = !sled && Math.abs(av.vy) > 1.5;
  av.walk += dt * Math.min(speed, 10) * 1.75;
  const amp = Math.min(1, speed / 6);
  const ph = av.walk;
  // Body bounce, forward lean when running, crouch drop.
  const crouchK = crouch || scoop ? 1 : 0;
  av.bob.position.y = lerp(av.bob.position.y, Math.abs(Math.sin(ph)) * 0.07 * amp - (sled ? 0.52 : crouchK * 0.42), k);
  av.bob.rotation.x = lerp(av.bob.rotation.x, -0.14 * amp - (scoop ? 0.35 : 0), k);
  av.torso.scale.y = 1 + Math.sin(av.t * 2.2) * 0.012; // breathing

  // Legs: swing + knee bend on the recovery stroke; tuck in the air; squat when crouching.
  av.legs.forEach((l, i) => {
    const p = ph + i * Math.PI;
    let hip = -Math.sin(p) * 0.75 * amp, knee = 0.08 + Math.max(0, Math.cos(p)) * 1.1 * amp;
    if (air) { hip = i ? -0.7 : -0.2; knee = i ? 1.2 : 0.5; }
    if (crouchK) { hip = -1.1 + hip * 0.3; knee = 1.9; }
    if (sled) { hip = -1.45; knee = 0.35; }
    l.hip.rotation.x = lerp(l.hip.rotation.x, hip, k);
    l.knee.rotation.x = lerp(l.knee.rotation.x, knee, k);
  });

  // Arms.
  const [L, R] = av.arms;
  let lx = Math.sin(ph) * 0.6 * amp, lz = -0.15, le = -0.35 - 0.35 * amp;
  let rx = -Math.sin(ph) * 0.6 * amp, rz = 0.15, re = -0.35 - 0.35 * amp, twist = 0;
  if (air) { lx = -0.6; lz = -0.6; rx = -0.6; rz = 0.6; }
  if (scoop) { const w = Math.sin(av.t * 9) * 0.25; lx = -1.3 + w; rx = -1.3 - w; le = -0.5; re = -0.5; lz = -0.1; rz = 0.1; }
  if (charge > 0) { rx = 2.2 + charge * 0.5; re = -0.9; rz = 0.25; lx = -0.9; lz = -0.2; twist = -0.45 * charge; }
  if (lift && !frozen) { const u = (Math.sin(av.t * 4.2) + 1) / 2; lx = rx = -0.25; lz = -0.12; rz = 0.12; re = -0.2 - u * 1.9; le = -0.2 - (1 - u) * 1.9; }
  // Weight-yard gains: chunkier arms.
  if (av.str !== str) { av.str = str; const m = 1 + str * 0.12; av.arms.forEach((a) => a.sh.scale.set(m, 1, m)); }
  if (zoom || snipe) { rx = -1.45 - pitch * 0.8; re = -0.15; rz = 0.05; lx = -1.35 - pitch * 0.8; le = -0.5; lz = 0.35; twist = 0.15; }
  if (av.throwT > 0) {
    av.throwT -= dt;
    const u = 1 - Math.max(0, av.throwT) / 0.3; // 0 -> 1
    rx = 2.5 - u * 3.9; re = -0.2; twist = -0.45 + u * 0.85; lx = -0.6 + u * 0.9;
  }
  L.sh.rotation.x = lerp(L.sh.rotation.x, lx, k); L.sh.rotation.z = lerp(L.sh.rotation.z, lz, k); L.elbow.rotation.x = lerp(L.elbow.rotation.x, le, k);
  const kr = av.throwT > 0 ? 1 : k;
  R.sh.rotation.x = lerp(R.sh.rotation.x, rx, kr); R.sh.rotation.z = lerp(R.sh.rotation.z, rz, k); R.elbow.rotation.x = lerp(R.elbow.rotation.x, re, kr);
  av.torso.rotation.y = lerp(av.torso.rotation.y, twist, kr);
  av.neck.rotation.x = lerp(av.neck.rotation.x, -pitch * 0.5, k);
  av.neck.rotation.y = -av.torso.rotation.y * 0.8; // keep looking forward while twisting
  if (av.hitT > 0) {
    av.hitT -= dt;
    const j = Math.sin((Math.max(0, av.hitT) / 0.35) * Math.PI);
    av.torso.rotation.x = -0.38 * j;
    av.bob.position.z = -0.12 * j;
    if (av.hitHead) av.neck.rotation.x = -pitch * 0.5 - 0.7 * j;
    L.sh.rotation.x += 0.5 * j; L.sh.rotation.z -= 0.4 * j;
    if (av.throwT <= 0) { R.sh.rotation.x += 0.5 * j; R.sh.rotation.z += 0.4 * j; }
  } else { av.torso.rotation.x = lerp(av.torso.rotation.x, 0, k); av.bob.position.z = lerp(av.bob.position.z, 0, k); }
  av.rifle.visible = snipe;
  av.held.visible = !snipe && av.throwT <= 0.05;
}

// Got hit: flinch, and a splat of snow sticks to the face (headshot) or chest, then slides off.
export function hitAvatar(av, head) {
  av.hitT = 0.35; av.hitHead = !!head;
  const holder = head ? av.faceSnow : av.chestSnow;
  const g = new THREE.Group(); holder.add(g);
  const n = head ? 5 : 4;
  for (let i = 0; i < n; i++) {
    const b = new THREE.Mesh(geo.blob, mats.splat);
    const r = (head ? 0.07 : 0.08) + Math.random() * 0.04;
    b.scale.set(r, r, r * 0.55);
    b.position.set((Math.random() - 0.5) * (head ? 0.26 : 0.34), (Math.random() - 0.5) * (head ? 0.2 : 0.26), 0);
    b.rotation.set(Math.random(), Math.random(), Math.random());
    b.userData.v = 0; b.userData.delay = 0.9 + Math.random() * 0.9;
    g.add(b);
  }
  av.splats.push({ g, t: 0 });
  while (av.splats.length > 4) { const o = av.splats.shift(); o.g.parent?.remove(o.g); }
}
function updateSplats(av, dt) {
  for (let i = av.splats.length - 1; i >= 0; i--) {
    const S = av.splats[i]; S.t += dt;
    for (const b of S.g.children) {
      if (S.t < b.userData.delay) continue;
      b.userData.v += dt * 0.35;               // slides slowly, then faster
      b.position.y -= b.userData.v * dt * 1.2;
      b.position.z += dt * 0.02;
      if (S.t > b.userData.delay + 1.2) b.scale.multiplyScalar(1 - dt * 2.5);
    }
    if (S.t > 3.6) { S.g.parent?.remove(S.g); av.splats.splice(i, 1); }
  }
}
