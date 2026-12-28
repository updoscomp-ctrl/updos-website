# -*- coding: utf-8 -*-
"""בונה דפי שירות לקידום מקומי מתוך seo/service-pages.json.
הרצה:  python tools/build_service_pages.py [https://domain]
בלי דומיין: הדפים נבנים בלי קישור קנוני ובלי מפת אתר מלאה (לשלב התצוגה המקדימה).
"""
import io, json, os, sys, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = (sys.argv[1].rstrip('/') if len(sys.argv) > 1 else '')
data = json.load(io.open(os.path.join(ROOT, 'seo', 'service-pages.json'), encoding='utf-8'))
pages = data['pages']
OUT = os.path.join(ROOT, 'services')
os.makedirs(OUT, exist_ok=True)
e = lambda s: html.escape(s, quote=True)

MEDIA = {
    'iphone-repair': 'lab-macro-screen-off', 'phone-screen-replacement': 'lab-new-screen',
    'phone-battery-replacement': 'lab-macro-battery', 'samsung-repair': 'lab-over-shoulder',
    'laptop-repair': 'lab-macro-ssd', 'gaming-pc-build': 'lab-gaming-pc',
    'data-recovery': 'lab-data', 'console-repair': 'lab-console', 'web-development': 'web-dev', 'tablet-repair': 'lab-tablet', 'business-marketing-videos': 'lab-marketing',
    'lines-and-store': 'lab-shop', 'remote-support': 'lab-remote', 'nahariya': 'lab-over-shoulder',
    'kfar-vradim': 'lab-shop', 'karmiel': 'lab-gaming-pc', 'shlomi': 'lab-new-screen', 'hurfeish-pekiin': 'lab-console', 'service-areas': 'hero-soldering',
}
# רקע עליון רגוע לעמודים שהסרטון הראשי שלהם הוא הדגמה מפורטת
BG = {'web-development': 'lab-web'}
SHORT = {
    'iphone-repair': 'תיקון אייפון', 'phone-screen-replacement': 'החלפת מסך לטלפון',
    'phone-battery-replacement': 'החלפת סוללה לטלפון', 'samsung-repair': 'תיקון סמסונג',
    'laptop-repair': 'טכנאי מחשבים ותיקון ניידים', 'gaming-pc-build': 'בניית מחשב גיימינג',
    'data-recovery': 'שחזור מידע', 'console-repair': 'תיקון קונסולות',
    'tablet-repair': 'תיקון אייפד וטאבלטים', 'web-development': 'עיצוב אתרים ואפליקציות',
    'business-marketing-videos': 'שיווק וסרטונים לעסקים',
    'lines-and-store': 'קווים, מכשירים ואביזרים', 'remote-support': 'תמיכה מרחוק וביקורי בית',
    'nahariya': 'שירות לנהריה והסביבה',
    'kfar-vradim': 'שירות לכפר ורדים', 'karmiel': 'שירות לכרמיאל',
    'shlomi': 'שירות לשלומי', 'hurfeish-pekiin': 'שירות לחורפיש ופקיעין',
    'service-areas': 'אזורי שירות',
}
AREA_PAGES = {'nahariya', 'kfar-vradim', 'karmiel', 'shlomi', 'hurfeish-pekiin', 'service-areas'}
by_slug = {p['slug']: p for p in pages}

STORE = {
    "@type": ["MobilePhoneStore", "ComputerStore"], "name": "אפדוס מחשבים וסלולר", "alternateName": "UPDOS",
    "telephone": "+972-4-997-1888", "email": "Updos@walla.com",
    "address": {"@type": "PostalAddress", "streetAddress": "הרב קוק 18", "addressLocality": "מעלות-תרשיחא",
                "addressCountry": "IL"},
    "geo": {"@type": "GeoCoordinates", "latitude": 33.0147509, "longitude": 35.2821421},
    "hasMap": "https://www.google.com/maps?cid=3831168483009161411",
}
if SITE:
    STORE["@id"] = SITE + "/#store"; STORE["url"] = SITE + "/"

