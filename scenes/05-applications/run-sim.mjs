// node scenes/05-applications/run-sim.mjs  → writes results/ (raw runs CSV + summary JSON)
import { writeFileSync, mkdirSync } from 'node:fs';
import { oneTimePadRun, aesGcmRun, QBER_THRESHOLD, SAMPLE_BITS, MESSAGE } from './sim.js';

const dir = new URL('./results/', import.meta.url);
mkdirSync(dir, { recursive: true });
const EVE = [0, 0.25, 0.5, 0.75, 1];
const NOISE = [0, 0.02, 0.05];
const SEEDS = Array.from({ length: 20 }, (_, i) => 1000 + i);
const rows = ['seed,eve_fraction,noise,photons_sent,sample_qber,full_key_qber,bob_bit_errors,bob_chars_ok,eve_chars_ok,n_chars,qber_check,aes_gcm_tag_ok'];
const summary = [];
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(mean(a.map((x) => (x - m) ** 2))); };
for (const eve of EVE) for (const noise of NOISE) {
  const r = [];
  for (const seed of SEEDS) {
    const o = oneTimePadRun({ seed, eve, noise });
    const g = await aesGcmRun(o);
    rows.push([seed, eve, noise, o.key.sentPhotons, o.key.sampleQBER.toFixed(4), o.key.fullQBER.toFixed(4), o.bitErrBob,
      o.bobCharsOK, o.eveCharsOK, o.nChars, o.delivered ? 'pass' : 'abort', g.ok].join(','));
    r.push({ q: o.key.fullQBER, bob: o.bobCharsOK / o.nChars, eveC: o.eveCharsOK / o.nChars, pass: o.delivered, gcm: g.ok });
  }
  summary.push({
    eve, noise, runs: r.length,
    expected_qber: +((eve / 4) * (1 - noise) + (1 - eve / 4) * noise).toFixed(4), // e(1-p)+(1-e)p, e=f/4
    qber_mean: +mean(r.map((x) => x.q)).toFixed(4), qber_sd: +sd(r.map((x) => x.q)).toFixed(4),
    bob_char_match_mean: +mean(r.map((x) => x.bob)).toFixed(4),
    eve_char_match_mean: +mean(r.map((x) => x.eveC)).toFixed(4),
    qber_check_pass_rate: mean(r.map((x) => (x.pass ? 1 : 0))),
    aes_gcm_tag_ok_rate: mean(r.map((x) => (x.gcm ? 1 : 0))),
  });
}
writeFileSync(new URL('app_runs.csv', dir), rows.join('\n') + '\n');
writeFileSync(new URL('app_summary.json', dir), JSON.stringify({
  type: 'SIMULATION (idealised BB84 key + one-time pad / AES-GCM-128)', message: MESSAGE,
  message_bits: MESSAGE.length * 8, qber_sample_bits: SAMPLE_BITS, qber_abort_threshold: QBER_THRESHOLD,
  seeds: SEEDS, node: process.version, summary,
}, null, 2));
console.table(summary);
