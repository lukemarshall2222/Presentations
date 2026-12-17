// The Prolog engine: a port of check/miniprolog.py. Pure TypeScript, no React, so tools and tests can import it.
// ================================================================ terms
export class Var { static n = 0; id: number; ref: Term | null = null; constructor(public name: string) { this.id = ++Var.n; } }
export class Str { constructor(public name: string, public args: Term[]) {} }
export type Term = Var | Str | string | number;
export const deref = (t: Term): Term => { while (t instanceof Var && t.ref !== null) t = t.ref; return t; };
export const mklist = (items: Term[], tail: Term = '[]'): Term => items.reduceRight<Term>((r, x) => new Str('.', [x, r]), tail);

// ================================================================ parser
const TOK = /\s*(?:(%[^\n]*)|(\d+)|([A-Z_][A-Za-z0-9_]*)|([a-z][A-Za-z0-9_]*)|('[^']*')|(:-|\?-|=:=|\\=|=<|>=|[-+*\/<>=])|(\.(?=\()|\.(?!\())|([\[\]\(\)\|,!]))/y;
type Tok = [string, any];
const tokenize = (s: string): Tok[] => {
  const out: Tok[] = []; let pos = 0;
  for (;;) {
    TOK.lastIndex = pos;
    const m = TOK.exec(s);
    if (!m || TOK.lastIndex === pos) {
      if (s.slice(pos).trim()) throw new Error('prolog syntax at ' + s.slice(pos, pos + 20));
      out.push(['end', null]); return out;
    }
    pos = TOK.lastIndex;
    const [, com, num, v, atom, q, op, dot, p] = m;
    if (com) continue;
    if (num) out.push(['num', +num]);
    else if (v) out.push(['var', v]);
    else if (atom) out.push(['atom', atom]);
    else if (q) out.push(['atom', q.slice(1, -1)]);
    else if (op) out.push(['op', op]);
    else if (dot) out.push(s[pos] === '(' ? ['fdot', '.'] : ['stop', '.']);
    else if (p) out.push(['p', p]);
  }
};
const INFIX: Record<string, [number, string]> = {':-': [1200, 'xfx'], ',': [1000, 'xfy'], '=': [700, 'xfx'], '\\=': [700, 'xfx'], is: [700, 'xfx'], '<': [700, 'xfx'], '>': [700, 'xfx'], '=<': [700, 'xfx'], '>=': [700, 'xfx'], '=:=': [700, 'xfx'], '+': [500, 'yfx'], '-': [500, 'yfx'], '*': [400, 'yfx'], '/': [400, 'yfx']};
class Parser {
  t: Tok[]; i = 0; vars = new Map<string, Var>();
  constructor(text: string) { this.t = tokenize(text); }
  peek() { return this.t[this.i]; }
  next() { return this.t[this.i++]; }
  is(k: string, v?: any) { const [a, b] = this.peek(); return a === k && (v === undefined || b === v); }
  expect(k: string, v?: any) { const [a, b] = this.next(); if (a !== k || (v !== undefined && b !== v)) throw new Error(`expected ${k} ${v ?? ''}, got ${a} ${b}`); }
  infixOp(): string | null {
    const [k, v] = this.peek();
    if (k === 'op' && v in INFIX) return v;
    if (k === 'p' && v === ',') return ',';
    if (k === 'atom' && v === 'is') return 'is';
    return null;
  }
  parse(maxp = 1200): Term {
    let left = this.primary(); let leftp = 0;
    for (;;) {
      const op = this.infixOp(); if (op === null) break;
      const [p, typ] = INFIX[op]; if (p > maxp) break;
      const la = typ[0] === 'x' ? p - 1 : p; if (leftp > la) break;
      this.next();
      const right = this.parse(typ[2] === 'x' ? p - 1 : p);
      left = new Str(op, [left, right]); leftp = p;
    }
    return left;
  }
  arglist(): Term[] { const a = [this.parse(999)]; while (this.is('p', ',')) { this.next(); a.push(this.parse(999)); } return a; }
  primary(): Term {
    const [k, v] = this.next();
    if (k === 'num') return v;
    if (k === 'var') { if (v === '_') return new Var('_'); if (!this.vars.has(v)) this.vars.set(v, new Var(v)); return this.vars.get(v)!; }
    if (k === 'atom' || k === 'fdot' || (k === 'op' && this.is('p', '('))) {
      if (this.is('p', '(')) { this.next(); const a = this.arglist(); this.expect('p', ')'); return new Str(v, a); }
      return v;
    }
    if (k === 'op' && v === '-' && this.peek()[0] === 'num') return -this.next()[1];
    if (k === 'p' && v === '!') return '!';
    if (k === 'p' && v === '(') { const t = this.parse(1200); this.expect('p', ')'); return t; }
    if (k === 'p' && v === '[') {
      if (this.is('p', ']')) { this.next(); return '[]'; }
      const items = this.arglist(); let tail: Term = '[]';
      if (this.is('p', '|')) { this.next(); tail = this.parse(999); }
      this.expect('p', ']');
      return mklist(items, tail);
    }
    throw new Error(`prolog: unexpected ${k} ${v}`);
  }
}
const conj = (t: Term): Term[] => (t instanceof Str && t.name === ',' && t.args.length === 2) ? [...conj(t.args[0]), ...conj(t.args[1])] : [t];
type Clause = [Term, Term[]];
const parseClauses = (text: string): Clause[] => {
  const p = new Parser(text); const out: Clause[] = [];
  while (p.peek()[0] !== 'end') {
    p.vars = new Map(); const t = p.parse(); p.expect('stop');
    if (t instanceof Str && t.name === ':-' && t.args.length === 2) out.push([t.args[0], conj(t.args[1])]); else out.push([t, []]);
  }
  return out;
};
const parseQuery = (text: string): [Term[], Map<string, Var>] => {
  let s = text.trim(); if (s.startsWith('?-')) s = s.slice(2); if (!s.trimEnd().endsWith('.')) s += ' .';
  const p = new Parser(s); const t = p.parse(); p.expect('stop');
  return [conj(t), p.vars];
};

// ================================================================ printing
/** Prints a term in Prolog notation. names gives each unbound variable its printed name (fresh ones become _1, _2, …). */
export const showT = (t0: Term, names: Map<Var, string>, budget = 40, fresh?: () => string): string => {
  const t = deref(t0);
  if (t instanceof Var) { if (!names.has(t)) names.set(t, fresh ? fresh() : `_${names.size + 1}`); return names.get(t)!; }
  if (typeof t === 'number') return String(t);
  if (typeof t === 'string') return t;
  if (t.name === '.' && t.args.length === 2) {
    const items: string[] = []; let x: Term = t; let n = 0;
    while (x instanceof Str && x.name === '.' && x.args.length === 2) {
      if (n >= budget) return '[' + items.join(',') + ',…]';
      items.push(showT(x.args[0], names, budget, fresh)); n++; x = deref(x.args[1]);
    }
    if (x === '[]') return '[' + items.join(',') + ']';
    return '[' + items.join(',') + '|' + showT(x, names, budget, fresh) + ']';
  }
  if (t.name === ',' && t.args.length === 2) return '(' + showT(t.args[0], names, budget, fresh) + ',' + showT(t.args[1], names, budget, fresh) + ')';
  if (t.name in INFIX && t.args.length === 2) return showT(t.args[0], names, budget, fresh) + t.name + showT(t.args[1], names, budget, fresh);
  return t.name + '(' + t.args.map(a => showT(a, names, budget, fresh)).join(',') + ')';
};

// ================================================================ engine
class Budget extends Error {}
class CutSignal extends Error { constructor(public frame: number) { super('cut'); } }
const BUILTIN = new Set(['=', 'is', '<', '>', '=<', '>=', '=:=', '\\=']);
const keyOf = (t0: Term) => { const t = deref(t0); return t instanceof Str ? `${t.name}/${t.args.length}` : `${t}/0`; };
const rename = (head: Term, body: Term[]): [Term, Term[]] => {
  const m = new Map<Var, Var>();
  const r = (t0: Term): Term => { const t = deref(t0); if (t instanceof Var) { if (!m.has(t)) m.set(t, new Var(t.name)); return m.get(t)!; } if (t instanceof Str) return new Str(t.name, t.args.map(r)); return t; };
  return [r(head), body.map(r)];
};
type G = [Term, number];
export type Sol = [string, string][];
export type Answer = {sols: Sol[]; status: 'no' | 'more' | 'infinite'};
export type TNode = {id: number; parent: number | null; goal: string; edge: string; kind: 'goal' | 'yes' | 'fail' | 'pruned' | 'more'; depth: number; ans?: string; kids: number[]};

export class Engine {
  db = new Map<string, Clause[]>(); trail: Var[] = []; steps = 0; limit = 60000; frames = 0;
  constructor(program = '') { this.consult(program); }
  consult(text: string) { for (const c of parseClauses(text)) { const k = keyOf(c[0]); if (!this.db.has(k)) this.db.set(k, []); this.db.get(k)!.push(c); } }
  bind(v: Var, t: Term) { v.ref = t; this.trail.push(v); }
  undo(mark: number) { while (this.trail.length > mark) this.trail.pop()!.ref = null; }
  unify(a0: Term, b0: Term): boolean {
    const st: [Term, Term][] = [[a0, b0]]; const seen = new Set<string>(); const ids = new WeakMap<object, number>(); let nid = 0;
    const idOf = (o: object) => { if (!ids.has(o)) ids.set(o, ++nid); return ids.get(o)!; };
    while (st.length) {
      let [a, b] = st.pop()!; a = deref(a); b = deref(b);
      if (a === b) continue;
      if (a instanceof Var) { this.bind(a, b); continue; }
      if (b instanceof Var) { this.bind(b, a); continue; }
      if (a instanceof Str && b instanceof Str) {
        if (a.name !== b.name || a.args.length !== b.args.length) return false;
        const pk = idOf(a) + ':' + idOf(b); if (seen.has(pk)) continue; seen.add(pk);
        a.args.forEach((x, i) => st.push([x, (b as Str).args[i]])); continue;
      }
      if (a !== b) return false;
    }
    return true;
  }
  evaluate(t0: Term): number {
    const t = deref(t0);
    if (typeof t === 'number') return t;
    if (t instanceof Str && t.args.length === 2) {
      const x = this.evaluate(t.args[0]), y = this.evaluate(t.args[1]);
      return ({'+': x + y, '-': x - y, '*': x * y, '/': Math.trunc(x / y)} as Record<string, number>)[t.name];
    }
    throw new Error('prolog: cannot evaluate');
  }
  builtin(g: Str): boolean {
    const [a, b] = g.args;
    if (g.name === '=') return this.unify(a, b);
    if (g.name === '\\=') { const m = this.trail.length; const ok = !this.unify(a, b); this.undo(m); return ok; }
    if (g.name === 'is') return this.unify(a, this.evaluate(b));
    const x = this.evaluate(a), y = this.evaluate(b);
    return ({'<': x < y, '>': x > y, '=<': x <= y, '>=': x >= y, '=:=': x === y} as Record<string, boolean>)[g.name];
  }
  *solve(goals: G[], depth = 0): Generator<void> {
    if (++this.steps > this.limit || depth > 2500) throw new Budget();
    if (!goals.length) { yield; return; }
    const [[g0, cutf], ...rest] = goals; const g = deref(g0);
    if (g instanceof Var) throw new Error('prolog: instantiation error');
    if (g === '!') { yield* this.solve(rest, depth + 1); throw new CutSignal(cutf); }
    if (g === 'true') { yield* this.solve(rest, depth + 1); return; }
    if (g === 'fail') return;
    if (g instanceof Str && BUILTIN.has(g.name) && g.args.length === 2) {
      const m = this.trail.length;
      if (this.builtin(g)) yield* this.solve(rest, depth + 1);
      this.undo(m); return;
    }
    if (g instanceof Str && g.name === 'call' && g.args.length === 1) {
      const fid = ++this.frames;
      try { yield* this.solve([...conj(deref(g.args[0])).map(t => [t, fid] as G), ...rest], depth + 1); }
      catch (e) { if (!(e instanceof CutSignal) || e.frame !== fid) throw e; }
      return;
    }
    const cls = this.db.get(keyOf(g)); if (!cls) return; // undefined: fails, as in the source's trees
    const fid = ++this.frames;
    for (const [head, body] of cls) {
      const m = this.trail.length; const [h, b] = rename(head, body);
      if (this.unify(h, g)) {
        const nw: G[] = b.map(t => [deref(t) instanceof Var ? new Str('call', [t]) : t, fid]);
        try { yield* this.solve([...nw, ...rest], depth + 1); }
        catch (e) { this.undo(m); if (e instanceof CutSignal && e.frame === fid) return; throw e; }
      }
      this.undo(m);
    }
  }
  /** Answers to a query, up to max. Each solution is [[name, value], …] for the query's named variables. */
  ask(text: string, max = 6): Answer {
    const [goals, qv] = parseQuery(text); this.steps = 0; const sols: Sol[] = [];
    const gen = this.solve(goals.map(t => [t, 0] as G));
    try {
      for (;;) {
        const r = gen.next(); if (r.done) break;
        const names = new Map<Var, string>();
        sols.push([...qv.entries()].filter(([n]) => !n.startsWith('_')).map(([n, v]) => [n, showT(v, names)]));
        if (sols.length >= max) { this.undo(0); return {sols, status: 'more'}; }
      }
    } catch (e) {
      this.undo(0);
      if (e instanceof Budget || e instanceof RangeError) return {sols, status: 'infinite'};
      if (e instanceof CutSignal) return {sols, status: 'no'};
      throw e;
    }
    this.undo(0);
    return {sols, status: 'no'};
  }
  /** The search tree of a query, in depth-first order. Query variables keep their names; fresh ones print as _1, _2, …
      in order of first appearance. Edges carry the bindings made to the parent goal's variables. A cut marks the
      untried rules it removes as 'pruned'. Nodes deeper than maxDepth become 'more'. */
  trace(text: string, maxNodes = 60, maxDepth = 12): TNode[] {
    const [goals0, qv] = parseQuery(text);
    const names = new Map<Var, string>(); for (const [n, v] of qv) if (!n.startsWith('_')) names.set(v, n);
    let k = 0; const fresh = () => `_${++k}`;
    const sh = (t: Term) => showT(t, names, 40, fresh);
    const nodes: TNode[] = [];
    const varsOf = (gs: G[]) => { const out: Var[] = []; const walk = (t0: Term) => { const t = deref(t0); if (t instanceof Var) { if (!out.includes(t)) out.push(t); } else if (t instanceof Str) t.args.forEach(walk); }; gs.forEach(([t]) => walk(t)); return out; };
    const label = (vs: [Var, string][]) => { const b = vs.filter(([v]) => deref(v) !== v); return b.length ? '{' + b.map(([v, n]) => `${n} → ${sh(deref(v))}`).join(', ') + '}' : ''; };
    const qText = () => [...qv.entries()].filter(([n]) => !n.startsWith('_')).map(([n, v]) => `${n} = ${sh(v)}`).join(', ');
    const mk = (parent: number | null, goal: string, edge: string, kind: TNode['kind'], depth: number) => {
      const n: TNode = {id: nodes.length, parent, goal, edge, kind, depth, kids: []}; nodes.push(n); if (parent !== null) nodes[parent].kids.push(n.id); return n;
    };
    const visit = (goals: G[], depth: number, parent: number | null, edge: string): number | null => {
      if (nodes.length >= maxNodes) return null;
      const node = mk(parent, goals.map(([t]) => sh(t)).join(', '), edge, goals.length ? 'goal' : 'yes', depth);
      if (!goals.length) { node.ans = qText(); return null; }
      if (depth >= maxDepth) { node.kind = 'more'; return null; }
      const [[g0, cutf], ...rest] = goals; const g = deref(g0); const vs: [Var, string][] = varsOf(goals).map(v => [v, sh(v)]);
      if (g === '!') { const r = visit(rest, depth + 1, node.id, ''); return r ?? cutf; }
      if (g === 'true') return visit(rest, depth + 1, node.id, '');
      if (g === 'fail') { node.kind = 'fail'; return null; }
      if (g instanceof Str && BUILTIN.has(g.name) && g.args.length === 2) {
        const m = this.trail.length;
        if (this.builtin(g)) { const r = visit(rest, depth + 1, node.id, label(vs)); this.undo(m); return r; }
        this.undo(m); node.kind = 'fail'; return null;
      }
      const fid = ++this.frames;
      if (g instanceof Str && g.name === 'call' && g.args.length === 1) {
        const r = visit([...conj(deref(g.args[0])).map(t => [t, fid] as G), ...rest], depth + 1, node.id, '');
        return r === fid ? null : r;
      }
      const cls = this.db.get(keyOf(g)) || []; let any = false;
      for (let i = 0; i < cls.length; i++) {
        const m = this.trail.length; const [h, b] = rename(cls[i][0], cls[i][1]);
        if (this.unify(h, g)) {
          any = true;
          const nw: G[] = b.map(t => [deref(t) instanceof Var ? new Str('call', [t]) : t, fid]);
          const r = visit([...nw, ...rest], depth + 1, node.id, label(vs));
          this.undo(m);
          if (r !== null) {
            for (let j = i + 1; j < cls.length; j++) {
              const m2 = this.trail.length; const [h2, b2] = rename(cls[j][0], cls[j][1]);
              if (this.unify(h2, g)) mk(node.id, [...b2.map(t => [t, fid] as G), ...rest].map(([t]) => sh(t)).join(', '), label(vs), 'pruned', depth + 1);
              this.undo(m2);
            }
            return r === fid ? null : r;
          }
        } else this.undo(m);
      }
      if (!any) node.kind = 'fail';
      return null;
    };
    try { visit(goals0.map(t => [t, 0] as G), 0, null, ''); } finally { this.undo(0); }
    return nodes;
  }
}
/** One-shot helpers: a fresh engine per call, so programs never leak into each other. */
export const ask = (program: string, query: string, max = 6) => new Engine(program).ask(query, max);
export const trace = (program: string, query: string, maxNodes = 60, maxDepth = 12) => new Engine(program).trace(query, maxNodes, maxDepth);
/** "X = [a,b], Y = c" for one solution; 'yes' if it binds nothing. */
export const solText = (s: Sol) => s.length ? s.map(([n, v]) => `${n} = ${v}`).join(', ') : 'yes';

// ================================================================ the programs (from the source; see OUTLINE.md)
export const PROGS = {
  append: `append([], Y, Y).
append([H|X], Y, [H|Z]) :- append(X, Y, Z).`,
  fig1113: `append([], Y, Y).
append([H|X], Y, [H|Z]) :- append(X,Y,Z).
prefix(X,Z) :- append(X,Y,Z).
suffix(Y,Z) :- append(X,Y,Z).
appen2([H|X], Y, [H|Z]) :- appen2(X,Y,Z).
appen2([], Y, Y).`,
  sublist: `append([], Y, Y).
append([H|X], Y, [H|Z]) :- append(X, Y, Z).
prefix(X,Z) :- append(X,Y,Z).
suffix(Y,Z) :- append(X,Y,Z).
sublist(S,Z) :- prefix(X,Z), suffix(S,X).`,
  not: `not(X) :- X, !, fail.
not(_).`,
  links: `link(fortran,  algol60).
link(algol60,  cpl).
link(cpl,      bcpl).
link(bcpl,     c).
link(c,        cplusplus).
link(algol60,  simula67).
link(simula67, cplusplus).
link(simula67, smalltalk80).`,
  path: `path(L, L).
path(L, M) :- link(L, X), path(X, M).`,
  bst: `member(K, node(K,_,_)).
member(K, node(N,S,_)) :- K < N, member(K, S).
member(K, node(N,_,T)) :- K > N, member(K, T).`,
  bstcut: `member(K, node(K,_,_)).
member(K, node(N,S,_)) :- K < N, !, member(K, S).
member(K, node(N,_,T)) :- K > N, member(K, T).`,
  inorder: `inorder(empty, []).
inorder(node(K,S,T), L) :- inorder(S, A), inorder(T, B), append(A, [K|B], L).
append([], Y, Y).
append([H|X], Y, [H|Z]) :- append(X, Y, Z).`,
  member: `member(M, [M|_]).
member(M, [_|T]) :- member(M, T).`,
  overlap: `overlap(X, Y) :- member(M, X), member(M, Y).`,
  queue: `setup(q(X,X)).
enter(A, q(X,Y), q(X,Z)) :- Y = [A|Z].
leave(A, q(X,Z), q(Y,Z)) :- X = [A|Y].
wrapup(q([],[])).`,
  dl: `contents(X, dl(L,E)) :- append(X, E, L).
append_dl(X, Y, Z) :- X = dl(L,M), Y = dl(M,N), Z = dl(L,N).
append([], Y, Y).
append([H|X], Y, [H|Z]) :- append(X, Y, Z).`,
  cutA: `a(1) :- b.
a(2) :- e.
b :- c.
b :- d.
d.
e.`,
  ex1110: `a(X) :- b(X).
a(X) :- f(X).
b(X) :- g(X), v(X).
b(X) :- X = 4, v(X).
g(1).
g(2).
g(3).
v(X).
f(5).`,
  lookup: `lookup(K,V,[(K,W)|_]) :- !, V = W.
lookup(K,V,[_|Z]) :- lookup(K,V,Z).`,
  install: `install(K,V,[(K,W)|_]) :- V = W.
install(K,V,[_|Z]) :- install(K,V,Z).`,
  identity: `identity(Z,Z).`,
  history: `influenced(w_grammars, prolog).
influenced(resolution, prolog).`,
};
export const CUT_B = PROGS.cutA.replace('b :- c.', 'b :- !, c.');
export const EX1110_CUT = PROGS.ex1110.replace('b(X) :- g(X), v(X).', 'b(X) :- g(X), !, v(X).');
/** Fig. 11.7's two binary search trees, read from the page image. */
export const BST1 = 'node(15, node(2, node(0,empty,empty), node(10, node(9, node(3,empty,empty), empty), node(12,empty,empty))), node(16, empty, node(19,empty,empty)))';
export const BST2 = 'node(10, node(2, node(0,empty,empty), node(9, node(3,empty,empty), empty)), node(12, empty, node(16, node(15,empty,empty), node(19,empty,empty))))';

