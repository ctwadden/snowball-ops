// Face photo: webcam or upload -> circle crop -> small JPEG data URL.
// The photo lives only in this browser (localStorage if "remember" is ticked) and is sent
// straight to the other players in the match. Nothing is uploaded to a server.

const SIZE = 128;
// PeerJS JSON messages max out at 16,300 bytes, so each face must stay well under that.
const MAX_CHARS = 12000;
function smallJpeg(canvas) {
  for (let q = 0.85; q > 0.3; q -= 0.08) { const d = canvas.toDataURL('image/jpeg', q); if (d.length <= MAX_CHARS) return d; }
  return canvas.toDataURL('image/jpeg', 0.3);
}
const KEY = 'snowops.face.';

export function savedFace(email) { try { return localStorage.getItem(KEY + (email || 'local')); } catch { return null; } }
export function saveFace(email, data) { try { localStorage.setItem(KEY + (email || 'local'), data); } catch {} }
export function forgetFace(email) { try { localStorage.removeItem(KEY + (email || 'local')); } catch {} }

// Cartoon face for players with no photo (and bots).
export function defaultFace(seed = 0) {
  const c = document.createElement('canvas'); c.width = c.height = SIZE;
  const g = c.getContext('2d');
  const tones = ['#f1c6a6', '#e0a982', '#c68863', '#8d5a3b', '#f5d3b8', '#b07250'];
  g.fillStyle = tones[Math.abs(seed) % tones.length]; g.fillRect(0, 0, SIZE, SIZE);
  // rosy cheeks
  g.save(); g.scale(SIZE / 160, SIZE / 160);
  g.fillStyle = 'rgba(255,90,90,.35)';
  g.beginPath(); g.arc(46, 100, 14, 0, 7); g.arc(114, 100, 14, 0, 7); g.fill();
  g.fillStyle = '#2b2233';
  g.beginPath(); g.arc(56, 72, 9, 0, 7); g.arc(104, 72, 9, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(59, 69, 3, 0, 7); g.arc(107, 69, 3, 0, 7); g.fill();
  g.strokeStyle = '#2b2233'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.arc(80, 98, 24, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.ellipse(80, 88, 7, 5, 0, 0, 7); g.fill();
  g.restore();
  return smallJpeg(c);
}

export class FaceEditor {
  constructor(canvas) {
    this.canvas = canvas; this.g = canvas.getContext('2d');
    this.img = null; this.zoom = 1; this.ox = 0; this.oy = 0;
    let drag = null;
    canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, ox: this.ox, oy: this.oy }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const k = canvas.width / canvas.getBoundingClientRect().width;
      this.ox = drag.ox + (e.clientX - drag.x) * k; this.oy = drag.oy + (e.clientY - drag.y) * k; this.draw();
    });
    canvas.addEventListener('pointerup', () => { drag = null; });
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); this.setZoom(this.zoom * (e.deltaY < 0 ? 1.08 : 0.93)); }, { passive: false });
  }
  setImage(img) { this.img = img; this.zoom = 1; this.ox = 0; this.oy = 0; this.draw(); }
  setZoom(z) { this.zoom = Math.max(0.5, Math.min(4, z)); this.draw(); }
  _paint(g, S, scaleK) {
    const img = this.img; if (!img) return;
    const iw = img.videoWidth || img.naturalWidth || img.width, ih = img.videoHeight || img.naturalHeight || img.height;
    const base = S / Math.min(iw, ih);
    const s = base * this.zoom;
    const w = iw * s, h = ih * s;
    g.drawImage(img, (S - w) / 2 + this.ox * scaleK, (S - h) / 2 + this.oy * scaleK, w, h);
  }
  draw() {
    const g = this.g, S = this.canvas.width;
    g.clearRect(0, 0, S, S);
    g.fillStyle = '#1b2a3d'; g.fillRect(0, 0, S, S);
    this._paint(g, S, 1);
    // Circle guide.
    g.save(); g.fillStyle = 'rgba(8,16,28,.62)';
    g.beginPath(); g.rect(0, 0, S, S); g.arc(S / 2, S / 2, S * 0.42, 0, Math.PI * 2, true); g.fill('evenodd');
    g.strokeStyle = '#ffffffcc'; g.lineWidth = 3; g.beginPath(); g.arc(S / 2, S / 2, S * 0.42, 0, Math.PI * 2); g.stroke();
    g.restore();
  }
  // Output: square JPEG of the circle area.
  export() {
    if (!this.img) return null;
    const S = this.canvas.width;
    const full = document.createElement('canvas'); full.width = full.height = S;
    this._paint(full.getContext('2d'), S, 1);
    const out = document.createElement('canvas'); out.width = out.height = SIZE;
    const r = S * 0.42;
    out.getContext('2d').drawImage(full, S / 2 - r, S / 2 - r, r * 2, r * 2, 0, 0, SIZE, SIZE);
    return smallJpeg(out);
  }
}

export function loadImage(src) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
}

// Validate a face that came over the network before drawing it.
export function safeFaceData(d) {
  return typeof d === 'string' && d.length <= 15000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(d) ? d : null;
}
