// Client side: renders the world, runs the local player, shows other players from host snapshots.
import * as THREE from '../vendor/three.module.js';
import { C, TEAMS, MODES, stepBall, throwVelocity, esc } from './shared.js';
import { BOXES, TREES, PILES, FLAG, FLAG_HOMES, MAP, collide, groundAt, nearPile } from './world.js';
import { makeAvatar, animateAvatar, setFace } from './avatar.js';
import { loadImage, safeFaceData, defaultFace } from './face.js';
import { play, initAudio } from './sfx.js';

const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search);

function worldUV(geom, w, h, d, scale) {
  // Make box UVs proportional to real size so textures tile at a constant scale.
  const uv = geom.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) {
    const k = f * 4 + i;
    uv.setXY(k, uv.getX(k) * dims[f][0] / scale, uv.getY(k) * dims[f][1] / scale);
  }
  uv.needsUpdate = true;
}

export class Game {
  constructor({ container, send, me, isHost, quality = 'high', onEvent }) {
    this.container = container; this.send = send; this.me = me; this.isHost = isHost;
    this.onEvent = onEvent || (() => {});
    this.quality = quality;
    this.players = new Map();
    this.balls = new Map();
    this.particles = [];
    this.myId = null;
    this.mode = 'ffa'; this.phase = 'lobby'; this.timeLeft = 0;
    this.pos = new THREE.Vector3(0, 0, 0); this.vel = new THREE.Vector3(); this.yaw = 0; this.pitch = 0;
    this.alive = true; this.crouch = false; this.onGround = true;
    this.ammo = C.AMMO_MAX; this.charge = 0; this.charging = false; this.lastThrow = 0; this.refillAcc = 0;
    this.keys = {}; this.locked = false; this.sens = Number(localStorage.getItem('snowops.sens') || 1);
    this.netAcc = 0; this.localBallSeq = 0; this.warmth = C.WARM_MAX; this.caps = { red: 0, blue: 0 }; this.flagState = null; this.protect = false;
    this.noRender = Q.has('norender');
    this.stats = { snaps: 0, throwsSeen: 0, hitsSeen: 0, jacketsSeen: 0 };
    this._initRenderer();
    this._buildWorld();
    this._initInput();
    this.clock = new THREE.Clock();
    this._loop = this._loop.bind(this);
    this.running = true;
    requestAnimationFrame(this._loop);
    // When the tab is hidden, rAF stops: keep sending our position so we don't look frozen to others.
    this._bg = setInterval(() => { if (document.hidden) this._sendState(true); }, 250);
  }

  destroy() {
    this.running = false; clearInterval(this._bg);
    window.removeEventListener('keydown', this._kd); window.removeEventListener('keyup', this._ku);
    document.removeEventListener('mousemove', this._mm); document.removeEventListener('pointerlockchange', this._plc);
    this.renderer?.dispose(); this.renderer?.domElement.remove();
  }

  // ---------------- rendering setup ----------------
  _initRenderer() {
    const hi = this.quality === 'high';
    this.renderer = new THREE.WebGLRenderer({ antialias: hi, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(hi ? Math.min(devicePixelRatio, 1.5) : 0.8);
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = hi; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xcfe0f2, 45, 150);
    this.camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.05, 400);
    this.scene.add(this.camera);
    this._onResize = () => { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); this.renderer.setSize(innerWidth, innerHeight); };
    window.addEventListener('resize', this._onResize);

