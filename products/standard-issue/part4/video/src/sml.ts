// A small Standard ML ('97) engine for the Standard Issue series: every reply on screen is computed here.
//   lexer + parser     core-language phrases: constants, infix ops (default fixities), application, tuples,
//                      lists, records, #label, if, andalso/orelse, let/local, fn/case/fun, val/and/rec,
//                      datatype, type, exception, raise/handle, ref/!/:=, sequences, type constraints
//   type inference     Hindley–Milner with levels; overloaded + - * ~ abs < <= > >= (default int at the end of
//                      the top-level phrase, as in SML '97); equality type variables (''a); flexible records
//                      (`...`, #label) that must be resolved by the end of the phrase; the value restriction
//   evaluator          call-by-value, environments, exceptions (Div, Bind, Match, user exceptions), references
//   printer            the series' reply style: `> 5 : int`, `> val x = 20 : int`, `fn`, `-` for abstract values
// Usage:
//   const s = new Session();  s.run('val x = 4*5;')  ->  [{k:'val', name:'x', value:'20', type:'int'}]
//   reply('3+true;')          ->  [{k:'tyerr', text:'Type clash in: 3+true', want:'int', got:'bool'}]
// No imports, so `node check/engine-test.ts` runs it directly.
// Part 4 adds a modules layer (marked MODULES below): structures, qualified names (S.x, S.T.len, 'a T.List), open,
// signatures and transparent signature matching (views, polymorphic `at least as general`, type and datatype
// specifications, exception specifications, substructures), exception aliases (exception Crap = Barf).

// ================================================================ lexer
type TokT = 'int' | 'real' | 'str' | 'id' | 'tyvar' | 'kw' | 'p' | 'sel' | 'eof';
type Tok = {t: TokT; v: string; n?: number; s: number; e: number};
const KWS = new Set(['val', 'fun', 'fn', 'and', 'in', 'let', 'local', 'end', 'if', 'then', 'else', 'andalso', 'orelse', 'as', 'case', 'of', 'op',
  'datatype', 'type', 'exception', 'raise', 'handle', 'while', 'do', 'rec', 'abstype', 'with', 'withtype',
  'structure', 'signature', 'struct', 'sig', 'open', 'eqtype', 'sharing']); // MODULES: the last line
const SYMCH = '!%&$#+-/:<=>?@\\~`^|*';
const RESERVED_SYM = new Set(['=>', '->', '|', ':', ':>', '#']);

