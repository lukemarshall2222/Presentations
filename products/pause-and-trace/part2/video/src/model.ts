// Part 2 models: a small Standard ML front end (parser, Hindley–Milner inference with let-polymorphism and datatypes,
// and an evaluator), so every type and every value shown on screen is computed from the code shown on screen.
// check/model-test.ts compares the results with check/ml/answers.ml and run_all.py's expected types.

// ================================================================ tokens
type Tok = {k: 'id' | 'con' | 'int' | 'real' | 'str' | 'sym' | 'kw'; v: string};
const KWS = new Set(['fun', 'fn', 'val', 'let', 'in', 'end', 'if', 'then', 'else', 'datatype', 'type', 'of', 'nil', 'true', 'false', 'andalso', 'orelse']);
const lex = (src: string): Tok[] => {
  const out: Tok[] = [];
  const re = /\s+|\(\*[\s\S]*?\*\)|(~?\d+\.\d+)|(~?\d+)|"([^"]*)"|([A-Za-z_][\w']*)|(=>|->|::|<>|>=|<=|[()[\],|=+\-*>^<:@;])/y;
  let m: RegExpExecArray | null;
  while (re.lastIndex < src.length) {
    const at = re.lastIndex;
    m = re.exec(src);
    if (!m) throw new Error(`lex error at ${at}: ${src.slice(at, at + 12)}`);
    if (m[1]) out.push({k: 'real', v: m[1]});
    else if (m[2]) out.push({k: 'int', v: m[2]});
    else if (m[3] !== undefined) out.push({k: 'str', v: m[3]});
    else if (m[4]) out.push({k: KWS.has(m[4]) ? 'kw' : m[4] === '_' ? 'sym' : /^[A-Z]/.test(m[4]) ? 'con' : 'id', v: m[4]});
    else if (m[5]) out.push({k: 'sym', v: m[5]});
  }
  return out;
};

// ================================================================ syntax
export type Pat = {p: 'var'; x: string} | {p: 'wild'} | {p: 'nil'} | {p: 'cons'; h: Pat; t: Pat} | {p: 'con'; c: string; a?: Pat} | {p: 'tup'; ps: Pat[]} | {p: 'lit'; v: Val};
export type TyX = {t: 'name'; n: string; args: TyX[]} | {t: 'arrow'; a: TyX; b: TyX} | {t: 'tup'; ts: TyX[]};
export type Exp =
  | {e: 'lit'; v: Val} | {e: 'var'; x: string} | {e: 'con'; c: string} | {e: 'app'; f: Exp; a: Exp}
  | {e: 'fn'; p: Pat; b: Exp} | {e: 'if'; c: Exp; t: Exp; f: Exp} | {e: 'let'; ds: Decl[]; b: Exp}
  | {e: 'tup'; es: Exp[]} | {e: 'list'; es: Exp[]} | {e: 'op'; o: string; a: Exp; b: Exp};
export type Decl =
  | {d: 'fun'; name: string; clauses: {ps: Pat[]; b: Exp}[]}
  | {d: 'val'; p: Pat; ty?: TyX; b: Exp}
  | {d: 'datatype'; name: string; cons: {c: string; of?: TyX}[]}
  | {d: 'type'; name: string; ty: TyX}
  | {d: 'exp'; b: Exp};

