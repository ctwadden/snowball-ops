// Map layout + collision. Shared by host simulation, bots and rendering.
// Coordinates: x east/west, z north/south, y up. Units ~ metres.

export const MAP = { minX: -46, maxX: 46, minZ: -34, maxZ: 36 };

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
// Second floor (top at 4.5) with a stairwell hole along the back wall, and the roof.
box(0, -26.9, 23.2, 9.0, 0.3, 'floor', 4.2);
box(4.8, -32.5, 13.6, 2.2, 0.3, 'floor', 4.2);
box(-10.8, -32.5, 1.6, 2.2, 0.3, 'floor', 4.2);
box(0, -28, 24, 12, 0.4, 'roof', 8.6, { kind: 'school' });
// Stairs: 12 steps rising west to east along the back wall.
for (let i = 0; i < 12; i++) box(-10 + (i + 0.5) * (8 / 12), -32.5, 8 / 12, 2.2, (i + 1) * 0.375, 'stair');
// Lockers downstairs, staff-room table upstairs.
box(-11.25, -27, 0.7, 6, 2.0, 'locker');
box(11.25, -27, 0.7, 6, 2.0, 'locker');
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
];
for (const [x, z] of TREES) box(x, z, 1.1, 1.1, 6, 'tree', 0, { kind: 'tree', hidden: true });

// Flagpole.
export const FLAG = [6, -16];
box(FLAG[0], FLAG[1], 0.3, 0.3, 9, 'pole', 0, { hidden: true });

// Snow piles: stand on/near one to refill snowballs.
export const PILES = [[-35, -6], [35, 6], [0, 0], [-20, 20], [20, -20], [-8, -18], [26, 26], [-30, 4], [30, -14]];
export const PILE_RADIUS = 2.4;

// Boundary walls (invisible; snowbanks drawn over them).
box(0, MAP.maxZ + 1, 100, 2, 4, 'none', 0, { hidden: true });
box(MAP.minX - 1, 0, 2, 80, 4, 'none', 0, { hidden: true });
box(MAP.maxX + 1, 0, 2, 80, 4, 'none', 0, { hidden: true });

// Capture-the-flag bases (inside the forts).
// King of the Hill: the hot-cocoa zone moves between these open spots.
export const HILLS = [[0, 0], [-22, -14], [22, 14], [10, -14]];
export const FLAG_HOMES = { red: [-38, -6], blue: [38, 6] };

export const SPAWNS = {
  red: [[-41, -6], [-41, -3], [-41, -9], [-43, -1], [-43, -11], [-43, -6]],
  blue: [[41, 6], [41, 3], [41, 9], [43, 1], [43, 11], [43, 6]],
  any: [[-41, -6], [41, 6], [-30, 28], [32, 28], [-38, 24], [40, -20], [0, 18], [-20, -16], [16, -24], [24, 12], [-10, 8], [8, 26]],
};

for (const b of BOXES) { b.top = b.y0 + b.h; }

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
];

// Highest surface under (x,z) that the feet at y can step onto.
export function groundAt(x, z, y, r = 0.3) {
  let g = 0;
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
  pos.z = Math.max(MAP.minZ + 3 + r, Math.min(MAP.maxZ - r, pos.z));
}

// Is a point inside solid geometry (or the ground)?
export function solidAt(x, y, z) {
  if (y <= 0) return true;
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
