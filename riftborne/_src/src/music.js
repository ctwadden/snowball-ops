/* Riftborne — original, sample-free adaptive orchestral/electronic score.
 * Public times are AudioContext seconds. No wall-clock timers are used.
 * 100 BPM, 4/4, eight-bar phrases; the theme is 1–5–4–2–3–1.
 */

const BEAT = 0.6;
const STEP = BEAT / 2;
const BAR = BEAT * 4;
const STATES = new Set(['menu', 'calm', 'tension', 'combat', 'boss', 'space', 'victory', 'defeat']);
const WORLDS = [
  { root: 50, mode: [0, 2, 3, 5, 7, 9, 10] }, // D Dorian
  { root: 49, mode: [0, 1, 4, 5, 7, 8, 10] }, // Db Phrygian dominant
  { root: 53, mode: [0, 2, 4, 6, 7, 9, 11] }, // F Lydian
  { root: 48, mode: [0, 2, 4, 6, 8, 10, 11] }, // C whole-tone / leading-tone colour
  { root: 47, mode: [0, 1, 3, 5, 6, 8, 10] }, // B Locrian
  { root: 55, mode: [0, 2, 4, 5, 7, 9, 10] }, // G Mixolydian
];
const THEME = [0, 4, 3, 1, 2, 0];
const THEME_STEPS = [0, 3, 5, 8, 10, 13];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const hz = n => 440 * 2 ** ((n - 69) / 12);

// Stateless, seeded randomness: the same transport position always sounds the same.
function random(seed) {
  let x = (seed ^ 0x9e3779b9) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x21f0aaad);
  x = Math.imul(x ^ (x >>> 15), 0x735a2d97);
  return ((x ^ (x >>> 15)) >>> 0) / 4294967296;
}

export class Score {
  constructor(ctx, destination = ctx.destination) {
    this.ctx = ctx;
    this._config = { state: 'menu', intensity: 0.4, world: 0 };
    this._wanted = { ...this._config };
    this._origin = ctx.currentTime + 0.025;
    this._step = 0;
    this._horizon = ctx.currentTime;
    this._started = false;
    this._stopped = false;
    this._pending = null;
    this._lane = null;
    this._lanes = new Set();
    this._voices = new Set();
    this._reservations = [];
    this._graph = [];
    this._serial = 0;
    this._volume = 0.75;
    this._makeResources();
    this._makeBus(destination);
  }

  level(v) {
    if (!Number.isFinite(v) || this._stopped) return;
    this._volume = clamp(v, 0, 1);
    this._master.gain.setTargetAtTime(this._volume, this.ctx.currentTime, 0.035);
  }

  set({ state, intensity, world } = {}) {
    if (this._stopped) return;
    const next = { ...this._wanted };
    if (STATES.has(state)) next.state = state;
    if (Number.isFinite(intensity)) next.intensity = clamp(intensity, 0, 1);
    if (Number.isFinite(world)) next.world = ((Math.trunc(world) % 6) + 6) % 6;
    this._wanted = next;
    if (!this._started) {
      this._config = { ...next };
      return;
    }
    if (next.state === this._config.state && next.world === this._config.world) {
      this._pending = null;
      // Intensity is sampled at each eighth note. Existing voices finish naturally.
      this._config.intensity = next.intensity;
      return;
    }
    // Commit changes on the first unqueued beat, including when rendering offline.
    // In the live game the queue is only 0.6 seconds long.
    const earliest = Math.max(this.ctx.currentTime + 0.025, this._origin + this._step * STEP);
    const tick = Math.max(this._step, Math.ceil((earliest - this._origin) / BEAT - 1e-7) * 2);
    this._pending = { ...next, tick };
  }

  schedule(until) {
    if (this._stopped || !Number.isFinite(until) || until <= this.ctx.currentTime) return;
    const now = this.ctx.currentTime;
    if (!this._started) {
      this._started = true;
      this._origin = Math.max(this._origin, now + 0.025);
      this._lane = this._newLane(this._origin, 0);
    }
    this._sweep(now);
    // A suspended tab must not emit a backlog of percussion on its return.
    if (this._origin + this._step * STEP < now - 0.12) {
      this._step = Math.max(this._step, Math.ceil((now + 0.025 - this._origin) / STEP));
      this._reenter = true;
      if (this._pending) this._pending.tick = this._step + (this._step % 2);
    }
    while (this._origin + this._step * STEP < until - 1e-7) {
      const t = this._origin + this._step * STEP;
      if (this._pending && this._step >= this._pending.tick) {
        const previous = this._lane;
        this._config = {
          state: this._pending.state,
          intensity: this._wanted.intensity,
          world: this._pending.world,
        };
        this._pending = null;
        previous.retired = true;
        previous.input.gain.cancelScheduledValues(t);
        previous.input.gain.setValueAtTime(1, t);
        previous.input.gain.linearRampToValueAtTime(0, t + BEAT);
        this._lane = this._newLane(t, this._step);
        this._reenter = true;
      }
      this._tick(t, this._step);
      this._reenter = false;
      this._step++;
    }
    this._horizon = Math.max(this._horizon, until);
  }

