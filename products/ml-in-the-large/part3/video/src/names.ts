// A small model of the 1990 Standard ML static semantics for modules (a TypeScript port of check/names.py,
// extended with realisations found by matching and with cutting-down). Structures and types are decorated
// with NAMES; two structures (types) share iff they carry the same name.
//   * `struct … end` takes a fresh structure name and `datatype` a fresh type name (generative);
//     `type t = ty` and `structure A = B` take no name of their own.
//   * a functor's generative names are renewed at every application; names free in its body stay.
//   * a structure is an instance of a signature if a realisation of the signature's BOUND names turns the
//     signature's decoration into the structure's; it MATCHES if it can first be cut down by forgetting
//     components and polymorphism.
// Names are labels. The labels the video shows (n1, t1, n38, t23, …) are given to the supply, and the supply
// refuses a label twice, so every "fresh" claim is checked; every equation is computed from the decorations.

// ------------------------------------------------------------------ types and names
/** A type: a name ('int', 't1', 's2', a type variable "'a") or a constructor applied to arguments. */
export type Ty = string | {c: string; a: Ty[]};
export const arrow = (x: Ty, y: Ty): Ty => ({c: '->', a: [x, y]});
export const app = (con: string, ...a: Ty[]): Ty => ({c: con, a});
export const showTy = (t: Ty): string => {
  if (typeof t === 'string') return t;
  if (t.c === '->') return `${showTy(t.a[0])}→${showTy(t.a[1])}`;
  return `${t.a.map(showTy).join(' ')} ${t.c}`;
};
export const eqTy = (x: Ty, y: Ty): boolean => showTy(x) === showTy(y);

/** A name supply: hands out the labels it is asked for, and refuses one already used. */
export class Supply {
  used = new Set<string>(['int', 'bool', 'unit', 'string', 'real', '->']);
  fresh(label: string): string {
    if (this.used.has(label)) throw new Error(`name ${label} is not fresh`);
    this.used.add(label);
    return label;
  }
}

/** A decorated structure. kinds says how each type component was declared. */
export type Str = {name: string; types: Record<string, Ty>; kinds: Record<string, 'datatype' | 'type'>; cons: string[];
  strs: Record<string, Str>; vals: Record<string, Ty>};
export const str = (name: string, o: Partial<Omit<Str, 'name'>> = {}): Str =>
  ({name, types: {}, kinds: {}, cons: [], strs: {}, vals: {}, ...o});
const walk = (s: Str, path: string[]) => path.reduce((x, p) => x.strs[p], s);
export const strOf = (env: Record<string, Str>, p: string) => { const [h, ...r] = p.split('.'); return walk(env[h], r); };
export const tyOf = (env: Record<string, Str>, p: string): Ty => {
  const parts = p.split('.'); const last = parts.pop()!;
  return walk(env[parts[0]], parts.slice(1)).types[last];
};

// ------------------------------------------------------------------ the Stack example (names from the source)
export const stackEx = () => {
  const N = new Supply();
  const env: Record<string, Str> = {};
  const t1 = N.fresh('t1');
  env.Stack = str(N.fresh('n1'), {types: {elt: 'int', stack: t1}, kinds: {elt: 'type', stack: 'datatype'}, cons: ['ST'], vals: {initStack: t1}});
  env.StackUser1 = str(N.fresh('n2'), {strs: {Stack1: env.Stack}});
  const user2Name = N.fresh('n38');            // struct … end: fresh
  const t23 = N.fresh('t23');                   // a second datatype declaration: fresh
  env.StackUser2 = str(user2Name, {types: {stack: t23}, kinds: {stack: 'datatype'}, strs: {Stack2: env.Stack}});
  const same = (a: string, b: string) => strOf(env, a).name === strOf(env, b).name;
  const sameTy = (a: string, b: string) => eqTy(tyOf(env, a), tyOf(env, b));
  return {
    env,
    eq: {
      users12: same('StackUser1.Stack1', 'StackUser2.Stack2'),          // true
      eltInt: eqTy(tyOf(env, 'Stack.elt'), 'int'),                       // true
      stackUser1: sameTy('Stack.stack', 'StackUser1.Stack1.stack'),     // true
      usersSame: same('StackUser1', 'StackUser2'),                       // false
      stackUser2: sameTy('Stack.stack', 'StackUser2.stack'),            // false
    },
  };
};

// ------------------------------------------------------------------ functors: generative and external names
/** A nullary functor: body(N, gen) builds the result, taking its generative names from gen. Each application gets
    its own labels for them (fresh, checked by the supply). */
