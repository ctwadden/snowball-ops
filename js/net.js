// Thin PeerJS wrapper. The host's browser is the game server; everyone else connects to it.
// Needs vendor/peerjs.min.js loaded first (window.Peer).
import { CONFIG } from './config.js';
import { roomCode } from './shared.js';

const PEER_OPTS = { debug: 1 };

function newPeer(id) {
  return id ? new window.Peer(id, PEER_OPTS) : new window.Peer(PEER_OPTS);
}

function explain(err) {
  const t = err && err.type;
  if (t === 'peer-unavailable') return 'No game with that code. Check the code with the host.';
  if (t === 'network' || t === 'server-error' || t === 'socket-error' || t === 'socket-closed')
    return 'Could not reach the game matchmaking server. The school network may block it — try the Connection Test page.';
  if (t === 'browser-incompatible') return 'This browser does not support WebRTC. Try Chrome or Edge.';
  return 'Connection problem: ' + (t || err?.message || err);
}

export class HostNet {
  constructor() {
    this.conns = new Map(); // peerId -> DataConnection
    this.onMessage = () => {}; this.onJoin = () => {}; this.onLeave = () => {}; this.onError = () => {};
  }
  // fixed: a permanent room name (from a printed/shared QR). If someone already hosts it, fail with type 'unavailable-id'.
  start(tries = 5, fixed = '') {
    return new Promise((resolve, reject) => {
      const code = fixed || roomCode();
      const peer = newPeer(CONFIG.PEER_PREFIX + code);
      let opened = false;
      peer.on('open', () => { opened = true; this.peer = peer; this.code = code; this._wire(); resolve(code); });
      peer.on('error', (err) => {
        if (!opened && err.type === 'unavailable-id' && tries > 0 && !fixed) { peer.destroy(); this.start(tries - 1).then(resolve, reject); return; }
        if (!opened) { peer.destroy(); reject(Object.assign(new Error(explain(err)), { type: err.type })); return; }
        this.onError(explain(err));
      });
      setTimeout(() => { if (!opened) { peer.destroy(); reject(new Error(explain({ type: 'network' }))); } }, 15000);
    });
  }
  _wire() {
    this.peer.on('connection', (conn) => {
      conn.on('open', () => {
        if (this.conns.size >= CONFIG.MAX_PLAYERS - 1) { conn.send({ t: 'full' }); setTimeout(() => conn.close(), 300); return; }
        this.conns.set(conn.peer, conn);
        this.onJoin(conn.peer);
      });
      conn.on('data', (msg) => { if (msg && typeof msg === 'object') this.onMessage(conn.peer, msg); });
      const gone = () => { if (this.conns.delete(conn.peer)) this.onLeave(conn.peer); };
      conn.on('close', gone); conn.on('error', gone);
    });
    // Reconnect to the signalling server if the socket drops (existing games keep running).
    this.peer.on('disconnected', () => { try { this.peer.reconnect(); } catch {} });
  }
  send(id, msg) { const c = this.conns.get(id); if (c && c.open) c.send(msg); }
  broadcast(msg, except) { for (const [id, c] of this.conns) if (id !== except && c.open) c.send(msg); }
  kick(id) { const c = this.conns.get(id); if (c) c.close(); }
  close() { try { this.peer?.destroy(); } catch {} }
}

export class ClientNet {
  constructor() { this.onMessage = () => {}; this.onClose = () => {}; }
  connect(code, waitMs = 20000) {
    return new Promise((resolve, reject) => {
      const peer = newPeer();
      this.peer = peer;
      let done = false;
      const fail = (m, type) => { if (!done) { done = true; try { peer.destroy(); } catch {} reject(Object.assign(new Error(m), { type })); } };
      peer.on('error', (err) => { if (!done) fail(explain(err), err.type); else if (err.type !== 'peer-unavailable') this.onClose(explain(err)); });
      peer.on('open', () => {
        const conn = peer.connect(CONFIG.PEER_PREFIX + code.toUpperCase().trim(), { reliable: true, serialization: 'json' });
        this.conn = conn;
        conn.on('open', () => { done = true; resolve(); });
        conn.on('data', (msg) => { if (msg && typeof msg === 'object') this.onMessage(msg); });
        conn.on('close', () => this.onClose('The host left the game.'));
        conn.on('error', () => this.onClose('Lost connection to the host.'));
      });
      setTimeout(() => fail('Timed out joining. Check the code, or run the Connection Test.', 'timeout'), waitMs);
    });
  }
  send(msg) { if (this.conn && this.conn.open) this.conn.send(msg); }
  close() { try { this.peer?.destroy(); } catch {} }
}
