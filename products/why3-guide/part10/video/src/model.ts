// Every computed value Part 10 shows on screen, asserted when the bundle loads.
// Cross-checked against check/part10-*.py (re-run: all 20,561 checks pass).
const must = (c: boolean, m: string) => { if (!c) throw new Error('model: ' + m); };

// ---- S1-5 replace: the rewritten h, x >= x + 2, never holds -----------------------------------
for (let x = -50; x <= 50; x++) must(!(x >= x + 2), 'x >= x + 2 holds somewhere');

// ---- S1-7 subst_all: (y + 1) = ((y + 1) + y) holds only at y = 0, and so did the original -------
export const DIAL_Y = [-3, -2, -1, 0, 1, 2, 3];
export const DIAL_OK = DIAL_Y.map(y => (y + 1) === ((y + 1) + y));
DIAL_Y.forEach((y, i) => {
  must(DIAL_OK[i] === (y === 0), 'subst_all goal at y=' + y);
  // original task: x = y + 1, x1 = x, z = x + y, goal x = z
  const x = y + 1, z = x + y;
  must((x === z) === DIAL_OK[i], 'original vs substituted at y=' + y);
});

// ---- S1-3/S1-4 with: x is matched off f 7; k and m must be supplied, in that order -------------
export const WITH_ANSWER = {readOff: {x: '7'}, supply: ['k', 'm'], cmd: 'rewrite e with 0, 0', goals: ['g 7 = 0', '0 = 0']};
{
  const vars = ['x', 'k', 'm'];
  const lhsVars = ['x']; // f x
  must(JSON.stringify(vars.filter(v => !lhsVars.includes(v))) === JSON.stringify(WITH_ANSWER.supply), 'with: supply list');
}

// ---- S2-3/S2-4 inline_trivial's two conditions -------------------------------------------------
type Arg = {kind: 'param'; name: string} | {kind: 'ground'; t: string} | {kind: 'other'; t: string};
export type Def = {name: string; params: string[]; args: Arg[]; line: string};
export const DEFS: Def[] = [
  {name: 'swap2', params: ['x', 'y'], args: [{kind: 'param', name: 'y'}, {kind: 'param', name: 'x'}], line: 'function swap2 (x y: int) : int = g y x'},
  {name: 'twice', params: ['x'], args: [{kind: 'param', name: 'x'}, {kind: 'param', name: 'x'}], line: 'function twice (x: int) : int = g x x'},
  {name: 'next', params: ['x'], args: [{kind: 'other', t: '(x + 1)'}, {kind: 'ground', t: '0'}], line: 'function next (x: int) : int = g (x + 1) 0'},
  {name: 'at3', params: ['x'], args: [{kind: 'ground', t: '3'}, {kind: 'param', name: 'x'}], line: 'function at3 (x: int) : int = g 3 x'},
];
export const rule1 = (d: Def) => d.args.every(a => a.kind !== 'other');
export const rule2 = (d: Def) => d.params.every(p => d.args.filter(a => a.kind === 'param' && a.name === p).length <= 1);
export const TRIVIAL = DEFS.map(d => rule1(d) && rule2(d));
must(JSON.stringify(TRIVIAL) === JSON.stringify([true, false, false, true]), 'inline_trivial classification');
must(JSON.stringify(DEFS.map(rule1)) === JSON.stringify([true, true, false, true]), 'rule 1');
must(JSON.stringify(DEFS.map(rule2)) === JSON.stringify([true, false, true, true]), 'rule 2');

// ---- S2-2 inlining illustration: dbl (sq a) = (a * a) + (a * a) --------------------------------
for (let a = -9; a <= 9; a++) { const sq = a * a, dbl = sq + sq; must(dbl === (a * a) + (a * a) && (dbl >= 0) === ((a * a) + (a * a) >= 0), 'inline'); }

// ---- S3-1 / S3-2 compute ------------------------------------------------------------------------
must(6 * 7 === 42, '6*7');
must(((v: number) => v + 1)(2) === 3, 'beta');
must(({x: 1, y: 2}).x === 1, 'field');
export const SQR3 = 3 * 3;
must(SQR3 === 9, 'sqr 3');

// ---- S3-4 a commuting rule never reaches a normal form: the bound stops it at 1000 ---------------
export const MAX_STEPS = 1000;
{
  let t = 'a + b', steps = 0;
  const step = (s: string) => { const [l, r] = s.split(' + '); return `${r} + ${l}`; };
  while (steps < MAX_STEPS) { const n = step(t); if (n === t) break; t = n; steps++; }
  must(steps === MAX_STEPS && t === 'a + b', 'commuting rule hits the bound (1000 is even: back at a + b)');
}

// ---- S4-3 counter-model for Hrec without p1 (found by brute force on the window -2..5) ----------
export const WIN = [-2, -1, 0, 1, 2, 3, 4, 5];
export const CM_P = WIN.map(() => false);
export const CM_P1 = WIN.map(n => n === 5);
{
  const p = (n: number) => CM_P[WIN.indexOf(n)], p1 = (n: number) => CM_P1[WIN.indexOf(n)];
  const imp = (n: number) => !p1(n) || p(n);
  const base = WIN.filter(n => n <= 0).every(imp);
  const weakStep = WIN.filter(n => n > 0).every(n => !(WIN.filter(m => m < n).every(p) && p1(n)) || p(n));
  const strongStep = WIN.filter(n => n > 0).every(n => !(WIN.filter(m => m < n).every(imp) && p1(n)) || p(n));
  must(base && weakStep && !WIN.every(imp), 'weak Hrec counter-model');
  must(!strongStep, 'the real Hrec rejects the counter-model');
  must(p1(5) && !p(5), 'p1 5 true, p 5 false');
}

// ---- S4-6 lexicographic order on a 4 x 4 board (row l1, column l2) --------------------------------
export const LEX = Array.from({length: 16}, (_, k) => [Math.floor(k / 4), k % 4] as [number, number]);
export const lexLess = (a: [number, number], b: [number, number]) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) must(lexLess(LEX[i], LEX[j]) === (i < j), 'row-major = lexicographic');
export const CHOSEN: [number, number] = [2, 1];
export const BEFORE_CHOSEN = LEX.filter(c => lexLess(c, CHOSEN)).length;
must(BEFORE_CHOSEN === 9, 'squares before (2,1)');
must(['ab', 'b'].slice().sort().join() === 'ab,b', 'dictionary order');

// ---- S5-3 simplify: (t = t) /\ (f /\ f) /\ (g \/ true) is f; trivial quantification -------------
for (const f of [false, true]) for (const g of [false, true]) must((true && (f && f) && (g || true)) === f, 'plank');
{
  const D = [0, 1, 2, 3, 4, 5, 6];
  for (let mask = 0; mask < 1 << D.length; mask++) {
    const P = (v: number) => ((mask >> v) & 1) === 1;
    for (const t of D) must(D.every(x => x !== t || P(x)) === P(t), 'trivial quantification');
  }
}
