// demo.js — laptop screen for the phone-to-phone BB84 demo (SIMULATION).
// Everything in the cinematic is a pure function of time t, so it can be replayed/scrubbed.
import * as THREE from '../player/vendor/three.module.min.js';

const Q = new URLSearchParams(location.search);
const SPEED = +Q.get('speed') || 1.7;   // default ~24 s total; ?speed=1 for the slow cut
const $ = id => document.getElementById(id);
const post = (p, b) => fetch(p, { method: 'POST', body: JSON.stringify(b || {}) }).catch(() => {});

// ------------------------------------------------------------------ simulation (real BB84 bookkeeping, ideal channel)
const rnd = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return a; };
function simulate(num) {
  let bits = BigInt(num).toString(2); if (bits.length < 8) bits = bits.padStart(8, '0');
  const L = bits.length, need = L + 8, rounds = [];
  let kept = 0;
  while (kept < need && rounds.length < 2000) {
    const r = rnd(3), a = r[0] & 1, ab = r[1] & 1, bb = r[2] & 1;
    const bobBit = ab === bb ? a : (crypto.getRandomValues(new Uint8Array(1))[0] & 1);
    const keep = ab === bb; if (keep) kept++;
    rounds.push({ a, ab, bb, bobBit, keep });
  }
  const keptIdx = rounds.map((r, i) => r.keep ? i : -1).filter(i => i >= 0);
  const sample = keptIdx.slice(0, 8), keyIdx = keptIdx.slice(8, 8 + L);
  const errors = sample.filter(i => rounds[i].a !== rounds[i].bobBit).length;
  const key = keyIdx.map(i => rounds[i].a), keyB = keyIdx.map(i => rounds[i].bobBit);
  const plain = [...bits].map(Number);
  const cipher = plain.map((b, i) => b ^ key[i]);
  const dec = cipher.map((b, i) => b ^ keyB[i]);
  const out = BigInt('0b' + dec.join('')).toString();
  const fp = parseInt(key.slice(0, 16).join('').padEnd(16, '0'), 2).toString(16).padStart(4, '0');
  return { num, bits, L, rounds, keptIdx, sample, keyIdx, errors, key, plain, cipher, out, fp };
}

// ------------------------------------------------------------------ timeline
const STAGES = [
  { id: 'number',  dur: 4.5, k: 'STAGE 1 / 7', t: 'Your number arrives', s: 'Sent from Alice’s phone to the quantum gateway.', tick: 0 },
  { id: 'bits',    dur: 5.5, k: 'STAGE 2 / 7', t: 'Number → bits', s: 'Every digit becomes 0s and 1s — the language of qubits.', tick: 1 },
  { id: 'photons', dur: 9,   k: 'STAGE 3 / 7', t: 'BB84 photons in flight', s: 'Alice polarises one photon per bit, in a random basis. Bob measures in a random basis.', tick: 2 },
  { id: 'sift',    dur: 7,   k: 'STAGE 4 / 7', t: 'Sifting + QBER check', s: 'Matching bases are kept. A sample is sacrificed to check for an eavesdropper.', tick: 3 },
  { id: 'key',     dur: 4.5, k: 'STAGE 5 / 7', t: 'A shared secret key', s: 'Alice and Bob now hold the same random key. Nobody else does.', tick: 4 },
  { id: 'encrypt', dur: 5.5, k: 'STAGE 6 / 7', t: 'Encrypting', s: 'Number bits XOR key bits → ciphertext that looks like pure noise.', tick: 5 },
  { id: 'deliver', dur: 4.5, k: 'STAGE 7 / 7', t: 'Decrypting at Bob', s: 'Cipher XOR key → the original number, safely delivered.', tick: 6 },
];
const T = []; let TOTAL = 0; for (const s of STAGES) { T.push(TOTAL); TOTAL += s.dur; }
const GAP = 30, X = i => i * GAP;           // station spacing along +x
const TR = 1.6;                              // portal transition seconds at the end of a stage

// ------------------------------------------------------------------ three.js world
const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b0d12); scene.fog = new THREE.Fog(0x0b0d12, 20, 85);
const cam = new THREE.PerspectiveCamera(55, 1, 0.1, 400);
scene.add(new THREE.AmbientLight(0x8890a8, 1.1));
const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(-5, 10, 12); scene.add(dl);
const ORANGE = 0xf08a3c, BLUE = 0x6fa8ff, GREEN = 0x5be3a0, PURPLE = 0xa98bff, RED = 0xff5a5a;

