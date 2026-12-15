// Scene 06 · trusted-node relay — the numbers behind the animation.
// Ideal-device simulation (no hardware). Seeded, so every run of the page shows the same values.
export function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// BB84 with intercept-resend Eve on a fraction f of photons and readout flip noise p.
// Returns per-round records plus a summary; 25% of sifted bits are disclosed as the QBER sample.
export function bb84({ n = 2000, f = 0, p = 0, seed = 1, sampleFrac = 0.25 }) {
  const r = mulberry32(seed); const rounds = [];
  for (let i = 0; i < n; i++) {
    const a = r() < .5 ? 1 : 0, ab = r() < .5 ? 'Z' : 'X', bb = r() < .5 ? 'Z' : 'X';
    let bit = a, basis = ab, eve = false;
    if (r() < f) { eve = true; const eb = r() < .5 ? 'Z' : 'X'; if (eb !== basis) bit = r() < .5 ? 1 : 0; basis = eb; }
    let b = (bb === basis) ? bit : (r() < .5 ? 1 : 0);
    if (r() < p) b ^= 1;
    rounds.push({ i, a, ab, bb, b, eve, keep: ab === bb });
  }
  const sifted = rounds.filter(x => x.keep);
  let disclosed = 0, errs = 0, fullErr = 0;
  for (const x of sifted) { if (x.a !== x.b) fullErr++; if (r() < sampleFrac) { x.disclosed = true; disclosed++; if (x.a !== x.b) errs++; } }
  return { protocol: 'BB84', n, f, p, seed, rounds, sifted: sifted.length, disclosed, sampleErrors: errs,
    sampleQBER: disclosed ? errs / disclosed : null, fullQBER: sifted.length ? fullErr / sifted.length : null,
    keyBits: sifted.length - disclosed };
}

// Educational E91: Bob matches Alice with probability cos²(a−b). Eve (fraction f) measures at 0° and
// resends a product state, which removes the entanglement for that pair.
export function e91({ n = 3000, f = 0, seed = 2 }) {
  const r = mulberry32(seed), D = Math.PI / 180;
  const A = [0, 45, 0], B = [22.5, -22.5, 0];  // Alice {0,45,0}, Bob {+22.5,-22.5,0} -> 0/0 key rounds
  const c = {}; let key = 0, keyErr = 0;
  for (let i = 0; i < n; i++) {
    const a = A[Math.floor(r() * 3)], b = B[Math.floor(r() * 3)];
    const x = r() < .5 ? 1 : 0; let y;
    if (r() < f) { const e = r() < .5 ? 1 : 0; const xa = r() < Math.cos(a * D) ** 2 ? e : 1 - e; const yb = r() < Math.cos(b * D) ** 2 ? e : 1 - e; y = yb ^ (xa ^ x); }
    else y = r() < Math.cos((a - b) * D) ** 2 ? x : 1 - x;
    if (a === 0 && b === 0) { key++; if (x !== y) keyErr++; continue; }
    if (b === 0) continue;
    const k = a + '|' + b; c[k] ??= { s: 0, d: 0 }; x === y ? c[k].s++ : c[k].d++;
  }
  const E = k => c[k] ? (c[k].s - c[k].d) / (c[k].s + c[k].d) : 0;
  const S = E('0|22.5') + E('0|-22.5') + E('45|22.5') - E('45|-22.5');
  return { protocol: 'E91', n, f, seed, keyRounds: key, keyErrors: keyErr, keyQBER: key ? keyErr / key : null, S,
    E: { '0,+22.5': E('0|22.5'), '0,-22.5': E('0|-22.5'), '45,+22.5': E('45|22.5'), '45,-22.5': E('45|-22.5') } };
}

export const xor4 = (a, b) => a.split('').map((c, i) => c === b[i] ? '0' : '1').join('');
export const POLICY = { maxQBER: 0.11, minKeyBits: 128 };
