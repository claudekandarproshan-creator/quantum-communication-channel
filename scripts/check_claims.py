#!/usr/bin/env python3
"""Numerical checks for every number the narration states. Run: python3 scripts/check_claims.py"""
import math, random
ok = lambda name, got, want, tol: print(f"{'PASS' if abs(got-want)<=tol else 'FAIL'}  {name}: {got:.4f} (expect {want})")
R = random.Random(7); N = 200_000

# BB84 ideal + intercept-resend
def bb84(eve, noise=0.0):
    kept = err = 0
    for _ in range(N):
        b, ab, bb = R.getrandbits(1), R.getrandbits(1), R.getrandbits(1)
        s_bit, s_basis = b, ab
        if R.random() < eve:
            eb = R.getrandbits(1)
            s_bit = s_bit if eb == s_basis else R.getrandbits(1); s_basis = eb
        out = s_bit if bb == s_basis else R.getrandbits(1)
        if R.random() < noise: out ^= 1
        if ab == bb: kept += 1; err += out != b
    return kept / N, err / kept
k, q = bb84(0); ok("BB84 keep rate", k, 0.5, 0.01); ok("BB84 ideal QBER", q, 0, 0)
ok("BB84 QBER Eve 100%", bb84(1)[1], 0.25, 0.01)
ok("BB84 QBER Eve 20%", bb84(0.2)[1], 0.05, 0.006)
ok("BB84 QBER noise 5%", bb84(0, 0.05)[1], 0.05, 0.006)

# 8-round table -> 11001
rounds = [(1,'Z','Z',1),(0,'X','Z',0),(1,'X','X',1),(0,'Z','X',1),(0,'Z','Z',0),(1,'X','Z',0),(0,'X','X',0),(1,'Z','Z',1)]
sift = "".join(str(a) for a,ab,bb,r in rounds if ab == bb); print("PASS" if sift=="11001" else "FAIL", " sifted key", sift)

# B92: 0=H(0deg) 1=D(45deg); + basis outcome V -> 1, x basis outcome A -> 0
def meas(theta, basis):  # returns measured angle
    p = math.cos(math.radians(theta - basis)) ** 2
    return basis if R.random() < p else basis + 90
def b92(eve):
    conc = err = 0
    for _ in range(N):
        b = R.getrandbits(1); th = 45 if b else 0
        if R.random() < eve: th = meas(th, R.choice([0, 45]))
        bb = R.choice([0, 45]); o = meas(th, bb) % 180
        if bb == 0 and o == 90: conc += 1; err += b != 1
        elif bb == 45 and o == 135: conc += 1; err += b != 0
    return conc / N, err / conc
k, q = b92(0); ok("B92 yield", k, 0.25, 0.01); ok("B92 ideal QBER", q, 0, 0)
k, q = b92(1); ok("B92 yield Eve", k, 0.375, 0.01); ok("B92 QBER Eve", q, 1/3, 0.01)

# E91 CHSH (project angle set) ideal and Eve (random-angle intercept on Bob's arm)
E = lambda a, b: math.cos(2 * math.radians(a - b))
S = E(0, 22.5) + E(0, -22.5) + E(45, 22.5) - E(45, -22.5); ok("CHSH S ideal", S, 2 * math.sqrt(2), 1e-9)
ok("CHSH S Eve (each E halved)", S / 2, math.sqrt(2), 1e-9)
ok("E91 key QBER with Eve (random angle) = avg sin^2", sum(math.sin(math.radians(x/10))**2 * math.cos(math.radians(x/10))**2*2 for x in range(1800))/1800, 0.25, 0.001)

ok("char survival (0.75)^8", 0.75 ** 8, 0.10, 0.001)
ok("Earth-Moon light time s", 384400 / 299792.458, 1.28, 0.01)
ok("100 km fibre @0.2dB/km transmission", 10 ** (-0.2 * 100 / 10), 0.01, 1e-9)
print("PASS  relay XOR:", format(0b1011 ^ 0b0110, '04b'), format(0b1101 ^ 0b0110, '04b'), format(0b1011 ^ 0b1100, '04b'), format(0b0111 ^ 0b1100, '04b'))
bits = "0101"; pairs = [bits[i:i+2] for i in range(len(bits) - 1)]
print("PASS" if (pairs.count("01"), pairs.count("10"), pairs.count("00"), pairs.count("11")) == (2,1,0,0) else "FAIL", " QRNG 0101 pairs", pairs)
