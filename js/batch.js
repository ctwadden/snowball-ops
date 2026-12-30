// Fewer, bigger meshes: every mesh is a separate order to the graphics chip, and iPads choke on thousands of them.
import * as THREE from '../vendor/three.module.js';

// Join parts [{ geo, matrix, color? }] into one geometry (position, normal, uv, and colour when given).
function join(parts, colored) {
  let n = 0; const list = parts.map((p) => { const g = p.geo.index ? p.geo.toNonIndexed() : p.geo.clone(); g.applyMatrix4(p.matrix); n += g.attributes.position.count; return g; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = colored ? new Float32Array(n * 3) : null; let o = 0;
  list.forEach((g, i) => {
    const c = g.attributes.position.count, P = g.attributes.position.array, N = g.attributes.normal.array;
    // Mirrored parts (negative scale) would turn inside out: swap two corners of each triangle.
    if (parts[i].matrix.determinant() < 0) for (const [a, w] of [[P, 3], [N, 3], [g.attributes.uv?.array, 2]]) if (a) for (let t = 0; t < c; t += 3) for (let k = 0; k < w; k++) { const x = a[(t + 1) * w + k]; a[(t + 1) * w + k] = a[(t + 2) * w + k]; a[(t + 2) * w + k] = x; }
    pos.set(P, o * 3); nor.set(N, o * 3); if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    if (col) for (let k = 0; k < c; k++) { col[(o + k) * 3] = parts[i].color.r; col[(o + k) * 3 + 1] = parts[i].color.g; col[(o + k) * 3 + 2] = parts[i].color.b; }
    o += c; g.dispose();
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (col) out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.computeBoundingSphere(); return out;
}

// Merge everything in the scene that never moves, one mesh per material. `skip` = objects that do move or change.
export function batchStatic(scene, skip = []) {
  const no = new Set(skip.filter(Boolean)), sets = new Map(), pieces = new Map(); scene.updateMatrixWorld(true);
  const walk = (o, brk) => {
    if (o.userData.brk !== undefined) brk = o.userData.brk; o.userData.brkOf = brk;
    if (no.has(o) || !o.visible || o.isCamera) return;
    if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material) && o.geometry.attributes.normal && !o.children.length) {
      const k = o.material.uuid + (o.castShadow ? 1 : 0) + (o.receiveShadow ? 1 : 0) + o.renderOrder;
      if (!sets.has(k)) sets.set(k, []); sets.get(k).push(o);
    }
    for (const c of o.children) walk(c, brk);
  };
  walk(scene);
  for (const list of sets.values()) {
    if (list.length < 2 && list[0].userData.brkOf === undefined) { list[0].updateMatrixWorld(); list[0].matrixAutoUpdate = false; continue; }
    const a = list[0], m = new THREE.Mesh(join(list.map((o) => ({ geo: o.geometry, matrix: o.matrixWorld }))), a.material);
    m.castShadow = a.castShadow; m.receiveShadow = a.receiveShadow; m.renderOrder = a.renderOrder; m.matrixAutoUpdate = false; scene.add(m);
    let at = 0; for (const o of list) { const n = o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count, b = o.userData.brkOf; if (b !== undefined) { if (!pieces.has(b)) pieces.set(b, []); pieces.get(b).push({ m, at, n }); } at += n; o.parent.remove(o); }
  }
  return pieces;
}
// Take a breakable thing out of the big meshes (returns loose copies of its parts) or put it back.
export function pullPieces(list, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  for (const p of list) {
    if (p.keep) continue;
    const A = p.m.geometry.attributes, cut = (a) => a.array.slice(p.at * a.itemSize, (p.at + p.n) * a.itemSize); p.keep = cut(A.position);
    const geo = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv']) geo.setAttribute(k, new THREE.BufferAttribute(cut(A[k]), A[k].itemSize)); geo.translate(-x, 0, -z);
    const m = new THREE.Mesh(geo, p.m.material); m.castShadow = true; g.add(m);
    A.position.array.fill(0, p.at * 3, (p.at + p.n) * 3); touch(A.position, p);
  }
  return g;
}
export function putPieces(list) { for (const p of list) if (p.keep) { const a = p.m.geometry.attributes.position; a.array.set(p.keep, p.at * 3); p.keep = null; touch(a, p); } }
function touch(a, p) { a.addUpdateRange(p.at * 3, p.n * 3); a.needsUpdate = true; }

// A figure or vehicle: join the plain parts inside each moving joint, with their colours baked in.
// Parts that change (listed in `keep`, or stored in root.userData) are left alone. `key` shares the result between copies.
const cache = new Map(), shared = new Map();
function rigMat(m) {
  const k = m.flatShading ? 'f' : 's';
  if (!shared.has(k)) shared.set(k, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, flatShading: m.flatShading }));
  return shared.get(k);
}
export function compactRig(root, { keep = [], key = null } = {}) {
  const no = new Set(keep.filter(Boolean)); for (const v of Object.values(root.userData)) if (v?.isObject3D) no.add(v);
  const saved = key && cache.get(key), made = []; let i = 0; const nodes = []; root.traverse((o) => nodes.push(o));
  for (const node of nodes) {
    const sets = new Map();
    for (const o of node.children) {
      const m = o.material;
      if (!o.isMesh || no.has(o) || !o.visible || o.children.length || !m.isMeshStandardMaterial || m.map || m.transparent || m.metalness > 0.25 || m.side !== THREE.FrontSide || (m.emissive.getHex() && m.emissiveIntensity > 0.3)) continue;
      const mat = rigMat(m), k = mat.uuid + (o.castShadow ? 1 : 0); if (!sets.has(k)) sets.set(k, { mat, list: [], cast: o.castShadow }); sets.get(k).list.push(o);
    }
    for (const S of sets.values()) {
      if (S.list.length < 2) continue;
      let geo = saved && saved[i]; i++;
      if (!geo) { geo = join(S.list.map((o) => { o.updateMatrix(); return { geo: o.geometry, matrix: o.matrix, color: o.material.color }; }), true); if (!key) geo.userData.own = true; }
      made.push(geo);
      const m = new THREE.Mesh(geo, S.mat); m.castShadow = S.cast; m.receiveShadow = S.list[0].receiveShadow;
      for (const o of S.list) node.remove(o); node.add(m);
    }
  }
  if (key && !saved) cache.set(key, made);
  return root;
}
export function freeRig(root) { root.traverse((o) => { if (o.geometry?.userData.own) o.geometry.dispose(); }); }
