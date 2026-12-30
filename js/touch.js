// iPad / touch controls: a left thumb-stick to move, drag anywhere on the right to look, and big buttons
// for everything the keyboard does. The keyboard and mouse still work (iPad with a keyboard case).
// All actions go through the same Game methods the mouse and keys use.

import { C } from './shared.js';
const $ = (id) => document.getElementById(id);

// Is this most likely an iPad / tablet? iPadOS Safari says "Macintosh", so check touch points too.
export function looksLikeTablet() {
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|Android/.test(ua)) return true;
  if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) return true;
  return navigator.maxTouchPoints > 0 && !matchMedia('(pointer: fine)').matches;
}

// Rewrite keyboard instructions into the names of the on-screen buttons.
export function touchText(t) {
  return String(t)
    .replace(/W\/S\/A\/D fly|fly with W\/S\/A\/D/g, 'left stick flies')
    .replace(/W\/S drive · A\/D turn|W\/S drive, A\/D turn/g, 'left stick drives')
    .replace(/<kbd>C<\/kbd>/g, '👁')
    .replace(/Space up(,| ·) C down/g, '⤒ up$1 ⤓ down')
    .replace(/the mouse|mouse aims|mouse/g, (m) => (m === 'mouse aims' ? 'drag to aim' : 'your finger'))
    .replace(/[Hh]old left-click/g, (m) => (m[0] === 'H' ? 'Hold' : 'hold') + ' ❄ FIRE')
    .replace(/left-click/gi, '❄ FIRE')
    .replace(/[Hh]old right-click/g, (m) => (m[0] === 'H' ? 'Hold' : 'hold') + ' 🎯')
    .replace(/right-click/gi, '🎯')
    .replace(/Your click now/g, 'Your ❄ FIRE button now').replace(/Click fires/g, '❄ FIRE fires').replace(/\bclick\b/g, '❄ FIRE')
    .replace(/<b>H<\/b>/g, '<b>🛷 SLED</b>')
    .replace(/<b>E<\/b>/g, '<b>✋ USE</b>').replace(/\bE to\b|\bE hop\b|\bE jump\b|\bE climb\b|\bE get\b|\bE works\b|\bpresses E\b|\bPress E\b|\bpress E\b/g, (m) => m.replace('E', '✋ USE'))
    .replace(/<b>Q<\/b>|\bQ\b(?= to)/g, '⛄').replace(/Press ⛄/g, 'Tap ⛄').replace(/Press Q/g, 'Tap ⛄')
    .replace(/[Hh]old <b>R<\/b>|[Hh]old R\b/g, (m) => (m[0] === 'H' ? 'Hold' : 'hold') + ' 🫳 SCOOP')
    .replace(/[Hh]old G\b/g, (m) => (m[0] === 'H' ? 'Hold' : 'hold') + ' 💣')
    .replace(/X switches|X for snowballs|X to switch/g, (m) => m.replace('X', '🔁'))
    .replace(/<b>B<\/b> call/g, '🤖 call').replace(/\bB for a bot/g, '🤖 for a bot').replace(/press 4/g, 'tap 🛸').replace(/press 5/g, 'tap ❄5')
    .replace(/[Hh]old <b>V<\/b>|[Hh]old V\b/g, (m) => (m[0] === 'H' ? 'Hold' : 'hold') + ' 🎙')
    .replace(/<b>Z<\/b> for quick callouts/g, '💬 for quick callouts').replace(/<b>Tab<\/b> for scores/g, '🏆 for scores')
    .replace(/tap <b>Space<\/b>/g, 'tap <b>❄ FIRE</b>')
    .replace(/\bPress\b/g, 'Tap').replace(/\bpresses\b/g, 'taps').replace(/\bpress\b/g, 'tap');
}

// Button list: id, label, what it does. kind 'hold' = press/release, 'tap' = once.
const BTNS = [
  ['fire', '❄', 'hold'], ['alt', '🎯', 'hold'], ['jump', '⤒', 'hold'], ['crouch', '⤓', 'hold'],
  ['use', '✋', 'tap'], ['sled', '🛷', 'tap'], ['snowman', '⛄', 'tap'], ['scoop', '🫳', 'hold'], ['grenade', '💣', 'hold'],
  ['swap', '🔁', 'tap'], ['trap', '🧊', 'tap'], ['gunner', '🤖', 'tap'], ['drone', '🛸', 'tap'], ['strike', '❄5', 'tap'],
  ['menu', '☰', 'tap'], ['scores', '🏆', 'tap'], ['start', '▶', 'tap'], ['qr', '📱', 'tap'], ['lfire', '🎯', 'hold'], ['scope', '🔭', 'tap'], ['callouts', '💬', 'tap'], ['chat', '⌨', 'tap'], ['talk', '🎙', 'hold'],
];
const LABELS = { fire: 'THROW', alt: 'AIM', jump: 'JUMP', crouch: 'CROUCH', use: 'USE', sled: 'SLED', snowman: 'SNOWMAN', scoop: 'SCOOP', grenade: 'GRENADE', swap: 'SWAP', gunner: 'BOT GUNNER', drone: 'DRONE', strike: 'STRIKE', talk: 'TALK', start: 'START ROUND', qr: 'QR TO JOIN', lfire: 'SHOOT', scope: 'ZOOM', trap: 'ICE TRAP' };

