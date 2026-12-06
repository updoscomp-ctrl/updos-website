import gsap from 'gsap';
import logoSvg from '../assets/img/logo.svg';

/* פתיח הלוגו: אותיות מתגלגלות כמו מכונת מזל, נעצרות על UPDOS,
   כפתור ההפעלה נדלק, מתאר הטלפון מצטייר, הכיתוב נחשף ואור עובר על הלוגו.
   הכול וקטורי, ולכן חד בכל גודל מסך. */

const NS = 'http://www.w3.org/2000/svg';
const GLYPHS = '0123456789ABCDEF<>/#$%&{}[]=+*';
const ROW = 175;           // גובה תא בגליל
const BAND = [248, 424];   // רצועת האותיות בקואורדינטות הלוגו

export function buildIntro(stage) {
  stage.innerHTML = `
    <div class="ix-grid"></div>
    <div class="ix-glow"></div>
    <div class="ix-corners"><i></i><i></i><i></i><i></i></div>
    <div class="ix-hud"><span class="ix-code">SYS.BOOT</span><b class="ix-pct">000</b></div>
    <div class="ix-logo">${logoSvg}<div class="ix-flare"></div></div>
    <div class="ix-line"></div>`;
  const svg = stage.querySelector('svg');
  svg.removeAttribute('class');
  svg.setAttribute('class', 'ix-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = `
    <clipPath id="ix-band"><rect x="0" y="${BAND[0]}" width="808" height="${BAND[1] - BAND[0]}"/></clipPath>
    <filter id="ix-blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur id="ix-blur-d" stdDeviation="0 0"/></filter>
    <filter id="ix-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="ix-sheen" gradientUnits="userSpaceOnUse" x1="-400" y1="0" x2="-100" y2="120">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe9b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>`;
  svg.prepend(defs);

  // גלילים לכל אות: עמודת תווים מעל האות האמיתית, בתוך חלון הרצועה
  const letters = ['.lg-U', '.lg-P', '.lg-D', '.lg-power', '.lg-S'];
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const reels = letters.map((k, i) => {
    const g = svg.querySelector(k);
    const box = g.getBBox();
    const win = document.createElementNS(NS, 'g');
    win.setAttribute('clip-path', 'url(#ix-band)');
    const reel = document.createElementNS(NS, 'g');
    reel.setAttribute('filter', 'url(#ix-blur)');
    const n = 7 + i * 2;
    for (let j = 1; j <= n; j++) {
      const t = document.createElementNS(NS, 'text');
      t.textContent = GLYPHS[(rnd() * GLYPHS.length) | 0];
      t.setAttribute('x', box.x + box.width / 2);
      t.setAttribute('y', box.y + box.height / 2 - 14 + j * ROW);
      t.setAttribute('class', 'ix-glyph' + (j % 5 === 2 ? ' red' : ''));
      reel.appendChild(t);
    }
    g.parentNode.insertBefore(win, g);
    reel.appendChild(g);
    win.appendChild(reel);
    return { reel, n };
  });
  return { svg, reels };
}

export function playIntro(stage, done, opts = {}) {
  const { svg, reels } = buildIntro(stage);
  const $ = s => stage.querySelector(s);
  const phone = [...svg.querySelectorAll('.lg-phone-top path, .lg-phone-bot path')];
  const tag = svg.querySelector('.lg-tag');
  const power = svg.querySelector('.lg-power');
  const blur = svg.querySelector('#ix-blur-d');
  const sheen = svg.querySelector('#ix-sheen');

  // שכבת ברק: עותק של כל החלקים בצבע מעבר הדרגתי
  const shine = document.createElementNS(NS, 'g');
  shine.setAttribute('fill', 'url(#ix-sheen)');
  shine.setAttribute('style', 'mix-blend-mode:screen');
  svg.querySelectorAll('.lg path').forEach(p => shine.appendChild(p.cloneNode()));
  svg.appendChild(shine);

  // מתאר הטלפון: קו שמצטייר ואז מתמלא
  phone.forEach(p => {
    p.setAttribute('pathLength', '1');
    p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1';
  });
  gsap.set(svg.querySelectorAll('.lg-phone-top, .lg-phone-bot'), { attr: { stroke: '#fff', 'stroke-width': 2.2 }, fillOpacity: 0 });
  gsap.set(tag, { clipPath: 'inset(0 0 0 100%)', filter: 'blur(6px)', opacity: 0 });
  reels.forEach(r => gsap.set(r.reel, { y: -r.n * ROW }));

  const pct = { v: 0 };
  const tl = gsap.timeline({ onComplete: done, paused: !!opts.paused });
  tl.addLabel('start')
    .fromTo($('.ix-grid'), { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
    .fromTo($('.ix-glow'), { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'sine.out' }, 0.2)
    .fromTo($('.ix-line'), { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.9, ease: 'expo.inOut' }, 0.05)
    .to($('.ix-line'), { opacity: 0, duration: 0.6 }, 1.0)
    .fromTo($$(stage, '.ix-corners i'), { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0.15)
    .fromTo($('.ix-hud'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.3)
    .to(pct, { v: 100, duration: 3.6, ease: 'power1.inOut', onUpdate: () => { $('.ix-pct').textContent = String(Math.round(pct.v)).padStart(3, '0'); } }, 0.3);

  // הגלילים: נעצרים אחד אחרי השני, האטה חלקה בלי קפיצה
  reels.forEach((r, i) => tl.to(r.reel, { y: 0, duration: 1.7 + i * 0.14, ease: 'power3.out' }, 0.3 + i * 0.08));
  tl.fromTo(blur, { attr: { stdDeviation: '0 9' } }, { attr: { stdDeviation: '0 0' }, duration: 2.0, ease: 'power3.out' }, 0.3);

  // כפתור ההפעלה נדלק
  tl.to(power, { attr: { filter: 'url(#ix-glow)' }, duration: 0.01 }, 2.2)
    .fromTo(power, { opacity: 0.55 }, { opacity: 1, duration: 0.25, ease: 'power2.out' }, 2.2)
    .fromTo($('.ix-glow'), { '--ig': 0.35 }, { '--ig': 1, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 2.2);

  // מתאר הטלפון
  tl.to(phone, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, 2.15)
    .to(svg.querySelectorAll('.lg-phone-top, .lg-phone-bot'), { fillOpacity: 1, duration: 0.6, ease: 'power1.out' }, 3.05)
    .to(svg.querySelectorAll('.lg-phone-top, .lg-phone-bot'), { attr: { 'stroke-width': 0 }, duration: 0.4 }, 3.25);

  // הכיתוב בעברית נחשף מימין לשמאל
  tl.to(tag, { opacity: 1, duration: 0.2 }, 2.9)
    .to(tag, { clipPath: 'inset(0 0 0 0%)', filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' }, 2.9);

  // ברק אור וקרן אופקית
  tl.to(sheen, { attr: { x1: 900, x2: 1200 }, duration: 1.1, ease: 'power2.inOut' }, 3.5)
    .fromTo($('.ix-flare'), { xPercent: -60, opacity: 0 }, { xPercent: 60, opacity: 1, duration: 1.1, ease: 'power2.inOut' }, 3.5)
    .to($('.ix-flare'), { opacity: 0, duration: 0.3 }, 4.35)
    .to($('.ix-hud'), { opacity: 0, duration: 0.4 }, 4.3)
    .to(power, { attr: { filter: '' }, duration: 0.01 }, 4.5);

  // יציאה (בגרסת הווידאו הלוגו נשאר על המסך)
  if (opts.hold) tl.to({}, { duration: opts.hold }, 4.6);
  else tl.to($('.ix-logo'), { scale: 0.94, duration: 1.0, ease: 'power2.in' }, 4.6)
    .to(stage, { opacity: 0, duration: 0.7, ease: 'power2.in' }, 4.95);
  return tl;
}

function $$(root, s) { return [...root.querySelectorAll(s)]; }
