# Whiteout 2.0

Classic and Last Stand use the same character rig in operators.js. The soldier comparison in ../operators/ pairs this rig with the earlier Classic and Last Stand models. Only the comparison loads the previous models.

From this directory, install the pinned dependencies with npm install. Run npm test and npm run test:classic. Run npm run build:both to rebuild both games and the comparison in place. Serve the repository root so both games can load the shared QR module from vendor. Keep the existing invite paths and fragment formats.

Press K or tap the camera control to see your soldier in a match. Try a crouch, reload or landing. The visual weapon motion is suppressed while aiming. For a side-by-side view, choose 2.0 · Compare from either game menu.

## Last Stand

The live game is in ../last-stand/. This folder contains its simulation, WebGL renderer, controls and network code. Use Node 24, npm install, npm test, then npm run build. The build writes arena.js only. Serve polar-blitz over HTTP or HTTPS. The game uses the existing ../peer.js and reads range, stone, metal, fir and snow textures from ../whiteout/. Keep both original games unchanged.

Play Solo starts a private simulation. Host Match uses a separate PeerJS namespace, with up to five guests, optional room audio and no persistent match storage. The host must stay open. The host controls the simulation and win state. The network tests use simulated data channels. The host can choose cooperative humans against individual bots or free for all.

The six- and twelve-minute settings control the storm schedule. A round can end earlier when one team remains. The map runs from -400 to 400 along both horizontal axes. Real devices may need Low graphics. Use the field guide on the home screen for controls.

Release 2 defaults to eight Easy bots, with 45 seconds of protection from bot damage and 50 starting armor. Regular allows bot damage after 25 seconds. Storm damage and free-for-all PvP stay active. Drag from open space on the left or use the thumbstick. The right side aims. Either fire button accepts aim drags. Keyboard movement accepts WASD and arrows.

The host sends compact snapshots using protocol 104. On guests, motion.mjs replays up to 260 ms of unconfirmed input against local cover on a temporary copy. Tests include delayed input, guest reconciliation, survival across 25 seeds at each of two bot counts, all five guest slots, and interrupted connections. Keep the live CSS and JavaScript query versions in sync with the deployed index.

The shared host card signs the selected game and the fresh lobby key. Keep the original /polar-blitz/whiteout/?club address and both fragment formats stable. Both games use the same club.mjs and club-ui.js. Launching via the saved guest bookmark follows the active game in the same tab. Regular one-match links remain separate. The shared QR generator lives in the repository's vendor folder.


## Kestrel Basin update

Run npm test to check tower ascent and descent, squad rescues, scans, waypoints, redeployment and supply drops. Both players should refresh the game before connecting after a protocol change.

Solo players and hosts can choose from ten starting areas. In free for all the host chooses their own landing and opponents are scattered. In cooperative play the squad drops together. Tap the map to mark a location for one minute. Scan (Q) shares a seven-second snapshot of contacts within 155 m, then recharges over 36 seconds. The first amber crate starts descending at 23 seconds and supplies health, 100 armor, ammo and a scan recharge. Use Ascend at a crane, tower or lift to gain height.

Stay within four metres of a downed teammate for 2.5 seconds to revive them. With Second Chance enabled each human has one reserve flight during the first 60 percent of play. Avoid the storm. Storm eliminations bypass recovery.

## Field equipment and vehicles

The player starts with three guns. Collect the slug shotgun, marksman rifle, heavy machine gun and launcher from supply crates or fallen fighters. Every crate carries one gun and one part. Use Pack (B) to choose a weapon, configure unlocked optics, muzzle, magazine and rounds, then Equip to confirm. The launcher has a fixed loadout. The first player to take a fallen fighter’s bag gets their weapons and parts, replenished magazines and 25 armor up to 100. A downed teammate can be revived and cannot be looted. Gear lasts for this match.

Use Orders (V) to deploy one unit per side. In cooperative rounds any teammate can redirect it. Attack and Cover use the current map marker or your position. Protect regroups on you. Medic prioritizes healing and rescue. Reinforcements do not count toward victory. Online play continues during loadout changes.

Movement is camera relative. Release to coast. Toggle brakes with C or Brake, boost a sled with Shift or Boost. Helicopters use Jump to raise cruise altitude and Low to descend. Aim switches to a gun camera. Weapon recoil is visual, and chase view projects the simulation hit point onto the screen. Keep shot.mp3 and blast.mp3 with the live build.

Run npm test for movement, snapshots, inventory ownership, aiming, cover, orders, reconnect and round simulation tests. Both sides must refresh to use the new network protocol.
