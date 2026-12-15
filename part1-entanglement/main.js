// Part 1 · Entanglement explainer — a scripted 3D simulation (Three.js).
// Physics model: ideal Bell state |Φ+> = (|00>+|11>)/√2 measured with linear analysers at
// angles θA, θB. Each side's result is 50/50 on its own; P(same) = cos²(θA − θB).
// Nothing is signalled: Bob's marginal statistics never depend on Alice's angle.
// The whole animation is a pure function of time t, so it can be rendered frame by frame.

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { Pass } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ---------------------------------------------------------------- params
const params = new URLSearchParams(location.search);
const RECORD = params.has('record');
const SEED = parseInt(params.get('seed') || '2026', 10);
const NEXT = params.get('next');
const DURATION = 128;
if (RECORD) document.body.classList.add('record');

// ---------------------------------------------------------------- helpers
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * u * (u * (u * 6 - 15) + 10); };
const win = (t, a, b, f = 0.4) => smooth(a, a + f, t) * (1 - smooth(b - f, b, t));
const DEG = Math.PI / 180;
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rng = mulberry32(SEED);

// ---------------------------------------------------------------- script: angles & events
// Alice's analyser angle (degrees) over time, near and far scenes. Bob stays at 0°.
const angleNear = t => 90 * clamp((t - 44) / 18) * (1 - smooth(63, 65.5, t));
const angleFar = t => lerp(0, 60, smooth(97, 98.5, t)) * (1 - smooth(105, 105.5, t));

// One measured pair of the ideal Bell state.
function measurePair(thA, thB) {
  const a = rng() < 0.5 ? 1 : 0;                       // Alice: 50/50
  const same = rng() < Math.cos((thA - thB) * DEG) ** 2; // P(same) = cos²(θA−θB)
  return { a, b: same ? a : 1 - a };
}
function stream(seg, t0, t1, dt, travel, angA) {
  const out = [];
  for (let t = t0; t < t1 - 1e-9; t += dt) {
    const thA = angA(t), thB = 0;
    out.push({ seg, emit: t, arrive: t + travel, mA: t + travel, mB: t + travel, thA, thB, ...measurePair(thA, thB) });
  }
  return out;
}
const near = [
  // the first, slow pair: Alice measures at 24 s, Bob at 28 s
  { seg: 'same', emit: 6.0, arrive: 6.7, mA: 24.0, mB: 28.0, thA: 0, thB: 0, a: 1, b: 1 },
  ...stream('same', 32, 41, 0.5, 0.35, () => 0),
  ...stream('rotate', 44, 63, 0.12, 0.3, angleNear),
  ...stream('splitNear', 106.6, 119, 0.32, 0.35, () => 0),
];
const far = [
  ...stream('farSame', 84.5, 97, 0.3, 0.7, () => 0),
  ...stream('farRot', 98.6, 104.6, 0.24, 0.7, angleFar),
  ...stream('splitFar', 106.6, 119, 0.32, 0.7, () => 0),
];

// ---------------------------------------------------------------- captions & cards
const CAPTIONS = [
  [5.6, 9.6, 'A source makes two qubits at the same instant.'],
  [9.6, 14, 'They are entangled: they share one quantum state instead of having one each.'],
  [14, 19, 'Alone, neither qubit has a definite answer yet. Measure one and you get 0 or 1 at random, 50/50.'],
  [19, 23.8, 'Alice measures her qubit first.'],
  [23.8, 27.8, 'Her result is random: 1. Bob\'s qubit looks exactly as before. Nothing he can check has changed.'],
  [27.8, 31.8, 'Now Bob measures in the same direction. He also gets 1.'],
  [32, 36.2, 'Repeat with fresh pairs. Every single result is random…'],
  [36.2, 41.4, '…but Alice and Bob agree every time.'],
  [41.6, 44, 'Now change one side.'],
  [44, 48.5, 'Alice turns her detector. Bob leaves his alone.'],
  [48.5, 52.8, 'The further she turns, the less they agree: the match rate follows cos²θ.'],
  [52.8, 57.5, 'At 45° their answers match only half the time: a pure coin toss.'],
  [57.5, 62.4, 'At 90° they always disagree. Yet Bob\'s own bits stay 50/50 the whole time.'],
  [62.4, 66.2, 'Bob cannot tell what Alice did. No message travels; the link shows only when they compare notes.'],
  [66.2, 71, 'Now pull them apart.'],
  [71, 76, 'A metre. A kilometre. A continent. Does the link get weaker?'],
  [78.6, 84, 'In 2017 the Micius satellite sent entangled photons to two ground stations 1,203 km apart.'],
  [84, 90, 'Same rule as on the bench: same measuring direction, same answer.'],
  [90, 97, 'And each station\'s bits, on their own, still look like coin flips.'],
  [97, 102.5, 'Alice turns her detector to 60°. Agreement drops to cos²60° = 25%, just as it did up close.'],
  [102.5, 105.2, 'Distance does not change the statistics.'],
  [106.6, 112, 'Side by side: a pair on the bench and a pair 1,203 km apart, same measuring direction.'],
  [112, 118.8, 'Same agreement. Same randomness. Entanglement does not care how far apart they are.'],
];