function resize() { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
function textTex(txt, { w = 512, h = 256, font = '600 150px Rajdhani, sans-serif', color = '#fff', glow } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; if (glow) { g.shadowColor = glow; g.shadowBlur = 24; }
  g.fillStyle = color; g.fillText(txt, w / 2, h / 2 + 6); const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}
function label(txt, color = '#cfd6e4', scale = 3) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTex(txt, { w: 512, h: 128, font: '600 64px Rajdhani, sans-serif', color }), transparent: true, depthWrite: false, fog: false }));
  s.scale.set(scale, scale / 4, 1); return s;
}
const cubeGeo = new THREE.BoxGeometry(0.42, 0.42, 0.42);
const matCache = {};
const cubeMat = c => matCache[c] || (matCache[c] = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.65, roughness: 0.35, metalness: 0.2 }));
function edgesOf(geo, color = 0x8fb4ff, op = 0.5) { return new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color, transparent: true, opacity: op })); }
function monolith(w, h, d, color = 0x8fb4ff) {
  const g = new THREE.Group(); const geo = new THREE.BoxGeometry(w, h, d);
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x141a28, transparent: true, opacity: 0.55, roughness: 0.2, metalness: 0.6 })));
  g.add(edgesOf(geo, color, 0.7)); return g;
}
function portal(x) { // glowing ring the camera flies through
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.07, 12, 72), new THREE.MeshBasicMaterial({ color: ORANGE }));
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.04, 8, 72), new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.8 }));
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: ORANGE, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })); halo.scale.set(11, 11, 1);
  g.add(ring, ring2, halo); g.rotation.y = Math.PI / 2; g.position.set(x, 0.9, 0); g.userData = { ring, ring2 }; return g;
}
// static world: grid, stars, floating glass shapes, portals, stations
const grid = new THREE.GridHelper(500, 250, 0x2a3556, 0x161c2e); grid.position.set(100, -1.7, 0); scene.add(grid);
{ const n = 900, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = -40 + Math.random() * 340; p[i * 3 + 1] = -3 + Math.random() * 28; p[i * 3 + 2] = -45 + Math.random() * 50; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0x9fb4ff, size: 0.09, transparent: true, opacity: 0.7 }))); }
const shapes = [];
{ const geos = [new THREE.OctahedronGeometry(1), new THREE.IcosahedronGeometry(1), new THREE.TetrahedronGeometry(1.1), new THREE.BoxGeometry(1.3, 1.3, 1.3)];
  for (let i = 0; i < 70; i++) {
    const geo = geos[i % geos.length], col = i % 3 ? BLUE : ORANGE, m = new THREE.Group();
    m.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.14, roughness: 0.1, metalness: 0.5 })), edgesOf(geo, col, 0.55));
    const s = 0.5 + Math.random() * 1.6; m.scale.setScalar(s);
    m.position.set(-15 + Math.random() * 250, -1 + Math.random() * 12, -(5 + Math.random() * 16));
    m.userData = { r: [Math.random() * 0.4, Math.random() * 0.4, Math.random() * 0.4], y0: m.position.y, ph: Math.random() * 6 }; shapes.push(m); scene.add(m);
  } }
const portals = []; for (let i = 0; i < STAGES.length - 1; i++) { const p = portal(X(i) + GAP / 2); portals.push(p); scene.add(p); }
function station(i, col = 0x8fb4ff) { const g = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 0.25, 48), new THREE.MeshStandardMaterial({ color: 0x141a28, transparent: true, opacity: 0.7, metalness: 0.5, roughness: 0.3 })); g.position.set(X(i), -1.55, 0); scene.add(g);
  const r = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.03, 8, 80), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.3 })); r.rotation.x = Math.PI / 2; r.position.set(X(i), -1.4, 0); scene.add(r); }
STAGES.forEach((_, i) => { if (i !== 2) station(i, i === 6 ? GREEN : 0x8fb4ff); });

// dynamic objects (rebuilt for each run)
let dyn = null; let SIM = null;
function disposeDyn() { if (!dyn) return; scene.remove(dyn.root); dyn = null; }
const pol = (() => { // polarisation glyph textures: [basis][bit]
  const mk = ang => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.translate(64, 64); g.rotate(ang); g.strokeStyle = '#fff'; g.lineWidth = 12; g.lineCap = 'round'; g.shadowColor = '#fff'; g.shadowBlur = 18;
    g.beginPath(); g.moveTo(-46, 0); g.lineTo(46, 0); g.stroke(); g.beginPath(); g.moveTo(34, -12); g.lineTo(48, 0); g.lineTo(34, 12); g.moveTo(-34, -12); g.lineTo(-48, 0); g.lineTo(-34, 12); g.lineWidth = 8; g.stroke(); return new THREE.CanvasTexture(c); };
  return [[mk(0), mk(Math.PI / 2)], [mk(-Math.PI / 4), mk(Math.PI / 4)]];   // Z basis: 0=horizontal,1=vertical ; X basis: 0=diagonal,1=anti-diagonal
})();

