# -*- coding: utf-8 -*-
import io, re
def rw(p, f):
    s = io.open(p, encoding='utf-8').read(); s2 = f(s)
    assert s2 != s, p
    io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)

BTN = ('<button id="snd" class="snd" type="button" aria-pressed="false" aria-label="הפעלת סאונד ומוזיקה">'
       '<span class="snd-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="snd-label">הפעלת סאונד</span></button>\n  ')

# דף הבית: כפתור בתפריט העליון
rw('index.html', lambda s: s.replace('<a class="btn btn-wa sm magnet" href="https://wa.me/972504228878"', BTN + '<a class="btn btn-wa sm magnet" href="https://wa.me/972504228878"', 1))
# main.js: הפעלת המנוע
rw('src/main.js', lambda s: s.replace("import { createLab } from './lab3d.js';", "import { createLab } from './lab3d.js';\nimport { initSound } from './sound.js';", 1)
   .replace("gsap.ticker.lagSmoothing(0);", "try { initSound(); } catch (e) {}\ngsap.ticker.lagSmoothing(0);", 1))
# המעבדה: אירוע בחירת חלק
rw('src/lab3d.js', lambda s: s.replace("function select(i) {\n    selected = i;", "function select(i) {\n    root.dispatchEvent(new CustomEvent('lab:select', { bubbles: true }));\n    selected = i;", 1))
# דפי שירות: כפתור + חבילת סאונד קטנה
def svc(s):
    s = s.replace('<a class="btn btn-wa sm" href="https://wa.me/972504228878"', BTN + '<a class="btn btn-wa sm" href="https://wa.me/972504228878"', 1)
    s = s.replace('{SCRIPT}\n</body>', '<script type="module" src="../assets/sound.js"></script>\n{SCRIPT}\n</body>', 1)
    return s
rw('tools/build_service_pages.py', svc)
# בנייה: חבילת סאונד נפרדת לדפי השירות
rw('build.sh', lambda s: s.replace('npx esbuild src/style.css', 'npx esbuild src/sound-entry.js --bundle --minify --format=esm --target=es2020 --outfile=assets/sound.js\nnpx esbuild src/style.css', 1))
io.open('src/sound-entry.js', 'w', encoding='utf-8').write("import { initSound } from './sound.js';\ninitSound();\n")
print('ok')
