// engine.js — tiny timeline engine shared by checkpoints 00 and 01.
// The scene is a pure function of time t. Contract with the player:
//   ?autoplay=1 (always auto-starts here) · {type:'qkd-replay'} restarts · posts {type:'qkd-scene-complete', scene}.
import * as THREE from 'three';
import './userview.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
export { THREE };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const win = (t, a, b, f = 0.4) => smooth(a, a + f, t) * (1 - smooth(b - f, b, t));
export function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const $ = id => document.getElementById(id);

export function glowTex(color = '#fff') {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, color); gr.addColorStop(0.25, color); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
export function textTex(lines, { w = 512, h = 256, bg = 'rgba(10,14,22,.9)', fg = '#dfe8f5', size = 26, border = '#6fa8ff' } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4);
  g.fillStyle = fg; g.font = `600 ${size}px Rajdhani, Arial, sans-serif`; g.textBaseline = 'top';
  lines.forEach((l, i) => g.fillText(l, 20, 16 + i * (size + 8)));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// A photon: glowing sphere + a bar showing its polarisation angle (degrees, 0 = vertical bar, seen along x).
export function makePhoton(color, angleDeg) {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshBasicMaterial({ color }));
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('#fff'), color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); spr.scale.set(1.4, 1.4, 1);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.9, 0.04), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  bar.rotation.x = -angleDeg * Math.PI / 180; // rotate in the y-z plane (travel along x)
  g.add(core, spr, bar); g.userData = { core, spr, bar }; return g;
}
export function setPhoton(g, color, angleDeg) { g.userData.core.material.color.set(color); g.userData.spr.material.color.set(color); g.userData.bar.rotation.x = -angleDeg * Math.PI / 180; }

export function makeHuman(color, { hood = false, scale = 1 } = {}) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.1, emissive: color, emissiveIntensity: 0.12 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.9, 6, 14), mat); body.position.y = 1.1;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16), new THREE.MeshStandardMaterial({ color: hood ? 0x15171d : 0xe3b99a, roughness: 0.7 })); head.position.y = 2.15;
  g.add(body, head);
  const armGeo = new THREE.CapsuleGeometry(0.11, 0.7, 4, 8);
  const aL = new THREE.Mesh(armGeo, mat), aR = new THREE.Mesh(armGeo, mat); aL.position.set(-0.55, 1.2, 0); aR.position.set(0.55, 1.2, 0); aL.rotation.z = 0.25; aR.rotation.z = -0.25; g.add(aL, aR);
  const legGeo = new THREE.CapsuleGeometry(0.14, 0.6, 4, 8), legMat = new THREE.MeshStandardMaterial({ color: 0x20242e });
  const lL = new THREE.Mesh(legGeo, legMat), lR = new THREE.Mesh(legGeo, legMat); lL.position.set(-0.2, 0.4, 0); lR.position.set(0.2, 0.4, 0); g.add(lL, lR);
  g.userData = { body, head, aL, aR, eyes: [] };
  if (hood) {
    const h = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.95, 18), new THREE.MeshStandardMaterial({ color: 0x0d0f14, roughness: 0.9 })); h.position.y = 2.45; g.add(h);
    for (const sx of [-0.12, 0.12]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff3030 })); e.position.set(sx, 2.2, 0.31); g.add(e); g.userData.eyes.push(e); }
  } else {
    for (const sx of [-0.11, 0.11]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), new THREE.MeshBasicMaterial({ color: 0x10141c })); e.position.set(sx, 2.2, 0.31); g.add(e); }
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0x2a2018 })); hair.position.y = 2.2; g.add(hair);
  }
  g.scale.setScalar(scale); return g;
}

