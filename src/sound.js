// מנוע סאונד לאתר: אפקטים ומוזיקת רקע של סינתים, הכול מסונתז בדפדפן (בלי קבצי אודיו).
// הדפדפן לא מאפשר להשמיע קול לפני מגע של המשתמש, ולכן הסאונד נדלק רק אחרי לחיצה,
// ונשאר כבוי אם המבקר כיבה אותו (נשמר בדפדפן).
// כל הצלילים מכוונים לאותו סולם (לה מינור / דו מז'ור פנטטוני), כדי שהאפקטים ישתלבו במוזיקה.
const KEY = 'updos-sound';
let ctx, master, sfxBus, musicBus, padBus, musicOn = false, started = false, duck = 1;
let pref = localStorage.getItem(KEY); // 'on' | 'off' | null
const MUSIC_VOL = 0.32, SFX_VOL = 0.42;
// עוצמה כללית שהמבקר בוחר (0 עד 100, נשמרת בדפדפן). 70 = העוצמה הרגילה
const VKEY = 'updos-vol';
let vol = Math.min(100, Math.max(0, +(localStorage.getItem(VKEY) ?? 70) || 0));
const volGain = () => vol <= 0 ? 0 : 0.9 * Math.pow(vol / 70, 1.6);

function init() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = volGain();
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.2;
  const dc = ctx.createBiquadFilter(); dc.type = 'highpass'; dc.frequency.value = 22; // חוסם היסט DC ורעשי סאב שלא נשמעים
  master.connect(dc).connect(comp).connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.gain.value = SFX_VOL; sfxBus.connect(master);
  musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
  padBus = ctx.createGain(); padBus.gain.value = 1; padBus.connect(musicBus);
  // דיליי פינג-פונג: ההד קופץ בין שמאל לימין
  const L = ctx.createDelay(1), R = ctx.createDelay(1);
  L.delayTime.value = 0.3; R.delayTime.value = 0.45;
  const fbL = ctx.createGain(), fbR = ctx.createGain(); fbL.gain.value = fbR.gain.value = 0.34;
  const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 3200;
  const pL = ctx.createStereoPanner(), pR = ctx.createStereoPanner(); pL.pan.value = -0.8; pR.pan.value = 0.8;
  ctx.echo = ctx.createGain(); ctx.echo.gain.value = 0.4;
  ctx.echo.connect(tone).connect(L);
  L.connect(fbL).connect(R); R.connect(fbR).connect(L);
  L.connect(pL).connect(master); R.connect(pR).connect(master);
  // חלל רחב ועדין (ריוורב קצר מרעש דועך)
  const len = ctx.sampleRate * 2.4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
  const verb = ctx.createConvolver(); verb.buffer = ir;
  ctx.verb = ctx.createGain(); ctx.verb.gain.value = 0.5;
  ctx.verb.connect(verb).connect(master);
  return ctx;
}

const on = () => pref !== 'off' && ctx && ctx.state === 'running';
const SCALE = [0, 3, 5, 7, 10]; // פנטטוני מינורי
const A4 = 440, hzA = s => A4 * Math.pow(2, s / 12);
const penta = i => { const o = Math.floor(i / 5), k = ((i % 5) + 5) % 5; return SCALE[k] + 12 * o; };

