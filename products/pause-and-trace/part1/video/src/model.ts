// Small executable models for Part 1. Every value the scenes show comes from here
// (tools/model-test.mjs checks them against check/semantics_check.py's expected results).

// ---------------------------------------------------------------- Problem 1: one fragment, three mechanisms
export type Mode = 'value' | 'reference' | 'name';
export type Store = {i: number; a: Record<number, number>};
/** Runs:  i := 1; a[1] := 10; a[2] := 20; p(a[i])  with  procedure p(x); begin i := 2; x := 0 end.
    Returns the store after each step of p's body (start, after i := 2, after x := 0) and where x := 0 wrote. */
export const runP1 = (mode: Mode) => {
  const st: Store = {i: 1, a: {1: 10, 2: 20}};
  const snap = () => ({i: st.i, a: {...st.a}});
  const loc = () => st.i;                       // the location the actual a[i] denotes now
  const fixed = loc();                          // fixed at the call (reference)
  let local = mode === 'value' ? st.a[loc()] : NaN; // a fresh cell (value)
  const steps = [snap()];
  st.i = 2; steps.push(snap());                 // i := 2
  let wrote: string;
  if (mode === 'value') { local = 0; wrote = 'x (the copy)'; }
  else if (mode === 'reference') { st.a[fixed] = 0; wrote = `a[${fixed}]`; }
  else { const l = loc(); st.a[l] = 0; wrote = `a[${l}]`; } // re-evaluate a[i] at this use
  steps.push(snap());
  return {steps, final: snap(), wrote, local, copied: mode === 'value' ? 10 : null};
};

// ---------------------------------------------------------------- scope: a tiny interpreter
// Statements and expressions for the scope programs; procedures and functions may nest.
type E = {k: 'num'; v: number} | {k: 'var'; n: string} | {k: 'add'; a: E; b: E} | {k: 'call'; f: string; args: E[]};
type Decl = {k: 'var'; n: string; init?: E} | {k: 'fun'; n: string; params: string[]; body: E; locals?: Decl[]; stmts?: S[]};
type S = {k: 'assign'; n: string; e: E} | {k: 'print'; e: E} | {k: 'call'; f: string; args: E[]};
type Env = {vars: Map<string, {v: number} | {fn: Decl; env: Env}>; up: Env | null; name: string};
const lookup = (env: Env | null, n: string): any => { for (let e = env; e; e = e.up) if (e.vars.has(n)) return e.vars.get(n); throw new Error('unbound ' + n); };

