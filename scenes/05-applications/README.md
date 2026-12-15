# Checkpoint 05 · Applications: sending the answer key

**Type: SIMULATION (idealised).** BB84 key generation is a seeded Monte Carlo; the encryption is real: a one-time pad (XOR) and
standard AES-GCM-128 via WebCrypto with a fresh 96-bit nonce per encryption. Mock payload only.

Alice (Exam Cell, VIT Chennai) sends the answer key to Bob (Examination Centre) using a key grown with BB84.

| Beat | Time (s) | What is shown |
|---|---|---|
| Title | 0–6 | "Locking the answer key" |
| Run 1 · key | 6–16 | Photons fly through the quantum channel; 64 sifted bits are disclosed for the QBER check (0/64) and discarded |
| Run 1 · encrypt | 16–27 | Answer key → 8 bits per character; bitstream panel shows M ⊕ K = C live |
| Run 1 · send | 27–39 | Ciphertext cubes cross the public channel; Bob XORs with his key → 53/53 characters; Eve's best read is noise; AES-GCM tag verified |
| Run 2 · Eve | 39–55 | Eve's drone intercepts and resends every photon; tube turns red; sample QBER climbs to 28.1% (18/64) |
| Run 2 · "what if" | 55–68 | If Bob decrypted anyway: 104/424 key bits wrong (24.5%) → only 13/53 characters intact; Eve reads 3/53 |
| Run 2 · abort | 68–80 | QBER > 11% → key discarded, nothing sent; AES-GCM with Bob's key fails the tag check → 0 characters released |
| Summary | 80–96 | Clean vs Eve table plus a sweep: Bob's characters recovered vs Eve's intercept fraction (20 seeds each) |

All numbers on screen are computed at load from `sim.js` (seed 2026 by default, `?seed=N` to change).

## Run

```
python3 -m http.server 8000          # from the repo root
open http://localhost:8000/scenes/05-applications/            (press Play)
     http://localhost:8000/scenes/05-applications/?autoplay=1
```

Controls: ◀ BACK / NEXT ▶ step between beats, PAUSE, REPLAY (also Space, ← and →). `?speed=2` plays faster.

**Scene contract:** `?autoplay=1`; listens for `postMessage({type:'qkd-replay'})` (restart) and `{type:'qkd-scene-play'}`;
posts `{type:'qkd-scene-complete', scene:'05'}` to `window.parent` at the end (96 s at speed 1).
`?record=1` + `await window.__renderAt(t)` renders any frame deterministically for video export.

## Reproduce the numbers

`node scenes/05-applications/run-sim.mjs` → `results/app_runs.csv` (every run) and `results/app_summary.json`
(eve ∈ {0, 25, 50, 75, 100}%, noise ∈ {0, 2, 5}%, seeds 1000–1019).

| Eve intercepts | QBER (mean) | expected f/4 | Bob chars recovered (OTP) | QBER check passes | AES-GCM tag OK |
|---|---|---|---|---|---|
| 0% | 0.0% | 0% | 100% | 100% | 100% |
| 25% | 6.1% | 6.25% | 59.4% | 95% | 0% |
| 50% | 12.4% | 12.5% | 35.1% | 60% | 0% |
| 75% | 18.5% | 18.75% | 18.0% | 5% | 0% |
| 100% | 25.3% | 25% | 10.3% | 0% | 0% |

Expected character survival with bit error rate e is (1−e)^8, e.g. 0.75^8 ≈ 10% at full interception.

## Assumptions and simplifications

- BB84 with uniform random bits/bases, perfect source and detectors. Eve: intercept-resend in a random basis on fraction f.
  Optional readout noise p flips Bob's bit independently (kept separate from Eve).
- QBER check: first 64 sifted bits are disclosed and removed; abort if sample QBER > 11%.
- Authenticated classical channel assumed. **Error correction and privacy amplification are omitted**, which is why even
  2% noise garbles a raw one-time pad and breaks the AES-GCM tag. A real system would reconcile first.
- Eve's "best read" decrypts the ciphertext with her own measurement record as a key guess (random guess where she did not intercept).
- Three.js r170 vendored (MIT, `vendor/THREE-LICENSE`), including the bloom post-processing modules.

## Voiceover (matches on-screen captions)

1. Alice and Bob already share a secret key, grown photon by photon with BB84. They sacrifice 64 key bits to check for errors: 0 wrong. The channel is clean.
2. Alice turns the answer key into bits: 8 bits for every character. Each message bit is XOR-ed with one fresh key bit. That is a one-time pad.
3. The ciphertext can travel over any ordinary channel. Eve can copy it, but without the key it is noise. Bob XORs with his identical key, and every character comes back exactly.
4. Run 2. Same message, same seed, but this time Eve taps the quantum channel. She measures every photon in a random basis and resends what she saw. Half the time she guesses the wrong basis, and she flips about a quarter of Bob's key bits.
5. Suppose Bob ignored the warning and decrypted anyway. Every wrong key bit flips one message bit. Most characters come out garbled, and Eve still cannot read it either.
6. He never has to guess. The 64-bit sample shows the error rate is far above the 11% abort line. So the key is thrown away and nothing is sent. With AES-GCM, a wrong key fails the tag check and releases zero characters.
7. Quantum key distribution does not stop Eve from listening. It makes her listening visible, before the secret is ever sent.

Visual style follows the user's reference (cp6 sandbox and hub video): #0b0d12 background, square grid floor, dark monoliths
with green edges, drifting wireframe shards, Rajdhani HUD on bevelled glass panels, "BEFORE THE BIT" header.
