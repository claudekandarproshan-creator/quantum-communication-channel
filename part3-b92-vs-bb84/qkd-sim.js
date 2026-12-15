// qkd-sim.js — BB84 vs B92 prepare-and-measure simulation (SIMULATION, not hardware).
// Shared by the 3D page (index.html) and the Node batch runner (run-sim.mjs).
//
// Model (all assumptions are stated here and in README.md):
//  * Single photons, polarisation encoding. A state is an angle in degrees.
//  * Measuring a photon at angle t in a basis at angle b (0 = rectilinear "+", 45 = diagonal "x")
//    gives outcome b with probability cos^2(t - b), otherwise b + 90 (Malus / Born rule).
//  * Channel noise: with probability `noise` the photon's polarisation is flipped to the
//    orthogonal state (t + 90) on the way. This is a simple bit-flip channel model.
//  * Eve: full intercept-resend on every photon with probability `eve` (0..1). She measures in a
//    random basis (+ or x) and resends the state she observed. No loss, no multi-photon pulses,
//    ideal detectors. Eve acts before channel noise.
//  * BB84: bit 0/1 encoded as 0/90 in "+" or 45/135 in "x". Sifting keeps rounds where bases match.
//  * B92 (Bennett 1992): bit 0 -> 0 deg (H), bit 1 -> 45 deg (D). Bob picks + or x at random.
//    In "+", outcome 90 (V) is impossible for H, so it proves bit 1. In "x", outcome 135 (A) is
//    impossible for D, so it proves bit 0. Every other outcome is "inconclusive" and discarded.
//  * QBER = errors / kept bits (all kept bits compared here; a real run would compare a sample).

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const deg = Math.PI / 180;
function measure(angle, basis, rnd) {
  const p = Math.cos((angle - basis) * deg) ** 2;
  return rnd() < p ? basis : basis + 90;
}
const norm = (a) => ((a % 180) + 180) % 180;

function channel(angle, { eve, noise }, rnd) {
  let a = angle;
  let eveBasis = null;
  if (eve > 0 && rnd() < eve) {
    eveBasis = rnd() < 0.5 ? 0 : 45;
    a = measure(a, eveBasis, rnd); // she resends what she saw
  }
  let flipped = false;
  if (noise > 0 && rnd() < noise) {
    a = a + 90;
    flipped = true;
  }
  return { angle: norm(a), eveBasis, flipped };
}

export function runBB84(n, opts = {}, rnd = Math.random) {
  const o = { eve: 0, noise: 0, ...opts };
  const rounds = [];
  let kept = 0, errors = 0;
  for (let i = 0; i < n; i++) {
    const bit = rnd() < 0.5 ? 0 : 1;
    const aBasis = rnd() < 0.5 ? 0 : 45;
    const sent = aBasis + (bit ? 90 : 0);
    const ch = channel(sent, o, rnd);
    const bBasis = rnd() < 0.5 ? 0 : 45;
    const out = norm(measure(ch.angle, bBasis, rnd));
    const bobBit = out === bBasis ? 0 : 1;
    const keep = aBasis === bBasis;
    const err = keep && bobBit !== bit;
    if (keep) { kept++; if (err) errors++; }
    rounds.push({ i, bit, aBasis, sent, eveBasis: ch.eveBasis, flipped: ch.flipped, recv: ch.angle, bBasis, out, bobBit, keep, err });
  }
  return summarise('BB84', n, kept, errors, rounds, o);
}

export function runB92(n, opts = {}, rnd = Math.random) {
  const o = { eve: 0, noise: 0, ...opts };
  const rounds = [];
  let kept = 0, errors = 0;
  for (let i = 0; i < n; i++) {
    const bit = rnd() < 0.5 ? 0 : 1;
    const sent = bit ? 45 : 0;
    const ch = channel(sent, o, rnd);
    const bBasis = rnd() < 0.5 ? 0 : 45;
    const out = norm(measure(ch.angle, bBasis, rnd));
    let bobBit = null;
    if (bBasis === 0 && out === 90) bobBit = 1;   // V rules out H  -> Alice sent D (1)
    if (bBasis === 45 && out === 135) bobBit = 0; // A rules out D  -> Alice sent H (0)
    const keep = bobBit !== null;
    const err = keep && bobBit !== bit;
    if (keep) { kept++; if (err) errors++; }
    rounds.push({ i, bit, sent, eveBasis: ch.eveBasis, flipped: ch.flipped, recv: ch.angle, bBasis, out, bobBit, keep, err });
  }
  return summarise('B92', n, kept, errors, rounds, o);
}

function summarise(protocol, n, kept, errors, rounds, o) {
  return {
    protocol, n, eve: o.eve, noise: o.noise,
    kept, errors,
    keepRate: kept / n,
    qber: kept ? errors / kept : 0,
    rounds,
  };
}

// Repeat a run `reps` times with seeds seed, seed+1, ... and return mean / sd of the key metrics.
export function repeat(fn, n, opts, reps, seed = 1) {
  const rows = [];
  for (let r = 0; r < reps; r++) {
    const res = fn(n, opts, mulberry32(seed + r));
    rows.push({ seed: seed + r, kept: res.kept, errors: res.errors, keepRate: res.keepRate, qber: res.qber });
  }
  const stat = (k) => {
    const v = rows.map((x) => x[k]);
    const m = v.reduce((a, b) => a + b, 0) / v.length;
    const sd = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, v.length - 1));
    return { mean: m, sd };
  };
  return { n, reps, opts, keepRate: stat('keepRate'), qber: stat('qber'), kept: stat('kept'), rows };
}

// Ideal-model expectations, for labelling (derived in README.md).
export const THEORY = {
  BB84: { keepRate: 0.5, qberEve: 0.25 },
  B92: { keepRate: 0.25, keepRateEve: 0.375, qberEve: 1 / 3 },
};
