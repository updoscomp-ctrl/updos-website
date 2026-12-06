import * as THREE from 'three';
import gsap from 'gsap';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/* המעבדה האינטראקטיבית: ארבעה מכשירים בתלת־ממד שאפשר לסובב, לפרק וללחוץ על כל חלק כדי לקבל הסבר. */

const RED = 0xff1f2d, GOLD = 0xf2c46b;

// ---------- חומרים ----------
const M = {
  alu: () => new THREE.MeshPhysicalMaterial({ color: 0x8a8d96, metalness: 1, roughness: 0.28 }),
  dark: () => new THREE.MeshPhysicalMaterial({ color: 0x17181d, metalness: 0.6, roughness: 0.35, clearcoat: 0.6 }),
  black: () => new THREE.MeshStandardMaterial({ color: 0x0b0b0e, metalness: 0.3, roughness: 0.6 }),
  white: () => new THREE.MeshPhysicalMaterial({ color: 0xeceef2, metalness: 0, roughness: 0.35, clearcoat: 0.8 }),
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0x0c0d12, metalness: 0, roughness: 0.05, clearcoat: 1, transmission: 0.0, reflectivity: 0.6 }),
  tint: () => new THREE.MeshPhysicalMaterial({ color: 0x9fb0c8, metalness: 0, roughness: 0.05, transmission: 0.9, thickness: 0.05, transparent: true, opacity: 0.25 }),
  copper: () => new THREE.MeshStandardMaterial({ color: 0xc87a45, metalness: 1, roughness: 0.3 }),
  gold: () => new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.25 }),
  red: () => new THREE.MeshStandardMaterial({ color: RED, emissive: RED, emissiveIntensity: 0.8 }),
  pcb: () => new THREE.MeshStandardMaterial({ map: pcbTex(), metalness: 0.3, roughness: 0.55 }),
  emis: (c, i = 1.4) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i })
};

let _pcb = null;
function pcbTex() {
  if (_pcb) return _pcb;
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#0f1a14'; x.fillRect(0, 0, 512, 512);
  x.strokeStyle = 'rgba(242,196,107,.55)'; x.lineWidth = 2;
  for (let i = 0; i < 70; i++) { x.beginPath(); let px = Math.random() * 512, py = Math.random() * 512; x.moveTo(px, py); for (let k = 0; k < 3; k++) { Math.random() < .5 ? (px += (Math.random() - .5) * 200) : (py += (Math.random() - .5) * 200); x.lineTo(px, py); } x.stroke(); }
  x.fillStyle = '#1b1c22'; for (let i = 0; i < 26; i++) x.fillRect(Math.random() * 480, Math.random() * 480, 14 + Math.random() * 40, 10 + Math.random() * 30);
  x.fillStyle = 'rgba(242,196,107,.8)'; for (let i = 0; i < 300; i++) x.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
  _pcb = new THREE.CanvasTexture(c); _pcb.colorSpace = THREE.SRGBColorSpace; return _pcb;
}
function screenTex() {
  const c = document.createElement('canvas'); c.width = 360; c.height = 760; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#1a0306'); g.addColorStop(1, '#050507'); x.fillStyle = g; x.fillRect(0, 0, 360, 760);
  x.strokeStyle = '#ff1f2d'; x.lineWidth = 16; x.lineCap = 'round'; x.shadowColor = '#ff1f2d'; x.shadowBlur = 30;
  x.beginPath(); x.arc(180, 360, 70, -Math.PI * 0.32, Math.PI * 1.32); x.stroke(); x.beginPath(); x.moveTo(180, 270); x.lineTo(180, 350); x.stroke();
  x.shadowBlur = 0; x.fillStyle = '#fff'; x.font = '700 40px Heebo, sans-serif'; x.textAlign = 'center'; x.fillText('UPDOS', 180, 520);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const rbox = (w, h, d, r = 0.04, mat) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2)), mat);
