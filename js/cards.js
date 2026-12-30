// Power cards (monsters mode): after each wave everyone picks 1 of 3. The host checks every pick. Also difficulty.
export const CARDS = {
  triple: { ic: '❄️❄️❄️', name: 'Triple Throw', text: 'Every throw is 3 snowballs', max: 1 },
  big: { ic: '⚪', name: 'Giant Snowballs', text: 'Bigger and twice as strong', max: 2 },
  splash: { ic: '💥', name: 'Snow Burst', text: 'Hits spray everyone close by', max: 2 },
  quick: { ic: '⚡', name: 'Quick Hands', text: 'Throw much faster', max: 2 },
  pockets: { ic: '🎒', name: 'Deep Pockets', text: 'Carry 4 more, refill faster', max: 2 },
  boots: { ic: '🥾', name: 'Snow Boots', text: 'Run faster, jump higher', max: 2 },
  heart: { ic: '❤️‍🔥', name: 'Warm Heart', text: 'Hits chill you a lot less', max: 2 },
  buddy: { ic: '🤝', name: 'Super Thaw', text: 'Thaw friends fast from far away', max: 1 },
  army: { ic: '⛄', name: 'Snowman Army', text: 'Your snowmen throw too', max: 2 },
  strike: { ic: '🌨️', name: 'Blizzard Strikes', text: 'Two strikes to call in', max: 9, now: true },
};
export const DIFF = {
  easy: { name: 'Easy', ic: '🙂', count: 0.65, speed: 0.82, hurt: 0.55, hp: 0.6, aim: 2.4, wait: 1.7 },
  normal: { name: 'Normal', ic: '😎', count: 1, speed: 1, hurt: 1, hp: 1, aim: 1, wait: 1 },
  hard: { name: 'Hard', ic: '🥶', count: 1.35, speed: 1.15, hurt: 1.3, hp: 1.35, aim: 0.6, wait: 0.7 },
};
export const CARD_TIME = 10;
// Three different cards this player can still take.
export function dealCards(have) {
  const ids = Object.keys(CARDS).filter((k) => (have[k] || 0) < CARDS[k].max), out = [];
  while (out.length < 3 && ids.length) out.push(ids.splice(Math.floor(Math.random() * ids.length), 1)[0]);
  return out;
}
