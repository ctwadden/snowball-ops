#!/bin/bash
# Rebuild js/bundle.min.js after editing anything in js/ (index.html loads the bundle).
cd "$(dirname "$0")" && npx --yes esbuild js/main.js --bundle --minify --format=esm --target=es2020 --outfile=js/bundle.min.js
