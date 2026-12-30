// Screens and glue: sign-in -> face -> host/join -> game.
import { BOXES, collide } from './world.js';
import { DIFF } from './cards.js';
import { SKIES } from './sky.js';
import { musicVol, setMusicVolume } from './music.js';
import { CONFIG } from './config.js';
import { googleAvailable, mountGoogleButton, nameUser } from './auth.js';
import { FaceEditor, savedFace, saveFace, forgetFace, defaultFace, loadImage, safeFaceData } from './face.js';
import { HostNet, ClientNet } from './net.js';
import { HostGame } from './host.js';
import { Voice } from './voice.js';
import { Game } from './game.js';
import { TouchControls, looksLikeTablet } from './touch.js';
import { initAudio, setVolume, volume } from './sfx.js';
import { C, esc, TEAMS } from './shared.js';
import { savedLook, savedKid, saveKid, beatYeti, newlyUnlocked } from './look.js';
import { openDress, closeDress } from './dress.js';
import qrcode from '../vendor/qrcode.js';

// Older iPads (iOS 15 and earlier) lack canvas roundRect, which the name tags use.
if (window.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    r = Math.min(typeof r === 'number' ? r : (r?.[0] ?? 0), w / 2, h / 2);
    this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath();
  };
}
// iOS Safari ignores user-scalable=no, so kids mashing buttons zoomed the page. Block every kind of zoom:
// pinch (gesture events), double-tap (touch-action in CSS + this guard), and two-finger page zoom.
const noZoom = (e) => e.preventDefault();
for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, noZoom, { passive: false });
document.addEventListener('dblclick', noZoom, { passive: false });
document.addEventListener('touchmove', (e) => { if (e.scale !== undefined && e.scale !== 1) e.preventDefault(); }, { passive: false });
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = Date.now();
  // A quick second tap on plain page (not a button or text box) is a zoom request on iOS: cancel it.
  if (now - lastTouchEnd < 350 && !e.target.closest('button, a, input, select, textarea, label, .tb')) e.preventDefault();
  lastTouchEnd = now;
}, { passive: false });
const undoZoom = () => { const vv = window.visualViewport; if (vv && vv.scale > 1.01) window.scrollTo(0, 0); };
window.visualViewport?.addEventListener('resize', undoZoom);

const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const show = (id) => { for (const s of ['screen-signin', 'screen-face', 'screen-play']) $(s).classList.toggle('hidden', s !== id); };

