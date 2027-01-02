# Riftborne Frontier 3.0

This is a single-page WebGL 2 game. Open the included HTML on a desktop, or follow the Wi-Fi guide in Start-here.txt for iPad. The deployed client needs no application server.

## Hold Haven

The first campaign mission begins with a live 3D distress call. The scene runs in its own simulation until the player deploys. Replay Haven and quick matches are temporary. Use Continue campaign to progress your save. See ipad/Start-here.txt for weapons, rescue orders and launch instructions.

The mission has a 90-second optional setup, two waves of three engineers and a 45-second resupply period. Rescue at least four and protect the shelter. After the roads clear, the carrier takes anyone still waiting after 35 seconds. Escort them yourself or order a squad to evacuate. High detail adds a second camera pass for reflections. Lower graphics settings are available on mobile.

## Campaign fixes, January 2027

Found by playing the full campaign from a new save to the ending. `tests/playthrough.test.js` covers each one.

- Orbit dogfights stay around the squad instead of drifting out of reach.
- Atmosphere scouts can be hit at every thruster level.
- Continuing a save shows the town page, or the ending once if it was missed.
- The full liberation bounty is paid once per world. A retake pays 300 CR.
- The main action prompt is readable, and capture bounties and shipyard receipts are correct.

## Version 3.0

**Rift Siege** is a new endless survival mode on all six worlds, for one, two or four pilots. Waves mix five Veyr types, and a Harbinger boss lands every fifth wave. Pilots dash, fill an Overdrive meter, build score streaks and choose one of three upgrades after each wave. Best scores are stored with the player's settings. The mode never touches a campaign save.

The renderer now works in HDR with bloom, ambient occlusion, light shafts and colour grading. Surfaces use painted textures, and there are grass and conifers, GPU particles and new enemy models. Resolution adapts when frame time rises. An adaptive score follows the action and has its own volume setting.

- src/siege.js holds every siege rule as plain data on the host's clock. src/siegehud.js, src/siegepages.js and src/siegeart.js display it.
- src/post.js, src/materials.js, src/foliage.js, src/particles.js and src/veyr.js are the graphics modules. src/music.js is the score.
- tests/rift-siege.test.js covers the mode. tests/siege-bot.js is an automated pilot for balance runs.

## Version 2.2

Riftborne now supports both stopping at gold markers and calling engineers by radio within ten metres. An automatic kill can free an engineer, but a pilot or squad must guide them. The field armoury stores one click or tap for the last 150 ms of a cooldown. Arena shots resolve together. Simultaneous final eliminations can draw. New PeerJS guests announce support for DEFLATE frame compression. The host sends full independent snapshots, with the previous format for older guests.

Use Lab/README.md for the comparison runs.  The included standalone HTML embeds both of them.

## Build and check

Use Node.js 22 or newer with npm in this folder.

    npm install
    npm test
    npm run build

The build writes one portable file to outputs/Riftborne-Frontier.html, and the hosted page to ../index.html with its pictures in ../art. Use node build.mjs --probe for a test page at dist/probe.html that exposes the game state; never publish that one. Publish the hosted page and its media on an HTTPS static site. GitHub Pages can serve it at a project path. The game preserves the path when creating room URLs. Do not upload the full source tree or local launcher to the site. From this folder, node ipad/support/host.cjs serves a local build on macOS with a private LAN address.

## How play is synchronized

The lead browser simulates movement, damage, rounds, transport arrivals and colony changes. Guests submit controls and a limited set of commands. Online mode uses the bundled PeerJS client with its default signalling service and binary data channels that chunk large updates. No dedicated game server or private TURN service is configured. Direct connections can fail behind restrictive networks. The trusted home Wi-Fi mode uses a WebSocket relay on the Mac. The test-tab option uses BroadcastChannel within one browser. Rooms are temporary. Anyone holding the invitation can try to join. There is no account system or host migration.

The campaign uses the browser key riftborne.frontier.v2 and can read the older Helix campaign. Only the host writes a shared campaign. Party matches are isolated. The downloaded invite is assembled from a clean page template and embedded assets. Invite URLs carry a room code and a game mode hint. The room host sets the actual mode, capacity and sides.

## Files to review

- src/main.js manages views, player inputs, saves, and the host update loop.
- src/link.js and ipad/support/relay.cjs connect players and handle disconnects.
- src/party.js, src/command.js and src/invite.js handle modes, scores and invitations.
- src/front.js and src/colony.js maintain colony records and combat across three locations.
- src/transmission.js drives the briefing, weapon locker and mission guidance.
- src/battery.js handles rocket and mortar flight, Skyguard missiles, orbital fire and enemy walkers.
- src/artillery.js, src/plume.js and src/pier.js build the siege models, volumetric explosions and reflective landing apron.
- tests/siege.test.js exercises the weapons, checkpoint recovery, carrier extraction, 3D models and one-, two- and four-pilot battles.
- src/storm.js, src/settlement.js and src/render.js render the scene.
- tests/frontier.test.js covers invitation handling, simulated networking, co-op, persistence, sabotage and victories for both sides.

## Verification

Run the automated tests, then play from two real devices. Create a room on a Mac and open its QR code on an iPad. Confirm the room, side and score on both displays, swap roles in co-op, finish a versus round and join a rematch. Repeat an online test from separate networks before relying on internet play. The simulated transports in the automated suite cannot guarantee connectivity through a particular router.

Three.js, PeerJS and fflate notices are included in the assets and HTML. QR and WebSocket dependencies have their notices under ipad/support.
