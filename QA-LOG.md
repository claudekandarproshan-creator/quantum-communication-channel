# QA log

Run with `node tools/qa/player-e2e.mjs` (headless Chromium, swiftshader WebGL) plus a separate QA-reviewer pass that hammered the controls.

## 2026-12-15 12:15 IST: player + current scenes on main

| Module | Source used | Result | Notes |
|---|---|---|---|
| Player shell (order, Forward/Back/Replay, end stops, no picker) | player/ | PASS | 19/19 checks; order log 0,1,2,3,4,5,6,7,6,5 |
| Door/portal transition | player/ | PASS | Gate, tunnel and portal-open reveal on every move |
| Captions | player/story.js | PASS | No scripts/ files yet, built-in narration used |
| Auto-advance on `qkd-scene-complete` | player/ | PASS | 3 s countdown; cancelled by Back/Replay |
| 00 Intro | placeholder | PENDING | Real scene not on main yet |
| 01 BB84 with Eve | placeholder | PENDING | Real scene not on main yet |
| 02 B92 | part3-b92-vs-bb84 (fallback) | PASS | Loads, no console errors |
| 03 E91 | part2-e91-eavesdrop (fallback) | PASS | Loads, no console errors |
| 04 Entanglement | part1-entanglement (fallback) | PASS | Loads, no console errors; Earth–Moon version pending |
| 05 Applications | placeholder | PENDING | Real scene not on main yet |
| 06 Trusted nodes | placeholder | PENDING | Real scene not on main yet |
| 07 QRNG | scenes/07-qrng (cp6 sandbox dist) | PASS | Loads, no console errors; last checkpoint so no completion signal needed |

## Fixed after the QA-reviewer pass
1. A stale Replay load could restart captions 8 s later on another checkpoint → navigation token.
2. Going Back to a finished checkpoint never auto-advanced again → completion reset on each visit.
3. Auto button off-screen at 390 px wide → controls wrap.
4. Captions covered the HUD on phones → raised on narrow screens.

## 2026-12-15 13:05 IST: final site assembled

| Module | Source | Result |
|---|---|---|
| 00 Intro (Alice, Bob, Eve, key → bits → photons) | scenes/00-intro | PASS, no console errors |
| 01 BB84 + Eve intercept-resend (8-round 11001, QBER over 10,000 rounds) | scenes/01-bb84-eve | PASS, sifted key 11001, no console errors |
| 02 B92 vs BB84, 03 E91 | part3 / part2 | PASS |
| 04 Earth–Moon, 05 Applications, 06 Trusted nodes, 07 QRNG | scenes/04–07 | PASS |
| Drag-orbit, pinch/wheel zoom, double-tap reset on every Three.js scene | scenes/_common/userview.js | PASS (zoom/yaw/pitch verified headless) |
| Player e2e | tools/qa/player-e2e.mjs | 19/19 |

## 2026-12-15 round 2
- Player: Pause (P) and ∑ Math panel (M) added; pause verified on 00 (native) and 02 (frame freeze).
- New engine scenes 02-b92 and 03-e91 replace the older fallbacks; 00 and 01 upgraded (bloom, floating glass shapes, characters). Zero console errors; player e2e passes.
- Alice/Bob models: put files in scenes/assets/ and list them in scenes/assets/models.json ({"alice":"alice.glb","bob":"bob.glb"}).

## 2026-12-15 round 3
Fixes: single caption layer (scenes own their captions, CC toggles them), one logo, gentle tunnel glide-out, director camera (free look eases back to story camera after 8 s or via the pill) on every 3D checkpoint, pan/zoom pivot fixed (04), VIT Chennai, no voice-over and no play gates, QRNG labelled 07, Home page after the last checkpoint, looping backing track with ♪ Music toggle, taller Alice/Bob. Player e2e 19/19; full forward walk + Home pick: no console errors.