// Opened from a QR code / invite link (?code=ABCD): skip straight to joining that room.
const invite = (Q.get('code') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
// Permanent family/class room (?room=ABCDEF, 5–8 letters, from a printed QR): first one in hosts, everyone else joins.
// Room names are 5–8 letters/digits (e.g. a 6-digit cousin code), so they never clash with the 4-letter one-off codes.
const cleanRoom = (v) => (v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
const isRoomName = (c) => c.length >= 5 && c.length <= 8;
const showCode = (c) => (/^\d{6}$/.test(c) ? c.slice(0, 3) + ' ' + c.slice(3) : c);
const fixedRoom = isRoomName(cleanRoom(Q.get('room'))) ? cleanRoom(Q.get('room')) : '';
// Cousins' card (?join=1): opens straight to "type the code your cousins give you".
const cousinJoin = !fixedRoom && Q.has('join');
if (fixedRoom) { $('join-banner').innerHTML = `🏠 Room <b>${showCode(fixedRoom)}</b>: everyone who scans this QR code plays in the same game. Type your name to jump in.` + (/^\d+$/.test(fixedRoom) ? ` Cousins somewhere else can join by typing <b>${showCode(fixedRoom)}</b>.` : ''); $('join-banner').classList.remove('hidden'); }
else if (cousinJoin) { $('join-banner').innerHTML = '👋 Playing with your cousins? Type your name, then the <b>6-digit code</b> they give you.'; $('join-banner').classList.remove('hidden'); }
else if (invite.length === 4) { $('join-banner').innerHTML = `🎟 You're joining room <b>${invite}</b>. Type your name to jump in.`; $('join-banner').classList.remove('hidden'); }
const isPhone = () => /iPhone|iPod/.test(navigator.userAgent) || (/Android/.test(navigator.userAgent) && /Mobile/.test(navigator.userAgent));
document.body.classList.toggle('phone', isPhone());

let user = null, face = null, net = null, host = null, game = null, editor = null, stream = null, code = null;

// ---------- sign-in ----------
function signedIn(u) {
  user = u;
  localStorage.setItem('snowops.name', u.name);
  $('hello-name').textContent = u.name;
  $('hello-ver').innerHTML = u.verified ? `<span class="ver" title="Signed in with school Google">✓ @${esc(u.domain)}</span>` : '';
  face = savedFace(u.email);
  $('btn-forget').classList.toggle('hidden', !face);
  show('screen-face');
  editor = editor || new FaceEditor($('face-canvas'));
  if (face) loadImage(face).then((i) => editor.setImage(i)); else editor.draw();
}

if (googleAvailable()) {
  $('google-area').classList.remove('hidden');
  mountGoogleButton($('gbtn'), signedIn, (m) => { $('signin-msg').textContent = m; });
}
if (CONFIG.REQUIRE_SCHOOL_SIGNIN && googleAvailable()) $('name-area').classList.add('hidden');
$('name').value = localStorage.getItem('snowops.name') || '';
$('btn-name').onclick = () => {
  const n = $('name').value.trim();
  if (!n) { $('signin-msg').textContent = 'Type your name first.'; $('name').focus(); return; }
  signedIn(nameUser(n));
};
$('name').onkeydown = (e) => { if (e.key === 'Enter') $('btn-name').click(); };
$('link-how').onclick = (e) => { e.preventDefault(); $('howto').classList.remove('hidden'); };
$('btn-howto-close').onclick = () => $('howto').classList.add('hidden');

// ---------- face ----------
function stopCam() { if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; } $('cam').classList.add('hidden'); $('btn-snap').classList.add('hidden'); $('btn-cam').classList.remove('hidden'); }
$('btn-cam').onclick = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false });
    const v = $('cam'); v.srcObject = stream; await v.play();
    v.classList.remove('hidden'); $('btn-snap').classList.remove('hidden'); $('btn-cam').classList.add('hidden');
    $('face-msg').textContent = '';
  } catch { $('face-msg').textContent = 'Could not open the webcam. You can upload a photo instead.'; }
};
$('btn-snap').onclick = () => {
  const v = $('cam'), c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight;
  const g = c.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(v, 0, 0); // mirror like the preview
  stopCam(); loadImage(c.toDataURL('image/jpeg', 0.9)).then((i) => editor.setImage(i));
};
$('file').onchange = (e) => {
  const f = e.target.files[0]; if (!f) return;
  const url = URL.createObjectURL(f);
  loadImage(url).then((i) => { editor.setImage(i); $('zoom').value = 1; }).catch(() => { $('face-msg').textContent = 'That file is not a photo I can read.'; });
};
$('zoom').oninput = (e) => editor.setZoom(+e.target.value);
$('btn-forget').onclick = () => { forgetFace(user.email); face = null; editor.setImage(null); editor.draw(); $('btn-forget').classList.add('hidden'); $('face-msg').textContent = 'Saved face deleted from this computer.'; };
$('btn-skip').onclick = () => { stopCam(); face = null; toPlay(); };
$('btn-face-done').onclick = () => {
  stopCam();
  const out = editor.export();
  if (!out) { $('face-msg').textContent = 'Add a photo first, or click Skip.'; return; }
  face = out;
  if ($('remember').checked) saveFace(user.email, face); else forgetFace(user.email);
  toPlay();
};
// ---------- laptop or iPad ----------
let touchUi = null;
function device() { return localStorage.getItem('snowops.device') || (looksLikeTablet() ? 'ipad' : 'laptop'); }
function setDevice(d) {
  localStorage.setItem('snowops.device', d);
  for (const el of document.querySelectorAll('input[name="device"], input[name="device-live"]')) el.checked = el.value === d;
  document.body.classList.toggle('touch-pick', d === 'ipad');
  $('btn-resume').textContent = d === 'ipad' ? 'Tap to play' : 'Click to play';
  $('sens-label').firstChild.textContent = d === 'ipad' ? 'Look speed ' : 'Mouse sensitivity ';
  if (game && touchUi) { if (d !== 'ipad') game.unlock(); touchUi.setOn(d === 'ipad'); }
}
for (const el of document.querySelectorAll('input[name="device"], input[name="device-live"]')) el.onchange = (e) => setDevice(e.target.value);
if (Q.get('device')) localStorage.setItem('snowops.device', Q.get('device') === 'ipad' ? 'ipad' : 'laptop');
setDevice(device());

