#!/bin/bash
# Rebuild js/bundle.min.js after editing anything in js/ or css/ (index.html loads the bundle).
# Stamps index.html with a version so iPads load the new files straight away instead of an old saved copy.
cd "$(dirname "$0")" && npx --yes esbuild js/main.js --bundle --minify --format=esm --target=es2020 --outfile=js/bundle.min.js || exit 1
V=$(cat js/bundle.min.js css/style.css | shasum | cut -c1-8)
perl -pi -e "s#(css/style\.css|js/bundle\.min\.js)(\?v=\w+)?\"#\$1?v=$V\"#" index.html
