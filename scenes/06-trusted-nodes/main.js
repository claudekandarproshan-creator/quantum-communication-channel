// Checkpoint 06 · Trusted quantum nodes — scripted 3D explainer (Three.js).
// Story: Alice (Exam Cell, BIT Chennai) must get the exam answer key to Bob (Examination Centre).
// One QKD link cannot span the distance, so a trusted university relay R joins two hops:
//   hop A–R builds K_AR (BB84), hop R–B builds K_RB (BB84 aborted by Eve's QBER, then E91 passes).
// The QRNG session key K_S is forwarded by one-time-pad re-encryption:
//   1011 ⊕ 0110 = 1101 → R: 1101 ⊕ 0110 = 1011 → 1011 ⊕ 1100 = 0111 → B: 0111 ⊕ 1100 = 1011.
// Finally the answer key is sealed with AES-GCM (WebCrypto) and tamper-checked.
// The whole picture is a pure function of time t, so it can be rendered frame by frame (?record=1).
// Contract: ?autoplay=1 · message {type:'qkd-replay'} restarts · posts {type:'qkd-scene-complete', scene:'06'}.

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { bb84, e91, xor4, mulberry32, POLICY } from './sim.js';

// ---------------------------------------------------------------- params & helpers
const params = new URLSearchParams(location.search);
const RECORD = params.has('record');
const AUTOPLAY = params.get('autoplay') === '1';
const NEXT = params.get('next');
const DURATION = 132;
if (RECORD) document.body.classList.add('record');
const $ = id => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * u * (u * (u * 6 - 15) + 10); };
const win = (t, a, b, f = 0.5) => smooth(a, a + f, t) * (1 - smooth(b - f, b, t));
const hash = i => { let x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------------------------------------------------------------- the numbers (seeded simulation)
const SIM = {
  ar: bb84({ n: 2000, seed: 61 }),
  rbEve: bb84({ n: 2000, f: 1, seed: 62 }),
  rb: e91({ n: 6000, seed: 63 }),
};
const K = { s: '1011', ar: '0110', rb: '1100' };
K.c1 = xor4(K.s, K.ar); K.r = xor4(K.c1, K.ar); K.c2 = xor4(K.r, K.rb); K.b = xor4(K.c2, K.rb);
console.assert(K.c1 === '1101' && K.r === '1011' && K.c2 === '0111' && K.b === '1011', 'relay walkthrough mismatch');
window.__sim = { SIM: { ar: { ...SIM.ar, rounds: undefined }, rbEve: { ...SIM.rbEve, rounds: undefined }, rb: SIM.rb }, K };

// ---------------------------------------------------------------- AES-GCM with WebCrypto (real cipher, mock payload)
const PAPER = 'BIT CHENNAI · MOCK EXAM · ANSWER KEY\nQ1 B   Q2 D   Q3 A   Q4 C   Q5 B';
const AES = { ready: false };
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
(async () => {
  try {
    const r = mulberry32(1011); // replayable TEACHING key: mock payloads only
    const raw = new Uint8Array(16).map(() => Math.floor(r() * 256));
    const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
    // fresh random 96-bit nonce per encryption; only ?record=1 uses a seeded one so video re-renders match
    const iv = RECORD ? new Uint8Array(12).map(() => Math.floor(r() * 256)) : crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(PAPER));
    const pt = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct));
    const bad = new Uint8Array(ct.slice(0)); bad[5] ^= 0x01;   // Eve flips one bit
    let tamper = 'decrypted (unexpected)';
    try { await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, bad); } catch (e) { tamper = 'authentication failed · no plaintext released'; }
    Object.assign(AES, { ready: true, key: hex(raw), iv: hex(iv), ct: hex(ct), pt, ok: pt === PAPER, tamper });
  } catch (e) { Object.assign(AES, { ready: false, err: String(e) }); }
  window.__aes = AES;
})();

// ---------------------------------------------------------------- renderer, scene, camera
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: RECORD });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020309);
scene.fog = new THREE.FogExp2(0x03050b, 0.0085);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.25;
const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 900);

scene.add(new THREE.HemisphereLight(0x5a6c9a, 0x05060a, 0.55));
const moon = new THREE.DirectionalLight(0x9fb4ff, 1.1); moon.position.set(-30, 60, 40); scene.add(moon);

// ground, grid, terrain rings
const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ color: 0x05070b, roughness: 0.22, metalness: 0.85 }));
ground.rotation.x = -Math.PI / 2; scene.add(ground);
const grid = new THREE.GridHelper(400, 160, 0x1b2a44, 0x0d1424); grid.position.y = 0.01;
grid.material.transparent = true; grid.material.opacity = 0.45; scene.add(grid);

// stars
{
  const n = 2200, pos = new Float32Array(n * 3), r = mulberry32(7);
  for (let i = 0; i < n; i++) {
    const th = r() * Math.PI * 2, ph = Math.acos(r() * 0.95), R = 320;
    pos.set([R * Math.sin(ph) * Math.cos(th), R * Math.cos(ph) - 20, R * Math.sin(ph) * Math.sin(th)], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xaab8ff, size: 0.9, sizeAttenuation: true, fog: false, transparent: true, opacity: 0.8 })));
}

// ---------------------------------------------------------------- "Before the Bit" hall look: black monoliths + drifting wireframe shards
const SHARDS = [];
{
  const r = mulberry32(99), monoMat = new THREE.MeshStandardMaterial({ color: 0x05060a, roughness: 0.18, metalness: 0.9 });
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2 + r() * 0.2, d = 70 + r() * 40, h = 30 + r() * 45, w = 3 + r() * 4;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w * (0.6 + r() * 0.6)), monoMat);
    m.position.set(Math.cos(a) * d, h / 2, Math.sin(a) * d - 10); m.rotation.y = r() * Math.PI; scene.add(m);
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: 0x1c2638, transparent: true, opacity: 0.7 }));
    edge.position.copy(m.position); edge.rotation.copy(m.rotation); scene.add(edge);
  }
  const geos = [new THREE.IcosahedronGeometry(1, 0), new THREE.OctahedronGeometry(1, 0), new THREE.TetrahedronGeometry(1, 0), new THREE.DodecahedronGeometry(1, 0)];
  for (let i = 0; i < 46; i++) {
    const g = geos[i % 4], sc = 0.6 + r() * 2.2;
    const m = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: 0x8b98b8, transparent: true, opacity: 0.35 + r() * 0.35 }));
    const a = r() * Math.PI * 2, d = 28 + r() * 60;
    m.userData = { base: V(Math.cos(a) * d, 8 + r() * 30, Math.sin(a) * d - 10), sp: 0.2 + r() * 0.5, ph: r() * 6.28 };
    m.scale.setScalar(sc); scene.add(m); SHARDS.push(m);
  }
}
function driftShards(t) {
  for (const m of SHARDS) { const u = m.userData; m.position.copy(u.base).add(_v.set(Math.sin(t * u.sp * 0.3 + u.ph) * 1.5, Math.sin(t * u.sp * 0.5 + u.ph) * 1.2, 0)); m.rotation.set(t * u.sp * 0.4 + u.ph, t * u.sp * 0.3, 0); }
}