// ---------- dress-up + Little Kid helper ----------
function setKid(on) {
  saveKid(on); for (const id of ['kid', 'kid-live']) $(id).checked = on;
  game?.send({ t: 'opt', kid: on });
}
for (const id of ['kid', 'kid-live']) { $(id).checked = savedKid(); $(id).onchange = (e) => setKid(e.target.checked); }
const dress = () => { initAudio(); openDress({ face: face || defaultFace(user.name.length), teamNote: !!game && ['ctf', 'teams', 'koth'].includes(game.mode), onDone: (look) => game?.send({ t: 'opt', look }) }); };
$('btn-dress').onclick = dress; $('btn-dress-live').onclick = dress;

function toPlay() {
  show('screen-play');
  $('quality').value = localStorage.getItem('snowops.quality') || (/CrOS/.test(navigator.userAgent) || isPhone() ? 'low' : 'high');
  applyInvite();
}
function applyInvite() {
  if (fixedRoom) {
    $('screen-play').classList.add('invited');
    $('btn-join').textContent = 'Play in room ' + showCode(fixedRoom);
  } else if (cousinJoin) {
    $('screen-play').classList.add('invited', 'cousins');
    $('code').placeholder = '123 456'; $('code').setAttribute('inputmode', 'numeric');
    $('btn-join').textContent = 'Join my cousins';
    $('btn-join').nextElementSibling.textContent = 'Type the 6 numbers your cousins tell you (on the phone, in a message, or read off their screen).';
    setTimeout(() => $('code').focus(), 300);
  } else if (invite.length === 4) {
    $('code').value = invite;
    $('screen-play').classList.add('invited');
    $('btn-join').textContent = 'Join room ' + invite;
  }
}
$('btn-back-face').onclick = () => show('screen-face');
$('code').oninput = (e) => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 9); };
$('code').onkeydown = (e) => { if (e.key === 'Enter') $('btn-join').click(); };

// ---------- host / join ----------
function myHello() {
  return { t: 'hello', name: user.name, dom: user.verified ? user.domain : '', verified: user.verified, face: face || defaultFace(user.name.length), look: savedLook(), kid: savedKid() };
}
function busy(b) { for (const id of ['btn-host', 'btn-join']) $(id).disabled = b; }

function startGame(isHost, send) {
  const quality = $('quality').value; localStorage.setItem('snowops.quality', quality);
  $('menus').classList.add('hidden'); $('hud').classList.remove('hidden');
  let queue = Promise.resolve();
  game = new Game({ container: $('world'), send, me: { name: user.name, verified: user.verified, face: face || defaultFace(user.name.length) }, isHost, quality, onEvent });
  touchUi = new TouchControls(game, { onMenu: () => renderMenu(), onStart: () => host?.handle('HOST', { t: 'start' }), onQr: () => showQr(true) });
  keepAwake(); touchUi.setOn(device() === 'ipad');
  window.__snow = { get game() { return game; }, get host() { return host; }, get net() { return net; }, get code() { return code; }, boxes: BOXES, collideTest: (q) => { const p = { ...q }; collide(p); return p; } };
  const g = game; // ignore stray messages that arrive after leaving this game
  return (msg) => { queue = queue.then(() => { if (game === g) return g.onMessage(msg); }).catch((e) => console.error(e)); };
}

async function hostGame(fixed = '') {
  net = new HostNet();
  try { code = await net.start(5, fixed); } catch (e) { net = null; throw e; }
  host = new HostGame(net, { mode: Q.get('mode') && fixed ? Q.get('mode') : $('mode').value, roundSec: +$('round').value, diff: localStorage.getItem('snowops.diff') || 'normal' });
  host.hostId = 'HOST';
  const deliver = startGame(true, (m) => host.handle('HOST', m));
  host.toLocal = deliver;
  if (CONFIG.REQUIRE_SCHOOL_SIGNIN) host.requireVerified = true;
  host.handle('HOST', myHello());
  for (let i = 0; i < (+Q.get('bots') || 0); i++) host.addBot();
  afterJoin(true);
}
async function joinGame(c, waitMs) {
  net = new ClientNet();
  try { await net.connect(c, waitMs); } catch (e) { net = null; throw e; }
  code = c;
  const deliver = startGame(false, (m) => net.send(m));
  net.onMessage = deliver;
  net.onClose = (m) => leave(m);
  net.send(myHello());
  afterJoin(false);
}
// Permanent room: join it if someone is already in, otherwise open it (and retry if two people tap at the same moment).
async function playRoom(r) {
  for (let i = 0; i < 6; i++) {
    $('play-msg').textContent = 'Looking for room ' + showCode(r) + '…';
    try { await joinGame(r, 9000); return; } catch (e) {
      if (e.type === 'timeout') continue; // someone was opening the room right then: look again
      if (e.type !== 'peer-unavailable') throw e;
    }
    $('play-msg').textContent = 'Nobody is in room ' + showCode(r) + ' yet. Opening it…';
    try { await hostGame(r); return; } catch (e) { if (e.type !== 'unavailable-id') throw e; }
    await new Promise((ok) => setTimeout(ok, 500 + Math.random() * 1000));
  }
  throw new Error('Could not open room ' + r + '. Wait a few seconds and tap again.');
}

