// Computed values shown on screen, asserted against check/part9-*.py (which pass 1,679 + 889 + 153 checks).

/** CNF of (A1 /\ B1) \/ ... \/ (An /\ Bn): one clause per choice of A or B from each pair (2^n clauses). */
export const cnf = (n: number): string[] => {
  const out: string[] = [];
  for (let m = 0; m < 1 << n; m++) {
    const lits = Array.from({length: n}, (_, i) => `${(m >> (n - 1 - i)) & 1 ? 'B' : 'A'}${i + 1}`);
    out.push(lits.join(' \\/ '));
  }
  return out;
};
// check/part9-split.py: "n = 3: split_goal 1 goal(s), split_goal_full 8 clauses", "n = 4: ... 16 clauses"
if (cnf(3).length !== 8 || cnf(4).length !== 16) throw new Error('cnf counts');
if (cnf(3)[0] !== 'A1 \\/ A2 \\/ A3' || cnf(3)[7] !== 'B1 \\/ B2 \\/ B3') throw new Error('cnf ends');

/** The five goals of the chain, copied from the source (reproduced by check/part9-split.py). */
export const CHAIN = [
  'goal G1 : exists x. P x',
  'goal G2 : forall x. P x -> Q x               (* side-condition *)',
  'goal G3 : forall x. P x -> Q x -> T x        (* side-condition *)',
  'goal G4 : forall x. P x -> Q x -> T x -> R x (* side-condition *)',
  'goal G5 : (exists x. P x /\\ Q x /\\ R x) -> A (* side-condition *)',
];
/** Which earlier goals each goal rests on (its hypotheses P, Q, T, R are the conclusions of those goals). */
export const RESTS: number[][] = [[], [0], [0, 1], [0, 1, 2], [0, 1, 3]];

/** apply t with c,0: the variables apply can't infer, in quantifier order, and the goals left (check/part9-apply.py). */
export const QUANT = ['x', 'y', 'z', 'k'];
export const MATCHED: Record<string, string> = {x: 'a', z: 'b'};
export const LEFTOVER = QUANT.filter(v => !(v in MATCHED));
if (LEFTOVER.join() !== 'y,k') throw new Error('leftover');
const fill = (order: string[], vals: string[]) => {
  const s: Record<string, string> = {...MATCHED};
  order.forEach((v, i) => (s[v] = vals[i]));
  // premises of t: k = k -> x = y -> y = z
  return [`${s.k} = ${s.k}`, `${s.x} = ${s.y}`, `${s.y} = ${s.z}`];
};
export const GOALS_OK = fill(LEFTOVER, ['c', '0']);
export const GOALS_BAD = fill(['k', 'y'], ['c', '0']);
if (GOALS_OK.join('|') !== '0 = 0|a = c|c = b') throw new Error('apply with order');
if (GOALS_BAD.join('|') !== 'c = c|a = 0|0 = b') throw new Error('apply other order');
/** Provable from ac: a = c and cb: c = b? (a = 0 and 0 = b are not: check/part9-apply.py finds a model.) */
export const OK_BAD = [true, false, false];
