# -*- coding: utf-8 -*-
"""מייצר את src/theme-light.css: גרסת "מצב בהיר" של כל הצבעים באתר.
עובר על src/style.css, ולכל כלל שיש בו צבע כותב כלל מקביל תחת html[data-theme=light]
עם צבע מתאים לרקע בהיר: טקסט לבן הופך לכהה, משטחים כהים הופכים לבהירים, צללים מתרככים.
תיקונים ידניים (מדיה, כפתורים, אזורים שנשארים כהים) נמצאים ב-src/theme-light-fix.css.
רץ אוטומטית מתוך build.sh."""
import io, re, colorsys

SRC = io.open('src/style.css', encoding='utf-8').read()
SRC = re.sub(r'/\*.*?\*/', '', SRC, flags=re.S)
P = 'html[data-theme=light]'

# ---------- פירוק CSS פשוט ----------
def parse(s, i=0):
    out = []; buf = ''
    while i < len(s):
        c = s[i]
        if c in '"\'':
            j = s.index(c, i + 1); buf += s[i:j + 1]; i = j + 1; continue
        if c == '{':
            head = buf.strip(); buf = ''
            if head.startswith('@') and not head.startswith('@font-face') and not head.startswith('@page'):
                kids, i = parse(s, i + 1); out.append(('at', head, kids))
            else:
                j = i + 1; depth = 1
                while depth:
                    if s[j] == '{': depth += 1
                    elif s[j] == '}': depth -= 1
                    j += 1
                out.append(('rule', head, s[i + 1:j - 1])); i = j
            continue
        if c == '}':
            return out, i + 1
        if c == ';' and buf.strip().startswith('@'):
            buf = ''; i += 1; continue
        buf += c; i += 1
    return out, i

