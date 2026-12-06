// מנוע סאונד לאתר: אפקטים קצרים ומוזיקת רקע טכנולוגית, הכול מסונתז בדפדפן (בלי קבצי אודיו).
// הדפדפן לא מאפשר להשמיע קול לפני מגע של המשתמש, ולכן הסאונד נדלק בלחיצה הראשונה, בעוצמה נמוכה,
// ונשאר כבוי אם המבקר כיבה אותו (נשמר בדפדפן).
const KEY = 'updos-sound';
let ctx, master, sfxBus, musicBus, musicOn = false, started = false, duck = 1;
let pref = localStorage.getItem(KEY); // 'on' | 'off' | null (ברירת מחדל: דולק אחרי מגע ראשון)
const MUSIC_VOL = 0.16, SFX_VOL = 0.5;

function init() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 1;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
  master.connect(comp).connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.gain.value = SFX_VOL; sfxBus.connect(master);
  musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
  // הד עדין משותף
  const dl = ctx.createDelay(1); dl.delayTime.value = 0.28;
  const fb = ctx.createGain(); fb.gain.value = 0.32;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
  dl.connect(lp).connect(fb).connect(dl); lp.connect(master);
  ctx.echo = ctx.createGain(); ctx.echo.gain.value = 0.35; ctx.echo.connect(dl);
  return ctx;
}

const on = () => pref !== 'off' && ctx && ctx.state === 'running';

