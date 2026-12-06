#!/bin/sh
# בניית האתר: איחוד וכיווץ הקוד והעיצוב
cd "$(dirname "$0")"
npx esbuild src/main.js --bundle --minify --format=esm --target=es2020 --loader:.svg=text --outfile=assets/app.js
npx esbuild src/style.css --minify --outfile=assets/style.css
