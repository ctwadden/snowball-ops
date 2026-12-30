// Client side: renders the world, runs the local player, shows other players from host snapshots.
import * as THREE from '../vendor/three.module.js';
import { C, TEAMS, MODES, stepBall, throwVelocity, snipeVelocity, aimVelocity, bounceBall, esc, strMul, solveAim, ballHitsPlayer, homeRocket, MON, monHit, monType } from './shared.js';
import { setBroken, MOUNDS, moundAt, POND, BOXES, DYN, TREES, PILES, FLAG, FLAG_HOMES, POWER_SPOTS, TURRETS, TANK_HOME, HELI_HOME, WING, MAP, HILLS, GYMS, CARS, nearGym, clearLine, solidAt, collide, groundAt, nearPile, addSnowman, removeSnowman, setVehicleBox } from './world.js';
import { Cockpit } from './cockpit.js';
import { batchStatic, freeRig, pullPieces, putPieces } from './batch.js';
import { Sky } from './sky.js';
import { CARDS } from './cards.js';
import { makeSled, stepSled } from './sled.js';
import { Music } from './music.js';
import { brickTextures, decorMaterials, buildSchool, buildBus, buildCars, buildGrounds, buildPortable } from './decor.js';
import { makeLauncherModel, makeRocketModel, makeTrapModel, makeFpArms, poseFpArms, makePickup, makePatrol, makeTurret, makeTank, makeBlasterModel, makeBombModel, makeHeli, snowChunk, glow, makeJet, makeDrone, makeHill, makeGymStation, makeGymSign, makeBullseye, makeMonster } from './extras.js';
import { makeAvatar, animateAvatar, setFace, hitAvatar } from './avatar.js';
import { loadImage, safeFaceData, defaultFace } from './face.js';
import { play, initAudio } from './sfx.js';

