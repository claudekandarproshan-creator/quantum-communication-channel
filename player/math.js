// math.js: the mathematics behind each checkpoint, shown in the side panel (∑ Math button).
// Plain unicode/HTML so it works offline. Everything here is the idealised model used in the simulations.
const H = (t, b) => `<h4>${t}</h4>${b}`;
export const MATH = {
'00': H('Bits and qubits', `<p>The answer key is text. Each character is one byte, so 4 letters → 32 bits (e.g. B = 01000010).</p>
<p>A bit is 0 or 1. A <b>qubit</b> is a unit vector in ℂ²:</p><p class="eq">|ψ⟩ = α|0⟩ + β|1⟩, |α|² + |β|² = 1</p>
<p>Measuring in the computational basis gives 0 with probability |α|² and 1 with probability |β|².</p>
<p>Photon polarisation encodes the qubit: |0⟩ = vertical (↕), |1⟩ = horizontal (↔), |±⟩ = (|0⟩ ± |1⟩)/√2 = diagonal (⤢ ⤡).</p>
<p class="note">No-cloning theorem: no process maps |ψ⟩|0⟩ → |ψ⟩|ψ⟩ for every unknown |ψ⟩. That is why Eve cannot just copy the photon.</p>`),
'01': H('BB84 and intercept-resend', `<p><b>Bases.</b> Z = {|0⟩, |1⟩}, X = {|+⟩, |−⟩}. Overlap between bases: |⟨0|+⟩|² = ½.</p>
<p><b>Round.</b> Alice picks bit a and basis θ<sub>A</sub> at random and sends the matching state. Bob picks θ<sub>B</sub> at random and measures.</p>
<p class="eq">θ<sub>A</sub> = θ<sub>B</sub> ⇒ Bob's bit = a (ideal channel)<br>θ<sub>A</sub> ≠ θ<sub>B</sub> ⇒ Bob's bit uniformly random, P = ½</p>
<p><b>Sifting.</b> They announce bases (not bits) and keep rounds with θ<sub>A</sub> = θ<sub>B</sub>. P(keep) = ½, so n rounds → ≈ n/2 key bits.</p>
<p><b>Intercept-resend.</b> Eve attacks a fraction f of photons: she measures in a random basis and resends what she saw. On a kept round (θ<sub>A</sub> = θ<sub>B</sub>):</p>
<p class="eq">P(Eve's basis wrong) = ½, then P(Bob wrong) = ½<br>QBER = f · ½ · ½ = <b>f/4</b> → 25 % at f = 1</p>
<p>Example: the 8-round table keeps rounds 1, 3, 5, 7, 8 → key 11001. Without Eve, QBER = 0.</p>
<p><b>Sample QBER</b> = errors / bits disclosed in the check sample. Their statistical error ≈ √(Q(1−Q)/m) for m disclosed bits. Rule used here: abort if QBER above 11 % (the one-way BB84 bound with ideal error correction and privacy amplification).</p>`),
'02': H('B92 versus BB84', `<p><b>B92.</b> Only two non-orthogonal states: bit 0 → |0⟩, bit 1 → |+⟩, with</p><p class="eq">|⟨0|+⟩|² = ½ (cannot be told apart with certainty)</p>
<p>Bob measures in Z or X at random and keeps a bit only if the outcome <i>rules out</i> one state:</p>
<p class="eq">outcome 1 in Z ⇒ not |0⟩ ⇒ Alice sent |+⟩ (bit 1)<br>outcome − in X ⇒ not |+⟩ ⇒ Alice sent |0⟩ (bit 0)</p>
<p>Probability of a conclusive round, Alice's bit uniform and Bob's basis uniform:</p>
<p class="eq">P = ½·[P(1 in Z | |+⟩) = ½] ·½ + ½·[P(− in X | |0⟩) = ½] ·½ = ¼</p>
<p>So the candidate-bit yield is ¼ for B92 versus ½ for BB84 (ideal detection; this is before error correction and privacy amplification, so it is not the final secret-key rate).</p>
<p>Eve's intercept-resend adds errors on the conclusive bits, so QBER is again the alarm.</p>`),
'03': H('E91 and the CHSH test', `<p>Source emits |Φ⁺⟩ = (|00⟩ + |11⟩)/√2. Alice and Bob measure at angles a and b:</p>
<p class="eq">P(same result) = cos²(a − b), E(a,b) = cos 2(a − b)</p>
<p>Key rounds: a = b = 0° → results always agree. Test rounds: a ∈ {0°, 45°}, b ∈ {22.5°, −22.5°}.</p>
<p class="eq">S = E(a₁,b₁) + E(a₁,b₂) + E(a₂,b₁) − E(a₂,b₂)</p>
<p>With these angles three terms are +cos 45° = 0.707 and one is −0.707, so</p>
<p class="eq"><b>S = 2√2 ≈ 2.83</b></p>
<p>Any local hidden-variable model obeys |S| ≤ 2 (CHSH inequality); quantum mechanics reaches 2√2 (Tsirelson bound). An Eve who measures and resends turns the pair into a product state and pushes S down to ≤ 2.</p>
<p><b>Advantage over BB84:</b> the key is not prepared by Alice; it appears on measurement, and security is checked by a Bell violation, not only by an error rate. Idealised here: perfect pair source, no loss.</p>`),
'04': H('Entanglement across Earth and Moon', `<p>Shared state: |Φ⁺⟩ = (|00⟩ + |11⟩)/√2. It cannot be written as |ψ_A⟩ ⊗ |ψ_B⟩, so neither qubit has a state of its own.</p>
<p>Each side alone: P(0) = P(1) = ½ whatever the other does (no signalling). Together: P(same) = cos²(θ<sub>A</sub> − θ<sub>B</sub>).</p>
<p class="eq">Earth–Moon distance 384,400 km, light time = 384,400 / 299,792.458 ≈ <b>1.28 s</b></p>
<p>The correlation does not depend on distance, but it carries no message: Bob's marginal stays 50/50, so no faster-than-light communication.</p>
<p><b>Monogamy:</b> if A and B are maximally entangled, a third party C cannot be correlated with them. Eve's grab breaks the pair (S ≤ 2).</p>`),
'05': H('One-time pad and AES-GCM', `<p><b>One-time pad.</b> Ciphertext C = M ⊕ K, plaintext M = C ⊕ K. If K is uniform, as long as M and used once, C reveals nothing about M (perfect secrecy, Shannon 1949).</p>
<p><b>AES-GCM.</b> Key from QKD (128 bits), a fresh 96-bit nonce per message: (C, tag) = AES-GCM<sub>K,N</sub>(M). Any change to C or the nonce makes the tag check fail, so the paper is not released.</p>
<p><b>Eve flips bits.</b> If key bits are wrong with probability q = QBER, a fraction q of decrypted bits is wrong. A character survives only if all 8 bits are right:</p>
<p class="eq">P(character intact) = (1 − q)⁸ ; q = 25 % ⇒ 0.75⁸ ≈ 10 %</p>
<p>That is why output characters drop sharply as Eve's attack grows.</p>`),
'06': H('Trusted-node relay', `<p>Two independent QKD links give keys K<sub>AR</sub> and K<sub>RB</sub>. The relay forwards a fresh session key K<sub>S</sub>:</p>
<p class="eq">A → R : K<sub>S</sub> ⊕ K<sub>AR</sub><br>R : (K<sub>S</sub> ⊕ K<sub>AR</sub>) ⊕ K<sub>AR</sub> = K<sub>S</sub><br>R → B : K<sub>S</sub> ⊕ K<sub>RB</sub>, B recovers K<sub>S</sub></p>
<p>4-bit check: K<sub>S</sub>=1011, K<sub>AR</sub>=0110, K<sub>RB</sub>=1100 → 1101 → 1011 → 0111 → 1011 ✓.</p>
<p>At R, K<sub>S</sub> exists in plaintext, so the relay must be physically trusted. Each hop has its own QBER gate; if either fails, delivery halts and no fallback key is made. Assumed: authenticated classical channels. Omitted: error reconciliation, privacy amplification, finite-key bounds.</p>`),
'07': H('Quantum random numbers', `<p>Prepare |0⟩, apply Hadamard H, measure in Z:</p><p class="eq">H|0⟩ = (|0⟩ + |1⟩)/√2 ⇒ P(0) = P(1) = ½</p>
<p>A fair bit has Shannon entropy H = −Σ p log₂ p = 1 bit. The checks shown are on the sample only: 0/1 frequency, overlapping 2-bit pairs (N bits → N−1 pairs), entropy.</p>
<p>A balanced but patterned stream such as 0101… passes a frequency test and fails a pair test, so statistics cannot certify a physical quantum source. A seeded PRNG repeats exactly from the same seed; a quantum source does not.</p>`)
};