$('btn-host').onclick = async () => {
  initAudio(); busy(true); $('play-msg').textContent = 'Opening a room…';
  try { await hostGame(); } catch (e) { $('play-msg').textContent = e.message; busy(false); }
};

$('btn-join').onclick = async () => {
  if (fixedRoom) {
    initAudio(); busy(true);
    try { await playRoom(fixedRoom); } catch (e) { $('play-msg').textContent = e.message; busy(false); }
    return;
  }
  const c = cleanRoom($('code').value);
  if (isRoomName(c)) { // a permanent room (e.g. the cousins' 6-digit code): join it, or open it if nobody's in yet
    initAudio(); busy(true);
    try { await playRoom(c); } catch (e) { $('play-msg').textContent = e.message; busy(false); }
    return;
  }
  if (c.length !== 4 || /\d/.test(c)) { $('play-msg').textContent = cousinJoin ? 'The code is 6 numbers. Ask your cousins for it.' : 'Room codes are 4 letters (or a 6-digit room code).'; return; }
  initAudio(); busy(true); $('play-msg').textContent = 'Joining ' + c + '…';
  try { await joinGame(c); } catch (e) { $('play-msg').textContent = e.message; busy(false); }
};

// QR code for the room's join link (scan with an iPad/iPhone camera; no link sharing needed).
const joinUrl = () => location.origin + location.pathname + (isRoomName(code) ? '?room=' : '?code=') + code;
function qrSvg(text) { const q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 4, margin: 4, scalable: true, alt: 'QR code to join room ' + code }); }
function showQr(on) {
  if (on && code) { $('qr-big-img').innerHTML = qrSvg(joinUrl()); $('qr-code-txt').textContent = showCode(code); $('qr-url').textContent = joinUrl().replace(/^https?:\/\//, ''); }
  $('qr-big').classList.toggle('hidden', !on);
}
$('qr-mini').onclick = () => showQr(true);
$('btn-qr-close').onclick = () => showQr(false);
$('qr-big').onclick = (e) => { if (e.target === $('qr-big')) showQr(false); };

function afterJoin(isHost) {
  $('room-code').textContent = showCode(code);
  $('qr-mini-img').innerHTML = qrSvg(joinUrl());
  try {
    game.voice = new Voice(net.peer);
    game.peerIdOf = (id) => (id === 'HOST' ? CONFIG.PEER_PREFIX + code : id);
    $('voice-on').checked = game.voice.listen;
  } catch (e) { console.warn('voice off', e); }
  $('host-controls').classList.toggle('hidden', !isHost);
  $('mode-live').value = isHost ? host.mode : 'ctf';
  drawLive.key = ''; $('sens').value = game.sens; $('vol').value = volume;
  renderMenu();
}

// Keep the screen on during a game (an iPad host that dims and locks would stop the game for everyone).
let wake = null;
async function keepAwake() {
  if (!game || document.hidden || wake || !navigator.wakeLock) return;
  try { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } catch {}
}
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = performance.now(); return; }
  keepAwake();
  // The host's browser runs the game: tell them what happened while they were away.
  if (game && host && performance.now() - hiddenAt > 2000) game.toast(game.touch ? 'Welcome back! While this iPad was on another app, the game was paused for everyone.' : 'Welcome back! While this tab was hidden, the game was paused for everyone.');
});

// Closing the tab/app: hang up cleanly so the others hear at once and the room name is free to reopen.
for (const ev of ['pagehide', 'beforeunload']) window.addEventListener(ev, () => { try { net?.close(); } catch {} });

