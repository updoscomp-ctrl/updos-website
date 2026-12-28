import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playIntro } from './intro.js';
import { initSound, enable, silence, introSfx, startMusicLater } from './sound.js';
import { initA11y, isStill } from './a11y.js';
import { initUx } from './ux.js';
gsap.registerPlugin(ScrollTrigger);
try { initSound(); } catch (e) {}
try { initA11y(); } catch (e) {}
try { initUx(); } catch (e) {}
gsap.ticker.lagSmoothing(0); // במכשיר איטי האנימציה קופצת לזמן הנכון ולא נתקעת

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
window.__updosApp = 1;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || isStill();
const PHONE = '972504228878';

/* ---------- פתיח: סרטון הלוגו ---------- */
const intro = $('#intro');
function closeIntro() {
  if (!intro || intro.classList.contains('gone')) return;
  intro.classList.add('gone'); sessionStorage.setItem('updosIntro', '1');
  document.documentElement.classList.remove('lock');
  if (!location.hash) scrollTo(0, 0);
  setTimeout(() => intro.remove(), 900); heroIn();
}
if (intro && !reduce && !sessionStorage.getItem('updosIntro')) {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) scrollTo(0, 0);
  document.documentElement.classList.add('lock');
  let tl = null, began = false;
  try { tl = playIntro($('.intro-stage', intro), closeIntro, { paused: true }); } catch (e) { closeIntro(); }
  // מסך כניסה: הלחיצה מאפשרת לדפדפן להשמיע קול, ואז הלוגו מתגלגל עם האפקטים
  const go = async withSound => {
    if (began) return; began = true;
    intro.classList.add('go');
    if (withSound) { try { await enable(); introSfx(); startMusicLater(5300); } catch (e) {} } else silence();
    if (tl) tl.play(0); else closeIntro();
    setTimeout(() => closeIntro(), 8000);
  };
  $('#enter-snd').addEventListener('click', () => go(true));
  $('#enter-mute')?.addEventListener('click', () => go(false));
  try { $('#enter-snd').focus({ preventScroll: true }); } catch (e) {}
  $('#skip').addEventListener('click', () => { tl?.kill(); closeIntro(); });
} else { intro?.remove(); heroIn(); }

/* ---------- תלת־ממד: נטען בקובץ נפרד, כדי שהטקסט והכפתורים יופיעו מיד ---------- */
let gl = null;
const canvas = $('#gl');
const labelsBox = $('#labels');
const labelEls = [];
let heroDone = false;
function heroIn() {
  if (heroDone) return; heroDone = true;
  if (gl) gsap.to(gl.state, { enter: 1, duration: reduce ? 0 : 2.2, ease: 'expo.out' });
  document.documentElement.classList.add('go');
}
function startHero3D(createScene) {
  try {
    gl = createScene(canvas, {
      onLabels(list, e) {
        if (!labelsBox) return;
        list.forEach((p, i) => {
          let el = labelEls[i];
          if (!el) { el = document.createElement('div'); el.className = 'tag3d'; el.innerHTML = `<i></i><span>${p.label}</span>`; labelsBox.appendChild(el); labelEls[i] = el; }
          el.style.transform = `translate(${p.x}px, ${p.y}px)`;
          el.style.opacity = Math.max(0, Math.min(1, (e - 0.45) * 3 - i * 0.12));
        });
      }
    });
  } catch (err) { canvas?.remove(); document.documentElement.classList.add('no-gl'); return; }
  if (heroDone) gsap.to(gl.state, { enter: 1, duration: reduce ? 0 : 2.2, ease: 'expo.out' });
  const s = gl.state;
  // יציאה מהפתיחה: הטלפון מסתובב, נפתח קצת כרמז ונעלם בעדינות. בלי לעצור את הגלילה.
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } })
    .to(s, { rotY: -1.0, rotX: 0.2, spin: 0, explode: 0.35, y: gl.mobile ? -0.6 : 0.35, duration: 1, ease: 'power1.inOut' });
  ScrollTrigger.create({
    trigger: '.hero', start: 'center top', end: 'bottom top',
    onUpdate: st => { canvas.style.opacity = 1 - st.progress; gl.setRunning(st.progress < 0.99); },
    onLeaveBack: () => { canvas.style.opacity = 1; gl.setRunning(true); }
  });
}
// הטלפון התלת־ממדי בראש הדף הוסר לבקשת לירן (2026-12-06); במקומו לוח שירותים.

