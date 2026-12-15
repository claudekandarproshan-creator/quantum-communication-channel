// Checkpoint 04 · Entanglement from Earth to the Moon — scripted 3D simulation (Three.js r170).
//
// Physics model (ideal, lossless): photon pairs in |Φ+> = (|00>+|11>)/√2, measured with linear
// polarisation analysers at angles θA (Alice, Earth) and θB (Bob, Moon).
//   · Each side alone: 0 or 1 with probability 1/2, whatever the other side does.
//   · P(same result) = cos²(θA − θB).
// Sampling (equivalent): Alice's bit a is a fair coin; Bob's photon is then polarised at θA + 90°·a;
// Bob gets 0 with probability cos²(pol − θB). Bob's marginal is always 50/50, so nothing is signalled.
// Eve (intercept-resend): measures Bob's photon at a random angle e ∈ {0°, 45°}, resends at her
// result. With matched bases Alice and Bob then agree only 75 % of the time (QBER 25 %).
// Light travel time Earth→Moon: 384,400 km / 299,792.458 km/s = 1.282 s. Photon flights in the
// real-time part of the scene take exactly that long (scene seconds = real seconds).
// The animation is a pure function of time t, so it can be rendered frame by frame (?record=1).

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ---------------------------------------------------------------- params & helpers
const params = new URLSearchParams(location.search);
const RECORD = params.has('record');
const AUTOPLAY = params.has('autoplay');
const SEED = parseInt(params.get('seed') || '405', 10);
const NEXT = params.get('next');
const DURATION = 112;
if (RECORD) document.body.classList.add('record');

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * u * (u * (u * 6 - 15) + 10); };
const win = (t, a, b, f = 0.4) => smooth(a, a + f, t) * (1 - smooth(b - f, b, t));
const DEG = Math.PI / 180;
const $ = id => document.getElementById(id);
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rng = mulberry32(SEED);
const texRng = mulberry32(7);

const KM = 384400, C_KMS = 299792.458, LT = KM / C_KMS; // 1.2822 s

// ---------------------------------------------------------------- trial data
function measure(thA, thB, eve) {
  const a = rng() < 0.5 ? 1 : 0;
  let pol = thA + 90 * a;
  let e = null, eOut = null;
  if (eve) {
    e = rng() < 0.5 ? 0 : 45;
    eOut = rng() < Math.cos((pol - e) * DEG) ** 2 ? 0 : 1;
    pol = e + 90 * eOut;
  }
  const b = rng() < Math.cos((pol - thB) * DEG) ** 2 ? 0 : 1;
  return { a, b, e, eOut };
}
function stream(seg, t0, t1, dt, opts = {}) {
  const out = [];
  for (let t = t0; t < t1 - 1e-9; t += dt) {
    const thA = opts.random ? (rng() < 0.5 ? 0 : 45) : 0;
    const thB = opts.random ? (rng() < 0.5 ? 0 : 45) : 0;
    out.push({ seg, emit: t, arrive: t + LT, thA, thB, ...measure(thA, thB, !!opts.eve) });
  }
  return out;
}
// lab pairs (close together): first pair slow, then quick repeats
const lab = [
  { emit: 6.2, mA: 15.0, mB: 19.5, a: 0, b: 0 },
  ...Array.from({ length: 6 }, (_, i) => { const a = rng() < 0.5 ? 1 : 0; const t = 23.4 + i * 0.75; return { emit: t, mA: t + 0.35, mB: t + 0.35, a, b: a }; }),
];
const first = { seg: 'first', emit: 34.6, arrive: 42.6, thA: 0, thB: 0, a: 1, b: 1 }; // slow-motion flight
const sSame = stream('same', 44.4, 61.6, 0.62);
const sBases = stream('bases', 72.0, 86.5, 0.42, { random: true });
const sEve = stream('eve', 89.2, 102.2, 0.26, { random: true, eve: true });
const ALL = [first, ...sSame, ...sBases, ...sEve];

// ---------------------------------------------------------------- captions (= voice-over script)
const CAPTIONS = [
  [5.4, 9.8, 'Alice and Bob start in one lab. A source makes two qubits at the same instant.'],
  [9.8, 14.6, 'They are entangled: the pair shares one quantum state. Neither qubit has an answer of its own yet.'],
  [14.6, 19.4, 'Alice measures hers. The result is random: 0. Bob\'s qubit looks exactly as before to him.'],
  [19.4, 23.2, 'Bob measures in the same direction. He also gets 0. Not by luck: the pair behaves as one object.'],
  [23.2, 28.2, 'Again and again: every result is a coin toss, yet the two always match.'],
  [28.6, 33.8, 'Now the big test. Alice stays on Earth. Bob\'s qubit goes to the Moon.'],
  [33.8, 38.6, 'One photon of each pair flies 384,400 km to Bob\'s Moon base.'],
  [38.6, 43.4, 'Even light needs 1.28 seconds for this trip. Here it is slowed down so we can follow it.'],
  [44.0, 49.0, 'Now in real time. Alice measures on Earth, Bob on the Moon, at the same moment.'],
  [49.0, 54.0, 'Their results still match, every time, with no delay, 384,400 km apart.'],
  [54.0, 58.4, 'A signal from Alice could not even reach the Moon in that time. So is this faster than light?'],
  [58.4, 63.2, 'No. Bob\'s bits alone are a 50/50 coin toss. He can\'t read anything from them; no message is sent.'],
  [63.2, 70.6, 'They only see the match when they compare notes over radio, and radio waves take 1.28 seconds each way.'],
  [71.2, 76.4, 'Now they make it secret. Each round both pick a random orientation, 0° or 45°, and say which only afterwards.'],
  [76.4, 81.4, 'When the orientations match they keep the bit: a shared key. When they differ, the bit is dropped.'],
  [81.4, 86.6, 'An outsider never knows which orientation the next photon will be measured in.'],
  [87.0, 92.2, 'Eve parks a satellite on the beam. To learn a bit she must catch Bob\'s photon and measure it.'],
  [92.2, 97.4, 'But entanglement is monogamous. It can\'t be shared with a third party; measuring breaks the pair.'],
  [97.4, 102.6, 'Errors appear in the matched rounds (theory: 25%). Alice and Bob see them and abort before any key is used.'],
];

