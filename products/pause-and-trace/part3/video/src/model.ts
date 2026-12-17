// Small executable models for Part 3. Every value the scenes show comes from here or from prolog.ts
// (check/model-test.ts checks them against the results check/semantics_check.py, check/mgu.py,
// check/prolog_check.py and check/ml/answers.ml assert).
import {ask, solText, LIB, EVEN, ADDSTO, CLIQUE, COLOR1, COLOR2, G} from './prolog';

// ---------------------------------------------------------------- Problem 1: a loop from an invariant
/** The function as defined: 0 if v = 0 or w = 0; f(v, w/2) * v if w even; f(v-1, w-1) + v if w odd. */
export const f = (v: number, w: number): number => v === 0 || w === 0 ? 0 : w % 2 === 0 ? f(v, w / 2) * v : f(v - 1, w - 1) + v;
export type LoopRow = {v: number; w: number; x: number; y: number; branch?: 'even' | 'odd'};
/** Runs the loop and returns (v, w, x, y) before the first test and after every pass. The invariant and the
    variant are asserted on every pass. */
export const loopTrace = (v0: number, w0: number): LoopRow[] => {
  let v = v0, w = w0, x = 1, y = 0; const rows: LoopRow[] = [{v, w, x, y}];
  const target = f(v0, w0);
  while (v !== 0 && w !== 0) {
    const ow = w; let branch: 'even' | 'odd';
    if (w % 2 === 0) { x = x * v; w = Math.floor(w / 2); branch = 'even'; }
    else { y = y + v * x; v = v - 1; w = w - 1; branch = 'odd'; }
    if (!(f(v, w) * x + y === target && v >= 0 && w >= 0)) throw new Error('invariant broken');
    if (!(w >= 0 && w < ow)) throw new Error('variant did not drop');
    rows.push({v, w, x, y, branch});
  }
  return rows;
};
export const F35 = loopTrace(3, 5);          // (3,5,1,0) (2,4,1,3) (2,2,2,3) (2,1,4,3) (1,0,4,11)

// ---------------------------------------------------------------- Problem 2: CPS append, reverse, fib
type L = null | [number, L];
const mk = (xs: number[]): L => xs.reduceRight<L>((r, x) => [x, r], null);
const tolist = (l: L): number[] => { const o: number[] = []; while (l) { o.push(l[0]); l = l[1]; } return o; };
/** CPS append and reverse with counters for cons cells and continuation closures built. */
export const cpsCosts = (n: number) => {
  const c = {cons: 0, closure: 0};
  const cons = (x: number, l: L): L => { c.cons++; return [x, l]; };
  const clo = <T,>(fn: T): T => { c.closure++; return fn; };
  const appendc = (l1: L, l2: L, k: (r: L) => L): L => l1 === null ? k(l2) : appendc(l1[1], l2, clo((r: L) => k(cons(l1[0], r))));
  const reversec = (l: L, k: (r: L) => L): L => l === null ? k(null) : reversec(l[1], clo((r: L) => appendc(r, cons(l[0], null), k)));
  const xs = Array.from({length: n}, (_, i) => i + 1);
  const r1 = tolist(reversec(mk(xs), r => r)); const cps = {...c};
  c.cons = 0; c.closure = 0;
  let l1 = mk(xs), l2: L = null; while (l1) { l2 = cons(l1[0], l2); l1 = l1[1]; }
  const rev = {...c};
  if (tolist(l2).join() !== r1.join()) throw new Error('reverse disagrees');
  return {cps, rev, result: r1};
};
export const COST10 = cpsCosts(10);           // cps {cons 55, closure 55}, rev {cons 10, closure 0}
/** append [1,2] [3] in CPS, recorded as a bucket brigade: the continuations made (outermost first) and the values
    handed along when they are called. */
export const appendBrigade = (a: number[], b: number[]) => {
  const made: number[] = []; const handed: number[][] = [];
  const appendc = (l1: number[], l2: number[], k: (r: number[]) => number[]): number[] => {
    if (!l1.length) { handed.push(l2); return k(l2); }
    const [x, ...rest] = l1; made.push(x);
    return appendc(rest, l2, r => { const v = [x, ...r]; handed.push(v); return k(v); });
  };
  const result = appendc(a, b, r => r);
  return {made, handed, result};             // made [1,2]; handed [3] → [2,3] → [1,2,3]
};
export const BRIGADE = appendBrigade([1, 2], [3]);
/** fib in CPS, from the corrected definition fib n = fib (n-1) + fib (n-2). */
export const fibc = (n: number, k: (r: number) => number): number => n === 0 || n === 1 ? k(1) : fibc(n - 1, a => fibc(n - 2, b => k(a + b)));
export const FIB10 = fibc(10, r => r);       // 89
const fibPlain = (n: number): number => n < 2 ? 1 : fibPlain(n - 1) + fibPlain(n - 2);
export const FIB_AGREE = Array.from({length: 16}, (_, n) => n).every(n => fibc(n, r => r) === fibPlain(n));