// ---------------------------------------------------------------- renderer
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: RECORD });
renderer.setPixelRatio(RECORD ? 1 : Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

// glow sprite texture
function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(255,255,255,0.75)');
  gr.addColorStop(0.45, 'rgba(255,255,255,0.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const GLOW = glowTexture();
const ORANGE = new THREE.Color(0xff8a3a), BLUE = new THREE.Color(0x5f9dff), WHITE = new THREE.Color(0xffffff);
const glowSprite = (color, scale, opacity = 1) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(scale); return s;
};

// ================================================================ NEAR SCENE (optical bench)
const sNear = new THREE.Scene();
sNear.background = new THREE.Color(0x020203);
sNear.fog = new THREE.Fog(0x020203, 28, 80);
sNear.environment = envTex;
sNear.environmentIntensity = 0.35;
const camNear = new THREE.PerspectiveCamera(35, 16 / 9, 0.05, 400);

sNear.add(new THREE.HemisphereLight(0x8090b0, 0x0a0a0a, 0.35));
const key = new THREE.SpotLight(0xfff1e0, 260, 40, 0.75, 0.6, 1.6); key.position.set(0, 12, 6); key.target.position.set(0, 0, 0); sNear.add(key, key.target);
const rim = new THREE.DirectionalLight(0x4f7bff, 1.1); rim.position.set(-8, 5, -10); sNear.add(rim);
const warm = new THREE.PointLight(0xff8a3a, 6, 9, 1.5); warm.position.set(0, 2.2, 1.0); sNear.add(warm);

// optical table with hole grid
function holeTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#5b606a'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rng() < 0.5 ? 255 : 0},${rng() < 0.5 ? 255 : 0},255,0.025)`; g.fillRect(rng() * 128, rng() * 128, 1, 1); }
  const gr = g.createRadialGradient(64, 64, 6, 64, 64, 20); gr.addColorStop(0, '#0b0c0f'); gr.addColorStop(0.75, '#16181d'); gr.addColorStop(1, 'rgba(91,96,106,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 20, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const TW = 48, TD = 14;
const holes = holeTexture(); holes.repeat.set(TW * 1.6, TD * 1.6);
const table = new THREE.Mesh(new THREE.BoxGeometry(TW, 0.5, TD), [
  new THREE.MeshStandardMaterial({ color: 0x23262c, metalness: 0.6, roughness: 0.5 }), new THREE.MeshStandardMaterial({ color: 0x23262c, metalness: 0.6, roughness: 0.5 }),
  new THREE.MeshStandardMaterial({ map: holes, metalness: 0.75, roughness: 0.38 }), new THREE.MeshStandardMaterial({ color: 0x1a1c20 }),
  new THREE.MeshStandardMaterial({ color: 0x2a2d33, metalness: 0.6, roughness: 0.5 }), new THREE.MeshStandardMaterial({ color: 0x2a2d33, metalness: 0.6, roughness: 0.5 }),
]);
table.position.y = -0.25; sNear.add(table);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x07080a, roughness: 0.9 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -4; sNear.add(floor);

// soft light pools on the table
function pool(x, z, s, color, op) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: GLOW, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.012, z); sNear.add(m); return m;
}
pool(0, 0, 9, 0xffe8d0, 0.16);

const metal = new THREE.MeshStandardMaterial({ color: 0x2b2e34, metalness: 0.9, roughness: 0.32 });
const chrome = new THREE.MeshStandardMaterial({ color: 0xb9c0cb, metalness: 1.0, roughness: 0.18 });
const QY = 1.6; // height of the beam line

// source: pump laser + nonlinear crystal
const source = new THREE.Group(); sNear.add(source);
{
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, QY - 0.3, 20), chrome); post.position.y = (QY - 0.3) / 2; source.add(post);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.08, 32), metal); base.position.y = 0.04; source.add(base);
  const housing = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), new THREE.MeshPhysicalMaterial({ color: 0xaab8cc, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.18, clearcoat: 1, depthWrite: false }));
  housing.position.y = QY; source.add(housing);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.62, 0.62, 0.62)), new THREE.LineBasicMaterial({ color: 0x8892a0, transparent: true, opacity: 0.5 }));
  edges.position.y = QY; source.add(edges);
  const laser = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.3, 24), metal); laser.rotation.x = Math.PI / 2; laser.position.set(0, QY, -2.3); source.add(laser);
  const lpost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, QY, 16), chrome); lpost.position.set(0, QY / 2, -2.3); source.add(lpost);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.35, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff6a2a).multiplyScalar(3), toneMapped: false }));
  beam.rotation.x = Math.PI / 2; beam.position.set(0, QY, -0.98); source.add(beam);
}
const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.17), new THREE.MeshStandardMaterial({ color: 0xffb070, emissive: 0xff7a2a, emissiveIntensity: 1.5, metalness: 0.2, roughness: 0.2 }));
crystal.position.y = QY; source.add(crystal);
const crystalGlow = glowSprite(ORANGE, 1.2, 0.8); crystalGlow.position.y = QY; source.add(crystalGlow);