// ---------- אבני בניין ----------
function out(node, { pan = 0, echo = 0, verb = 0, bus } = {}) {
  let last = node;
  if (pan) { const p = ctx.createStereoPanner(); p.pan.value = pan; node.connect(p); last = p; }
  last.connect(bus || sfxBus);
  if (echo) { const e = ctx.createGain(); e.gain.value = echo; last.connect(e).connect(ctx.echo); }
  if (verb) { const v = ctx.createGain(); v.gain.value = verb; last.connect(v).connect(ctx.verb); }
}
function tone({ f = 880, f2, type = 'sine', t = 0.12, v = 0.3, a = 0.004, echo = 0, verb = 0, q, bp, lp, pan = 0, when = 0, bus, at }) {
  if (!on()) return;
  const n = at ?? ctx.currentTime + when;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, n);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + t);
  const g = ctx.createGain(); g.gain.setValueAtTime(0, n);
  g.gain.linearRampToValueAtTime(v, n + a); g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  let node = o;
  if (bp) { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = bp; b.Q.value = q || 4; node.connect(b); node = b; }
  if (lp) { const b = ctx.createBiquadFilter(); b.type = 'lowpass'; b.frequency.setValueAtTime(lp, n); b.frequency.exponentialRampToValueAtTime(Math.max(200, lp * 0.25), n + t); b.Q.value = q || 3; node.connect(b); node = b; }
  node.connect(g); out(g, { pan, echo, verb, bus });
  o.start(n); o.stop(n + t + 0.05);
}
// פעמון FM: צליל זכוכית מתכתי ונקי
function bell({ f = 1320, t = 1.2, v = 0.12, ratio = 3.5, idx = 4, pan = 0, echo = 0.4, verb = 0.3, when = 0, bus, at }) {
  if (!on()) return;
  const n = at ?? ctx.currentTime + when;
  const c = ctx.createOscillator(); c.frequency.value = f;
  const m = ctx.createOscillator(); m.frequency.value = f * ratio;
  const mg = ctx.createGain(); mg.gain.setValueAtTime(f * idx, n); mg.gain.exponentialRampToValueAtTime(f * 0.05, n + t * 0.6);
  m.connect(mg).connect(c.frequency);
  const g = ctx.createGain(); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  c.connect(g); out(g, { pan, echo, verb, bus });
  c.start(n); m.start(n); c.stop(n + t + 0.05); m.stop(n + t + 0.05);
}
// פלאק של סינת: גל מסור דרך פילטר שנסגר מהר
function pluck({ f = 440, t = 0.35, v = 0.12, cut = 4000, pan = 0, echo = 0.3, verb = 0.15, when = 0, bus, at }) {
  if (!on()) return;
  const n = at ?? ctx.currentTime + when;
  const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.Q.value = 6;
  lpf.frequency.setValueAtTime(cut, n); lpf.frequency.exponentialRampToValueAtTime(Math.max(180, f * 1.2), n + t * 0.8);
  const g = ctx.createGain(); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  [-7, 7].forEach(d => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d; o.connect(lpf); o.start(n); o.stop(n + t + 0.05); });
  lpf.connect(g); out(g, { pan, echo, verb, bus });
}
let noiseBuf;
function noise({ t = 0.3, v = 0.2, f = 1200, f2 = 6000, type = 'bandpass', q = 1.2, when = 0, pan = 0, verb = 0, peak = 0.35, bus, at }) {
  if (!on()) return;
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const n = at ?? ctx.currentTime + when;
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const b = ctx.createBiquadFilter(); b.type = type; b.Q.value = q;
  b.frequency.setValueAtTime(f, n); b.frequency.exponentialRampToValueAtTime(f2, n + t);
  const g = ctx.createGain(); g.gain.setValueAtTime(0, n);
  g.gain.linearRampToValueAtTime(v, n + t * peak); g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  s.connect(b).connect(g); out(g, { pan, verb, bus }); s.start(n); s.stop(n + t + 0.05);
}
function sub(when, v = 0.5, f = 55, t = 1.1, at) {
  if (!on()) return;
  const n = at ?? ctx.currentTime + when;
  const o = ctx.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(f * 2.4, n); o.frequency.exponentialRampToValueAtTime(f, n + 0.12);
  const g = ctx.createGain(); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  o.connect(g).connect(sfxBus); o.start(n); o.stop(n + t + 0.05);
}

