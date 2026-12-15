// Checkpoint 01 · BB84 with an intercept-resend Eve. SIMULATION (ideal, seeded).
// Model: Alice sends bit b in basis Z (0→|0>, 1→|1>) or X (0→|+>, 1→|->). A measurement in the same basis
// returns the sent bit; in the other basis it returns a fair random bit. Eve (every photon) measures in a random
// basis and resends what she measured. Sifting keeps rounds where Alice's and Bob's bases match.
import { THREE, run, smooth, win, clamp, lerp, $, mulberry32, monolith, makeHuman, swapModel, makePhoton, setPhoton, glowTex } from '../_common/engine.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const AX = -11, BX = 11, EX = 0, FY = 2.4;
// Mandatory 8-round sequence (project requirements): Alice bit / basis, Bob basis, Bob's example result.
const AB = [1, 0, 1, 0, 0, 1, 0, 1], AB_BASIS = 'ZXXZZXXZ', BB_BASIS = 'ZZXXZZXZ', BOB_CLEAN = [1, 0, 1, 1, 0, 0, 0, 1];
const ang = (basis, bit) => basis === 'Z' ? (bit ? 90 : 0) : (bit ? 135 : 45);
const COL = { Z: 0x4cc3ff, X: 0xff8bd0 };
// --- phase A: no Eve
const rowsA = AB.map((b, i) => ({ b, ab: AB_BASIS[i], bb: BB_BASIS[i], res: BOB_CLEAN[i], keep: AB_BASIS[i] === BB_BASIS[i] }));
// --- phase B: Eve on every photon. Pick (deterministically) a seed that shows 1–2 errors in the kept bits.
function simB(seed) {
  const r = mulberry32(seed);
  return AB.map((b, i) => {
    const eb = r() < 0.5 ? 'Z' : 'X'; const eres = eb === AB_BASIS[i] ? b : (r() < 0.5 ? 0 : 1);
    const bb = BB_BASIS[i]; const res = bb === eb ? eres : (r() < 0.5 ? 0 : 1);
    return { b, ab: AB_BASIS[i], bb, eb, eres, res, keep: AB_BASIS[i] === bb };
  });
}
let SEED = 1, rowsB; for (; SEED < 5000; SEED++) { rowsB = simB(SEED); const e = rowsB.filter(r => r.keep && r.res !== r.b).length; if (e >= 1 && e <= 2) break; }
// --- big statistics (10,000 rounds) computed live
function bigRun(eve, seed) {
  const r = mulberry32(seed); let kept = 0, err = 0, N = 10000;
  for (let i = 0; i < N; i++) {
    const b = r() < .5 ? 1 : 0, ab = r() < .5 ? 'Z' : 'X', bb = r() < .5 ? 'Z' : 'X'; let pb = ab, pbit = b;
    if (eve) { const eb = r() < .5 ? 'Z' : 'X'; const m = eb === ab ? b : (r() < .5 ? 0 : 1); pb = eb; pbit = m; }
    const res = bb === pb ? pbit : (r() < .5 ? 0 : 1);
    if (ab === bb) { kept++; if (res !== b) err++; }
  }
  return { N, kept, err, qber: err / kept };
}
const BIG0 = bigRun(false, 84), BIG1 = bigRun(true, 85);
window.__data = { seedEve8: SEED, rowsA, rowsB, BIG0, BIG1 };

const TA0 = 14, DA = 3.0, TB0 = 52, DB = 3.4, TEND = 100;
const roundStart = (phase, i) => phase === 'A' ? TA0 + i * DA : TB0 + i * DB;

