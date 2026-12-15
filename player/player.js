// player.js — linear story player with a 3D door/portal transition between checkpoints.
// Viewers get Forward, Back and Replay only; checkpoints cannot be picked out of order.
//
// Scene contract (every scene under scenes/<nn>-<name>/index.html):
//   * ?autoplay=1 starts it;  * listens for postMessage {type:'qkd-replay'} (optional, the player also reloads);
//   * posts {type:'qkd-scene-complete', scene:'<nn>'} to window.parent when done;
//   * may post {type:'qkd-caption', text:'...'} to drive captions itself.
import * as THREE from './vendor/three.module.min.js';
import { STORY } from './story.js';

const Q = new URLSearchParams(location.search);
const FAST = Q.has('fast');
const SPEED = FAST ? 0.3 : 1;
const $ = id => document.getElementById(id);

// ------------------------------------------------------------------ sources
let MANIFEST = { scenes: {}, scripts: {} };
try {
  const r = await fetch('manifest.json', { cache: 'no-store' });
  if (r.ok) MANIFEST = await r.json();
} catch (e) { /* no manifest: fallbacks/placeholders only */ }

function sceneUrl(i) {
  const s = STORY[i];
  let url = MANIFEST.scenes?.[s.id] || s.fallback[0];
  let kind = MANIFEST.scenes?.[s.id] ? 'scene' : (url ? 'fallback' : 'placeholder');
  if (!url) url = `placeholder.html?scene=${s.id}&title=${encodeURIComponent(s.title)}${FAST ? '&dur=2' : ''}`;
  return { url: url + (url.includes('?') ? '&' : '?') + 'autoplay=1', kind };
}