/* ---------- אנימציות כניסה ---------- */
if (!reduce) {
  $$('[data-reveal]').forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
  // כרטיסי השירותים: כל שורה עולה כשהיא נכנסת למסך, ויורדת בחזרה כשגוללים למעלה, כדי שהאפקט יופיע בכל פעם.
  // בזמן התנועה מבטלים את מעבר ה-CSS על transform, אחרת שני המנגנונים מושכים זה נגד זה והתנועה נמרחת.
  const cards = $$('.cards > .card');
  if (cards.length) {
    gsap.set(cards, { y: 70, opacity: 0, scale: .97 });
    ScrollTrigger.batch(cards, {
      start: 'top 92%',
      onEnter: b => { b.forEach(c => c.classList.remove('shown')); gsap.to(b, { y: 0, opacity: 1, scale: 1, duration: .95, stagger: .12, ease: 'power3.out', overwrite: true, clearProps: 'transform,scale,translate', onComplete: () => b.forEach(c => c.classList.add('shown')) }); },
      onLeaveBack: b => { b.forEach(c => { c.classList.remove('shown'); c.style.removeProperty('transform'); }); gsap.to(b, { y: 70, opacity: 0, scale: .97, duration: .45, stagger: .05, ease: 'power2.in', overwrite: true }); },
    });
  }
  $$('[data-stagger]:not(.cards)').forEach(box => gsap.from(box.children, { y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,translate', onStart: () => box.classList.add('st-run'), onComplete: () => { box.classList.remove('st-run'); box.classList.add('st-done'); }, scrollTrigger: { trigger: box, start: 'top 82%' } }));
  gsap.to('.process-line i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.process', start: 'top 70%', end: 'bottom 60%', scrub: true } });
}

/* ---------- מונים ---------- */
$$('[data-count]').forEach(el => {
  const to = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
  ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => {
    const o = { v: 0 }; gsap.to(o, { v: to, duration: reduce ? 0 : 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = o.v.toFixed(dec); } });
  } });
});

/* ---------- כרטיסי שירות: סרטון + הטיה ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  // "עצירת אנימציות" בווידג'ט הנגישות או העדפת תנועה מופחתת: מציגים רק את תמונת הפתיחה, בלי ניגון אוטומטי
  const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (reduce || isStill()) v.pause(); else v.play().catch(() => {}); } else v.pause();
}), { rootMargin: '100px' });
$$('.card video, .why-media video').forEach(v => io.observe(v));
if (matchMedia('(hover:hover)').matches && !reduce) {
  $$('.tilt').forEach(c => {
    c.addEventListener('pointermove', e => { if (!c.classList.contains('shown')) return; const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`; c.style.setProperty('--mx', `${(x + .5) * 100}%`); c.style.setProperty('--my', `${(y + .5) * 100}%`); });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
  // כפתורים מגנטיים
  $$('.magnet').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: .3 }); });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }));
  });
  // הילה שעוקבת אחרי העכבר
  const glow = $('#cursor-glow');
  addEventListener('pointermove', e => gsap.to(glow, { x: e.clientX, y: e.clientY, duration: .6, ease: 'power3.out' }), { passive: true });
}

/* ---------- סרטונים: חלון צפייה ---------- */
const modal = $('#player'), mv = $('#player video'), yf = $('#player iframe'); let pausedBg = [];
function openVideo(src, poster) {
  if (!modal) return;
  // כל שאר הסרטונים והאנימציות בדף נעצרים בזמן הצפייה, כדי שהסרטון ינוגן חלק גם בטלפון
  pausedBg = $$('video').filter(v => v !== mv && !v.paused); pausedBg.forEach(v => v.pause());
  document.documentElement.classList.add('player-open');
  mv.preload = 'auto'; mv.src = src; mv.poster = poster || ''; mv.muted = false; modal.showModal(); mv.play().catch(() => {});
  mv.hidden = false; if (yf) { yf.hidden = true; yf.removeAttribute('src'); }
}
// סרטון מהערוץ ביוטיוב: נטען רק כשלוחצים עליו, כך שהדף נשאר קל
function openYouTube(id) {
  if (!modal || !yf) return;
  pausedBg = $$('video').filter(v => !v.paused); pausedBg.forEach(v => v.pause());
  document.documentElement.classList.add('player-open');
  mv.hidden = true; yf.hidden = false;
  yf.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
  modal.showModal();
}
$$('.reel').forEach(r => r.addEventListener('click', () => r.dataset.yt ? openYouTube(r.dataset.yt) : openVideo(r.dataset.video, r.dataset.poster)));
$$('[data-open-video]').forEach(b => b.addEventListener('click', () => openVideo(b.dataset.openVideo, b.dataset.poster)));