export const stackFctEx = () => {
  const N = new Supply();
  const body = (m: string, s: string) => str(N.fresh(m), {types: {stack: N.fresh(s)}, kinds: {stack: 'datatype'}, vals: {data: s}});
  const S1 = body('n7', 't7'), S2 = body('n8', 't8');
  return {S1, S2, sameStr: S1.name === S2.name, sameStack: eqTy(S1.types.stack, S2.types.stack), sameData: eqTy(S1.vals.data, S2.vals.data)};
};
export const stackFct2Ex = () => {
  const N = new Supply();
  const myper = str(N.fresh('n1'), {types: {num: N.fresh('t1')}, kinds: {num: 'datatype'}, cons: ['NUM']});
  // functor StackFct'() =(m2) struct(m2) structure MyPer = MyPervasives; type stack = MyPer.num list ref; val data : stack end
  const body = (m: string) => str(N.fresh(m), {strs: {MyPer: myper}, types: {stack: app('ref', app('list', myper.types.num))}, kinds: {stack: 'type'}});
  const S1 = body('n8'), S2 = body('n9');
  return {myper, S1, S2, eqs: [S1.name === S2.name, S1.strs.MyPer.name === S2.strs.MyPer.name, eqTy(S1.types.stack, S2.types.stack)]};
};

// ------------------------------------------------------------------ signatures: realisation and matching
/** A decorated signature: its own name (bound), type components, value specs, kinds of the type specs, and the
    list of bound names. Everything else in it is free. */
export type Sig = {name: string; types: Record<string, Ty>; kinds: Record<string, 'datatype' | 'type'>; vals: Record<string, Ty>; bound: string[]};

/** One-way matching with two kinds of variable: the signature's bound names (the realisation) and the structure's
    type variables (instantiating its polymorphism). Returns false if the two terms can't be made equal. */
const isTyVar = (x: string) => x.startsWith("'");
const resolve = (t: Ty, real: Record<string, Ty>, inst: Record<string, Ty>): Ty => {
  if (typeof t === 'string') return t in real ? resolve(real[t], real, inst) : t in inst ? resolve(inst[t], real, inst) : t;
  return {c: t.c in real && typeof real[t.c] === 'string' ? (real[t.c] as string) : t.c, a: t.a.map(x => resolve(x, real, inst))};
};
const unify = (sig: Ty, st: Ty, bound: Set<string>, real: Record<string, Ty>, inst: Record<string, Ty>): boolean => {
  const a = resolve(sig, real, inst), b = resolve(st, real, inst);
  if (typeof a === 'string' && bound.has(a) && !(a in real)) { real[a] = b; return true; }
  if (typeof b === 'string' && isTyVar(b) && !(b in inst)) { inst[b] = a; return true; }
  if (typeof a === 'string' || typeof b === 'string') return typeof a === 'string' && typeof b === 'string' && a === b;
  if (a.a.length !== b.a.length) return false;
  // a constructor name may itself be bound (type 'a tree, decorated s1)
  if (a.c !== b.c) { if (bound.has(a.c) && !(a.c in real)) real[a.c] = b.c; else return false; }
  return a.a.every((x, i) => unify(x, b.a[i], bound, real, inst));
};

export type MatchResult = {ok: boolean; real: Record<string, Ty>; inst: Record<string, Ty>; forgotten: string[]; why?: string; failAt?: string};
/** Does structure st match signature sg? Realise the bound names, forget unspecified components, instantiate
    polymorphic values. instance = true forbids forgetting (an exact instance). */
export const match = (st: Str, sg: Sig, instance = false): MatchResult => {
  const bound = new Set(sg.bound);
  const real: Record<string, Ty> = {}, inst: Record<string, Ty> = {};
  const fail = (why: string, failAt?: string): MatchResult => ({ok: false, real, inst, forgotten: [], why, failAt});
  if (bound.has(sg.name)) real[sg.name] = st.name; else if (sg.name !== st.name) return fail('structure name');
  for (const k of Object.keys(sg.types)) {
    if (!(k in st.types)) return fail(`no type ${k}`, k);
    if (sg.kinds[k] === 'datatype' && st.kinds[k] !== 'datatype') return fail(`${k} has no constructors`, k);
    if (!unify(sg.types[k], st.types[k], bound, real, inst)) return fail(`type ${k}`, k);
  }
  for (const k of Object.keys(sg.vals)) {
    if (!(k in st.vals)) return fail(`no value ${k}`, k);
    if (!unify(sg.vals[k], st.vals[k], bound, real, inst)) return fail(`value ${k}`, k);
  }
  const forgotten = [...st.cons.filter(c => !(sg.kinds && Object.values(sg.kinds).includes('datatype'))),
    ...Object.keys(st.vals).filter(k => !(k in sg.vals)), ...Object.keys(st.types).filter(k => !(k in sg.types))];
  if (instance && forgotten.length) return {ok: false, real, inst, forgotten, why: 'components to forget'};
  return {ok: true, real, inst, forgotten};
};
/** The decoration a component gets after matching (the realisation applied). */
export const realise = (t: Ty, r: MatchResult) => resolve(t, r.real, {});

