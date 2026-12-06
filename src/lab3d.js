import * as THREE from 'three';
import gsap from 'gsap';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/* המעבדה האינטראקטיבית, גרסה 2:
   ארבעה מכשירים מפורטים בתלת־ממד. אפשר לסובב, לפרק, לראות ברנטגן, לראות מפת חום,
   לבחור תקלה ולראות אילו חלקים בודקים, ולעבור פירוק או הרכבה צעד אחר צעד כמו טכנאי.
   כל הטקסטים הם הסבר כללי בלבד: בלי מחירים, בלי זמנים ובלי הבטחות. */

const RED = 0xff1f2d, GOLD = 0xf2c46b, BG = 0x0a0a0d;
const MOBILE = matchMedia('(max-width:820px)').matches;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-still');

// ---------- טקסטורות ----------
let _pcb = null;
function pcbTex() {
  if (_pcb) return _pcb;
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, S, S); g.addColorStop(0, '#0c1812'); g.addColorStop(1, '#08120d'); x.fillStyle = g; x.fillRect(0, 0, S, S);
  // פסים מוליכים עם כיפופים של 45 מעלות
  x.lineCap = 'round';
  for (let i = 0; i < 160; i++) {
    x.strokeStyle = Math.random() < .25 ? 'rgba(242,196,107,.75)' : 'rgba(90,140,105,.55)'; x.lineWidth = Math.random() < .2 ? 4 : 1.6;
    let px = Math.random() * S, py = Math.random() * S; x.beginPath(); x.moveTo(px, py);
    for (let k = 0; k < 4; k++) { const L = 30 + Math.random() * 160, d = Math.floor(Math.random() * 8) * Math.PI / 4; px += Math.cos(d) * L; py += Math.sin(d) * L; x.lineTo(px, py); }
    x.stroke(); x.fillStyle = '#d9b25e'; x.beginPath(); x.arc(px, py, 3.2, 0, 7); x.fill();
  }
  // שבבים עם כיתוב
  const chips = [['UPD-A17', 150, 150], ['LPDDR5', 120, 80], ['PMIC', 90, 90], ['NAND 512', 140, 90], ['RF', 70, 70], ['AUDIO', 80, 60], ['USB-C', 90, 50], ['WIFI 6E', 110, 80]];
  chips.forEach(([t, w, h]) => {
    const px = 40 + Math.random() * (S - w - 80), py = 40 + Math.random() * (S - h - 80);
    x.fillStyle = 'rgba(200,170,90,.85)'; for (let i = 6; i < w; i += 9) { x.fillRect(px + i, py - 5, 4, 5); x.fillRect(px + i, py + h, 4, 5); }
    x.fillStyle = '#141519'; x.fillRect(px, py, w, h); x.strokeStyle = '#2b2d35'; x.lineWidth = 2; x.strokeRect(px + 3, py + 3, w - 6, h - 6);
    x.fillStyle = '#9da1ad'; x.font = `600 ${Math.max(12, Math.min(20, w / 7))}px monospace`; x.textAlign = 'center'; x.fillText(t, px + w / 2, py + h / 2 + 6);
  });
  // רכיבים קטנים וקידוחים
  for (let i = 0; i < 420; i++) { x.fillStyle = Math.random() < .5 ? '#c9a45a' : '#2a2b31'; x.fillRect(Math.random() * S, Math.random() * S, 6, 3); }
  for (let i = 0; i < 260; i++) { x.fillStyle = 'rgba(230,200,120,.9)'; x.beginPath(); x.arc(Math.random() * S, Math.random() * S, 2.4, 0, 7); x.fill(); }
  x.fillStyle = 'rgba(240,240,240,.55)'; x.font = '600 18px monospace'; x.textAlign = 'left';
  ['C214', 'R88', 'U3', 'J1', 'TP12', 'L7', 'Q4', 'FB2'].forEach(t => x.fillText(t, Math.random() * (S - 60), 20 + Math.random() * (S - 20)));
  _pcb = new THREE.CanvasTexture(c); _pcb.colorSpace = THREE.SRGBColorSpace; _pcb.anisotropy = 4; return _pcb;
}
function screenTex() {
  const c = document.createElement('canvas'); c.width = 360; c.height = 760; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#24050a'); g.addColorStop(.55, '#0b0306'); g.addColorStop(1, '#050507'); x.fillStyle = g; x.fillRect(0, 0, 360, 760);
  x.strokeStyle = '#ff1f2d'; x.lineWidth = 16; x.lineCap = 'round'; x.shadowColor = '#ff1f2d'; x.shadowBlur = 34;
  x.beginPath(); x.arc(180, 330, 70, -Math.PI * 0.32, Math.PI * 1.32); x.stroke(); x.beginPath(); x.moveTo(180, 240); x.lineTo(180, 320); x.stroke();
  x.shadowBlur = 0; x.fillStyle = '#fff'; x.font = '800 42px Heebo, sans-serif'; x.textAlign = 'center'; x.fillText('UPDOS', 180, 490);
  x.fillStyle = 'rgba(255,255,255,.55)'; x.font = '500 20px Heebo, sans-serif'; x.fillText('מחשבים וסלולר', 180, 525);
  x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.roundRect(110, 724, 140, 7, 4); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function screenTexL() {
  const c = document.createElement('canvas'); c.width = 800; c.height = 500; const x = c.getContext('2d');
  const g = x.createRadialGradient(400, 230, 20, 400, 250, 520); g.addColorStop(0, '#2a060b'); g.addColorStop(1, '#050507'); x.fillStyle = g; x.fillRect(0, 0, 800, 500);
  x.strokeStyle = '#ff1f2d'; x.lineWidth = 14; x.lineCap = 'round'; x.shadowColor = '#ff1f2d'; x.shadowBlur = 30;
  x.beginPath(); x.arc(400, 200, 58, -Math.PI * 0.32, Math.PI * 1.32); x.stroke(); x.beginPath(); x.moveTo(400, 126); x.lineTo(400, 192); x.stroke();
  x.shadowBlur = 0; x.fillStyle = '#fff'; x.font = '800 46px Heebo, sans-serif'; x.textAlign = 'center'; x.fillText('UPDOS', 400, 335);
  x.fillStyle = 'rgba(255,255,255,.5)'; x.font = '500 22px Heebo, sans-serif'; x.fillText('מחשבים וסלולר', 400, 372);
  x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(0, 470, 800, 30);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function grilleTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#16171c'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#050506';
  for (let i = 8; i < 128; i += 12) for (let j = 8; j < 128; j += 12) { x.beginPath(); x.arc(i, j, 3.4, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// ---------- חומרים ----------
const M = {
  alu: (c = 0x8f939c) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 1, roughness: 0.26, clearcoat: 0.3 }),
  dark: () => new THREE.MeshPhysicalMaterial({ color: 0x17181d, metalness: 0.6, roughness: 0.35, clearcoat: 0.6 }),
  black: () => new THREE.MeshStandardMaterial({ color: 0x0b0b0e, metalness: 0.3, roughness: 0.6 }),
  rubber: () => new THREE.MeshStandardMaterial({ color: 0x111114, metalness: 0, roughness: 0.9 }),
  white: () => new THREE.MeshPhysicalMaterial({ color: 0xeceef2, metalness: 0, roughness: 0.32, clearcoat: 0.8 }),
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0x0c0d12, metalness: 0, roughness: 0.04, clearcoat: 1, reflectivity: 0.7 }),
  tint: () => new THREE.MeshPhysicalMaterial({ color: 0x9fb0c8, metalness: 0, roughness: 0.04, transparent: true, opacity: 0.16, depthWrite: false }),
  copper: () => new THREE.MeshStandardMaterial({ color: 0xc87a45, metalness: 1, roughness: 0.28 }),
  gold: () => new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.22 }),
  steel: () => new THREE.MeshStandardMaterial({ color: 0xa7aab2, metalness: 1, roughness: 0.34 }),
  red: () => new THREE.MeshStandardMaterial({ color: RED, emissive: RED, emissiveIntensity: 0.8 }),
  pcb: () => new THREE.MeshStandardMaterial({ map: pcbTex(), metalness: 0.35, roughness: 0.5 }),
  flex: () => new THREE.MeshStandardMaterial({ color: 0xd9822b, metalness: 0.2, roughness: 0.45 }),
  grille: () => new THREE.MeshStandardMaterial({ map: grilleTex(), metalness: 0.5, roughness: 0.5 }),
  emis: (c, i = 1.4) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i })
};

// ---------- גיאומטריות עזר ----------
const rbox = (w, h, d, r = 0.04, mat) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2)), mat);
const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
const cyl = (r, h, mat, seg = 32) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
function fan(r, mat = M.black(), blades = 9) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.07, 10, 48), M.dark()));
  const hub = cyl(r * 0.28, r * 0.25, M.dark()); hub.rotation.x = Math.PI / 2; g.add(hub);
  const rotor = new THREE.Group();
  for (let i = 0; i < blades; i++) { const b = box(r * 0.75, r * 0.05, r * 0.3, mat); b.position.x = r * 0.48; const piv = new THREE.Group(); b.rotation.x = 0.5; piv.add(b); piv.rotation.z = (i / blades) * Math.PI * 2; rotor.add(piv); }
  g.add(rotor); g.userData.rotor = rotor; return g;
}
// ברגים: axis = הכיוון שהבורג "יוצא" ממנו
function screws(list, r = 0.035, len = 0.06, axis = 'z') {
  const g = new THREE.Group();
  list.forEach(([x, y, z]) => {
    const s = new THREE.Group();
    const head = cyl(r, len * 0.35, M.steel(), 16); head.position.y = len * 0.5; s.add(head);
    const shaft = cyl(r * 0.5, len, M.steel(), 10); s.add(shaft);
    const slot = box(r * 1.5, len * 0.1, r * 0.3, M.black()); slot.position.y = len * 0.68; s.add(slot);
    if (axis === 'z') s.rotation.x = Math.PI / 2; if (axis === '-y') s.rotation.x = Math.PI; if (axis === 'x') s.rotation.z = -Math.PI / 2;
    s.position.set(x, y, z); g.add(s);
  });
  return g;
}
function flexCable(len, w = 0.08, mat = M.flex()) { return box(w, len, 0.006, mat); }