// ---------------------------------------------------------------- Problem 3: summing a tree
export type BT = null | {i: number; l: BT; r: BT};
const N = (i: number, l: BT, r: BT): BT => ({i, l, r});
/** Node(1, Node(2, Empty, Node(4, Empty, Empty)), Node(3, Empty, Empty)) */
export const TREE: BT = N(1, N(2, null, N(4, null, null)), N(3, null, null));
export const sumtree = (t: BT): number => t === null ? 0 : t.i + sumtree(t.l) + sumtree(t.r);
export type Todo = {kind: 'add' | 'tick'; id: number; text: string; node: number; value?: number};
/** sumtree_cps, recording its to-do list: an entry is added when a continuation is made, and ticked off when it
    is called. */
export const sumtreeCps = (t: BT) => {
  const ev: Todo[] = []; let ids = 0;
  const go = (t: BT, k: (s: number) => number): number => {
    if (t === null) return k(0);
    const id1 = ids++;
    ev.push({kind: 'add', id: id1, text: `then sum ${t.i}'s right subtree`, node: t.i});
    return go(t.l, sl => {
      ev.push({kind: 'tick', id: id1, text: '', node: t.i, value: sl});
      const id2 = ids++;
      ev.push({kind: 'add', id: id2, text: `then add ${t.i} + ${sl} + sr and pass it on`, node: t.i});
      return go(t.r, sr => { ev.push({kind: 'tick', id: id2, text: `${t.i} + ${sl} + ${sr} = ${t.i + sl + sr}`, node: t.i, value: t.i + sl + sr}); return k(t.i + sl + sr); });
    });
  };
  const sum = go(t, x => x);
  return {sum, ev};
};
export const SUMCPS = sumtreeCps(TREE);       // 10, the same as sumtree(TREE)

// ---------------------------------------------------------------- Problem 4: a conditional that isn't one
/** fact n = cond(n=0, 1, n * fact (n-1)) with every argument evaluated first: the calls made before the stack runs
    out (cut off at `limit`). */
export const eagerFactCalls = (n: number, limit = 12) => {
  const calls: number[] = [];
  const cond = (b: boolean, l: number, r: number) => b ? l : r;
  const fact = (m: number): number => { calls.push(m); if (calls.length >= limit) throw new RangeError('stack'); return cond(m === 0, 1, m * fact(m - 1)); };
  try { fact(n); return {calls, ended: 'value' as const}; } catch { return {calls, ended: 'stack' as const}; }
};
export const EAGER = eagerFactCalls(2);       // calls 2, 1, 0, -1, -2, … ; never chooses the base case
const condLazy = (b: boolean, l: () => number, r: () => number) => b ? l() : r();
const fact2 = (n: number): number => condLazy(n === 0, () => 1, () => n * fact2(n - 1));
export const LAZY2 = fact2(2);                // 2

// ---------------------------------------------------------------- Problems 5 and 6: unification with the occurs check
export type Tm = string | [string, ...Tm[]];   // variables are capitalised strings
const isVar = (t: Tm) => typeof t === 'string' && /^[A-Z]/.test(t);
const walk = (t: Tm, s: Map<string, Tm>): Tm => { while (typeof t === 'string' && isVar(t) && s.has(t)) t = s.get(t)!; return t; };
const occurs = (v: string, t: Tm, s: Map<string, Tm>): boolean => { t = walk(t, s); if (t === v) return true; return Array.isArray(t) && t.slice(1).some(a => occurs(v, a as Tm, s)); };
export const resolve = (t: Tm, s: Map<string, Tm>): Tm => { t = walk(t, s); return Array.isArray(t) ? [t[0], ...t.slice(1).map(a => resolve(a as Tm, s))] as Tm : t; };
export const show = (t: Tm): string => Array.isArray(t) ? `${t[0]}(${t.slice(1).map(a => show(a as Tm)).join(', ')})` : t;
export type UStep = {eq: string; bind?: string};
/** Robinson-style unification of a set of equations, with the occurs check. Returns the mgu (resolved), or why
    it fails, and the steps that involve a variable. */
