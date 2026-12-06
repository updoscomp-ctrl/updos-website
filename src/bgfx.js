/* רקע חי לאתר: מסלולי מעגל מודפס על הרשת, פולסים חשמליים שרצים עליהם,
   כתמי אור שנעים לאט וקו סריקה. קל משקל: נעצר כשהלשונית מוסתרת, איטי יותר בטלפון,
   ונשאר סטטי למי שביקש להפחית תנועה. */

export function initBgFx() {
  if (window.__bgfx) return; window.__bgfx = true;
  const cv = document.createElement('canvas');
  cv.id = 'bgfx'; cv.setAttribute('aria-hidden', 'true');
  const grid = document.querySelector('.bg-grid');
  grid ? grid.after(cv) : document.body.prepend(cv);
  const x = cv.getContext('2d');
  const G = 64;
  const mobile = matchMedia('(max-width:820px)').matches;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-still');
  const DPR = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);
  const RED = [255, 31, 45], GOLD = [242, 196, 107];

  let W = 0, H = 0, worldH = 0, traces = [], pulses = [], rings = [], twinkles = [], layer = null;
  let mx = -9999, my = -9999, last = 0, raf = 0;

  // מסלול: קווים על קווי הרשת עם כיפופים של 45 מעלות, ונקודת מגע בכל קצה
  function makeTrace() {
    const cols = Math.ceil(W / G) + 2, rows = Math.ceil(worldH / G);
    let cx = Math.floor(Math.random() * cols) * G, cy = Math.floor(Math.random() * rows) * G;
    const pts = [[cx, cy]];
    let dir = [[1, 0], [-1, 0], [0, 1], [0, -1]][Math.floor(Math.random() * 4)];
    const segs = 3 + Math.floor(Math.random() * 4);
    for (let i = 0; i < segs; i++) {
      if (i && Math.random() < 0.45) {
        // פנייה של 45 מעלות לקטע קצר, ואז ממשיכים ישר
        const d = [dir[0] || (Math.random() < 0.5 ? 1 : -1), dir[1] || (Math.random() < 0.5 ? 1 : -1)];
        cx += d[0] * G; cy += d[1] * G; pts.push([cx, cy]);
        dir = Math.random() < 0.5 ? [d[0], 0] : [0, d[1]];
      }
      const n = 1 + Math.floor(Math.random() * 4);
      cx += dir[0] * G * n; cy += dir[1] * G * n; pts.push([cx, cy]);
    }
    const lens = [0]; for (let i = 1; i < pts.length; i++) lens.push(lens[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, lens, len: lens[lens.length - 1], gold: Math.random() < 0.28 };
  }
  function at(t, s) {
    let i = 1; while (i < t.lens.length - 1 && t.lens[i] < s) i++;
    const a = t.pts[i - 1], b = t.pts[i], k = (s - t.lens[i - 1]) / ((t.lens[i] - t.lens[i - 1]) || 1);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }
  function spawn(p) {
    const t = traces[Math.floor(Math.random() * traces.length)];
    Object.assign(p || {}, {});
    return Object.assign(p || {}, { t, s: 0, v: (mobile ? 140 : 170) + Math.random() * 190, wait: Math.random() * 2.2, rev: Math.random() < 0.5 });
  }

  function build() {
    W = innerWidth; H = innerHeight; worldH = Math.ceil((H + G * 6) / G) * G;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const nT = Math.round((W * worldH) / (mobile ? 52000 : 36000));
    traces = Array.from({ length: nT }, makeTrace);
    // שכבה סטטית של המסלולים: מצוירת פעם אחת
    layer = document.createElement('canvas'); layer.width = Math.round(W * DPR); layer.height = Math.round(worldH * DPR);
    const l = layer.getContext('2d'); l.scale(DPR, DPR); l.lineCap = 'round'; l.lineJoin = 'round';
    traces.forEach(t => {
      l.strokeStyle = t.gold ? 'rgba(242,196,107,.10)' : 'rgba(255,255,255,.065)'; l.lineWidth = 1.4;
      l.beginPath(); t.pts.forEach(([px, py], i) => i ? l.lineTo(px, py) : l.moveTo(px, py)); l.stroke();
      [t.pts[0], t.pts[t.pts.length - 1]].forEach(([px, py]) => {
        l.fillStyle = '#0a0a0d'; l.beginPath(); l.arc(px, py, 4, 0, 7); l.fill();
        l.strokeStyle = t.gold ? 'rgba(242,196,107,.28)' : 'rgba(255,60,70,.22)'; l.lineWidth = 1.4; l.beginPath(); l.arc(px, py, 4, 0, 7); l.stroke();
      });
    });
    const nP = mobile ? 9 : 18;
    pulses = Array.from({ length: nP }, () => spawn());
    pulses.forEach(p => { p.s = Math.random() * p.t.len; p.wait = 0; });
    rings = []; twinkles = [];
  }

  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  function drawPulse(p, off) {
    const t = p.t, col = t.gold ? GOLD : RED, trail = 90;
    for (let k = 0; k < 2; k++) {
      const oy = -off + k * worldH;
      let s = p.rev ? t.len - p.s : p.s;
      const [hx, hy0] = at(t, s), hy = hy0 + oy;
      if (hy < -G * 2 || hy > H + G * 2) continue;
      const near = Math.hypot(hx - mx, hy - my) < 220 ? 1.6 : 1;
      // שובל
      x.lineWidth = 2; x.lineCap = 'round';
      for (let j = 0; j < 7; j++) {
        const s1 = p.s - (trail / 7) * j, s2 = p.s - (trail / 7) * (j + 1); if (s2 < 0) break;
        const [ax, ay] = at(t, p.rev ? t.len - s1 : s1), [bx, by] = at(t, p.rev ? t.len - s2 : s2);
        x.strokeStyle = rgba(col, (0.55 - j * 0.075) * near); x.beginPath(); x.moveTo(ax, ay + oy); x.lineTo(bx, by + oy); x.stroke();
      }
      // ראש זוהר
      const g = x.createRadialGradient(hx, hy, 0, hx, hy, 16 * near);
      g.addColorStop(0, rgba([255, 255, 255], 0.95)); g.addColorStop(0.25, rgba(col, 0.75)); g.addColorStop(1, rgba(col, 0));
      x.fillStyle = g; x.beginPath(); x.arc(hx, hy, 16 * near, 0, 7); x.fill();
    }
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (document.hidden) return;
    const minDt = mobile ? 1000 / 30 : 1000 / 60;
    if (now - last < minDt - 1) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    paint(now / 1000, dt);
  }

  function paint(s, dt) {
    x.setTransform(DPR, 0, 0, DPR, 0, 0);
    x.clearRect(0, 0, W, H);
    // כתמי אור שנעים לאט
    [[0.18 + Math.sin(s * 0.11) * 0.12, 0.25 + Math.cos(s * 0.09) * 0.15, 0.55, RED, 0.10], [0.85 + Math.cos(s * 0.07) * 0.1, 0.8 + Math.sin(s * 0.1) * 0.12, 0.45, [255, 110, 40], 0.06], [0.6 + Math.sin(s * 0.05) * 0.2, 0.45 + Math.sin(s * 0.13) * 0.2, 0.35, GOLD, 0.035]].forEach(([fx, fy, fr, c, a]) => {
      const r = Math.max(W, H) * fr, g = x.createRadialGradient(fx * W, fy * H, 0, fx * W, fy * H, r);
      g.addColorStop(0, rgba(c, a)); g.addColorStop(1, rgba(c, 0)); x.fillStyle = g; x.fillRect(0, 0, W, H);
    });
    // המסלולים, עם תזוזה עדינה בגלילה
    const off = ((scrollY * 0.18) % worldH + worldH) % worldH;
    x.drawImage(layer, 0, -off * DPR, layer.width, layer.height, 0, 0, layer.width / DPR, layer.height / DPR);
    x.drawImage(layer, 0, 0, layer.width, layer.height, 0, worldH - off, layer.width / DPR, layer.height / DPR);
    if (!dt) return;
    // נקודות רשת שמנצנצות
    if (Math.random() < (mobile ? 0.04 : 0.09)) twinkles.push({ x: Math.floor(Math.random() * (W / G + 1)) * G, y: Math.floor(Math.random() * (H / G + 1)) * G - (off % G), a: 1 });
    twinkles = twinkles.filter(t => (t.a -= dt * 0.7) > 0);
    twinkles.forEach(t => { x.strokeStyle = rgba(GOLD, t.a * 0.6); x.lineWidth = 1.2; x.beginPath(); x.moveTo(t.x - 6, t.y); x.lineTo(t.x + 6, t.y); x.moveTo(t.x, t.y - 6); x.lineTo(t.x, t.y + 6); x.stroke(); });
    // פולסים
    pulses.forEach(p => {
      if (p.wait > 0) { p.wait -= dt; return; }
      p.s += p.v * dt;
      if (p.s >= p.t.len) {
        const end = p.rev ? p.t.pts[0] : p.t.pts[p.t.pts.length - 1];
        rings.push({ x: end[0], y: end[1], r: 3, a: 0.9, gold: p.t.gold });
        spawn(p); return;
      }
      drawPulse(p, off);
    });
    // הבזק כשפולס מגיע לנקודת מגע
    rings = rings.filter(r => (r.a -= dt * 1.6) > 0);
    rings.forEach(r => { r.r += dt * 46; [0, worldH].forEach(k => { const yy = r.y - off + k; if (yy < -40 || yy > H + 40) return; x.strokeStyle = rgba(r.gold ? GOLD : RED, r.a); x.lineWidth = 1.6; x.beginPath(); x.arc(r.x, yy, r.r, 0, 7); x.stroke(); }); });
    // קו סריקה שעובר מדי פעם
    const cyc = (s % 11) / 11;
    if (cyc < 0.35) {
      const yy = (cyc / 0.35) * (H + 200) - 100, g = x.createLinearGradient(0, yy - 60, 0, yy + 2);
      g.addColorStop(0, 'rgba(255,40,50,0)'); g.addColorStop(1, 'rgba(255,40,50,.07)'); x.fillStyle = g; x.fillRect(0, yy - 60, W, 62);
      x.fillStyle = 'rgba(255,90,100,.16)'; x.fillRect(0, yy, W, 1);
    }
  }

  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX; my = e.clientY; } }, { passive: true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (Math.abs(innerWidth - W) > 40 || Math.abs(innerHeight - H) > 160) { build(); if (still()) paint(0, 0); } }, 200); });

  function start() {
    cancelAnimationFrame(raf);
    if (still()) { paint(0, 0); return; }
    last = performance.now(); raf = requestAnimationFrame(frame);
  }
  // מצב "עצירת תנועה" בתפריט הנגישות משנה מחלקה על html
  new MutationObserver(start).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  addEventListener('scroll', () => { if (still()) paint(0, 0); }, { passive: true });
  build(); start();
}
