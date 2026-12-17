// Every number Part 2 shows, computed here (a port of products/proofs-that-last/check/check.py).
// Importing this module runs the asserts: a scene can't render a value that has changed.
const must = (c: boolean, m: string) => { if (!c) throw new Error('values.ts: ' + m); };

export const q = 3329;
export const R = 2 ** 16;
export const NEG = 3327;                       // NEG_Q_INV_MOD_R
const isPrime = (n: number) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1; };
must(isPrime(q), 'q prime');
export const QM1 = q - 1;                      // 3328
must(QM1 === 2 ** 8 * 13, '3328 = 2^8 * 13');
export const RANKS = 13, PER_RANK = 256;
must(RANKS * PER_RANK === QM1, '13 x 256 = 3328');

// Montgomery constants
must((q * NEG) % R === R - 1, 'q * 3327 ≡ -1 mod 2^16');
export const R_MOD_Q = R % q;                  // 2285
must(R_MOD_Q === 2285, '2^16 mod q = 2285');
const modpow = (b: number, e: number, m: number) => { let r = 1, x = b % m; while (e > 0) { if (e & 1) r = (r * x) % m; x = (x * x) % m; e >>= 1; } return r; };
export const RINV = modpow(R_MOD_Q, q - 2, q); // 169 (Fermat inverse)
must(RINV === 169 && (R_MOD_Q * RINV) % q === 1, 'R^-1 mod q = 169');
export const QNEG = q * NEG;                   // 11,075,583
export const PALLETS = (QNEG + 1) / R;         // 169
must(QNEG === 11075583 && PALLETS === 169, '3329*3327 + 1 = 169 * 65536');

// The helper, step by step (BigInt to keep 32-bit wrap exact)
export const mont = (a: number) => {
  const i2 = Number((BigInt(a) * BigInt(NEG)) % 2n ** 32n); // wrapping_mul
  const inv = i2 & 0xffff;                                 // &&& RMASK
  const i3 = inv * q;
  const i4 = a + i3;
  must(i4 % R === 0, 'low 16 bits cancel');
  return {i2, inv, i3, i4, a1: i4 / R};
};
export const EX = (() => { const a = 1000; const r = mont(a); return {a, ...r}; })();
must(EX.inv === 50200 && EX.a1 === 2550 && (EX.a * RINV) % q === 2550, 'worked example a = 1000');
export const EX_I3 = EX.i3, EX_I4 = EX.i4;   // 167,115,800 and 167,116,800
export const BOUND_OUT = 4711;
export const BOUND_IN = 4712 * R - (R - 1) * q; // 90,639,617 (derived; not shown on screen)
must(BOUND_IN === 90639617, 'input bound');
{ let s = 12345; for (let k = 0; k < 20000; k++) { s = (s * 1103515245 + 12345) % 2147483648; const a = s % BOUND_IN; const r = mont(a); must(((r.a1 - a * RINV) % q + q) % q === 0 && r.a1 <= BOUND_OUT, 'mont property'); } }

// Compression (FIPS 203 rounding: round(2^d * x / q) mod 2^d) and its modulus
export const m = (d: number) => (d < 12 ? 2 ** d : q);
must(m(1) === 2 && m(10) === 1024 && m(12) === 3329, 'Spec.m');
export const compress = (d: number, x: number) => Math.floor((2 ** d * x * 2 + q) / (2 * q)) % 2 ** d;
export const C1 = (() => { const xs: number[] = []; for (let x = 0; x < q; x++) if (compress(1, x) === 1) xs.push(x); return {lo: xs[0], hi: xs[xs.length - 1], n: xs.length}; })();
must(C1.lo === 833 && C1.hi === 2496 && C1.n === 2496 - 833 + 1, 'Compress_1 preimage of 1');
must(compress(4, 1000) === 5, 'Compress_4(1000) = 5');
/** For d = 4: the first x of each band 0..15 going round (band 0 wraps past q). */
export const BANDS4 = (() => { const starts: {b: number; x0: number; x1: number}[] = []; let cur = compress(4, 0), x0 = 0;
  for (let x = 1; x <= q; x++) { const b = x < q ? compress(4, x) : -1; if (b !== cur) { starts.push({b: cur, x0, x1: x - 1}); cur = b; x0 = x; } }
  return starts; })();
must(BANDS4.length === 17 && BANDS4[0].b === 0 && BANDS4[16].b === 0, '16 bands, band 0 split at the wrap');