/* ---------- לירן: הסרטון של הדמות הדיגיטלית ---------- */
const lv = $('#liran-vid'), ls = $('#liran-sound');
if (lv) {
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !reduce) lv.play().catch(() => {}); else lv.pause();
  }), { threshold: 0.35 }).observe(lv);
  ls?.addEventListener('click', () => {
    if (lv.muted) { lv.muted = false; lv.currentTime = 0; lv.play().catch(() => {}); ls.innerHTML = '<span aria-hidden="true">🔇</span> השתקה'; }
    else { lv.muted = true; ls.innerHTML = '<span aria-hidden="true">🔊</span> הפעילו קול'; }
  });
}

/* ---------- בועת הברכה של לירן ---------- */
const ab = $('#avatar-bubble');
if (ab) {
  const face = $('#ab-face'), msg = $('#ab-msg');
  const firstVisit = intro && document.documentElement.classList.contains('lock');
  setTimeout(() => {
    ab.classList.add('show');
    if (!sessionStorage.getItem('abClosed')) setTimeout(() => { if (scrollY < 900) { msg.classList.add('show'); setTimeout(() => msg.classList.remove('show'), 7000); } }, 900);
  }, firstVisit ? 9000 : 3500);
  // ההודעה לא נשארת על המסך בזמן הגלילה: נשארת רק התמונה העגולה
  addEventListener('scroll', () => { if (scrollY > 900) msg.classList.remove('show'); }, { passive: true });
  $('#ab-x').addEventListener('click', e => { e.stopPropagation(); msg.classList.remove('show'); sessionStorage.setItem('abClosed', '1'); });
  const go = () => { msg.classList.remove('show'); openVideo('assets/video/reel-4.mp4', 'assets/img/avatar-poster.jpg'); };
  face.addEventListener('click', go); msg.addEventListener('click', go);
  // כשהמקטע של לירן על המסך הבועה נעלמת כדי לא להכפיל
  const hideFor = new Set();
  const io2 = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? hideFor.add(e.target) : hideFor.delete(e.target)); ab.classList.toggle('dim', hideFor.size > 0); }, { threshold: 0 });
  ['#liran', '#lab3d'].forEach(s => $(s) && io2.observe($(s)));
  // בטלפון התמונה לא מסתירה את כפתורי הפתיחה: מופיעה רק אחרי שגוללים מהם
  if (matchMedia('(max-width:820px)').matches) ['.hero .cta', '#services', '#process', '#reviews', '#faq', '#areas', '#contact', 'footer'].forEach(q => $(q) && io2.observe($(q)));
}
modal?.addEventListener('close', () => { if (yf) { yf.removeAttribute('src'); yf.hidden = true; } mv.hidden = false; mv.pause(); mv.removeAttribute('src'); mv.load(); document.documentElement.classList.remove('player-open'); pausedBg.forEach(v => v.play().catch(() => {})); pausedBg = []; });
modal?.addEventListener('click', e => { if (e.target === modal) modal.close(); });
$('#player .x')?.addEventListener('click', () => modal.close());
// גלילת קרוסלה בחיצים
$$('[data-scroll]').forEach(b => b.addEventListener('click', () => { const t = $(b.dataset.target); t.scrollBy({ left: (b.dataset.scroll === 'next' ? -1 : 1) * t.clientWidth * 0.8, behavior: 'smooth' }); }));
// במחשב: מזיזים את העכבר מעל הסרטונים והם זזים איתו, בלי ללחוץ (בטלפון ההחלקה באצבע נשארת)
if (matchMedia('(hover:hover) and (pointer:fine)').matches) $$('.reel-track').forEach(t => {
  let goal = 0, raf = 0;
  const tick = () => {
    const d = goal - t.scrollLeft;
    if (Math.abs(d) < 0.5) { t.scrollLeft = goal; raf = 0; return; }
    t.scrollLeft += d * 0.12; raf = requestAnimationFrame(tick);
  };
  t.addEventListener('mousemove', e => {
    const max = t.scrollWidth - t.clientWidth; if (max <= 0) return;
    const r = t.getBoundingClientRect(), pad = r.width * 0.12;
    const f = Math.min(1, Math.max(0, (r.right - pad - e.clientX) / (r.width - pad * 2)));
    const rtl = getComputedStyle(t).direction === 'rtl';
    t.classList.add('hovering');
    goal = rtl ? -f * max : (1 - f) * max;
    if (!raf) raf = requestAnimationFrame(tick);
  });
  t.addEventListener('mouseleave', () => t.classList.remove('hovering'));
});
// החיצים מוצגים רק כשיש באמת מה לגלול
const arrowsFit = () => $$('[data-scroll]').forEach(b => { const t = $(b.dataset.target); if (t) b.hidden = t.scrollWidth <= t.clientWidth + 4; });
arrowsFit(); addEventListener('resize', arrowsFit); addEventListener('load', arrowsFit);
// בפתיחת הדף במחשב, כפתור הוואטסאפ הצף לא מסתיר את הכפתורים הראשיים
{ const hero = $('.hero'); if (hero) new IntersectionObserver(es => document.body.classList.toggle('in-hero', es[0].intersectionRatio > 0.55), { threshold: [0, 0.55, 1] }).observe(hero); }

