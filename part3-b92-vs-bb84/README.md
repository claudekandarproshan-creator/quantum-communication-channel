# Part 3 · B92 vs BB84 (3D simulation)

A 3D animated comparison of the **BB84** and **B92** prepare-and-measure QKD protocols, built with Three.js and styled to match the reference videos (checkpoint titles, `SIMULATION` tag, subtitles).

**This is a simulation, not a hardware experiment.** All numbers come from `qkd-sim.js`, a seeded Monte-Carlo model.

## Run it

The page loads ES modules, so serve the folder over HTTP (opening the file directly will not work):

```bash
cd part3-b92-vs-bb84
python3 -m http.server 8000
# open http://localhost:8000/
```

Controls: ◀ ▶ (or arrow keys) to jump checkpoints, space to pause, speed button (1× / 2× / 0.5×).
URL options: `?cp=4` start at checkpoint 4, `?speed=2`, `?autoplay=0`.

## Storyboard

| # | Checkpoint | What happens |
|---|---|---|
| 01 | Two protocols, one goal | Two parallel lanes: BB84 (4 states, 2 bases) in front, B92 (2 non-orthogonal states) behind. |
| 02 | BB84 · sifting | Photons fly one by one; Bob's random basis; matching bases kept, others discarded. Then 2,000 photons fast-forward (≈50% kept). |
| 03 | B92 · conclusive or not | Bob keeps only outcomes impossible for one state (`?` tiles = inconclusive). ≈25% kept. |
| 04 | Enter Eve | Eve does intercept-resend in both lanes at once. QBER ≈25% (BB84) vs ≈33% (B92); B92's keep rate rises to ≈37.5%. |
| 05 | Noise is not Eve | Eve leaves, 5% channel bit-flip noise: QBER ≈5% (BB84) vs ≈9% (B92). Separates noise from eavesdropping. |
| 06 | Side by side | Table of mean ± sd over 50 runs × 2,000 photons, with sliders to re-run (Eve %, noise %, photons) and a raw-results download. |

## Model and assumptions

- Single photons, polarisation encoding; ideal source and detectors; no loss, no multi-photon pulses.
- Born rule: a photon at angle θ measured in basis b gives outcome b with probability cos²(θ − b), else b + 90°.
- **BB84**: bit 0/1 → 0°/90° in `+` or 45°/135° in `×`. Keep rounds where bases match.
- **B92**: bit 0 → 0° (H), bit 1 → 45° (D). Bob picks `+` or `×` at random. In `+`, outcome V (90°) rules out H → bit 1. In `×`, outcome A (135°) rules out D → bit 0. All other outcomes are inconclusive and discarded.
- **Eve**: full intercept-resend with probability `eve` per photon; random basis `+`/`×`; resends the state she observed. Acts before channel noise.
- **Noise**: with probability `p` the photon is flipped to its orthogonal state (bit-flip channel).
- QBER is computed over all kept bits (a real run would sacrifice a random sample).
- Not modelled: unambiguous-state-discrimination attacks on lossy B92 links, finite-key effects, error correction / privacy amplification.

Ideal-model expectations (the simulation reproduces them): BB84 keep 50%, QBER with Eve 25%; B92 keep 25%, with Eve keep 37.5% and QBER 1/3.

## Reproduce the numbers

```bash
node run-sim.mjs 2000 50   # photons per run, repeats
```

Writes `results/summary.json` (mean/sd per scenario + per-run rows + a noise sweep 0–20%) and `results/raw-<protocol>-<scenario>-seed1.csv` (one row per photon: bit, bases, Eve basis, noise flip, outcome, kept, error). Seeds are fixed (1..N) so runs are repeatable.

Result of `node run-sim.mjs 2000 50`:

| Scenario | BB84 keep | BB84 QBER | B92 keep | B92 QBER |
|---|---|---|---|---|
| Ideal | 49.7 ± 1.1% | 0.0% | 24.8 ± 0.9% | 0.0% |
| Noise 5% | 49.9 ± 1.3% | 5.3 ± 0.8% | 27.4 ± 0.9% | 9.2 ± 1.1% |
| Eve 100% | 49.7 ± 1.1% | 25.1 ± 1.4% | 37.7 ± 1.0% | 33.3 ± 1.5% |
| Eve + noise 5% | 49.9 ± 1.1% | 27.8 ± 1.5% | 38.7 ± 1.2% | 35.7 ± 1.5% |

## Chaining with parts 1 and 2

When the last checkpoint ends the page fires
`window.parent.postMessage({ type: 'qkd-scene-complete', scene: 'part3' }, '*')`
and a `qkd-scene-complete` DOM event, so a parent page can play the three parts in sequence in an iframe.

Three.js r170 is vendored in `vendor/` (MIT, see `vendor/THREE-LICENSE`), so the page works offline.
