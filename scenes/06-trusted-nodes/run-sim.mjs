// node run-sim.mjs  -> results/summary.json (the numbers the scene displays)
import { bb84, e91, xor4, POLICY } from './sim.js';
import { writeFileSync, mkdirSync } from 'fs';
const ar = bb84({ n: 2000, seed: 61 }), rbEve = bb84({ n: 2000, f: 1, seed: 62 }), rb = e91({ n: 6000, seed: 63 });
const strip = o => { const { rounds, ...s } = o; return s; };
const relay = { Ks: '1011', Kar: '0110', Krb: '1100' };
relay.step1 = xor4(relay.Ks, relay.Kar); relay.step2 = xor4(relay.step1, relay.Kar);
relay.step3 = xor4(relay.step2, relay.Krb); relay.step4 = xor4(relay.step3, relay.Krb);
const out = { note: 'Ideal-device simulation, seeded. Not hardware.', policy: POLICY,
  hopAR_BB84: strip(ar), hopRB_attempt1_BB84_eve100: strip(rbEve), hopRB_attempt2_E91: rb, relay4bit: relay };
mkdirSync('results', { recursive: true }); writeFileSync('results/summary.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
