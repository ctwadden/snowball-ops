// Original background music, made on the spot with the browser's synthesizer (no audio files).
// It listens to the game: gentle while you wait, bouncy in a round, driving when it gets busy, and heavy for the Yeti.
import { audioOut } from './sfx.js';

const hz = (n) => 440 * Math.pow(2, (n - 69) / 12);
// Chords as [bass, ...notes]; four bars each. Calm and play share a key so they fade into each other.
const SONGS = {
  calm: { bpm: 84, ch: [[38, 62, 66, 69], [35, 62, 66, 71], [43, 62, 67, 71], [45, 61, 64, 69]], mel: [78, 0, 0, 74, 0, 0, 76, 0, 74, 0, 0, 71, 0, 0, 0, 0, 74, 0, 0, 79, 0, 0, 78, 0, 76, 0, 0, 73, 0, 0, 0, 0] },
  play: { bpm: 126, ch: [[38, 62, 66, 69], [43, 62, 67, 71], [35, 62, 66, 71], [45, 61, 64, 69]], mel: [74, 0, 78, 0, 81, 0, 78, 76, 74, 0, 79, 0, 83, 0, 81, 79, 78, 0, 74, 0, 78, 0, 83, 81, 81, 0, 76, 0, 73, 0, 76, 0] },
  boss: { bpm: 142, ch: [[38, 62, 65, 69], [38, 62, 65, 70], [36, 60, 64, 67], [33, 61, 64, 69]], mel: [74, 0, 74, 77, 0, 76, 0, 74, 74, 0, 74, 82, 0, 81, 0, 77, 76, 0, 76, 79, 0, 77, 0, 76, 73, 0, 76, 0, 81, 0, 79, 0] },
};
export let musicVol = Number(localStorage.getItem('snowops.music') ?? 0.5);
let live = null;
export function setMusicVolume(v) { musicVol = v; localStorage.setItem('snowops.music', v); live?.level(); }

export class Music {
  constructor() { this.song = 'calm'; this.heat = 0; this.step = 0; this.next = 0; live = this; this._t = setInterval(() => this.tick(), 60); }
  destroy() { clearInterval(this._t); if (live === this) live = null; try { this.out?.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2); this.windSrc?.stop(this.ctx.currentTime + 1); } catch {} }
  level() { if (this.out) { this.out.gain.setTargetAtTime(musicVol * 0.34, this.ctx.currentTime, 0.1); } }
  // song: calm | play | boss. heat 0..1 = how busy it is right now. wind 0..1 = weather.
  mood(song, heat, wind = 0) {
    if (song !== this.song) { this.song = song; this.step = 0; }
    this.heat += (heat - this.heat) * 0.2;
    if (this.windG) this.windG.gain.setTargetAtTime(0.02 + wind * 0.16, this.ctx.currentTime, 1.5);
  }
  start() {
    const A = audioOut(); if (!A || this.out) return !!this.out;
    this.ctx = A.ctx; this.out = A.ctx.createGain(); this.out.gain.value = 0; this.out.connect(A.master); this.level(); this.next = A.ctx.currentTime + 0.1;
    const n = A.ctx.sampleRate * 2, b = A.ctx.createBuffer(1, n, A.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.noise = b;
    // Wind is weather, not music, so it follows the main volume only.
    const w = A.ctx.createBufferSource(), f = A.ctx.createBiquadFilter(), g = A.ctx.createGain(), lfo = A.ctx.createOscillator(), lg = A.ctx.createGain();
    w.buffer = b; w.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.8; lfo.frequency.value = 0.13; lg.gain.value = 190; lfo.connect(lg).connect(f.frequency); g.gain.value = 0; w.connect(f).connect(g).connect(A.master); w.start(); lfo.start(); this.windSrc = w; this.windG = g;
    return true;
  }
  tick() {
    if (document.hidden) { if (this.ctx) this.next = this.ctx.currentTime + 0.1; return; }
    if (!this.out && !this.start()) return;
    if (this.ctx.state !== 'running') return;
    const S = SONGS[this.song], len = 60 / S.bpm / 2; // eighth notes
    if (this.next < this.ctx.currentTime) this.next = this.ctx.currentTime + 0.03;
    while (this.next < this.ctx.currentTime + 0.2) { if (musicVol > 0.01) this.play(S, this.step, this.next, len); this.step = (this.step + 1) % 128; this.next += len; }
  }
  tone(type, f, t, dur, vol, cut) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    if (cut) { const l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = cut; o.connect(l).connect(g); } else o.connect(g);
    g.connect(this.out); o.start(t); o.stop(t + dur + 0.05);
  }
  hit(t, dur, vol, type, freq) { const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; f.type = type; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f).connect(g).connect(this.out); s.start(t, Math.random()); s.stop(t + dur + 0.02); }
  play(S, i, t, len) {
    const e = i % 8, bar = Math.floor(i / 8), C = S.ch[bar % 4], calm = S === SONGS.calm, boss = S === SONGS.boss, hot = boss ? 1 : this.heat, part = Math.floor(i / 32);
    // Pad.
    if (e === 0) for (const n of C.slice(1)) this.tone(boss ? 'sawtooth' : 'triangle', hz(n - (boss ? 12 : 0)), t, len * 8.4, calm ? 0.10 : 0.055, boss ? 700 : 1500);
    // Bells play the tune; every other time round they rest so it doesn't wear out.
    const m = S.mel[i % 32]; if (m && (part % 2 === 0 || boss)) { this.tone('sine', hz(m), t, 0.9, 0.17); this.tone('sine', hz(m) * 3.01, t, 0.25, 0.04); }
    else if (!calm && part % 2 && e % 2 === 0) this.tone('sine', hz(C[1 + (e / 2) % 3] + 12), t, 0.4, 0.08);
    if (calm) { if (e === 0) this.tone('sine', hz(C[0] + 12), t, len * 7, 0.2); return; }
    // Bass, drums and sleigh bells.
    if (boss ? e % 2 === 0 || e === 7 : e === 0 || e === 3 || e === 4 || (hot > 0.4 && e === 6)) this.tone(boss ? 'sawtooth' : 'triangle', hz(C[0] + (e === 4 && !boss ? 7 : 0)), t, len * 1.5, boss ? 0.24 : 0.26, 520);
    if (e === 0 || e === 4 || (hot > 0.55 && e % 2 === 0)) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); g.gain.setValueAtTime(0.42, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); o.connect(g).connect(this.out); o.start(t); o.stop(t + 0.22); }
    if (e === 2 || e === 6) this.hit(t, 0.12, 0.10 + hot * 0.08, 'bandpass', 1900);
    this.hit(t, 0.05, (e % 2 ? 0.05 : 0.025) * (0.6 + hot * 0.6), 'highpass', 7500);
  }
}
