import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const root = document.documentElement;
const hero = document.getElementById('top');
const canvas = document.getElementById('gl');
const dots = document.getElementById('halftone');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- halftone banana-leaf field ---------------- */
function drawDots() {
  const r = dots.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
  dots.width = r.width * dpr; dots.height = r.height * dpr;
  const g = dots.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, r.width, r.height);
  const dark = root.dataset.mode === 'dark', rtl = root.dir === 'rtl', W = r.width, H = r.height, S = W < 700 ? 7 : 8;
  g.fillStyle = dark ? 'rgba(255,214,0,.5)' : 'rgba(242,190,0,.62)';
  for (let y = 0; y < H; y += S) for (let x = 0; x < W; x += S) {
    const u = (rtl ? W - x : x) / W, v = y / H;
    const a = Math.sin((u * 1.5 + v * 1.15 + 0.22 * Math.sin(v * 4 + u * 2)) * Math.PI * 2.1);
    const b = Math.sin((u * 0.85 - v * 0.55) * Math.PI * 3 + 1.3);
    let val = Math.max(0, a) * 0.8 + Math.max(0, b) * 0.32;
    val *= 0.25 + 0.75 * u;
    const rad = Math.max(0, val - 0.2) * 3.6;
    if (rad > 0.3) { g.beginPath(); g.arc(x + S / 2, y + S / 2, Math.min(rad, S * 0.47), 0, 6.2832); g.fill(); }
  }
}

/* ---------------- renderer ---------------- */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
const key = new THREE.DirectionalLight(0xffffff, 1.3); key.position.set(3, 6, 8); scene.add(key);
const rim = new THREE.DirectionalLight(0xffffff, 0.6); rim.position.set(-6, 2, -4); scene.add(rim);
function lightsFor(mode) { scene.environmentIntensity = mode === 'dark' ? 0.75 : 1.0; key.intensity = mode === 'dark' ? 1.7 : 1.3; rim.intensity = mode === 'dark' ? 1.4 : 0.5; }

/* ---------------- textures ---------------- */
const TW = 700, TH = 1000;
const frontC = Object.assign(document.createElement('canvas'), { width: TW, height: TH });
const backC = Object.assign(document.createElement('canvas'), { width: TW, height: TH });
const ribC = Object.assign(document.createElement('canvas'), { width: 1024, height: 64 });
const mk = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const frontT = mk(frontC), backT = mk(backC), ribT = mk(ribC);
ribT.wrapS = THREE.RepeatWrapping;
const logo = new Image(); logo.src = 'tog.png'; logo.onload = () => drawBack();

function slash(g, x, y, h, w) { const s = h * 0.4245; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x + w, y + h); g.lineTo(x + w + s, y); g.lineTo(x + s, y); g.closePath(); g.fill(); }
function spaced(g, txt, cx, y, sp) { const chars = [...txt]; let w = 0; chars.forEach(c => w += g.measureText(c).width + sp); w -= sp; let x = cx - w / 2; chars.forEach(c => { g.fillText(c, x, y); x += g.measureText(c).width + sp; }); }

