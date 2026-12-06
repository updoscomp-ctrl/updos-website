// מנוע סאונד לאתר: אפקטים ומוזיקת רקע של סינתים, הכול מסונתז בדפדפן (בלי קבצי אודיו).
// הדפדפן לא מאפשר להשמיע קול לפני מגע של המשתמש, ולכן הסאונד נדלק רק אחרי לחיצה,
// ונשאר כבוי אם המבקר כיבה אותו (נשמר בדפדפן).
// כל הצלילים מכוונים לאותו סולם (לה מינור / דו מז'ור פנטטוני), כדי שהאפקטים ישתלבו במוזיקה.
const KEY = 'updos-sound';
let ctx, master, sfxBus, musicBus, padBus, musicOn = false, started = false, duck = 1;
let pref = localStorage.getItem(KEY); // 'on' | 'off' | null
const MUSIC_VOL = 0.15, SFX_VOL = 0.42;

function init() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0.9;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.2;
  master.connect(comp).connect(ctx.destination);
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
};

// ---------- פסקול לפתיח הלוגו (הזמנים תואמים ל-intro.js) ----------
export function introSfx() {
  if (!on()) return;
  const T = ctx.currentTime + 0.03;
  // 0–2.0: ריסר: ארפג'יו שעולה ומאיץ, רעש שנפתח ותת־בס שמתנפח
  sub(0, 0.35, 41, 2.2);
  noise({ at: T + 0.1, t: 2.0, v: 0.09, f: 180, f2: 9000, q: 3, peak: 0.95, verb: 0.3 });
  let t = 0.15, gap = 0.16, i = 0;
  while (t < 1.95) { pluck({ at: T + t, f: hzA(penta(i) - 12), t: 0.25, v: 0.05 + i * 0.003, cut: 1500 + i * 260, pan: (i % 2 ? 0.45 : -0.45), echo: 0.2 }); t += gap; gap = Math.max(0.045, gap * 0.86); i++; }
  // האותיות נוחתות: כל אות היא תו במנגינה עולה (לה, דו, מי, סול, לה)
  [0, 3, 7, 10, 12].forEach((s, k) => {
    const land = 2.0 + k * 0.22;
    bell({ at: T + land, f: hzA(s), t: 0.9, v: 0.09, idx: 3, ratio: 2.01, pan: -0.6 + k * 0.3, echo: 0.35, verb: 0.2 });
    noise({ at: T + land, t: 0.05, v: 0.05, f: 7000, f2: 4000, q: 4 });
  });
  // 2.2: כפתור ההדלקה נדלק: זאפ FM, מכה עמוקה ופתיחה של אקורד
  tone({ at: T + 2.18, f: 90, f2: 2600, type: 'sawtooth', t: 0.35, v: 0.05, lp: 5000, q: 8 });
  sub(0, 0.6, 46, 1.4, T + 2.2);
  noise({ at: T + 2.2, t: 0.6, v: 0.12, f: 3000, f2: 250, type: 'lowpass', q: 0.8, peak: 0.02 });
  [0, 7, 12, 15, 19].forEach((s, k) => tone({ at: T + 2.22, f: hzA(s - 12), type: 'sawtooth', t: 2.4, v: 0.018, a: 0.25, lp: 2600, q: 2, pan: -0.6 + k * 0.3, verb: 0.4, echo: 0.2 }));
  // 2.15–3.35: מתאר הטלפון נמתח: נצנוץ שעולה
  noise({ at: T + 2.3, t: 1.1, v: 0.035, f: 3000, f2: 12000, q: 8, peak: 0.6, verb: 0.4 });
  // 2.9: שורת הכיתוב
  noise({ at: T + 2.9, t: 0.55, v: 0.06, f: 600, f2: 7000, q: 1.5, pan: 0.3 });
  // 3.5: ברק הזהב: מפל פעמונים
  [12, 15, 19, 22, 24, 27].forEach((s, k) => bell({ at: T + 3.5 + k * 0.07, f: hzA(s), t: 1.6, v: 0.05, idx: 2.2, ratio: 3.01, pan: 0.7 - k * 0.28, echo: 0.55, verb: 0.4 }));
  // 4.6: יציאה לאתר: ווש יורד ונחיתה רכה
  noise({ at: T + 4.6, t: 0.9, v: 0.09, f: 6000, f2: 250, q: 1, verb: 0.3 });
  sub(0, 0.3, 55, 1.2, T + 4.85);
}
export async function enable() { pref = 'on'; localStorage.setItem(KEY, 'on'); await unlock(false); }
export function silence() { pref = 'off'; localStorage.setItem(KEY, 'off'); stopMusic(); render(); }
export function startMusicLater(ms) { setTimeout(() => { if (on()) startMusic(); }, ms); }