function leave(reason) {
  try { wake?.release(); } catch {} wake = null;
  try { touchUi?.destroy(); } catch {} touchUi = null;
  try { game?.destroy(); } catch {}
  try { host?.destroy(); } catch {}
  try { net?.close(); } catch {}
  if (document.pointerLockElement) document.exitPointerLock();
  game = host = net = null; showQr(false); closeDress();
  $('hud').classList.add('hidden'); $('menus').classList.remove('hidden'); busy(false);
  show('screen-play'); $('play-msg').textContent = (typeof reason === 'string' ? reason : '') + (fixedRoom && typeof reason === 'string' ? ' Tap “Play in room ' + fixedRoom + '” to start a new game.' : '');
}

// ---------- in-game menu ----------
$('btn-resume').onclick = () => {
  initAudio(); game?.lock(); keepAwake();
  // On an iPad, go full screen if Safari allows it (hides the address bar).
  if (game?.touch && !document.fullscreenElement) { const r = document.documentElement; (r.requestFullscreen || r.webkitRequestFullscreen)?.call(r)?.catch?.(() => {}); }
};
$('btn-start').onclick = () => host?.handle('HOST', { t: 'start' });
$('btn-bot-add').onclick = () => host?.handle('HOST', { t: 'bot+' });
$('btn-bot-rem').onclick = () => host?.handle('HOST', { t: 'bot-' });
// Big picture buttons for the game, difficulty and sky. The hidden drop-downs keep the chosen value.
const MODE_ART = {
  yeti: ['☃️', 'Snow Monsters', 'Everyone together against the Yeti'], ctf: ['🚩', 'Capture the Flag', 'Grab their flag, bring it home'], teams: ['❄️', 'Team Freeze', 'Two teams, most freezes wins'],
  koth: ['☕', 'King of the Hill', 'Hold the hot cocoa hill'], ffa: ['🎯', 'Free-for-all', 'Everyone for themselves'],
};
function tiles(box, value, pick) {
  $(box).innerHTML = Object.entries(MODE_ART).map(([k, [ic, n, d]]) => `<button type="button" data-v="${k}" class="tile t-${k}${k === value ? ' sel' : ''}" aria-pressed="${k === value}"><i>${ic}</i><b>${n}</b><small>${d}</small></button>`).join('');
  $(box).onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) pick(b.dataset.v); };
}
function segs(box, list, value, pick) {
  $(box).innerHTML = list.map(([k, ic, n]) => `<button type="button" data-v="${k}" class="${k === value ? 'sel' : ''}" aria-pressed="${k === value}"><i>${ic}</i><span>${n}</span></button>`).join('');
  $(box).onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) pick(b.dataset.v); };
}
const DIFFS = Object.entries(DIFF).map(([k, d]) => [k, d.ic, d.name]), SKYS = [['auto', '🎲', 'Surprise me'], ...Object.entries(SKIES).map(([k, d]) => [k, d.ic, d.name])];
function drawPickers() {
  const dv = localStorage.getItem('snowops.diff') || 'normal';
  tiles('mode-tiles', $('mode').value, (v) => { $('mode').value = v; localStorage.setItem('snowops.mode', v); drawPickers(); });
  segs('diff-pick', DIFFS, dv, (v) => { localStorage.setItem('snowops.diff', v); drawPickers(); });
}
function drawLive() {
  if (!host) return;
  const key = [host.mode, host.diff, host.sky].join(); if (key === drawLive.key) return; drawLive.key = key; $('mode-live').value = host.mode;
  tiles('mode-live-tiles', host.mode, (v) => { $('mode-live').value = v; host.handle('HOST', { t: 'mode', mode: v }); drawLive(); });
  segs('diff-live', DIFFS, host.diff, (v) => { localStorage.setItem('snowops.diff', v); host.handle('HOST', { t: 'env', diff: v }); drawLive(); });
  segs('sky-live', SKYS, host.sky, (v) => { host.handle('HOST', { t: 'env', sky: v }); drawLive(); });
}
{ const m = localStorage.getItem('snowops.mode'); if (MODE_ART[m]) $('mode').value = m; $('music').value = musicVol; $('music').oninput = (e) => setMusicVolume(+e.target.value); }
drawPickers();
$('cards').addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-k]'); if (b) { e.preventDefault(); e.stopPropagation(); game?.pickCard(b.dataset.k); } });
$('mode-live').onchange = (e) => host?.handle('HOST', { t: 'mode', mode: e.target.value });
$('btn-leave').onclick = () => { if (confirm(host ? 'Leave? You are the host: the game ends for everyone.' : 'Leave the game?')) leave(''); };
$('btn-copy').onclick = () => {
  const url = location.origin + location.pathname + '?code=' + code;
  navigator.clipboard?.writeText(url).then(() => { $('btn-copy').textContent = 'copied!'; setTimeout(() => ($('btn-copy').textContent = 'copy link'), 1500); });
};
$('sens').oninput = (e) => { if (game) game.sens = +e.target.value; localStorage.setItem('snowops.sens', e.target.value); };
$('vol').oninput = (e) => setVolume(+e.target.value);
$('plist').onclick = (e) => {
  const k = e.target.dataset.kid; if (k && host) { host.handle('HOST', { t: 'kidset', id: k, on: e.target.dataset.on !== '1' }); renderMenu(); }
  const id = e.target.dataset.kick; if (id && host) host.handle('HOST', { t: 'kick', id });
  const m = e.target.dataset.mute; if (m && game) { game.toggleMute(m); renderMenu(); }
};
for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => game?.voice?.resume(), true);
$('voice-on').onchange = (e) => game?.voice?.setListen(e.target.checked);
$('aim-help').checked = localStorage.getItem('snowops.aimhelp') !== '0';
$('aim-help').onchange = (e) => { localStorage.setItem('snowops.aimhelp', e.target.checked ? '1' : '0'); if (game) game.aimHelp = e.target.checked; };
$('btn-mic').onclick = async () => {
  if (!game?.voice) { $('mic-state').textContent = 'Voice is not available in this browser.'; return; }
  game.voice.resume();
  const ok = await game.voice.enableMic(); game._vSync = 0;
  $('mic-state').textContent = ok ? (game.touch ? 'Mic on. Hold 🎙 TALK to talk.' : 'Mic on. Hold V to talk.') : 'Microphone blocked. Click the mic icon in the address bar to allow it.';
};
$('chat-input').addEventListener('keydown', (e) => {
  e.stopPropagation();
  if (e.key === 'Enter') { e.preventDefault(); game?.closeChat(true); }
  if (e.key === 'Escape') { e.preventDefault(); game?.closeChat(false); }
});
$('chat-input').addEventListener('blur', () => { if (game?.typing) game.closeChat(false); });