export const unify = (eqs: [Tm, Tm][]) => {
  const s = new Map<string, Tm>(); const work = [...eqs]; const steps: UStep[] = [];
  while (work.length) {
    const [a0, b0] = work.shift()!;
    if (isVar(a0) || isVar(b0)) steps.push({eq: `${show(a0)} = ${show(b0)}`});
    const a = walk(a0, s), b = walk(b0, s);
    if (JSON.stringify(a) === JSON.stringify(b)) continue;
    if (isVar(a) || isVar(b)) {
      const [v, t] = isVar(a) ? [a as string, b] : [b as string, a];
      if (occurs(v, t, s)) return {mgu: null, why: `occurs check: ${v} in ${show(resolve(t, s))}`, kind: 'cycle' as const, steps};
      s.set(v, t); steps[steps.length - 1].bind = `${v} ↦ ${show(t)}`; continue;
    }
    if (Array.isArray(a) && Array.isArray(b) && a[0] === b[0] && a.length === b.length) { work.unshift(...a.slice(1).map((x, i) => [x, b[i + 1]] as [Tm, Tm])); continue; }
    return {mgu: null, why: `clash: ${show(resolve(a, s))} vs ${show(resolve(b, s))}`, kind: 'clash' as const, steps};
  }
  const mgu = [...s.keys()].map(v => [v, show(resolve(v, s))] as [string, string]);
  return {mgu, why: 'ok', kind: 'ok' as const, steps, instances: eqs.map(([a]) => show(resolve(a, s)))};
};
const f_ = (...a: Tm[]): Tm => ['f', ...a]; const g_ = (...a: Tm[]): Tm => ['g', ...a]; const h_ = (...a: Tm[]): Tm => ['h', ...a];
export const U_FX = unify([[f_('X'), 'X']]);
export const U1 = unify([[f_('X', g_('X')), f_(g_('Y'), g_(g_(h_('Z'))))], [g_('a'), g_('W')]]);
export const U2 = unify([[f_('X', g_('X')), f_(g_('a'), g_(h_('a')))]]);
export const U3 = unify([[f_('X', 'Y'), f_(g_('Y'), g_('X'))]]);

// ---------------------------------------------------------------- Problem 5: patterns, run on the Prolog engine
/** One unification query: its answer line in SWI style. */
export const unifyLine = (q: string) => {
  const r = ask('', q, 3);
  return r.sols.length ? r.sols.map(s => s.length ? s.map(([n, v]) => `${n} = ${v}`).join(', ') : 'true').join(' ; ') : 'false';
};
export const PAT = {
  b3: unifyLine('[_,_,_] = [a,f(b),[c]]'), b2: unifyLine('[_,_,_] = [a,b]'), bT: unifyLine('[_,_,_] = [a|T]'),
  caba: unifyLine('[X,Y,X|_] = [a,b,a]'), cabc: unifyLine('[X,Y,X|_] = [a,b,c]'), clong: unifyLine('[X,Y,X|_] = [a,b,a,d,e]'),
  cZ: unifyLine('[X,Y,X|_] = [f(Z),b,f(c)]'), a0: unifyLine('[] = []'), a1: unifyLine('[] = [a]'),
};
export const EVENQ = Object.fromEntries(['[]', '[1,[2]]', '1', '[1,2,3]', '[a,b,c,d]'].map(a => [a, ask(EVEN, `isEvenLength(${a})`).sols.length > 0]));

// ---------------------------------------------------------------- Problem 7: addsto
const ADD = ask(ADDSTO, 'addsto(5, [1,2,3,4,2], L)', 10);
export const ADDSTO_ANS = ADD.sols.map(s => s[0][1]);   // [1,2,2] [1,4] [2,3] [3,2]
export const ADDSTO_DONE = ADD.status === 'no';
/** The same search as the three clauses (take first, then skip), as index paths: which tiles each answer takes. */
export const addstoPaths = (n: number, xs: number[]) => {
  const out: number[][] = [];
  const go = (k: number, left: number, took: number[]) => {
    if (k === xs.length) { if (left === 0) out.push(took); return; }
    go(k + 1, left - xs[k], [...took, k]);
    go(k + 1, left, took);
  };
  go(0, n, []);
  return out;
};
export const ADD_LIST = [1, 2, 3, 4, 2];
export const ADD_PATHS = addstoPaths(5, ADD_LIST);

