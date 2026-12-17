// Values shown on screen, computed here and asserted against check/part5-parse.py and check/part5-meaning.py
// (whose outputs are quoted in the comments). A failed assert stops the bundle.
const assert = (c: boolean, m: string) => { if (!c) throw new Error('part5 model check failed: ' + m); };

// ---------------------------------------------------------------- the reading line: bump's specification
export const BUMP = [
  'let bump (a: array int) : int',
  '  requires { length a > 0 }',
  '  ensures  { 0 <= result < length a }',
  '  ensures  { a[result] = old a[result] + 1 }',
  '  ensures  { forall j. 0 <= j < length a -> j <> result -> a[j] = old a[j] }',
  '= ...',
];
export type Tok = {line: number; col: number; len: number; text: string; i: number};
const TOK = /[A-Za-z_][A-Za-z0-9_']*|\d+|<=|<>|->|[{}()[\]:.<>=+]/g;
export const TOKS: Tok[] = [];
BUMP.slice(0, 5).forEach((ln, line) => {
  for (const m of ln.matchAll(TOK)) TOKS.push({line, col: m.index!, len: m[0].length, text: m[0], i: TOKS.length});
});
assert(TOKS.length === 68, `bump has 68 tokens, got ${TOKS.length}`); // Appendix B: "68 unread"
/** The token on a line at the n-th occurrence of a text (0-based). */
export const tokAt = (line: number, text: string, n = 0) => {
  const t = TOKS.filter(t => t.line === line && t.text === text)[n];
  assert(!!t, `no token ${text}#${n} on line ${line}`);
  return t;
};

// ---------------------------------------------------------------- operator groups by character
export const GROUPS = ['= < > ~', '+ -', '* / \\ %', '! $ & ? @ ^ . : | #'];
const CH: Record<string, number> = {};
GROUPS.forEach((g, i) => g.split(' ').forEach(c => { CH[c] = i + 1; }));
export const groupOf = (op: string) => Math.min(...op.replace(/'+$/, '').split('').map(c => CH[c]));
export const GROUP_COLOR = ['#3fd6c6', '#5b9dff', '#b08cff', '#ff9d4d']; // teal, blue, violet, orange
// part5-parse.py: .*. = 3, ->- = 1, ** = 3, +. = 2, <+> = 1, @@ = 4, +' = 2
([['.*.', 3], ['->-', 1], ['**', 3], ['+.', 2], ['<+>', 1], ['@@', 4], ["+'", 2]] as [string, number][])
  .forEach(([o, g]) => assert(groupOf(o) === g, `group of ${o}`));

// ---------------------------------------------------------------- numbers
export const LITS: [string, number][] = [['255', 255], ['0xFF', 0xff], ['0o377', 0o377], ['0b1111_1111', 0b11111111]];
LITS.forEach(([s, v]) => assert(v === 255 && Number(s.replace(/_/g, '').replace(/^0o/, '0o')) === 255, `literal ${s}`));

// ---------------------------------------------------------------- chains: a = b = c and A <-> B <-> C, all three false / A = B = false, C = true
const eq = (x: boolean, y: boolean) => x === y;
export const CHAIN_FFF = eq(false, false) && eq(false, false);       // a = b /\ b = c
export const LEFT_FFF = eq(eq(false, false), false);                // (a = b) = c
assert(CHAIN_FFF === true && LEFT_FFF === false, 'a = b = c on all-false');
export const IFF_CHAIN = eq(false, false) && eq(false, true);       // (A <-> B) /\ (B <-> C)
export const IFF_NEST = eq(false, eq(false, true));                 // A <-> (B <-> C)
assert(IFF_CHAIN === false && IFF_NEST === true, 'iff chain vs nested');
let differ = 0;
for (const a of [false, true]) for (const b of [false, true]) for (const c of [false, true]) if ((eq(a, b) && eq(b, c)) !== eq(a, eq(b, c))) differ++;
assert(differ === 4, 'iff readings differ on 4 of 8 rows');

// ---------------------------------------------------------------- the function literal
export const LIT_IN = [0, 1, 2, 3, 99];
export const litF = (x: number) => (x === 1 ? 'one' : x === 2 ? 'two' : 'many');
assert(LIT_IN.map(litF).join(',') === 'many,one,two,many,many', 'function literal');

// ---------------------------------------------------------------- old inside a loop: x = 0 on entry, set to 5, loop i = 0..2 adds 1
export const LOOP_ROWS = [0, 1, 2, 3].map(i => ({i, x: 5 + i}));
LOOP_ROWS.forEach(({i, x}) => {
  assert(x === 0 + 5 + i, `old reading at i=${i}`);   // old !x = 0
  assert(x !== 5 + 5 + i, `misreading fails at i=${i}`); // old !x = 5 would fail
  assert(x === 5 + i, `label reading at i=${i}`);     // !x at L = 5
});

// ---------------------------------------------------------------- split rules (one example each, checked in full by part5-meaning.py)
const imp = (a: boolean, b: boolean) => !a || b;
for (const A of [false, true]) for (const B of [false, true]) {
  assert((A && imp(A, B)) === (A && B), '&& as goal');
  assert(imp(imp(B, A) && B, A), 'by is sound');
  assert(imp(A && imp(A, B), A && B), 'so is sound');
}