// a qubit station: glass sphere + measurement ring + Bloch arrow + probability cloud
function makeQubit() {
  const g = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, QY - 1.1, 16), chrome); post.position.y = (QY - 1.1) / 2; g.add(post);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.07, 32), metal); base.position.y = 0.035; g.add(base);
  const holder = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.25, 0.16), metal); holder.position.y = QY - 1.15; g.add(holder);

  const head = new THREE.Group(); head.position.y = QY; g.add(head);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.055, 18, 120), new THREE.MeshStandardMaterial({ color: 0x1f2228, metalness: 0.85, roughness: 0.3 }));
  head.add(ring);
  const ringGlowMat = new THREE.MeshBasicMaterial({ color: WHITE.clone(), transparent: true, opacity: 0.35, toneMapped: false });
  const ringGlow = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.014, 8, 160), ringGlowMat); ringGlow.position.z = 0.05; head.add(ringGlow);
  // analyser axis: two pegs on the ring + faint guide line
  const axis = new THREE.Group(); head.add(axis);
  const pegMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb27a).multiplyScalar(2.2), toneMapped: false });
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.24, 0.1), pegMat); p.position.y = s * 1.0; axis.add(p); }
  const guide = new THREE.Mesh(new THREE.PlaneGeometry(0.008, 1.76), new THREE.MeshBasicMaterial({ color: 0xffb27a, transparent: true, opacity: 0.25, depthWrite: false }));
  guide.position.z = -0.02; axis.add(guide);

  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.6, 48, 32), new THREE.MeshPhysicalMaterial({ color: 0xd6deea, metalness: 0, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.2, envMapIntensity: 2.2, depthWrite: false }));
  head.add(glass);
  const core = glowSprite(WHITE, 1.4, 0.35); head.add(core);

  // probability cloud (unmeasured)
  const cloud = new THREE.Group(); head.add(cloud);
  const cloudMats = [];
  for (let k = 0; k < 2; k++) {
    const N = 170, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { let x, y, z; do { x = rng() * 2 - 1; y = rng() * 2 - 1; z = rng() * 2 - 1; } while (x * x + y * y + z * z > 1); pos.set([x * 0.5, y * 0.5, z * 0.5], i * 3); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ map: GLOW, size: 0.09, color: k ? 0xffb27a : 0x9cc0ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
    cloudMats.push(m); const pts = new THREE.Points(geo, m); cloud.add(pts);
  }
  // Bloch arrow (after measurement)
  const arrow = new THREE.Group(); head.add(arrow);
  const arrowMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: ORANGE.clone(), emissiveIntensity: 2.2, metalness: 0.3, roughness: 0.3 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.42, 16), arrowMat); shaft.position.y = 0.21; arrow.add(shaft);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.2, 24), arrowMat); tip.position.y = 0.5; arrow.add(tip);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), arrowMat); arrow.add(ball);
  const flash = glowSprite(ORANGE, 2.5, 0); head.add(flash);
  return { g, head, ring, ringGlowMat, axis, glass, core, cloud, cloudMats, arrow, arrowMat, flash };
}
const QA = makeQubit(), QB = makeQubit();
sNear.add(QA.g, QB.g);

// entanglement thread: beaded glowing curve between the two qubits
function makeThread(scene, n, size) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({ map: GLOW, size, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 1 });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  const lgeo = new THREE.BufferGeometry(); lgeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const line = new THREE.Line(lgeo, new THREE.LineBasicMaterial({ color: 0xff9a55, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }));
  line.frustumCulled = false; scene.add(line);
  return { n, geo, mat, pts, line, lgeo };
}
const threadNear = makeThread(sNear, 220, 0.11);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _p = new THREE.Vector3(), _up = new THREE.Vector3();
function updateThread(th, A, B, t, amp, bright, bow = 0, upVec = null) {
  const pos = th.geo.attributes.position.array, col = th.geo.attributes.color.array, lp = th.lgeo.attributes.position.array;
  const len = A.distanceTo(B);
  for (let i = 0; i < th.n; i++) {
    const u = i / (th.n - 1);
    _p.lerpVectors(A, B, u);
    const env = Math.sin(Math.PI * u);
    const w1 = Math.sin(u * len * 2.2 - t * 5.0) * amp * env;
    const w2 = Math.cos(u * len * 1.7 + t * 3.3) * amp * env;
    if (upVec) { _p.addScaledVector(upVec, bow * env + w1); } else { _p.y += w1; _p.z += w2; }
    pos.set([_p.x, _p.y, _p.z], i * 3); lp.set([_p.x, _p.y, _p.z], i * 3);
    const shimmer = 0.55 + 0.45 * Math.sin(u * 60 - t * 9);
    const c = bright * shimmer;
    col.set([1.0 * c, 0.55 * c, 0.24 * c], i * 3);
  }
  th.geo.attributes.position.needsUpdate = true; th.geo.attributes.color.needsUpdate = true; th.lgeo.attributes.position.needsUpdate = true;
  th.line.material.opacity = 0.35 * clamp(bright);
}

// sparks (pool) for photons in flight
function makePool(scene, n, size) { const arr = []; for (let i = 0; i < n; i++) { const s = glowSprite(WHITE, size, 1); s.visible = false; scene.add(s); arr.push(s); } return arr; }
const sparksNear = makePool(sNear, 40, 0.42);

// ================================================================ FAR SCENE (Earth + satellite)
const sFar = new THREE.Scene();
sFar.background = new THREE.Color(0x010103);
sFar.environment = envTex; sFar.environmentIntensity = 0.2;
const camFar = new THREE.PerspectiveCamera(35, 16 / 9, 0.01, 2000);
const R = 10;
sFar.add(new THREE.AmbientLight(0x334466, 0.6));
const sun = new THREE.DirectionalLight(0xfff2e0, 2.4); sun.position.set(-30, 25, 20); sFar.add(sun);

