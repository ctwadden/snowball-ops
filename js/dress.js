// The dress-up window: a live 3D preview plus buttons for hat, coat, hat-and-scarf colour and snowball trail.
import * as THREE from '../vendor/three.module.js';
import { makeAvatar, animateAvatar } from './avatar.js';
import { loadImage } from './face.js';
import { COLOURS, HATS, TRAILS, coatHex, savedLook, saveLook, unlocked, myXp } from './look.js';
import { play } from './sfx.js';

const $ = (id) => document.getElementById(id);
let view = null;

class Preview {
  constructor(box, face) {
    this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); this.r.setPixelRatio(Math.min(2, devicePixelRatio));
    this.box = box; box.innerHTML = ''; box.appendChild(this.r.domElement);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1, 0.1, 30);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x8fa8c8, 2.2)); const d = new THREE.DirectionalLight(0xfff2dd, 2.4); d.position.set(-2, 4, -5); this.scene.add(d);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.12, 40), new THREE.MeshStandardMaterial({ color: 0xf6faff, roughness: 0.9 })); disc.position.y = -0.06; this.scene.add(disc);
    this.t = 0; this.last = performance.now(); this.face = face; this.on = true;
    const loop = () => { if (!this.on) return; requestAnimationFrame(loop); this.frame(); }; requestAnimationFrame(loop);
  }
  setLook(look) {
    if (this.av) this.scene.remove(this.av.root);
    this.av = makeAvatar({ name: '', color: coatHex(look) ?? 0x2f8cff, faceImg: this.face, look }); this.av.tag.visible = false;
    this.scene.add(this.av.root); this.wave = 0.5;
  }
  frame() {
    const now = performance.now(), dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.t += dt;
    const w = this.box.clientWidth, h = this.box.clientHeight; if (!w || !h) return;
    if (w !== this.w || h !== this.h) { this.w = w; this.h = h; this.r.setSize(w, h); this.cam.aspect = w / h; const z = Math.max(6.9, 3.8 / Math.min(1, w / h)); this.cam.position.set(0, 1.85, -z); this.cam.lookAt(0, 1.5, 0); this.cam.updateProjectionMatrix(); }
    if (this.av) { animateAvatar(this.av, dt, {}); this.av.root.rotation.y = Math.sin(this.t * 0.9) * 0.75; this.av.root.position.y = Math.max(0, Math.sin((this.wave = Math.max(0, this.wave - dt)) * Math.PI * 2)) * 0.2; }
    this.r.render(this.scene, this.cam);
  }
  close() { this.on = false; this.r.dispose(); this.r.forceContextLoss?.(); this.r.domElement.remove(); }
}

// onDone(look) is called when the window closes. teamNote: true when coats show the team colour right now.
export async function openDress({ face, teamNote, onDone }) {
  if (view) return;
  let look = savedLook();
  $('dress').classList.remove('hidden');
  $('dress-note').textContent = teamNote ? 'In team games your coat shows your team’s colour. Your hat and scarf stay yours.' : '';
  try { view = new Preview($('dress-view'), await loadImage(face).catch(() => null)); view.setLook(look); } catch { view = { close() {}, setLook() {} }; }
  const css = (h) => (h == null ? 'conic-gradient(#e8483f,#f2b632,#2fbf71,#2f8cff,#9b5de5,#e8483f)' : '#' + h.toString(16).padStart(6, '0'));
  const draw = () => {
    const xp = myXp();
    const chip = (part, x, inner) => { const ok = unlocked(x); return `<button class="chip${look[part] === x.k ? ' sel' : ''}${ok ? '' : ' locked'}" data-p="${part}" data-k="${x.k}" aria-pressed="${look[part] === x.k}" title="${x.name}">${inner}${ok ? '' : `<em>🔒 ${x.win ? 'Beat the Yeti' : (x.xp - xp).toLocaleString() + ' XP to go'}</em>`}</button>`; };
    const pics = (part, list) => list.map((x) => chip(part, x, `<i>${x.ic}</i><small>${x.name}</small>`)).join('');
    const dots = (part) => COLOURS.map((x) => chip(part, x, `<span class="dot" style="background:${css(x.hex)}"></span>`)).join('');
    $('dress-parts').innerHTML = `<h4>Hat</h4><div class="chips">${pics('hat', HATS)}</div><h4>Coat</h4><div class="chips dots">${dots('coat')}</div><h4>Hat and scarf colour</h4><div class="chips dots">${dots('acc')}</div><h4>Snowball trail</h4><div class="chips">${pics('trail', TRAILS)}</div>`;
  };
  draw(); $('dress-msg').textContent = `You have ${myXp().toLocaleString()} XP. Play rounds to unlock more.`;
  $('dress-parts').onclick = (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    const x = { hat: HATS, coat: COLOURS, acc: COLOURS, trail: TRAILS }[b.dataset.p].find((q) => q.k === b.dataset.k);
    if (!unlocked(x)) { $('dress-msg').textContent = x.win ? `${x.name}: beat the Yeti in Family vs. Snow Monsters to unlock it.` : `${x.name} unlocks at ${x.xp.toLocaleString()} XP. Play a few more rounds!`; play('empty'); return; }
    look = { ...look, [b.dataset.p]: x.k }; saveLook(look); view?.setLook(look); play('pickup');
    const top = $('dress-parts').scrollTop; draw(); $('dress-parts').scrollTop = top; $('dress-msg').textContent = '';
  };
  $('btn-dress-done').onclick = () => { closeDress(); onDone?.(look); };
}
export function closeDress() { view?.close(); view = null; $('dress').classList.add('hidden'); }