// Interactable: after Eve intercepts, the viewer can open the E91 eavesdrop view (part2) over the scene, play with it, close it and carry on.
const ov = { open: false };
{
  const ovEl = $('eveOv'), fr = $('eveFrame');
  const openOv = () => { if (ov.open) return; ov.open = true; postMessage({ type: 'qkd-pause' }, '*'); fr.src = '../../part2-e91-eavesdrop/index.html?embed=1'; ovEl.classList.remove('hidden'); };
  const closeOv = () => { if (!ov.open) return; ov.open = false; ovEl.classList.add('hidden'); fr.src = 'about:blank'; focus(); postMessage({ type: 'qkd-play' }, '*'); };
  $('eveTap').onclick = openOv; $('eveClose').onclick = closeOv;
  addEventListener('keydown', e => { if (e.code === 'Escape') closeOv(); });
  addEventListener('message', e => { if (e.data && e.data.type === 'qkd-replay') closeOv(); });
}
run({
  id: '01', duration: TEND,
  keys: [
    [0, [0, 14, 34], [0, 3, 0]], [5, [0, 9, 26], [0, 3, 0]], [14, [-4, 7, 22], [-2, 3, 0]], [46, [4, 7, 22], [2, 3, 0]],
    [52, [0, 6, 22], [0, 2.8, 0]], [76, [0, 6, 22], [0, 2.8, 0]], [82, [6, 9, 24], [2, 3, 0]], [96, [0, 8, 28], [0, 3, 0]], [100, [0, 9, 32], [0, 3, 0]]
  ],
  captions: [
    [5.5, 13.5, 'Alice turns the answer key into bits, and each bit into a photon polarised in one of two bases.'],
    [14, 24, 'Straight-or-cross basis, or diagonal basis. Alice picks a basis at random for every photon.'],
    [24, 36, 'Bob picks a random basis too. If the bases differ, his result is a coin flip.'],
    [36, 45.5, 'In public they compare bases only, never bits. Matching rounds are kept: the key is 11001.'],
    [46, 51.5, 'Now Eve cuts the fibre. She measures each photon and sends a fresh one on to Bob.'],
    [52, 66, 'Eve has to guess the basis. Half the time she is wrong, and the photon she resends is changed.'],
    [66, 79, 'Bob\'s results now disagree with Alice\'s on some kept rounds. Those red bits are Eve\'s footprints.'],
    [82, 92, 'Over 10,000 rounds, about one in four kept bits is wrong. No Eve: close to zero.'],
    [92, 97, 'Alice and Bob see the high error rate, throw the key away, and send nothing secret.']
  ],
  labels: [
    { a: 6, b: 44, html: '<b>ALICE</b> · EXAM CELL', pos: () => V(AX, 7.6, 0) },
    { a: 6, b: 97, html: '<b>BOB</b> · EXAM CENTRE', pos: () => V(BX, 7.6, 0) },
    { a: 47, b: 90, html: 'EVE · INTERCEPT & RESEND', cls: 'eve', pos: () => V(EX, 6.4, -1) },
    { a: 6, b: 14, html: 'Z basis: | and —', pos: () => V(-3, 5, 2) },
    { a: 6, b: 14, html: 'X basis: / and \\', pos: () => V(3, 5, 2) },
  ],
  hud(t, show) {
    const inA = t >= TA0 - 1 && t < TEND - 0, onTable = win(t, TA0 - 0.5, 80, 0.6);
    show('eveTap', win(t, 52, 80, 0.6) * (ov.open ? 0 : 1));
    show('tablePanel', onTable); show('sidePanel', win(t, 81, 98, 0.5));
    const phase = t < 48 ? 'A' : 'B'; const rows = phase === 'A' ? rowsA : rowsB;
    const cells = [];
    cells.push('<tr><th>#</th><th>Bit</th><th>A</th>' + (phase === 'B' ? '<th>Eve</th>' : '') + '<th>B</th><th>Bob</th><th>Key</th></tr>');
    let kA = '', kB = '', errs = 0, kept = 0;
    rows.forEach((r, i) => {
      const tt = roundStart(phase, i), arrive = tt + (phase === 'A' ? 2.4 : 3.0), seen = t >= arrive, cur = t >= tt && t < arrive + 0.6;
      const bad = r.keep && r.res !== r.b;
      if (seen && r.keep) { kA += r.b; kB += r.res; kept++; if (bad) errs++; }
      cells.push(`<tr class="${seen ? (r.keep ? 'keep' : 'drop') : ''} ${cur ? 'cur' : ''}"><td>${i + 1}</td><td>${t >= tt ? r.b : '·'}</td><td>${t >= tt ? r.ab : '·'}</td>` +
        (phase === 'B' ? `<td>${t >= tt + 1.5 ? r.eb : '·'}</td>` : '') + `<td>${seen ? r.bb : '·'}</td><td class="${bad ? 'bad' : ''}">${seen ? r.res : '·'}</td><td class="k">${seen ? (r.keep ? (bad ? 'keep ✗' : 'keep ✓') : 'drop') : ''}</td></tr>`);
    });
    $('tbl').innerHTML = cells.join('');
    $('tHead').textContent = phase === 'A' ? 'BB84 · NO EVE · 8 ROUNDS' : 'BB84 · EVE ON THE FIBRE · 8 ROUNDS';
    $('sub').textContent = phase === 'A' ? 'CHECKPOINT 01 // BB84 · NO EVE' : 'CHECKPOINT 01 // BB84 · INTERCEPT & RESEND';
    $('kA').textContent = kA.padEnd(5, '·'); $('kB').textContent = kB.padEnd(5, '·'); $('kB').className = 'keybits' + (errs ? ' bad' : '');
    const f = (n, d) => (n * 100 / d).toFixed(1) + '%';
    $('sBody').innerHTML = `<div class="small mono dim">NO EVE</div><div>sifted QBER <b class="acc">${f(BIG0.err, BIG0.kept)}</b> <span class="dim">(${BIG0.err}/${BIG0.kept} kept bits)</span></div><div class="bar2"><i style="width:${BIG0.qber * 100 * 2}%"></i><b style="left:22%"></b></div>` +
      `<div class="small mono dim">EVE ON EVERY PHOTON</div><div>sifted QBER <b style="color:#ff6b6b">${f(BIG1.err, BIG1.kept)}</b> <span class="dim">(${BIG1.err}/${BIG1.kept})</span></div><div class="bar2"><i class="red" style="width:${BIG1.qber * 100 * 2}%"></i><b style="left:22%"></b></div>` +
      `<div class="small mono dim">white tick = 11% abort threshold · theory f/4 = 25% at f = 100%</div><div style="margin-top:8px;color:${t > 91 ? '#ff6b6b' : '#c9cfda'}">${t > 91 ? 'QBER above threshold → ABORT, key discarded' : 'compare with threshold…'}</div>`;
    $('sHead').textContent = `${BIG0.N.toLocaleString('en-US')} ROUNDS EACH · SEEDED`;
  },
  build(scene) {
    const mkNode = (x, col) => { const m = monolith(col, 3.6, 7, 1.4); m.position.set(x, 0, -1); scene.add(m); const pad = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, .25, 32), new THREE.MeshStandardMaterial({ color: 0x1a2030, metalness: .5 })); pad.position.set(x, .12, 0); scene.add(pad); return m; };
    mkNode(AX, 0x4cc3ff); mkNode(BX, 0xffb84c);
    const alice = makeHuman(0x4cc3ff, { scale: 1.6 }); alice.position.set(AX + 2.6, 0.25, 1.2); scene.add(alice); swapModel('alice', alice);
    const bob = makeHuman(0xffb84c, { scale: 1.6 }); bob.position.set(BX - 2.6, 0.25, 1.2); scene.add(bob); swapModel('bob', bob);
    const eveFig = makeHuman(0x2a2d38, { hood: true, scale: 1.6 }); eveFig.position.set(EX + 2.2, -6, -1.5); scene.add(eveFig);
    const fibre = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, BX - AX, 10), new THREE.MeshBasicMaterial({ color: 0x3a5a8a, transparent: true, opacity: .6 })); fibre.rotation.z = Math.PI / 2; fibre.position.set(0, FY, 0); scene.add(fibre);
    // Eve's pylon
    const eve = new THREE.Group();
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.8, 4, 1.8), new THREE.MeshStandardMaterial({ color: 0x1a0d10, metalness: .5, roughness: .4, emissive: 0x330808 })); pylon.position.y = 2; eve.add(pylon);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.07, 10, 40), new THREE.MeshBasicMaterial({ color: 0xff3a3a })); ring.position.y = FY; ring.rotation.y = Math.PI / 2; eve.add(ring);
    const eyeG = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('#f33'), color: 0xff3030, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); eyeG.scale.set(3, 3, 1); eyeG.position.set(0, 4.3, 0.9); eve.add(eyeG);
    const cut = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.2, 1.2), new THREE.MeshBasicMaterial({ color: 0x0b0d12 })); cut.position.set(0, FY, 0); eve.add(cut);
    eve.position.set(EX, 0, 0); scene.add(eve);
    // photons: one 'main' photon per round and phase, plus Eve's resent photon in phase B
    const mk = () => { const p = makePhoton(0xffffff, 0); p.visible = false; scene.add(p); return p; };
    const pa = Array.from({ length: 8 }, mk), pb1 = Array.from({ length: 8 }, mk), pb2 = Array.from({ length: 8 }, mk);
    const burst = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('#f55'), color: 0xff4040, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); burst.visible = false; scene.add(burst);
    const intro = ['Z0', 'Z1', 'X0', 'X1'].map((k, i) => { const p = makePhoton(COL[k[0]], ang(k[0], +k[1])); p.position.set(-4.5 + i * 3, 4.6, 2); p.visible = false; p.scale.setScalar(1.6); scene.add(p); return p; });
    return {
      update(t) {
        alice.rotation.y = 0.5 + Math.sin(t) * .1; bob.rotation.y = -0.5 - Math.sin(t) * .1; eveFig.position.y = -6 * (1 - smooth(46, 50, t) * (1 - smooth(92, 96, t))); eveFig.rotation.y = -0.6;
        eve.visible = true; const eIn = smooth(46, 50, t) * (1 - smooth(92, 96, t)); eve.position.y = -5 * (1 - eIn); ring.rotation.z = t * 2; eyeG.material.opacity = .6 + .4 * Math.sin(t * 6); cut.visible = eIn > .9;
        intro.forEach((p, i) => { p.visible = t > 6 && t < 14; p.position.y = 4.6 + Math.sin(t * 2 + i) * .15; p.rotation.y = t * .6; });
        burst.visible = false;
        pa.forEach((p, i) => { const r = rowsA[i], t0 = roundStart('A', i), u = (t - t0) / 2.4; p.visible = t < 48 && u > 0 && u < 1; setPhoton(p, COL[r.ab], ang(r.ab, r.b)); p.position.set(lerp(AX + 1.5, BX - 1.5, u), FY, 0); });
        rowsB.forEach((r, i) => {
          const t0 = roundStart('B', i), u1 = (t - t0) / 1.5, u2 = (t - t0 - 1.5) / 1.5;
          const a = pb1[i], b = pb2[i];
          a.visible = t >= 48 && u1 > 0 && u1 < 1; setPhoton(a, COL[r.ab], ang(r.ab, r.b)); a.position.set(lerp(AX + 1.5, EX - 0.4, u1), FY, 0);
          b.visible = t >= 48 && u2 > 0 && u2 < 1; setPhoton(b, 0xff4040, ang(r.eb, r.eres)); b.position.set(lerp(EX + 0.4, BX - 1.5, u2), FY, 0);
          if (t >= 48 && u1 >= 1 && u1 < 1.25) { burst.visible = true; burst.position.set(EX, FY, 0); burst.scale.setScalar(2 + (u1 - 1) * 14); burst.material.opacity = 1 - (u1 - 1) * 4; }
        });
      }
    };
  }
});