/* ---------- פתוח עכשיו? ---------- */
function openStatus() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jerusalem', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const m = +p.hour * 60 + +p.minute;
  const hours = { Sun: [480, 1140], Mon: [480, 1140], Tue: [480, 1140], Wed: [480, 1140], Thu: [480, 1140], Fri: [540, 840] };
  const h = hours[p.weekday]; const open = h && m >= h[0] && m < h[1];
  $$('.open-now').forEach(el => {
    el.classList.toggle('is-open', !!open);
    el.querySelector('b').textContent = open ? `פתוח עכשיו · עד ${p.weekday === 'Fri' ? '14:00' : '19:00'}` : 'סגור כרגע · כתבו לנו בוואטסאפ';
  });
  const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  $$('.hours li').forEach((li, i) => li.classList.toggle('today', i === map[p.weekday]));
}
openStatus(); setInterval(openStatus, 60000);

/* ---------- טופס שנפתח בוואטסאפ ---------- */
$('#wa-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `היי אפדוס 👋\nשם: ${f.get('name') || ''}\nמכשיר: ${f.get('device')}\nמה קרה: ${f.get('issue') || ''}`;
  const a = document.createElement('a'); a.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); window.countClick?.('whatsapp');
});

/* ---------- ניווט ---------- */
const nav = $('.nav');
ScrollTrigger.create({ start: 80, onUpdate: st => nav.classList.toggle('solid', st.scroll() > 80) });
const menuBtn = $('#menu-btn');
const setMenu = open => {
  document.body.classList.toggle('menu-open', open);
  if (menuBtn) { menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'סגירת תפריט' : 'פתיחת תפריט'); }
};
menuBtn?.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
// קישורי עוגן: קודם סוגרים את התפריט ואז גוללים בעדינות לקטע
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  const t = document.querySelector(id);
  if (!t) return;
  e.preventDefault();
  setMenu(false);
  requestAnimationFrame(() => {
    scrollTo({ top: t.getBoundingClientRect().top + scrollY - 70, behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', id);
  });
}));
$$('.nav-links a:not([href^="#"])').forEach(a => a.addEventListener('click', () => setMenu(false)));
$('#year').textContent = new Date().getFullYear();

