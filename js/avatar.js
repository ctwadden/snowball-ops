// Low-poly teacher in a parka, toque and scarf, with their face photo on the head.
import * as THREE from '../vendor/three.module.js';

const geo = {
  body: new THREE.CylinderGeometry(0.34, 0.42, 0.95, 12),
  hips: new THREE.CylinderGeometry(0.42, 0.36, 0.25, 12),
  leg: new THREE.CylinderGeometry(0.13, 0.12, 0.7, 8),
  boot: new THREE.BoxGeometry(0.24, 0.16, 0.36),
  arm: new THREE.CylinderGeometry(0.1, 0.09, 0.62, 8),
  mitt: new THREE.SphereGeometry(0.12, 10, 8),
  head: new THREE.SphereGeometry(0.3, 20, 14),
  face: new THREE.SphereGeometry(0.303, 24, 16, Math.PI / 2 - 0.72, 1.44, 1.1, 1.3),
  toque: new THREE.SphereGeometry(0.315, 20, 10, 0, Math.PI * 2, 0, 1.12),
  cuff: new THREE.TorusGeometry(0.29, 0.06, 8, 20),
  pom: new THREE.SphereGeometry(0.1, 10, 8),
  scarf: new THREE.TorusGeometry(0.24, 0.08, 8, 18),
  tail: new THREE.BoxGeometry(0.14, 0.42, 0.05),
  ball: new THREE.SphereGeometry(0.13, 12, 10),
  ring: new THREE.RingGeometry(0.5, 0.62, 24),
};
const mats = {
  pants: new THREE.MeshStandardMaterial({ color: 0x2a3140, roughness: 0.9 }),
  boot: new THREE.MeshStandardMaterial({ color: 0x3b2a1f, roughness: 0.8 }),
  snow: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, emissive: 0x223344, emissiveIntensity: 0.15 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.9 }),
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

export function makeAvatar({ name, color, faceImg, verified, sub }) {
  const root = new THREE.Group();
  const rig = new THREE.Group(); rig.rotation.y = Math.PI; root.add(rig); // face toward -z
  const coat = new THREE.MeshStandardMaterial({ color, roughness: 0.75 });
  const coatDark = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.55), roughness: 0.8 });

  const hips = new THREE.Mesh(geo.hips, mats.pants); hips.position.y = 0.78; rig.add(hips);
  const body = new THREE.Mesh(geo.body, coat); body.position.y = 1.15; rig.add(body);
  const zip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.8, 0.02), coatDark); zip.position.set(0, 1.15, 0.39); rig.add(zip);

  const legs = [];
  for (const s of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(0.17 * s, 0.75, 0); rig.add(hip);
    const leg = new THREE.Mesh(geo.leg, mats.pants); leg.position.y = -0.35; hip.add(leg);
    const boot = new THREE.Mesh(geo.boot, mats.boot); boot.position.set(0, -0.7, 0.05); hip.add(boot);
    legs.push(hip);
  }
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(0.45 * s, 1.5, 0); rig.add(sh);
    const arm = new THREE.Mesh(geo.arm, coat); arm.position.y = -0.3; sh.add(arm);
    const mitt = new THREE.Mesh(geo.mitt, coatDark); mitt.position.y = -0.64; sh.add(mitt);
    sh.rotation.z = 0.18 * s;
    arms.push(sh);
  }
  const held = new THREE.Mesh(geo.ball, mats.snow); held.position.y = -0.78; arms[1].add(held);

  const neck = new THREE.Group(); neck.position.y = 1.58; neck.scale.setScalar(1.5); rig.add(neck);
  const head = new THREE.Mesh(geo.head, new THREE.MeshStandardMaterial({ color: 0xf0c8a8, roughness: 0.7 })); head.position.y = 0.2; neck.add(head);
  const faceTex = new THREE.Texture(); faceTex.colorSpace = THREE.SRGBColorSpace;
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.65 });
  const face = new THREE.Mesh(geo.face, faceMat); face.position.y = 0.2; face.rotation.y = 0; neck.add(face);
  const toque = new THREE.Mesh(geo.toque, coat); toque.position.y = 0.24; neck.add(toque);
  const cuff = new THREE.Mesh(geo.cuff, mats.white); cuff.rotation.x = Math.PI / 2; cuff.position.y = 0.335; cuff.scale.set(1.05, 1.05, 0.8); neck.add(cuff);
  const pom = new THREE.Mesh(geo.pom, mats.white); pom.position.y = 0.58; neck.add(pom);
  const scarf = new THREE.Mesh(geo.scarf, coatDark); scarf.rotation.x = Math.PI / 2; scarf.position.y = -0.07; neck.add(scarf);
  const tail = new THREE.Mesh(geo.tail, coatDark); tail.position.set(0.12, -0.2, 0.25); tail.rotation.z = 0.2; neck.add(tail);

  // Ice block shown while frozen.
  const ice = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.6, 1.2), mats.ice); ice.position.y = 1.3; ice.visible = false; root.add(ice);
  // Spawn-protection ring.
  const ring = new THREE.Mesh(geo.ring, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; ring.visible = false; root.add(ring);

  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: tagTexture(name, sub, '#' + new THREE.Color(color).getHexString(), verified), depthTest: false, transparent: true }));
  tag.scale.set(2.2, 0.55, 1); tag.position.y = 2.95; tag.renderOrder = 10; root.add(tag);

  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  ice.castShadow = false; ring.castShadow = false;

  const av = { root, rig, legs, arms, neck, head, held, ice, ring, tag, faceTex, walk: 0, throwT: 0 };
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

// Per-frame animation. speed in m/s, charge 0..1, crouch bool, pitch (radians).
export function animateAvatar(av, dt, { speed = 0, charge = 0, crouch = false, pitch = 0, frozen = false, protect = false }) {
  av.ice.visible = frozen;
  av.ring.visible = protect && !frozen;
  if (protect) av.ring.rotation.z += dt * 2;
  if (frozen) return;
  av.walk += dt * speed * 1.6;
  const sw = Math.sin(av.walk) * Math.min(1, speed / 5) * 0.7;
  av.legs[0].rotation.x = sw; av.legs[1].rotation.x = -sw;
  av.arms[0].rotation.x = -sw * 0.8;
  const target = crouch ? 0.45 : 0;
  av.rig.position.y += (-target - av.rig.position.y) * Math.min(1, dt * 12);
  av.legs.forEach((l) => { l.rotation.x += crouch ? -0.9 : 0; });
  av.neck.rotation.x = -pitch * 0.5;
  if (av.throwT > 0) {
    av.throwT -= dt;
    av.arms[1].rotation.x = 2.4 - (1 - av.throwT / 0.25) * 3.6;
    av.held.visible = false;
  } else {
    av.arms[1].rotation.x = charge > 0 ? 2.2 + charge * 0.6 : sw * 0.8;
    av.held.visible = true;
  }
}
