/* רקע חי: נקודות קטנות כמו כוכבים שנעות ומנצנצות מעל הרקע המקורי, ומדי פעם כוכב נופל דק.
   (לירן ביקש שיהיו יותר נראים וזזים יותר, 2026-12-06.) נעצר כשהלשונית מוסתרת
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
  const COLS = [[255, 255, 255], [255, 255, 255], [255, 255, 255], [242, 196, 107], [255, 120, 125]];
  // מצב בהיר: כוכבי זהב, גרפיט ומעט אדום, בולטים יותר כדי שייראו על רקע פלטינה
  const COLS_L = [[184, 134, 40], [201, 153, 58], [160, 112, 24], [52, 66, 92], [226, 182, 90]];
  const light = () => document.documentElement.dataset.theme === 'light';
  let W = 0, H = 0, stars = [], last = 0, raf = 0, shoot = null, nextShoot = 0;

  function build() {
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const n = Math.round((W * H) / (mobile ? 6500 : 7500));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 0.7 + Math.random() ** 2 * 1.7,
      ci: Math.floor(Math.random() * COLS.length),
      a: 0.4 + Math.random() * 0.5,
      ph: Math.random() * Math.PI * 2, tw: 0.7 + Math.random() * 1.6,
      vy: -(6 + Math.random() * 12), vx: (Math.random() - 0.5) * 6,
      depth: 0.35 + Math.random() * 0.65
    }));
  }

  function paint(s, dt) {
    x.setTransform(DPR, 0, 0, DPR, 0, 0);
    x.clearRect(0, 0, W, H);
    const sc = scrollY, L = light(), PAL = L ? COLS_L : COLS, boost = L ? 1.35 : 1;
    stars.forEach(p => {
      if (dt) { p.x += p.vx * dt; p.y += p.vy * dt * p.depth; if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; } if (p.x < -4) p.x = W + 4; if (p.x > W + 4) p.x = -4; }
      // תזוזה בגלילה לפי עומק (פרלקסה)
      let y = (p.y - sc * 0.08 * p.depth) % (H + 8); if (y < -4) y += H + 8;
      const c = PAL[p.ci], a = Math.min(1, p.a * boost * (0.45 + 0.55 * Math.sin(s * p.tw + p.ph)));
      x.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a})`;
      x.beginPath(); x.arc(p.x, y, p.r * (L ? 1.1 : 1), 0, 7); x.fill();
      if (p.r > 1.2) { x.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a * (L ? 0.22 : 0.18)})`; x.beginPath(); x.arc(p.x, y, p.r * 3.4, 0, 7); x.fill(); }
      // במצב בהיר: הכוכבים הגדולים מקבלים ניצוץ בצורת צלב, כמו נצנוץ זהב
      if (L && p.r > 1.6) { x.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${a * 0.55})`; x.lineWidth = 0.7; const k = p.r * 3.2; x.beginPath(); x.moveTo(p.x - k, y); x.lineTo(p.x + k, y); x.moveTo(p.x, y - k); x.lineTo(p.x, y + k); x.stroke(); }
    });
    // כוכב נופל דק ועדין, פעם בכמה שניות
    if (dt) {
      if (!shoot && s > nextShoot) {
        const fromRight = Math.random() < 0.5;
        shoot = { x: fromRight ? W * (0.55 + Math.random() * 0.45) : W * Math.random() * 0.45, y: H * Math.random() * 0.45, vx: (fromRight ? -1 : 1) * (380 + Math.random() * 220), vy: 150 + Math.random() * 110, life: 0, max: 0.9 + Math.random() * 0.5 };
        nextShoot = s + 5 + Math.random() * 6;
      }
      if (shoot) {
        shoot.life += dt; shoot.x += shoot.vx * dt; shoot.y += shoot.vy * dt;
        const k = shoot.life / shoot.max, fade = Math.sin(Math.min(1, k) * Math.PI);
        const len = 0.16, tx = shoot.x - shoot.vx * len, ty = shoot.y - shoot.vy * len;
        const g = x.createLinearGradient(shoot.x, shoot.y, tx, ty);
        if (light()) { g.addColorStop(0, `rgba(170,118,24,${0.9 * fade})`); g.addColorStop(1, 'rgba(201,153,58,0)'); }
        else { g.addColorStop(0, `rgba(255,240,215,${0.85 * fade})`); g.addColorStop(1, 'rgba(255,90,100,0)'); }
        x.strokeStyle = g; x.lineWidth = 1.4; x.lineCap = 'round';
        x.beginPath(); x.moveTo(shoot.x, shoot.y); x.lineTo(tx, ty); x.stroke();
        if (k >= 1) shoot = null;
      }
    }
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (document.hidden || document.documentElement.classList.contains('player-open')) return;
    if (now - last < 1000 / 30 - 1) return;
    const dt = Math.min(0.06, (now - last) / 1000 || 0.033); last = now;
    paint(now / 1000, dt);
  }
  function start() {
    cancelAnimationFrame(raf);
    if (still()) { paint(0, 0); return; }
    last = performance.now(); nextShoot = last / 1000 + 3; raf = requestAnimationFrame(frame);
  }
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (Math.abs(innerWidth - W) > 40 || Math.abs(innerHeight - H) > 160) { build(); if (still()) paint(0, 0); } }, 200); });
  addEventListener('scroll', () => { if (still()) paint(0, 0); }, { passive: true });
  new MutationObserver(start).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
  build(); start();
}
