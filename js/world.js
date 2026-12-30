// Map layout + collision. Shared by host simulation, bots and rendering.
// Coordinates: x east/west, z north/south, y up. Units ~ metres.

// The schoolyard (x -46..46, z -34..36) plus the Back Field to the south and the side yards (bigger map, Dec 2026).
export const MAP = { minX: -64, maxX: 64, minZ: -34, maxZ: 78 };

// Solid boxes: x,z = centre; w (x size), d (z size); y0 bottom, h height; m = material key.
export const BOXES = [];
function box(x, z, w, d, h, m, y0 = 0, extra = {}) { BOXES.push({ x, z, w, d, h, y0, m, ...extra }); }

// School building along the north edge: solid east and west wings...
box(-26, -31, 28, 6, 9, 'brick', 0, { kind: 'school' });
box(26, -31, 28, 6, 9, 'brick', 0, { kind: 'school' });
// ...and a two-storey middle wing you can go inside (x -12..12, z -34..-22).
export const WING = { x0: -12, x1: 12, z0: -34, z1: -22, floor2: 4.5, roof: 9 };
box(0, -33.8, 24, 0.4, 9, 'brick', 0, { kind: 'wall' });                 // back wall
box(-11.8, -28, 0.4, 12, 9, 'brick', 0, { kind: 'wall' });               // west wall
box(11.8, -28, 0.4, 12, 9, 'brick', 0, { kind: 'wall' });                // east wall
// Front wall, ground floor: open doorway in the middle (x -1.6..1.6, 2.8 high).
box(-6.8, -22.2, 10.4, 0.4, 4.5, 'brick', 0, { kind: 'front' });
box(6.8, -22.2, 10.4, 0.4, 4.5, 'brick', 0, { kind: 'front' });
box(0, -22.2, 3.2, 0.4, 1.7, 'brick', 2.8, { kind: 'front' });
// Front wall, upstairs: four open windows (y 5.4..6.8) to throw from.
box(0, -22.2, 24, 0.4, 0.9, 'brick', 4.5, { kind: 'front' });
box(0, -22.2, 24, 0.4, 2.2, 'brick', 6.8, { kind: 'front' });
for (const [a, b] of [[-12, -9], [-7, -4], [-2, 2], [4, 7], [9, 12]]) box((a + b) / 2, -22.2, b - a, 0.4, 1.4, 'brick', 5.4, { kind: 'front' });
// Two wide staircases you walk straight onto from the front of the room (kids on iPads could not find the old
// corner stairs): ground → 2nd floor up the west side, 2nd floor → roof hatch up the east side.
// Each flight: 12 steps, 0.375 m rise, 0.8 m deep, 3 m wide, climbing from the front (z -24) to the back wall.
export const STAIRS = [{ x0: -11.6, x1: -8.4, base: 0 }, { x0: 8.4, x1: 11.6, base: 4.5 }];
for (const S of STAIRS) for (let i = 0; i < 12; i++) box((S.x0 + S.x1) / 2, -24 - (i + 0.5) * 0.8, S.x1 - S.x0, 0.8, (i + 1) * 0.375, 'stair', S.base);
// Second floor (top 4.5): everything except the west stairwell.
box(1.6, -27.9, 20, 11.4, 0.3, 'floor', 4.2);
// Roof (top 9) with a hatch over the east stairs.
box(-1.9, -28, 20.2, 12, 0.4, 'roof', 8.6, { kind: 'school' });
box(10.1, -23.6, 3.8, 3.2, 0.4, 'roof', 8.6, { kind: 'school' });
// Low snow wall around the roof edge (crouch behind it to throw down at people).
box(0, -21.9, 24, 0.5, 0.8, 'snowblock', 9);
box(-11.75, -28, 0.5, 12, 0.8, 'snowblock', 9);
box(-5, -30, 2.0, 1.4, 1.0, 'none', 9, { hidden: true });                 // rooftop AC unit (drawn in decor.js)
// Lockers downstairs (east wall; the west wall has the stairs), staff-room table upstairs.
box(11.25, -30.5, 0.7, 5, 2.0, 'locker');
box(6, -27, 3, 1.4, 0.85, 'woodtable', 4.5);
// Gym wing.
box(-30, -24, 18, 8, 7, 'brick', 0, { kind: 'school' });
// Portable classroom (west) + steps.
box(-26, 14, 12, 7, 3.4, 'wood', 0.4, { kind: 'portable' });
box(-26, 14, 12, 7, 0.4, 'skirt', 0);
box(-26, 18.4, 2.2, 1.8, 0.45, 'wood', 0);
// School bus (centre-east), body sits on wheels.
box(10, 4, 12, 2.7, 2.8, 'bus', 0.55, { kind: 'bus' });
box(10, 4, 11, 2.4, 0.55, 'dark', 0);
// Snow-block stairs up the back of the bus (to the Frost Scope on its roof).
box(16.7, 4, 1.4, 2.4, 2.9, 'snowblock');
box(18.1, 4, 1.4, 2.4, 2.0, 'snowblock');
box(19.5, 4, 1.4, 2.4, 1.0, 'snowblock');
// Dumpster by the gym.
box(-14, -23.5, 3.6, 2, 1.7, 'green', 0);
// Picnic tables (low, can hop on).
box(18, -16, 3.2, 1.6, 0.8, 'woodtable', 0);
box(-6, 22, 3.2, 1.6, 0.8, 'woodtable', 0);
// Hot chocolate table by the portable.
box(-21, 19.5, 1.2, 1.2, 0.8, 'woodtable', 0);

