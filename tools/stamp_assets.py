# -*- coding: utf-8 -*-
"""מוסיף לקישורים לקבצי הקוד והעיצוב גרסה לפי תוכן הקובץ, כדי שדפדפנים (בעיקר בטלפון)
יורידו את הגרסה החדשה מיד אחרי עדכון ולא יציגו עותק ישן מהזיכרון."""
import io, re, glob, hashlib, base64
# גרסה גם לקבצי מדיה שקוד ה-JS טוען (למשל המוזיקה), לפני שמחשבים את הגרסה של קבצי הקוד עצמם
import os as _os
_JM = re.compile(r'(assets/(?:img|video|audio)/[\w.-]+\.(?:jpe?g|png|webp|mp4|webm|mp3))(\?v=\w+)?')
for _f in ('assets/sound.js', 'assets/app.js'):
    _s = io.open(_f, encoding='utf-8').read()
    _s2 = _JM.sub(lambda m: m.group(1) + ('?v=' + hashlib.md5(open(m.group(1), 'rb').read()).hexdigest()[:8] if _os.path.exists(m.group(1)) else ''), _s)
    if _s2 != _s: io.open(_f, 'w', encoding='utf-8', newline='\n').write(_s2)
h = {n: hashlib.md5(open(f'assets/{n}', 'rb').read()).hexdigest()[:8] for n in ('app.js', 'style.css', 'sound.js')}
for p in ['index.html', 'accessibility.html', 'privacy.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = re.sub(r'assets/(app\.js|style\.css|sound\.js)(\?v=[\w]+)?"', lambda m: f'assets/{m.group(1)}?v={h[m.group(1)]}"', s)
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
print('stamped', h)

# ---------- גרסה גם לתמונות, לסרטונים ולשמע ----------
# כך דפדפן שזכר פעם כתובת ישנה (למשל הפניה לדומיין שעוד לא עבד) טוען תמיד את הקובץ העדכני
import os
MEDIA = re.compile(r'(?<![\w/])((?:\.\./)?assets/(?:img|video|audio)/[\w.-]+\.(?:jpe?g|png|webp|svg|gif|mp4|webm|mp3))(\?v=\w+)?')
_mh = {}
def _mv(m):
    path = m.group(1).replace('../', '')
    if not os.path.exists(path): return m.group(0)
    if path not in _mh: _mh[path] = hashlib.md5(open(path, 'rb').read()).hexdigest()[:8]
    return m.group(1) + '?v=' + _mh[path]
for p in ['index.html', 'accessibility.html', 'privacy.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = MEDIA.sub(_mv, s)
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
print('media stamped', len(_mh))

# ---------- מדיניות אבטחת תוכן (CSP) ----------
# GitHub Pages לא מאפשר לשלוח כותרות אבטחה, לכן המדיניות נכתבת בתוך כל דף.
# מותר להריץ רק את קבצי הקוד של האתר ואת הסקריפטים הקצרים שבתוך הדף, לפי טביעת אצבע (hash).
# אם מישהו ישתיל קוד זר בדף, הדפדפן יסרב להריץ אותו.
INLINE = re.compile(r'<script>(.*?)</script>', re.S)
def csp_for(html):
    hashes = sorted({"'sha256-" + base64.b64encode(hashlib.sha256(m.encode('utf-8')).digest()).decode() + "'" for m in INLINE.findall(html)})
    return '; '.join([
        "default-src 'self'",
        "script-src 'self' " + ' '.join(hashes),
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob:",
        "media-src 'self' blob:",
        "font-src 'self' data:",
        "connect-src 'self'",
        "worker-src 'self' blob:",
        "frame-src https://maps.google.com https://www.google.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
    ])
SEC = re.compile(r'\n?<meta http-equiv="Content-Security-Policy" content="[^"]*">\n<meta name="referrer" content="[^"]*">')
for p in ['index.html', 'accessibility.html', 'privacy.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = SEC.sub('', s)
    tag = f'<meta http-equiv="Content-Security-Policy" content="{csp_for(s2)}">\n<meta name="referrer" content="strict-origin-when-cross-origin">'
    s2 = s2.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + tag, 1)
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
print('csp ok')