class Parser {
  i = 0;
  constructor(public ts: Tok[]) {}
  peek(o = 0) { return this.ts[this.i + o]; }
  is(v: string, o = 0) { const t = this.peek(o); return !!t && (t.k === 'sym' || t.k === 'kw') && t.v === v; }
  eat(v: string) { if (!this.is(v)) throw new Error(`expected ${v} at token ${this.i} (${this.peek()?.v})`); this.i++; }
  done() { return this.i >= this.ts.length; }
  decls(): Decl[] {
    const ds: Decl[] = [];
    while (!this.done() && !this.is('in') && !this.is('end')) { ds.push(this.decl()); if (this.is(';')) this.i++; }
    return ds;
  }
  decl(): Decl {
    if (this.is('fun')) {
      this.i++;
      const name = this.peek().v;
      const clauses: {ps: Pat[]; b: Exp}[] = [];
      for (;;) {
        if (this.peek().v !== name) throw new Error(`clause name ${this.peek().v} ≠ ${name}`);
        this.i++;
        const ps: Pat[] = [];
        while (!this.is('=')) ps.push(this.apat());
        this.eat('=');
        clauses.push({ps, b: this.exp()});
        if (this.is('|')) { this.i++; continue; }
        break;
      }
      return {d: 'fun', name, clauses};
    }
    if (this.is('val')) {
      this.i++;
      const p = this.pat();
      let ty: TyX | undefined;
      if (this.is(':')) { this.i++; ty = this.ty(); }
      this.eat('=');
      return {d: 'val', p, ty, b: this.exp()};
    }
    if (this.is('datatype')) {
      this.i++;
      const name = this.peek().v; this.i++;
      this.eat('=');
      const cons: {c: string; of?: TyX}[] = [];
      for (;;) {
        const c = this.peek().v; this.i++;
        let of: TyX | undefined;
        if (this.is('of')) { this.i++; of = this.ty(); }
        cons.push({c, of});
        if (this.is('|')) { this.i++; continue; }
        break;
      }
      return {d: 'datatype', name, cons};
    }
    if (this.is('type')) {
      this.i++;
      const name = this.peek().v; this.i++;
      this.eat('=');
      return {d: 'type', name, ty: this.ty()};
    }
    return {d: 'exp', b: this.exp()};
  }
  // types: arrow < tuple < postfix application
  ty(): TyX {
    const a = this.tyTup();
    if (this.is('->')) { this.i++; return {t: 'arrow', a, b: this.ty()}; }
    return a;
  }
  tyTup(): TyX {
    const ts = [this.tyApp()];
    while (this.is('*')) { this.i++; ts.push(this.tyApp()); }
    return ts.length === 1 ? ts[0] : {t: 'tup', ts};
  }
  tyApp(): TyX {
    let t: TyX;
    if (this.is('(')) { this.i++; t = this.ty(); this.eat(')'); }
    else { t = {t: 'name', n: this.peek().v, args: []}; this.i++; }
    while (this.peek() && (this.peek().k === 'id' || this.peek().k === 'con') && !this.is('|', 0)) {
      const n = this.peek().v;
      if (!['list'].includes(n)) break;
      this.i++; t = {t: 'name', n, args: [t]};
    }
    return t;
  }
  // patterns
  pat(): Pat {
    let p: Pat;
    if (this.peek().k === 'con' && this.isAtomStart(1, true)) { const c = this.peek().v; this.i++; p = {p: 'con', c, a: this.apat()}; }
    else p = this.apat();
    if (this.is('::')) { this.i++; return {p: 'cons', h: p, t: this.pat()}; }
    return p;
  }
  isAtomStart(o: number, pat = false) {
    const t = this.peek(o);
    if (!t) return false;
    if (t.k === 'id' || t.k === 'con' || t.k === 'int' || t.k === 'real' || t.k === 'str') return true;
    if (t.k === 'kw') return ['nil', 'true', 'false'].includes(t.v);
    return t.v === '(' || t.v === '[' || (pat && t.v === '_');
  }
  apat(): Pat {
    const t = this.peek();
    if (t.v === '_') { this.i++; return {p: 'wild'}; }
    if (t.k === 'kw' && t.v === 'nil') { this.i++; return {p: 'nil'}; }
    if (t.v === '[') { this.i++; this.eat(']'); return {p: 'nil'}; }
    if (t.k === 'id') { this.i++; return {p: 'var', x: t.v}; }
    if (t.k === 'con') { this.i++; return {p: 'con', c: t.v}; }
    if (t.k === 'int') { this.i++; return {p: 'lit', v: {v: 'int', n: parseInt(t.v.replace('~', '-'))}}; }
    if (t.v === '(') {
      this.i++;
      const ps = [this.pat()];
      while (this.is(',')) { this.i++; ps.push(this.pat()); }
      this.eat(')');
      return ps.length === 1 ? ps[0] : {p: 'tup', ps};
    }
    throw new Error(`bad pattern at ${t.v}`);
  }
  // expressions
  exp(): Exp {
    if (this.is('fn')) { this.i++; const p = this.pat(); this.eat('=>'); return {e: 'fn', p, b: this.exp()}; }
    if (this.is('if')) { this.i++; const c = this.exp(); this.eat('then'); const t = this.exp(); this.eat('else'); return {e: 'if', c, t, f: this.exp()}; }
    return this.cmp();
  }
  cmp(): Exp {
    const a = this.consE();
    if (this.is('>') || this.is('=') || this.is('<') || this.is('>=') || this.is('<=') || this.is('<>')) { const o = this.peek().v; this.i++; return {e: 'op', o, a, b: this.consE()}; }
    return a;
  }
  consE(): Exp {
    const a = this.add();
    if (this.is('::') || this.is('@')) { const o = this.peek().v; this.i++; return {e: 'op', o, a, b: this.consE()}; }
    return a;
  }
  add(): Exp {
    let a = this.app();
    while (this.is('+') || this.is('-') || this.is('^')) { const o = this.peek().v; this.i++; a = {e: 'op', o, a, b: this.app()}; }
    return a;
  }
  app(): Exp {
    let f = this.atom();
    while (this.isAtomStart(0)) f = {e: 'app', f, a: this.atom()};
    return f;
  }
  atom(): Exp {
    const t = this.peek();
    if (t.k === 'int') { this.i++; return {e: 'lit', v: {v: 'int', n: parseInt(t.v.replace('~', '-'))}}; }
    if (t.k === 'real') { this.i++; return {e: 'lit', v: {v: 'real', n: parseFloat(t.v.replace('~', '-'))}}; }
    if (t.k === 'str') { this.i++; return {e: 'lit', v: {v: 'str', s: t.v}}; }
    if (t.k === 'kw' && (t.v === 'true' || t.v === 'false')) { this.i++; return {e: 'lit', v: {v: 'bool', b: t.v === 'true'}}; }
    if (t.k === 'kw' && t.v === 'nil') { this.i++; return {e: 'list', es: []}; }
    if (t.k === 'id') { this.i++; return {e: 'var', x: t.v}; }
    if (t.k === 'con') { this.i++; return {e: 'con', c: t.v}; }
    if (t.v === '(') {
      this.i++;
      const es = [this.exp()];
      while (this.is(',')) { this.i++; es.push(this.exp()); }
      this.eat(')');
      return es.length === 1 ? es[0] : {e: 'tup', es};
    }
    if (t.v === '[') {
      this.i++;
      const es: Exp[] = [];
      if (!this.is(']')) { es.push(this.exp()); while (this.is(',')) { this.i++; es.push(this.exp()); } }
      this.eat(']');
      return {e: 'list', es};
    }
    if (t.k === 'kw' && t.v === 'let') { this.i++; const ds = this.decls(); this.eat('in'); const b = this.exp(); this.eat('end'); return {e: 'let', ds, b}; }
    throw new Error(`bad expression at ${t.v}`);
  }
}
export const parse = (src: string): Decl[] => { const p = new Parser(lex(src)); const ds = p.decls(); if (!p.done()) throw new Error(`trailing tokens at ${p.peek().v}`); return ds; };