// ---------- צורות מעוגלות, עדשות ומסך נעילה ----------
function rr(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.bezierCurveTo(x + w - r * 0.35, y, x + w, y + r * 0.35, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.bezierCurveTo(x + w, y + h - r * 0.35, x + w - r * 0.35, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.bezierCurveTo(x + r * 0.35, y + h, x, y + h - r * 0.35, x, y + h - r);
  s.lineTo(x, y + r); s.bezierCurveTo(x, y + r * 0.35, x + r * 0.35, y, x + r, y);
  return s;
}
function ext(shape, depth, mat, bevel = 0) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 20 });
  g.translate(0, 0, -depth / 2); g.computeVertexNormals(); return new THREE.Mesh(g, mat);
}
function flat(shape, w, h, mat) {
  const g = new THREE.ShapeGeometry(shape, 20), uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return new THREE.Mesh(g, mat);
}
// עדשת מצלמה: טבעת מתכת, זכוכית כהה עם ציפוי צבעוני, טבעות פנימיות ואישון
function lens(r) {
  const g = new THREE.Group(), face = o => { o.rotation.x = Math.PI / 2; return o; };
  g.add(face(cyl(r * 1.18, 0.04, new THREE.MeshPhysicalMaterial({ color: 0x55555a, metalness: 1, roughness: 0.35 }), 40)));
  const gl = face(cyl(r, 0.046, new THREE.MeshPhysicalMaterial({ color: 0x030306, metalness: 0.2, roughness: 0.04, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 520] }), 40)); g.add(gl);
  [0.72, 0.5].forEach((k, n) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r * k, r * 0.035, 8, 40), new THREE.MeshStandardMaterial({ color: n ? 0x2a2c36 : 0x44465a, metalness: 0.8, roughness: 0.3 })); t.position.z = -0.024; g.add(t); });
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(r * 0.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0x0a0d2a, emissive: 0x1a1f6a, emissiveIntensity: 0.08, roughness: 0.02, clearcoat: 1, iridescence: 1 }));
  pupil.rotation.x = -Math.PI / 2; pupil.position.z = -0.02; g.add(pupil);
  return g;
}
function lockTex() {
  const W = 740, H = 1600, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2b0308'); g.addColorStop(0.5, '#120306'); g.addColorStop(1, '#050507'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  [[160, 1100, 520, 'rgba(255,31,45,.55)'], [620, 520, 420, 'rgba(242,120,40,.28)'], [380, 1500, 600, 'rgba(120,20,60,.4)']].forEach(([cx, cy, r, col]) => { const rg = x.createRadialGradient(cx, cy, 0, cx, cy, r); rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = rg; x.fillRect(0, 0, W, H); });
  x.fillStyle = '#fff'; x.textAlign = 'center';
  const d = new Date(), days = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'], months = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  x.font = '600 44px Heebo, sans-serif'; x.fillStyle = 'rgba(255,255,255,.85)'; x.fillText(`יום ${days[d.getDay()]}, ${d.getDate()} ב${months[d.getMonth()]}`, W / 2, 300);
  x.font = '700 250px Heebo, sans-serif'; x.fillStyle = 'rgba(255,255,255,.95)'; x.fillText(`${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`, W / 2, 540);
  // הודעה
  x.fillStyle = 'rgba(40,40,46,.62)'; x.beginPath(); x.roundRect(40, 1020, W - 80, 150, 36); x.fill();
  x.fillStyle = '#ff1f2d'; x.beginPath(); x.roundRect(W - 140, 1050, 72, 72, 18); x.fill();
  x.strokeStyle = '#fff'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.arc(W - 104, 1090, 20, -Math.PI * 0.3, Math.PI * 1.3); x.stroke(); x.beginPath(); x.moveTo(W - 104, 1062); x.lineTo(W - 104, 1086); x.stroke();
  x.textAlign = 'right'; x.fillStyle = '#fff'; x.font = '700 34px Heebo, sans-serif'; x.fillText('אפדוס מחשבים וסלולר', W - 165, 1080);
  x.fillStyle = 'rgba(255,255,255,.75)'; x.font = '400 31px Heebo, sans-serif'; x.fillText('המכשיר שלך מוכן לאיסוף', W - 165, 1128);
  x.textAlign = 'left'; x.fillStyle = 'rgba(255,255,255,.5)'; x.font = '400 26px Heebo, sans-serif'; x.fillText('עכשיו', 70, 1080);
  // כפתורים תחתונים ופס בית
  [[130, 'flash'], [W - 130, 'cam']].forEach(([cx, k]) => {
    x.fillStyle = 'rgba(30,30,34,.7)'; x.beginPath(); x.arc(cx, 1400, 62, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 6;
    if (k === 'flash') { x.beginPath(); x.roundRect(cx - 14, 1372, 28, 58, 6); x.stroke(); x.beginPath(); x.moveTo(cx - 14, 1392); x.lineTo(cx + 14, 1392); x.stroke(); }
    else { x.beginPath(); x.roundRect(cx - 30, 1380, 60, 42, 8); x.stroke(); x.beginPath(); x.arc(cx, 1401, 11, 0, 7); x.stroke(); }
  });
  x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.roundRect(W / 2 - 120, 1540, 240, 12, 6); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function battTex() {
  const c = document.createElement('canvas'); c.width = 600; c.height = 660; const x = c.getContext('2d');
  x.fillStyle = '#0d0e11'; x.fillRect(0, 0, 600, 660); x.fillStyle = '#e9e9ec'; x.textAlign = 'center';
  x.font = '700 46px sans-serif'; x.fillText('Li-ion Polymer Battery', 300, 250);
  x.font = '500 34px sans-serif'; x.fillStyle = '#b9bac0'; x.fillText('3.87V  ·  Rechargeable', 300, 315);
  x.font = '400 24px monospace'; x.fillText('UPD-616-00XXX', 300, 380);
  x.strokeStyle = '#b9bac0'; x.lineWidth = 3; x.strokeRect(150, 440, 300, 110);
  for (let i = 0; i < 40; i++) { x.fillStyle = i % 2 ? '#0d0e11' : '#d9d9de'; x.fillRect(170 + i * 6.5, 455, i % 3 ? 4 : 2, 80); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------- המכשירים ----------
// add(key, object, explodeVector, info) ; info: t כותרת, what, issues, fix, heat 0..1, outer (מעטפת שנעלמת ברנטגן)
const DEVICES = {
  phone: {
    label: 'טלפון', cam: [2.4, 1.0, 4.4], floor: 0.35,
    build(add) {
      // מידות בהשראת טלפון דגל מודרני: 1.5 × 3.1 × 0.17, מסגרת טיטניום שטוחה
      const W = 1.5, H = 3.1, D = 0.17;
      const ti = new THREE.MeshPhysicalMaterial({ color: 0x4a4a4f, metalness: 1, roughness: 0.42, clearcoat: 0.15, clearcoatRoughness: 0.5 });
      const frame = new THREE.Group();
      const band = rr(W - 0.03, H - 0.03, 0.245); band.holes.push(rr(1.36, 2.96, 0.19));
      frame.add(ext(band, D - 0.03, ti, 0.015));
      const mid = ext(rr(1.38, 2.98, 0.18), 0.012, M.alu(0x6f7178)); mid.position.z = -0.056; frame.add(mid);
      // כפתורים, פסי אנטנה וחורי רמקול
      [[-0.757, 1.02, 0.12], [-0.757, 0.72, 0.24], [-0.757, 0.44, 0.24], [0.757, 0.62, 0.36]].forEach(([x, y, l]) => frame.add(at(rbox(0.03, l, 0.07, 0.015, ti), x, y, 0)));
      [[-0.75, 1.22], [0.75, 1.22], [-0.75, -1.22], [0.75, -1.22], [0.42, 1.548], [-0.42, -1.548]].forEach(([x, y]) => { const a = box(Math.abs(y) > 1.5 ? 0.03 : 0.032, Math.abs(y) > 1.5 ? 0.032 : 0.03, 0.172, new THREE.MeshStandardMaterial({ color: 0x55534f, roughness: 0.7 })); a.position.set(x, y, 0); frame.add(a); });
      for (let i = 0; i < 6; i++) [1, -1].forEach(sd => { const h = cyl(0.016, 0.03, M.black(), 10); h.position.set(sd * (0.3 + i * 0.055), -1.55, 0); frame.add(h); });

      // מסך: זכוכית שחורה, תצוגה עם מסך נעילה, "אי" שחור וחיישני פנים
      const screen = new THREE.Group();
      screen.add(at(ext(rr(1.47, 3.07, 0.23), 0.012, new THREE.MeshPhysicalMaterial({ color: 0x030304, roughness: 0.04, clearcoat: 1, metalness: 0.1 })), 0, 0, 0));
      const lt = lockTex();
      const disp = flat(rr(1.37, 2.97, 0.19), 1.37, 2.97, new THREE.MeshPhysicalMaterial({ map: lt, emissive: 0xffffff, emissiveMap: lt, emissiveIntensity: 0.3, roughness: 0.18, clearcoat: 0.3, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      disp.position.z = 0.0095; screen.add(disp);
      const isl = flat(rr(0.34, 0.1, 0.05), 0.34, 0.1, new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.1, clearcoat: 1 })); isl.position.set(0, 1.335, 0.011); screen.add(isl);
      const td = new THREE.Group(); [[-0.1, 0x111118], [0.0, 0x1a0a2a], [0.1, 0x111118]].forEach(([x, c]) => { const s = cyl(0.028, 0.03, M.emis(c, 0.4), 16); s.rotation.x = Math.PI / 2; s.position.x = x; td.add(s); }); td.add(at(box(0.36, 0.08, 0.02, M.dark()), 0, 0, -0.015)); td.position.set(0, 1.335, -0.022); screen.add(td);
      const sflex = flexCable(0.5, 0.22); sflex.position.set(0.35, 0.1, -0.012); screen.add(sflex);
      screen.position.z = 0.0815;

      // לוח אם כפול (שתי שכבות עם מסגרת ביניהן), מגני מתכת ושבב ראשי
      const board = new THREE.Group();
      const pcbM = new THREE.MeshStandardMaterial({ map: pcbTex(), color: 0x6f7f74, metalness: 0.35, roughness: 0.45 });
      [-0.019, 0.019].forEach(z => board.add(at(ext(rr(0.7, 1.1, 0.06), 0.016, pcbM), 0, 0, z)));
      const inter = rr(0.68, 1.08, 0.05); inter.holes.push(rr(0.6, 1.0, 0.04)); board.add(ext(inter, 0.022, M.gold()));
      [[-0.1, 0.25, 0.36, 0.38], [0.16, -0.2, 0.24, 0.42], [-0.12, -0.3, 0.3, 0.26]].forEach(([x, y, w, h]) => board.add(at(rbox(w, h, 0.025, 0.01, new THREE.MeshStandardMaterial({ color: 0x6d7077, metalness: 1, roughness: 0.48 })), x, y, 0.038)));
      const soc = rbox(0.26, 0.26, 0.03, 0.02, new THREE.MeshPhysicalMaterial({ color: 0x1a1b1f, metalness: 0.4, roughness: 0.25, clearcoat: 1 })); soc.position.set(0.16, 0.3, 0.035); board.add(soc);
      for (let i = 0; i < 22; i++) board.add(at(box(0.02 + Math.random() * 0.03, 0.012, 0.012, Math.random() < 0.5 ? M.gold() : M.dark()), -0.3 + Math.random() * 0.6, -0.5 + Math.random() * 1.0, 0.034));
      board.add(at(flexCable(0.4, 0.09), 0.3, -0.6, 0.03));
      board.position.set(-0.27, 0.86, 0.012);

      // סוללה גדולה עם תווית ופסי הדבקה
      const battery = new THREE.Group();
      battery.add(ext(rr(1.18, 1.3, 0.06), 0.052, new THREE.MeshPhysicalMaterial({ color: 0x15161a, metalness: 0.55, roughness: 0.28, clearcoat: 1 }), 0.006));
      const lab = flat(rr(1.0, 1.1, 0.04), 1.0, 1.1, new THREE.MeshStandardMaterial({ map: battTex(), roughness: 0.6 })); lab.position.z = 0.037; battery.add(lab);
      [-0.3, 0, 0.3].forEach(x => battery.add(at(box(0.12, 0.25, 0.004, new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.9 })), x, -0.72, 0.03)));
      battery.add(at(box(0.3, 0.14, 0.02, M.gold()), 0.42, 0.68, 0.02));
      battery.position.set(0, -0.48, 0.004);

      // מצלמות: בליטת זכוכית עם שלוש עדשות, פלאש וחיישן עומק, ומודולים פנימיים
      const cam = new THREE.Group();
      const plate = ext(rr(0.68, 0.68, 0.17), 0.035, new THREE.MeshPhysicalMaterial({ color: 0x2c2d31, roughness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.3 })); plate.position.z = -0.104; cam.add(plate);
      [[0.14, 0.15], [0.14, -0.15], [-0.14, 0]].forEach(([x, y]) => { const l = lens(0.105); l.position.set(x, y, -0.122); cam.add(l); const mod = rbox(0.23, 0.23, 0.1, 0.02, M.dark()); mod.position.set(x, y, -0.04); cam.add(mod); });
      const fl = cyl(0.035, 0.012, M.emis(0xfff0d0, 0.25), 20); fl.rotation.x = Math.PI / 2; fl.position.set(-0.17, 0.22, -0.123); cam.add(fl);
      const lidar = cyl(0.03, 0.012, new THREE.MeshPhysicalMaterial({ color: 0x050507, roughness: 0.05, clearcoat: 1 }), 20); lidar.rotation.x = Math.PI / 2; lidar.position.set(-0.17, -0.22, -0.123); cam.add(lidar);
      const mic = cyl(0.01, 0.01, M.black(), 10); mic.rotation.x = Math.PI / 2; mic.position.set(-0.06, 0.25, -0.123); cam.add(mic);
      cam.position.set(0.38, 1.1, 0);

      // שקע USB-C, מנוע רטט ורמקול
      const port = new THREE.Group(); port.add(ext(rr(0.24, 0.07, 0.034), 0.09, new THREE.MeshStandardMaterial({ color: 0x0d0d10, metalness: 0.6, roughness: 0.3 })));
      port.children[0].rotation.x = Math.PI / 2; port.add(at(box(0.15, 0.012, 0.06, M.gold()), 0, 0, 0)); port.add(at(flexCable(0.28, 0.3), 0, 0.17, 0.02)); port.position.set(0, -1.5, 0);
      const audio = new THREE.Group();
      const taptic = rbox(0.48, 0.16, 0.055, 0.02, M.steel()); taptic.position.set(-0.36, 0, 0); audio.add(taptic);
      const spk = rbox(0.4, 0.18, 0.055, 0.02, M.grille()); spk.position.set(0.34, 0, 0); audio.add(spk);
      audio.position.set(0, -1.31, 0.005);
      const sim = new THREE.Group(); sim.add(rbox(0.025, 0.42, 0.1, 0.012, ti)); sim.add(at(box(0.005, 0.3, 0.08, M.gold()), 0.012, 0, 0)); sim.position.set(0.757, 0.15, 0);
      // טעינה אלחוטית: סליל נחושת וטבעת מגנטים
      const coil = new THREE.Group();
      for (let i = 0; i < 7; i++) coil.add(new THREE.Mesh(new THREE.TorusGeometry(0.16 + i * 0.04, 0.007, 6, 64), M.copper()));
      for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const m = box(0.08, 0.045, 0.014, M.dark()); m.position.set(Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0); m.rotation.z = a; coil.add(m); }
      coil.position.set(0, -0.35, -0.068);
      const back = ext(rr(1.47, 3.07, 0.235), 0.012, new THREE.MeshPhysicalMaterial({ color: 0x232428, roughness: 0.68, metalness: 0.05, clearcoat: 0.12, clearcoatRoughness: 0.8 })); back.position.z = -0.0815;
      const sc = screws([[-0.14, -1.565, 0], [0.14, -1.565, 0]], 0.022, 0.06, '-y');

      add('screws', sc, [0, -1.1, 0], { t: 'ברגים תחתונים', what: 'שני ברגים קטנים ליד שקע הטעינה שמחזיקים את המסך סגור. ברוב הדגמים הם בעלי ראש מיוחד.', issues: 'בורג שהוחלף בבורג ארוך מדי עלול לפגוע בלוח.', fix: 'עובדים עם מברגים מתאימים ומחזירים כל בורג בדיוק למקום שלו.', heat: 0.1 });
      add('screen', screen, [-1.9, 0.25, 0.9], { t: 'מסך ותצוגה', what: 'זכוכית, שכבת מגע ותצוגת OLED שמחוברות יחד, עם חיישני הפנים והמצלמה הקדמית בחלק העליון.', issues: 'סדקים, כתמים שחורים, קווים, מגע שלא מגיב.', fix: 'מחליפים מסך ומוודאים שהמגע, הבהירות, זיהוי הפנים והחיישנים עובדים.', heat: 0.35, outer: true });
      add('board', board, [0, 0.25, 0.95], { t: 'לוח אם', what: 'המוח של הטלפון: לוח כפול בשתי שכבות, עם מעבד, זיכרון, אחסון ושבבי תקשורת מתחת למגני מתכת.', issues: 'נזקי מים, קצר אחרי נפילה, מכשיר שלא נדלק.', fix: 'אבחון במיקרוסקופ, ניקוי נזקי מים ושחזור מידע כשאפשר.', heat: 1 });
      add('battery', battery, [0, -0.2, 0.65], { t: 'סוללה', what: 'סוללת ליתיום גדולה שמודבקת בפסי הדבקה נשלפים, ומאבדת קיבולת עם הזמן והטעינות.', issues: 'מתרוקנת מהר, נכבה באחוזים גבוהים, סוללה נפוחה.', fix: 'מחליפים סוללה ובודקים את מצב הטעינה של המכשיר.', heat: 0.55 });
      add('camera', cam, [0.35, 0.35, -1.0], { t: 'מצלמות', what: 'שלוש מצלמות אחוריות עם עדשות, מייצב וחיישן, פלאש וחיישן עומק, מתחת לזכוכית מגן.', issues: 'תמונה מטושטשת, עדשה שבורה, מצלמה שלא נפתחת או רועדת.', fix: 'החלפת זכוכית עדשה או מודול מצלמה.', heat: 0.3 });
      add('audio', audio, [0, -0.45, 0.6], { t: 'רמקול ומנוע רטט', what: 'הרמקול התחתון ומנוע הרטט שנותן את התחושה במגע ובהתראות.', issues: 'קול חלש או צורם, רטט שלא עובד, אחרי מים.', fix: 'ניקוי רשתות, בדיקה והחלפת רמקול או מנוע רטט.', heat: 0.2 });
      add('port', port, [0, -0.9, 0], { t: 'שקע טעינה ומיקרופון', what: 'שקע USB-C שדרכו נטען המכשיר ועובר מידע, ולצידו המיקרופון הראשי.', issues: 'טוען רק בזווית, לא נטען, לא שומעים אותי בשיחה.', fix: 'ניקוי מקצועי או החלפת שקע טעינה.', heat: 0.35 });
      add('sim', sim, [0.9, 0, 0], { t: 'מגש SIM', what: 'המגש שמחזיק את כרטיס הסים.', issues: 'אין קליטה, "אין SIM", מגש תקוע.', fix: 'בדיקת המגש והקורא, ניקוי או החלפה.', heat: 0.15 });
      add('coil', coil, [0, 0, -0.6], { t: 'טעינה אלחוטית ומגנטים', what: 'סליל נחושת וטבעת מגנטים שמאפשרים טעינה בלי כבל ומחזיקים אביזרים מגנטיים.', issues: 'לא נטען על משטח אלחוטי אחרי נפילה.', fix: 'בדיקת הסליל והחיבור שלו, החלפה כשצריך.', heat: 0.5 });
      add('back', back, [1.9, -0.25, -0.9], { t: 'גב זכוכית', what: 'גב זכוכית מט שמגן על החלקים הפנימיים.', issues: 'גב סדוק אחרי נפילה.', fix: 'החלפת גב, ומגנים או כיסויים להגנה.', heat: 0.2, outer: true });
      add(null, frame, null, { outer: true, heat: 0.25 });
    },
    symptoms: [
      { t: 'לא נטען / רק בזווית', p: ['port', 'battery', 'board'], c: 'מתחילים בניקוי השקע ובבדיקה עם כבל ומטען תקינים. אם זה לא עוזר, בודקים את השקע, את הסוללה ואת מעגל הטעינה בלוח.' },
      { t: 'הסוללה נגמרת מהר', p: ['battery', 'board'], c: 'בודקים את מצב הסוללה ואילו אפליקציות צורכות הכי הרבה. סוללה שחוקה מחליפים.' },
      { t: 'מסך שבור או מגע לא עובד', p: ['screen'], c: 'בודקים שהלוח והחיישנים תקינים, ומחליפים מסך ומחברים בזהירות את הכבלים.' },
      { t: 'נפל למים', p: ['board', 'battery', 'port', 'audio'], c: 'לא מטעינים ולא מדליקים. פותחים, מנקים את הלוח מקורוזיה ובודקים כל רכיב. כמה שמהר יותר, הסיכוי טוב יותר.' },
      { t: 'לא שומעים אותי / אותם', p: ['port', 'audio', 'board'], c: 'בודקים את המיקרופון שליד השקע ואת הרמקול, מנקים רשתות ובודקים חיבורים.' },
      { t: 'מצלמה מטושטשת', p: ['camera', 'back'], c: 'בודקים את זכוכית העדשה ואת מודול המצלמה, ומחליפים את מה שפגוע.' },
      { t: 'מתחמם מאוד', p: ['board', 'battery', 'coil'], c: 'בודקים סוללה, טעינה ותהליכים ברקע. חום חריג יכול להעיד על תקלה בלוח.' },
      { t: 'לא נדלק', p: ['battery', 'board', 'screen'], c: 'בודקים טעינה, סוללה ומסך (לפעמים המכשיר דולק והמסך לא). אחר כך בודקים את הלוח.' }
    ],
    tour: { kind: 'teardown', t: 'פירוק כמו טכנאי', steps: [
      { p: ['screws'], d: 'מכבים את המכשיר ומוציאים את שני הברגים שליד שקע הטעינה.' },
      { p: ['screen'], d: 'מחממים את שולי המסך כדי לרכך את הדבק, ומפרידים אותו בעדינות עם פטמת יניקה וכלי פלסטיק.' },
      { p: ['battery'], d: 'הדבר הראשון בפנים: מנתקים את מחבר הסוללה, כדי לעבוד בלי מתח על הלוח.' },
      { p: ['audio'], d: 'מוציאים את הרמקול ומנוע הרטט.' },
      { p: ['camera'], d: 'משחררים את מודול המצלמות.' },
      { p: ['board', 'sim'], d: 'מוציאים את לוח האם. כאן עושים אבחון במיקרוסקופ, ניקוי נזקי מים ועבודות הלחמה.' },
      { p: ['port', 'coil', 'back'], d: 'בסוף נשארים שקע הטעינה, סליל הטעינה האלחוטית והגב. מרכיבים חזרה בסדר הפוך ובודקים כל פונקציה.' }
    ] }
  },

  laptop: {
    label: 'מחשב נייד', cam: [3.2, 2.6, 4.4], floor: 1.5,
    build(add) {
      const base = rbox(3.2, 0.12, 2.2, 0.05, M.alu()); base.position.y = -0.06;
      const bottom = new THREE.Group(); bottom.add(rbox(3.2, 0.04, 2.2, 0.04, M.alu(0x7d8189)));
      for (let i = 0; i < 18; i++) { const v = box(0.04, 0.01, 0.42, M.black()); v.position.set(-1.0 + i * 0.07, -0.022, -0.5); bottom.add(v); }
      [[-1.3, 0.85], [1.3, 0.85], [-1.3, -0.85], [1.3, -0.85]].forEach(([x, z]) => { const f = cyl(0.09, 0.03, M.rubber(), 16); f.position.set(x, -0.03, z); bottom.add(f); });
      bottom.position.y = -0.15;
      const lid = new THREE.Group(); const lidBox = rbox(3.2, 0.08, 2.1, 0.05, M.alu()); lidBox.position.z = -1.05; lid.add(lidBox);
      const lt = screenTexL(); const disp = new THREE.Mesh(new THREE.PlaneGeometry(2.95, 1.85), new THREE.MeshStandardMaterial({ map: lt, emissive: 0xffffff, emissiveMap: lt, emissiveIntensity: 0.6, roughness: 0.15 })); disp.rotation.x = -Math.PI / 2; disp.position.set(0, 0.042, -1.05); lid.add(disp);
      const hinge = cyl(0.06, 2.4, M.dark(), 16); hinge.rotation.z = Math.PI / 2; lid.add(hinge);
      lid.position.set(0, 0.02, -1.08); lid.rotation.x = 1.3;
      const kb = new THREE.Group(); kb.add(box(2.9, 0.03, 1.0, M.dark()));
      for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) { const k = rbox(0.19, 0.03, 0.15, 0.02, M.black()); k.position.set(-1.32 + c * 0.22, 0.03, -0.38 + r * 0.19); kb.add(k); }
      const pad = rbox(1.0, 0.012, 0.62, 0.04, M.dark()); pad.position.set(0, 0.012, 0.85); kb.add(pad);
      kb.position.set(0, 0.03, -0.45);
      const board = box(2.6, 0.03, 1.2, M.pcb()); board.position.set(0, -0.04, -0.3);
      const ssd = box(0.8, 0.03, 0.22, M.pcb()); const ssdl = box(0.5, 0.005, 0.18, M.dark()); ssdl.position.y = 0.018; ssd.add(ssdl); ssd.position.set(0.7, -0.01, 0.0);
      const ram = new THREE.Group(); [0, 0.2].forEach(z => { const s = box(0.9, 0.03, 0.17, M.pcb()); s.position.z = z; const ch = box(0.7, 0.01, 0.12, M.gold()); ch.position.y = 0.02; s.add(ch); ram.add(s); }); ram.position.set(-0.6, -0.01, -0.05);
      const wifi = new THREE.Group(); wifi.add(box(0.3, 0.02, 0.22, M.pcb())); [-0.06, 0.06].forEach(x => { const a = cyl(0.02, 0.02, M.gold(), 10); a.position.set(x, 0.02, 0.06); wifi.add(a); }); wifi.position.set(1.25, -0.01, -0.45);
      const cool = new THREE.Group(); const f = fan(0.32); f.rotation.x = -Math.PI / 2; cool.add(f);
      [0, 0.12].forEach(z => { const pipe = box(1.5, 0.035, 0.07, M.copper()); pipe.position.set(0.75, 0.0, z - 0.06); cool.add(pipe); });
      const plate = box(0.4, 0.02, 0.4, M.copper()); plate.position.set(1.1, -0.01, 0); cool.add(plate);
      cool.position.set(-0.95, 0.03, -0.6);
      const batt = new THREE.Group(); [-0.9, 0, 0.9].forEach(x => batt.add(at(rbox(0.85, 0.06, 0.55, 0.03, M.dark()), x, 0, 0))); batt.position.set(0, -0.07, 0.62);
      const spk = new THREE.Group(); [-1.4, 1.4].forEach(x => spk.add(at(rbox(0.25, 0.05, 0.5, 0.02, M.grille()), x, 0, 0))); spk.position.set(0, -0.05, 0.55);
      const sc = screws([[-1.45, -0.18, 0.95], [1.45, -0.18, 0.95], [-1.45, -0.18, -0.95], [1.45, -0.18, -0.95], [0, -0.18, -0.95], [-0.7, -0.18, 0.95], [0.7, -0.18, 0.95]], 0.04, 0.07, '-y');
      add('screws', sc, [0, -2.0, 0], { t: 'ברגי המכסה', what: 'ברגים קטנים שמחזיקים את המכסה התחתון, לפעמים באורכים שונים.', issues: 'בורג חסר גורם לרעשים ולמכסה שמתרומם.', fix: 'מסמנים כל בורג במקום שלו ומחזירים בדיוק.', heat: 0.1 });
      add('bottom', bottom, [0, -1.4, 0], { t: 'מכסה תחתון', what: 'הפאנל שמגן על הרכיבים, עם פתחי אוורור ורגליות גומי.', issues: 'פתחי אוורור סתומים באבק, רגליות שנפלו.', fix: 'פתיחה בטוחה, ניקוי אבק והחלפת רגליות.', heat: 0.25, outer: true });
      add('keyboard', kb, [0, 1.6, 0], { t: 'מקלדת ומשטח מגע', what: 'מקלדת ומשטח מגע שמחוברים ללוח בכבלים שטוחים.', issues: 'מקשים שלא עובדים, נוזל שנשפך על המקלדת.', fix: 'ניקוי והחלפת מקלדת.', heat: 0.25, outer: true });
      add('ssd', ssd, [1.0, 0.95, 0.4], { t: 'כונן SSD', what: 'האחסון שעליו יושבים מערכת ההפעלה והקבצים.', issues: 'מחשב איטי (במיוחד עם דיסק ישן), שגיאות אתחול.', fix: 'שדרוג ל־SSD מהיר והעברת כל המידע.', heat: 0.55 });
      add('ram', ram, [-0.6, 0.95, 0.5], { t: 'זיכרון RAM', what: 'זיכרון עבודה שמאפשר להריץ כמה תוכנות יחד.', issues: 'תקיעות כשפותחים הרבה לשוניות או תוכנות.', fix: 'בודקים התאמה ומשדרגים זיכרון כשאפשר.', heat: 0.5 });
      add('wifi', wifi, [0.8, 0.9, -0.2], { t: 'כרטיס רשת אלחוטית', what: 'הכרטיס שאחראי על WiFi ו־Bluetooth, עם כבלי אנטנה.', issues: 'WiFi שמתנתק או לא מופיע, קליטה חלשה.', fix: 'בדיקת כבלי אנטנה, דרייברים והחלפת כרטיס.', heat: 0.45 });
      add('cooling', cool, [-0.8, 1.15, -0.5], { t: 'מאוורר וצינורות חום', what: 'מאוורר וצינורות נחושת שמוציאים את החום מהמעבד ומכרטיס המסך.', issues: 'רעש, התחממות, כיבוי פתאומי.', fix: 'ניקוי אבק והחלפת משחה תרמית.', heat: 1 });
      add('battery', batt, [0, 0.55, 1.15], { t: 'סוללה', what: 'סוללת ליתיום מובנית, בכמה תאים.', issues: 'המחשב לא מחזיק בלי מטען, סוללה נפוחה שמרימה את המשטח.', fix: 'החלפת סוללה מתאימה לדגם.', heat: 0.4 });
      add('speakers', spk, [0, 0.45, 0.9], { t: 'רמקולים', what: 'שני רמקולים קטנים בצדדים.', issues: 'קול חלש, צרימות, צד אחד שלא עובד.', fix: 'בדיקת חיבורים והחלפת רמקולים.', heat: 0.2 });
      add('screen', lid, [0, 0.35, -1.0], { t: 'מסך וצירים', what: 'המסך, הכבל שעובר בציר והצירים שמחזיקים אותו.', issues: 'מסך שבור, הבהובים, ציר שבור או קשה.', fix: 'החלפת מסך, כבל מסך או צירים.', heat: 0.3 });
      add('board', board, [0, 0.3, 0], { t: 'לוח אם', what: 'מעבד, בקרים ומעגלי טעינה, הכול על לוח אחד.', issues: 'לא נדלק, לא נטען, תקלות אחרי נוזלים.', fix: 'אבחון ותיקון ברמת הלוח.', heat: 0.85 });
      add(null, base, null, { outer: true, heat: 0.3 });
    },
    symptoms: [
      { t: 'איטי מאוד', p: ['ssd', 'ram', 'cooling'], c: 'בודקים את מצב הכונן ואת הזיכרון. ברוב המחשבים הישנים מעבר ל־SSD ותוספת זיכרון עושים את ההבדל הכי גדול.' },
      { t: 'מתחמם ונכבה', p: ['cooling', 'board', 'bottom'], c: 'פותחים, מנקים אבק מהמאוורר ומפתחי האוורור ומחליפים משחה תרמית.' },
      { t: 'לא נדלק', p: ['battery', 'board', 'screen'], c: 'בודקים מטען, סוללה ומסך, ואחר כך את מעגל הטעינה בלוח.' },
      { t: 'מסך שחור או מהבהב', p: ['screen', 'board'], c: 'בודקים עם מסך חיצוני כדי להבין אם הבעיה במסך, בכבל או בלוח.' },
      { t: 'נשפך משהו על המקלדת', p: ['keyboard', 'board', 'battery'], c: 'מכבים מיד ומנתקים מטען. פותחים, מנתקים סוללה ומנקים את הלוח לפני שנוצרת קורוזיה.' },
      { t: 'לא מחזיק סוללה', p: ['battery'], c: 'בודקים את בריאות הסוללה ומחליפים בסוללה מתאימה לדגם.' },
      { t: 'אין WiFi', p: ['wifi', 'board'], c: 'בודקים דרייברים, כבלי אנטנה ואת כרטיס הרשת.' }
    ],
    tour: { kind: 'teardown', t: 'פירוק כמו טכנאי', steps: [
      { p: ['screws'], d: 'מכבים לגמרי ומוציאים את ברגי המכסה התחתון. מסמנים איפה היה כל בורג.' },
      { p: ['bottom'], d: 'מרימים את המכסה התחתון בעזרת כלי פלסטיק, בלי לשבור תפסים.' },
      { p: ['battery'], d: 'מנתקים את הסוללה לפני כל עבודה בפנים.' },
      { p: ['ssd', 'ram', 'wifi'], d: 'כאן נמצאים רכיבי השדרוג: כונן SSD, זיכרון וכרטיס הרשת.' },
      { p: ['cooling'], d: 'מוציאים את מערך הקירור, מנקים אבק ומחליפים משחה תרמית על המעבד.' },
      { p: ['speakers', 'board'], d: 'מוציאים רמקולים ולוח אם כשצריך תיקון ברמת הלוח.' },
      { p: ['keyboard', 'screen'], d: 'בסוף נשארים המקלדת והמסך. מרכיבים חזרה ובודקים חום, סוללה, מסך ומקלדת.' }
    ] }
  },

  pc: {
    label: 'מחשב גיימינג', cam: [4.2, 2.2, 4.6], floor: 0.6,
    build(add) {
      const caseG = new THREE.Group();
      const back = box(0.06, 3.6, 3.6, M.dark()); back.position.x = -1.0; caseG.add(back);
      [[0, 1.8, 0, 2.0, 0.05, 3.6], [0, -1.8, 0, 2.0, 0.05, 3.6], [0, 0, -1.8, 2.0, 3.6, 0.05]].forEach(([x, y, z, w, h, d]) => caseG.add(at(box(w, h, d, M.dark()), x, y, z)));
      const shroud = box(1.9, 0.08, 3.5, M.dark()); shroud.position.set(0, -1.0, 0); caseG.add(shroud);
      const rgb = box(0.02, 3.5, 0.03, M.emis(RED, 2.2)); rgb.position.set(0.98, 0, 1.78); caseG.add(rgb);
      const glass = box(0.02, 3.55, 3.55, M.tint()); glass.position.x = 1.0;
      const board = new THREE.Group(); board.add(box(0.04, 2.8, 2.4, M.pcb()));
      const vrm = box(0.12, 0.25, 1.2, M.alu(0x55585f)); vrm.position.set(0.08, 1.15, -0.1); board.add(vrm);
      const io = box(0.14, 0.9, 0.3, M.alu(0x3a3c42)); io.position.set(0.09, 0.8, -1.1); board.add(io);
      board.position.set(-0.92, 0.25, -0.35);
      const gpu = new THREE.Group(); gpu.add(rbox(0.5, 0.42, 2.3, 0.04, M.dark()));
      [-0.65, 0.05, 0.75].forEach(z => { const f = fan(0.2, M.black(), 7); f.rotation.x = Math.PI / 2; f.position.set(0, -0.22, z); gpu.add(f); });
      gpu.add(at(box(0.51, 0.03, 1.8, M.emis(0x7a5cff, 2)), 0, 0.2, 0));
      gpu.add(at(box(0.45, 0.1, 2.2, M.alu(0x6a6d75)), 0, 0.26, 0));
      gpu.position.set(-0.55, -0.35, -0.2);
      const cpu = new THREE.Group(); const block = cyl(0.36, 0.18, M.alu()); block.rotation.z = Math.PI / 2; cpu.add(block); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 8, 40), M.emis(RED, 2.4)); ring.rotation.y = Math.PI / 2; ring.position.x = 0.1; cpu.add(ring);
      [-0.15, 0.15].forEach(z => { const tube = cyl(0.04, 1.6, M.rubber(), 12); tube.position.set(0.05, 0.75, z); cpu.add(tube); });
      cpu.position.set(-0.78, 0.85, -0.3);
      const rad = new THREE.Group(); rad.add(box(1.7, 0.12, 0.5, M.dark())); [-0.45, 0.45].forEach(x => { const f = fan(0.2, M.black(), 7); f.rotation.x = Math.PI / 2; f.position.set(x, -0.1, 0); rad.add(f); }); rad.position.set(0, 1.65, -0.3);
      const ram = new THREE.Group(); [0, 0.14, 0.28, 0.42].forEach(z => { const s = box(0.3, 1.0, 0.04, M.dark()); s.position.z = z; s.add(at(box(0.31, 0.06, 0.045, M.emis(z % 0.28 === 0 ? GOLD : RED, 2.2)), 0, 0.5, 0)); ram.add(s); });
      ram.position.set(-0.75, 0.85, 0.35);
      const psu = new THREE.Group(); psu.add(rbox(1.6, 0.7, 1.4, 0.05, M.black())); const pf = fan(0.25, M.black(), 9); pf.rotation.x = Math.PI / 2; pf.position.set(0, 0.36, 0); psu.add(pf); psu.position.set(-0.1, -1.4, -0.95);
      const nvme = new THREE.Group(); nvme.add(box(0.03, 0.18, 0.7, M.pcb())); nvme.add(at(box(0.04, 0.16, 0.6, M.alu(0x4a4d55)), 0.03, 0, 0)); nvme.position.set(-0.86, 0.0, 0.5);
      const fans = new THREE.Group(); [0.9, -0.1].forEach(y => { const f = fan(0.42, M.emis(0x3a2a66, 0.8), 9); f.rotation.y = Math.PI / 2; f.position.set(0, y, 0); fans.add(f); }); fans.position.set(-0.1, 0.2, 1.74); fans.rotation.y = Math.PI / 2;
      add('glass', glass, [1.8, 0, 0], { t: 'דופן זכוכית', what: 'דופן זכוכית מחוסמת שמראה את הרכיבים.', issues: 'שריטות, סדקים, ברגים חסרים.', fix: 'פירוק והחלפת דופן.', heat: 0.1, outer: true });
      add('board', board, [-0.6, 0, 0], { t: 'לוח אם', what: 'מחבר את כל הרכיבים יחד, עם מייצבי מתח למעבד ופאנל חיבורים.', issues: 'יציאות שלא עובדות, בעיות אתחול.', fix: 'הרכבה מסודרת, עדכוני BIOS וסידור כבלים.', heat: 0.5 });
      add('cpu', cpu, [1.4, 0.7, 0], { t: 'מעבד וקירור', what: 'המעבד והקירור שלו: כאן קירור נוזלי עם משאבה וצינורות לרדיאטור.', issues: 'התחממות, נפילות ביצועים, כיבויים.', fix: 'בחירת קירור נכון, משחה תרמית והגדרות BIOS.', heat: 0.95 });
      add('rad', rad, [0.4, 1.1, 0], { t: 'רדיאטור', what: 'הרדיאטור והמאווררים שמוציאים את החום של הקירור הנוזלי.', issues: 'רעש, אבק בין הצלעות, משאבה חלשה.', fix: 'ניקוי, בדיקת זרימה והגדרת עקומת מאווררים.', heat: 0.7 });
      add('ram', ram, [1.3, 0.5, 0.6], { t: 'זיכרון RAM', what: 'זיכרון מהיר עם תאורה, בערוץ כפול.', issues: 'מסך כחול, מחשב שלא עולה אחרי שדרוג.', fix: 'התאמה ללוח, הפעלת פרופיל מהירות ובדיקות יציבות.', heat: 0.45 });
      add('nvme', nvme, [1.6, 0, 0.6], { t: 'כונן NVMe', what: 'כונן SSD מהיר שמותקן ישירות על הלוח, מתחת לצלעון קירור.', issues: 'זמני טעינה ארוכים, מקום שנגמר.', fix: 'שדרוג אחסון, התקנת Windows והעברת מידע.', heat: 0.6 });
      add('gpu', gpu, [1.6, -0.3, 0.2], { t: 'כרטיס מסך', what: 'מעבד גרפי שמריץ משחקים, עריכת וידאו ובינה מלאכותית.', issues: 'קריסות במשחקים, ארטיפקטים, מאווררים רועשים.', fix: 'התקנה, החלפת משחה תרמית ושדרוג לכרטיס מתאים.', heat: 1 });
      add('psu', psu, [0.9, -0.8, 0], { t: 'ספק כוח', what: 'מספק חשמל יציב לכל הרכיבים.', issues: 'כיבויים בעומס, ריח שרוף, מחשב שלא נדלק.', fix: 'חישוב הספק נכון והחלפה לספק איכותי.', heat: 0.6 });
      add('fans', fans, [0, 0, 1.2], { t: 'מאווררים וזרימת אוויר', what: 'מכניסים אוויר קר מקדימה ומוציאים אוויר חם.', issues: 'רעש, אבק, טמפרטורות גבוהות.', fix: 'תכנון זרימת אוויר, ניקוי והגדרת עקומות מאווררים.', heat: 0.15 });
      add(null, caseG, null, { outer: true, heat: 0.15 });
    },
    symptoms: [
      { t: 'FPS נמוך / תקיעות', p: ['gpu', 'cpu', 'ram'], c: 'בודקים טמפרטורות, דרייברים ושהזיכרון רץ במהירות הנכונה. אחר כך מתאימים שדרוג למשחקים שלכם.' },
      { t: 'רעש ומאווררים חזקים', p: ['fans', 'rad', 'gpu', 'psu'], c: 'מנקים אבק, בודקים מאווררים ומגדירים עקומות שקטות.' },
      { t: 'נכבה בעומס', p: ['psu', 'cpu', 'gpu'], c: 'בודקים טמפרטורות והספק. ספק חלש או קירור לא מספיק הם החשודים הראשונים.' },
      { t: 'מסך כחול', p: ['ram', 'nvme', 'board'], c: 'מריצים בדיקת זיכרון וכונן ובודקים דרייברים ועדכוני BIOS.' },
      { t: 'לא עולה / אין תמונה', p: ['psu', 'board', 'ram', 'gpu'], c: 'בודקים חיבורי חשמל, זיכרון וכרטיס מסך אחד אחד עד שמוצאים את התקלה.' },
      { t: 'טעינות ארוכות', p: ['nvme'], c: 'שדרוג לכונן NVMe מהיר והעברת המערכת.' }
    ],
    tour: { kind: 'build', t: 'הרכבה צעד אחר צעד', steps: [
      { p: ['board'], d: 'מתקינים את לוח האם במארז על הספייסרים, אחרי שבחרנו רכיבים שמתאימים זה לזה.' },
      { p: ['cpu'], d: 'מתקינים מעבד בזהירות, שמים משחה תרמית ומחברים את הקירור.' },
      { p: ['ram'], d: 'זיכרון בערוץ כפול, בחריצים שהיצרן ממליץ עליהם.' },
      { p: ['nvme'], d: 'כונן NVMe ישירות על הלוח, מתחת לצלעון הקירור.' },
      { p: ['gpu'], d: 'כרטיס המסך בחריץ הראשי, עם כבלי חשמל מלאים.' },
      { p: ['psu'], d: 'ספק כוח עם הספק נכון, וסידור כבלים מאחורי הלוח.' },
      { p: ['rad', 'fans'], d: 'רדיאטור ומאווררים: אוויר נכנס מקדימה ויוצא מלמעלה ומאחור.' },
      { p: ['glass'], d: 'סוגרים, מתקינים Windows ודרייברים, ומריצים בדיקות עומס וטמפרטורות.' }
    ] }
  },

  console: {
    label: 'קונסולה', cam: [3.4, 1.8, 4.0], floor: 0.45,
    build(add) {
      const body = new THREE.Group();
      const core = rbox(0.5, 3.0, 2.2, 0.08, M.black()); core.position.x = -0.2; body.add(core);
      const mb = box(0.03, 2.6, 2.0, M.pcb()); mb.position.set(0.07, 0, 0); body.add(mb);
      const shell = (s) => { const p = rbox(0.12, 3.3, 2.4, 0.1, M.white()); p.position.x = s * 0.52; return p; };
      const left = shell(-1), right = shell(1);
      const light = box(0.02, 3.1, 0.04, M.emis(0x3d7bff, 2.2)); light.position.set(0.36, 0, 1.12);
      const fanG = fan(0.6, M.dark(), 11); fanG.rotation.y = Math.PI / 2; fanG.position.set(0.12, 0.6, 0);
      const apu = new THREE.Group(); apu.add(box(0.5, 0.9, 1.3, M.copper())); for (let i = 0; i < 10; i++) apu.add(at(box(0.52, 0.02, 1.3, M.alu()), 0, -0.4 + i * 0.09, 0)); apu.position.set(0.15, -0.5, 0.1);
      const psu = rbox(0.3, 0.8, 0.9, 0.04, M.dark()); psu.position.set(0.12, 1.05, -0.55);
      const ssd = new THREE.Group(); ssd.add(box(0.04, 0.2, 0.8, M.pcb())); ssd.add(at(box(0.05, 0.16, 0.5, M.dark()), 0.02, 0, 0)); ssd.position.set(0.3, -1.2, -0.5);
      const hdmi = new THREE.Group(); hdmi.add(rbox(0.12, 0.08, 0.3, 0.02, M.alu())); [-0.06, 0.06].forEach(z => hdmi.add(at(box(0.03, 0.02, 0.02, M.gold()), 0.05, -0.05, z))); hdmi.position.set(0, -1.1, -1.12);
      const pad = new THREE.Group(); pad.add(rbox(1.1, 0.25, 0.6, 0.12, M.white()));
      [-0.3, 0.3].forEach(x => { const s = cyl(0.09, 0.12, M.black()); s.position.set(x, 0.17, 0.08); pad.add(s); });
      const tp = rbox(0.4, 0.02, 0.25, 0.04, M.dark()); tp.position.set(0, 0.13, -0.12); pad.add(tp);
      pad.position.set(1.8, -1.5, 0.8); pad.rotation.y = -0.4;
      const sc = screws([[0.6, 1.4, -1.0], [0.6, -1.4, -1.0], [0.6, 0, 1.15]], 0.04, 0.08, 'x');
      add('shell', right, [2.6, 0.7, -0.6], { t: 'מעטפת', what: 'הפנלים החיצוניים שנפתחים לגישה פנימה.', issues: 'שריטות וסדקים.', fix: 'פתיחה בטוחה והחלפת פנלים.', heat: 0.1, outer: true });
      add('screws', sc, [1.9, 0, 0], { t: 'ברגים ומגנים', what: 'ברגים שמחזיקים את המגנים הפנימיים ואת המאוורר.', issues: 'ברגים חסרים אחרי פתיחה לא מקצועית.', fix: 'פירוק מסודר והחזרה של כל בורג למקומו.', heat: 0.1 });
      add('fan', fanG, [1.4, 0.5, 0], { t: 'מאוורר', what: 'מאוורר גדול שמקרר את כל הקונסולה.', issues: 'רעש של מטוס, הקונסולה נכבית באמצע משחק.', fix: 'פירוק, ניקוי אבק ובדיקת המאוורר.', heat: 0.2 });
      add('psu', psu, [1.2, 0.6, -0.4], { t: 'ספק כוח פנימי', what: 'ספק הכוח שמובנה בקונסולה.', issues: 'לא נדלקת, נכבית לבד, ריח שרוף.', fix: 'בדיקת ספק והחלפה כשצריך.', heat: 0.6 });
      add('apu', apu, [1.3, -0.3, 0.6], { t: 'מעבד וגוף קירור', what: 'שבב שמשלב מעבד וכרטיס מסך, עם גוף קירור מנחושת.', issues: 'התחממות יתר, תקיעות.', fix: 'החלפת חומר תרמי וניקוי יסודי.', heat: 1 });
      add('ssd', ssd, [1.2, -0.4, -0.6], { t: 'אחסון', what: 'כונן פנימי שעליו יושבים המשחקים, ולפעמים חריץ להרחבה.', issues: 'מקום שנגמר, שגיאות התקנה.', fix: 'הרחבת אחסון בכונן מתאים.', heat: 0.5 });
      add('hdmi', hdmi, [0.2, -0.25, -1.1], { t: 'יציאת HDMI', what: 'היציאה שמעבירה תמונה וקול לטלוויזיה, מולחמת ללוח.', issues: 'אין תמונה, יציאה עקומה או שבורה.', fix: 'החלפת יציאת HDMI בהלחמה מדויקת.', heat: 0.3 });
      add('pad', pad, [0.6, 0.3, 0.4], { t: 'בקר', what: 'הבקר האלחוטי עם סטיקים, כפתורים וסוללה.', issues: 'סטיק שזז לבד (דריפט), כפתורים תקועים, סוללה.', fix: 'ניקוי, החלפת סטיק או סוללה.', heat: 0.1 });
      add(null, left, null, { outer: true, heat: 0.1 }); add(null, body, null, { heat: 0.4 }); add(null, light, null, { heat: 0.1 });
    },
    symptoms: [
      { t: 'אין תמונה בטלוויזיה', p: ['hdmi', 'apu'], c: 'בודקים כבל, טלוויזיה ומצב בטוח. אחר כך בודקים את יציאת ה־HDMI ואת השבב שמאחוריה במיקרוסקופ.' },
      { t: 'רעש ומתחממת', p: ['fan', 'apu'], c: 'פותחים, מנקים את המאוורר ואת גוף הקירור ומחליפים חומר תרמי.' },
      { t: 'נכבית באמצע משחק', p: ['apu', 'fan', 'psu'], c: 'בודקים חום ואוורור, ואז את ספק הכוח.' },
      { t: 'בקר זז לבד', p: ['pad'], c: 'ניקוי או החלפת מודול הסטיק.' },
      { t: 'לא נדלקת', p: ['psu', 'apu'], c: 'בודקים כבל חשמל וספק כוח, ואז את הלוח.' },
      { t: 'אין מקום למשחקים', p: ['ssd'], c: 'מוסיפים כונן מתאים בחריץ ההרחבה.' }
    ],
    tour: { kind: 'teardown', t: 'פירוק כמו טכנאי', steps: [
      { p: ['shell'], d: 'מורידים את הפנלים החיצוניים בזהירות.' },
      { p: ['screws'], d: 'מוציאים את הברגים שמחזיקים את המגנים והמאוורר.' },
      { p: ['fan'], d: 'מוציאים את המאוורר ומנקים אבק מהמאוורר ומהתעלות.' },
      { p: ['psu'], d: 'מנתקים ומוציאים את ספק הכוח.' },
      { p: ['apu'], d: 'מגיעים לגוף הקירור של המעבד ומחליפים חומר תרמי.' },
      { p: ['hdmi', 'ssd'], d: 'יציאת HDMI מוחלפת בהלחמה מדויקת, ואת האחסון אפשר להרחיב. מרכיבים ובודקים עם משחק.' }
    ] }
  }
};

