# Before the Bit: The Answer Key Must Not Leak

Voiceover script, on-screen captions and visual beats for the linear 3D story.
Generated from `story_data.py` by `build_script.py`; edit the data file, then rebuild.

Timing assumes 2.5 words/s narration + 0.6s pause per line; each checkpoint ends with a 3.0s door/portal fly-through.
Viewer controls: Back / Replay / Next only. No checkpoint menu (linear story).
**Total runtime ≈ 16.3 min** across 8 checkpoints.


## CHECKPOINT 00 · The Paper That Must Not Leak

*Visual source:* NEW 3D scene: BIT Chennai campus at night, three character models (new, more detailed than last project)  
*Length:* ≈85 s

| ID | Time | Narration (voiceover) | On-screen caption | Visual beat |
|---|---|---|---|---|
| `cp00-l01` | 0.0–4.6 | It's the night before the FAT exam at BIT Chennai. | BIT Chennai · the night before the FAT exam | Wide establishing shot, campus at night, Exam Cell building lit. SIMULATION tag top-right from frame 1. |
| `cp00-l02` | 4.6–13.2 | Meet Alice. She is a faculty coordinator in the Exam Cell, and she holds the answer key for tomorrow's paper. | ALICE · Faculty coordinator, Exam Cell | Dolly to Alice at her desk with a sealed answer-key folder. Blue name card. |
| `cp00-l03` | 13.2–23.8 | Meet Bob. He is a faculty coordinator at the Examination Centre across the city. He needs that answer key, and nobody else may see it. | BOB · Faculty coordinator, Examination Centre | Cut to Bob at the Exam Centre. Green name card. A fibre line glows between the two buildings. |
| `cp00-l04` | 23.8–33.6 | And meet Eve. She is a hacker, and she wants the answer key for herself. Tonight she will try every trick she knows. | EVE · Hacker / eavesdropper | Red-lit figure with a laptop crouched by the fibre line between the buildings. Red name card. |
| `cp00-l05` | 33.6–47.8 | Ordinary encryption hides a message behind maths that is hard to break. But if Eve quietly copies the traffic, she can keep attacking it for years, and Alice would never know it was copied. | Classical problem: copying leaves no trace | Eve's laptop duplicates a stream of envelopes into a growing pile. No alarm. |
| `cp00-l06` | 47.8–66.4 | So Alice and Bob will use quantum key distribution. They send single particles of light, photons, to build a shared secret key. Two rules of quantum physics protect them: measuring an unknown quantum state can disturb it, and an unknown quantum state cannot be copied. | QKD · measuring disturbs · no-cloning | A single photon leaves Alice. Two rule cards float up: 'Measuring disturbs' and 'No copying'. |
| `cp00-l07` | 66.4–74.2 | Everything you will see is a simulation with ideal equipment. The physics is real; the hardware is idealised. | SIMULATION · ideal source and detectors | SIMULATION badge pulses. |
| `cp00-l08` | 74.2–81.6 | This story runs in one line. Each door ahead opens one idea. Let's walk through the first. | Door 1 → BB84 | PORTAL: camera pans forward along the fibre into a glowing door; emerge from a portal into CP01. |

## CHECKPOINT 01 · BB84 · One Photon at a Time

*Visual source:* NEW 3D scene (can borrow BB84 lane logic from part3-b92-vs-bb84). Uses the mandatory 8-round table.  
*Length:* ≈183 s

