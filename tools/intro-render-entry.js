import { playIntro } from '../src/intro.js';
window.__timelines = window.__timelines || {};
window.__timelines.main = playIntro(document.querySelector('.intro-stage'), null, { paused: true, hold: 1.4 });