const MEDALS = {
  first: ['FIRST FREEZE', 'First freeze of the round', 'First freeze!'],
  double: ['DOUBLE FREEZE', '2 in 4 seconds', 'Double freeze!'],
  triple: ['TRIPLE FREEZE', '3 in a row, fast', 'Triple freeze!'],
  frenzy: ['SNOW FRENZY', 'Unreal', 'Snow frenzy!'],
  payback: ['PAYBACK', 'Froze the one who froze you', 'Payback!'],
  shutdown: ['SHUTDOWN', 'Ended their streak', 'Shutdown!'],
  flagstop: ['FLAG STOP', 'Froze the flag carrier', 'Flag stop!'],
  jacket: ['COLD SHOULDER', 'Snow down the jacket', ''],
  longshot: ['LONG SHOT', 'Over 32 m', 'Long shot!'],
  drone: ['SNOW DRONE READY', 'Press 4 to launch', 'Snow drone ready.'],
  strike: ['BLIZZARD STRIKE READY', 'Aim, then press 5', 'Blizzard strike ready.'],
  unstoppable: ['UNSTOPPABLE', '8 freezes without getting frozen', 'Unstoppable!'],
};
const CALLOUTS = ['Cover me!', 'Enemy spotted!', 'Follow me!', 'Need snowballs!', 'Attack!', 'Defend!', 'Nice shot!', 'Help, I\'m frozen!'];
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
    this.cards = {}; this.offer = null; this.ammo = C.AMMO_MAX; this.charge = 0; this.charging = false; this.lastThrow = 0; this.refillAcc = 0;
    this.keys = {}; this.stick = { x: 0, y: 0 }; this.touch = false; this.tx = (t) => t; this.locked = false; this.sens = Number(localStorage.getItem('snowops.sens') || 1);
    this.netAcc = 0; this.localBallSeq = 0; this.warmth = C.WARM_MAX; this.caps = { red: 0, blue: 0 }; this.flagState = null; this.snipe = 0; this.zoomHeld = false; this.snowmen = new Map(); this.jacketT = 0;
    this.rockets = 0; this.lastLRocket = 0; this.traps = 0; this.trapMeshes = new Map(); this.mind = null;
    this.blast = 0; this.blasting = false; this.weapon = 'balls'; this.bombs = 0; this.toastyUntil = 0; this.mount = -1; this.inTank = false; this.inHeli = false; this.heliDriver = null; this.heliGun = false; this.heliGunner = null; this.lastRocket = 0; this.rocketHeld = false; this.aimPt = null; this.str = 0; this.reps = 0; this.lifting = -1; this.liftPh = 0; this.liftZone = 0.5; this.liftLock = 0; this.curlT = 0; this.liftAlt = false; this.lastQTip = 0; this.aimHelp = localStorage.getItem('snowops.aimhelp') !== '0'; this.hl = null; this.debris = []; this.aimingBomb = false; this.rewards = { drone: 0, strike: 0 }; this.streak = 0; this.droneUntil = 0; this.enemyDroneUntil = 0; this.strikeFx = []; this.hz = null; this.typing = false; this.qcOpen = false; this.pings = []; this.mutedIds = new Set(); this.voice = null; this.peerIdOf = (id) => id; this.medals = 0; this.roundXp = 0; this.turretUsers = TURRETS.map(() => null); this.tankDriver = null; this.tk = null; this.mgHeat = 0; this.lastMg = 0; this.lastShell = 0; this.mouseDown = false; this.shake = 0; this.protect = false;
    this.mons = new Map(); this.wv = null; this.stompFx = []; this.trailTex = {};
    this.noRender = Q.has('norender');
    this.stats = { snaps: 0, throwsSeen: 0, hitsSeen: 0, jacketsSeen: 0 };
    this.music = new Music(); this.wreckage = []; this.tankView = 'in'; this.sledT = 0; this.sledV = 0; this.sledAt = -9;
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
    this.running = false; clearInterval(this._bg); this.music.destroy(); try { this.voice?.close(); } catch {}
    window.removeEventListener('keydown', this._kd); window.removeEventListener('keyup', this._ku);
    document.removeEventListener('mousemove', this._mm); document.removeEventListener('pointerlockchange', this._plc); if (this._ple) document.removeEventListener('pointerlockerror', this._ple);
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

    const hemi = new THREE.HemisphereLight(0xdfefff, 0x8fa4bd, 1.25); this.scene.add(hemi); this.hemi = hemi;
    const sun = new THREE.DirectionalLight(0xffe2c4, 2.4);
    sun.position.set(-40, 45, 30); sun.castShadow = hi;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 1, far: 160 });
    sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
    this.scene.add(sun); this.scene.add(sun.target); this.sun = sun;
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
      t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; this.sky.setMap(t);
      if (this.quality === 'high') {
        // Image-based lighting from the sky: soft reflections on snow, ice and metal.
        const pm = new THREE.PMREMGenerator(this.renderer); S.environment = pm.fromEquirectangular(t).texture; pm.dispose();
        this.sky.set(this.sky.name, true); this.sky.done = false;
      }
    }, undefined, () => {
      const c = document.createElement('canvas'); c.width = 2; c.height = 256; const g = c.getContext('2d');
      const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5d8fd0'); gr.addColorStop(0.55, '#bcd6f0'); gr.addColorStop(1, '#ffd9b8');
      g.fillStyle = gr; g.fillRect(0, 0, 2, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; S.background = t;
    });

    const M = {
      snow: new THREE.MeshStandardMaterial({ color: 0xffffff, map: this._tex('tex_snow', 1), roughness: 0.9 }),
      brick: (() => { const t = brickTextures(); return new THREE.MeshStandardMaterial({ color: 0xffffff, map: t.map, bumpMap: t.bump, bumpScale: 2.5, roughness: 0.88 }); })(),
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
      floor: new THREE.MeshStandardMaterial({ color: 0xc9c2b4, roughness: 0.35, metalness: 0.05 }),
      stair: new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.6 }),
      locker: new THREE.MeshStandardMaterial({ color: 0x2f6fb8, roughness: 0.45, metalness: 0.35 }),
      roof: new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.9 }),
    };
    if (this.quality !== 'high') for (const m of Object.values(M)) if (m.map) m.map.anisotropy = 1;
    this.sky = new Sky(this);
    this.M = M;
    this.D = decorMaterials(this.quality);

    // Ground.
    const groundTex = this._tex('tex_snow', 26);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.MeshStandardMaterial({ color: 0xffffff, map: groundTex, roughness: 0.95 }));
    ground.rotation.x = -Math.PI / 2; ground.position.z = 22; ground.receiveShadow = true; S.add(ground);
    // Back Field: the frozen pond (walkable ice) and a pine roof on each ice-fishing hut.
    const pond = new THREE.Mesh(new THREE.CircleGeometry(POND.r, 48), new THREE.MeshStandardMaterial({ color: 0xbfe3f5, roughness: 0.08, metalness: 0.15 }));
    pond.rotation.x = -Math.PI / 2; pond.position.set(POND.x, 0.02, POND.z); pond.receiveShadow = true; S.add(pond);
    for (const b of BOXES) if (b.kind === 'hut') { const r = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.1, 4), M.white); r.rotation.y = Math.PI / 4; r.position.set(b.x, b.y0 + b.h + 0.55, b.z); r.castShadow = true; r.userData.brk = b.i; S.add(r); }
    const asphalt = new THREE.Mesh(new THREE.PlaneGeometry(44, 26), new THREE.MeshStandardMaterial({ color: 0xffffff, map: this._tex('tex_asphalt', 4), roughness: 0.95 }));
    asphalt.rotation.x = -Math.PI / 2; asphalt.position.set(10, 0.012, 0); asphalt.receiveShadow = true; S.add(asphalt);

    for (const b of BOXES) {
      if (b.hidden || b.m === 'none' || b.kind === 'bus') continue;
      const g = new THREE.BoxGeometry(b.w, b.h, b.d);
      const scale = b.m === 'brick' ? 3 : b.m === 'wood' ? 2.5 : 1.6;
      worldUV(g, b.w, b.h, b.d, scale);
      const mesh = new THREE.Mesh(g, b.kind === 'portable' && b.m === 'wood' ? this.D.siding : M[b.m] || M.white);
      mesh.position.set(b.x, b.y0 + b.h / 2, b.z); mesh.castShadow = mesh.receiveShadow = true; if (b.brk) mesh.userData.brk = b.i;
      S.add(mesh);
      if (b.m === 'snowblock' || b.kind === 'school' || b.kind === 'portable') {
        // Snow cap on top.
        const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.12, 0.16, b.d + 0.12), M.white);
        cap.position.set(b.x, b.top + 0.06, b.z); cap.receiveShadow = true; cap.castShadow = true; if (b.brk) cap.userData.brk = b.i; S.add(cap);
      }
    }
    this._buildSchoolDetails(); buildSchool(S, this.D, M.brick); { const bus = new THREE.Group(); buildBus(bus, this.D, 0, 0); bus.position.set(10, 0, 4); bus.rotation.y = Math.PI; S.add(bus); } for (const c of CARS) { const g = new THREE.Group(); g.userData.brk = BOXES.find((b) => b.kind === 'car' && b.x === c.x && b.z === c.z).i; buildCars(g, this.D, [c]); S.add(g); } buildGrounds(S, this.D, CARS); this._buildPortable(); buildPortable(S, this.D); this._buildTrees(); this._buildPiles(); this._buildFlag(); this._buildBanks();
    this._buildMounds();
    { // Everything built so far stands still (except the big flag): join it into a few big meshes.
      this.pieces = batchStatic(S, [this.flag, this.sky.dome]); }
    this._buildSnowfall(); this.sky.buildLights(TREES);
    this._buildCtfFlags();

    // First-person arm + snowball.
    const arms = makeFpArms(this.me.color || 0x2f8cff);
    this.camera.add(arms.group); this.fpArms = arms; this.fpArm = arms.group; this.fpBall = arms.ball; this.fpSleeve = { material: arms.sleeveMat };
    const fb = makeBlasterModel(); fb.visible = false; fb.scale.setScalar(0.55); fb.rotation.y = 0.08; fb.position.set(0.2, -0.2, -0.42); this.camera.add(fb); this.fpBlaster = fb;

    const rifleMat = new THREE.MeshStandardMaterial({ color: 0x9fe3ff, roughness: 0.1, metalness: 0.3, emissive: 0x2a8fd0, emissiveIntensity: 0.9 });
    const rifle = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 0.55, 10), rifleMat); barrel.rotation.x = Math.PI / 2; barrel.position.z = -0.25; rifle.add(barrel);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.26), rifleMat); body.position.z = 0.05; rifle.add(body);
    const scopeM = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.18, 10), new THREE.MeshStandardMaterial({ color: 0x1d2128 })); scopeM.rotation.x = Math.PI / 2; scopeM.position.set(0, 0.06, -0.02); rifle.add(scopeM);
    rifle.visible = false; this.camera.add(rifle); this.fpRifle = rifle;
    // Frost Scope pickups.
    this.powerMeshes = POWER_SPOTS.map((w) => {
      const g = makePickup(w.kind, rifle); g.position.set(w.x, w.y + (w.kind === 'cocoa' ? 0.3 : 1.1), w.z);
      this.scene.add(g); return g;
    });
    // Frosty Patrol, mounted snow guns, snow tank.
    this.patrolMeshes = [0, 1].map(() => { const m = makePatrol(); m.visible = false; this.scene.add(m); return { g: m, cur: new THREE.Vector3(), tgt: new THREE.Vector3(), ry: 0, alive: false, wob: 0, armT: 0 }; });
    this.turretMeshes = TURRETS.map((u) => { const m = makeTurret(); m.position.set(u.x, u.y || 0, u.z); m.rotation.y = u.ry; this.scene.add(m); return m; });
    this.tankMesh = makeTank(); this.tankMesh.position.set(TANK_HOME.x, 0, TANK_HOME.z); this.tankMesh.rotation.y = TANK_HOME.ry; this.scene.add(this.tankMesh);
    this.tankVis = { x: TANK_HOME.x, z: TANK_HOME.z, ry: TANK_HOME.ry, ty: TANK_HOME.ry, tp: 0, alive: true };
    setVehicleBox('tank', TANK_HOME.x, TANK_HOME.z, true);
    this.heliMesh = makeHeli(); this.heliMesh.position.set(HELI_HOME.x, 0, HELI_HOME.z); this.heliMesh.rotation.y = HELI_HOME.ry; this.scene.add(this.heliMesh);
    this.heliVis = { x: HELI_HOME.x, y: 0, z: HELI_HOME.z, ry: HELI_HOME.ry, tp: 0, alive: true, spin: 0, rpm: 0, tiltX: 0, tiltZ: 0 };
    setVehicleBox('heli', HELI_HOME.x, HELI_HOME.z, true, 0);
    { const pad = new THREE.Mesh(new THREE.CircleGeometry(3.2, 24), new THREE.MeshStandardMaterial({ color: 0x5b6470, roughness: 0.9 })); pad.rotation.x = -Math.PI / 2; pad.position.set(HELI_HOME.x, 0.02, HELI_HOME.z); this.scene.add(pad);
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.strokeStyle = '#fff'; x.lineWidth = 12; x.beginPath(); x.arc(64, 64, 54, 0, 7); x.stroke(); x.fillStyle = '#fff'; x.font = '900 72px system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('H', 64, 68);
      const h = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); h.rotation.x = -Math.PI / 2; h.rotation.z = Math.PI / 2; h.position.set(HELI_HOME.x, 0.03, HELI_HOME.z); this.scene.add(h); }
    // Weight yards.
    this.gymMeshes = GYMS.map((G) => { const m = makeGymStation(); m.position.set(G.x, 0, G.z); m.rotation.y = G.ry; this.scene.add(m); return m; });
    for (const side of [-1, 1]) { const sg = makeGymSign(); sg.position.set(30 * side, 0, 16.5 * side + 2.4 * side); sg.rotation.y = side > 0 ? Math.PI : 0; this.scene.add(sg);
      const mat = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 4.8), new THREE.MeshStandardMaterial({ color: 0x2b2f36, roughness: 1 })); mat.rotation.x = -Math.PI / 2; mat.position.set(30 * side, 0.015, 16.5 * side); mat.receiveShadow = true; this.scene.add(mat); }
    this.bull = makeBullseye(); this.scene.add(this.bull);
    this.hillMesh = makeHill(C.HILL_R); this.hillMesh.visible = false; this.scene.add(this.hillMesh);
    this.droneMesh = makeDrone(); this.droneMesh.visible = false; this.scene.add(this.droneMesh);
    this._radarMap();
    this.arc = new THREE.Group(); this.arc.visible = false; this.scene.add(this.arc);
    { const dg = new THREE.SphereGeometry(0.06, 8, 6), dm = new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.95, depthTest: false });
      for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(dg, dm); d.renderOrder = 6; d.frustumCulled = false; this.arc.add(d); } }
    this.arcRing = new THREE.Group();
    const r1 = new THREE.Mesh(new THREE.RingGeometry(C.BOMB_FREEZE_R - 0.25, C.BOMB_FREEZE_R, 40), new THREE.MeshBasicMaterial({ color: 0xff4a3a, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, depthTest: false }));
    const r2 = new THREE.Mesh(new THREE.RingGeometry(C.BOMB_R - 0.15, C.BOMB_R, 48), new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false, depthTest: false }));
    for (const r of [r1, r2]) { r.rotation.x = -Math.PI / 2; r.renderOrder = 6; this.arcRing.add(r); }
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.5, 6), new THREE.MeshBasicMaterial({ color: 0xff4a3a, transparent: true, opacity: 0.7, depthTest: false })); post.position.y = 1.25; post.renderOrder = 6; this.arcRing.add(post);
    this.arcRing.visible = false; this.scene.add(this.arcRing);
    this.bombProto = makeBombModel();
    // Footprints in the snow (one pooled instanced mesh).
    { const c = document.createElement('canvas'); c.width = 32; c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(16, 32, 2, 16, 32, 16); gr.addColorStop(0, 'rgba(60,80,110,.55)'); gr.addColorStop(1, 'rgba(60,80,110,0)'); g.fillStyle = gr; g.save(); g.scale(1, 2); g.beginPath(); g.arc(16, 16, 15, 0, 7); g.fill(); g.restore();
      const geo = new THREE.PlaneGeometry(0.2, 0.34); geo.rotateX(-Math.PI / 2);
      this.prints = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }), 260);
      this.prints.count = 0; this.printIdx = 0; this.prints.frustumCulled = false; this.scene.add(this.prints); this._pm = new THREE.Object3D(); }
    this.snowmanMats = { snow: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), coal: new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.6 }), carrot: new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.6 }), stick: new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 1 }) };
    this.ballGeo = new THREE.SphereGeometry(C.BALL_R, 12, 10);
    this.icicleGeo = new THREE.ConeGeometry(0.07, 0.7, 8); this.icicleGeo.rotateX(-Math.PI / 2);
    this.icicleMat = new THREE.MeshStandardMaterial({ color: 0xbff0ff, emissive: 0x3fb6ff, emissiveIntensity: 1.6, roughness: 0.1 });
    this.ballMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, emissive: 0x6688aa, emissiveIntensity: 0.25 });
    this.partGeo = new THREE.BufferGeometry();
  }

  _buildSchoolDetails() {
    const S = this.scene, M = this.M;
    // Front doors + canopy.
    // Walk-in wing: canopy over the open doorway, ground-floor windows, interior lights.
    const can = new THREE.Mesh(new THREE.BoxGeometry(6, 0.3, 2.4), M.skirt); can.position.set(0, 3.2, -20.8); can.castShadow = true; S.add(can);
    const canSnow = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.14, 2.5), M.white); canSnow.position.set(0, 3.4, -20.8); S.add(canSnow);
    const hall = new THREE.Mesh(new THREE.PlaneGeometry(23, 11), new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.3 }));
    hall.rotation.x = -Math.PI / 2; hall.position.set(0, 0.02, -28); hall.receiveShadow = true; S.add(hall);
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xfff6e0 });
    for (const [x, y] of [[-6, 4.15], [0, 4.15], [6, 4.15], [-6, 8.55], [0, 8.55], [6, 8.55]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 0.6), lightMat); l.position.set(x, y, -27); S.add(l); }
    for (const y of [2.6, 7.0]) { const pl = new THREE.PointLight(0xfff1d6, 4, 14, 1.6); pl.position.set(0, y + 0.6, -27); S.add(pl); }
    // Locker doors.
    for (const sx of [-1, 1]) for (let i = 0; i < 8; i++) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.8, 0.66), new THREE.MeshStandardMaterial({ color: 0x3b7fc8, roughness: 0.4, metalness: 0.4 }));
      d.position.set(sx * 10.88, 1.0, -29.6 + i * 0.75); S.add(d);
    }
    // Staff-room sign upstairs.
    { const c2 = document.createElement('canvas'); c2.width = 512; c2.height = 96; const g2 = c2.getContext('2d'); g2.fillStyle = '#7a2e1d'; g2.fillRect(0, 0, 512, 96); g2.fillStyle = '#fff'; g2.font = '800 54px system-ui'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText('☕ STAFF ROOM', 256, 50);
      const t2 = new THREE.CanvasTexture(c2); t2.colorSpace = THREE.SRGBColorSpace; const sg = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.56), new THREE.MeshBasicMaterial({ map: t2 })); sg.position.set(6, 7.2, -33.55); S.add(sg); }
    // Gym windows high.
    for (let x = -37; x <= -23; x += 3.5) { const w = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1, 0.08), this.D.glass); w.position.set(x, 5.6, -19.96); S.add(w); }
  }

  _buildPortable() {
    const S = this.scene, M = this.M; const px = -26, pz = 14;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.25, 7.8), M.skirt); roof.position.set(px, 3.95, pz); roof.castShadow = true; S.add(roof);
    const rs = new THREE.Mesh(new THREE.BoxGeometry(12.9, 0.2, 7.9), M.white); rs.position.set(px, 4.15, pz); S.add(rs);
    const num = document.createElement('canvas'); num.width = 128; num.height = 64; const g = num.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#123'; g.font = '700 40px system-ui'; g.textAlign = 'center'; g.fillText('P-4', 64, 46);
    const nt = new THREE.CanvasTexture(num); nt.colorSpace = THREE.SRGBColorSpace;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.4), new THREE.MeshBasicMaterial({ map: nt })); plate.position.set(px, 2.95, pz + 3.62); S.add(plate);
  }

  _buildTrees() {
    const S = this.scene, M = this.M;
    for (const [x, z] of TREES) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.userData.brk = BOXES.find((b) => b.kind === 'tree' && b.x === x && b.z === z).i;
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
    for (const [x, z] of PILES) {
      const mound = new THREE.Mesh(new THREE.SphereGeometry(1.3, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.white);
      mound.scale.set(1, 0.55, 1); mound.position.set(x, 0, z); mound.castShadow = mound.receiveShadow = true; S.add(mound);
      for (let i = 0; i < 4; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), M.white);
        b.position.set(x + Math.cos(i * 1.7) * 1.4, 0.14, z + Math.sin(i * 1.7) * 1.4); b.castShadow = true; S.add(b);
      }
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.35, 40), this.pileMat ||= new THREE.MeshBasicMaterial({ color: 0x6fc3ff, transparent: true, opacity: 0.55, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.03, z); S.add(ring);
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
    for (let z = MAP.minZ; z <= MAP.maxZ; z += 5) { put(MAP.minX - 1.5, z + Math.random(), 2.2, 3.4); put(MAP.maxX + 1.5, z + Math.random(), 2.2, 3.4); }
    for (const s of [-1, 1]) for (let x = 42; x <= -MAP.minX; x += 5) put(s * x, MAP.minZ - 1.5, 3.4, 2.2);
    // Distant trees ring for depth.
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2, r = 105 + Math.random() * 20;
      const t = new THREE.Mesh(new THREE.ConeGeometry(3 + Math.random() * 2, 12 + Math.random() * 6, 7), this.M.pine);
      t.position.set(Math.cos(a) * r, 6, 22 + Math.sin(a) * r); S.add(t);
    }
  }

  _buildMounds() {
    for (const m of MOUNDS) {
      const n = Math.max(8, Math.round(m.r * 2)), seg = m.r > 8 ? 56 : 28, pos = [], uv = [], idx = [];
      for (let i = 0; i <= n; i++) for (let j = 0; j <= seg; j++) { const r = m.r * i / n, a = j / seg * Math.PI * 2, x = m.x + Math.sin(a) * r, z = m.z + Math.cos(a) * r; pos.push(x, moundAt(x, z) + (i === n ? -0.05 : 0.01), z); uv.push(x / 6, -z / 6); }
      for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, this.M.snow); mesh.castShadow = m.r > 8; mesh.receiveShadow = true; this.scene.add(mesh);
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
      // No mouse capture (browser blocked it): Esc brings the menu back ourselves.
      if (e.code === 'Escape' && this.soft && this.locked && !this.qcOpen) { this.unlock(); return; }
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (this.lifting >= 0 && e.code === 'Space') { e.preventDefault(); if (!e.repeat) this.liftRep(); return; }
      if (this.lifting >= 0 && /^Key[WASD]$|^Arrow/.test(e.code)) this.stopLift();
      if (e.code === 'KeyB' && !e.repeat) this.callGunner();
      if (this.qcOpen && /^Digit[1-8]$/.test(e.code)) { e.preventDefault(); this.sendCallout(+e.code.slice(5) - 1); return; }
      if ((e.code === 'Enter' || e.code === 'KeyT') && !e.repeat && this.myId) { e.preventDefault(); this.openChat(e.code === 'KeyT'); return; }
      if (e.code === 'KeyZ' && !e.repeat) { this.qcOpen = !this.qcOpen; $('qc').classList.toggle('hidden', !this.qcOpen); return; }
      if (e.code === 'Escape' && this.qcOpen) { this.qcOpen = false; $('qc').classList.add('hidden'); }
      if (e.code === 'KeyV' && !e.repeat) this.pushToTalk(true);
      this.keys[e.code] = true;
      if (e.code === 'Tab') { e.preventDefault(); $('scoreboard').classList.add('show'); this.renderScoreboard(); }
      if (e.code === 'Space') e.preventDefault();
      if (e.code === 'KeyF' && !e.repeat) this.meleeAttack();
      if (this.offer && /^Digit[1-3]$/.test(e.code)) { this.pickCard(this.offer[+e.code.slice(5) - 1]); return; }
      if (e.code === 'KeyC' && !e.repeat && this.inTank) this.tankCam();
      if (e.code === 'KeyH' && !e.repeat) this.toggleSled();
      if (e.code === 'KeyQ' && !e.repeat) this.buildSnowman();
      if (e.code === 'Digit4' && !e.repeat) this.callIn('drone');
      if (e.code === 'Digit5' && !e.repeat) this.callIn('strike');
      if (e.code === 'KeyE' && !e.repeat) this.useKey();
      if (e.code === 'KeyG' && !e.repeat) this.pressGrenade();
      if (e.code === 'KeyI' && !e.repeat) this.placeTrap();
      if (e.code === 'KeyX' && !e.repeat) this.swapWeapon();
    };
    this._ku = (e) => { this.keys[e.code] = false; if (e.code === 'KeyV') this.pushToTalk(false); if (e.code === 'KeyG') this.releaseGrenade(); if (e.code === 'Tab') { e.preventDefault(); if (this.phase !== 'end') $('scoreboard').classList.remove('show'); } };
    this._mm = (e) => {
      if (!this.locked) return;
      const z = this.zoom ? 0.28 : this.peek ? 0.55 : 1;
      this.yaw -= e.movementX * 0.0022 * this.sens * z;
      this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - e.movementY * 0.0022 * this.sens * z));
      this.swayX = Math.max(-3, Math.min(3, (this.swayX || 0) + e.movementX * 0.02));
      this.swayY = Math.max(-3, Math.min(3, (this.swayY || 0) + e.movementY * 0.02));
    };
    this._plc = () => {
      if (this.touch || (this.soft && !document.pointerLockElement)) return;
      this.soft = false;
      this.locked = document.pointerLockElement === el;
      this.onEvent('lock', this.locked);
      if (!this.locked) { this.charging = false; this.zoomHeld = false; this.mouseDown = false; this.stopBlast(); }
    };
    window.addEventListener('keydown', this._kd); window.addEventListener('keyup', this._ku);
    document.addEventListener('mousemove', this._mm); document.addEventListener('pointerlockchange', this._plc);
    el.addEventListener('mousedown', (e) => {
      if (this.touch) return;
      initAudio();
      if (!this.locked) { this.lock(); return; }
      if (e.button === 0) this.pressFire(); else if (e.button === 2) this.pressAlt();
    });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mouseup', (e) => { if (this.touch) return; if (e.button === 0) this.releaseFire(); if (e.button === 2) this.releaseAlt(); });
  }
  // Shared by the mouse and the iPad buttons.
  pressFire() {
    if (this.lifting >= 0) { this.liftRep(); return; }
    this.mouseDown = true;
    if (this.inTank) { this.zoomHeld = true; return; } // gunsight
    if (this.inHeli || this.mount >= 0) return;
    if (this.zoom) this.fireSnipe();
    else if (this.rockets > 0 && this.weapon === 'rocket') this.fireLauncher();
    else if (this.blast > 0 && this.weapon === 'blaster') this.startBlast();
    else this.startCharge();
  }
  releaseFire() { this.mouseDown = false; this.chargeSoon = false; this.stopBlast(); if (this.charging) this.release(); }
  pressAlt() {
    if (this.lifting >= 0) return;
    if (this.inHeli && !this.heliGun) { this.rocketHeld = true; return; }
    if (this.snipe > 0) this.zoomHeld = true; else this.meleeAttack();
  }
  releaseAlt() { this.zoomHeld = false; this.rocketHeld = false; }
  pressGrenade() { if (this.bombs > 0 && this.alive && !this.inTank && !this.inHeli && this.mount < 0) this.aimingBomb = true; else if (this.bombs < 1) { play('empty'); this.toast('No snow grenades. Grab some at a red beam.'); } }
  releaseGrenade() { if (this.aimingBomb) { this.aimingBomb = false; this.throwBomb(); } }
  callGunner() { if (!(this.inHeli && !this.heliGun)) return; if (this.heliGunner) this.toast('You already have a gunner.'); else this.send({ t: 'gunner' }); }
  // X / 🔁 cycles through what you're carrying: snowballs → blaster → rocket launcher.
  swapWeapon() {
    const have = ['balls', ...(this.blast > 0 ? ['blaster'] : []), ...(this.rockets > 0 ? ['rocket'] : [])];
    if (have.length < 2) return;
    this.weapon = have[(Math.max(0, have.indexOf(this.weapon)) + 1) % have.length]; this.stopBlast(); this.updateHud();
  }
  // Snow rocket launcher: fires straight, then steers toward the tank or chopper.
  fireLauncher() {
    const now = performance.now() / 1000;
    if (!this.alive || this.rockets < 1 || this.phase === 'end' || now - this.lastLRocket < C.LROCKET_EVERY) return;
    this.lastLRocket = now; this.rockets--;
    const eye = this.eyePos(), d = this.aimDir();
    const o = eye.clone().addScaledVector(d, 0.9).add(new THREE.Vector3(Math.cos(this.yaw) * 0.18, -0.08, -Math.sin(this.yaw) * 0.18));
    const oa = [+o.x.toFixed(3), +o.y.toFixed(3), +o.z.toFixed(3)], va = [d.x * C.LROCKET_SPEED, d.y * C.LROCKET_SPEED, d.z * C.LROCKET_SPEED].map((n) => +n.toFixed(3));
    this.addBall('L' + this.localBallSeq++, this.myId, oa, va, 'lrocket');
    this.send({ t: 'th', o: oa, v: va, k: 'lrocket' });
    this.shake = Math.max(this.shake || 0, 0.3); this.burst(oa, 10, 0.5); play('cannon', 0.7);
    if (this.rockets < 1) { this.weapon = 'balls'; this.toast('Out of rockets. Find another launcher at an orange beam.'); }
    this.updateHud();
  }
  // Hide an ice trap at your feet. Your team sees it; the enemy doesn't.
  placeTrap() {
    if (this.traps < 1) { this.toast('No ice traps. Grab some at a light-blue beam.'); return; }
    if (!this.alive || this.inTank || this.inHeli || this.mount >= 0 || this.phase === 'end') return;
    this.send({ t: 'trap' }); play('pickup', 0.6);
  }
  // Movement from the keyboard plus the on-screen stick (iPad).
  moveAxes() {
    const K = this.keys, m = this.stick || { x: 0, y: 0 };
    const f = (K.KeyW || K.ArrowUp ? 1 : 0) - (K.KeyS || K.ArrowDown ? 1 : 0) + m.y, s = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0) + m.x;
    return { f: Math.max(-1, Math.min(1, f)), s: Math.max(-1, Math.min(1, s)) };
  }
  // Touch players have no pointer lock: "locked" just means the menu is closed.
  ammoMax() { return C.AMMO_MAX + 4 * (this.cards.pockets || 0); }
  cooldown() { return C.THROW_COOLDOWN * Math.pow(0.62, this.cards.quick || 0); }

  // ---------- power cards ----------
  showCards(ids, sec) {
    this.offer = ids; const el = $('cards'); el.classList.remove('hidden');
    el.innerHTML = `<h5>Pick a power!${this.touch ? '' : ' <small>press 1, 2 or 3</small>'}</h5><div class="row3">` + ids.map((k, i) => { const K = CARDS[k], n = this.cards[k] || 0; return `<button data-k="${k}" class="pc pc-${k}">${this.touch ? '' : `<kbd>${i + 1}</kbd>`}<i>${K.ic}</i><b>${K.name}${n ? ' 2' : ''}</b><small>${K.text}</small></button>`; }).join('') + `</div><div class="tm"><i style="animation-duration:${sec}s"></i></div>`;
    play('jingle', 0.7); this.announce('Pick a power card.');
  }
  pickCard(k) { if (!this.offer?.includes(k)) return; this.send({ t: 'card', k }); this.hideCards(); }
  hideCards() { this.offer = null; $('cards').classList.add('hidden'); }

  tankCam() { this.tankView = this.tankView === 'in' ? 'out' : 'in'; this.zoomHeld = false; this.updateHud(); }

  // ---------- sled ----------
  toggleSled(on = !this.sled) {
    if (on === !!this.sled) return;
    if (on) {
      if (!this.alive || this.inTank || this.inHeli || this.mount >= 0 || this.lifting >= 0 || this.phase === 'end') return;
      if (this.flagState?.some((f) => f[4] === this.myId)) { this.toast('You can’t sled with the flag. Run!'); return; }
      this.sled = { v: Math.max(6.5, Math.hypot(this.vel.x, this.vel.z)), h: this.yaw }; this.zoomHeld = false; play('whee'); this.burst([this.pos.x, this.pos.y + 0.1, this.pos.z], 20, 0.8);
    } else { const S = this.sled; this.sled = null; this.vel.x = -Math.sin(S.h) * Math.min(9, S.v); this.vel.z = -Math.cos(S.h) * Math.min(9, S.v); if (this.vel.y > 7) this.vel.y = 7; }
    this.updateHud();
  }
  rideSled(dt, f, s) {
    const S = this.sled; if (s) this.yaw -= s * 1.9 * dt;
    if (this.flagState?.some((q) => q[4] === this.myId)) { this.toggleSled(false); return; }
    const st = { onGround: this.onGround, land: 0 }, bump = stepSled(S, this.pos, this.vel, st, dt, f, this.yaw, this.keys.Space); this.onGround = st.onGround;
    if (bump > 7) { play('splat', 0.6); this.shake = Math.min(1, bump / 16); this.burst([this.pos.x, this.pos.y + 0.6, this.pos.z], 40, 1.4); }
    if (st.land > 5) { play('splat', 0.4); this.shake = Math.max(this.shake, st.land / 30); this.burst([this.pos.x, this.pos.y + 0.1, this.pos.z], 36, 1.2); }
    const v = Math.abs(S.v); S.snd = (S.snd || 0) - dt;
    if (st.onGround && v > 2 && S.snd <= 0) { S.snd = 0.2; play('sled', Math.min(1, v / 14)); if (v > 7) this.burst([this.pos.x + Math.sin(S.h) * 0.8, this.pos.y + 0.08, this.pos.z + Math.cos(S.h) * 0.8], 5, 0.7); }
  }
  setTouch(on) { this.touch = !!on; this.tx = on ? (this.touchText || ((t) => t)) : (t) => t; if (!on && this.locked && !document.pointerLockElement) this.unlock(); }
  lock() {
    if (this.touch) { if (!this.locked) { this.locked = true; this.onEvent('lock', true); } return; }
    const asked = performance.now();
    const fallback = () => { if (!document.pointerLockElement && !this.locked && performance.now() - asked < 3000) this.softLock(); };
    const p = this.renderer.domElement.requestPointerLock?.(); if (p && p.catch) p.catch(fallback);
    if (!this._ple) { this._ple = () => fallback(); document.addEventListener('pointerlockerror', this._ple); }
    setTimeout(fallback, 700);
  }
  // Some browsers (app-embedded browsers, some school setups) refuse mouse capture. Play anyway:
  // the menu closes and moving the mouse aims; Esc opens the menu.
  softLock() {
    this.soft = true; this.locked = true; this.onEvent('lock', true);
    if (!this._softTold) { this._softTold = true; this.toast('This browser won\'t capture the mouse: move the mouse to aim, Esc for the menu. Chrome or Safari play best.'); }
  }
  unlock() {
    if (document.pointerLockElement) document.exitPointerLock();
    this.soft = false;
    if (this.locked) { this.locked = false; this.onEvent('lock', false); }
    this.charging = false; this.zoomHeld = false; this.mouseDown = false; this.rocketHeld = false; this.stopBlast(); if (this.stick) { this.stick.x = this.stick.y = 0; }
  }
  // Look around by a drag of dx, dy pixels (the iPad's right thumb).
  lookBy(dx, dy) {
    const z = this.zoom ? 0.28 : this.peek ? 0.55 : 1;
    this.yaw -= dx * 0.0042 * this.sens * z;
    this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - dy * 0.0042 * this.sens * z));
    this.swayX = Math.max(-3, Math.min(3, (this.swayX || 0) + dx * 0.02));
    this.swayY = Math.max(-3, Math.min(3, (this.swayY || 0) + dy * 0.02));
  }

  startCharge() {
    if (!this.alive || this.phase === 'end') return;
    if (this.ammo < 1) { play('empty'); this.flashAmmo(); return; }
    // Pressed a moment too soon after the last throw: start as soon as the arm is ready, if still holding.
    if (performance.now() / 1000 - this.lastThrow < this.cooldown()) { this.chargeSoon = true; return; }
    this.chargeSoon = false; this.charging = true; this.charge = 0;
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
    const { oa, va } = this.throwLaunch(yaw, pitch, charge);
    this.addBall('L' + this.localBallSeq++, this.myId, oa, va, undefined, this.cards.big);
    if (this.cards.triple) for (const a of [-0.075, 0.075]) this.addBall('L' + this.localBallSeq++, this.myId, oa, [va[0] * Math.cos(a) + va[2] * Math.sin(a), va[1], va[2] * Math.cos(a) - va[0] * Math.sin(a)], undefined, this.cards.big);
    this.send({ t: 'th', o: oa, v: va });
    this.fpThrowT = 0.3;
    play('throw');
    this.updateHud();
  }
  throwLaunch(yaw, pitch, charge) {
    const eye = this.eyePos();
    const fwd = new THREE.Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const o = eye.clone().addScaledVector(fwd, 0.45).addScaledVector(right, 0.22).add(new THREE.Vector3(0, -0.12, 0));
    const T = this.helpTarget(yaw, pitch);
    const v = T ? this.bendTo(T, [o.x, o.y, o.z], (C.BALL_MIN + (C.BALL_MAX - C.BALL_MIN) * Math.max(C.KID_CHARGE, charge)) * strMul(this.str), C.BALL_G) : throwVelocity(yaw, pitch, charge, this.str);
    // Add a bit of our own running speed.
    if (!T) { v[0] += this.vel.x * 0.4; v[2] += this.vel.z * 0.4; }
    return { oa: [+o.x.toFixed(3), +o.y.toFixed(3), +o.z.toFixed(3)], va: v.map((n) => +n.toFixed(3)) };
  }
  fireSnipe() {
    if (!this.alive || this.snipe < 1 || this.phase === 'end') return;
    this.snipe--;
    const eye = this.eyePos();
    const fwd = new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch));
    const o = eye.clone().addScaledVector(fwd, 0.6);
    const oa = [+o.x.toFixed(3), +o.y.toFixed(3), +o.z.toFixed(3)], hT = this.helpTarget(), va = (hT ? this.bendTo(hT, oa, C.SNIPE_SPEED, C.SNIPE_G) : snipeVelocity(this.yaw, this.pitch)).map((n) => +n.toFixed(3));
    this.addBall('L' + this.localBallSeq++, this.myId, oa, va, 'snipe');
    this.send({ t: 'th', o: oa, v: va, k: 'snipe' });
    play('snipe'); this.pitch += 0.03; // a little kick
    if (this.snipe < 1) this.zoomHeld = false;
    this.updateHud();
  }
  useKey() {
    if (this.sled) this.toggleSled(false);
    if (this.lifting >= 0) { this.stopLift(); return; }
    const g = this.alive && !this.inTank && !this.inHeli && this.mount < 0 ? nearGym(this.pos.x, this.pos.z) : -1;
    if (g >= 0 && !this.nearVehicleUse()) { this.startLift(g); return; }
    this.send({ t: 'use', p: [+this.pos.x.toFixed(2), +this.pos.y.toFixed(2), +this.pos.z.toFixed(2)] }); }
  // ---------- weight yard ----------
  startLift(i) {
    const G = GYMS[i]; this.lifting = i; this.charging = false; this.stopBlast(); this.zoomHeld = false;
    this.pos.set(G.x + Math.sin(G.ry) * 0.3, this.pos.y, G.z + Math.cos(G.ry) * 0.3); this.vel.set(0, 0, 0);
    this.yaw = G.ry; this.pitch = -0.05; this.liftPh = Math.random() * 2; this.newLiftZone(); this.liftLock = 0;
    $('lift').classList.remove('hidden'); play('pickup', 0.6); this.updateHud();
  }
  stopLift() { if (this.lifting < 0) return; this.lifting = -1; $('lift').classList.add('hidden'); this.updateHud(); }
  liftWidth() { return Math.max(0.1, 0.24 - this.str * 0.025); }
  newLiftZone() { const w = this.liftWidth(); this.liftZone = w / 2 + 0.08 + Math.random() * (0.84 - w); }
  liftMark() { const u = this.liftPh % 2; return u < 1 ? u : 2 - u; }
  liftRep() {
    const now = performance.now() / 1000;
    if (this.lifting < 0 || now < this.liftLock) return;
    const m = this.liftMark(), L = $('lift');
    if (Math.abs(m - this.liftZone) <= this.liftWidth() / 2) {
      this.send({ t: 'rep' }); this.curlT = 0.45; this.liftAlt = !this.liftAlt; this.liftLock = now + 0.32;
      if (this.str < C.STR_MAX) this.reps++;
      play('pickup', 0.9); this.newLiftZone(); L.classList.remove('miss'); L.classList.remove('good'); void L.offsetWidth; L.classList.add('good');
    } else {
      this.liftLock = now + 0.55; play('empty'); L.classList.remove('good'); L.classList.remove('miss'); void L.offsetWidth; L.classList.add('miss');
    }
    this.liftText();
  }
  liftText() {
    const s = this.str, pips = Array.from({ length: C.STR_MAX }, (_, i) => `<i class="${i < s ? 'on' : ''}"></i>`).join('');
    const into = this.reps - s * C.STR_REPS;
    $('lift-txt').innerHTML = `<span class="pips">${pips}</span>` + (s >= C.STR_MAX ? '<b>MAX STRENGTH!</b> Go throw some lasers.' : `Rep <b>${Math.max(0, Math.min(C.STR_REPS, into))} / ${C.STR_REPS}</b> to strength ${s + 1}` + (s ? ` · throws now <b>+${Math.round((strMul(s) - 1) * 100)}%</b>` : ''));
  }
  updateLift(dt) {
    if (this.lifting < 0) return;
    if (!this.alive || this.phase === 'end' || this.inTank || this.inHeli || this.mount >= 0 || nearGym(this.pos.x, this.pos.z, C.GYM_R + 0.5) < 0) { this.stopLift(); return; }
    this.liftPh += dt * (1.15 + this.str * 0.2);
    const w = this.liftWidth(), m = this.liftMark();
    const z = $('lift-zone'), k = $('lift-mark');
    z.style.left = (this.liftZone - w / 2) * 100 + '%'; z.style.width = w * 100 + '%'; k.style.left = m * 100 + '%';
    k.classList.toggle('in', Math.abs(m - this.liftZone) <= w / 2);
    if (!this._liftTxtT || performance.now() - this._liftTxtT > 300) { this._liftTxtT = performance.now(); this.liftText(); }
  }
  nearVehicleUse() {
    const W = this.heliVis, V = this.tankVis;
    if (TURRETS.some((u, i) => !this.turretUsers[i] && Math.hypot(this.pos.x - (u.x + Math.sin(u.ry) * 0.9), this.pos.z - (u.z + Math.cos(u.ry) * 0.9)) < C.USE_RANGE)) return true;
    if (V.alive && !this.tankDriver && Math.hypot(this.pos.x - V.x, this.pos.z - V.z) < 3.2) return true;
    return W.alive && Math.hypot(this.pos.x - W.x, this.pos.z - W.z) < 3.6 && (!this.heliDriver || !this.heliGunner);
  }
  startBlast() {
    if (!this.alive || this.blast <= 0 || this.phase === 'end') return;
    this.blasting = true; this.send({ t: 'bl', on: 1 });
  }
  stopBlast() { if (this.blasting) { this.blasting = false; this.send({ t: 'bl', on: 0 }); } }
  throwBomb() {
    if (!this.alive || this.bombs < 1 || this.inTank || this.inHeli || this.mount >= 0 || this.phase === 'end') return;
    this.bombs--;
    const { oa, va } = this.bombLaunch();
    this.addBall('L' + this.localBallSeq++, this.myId, oa, va, 'bomb');
    this.send({ t: 'th', o: oa, v: va, k: 'bomb' });
    this.fpThrowT = 0.3; play('throw'); this.updateHud();
  }
  // ---------- talking to other players ----------
  openChat(team) {
    const box = $('chat-box'), inp = $('chat-input');
    if (!MODES[this.mode]?.teams) team = false;
    this.chatTeam = team; this.typing = true; this.keys = {};
    $('chat-to').textContent = team ? 'TEAM' : 'ALL'; box.classList.toggle('team', team); box.classList.remove('hidden');
    inp.value = ''; setTimeout(() => inp.focus(), 0);
  }
  closeChat(send) {
    const inp = $('chat-input'), text = inp.value.trim();
    if (send && text) this.send({ t: 'chat', text: text.slice(0, 120), team: this.chatTeam });
    this.typing = false; inp.blur(); $('chat-box').classList.add('hidden');
  }
  lookPoint(maxD = 70) {
    const o = this.eyePos(), d = this.aimDir();
    for (let s = 2; s < maxD; s += 0.5) { const x = o.x + d.x * s, y = o.y + d.y * s, z = o.z + d.z * s; if (y <= groundAt(x, z, y + 0.5) + 0.05 || solidAt(x, y, z)) return [x, z]; }
    return [o.x + d.x * 40, o.z + d.z * 40];
  }
  sendCallout(i) {
    this.qcOpen = false; $('qc').classList.add('hidden');
    const m = { t: 'qc', i }; if (i === 1) m.at = this.lookPoint().map((n) => +n.toFixed(1));
    this.send(m);
  }
  async pushToTalk(on) {
    const V = this.voice; if (!V) return;
    V.resume();
    if (on && !V.mic) {
      this.toast('Asking for your microphone… allow it, then hold V to talk.');
      const ok = await V.enableMic();
      this.toast(ok ? 'Mic on. Hold V to talk.' : 'Microphone blocked. Click the mic icon in the address bar to allow it.');
      if (ok) this._vSync = 0; // connect right away
      if (!ok || !this.keys.KeyV) return;
    }
    V.setTalking(on && !!V.mic);
    $('talk-me').classList.toggle('hidden', !V.talking);
    $('talk-me').textContent = MODES[this.mode]?.teams ? '🎙 Talking: your team + enemies close by' : '🎙 Talking: players close by';
  }
  toggleMute(id) {
    if (this.mutedIds.has(id)) this.mutedIds.delete(id); else this.mutedIds.add(id);
    if (this.voice) { const pid = this.peerIdOf(id); if (this.mutedIds.has(id)) this.voice.muted.add(pid); else this.voice.muted.delete(pid); }
  }
  chatLine(html) {
    const f = $('chat-log'); const d = document.createElement('div'); d.innerHTML = html; f.append(d);
    while (f.children.length > 7) f.firstChild.remove();
    setTimeout(() => d.classList.add('fade'), 12000); setTimeout(() => d.remove(), 13000);
  }
  bubble(id, text) {
    const p = this.players.get(id); if (!p || this.noRender) return;
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 512; c.height = 96;
    x.font = '700 36px system-ui'; const t = text.length > 26 ? text.slice(0, 25) + '…' : text; const w = Math.min(500, x.measureText(t).width + 40);
    x.fillStyle = 'rgba(255,255,255,.97)'; x.strokeStyle = '#0b1620'; x.lineWidth = 5; x.beginPath(); x.roundRect((512 - w) / 2, 6, w, 64, 20); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(246, 70); x.lineTo(266, 70); x.lineTo(256, 88); x.fill();
    x.fillStyle = '#0b1620'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 256, 40);
    if (p.bubble) { this.scene.remove(p.bubble); p.bubble.material.map.dispose(); }
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, depthTest: false }));
    s.renderOrder = 20; s.scale.set(2.6, 0.49, 1); this.scene.add(s); p.bubble = s; p.bubbleUntil = performance.now() / 1000 + 4;
  }
  updateTalk(now) {
    for (const [, p] of this.players) if (p.bubble) {
      if (now > p.bubbleUntil) { this.scene.remove(p.bubble); p.bubble.material.map.dispose(); p.bubble = null; }
      else p.bubble.position.set(p.cur.x, p.cur.y + 3.5, p.cur.z);
    }
    for (let i = this.pings.length - 1; i >= 0; i--) { const P = this.pings[i]; if (now > P.until) { this.scene.remove(P.m); this.pings.splice(i, 1); } else P.m.position.y = P.y + 1.5 + Math.sin(now * 6) * 0.25; }
    const V = this.voice; if (!V || now - (this._vT || 0) < 0.1) return; this._vT = now;
    if (now - (this._vSync || 0) > 2) { this._vSync = now; V.sync([...this.players].filter(([, p]) => !p.info.isBot).map(([id]) => this.peerIdOf(id))); }
    const vol = {}, byPeer = {};
    for (const [id, p] of this.players) {
      if (p.info.isBot) continue;
      const pid = this.peerIdOf(id); byPeer[pid] = id;
      const d = p.cur.distanceTo(this.pos), mate = MODES[this.mode]?.teams && p.info.team && p.info.team === this.selfInfo?.team;
      vol[pid] = this.mutedIds.has(id) ? 0 : mate ? Math.max(0.55, 1 - d / 120) : Math.max(0, 1 - d / 25);
    }
    const talking = V.update(vol).map((pid) => byPeer[pid]).filter((id) => id && vol[this.peerIdOf(id)] > 0.02);
    const key = talking.join(',');
    if (key !== this._talkKey) { this._talkKey = key; $('talkers').innerHTML = talking.map((id) => `<div>🔊 <b style="color:${this.cssColor(id)}">${esc(this.players.get(id)?.info.name || '')}</b></div>`).join(''); }
  }

  // ---------- freeze-streak rewards ----------
  callIn(k) {
    if (this.phase !== 'play' || !this.alive) return;
    if (!this.rewards[k]) { play('empty'); this.toast(k === 'drone' ? 'Snow Drone: freeze 3 in a row without getting frozen.' : 'Blizzard Strike: freeze 5 in a row without getting frozen.'); return; }
    if (k === 'drone') { this.rewards.drone--; this.send({ t: 'call', k }); }
    else {
      // Target where you're looking (up to 70 m away).
      const o = this.eyePos(), d = this.aimDir(); let at = null;
      for (let s = 2; s < 70; s += 0.5) {
        const x = o.x + d.x * s, y = o.y + d.y * s, z = o.z + d.z * s;
        if (y <= groundAt(x, z, y + 0.5) + 0.05 || solidAt(x, y, z)) { at = [x, z]; break; }
      }
      if (!at) at = [o.x + d.x * 40, o.z + d.z * 40];
      this.rewards.strike--; this.send({ t: 'call', k, at: at.map((n) => +n.toFixed(1)) });
    }
    this.updateHud();
  }
  announce(text) {
    if (!window.speechSynthesis || this.noRender || !text) return;
    try {
      if (speechSynthesis.pending) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.rate = 1.08; u.pitch = 0.75; u.volume = 0.9;
      const vs = speechSynthesis.getVoices();
      const v = vs.find((x) => /^en/i.test(x.lang) && /daniel|alex|fred|male/i.test(x.name)) || vs.find((x) => /^en/i.test(x.lang));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch {}
  }
  medalPop(title, sub, big) {
    const box = $('medals'); if (!box) return;
    const d = document.createElement('div'); d.className = 'medal' + (big ? ' big' : '');
    d.innerHTML = `<b>${title}</b>${sub ? `<small>${sub}</small>` : ''}`;
    box.prepend(d); while (box.children.length > 3) box.lastChild.remove();
    setTimeout(() => d.classList.add('out'), 2200); setTimeout(() => d.remove(), 2700);
  }
  // Where anything that can hit you is standing (players, Frosty Patrol, snow monsters).
  whereIs(id) { return (String(id).startsWith('patrol') ? this.patrolMeshes[+String(id).slice(6)] : this.mons.get(id) || this.players.get(id))?.cur; }
  damageDir(fromId) {
    const src = this.whereIs(fromId);
    if (!src) return;
    const dx = src.x - this.pos.x, dz = src.z - this.pos.z;
    const fwd = dx * -Math.sin(this.yaw) + dz * -Math.cos(this.yaw), right = dx * Math.cos(this.yaw) + dz * -Math.sin(this.yaw);
    const d = document.createElement('div'); d.className = 'dmg-dir'; d.style.setProperty('--a', Math.atan2(right, fwd) + 'rad');
    $('hud').appendChild(d); setTimeout(() => d.remove(), 1400);
  }
  // Top-down picture of the map for the radar (drawn once).
  _radarMap() {
    const k = 4, W = (MAP.maxX - MAP.minX) * k, H = (MAP.maxZ - MAP.minZ) * k;
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    x.fillStyle = '#dfe9f2'; x.fillRect(0, 0, W, H);
    for (const m of MOUNDS) { const g = x.createRadialGradient((m.x - MAP.minX) * k, (m.z - MAP.minZ) * k, 0, (m.x - MAP.minX) * k, (m.z - MAP.minZ) * k, m.r * k); g.addColorStop(0, '#fff'); g.addColorStop(0.7, '#bccbd9'); g.addColorStop(1, '#dfe9f2'); x.fillStyle = g; x.beginPath(); x.arc((m.x - MAP.minX) * k, (m.z - MAP.minZ) * k, m.r * k, 0, 7); x.fill(); }
    for (const b of BOXES) {
      if ((b.h < 0.7 && b.y0 < 0.5) || b.off) continue;
      x.fillStyle = b.kind === 'school' || b.m === 'brick' ? '#8a4a3c' : b.m === 'bus' ? '#e8b51f' : /snow/.test(b.m) ? '#b3c3d1' : '#6c7a88';
      x.fillRect((b.x - b.w / 2 - MAP.minX) * k, (b.z - b.d / 2 - MAP.minZ) * k, b.w * k, b.d * k);
    }
    this.radarImg = c;
  }
  drawRadar(now) {
    const cv = $('radar'); if (!cv || this.noRender) return;
    if (now - (this._radarT || 0) < 0.066) return; this._radarT = now;
    const x = cv.getContext('2d'), S = cv.width, R = S / 2, k = S / 64; // 64 m across
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), px = this.pos.x, pz = this.pos.z;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, S, S);
    x.save(); x.beginPath(); x.arc(R, R, R - 2, 0, 7); x.clip();
    x.fillStyle = '#c9d6e2'; x.fillRect(0, 0, S, S);
    x.setTransform(k * cy, k * sy, -k * sy, k * cy, R - k * (cy * px - sy * pz), R - k * (sy * px + cy * pz));
    x.drawImage(this.radarImg, MAP.minX, MAP.minZ, MAP.maxX - MAP.minX, MAP.maxZ - MAP.minZ);
    const dot = (wx, wz, r, fill, stroke) => { x.beginPath(); x.arc(wx, wz, r / k, 0, 7); x.fillStyle = fill; x.fill(); if (stroke) { x.lineWidth = 1.5 / k; x.strokeStyle = stroke; x.stroke(); } };
    if (this.hz) { x.beginPath(); x.arc(this.hz[0], this.hz[1], C.HILL_R, 0, 7); x.fillStyle = ['rgba(255,255,255,.6)', 'rgba(232,72,63,.6)', 'rgba(47,140,255,.6)', 'rgba(170,90,255,.6)'][this.hz[2]]; x.fill(); x.lineWidth = 2 / k; x.strokeStyle = '#fff'; x.stroke(); }
    for (const P of this.pings) { x.beginPath(); x.arc(P.at[0], P.at[1], 2.2, 0, 7); x.fillStyle = '#ff3b30'; x.fill(); x.lineWidth = 2 / k; x.strokeStyle = '#fff'; x.stroke(); }
    for (const S2 of this.strikeFx) { x.beginPath(); x.arc(S2.at[0], S2.at[1], 8, 0, 7); x.fillStyle = 'rgba(255,60,40,.4)'; x.fill(); }
    if (this.flagState) for (const [tm, fx, , fz] of this.flagState) { x.fillStyle = TEAMS[tm].css; x.fillRect(fx - 1.3, fz - 1.3, 2.6, 2.6); }
    if (this.tankVis?.alive) { x.fillStyle = this.tankDriver ? '#ff8a3a' : '#7d8a96'; x.fillRect(this.tankVis.x - 1.6, this.tankVis.z - 1.6, 3.2, 3.2); }
    if (this.heliVis?.alive) dot(this.heliVis.x, this.heliVis.z, 5, this.heliDriver ? '#ff8a3a' : '#7d8a96', '#fff');
    for (const G of GYMS) { x.fillStyle = '#ffa630'; x.fillRect(G.x - 1.2, G.z - 0.5, 2.4, 1.0); }
    for (const m of this.patrolMeshes) if (m.alive) dot(m.cur.x, m.cur.z, 4, '#ff6a5a');
    for (const m of this.mons.values()) dot(m.cur.x, m.cur.z, m.type === 'yeti' ? 8 : 4, m.type === 'yeti' ? '#ff2b2b' : '#ff6a5a', m.type === 'yeti' ? '#fff' : null);
    const spotted = now < this.droneUntil;
    for (const [, p] of this.players) {
      if (!p.seen) continue;
      const enemy = this.isEnemy(p.info);
      if (enemy && !(spotted || p.firing || p.cur.distanceTo(this.pos) < 5)) continue;
      dot(p.cur.x, p.cur.z, enemy ? 4.5 : 4, enemy ? '#ff2b2b' : '#' + new THREE.Color(p.info.color).getHexString(), enemy ? '#fff' : '#0b1620');
    }
    x.restore(); x.setTransform(1, 0, 0, 1, 0, 0);
    x.beginPath(); x.moveTo(R, R - 8); x.lineTo(R + 6, R + 6); x.lineTo(R, R + 3); x.lineTo(R - 6, R + 6); x.closePath(); x.fillStyle = '#ffd23f'; x.fill(); x.strokeStyle = '#0b1620'; x.lineWidth = 1.5; x.stroke();
    if (spotted) { const a = now * 3; x.beginPath(); x.moveTo(R, R); x.lineTo(R + Math.sin(a) * R, R - Math.cos(a) * R); x.strokeStyle = 'rgba(255,60,40,.7)'; x.lineWidth = 2; x.stroke(); }
    cv.classList.toggle('enemy-drone', now < this.enemyDroneUntil);
  }
  updateStreakFx(dt, now) {
    const up = now < Math.max(this.droneUntil, this.enemyDroneUntil);
    this.droneMesh.visible = up;
    if (up) { const a = now * 0.35; this.droneMesh.position.set(Math.sin(a) * 22, 26, Math.cos(a) * 16); this.droneMesh.rotation.y = a + Math.PI / 2; this.droneMesh.userData.rotors.forEach((r) => { r.rotation.y += dt * 40; }); }
    for (const [, p] of this.players) {
      const show = now < this.droneUntil && p.alive && this.isEnemy(p.info) && !p.inTank;
      if (show && !p.spot) { p.spot = glow(0xff2b2b, 0.9); this.scene.add(p.spot); }
      if (p.spot) { p.spot.visible = show; if (show) p.spot.position.set(p.cur.x, p.cur.y + 2.55 + Math.sin(now * 6) * 0.06, p.cur.z); }
    }
    for (let i = this.strikeFx.length - 1; i >= 0; i--) {
      const S = this.strikeFx[i], t = now - S.t0;
      S.ring.material.opacity = 0.5 + Math.sin(t * 14) * 0.3;
      const tp = S.d + C.STRIKE_GAP * C.STRIKE_N / 2, sp = 45;
      S.jet.position.set(S.at[0] + Math.sin(S.dir) * (t - tp) * sp, 24, S.at[1] + Math.cos(S.dir) * (t - tp) * sp);
      if (!S.roared && t > tp - 1.2) { S.roared = true; play('jet', 0.8); }
      if (t > tp + 3) { this.scene.remove(S.ring); this.scene.remove(S.jet); this.strikeFx.splice(i, 1); }
    }
    if (this.hz) {
      const H = this.hillMesh, own = this.hz[2];
      H.visible = true; H.position.set(this.hz[0], groundAt(this.hz[0], this.hz[1], 1), this.hz[1]);
      const col = own === 1 ? TEAMS.red.color : own === 2 ? TEAMS.blue.color : own === 3 ? (Math.sin(now * 10) > 0 ? TEAMS.red.color : TEAMS.blue.color) : 0xffffff;
      H.userData.mats.forEach((m) => m.color.setHex(col));
      H.userData.wall.material.opacity = 0.12 + Math.sin(now * 3) * 0.05;
      if (!this.noRender && Math.random() < dt * 6) this.burst([this.hz[0] + (Math.random() - 0.5) * 0.4, H.position.y + 1.1, this.hz[1] + (Math.random() - 0.5) * 0.4], 2, 0.25);
    } else this.hillMesh.visible = false;
  }
  bombLaunch() {
    const o = this.eyePos().clone().addScaledVector(this.aimDir(), 0.5).addScaledVector(new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw)), 0.3); o.y -= 0.25;
    return { oa: [+o.x.toFixed(3), +o.y.toFixed(3), +o.z.toFixed(3)], va: aimVelocity(this.yaw, Math.min(1.2, this.pitch + 0.3), C.BOMB_SPEED, 1).map((n) => +n.toFixed(3)) };
  }
  // Simulate the grenade (same physics as the real one) to draw its path and where it bursts.
  updateArc() {
    const bomb = this.aimingBomb && this.alive && this.bombs > 0;
    const ball = !bomb && this.aimHelp && this.charging && this.alive && !this.zoom && !this.inTank && !this.inHeli && this.mount < 0;
    this.arcRing.visible = bomb; this.arc.visible = bomb || ball; this.bull.visible = ball;
    if (ball) { this.throwArc(); return; }
    if (!bomb) return;
    const { oa, va } = this.bombLaunch();
    const b = { p: oa.slice(), v: va.slice(), life: 0 }, dt = 1 / 120, cam = this.camera.position;
    let n = 0, acc = 0, last = b.p.slice();
    for (let t = 0; t < C.BOMB_FUSE && n < 40; t += dt) {
      const prev = b.p.slice(), hit = stepBall(b, dt);
      if (hit && hit.type === 'world') bounceBall(b, prev);
      acc += Math.hypot(b.p[0] - last[0], b.p[1] - last[1], b.p[2] - last[2]); last = b.p.slice();
      if (acc >= 0.7) {
        acc = 0; const o = this.arc.children[n++]; o.position.set(b.p[0], b.p[1], b.p[2]);
        o.scale.setScalar(Math.max(0.5, o.position.distanceTo(cam) * 0.05));
      }
    }
    this.arc.children.forEach((d, i) => { d.visible = i < n; });
    this.arcRing.position.set(b.p[0], groundAt(b.p[0], b.p[2], b.p[1] + 0.3) + 0.06, b.p[2]);
    this.arcRing.rotation.y += 0.02;
  }
  // Charged snowball: dotted path + bullseye where it will land (turns red if it would hit someone).
  throwArc() {
    const { oa, va } = this.throwLaunch(this.yaw, this.pitch, Math.max(0.15, this.charge));
    const b = { p: oa.slice(), v: va.slice(), life: 0 }, dt = 1 / 90, cam = this.camera.position;
    let n = 0, acc = 0, last = b.p.slice(), foe = false;
    const near = []; for (const p of this.others()) if (p.alive && !p.inTank && p.cur.distanceTo(cam) < 90) near.push(p);
    for (let t = 0; t < 3.5; t += dt) {
      const was = b.p.slice(), hit = stepBall(b, dt);
      acc += Math.hypot(b.p[0] - last[0], b.p[1] - last[1], b.p[2] - last[2]); last = b.p.slice();
      if (acc >= 1.1 && n < 40) { acc = 0; const o = this.arc.children[n++]; o.position.set(b.p[0], b.p[1], b.p[2]); o.scale.setScalar(Math.max(0.35, o.position.distanceTo(cam) * 0.035)); }
      if (hit) break;
      const pl = near.find((p) => this.touches(was, b.p, p));
      if (pl) { foe = this.isEnemy(pl.info); break; }
    }
    this.arc.children.forEach((d, i) => { d.visible = i < n; });
    const d = Math.max(1, cam.distanceTo(new THREE.Vector3(...b.p)));
    this.bull.position.set(b.p[0], b.p[1] + 0.05, b.p[2]); this.bull.scale.setScalar(Math.min(2.4, d * 0.045) * (foe ? 1.25 + Math.sin(performance.now() / 70) * 0.1 : 1));
    this.bull.material.color.setHex(foe ? 0xff7070 : 0xffffff);
  }
  // Blow an object apart into flying chunks (snowmen, the chopper).
  shatter(obj, power = 1) {
    if (this.noRender) return;
    obj.updateMatrixWorld(true);
    const c = new THREE.Vector3(); obj.getWorldPosition(c);
    obj.traverse((m) => {
      if (!m.isMesh || !m.visible) return;
      const d = m.clone(); m.getWorldPosition(d.position); m.getWorldQuaternion(d.quaternion); m.getWorldScale(d.scale);
      this.scene.add(d);
      const out = d.position.clone().sub(c); out.y = 0; out.normalize();
      const v = out.multiplyScalar((2 + Math.random() * 4) * power); v.y = (3 + Math.random() * 5) * power;
      this.debris.push({ m: d, v, w: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(14), life: 2.4 + Math.random() });
    });
    for (let i = 0; i < 10; i++) this.chunk([c.x, c.y + 1, c.z], 0.08 + Math.random() * 0.12, 6 * power);
  }
  chunk(at, size, sp = 3) {
    if (this.noRender || !at) return;
    const m = snowChunk(size); m.position.set(at[0], at[1], at[2]); this.scene.add(m);
    this.debris.push({ m, v: new THREE.Vector3((Math.random() - 0.5) * sp, Math.random() * sp * 0.8 + 1, (Math.random() - 0.5) * sp), w: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(10), life: 1.6 + Math.random() });
  }
  // ---------- wrecked things ----------
  wreckFx(i, at) {
    const b = setBroken(i, true), list = this.pieces?.get(i); if (!b || !list) return;
    this.sky.treeLights(b, false); this._radarMap();
    const g = pullPieces(list, b.x, b.z); if (this.noRender || !at) { g.children.forEach((m) => m.geometry.dispose()); return; }
    let dx = b.x - at[0], dz = b.z - at[2]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const big = b.brk === 'tree' || b.brk === 'car';
    if (big) { this.scene.add(g); this.wreckage.push({ g, kind: b.brk, t: 0, dx, dz, vy: 9.5, y: 0, sp: 4 + Math.random() * 3, spin: Math.random() < 0.5 ? -1 : 1 }); }
    else {
      const ice = b.brk === 'wall', mat = ice ? this.M.snowblock : b.brk === 'bin' ? this.M.green : this.M.woodtable, n = Math.min(16, 6 + Math.round(b.w * b.d * b.h));
      for (let k = 0; k < n; k++) {
        const s = 0.28 + Math.random() * 0.42, m = new THREE.Mesh(this.brickGeo ||= new THREE.BoxGeometry(1, 1, 1), mat); m.scale.set(s * (ice ? 1.4 : 1.8), s * (ice ? 1 : 0.3), s * 0.9); m.castShadow = true;
        m.position.set(b.x + (Math.random() - 0.5) * b.w, 0.3 + Math.random() * b.h, b.z + (Math.random() - 0.5) * b.d); m.rotation.set(Math.random() * 3, Math.random() * 3, 0); this.scene.add(m);
        this.debris.push({ m, v: new THREE.Vector3(dx * (2 + Math.random() * 6) + (Math.random() - 0.5) * 4, 3 + Math.random() * 7, dz * (2 + Math.random() * 6) + (Math.random() - 0.5) * 4), w: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(14), life: 3 + Math.random() * 1.5 });
      }
      g.children.forEach((m) => m.geometry.dispose());
    }
    this.burst([b.x, Math.min(1.2, b.h * 0.6), b.z], 90, 1.8); this.play3d(b.brk === 'wall' ? 'boom' : 'cannon', new THREE.Vector3(b.x, 1, b.z));
  }
  rebuilt(i) { if (!setBroken(i, false)) return; const b = BOXES[i], l = this.pieces?.get(i); if (l && l[0]?.keep) { putPieces(l); this.burst([b.x, 0.8, b.z], 40, 1.2); this.sky.treeLights(b, true); this._radarMap(); } }
  // Trees fall over; parked cars get blown into the air, land on their roof, then vanish in a puff.
  updateWreckage(dt) {
    for (let i = this.wreckage.length - 1; i >= 0; i--) {
      const W = this.wreckage[i], g = W.g; W.t += dt;
      if (W.kind === 'tree') { const a = Math.min(1.5, W.t * W.t * 1.6); g.quaternion.setFromAxisAngle(W.ax ||= new THREE.Vector3(W.dz, 0, -W.dx).normalize(), a); if (a >= 1.5 && !W.hit) { W.hit = true; this.burst([g.position.x + W.dx * 4, 0.4, g.position.z + W.dz * 4], 90, 1.6); this.shake = Math.max(this.shake, 0.3 - this.pos.distanceTo(g.position) / 60); } }
      else {
        W.vy -= 16 * dt; W.y += W.vy * dt; if (W.y > 0) { g.position.x += W.dx * W.sp * dt; g.position.z += W.dz * W.sp * dt; }
        const rest = 1.45, k = Math.min(1, W.t / 1.15); g.rotation.set(W.spin * Math.PI * k, 0, W.spin * 0.5 * Math.sin(k * Math.PI));
        const base = rest * (1 - Math.cos(Math.PI * k)) / 2;
        if (W.y <= 0 && W.vy < 0) { W.y = 0; if (W.vy < -4) { this.burst([g.position.x, 0.4, g.position.z], 100, 1.8); this.play3d('boom', g.position); W.vy = 2.6; } else W.vy = 0; } g.position.y = W.y + base;
        if (W.t > 1 && Math.random() < dt * 5) this.smoke([g.position.x, 1.2, g.position.z], true);
      }
      if (W.t > 6) { this.burst([g.position.x, 0.8, g.position.z], 70, 1.4); this.scene.remove(g); g.children.forEach((m) => m.geometry.dispose()); this.wreckage.splice(i, 1); }
    }
  }
  // A snow shell going off: a big white fountain, flying chunks, a flash, and a crater.
  shellFx(at) {
    if (this.noRender) return;
    this.burst(at, 150, 2.4); for (let i = 0; i < 14; i++) this.chunk([at[0], at[1] + 0.3, at[2]], 0.12 + Math.random() * 0.24, 11); for (let i = 0; i < 3; i++) this.smoke([at[0], at[1] + 0.4, at[2]], false);
    const y = groundAt(at[0], at[2], at[1] + 0.4); if (at[1] - y > 1.2) return;
    if (!this.craters) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), gr = x.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(52,62,80,.85)'); gr.addColorStop(0.45, 'rgba(84,100,126,.7)'); gr.addColorStop(0.62, 'rgba(255,255,255,.75)'); gr.addColorStop(0.8, 'rgba(200,216,236,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = 50 + (i % 2) * 11 + Math.random() * 4; x.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } x.fill(); this.craterMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); this.craterGeo = new THREE.PlaneGeometry(4.6, 4.6); this.craterGeo.rotateX(-Math.PI / 2); this.craters = []; }
    const m = new THREE.Mesh(this.craterGeo, this.craterMat); m.position.set(at[0], y + 0.03 + (this.craters.length % 5) * 0.003, at[2]); m.rotation.y = Math.random() * 6; m.renderOrder = 1; this.scene.add(m); this.craters.push(m); if (this.craters.length > 14) this.scene.remove(this.craters.shift());
  }

  updateDebris(dt) {
    this.updateWreckage(dt);
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const D = this.debris[i]; D.life -= dt;
      D.v.y -= 16 * dt; D.m.position.addScaledVector(D.v, dt);
      D.m.rotation.x += D.w.x * dt; D.m.rotation.y += D.w.y * dt; D.m.rotation.z += D.w.z * dt;
      const g = groundAt(D.m.position.x, D.m.position.z, D.m.position.y + 0.3);
      if (D.m.position.y < g + 0.05) { D.m.position.y = g + 0.05; D.v.multiplyScalar(0.45); D.v.y = Math.abs(D.v.y) * 0.4; D.w.multiplyScalar(0.6); }
      if (D.life < 0.5) D.m.scale.multiplyScalar(1 - dt * 5);
      if (D.life <= 0) { this.scene.remove(D.m); this.debris.splice(i, 1); }
    }
  }
  aimDir(yaw = this.yaw, pitch = this.pitch) { return new THREE.Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)); }
  // Where the crosshair is pointing in the world (skips the vehicle you're in). Vehicle guns aim here.
  aimPoint(max = 150) {
    const o = this.camera.position, d = this._aimD || (this._aimD = new THREE.Vector3()); this.camera.getWorldDirection(d);
    const skip = this.inHeli ? 'heli' : this.inTank ? 'tank' : null;
    const foes = [];
    for (const p of this.others()) if (p.alive && !p.inTank) foes.push(p);
    for (let t = 1.2, step = 0.35; t < max; t += step) {
      step = t < 25 ? 0.35 : t < 60 ? 0.6 : 1.0;
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      const b = solidAt(x, y, z);
      if (b && !(skip && b.vehicle === skip)) return { p: [x, Math.max(0.03, y), z], d: t, foe: false };
      for (const p of foes) { const c = p.cur, w = p.type ? MON[p.type].r + 0.15 : 0.55; if (Math.abs(x - c.x) < w && Math.abs(z - c.z) < w && y > c.y && y < c.y + (p.type ? MON[p.type].h : 1.9)) return { p: [x, y, z], d: t, foe: this.isEnemy(p.info), who: p }; }
      for (const m of this.patrolMeshes) if (m.alive && Math.abs(x - m.cur.x) < 0.7 && Math.abs(z - m.cur.z) < 0.7 && y > m.cur.y && y < m.cur.y + 2.1) return { p: [x, y, z], d: t, foe: true };
    }
    return { p: [o.x + d.x * max, o.y + d.y * max, o.z + d.z * max], d: max, foe: false, sky: true };
  }
  heliCenter() { const H = this.heliGun ? this.heliVis : this.myHeli; return [H.x, H.y + 0.8, H.z]; }
  // Start just outside the chopper on the line to the target, so shots don't hit our own hull.
  fromHeli(T, out = 2.6, dy = 0) { const c = this.heliCenter(); c[1] += dy; const l = Math.hypot(T[0] - c[0], T[1] - c[1], T[2] - c[2]) || 1; return c.map((n, i) => n + (T[i] - c[i]) / l * out); }
  fireMg(now) {
    const u = TURRETS[this.mount]; if (!u && !this.inHeli) return;
    this.lastMg = now; this.mgHeat += C.MG_EVERY * 1.0;
    const A = this.aimPt || this.aimPoint(), sp = 0.006 * Math.min(A.d, 90) + 0.04;
    const T = [A.p[0] + (Math.random() - 0.5) * sp * 2, A.p[1] + (Math.random() - 0.5) * sp * 2, A.p[2] + (Math.random() - 0.5) * sp * 2];
    let o;
    if (this.inHeli) o = this.fromHeli(T);
    else { const piv = new THREE.Vector3(u.x, (u.y || 0) + 1.22, u.z).addScaledVector(this.aimDir(), 1.0); o = [piv.x, piv.y, piv.z]; }
    const oa = o.map((n) => +n.toFixed(3)), va = solveAim(o, T, C.MG_SPEED, 4).map((n) => +n.toFixed(3));
    this.addBall('L' + this.localBallSeq++, this.myId, oa, va, 'mg');
    this.send({ t: 'th', o: oa, v: va, k: 'mg' });
    this.turretSpin = 0.25; if (this.inHeli) this.heliMesh.userData.spin = 0.25; play('mg', 0.6);
  }
  fireShell(now) {
    const T = this.myTank; this.lastShell = now;
    const A = this.aimPt || this.aimPoint();
    const o = new THREE.Vector3(T.x, 1.44, T.z).addScaledVector(this.aimDir(), 2.9);
    const oa = [+o.x.toFixed(3), +o.y.toFixed(3), +o.z.toFixed(3)], va = solveAim(oa, A.p, C.TANK_SHELL, 9).map((n) => +n.toFixed(3));
    this.addBall('L' + this.localBallSeq++, this.myId, oa, va, 'shell');
    this.send({ t: 'th', o: oa, v: va, k: 'shell' });
    this.shake = Math.max(this.shake, 0.35); this.burst(oa, 14, 0.6); play('cannon'); this.cockpit?.fire(); T.v -= Math.cos(this.yaw - T.ry) * 1.6; // the gun kicks
  }
  // Pilot's snow rockets (burst like tank shells).
  fireRocket(now) {
    this.lastRocket = now;
    const A = this.aimPt || this.aimPoint(), o = this.fromHeli(A.p, 2.8, -0.5);
    const oa = o.map((n) => +n.toFixed(3)), va = solveAim(o, A.p, C.ROCKET_SPEED, 9).map((n) => +n.toFixed(3));
    this.addBall('L' + this.localBallSeq++, this.myId, oa, va, 'shell');
    this.send({ t: 'th', o: oa, v: va, k: 'rocket' });
    this.shake = Math.max(this.shake, 0.25); this.burst(oa, 12, 0.5); play('cannon', 0.8);
  }
  spray(o, dir) {
    if (this.noRender) return;
    const n = 7, pos = new Float32Array(n * 3), vel = [];
    for (let i = 0; i < n; i++) {
      pos.set([o.x, o.y, o.z], i * 3);
      const s = 8 + Math.random() * 5;
      vel.push([dir.x * s + (Math.random() - 0.5) * 3.2, dir.y * s + (Math.random() - 0.5) * 3.2 + 1, dir.z * s + (Math.random() - 0.5) * 3.2]);
    }
    const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(gm, new THREE.PointsMaterial({ size: 0.32, map: this.flakeTex, color: 0xcff6ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.scene.add(pts); this.particles.push({ pts, vel, life: 0.5, max: 0.5, grav: 2 });
  }
  puff(at, n = 3, size = 0.35, life = 1.4) {
    if (this.noRender || !at) return;
    const pos = new Float32Array(n * 3), vel = [];
    for (let i = 0; i < n; i++) { pos.set([at[0] + (Math.random() - 0.5) * 0.1, at[1], at[2] + (Math.random() - 0.5) * 0.1], i * 3); vel.push([(Math.random() - 0.5) * 0.3, 0.25 + Math.random() * 0.3, (Math.random() - 0.5) * 0.3]); }
    const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(gm, new THREE.PointsMaterial({ size, map: this.flakeTex, transparent: true, opacity: 0.45, depthWrite: false }));
    this.scene.add(pts); this.particles.push({ pts, vel, life, max: life, grav: -0.15, op: 0.45 });
  }
  // Smoke from a damaged vehicle: grey when hurt, thick black (plus sparks) when it's about to blow.
  smoke(at, dark) {
    if (this.noRender || !at) return;
    const n = 3, pos = new Float32Array(n * 3), vel = [];
    for (let i = 0; i < n; i++) { pos.set([at[0] + (Math.random() - 0.5) * 0.9, at[1] + Math.random() * 0.3, at[2] + (Math.random() - 0.5) * 0.9], i * 3); vel.push([(Math.random() - 0.5) * 0.7, 1.5 + Math.random() * 1.0, (Math.random() - 0.5) * 0.7]); }
    const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const size0 = dark ? 1.5 : 1.3;
    const pts = new THREE.Points(gm, new THREE.PointsMaterial({ size: size0, map: this.flakeTex, color: dark ? 0x26262b : 0x5d636b, transparent: true, opacity: 0.6, depthWrite: false }));
    this.scene.add(pts); this.particles.push({ pts, vel, life: dark ? 2.8 : 2.2, max: dark ? 2.8 : 2.2, grav: -0.25, op: dark ? 0.62 : 0.55, size0, grow: dark ? 3.2 : 2.6 });
  }
  sparks(at) {
    if (this.noRender || !at) return;
    const n = 4, pos = new Float32Array(n * 3), vel = [];
    for (let i = 0; i < n; i++) { pos.set(at, i * 3); vel.push([(Math.random() - 0.5) * 3, 2 + Math.random() * 3, (Math.random() - 0.5) * 3]); }
    const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(gm, new THREE.PointsMaterial({ size: 0.18, map: this.flakeTex, color: 0xff8a2a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.scene.add(pts); this.particles.push({ pts, vel, life: 0.6, max: 0.6, grav: 6 });
  }
  damageSmoke(dt, frac, at) {
    if (!(frac < 0.6) || frac <= 0) return;
    const dark = frac < 0.3;
    if (Math.random() < dt * (dark ? 8 : 7)) this.smoke(at, dark);
    if (dark && Math.random() < dt * 5) this.sparks(at);
  }
  boomFx(at, big) {
    this.burst(at, big ? 70 : 45, big ? 1.8 : 1.4);
    if (!this.noRender) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.6, 32), new THREE.MeshBasicMaterial({ color: 0xe8f6ff, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(at[0], Math.max(0.05, at[1] - 0.3), at[2]); this.scene.add(ring);
      const fl = glow(0xcff4ff, 5); fl.position.set(at[0], at[1], at[2]); this.scene.add(fl);
      this.rings = this.rings || []; this.rings.push({ ring, fl, t: 0, R: big ? C.BOMB_R : C.TANK_SPLASH });
    }
    const d = this.pos.distanceTo(new THREE.Vector3(...at));
    this.shake = Math.max(this.shake, Math.max(0, 0.6 - d / 25));
    play('boom', Math.max(0.15, 1 - d / 50));
  }
  dropPrint(x, z, ry, side) {
    if (this.noRender || Math.abs(x - 10) < 22 && Math.abs(z) < 13) return; // not on the asphalt
    const o = this._pm; o.position.set(x + Math.cos(ry) * 0.13 * side, 0.025, z - Math.sin(ry) * 0.13 * side); o.rotation.set(0, ry, 0); o.updateMatrix();
    this.prints.setMatrixAt(this.printIdx, o.matrix); this.printIdx = (this.printIdx + 1) % 260; this.prints.count = Math.min(260, this.prints.count + 1); this.prints.instanceMatrix.needsUpdate = true;
  }
  buildSnowman() {
    if (!this.alive || this.phase === 'end') return;
    if (this.ammo < C.SNOWMAN_COST) { play('empty'); this.flashAmmo(); this.toast(`A snowman takes ${C.SNOWMAN_COST} snowballs. Hold R to scoop more.`); return; }
    this.ammo -= C.SNOWMAN_COST; this.fpLungeT = 0.3; play('pickup'); this.send({ t: 'build' }); this.updateHud();
  }
  screenSplat(head) {
    const d = document.createElement('div'); d.className = 'screen-splat' + (head ? ' big' : '');
    d.style.left = 15 + Math.random() * 55 + '%'; d.style.top = 10 + Math.random() * 35 + '%'; d.style.setProperty('--r', (Math.random() * 60 - 30) + 'deg');
    document.body.appendChild(d); setTimeout(() => d.remove(), 3600);
  }
  mySnowmen() { let n = 0; for (const m of this.snowmen.values()) if (m.owner === this.myId) n++; return n; }
  snowmanTip() {
    const now = performance.now() / 1000;
    if (now - this.lastQTip < 45 || this.ammo < C.SNOWMAN_COST || this.mySnowmen() || this.inTank || this.inHeli || this.mount >= 0) return;
    this.lastQTip = now; this.toast('💡 Under fire? Press Q to build a snowman shield right in front of you.');
    const d = $('dock')?.querySelector('[data-k="Q"]'); if (d) { d.classList.remove('nudge'); void d.offsetWidth; d.classList.add('nudge'); }
  }
  toast(text) { const t = $('toast'); t.onanimationend = () => t.classList.remove('on'); t.textContent = this.tx(text); t.classList.remove('on'); void t.offsetWidth; t.classList.add('on'); }
  flashAmmo() { const a = $('ammo'); a.classList.remove('flash'); void a.offsetWidth; a.classList.add('flash'); }

  eyePos() { return new THREE.Vector3(this.pos.x, this.pos.y + (this.crouch ? C.EYE_CROUCH : C.EYE), this.pos.z); }

  // ---------------- network messages ----------------
  async onMessage(msg) {
    const name = (id) => (String(id).startsWith('patrol') ? 'the Frosty Patrol' : monType(id) ? MON[monType(id)].name : id === this.myId ? this.me.name : this.players.get(id)?.info.name) || '?';
    const tag = (id) => monType(id) ? `<b style="color:#ff8a7a">${MON[monType(id)].name}</b>` : String(id).startsWith('patrol') ? '<b style="color:#ff6a5a">☃ Frosty Patrol</b>' : `<b style="color:${this.cssColor(id)}">${esc(name(id))}</b>`;
    switch (msg.t) {
      case 'welcome':
        this.myId = msg.you; this.mode = msg.mode; this.phase = msg.phase; this.timeLeft = msg.tl; this.caps = msg.caps || { red: 0, blue: 0 };
        for (const p of msg.roster) await this.addPlayer(p);
        this.pos.set(msg.spawn[0], msg.spawn[1], msg.spawn[2]); this.yaw = msg.spawn[3]; this.alive = true;
        this.setEnv(msg.env, true); for (const i of msg.wrecks || []) this.wreckFx(i, null); this.applyMyColor();
        for (const sm of msg.snowmen || []) this.addSnowmanVisual(sm);
        (msg.powers || []).forEach((on, i) => { if (this.powerMeshes[i]) this.powerMeshes[i].visible = !!on; });
        (msg.tur || []).forEach((u, i) => { this.turretUsers[i] = u; });
        this.tankDriver = msg.tank || null; this.heliDriver = msg.heli || null;
        for (const tr of msg.traps || []) this.addTrapVisual(tr);
        this.mind = msg.mind ? { owner: msg.mind[0], team: msg.mind[1] || null, left: msg.mind[2] } : null;
        this.onEvent('welcome', msg);
        this.updateHud();
        break;
      case 'info': {
        const q = this.players.get(msg.p.id);
        if (q) { Object.assign(q.info, msg.p); this.recolor(q); } else if (msg.p.id === this.myId) { this.selfInfo = msg.p; this.applyMyColor(); }
        this.onEvent('roster'); this.updateHud(); break;
      }
      case 'env': this.setEnv(msg.env); break;
      case 'cards': this.showCards(msg.k, msg.sec); break;
      case 'card': {
        const K = CARDS[msg.k]; if (!K) break;
        if (msg.id === this.myId) { this.hideCards(); this.cards[msg.k] = msg.n; if (msg.k === 'strike') this.rewards.strike += 2; if (msg.k === 'pockets') this.ammo = this.ammoMax(); this.toast(`${K.ic} ${K.name}! ${K.text}.`); play('pickup'); this.updateHud(); }
        else this.addFeed(`${tag(msg.id)} took ${K.ic} ${K.name}`);
        break;
      }
      case 'wreck': this.wreckFx(msg.i, msg.at); if (msg.by === this.myId && this.inTank) { this.cockpit.smashed++; this.shake = Math.max(this.shake, 0.4); this.roundXp += 5; } break;
      case 'rebuilt': if (msg.all) { for (const b of BOXES) if (b.off) this.rebuilt(b.i); for (const W of this.wreckage.splice(0)) this.scene.remove(W.g); for (const m of this.craters?.splice(0) || []) this.scene.remove(m); } else this.rebuilt(msg.i); break;
      case 'splash': this.burst(msg.at, 60, msg.r * 0.6); break;
      case 'sledbonk': this.burst(msg.at, 45, 1.4); this.play3d('splat', new THREE.Vector3(...msg.at)); if (msg.id === this.myId) { play('hit'); this.hitMarker(true); this.shake = 0.5; } break;
      case 'wave': this.hideCards();
        play(msg.boss ? 'siren' : 'horn'); this.toast(msg.boss ? '☃ THE YETI IS HERE! When a red ring shows, JUMP or run!' : msg.n === 1 ? 'Wave 1! Here come the Snow Imps.' : `Wave ${msg.n}! Stay together.`);
        this.announce(msg.boss ? 'The Yeti is here!' : `Wave ${msg.n}.`); break;
      case 'monhit': {
        const m = this.mons.get(msg.i); if (m) { m.wob = 0.35; this.play3d('splat', m.cur); }
        this.burst(msg.at, msg.head ? 26 : 16); this.removeBallNear(msg.at, null, 9); this.applyScores(msg.s);
        if (msg.by === this.myId) { play('hit'); this.hitMarker(msg.head); this.roundXp += 10; }
        break;
      }
      case 'mondie': {
        const m = this.mons.get(msg.i), kind = monType(msg.i);
        if (m) { this.removeBallNear([m.cur.x, m.cur.y + 1, m.cur.z], null, 9); this.shatter(m.g, kind === 'yeti' ? 2 : 1); this.burst([m.cur.x, m.cur.y + 1, m.cur.z], kind === 'yeti' ? 160 : 45, kind === 'yeti' ? 2.4 : 1.2); this.play3d(kind === 'yeti' ? 'boom' : 'splat', m.cur); this.dropMonster(msg.i); }
        if (msg.s) this.applyScores(msg.s);
        if (msg.by && kind !== 'imp') this.addFeed(`${tag(msg.by)} melted ${kind === 'yeti' ? '' : 'an '}${tag(msg.i)}!`.replace('an <b style="color:#ff8a7a">Snow', 'a <b style="color:#ff8a7a">Snow'));
        if (msg.by === this.myId) { play('hit'); this.hitMarker(true); this.streak++; this.roundXp += { imp: 40, bandit: 60, brute: 120, yeti: 300 }[kind] || 40; }
        this.updateHud(); break;
      }
      case 'roar': this.toast('The Yeti called for help!'); this.play3d('boom', this.mons.get(msg.i)?.cur); break;
      case 'yetidown': play('medal'); play('jingle'); this.toast('🎉 You beat the Yeti!'); this.announce('You beat the Yeti!'); break;
      case 'stomp': {
        const ring = new THREE.Group(), mat = (o) => new THREE.MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false });
        ring.add(new THREE.Mesh(new THREE.RingGeometry(C.STOMP_R - 0.3, C.STOMP_R, 48), mat(0.9))); const fill = new THREE.Mesh(new THREE.CircleGeometry(C.STOMP_R, 48), mat(0.3)); ring.add(fill);
        ring.rotation.x = -Math.PI / 2; ring.position.set(msg.at[0], msg.at[1] + 0.07, msg.at[2]); this.scene.add(ring);
        this.stompFx.push({ ring, fill, t: 0, d: msg.d }); const m = this.mons.get(msg.i); if (m) m.stompT = msg.d;
        if (Math.hypot(this.pos.x - msg.at[0], this.pos.z - msg.at[2]) < C.STOMP_R + 3) play('beep'); break;
      }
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
          if (id === this.myId) { this.protect = !!(fl & 4); this.warmth = w; this.toasty = !!(fl & 512); continue; }
          const p = this.players.get(id); if (!p) continue;
          p.tgt.set(x, y, z); p.ry = ry; p.rx = rx; p.alive = !!(fl & 1); p.crouch = !!(fl & 2); p.protect = !!(fl & 4); p.scoop = !!(fl & 8); p.zoom = !!(fl & 16); p.snipe = !!(fl & 32); p.blasting = !!(fl & 64); p.inTank = !!(fl & 128); p.sled = !!(fl & 8192); p.mounted = !!(fl & 256); p.toasty = !!(fl & 512); p.firing = !!(fl & 1024); p.lifting = !!(fl & 2048); p.charge = ch / 9; p.warmth = w;
          if (!p.seen) { p.cur.copy(p.tgt); p.seen = true; }
        }
        this.flagState = msg.fl || null;
        { const was = this.mind; this.mind = msg.mi ? { owner: msg.mi[0], team: msg.mi[1] || null, left: msg.mi[2] } : null; if (was && !this.mind) this.updateHud(); }
        for (const [id, x, y, z, ry] of msg.sm || []) { const m = this.snowmen.get(id); if (m) { m.tgt = [x, y, z]; m.ry = ry; m.army = true; } }
        this.hz = msg.hz || null; if (msg.cp) this.caps = msg.cp;
        (msg.pt || []).forEach(([x, y, z, ry, al, hp], i) => {
          const m = this.patrolMeshes[i]; if (!m) return;
          m.tgt.set(x, y, z); m.ry = ry; m.hp = hp;
          if (al && !m.alive) { m.cur.copy(m.tgt); m.g.visible = true; m.g.scale.setScalar(0.01); m.grow = 0; }
          if (!al && m.alive) m.g.visible = false;
          m.alive = !!al;
        });
        this.syncMonsters(msg.mo); this.wv = msg.wv || null;
        if (msg.hl) { this.hl = msg.hl; this.heliDriver = msg.hl[6] || null; this.heliGunner = msg.hl[8] || null; if (!this.inHeli) setVehicleBox('heli', msg.hl[0], msg.hl[2], !!msg.hl[7], msg.hl[1]); }
        if (msg.tk) { const [x, z, ry, ty, tp, hp, dr, al] = msg.tk; this.tk = { x, z, ry, ty, tp, hp, dr, al }; this.tankDriver = dr || null; if (!this.inTank) setVehicleBox('tank', x, z, !!al); }
        break;
      case 'th':
        this.stats.throwsSeen++;
        if (msg.by === this.myId) break;
        this.addBall('H' + msg.id, msg.by, msg.o, msg.v, msg.k, msg.z);
        { const p = this.players.get(msg.by); if (p) { if (!msg.k || msg.k === 'bomb') p.av.throwT = 0.3; this.play3d({ snipe: 'snipe', mg: 'mg', shell: 'cannon', lrocket: 'cannon' }[msg.k] || 'throw', p.cur); } }
        if (monType(msg.by)) { const m = this.mons.get(msg.by); if (m) { m.armT = 0.4; this.play3d(msg.k === 'yball' ? 'cannon' : 'throw', m.cur); } }
        if (String(msg.by).startsWith('patrol')) { const m = this.patrolMeshes[+msg.by.slice(6)]; if (m) { m.armT = 0.4; this.play3d('throw', m.cur); } }
        if (msg.k === 'mg') { const i = this.turretUsers.indexOf(msg.by); if (i >= 0) this.turretMeshes[i].userData.spin = 0.25; if (msg.by === this.heliDriver) this.heliMesh.userData.spin = 0.25; }
        break;
      case 'hit': {
        this.stats.hitsSeen++;
        this.applyScores(msg.s);
        if (msg.s) this.applyScores(msg.s);
        if (msg.k !== 'blast' || msg.fz) this.burst(msg.at, msg.k === 'mg' ? 8 : 26);
        if (msg.k !== 'blast' && msg.k !== 'bomb' && msg.k !== 'shell' && msg.k !== 'swat' && msg.k !== 'stomp' && msg.k !== 'sled' && msg.k !== 'ram' && msg.k !== 'jacket') this.removeBallNear(msg.at);
        const v = this.players.get(msg.v);
        const how = { strike: '❄ BLIZZARD STRIKE', bomb: '❄ SNOW GRENADE', shell: '❄ SNOW TANK', blast: '🌬 BLIZZARD BLASTER', mg: 'SNOW GUN', snipe: '🎯 SNIPED', lrocket: '🚀 SNOW ROCKET', trap: '🧊 ICE TRAP', yball: '☃ GIANT SNOWBALL', stomp: '🦶 YETI STOMP', swat: '☃ BONKED', jacket: '🧤 JACKET' }[msg.k];
        if (msg.fz) this.addFeed(`${tag(msg.by)} <span class="fz">❄ froze ❄</span> ${tag(msg.v)}${how ? ` <span class="hs">${how}</span>` : msg.head ? ' <span class="hs">HEADSHOT</span>' : ''}`);
        if (msg.v === this.myId) {
          this.damageDir(msg.by);
          if (!msg.fz) this.snowmanTip();
          if (msg.fz) this.killerOf(msg.by);
          if (msg.fz) this.becomeFrozen(name(msg.by), msg.snipe ? 'SNIPED with the Frost Scope' : how ? how.replace(/^\S+ /, '') : msg.head ? 'HEADSHOT' : '');
          else if (msg.k === 'blast') { play('blast', 0.6); this.onEvent('chilled'); }
          else if (msg.pile) play('splat');
          else { play('splat'); this.onEvent('chilled'); this.screenSplat(msg.head); }
        } else {
          if (v && msg.fz) v.alive = false;
          if (v && !msg.fz && msg.k !== 'blast' && !msg.pile) hitAvatar(v.av, msg.head);
          this.play3d('splat', v?.cur);
        }
        if (msg.by === this.myId) { if (msg.k !== 'blast' || msg.fz) play('hit', msg.k === 'mg' ? 0.5 : 1); this.hitMarker(msg.head || msg.fz); this.roundXp += msg.fz ? 100 : msg.k === 'blast' ? 0 : 10; if (msg.fz) this.streak++; if (msg.fz) this.medalPop(msg.head ? 'HEADSHOT FREEZE' : 'FROZE ' + esc(name(msg.v)).toUpperCase(), '+100', false); }
        this.updateHud();
        break;
      }
      case 'mel': {
        this.stats.jacketsSeen++;
        this.applyScores(msg.s);
        this.addFeed(`${tag(msg.by)} put snow down ${tag(msg.v)}’s jacket! <span class="fz">🥶</span>`);
        const v = this.players.get(msg.v), by = this.players.get(msg.by);
        if (by) by.av.throwT = 0.25;
        if (msg.v === this.myId) { play('jacket'); this.jacketT = 1.8; this.damageDir(msg.by); this.killerOf(msg.by); this.becomeFrozen(name(msg.by), 'SNOW DOWN YOUR JACKET'); }
        else { if (v) { v.alive = false; this.burst([v.cur.x, v.cur.y + 1.6, v.cur.z], 30); } this.play3d('jacket', v?.cur); }
        if (msg.by === this.myId) { this.hitMarker(true); this.roundXp += 100; this.streak++; this.medalPop('JACKETED ' + esc(name(msg.v)).toUpperCase(), '+100', false); }
        this.updateHud();
        break;
      }
      case 'whiff': play('empty'); break;
      case 'sm': this.addSnowmanVisual(msg.s); if (msg.by !== this.myId) this.play3d('pickup', new THREE.Vector3(msg.s[1], msg.s[2], msg.s[3])); break;
      case 'smhit': this.hitSnowmanVisual(msg.id, msg.hp, msg.at); this.removeBallNear(msg.at); break;
      case 'smdie': this.removeSnowmanVisual(msg.id); break;
      case 'smclear': for (const id of [...this.snowmen.keys()]) this.removeSnowmanVisual(id); break;
      case 'nobuild': this.ammo = Math.min(this.ammoMax(), this.ammo + C.SNOWMAN_COST); this.toast('No room to build a snowman there.'); this.updateHud(); break;
      case 'pw':
        if (this.powerMeshes[msg.i]) this.powerMeshes[msg.i].visible = !!msg.on;
        { const k = msg.kind || POWER_SPOTS[msg.i]?.kind;
          const label = { snipe: '<b style="color:#7fd0ff">FROST SCOPE</b> 🎯', blaster: '<b style="color:#8ff7ff">BLIZZARD BLASTER</b> 🌬', bombs: '<b style="color:#ff6a5a">SNOW GRENADES</b> ❄', cocoa: '<b style="color:#ffb347">HOT CHOCOLATE</b> ☕', rocket: '<b style="color:#ff9a3a">ROCKET LAUNCHER</b> 🚀', traps: '<b style="color:#7ff0ff">ICE TRAPS</b> 🧊', mind: '<b style="color:#c77dff">SNOW MIND</b> 🧠' }[k];
          if (!msg.on && msg.by && k !== 'cocoa') this.addFeed(`${tag(msg.by)} picked up the ${label}`);
          if (!msg.on && msg.by && k === 'cocoa') this.addFeed(`${tag(msg.by)} drank a ${label}`); }
        break;
      case 'trap': {
        if (msg.ev === 'set') { this.addTrapVisual(msg.tr); if (msg.tr[4] === this.myId) { this.traps = msg.left; this.toast('🧊 Ice trap hidden. Lure them over it!'); this.updateHud(); } }
        else if (msg.ev === 'gone') this.removeTrapVisual(msg.id);
        else if (msg.ev === 'clear') for (const id of [...this.trapMeshes.keys()]) this.removeTrapVisual(id);
        else if (msg.ev === 'snap') {
          this.removeTrapVisual(msg.id);
          const at = msg.at; this.burst([at[0], at[1] + 0.5, at[2]], 60, 1.2);
          if (!this.noRender) { const c = makeTrapModel(); c.scale.setScalar(3.2); c.position.set(at[0], at[1] + 0.9, at[2]); this.scene.add(c); setTimeout(() => this.scene.remove(c), 2500); }
          this.play3d('frozen', new THREE.Vector3(at[0], at[1], at[2]));
          if (msg.v === this.myId) this.toast('🧊 You stepped on a hidden ice trap!');
          else if (msg.by === this.myId) this.medalPop('ICE TRAP!', '+100', false);
        }
        break;
      }
      case 'mind': {
        if (msg.ev === 'on') {
          this.mind = { owner: msg.by, team: msg.team || null, left: msg.s };
          const mine = msg.by === this.myId || (msg.team && msg.team === this.myTeam());
          this.toast(msg.by === this.myId ? '🧠 SNOW MIND! Your team’s snowmen and the Frosty Patrol attack the enemy for 20 seconds. Build more snowmen to grow your army!' : mine ? `🧠 ${esc(name(msg.by))} took over the snowmen! They’re fighting for your team for 20 seconds.` : `⚠ ${esc(name(msg.by))} took over the snowmen! Watch out for 20 seconds.`);
          this.addFeed(`${tag(msg.by)} grabbed the <b style="color:#c77dff">SNOW MIND</b> 🧠`);
          play('horn');
        } else if (msg.ev === 'off') {
          this.mind = null;
          for (const sm of msg.sm || []) { const m = this.snowmen.get(sm[0]); if (m) { m.tgt = [sm[1], sm[2], sm[3]]; } }
          for (const m of this.snowmen.values()) m.army = false;
          this.toast('🧠 The Snow Mind wore off. The snowmen stand still again.');
        }
        this.updateHud();
        break;
      }
      case 'power':
        if (msg.kind === 'snipe') { this.snipe = msg.shots; play('jingle'); this.toast(this.touch ? `FROST SCOPE: ${msg.shots} shots. tap 🔭 ZOOM, then 🎯 SHOOT (either side).` : `FROST SCOPE: ${msg.shots} shots. Hold right-click to zoom, left-click to fire.`); }
        if (msg.kind === 'blaster') { this.blast = msg.fuel; if (msg.fuel > 0) { this.weapon = 'blaster'; play('jingle'); this.toast('BLIZZARD BLASTER: hold left-click to spray frost up close. X switches back to snowballs.'); } else { this.stopBlast(); this.weapon = 'balls'; } }
        if (msg.kind === 'rocket') { this.rockets = msg.rockets; if (msg.rockets > 0) { this.weapon = 'rocket'; play('jingle'); this.toast(this.touch ? `🚀 ROCKET LAUNCHER ×${msg.rockets}: tap 🚀 FIRE. Rockets steer toward the Snow Tank and Snow Chopper. 🔁 switches back to snowballs.` : `🚀 ROCKET LAUNCHER ×${msg.rockets}: left-click fires. Rockets steer toward the Snow Tank and Snow Chopper. X switches back to snowballs.`); } }
        if (msg.kind === 'traps') { this.traps = msg.traps; play('jingle'); this.toast(this.touch ? `🧊 ICE TRAPS ×${msg.traps}: tap 🧊 TRAP to hide one at your feet. Your team can see them; the enemy can't. Anyone who steps on one freezes solid!` : `🧊 ICE TRAPS ×${msg.traps}: press I to hide one at your feet. Your team can see them; the enemy can't. Anyone who steps on one freezes solid!`); }
        if (msg.kind === 'bombs') { this.bombs = msg.bombs; play('jingle'); this.toast(`SNOW GRENADES ×${msg.bombs}: hold G to aim (the arc shows where it bursts), let go to throw.`); }
        if (msg.kind === 'cocoa') { this.toastyUntil = performance.now() / 1000 + msg.s; this.warmth = C.WARM_MAX; play('slurp'); this.toast('☕ Hot chocolate! Fully warm, and Toasty: hits do half for 10 seconds.'); }
        this.updateHud();
        break;
      case 'use': {
        const me = msg.id === this.myId;
        if (msg.what === 'none') { if (me) this.toast('Nothing to use here. E works at a snow gun, the Snow Tank, the Snow Chopper or a 💪 weight bench.'); break; }
        if (msg.what === 'tur') { this.turretUsers[msg.i] = msg.id; if (me) { this.mount = msg.i; this.stopBlast(); this.charging = false; this.yaw = TURRETS[msg.i].ry; this.pitch = 0; this.mgHeat = 0; this.toast('SNOW GUN: hold left-click to fire. Watch the heat. E to get off.'); play('pickup'); } }
        if (msg.what === 'tank') { this.tankDriver = msg.id; if (me) { this.inTank = true; this.stopBlast(); this.charging = false; const T = this.tk || this.tankVis; this.myTank = { x: T.x, z: T.z, ry: T.ry, v: 0 }; this.cockpit ||= new Cockpit(this.camera); this.cockpit.smashed = 0; this.yaw = T.ry; this.pitch = 0.05; this.toast('SNOW TANK: W/S drive, A/D turn, mouse aims, left-click fires. E to climb out.'); play('horn', 0.5); } }
        if (msg.what === 'heli') { this.heliDriver = msg.id; if (me) { this.stopLift(); this.inHeli = true; this.heliGun = false; this.stopBlast(); this.charging = false; const H = this.hl ? { x: this.hl[0], y: this.hl[1], z: this.hl[2], ry: this.hl[3] } : this.heliVis; this.myHeli = { x: H.x, y: H.y, z: H.z, ry: H.ry, vx: 0, vy: 0, vz: 0 }; this.yaw = H.ry; this.pitch = -0.1; this.mgHeat = 0; this.lastRocket = 0; this.toast(this.heliGunner ? 'PILOT: fly with W/S/A/D, Space up, C down. Click fires snow rockets; your gunner has the gun.' : 'PILOT: W/S/A/D fly, Space up, C down. Left-click nose gun, right-click snow rockets. A friend can press E to ride as your gunner, or press B for a bot.'); play('horn', 0.5); } }
        if (msg.what === 'heligun') {
          this.heliGunner = msg.id;
          if (me) { this.stopLift(); this.inHeli = true; this.heliGun = true; this.myHeli = null; this.stopBlast(); this.charging = false; this.yaw = this.heliVis.ry; this.pitch = -0.35; this.mgHeat = 0; this.toast('CHOPPER GUNNER: aim anywhere with the mouse, hold left-click to fire. The bullseye shows where you hit. E to jump out.'); play('horn', 0.5); }
          else if (this.inHeli && !this.heliGun) { const nm = this.players.get(msg.id)?.info.name || 'A teammate'; this.toast(`🎯 ${nm} is on your gun! Your click now fires snow rockets.`); this.announce('Gunner aboard'); play('medal'); }
        }
        if (msg.what === 'off') {
          const i = this.turretUsers.indexOf(msg.id); if (i >= 0) this.turretUsers[i] = null;
          if (this.tankDriver === msg.id) this.tankDriver = null;
          if (this.heliDriver === msg.id) this.heliDriver = null;
          if (this.heliGunner === msg.id) { this.heliGunner = null; if (this.inHeli && !this.heliGun && !me) this.toast('Your gunner jumped out. Left-click is the nose gun again.'); }
          if (me) { if (this.inTank && this.myTank) setVehicleBox('tank', this.myTank.x, this.myTank.z, true); this.mount = -1; this.inTank = false; this.inHeli = false; this.heliGun = false; this.myHeli = null; this.rocketHeld = false; if (msg.p) { this.pos.set(msg.p[0], msg.p[1], msg.p[2]); this.vel.set(0, 0, 0); } }
        }
        this.updateHud();
        break;
      }
      case 'str': {
        if (msg.id === this.myId) {
          const up = msg.s > this.str; this.str = msg.s; this.reps = Math.max(this.reps, msg.r);
          if (up) { const pct = Math.round((strMul(msg.s) - 1) * 100); this.medalPop(`💪 STRENGTH ${msg.s}`, `throws +${pct}% faster & farther`, msg.s >= C.STR_MAX); play('medal'); this.announce(msg.s >= C.STR_MAX ? 'Maximum strength' : 'Strength ' + msg.s); }
          if (this.selfInfo) this.selfInfo.str = msg.s;
          this.liftText(); this.updateHud();
        } else { const p = this.players.get(msg.id); if (p) { p.info.str = msg.s; if (msg.s >= 2) this.chatLine(`<span class="qc">💪 ${esc(p.info.name)} reached strength ${msg.s} at the weight yard</span>`); } }
        break;
      }
      case 'gunner': if (!msg.ok) this.toast(msg.why === 'low' ? 'Fly down low first so a bot can hop on the gun.' : MODES[this.mode]?.teams ? 'No bot team mates around. Add bots from the Esc menu.' : 'No bots around. Add bots from the Esc menu.'); break;
      case 'boom': {
        this.removeBallNear(msg.at, msg.k, 64);
        this.boomFx(msg.at, msg.k === 'bomb' || msg.k === 'strike' || msg.k === 'lrocket' || msg.k === 'stomp'); if (msg.k === 'strike' || msg.k === 'lrocket') this.burst(msg.at, 50, 1.6); if (msg.k === 'shell' || msg.k === 'strike' || msg.k === 'lrocket') this.shellFx(msg.at);
        if (msg.k === 'lrocket') for (let i = 0; i < 6; i++) this.smoke(msg.at, true);
        break;
      }
      case 'pthit': { const m = this.patrolMeshes[msg.i]; if (m) { m.wob = 0.4; this.burst(msg.at, 18); for (let i = 0; i < 4; i++) this.chunk(msg.at, 0.07 + Math.random() * 0.08, 4); } this.removeBallNear(msg.at); break; }
      case 'ptdie': {
        const m = this.patrolMeshes[msg.i]; if (m) { m.alive = false; this.shatter(m.g, 1.3); m.g.visible = false; this.burst([m.cur.x, m.cur.y + 1.2, m.cur.z], 80, 1.5); this.play3d('boom', m.cur); }
        if (msg.s) this.applyScores(msg.s);
        this.addFeed(msg.by ? `${tag(msg.by)} melted a <b style="color:#ff6a5a">☃ Frosty Patrol</b> snowman!` : 'A Frosty Patrol snowman melted');
        if (msg.by === this.myId) { play('jingle'); this.hitMarker(true); }
        break;
      }
      case 'ptback': this.addFeed('<b style="color:#ff6a5a">☃ The Frosty Patrol is back!</b>'); break;
      case 'tkhit': this.burst(msg.at, 14); this.removeBallNear(msg.at); if (msg.v !== 'heli') this.tankVis.hp = msg.hp; break;
      case 'helidie':
        this.boomFx(msg.at, true); this.burst(msg.at, 90, 2); this.shatter(this.heliMesh, 1.2); this.heliMesh.visible = false; this.heliVis.alive = false; setVehicleBox('heli', 0, 0, false);
        if (msg.s) this.applyScores(msg.s);
        this.addFeed(msg.by ? `${tag(msg.by)} <span class="hs">SHOT DOWN</span> the 🚁 Snow Chopper!` : 'The Snow Chopper went down');
        break;
      case 'heliback':
        Object.assign(this.heliVis, { x: HELI_HOME.x, y: 0, z: HELI_HOME.z, ry: HELI_HOME.ry, alive: true }); this.hl = null;
        this.heliMesh.visible = true; setVehicleBox('heli', HELI_HOME.x, HELI_HOME.z, true, 0);
        break;
      case 'tankdie':
        this.boomFx(msg.at, true); this.burst(msg.at, 90, 2); this.tankMesh.visible = false; this.tankVis.alive = false; setVehicleBox('tank', 0, 0, false);
        if (msg.s) this.applyScores(msg.s);
        this.addFeed(msg.by ? `${tag(msg.by)} <span class="hs">DESTROYED</span> the ❄ Snow Tank!` : 'The Snow Tank was destroyed');
        break;
      case 'tankback':
        Object.assign(this.tankVis, { x: TANK_HOME.x, z: TANK_HOME.z, ry: TANK_HOME.ry, ty: TANK_HOME.ry, alive: true }); this.tk = null;
        this.tankMesh.visible = true; setVehicleBox('tank', TANK_HOME.x, TANK_HOME.z, true);
        break;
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
          this.alive = true; this.ammo = this.ammoMax(); this.warmth = C.WARM_MAX; this.mount = -1; this.inTank = false; this.inHeli = false; this.heliGun = false; this.myHeli = null; this.onEvent('thawed'); this.updateHud();
        } else { const p = this.players.get(msg.id); if (p) { p.tgt.set(msg.p[0], msg.p[1], msg.p[2]); p.cur.copy(p.tgt); p.alive = true; } }
        break;
      case 'phase':
        this.phase = msg.phase; this.mode = msg.mode; this.timeLeft = msg.tl; if (msg.caps) this.caps = msg.caps;
        for (const p of msg.roster) { const q = this.players.get(p.id); if (q) { Object.assign(q.info, p); this.recolor(q); } else if (p.id === this.myId) this.selfInfo = p; }
        this.applyMyColor();
        this.hideCards(); if (msg.phase === 'play') { this.cards = {}; this.sled = null; this.rockets = 0; this.traps = 0; this.mind = null; this.ammo = this.ammoMax(); this.snipe = 0; this.blast = 0; this.blasting = false; this.weapon = 'balls'; this.bombs = 0; this.toastyUntil = 0; this.mount = -1; this.inTank = false; this.inHeli = false; this.heliGun = false; this.heliGunner = null; this.myHeli = null; this.str = 0; this.reps = 0; this.stopLift(); this.heliDriver = null; this.rewards = { drone: 0, strike: 0 }; this.streak = 0; this.droneUntil = this.enemyDroneUntil = 0; this.medals = 0; this.roundXp = 0; this.turretUsers.fill(null); this.tankDriver = null; this.balls.forEach((b) => this.scene.remove(b.mesh)); this.balls.clear(); play('horn'); }
        if (msg.phase === 'end') { play('horn'); this.awards = msg.awards || []; this.coopWin = !!msg.win; this.reached = msg.reached || 0; this.syncMonsters(null); this.wv = null; this.endStats = msg.stats || []; }
        this.onEvent('phase', msg); this.updateHud();
        break;
      case 'feed': this.addFeed(esc(msg.text)); break;
      case 'chat': {
        if (this.mutedIds.has(msg.by)) break;
        this.chatLine(`${msg.team ? '<span class="tm">[TEAM]</span> ' : ''}${tag(msg.by)}: ${esc(msg.text)}`);
        if (msg.by !== this.myId) { this.bubble(msg.by, msg.text); play('beep', 0.25); }
        break;
      }
      case 'qc': {
        if (this.mutedIds.has(msg.by)) break;
        const text = CALLOUTS[msg.i] || '';
        this.chatLine(`${msg.team ? '<span class="tm">[TEAM]</span> ' : ''}${tag(msg.by)}: <b class="qc">${esc(text)}</b>`);
        if (msg.by !== this.myId) { this.bubble(msg.by, text); play('beep', 0.4); }
        if (msg.at) {
          const y = groundAt(msg.at[0], msg.at[1], 12), m = glow(0xff3b30, 1.6); m.position.set(msg.at[0], y + 1.5, msg.at[1]); this.scene.add(m);
          this.pings.push({ at: msg.at, y, m, until: performance.now() / 1000 + 6 });
        }
        break;
      }
      case 'medal': {
        if (msg.id === this.myId) {
          this.streak = msg.n;
          if (msg.m.includes('drone')) this.rewards.drone++;
          if (msg.m.includes('strike')) this.rewards.strike++;
          let said = false, i = 0;
          for (const k of msg.m) { const M = MEDALS[k]; if (!M) continue; this.medals++; this.roundXp += 50; setTimeout(() => this.medalPop(M[0], M[1] + ' · +50', true), 250 + 350 * i++); if (M[2] && !said) { said = true; this.announce(M[2]); } }
          play('medal', 0.6);
          if (msg.n >= 3 && !msg.m.includes('drone') && !msg.m.includes('strike')) this.medalPop(`${msg.n} FREEZE STREAK`, '', false);
        }
        const loud = msg.m.filter((k) => ['double', 'triple', 'frenzy', 'payback', 'shutdown', 'unstoppable', 'longshot'].includes(k));
        if (loud.length) this.addFeed(`${tag(msg.id)} <span class="hs">${loud.map((k) => MEDALS[k][0]).join(' · ')}</span>`);
        if (!this.coop && (msg.n === C.STREAK_STRIKE || msg.n === 8)) this.addFeed(`${tag(msg.id)} is on a <span class="hs">${msg.n} FREEZE STREAK</span> 🔥`);
        this.updateHud();
        break;
      }
      case 'drone': {
        const ours = msg.by === this.myId || (MODES[this.mode]?.teams && msg.team && msg.team === this.selfInfo?.team);
        const until = performance.now() / 1000 + msg.s;
        if (ours) { this.droneUntil = until; this.announce('Snow drone online.'); this.addFeed(`${tag(msg.by)} launched a <b>🛸 Snow Drone</b>: enemies on radar`); }
        else { this.enemyDroneUntil = until; this.announce('Enemy snow drone overhead.'); this.addFeed(`⚠ <b style="color:#ff6a5a">Enemy Snow Drone overhead</b>: you're on their radar`); }
        play('beep', 0.6);
        break;
      }
      case 'strike': {
        const ring = new THREE.Mesh(new THREE.RingGeometry(C.STRIKE_R * 0.6, C.STRIKE_R * 0.75, 40), new THREE.MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false, depthTest: false }));
        ring.rotation.x = -Math.PI / 2; ring.renderOrder = 6; ring.position.set(msg.at[0], groundAt(msg.at[0], msg.at[1], 12) + 0.08, msg.at[1]);
        const lane = new THREE.Mesh(new THREE.PlaneGeometry(2.2, C.STRIKE_N * 2.6 + 3), new THREE.MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0.25, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
        lane.rotation.z = -msg.dir; ring.add(lane);
        const jet = makeJet(); jet.rotation.y = msg.dir + Math.PI; this.scene.add(ring); this.scene.add(jet);
        this.strikeFx.push({ at: msg.at, dir: msg.dir, d: msg.d, t0: performance.now() / 1000, ring, jet });
        const ours = msg.by === this.myId || (MODES[this.mode]?.teams && this.players.get(msg.by)?.info.team === this.selfInfo?.team);
        play('siren', ours ? 0.4 : 0.8);
        this.announce(ours ? 'Blizzard strike inbound.' : 'Enemy blizzard strike incoming! Take cover!');
        this.addFeed(`${tag(msg.by)} called in a <span class="hs">❄ BLIZZARD STRIKE</span>`);
        break;
      }
      case 'hill': {
        if (msg.ev === 'move') { this.addFeed('☕ <b>The Hot Cocoa Hill moved!</b> Check your radar.'); this.announce('The hill has moved.'); play('horn', 0.4); }
        if (msg.ev === 'take') { const mine = msg.team === this.selfInfo?.team; this.addFeed(`<b style="color:${TEAMS[msg.team].css}">${TEAMS[msg.team].name}</b> took the hill`); this.announce(mine ? 'We have the hill.' : 'Enemy has the hill.'); }
        break;
      }

      case 'full': this.onEvent('error', 'That game is full.'); break;
      case 'denied': this.onEvent('error', 'This game is for school Google accounts only. Sign in with Google.'); break;
    }
  }

  killerOf(id) {
    const src = this.whereIs(id);
    this.killerAt = src ? src.clone() : null;
  }
  becomeFrozen(byName, how) {
    this.streak = 0; this.frozenT = performance.now() / 1000;
    this.alive = false; this.charging = false; this.charge = 0; this.vel.set(0, 0, 0);
    play('frozen'); this.onEvent('frozen', { by: byName, how });
  }

  get coop() { return !!MODES[this.mode]?.coop; }
  // Everyone on the field that isn't me: players plus snow monsters (which look enough like players to aim at).
  *others() { yield* this.players.values(); yield* this.mons.values(); }
  touches(from, at, p) { return p.type ? monHit(from, at, { type: p.type, x: p.cur.x, y: p.cur.y, z: p.cur.z }) : ballHitsPlayer(at, { x: p.cur.x, y: p.cur.y, z: p.cur.z, crouch: p.crouch }); }
  // Little Kid helper: the enemy closest to the crosshair, if it's near enough to it and in plain view.
  helpTarget(yaw = this.yaw, pitch = this.pitch) {
    if (!this.selfInfo?.kid) return null;
    const o = this.eyePos(), f = this.aimDir(yaw, pitch); let best = null, ba = Infinity;
    for (const p of this.others()) {
      if (!p.alive || p.protect || p.inTank || !this.isEnemy(p.info)) continue;
      const at = new THREE.Vector3(p.cur.x, p.cur.y + (p.type ? MON[p.type].h * 0.55 : 1.1), p.cur.z), d = at.distanceTo(o); if (d > 45 || d < 0.5) continue;
      const a = Math.acos(Math.max(-1, Math.min(1, at.clone().sub(o).dot(f) / d)));
      if (a > Math.max(C.KID_CONE, Math.atan(1.3 / d)) || a >= ba || !clearLine(o, at)) continue;
      ba = a; best = { at, d, vx: p.vx || 0, vz: p.vz || 0 };
    }
    return best;
  }
  bendTo(T, o, speed, g) { const t = T.d / speed; return solveAim(o, [T.at.x + T.vx * t, T.at.y, T.at.z + T.vz * t], speed, g); }
  isEnemy(info) {
    if (!info) return false;
    if (!MODES[this.mode]?.teams) return true;
    return !this.selfInfo?.team || info.team !== this.selfInfo.team;
  }

  // Enemy close enough (and in front) for snow down the jacket.
  meleeTarget() {
    if (!this.alive || this.inTank || this.inHeli || this.mount >= 0) return null;
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    let best = null, bd = Infinity;
    for (const p of this.others()) {
      if (!p.alive || p.protect || p.inTank || !this.isEnemy(p.info)) continue;
      const dx = p.cur.x - this.pos.x, dz = p.cur.z - this.pos.z, dd = Math.hypot(dx, dz), d = Math.max(0.01, dd - (p.type ? MON[p.type].r : 0));
      if (d > C.MELEE_RANGE || Math.abs(p.cur.y - this.pos.y) > 1.4) continue;
      if (d > 0.5 && (dx * fx + dz * fz) / dd < 0.45) continue;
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
    const av = makeAvatar({ name: info.name, color: info.color, faceImg: img, verified: info.verified, sub, look: info.look });
    av.root.userData.key = this.lookKey(info);
    this.scene.add(av.root);
    const p = { info, av, img, cur: new THREE.Vector3(0, -50, 0), tgt: new THREE.Vector3(0, -50, 0), ry: 0, rx: 0, alive: true, crouch: false, protect: false, charge: 0, seen: false, lastPos: new THREE.Vector3() };
    this.players.set(info.id, p);
  }
  lookKey(info) { return info.color + JSON.stringify(info.look || 0); }
  recolor(p) {
    // Rebuild avatar if its colour changed (team switch).
    if (p.av.root.userData.key === this.lookKey(p.info)) return;
    this.scene.remove(p.av.root); freeRig(p.av.root);
    const sub = p.info.isBot ? 'bot' : (p.info.verified ? '@' + p.info.dom : '');
    p.av = makeAvatar({ name: p.info.name, color: p.info.color, faceImg: p.img, verified: p.info.verified, sub, look: p.info.look });
    p.av.root.userData.key = this.lookKey(p.info); this.scene.add(p.av.root);
  }
  applyMyColor() {
    const roster = this.selfInfo; if (!roster) return;
    this.fpSleeve.material.color.setHex(roster.color);
  }
  removePlayer(id) { const p = this.players.get(id); if (!p) return; this.scene.remove(p.av.root); freeRig(p.av.root); this.players.delete(id); }

  applyScores(list) {
    if (!list) return;
    for (const [id, h, o, f, c, st] of list) {
      const info = id === this.myId ? this.selfInfo : this.players.get(id)?.info;
      if (info) Object.assign(info, { hits: h, outs: o, freezes: f, caps: c, str: st || 0 });
      if (id === this.myId && st != null) this.str = st;
    }
  }

  // ---------- snow monsters ----------
  syncMonsters(list) {
    if (!list) { for (const id of [...this.mons.keys()]) this.dropMonster(id); return; }
    const seen = new Set();
    for (const [id, x, y, z, ry, hp] of list) {
      const type = monType(id); if (!type) continue;
      seen.add(id);
      let m = this.mons.get(id);
      if (!m) {
        const g = makeMonster(type); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(0.01); this.scene.add(g);
        m = { id, type, g, cur: new THREE.Vector3(x, y, z), tgt: new THREE.Vector3(x, y, z), ry, alive: true, info: { name: MON[type].name, team: 'monsters' }, vx: 0, vz: 0, grow: 0, wob: 0, armT: 0, stompT: 0, ph: Math.random() * 6 };
        this.mons.set(id, m); this.burst([x, y + 0.5, z], 24);
      }
      m.tgt.set(x, y, z); m.ry = ry; m.hp = hp;
    }
    for (const id of [...this.mons.keys()]) if (!seen.has(id)) this.dropMonster(id);
  }
  dropMonster(id) { const m = this.mons.get(id); if (m) { this.scene.remove(m.g); this.mons.delete(id); } }
  updateMonsters(dt, now) {
    for (const m of this.mons.values()) {
      const bx = m.cur.x, bz = m.cur.z, far = m.tgt.distanceTo(m.cur) > 6;
      if (far) { this.burst([bx, m.cur.y + 0.5, bz], 20); m.cur.copy(m.tgt); m.grow = 0; } else m.cur.lerp(m.tgt, Math.min(1, dt * 9));
      const k = Math.min(1, dt * 8), vx = far ? 0 : (m.cur.x - bx) / Math.max(dt, 1e-3), vz = far ? 0 : (m.cur.z - bz) / Math.max(dt, 1e-3);
      m.vx += (vx - m.vx) * k; m.vz += (vz - m.vz) * k;
      const sp = Math.hypot(m.vx, m.vz), U = m.g.userData, big = m.type === 'yeti';
      m.grow = Math.min(1, m.grow + dt * (big ? 0.9 : 2.2)); m.g.scale.setScalar(Math.max(0.01, 1 - Math.pow(1 - m.grow, 3))); m.g.position.copy(m.cur);
      const d = m.ry - m.g.rotation.y; m.g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * k;
      m.wob = Math.max(0, m.wob - dt); m.armT = Math.max(0, m.armT - dt); m.stompT = Math.max(0, m.stompT - dt);
      m.ph += dt * (big ? 5 : 9) * Math.min(1.3, sp / 2.4);
      const go = Math.min(1, sp / 1.5), hop = Math.abs(Math.sin(m.ph)) * go * (big ? 0.18 : 0.22), wind = m.stompT > 0 ? Math.sin(Math.min(1, (C.STOMP_WAIT - m.stompT) / C.STOMP_WAIT) * Math.PI) : 0;
      U.body.position.y = hop + wind * 1.3; U.body.rotation.z = Math.sin(m.ph) * 0.09 * go + Math.sin(now * 45) * m.wob * 0.25;
      const thr = m.armT > 0 ? Math.sin((1 - m.armT / 0.4) * Math.PI) : 0, sw = Math.sin(m.ph) * 0.5 * go;
      U.armR.rotation.x = sw + thr * 2.4 + wind * 2.6; U.armL.rotation.x = -sw + wind * 2.6;
      if (U.held) U.held.visible = m.armT < 0.1;
    }
    for (let i = this.stompFx.length - 1; i >= 0; i--) { const S = this.stompFx[i]; S.t += dt; S.fill.scale.setScalar(Math.min(1, 0.05 + S.t / S.d)); if (S.t >= S.d) { this.scene.remove(S.ring); S.ring.children.forEach((c) => { c.geometry.dispose(); c.material.dispose(); }); this.stompFx.splice(i, 1); } }
  }

  // ---------- snowball trails (dress-up) ----------
  trailOf(by, k) { if (k && k !== 'snipe') return null; const t = (by === this.myId ? this.selfInfo : this.players.get(by)?.info)?.look?.trail; return t && t !== 'none' ? t : null; }
  trailDot(b) {
    const T = b.trail, n = b.tn = (b.tn || 0) + 1;
    const tex = this.trailTex[T] ||= (() => { if (T === 'rainbow') return this.flakeTex; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.font = '50px system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText({ sparkle: '✨', hearts: '💖', stars: '⭐' }[T], 32, 35); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(b.p), 3));
    const mat = new THREE.PointsMaterial({ size: T === 'rainbow' ? 0.5 : 0.42, map: tex, transparent: true, depthWrite: false }); if (T === 'rainbow') mat.color.setHSL((n * 0.11) % 1, 1, 0.55);
    const pts = new THREE.Points(g, mat); this.scene.add(pts); this.particles.push({ pts, vel: [[(Math.random() - 0.5) * 0.6, 0.3, (Math.random() - 0.5) * 0.6]], life: 0.75, max: 0.75, grav: 1 });
  }

  addBall(key, by, o, v, k, big = 0) {
    if (k === 'lrocket') {
      const mesh = makeRocketModel(); mesh.position.set(o[0], o[1], o[2]); mesh.lookAt(o[0] + v[0], o[1] + v[1], o[2] + v[2]); this.scene.add(mesh);
      this.balls.set(key, { by, p: o.slice(), v: v.slice(), life: 0, mesh, k, g: C.LROCKET_G }); return;
    }
    const snipe = k === 'snipe';
    const mesh = k === 'bomb' ? this.bombProto.clone() : new THREE.Mesh(snipe ? this.icicleGeo : this.ballGeo, snipe ? this.icicleMat : this.ballMat); mesh.castShadow = true;
    if (k === 'mg') mesh.scale.setScalar(0.6);
    if (k === 'yball') mesh.scale.setScalar(4.2);
    if (big && !k) mesh.scale.setScalar(1 + big * 0.9);
    if (k === 'shell') { mesh.scale.setScalar(2.2); mesh.add(glow(0xbfefff, 1.4)); }
    mesh.position.set(o[0], o[1], o[2]); this.scene.add(mesh);
    if (snipe) mesh.lookAt(o[0] + v[0], o[1] + v[1], o[2] + v[2]);
    this.balls.set(key, { by, p: o.slice(), v: v.slice(), life: 0, mesh, k, g: snipe ? C.SNIPE_G : k === 'mg' ? 4 : k === 'shell' || k === 'yball' ? 9 : undefined, trail: this.noRender ? null : this.trailOf(by, k) });
  }

  // ---------- snowmen ----------
  addSnowmanVisual([id, x, y, z, ry, hp, owner, color]) {
    if (this.snowmen.has(id)) return;
    addSnowman(id, x, z, y);
    const M = this.snowmanMats, g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry;
    const parts = [[0.55, 0.5], [0.42, 1.18], [0.3, 1.68]];
    for (const [r, h] of parts) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), M.snow); b.position.y = h; b.castShadow = b.receiveShadow = true; g.add(b); }
    for (const sx of [-0.1, 0.1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), M.coal); e.position.set(sx, 1.75, -0.27); g.add(e); }
    for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), M.coal); b.position.set(0, 1.0 + i * 0.17, -0.41 + Math.abs(i - 1) * 0.02); g.add(b); }
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.3, 8), M.carrot); nose.rotation.x = -Math.PI / 2; nose.position.set(0, 1.66, -0.42); g.add(nose);
    for (const sx of [-1, 1]) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.8, 5), M.stick); a.position.set(sx * 0.62, 1.35, 0); a.rotation.z = sx * -1.0; g.add(a); }
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 8, 18), new THREE.MeshStandardMaterial({ color: color || 0xe8483f, roughness: 0.8 })); scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.45; g.add(scarf);
    g.scale.setScalar(0.01); this.scene.add(g);
    this.snowmen.set(id, { g, hp, grow: 0, owner });
    this.burst([x, y + 0.6, z], 20);
  }
  hitSnowmanVisual(id, hp, at) {
    const m = this.snowmen.get(id); if (!m) return;
    m.hp = hp; m.wobble = 0.35; this.burst(at, 16);
    for (let i = 0; i < 4; i++) this.chunk(at, 0.06 + Math.random() * 0.08, 4);
    // Chunks knocked off: shrink a bit each hit.
    m.g.children.forEach((c, i) => { if (i < 3) c.scale.multiplyScalar(0.92); });
  }
  removeSnowmanVisual(id) {
    const m = this.snowmen.get(id); if (!m) return;
    removeSnowman(id); this.shatter(m.g); this.scene.remove(m.g); this.snowmen.delete(id);
    this.burst([m.g.position.x, m.g.position.y + 1.0, m.g.position.z], 60, 1.4);
    this.play3d('boom', m.g.position);
  }
  // Ice traps: drawn only for the team that set them (or just you, in free-for-all).
  addTrapVisual([id, x, y, z, owner, team]) {
    if (this.trapMeshes.has(id)) return;
    const mine = owner === this.myId || (team && team === this.myTeam());
    const g = new THREE.Group(); g.position.set(x, y + 0.03, z); g.userData = { mine };
    if (mine && !this.noRender) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(C.TRAP_R - 0.15, C.TRAP_R, 28), new THREE.MeshBasicMaterial({ color: 0x7ff0ff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; g.add(ring);
      const c = makeTrapModel(); c.scale.setScalar(0.6); c.position.y = 0.25; g.add(c);
    }
    this.scene.add(g); this.trapMeshes.set(id, g);
  }
  removeTrapVisual(id) { const g = this.trapMeshes.get(id); if (g) { this.scene.remove(g); this.trapMeshes.delete(id); } }
  myTeam() { return this.selfInfo?.team || null; }
  sameTeam(a, b) {
    if (a === b) return true;
    const tm = (id) => id === this.myId ? this.myTeam() : this.players.get(id)?.info.team;
    const ta = tm(a), tb = tm(b);
    return !!(ta && tb && ta === tb);
  }
  removeBallNear(at, kind, maxD2 = 4) {
    if (!at) return;
    let best = null, bd = maxD2;
    for (const [k, b] of this.balls) { if (kind && b.k !== kind) continue; const d = (b.p[0] - at[0]) ** 2 + (b.p[1] - at[1]) ** 2 + (b.p[2] - at[2]) ** 2; if (d < bd) { bd = d; best = k; } }
    if (best) { this.scene.remove(this.balls.get(best).mesh); this.balls.delete(best); }
  }

  burst(at, n = 18, sp = 1) {
    if (!at || this.noRender) return;
    const pos = new Float32Array(n * 3), vel = [];
    for (let i = 0; i < n; i++) {
      pos.set(at, i * 3);
      vel.push([(Math.random() - 0.5) * 6 * sp, (Math.random() * 5 + 1) * sp, (Math.random() - 0.5) * 6 * sp]);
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
    while (f.children.length > 3) f.lastChild.remove();
    setTimeout(() => d.classList.add('fade'), 3500); setTimeout(() => d.remove(), 4500);
  }

  // ---------------- HUD ----------------
  rows() {
    const rows = [];
    const mk = (id, info, extra) => ({ id, name: info.name, color: info.color, team: info.team, hits: info.hits || 0, outs: info.outs || 0, freezes: info.freezes || 0, caps: info.caps || 0, verified: info.verified, face: info.face, isBot: info.isBot, str: info.str || 0, kid: !!info.kid, ...extra });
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
    if (a) a.innerHTML = Array.from({ length: this.ammoMax() }, (_, i) => `<i class="${i < Math.floor(this.ammo) ? 'full' : ''}"></i>`).join('');
    const t = Math.max(0, Math.round(this.timeLeft));
    $('timer').textContent = this.phase === 'play' ? `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}` : this.phase === 'lobby' ? 'WARM-UP' : 'ROUND OVER';
    const rows = this.rows();
    const R = TEAMS.red, B = TEAMS.blue;
    if (this.mode === 'ctf') {
      const c = this.caps || { red: 0, blue: 0 };
      $('mini').innerHTML = `<div class="mode">Capture the Flag · first to ${C.CTF_CAPS}</div><span style="color:${R.css}">${R.name} ${c.red}</span> · <span style="color:${B.css}">${c.blue} ${B.name}</span>`;
    } else if (this.mode === 'koth') {
      const c = this.caps || { red: 0, blue: 0 }, hz = this.hz;
      const st = !hz ? '' : hz[2] === 1 ? `<span style="color:${R.css}">${R.name} holds it</span>` : hz[2] === 2 ? `<span style="color:${B.css}">${B.name} holds it</span>` : hz[2] === 3 ? '<span style="color:#c58bff">CONTESTED</span>' : 'Nobody on the hill';
      $('mini').innerHTML = `<div class="mode">King of the Hill · first to ${C.HILL_WIN}</div><span style="color:${R.css}">${R.name} ${c.red}</span> · <span style="color:${B.css}">${c.blue} ${B.name}</span><div class="mode">${st}${hz ? ` · moves in ${hz[3]}s` : ''}</div>`;
    } else if (this.coop) {
      const w = this.wv, boss = w && w[3] >= 0;
      $('mini').innerHTML = `<div class="mode">Family vs. Snow Monsters</div>` + (!w || this.phase !== 'play' ? 'Everyone on one team' : boss ? `<span class="boss">THE YETI<i><u style="width:${w[3]}%"></u></i></span>` : w[4] ? `Wave ${w[0] + 1} of ${w[1]} in ${w[4]}…` : w[2] ? `Wave ${w[0]} of ${w[1]} · ${w[2]} left` : w[0] >= w[1] ? 'You did it!' : `Wave ${w[0]} of ${w[1]}`);
    } else if (this.mode === 'teams') {
      const tt = this.teamTotals(rows);
      $('mini').innerHTML = `<div class="mode">Team Freeze</div><span style="color:${R.css}">${R.name} ${tt.red}</span> · <span style="color:${B.css}">${tt.blue} ${B.name}</span>`;
    } else {
      $('mini').innerHTML = `<div class="mode">Free-for-all · freezes</div>` + rows.slice(0, 3).map((x, i) => `<div class="${x.me ? 'me' : ''}">${i + 1}. ${esc(x.name)} <b>${x.freezes}</b></div>`).join('');
    }
    const ph = $('power-hud');
    const items = [];
    const nowS = performance.now() / 1000;
    const pname = (id) => esc((id === this.myId ? this.me.name : this.players.get(id)?.info.name) || 'someone');
    if (this.inHeli && this.heliGun) items.push(`🎯 CHOPPER GUNNER <small>pilot: ${pname(this.heliDriver)} · mouse aims anywhere · hold left-click fire · E jump out</small>`);
    else if (this.inHeli) {
      const rk = Math.max(0, C.ROCKET_EVERY - (nowS - this.lastRocket));
      items.push(`🚁 PILOT${this.heliGunner ? ` · gunner: ${pname(this.heliGunner)}` : ''} · 🚀 ${rk > 0 ? rk.toFixed(1) + 's' : 'READY'} <small>W/S/A/D fly · Space up · C down · ${this.heliGunner ? 'click' : 'right-click'} rockets${this.heliGunner ? '' : ' · left-click nose gun · <b>B</b> call a bot gunner'} · E hop out</small>`);
    }
    else if (this.inTank) items.push(`❄ SNOW TANK <small>W/S drive · A/D turn · left-click fire · right-click zoom · <kbd>C</kbd> ${this.tankView === 'in' ? 'outside' : 'inside'} · E out</small>`);
    else if (this.mount >= 0) items.push(`SNOW GUN <small>hold left-click · don’t overheat · E get off</small>`);
    else {
      // One small chip each: what you carry, how many, and (laptop) its key. The pickup message explains the rest.
      const chip = (ic, n, key, on) => items.push(`<span class="${on ? 'sel' : ''}">${ic} ${n}</span> <kbd>${key}</kbd>`);
      if (this.snipe > 0) chip('🔭', '×' + this.snipe, 'right-click', this.zoom);
      if (this.blast > 0) chip('🌬', Math.ceil(this.blast / C.BLAST_FUEL * 100) + '%', 'X', this.weapon === 'blaster');
      if (this.rockets > 0) chip('🚀', '×' + this.rockets, 'X', this.weapon === 'rocket');
      if (this.bombs > 0) chip('💣', '×' + this.bombs, 'G', this.aimingBomb);
      if (this.traps > 0) chip('🧊', '×' + this.traps, 'I');
    }
    if (this.rewards.drone) items.push(`🛸 ×${this.rewards.drone} <kbd>4</kbd>`);
    if (this.rewards.strike) items.push(`🌨 ×${this.rewards.strike} <kbd>5</kbd>`);
    if (this.mind) { const mine = this.mind.owner === this.myId || (this.mind.team && this.mind.team === this.myTeam()); items.push(mine ? `🧠 ${this.mind.left}s` : `⚠ ENEMY SNOW MIND ${this.mind.left}s`); }
    if (this.toastyUntil > nowS) items.push(`☕ ${Math.ceil(this.toastyUntil - nowS)}s`);
    if (items.length) { ph.innerHTML = this.tx(items.map((x) => `<div>${x}</div>`).join('')); ph.classList.remove('hidden'); } else ph.classList.add('hidden');
    document.body.classList.toggle('toasty', this.toastyUntil > nowS);
    // "Press E" prompt next to a snow gun or the tank.
    let use = '';
    if (this.alive && !this.inTank && !this.inHeli && this.mount < 0) {
      TURRETS.forEach((u, i) => { if (!this.turretUsers[i] && Math.hypot(this.pos.x - (u.x + Math.sin(u.ry) * 0.9), this.pos.z - (u.z + Math.cos(u.ry) * 0.9)) < C.USE_RANGE && Math.abs(this.pos.y - (u.y || 0)) < 1.2) use = 'Press <b>E</b> to man the snow machine gun'; });
      const V = this.tankVis; if (V.alive && !this.tankDriver && Math.hypot(this.pos.x - V.x, this.pos.z - V.z) < 3.2) use = 'Press <b>E</b> to drive the Snow Tank';
      const W = this.heliVis; if (W.alive && Math.hypot(this.pos.x - W.x, this.pos.z - W.z) < 3.6 && Math.abs(this.pos.y - W.y) < 2.5) {
        if (!this.heliDriver) use = 'Press <b>E</b> to fly the Snow Chopper';
        else if (!this.heliGunner && !(MODES[this.mode]?.teams && this.isEnemy(this.players.get(this.heliDriver)?.info))) use = 'Press <b>E</b> to ride as the chopper’s gunner 🎯';
      }
      if (!use && this.lifting < 0 && nearGym(this.pos.x, this.pos.z) >= 0) use = this.str >= C.STR_MAX ? '💪 You’re at max strength!' : 'Press <b>E</b> to lift weights 💪 <small>(stronger arm = faster, farther throws)</small>';
    }
    if (!use && this.alive && !this.sled && this.onGround && this.pos.y > 1.2 && moundAt(this.pos.x, this.pos.z) > 1.2) use = 'Press <b>H</b> to sled down! 🛷';
    const uh = $('use-hint'); uh.innerHTML = this.tx(use); this.useReady = !!use && /<b>E<\/b>/.test(use); uh.classList.toggle('hidden', !use);
    // Strength badge.
    const sb = $('str-badge'); if (sb) { sb.innerHTML = this.str > 0 ? `💪 <b>${this.str}</b><small>throws +${Math.round((strMul(this.str) - 1) * 100)}%</small>` : ''; sb.classList.toggle('max', this.str >= C.STR_MAX); }
    // Key bar: what each key does right now, greyed out when you can't.
    const dock = $('dock');
    if (dock) {
      const on = this.alive && !this.inTank && !this.inHeli && this.mount < 0 && this.lifting < 0 && this.phase !== 'end';
      dock.classList.toggle('hidden', !on || this.typing);
      if (on) {
        const sm = this.mySnowmen(), canQ = this.ammo >= C.SNOWMAN_COST;
        const keys = [
          ['Q', '⛄', `Snowman <em>${sm}/${C.SNOWMAN_MAX}</em>`, canQ ? 'ready' : 'off', canQ ? `costs ${C.SNOWMAN_COST} snowballs` : `need ${C.SNOWMAN_COST} snowballs`],
          ['R', '🫳', 'Scoop', this.ammo < this.ammoMax() ? '' : 'off', 'hold'],
          ['G', '💣', `Grenade <em>×${this.bombs}</em>`, this.bombs ? 'ready' : 'off', 'hold, let go'],
          ['F', '🧤', 'Jacket', this.meleeTarget() ? 'ready' : '', 'up close'],
          ['H', '🛷', this.sled ? 'Get off' : 'Sled', 'ready', 'ride a sled'],
          ['Z', '💬', 'Callouts', '', ''],
          ['V', '🎙', 'Talk', '', 'hold'],
        ];
        const html = keys.map(([k, ic, t, st, tip]) => `<div data-k="${k}" class="${st}" title="${tip}"><kbd>${k}</kbd><span>${ic}</span><span class="t">${t}</span></div>`).join('');
        if (html !== this._dockHtml) { this._dockHtml = html; dock.innerHTML = html; }
      }
    }
    // Rotating beginner tips for the first few minutes this browser plays.
    const tipEl = $('tip');
    if (tipEl) {
      const TIPS = ['Press <b>Q</b> to build a ⛄ snowman shield (3 snowballs). It blocks 4 hits.', 'Hold left-click longer to throw harder. The dotted line shows where it lands.', 'Find a 💪 <b>Weight Yard</b> (orange on the radar). Press <b>E</b>, then tap <b>Space</b> in the green to get a stronger arm.', 'Two can ride the 🚁 chopper: one flies, the other presses <b>E</b> to be the gunner.', 'Out of snowballs? Hold <b>R</b> to scoop, or stand in a blue ring.', 'Hold <b>V</b> to talk, <b>Z</b> for quick callouts, <b>Tab</b> for scores.'];
      const tipT = performance.now() / 1000, tipN = +(localStorage.getItem('snowops.tips') || 0); // each tip once: 5 s on, 20 s off
      if (this.tipAt === undefined) this.tipAt = tipT + 4;
      if (tipT > this.tipAt + 5) { this.tipAt = tipT + 20; localStorage.setItem('snowops.tips', tipN + 1); }
      const show = tipT >= this.tipAt && tipN < TIPS.length && this.phase === 'play' && this.alive && !this.inHeli && !this.inTank && this.mount < 0 && this.lifting < 0;
      tipEl.classList.toggle('hidden', !show);
      if (show) { const i = tipN; if (tipEl.dataset.i !== String(i) + this.touch) { tipEl.dataset.i = String(i) + this.touch; tipEl.innerHTML = '💡 ' + this.tx(TIPS[i]); } }
    }
    const hint = $('pile-hint');
    if (this.alive && this.ammo < 1 && !this.scooping) { hint.textContent = this.tx('Out of snowballs! Hold R to scoop, or stand in a blue ring'); hint.classList.remove('hidden'); }
    else if (this.alive && this.refillAcc > 0 && this.ammo < this.ammoMax()) { hint.textContent = 'Refilling snowballs…'; hint.classList.remove('hidden'); }
    else if (this.scooping) { hint.textContent = 'Scooping snow…'; hint.classList.remove('hidden'); }
    else hint.classList.add('hidden');
    const sk = $('streak');
    if (sk) { const nx = this.coop ? [C.COOP_STRIKE * (Math.floor(this.streak / C.COOP_STRIKE) + 1), '❄ Strike'] : this.streak < C.STREAK_DRONE ? [C.STREAK_DRONE, '🛸 Drone'] : this.streak < C.STREAK_STRIKE ? [C.STREAK_STRIKE, '❄ Strike'] : null; sk.innerHTML = this.phase === 'play' ? `<b>🔥 ${this.streak}</b>${nx ? `<small>${nx[1]} at ${nx[0]}</small>` : '<small>MAX</small>'}` : ''; sk.classList.toggle('hot', this.streak >= 3); }
    const w = Math.max(0, Math.min(100, this.warmth ?? 100));
    const wb = $('warmth'); wb.style.setProperty('--w', w / 100); wb.classList.toggle('cold', w < 45); wb.classList.toggle('frozen', !this.alive);
    $('warmth-n').textContent = this.alive ? `${Math.round(w)}%` : 'FROZEN';
    if ($('scoreboard').classList.contains('show')) this.renderScoreboard();
    this.onHud?.();
  }
  renderScoreboard() {
    const rows = this.rows();
    const ctf = this.mode === 'ctf', coop = this.coop;
    const head = `<tr><th>#</th><th>Player</th>${ctf ? '<th>Caps</th>' : ''}<th>${coop ? 'Melted' : 'Freezes'}</th><th>Hits</th><th>Frozen</th></tr>`;
    const row = (x, i) => `<tr class="${x.me ? 'me' : ''}"><td>${i + 1}</td><td><img src="${safeFaceData(x.face) || ''}" alt=""><span style="color:#${new THREE.Color(x.color).getHexString()}">●</span> ${esc(x.name)}${x.verified ? ' <span class="ver" title="Signed in with school Google">✓</span>' : ''}${x.isBot ? ' <span class="bot">BOT</span>' : ''}${x.str ? ` <span title="Weight-yard strength">💪${x.str}</span>` : ''}${x.kid ? ' <span title="Little Kid helper is on">🧸</span>' : ''}</td>${ctf ? `<td>${x.caps}</td>` : ''}<td>${x.freezes}</td><td>${x.hits}</td><td>${x.outs}</td></tr>`;
    let html = '';
    if (MODES[this.mode]?.teams && !coop) {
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
    // Keep the frame rate up on slow machines: lower the render resolution, raise it again when there's headroom.
    if (!document.hidden && !this.noRender) {
      const raw = this.clock.elapsedTime - (this._lastT ?? this.clock.elapsedTime); this._lastT = this.clock.elapsedTime;
      this._fN = (this._fN || 0) + 1; this._fT = (this._fT || 0) + raw;
      if (this._fT > 2) {
        const fps = this._fN / this._fT; this.fps = fps; this._fN = 0; this._fT = 0;
        this._prMax ??= this.renderer.getPixelRatio(); let pr = this.renderer.getPixelRatio();
        if (fps < 42 && pr > 0.55) pr = Math.max(0.55, pr - 0.1); else if (fps > 57 && pr < this._prMax) pr = Math.min(this._prMax, pr + 0.05);
        if (pr !== this.renderer.getPixelRatio()) { this.renderer.setPixelRatio(pr); this.renderer.setSize(innerWidth, innerHeight); }
      }
    }
    if (!this.noRender) this.renderer.render(this.scene, this.camera);
  }

  update(dt) {
    const now = performance.now() / 1000;
    this.updateLocal(dt, now); this.updateMood(dt, now);
    if (!this.inTank && this.cockpit?.root.visible) this.cockpit.root.visible = false;
    if (this._wasTank !== this.inTank) { this._wasTank = this.inTank; document.body.classList.toggle('in-tank', this.inTank); }
    // Balls.
    for (const [k, b] of this.balls) {
      const prev = b.p.slice();
      if (b.k === 'lrocket') {
        const tg = this.coop ? [...this.mons.values()].map((m) => [m.cur.x, m.cur.y + MON[m.type].h * 0.5, m.cur.z]) : [], foe = (d) => !(d && (d === b.by || this.sameTeam(d, b.by)));
        if (!this.coop && this.tankVis.alive && foe(this.tankDriver)) tg.push([this.tankVis.x, 1.1, this.tankVis.z]);
        if (!this.coop && this.heliVis.alive && foe(this.heliDriver)) tg.push([this.heliVis.x, this.heliVis.y + 1.2, this.heliVis.z]);
        homeRocket(b, tg, dt);
        if (!this.noRender && Math.random() < 0.6) this.puff([b.p[0] - b.v[0] * 0.012, b.p[1] - b.v[1] * 0.012, b.p[2] - b.v[2] * 0.012], 2, 0.5, 0.9);
      }
      const hit = stepBall(b, dt);
      if (b.k === 'lrocket') b.mesh.lookAt(b.p[0] + b.v[0], b.p[1] + b.v[1], b.p[2] + b.v[2]);
      if (b.k === 'bomb') {
        if (hit && hit.type === 'world') bounceBall(b, prev);
        b.mesh.position.set(b.p[0], b.p[1], b.p[2]); b.mesh.rotation.x += dt * 8;
        const blink = Math.sin(b.life * (8 + b.life * 14)) > 0; b.mesh.userData.light.visible = blink;
        if (blink && !b.lastBlink) this.play3d('beep', b.mesh.position); b.lastBlink = blink;
        if (b.life > C.BOMB_FUSE + 1) { this.scene.remove(b.mesh); this.balls.delete(k); }
        continue;
      }
      b.mesh.position.set(b.p[0], b.p[1], b.p[2]);
      if (b.trail && b.life - (b.tAt || 0) > (this.quality === 'low' ? 0.08 : 0.05)) { b.tAt = b.life; this.trailDot(b); }
      if (b.k === 'snipe' && !this.noRender) this.burst(b.p, 3, 0.15);
      // Local visual hit test vs avatars (the host decides the real hit).
      if (hit) { if (hit.type === 'world') { this.burst(b.p, 12); this.play3d('splat', new THREE.Vector3(...b.p)); } this.scene.remove(b.mesh); this.balls.delete(k); }
    }
    // Particles.
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const P = this.particles[i]; P.life -= dt;
      const arr = P.pts.geometry.attributes.position.array;
      const gr = P.grav ?? 12;
      P.vel.forEach((v, j) => { v[1] -= gr * dt; arr[j * 3] += v[0] * dt; arr[j * 3 + 1] = Math.max(0.03, arr[j * 3 + 1] + v[1] * dt); arr[j * 3 + 2] += v[2] * dt; });
      P.pts.geometry.attributes.position.needsUpdate = true; P.pts.material.opacity = Math.max(0, P.life / (P.max || 0.7)) * (P.op || 1);
      if (P.grow) P.pts.material.size = P.size0 + P.grow * ((P.max || 0.7) - P.life);
      if (P.life <= 0) { this.scene.remove(P.pts); P.pts.geometry.dispose(); P.pts.material.dispose(); this.particles.splice(i, 1); }
    }
    // Remote players.
    for (const p of this.players.values()) {
      const k = Math.min(1, dt * 12);
      const before = p.cur.clone();
      if (p.tgt.distanceTo(p.cur) > 8) p.cur.copy(p.tgt); else p.cur.lerp(p.tgt, k);
      p.av.root.position.copy(p.cur);
      let d = p.ry - p.av.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
      p.av.root.rotation.y += d * Math.min(1, dt * 14);
      const spd = Math.hypot(p.cur.x - before.x, p.cur.z - before.z) / Math.max(dt, 1e-3);
      { const kv = Math.min(1, dt * 8), jump = before.distanceTo(p.cur) > 4 ? 0 : 1; p.vx = (p.vx || 0) + ((p.cur.x - before.x) / Math.max(dt, 1e-3) * jump - (p.vx || 0)) * kv; p.vz = (p.vz || 0) + ((p.cur.z - before.z) / Math.max(dt, 1e-3) * jump - (p.vz || 0)) * kv; }
      p.spd = (p.spd || 0) + (spd - (p.spd || 0)) * Math.min(1, dt * 10);
      animateAvatar(p.av, dt, { speed: p.spd, y: p.cur.y, charge: p.charge, crouch: p.crouch, pitch: p.rx, frozen: !p.alive, protect: p.protect, scoop: p.scoop, zoom: p.zoom, snipe: p.snipe, lift: p.lifting, sled: p.sled && p.alive, str: p.info.str || 0 });
      if (p.sled || p.av.sled) { if (!p.av.sled) { p.av.sled = makeSled(); p.av.root.add(p.av.sled); } p.av.sled.visible = p.sled && p.alive; }
      p.av.root.visible = !p.inTank;
      // Snow kicked up by running feet, footprints, frosty breath.
      p.puff = (p.puff || 0) + dt;
      if (p.alive && p.spd > 5 && p.puff > 0.22 && !this.noRender) { p.puff = 0; this.burst([p.cur.x, p.cur.y + 0.05, p.cur.z], 4, 0.35); }
      if (p.alive && !p.inTank && p.cur.y < 0.05 && p.spd > 1 && !p.sled) { p.stride = (p.stride || 0) + p.spd * dt; if (p.stride > 0.75) { p.stride = 0; p.foot = -(p.foot || 1); this.dropPrint(p.cur.x, p.cur.z, p.av.root.rotation.y, p.foot); } }
      p.breath = (p.breath || Math.random() * 2) - dt;
      if (p.breath <= 0 && !p.inTank) { p.breath = 1.6 + Math.random() * 0.8; const r = p.av.root.rotation.y; if (p.cur.distanceTo(this.pos) < 25) this.puff([p.cur.x - Math.sin(r) * 0.4, p.cur.y + (p.crouch ? 1.15 : 1.62), p.cur.z - Math.cos(r) * 0.4], 3, 0.3, 1.2); }
      if (p.blasting && p.alive) { const r = p.av.root.rotation.y; this.spray(new THREE.Vector3(p.cur.x - Math.sin(r) * 0.7, p.cur.y + 1.3, p.cur.z - Math.cos(r) * 0.7), this.aimDir(r, p.rx)); }
      if (p.toasty !== !!p.av.toasty?.visible) { if (!p.av.toasty) { p.av.toasty = glow(0xff9a3a, 2.6); p.av.toasty.position.y = 1.0; p.av.root.add(p.av.toasty); } p.av.toasty.visible = !!p.toasty; }
    }
    this.updateMonsters(dt, now);
    // Ambient: snow, flag, pile rings.
    if (!this.noRender) {
      const arr = this.snow.geometry.attributes.position.array, storm = this.sky.cur.storm;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] -= dt * (1.2 + (i % 7) * 0.12) * (1 + storm * 2.2); arr[i] += (Math.sin(now + i) * 0.3 + storm * 9) * dt;
        if (arr[i + 1] < 0) { arr[i + 1] = 28; arr[i] = this.pos.x + (Math.random() - 0.5) * 80; arr[i + 2] = this.pos.z + (Math.random() - 0.5) * 80; }
      }
      this.snow.geometry.attributes.position.needsUpdate = true;
      const fp = this.flag.geometry.attributes.position, base = this.flagBase;
      for (let i = 0; i < fp.count; i++) { const x = base[i * 3]; fp.array[i * 3 + 2] = Math.sin(x * 2.2 - now * 4) * 0.12 * x; }
      fp.needsUpdate = true;
      this.pileMat.opacity = 0.4 + Math.sin(now * 2.5) * 0.2;
      this.gymMeshes.forEach((g, i) => { g.userData.ring.material.opacity = 0.35 + Math.sin(now * 3 + i) * 0.25; });
      this.powerMeshes.forEach((g, i) => {
        if (g.userData.kind === 'cocoa') { g.rotation.y = now * 0.5; if (g.visible && Math.random() < dt * 4) this.puff([g.position.x, g.position.y + 0.3, g.position.z], 2, 0.4, 1.6); return; }
        g.rotation.y = now * 1.4 + i; g.children[0].position.y = Math.sin(now * 2 + i) * 0.15;
      });
      for (const r of this.rings || []) { r.t += dt; const u = r.t / 0.5; r.ring.scale.setScalar(1 + u * r.R * 2); r.ring.material.opacity = Math.max(0, 0.8 * (1 - u)); r.fl.material.opacity = Math.max(0, 1 - u * 2); if (u >= 1) { this.scene.remove(r.ring, r.fl); } }
      this.rings = (this.rings || []).filter((r) => r.t < 0.5);
      // Keep the sharp shadow area centred on us.
      this.sun.position.set(this.pos.x - 40, 45, this.pos.z + 30); this.sun.target.position.copy(this.pos);
      this.updateVehicles(dt, now);
      for (const [id, m] of this.snowmen) {
        if (m.tgt) {
          // Mind-controlled snowmen waddle after their target (host sends where they are).
          const P = m.g.position, k = Math.min(1, dt * 8), gap = Math.hypot(m.tgt[0] - P.x, m.tgt[2] - P.z);
          if (gap > 6) P.set(m.tgt[0], m.tgt[1], m.tgt[2]); else { P.x += (m.tgt[0] - P.x) * k; P.y += (m.tgt[1] - P.y) * k; P.z += (m.tgt[2] - P.z) * k; }
          const d = (m.ry ?? m.g.rotation.y) - m.g.rotation.y; m.g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * k;
          removeSnowman(id); addSnowman(id, P.x, P.z, P.y);
          m.hop = gap > 0.03 ? (m.hop || 0) + dt * 9 : 0; m.g.position.y += gap > 0.03 ? Math.abs(Math.sin(m.hop)) * 0.12 * k : 0;
          if (gap < 0.01 && !m.army) m.tgt = null;
        }
        if (!!m.army !== !!m.auraOn) {
          m.auraOn = !!m.army;
          if (m.army && !m.aura) { m.aura = glow(0xc77dff, 2.4); m.aura.position.y = 1.4; m.g.add(m.aura); }
          if (m.aura) m.aura.visible = !!m.army;
        }
        m.grow = Math.min(1, m.grow + dt * 3); const sc = 1 - Math.pow(1 - m.grow, 3);
        m.wobble = Math.max(0, (m.wobble || 0) - dt);
        m.g.scale.setScalar(Math.max(0.01, sc)); m.g.rotation.z = Math.sin(now * 40) * m.wobble * 0.3;
      }
    }
    if (!this.noRender) this._updateCtfFlags(now);
    // Snow-down-the-jacket prompt.
    const mt = this.meleeTarget();
    const mh = $('melee-hint');
    if (mt?.type) { mh.innerHTML = this.touch ? `Tap 🧤 to bonk ${esc(mt.info.name)}!` : `<b>F</b> / right-click: bonk ${esc(mt.info.name)}!`; mh.classList.remove('hidden'); }
    else if (mt) { mh.innerHTML = this.touch ? `Tap 🧤 to put snow down ${esc(mt.info.name)}’s jacket!` : `<b>F</b> / right-click: snow down ${esc(mt.info.name)}’s jacket!`; mh.classList.remove('hidden'); } else mh.classList.add('hidden');
    // HUD timer ticks.
    this._hudAcc = (this._hudAcc || 0) + dt;
    if (this._hudAcc > 0.25) { this._hudAcc = 0; this.updateHud(); this.onEvent('tick'); }
  }

  // The sky follows the host's choice, and the music follows what is going on around you.
  setEnv(e, now = false) { if (!e) return; this.env = e; if (this.sky.set(e.sky, now) && !now && e.sky === 'storm') this.toast('🌨 A blizzard is rolling in!'); this.onEvent('env', e); }
  updateMood(dt, now) {
    if (!this.noRender) this.sky.update(dt, now);
    if (now - (this._moodT || 0) < 0.5) return; this._moodT = now;
    const boss = this.wv && this.wv[3] >= 0 && this.phase === 'play'; let near = 0;
    for (const m of this.mons.values()) if (m.cur.distanceTo(this.pos) < 16) near++;
    for (const p of this.players.values()) if (this.isEnemy(p.info) && p.alive && p.cur.distanceTo(this.pos) < 18) near++;
    const carry = this.flagState?.some((f) => f[4]) ? 0.3 : 0;
    this.music.mood(boss ? 'boss' : this.phase === 'play' ? 'play' : 'calm', Math.min(1, near * 0.22 + (100 - (this.warmth ?? 100)) / 200 + carry + (this.phase === 'play' && this.timeLeft < 30 ? 0.5 : 0)), this.sky.cur.wind);
  }

  updateVehicles(dt, now) {
    // Mounted snow guns follow whoever is on them.
    this.turretMeshes.forEach((m, i) => {
      const u = TURRETS[i], who = this.turretUsers[i];
      let yaw = u.ry, pitch = 0;
      if (who === this.myId) { yaw = this.yaw; pitch = this.pitch; }
      else if (who) { const p = this.players.get(who); if (p) { yaw = p.ry; pitch = p.rx; } }
      const U = m.userData; let d = yaw - u.ry; d = Math.atan2(Math.sin(d), Math.cos(d));
      U.yaw.rotation.y += (d - U.yaw.rotation.y) * Math.min(1, dt * 15);
      U.pitch.rotation.x += (Math.max(-0.35, Math.min(0.5, pitch)) - U.pitch.rotation.x) * Math.min(1, dt * 15);
      U.spin = Math.max(0, (U.spin || 0) - dt); if (U.spin > 0) U.barrels.rotation.z += dt * 30;
    });
    // Snow tank.
    const V = this.tankVis, T = this.inTank && this.myTank ? { x: this.myTank.x, z: this.myTank.z, ry: this.myTank.ry, ty: this.yaw, tp: this.pitch, al: 1 } : this.tk;
    if (T) {
      const k = Math.min(1, dt * 10);
      if (Math.hypot(T.x - V.x, T.z - V.z) > 6) { V.x = T.x; V.z = T.z; }
      const moved = Math.hypot(T.x - V.x, T.z - V.z);
      V.x += (T.x - V.x) * k; V.z += (T.z - V.z) * k;
      let d = T.ry - V.ry; V.ry += Math.atan2(Math.sin(d), Math.cos(d)) * k;
      d = T.ty - V.ty; V.ty += Math.atan2(Math.sin(d), Math.cos(d)) * k; V.tp += (T.tp - V.tp) * k;
      if (T.al !== undefined) { V.alive = !!T.al; this.tankMesh.visible = V.alive; }
      if (moved > 0.02 && !this.noRender && Math.random() < 0.5) this.burst([V.x + (Math.random() - 0.5) * 2.4, 0.1, V.z + (Math.random() - 0.5) * 2.4], 3, 0.4);
    }
    const tm = this.tankMesh; tm.position.set(V.x, 0, V.z); tm.rotation.y = V.ry;
    tm.userData.tur.rotation.y = V.ty - V.ry; tm.userData.pitch.rotation.x = Math.max(-0.2, Math.min(0.45, V.tp));
    tm.userData.tag.visible = !this.inTank;
    if (this.inTank && this.tankView === 'in' && this.myTank) { V.x = this.myTank.x; V.z = this.myTank.z; V.ry = this.myTank.ry; V.ty = this.yaw; V.tp = this.pitch; tm.position.set(V.x, 0, V.z); tm.rotation.y = V.ry; tm.userData.tur.rotation.y = V.ty - V.ry; tm.userData.pitch.rotation.x = Math.max(-0.2, Math.min(0.45, V.tp)); }
    if (V.alive && this.tk) this.damageSmoke(dt, this.tk.hp / C.TANK_HP, [V.x - Math.sin(V.ry) * 0.6, 1.7, V.z - Math.cos(V.ry) * 0.6]);
    // Snow chopper.
    {
      const W = this.heliVis, H = this.inHeli && this.myHeli ? { x: this.myHeli.x, y: this.myHeli.y, z: this.myHeli.z, ry: this.myHeli.ry, tp: this.pitch, al: 1, vx: this.myHeli.vx, vz: this.myHeli.vz } : this.hl ? { x: this.hl[0], y: this.hl[1], z: this.hl[2], ry: this.hl[3], tp: this.hl[4], al: this.hl[7] } : null;
      if (H) {
        const k = Math.min(1, dt * 10);
        if (Math.hypot(H.x - W.x, H.z - W.z, H.y - W.y) > 8) { W.x = H.x; W.y = H.y; W.z = H.z; }
        const vx = H.vx ?? (H.x - W.x) * 10, vz = H.vz ?? (H.z - W.z) * 10;
        W.x += (H.x - W.x) * k; W.y += (H.y - W.y) * k; W.z += (H.z - W.z) * k;
        let d = H.ry - W.ry; W.ry += Math.atan2(Math.sin(d), Math.cos(d)) * k; W.tp += (H.tp - W.tp) * k;
        const fwd = -(vx * -Math.sin(W.ry) + vz * -Math.cos(W.ry)), side = vx * Math.cos(W.ry) + vz * -Math.sin(W.ry);
        W.tiltX += (Math.max(-0.35, Math.min(0.35, fwd * 0.03)) - W.tiltX) * Math.min(1, dt * 4); W.tiltZ += (Math.max(-0.3, Math.min(0.3, -side * 0.03)) - W.tiltZ) * Math.min(1, dt * 4);
        if (H.al !== undefined) { W.alive = !!H.al; this.heliMesh.visible = W.alive; }
      }
      const flying = !!(this.heliDriver || this.inHeli);
      W.rpm += ((flying ? 1 : 0) - W.rpm) * Math.min(1, dt * (flying ? 0.8 : 0.4));
      const hm = this.heliMesh, U = hm.userData;
      hm.position.set(W.x, W.y, W.z); hm.rotation.y = W.ry; U.body.rotation.set(W.tiltX, 0, W.tiltZ);
      U.rotor.rotation.y += dt * W.rpm * 28; U.tail.rotation.x += dt * W.rpm * 40; U.blur.material.opacity = W.rpm * 0.25;
      const gunner = this.inHeli && this.heliGun ? { ry: this.yaw, rx: this.pitch } : this.hl && this.hl[8] ? { ry: this.hl[9], rx: this.hl[10] } : null;
      if (gunner) { let gy = gunner.ry - W.ry; gy = Math.atan2(Math.sin(gy), Math.cos(gy)); U.gun.rotation.set(Math.max(-1.2, Math.min(0.3, gunner.rx)), gy, 0, 'YXZ'); }
      else U.gun.rotation.set(Math.max(-0.9, Math.min(0.3, W.tp)), 0, 0);
      U.tag.visible = !this.inHeli;
      if (W.alive && this.hl) this.damageSmoke(dt, this.hl[5] / C.HELI_HP, [W.x + Math.sin(W.ry) * 1.2, W.y + 2.1, W.z + Math.cos(W.ry) * 1.2]);
      U.spin = Math.max(0, (U.spin || 0) - dt); if (U.spin > 0) U.barrels.rotation.z += dt * 30;
      if (W.rpm > 0.3 && W.alive) {
        this._rotorT = (this._rotorT || 0) - dt;
        if (this._rotorT <= 0) { this._rotorT = 0.11; this.play3d('rotor', new THREE.Vector3(W.x, W.y, W.z)); }
        if (W.y < 6 && !this.noRender && Math.random() < dt * 25 * W.rpm) this.burst([W.x + (Math.random() - 0.5) * 6, groundAt(W.x, W.z, W.y) + 0.1, W.z + (Math.random() - 0.5) * 6], 3, 0.8);
      }
    }
    // Frosty Patrol.
    for (const m of this.patrolMeshes) {
      if (!m.alive) continue;
      const before = m.cur.clone();
      if (m.tgt.distanceTo(m.cur) > 6) m.cur.copy(m.tgt); else m.cur.lerp(m.tgt, Math.min(1, dt * 8));
      const sp = before.distanceTo(m.cur) / Math.max(dt, 1e-3);
      m.grow = Math.min(1, (m.grow ?? 1) + dt * 2); m.g.scale.setScalar(Math.max(0.01, 1 - Math.pow(1 - m.grow, 3)));
      m.g.position.copy(m.cur);
      let d = m.ry - m.g.rotation.y; m.g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 8);
      const U = m.g.userData; m.wob = Math.max(0, m.wob - dt); m.armT = Math.max(0, m.armT - dt);
      U.body.position.y = sp > 0.5 ? Math.abs(Math.sin(now * 7)) * 0.12 : 0;
      U.body.rotation.z = Math.sin(now * 45) * m.wob * 0.25 + (sp > 0.5 ? Math.sin(now * 7) * 0.06 : 0);
      U.armR.rotation.x = m.armT > 0 ? -Math.sin((1 - m.armT / 0.4) * Math.PI) * 2.0 : 0; U.held.visible = m.armT < 0.15;
      const hs = Math.max(0.55, Math.min(1, 0.55 + (m.hp || C.PATROL_HP) / C.PATROL_HP * 0.45)); U.body.scale.set(1, hs, 1);
    }
  }

  // Driving the snow tank: third-person view behind the turret.
  updateTank(dt, now) {
    const K = this.keys, T = this.myTank;
    const { f, s } = this.moveAxes();
    T.ry -= s * C.TANK_TURN * dt * (f < 0 ? -1 : 1);
    T.v += (f * C.TANK_SPEED - T.v) * Math.min(1, dt * 2.2);
    const pos = { x: T.x - Math.sin(T.ry) * T.v * dt, y: 0, z: T.z - Math.cos(T.ry) * T.v * dt };
    collide(pos, 1.6, 1.9, DYN.find((b) => b.vehicle === 'tank'));
    if (moundAt(pos.x, pos.z) > 0.25) { pos.x = T.x; pos.z = T.z; } // too steep for the tank
    if (Math.hypot(pos.x - T.x, pos.z - T.z) < Math.abs(T.v * dt) * 0.3) T.v *= 0.5;
    T.x = pos.x; T.z = pos.z; setVehicleBox('tank', T.x, T.z, true);
    this.pos.set(T.x, 0, T.z); this.vel.set(0, 0, 0);
    this.pitch = Math.max(-0.2, Math.min(0.45, this.pitch));
    const back = 6.2, sh = this.shake > 0 ? (Math.random() - 0.5) * this.shake * 0.3 : 0;
    const inside = this.tankView === 'in';
    if (inside) {
      // Sitting in the turret: the barrel is right in front of you, and the whole tank leans and rumbles.
      this.lean = (this.lean || 0) + ((T.v - (this._tv ?? T.v)) / Math.max(dt, 1e-3) * 0.004 - (this.lean || 0)) * Math.min(1, dt * 5); this._tv = T.v;
      const rum = Math.sin(now * 38) * 0.004 * (0.4 + Math.abs(T.v) / C.TANK_SPEED);
      this.camera.position.set(T.x + Math.sin(this.yaw) * 0.25, 1.98 + rum, T.z + Math.cos(this.yaw) * 0.25);
      this.camera.rotation.set(this.pitch + Math.max(-0.05, Math.min(0.05, this.lean)) + sh * 0.5, this.yaw + sh * 0.5, Math.sin(now * 7) * 0.004 * Math.min(1, Math.abs(T.v)), 'YXZ');
    } else {
      this.camera.position.set(T.x + Math.sin(this.yaw) * back * Math.cos(this.pitch * 0.5), 3.4 - this.pitch * 2, T.z + Math.cos(this.yaw) * back * Math.cos(this.pitch * 0.5));
      this.camera.rotation.set(this.pitch - 0.16 + sh, this.yaw + sh, 0, 'YXZ');
    }
    const fv = this.zoomHeld ? 38 : 75; if (Math.abs(this.camera.fov - fv) > 0.1) { this.camera.fov += (fv - this.camera.fov) * Math.min(1, dt * 12); this.camera.updateProjectionMatrix(); }
    this.cockpit.root.visible = inside && !this.noRender; this._engT = (this._engT || 0) - dt; if (this._engT <= 0) { this._engT = 0.16; play('engine', 0.35 + Math.abs(T.v) / C.TANK_SPEED * 0.5); }
    if (inside) { let off = T.ry - this.yaw; off = -Math.atan2(Math.sin(off), Math.cos(off)); this.cockpit.update(dt, now, { aspect: this.camera.aspect, fov: this.camera.fov, v: T.v, throttle: f, turn: s, reload: (now - this.lastShell) / C.TANK_EVERY, hp: this.tk ? Math.max(0, this.tk.hp / C.TANK_HP) : 1, off }); }
    this.aimPt = this.aimPoint();
    if (this.mouseDown && now - this.lastShell >= C.TANK_EVERY) this.fireShell(now);
    this._vehicleHud(Math.min(1, (now - this.lastShell) / C.TANK_EVERY), false);
  }

  // Flying the snow chopper: third-person chase view; it turns with the mouse.
  updateHeli(dt, now) {
    const K = this.keys, H = this.myHeli;
    const { f, s } = this.moveAxes();
    const u = (K.Space ? 1 : 0) - (K.KeyC || K.ControlLeft ? 1 : 0);
    H.ry = this.yaw;
    const fx = -Math.sin(H.ry), fz = -Math.cos(H.ry), rx = Math.cos(H.ry), rz = -Math.sin(H.ry);
    const air = H.y > 0.3, sp = C.HELI_SPEED * (air ? 1 : 0.15);
    const k = Math.min(1, dt * 1.8);
    H.vx += ((fx * f + rx * s) * sp - H.vx) * k; H.vz += ((fz * f + rz * s) * sp - H.vz) * k;
    H.vy += (u * C.HELI_CLIMB - H.vy) * Math.min(1, dt * 3);
    const pos = { x: H.x + H.vx * dt, y: H.y + H.vy * dt, z: H.z + H.vz * dt };
    collide(pos, 1.9, 2.3, DYN.find((b) => b.vehicle === 'heli'));
    const g = groundAt(pos.x, pos.z, H.y + 0.4, 1.2);
    pos.y = Math.max(g, Math.min(C.HELI_MAX_Y, pos.y)); if (pos.y <= g) H.vy = Math.max(0, H.vy);
    H.x = pos.x; H.y = pos.y; H.z = pos.z; setVehicleBox('heli', H.x, H.z, true, H.y);
    this.pos.set(H.x, H.y, H.z); this.vel.set(0, 0, 0);
    this.pitch = Math.max(-0.9, Math.min(0.35, this.pitch));
    const back = 9, sh = this.shake > 0 ? (Math.random() - 0.5) * this.shake * 0.3 : 0;
    // Over-the-shoulder: the chopper sits left of the bullseye so it never hides your target.
    const side = 2.6;
    this.camera.position.set(H.x + Math.sin(this.yaw) * back + Math.cos(this.yaw) * side, H.y + 3.6 - this.pitch * 3, H.z + Math.cos(this.yaw) * back - Math.sin(this.yaw) * side);
    this.camera.rotation.set(this.pitch - 0.18 + sh, this.yaw + sh, 0, 'YXZ');
    if (this.camera.fov !== 75) { this.camera.fov = 75; this.camera.updateProjectionMatrix(); }
    this.aimPt = this.aimPoint();
    const gunned = !!this.heliGunner;
    if (this.mgHeat >= C.MG_HEAT) { this.mgLock = true; play('empty'); }
    if (this.mgLock && this.mgHeat < 0.8) this.mgLock = false;
    if (this.mouseDown && !gunned && !this.mgLock && now - this.lastMg >= C.MG_EVERY) this.fireMg(now);
    if (!this.mouseDown || this.mgLock || gunned) this.mgHeat = Math.max(0, this.mgHeat - dt * 1.4);
    if ((this.rocketHeld || (this.mouseDown && gunned)) && now - this.lastRocket >= C.ROCKET_EVERY) this.fireRocket(now);
    if (gunned) this._vehicleHud(Math.min(1, (now - this.lastRocket) / C.ROCKET_EVERY), false); else this._vehicleHud(this.mgHeat / C.MG_HEAT, true);
  }

  // Riding on the chopper's gun: free 360° aim while someone else flies.
  updateHeliGun(dt, now) {
    const W = this.heliVis;
    if (!W.alive) return;
    this.pos.set(W.x, W.y, W.z); this.vel.set(0, 0, 0);
    this.pitch = Math.max(-1.25, Math.min(0.35, this.pitch));
    const back = 7.5, cp = Math.cos(this.pitch * 0.6), sh = this.shake > 0 ? (Math.random() - 0.5) * this.shake * 0.3 : 0;
    const side = 2.4;
    this.camera.position.set(W.x + Math.sin(this.yaw) * back * cp + Math.cos(this.yaw) * side, W.y + 2.9 - this.pitch * 3.2, W.z + Math.cos(this.yaw) * back * cp - Math.sin(this.yaw) * side);
    this.camera.rotation.set(this.pitch - 0.12 + sh, this.yaw + sh, 0, 'YXZ');
    if (this.camera.fov !== 72) { this.camera.fov = 72; this.camera.updateProjectionMatrix(); }
    this.aimPt = this.aimPoint();
    if (this.mgHeat >= C.MG_HEAT) { this.mgLock = true; play('empty'); }
    if (this.mgLock && this.mgHeat < 0.8) this.mgLock = false;
    if (this.mouseDown && !this.mgLock && now - this.lastMg >= C.MG_EVERY) this.fireMg(now);
    if (!this.mouseDown || this.mgLock) this.mgHeat = Math.max(0, this.mgHeat - dt * 1.4);
    this._vehicleHud(this.mgHeat / C.MG_HEAT, true);
  }

  // Manning a mounted snow gun.
  updateTurret(dt, now) {
    const u = TURRETS[this.mount], uy = u.y || 0;
    this.pos.set(u.x + Math.sin(u.ry) * 0.9, uy, u.z + Math.cos(u.ry) * 0.9); this.vel.set(0, 0, 0);
    let d = this.yaw - u.ry; d = Math.atan2(Math.sin(d), Math.cos(d)); d = Math.max(-C.MG_ARC, Math.min(C.MG_ARC, d)); this.yaw = u.ry + d;
    this.pitch = Math.max(-0.35, Math.min(0.5, this.pitch));
    const sh = this.mouseDown && !this.mgLock ? (Math.random() - 0.5) * 0.006 : 0;
    this.camera.position.set(u.x + Math.sin(this.yaw) * 1.0, uy + 1.72, u.z + Math.cos(this.yaw) * 1.0);
    this.camera.rotation.set(this.pitch + sh, this.yaw + sh, 0, 'YXZ');
    if (this.camera.fov !== 70) { this.camera.fov = 70; this.camera.updateProjectionMatrix(); }
    this.aimPt = this.aimPoint();
    if (this.mgHeat >= C.MG_HEAT) { this.mgLock = true; play('empty'); }
    if (this.mgLock && this.mgHeat < 0.8) this.mgLock = false;
    if (this.mouseDown && !this.mgLock && now - this.lastMg >= C.MG_EVERY) this.fireMg(now);
    if (!this.mouseDown || this.mgLock) this.mgHeat = Math.max(0, this.mgHeat - dt * 1.4);
    this._vehicleHud(this.mgHeat / C.MG_HEAT, true);
  }
  _vehicleHud(v, heat) {
    this.fpArm.visible = false; this.fpRifle.visible = false; this.fpBlaster.visible = false;
    $('scope').classList.remove('on'); $('crosshair').style.display = '';
    const ch = $('crosshair'), A = this.aimPt; ch.classList.add('bull'); ch.classList.toggle('foe', !!A?.foe);
    const ai = $('aim-info'); ai.classList.remove('hidden');
    ai.innerHTML = !A ? '' : A.sky ? 'out of range' : (A.foe ? '<b>🎯 ON TARGET</b> ' : '') + Math.round(A.d) + ' m';
    const c = $('charge'); c.style.setProperty('--c', v); c.classList.add('on'); c.classList.toggle('hot', heat && (this.mgLock || v > 0.75));
  }

  updateLocal(dt, now) {
    const K = this.keys;
    this.shake = Math.max(0, (this.shake || 0) - dt * 1.5);
    this.updateDebris(dt); this.updateArc(); this.updateStreakFx(dt, now); this.drawRadar(now); this.updateTalk(now);
    if (!this.alive && this.killerAt && now - this.frozenT < 1.4) { const a = Math.atan2(-(this.killerAt.x - this.pos.x), -(this.killerAt.z - this.pos.z)); let d = a - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * Math.min(1, dt * 4); }
    if (this.alive && (this.inTank || this.inHeli || this.mount >= 0)) {
      if (this.inTank) this.updateTank(dt, now); else if (this.inHeli) { if (this.heliGun) this.updateHeliGun(dt, now); else this.updateHeli(dt, now); } else this.updateTurret(dt, now);
      this.netAcc += dt;
      if (this.netAcc >= 1 / C.NET_HZ) { this.netAcc = 0; this._sendState(); }
      return;
    }
    $('charge').classList.remove('hot'); $('crosshair').classList.remove('bull', 'foe'); $('aim-info').classList.add('hidden'); this.aimPt = null;
    this.updateLift(dt);
    const crouchWanted = !!(K.KeyC || K.ControlLeft);
    if (this.sled && (!this.alive || this.inTank || this.inHeli || this.mount >= 0 || this.lifting >= 0)) this.sled = null;
    this.crouch = this.alive && (crouchWanted || !!this.sled);
    this.zoom = !!(this.zoomHeld && this.snipe > 0 && this.alive);
    // Touch only: 🔭 also works without the Frost Scope, as a mild zoom for lining up throws.
    this.peek = !!(this.touch && this.zoomHeld && this.snipe < 1 && this.alive && !this.inTank && !this.inHeli && this.mount < 0);
    this.scooping = !!(this.alive && K.KeyR && this.onGround && !this.sled && this.ammo < this.ammoMax() && !this.charging && !this.zoom);
    if (this.alive) {
      let { f, s } = this.moveAxes();
      if (this.scooping || this.lifting >= 0) { f = 0; s = 0; }
      if (this.sled) this.rideSled(dt, f, s);
      const boots = 1 + 0.18 * (this.cards.boots || 0);
      const sprint = (K.ShiftLeft || K.ShiftRight) && f > 0 && !this.crouch && !this.charging && !this.zoom;
      const speed = (this.crouch ? C.CROUCH : sprint ? C.SPRINT : C.WALK * (this.charging ? 0.75 : this.zoom ? 0.45 : 1)) * boots;
      const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw), rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
      let wx = fx * f + rx * s, wz = fz * f + rz * s; const l = Math.hypot(wx, wz); if (l > 1) { wx /= l; wz /= l; }
      const accel = this.onGround ? 14 : 3;
      if (!this.sled) { this.vel.x += (wx * speed - this.vel.x) * Math.min(1, accel * dt);
      this.vel.z += (wz * speed - this.vel.z) * Math.min(1, accel * dt); }
      if (!this.sled && K.Space && this.onGround && !this.scooping && this.lifting < 0) { this.vel.y = C.JUMP * (1 + 0.14 * (this.cards.boots || 0)); this.onGround = false; }
    } else { this.vel.x *= 0.8; this.vel.z *= 0.8; }
    if (!this.sled) {
    this.vel.y -= C.GRAVITY * dt;
    const p = { x: this.pos.x + this.vel.x * dt, y: this.pos.y + this.vel.y * dt, z: this.pos.z + this.vel.z * dt };
    collide(p, C.RADIUS, this.crouch ? C.HEIGHT_CROUCH : C.HEIGHT);
    const g = groundAt(p.x, p.z, Math.max(this.pos.y, p.y));
    if (p.y <= g) { if (this.vel.y < -9) play('splat', 0.25); p.y = g; this.vel.y = 0; this.onGround = true; } else this.onGround = p.y - g < 0.05;
    this.pos.set(p.x, p.y, p.z);
    }

    // Charging, scooping, refilling at piles.
    if (this.chargeSoon && !this.charging && now - this.lastThrow >= this.cooldown()) { this.chargeSoon = false; if (this.lifting < 0) this.startCharge(); }
    if (this.charging) this.charge = Math.min(1, this.charge + dt / C.CHARGE_TIME * (1 + this.str * C.STR_CHARGE) * (1 + 0.4 * (this.cards.quick || 0)));
    if (this.scooping) {
      this.scoopAcc = (this.scoopAcc || 0) + dt;
      if (this.scoopAcc >= C.SCOOP_TIME) { this.scoopAcc = 0; this.ammo = Math.min(this.ammoMax(), this.ammo + 1); play('pickup', 0.7); this.updateHud(); }
    } else this.scoopAcc = 0;
    if (this.alive && nearPile(this.pos.x, this.pos.z) && this.ammo < this.ammoMax()) {
      this.refillAcc += dt * (1 + (this.cards.pockets || 0));
      if (this.refillAcc >= C.REFILL_EVERY) { this.refillAcc = 0; this.ammo = Math.min(this.ammoMax(), this.ammo + 1); play('pickup', 0.6); this.updateHud(); }
    } else this.refillAcc = 0;

    // Camera: normal view, or knocked flat on your back while frozen.
    this.downK = (this.downK || 0) + ((this.alive ? 0 : 1) - (this.downK || 0)) * Math.min(1, dt * (this.alive ? 3.5 : 7));
    const dk = this.downK;
    const eyeH = this.scooping ? 0.85 : this.crouch ? C.EYE_CROUCH : C.EYE;
    this._eyeH = this._eyeH == null ? eyeH : this._eyeH + (eyeH - this._eyeH) * Math.min(1, dt * 14);
    const moveK = this.sled ? 0 : Math.min(1, Math.hypot(this.vel.x, this.vel.z) / 8);
    if (this.sled || this.sledMesh) {
      if (!this.sledMesh) { this.sledMesh = makeSled(); this.scene.add(this.sledMesh); }
      const M = this.sledMesh; M.visible = !!this.sled;
      if (this.sled) { const h = this.sled.h, q = 0.6, a = groundAt(this.pos.x - Math.sin(h) * q, this.pos.z - Math.cos(h) * q, this.pos.y + 0.4), b = groundAt(this.pos.x + Math.sin(h) * q, this.pos.z + Math.cos(h) * q, this.pos.y + 0.4); this.sledTilt = (this.sledTilt || 0) + ((this.onGround ? Math.atan2(a - b, q * 2) : Math.max(-0.5, Math.min(0.5, this.vel.y * 0.05))) - (this.sledTilt || 0)) * Math.min(1, dt * 12); M.position.set(this.pos.x - Math.sin(h) * 0.35, this.pos.y + 0.02, this.pos.z - Math.cos(h) * 0.35); M.rotation.set(this.sledTilt, h, 0, 'YXZ'); }
    }
    const bob = this.onGround && !this.sled && !this.zoom ? Math.sin(now * 11) * moveK * 0.045 : 0;
    const shake = dk > 0.5 ? Math.sin(now * 47) * 0.012 : 0; // shivering
    const back = dk * 0.55;
    this.camera.position.set(this.pos.x + Math.sin(this.yaw) * back, this.pos.y + this._eyeH * (1 - dk) + dk * 0.32 + bob + shake, this.pos.z + Math.cos(this.yaw) * back);
    const camPitch = this.pitch * (1 - dk) + dk * 1.05;
    const bs = this.shake > 0 ? (Math.random() - 0.5) * this.shake * 0.25 : 0;
    this.camera.rotation.set(camPitch + bs, this.yaw + shake + bs, dk * 0.4 + Math.sin(now * 2.1) * 0.01 * moveK, 'YXZ');
    // My own footprints and breath.
    if (this.alive && this.onGround && !this.sled && this.pos.y < 0.05 && moveK > 0.1) { this.stride = (this.stride || 0) + Math.hypot(this.vel.x, this.vel.z) * dt; if (this.stride > 0.75) { this.stride = 0; this.foot = -(this.foot || 1); this.dropPrint(this.pos.x, this.pos.z, this.yaw, this.foot); } }
    this.breathT = (this.breathT ?? 2) - dt;
    if (this.breathT <= 0 && this.alive) { this.breathT = 2.4; const f = this.aimDir(); this.puff([this.camera.position.x + f.x * 0.45, this.camera.position.y - 0.12, this.camera.position.z + f.z * 0.45], 2, 0.22, 0.9); }
    // Blizzard Blaster spray.
    if (this.blasting) {
      this.blast = Math.max(0, this.blast - dt);
      const f = this.aimDir(), r = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      this.spray(this.camera.position.clone().addScaledVector(f, 0.7).addScaledVector(r, 0.18).add(new THREE.Vector3(0, -0.2, 0)), f);
      this._hissT = (this._hissT || 0) - dt; if (this._hissT <= 0) { this._hissT = 0.15; play('blast', 0.35); }
      if (this.blast <= 0 || !this.alive) { this.stopBlast(); if (this.blast <= 0) { this.weapon = 'balls'; this.toast('Blaster is out of frost.'); } }
    }
    if (!this.alive && this.jacketT > 0) {
      this.jacketT -= dt;
      this._pourAcc = (this._pourAcc || 0) + dt;
      if (this._pourAcc > 0.04) { this._pourAcc = 0; this.pour(); }
    }
    const targetFov = this.zoom ? C.SNIPE_FOV : this.sled ? 75 + Math.min(24, Math.abs(this.sled.v) * 1.25) : this.peek ? 42 : (K.ShiftLeft && this.vel.length() > 7) ? 82 : this.charging ? 70 : 75;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * (this.zoom ? 14 : 8)); this.camera.updateProjectionMatrix();
    const scoped = this.zoom && this.camera.fov < 40;
    $('scope').classList.toggle('on', scoped); $('crosshair').style.display = scoped ? 'none' : '';

    // First-person arms: idle hold, wind-up, overhand throw, scoop, jacket lunge.
    this.swayX = (this.swayX || 0) * Math.pow(0.0005, dt); this.swayY = (this.swayY || 0) * Math.pow(0.0005, dt);
    this.fpThrowT = Math.max(0, (this.fpThrowT || 0) - dt);
    this.fpLungeT = Math.max(0, (this.fpLungeT || 0) - dt);
    this.curlT = Math.max(0, this.curlT - dt);
    const lift = this.lifting >= 0 ? (this.curlT > 0 ? Math.sin((1 - this.curlT / 0.45) * Math.PI) : 0.04 + Math.sin(now * 3) * 0.03) : null;
    poseFpArms(this.fpArms, { dt, now, charging: this.charging, charge: this.charge, throwT: this.fpThrowT, scoop: this.scooping, lunge: this.fpLungeT, moveK, bob, swayX: this.swayX, swayY: this.swayY, lift, liftAlt: this.liftAlt });
    const rocketUp = this.rockets > 0 && this.weapon === 'rocket';
    const holdingGun = this.snipe > 0 || (this.blast > 0 && this.weapon === 'blaster') || rocketUp;
    if (!this.fpLauncher) { const L = makeLauncherModel(); L.visible = false; L.scale.setScalar(0.7); this.camera.add(L); this.fpLauncher = L; }
    this.fpLauncher.visible = this.alive && rocketUp && !this.zoom;
    if (this.fpLauncher.visible) { const kick = Math.max(0, C.LROCKET_EVERY - (performance.now() / 1000 - this.lastLRocket)) * 0.12; this.fpLauncher.position.set(0.24 - this.swayX * 0.04, -0.22 + bob * 0.6, -0.5 + kick); }
    this.fpBall.visible = this.ammo >= 1 && this.fpThrowT < 0.2 && this.lifting < 0;
    this.fpArm.visible = this.alive && !this.zoom && !holdingGun;
    this.fpRifle.visible = this.alive && this.snipe > 0 && !this.zoom && !(this.blast > 0 && this.weapon === 'blaster') && !rocketUp;
    if (this.fpRifle.visible) { this.fpRifle.position.set(0.28 - this.swayX * 0.04, -0.27 + bob * 0.6, -0.55); }
    this.fpBlaster.visible = this.alive && this.blast > 0 && this.weapon === 'blaster' && !this.zoom;
    if (this.fpBlaster.visible) { const j = this.blasting ? (Math.random() - 0.5) * 0.01 : 0; this.fpBlaster.position.set(0.2 - this.swayX * 0.04 + j, -0.2 + bob * 0.6 + j, -0.42); }
    $('charge').style.setProperty('--c', this.charging ? this.charge : this.scooping ? this.scoopAcc / C.SCOOP_TIME : 0);
    $('charge').classList.toggle('on', this.charging || this.scooping);

    this.netAcc += dt;
    if (this.netAcc >= 1 / C.NET_HZ) { this.netAcc = 0; this._sendState(); }
  }

  // Snow pouring down onto you (snow down the jacket).
  pour() {
    if (this.noRender) return;
    const c = this.camera.position;
    const n = 6, pos = new Float32Array(n * 3), vel = [];
    for (let i = 0; i < n; i++) {
      pos.set([c.x + (Math.random() - 0.5) * 0.6, c.y + 0.9 + Math.random() * 0.4, c.z + (Math.random() - 0.5) * 0.6], i * 3);
      vel.push([(Math.random() - 0.5) * 0.6, -2 - Math.random() * 2, (Math.random() - 0.5) * 0.6]);
    }
    const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(gm, new THREE.PointsMaterial({ size: 0.14, map: this.flakeTex, transparent: true, depthWrite: false }));
    this.scene.add(pts); this.particles.push({ pts, vel, life: 0.7 });
  }

  _sendState() {
    if (!this.myId) return;
    const m = { t: 'st', p: [+this.pos.x.toFixed(2), +this.pos.y.toFixed(2), +this.pos.z.toFixed(2)], ry: +this.yaw.toFixed(3), rx: +this.pitch.toFixed(3), c: this.crouch ? 1 : 0, ch: +this.charge.toFixed(2), sc: this.scooping ? 1 : 0, zm: this.zoom ? 1 : 0, lf: this.lifting >= 0 ? 1 : 0, sl: this.sled ? +Math.max(0.5, Math.abs(this.sled.v)).toFixed(1) : 0 };
    if (this.inHeli && !this.heliGun && this.myHeli) m.hk = [+this.myHeli.x.toFixed(2), +this.myHeli.y.toFixed(2), +this.myHeli.z.toFixed(2), +this.myHeli.ry.toFixed(3)];
    if (this.inTank && this.myTank) m.tk = [+this.myTank.x.toFixed(2), +this.myTank.z.toFixed(2), +this.myTank.ry.toFixed(3), Math.abs(this.moveAxes().f) > 0.15 ? Math.sign(this.moveAxes().f) : 0];
    this.send(m);
  }
}