// stylised procedural Earth texture (not a map)
function earthTextures() {
  const W = 1024, H = 512; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const e = document.createElement('canvas'); e.width = W; e.height = H; const ge = e.getContext('2d');
  // value noise
  const P = 64, grid = []; for (let i = 0; i < P * P; i++) grid.push(rng());
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const s = q => q * q * (3 - 2 * q);
    const v = (i, j) => grid[((j % P + P) % P) * P + ((i % P + P) % P)];
    return lerp(lerp(v(xi, yi), v(xi + 1, yi), s(xf)), lerp(v(xi, yi + 1), v(xi + 1, yi + 1), s(xf)), s(yf)); };
  const fbm = (x, y) => { let a = 0, f = 1, w = 0.5; for (let o = 0; o < 5; o++) { a += w * vn(x * f, y * f); f *= 2; w *= 0.5; } return a; };
  const img = g.createImageData(W, H), em = ge.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const n = fbm(x / W * 16, y / H * 8); const lat = Math.abs(y / H - 0.5) * 2;
    const land = n > 0.53; const i = (y * W + x) * 4;
    let r, gg, b;
    if (land) { const h = (n - 0.53) * 4; r = 30 + h * 40; gg = 40 + h * 38; b = 46 + h * 20; } else { const d = clamp((0.53 - n) * 3); r = 8; gg = 20 - d * 8; b = 42 - d * 14; }
        img.data.set([r, gg, b, 255], i);
    const city = land && lat < 0.8 && rng() < 0.012 ? 255 : 0;
    em.data.set([city, city * 0.6, city * 0.25, 255], i);
  }
  g.putImageData(img, 0, 0); ge.putImageData(em, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const te = new THREE.CanvasTexture(e); te.colorSpace = THREE.SRGBColorSpace;
  return [t, te];
}
const [earthMap, earthLights] = earthTextures();
const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 96), new THREE.MeshStandardMaterial({ map: earthMap, emissiveMap: earthLights, emissive: 0xffffff, emissiveIntensity: 0.9, roughness: 0.75, metalness: 0.05 }));
earth.rotation.y = 1.3; sFar.add(earth);
// grid lines
{
  const pts = [];
  for (let la = -80; la <= 80; la += 10) for (let lo = 0; lo < 360; lo += 2) { const a = la * DEG, b = lo * DEG, b2 = (lo + 2) * DEG; const r = R * 1.002;
    pts.push(r * Math.cos(a) * Math.cos(b), r * Math.sin(a), r * Math.cos(a) * Math.sin(b), r * Math.cos(a) * Math.cos(b2), r * Math.sin(a), r * Math.cos(a) * Math.sin(b2)); }
  for (let lo = 0; lo < 360; lo += 10) for (let la = -90; la < 90; la += 2) { const b = lo * DEG, a = la * DEG, a2 = (la + 2) * DEG; const r = R * 1.002;
    pts.push(r * Math.cos(a) * Math.cos(b), r * Math.sin(a), r * Math.cos(a) * Math.sin(b), r * Math.cos(a2) * Math.cos(b), r * Math.sin(a2), r * Math.cos(a2) * Math.sin(b)); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  sFar.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x6f8fc0, transparent: true, opacity: 0.08, depthWrite: false })));
}
// atmosphere
const atmo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.035, 96, 64), new THREE.ShaderMaterial({
  side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
  fragmentShader: 'varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 3.0); gl_FragColor = vec4(vec3(0.35,0.6,1.0)*f*1.6, f); }',
}));
sFar.add(atmo);
// stars
{
  const N = 2500, p = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const u = rng() * 2 - 1, th = rng() * Math.PI * 2, r = 600; const s = Math.sqrt(1 - u * u); p.set([r * s * Math.cos(th), r * u, r * s * Math.sin(th)], i * 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  sFar.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, sizeAttenuation: false, transparent: true, opacity: 0.7 })));
}
// stations (1,203 km apart) and satellite (~500 km up). Distances to scale; object sizes are not.
const halfAng = (1203 / 6371) / 2;
const stA = new THREE.Vector3(-Math.sin(halfAng), Math.cos(halfAng), 0).multiplyScalar(R);
const stB = new THREE.Vector3(Math.sin(halfAng), Math.cos(halfAng), 0).multiplyScalar(R);
const satPos = new THREE.Vector3(0.25, R + 500 / 6371 * R, -0.35);
function makeStation(p) {
  const g = new THREE.Group(); g.position.copy(p); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize()); sFar.add(g);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.05, 24), new THREE.MeshStandardMaterial({ color: 0x5d6574, metalness: 0.5, roughness: 0.4 })); base.position.y = 0.025; g.add(base);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.05, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x7d8696, metalness: 0.5, roughness: 0.35 })); dome.position.y = 0.05; g.add(dome);
  const marker = glowSprite(ORANGE, 0.35, 0.9); marker.position.copy(p).add(p.clone().normalize().multiplyScalar(0.11)); sFar.add(marker);
  const ringMat = new THREE.MeshBasicMaterial({ color: WHITE.clone(), transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.135, 64), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; g.add(ring);
  return { g, marker, ringMat, ring };
}
const SA = makeStation(stA), SB = makeStation(stB);
const sat = new THREE.Group(); sat.position.copy(satPos); sFar.add(sat);
{
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.07), new THREE.MeshStandardMaterial({ color: 0xc9a46a, metalness: 0.8, roughness: 0.3 })); sat.add(body);
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x1b2f63, metalness: 0.6, roughness: 0.35, emissive: 0x0a1430 });
  for (const s of [1, -1]) { const pnl = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.004, 0.05), panelMat); pnl.position.x = s * 0.11; sat.add(pnl); }
  const sg = glowSprite(ORANGE, 0.18, 0.8); sat.add(sg);
}
// beams satellite → stations
for (const st of [stA, stB]) {
  const geo = new THREE.BufferGeometry().setFromPoints([satPos, st]);
  sFar.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xff9a55, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })));
}
// ground distance arc
{
  const pts = []; for (let i = 0; i <= 80; i++) { const u = i / 80; pts.push(new THREE.Vector3().copy(stA).lerp(stB, u).normalize().multiplyScalar(R * 1.0015)); }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.03, gapSize: 0.025, transparent: true, opacity: 0.55 })); l.computeLineDistances(); sFar.add(l);
}
const threadFar = makeThread(sFar, 260, 0.06);
const sparksFar = makePool(sFar, 40, 0.13);