const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
const cyl = (r, h, mat, seg = 32) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);
function fan(r, mat = M.black(), blades = 9) {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.07, 10, 48), M.dark()); g.add(ring);
  const hub = cyl(r * 0.28, r * 0.25, M.dark()); hub.rotation.x = Math.PI / 2; g.add(hub);
  const rotor = new THREE.Group();
  for (let i = 0; i < blades; i++) { const b = box(r * 0.75, r * 0.05, r * 0.3, mat); b.position.x = r * 0.48; const piv = new THREE.Group(); b.rotation.x = 0.5; piv.add(b); piv.rotation.z = (i / blades) * Math.PI * 2; rotor.add(piv); }
  g.add(rotor); g.userData.rotor = rotor; return g;
}

// ---------- המכשירים ----------
// כל חלק: [מפתח, אובייקט, וקטור פירוק, כותרת, מה זה, תקלות נפוצות, מה אנחנו עושים]
const DEVICES = {
  phone: {
    label: 'טלפון', cam: [2.2, 1.2, 4.6],
    build(add) {
      const frame = rbox(1.5, 3.05, 0.2, 0.2, M.alu());
      const screen = rbox(1.44, 2.98, 0.04, 0.18, new THREE.MeshPhysicalMaterial({ map: screenTex(), emissive: 0xffffff, emissiveMap: screenTex(), emissiveIntensity: 0.9, roughness: 0.08, clearcoat: 1 })); screen.position.z = 0.13;
      const board = new THREE.Group(); const pb = box(1.25, 1.3, 0.03, M.pcb()); board.add(pb); board.position.set(0, 0.75, 0.02);
      const chip = box(0.32, 0.32, 0.04, M.dark()); chip.position.set(-0.2, 0.1, 0.03); board.add(chip);
      const battery = rbox(1.15, 1.45, 0.06, 0.03, new THREE.MeshPhysicalMaterial({ color: 0x1b1d24, metalness: 0.5, roughness: 0.3, clearcoat: 1 })); battery.position.set(0, -0.6, 0.02);
      const bl = box(0.6, 0.18, 0.005, M.red()); bl.position.z = 0.033; battery.add(bl);
      const cam = new THREE.Group(); const cb = rbox(0.55, 0.55, 0.08, 0.1, M.glass()); cam.add(cb);
      [[-0.12, 0.12], [0.12, 0.12], [-0.12, -0.12]].forEach(([x, y]) => { const l = cyl(0.1, 0.05, M.black()); l.rotation.x = Math.PI / 2; l.position.set(x, y, 0.05); cam.add(l); const r = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 32), M.alu()); r.position.set(x, y, 0.075); cam.add(r); });
      cam.position.set(-0.38, 1.12, -0.16);
      const port = rbox(0.28, 0.1, 0.08, 0.04, M.gold()); port.position.set(0, -1.52, 0);
      const back = rbox(1.5, 3.05, 0.03, 0.2, new THREE.MeshPhysicalMaterial({ color: 0x2a0d10, metalness: 0.4, roughness: 0.25, clearcoat: 1 })); back.position.z = -0.115;
      add('screen', screen, [0, 0, 1.4], 'מסך ותצוגה', 'שכבת זכוכית, מגע ותצוגה (OLED או LCD) שמחוברות יחד.', 'סדקים, כתמים שחורים, קווים, מגע שלא מגיב.', 'מחליפים מסך ומוודאים שהמגע, הבהירות והחיישנים עובדים.');
      add('board', board, [0, 0.2, 0.75], 'לוח אם', 'המוח של הטלפון: מעבד, זיכרון, אחסון ושבבי תקשורת.', 'נזקי מים, קצר אחרי נפילה, מכשיר שלא נדלק.', 'אבחון במיקרוסקופ, ניקוי נזקי מים ושחזור מידע כשאפשר.');
      add('battery', battery, [0, 0, 0.35], 'סוללה', 'סוללת ליתיום שמאבדת קיבולת עם הזמן והטעינות.', 'מתרוקנת מהר, נכבה באחוזים גבוהים, סוללה נפוחה.', 'מחליפים סוללה ובודקים את מצב הטעינה של המכשיר.');
      add('camera', cam, [0, 0.2, -0.8], 'מצלמות', 'מודולי מצלמה עם עדשות, מייצב וחיישן.', 'תמונה מטושטשת, עדשה שבורה, מצלמה שלא נפתחת.', 'החלפת זכוכית עדשה או מודול מצלמה.');
      add('port', port, [0, -0.7, 0], 'שקע טעינה', 'השקע שדרכו נטען המכשיר ועובר מידע.', 'טוען רק בזווית, לא נטען, אבק ולכלוך בשקע.', 'ניקוי מקצועי או החלפת שקע טעינה.');
      add('back', back, [0, 0, -1.45], 'גב המכשיר', 'גב זכוכית או מתכת שמגן על החלקים הפנימיים.', 'גב סדוק אחרי נפילה.', 'החלפת גב, ומדבקות או כיסויים להגנה.');
      add(null, frame);
    }
  },
  laptop: {
    label: 'מחשב נייד', cam: [3.2, 2.4, 4.4],
    build(add) {
      const base = rbox(3.2, 0.16, 2.2, 0.05, M.alu()); base.position.y = -0.08;
      const lid = new THREE.Group(); const lidBox = rbox(3.2, 0.08, 2.1, 0.05, M.alu()); lidBox.position.z = -1.05; lid.add(lidBox);
      const disp = box(2.95, 0.01, 1.85, new THREE.MeshStandardMaterial({ color: 0x0a0b10, emissive: 0x2a0508, emissiveIntensity: 1 })); disp.position.set(0, 0.045, -1.05); lid.add(disp);
      lid.position.set(0, 0.02, -1.08); lid.rotation.x = 1.3;
      const kb = new THREE.Group(); const deck = box(2.9, 0.03, 1.0, M.dark()); kb.add(deck);
      for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) { const k = rbox(0.19, 0.03, 0.15, 0.02, M.black()); k.position.set(-1.32 + c * 0.22, 0.03, -0.38 + r * 0.19); kb.add(k); }
      kb.position.set(0, 0.03, -0.45);
      const board = box(2.6, 0.03, 1.2, M.pcb()); board.position.set(0, -0.03, -0.3);
      const ssd = box(0.8, 0.03, 0.22, M.pcb()); const ssdl = box(0.5, 0.005, 0.18, M.dark()); ssdl.position.y = 0.018; ssd.add(ssdl); ssd.position.set(0.7, 0.0, 0.0);
      const ram = new THREE.Group(); [0, 0.2].forEach(z => { const s = box(0.9, 0.03, 0.17, M.pcb()); s.position.z = z; const ch = box(0.7, 0.01, 0.12, M.gold()); ch.position.y = 0.02; s.add(ch); ram.add(s); }); ram.position.set(-0.6, 0.0, -0.05);
      const cool = new THREE.Group(); const f = fan(0.32); f.rotation.x = -Math.PI / 2; cool.add(f); const pipe = box(1.1, 0.04, 0.08, M.copper()); pipe.position.set(0.55, 0.0, 0.0); cool.add(pipe); cool.position.set(-0.95, 0.02, -0.6);
      const batt = rbox(2.4, 0.06, 0.55, 0.03, M.dark()); batt.position.set(0, -0.06, 0.62);
      add('keyboard', kb, [0, 1.6, 0], 'מקלדת ומשטח', 'מקלדת ומשטח מגע שמחוברים ללוח.', 'מקשים שלא עובדים, נוזל שנשפך על המקלדת.', 'ניקוי והחלפת מקלדת.');
      add('ssd', ssd, [1.0, 0.9, 0.4], 'כונן SSD', 'האחסון שעליו יושבים מערכת ההפעלה והקבצים.', 'מחשב איטי (במיוחד עם דיסק ישן), שגיאות אתחול.', 'שדרוג ל־SSD מהיר והעברת כל המידע.');
      add('ram', ram, [-0.6, 0.9, 0.5], 'זיכרון RAM', 'זיכרון עבודה שמאפשר להריץ כמה תוכנות יחד.', 'תקיעות כשפותחים הרבה לשוניות או תוכנות.', 'בודקים התאמה ומשדרגים זיכרון כשאפשר.');
      add('cooling', cool, [-0.8, 1.0, -0.5], 'מאוורר וקירור', 'מאוורר וצינורות נחושת שמוציאים את החום מהמעבד.', 'רעש, התחממות, כיבוי פתאומי.', 'ניקוי אבק והחלפת משחה תרמית.');
      add('battery', batt, [0, 0.5, 1.1], 'סוללה', 'סוללת ליתיום מובנית.', 'המחשב לא מחזיק בלי מטען, סוללה נפוחה.', 'החלפת סוללה מתאימה לדגם.');
      add('screen', lid, [0, 0.3, -0.9], 'מסך וציר', 'המסך, הכבל והצירים שמחזיקים אותו.', 'מסך שבור, הבהובים, ציר שבור.', 'החלפת מסך או צירים.');
      add('board', board, [0, 0.25, 0], 'לוח אם', 'מעבד, בקרים ומעגלי טעינה.', 'לא נדלק, לא נטען, תקלות אחרי נוזלים.', 'אבחון ותיקון ברמת הלוח.');
      add(null, base);
    }
  },
  pc: {
    label: 'מחשב גיימינג', cam: [4.2, 2.2, 4.6],
    build(add) {
      const caseG = new THREE.Group();
      const shell = rbox(2.0, 3.6, 3.6, 0.06, M.dark()); shell.position.x = -0.1; shell.scale.x = 0.04; shell.position.x = -1.0; caseG.add(shell);
      [[0, 1.8, 0, 2.0, 0.05, 3.6], [0, -1.8, 0, 2.0, 0.05, 3.6], [0, 0, -1.8, 2.0, 3.6, 0.05]].forEach(([x, y, z, w, h, d]) => { const p = box(w, h, d, M.dark()); p.position.set(x, y, z); caseG.add(p); });
      const glass = box(0.02, 3.55, 3.55, M.tint()); glass.position.x = 1.0;
      const board = box(0.04, 2.8, 2.4, M.pcb()); board.position.set(-0.92, 0.25, -0.35);
      const gpu = new THREE.Group(); const gb = rbox(0.5, 0.42, 2.3, 0.04, M.dark()); gpu.add(gb);
      [-0.65, 0.05, 0.75].forEach(z => { const f = fan(0.2, M.black(), 7); f.rotation.x = Math.PI / 2; f.position.set(0, -0.22, z); gpu.add(f); });
      const strip = box(0.51, 0.03, 1.8, M.emis(0x7a5cff, 2)); strip.position.y = 0.2; gpu.add(strip);
      gpu.position.set(-0.55, -0.35, -0.2);
      const cpu = new THREE.Group(); const block = cyl(0.36, 0.18, M.alu()); block.rotation.z = Math.PI / 2; cpu.add(block); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 8, 40), M.emis(RED, 2.4)); ring.rotation.y = Math.PI / 2; ring.position.x = 0.1; cpu.add(ring);
      cpu.position.set(-0.78, 0.85, -0.3);
      const ram = new THREE.Group(); [0, 0.14, 0.28, 0.42].forEach(z => { const s = box(0.3, 1.0, 0.04, M.dark()); s.position.z = z; const l = box(0.31, 0.06, 0.045, M.emis(z % 0.28 === 0 ? GOLD : RED, 2.2)); l.position.y = 0.5; s.add(l); ram.add(s); });
      ram.position.set(-0.75, 0.85, 0.35);
      const psu = rbox(1.6, 0.7, 1.4, 0.05, M.black()); psu.position.set(-0.1, -1.4, -0.95);
      const nvme = box(0.03, 0.18, 0.7, M.gold()); nvme.position.set(-0.88, 0.0, 0.5);
      const fans = new THREE.Group(); [0.9, -0.1].forEach(y => { const f = fan(0.42, M.emis(0x3a2a66, 0.8), 9); f.rotation.y = Math.PI / 2; f.position.set(0, y, 0); fans.add(f); }); fans.position.set(-0.1, 0.2, 1.74); fans.rotation.y = Math.PI / 2;
      add('gpu', gpu, [1.6, -0.3, 0.2], 'כרטיס מסך', 'מעבד גרפי שמריץ משחקים, עריכת וידאו ובינה מלאכותית.', 'קריסות במשחקים, ארטיפקטים, מאווררים רועשים.', 'התקנה, החלפת משחה תרמית ושדרוג לכרטיס מתאים.');
      add('cpu', cpu, [1.4, 0.7, 0], 'מעבד וקירור', 'המעבד והקירור שלו (מאוורר או קירור נוזלי).', 'התחממות, נפילות ביצועים, כיבויים.', 'בחירת קירור נכון, משחה תרמית והגדרות BIOS.');
      add('ram', ram, [1.3, 0.5, 0.6], 'זיכרון RAM', 'זיכרון מהיר עם תאורה, בערוץ כפול.', 'מסך כחול, מחשב שלא עולה אחרי שדרוג.', 'התאמה ללוח, הפעלת פרופיל מהירות ובדיקות יציבות.');
      add('nvme', nvme, [1.6, 0, 0.6], 'כונן NVMe', 'כונן SSD מהיר שמותקן ישירות על הלוח.', 'זמני טעינה ארוכים, מקום שנגמר.', 'שדרוג אחסון, התקנת Windows והעברת מידע.');
      add('psu', psu, [0.9, -0.8, 0], 'ספק כוח', 'מספק חשמל יציב לכל הרכיבים.', 'כיבויים בעומס, ריח שרוף, מחשב שלא נדלק.', 'חישוב הספק נכון והחלפה לספק איכותי.');
      add('fans', fans, [0, 0, 1.2], 'מאווררים וזרימת אוויר', 'מכניסים אוויר קר ומוציאים אוויר חם.', 'רעש, אבק, טמפרטורות גבוהות.', 'תכנון זרימת אוויר, ניקוי והגדרת עקומות מאווררים.');
      add('board', board, [-0.6, 0, 0], 'לוח אם', 'מחבר את כל הרכיבים יחד.', 'יציאות שלא עובדות, בעיות אתחול.', 'הרכבה מסודרת, עדכוני BIOS וסידור כבלים.');
      add(null, caseG); add(null, glass);
    }
  },
  console: {
    label: 'קונסולה', cam: [3.4, 1.8, 4.0],
    build(add) {
      const body = new THREE.Group();
      const core = rbox(0.5, 3.0, 2.2, 0.08, M.black()); core.position.x = -0.2; body.add(core);
      const shell = (s) => { const p = rbox(0.12, 3.3, 2.4, 0.1, M.white()); p.position.x = s * 0.52; return p; };
      const left = shell(-1), right = shell(1);
      const fanG = fan(0.6, M.dark(), 11); fanG.rotation.y = Math.PI / 2; fanG.position.set(0.12, 0.6, 0);
      const apu = new THREE.Group(); const hs = box(0.5, 0.9, 1.3, M.copper()); apu.add(hs); for (let i = 0; i < 10; i++) { const fin = box(0.52, 0.02, 1.3, M.alu()); fin.position.y = -0.4 + i * 0.09; apu.add(fin); } apu.position.set(0.15, -0.5, 0.1);
      const ssd = box(0.04, 0.2, 0.8, M.gold()); ssd.position.set(0.3, -1.2, -0.5);
      const hdmi = rbox(0.12, 0.08, 0.3, 0.02, M.alu()); hdmi.position.set(0, -1.1, -1.12);
      const pad = new THREE.Group(); const pb = rbox(1.1, 0.25, 0.6, 0.12, M.white()); pad.add(pb);
      [-0.3, 0.3].forEach(x => { const s = cyl(0.09, 0.12, M.black()); s.position.set(x, 0.17, 0.08); pad.add(s); });
      pad.position.set(1.8, -1.5, 0.8); pad.rotation.y = -0.4;
      add('fan', fanG, [1.4, 0.5, 0], 'מאוורר', 'מאוורר גדול שמקרר את כל הקונסולה.', 'רעש של מטוס, הקונסולה נכבית באמצע משחק.', 'פירוק, ניקוי אבק ובדיקת המאוורר.');
      add('apu', apu, [1.3, -0.3, 0.6], 'מעבד וגוף קירור', 'שבב שמשלב מעבד וכרטיס מסך, עם גוף קירור מנחושת.', 'התחממות יתר, תקיעות.', 'החלפת חומר תרמי וניקוי יסודי.');
      add('ssd', ssd, [1.2, -0.4, -0.6], 'אחסון', 'כונן פנימי שעליו יושבים המשחקים.', 'מקום שנגמר, שגיאות התקנה.', 'הרחבת אחסון בכונן מתאים.');
      add('hdmi', hdmi, [0.2, -0.2, -1.0], 'יציאת HDMI', 'היציאה שמעבירה תמונה וקול לטלוויזיה.', 'אין תמונה, יציאה עקומה או שבורה.', 'החלפת יציאת HDMI.');
      add('pad', pad, [0.6, 0.3, 0.4], 'בקר', 'הבקר האלחוטי עם סטיקים וכפתורים.', 'סטיק שזז לבד (דריפט), כפתורים תקועים, סוללה.', 'ניקוי, החלפת סטיק או סוללה.');
      add('shell', right, [2.6, 0.7, -0.6], 'מעטפת', 'הפנלים החיצוניים שנפתחים לגישה פנימה.', 'שריטות וסדקים.', 'פתיחה בטוחה והחלפת פנלים.');
      add(null, left); add(null, body);
    }
  }
};