function drawFront() {
  const g = frontC.getContext('2d');
  g.fillStyle = '#0B0B0B'; g.fillRect(0, 0, TW, TH);
  g.fillStyle = '#FFD600'; slash(g, 420, 640, 420, 150);
  g.fillStyle = '#262626'; g.beginPath(); g.roundRect(270, 54, 160, 30, 15); g.fill();
  g.fillStyle = 'rgba(244,244,244,.55)'; g.font = '700 22px "Courier Prime", monospace'; g.textAlign = 'left';
  g.fillText('N° 0001', 56, 150); g.textAlign = 'right'; g.fillText('2026', TW - 56, 150); g.textAlign = 'left';
  g.fillStyle = '#F4F4F4'; g.font = '800 112px "Plus Jakarta Sans", sans-serif';
  const w = g.measureText('GoBanana').width, x = (TW - w - 40) / 2, y = 520;
  g.fillText('GoBanana', x, y);
  g.fillStyle = '#FFD600'; slash(g, x + w + 2, y - 84, 88, 22);
  g.fillStyle = 'rgba(244,244,244,.85)'; g.font = '600 22px Inter, sans-serif'; spaced(g, 'CREATIVE AGENCY', TW / 2, 568, 10);
  g.fillStyle = 'rgba(244,244,244,.18)'; g.fillRect(56, 640, 340, 2);
  g.fillStyle = '#F4F4F4'; g.font = '700 80px "Courier Prime", monospace'; g.fillText('ACCESS', 52, 760); g.fillText('PASS', 52, 840);
  g.fillStyle = 'rgba(244,244,244,.55)'; g.font = '700 21px "Courier Prime", monospace'; g.fillText('ALL AREAS · STUDIO · CREW', 56, 930);
  frontT.needsUpdate = true;
}
function drawBack() {
  const g = backC.getContext('2d');
  g.fillStyle = '#F4F4F4'; g.fillRect(0, 0, TW, TH);
  g.strokeStyle = 'rgba(11,11,11,.12)'; g.lineWidth = 2; g.beginPath(); g.roundRect(30, 30, TW - 60, TH - 60, 30); g.stroke();
  g.fillStyle = '#d6d6d6'; g.beginPath(); g.roundRect(270, 54, 160, 30, 15); g.fill();
  g.fillStyle = 'rgba(11,11,11,.6)'; g.font = '700 26px "Courier Prime", monospace'; g.textAlign = 'center';
  spaced(g, 'A MEMBER OF', TW / 2, 380, 8);
  g.fillStyle = '#0B0B0B'; g.font = '500 36px "IBM Plex Sans Arabic", sans-serif'; g.direction = 'rtl'; g.fillText('جزء من', TW / 2, 436); g.direction = 'ltr';
  if (logo.complete && logo.naturalWidth) { const lw = 580, lh = lw * logo.naturalHeight / logo.naturalWidth; g.drawImage(logo, (TW - lw) / 2, 480, lw, lh); }
  g.fillStyle = '#FFD600'; slash(g, 300, 800, 60, 16);
  g.fillStyle = '#0B0B0B'; g.font = '700 26px "Plus Jakarta Sans", sans-serif'; g.textAlign = 'left'; g.fillText('GoBanana®', 336, 852);
  g.fillStyle = 'rgba(11,11,11,.55)'; g.font = '700 20px "Courier Prime", monospace'; g.textAlign = 'center'; spaced(g, 'CREATIVE AGENCY · 2026', TW / 2, 912, 4);
  g.textAlign = 'left'; backT.needsUpdate = true;
}
function drawRibbon() {
  const g = ribC.getContext('2d');
  g.fillStyle = '#111'; g.fillRect(0, 0, 1024, 64);
  g.font = '800 30px "Plus Jakarta Sans", sans-serif'; g.textBaseline = 'middle';
  for (let i = 0; i < 4; i++) { const x = i * 256 + 20; g.fillStyle = '#F4F4F4'; g.fillText('GOBANANA', x, 33); g.fillStyle = '#FFD600'; slash(g, x + 178, 14, 36, 9); }
  ribT.needsUpdate = true;
}
const paintAll = () => { drawFront(); drawBack(); drawRibbon(); };
paintAll(); document.fonts && document.fonts.ready.then(paintAll);

/* ---------------- materials ---------------- */
const steel = new THREE.MeshStandardMaterial({ color: 0xcfd3da, metalness: 1, roughness: 0.2 });
const yellow = new THREE.MeshPhysicalMaterial({ color: 0xffd600, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.06 });