// ---------- ספריית האפקטים ----------
let hov = 0;
export const sfx = {
  // ריחוף: נקישת זכוכית זעירה, כל פעם תו אחר מהסולם
  hover: () => { hov = (hov + 1 + Math.floor(Math.random() * 2)) % 7; bell({ f: hzA(penta(10 + hov)), t: 0.22, v: 0.028, idx: 1.2, ratio: 2, echo: 0.15, verb: 0.1, pan: (Math.random() - 0.5) * 0.6 }); },
  // לחיצה: פלאק קצר ונעים עם "טיק" דיגיטלי
  click: () => { pluck({ f: hzA(3), t: 0.22, v: 0.1, cut: 5200, echo: 0.25 }); tone({ f: 5200, type: 'sine', t: 0.025, v: 0.05 }); },
  menuOpen: () => { noise({ t: 0.45, v: 0.08, f: 400, f2: 6000, q: 1.5, verb: 0.3 }); [0, 2, 4, 5, 7].forEach((k, i) => pluck({ f: hzA(penta(k)), t: 0.4, v: 0.07, cut: 3000 + i * 600, when: i * 0.045, pan: -0.5 + i * 0.25, echo: 0.35 })); },
  menuClose: () => { noise({ t: 0.35, v: 0.06, f: 6000, f2: 400, q: 1.5 }); [7, 5, 3, 1].forEach((k, i) => pluck({ f: hzA(penta(k)), t: 0.3, v: 0.06, cut: 3000, when: i * 0.04, pan: 0.5 - i * 0.3 })); },
  tab: () => { tone({ f: hzA(7), f2: hzA(12), type: 'triangle', t: 0.12, v: 0.08 }); bell({ f: hzA(19), t: 0.35, v: 0.04, idx: 2, when: 0.05, echo: 0.3 }); },
  select: () => [0, 4, 7, 9].forEach((k, i) => bell({ f: hzA(penta(5 + k)), t: 0.9, v: 0.06, idx: 3, when: i * 0.06, pan: -0.4 + i * 0.27, echo: 0.45 })),
  open: () => { tone({ f: hzA(0), f2: hzA(7), type: 'sine', t: 0.18, v: 0.1, echo: 0.3 }); noise({ t: 0.2, v: 0.03, f: 2000, f2: 7000, q: 3 }); },
  close: () => tone({ f: hzA(7), f2: hzA(-5), type: 'sine', t: 0.16, v: 0.09 }),
  success: () => [0, 2, 4, 5, 7, 9].forEach((k, i) => bell({ f: hzA(penta(5 + k)), t: 1.1, v: 0.06, idx: 2.5, when: i * 0.055, pan: -0.6 + i * 0.24, echo: 0.5, verb: 0.35 })),
  card: () => { noise({ t: 0.35, v: 0.035, f: 4000, f2: 11000, q: 4, verb: 0.2 }); bell({ f: hzA(penta(12 + Math.floor(Math.random() * 3))), t: 0.6, v: 0.025, idx: 1.5, echo: 0.4 }); },
  whoosh: () => noise({ t: 0.5, v: 0.1, f: 300, f2: 5000, verb: 0.2 }),
  // תפריט עליון: כל כפתור תו משלו בסולם, כך שמעבר בין הכפתורים מנגן מנגינה קטנה
  nav: (i = 0, n = 8) => { const k = penta(6 + i); const pan = n > 1 ? 0.7 - (i / (n - 1)) * 1.4 : 0; tone({ f: 6200, type: 'sine', t: 0.02, v: 0.035, pan }); bell({ f: hzA(k), t: 0.32, v: 0.055, idx: 1.6, ratio: 2, echo: 0.2, verb: 0.12, pan }); noise({ t: 0.09, v: 0.018, f: 5000, f2: 9000, q: 5, pan }); },
};

