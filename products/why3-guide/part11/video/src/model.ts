// Every computed value shown on screen in Part 11, recomputed here and asserted at load.
// The same results come from check/part11-*.py (run with python3 -I): strategy 19 checks,
// replay 10, smoke 515, session 88, all passing.

const assert = (c: boolean, msg: string) => { if (!c) throw new Error('model.ts: ' + msg); };

// ---- the strategy language: a tiny interpreter (c, |, t … lab, g lab, lab:, exit) ---------------
export type SGoal = {id: string; needs: Record<string, number>; split?: SGoal[]};
export const L2 = `start:
c Z3,4.8.4, 1 1000
c Alt-Ergo,2.3.0, 1 1000
c CVC4,1.7, 1 1000
t split_vc start
c Z3,4.8.4, 10 4000 | Alt-Ergo,2.3.0, 10 4000 | CVC4,1.7, 10 4000`;
type Ins = {k: 'c'; calls: {p: string; t: number}[]} | {k: 't'; n: string; lab: string} | {k: 'g'; lab: string} | {k: 'label'; lab: string};
const parse = (src: string): Ins[] => src.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
  if (/^[A-Za-z_]+:$/.test(l)) return {k: 'label', lab: l.slice(0, -1)};
  if (l.startsWith('c ')) return {k: 'c', calls: l.slice(2).split('|').map(s => { const m = /^\s*([^,]+),[^,]*,[^ ]*\s+(\d+)\s+\d+\s*$/.exec(s)!; return {p: m[1], t: +m[2]}; })};
  const [k, a, b] = l.split(/\s+/);
  return k === 't' ? {k: 't', n: a, lab: b} : {k: 'g', lab: a};
});
/** Runs a program on a goal; returns whether it was proved and how many prover starts each goal caused. */
export const runStrategy = (src: string, g: SGoal, starts: Record<string, number> = {}, pc0 = 0): {ok: boolean; starts: Record<string, number>} => {
  const P = parse(src);
  const labelAt = (lab: string) => lab === 'exit' ? P.length : P.findIndex(i => i.k === 'label' && i.lab === lab);
  let pc = pc0;
  while (pc < P.length) {
    const i = P[pc];
    if (i.k === 'label') { pc++; continue; }
    if (i.k === 'g') { pc = labelAt(i.lab); continue; }
    if (i.k === 'c') {
      starts[g.id] = (starts[g.id] ?? 0) + i.calls.length;
      if (i.calls.some(c => (g.needs[c.p] ?? Infinity) <= c.t)) return {ok: true, starts};
      pc++; continue;
    }
    if (i.n === 'split_vc' && g.split) {
      let ok = true;
      for (const s of g.split) ok = runStrategy(src, s, starts, labelAt(i.lab)).ok && ok;
      return {ok, starts};
    }
    pc++;   // a transformation that changes nothing fails: go on to the next line
  }
  return {ok: false, starts};
};
// the pause in S4-4: G splits into A and B; Alt-Ergo proves A in 1 s; B needs Z3 for 8 s and won't split
const A: SGoal = {id: 'A', needs: {'Alt-Ergo': 1}};
const B: SGoal = {id: 'B', needs: {Z3: 8}};
const G: SGoal = {id: 'G', needs: {}, split: [A, B]};
const run = runStrategy(L2, G);
export const PAUSE_S44 = {total: Object.values(run.starts).reduce((a, b) => a + b, 0), G: run.starts.G, A: run.starts.A, B: run.starts.B, ok: run.ok};
assert(PAUSE_S44.total === 11 && PAUSE_S44.G === 3 && PAUSE_S44.A === 2 && PAUSE_S44.B === 6 && PAUSE_S44.ok, 'S4-4: 11 prover starts (3 + 2 + 6)');

// ---- replay: exit codes and the saving rule -----------------------------------------------------
type R = 'valid' | 'unknown';
export const replay = (before: R[], after: R[], force = false) => {
  const same = before.every((r, i) => r === after[i]);
  const allProved = after.every(r => r === 'valid');
  return {exit: same ? 0 : 1, saved: force ? same : same && allProved};
};
const TEN: R[] = [...Array(9).fill('valid'), 'unknown'];
export const PAUSE_S23 = {...replay(TEN, TEN), forced: replay(TEN, TEN, true).saved};
assert(PAUSE_S23.exit === 0 && PAUSE_S23.saved === false && PAUSE_S23.forced === true, 'S2-3: exit 0, not saved, saved with --force');

// ---- --time-factor ----------------------------------------------------------------------------
export const TIMES = [0.4, 1.1, 0.2];
const r1 = (x: number) => Math.round(x * 10) / 10;
export const LIMIT10 = TIMES.map(t => r1(t * 10));
export const LIMIT30 = TIMES.map(t => r1(t * 30));
assert(LIMIT10.join() === '4,11,2' && LIMIT30.join() === '12,33,6', 'time-factor arithmetic');

// ---- session statistics for the three-goal file --------------------------------------------------
type SG = {name: string; tries: {p: string; ok: boolean}[]; sub?: SG[]};
export const HELLO: SG[] = [
  {name: 'G1', tries: [{p: 'Alt-Ergo 2.1.0', ok: true}]},
  {name: 'G2', tries: [{p: 'Alt-Ergo 2.1.0', ok: false}], sub: [
    {name: 'G2.0', tries: [{p: 'Alt-Ergo 2.1.0', ok: false}, {p: 'Coq 8.11.2', ok: false}]},
    {name: 'G2.1', tries: [{p: 'Alt-Ergo 2.1.0', ok: true}]},
  ]},
  {name: 'G3', tries: [{p: 'Alt-Ergo 2.1.0', ok: true}]},
];
const proved = (g: SG): boolean => g.tries.some(t => t.ok) || (!!g.sub && g.sub.every(proved));
const subs = HELLO.flatMap(g => g.sub ?? []);
const all = [...HELLO, ...subs];
const per = (p: string) => ({n: all.flatMap(g => g.tries).filter(t => t.p === p).length, ok: all.flatMap(g => g.tries).filter(t => t.p === p && t.ok).length});
export const STATS = {
  root: {total: HELLO.length, proved: HELLO.filter(proved).length},
  sub: {total: subs.length, proved: subs.filter(proved).length},
  notProved: all.filter(g => !g.sub && !proved(g)).map(g => g.name),
  alt: per('Alt-Ergo 2.1.0'), coq: per('Coq 8.11.2'),
};
assert(STATS.root.total === 3 && STATS.root.proved === 2 && STATS.sub.total === 2 && STATS.sub.proved === 1, 'session stats: 3/2 and 2/1');
assert(STATS.notProved.join() === 'G2.0', 'not proved: G2.0 only');
assert(STATS.alt.n === 5 && STATS.alt.ok === 3 && STATS.coq.n === 1 && STATS.coq.ok === 0, 'prover stats: Alt-Ergo 5/3, Coq 1/0');

// ---- smoke detection: the three forms of the source's example goal ----------------------------
export const SMOKE = {
  goal: 'Goal G : forall x:int. q x -> (p1 x \\/ p2 x)',
  top: 'Goal G : ~ (forall x:int. q x -> (p1 x \\/ p2 x))',
  deep: 'Goal G : forall x:int. q x -> ~ (p1 x \\/ p2 x)',
};
