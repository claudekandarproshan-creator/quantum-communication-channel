// E91 (Ekert 1991) entanglement-based QKD: idealised Monte Carlo simulation.
// Shared by the 3D scene (index.html) and the batch runner (simulate.mjs).
//
// ASSUMPTIONS (simulation, not hardware):
//  - Source emits the polarisation Bell state |Φ+> = (|HH> + |VV>)/√2, one pair at a time.
//  - Perfect detectors, no loss, no dark counts, no multi-pair emission.
//  - Analyser at angle θ gives +1 / -1. For |Φ+>, P(same) = cos²(a − b), so E(a,b) = cos 2(a − b).
//  - Alice picks from {0°, 22.5°, 45°}, Bob from {22.5°, 45°, 67.5°}, uniformly and independently
//    (Ekert's original choice). Matching angles (22.5/22.5, 45/45) make the key.
//    a ∈ {0°, 45°}, b ∈ {22.5°, 67.5°} feed the CHSH test.
//  - Eve: intercept-resend on Bob's arm. On an intercepted pair she measures at an angle drawn uniformly
//    from [0°, 180°) and re-sends a single photon in the state she saw. This breaks the entanglement.
//    Intercept fraction f ∈ [0, 1].
//  - Channel noise (kept separate from Eve): depolarising with probability p on Bob's arm, so
//    Bob's result is replaced by a fair coin flip.

export const ALICE_ANGLES = [0, 22.5, 45];
export const BOB_ANGLES = [22.5, 45, 67.5];
const D2R = Math.PI / 180;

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

// Measure a single photon polarised at `pol` degrees with an analyser at `ang` degrees.
function measureSingle(pol, ang, rng) {
  const c = Math.cos((ang - pol) * D2R);
  return rng() < c * c ? 1 : -1;
}

// One entangled pair. Returns outcomes and what happened on the way.
export function samplePair(a, b, { eveFraction = 0, noise = 0 } = {}, rng = Math.random) {
  const intercepted = rng() < eveFraction;
  let A, B, eveAngle = null, eveResult = null;
  if (!intercepted) {
    // Joint Born rule for |Φ+>: A is a fair coin, B equals A with prob cos²(a−b).
    A = rng() < 0.5 ? 1 : -1;
    const c = Math.cos((a - b) * D2R);
    B = rng() < c * c ? A : -A;
  } else {
    // Eve measures Bob's photon first, collapsing the pair into a product state.
    eveAngle = rng() * 180;
    eveResult = rng() < 0.5 ? 1 : -1;
    const pol = eveResult === 1 ? eveAngle : eveAngle + 90; // both photons now carry this polarisation
    A = measureSingle(pol, a, rng);
    B = measureSingle(pol, b, rng); // Bob receives Eve's re-sent photon
  }
  let noisy = false;
  if (noise > 0 && rng() < noise) { B = rng() < 0.5 ? 1 : -1; noisy = true; }
  return { a, b, A, B, intercepted, eveAngle, eveResult, noisy };
}

export function randomSettings(rng = Math.random) {
  return [ALICE_ANGLES[Math.floor(rng() * 3)], BOB_ANGLES[Math.floor(rng() * 3)]];
}

export class E91Stats {
  constructor() { this.reset(); }
  reset() {
    this.n = 0;
    this.cells = {}; // key "a|b" -> {n, sum}
    this.keyLen = 0;
    this.keyErr = 0;
    this.intercepted = 0;
  }
  add(r) {
    this.n++;
    if (r.intercepted) this.intercepted++;
    const k = r.a + '|' + r.b;
    const c = this.cells[k] || (this.cells[k] = { n: 0, sum: 0 });
    c.n++; c.sum += r.A * r.B;
    if (r.a === r.b) { this.keyLen++; if (r.A !== r.B) this.keyErr++; }
  }
  E(a, b) { const c = this.cells[a + '|' + b]; return c && c.n ? c.sum / c.n : 0; }
  ready() { return ['0|22.5', '0|67.5', '45|22.5', '45|67.5'].every(k => this.cells[k] && this.cells[k].n > 0); }
  // CHSH: S = E(a1,b1) − E(a1,b3) + E(a3,b1) + E(a3,b3) with a1=0, a3=45, b1=22.5, b3=67.5
  S() { return this.E(0, 22.5) - this.E(0, 67.5) + this.E(45, 22.5) + this.E(45, 67.5); }
  qber() { return this.keyLen ? this.keyErr / this.keyLen : 0; }
}

// Analytic expectations (for checking the Monte Carlo and drawing the prediction line).
export function expectedS(f, p = 0) { return (2 * Math.SQRT2 * (1 - f) + Math.SQRT2 * f) * (1 - p); }
export function expectedQBER(f, p = 0) {
  // Intercepted pairs with matched bases: E = ½ → P(error) = ¼. Noise adds p/2 on the rest.
  const e = 0.25 * f; return e + (p / 2) * (1 - 2 * e);
}

export function runBatch(n, opts, rng) {
  const s = new E91Stats();
  for (let i = 0; i < n; i++) { const [a, b] = randomSettings(rng); s.add(samplePair(a, b, opts, rng)); }
  return s;
}