// ---------------------------------------------------------------- building blocks
function windowTexture(seed, tint) {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d'), r = mulberry32(seed);
  g.fillStyle = '#000'; g.fillRect(0, 0, 64, 128);
  for (let y = 4; y < 124; y += 8) for (let x = 4; x < 60; x += 8) {
    const lit = r(); if (lit < 0.42) continue;
    g.fillStyle = lit > 0.93 ? '#fff4d8' : tint; g.globalAlpha = 0.35 + 0.65 * r();
    g.fillRect(x, y, 5, 4);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const glowMat = (hexc, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hexc).multiplyScalar(k), toneMapped: false });

function makeCampus(cx, cz, tint, seed, faceDir) {
  const g = new THREE.Group(); g.position.set(cx, 0, cz); scene.add(g);
  const r = mulberry32(seed);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(11, 12, 0.5, 48), new THREE.MeshStandardMaterial({ color: 0x0b0f18, roughness: 0.5, metalness: 0.6 }));
  base.position.y = 0.25; g.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(11.5, 0.06, 8, 96), glowMat(tint, 1.4)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.52; g.add(ring);
  const wt = windowTexture(seed, '#' + new THREE.Color(tint).getHexString());
  for (let i = 0; i < 9; i++) {
    const a = r() * Math.PI * 2, d = 4 + r() * 5.5;
    const w = 1.6 + r() * 2.2, h = 2 + r() * 6.5, dd = 1.6 + r() * 2.2;
    const tex = wt.clone(); tex.needsUpdate = true; tex.repeat.set(w / 2.5, h / 5);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), new THREE.MeshStandardMaterial({ color: 0x0d121c, roughness: 0.35, metalness: 0.75, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.3 }));
    m.position.set(Math.cos(a) * d, 0.5 + h / 2, Math.sin(a) * d); m.rotation.y = r() * Math.PI; g.add(m);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.08, dd + 0.08), glowMat(tint, 0.9)); cap.position.copy(m.position); cap.position.y = 0.5 + h; cap.rotation.y = m.rotation.y; g.add(cap);
  }
  // exam hall with dome
  const hall = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 2.6, 24), new THREE.MeshStandardMaterial({ color: 0x141a26, roughness: 0.3, metalness: 0.8 }));
  hall.position.set(faceDir * -4, 1.8, 3.5); g.add(hall);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x1c2433, roughness: 0.15, metalness: 0.95, emissive: tint, emissiveIntensity: 0.08 }));
  dome.position.set(faceDir * -4, 3.1, 3.5); g.add(dome);
  // node tower: lattice mast + core
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.45, 7.5, 6), new THREE.MeshStandardMaterial({ color: 0x2a3142, roughness: 0.4, metalness: 0.9 }));
  mast.position.set(faceDir * 2, 4.25, -1); g.add(mast);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 1), glowMat(tint, 1.3)); core.position.set(faceDir * 2, 8.3, -1); g.add(core);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.05, 8, 64), glowMat(tint, 1.6)); halo.position.copy(core.position); g.add(halo);
  const halo2 = halo.clone(); halo2.scale.setScalar(1.35); g.add(halo2);
  const pl = new THREE.PointLight(tint, 25, 30, 1.6); pl.position.copy(core.position); g.add(pl);
  // QRNG ring (used at Alice only): a beam splitter cube between two detectors
  const nodePos = core.position.clone().add(g.position);
  return { g, core, halo, halo2, nodePos };
}

function makePerson(color, x, z, rotY) {
  const g = new THREE.Group(); g.position.set(x, 0.5, z); g.rotation.y = rotY;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.0, 6, 16), new THREE.MeshStandardMaterial({ color: 0x1a2030, roughness: 0.5, metalness: 0.3, emissive: color, emissiveIntensity: 0.25 }));
  body.position.y = 0.95; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 16), new THREE.MeshStandardMaterial({ color: 0xe8d2bf, roughness: 0.6 }));
  head.position.y = 2.05; g.add(head);
  const badge = new THREE.Mesh(new THREE.CircleGeometry(0.12, 16), glowMat(color, 2)); badge.position.set(0, 1.3, 0.43); g.add(badge);
  const pad = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.75, 32), glowMat(color, 1.5)); pad.rotation.x = -Math.PI / 2; pad.position.y = 0.02; g.add(pad);
  scene.add(g); return g;
}

const A = makeCampus(-30, 8, 0xf08a3c, 11, -1);
const B = makeCampus(30, 8, 0x6fa8ff, 22, 1);
const alice = makePerson(0xf08a3c, -24, 14, 0.6);
const bob = makePerson(0x6fa8ff, 24, 14, -0.6);