// Snow forts (low walls, crouch behind them). West = Staff Room base, East = Hallway base.
function fort(cx, cz, flip) {
  const s = flip ? -1 : 1;
  box(cx + 3 * s, cz, 1, 7, 1.25, 'snowblock');
  box(cx, cz - 3.5, 6, 1, 1.25, 'snowblock');
  box(cx, cz + 3.5, 6, 1, 1.25, 'snowblock');
}
fort(-36, -6, false);
fort(36, 6, true);
// Mid-field walls.
box(-12, -4, 1, 5, 1.2, 'snowblock');
box(-4, 12, 6, 1, 1.2, 'snowblock');
box(2, -12, 5, 1, 1.2, 'snowblock');
box(22, 18, 1, 6, 1.2, 'snowblock');
box(26, -6, 5, 1, 1.2, 'snowblock');
box(-22, -12, 5, 1, 1.2, 'snowblock');
box(-30, 26, 1, 5, 1.2, 'snowblock');
box(32, 24, 5, 1, 1.2, 'snowblock');
// A big snow wall you can climb onto via the small block.
box(0, 28, 10, 2.5, 2.2, 'snowblock');
box(-6, 28, 2, 2.5, 1.1, 'snowblock');

// Staff parking along the south edge: parked cars you can hide behind or hop onto.
export const CARS = [
  { x: -11, z: 33.6, ry: 0, color: 0xc0392b }, { x: -5.5, z: 33.6, ry: Math.PI, color: 0x2c3e50 },
  { x: 6, z: 33.6, ry: 0, color: 0xecf0f1, van: true }, { x: 20, z: 33.6, ry: Math.PI, color: 0x2e86de }, { x: 34, z: 33.6, ry: 0, color: 0x27ae60 },
];
for (const c of CARS) box(c.x, c.z, c.van ? 4.9 : 4.4, 1.9, c.van ? 2.0 : 1.45, 'car', 0, { kind: 'car', hidden: true });

// Trees (collide as boxes).
export const TREES = [
  [-42, 30], [-38, 33], [40, 31], [43, 26], [-43, 12], [44, -12], [-44, -14], [14, 31], [-16, 32], [28, 32], [42, -28], [-44, 24],
  // Back Field woods and side yards.
  [-60, 74], [-52, 76], [-30, 75], [-12, 76], [8, 74], [24, 76], [44, 75], [60, 73], [-61, 52], [61, 58], [-62, 30], [62, 34],
  [-60, -6], [61, -20], [-58, -28], [58, -30], [-48, 50], [48, 56], [-24, 50], [16, 62], [-8, 70], [-40, 44], [42, 40], [60, 8], [-62, 16],
];
for (const [x, z] of TREES) box(x, z, 1.1, 1.1, 6, 'tree', 0, { kind: 'tree', hidden: true });

// Flagpole.
export const FLAG = [6, -16];
box(FLAG[0], FLAG[1], 0.3, 0.3, 9, 'pole', 0, { hidden: true });

// Snow piles: stand on/near one to refill snowballs.
export const PILES = [[-35, -6], [35, 6], [0, 0], [-20, 20], [20, -20], [-8, -18], [26, 26], [-30, 4], [30, -14], [-20, 52], [20, 50], [0, 68], [-52, 30], [52, 18], [42, 70], [-50, 68], [-55, -14], [56, 0]];
export const PILE_RADIUS = 2.4;

