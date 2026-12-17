// Values shown on screen, computed here and asserted against the results of ../../check/part4-*.py
// (run with python3 -I; outputs recorded in the asserts below). A failed assert stops the render.
const must = (ok: boolean, what: string) => { if (!ok) throw new Error('part4 model: ' + what); };
const eq = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

// ---- S2-1 / S2-2 / S2-3: copies of the postcondition (part4-wp-sp.py) ------------------------
export const PATHS = [[1, 3], [1, 4], [2, 3], [2, 4]].map(([a, b]) => ({a, b, r: a + b}));
export const RESULTS = [...new Set(PATHS.map(p => p.r))].sort();
must(eq(RESULTS, [4, 5, 6]), 'two ifs give the results {4, 5, 6}');
export const wpCopies = (ifs: number) => 2 ** ifs;
must(wpCopies(2) === 4 && wpCopies(3) === 8, 'WP copies 4 and 8');
export const MILLION = wpCopies(20);
must(MILLION === 1048576, '2^20');

// ---- S3-1: f1's loop, r = 100, r <- r - x while r > 0 ----------------------------------------
export const trace = (x: number, max = 8) => { const out = [100]; let r = 100; while (r > 0 && out.length < max) { r -= x; out.push(r); } return {vals: out, stops: r <= 0}; };
must(eq(trace(30).vals, [100, 70, 40, 10, -20]) && trace(30).stops, 'x = 30 stops after 100, 70, 40, 10, -20');
must(!trace(0, 6).stops, 'x = 0 never stops');

// ---- S3-3: the BV32 loop (part4-context.py: 42 steps, ends at 0) ----------------------------
export const BV_STEPS = 42;
export const bits32 = (v: number) => (v >>> 0).toString(2).padStart(32, '0');
must(bits32(42).endsWith('101010') && bits32(42).length === 32, '42 in 32 bits');
{ let b = 42, n = 0; while (b > 0) { b -= 1; n++; } must(n === BV_STEPS && b === 0, 'BV32 loop runs 42 steps and ends at 0'); }

// ---- S4-1 / S4-2: g1 and g2 (part4-context.py) -----------------------------------------------
export const Y = -5;
must(!(Y > 7) && !(Y > 0), 'at y = -5 both subgoals are false');
for (let y = -20; y <= 20; y++) must(!(y > 7) || y > 0, 'y > 7 -> y > 0 for all y');

// ---- S5-1: the record invariant b = true -> a >= 0 --------------------------------------------
export const inv = (a: number, b: boolean) => !b || a >= 0;
export const REC = {a0: 0, a1: -1, a2: 0, b: true}; // illustration values for f: x.a <- x.a - 1; x.a <- 0
must(inv(REC.a0, REC.b) && !inv(REC.a1, REC.b) && inv(REC.a2, REC.b), 'record breaks after line 1 and is restored by line 2');
must(inv(42, true), 'witness { a = 42; b = true } satisfies the invariant');

// ---- S6-1 / S6-2: for-loop obligations (part4-for.py) ----------------------------------------
export type Oblig = {runs: number; prove: string[]; assume: string[]};
export const forObl = (n1: number, n2: number): Oblig => {
  const runs = Math.max(0, n2 - n1 + 1);
  if (n1 > n2 + 1) return {runs, prove: [], assume: []};
  if (n1 === n2 + 1) return {runs, prove: [`i at ${n1}`], assume: [`i at ${n2 + 1}`]};
  return {runs, prove: [`i at ${n1}`, `i at v ⇒ i at v + 1, v = ${n1}..${n2}`], assume: [`i at ${n2 + 1}`]};
};
must(eq(forObl(1, 3), {runs: 3, prove: ['i at 1', 'i at v ⇒ i at v + 1, v = 1..3'], assume: ['i at 4']}), 'for 1 to 3');
must(eq(forObl(4, 3), {runs: 0, prove: ['i at 4'], assume: ['i at 4']}), 'for 4 to 3');
must(eq(forObl(5, 3), {runs: 0, prove: [], assume: []}), 'for 5 to 3');
must(!(4 >= 5), 'v >= 5 is false at v = n2 + 1 = 4');

// ---- S7-3: full splitting of (A by (exists x. B so C)) && D (part4-split.py) ------------------
export const GOAL = '(A by (exists x. B so C)) && D';
export const SUBGOALS = [
  {f: 'exists x. B', cap: 'the premise is checked', from: 'so'},
  {f: 'forall x. B -> C', cap: 'the premise justifies the conclusion', from: 'so'},
  {f: '(exists x. B /\\ C) -> A', cap: 'the proof justifies the claim', from: 'by'},
  {f: 'A -> D', cap: "A's proof dropped, A used", from: '&&'},
];
must(SUBGOALS.length === 4, 'four subgoals');

// ---- S7-4: beam torques (weights by binding strength) -----------------------------------------
export const WEIGHTS = [
  {t: 'not', m: 4, x: -560}, {t: '&&  /\\', m: 3, x: -250}, {t: '||  \\/', m: 2, x: 160}, {t: 'by  so  ->  <->', m: 1, x: 500},
];