// ---------- פסקול לפתיח הלוגו (הזמנים תואמים ל-intro.js) ----------
// מערכת שמתעוררת: זרם נתונים, גליצ'ים דיגיטליים, נעילה מכנית של כל אות,
// הצתה עם מכת סאב ופריקה חשמלית, סריקת לייזר לאורך הטלפון, ניצוצות זהב ויציאה בהאטת טייפ.
function shaper(amount = 40) {
  const ws = ctx.createWaveShaper(), n = 1025, c = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = i * 2 / (n - 1) - 1; c[i] = (1 + amount) * x / (1 + amount * Math.abs(x)); }
  ws.curve = c; ws.oversample = '2x'; return ws;
}
function crushed({ at, f = 220, f2, t = 0.3, v = 0.08, type = 'square', drive = 60, lp = 6000, pan = 0, verb = 0, echo = 0 }) {
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, at);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, at + t);
  const d = shaper(drive), l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = lp;
  const g = ctx.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, at + t);
  o.connect(d).connect(l).connect(g); out(g, { pan, verb, echo }); o.start(at); o.stop(at + t + 0.05);
}
// זרם נתונים: צפצופים קצרים בגבהים אקראיים, בצפיפות שעולה
function dataStream(T, from, to, d0 = 0.09, d1 = 0.018, v = 0.07) {
  let t = from;
  while (t < to) {
    const k = (t - from) / (to - from), f = 900 + Math.random() * 3800 * (0.5 + k);
    tone({ at: T + t, f, type: 'square', t: 0.018 + Math.random() * 0.02, v: v * (0.6 + k * 0.6), bp: f, q: 7, pan: (Math.random() * 2 - 1) * 0.8 });
    t += d0 + (d1 - d0) * k + Math.random() * 0.012;
  }
}
// גליץ': פרוסות רעש ומסור שנקטעות בקצב מהיר עם קפיצות פילטר
function glitch(T, at, dur, v = 0.07) {
  for (let t = 0; t < dur; t += 0.03 + Math.random() * 0.025) {
    if (Math.random() < 0.35) continue;
    const f = [180, 360, 720, 1440, 2880][Math.floor(Math.random() * 5)];
    if (Math.random() < 0.5) crushed({ at: T + at + t, f, t: 0.025, v, type: 'sawtooth', drive: 90, lp: 9000, pan: (Math.random() * 2 - 1) * 0.7 });
    else noise({ at: T + at + t, t: 0.025, v: v * 0.9, f: f * 2, f2: f * 3, q: 6, peak: 0.1, pan: (Math.random() * 2 - 1) * 0.7 });
  }
}
// נעילה מכנית: קליק מתכתי עם תהודה
function lock(at, pan = 0, pitch = 1) {
  noise({ at, t: 0.04, v: 0.12, f: 6000 * pitch, f2: 2500 * pitch, q: 2, peak: 0.05, pan });
  tone({ at, f: 3400 * pitch, f2: 2600 * pitch, type: 'sine', t: 0.16, v: 0.045, pan, verb: 0.15 });
  tone({ at: at + 0.012, f: 140, f2: 70, type: 'sine', t: 0.12, v: 0.12 });
}
export function introSfx() {
  if (!on()) return;
  const T = ctx.currentTime + 0.03;
  // 0–2.0: אתחול. זמזום חשמלי נדלק, זרם נתונים מאיץ, ריסר מעוות ויבבת הפעלה שעולה
  crushed({ at: T, f: 50, t: 0.5, v: 0.1, type: 'sawtooth', drive: 20, lp: 400 });
  tone({ at: T, f: 1800, f2: 900, type: 'sine', t: 0.25, v: 0.05, echo: 0.3 });
  dataStream(T, 0.15, 1.95);
  noise({ at: T + 0.2, t: 1.98, v: 0.2, f: 150, f2: 10000, q: 2.5, peak: 0.97, verb: 0.35 });
  crushed({ at: T + 0.3, f: 55, f2: 220, t: 1.9, v: 0.07, type: 'sawtooth', drive: 30, lp: 1800, verb: 0.2 });
  // יבבת הפעלה עם ויברטו שמאיץ
  {
    const at = T + 0.4, o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(180, at); o.frequency.exponentialRampToValueAtTime(2400, at + 1.8);
    lfo.frequency.setValueAtTime(4, at); lfo.frequency.exponentialRampToValueAtTime(28, at + 1.8); lg.gain.value = 25;
    lfo.connect(lg).connect(o.detune);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.06, at + 1.6); g.gain.linearRampToValueAtTime(0, at + 1.82);
    o.connect(g); out(g, { echo: 0.2, verb: 0.2 }); o.start(at); lfo.start(at); o.stop(at + 1.9); lfo.stop(at + 1.9);
  }
  glitch(T, 1.25, 0.55, 0.1);
  // 2.0–2.88: כל אות ננעלת במקום: קליק מתכתי ותו במנגינה עולה (לה, דו, מי, סול, לה)
  [0, 3, 7, 10, 12].forEach((s, k) => {
    const land = T + 2.0 + k * 0.22, pan = -0.7 + k * 0.35;
    lock(land, pan, 1 + k * 0.06);
    bell({ at: land, f: hzA(s), t: 0.8, v: 0.09, idx: 3, ratio: 2.01, pan, echo: 0.3, verb: 0.2 });
  });
  // 2.2: הצתה. שאיבה הפוכה, מכת סאב מעוותת, לייזר יורד ופריקה חשמלית
  noise({ at: T + 1.7, t: 0.52, v: 0.1, f: 800, f2: 9000, q: 1.2, peak: 0.96 });
  sub(0, 0.75, 38, 1.8, T + 2.2);
  crushed({ at: T + 2.2, f: 120, f2: 30, t: 0.7, v: 0.12, type: 'sine', drive: 25, lp: 900 });
  noise({ at: T + 2.2, t: 0.9, v: 0.16, f: 4000, f2: 200, type: 'lowpass', q: 0.8, peak: 0.01, verb: 0.4 });
  {
    const at = T + 2.2, c = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
    c.frequency.setValueAtTime(3200, at); c.frequency.exponentialRampToValueAtTime(110, at + 0.6);
    m.frequency.setValueAtTime(1600, at); m.frequency.exponentialRampToValueAtTime(55, at + 0.6); mg.gain.value = 900;
    m.connect(mg).connect(c.frequency);
    g.gain.setValueAtTime(0.07, at); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.65);
    c.connect(g); out(g, { echo: 0.45, verb: 0.3 }); c.start(at); m.start(at); c.stop(at + 0.7); m.stop(at + 0.7);
  }
  for (let i = 0; i < 14; i++) { const t = 2.24 + Math.random() * 0.45; noise({ at: T + t, t: 0.02 + Math.random() * 0.03, v: 0.06 * (1 - (t - 2.24) / 0.5), f: 3000, f2: 8000, q: 3, peak: 0.1, pan: (Math.random() * 2 - 1) * 0.9 }); }
  [0, 7, 12, 16, 19].forEach((s, k) => tone({ at: T + 2.24, f: hzA(s - 12), type: 'sawtooth', t: 2.3, v: 0.016, a: 0.3, lp: 3000, q: 2, pan: -0.7 + k * 0.35, verb: 0.45, echo: 0.2 }));
  // 2.15–3.35: סריקת לייזר שנעה משמאל לימין לאורך מתאר הטלפון
  {
    const at = T + 2.3, o = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner(), trem = ctx.createOscillator(), tg = ctx.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(hzA(19), at); o.frequency.linearRampToValueAtTime(hzA(24), at + 1.05);
    trem.frequency.value = 22; tg.gain.value = 0.012; trem.connect(tg).connect(g.gain);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.035, at + 0.1); g.gain.setValueAtTime(0.035, at + 0.9); g.gain.linearRampToValueAtTime(0, at + 1.05);
    p.pan.setValueAtTime(-0.9, at); p.pan.linearRampToValueAtTime(0.9, at + 1.05);
    o.connect(g).connect(p); p.connect(sfxBus); const e = ctx.createGain(); e.gain.value = 0.4; p.connect(e).connect(ctx.echo);
    o.start(at); trem.start(at); o.stop(at + 1.1); trem.stop(at + 1.1);
  }
  // 2.9: שורת הכיתוב נכתבת: הקלדה דיגיטלית מהירה
  for (let i = 0; i < 9; i++) tone({ at: T + 2.9 + i * 0.045, f: 2200 + (i % 3) * 400, type: 'square', t: 0.015, v: 0.025, bp: 2600, q: 5, pan: -0.4 + i * 0.1 });
  noise({ at: T + 2.9, t: 0.5, v: 0.05, f: 700, f2: 7000, q: 1.5, pan: 0.3 });
  // 3.5: ברק הזהב: שאיבה הפוכה, ארפג'יו ניצוצות שעולה ומפל פעמונים
  noise({ at: T + 3.1, t: 0.42, v: 0.1, f: 3000, f2: 12000, q: 2, peak: 0.95 });
  for (let i = 0; i < 12; i++) tone({ at: T + 3.5 + i * 0.03, f: hzA(penta(10 + i)), type: 'sine', t: 0.3, v: 0.045, pan: -0.8 + i * 0.14, echo: 0.4 });
  [12, 15, 19, 22, 24, 27].forEach((s, k) => bell({ at: T + 3.55 + k * 0.07, f: hzA(s), t: 1.6, v: 0.08, idx: 2.2, ratio: 3.01, pan: 0.7 - k * 0.28, echo: 0.55, verb: 0.45 }));
  // 4.6: יציאה לאתר: האטת טייפ, ווש יורד ונחיתה רכה
  crushed({ at: T + 4.6, f: 440, f2: 40, t: 0.75, v: 0.05, type: 'sawtooth', drive: 15, lp: 1500, verb: 0.3 });
  noise({ at: T + 4.6, t: 0.9, v: 0.09, f: 7000, f2: 200, q: 1, verb: 0.3 });
  sub(0, 0.4, 44, 1.3, T + 4.9);
}
if (/sfxdebug/.test(location.search)) window.__snd = { get ctx() { return ctx; }, get master() { return master; }, intro: () => introSfx(), get musicBus() { return musicBus; } };
export async function enable() { pref = 'on'; localStorage.setItem(KEY, 'on'); await unlock(false); }
export function silence() { pref = 'off'; localStorage.setItem(KEY, 'off'); stopMusic(); render(); }
export function startMusicLater(ms) { setTimeout(() => { if (on()) startMusic(); }, ms); }