/* ---------------- badge ---------------- */
const BW = 1.4, BH = 2.0, GAP = 0.1, LB = BH + GAP;
function rrShape(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
const shape = rrShape(BW, BH, 0.12);
function faceGeo() { const g = new THREE.ShapeGeometry(shape, 12), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + BW / 2) / BW, (p.getY(i) + BH / 2) / BH); return g; }
const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.028, bevelEnabled: false, curveSegments: 12 }), new THREE.MeshPhysicalMaterial({ color: 0xe2e2e2, roughness: 0.5 }));
body.position.z = -0.014;
const front = new THREE.Mesh(faceGeo(), new THREE.MeshPhysicalMaterial({ map: frontT, roughness: 0.35, clearcoat: 0.9, clearcoatRoughness: 0.18 })); front.position.z = 0.0145;
const back = new THREE.Mesh(faceGeo(), new THREE.MeshPhysicalMaterial({ map: backT, roughness: 0.7, clearcoat: 0.3, envMapIntensity: 0.55 })); back.rotation.y = Math.PI; back.position.z = -0.0145;
const card = new THREE.Group(); card.add(body, front, back); card.position.y = -BH / 2 - GAP;
const ring = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.016, 12, 32), steel); ring.position.y = -0.04;
const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.14, 0.035), steel); clasp.position.y = 0.06;
const badge = new THREE.Group(); badge.add(card, ring, clasp); scene.add(badge);
const hitTargets = [front, back, body];

/* ---------------- ribbon ---------------- */
const NS = 72, RW = 0.14;
const ribGeo = new THREE.BufferGeometry();
const rpos = new Float32Array((NS + 1) * 6), ruv = new Float32Array((NS + 1) * 4), ridx = [];
for (let i = 0; i < NS; i++) { const a = 2 * i; ridx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
ribGeo.setIndex(ridx); ribGeo.setAttribute('position', new THREE.BufferAttribute(rpos, 3)); ribGeo.setAttribute('uv', new THREE.BufferAttribute(ruv, 2));
const ribbon = new THREE.Mesh(ribGeo, new THREE.MeshStandardMaterial({ map: ribT, side: THREE.DoubleSide, roughness: 0.75 }));
ribbon.frustumCulled = false; scene.add(ribbon);

/* ---------------- charms ---------------- */
function loop() { const m = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.009, 10, 24), steel); m.rotation.y = Math.PI / 2; return m; }
function makeBanana() {
  const g = new THREE.Group(), pts = [[0, -0.07, 0], [0.075, -0.18, 0], [0.105, -0.33, 0], [0.065, -0.48, 0], [-0.04, -0.58, 0]].map(p => new THREE.Vector3(...p));
  const curve = new THREE.CatmullRomCurve3(pts), TS = 48, RS = 18;
  const tube = new THREE.TubeGeometry(curve, TS, 0.066, RS, false), pos = tube.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i <= TS; i++) { const t = i / TS, s = 0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, 0.04 + t * 0.96)), c = curve.getPointAt(t);
    for (let j = 0; j <= RS; j++) { const k = i * (RS + 1) + j; v.set(pos.getX(k), pos.getY(k), pos.getZ(k)).sub(c).multiplyScalar(s).add(c); pos.setXYZ(k, v.x, v.y, v.z); } }
  tube.computeVertexNormals();
  g.add(new THREE.Mesh(tube, yellow));
  const brown = new THREE.MeshStandardMaterial({ color: 0x4a3a12, roughness: 0.6 });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 0.07, 10), brown); stem.position.set(0.0, -0.06, 0); stem.rotation.z = 0.5; g.add(stem);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), brown); tip.position.copy(pts[4]); g.add(tip);
  g.add(loop()); return g;
}