export function addWorld(scene) {
  scene.background = new THREE.Color(0x0b0d12); scene.fog = new THREE.Fog(0x0b0d12, 40, 120);
  scene.add(new THREE.HemisphereLight(0x8fb4ff, 0x1a1420, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(8, 18, 14); scene.add(key);
  const rim = new THREE.DirectionalLight(0x6fa8ff, 1.4); rim.position.set(-10, 8, -14); scene.add(rim);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(70, 64), new THREE.MeshStandardMaterial({ color: 0x0e121a, roughness: 0.85, metalness: 0.05 })); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const grid = new THREE.GridHelper(140, 70, 0x2a3a55, 0x161d2b); grid.position.y = 0.01; scene.add(grid);
  const n = 700, pos = new Float32Array(n * 3), r = mulberry32(5);
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, e = r() * 1.2 + 0.05, d = 90; pos[3 * i] = Math.cos(a) * d * Math.cos(e); pos[3 * i + 1] = Math.sin(e) * d * 0.9 + 6; pos[3 * i + 2] = Math.sin(a) * d * Math.cos(e) - 10; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xbcd0ff, size: 0.45, sizeAttenuation: true, fog: false })));
}
// Floating translucent crystals/rings drifting in the background (the 'floating transparent things').
export function addFloaters(scene, n = 26, seed = 11) {
  const r = mulberry32(seed), g = new THREE.Group(), geos = [new THREE.IcosahedronGeometry(1, 0), new THREE.OctahedronGeometry(1, 0), new THREE.TorusGeometry(1, 0.12, 8, 36), new THREE.TetrahedronGeometry(1, 0), new THREE.BoxGeometry(1.4, 1.4, 1.4)];
  const cols = [0x4cc3ff, 0xb56bff, 0x7cf0c8, 0xff8bd0, 0xffb84c];
  for (let i = 0; i < n; i++) {
    const col = cols[i % cols.length], geo = geos[Math.floor(r() * geos.length)];
    const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: col, transparent: true, opacity: 0.16 + r() * 0.14, roughness: 0.08, metalness: 0.1, clearcoat: 1, emissive: col, emissiveIntensity: 0.25, side: THREE.DoubleSide, depthWrite: false }));
    const w = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.55 })); m.add(w);
    const a = r() * Math.PI * 2, d = 18 + r() * 40; m.position.set(Math.cos(a) * d, 3 + r() * 22, -6 - Math.abs(Math.sin(a)) * d * 0.9);
    const sc = 0.8 + r() * 2.6; m.scale.setScalar(sc); m.userData = { base: m.position.clone(), sp: 0.15 + r() * 0.4, ph: r() * 6.28, rot: new THREE.Vector3(r() - .5, r() - .5, r() - .5) };
    g.add(m);
  }
  scene.add(g);
  return t => g.children.forEach(m => { const u = m.userData; m.position.y = u.base.y + Math.sin(t * u.sp + u.ph) * 1.2; m.position.x = u.base.x + Math.cos(t * u.sp * .7 + u.ph) * 0.8; m.rotation.x = t * u.rot.x * .4; m.rotation.y = t * u.rot.y * .4; m.rotation.z = t * u.rot.z * .3; });
}
// Load a character model if the file exists (assets/alice.glb etc.); otherwise keep the built-in figure.
// The model is scaled to `height` and stood on y = 0, facing +z.
export function tryLoadModel(url, parent, height = 2.9, onDone) {
  fetch('../assets/models.json').then(r => r.json()).then(j => { const f = j[url.split('/').pop().replace('.glb', '')]; if (!f) throw 0; return new GLTFLoader().loadAsync('../assets/' + f); }).then(gl => {
    const m = gl.scene, box = new THREE.Box3().setFromObject(m), sz = box.getSize(new THREE.Vector3());
    m.scale.setScalar(height / Math.max(sz.y, 1e-3)); box.setFromObject(m); m.position.y -= box.min.y; const c = box.getCenter(new THREE.Vector3()); m.position.x -= c.x; m.position.z -= c.z;
    const holder = new THREE.Group(); holder.add(m); onDone && onDone(holder, gl);
  }).catch(() => {});
}
// Swap a built-in figure for an uploaded model (scenes/assets/<name>.glb) when it exists.
export function swapModel(name, human, height = 2.9) {
  tryLoadModel(`../assets/${name}.glb`, human.parent, height, holder => {
    holder.position.copy(human.position); holder.rotation.copy(human.rotation); holder.scale.copy(human.scale).multiplyScalar(1);
    human.parent.add(holder); human.visible = false; human.userData.swapped = holder;
    const upd = () => { holder.position.copy(human.position); holder.rotation.copy(human.rotation); requestAnimationFrame(upd); }; upd();
  });
}
export function monolith(color, w = 3, h = 7, d = 1.6) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshPhysicalMaterial({ color: 0x1c2640, roughness: 0.22, metalness: 0.35, clearcoat: 1, emissive: color, emissiveIntensity: 0.14, transparent: true, opacity: 0.88 })); m.position.y = h / 2; g.add(m);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.12, d + 0.04), new THREE.MeshBasicMaterial({ color })); strip.position.y = h * 0.9; g.add(strip);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.9, w, 0.35, 28), new THREE.MeshStandardMaterial({ color: 0x1a2030, metalness: 0.5, roughness: 0.4 })); base.position.y = 0.17; g.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(w * 0.95, 0.04, 8, 48), new THREE.MeshBasicMaterial({ color })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.38; g.add(ring);
  g.userData.ring = ring; return g;
}