let lastSlide = 0;
export function slide(v) { // פירוק במעבדה: תו עולה בסולם יחד עם הסליידר
  const n = performance.now(); if (n - lastSlide < 55) return; lastSlide = n;
  pluck({ f: hzA(penta(Math.round(v * 10)) - 12), t: 0.18, v: 0.05, cut: 1800 + v * 4000, echo: 0.15 });
}

// ---------- מוזיקת רקע: "UPDOS Neon Lab" (נוצרה בסונו, גרסה בתשלום) ----------
// הקובץ נטען רק כשהמוזיקה מתחילה, מתנגן בלולאה ועובר דרך אותו ערוץ עוצמה,
// כך שכפתור הכיבוי, ההנמכה בזמן סרטון עם קול והשקט כשהלשונית ברקע ממשיכים לעבוד.
const MUSIC_SRC = (/\/services\//.test(location.pathname) ? '../' : '') + 'assets/audio/neon-lab.mp3';
let musicEl, musicNode, stopT;
const MPOS = 'updos-mpos';
function startMusic() {
  if (musicOn || !ctx) return;
  musicOn = true; clearTimeout(stopT);
  if (!musicEl) {
    musicEl = new Audio(MUSIC_SRC); musicEl.loop = true; musicEl.preload = 'auto';
    // ממשיכים מאותה נקודה בשיר כשעוברים בין דפים באתר
    try { const m = JSON.parse(sessionStorage.getItem(MPOS) || 'null'); if (m && Date.now() - m.at < 30 * 60e3) { const seek = () => { const d = musicEl.duration || 0; let t = m.t + (Date.now() - m.at) / 1000; if (d) t %= d; try { musicEl.currentTime = t; } catch (e) {} }; musicEl.readyState >= 1 ? seek() : musicEl.addEventListener('loadedmetadata', seek, { once: true }); } } catch (e) {}
    const save = () => { try { if (musicOn && !musicEl.paused) sessionStorage.setItem(MPOS, JSON.stringify({ t: musicEl.currentTime, at: Date.now() })); } catch (e) {} };
    addEventListener('pagehide', save); setInterval(save, 2000);
    try { musicNode = ctx.createMediaElementSource(musicEl); musicNode.connect(musicBus); } catch (e) { musicNode = null; }
  }
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setValueAtTime(musicBus.gain.value, ctx.currentTime);
  musicBus.gain.setTargetAtTime(MUSIC_VOL * duck, ctx.currentTime, sessionStorage.getItem(MPOS) ? 0.35 : 1.2);
  if (!musicNode) musicEl.volume = Math.min(1, 0.3 * volGain() / 0.9);
  musicEl.play().catch(() => {});
}
function stopMusic() {
  if (!musicOn) return; musicOn = false;
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.35);
  stopT = setTimeout(() => { if (!musicOn && musicEl) musicEl.pause(); }, 1800);
}
export function setDuck(d) { // מנמיך את המוזיקה כשמתנגן סרטון עם קול
  duck = d; if (ctx && musicOn) musicBus.gain.setTargetAtTime(MUSIC_VOL * duck, ctx.currentTime, 0.4);
}