// ================================================================ HTML labels
const labelsEl = document.getElementById('labels');
const LABELS = [];
function label(html, scene, getPos, show) { const el = document.createElement('div'); el.className = 'lbl'; el.innerHTML = html; labelsEl.appendChild(el); LABELS.push({ el, scene, getPos, show }); return el; }
const headPos = (Q, dy) => () => _up.copy(Q.g.position).setY(QY + dy);
label('ALICE', 'near', headPos(QA, 1.35), t => win(t, 7, 76) && t < 77 || win(t, 105.8, 119.2));
label('BOB', 'near', headPos(QB, 1.35), t => win(t, 7, 76) && t < 77 || win(t, 105.8, 119.2));
label('ENTANGLED-PAIR SOURCE', 'near', () => _up.set(0, QY + 0.7, 0), t => win(t, 5.4, 14));
const angLblA = label('', 'near', headPos(QA, 1.72), t => win(t, 41.5, 66.5));
label('θ<sub>B</sub> = <b>0°</b>', 'near', headPos(QB, 1.72), t => win(t, 41.5, 66.5));
label('STATION A · <b>ALICE</b>', 'far', () => _up.copy(stA).multiplyScalar(1.03), t => win(t, 79, 105.4) || win(t, 105.8, 119.2));
label('STATION B · <b>BOB</b>', 'far', () => _up.copy(stB).multiplyScalar(1.03), t => win(t, 81, 105.4) || win(t, 105.8, 119.2));
label('SATELLITE SOURCE', 'far', () => _up.copy(satPos).add(new THREE.Vector3(0, 0.12, 0)), t => win(t, 82, 105.4));
label('<b>1,203 km</b>', 'far', () => _up.copy(stA).add(stB).multiplyScalar(0.5).normalize().multiplyScalar(R * 0.993), t => win(t, 83, 105.4));
const angLblFar = label('', 'far', () => _up.copy(stA).multiplyScalar(0.985), t => win(t, 96.6, 105.4));

// ================================================================ panels
const $ = id => document.getElementById(id);
const show = (id, v) => { const el = $(id); v = typeof v === 'number' ? v : (v ? 1 : 0);
  if (v > 0.001) el.classList.remove('hidden'); else el.classList.add('hidden'); el.style.opacity = v; };
function bitsHtml(list, side) {
  return list.map(e => { const v = side === 'a' ? e.a : e.b; return `<span class="${v ? 'one' : 'zero'}${e.a !== e.b ? ' x' : ''}">${v}</span>`; }).join('');
}
function statsHtml(title, evs, t, extra = '') {
  const done = evs.filter(e => e.mB <= t);
  const aDone = evs.filter(e => e.mA <= t);
  const n = done.length;
  const agree = done.filter(e => e.a === e.b).length;
  const a1 = aDone.filter(e => e.a).length, b1 = done.filter(e => e.b).length;
  const lastA = aDone.slice(-20), lastB = done.slice(-20);
  const pct = n ? Math.round(100 * agree / n) : null;
  return `<div class="ph mono">${title}</div>
    <div class="st-row" style="margin-top:0"><div><div class="st-big">${n}</div><div class="ph mono" style="margin:4px 0 0">PAIRS COMPARED</div></div>
      <div style="text-align:right"><div class="agree">${pct === null ? '—' : pct + '%'}</div><div class="ph mono" style="margin:4px 0 0">AGREE</div></div></div>
    <div class="meter"><div style="width:${pct || 0}%"></div></div>
    <div class="st-row"><span class="mono dim">ALICE</span><span class="bits">${bitsHtml(lastA, 'a') || '·'}</span></div>
    <div class="st-row" style="margin-top:2px"><span class="mono dim">BOB&nbsp;&nbsp;</span><span class="bits">${bitsHtml(lastB.filter(e => e.mB <= t), 'b') || '·'}</span></div>
    <div class="st-row mono dim" style="font-size:10.5px"><span>Alice 1s: ${aDone.length ? Math.round(100 * a1 / aDone.length) + '%' : '—'}</span><span>Bob 1s: ${n ? Math.round(100 * b1 / n) + '%' : '—'}</span></div>${extra}`;
}
function windowAgree(evs, t, k) { const d = evs.filter(e => e.mB <= t).slice(-k); return d.length ? Math.round(100 * d.filter(e => e.a === e.b).length / d.length) : null; }

const chart = $('chart'), cg = chart.getContext('2d');
function drawChart(t) {
  const W = chart.width, H = chart.height, L = 54, Rr = 16, T = 14, B = 40;
  const X = d => L + (W - L - Rr) * d / 90, Y = p => T + (H - T - B) * (1 - p);
  cg.clearRect(0, 0, W, H);
  cg.font = '20px JBM, monospace'; cg.fillStyle = '#7d8696'; cg.strokeStyle = 'rgba(255,255,255,0.1)'; cg.lineWidth = 2;
  for (const p of [0, 0.5, 1]) { cg.beginPath(); cg.moveTo(L, Y(p)); cg.lineTo(W - Rr, Y(p)); cg.stroke(); cg.fillText(`${p * 100}%`, 0, Y(p) + 7); }
  for (const d of [0, 45, 90]) cg.fillText(`${d}°`, X(d) - 14, H - 8);
  cg.strokeStyle = '#ff8a3a'; cg.lineWidth = 4; cg.beginPath();
  for (let d = 0; d <= 90; d += 1) { const y = Y(Math.cos(d * DEG) ** 2); d ? cg.lineTo(X(d), y) : cg.moveTo(X(d), y); } cg.stroke();
  const evs = near.filter(e => e.seg === 'rotate' && e.mB <= t);
  const bins = new Map();
  for (const e of evs) { const k = Math.min(11, Math.floor(e.thA / 7.5)); const b = bins.get(k) || [0, 0]; b[0]++; b[1] += e.a === e.b ? 1 : 0; bins.set(k, b); }
  for (const [k, [n, s]] of bins) { if (n < 2) continue; cg.fillStyle = '#ffffff'; cg.beginPath(); cg.arc(X(k * 7.5 + 3.75), Y(s / n), 4 + Math.min(5, n / 3), 0, Math.PI * 2); cg.fill(); }
  const th = angleNear(t); cg.strokeStyle = 'rgba(255,255,255,0.5)'; cg.lineWidth = 2; cg.setLineDash([6, 6]); cg.beginPath(); cg.moveTo(X(th), T); cg.lineTo(X(th), H - B); cg.stroke(); cg.setLineDash([]);
}

