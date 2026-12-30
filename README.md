# Snowball Ops: Staff Snowball Showdown

A first-person snowball fight for school staff. It runs in any modern browser (Chrome or Edge recommended) and supports up to 12 players. One teacher hosts and everyone else joins with a 4-letter code.

## How it plays
- **Body heat:** snowball hits cool you down (40%, headshots 60%). At 0 you freeze solid in an ice block: you can't move or throw, but you can look around. You thaw in about 4 seconds, and every snowball that hits you while you're frozen keeps you frozen longer (10 seconds at most).
- **Snow down the jacket:** right next to an enemy, press **F** or right-click to freeze them instantly.
- **Modes:** Capture the Flag (default; first to 3 captures), Team Freeze (team freeze count), Free-for-all.
- **Family vs. Snow Monsters** (mode): everyone is on one team, up to 11 minutes. Five waves of Snow Imps, Snow Bandits and Ice Brutes, then the Yeti (health bar top right; when a red ring shows, jump or run). The number of monsters and the Yeti's health grow with the number of players. No friendly fire. Stand next to a frozen teammate to thaw them 3x faster. Logic: `js/monsters.js`; numbers: `C` and `MON` in `js/shared.js`.
- **Power cards:** after each monster wave everyone picks one of three powers. List and odds: `js/cards.js` (difficulty levels too).
- **Skies and music:** sunset, sunny, dusk, blizzard and northern lights (`js/sky.js`); music is made in the browser and reacts to the action (`js/music.js`).
- **Sleds:** H or 🛷 anywhere; Sledding Hill and the snow bumps are real slopes (`js/sled.js`, `MOUNDS` in `js/world.js`).
- **Snow Tank:** view from inside (`js/cockpit.js`), C or 👁 for outside. Shells, launcher rockets, Blizzard Strikes and ramming smash snow walls, huts, tables, the dumpster, trees and cars. The host decides what breaks (`wreck` in `js/host.js`) and rebuilds it after 50 seconds (`WRECK_BACK`).
- **Speed:** `js/batch.js` joins everything that stands still into a few big meshes; breakable things can be cut out of those and put back.
- **Little Kid helper 🧸** (any mode, per player): throws bend toward an enemy near the crosshair, hits do half and no single hit freezes you, and you warm up and thaw twice as fast. Turn it on before joining, in the menu, or (host) from the player list.
- **Dress up 🎀:** hats, coat colour, hat-and-scarf colour and snowball trails. Some unlock with XP, one by beating the Yeti (saved on the device). In team modes the coat shows the team colour. List: `js/look.js`.
- **Controls:** WASD to move, mouse to aim, hold the click to charge and release to throw. Space jumps, Shift sprints, C crouches, Tab shows scores, Esc opens the menu. Stand in a blue ring to refill snowballs.
- The host can add bots to fill out small games.
- **Snowman shield:** press **Q** (costs 3 snowballs, two at a time). The key bar along the bottom of the screen shows every action key and lights up when you can use it.
- **Snow Chopper (2 seats):** first person to press **E** flies (right-click fires snow rockets); a teammate who presses **E** next to it rides as the gunner with free mouse aim. Flying alone, left-click is the nose gun and **B** calls a bot gunner. In every vehicle the crosshair becomes a bullseye: shots land exactly where it points, with distance and an "ON TARGET" lock.
- **Weight Yard:** two lifting areas (orange on the radar). Press **E** at a bench and tap Space in the green: every 5 reps is +1 strength (max 5), each level +7% throw speed and range for the rest of the round.
- **Laptop or iPad:** pick **💻 Laptop** or **📱 iPad** on the start screen (it guesses for you, and Settings can switch mid-game). iPad gets touch controls: a thumb-stick on the left (push all the way up to sprint), drag on the right to look, a big **❄ THROW** button you hold to charge (you can steer while holding it), plus buttons for jump/crouch, 🎯 zoom/jacket/rockets, ✋ use, ⛄ snowman, 🫳 scoop, 💣 grenade, ☰ menu, 🏆 scores, 💬 callouts and ⌨ chat. Buttons only appear when they do something, and every on-screen hint names the button instead of the key. iPad and laptop players can be in the same game, and either one can host.
- **iPhone too:** phones get the same touch controls in a tighter layout (iPhone SE and up), play sideways (a "turn your phone sideways" screen shows in portrait) and default to Fast graphics. For full screen on an iPhone: Share → Add to Home Screen.
- **Join by QR code:** the host's menu (Esc) shows a QR code for the room; tap it for a big one. Kids point the iPad/iPhone Camera at it, tap the link, type a name, and get one big **Join room ABCD** button. No link sharing needed (handy when Messenger won't send links).
- **Permanent room QR (same code every time):** open `?room=NAME` (5–8 letters, e.g. `?room=SNOWPSN`) and make a QR of that link once. Everyone who scans it gets one **Play in room NAME** button: the first one in hosts, everyone after joins the same lobby. If the host leaves, the next one to tap reopens the room. Two people tapping at the same moment is handled (one hosts, one joins). Tested with `tests/fixed-room.mjs`.
- **Cousin code (6 digits):** a room can be 6 digits (`?room=615554`), which kids can read aloud or text since it isn't a link. Someone elsewhere scans the generic cousins card (`?join=1`), types their name and the 6 digits, and lands in the same game. If they're first, they open the room and the others join them. The normal join box also takes 6-digit codes. Tested with `tests/cousins.mjs`.
- **Hosting on an iPad:** host as usual with **📱 iPad / iPhone** picked. In the warm-up the iPad host gets a green **▶ START ROUND** button and a **📱 QR TO JOIN** button at the top of the screen (no menu needed). The game keeps the screen awake. The host's iPad runs the game for everyone, so keep it on the game: switching apps pauses it for all players (the host gets a "welcome back" note). Tested with `tests/ipad-host.mjs` (iPad host + laptop + iPhone).
- **Aim helper:** while charging a throw, a dotted path and bullseye show where it lands (Settings can turn it off).

