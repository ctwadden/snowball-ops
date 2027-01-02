#!/bin/bash
# Bundle the game and stamp index.html so devices pick up new files straight away.
cd "$(dirname "$0")/.." && npx esbuild long-road/main.js --bundle --minify --target=es2020 --legal-comments=inline --log-level=warning --outfile=../long-road/road.js || exit 1
V=$(cat ../long-road/road.js ../long-road/road.css | shasum | cut -c1-8)
perl -pi -e "s#(road\.(?:css|js))\?v=\w+#\$1?v=$V#" ../long-road/index.html; echo "built $V"