function renderMenu() {
  if (!game) return;
  const rows = game.rows();
  $('pcount').textContent = `(${rows.length})`;
  $('plist').innerHTML = rows.map((r) => `<li><img src="${safeFaceData(r.face) || ''}" alt=""><span style="color:#${r.color.toString(16).padStart(6, '0')}">●</span> ${esc(r.name)}${r.verified ? ' <span class="ver">✓</span>' : ''}${r.isBot ? ' <small>(bot)</small>' : ''}${r.kid ? ' <span title="Little Kid helper is on">🧸</span>' : ''}${r.me ? ' <small>(you)</small>' : ''}${!r.me && !r.isBot ? `<button class="link x" data-mute="${esc(r.id)}">${game.mutedIds.has(r.id) ? 'unmute' : 'mute'}</button>` : ''}${host && !r.me && !r.isBot ? `<button class="link x" data-kid="${esc(r.id)}" data-on="${r.kid ? 1 : 0}" title="Little Kid helper for this player">🧸 ${r.kid ? 'off' : 'on'}</button>` : ''}${host && !r.me ? `<button class="link x" data-kick="${esc(r.id)}">remove</button>` : ''}</li>`).join('');
  const ph = game.phase;
  const tapW = game.touch ? 'Tap' : 'Click';
  $('lobby-state').textContent = (ph === 'lobby' ? (host ? `Warm-up: run around while people join. ${tapW} Start round when everyone is in.` : 'Warm-up: waiting for the host to start the round.')
    : ph === 'play' ? 'Round in progress.' : 'Round over.')
    + (game.coop && ph !== 'play' ? ` Everyone is on one team: beat ${C.WAVES - 1} waves of snow monsters, then the Yeti. Pick a power after each wave. Stand next to a frozen teammate to thaw them fast.` : '')
    + (host && game.touch ? ' You\'re hosting on this device: keep the game open and the screen on. Switching apps pauses the game for everyone.' : '');
  drawLive();
  $('btn-start').textContent = ph === 'play' ? 'Restart round' : ph === 'end' ? 'Play again' : 'Start round';
}