// ---------------------------------------------------------------- Problem 8: cliques
const CL = LIB + '\n' + CLIQUE;
const EDGES = '[(1,[2,3]), (2,[1,3,4]), (3,[1,2,4]), (4,[2,3])]';
export const CAND2 = ask(CL, 'sublist([1,2,3,4], C), length(C, 2)', 20).sols.map(s => s[0][1]);
export const CAND2_OK = CAND2.map(c => ask(CL, `connected(${c}, ${EDGES})`, 1).sols.length > 0);
const cl = (q: string) => { const r = ask(CL, q, 20); return {ans: r.sols.map(s => s.length ? s[0][1] : 'true'), done: r.status === 'no'}; };
export const CLQ2 = cl(`clique(${G}, 2, C)`);
export const CLQ3 = cl(`clique(${G}, 3, C)`);
export const CLQ4 = cl(`clique(${G}, 4, C)`);
export const CLQ123 = cl(`clique(${G}, 3, [1,2,3])`);
export const CLQ213 = cl(`clique(${G}, 3, [2,1,3])`);
export const GRAPH = {nodes: [1, 2, 3, 4], nbrs: {1: [2, 3], 2: [1, 3, 4], 3: [1, 2, 4], 4: [2, 3]} as Record<number, number[]>};

// ---------------------------------------------------------------- Problem 9: colouring
const C1 = LIB + '\n' + COLOR1, C2 = LIB + '\n' + COLOR2;
export const COLORS = ['red', 'blue', 'green'];
const parseCol = (s: string) => Object.fromEntries([...s.matchAll(/\((\d),(\w+)\)/g)].map(m => [+m[1], m[2]])) as Record<number, string>;
/** All 81 candidate colourings, in the order assign/3 generates them. */
export const CAND81 = ask(C1, 'assign([1,2,3,4], [red,blue,green], C)', 100).sols.map(s => parseCol(s[0][1]));
export const CAND81_OK = CAND81.map(c => ask(C1, `good(${EDGES}, [(1,${c[1]}),(2,${c[2]}),(3,${c[3]}),(4,${c[4]})])`, 1).sols.length > 0);
const colAns = (prog: string, cols: string) => { const r = ask(prog, `color_graph(${G}, ${cols}, Coloring)`, 20); return {ans: r.sols.map(s => s[0][1]), done: r.status === 'no'}; };
export const COL1 = colAns(C1, '[red,blue,green]');
export const COL1_2 = colAns(C1, '[red,blue]');
export const COL2 = colAns(C2, '[red,blue,green]');
export const COL2_2 = colAns(C2, '[red,blue]');
/** Pruning while generating (COLOR2's order: node 4 first, then 3, 2, 1, each checked against its coloured
    neighbours). For each of the 81 cells: the depth at which its partial colouring is first rejected (1 = node 3's
    choice clashes with node 4, so its whole row of 9 is shut; 2 = node 2's, its band of 3; 3 = node 1's, the cell
    alone), or 0 if it survives. */
export const PRUNE = CAND81.map(c => {
  const order = [4, 3, 2, 1];
  for (let d = 1; d < 4; d++) {
    const n = order[d], done = order.slice(0, d);
    if (GRAPH.nbrs[n].some(m => done.includes(m) && c[m] === c[n])) return d;
  }
  return 0;
});
export const showCol = (c: Record<number, string>) => `[(1,${c[1]}),(2,${c[2]}),(3,${c[3]}),(4,${c[4]})]`;
export {solText};
/** The "natural" forward order (member before the recursive call), for comparison: the same six, in another order. */
const COLOR_FWD = COLOR1.replace('assign(Ns, Colors, Rest), member(C, Colors).', 'member(C, Colors), assign(Ns, Colors, Rest).');
export const COLF = colAns(LIB + '\n' + COLOR_FWD, '[red,blue,green]');
// ---------------------------------------------------------------- toolkit I's small search, and the recap
const P_SMALL = 'p(1).\np(2).\np(3).';
export const SMALL = {prog: P_SMALL, xs: ask(P_SMALL, 'p(X)', 5).sols.map(s => +s[0][1]), first: ask(P_SMALL, 'p(X), X > 1', 1).sols.map(s => s[0][1])[0]};
export const SMALL_OK = SMALL.xs.map(x => ask('', `${x} > 1`, 1).sols.length > 0);
export const LESSONS = ['invariant first, loop second', 'CPS moves the stack into closures', 'start with the identity', 'arguments first', 'patterns as constraints', 'clash or occurs', 'take it or leave it', 'generate, then test', 'test while you generate'];
const LES = ask(LESSONS.map(l => `lesson('${l}').`).join('\n'), 'lesson(L)', 20);
export const LESSON_ANS = LES.sols.map(s => s[0][1]);
export const LESSON_DONE = LES.status === 'no';
