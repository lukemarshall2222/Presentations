// A TypeScript port of check/check.py: every trace, count and bean on screen is computed here.
// check/engine-test.mjs runs it in Node against the values check.py asserts.

export type Row = {L: number; U: number; M: number | null; xm: number | null; nextL: number; nextU: number};
/** Bentley's ten-line program, 1-indexed (X[0] unused). bugL: L:=M; bugU: U:=M. Stops after limit probes. */
export function bsearch(X: number[], N: number, T: number, opts: {bugL?: boolean; bugU?: boolean; limit?: number; mid?: (L: number, U: number) => number} = {}) {
  const {bugL = false, bugU = false, limit = 10000, mid = (L, U) => Math.floor((L + U) / 2)} = opts;
  let L = 1, U = N;
  const rows: Row[] = [];
  for (;;) {
    if (L > U) { rows.push({L, U, M: null, xm: null, nextL: L, nextU: U}); return {P: 0 as number | 'forever', rows}; }
    if (rows.length >= limit) return {P: 'forever' as number | 'forever', rows};
    const M = mid(L, U);
    const xm = X[M];
    let nL = L, nU = U;
    if (xm < T) nL = bugL ? M : M + 1;
    else if (xm === T) { rows.push({L, U, M, xm, nextL: L, nextU: U}); return {P: M as number | 'forever', rows}; }
    else nU = bugU ? M : M - 1;
    rows.push({L, U, M, xm, nextL: nL, nextU: nU});
    L = nL; U = nU;
  }
}

/** The ten primes used as the illustration array (1-indexed). */
export const PRIMES = [NaN, 2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

/** Bentley's test plan: for N = 0..10, X[0..N+1] with X[I] = I; N hits, N+1 half-value misses, then 0 and N+1. */
export type Search = {N: number; T: number; want: number; got: number | 'forever'; ok: boolean; kind: 'hit' | 'half' | 'end'};
export function testPlan(opts: {bugL?: boolean} = {}) {
  const rows: Search[][] = [];
  for (let N = 0; N <= 10; N++) {
    const X = Array.from({length: N + 2}, (_, i) => i);
    const r: Search[] = [];
    for (let I = 1; I <= N; I++) { const got = bsearch(X, N, I, {...opts, limit: 200}).P; r.push({N, T: I, want: I, got, ok: got === I, kind: 'hit'}); }
    for (let k = 0; k <= N; k++) { const T = k + 0.5; const got = bsearch(X, N, T, {...opts, limit: 200}).P; r.push({N, T, want: 0, got, ok: got === 0, kind: 'half'}); }
    for (const T of [0, N + 1]) { const got = bsearch(X, N, T, {...opts, limit: 200}).P; r.push({N, T, want: 0, got, ok: got === 0, kind: 'end'}); }
    rows.push(r);
  }
  return rows;
}
/** The first failing search of the plan, in plan order. */
export function firstFailure(opts: {bugL?: boolean} = {}) {
  for (const r of testPlan(opts)) for (const s of r) if (!s.ok) return s;
  return null;
}

/** Deterministic PRNG (mulberry32). */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export type Bean = 'w' | 'b';
export type CanStep = {w: number; b: number; pick: [Bean, Bean]; after: {w: number; b: number}};
/** Gries's coffee can, seeded: same colour -> both out, one black in; different -> white back, black out. */
export function coffee(white: number, black: number, seed = 1983) {
  const r = rng(seed);
  let w = white, b = black;
  const steps: CanStep[] = [];
  while (w + b > 1) {
    const beans: Bean[] = [...Array(w).fill('w'), ...Array(b).fill('b')];
    const i = Math.floor(r() * beans.length);
    let j = Math.floor(r() * (beans.length - 1)); if (j >= i) j++;
    const x = beans[i], y = beans[j];
    const before = {w, b};
    if (x === y) { if (x === 'w') w -= 2; else b -= 2; b += 1; } else b -= 1;
    steps.push({...before, pick: [x, y], after: {w, b}});
  }
  return {steps, last: (w === 1 ? 'white' : 'black') as 'white' | 'black'};
}

/** 32-bit two's complement wrap. */
export const i32 = (x: number) => { const m = ((x % 2 ** 32) + 2 ** 32) % 2 ** 32; return m >= 2 ** 31 ? m - 2 ** 32 : m; };
/** The 32 bits of a value, most significant first. */
export const bits32 = (x: number) => { const m = ((x % 2 ** 32) + 2 ** 32) % 2 ** 32; return Array.from({length: 32}, (_, k) => Math.floor(m / 2 ** (31 - k)) % 2); };