let frozenTimer = null;
function onEvent(kind, data) {
  if (kind === 'roster' && game?.selfInfo) { const on = !!game.selfInfo.kid; $('kid-live').checked = $('kid').checked = on; if (on !== savedKid()) saveKid(on); } // the host may have switched it for you
  if (kind === 'lock') { document.body.classList.toggle('locked', data); renderMenu(); }
  else if (kind === 'roster' || kind === 'welcome') renderMenu();
  else if (kind === 'frozen') {
    $('frozen').classList.remove('hidden');
    $('frozen-by').textContent = data.how === 'SNOW DOWN YOUR JACKET' ? `${data.by} put snow down your jacket!` : `by ${data.by}${data.how ? ' — ' + data.how : ''}`;
    clearInterval(frozenTimer);
    frozenTimer = setInterval(() => {
      if (!game) return;
      const k = Math.max(0, Math.min(1, (game.warmth || 0) / C.THAW_AT));
      $('thaw-bar').style.width = (k * 100).toFixed(0) + '%';
      $('frozen-t').textContent = k < 0.05 ? 'Brrr! Getting pelted keeps you frozen…' : 'Warming up…';
    }, 100);
  } else if (kind === 'thawed') { $('frozen').classList.add('hidden'); clearInterval(frozenTimer); }
  else if (kind === 'chilled') { const c = $('chill'); c.classList.add('on'); setTimeout(() => c.classList.remove('on'), 60); }
  else if (kind === 'phase') {
    renderMenu();
    if (data.phase === 'end') {
      const rows = game.rows();
      let title;
      if (game.coop) title = game.coopWin ? 'You beat the Yeti!' : game.reached >= C.WAVES ? 'The Yeti got away! Try again?' : `Time’s up! You reached wave ${Math.max(1, game.reached)} of ${C.WAVES}.`;
      else if (game.mode === 'ctf' || game.mode === 'teams' || game.mode === 'koth') {
        const tt = game.mode === 'teams' ? game.teamTotals(rows) : game.caps;
        const r = tt.red, b = tt.blue;
        title = r === b ? 'It’s a tie!' : `${r > b ? TEAMS.red.name : TEAMS.blue.name} wins! ${Math.max(r, b)}–${Math.min(r, b)}`;
      } else title = rows[0] ? `${esc(rows[0].name)} wins with ${rows[0].freezes} freezes!` : 'Round over';
      $('sb-title').innerHTML = `<div class="winner">❄ ${title} ❄</div>` + awardsHtml(rows) + xpHtml(rows);
      $('sb-actions').innerHTML = host ? '<button class="btn" id="btn-again">Play again</button>' : '<p class="small">Waiting for the host to start another round…</p>';
      const again = $('btn-again'); if (again) again.onclick = () => host.handle('HOST', { t: 'start' });
      game.renderScoreboard(); $('scoreboard').classList.add('show');
      game.unlock();
    } else if (data.phase === 'play') {
      game._xpSaved = false;
      $('scoreboard').classList.remove('show'); $('sb-title').textContent = 'Scoreboard'; $('sb-actions').innerHTML = '';
      $('frozen').classList.add('hidden');
    }
  } else if (kind === 'error') leave(data);
}
setInterval(() => { if (game && !document.body.classList.contains('locked')) renderMenu(); }, 1000);

