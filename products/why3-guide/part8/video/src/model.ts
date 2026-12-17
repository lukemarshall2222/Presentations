// Every computed number Part 8 shows, derived here and asserted against the results of
// check/part8-exp.py and check/part8-division.py (both re-run 2026-12-15: 124,324 and 21,066 checks pass).
const fail = (m: string) => { throw new Error('model: ' + m); };
const eq = (a: unknown, b: unknown, m: string) => { if (JSON.stringify(a) !== JSON.stringify(b)) fail(`${m}: ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`); };

/** fast_exp's loop over a monoid (one, mul): the state at each loop head, as (p, q, r). */
export const fastExpTrace = (x: number, n: number, one: number, mul: (a: number, b: number) => number) => {
  let p = x, q = n, r = one;
  const rows: {p: number; q: number; r: number}[] = [{p, q, r}];
  while (q > 0) {
    if (q % 2 === 1) r = mul(r, p);
    p = mul(p, p);
    q = Math.floor(q / 2);
    rows.push({p, q, r});
  }
  return rows;
};
/** exp by its recursive definition. */
export const expRec = (x: number, n: number, one: number, mul: (a: number, b: number) => number): number => (n === 0 ? one : mul(x, expRec(x, n - 1, one, mul)));

// 3^13 (S0001, S0108, S0109)
export const POW = fastExpTrace(3, 13, 1, (a, b) => a * b);
eq(POW.map(s => [s.p, s.q, s.r]), [[3, 13, 1], [9, 6, 3], [81, 3, 3], [6561, 1, 243], [43046721, 0, 1594323]], '3^13 trace');
eq(POW[4].r, 3 ** 13, '3^13 value');
eq((13).toString(2), '1101', '13 in binary');
/** turns (1-based) on which r changes */
export const R_TURNS = POW.slice(1).map((s, i) => (s.r !== POW[i].r ? i + 1 : 0)).filter(Boolean);
eq(R_TURNS, [1, 3, 4], 'r changes');

// exponent bookkeeping (S0110): r = x^a, p = x^b
export const EXPO = (() => {
  let a = 0, b = 1, q = 13;
  const rows = [{a, b, q}];
  while (q > 0) { if (q % 2 === 1) a += b; b *= 2; q = Math.floor(q / 2); rows.push({a, b, q}); }
  return rows;
})();
eq(EXPO.map(r => [r.a, r.b, r.q]), [[0, 1, 13], [1, 2, 6], [1, 4, 3], [5, 8, 1], [13, 16, 0]], 'exponent rows');
EXPO.forEach(r => { if (r.a + r.b * r.q !== 13) fail('a + b·q'); });

// 7 × 13 in the (0, +) clone (S0001, S0207)
export const MUL = fastExpTrace(7, 13, 0, (a, b) => a + b);
eq(MUL.map(s => [s.p, s.q, s.r]), [[7, 13, 0], [14, 6, 7], [28, 3, 7], [56, 1, 35], [112, 0, 91]], '7x13 trace');
/** the halving / doubling tally: [halved, doubled, kept?] */
export const TALLY = MUL.slice(0, 4).map(s => ({h: s.q, d: s.p, keep: s.q % 2 === 1}));
eq(TALLY.map(t => [t.h, t.d, t.keep]), [[13, 7, true], [6, 14, false], [3, 28, true], [1, 56, true]], 'tally');
eq(TALLY.filter(t => t.keep).reduce((s, t) => s + t.d, 0), 91, 'tally sum');
eq(expRec(2, 3, 0, (a, b) => a + b), 6, 'goal G');
// the slip clone (S0205): one = 1, mul = +
eq(expRec(2, 3, 1, (a, b) => a + b), 7, 'slip exp 2 3');

// exp x 4 and the S0105 bar (illustrations): 4 × 3 = 12
eq(4 * 3, 12, 'bar');

// division (S0404 to S0406)
export const euclid = (x: number, y: number) => { const r = ((x % y) + Math.abs(y)) % Math.abs(y); return {q: (x - r) / y, r}; };
export const computer = (x: number, y: number) => { const q = Math.trunc(x / y); return {q, r: x - y * q}; };
export const DIV_ROWS = [[7, 2], [-7, 2], [7, -2], [-7, -2]].map(([x, y]) => ({x, y, e: euclid(x, y), c: computer(x, y)}));
eq(DIV_ROWS.map(r => [r.e.q, r.e.r, r.c.q, r.c.r]), [[3, 1, 3, 1], [-4, 1, -3, -1], [-3, 1, -3, 1], [4, 1, 3, -1]], 'division table');
DIV_ROWS.forEach(r => { if (r.y * r.e.q + r.e.r !== r.x || r.y * r.c.q + r.c.r !== r.x) fail('x = y·q + r'); });
export const DISAGREE = DIV_ROWS.map(r => r.e.q !== r.c.q || r.e.r !== r.c.r);
eq(DISAGREE, [false, true, false, true], 'disagreeing rows');

// ListSet's Main (S0306): add 1, 2, 3; mem 3, mem 4
export const MAIN = (() => { const s = new Set([1, 2, 3]); return [s.has(3), s.has(4)]; })();
eq(MAIN, [true, false], 'Main');
