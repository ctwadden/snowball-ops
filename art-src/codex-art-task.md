# Task: generate the art for "Snowball Ops", a browser snowball-fight game for teachers

Use your image generation tool. Save every image into the `assets/` folder of this repo with EXACTLY the file names below (PNG). After generating, if you can, downscale/convert with `sips` (macOS built-in) to the listed sizes; keep PNG.

Overall style: bright, crisp, stylized "premium indie game" look — clean painterly realism, cool blue winter light with warm accents, no text, no logos, no brand names, no real people, no recognizable characters. Original art only (do NOT imitate any existing video game's look or branding).

1. `assets/title.png` — 1920x1080 key art for the title screen: a snowy Canadian school yard at golden-hour, snow forts made of packed snow blocks, a yellow school bus half covered in snow, a portable classroom, snowballs flying mid-air with motion trails, sparkling snow particles. Leave the left third calmer/darker so a title can be overlaid. No people faces needed (silhouettes in toques and scarves are fine, far away).
2. `assets/sky.png` — 2048x1024 equirectangular (360° panorama) winter sky: soft pastel blue-to-peach late afternoon sky, a few soft clouds, low sun near the horizon, a distant line of snowy evergreen trees and hills along the horizon band. Must wrap seamlessly left-to-right.
3. `assets/tex_snow.png` — 1024x1024 SEAMLESS TILEABLE top-down texture of fresh packed snow with subtle footprints/sparkle, very light, mostly white with faint blue shading.
4. `assets/tex_brick.png` — 1024x1024 SEAMLESS TILEABLE red-brown school brick wall with light frost in the mortar lines.
5. `assets/tex_wood.png` — 1024x1024 SEAMLESS TILEABLE painted beige wood siding (portable classroom wall), slightly weathered.
6. `assets/tex_snowblock.png` — 1024x1024 SEAMLESS TILEABLE packed snow bricks (like an igloo/fort wall), icy blue-white.
7. `assets/tex_asphalt.png` — 1024x1024 SEAMLESS TILEABLE dark asphalt with patches of snow and faded yellow paint line fragments.
8. `assets/splat.png` — 1024x1024 a big white snowball splat/impact burst on a FULLY TRANSPARENT background (alpha), used as a screen overlay when the player is hit. Chunky snow clumps, icy edges, soft blue shadows.
9. `assets/snowball_icon.png` — 256x256 a single glossy packed snowball icon on transparent background.

Done when all 9 files exist in assets/ at roughly the listed sizes. Write a short summary listing each file and its pixel size (use `sips -g pixelWidth -g pixelHeight`).