// ---------------------------------------------------------------- the trusted relay (vault on a hill)
const R = { g: new THREE.Group() }; R.g.position.set(0, 0, -10); scene.add(R.g);
{
  const hill = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 12, 2.4, 6), new THREE.MeshStandardMaterial({ color: 0x0b0e16, roughness: 0.6, metalness: 0.5 }));
  hill.position.y = 1.2; R.g.add(hill);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(8.6, 0.05, 6, 6), glowMat(0xffd27a, 1.2)); rim.rotation.x = Math.PI / 2; rim.rotation.z = Math.PI / 6; rim.position.y = 2.42; R.g.add(rim);
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 3.2, 6), new THREE.MeshStandardMaterial({ color: 0x1a1f2b, roughness: 0.25, metalness: 0.95 }));
  vault.position.y = 4.0; R.g.add(vault);
  const vrim = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.25, 0.12, 6), glowMat(0xffd27a, 1.3)); vrim.position.y = 5.65; R.g.add(vrim);
  R.crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.9, 0), glowMat(0xffd27a, 1.0)); R.crystal.position.y = 7.6; R.g.add(R.crystal);
  R.rings = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(1.6 + i * 0.45, 0.045, 8, 80), glowMat(i === 1 ? 0x5ee6ff : 0xffd27a, 1.3)); m.position.y = 7.6; R.g.add(m); return m; });
  // shutters that seal the vault around the key (physical security)
  R.shutters = [];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2 + Math.PI / 6;
    const s = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.6, 0.18), new THREE.MeshStandardMaterial({ color: 0x232a38, roughness: 0.25, metalness: 0.95, emissive: 0xff3040, emissiveIntensity: 0 }));
    s.userData.a = a; s.rotation.y = -a + Math.PI / 2; R.g.add(s); R.shutters.push(s);
  }
  // perimeter fence with security lamps
  R.lamps = [];
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.6, 6), new THREE.MeshStandardMaterial({ color: 0x3a4255, metalness: 0.9, roughness: 0.4 }));
    post.position.set(Math.cos(a) * 7.6, 3.2, Math.sin(a) * 7.6); R.g.add(post);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), glowMat(0xff3040, 0.25)); lamp.position.set(post.position.x, 4.05, post.position.z); R.g.add(lamp); R.lamps.push(lamp);
  }
  // dishes facing A and B
  for (const s of [-1, 1]) {
    const dish = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 3.2), new THREE.MeshStandardMaterial({ color: 0x9aa6bd, metalness: 0.8, roughness: 0.3, side: THREE.DoubleSide }));
    dish.position.set(s * 4.6, 4.2, 1.5); dish.rotation.z = s * Math.PI / 2.4; R.g.add(dish);
  }
  R.light = new THREE.PointLight(0xffd27a, 0, 26, 1.5); R.light.position.y = 7.6; R.g.add(R.light);
}
R.nodePos = V(0, 7.6, -10);

// ---------------------------------------------------------------- links: fibres (quantum) and public channel (classical)
const pylonMat = new THREE.MeshStandardMaterial({ color: 0x2a3142, metalness: 0.9, roughness: 0.4 });
function fibre(points, color, radius = 0.07) {
  const curve = new THREE.CatmullRomCurve3(points);
  const mat = glowMat(color, 0.6); mat.transparent = true;
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, radius, 8), mat); scene.add(mesh);
  return { curve, mesh, mat, base: new THREE.Color(color) };
}
function pylon(p) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, p.y, 6), pylonMat); m.position.set(p.x, p.y / 2, p.z); scene.add(m); return m; }
const P_AR = [A.nodePos.clone(), V(-20, 6.4, 2), V(-10, 6.8, -5), R.nodePos.clone().add(V(-1.2, 0, 0))];
const P_RB = P_AR.map(p => V(-p.x, p.y, p.z)).reverse();
const fAR = fibre(P_AR, 0x5ee6ff), fRB = fibre(P_RB, 0x5ee6ff);
const pylons = [P_AR[1], P_AR[2], P_RB[1], P_RB[2]].map(p => pylon(V(p.x, p.y - 0.1, p.z)));
const fDirect = fibre([A.nodePos.clone(), V(-14, 5, 22), V(0, 4.6, 26), V(14, 5, 22), B.nodePos.clone()], 0x5ee6ff, 0.06);
function dashed(points, color) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(200));
  const mat = new THREE.LineDashedMaterial({ color, dashSize: 0.6, gapSize: 0.4, transparent: true, opacity: 0, toneMapped: false });
  const line = new THREE.Line(geo, mat); line.computeLineDistances(); scene.add(line); return { curve, line, mat };
}
const cAR = dashed([A.nodePos.clone().add(V(0, 1.2, 0)), V(-17, 13, 0), R.nodePos.clone().add(V(-0.8, 1.2, 0))], 0xffc65a);
const cRB = dashed([R.nodePos.clone().add(V(0.8, 1.2, 0)), V(17, 13, 0), B.nodePos.clone().add(V(0, 1.2, 0))], 0xffc65a);

// ---------------------------------------------------------------- photons (instanced)
const MAXP = 500;
const photonMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), MAXP);
photonMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
photonMesh.setColorAt(0, new THREE.Color()); photonMesh.frustumCulled = false; scene.add(photonMesh);
const C_Z = new THREE.Color(2.4, 1.2, 0.4), C_X = new THREE.Color(0.5, 1.2, 2.6), C_EVE = new THREE.Color(2.8, 0.25, 0.35), C_ENT = new THREE.Color(1.6, 0.7, 2.6);
const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _c = new THREE.Color(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
const STREAMS = [
  // the direct long fibre: photons fade out before reaching Bob (loss)
  { curve: fDirect.curve, t0: 9.6, t1: 15.4, dt: 0.22, travel: 3.2, dies: i => 0.22 + 0.42 * hash(i), col: i => hash(i + 9) < 0.5 ? C_Z : C_X },
  // hop A–R, BB84
  { curve: fAR.curve, t0: 22.5, t1: 33.8, dt: 0.1, travel: 1.5, col: i => hash(i + 3) < 0.5 ? C_Z : C_X },
  // hop R–B, BB84 attempt with Eve tapping at u = 0.5
  { curve: fRB.curve, t0: 38.2, t1: 44.6, dt: 0.1, travel: 1.5, col: i => hash(i + 5) < 0.5 ? C_Z : C_X, eveAt: 0.5 },
  // hop R–B, E91: pair source at the middle sends one photon each way
  { curve: fRB.curve, t0: 48.8, t1: 56.6, dt: 0.14, travel: 0.9, col: () => C_ENT, pair: 0.5 },
];
function drawPhotons(t) {
  let n = 0;
  for (const S of STREAMS) {
    if (t < S.t0 || t > S.t1 + S.travel + 0.1) continue;
    const i0 = Math.max(0, Math.floor((t - S.t0 - S.travel) / S.dt)), i1 = Math.floor((Math.min(t, S.t1) - S.t0) / S.dt);
    for (let i = i0; i <= i1 && n < MAXP - 2; i++) {
      const e = S.t0 + i * S.dt, u = (t - e) / S.travel; if (u < 0 || u > 1) continue;
      let scale = 1; _c.copy(S.col(i));
      if (S.dies) { const d = S.dies(i); if (u > d + 0.08) continue; scale = 1 - smooth(d, d + 0.08, u); _c.multiplyScalar(0.4 + 0.6 * (1 - u / (d + 0.08))); }
      if (S.pair !== undefined) {
        for (const dir of [-1, 1]) {
          S.curve.getPointAt(clamp(S.pair + dir * u * 0.5, 0, 1), _p);
          _m.compose(_p, _q, _s.setScalar(0.85)); photonMesh.setMatrixAt(n, _m); photonMesh.setColorAt(n, _c); n++;
        }
        continue;
      }
      if (S.eveAt !== undefined && u > S.eveAt) { _c.lerp(C_EVE, 0.75); scale = 1.1; }
      S.curve.getPointAt(u, _p);
      _m.compose(_p, _q, _s.setScalar(scale)); photonMesh.setMatrixAt(n, _m); photonMesh.setColorAt(n, _c); n++;
    }
  }
  photonMesh.count = n; photonMesh.instanceMatrix.needsUpdate = true; if (photonMesh.instanceColor) photonMesh.instanceColor.needsUpdate = true;
}
// E91 pair source on hop R–B
const pairSrc = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), glowMat(0xc79bff, 2)); pairSrc.position.copy(fRB.curve.getPointAt(0.5)); scene.add(pairSrc);

