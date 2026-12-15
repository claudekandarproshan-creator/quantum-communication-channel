# Accuracy review (script QA)

Every number in the narration is checked by `python3 scripts/check_claims.py` (Monte Carlo + closed form, all PASS).

## Corrections made to the story brief (wording only, same story)

| Brief said | Script says instead | Why |
|---|---|---|
| Alice "encrypts the answer key in bits and converts it to qubits" | Alice first builds a **random key** with photons; the answer key is locked later with that key (CP05) | QKD never sends the message itself over the quantum channel; it only makes a shared key. |
| Eve "encrypts the flow / stops the bit" | Eve **intercepts, measures in a guessed basis, and resends** a fresh photon | That is the intercept-resend attack. She cannot copy the photon (no-cloning). |
| Entangled qubits "stay in the same position" Earth↔Moon | Measured **at the same angle**, results always match; one side alone is a fair coin; **no message can be sent** | No-signalling theorem. "Same position" would imply a pre-set value, which Bell tests rule out. |
| Alice and Bob "share one qubit and change orientation" | Each holds **one photon of a pair**, picks measurement angles at random | E91 uses pairs; the random angle choice is what feeds the Bell test. |
| Eve "fails because of efficient quantum maintenance" | Eve fails because **measuring disturbs** (QBER rises / S drops) and they **abort** | The protection is detection + discarding, not prevention. Eve can still block the channel (denial of service); the script never claims otherwise. |

## Claims checked

| Claim (checkpoint) | Status |
|---|---|
| BB84 ideal: ~50% kept, 0 errors; 8-round table → `11001` (CP01) | ✓ simulated |
| Intercept-resend on every photon → QBER 25% = ½ × ½ (CP01) | ✓ |
| 5% noise and 20% Eve both ≈5% QBER; QBER can't say who (CP01) | ✓ (f/4 = 5%) |
| B92 yield ≈25%, 0 errors; with Eve yield ≈37.5%, QBER ≈33% (CP02) | ✓ matches part3 results |
| CHSH: classical ≤ 2, quantum 2√2 ≈ 2.83; correlations ±0.707 (CP03) | ✓ |
| Eve on every photon (random-angle intercept): S → √2 ≈ 1.41, QBER 25% (CP03) | ✓ matches part2 results |
| E91 advantages: no key before measurement; Bell test catches a bad source; route to device-independent QKD; trade-off = harder hardware, lower rate (CP03) | ✓ standard; worded as "route to", not "is" device-independent |
| P(match) = cos²(a − b); Bob's marginal is 50/50; no faster-than-light messaging (CP04) | ✓ |
| Earth–Moon ≈384,400 km; light ≈1.28 s (CP04) | ✓ |
| Earth–Moon entanglement is a **thought experiment**; real record Micius 2017, ≈1,200 km (CP04) | ✓ (Yin et al., Science 2017, 1,203 km) |
| One-time pad XOR; 25% key errors → (0.75)⁸ ≈ 10% of characters intact (CP05) | ✓ |
| One-time pad is malleable (bit flip passes silently) → need authentication; AES-GCM tag fail → no plaintext (CP05) | ✓ |
| AES-GCM with 128-bit key, unique 96-bit nonce (CP05) | ✓ matches project spec |
| Fibre loss ≈0.2 dB/km → 100 km ≈1% (CP06) | ✓ (typical telecom fibre at 1550 nm) |
| Quantum signals can't be amplified (no-cloning) (CP06) | ✓ |
| Relay XOR walkthrough 1011/0110/1100 → 1101, 1011, 0111, 1011 (CP06) | ✓ |
| Trusted relay holds the session key in plain form → must be physically secure (CP06) | ✓ |
| PRNG same seed → same bits; |0⟩→H→measure gives 50/50 (CP07) | ✓ |
| `0101` → 01×2, 10×1, 00×0, 11×0 (N−1 overlapping pairs) (CP07) | ✓ |
| `0101…` is balanced with 1 bit/bit single-symbol entropy yet predictable (CP07) | ✓ |

## Notes for the scene threads

- **CP03 reuses part2**: that video uses Ekert's original angle sets (Alice 0/22.5/45, Bob 22.5/45/67.5). The script keeps CP03 narration angle-free so it fits either set; the project spec's 0°/45° vs ±22.5° set gives the same S ≈ 2.83. Its on-screen header must change from "CHECKPOINT 02" to "CHECKPOINT 03".
- **CP02 reuses part3**: its Eve and noise numbers match this script exactly.
- Every scene keeps the **SIMULATION** badge visible.
- Prototype simplifications are stated once on screen (CP06): authenticated classical channel assumed; error correction, privacy amplification and finite-key bounds omitted.