// ================================================================ camera script
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const qa0 = V(-3.2, QY, 0), qb0 = V(3.2, QY, 0);
const NEAR_KEYS = [
  [0, V(0, 3.4, 14.5), V(0, 1.4, 0)],
  [6, V(0, 3.0, 12.5), V(0, 1.5, 0)],
  [13, V(-0.6, 2.7, 9.5), V(0, 1.55, 0)],
  [20, V(-4.4, 2.35, 5.2), V(-3.0, 1.6, 0)],
  [24.5, V(-4.0, 2.3, 4.8), V(-3.0, 1.6, 0)],
  [27.6, V(4.2, 2.35, 5.0), V(3.0, 1.6, 0)],
  [31, V(4.0, 2.4, 5.3), V(3.0, 1.6, 0)],
  [34, V(0, 3.1, 11.6), V(0.0, 1.5, 0)],
  [42, V(0, 3.2, 11.8), V(0.0, 1.5, 0)],
  [45, V(-1.2, 3.0, 10.6), V(0.5, 1.4, 0)],
  [65, V(0.6, 3.2, 10.8), V(0.4, 1.5, 0)],
  [67, V(0, 3.6, 12.5), V(0, 1.4, 0)],
  [76.5, V(0, 16, 46), V(0, 0.5, 0)],
  [119, V(0, 3.4, 12.5), V(0, 1.5, 0)],
  [128, V(-2.5, 3.0, 11.5), V(0, 1.6, 0)],
];
const s0 = stA.clone();
const FAR_KEYS = [
  [77, s0.clone().add(V(-0.12, 0.3, 0.75)), s0.clone()],
  [78.5, s0.clone().add(V(-0.16, 0.38, 0.95)), s0.clone()],
  [86, V(0, 12.6, 6.6), V(0, 9.8, 0)],
  [97, V(1.0, 12.4, 6.3), V(0, 9.85, 0)],
  [105, V(0.2, 12.6, 6.6), V(0, 9.8, 0)],
];
function camAt(keys, t, cam) {
  let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const [t0, p0, l0] = keys[i], [t1, p1, l1] = keys[i + 1];
  const u = smooth(t0, t1, t);
  cam.position.lerpVectors(p0, p1, u);
  _a.lerpVectors(l0, l1, u); cam.lookAt(_a);
}

// ================================================================ split-screen render pass
class SceneRenderPass extends Pass {
  constructor() { super(); this.needsSwap = false; this.mode = 'near'; }
  render(r, writeBuffer, readBuffer) {
    r.setRenderTarget(readBuffer);
    if (this.mode === 'split') {
      const w = readBuffer.width, h = readBuffer.height, hw = Math.floor(w / 2);
      r.setClearColor(0x000000, 1); r.clear();
      readBuffer.scissorTest = true;
      readBuffer.viewport.set(0, 0, hw, h); readBuffer.scissor.set(0, 0, hw - 1, h); r.setRenderTarget(readBuffer); r.render(sNear, camNear);
      readBuffer.viewport.set(hw, 0, w - hw, h); readBuffer.scissor.set(hw + 1, 0, w - hw, h); r.setRenderTarget(readBuffer); r.render(sFar, camFar);
      readBuffer.scissorTest = false; readBuffer.viewport.set(0, 0, w, h); readBuffer.scissor.set(0, 0, w, h);
    } else {
      r.render(this.mode === 'far' ? sFar : sNear, this.mode === 'far' ? camFar : camNear);
    }
  }
}
const composer = new EffectComposer(renderer);
const scenePass = new SceneRenderPass();
composer.addPass(scenePass);
const bloom = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.85, 0.55, 0.72);
composer.addPass(bloom);
composer.addPass(new OutputPass());

let VW = 1, VH = 1;
function resize() {
  VW = innerWidth; VH = innerHeight;
  renderer.setSize(VW, VH, false); composer.setSize(VW, VH);
}
addEventListener('resize', resize); resize();

// ================================================================ per-frame update
const capEl = $('caption').firstElementChild;
const statsEl = $('stats'), stats2El = $('stats2');
let lastCap = null;

function qubitState(Q, evs, side, t, qpos, angle) {
  Q.g.position.set(qpos.x, 0, qpos.z);
  Q.axis.rotation.z = angle * DEG;
  const key = side === 'a' ? 'mA' : 'mB';
  let shown = null, pending = false;
  for (const e of evs) { if (e.emit > t) break; if (e[key] <= t) shown = e; else pending = true; }
  const appear = smooth(6.4, 6.9, t);
  Q.head.scale.setScalar(Math.max(0.001, appear));
  const since = shown ? t - shown[key] : 99;
  const measured = shown && !(pending && since > 0.25);
  const k = measured ? smooth(0, 0.15, since) : 0;
  Q.cloud.visible = k < 0.999;
  Q.cloud.rotation.set(t * 0.9, t * 1.3, t * 0.4);
  Q.cloud.children[1].rotation.set(-t * 1.7, t * 0.6, -t * 1.1);
  Q.cloud.scale.setScalar(lerp(1, 0.2, k) * (1 + 0.05 * Math.sin(t * 7)));
  Q.cloudMats.forEach(m => m.opacity = 0.9 * (1 - k));
  Q.arrow.visible = k > 0.001;
  if (shown) {
    const v = side === 'a' ? shown.a : shown.b, th = side === 'a' ? shown.thA : shown.thB;
    Q.arrow.rotation.z = th * DEG + (v ? 0 : Math.PI);
    Q.arrow.scale.setScalar(k);
    const c = v ? ORANGE : BLUE;
    Q.arrowMat.emissive.copy(c);
    const f = Math.exp(-since * 5);
    Q.flash.material.color.copy(c); Q.flash.material.opacity = measured ? f * 0.9 : 0; Q.flash.scale.setScalar(1.6 + 2.2 * (1 - f));
    Q.ringGlowMat.color.copy(WHITE).lerp(c, measured ? clamp(f * 1.5) : 0); Q.ringGlowMat.opacity = 0.3 + (measured ? 0.7 * f : 0);
  } else { Q.flash.material.opacity = 0; Q.ringGlowMat.opacity = 0.3; Q.ringGlowMat.color.copy(WHITE); }
  Q.core.material.opacity = 0.25 + 0.1 * Math.sin(t * 3 + (side === 'a' ? 0 : 1));
}