const CD_LOOK = {
  light: { g1: '#cfcfcf', g2: '#dedede', hub: 'rgba(255,255,255,.35)', ring: 'rgba(11,11,11,.18)', band: '#bdbdbd', print: '#0B0B0B', blend: 'multiply' },
  dark: { g1: '#0e0e0e', g2: '#161616', hub: 'rgba(210,210,210,.16)', ring: 'rgba(244,244,244,.35)', band: '#151515', print: '#F4F4F4', blend: 'screen' }
};
const cdC = Object.assign(document.createElement('canvas'), { width: 1024, height: 1024 });
const cdT = mk(cdC);
function drawCD() {
  const g = cdC.getContext('2d'), S = 1024, m = S / 2, L = CD_LOOK[root.dataset.mode === 'dark' ? 'dark' : 'light'];
  const circ = (r) => { g.beginPath(); g.arc(m, m, r * m, 0, 6.2832); };
  const ringAt = (r0, r1, col) => { g.beginPath(); g.arc(m, m, r1 * m, 0, 6.2832); g.arc(m, m, r0 * m, 0, 6.2832, true); g.fillStyle = col; g.fill(); };
  g.clearRect(0, 0, S, S);
  // grooves (repeating 1px / 2px rings)
  g.fillStyle = L.g2; circ(1); g.fill();
  g.strokeStyle = L.g1; g.lineWidth = 1.2; for (let r = 2; r < m; r += 2.4) { g.beginPath(); g.arc(m, m, r, 0, 6.2832); g.stroke(); }
  // hub, band and outer rim
  g.fillStyle = L.hub; circ(0.335); g.fill();
  ringAt(0.34, 0.365, L.band);
  const rim = g.createRadialGradient(m, m, 0.986 * m, m, m, m); rim.addColorStop(0, '#a5a5a5'); rim.addColorStop(1, '#6a6a6a');
  ringAt(0.986, 1, rim);
  // two thin rings on the hub
  ringAt(0.21, 0.216, L.ring); ringAt(0.31, 0.315, L.ring);
  // rainbow streaks
  g.save(); g.globalCompositeOperation = L.blend;
  const cg = g.createConicGradient((30 - 90) * Math.PI / 180, m, m), d = x => x / 360;
  [[0, 'rgba(0,0,0,0)'], [d(22), 'rgba(255,90,120,.45)'], [d(27), 'rgba(255,214,0,.6)'], [d(32), 'rgba(90,220,170,.45)'], [d(37), 'rgba(90,150,255,.45)'], [d(48), 'rgba(0,0,0,0)'],
   [d(180), 'rgba(0,0,0,0)'], [d(202), 'rgba(255,90,120,.3)'], [d(207), 'rgba(255,214,0,.45)'], [d(212), 'rgba(90,220,170,.3)'], [d(217), 'rgba(90,150,255,.3)'], [d(228), 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']]
    .forEach(([o, c]) => cg.addColorStop(o, c));
  ringAt(0.38, 0.97, cg); g.restore();
  // print: GoBanana + slash, CREATIVE AGENCY
  const fs = S / 26; g.fillStyle = L.print; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  g.font = `800 ${2.6 * fs}px "Plus Jakarta Sans", sans-serif`;
  const word = 'GoBanana', w = g.measureText(word).width, sw = 0.16 * 2.6 * fs, sh = 0.88 * 2.6 * fs, by = S * 0.2 + 2.6 * fs * 0.85, x0 = m - (w + sw) / 2;
  g.fillText(word, x0, by);
  g.fillStyle = '#FFD600'; slash(g, x0 + w - 0.05 * 2.6 * fs, by - sh + 0.04 * 2.6 * fs, sh, sw);
  g.fillStyle = L.print; g.globalAlpha = 0.8; g.font = `600 ${0.42 * fs}px Inter, sans-serif`; spaced(g, 'CREATIVE AGENCY', m, by + 0.25 * fs + 0.42 * fs, 0.55 * 0.42 * fs); g.globalAlpha = 1;
  cdT.needsUpdate = true;
}
drawCD(); document.fonts && document.fonts.ready.then(drawCD);
addEventListener('modechange', drawCD);
function makeCD() {
  const g = new THREE.Group(), R = 0.21, y = -R - 0.03;
  const face = new THREE.MeshPhysicalMaterial({ map: cdT, emissiveMap: cdT, emissive: 0xffffff, emissiveIntensity: 0.12, metalness: 0.35, roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.1, side: THREE.DoubleSide });
  face.color.setScalar(0.82); // keeps the light-mode disc grey like the big one instead of blowing out to white
  const ring = new THREE.RingGeometry(R * 0.13, R, 72, 1), p = ring.attributes.position, uv = ring.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (2 * R) + 0.5, p.getY(i) / (2 * R) + 0.5);
  [0.0052, -0.0052].forEach(z => { const f = new THREE.Mesh(ring, face); f.position.set(0, y, z); g.add(f); });
  const edge = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.01, 72, 1, true), steel); edge.rotation.x = Math.PI / 2; edge.position.y = y; g.add(edge);
  g.add(loop()); return g;
}
function makeSlash() {
  const g = new THREE.Group(), h = 0.5, w = 0.1, s = h * 0.4245, sh = new THREE.Shape();
  sh.moveTo(-w / 2 - s / 2, -h / 2); sh.lineTo(w / 2 - s / 2, -h / 2); sh.lineTo(w / 2 + s / 2, h / 2); sh.lineTo(-w / 2 + s / 2, h / 2); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 3 }); geo.center();
  const m = new THREE.Mesh(geo, yellow); m.position.set(-s / 2, -h / 2 - 0.05, 0); g.add(m);
  const l = loop(); g.add(l); return g;
}
const CH = [
  { mesh: makeCD(), ox: -0.1, len: 0.18, rad: 0.16, hc: 0.24, fx: -1.2 },
  { mesh: makeBanana(), ox: 0.0, len: 0.3, rad: 0.09, hc: 0.3, fx: 0 },
  { mesh: makeSlash(), ox: 0.1, len: 0.14, rad: 0.07, hc: 0.28, fx: 1.2 }
];
// oval links; the count follows each chain's length so every link passes through the next one (no gaps)
const LINK = 0.05, linkGeo = new THREE.TorusGeometry(0.02, 0.006, 8, 20); linkGeo.scale(1, 1.75, 1);
CH.forEach(c => { scene.add(c.mesh); const n = Math.max(3, Math.round(c.len / LINK)); c.links = Array.from({ length: n }, () => { const m = new THREE.Mesh(linkGeo, steel); scene.add(m); return m; }); c.p = new THREE.Vector3(); c.q = new THREE.Vector3(); c.tw = 0; });