// ---------- end-of-round awards + teacher ranks (saved on this device) ----------
const AWARDS = {
  mvp: ['🏆', 'MVP', (v) => `${v} freezes`], streak: ['🔥', 'Ice Cold', (v) => `${v} freezes in a row`], heads: ['🎯', 'Sharpshooter', (v) => `${v} headshots`],
  long: ['📏', 'Long Shot', (v) => `${v} m freeze`], rides: ['🚁', 'Snow Pilot', (v) => `${v} freezes from a vehicle`], hits: ['❄', 'Snow Machine', (v) => `${v} hits`],
  hill: ['☕', 'Hill Keeper', (v) => `${v}s on the hill`], caps: ['🚩', 'Flag Runner', (v) => `${v} captures`], frozen: ['🧊', 'Human Popsicle', (v) => `frozen ${v} times`],
};
const RANKS = [[0, 'Student Teacher'], [600, 'Substitute'], [1600, 'Teacher'], [3200, 'Lead Teacher'], [5600, 'Department Head'], [9000, 'Vice-Principal'], [14000, 'Principal'], [21000, 'Superintendent'], [30000, 'Minister of Snow']];
function rankOf(xp) { let i = 0; while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++; return i; }
function awardsHtml(rows) {
  const name = (id) => rows.find((r) => r.id === id)?.name || '?';
  const list = (game.awards || []).filter(([k]) => AWARDS[k]);
  if (!list.length) return '';
  return '<div class="awards">' + list.map(([k, id, v], i) => { const A = AWARDS[k]; return `<div class="award${id === game.myId ? ' me' : ''}" style="animation-delay:${i * 0.12}s"><i>${A[0]}</i><b>${A[1]}</b><span>${esc(name(id))}</span><small>${game.coop ? A[2](v).replace('m freeze', 'm hit').replace('freezes', 'melted') : A[2](v)}</small></div>`; }).join('') + '</div>';
}
function xpHtml(rows) {
  const me = rows.find((r) => r.me); if (!me) return '';
  let won = false;
  if (game.coop) won = game.coopWin;
  else if (game.mode === 'ffa') won = rows[0]?.me;
  else { const tt = game.mode === 'teams' ? game.teamTotals(rows) : game.caps || {}; const tm = me.team, other = tm === 'red' ? 'blue' : 'red'; won = tm && tt[tm] > tt[other]; }
  const st = (game.endStats || []).find((x) => x[0] === game.myId) || [];
  const gained = Math.max(0, Math.round((game.roundXp || 0) + me.caps * 300 + (st[4] || 0) * 3 + (won ? 400 : 100)));
  const before = Number(localStorage.getItem('snowops.xp') || 0), after = before + gained;
  if (!game._xpSaved) {
    const had = beatYeti(); if (game.coop && game.coopWin) localStorage.setItem('snowops.yetiwin', '1');
    game._new = newlyUnlocked(before, had, after, beatYeti());
    localStorage.setItem('snowops.xp', after); game._xpSaved = true;
  }
  const gifts = (game._new || []).length ? `<br><span class="up">🎁 New to wear: ${game._new.map((x) => x.ic + ' ' + x.name).join(', ')}</span>` : '';
  const r0 = rankOf(before), r1 = rankOf(after), next = RANKS[r1 + 1];
  const pct = next ? ((after - RANKS[r1][0]) / (next[0] - RANKS[r1][0])) * 100 : 100;
  return `<div class="xp">+${gained.toLocaleString()} XP${won ? ' · win bonus' : ''} · ${game.medals || 0} medals<br>${r1 > r0 ? `<span class="up">RANK UP! ${RANKS[r0][1]} → ${RANKS[r1][1]}</span>` : `<span class="rank-badge">${RANKS[r1][1]}</span>`} ${next ? `<small>${(next[0] - after).toLocaleString()} XP to ${next[1]}</small>` : ''}${gifts}<div class="bar"><i style="width:${pct.toFixed(0)}%"></i></div></div>`;
}

// ---------- automation hooks for testing (no effect unless ?auto= is in the URL) ----------
if (Q.get('auto')) {
  user = nameUser(Q.get('name') || 'Tester'); face = null;
  $('hello-name').textContent = user.name;
  show('screen-play'); applyInvite();
  if (Q.get('quality')) $('quality').value = Q.get('quality');
  if (Q.get('auto') === 'host') { $('mode').value = Q.get('mode') || 'ctf'; $('btn-host').click(); }
  if (Q.get('auto') === 'room') $('btn-join').click();
  if (Q.get('auto') === 'join') { $('code').value = Q.get('code') || ''; $('btn-join').click(); }
  if (Q.get('autoplay')) {
    // Wander and throw like a (bad) human, to load-test the network.
    setInterval(() => {
      if (!game || !game.myId || window.__noAuto) return;
      const k = game.keys; k.KeyW = Math.random() < 0.7; k.KeyA = Math.random() < 0.2; k.KeyD = Math.random() < 0.2; k.Space = Math.random() < 0.05;
      game.yaw += (Math.random() - 0.5) * 1.2;
      if (game.alive && game.ammo >= 1 && Math.random() < 0.5) game.throwBall(game.yaw, 0.15 + Math.random() * 0.2, Math.random());
    }, 700);
  }
}