  update() {
    this.schedule(this.ctx.currentTime + 0.6);
  }

  stinger(name) {
    if (this._stopped || !['wave', 'boss', 'pickup', 'levelup', 'lowhealth', 'killstreak'].includes(name)) return;
    if (!this._started) this.schedule(this.ctx.currentTime + 0.03);
    const t = this.ctx.currentTime + 0.018;
    // Independent of the state's fading lane, but inside the same headroom limiter.
    const lane = this._newLane(t, this._step, true);
    const w = WORLDS[this._config.world];
    const note = (degree, octave = 0) => this._degree(degree, w) + octave * 12;
    const seed = 7919 + this._serial++ * 97;
    if (name === 'wave') {
      this._drum(lane, t, 'taiko', 0.6, seed);
      [0, 4, 7].forEach((d, i) => this._horn(lane, t + i * 0.15, note(d, 1), 0.7, 0.045, i * 0.35 - 0.35));
    } else if (name === 'boss') {
      this._drum(lane, t, 'impact', 0.85, seed);
      [0, 1, 4].forEach((d, i) => this._choir(lane, t + 0.05, note(d), 2.1, 0.035, (i - 1) * 0.6));
      this._bass(lane, t, note(0, -1), 1.6, 0.1);
    } else if (name === 'pickup') {
      [2, 4, 7].forEach((d, i) => this._bell(lane, t + i * 0.085, note(d, 2), 0.5, 0.045, (i - 1) * 0.5));
    } else if (name === 'levelup') {
      [0, 2, 4, 7, 9, 11].forEach((d, i) => this._bell(lane, t + i * 0.12, note(d, 1), 0.85, 0.045, i % 2 ? 0.6 : -0.6));
      this._horn(lane, t + 0.6, note(7, 1), 1.1, 0.045, 0);
    } else if (name === 'lowhealth') {
      [0, 0.36].forEach((dt, i) => {
        this._bass(lane, t + dt, note(0, -1), 0.22, 0.09);
        this._bell(lane, t + dt, note(1), 0.35, 0.026, i ? 0.4 : -0.4);
      });
    } else {
      [0, 4, 7, 4].forEach((d, i) => this._horn(lane, t + i * 0.13, note(d, 1), 0.32, 0.045, (i % 2 - 0.5) * 0.6));
      this._drum(lane, t + 0.39, 'taiko', 0.55, seed);
    }
    lane.retired = true;
    if (!lane.voices.size) this._disposeLane(lane);
  }

