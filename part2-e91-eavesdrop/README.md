# Checkpoint 02 · Listening in on entanglement (E91 eavesdropping)

**Type: SIMULATION (idealised).** Not a hardware experiment and not an optical analogy run on real equipment.

A 3D Three.js scene, styled after the reference checkpoint videos, that shows:

1. An entangled-pair source sending one photon to Alice and one to Bob (the blue dotted thread is the entanglement link).
2. Aligned analysers giving matching results.
3. Random analyser angles: matching angles make key bits, the rest feed a CHSH Bell test. S settles near 2√2 ≈ 2.83.
4. Eve doing intercept-resend on Bob's arm. Each measurement snaps the thread; Bob receives an ordinary photon.
5. Re-running the test: S falls to ≈ 1.41 (below the no-entanglement limit of 2) and QBER rises to ≈ 25%. Key discarded.
6. "Your turn": sliders for Eve's intercept fraction and for channel noise, with live and expected S / QBER.

## Run it

Static files only, Three.js is vendored (no CDN, works offline). Serve the repo root and open the folder:

```
python3 -m http.server 8000
# open http://localhost:8000/part2-e91-eavesdrop/            (press Play)
# or   http://localhost:8000/part2-e91-eavesdrop/?autoplay=1
```

Keys/buttons: Space pause, Restart, "Skip to try it". Runtime ≈ 99 s, then stays interactive.

**Chaining with the other parts:** supports `?autoplay=1`; when the story ends it calls
`window.parent.postMessage({type:'qkd-scene-complete', scene:'part2'}, '*')`. It also starts on a
`{type:'qkd-scene-play'}` message. `?speed=2` plays faster. `?next=<url>` shows a "Next" button at the end (it does not auto-advance, so the interactive part stays usable).

## Assumptions and simplifications

- Source emits |Φ+⟩ = (|HH⟩+|VV⟩)/√2, one pair at a time. Perfect detectors: no loss, dark counts or multi-pair events.
- Analyser outcome ±1; for |Φ+⟩, E(a,b) = cos 2(a−b).
- Ekert's original angle sets: Alice {0°, 22.5°, 45°}, Bob {22.5°, 45°, 67.5°}, chosen uniformly and independently.
  Key from matching pairs (22.5/22.5, 45/45). CHSH from a ∈ {0°, 45°}, b ∈ {22.5°, 67.5°}:
  S = E(0,22.5) − E(0,67.5) + E(45,22.5) + E(45,67.5).
- Eve: intercept-resend on Bob's arm, measuring at a uniformly random angle in [0°,180°) and resending the state she saw. Intercept fraction f.
- Channel noise kept separate from Eve: depolarising with probability p on Bob's arm (result replaced by a fair coin).
- Expected values: S = (2√2(1−f) + √2·f)(1−p); QBER = f/4 + (p/2)(1 − f/2). Bell test fails (S ≤ 2) at f ≳ 0.586 with no noise.
- In the animation, the visible photons are a sample; extra pairs are simulated in the background (same model) so the
  statistics converge on screen. The "pairs measured" counter includes both.

## Raw results (repeatable)

`node part2-e91-eavesdrop/simulate.mjs` runs 20 seeded runs × 50,000 pairs for each f ∈ {0, 0.1, 0.25, 0.5, 0.586, 0.75, 1}
and p ∈ {0, 0.05, 0.1}, and writes:

- `results/e91_runs.csv`: every run (seed, S, sifted key length, key errors, QBER, intercepted count)
- `results/e91_summary.json`: mean ± sd against the analytic expectation

Selected results (p = 0):

| Eve intercepts | S (mean ± sd) | expected S | QBER | Bell test |
|---|---|---|---|---|
| 0% | 2.834 ± 0.019 | 2.828 | 0.0% | passes |
| 25% | 2.475 ± 0.022 | 2.475 | 6.3% | passes |
| 50% | 2.124 ± 0.021 | 2.121 | 12.5% | passes |
| 75% | 1.768 ± 0.025 | 1.768 | 18.7% | fails |
| 100% | 1.411 ± 0.031 | 1.414 | 25.0% | fails |

Simulator: custom JavaScript Monte Carlo (`e91.js`), seeded mulberry32 PRNG. Three.js r170 (MIT, `vendor/THREE-LICENSE`).