// Stack (with fun new) and StackSigA / StackSigB
export const STACK_N = str('n1', {types: {elt: 'int', stack: 't1'}, kinds: {elt: 'type', stack: 'datatype'}, cons: ['ST'], vals: {new: arrow('unit', 't1')}});
export const STACKSIG_A: Sig = {name: 'm1', bound: ['m1', 's1', 's2'], types: {elt: 's1', stack: 's2'}, kinds: {elt: 'type', stack: 'datatype'}, vals: {new: arrow('unit', 's2')}};
// StackSigB: as StackSigA, but its stack shares with Stack.stack, so t1 is free and only m1, s1 are bound
export const STACKSIG_B: Sig = {name: 'm1', bound: ['m1', 's1'], types: {elt: 's1', stack: 't1'}, kinds: {elt: 'type', stack: 'datatype'}, vals: {new: arrow('unit', 't1')}};
// OddStr and WrongSig
export const ODDSTR = str('n1', {types: {elt: 'int'}, kinds: {elt: 'type'}, vals: {test: 'bool'}});
export const WRONGSIG: Sig = {name: 'm1', bound: ['m1', 's1'], types: {elt: 's1'}, kinds: {elt: 'type'}, vals: {test: 's1'}};
/** What each component alone would need s1 to be (the two pulls on WrongSig's s1). */
export const wrongPulls = () => ({elt: match(ODDSTR, {...WRONGSIG, vals: {}}).real.s1, test: match(str('n1', {vals: {test: 'bool'}}), {...WRONGSIG, types: {}, kinds: {}}).real.s1});
// Tree and TreeSig
export const TREE = str('n1', {types: {tree: 't1', intTree: app('t1', 'int')}, kinds: {tree: 'datatype', intTree: 'type'}, cons: ['LEAF', 'NODE'],
  vals: {max: arrow(app('*', 'int', 'int'), 'int'), depth: arrow(app('t1', "'a"), 'int')}});
export const TREESIG: Sig = {name: 'm1', bound: ['m1', 's1', 's2'], types: {tree: 's1', intTree: 's2'}, kinds: {tree: 'type', intTree: 'type'}, vals: {depth: arrow('s2', 'int')}};
/** After `structure Tree: TreeSig`, is Tree.intTree the same type as int Tree.tree? */
export const treeConstraint = () => {
  const r = match(TREE, TREESIG);
  const intTree = realise(TREESIG.types.intTree, r);
  const intOfTree = app(showTy(realise(TREESIG.types.tree, r)), 'int');
  return {r, intTree, intOfTree, shared: eqTy(intTree, intOfTree), depthBefore: TREE.vals.depth, depthAfter: resolve(TREE.vals.depth, {}, r.inst)};
};
/** The four type/datatype cases: does a component declared `decl` match a spec `spec`? */
export const typeVsDatatype = () => {
  const cases: {decl: 'datatype' | 'type'; spec: 'datatype' | 'type'; ok: boolean}[] = [];
  for (const decl of ['datatype', 'type'] as const) for (const spec of ['datatype', 'type'] as const) {
    const st = str('n1', {types: {t: decl === 'datatype' ? 't1' : 'int'}, kinds: {t: decl}, cons: decl === 'datatype' ? ['C'] : []});
    const sg: Sig = {name: 'm1', bound: ['m1', 's1'], types: {t: 's1'}, kinds: {t: spec}, vals: {}};
    cases.push({decl, spec, ok: match(st, sg).ok});
  }
  return cases;
};