// ---------- אבני בניין ----------
function tone({ f = 880, f2, type = 'sine', t = 0.12, v = 0.3, a = 0.004, echo = 0, q, bp, when = 0 }) {
  if (!on()) return;
  const n = ctx.currentTime + when;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, n);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + t);
  const g = ctx.createGain(); g.gain.setValueAtTime(0, n);
  g.gain.linearRampToValueAtTime(v, n + a); g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  let node = o;
  if (bp) { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = bp; b.Q.value = q || 4; node.connect(b); node = b; }
  node.connect(g).connect(sfxBus);
  if (echo) { const e = ctx.createGain(); e.gain.value = echo; g.connect(e).connect(ctx.echo); }
  o.start(n); o.stop(n + t + 0.05);
}
let noiseBuf;
function noise({ t = 0.3, v = 0.2, f = 1200, f2 = 6000, type = 'bandpass', q = 1.2, when = 0 }) {
  if (!on()) return;
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const n = ctx.currentTime + when;
  const s = ctx.createBufferSource(); s.buffer = noiseBuf;
  const b = ctx.createBiquadFilter(); b.type = type; b.Q.value = q;
  b.frequency.setValueAtTime(f, n); b.frequency.exponentialRampToValueAtTime(f2, n + t);
  const g = ctx.createGain(); g.gain.setValueAtTime(0, n);
  g.gain.linearRampToValueAtTime(v, n + t * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  s.connect(b).connect(g).connect(sfxBus); s.start(n); s.stop(n + t + 0.05);
}

// ---------- ספריית האפקטים ----------
export const sfx = {
  hover: () => tone({ f: 2400, f2: 2900, type: 'sine', t: 0.05, v: 0.05 }),
  click: () => { tone({ f: 1250, f2: 620, type: 'triangle', t: 0.09, v: 0.22 }); tone({ f: 3800, type: 'sine', t: 0.03, v: 0.06 }); },
  menuOpen: () => { noise({ t: 0.35, v: 0.16, f: 500, f2: 5000 }); [523, 784, 1047].forEach((f, i) => tone({ f, type: 'sine', t: 0.22, v: 0.09, when: i * 0.05, echo: 0.5 })); },
  menuClose: () => { noise({ t: 0.28, v: 0.12, f: 4500, f2: 500 }); tone({ f: 784, f2: 392, type: 'sine', t: 0.2, v: 0.08 }); },
  tab: () => { tone({ f: 660, type: 'square', t: 0.05, v: 0.05, bp: 1800 }); tone({ f: 990, type: 'square', t: 0.06, v: 0.05, bp: 2400, when: 0.05 }); },
  select: () => [880, 1320, 1760].forEach((f, i) => tone({ f, type: 'sine', t: 0.3, v: 0.1, when: i * 0.06, echo: 0.6 })),
  open: () => tone({ f: 520, f2: 880, type: 'sine', t: 0.14, v: 0.12, echo: 0.3 }),
  close: () => tone({ f: 700, f2: 420, type: 'sine', t: 0.12, v: 0.1 }),
  success: () => [659, 988, 1319, 1976].forEach((f, i) => tone({ f, type: 'triangle', t: 0.35, v: 0.1, when: i * 0.07, echo: 0.6 })),
  card: () => { noise({ t: 0.22, v: 0.05, f: 3000, f2: 9000, q: 3 }); tone({ f: 1568, type: 'sine', t: 0.18, v: 0.04, echo: 0.6 }); },
  whoosh: () => noise({ t: 0.45, v: 0.14, f: 300, f2: 4000 }),
};
let lastSlide = 0;
export function slide(v) { // מקרב/מרחיק את החלקים במעבדה: צליל שעולה עם הערך
  const n = performance.now(); if (n - lastSlide < 45) return; lastSlide = n;
  tone({ f: 300 + v * 900, type: 'sawtooth', t: 0.06, v: 0.035, bp: 600 + v * 2400, q: 6 });
}

// ---------- מוזיקת רקע: פד אווירה, באס עמוק ופולסים דיגיטליים ----------
let musicTimer, step = 0;
const ROOT = 55; // A1
const CHORDS = [[0, 7, 12, 15, 19], [-4, 3, 8, 12, 15], [-7, 0, 5, 9, 12], [-2, 5, 10, 14, 17]]; // Am, F, D-ish, G
const ARP = [0, 12, 7, 15, 19, 15, 7, 12];
const hz = s => ROOT * Math.pow(2, s / 12);
let pad = [];
function padChord(ci) {
  const n = ctx.currentTime;
  pad.forEach(p => { p.g.gain.cancelScheduledValues(n); p.g.gain.setTargetAtTime(0, n, 1.2); p.o.forEach(o => o.stop(n + 6)); });
  pad = CHORDS[ci].map(s => {
    const g = ctx.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(0.045, n, 1.5);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 2;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07 + Math.random() * 0.05;
    const lg = ctx.createGain(); lg.gain.value = 500; lfo.connect(lg).connect(lp.frequency); lfo.start();
    const o = [-6, 6].map(d => { const x = ctx.createOscillator(); x.type = 'sawtooth'; x.frequency.value = hz(s + 12); x.detune.value = d; x.connect(lp); x.start(); return x; });
    o.push(lfo); lp.connect(g).connect(musicBus);
    return { g, o };
  });
}
function pulse(f, t, v, when, bp) {
  const n = ctx.currentTime + when;
  const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = f;
  const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = bp; b.Q.value = 5;
  const g = ctx.createGain(); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  o.connect(b).connect(g).connect(musicBus);
  const e = ctx.createGain(); e.gain.value = 0.5; g.connect(e).connect(ctx.echo);
  o.start(n); o.stop(n + t + 0.05);
}
function bass(f, when) {
  const n = ctx.currentTime + when;
  const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
  const g = ctx.createGain(); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(0.22, n + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, n + 0.9);
  o.connect(g).connect(musicBus); o.start(n); o.stop(n + 1);
}
function tick() { // 16 צעדים לתיבה, 92 BPM
  const ci = Math.floor(step / 32) % CHORDS.length, s = step % 32;
  if (s === 0) padChord(ci);
  if (s % 8 === 0) bass(hz(CHORDS[ci][0]), 0);
  if (s % 2 === 0 && Math.random() < 0.72) {
    const a = ARP[(step / 2) % ARP.length];
    pulse(hz(CHORDS[ci][0] + 24 + a), 0.16, 0.028, 0, 1400 + Math.sin(step / 20) * 700);
  }
  if (s % 4 === 2 && Math.random() < 0.35) noise.call(null, { t: 0.05, v: 0.02, f: 7000, f2: 9000, q: 8 }); // צליל "דאטה" דק
  step++;
}
function startMusic() {
  if (musicOn || !ctx) return;
  musicOn = true; step = 0;
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setTargetAtTime(MUSIC_VOL * duck, ctx.currentTime, 1.6);
  const dt = 60 / 92 / 4 * 1000;
  tick(); musicTimer = setInterval(() => { if (document.hidden) return; tick(); }, dt);
}
function stopMusic() {
  if (!musicOn) return; musicOn = false; clearInterval(musicTimer);
  musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
  setTimeout(() => { if (!musicOn) { pad.forEach(p => p.o.forEach(o => { try { o.stop(); } catch (e) {} })); pad = []; } }, 2500);
}
export function setDuck(d) { // מנמיך את המוזיקה כשמתנגן סרטון עם קול
  duck = d; if (ctx && musicOn) musicBus.gain.setTargetAtTime(MUSIC_VOL * duck, ctx.currentTime, 0.4);
}

// ---------- כפתור הפעלה ----------
let btn;
function render() {
  if (!btn) return;
  const live = pref !== 'off' && started;
  btn.classList.toggle('on', live);
  btn.setAttribute('aria-pressed', String(live));
  btn.setAttribute('aria-label', live ? 'כיבוי סאונד ומוזיקה' : 'הפעלת סאונד ומוזיקה');
  btn.querySelector('.snd-label').textContent = live ? 'סאונד פועל' : 'הפעלת סאונד';
}
async function unlock() {
  if (!init()) return;
  if (ctx.state !== 'running') { try { await ctx.resume(); } catch (e) { return; } }
  started = true;
  if (pref !== 'off') { startMusic(); }
  render();
}
export function toggle() {
  if (pref === 'off' || !started) {
    pref = 'on'; localStorage.setItem(KEY, 'on');
    unlock().then(() => sfx.success());
  } else {
    sfx.close(); pref = 'off'; localStorage.setItem(KEY, 'off'); stopMusic();
  }
  render();
}

export function initSound() {
  btn = document.getElementById('snd');
  if (btn) btn.addEventListener('click', e => { e.stopPropagation(); toggle(); });
  render();
  // מגע ראשון בדף מדליק את הסאונד (אם המבקר לא כיבה אותו בעבר)
  const first = e => {
    if (btn && btn.contains(e.target)) return;
    if (pref !== 'off') unlock();
    ['pointerdown', 'keydown', 'touchend'].forEach(t => removeEventListener(t, first, true));
  };
  ['pointerdown', 'keydown', 'touchend'].forEach(t => addEventListener(t, first, true));

  // אפקטים על כל רכיבי הממשק
  const HOVER = 'a, button, summary, .card, .soc, .lab-parts li, input[type=range]';
  let lastEl = null, lastT = 0;
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest(HOVER); if (!el || el === lastEl) return;
    lastEl = el; const n = performance.now(); if (n - lastT < 60) return; lastT = n;
    if (el.matches('.card, .soc')) sfx.card(); else sfx.hover();
  });
  document.addEventListener('pointerout', e => { if (lastEl && !lastEl.contains(e.relatedTarget)) lastEl = null; });
  document.addEventListener('click', e => {
    const el = e.target.closest('a, button, summary, .lab-parts li'); if (!el || el.id === 'snd' || el.id === 'menu-btn') return;
    if (el.matches('.lab-tabs button, [data-device]')) sfx.tab();
    else if (el.matches('summary')) (el.parentElement.open ? sfx.close : sfx.open)();
    else sfx.click();
  }, true);
  document.addEventListener('input', e => { if (e.target.matches('.lab-explode')) slide(+e.target.value / (+e.target.max || 1)); });
  document.addEventListener('submit', () => sfx.success(), true);
  document.addEventListener('lab:select', () => sfx.select());
  // תפריט נייד
  new MutationObserver(() => {
    const open = document.body.classList.contains('menu-open');
    if (open !== document.body._menuWas) { document.body._menuWas = open; (open ? sfx.menuOpen : sfx.menuClose)(); }
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  // סרטונים עם קול מנמיכים את המוזיקה
  const vids = () => [...document.querySelectorAll('video')].some(v => !v.paused && !v.muted);
  ['play', 'pause', 'ended', 'volumechange'].forEach(t => document.addEventListener(t, () => setDuck(vids() ? 0.12 : 1), true));
  document.addEventListener('visibilitychange', () => { if (!ctx || !musicOn) return; musicBus.gain.setTargetAtTime(document.hidden ? 0 : MUSIC_VOL * duck, ctx.currentTime, 0.3); });
}