const captionCache = {};
async function captionsFor(i) {
  const s = STORY[i];
  if (captionCache[s.id]) return captionCache[s.id];
  let lines = null;
  for (const f of MANIFEST.scripts?.[s.id] || []) {
    try {
      const r = await fetch(f, { cache: 'no-store' });
      if (!r.ok) continue;
      lines = parseScript(f, await r.text());
      if (lines && lines.length) break;
    } catch (e) { /* try next */ }
  }
  if (!lines || !lines.length) lines = timeLines(s.narration);
  return (captionCache[s.id] = lines);
}
function timeLines(texts) {
  let t = 1.2; const out = [];
  for (const text of texts) {
    const d = Math.max(2.6, text.split(/\s+/).length / 2.5);
    out.push({ t, d, text }); t += d + 0.5;
  }
  return out;
}
function parseScript(name, txt) {
  if (/\.json$/i.test(name)) {
    const j = JSON.parse(txt);
    const arr = Array.isArray(j) ? j : (j.lines || j.narration || j.captions || []);
    if (arr.length && typeof arr[0] === 'object' && 't' in arr[0])
      return arr.map((c, k) => ({ t: +c.t, d: +(c.d || ((arr[k + 1]?.t ?? c.t + 4) - c.t)), text: c.text }));
    return timeLines(arr.map(x => typeof x === 'string' ? x : x.text).filter(Boolean));
  }
  if (/\.vtt$/i.test(name)) {
    const out = []; const ts = s => s.split(':').reduce((a, b) => a * 60 + parseFloat(b), 0);
    for (const block of txt.split(/\r?\n\r?\n/)) {
      const m = /([\d:.]+)\s*-->\s*([\d:.]+)[^\n]*\n([\s\S]+)/.exec(block);
      if (m) out.push({ t: ts(m[1]), d: ts(m[2]) - ts(m[1]), text: m[3].replace(/<[^>]+>/g, '').trim() });
    }
    return out;
  }
  // .md / .txt: prefer explicit narrator lines, else every prose line.
  const raw = txt.split(/\r?\n/).map(l => l.trim()).filter(l => l && !/^(#|---|\||```|!\[)/.test(l));
  const vo = raw.filter(l => /^(\*\*)?(VO|V\.O\.|Narrator|Voice ?over)\b/i.test(l));
  const pick = (vo.length ? vo : raw.filter(l => !/^\[.*\]$/.test(l) && !/^\(.*\)$/.test(l)))
    .map(l => l.replace(/^(\*\*)?(VO|V\.O\.|Narrator|Voice ?over)[^:]*:\s*(\*\*)?/i, '')
      .replace(/^[-*>]\s+/, '').replace(/\*\*|__|`/g, '').replace(/\[(.*?)\]\(.*?\)/g, '$1').trim())
    .filter(l => l.length > 3);
  return timeLines(pick);
}

// ------------------------------------------------------------------ 3D portal
const canvas = $('portal');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene3 = new THREE.Scene();
scene3.background = new THREE.Color(0x000000);
scene3.fog = new THREE.FogExp2(0x000000, 0.022);
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);

scene3.add(new THREE.AmbientLight(0x8899cc, 0.5));
const doorLight = new THREE.PointLight(0xffffff, 40, 30, 1.6); doorLight.position.set(0, 3.2, 2.5); scene3.add(doorLight);
const keyLight = new THREE.DirectionalLight(0xbfd4ff, 1.2); keyLight.position.set(5, 9, 10); scene3.add(keyLight);

// Stars that stretch into streaks while we are inside the tunnel.
const STAR_N = 2600;
const starGeo = new THREE.BufferGeometry();
const starPos = new Float32Array(STAR_N * 3);
for (let k = 0; k < STAR_N; k++) {
  const a = Math.random() * Math.PI * 2, r = 4 + Math.random() * 40;
  starPos[k * 3] = Math.cos(a) * r; starPos[k * 3 + 1] = Math.sin(a) * r + 3; starPos[k * 3 + 2] = 30 - Math.random() * 200;
}
starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcfe0ff, size: 0.12, transparent: true, opacity: 0.85 }));
scene3.add(stars);

// Reflective floor with a glowing grid, fading into fog.
const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { uColor: { value: new THREE.Color(0x4cc3ff) }, uTime: { value: 0 } },
  vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `uniform vec3 uColor; uniform float uTime; varying vec2 vP;
    void main(){ vec2 g = abs(fract(vP*0.5)-0.5)/fwidth(vP*0.5); float l = 1.0-min(min(g.x,g.y),1.0);
      float fade = exp(-length(vP - vec2(0.0,-0.0))*0.045);
      float pulse = 0.5+0.5*sin(length(vP)*0.8 - uTime*3.0);
      gl_FragColor = vec4(uColor*(0.35+0.65*pulse), l*fade*0.85); }`
}));
floor.rotation.x = -Math.PI / 2; scene3.add(floor);

// The gate (styled after the reference video): a stone archway carved with glowing runes,
// a torch flame on each pillar, and a swirling vortex filling the doorway.
const DOOR_W = 3.2, DOOR_H = 5.4;
const door = new THREE.Group(); scene3.add(door);
const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6b6f78, roughness: 0.85, metalness: 0.1 });
const frameMat = new THREE.MeshStandardMaterial({ color: 0x585c66, roughness: 0.8, metalness: 0.15, emissive: 0x4cc3ff, emissiveIntensity: 0.08 });
const addBox = (w, h, d, x, y, z, m = stoneMat, parent = door) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); parent.add(b); return b; };
const PX = DOOR_W / 2 + 0.45;                       // pillar centre
for (const sx of [-1, 1]) {
  addBox(0.9, DOOR_H + 0.4, 0.9, sx * PX, (DOOR_H + 0.4) / 2, 0, frameMat);
  addBox(1.15, 0.35, 1.15, sx * PX, 0.17, 0);                       // plinth
  addBox(1.15, 0.3, 1.15, sx * PX, DOOR_H + 0.55, 0);              // capital
  addBox(0.7, 0.35, 0.7, sx * PX, DOOR_H + 0.87, 0);               // torch bowl
}
addBox(DOOR_W + 2.6, 0.55, 1.0, 0, DOOR_H + 0.95, 0, frameMat);    // lintel
addBox(DOOR_W + 3.2, 0.25, 1.6, 0, 0.12, 0.2);                      // step
const keystone = addBox(0.7, 0.7, 0.3, 0, DOOR_H + 0.95, 0.55, frameMat); keystone.rotation.z = Math.PI / 4;

// Rune strips: one canvas texture, tinted by the checkpoint colour.
function runeTexture(cols, rows, seed) {
  const c = document.createElement('canvas'); c.width = cols * 64; c.height = rows * 64;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 7; g.lineCap = 'round';
  let r = seed; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const cx = x * 64 + 32, cy = y * 64 + 32, kind = Math.floor(rnd() * 5);
    g.beginPath();
    if (kind === 0) { g.moveTo(cx - 16, cy - 16); g.lineTo(cx + 16, cy + 16); g.moveTo(cx + 16, cy - 16); g.lineTo(cx - 16, cy + 16); }
    else if (kind === 1) { g.moveTo(cx, cy - 20); g.lineTo(cx + 18, cy); g.lineTo(cx, cy + 20); g.lineTo(cx - 18, cy); g.closePath(); }
    else if (kind === 2) { g.moveTo(cx, cy - 20); g.lineTo(cx, cy + 20); g.moveTo(cx, cy - 6); g.lineTo(cx + 16, cy - 20); g.moveTo(cx, cy + 6); g.lineTo(cx - 16, cy - 8); }
    else if (kind === 3) { g.moveTo(cx - 18, cy + 16); g.lineTo(cx, cy - 18); g.lineTo(cx + 18, cy + 16); g.moveTo(cx - 9, cy + 2); g.lineTo(cx + 9, cy + 2); }
    else { g.arc(cx, cy, 15, 0, Math.PI * 2); g.moveTo(cx, cy - 6); g.lineTo(cx, cy + 6); }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const runeMats = [];
const runeStrip = (tex, w, h, x, y, z) => {
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, color: 0x7fd0ff, blending: THREE.AdditiveBlending, depthWrite: false });
  runeMats.push(m); const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); mesh.position.set(x, y, z); door.add(mesh);
};
for (const sx of [-1, 1]) runeStrip(runeTexture(1, 8, sx > 0 ? 7 : 3), 0.5, 4.0, sx * PX, DOOR_H / 2 + 0.2, 0.46);
runeStrip(runeTexture(10, 1, 11), DOOR_W + 1.8, 0.36, 0, DOOR_H + 0.95, 0.51);

// Torch flames: additive sprites that flicker.
const flameTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 40, 2, 32, 36, 30);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
})();
const flames = [];
for (const sx of [-1, 1]) for (let k = 0; k < 9; k++) {
  const m = new THREE.SpriteMaterial({ map: flameTex, color: 0x4cc3ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
  const sp = new THREE.Sprite(m); sp.userData = { x: sx * PX, ph: Math.random() * 10, k }; door.add(sp); flames.push(sp);
}
const torchLights = [-1, 1].map(sx => { const l = new THREE.PointLight(0x4cc3ff, 12, 9, 1.8); l.position.set(sx * PX, DOOR_H + 1.6, 0.6); door.add(l); return l; });
function animateFlames(time) {
  for (const f of flames) {
    const { x, ph, k } = f.userData, life = (time * 1.6 + ph + k * 0.37) % 1;
    f.position.set(x + Math.sin(time * 7 + ph) * 0.08 * life, DOOR_H + 1.15 + life * 1.3, 0.1);
    const sc = (1 - life) * 0.9 + 0.2; f.scale.set(sc * 0.8, sc * 1.3, 1); f.material.opacity = (1 - life) * 0.9;
  }
  torchLights.forEach((l, i) => (l.intensity = 10 + Math.sin(time * 17 + i * 3) * 2 + Math.sin(time * 9) * 1.5));
}

// Dark monoliths with edge lines, and slowly turning wireframe octahedra, as in the reference hub.
const edgeMat = new THREE.LineBasicMaterial({ color: 0x3a4152 });
const monoMat = new THREE.MeshStandardMaterial({ color: 0x07080c, roughness: 0.6, metalness: 0.3 });
for (const [x, z, h] of [[-9, -6, 16], [9.5, -5, 18], [-13, 4, 14], [13, 3, 15], [-6.5, -18, 20], [7, -20, 22]]) {
  const geo = new THREE.BoxGeometry(2.2, h, 2.2); const m = new THREE.Mesh(geo, monoMat); m.position.set(x, h / 2, z); scene3.add(m);
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat); e.position.copy(m.position); scene3.add(e);
}
const shards = [];
for (let k = 0; k < 16; k++) {
  const geo = new THREE.OctahedronGeometry(0.25 + Math.random() * 0.45);
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x111319, roughness: 0.5, metalness: 0.6 })));
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x8890a4 })));
  const side = k % 2 ? 1 : -1;
  g.position.set(side * (4.5 + Math.random() * 8), 1.5 + Math.random() * 8, 6 - Math.random() * 30);
  g.userData.spin = 0.2 + Math.random() * 0.5; scene3.add(g); shards.push(g);
}
const panels = [];  // the gate is always open; kept so pose code stays simple
const pillarMat = frameMat;

const portalMat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uA: { value: new THREE.Color(0x4cc3ff) }, uB: { value: new THREE.Color(0xb56bff) }, uOpen: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `uniform float uTime; uniform vec3 uA; uniform vec3 uB; uniform float uOpen; varying vec2 vUv;
    void main(){ vec2 p = (vUv-0.5)*vec2(1.0,1.7); float r = length(p); float a = atan(p.y,p.x);
      float sw = sin(a*2.0 + log(r+0.02)*7.0 - uTime*3.0)*0.5+0.5;
      float arms = smoothstep(0.35,1.0,sw);
      float core = exp(-r*5.0);
      vec3 deep = uA*0.18;
      vec3 c = mix(deep, mix(uA, vec3(1.0), 0.55), arms) + vec3(1.0)*core*0.9 + uB*0.25*(1.0-arms)*exp(-r*2.0);
      float lvl = 0.35 + 0.65*uOpen;
      gl_FragColor = vec4(c*lvl, 1.0); }`
});
const portalSurf = new THREE.Mesh(new THREE.PlaneGeometry(DOOR_W, DOOR_H), portalMat);
portalSurf.position.set(0, DOOR_H / 2, -0.05); door.add(portalSurf);

// Tunnel of rings beyond the door.
const tunnel = new THREE.Group(); scene3.add(tunnel);
const ringMats = [];
for (let k = 0; k < 34; k++) {
  const m = new THREE.MeshBasicMaterial({ color: 0x4cc3ff, transparent: true, opacity: 0.9 });
  ringMats.push(m);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6 + Math.sin(k) * 0.3, 0.05, 8, 64), m);
  ring.position.set(0, DOOR_H / 2, -3 - k * 2.4); ring.rotation.z = k * 0.4; tunnel.add(ring);
}
tunnel.visible = false;

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp01 = t => Math.max(0, Math.min(1, t));

function setColors(fromHex, toHex) {
  const a = new THREE.Color(fromHex), b = new THREE.Color(toHex);
  frameMat.emissive.copy(a); floor.material.uniforms.uColor.value.copy(a).multiplyScalar(0.45);
  runeMats.forEach(m => m.color.copy(a)); flames.forEach(f => f.material.color.copy(a)); torchLights.forEach(l => l.color.copy(a));
  doorLight.color.copy(b); portalMat.uniforms.uA.value.copy(a); portalMat.uniforms.uB.value.copy(b);
  ringMats.forEach((m, k) => m.color.copy(k % 2 ? b : a));
  $('ring').style.setProperty('--c', '#' + b.getHexString());
}

// Pose the 3D world for "progress" u in [0,1] across the departure + tunnel.
function poseDepart(u, time, flyT = 0) {
  const ext = 40 * (1 - Math.exp(-flyT / 0.9)), fovRelax = 25 * (1 - Math.exp(-flyT / 0.8)); // keep gliding and ease to rest instead of stopping dead
  const approach = ease(clamp01(u / 0.55));
  const through = clamp01((u - 0.55) / 0.45);
  camera.position.set(Math.sin(time * 0.6) * 0.15 * (1 - approach), 2.8 + 0.4 * approach, 15 - 12.5 * approach - 40 * through * through - ext);
  camera.fov = 50 + 50 * through * through - fovRelax; camera.updateProjectionMatrix();
  camera.lookAt(0, DOOR_H / 2, camera.position.z - 10);
  const open = ease(clamp01((u - 0.18) / 0.35));
  panels.forEach(h => { h.rotation.y = h.userData.side * open * 1.75; });
  portalMat.uniforms.uOpen.value = open;
  tunnel.visible = u > 0.45;
  animateFlames(time); shards.forEach((g, k) => { g.rotation.x = time * g.userData.spin; g.rotation.y = time * g.userData.spin * 0.7 + k; });
  stars.material.size = 0.12 + through * 0.18;
  tunnel.children.forEach((r, k) => { r.rotation.z = k * 0.4 + time * (k % 2 ? 1.2 : -1.2); });
}

let animating = false;
function renderLoop(fn) {
  animating = true;
  return new Promise(resolve => {
    const t0 = performance.now();
    const step = now => {
      const ms = now - t0;
      floor.material.uniforms.uTime.value = portalMat.uniforms.uTime.value = now / 1000;
      const keep = fn(ms, now / 1000);
      renderer.render(scene3, camera);
      if (keep) requestAnimationFrame(step); else { animating = false; resolve(); }
    };
    requestAnimationFrame(step);
  });
}

// ------------------------------------------------------------------ player state
const frames = [$('sceneA'), $('sceneB')];
let liveFrame = null;         // iframe showing the current checkpoint
let index = -1;               // current checkpoint
let busy = false;             // transition in progress
let completed = new Set();
let autoTimer = null, countdown = null, navTok = 0;
const log = [];               // for QA: every checkpoint shown, in order
window.__player = { get index() { return index; }, get busy() { return busy; }, log, STORY, sceneUrl, get completed() { return [...completed]; } };

// dots (display only, not clickable)
STORY.forEach(() => $('dots').appendChild(document.createElement('i')));
function updateHud() {
  const s = STORY[index]; if (typeof updateMath === 'function') updateMath();
  $('hudCp').textContent = s ? `CHECKPOINT ${s.id}` : '';
  $('hudTitle').textContent = s ? s.title : '';
  $('brandSub').textContent = s ? `STORY // CHECKPOINT ${s.id} OF ${STORY[STORY.length - 1].id}` : 'STORY // ALL CHECKPOINTS, IN ORDER';
  [...$('dots').children].forEach((d, k) => { d.className = k === index ? 'cur' : (k < index ? 'done' : ''); });
  $('back').disabled = busy || index <= 0;
  $('fwd').disabled = busy || index >= STORY.length - 1;
  $('replay').disabled = busy || index < 0;
  $('homeBtn').style.display = index === STORY.length - 1 && !busy ? '' : 'none';
  document.body.classList.toggle('at-last', index === STORY.length - 1 && !busy);
}

let ccOn = true;
// Same-origin tuning of every scene: one logo only (the player's), no play gates, optional captions.
function tune(frame) {
  try {
    const d = frame.contentDocument; if (!d || !d.head) return;
    let st = d.getElementById('player-tune'); if (!st) { st = d.createElement('style'); st.id = 'player-tune'; d.head.appendChild(st); }
    st.textContent = '#chapter,#checkpoint{display:none!important}#start,#playBtn{display:none!important}' + (ccOn ? '' : '#caption,.caption{display:none!important}');
  } catch (e) {}
}
function loadInto(frame, i) {
  return new Promise(resolve => {
    const { url, kind } = sceneUrl(i);
    let done = false; const finish = () => { if (!done) { done = true; tune(frame); resolve(kind); } };
    frame.onload = finish;
    setTimeout(finish, 8000);  // never hang the story on a slow scene
    frame.dataset.scene = STORY[i].id; frame.dataset.kind = kind;
    frame.src = url;
  });
}
function unload(frame) { if (frame) { frame.onload = null; frame.src = 'about:blank'; frame.className = 'scene'; frame.style.clipPath = ''; } }

async function go(target, dir) {
  if (busy || target < 0 || target >= STORY.length) return;
  if (typeof setPaused === 'function' && paused) { paused = false; $('pause').classList.remove('on'); $('pause').textContent = '⏸ Pause'; try { speechSynthesis.resume(); } catch (e) {} }
  busy = true; navTok++; clearAuto(); stopCaptions(); completed.delete(target); updateHud();
  const from = STORY[index] || { color: 0x4cc3ff }, to = STORY[target];
  setColors(from.color, to.color);
  const card = $('card');
  $('cardCp').textContent = (dir < 0 ? '◀ BACK TO ' : '') + `CHECKPOINT ${to.id} // LOADING THE SCENE`;
  $('cardTitle').textContent = to.title;

  const tDepart = 2600 * SPEED, tTunnel = 1300 * SPEED, tEmerge = 1500 * SPEED;
  canvas.classList.add('on');
  const nextFrame = frames.find(f => f !== liveFrame);
  let loaded = null;

  // 1) approach the door, doors swing open, dive through (+ flash at the threshold)
  await renderLoop((ms, time) => {
    const u = clamp01(ms / (tDepart + tTunnel));
    poseDepart(u, time);
    const flashU = (ms - tDepart * 0.92) / (250 * SPEED);
    $('flash').style.opacity = flashU > 0 && flashU < 2 ? (flashU < 1 ? flashU : 2 - flashU) * 0.85 : 0;
    if (ms > tDepart * 0.5 && liveFrame) { liveFrame.classList.remove('live'); }
    if (ms > tDepart * 0.92 && !loaded) {
      unload(liveFrame); liveFrame = null;
      nextFrame.className = 'scene'; nextFrame.style.clipPath = 'circle(0px at 50% 50%)';
      loaded = loadInto(nextFrame, target);
      card.classList.add('on');
    }
    return ms < tDepart + tTunnel;
  });
  // 2) keep flying through the tunnel until the next scene has loaded
  let ready = false; loaded.then(() => { ready = true; });
  let flyMs = 0;
  await renderLoop((ms, time) => { flyMs = ms; poseDepart(1, time + ms / 1000, ms / 1000); return !ready; });
  index = target; log.push(to.id); updateHud();
  // 3) emerge: a portal opens in the middle of the tunnel onto the new scene
  nextFrame.classList.add('emerging');
  const ring = $('ring'); ring.style.opacity = 1;
  const maxR = Math.hypot(innerWidth, innerHeight) * 0.6;
  await renderLoop((ms, time) => {
    poseDepart(1, time, (flyMs + ms) / 1000);
    const k = ease(clamp01(ms / tEmerge)), r = 4 + k * maxR;
    nextFrame.style.clipPath = `circle(${r}px at 50% 50%)`;
    ring.style.transform = `scale(${(r * 2) / 10})`;
    ring.style.opacity = 1 - clamp01((ms - tEmerge * 0.6) / (tEmerge * 0.4));
    if (ms > tEmerge * 0.7) card.classList.remove('on');
    return ms < tEmerge;
  });
  nextFrame.style.clipPath = ''; nextFrame.className = 'scene live';
  ring.style.opacity = 0; ring.style.transform = '';
  canvas.classList.remove('on'); $('flash').style.opacity = 0;
  liveFrame = nextFrame;
  busy = false; updateHud();
  startCaptions(index);
}

function replay() {
  if (paused) { paused = false; $('pause').classList.remove('on'); $('pause').textContent = '⏸ Pause'; }
  if (busy || !liveFrame) return;
  clearAuto(); stopCaptions(); completed.delete(index);
  const f = $('flash'); f.style.transition = 'opacity .15s'; f.style.opacity = 0.6;
  setTimeout(() => { f.style.opacity = 0; setTimeout(() => (f.style.transition = ''), 200); }, 160);
  try { liveFrame.contentWindow.postMessage({ type: 'qkd-replay' }, '*'); } catch (e) {}
  log.push(STORY[index].id + ':replay');
  const tok = ++navTok; loadInto(liveFrame, index).then(() => { if (tok === navTok && !busy) startCaptions(index); });
}

// ------------------------------------------------------------------ completion + auto advance
addEventListener('message', e => {
  const d = e.data;
  if (!d || typeof d !== 'object' || !liveFrame || e.source !== liveFrame.contentWindow) return;
  if (d.type === 'qkd-caption' && typeof d.text === 'string') { sceneCaptionAt = performance.now(); showCaption(d.text); }
  if (d.type === 'qkd-scene-complete' && !busy && !completed.has(index)) {
    completed.add(index); log.push(STORY[index].id + ':complete');
    if (index >= STORY.length - 1) { note('The story is complete. Use Back or Replay to watch again.'); return; }
    if (!$('auto').classList.contains('on')) { note('Checkpoint complete. Press Forward ▶ to continue.'); return; }
    let n = 3; const nx = STORY[index + 1].id; note(`Next: checkpoint ${nx} in ${n} ▸`);
    countdown = setInterval(() => { n--; if (n > 0) note(`Next: checkpoint ${nx} in ${n} ▸`); }, 1000);
    autoTimer = setTimeout(() => { clearAuto(); go(index + 1, 1); }, 3000 * (FAST ? 0.3 : 1));
  }
});
function note(t) { $('nextNote').textContent = t; $('nextNote').classList.add('on'); }
function clearAuto() { clearTimeout(autoTimer); clearInterval(countdown); autoTimer = countdown = null; $('nextNote').classList.remove('on'); }

// ------------------------------------------------------------------ captions + voice
let capTimers = [], sceneCaptionAt = 0, capToken = 0;
function showCaption(text) { const c = $('caption'); c.textContent = text; c.classList.toggle('on', !!text); }
function stopCaptions() { capToken++; capTimers.forEach(clearTimeout); capTimers = []; showCaption(''); try { speechSynthesis.cancel(); } catch (e) {} }
async function startCaptions(i) {
  stopCaptions(); const token = capToken;
  const lines = await captionsFor(i);
  if (token !== capToken) return;
  const voice = false; // no voice-over in the story
  if (voice) {
    let k = 0;
    const next = () => {
      if (token !== capToken || k >= lines.length) { if (token === capToken) showCaption(''); return; }
      const line = lines[k++]; showCaption(line.text);
      const u = new SpeechSynthesisUtterance(line.text); u.rate = 1.0;
      let moved = false; const adv = () => { if (!moved) { moved = true; capTimers.push(setTimeout(next, 350)); } };
      u.onend = adv; u.onerror = adv; capTimers.push(setTimeout(adv, (line.d + 4) * 1000));
      speechSynthesis.speak(u);
    };
    capTimers.push(setTimeout(next, 900));
    return;
  }
  for (const line of lines) {
    capTimers.push(setTimeout(() => { if (performance.now() - sceneCaptionAt > 3000) showCaption(line.text); }, line.t * 1000 * SPEED));
    capTimers.push(setTimeout(() => { if ($('caption').textContent === line.text) showCaption(''); }, (line.t + line.d) * 1000 * SPEED));
  }
}

// ------------------------------------------------------------------ pause + maths
import { MATH } from './math.js';
let paused = false;
const NATIVE = new Set(['00', '01', '04', '05', '06']); // scenes that understand qkd-pause / qkd-play
function setFramePaused(on) {
  if (!liveFrame) return;
  let w; try { w = liveFrame.contentWindow; } catch (e) { return; }
  const id = STORY[index].id;
  if (NATIVE.has(id)) { try { w.postMessage({ type: on ? 'qkd-pause' : 'qkd-play' }, '*'); } catch (e) {} return; }
  // other scenes: freeze/thaw their animation frames (same-origin iframe)
  try {
    if (on && !w.__frozen) {
      const orig = w.requestAnimationFrame.bind(w); w.__rafOrig = orig; w.__queue = []; w.__frozen = true;
      w.requestAnimationFrame = cb => { w.__queue.push(cb); return 0; };
    } else if (!on && w.__frozen) {
      w.requestAnimationFrame = w.__rafOrig; w.__frozen = false; const q = w.__queue; w.__queue = []; q.forEach(cb => w.__rafOrig(cb));
    }
  } catch (e) {}
}
function setPaused(on) {
  paused = on; $('pause').classList.toggle('on', on); $('pause').textContent = on ? '▶ Resume' : '⏸ Pause';
  setFramePaused(on); try { on ? speechSynthesis.pause() : speechSynthesis.resume(); } catch (e) {}
  if (on) clearAuto();
}
window.__player.pause = setPaused;
function updateMath() { const s = STORY[index]; $('mathCp').textContent = s ? `CHECKPOINT ${s.id}` : ''; $('mathBody').innerHTML = s ? (MATH[s.id] || '') : ''; }
$('pause').onclick = () => { if (!busy && index >= 0) setPaused(!paused); };
$('math').onclick = () => { document.body.classList.toggle('math-open'); $('math').classList.toggle('on', document.body.classList.contains('math-open')); updateMath(); };
$('mathClose').onclick = () => { document.body.classList.remove('math-open'); $('math').classList.remove('on'); };

// ------------------------------------------------------------------ controls
const forward = () => go(index + 1, 1), back = () => go(index - 1, -1);
$('fwd').onclick = forward; $('back').onclick = back; $('replay').onclick = replay;
const toggle = (id, fn) => { $(id).onclick = () => { $(id).classList.toggle('on'); fn && fn($(id).classList.contains('on')); }; };
toggle('cc', on => { ccOn = on; document.body.classList.toggle('hide-cc', !on); if (liveFrame) tune(liveFrame); });
toggle('auto', on => { if (!on) clearAuto(); });
addEventListener('keydown', e => {
  if ($('splash').classList.contains('gone') === false) return;
  if (e.key === 'ArrowRight') forward();
  else if (e.key === 'ArrowLeft') back();
  else if (e.key === 'r' || e.key === 'R') replay();
  else if (e.key === 'c' || e.key === 'C') $('cc').click();
  else if (e.key === 'm' || e.key === 'M') $('math').click();
  else if (e.key === 'p' || e.key === 'P') $('pause').click();
});
if (Q.has('hold')) $('auto').classList.remove('on');

function begin() { $('splash').classList.add('gone'); go(0, 1); }
$('begin').onclick = begin;
updateHud();
// idle render of the door behind the splash so the first frame is ready
setColors(STORY[0].color, STORY[0].color); canvas.classList.add('on');
renderLoop((ms, time) => { poseDepart(0, time); return !$('splash').classList.contains('gone'); });
if (Q.has('autostart')) begin();

// ------------------------------------------------------------------ home page (shown at the last checkpoint)
STORY.forEach((st, k) => { const b = document.createElement('button'); b.innerHTML = `<b>CHECKPOINT ${st.id}</b>${st.title}`; b.onclick = () => { document.body.classList.remove('home-open'); if (k !== index) go(k, k > index ? 1 : -1); else replay(); }; $('homeGrid').appendChild(b); });
$('homeBtn').onclick = () => document.body.classList.add('home-open');
$('homeClose').onclick = () => document.body.classList.remove('home-open');
$('homeStart').onclick = () => { document.body.classList.remove('home-open'); go(0, -1); };

// ------------------------------------------------------------------ backing track (continues across checkpoints)
const bgm = new Audio('audio/backing.mpeg'); bgm.loop = true; bgm.volume = 0.35;
const bgmStart = () => { if ($('music').classList.contains('on')) bgm.play().catch(() => {}); };
$('begin').addEventListener('click', bgmStart);
toggle('music', on => { on ? bgm.play().catch(() => {}) : bgm.pause(); });
addEventListener('keydown', e => { if ($('splash').classList.contains('gone') && (e.key === 'b' || e.key === 'B')) $('music').click(); });
window.__player.bgm = bgm;
