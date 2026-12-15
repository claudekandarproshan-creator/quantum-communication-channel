// Checkpoint 02 · B92 versus BB84. SIMULATION (ideal, seeded).
// B92: bit 0 → |0> (Z, 0), bit 1 → |+> (X, 0). Bob measures in random Z or X. A measurement in the same basis as the
// state's own basis is deterministic; otherwise it is a fair coin. Keep: Z outcome 1 ⇒ bit 1 ; X outcome '−' (1) ⇒ bit 0.
import { THREE, run, smooth, win, lerp, $, mulberry32, monolith, makeHuman, swapModel, makePhoton, setPhoton, glowTex } from '../_common/engine.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const AX = -11, BX = 11, EX = 0, FY = 2.4;
const stateOf = b => b ? { basis: 'X', bit: 0 } : { basis: 'Z', bit: 0 };      // |+> = X eigenstate 0, |0> = Z eigenstate 0
const measure = (st, basis, r) => st.basis === basis ? st.bit : (r() < .5 ? 0 : 1);
function oneRound(r, eve) {
  const b = r() < .5 ? 1 : 0; let st = stateOf(b);
  if (eve) { const eb = r() < .5 ? 'Z' : 'X'; st = { basis: eb, bit: measure(st, eb, r) }; }
  const bb = r() < .5 ? 'Z' : 'X', out = measure(st, bb, r);
  const keep = (bb === 'Z' && out === 1) || (bb === 'X' && out === 1), bit = bb === 'Z' ? 1 : 0;
  return { b, bb, out, keep, bit, err: keep && bit !== b, elim: bb === 'Z' ? (out === 1 ? '|0⟩' : '') : (out === 1 ? '|+⟩' : '') };
}
let SEED = 3, rows; for (; SEED < 500; SEED++) { const r = mulberry32(SEED); rows = Array.from({ length: 8 }, () => oneRound(r, false)); const k = rows.filter(x => x.keep).length; if (k >= 2 && k <= 3) break; }
function big(eve, seed) { const r = mulberry32(seed); let k = 0, e = 0, N = 10000, bb84 = 0; for (let i = 0; i < N; i++) { const x = oneRound(r, eve); if (x.keep) { k++; if (x.err) e++; } if (r() < .5) bb84++; } return { N, k, e, bb84 }; }
const B0 = big(false, 92), B1 = big(true, 93);
window.__data = { seed8: SEED, rows, B0, B1 };
const T0 = 14, D = 3.2;
run({
  id: '02', duration: 84,
  keys: [[0, [0, 14, 34], [0, 3, 0]], [5, [0, 9, 26], [0, 3, 0]], [14, [-2, 7, 22], [0, 3, 0]], [46, [4, 7, 22], [2, 3, 0]], [56, [0, 9, 26], [0, 3, 0]], [84, [0, 10, 32], [0, 3, 0]]],
  captions: [
    [5.5, 13.5, 'B92 is the lean cousin of BB84. Alice uses only two states: |0⟩ for bit 0 and |+⟩ for bit 1.'],
    [14, 30, 'Bob measures in a random basis. Some outcomes rule a state out, and only those rounds are kept.'],
    [30, 44, 'Seeing 1 in the Z basis means the state cannot have been |0⟩, so Alice sent |+⟩. Everything else stays inconclusive.'],
    [46, 55, 'Over 10,000 photons BB84 keeps about half, B92 about a quarter. This is candidate-bit yield, not the final key rate.'],
    [56, 72, 'With Eve intercepting, errors appear in the certain bits too, so Alice and Bob catch her here as well.'],
    [72, 80, 'Fewer bits, same alarm: that is the price and the promise of B92.']
  ],
  labels: [{ a: 6, b: 45, html: '<b>ALICE</b> · |0⟩ or |+⟩ only', pos: () => V(AX, 6.2, 0) }, { a: 6, b: 80, html: '<b>BOB</b> · random Z / X', pos: () => V(BX, 6.2, 0) }],
  hud(t, show) {
    show('tablePanel', win(t, 13.5, 46, 0.6)); show('sidePanel', win(t, 46, 81, 0.6));
    const c = ['<tr><th>#</th><th>Bit</th><th>State</th><th>Bob</th><th>Out</th><th>Result</th></tr>'];
    rows.forEach((x, i) => { const tt = T0 + i * D, seen = t >= tt + 2.4, cur = t >= tt && !seen;
      c.push(`<tr class="${seen ? (x.keep ? 'keep' : 'drop') : ''} ${cur ? 'cur' : ''}"><td>${i + 1}</td><td>${t >= tt ? x.b : '·'}</td><td>${t >= tt ? (x.b ? '|+⟩' : '|0⟩') : '·'}</td><td>${seen ? x.bb : '·'}</td><td>${seen ? (x.out ? (x.bb === 'Z' ? '1' : '−') : (x.bb === 'Z' ? '0' : '+')) : '·'}</td><td class="k">${seen ? (x.keep ? `bit ${x.bit}, not ${x.elim}` : 'inconclusive') : ''}</td></tr>`); });
    $('tbl').innerHTML = c.join('');
    $('tHead').textContent = 'B92 · 8 ROUNDS · ELIMINATED STATE SHOWN';
    const kept = rows.filter((x, i) => t >= T0 + i * D + 2.4 && x.keep); $('kA').textContent = (kept.map(x => x.b).join('') || '').padEnd(3, '·'); $('kB').textContent = (kept.map(x => x.bit).join('') || '').padEnd(3, '·');
    const f = (n, d) => (n * 100 / d).toFixed(1) + '%', e = t > 56;
    $('sHead').textContent = `${B0.N.toLocaleString('en-US')} PHOTONS · SEEDED`;
    $('sBody').innerHTML = `<div class="small mono dim">BB84 CANDIDATE-BIT YIELD</div><div><b class="acc">${f(B0.bb84, B0.N)}</b></div><div class="bar2"><i style="width:${B0.bb84 / B0.N * 100}%"></i></div>` +
      `<div class="small mono dim">B92 CANDIDATE-BIT YIELD</div><div><b class="acc">${f(B0.k, B0.N)}</b> <span class="dim">errors ${B0.e}</span></div><div class="bar2"><i style="width:${B0.k / B0.N * 100}%"></i></div>` +
      (e ? `<div class="small mono dim">B92 WITH EVE ON EVERY PHOTON</div><div>kept ${f(B1.k, B1.N)} · errors <b style="color:#ff6b6b">${f(B1.e, B1.k)}</b> <span class="dim">(${B1.e}/${B1.k})</span></div><div class="bar2"><i class="red" style="width:${Math.min(100, B1.e / B1.k * 100 * 2)}%"></i></div>` : '<div class="small mono dim">next: add Eve…</div>');
  },
  build(scene) {
    for (const [x, c] of [[AX, 0x4cc3ff], [BX, 0xffb84c]]) { const m = monolith(c, 3.6, 7, 1.4); m.position.set(x, 0, -1); scene.add(m); }
    const alice = makeHuman(0x4cc3ff, { scale: 1.15 }); alice.position.set(AX + 2.6, 0.25, 1.2); scene.add(alice); swapModel('alice', alice);
    const bob = makeHuman(0xffb84c, { scale: 1.15 }); bob.position.set(BX - 2.6, 0.25, 1.2); scene.add(bob); swapModel('bob', bob);
    const fibre = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, BX - AX, 10), new THREE.MeshBasicMaterial({ color: 0x3a5a8a, transparent: true, opacity: .6 })); fibre.rotation.z = Math.PI / 2; fibre.position.set(0, FY, 0); scene.add(fibre);
    const ph = Array.from({ length: 8 }, () => { const p = makePhoton(0xffffff, 0); p.visible = false; scene.add(p); return p; });
    const eve = new THREE.Mesh(new THREE.BoxGeometry(1.8, 4, 1.8), new THREE.MeshStandardMaterial({ color: 0x1a0d10, emissive: 0x551010 })); eve.position.set(EX, -5, 0); scene.add(eve);
    return { update(t) {
      alice.rotation.y = 0.5 + Math.sin(t) * .1; bob.rotation.y = -0.5 - Math.sin(t) * .1;
      eve.position.y = -5 + 7 * smooth(56, 59, t) * (1 - smooth(78, 81, t));
      ph.forEach((p, i) => { const x = rows[i], u = (t - (T0 + i * D)) / 2.4; p.visible = u > 0 && u < 1; setPhoton(p, x.b ? 0xff8bd0 : 0x4cc3ff, x.b ? 45 : 0); p.position.set(lerp(AX + 1.5, BX - 1.5, u), FY, 0); });
    } };
  }
});
