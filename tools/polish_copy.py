# -*- coding: utf-8 -*-
"""ליטוש ניסוח: פחות תבניות חוזרות, יותר שפה של חנות אמיתית."""
import io, json, itertools

# --- דפי שירות ---
p = 'seo/service-pages.json'
d = json.load(io.open(p, encoding='utf-8'))
variants = itertools.cycle([
    'ונחזור אליכם עם תשובה.', 'ונענה לכם.', 'ונגיד לכם.', 'ונסביר לכם מה האפשרויות.',
    'ונחזור אליכם בהקדם.', 'ונבדוק את זה בשבילכם.'])
for pg in d['pages']:
    for f in pg['faq']:
        if f['a'].endswith(' ונגיד לכם.'):
            f['a'] = f['a'][:-len(' ונגיד לכם.')] + ' ' + next(variants)
    pg['intro'] = [s.replace('חשוב לדעת: אי אפשר להבטיח מראש שכל מידע ניתן לשחזור, וזה תלוי במצב המכשיר.',
                             'אי אפשר להבטיח מראש שהכול יחזור, כי הרבה תלוי במצב המכשיר.') for s in pg['intro']]
io.open(p, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=2))

# --- דף הבית ---
h = 'index.html'
s = io.open(h, encoding='utf-8').read()
rep = [
    ('פותחים. מאבחנים. מחזירים לחיים.', 'פותחים, מוצאים את התקלה ומחזירים לעבודה'),
    ('אלה התחומים שבהם אנחנו עובדים כל יום.', 'מסך, סוללה, מחשב או קו חדש: הכול באותה חנות.'),
    ('📱 טלפון', 'טלפון'), ('💻 מחשב נייד', 'מחשב נייד'), ('🖥️ מחשב גיימינג', 'מחשב גיימינג'), ('🎮 קונסולה', 'קונסולה'),
]
for a, b in rep:
    if a in s:
        s = s.replace(a, b)
    else:
        print('לא נמצא:', a)
io.open(h, 'w', encoding='utf-8', newline='\n').write(s)
print('ok')