// ------------------------------------------------------------------ signature constraints: Sym and NewSym
export const symEx = () => {
  const N = new Supply();
  const Sym = str(N.fresh('n1'), {types: {sym: N.fresh('t1'), code: 'int'}, kinds: {sym: 'datatype', code: 'type'}, cons: ['SYM'],
    vals: {hash: arrow('t1', 'int'), mksym: arrow('string', 't1'), nameof: arrow('t1', 'string')}});
  const NewSym = str(N.fresh('n2'), {types: {sym: 'string', code: 'int'}, kinds: {sym: 'type', code: 'type'},
    vals: {hash: arrow('string', 'int'), mksym: arrow('string', 'string'), nameof: arrow('string', 'string')}});
  const SYMSIG: Sig = {name: 'm1', bound: ['m1', 's1'], types: {sym: 's1', code: 'int'}, kinds: {sym: 'type', code: 'type'},
    vals: {hash: arrow('s1', 'int'), mksym: arrow('string', 's1'), nameof: arrow('s1', 'string')}};
  // a constraint gives the instantiated signature: sym is whatever the realisation says
  const view = (s: Str) => { const r = match(s, SYMSIG); return {ok: r.ok, sym: realise(SYMSIG.types.sym, r)}; };
  const vNew = view(NewSym), vSym = view(Sym);
  // "a" ^ X.mksym "d": ^ wants string * string
  const concatOk = (v: {sym: Ty}) => eqTy(v.sym, 'string');
  return {vNew, vSym, newOk: concatOk(vNew), symOk: concatOk(vSym), result: 'a' + 'd'};
};

// ------------------------------------------------------------------ functors with arguments: SymDir
export const symDirEx = () => {
  const N = new Supply();
  const actual = str(N.fresh('n1'), {types: {sym: 'string'}, kinds: {sym: 'type'}});
  // the parameter signature: eqtype sym, bound m1, s1. The body is decorated against a structure that matches it precisely.
  const SYMSIG: Sig = {name: 'm1', bound: ['m1', 's1'], types: {sym: 's1'}, kinds: {sym: 'type'}, vals: {}};
  const r = match(actual, SYMSIG);
  // version 1: datatype dir = DIR of Sym.sym -> int  (generative: a fresh type name)
  const res1 = str(N.fresh('n4'), {types: {dir: N.fresh('t4')}, kinds: {dir: 'datatype'}, cons: ['DIR']});
  // version 2: type dir = Sym.sym -> int  (the body's dir is s1 -> int; the realisation carries s1 to string)
  const bodyDir = arrow('s1', 'int');
  const res2 = str(N.fresh('n5'), {types: {dir: realise(bodyDir, r)}, kinds: {dir: 'type'}});
  // fn (d: Result.dir) => d "abc": legal iff dir is a function type taking a string
  const appliesToString = (t: Ty) => typeof t !== 'string' && t.c === '->' && eqTy(t.a[0], 'string');
  return {r, res1, res2, bodyDir, dir2: res2.types.dir, fnOk1: appliesToString(res1.types.dir), fnOk2: appliesToString(res2.types.dir)};
};

// ------------------------------------------------------------------ S0.2: two signature expressions, one signature
const SIG_A_VALS = {lookup: 'table * Identifier.sym -> Data.value', update: 'table * Identifier.sym * Data.value -> table'};
const SIG_B_VALS = {lookup: 'table * string -> real', update: 'table * string * real -> table'};
export const glossEnv: Record<string, string> = {'Identifier.sym': 'string', 'Data.value': 'real'};
const gloss = (s: string) => s.replace(/[A-Z][A-Za-z]*\.[a-z]+/g, m => glossEnv[m] ?? m);
export const twoSigs = () => ({
  a: Object.fromEntries(Object.entries(SIG_A_VALS).map(([k, v]) => [k, gloss(v)])),
  b: Object.fromEntries(Object.entries(SIG_B_VALS).map(([k, v]) => [k, gloss(v)])),
  equal: Object.keys(SIG_A_VALS).every(k => gloss((SIG_A_VALS as any)[k]) === gloss((SIG_B_VALS as any)[k])),
});

// ------------------------------------------------------------------ bound and free names, read off a decorated listing
/** Names in a decorated listing (subscripts written _{…}); the bound list is the first _{(…)} . */
export const namesOf = (code: string) => {
  const subs = [...code.matchAll(/_\{([^}]*)\}/g)].map(m => m[1]);
  const boundM = subs.find(x => x.startsWith('('));
  const bound = boundM ? boundM.slice(1, -1).split(',') : [];
  const all = new Set<string>();
  subs.filter(x => !x.startsWith('(')).forEach(x => (x.match(/'?[A-Za-z][A-Za-z0-9]*|→/g) || []).forEach(n => all.add(n)));
  const free = [...all].filter(n => !bound.includes(n) && !n.startsWith("'"));
  return {bound, free};
};
