# Checkpoint 06 · Trusted quantum nodes (simulation)

A self-contained Three.js scene (no CDN, vendored three r170) that shows a **trusted-node QKD network** as the application of everything before it: QRNG, BB84, E91, QBER checks, and AES-GCM.

**Story.** Alice (Exam Cell, VIT Chennai) must get the exam answer key to Bob (Examination Centre). One fibre is too long, so a trusted university **Relay R** joins two QKD hops:

| Beat | t (s) | What happens | Number shown |
|---|---|---|---|
| Intro | 0–21 | Campuses, long fibre loses photons, relay rises | – |
| Hop A–R | 22–35 | BB84, sifting, sample QBER, PASS | 2000 rounds, 992 sifted, QBER 0.0% → K_AR = 0110 |
| Hop R–B try 1 | 35–47.6 | Eve taps the fibre (intercept-resend 100%) → ABORT | sample QBER 22.4% (theory 25%) > 11% policy |
| Hop R–B try 2 | 47.6–57.6 | E91 pair source, Bell test, PASS | S = 2.76 (ideal 2.83) → K_RB = 1100 |
| QRNG | 57.6–63.6 | H\|0⟩ measured 4× | K_S = 1011 |
| Step 1 | 63.6–71.4 | Alice: 1011 ⊕ 0110 = **1101** on the public channel | |
| Step 2 | 71.4–78 | Relay: 1101 ⊕ 0110 = **1011** (key in the clear) | |
| Pause | 78–90 | "Who can read the session key right now?" → **Relay R**, vault seals | click an answer to reveal early |
| Step 3 | 90.4–96.6 | Relay: 1011 ⊕ 1100 = **0111**; Eve copies it, learns nothing | |
| Step 4 | 96.6–103.6 | Bob: 0111 ⊕ 1100 = **1011** ✓ | |
| AES-GCM | 103.6–119 | Real WebCrypto AES-GCM (128-bit key, random 96-bit nonce); Bob decrypts; 1-bit tamper → tag fails | three delivery outcomes |
| Recap | 119–132 | What each piece did + assumptions | |

## Run
Serve the folder over http (ES modules + WebCrypto need it): `python3 -m http.server 8806` → open `http://localhost:8806/`.

- `?autoplay=1` starts immediately. `?next=<url>` shows a Next button at the end.
- Posts `{type:'qkd-scene-complete', scene:'06'}` to `window.parent` at the end. Listens for `{type:'qkd-replay'}` (restart), `{type:'qkd-scene-play'}`, `{type:'qkd-pause'}`.
- Controls: space = pause, ← / → = 10 s, R = replay, click the progress bar to seek.
- `?record=1` + `window.__renderAt(t)` renders any frame deterministically (seeded nonce in this mode only) for MP4 export.
- `node run-sim.mjs` regenerates `results/summary.json`, the exact numbers the scene displays.

## Assumptions (shown in the scene)
Ideal devices, simulation only. Authenticated classical channel and a physically secure relay are assumed. Error reconciliation, privacy amplification and finite-key bounds are omitted. The 4-bit keys are the teaching walkthrough; the real run uses a 128-bit K_S and needs ≥128 undisclosed key bits per hop. The AES key here is a replayable teaching key for the mock paper only.

## Voiceover script
The on-screen captions are the voiceover, line for line, in `CAPTIONS` in `main.js` (start/end seconds included).

## Team roles and QA
Built as a small team: 3D (campuses, relay vault, Eve drone, "Before the Bit" hall look with monoliths and wireframe shards), animation (time-based beats, camera path, XOR panels, question pause) and a separate QA reviewer pass. QA criteria: XOR chain exact; BB84 Eve QBER ≈ 25%; E91 S > 2; AES-GCM decrypts and rejects tampering; no console errors; no HUD overlap of key text. QA findings (wording around B92/abort, S display, label clipping, pause clutter, AES panel placement, bloom) were fixed.