// ---------- The Back Field (south of the parking lot) and side yards ----------
// Sledding Hill (west): a real, smooth hill to sled down, Frost Scope on top. Small snow bumps to jump off.
export const SLED_HILL = { x: -36, z: 58 };
// Round snow mounds: r = where the slope ends, h = height, flat = radius of the level top.
export const MOUNDS = [{ x: SLED_HILL.x, z: SLED_HILL.z, r: 13, h: 5, flat: 2.6 }, { x: -20, z: 60, r: 3.6, h: 1.0, flat: 0.3 }, { x: -34, z: 40, r: 3.6, h: 1.0, flat: 0.3 }, { x: 14, z: 58, r: 3.6, h: 1.0, flat: 0.3 }, { x: 20, z: 8, r: 3.4, h: 0.9, flat: 0.3 }, { x: -18, z: 5, r: 3.4, h: 0.9, flat: 0.3 }];
export function moundAt(x, z) {
  let g = 0;
  for (const m of MOUNDS) { const d = Math.hypot(x - m.x, z - m.z); if (d < m.r) g = Math.max(g, d < m.flat ? m.h : m.h * (0.5 + 0.5 * Math.cos((d - m.flat) / (m.r - m.flat) * Math.PI))); }
  return g;
}
// Frozen pond (east) with ice-fishing huts to hide behind.
export const POND = { x: 30, z: 60, r: 10 };
box(24, 55, 2.6, 2.4, 2.3, 'wood', 0, { kind: 'hut' });
box(37, 64, 2.6, 2.4, 2.3, 'wood', 0, { kind: 'hut' });
box(31, 52, 2.6, 2.4, 2.3, 'wood', 0, { kind: 'hut' });
// Snow castle (middle): four walls with gaps, corner towers you can climb, Snow Mind in the middle.
export const CASTLE = { x: 0, z: 58 };
for (const s of [-1, 1]) {
  box(CASTLE.x + s * 4, CASTLE.z - 7, 5, 1, 2.2, 'snowblock'); box(CASTLE.x + s * 4, CASTLE.z + 7, 5, 1, 2.2, 'snowblock');
  box(CASTLE.x - 7, CASTLE.z + s * 4, 1, 5, 2.2, 'snowblock'); box(CASTLE.x + 7, CASTLE.z + s * 4, 1, 5, 2.2, 'snowblock');
  for (const t of [-1, 1]) {
    box(CASTLE.x + s * 7, CASTLE.z + t * 7, 2.2, 2.2, 3.2, 'snowblock');                      // tower
    box(CASTLE.x + s * 5.5, CASTLE.z + t * 5.5, 1.2, 1.2, 1.2, 'snowblock');                  // step...
    box(CASTLE.x + s * 6.3, CASTLE.z + t * 6.3, 0.9, 0.9, 2.2, 'snowblock');                  // ...and up onto the tower
  }
}
// Snow walls and forts scattered around the Back Field and side yards.
for (const [x, z, w, d] of [[-14, 46, 6, 1], [14, 46, 6, 1], [-52, 42, 1, 6], [52, 42, 1, 6], [-20, 68, 6, 1], [20, 70, 6, 1], [-54, 10, 1, 6], [54, -8, 1, 6], [-52, -22, 6, 1], [52, 24, 6, 1], [0, 44, 4, 1], [-44, 72, 6, 1], [46, 72, 6, 1]]) box(x, z, w, d, 1.25, 'snowblock');
fort(-55, 58, false);
fort(56, 46, true);

// Boundary walls (invisible; snowbanks drawn over them).
box(0, MAP.maxZ + 1, MAP.maxX - MAP.minX + 4, 2, 4, 'none', 0, { hidden: true });
box(MAP.minX - 1, (MAP.minZ + MAP.maxZ) / 2, 2, MAP.maxZ - MAP.minZ + 4, 4, 'none', 0, { hidden: true });
box(MAP.maxX + 1, (MAP.minZ + MAP.maxZ) / 2, 2, MAP.maxZ - MAP.minZ + 4, 4, 'none', 0, { hidden: true });
// Behind the side yards, north of where the school ends (x beyond ±40).
box(-52, MAP.minZ - 1, 26, 2, 4, 'none', 0, { hidden: true });
box(52, MAP.minZ - 1, 26, 2, 4, 'none', 0, { hidden: true });