// ---------------------------------------------------------------- renderer
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: RECORD });
renderer.setPixelRatio(RECORD ? 1 : Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000004);
const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.05, 3000);

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, 'rgba(255,255,255,0.7)');
  gr.addColorStop(0.5, 'rgba(255,255,255,0.15)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const GLOW = glowTexture();
const ORANGE = new THREE.Color(0xff8a3a), BLUE = new THREE.Color(0x5f9dff), WHITE = new THREE.Color(0xffffff), RED = new THREE.Color(0xff3b3b), VIOLET = new THREE.Color(0xc48bff);
const bitColor = v => (v ? ORANGE : BLUE);
const glowSprite = (color, scale, opacity = 1) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(scale); return s;
};

// ---------------------------------------------------------------- procedural noise for textures
const P = new Uint8Array(512); { const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(texRng() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const RV = new Float32Array(256).map(() => texRng());
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const h = (a, b, c) => RV[P[P[P[(xi + a) & 255] + ((yi + b) & 255)] + ((zi + c) & 255)]];
  const x00 = lerp(h(0, 0, 0), h(1, 0, 0), u), x10 = lerp(h(0, 1, 0), h(1, 1, 0), u);
  const x01 = lerp(h(0, 0, 1), h(1, 0, 1), u), x11 = lerp(h(0, 1, 1), h(1, 1, 1), u);
  return lerp(lerp(x00, x10, v), lerp(x01, x11, v), w);
}
const fbm = (x, y, z, o = 5) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f, z * f); a *= 0.5; f *= 2.03; } return s; };
function sphereTexture(W, H, fn) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const img = g.createImageData(W, H); const d = img.data;
  for (let j = 0; j < H; j++) {
    const lat = (0.5 - (j + 0.5) / H) * Math.PI, cl = Math.cos(lat), sl = Math.sin(lat);
    for (let i = 0; i < W; i++) {
      const lon = ((i + 0.5) / W) * 2 * Math.PI;
      const [r, gg, b, a] = fn(cl * Math.cos(lon), sl, cl * Math.sin(lon), lat);
      const k = (j * W + i) * 4; d[k] = r; d[k + 1] = gg; d[k + 2] = b; d[k + 3] = a;
    }
  }
  g.putImageData(img, 0, 0); return c;
}

// ---------------------------------------------------------------- SPACE: Earth, Moon, stars, sun
const E = new THREE.Vector3(-60, 0, 0), RE = 4.0;
const M = new THREE.Vector3(60, 5, -10), RM = RE * 0.2727;  // sizes to scale; distance 2× shorter
const toMoon = M.clone().sub(E).normalize();
const sunDir = new THREE.Vector3(0.35, 0.35, 1).normalize();
const sun = new THREE.DirectionalLight(0xfff3e0, 3.2); sun.position.copy(sunDir).multiplyScalar(500); scene.add(sun);
scene.add(new THREE.AmbientLight(0x223044, 0.35));

// Earth surface
const earthCanvas = sphereTexture(1024, 512, (x, y, z, lat) => {
  const n = fbm(x * 1.8 + 3, y * 1.8, z * 1.8, 6) + 0.08 * Math.cos(lat * 3);
  const ice = Math.abs(lat) > 1.22 + 0.15 * (fbm(x * 4, y * 4, z * 4, 3) - 0.5);
  if (ice) return [235, 240, 246, 255];
  if (n < 0.5) { const d = clamp((0.5 - n) * 5); return [lerp(30, 8, d), lerp(90, 30, d), lerp(150, 85, d), 255]; }
  const h = clamp((n - 0.5) * 4), dry = fbm(x * 5 + 9, y * 5, z * 5, 3), desert = Math.abs(lat) < 0.55 && dry > 0.55;
  if (desert) return [lerp(190, 160, h), lerp(160, 125, h), lerp(105, 85, h), 255];
  return [lerp(60, 110, h), lerp(110, 100, h), lerp(50, 70, h), 255];
});
const cloudCanvas = sphereTexture(512, 256, (x, y, z) => { const n = fbm(x * 3 + 11, y * 6, z * 3, 5); const a = clamp((n - 0.48) * 3.2) * 255; return [255, 255, 255, a]; });
const earthTex = new THREE.CanvasTexture(earthCanvas); earthTex.colorSpace = THREE.SRGBColorSpace; earthTex.anisotropy = 8;
const earth = new THREE.Mesh(new THREE.SphereGeometry(RE, 96, 64), new THREE.MeshStandardMaterial({ map: earthTex, roughness: 0.75, metalness: 0.0 }));
earth.position.copy(E); scene.add(earth);
const clouds = new THREE.Mesh(new THREE.SphereGeometry(RE * 1.012, 96, 64), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(cloudCanvas), transparent: true, depthWrite: false, roughness: 1 }));
clouds.material.map.colorSpace = THREE.SRGBColorSpace; clouds.position.copy(E); scene.add(clouds);
// atmosphere rim
const atmo = new THREE.Mesh(new THREE.SphereGeometry(RE * 1.06, 64, 48), new THREE.ShaderMaterial({
  transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
  uniforms: { sunDir: { value: sunDir } },
  vertexShader: 'varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(mat3(modelMatrix)*normal); vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
  fragmentShader: 'uniform vec3 sunDir; varying vec3 vN; varying vec3 vW; void main(){ vec3 V = normalize(cameraPosition - vW); float r = pow(1.0 - abs(dot(V, vN)), 2.2); float lit = 0.25 + 0.75*smoothstep(-0.3, 0.6, dot(-vN, sunDir) * -1.0 + 0.2); gl_FragColor = vec4(vec3(0.3,0.6,1.0) * r * 1.6 * lit, r); }',
}));
atmo.position.copy(E); scene.add(atmo);

