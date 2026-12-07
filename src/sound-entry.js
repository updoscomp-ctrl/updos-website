import { initSound } from './sound.js';
initSound();
import { initA11y } from './a11y.js';
try { initA11y(); } catch (e) {}
import { initUx } from './ux.js';
try { initUx(); } catch (e) {}

// תפריט החיוג בפס התחתון: נסגר בלחיצה מחוץ לו או ב-Esc
document.querySelectorAll('.mb-call').forEach(d => {
  document.addEventListener('click', e => { if (d.open && !d.contains(e.target)) d.open = false; });
  d.addEventListener('keydown', e => { if (e.key === 'Escape' && d.open) { d.open = false; d.querySelector('summary').focus(); } });
});

import { initBgFx } from './bgfx.js';
// רקע חי: נטען אחרי שהדף מוכן, כדי לא לעכב את הטעינה
(window.requestIdleCallback || (f => setTimeout(f, 300)))(() => { try { initBgFx(); } catch (e) {} });