// ---------------------------------------------------------------- Eve: a hovering tap drone
const EVE = { g: new THREE.Group() }; scene.add(EVE.g);
{
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.75, 32, 16), new THREE.MeshStandardMaterial({ color: 0x15161c, metalness: 0.95, roughness: 0.2 }));
  EVE.g.add(shell);
  const eye = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 8, 32), glowMat(0xff3048, 2.4)); eye.position.z = 0.62; EVE.g.add(eye);
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), glowMat(0xff3048, 3)); pupil.position.z = 0.7; EVE.g.add(pupil);
  EVE.rotors = [];
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + Math.PI / 4;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.07, 0.1), pylonMat); arm.position.set(Math.cos(a) * 0.9, 0.2, Math.sin(a) * 0.9); arm.rotation.y = -a; EVE.g.add(arm);
    const rot = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.03, 6, 24), glowMat(0xff3048, 1.2)); rot.rotation.x = Math.PI / 2; rot.position.set(Math.cos(a) * 1.55, 0.25, Math.sin(a) * 1.55); EVE.g.add(rot); EVE.rotors.push(rot);
  }
  EVE.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.22, 1, 12, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 0.2, 0.3), transparent: true, opacity: 0.6, toneMapped: false, side: THREE.DoubleSide }));
  scene.add(EVE.beam);
}
const EVE_TAP = fRB.curve.getPointAt(0.5);
const EVE_LURK = V(16, 5, 22), EVE_PUBLIC = cRB.curve.getPointAt(0.5).clone().add(V(1.5, -2.6, 2.5)), EVE_OFF = V(40, 18, 40);
function evePos(t) {
  const keys = [[0, EVE_OFF], [35.2, EVE_OFF], [37.4, EVE_TAP.clone().add(V(0, 2.2, 0.6))], [45.6, EVE_TAP.clone().add(V(0, 2.2, 0.6))], [47.6, EVE_LURK], [89, EVE_LURK], [91.5, EVE_PUBLIC], [116, EVE_PUBLIC], [119, EVE_OFF]];
  let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  return keys[i][1].clone().lerp(keys[i + 1][1], smooth(keys[i][0], keys[i + 1][0], t));
}

// ---------------------------------------------------------------- packets on the public channel
function packetMesh(color) {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), new THREE.MeshStandardMaterial({ color: 0x1a1406, metalness: 0.6, roughness: 0.3, emissive: color, emissiveIntensity: 1.6 }));
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: new THREE.Color(color).multiplyScalar(2), toneMapped: false }));
  g.add(box, edge); g.scale.setScalar(0.001); scene.add(g); return g;
}
const pk1 = packetMesh(0xffc65a), pk3 = packetMesh(0xffc65a), pkEve = packetMesh(0xff3048);
// the exam paper (AES-GCM sealed)
function paperTexture(locked) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 340; const g = c.getContext('2d');
  g.fillStyle = '#f4efe4'; g.fillRect(0, 0, 256, 340);
  g.fillStyle = '#1b1b1b'; g.font = 'bold 22px Inter, sans-serif'; g.fillText('ANSWER KEY', 30, 46);
  g.font = '14px Inter, sans-serif'; g.fillText('BIT Chennai · mock exam', 30, 70);
  g.fillStyle = '#9a9a9a'; for (let i = 0; i < 9; i++) g.fillRect(30, 100 + i * 22, 140 + (i * 37) % 60, 7);
  if (locked) {
    g.fillStyle = 'rgba(10,12,18,.86)'; g.fillRect(0, 0, 256, 340);
    g.strokeStyle = '#ffc65a'; g.lineWidth = 10; g.beginPath(); g.arc(128, 150, 34, Math.PI, 0); g.stroke();
    g.fillStyle = '#ffc65a'; g.fillRect(82, 150, 92, 72);
    g.fillStyle = '#ffc65a'; g.font = 'bold 20px monospace'; g.fillText('AES-GCM', 84, 262);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const paper = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.9), new THREE.MeshBasicMaterial({ map: paperTexture(false), side: THREE.DoubleSide, toneMapped: false }));
const TEX_OPEN = paper.material.map, TEX_LOCK = paperTexture(true);
scene.add(paper);

