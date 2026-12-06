# -*- coding: utf-8 -*-
import io
p = 'index.html'
s = io.open(p, encoding='utf-8').read()
L = lambda href, t: f'<a class="card-more" href="services/{href}.html">{t} ←</a>'
adds = {
    'id="phones"': L('iphone-repair', 'תיקון אייפון') + ' ' + L('samsung-repair', 'תיקון סמסונג') + ' ' + L('phone-screen-replacement', 'החלפת מסך') + ' ' + L('phone-battery-replacement', 'החלפת סוללה'),
    'id="computers"': L('laptop-repair', 'תיקון מחשבים ניידים'),
    'id="gaming"': L('gaming-pc-build', 'בניית מחשב גיימינג') + ' ' + L('console-repair', 'תיקון קונסולות'),
    'id="data"': L('data-recovery', 'שחזור מידע'),
}
for key, links in adds.items():
    i = s.index(key)
    j = s.index('</p></div></article>', i)
    if 'card-more' in s[i:j + 30]:
        continue
    s = s[:j] + '</p><p class="card-links">' + links + s[j:]
foot_old = '<p class="social"><a href="https://www.instagram.com/updos.comp/"'
foot_new = ('<ul class="foot-svc">' + ''.join(f'<li><a href="services/{a}.html">{b}</a></li>' for a, b in [
    ('iphone-repair', 'תיקון אייפון'), ('phone-screen-replacement', 'החלפת מסך לטלפון'), ('phone-battery-replacement', 'החלפת סוללה לטלפון'),
    ('samsung-repair', 'תיקון סמסונג'), ('laptop-repair', 'תיקון מחשבים ניידים'), ('gaming-pc-build', 'בניית מחשב גיימינג'),
    ('data-recovery', 'שחזור מידע'), ('console-repair', 'תיקון קונסולות')]) + '</ul>\n    ' + foot_old)
if 'foot-svc' not in s:
    assert s.count(foot_old) == 1
    s = s.replace(foot_old, foot_new)
io.open(p, 'w', encoding='utf-8', newline='\n').write(s)
print('ok')