export function createLab(root) {
  const canvas = root.querySelector('canvas');
  const pinsBox = root.querySelector('.lab-pins');
  const info = root.querySelector('.lab-info');
  const list = root.querySelector('.lab-parts');
  const slider = root.querySelector('.lab-explode');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(4, 6, 5); scene.add(key);
  const rim = new THREE.PointLight(RED, 30, 12); rim.position.set(-3, 1, -3); scene.add(rim);
  const gl2 = new THREE.PointLight(GOLD, 14, 10); gl2.position.set(3, -2, 3); scene.add(gl2);
  // משטח ורשת
  const grid = new THREE.GridHelper(14, 28, 0x3a1a1d, 0x1a1a20); grid.position.y = -2.1; grid.material.transparent = true; grid.material.opacity = 0.6; scene.add(grid);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.enablePan = false;
  controls.minDistance = 3; controls.maxDistance = 13; controls.autoRotate = true; controls.autoRotateSpeed = 0.8;
  controls.addEventListener('start', () => { controls.autoRotate = false; });

  let group = null, parts = [], current = null, explode = 0, selected = -1;

  function load(id) {
    if (group) { scene.remove(group); group.traverse(o => { o.geometry?.dispose(); }); }
    group = new THREE.Group(); parts = []; selected = -1;
    const d = DEVICES[id];
    d.build((k, obj, ex, title, what, issues, fix) => {
      group.add(obj);
      if (!k) return;
      obj.userData.home = obj.position.clone();
      obj.userData.ex = new THREE.Vector3(...ex);
      parts.push({ k, obj, title, what, issues, fix });
      obj.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.userData.part = parts.length - 1; m.userData.e0 = m.material.emissive ? m.material.emissive.clone() : null; m.userData.ei0 = m.material.emissiveIntensity ?? 0; } });
    });
    scene.add(group);
    current = id;
    const bb = new THREE.Box3().setFromObject(group), ctr = bb.getCenter(new THREE.Vector3()), size = bb.getSize(new THREE.Vector3());
    group.position.sub(ctr);
    camera.position.set(...d.cam).normalize().multiplyScalar(size.length() * 1.55 + 1.2); controls.target.set(0, 0, 0); controls.autoRotate = true;
    pinsBox.innerHTML = parts.map((p, i) => `<button type="button" class="pin" data-i="${i}" aria-label="${p.title}"><span>${i + 1}</span></button>`).join('');
    list.innerHTML = parts.map((p, i) => `<li><button type="button" data-i="${i}"><b>${i + 1}</b>${p.title}</button></li>`).join('');
    info.innerHTML = `<p class="lab-hint">סובבו את ה${d.label} עם האצבע או העכבר, גררו את המחוון כדי לפרק אותו, ולחצו על מספר כדי להבין מה כל חלק עושה.</p>`;
    gsap.fromTo(group.scale, { x: 0.6, y: 0.6, z: 0.6 }, { x: 1, y: 1, z: 1, duration: 0.9, ease: 'expo.out' });
    setExplode(+slider.value / 100, true);
  }

  function setExplode(v, instant) {
    gsap.to({ v: explode }, { v, duration: instant ? 0 : 0.6, ease: 'power2.out', onUpdate() { explode = this.targets()[0].v; } });
  }

  function select(i) {
    root.dispatchEvent(new CustomEvent('lab:select', { bubbles: true }));
    selected = i; const p = parts[i];
    parts.forEach((q, j) => q.obj.traverse(m => {
      if (!m.isMesh || !m.material.emissive) return;
      const on = j === i;
      m.material.emissive.set(on ? GOLD : (m.userData.e0 || new THREE.Color(0)));
      m.material.emissiveIntensity = on ? 0.35 : m.userData.ei0;
    }));
    [...pinsBox.children].forEach((b, j) => b.classList.toggle('on', j === i));
    [...list.querySelectorAll('button')].forEach((b, j) => b.classList.toggle('on', j === i));
    info.innerHTML = `<h3><span>${i + 1}</span>${p.title}</h3><p>${p.what}</p><dl><dt>תקלות נפוצות</dt><dd>${p.issues}</dd><dt>מה אנחנו עושים</dt><dd>${p.fix}</dd></dl>
      <a class="btn btn-wa sm" target="_blank" rel="noopener" href="https://wa.me/972504228878?text=${encodeURIComponent(`היי אפדוס, יש לי בעיה ב${DEVICES[current].label}: ${p.title}`)}">שאלו אותנו על זה בוואטסאפ</a>`;
    if (explode < 0.5) { slider.value = 70; setExplode(0.7); }
    controls.autoRotate = false;
    const wp = new THREE.Vector3(); p.obj.getWorldPosition(wp);
    gsap.to(controls.target, { x: wp.x * 0.35, y: wp.y * 0.35, z: wp.z * 0.35, duration: 0.9, ease: 'power3.inOut' });
  }

  pinsBox.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) select(+b.dataset.i); });
  list.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) select(+b.dataset.i); });
  slider.addEventListener('input', () => setExplode(+slider.value / 100));
  const sec = root.closest('section') || root;
  sec.querySelectorAll('[data-device]').forEach(b => b.addEventListener('click', () => {
    sec.querySelectorAll('[data-device]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); load(b.dataset.device);
  }));

  // לחיצה ישירה על חלק בתלת־ממד
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let down = null;
  canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera); const hit = ray.intersectObject(group, true).find(h => h.object.userData.part !== undefined);
    if (hit) select(hit.object.userData.part);
  });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);

  let running = false, last = 0; const v3 = new THREE.Vector3();
  function frame(t) {
    if (!running) return; requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    controls.update();
    parts.forEach(p => { p.obj.position.copy(p.obj.userData.home).addScaledVector(p.obj.userData.ex, explode); });
    group?.traverse(o => { if (o.userData.rotor) o.userData.rotor.rotation.z += dt * 6; });
    renderer.render(scene, camera);
    const r = canvas.getBoundingClientRect();
    parts.forEach((p, i) => {
      const b = pinsBox.children[i]; if (!b) return;
      p.obj.getWorldPosition(v3); v3.project(camera);
      b.style.transform = `translate(${(v3.x * 0.5 + 0.5) * r.width}px, ${(-v3.y * 0.5 + 0.5) * r.height}px)`;
      b.style.opacity = v3.z < 1 ? 1 : 0;
    });
  }
  new IntersectionObserver(es => es.forEach(e => {
    running = e.isIntersecting; if (running) { resize(); last = performance.now(); requestAnimationFrame(frame); }
  }), { rootMargin: '100px' }).observe(canvas);

  resize(); load('phone');
}
