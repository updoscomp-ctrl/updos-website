import { initSound } from './sound.js';
initSound();
import { initA11y } from './a11y.js';
try { initA11y(); } catch (e) {}