// Moon
const craters = Array.from({ length: 260 }, () => { const u = texRng() * 2 - 1, th = texRng() * 2 * Math.PI, s = Math.sqrt(1 - u * u); return [s * Math.cos(th), u, s * Math.sin(th), 0.02 + 0.12 * texRng() ** 3]; });
const moonCanvas = sphereTexture(768, 384, (x, y, z) => {
  let v = 0.55 + 0.35 * (fbm(x * 3, y * 3, z * 3, 6) - 0.5);
  const mare = fbm(x * 1.3 + 5, y * 1.3, z * 1.3, 4); if (mare > 0.55) v -= 0.18 * clamp((mare - 0.55) * 6);
  for (const [cx, cy, cz, r] of craters) {
    const d = Math.hypot(x - cx, y - cy, z - cz) / r;
    if (d < 1.25) v += d < 0.85 ? -0.12 * (1 - d) : 0.1 * (1 - Math.abs(d - 1.0) / 0.25);
  }
  const g = clamp(v) * 255; return [g, g * 0.98, g * 0.95, 255];
});
const moonTex = new THREE.CanvasTexture(moonCanvas); moonTex.colorSpace = THREE.SRGBColorSpace;
const moonBump = new THREE.CanvasTexture(moonCanvas);
const moon = new THREE.Mesh(new THREE.SphereGeometry(RM, 96, 64), new THREE.MeshStandardMaterial({ map: moonTex, bumpMap: moonBump, bumpScale: 2.5, roughness: 0.95 }));
moon.position.copy(M); scene.add(moon);
const moonHalo = glowSprite(new THREE.Color(0xcfd6e6), RM * 7, 0.35); moonHalo.position.copy(M); scene.add(moonHalo);
const earthHalo = glowSprite(new THREE.Color(0x5f9dff), RE * 4, 0.25); earthHalo.position.copy(E); scene.add(earthHalo);

// stars (sphere around the camera) + faint galaxy band
{
  const N = 5000, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    let u = texRng() * 2 - 1, th = texRng() * 2 * Math.PI;
    if (i < 1800) u = (texRng() - 0.5) * 0.25;               // band
    const s = Math.sqrt(1 - u * u), r = 1400;
    const v = new THREE.Vector3(s * Math.cos(th), u, s * Math.sin(th)).applyAxisAngle(new THREE.Vector3(1, 0, 0.3).normalize(), 0.9);
    pos.set([v.x * r, v.y * r, v.z * r], i * 3);
    const w = 0.4 + 0.6 * texRng() ** 2, tint = texRng();
    col.set([w * (tint < 0.2 ? 0.8 : 1), w * 0.95, w * (tint > 0.8 ? 0.75 : 1)], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  var stars = new THREE.Points(g, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false }));
  scene.add(stars);
}

// ---------------------------------------------------------------- models: ground station, Moon base, Eve
const metal = (c, r = 0.35, m = 0.8) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const emissive = (c, i = 2) => new THREE.MeshStandardMaterial({ color: 0x111111, emissive: c, emissiveIntensity: i });
function orientOnSurface(obj, center, normal) { obj.position.copy(center); obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal); }

function makeStation() {
  const g = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.56, 0.06, 32), metal(0x8b919c, 0.6, 0.4)); g.add(pad);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), metal(0xdfe3ea, 0.3, 0.3)); dome.position.y = 0.03; g.add(dome);
  const slit = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.5), emissive(0xffb070, 1.2)); slit.position.set(0, 0.16, 0); g.add(slit);
  const scope = new THREE.Group(); scope.position.y = 0.24; g.add(scope);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.5, 20, 1, true), metal(0x2b2f37, 0.4, 0.9)); tube.material.side = THREE.DoubleSide; tube.position.y = 0.2; scope.add(tube);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.06, 20), emissive(0x9fd0ff, 2.5)); lens.position.y = 0.45; lens.rotation.x = -Math.PI / 2; scope.add(lens);
  // fiber delay coil that holds Alice's photon while Bob's flies
  const coil = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 10, 48), emissive(0xff8a3a, 0.6)); coil.rotation.x = Math.PI / 2; coil.position.set(0.36, 0.08, 0.2); g.add(coil);
  for (let i = 0; i < 3; i++) { const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.3, 6), metal(0xcccccc)); ant.position.set(-0.36 + i * 0.05, 0.18, -0.25); g.add(ant); }
  g.userData = { scope, coil, lens };
  return g;
}
function makeMoonBase() {
  const g = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.12, 8), metal(0xd9b35a, 0.35, 0.9)); deck.position.y = 0.2; g.add(deck);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 6), metal(0xbfc4cc)); leg.position.set(Math.cos(a) * 0.28, 0.1, Math.sin(a) * 0.28); leg.rotation.z = Math.cos(a) * 0.5; leg.rotation.x = -Math.sin(a) * 0.5; g.add(leg);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 12), metal(0xbfc4cc)); foot.position.set(Math.cos(a) * 0.36, 0.005, Math.sin(a) * 0.36); g.add(foot);
  }
  const hab = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.18, 8, 16), metal(0xeef0f4, 0.4, 0.2)); hab.rotation.z = Math.PI / 2; hab.position.y = 0.36; g.add(hab);
  const win1 = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), emissive(0xffd8a0, 2)); win1.position.set(0, 0.38, 0.121); g.add(win1);
  const scope = new THREE.Group(); scope.position.set(0.0, 0.5, 0); g.add(scope);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 10, 0, Math.PI * 2, 0, 0.9), metal(0xffffff, 0.25, 0.4)); dish.material.side = THREE.DoubleSide; dish.rotation.x = Math.PI; dish.position.y = 0.16; scope.add(dish);
  const feed = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.14, 8), emissive(0x9fd0ff, 2.5)); feed.position.y = 0.12; scope.add(feed);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.01, 0.16), new THREE.MeshStandardMaterial({ color: 0x1b2a5a, metalness: 0.6, roughness: 0.3, emissive: 0x0a1430 })); panel.position.set(-0.4, 0.3, 0); panel.rotation.z = 0.5; g.add(panel);
  g.userData = { scope };
  return g;
}
function makeEve() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), metal(0x1a1b20, 0.3, 0.9)); body.scale.set(1, 1.3, 1); g.add(body);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.04, 8, 40), emissive(0xff3030, 1.6)); band.rotation.x = Math.PI / 2; g.add(band);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 8), metal(0x444850)); arm.rotation.z = Math.PI / 2; arm.position.x = s * 0.9; g.add(arm);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.03, 0.7), new THREE.MeshStandardMaterial({ color: 0x3a0d12, metalness: 0.7, roughness: 0.35, emissive: 0x2a0306 })); wing.position.x = s * 1.85; g.add(wing);
    for (let k = 0; k < 4; k++) { const rib = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, 0.7), emissive(0xff4040, 0.5)); rib.position.set(s * (1.4 + k * 0.3), 0, 0); g.add(rib); }
  }
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 12), emissive(0xff2020, 4)); eye.position.set(0, -0.1, 0.5); g.add(eye);
  const eyeGlow = glowSprite(RED, 1.6, 0.8); eyeGlow.position.copy(eye.position); g.add(eyeGlow);
  // a trap: a ring-shaped detector placed across the beam
  const trap = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 10, 40), emissive(0xff5050, 1.0)); trap.position.set(0, -1.3, 0); g.add(trap);
  g.userData = { band, eyeGlow, trap };
  return g;
}