// ================================================================ types and unification
export type Ty = {k: 'v'; id: number} | {k: 'c'; n: string; a: Ty[]};
const tc = (n: string, ...a: Ty[]): Ty => ({k: 'c', n, a});
export const INT = tc('int'), BOOL = tc('bool'), REAL = tc('real'), STRING = tc('string');
export const arrow = (a: Ty, b: Ty) => tc('->', a, b);
export const listT = (a: Ty) => tc('list', a);
export const tupT = (...a: Ty[]) => tc('*', ...a);

export class TypeErr extends Error {
  constructor(public kind: 'mismatch' | 'occurs' | 'unbound', public a?: Ty, public b?: Ty, msg?: string) { super(msg || kind); }
}
export class Solver {
  next = 0;
  sub = new Map<number, Ty>();
  log: string[] = [];
  fresh(): Ty { return {k: 'v', id: this.next++}; }
  prune(t: Ty): Ty {
    if (t.k === 'v' && this.sub.has(t.id)) { const r = this.prune(this.sub.get(t.id)!); this.sub.set(t.id, r); return r; }
    return t;
  }
  resolve(t: Ty): Ty { t = this.prune(t); return t.k === 'v' ? t : {k: 'c', n: t.n, a: t.a.map(x => this.resolve(x))}; }
  occurs(id: number, t: Ty): boolean { t = this.prune(t); return t.k === 'v' ? t.id === id : t.a.some(x => this.occurs(id, x)); }
  unify(a: Ty, b: Ty): void {
    a = this.prune(a); b = this.prune(b);
    if (a.k === 'v' && b.k === 'v' && a.id === b.id) return;
    if (a.k === 'v') { if (this.occurs(a.id, b)) throw new TypeErr('occurs', this.resolve(a), this.resolve(b)); this.sub.set(a.id, b); return; }
    if (b.k === 'v') return this.unify(b, a);
    if (a.n !== b.n || a.a.length !== b.a.length) throw new TypeErr('mismatch', this.resolve(a), this.resolve(b));
    a.a.forEach((x, i) => this.unify(x, b.a[i]));
  }
  free(t: Ty, acc = new Set<number>()) { t = this.prune(t); if (t.k === 'v') acc.add(t.id); else t.a.forEach(x => this.free(x, acc)); return acc; }
}

