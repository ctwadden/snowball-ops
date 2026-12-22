# Last Stand

The live game is in ../last-stand/. This folder contains its simulation, WebGL renderer, controls and network code. Use Node 24, npm install, npm test, then npm run build. The build writes arena.js only. Serve polar-blitz over HTTP or HTTPS. The game uses the existing ../peer.js and reads range, stone, metal, fir and snow textures from ../whiteout/. Keep both original games unchanged.

Play Solo starts a private simulation. Host Match uses a separate PeerJS namespace, with up to five guests, optional room audio and no persistent match storage. The host must stay open. The host controls the simulation and win state. The network tests use simulated data channels. The host can choose cooperative humans against individual bots or free for all.

The six- and twelve-minute settings control the storm schedule. A round can end earlier when one team remains. The map runs from -400 to 400 along both horizontal axes. Real devices may need Low graphics. Use the field guide on the home screen for controls.
