// תלת־ממד: טלפון מכרום ואדום שמסתובב, נפתח לחלקים בגלילה, וחלקיקים ברקע
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const RED = new THREE.Color('#ff1a1a');

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

function screenTexture() {
  return canvasTex(720, 1480, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#1a0204'); bg.addColorStop(0.55, '#07070a'); bg.addColorStop(1, '#2a0306');
    rr(g, 0, 0, w, h, 96); g.fillStyle = bg; g.fill(); g.save(); g.clip();
    // זוהר אדום
    const glow = g.createRadialGradient(w * 0.5, h * 0.62, 10, w * 0.5, h * 0.62, w * 0.75);
    glow.addColorStop(0, 'rgba(255,30,30,.55)'); glow.addColorStop(1, 'rgba(255,0,0,0)');
    g.fillStyle = glow; g.fillRect(0, 0, w, h);
    // קווי רשת טכנולוגיים
    g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 2;
    for (let y = 0; y < h; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    // אי דינמי
    rr(g, w / 2 - 110, 34, 220, 62, 31); g.fillStyle = '#000'; g.fill();
    // שעה
    g.fillStyle = '#fff'; g.textAlign = 'center';
    g.font = '600 190px "Heebo Variable", sans-serif'; g.fillText('10:24', w / 2, 360);
    g.font = '500 44px "Heebo Variable", sans-serif'; g.fillStyle = 'rgba(255,255,255,.75)';
    g.fillText('המכשיר שלך — כמו חדש', w / 2, 440);
    // כפתור הפעלה אדום
    const cx = w / 2, cy = h * 0.62, r = 150;
    g.shadowColor = '#ff2020'; g.shadowBlur = 60; g.strokeStyle = '#ff2a2a'; g.lineWidth = 34; g.lineCap = 'round';
    g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2 + 0.55, Math.PI * 1.5 - 0.55); g.stroke();
    g.beginPath(); g.moveTo(cx, cy - r - 40); g.lineTo(cx, cy - 20); g.stroke();
    g.shadowBlur = 0;
    g.font = '400 92px "Secular One", sans-serif'; g.fillStyle = '#fff'; g.fillText('UPDOS', w / 2, h * 0.86);
    g.font = '400 44px "Secular One", sans-serif'; g.fillStyle = '#ff3b3b'; g.fillText('מחשבים וסלולר', w / 2, h * 0.86 + 64);
    g.restore();
  });
}
function roundedAlpha(rad) {
  return canvasTex(256, 512, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, h, rad); g.fillStyle = '#fff'; g.fill(); });
}
function boardTexture() {
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#0d1512'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      g.strokeStyle = Math.random() < 0.3 ? 'rgba(255,60,40,.9)' : 'rgba(230,180,90,.7)'; g.lineWidth = Math.random() * 2 + 1;
      let x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 4; k++) { Math.random() < .5 ? x += (Math.random() - .5) * 160 : y += (Math.random() - .5) * 90; g.lineTo(x, y); }
      g.stroke();
    }
  });
}
function batteryTexture() {
  return canvasTex(256, 384, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#2b2d33'); gr.addColorStop(1, '#16171b');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ff2a2a'; g.fillRect(0, h * 0.78, w, 10);
    g.fillStyle = '#d8d8dc'; g.textAlign = 'center'; g.font = '700 40px "Heebo Variable", sans-serif';
    g.fillText('Li-ion', w / 2, h * 0.45); g.font = '400 24px "Heebo Variable", sans-serif'; g.fillStyle = '#8b8d95'; g.fillText('UPDOS LAB', w / 2, h * 0.55);
  });
}