function build(sim) {
  disposeDyn();
  const root = new THREE.Group(); scene.add(root);
  const D = { root, sim };
  const n = sim.L;
  // stage 1: digit monoliths
  D.digits = []; const dg = [...sim.num];
  dg.forEach((ch, i) => { const g = new THREE.Group(); g.add(monolith(1.25, 2.3, 0.3, ORANGE));
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: textTex(ch, { w: 256, h: 256, font: '600 190px Rajdhani', color: '#ffb877', glow: '#f08a3c' }), transparent: true, depthWrite: false })); p.position.z = 0.17; g.add(p);
    g.position.set(X(0) + (i - (dg.length - 1) / 2) * 1.6, 0.9, 0); root.add(g); D.digits.push(g); });
  const lbl0 = label('FROM ALICE’S PHONE', '#98a1b2', 4); lbl0.position.set(X(0), 3.4, 0); root.add(lbl0);
  // bit cubes (plaintext) fly X0 -> grid X1 -> row X5
  const COLS = 10, gridPos = i => [X(1) + ((i % COLS) - (Math.min(n, COLS) - 1) / 2) * 0.78, 1.9 - Math.floor(i / COLS) * 0.78, 0];
  const rowPos = (st, y) => i => [X(st) + (i - (n - 1) / 2) * Math.min(0.62, 7.6 / n), y, 0];
  D.gridPos = gridPos; D.rowPos = rowPos;
  D.bits = sim.plain.map(b => { const m = new THREE.Mesh(cubeGeo, cubeMat(b ? ORANGE : BLUE)); m.scale.setScalar(0); root.add(m); return m; });
  D.keyC = sim.key.map(b => { const m = new THREE.Mesh(cubeGeo, cubeMat(b ? GREEN : 0x2a9d6c)); m.scale.setScalar(0); root.add(m); return m; });
  D.cipher = sim.cipher.map(b => { const m = new THREE.Mesh(cubeGeo, cubeMat(b ? PURPLE : 0x5b43c9)); m.scale.setScalar(0); root.add(m); return m; });
  D.keyB = sim.key.map(b => { const m = new THREE.Mesh(cubeGeo, cubeMat(b ? GREEN : 0x2a9d6c)); m.scale.setScalar(0); root.add(m); return m; });
  D.plainB = sim.plain.map(b => { const m = new THREE.Mesh(cubeGeo, cubeMat(b ? ORANGE : BLUE)); m.scale.setScalar(0); root.add(m); return m; });
  // stage 3: Alice, Bob, fibre, photons
  const A = monolith(2.2, 3.6, 0.6, ORANGE); A.position.set(X(2) - 10, 0.3, 0); const B = monolith(2.2, 3.6, 0.6, BLUE); B.position.set(X(2) + 10, 0.3, 0); root.add(A, B);
  const la = label('ALICE', '#f2b27a', 3); la.position.set(X(2) - 10, 2.8, 0); const lb = label('BOB', '#8fb4ff', 3); lb.position.set(X(2) + 10, 2.8, 0); root.add(la, lb);
  const fibre = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 18, 12), new THREE.MeshBasicMaterial({ color: 0x4a6cc0, transparent: true, opacity: 0.55 })); fibre.rotation.z = Math.PI / 2; fibre.position.set(X(2), 0.9, 0); root.add(fibre);
  const lf = label('FIBRE · SIMULATION', '#6b7385', 3.2); lf.position.set(X(2), -0.5, 0); root.add(lf);
  const R = sim.rounds.length; D.R = R; D.pDt = (STAGES[2].dur - 3.6) / R; D.pFly = 1.7;
  D.photons = sim.rounds.map(r => { const g = new THREE.Group();
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: r.ab ? ORANGE : BLUE, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })); glow.scale.set(1.8, 1.8, 1);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: pol[r.ab][r.a], color: 0xffffff, transparent: true, depthWrite: false })); sp.scale.set(0.9, 0.9, 1);
    g.add(glow, sp); g.visible = false; root.add(g); return g; });
  // stage 4: round cubes
  const SH = Math.min(24, R); D.SH = SH;
  D.rc = sim.rounds.slice(0, SH).map((r, i) => { const m = new THREE.Mesh(cubeGeo, cubeMat(r.ab ? ORANGE : BLUE)); m.userData.keep = r.keep; m.scale.setScalar(0); root.add(m); return m; });
  // stage 5: key object
  const key = new THREE.Group(); const bow = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.22, 16, 40), new THREE.MeshStandardMaterial({ color: GREEN, emissive: GREEN, emissiveIntensity: 0.6, metalness: 0.5, roughness: 0.3 }));
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.3, 0.3), bow.material); shaft.position.x = 2.0; const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.7, 0.3), bow.material); t1.position.set(2.7, -0.4, 0); const t2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.55, 0.3), bow.material); t2.position.set(2.1, -0.35, 0);
  key.add(bow, shaft, t1, t2); key.position.set(X(4) - 1.6, 1.2, 0); key.scale.setScalar(0); root.add(key); D.key = key;
  const kh = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: GREEN, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); kh.scale.set(9, 9, 1); kh.position.set(X(4), 1.2, 0); root.add(kh); D.keyHalo = kh;
  // stage 6: lock
  const lock = new THREE.Group(); const lb2 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.4, 0.7), new THREE.MeshStandardMaterial({ color: 0x2a3556, emissive: BLUE, emissiveIntensity: 0.25, metalness: 0.7, roughness: 0.3 }));
  const sh = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.12, 12, 28, Math.PI), new THREE.MeshStandardMaterial({ color: 0xcfd6e4, metalness: 0.8, roughness: 0.25 })); sh.position.y = 0.7; lock.add(lb2, sh); lock.position.set(X(5), 2.6, -4.5); lock.scale.setScalar(2); lock.visible = false; root.add(lock); D.lock = lock; D.shackle = sh;
  const lbl5 = label('XOR  =  ENCRYPT', '#98a1b2', 4); lbl5.position.set(X(5), 4.6, 0); root.add(lbl5);
  // stage 7: Bob monolith + result digits
  const Bm = monolith(3.2, 4.6, 0.6, GREEN); Bm.position.set(X(6), 1.1, -2.6); root.add(Bm); const lb7 = label('BOB’S PHONE', '#8fb4ff', 4); lb7.position.set(X(6), 4.1, -2.6); root.add(lb7);
  D.out = [...sim.out].map((ch, i, a) => { const g = new THREE.Group(); g.add(monolith(1.25, 2.3, 0.3, GREEN));
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: textTex(ch, { w: 256, h: 256, font: '600 190px Rajdhani', color: '#9ff0c8', glow: '#5be3a0' }), transparent: true, depthWrite: false })); p.position.z = 0.17; g.add(p);
    g.position.set(X(6) + (i - (a.length - 1) / 2) * 1.6, 0.4, 1.8); g.scale.setScalar(0); root.add(g); return g; });
  dyn = D; SIM = sim;
}