const station = makeStation(); station.scale.setScalar(1.15);
const stNormal = toMoon.clone().add(new THREE.Vector3(0, 0.25, 0.35)).normalize();
orientOnSurface(station, E.clone().addScaledVector(stNormal, RE * 0.995), stNormal); scene.add(station);
const base = makeMoonBase(); base.scale.setScalar(0.7);
const bsNormal = toMoon.clone().negate().add(new THREE.Vector3(0, 0.2, 0.3)).normalize();
orientOnSurface(base, M.clone().addScaledVector(bsNormal, RM * 0.99), bsNormal); scene.add(base);
scene.updateMatrixWorld(true);
const stTip = new THREE.Vector3(), bsTip = new THREE.Vector3();
station.userData.lens.getWorldPosition(stTip); base.userData.scope.getWorldPosition(bsTip);
const linkMid = stTip.clone().lerp(bsTip, 0.5);
const eve = makeEve(); eve.scale.setScalar(1.3); scene.add(eve);
const EVE_POS = linkMid.clone().add(new THREE.Vector3(0, 1.7, 0));

// beam line + lamps
const beamGeo = new THREE.BufferGeometry().setFromPoints([stTip, bsTip]);
const beam = new THREE.Line(beamGeo, new THREE.LineBasicMaterial({ color: 0x8fb8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
scene.add(beam);
const lampA = glowSprite(WHITE, 2.2, 0); const lampB = glowSprite(WHITE, 1.4, 0);
lampA.position.copy(stTip).addScaledVector(stNormal, 0.6); lampB.position.copy(bsTip).addScaledVector(bsNormal, 0.4);
scene.add(lampA, lampB);

// photon pool
const photons = Array.from({ length: 12 }, () => { const s = glowSprite(new THREE.Color(0xd8c8ff), 1.4, 0); scene.add(s); const tr = glowSprite(new THREE.Color(0x9a7cff), 0.8, 0); scene.add(tr); return { s, tr }; });
// light-signal front and radio pulses
const lightFront = glowSprite(new THREE.Color(0xffffff), 3.0, 0); scene.add(lightFront);
const radio = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 48), new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(m); return m; });

// ---------------------------------------------------------------- LAB (close-up, far away from the space set)
const L = new THREE.Vector3(5000, 0, 0);
const labG = new THREE.Group(); labG.position.copy(L); scene.add(labG);
{
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 96), new THREE.MeshStandardMaterial({ color: 0x0c0e13, roughness: 0.35, metalness: 0.6 })); floor.rotation.x = -Math.PI / 2; labG.add(floor);
  const grid = new THREE.PolarGridHelper(8.5, 16, 10, 96, 0x2a3140, 0x1a1f2a); grid.position.y = 0.002; labG.add(grid);
  const key = new THREE.SpotLight(0xfff0e0, 140, 30, 0.7, 0.6, 1.5); key.position.set(0, 9, 5); key.target = floor; labG.add(key);
  const rimL = new THREE.PointLight(0x5f9dff, 12, 12, 1.4); rimL.position.set(-4, 2.5, -2); labG.add(rimL);
  const rimR = new THREE.PointLight(0xff8a3a, 10, 12, 1.4); rimR.position.set(4, 2.5, -2); labG.add(rimR);
}
// hall dressing in the house style: dark mirror floor, monolith pillars, drifting wireframe shards
const shards = [];
{
  const mirror = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshStandardMaterial({ color: 0x07080b, roughness: 0.12, metalness: 0.9 }));
  mirror.rotation.x = -Math.PI / 2; mirror.position.y = -0.01; labG.add(mirror);
  const tile = new THREE.GridHelper(60, 40, 0x1c2230, 0x121620); tile.position.y = 0.0; labG.add(tile);
  for (const [x, z, h] of [[-9, -6, 10], [9, -6, 11], [-13, 1, 12], [13, 1, 9], [-6, -12, 14], [6, -12, 13]]) {
    const mono = new THREE.Mesh(new THREE.BoxGeometry(1.4, h, 1.4), new THREE.MeshStandardMaterial({ color: 0x0b0c10, roughness: 0.4, metalness: 0.7 }));
    mono.position.set(x, h / 2, z); labG.add(mono);
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(mono.geometry), new THREE.LineBasicMaterial({ color: 0x2a3142 })); edge.position.copy(mono.position); labG.add(edge);
  }
  const geos = [new THREE.IcosahedronGeometry(0.4, 0), new THREE.OctahedronGeometry(0.45, 0), new THREE.TetrahedronGeometry(0.5, 0)];
  for (let i = 0; i < 26; i++) {
    const w = new THREE.LineSegments(new THREE.EdgesGeometry(geos[i % 3]), new THREE.LineBasicMaterial({ color: 0x8a94a8, transparent: true, opacity: 0.55 }));
    const home = new THREE.Vector3((texRng() - 0.5) * 22, 1 + texRng() * 7, -3 - texRng() * 10);
    w.userData = { home, sp: 0.2 + texRng() * 0.5, ph: texRng() * 6 }; w.scale.setScalar(0.6 + texRng());
    labG.add(w); shards.push(w);
  }
}
// entanglement source: SPDC crystal inside three gimbal rings on a pedestal
const src = new THREE.Group(); labG.add(src);
{
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.7, 1.0, 40), metal(0x2c313b, 0.35, 0.9)); ped.position.y = 0.5; src.add(ped);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.04, 12, 48), emissive(0xff8a3a, 1.2)); collar.rotation.x = Math.PI / 2; collar.position.y = 1.0; src.add(collar);
}
const gimbals = [0.9, 0.75, 0.6].map((r, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 12, 80), metal([0xc9ced8, 0xb08a4a, 0x8a94a8][i], 0.25, 1)); m.position.y = 1.9; src.add(m); return m; });
const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), new THREE.MeshStandardMaterial({ color: 0xd8c8ff, emissive: 0x7a4cff, emissiveIntensity: 1.6, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.92 }));
crystal.position.y = 1.9; src.add(crystal);
const crystalGlow = glowSprite(VIOLET, 2.2, 0.6); crystalGlow.position.y = 1.9; src.add(crystalGlow);