# ---------- צבעים ----------
NAMED = {'#fff': (255, 255, 255), '#ffffff': (255, 255, 255), '#000': (0, 0, 0), '#000000': (0, 0, 0)}
COL = re.compile(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b|\bblack\b')
def to_rgba(t):
    t = t.lower()
    if t == 'white': return (255, 255, 255, 1.0)
    if t == 'black': return (0, 0, 0, 1.0)
    if t.startswith('#'):
        h = t[1:]
        if len(h) in (3, 4): h = ''.join(c * 2 for c in h)
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1.0
        return (r, g, b, a)
    nums = re.findall(r'[\d.]+%?', t)
    vals = [float(n[:-1]) * 2.55 if n.endswith('%') else float(n) for n in nums[:3]]
    a = float(nums[3][:-1]) / 100 if len(nums) > 3 and nums[3].endswith('%') else (float(nums[3]) if len(nums) > 3 else 1.0)
    return (*[int(v) for v in vals], a)
def fmt(r, g, b, a):
    a = round(max(0, min(1, a)), 3)
    return f'rgba({r},{g},{b},{a:g})' if a < 1 else '#%02x%02x%02x' % (r, g, b)
def hls(r, g, b): return colorsys.rgb_to_hls(r / 255, g / 255, b / 255)

INK = (17, 20, 27); MUTE = (84, 90, 102); IVORY = (238, 240, 244); PAPER = (251, 252, 253)
GOLD_TXT = (150, 103, 20)
def kind(rgb):
    h, l, s = hls(*rgb)
    if s < .18 or l > .93 or l < .13:
        return 'light' if l > .6 else 'dark' if l < .3 else 'mid'
    if .09 < h < .16 and l > .55: return 'gold'
    return 'sat'

def is_red(rgb):
    h, l, sat = hls(*rgb)
    return (h < .04 or h > .94) and sat > .35

TEXT_P = {'color', 'fill', 'stroke', 'caret-color', '-webkit-text-fill-color', 'text-decoration-color', 'column-rule-color'}
def map_text(c):
    r, g, b, a = c; k = kind((r, g, b))
    if k == 'light':
        l = hls(r, g, b)[1]
        base = INK if l > .86 else MUTE
        return fmt(*base, a)
    if k == 'gold': return fmt(*GOLD_TXT, a)
    if k == 'mid': return fmt(*MUTE, a)
    if k == 'sat' and is_red((r, g, b)): return fmt(*GOLD_TXT, a)
    return None
def map_surface(c, prop):
    r, g, b, a = c; k = kind((r, g, b))
    if k == 'light':  # שכבת לבן שקופה על רקע כהה → שכבה כהה עדינה / משטח לבן
        if prop.startswith('border') or prop.startswith('outline') or prop == 'box-shadow' and a < .3:
            return fmt(22, 30, 44, min(.22, a * 1.5 + .02))
        if a >= .9 and hls(r, g, b)[1] > .9: return fmt(*INK, a)  # קווים/נקודות לבנים מלאים
        if a <= .12: return fmt(255, 255, 255, min(.92, .45 + a * 5))
        return fmt(22, 30, 44, a * .12)
    if k == 'dark':
        if prop in ('box-shadow', 'text-shadow', 'filter'): return fmt(20, 30, 48, a * .28)
        if prop.startswith('border') or prop.startswith('outline'): return fmt(22, 30, 44, min(.2, a * .3))
        l = hls(r, g, b)[1]
        base = IVORY if l < .045 else PAPER
        return fmt(*base, a)
    if k == 'mid':
        return fmt(150, 156, 168, a)
    # במצב בהיר כל האדום הופך לזהב (בקשת לירן): זוהר שקוף → זוהר זהב עדין, משטח מלא → זהב
    if k == 'sat' and is_red((r, g, b)):
        if a < .4: return fmt(201, 153, 58, min(.6, a * .9))
        return fmt(*((138, 95, 16) if hls(r, g, b)[1] < .38 else (184, 134, 40)), a)
    if k == 'sat' and prop == 'box-shadow':
        return fmt(r, g, b, a * .55)
    return None

def map_value(prop, val):
    is_text = prop in TEXT_P
    changed = False
    def rep(m):
        nonlocal changed
        c = to_rgba(m.group(0))
        new = map_text(c) if is_text else map_surface(c, prop)
        if new is None: return m.group(0)
        changed = True; return new
    out = COL.sub(rep, val)
    return out if changed else None

COLOR_PROPS = TEXT_P | {'background', 'background-color', 'background-image', 'border', 'border-color', 'border-top', 'border-bottom',
    'border-left', 'border-right', 'border-inline-start', 'border-inline-end', 'border-block-start', 'border-block-end',
    'border-top-color', 'border-bottom-color', 'border-left-color', 'border-right-color', 'outline', 'outline-color',
    'box-shadow', 'text-shadow', 'filter'}

# אזורים שנשארים כהים גם במצב בהיר (מדיה, פתיח, ניגודיות גבוהה) — לא נוגעים בהם כאן
SKIP_SEL = re.compile(r'#intro|\.ix-|a11y-contrast|html\.light|data-theme|\.uxs|\.ux-b|\.ux-dock|#gl\b|\.hero-vid|\.vid-cap|\.reel|\.lab3d|\.lab-|\.ipad-home|\.mb-wa|\.btn-wa|\.fab-wa|\.btn-red|\.btn-primary|\.a11y-btn|\.soc|\.in-|\.intro-gate|\.gate-|::selection')
KEEP_WHITE = re.compile(r'btn|badge|tag\b|chip|play|(?<!fig)caption|(?<!h)over|reel|vid|fab|a11y-btn|mb-wa|\bwa\b|-wa\b|red\b|live|dot\b|pill|ab-msg|sticker|ribbon|count|num\b|step-n|bubble|svc-demo|social|soc-')

def pref(sel):
    parts = [p.strip() for p in re.split(r',(?![^()]*\))', sel)]
    out = []
    for p in parts:
        if p.startswith(':root'): out.append(P + p[5:])
        elif p.startswith('html'): out.append('html[data-theme=light]' + p[4:])
        else: out.append(P + ' ' + p)
    return ','.join(out)

def decls(body):
    res = []
    for d in re.split(r';(?![^(]*\))', body):
        if ':' not in d: continue
        k, v = d.split(':', 1); k = k.strip().lower(); v = v.strip()
        if k.startswith('--') or not v: continue
        res.append((k, v))
    return res

def has_sat_bg(ds):
    for k, v in ds:
        if k.startswith('background'):
            for m in COL.finditer(v):
                r, g, b, a = to_rgba(m.group(0))
                if kind((r, g, b)) in ('sat', 'gold') and a > .5: return True
            if 'var(--red' in v or 'var(--gold' in v: return True
    return False

def split_bg(v):
    """מפריד ערך background לרשימת מעברי צבע ולצבע רקע בודד (אם יש)."""
    grads = []; i = 0; rest = ''
    while i < len(v):
        m = re.match(r'(?:repeating-)?(?:linear|radial|conic)-gradient\(', v[i:])
        if m:
            j = i + m.end(); depth = 1
            while depth:
                if v[j] == '(': depth += 1
                elif v[j] == ')': depth -= 1
                j += 1
            grads.append(v[i:j]); i = j; continue
        rest += v[i]; i += 1
    if 'url(' in v: return '', ''
    cols = COL.findall(rest)
    return ','.join(grads), (cols[-1] if cols else '')

# כל דריסה נשמרת לפי (הקשר מדיה, סלקטור, מאפיין). הצהרה מקורית מאוחרת יותר לאותו מפתח
# מבטלת דריסה קודמת, כדי לא "להחיות" עיצוב שהאתר כבר ביטל בהמשך הקובץ (למשל background:none).
OUT = {}     # key -> (order, media, selector_part, css_decl)
ORDER = [0]
AFFECTS = {'background': ('background-image', 'background-color'), 'border': ('border-color',), 'outline': ('outline-color',)}
def put(media, part, prop, decl):
    ORDER[0] += 1
    OUT[(media, part, prop)] = (ORDER[0], media, part, decl)
def drop(media, part, prop):
    for pr in (prop,) + AFFECTS.get(prop, ()):
        OUT.pop((media, part, pr), None)

def gen(nodes, media=''):
    for n in nodes:
        if n[0] == 'at':
            head = n[1]
            if head.startswith('@keyframes') or head.startswith('@-webkit-keyframes'):
                continue  # אנימציות נשארות כמו שהן
            gen(n[2], (media + ' ' + head).strip())
            continue
        _, sel, body = n
        if not sel: continue
        parts = [s.strip() for s in re.split(r',(?![^()]*\))', sel)]
        ds = decls(body)
        skip = bool(SKIP_SEL.search(sel))
        satbg = has_sat_bg(ds)
        clip_text = any(k.endswith('background-clip') and 'text' in v for k, v in ds) or any(s in CLIP_SELS for s in parts)
        for k, v in ds:
            if k not in COLOR_PROPS: continue
            for part in parts: drop(media, part, k)
            if skip: continue
            imp = '!important' in v
            vv = v.replace('!important', '').strip()
            if k in TEXT_P and satbg:
                continue
            if KEEP_WHITE.search(sel):  # אלמנט שיושב על תמונה/וידאו או כפתור צבעוני: נשאר כמו שהוא
                continue
            # טקסט עם מעבר צבע (background-clip:text) מטופל כמו צבע טקסט
            nv = map_value('color' if clip_text and k.startswith('background') else k, vv)
            if not nv: continue
            im = '!important' if imp else ''
            for part in parts:
                if k == 'background':  # לא לדרוס את קיצור הרקע: זה מאפס גודל, מיקום וחיתוך
                    grads, rest = split_bg(nv)
                    if grads: put(media, part, 'background-image', f'background-image:{grads}{im}')
                    if rest: put(media, part, 'background-color', f'background-color:{rest}{im}')
                else:
                    put(media, part, k, f'{k}:{nv}{im}')

def emit():
    rows = sorted(OUT.values())
    out = []
    for _, media, part, decl in rows:
        rule = pref(part) + '{' + decl + '}'
        if media:
            for m in reversed(media.split(' @')):
                m = m if m.startswith('@') else '@' + m
                rule = m + '{' + rule + '}'
        out.append(rule)
    return out

tree, _ = parse(SRC)
CLIP_SELS = set()
def _collect(nodes):
    for n in nodes:
        if n[0] == 'at': _collect(n[2]); continue
        if re.search(r'background-clip\s*:\s*text', n[2]):
            CLIP_SELS.update(s.strip() for s in n[1].split(','))
_collect(tree)
gen(tree)
css = emit()
io.open('src/theme-light.css', 'w', encoding='utf-8', newline='\n').write(
    '/* נוצר אוטומטית מ-src/style.css על ידי tools/build_light_css.py — לא לערוך ידנית */\n' + '\n'.join(css) + '\n')
print('light rules', len(css))
