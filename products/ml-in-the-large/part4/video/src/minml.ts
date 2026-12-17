// Mini ML, ported from check/minml.py (a model of the source's type checker and its `interpret` wrapper).
// Every type, substitution, scheme and reply shown in Part 4 is computed here. check/minml-test.ts runs the
// same claims as minml.py against this port.
// Adds a small parser for the strings shown on screen (the source's parser is not printed): numbers, true/false,
// identifiers, + - *, ::, =, [..], (..), let x = e in e [end], if e then e else e.

// ---------------------------------------------------------------- abstract syntax
export type Exp =
  | {k: 'NUMBER'; n: number} | {k: 'BOOL'; b: boolean}
  | {k: 'SUM' | 'DIFF' | 'PROD' | 'CONS' | 'EQ'; a: Exp; b: Exp}
  | {k: 'LIST'; es: Exp[]} | {k: 'COND'; c: Exp; a: Exp; b: Exp}
  | {k: 'DECL'; x: string; a: Exp; b: Exp} | {k: 'IDENT'; x: string};
export const NUM = (n: number): Exp => ({k: 'NUMBER', n});
export const BOOLE = (b: boolean): Exp => ({k: 'BOOL', b});
export const SUM = (a: Exp, b: Exp): Exp => ({k: 'SUM', a, b});
export const PROD = (a: Exp, b: Exp): Exp => ({k: 'PROD', a, b});
export const CONS = (a: Exp, b: Exp): Exp => ({k: 'CONS', a, b});
export const LIST = (...es: Exp[]): Exp => ({k: 'LIST', es});
export const DECL = (x: string, a: Exp, b: Exp): Exp => ({k: 'DECL', x, a, b});
export const IDENT = (x: string): Exp => ({k: 'IDENT', x});

/** The source's constructor names, for drawing abstract syntax. */
export const CTOR: Record<string, string> = {NUMBER: 'NUMBERexpr', BOOL: 'BOOLexpr', SUM: 'SUMexpr', DIFF: 'DIFFexpr', PROD: 'PRODexpr', CONS: 'CONSexpr', EQ: 'EQexpr', LIST: 'LISTexpr', COND: 'CONDexpr', DECL: 'DECLexpr', IDENT: 'IDENTexpr'};
/** An abstract syntax tree as a printed SML value, e.g. SUMexpr(NUMBERexpr 1, NUMBERexpr 2). */
export const showExp = (e: Exp): string => {
  switch (e.k) {
    case 'NUMBER': return `NUMBERexpr ${e.n}`;
    case 'BOOL': return `BOOLexpr ${e.b}`;
    case 'IDENT': return `IDENTexpr "${e.x}"`;
    case 'LIST': return `LISTexpr [${e.es.map(showExp).join(', ')}]`;
    case 'COND': return `CONDexpr(${showExp(e.c)}, ${showExp(e.a)}, ${showExp(e.b)})`;
    case 'DECL': return `DECLexpr("${e.x}", ${showExp(e.a)}, ${showExp(e.b)})`;
    default: return `${CTOR[e.k]}(${showExp(e.a)}, ${showExp(e.b)})`;
  }
};
/** Tree form for drawing: label and children. */
export type ANode = {label: string; kids: ANode[]};
export const astTree = (e: Exp): ANode => {
  switch (e.k) {
    case 'NUMBER': return {label: `NUMBERexpr ${e.n}`, kids: []};
    case 'BOOL': return {label: `BOOLexpr ${e.b}`, kids: []};
    case 'IDENT': return {label: `IDENTexpr "${e.x}"`, kids: []};
    case 'LIST': return {label: 'LISTexpr', kids: e.es.map(astTree)};
    case 'COND': return {label: 'CONDexpr', kids: [astTree(e.c), astTree(e.a), astTree(e.b)]};
    case 'DECL': return {label: `DECLexpr "${e.x}"`, kids: [astTree(e.a), astTree(e.b)]};
    default: return {label: CTOR[e.k], kids: [astTree(e.a), astTree(e.b)]};
  }
};

