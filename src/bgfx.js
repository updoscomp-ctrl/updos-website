/* רקע חי עדין: נקודות קטנות כמו כוכבים שנעות לאט ומנצנצות בעדינות מעל הרקע המקורי.
   בלי פסים ובלי הבהובים חזקים, כדי לא להסיח את העין. נעצר כשהלשונית מוסתרת
   ונשאר סטטי למי שביקש להפחית תנועה. */

export function initBgFx() {
  if (window.__bgfx) return; window.__bgfx = true;
  const cv = document.createElement('canvas');
  cv.id = 'bgfx'; cv.setAttribute('aria-hidden', 'true');
  const grid = document.querySelector('.bg-grid');
  grid ? grid.after(cv) : document.body.prepend(cv);
  const x = cv.getContext('2d');
  const mobile = matchMedia('(max-width:820px)').matches;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-still');
  const DPR = Math.min(devicePixelRatio || 1, 2);
  const COLS = [[255, 255, 255], [255, 255, 255], [242, 196, 107], [255, 120, 125]];
  let W = 0, H = 0, stars = [], last = 0, raf = 0;

  function build() {
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const n = Math.round((W * H) / (mobile ? 9000 : 11000));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 0.5 + Math.random() ** 2 * 1.3,
      c: COLS[Math.floor(Math.random() * COLS.length)],
      a: 0.25 + Math.random() * 0.45,
      ph: Math.random() * Math.PI * 2, tw: 0.4 + Math.random() * 0.9,
      vy: -(2 + Math.random() * 5), vx: (Math.random() - 0.5) * 2,
      depth: 0.3 + Math.random() * 0.7
    }));
  }

  function paint(s, dt) {
    x.setTransform(DPR, 0, 0, DPR, 0, 0);
    x.clearRect(0, 0, W, H);
    const sc = scrollY;
    stars.forEach(p => {
      if (dt) { p.x += p.vx * dt; p.y += p.vy * dt * p.depth; if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; } if (p.x < -4) p.x = W + 4; if (p.x > W + 4) p.x = -4; }
      // תזוזה קלה בגלילה לפי עומק
      let y = (p.y - sc * 0.04 * p.depth) % (H + 8); if (y < -4) y += H + 8;
      const a = p.a * (0.55 + 0.45 * Math.sin(s * p.tw + p.ph));
      x.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${a})`;
      x.beginPath(); x.arc(p.x, y, p.r, 0, 7); x.fill();
      if (p.r > 1.35) { x.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${a * 0.12})`; x.beginPath(); x.arc(p.x, y, p.r * 3.2, 0, 7); x.fill(); }
    });
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (document.hidden) return;
    if (now - last < 1000 / 30 - 1) return;
    const dt = Math.min(0.06, (now - last) / 1000 || 0.033); last = now;
    paint(now / 1000, dt);
  }
  function start() {
    cancelAnimationFrame(raf);
    if (still()) { paint(0, 0); return; }
    last = performance.now(); raf = requestAnimationFrame(frame);
  }
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (Math.abs(innerWidth - W) > 40 || Math.abs(innerHeight - H) > 160) { build(); if (still()) paint(0, 0); } }, 200); });
  addEventListener('scroll', () => { if (still()) paint(0, 0); }, { passive: true });
  new MutationObserver(start).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  build(); start();
}
