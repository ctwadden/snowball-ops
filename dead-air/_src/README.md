# Whiteout • Dead Air
This separate preview runs in WebGL 2. Serve the parent folder over HTTPS for hosting and voice. Choose Play solo, or Host duo and send the generated link to one other person. Both players need to stay connected. Co-op shares one objective. In Manhunt the guest defends. The public launcher and its QR stay the same. A room link lasts for that host session.

## Build and test
From this directory with Node 24, run npm install, npm test, node render-check.cjs, then npm run build. The game uses the parent assets. geometry.py regenerates models.json directly from the shared mesh recipe in relay.py using Python 3. The optional Blender script is for editing and export and was not tested on a working Metal device. The shipping renderer consumes models.json.

The mission uses the host simulation, peer movement prediction and a separate room namespace. Tests cover seeded routes, perception, extraction, disconnections, guest movement latency and room reconnect behavior. The tests simulate network traffic. Field performance and microphone access must still be measured on real devices.
