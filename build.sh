#!/bin/sh
# בניית האתר: איחוד וכיווץ הקוד והעיצוב
cd "$(dirname "$0")"
# קבצי חלקים ישנים נשמרים כמה ימים, כדי שדפדפן עם גרסה שמורה ישנה לא יקבל דף ריק
mkdir -p assets/chunks && find assets/chunks -type f -mtime +4 -delete
npx esbuild src/main.js --bundle --minify --format=esm --target=es2020 --loader:.svg=text --splitting --outdir=assets --entry-names=app --chunk-names=chunks/[name]-[hash]
npx esbuild src/sound-entry.js --bundle --minify --format=esm --target=es2020 --outfile=assets/sound.js
npx esbuild src/style.css --minify --outfile=assets/style.css
python tools/stamp_assets.py