// qubit model: Bloch sphere with glass shell, meridian rings, state arrow, orbiting probability cloud
function makeQubit(tint) {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.75, 48, 32), new THREE.MeshPhysicalMaterial({ color: tint, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.16, clearcoat: 1, depthWrite: false }));
  g.add(shell);
  for (const [rx, rz] of [[Math.PI / 2, 0], [0, 0], [0, Math.PI / 2]]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.008, 8, 96), new THREE.MeshBasicMaterial({ color: 0x9aa6bd, transparent: true, opacity: 0.45 })); r.rotation.set(rx, 0, rz); g.add(r); }
  const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.7, 6), new THREE.MeshBasicMaterial({ color: 0x5d6574 })); g.add(axis);
  const arrow = new THREE.Group(); g.add(arrow);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 12), emissive(0xffffff, 1.4)); shaft.position.y = 0.3; arrow.add(shaft);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 16), emissive(0xffffff, 1.6)); head.position.y = 0.66; arrow.add(head);
  const core = glowSprite(WHITE, 0.9, 0.7); g.add(core);
  const N = 220, pos = new Float32Array(N * 3); const seeds = [];
  for (let i = 0; i < N; i++) { const u = texRng() * 2 - 1, th = texRng() * 6.283, s = Math.sqrt(1 - u * u), r = 0.35 + 0.35 * texRng(); seeds.push([s * Math.cos(th) * r, u * r, s * Math.sin(th) * r]); }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const cloud = new THREE.Points(cg, new THREE.PointsMaterial({ color: 0xc8b8ff, size: 0.035, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
  g.add(cloud);
  const lab = glowSprite(WHITE, 0.01, 0); g.add(lab);
  g.userData = { arrow, shaft, head, core, cloud, seeds, shell };
  return g;
}
const qA = makeQubit(0x6fa8ff), qB = makeQubit(0xff9a5a);
labG.add(qA, qB);
// entanglement thread between the two qubits (twisted double helix of points)
const helixN = 160;
const helix = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(helixN * 3), 3)),
  new THREE.PointsMaterial({ color: 0xc9a4ff, size: 0.05, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
labG.add(helix);
// analysers (rings with a polariser slit) in front of each qubit
function makeAnalyser(c) {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.05, 12, 64), metal(0x8892a6, 0.3, 1)); g.add(ring);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.9, 0.02), emissive(c, 1.2)); g.add(bar);
  g.userData = { ring, bar }; return g;
}
const anA = makeAnalyser(0x6fa8ff), anB = makeAnalyser(0xff8a3a); labG.add(anA, anB);

// ---------------------------------------------------------------- labels
const LBL = [];
function label(html, getPos, show, cls = '') { const el = document.createElement('div'); el.className = 'lbl ' + cls; el.innerHTML = html; $('labels').appendChild(el); LBL.push({ el, getPos, show }); return el; }
const _v = new THREE.Vector3();
const labLblOn = t => (t > 6.8 && t < 10.5) || (t > 23.6 && t < 27.9);
const qALbl = label('ALICE\'S QUBIT', () => _v.copy(qA.position).add(L).add(new THREE.Vector3(0, -1.0, 0)), labLblOn);
const qBLbl = label('BOB\'S QUBIT', () => _v.copy(qB.position).add(L).add(new THREE.Vector3(0, -1.0, 0)), labLblOn);
label('EARTH · ALICE', () => _v.copy(E).add(new THREE.Vector3(0, RE + 1.2, 0)), t => t > 44.5 && t < 104);
label('MOON · BOB', () => _v.copy(M).add(new THREE.Vector3(0, RM + 1.0, 0)), t => t > 44.5 && t < 104);
label('ALICE · GROUND STATION', () => _v.copy(stTip).addScaledVector(stNormal, 0.9), t => t > 29 && t < 35.5);
label('BOB · MOON BASE', () => _v.copy(bsTip).addScaledVector(bsNormal, 0.6), t => t > 41.6 && t < 44.2);
label('EVE · INTERCEPT SATELLITE', () => _v.copy(eve.position).add(new THREE.Vector3(0, 2.0, 0)), t => t > 88 && t < 103, 'eve');
const angLblA = label('', () => _v.copy(stTip).addScaledVector(stNormal, 2.2), t => t > 71.5 && t < 102.5);
const angLblB = label('', () => _v.copy(bsTip).addScaledVector(bsNormal, 1.6), t => t > 71.5 && t < 102.5);

