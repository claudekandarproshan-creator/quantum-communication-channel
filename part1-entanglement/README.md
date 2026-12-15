# Part 1 · Entanglement explainer (3D simulation)

A scripted, ~2 minute Three.js animation that explains entanglement before the E91 / eavesdropping and B92 vs BB84 parts.

**Status: simulation.** Ideal Bell state, no loss, no noise. Seeded pseudo-random numbers stand in for quantum randomness. The Earth is stylised, not a map.

## Run it

Any static server from the repo root works (ES modules need http, not `file://`):

```bash
python3 -m http.server 8000
# open http://localhost:8000/part1-entanglement/
```

Everything is vendored (Three.js r170, fonts), so it runs offline.

Keys: `Space` pause · `←/→` seek 5 s · `R` restart · click the progress bar to jump.

URL options:

| param | effect |
|---|---|
| `?t=40` | start at 40 s |
| `?seed=7` | different random trial data (default 2026) |
| `?autoplay=1&next=../part2-.../index.html` | go to the next part when finished |
| `?record=1` | frame-by-frame mode for video export (`window.__renderAt(t)`) |

When the scene ends it posts `{type: 'qkd-scene-complete', scene: 'part1'}` to `window.parent`, so a root page can chain all parts.

## Flow (timestamps)

| time | what you see |
|---|---|
| 0–14 s | Title. A source on an optical bench emits two qubits; a glowing thread marks the shared state. |
| 14–32 s | Each qubit alone is a 50/50 "cloud". Alice measures (random: 1). Bob's qubit looks unchanged to him. Bob measures the same direction: also 1. |
| 32–41 s | Fresh pairs: every result random, agreement 100 %. Live tally of bits. |
| 44–66 s | Alice rotates her analyser 0°→90°, Bob fixed. Agreement follows cos²θ (live chart of simulated pairs vs theory); Bob's own bits stay 50/50, so nothing is signalled. |
| 66–77 s | The pair is pulled apart along the bench while the camera zooms out. |
| 77–105 s | Satellite source and two ground stations 1,203 km apart (scale of the Micius 2017 experiment, Yin et al., Science 356, 1140). Same direction: 100 % agreement; Alice at 60°: ~25 % = cos²60°. |
| 106–119 s | Split screen: near pair and far pair in parallel, same statistics. |
| 119–128 s | Outro, hands over to the eavesdropping part. |

## Physics model and assumptions

- State |Φ⁺⟩ = (|00⟩ + |11⟩)/√2, measured with linear analysers at angles θA, θB.
- Each outcome alone: P(1) = ½. Joint: P(same) = cos²(θA − θB). This is the exact quantum prediction for this state.
- Bob's marginal never depends on θA: the demo shows correlation, not signalling. Correlations are only visible after comparing results over a classical channel.
- Ideal: no photon loss, no detector noise, no QBER. Real links (like Micius) lose most photons and have errors.
- Distances on the Earth view are to scale (Earth radius, 1,203 km, ~500 km orbit); satellite and station sizes are not.
- Trial data is generated from seed 2026 and exposed as `window.__data` in the browser console.

## Files

- `index.html`, `style.css`: HUD (captions, panels, labels)
- `main.js`: scenes, timeline, simulation
- `vendor/three/`: Three.js r170 (MIT) and the post-processing add-ons used
- `fonts/`: Inter and JetBrains Mono (OFL)