// ---------------------------------------------------------------- parser (for the strings on screen)
export class Syntax extends Error {}
export const parse = (src: string): Exp => {
  const toks = src.match(/\d+|[A-Za-z_][A-Za-z0-9_']*|::|[-+*=\[\](),]/g) || [];
  let i = 0;
  const peek = () => toks[i], eat = (t?: string) => { const x = toks[i++]; if (t !== undefined && x !== t) throw new Syntax(`expected ${t}`); return x; };
  const expr = (): Exp => {
    if (peek() === 'let') { eat('let'); const x = eat(); eat('='); const a = expr(); eat('in'); const b = expr(); if (peek() === 'end') eat('end'); return DECL(x, a, b); }
    if (peek() === 'if') { eat('if'); const c = expr(); eat('then'); const a = expr(); eat('else'); const b = expr(); return {k: 'COND', c, a, b}; }
    return eq();
  };
  const eq = (): Exp => { const a = cons(); if (peek() === '=') { eat('='); return {k: 'EQ', a, b: cons()}; } return a; };
  const cons = (): Exp => { const a = add(); if (peek() === '::') { eat('::'); return CONS(a, cons()); } return a; };
  const add = (): Exp => { let a = mul(); while (peek() === '+' || peek() === '-') { const o = eat(); const b = mul(); a = o === '+' ? SUM(a, b) : {k: 'DIFF', a, b}; } return a; };
  const mul = (): Exp => { let a = atom(); while (peek() === '*') { eat('*'); a = PROD(a, atom()); } return a; };
  const atom = (): Exp => {
    const t = peek();
    if (t === undefined) throw new Syntax('unexpected end');
    if (/^\d+$/.test(t)) { eat(); return NUM(+t); }
    if (t === 'true' || t === 'false') { eat(); return BOOLE(t === 'true'); }
    if (t === '(') { eat('('); const e = expr(); eat(')'); return e; }
    if (t === '[') { eat('['); const es: Exp[] = []; if (peek() !== ']') { es.push(expr()); while (peek() === ',') { eat(','); es.push(expr()); } } eat(']'); return LIST(...es); }
    if (/^[A-Za-z_]/.test(t) && !['let', 'in', 'end', 'if', 'then', 'else'].includes(t)) { eat(); return IDENT(t); }
    throw new Syntax(`unexpected ${t}`);
  };
  const e = expr();
  if (i !== toks.length) throw new Syntax(`unexpected ${toks[i]}`);
  return e;
};

// ---------------------------------------------------------------- types
export type Ty = 'INT' | 'BOOL' | {k: 'LIST'; t: Ty} | {k: 'TV'; n: number};
export const TLIST = (t: Ty): Ty => ({k: 'LIST', t});
export const TV = (n: number): Ty => ({k: 'TV', n});
const isTV = (t: Ty): t is {k: 'TV'; n: number} => typeof t === 'object' && t.k === 'TV';
const isL = (t: Ty): t is {k: 'LIST'; t: Ty} => typeof t === 'object' && t.k === 'LIST';
export const tyEq = (a: Ty, b: Ty): boolean => a === b || (isTV(a) && isTV(b) && a.n === b.n) || (isL(a) && isL(b) && tyEq(a.t, b.t));
export type Subst = Map<number, Ty>;
export const apply = (S: Subst, t: Ty): Ty => isL(t) ? TLIST(apply(S, t.t)) : isTV(t) && S.has(t.n) ? apply(S, S.get(t.n)!) : t;
const occurs = (n: number, t: Ty): boolean => (isTV(t) && t.n === n) || (isL(t) && occurs(n, t.t));
export class UnifyError extends Error {}
export const unify = (a: Ty, b: Ty): Subst => {
  if (tyEq(a, b)) return new Map();
  if (isTV(a)) { if (occurs(a.n, b)) throw new UnifyError(); return new Map([[a.n, b]]); }
  if (isTV(b)) return unify(b, a);
  if (isL(a) && isL(b)) return unify(a.t, b.t);
  throw new UnifyError();
};
/** Prints a type; tvName names a type variable (default 'aN). */
export const pr = (t: Ty, tvName: (n: number) => string = n => `'a${n}`): string =>
  t === 'INT' ? 'int' : t === 'BOOL' ? 'bool' : isL(t) ? `${pr(t.t, tvName)} list` : tvName(t.n);
export const freeTVs = (t: Ty): number[] => isL(t) ? freeTVs(t.t) : isTV(t) ? [t.n] : [];

export class NotImplemented extends Error { constructor(public msg: string) { super(msg); } }
export class TypeError_ extends Error { constructor(public msg: string) { super(msg); } }

// ---------------------------------------------------------------- Version 1
const V1_MSG: Record<string, string> = {DIFF: '(minus)', PROD: '(product)', LIST: '(lists)', CONS: '(lists)', EQ: '(equality)', COND: '(conditional)', DECL: '(declaration)', IDENT: '(identifier)'};
export const tc1 = (e: Exp): Ty => {
  if (e.k === 'BOOL') throw new NotImplemented('(boolean constants)');
  if (e.k === 'NUMBER') return 'INT';
  if (e.k === 'SUM') {
    for (const x of [e.a, e.b]) if (tc1(x) !== 'INT') throw new TypeError_('expected int');
    return 'INT';
  }
  throw new NotImplemented(V1_MSG[e.k]);
};

// ---------------------------------------------------------------- Versions 2 and 4
export type Scheme = {vars: number[]; t: Ty};
export type TraceEv = {k: 'nil'; v: number} | {k: 'cons'; S1: Subst; S2: Subst} | {k: 'inst'; x: string; from: number[]; to: number[]};
export const makeTc = (trace?: TraceEv[]) => {
  let n = 0;
  const fresh = () => ++n;
  const tc = (TE: Record<string, Scheme> | null, e: Exp): Ty => {
    switch (e.k) {
      case 'BOOL': return 'BOOL';
      case 'NUMBER': return 'INT';
      case 'SUM': case 'DIFF': case 'PROD':
        for (const x of [e.a, e.b]) if (apply(new Map(), tc(TE, x)) !== 'INT') throw new TypeError_('expected int');
        return 'INT';
      case 'LIST': {
        if (!e.es.length) { const v = fresh(); trace?.push({k: 'nil', v}); return TLIST(TV(v)); }
        return tc(TE, CONS(e.es[0], LIST(...e.es.slice(1))));
      }
      case 'CONS': {
        const t1 = tc(TE, e.a), t2 = tc(TE, e.b);
        const nw = fresh(), t2p = TLIST(TV(nw));
        let S1: Subst, S2: Subst;
        try { S1 = unify(t2, t2p); } catch { throw new TypeError_('expected list type'); }
        try { S2 = unify(apply(S1, TV(nw)), apply(S1, t1)); } catch { throw new TypeError_('element and list have different types'); }
        trace?.push({k: 'cons', S1, S2});
        return apply(S2, apply(S1, t2));
      }
      case 'DECL': {
        if (!TE) throw new NotImplemented('(declaration)');
        const t1 = tc(TE, e.a);
        const scheme = close(t1);
        return tc({...TE, [e.x]: scheme}, e.b);
      }
      case 'IDENT': {
        if (!TE) throw new NotImplemented('(identifier)');
        if (!(e.x in TE)) throw new TypeError_(`identifier ${e.x} not declared`);
        const {vars, t} = TE[e.x];
        const to = vars.map(() => fresh());
        trace?.push({k: 'inst', x: e.x, from: vars, to});
        return apply(new Map(vars.map((v, i) => [v, TV(to[i])])), t);
      }
      default: throw new NotImplemented(V1_MSG[e.k]);
    }
  };
  return tc;
};
/** close: quantify every type variable (right only while there are no lambdas). */
export const close = (t: Ty): Scheme => ({vars: freeTVs(t), t});
/** instance: each bound variable replaced by a fresh one, numbered from `next`. */
export const instance = (s: Scheme, next: number): Ty => apply(new Map(s.vars.map((v, i) => [v, TV(next + i)])), s.t);
export const prScheme = (s: Scheme, tvName?: (n: number) => string) => (s.vars.length ? `∀${s.vars.map(v => (tvName ?? (n => `'a${n}`))(v)).join(' ')}. ` : '') + pr(s.t, tvName);

export const typecheck2 = (e: Exp, trace?: TraceEv[]) => makeTc(trace)(null, e);
export const typecheck4 = (e: Exp, trace?: TraceEv[], TE: Record<string, Scheme> = {}) => makeTc(trace)(TE, e);
/** Every binding made during a check, merged; resolve(v) follows them to the end. */
export const bindings = (trace: TraceEv[]): Subst => {
  const m: Subst = new Map();
  for (const ev of trace) if (ev.k === 'cons') { for (const [k, v] of ev.S1) m.set(k, v); for (const [k, v] of ev.S2) m.set(k, v); }
  return m;
};
export const resolve = (m: Subst, v: number): Ty => { let t: Ty = TV(v); for (let i = 0; i < 20; i++) t = apply(m, t); return t; };

// ---------------------------------------------------------------- interpret (Version 1 evaluator)
class Unimplemented extends Error {}
const evaluate1 = (e: Exp): number | boolean => {
  if (e.k === 'BOOL') return e.b;
  if (e.k === 'NUMBER') return e.n;
  if (e.k === 'SUM' || e.k === 'DIFF' || e.k === 'PROD') {
    const a = evaluate1(e.a) as number, b = evaluate1(e.b) as number;
    return e.k === 'SUM' ? a + b : e.k === 'DIFF' ? a - b : a * b;
  }
  throw new Unimplemented();
};
const printValue = (v: number | boolean) => String(v);
/** The Interpreter functor's interpret, over a given type checker. Reply strings exactly as the source builds them. */
export const interpretWith = (check: (e: Exp) => Ty) => (src: string, opt: {tc?: boolean; eval?: boolean} = {}): string => {
  const {tc = true, eval: ev = true} = opt;
  try {
    const abstsyn = parse(src);
    const typestr = tc ? pr(check(abstsyn)) : '(disabled)';
    const valuestr = ev ? printValue(evaluate1(abstsyn)) : '(disabled)';
    return valuestr + ' : ' + typestr;
  } catch (x) {
    if (x instanceof Unimplemented) return 'Evaluator not fully implemented';
    if (x instanceof NotImplemented) return 'Typechecker not fully implemented ' + x.msg;
    if (x instanceof TypeError_) return 'Type Error: ' + x.msg;
    if (x instanceof Syntax) return 'Syntax Error: ' + x.message;
    throw x;
  }
};
export const interpret1 = interpretWith(tc1);
export const interpret2 = interpretWith(e => typecheck2(e));
export const interpret4 = interpretWith(e => typecheck4(e));
/** Like interpret, but reports only the type checker's part (for replies where only the type matters). */
export const typeReply = (check: (e: Exp) => Ty, src: string): string => {
  try { return pr(check(parse(src))); }
  catch (x) { if (x instanceof TypeError_) return 'Type Error: ' + x.msg; if (x instanceof NotImplemented) return 'Typechecker not fully implemented ' + x.msg; throw x; }
};

// ---------------------------------------------------------------- the worked examples, computed once
/** [ [], [[5]] ]: the four empty lists in the order the checker meets them, named 'a1..'a4, each one's final
    binding, and the order in which they become fully known (the source's S1..S4). */
export const workedNested = () => {
  const tr: TraceEv[] = [];
  const t = typecheck2(parse('[ [], [[5]] ]'), tr);
  const nils = tr.filter(e => e.k === 'nil').map(e => (e as any).v as number);
  const name = (n: number) => { const i = nils.indexOf(n); return i >= 0 ? `'a${i + 1}` : `'b${n}`; };
  const m = bindings(tr);
  const final = nils.map(v => pr(resolve(m, v), name));
  // order of grounding: replay the cons steps and see when each nil's type variable stops containing variables
  const acc: Subst = new Map(); const ground: number[] = [];
  for (const ev of tr) if (ev.k === 'cons') {
    for (const [k, v] of ev.S1) acc.set(k, v); for (const [k, v] of ev.S2) acc.set(k, v);
    nils.forEach((v, i) => { if (!ground.includes(i)) { let x: Ty = TV(v); for (let j = 0; j < 20; j++) x = apply(acc, x); if (!freeTVs(x).length) ground.push(i); } });
  }
  return {type: pr(t), nils: nils.map((_, i) => `'a${i + 1}`), final, order: ground};
};
/** [ [4], [[5]] ] is not well typed. */
export const workedBad = () => { try { typecheck2(parse('[ [4], [[5]] ]')); return 'typed'; } catch (x) { return (x as TypeError_).msg; } };
/** let x = [] in … : the nil's variable ('a1), the instances ('a2, 'a3, …) and their bindings. */
export const workedLet = (src: string) => {
  const tr: TraceEv[] = [];
  const t = typecheck4(parse(src), tr);
  const nil = (tr.find(e => e.k === 'nil') as any).v as number;
  const insts = tr.filter(e => e.k === 'inst').map(e => (e as any).to[0] as number);
  const names = new Map<number, string>([[nil, "'a1"], ...insts.map((v, i) => [v, `'a${i + 2}`] as [number, string])]);
  const name = (n: number) => names.get(n) ?? `'b${n}`;
  const m = bindings(tr);
  return {type: pr(t, name), scheme: `∀'a1. 'a1 list`, schemeOk: prScheme(close(TLIST(TV(nil))), name), insts: insts.map(v => ({tv: name(v), to: pr(resolve(m, v), name)}))};
};
