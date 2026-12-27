// Dress-up: what you can wear, and what playing unlocks (XP is saved on this device).
// xp: 0 = free from the start. win: true = beat the Yeti once.
export const COLOURS = [
  { k: 'auto', name: 'Game colour', hex: null, xp: 0 }, { k: 'pink', name: 'Pink', hex: 0xff6fb5, xp: 0 }, { k: 'purple', name: 'Purple', hex: 0x9b5de5, xp: 0 },
  { k: 'sky', name: 'Sky blue', hex: 0x4db8ff, xp: 0 }, { k: 'teal', name: 'Teal', hex: 0x14b8a6, xp: 0 }, { k: 'green', name: 'Green', hex: 0x4fbf4a, xp: 0 },
  { k: 'yellow', name: 'Yellow', hex: 0xffd23f, xp: 0 }, { k: 'orange', name: 'Orange', hex: 0xff8a2f, xp: 0 }, { k: 'red', name: 'Red', hex: 0xe8483f, xp: 0 }, { k: 'white', name: 'Snow white', hex: 0xf3f7fc, xp: 0 },
];
export const HATS = [
  { k: 'pom', name: 'Pom-pom', ic: '🧶', xp: 0 }, { k: 'bunny', name: 'Bunny ears', ic: '🐰', xp: 0 }, { k: 'cat', name: 'Cat ears', ic: '🐱', xp: 0 }, { k: 'bow', name: 'Big bow', ic: '🎀', xp: 0 },
  { k: 'elf', name: 'Elf hat', ic: '🧝', xp: 500 }, { k: 'antlers', name: 'Antlers', ic: '🦌', xp: 1500 }, { k: 'tophat', name: 'Top hat', ic: '🎩', xp: 3000 },
  { k: 'unicorn', name: 'Unicorn horn', ic: '🦄', xp: 5000 }, { k: 'crown', name: 'Crown', ic: '👑', xp: 8000 }, { k: 'yeti', name: 'Yeti horns', ic: '👹', xp: 0, win: true },
];
export const TRAILS = [
  { k: 'none', name: 'Plain', ic: '⚪', xp: 0 }, { k: 'sparkle', name: 'Sparkles', ic: '✨', xp: 0 }, { k: 'hearts', name: 'Hearts', ic: '💖', xp: 1000 },
  { k: 'stars', name: 'Stars', ic: '⭐', xp: 2200 }, { k: 'rainbow', name: 'Rainbow', ic: '🌈', xp: 4000 },
];
const LISTS = { hat: HATS, coat: COLOURS, acc: COLOURS, trail: TRAILS };
export const DEFAULT_LOOK = { hat: 'pom', coat: 'auto', acc: 'auto', trail: 'none' };

// Anything that came over the network or out of storage: keep only choices we know.
export function cleanLook(l) {
  const out = { ...DEFAULT_LOOK };
  if (l && typeof l === 'object') for (const p of Object.keys(LISTS)) if (LISTS[p].some((x) => x.k === l[p])) out[p] = l[p];
  return out;
}
export const coatHex = (l) => COLOURS.find((x) => x.k === l?.coat)?.hex ?? null;
export const accHex = (l) => COLOURS.find((x) => x.k === l?.acc)?.hex ?? null;
export function randomLook() {
  const pick = (a) => a[Math.floor(Math.random() * a.length)].k;
  return { hat: pick(HATS.filter((h) => !h.win)), coat: 'auto', acc: pick(COLOURS), trail: 'none' };
}

const num = (k) => Number(localStorage.getItem(k) || 0);
export const myXp = () => num('snowops.xp');
export const beatYeti = () => localStorage.getItem('snowops.yetiwin') === '1';
export const unlocked = (x, xp = myXp(), won = beatYeti()) => (x.win ? won : xp >= x.xp);
// Everything that became wearable between two points in time.
export function newlyUnlocked(xp0, won0, xp1, won1) {
  return [...HATS, ...TRAILS].filter((x) => !unlocked(x, xp0, won0) && unlocked(x, xp1, won1));
}
export function savedLook() {
  let l = null; try { l = JSON.parse(localStorage.getItem('snowops.look') || 'null'); } catch {}
  const out = cleanLook(l);
  if (!unlocked(HATS.find((h) => h.k === out.hat))) out.hat = 'pom';
  if (!unlocked(TRAILS.find((h) => h.k === out.trail))) out.trail = 'none';
  return out;
}
export const saveLook = (l) => localStorage.setItem('snowops.look', JSON.stringify(cleanLook(l)));
export const savedKid = () => localStorage.getItem('snowops.kid') === '1';
export const saveKid = (on) => localStorage.setItem('snowops.kid', on ? '1' : '0');