// ------------------------------------------------------------------ camera poses per stage [start, end] = {p, l}
const P = (p, l) => ({ p, l });
const POSES = [
  [P([X(0), 1.8, 9.5], [X(0), 0.8, 0]), P([X(0), 1.3, 7.2], [X(0), 0.9, 0])],
  [P([X(1), 3.0, 10], [X(1), 1.2, 0]), P([X(1), 2.3, 7.5], [X(1), 1.0, 0])],
  [P([X(2) - 12, 2.0, 8.5], [X(2) - 5, 0.9, 0]), P([X(2) + 12, 2.0, 8.5], [X(2) + 5, 0.9, 0])],
  [P([X(3), 2.0, 10.5], [X(3), 1.0, 0]), P([X(3), 1.8, 8], [X(3), 1.0, 0])],
  [P([X(4), 1.8, 9.5], [X(4), 1.1, 0]), P([X(4), 1.4, 6.8], [X(4), 1.1, 0])],
  [P([X(5), 2.4, 11], [X(5), 1.2, 0]), P([X(5), 2.0, 8.5], [X(5), 1.0, 0])],
  [P([X(6), 1.9, 10], [X(6), 1.0, 0]), P([X(6), 1.5, 7.2], [X(6), 0.9, 0])],
];
const lerp = (a, b, s) => a + (b - a) * s, ease = s => s * s * (3 - 2 * s), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp3 = (a, b, s) => [lerp(a[0], b[0], s), lerp(a[1], b[1], s), lerp(a[2], b[2], s)];
function stageAt(t) { let k = 0; while (k < STAGES.length - 1 && t >= T[k + 1]) k++; return k; }
const camTmp = new THREE.Vector3();
function cameraAt(t) {
  const k = stageAt(t), u = t - T[k], d = STAGES[k].dur, [a, b] = POSES[k];
  const dolly = clamp(u / (d - TR * 0.5));
  let p = lerp3(a.p, b.p, ease(dolly)), l = lerp3(a.l, b.l, ease(dolly));
  if (k < STAGES.length - 1 && u > d - TR) {
    const s = ease((u - (d - TR)) / TR), n = POSES[k + 1][0];
    p = lerp3(b.p, n.p, s); l = lerp3(b.l, n.l, s);
    const dip = Math.sin(Math.PI * s); p[2] *= 1 - 0.9 * dip; p[1] = lerp(p[1], 0.9, dip * 0.8); l[0] = lerp(l[0], p[0] + 10, dip * 0.8);
  }
  cam.position.set(p[0] + Math.sin(t * 0.7) * 0.18, p[1] + Math.sin(t * 0.9) * 0.1, p[2]); cam.lookAt(l[0], l[1], l[2]);
}