| ID | Time | Narration (voiceover) | On-screen caption | Visual beat |
|---|---|---|---|---|
| `cp01-l01` | 0.0–12.6 | Alice does not push the answer key itself through the quantum channel. First she builds a secret key: a string of random bits that will later lock the answer key. | Step 1 · build a random key first | Answer-key folder stays on the desk; a random bitstream 1 0 1 0 0 1 0 1 rises beside it. |
| `cp01-l02` | 12.6–28.0 | Each bit rides on one photon's polarisation, in one of two bases picked at random. In the plus basis, zero is horizontal and one is vertical. In the cross basis, zero is diagonal and one is anti-diagonal. | Z (+): 0 = →  1 = ↑   ·   X (×): 0 = ↗  1 = ↖ | Four polariser glyphs light up as each is named. Photons show polarisation as an arrow inside the glow. |
| `cp01-l03` | 28.0–43.0 | Bob doesn't know Alice's basis, so he guesses one for each photon. If he guesses the same basis, he reads her bit perfectly. If he guesses the other one, his result is a fifty-fifty coin toss. | Same basis → exact bit · other basis → 50/50 | Bob's analyser rotates between + and ×. Mismatch: outcome tile spins like a coin. |
| `cp01-l04` | 43.0–45.2 | Let's watch eight photons. | Step through 8 rounds | 8-row table slides in (Round, Alice bit, Alice basis, Bob basis, Bob result, Decision). |
| `cp01-l05` | 45.2–52.2 | Rounds one, three, five, seven and eight: the bases match, and Bob's bit equals Alice's. Keep. | Rounds 1, 3, 5, 7, 8 · bases match · KEEP | Rows 1,3,5,7,8 turn green. Values: R1 1 Z Z 1 · R3 1 X X 1 · R5 0 Z Z 0 · R7 0 X X 0 · R8 1 Z Z 1. |
| `cp01-l06` | 52.2–64.4 | Round two is a trap. Bob's bit happens to equal Alice's, but the bases differ, so it was luck. Discard it anyway. Rounds four and six also mismatch. Discard. | Round 2: same bit, different basis → still DISCARD | Row 2 (0 X Z 0) flashes amber then grey. Rows 4 (0 Z X 1) and 6 (1 X Z 0) grey out. |
| `cp01-l07` | 64.4–75.0 | Now they talk over an ordinary public channel. They announce only their bases, never their bits. Both sifted keys read one, one, zero, zero, one. | Public: bases only · Sifted key = 11001 | Split screen: 'Public transcript' (bases only) vs 'Teaching view' (private bits). Both keys show 11001. |
| `cp01-l08` | 75.0–82.0 | Run ten thousand photons, and about half survive sifting, with zero errors on an ideal channel. | 10,000 rounds · ≈50% kept · QBER 0% | Fast-forward counter; keep-rate gauge settles at ~50%. |
| `cp01-l09` | 82.0–99.8 | Now Eve cuts in. She can't copy a photon, so she does the next best thing. She catches each photon, measures it in a basis she guesses, and sends Bob a fresh photon matching what she saw. This is called intercept and resend. | Eve: intercept → measure → resend | Eve's red node clamps the fibre. Photon absorbed, red flash, a NEW red-tinted photon leaves toward Bob. |
| `cp01-l10` | 99.8–112.8 | Half the time Eve guesses Alice's basis and nothing changes. The other half, her guess scrambles the photon, and even when Bob's basis matches Alice's, his bit becomes a coin toss. | Wrong basis (½) × wrong bit (½) = 25% errors | Two-branch tree: Eve right basis → OK; Eve wrong basis → coin → half red. |
| `cp01-l11` | 112.8–125.4 | So about one kept bit in four now disagrees. Alice's key reads one, one, zero, zero, one. Bob's reads one, zero, zero, zero, one. Bob notices: the keys don't match. | Alice 11001 · Bob 10001 → mismatch | Keys stacked; the differing bit glows red; Bob's face reacts. |
| `cp01-l12` | 125.4–142.8 | To check, Alice and Bob reveal a random sample of their kept bits in public, then throw those sample bits away. The error rate in the sample is the QBER, the quantum bit error rate. Here it is close to twenty-five percent. | Sample QBER ≈ 25% | Sample bits lift out of the key, compare, then dissolve. QBER meter needle swings to 25% into the red zone. |
| `cp01-l13` | 142.8–155.0 | That is far above any safe threshold. They throw away the whole key, and the answer key is never sent. Eve's spying left fingerprints, and it bought her nothing. | QBER over threshold → ABORT · paper never sent | Key shatters. ABORT stamp. Answer-key folder stays locked on Alice's desk. |
| `cp01-l14` | 155.0–173.6 | One caution. Ordinary noise also makes errors. Five percent noise with no Eve, and Eve catching one photon in five with no noise, both give about five percent QBER. The error rate tells you the channel was disturbed. It can't tell you who did it. | 5% noise ≈ Eve on 20% of photons → both ≈5% QBER | Two mystery links labelled Run 1 / Run 2, both meters at 5%. Reveal: Run 1 = noise, Run 2 = Eve 20%. |
| `cp01-l15` | 173.6–179.8 | BB84 uses four states. Could Alice manage with just two? Through the next door. | Door 2 → B92 | PORTAL: camera pans forward through a door, emerges in CP02. |

