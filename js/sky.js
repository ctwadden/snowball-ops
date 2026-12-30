// Time of day and weather: sunset, bright day, starry night with northern lights, blizzard. Fades from one to the next.
import * as THREE from '../vendor/three.module.js';

export const SKIES = {
  sunset: { name: 'Sunset', ic: '🌇', night: 0, day: 0, storm: 0, aurora: 0, hemi: [0xdfefff, 0x8fa4bd, 0.85], sun: [0xffe2c4, 2.4], fog: [0xcfe0f2, 45, 150], env: 0.55, lamps: 0.25, snow: 1, wind: 0.3 },
  day: { name: 'Sunny', ic: '☀️', night: 0, day: 1, storm: 0, aurora: 0, hemi: [0xe6f3ff, 0xa9bccf, 1.0], sun: [0xfff4e0, 2.9], fog: [0xcfe6fb, 60, 190], env: 0.5, lamps: 0, snow: 0.6, wind: 0.2 },
  dusk: { name: 'Dusk', ic: '🌆', night: 0.55, day: 0, storm: 0, aurora: 0, hemi: [0xb9b6ea, 0x5a5f8e, 0.95], sun: [0xffa98a, 1.6], fog: [0x8d86b8, 40, 145], env: 0.4, lamps: 0.7, snow: 1, wind: 0.35 },
  night: { name: 'Northern lights', ic: '🌌', night: 1, day: 0, storm: 0, aurora: 1, hemi: [0x86a7ee, 0x3a4a78, 1.15], sun: [0xa9c4ff, 1.35], fog: [0x22355f, 35, 150], env: 0.2, lamps: 1, snow: 0.8, wind: 0.25 },
  storm: { name: 'Blizzard', ic: '🌨', night: 0.12, day: 0, storm: 1, aurora: 0, hemi: [0xe2ebf5, 0x9aabc0, 1.25], sun: [0xe8f0ff, 0.9], fog: [0xb9c8d8, 14, 74], env: 0.4, lamps: 0.8, snow: 2.4, wind: 1 },
};
const ROTATE = ['sunset', 'night', 'day', 'storm'];
// "Surprise me": every round has another sky; against the monsters the evening goes by with the waves.
export function autoSky(round, coop, wave, waves) { return coop ? (wave < 3 ? 'sunset' : wave < 5 ? 'dusk' : wave < waves ? 'storm' : 'night') : ROTATE[Math.max(0, round - 1) % ROTATE.length]; }