function update(t) {
  // ----- mode & cameras
  const mode = t < 77 ? 'near' : t < 105.6 ? 'far' : t < 119 ? 'split' : 'near';
  scenePass.mode = mode;
  const split = mode === 'split';
  const aspect = VW / VH;
  camNear.aspect = split ? aspect / 2 : aspect; camFar.aspect = split ? aspect / 2 : aspect;
  camNear.updateProjectionMatrix(); camFar.updateProjectionMatrix();
  if (split) {
    camNear.position.set(-0.3 + 0.6 * smooth(105.6, 119, t), 3.3, 15.8); camNear.lookAt(0, 1.45, 0);
    camFar.position.set(0.4 - 0.8 * smooth(105.6, 119, t), 12.9, 9.2); camFar.lookAt(0, 9.75, 0);
  } else {
    camAt(NEAR_KEYS, t, camNear); camAt(FAR_KEYS, t, camFar);
  }

  // ----- near scene
  const sep = smooth(66.5, 76, t) * (t < 105 ? 1 : 0);
  const qa = _b.copy(qa0).setX(-3.2 - 15 * sep), qb = V(3.2 + 15 * sep, QY, 0);
  const nearEvs = near;
  qubitState(QA, nearEvs, 'a', t, qa, angleNear(t));
  qubitState(QB, nearEvs, 'b', t, qb, 0);
  // thread
  const pairExists = smooth(6.5, 8, t);
  const lastA = (() => { let m = -99; for (const e of nearEvs) { if (e.mA <= t) m = Math.max(m, e.mA); } return m; })();
  const pulse = Math.exp(-Math.max(0, t - lastA) * 4) * (t - lastA < 2 ? 1 : 0);
  threadNear.pts.visible = threadNear.line.visible = pairExists > 0.01;
  updateThread(threadNear, qa, qb, t, 0.12 * (1 - 0.5 * sep), pairExists * (0.75 + 0.9 * pulse));
  // crystal & sparks
  let si = 0, lastEmit = -99;
  for (const e of nearEvs) {
    if (e.emit > t) break; lastEmit = e.emit;
    const u = (t - e.emit) / (e.arrive - e.emit);
    if (u >= 0 && u <= 1 && si < sparksNear.length - 1) {
      for (const [sp, q] of [[sparksNear[si++], qa], [sparksNear[si++], qb]]) {
        sp.visible = true; sp.position.lerpVectors(crystal.position, q, smooth(0, 1, u) * 0.92 + 0.08 * u);
        sp.material.opacity = 1 - 0.3 * u; sp.material.color.setRGB(1, 0.85, 0.7);
      }
    }
  }
  for (; si < sparksNear.length; si++) sparksNear[si].visible = false;
  const em = Math.exp(-Math.max(0, t - lastEmit) * 6);
  crystalGlow.material.opacity = 0.45 + 0.5 * em + 0.05 * Math.sin(t * 4); crystalGlow.scale.setScalar(1.0 + 1.3 * em);
  crystal.rotation.set(t * 0.3, t * 0.5, 0);
  source.visible = true;

  // ----- far scene
  let fi = 0; let shownA = null, shownB = null;
  for (const e of far) {
    if (e.emit > t) break;
    const u = (t - e.emit) / (e.arrive - e.emit);
    if (u <= 1 && fi < sparksFar.length - 1) {
      for (const [sp, st] of [[sparksFar[fi++], stA], [sparksFar[fi++], stB]]) { sp.visible = true; sp.position.lerpVectors(satPos, st, u); sp.material.opacity = 1; }
    }
    if (e.mA <= t) shownA = e; if (e.mB <= t) shownB = e;
  }
  for (; fi < sparksFar.length; fi++) sparksFar[fi].visible = false;
  for (const [S, e, side] of [[SA, shownA, 'a'], [SB, shownB, 'b']]) {
    if (!e) { S.marker.material.color.copy(WHITE); S.marker.material.opacity = 0.5; S.marker.scale.setScalar(0.3); continue; }
    const since = t - e.mA, f = Math.exp(-since * 5), v = side === 'a' ? e.a : e.b;
    S.marker.material.color.copy(v ? ORANGE : BLUE); S.marker.material.opacity = 0.65 + 0.35 * f; S.marker.scale.setScalar(0.3 + 0.35 * f);
    S.ringMat.color.copy(v ? ORANGE : BLUE); S.ring.scale.setScalar(1 + 1.2 * (1 - f)); S.ringMat.opacity = 0.7 * f + 0.15;
  }
  const lastFar = shownA ? shownA.mA : -99;
  const fpulse = Math.exp(-Math.max(0, t - lastFar) * 4);
  _up.copy(stA).add(stB).normalize();
  updateThread(threadFar, stA.clone().addScaledVector(stA.clone().normalize(), 0.11), stB.clone().addScaledVector(stB.clone().normalize(), 0.11), t, 0.012, 0.45 + 0.6 * fpulse, 0.28, _up);
  sat.rotation.y = t * 0.2;

  // ----- HUD
  let cap = ''; for (const [a, b, s] of CAPTIONS) if (t >= a && t < b) { cap = s; break; }
  if (cap !== lastCap) { capEl.textContent = cap; lastCap = cap; }
  show('title', win(t, 0.2, 5.4, 0.6));
  show('outro', smooth(119.4, 120.4, t));
  show('chapter', win(t, 5.2, 119.4, 0.6));
  show('statePanel', win(t, 9.8, 22.5, 0.5));
  const stOn = (t >= 22.5 && t < 76) || (t >= 84.5 && t < 105.4) || (t >= 106.6 && t < 119.2);
  show('stats', Math.max(win(t, 22.5, 76, 0.5), win(t, 84.5, 105.4, 0.5), win(t, 106.6, 119.2, 0.5)));
  show('stats2', win(t, 106.6, 119.2, 0.5));
  show('chartPanel', win(t, 43, 66.8, 0.5));
  show('farNote', win(t, 79, 97, 0.5));
  show('splitLabels', win(t, 105.6, 119, 0.3));
  if (stOn) {
    if (t < 43) statsEl.innerHTML = statsHtml('SAME DIRECTION · θ<sub>A</sub> = θ<sub>B</sub> = 0°', near.filter(e => e.seg === 'same'), t, '<div class="st-row mono dim" style="font-size:10.5px"><span>theory: agree 100%</span></div>');
    else if (t < 76) {
      const rot = near.filter(e => e.seg === 'rotate');
      const th = angleNear(t), wa = windowAgree(rot, t, 20);
      statsEl.innerHTML = statsHtml(`ALICE AT θ<sub>A</sub> = ${th.toFixed(0)}° · BOB FIXED AT 0°`, rot, t,
        `<div class="st-row mono" style="font-size:11px"><span class="dim">last 20 pairs agree</span><span class="accent">${wa === null ? '—' : wa + '%'}</span></div>
         <div class="st-row mono" style="font-size:11px;margin-top:2px"><span class="dim">theory cos²θ</span><span>${Math.round(100 * Math.cos(th * DEG) ** 2)}%</span></div>`);
    } else if (t < 98.4) statsEl.innerHTML = statsHtml('1,203 km · SAME DIRECTION · 0°', far.filter(e => e.seg === 'farSame'), t, '<div class="st-row mono dim" style="font-size:10.5px"><span>theory: agree 100%</span></div>');
    else if (t < 106) {
      const prev = far.filter(e => e.seg === 'farSame'); const pa = prev.filter(e => e.a === e.b).length;
      statsEl.innerHTML = statsHtml('1,203 km · θ<sub>A</sub> = 60° · θ<sub>B</sub> = 0°', far.filter(e => e.seg === 'farRot'), t,
        `<div class="st-row mono" style="font-size:11px"><span class="dim">theory cos²60°</span><span>25%</span></div>
         <div class="st-row mono dim" style="font-size:10.5px;margin-top:2px"><span>earlier at 0°: ${Math.round(100 * pa / prev.length)}% of ${prev.length}</span></div>`);
    } else {
      statsEl.innerHTML = statsHtml('NEAR PAIR · same direction', near.filter(e => e.seg === 'splitNear'), t);
      stats2El.innerHTML = statsHtml('FAR PAIR · 1,203 km · same direction', far.filter(e => e.seg === 'splitFar'), t);
    }
  }
  if (t >= 43 && t < 66.8) drawChart(t);
  angLblA.innerHTML = `θ<sub>A</sub> = <b>${angleNear(t).toFixed(0)}°</b>`;
  angLblFar.innerHTML = `θ<sub>A</sub> = <b>${angleFar(t).toFixed(0)}°</b>`;
  // labels
  const W = VW, H = VH;
  for (const L of LABELS) {
    const on = L.show(t) && ((L.scene === 'near' && (mode === 'near' || split)) || (L.scene === 'far' && (mode === 'far' || split)));
    if (!on) { L.el.style.opacity = 0; continue; }
    const cam = L.scene === 'near' ? camNear : camFar;
    _p.copy(L.getPos()).project(cam);
    if (_p.z > 1) { L.el.style.opacity = 0; continue; }
    let x = (_p.x * 0.5 + 0.5), y = (1 - (_p.y * 0.5 + 0.5)) * H;
    x = split ? (L.scene === 'near' ? x * W / 2 : W / 2 + x * W / 2) : x * W;
    L.el.style.opacity = 1; L.el.style.left = x + 'px'; L.el.style.top = y + 'px';
  }
  // fades
  let fade = 1 - smooth(0, 0.8, t);
  fade = Math.max(fade, smooth(75.6, 77, t) * (1 - smooth(77, 78.6, t)));
  fade = Math.max(fade, smooth(104.8, 105.6, t) * (1 - smooth(105.6, 106.5, t)));
  fade = Math.max(fade, smooth(118.3, 119, t) * (1 - smooth(119, 119.8, t)));
  $('fade').style.opacity = fade;
  $('barFill').style.width = (100 * t / DURATION) + '%';
}