## CHECKPOINT 02 · B92 · Two States Are Enough

*Visual source:* REUSE part3-b92-vs-bb84 (CP03-CP04 of that video) re-voiced with these lines; new door transitions.  
*Length:* ≈97 s

| ID | Time | Narration (voiceover) | On-screen caption | Visual beat |
|---|---|---|---|---|
| `cp02-l01` | 0.0–10.6 | In 1992, Charles Bennett showed that two states are enough. Alice sends a zero as a horizontal photon, and a one as a diagonal photon. | B92 · bit 0 = → (|0⟩) · bit 1 = ↗ (|+⟩) | Only two photon types leave Alice: horizontal and diagonal. |
| `cp02-l02` | 10.6–22.0 | These two states overlap, so no measurement can tell them apart every time. Bob does something clever instead: he keeps only results that rule one state out. | Overlapping states → keep only eliminations | The two polarisation arrows drawn at 45° to each other with a shaded overlap. |
| `cp02-l03` | 22.0–31.8 | If Bob measures in the plus basis and sees vertical, the photon cannot have been horizontal. Alice must have sent diagonal: bit one. | + basis, see ↑ → it wasn't → → bit 1 | Horizontal state crossed out in red; diagonal highlighted; tile '1' kept. |
| `cp02-l04` | 31.8–41.6 | If Bob measures in the cross basis and sees anti-diagonal, the photon cannot have been diagonal. Alice must have sent horizontal: bit zero. | × basis, see ↖ → it wasn't ↗ → bit 0 | Diagonal state crossed out; horizontal highlighted; tile '0' kept. |
| `cp02-l05` | 41.6–51.4 | Any other result fits both states. Bob marks the round inconclusive, and tells Alice only which rounds were conclusive, never what he saw. | Otherwise → inconclusive (?) | Grey '?' tiles stack up in a discard bin. |
| `cp02-l06` | 51.4–66.0 | The price: only about one photon in four gives a bit, half of BB84's yield. The reward: on an ideal channel every conclusive bit is certain, so Bob can trust it despite all the discards. | Candidate-bit yield: BB84 ≈50% · B92 ≈25% | Side-by-side yield bars at equal shot counts. |
| `cp02-l07` | 66.0–82.6 | When Eve tries intercept and resend here, she actually makes more of Bob's rounds look conclusive, about thirty-seven percent, but a third of them are wrong. The error rate jumps to about thirty-three percent, and the key is thrown away. | Eve: yield ≈37.5% · QBER ≈33% → ABORT | Eve node appears; yield bar rises; QBER meter to 33%; ABORT. |
| `cp02-l08` | 82.6–94.4 | So far, Alice has always created the bits and sent them. What if the key didn't exist anywhere until the moment Alice and Bob measured it? Door three. | Door 3 → E91 | PORTAL to CP03. |

## CHECKPOINT 03 · E91 · A Key Made by Entanglement