// Capture-the-flag bases (inside the forts).
// King of the Hill: the hot-cocoa zone moves between these open spots.
export const HILLS = [[0, 0], [-22, -14], [22, 14], [10, -14], [0, 58]];
export const FLAG_HOMES = { red: [-38, -6], blue: [38, 6] };

export const SPAWNS = {
  red: [[-41, -6], [-41, -3], [-41, -9], [-43, -1], [-43, -11], [-43, -6]],
  blue: [[41, 6], [41, 3], [41, 9], [43, 1], [43, 11], [43, 6]],
  any: [[-41, -6], [41, 6], [-32.5, 28], [32, 28], [-38, 24], [40, -20], [0, 18], [-20, -16], [16, -24], [24, 12], [-10, 8], [8, 26], [-48, 64], [44, 66], [0, 72], [-58, 30], [58, 36], [-56, -16], [56, -12]],
};

for (const b of BOXES) { b.top = b.y0 + b.h; }
// Things a tank shell, a rocket or the tank itself can smash. They get rebuilt after a while. (Roof walls, castle towers and the steps up the bus stay.)
BOXES.forEach((b, i) => { b.i = i; b.brk = b.kind === 'tree' ? 'tree' : b.kind === 'car' ? 'car' : b.kind === 'hut' ? 'hut' : b.m === 'woodtable' && b.y0 === 0 ? 'table' : b.m === 'green' ? 'bin' : b.m === 'snowblock' && b.y0 === 0 && !(Math.abs(b.z - 4) < 0.1 && b.x > 16 && b.x < 20) && !(b.w < 2.3 && b.d < 2.3) ? 'wall' : null; });
export function setBroken(i, on) { const b = BOXES[i]; if (!b?.brk) return null; b.off = !!on; b.top = on ? -9 : b.y0 + b.h; return b; }
// Distance from a point to a box, seen from above.
export const boxDist = (b, x, z) => Math.hypot(Math.max(0, Math.abs(x - b.x) - b.w / 2), Math.max(0, Math.abs(z - b.z) - b.d / 2));

const STEP = 0.5;

// Dynamic obstacles (snowmen). Same shape as BOXES entries plus {snowman: id}.
export const DYN = [];
const LISTS = [BOXES, DYN];

// Pickups. y = the height you stand at (or the table top) to grab it.
export const POWER_SPOTS = [
  { kind: 'snipe', x: 10, y: 3.35, z: 4 },     // bus roof
  { kind: 'snipe', x: 0, y: 2.2, z: 28 },      // big snow wall
  { kind: 'blaster', x: 6, y: 0, z: -30 },     // inside the school, ground floor
  { kind: 'blaster', x: 36, y: 0, z: -20 },
  { kind: 'bombs', x: -16, y: 0, z: 0 },
  { kind: 'bombs', x: 18, y: 0, z: -6 },
  { kind: 'cocoa', x: 6, y: 5.35, z: -27 },    // staff room, upstairs
  { kind: 'cocoa', x: -21, y: 0.8, z: 19.5 },  // by the portable
  { kind: 'rocket', x: -46, y: 0, z: 12 },     // one rocket launcher near each team's fort
  { kind: 'rocket', x: 46, y: 0, z: -12 },
  { kind: 'snipe', x: SLED_HILL.x, y: 5, z: SLED_HILL.z },   // top of Sledding Hill
  { kind: 'mind', x: CASTLE.x, y: 0, z: CASTLE.z },             // inside the snow castle
  { kind: 'traps', x: -14, y: 0, z: 40 },
  { kind: 'traps', x: 52, y: 0, z: 30 },
  { kind: 'traps', x: -54, y: 0, z: -4 },
  { kind: 'bombs', x: 30, y: 0, z: 70 },
  { kind: 'cocoa', x: 24, y: 0, z: 57.6 },     // by an ice-fishing hut
];

// Highest surface under (x,z) that the feet at y can step onto.
export function groundAt(x, z, y, r = 0.3) {
  let g = moundAt(x, z);
  for (const L of LISTS) for (const b of L) {
    if (b.m === 'none') continue;
    if (Math.abs(x - b.x) < b.w / 2 + r * 0.5 && Math.abs(z - b.z) < b.d / 2 + r * 0.5) {
      if (b.top <= y + STEP && b.top > g) g = b.top;
    }
  }
  return g;
}

