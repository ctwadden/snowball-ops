// Tiny synthesized sound effects (no audio files needed).
let ctx = null, master = null;
export let volume = Number(localStorage.getItem('snowops.vol') ?? 0.7);

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = volume; master.connect(ctx.destination);
  } catch { ctx = null; }
}
export function setVolume(v) { volume = v; localStorage.setItem('snowops.vol', v); if (master) master.gain.value = v; }

export function audioOut() { return ctx && master ? { ctx, master } : null; }

// Noise is made once per length and reused (making it fresh for every shot stuttered on iPads).
const noises = new Map();
function noise(dur) {
  if (noises.has(dur)) { const s = ctx.createBufferSource(); s.buffer = noises.get(dur); return s; }
  const b = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * dur)), ctx.sampleRate);
  const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  noises.set(dur, b); const s = ctx.createBufferSource(); s.buffer = b; return s;
}
function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }

export function play(kind, vol = 1) {
  if (!ctx || vol <= 0.01) return;
  const t = ctx.currentTime;
  const out = ctx.createGain(); out.gain.value = vol; out.connect(master);
  if (kind === 'throw') {
    const n = noise(0.25), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.2);
    env(g, t, 0.02, 0.5, 0.2); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 0.3);
  } else if (kind === 'splat') {
    const n = noise(0.3), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass'; f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(300, t + 0.25);
    env(g, t, 0.005, 0.8, 0.25); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 0.35);
  } else if (kind === 'hit') { // you hit someone
    for (const [fr, dl] of [[880, 0], [1320, 0.06]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = fr;
      env(g, t + dl, 0.005, 0.35, 0.12); o.connect(g).connect(out); o.start(t + dl); o.stop(t + dl + 0.2);
    }
  } else if (kind === 'frozen') { // you got hit
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(1200, t); o.frequency.exponentialRampToValueAtTime(180, t + 0.6);
    env(g, t, 0.01, 0.5, 0.6); o.connect(g).connect(out); o.start(t); o.stop(t + 0.7);
    play('splat', vol);
  } else if (kind === 'pickup') {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(500, t); o.frequency.linearRampToValueAtTime(760, t + 0.06);
    env(g, t, 0.005, 0.15, 0.08); o.connect(g).connect(out); o.start(t); o.stop(t + 0.12);
  } else if (kind === 'empty') {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = 140;
    env(g, t, 0.005, 0.12, 0.06); o.connect(g).connect(out); o.start(t); o.stop(t + 0.1);
  } else if (kind === 'horn') { // round start / end
    for (const fr of [392, 494, 587]) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = fr;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1400;
      env(g, t, 0.03, 0.12, 0.8); o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + 0.9);
    }
  } else if (kind === 'jacket') { // snow down the jacket: slide whistle + crunch + yelp
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(260, t + 0.45);
    env(g, t, 0.01, 0.35, 0.45); o.connect(g).connect(out); o.start(t); o.stop(t + 0.5);
    const y = ctx.createOscillator(), yg = ctx.createGain(); y.type = 'triangle';
    y.frequency.setValueAtTime(700, t + 0.45); y.frequency.linearRampToValueAtTime(1100, t + 0.6);
    env(yg, t + 0.45, 0.01, 0.25, 0.2); y.connect(yg).connect(out); y.start(t + 0.45); y.stop(t + 0.7);
    play('splat', vol);
  } else if (kind === 'snipe') { // icy crack + whistle
    const n = noise(0.15), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'highpass'; f.frequency.value = 2500; env(g, t, 0.002, 0.9, 0.12); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 0.2);
    const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(3200, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.35);
    env(og, t, 0.005, 0.2, 0.35); o.connect(og).connect(out); o.start(t); o.stop(t + 0.4);
  } else if (kind === 'mg') { // quick snowy pop
    const n = noise(0.06), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 0.8; env(g, t, 0.002, 0.5, 0.05); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 0.08);
  } else if (kind === 'cannon' || kind === 'boom') { // deep whump
    const big = kind === 'boom', n = noise(big ? 0.9 : 0.5), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass'; f.frequency.setValueAtTime(big ? 1400 : 900, t); f.frequency.exponentialRampToValueAtTime(120, t + (big ? 0.8 : 0.4));
    env(g, t, 0.005, big ? 1.4 : 0.9, big ? 0.8 : 0.4); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 1);
    const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(big ? 90 : 120, t); o.frequency.exponentialRampToValueAtTime(35, t + 0.5);
    env(og, t, 0.005, 0.9, 0.5); o.connect(og).connect(out); o.start(t); o.stop(t + 0.6);
  } else if (kind === 'blast') { // frosty hiss
    const n = noise(0.2), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'highpass'; f.frequency.value = 3000; env(g, t, 0.02, 0.25, 0.16); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 0.22);
  } else if (kind === 'rotor') {
    const n = noise(0.09), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'lowpass'; f.frequency.value = 260; env(g, t, 0.01, 0.6, 0.07); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 0.1);
  } else if (kind === 'beep') {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = 1500;
    env(g, t, 0.003, 0.12, 0.06); o.connect(g).connect(out); o.start(t); o.stop(t + 0.08);
  } else if (kind === 'slurp') {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(700, t + 0.35);
    env(g, t, 0.03, 0.35, 0.35); o.connect(g).connect(out); o.start(t); o.stop(t + 0.42);
  } else if (kind === 'medal') { // bright rising arpeggio
    [660, 880, 1320].forEach((fq, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = fq; const tt = t + i * 0.07; env(g, tt, 0.005, 0.12, 0.18); o.connect(g).connect(out); o.start(tt); o.stop(tt + 0.25); });
  } else if (kind === 'siren') { // incoming air strike
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(420, t); o.frequency.linearRampToValueAtTime(820, t + 0.6); o.frequency.linearRampToValueAtTime(420, t + 1.2); o.frequency.linearRampToValueAtTime(820, t + 1.8);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800;
    env(g, t, 0.05, 0.18, 1.9); o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + 2.0);
  } else if (kind === 'jet') { // jet roar
    const n = noise(2.2), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'bandpass'; f.Q.value = 0.7;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(1400, t + 1.0); f.frequency.exponentialRampToValueAtTime(250, t + 2.1);
    env(g, t, 0.6, 0.7, 1.5); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 2.2);
  } else if (kind === 'engine') { // tank engine chug
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = 34 + vol * 34; f.type = 'lowpass'; f.frequency.value = 210;
    env(g, t, 0.03, 0.4, 0.15); o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + 0.24);
  } else if (kind === 'sled') { // runners hissing over the snow
    const n = noise(0.3), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = 0.6;
    env(g, t, 0.06, 0.3, 0.22); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 0.3);
  } else if (kind === 'whee') { // hop on: quick rising swoop
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(380, t); o.frequency.exponentialRampToValueAtTime(1250, t + 0.28);
    env(g, t, 0.02, 0.28, 0.3); o.connect(g).connect(out); o.start(t); o.stop(t + 0.36);
  } else if (kind === 'jingle') { // sleigh-bell-ish
    for (let i = 0; i < 6; i++) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = 2600 + Math.random() * 1400;
      const tt = t + i * 0.045; env(g, tt, 0.002, 0.08, 0.15); o.connect(g).connect(out); o.start(tt); o.stop(tt + 0.2);
    }
  }
}