/* ---------- מעבדה בתלת־ממד ---------- */
const labRoot = $('#lab3d .lab-box');
// כפתור הבית של האייפד: מחזיר את המעבדה לתצוגה הראשית
document.querySelector('.ipad-home')?.addEventListener('click', () => { document.querySelector('#lab3d [data-act=reset]')?.click(); });
if (labRoot) {
  // המעבדה נטענת רק כשמתקרבים אליה
  const labIo = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting)) return;
    labIo.disconnect();
    import('./lab3d.js').then(m => m.createLab(labRoot)).then(() => { if (labRoot.querySelector('[data-act=reset]')) document.querySelector('.ipad-home')?.removeAttribute('hidden'); }).catch(err => {
      // לא מוחקים את הבמה: מציגים הודעה עם כפתור טעינה מחדש (קורה כשהדפדפן שמר גרסה ישנה של האתר)
      console.warn('lab3d', err);
      const st = labRoot.querySelector('.lab-stage');
      if (st) st.insertAdjacentHTML('beforeend', '<div class="lab-fail"><p>ההדמיה לא נטענה בדפדפן הזה.</p><button type="button" class="btn sm">לטעון מחדש</button></div>');
      st?.querySelector('.lab-fail button')?.addEventListener('click', () => location.reload());
    });
  }, { rootMargin: '800px 0px' });
  labIo.observe(labRoot);
}

/* ---------- בחירת מספר לחיוג: סגירה בלחיצה מחוץ לתפריט או ב-Esc ---------- */
$$('.call-pick, .mb-call').forEach(d => {
  document.addEventListener('click', e => { if (d.open && !d.contains(e.target)) d.open = false; });
  d.addEventListener('keydown', e => { if (e.key === 'Escape' && d.open) { d.open = false; d.querySelector('summary').focus(); } });
});

/* ---------- בתוך המכשיר: ארבעה נושאים שמתחלפים לבד ---------- */
{
  const sec = $('#inside');
  if (sec) {
    const tabs = $$('.in-tab', sec), vids = $$('.in-vid', sec), label = $('#in-label');
    const DUR = 6000; let cur = 0, timer = null, t0 = 0, visible = false;
    const load = v => { if (!v.src && v.dataset.src) v.src = v.dataset.src; };
    const show = i => {
      cur = i;
      tabs.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); b.style.setProperty('--p', 0); });
      vids.forEach((v, k) => { v.classList.toggle('on', k === i); if (k === i) { load(v); if (!reduce && visible) v.play().catch(() => {}); } else v.pause(); });
      if (label) label.textContent = tabs[i].querySelector('.in-num').textContent + ' · ' + tabs[i].querySelector('b').textContent;
      const cap = $('#in-cap'); if (cap) cap.textContent = tabs[i].querySelector('.in-txt span').textContent;
      t0 = performance.now();
    };
    const tick = () => {
      if (!visible || reduce) return;
      const p = Math.min(1, (performance.now() - t0) / DUR);
      tabs[cur].style.setProperty('--p', p);
      if (p >= 1) show((cur + 1) % tabs.length);
      timer = requestAnimationFrame(tick);
    };
    tabs.forEach((b, i) => b.addEventListener('click', () => show(i)));
    new IntersectionObserver(es => es.forEach(e => {
      visible = e.isIntersecting;
      if (visible) { show(cur); cancelAnimationFrame(timer); timer = requestAnimationFrame(tick); }
      else { cancelAnimationFrame(timer); vids.forEach(v => v.pause()); }
    }), { threshold: 0.35 }).observe(sec);
  }
}

import { initBgFx } from './bgfx.js';
// רקע חי: נטען אחרי שהדף מוכן, כדי לא לעכב את הטעינה
(window.requestIdleCallback || (f => setTimeout(f, 300)))(() => { try { initBgFx(); } catch (e) {} });
