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
for p in ['index.html', 'accessibility.html', 'privacy.html', 'team.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = re.sub(r'assets/(app\.js|style\.css|sound\.js)(\?v=[\w]+)?"', lambda m: f'assets/{m.group(1)}?v={h[m.group(1)]}"', s)
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
print('stamped', h)

# ---------- גרסה גם לתמונות, לסרטונים ולשמע ----------
# כך דפדפן שזכר פעם כתובת ישנה (למשל הפניה לדומיין שעוד לא עבד) טוען תמיד את הקובץ העדכני
import os
MEDIA = re.compile(r'(?<![\w/])((?:\.\./)?assets/(?:img|video|audio)/(?:[\w-]+/)?[\w.-]+\.(?:jpe?g|png|webp|svg|gif|mp4|webm|mp3))(\?v=\w+)?')
_mh = {}
def _mv(m):
    path = m.group(1).replace('../', '')
    if not os.path.exists(path): return m.group(0)
    if path not in _mh: _mh[path] = hashlib.md5(open(path, 'rb').read()).hexdigest()[:8]
    return m.group(1) + '?v=' + _mh[path]
for p in ['index.html', 'accessibility.html', 'privacy.html', 'team.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = MEDIA.sub(_mv, s)
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
print('media stamped', len(_mh))
# שם היישוב לא נשבר בין שתי שורות בכותרות
HD = re.compile(r'(<h[1-3][^>]*>)(.*?)(</h[1-3]>)', re.S)
for p in ['index.html', 'accessibility.html', 'privacy.html', 'team.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = HD.sub(lambda m: m.group(1) + re.sub(r'(?<!class="nw">)מעלות-תרשיחא', '<span class="nw">מעלות-תרשיחא</span>', m.group(2)) + m.group(3), s)
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)

# טווח שעות (08:00–19:00) נשאר משמאל לימין בתוך טקסט עברי, כדי שלא יוצג הפוך
_TR = re.compile(r'(?<!ltr">)(\d\d:\d\d–\d\d:\d\d)')
_SC = re.compile(r'(<script\b.*?</script>|<title>.*?</title>|<meta[^>]*>)', re.S)
for p in ['index.html', 'accessibility.html', 'privacy.html', 'team.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = ''.join(part if _SC.fullmatch(part) else _TR.sub(r'<bdi dir="ltr">\1</bdi>', part) for part in _SC.split(s))
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)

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
        "frame-src https://maps.google.com https://www.google.com https://www.youtube-nocookie.com https://www.youtube.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
    ])
# תמונת התצוגה בוואטסאפ/פייסבוק: עד שהדומיין updos.co.il פעיל, התמונה נטענת מכתובת GitHub Pages.
# כשהדומיין מחובר, לשנות OG_IMG_BASE ל-'https://updos.co.il' ולבנות מחדש.
OG_IMG_BASE = 'https://updos.co.il'
OGI = re.compile(r'https://[\w.-]+(?:/updos-website)?/assets/img/og-share\.jpg(?:\?v=\w+)?')
import hashlib
OG_V = hashlib.md5(open('assets/img/og-share.jpg','rb').read()).hexdigest()[:8]
for p in ['index.html', 'accessibility.html', 'privacy.html', 'team.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = OGI.sub(OG_IMG_BASE + '/assets/img/og-share.jpg?v=' + OG_V, s)
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
SEC = re.compile(r'\n?<meta http-equiv="Content-Security-Policy" content="[^"]*">\n<meta name="referrer" content="[^"]*">')
for p in ['index.html', 'accessibility.html', 'privacy.html', 'team.html'] + glob.glob('services/*.html'):
    s = io.open(p, encoding='utf-8').read()
    s2 = SEC.sub('', s)
    tag = f'<meta http-equiv="Content-Security-Policy" content="{csp_for(s2)}">\n<meta name="referrer" content="strict-origin-when-cross-origin">'
    s2 = s2.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + tag, 1)
    if s2 != s: io.open(p, 'w', encoding='utf-8', newline='\n').write(s2)
print('csp ok')

# ---------- עמוד המדריך החינמי (guide.html) ----------
# המקור ב-tools/guide-src.html; כאן מוסיפים לו רק את מדיניות האבטחה ואת גרסת תמונת השיתוף. השמירה: guide.php, הרשימה: guide-list.php
_g = io.open('tools/guide-src.html', encoding='utf-8').read()
_g = OGI.sub(OG_IMG_BASE + '/assets/img/og-share.jpg?v=' + OG_V, _g)
_g = _g.replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + csp_for(_g) + '">', 1)
io.open('guide.html', 'w', encoding='utf-8', newline='\n').write(_g)