export function createScene(canvas, { onLabels } = {}) {
  const mobile = matchMedia('(max-width: 820px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100); camera.position.set(0, 0, 6.2);

  scene.add(new THREE.AmbientLight(0xffffff, 0.15));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.PointLight(RED, 30, 12, 1.6); rim.position.set(-2.2, 1.2, -2); scene.add(rim);
  const rim2 = new THREE.PointLight(0xff3020, 18, 10, 1.6); rim2.position.set(2.5, -1.5, -1.5); scene.add(rim2);

  // ---------- הטלפון ----------
  const W = 0.74, H = 1.52, D = 0.085;
  const phone = new THREE.Group(); scene.add(phone);
  const titanium = new THREE.MeshPhysicalMaterial({ color: 0x3a3b42, metalness: 1, roughness: 0.26, clearcoat: 0.6 });
  const blackGlass = new THREE.MeshPhysicalMaterial({ color: 0x050507, metalness: 0.2, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03 });
  const parts = [];
  function part(obj, explode, label) { obj.userData.home = obj.position.z; obj.userData.hx = obj.position.x; obj.userData.explode = explode; obj.userData.label = label; phone.add(obj); parts.push(obj); return obj; }

  const frame = part(new THREE.Mesh(new RoundedBoxGeometry(W, H, D * 0.62, 6, 0.1), titanium), 0, 'מסגרת ולחצנים');
  // כפתורי צד
  const btnGeo = new RoundedBoxGeometry(0.02, 0.16, 0.03, 2, 0.008);
  [[W / 2 + 0.006, 0.32], [-W / 2 - 0.006, 0.38], [-W / 2 - 0.006, 0.18]].forEach(([x, y]) => { const b = new THREE.Mesh(btnGeo, titanium); b.position.set(x, y, 0); frame.add(b); });

  const screenGroup = new THREE.Group(); screenGroup.position.z = D * 0.31 + 0.006;
  const glass = new THREE.Mesh(new RoundedBoxGeometry(W - 0.01, H - 0.01, 0.012, 4, 0.095), blackGlass); screenGroup.add(glass);
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.05, H - 0.05), new THREE.MeshBasicMaterial({ map: screenTexture(), alphaMap: roundedAlpha(60), transparent: true, toneMapped: false }));
  disp.position.z = 0.0065; screenGroup.add(disp);
  part(screenGroup, 0.62, 'מסך ותצוגה');

  const board = new THREE.Group(); board.position.set(0, 0.42, 0.012);
  const pcb = new THREE.Mesh(new RoundedBoxGeometry(W * 0.84, H * 0.3, 0.012, 2, 0.01), new THREE.MeshStandardMaterial({ map: boardTexture(), emissiveMap: null, roughness: 0.6, metalness: 0.3 }));
  board.add(pcb);
  const chipMat = new THREE.MeshPhysicalMaterial({ color: 0x15161a, metalness: 0.8, roughness: 0.3 });
  [[0, 0.02, 0.16, 0.14], [-0.2, -0.07, 0.1, 0.08], [0.2, 0.08, 0.08, 0.1], [0.18, -0.1, 0.12, 0.06]].forEach(([x, y, w, h]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.016), chipMat); c.position.set(x, y, 0.012); board.add(c); });
  part(board, 0.3, 'לוח אם ושבבים');

  const battery = new THREE.Mesh(new RoundedBoxGeometry(W * 0.62, H * 0.44, 0.03, 2, 0.012), new THREE.MeshStandardMaterial({ map: batteryTexture(), roughness: 0.5, metalness: 0.4 }));
  battery.position.set(0, -0.2, -0.005); part(battery, 0.05, 'סוללה');

  const back = new THREE.Group(); back.position.z = -D * 0.31 - 0.006;
  back.add(new THREE.Mesh(new RoundedBoxGeometry(W - 0.01, H - 0.01, 0.012, 4, 0.095), new THREE.MeshPhysicalMaterial({ color: 0x0c0c0f, metalness: 0.5, roughness: 0.18, clearcoat: 1 })));
  const bump = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.3, 0.03, 3, 0.06), blackGlass); bump.position.set(0.17, 0.53, -0.018); back.add(bump);
  const lensMat = new THREE.MeshPhysicalMaterial({ color: 0x020204, metalness: 0.1, roughness: 0.02, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.6 });
  const ringMat = new THREE.MeshPhysicalMaterial({ color: 0x9a9ca5, metalness: 1, roughness: 0.15 });
  [[0.1, 0.6], [0.24, 0.6], [0.17, 0.46]].forEach(([x, y]) => {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.03, 40), ringMat); ring.rotation.x = Math.PI / 2; ring.position.set(x, y, -0.04); back.add(ring);
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.032, 40), lensMat); l.rotation.x = Math.PI / 2; l.position.set(x, y, -0.042); back.add(l);
  });
  // סמל הפעלה אדום זוהר בגב
  const pw = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.014, 16, 64, Math.PI * 1.6), new THREE.MeshBasicMaterial({ color: RED, toneMapped: false }));
  pw.rotation.z = Math.PI / 2 + Math.PI * 0.2; pw.rotation.y = Math.PI; pw.position.set(0, -0.05, -0.008); back.add(pw);
  const pwl = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.11, 0.01), pw.material); pwl.position.set(0, 0.04, -0.008); back.add(pwl);
  part(back, -0.5, 'גב זכוכית ומצלמות');

  phone.rotation.set(0.12, -0.45, 0.06);

  // ---------- חלקיקים ----------
  const N = mobile ? 380 : 900, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos.set([(Math.random() - .5) * 14, (Math.random() - .5) * 9, (Math.random() - .5) * 8 - 2], i * 3);
    const c = Math.random() < 0.35 ? [1, 0.15, 0.12] : [0.75, 0.78, 0.85]; col.set(c, i * 3);
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const dots = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.022, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(dots);

  // ---------- מצב ----------
  const state = { explode: 0, x: mobile ? 0 : -1.15, y: mobile ? -1.05 : 0, s: mobile ? 0.64 : 1, rotY: -0.45, rotX: 0.12, spin: 1, enter: 0 };
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; }, { passive: true });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();

  const v = new THREE.Vector3(); let running = true, t0 = performance.now();
  // התאמת איכות אוטומטית: אם המכשיר איטי מורידים רזולוציה
  let fc = 0, ft = performance.now(), dpr = renderer.getPixelRatio();
  function frameLoop(now) {
    requestAnimationFrame(frameLoop);
    if (!running || document.hidden) return;
    const t = (now - t0) / 1000;
    if (++fc === 60) { const fps = 60000 / (now - ft); if (fps < 40 && dpr > 1) { dpr = Math.max(1, dpr - 0.5); renderer.setPixelRatio(dpr); resize(); } fc = 0; ft = now; }
    mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
    const e = state.explode;
    phone.position.set(state.x, state.y + Math.sin(t * 1.2) * 0.04 * (1 - e), 0);
    const sc = state.s * (0.6 + 0.4 * state.enter); phone.scale.setScalar(sc);
    phone.rotation.y = state.rotY + mouse.x * 0.5 + Math.sin(t * 0.5) * 0.15 * state.spin + (1 - state.enter) * 2.4;
    phone.rotation.x = state.rotX + mouse.y * 0.3;
    parts.forEach(p => { p.position.z = p.userData.home + p.userData.explode * e * 1.5; p.position.x = p.userData.hx + p.userData.explode * e * 0.55; });
    dots.rotation.y = t * 0.02 + mouse.x * 0.15; dots.rotation.x = mouse.y * 0.08;
    renderer.render(scene, camera);
    if (onLabels && e > 0.02) {
      const r = canvas.getBoundingClientRect();
      onLabels(parts.map(p => { p.getWorldPosition(v); v.x += 0.0; v.project(camera); return { label: p.userData.label, x: (v.x + 1) / 2 * r.width, y: (1 - v.y) / 2 * r.height }; }), e);
    }
  }
  requestAnimationFrame(frameLoop);
  return { state, setRunning: b => { running = b; }, mobile };
}