// צבע מפת חום: כחול, טורקיז, צהוב, אדום
function heatColor(h) {
  const stops = [[0, 0x1d3cff], [0.35, 0x00c8ff], [0.65, 0xffd23a], [1, 0xff2a1a]];
  for (let i = 1; i < stops.length; i++) if (h <= stops[i][0]) {
    const [a, ca] = stops[i - 1], [b, cb] = stops[i]; return new THREE.Color(ca).lerp(new THREE.Color(cb), (h - a) / (b - a));
  }
  return new THREE.Color(0xff2a1a);
}

export function createLab(root) {
  const stage = root.querySelector('.lab-stage');
  const canvas = root.querySelector('canvas');
  const pinsBox = root.querySelector('.lab-pins');
  const info = root.querySelector('.lab-info');
  const list = root.querySelector('.lab-parts');
  const slider = root.querySelector('.lab-explode');
  const side = root.querySelector('.lab-side');
  const sec = root.closest('section') || root;

  // ---------- ממשק נוסף ----------
  stage.insertAdjacentHTML('beforeend', `
    <div class="lab-tools" role="toolbar" aria-label="מצבי תצוגה">
      <button type="button" data-mode="xray" aria-pressed="false"><i></i>רנטגן</button>
      <button type="button" data-mode="heat" aria-pressed="false"><i></i>מפת חום</button>
      <button type="button" data-act="tour" class="lt-tour"><i></i><span>פירוק כמו טכנאי</span></button>
      <button type="button" data-act="reset" aria-label="איפוס תצוגה" title="איפוס">↺</button>
    </div>
    <div class="lab-legend" hidden><span>קר</span><i></i><span>חם</span><small>איפה נוצר החום בזמן עבודה (הערכה כללית)</small></div>
    <div class="lab-tip" aria-hidden="true"></div>
    <div class="lab-tour" hidden role="region" aria-label="צעד אחר צעד">
      <div class="lt-head"><b></b><span class="lt-count"></span><button type="button" class="lt-x" aria-label="סגירה">✕</button></div>
      <p class="lt-text" aria-live="polite"></p>
      <div class="lt-bar"><i></i></div>
      <div class="lt-nav"><button type="button" class="lt-prev" aria-label="הצעד הקודם">→</button><button type="button" class="lt-play">▶ הפעלה</button><button type="button" class="lt-next" aria-label="הצעד הבא">←</button></div>
    </div>`);
  side.insertAdjacentHTML('afterbegin', `<div class="lab-diag"><p class="lab-diag-t">מה התקלה אצלכם?</p><div class="lab-sym" role="group" aria-label="בחירת תקלה"></div></div>`);
  const tools = stage.querySelector('.lab-tools'), legend = stage.querySelector('.lab-legend'), tip = stage.querySelector('.lab-tip');
  const tourBox = stage.querySelector('.lab-tour'), symBox = side.querySelector('.lab-sym');
  const sliderWrap = stage.querySelector('.lab-slider');

  // ---------- רינדור ----------
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !MOBILE, alpha: false, powerPreference: 'high-performance' }); }
  catch (e) { stage.insertAdjacentHTML('beforeend', '<div class="lab-fail"><p>הדפדפן הזה לא תומך בתלת־ממד. אפשר עדיין לבחור חלק מהרשימה ולקרוא עליו.</p></div>'); throw e; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, MOBILE ? 1.4 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(BG); scene.fog = new THREE.Fog(BG, 14, 32);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.85;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 7, 5); key.castShadow = true;
  key.shadow.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 25 }); key.shadow.bias = -0.0004; key.shadow.radius = 6;
  scene.add(key);
  const rim = new THREE.PointLight(RED, 34, 12); rim.position.set(-3, 1.5, -3); scene.add(rim);
  const gl2 = new THREE.PointLight(GOLD, 14, 10); gl2.position.set(3, -1.5, 3); scene.add(gl2);
  scene.add(new THREE.HemisphereLight(0x8899bb, 0x120608, 0.35));

  // במה: משטח מסתובב עם טבעת אדומה, צל ורשת
  const stageG = new THREE.Group(); scene.add(stageG);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(4.2, 72), new THREE.MeshStandardMaterial({ color: 0x0c0c0f, metalness: 0.45, roughness: 0.62 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; stageG.add(floor);
  const ringM = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.03, 8, 160), M.emis(RED, 3)); ringM.rotation.x = Math.PI / 2; stageG.add(ringM);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.008, 6, 160), M.emis(GOLD, 1.6)); ring2.rotation.x = Math.PI / 2; ring2.position.y = 0.005; stageG.add(ring2);
  const ticks = new THREE.Group(); for (let i = 0; i < 60; i++) { const t = box(0.02, 0.005, i % 5 ? 0.12 : 0.28, M.emis(i % 5 ? 0x3a1a1d : RED, i % 5 ? 0.6 : 2)); const a = i / 60 * Math.PI * 2; t.position.set(Math.cos(a) * 3.85, 0.004, Math.sin(a) * 3.85); t.rotation.y = -a + Math.PI / 2; ticks.add(t); } stageG.add(ticks);
  const grid = new THREE.GridHelper(30, 60, 0x2a1215, 0x16161b); grid.position.y = -0.01; grid.material.transparent = true; grid.material.opacity = 0.5; stageG.add(grid);

  // אבק באוויר
  const dustN = MOBILE ? 140 : 320, dg = new THREE.BufferGeometry(), dp = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) { dp[i * 3] = (Math.random() - .5) * 12; dp[i * 3 + 1] = Math.random() * 7 - 2; dp[i * 3 + 2] = (Math.random() - .5) * 12; }
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: GOLD, size: 0.03, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(dust);

  // סורק רנטגן
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ color: 0x38d8ff, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
  scan.rotation.x = -Math.PI / 2; scene.add(scan);
  const scanLine = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.012, 6, 120), new THREE.MeshBasicMaterial({ color: 0x7fe9ff, transparent: true, opacity: 0 })); scanLine.rotation.x = Math.PI / 2; scene.add(scanLine);

  // אפקט זוהר
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.3, 0.35, 0.95); composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.enablePan = false;
  controls.minDistance = 2.5; controls.maxDistance = 14; controls.maxPolarAngle = Math.PI * 0.52;
  controls.autoRotate = !REDUCE; controls.autoRotateSpeed = 0.7;
  controls.addEventListener('start', () => { controls.autoRotate = false; });

  // ---------- מצב ----------
  let group = null, parts = [], meshes = [], current = null, selected = -1, hover = -1, baseDist = 8;
  let xray = false, heat = false, hl = new Set(), ghost = null, tour = null;
  const byKey = k => parts.findIndex(p => p.k === k);

  function load(id) {
    stopTour(true);
    if (group) { scene.remove(group); group.traverse(o => { o.geometry?.dispose(); }); }
    group = new THREE.Group(); parts = []; meshes = []; selected = -1; hl = new Set(); ghost = null;
    const d = DEVICES[id];
    d.build((k, obj, ex, o = {}) => {
      group.add(obj);
      const idx = k ? parts.length : -1;
      if (k) { obj.userData.home = obj.position.clone(); obj.userData.ex = new THREE.Vector3(...ex); parts.push({ k, obj, e: 0, ...o }); }
      obj.traverse(m => {
        if (!m.isMesh) return;
        m.castShadow = true; m.receiveShadow = true;
        const mat = m.material.clone();
        m.material = mat;
        m.userData.part = idx >= 0 ? idx : undefined;
        meshes.push({ m, idx, outer: !!o.outer, heat: o.heat ?? 0.2, normal: mat, heatMat: null, e0: mat.emissive ? mat.emissive.clone() : null, ei0: mat.emissiveIntensity ?? 0, t0: mat.transparent, o0: mat.opacity, dw0: mat.depthWrite });
      });
    });
    scene.add(group);
    current = id;
    const bb = new THREE.Box3().setFromObject(group), ctr = bb.getCenter(new THREE.Vector3()), size = bb.getSize(new THREE.Vector3());
    group.position.sub(ctr);
    stageG.position.y = -size.y / 2 - d.floor; scan.userData.y0 = stageG.position.y; scan.userData.h = size.y + d.floor + 0.6;
    const dist = (size.length() * 1.5 + 1.4) * (camera.aspect < 0.9 ? 1.45 : camera.aspect < 1.25 ? 1.15 : 1); baseDist = dist;
    camera.position.set(...d.cam).normalize().multiplyScalar(dist); controls.target.set(0, 0, 0); controls.autoRotate = !REDUCE;
    pinsBox.innerHTML = parts.map((p, i) => `<button type="button" class="pin" data-i="${i}" aria-label="${p.t}"><span>${i + 1}</span></button>`).join('');
    list.innerHTML = parts.map((p, i) => `<li><button type="button" data-i="${i}"><b>${i + 1}</b>${p.t}</button></li>`).join('');
    symBox.innerHTML = d.symptoms.map((s, i) => `<button type="button" data-s="${i}">${s.t}</button>`).join('');
    tools.querySelector('.lt-tour span').textContent = d.tour.t;
    hint();
    gsap.fromTo(group.scale, { x: 0.6, y: 0.6, z: 0.6 }, { x: 1, y: 1, z: 1, duration: 0.9, ease: 'expo.out' });
    setExplode(+slider.value / 100, true);
    paint();
  }

  function hint() {
    const d = DEVICES[current];
    info.innerHTML = `<p class="lab-hint">סובבו את ה${d.label}, גררו את המחוון כדי לפרק אותו ולחצו על חלק כדי להבין מה הוא עושה. נסו גם <b>רנטגן</b>, <b>מפת חום</b> ו<b>${d.tour.t}</b>, או בחרו למעלה מה התקלה אצלכם.</p>`;
  }

  function setExplode(v, instant) { gsap.to(parts, { e: v, duration: instant ? 0 : 0.7, ease: 'power3.out', overwrite: true }); }

  // צובע מחדש את כל החלקים לפי המצב: רגיל / רנטגן / חום, הדגשה והחלשה
  function paint() {
    meshes.forEach(r => {
      const { m } = r;
      if (heat) {
        if (!r.heatMat) { const c = heatColor(r.heat); r.heatMat = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.12 + r.heat * 0.62, roughness: 0.55, metalness: 0.1 }); r.he0 = r.heatMat.emissive.clone(); r.hei0 = r.heatMat.emissiveIntensity; }
        m.material = r.heatMat; m.material.emissive.copy(r.he0); m.material.emissiveIntensity = r.hei0;
      } else {
        m.material = r.normal; if (r.e0) { m.material.emissive.copy(r.e0); m.material.emissiveIntensity = r.ei0; }
      }
      const mat = m.material;
      let op = r.t0 && !heat ? r.o0 : 1, tr = !heat && r.t0, dw = heat ? true : r.dw0;
      if ((xray || heat) && r.outer) { op = heat && !xray ? 0.13 : 0.07; tr = true; dw = false; }
      if (ghost && r.idx >= 0 && !ghost.has(r.idx)) { op = Math.min(op, 0.16); tr = true; dw = false; }
      if (ghost && r.idx < 0) { op = Math.min(op, 0.1); tr = true; dw = false; }
      mat.transparent = tr; mat.opacity = op; mat.depthWrite = dw; m.castShadow = op > 0.5;
      if (xray && !r.outer && !heat && mat.emissive && r.idx >= 0) { mat.emissive.set(0x0b4a66); mat.emissiveIntensity = 0.6; }
      const on = r.idx >= 0 && (hl.has(r.idx) || r.idx === selected || r.idx === hover);
      if (on && mat.emissive) { mat.emissive.set(r.idx === selected || hl.has(r.idx) ? GOLD : 0xffffff); mat.emissiveIntensity = r.idx === hover && r.idx !== selected && !hl.has(r.idx) ? 0.12 : 0.26; }
      mat.needsUpdate = true;
    });
    [...pinsBox.children].forEach((b, j) => { b.classList.toggle('on', j === selected || hl.has(j)); b.classList.toggle('dim', !!ghost && !ghost.has(j)); });
    [...list.querySelectorAll('button')].forEach((b, j) => b.classList.toggle('on', j === selected || hl.has(j)));
  }

  function focusParts(idxs, zoom = true) {
    if (!idxs.length) return;
    controls.autoRotate = false;
    const c = new THREE.Vector3(), w = new THREE.Vector3();
    idxs.forEach(i => { parts[i].obj.getWorldPosition(w); c.add(w); }); c.divideScalar(idxs.length);
    gsap.to(controls.target, { x: c.x * 0.45, y: c.y * 0.45, z: c.z * 0.45, duration: 1, ease: 'power3.inOut' });
    if (zoom) { const dir = camera.position.clone().sub(controls.target).normalize(); const dist = Math.max(controls.minDistance + 1.5, camera.position.distanceTo(controls.target) * 0.82); const to = c.clone().multiplyScalar(0.45).add(dir.multiplyScalar(dist)); gsap.to(camera.position, { x: to.x, y: to.y, z: to.z, duration: 1.1, ease: 'power3.inOut' }); }
  }

  function partCard(i) {
    const p = parts[i];
    return `<h3><span>${i + 1}</span>${p.t}</h3><p>${p.what}</p><dl><dt>תקלות נפוצות</dt><dd>${p.issues}</dd><dt>מה אנחנו עושים</dt><dd>${p.fix}</dd></dl>
      ${heat ? `<p class="lab-heat-note"><i style="background:#${heatColor(p.heat ?? 0.2).getHexString()}"></i>${(p.heat ?? 0) > 0.75 ? 'אחד המקומות החמים במכשיר' : (p.heat ?? 0) > 0.45 ? 'מתחמם בעבודה רגילה' : 'נשאר יחסית קר'}</p>` : ''}
      <a class="btn btn-wa sm" target="_blank" rel="noopener" href="https://wa.me/972504228878?text=${encodeURIComponent(`היי אפדוס, יש לי בעיה ב${DEVICES[current].label}: ${p.t}`)}">שאלו אותנו על זה בוואטסאפ</a>`;
  }

  function select(i) {
    root.dispatchEvent(new CustomEvent('lab:select', { bubbles: true }));
    stopTour(); clearDiag();
    selected = i; paint();
    info.innerHTML = partCard(i);
    if (parts[i].e < 0.5) { slider.value = 70; setExplode(0.7); }
    focusParts([i]);
  }

  // ---------- אבחון לפי תקלה ----------
  function clearDiag() { if (!ghost && !hl.size) return; ghost = null; hl = new Set(); symBox.querySelectorAll('button').forEach(b => b.classList.remove('on')); }
  function diagnose(si) {
    stopTour(); selected = -1;
    const s = DEVICES[current].symptoms[si];
    const idxs = s.p.map(byKey).filter(i => i >= 0);
    hl = new Set(idxs); ghost = new Set(idxs);
    symBox.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === si));
    parts.forEach((p, i) => gsap.to(p, { e: hl.has(i) ? 1 : 0.25, duration: 0.8, ease: 'power3.out', overwrite: true }));
    slider.value = 60;
    paint(); focusParts(idxs);
    info.innerHTML = `<h3 class="lab-diag-h"><span>!</span>${s.t}</h3><p>${s.c}</p>
      <p class="lab-chips-t">החלקים שבודקים, לפי הסדר:</p><div class="lab-chips">${idxs.map((i, n) => `<button type="button" data-i="${i}"><b>${n + 1}</b>${parts[i].t}</button>`).join('')}</div>
      <p class="lab-note">זה כיוון כללי. את האבחון המדויק עושים במעבדה, עם המכשיר ביד.</p>
      <a class="btn btn-wa sm" target="_blank" rel="noopener" href="https://wa.me/972504228878?text=${encodeURIComponent(`היי אפדוס, יש לי ${DEVICES[current].label} עם בעיה: ${s.t}`)}">לשלוח תמונה ולקבל הערכה</a>`;
  }

  // ---------- צעד אחר צעד ----------
  let tourTimer = null;
  function startTour() {
    clearDiag(); selected = -1;
    const d = DEVICES[current];
    tour = { i: -1, kind: d.tour.kind, steps: d.tour.steps.map(s => ({ ...s, idx: s.p.map(byKey).filter(i => i >= 0) })) };
    tourBox.hidden = false; sliderWrap.hidden = true; tools.querySelector('.lt-tour').classList.add('on');
    tourBox.querySelector('.lt-head b').textContent = d.tour.t;
    if (tour.kind === 'build') parts.forEach(p => gsap.to(p, { e: 1.25, duration: 0.8, ease: 'power3.out', overwrite: true }));
    else parts.forEach(p => gsap.to(p, { e: 0, duration: 0.6, ease: 'power3.out', overwrite: true }));
    gsap.to(controls.target, { x: 0, y: 0, z: 0, duration: 0.9 });
    const to = camera.position.clone().normalize().multiplyScalar(baseDist * 1.25); gsap.to(camera.position, { x: to.x, y: to.y, z: to.z, duration: 1.1, ease: 'power3.inOut' });
    gotoStep(0); play(true);
  }
  function gotoStep(n) {
    if (!tour) return;
    n = Math.max(0, Math.min(tour.steps.length - 1, n)); tour.i = n;
    const done = new Set(); tour.steps.slice(0, n + 1).forEach(s => s.idx.forEach(i => done.add(i)));
    const cur = tour.steps[n].idx;
    parts.forEach((p, i) => {
      const goal = tour.kind === 'build' ? (done.has(i) ? 0 : 1.25) : (done.has(i) ? 1.15 : 0);
      gsap.to(p, { e: goal, duration: cur.includes(i) ? 1.2 : 0.6, ease: cur.includes(i) ? 'back.out(1.4)' : 'power3.out', overwrite: true });
    });
    hl = new Set(cur); paint(); focusParts(cur, false);
    tourBox.querySelector('.lt-count').textContent = `שלב ${n + 1} מתוך ${tour.steps.length}`;
    tourBox.querySelector('.lt-text').textContent = tour.steps[n].d;
    tourBox.querySelector('.lt-bar i').style.width = `${((n + 1) / tour.steps.length) * 100}%`;
    info.innerHTML = `<h3><span>${n + 1}</span>${cur.map(i => parts[i].t).join(' · ')}</h3><p>${tour.steps[n].d}</p>`;
  }
  function play(on) {
    clearInterval(tourTimer); tourTimer = null;
    const b = tourBox.querySelector('.lt-play');
    if (on && !REDUCE) {
      b.textContent = '❚❚ השהיה';
      tourTimer = setInterval(() => { if (!tour) return; if (tour.i >= tour.steps.length - 1) { play(false); return; } gotoStep(tour.i + 1); }, 3600);
    } else b.textContent = '▶ הפעלה';
  }
  function stopTour(silent) {
    if (!tour) return;
    play(false); tour = null; hl = new Set(); tourBox.hidden = true; sliderWrap.hidden = false; tools.querySelector('.lt-tour').classList.remove('on');
    if (!silent) { setExplode(+slider.value / 100); paint(); hint(); }
  }

  // ---------- כפתורים ----------
  tools.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.mode === 'xray') { xray = !xray; b.setAttribute('aria-pressed', xray); b.classList.toggle('on', xray); paint(); if (xray && !REDUCE) controls.autoRotate = false; }
    if (b.dataset.mode === 'heat') { heat = !heat; b.setAttribute('aria-pressed', heat); b.classList.toggle('on', heat); legend.hidden = !heat; paint(); if (selected >= 0) info.innerHTML = partCard(selected); }
    if (b.dataset.act === 'tour') tour ? stopTour() : startTour();
    if (b.dataset.act === 'reset') { stopTour(); clearDiag(); selected = -1; xray = heat = false; legend.hidden = true; tools.querySelectorAll('[data-mode]').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); }); slider.value = 0; setExplode(0); paint(); hint(); load(current); }
  });
  tourBox.querySelector('.lt-next').addEventListener('click', () => { play(false); gotoStep(tour.i + 1); });
  tourBox.querySelector('.lt-prev').addEventListener('click', () => { play(false); gotoStep(tour.i - 1); });
  tourBox.querySelector('.lt-play').addEventListener('click', () => { if (tourTimer) play(false); else { if (tour.i >= tour.steps.length - 1) gotoStep(0); play(true); } });
  tourBox.querySelector('.lt-x').addEventListener('click', () => stopTour());
  symBox.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) diagnose(+b.dataset.s); });
  info.addEventListener('click', e => { const b = e.target.closest('.lab-chips [data-i]'); if (b) select(+b.dataset.i); });
  pinsBox.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) select(+b.dataset.i); });
  list.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) select(+b.dataset.i); });
  slider.addEventListener('input', () => { clearDiag(); paint(); setExplode(+slider.value / 100); });
  sec.querySelectorAll('[data-device]').forEach(b => b.addEventListener('click', () => {
    sec.querySelectorAll('[data-device]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); load(b.dataset.device);
  }));

  // ---------- עכבר: מעבר ולחיצה על חלק ----------
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let down = null, lastMove = 0;
  const pick = e => {
    const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObject(group, true).find(h => h.object.userData.part !== undefined && h.object.material.opacity > 0.3);
    return hit ? hit.object.userData.part : -1;
  };
  canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const i = pick(e); if (i >= 0) select(i);
  });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.buttons) return;
    const now = performance.now(); if (now - lastMove < 50) return; lastMove = now;
    const i = pick(e);
    if (i !== hover) { hover = i; paint(); canvas.style.cursor = i >= 0 ? 'pointer' : ''; }
    if (i >= 0) { const r = stage.getBoundingClientRect(); tip.textContent = parts[i].t; tip.style.transform = `translate(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 14}px)`; tip.classList.add('on'); }
    else tip.classList.remove('on');
  });
  canvas.addEventListener('pointerleave', () => { tip.classList.remove('on'); if (hover >= 0) { hover = -1; paint(); } });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);

  let running = false, last = 0; const v3 = new THREE.Vector3();
  function frame(t) {
    if (!running) return; requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; const s = t / 1000;
    controls.update();
    parts.forEach(p => { p.obj.position.copy(p.obj.userData.home).addScaledVector(p.obj.userData.ex, p.e); });
    group?.traverse(o => { if (o.userData.rotor) o.userData.rotor.rotation.z += dt * (heat ? 14 : 6); });
    if (!REDUCE) {
      ticks.rotation.y += dt * 0.05;
      const pos = dg.attributes.position; for (let i = 0; i < dustN; i++) { let y = pos.getY(i) + dt * 0.12; if (y > 5) y = -2; pos.setY(i, y); } pos.needsUpdate = true;
    }
    // סורק רנטגן שעובר למעלה ולמטה
    const sOn = xray ? 1 : 0;
    scan.material.opacity += ((sOn ? 0.05 : 0) - scan.material.opacity) * 0.12;
    scanLine.material.opacity += ((sOn ? 0.9 : 0) - scanLine.material.opacity) * 0.12;
    if (scan.material.opacity > 0.002) { const y = (scan.userData.y0 ?? -2) + (Math.sin(s * 1.4) * 0.5 + 0.5) * (scan.userData.h ?? 4); scan.position.y = y; scanLine.position.y = y; }
    // הבהוב עדין לחלקים מודגשים ולחום
    if (hl.size || heat) meshes.forEach(r => {
      const mat = r.m.material; if (!mat.emissive) return;
      if (hl.has(r.idx)) mat.emissiveIntensity = 0.2 + Math.sin(s * 5) * 0.1;
      else if (heat && r.heatMat === mat) mat.emissiveIntensity = r.hei0 * (0.85 + Math.sin(s * 3 + r.heat * 6) * 0.15);
    });
    ringM.material.emissiveIntensity = 2.4 + Math.sin(s * 2) * 0.6;
    composer.render();
    const r = canvas.getBoundingClientRect();
    parts.forEach((p, i) => {
      const b = pinsBox.children[i]; if (!b) return;
      p.obj.getWorldPosition(v3); v3.project(camera);
      b.style.transform = `translate(${(v3.x * 0.5 + 0.5) * r.width}px, ${(-v3.y * 0.5 + 0.5) * r.height}px)`;
      b.style.visibility = v3.z < 1 ? 'visible' : 'hidden';
    });
  }
  new IntersectionObserver(es => es.forEach(e => {
    running = e.isIntersecting; if (running) { resize(); last = performance.now(); requestAnimationFrame(frame); } else play(false);
  }), { rootMargin: '100px' }).observe(canvas);

  resize(); load('phone');
}