export function setVolume(v) {
  vol = Math.min(100, Math.max(0, Math.round(v))); localStorage.setItem(VKEY, String(vol));
  if (ctx) master.gain.setTargetAtTime(volGain(), ctx.currentTime, 0.05);
  if (musicEl && !musicNode) musicEl.volume = Math.min(1, 0.3 * volGain() / 0.9);
}

// ---------- בקרת עוצמה ליד כפתור המוזיקה ----------
let vbtn, pop, popT;
function buildVolume() {
  if (!btn || vbtn) return;
  vbtn = document.createElement('button'); vbtn.type = 'button'; vbtn.className = 'snd-vol'; vbtn.setAttribute('aria-label', 'עוצמת הקול'); vbtn.setAttribute('aria-expanded', 'false');
  vbtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="w1" d="M15.5 9.2a4 4 0 0 1 0 5.6"/><path class="w2" d="M18.3 6.6a7.6 7.6 0 0 1 0 10.8"/></svg>';
  btn.after(vbtn);
  pop = document.createElement('div'); pop.className = 'snd-pop'; pop.hidden = true; pop.setAttribute('role', 'group'); pop.setAttribute('aria-label', 'עוצמת המוזיקה והסאונד');
  pop.innerHTML = '<span class="sp-t">עוצמת הקול</span><div class="sp-row"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/></svg><input type="range" min="0" max="100" step="1" aria-label="עוצמת המוזיקה והסאונד"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18.3 6.6a7.6 7.6 0 0 1 0 10.8"/></svg><output></output></div>';
  document.body.append(pop);
  const r = pop.querySelector('input'), out = pop.querySelector('output');
  const show = () => { r.value = vol; out.textContent = vol + '%'; r.style.setProperty('--p', vol + '%'); vbtn.dataset.lv = vol === 0 ? 0 : vol < 45 ? 1 : 2; };
  show();
  let tickT = 0;
  r.addEventListener('input', () => { setVolume(+r.value); show(); keep(); const n = performance.now(); if (n - tickT > 120 && started && pref !== 'off') { tickT = n; sfx.hover(); } });
  const place = () => { const b = vbtn.getBoundingClientRect(); const w = pop.offsetWidth || 240; let x = b.left + b.width / 2 - w / 2; x = Math.max(10, Math.min(innerWidth - w - 10, x)); pop.style.left = x + 'px'; pop.style.top = (b.bottom + 10) + 'px'; };
  const keep = () => { clearTimeout(popT); };
  window.__sndPop = (open, auto) => {
    if (open) { pop.hidden = false; place(); void pop.offsetWidth; pop.classList.add('show'); vbtn.setAttribute('aria-expanded', 'true'); clearTimeout(popT); if (auto) popT = setTimeout(() => window.__sndPop(false), 3800); }
    else { pop.classList.remove('show'); vbtn.setAttribute('aria-expanded', 'false'); setTimeout(() => { if (!pop.classList.contains('show')) pop.hidden = true; }, 250); }
  };
  vbtn.addEventListener('click', e => { e.stopPropagation(); window.__sndPop(pop.hidden || !pop.classList.contains('show')); });
  pop.addEventListener('pointerdown', keep); pop.addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', () => { if (!pop.hidden) window.__sndPop(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { window.__sndPop(false); vbtn.focus(); } });
  addEventListener('resize', () => { if (!pop.hidden) place(); }); addEventListener('scroll', () => { if (!pop.hidden) place(); }, { passive: true });
}

