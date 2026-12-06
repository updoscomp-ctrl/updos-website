"""הופך את logo-on-dark.png ל-SVG וקטורי מחולק לחלקים (לאנימציית הפתיח)."""
import cv2, numpy as np, sys
from PIL import Image
S = 6
im = np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(np.float32)
r, g, b, a = [im[..., i] for i in range(4)]
al = a / 255
white = al * (g > 120)
red = al * ((r > 120) & (g < 120))
def cover(m):
    big = cv2.resize(m, None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC)
    big = cv2.GaussianBlur(big, (0, 0), S * 0.35)
    return (big > 0.5).astype(np.uint8)
def paths(mask, keep):
    cs, hier = cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    out = {}
    if hier is None: return out
    hier = hier[0]
    for i, c in enumerate(cs):
        if hier[i][3] != -1: continue  # רק קווי מתאר חיצוניים; החורים מצורפים אליהם
        x, y, w, h = cv2.boundingRect(c)
        key = keep((x + w / 2) / S, (y + h / 2) / S)
        if not key: continue
        group = [c] + [cs[j] for j in range(len(cs)) if hier[j][3] == i]
        d = ''
        for cc in group:
            cc = cv2.approxPolyDP(cc, 0.9, True)[:, 0, :] / S
            if len(cc) < 3: continue
            d += 'M' + 'L'.join(f'{p[0]:.2f},{p[1]:.2f}' for p in cc) + 'Z'
        out.setdefault(key, []).append(d)
    return out
def wkey(cx, cy):
    if cy < 240: return 'phone-top'
    if cy > 470: return 'phone-bot'
    return 'U' if cx < 160 else 'P' if cx < 318 else 'D' if cx < 475 else 'S'
def rkey(cx, cy):
    return 'power' if cy < 425 else 'tag'
P = {**paths(cover(white), wkey), **paths(cover(red), rkey)}
order = ['phone-top', 'phone-bot', 'U', 'P', 'D', 'power', 'S', 'tag']
svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 808 723" class="logo-svg">']
for k in order:
    fill = '#ff1f2d' if k in ('power', 'tag') else '#ffffff'
    svg.append(f'<g class="lg lg-{k}" fill="{fill}" fill-rule="evenodd"><path d="{"".join(P.get(k, []))}"/></g>')
svg.append('</svg>')
open(sys.argv[2], 'w', encoding='utf-8').write('\n'.join(svg))
print({k: len(''.join(v)) for k, v in P.items()})
