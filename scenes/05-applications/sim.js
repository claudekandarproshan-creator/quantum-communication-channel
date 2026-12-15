// Checkpoint 05 · Applications. SIMULATION (idealised BB84 + one-time pad / AES-GCM).
// Pure ES module: runs in the browser and in Node (see run-sim.mjs). No randomness outside the seeded PRNG,
// except the AES-GCM nonce, which uses crypto.getRandomValues as real AES-GCM must.

export const MESSAGE = 'VIT CHENNAI ANSWER KEY  Q1:B Q2:D Q3:A Q4:C Q5:B Q6:A';
export const QBER_THRESHOLD = 0.11;   // abort above 11 % (standard BB84 bound used as policy)
export const SAMPLE_BITS = 64;         // sifted bits disclosed publicly for the QBER check, then thrown away

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const textToBits = (s) => {
  const out = [];
  for (const b of new TextEncoder().encode(s)) for (let i = 7; i >= 0; i--) out.push((b >> i) & 1);
  return out;
};
export const bitsToBytes = (bits) => {
  const out = new Uint8Array(bits.length >> 3);
  for (let i = 0; i < out.length; i++) { let v = 0; for (let j = 0; j < 8; j++) v = (v << 1) | bits[i * 8 + j]; out[i] = v; }
  return out;
};
// Show any byte as a printable glyph so garbled output stays visible on screen ("·" for non-printables).
export const byteToGlyph = (v) => (v >= 32 && v < 127 ? String.fromCharCode(v) : '·');
export const bitsToGlyphs = (bits) => Array.from(bitsToBytes(bits), byteToGlyph);
export const xor = (a, b) => a.map((x, i) => x ^ b[i]);

/**
 * BB84 with optional intercept-resend Eve (fraction f) and readout noise p, run until `needBits`
 * undisclosed sifted bits exist after removing SAMPLE_BITS for the QBER check.
 * Returns per-round records (for the 3D photon stream) plus Alice's, Bob's and Eve's keys.
 */
export function bb84Key({ seed, needBits, eve = 0, noise = 0 }) {
  const rnd = mulberry32(seed);
  const bit = () => (rnd() < 0.5 ? 1 : 0);
  const rounds = [];
  const kA = [], kB = [], kE = [];
  let sifted = 0;
  while (sifted < needBits + SAMPLE_BITS) {
    const a = bit(), aB = bit(), bB = bit();
    let state = { v: a, basis: aB };
    let eveBit = bit();           // Eve's guess if she does not touch this photon
    let intercepted = false;
    if (rnd() < eve) {
      intercepted = true;
      const eB = bit();
      const m = eB === state.basis ? state.v : bit();
      eveBit = m;
      state = { v: m, basis: eB };
    }
    let b = bB === state.basis ? state.v : bit();
    if (rnd() < noise) b ^= 1;
    const keep = aB === bB;
    rounds.push({ a, aB, bB, b, keep, intercepted, err: keep && a !== b });
    if (keep) { kA.push(a); kB.push(b); kE.push(eveBit); sifted++; }
  }
  // Public QBER check on the first SAMPLE_BITS sifted bits; those bits are then discarded.
  let sampleErr = 0;
  for (let i = 0; i < SAMPLE_BITS; i++) sampleErr += kA[i] !== kB[i];
  const keyA = kA.slice(SAMPLE_BITS, SAMPLE_BITS + needBits);
  const keyB = kB.slice(SAMPLE_BITS, SAMPLE_BITS + needBits);
  const keyE = kE.slice(SAMPLE_BITS, SAMPLE_BITS + needBits);
  let fullErr = 0;
  for (let i = 0; i < needBits; i++) fullErr += keyA[i] !== keyB[i];
  return {
    rounds, keyA, keyB, keyE,
    sampleErr, sampleQBER: sampleErr / SAMPLE_BITS,
    fullErr, fullQBER: fullErr / needBits,
    sentPhotons: rounds.length,
    passed: sampleErr / SAMPLE_BITS <= QBER_THRESHOLD,
  };
}

const charMatch = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) n += a[i] === b[i]; return n; };

/** One full delivery: QKD key, then one-time pad (XOR) of the answer key. */
export function oneTimePadRun({ seed, eve = 0, noise = 0, message = MESSAGE }) {
  const M = textToBits(message);
  const k = bb84Key({ seed, needBits: M.length, eve, noise });
  const C = xor(M, k.keyA);               // what travels on the public channel
  const Mb = xor(C, k.keyB);              // Bob decrypts with his copy of the key
  const Me = xor(C, k.keyE);              // Eve decrypts with her best guess of the key
  const input = bitsToGlyphs(M), bob = bitsToGlyphs(Mb), evesView = bitsToGlyphs(Me);
  const cipher = bitsToGlyphs(C);
  let bitErrBob = 0; for (let i = 0; i < M.length; i++) bitErrBob += M[i] !== Mb[i];
  return {
    seed, eve, noise, message, M, C, Mb, Me, key: k,
    input, cipher, bob, evesView,
    bobCharsOK: charMatch(input, bob), eveCharsOK: charMatch(input, evesView), nChars: input.length,
    bitErrBob,
    delivered: k.passed,                  // protocol policy: only send if the QBER sample passed
  };
}

/** AES-GCM-128 with the first 128 QKD key bits. Bob decrypts with his key; a wrong key fails the tag check. */
export async function aesGcmRun(otp, subtle = globalThis.crypto.subtle) {
  const kA = bitsToBytes(otp.key.keyA.slice(0, 128));
  const kB = bitsToBytes(otp.key.keyB.slice(0, 128));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));   // fresh 96-bit nonce per encryption
  const keyA = await subtle.importKey('raw', kA, 'AES-GCM', false, ['encrypt']);
  const keyB = await subtle.importKey('raw', kB, 'AES-GCM', false, ['decrypt']);
  const ct = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, keyA, new TextEncoder().encode(otp.message)));
  let plain = null, ok = false;
  try { plain = new TextDecoder().decode(await subtle.decrypt({ name: 'AES-GCM', iv }, keyB, ct)); ok = true; } catch (e) { ok = false; }
  let keyBitDiff = 0; for (let i = 0; i < 128; i++) keyBitDiff += otp.key.keyA[i] !== otp.key.keyB[i];
  return { ok, plain, ctLen: ct.length, keyBitDiff, ivHex: [...iv].map((x) => x.toString(16).padStart(2, '0')).join('') };
}