let lastSlide = 0;
export function slide(v) { // פירוק במעבדה: תו עולה בסולם יחד עם הסליידר
  const n = performance.now(); if (n - lastSlide < 55) return; lastSlide = n;
  pluck({ f: hzA(penta(Math.round(v * 10)) - 12), t: 0.18, v: 0.05, cut: 1800 + v * 4000, echo: 0.15 });
}

// ---------- מוזיקת רקע: "נאון" ----------
// 100 BPM, ארפג'יו סינת שעולה ויורד, פד חם שנושם עם הקיק, בס רך ותופים עדינים.
// הצלילים מתוזמנים מראש לפי שעון האודיו, כך שהקצב מדויק גם כשהדף עמוס.
const BPM = 100, S16 = 60 / BPM / 4;
// Fmaj7 – G6 – Em7 – Am9  (בחצאי טונים ביחס ל-A4)
const PROG = [
  { root: -16, notes: [-16, -9, -5, -1, 3] },
  { root: -14, notes: [-14, -7, -2, 2, 5] },
  { root: -17, notes: [-17, -10, -5, -2, 2] },
  { root: -12, notes: [-12, -5, -2, 2, 7] },
];
let schedTimer, nextT = 0, step = 0, pad = [];
function arpNotes(ch, bar) {
  // מסלול של שתי אוקטבות למעלה ואז למטה; כל תיבה שנייה מתחילה מלמעלה
  const up = []; for (let o = 0; o < 2; o++) ch.notes.slice(1).forEach(s => up.push(s + 12 * o + 12));
  const path = up.concat(up.slice(1, -1).reverse());
  return bar % 2 ? path.slice().reverse() : path;
}
function padChord(ch, at) {
  pad.forEach(p => { p.g.gain.cancelScheduledValues(at); p.g.gain.setTargetAtTime(0, at, 0.6); p.o.forEach(o => { try { o.stop(at + 4); } catch (e) {} }); });
  pad = ch.notes.map((s, i) => {
    const g = ctx.createGain(); g.gain.setValueAtTime(0, at); g.gain.setTargetAtTime(0.03, at, 0.5);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100; f.Q.value = 1.5;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09 + i * 0.02;
    const lg = ctx.createGain(); lg.gain.value = 600; lfo.connect(lg).connect(f.frequency);
    const p = ctx.createStereoPanner(); p.pan.value = -0.7 + i * 0.35;
    const o = [-9, 9].map(d => { const x = ctx.createOscillator(); x.type = 'sawtooth'; x.frequency.value = hzA(s); x.detune.value = d; x.connect(f); x.start(at); return x; });
    lfo.start(at); o.push(lfo);
    f.connect(g).connect(p).connect(padBus);
    const v = ctx.createGain(); v.gain.value = 0.35; p.connect(v).connect(ctx.verb);
    return { g, o };
  });
}
function kick(at, v = 0.32) {
  const o = ctx.createOscillator(); o.frequency.setValueAtTime(140, at); o.frequency.exponentialRampToValueAtTime(42, at + 0.14);
  const g = ctx.createGain(); g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.42);
  o.connect(g).connect(musicBus); o.start(at); o.stop(at + 0.45);
  // הפד "נושם" עם הקיק
  padBus.gain.cancelScheduledValues(at); padBus.gain.setValueAtTime(0.35, at); padBus.gain.linearRampToValueAtTime(1, at + 0.32);
}
function hat(at, v = 0.03, open = false) { noise({ at, t: open ? 0.22 : 0.05, v, f: 8000, f2: 11000, type: 'highpass', q: 0.8, peak: 0.05, bus: musicBus, pan: 0.25 }); }
function clap(at) { noise({ at, t: 0.25, v: 0.045, f: 1800, f2: 1200, q: 1.2, peak: 0.04, bus: musicBus, verb: 0.5 }); }
function bassNote(s, at, len) {
  const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = hzA(s - 12);
  const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = hzA(s - 24);
  const g = ctx.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.16, at + 0.02); g.gain.setTargetAtTime(0.0001, at + len * 0.7, 0.08);
  o.connect(g); o2.connect(g); g.connect(musicBus);
  [o, o2].forEach(x => { x.start(at); x.stop(at + len + 0.4); });
}
function scheduleStep(s, at) {
  const bar = Math.floor(s / 16), i = s % 16, ch = PROG[bar % PROG.length];
  const sec = Math.floor(bar / 8) % 4; // 4 חלקים של 8 תיבות: פתיחה, קצב, שיא, נשימה
  const cyc = Math.floor(bar / 32);
  if (i === 0) padChord(ch, at);
  // ארפג'יו: עולה ויורד, הפילטר נפתח ונסגר לאט לאורך הזמן
  const path = arpNotes(ch, bar), note = path[i % path.length];
  const sweep = 1800 + 1500 * (1 + Math.sin((s / 64) * Math.PI));
  const arpOn = sec !== 3 || i % 2 === 0;
  if (arpOn) pluck({ at, f: hzA(note), t: 0.28, v: i % 4 === 0 ? 0.05 : 0.035, cut: sweep, pan: Math.sin(s * 0.7) * 0.55, echo: 0.3, verb: 0.15, bus: musicBus });
  // בס: סינקופה עדינה
  if (sec > 0 && (i === 0 || i === 6 || i === 10)) bassNote(ch.root + (i === 10 ? 7 : 0), at, i === 0 ? S16 * 5 : S16 * 3);
  // תופים: רק בחלקי הקצב והשיא
  if (sec === 1 || sec === 2) {
    if (i % 4 === 0) kick(at, sec === 2 ? 0.34 : 0.26);
    if (i % 4 === 2) hat(at, 0.03, i === 14);
    if (sec === 2 && (i === 4 || i === 12)) clap(at);
    if (sec === 2 && i % 2 === 1) hat(at, 0.012);
  }
  // נגיעות מיוחדות: מפל פעמונים בסוף כל 4 תיבות, ריסר לפני מעבר חלק
  if (i === 12 && bar % 4 === 3) [0, 2, 4, 6].forEach((k, j) => bell({ at: at + j * S16 * 0.5, f: hzA(penta(14 - k)), t: 1, v: 0.025, idx: 2, echo: 0.5, verb: 0.4, pan: 0.6 - j * 0.4, bus: musicBus }));
  if (i === 0 && bar % 8 === 7) noise({ at, t: S16 * 16, v: 0.035, f: 300, f2: 8000, q: 2, peak: 0.95, bus: musicBus, verb: 0.3 });
  // מנגינת פעמון קטנה בשיא, כל סבב קצת אחרת
  if (sec === 2 && i % 8 === 4 && Math.random() < 0.7) bell({ at, f: hzA(penta(10 + ((bar + cyc + i) % 5))), t: 1.2, v: 0.022, idx: 1.8, echo: 0.55, verb: 0.3, pan: -0.3, bus: musicBus });
}
function scheduler() {
  if (!musicOn) return;
  if (nextT < ctx.currentTime - 0.1) nextT = ctx.currentTime + 0.05; // אחרי שהלשונית הייתה ברקע: לא להשמיע צבר צלילים
  while (nextT < ctx.currentTime + 0.2) { scheduleStep(step, nextT); nextT += S16; step++; }
}
function startMusic() {
  if (musicOn || !ctx) return;
  musicOn = true; step = 0; nextT = ctx.currentTime + 0.1;
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setValueAtTime(0, ctx.currentTime);
  musicBus.gain.setTargetAtTime(MUSIC_VOL * duck, ctx.currentTime, 1.4);
  scheduler(); schedTimer = setInterval(scheduler, 40);
}
function stopMusic() {
  if (!musicOn) return; musicOn = false; clearInterval(schedTimer);
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
  setTimeout(() => { if (!musicOn) { pad.forEach(p => p.o.forEach(o => { try { o.stop(); } catch (e) {} })); pad = []; } }, 2500);
}
export function setDuck(d) { // מנמיך את המוזיקה כשמתנגן סרטון עם קול
  duck = d; if (ctx && musicOn) musicBus.gain.setTargetAtTime(MUSIC_VOL * duck, ctx.currentTime, 0.4);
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
    if (document.getElementById('intro')) return; // מסך הכניסה מטפל בסאונד בעצמו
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
    lastEl = el; const n = performance.now(); if (n - lastT < 70) return; lastT = n;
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
