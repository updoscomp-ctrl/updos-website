/* חיפוש חכם באתר + מעבר בין מצב כהה למצב בהיר.
   שני כפתורים בפס צדדי (ליד כפתור הנגישות). הבחירה נשמרת בדפדפן.
   אינדקס החיפוש נבנה בזמן הבנייה (tools/build_search_index.py) ונטען רק בפתיחה הראשונה. */
const root = document.documentElement;
const TKEY = 'updos-theme2'; // v2: ברירת המחדל עכשיו בהיר; המפתח הישן נשמר אוטומטית גם בלי בחירה
const JKEY = 'updosJump';

// ---------- מצב תצוגה ----------
function theme() { return root.dataset.theme === 'light' ? 'light' : 'dark'; }
function setTheme(t, save = true) {
  if (t === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme;
  if (save) try { localStorage.setItem(TKEY, t); } catch (e) {}
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = t === 'light' ? '#eef0f4' : '#0a0a0c';
  const b = document.getElementById('ux-theme');
  if (b) {
    b.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
    b.setAttribute('aria-label', t === 'light' ? 'מעבר למצב כהה' : 'מעבר למצב בהיר');
    b.title = t === 'light' ? 'מצב כהה' : 'מצב בהיר';
  }
  // הלוגו: החלקים הלבנים הופכים כהים והאדום הופך לזהב על רקע בהיר
  document.querySelectorAll('img[src*="logo-mark"],img[src*="logo-on-"]').forEach(im => {
    const s = im.getAttribute('src');
    const n = t === 'light'
      ? s.replace(/logo-mark\.svg(\?v=\w+)?/, 'logo-mark-gold.svg').replace(/logo-on-dark\.png(\?v=\w+)?/, 'logo-on-gold.png')
      : s.replace(/logo-mark-gold\.svg/, 'logo-mark.svg').replace(/logo-on-gold\.png/, 'logo-on-dark.png');
    if (n !== s) im.setAttribute('src', n);
  });
  window.dispatchEvent(new CustomEvent('updos-theme', { detail: t }));
}

// ---------- עיבוד עברית לחיפוש ----------
const FINAL = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
function norm(s) {
  return (s || '').toLowerCase()
    .replace(/[֑-ׇ]/g, '')
    .replace(/[ךםןףץ]/g, c => FINAL[c])
    .replace(/["'`׳״]/g, '')
    .replace(/[^0-9a-zא-ת]+/g, ' ')
    .trim();
}
const words = s => norm(s).split(' ').filter(Boolean);
const PREF = ['וכש', 'וכשה', 'ושה', 'שה', 'וה', 'וב', 'ול', 'ומ', 'וש', 'שב', 'של', 'שמ', 'מה', 'בה', 'לה', 'כש', 'ו', 'ה', 'ב', 'ל', 'מ', 'ש', 'כ'];
function stems(w) {
  const out = new Set([w]);
  if (/^[א-ת]/.test(w)) for (const p of PREF) if (w.startsWith(p) && w.length - p.length >= 2) out.add(w.slice(p.length));
  // רבים / נקבה: מסכים→מסכ, סוללות→סולל, טלפונים→טלפונ
  [...out].forEach(x => { const m = x.match(/^(.{2,}?)(ים|ות|יה|ה)$/); if (m) out.add(m[1]); });
  return [...out];
}
const SYN = [
  ['אייפון', 'איפון', 'iphone', 'אפל', 'apple'],
  ['סמסונג', 'samsung', 'גלקסי', 'galaxy'],
  ['מסכ', 'מסך', 'תצוגה', 'צג', 'screen', 'זכוכית', 'שבור', 'סדק'],
  ['סולל', 'סוללה', 'בטריה', 'battery', 'טעינה', 'מתרוקן'],
  ['שקע', 'מטען', 'טעינה', 'כבל'],
  ['מחשב', 'לפטופ', 'laptop', 'pc', 'נייד', 'מקבוק', 'macbook'],
  ['גיימינג', 'gaming', 'משחקים', 'הרכבה', 'מפרט'],
  ['שחזור', 'מידע', 'נתונים', 'data', 'גיבוי', 'תמונות', 'נמחק'],
  ['מים', 'רטיבות', 'נוזלים', 'נרטב'],
  ['קונסול', 'קונסולה', 'פלייסטיישן', 'playstation', 'ps5', 'ps4', 'xbox', 'אקסבוקס', 'נינטנדו', 'שלט'],
  ['טאבלט', 'אייפד', 'ipad', 'tablet'],
  ['מחיר', 'עולה', 'עלות', 'הצעת', 'כמה'],
  ['שעות', 'פתוח', 'סגור', 'פתיחה', 'שישי', 'שבת'],
  ['כתובת', 'איפה', 'מיקום', 'ווייז', 'waze', 'הגעה', 'נמצאים', 'חנות'],
  ['טלפונ', 'טלפון', 'סלולר', 'פלאפון', 'סמארטפון'],
  ['אתר', 'אתרים', 'בניית', 'דיגיטל'],
  ['סרטונ', 'סרטון', 'וידאו', 'שיווק', 'פרסום'],
  ['קווים', 'קו', 'סים', 'חבילה', 'esim'],
  ['תיקונ', 'תיקון', 'מעבדה', 'מתקנים', 'תקלה'],
  ['וואטסאפ', 'whatsapp', 'ווטסאפ', 'הודעה'],
  ['מרחוק', 'תמיכה', 'anydesk', 'remote'],
  ['צוות', 'עובדים', 'טכנאי', 'לירנ', 'אביאל', 'יובל'],
  ['נגישות', 'הצהרת'],
  ['פרטיות', 'מדיניות'],
];
const SYNMAP = new Map();
SYN.forEach(g => { const n = g.map(norm); n.forEach(w => SYNMAP.set(w, new Set([...(SYNMAP.get(w) || []), ...n]))); });
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

let DOCS = null;
async function loadDocs() {
  if (DOCS) return DOCS;
  const r = await fetch('/assets/search.json', { cache: 'no-cache' });
  const data = await r.json();
  DOCS = data.map(d => {
    const tw = words(d.t), xw = words(d.t + ' ' + (d.d || '') + ' ' + (d.x || '') + ' ' + (d.k || ''));
    const tset = new Set(tw.flatMap(stems)), xset = new Set(xw.flatMap(stems));
    return { ...d, tset, xset, xarr: [...xset] };
  });
  return DOCS;
}

// ציון לכל מילה בשאילתה מול מסמך אחד
function termScore(q, d) {
  const forms = stems(q);
  const syn = new Set(); forms.forEach(f => (SYNMAP.get(f) || []).forEach(s => syn.add(s)));
  let best = 0;
  for (const f of forms) {
    if (d.tset.has(f)) best = Math.max(best, 30);
    else if (d.xset.has(f)) best = Math.max(best, 12);
  }
  if (best < 30) for (const s of syn) {
    if (d.tset.has(s)) best = Math.max(best, 20);
    else if (d.xset.has(s)) best = Math.max(best, 8);
  }
  if (best === 0 && q.length >= 2) {
    for (const w of d.xarr) {
      if (w.startsWith(q)) { best = Math.max(best, d.tset.has(w) ? 18 : 7); }
      else if (q.length >= 4) {
        const dist = lev(q, w, q.length >= 7 ? 2 : 1);
        if (dist <= (q.length >= 7 ? 2 : 1)) best = Math.max(best, d.tset.has(w) ? 14 : 5);
      }
    }
  }
  return best;
}
function search(query) {
  const qs = words(query);
  if (!qs.length || !DOCS) return [];
  const out = [];
  for (const d of DOCS) {
    let sum = 0, hit = 0;
    for (const q of qs) { const s = termScore(q, d); if (s) { sum += s; hit++; } }
    if (!hit) continue;
    const all = hit === qs.length;
    let score = sum * (all ? 1 : 0.35 * hit / qs.length) + (d.w || 0);
    if (norm(d.t).includes(norm(query))) score += 25;
    out.push({ d, score, all });
  }
  out.sort((a, b) => b.score - a.score);
  const strict = out.filter(o => o.all);
  const seen = new Set(), res = [];
  for (const o of (strict.length ? strict : out)) { // שאלה שחוזרת בכמה דפים מופיעה פעם אחת
    const key = norm(o.d.t); if (seen.has(key)) continue; seen.add(key); res.push(o.d);
    if (res.length === 8) break;
  }
  return res;
}

// ---------- הדגשה ----------
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function terms(query) {
  const set = new Set();
  words(query).forEach(q => { stems(q).forEach(f => { if (f.length >= 2) set.add(f); (SYNMAP.get(f) || []).forEach(s => s.length >= 2 && set.add(s)); }); });
  return [...set];
}
// מסמן מילים במקור (לא מנורמל) כשהצורה המנורמלת שלהן מתחילה במונח או מכילה אותו אחרי תחילית
function mark(text, ts) {
  if (!ts.length) return esc(text);
  return text.split(/(\s+)/).map(tok => {
    const n = norm(tok);
    if (n && stems(n).some(f => ts.some(t => f.startsWith(t) || (t.length >= 3 && f.includes(t))))) return '<mark>' + esc(tok) + '</mark>';
    return esc(tok);
  }).join('');
}
function snippet(d, ts) {
  const src = d.d || d.x || '';
  if (!src) return '';
  const w = src.split(/\s+/);
  let at = w.findIndex(tok => { const n = norm(tok); return n && stems(n).some(f => ts.some(t => f.startsWith(t))); });
  if (at < 0) at = 0;
  const from = Math.max(0, at - 6), part = w.slice(from, from + 22).join(' ');
  return (from > 0 ? '… ' : '') + part + (from + 22 < w.length ? ' …' : '');
}

// ---------- קפיצה ליעד ----------
function findTarget(t) {
  if (!t) return null;
  if (t.id) return document.getElementById(t.id);
  if (t.q) return document.querySelectorAll(t.q)[t.i || 0] || null;
  return null;
}
function reveal(el) {
  if (!el) return;
  if (el.tagName === 'DETAILS') el.open = true;
  const head = document.querySelector('header.nav');
  const off = (head ? head.offsetHeight : 70) + 18;
  const still = root.classList.contains('a11y-still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const to = b => scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - off), behavior: b });
  to(still ? 'auto' : 'smooth');
  // תמונות ואנימציות שנטענות בדרך מזיזות את הדף: תיקון אחרי שהגלילה נגמרת
  [950, 1700].forEach(ms => setTimeout(() => { const d = el.getBoundingClientRect().top - off; if (Math.abs(d) > 6) to('auto'); }, ms));
  el.classList.remove('ux-hit'); void el.offsetWidth; el.classList.add('ux-hit');
  setTimeout(() => el.classList.remove('ux-hit'), 2600);
  const f = el.matches('details') ? el.querySelector('summary') : el;
  if (f) { if (!f.hasAttribute('tabindex') && !/^(A|BUTTON|SUMMARY|INPUT)$/.test(f.tagName)) f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
}
const pathOf = u => { const p = new URL(u, location.href).pathname.replace(/index\.html$/, ''); return p || '/'; };
function go(d) {
  const here = pathOf(location.href), there = pathOf(d.u);
  close();
  if (here === there) {
    if (d.t2) setTimeout(() => reveal(findTarget(d.t2)), 60); else scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  try {
    if (d.t2) sessionStorage.setItem(JKEY, JSON.stringify(d.t2));
    if (there === '/') sessionStorage.setItem('updosIntro', '1');
  } catch (e) {}
  location.href = d.u;
}
function jumpOnLoad() {
  let t = null;
  try { t = JSON.parse(sessionStorage.getItem(JKEY) || 'null'); sessionStorage.removeItem(JKEY); } catch (e) {}
  if (!t) return;
  const run = () => setTimeout(() => reveal(findTarget(t)), 350);
  if (document.readyState === 'complete') run(); else addEventListener('load', run, { once: true });
}

// ---------- ממשק ----------
const ICON_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
const ICON_THEME = '<svg viewBox="0 0 24 24" aria-hidden="true"><g class="sun"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g><path class="moon" d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z"/></svg>';
const KIND_ICON = {
  'שירות': '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L4 16.8 7.2 20l5.3-5.3a4 4 0 0 0 5.2-5.4l-2.4 2.4-2.6-.6-.6-2.6z"/></svg>',
  'שאלה': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .8-1 1.5v.6M12 16.8v.2"/></svg>',
  'סעיף': '<svg viewBox="0 0 24 24"><path d="M5 5h14M5 10h14M5 15h9M5 20h6"/></svg>',
  'עמוד': '<svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>',
  'צוות': '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/></svg>',
  'פרטים': '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.1-7-11.3A7 7 0 0 1 19 9.7C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.7" r="2.5"/></svg>',
};
const POPULAR = ['החלפת מסך', 'סוללה', 'שעות פתיחה', 'מחשב גיימינג', 'שחזור מידע', 'איפה החנות', 'נזקי מים', 'קונסולות'];

let ov, input, list, status, lastFocus, sel = -1, items = [];
function build() {
  ov = document.createElement('div');
  ov.className = 'uxs'; ov.hidden = true;
  ov.innerHTML = `<div class="uxs-back" data-x></div>
  <div class="uxs-panel" role="dialog" aria-modal="true" aria-label="חיפוש באתר">
    <div class="uxs-bar">${ICON_SEARCH}
      <input id="uxs-in" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="מה תרצו למצוא? מסך, סוללה, שעות פתיחה…" aria-label="חיפוש באתר" role="combobox" aria-expanded="false" aria-controls="uxs-list" aria-autocomplete="list">
      <button type="button" class="uxs-x" data-x aria-label="סגירת החיפוש">Esc</button>
    </div>
    <p class="uxs-status" role="status" aria-live="polite"></p>
    <div class="uxs-body" tabindex="-1"><ul id="uxs-list" class="uxs-list" role="listbox" aria-label="תוצאות חיפוש"></ul></div>
    <div class="uxs-foot"><span><kbd>↑</kbd><kbd>↓</kbd> מעבר</span><span><kbd>Enter</kbd> פתיחה</span><span><kbd>Esc</kbd> סגירה</span></div>
  </div>`;
  document.body.append(ov);
  input = ov.querySelector('input'); list = ov.querySelector('.uxs-list'); status = ov.querySelector('.uxs-status');
  ov.addEventListener('click', e => { if (e.target.closest('[data-x]')) close(); });
  input.addEventListener('input', () => render());
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!items.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; paint();
    } else if (e.key === 'Enter') {
      e.preventDefault(); const el = items[sel >= 0 ? sel : 0]; if (el) el.click();
    }
  });
  ov.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') { // לכידת מיקוד בתוך החלון
      // רק רכיבים שאפשר להגיע אליהם ב-Tab (תוצאות עם tabindex=-1 לא נחשבות), כדי שהמיקוד לא יברח לדף שמאחור
      const f = [...ov.querySelectorAll('input,button,a[href],[tabindex]')].filter(x => x.offsetParent && x.tabIndex >= 0);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === f.length - 1 || i === -1)) { e.preventDefault(); f[0].focus(); }
    }
  });
}
function paint() {
  items.forEach((el, i) => el.setAttribute('aria-selected', i === sel ? 'true' : 'false'));
  if (sel >= 0 && items[sel]) { input.setAttribute('aria-activedescendant', items[sel].id); items[sel].scrollIntoView({ block: 'nearest' }); }
  else input.removeAttribute('aria-activedescendant');
}
function render() {
  const q = input.value.trim();
  sel = -1;
  if (!q) {
    list.innerHTML = '<li class="uxs-pop" role="presentation"><p>חיפושים נפוצים</p><div>' + POPULAR.map(p => `<button type="button">${p}</button>`).join('') + '</div></li>';
    list.querySelectorAll('.uxs-pop button').forEach(b => b.addEventListener('click', () => { input.value = b.textContent; render(); input.focus(); }));
    items = []; status.textContent = ''; input.setAttribute('aria-expanded', 'false'); paint(); return;
  }
  if (!DOCS) { status.textContent = 'טוען…'; loadDocs().then(render).catch(() => { status.textContent = 'החיפוש לא זמין כרגע'; }); return; }
  const res = search(q), ts = terms(q);
  if (!res.length) {
    list.innerHTML = `<li class="uxs-none" role="presentation"><b>לא מצאנו תוצאה ל"${esc(q)}"</b><span>נסו מילה אחרת, או פשוט שאלו אותנו.</span><a class="btn btn-wa" href="https://wa.me/972504228878" target="_blank" rel="noopener">שאלו בוואטסאפ</a></li>`;
    items = []; status.textContent = 'אין תוצאות'; input.setAttribute('aria-expanded', 'false'); paint(); return;
  }
  list.innerHTML = res.map((d, i) => `<li id="uxs-o${i}" role="option" aria-selected="false" tabindex="-1" data-i="${i}">
      <span class="uxs-ic" aria-hidden="true">${KIND_ICON[d.k] || KIND_ICON['סעיף']}</span>
      <span class="uxs-tx"><b>${mark(d.t, ts)}</b><small>${mark(snippet(d, ts), ts)}</small></span>
      <span class="uxs-k">${esc(d.k)}${d.p ? ' · ' + esc(d.p) : ''}</span></li>`).join('');
  items = [...list.querySelectorAll('[role=option]')];
  items.forEach((el, i) => {
    el.addEventListener('click', () => go(res[i]));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(res[i]); } });
    el.addEventListener('mousemove', () => { if (sel !== i) { sel = i; paint(); } });
  });
  sel = 0; paint();
  status.textContent = res.length === 1 ? 'תוצאה אחת' : res.length + ' תוצאות';
  input.setAttribute('aria-expanded', 'true');
}
function open() {
  if (!ov) build();
  lastFocus = document.activeElement;
  ov.hidden = false; root.classList.add('uxs-open');
  requestAnimationFrame(() => ov.classList.add('on'));
  render(); input.focus(); input.select();
  loadDocs().then(() => { if (input.value.trim()) render(); }).catch(() => {});
}
function close() {
  if (!ov || ov.hidden) return;
  ov.classList.remove('on'); root.classList.remove('uxs-open');
  setTimeout(() => { ov.hidden = true; }, 220);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

export function initUx() {
  if (document.getElementById('ux-dock')) return;
  const dock = document.createElement('div');
  dock.id = 'ux-dock'; dock.className = 'ux-dock';
  dock.innerHTML = `<button type="button" id="ux-search" class="ux-b" aria-label="חיפוש באתר (Ctrl+K)" title="חיפוש באתר">${ICON_SEARCH}</button>` +
    `<button type="button" id="ux-theme" class="ux-b ux-t" aria-pressed="false">${ICON_THEME}</button>`;
  document.body.append(dock);
  dock.querySelector('#ux-search').addEventListener('click', open);
  dock.querySelector('#ux-theme').addEventListener('click', () => {
    root.classList.add('theme-swap');
    setTheme(theme() === 'light' ? 'dark' : 'light');
    setTimeout(() => root.classList.remove('theme-swap'), 450);
  });
  setTheme(theme(), false); // בטעינה לא שומרים: נשמר רק כשהמבקר בוחר
  document.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && (k === 'k' || k === 'ל')) { e.preventDefault(); ov && !ov.hidden ? close() : open(); }
    else if (k === '/' && !typing) { e.preventDefault(); open(); }
  });
  jumpOnLoad();
}
