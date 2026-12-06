/* תפריט התאמות תצוגה (נגישות).
   כלי נוחות בלבד: מחליף מחלקות על <html> ושומר את הבחירה בדפדפן.
   לא משנה תוכן, לא מוסיף טקסט חלופי ולא נוגע ב-ARIA של האתר. */
const KEY = 'updos-a11y';
const OPTS = [
  ['t', 'הגדלת טקסט', 'text'],
  ['contrast', 'ניגודיות גבוהה'],
  ['still', 'עצירת אנימציות ותנועה'],
  ['links', 'הדגשת קישורים'],
  ['font', 'גופן פשוט וקריא'],
];
const root = document.documentElement;

export function readA11y() {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
}
export function isStill() { return !!readA11y().still; }

function apply(s) {
  root.classList.toggle('a11y-t1', s.t === 1);
  root.classList.toggle('a11y-t2', s.t === 2);
  ['contrast', 'still', 'links', 'font'].forEach(k => root.classList.toggle('a11y-' + k, !!s[k]));
  if (s.still) document.querySelectorAll('video').forEach(v => { if (!v.closest('dialog')) v.pause(); });
}

export function initA11y() {
  if (document.getElementById('a11y-btn')) return;
  let s = readA11y();
  apply(s);
  const inSub = /\/services\//.test(location.pathname);
  const stmt = (inSub ? '../' : '') + 'accessibility.html';

  const btn = document.createElement('button');
  btn.id = 'a11y-btn'; btn.type = 'button'; btn.className = 'a11y-btn';
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'a11y-panel');
  btn.setAttribute('aria-label', 'תפריט נגישות (Alt+A)');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M4 8.2c2.6.7 5.3 1 8 1s5.4-.3 8-1l.5 1.9c-2.1.6-4.3 1-6.5 1.1v3.4l2 7.4-1.9.5L12 15.6l-2.1 6.9-1.9-.5 2-7.4v-3.4c-2.2-.1-4.4-.5-6.5-1.1z"/></svg>';

  const panel = document.createElement('div');
  panel.id = 'a11y-panel'; panel.className = 'a11y-panel'; panel.hidden = true;
  panel.setAttribute('role', 'region'); panel.setAttribute('aria-labelledby', 'a11y-title');
  panel.innerHTML = '<div class="a11y-head"><h2 id="a11y-title">התאמות נגישות</h2><button type="button" class="a11y-close" aria-label="סגירת תפריט הנגישות">✕</button></div>' +
    '<div class="a11y-list">' + OPTS.map(([k, label]) => `<button type="button" data-k="${k}" aria-pressed="false"><span>${label}</span><i aria-hidden="true"></i></button>`).join('') + '</div>' +
    '<button type="button" class="a11y-reset">איפוס הגדרות</button>' +
    `<a class="a11y-link" href="${stmt}">הצהרת נגישות</a>`;

  document.body.append(btn, panel);
  const list = [...panel.querySelectorAll('[data-k]')];
  const render = () => list.forEach(b => {
    const k = b.dataset.k, on = k === 't' ? s.t > 0 : !!s[k];
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (k === 't') b.querySelector('span').textContent = s.t === 2 ? 'הגדלת טקסט: גדול מאוד' : s.t === 1 ? 'הגדלת טקסט: גדול' : 'הגדלת טקסט';
  });
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} apply(s); render(); };
  list.forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.k;
    if (k === 't') s.t = ((s.t || 0) + 1) % 3; else s[k] = !s[k];
    save();
  }));
  panel.querySelector('.a11y-reset').addEventListener('click', () => { s = {}; save(); });
  const open = o => {
    panel.hidden = !o; btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    if (o) list[0].focus(); else btn.focus();
  };
  btn.addEventListener('click', () => open(panel.hidden));
  panel.querySelector('.a11y-close').addEventListener('click', () => open(false));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) open(false);
    if (e.altKey && e.code === 'KeyA') { e.preventDefault(); open(panel.hidden); }
  });
  document.addEventListener('click', e => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  render();
}