WA = 'https://wa.me/972504228878'
NAV = """<header class="nav solid">
  <a class="brand" href="/" aria-label="אפדוס מחשבים וסלולר – לדף הבית"><img src="../assets/img/logo-mark.svg" alt="לוגו אפדוס מחשבים וסלולר" width="54" height="48"><span class="bn"><b class="wm" aria-hidden="true"><span style="--i:0">א</span><span style="--i:1">פ</span><span style="--i:2">ד</span><span style="--i:3">ו</span><span style="--i:4">ס</span></b><small aria-hidden="true"><i>מחשבים</i><i>וסלולר</i></small></span></a>
  <nav class="nav-links" aria-label="ניווט ראשי">
    <a href="/">ראשי</a><a href="/#services">שירותים</a><a href="/#lab3d">המעבדה</a><a href="/team.html">הצוות שלנו</a><a href="/#reels">סרטונים</a><a href="/#faq">שאלות</a><a href="/#areas">אזורי שירות</a><a href="#contact">צור קשר</a>
    <div class="menu-cta"><a class="btn btn-wa" href="https://wa.me/972504228878" target="_blank" rel="noopener">וואטסאפ</a><a class="btn btn-ghost" href="tel:+97249971888">חנות / וואטסאפ 04-9971888</a><a class="btn btn-waze" href="https://waze.com/ul?ll=33.0147509,35.2821421&navigate=yes" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C7 3 3.6 6.4 3.6 10.6c0 1.6.5 3 1.3 4.1-.3 1.2-1 2-2 2.4.9.6 2.4.8 3.7.3A9.4 9.4 0 0 0 12 19c5 0 8.4-3.5 8.4-8.4S17 3 12 3zm-3 9.2a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm6 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm-3 3.6c-1.6 0-2.9-.9-3.3-2.1h1.3c.4.6 1.1 1 2 1s1.6-.4 2-1h1.3c-.4 1.2-1.7 2.1-3.3 2.1z"/></svg>ניווט בווייז</a></div>
  </nav>
  <button id="snd" class="snd" type="button" aria-pressed="false" aria-label="הפעלת המוזיקה והסאונד"><svg class="snd-ico" viewBox="0 0 24 24" aria-hidden="true"><path class="stem" d="M9 17.5V5.5l11-2.5v12"/><circle class="nh" cx="6.5" cy="17.5" r="2.6"/><circle class="nh" cx="17.5" cy="15" r="2.6"/><path class="x" d="M3.5 3.5l17 17"/></svg><span class="snd-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="snd-label">הפעלת מוזיקה</span></button>
  <a class="btn btn-wa sm" href="https://wa.me/972504228878" target="_blank" rel="noopener">וואטסאפ</a>
  <button id="menu-btn" type="button" aria-label="פתיחת תפריט" aria-expanded="false"><i></i><i></i></button>
</header>"""

def svc_links(cur=None):
    return ''.join(f'<li><a href="{s}.html"{" aria-current=\"page\"" if s == cur else ""}>{SHORT[s]}</a></li>' for s in SHORT if s not in AREA_PAGES)

FOOT = """<footer class="foot">
  <div class="wrap foot-in">
    <img src="../assets/img/logo-on-dark.png" alt="אפדוס מחشבים וסלולר" width="90" height="80" loading="lazy">
    <p><b>אפדוס מחשבים וסלולר</b> · <span class="nw">הרב קוק 18, מעלות-תרשיחא</span> · <a href="tel:+972504228878">050-422-8878</a> · <a href="tel:+97249971888">04-9971888</a> · <a href="mailto:Updos@walla.com" dir="ltr">Updos@walla.com</a></p>
    <ul class="foot-svc">{links}</ul>
    <p class="social"><a href="https://www.tiktok.com/@updos.phone" target="_blank" rel="noopener">טיקטוק</a> · <a href="https://www.instagram.com/updos.comp/" target="_blank" rel="noopener">אינסטגרם</a> · <a href="https://www.facebook.com/profile.php?id=100063583360114" target="_blank" rel="noopener">פייסבוק</a> · <a href="https://www.google.com/maps?cid=3831168483009161411" target="_blank" rel="noopener">גוגל מפות</a></p>
    <p class="foot-legal"><a href="service-areas.html">אזורי שירות</a> · <a href="../accessibility.html">הצהרת נגישות</a> · <a href="../privacy.html">מדיניות פרטיות ותנאי שימוש</a></p>
    <small>© <span id="year"></span> אפדוס מחשבים וסלולר. כל הזכויות שמורות.</small>
  </div>
</footer>""".replace('מחشבים', 'מחשבים')

