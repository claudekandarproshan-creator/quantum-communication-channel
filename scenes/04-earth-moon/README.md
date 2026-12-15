# Checkpoint 04 · Entangled from Earth to the Moon (3D simulation)

Self-contained Three.js scene (vendored three r170, fonts; no CDN). ~112 s scripted timeline.

**Status: simulation.** Ideal, lossless |Φ⁺⟩ pairs. Seeded pseudo-random numbers stand in for quantum randomness.
Earth and Moon are drawn to size relative to each other; the distance between them is drawn 2× shorter so both fit on screen.
Earth's surface texture is procedural (not a map).

## Run
```bash
python3 -m http.server 8000          # from the repo root
# open http://localhost:8000/scenes/04-earth-moon/
```
Keys: `Space` pause · `←/→` seek 5 s · `R` replay · click the bar to jump.

## Scene contract
| | |
|---|---|
| `?autoplay=1` | plays straight away (no click needed; no audio) and, with `&next=<url>`, moves on 2.5 s after the end |
| `postMessage({type:'qkd-replay'})` | restart from 0 (also `qkd-pause`, `qkd-play`) |
| on finish | posts `{type:'qkd-scene-complete', scene:'04'}` to `window.parent` |
| `?record=1` | frame-by-frame mode: `await window.__ready; window.__renderAt(t)` |
| `?seed=405` | trial data seed (default 405); raw trial data in `window.__data` |

## Physics shown (and what is NOT claimed)
- Each side alone: 0/1 at 50/50. P(same) = cos²(θA − θB). Sampling: Alice's bit is a fair coin; Bob's photon is then polarised at θA + 90°·a.
- Earth–Moon 384,400 km; light time 384,400 / 299,792.458 = **1.282 s**. In the real-time part a photon's flight takes exactly 1.28 scene seconds.
- Results match with no delay, **but no information travels faster than light**: Bob's own bits stay 50/50 whatever Alice does. They only see the match after comparing over radio (1.28 s each way, shown).
- Orientation choice: each round both pick 0° or 45° at random and announce it afterwards; matched rounds become key.
- Eve (intercept-resend in a random 0°/45° basis) breaks the pair: matched-round QBER → 25 % in theory (seed 405: 7/28 = 25 % by the end). Monogamy of entanglement: a maximally entangled A–B pair cannot also be correlated with Eve. CHSH: S = 2√2 ≈ 2.83 without Eve; any measure-and-resend attack gives S ≤ 2 (quoted, not simulated here; see part 2 for the simulated CHSH test).

## Look
House style follows the checkpoint 6 reference (Rajdhani HUD, white tag chips, glass panels, dark mirror hall with monoliths and drifting wireframe shards). New models vs part 1: Bloch-sphere qubits with probability clouds and state arrows, three-gimbal SPDC source, procedural Earth (clouds + atmosphere) and cratered Moon, ground station with fibre delay coil, Moon lander base with dish, Eve's intercept satellite.

## Voice-over script (captions on screen, same text)
| time | line |
|---|---|
| 5.4–9.8 s | Alice and Bob start in one lab. A source makes two qubits at the same instant. |
| 9.8–14.6 s | They are entangled: the pair shares one quantum state. Neither qubit has an answer of its own yet. |
| 14.6–19.4 s | Alice measures hers. The result is random: 0. Bob's qubit looks exactly as before to him. |
| 19.4–23.2 s | Bob measures in the same direction. He also gets 0. Not by luck: the pair behaves as one object. |
| 23.2–28.2 s | Again and again: every result is a coin toss, yet the two always match. |
| 28.6–33.8 s | Now the big test. Alice stays on Earth. Bob's qubit goes to the Moon. |
| 33.8–38.6 s | One photon of each pair flies 384,400 km to Bob's Moon base. |
| 38.6–43.4 s | Even light needs 1.28 seconds for this trip. Here it is slowed down so we can follow it. |
| 44.0–49.0 s | Now in real time. Alice measures on Earth, Bob on the Moon, at the same moment. |
| 49.0–54.0 s | Their results still match, every time, with no delay, 384,400 km apart. |
| 54.0–58.4 s | A signal from Alice could not even reach the Moon in that time. So is this faster than light? |
| 58.4–63.2 s | No. Bob's bits alone are a 50/50 coin toss. He can't read anything from them; no message is sent. |
| 63.2–70.6 s | They only see the match when they compare notes over radio, and radio waves take 1.28 seconds each way. |
| 71.2–76.4 s | Now they make it secret. Each round both pick a random orientation, 0° or 45°, and say which only afterwards. |
| 76.4–81.4 s | When the orientations match they keep the bit: a shared key. When they differ, the bit is dropped. |
| 81.4–86.6 s | An outsider never knows which orientation the next photon will be measured in. |
| 87.0–92.2 s | Eve parks a satellite on the beam. To learn a bit she must catch Bob's photon and measure it. |
| 92.2–97.4 s | But entanglement is monogamous. It can't be shared with a third party; measuring breaks the pair. |
| 97.4–102.6 s | Errors appear in the matched rounds (theory: 25%). Alice and Bob see them and abort before any key is used. |