const FRAG = `
uniform sampler2D map; uniform float hasMap, uNight, uDay, uStorm, uAurora, uTime; varying vec3 vDir;
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(fract(sin(i * 91.7) * 4375.5), fract(sin((i + 1.0) * 91.7) * 4375.5), f); }
void main() {
  vec3 d = normalize(vDir); float h = clamp(d.y, 0.0, 1.0);
  vec2 uv = vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  vec3 dusk = mix(vec3(1.0, 0.62, 0.4), vec3(0.25, 0.45, 0.75), sqrt(h));
  vec3 c = mix(dusk, textureLod(map, uv, 0.0).rgb, hasMap);
  // Bright winter day: keep a hint of the clouds.
  float cloud = dot(c, vec3(0.333));
  vec3 day = mix(vec3(0.72, 0.87, 1.0), vec3(0.10, 0.36, 0.82), pow(h, 0.55)); day = mix(day, vec3(1.0), smoothstep(0.35, 0.8, cloud) * 0.45 * smoothstep(0.0, 0.2, h));
  c = mix(c, day, uDay);
  // Night: deep blue, stars, moon and curtains of northern lights.
  vec3 night = mix(vec3(0.055, 0.10, 0.24), vec3(0.008, 0.016, 0.065), pow(h, 0.5));
  vec3 sp = d * 170.0; vec3 cell = floor(sp); float s = hash(cell); float star = step(0.9955, s) * smoothstep(0.55, 0.0, length(fract(sp) - 0.5)) * smoothstep(0.02, 0.2, d.y);
  night += star * (0.7 + 0.5 * sin(uTime * 2.0 + s * 900.0)) * vec3(0.9, 0.95, 1.0) * 1.6;
  vec3 md = normalize(vec3(-0.62, 0.42, 0.66)); float mm = dot(d, md); night += smoothstep(0.9988, 0.9992, mm) * vec3(1.0, 0.98, 0.9) * 0.95 + pow(max(mm, 0.0), 220.0) * vec3(0.3, 0.38, 0.55);
  if (uAurora > 0.01 && d.y > 0.02) {
    vec3 a = vec3(0.0);
    for (int i = 0; i < 3; i++) {
      float fi = float(i), ang = abs(atan(d.x * cos(fi * 1.9 + 0.7) - d.z * sin(fi * 1.9 + 0.7), -d.x * sin(fi * 1.9 + 0.7) - d.z * cos(fi * 1.9 + 0.7))) + fi * 5.0; float x = ang * (2.2 + fi * 0.7) + uTime * (0.05 + fi * 0.02);
      float base = 0.16 + fi * 0.09 + 0.10 * sin(ang * 1.7 + uTime * 0.11 + fi * 2.0) + 0.05 * sin(ang * 4.3 - uTime * 0.17);
      float t = (d.y - base) / (0.34 + 0.1 * fi); float ray = 0.45 + 0.55 * n1(x * 14.0 + uTime * 0.5) * n1(x * 5.0 - uTime * 0.2 + 9.0) * 1.8;
      float k = smoothstep(0.0, 0.06, t) * exp(-max(t, 0.0) * 3.2) * ray * (0.35 + 0.65 * n1(x * 0.9 + fi * 7.0));
      a += k * mix(vec3(0.10, 0.95, 0.50), vec3(0.62, 0.22, 0.95), smoothstep(0.1, 0.75, t));
    }
    night += a * uAurora * 0.85;
  }
  // A band of leftover sunset while it is only half dark.
  night += vec3(0.55, 0.22, 0.30) * pow(1.0 - h, 7.0) * (1.0 - uNight) * 1.4;
  c = mix(c, night, smoothstep(0.0, 1.0, uNight));
  vec3 storm = mix(vec3(0.70, 0.76, 0.83), vec3(0.45, 0.52, 0.61), h) * (1.0 - uNight * 0.6); c = mix(c, storm, uStorm * 0.96);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;

const lerp = (a, b, k) => a + (b - a) * k;

export class Sky {
  constructor(game) {
    this.g = game; this.name = 'sunset'; this.k = 1;
    this.mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false,
      uniforms: { map: { value: null }, hasMap: { value: 0 }, uNight: { value: 0 }, uDay: { value: 0 }, uStorm: { value: 0 }, uAurora: { value: 0 }, uTime: { value: 0 } },
      vertexShader: 'varying vec3 vDir; void main() { vDir = (modelMatrix * vec4(position, 0.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: FRAG });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), this.mat); this.dome.renderOrder = -100; this.dome.frustumCulled = false; game.scene.add(this.dome);
    const S = SKIES.sunset; this.cur = this.read(S); this.from = this.cur; this.to = this.cur;
  }
  read(S) { return { night: S.night, day: S.day, storm: S.storm, aurora: S.aurora, env: S.env, lamps: S.lamps, snow: S.snow, wind: S.wind, hc: new THREE.Color(S.hemi[0]), hg: new THREE.Color(S.hemi[1]), hi: S.hemi[2], sc: new THREE.Color(S.sun[0]), si: S.sun[1], fc: new THREE.Color(S.fog[0]), fn: S.fog[1], ff: S.fog[2] }; }
  setMap(t) { this.mat.uniforms.map.value = t; this.mat.uniforms.hasMap.value = 1; }
  set(name, now = false) {
    if (!SKIES[name] || (name === this.name && !now)) return false;
    this.name = name; this.from = this.cur; this.to = this.read(SKIES[name]); this.k = now ? 1 : 0; return true;
  }
  update(dt, t) {
    const g = this.g, U = this.mat.uniforms; U.uTime.value = t; this.dome.position.copy(g.camera.position);
    if (this.k < 1 || !this.done) {
      this.k = Math.min(1, this.k + dt / 6); const k = this.k * this.k * (3 - 2 * this.k), A = this.from, B = this.to, c = {};
      for (const n of Object.keys(B)) c[n] = B[n].isColor ? A[n].clone().lerp(B[n], k) : lerp(A[n], B[n], k);
      this.cur = c; this.done = this.k >= 1;
      U.uNight.value = c.night; U.uDay.value = c.day; U.uStorm.value = c.storm; U.uAurora.value = c.aurora;
      const low = g.quality !== 'high'; // no reflections on Fast graphics, so a bit more plain light
      g.hemi.color.copy(c.hc); g.hemi.groundColor.copy(c.hg); g.hemi.intensity = c.hi * (low ? 1.45 : 1); g.sun.color.copy(c.sc); g.sun.intensity = c.si;
      g.scene.fog.color.copy(c.fc); g.scene.fog.near = c.fn; g.scene.fog.far = c.ff; g.scene.environmentIntensity = c.env;
      g.D.lit.emissiveIntensity = 0.45 + c.lamps * 1.1;
      if (this.bulbs) { this.bulbs.material.opacity = 0.35 + c.lamps * 0.65; this.bulbs.material.size = 0.2 + c.lamps * 0.32; this.pools.material.opacity = c.lamps * 0.6; }
    }
  }

  // The lights on a tree go out when the tree is knocked down.
  treeLights(b, on) { const s = this.treeAt?.get(b.x + ',' + b.z); if (s === undefined || b.brk !== 'tree') return; const a = this.bulbs.geometry.attributes.position; for (let i = s; i < s + 34; i++) { const y = a.getY(i); if (on === y < -40) a.setY(i, y + (on ? 90 : -90)); } a.needsUpdate = true; }

  // Strings of coloured lights on the school, portable, castle, big trees and fences, and warm pools of light on the snow.
  buildLights(trees) {
    const P = [], C = [], cols = [0xff5a4a, 0xffc53d, 0x4ade80, 0x4aa8ff, 0xd77bff].map((h) => new THREE.Color(h)); let n = 0;
    const put = (x, y, z) => { P.push(x, y, z); const c = cols[n++ % 5]; C.push(c.r, c.g, c.b); };
    const string = (a, b, sag = 0.35, step = 0.75) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = Math.ceil(L / step), spans = Math.max(1, Math.round(L / 6)); for (let i = 0; i <= m; i++) { const u = i / m; put(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.abs(Math.sin(u * spans * Math.PI)) * sag, lerp(a[2], b[2], u)); } };
    string([-12, 8.3, -21.6], [12, 8.3, -21.6]); string([12.2, 8.3, -27.6], [40, 8.3, -27.6]); string([-39, 6.4, -19.5], [-21, 6.4, -19.5]);
    string([-32, 3.75, 17.8], [-20, 3.75, 17.8], 0.2, 0.6); string([-14, 5.2, 30.6], [10, 5.2, 30.6], 1.1); string([10, 5.2, 30.6], [26, 5.2, 30.6], 1.1);
    for (const s of [-1, 1]) { string([-7, 3.5, 58 + s * 7], [7, 3.5, 58 + s * 7], 0.9); string([s * 7, 3.5, 51], [s * 7, 3.5, 65], 0.9); }
    this.treeAt = new Map(); trees.forEach(([x, z], i) => { if (i % 3) return; this.treeAt.set(x + ',' + z, P.length / 3); for (let k = 0; k < 34; k++) { const u = k / 34, a = u * 26, r = 2.25 * (1 - u) + 0.12; put(x + Math.cos(a) * r, 1.7 + u * 5.3, z + Math.sin(a) * r); } });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
    this.bulbs = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.3, map: this.g.flakeTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); this.g.scene.add(this.bulbs);
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,205,130,.9)'); gr.addColorStop(0.4, 'rgba(255,180,95,.35)'); gr.addColorStop(1, 'rgba(255,170,80,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    const pos = [], uv = [], q = (px, pz, r) => { const v = [[-1, -1], [-1, 1], [1, 1], [-1, -1], [1, 1], [1, -1]]; for (const [a, b] of v) { pos.push(px + a * r, 0.045, pz + b * r); uv.push((a + 1) / 2, (b + 1) / 2); } };
    for (const [px, pz] of [[-14, 30.6], [10, 30.6], [26, 30.6], [-14, 12.6], [26, -12.6], [-40, 4], [40, -4]]) q(px + 0.8, pz, 5.5);
    q(0, -19, 6); q(-26, 20, 4.5); q(-30, -17.5, 4.5); q(0, 58, 6); for (let i = 16; i < 40; i += 8) q(i, -26, 4);
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    this.pools = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); this.pools.renderOrder = 1; this.g.scene.add(this.pools);
  }
}