// type schemes: bound variable ids + body
type Scheme = {vs: number[]; t: Ty};
type Env = Map<string, Scheme>;
type Cons = Map<string, {dt: string; of?: Ty}>;
const mono = (t: Ty): Scheme => ({vs: [], t});

/** Prints a type the SML way: 'a, 'b in order of first appearance; -> right-associative; * binds tighter; list postfix. */
export const show = (t: Ty, S?: Solver, names = new Map<number, string>()): string => {
  const go = (t: Ty, ctx: 0 | 1 | 2): string => {
    if (S) t = S.prune(t);
    if (t.k === 'v') {
      if (!names.has(t.id)) names.set(t.id, "'" + String.fromCharCode(97 + names.size));
      return names.get(t.id)!;
    }
    if (t.n === '->') { const s = `${go(t.a[0], 1)} -> ${go(t.a[1], 0)}`; return ctx > 0 ? `(${s})` : s; }
    if (t.n === '*') { const s = t.a.map(x => go(x, 2)).join(' * '); return ctx > 1 ? `(${s})` : s; }
    if (t.a.length) return `${go(t.a[0], 2)} ${t.n}`;
    return t.n;
  };
  return go(t, 0);
};

export class Checker {
  S = new Solver();
  env: Env = new Map();
  cons: Cons = new Map();
  abbr = new Map<string, Ty>();
  dts = new Set<string>(['int', 'bool', 'real', 'string']);
  constructor() {
    const S = this.S;
    const a = S.fresh();
    this.env.set('size', mono(arrow(STRING, INT)));
    void a;
  }
  inst(sc: Scheme): Ty {
    const m = new Map<number, Ty>(sc.vs.map(v => [v, this.S.fresh()]));
    const go = (t: Ty): Ty => { t = this.S.prune(t); return t.k === 'v' ? (m.get(t.id) || t) : {k: 'c', n: t.n, a: t.a.map(go)}; };
    return go(sc.t);
  }
  gen(env: Env, t: Ty): Scheme {
    const envFree = new Set<number>();
    env.forEach(sc => { const f = this.S.free(sc.t); sc.vs.forEach(v => f.delete(v)); f.forEach(v => envFree.add(v)); });
    return {vs: [...this.S.free(t)].filter(v => !envFree.has(v)), t};
  }
  tyOf(x: TyX): Ty {
    if (x.t === 'arrow') return arrow(this.tyOf(x.a), this.tyOf(x.b));
    if (x.t === 'tup') return tupT(...x.ts.map(t => this.tyOf(t)));
    if (x.args.length) return tc(x.n, ...x.args.map(t => this.tyOf(t)));
    if (this.abbr.has(x.n)) return this.abbr.get(x.n)!;
    if (!this.dts.has(x.n)) throw new TypeErr('unbound', undefined, undefined, `unknown type ${x.n}`);
    return tc(x.n);
  }
  pat(p: Pat, binds: Map<string, Ty>): Ty {
    const S = this.S;
    switch (p.p) {
      case 'var': { const t = S.fresh(); binds.set(p.x, t); return t; }
      case 'wild': return S.fresh();
      case 'nil': return listT(S.fresh());
      case 'lit': return litTy(p.v);
      case 'cons': { const h = this.pat(p.h, binds), t = this.pat(p.t, binds); S.unify(t, listT(h)); return t; }
      case 'tup': return tupT(...p.ps.map(q => this.pat(q, binds)));
      case 'con': {
        const c = this.cons.get(p.c); if (!c) throw new TypeErr('unbound', undefined, undefined, `unknown constructor ${p.c}`);
        if (p.a) { if (!c.of) throw new Error(`${p.c} takes no argument`); S.unify(this.pat(p.a, binds), c.of); }
        return tc(c.dt);
      }
    }
  }
  exp(e: Exp, env: Env): Ty {
    const S = this.S;
    switch (e.e) {
      case 'lit': return litTy(e.v);
      case 'var': { const sc = env.get(e.x); if (!sc) throw new TypeErr('unbound', undefined, undefined, `unbound ${e.x}`); return this.inst(sc); }
      case 'con': { const c = this.cons.get(e.c)!; return c.of ? arrow(c.of, tc(c.dt)) : tc(c.dt); }
      case 'app': { const f = this.exp(e.f, env), a = this.exp(e.a, env), r = S.fresh(); S.unify(f, arrow(a, r)); return r; }
      case 'fn': { const b = new Map<string, Ty>(); const pt = this.pat(e.p, b); const env2 = new Map(env); b.forEach((t, x) => env2.set(x, mono(t))); return arrow(pt, this.exp(e.b, env2)); }
      case 'if': { S.unify(this.exp(e.c, env), BOOL); const t = this.exp(e.t, env), f = this.exp(e.f, env); S.unify(t, f); return t; }
      case 'tup': return tupT(...e.es.map(x => this.exp(x, env)));
      case 'list': { const a = S.fresh(); e.es.forEach(x => S.unify(this.exp(x, env), a)); return listT(a); }
      case 'let': { let env2 = env; for (const d of e.ds) env2 = this.decl(d, env2).env; return this.exp(e.b, env2); }
      case 'op': {
        const a = this.exp(e.a, env), b = this.exp(e.b, env);
        if (e.o === '::') { S.unify(b, listT(a)); return b; }
        if (e.o === '@') { S.unify(a, b); S.unify(a, listT(S.fresh())); return a; }
        if (e.o === '^') { S.unify(a, STRING); S.unify(b, STRING); return STRING; }
        // + - and comparisons: overloaded, default int (SML's rule with no other clue)
        S.unify(a, b);
        const r = S.prune(a);
        const ok = r.k === 'c' && (r.n === 'int' || r.n === 'real' || (r.n === 'string' && e.o !== '+' && e.o !== '-'));
        if (!ok) S.unify(a, INT);
        return ['>', '<', '>=', '<=', '=', '<>'].includes(e.o) ? BOOL : a;
      }
    }
  }
  decl(d: Decl, env: Env): {env: Env; name?: string; t?: Ty} {
    const S = this.S;
    if (d.d === 'datatype') {
      this.dts.add(d.name);
      d.cons.forEach(c => this.cons.set(c.c, {dt: d.name, of: undefined}));
      d.cons.forEach(c => this.cons.set(c.c, {dt: d.name, of: c.of ? this.tyOf(c.of) : undefined}));
      return {env, name: d.name};
    }
    if (d.d === 'type') { this.abbr.set(d.name, this.tyOf(d.ty)); return {env, name: d.name}; }
    if (d.d === 'exp') { const t = this.exp(d.b, env); const env2 = new Map(env); env2.set('it', this.gen(env, t)); return {env: env2, name: 'it', t}; }
    if (d.d === 'val') {
      const t = this.exp(d.b, env);
      if (d.ty) S.unify(t, this.tyOf(d.ty));
      const b = new Map<string, Ty>(); S.unify(this.pat(d.p, b), t);
      const env2 = new Map(env); b.forEach((tt, x) => env2.set(x, this.gen(env, tt)));
      return {env: env2, name: d.p.p === 'var' ? d.p.x : undefined, t};
    }
    // fun: monomorphic inside its own body, generalised after
    const f = S.fresh();
    const envR = new Map(env); envR.set(d.name, mono(f));
    for (const cl of d.clauses) {
      const b = new Map<string, Ty>();
      const ps = cl.ps.map(p => this.pat(p, b));
      const env2 = new Map(envR); b.forEach((t, x) => env2.set(x, mono(t)));
      const r = this.exp(cl.b, env2);
      S.unify(f, ps.reduceRight<Ty>((acc, p) => arrow(p, acc), r));
    }
    const env3 = new Map(env); env3.set(d.name, this.gen(env, f));
    return {env: env3, name: d.name, t: f};
  }
  /** Type-checks a program (declarations in order). Returns name → printed type, or the error of the first failure. */
  run(src: string): {types: Record<string, string>; err?: TypeErr; errAt?: string} {
    const types: Record<string, string> = {};
    for (const d of parse(src)) {
      const nm = d.d === 'fun' || d.d === 'datatype' || d.d === 'type' ? d.name : d.d === 'val' && d.p.p === 'var' ? d.p.x : 'it';
      try {
        const r = this.decl(d, this.env);
        this.env = r.env;
        if (r.t) types[nm] = show(r.t, this.S);
      } catch (e) {
        if (e instanceof TypeErr) return {types, err: e, errAt: nm};
        throw e;
      }
    }
    return {types};
  }
}
const litTy = (v: Val): Ty => v.v === 'int' ? INT : v.v === 'real' ? REAL : v.v === 'str' ? STRING : v.v === 'bool' ? BOOL : INT;