// ------------------------------------------------------------------ per-frame scene update (pure in t)
function pos(m, p) { m.position.set(p[0], p[1], p[2]); }
function fly(m, t, t0, dur, from, to, arc = 2.5, sc = 1) { // returns true when visible
  if (t < t0) { m.scale.setScalar(0); return false; }
  const s = clamp((t - t0) / dur), e = ease(s);
  m.position.set(lerp(from[0], to[0], e), lerp(from[1], to[1], e) + Math.sin(Math.PI * e) * arc, lerp(from[2], to[2], e));
  m.scale.setScalar(sc * Math.min(1, 0.15 + s * 4)); return true;
}
function update(t) {
  const D = dyn; if (!D) return;
  const sim = D.sim, n = sim.L, FT = 1.35;
  // S1 digits
  D.digits.forEach((g, i) => { const s = clamp((t - 0.3 - i * 0.12) / 0.5); g.scale.setScalar(ease(s) || 0.0001); g.position.y = 0.9 + Math.sin(t * 1.4 + i) * 0.08; g.visible = t < T[1] + 0.4;
    g.rotation.y = Math.sin(t * 0.8 + i) * 0.12; });
  // S2 bits: digit -> grid, hold, -> X5 row
  D.bits.forEach((m, i) => {
    const dI = Math.floor(i * D.digits.length / n), from = [D.digits[dI].position.x, 1.0, 0], g = D.gridPos(i), r = D.rowPos(5, 2.4)(i);
    if (t < T[5] - FT) { if (!fly(m, t, T[1] - 1.5 + i * 0.045, FT, from, g, 3)) return; }
    else fly(m, t, T[5] - FT + i * 0.02, FT, g, r, 2.5);
    if (t >= T[5] - FT) { if (t > T[5] - FT + i * 0.02 + FT) pos(m, r); }
    if (t > T[1] - 1.5 + i * 0.045 + FT && t < T[5] - FT) { pos(m, g); m.position.y += Math.sin(t * 2 + i) * 0.05; m.scale.setScalar(1); }
  });
  // S3 photons
  const t3 = T[2] + 0.5; let arrived = 0;
  D.photons.forEach((g, i) => { const t0 = t3 + i * D.pDt, s = (t - t0) / D.pFly;
    if (s < 0 || s > 1) { g.visible = false; if (s > 1) arrived++; return; }
    g.visible = true; g.position.set(lerp(X(2) - 8.8, X(2) + 8.8, s), 0.9 + Math.sin(s * 40 + i) * 0.03, 0.001 * i); const sc = 0.5 + Math.sin(Math.PI * s) * 0.6; g.scale.setScalar(sc); });
  D.arrived = arrived;
  // S4 sifting cubes
  const t4 = T[3] + 0.8, row = i => [X(3) + (i - (D.SH - 1) / 2) * 0.62, 0.9, 0];
  const sampleSet = new Set(sim.sample.filter(i => i < D.SH));
  D.rc.forEach((m, i) => { const born = T[3] - 0.9 + i * 0.03; if (t < born) { m.scale.setScalar(0); return; }
    const r = row(i); let y = r[1], sc = clamp((t - born) / 0.4), col;
    const rv = t4 + i * 0.16;
    if (t > rv) { const s = ease(clamp((t - rv) / 0.5)); y = m.userData.keep ? lerp(0.9, 2.5, s) : lerp(0.9, -0.9, s); sc *= m.userData.keep ? 1 + 0.2 * s : 1 - 0.55 * s; m.material = cubeMat(m.userData.keep ? ORANGE : 0x3a4254); }
    if (m.userData.keep && sampleSet.has(i) && t > T[3] + 4.6) { const s = ease(clamp((t - T[3] - 4.6) / 0.8)); y = lerp(2.5, 4.6, s); sc *= 1 - 0.4 * s; m.material = cubeMat(0xffffff); }
    if (t > T[4] - 1.0) sc *= 1 - ease(clamp((t - T[4] + 1.0) / 0.9));
    m.position.set(r[0], y, r[2]); m.scale.setScalar(Math.max(sc, 0.0001)); });
  // S5 key orbit (and moves to X5 row y=1.1)
  const kc = D.keyC, kt0 = T[4] - 0.6;
  kc.forEach((m, i) => {
    const ang = (i / n) * Math.PI * 2 + t * 0.9, orb = [X(4) + Math.cos(ang) * 3.1, 1.2 + Math.sin(ang * 2) * 0.5, Math.sin(ang) * 2.6], rowp = D.rowPos(5, 1.0)(i), c = [X(4), 1.2, 0];
    if (t < kt0) { m.scale.setScalar(0); return; }
    if (t < T[4] + 2.6) { const s = ease(clamp((t - kt0) / 1.0)); m.position.set(lerp(c[0] - 6, orb[0], s), lerp(1.2, orb[1], s), lerp(0, orb[2], s)); m.scale.setScalar(s); }
    else if (t < T[5] - FT + 0.1) { const s = ease(clamp((t - T[4] - 2.6) / 1.2)); const o2 = [X(4) + Math.cos(ang) * 3.1 * (1 - s * 0.6), orb[1], Math.sin(ang) * 2.6 * (1 - s * 0.6)]; m.position.set(...o2); m.scale.setScalar(1); }
    else fly(m, t, T[5] - FT + i * 0.02, FT, [X(4) + Math.cos(((i / n) * Math.PI * 2) + (T[5] - FT) * 0.9) * 1.2, 1.2, 0], rowp, 2);
  });
  const ks = ease(clamp((t - T[4] - 0.6) / 1.4)) * (1 - ease(clamp((t - T[5] + 0.3) / 1.0)));
  D.key.scale.setScalar(Math.max(0.0001, ks * 1.15)); D.key.rotation.y = t * 0.8; D.key.rotation.z = Math.sin(t) * 0.1; D.keyHalo.material.opacity = ks * 0.55;
  // S6 cipher row y=-0.1 at X5 appears with xor sweep; then flies to X6 row y=2.4
  D.cipher.forEach((m, i) => { const ts = T[5] + 1.3 + i * 0.07, r = D.rowPos(5, -0.1)(i), r6 = D.rowPos(6, 2.6)(i);
    if (t < ts) { m.scale.setScalar(0); return; }
    if (t < T[6] - FT) { pos(m, r); m.scale.setScalar(ease(clamp((t - ts) / 0.3))); }
    else fly(m, t, T[6] - FT + i * 0.02, FT, r, r6, 3);
  });
  // plaintext + key fade after xor (they hold until delivery transitions)
  const xorDone = T[5] + 1.3 + n * 0.07 + 0.3;
  if (t > xorDone && t < T[6] + 0.3) { const f = 1 - ease(clamp((t - xorDone - 0.4) / 0.8)); if (t > T[5] - FT + 0.8) { D.bits.forEach(m => m.scale.setScalar(Math.max(0.0001, f))); kc.forEach(m => m.scale.setScalar(Math.max(0.0001, f))); } }
  if (t >= T[6] - 0.2) { D.bits.forEach(m => m.scale.setScalar(0)); kc.forEach(m => m.scale.setScalar(0)); }
  const ls = ease(clamp((t - T[5] - 0.5) / 0.7)); D.lock.visible = t > T[5] + 0.3 && t < T[6] + 0.4; D.lock.scale.setScalar(Math.max(0.0001, 2 * ls));
  D.shackle.position.y = t < xorDone ? 1.05 : lerp(1.05, 0.7, ease(clamp((t - xorDone) / 0.5))); D.lock.rotation.y = Math.sin(t * 0.8) * 0.25;
  // S7: key at Bob, XOR back, digits
  const kb0 = T[6] - 0.2;
  D.keyB.forEach((m, i) => { const r = D.rowPos(6, 1.2)(i); const s = ease(clamp((t - kb0 - i * 0.02) / 0.5)); pos(m, r); m.scale.setScalar(Math.max(0.0001, s)); });
  const xb = T[6] + 1.0;
  D.plainB.forEach((m, i) => { const r = D.rowPos(6, -0.1)(i), ts = xb + i * 0.06; pos(m, r); m.scale.setScalar(Math.max(0.0001, ease(clamp((t - ts) / 0.3)))); });
  const dg0 = T[6] + 1.0 + n * 0.06 + 0.6;
  D.out.forEach((g, i) => { const s = ease(clamp((t - dg0 - i * 0.12) / 0.5)); g.scale.setScalar(Math.max(0.0001, s)); g.position.y = 0.4 + Math.sin(t * 1.5 + i) * 0.06; });
  // portals pulse
  portals.forEach((p, i) => { p.userData.ring.rotation.z = t * 0.6; p.userData.ring2.rotation.z = -t * 0.9; });
  // floating shapes
  shapes.forEach(m => { const u = m.userData; m.rotation.x += u.r[0] * 0.004; m.rotation.y += u.r[1] * 0.004; m.position.y = u.y0 + Math.sin(t * 0.4 + u.ph) * 0.4; });
}

