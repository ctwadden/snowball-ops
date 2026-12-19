// Push-to-talk voice chat over PeerJS audio calls. No calls exist until someone turns their mic on:
// then they call every other player (who answer with a silent track, swapped for their mic if they turn it on too).
// One call per pair; if two calls cross, the one started by the lower peer id wins. Holding V un-mutes the mic.
// Volume per speaker is set by the game each frame (teammates anywhere, enemies only up close).

export class Voice {
  constructor(peer) {
    this.peer = peer;
    this.me = peer.id;
    this.calls = new Map();      // peerId -> { call, gain, analyser, level, el }
    this.mic = null;             // MediaStreamTrack once the mic is on
    this.talking = false;
    this.listen = localStorage.getItem('snowops.voice') !== 'off';
    this.muted = new Set();      // peer ids muted locally
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.out = this.ctx.createGain(); this.out.gain.value = this.listen ? 1 : 0; this.out.connect(this.ctx.destination);
    // A silent track so calls can start before anyone allows a microphone.
    const dst = this.ctx.createMediaStreamDestination(), osc = this.ctx.createConstantSource(); osc.offset.value = 0; osc.connect(dst); osc.start();
    this.silent = dst.stream.getAudioTracks()[0];
    this._onCall = (call) => {
      if (call.metadata?.kind !== 'voice') return;
      if (this.calls.has(call.peer) && this.me < call.peer) { try { call.close(); } catch {} return; } // ours wins
      call.answer(this._stream()); this._wire(call);
    };
    peer.on('call', this._onCall);
  }
  _stream() { return new MediaStream([this.mic || this.silent]); }
  resume() { if (this.ctx.state === 'suspended') this.ctx.resume(); }

  // Once our mic is on, keep a call open to every other human player.
  sync(peerIds) {
    const want = new Set(peerIds.filter((id) => id && id !== this.me));
    for (const [id, c] of this.calls) if (!want.has(id)) { try { c.call.close(); } catch {} this._drop(id); }
    if (!this.mic) return;
    for (const id of want) {
      if (this.calls.has(id)) continue;
      try { this._wire(this.peer.call(id, this._stream(), { metadata: { kind: 'voice' } })); } catch {}
    }
  }
  _wire(call) {
    const id = call.peer;
    if (this.calls.has(id)) { try { this.calls.get(id).call.close(); } catch {} this._drop(id); }
    const entry = { call, gain: this.ctx.createGain(), analyser: this.ctx.createAnalyser(), level: 0, el: null };
    entry.gain.gain.value = 0; entry.analyser.fftSize = 256;
    entry.gain.connect(this.out);
    this.calls.set(id, entry);
    call.on('stream', (remote) => {
      // Chrome only feeds WebRTC audio into Web Audio if the stream is also attached to a (muted) media element.
      const el = new Audio(); el.srcObject = remote; el.muted = true; el.play().catch(() => {}); entry.el = el;
      const src = this.ctx.createMediaStreamSource(remote); src.connect(entry.analyser); src.connect(entry.gain);
    });
    const gone = () => { if (this.calls.get(id) === entry) this._drop(id); };
    call.on('close', gone); call.on('error', gone);
  }
  _drop(id) { const e = this.calls.get(id); if (!e) return; try { e.gain.disconnect(); } catch {} if (e.el) e.el.srcObject = null; this.calls.delete(id); }

  // Ask for the microphone (needs a click or key press first). Resolves true if allowed.
  async enableMic() {
    if (this.mic) return true;
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      this.mic = s.getAudioTracks()[0]; this.mic.enabled = false;
      for (const { call } of this.calls.values()) for (const snd of call.peerConnection?.getSenders() || []) if (snd.track?.kind === 'audio' || !snd.track) snd.replaceTrack(this.mic).catch(() => {});
      return true;
    } catch { return false; }
  }
  setTalking(on) { this.talking = on; if (this.mic) this.mic.enabled = on; }
  setListen(on) { this.listen = on; localStorage.setItem('snowops.voice', on ? 'on' : 'off'); this.out.gain.value = on ? 1 : 0; }
  // vol: peerId -> 0..1. Returns the ids of players who are talking right now.
  update(vol) {
    const buf = new Uint8Array(128), talking = [];
    for (const [id, e] of this.calls) {
      const v = this.muted.has(id) ? 0 : (vol[id] ?? 0);
      e.gain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
      e.analyser.getByteTimeDomainData(buf);
      let m = 0; for (const x of buf) m = Math.max(m, Math.abs(x - 128));
      e.level = e.level * 0.8 + m * 0.2;
      if (e.level > 4) talking.push(id);
    }
    return talking;
  }
  close() {
    this.peer.off?.('call', this._onCall);
    for (const id of [...this.calls.keys()]) { try { this.calls.get(id).call.close(); } catch {} this._drop(id); }
    if (this.mic) this.mic.stop();
    try { this.ctx.close(); } catch {}
  }
}