## Privacy
- Face photos are cropped and shrunk in the browser. They go directly from player to player during a match (WebRTC). Nothing is uploaded to a server or saved on GitHub.
- "Remember my face" stores the photo only in that browser's localStorage. "Forget my saved face" deletes it.
- With Google sign-in, other players see only your name and email domain (for example `@hrce.ca`), never your full email address.
- No student data is involved anywhere.

## How the multiplayer works
GitHub Pages only serves files, so the host's browser runs the game. PeerJS's free public matchmaking server (`0.peerjs.com`) introduces the browsers to each other, and after that they talk directly. If a direct connection is blocked, PeerJS falls back to its public relay.

**Before using it at school, run `test.html` on two school computers.** If the matchmaking server is blocked, ask IT to allow `0.peerjs.com`, or switch to a Firebase relay (needs a free Google Firebase project).

The host must keep their tab open and in front. If the host leaves, the game ends.

## Google sign-in (optional, one-time setup by the owner)
Until this is set up, everyone uses "Play with just a name".
1. Go to https://console.cloud.google.com/ and sign in.
2. Create a project (any name, e.g. "Snowball Ops").
3. Go to **APIs & Services → OAuth consent screen**. Choose External, set the app name to "Snowball Ops", and fill in the support email. You don't need any scopes beyond the defaults.
4. Go to **APIs & Services → Credentials → Create credentials → OAuth client ID → Web application**. Under *Authorized JavaScript origins*, add the GitHub Pages origin, e.g. `https://ctwadden.github.io`.
5. Copy the client ID (`…apps.googleusercontent.com`) into `GOOGLE_CLIENT_ID` in `js/config.js` and push.
6. Test it with your own @gnspes.ca account. If HRCE's Google admins block unapproved apps, you'll see "Access blocked". Players can still use "Play with just a name".

Only `@gnspes.ca` and `@hrce.ca` accounts are accepted (`ALLOWED_DOMAINS` in `js/config.js`). This check runs in the browser, so it keeps students and impostors out but won't stop a determined hacker. That's fine for a staff game.
`REQUIRE_SCHOOL_SIGNIN: true` hides the name option and makes the host reject players who aren't signed in. Only turn it on once Google sign-in is confirmed to work.

## Editing the code
`index.html` loads `js/bundle.min.js` (all the code plus three.js, minified: 164 KB compressed). After editing anything in `js/`, run `./build.sh` to rebuild it.

## Run locally
```
python3 -m http.server 8820
```
Then open http://127.0.0.1:8820. To test multiplayer on one machine, use two browser windows.

## Test (8 players)
`tests/eight-players.mjs` opens a host and 7 joining players in headless Chrome and checks that they connect, that updates arrive, and that a snowball hit and a jacket freeze register across the network. It needs Node and Playwright:
```
npm i playwright && node tests/eight-players.mjs . 30
```
`tests/chopper-test.mjs` (3 browsers: pilot, teammate gunner, enemy) and `tests/chopper-weights-sim.mjs` (headless host: seats, bot gunner, rockets, reps) cover the chopper and the weight yard. `tests/voice-test.mjs` covers chat and voice. `tests/mixed-devices.mjs` puts a laptop host and an iPad (touch) player in one room: stick, look, throw both ways.

`tests/monsters.mjs` (laptop host + iPad kid) covers the monsters mode, helper and dress-up; `tests/monsters-sim.mjs . 2 6` plays whole rounds with bots to check the difficulty. `tests/upgrades.mjs` covers skies, sleds, cards and music; `tests/tank.mjs` covers the tank and everything it can smash.

## Files
- `index.html`, `css/style.css`: screens and HUD
- `js/main.js`: sign-in → face → host/join flow
- `js/game.js`: rendering, local player, client side of the network
- `js/host.js`: authoritative game (body heat, hits, flags, bots, timer), runs in the host's browser
- `js/world.js`: map layout and collision. `js/avatar.js`: characters with face photos
- `js/net.js`: PeerJS wrapper. `js/auth.js`: Google sign-in. `js/face.js`: photo crop
- `assets/`: art generated with the Codex image model (originals in `art-src/originals/`, not committed)
- `vendor/`: three.js r187 and PeerJS 1.5.5 (MIT licences included)
- `test.html`: connection test