export class TouchControls {
  constructor(game, { onMenu, onStart, onQr } = {}) {
    this.g = game; this.onMenu = onMenu; this.onStart = onStart; this.onQr = onQr;
    this.root = document.createElement('div'); this.root.id = 'touch';
    this.root.innerHTML = `<div id="t-look"></div><div id="t-stick"><i></i></div>` +
      BTNS.map(([id, ic]) => `<button class="tb" id="tb-${id}" data-b="${id}"><span>${ic}</span>${LABELS[id] ? `<small>${LABELS[id]}</small>` : ''}</button>`).join('');
    $('hud').appendChild(this.root);
    this.stickEl = $('t-stick'); this.knob = this.stickEl.firstElementChild;
    this.move = null; this.look = new Map(); this.held = new Map();
    const opts = { passive: false };
    this._down = (e) => this.down(e); this._mv = (e) => this.moveEv(e); this._up = (e) => this.up(e);
    this.root.addEventListener('pointerdown', this._down, opts);
    window.addEventListener('pointermove', this._mv, opts);
    window.addEventListener('pointerup', this._up, opts); window.addEventListener('pointercancel', this._up, opts);
    // Quick-chat lines become tappable.
    this._qc = (e) => { const li = e.target.closest('#qc li'); if (!li || !this.on) return; const i = [...li.parentNode.children].indexOf(li); this.g.sendCallout(i); this.g.qcOpen = false; $('qc').classList.add('hidden'); };
    $('qc').addEventListener('pointerdown', this._qc);
    // Switching apps or a notification on an iPad/iPhone can swallow the finger-up: let go of everything.
    this._hide = () => { if (document.hidden) this.releaseAll(); };
    document.addEventListener('visibilitychange', this._hide); window.addEventListener('blur', this._blur = () => this.releaseAll());
    game.touchText = touchText;
    game.onHud = () => this.refresh();
    this.on = false;
  }
  setOn(on) {
    this.on = !!on; this.g.setTouch(this.on);
    document.body.classList.toggle('touch', this.on);
    if (!this.on) this.releaseAll();
    this.refresh();
  }
  destroy() {
    window.removeEventListener('pointermove', this._mv); window.removeEventListener('pointerup', this._up); window.removeEventListener('pointercancel', this._up);
    $('qc')?.removeEventListener('pointerdown', this._qc);
    document.removeEventListener('visibilitychange', this._hide); window.removeEventListener('blur', this._blur);
    this.root.remove(); document.body.classList.remove('touch');
  }

  // ---------- pointer handling ----------
  down(e) {
    if (!this.on) return;
    e.preventDefault();
    const b = e.target.closest('.tb');
    if (b) { this.press(b.dataset.b, e); return; }
    const W = innerWidth;
    if (e.clientX < W * 0.42 && !this.move) {
      // Floating stick: it centres where the thumb lands.
      this.move = { id: e.pointerId, cx: e.clientX, cy: e.clientY };
      this.stickEl.style.left = e.clientX + 'px'; this.stickEl.style.top = e.clientY + 'px'; this.stickEl.classList.add('on');
      this.knob.style.transform = 'translate(-50%,-50%)';
      if (this.g.lifting >= 0) this.g.stopLift();
    } else this.look.set(e.pointerId, { x: e.clientX, y: e.clientY });
  }
  moveEv(e) {
    if (!this.on) return;
    if (this.move && e.pointerId === this.move.id) {
      e.preventDefault();
      const R = 60; let dx = e.clientX - this.move.cx, dy = e.clientY - this.move.cy; const d = Math.hypot(dx, dy);
      if (d > R) { dx *= R / d; dy *= R / d; }
      this.knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      const dead = 0.12, x = dx / R, y = -dy / R, m = Math.hypot(x, y);
      const k = m < dead ? 0 : (m - dead) / (1 - dead) / m;
      this.g.stick.x = x * k; this.g.stick.y = y * k;
      // Push all the way forward to sprint.
      this.g.keys.ShiftLeft = d >= R * 0.98 && y > 0.7;
      return;
    }
    const L = this.look.get(e.pointerId);
    if (L) { e.preventDefault(); this.g.lookBy(e.clientX - L.x, e.clientY - L.y); L.x = e.clientX; L.y = e.clientY; }
  }
  up(e) {
    if (this.move && e.pointerId === this.move.id) { this.move = null; this.g.stick.x = this.g.stick.y = 0; this.g.keys.ShiftLeft = false; this.stickHome(); }
    this.look.delete(e.pointerId);
    const h = this.held.get(e.pointerId); if (h) { this.held.delete(e.pointerId); this.release(h); }
  }
  releaseAll() { for (const h of this.held.values()) this.release(h); this.held.clear(); this.look.clear(); this.move = null; this.g.stick.x = this.g.stick.y = 0; this.g.keys.ShiftLeft = false; this.stickHome(); }
  // Let go of the stick: knob back to the middle, stick back to its resting spot.
  stickHome() { if (!this.stickEl) return; this.stickEl.classList.remove('on'); this.knob.style.transform = 'translate(-50%,-50%)'; this.stickEl.style.left = this.stickEl.style.top = ''; }

