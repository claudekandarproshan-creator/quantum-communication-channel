// Checkpoint 03 · E91 and the CHSH Bell test. SIMULATION (ideal |Φ+> pairs, seeded).
// P(same) = cos²(a−b). E(a,b) = (N_same − N_diff)/N. S = E(0,22.5) + E(0,−22.5) + E(45,22.5) − E(45,−22.5).
// Eve (measure-and-resend on one photon of each pair): modelled by a classical hidden-polarisation pair → |S| ≤ 2.
import { THREE, run, smooth, win, lerp, $, mulberry32, monolith, makeHuman, swapModel, glowTex } from '../_common/engine.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const AX = -12, BX = 12, FY = 2.6, RAD = Math.PI / 180;
const PAIRS = [[0, 22.5], [0, -22.5], [45, 22.5], [45, -22.5]];
function chsh(eve, seed, N = 4000) {
  const r = mulberry32(seed), E = []; 
  for (const [a, b] of PAIRS) {
    let same = 0;
    for (let i = 0; i < N; i++) {
      const A = r() < .5 ? 0 : 1; let pol = a + 90 * A;                       // Alice outcome A leaves Bob's photon polarised at a + 90A
      if (eve) { const e = r() < .5 ? 0 : 45; const o = r() < Math.cos((pol - e) * RAD) ** 2 ? 0 : 1; pol = e + 90 * o; }
      const B = r() < Math.cos((pol - b) * RAD) ** 2 ? 0 : 1; if (A === B) same++;
    }
    E.push((2 * same - N) / N);
  }
  return { E, S: E[0] + E[1] + E[2] - E[3], N };
}
function keyRounds(eve, seed, N = 10000) { const r = mulberry32(seed); let k = 0, ag = 0; for (let i = 0; i < N; i++) { const A = r() < .5 ? 0 : 1; let pol = 90 * A; if (eve) { const e = r() < .5 ? 0 : 45; const o = r() < Math.cos((pol - e) * RAD) ** 2 ? 0 : 1; pol = e + 90 * o; } const B = r() < Math.cos(pol * RAD) ** 2 ? 0 : 1; k++; if (A === B) ag++; } return { k, ag }; }
const C0 = chsh(false, 91), C1 = chsh(true, 92), K0 = keyRounds(false, 5), K1 = keyRounds(true, 6);
window.__data = { C0, C1, K0, K1 };
const nm = ['E(0°,+22.5°)', 'E(0°,−22.5°)', 'E(45°,+22.5°)', 'E(45°,−22.5°)'];
run({
  id: '03', duration: 90,
  keys: [[0, [0, 14, 34], [0, 3, 0]], [5, [0, 9, 28], [0, 3, 0]], [14, [-6, 6, 22], [-3, 3, 0]], [34, [6, 6, 22], [3, 3, 0]], [50, [0, 8, 26], [0, 3, 0]], [64, [0, 9, 28], [0, 3, 0]], [90, [0, 10, 34], [0, 3, 0]]],
  captions: [
    [5.5, 13.5, 'E91 starts from a source in the middle that makes entangled photon pairs, one photon to Alice and one to Bob.'],
    [14, 30, 'Nobody chose the key beforehand. When both measure at the same angle, the results match, and that is the key.'],
    [30, 44, 'On other rounds they measure at different angles, and the correlations are saved for a Bell test.'],
    [44, 56, 'Four correlations combine into S. Quantum physics gives about 2.83. No classical model can pass 2.'],
    [56, 72, 'Now Eve measures and resends. The pairs stop being entangled, the key rounds disagree, and S falls to 2 or below.'],
    [72, 86, 'That is E91\'s advantage over BB84: security is proven by a Bell violation, not only by an error rate.']
  ],
  labels: [{ a: 6, b: 88, html: '<b>ALICE</b>', pos: () => V(AX, 6.2, 0) }, { a: 6, b: 88, html: '<b>BOB</b>', pos: () => V(BX, 6.2, 0) }, { a: 6, b: 60, html: 'ENTANGLED-PAIR SOURCE', pos: () => V(0, 5.4, 0) }, { a: 56, b: 82, html: 'EVE', cls: 'eve', pos: () => V(7, 5.2, 0) }],
  hud(t, show) {
    show('tablePanel', win(t, 30, 82, 0.6)); show('sidePanel', win(t, 14, 88, 0.6));
    const eve = t > 56, C = eve ? C1 : C0, k = t < 44 ? 0 : 1, on = t > 44;
    $('tHead').textContent = eve ? 'CHSH · EVE ON THE LINK' : 'CHSH · UNTOUCHED PAIRS';
    $('tbl').innerHTML = '<tr><th>Pair of angles</th><th>E</th><th>theory</th></tr>' + PAIRS.map((p, i) => `<tr class="keep"><td>${nm[i]}</td><td>${on ? ((i === 3 ? '' : '') + C.E[i].toFixed(3)) : '·'}</td><td class="dim">${eve ? '' : (i === 3 ? '−0.707' : '+0.707')}</td></tr>`).join('');
    $('kRow').innerHTML = `S = <span class="keybits ${eve ? 'bad' : ''}">${on ? C.S.toFixed(2) : '····'}</span> &nbsp;<span class="dim">classical limit 2</span>`;
    const Kx = eve ? K1 : K0;
    $('sHead').textContent = 'KEY ROUNDS · 0° / 0°'; const w = Math.min(100, Math.abs(C.S) / 3 * 100);
    $('sBody').innerHTML = `<div class="small mono dim">KEY AGREEMENT (10,000 pairs)</div><div><b class="${eve ? '' : 'acc'}" style="${eve ? 'color:#ff6b6b' : ''}">${(Kx.ag * 100 / Kx.k).toFixed(1)}%</b> <span class="dim">${eve ? 'QBER ' + ((1 - Kx.ag / Kx.k) * 100).toFixed(1) + '% → abort' : 'QBER ≈ 0'}</span></div>` +
      `<div class="small mono dim" style="margin-top:8px">|S| (white tick = 2, bound 2.83)</div><div class="bar2"><i class="${eve ? 'red' : ''}" style="width:${on ? w : 0}%"></i><b style="left:${2 / 3 * 100}%"></b></div>`;
  },
  build(scene) {
    for (const [x, c] of [[AX, 0x4cc3ff], [BX, 0xffb84c]]) { const m = monolith(c, 3.6, 7, 1.4); m.position.set(x, 0, -1); scene.add(m); }
    const alice = makeHuman(0x4cc3ff, { scale: 1.15 }); alice.position.set(AX + 2.6, 0.25, 1.2); scene.add(alice); swapModel('alice', alice);
    const bob = makeHuman(0xffb84c, { scale: 1.15 }); bob.position.set(BX - 2.6, 0.25, 1.2); scene.add(bob); swapModel('bob', bob);
    const src = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 1), new THREE.MeshBasicMaterial({ color: 0xb56bff, wireframe: true })); src.position.set(0, FY, 0); scene.add(src);
    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('#b56bff'), color: 0xb56bff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); core.scale.set(5, 5, 1); core.position.copy(src.position); scene.add(core);
    const mkBeam = (x1, x2) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, Math.abs(x2 - x1), 8), new THREE.MeshBasicMaterial({ color: 0x7a5ad8, transparent: true, opacity: .5 })); m.rotation.z = Math.PI / 2; m.position.set((x1 + x2) / 2, FY, 0); scene.add(m); };
    mkBeam(AX + 1.5, -1.4); mkBeam(1.4, BX - 1.5);
    const mkP = c => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('#fff'), color: c, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.set(1.3, 1.3, 1); s.visible = false; scene.add(s); return s; };
    const pl = Array.from({ length: 10 }, () => mkP(0x7cf0c8)), pr = Array.from({ length: 10 }, () => mkP(0x7cf0c8));
    const eve = makeHuman(0x2a2d38, { hood: true, scale: 1.15 }); eve.position.set(7, -6, -3); scene.add(eve);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 8, 36), new THREE.MeshBasicMaterial({ color: 0xff3030 })); ring.rotation.y = Math.PI / 2; scene.add(ring); ring.visible = false;
    return { update(t) {
      alice.rotation.y = 0.5 + Math.sin(t) * .1; bob.rotation.y = -0.5 - Math.sin(t) * .1; src.rotation.y = t * .8; src.rotation.x = t * .5; core.scale.setScalar(5 + Math.sin(t * 4) * .5);
      eve.position.y = -6 + 6.25 * smooth(56, 59, t) * (1 - smooth(80, 83, t)); eve.rotation.y = -0.6;
      const ev = t > 57 && t < 82; ring.visible = ev; ring.position.set(6, FY, 0); ring.rotation.z = t * 3;
      for (let i = 0; i < 10; i++) { const u = ((t * 0.5 + i / 10) % 1), on = t > 12; pl[i].visible = pr[i].visible = on; pl[i].position.set(lerp(-1.4, AX + 1.5, u), FY, 0); pr[i].position.set(lerp(1.4, BX - 1.5, u), FY, 0); const c = ev && u > 0.5 && false; pr[i].material.color.set(ev ? 0xff6b6b : 0x7cf0c8); }
    } };
  }
});
