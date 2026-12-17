// Values shown on screen in Part 7, each checked by script.
// check/part7-invariant.py (15 checks): verdicts and failing states; check/part7-numbers.py (15 checks): casts and float bounds;
// check/part7-types.py (2,138 checks): size_tree count, ral digits, the declaration table's patterns.
// FLOAT_TENTH_* were computed with struct.pack('f') and fractions.Fraction (python3 -I), 2026-12-15.

/** The invariant record: verdicts from part7-invariant.py. */
export const VERDICT = {f: 'verifies', f1: 'fails', f2: 'fails', f2b: 'verifies', g: 'verifies', h: 'fails', k: 'verifies'} as const;
/** Value of a at each step, starting from a = 0, b = true (the failing start state in part7-invariant.py). */
export const TRACE = {
  g: [0, -1, -1, 0],   // start, x.a <- x.a - 1, assert (fields only), x.a <- 0
  h: [0, -1, -1],      // start, x.a <- x.a - 1, call f x (needs a >= 0): a = -1 there
  k: [0, 1],           // start, x.a <- x.a + 1
};
export const H_FAIL_STATE = 'a = −1, b = true';
export const WITNESS = {a: 42, b: true};
/** <range 0 9>: accepted and refused casts (part7-numbers.py). */
export const DIGIT = {lo: 0, hi: 9, ok: [7], bad: [10, -1]};
/** <float 8 24> (part7-numbers.py). */
export const F32 = {eb: 8, sb: 24, stored: [1, 8, 23], total: 32, max: '3.4028 × 10³⁸', ok: ['0.5', '3.0'], bad: ['0.1']};
/** The two float32 values either side of 0.1 (0.1 itself is not representable). */
export const FLOAT_TENTH_BELOW = '0.099999994…';
export const FLOAT_TENTH_ABOVE = '0.100000001…';
export const TENTH_BINARY = '0.000110011…';
/** Random-access list of five elements: One, Zero, One (part7-types.py). */
export const RAL5 = ['One', 'Zero', 'One'];
/** The chandelier: 4 nodes, size_tree gives 4 (part7-types.py). Visit order of size_tree: root, a, c, b. */
export const CHANDELIER_COUNT = 4;
/** The declaration table (rebuilt from the page image) as [programs, ghost, logic]. */
export const TABLE: {d: string; p: boolean; g: boolean; l: boolean}[] = [
  {d: 'let (pure)', p: true, g: true, l: false},
  {d: 'let (with non-ghost effects)', p: true, g: false, l: false},
  {d: 'let partial', p: true, g: false, l: false},
  {d: 'function', p: false, g: true, l: true},
  {d: 'let function', p: true, g: true, l: true},
  {d: 'let ghost / let lemma', p: false, g: true, l: false},
  {d: 'let ghost function', p: false, g: true, l: true},
];
const pat = (r: {p: boolean; g: boolean; l: boolean}) => `${r.p ? 'P' : ''}${r.g ? 'G' : ''}${r.l ? 'L' : ''}`;
/** The five patterns the table uses; the two that never appear (logic ⇒ ghost). */
export const USED = Array.from(new Set(TABLE.map(pat)));
export const MISSING = ['L', 'PL'];
if (USED.length !== 5 || TABLE.some(r => r.l && !r.g)) throw new Error('model: table patterns do not match part7-types.py');