  // ---------- buttons ----------
  press(id, e) {
    const g = this.g; g.voice?.resume?.();
    const el = $('tb-' + id); el?.classList.add('down');
    const kind = BTNS.find((b) => b[0] === id)[2];
    if (kind === 'hold') this.held.set(e.pointerId, id);
    else setTimeout(() => el?.classList.remove('down'), 120);
    // The fire and aim buttons also steer, so you can aim while you hold them.
    if (id === 'fire' || id === 'lfire' || id === 'alt') this.look.set(e.pointerId, { x: e.clientX, y: e.clientY });
    switch (id) {
      case 'fire': g.pressFire(); break;
      // 🔭 is a tap on/off (no holding), on both sides, with or without the Frost Scope.
      // The right one turns into 🧤 JACKET when an enemy is within reach, and ROCKETS for the pilot.
      case 'alt': if (g.inHeli) g.pressAlt(); else if (this.altIsJacket()) g.meleeAttack(); else this.toggleZoom(); break;
      case 'scope': this.toggleZoom(); break;
      case 'lfire': g.pressFire(); break;
      case 'jump': g.keys.Space = true; if (g.lifting >= 0) g.liftRep(); break;
      case 'crouch': g.keys.KeyC = true; break;
      case 'scoop': g.keys.KeyR = true; break;
      case 'grenade': g.pressGrenade(); break;
      case 'talk': g.pushToTalk(true); break;
      case 'use': g.useKey(); break;
      case 'sled': if (g.inTank) g.tankCam(); else g.toggleSled(); break;
      case 'snowman': g.buildSnowman(); break;
      case 'swap': g.swapWeapon(); break;
      case 'trap': g.placeTrap(); break;
      case 'gunner': g.callGunner(); break;
      case 'drone': g.callIn('drone'); break;
      case 'strike': g.callIn('strike'); break;
      case 'callouts': g.qcOpen = !g.qcOpen; $('qc').classList.toggle('hidden', !g.qcOpen); break;
      case 'chat': if (g.myId) g.openChat(false); break;
      case 'scores': { const sb = $('scoreboard'), show = !sb.classList.contains('show'); if (show) g.renderScoreboard(); sb.classList.toggle('show', show || g.phase === 'end'); break; }
      case 'menu': this.releaseAll(); g.unlock(); this.onMenu?.(); break;
      // Host-only (e.g. hosting on an iPad): start the round and show the join QR without opening the menu.
      case 'start': this.onStart?.(); break;
      case 'qr': this.releaseAll(); this.onQr?.(); break;
    }
  }
  release(id) {
    const g = this.g; $('tb-' + id)?.classList.remove('down');
    switch (id) {
      case 'fire': g.releaseFire(); break;
      case 'alt': g.rocketHeld = false; break;
      case 'lfire': g.releaseFire(); break;
      case 'jump': g.keys.Space = false; break;
      case 'crouch': g.keys.KeyC = false; break;
      case 'scoop': g.keys.KeyR = false; break;
      case 'grenade': g.releaseGrenade(); break;
      case 'talk': g.pushToTalk(false); break;
    }
  }

  toggleZoom() { const g = this.g; g.zoomHeld = !g.zoomHeld; this.refresh(); }
  altIsJacket() { const g = this.g; return !g.zoomHeld && !!g.meleeTarget?.(); }

