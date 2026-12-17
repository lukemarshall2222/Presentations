// Every computed value Part 17 shows on screen, recomputed here and asserted when the bundle loads.
// Cross-checked against check/part17-negations.py, part17-tasks.py and part17-api.py (re-run: all pass).
const must = (c: boolean, m: string) => { if (!c) throw new Error('model: ' + m); };

// ---- negate and traverse, line by line as on the cards (S4-1, S4-5) ----------------------------
export type F = ['true'] | ['false'] | ['atom', string] | ['pred', string, string] | ['not', F] | ['and' | 'or' | 'implies', F, F] | ['forall' | 'exists', string, F];
const A: F = ['atom', 'A'], B: F = ['atom', 'B'], Cc: F = ['atom', 'C'], Px: F = ['pred', 'P', 'x'];
const map = (fn: (t: F) => F, t: F): F => {
  switch (t[0]) {
    case 'not': return ['not', fn(t[1])];
    case 'and': case 'or': case 'implies': return [t[0], fn(t[1]), fn(t[2])];
    case 'forall': case 'exists': return [t[0], t[1], fn(t[2])];
    default: return t;
  }
};
export const negate = (t: F): F => {
  switch (t[0]) {
    case 'true': return ['false'];
    case 'false': return ['true'];
    case 'not': return t[1];
    case 'and': return ['or', negate(t[1]), negate(t[2])];
    case 'or': return ['and', negate(t[1]), negate(t[2])];
    case 'forall': return ['exists', t[1], negate(t[2])];
    case 'exists': return ['forall', t[1], negate(t[2])];
    default: return ['not', t];
  }
};
export const traverse = (t: F): F => (t[0] === 'not' ? map(traverse, negate(t[1])) : map(traverse, t));
export const traverseFixed = (t: F): F => {
  if (t[0] === 'not') { const u = t[1]; if (u[0] === 'not') return traverseFixed(u[1]); return map(traverseFixed, negate(u)); }
  return map(traverseFixed, t);
};
const eq = (a: F, b: F) => JSON.stringify(a) === JSON.stringify(b);
const not = (t: F): F => ['not', t];

// S4-3 / S4-4: not (A /\ forall x. P x)  =>  not A \/ (exists x. not P x)
export const PAUSE_IN: F = not(['and', A, ['forall', 'x', Px]]);
export const PAUSE_OUT: F = ['or', not(A), ['exists', 'x', not(Px)]];
must(eq(traverse(PAUSE_IN), PAUSE_OUT), 'S4-3 answer');
// S4-5: three stacked negations over B /\ C
const bc: F = ['and', B, Cc];
must(eq(traverse(not(not(not(bc)))), not(bc)), 'S4-5 stuck case');
must(eq(traverseFixed(not(not(not(bc)))), ['or', not(B), not(Cc)]), 'S4-5 fixed case');
must(eq(traverse(not(not(bc))), bc), 'two stacked negations are handled');
// S4-1's rules
must(eq(negate(['and', A, B]), ['or', not(A), not(B)]) && eq(negate(['or', A, B]), ['and', not(A), not(B)]), 'S4-1 and/or');
must(eq(negate(['forall', 'x', Px]), ['exists', 'x', not(Px)]) && eq(negate(['exists', 'x', Px]), ['forall', 'x', not(Px)]), 'S4-1 quantifiers');
must(eq(negate(['true']), ['false']) && eq(negate(not(A)), A) && eq(negate(['implies', A, B]), not(['implies', A, B])), 'S4-1 other cases');

// S4-4: the butterflies, one per valuation of A and of P over a three-element domain
const ev = (t: F, a: boolean, p: boolean[], x = 0): boolean => {
  switch (t[0]) {
    case 'true': return true; case 'false': return false;
    case 'atom': return a; case 'pred': return p[x];
    case 'not': return !ev(t[1], a, p, x);
    case 'and': return ev(t[1], a, p, x) && ev(t[2], a, p, x);
    case 'or': return ev(t[1], a, p, x) || ev(t[2], a, p, x);
    case 'implies': return !ev(t[1], a, p, x) || ev(t[2], a, p, x);
    case 'forall': return [0, 1, 2].every(d => ev(t[2], a, p, d));
    case 'exists': return [0, 1, 2].some(d => ev(t[2], a, p, d));
  }
};
export const WINGS = Array.from({length: 16}, (_, i) => {
  const a = i < 8, p = [0, 1, 2].map(k => ((i % 8) >> (2 - k) & 1) === 0);
  return {a, p, before: ev(PAUSE_IN, a, p), after: ev(PAUSE_OUT, a, p)};
});
must(WINGS.every(w => w.before === w.after), 'S4-4 wings differ');
must(WINGS.filter(w => !w.before).length === 1, 'S4-4: false only when A and every P hold');

// ---- the theory and its tasks (S3-3 to S3-6): a fold that conses each goal's task -----------------
type D = {k: 'decl' | 'use' | 'goal'; n: string};
const THEORY: D[] = [{k: 'goal', n: 'goal1'}, {k: 'decl', n: 'A'}, {k: 'decl', n: 'B'}, {k: 'goal', n: 'goal2'}, {k: 'use', n: 'int.Int'}, {k: 'goal', n: 'goal3'}, {k: 'goal', n: 'goal4'}];
const split = (th: D[]) => {
  let ctx: string[] = [], acc: string[][] = [];
  for (const d of th) { if (d.k === 'goal') acc = [[...ctx, d.n], ...acc]; else ctx = [...ctx, d.n]; }
  return acc;
};
export const TASKS = split(THEORY);
must(TASKS[0][TASKS[0].length - 1] === 'goal4', 'S3-5: goal4 first');
must(JSON.stringify(TASKS.map(t => t[t.length - 1])) === JSON.stringify(['goal4', 'goal3', 'goal2', 'goal1']), 'S3-6 order');
must(JSON.stringify(TASKS[1]) === JSON.stringify(['A', 'B', 'int.Int', 'goal3']), "goal3's task");
/** Contents of a goal's task, by goal number. */
export const taskOf = (n: number) => TASKS[4 - n];

// ---- arithmetic in the examples -------------------------------------------------------------------
must(2 + 2 === 4, 'goal3');
for (let x = -50; x <= 50; x++) must(x * x >= 0, 'goal4');
must(6 * 7 === 42, 'M2 contract: x = 6 gives 42');
must(42 >= 0, 'f2 postcondition');
{ let x = -3; while (x < 100) { must(x <= 100, 'x <= 100 at each test'); x++; } must(x === 100, 'S5-8 postcondition'); }

/** The eight answers, in the order the type lists them. */
export const ANSWERS = ['Valid', 'Invalid', 'Timeout', 'OutOfMemory', 'StepLimitExceeded', 'Unknown', 'Failure', 'HighFailure'] as const;
/** The ten spec fields, in the order the record on the card sets them. */
export const SPEC = ['sp_pre', 'sp_post', 'sp_xpost', 'sp_reads', 'sp_writes', 'sp_alias', 'sp_variant', 'sp_checkrw', 'sp_diverge', 'sp_partial'];
must(ANSWERS.length === 8 && SPEC.length === 10, 'counts spoken');