// ------------------------------------------------------------------ HUD
const pctWeights = (() => { const w = []; let a = 0; for (const s of STAGES) { w.push(a / TOTAL); a += s.dur; } return w; })();
let lastStage = -1, lastData = 0;
const bitStr = (arr, cls) => arr.map(b => `<span class="${cls ? cls[b] : (b ? 'bit1' : 'bit0')}">${b}</span>`).join('');
const spaced = s => s.replace(/(.{4})/g, '$1 ').trim();
function hud(t) {
  const k = stageAt(t), st = STAGES[k], pct = clamp(t / TOTAL) * 100;
  if (k !== lastStage) { lastStage = k; $('sK').textContent = st.k; $('sT').textContent = st.t; $('sS').textContent = st.s; [...$('ticks').children].forEach((e, i) => e.classList.toggle('on', i <= k)); $('lLbl').textContent = ['RECEIVING NUMBER', 'CONVERTING TO BITS', 'TRANSMITTING PHOTONS', 'SIFTING + QBER CHECK', 'DERIVING KEY', 'ENCRYPTING', 'DECRYPTING AT BOB'][k]; }
  $('bar').style.width = pct + '%'; $('lPct').textContent = Math.floor(pct) + '%';
  if (performance.now() - lastData < 90) return; lastData = performance.now();
  const sim = SIM, D = dyn; let h = '', b = '';
  const u = t - T[k];
  if (k === 0) { h = 'INCOMING MESSAGE'; b = `<div style="font-size:34px" class="bit1">${sim.num}</div><div class="dim">decimal · ${sim.num.length} digits</div>`; }
  if (k === 1) { const shown = Math.min(sim.L, Math.max(0, Math.floor((u + 1.5) / 0.045))); h = 'BINARY'; b = `<div>${sim.num} <span class="dim">→</span></div><div class="mono" style="font-size:17px;word-break:break-all">${spaced(sim.bits.slice(0, shown)).replace(/[01]/g, c => `<span class="bit${c}">${c}</span>`)}</div><div class="dim">${sim.L} bits</div>`; }
  if (k === 2) { const a = D.arrived, last = sim.rounds.slice(Math.max(0, a - 5), a);
    h = `PHOTON ${a} / ${D.R}`; b = `<table class="mono" style="font-size:13px;width:100%"><tr class="dim"><td>#</td><td>bit</td><td>Alice</td><td>Bob</td></tr>${last.map((r, i) => `<tr><td class="dim">${a - last.length + i + 1}</td><td class="bit${r.a}">${r.a}</td><td>${r.ab ? '×' : '+'}</td><td>${r.bb ? '×' : '+'}</td></tr>`).join('')}</table><div class="dim" style="margin-top:6px">+ = rectilinear · × = diagonal basis</div>`; }
  if (k === 3) { const sc = clamp((u - 0.8) / 0.16, 0, D.SH), visible = Math.floor(sc); const kept = sim.rounds.slice(0, visible).filter(r => r.keep).length;
    const keptAll = sim.keptIdx.length, samp = u > 4.6;
    h = 'SIFTING'; b = `<div>Rounds checked <b>${Math.min(visible, D.SH)}</b>/${D.R} · kept <b class="bit1">${kept}</b> · discarded <b class="dim">${visible - kept}</b></div>
      <div class="dim">full run: ${keptAll} of ${D.R} rounds had matching bases (${Math.round(100 * keptAll / D.R)}%)</div>
      <div style="margin-top:8px">${samp ? `QBER sample: <b>8</b> bits revealed publicly &rarr; <b class="${sim.errors ? 'bad' : 'ok'}">${sim.errors} error${sim.errors === 1 ? '' : 's'}</b>` : '<span class="dim">comparing a sample…</span>'}</div>
      <div style="font-size:30px;font-weight:600" class="${samp ? (sim.errors ? 'bad' : 'ok') : 'dim'}">QBER ${samp ? (100 * sim.errors / 8).toFixed(1) + '%' : '…'}</div>
      <div class="${samp ? 'ok' : 'dim'}">${samp ? (sim.errors / 8 < 0.11 ? '✓ below 11% limit · no eavesdropper detected · channel accepted' : '✗ too high — abort') : ''}</div>
      <div class="dim" style="font-size:12px;margin-top:6px">demo uses an ideal channel and an 8-bit sample; revealed bits are thrown away</div>`; }
  if (k === 4) { h = 'SHARED KEY'; b = `<div class="mono" style="word-break:break-all;font-size:16px">${bitStr(sim.key.slice(0, Math.floor(Math.min(sim.L, u * 12 + 6))), ['bit0', 'bit1'].map(() => 'ok'))}</div><div class="dim">${sim.L} bits · same on Alice and Bob</div><div style="margin-top:6px">fingerprint <b class="ok mono">${sim.fp}</b></div>`; }
  if (k === 5) { const shown = clamp(Math.floor((u - 1.3) / 0.07), 0, sim.L); h = 'XOR'; b = `<div class="mono" style="word-break:break-all;font-size:15px"><div class="dim">number&nbsp; ${bitStr(sim.plain)}</div><div class="dim">key&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${bitStr(sim.key, ['ok', 'ok'])}</div><div>cipher&nbsp;&nbsp; <span style="color:#a98bff">${sim.cipher.slice(0, shown).join('')}</span></div></div><div class="dim" style="margin-top:6px">ciphertext looks random — useless to anyone without the key</div>`; }
  if (k === 6) { const shown = clamp(Math.floor((u - 1.0) / 0.06), 0, sim.L); const outShown = u > 1.0 + sim.L * 0.06 + 0.6; h = 'DECRYPT'; b = `<div class="mono" style="word-break:break-all;font-size:15px"><div style="color:#a98bff">cipher ${sim.cipher.join('')}</div><div class="ok">key&nbsp;&nbsp;&nbsp;&nbsp; ${sim.key.join('')}</div><div>number ${bitStr(sim.plain.slice(0, shown))}</div></div><div style="margin-top:8px;font-size:30px;font-weight:600" class="ok">${outShown ? sim.out : '…'}</div>`; }
  $('dH').textContent = h; $('dB').innerHTML = b;
}