// ================================================================ clock
let T = parseFloat(params.get('t') || '0'), playing = true, last = performance.now(), ended = false;
function onEnd() {
  if (ended) return; ended = true;
  try { window.parent.postMessage({ type: 'qkd-scene-complete', scene: 'part1' }, '*'); } catch (e) {}
  if (NEXT) { const a = $('nextBtn'); a.href = NEXT; a.classList.remove('hidden'); if (params.has('autoplay') && !RECORD) setTimeout(() => location.href = NEXT, 2500); }
}
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (playing) T = Math.min(DURATION, T + dt);
  update(T); composer.render();
  if (T >= DURATION) onEnd();
  requestAnimationFrame(frame);
}
addEventListener('keydown', e => {
  if (e.code === 'Space') { playing = !playing; e.preventDefault(); }
  if (e.code === 'ArrowRight') T = Math.min(DURATION, T + 5);
  if (e.code === 'ArrowLeft') T = Math.max(0, T - 5);
  if (e.code === 'KeyR') { T = 0; ended = false; }
});
$('bar').parentElement.style.pointerEvents = 'auto';
$('bar').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(); T = DURATION * (e.clientX - r.left) / r.width; ended = false; });

if (RECORD) {
  // deterministic frame-by-frame rendering for video export
  window.__duration = DURATION;
  window.__renderAt = t => { update(t); composer.render(); return true; };
  window.__ready = document.fonts.ready.then(() => true);
} else {
  requestAnimationFrame(frame);
}
// expose the generated trial data for anyone who wants the raw numbers
window.__data = { seed: SEED, near, far };
