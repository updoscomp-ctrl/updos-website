# -*- coding: utf-8 -*-
"""מוסיף לקישורים לקבצי הקוד והעיצוב גרסה לפי תוכן הקובץ, כדי שדפדפנים (בעיקר בטלפון)
יורידו את הגרסה החדשה מיד אחרי עדכון ולא יציגו עותק ישן מהזיכרון."""
import io, re, glob, hashlib
h = {n: hashlib.md5(open(f'assets/{n}', 'rb').read()).hexdigest()[:8] for n in ('app.js', 'style.css', 'sound.js')}
for p in ['index.html', 'accessibility.html', 'privacy.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = re.sub(r'assets/(app\.js|style\.css|sound\.js)(\?v=[\w]+)?"', lambda m: f'assets/{m.group(1)}?v={h[m.group(1)]}"', s)
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
print('stamped', h)