// ------------------------------------------------------------------ run control
let mode = 'lobby', tStart = 0, tNow = 0, lastPost = 0, lastPct = -1, finished = false;
function startRun(num) {
  const sim = simulate(num); build(sim);
  mode = 'cine'; finished = false; tStart = performance.now(); lastStage = -1; lastPct = -1;
  $('lobby').style.display = 'none'; $('cine').style.display = 'block'; $('done').style.display = 'none';
  window.__lastSim = sim;
}
async function finishRun() {
  finished = true;
  const sim = SIM;
  await post('/api/deliver', { num: sim.out, key: sim.fp });
  $('dSub').textContent = `${sim.out} delivered · key fingerprint ${sim.fp} · QBER ${(100 * sim.errors / 8).toFixed(1)}%`;
  $('done').style.display = 'flex'; const f = $('flash'); f.style.transition = 'none'; f.style.opacity = '.55'; requestAnimationFrame(() => { f.style.transition = 'opacity 1s'; f.style.opacity = '0'; });
  window.__done = true;
}
function toLobby() { mode = 'lobby'; $('cine').style.display = 'none'; $('lobby').style.display = 'flex'; disposeDyn(); post('/api/reset'); }

function frame(now) {
  requestAnimationFrame(frame);
  if (mode === 'cine') {
    let t = (now - tStart) / 1000 * SPEED; if (t >= TOTAL) { t = TOTAL - 0.001; if (!finished) finishRun(); }
    tNow = t; update(t); cameraAt(t); hud(t);
    const pct = Math.floor(clamp(t / TOTAL) * 100);
    if (!finished && pct !== lastPct && now - lastPost > 200) { lastPct = pct; lastPost = now; post('/api/progress', { pct, stage: STAGES[stageAt(t)].t }); }
  } else {
    const t = now / 1000; shapes.forEach(m => { m.rotation.y += 0.002; });
    cam.position.set(Math.sin(t * 0.12) * 5, 1.6 + Math.sin(t * 0.2) * 0.3, 12); cam.lookAt(0, 1, 0);
    portals.forEach(p => { p.userData.ring.rotation.z = t * 0.6; });
  }
  renderer.render(scene, cam);
}
requestAnimationFrame(frame);