// ---------- כפתור המוזיקה ----------
let btn;
function render() {
  if (!btn) return;
  const live = pref !== 'off' && started;
  btn.classList.toggle('on', live);
  btn.setAttribute('aria-pressed', String(live));
  btn.setAttribute('aria-label', live ? 'כיבוי המוזיקה והסאונד' : 'הפעלת המוזיקה והסאונד');
  btn.title = live ? 'לחצו לכיבוי המוזיקה' : 'לחצו להפעלת המוזיקה';
  btn.querySelector('.snd-label').textContent = live ? 'כיבוי מוזיקה' : 'הפעלת מוזיקה';
  if (vbtn) { vbtn.classList.toggle('on', live); if (!live && pop && !pop.hidden) window.__sndPop(false); }
}
async function unlock(music = true) {
  if (!init()) return;
  if (ctx.state !== 'running') { try { await ctx.resume(); } catch (e) { return; } }
  started = true;
  if (pref !== 'off' && music) { startMusic(); }
  render();
}
export function toggle() {
  if (pref === 'off' || !started) {
    pref = 'on'; localStorage.setItem(KEY, 'on');
    unlock().then(() => { sfx.success(); window.__sndPop?.(true, true); });
  } else {
    sfx.close(); pref = 'off'; localStorage.setItem(KEY, 'off'); stopMusic();
  }
  render();
}