// ---------------------------------------------------------------- HTML labels pinned to 3D points
const labelsEl = $('labels');
function label(html, cls = '') { const d = document.createElement('div'); d.className = 'lbl ' + cls; d.innerHTML = html; labelsEl.appendChild(d); return d; }
const LBL = [
  { el: label('<b>ALICE</b> · EXAM CELL · BIT CHENNAI'), pos: () => A.nodePos.clone().add(V(0, 2.2, 0)), vis: t => win(t, 7.5, 104) },
  { el: label('<b>BOB</b> · EXAMINATION CENTRE'), pos: () => B.nodePos.clone().add(V(0, 2.2, 0)), vis: t => win(t, 7.5, 104) * (1 - win(t, 36.5, 47.5)) },
  { el: label('<b>RELAY R</b> · TRUSTED UNIVERSITY NODE'), pos: () => R.nodePos.clone().add(V(0, 3.2, 0)), vis: t => win(t, 19, 104) },
  { el: label('<b>EVE</b> · TAP ON THE FIBRE', 'eve'), pos: () => EVE.g.position.clone().add(V(0, 1.6, 0)), vis: t => win(t, 37.5, 46) },
  { el: label('<b>EVE</b> · COPYING THE PUBLIC LINE', 'eve'), pos: () => EVE.g.position.clone().add(V(0, 1.6, 0)), vis: t => win(t, 92, 98) },
  { el: label('<b>EVE</b> · FLIPS ONE CIPHERTEXT BIT', 'eve'), pos: () => EVE.g.position.clone().add(V(0, 1.6, 0)), vis: t => win(t, 112.5, 117) },
  { el: label('LONG FIBRE · ~100s of km'), pos: () => fDirect.curve.getPointAt(0.5).clone().add(V(0, 1.4, 0)), vis: t => win(t, 9, 17) },
  { el: label('HOP A–R · QUANTUM'), pos: () => fAR.curve.getPointAt(0.45).clone().add(V(0, 1.4, 0)), vis: t => win(t, 21, 35) },
  { el: label('HOP R–B · QUANTUM'), pos: () => fRB.curve.getPointAt(0.3).clone().add(V(0, 1.4, 0)), vis: t => win(t, 36.5, 57.5) },
  { el: label('E91 PAIR SOURCE'), pos: () => pairSrc.position.clone().add(V(0, 1.1, 0)), vis: t => win(t, 48, 57.5) },
  { el: label('1101', 'pkt'), pos: () => pk1.position.clone().add(V(0, 1.1, 0)), vis: t => win(t, 66.2, 71.2, 0.3) },
  { el: label('0111', 'pkt'), pos: () => pk3.position.clone().add(V(0, 1.1, 0)), vis: t => win(t, 92.2, 97.4, 0.3) },
  { el: label('0111 ?', 'pkt eve'), pos: () => pkEve.position.clone().add(V(0, -1.2, 0)), vis: t => win(t, 94.6, 98, 0.3) },
  { el: label('PUBLIC CHANNEL · AUTHENTICATED'), pos: () => cAR.curve.getPointAt(0.5).clone().add(V(0, 1.2, 0)), vis: t => win(t, 64.5, 69) },
];
const _v = new THREE.Vector3();
function placeLabels(t) {
  for (const L of LBL) {
    const o = L.vis(t) * (1 - win(t, 77.8, 90.3, 0.3)); if (o < 0.02) { L.el.style.opacity = 0; continue; }
    _v.copy(L.pos()).project(camera);
    if (_v.z > 1) { L.el.style.opacity = 0; continue; }
    const w = L.el.offsetWidth || 120; L.el.style.left = clamp((_v.x + 1) / 2 * VW, w / 2 + 10, VW - w / 2 - 10) + 'px'; L.el.style.top = clamp((1 - _v.y) / 2 * VH, 100, VH - 120) + 'px'; L.el.style.opacity = o;
  }
}

// ---------------------------------------------------------------- camera path
const CAM = [
  [0, V(0, 46, 78), V(0, 0, 0)],
  [6.5, V(0, 30, 62), V(0, 3, 2)],
  [9, V(0, 20, 56), V(0, 4, 10)],
  [16, V(0, 18, 52), V(0, 4, 6)],
  [21, V(0, 20, 44), V(0, 5, -4)],
  [23, V(-26, 13, 30), V(-14, 6, -1)],
  [34, V(-16, 12, 28), V(-10, 6, -3)],
  [37.5, V(20, 12, 30), V(12, 6, -1)],
  [46, V(16, 11, 28), V(10, 6, -2)],
  [50, V(8, 14, 32), V(10, 6, -2)],
  [57.5, V(-36, 12, 30), V(-28, 7, 6)],
  [63.5, V(-36, 12, 30), V(-28, 7, 6)],
  [66, V(-12, 18, 30), V(-12, 8, -2)],
  [72.5, V(6, 13, 12), V(0, 6.8, -10)],
  [78, V(4.5, 11.5, 8), V(0, 6.8, -10)],
  [90, V(5, 12, 9), V(0, 6.8, -10)],
  [92.5, V(14, 18, 30), V(12, 8, -2)],
  [98.5, V(36, 12, 30), V(28, 7, 6)],
  [103.5, V(36, 12, 30), V(28, 7, 6)],
  [107, V(0, 26, 52), V(0, 5, 2)],
  [119, V(0, 30, 58), V(0, 4, 0)],
  [DURATION, V(0, 40, 72), V(0, 2, 0)],
];
const _la = new THREE.Vector3();
function cameraAt(t) {
  let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const [t0, p0, l0] = CAM[i], [t1, p1, l1] = CAM[i + 1], u = smooth(t0, t1, t);
  camera.position.lerpVectors(p0, p1, u).add(_v.set(Math.sin(t * 0.21) * 0.6, Math.sin(t * 0.17) * 0.3, 0));
  _la.lerpVectors(l0, l1, u); camera.lookAt(_la);
}

// ---------------------------------------------------------------- captions (voiceover lines)
const CAPTIONS = [
  [6.8, 11, 'Alice runs the Exam Cell at BIT Chennai. Bob runs the Examination Centre. The answer key must reach him unread.'],
  [11, 15.6, 'One fibre all the way? Photons get absorbed along the glass. Past a few hundred kilometres almost none arrive.'],
  [15.6, 21.5, 'So the university adds a node in the middle: Relay R. Two short quantum links instead of one long one.'],
  [21.5, 27.5, 'Hop A–R runs BB84. Alice sends photons in random bases; Alice and the relay keep only the rounds where bases matched.'],
  [27.5, 34.8, 'They disclose a sample to check errors. QBER 0%, well under the 11% policy limit. Hop A–R passes: key K_AR.'],
  [34.8, 39.2, 'Hop R–B starts the same way. But Eve has clamped a tap onto the fibre.'],
  [39.2, 43.6, 'She measures each photon in a guessed basis and resends it. Every wrong guess scrambles the photon.'],
  [43.6, 47.6, `The sample QBER jumps to ${(SIM.rbEve.sampleQBER * 100).toFixed(1)}% (theory: 25%). Hop R–B is aborted and its key thrown away. Nothing is delivered on it.`],
  [47.6, 52.4, 'They re-run the hop from scratch, this time with E91. A source in the middle sends one entangled photon each way.'],
  [52.4, 57.6, `Bell test: S = ${SIM.rb.S.toFixed(2)} (ideal 2.83), above the classical limit 2. The entanglement is intact, so no strong eavesdropper. Hop R–B passes: key K_RB.`],
  [57.6, 63.6, 'Now Alice needs a session key nobody can predict. Her QRNG measures H|0⟩ four times: K_S = 1011.'],
  [63.6, 71.4, 'Step 1. Alice locks K_S with the hop key: 1011 ⊕ 0110 = 1101, and sends it on the public line. Alone, 1101 says nothing.'],
  [71.4, 78, 'Step 2. The relay unlocks it with the same hop key: 1101 ⊕ 0110 = 1011.'],
  [78, 86, 'Pause. Who can read the session key right now?'],
  [86, 90.4, 'The relay can. It holds K_S in the clear, so it must be a trusted, physically secured node.'],
  [90.4, 94, 'Step 3. The relay re-locks K_S for Bob: 1011 ⊕ 1100 = 0111.'],
  [94, 98.4, 'Eve copies 0111 off the public line. Without K_RB, all sixteen possible keys look equally likely. She learns nothing.'],
  [98.4, 103.6, 'Step 4. Bob unlocks: 0111 ⊕ 1100 = 1011. Same session key as Alice, though they never shared a link.'],
  [103.6, 108.4, 'In the real run K_S is 128 bits, with 128 fresh key bits used on each hop. Alice seals the answer key with AES-GCM.'],
  [108.4, 112.6, 'The sealed paper crosses the public network. Bob decrypts with K_S and reads the exact text.'],
  [112.6, 118.4, 'Eve flips a single bit of the ciphertext. AES-GCM\'s tag check fails and not one character is released.'],
  [118.4, 126, 'That is a trusted-node network: QRNG, QKD, QBER checks and AES working together. Quantum keys, one hop at a time.'],
];