/* ---------------- verlet physics ---------------- */
const N = 18, P = [], Q = [], W = [];
for (let i = 0; i <= N + 1; i++) { P.push(new THREE.Vector3()); Q.push(new THREE.Vector3()); W.push(i === 0 ? 0 : i === N + 1 ? 0.3 : i === N ? 0.6 : 1); }
const anchor = new THREE.Vector3(), G = -12, Y = new THREE.Vector3(0, 1, 0);
let seg = 0.15, inited = false, mobile = false;
let yaw = 0, yawVel = 0, yawTarget = 0, dragging = false, dragMoved = 0, lastX = 0;
const target = new THREE.Vector3(), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
const up = new THREE.Vector3(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), right = new THREE.Vector3();

function initPoints() {
  const dir = new THREE.Vector3(root.dir === 'rtl' ? 1 : -1, -0.12, 0).normalize();
  for (let i = 0; i <= N; i++) { P[i].copy(anchor).addScaledVector(dir, i * seg); Q[i].copy(P[i]); }
  P[N + 1].copy(P[N]).addScaledVector(dir, LB); Q[N + 1].copy(P[N + 1]);
  CH.forEach(c => { c.p.copy(P[N]).add(new THREE.Vector3(c.ox, -c.len, 0.06)); c.q.copy(c.p); });
  inited = true;
}
function satisfy(a, b, L) {
  tmp.subVectors(P[b], P[a]); const d = tmp.length() || 1e-6, diff = (d - L) / d, wa = W[a], wb = W[b], s = wa + wb; if (!s) return;
  P[a].addScaledVector(tmp, diff * wa / s); P[b].addScaledVector(tmp, -diff * wb / s);
}
function step(h) {
  for (let i = 1; i <= N + 1; i++) {
    tmp.subVectors(P[i], Q[i]).multiplyScalar(0.993); Q[i].copy(P[i]); P[i].add(tmp); P[i].y += G * h * h;
    if (!dragging) P[i].z *= 0.985;
  }
  for (let it = 0; it < 14; it++) {
    P[0].copy(anchor);
    for (let i = 0; i < N; i++) satisfy(i, i + 1, seg);
    satisfy(N, N + 1, LB);
    if (dragging) { tmp2.addVectors(P[N], P[N + 1]).multiplyScalar(0.5); tmp2.subVectors(target, tmp2).multiplyScalar(0.12); P[N].add(tmp2); P[N + 1].add(tmp2); }
  }
  // charms
  right.set(1, 0, 0).applyQuaternion(badge.quaternion);
  CH.forEach(c => {
    tmp.subVectors(c.p, c.q).multiplyScalar(0.982); c.q.copy(c.p); c.p.add(tmp); c.p.y += G * h * h; c.p.x += c.fx * h * h;
  });
  for (let it = 0; it < 6; it++) {
    CH.forEach(c => {
      const a = tmp2.copy(P[N]).addScaledVector(right, c.ox); a.z += 0.05; a.y -= 0.06;
      tmp.subVectors(c.p, a); const d = tmp.length() || 1e-6; c.p.copy(a).addScaledVector(tmp, c.len / d);
      if (c.p.z < P[N].z + 0.05) c.p.z = P[N].z + 0.05;
    });
    for (let i = 0; i < CH.length; i++) for (let j = i + 1; j < CH.length; j++) {
      const A = CH[i], B = CH[j]; tmp.copy(A.p).y -= A.hc; tmp2.copy(B.p).y -= B.hc;
      const dv = tmp.sub(tmp2), d = dv.length(), min = A.rad + B.rad;
      if (d < min && d > 1e-5) { dv.multiplyScalar((min - d) / d * 0.5); A.p.add(dv); B.p.sub(dv); }
    }
  }
}