// ------------------------------------------------------------------ lobby: QR + connection
let urls = [], urlIdx = 0;
function drawQR() {
  const base = urls[urlIdx]; if (!base) return;
  const link = base + '/demo/phone.html';
  const q = qrcode(0, 'M'); q.addData(link); q.make(); $('qr').innerHTML = q.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
  $('url').textContent = link; $('urlHint').textContent = urls.length > 1 ? `click the address to try another network (${urlIdx + 1}/${urls.length})` : 'scan with the phone camera';
}
$('url').onclick = () => { if (urls.length > 1) { urlIdx = (urlIdx + 1) % urls.length; drawQR(); } };
function setPill(id, on, txt) { const e = $(id); e.classList.toggle('on', !!on); e.querySelector('.t').textContent = txt; }
function roster(m) { setPill('pA', m.sender, m.sender ? 'connected' : 'waiting…'); setPill('pB', m.receiver, m.receiver ? 'connected' : 'waiting…'); }
(async function init() {
  try {
    const info = await (await fetch('/api/info', { cache: 'no-store' })).json();
    urls = info.urls || []; if (location.hostname && !['localhost', '127.0.0.1', ''].includes(location.hostname) && !urls.includes(location.origin)) urls.unshift(location.origin);
    if (!urls.length) urls = [location.origin];
    drawQR(); roster(info);
    const es = new EventSource('/api/events?kind=laptop&id=laptop');
    es.onmessage = e => { const m = JSON.parse(e.data); if (m.type === 'roster') roster(m); else if (m.type === 'send') startRun(m.num); };
  } catch (e) {
    $('offline').classList.remove('hide');
    $('offline').innerHTML = 'The relay server is not running, so phones cannot connect. On this laptop run <b>node demo/server.js</b> and open <b>http://localhost:8080/demo/</b>. You can still preview the animation below.';
    $('qr').innerHTML = '<div style="width:260px;height:260px;display:flex;align-items:center;justify-content:center;color:#333;font:600 20px Rajdhani">server offline</div>'; $('url').textContent = 'node demo/server.js';
  }
})();
$('bSwap').onclick = () => post('/api/reset', { swap: true });
$('bTest').onclick = () => startRun(String(100000 + Math.floor(Math.random() * 899999)));
$('bStory').onclick = () => { location.href = '../player/index.html'; };
$('bBack').onclick = toLobby;
window.__demo = { startRun, simulate, get t() { return tNow; }, TOTAL };