    const hemi = new THREE.HemisphereLight(0xdfefff, 0x8fa4bd, 1.25); this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffe2c4, 2.4);
    sun.position.set(-40, 45, 30); sun.castShadow = hi;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 160 });
    sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
    this.scene.add(sun); this.sun = sun;
  }

  _tex(name, repeat = 1) {
    const t = new THREE.TextureLoader().load(`assets/${name}.jpg`, undefined, undefined, () => { /* missing art: keep colour */ });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    return t;
  }

  _buildWorld() {
    const S = this.scene;
    // Sky.
    new THREE.TextureLoader().load('assets/sky.jpg', (t) => {
      t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; S.background = t;
    }, undefined, () => {
      const c = document.createElement('canvas'); c.width = 2; c.height = 256; const g = c.getContext('2d');
      const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5d8fd0'); gr.addColorStop(0.55, '#bcd6f0'); gr.addColorStop(1, '#ffd9b8');
      g.fillStyle = gr; g.fillRect(0, 0, 2, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; S.background = t;
    });

    const M = {
      snow: new THREE.MeshStandardMaterial({ color: 0xffffff, map: this._tex('tex_snow', 1), roughness: 0.9 }),
      brick: new THREE.MeshStandardMaterial({ color: 0xffffff, map: this._tex('tex_brick'), roughness: 0.9 }),
      wood: new THREE.MeshStandardMaterial({ color: 0xffffff, map: this._tex('tex_wood'), roughness: 0.85 }),
      snowblock: new THREE.MeshStandardMaterial({ color: 0xffffff, map: this._tex('tex_snowblock'), roughness: 0.6 }),
      bus: new THREE.MeshStandardMaterial({ color: 0xf5b301, roughness: 0.45, metalness: 0.1 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x1d2128, roughness: 0.8 }),
      green: new THREE.MeshStandardMaterial({ color: 0x2f6b3a, roughness: 0.6, metalness: 0.3 }),
      woodtable: new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.9 }),
      skirt: new THREE.MeshStandardMaterial({ color: 0x5b6470, roughness: 0.9 }),
      glass: new THREE.MeshStandardMaterial({ color: 0x9cc7ef, roughness: 0.1, metalness: 0.4, emissive: 0x1d3c5c, emissiveIntensity: 0.6 }),
      white: new THREE.MeshStandardMaterial({ color: 0xf6f9fc, roughness: 0.85 }),
      pine: new THREE.MeshStandardMaterial({ color: 0x1f4d36, roughness: 0.9 }),
      trunk: new THREE.MeshStandardMaterial({ color: 0x4a3222, roughness: 1 }),
      metal: new THREE.MeshStandardMaterial({ color: 0xb8c2cc, roughness: 0.3, metalness: 0.8 }),
    };
    if (this.quality !== 'high') for (const m of Object.values(M)) if (m.map) m.map.anisotropy = 1;
    this.M = M;

    // Ground.
    const groundTex = this._tex('tex_snow', 26);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 200), new THREE.MeshStandardMaterial({ color: 0xffffff, map: groundTex, roughness: 0.95 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; S.add(ground);
    const asphalt = new THREE.Mesh(new THREE.PlaneGeometry(44, 26), new THREE.MeshStandardMaterial({ color: 0xffffff, map: this._tex('tex_asphalt', 4), roughness: 0.95 }));
    asphalt.rotation.x = -Math.PI / 2; asphalt.position.set(10, 0.012, 0); asphalt.receiveShadow = true; S.add(asphalt);

    for (const b of BOXES) {
      if (b.hidden || b.m === 'none') continue;
      const g = new THREE.BoxGeometry(b.w, b.h, b.d);
      const scale = b.m === 'brick' ? 3 : b.m === 'wood' ? 2.5 : 1.6;
      worldUV(g, b.w, b.h, b.d, scale);
      const mesh = new THREE.Mesh(g, M[b.m] || M.white);
      mesh.position.set(b.x, b.y0 + b.h / 2, b.z); mesh.castShadow = mesh.receiveShadow = true;
      S.add(mesh);
      if (b.m === 'snowblock' || b.kind === 'school' || b.kind === 'portable' || b.kind === 'bus') {
        // Snow cap on top.
        const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.12, 0.16, b.d + 0.12), M.white);
        cap.position.set(b.x, b.top + 0.06, b.z); cap.receiveShadow = true; cap.castShadow = true; S.add(cap);
      }
    }
    this._buildSchoolDetails(); this._buildBus(); this._buildPortable(); this._buildTrees(); this._buildPiles(); this._buildFlag(); this._buildBanks();
    this._buildSnowfall();
    this._buildCtfFlags();

    // First-person arm + snowball.
    const arm = new THREE.Group();
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.6, 10), new THREE.MeshStandardMaterial({ color: this.me.color || 0x2f8cff, roughness: 0.75 }));
    sleeve.rotation.x = Math.PI / 2 - 0.3; sleeve.position.set(0, -0.05, 0.25);
    const mitt = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshStandardMaterial({ color: 0x223044, roughness: 0.9 }));
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, emissive: 0x335577, emissiveIntensity: 0.18 }));
    ball.position.set(0, 0.06, -0.05);
    arm.add(sleeve, mitt, ball); arm.scale.setScalar(0.55); arm.position.set(0.3, -0.3, -0.62);
    this.camera.add(arm); this.fpArm = arm; this.fpBall = ball; this.fpSleeve = sleeve;

    this.ballGeo = new THREE.SphereGeometry(C.BALL_R, 12, 10);
    this.ballMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, emissive: 0x6688aa, emissiveIntensity: 0.25 });
    this.partGeo = new THREE.BufferGeometry();
  }

  _buildSchoolDetails() {
    const S = this.scene, M = this.M;
    // Windows along the school front (z = -28) and gym.
    const win = new THREE.BoxGeometry(2.4, 1.6, 0.08);
    for (let x = -38; x <= 38; x += 4.2) {
      if (Math.abs(x) < 3) continue;
      for (const y of [2.4, 6.2]) {
        if (x < -20 && y < 5) continue; // gym in front
        const w = new THREE.Mesh(win, M.glass); w.position.set(x, y, -27.96); S.add(w);
        const sill = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 0.25), M.white); sill.position.set(x, y - 0.86, -27.85); S.add(sill);
      }
    }
    // Front doors + canopy.
    const door = new THREE.Mesh(new THREE.BoxGeometry(4, 2.8, 0.1), M.glass); door.position.set(0, 1.4, -27.95); S.add(door);
    const can = new THREE.Mesh(new THREE.BoxGeometry(7, 0.3, 3), M.skirt); can.position.set(0, 3.4, -26.6); can.castShadow = true; S.add(can);
    const canSnow = new THREE.Mesh(new THREE.BoxGeometry(7.1, 0.14, 3.1), M.white); canSnow.position.set(0, 3.6, -26.6); S.add(canSnow);
    // Sign.
    const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const g = c.getContext('2d');
    g.fillStyle = '#163a63'; g.fillRect(0, 0, 1024, 160); g.fillStyle = '#fff'; g.font = '800 86px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('SNOWBALL  OPS', 512, 84);
    const st = new THREE.CanvasTexture(c); st.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.4), new THREE.MeshStandardMaterial({ map: st, roughness: 0.6 }));
    sign.position.set(0, 4.7, -27.93); S.add(sign);
    // Gym windows high.
    for (let x = -37; x <= -23; x += 3.5) { const w = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1, 0.08), M.glass); w.position.set(x, 5.6, -19.96); S.add(w); }
  }

  _buildBus() {
    const S = this.scene, M = this.M; const bx = 10, bz = 4;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 7; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.8, 0.05), M.glass); w.position.set(bx - 4.5 + i * 1.45, 2.65, bz + side * 1.37); S.add(w); }
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.1, 0.04), M.dark); stripe.position.set(bx, 1.7, bz + side * 1.37); S.add(stripe);
      const stripe2 = stripe.clone(); stripe2.position.y = 1.35; S.add(stripe2);
      for (const wx of [-3.8, 3.4]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.35, 16), M.dark); wheel.rotation.x = Math.PI / 2; wheel.position.set(bx + wx, 0.55, bz + side * 1.2); wheel.castShadow = true; S.add(wheel);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.37, 10), M.metal); hub.rotation.x = Math.PI / 2; hub.position.copy(wheel.position); S.add(hub);
      }
    }
    const wind = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1, 2.2), M.glass); wind.position.set(bx + 6.01, 2.6, bz); S.add(wind);
    const rear = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.9, 1.8), M.glass); rear.position.set(bx - 6.01, 2.6, bz); S.add(rear);
    const stop = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 8), new THREE.MeshStandardMaterial({ color: 0xd22, roughness: 0.5 }));
    stop.rotation.x = Math.PI / 2; stop.position.set(bx + 3.5, 2.0, bz - 1.42); S.add(stop);
    for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshStandardMaterial({ color: 0xfff3c0, emissive: 0xffe08a, emissiveIntensity: 1.5 })); l.position.set(bx + 6.02, 1.3, bz + s * 0.9); S.add(l); }
  }

  _buildPortable() {
    const S = this.scene, M = this.M; const px = -26, pz = 14;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.25, 7.8), M.skirt); roof.position.set(px, 3.95, pz); roof.castShadow = true; S.add(roof);
    const rs = new THREE.Mesh(new THREE.BoxGeometry(12.9, 0.2, 7.9), M.white); rs.position.set(px, 4.15, pz); S.add(rs);
    for (const x of [-3.5, 0, 3.5]) { const w = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 0.06), M.glass); w.position.set(px + x, 2.4, pz + 3.52); S.add(w); const w2 = w.clone(); w2.position.z = pz - 3.52; S.add(w2); }
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.1, 0.06), new THREE.MeshStandardMaterial({ color: 0x7a2e2e, roughness: 0.7 })); door.position.set(px, 1.5, pz + 3.53); S.add(door);
    const num = document.createElement('canvas'); num.width = 128; num.height = 64; const g = num.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#123'; g.font = '700 40px system-ui'; g.textAlign = 'center'; g.fillText('P-4', 64, 46);
    const nt = new THREE.CanvasTexture(num); nt.colorSpace = THREE.SRGBColorSpace;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.4), new THREE.MeshBasicMaterial({ map: nt })); plate.position.set(px, 2.9, pz + 3.56); S.add(plate);
  }

  _buildTrees() {
    const S = this.scene, M = this.M;
    for (const [x, z] of TREES) {
      const g = new THREE.Group(); g.position.set(x, 0, z);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 1.6, 8), M.trunk); trunk.position.y = 0.8; g.add(trunk);
      const tiers = [[2.4, 2.6, 2.4], [1.9, 2.2, 3.9], [1.3, 1.9, 5.3], [0.7, 1.4, 6.5]];
      for (const [r, h, y] of tiers) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), M.pine); cone.position.y = y; g.add(cone);
        const snow = new THREE.Mesh(new THREE.ConeGeometry(r * 0.75, h * 0.45, 10), M.white); snow.position.y = y + h * 0.3; g.add(snow);
      }
      g.rotation.y = Math.random() * 6; g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      S.add(g);
    }
  }

  _buildPiles() {
    const S = this.scene, M = this.M;
    this.pileRings = [];
    for (const [x, z] of PILES) {
      const mound = new THREE.Mesh(new THREE.SphereGeometry(1.3, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.white);
      mound.scale.set(1, 0.55, 1); mound.position.set(x, 0, z); mound.castShadow = mound.receiveShadow = true; S.add(mound);
      for (let i = 0; i < 4; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), M.white);
        b.position.set(x + Math.cos(i * 1.7) * 1.4, 0.14, z + Math.sin(i * 1.7) * 1.4); b.castShadow = true; S.add(b);
      }
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.35, 40), new THREE.MeshBasicMaterial({ color: 0x6fc3ff, transparent: true, opacity: 0.55 }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.03, z); S.add(ring); this.pileRings.push(ring);
    }
  }

  _buildFlag() {
    const S = this.scene, M = this.M;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 9, 8), M.metal); pole.position.set(FLAG[0], 4.5, FLAG[1]); pole.castShadow = true; S.add(pole);
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#e8483f'; g.fillRect(0, 0, 64, 128); g.fillRect(192, 0, 64, 128); g.fillStyle = '#fff'; g.fillRect(64, 0, 128, 128);
    g.strokeStyle = '#2f8cff'; g.lineWidth = 7; g.lineCap = 'round';
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(128, 64); g.lineTo(128 + Math.cos(a) * 44, 64 + Math.sin(a) * 44); g.stroke(); }
    const ft = new THREE.CanvasTexture(c); ft.colorSpace = THREE.SRGBColorSpace;
    const geo = new THREE.PlaneGeometry(2.6, 1.3, 16, 4); geo.translate(1.3, 0, 0);
    this.flag = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: ft, side: THREE.DoubleSide, roughness: 0.8 }));
    this.flag.position.set(FLAG[0] + 0.08, 8.2, FLAG[1]); this.flag.castShadow = true; S.add(this.flag);
    this.flagBase = geo.attributes.position.array.slice();
  }

  _buildCtfFlags() {
    this.ctf = {};
    for (const tm of ['red', 'blue']) {
      const col = TEAMS[tm].color;
      const g = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), this.M.metal); pole.position.y = 1.3; g.add(pole);
      const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.75, 8, 2), new THREE.MeshStandardMaterial({ color: col, side: THREE.DoubleSide, roughness: 0.7, emissive: col, emissiveIntensity: 0.35 }));
      cloth.geometry.translate(0.6, 0, 0); cloth.position.set(0.03, 2.2, 0); g.add(cloth);
      const glow = new THREE.PointLight(col, 4, 7); glow.position.y = 2; g.add(glow);
      g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
      const [hx, hz] = FLAG_HOMES[tm];
      const base = new THREE.Mesh(new THREE.RingGeometry(C.FLAG_SCORE - 0.25, C.FLAG_SCORE, 48), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.6 }));
      base.rotation.x = -Math.PI / 2; base.position.set(hx, 0.04, hz);
      g.position.set(hx, 0, hz);
      this.scene.add(g, base);
      this.ctf[tm] = { g, cloth, base, base0: cloth.geometry.attributes.position.array.slice() };
    }
  }

  _updateCtfFlags(now) {
    const on = this.mode === 'ctf';
    let banner = '';
    for (const tm of ['red', 'blue']) {
      const F = this.ctf[tm];
      F.g.visible = F.base.visible = on;
      if (!on) continue;
      const st = this.flagState && this.flagState.find((f) => f[0] === tm);
      if (st) {
        const [, x, y, z, carrier, home] = st;
        if (carrier && carrier === this.myId) { F.g.visible = false; banner = `🚩 You have the ${TEAMS[tm].name} flag! Run it back to your base ring!`; }
        else if (carrier && this.players.get(carrier)) { const c = this.players.get(carrier); F.g.position.set(c.cur.x, c.cur.y + 0.9, c.cur.z); F.g.rotation.y = c.av.root.rotation.y + Math.PI; }
        else { F.g.position.set(x, y, z); F.g.rotation.y = now * 0.6; }
        if (this.selfInfo?.team === tm && !home) banner = banner || (carrier ? `⚠️ Your flag was taken! Freeze the carrier!` : `⚠️ Your flag is on the ground: touch it to return it!`);
      }
      const pa = F.cloth.geometry.attributes.position; const b0 = F.base0;
      for (let i = 0; i < pa.count; i++) { const x = b0[i * 3]; pa.array[i * 3 + 2] = Math.sin(x * 4 - now * 6) * 0.1 * x; }
      pa.needsUpdate = true;
      F.base.material.opacity = 0.35 + Math.sin(now * 3) * 0.2;
    }
    const el = $('flag-banner'); el.textContent = banner; el.classList.toggle('hidden', !banner);
  }

  _buildBanks() {
    const S = this.scene, M = this.M;
    const bank = new THREE.SphereGeometry(1, 14, 8);
    const put = (x, z, sx, sz) => { const m = new THREE.Mesh(bank, M.white); m.scale.set(sx, 1.6, sz); m.position.set(x, -0.2, z); m.receiveShadow = true; S.add(m); };
    for (let x = MAP.minX; x <= MAP.maxX; x += 5) put(x + Math.random(), MAP.maxZ + 1.5, 3.4, 2.2);
    for (let z = -26; z <= MAP.maxZ; z += 5) { put(MAP.minX - 1.5, z + Math.random(), 2.2, 3.4); put(MAP.maxX + 1.5, z + Math.random(), 2.2, 3.4); }
    // Distant trees ring for depth.
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2, r = 85 + Math.random() * 20;
      const t = new THREE.Mesh(new THREE.ConeGeometry(3 + Math.random() * 2, 12 + Math.random() * 6, 7), this.M.pine);
      t.position.set(Math.cos(a) * r, 6, Math.sin(a) * r); S.add(t);
    }
  }

  _buildSnowfall() {
    const n = this.quality === 'high' ? 4000 : 1200;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 80; pos[i * 3 + 1] = Math.random() * 30; pos[i * 3 + 2] = (Math.random() - 0.5) * 80; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
    const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
    this.flakeTex = new THREE.CanvasTexture(c);
    this.snow = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.12, map: this.flakeTex, transparent: true, depthWrite: false, opacity: 0.9 }));
    this.scene.add(this.snow);
  }

  // ---------------- input ----------------
  _initInput() {
    const el = this.renderer.domElement;
    this._kd = (e) => {
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      this.keys[e.code] = true;
      if (e.code === 'Tab') { e.preventDefault(); $('scoreboard').classList.add('show'); this.renderScoreboard(); }
      if (e.code === 'Space') e.preventDefault();
      if (e.code === 'KeyF' && !e.repeat) this.meleeAttack();
    };
    this._ku = (e) => { this.keys[e.code] = false; if (e.code === 'Tab') { e.preventDefault(); if (this.phase !== 'end') $('scoreboard').classList.remove('show'); } };
    this._mm = (e) => {
      if (!this.locked) return;
      this.yaw -= e.movementX * 0.0022 * this.sens;
      this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - e.movementY * 0.0022 * this.sens));
    };
    this._plc = () => {
      this.locked = document.pointerLockElement === el;
      this.onEvent('lock', this.locked);
      if (!this.locked) this.charging = false;
    };
    window.addEventListener('keydown', this._kd); window.addEventListener('keyup', this._ku);
    document.addEventListener('mousemove', this._mm); document.addEventListener('pointerlockchange', this._plc);
    el.addEventListener('mousedown', (e) => {
      initAudio();
      if (!this.locked) { this.lock(); return; }
      if (e.button === 0) this.startCharge();
      if (e.button === 2) this.meleeAttack();
    });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mouseup', (e) => { if (e.button === 0 && this.charging) this.release(); });
  }
  lock() { const p = this.renderer.domElement.requestPointerLock?.(); if (p && p.catch) p.catch(() => {}); }

  startCharge() {
    if (!this.alive || this.phase === 'end') return;
    if (this.ammo < 1) { play('empty'); this.flashAmmo(); return; }
    if (performance.now() / 1000 - this.lastThrow < C.THROW_COOLDOWN) return;
    this.charging = true; this.charge = 0;
  }
  release() {
    this.charging = false;
    if (!this.alive || this.ammo < 1) { this.charge = 0; return; }
    this.throwBall(this.yaw, this.pitch, Math.max(0.15, this.charge));
    this.charge = 0;
  }
  throwBall(yaw, pitch, charge) {
    this.lastThrow = performance.now() / 1000;
    this.ammo--;
    const eye = this.eyePos();
    const fwd = new THREE.Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const o = eye.clone().addScaledVector(fwd, 0.45).addScaledVector(right, 0.22).add(new THREE.Vector3(0, -0.12, 0));
    const v = throwVelocity(yaw, pitch, charge);
    // Add a bit of our own running speed.
    v[0] += this.vel.x * 0.4; v[2] += this.vel.z * 0.4;
    const oa = [+o.x.toFixed(3), +o.y.toFixed(3), +o.z.toFixed(3)], va = v.map((n) => +n.toFixed(3));
    this.addBall('L' + this.localBallSeq++, this.myId, oa, va);
    this.send({ t: 'th', o: oa, v: va });
    this.fpThrowT = 0.25;
    play('throw');
    this.updateHud();
  }
  flashAmmo() { const a = $('ammo'); a.classList.remove('flash'); void a.offsetWidth; a.classList.add('flash'); }

  eyePos() { return new THREE.Vector3(this.pos.x, this.pos.y + (this.crouch ? C.EYE_CROUCH : C.EYE), this.pos.z); }

  // ---------------- network messages ----------------
  async onMessage(msg) {
    const name = (id) => (id === this.myId ? this.me.name : this.players.get(id)?.info.name) || '?';
    const tag = (id) => `<b style="color:${this.cssColor(id)}">${esc(name(id))}</b>`;
    switch (msg.t) {
      case 'welcome':
        this.myId = msg.you; this.mode = msg.mode; this.phase = msg.phase; this.timeLeft = msg.tl; this.caps = msg.caps || { red: 0, blue: 0 };
        for (const p of msg.roster) await this.addPlayer(p);
        this.pos.set(msg.spawn[0], msg.spawn[1], msg.spawn[2]); this.yaw = msg.spawn[3]; this.alive = true;
        this.applyMyColor();
        this.onEvent('welcome', msg);
        this.updateHud();
        break;
      case 'join': await this.addPlayer(msg.p); this.onEvent('roster'); break;
      case 'leave': this.removePlayer(msg.id); this.onEvent('roster'); break;
      case 'roster':
        this.mode = msg.mode;
        for (const p of msg.roster) { const q = this.players.get(p.id); if (q) { Object.assign(q.info, p); this.recolor(q); } else await this.addPlayer(p); }
        this.applyMyColor(); this.onEvent('roster'); this.updateHud();
        break;
      case 'snap':
        this.stats.snaps++;
        this.timeLeft = msg.tl; if (msg.ph && msg.ph !== this.phase) this.phase = msg.ph;
        for (const [id, x, y, z, ry, rx, fl, ch, w] of msg.ps) {
          if (id === this.myId) { this.protect = !!(fl & 4); this.warmth = w; continue; }
          const p = this.players.get(id); if (!p) continue;
          p.tgt.set(x, y, z); p.ry = ry; p.rx = rx; p.alive = !!(fl & 1); p.crouch = !!(fl & 2); p.protect = !!(fl & 4); p.charge = ch / 9; p.warmth = w;
          if (!p.seen) { p.cur.copy(p.tgt); p.seen = true; }
        }
        this.flagState = msg.fl || null;
        break;
      case 'th':
        this.stats.throwsSeen++;
        if (msg.by === this.myId) break;
        this.addBall('H' + msg.id, msg.by, msg.o, msg.v);
        { const p = this.players.get(msg.by); if (p) { p.av.throwT = 0.25; this.play3d('throw', p.cur); } }
        break;
      case 'hit': {
        this.stats.hitsSeen++;
        this.applyScores(msg.s);
        this.burst(msg.at, 26);
        this.removeBallNear(msg.at);
        const v = this.players.get(msg.v);
        if (msg.fz) this.addFeed(`${tag(msg.by)} <span class="fz">❄ froze ❄</span> ${tag(msg.v)}${msg.head ? ' <span class="hs">HEADSHOT</span>' : ''}`);
        if (msg.v === this.myId) {
          if (msg.fz) this.becomeFrozen(name(msg.by), msg.head ? 'HEADSHOT' : '');
          else if (msg.pile) play('splat');
          else { play('splat'); this.onEvent('chilled'); }
        } else {
          if (v && msg.fz) v.alive = false;
          this.play3d('splat', v?.cur);
        }
        if (msg.by === this.myId) { play('hit'); this.hitMarker(msg.head || msg.fz); }
        this.updateHud();
        break;
      }
      case 'mel': {
        this.stats.jacketsSeen++;
        this.applyScores(msg.s);
        this.addFeed(`${tag(msg.by)} put snow down ${tag(msg.v)}’s jacket! <span class="fz">🥶</span>`);
        const v = this.players.get(msg.v), by = this.players.get(msg.by);
        if (by) by.av.throwT = 0.25;
        if (msg.v === this.myId) { play('jacket'); this.becomeFrozen(name(msg.by), 'SNOW DOWN YOUR JACKET'); }
        else { if (v) { v.alive = false; this.burst([v.cur.x, v.cur.y + 1.6, v.cur.z], 30); } this.play3d('jacket', v?.cur); }
        if (msg.by === this.myId) this.hitMarker(true);
        this.updateHud();
        break;
      }
      case 'whiff': play('empty'); break;
      case 'face': {
        const p = this.players.get(msg.id); const f = safeFaceData(msg.face);
        if (!p || !f) break;
        p.info.face = f;
        const img = await loadImage(f).catch(() => null);
        if (img) { p.img = img; setFace(p.av, img); }
        break;
      }
      case 'thaw':
        if (msg.id === this.myId) { this.alive = true; this.onEvent('thawed'); play('pickup'); }
        else { const p = this.players.get(msg.id); if (p) p.alive = true; }
        break;
      case 'flag': {
        const tm = TEAMS[msg.team];
        const mine = this.selfInfo?.team === msg.team;
        const flagName = `<b style="color:${tm.css}">${tm.name} flag</b>`;
        if (msg.ev === 'take') { this.addFeed(`${tag(msg.by)} grabbed the ${flagName}!`); play(mine ? 'frozen' : 'jingle', 0.7); }
        if (msg.ev === 'drop') this.addFeed(`${flagName} dropped!`);
        if (msg.ev === 'return') { this.addFeed(`${flagName} returned to base`); play('pickup'); }
        if (msg.ev === 'cap') { this.caps = msg.caps; this.applyScores(msg.s); this.addFeed(`${tag(msg.by)} <span class="hs">CAPTURED</span> the ${flagName}!`); play('horn'); this.onEvent('cap', msg); }
        this.updateHud();
        break;
      }
      case 'poof': this.burst(msg.at, 10); this.removeBallNear(msg.at); break;
      case 'spawn':
        if (msg.id === this.myId) {
          this.pos.set(msg.p[0], msg.p[1], msg.p[2]); this.yaw = msg.p[3]; this.pitch = 0; this.vel.set(0, 0, 0);
          this.alive = true; this.ammo = C.AMMO_MAX; this.warmth = C.WARM_MAX; this.onEvent('thawed'); this.updateHud();
        } else { const p = this.players.get(msg.id); if (p) { p.tgt.set(msg.p[0], msg.p[1], msg.p[2]); p.cur.copy(p.tgt); p.alive = true; } }
        break;
      case 'phase':
        this.phase = msg.phase; this.mode = msg.mode; this.timeLeft = msg.tl; if (msg.caps) this.caps = msg.caps;
        for (const p of msg.roster) { const q = this.players.get(p.id); if (q) { Object.assign(q.info, p); this.recolor(q); } else if (p.id === this.myId) this.selfInfo = p; }
        this.applyMyColor();
        if (msg.phase === 'play') { this.ammo = C.AMMO_MAX; this.balls.forEach((b) => this.scene.remove(b.mesh)); this.balls.clear(); play('horn'); }
        if (msg.phase === 'end') { play('horn'); }
        this.onEvent('phase', msg); this.updateHud();
        break;
      case 'feed': this.addFeed(esc(msg.text)); break;
      case 'full': this.onEvent('error', 'That game is full.'); break;
      case 'denied': this.onEvent('error', 'This game is for school Google accounts only. Sign in with Google.'); break;
    }
  }

  becomeFrozen(byName, how) {
    this.alive = false; this.charging = false; this.charge = 0; this.vel.set(0, 0, 0);
    play('frozen'); this.onEvent('frozen', { by: byName, how });
  }

  isEnemy(info) {
    if (!info) return false;
    if (!MODES[this.mode]?.teams) return true;
    return !this.selfInfo?.team || info.team !== this.selfInfo.team;
  }

  // Enemy close enough (and in front) for snow down the jacket.
  meleeTarget() {
    if (!this.alive) return null;
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    let best = null, bd = Infinity;
    for (const p of this.players.values()) {
      if (!p.alive || p.protect || !this.isEnemy(p.info)) continue;
      const dx = p.cur.x - this.pos.x, dz = p.cur.z - this.pos.z, d = Math.hypot(dx, dz);
      if (d > C.MELEE_RANGE || Math.abs(p.cur.y - this.pos.y) > 1.4) continue;
      if (d > 0.5 && (dx * fx + dz * fz) / d < 0.45) continue;
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }
  meleeAttack() {
    const now = performance.now() / 1000;
    if (!this.alive || this.phase === 'end' || now - (this.lastMelee || 0) < C.MELEE_COOLDOWN) return;
    this.lastMelee = now; this.fpLungeT = 0.3;
    this.send({ t: 'mel' });
  }

  cssColor(id) {
    const info = id === this.myId ? this.myInfo() : this.players.get(id)?.info;
    return info ? '#' + new THREE.Color(info.color).getHexString() : '#fff';
  }
  myInfo() { return this.selfInfo || { name: this.me.name, color: this.me.color || 0x2f8cff }; }

  async addPlayer(info) {
    if (info.id === this.myId) { this.selfInfo = info; return; }
    if (this.players.has(info.id)) return;
    const img = await loadImage(safeFaceData(info.face) || defaultFace(3)).catch(() => null);
    const sub = info.isBot ? 'bot' : (info.verified ? '@' + info.dom : '');
    const av = makeAvatar({ name: info.name, color: info.color, faceImg: img, verified: info.verified, sub });
    this.scene.add(av.root);
    const p = { info, av, img, cur: new THREE.Vector3(0, -50, 0), tgt: new THREE.Vector3(0, -50, 0), ry: 0, rx: 0, alive: true, crouch: false, protect: false, charge: 0, seen: false, lastPos: new THREE.Vector3() };
    this.players.set(info.id, p);
  }
  recolor(p) {
    // Rebuild avatar if its colour changed (team switch).
    if (p.av.root.userData.color === p.info.color) return;
    this.scene.remove(p.av.root);
    const sub = p.info.isBot ? 'bot' : (p.info.verified ? '@' + p.info.dom : '');
    p.av = makeAvatar({ name: p.info.name, color: p.info.color, faceImg: p.img, verified: p.info.verified, sub });
    p.av.root.userData.color = p.info.color; this.scene.add(p.av.root);
  }
  applyMyColor() {
    const roster = this.selfInfo; if (!roster) return;
    this.fpSleeve.material.color.setHex(roster.color);
  }
  removePlayer(id) { const p = this.players.get(id); if (!p) return; this.scene.remove(p.av.root); this.players.delete(id); }

  applyScores(list) {
    if (!list) return;
    for (const [id, h, o, f, c] of list) {
      const info = id === this.myId ? this.selfInfo : this.players.get(id)?.info;
      if (info) Object.assign(info, { hits: h, outs: o, freezes: f, caps: c });
    }
  }

  addBall(key, by, o, v) {
    const mesh = new THREE.Mesh(this.ballGeo, this.ballMat); mesh.castShadow = true;
    mesh.position.set(o[0], o[1], o[2]); this.scene.add(mesh);
    this.balls.set(key, { by, p: o.slice(), v: v.slice(), life: 0, mesh });
  }
  removeBallNear(at) {
    if (!at) return;
    let best = null, bd = 4;
    for (const [k, b] of this.balls) { const d = (b.p[0] - at[0]) ** 2 + (b.p[1] - at[1]) ** 2 + (b.p[2] - at[2]) ** 2; if (d < bd) { bd = d; best = k; } }
    if (best) { this.scene.remove(this.balls.get(best).mesh); this.balls.delete(best); }
  }

  burst(at, n = 18) {
    if (!at || this.noRender) return;
    const pos = new Float32Array(n * 3), vel = [];
    for (let i = 0; i < n; i++) {
      pos.set(at, i * 3);
      vel.push([(Math.random() - 0.5) * 6, Math.random() * 5 + 1, (Math.random() - 0.5) * 6]);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.22, map: this.flakeTex, transparent: true, depthWrite: false }));
    this.scene.add(pts); this.particles.push({ pts, vel, life: 0.7 });
  }

  play3d(kind, at) {
    if (!at) return;
    const d = at.distanceTo(this.pos);
    play(kind, Math.max(0, 1 - d / 45) * 0.8);
  }

  hitMarker(head) {
    const h = $('hitmarker'); h.classList.toggle('head', !!head); h.classList.remove('on'); void h.offsetWidth; h.classList.add('on');
  }
  addFeed(html) {
    const f = $('feed'); const d = document.createElement('div'); d.innerHTML = html; f.prepend(d);
    while (f.children.length > 5) f.lastChild.remove();
    setTimeout(() => d.classList.add('fade'), 5000); setTimeout(() => d.remove(), 6000);
  }

  // ---------------- HUD ----------------
  rows() {
    const rows = [];
    const mk = (id, info, extra) => ({ id, name: info.name, color: info.color, team: info.team, hits: info.hits || 0, outs: info.outs || 0, freezes: info.freezes || 0, caps: info.caps || 0, verified: info.verified, face: info.face, isBot: info.isBot, ...extra });
    if (this.selfInfo) rows.push(mk(this.myId, this.selfInfo, { me: true, face: this.me.face, verified: this.me.verified }));
    for (const [id, p] of this.players) rows.push(mk(id, p.info, {}));
    rows.sort((a, b) => b.caps - a.caps || b.freezes - a.freezes || b.hits - a.hits || a.outs - b.outs);
    return rows;
  }
  teamTotals(rows) {
    const t = { red: 0, blue: 0 };
    for (const x of rows) if (x.team) t[x.team] += x.freezes;
    return t;
  }
  updateHud() {
    const a = $('ammo');
    if (a) a.innerHTML = Array.from({ length: C.AMMO_MAX }, (_, i) => `<i class="${i < Math.floor(this.ammo) ? 'full' : ''}"></i>`).join('');
    const t = Math.max(0, Math.round(this.timeLeft));
    $('timer').textContent = this.phase === 'play' ? `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}` : this.phase === 'lobby' ? 'WARM-UP' : 'ROUND OVER';
    const rows = this.rows();
    const R = TEAMS.red, B = TEAMS.blue;
    if (this.mode === 'ctf') {
      const c = this.caps || { red: 0, blue: 0 };
      $('mini').innerHTML = `<div class="mode">Capture the Flag · first to ${C.CTF_CAPS}</div><span style="color:${R.css}">${R.name} ${c.red}</span> · <span style="color:${B.css}">${c.blue} ${B.name}</span>`;
    } else if (this.mode === 'teams') {
      const tt = this.teamTotals(rows);
      $('mini').innerHTML = `<div class="mode">Team Freeze</div><span style="color:${R.css}">${R.name} ${tt.red}</span> · <span style="color:${B.css}">${tt.blue} ${B.name}</span>`;
    } else {
      $('mini').innerHTML = `<div class="mode">Free-for-all · freezes</div>` + rows.slice(0, 3).map((x, i) => `<div class="${x.me ? 'me' : ''}">${i + 1}. ${esc(x.name)} <b>${x.freezes}</b></div>`).join('');
    }
    const w = Math.max(0, Math.min(100, this.warmth ?? 100));
    const wb = $('warmth'); wb.style.setProperty('--w', w / 100); wb.classList.toggle('cold', w < 45); wb.classList.toggle('frozen', !this.alive);
    $('warmth-n').textContent = this.alive ? `${Math.round(w)}%` : 'FROZEN';
    if ($('scoreboard').classList.contains('show')) this.renderScoreboard();
  }
  renderScoreboard() {
    const rows = this.rows();
    const ctf = this.mode === 'ctf';
    const head = `<tr><th>#</th><th>Player</th>${ctf ? '<th>Caps</th>' : ''}<th>Freezes</th><th>Hits</th><th>Frozen</th></tr>`;
    const row = (x, i) => `<tr class="${x.me ? 'me' : ''}"><td>${i + 1}</td><td><img src="${safeFaceData(x.face) || ''}" alt=""><span style="color:#${new THREE.Color(x.color).getHexString()}">●</span> ${esc(x.name)}${x.verified ? ' <span class="ver" title="Signed in with school Google">✓</span>' : ''}${x.isBot ? ' <span class="bot">BOT</span>' : ''}</td>${ctf ? `<td>${x.caps}</td>` : ''}<td>${x.freezes}</td><td>${x.hits}</td><td>${x.outs}</td></tr>`;
    let html = '';
    if (MODES[this.mode]?.teams) {
      const tt = ctf ? (this.caps || { red: 0, blue: 0 }) : this.teamTotals(rows);
      for (const tm of ['red', 'blue']) {
        const rs = rows.filter((x) => x.team === tm);
        html += `<h3 style="color:${TEAMS[tm].css}">${TEAMS[tm].name} — ${tt[tm]} ${ctf ? 'captures' : 'freezes'}</h3><table>${head}${rs.map(row).join('')}</table>`;
      }
    } else html = `<table>${head}${rows.map(row).join('')}</table>`;
    $('sb-body').innerHTML = html;
  }

  // ---------------- main loop ----------------
  _loop() {
    if (!this.running) return;
    requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, this.clock.getDelta());
    this.update(dt);
    if (!this.noRender) this.renderer.render(this.scene, this.camera);
  }

  update(dt) {
    const now = performance.now() / 1000;
    this.updateLocal(dt, now);
    // Balls.
    for (const [k, b] of this.balls) {
      const hit = stepBall(b, dt);
      b.mesh.position.set(b.p[0], b.p[1], b.p[2]);
      // Local visual hit test vs avatars (the host decides the real hit).
      if (hit) { if (hit.type === 'world') { this.burst(b.p, 12); this.play3d('splat', new THREE.Vector3(...b.p)); } this.scene.remove(b.mesh); this.balls.delete(k); }
    }
    // Particles.
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const P = this.particles[i]; P.life -= dt;
      const arr = P.pts.geometry.attributes.position.array;
      P.vel.forEach((v, j) => { v[1] -= 12 * dt; arr[j * 3] += v[0] * dt; arr[j * 3 + 1] = Math.max(0.03, arr[j * 3 + 1] + v[1] * dt); arr[j * 3 + 2] += v[2] * dt; });
      P.pts.geometry.attributes.position.needsUpdate = true; P.pts.material.opacity = Math.max(0, P.life / 0.7);
      if (P.life <= 0) { this.scene.remove(P.pts); P.pts.geometry.dispose(); this.particles.splice(i, 1); }
    }
    // Remote players.
    for (const p of this.players.values()) {
      const k = Math.min(1, dt * 12);
      const before = p.cur.clone();
      if (p.tgt.distanceTo(p.cur) > 8) p.cur.copy(p.tgt); else p.cur.lerp(p.tgt, k);
      p.av.root.position.copy(p.cur);
      let d = p.ry - p.av.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
      p.av.root.rotation.y += d * Math.min(1, dt * 14);
      const spd = before.distanceTo(p.cur) / Math.max(dt, 1e-3);
      animateAvatar(p.av, dt, { speed: spd, charge: p.charge, crouch: p.crouch, pitch: p.rx, frozen: !p.alive, protect: p.protect });
    }
    // Ambient: snow, flag, pile rings.
    if (!this.noRender) {
      const arr = this.snow.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] -= dt * (1.2 + (i % 7) * 0.12); arr[i] += Math.sin(now + i) * dt * 0.3;
        if (arr[i + 1] < 0) { arr[i + 1] = 28; arr[i] = this.pos.x + (Math.random() - 0.5) * 80; arr[i + 2] = this.pos.z + (Math.random() - 0.5) * 80; }
      }
      this.snow.geometry.attributes.position.needsUpdate = true;
      const fp = this.flag.geometry.attributes.position, base = this.flagBase;
      for (let i = 0; i < fp.count; i++) { const x = base[i * 3]; fp.array[i * 3 + 2] = Math.sin(x * 2.2 - now * 4) * 0.12 * x; }
      fp.needsUpdate = true;
      this.pileRings.forEach((r, i) => { r.material.opacity = 0.35 + Math.sin(now * 2.5 + i) * 0.2; });
    }
    if (!this.noRender) this._updateCtfFlags(now);
    // Snow-down-the-jacket prompt.
    const mt = this.meleeTarget();
    const mh = $('melee-hint');
    if (mt) { mh.innerHTML = `<b>F</b> / right-click: snow down ${esc(mt.info.name)}’s jacket!`; mh.classList.remove('hidden'); } else mh.classList.add('hidden');
    // HUD timer ticks.
    this._hudAcc = (this._hudAcc || 0) + dt;
    if (this._hudAcc > 0.25) { this._hudAcc = 0; this.updateHud(); this.onEvent('tick'); }
  }

  updateLocal(dt, now) {
    const K = this.keys;
    const crouchWanted = !!(K.KeyC || K.ControlLeft);
    this.crouch = this.alive && crouchWanted;
    if (this.alive) {
      const f = (K.KeyW || K.ArrowUp ? 1 : 0) - (K.KeyS || K.ArrowDown ? 1 : 0);
      const s = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0);
      const sprint = (K.ShiftLeft || K.ShiftRight) && f > 0 && !this.crouch && !this.charging;
      const speed = this.crouch ? C.CROUCH : sprint ? C.SPRINT : C.WALK * (this.charging ? 0.75 : 1);
      const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw), rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
      let wx = fx * f + rx * s, wz = fz * f + rz * s; const l = Math.hypot(wx, wz); if (l > 0) { wx /= l; wz /= l; }
      const accel = this.onGround ? 14 : 3;
      this.vel.x += (wx * speed - this.vel.x) * Math.min(1, accel * dt);
      this.vel.z += (wz * speed - this.vel.z) * Math.min(1, accel * dt);
      if (K.Space && this.onGround) { this.vel.y = C.JUMP; this.onGround = false; }
    } else { this.vel.x *= 0.8; this.vel.z *= 0.8; }
    this.vel.y -= C.GRAVITY * dt;
    const p = { x: this.pos.x + this.vel.x * dt, y: this.pos.y + this.vel.y * dt, z: this.pos.z + this.vel.z * dt };
    collide(p, C.RADIUS, this.crouch ? C.HEIGHT_CROUCH : C.HEIGHT);
    const g = groundAt(p.x, p.z, Math.max(this.pos.y, p.y));
    if (p.y <= g) { p.y = g; this.vel.y = 0; this.onGround = true; } else this.onGround = p.y - g < 0.05;
    this.pos.set(p.x, p.y, p.z);

    // Charging + refill.
    if (this.charging) this.charge = Math.min(1, this.charge + dt / C.CHARGE_TIME);
    if (this.alive && nearPile(this.pos.x, this.pos.z) && this.ammo < C.AMMO_MAX) {
      this.refillAcc += dt;
      if (this.refillAcc >= C.REFILL_EVERY) { this.refillAcc = 0; this.ammo = Math.min(C.AMMO_MAX, this.ammo + 1); play('pickup', 0.6); this.updateHud(); }
    } else this.refillAcc = 0;

    // Camera.
    const eyeH = this.crouch ? C.EYE_CROUCH : C.EYE;
    this._eyeH = this._eyeH == null ? eyeH : this._eyeH + (eyeH - this._eyeH) * Math.min(1, dt * 14);
    const bob = this.onGround ? Math.sin(now * 11) * Math.min(1, Math.hypot(this.vel.x, this.vel.z) / 8) * 0.04 : 0;
    this.camera.position.set(this.pos.x, this.pos.y + this._eyeH + bob, this.pos.z);
    if (!this.alive) { this.camera.position.y += 0.2; }
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    const targetFov = (this.keys.ShiftLeft && this.vel.length() > 7) ? 82 : this.charging ? 70 : 75;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 8); this.camera.updateProjectionMatrix();
    // First-person arm.
    this.fpThrowT = Math.max(0, (this.fpThrowT || 0) - dt);
    const ap = this.fpArm.position;
    const tz = this.charging ? -0.5 + this.charge * 0.14 : this.fpThrowT > 0 ? -0.9 : -0.62;
    const ty = this.charging ? -0.2 + this.charge * 0.04 : -0.3 + bob * 0.5;
    ap.z += (tz - ap.z) * Math.min(1, dt * 18); ap.y += (ty - ap.y) * Math.min(1, dt * 18);
    this.fpLungeT = Math.max(0, (this.fpLungeT || 0) - dt);
    if (this.fpLungeT > 0) { const k = Math.sin((this.fpLungeT / 0.3) * Math.PI); ap.z = -0.62 - k * 0.45; ap.x = 0.3 - k * 0.25; ap.y = -0.3 + k * 0.08; } else ap.x += (0.3 - ap.x) * Math.min(1, dt * 18);
    this.fpArm.rotation.x = this.charging ? 0.4 + this.charge * 0.4 : 0;
    this.fpBall.visible = this.ammo >= 1 && this.fpThrowT <= 0;
    this.fpArm.visible = this.alive;
    $('charge').style.setProperty('--c', this.charging ? this.charge : 0);
    $('charge').classList.toggle('on', this.charging);

    this.netAcc += dt;
    if (this.netAcc >= 1 / C.NET_HZ) { this.netAcc = 0; this._sendState(); }
  }

  _sendState() {
    if (!this.myId) return;
    this.send({ t: 'st', p: [+this.pos.x.toFixed(2), +this.pos.y.toFixed(2), +this.pos.z.toFixed(2)], ry: +this.yaw.toFixed(3), rx: +this.pitch.toFixed(3), c: this.crouch ? 1 : 0, ch: +this.charge.toFixed(2) });
  }
}