  // Show only the buttons that do something right now, with labels that fit the moment.
  refresh() {
    if (!this.on || !this.root) return;
    const g = this.g, foot = g.alive && !g.inTank && !g.inHeli && g.mount < 0, lifting = g.lifting >= 0, pilot = g.inHeli && !g.heliGun;
    if (g.zoomHeld && !foot && !g.inTank) g.zoomHeld = false; // frozen or in a vehicle: back to normal view
    const vis = {
      fire: true, jump: g.mount < 0 && !g.inTank && !g.heliGun, crouch: !g.inTank && g.mount < 0 && !g.heliGun,
      alt: (foot && !lifting) || pilot || g.inTank, use: !!$('use-hint') && !$('use-hint').classList.contains('hidden') || !foot || lifting,
      sled: (foot && !lifting) || g.inTank, snowman: foot && !lifting, scoop: foot && !lifting && g.ammo < g.ammoMax(), grenade: foot && !lifting && g.bombs > 0,
      swap: foot && (g.blast > 0 || g.rockets > 0), trap: foot && !lifting && g.traps > 0, gunner: pilot && !g.heliGunner, drone: !!g.rewards?.drone, strike: !!g.rewards?.strike,
      menu: true, scores: true, callouts: true, chat: true, talk: !!g.voice?.mic,
      start: g.isHost && g.phase !== 'play', qr: g.isHost && g.phase !== 'play',
      // Left-hand copies of fire and zoom, so either thumb can shoot.
      lfire: true, scope: (foot && !lifting) || g.inTank,
    };
    for (const [id] of BTNS) $('tb-' + id)?.classList.toggle('gone', !vis[id]);
    const set = (id, ic, lb) => { const b = $('tb-' + id); if (!b) return; const s = b.querySelector('span'), m = b.querySelector('small'); if (s.textContent !== ic) s.textContent = ic; if (m && m.textContent !== lb) m.textContent = lb; };
    if (lifting) set('fire', '💪', 'REP');
    else if (g.inHeli && g.heliGun || g.mount >= 0) set('fire', '🔫', 'FIRE');
    else if (g.inTank) set('fire', '💥', 'FIRE');
    else if (pilot) set('fire', g.heliGunner ? '🚀' : '🔫', g.heliGunner ? 'ROCKETS' : 'NOSE GUN');
    else if (g.zoomHeld && g.snipe > 0) set('fire', '🎯', 'SHOOT');
    else if (g.blast > 0 && g.weapon === 'blaster') set('fire', '🌬', 'SPRAY');
    else if (g.rockets > 0 && g.weapon === 'rocket') set('fire', '🚀', 'ROCKET');
    else set('fire', '❄', 'THROW');
    const jacket = foot && !lifting && this.altIsJacket();
    set('alt', pilot ? '🚀' : jacket ? '🧤' : '🔭', pilot ? 'ROCKETS' : jacket ? 'JACKET' : g.zoomHeld ? 'ZOOM OUT' : 'ZOOM');
    set('scope', '🔭', g.zoomHeld ? 'ZOOM OUT' : 'ZOOM');
    set('lfire', $('tb-fire').querySelector('span').textContent, $('tb-fire').querySelector('small').textContent);
    $('tb-scope')?.classList.toggle('on', !!g.zoomHeld); $('tb-alt')?.classList.toggle('on', !pilot && !!g.zoomHeld);
    set('sled', g.inTank ? '👁' : '🛷', g.inTank ? (g.tankView === 'in' ? 'OUTSIDE' : 'INSIDE') : g.sled ? 'GET OFF' : 'SLED'); $('tb-sled')?.classList.toggle('on', !!g.sled);
    set('jump', '⤒', g.inHeli ? 'UP' : 'JUMP');
    set('crouch', '⤓', g.inHeli ? 'DOWN' : 'CROUCH');
    set('start', '▶', g.phase === 'end' ? 'PLAY AGAIN' : 'START ROUND');
    set('use', '✋', foot && !lifting ? 'USE' : 'GET OUT');
    $('tb-use')?.classList.toggle('ready', foot && !lifting && !$('use-hint').classList.contains('hidden'));
    $('tb-snowman')?.classList.toggle('off', g.ammo < C.SNOWMAN_COST);
    const sm = $('tb-snowman')?.querySelector('small'); if (sm) { const t = `BUILD ${g.mySnowmen?.() ?? 0}/${C.SNOWMAN_MAX}`; if (sm.textContent !== t) sm.textContent = t; }
    $('tb-alt')?.classList.toggle('ready', jacket);
  }
}