export function initSound() {
  btn = document.getElementById('snd');
  if (btn) btn.addEventListener('click', e => { e.stopPropagation(); toggle(); });
  buildVolume();
  render();
  // מגע ראשון בדף מדליק את הסאונד (אם המבקר לא כיבה אותו בעבר)
  // המאזין נשאר עד שהדפדפן באמת אישר קול: גלילה במגע לא נחשבת לחיצה, ולכן לא "משרפת" את ההזדמנות
  const EVTS = ['pointerup', 'click', 'keydown', 'touchend'];
  const first = async e => {
    if (btn && btn.contains(e.target)) return;
    if (document.getElementById('intro')) return; // מסך הכניסה מטפל בסאונד בעצמו
    if (pref === 'off') { EVTS.forEach(t => removeEventListener(t, first, true)); return; }
    if (navigator.userActivation && !navigator.userActivation.isActive) return;
    await unlock();
    if (ctx && ctx.state === 'running') EVTS.forEach(t => removeEventListener(t, first, true));
  };
  EVTS.forEach(t => addEventListener(t, first, true));
  // מגיעים מדף אחר באתר והמוזיקה פעלה שם: מנסים להמשיך מיד, בלי לחכות למגע
  if (pref === 'on' && sessionStorage.getItem(MPOS) && !document.getElementById('intro')) {
    unlock().then(() => { if (ctx && ctx.state === 'running') EVTS.forEach(t => removeEventListener(t, first, true)); }).catch(() => {});
  }

  // אפקטים על כל רכיבי הממשק
  const HOVER = 'a, button, summary, .card, .soc, .lab-parts li, input[type=range]';
  let lastEl = null, lastT = 0;
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest(HOVER); if (!el || el === lastEl) return;
    lastEl = el; const n = performance.now();
    if (el.matches('.nav-links a')) { if (n - lastT < 35) return; lastT = n; const all = [...el.parentElement.querySelectorAll('a')]; sfx.nav(all.indexOf(el), all.length); return; }
    if (n - lastT < 70) return; lastT = n;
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
  // תפריט נייד: גלילה או נגיעה על פריט מדגישה אותו בקו אדום ומשמיעה צליל, כמו ריחוף בעכבר במחשב
  let touchEl = null, touchT = 0, clearT = 0;
  const touchHi = (x, y) => {
    const el = document.elementFromPoint(x, y)?.closest('.nav-links > a'); if (el === touchEl) return;
    document.querySelectorAll('.nav-links > a.sweep').forEach(x => x.classList.remove('touch-hi', 'sweep'));
    touchEl?.classList.remove('touch-hi'); touchEl = el; if (!el) return;
    el.classList.add('touch-hi'); const n = performance.now(); if (n - touchT > 60) { touchT = n; sfx.hover(); }
  };
  const onTouch = e => { if (!document.body.classList.contains('menu-open')) return; clearTimeout(clearT); const t = e.touches[0]; if (t) touchHi(t.clientX, t.clientY); };
  addEventListener('touchstart', onTouch, { passive: true });
  addEventListener('touchmove', onTouch, { passive: true });
  // גיבוי לדפדפנים ששולחים אירועי מצביע במקום מגע
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && document.body.classList.contains('menu-open')) { clearTimeout(clearT); touchHi(e.clientX, e.clientY); } }, { passive: true });
  addEventListener('pointermove', e => { if (e.pointerType === 'touch' && document.body.classList.contains('menu-open')) touchHi(e.clientX, e.clientY); }, { passive: true });
  // אחרי הרמת האצבע ההדגשה נשארת עוד רגע, כדי שיראו אותה ולא רק מתחת לאצבע
  addEventListener('touchend', () => { clearTimeout(clearT); clearT = setTimeout(() => { touchEl?.classList.remove('touch-hi'); touchEl = null; }, 1400); }, { passive: true });
  // כשהתפריט נפתח, ההדגשה עוברת על הפריטים אחד אחרי השני עם צלילים
  const sweep = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-still')) return;
    const items = [...document.querySelectorAll('.nav-links > a')]; let i = 0;
    const step = () => {
      if (!document.body.classList.contains('menu-open') || touchEl && !touchEl.classList.contains('sweep')) return;
      items.forEach(x => x.classList.remove('touch-hi', 'sweep'));
      if (i >= items.length) { touchEl = null; return; }
      const el = items[i++]; el.classList.add('touch-hi', 'sweep'); touchEl = el; sfx.hover(); setTimeout(step, 110);
    };
    setTimeout(step, 320);
  };
  new MutationObserver(() => { if (document.body.classList.contains('menu-open') && !document.body._sweepOn) { document.body._sweepOn = 1; if (matchMedia('(max-width:820px)').matches) sweep(); } if (!document.body.classList.contains('menu-open')) document.body._sweepOn = 0; }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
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
