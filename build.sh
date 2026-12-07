#!/bin/sh
# בניית האתר: איחוד וכיווץ הקוד והעיצוב
cd "$(dirname "$0")"
# קבצי חלקים ישנים נשמרים כמה ימים, כדי שדפדפן עם גרסה שמורה ישנה לא יקבל דף ריק
mkdir -p assets/chunks && find assets/chunks -type f -mtime +4 -delete
npx esbuild src/main.js --bundle --minify --format=esm --target=es2020 --loader:.svg=text --splitting --outdir=assets --entry-names=app --chunk-names=chunks/[name]-[hash]
npx esbuild src/sound-entry.js --bundle --minify --format=esm --target=es2020 --outfile=assets/sound.js
python tools/build_light_css.py
cat src/style.css src/theme-light.css src/theme-light-fix.css > src/.site-all.css
npx esbuild src/.site-all.css --minify --outfile=assets/style.css && rm -f src/.site-all.css
python tools/stamp_assets.py