// ---------------------------------------------------------------- post-processing
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.9, 0.5, 0.7);
composer.addPass(bloom);
composer.addPass(new OutputPass());
let VW = 1, VH = 1;
function resize() {
  VW = innerWidth; VH = innerHeight;
  renderer.setSize(VW, VH, false); composer.setSize(VW, VH);
  camera.aspect = VW / VH; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

// ---------------------------------------------------------------- camera script
const WIDE = { p: new THREE.Vector3(0, 20, 118), q: new THREE.Vector3(0, 1, -4) };
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const earthNear = { p: E.clone().add(v3(9, 6, 24)), q: E.clone().add(v3(2.5, 0.5, 0)) };
const stationClose = { p: stTip.clone().addScaledVector(stNormal, 3).add(v3(-2.5, 1, 3)), q: stTip.clone() };
const moonClose = { p: bsTip.clone().addScaledVector(bsNormal, 2.2).add(v3(-1.6, 0.8, 2.2)), q: M.clone().lerp(bsTip, 0.6) };
const threeQ = { p: v3(-24, 16, 96), q: v3(6, 0, -4) };
const eveShot = { p: EVE_POS.clone().add(v3(-9, 5, 22)), q: EVE_POS.clone().add(v3(0, -1, 0)) };
const labShot = { p: L.clone().add(v3(0, 3.0, 11.5)), q: L.clone().add(v3(0, 1.5, 0)) };
const labClose = { p: L.clone().add(v3(-1.6, 2.4, 7.0)), q: L.clone().add(v3(0, 1.7, 0)) };
// keyframes: [time, shot]; between keys the camera eases; null means "photon follow" handled below
const KEYS = [
  [0, labShot], [8, labShot], [12, labClose], [22.6, labClose], [24.4, labShot], [28.6, labShot],
  [28.7, earthNear], [32.5, stationClose], [34.6, stationClose],
  [42.4, moonClose], [44.2, moonClose], [48.5, WIDE], [70.5, WIDE], [74, threeQ], [86.4, threeQ],
  [89, eveShot], [94, eveShot], [97.5, WIDE], [112, WIDE],
];
const _p = new THREE.Vector3(), _q = new THREE.Vector3();
function cameraAt(t) {
  let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
  const [t0, a] = KEYS[i], [t1, b] = KEYS[i + 1];
  const u = smooth(t0, t1, t);
  _p.lerpVectors(a.p, b.p, u); _q.lerpVectors(a.q, b.q, u);
  // photon follow during the slow-motion flight
  if (t > 34.6 && t < 42.4) {
    const fu = clamp((t - first.emit) / (first.arrive - first.emit));
    const ph = stTip.clone().lerp(bsTip, smooth(0, 1, fu));
    const w = win(t, 34.6, 42.4, 2.2);
    const follow = ph.clone().add(v3(-5, 2.6, 9));
    _p.lerp(follow, w); _q.lerp(ph, w);
  }
  // gentle drift
  _p.x += Math.sin(t * 0.13) * 0.6; _p.y += Math.sin(t * 0.17) * 0.3;
  camera.position.copy(_p); camera.lookAt(_q); camera.updateMatrixWorld();
}

// ---------------------------------------------------------------- HUD
const capEl = $('caption').firstElementChild;
let lastCap = null;
const show = (id, v) => { const el = $(id); el.style.opacity = v; el.style.visibility = v > 0.01 ? 'visible' : 'hidden'; };
function bitsHtml(evs, side, t, n = 22) {
  const done = evs.filter(e => e.arrive <= t).slice(-n);
  return done.map(e => {
    const v = side === 'a' ? e.a : e.b, matched = e.thA === e.thB;
    let cls = matched ? (v ? 'one' : 'zero') : 'off';
    if (matched && e.a !== e.b) cls += ' err';
    return `<span class="${cls}">${v}</span>`;
  }).join('');
}
function statsFor(evs, t) {
  const done = evs.filter(e => e.arrive <= t);
  const m = done.filter(e => e.thA === e.thB);
  const agree = m.filter(e => e.a === e.b).length;
  const ones = side => done.filter(e => (side === 'a' ? e.a : e.b) === 1).length;
  return { n: done.length, m: m.length, agree, onesA: ones('a'), onesB: ones('b') };
}
const pct = (a, b) => b ? Math.round(100 * a / b) + '%' : '—';

// ---------------------------------------------------------------- update(t)
function update(t) {
  cameraAt(t);
  const inLab = t < 28.65;
  labG.visible = inLab;
  for (const o of [earth, clouds, atmo, moon, station, base, moonHalo, earthHalo]) o.visible = !inLab;
  stars.position.copy(camera.position);
  earth.rotation.y = 0.6 + t * 0.01; clouds.rotation.y = 0.6 + t * 0.016; moon.rotation.y = 2.0;

  // ----- lab
  if (inLab) {
    const sep = 2.6 + 0.25 * Math.sin(t * 0.4);
    qA.position.set(-sep, 1.9, 0); qB.position.set(sep, 1.9, 0);
    anA.position.set(-sep - 1.25, 1.9, 0); anB.position.set(sep + 1.25, 1.9, 0);
    anA.rotation.y = anB.rotation.y = Math.PI / 2;
    const appear = smooth(6.2, 7.4, t);
    for (const w of shards) { const u = w.userData; w.position.copy(u.home).add(v3(Math.sin(t * u.sp + u.ph) * 0.6, Math.sin(t * u.sp * 1.3 + u.ph) * 0.4, 0)); w.rotation.set(t * u.sp, t * u.sp * 0.7, 0); }
    gimbals.forEach((g, i) => g.rotation.set(t * (0.4 + i * 0.25), t * (0.3 - i * 0.2), t * 0.1 * i));
    crystal.rotation.set(t * 0.6, t * 0.9, 0);
    let lastEmit = -99; for (const p of lab) if (p.emit <= t) lastEmit = p.emit;
    const em = Math.exp(-Math.max(0, t - lastEmit) * 4);
    crystalGlow.material.opacity = 0.45 + 0.55 * em; crystalGlow.scale.setScalar(2 + 2.4 * em);
    // current pair state
    let cur = lab[0]; for (const p of lab) if (p.emit <= t) cur = p;
    for (const [q, side, mT] of [[qA, 'a', cur.mA], [qB, 'b', cur.mB]]) {
      const ud = q.userData; const v = side === 'a' ? cur.a : cur.b;
      const sinceEmit = t - cur.emit;
      q.scale.setScalar(appear * (cur === lab[0] ? 1 : 0.75 + 0.25 * smooth(0, 0.25, sinceEmit)));
      const measured = t >= mT;
      const u = measured ? smooth(mT, mT + 0.35, t) : 0;
      // undetermined: arrow precesses through all directions; measured: snaps to up (0) or down (1)
      const wob = new THREE.Euler(Math.sin(t * 3.1 + (side === 'a' ? 0 : 1.7)) * 1.6, t * 2.3, Math.cos(t * 2.7) * 1.6);
      const qw = new THREE.Quaternion().setFromEuler(wob);
      const qm = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), v ? Math.PI : 0);
      ud.arrow.quaternion.copy(qw).slerp(qm, u);
      const col = measured ? bitColor(v) : VIOLET;
      ud.shaft.material.emissive.copy(col); ud.head.material.emissive.copy(col);
      ud.core.material.color.copy(col); ud.core.material.opacity = 0.5 + 0.5 * Math.exp(-Math.max(0, t - mT) * 3) * (measured ? 1 : 0);
      ud.cloud.material.opacity = 0.85 * (1 - u);
      const arr = ud.cloud.geometry.attributes.position.array;
      for (let i = 0; i < ud.seeds.length; i++) { const [x, y, z] = ud.seeds[i]; const a = t * (0.6 + (i % 7) * 0.12); arr[i * 3] = x * Math.cos(a) - z * Math.sin(a); arr[i * 3 + 1] = y; arr[i * 3 + 2] = x * Math.sin(a) + z * Math.cos(a); }
      ud.cloud.geometry.attributes.position.needsUpdate = true;
    }
    // helix thread: bright while both unmeasured, flashes when a measurement happens
    const bothOpen = t < cur.mA, flash = Math.exp(-Math.max(0, t - cur.mA) * 3) + Math.exp(-Math.max(0, t - cur.mB) * 3) * (t >= cur.mB ? 1 : 0);
    const arr = helix.geometry.attributes.position.array;
    for (let i = 0; i < helixN; i++) {
      const s = i / (helixN - 1), strand = i % 2;
      const x = lerp(qA.position.x + 0.75, qB.position.x - 0.75, s);
      const ph = s * 14 + t * 3 + strand * Math.PI, r = 0.18 * Math.sin(Math.PI * s) + 0.03;
      arr[i * 3] = x; arr[i * 3 + 1] = 1.9 + Math.cos(ph) * r; arr[i * 3 + 2] = Math.sin(ph) * r;
    }
    helix.geometry.attributes.position.needsUpdate = true;
    helix.material.opacity = appear * (bothOpen ? 0.9 : 0.25 + 0.7 * Math.min(1, flash));
  }

  // ----- space: photons, lamps, beam
  beam.material.opacity = inLab ? 0 : 0.16 * smooth(34, 36, t) * (1 - smooth(103, 104, t));
  let pi = 0, shown = null;
  for (const e of ALL) {
    if (e.emit > t) break;
    if (e.arrive <= t) shown = e;
    const u = (t - e.emit) / (e.arrive - e.emit);
    if (u >= 0 && u <= 1 && pi < photons.length && !inLab) {
      const P = photons[pi++]; const pos = stTip.clone().lerp(bsTip, e.seg === 'first' ? smooth(0, 1, u) : u);
      // Eve's interception: the photon passes through Eve's trap ring at the midpoint
      P.s.position.copy(pos); P.s.material.opacity = 1;
      let c = new THREE.Color(0xd8c8ff);
      if (e.seg === 'eve' && u > 0.5) c = new THREE.Color(0xff6a6a);
      P.s.material.color.copy(c); P.s.scale.setScalar(e.seg === 'first' ? 1.2 : 1.8);
      P.tr.position.copy(stTip.clone().lerp(bsTip, Math.max(0, u - 0.025))); P.tr.material.opacity = 0.6; P.tr.material.color.copy(c);
    }
  }
  for (; pi < photons.length; pi++) { photons[pi].s.material.opacity = 0; photons[pi].tr.material.opacity = 0; }
  if (shown && !inLab) {
    const f = Math.exp(-(t - shown.arrive) * 3.5);
    lampA.material.color.copy(bitColor(shown.a)); lampB.material.color.copy(bitColor(shown.b));
    const vis = (t < 103.5) ? 1 : 0;
    lampA.material.opacity = vis * (0.35 + 0.65 * f); lampB.material.opacity = vis * (0.35 + 0.65 * f);
    lampA.scale.setScalar(1.6 + 1.6 * f); lampB.scale.setScalar(1.1 + 1.2 * f);
  } else { lampA.material.opacity = lampB.material.opacity = 0; }
  // fiber coil glows while Alice's photon waits for Bob's to arrive
  station.userData.coil.material.emissiveIntensity = 0.4 + (ALL.some(e => e.emit <= t && e.arrive > t) ? 1.6 : 0);
  // light-speed front: a hypothetical signal sent by Alice at t=54.4 reaches the Moon at 55.7
  {
    const t0 = 54.4, u = (t - t0) / LT;
    lightFront.material.opacity = (u >= 0 && u <= 1.15 && !inLab) ? 0.9 * (1 - smooth(1.0, 1.15, u)) : 0;
    lightFront.position.copy(stTip).lerp(bsTip, clamp(u));
  }
  // radio comparison: Earth→Moon and back, 1.28 s each way, twice
  radio.forEach((r, k) => {
    const t0 = 64.2 + k * 1.45, out = k % 2 === 0, u = (t - t0) / LT;
    const on = u >= 0 && u <= 1 && !inLab;
    r.material.opacity = on ? 0.85 * Math.sin(Math.PI * u) : 0;
    const a = out ? stTip : bsTip, b = out ? bsTip : stTip;
    r.position.copy(a).lerp(b, clamp(u)); r.lookAt(b); r.scale.setScalar(0.8 + 0.6 * Math.sin(Math.PI * clamp(u)));
  });
  // Eve flies in
  const eIn = smooth(86.8, 89.2, t) * (1 - smooth(102.6, 104, t));
  eve.visible = eIn > 0.001 && !inLab;
  eve.position.copy(EVE_POS).add(v3(0, 30 * (1 - eIn), -20 * (1 - eIn)));
  eve.rotation.y = 0.3 + t * 0.15; eve.userData.band.rotation.z = t * 2;
  eve.userData.trap.rotation.y = -eve.rotation.y; eve.userData.trap.position.y = -1.3;
  eve.userData.eyeGlow.material.opacity = 0.6 + 0.4 * Math.sin(t * 6);

  // ----- HUD
  let cap = ''; for (const [a, b, s] of CAPTIONS) if (t >= a && t < b) { cap = s; break; }
  if (cap !== lastCap) { capEl.textContent = cap; lastCap = cap; }
  show('title', win(t, 0.0, 5.2, 0.7));
  show('outro', smooth(104.6, 105.6, t));
  show('chapter', win(t, 5.0, 104.6, 0.6));
  show('statePanel', win(t, 9.8, 28.4, 0.5));
  show('distPanel', win(t, 34.2, 44.4, 0.4));
  {
    const fu = clamp((t - first.emit) / (first.arrive - first.emit));
    $('distVal').textContent = Math.round(fu * KM).toLocaleString('en-US') + ' km';
    $('ltVal').textContent = (fu * LT).toFixed(2) + ' s';
  }
  const sideOn = Math.max(win(t, 44.4, 103.8, 0.5));
  show('alicePanel', sideOn); show('bobPanel', sideOn); show('matchPanel', sideOn);
  show('evePanel', win(t, 92.0, 103.8, 0.5));
  if (sideOn > 0) {
    const set = t < 70.8 ? sSame : t < 88.4 ? sBases : sEve;
    $('aBits').innerHTML = bitsHtml(set, 'a', t); $('bBits').innerHTML = bitsHtml(set, 'b', t);
    const st = statsFor(set, t);
    $('aStat').innerHTML = `<span class="dim">ones in own bits</span> ${pct(st.onesA, st.n)} <span class="dim">of ${st.n}</span>`;
    $('bStat').innerHTML = `<span class="dim">ones in own bits</span> ${pct(st.onesB, st.n)} <span class="dim">of ${st.n}</span>`;
    const bad = set === sEve && st.m > 0 && st.agree / st.m < 0.9;
    const head = set === sSame ? 'BOTH AT 0° · RESULTS MATCH' : set === sBases ? 'RANDOM 0°/45° · MATCHED ORIENTATIONS KEPT' : 'EVE ON THE LINK · MATCHED ORIENTATIONS';
    const right = set === sSame ? `${st.agree}/${st.m} pairs` : `${st.agree}/${st.m} kept bits agree`;
    const extra = set === sSame ? '<span class="dim">theory 100% · each side alone ≈ 50% ones</span>'
      : set === sBases ? `<span class="dim">grey = orientations differed, dropped · key so far ${st.m} bits</span>`
      : `<span style="color:#ff8a8a">QBER ${pct(st.m - st.agree, st.m)} · theory 25% · ABORT</span>`;
    $('matchPanel').innerHTML = `<div class="ph mono">${head}</div><div class="mbig ${bad ? 'bad' : ''}">${pct(st.agree, st.m)}</div><div class="mrow mono"><span class="dim">agreement</span><span>${right}</span></div><div class="mrow mono" style="font-size:10.5px">${extra}</div>`;
    let last = null; for (const e of set) if (e.emit <= t) last = e;
    if (last && set !== sSame) { angLblA.innerHTML = `ALICE <b>${last.thA}°</b>`; angLblB.innerHTML = `BOB <b>${last.thB}°</b>`; }
  }
  // labels
  for (const Lb of LBL) {
    if (!Lb.show(t)) { Lb.el.style.opacity = 0; continue; }
    _p.copy(Lb.getPos()).project(camera);
    if (_p.z > 1 || Math.abs(_p.x) > 1.1 || Math.abs(_p.y) > 1.1) { Lb.el.style.opacity = 0; continue; }
    Lb.el.style.opacity = 1; Lb.el.style.left = ((_p.x * 0.5 + 0.5) * VW) + 'px'; Lb.el.style.top = ((1 - (_p.y * 0.5 + 0.5)) * VH) + 'px';
  }
  let fade = 1 - smooth(0, 0.6, t);
  fade = Math.max(fade, smooth(27.9, 28.6, t) * (1 - smooth(28.7, 29.6, t)));
  fade = Math.max(fade, smooth(110.8, 112, t));
  $('fade').style.opacity = fade;
  $('barFill').style.width = (100 * t / DURATION) + '%';
}