/* ---------------- layout ---------------- */
function layout() {
  const w = hero.clientWidth, h = hero.clientHeight; mobile = w <= 860;
  renderer.setSize(w, h, false); cam.aspect = w / h;
  cam.position.set(0, 0, mobile ? 15 : 10); cam.updateProjectionMatrix();
  const hh = cam.position.z * Math.tan(THREE.MathUtils.degToRad(15)), hw = hh * cam.aspect, rtl = root.dir === 'rtl';
  anchor.set(mobile ? 0 : (rtl ? -1 : 1) * Math.min(hw * 0.45, hw - 1.3), hh + 0.4, 0);
  const clipY = mobile ? hh * 0.55 : 0.8;
  seg = Math.max(0.05, (anchor.y - clipY) / N);
  if (!inited) initPoints();
  drawDots();
}
layout();
addEventListener('resize', layout);
addEventListener('langchange', () => { inited = false; yaw = yawTarget = yawVel = 0; layout(); });
addEventListener('modechange', e => { lightsFor(e.detail); drawDots(); });
lightsFor(root.dataset.mode);
if (reduce) for (let i = 0; i < 1500; i++) step(1 / 120);

/* ---------------- pointer ---------------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
let mx = 0, my = 0, hover = false, pointerIn = false;
function toNDC(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, cam); }
canvas.addEventListener('pointerdown', e => {
  toNDC(e); if (!ray.intersectObjects(hitTargets).length) return;
  dragging = true; dragMoved = 0; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing';
  ray.ray.intersectPlane(plane, target);
});
addEventListener('pointermove', e => {
  mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; pointerIn = true;
  dots.style.transform = `translate(${-mx * 14}px,${-my * 14}px)`;
  toNDC(e);
  if (dragging) { ray.ray.intersectPlane(plane, target); const dx = e.clientX - lastX; lastX = e.clientX; dragMoved += Math.abs(dx); yawVel += dx * 0.012; return; }
  hover = ray.intersectObjects(hitTargets).length > 0; canvas.style.cursor = hover ? 'grab' : '';
  // push charms away from the cursor
  const pz = new THREE.Plane(new THREE.Vector3(0, 0, 1), -(P[N].z + 0.1)), pt = new THREE.Vector3();
  if (ray.ray.intersectPlane(pz, pt)) CH.forEach(c => { tmp.copy(c.p); tmp.y -= c.hc; tmp.sub(pt); const d = tmp.length(); if (d < 0.6 && d > 1e-4) c.q.addScaledVector(tmp, -0.022 * (1 - d / 0.6) / d); });
});
const release = e => { if (!dragging) return; dragging = false; canvas.style.cursor = hover ? 'grab' : ''; if (dragMoved < 6) yawTarget = Math.round(yaw / Math.PI) * Math.PI + Math.PI; else yawTarget = Math.round(yaw / Math.PI) * Math.PI; };
addEventListener('pointerup', release); addEventListener('pointercancel', release);

/* ---------------- frame ---------------- */
let visible = true; new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(hero);
let last = performance.now(), acc = 0;
const ribPts = Array.from({ length: N + 1 }, () => new THREE.Vector3());
const curve = new THREE.CatmullRomCurve3(ribPts);
const samples = Array.from({ length: NS + 1 }, () => new THREE.Vector3()), tan = new THREE.Vector3(), side = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min((t - last) / 1000, 0.05); last = t;
  if (!visible) return;
  const live = document.body.classList.contains('ready') && !reduce;
  if (live) { acc += dt; while (acc >= 1 / 120) { step(1 / 120); acc -= 1 / 120; } }
  // badge pose
  up.subVectors(P[N], P[N + 1]).normalize(); q1.setFromUnitVectors(Y, up);
  if (live) { if (!dragging) yawVel += (yawTarget - yaw) * 9 * dt; yawVel *= Math.pow(0.12, dt); yaw += yawVel * dt; }
  q2.setFromAxisAngle(up, yaw); badge.quaternion.copy(q2).multiply(q1); badge.position.copy(P[N]);
  // ribbon (ends at the clasp top)
  for (let i = 0; i <= N; i++) ribPts[i].copy(P[i]);
  ribPts[N].copy(P[N]).addScaledVector(up, 0.12);
  curve.updateArcLengths();
  for (let i = 0; i <= NS; i++) curve.getPoint(i / NS, samples[i]);
  const reps = (anchor.y - P[N].y + 0.5) / 0.9;
  for (let i = 0; i <= NS; i++) {
    const a = samples[Math.max(0, i - 1)], b = samples[Math.min(NS, i + 1)];
    tan.subVectors(b, a).normalize(); side.crossVectors(tan, Z).normalize().multiplyScalar(RW / 2);
    const s = samples[i], k = i * 6;
    rpos[k] = s.x - side.x; rpos[k + 1] = s.y - side.y; rpos[k + 2] = s.z - side.z;
    rpos[k + 3] = s.x + side.x; rpos[k + 4] = s.y + side.y; rpos[k + 5] = s.z + side.z;
    const u = i / NS * reps, j = i * 4; ruv[j] = u; ruv[j + 1] = 0; ruv[j + 2] = u; ruv[j + 3] = 1;
  }
  ribGeo.attributes.position.needsUpdate = true; ribGeo.attributes.uv.needsUpdate = true; ribGeo.computeVertexNormals();
  // charms + links
  right.set(1, 0, 0).applyQuaternion(badge.quaternion);
  CH.forEach(c => {
    const a = tmp2.copy(P[N]).addScaledVector(right, c.ox); a.z += 0.05; a.y -= 0.06;
    const dir = tmp.subVectors(a, c.p).normalize();
    c.tw += ((c.p.x - c.q.x) * 60 - c.tw) * Math.min(1, dt * 4);
    c.mesh.position.copy(c.p); c.mesh.quaternion.setFromUnitVectors(Y, dir);
    c.mesh.rotateY(c.tw * 0.6);
    const n = c.links.length;
    c.links.forEach((m, i) => { m.position.lerpVectors(a, c.p, (i + 0.5) / n); m.quaternion.setFromUnitVectors(Y, dir); if (i % 2) m.rotateY(Math.PI / 2); });
  });
  renderer.render(scene, cam);
}
requestAnimationFrame(frame);
