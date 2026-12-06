import io
p = 'src/main.js'
s = io.open(p, encoding='utf-8').read()
old = """$('#menu-btn')?.addEventListener('click', () => document.body.classList.toggle('menu-open'));
$$('.nav-links a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));"""
new = """const menuBtn = $('#menu-btn');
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
$$('.nav-links a:not([href^="#"])').forEach(a => a.addEventListener('click', () => setMenu(false)));"""
assert old in s
s = s.replace(old, new)
io.open(p, 'w', encoding='utf-8').write(s)
print('ok')