*Visual source:* REUSE part2-e91-eavesdrop video (Bob's side) re-voiced; add advantages panel at end. NOTE: part2 uses Ekert's original angles; keep captions angle-free except where stated.  
*Length:* ≈122 s

| ID | Time | Narration (voiceover) | On-screen caption | Visual beat |
|---|---|---|---|---|
| `cp03-l01` | 0.0–13.0 | In 1991, Artur Ekert proposed a different idea. A source in the middle makes pairs of entangled photons, and sends one of each pair to Alice and the other to Bob. | E91 · entangled pairs |Φ+⟩ | Central source emits photon pairs; blue dotted thread links each pair. |
| `cp03-l02` | 13.0–22.8 | On its own, each photon gives a random result. But when Alice and Bob measure at the same angle, their results always agree. | Alone: random · same angle: always match | Aligned analysers; both detector lamps flash the same colour every time. |
| `cp03-l03` | 22.8–34.6 | Alice and Bob each pick their measurement angles at random. Rounds where the angles match become key bits. The other rounds aren't wasted: they feed a Bell test. | Matching angles → key · others → Bell test | Rounds sort into two bins: KEY and BELL TEST. |
| `cp03-l04` | 34.6–46.8 | The Bell test, called CHSH, combines four correlations into one number, S. Any pre-arranged classical source can reach at most two. Entangled photons reach two root two, about 2.83. | CHSH: classical ≤ 2 · quantum ≈ 2.83 | Four correlation bars fill (three to +0.707, one to −0.707); S gauge climbs past the S = 2 line to ~2.83. |
| `cp03-l05` | 46.8–62.2 | Now Eve attacks Bob's arm. Every time she measures, she breaks the entanglement, and Bob receives an ordinary photon. S falls toward 1.41, below the classical limit, and the key's error rate climbs to about twenty-five percent. | Eve on every photon: S ≈ 1.41 · QBER ≈ 25% | Eve snaps the blue thread; S gauge drops below the 2 line; QBER meter 25%. |
| `cp03-l06` | 62.2–77.6 | So why choose E91 over BB84? First, there is no key anywhere before the measurement. The photons don't carry pre-chosen bits that Eve could steal in advance; the bits come into being when Alice and Bob measure. | ① No key exists before measurement | Advantages panel, item 1. Photons in flight shown as '?'. |
| `cp03-l07` | 77.6–91.4 | Second, the Bell test checks the entanglement itself, not only the error rate. Even if the source in the middle is faulty or controlled by Eve, a drop in S gives it away. | ② Bell test checks the source itself | Item 2. Source box turns red; S gauge dips. |
| `cp03-l08` | 91.4–101.6 | Third, it is the road to device-independent QKD, where security rests on the measured Bell violation instead of trusting every detail of the hardware. | ③ Route to device-independent security | Item 3. |
| `cp03-l09` | 101.6–111.8 | The trade-off: entangled sources are harder to build and give lower key rates, which is why BB84-style systems are still the most widely deployed. | Trade-off: harder hardware, lower rate | Item 4, amber. |
| `cp03-l10` | 111.8–119.2 | But what is entanglement, really? And how far can it stretch? Door four leads off the planet. | Door 4 → Entanglement | PORTAL: the door opens onto space; camera emerges near Earth. |

## CHECKPOINT 04 · Entanglement · Earth to Moon

*Visual source:* ADAPT part1-entanglement: move qubit B to the Moon, qubit A on Earth. New, more elaborate Earth/Moon models.  
*Length:* ≈110 s

| ID | Time | Narration (voiceover) | On-screen caption | Visual beat |
|---|---|---|---|---|
| `cp04-l01` | 0.0–13.0 | Let's take one entangled pair and stretch it. One photon stays with Alice on Earth. The other travels to Bob, on the Moon, about three hundred and eighty-four thousand kilometres away. | Earth ↔ Moon · ≈384,400 km | Camera pulls back from Earth to show the Moon; a photon pair separates, blue thread stretching across space. |
| `cp04-l02` | 13.0–24.4 | The pair is prepared with a Hadamard gate and a CNOT gate. Before measurement, neither photon has a polarisation of its own. They share one joint state. | H + CNOT → |Φ+⟩ = (|00⟩ + |11⟩)/√2 | Small circuit diagram: |0⟩|0⟩ → H on qubit 1 → CNOT 1→2. Each photon drawn as a shimmering, undecided arrow. |
| `cp04-l03` | 24.4–36.2 | Alice measures on Earth: horizontal. Bob measures on the Moon, at the same angle: horizontal. Again: vertical, vertical. Again and again, they match, however far apart they are. | Same angle → same result, every time | Detector lamps on Earth and Moon flash together; tally 'matches: 10/10, 50/50…'. |
| `cp04-l04` | 36.2–49.2 | Turn both analysers to the same new angle, and they still match. Turn one away from the other, and the agreement drops smoothly, as cos squared of the angle between them. | P(match) = cos²(a − b) | Both analysers rotate together; then one rotates alone with a live cos² curve. |
| `cp04-l05` | 49.2–63.0 | Here's the surprise. Looked at alone, Bob's results are a perfectly random coin toss. Alice can't choose her outcome, so she can't send Bob a message this way. Entanglement gives correlation, not communication. | No-signalling: correlation, not messages | Bob's results alone: 50/50 histogram. A crossed-out 'message' envelope. |
| `cp04-l06` | 63.0–75.2 | To even see that their results matched, they have to compare notes over an ordinary channel, and light takes about 1.3 seconds to cross from Earth to the Moon. | Comparing results needs a normal channel · ≈1.3 s | A radio pulse crawls from Moon to Earth with a 1.28 s timer. |
| `cp04-l07` | 75.2–87.4 | For Eve, this is a wall. There's no message in flight to read, and the moment she measures a photon, the entanglement breaks and the Bell test shows it. | Eve measures → entanglement breaks → detected | Eve's satellite approaches the thread; it snaps red; S gauge drops. |
| `cp04-l08` | 87.4–100.4 | Earth to Moon is a thought experiment. The real record so far came from the Micius satellite, which in 2017 shared entangled photons between ground stations about twelve hundred kilometres apart. | Thought experiment · real record: Micius, ≈1,200 km (2017) | Small inset: satellite over two ground stations, label 'Micius 2017'. |
| `cp04-l09` | 100.4–107.0 | Now let's put a quantum key to work on the real answer key. Door five. | Door 5 → Applications | PORTAL back down to Earth, into CP05. |

## CHECKPOINT 05 · Applications · Locking the Answer Key

*Visual source:* NEW 3D scene: bitstream conveyor between Alice and Bob; input vs output character panels.  
*Length:* ≈130 s

| ID | Time | Narration (voiceover) | On-screen caption | Visual beat |
|---|---|---|---|---|
| `cp05-l01` | 0.0–9.4 | Alice now shares a fresh quantum key with Bob. She turns the answer key's text into bits, eight bits for each character. | Text → bits (8 per character) | 'Q1: B' unpacks into 01010001 00110001 00111010 00100000 01000010 on a conveyor. |
| `cp05-l02` | 9.4–24.0 | She locks it with a one-time pad: each message bit is combined with one key bit using XOR. Equal bits give zero; different bits give one. Without the key, the result looks like random noise. | Ciphertext = Message ⊕ Key | Three stacked bitstreams: message, key, ciphertext. XOR column highlights. |
| `cp05-l03` | 24.0–31.4 | Bob XORs the ciphertext with his identical key, and the answer key comes back, character for character. | Message = Ciphertext ⊕ Key | Bob's panel: input 40 characters → output 40/40 correct (green). |
| `cp05-l04` | 31.4–45.2 | Now replay it with Eve on the quantum channel, and imagine Alice and Bob skip the error check. Eve's intercept and resend has made about one in four of Bob's key bits wrong. | Skipped check · 25% of Bob's key bits wrong | Eve node reappears; Bob's key stream has red bits sprinkled ~1 in 4. |
| `cp05-l05` | 45.2–60.6 | Watch the bitstreams side by side. Every wrong key bit flips one bit of Bob's output. A character only survives if all eight of its bits survive: three quarters to the power of eight, about ten percent. | Character survives: (0.75)⁸ ≈ 10% | Input vs output bitstreams aligned; flipped bits red; characters below turn red/garbled. |
| `cp05-l06` | 60.6–76.4 | Input: forty characters. Output: about four correct and thirty-six garbled. That is exactly why the error check runs before anything is sent. With twenty-five percent errors the key is refused, and the paper is never encrypted with it. | Input 40 → ≈4 intact · check first, then send | Counters: INPUT 40 / OUTPUT ≈4 intact. Then rewind: QBER check → ABORT, conveyor stops. |
| `cp05-l07` | 76.4–89.4 | Eve tries one more trick: flipping ciphertext bits on the ordinary network. A plain one-time pad can't notice; the flipped bit simply flips Bob's plaintext. So the real system adds authentication. | One-time pad hides · but can't detect tampering | Eve flips one ciphertext bit; Bob's 'B' silently becomes 'C'. |
| `cp05-l08` | 89.4–106.0 | It uses AES-GCM: a 128-bit key from the quantum link, a fresh 96-bit nonce for every encryption, and an authentication tag. Change even one bit, and the tag check fails. Bob sees no plaintext at all: blocked, not delivered wrong. | AES-GCM: 128-bit key · 96-bit nonce · tag fails → no output | Padlock with a tag; tampered bit → tag turns red → 'AUTHENTICATION FAILED · 0 bytes shown'. |
| `cp05-l09` | 106.0–117.4 | Three outcomes. Clean channel: the paper arrives. Disturbed channel: the key is refused. Tampered message: decryption refuses. In none of them does Eve get the answer key. | Delivered · Key refused · Tamper blocked | Three outcome cards side by side. |
| `cp05-l10` | 117.4–127.2 | But the Exam Centre is far away, and photons fade in fibre. Over long distances, how does a key get through? Door six. | Door 6 → Quantum nodes | PORTAL into CP06. |

## CHECKPOINT 06 · Trusted Quantum Nodes · Going the Distance

*Visual source:* NEW 3D scene: three buildings (Exam Cell A, Trusted University Relay R, Exam Centre B), two fibre links.  
*Length:* ≈151 s

| ID | Time | Narration (voiceover) | On-screen caption | Visual beat |
|---|---|---|---|---|
| `cp06-l01` | 0.0–15.8 | Optical fibre absorbs photons: about 0.2 decibels per kilometre, so after a hundred kilometres only about one photon in a hundred gets through. And a quantum signal can't be amplified, because amplifying means copying, and no-cloning forbids it. | Fibre loss ≈0.2 dB/km · 100 km → ≈1% · no amplifiers | Photons dimming and vanishing along a long fibre; a crossed-out amplifier. |
| `cp06-l02` | 15.8–30.8 | So the network adds a stop in between: a Trusted University Relay, R. The Exam Cell, A, runs QKD with R. R runs a separate QKD with the Exam Centre, B. Two links, two independent keys. | A — K_AR — R — K_RB — B | Three nodes appear; link A–R glows with key K_AR, link R–B with key K_RB; each link has its own QBER gate. |
| `cp06-l03` | 30.8–38.6 | Let's follow a tiny four-bit session key, one zero one one, so you can check it on paper. | K_S = 1011 · K_AR = 0110 · K_RB = 1100 | Three labelled key cards. |
| `cp06-l04` | 38.6–49.6 | Alice XORs it with the A–R key: one zero one one, XOR zero one one zero, gives one one zero one. That's what travels to R. | Step 1 · 1011 ⊕ 0110 = 1101 | Bit-by-bit XOR animation; 1101 travels A→R. |
| `cp06-l05` | 49.6–59.4 | The relay XORs again with the same key: one one zero one, XOR zero one one zero, gives back one zero one one. | Step 2 · 1101 ⊕ 0110 = 1011 | 1011 appears glowing inside R. |
| `cp06-l06` | 59.4–78.0 | Freeze. Who can read the session key right now? Alice, Bob, and the relay. Inside R, the key sits in plain form in memory. That's why it's called a trusted node: it has to be physically secure, because whoever controls R can read the key. | PAUSE · Who can read K_S now? A, B … and R | Animation freezes; camera pushes into R; 1011 visible; question card; then answer. |
| `cp06-l07` | 78.0–86.6 | R re-locks the key for Bob: one zero one one, XOR one one zero zero, gives zero one one one. | Step 3 · 1011 ⊕ 1100 = 0111 | 0111 travels R→B. |
| `cp06-l08` | 86.6–96.4 | Bob unlocks it: zero one one one, XOR one one zero zero, gives one zero one one. The same key Alice started with. | Step 4 · 0111 ⊕ 1100 = 1011 ✓ | Bob's card matches Alice's; green check. |
| `cp06-l09` | 96.4–112.2 | In the full system, each hop needs at least 128 fresh, undisclosed key bits and must pass its own QBER check. If either hop fails, delivery stops and names the failing hop. There is no silent fallback key. | Each hop ≥128 fresh bits · hop fails → STOP | Toggle R–B to noisy: its gate turns red; banner 'Delivery halted · Hop R–B failed'. |
| `cp06-l10` | 112.2–130.4 | This is where everything joins up. BB84, B92 or E91 build each link key. QBER decides whether a hop is safe. AES-GCM carries the paper. At the Exam Centre, Bob opens the answer key, and Eve, on every link, finds nothing she can use. | QKD per hop → QBER gate → AES-GCM → delivered | Both gates green; encrypted paper flies A→R→B; Bob's screen shows the mock answer key. |
| `cp06-l11` | 130.4–139.0 | Our prototype assumes the public channel is authenticated, and it leaves out error correction, privacy amplification and finite-key security bounds. | Assumed: authenticated channel · Omitted: EC, PA, finite-key | Small assumptions card, bottom third. |
| `cp06-l12` | 139.0–148.4 | One question is left. Every protocol tonight began with Alice choosing at random. Where does that randomness come from? The last door. | Door 7 → QRNG | PORTAL into CP07. |

## CHECKPOINT 07 · QRNG · Where Randomness Comes From

*Visual source:* REUSE the QRNG checkpoint from the user's zip (last project); re-voice with these lines.  
*Length:* ≈102 s

| ID | Time | Narration (voiceover) | On-screen caption | Visual beat |
|---|---|---|---|---|
| `cp07-l01` | 0.0–10.2 | Every key bit and every basis choice must be unpredictable. If Eve could predict Alice's choices, no amount of physics would save the key. | Random choices must be unpredictable | Alice's basis dial spins; Eve peeks at a predicted sequence. |
| `cp07-l02` | 10.2–23.2 | An ordinary computer's random generator is a recipe. Lock in a prediction for the next thirty-two bits, reveal them, then restart from the same seed. The same bits come out, exactly. | PRNG: same seed → same 32 bits | Seed box; 32 predicted bits locked; reveal; restart; all 32 match. |
| `cp07-l03` | 23.2–39.8 | A quantum random number generator uses a measurement instead. Prepare a qubit in zero, apply a Hadamard gate, and measure. Zero or one, fifty-fifty, with no recipe behind it. A single photon meeting a balanced beam splitter does the same. | |0⟩ → H → measure → 0 or 1 (50/50) | Bloch sphere: arrow from north pole to equator; measurement snaps up or down. Inset: beam-splitter with two detectors. Badge: Simulated shots. |
| `cp07-l04` | 39.8–49.2 | How would you check a stream of bits? Count the zeros and ones, compute the entropy, and count pairs of neighbouring bits. | Histogram · entropy · pair heatmap | Three live panels fill as bits arrive. |
| `cp07-l05` | 49.2–61.8 | A quick check: the stream zero one zero one has two zeros, two ones, and three overlapping pairs. Two are zero-one, one is one-zero, and none are zero-zero or one-one. | 0101 → 01 ×2 · 10 ×1 · 00 ×0 · 11 ×0 | Sliding 2-bit window over 0101; heatmap cells update. |
| `cp07-l06` | 61.8–76.4 | Now the trap. The stream zero one zero one, repeating forever, has perfectly balanced counts and full single-bit entropy, yet it's completely predictable. The pair heatmap gives it away: only zero-one and one-zero ever appear. | Balanced ≠ unpredictable | Histogram perfectly flat; heatmap shows two bright cells, two dark. |
| `cp07-l07` | 76.4–87.0 | Statistics describe a sample. They can't prove the bits came from a quantum process. That proof has to come from how the bits were made. | Tests describe samples, not origins | Caption card. |
| `cp07-l08` | 87.0–98.8 | From one answer key to a whole network: random choices, single photons, entangled pairs, error rates and trusted relays. Eve tried every door, and physics locked each one. | Before the Bit · SIMULATION | Final pull-back over all seven doors in a line; Alice and Bob nod; Eve's screen reads 'ACCESS DENIED'. End card. |