// ---------------------------------------------------------------- HUD panels
const pct = x => (x * 100).toFixed(1) + '%';
const keyHTML = (s, n, cls = '') => s.split('').map((c, i) => i < n ? `<span class="${cls}">${c}</span>` : '<span class="dim">·</span>').join('');
function hopPanel(title, proto, p, rounds, sifted, qber, s, gate, key, keyN, note) {
  return `<div class="ph mono">${title} · <span class="accent">${proto}</span></div>
  <div class="row"><span>rounds sent</span><b>${rounds}</b></div>
  <div class="row"><span>${s ? 'key rounds (0°/0°)' : 'sifted (bases matched)'}</span><b>${sifted}</b></div>
  ${s !== null && s !== undefined ? `<div class="row"><span>CHSH S (limit 2)</span><b class="${s > 2 ? 'green' : ''}">${s > 0 ? s.toFixed(2) : 'estimating…'}</b></div>` : ''}
  <div class="row"><span>${s !== null && s !== undefined ? 'key-round QBER (sim)' : 'sample QBER'}</span><b class="${qber === null ? '' : qber > POLICY.maxQBER ? 'red' : 'green'}">${qber === null ? 'Insufficient sample' : pct(qber)}</b></div>
  <div class="meter"><div style="width:${clamp((qber || 0) / 0.3) * 100}%;background:${(qber || 0) > POLICY.maxQBER ? 'var(--red)' : 'var(--green)'}"></div><i style="left:${POLICY.maxQBER / 0.3 * 100}%"></i></div>
  <div class="gate ${gate[0]}">${gate[1]}</div>
  <div class="key ${gate[0] === 'fail' ? 'red' : 'cyan'}">${gate[0] === 'fail' ? '<s>× × × ×</s>' : keyHTML(key, keyN)}</div>
  <div class="small dim mono" style="font-size:10.5px;margin-top:4px">${note}</div>`;
}
let cache = {};
const setHTML = (id, html) => { if (cache[id] !== html) { $(id).innerHTML = html; cache[id] = html; } };
const show = (id, on) => $(id).classList.toggle('hidden', !on);