export class ParseError extends Error {}
function lex(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  const isD = (c: string) => c >= '0' && c <= '9';
  const isA = (c: string) => /[A-Za-z]/.test(c);
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (src.startsWith('(*', i)) {
      let d = 0;
      while (i < src.length) {
        if (src.startsWith('(*', i)) { d++; i += 2; } else if (src.startsWith('*)', i)) { d--; i += 2; if (!d) break; } else i++;
      }
      continue;
    }
    const s = i;
    // numbers (a leading ~ makes a negative constant)
    if (isD(c) || (c === '~' && isD(src[i + 1] || ''))) {
      let j = i + (c === '~' ? 1 : 0);
      while (isD(src[j] || '')) j++;
      let real = false;
      if (src[j] === '.' && isD(src[j + 1] || '')) { real = true; j++; while (isD(src[j] || '')) j++; }
      if ((src[j] === 'E' || src[j] === 'e') && (isD(src[j + 1] || '') || (src[j + 1] === '~' && isD(src[j + 2] || '')))) {
        real = true; j += src[j + 1] === '~' ? 2 : 1; while (isD(src[j] || '')) j++;
      }
      const txt = src.slice(i, j).replace(/~/g, '-');
      out.push({t: real ? 'real' : 'int', v: src.slice(i, j), n: real ? parseFloat(txt) : parseInt(txt, 10), s, e: j});
      i = j; continue;
    }
    if (c === '"') {
      let j = i + 1, v = '';
      while (j < src.length && src[j] !== '"') {
        if (src[j] === '\\') {
          const d = src[j + 1];
          v += d === 'n' ? '\n' : d === 't' ? '\t' : d; j += 2;
        } else v += src[j++];
      }
      out.push({t: 'str', v, s, e: j + 1}); i = j + 1; continue;
    }
    if (c === "'") {
      let j = i; while (src[j] === "'") j++;
      while (/[A-Za-z0-9_']/.test(src[j] || '')) j++;
      out.push({t: 'tyvar', v: src.slice(i, j), s, e: j}); i = j; continue;
    }
    if (c === '#' && /[A-Za-z0-9]/.test(src[i + 1] || '')) {
      let j = i + 1; while (/[A-Za-z0-9_']/.test(src[j] || '')) j++;
      out.push({t: 'sel', v: src.slice(i + 1, j), s, e: j}); i = j; continue;
    }
    if (isA(c)) {
      let j = i; while (/[A-Za-z0-9_'.]/.test(src[j] || '')) j++;
      const w = src.slice(i, j);
      out.push({t: KWS.has(w) ? 'kw' : 'id', v: w, s, e: j}); i = j; continue;
    }
    if (src.startsWith('...', i)) { out.push({t: 'p', v: '...', s, e: i + 3}); i += 3; continue; }
    if ('()[]{},;_'.includes(c)) { out.push({t: 'p', v: c, s, e: i + 1}); i++; continue; }
    if (SYMCH.includes(c)) {
      let j = i; while (j < src.length && SYMCH.includes(src[j])) j++;
      const w = src.slice(i, j);
      out.push({t: RESERVED_SYM.has(w) ? 'p' : 'id', v: w, s, e: j}); i = j; continue;
    }
    throw new ParseError(`Parse error: unexpected character ${c}`);
  }
  out.push({t: 'eof', v: '', s: src.length, e: src.length});
  return out;
}

// ================================================================ AST
export type Ty = {k: 'tv'; name: string} | {k: 'tc'; name: string; args: Ty[]} | {k: 'tr'; fields: [string, Ty][]} | {k: 'tf'; a: Ty; b: Ty};
export type Pat =
  | {k: 'wild'} | {k: 'var'; name: string} | {k: 'int'; n: number} | {k: 'str'; s: string}
  | {k: 'con'; name: string; arg: Pat | null} | {k: 'rec'; fields: [string, Pat][]; flex: boolean} | {k: 'list'; items: Pat[]}
  | {k: 'as'; name: string; p: Pat} | {k: 'ann'; p: Pat; ty: Ty};
type Span = {s: number; e: number};
export type Exp = Span & (
  | {k: 'int'; n: number} | {k: 'real'; x: number} | {k: 'str'; s_: string} | {k: 'var'; name: string} | {k: 'sel'; lab: string}
  | {k: 'rec'; fields: [string, Exp][]} | {k: 'list'; items: Exp[]} | {k: 'app'; f: Exp; a: Exp; infix?: boolean}
  | {k: 'fn'; rules: [Pat, Exp][]} | {k: 'let'; decs: Dec[]; body: Exp} | {k: 'if'; c: Exp; t: Exp; e_: Exp}
  | {k: 'andalso' | 'orelse'; a: Exp; b: Exp} | {k: 'seq'; es: Exp[]} | {k: 'case'; e_: Exp; rules: [Pat, Exp][]}
  | {k: 'raise'; e_: Exp} | {k: 'handle'; e_: Exp; rules: [Pat, Exp][]} | {k: 'while'; c: Exp; b: Exp} | {k: 'ann'; e_: Exp; ty: Ty});
export type Clause = {pats: Pat[]; ret: Ty | null; body: Exp};
export type Dec =
  | {k: 'val'; rec: boolean; binds: [Pat, Exp][]}
  | {k: 'fun'; fns: {name: string; clauses: Clause[]}[]}
  | {k: 'local'; a: Dec[]; b: Dec[]}
  | {k: 'type'; tvs: string[]; name: string; ty: Ty}
  | {k: 'datatype'; dts: {tvs: string[]; name: string; cons: {name: string; ty: Ty | null}[]}[]}
  | {k: 'abstype'; dts: {tvs: string[]; name: string; cons: {name: string; ty: Ty | null}[]}[]; body: Dec[]}
  | {k: 'exception'; name: string; ty: Ty | null; alias?: string}
  // MODULES
  | {k: 'structure'; binds: {name: string; sig: SigExp | null; str: StrExp}[]}
  | {k: 'signature'; binds: {name: string; sig: SigExp}[]}
  | {k: 'open'; paths: string[]};
export type StrExp = {k: 'struct'; decs: Dec[]} | {k: 'path'; path: string} | {k: 'asc'; str: StrExp; sig: SigExp};
export type Spec =
  | {k: 'val'; name: string; ty: Ty} | {k: 'type'; tvs: string[]; name: string; def: Ty | null}
  | {k: 'datatype'; dts: {tvs: string[]; name: string; cons: {name: string; ty: Ty | null}[]}[]}
  | {k: 'exception'; name: string; ty: Ty | null} | {k: 'structure'; name: string; sig: SigExp};
export type SigExp = {k: 'sig'; specs: Spec[]} | {k: 'name'; name: string};

// ================================================================ parser
const FIX: Record<string, [number, 'l' | 'r']> = {
  '*': [7, 'l'], '/': [7, 'l'], div: [7, 'l'], mod: [7, 'l'],
  '+': [6, 'l'], '-': [6, 'l'], '^': [6, 'l'],
  '::': [5, 'r'], '@': [5, 'r'],
  '=': [4, 'l'], '<>': [4, 'l'], '<': [4, 'l'], '>': [4, 'l'], '<=': [4, 'l'], '>=': [4, 'l'],
  ':=': [3, 'l'], o: [3, 'l'], before: [0, 'l'],
};
class Parser {
  i = 0;
  constructor(public toks: Tok[], public src: string) {}
  get p() { return this.toks[this.i]; }
  peek(k = 1) { return this.toks[Math.min(this.i + k, this.toks.length - 1)]; }
  is(v: string, t?: TokT) { const p = this.p; return p.v === v && (t ? p.t === t : p.t === 'p' || p.t === 'kw' || p.t === 'id'); }
  eat(v: string) {
    if (!this.is(v)) throw new ParseError(`Parse error: Was expecting "${v}"`);
    return this.toks[this.i++];
  }
  isInfix(t: Tok) { return t.t === 'id' && t.v in FIX; }
  // ---------------- types
  ty(): Ty {
    const a = this.tyTuple();
    if (this.is('->')) { this.i++; return {k: 'tf', a, b: this.ty()}; }
    return a;
  }
  tyTuple(): Ty {
    const parts = [this.tyApp()];
    while (this.is('*')) { this.i++; parts.push(this.tyApp()); }
    return parts.length === 1 ? parts[0] : {k: 'tr', fields: parts.map((t, i) => [String(i + 1), t] as [string, Ty])};
  }
  tyApp(): Ty {
    let args: Ty[];
    const p = this.p;
    if (p.t === 'tyvar') { this.i++; args = [{k: 'tv', name: p.v}]; }
    else if (this.is('(')) {
      this.i++;
      const first = this.ty();
      if (this.is(',')) {
        const xs = [first];
        while (this.is(',')) { this.i++; xs.push(this.ty()); }
        this.eat(')'); args = xs;
      } else { this.eat(')'); args = [first]; }
    } else if (this.is('{')) {
      this.i++;
      const fields: [string, Ty][] = [];
      while (!this.is('}')) {
        const lab = this.p.v; this.i++; this.eat(':'); fields.push([lab, this.ty()]);
        if (this.is(',')) this.i++;
      }
      this.eat('}'); args = [{k: 'tr', fields: sortF(fields)}];
    } else if (p.t === 'id') { this.i++; args = []; const t: Ty = {k: 'tc', name: p.v, args}; args = [t]; }
    else throw new ParseError('Parse error: expected a type');
    // postfix type constructors: int list, 'a list list, (int, bool) pair
    let t: Ty | null = args.length === 1 ? args[0] : null;
    while (this.p.t === 'id' && !(this.p.v in FIX) && this.p.v !== '*') {
      const name = this.p.v; this.i++;
      t = {k: 'tc', name, args: t ? [t] : args}; args = [t];
    }
    if (!t) throw new ParseError('Parse error: type arguments without a constructor');
    return t;
  }
  // ---------------- patterns
  pat(): Pat {
    // x as p
    if (this.p.t === 'id' && this.peek().v === 'as' && this.peek().t === 'kw') {
      const name = this.p.v; this.i += 2; return {k: 'as', name, p: this.pat()};
    }
    let p = this.patInfix();
    while (this.is(':')) { this.i++; p = {k: 'ann', p, ty: this.ty()}; }
    return p;
  }
  patInfix(): Pat {
    const a = this.patApp();
    if (this.p.t === 'id' && this.p.v === '::') { this.i++; const b = this.patInfix(); return {k: 'con', name: '::', arg: {k: 'rec', fields: [['1', a], ['2', b]], flex: false}}; }
    return a;
  }
  atPatStart() { const p = this.p; return p.t === 'int' || p.t === 'str' || (p.t === 'id' && !(p.v in FIX)) || (p.t === 'p' && ['_', '(', '[', '{'].includes(p.v)) || (p.t === 'kw' && p.v === 'op'); }
  patApp(): Pat {
    const p = this.p;
    if (p.t === 'id' && !(p.v in FIX)) {
      // a name followed by an atomic pattern can only be a constructor application
      this.i++;
      if (this.atPatStart() && !(this.p.t === 'id' && this.peek().v === 'as')) return {k: 'con', name: p.v, arg: this.atPat()};
      return {k: 'var', name: p.v};
    }
    return this.atPat();
  }
  atPat(): Pat {
    const p = this.p;
    if (p.t === 'kw' && p.v === 'op') { this.i++; const q = this.p; this.i++; return {k: 'var', name: q.v}; }
    if (p.t === 'p' && p.v === '_') { this.i++; return {k: 'wild'}; }
    if (p.t === 'int') { this.i++; return {k: 'int', n: p.n!}; }
    if (p.t === 'str') { this.i++; return {k: 'str', s: p.v}; }
    if (p.t === 'id') { this.i++; return {k: 'var', name: p.v}; }
    if (this.is('(')) {
      this.i++;
      if (this.is(')')) { this.i++; return {k: 'rec', fields: [], flex: false}; }
      const xs = [this.pat()];
      while (this.is(',')) { this.i++; xs.push(this.pat()); }
      this.eat(')');
      return xs.length === 1 ? xs[0] : {k: 'rec', fields: xs.map((x, i) => [String(i + 1), x] as [string, Pat]), flex: false};
    }
    if (this.is('[')) {
      this.i++; const xs: Pat[] = [];
      while (!this.is(']')) { xs.push(this.pat()); if (this.is(',')) this.i++; else break; }
      this.eat(']'); return {k: 'list', items: xs};
    }
    if (this.is('{')) {
      this.i++; const fields: [string, Pat][] = []; let flex = false;
      while (!this.is('}')) {
        if (this.is('...')) { this.i++; flex = true; break; }
        const lab = this.p.v; this.i++;
        if (this.is('=')) { this.i++; fields.push([lab, this.pat()]); }
        else fields.push([lab, {k: 'var', name: lab}]); // label punning: {name, ...}
        if (this.is(',')) this.i++;
      }
      this.eat('}'); return {k: 'rec', fields: sortF(fields), flex};
    }
    throw new ParseError(`Parse error: unexpected ${p.v || 'end of input'}`);
  }
  // ---------------- expressions
  sp<T extends object>(s: number, x: T): T & Span { return {...x, s, e: this.toks[this.i - 1].e}; }
  exp(): Exp {
    const s = this.p.s;
    let e = this.expOrelse();
    while (this.is('handle')) { this.i++; e = this.sp(s, {k: 'handle' as const, e_: e, rules: this.match()}); }
    return e;
  }
  expOrelse(): Exp {
    const s = this.p.s;
    let a = this.expAndalso();
    while (this.is('orelse')) { this.i++; const b = this.expAndalso(); a = this.sp(s, {k: 'orelse' as const, a, b}); }
    return a;
  }
  expAndalso(): Exp {
    const s = this.p.s;
    let a = this.expAnn();
    while (this.is('andalso')) { this.i++; const b = this.expAnn(); a = this.sp(s, {k: 'andalso' as const, a, b}); }
    return a;
  }
  expAnn(): Exp {
    const s = this.p.s;
    let e = this.expPre();
    while (this.is(':')) { this.i++; e = this.sp(s, {k: 'ann' as const, e_: e, ty: this.ty()}); }
    return e;
  }
  expPre(): Exp {
    const s = this.p.s;
    if (this.is('if')) { this.i++; const c = this.exp(); this.eat('then'); const t = this.exp(); this.eat('else'); const e_ = this.exp(); return this.sp(s, {k: 'if' as const, c, t, e_}); }
    if (this.is('fn')) { this.i++; return this.sp(s, {k: 'fn' as const, rules: this.match()}); }
    if (this.is('case')) { this.i++; const e_ = this.exp(); this.eat('of'); return this.sp(s, {k: 'case' as const, e_, rules: this.match()}); }
    if (this.is('raise')) { this.i++; return this.sp(s, {k: 'raise' as const, e_: this.exp()}); }
    if (this.is('while')) { this.i++; const c = this.exp(); this.eat('do'); return this.sp(s, {k: 'while' as const, c, b: this.exp()}); }
    return this.expInfix(0);
  }
  match(): [Pat, Exp][] {
    const rules: [Pat, Exp][] = [];
    do { if (this.is('|')) this.i++; const p = this.pat(); this.eat('=>'); rules.push([p, this.exp()]); } while (this.is('|'));
    return rules;
  }
  expInfix(min: number): Exp {
    const s = this.p.s;
    let a = this.expApp();
    for (;;) {
      const t = this.p;
      if (!this.isInfix(t)) break;
      const [prec, assoc] = FIX[t.v];
      if (prec < min) break;
      this.i++;
      const b = assoc === 'l' ? this.expInfix(prec + 1) : this.expInfix(prec);
      const op = {k: 'var' as const, name: t.v, s: t.s, e: t.e};
      const arg = {k: 'rec' as const, fields: [['1', a], ['2', b]] as [string, Exp][], s: a.s, e: b.e};
      a = this.sp(s, {k: 'app' as const, f: op, a: arg, infix: true});
    }
    return a;
  }
  atExpStart() {
    const p = this.p;
    if (p.t === 'int' || p.t === 'real' || p.t === 'str' || p.t === 'sel') return true;
    if (p.t === 'id') return !(p.v in FIX);
    if (p.t === 'p') return ['(', '[', '{'].includes(p.v);
    if (p.t === 'kw') return p.v === 'let' || p.v === 'op';
    return false;
  }
  expApp(): Exp {
    const s = this.p.s;
    let f = this.atExp();
    while (this.atExpStart()) { const a = this.atExp(); f = this.sp(s, {k: 'app' as const, f, a}); }
    return f;
  }
  atExp(): Exp {
    const p = this.p, s = p.s;
    if (p.t === 'int') { this.i++; return this.sp(s, {k: 'int' as const, n: p.n!}); }
    if (p.t === 'real') { this.i++; return this.sp(s, {k: 'real' as const, x: p.n!}); }
    if (p.t === 'str') { this.i++; return this.sp(s, {k: 'str' as const, s_: p.v}); }
    if (p.t === 'sel') { this.i++; return this.sp(s, {k: 'sel' as const, lab: p.v}); }
    if (p.t === 'kw' && p.v === 'op') { this.i++; const q = this.p; this.i++; return this.sp(s, {k: 'var' as const, name: q.v}); }
    if (p.t === 'id') { this.i++; return this.sp(s, {k: 'var' as const, name: p.v}); }
    if (this.is('let')) {
      this.i++; const decs = this.decs(); this.eat('in');
      const es = [this.exp()];
      while (this.is(';')) { this.i++; es.push(this.exp()); }
      this.eat('end');
      const body = es.length === 1 ? es[0] : {k: 'seq' as const, es, s: es[0].s, e: es[es.length - 1].e};
      return this.sp(s, {k: 'let' as const, decs, body});
    }
    if (this.is('(')) {
      this.i++;
      if (this.is(')')) { this.i++; return this.sp(s, {k: 'rec' as const, fields: []}); }
      const first = this.exp();
      if (this.is(',')) {
        const xs = [first];
        while (this.is(',')) { this.i++; xs.push(this.exp()); }
        this.eat(')');
        return this.sp(s, {k: 'rec' as const, fields: xs.map((x, i) => [String(i + 1), x] as [string, Exp])});
      }
      if (this.is(';')) {
        const xs = [first];
        while (this.is(';')) { this.i++; xs.push(this.exp()); }
        this.eat(')');
        return this.sp(s, {k: 'seq' as const, es: xs});
      }
      this.eat(')');
      return {...first, s, e: this.toks[this.i - 1].e};
    }
    if (this.is('[')) {
      this.i++; const xs: Exp[] = [];
      while (!this.is(']')) { xs.push(this.exp()); if (this.is(',')) this.i++; else break; }
      this.eat(']');
      return this.sp(s, {k: 'list' as const, items: xs});
    }
    if (this.is('{')) {
      this.i++; const fields: [string, Exp][] = [];
      while (!this.is('}')) { const lab = this.p.v; this.i++; this.eat('='); fields.push([lab, this.exp()]); if (this.is(',')) this.i++; else break; }
      this.eat('}');
      return this.sp(s, {k: 'rec' as const, fields: sortF(fields)});
    }
    throw new ParseError(`Parse error: unexpected ${p.v || 'end of input'}`);
  }
  // ---------------- declarations
  decStart() { return ['val', 'fun', 'local', 'type', 'datatype', 'exception', 'abstype', 'structure', 'signature', 'open'].includes(this.p.v) && this.p.t === 'kw'; }
  decs(): Dec[] {
    const out: Dec[] = [];
    for (;;) {
      if (this.is(';') && this.peek().t !== 'eof' && this.peekDec()) { this.i++; continue; }
      if (!this.decStart()) break;
      out.push(this.dec());
    }
    return out;
  }
  peekDec() { const q = this.peek(); return q.t === 'kw' && ['val', 'fun', 'local', 'type', 'datatype', 'exception', 'abstype', 'structure', 'signature', 'open'].includes(q.v); }
  tvseq(): string[] {
    if (this.p.t === 'tyvar') { const v = this.p.v; this.i++; return [v]; }
    if (this.is('(') && this.peek().t === 'tyvar') {
      this.i++; const xs: string[] = [];
      while (this.p.t === 'tyvar') { xs.push(this.p.v); this.i++; if (this.is(',')) this.i++; }
      this.eat(')'); return xs;
    }
    return [];
  }
  datbinds() {
    const dts: {tvs: string[]; name: string; cons: {name: string; ty: Ty | null}[]}[] = [];
    do {
      if (this.is('and')) this.i++;
      const tvs = this.tvseq(); const name = this.p.v; this.i++; this.eat('=');
      const cons: {name: string; ty: Ty | null}[] = [];
      do {
        if (this.is('|')) this.i++;
        const cn = this.p.v; this.i++;
        let ty: Ty | null = null;
        if (this.is('of')) { this.i++; ty = this.ty(); }
        cons.push({name: cn, ty});
      } while (this.is('|'));
      dts.push({tvs, name, cons});
    } while (this.is('and'));
    return dts;
  }
  dec(): Dec {
    if (this.is('val')) {
      this.i++;
      let rec = false;
      if (this.is('rec')) { this.i++; rec = true; }
      const binds: [Pat, Exp][] = [];
      do { if (this.is('and')) this.i++; if (this.is('rec')) { this.i++; rec = true; } const p = this.pat(); this.eat('='); binds.push([p, this.exp()]); } while (this.is('and'));
      return {k: 'val', rec, binds};
    }
    if (this.is('fun')) {
      this.i++;
      const fns: {name: string; clauses: Clause[]}[] = [];
      do {
        if (this.is('and')) this.i++;
        const clauses: Clause[] = []; let name = '';
        do {
          if (this.is('|')) this.i++;
          name = this.p.v; this.i++;
          const pats: Pat[] = [];
          while (!this.is('=') && !this.is(':')) pats.push(this.atPat());
          let ret: Ty | null = null;
          if (this.is(':')) { this.i++; ret = this.ty(); }
          this.eat('=');
          clauses.push({pats, ret, body: this.exp()});
        } while (this.is('|'));
        fns.push({name, clauses});
      } while (this.is('and'));
      return {k: 'fun', fns};
    }
    if (this.is('local')) { this.i++; const a = this.decs(); this.eat('in'); const b = this.decs(); this.eat('end'); return {k: 'local', a, b}; }
    if (this.is('type')) { this.i++; const tvs = this.tvseq(); const name = this.p.v; this.i++; this.eat('='); return {k: 'type', tvs, name, ty: this.ty()}; }
    if (this.is('datatype')) { this.i++; return {k: 'datatype', dts: this.datbinds()}; }
    if (this.is('abstype')) { this.i++; const dts = this.datbinds(); this.eat('with'); const body = this.decs(); this.eat('end'); return {k: 'abstype', dts, body}; }
    if (this.is('exception')) {
      this.i++; const name = this.p.v; this.i++;
      let ty: Ty | null = null;
      if (this.is('of')) { this.i++; ty = this.ty(); }
      if (this.is('=')) { this.i++; const alias = this.p.v; this.i++; return {k: 'exception', name, ty: null, alias}; } // MODULES: exception Crap = Barf
      return {k: 'exception', name, ty};
    }
    // MODULES
    if (this.is('structure')) {
      this.i++;
      const binds: {name: string; sig: SigExp | null; str: StrExp}[] = [];
      do {
        if (this.is('and')) this.i++;
        const name = this.p.v; this.i++;
        let sig: SigExp | null = null;
        if (this.is(':')) { this.i++; sig = this.sigExp(); }
        this.eat('=');
        binds.push({name, sig, str: this.strExp()});
      } while (this.is('and'));
      return {k: 'structure', binds};
    }
    if (this.is('signature')) {
      this.i++;
      const binds: {name: string; sig: SigExp}[] = [];
      do { if (this.is('and')) this.i++; const name = this.p.v; this.i++; this.eat('='); binds.push({name, sig: this.sigExp()}); } while (this.is('and'));
      return {k: 'signature', binds};
    }
    if (this.is('open')) { this.i++; const paths: string[] = []; while (this.p.t === 'id') { paths.push(this.p.v); this.i++; } return {k: 'open', paths}; }
    throw new ParseError(`Parse error: unexpected ${this.p.v}`);
  }
  strExp(): StrExp {
    let s: StrExp;
    if (this.is('struct')) { this.i++; const decs = this.decs(); this.eat('end'); s = {k: 'struct', decs}; }
    else if (this.p.t === 'id') { s = {k: 'path', path: this.p.v}; this.i++; }
    else throw new ParseError('Parse error: expected a structure');
    while (this.is(':')) { this.i++; s = {k: 'asc', str: s, sig: this.sigExp()}; }
    return s;
  }
  sigExp(): SigExp {
    if (this.p.t === 'id') { const name = this.p.v; this.i++; return {k: 'name', name}; }
    this.eat('sig');
    const specs: Spec[] = [];
    for (;;) {
      if (this.is(';')) { this.i++; continue; }
      if (this.is('val')) { this.i++; do { if (this.is('and')) this.i++; const name = this.p.v; this.i++; this.eat(':'); specs.push({k: 'val', name, ty: this.ty()}); } while (this.is('and')); continue; }
      if (this.is('type') || this.is('eqtype')) {
        this.i++;
        do { if (this.is('and')) this.i++; const tvs = this.tvseq(); const name = this.p.v; this.i++; let def: Ty | null = null; if (this.is('=')) { this.i++; def = this.ty(); } specs.push({k: 'type', tvs, name, def}); } while (this.is('and'));
        continue;
      }
      if (this.is('datatype')) { this.i++; specs.push({k: 'datatype', dts: this.datbinds()}); continue; }
      if (this.is('exception')) { this.i++; const name = this.p.v; this.i++; let ty: Ty | null = null; if (this.is('of')) { this.i++; ty = this.ty(); } specs.push({k: 'exception', name, ty}); continue; }
      if (this.is('structure')) { this.i++; const name = this.p.v; this.i++; this.eat(':'); specs.push({k: 'structure', name, sig: this.sigExp()}); continue; }
      break;
    }
    this.eat('end');
    return {k: 'sig', specs};
  }
  // a top-level phrase: declarations, or one expression (bound to it)
  top(): {decs: Dec[]; exp: Exp | null} {
    let r: {decs: Dec[]; exp: Exp | null};
    if (this.decStart()) r = {decs: this.decs(), exp: null};
    else r = {decs: [], exp: this.exp()};
    if (this.is(';')) this.i++;
    if (this.p.t !== 'eof') throw new ParseError(`Parse error: unexpected ${this.p.v}`);
    return r;
  }
}
function sortF<T>(fields: [string, T][]): [string, T][] {
  const key = (l: string) => /^\d+$/.test(l) ? [0, +l, ''] as const : [1, 0, l] as const;
  return [...fields].sort((x, y) => { const a = key(x[0]), b = key(y[0]); return a[0] - b[0] || a[1] - b[1] || (a[2] < b[2] ? -1 : a[2] > b[2] ? 1 : 0); });
}
export function parse(src: string) { return new Parser(lex(src), src).top(); }

// ================================================================ types (inference)
type TV = {k: 'v'; id: number; ref: T | null; level: number; eq: boolean; ov: string[] | null; flex: Map<string, T> | null; ovDefault?: string};
type T = TV | {k: 'c'; name: string; stamp: number; args: T[]; eq: boolean | 'ref'} | {k: 'r'; fields: [string, T][]} | {k: 'f'; a: T; b: T};
type Scheme = {vars: TV[]; t: T};
let tvId = 0;
const prune = (t: T): T => { while (t.k === 'v' && t.ref) t = t.ref; return t; };
const fresh = (level: number, eq = false): TV => ({k: 'v', id: ++tvId, ref: null, level, eq, ov: null, flex: null});
const con = (name: string, args: T[] = [], stamp = 0, eq: boolean | 'ref' = true): T => ({k: 'c', name, stamp, args, eq});
const INT = con('int'), REAL = con('real', [], 0, false), STR = con('string'), BOOL = con('bool'), EXN = con('exn', [], 0, false);
const UNIT: T = {k: 'r', fields: []};
const LIST = (t: T) => con('list', [t]);
const tup = (...ts: T[]): T => ({k: 'r', fields: ts.map((t, i) => [String(i + 1), t] as [string, T])});
const fn = (a: T, b: T): T => ({k: 'f', a, b});

export class TypeErr extends Error {
  head?: string; // MODULES: a first line other than `Type clash in: …` (signature mismatches)
  constructor(public want: string, public got: string, public where = '', public extra = '') { super('type error'); }
}
class UErr { constructor(public a: T, public b: T, public why = '') {} }

function occurs(v: TV, t: T): boolean {
  t = prune(t);
  if (t === v) return true;
  if (t.k === 'c') return t.args.some(x => occurs(v, x));
  if (t.k === 'r') return t.fields.some(([, x]) => occurs(v, x));
  if (t.k === 'f') return occurs(v, t.a) || occurs(v, t.b);
  if (t.k === 'v' && t.flex) return [...t.flex.values()].some(x => occurs(v, x));
  return false;
}
function adjustLevel(t: T, level: number) {
  t = prune(t);
  if (t.k === 'v') { if (t.level > level) t.level = level; if (t.flex) t.flex.forEach(x => adjustLevel(x, level)); }
  else if (t.k === 'c') t.args.forEach(x => adjustLevel(x, level));
  else if (t.k === 'r') t.fields.forEach(([, x]) => adjustLevel(x, level));
  else if (t.k === 'f') { adjustLevel(t.a, level); adjustLevel(t.b, level); }
}
/** Make t admit equality (or fail): functions, reals and exn never do; ref always does. */
function makeEq(t: T, orig: [T, T]) {
  t = prune(t);
  if (t.k === 'v') { t.eq = true; if (t.ov) { t.ov = t.ov.filter(n => n !== 'real'); if (!t.ov.length) throw new UErr(orig[0], orig[1], 'eq'); } return; }
  if (t.k === 'f') throw new UErr(orig[0], orig[1], 'eq');
  if (t.k === 'c') { if (t.eq === false) throw new UErr(orig[0], orig[1], 'eq'); if (t.eq === 'ref') return; t.args.forEach(x => makeEq(x, orig)); return; }
  if (t.k === 'r') t.fields.forEach(([, x]) => makeEq(x, orig));
}
function unify(a0: T, b0: T) {
  const a = prune(a0), b = prune(b0);
  if (a === b) return;
  if (a.k === 'v' && b.k === 'v') {
    // merge constraints into b
    if (a.eq) makeEq(b, [a, b]);
    if (a.ov) {
      if (b.ov) { const x = a.ov.filter(n => b.ov!.includes(n)); if (!x.length) throw new UErr(a, b); b.ov = x; }
      else b.ov = [...a.ov];
      if (b.eq) b.ov = b.ov.filter(n => n !== 'real');
      if (!b.ovDefault) b.ovDefault = a.ovDefault;
    }
    if (a.flex) {
      if (b.flex) { a.flex.forEach((t, l) => { const u = b.flex!.get(l); if (u) unify(u, t); else b.flex!.set(l, t); }); }
      else b.flex = new Map(a.flex);
    }
    if (a.level < b.level) b.level = a.level;
    a.ref = b; return;
  }
  if (a.k === 'v') return bindVar(a, b, [a0, b0]);
  if (b.k === 'v') return bindVar(b, a, [a0, b0]);
  if (a.k === 'c' && b.k === 'c') {
    if (a.name !== b.name || a.stamp !== b.stamp || a.args.length !== b.args.length) throw new UErr(a, b);
    a.args.forEach((x, i) => unify(x, b.args[i])); return;
  }
  if (a.k === 'r' && b.k === 'r') {
    if (a.fields.length !== b.fields.length || a.fields.some(([l], i) => b.fields[i][0] !== l)) throw new UErr(a, b);
    a.fields.forEach(([, x], i) => unify(x, b.fields[i][1])); return;
  }
  if (a.k === 'f' && b.k === 'f') { unify(a.a, b.a); unify(a.b, b.b); return; }
  throw new UErr(a, b);
}
function bindVar(v: TV, t: T, orig: [T, T]) {
  if (occurs(v, t)) throw new UErr(orig[0], orig[1], 'circular');
  if (v.ov) { if (!(t.k === 'c' && t.args.length === 0 && v.ov.includes(t.name))) throw new UErr(v.ovDefault ? con(v.ovDefault) : v, t); }
  if (v.flex) {
    if (t.k !== 'r') throw new UErr(v, t);
    v.flex.forEach((ft, l) => { const f = t.fields.find(([x]) => x === l); if (!f) throw new UErr(v, t); unify(ft, f[1]); });
  }
  if (v.eq) makeEq(t, orig);
  adjustLevel(t, v.level);
  v.ref = t;
}

// ---------------- printing types
export function showType(t0: T, names = new Map<TV, string>(), compact = false): string {
  const star = compact ? '*' : ' * ', arrow = compact ? '->' : ' -> ';
  const nm = (v: TV) => {
    if (!names.has(v)) {
      const n = names.size;
      names.set(v, (v.eq ? "''" : "'") + (n < 26 ? String.fromCharCode(97 + n) : 'a' + n));
    }
    return names.get(v)!;
  };
  const go = (t: T, prec: number): string => {
    t = prune(t);
    if (t.k === 'v') {
      if (t.ov) return t.ovDefault || t.ov[0];
      if (t.flex) return '{' + [...t.flex].map(([l, x]) => `${l}:${go(x, 0)}`).join(compact ? ',' : ', ') + (compact ? ',...}' : ', ...}');
      return nm(t);
    }
    if (t.k === 'c') {
      const nm = qualName(t);
      if (!t.args.length) return nm;
      const a = t.args.length === 1 ? go(t.args[0], 3) : '(' + t.args.map(x => go(x, 0)).join(', ') + ')';
      return `${a} ${nm}`;
    }
    if (t.k === 'r') {
      if (!t.fields.length) return 'unit';
      const isTuple = t.fields.length > 1 && t.fields.every(([l], i) => l === String(i + 1));
      if (isTuple) { const s = t.fields.map(([, x]) => go(x, 2)).join(star); return prec > 1 ? `(${s})` : s; }
      return '{' + t.fields.map(([l, x]) => `${l}:${go(x, 0)}`).join(compact ? ',' : ', ') + '}';
    }
    const s = `${go(t.a, 1)}${arrow}${go(t.b, 0)}`;
    return prec > 0 ? `(${s})` : s;
  };
  return go(t0, 0);
}

// MODULES: a type declared in a structure prints with its path (T.List) outside it, and bare inside it.
// stampPath is filled when a top-level structure binding is committed; showPrefix is the structure being printed.
const stampPath = new Map<number, string>();
let showPrefix = '';
let localNames = new Map<number, string>(); // while printing a structure: its own types by their names in it
function qualName(t: {name: string; stamp: number; alias?: string}): string {
  if (t.alias) return t.alias;
  if (t.stamp && localNames.has(t.stamp)) return localNames.get(t.stamp)!;
  const p = t.stamp ? stampPath.get(t.stamp) : undefined;
  if (!p) return t.name;
  return showPrefix && p.startsWith(showPrefix + '.') ? p.slice(showPrefix.length + 1) : p;
}

// ---------------- static environment
type SEntry = {s: Scheme; kind: 'var' | 'con' | 'exn'; stamp?: number};
type TyEntry = {kind: 'abbrev'; params: string[]; ty: Ty; env?: SEnv} | {kind: 'data'; name: string; stamp: number; arity: number; cons: string[]; eq: boolean; abstract?: boolean};
export class SEnv {
  vals = new Map<string, SEntry>();
  types = new Map<string, TyEntry>();
  // MODULES: structures and signatures in scope; `order` is a structure's reply order ('x', 'type t', 'datatype List', 'exception E', 'structure T')
  strs = new Map<string, SEnv>();
  sigs = new Map<string, {sig: SigExp; env: SEnv}>();
  order: string[] = [];
  constructor(public parent: SEnv | null = null) {}
  /** The structure a path names: 'S', 'S.T'. */
  strPath(path: string): SEnv | undefined {
    const ps = path.split('.');
    let e = this.str(ps[0]);
    for (const q of ps.slice(1)) e = e?.strs.get(q);
    return e;
  }
  str(n: string): SEnv | undefined { return this.strs.get(n) ?? this.parent?.str(n); }
  sig(n: string): {sig: SigExp; env: SEnv} | undefined { return this.sigs.get(n) ?? this.parent?.sig(n); }
  private long<X>(n: string, pick: (e: SEnv, last: string) => X | undefined): X | undefined {
    const i = n.lastIndexOf('.');
    const e = this.strPath(n.slice(0, i));
    return e ? pick(e, n.slice(i + 1)) : undefined;
  }
  val(n: string): SEntry | undefined { if (n.length > 1 && n.includes('.')) return this.long(n, (e, l) => e.vals.get(l)); return this.vals.get(n) ?? this.parent?.val(n); }
  ty(n: string): TyEntry | undefined { if (n.length > 1 && n.includes('.')) return this.long(n, (e, l) => e.types.get(l)); return this.types.get(n) ?? this.parent?.ty(n); }
}
const mono = (t: T): Scheme => ({vars: [], t});
function generalize(t: T, level: number): Scheme {
  const vars: TV[] = [];
  const go = (x: T) => {
    x = prune(x);
    if (x.k === 'v') { if (x.level > level && !x.ov && !x.flex && !vars.includes(x)) vars.push(x); if (x.flex) x.flex.forEach(go); }
    else if (x.k === 'c') x.args.forEach(go);
    else if (x.k === 'r') x.fields.forEach(([, y]) => go(y));
    else if (x.k === 'f') { go(x.a); go(x.b); }
  };
  go(t);
  return {vars, t};
}
function instantiate(s: Scheme, level: number): T {
  if (!s.vars.length) return s.t;
  const m = new Map<TV, T>();
  s.vars.forEach(v => m.set(v, fresh(level, v.eq)));
  const go = (x: T): T => {
    x = prune(x);
    if (x.k === 'v') return m.get(x) ?? x;
    if (x.k === 'c') return {...x, args: x.args.map(go)};
    if (x.k === 'r') return {k: 'r', fields: x.fields.map(([l, y]) => [l, go(y)] as [string, T])};
    return {k: 'f', a: go(x.a), b: go(x.b)};
  };
  return go(s.t);
}
let stampN = 100;

/** Values that may be generalised (the value restriction): constants, variables, fn, constructors applied to such, tuples/records/lists of such. */
function nonexpansive(e: Exp, env: SEnv): boolean {
  switch (e.k) {
    case 'int': case 'real': case 'str': case 'var': case 'fn': case 'sel': return true;
    case 'rec': return e.fields.every(([, x]) => nonexpansive(x, env));
    case 'list': return e.items.every(x => nonexpansive(x, env));
    case 'ann': return nonexpansive(e.e_, env);
    case 'app': return e.f.k === 'var' && e.f.name !== 'ref' && env.val(e.f.name)?.kind === 'con' && nonexpansive(e.a, env);
    default: return false;
  }
}

class Infer {
  level = 0;
  pending: TV[] = []; // overloaded and flexible variables to settle at the end of the phrase
  src = '';
  tyvarScope: Map<string, TV>[] = [];
  fresh(eq = false) { return fresh(this.level, eq); }
  ov(classes: string[]): TV { const v = this.fresh(); v.ov = classes; v.ovDefault = 'int'; this.pending.push(v); return v; }
  // ---- syntactic types to T
  toT(ty: Ty, env: SEnv, params: Map<string, T> | null = null): T {
    switch (ty.k) {
      case 'tv': {
        if (params && params.has(ty.name)) return params.get(ty.name)!;
        for (let i = this.tyvarScope.length - 1; i >= 0; i--) if (this.tyvarScope[i].has(ty.name)) return this.tyvarScope[i].get(ty.name)!;
        const v = this.fresh(ty.name.startsWith("''"));
        if (this.tyvarScope.length) this.tyvarScope[this.tyvarScope.length - 1].set(ty.name, v);
        return v;
      }
      case 'tr': return {k: 'r', fields: ty.fields.map(([l, x]) => [l, this.toT(x, env, params)] as [string, T])};
      case 'tf': return fn(this.toT(ty.a, env, params), this.toT(ty.b, env, params));
      case 'tc': {
        const args = ty.args.map(x => this.toT(x, env, params));
        const prim: Record<string, T> = {int: INT, real: REAL, string: STR, bool: BOOL, unit: UNIT, exn: EXN};
        const e = env.ty(ty.name);
        if (e) {
          if (e.kind === 'abbrev') {
            const m = new Map<string, T>(); e.params.forEach((p, i) => m.set(p, args[i]));
            const r = this.toT(e.ty, e.env ?? env, m);
            // MODULES: a qualified abbreviation (S.t) keeps its name for printing, as `3 : S.t`
            const pr = prune(r);
            if (ty.name.includes('.') && pr.k === 'c' && !e.params.length) return {...pr, alias: ty.name} as T;
            return r;
          }
          return con(e.name, args, e.stamp, e.eq ? true : false);
        }
        if (ty.name in prim && !args.length) return prim[ty.name];
        if (ty.name === 'list') return LIST(args[0]);
        if (ty.name === 'ref') return con('ref', args, 0, 'ref');
        if (ty.name === 'option') return con('option', args);
        throw new TypeErr('', '', '', `Unbound type constructor: ${ty.name}`);
      }
    }
  }
  // ---- patterns: returns the type and adds bindings (in order) to out
  pat(p: Pat, env: SEnv, out: [string, T][]): T {
    switch (p.k) {
      case 'wild': return this.fresh();
      case 'int': return INT;
      case 'str': return STR;
      case 'var': {
        const c = env.val(p.name);
        if (c && (c.kind === 'con' || c.kind === 'exn')) {
          const t = instantiate(c.s, this.level);
          if (prune(t).k === 'f') throw new TypeErr('', '', '', `Constructor ${p.name} needs an argument`);
          return t;
        }
        if (p.name.length > 1 && p.name.includes('.')) throw new TypeErr('', '', '', c ? `Not a constructor: ${p.name}` : `Unbound constructor: ${p.name}`); // MODULES
        if (out.some(([n]) => n === p.name)) throw new TypeErr('', '', '', `Variable ${p.name} occurs twice in a pattern`);
        const v = this.fresh(); out.push([p.name, v]); return v;
      }
      case 'con': {
        const c = env.val(p.name);
        if (!c || (c.kind !== 'con' && c.kind !== 'exn')) throw new TypeErr('', '', '', `Unbound constructor: ${p.name}`);
        const t = prune(instantiate(c.s, this.level));
        if (!p.arg) return t;
        if (t.k !== 'f') throw new TypeErr('', '', '', `Constructor ${p.name} takes no argument`);
        const at = this.pat(p.arg, env, out);
        this.u(t.a, at, '');
        return t.b;
      }
      case 'rec': {
        const fields = p.fields.map(([l, x]) => [l, this.pat(x, env, out)] as [string, T]);
        if (!p.flex) return {k: 'r', fields};
        const v = this.fresh(); v.flex = new Map(fields); this.pending.push(v); return v;
      }
      case 'list': {
        const el = this.fresh();
        p.items.forEach(x => this.u(el, this.pat(x, env, out), ''));
        return LIST(el);
      }
      case 'as': {
        const t = this.pat(p.p, env, out);
        out.unshift([p.name, t]);
        return t;
      }
      case 'ann': { const t = this.pat(p.p, env, out); this.u(this.toT(p.ty, env), t, ''); return t; }
    }
  }
  u(want: T, got: T, where: string) {
    try { unify(want, got); } catch (e) {
      if (e instanceof UErr) throw new TypeErr(showType(want, new Map(), true), showType(got, new Map(), true), where, e.why);
      throw e;
    }
  }
  where(e: Exp) {
    const txt = this.src.slice(e.s, e.e);
    return e.k === 'app' && !e.infix ? `(${txt})` : txt;
  }
  exp(e: Exp, env: SEnv): T {
    switch (e.k) {
      case 'int': return INT;
      case 'real': return REAL;
      case 'str': return STR;
      case 'var': {
        const b = env.val(e.name);
        if (!b) throw new TypeErr('', '', '', `Unbound value identifier: ${e.name}`);
        return this.builtinT(e.name, b) ?? instantiate(b.s, this.level);
      }
      case 'sel': {
        const r = this.fresh(), v = this.fresh(); r.flex = new Map([[e.lab, v]]); this.pending.push(r);
        return fn(r, v);
      }
      case 'rec': return {k: 'r', fields: e.fields.map(([l, x]) => [l, this.exp(x, env)] as [string, T])};
      case 'list': { const el = this.fresh(); e.items.forEach(x => this.u(el, this.exp(x, env), this.where(x))); return LIST(el); }
      case 'app': {
        const ft = this.exp(e.f, env);
        const res = this.fresh();
        const fp = prune(ft);
        // for an infix application, compare the two operands one at a time, so the message names the clashing operand
        if (e.a.k === 'rec' && e.a.fields.length === 2 && fp.k === 'f') {
          const want = prune(fp.a);
          if (want.k === 'r' && want.fields.length === 2) {
            const a1 = this.exp(e.a.fields[0][1], env), a2 = this.exp(e.a.fields[1][1], env);
            this.u(want.fields[0][1], a1, this.where(e));
            this.u(want.fields[1][1], a2, this.where(e));
            this.u(fp.b, res, this.where(e));
            return res;
          }
        }
        const at = this.exp(e.a, env);
        if (fp.k === 'f') { this.u(fp.a, at, this.where(e)); this.u(fp.b, res, this.where(e)); }
        else this.u(ft, fn(at, res), this.where(e));
        return res;
      }
      case 'fn': return this.rules(e.rules, env, e);
      case 'let': {
        const inner = new SEnv(env);
        this.decs(e.decs, inner);
        return this.exp(e.body, inner);
      }
      case 'if': {
        this.u(BOOL, this.exp(e.c, env), this.where(e.c));
        const t = this.exp(e.t, env);
        this.u(t, this.exp(e.e_, env), this.where(e));
        return t;
      }
      case 'andalso': case 'orelse': this.u(BOOL, this.exp(e.a, env), this.where(e.a)); this.u(BOOL, this.exp(e.b, env), this.where(e.b)); return BOOL;
      case 'seq': { let t: T = UNIT; e.es.forEach(x => (t = this.exp(x, env))); return t; }
      case 'case': { const st = this.exp(e.e_, env); const ft = this.rules(e.rules, env, e); const r = this.fresh(); this.u(ft, fn(st, r), this.where(e)); return r; }
      case 'raise': this.u(EXN, this.exp(e.e_, env), this.where(e.e_)); return this.fresh();
      case 'handle': { const t = this.exp(e.e_, env); this.u(fn(EXN, t), this.rules(e.rules, env, e), this.where(e)); return t; }
      case 'while': this.u(BOOL, this.exp(e.c, env), this.where(e.c)); this.exp(e.b, env); return UNIT;
      case 'ann': { const t = this.exp(e.e_, env); const at = this.toT(e.ty, env); this.u(at, t, this.where(e)); const ap = prune(at); return ap.k === 'c' && (ap as any).alias ? ap : t; }
    }
  }
  rules(rules: [Pat, Exp][], env: SEnv, e: Exp): T {
    const a = this.fresh(), b = this.fresh();
    for (const [p, body] of rules) {
      const out: [string, T][] = [];
      const pt = this.pat(p, env, out);
      this.u(a, pt, this.where(e));
      const inner = new SEnv(env);
      out.forEach(([n, t]) => inner.vals.set(n, {s: mono(t), kind: 'var'}));
      this.u(b, this.exp(body, inner), this.where(body));
    }
    return fn(a, b);
  }
  /** Overloaded built-ins get a fresh overloaded type at each use. */
  builtinT(name: string, b: SEntry): T | null {
    if (b.kind !== 'var' || !(b as any).builtin) return null;
    const num = ['int', 'real'], numtxt = ['int', 'real', 'string'];
    switch (name) {
      case '+': case '-': case '*': { const v = this.ov(num); return fn(tup(v, v), v); }
      case '~': case 'abs': { const v = this.ov(num); return fn(v, v); }
      case '<': case '>': case '<=': case '>=': { const v = this.ov(numtxt); return fn(tup(v, v), BOOL); }
    }
    return null;
  }
  // ---- declarations: add to env; returns the names bound, in reply order
  decs(ds: Dec[], env: SEnv, out: string[] = []): string[] { ds.forEach(d => this.dec(d, env, out)); return out; }
  dec(d: Dec, env: SEnv, out: string[]) {
    switch (d.k) {
      case 'val': {
        this.tyvarScope.push(new Map());
        const binds: {names: [string, T][]; t: T; e: Exp}[] = [];
        this.level++;
        if (d.rec) {
          // val rec f = fn ...: names visible in their own right-hand sides
          const pre = d.binds.map(([p]) => { const o: [string, T][] = []; const t = this.pat(p, env, o); return {o, t}; });
          const inner = new SEnv(env);
          pre.forEach(({o}) => o.forEach(([n, t]) => inner.vals.set(n, {s: mono(t), kind: 'var'})));
          d.binds.forEach(([, e], i) => { this.u(pre[i].t, this.exp(e, inner), this.where(e)); binds.push({names: pre[i].o, t: pre[i].t, e}); });
        } else {
          // `and`: every right-hand side is checked in the environment as it stood before any of the bindings
          for (const [p, e] of d.binds) {
            const et = this.exp(e, env);
            const o: [string, T][] = [];
            const pt = this.pat(p, env, o);
            this.u(pt, et, this.where(e));
            binds.push({names: o, t: et, e});
          }
        }
        this.level--;
        this.tyvarScope.pop();
        for (const b of binds) {
          const gen = nonexpansive(b.e, env);
          for (const [n, t] of b.names) { env.vals.set(n, {s: gen ? generalize(t, this.level) : mono(t), kind: 'var'}); out.push(n); }
        }
        return;
      }
      case 'fun': {
        this.tyvarScope.push(new Map());
        this.level++;
        const inner = new SEnv(env);
        const fts = d.fns.map(f => { const v = this.fresh(); inner.vals.set(f.name, {s: mono(v), kind: 'var'}); return v; });
        d.fns.forEach((f, i) => {
          for (const cl of f.clauses) {
            const out2: [string, T][] = [];
            const pts = cl.pats.map(p => this.pat(p, inner, out2));
            const benv = new SEnv(inner);
            out2.forEach(([n, t]) => benv.vals.set(n, {s: mono(t), kind: 'var'}));
            let bt = this.exp(cl.body, benv);
            if (cl.ret) { this.u(this.toT(cl.ret, env), bt, this.where(cl.body)); }
            let t: T = bt;
            for (let k = pts.length - 1; k >= 0; k--) t = fn(pts[k], t);
            this.u(fts[i], t, this.where(cl.body));
          }
        });
        this.level--;
        this.tyvarScope.pop();
        d.fns.forEach((f, i) => { env.vals.set(f.name, {s: generalize(fts[i], this.level), kind: 'var'}); out.push(f.name); });
        return;
      }
      case 'local': {
        const inner = new SEnv(env);
        this.decs(d.a, inner);
        const body = new SEnv(inner);
        const names = this.decs(d.b, body);
        body.vals.forEach((v, k) => env.vals.set(k, v));
        body.types.forEach((v, k) => env.types.set(k, v));
        out.push(...names);
        return;
      }
      case 'type': env.types.set(d.name, {kind: 'abbrev', params: d.tvs, ty: d.ty, env}); out.push('type ' + d.name); return;
      case 'datatype': case 'abstype': {
        const entries = d.dts.map(dt => ({dt, e: {kind: 'data' as const, name: dt.name, stamp: ++stampN, arity: dt.tvs.length, cons: dt.cons.map(c => c.name), eq: true, abstract: d.k === 'abstype'}}));
        const target = d.k === 'abstype' ? new SEnv(env) : env;
        entries.forEach(({dt, e}) => target.types.set(dt.name, e));
        for (const {dt, e} of entries) {
          const params = new Map<string, T>(); const vars: TV[] = [];
          dt.tvs.forEach(tv => { const v = fresh(this.level + 1, tv.startsWith("''")); params.set(tv, v); vars.push(v); });
          const res = con(dt.name, vars, e.stamp, true);
          for (const c of dt.cons) {
            const t = c.ty ? fn(this.toT(c.ty, target, params), res) : res;
            target.vals.set(c.name, {s: {vars, t}, kind: 'con'});
          }
          if (d.k === 'datatype') out.push('datatype ' + dt.name);
        }
        if (d.k === 'abstype') {
          const body = new SEnv(target);
          const names = this.decs(d.body, body);
          entries.forEach(({dt, e}) => env.types.set(dt.name, {...e, eq: false}));
          body.vals.forEach((v, k) => env.vals.set(k, v));
          entries.forEach(({dt}) => out.push('abstype ' + dt.name));
          out.push(...names);
        }
        return;
      }
      case 'exception': {
        if (d.alias) { // MODULES: exception Crap = Barf, another name for the same exception
          const a = env.val(d.alias);
          if (!a || a.kind !== 'exn') throw new TypeErr('', '', '', `Unbound exception: ${d.alias}`);
          env.vals.set(d.name, a); out.push('exception ' + d.name); return;
        }
        const t = d.ty ? fn(this.toT(d.ty, env), EXN) : EXN;
        env.vals.set(d.name, {s: mono(t), kind: 'exn', stamp: ++stampN});
        out.push('exception ' + d.name);
        return;
      }
      // MODULES
      case 'structure': {
        const made = d.binds.map(b => {
          let st = this.strExp(b.str, env);
          if (b.sig) st = this.match(st, this.sigEnv(b.sig, env), b.name);
          (b as any).view = st;
          return [b.name, st] as [string, SEnv];
        });
        made.forEach(([n, st]) => { env.strs.set(n, st); out.push('structure ' + n); });
        return;
      }
      case 'signature': d.binds.forEach(b => { env.sigs.set(b.name, {sig: b.sig, env}); out.push('signature ' + b.name); }); return;
      case 'open': {
        for (const path of d.paths) {
          const st = env.strPath(path);
          if (!st) throw new TypeErr('', '', '', `Unbound structure: ${path}`);
          st.vals.forEach((v, k) => env.vals.set(k, v));
          st.types.forEach((v, k) => env.types.set(k, v));
          st.strs.forEach((v, k) => env.strs.set(k, v));
        }
        return;
      }
    }
  }
  // ---- MODULES: structure expressions, signatures and matching
  strExp(se: StrExp, env: SEnv): SEnv {
    if (se.k === 'path') { const st = env.strPath(se.path); if (!st) throw new TypeErr('', '', '', `Unbound structure: ${se.path}`); return st; }
    if (se.k === 'asc') { const st = this.match(this.strExp(se.str, env), this.sigEnv(se.sig, env), ''); (se as any).view = st; return st; }
    const inner = new SEnv(env);
    const names = this.decs(se.decs, inner);
    const st = new SEnv(null);
    st.vals = inner.vals; st.types = inner.types; st.strs = inner.strs;
    // reply order: each name once, at its last binding
    const seen = new Set<string>();
    st.order = [...names].reverse().filter(n => !seen.has(n) && (seen.add(n), true)).reverse();
    return st;
  }
  sigEnv(sg: SigExp, env: SEnv): {sig: SigExp; env: SEnv} {
    if (sg.k === 'name') { const s = env.sig(sg.name); if (!s) throw new TypeErr('', '', '', `Unbound signature: ${sg.name}`); return s; }
    return {sig: sg, env};
  }
  /** Transparent signature matching: checks st against the signature and returns the view (only what it specifies).
      While matching, the signature's type names stand for the structure's types. */
  match(st: SEnv, sg: {sig: SigExp; env: SEnv}, what: string): SEnv {
    const body = sg.sig.k === 'sig' ? sg.sig : this.sigEnv(sg.sig, sg.env).sig as {k: 'sig'; specs: Spec[]};
    if (body.k !== 'sig') return this.match(st, this.sigEnv(body, sg.env), what);
    const scope = new SEnv(sg.env); // spec names resolve to the structure's, as they are matched
    const view = new SEnv(null);
    const miss = (txt: string) => { throw new TypeErr('', '', '', `Unmatched specification: ${txt}`); };
    const arity = (e: TyEntry) => e.kind === 'abbrev' ? e.params.length : e.arity;
    for (const sp of body.specs) {
      if (sp.k === 'type') {
        const e = st.types.get(sp.name);
        if (!e) miss('type ' + sp.name);
        if (arity(e!) !== sp.tvs.length) { const x = new TypeErr('', '', '', `Signature mismatch: type ${sp.name} takes ${arity(e!)} argument${arity(e!) === 1 ? '' : 's'}, the specification ${sp.tvs.length}`); throw x; }
        scope.types.set(sp.name, e!); view.types.set(sp.name, e!); view.order.push('type ' + sp.name);
      } else if (sp.k === 'datatype') {
        for (const dt of sp.dts) {
          const e = st.types.get(dt.name);
          if (!e || e.kind !== 'data' || e.arity !== dt.tvs.length || e.cons.join('|') !== dt.cons.map(c => c.name).join('|')) miss('datatype ' + dt.name);
          scope.types.set(dt.name, e!); view.types.set(dt.name, e!);
        }
        for (const dt of sp.dts) {
          for (const c of dt.cons) { const ce = st.vals.get(c.name)!; scope.vals.set(c.name, ce); view.vals.set(c.name, ce); }
          view.order.push('datatype ' + dt.name);
        }
      } else if (sp.k === 'val') {
        const e = st.vals.get(sp.name);
        if (!e) miss('val ' + sp.name);
        this.level++; this.tyvarScope.push(new Map());
        const specT = this.toT(sp.ty, scope);
        this.tyvarScope.pop(); this.level--;
        const specS = generalize(specT, this.level);
        this.atLeastAsGeneral(e!.s, specS, sp.name);
        const ve: SEntry = {s: specS, kind: 'var'};
        scope.vals.set(sp.name, ve); view.vals.set(sp.name, ve); view.order.push(sp.name);
      } else if (sp.k === 'exception') {
        const e = st.vals.get(sp.name);
        if (!e || e.kind !== 'exn') miss('exception ' + sp.name);
        const t = sp.ty ? fn(this.toT(sp.ty, scope), EXN) : EXN;
        this.atLeastAsGeneral(e!.s, mono(t), sp.name);
        scope.vals.set(sp.name, e!); view.vals.set(sp.name, e!); view.order.push('exception ' + sp.name);
      } else {
        const sub = st.strs.get(sp.name);
        if (!sub) miss('structure ' + sp.name);
        const v = this.match(sub!, this.sigEnv(sp.sig, scope), sp.name);
        scope.strs.set(sp.name, v); view.strs.set(sp.name, v); view.order.push('structure ' + sp.name);
      }
    }
    return view;
  }
  /** The structure's type scheme must be at least as general as the specification's: the specification's type variables
      become rigid constants, the structure's are instantiated fresh, and the two must unify. */
  atLeastAsGeneral(have: Scheme, spec: Scheme, name: string) {
    const rig = new Map<TV, T>();
    spec.vars.forEach(v => rig.set(v, con((v.eq ? "''" : "'") + String.fromCharCode(97 + rig.size), [], ++stampN, v.eq ? true : false)));
    const sk = (x: T): T => {
      x = prune(x);
      if (x.k === 'v') return rig.get(x) ?? x;
      if (x.k === 'c') return {...x, args: x.args.map(sk)};
      if (x.k === 'r') return {k: 'r', fields: x.fields.map(([l, y]) => [l, sk(y)] as [string, T])};
      return {k: 'f', a: sk(x.a), b: sk(x.b)};
    };
    const want = sk(spec.t);
    const got = instantiate(have, this.level + 1);
    const gotTxt = showType(instantiate(have, this.level + 1)), wantTxt = showType(spec.t);
    try { unify(want, got); } catch (e) {
      if (!(e instanceof UErr)) throw e;
      const x = new TypeErr(wantTxt, gotTxt, name, ''); x.head = `Signature mismatch: ${name}`; throw x;
    }
  }
  /** End of a top-level phrase: default overloaded variables to int; unresolved flexible records are errors. */
  settle() {
    for (const v of this.pending) {
      const p = prune(v);
      if (p.k !== 'v') continue;
      if (p.flex) throw new TypeErr('', '', '', 'Unresolved flexible record type');
      if (p.ov) { const d = p.ov.includes('int') ? INT : con(p.ov[0]); p.ov = null; bindVar(p, d, [p, d]); }
    }
    this.pending = [];
  }
}

// ================================================================ values and evaluation
export type V =
  | {k: 'int'; n: number} | {k: 'real'; x: number} | {k: 'str'; s: string}
  | {k: 'con'; c: string; a?: V; stamp?: number} | {k: 'rec'; f: [string, V][]}
  | {k: 'fn'; apply: (v: V) => V} | {k: 'ref'; r: {v: V}} | {k: 'exn'; c: string; stamp: number; a?: V};
export class Raise { constructor(public v: V) {} }
const vInt = (n: number): V => ({k: 'int', n});
const vBool = (b: boolean): V => ({k: 'con', c: b ? 'true' : 'false'});
const vTup = (...xs: V[]): V => ({k: 'rec', f: xs.map((x, i) => [String(i + 1), x] as [string, V])});
const UNITV: V = {k: 'rec', f: []};
const NIL: V = {k: 'con', c: 'nil'};
const cons = (h: V, t: V): V => ({k: 'con', c: '::', a: vTup(h, t)});
const BUILTIN_EXN: Record<string, number> = {Div: 1, Bind: 2, Match: 3, Overflow: 4, Fail: 5, Subscript: 6, Empty: 7, Interrupt: 8, Size: 9, Chr: 10};
const exn = (c: string, a?: V): V => ({k: 'exn', c, stamp: BUILTIN_EXN[c], a});
const truthy = (v: V) => v.k === 'con' && v.c === 'true';

function eqV(a: V, b: V): boolean {
  if (a.k === 'ref' && b.k === 'ref') return a.r === b.r;
  if (a.k === 'int' && b.k === 'int') return a.n === b.n;
  if (a.k === 'real' && b.k === 'real') return a.x === b.x;
  if (a.k === 'str' && b.k === 'str') return a.s === b.s;
  if (a.k === 'con' && b.k === 'con') return a.c === b.c && a.stamp === b.stamp && (!a.a || !b.a || eqV(a.a, b.a));
  if (a.k === 'rec' && b.k === 'rec') return a.f.length === b.f.length && a.f.every(([l, x], i) => b.f[i][0] === l && eqV(x, b.f[i][1]));
  throw new Error('equality on functions');
}
const sdiv = (a: number, b: number) => { if (b === 0) throw new Raise(exn('Div')); return Math.floor(a / b); };
const smod = (a: number, b: number) => { if (b === 0) throw new Raise(exn('Div')); return a - b * Math.floor(a / b); };
const num2 = (v: V): [V, V] => { const r = v as {k: 'rec'; f: [string, V][]}; return [r.f[0][1], r.f[1][1]]; };
const arith = (op: (a: number, b: number) => number) => (v: V): V => {
  const [a, b] = num2(v);
  if (a.k === 'int' && b.k === 'int') return vInt(op(a.n, b.n));
  if (a.k === 'real' && b.k === 'real') return {k: 'real', x: op(a.x, b.x)};
  throw new Error('arith');
};
const cmp = (op: (c: number) => boolean) => (v: V): V => {
  const [a, b] = num2(v);
  const x = a.k === 'int' ? a.n : a.k === 'real' ? a.x : (a as any).s, y = b.k === 'int' ? b.n : b.k === 'real' ? b.x : (b as any).s;
  return vBool(op(x < y ? -1 : x > y ? 1 : 0));
};
const F = (apply: (v: V) => V): V => ({k: 'fn', apply});

type Builtin = {t: string; v: V; kind?: 'con' | 'exn'; over?: boolean};
const listToArr = (v: V): V[] => { const o: V[] = []; while (v.k === 'con' && v.c === '::') { const [h, t] = num2(v.a!); o.push(h); v = t; } return o; };
const arrToList = (xs: V[]): V => xs.reduceRight((t, h) => cons(h, t), NIL);
const BUILTINS: Record<string, Builtin> = {
  '+': {t: '', over: true, v: F(arith((a, b) => a + b))},
  '-': {t: '', over: true, v: F(arith((a, b) => a - b))},
  '*': {t: '', over: true, v: F(arith((a, b) => a * b))},
  '~': {t: '', over: true, v: F(v => v.k === 'int' ? vInt(-v.n) : {k: 'real', x: -(v as any).x})},
  abs: {t: '', over: true, v: F(v => v.k === 'int' ? vInt(Math.abs(v.n)) : {k: 'real', x: Math.abs((v as any).x)})},
  '<': {t: '', over: true, v: F(cmp(c => c < 0))}, '>': {t: '', over: true, v: F(cmp(c => c > 0))},
  '<=': {t: '', over: true, v: F(cmp(c => c <= 0))}, '>=': {t: '', over: true, v: F(cmp(c => c >= 0))},
  '/': {t: 'real * real -> real', v: F(v => { const [a, b] = num2(v); return {k: 'real', x: (a as any).x / (b as any).x}; })},
  div: {t: 'int * int -> int', v: F(v => { const [a, b] = num2(v); return vInt(sdiv((a as any).n, (b as any).n)); })},
  mod: {t: 'int * int -> int', v: F(v => { const [a, b] = num2(v); return vInt(smod((a as any).n, (b as any).n)); })},
  '=': {t: "''a * ''a -> bool", v: F(v => { const [a, b] = num2(v); return vBool(eqV(a, b)); })},
  '<>': {t: "''a * ''a -> bool", v: F(v => { const [a, b] = num2(v); return vBool(!eqV(a, b)); })},
  '^': {t: 'string * string -> string', v: F(v => { const [a, b] = num2(v); return {k: 'str', s: (a as any).s + (b as any).s}; })},
  size: {t: 'string -> int', v: F(v => vInt((v as any).s.length))},
  not: {t: 'bool -> bool', v: F(v => vBool(!truthy(v)))},
  real: {t: 'int -> real', v: F(v => ({k: 'real', x: (v as any).n}))},
  floor: {t: 'real -> int', v: F(v => vInt(Math.floor((v as any).x)))},
  ceil: {t: 'real -> int', v: F(v => vInt(Math.ceil((v as any).x)))},
  round: {t: 'real -> int', v: F(v => { const x = (v as any).x, r = Math.round(x); return vInt(Math.abs(x % 1) === 0.5 && r % 2 !== 0 ? r - 1 : r); })},
  trunc: {t: 'real -> int', v: F(v => vInt(Math.trunc((v as any).x)))},
  sqrt: {t: 'real -> real', v: F(v => ({k: 'real', x: Math.sqrt((v as any).x)}))},
  sin: {t: 'real -> real', v: F(v => ({k: 'real', x: Math.sin((v as any).x)}))},
  cos: {t: 'real -> real', v: F(v => ({k: 'real', x: Math.cos((v as any).x)}))},
  exp: {t: 'real -> real', v: F(v => ({k: 'real', x: Math.exp((v as any).x)}))},
  ln: {t: 'real -> real', v: F(v => ({k: 'real', x: Math.log((v as any).x)}))},
  '@': {t: "'a list * 'a list -> 'a list", v: F(v => { const [a, b] = num2(v); return arrToList([...listToArr(a), ...listToArr(b)]); })},
  o: {t: "('b -> 'c) * ('a -> 'b) -> 'a -> 'c", v: F(v => { const [f, g] = num2(v); return F(x => (f as any).apply((g as any).apply(x))); })},
  '!': {t: "'a ref -> 'a", v: F(v => (v as any).r.v)},
  ':=': {t: "'a ref * 'a -> unit", v: F(v => { const [r, x] = num2(v); (r as any).r.v = x; return UNITV; })},
  ignore: {t: "'a -> unit", v: F(() => UNITV)},
  print: {t: 'string -> unit', v: F(() => UNITV)},
  true: {t: 'bool', kind: 'con', v: vBool(true)},
  false: {t: 'bool', kind: 'con', v: vBool(false)},
  nil: {t: "'a list", kind: 'con', v: NIL},
  '::': {t: "'a * 'a list -> 'a list", kind: 'con', v: Object.assign(F(v => ({k: 'con', c: '::', a: v})), {conName: '::'})},
  ref: {t: "'a -> 'a ref", kind: 'con', v: Object.assign(F(v => ({k: 'ref', r: {v}})), {conName: 'ref'})},
  NONE: {t: "'a option", kind: 'con', v: {k: 'con', c: 'NONE'}},
  SOME: {t: "'a -> 'a option", kind: 'con', v: Object.assign(F(v => ({k: 'con', c: 'SOME', a: v})), {conName: 'SOME'})},
  Div: {t: 'exn', kind: 'exn', v: exn('Div')}, Bind: {t: 'exn', kind: 'exn', v: exn('Bind')}, Match: {t: 'exn', kind: 'exn', v: exn('Match')},
  Overflow: {t: 'exn', kind: 'exn', v: exn('Overflow')}, Subscript: {t: 'exn', kind: 'exn', v: exn('Subscript')}, Empty: {t: 'exn', kind: 'exn', v: exn('Empty')},
  Interrupt: {t: 'exn', kind: 'exn', v: exn('Interrupt')},
  Fail: {t: 'string -> exn', kind: 'exn', v: Object.assign(F(a => exn('Fail', a)), {conName: 'Fail', stamp: 5, isExn: true})},
};

class DEnv {
  vals = new Map<string, V>();
  strs = new Map<string, DEnv>(); // MODULES
  constructor(public parent: DEnv | null = null) {}
  str(n: string): DEnv | undefined { return this.strs.get(n) ?? this.parent?.str(n); }
  strPath(path: string): DEnv | undefined { const ps = path.split('.'); let e = this.str(ps[0]); for (const q of ps.slice(1)) e = e?.strs.get(q); return e; }
  get(n: string): V | undefined {
    if (n.length > 1 && n.includes('.')) { const i = n.lastIndexOf('.'); return this.strPath(n.slice(0, i))?.vals.get(n.slice(i + 1)); }
    return this.vals.get(n) ?? this.parent?.get(n);
  }
}
const lastId = (n: string) => n.length > 1 && n.includes('.') ? n.slice(n.lastIndexOf('.') + 1) : n;
/** The constructor (or exception constructor) a name denotes at run time, if any. */
function conOf(name: string, denv: DEnv): V | undefined {
  const v = denv.get(name);
  if (!v) return undefined;
  const nm = lastId(name); // MODULES: S.Nil, E.Var; exception aliases
  if ((v.k === 'con' || v.k === 'exn') && (v.c === nm || (v as any).alias === nm)) return v;
  if (v.k === 'fn' && ((v as any).conName === nm || (v as any).alias === nm)) return v;
  return undefined;
}
/** Match a value against a pattern, binding into out. */
function matchP(p: Pat, v: V, senv: SEnv, denv: DEnv, out: Map<string, V>): boolean {
  switch (p.k) {
    case 'wild': return true;
    case 'int': return v.k === 'int' && v.n === p.n;
    case 'str': return v.k === 'str' && v.s === p.s;
    case 'var': {
      if (conOf(p.name, denv)) return conMatch(p.name, null, v, senv, denv, out);
      out.set(p.name, v); return true;
    }
    case 'con': return conMatch(p.name, p.arg, v, senv, denv, out);
    case 'rec': {
      if (v.k !== 'rec') return false;
      return p.fields.every(([l, q]) => { const f = v.f.find(([x]) => x === l); return !!f && matchP(q, f[1], senv, denv, out); });
    }
    case 'list': {
      if (!(v.k === 'con' && (v.c === '::' || v.c === 'nil'))) return false;
      const xs = listToArr(v);
      if (xs.length !== p.items.length) return false;
      return p.items.every((q, i) => matchP(q, xs[i], senv, denv, out));
    }
    case 'as': out.set(p.name, v); return matchP(p.p, v, senv, denv, out);
    case 'ann': return matchP(p.p, v, senv, denv, out);
  }
}
function conMatch(name: string, arg: Pat | null, v: V, senv: SEnv, denv: DEnv, out: Map<string, V>) {
  const c = conOf(name, denv);
  if (!c) throw new Error('unbound constructor ' + name);
  const stamp = (c as any).stamp;
  if (c.k === 'exn' || (c as any).isExn) {
    if (v.k !== 'exn' || v.stamp !== stamp) return false;
    return !arg || (!!v.a && matchP(arg, v.a, senv, denv, out));
  }
  if (name === 'ref') return v.k === 'ref' && (!arg || matchP(arg, v.r.v, senv, denv, out));
  if (v.k !== 'con' || v.c !== lastId(name) || v.stamp !== stamp) return false;
  return !arg || (!!v.a && matchP(arg, v.a, senv, denv, out));
}

class Eval {
  constructor(public senvRoot: SEnv) {}
  // The evaluator keeps a static env alongside, only to tell constructors from variables in patterns.
  exp(e: Exp, d: DEnv, s: SEnv): V {
    switch (e.k) {
      case 'int': return vInt(e.n);
      case 'real': return {k: 'real', x: e.x};
      case 'str': return {k: 'str', s: e.s_};
      case 'var': { const v = d.get(e.name); if (!v) throw new Error('unbound ' + e.name); return v; }
      case 'sel': return F(v => (v as any).f.find(([l]: [string]) => l === e.lab)[1]);
      case 'rec': return {k: 'rec', f: e.fields.map(([l, x]) => [l, this.exp(x, d, s)] as [string, V])};
      case 'list': return arrToList(e.items.map(x => this.exp(x, d, s)));
      case 'app': {
        const f = this.exp(e.f, d, s), a = this.exp(e.a, d, s);
        if (f.k !== 'fn') throw new Error('not a function');
        return f.apply(a);
      }
      case 'fn': return F(v => this.rules(e.rules, v, d, s, 'Match'));
      case 'let': { const [d2, s2] = this.decs(e.decs, d, s); return this.exp(e.body, d2, s2); }
      case 'if': return truthy(this.exp(e.c, d, s)) ? this.exp(e.t, d, s) : this.exp(e.e_, d, s);
      case 'andalso': return truthy(this.exp(e.a, d, s)) ? this.exp(e.b, d, s) : vBool(false);
      case 'orelse': return truthy(this.exp(e.a, d, s)) ? vBool(true) : this.exp(e.b, d, s);
      case 'seq': { let v: V = UNITV; e.es.forEach(x => (v = this.exp(x, d, s))); return v; }
      case 'case': return this.rules(e.rules, this.exp(e.e_, d, s), d, s, 'Match');
      case 'raise': throw new Raise(this.exp(e.e_, d, s));
      case 'handle': {
        try { return this.exp(e.e_, d, s); } catch (x) {
          if (!(x instanceof Raise)) throw x;
          for (const [p, body] of e.rules) {
            const out = new Map<string, V>();
            if (matchP(p, x.v, s, d, out)) { const d2 = new DEnv(d); out.forEach((v, k) => d2.vals.set(k, v)); return this.exp(body, d2, s); }
          }
          throw x;
        }
      }
      case 'while': { while (truthy(this.exp(e.c, d, s))) this.exp(e.b, d, s); return UNITV; }
      case 'ann': return this.exp(e.e_, d, s);
    }
  }
  rules(rules: [Pat, Exp][], v: V, d: DEnv, s: SEnv, fail: string): V {
    for (const [p, body] of rules) {
      const out = new Map<string, V>();
      if (matchP(p, v, s, d, out)) { const d2 = new DEnv(d); out.forEach((x, k) => d2.vals.set(k, x)); return this.exp(body, d2, s); }
    }
    throw new Raise(exn(fail));
  }
  /** Evaluates declarations; returns the extended environments (new frames). s must be the static env the inference built. */
  decs(ds: Dec[], d: DEnv, s: SEnv): [DEnv, SEnv] {
    const d2 = new DEnv(d);
    for (const dec of ds) this.dec(dec, d2, s);
    return [d2, s];
  }
  dec(dec: Dec, d: DEnv, s: SEnv) {
    switch (dec.k) {
      case 'val': {
        if (dec.rec) {
          const cells = new Map<string, V>();
          dec.binds.forEach(([p, e]) => { const name = (p as any).name ?? ((p as any).p?.name); const v = this.exp(e, d, s); cells.set(name, v); d.vals.set(name, v); });
          return;
        }
        const vals = dec.binds.map(([, e]) => this.exp(e, d, s)); // all right-hand sides first (`and` is simultaneous)
        dec.binds.forEach(([p], i) => {
          const out = new Map<string, V>();
          if (!matchP(p, vals[i], s, d, out)) throw new Raise(exn('Bind'));
          out.forEach((v, k) => d.vals.set(k, v));
        });
        return;
      }
      case 'fun': {
        for (const f of dec.fns) {
          const n = f.clauses[0].pats.length;
          const call = (args: V[]): V => {
            for (const cl of f.clauses) {
              const out = new Map<string, V>();
              if (cl.pats.every((p, i) => matchP(p, args[i], s, d, out))) { const d2 = new DEnv(d); out.forEach((v, k) => d2.vals.set(k, v)); return this.exp(cl.body, d2, s); }
            }
            throw new Raise(exn('Match'));
          };
          const curry = (got: V[]): V => F(v => { const a = [...got, v]; return a.length === n ? call(a) : curry(a); });
          d.vals.set(f.name, curry([]));
        }
        return;
      }
      case 'local': {
        const inner = new DEnv(d);
        dec.a.forEach(x => this.dec(x, inner, s));
        const body = new DEnv(inner);
        dec.b.forEach(x => this.dec(x, body, s));
        body.vals.forEach((v, k) => d.vals.set(k, v));
        return;
      }
      case 'type': return;
      case 'datatype': case 'abstype': {
        for (const dt of dec.dts) {
          const stamp = ++stampN;
          for (const c of dt.cons) d.vals.set(c.name, c.ty ? Object.assign(F(a => ({k: 'con', c: c.name, a, stamp})), {conName: c.name, stamp}) : {k: 'con', c: c.name, stamp});
        }
        if (dec.k === 'abstype') dec.body.forEach(x => this.dec(x, d, s));
        return;
      }
      case 'exception': {
        if (dec.alias) { const a = d.get(dec.alias)!; d.vals.set(dec.name, Object.assign(a.k === 'fn' ? F((a as any).apply) : {...a}, a.k === 'fn' ? {conName: (a as any).conName, stamp: (a as any).stamp, isExn: true} : {}, {alias: dec.name})); return; }
        const stamp = ++stampN; // exception declarations are generative: each evaluation makes a new exception
        d.vals.set(dec.name, dec.ty ? Object.assign(F(a => ({k: 'exn', c: dec.name, stamp, a})), {conName: dec.name, stamp, isExn: true}) : {k: 'exn', c: dec.name, stamp});
        return;
      }
      // MODULES
      case 'structure': {
        const made = dec.binds.map(b => [b.name, viewOf(this.strExp(b.str, d, s), (b as any).view)] as [string, DEnv]);
        made.forEach(([n, x]) => d.strs.set(n, x));
        return;
      }
      case 'signature': return;
      case 'open': for (const path of dec.paths) { const x = d.strPath(path)!; x.vals.forEach((v, k) => d.vals.set(k, v)); x.strs.forEach((v, k) => d.strs.set(k, v)); } return;
    }
  }
  strExp(se: StrExp, d: DEnv, s: SEnv): DEnv {
    if (se.k === 'path') return d.strPath(se.path)!;
    if (se.k === 'asc') return viewOf(this.strExp(se.str, d, s), (se as any).view);
    const inner = new DEnv(d);
    se.decs.forEach(x => this.dec(x, inner, s));
    const r = new DEnv(null); r.vals = inner.vals; r.strs = inner.strs;
    return r;
  }
}
/** MODULES: the run-time view a signature leaves: only the names it specifies. */
function viewOf(x: DEnv, view: SEnv | undefined): DEnv {
  if (!view) return x;
  const r = new DEnv(null);
  view.vals.forEach((_, k) => { const v = x.vals.get(k); if (v) r.vals.set(k, v); });
  view.strs.forEach((sv, k) => { const sub = x.strs.get(k); if (sub) r.strs.set(k, viewOf(sub, sv)); });
  return r;
}

// ================================================================ printing values
export function showValue(v: V, t: T): string {
  const go = (v: V, t: T): string => {
    t = prune(t);
    if (t.k === 'c' && t.stamp && !t.eq && v.k === 'con') { /* abstract types print as - */ }
    switch (v.k) {
      case 'int': return v.n < 0 ? '~' + -v.n : String(v.n);
      case 'real': return showReal(v.x);
      case 'str': return '"' + v.s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t') + '"';
      case 'fn': return 'fn';
      case 'ref': return 'ref ' + atomic(v.r.v, t.k === 'c' ? t.args[0] : t);
      case 'exn': return 'exn';
      case 'rec': {
        if (!v.f.length) return '()';
        const ft = (l: string) => (t.k === 'r' ? t.fields.find(([x]) => x === l)?.[1] : undefined) ?? t;
        const isTuple = v.f.length > 1 && v.f.every(([l], i) => l === String(i + 1));
        if (isTuple) return '(' + v.f.map(([l, x]) => go(x, ft(l))).join(',') + ')';
        return '{' + v.f.map(([l, x]) => `${l}=${go(x, ft(l))}`).join(',') + '}';
      }
      case 'con': {
        if (t.k === 'c' && t.stamp && isAbstract(t)) return '-';
        if (v.c === 'nil' || v.c === '::') { const el = t.k === 'c' ? t.args[0] : t; return '[' + listToArr(v).map(x => go(x, el)).join(',') + ']'; }
        if (!v.a) return v.c;
        return v.c + ' ' + atomic(v.a, conArgType(v.c, t));
      }
    }
  };
  // a tuple or record already has its brackets: Cons (1,Nil), not Cons ((1,Nil))
  const atomic = (v: V, t: T) => { const s = go(v, t); return (/^[\w"'\[({~.-]+$/.test(s) && !/\s/.test(s)) || (v.k === 'rec' && v.f.length > 0) ? s : `(${s})`; };
  return go(v, t);
}
const abstractStamps = new Set<number>();
const isAbstract = (t: {stamp: number}) => abstractStamps.has(t.stamp);
const conArgTypes = new Map<string, (t: T) => T>();
const conArgType = (c: string, t: T): T => conArgTypes.get(c)?.(t) ?? fresh(0);
export function showReal(x: number): string {
  if (Number.isInteger(x)) return (x < 0 ? '~' : '') + Math.abs(x) + '.0';
  let s = String(+x.toPrecision(12));
  return s.replace('-', '~').replace('e', 'E');
}

// ================================================================ sessions
export type Line =
  | {k: 'val'; name: string | null; value: string; type: string}   // name null: an expression's reply `> 5 : int`
  | {k: 'type'; text: string}                                         // `type color`, `con Red : color`, `exception Odd`
  | {k: 'raise'; text: string}                                        // `uncaught exception Bind`
  | {k: 'tyerr'; text: string; want: string; got: string; extra: string}
  | {k: 'parse'; text: string};

export class Session {
  s = new SEnv();
  d = new DEnv();
  constructor() {
    const inf = new Infer();
    for (const [name, b] of Object.entries(BUILTINS)) {
      let sc: Scheme;
      if (b.over) sc = mono(UNIT);
      else {
        const pp = new Parser(lex(b.t), b.t);
        inf.level = 1; inf.tyvarScope = [new Map()];
        const t = inf.toT(pp.ty(), this.s);
        inf.level = 0; inf.tyvarScope = [];
        sc = generalize(t, 0);
      }
      const e: any = {s: sc, kind: b.kind || 'var', builtin: !!b.over};
      if (b.kind === 'exn') e.stamp = BUILTIN_EXN[name];
      this.s.vals.set(name, e);
      this.d.vals.set(name, b.v);
    }
  }
  /** Runs one top-level phrase (ending in ;). On an error the environment is left as it was. */
  run(src: string): Line[] {
    let ast: {decs: Dec[]; exp: Exp | null};
    try { ast = parse(src); } catch (e) {
      if (e instanceof ParseError) return [{k: 'parse', text: e.message}];
      throw e;
    }
    const s2 = new SEnv(this.s);
    const inf = new Infer(); inf.src = src;
    let names: string[] = [];
    let itT: T | null = null;
    try {
      if (ast.exp) {
        inf.level = 1; itT = inf.exp(ast.exp, s2); inf.level = 0;
        inf.settle();
        s2.vals.set('it', {s: nonexpansive(ast.exp, s2) ? generalize(itT, 0) : mono(itT), kind: 'var'});
      } else {
        names = inf.decs(ast.decs, s2);
        inf.settle();
      }
    } catch (e) {
      if (e instanceof TypeErr) {
        if (e.extra && !e.want) return [{k: 'tyerr', text: e.extra, want: '', got: '', extra: e.extra}];
        return [{k: 'tyerr', text: e.head ?? `Type clash in: ${e.where}`, want: e.want, got: e.got, extra: e.extra}];
      }
      throw e;
    }
    // evaluate
    const ev = new Eval(s2);
    const d2 = new DEnv(this.d);
    try {
      if (ast.exp) d2.vals.set('it', ev.exp(ast.exp, d2, s2));
      else ast.decs.forEach(x => ev.dec(x, d2, s2));
    } catch (e) {
      if (e instanceof Raise) return [{k: 'raise', text: `uncaught exception ${e.v.k === 'exn' ? e.v.c : '?'}`}];
      throw e;
    }
    // commit, then build the reply
    s2.types.forEach((v, k) => { if (v.kind === 'data' && v.abstract) abstractStamps.add(v.stamp); });
    s2.vals.forEach((v, k) => this.s.vals.set(k, v));
    s2.types.forEach((v, k) => this.s.types.set(k, v));
    d2.vals.forEach((v, k) => this.d.vals.set(k, v));
    // MODULES
    s2.strs.forEach((v, k) => { this.s.strs.set(k, v); registerPaths(k, v); });
    s2.sigs.forEach((v, k) => this.s.sigs.set(k, v));
    d2.strs.forEach((v, k) => this.d.strs.set(k, v));
    if (ast.exp) return [{k: 'val', name: null, value: showValue(this.d.get('it')!, itT!), type: showType(itT!)}];
    const lines: Line[] = [];
    const seen = new Set<string>();
    // a name rebound later in the same phrase is reported once, with its final value
    for (const n of [...names].reverse()) {
      if (seen.has(n)) continue; seen.add(n);
      const [kind, id] = n.includes(' ') ? n.split(' ') : ['val', n];
      if (kind === 'val') {
        const e = this.s.val(id)!;
        lines.unshift({k: 'val', name: id, value: showValue(this.d.get(id)!, e.s.t), type: showType(e.s.t)});
      } else if (kind === 'exception') {
        const t = prune(this.s.val(id)!.s.t);
        lines.unshift({k: 'type', text: t.k === 'f' ? `exception ${id} of ${showType(t.a)}` : `exception ${id}`});
      } else if (kind === 'type') {
        lines.unshift({k: 'type', text: `type ${id}`});
      } else if (kind === 'structure') { // MODULES
        lines.unshift({k: 'type', text: `structure ${id} : ${sigText(this.s.strs.get(id)!, id)}`});
      } else if (kind === 'signature') {
        lines.unshift({k: 'type', text: `signature ${id} = ${sigExpText(this.s.sigs.get(id)!.sig)}`});
      } else {
        const te = this.s.ty(id) as any;
        const sub: Line[] = [{k: 'type', text: `type ${id}`}];
        if (kind === 'datatype') for (const c of te.cons) sub.push({k: 'type', text: `con ${c} : ${showType(this.s.val(c)!.s.t)}`});
        lines.unshift(...sub);
      }
    }
    return lines;
  }
  /** The value of a name as printed, and its type. */
  get(name: string) { const e = this.s.val(name)!; return {value: showValue(this.d.get(name)!, e.s.t), type: showType(e.s.t)}; }
  // MODULES
  /** A bound structure's signature, one specification per line (nested structures inline). */
  specs(path: string): string[] { return specLines(this.s.strPath(path)!, path); }
  /** The run-time value of a name (for drawing it), e.g. the result of a substitution. */
  raw(name: string): V { return this.d.get(name)!; }
  /** Names a structure binds, in order, with their printed values and types (for drawing a framed structure). */
  rows(path: string): {name: string; kind: string; value: string; type: string}[] {
    const st = this.s.strPath(path)!, dv = this.d.strPath(path)!;
    const prev = showPrefix; showPrefix = path;
    try {
      return st.order.map(n => {
        const [kind, id] = n.includes(' ') ? n.split(' ') : ['val', n];
        if (kind === 'val') { const e = st.vals.get(id)!; return {name: id, kind, value: showValue(dv.vals.get(id)!, e.s.t), type: showType(e.s.t)}; }
        return {name: id, kind, value: '', type: specLine(st, n, path)};
      });
    } finally { showPrefix = prev; }
  }
}

// ================================================================ MODULES: printing structures and signatures
function registerPaths(prefix: string, st: SEnv) {
  st.types.forEach((e, k) => { if (e.kind === 'data' && !stampPath.has(e.stamp)) stampPath.set(e.stamp, `${prefix}.${k}`); });
  st.strs.forEach((sub, k) => registerPaths(`${prefix}.${k}`, sub));
}
const tvsText = (n: number, names: string[]) => n === 0 ? '' : n === 1 ? names[0] + ' ' : '(' + names.join(', ') + ') ';
function abbrevBody(e: {params: string[]; ty: Ty; env?: SEnv}): string {
  const inf = new Infer(); inf.level = 1;
  const m = new Map<string, T>(); const names = new Map<TV, string>();
  e.params.forEach(p => { const v = fresh(1); m.set(p, v); names.set(v, p); });
  return showType(inf.toT(e.ty, e.env ?? new SEnv(), m), names);
}
function specLine(st: SEnv, n: string, prefix: string): string {
  const [kind, id] = n.includes(' ') ? n.split(' ') : ['val', n];
  if (kind === 'val') return `val ${id} : ${showType(st.vals.get(id)!.s.t)}`;
  if (kind === 'exception') { const t = prune(st.vals.get(id)!.s.t); return t.k === 'f' ? `exception ${id} of ${showType(t.a)}` : `exception ${id}`; }
  if (kind === 'structure') return `structure ${id} : ${sigText(st.strs.get(id)!, prefix + '.' + id)}`;
  const e = st.types.get(id)!;
  const ps = e.kind === 'abbrev' ? e.params : Array.from({length: e.arity}, (_, i) => "'" + String.fromCharCode(97 + i));
  if (kind === 'type' || kind === 'abstype') return e.kind === 'abbrev' ? `type ${tvsText(ps.length, ps)}${id} = ${abbrevBody(e)}` : `type ${tvsText(ps.length, ps)}${id}`;
  // datatype: constructors with one naming of the parameters
  const d = e as Extract<TyEntry, {kind: 'data'}>;
  const names = new Map<TV, string>();
  const cs = d.cons.map(c => {
    const sc = st.vals.get(c)!.s;
    sc.vars.forEach((v, i) => names.set(v, "'" + String.fromCharCode(97 + i)));
    const t = prune(sc.t);
    return t.k === 'f' ? `${c} of ${showType(t.a, names)}` : c;
  });
  return `datatype ${tvsText(d.arity, ps)}${id} = ${cs.join(' | ')}`;
}
function specLines(st: SEnv, prefix: string): string[] {
  const prev = showPrefix, prevL = localNames; showPrefix = prefix;
  localNames = new Map(prevL);
  const add = (e: SEnv, rel: string) => {
    e.types.forEach((x, k) => { if (x.kind === 'data') localNames.set(x.stamp, rel + k); });
    e.strs.forEach((sub, k) => add(sub, rel + k + '.'));
  };
  add(st, '');
  try { return st.order.map(n => specLine(st, n, prefix)); } finally { showPrefix = prev; localNames = prevL; }
}
export function sigText(st: SEnv, prefix: string): string { return `sig ${specLines(st, prefix).join(' ')} end`; }
function tyText(t: Ty, prec = 0): string {
  switch (t.k) {
    case 'tv': return t.name;
    case 'tc': return !t.args.length ? t.name : (t.args.length === 1 ? tyText(t.args[0], 3) : '(' + t.args.map(x => tyText(x)).join(', ') + ')') + ' ' + t.name;
    case 'tr': { const isT = t.fields.length > 1 && t.fields.every(([l], i) => l === String(i + 1)); if (!t.fields.length) return 'unit'; if (isT) { const x = t.fields.map(([, y]) => tyText(y, 2)).join(' * '); return prec > 1 ? `(${x})` : x; } return '{' + t.fields.map(([l, y]) => `${l}:${tyText(y)}`).join(', ') + '}'; }
    case 'tf': { const x = `${tyText(t.a, 1)} -> ${tyText(t.b)}`; return prec > 0 ? `(${x})` : x; }
  }
}
export function specText(sp: Spec): string {
  switch (sp.k) {
    case 'val': return `val ${sp.name} : ${tyText(sp.ty)}`;
    case 'type': return `type ${tvsText(sp.tvs.length, sp.tvs)}${sp.name}${sp.def ? ' = ' + tyText(sp.def) : ''}`;
    case 'datatype': return sp.dts.map((dt, i) => `${i ? 'and' : 'datatype'} ${tvsText(dt.tvs.length, dt.tvs)}${dt.name} = ${dt.cons.map(c => c.ty ? `${c.name} of ${tyText(c.ty)}` : c.name).join(' | ')}`).join(' ');
    case 'exception': return `exception ${sp.name}${sp.ty ? ' of ' + tyText(sp.ty) : ''}`;
    case 'structure': return `structure ${sp.name} : ${sigExpText(sp.sig)}`;
  }
}
export function sigExpText(sg: SigExp): string { return sg.k === 'name' ? sg.name : `sig ${sg.specs.map(specText).join(' ')} end`; }
/** The names a signature's specifications use that it doesn't declare itself, sorted by where they come from:
    pervasive (built in), local (declared in the signature, or in one of its substructures), or free (an outside structure).
    A signature is closed when nothing is free (the signature closure rule). */
export function sigNames(sg: SigExp): {name: string; from: 'pervasive' | 'local' | 'free'}[] {
  const PERV = new Set(['int', 'real', 'string', 'bool', 'unit', 'exn', 'list', 'ref', 'option']);
  const out: {name: string; from: 'pervasive' | 'local' | 'free'}[] = [];
  const walk = (sg: SigExp, localTys: Set<string>, localStrs: Set<string>) => {
    if (sg.k !== 'sig') return;
    const tys = new Set(localTys), strs = new Set(localStrs);
    const seeTy = (t: Ty) => {
      if (t.k === 'tc') {
        t.args.forEach(seeTy);
        const from = t.name.includes('.') ? (strs.has(t.name.split('.')[0]) ? 'local' : 'free') : tys.has(t.name) ? 'local' : PERV.has(t.name) ? 'pervasive' : 'free';
        out.push({name: t.name, from});
      } else if (t.k === 'tr') t.fields.forEach(([, x]) => seeTy(x));
      else if (t.k === 'tf') { seeTy(t.a); out.push({name: '->', from: 'pervasive'}); seeTy(t.b); }
    };
    for (const sp of sg.specs) {
      if (sp.k === 'type') { tys.add(sp.name); if (sp.def) seeTy(sp.def); }
      else if (sp.k === 'datatype') { sp.dts.forEach(dt => tys.add(dt.name)); sp.dts.forEach(dt => dt.cons.forEach(c => c.ty && seeTy(c.ty))); }
      else if (sp.k === 'val') seeTy(sp.ty);
      else if (sp.k === 'exception') { if (sp.ty) seeTy(sp.ty); }
      else { walk(sp.sig, new Set(), new Set()); strs.add(sp.name); }
    }
  };
  walk(sg, new Set(), new Set());
  return out;
}
/** Parses a signature expression on its own (for drawing a signature listing). */
export function parseSig(src: string): SigExp { const p = new Parser(lex(src), src); return p.sigExp(); }

/** Runs phrases in one fresh session; returns the reply lines of the last. */
export function reply(...phrases: string[]): Line[] {
  const s = new Session(); let r: Line[] = [];
  for (const p of phrases) r = s.run(p);
  return r;
}
/** The reply in the series' text form: `> 5 : int`, `> val x = 20 : int` (later lines without `>`). */
export function replyText(lines: Line[]): string[] {
  return lines.map((l, i) => {
    const pre = i === 0 ? '> ' : '  ';
    if (l.k === 'val') return pre + (l.name === null ? `${l.value} : ${l.type}` : `val ${l.name} = ${l.value} : ${l.type}`);
    if (l.k === 'type') return pre + l.text;
    if (l.k === 'raise' || l.k === 'parse' || !l.want) return l.text;
    return [l.text, `Looking for a: ${l.want}`, `I have found a: ${l.got}`].join('\n');
  });
}