/** One-shot: the type ML infers for the last declaration of `src` (after the earlier ones), or the error. */
export const typeOf = (src: string, name?: string) => {
  const ck = new Checker();
  const r = ck.run(src);
  const nm = new Map<number, string>();
  if (r.err) return {ok: false as const, err: r.err, at: r.errAt, a: r.err.a && show(r.err.a, undefined, nm), b: r.err.b && show(r.err.b, undefined, nm), types: r.types};
  const keys = Object.keys(r.types);
  return {ok: true as const, t: r.types[name || keys[keys.length - 1]], types: r.types};
};

// ================================================================ evaluation
export type Val =
  | {v: 'int'; n: number} | {v: 'real'; n: number} | {v: 'str'; s: string} | {v: 'bool'; b: boolean}
  | {v: 'list'; xs: Val[]} | {v: 'tup'; xs: Val[]} | {v: 'con'; c: string; a?: Val}
  | {v: 'fn'; f: (x: Val) => Val};
type VEnv = Map<string, Val>;
const match = (p: Pat, x: Val, b: VEnv): boolean => {
  switch (p.p) {
    case 'var': b.set(p.x, x); return true;
    case 'wild': return true;
    case 'nil': return x.v === 'list' && x.xs.length === 0;
    case 'lit': return JSON.stringify(p.v) === JSON.stringify(x);
    case 'cons': return x.v === 'list' && x.xs.length > 0 && match(p.h, x.xs[0], b) && match(p.t, {v: 'list', xs: x.xs.slice(1)}, b);
    case 'tup': return x.v === 'tup' && p.ps.every((q, i) => match(q, x.xs[i], b));
    case 'con': return x.v === 'con' && x.c === p.c && (!p.a || (!!x.a && match(p.a, x.a, b)));
  }
};
const num = (x: Val) => (x as any).n as number;
export const evalE = (e: Exp, env: VEnv): Val => {
  switch (e.e) {
    case 'lit': return e.v;
    case 'var': { const v = env.get(e.x); if (!v) throw new Error(`unbound ${e.x}`); return v; }
    case 'con': return {v: 'fn', f: a => ({v: 'con', c: e.c, a})};
    case 'app': {
      if (e.f.e === 'con') return {v: 'con', c: e.f.c, a: evalE(e.a, env)};
      const f = evalE(e.f, env); if (f.v !== 'fn') throw new Error('not a function'); return f.f(evalE(e.a, env));
    }
    case 'fn': return {v: 'fn', f: x => { const b = new Map(env); if (!match(e.p, x, b)) throw new Error('Match'); return evalE(e.b, b); }};
    case 'if': return (evalE(e.c, env) as any).b ? evalE(e.t, env) : evalE(e.f, env);
    case 'tup': return {v: 'tup', xs: e.es.map(x => evalE(x, env))};
    case 'list': return {v: 'list', xs: e.es.map(x => evalE(x, env))};
    case 'let': { let env2 = env; for (const d of e.ds) env2 = evalD(d, env2); return evalE(e.b, env2); }
    case 'op': {
      const a = evalE(e.a, env), b = evalE(e.b, env);
      switch (e.o) {
        case '::': return {v: 'list', xs: [a, ...(b as any).xs]};
        case '@': return {v: 'list', xs: [...(a as any).xs, ...(b as any).xs]};
        case '^': return {v: 'str', s: (a as any).s + (b as any).s};
        case '+': return {v: a.v as 'int', n: num(a) + num(b)};
        case '-': return {v: a.v as 'int', n: num(a) - num(b)};
        case '>': return {v: 'bool', b: num(a) > num(b)};
        case '<': return {v: 'bool', b: num(a) < num(b)};
        case '=': return {v: 'bool', b: JSON.stringify(a) === JSON.stringify(b)};
      }
      throw new Error(`op ${e.o}`);
    }
  }
};
const evalD = (d: Decl, env: VEnv): VEnv => {
  const env2 = new Map(env);
  if (d.d === 'val') { const x = evalE(d.b, env); if (!match(d.p, x, env2)) throw new Error('Bind'); return env2; }
  if (d.d === 'exp') { env2.set('it', evalE(d.b, env)); return env2; }
  if (d.d === 'fun') {
    const arity = d.clauses[0].ps.length;
    const call = (args: Val[]): Val => {
      for (const cl of d.clauses) { const b = new Map(env2); if (cl.ps.every((p, i) => match(p, args[i], b))) return evalE(cl.b, b); }
      throw new Error(`Match in ${d.name}`);
    };
    const curry = (args: Val[]): Val => ({v: 'fn', f: x => args.length + 1 === arity ? call([...args, x]) : curry([...args, x])});
    env2.set(d.name, curry([]));
    return env2;
  }
  return env2;
};
const BUILTIN: VEnv = new Map([['size', {v: 'fn', f: (s: Val) => ({v: 'int', n: (s as any).s.length})} as Val]]);
/** Runs a program; returns the environment after it. */
export const run = (src: string) => parse(src).reduce<VEnv>((env, d) => evalD(d, env), new Map(BUILTIN));
/** Evaluates expression `exp` after the declarations in `src`, printed as SML prints values. */
export const value = (src: string, exp: string) => fmt(evalE((parse(exp)[0] as any).b, run(src)));
export const fmt = (x: Val): string => {
  switch (x.v) {
    case 'int': case 'real': return x.n < 0 ? '~' + -x.n : String(x.n);
    case 'str': return `"${x.s}"`;
    case 'bool': return String(x.b);
    case 'list': return `[${x.xs.map(fmt).join(',')}]`;
    case 'tup': return `(${x.xs.map(fmt).join(',')})`;
    case 'con': return x.a ? `${x.c} ${x.a.v === 'con' && x.a.a ? `(${fmt(x.a)})` : fmt(x.a)}` : x.c;
    case 'fn': return 'fn';
  }
};