/** Runs a program under static (closures keep their defining env) or dynamic (look up the call chain) scope. Returns what it prints / its value. */
const run = (decls: Decl[], main: S[] | E, dynamic: boolean) => {
  const out: number[] = [];
  const global: Env = {vars: new Map(), up: null, name: 'main'};
  const declare = (env: Env, d: Decl) => {
    if (d.k === 'var') env.vars.set(d.n, {v: d.init ? ev(d.init, env) : 0});
    else env.vars.set(d.n, {fn: d, env});
  };
  const call = (f: string, args: number[], env: Env): number => {
    const c = lookup(env, f) as {fn: Decl & {k: 'fun'}; env: Env};
    const fr: Env = {vars: new Map(), up: dynamic ? env : c.env, name: f};
    c.fn.params.forEach((p, i) => fr.vars.set(p, {v: args[i]}));
    (c.fn.locals || []).forEach(d => declare(fr, d));
    (c.fn.stmts || []).forEach(s => exec(s, fr));
    return ev(c.fn.body, fr);
  };
  const ev = (e: E, env: Env): number => e.k === 'num' ? e.v : e.k === 'var' ? (lookup(env, e.n) as {v: number}).v
    : e.k === 'add' ? ev(e.a, env) + ev(e.b, env) : call(e.f, e.args.map(a => ev(a, env)), env);
  const exec = (s: S, env: Env) => {
    if (s.k === 'assign') (lookup(env, s.n) as {v: number}).v = ev(s.e, env);
    else if (s.k === 'print') out.push(ev(s.e, env));
    else call(s.f, s.args.map(a => ev(a, env)), env);
  };
  decls.forEach(d => declare(global, d));
  if (Array.isArray(main)) { main.forEach(s => exec(s, global)); return out; }
  return [ev(main, global)];
};
const N = (v: number): E => ({k: 'num', v}), V = (n: string): E => ({k: 'var', n});
/** x := 1; procedure show; begin print(x) end; procedure p; var x; begin x := 2; show end; p   (local renamed when rename) */
export const showProgram = (dynamic: boolean, rename = false) => {
  const loc = rename ? 'y' : 'x';
  return run([
    {k: 'var', n: 'x', init: N(1)},
    {k: 'fun', n: 'show', params: [], body: N(0), stmts: [{k: 'print', e: V('x')}]},
    {k: 'fun', n: 'p', params: [], body: N(0), locals: [{k: 'var', n: loc}], stmts: [{k: 'assign', n: loc, e: N(2)}, {k: 'call', f: 'show', args: []}]},
  ], [{k: 'call', f: 'p', args: []}], dynamic)[0];
};
/** val x = 1; fun f y = x + y; fun g x = f 0; g 2 */
export const mlG2 = (dynamic: boolean) => run([
  {k: 'var', n: 'x', init: N(1)},
  {k: 'fun', n: 'f', params: ['y'], body: {k: 'add', a: V('x'), b: V('y')}},
  {k: 'fun', n: 'g', params: ['x'], body: {k: 'call', f: 'f', args: [N(0)]}},
], {k: 'call', f: 'g', args: [N(2)]}, dynamic)[0];

// ---------------------------------------------------------------- frames and links
/** Program nesting: procedure -> the procedure that encloses it in the text. */
export const ENCLOSING: Record<string, string | null> = {main: null, p: 'main', q: 'main'};
export type Frame = {i: number; proc: string; control: number | null; access: number | null};
/** Pushes frames for a chain of calls (each calls the next). The access link of a new frame is the nearest frame
    of the callee's enclosing procedure, found by following access links from the caller (static-chain rule). */
export const frames = (calls: string[]): Frame[] => {
  const st: Frame[] = [];
  calls.forEach((proc, i) => {
    if (i === 0) { st.push({i, proc, control: null, access: null}); return; }
    const enc = ENCLOSING[proc];
    let a: number | null = i - 1;
    while (a !== null && st[a].proc !== enc) a = st[a].access;
    st.push({i, proc, control: i - 1, access: a});
  });
  return st;
};

// ---------------------------------------------------------------- adder: a closure
export const adder = (n: number) => ({code: 'fn x => x + n', env: {n}, apply: (x: number) => x + n});

// ---------------------------------------------------------------- swap without a temporary, on cells
/** procedure swap(var x, y); begin x := x + y; y := x - y; x := x - y end. xc, yc are cell names (equal = aliased).
    Returns the store after each line. */
export const swapTrace = (store: Record<string, number>, xc: string, yc: string) => {
  const s = {...store};
  const after: Record<string, number>[] = [];
  s[xc] = s[xc] + s[yc]; after.push({...s});
  s[yc] = s[xc] - s[yc]; after.push({...s});
  s[xc] = s[xc] - s[yc]; after.push({...s});
  return after;
};

// ---------------------------------------------------------------- reachability for the collector picture
export const HEAP = {cells: ['c1', 'c2', 'c3', 'c4', 'c5'], roots: ['c1'], edges: [['c1', 'c2'], ['c1', 'c3'], ['c2', 'c4'], ['c3', 'c4'], ['c5', 'c3']] as [string, string][]};
/** Cells reachable from the roots; c4 is reached twice (c2 and c3 both point to it: an alias). */
export const reachable = (h = HEAP) => {
  const seen = new Set(h.roots); const q = [...h.roots];
  while (q.length) { const c = q.shift()!; for (const [a, b] of h.edges) if (a === c && !seen.has(b)) { seen.add(b); q.push(b); } }
  return h.cells.filter(c => seen.has(c));
};