SCRIPT = """<script>
(function(){var b=document.body,m=document.getElementById('menu-btn');
function s(o){b.classList.toggle('menu-open',o);m.setAttribute('aria-expanded',o);m.setAttribute('aria-label',o?'סגירת תפריט':'פתיחת תפריט')}
m.addEventListener('click',function(){s(!b.classList.contains('menu-open'))});
addEventListener('keydown',function(e){if(e.key==='Escape')s(false)});
document.querySelectorAll('.nav-links a').forEach(function(a){a.addEventListener('click',function(){s(false)})});
document.getElementById('year').textContent=new Date().getFullYear();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.classList.contains('a11y-still')){document.querySelectorAll('.svc-hero video').forEach(function(v){v.src=v.dataset.src;v.play().catch(function(){})})}
})();
</script>"""

def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False) + '</script>'

def build(p):
    slug = p['slug']; media = MEDIA[slug]; short = SHORT[slug]
    url = f"{SITE}/services/{slug}.html" if SITE else None
    wa_txt = f"היי, אשמח להצעת מחיר ל{short}"
    from urllib.parse import quote
    wa = f"{WA}?text={quote(wa_txt)}"
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "אפדוס מחשבים וסלולר", **({"item": SITE + "/"} if SITE else {})},
        {"@type": "ListItem", "position": 2, "name": short, **({"item": url} if url else {})}]}
    service = {"@context": "https://schema.org", "@type": "Service", "name": p['h1'], "serviceType": short,
               "description": p['description'], "provider": STORE,
               "areaServed": [{"@type": "City", "name": c} for c in
                              ["מעלות-תרשיחא", "תרשיחא", "מעונה", "כפר ורדים", "מעיליא", "אבירים", "גורנות הגליל", "חוסן", "פקיעין", "פקיעין החדשה", "חורפיש", "ינוח-ג'ת", "כסרא-סמיע", "בית ג'ן", "ראמה", "פסוטה", "כליל", "גורן", "אילון", "שלומי", "נהריה", "כרמיאל"]],
               **({"url": url} if url else {})}
    faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": f['q'], "acceptedAnswer": {"@type": "Answer", "text": f['a']}} for f in p['faq']]}
    head_extra = ''
    if url:
        head_extra = f'<link rel="canonical" href="{url}">\n<meta property="og:url" content="{url}">\n'
    img = (SITE + '/assets/img/og-share.jpg') if SITE else '../assets/img/og-share.jpg'
    guide_html = ''
    if p.get('guide'):
        guide_html = ('<section class="sec svc-sec">\n  <div class="wrap">\n'
            f'    <div class="sec-head"><p class="eyebrow">מדריך קצר</p><h2>{e(p["guide_h2"])}</h2></div>\n'
            '    <div class="svc-symptoms svc-guide">' + ''.join(f'<article class="glass"><h3>{e(t)}</h3><p>{e(x)}</p></article>' for t, x in p['guide']) + '</div>\n'
            '  </div>\n</section>\n\n')
    see_html = ('<p class="svc-text svc-see">קשור לזה: ' + ' · '.join(f'<a href="{s2 if s2.startswith("https:") else s2 + ".html"}">{e(t)}</a>' for t, s2 in p['see']) + '</p>') if p.get('see') else ''
    rel = ''.join(
        f'<a class="svc-rel glass" href="{r}.html"><img src="../assets/img/{MEDIA[r]}.jpg" alt="{e(SHORT[r])} באפדוס מעלות" loading="lazy" width="480" height="270"><b>{e(SHORT[r])}</b><span>{e(by_slug[r]["h1"])}</span></a>'
        for r in p['related'] if r in by_slug)
    return f"""<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(p['title'])}</title>
<meta name="description" content="{e(p['description'])}">
<meta name="theme-color" content="#0a0a0c">
<script>try{{if(localStorage.getItem("updos-theme2")!=="dark"){{document.documentElement.dataset.theme="light";document.querySelector('meta[name="theme-color"]').content="#eef0f4"}}}}catch(e){{}}</script>
<meta name="geo.region" content="IL-Z">
<meta name="geo.placename" content="מעלות-תרשיחא">
<meta name="geo.position" content="33.0147509;35.2821421">
{head_extra}<meta property="og:type" content="website">
<meta property="og:locale" content="he_IL">
<meta property="og:site_name" content="אפדוס מחשבים וסלולר">
<meta property="og:title" content="{e(p['title'])}">
<meta property="og:description" content="{e(p['description'])}">
<meta property="og:image" content="{img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../assets/img/favicon.png">
<link rel="preload" href="../assets/fonts/SecularOne-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/style.css">
{ld(service)}
{ld(faq)}
{ld(crumbs)}
<script>try{{var a=JSON.parse(localStorage.getItem("updos-a11y")||"{{}}"),c=document.documentElement.classList;if(a.t)c.add("a11y-t"+a.t);["contrast","still","links","font"].forEach(function(k){{if(a[k])c.add("a11y-"+k)}})}}catch(e){{}}</script>
</head>
<body class="svc-page">
<a class="skip-link" href="#main-content">דלג לתוכן הראשי</a>
{NAV}
<main id="main-content" tabindex="-1">
<section class="svc-hero">
  <video class="svc-bg" muted loop playsinline preload="none" data-src="../assets/video/{BG.get(slug, media)}.mp4" poster="../assets/img/{BG.get(slug, media)}.jpg" aria-hidden="true"></video>
  <div class="wrap svc-hero-in">
  <div class="svc-hero-text">
    <nav class="crumbs" aria-label="פירורי לחם"><a href="/">דף הבית</a><span aria-hidden="true">‹</span><a href="/#services">שירותים</a><span aria-hidden="true">‹</span><span aria-current="page">{e(short)}</span></nav>
    <p class="eyebrow">אפדוס · הרב קוק 18, מעלות-תרשיחא</p>
    <h1>{e(p['h1'].replace(' אצלנו באפדוס', ''))}<span class="h1-brand">אצלנו באפדוס</span></h1>
    <p class="lead">{e(p['intro'][0])}</p>
    <div class="cta"><a class="btn btn-wa" href="{wa}" target="_blank" rel="noopener">הצעת מחיר בוואטסאפ</a><a class="btn btn-ghost" href="tel:+97249971888">חנות / וואטסאפ 04-9971888</a><a class="btn btn-ghost" href="tel:+972504228878">נייד 050-422-8878</a></div>
  </div>
  <figure class="svc-demo in-screen"><video class="in-vid on" muted loop playsinline preload="none" data-src="../assets/video/{media}.mp4" poster="../assets/img/{media}.jpg" aria-hidden="true"></video><div class="in-hud" aria-hidden="true"><span class="in-rec"><i></i> אפדוס מחשבים וסלולר</span><span class="in-label">{e(short)}</span><b class="c1"></b><b class="c2"></b><b class="c3"></b><b class="c4"></b><span class="in-scan"></span></div></figure>
  </div>
</section>

<section class="sec svc-sec">
  <div class="wrap narrow">
    <p class="svc-text">{e(p['intro'][1])}</p>{see_html}
  </div>
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">{e(p.get("sym_eyebrow", "מתי להגיע אלינו"))}</p><h2>{e(p.get("sym_h2", "סימנים שהגיע הזמן לבדיקה"))}</h2></div>
    <ul class="svc-symptoms">{''.join(f'<li class="glass">{e(s)}</li>' for s in p['symptoms'])}</ul>
  </div>
</section>

<section class="sec svc-sec">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">איך זה עובד</p><h2>{e(p.get("proc_h2", "ארבעה צעדים, בלי הפתעות"))}</h2></div>
    <ol class="svc-steps">{''.join(f'<li class="glass"><span>{i+1:02d}</span><p>{e(s)}</p></li>' for i, s in enumerate(p['process']))}</ol>
  </div>
</section>

{guide_html}<section class="sec svc-sec">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">למה אפדוס</p><h2>{e(p.get("why_h2", "מעבדה מקומית שאפשר לסמוך עליה"))}</h2></div>
    <ul class="svc-why">{''.join(f'<li>{e(s)}</li>' for s in p['why'])}</ul>
  </div>
</section>

<section class="sec svc-sec">
  <div class="wrap narrow">
    <div class="sec-head"><p class="eyebrow">שאלות נפוצות</p><h2>שאלות על {e(short)}</h2></div>
    <div class="faq">{''.join(f'<details><summary>{e(f["q"])}</summary><p>{e(f["a"])}</p></details>' for f in p['faq'])}</div>
  </div>
</section>

<section class="sec svc-sec">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">שירותים קשורים</p><h2>אולי תצטרכו גם</h2></div>
    <div class="svc-related">{rel}</div>
  </div>
</section>

<section class="sec svc-sec" id="contact">
  <div class="wrap svc-contact glass">
    <div>
      <h2>{'בואו לדבר איתנו בהרב קוק 18' if slug in ('web-development', 'business-marketing-videos') else 'מביאים את המכשיר להרב קוק 18'}</h2>
      <p>המרכז המסחרי הישן במעלות-תרשיחא, בבניין בנק הפועלים לשעבר.</p>
      <ul class="hours"><li><span>א׳–ה׳</span>08:00–19:00</li><li><span>שישי</span>09:00–14:00</li><li><span>שבת</span>סגור</li></ul>
    </div>
    <div class="svc-contact-cta">
      <a class="btn btn-wa" href="{wa}" target="_blank" rel="noopener">שלחו הודעה בוואטסאפ</a>
      <a class="btn btn-ghost" href="tel:+97249971888">טלפון / וואטסאפ בחנות 04-9971888</a>
      <a class="btn btn-ghost" href="tel:+972504228878">נייד 050-422-8878</a>
      <a class="btn btn-waze" href="https://waze.com/ul?ll=33.0147509,35.2821421&navigate=yes" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C7 3 3.6 6.4 3.6 10.6c0 1.6.5 3 1.3 4.1-.3 1.2-1 2-2 2.4.9.6 2.4.8 3.7.3A9.4 9.4 0 0 0 12 19c5 0 8.4-3.5 8.4-8.4S17 3 12 3zm-3 9.2a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm6 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm-3 3.6c-1.6 0-2.9-.9-3.3-2.1h1.3c.4.6 1.1 1 2 1s1.6-.4 2-1h1.3c-.4 1.2-1.7 2.1-3.3 2.1z"/></svg><span class="mg-v">נווטו עם </span>Waze</a>
    </div>
  </div>
  <div class="wrap">
      <div class="map-box">
        <iframe class="map" src="https://maps.google.com/maps?q=33.0147509,35.2821421&z=16&hl=iw&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="מפה – אפדוס מחשבים וסלולר, הרב קוק 18 מעלות"></iframe>
        <div class="map-pin"><b>אפדוס</b><span>הרב קוק 18, מעלות</span></div>
        <div class="map-go"><a class="btn btn-waze" href="https://waze.com/ul?ll=33.0147509,35.2821421&navigate=yes" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C7 3 3.6 6.4 3.6 10.6c0 1.6.5 3 1.3 4.1-.3 1.2-1 2-2 2.4.9.6 2.4.8 3.7.3A9.4 9.4 0 0 0 12 19c5 0 8.4-3.5 8.4-8.4S17 3 12 3zm-3 9.2a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm6 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm-3 3.6c-1.6 0-2.9-.9-3.3-2.1h1.3c.4.6 1.1 1 2 1s1.6-.4 2-1h1.3c-.4 1.2-1.7 2.1-3.3 2.1z"/></svg><span class="mg-v">נווטו עם </span>Waze</a><a class="btn btn-ghost" href="https://www.google.com/maps/dir/?api=1&destination=33.0147509,35.2821421" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a7 7 0 0 0-7 7c0 5.2 7 12 7 12s7-6.8 7-12a7 7 0 0 0-7-7zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z"/></svg><span class="mg-v">נווטו עם </span>Google Maps</a></div>
      </div>
  </div>
</section>
</main>
{FOOT.replace('{links}', svc_links(slug))}
<nav class="mbar" aria-label="פעולות מהירות"><a class="mb-wa" href="{wa}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>וואטסאפ</a><details class="mb-call"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>חיוג</summary><div class="mb-menu"><a href="tel:+972504228878"><b>לירן · נייד</b><span dir="ltr">050-422-8878</span></a><a href="tel:+97249971888"><b>טלפון / וואטסאפ בחנות</b><span dir="ltr">04-9971888</span></a></div></details><a class="mb-nav" href="https://waze.com/ul?ll=33.0147509,35.2821421&amp;navigate=yes" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>ניווט</a></nav>
<a class="fab-wa" href="{wa}" target="_blank" rel="noopener" aria-label="וואטסאפ">
  <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-2.6-1.6 9.6 9.6 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.5-.6.3-.5v-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.8.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>
</a>
<script type="module" src="../assets/sound.js"></script>
{SCRIPT}
<script src="/hit.js?v=1" defer></script>
</body>
</html>
"""