// ================================================================ the programs of Part 2 (exactly as on screen)
export const SRC = {
  inc: 'fun inc n = n + 1',
  app: 'fun app a b = b (a + 1)',
  alt: 'fun alt a (h::t) = if a > 3 then t else h',
  foo: 'fun foo f nil = nil\n  | foo f (h::t) = (f h)::(foo f t)',
  bar: 'fun bar k = foo (foo inc) k',
  accumulate: 'fun accumulate f v [] = v\n  | accumulate f v (h::t) = accumulate f (f v h) t',
  reverse: 'fun reverse l = accumulate (fn t => fn h => h::t) [] l',
  reduceDef: 'fun reduce f nil v = v | reduce f (a::y) v = f(a, reduce f y v)',
  reduce: 'fun reduce f l v = accumulate (fn r => fn h => f (h, r)) v (reverse l)',
  rejectIf: 'if true then 1 else "one"',
  rejectFn: '(fn f => (f 1, f true)) (fn x => x)',
  acceptLet: 'let val f = fn x => x in (f 1, f true) end',
  item: 'datatype item = Int of int | Bool of bool | Real of real | Str of string\ntype IBRSList = item list',
  example: 'val example : IBRSList = [Int 1, Bool true, Str "foo", Real 3.14]',
  sumints: 'fun sumints [] = 0\n  | sumints (Int n :: rest) = n + sumints rest\n  | sumints (_ :: rest) = sumints rest',
  tree: 'datatype tree = Leaf of int | Node of int * tree * tree',
  ada: '("Ada", 36, true)',
};
const P3 = [SRC.inc, SRC.app, SRC.foo, SRC.bar].join('\n');
const P4 = [SRC.accumulate, SRC.reverse].join('\n');
const P5 = [SRC.item, SRC.example, SRC.sumints].join('\n');