// ---------------------------------------------------------------- clock & scene contract
let T = parseFloat(params.get('t') || '0'), playing = true, last = performance.now(), ended = false;
function onEnd() {
  if (ended) return; ended = true;
  try { window.parent.postMessage({ type: 'qkd-scene-complete', scene: '04' }, '*'); } catch (e) {}
  if (NEXT) { const a = $('nextBtn'); a.href = NEXT; a.classList.remove('hidden'); if (AUTOPLAY && !RECORD) setTimeout(() => location.href = NEXT, 2500); }
}
function replay() { T = 0; ended = false; playing = true; }
addEventListener('message', ev => { const d = ev.data; if (d && d.type === 'qkd-replay') replay(); if (d && d.type === 'qkd-pause') playing = false; if (d && d.type === 'qkd-play') playing = true; });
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
  if (e.code === 'ArrowLeft') { T = Math.max(0, T - 5); ended = false; }
  if (e.code === 'KeyR') replay();
});
$('controls').style.pointerEvents = 'auto';
$('bar').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(); T = DURATION * (e.clientX - r.left) / r.width; ended = false; });

window.__data = { seed: SEED, lightTime_s: LT, distance_km: KM, lab, first, same: sSame, bases: sBases, eve: sEve };
if (RECORD) {
  window.__duration = DURATION;
  window.__renderAt = t => { update(t); composer.render(); return true; };
  window.__ready = document.fonts.ready.then(() => true);
} else {
  // ?autoplay=1 starts immediately (this scene never needs a click; there is no audio)
  requestAnimationFrame(frame);
}
