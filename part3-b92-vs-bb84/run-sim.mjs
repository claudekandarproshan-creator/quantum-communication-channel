// Batch runner: reproduces the numbers shown in the 3D page and saves raw results.
// Usage: node run-sim.mjs [photonsPerRun=2000] [repeats=50]
import { runBB84, runB92, repeat, mulberry32 } from './qkd-sim.js';
import { writeFileSync, mkdirSync } from 'node:fs';

const N = Number(process.argv[2] ?? 2000);
const REPS = Number(process.argv[3] ?? 50);
const scenarios = [
  { name: 'ideal', eve: 0, noise: 0 },
  { name: 'noise-5pct', eve: 0, noise: 0.05 },
  { name: 'eve-full', eve: 1, noise: 0 },
  { name: 'eve-full+noise-5pct', eve: 1, noise: 0.05 },
];
const noiseSweep = [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.15, 0.2];

mkdirSync('results', { recursive: true });
const summary = { generated: new Date().toISOString(), type: 'SIMULATION', photonsPerRun: N, repeats: REPS, scenarios: [], noiseSweep: [] };
const pct = (x) => (100 * x.mean).toFixed(2) + ' ± ' + (100 * x.sd).toFixed(2) + ' %';
console.log(`SIMULATION · ${N} photons/run · ${REPS} repeats (seeds 1..${REPS})\n`);
console.log('scenario'.padEnd(22), 'protocol', 'kept-rate'.padEnd(18), 'QBER');
for (const s of scenarios) {
  for (const [p, fn] of [['BB84', runBB84], ['B92', runB92]]) {
    const r = repeat(fn, N, { eve: s.eve, noise: s.noise }, REPS, 1);
    summary.scenarios.push({ scenario: s.name, protocol: p, eve: s.eve, noise: s.noise, keepRate: r.keepRate, qber: r.qber, keptBits: r.kept, perRun: r.rows });
    console.log(s.name.padEnd(22), p.padEnd(8), pct(r.keepRate).padEnd(18), pct(r.qber));
  }
}
for (const noise of noiseSweep) {
  for (const [p, fn] of [['BB84', runBB84], ['B92', runB92]]) {
    const r = repeat(fn, N, { eve: 0, noise }, REPS, 1);
    summary.noiseSweep.push({ protocol: p, noise, keepRate: r.keepRate, qber: r.qber });
  }
}
writeFileSync('results/summary.json', JSON.stringify(summary, null, 2));

// Raw per-photon log of one run per protocol/scenario (seed 1), as CSV.
for (const s of scenarios) {
  for (const [p, fn] of [['BB84', runBB84], ['B92', runB92]]) {
    const res = fn(N, { eve: s.eve, noise: s.noise }, mulberry32(1));
    const cols = Object.keys(res.rounds[0]);
    const csv = [cols.join(',')].concat(res.rounds.map((r) => cols.map((c) => r[c] ?? '').join(','))).join('\n');
    writeFileSync(`results/raw-${p}-${s.name}-seed1.csv`, csv + '\n');
  }
}
console.log('\nSaved results/summary.json and results/raw-*.csv');