for p in pages:
    io.open(os.path.join(OUT, p['slug'] + '.html'), 'w', encoding='utf-8', newline='\n').write(build(p))

# llms.txt — תקציר לקוראי בינה מלאכותית
base = SITE + '/' if SITE else ''
lines = ["# אפדוס מחשבים וסלולר (UPDOS)", "",
         "> מעבדת תיקון סלולר ומחשבים וחנות במעלות-תרשיחא: הרב קוק 18. נייד/וואטסאפ 050-422-8878, טלפון / וואטסאפ בחנות 04-9971888, מייל Updos@walla.com. שעות: א׳–ה׳ 08:00–19:00, ו׳ 09:00–14:00, שבת סגור.", "",
         "## שירותים", ""]
lines += [f"- [{SHORT[p['slug']]}]({base}services/{p['slug']}.html): {p['description']}" for p in pages]
lines += ["", "## עוד", "", f"- [דף הבית]({base}): כל השירותים, מעבדת תלת־ממד, סרטונים, שאלות נפוצות ויצירת קשר"]
io.open(os.path.join(ROOT, 'llms.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')

robots = "User-agent: *\nAllow: /\n"
if SITE:
    robots += f"\nSitemap: {SITE}/sitemap.xml\n"
    urls = [SITE + '/'] + [f"{SITE}/services/{p['slug']}.html" for p in pages] + [f"{SITE}/{x}.html" for x in ('team', 'accessibility', 'privacy')]
    sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + \
         ''.join(f'  <url><loc>{u}</loc><lastmod>{__import__("datetime").date.today().isoformat()}</lastmod></url>\n' for u in urls) + '</urlset>\n'
    io.open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8', newline='\n').write(sm)
io.open(os.path.join(ROOT, 'robots.txt'), 'w', encoding='utf-8', newline='\n').write(robots)
print('built', len(pages), 'pages; site =', SITE or '(none)')

import subprocess, sys as _s
subprocess.run([_s.executable, "tools/stamp_assets.py"])