// cfg: {id, duration, keys:[[t,[px,py,pz],[lx,ly,lz]]...], captions:[[a,b,text]], labels:[{a,b,html,cls,pos}],
//       build(scene)->{update(t,camera)}, hud(t)}
export function run(cfg) {
  const canvas = $('c');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  const scene = new THREE.Scene(); addWorld(scene);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 400);
  const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.55, 0.6, 0.85); composer.addPass(bloom); composer.addPass(new OutputPass());
  const floaters = addFloaters(scene, 18);
  const built = cfg.build(scene);
  let VW = 1, VH = 1;
  function resize() { VW = innerWidth; VH = innerHeight; renderer.setSize(VW, VH, false); composer.setSize(VW, VH); camera.aspect = VW / VH; camera.fov = VW / VH < 0.9 ? 70 : 48; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();
  const labelsEl = $('labels'); cfg.labels.forEach(L => { const d = document.createElement('div'); d.className = 'lbl ' + (L.cls || ''); d.innerHTML = L.html; d.style.opacity = 0; labelsEl.appendChild(d); L.el = d; });
  const capEl = $('caption').firstElementChild; let lastCap = null;
  const P = new THREE.Vector3(), L = new THREE.Vector3(), tmp = new THREE.Vector3(); const keys = cfg.keys;
  function camAt(t) {
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const a = keys[i], b = keys[i + 1], u = smooth(a[0], b[0], t);
    P.set(...a[1]).lerp(tmp.set(...b[1]), u); L.set(...a[2]).lerp(tmp.set(...b[2]), u);
    camera.position.copy(P); camera.lookAt(L); window.__qkdPivot = L;
  }
  const show = (id, o) => { const e = $(id); if (e) { e.style.opacity = o; e.style.visibility = o > 0.01 ? 'visible' : 'hidden'; } };
  window.__afterRender = cam => { // project labels with the (possibly user-rotated) camera
    for (const Lb of cfg.labels) {
      if (Lb.vis < 0.01) { Lb.el.style.opacity = 0; continue; }
      tmp.copy(typeof Lb.pos === 'function' ? Lb.pos() : Lb.pos).project(cam);
      if (tmp.z > 1 || Math.abs(tmp.x) > 1.1 || Math.abs(tmp.y) > 1.1) { Lb.el.style.opacity = 0; continue; }
      Lb.el.style.opacity = Lb.vis; Lb.el.style.left = ((tmp.x * 0.5 + 0.5) * VW) + 'px'; Lb.el.style.top = ((1 - (tmp.y * 0.5 + 0.5)) * VH) + 'px';
    }
  };
  function update(t) {
    camAt(t); floaters(t); built.update(t, camera);
    for (const Lb of cfg.labels) Lb.vis = win(t, Lb.a, Lb.b, 0.5);
    let cap = ''; for (const [a, b, s] of cfg.captions) if (t >= a && t < b) { cap = s; break; }
    if (cap !== lastCap) { capEl.textContent = cap; lastCap = cap; }
    const D = cfg.duration;
    show('title', win(t, 0, 5.2, 0.7)); show('outro', smooth(D - 4.2, D - 3.2, t));
    show('chapter', win(t, 4.6, D - 3.6, 0.6));
    if (cfg.hud) cfg.hud(t, show);
    $('fade').style.opacity = Math.max(1 - smooth(0, 0.6, t), smooth(D - 1.2, D, t));
    $('barFill').style.width = (100 * t / D) + '%';
  }
  let T = parseFloat(new URLSearchParams(location.search).get('t') || '0'), playing = true, last = performance.now(), ended = false;
  function onEnd() { if (ended) return; ended = true; try { window.parent.postMessage({ type: 'qkd-scene-complete', scene: cfg.id }, '*'); } catch (e) {} }
  const replay = () => { T = 0; ended = false; playing = true; };
  addEventListener('message', ev => { const d = ev.data; if (!d) return; if (d.type === 'qkd-replay') replay(); if (d.type === 'qkd-pause') playing = false; if (d.type === 'qkd-play') playing = true; });
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (playing) T = Math.min(cfg.duration, T + dt);
    update(T); composer.render();
    if (T >= cfg.duration) onEnd();
    requestAnimationFrame(frame);
  }
  addEventListener('keydown', e => {
    if (e.code === 'Space') { playing = !playing; e.preventDefault(); }
    if (e.code === 'ArrowRight') T = Math.min(cfg.duration, T + 5);
    if (e.code === 'ArrowLeft') { T = Math.max(0, T - 5); ended = false; }
    if (e.code === 'KeyR') replay();
  });
  $('controls').style.pointerEvents = 'auto';
  $('bar').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(); T = cfg.duration * (e.clientX - r.left) / r.width; ended = false; });
  window.__scene = { get t() { return T; }, set t(v) { T = v; ended = false; }, duration: cfg.duration, get playing() { return playing; } };
  document.fonts.ready.then(() => requestAnimationFrame(frame));
}