function updateHUD(t) {
  show('title', t < 6.4 || !started);
  const q = t > 77.8 && t < 90.3;
  show('hopAR', t > 22 && t < 104.5 && !q);
  show('hopRB', t > 36.5 && t < 104.5 && !q);
  show('ksPanel', t > 58.4 && t < 104.5 && !q);
  // hop A–R
  if (t > 22) {
    const S = SIM.ar, p = clamp((t - 22.5) / 11.5);
    const done = t > 34.2;
    setHTML('hopAR', hopPanel('HOP A–R', 'BB84', p, Math.round(S.n * p), Math.round(S.sifted * p), done ? S.sampleQBER : null, null,
      done ? ['pass', `PASS · QBER ≤ ${pct(POLICY.maxQBER)}`] : ['run', 'RUNNING…'], K.ar, done ? 4 : 0,
      `K<sub>AR</sub> · ${S.keyBits} undisclosed bits kept · 4-bit teaching view`));
  }
  // hop R–B
  if (t > 36.5) {
    if (t < 47.6) {
      const S = SIM.rbEve, p = clamp((t - 38.2) / 6.6), done = t > 45;
      setHTML('hopRB', hopPanel('HOP R–B · TRY 1', 'BB84', p, Math.round(S.n * p), Math.round(S.sifted * p), done ? S.sampleQBER : null, null,
        done ? ['fail', 'ABORT · QBER ABOVE 11%'] : ['run', 'RUNNING…'], K.rb, 0, done ? 'key discarded · no fallback key generated' : 'Eve intercepts 100% of photons'));
    } else {
      const S = SIM.rb, p = clamp((t - 48.8) / 8.2), done = t > 57.2;
      setHTML('hopRB', hopPanel('HOP R–B · TRY 2', 'E91', p, Math.round(S.n * p), Math.round(S.keyRounds * p), done ? S.keyQBER : null, p > 0.6 ? S.S : 0,
        done ? ['pass', 'PASS · S > 2 · QBER ≤ 11%'] : ['run', 'RUNNING…'], K.rb, done ? 4 : 0, `K<sub>RB</sub> · ${S.keyRounds} key rounds · 4-bit teaching view`));
    }
  }
  // session key from QRNG
  if (t > 58.4) {
    const n = clamp(Math.floor((t - 59.2) / 0.9) + 1, 0, 4);
    setHTML('ksPanel', `<div class="ph mono">SESSION KEY K<sub>S</sub> · FROM ALICE'S QRNG</div><div class="key">${keyHTML(K.s, n, 'accent')}</div>
      <div class="small dim mono" style="font-size:10.5px">H|0⟩ → measure → one random bit · ×4 (×128 in the real run)</div>`);
  }
  // XOR steps
  const steps = [
    [64.2, 71.4, 'STEP 1 · ALICE ENCRYPTS FOR THE RELAY', [K.s, 'ks'], [K.ar, 'k1'], K.c1, 'K_S ⊕ K_AR · sent on the public channel'],
    [71.4, 78, 'STEP 2 · RELAY DECRYPTS', [K.c1, 'ct'], [K.ar, 'k1'], K.r, 'the relay now holds K_S in the clear'],
    [90.4, 96.6, 'STEP 3 · RELAY RE-ENCRYPTS FOR BOB', [K.r, 'ks'], [K.rb, 'k2'], K.c2, 'K_S ⊕ K_RB · fresh hop key, never reused'],
    [96.6, 103.6, 'STEP 4 · BOB DECRYPTS', [K.c2, 'ct'], [K.rb, 'k2'], K.b, `matches Alice's K_S = ${K.s}  ✓`],
  ];
  const st = steps.find(s => t > s[0] && t < s[1]);
  show('xor', !!st);
  if (st) {
    const reveal = t > st[0] + 1.8;
    const resCls = st[2].startsWith('STEP 2') || st[2].startsWith('STEP 4') ? 'ks' : 'ct';
    setHTML('xorStep', st[2]);
    setHTML('xorEq', `<span class="${st[3][1]}">${st[3][0]}</span><span class="op">⊕</span><span class="${st[4][1]}">${st[4][0]}</span><span class="op">=</span><span class="${resCls}">${reveal ? st[5] : '????'}</span>`);
    setHTML('xorNote', reveal ? st[6].replace(/K_(S|AR|RB)/g, 'K<sub>$1</sub>') : 'bit by bit: same → 0, different → 1');
  }
  // question
  show('question', t > 78 && t < 90.2);
  show('qAnswer', t > 86);
  document.querySelectorAll('.choice').forEach(c => { c.classList.toggle('right', t > 86 && c.dataset.c === 'relay'); c.classList.toggle('wrong', t > 86 && c.dataset.c !== 'relay'); });
  setHTML('qTimer', t < 86 ? `click an answer · reveal in ${Math.ceil(86 - t)} s` : '');
  // AES and outcomes
  show('aes', t > 104.5 && t < 119);
  if (t > 104.5) {
    const a = AES;
    const dec = t > 111.5, tam = t > 114.5;
    setHTML('aes', `<div class="ph mono">AES-GCM · 128-BIT K<sub>S</sub> · 96-BIT NONCE</div>
      ${a.ready ? `<div class="small dim mono" style="font-size:10.5px">nonce ${a.iv}</div><div class="small dim mono" style="font-size:10.5px;margin-top:6px">ciphertext + tag on the wire</div><div class="hex">${a.ct}</div>
      ${dec ? `<div class="small mono green" style="font-size:10.5px;margin-top:8px">BOB DECRYPTS · TAG OK</div><div class="plain">${a.pt}</div>` : ''}
      ${tam ? `<div class="small mono red" style="font-size:10.5px;margin-top:8px">TAMPERED COPY · ${a.tamper.toUpperCase()}</div>` : ''}`
      : `<div class="small red">WebCrypto unavailable here (${a.err || 'loading'}). Serve over http://localhost.</div>`}
      <div class="small dim mono" style="font-size:9.5px;margin-top:8px">replayable teaching key · mock paper only</div>`);
  }
  show('outcomes', t > 108 && t < 119);
  setHTML('outcomes', `<div class="ph mono">THREE DELIVERY OUTCOMES</div>
    <div class="oc" style="opacity:${t > 111.5 ? 1 : .25}"><b class="green">PASS</b><span>Both hops pass → Bob decrypts the exact paper.</span></div>
    <div class="oc" style="opacity:${t > 113 ? 1 : .25}"><b class="red">HALT</b><span>A hop fails its QBER check (Eve, try 1) → delivery waits at that hop; its key is never used. The hop is re-run from scratch.</span></div>
    <div class="oc" style="opacity:${t > 114.5 ? 1 : .25}"><b class="red">BLOCKED</b><span>Ciphertext tampered → GCM tag fails → no plaintext at all.</span></div>`);
  show('recap', t > 119.2);
  // caption
  const c = CAPTIONS.find(c => t >= c[0] && t < c[1]);
  setHTML('caption', c ? c[2].replace(/K_(S|AR|RB)/g, 'K<sub>$1</sub>') : '');
}

// ---------------------------------------------------------------- world update
function placePacket(g, curve, t0, t1, t) {
  const on = t > t0 - 0.3 && t < t1 + 0.3;
  g.scale.setScalar(on ? Math.max(0.001, win(t, t0 - 0.3, t1 + 0.3, 0.3)) : 0.001);
  if (on) { g.position.copy(curve.getPointAt(smooth(t0, t1, t))); g.rotation.set(t * 1.3, t * 0.9, 0); }
}
function update(t) {
  cameraAt(t);
  driftShards(t);
  // relay rises
  const rise = smooth(16.5, 20.5, t);
  R.g.scale.set(1, Math.max(0.001, rise), 1); R.g.visible = rise > 0.002;
  const linkOn = smooth(19.5, 21.5, t);
  for (const f of [fAR, fRB]) { f.mesh.visible = linkOn > 0.01; f.mat.opacity = linkOn; }
  pylons.forEach(p => { p.visible = linkOn > 0.01; p.scale.y = Math.max(0.001, linkOn); });
  fDirect.mesh.visible = t < 21; fDirect.mat.opacity = win(t, 8.5, 20, 1.2) * 0.9;
  // active link glow
  const actAR = win(t, 22.3, 34.5), actRB = win(t, 38, 45.2) + win(t, 48.5, 57.2);
  fAR.mat.color.copy(fAR.base).multiplyScalar(0.35 + 1.1 * actAR);
  fRB.mat.color.copy(t > 44.6 && t < 47.8 ? new THREE.Color(0xff3048) : fRB.base).multiplyScalar(0.35 + 1.1 * Math.max(actRB, win(t, 44.6, 47.8)));
  // classical channel visibility
  cAR.mat.opacity = Math.max(win(t, 64.2, 72, 0.6), win(t, 106.5, 110.8, 0.6)) * 0.95;
  cRB.mat.opacity = Math.max(win(t, 90.4, 99, 0.6), win(t, 109.5, 119, 0.6)) * 0.95;
  cAR.line.material.dashOffset = cRB.line.material.dashOffset = -t * 2;
  pairSrc.visible = t > 47.8 && t < 58.5; pairSrc.rotation.set(t, t * 1.4, 0); pairSrc.scale.setScalar(win(t, 47.8, 58.5) * (1 + 0.15 * Math.sin(t * 9)));
  drawPhotons(t);
  // node cores spin and pulse when receiving
  for (const [N, pulse] of [[A, win(t, 58.6, 63.6) + win(t, 22, 34)], [B, win(t, 98.4, 103.6) + win(t, 48.5, 57)]]) {
    N.core.rotation.set(t * 0.5, t * 0.8, 0); N.halo.rotation.set(Math.PI / 2 + Math.sin(t) * 0.3, t * 0.6, 0); N.halo2.rotation.set(t * 0.4, Math.PI / 2, t * 0.3);
    N.core.scale.setScalar(1 + 0.15 * pulse * (0.5 + 0.5 * Math.sin(t * 10)));
  }
  // relay: key in the clear between step 2 and step 3, then sealed
  const clear = win(t, 72.5, 92, 0.6), sealed = smooth(86, 88.2, t) * (1 - smooth(100, 103, t));
  R.crystal.material.color.setRGB(1.0 + 0.9 * clear, 0.8 + 0.6 * clear, 0.4 + 0.2 * clear);
  R.crystal.rotation.set(t * 0.7, t * 1.1, 0); R.crystal.scale.setScalar(1 + 0.35 * clear);
  R.light.intensity = 10 * clear;
  R.rings.forEach((r, i) => { r.rotation.set(Math.PI / 2 + Math.sin(t * 0.6 + i) * 0.6, t * (0.5 + i * 0.3) * (i % 2 ? -1 : 1), 0); });
  R.shutters.forEach((s, i) => {
    const d = lerp(4.8, 2.55, sealed);
    s.position.set(Math.cos(s.userData.a) * d, lerp(4.0, 7.6, sealed), Math.sin(s.userData.a) * d);
    s.material.emissiveIntensity = 0.35 * sealed * (0.6 + 0.4 * Math.sin(t * 4 + i));
  });
  R.lamps.forEach((l, i) => l.material.color.setRGB(0.25 + 2.6 * sealed * (Math.sin(t * 6 + i * 0.8) > 0 ? 1 : 0.2), 0.05, 0.08));
  // Eve
  EVE.g.position.copy(evePos(t)).add(_v.set(0, Math.sin(t * 2.2) * 0.15, 0));
  EVE.g.lookAt(camera.position.x, EVE.g.position.y, camera.position.z);
  EVE.rotors.forEach((r, i) => r.rotation.z = t * 20 + i);
  EVE.g.visible = t > 34 && t < 120;
  const beamOn = win(t, 37.6, 45.6, 0.4);
  EVE.beam.visible = beamOn > 0.01;
  if (EVE.beam.visible) {
    const top = EVE.g.position, bot = EVE_TAP, len = top.distanceTo(bot);
    EVE.beam.position.lerpVectors(top, bot, 0.5); EVE.beam.scale.set(1, len, 1); EVE.beam.lookAt(bot); EVE.beam.rotateX(Math.PI / 2);
    EVE.beam.material.opacity = 0.55 * beamOn * (0.7 + 0.3 * Math.sin(t * 25));
  }
  // packets
  placePacket(pk1, cAR.curve, 66.4, 70.8, t);
  placePacket(pk3, cRB.curve, 92.4, 96.8, t);
  const eveCopy = t > 94.2 && t < 98.2;
  pkEve.scale.setScalar(eveCopy ? win(t, 94.2, 98.2, 0.3) * 0.8 : 0.001);
  if (eveCopy) { pkEve.position.copy(cRB.curve.getPointAt(smooth(92.4, 96.8, 94.2))).lerp(EVE.g.position, smooth(94.2, 95.6, t)); pkEve.rotation.set(t * 2, t, 0); }
  // the exam paper: at Alice, locked, flies A → R → B over the public channel, unlocked at Bob
  const pOn = win(t, 104.4, 119, 0.5);
  paper.visible = pOn > 0.01;
  if (paper.visible) {
    paper.scale.setScalar(pOn);
    paper.material.map = (t > 106 && t < 111.8) ? TEX_LOCK : TEX_OPEN;
    if (t < 106.6) paper.position.copy(A.nodePos).add(V(4, 2.4, 2));
    else if (t < 109.4) paper.position.copy(cAR.curve.getPointAt(smooth(106.6, 109.4, t)));
    else paper.position.copy(cRB.curve.getPointAt(smooth(109.4, 111.6, t)));
    if (t > 111.6) paper.position.copy(B.nodePos).add(V(0, 2.4 + 0.2 * Math.sin(t * 2), 0));
    paper.lookAt(camera.position);
  }
  // people bob slightly
  alice.position.y = 0.5 + Math.abs(Math.sin(t * 1.3)) * 0.04; bob.position.y = 0.5 + Math.abs(Math.sin(t * 1.2 + 1)) * 0.04;
  bloom.strength = 0.9 - 0.25 * clear;
  updateHUD(t);
  placeLabels(t);
  $('scrubFill').style.width = (t / DURATION * 100) + '%';
}

// ---------------------------------------------------------------- post-processing & sizing
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.9, 0.55, 0.78);
composer.addPass(bloom);
composer.addPass(new OutputPass());
let VW = 1, VH = 1;
function resize() { VW = innerWidth; VH = innerHeight; renderer.setSize(VW, VH, false); composer.setSize(VW, VH); camera.aspect = VW / VH; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

// ---------------------------------------------------------------- playback, controls, contract
let T = 0, playing = false, started = false, completed = false, last = performance.now();
function start() { started = true; playing = true; last = performance.now(); $('bPause').textContent = '❚❚'; }
function replay() { T = 0; completed = false; $('nextBtn').classList.add('hidden'); start(); }
function seek(t) { T = clamp(t, 0, DURATION); if (T < DURATION) completed = false; }
function togglePause() { if (!started) return start(); playing = !playing; last = performance.now(); $('bPause').textContent = playing ? '❚❚' : '▶'; }
$('playBtn').onclick = start;
$('bPause').onclick = togglePause;
$('bReplay').onclick = replay;
$('bBack').onclick = () => { started = true; seek(T - 10); };
$('bFwd').onclick = () => { started = true; seek(T + 10); };
$('scrub').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); started = true; seek((e.clientX - r.left) / r.width * DURATION); };
document.querySelectorAll('.choice').forEach(c => c.onclick = () => { if (T > 78 && T < 86) T = 86; });
addEventListener('keydown', e => {
  if (e.code === 'Space') { e.preventDefault(); togglePause(); }
  else if (e.code === 'ArrowLeft') seek(T - 10);
  else if (e.code === 'ArrowRight') seek(T + 10);
  else if (e.key === 'r' || e.key === 'R') replay();
});
addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'qkd-replay') replay();
  else if (d.type === 'qkd-scene-play') start();
  else if (d.type === 'qkd-pause') { playing = false; }
  else if (d.type === 'qkd-play') { playing = true; }
});
if (NEXT) $('nextBtn').href = NEXT;
function complete() {
  if (completed) return; completed = true;
  try { window.parent.postMessage({ type: 'qkd-scene-complete', scene: '06' }, '*'); } catch (e) {}
  if (NEXT) $('nextBtn').classList.remove('hidden');
}
window.__scene = { get t() { return T; }, seek, replay, DURATION };

if (RECORD) {
  started = true;
  window.__renderAt = t => { update(t); composer.render(); return true; };
  update(0); composer.render();
} else {
  if (AUTOPLAY) start();
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (playing) { T += dt; if (T >= DURATION) { T = DURATION; playing = false; complete(); } }
    update(T); composer.render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
