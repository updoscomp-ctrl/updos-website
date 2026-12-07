# -*- coding: utf-8 -*-
"""בונה את assets/search.json: אינדקס לחיפוש החכם באתר.
נבנה מתוך דפי ה-HTML הסופיים (דף הבית, דפי השירות, הצוות, נגישות ופרטיות),
לכן מריצים אותו בסוף הבנייה, אחרי build_service_pages.py ו-build_legal_pages.py."""
import io, re, glob, json, html as H

def rd(p): return io.open(p, encoding='utf-8').read()
def txt(s):
    s = re.sub(r'<(script|style|svg|template)\b.*?</\1>', ' ', s, flags=re.S)
    s = re.sub(r'<br\s*/?>', ' ', s)
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', H.unescape(s)).strip()
def cut(s, n=420): return s if len(s) <= n else s[:n].rsplit(' ', 1)[0]
def main_of(s):
    a = s.find('<main'); b = s.find('</main>')
    return s[a:b] if a >= 0 and b > a else s

docs = []
def add(t, u, k, d='', x='', t2=None, p='', w=0):
    t = txt(t)
    if not t: return
    docs.append({k2: v for k2, v in dict(t=t, u=u, k=k, d=cut(txt(d), 220), x=cut(txt(x)), t2=t2, p=p, w=w).items() if v})

# ---------- דף הבית ----------
home = rd('index.html')
m = main_of(home)
SEC_NAMES = {'top': 'ראשי', 'process': 'איך זה עובד', 'services': 'השירותים שלנו', 'lab3d': 'המעבדה', 'why': 'למה אפדוס',
             'liran': 'תכירו אותי', 'reels': 'סרטונים', 'reviews': 'ביקורות', 'faq': 'שאלות נפוצות', 'areas': 'אזורי שירות', 'contact': 'צור קשר'}
for sm in re.finditer(r'<section\b[^>]*\bid="([\w-]+)"[^>]*>(.*?)</section>', m, re.S):
    sid, body = sm.group(1), sm.group(2)
    h = re.search(r'<h[12][^>]*>(.*?)</h[12]>', body, re.S)
    title = SEC_NAMES.get(sid) or (txt(h.group(1)) if h else sid)
    head = txt(h.group(1)) if h else ''
    body_nofaq = re.sub(r'<details\b.*?</details>', ' ', body, flags=re.S)
    add(title, '/#' + sid, 'סעיף', head, body_nofaq, {'id': sid}, 'דף הבית', w=4)
    if sid == 'faq':
        for i, dm in enumerate(re.finditer(r'<details\b[^>]*>\s*<summary>(.*?)</summary>(.*?)</details>', body, re.S)):
            add(dm.group(1), '/#faq', 'שאלה', dm.group(2), '', {'q': '#faq details', 'i': i}, 'דף הבית', w=6)

# ---------- דפי שירות ----------
for p in sorted(glob.glob('services/*.html')):
    s = rd(p); m = main_of(s)
    u = '/' + p.replace('\\', '/')
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', m, re.S)
    name = txt(h1.group(1)) if h1 else txt(re.search(r'<title>(.*?)</title>', s, re.S).group(1)).split('|')[0]
    desc = re.search(r'<meta name="description" content="([^"]*)"', s)
    add(name, u, 'שירות', desc.group(1) if desc else '', m, None, '', w=10)
    secs = re.findall(r'<section\b[^>]*>(.*?)</section>', m, re.S)
    for i, body in enumerate(secs):
        h2 = re.search(r'<h2[^>]*>(.*?)</h2>', body, re.S)
        if not h2 or i == 0: continue
        if re.search(r'<details', body):  # השאלות נכנסות אחת-אחת
            for j, dm in enumerate(re.finditer(r'<details\b[^>]*>\s*<summary>(.*?)</summary>(.*?)</details>', m, re.S)):
                add(dm.group(1), u, 'שאלה', dm.group(2), '', {'q': 'main details', 'i': j}, name, w=3)
            continue
        add(h2.group(1), u, 'סעיף', re.sub(r'<h2.*?</h2>', ' ', body, flags=re.S), '', {'q': 'main section', 'i': i}, name, w=1)

# ---------- הצוות ----------
try:
    s = rd('team.html'); m = main_of(s)
    add('הצוות שלנו', '/team.html', 'עמוד', 'לירן, אביאל ויובל, טכנאי מחשבים וסלולר בחנות ובמעבדה במעלות-תרשיחא.', m, None, '', w=6)
    for i, cm in enumerate(re.finditer(r'<article class="team-card">(.*?)</article>', m, re.S)):
        c = cm.group(1)
        nm = re.search(r'<h2>(.*?)</h2>', c, re.S); role = re.search(r'class="team-role">(.*?)</p>', c, re.S); tx = re.search(r'class="team-txt">(.*?)</p>', c, re.S)
        add(nm.group(1), '/team.html', 'צוות', role.group(1) if role else '', tx.group(1) if tx else '', {'q': '.team-card', 'i': i}, 'הצוות שלנו', w=5)
except FileNotFoundError:
    pass

# ---------- נגישות ופרטיות ----------
for p, name in (('accessibility.html', 'הצהרת נגישות'), ('privacy.html', 'מדיניות פרטיות')):
    try:
        s = rd(p); add(name, '/' + p, 'עמוד', '', main_of(s), None, '', w=2)
    except FileNotFoundError:
        pass

# ---------- פרטים מהירים (מתוך דף הבית, כדי שלא יהיו שני מקורות) ----------
hours = re.search(r'<summary>מה שעות הפתיחה\?</summary><p>(.*?)</p>', home, re.S)
addr = re.search(r'<summary>איפה אתם נמצאים\?</summary><p>(.*?)</p>', home, re.S)
if hours: add('שעות פתיחה', '/#contact', 'פרטים', hours.group(1), 'שעות פתוח סגור שישי שבת', {'id': 'contact'}, 'צור קשר', w=14)
if addr: add('כתובת החנות וניווט', '/#contact', 'פרטים', addr.group(1), 'כתובת איפה מיקום ווייז waze הגעה', {'id': 'contact'}, 'צור קשר', w=14)
add('וואטסאפ וטלפון', '/#contact', 'פרטים', 'וואטסאפ ונייד 050-422-8878 · חנות 04-9971888', 'whatsapp טלפון חיוג הודעה', {'id': 'contact'}, 'צור קשר', w=12)

io.open('assets/search.json', 'w', encoding='utf-8', newline='\n').write(json.dumps(docs, ensure_ascii=False, separators=(',', ':')))
print('search index', len(docs), 'items')
