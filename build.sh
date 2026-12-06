#!/bin/sh
# בניית האתר: איחוד וכיווץ הקוד והעיצוב
cd "$(dirname "$0")"
rm -rf assets/chunks
npx esbuild src/main.js --bundle --minify --format=esm --target=es2020 --loader:.svg=text --splitting --outdir=assets --entry-names=app --chunk-names=chunks/[name]-[hash]
npx esbuild src/sound-entry.js --bundle --minify --format=esm --target=es2020 --outfile=assets/sound.js
npx esbuild src/style.css --minify --outfile=assets/style.css
python tools/stamp_assets.py