/** Problem 3's five declarations: each one's type, or its error. (c) is checked on its own. */
export const p3 = () => {
  const ck = new Checker(); const r = ck.run(P3);
  const alt = typeOf(SRC.alt);
  return {inc: r.types.inc, app: r.types.app, foo: r.types.foo, bar: r.types.bar, alt,
    fooInc: typeOf(`${SRC.inc}\n${SRC.foo}\nval it = foo inc`).t, barRun: value(P3, 'bar [[1,2],[],[3]]'),
    barRunT: typeOf(`${P3}\nval it = bar [[1,2],[],[3]]`).t};
};
/** Problem 1's rejected and accepted programs. */
export const p1 = () => ({rejectIf: typeOf(SRC.rejectIf), rejectFn: typeOf(SRC.rejectFn), acceptLet: typeOf(SRC.acceptLet), acceptLetV: value('', SRC.acceptLet),
  ada: typeOf(SRC.ada).t});
/** The syntax tree of `if x > 0 then 1 else "no"` with x : int: each node's type, bottom up, and where it fails. */
export const ifTree = () => {
  const ck = new Checker(); ck.env.set('x', mono(INT));
  const ty = (s: string) => { try { return show(ck.exp((parse(s)[0] as any).b, ck.env), ck.S); } catch { return '✗'; } };
  return {x: ty('x'), zero: ty('0'), gt: ty('x > 0'), one: ty('1'), no: ty('"no"'), whole: typeOf(`val x = 0\nval it = if x > 0 then 1 else "no"`)};
};
/** Toolkit E's demo ledger, fn x => x + 1, and the identity's principal type. */
export const demo = () => ({inc: typeOf('val it = fn x => x + 1').t, id: typeOf('fun id x = x').t,
  // each instance is accepted as a type for id; a non-instance is not
  instances: ['int', 'bool', 'int list'].map(t => ({t: `${t} -> ${t}`, ok: typeOf(`fun id x = x\nval f : ${t} -> ${t} = id`).ok})),
  nonInstance: typeOf('fun id x = x\nval f : int -> bool = id').ok});