// Push a cylinder (feet y, height h, radius r) out of boxes in XZ. Mutates pos {x,y,z}.
export function collide(pos, r = 0.4, h = 1.8, skip = null) {
  for (let iter = 0; iter < 2; iter++) {
    for (const L of LISTS) for (const b of L) {
      if (b === skip) continue;
      if (b.top <= pos.y + STEP || b.y0 >= pos.y + h) continue;
      const hw = b.w / 2, hd = b.d / 2;
      const cx = Math.max(b.x - hw, Math.min(pos.x, b.x + hw));
      const cz = Math.max(b.z - hd, Math.min(pos.z, b.z + hd));
      let dx = pos.x - cx, dz = pos.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2);
        pos.x = cx + (dx / d) * r; pos.z = cz + (dz / d) * r;
      } else {
        // Centre inside box: push out along the shallowest axis.
        const px = hw + r - Math.abs(pos.x - b.x), pz = hd + r - Math.abs(pos.z - b.z);
        if (px < pz) pos.x += Math.sign(pos.x - b.x || 1) * px; else pos.z += Math.sign(pos.z - b.z || 1) * pz;
      }
    }
  }
  pos.x = Math.max(MAP.minX + r, Math.min(MAP.maxX - r, pos.x));
  pos.z = Math.max(MAP.minZ + r, Math.min(MAP.maxZ - r, pos.z)); // the school back wall (z -33.6) stops you; no earlier cut-off
}

// Is a point inside solid geometry (or the ground)?
export function solidAt(x, y, z) {
  if (y <= 0 || (y < 5 && y <= moundAt(x, z))) return true;
  for (const L of LISTS) for (const b of L) {
    if (y > b.y0 && y < b.top && Math.abs(x - b.x) < b.w / 2 && Math.abs(z - b.z) < b.d / 2) return b;
  }
  return false;
}

// Line of sight between two points (coarse sampling), used by bots.
export function clearLine(a, b) {
  const steps = Math.ceil(a.distanceTo(b) / 0.5);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (solidAt(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t)) return false;
  }
  return true;
}

export function addSnowman(id, x, z, y0 = 0) {
  removeSnowman(id);
  DYN.push({ x, z, w: 1.0, d: 1.0, h: 1.75, y0, top: y0 + 1.75, m: 'snowman', snowman: id });
}
export function removeSnowman(id) { const i = DYN.findIndex((b) => b.snowman === id); if (i >= 0) DYN.splice(i, 1); }

// Mounted snow machine guns (ry = the way they face) and the snow tank's garage.
export const TURRETS = [{ x: -29.5, z: -6, ry: -Math.PI / 2 }, { x: 29.5, z: 6, ry: Math.PI / 2 }, { x: 0, z: 28.4, ry: 0, y: 2.2 }];
export const TANK_HOME = { x: 3, z: 16, ry: 0 };
// Weight yards: stand at a bench, press E, tap in the green to lift. Reps make throws stronger.
// Benches face the field so you can watch for trouble while you lift.
export const GYMS = [{ x: -31.6, z: -16.5, ry: Math.PI }, { x: -28.4, z: -16.5, ry: Math.PI }, { x: 28.4, z: 16.5, ry: 0 }, { x: 31.6, z: 16.5, ry: 0 }];
export function nearGym(x, z, r = 2.2) { for (let i = 0; i < GYMS.length; i++) if (Math.hypot(x - GYMS[i].x, z - GYMS[i].z) < r) return i; return -1; }
export const HELI_HOME = { x: 27, z: -21, ry: Math.PI };
export const PATROL_ROUTE = [[-16, 9], [17, 9], [17, -9], [-16, -9]];
export function setVehicleBox(id, x, z, on, y = 0) {
  let b = DYN.find((q) => q.vehicle === id);
  if (!on) { if (b) DYN.splice(DYN.indexOf(b), 1); return null; }
  const heli = id === 'heli';
  if (!b) { b = { w: heli ? 3.4 : 3.0, d: heli ? 3.4 : 3.0, h: heli ? 2.3 : 1.9, y0: 0, top: 1.9, m: 'vehicle', vehicle: id }; DYN.push(b); }
  b.x = x; b.z = z; b.y0 = y; b.top = y + b.h; return b;
}

export function insideWing(x, z) { return x > WING.x0 && x < WING.x1 && z > WING.z0 && z < WING.z1; }

export function nearPile(x, z) {
  for (const [px, pz] of PILES) if ((x - px) ** 2 + (z - pz) ** 2 < PILE_RADIUS ** 2) return true;
  return false;
}