  stop() {
    if (this._stopped) return;
    this._stopped = true;
    const t = this.ctx.currentTime;
    const p = this._master.gain;
    if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t);
    else { p.cancelScheduledValues(t); p.setValueAtTime(this._volume, t); }
    p.linearRampToValueAtTime(0, t + 0.08);
    for (const voice of this._voices) {
      for (const source of voice.sources) {
        try { source.stop(t + 0.085); } catch (_) { /* Already ended. */ }
      }
    }
    for (const lane of this._lanes) lane.retired = true;
    this._pending = null;
    this._reservations.length = 0;
    // An audio-clock cleanup sentinel also works in OfflineAudioContext.
    const sentinel = this.ctx.createBufferSource();
    sentinel.buffer = this._noise;
    const silence = this.ctx.createGain();
    silence.gain.value = 0;
    sentinel.connect(silence).connect(this._master);
    sentinel.onended = () => {
      sentinel.disconnect();
      silence.disconnect();
      for (const voice of [...this._voices]) this._disposeVoice(voice);
      for (const lane of [...this._lanes]) this._disposeLane(lane);
      for (const node of this._graph) { try { node.disconnect(); } catch (_) {} }
      this._graph.length = 0;
    };
    sentinel.start(t);
    sentinel.stop(t + 0.11);
  }

  _makeResources() {
    const c = this.ctx;
    const size = Math.ceil(c.sampleRate * 2.5);
    this._noise = c.createBuffer(1, Math.ceil(c.sampleRate * 2), c.sampleRate);
    const n = this._noise.getChannelData(0);
    for (let i = 0; i < n.length; i++) n[i] = random(i + 104729) * 2 - 1;
    this._impulse = c.createBuffer(2, size, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const a = this._impulse.getChannelData(ch);
      for (let i = 0; i < size; i++) {
        const sec = i / c.sampleRate;
        const onset = Math.min(1, sec / 0.018);
        a[i] = (random(i + ch * 524287 + 31) * 2 - 1) * Math.exp(-sec * 3.1) * onset;
      }
      // Asymmetric early reflections create depth without phase-inverting the dry bus.
      for (const [sec, amp] of [[0.041 + ch * 0.007, 0.65], [0.089 - ch * 0.013, 0.42], [0.137 + ch * 0.011, 0.27]]) {
        a[Math.floor(sec * c.sampleRate)] += amp;
      }
    }
    const real = new Float32Array(33);
    const imag = new Float32Array(33);
    for (let k = 1; k < 33; k++) imag[k] = (k % 2 ? 1 : 0.7) / (k ** 1.22);
    this._strings = c.createPeriodicWave(real, imag);
    for (let k = 1; k < 33; k++) {
      const formant = Math.exp(-(((k - 5) / 3) ** 2)) + 0.55 * Math.exp(-(((k - 11) / 4) ** 2));
      imag[k] = (0.15 + formant) / k;
    }
    this._vowel = c.createPeriodicWave(real, imag);
  }

  _makeBus(destination) {
    const c = this.ctx;
    const node = n => { this._graph.push(n); return n; };
    this._mix = node(c.createGain());
    const highpass = node(c.createBiquadFilter());
    highpass.type = 'highpass'; highpass.frequency.value = 25; highpass.Q.value = 0.5;
    const warmth = node(c.createWaveShaper());
    const curve = new Float32Array(2049);
    for (let i = 0; i < curve.length; i++) {
      const x = i / (curve.length - 1) * 2 - 1;
      curve[i] = Math.tanh(1.25 * x) / 1.25;
    }
    warmth.curve = curve; warmth.oversample = '2x';
    const comp = node(c.createDynamicsCompressor());
    comp.threshold.value = -18; comp.knee.value = 15; comp.ratio.value = 2.4;
    comp.attack.value = 0.018; comp.release.value = 0.22;
    this._master = node(c.createGain()); this._master.gain.value = this._volume;
    const ceiling = node(c.createWaveShaper());
    const limit = new Float32Array(4097);
    for (let i = 0; i < limit.length; i++) {
      const x = i / (limit.length - 1) * 2 - 1;
      limit[i] = 0.86 * Math.tanh(x / 0.86);
    }
    ceiling.curve = limit;
    this._mix.connect(highpass).connect(warmth).connect(comp).connect(this._master).connect(ceiling).connect(destination);

    this._verbSend = node(c.createGain()); this._verbSend.gain.value = 0.28;
    const verb = node(c.createConvolver()); verb.buffer = this._impulse;
    const verbTone = node(c.createBiquadFilter()); verbTone.frequency.value = 4200; verbTone.Q.value = 0.4;
    const verbOut = node(c.createGain()); verbOut.gain.value = 0.7;
    this._verbSend.connect(verb).connect(verbTone).connect(verbOut).connect(this._mix);

    this._delaySend = node(c.createGain()); this._delaySend.gain.value = 0.16;
    const delayTone = node(c.createBiquadFilter()); delayTone.frequency.value = 2800; delayTone.Q.value = 0.4;
    delayTone.channelCount = 1; delayTone.channelCountMode = 'explicit';
    const left = node(c.createDelay(2)); left.delayTime.value = BEAT * 0.75;
    const right = node(c.createDelay(2)); right.delayTime.value = BEAT * 0.75;
    const feedbackL = node(c.createGain()); feedbackL.gain.value = 0.36;
    const feedbackR = node(c.createGain()); feedbackR.gain.value = 0.36;
    const panL = node(c.createStereoPanner()); panL.pan.value = -0.8;
    const panR = node(c.createStereoPanner()); panR.pan.value = 0.8;
    this._delaySend.connect(delayTone).connect(left);
    left.connect(panL).connect(this._mix);
    left.connect(feedbackR).connect(right);
    right.connect(panR).connect(this._mix);
    right.connect(feedbackL).connect(left);
  }

  _newLane(t, tick, stinger = false) {
    const input = this.ctx.createGain();
    input.gain.setValueAtTime(0, t);
    input.gain.linearRampToValueAtTime(1, t + (stinger ? 0.008 : BEAT));
    input.connect(this._mix); input.connect(this._verbSend); input.connect(this._delaySend);
    const lane = { input, tick, voices: new Set(), retired: false, voicing: this._lane?.voicing || null };
    this._lanes.add(lane);
    return lane;
  }

  _degree(d, world = WORLDS[this._config.world]) {
    return world.root + world.mode[((d % 7) + 7) % 7] + Math.floor(d / 7) * 12;
  }

  _voicing(degree, lane) {
    const basic = [0, 2, 4, 6].map(d => this._degree(degree + d));
    let best = null, cost = Infinity;
    for (let inversion = 0; inversion < 4; inversion++) {
      const inv = basic.slice(inversion).concat(basic.slice(0, inversion).map(n => n + 12));
      for (let oct = -1; oct <= 2; oct++) {
        const notes = inv.map(n => n + oct * 12);
        if (notes[0] < 45 || notes[3] > 81) continue;
        const distance = notes.reduce((sum, n, i) => sum + Math.abs(n - (lane.voicing?.[i] ?? [55, 60, 65, 70][i])), 0);
        if (distance < cost) { cost = distance; best = notes; }
      }
    }
    lane.voicing = best || basic;
    return lane.voicing;
  }

  _tick(time, tick) {
    const { state, intensity: energy, world } = this._config;
    const lane = this._lane;
    const age = tick - lane.tick;
    const cadence = state === 'victory' || state === 'defeat';
    const bar = Math.floor(tick / 8);
    const phrase = Math.floor(bar / 8);
    const section = Math.floor(phrase / 4) % 4;
    const b = tick % 8;
    const phraseBar = bar % 8;
    const seed = tick * 73 + world * 100003 + 4201;
    const r = random(seed);
    const t = time + 0.004 + r * 0.009;
    const vel = 0.91 + random(seed + 1) * 0.18;
    const progressions = [[0, 3, 6, 4], [0, 6, 3, 4], [0, 3, 2, 6], [0, 6, 4, 3]];
    const progression = progressions[phrase % progressions.length];
    let degree = progression[Math.floor(phraseBar / 2)];
    if (cadence) degree = age >= 32 ? 0 : (state === 'victory' ? [3, 6, 4, 0] : [0, 5, 3, 0])[Math.floor(age / 8)];
    const root = this._degree(degree);
    const settled = cadence && age >= 32;
    const padDue = cadence ? age % (settled ? 16 : 8) === 0 : tick % 16 === 0;
    if (padDue || this._reenter || age === 0) {
      const notes = this._voicing(degree, lane);
      const padAmp = settled ? 0.016 : ({ calm: 0.026, tension: 0.024, menu: 0.034, space: 0.03, combat: 0.031, boss: 0.038, victory: 0.038, defeat: 0.029 }[state]);
      const count = state === 'calm' || state === 'tension' ? 3 : 4;
      const span = cadence ? (settled ? BAR * 2 : BAR) : ((16 - tick % 16) * STEP);
      notes.slice(0, count).forEach((n, i) => this._string(lane, time, n, span + 1.1, padAmp, (i / (count - 1) - 0.5) * 1.45, seed + i));
      if ((state === 'boss' && energy > 0.45) || (state === 'menu' && section === 2) || (state === 'victory' && !settled)) {
        (state === 'boss' ? [0, 1, 2] : [0, 2, 4]).forEach((d, i) => this._choir(lane, time + 0.03, this._degree(degree + d) + 12, span + 0.7, state === 'boss' ? 0.027 : 0.018, (i - 1) * 0.6));
      }
    }
    if (settled) return;

    // Theme rhythm is invariant across orchestrations; alternate phrases answer up an octave.
    const local = cadence ? age : tick;
    const themePos = local % 32;
    const themeIndex = THEME_STEPS.indexOf(themePos % 16);
    const themeWindow = cadence ? age < 16 : themePos < 16;
    const themeAllowed = state !== 'calm' || bar % 8 < 2;
    if (themeWindow && themeAllowed && themeIndex >= 0 && !(state === 'tension' && energy < 0.25 && themeIndex % 2)) {
      const octave = state === 'boss' ? 0 : state === 'tension' || state === 'combat' || state === 'defeat' ? 1 : 2;
      const n = this._degree(THEME[themeIndex]) + octave * 12;
      const length = themeIndex === 5 ? 1.25 : themeIndex === 0 ? 0.74 : 0.58;
      if (state === 'combat' || state === 'boss' || state === 'victory') {
        if (energy > 0.3 || cadence) this._horn(lane, t, n + (state === 'boss' ? 12 : 0), length, 0.065 * vel, -0.12);
      } else if (state === 'menu' || state === 'defeat') {
        this._lead(lane, t, n, length * (state === 'defeat' ? 1.35 : 1), 0.055 * vel, 0.12);
      } else {
        this._bell(lane, t, n, state === 'calm' ? 1.8 : 1.05, (state === 'calm' ? 0.028 : 0.036) * vel, themeIndex % 2 ? 0.4 : -0.4);
      }
    }

    if (cadence) {
      if (age % 8 === 0 && age < 32) {
        this._bass(lane, t, root - 12, 1.7, state === 'victory' ? 0.11 : 0.075);
        if (state === 'victory') this._drum(lane, t, 'taiko', 0.72, seed);
      }
      if (state === 'victory' && age >= 16 && age < 28 && age % 2 === 0) this._bell(lane, t, this._degree(degree + [0, 2, 4, 7][(age / 2) % 4]) + 12, 0.9, 0.035, b % 4 ? 0.5 : -0.5);
      return;
    }

    const driving = state === 'combat' || state === 'boss';
    if (driving || state === 'tension' || state === 'space') {
      const bassOn = state === 'space' ? energy > 0.25 : state === 'combat' ? energy > 0.08 : true;
      const bassPulse = state === 'boss' ? b % 4 === 0 : state === 'tension' ? b % 2 === 0 : b % 2 === 0 || (energy > 0.65 && b === 7);
      if (bassOn && bassPulse) {
        const fifth = b === 6 && phraseBar % 2 ? this._degree(degree + 4) - 12 : root - 12;
        this._bass(lane, t, fifth + (state === 'boss' ? -12 : 0), state === 'boss' ? 0.88 : 0.39, (driving ? 0.135 : 0.068) * vel);
      }
      const arpOn = state === 'space' || (state === 'tension' && energy > 0.35) || (driving && energy > 0.35);
      if (arpOn && (state === 'space' || energy > 0.62 || b % 2 === 0)) {
        const patterns = [[0, 4, 7, 2, 4, 9, 7, 4], [0, 2, 4, 7, 9, 7, 4, 2], [0, 7, 4, 2, 0, 4, 9, 7], [0, 4, 2, 7, 4, 9, 2, 4]];
        const d = patterns[(phrase + Math.floor(phraseBar / 2)) % 4][b];
        const n = this._degree(degree + d) + (state === 'space' ? 12 : 0);
        if (state === 'space') this._bell(lane, t, n + (section === 3 && b > 3 ? 12 : 0), 0.75, 0.036 * vel, b % 2 ? 0.65 : -0.65);
        else this._ostinato(lane, t, n, 0.22, (state === 'boss' ? 0.046 : 0.037) * vel, b % 2 ? 0.42 : -0.42);
      }
    }

    if (state === 'combat') {
      if (b === 0 || b === 4 || (energy > 0.55 && b === 3) || (energy > 0.82 && b === 7 && phraseBar % 2)) this._drum(lane, t, 'taiko', (b === 0 ? 1 : 0.73) * vel, seed);
      if (energy > 0.18 && (b === 2 || b === 6)) this._drum(lane, t + 0.009, 'snare', 0.7 * vel, seed + 21);
      if (energy > 0.45 && (energy > 0.75 || b % 2 === 0)) this._drum(lane, t, b === 7 ? 'openhat' : 'hat', 0.42 * vel, seed + 51);
      if (energy > 0.58 && (b === 0 || b === 5) && phraseBar % 2 === 0) {
        lane.voicing?.slice(0, 3).forEach((n, i) => this._horn(lane, t + i * 0.006, n, 0.36, 0.039 * vel, (i - 1) * 0.38));
      }
    } else if (state === 'boss') {
      if (b === 0 || b === 4) this._drum(lane, t, b === 0 ? 'impact' : 'taiko', (b === 0 ? 1.12 : 0.98) * vel, seed);
      if (energy > 0.15 && b === 4) this._drum(lane, t + 0.025, 'snare', 0.95, seed + 21);
      if (energy > 0.65 && (b === 3 || b === 7)) this._drum(lane, t, 'taiko', 0.62 * vel, seed + 11);
      if (energy > 0.5 && b % 2 === 0) this._drum(lane, t, 'hat', 0.35 * vel, seed + 31);
      if (energy > 0.28 && b === 0) lane.voicing?.slice(0, 3).forEach((n, i) => this._horn(lane, t + 0.012 * i, n, 0.85, 0.048 * vel, (i - 1) * 0.4));
    } else if (state === 'tension') {
      if (b % 2 === 0) this._drum(lane, t, 'tick', 0.26 * vel, seed);
      if (b === 0 && energy > 0.5) this._drum(lane, t, 'taiko', 0.4, seed + 3);
    } else if (state === 'space') {
      if (b === 0 || b === 4) this._drum(lane, t, 'taiko', 0.43 * vel, seed);
      if (energy > 0.6 && b % 2) this._drum(lane, t, 'hat', 0.22, seed + 3);
    } else if (state === 'menu' && b === 0 && phraseBar % 2 === 0) {
      this._bass(lane, t, root - 12, 2.1, 0.07);
      if (section % 2) this._drum(lane, t, 'taiko', 0.34, seed);
    }

    // End-of-phrase fills change across a 32-phrase cycle (~10 minutes).
    if (phraseBar === 7 && b >= 5 && driving && energy > 0.45) {
      this._drum(lane, t, 'taiko', (0.42 + (b - 5) * 0.12) * vel, seed + 200);
      if (energy > 0.8 && b === 7) this._drum(lane, t + STEP / 2, 'snare', 0.55, seed + 201);
    }
    if (state === 'menu' && phraseBar >= 6 && b % 2 === 0 && section !== 0) this._bell(lane, t, this._degree(degree + [0, 2, 4, 7][b / 2]) + 12, 1.1, 0.024, b < 4 ? -0.5 : 0.5);
  }

  // Count actual oscillators/buffer sources, including their release tails.
  // Reservation intervals make the cap reliable even for a single long offline queue.
  _reserve(t, duration, count) {
    const end = t + duration;
    const events = [];
    let live = count;
    for (const r of this._reservations) {
      if (r.end <= t || r.start >= end) continue;
      if (r.start <= t) live += r.count;
      else events.push([r.start, r.count]);
      events.push([r.end, -r.count]);
    }
    if (live > 38) return false;
    events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    for (const [at, delta] of events) {
      if (at >= end) break;
      live += delta;
      if (live > 38) return false;
    }
    this._reservations.push({ start: t, end, count });
    return true;
  }

  _voice(lane, t, duration, count, pan) {
    if (!this._reserve(t, duration, count)) return null;
    const gain = this.ctx.createGain();
    const panner = this.ctx.createStereoPanner(); panner.pan.value = clamp(pan, -1, 1);
    gain.connect(panner).connect(lane.input);
    const voice = { sources: [], nodes: [gain, panner], gain, lane, end: t + duration, remaining: count, disposed: false };
    this._voices.add(voice); lane.voices.add(voice);
    return voice;
  }

  _source(voice, source, t, end) {
    voice.sources.push(source);
    source.onended = () => {
      source.disconnect();
      if (--voice.remaining === 0) this._disposeVoice(voice);
    };
    source.start(t);
    source.stop(end);
    return source;
  }

  _disposeVoice(voice) {
    if (voice.disposed) return;
    voice.disposed = true;
    for (const source of voice.sources) { source.onended = null; try { source.disconnect(); } catch (_) {} }
    for (const node of voice.nodes) { try { node.disconnect(); } catch (_) {} }
    this._voices.delete(voice); voice.lane.voices.delete(voice);
    if (voice.lane.retired && !voice.lane.voices.size) this._disposeLane(voice.lane);
  }

  _disposeLane(lane) {
    lane.input.disconnect(); this._lanes.delete(lane);
  }

  _sweep(now) {
    this._reservations = this._reservations.filter(r => r.end > now);
    for (const voice of this._voices) if (voice.end + 0.05 < now) this._disposeVoice(voice);
    for (const lane of this._lanes) if (lane.retired && !lane.voices.size) this._disposeLane(lane);
  }

  _envelope(param, t, length, amp, attack, release) {
    const end = t + length;
    const a = Math.min(attack, length * 0.35);
    const r = Math.min(release, length * 0.5);
    param.setValueAtTime(0, t);
    param.linearRampToValueAtTime(amp, t + a);
    param.setValueAtTime(amp * 0.86, Math.max(t + a + 0.001, end - r));
    param.linearRampToValueAtTime(0, end);
  }

  _string(lane, t, note, length, amp, pan, seed) {
    const v = this._voice(lane, t, length, 2, pan); if (!v) return;
    const c = this.ctx;
    const filter = c.createBiquadFilter(); filter.type = 'lowpass'; filter.Q.value = 0.65;
    filter.frequency.setValueAtTime(650 + random(seed) * 350, t);
    filter.frequency.linearRampToValueAtTime(1700 + random(seed + 1) * 800, t + length * 0.45);
    filter.frequency.linearRampToValueAtTime(800, t + length);
    filter.connect(v.gain); v.nodes.push(filter);
    this._envelope(v.gain.gain, t, length, amp, 0.7, 1.2);
    for (let i = 0; i < 2; i++) {
      const osc = c.createOscillator();
      if (i) osc.setPeriodicWave(this._strings); else osc.type = 'sawtooth';
      osc.frequency.value = hz(note);
      osc.detune.setValueAtTime((i ? 1 : -1) * (5 + random(seed + i + 2) * 5), t);
      osc.detune.linearRampToValueAtTime((i ? 1 : -1) * 4, t + length);
      osc.connect(filter); this._source(v, osc, t, t + length);
    }
  }

  _lead(lane, t, note, length, amp, pan) {
    const v = this._voice(lane, t, length + 0.3, 2, pan); if (!v) return;
    const filter = this.ctx.createBiquadFilter(); filter.frequency.value = 2600; filter.Q.value = 0.5;
    filter.connect(v.gain); v.nodes.push(filter);
    this._envelope(v.gain.gain, t, length + 0.3, amp, 0.12, 0.32);
    for (let i = 0; i < 2; i++) {
      const o = this.ctx.createOscillator(); o.setPeriodicWave(this._strings);
      o.frequency.value = hz(note); o.detune.value = i ? 4 : -4;
      // Gentle pitch settling rather than an arcade-like portamento.
      o.detune.setValueAtTime(i ? 1 : -9, t); o.detune.linearRampToValueAtTime(i ? 4 : -4, t + 0.18);
      o.connect(filter); this._source(v, o, t, v.end);
    }
  }

  _horn(lane, t, note, length, amp, pan) {
    const v = this._voice(lane, t, length + 0.24, 2, pan); if (!v) return;
    const filter = this.ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.Q.value = 1.15;
    filter.frequency.setValueAtTime(420, t);
    filter.frequency.exponentialRampToValueAtTime(2500, t + 0.1);
    filter.frequency.exponentialRampToValueAtTime(750, v.end);
    filter.connect(v.gain); v.nodes.push(filter);
    this._envelope(v.gain.gain, t, length + 0.24, amp, 0.065, 0.23);
    for (let i = 0; i < 2; i++) {
      const o = this.ctx.createOscillator(); o.type = i ? 'triangle' : 'sawtooth';
      o.frequency.value = hz(note); o.detune.value = i ? 5 : -3;
      o.connect(filter); this._source(v, o, t, v.end);
    }
  }

  _choir(lane, t, note, length, amp, pan) {
    const v = this._voice(lane, t, length, 1, pan); if (!v) return;
    const o = this.ctx.createOscillator(); o.setPeriodicWave(this._vowel);
    o.frequency.value = hz(note); o.detune.value = pan * 8;
    const formant = this.ctx.createBiquadFilter(); formant.type = 'peaking';
    formant.frequency.value = 850 + pan * 160; formant.Q.value = 1.4; formant.gain.value = 5;
    const low = this.ctx.createBiquadFilter(); low.frequency.value = 2600; low.Q.value = 0.4;
    o.connect(formant).connect(low).connect(v.gain); v.nodes.push(formant, low);
    this._envelope(v.gain.gain, t, length, amp, 0.65, 0.9);
    this._source(v, o, t, v.end);
  }

  _bass(lane, t, note, length, amp) {
    // Keep even the Locrian world's boss bass above 30 Hz.
    while (note < 23) note += 12;
    const v = this._voice(lane, t, length + 0.08, 2, 0); if (!v) return;
    const filter = this.ctx.createBiquadFilter(); filter.frequency.value = 360; filter.Q.value = 0.5;
    filter.connect(v.gain); v.nodes.push(filter);
    this._envelope(v.gain.gain, t, length + 0.08, amp, 0.018, 0.1);
    const sub = this.ctx.createOscillator(); sub.type = 'sine'; sub.frequency.value = hz(note);
    sub.connect(v.gain); this._source(v, sub, t, v.end);
    const upper = this.ctx.createOscillator(); upper.type = 'sawtooth'; upper.frequency.value = hz(note + 12);
    const balance = this.ctx.createGain(); balance.gain.value = 0.28;
    upper.connect(balance).connect(filter); v.nodes.push(balance);
    this._source(v, upper, t, v.end);
  }

  _ostinato(lane, t, note, length, amp, pan) {
    const v = this._voice(lane, t, length + 0.1, 1, pan); if (!v) return;
    const o = this.ctx.createOscillator(); o.setPeriodicWave(this._strings); o.frequency.value = hz(note);
    const f = this.ctx.createBiquadFilter(); f.Q.value = 0.8;
    f.frequency.setValueAtTime(2400, t); f.frequency.exponentialRampToValueAtTime(480, v.end);
    o.connect(f).connect(v.gain); v.nodes.push(f);
    this._envelope(v.gain.gain, t, length + 0.1, amp, 0.018, 0.13);
    this._source(v, o, t, v.end);
  }

  _bell(lane, t, note, length, amp, pan) {
    const v = this._voice(lane, t, length, 2, pan); if (!v) return;
    const c = this.ctx;
    const carrier = c.createOscillator(); carrier.type = 'sine'; carrier.frequency.value = hz(note);
    const mod = c.createOscillator(); mod.type = 'sine'; mod.frequency.value = hz(note) * 2.003;
    const index = c.createGain(); index.gain.setValueAtTime(hz(note) * 1.2, t);
    index.gain.exponentialRampToValueAtTime(hz(note) * 0.03, t + length);
    mod.connect(index).connect(carrier.frequency); carrier.connect(v.gain); v.nodes.push(index);
    v.gain.gain.setValueAtTime(0, t);
    v.gain.gain.linearRampToValueAtTime(amp, t + 0.009);
    v.gain.gain.exponentialRampToValueAtTime(amp * 0.015, t + length - 0.03);
    v.gain.gain.linearRampToValueAtTime(0, v.end);
    this._source(v, mod, t, v.end); this._source(v, carrier, t, v.end);
  }

  _drum(lane, t, kind, amp, seed) {
    const pitched = kind === 'taiko' || kind === 'impact';
    const length = kind === 'impact' ? 1.7 : kind === 'taiko' ? 0.85 : kind === 'snare' ? 0.32 : kind === 'openhat' ? 0.25 : 0.095;
    const v = this._voice(lane, t, length, pitched || kind === 'snare' ? 2 : 1, pitched ? (random(seed) - 0.5) * 0.3 : (random(seed) - 0.5) * 1.1);
    if (!v) return;
    const c = this.ctx;
    const noise = c.createBufferSource(); noise.buffer = this._noise; noise.loop = true;
    const noiseRate = 0.8 + random(seed + 1) * 0.4;
    noise.playbackRate.setValueAtTime(noiseRate * (pitched ? 1.6 : 1.08), t);
    noise.playbackRate.exponentialRampToValueAtTime(noiseRate * (pitched ? 0.55 : 0.86), t + length);
    const filter = c.createBiquadFilter();
    filter.type = pitched ? 'lowpass' : kind === 'snare' ? 'bandpass' : 'highpass';
    filter.frequency.setValueAtTime(pitched ? 1800 : kind === 'snare' ? 1900 : kind === 'tick' ? 3800 : 6800, t);
    filter.Q.value = kind === 'snare' ? 0.7 : 0.5;
    if (pitched) filter.frequency.exponentialRampToValueAtTime(120, t + length);
    const ng = c.createGain();
    const noiseAmp = amp * (pitched ? 0.18 : kind === 'snare' ? 0.19 : 0.09);
    ng.gain.setValueAtTime(0, t); ng.gain.linearRampToValueAtTime(noiseAmp, t + 0.003);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + length - 0.01); ng.gain.linearRampToValueAtTime(0, v.end);
    noise.connect(filter).connect(ng).connect(v.gain); v.nodes.push(filter, ng);
    v.gain.gain.value = 1;
    this._source(v, noise, t, v.end);
    if (pitched || kind === 'snare') {
      const o = c.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(kind === 'impact' ? 140 : kind === 'snare' ? 220 : 180, t);
      o.frequency.exponentialRampToValueAtTime(kind === 'impact' ? 34 : kind === 'snare' ? 115 : 53, t + (pitched ? 0.19 : 0.06));
      const body = c.createGain(); body.gain.setValueAtTime(0, t);
      body.gain.linearRampToValueAtTime(amp * (pitched ? 0.33 : 0.1), t + 0.006);
      body.gain.exponentialRampToValueAtTime(0.0001, t + length - 0.01); body.gain.linearRampToValueAtTime(0, v.end);
      o.connect(body).connect(v.gain); v.nodes.push(body);
      this._source(v, o, t, v.end);
    }
  }
}