/** Problem 4. */
export const p4 = () => {
  const r = new Checker().run(P4 + '\n' + SRC.reduceDef.replace('reduce', 'reduce').replace(/reduce/g, 'reduceDef') + '\n' + SRC.reduce);
  const ex = `${SRC.accumulate}\nval it = accumulate (fn n => fn s => n + size s) 0 ["ab", "cde"]`;
  const laps = ['[]', '["ab"]', '["ab", "cde"]'].map(l => value(SRC.accumulate, `accumulate (fn n => fn s => n + size s) 0 ${l}`));
  const revSteps = ['[]', '[1]', '[1,2]', '[1,2,3]'].map(l => value(P4, `reverse ${l}`));
  const sym = `${P4}\n${SRC.reduce}`;
  const build = ['[]', '["a3"]', '["a2", "a3"]', '["a1", "a2", "a3"]'].map(l => value(sym, `reduce (fn (a, r) => "f(" ^ a ^ ", " ^ r ^ ")") ${l} "v"`));
  const defBuild = value(SRC.reduceDef, `reduce (fn (a, r) => "f(" ^ a ^ ", " ^ r ^ ")") ["a1", "a2", "a3"] "v"`);
  return {
    accumulate: r.types.accumulate, reverse: r.types.reverse, reduce: r.types.reduce, reduceDef: r.types.reduceDef,
    example: value(SRC.accumulate, `accumulate (fn n => fn s => n + size s) 0 ["ab", "cde"]`), exampleT: typeOf(ex).t, laps, revSteps,
    build, defBuild,
    minus: value(sym, 'reduce (fn (a, r) => a - r) [1,2,3] 0'), minusDef: value(SRC.reduceDef, 'reduce (fn (a, r) => a - r) [1,2,3] 0'),
  };
};
/** Problem 4, part 1: the equations of the steps, solved. Unknowns F V L R (then E, S); the result must equal the inferred type. */
export const ledger = () => {
  const S = new Solver();
  const [F, V, Lt, R, E, Sx] = [S.fresh(), S.fresh(), S.fresh(), S.fresh(), S.fresh(), S.fresh()];
  const steps: [string, Ty, Ty][] = [
    ['L = E list', Lt, listT(E)], ['R = V', R, V], ['F = V -> E -> S', F, arrow(V, arrow(E, Sx))], ['S = V', Sx, V],
  ];
  steps.forEach(([, a, b]) => S.unify(a, b));
  const names = new Map<number, string>();
  const t = show(arrow(F, arrow(V, arrow(Lt, R))), S, names);
  // the same solution written with the step's own letters, before renaming V to 'a and E to 'b
  const sym = show(arrow(F, arrow(V, arrow(Lt, R))), S, new Map([[(S.prune(V) as any).id, 'V'], [(S.prune(E) as any).id, 'E']]));
  return {steps: steps.map(s => s[0]), t, sym};
};
/** Problem 5. */
export const p5 = () => {
  const r = new Checker().run(P5 + '\n' + SRC.tree);
  return {example: r.types.example, sumints: r.types.sumints, exampleV: value(P5, 'example'),
    sum1: value(P5, 'sumints example'), sum2: value(P5, 'sumints (Int 40 :: Real 2.5 :: example @ [Int 1])'),
    tree: r.err ? 'error' : 'ok'};
};

// ================================================================ C facts (from runs, 2026-12-10, clang on arm64)
/** The bits of the float 1.0, read as an int (check/c/union.c printed 1065353216). */
export const floatBits = (x: number) => {
  const b = new DataView(new ArrayBuffer(4)); b.setFloat32(0, x);
  const u = b.getUint32(0), s = u.toString(2).padStart(32, '0');
  return {asInt: b.getInt32(0), bits: `${s[0]} ${s.slice(1, 9)} ${s.slice(9)}`};
};
/** check/c/ibrs.c with the tag test deleted: compiled with no warning; one run printed this (it varies with addresses). */
export const C_WRONG_RUN = 1444924297;
export const C_STRUCT_ERR = "error: assigning to 'struct point' from incompatible type 'struct complex'";
