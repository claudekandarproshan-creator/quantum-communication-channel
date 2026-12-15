// Batch runner: repeats the E91 simulation over Eve intercept fractions and noise levels,
// writes raw per-run results and a summary. Run:  node part2-e91-eavesdrop/simulate.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runBatch, mulberry32, expectedS, expectedQBER } from './e91.js';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, 'results');
mkdirSync(out, { recursive: true });

const PAIRS = 50000, RUNS = 20, BASE_SEED = 20261215;
const FRACTIONS = [0, 0.1, 0.25, 0.5, 0.586, 0.75, 1];
const NOISES = [0, 0.05, 0.1];

const rows = ['eve_fraction,noise,run,seed,pairs,chsh_S,sifted_key_len,key_errors,qber,intercepted'];
const summary = [];
let seedN = 0;
for (const p of NOISES) for (const f of FRACTIONS) {
  const Ss = [], Qs = [], Ks = [];
  for (let r = 0; r < RUNS; r++) {
    const seed = BASE_SEED + seedN++;
    const s = runBatch(PAIRS, { eveFraction: f, noise: p }, mulberry32(seed));
    Ss.push(s.S()); Qs.push(s.qber()); Ks.push(s.keyLen);
    rows.push([f, p, r, seed, PAIRS, s.S().toFixed(5), s.keyLen, s.keyErr, s.qber().toFixed(5), s.intercepted].join(','));
  }
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
  summary.push({
    eve_fraction: f, noise: p, runs: RUNS, pairs_per_run: PAIRS,
    S_mean: +mean(Ss).toFixed(4), S_sd: +sd(Ss).toFixed(4), S_expected: +expectedS(f, p).toFixed(4),
    qber_mean: +mean(Qs).toFixed(4), qber_sd: +sd(Qs).toFixed(4), qber_expected: +expectedQBER(f, p).toFixed(4),
    sifted_key_mean: Math.round(mean(Ks)),
    bell_violated: mean(Ss) > 2,
  });
}
writeFileSync(join(out, 'e91_runs.csv'), rows.join('\n') + '\n');
writeFileSync(join(out, 'e91_summary.json'), JSON.stringify({
  simulator: 'Custom JS Monte Carlo (e91.js), seeded mulberry32 PRNG',
  type: 'SIMULATION (idealised); not a hardware experiment',
  generated: new Date().toISOString(), base_seed: BASE_SEED, results: summary,
}, null, 2) + '\n');
console.table(summary.map(r => ({ f: r.eve_fraction, p: r.noise, S: `${r.S_mean}±${r.S_sd} (exp ${r.S_expected})`, QBER: `${r.qber_mean} (exp ${r.qber_expected})`, key: r.sifted_key_mean, bell: r.bell_violated })));
