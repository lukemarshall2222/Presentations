// Recurring pieces of Car, Cdr, Cons:
//   the Scheme engine   a port of scratchpad ch10chk/mini.py: reader, printer, evaluator, with every definition
//                       from the outline preloaded (PRELUDE), so every value on screen is computed: scm('(d (quote v) s)')
//   treeLayout/ListTree the list tree: car down-left, cdr down-right, ending in (); each pair is a dot
//   Listing             a Scheme code card; lines starting with '>' are interpreter replies
//   ConsBox             a cons cell as a two-compartment box (S6)
//   Tape                a masking-tape name label (S1)
//   Ladybug             the walker that follows car (down-left) and cdr (down-right)
//   Fx, Illus
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- colours
export const SYM = C.text, NUM = C.gold, OP = C.amber, KWC = C.violet, REPLY = C.teal, CELL = C.blue, NILC = C.dim;
export const PAREN = [C.blue, C.gold, C.teal, C.violet, C.amber, C.green]; // by nesting depth

// ================================================================ the Scheme engine
export class Sym { constructor(public name: string) {} }
export class Pair { constructor(public car: V, public cdr: V) {} }
export const NIL = {nil: true} as const;
export type Fn = (...a: V[]) => V;
export type V = number | boolean | string | Sym | Pair | typeof NIL | Fn | undefined;
const syms = new Map<string, Sym>();
export const sym = (n: string) => { let s = syms.get(n); if (!s) { s = new Sym(n); syms.set(n, s); } return s; };
export const cons = (a: V, d: V) => new Pair(a, d);
export const list = (...xs: V[]): V => xs.reduceRight<V>((r, x) => cons(x, r), NIL);
export const arr = (x: V): V[] => { const o: V[] = []; while (x instanceof Pair) { o.push(x.car); x = x.cdr; } return o; };
export const isPair = (x: V): x is Pair => x instanceof Pair;

const tokenize = (s: string) => (s.replace(/;[^\n]*/g, '').match(/\(|\)|'|"[^"]*"|[^\s()']+/g) || []);
const readTok = (t: string[]): V => {
  const x = t.shift()!;
  if (x === "'") return list(sym('quote'), readTok(t));
  if (x === '(') {
    const xs: V[] = [];
    while (t[0] !== ')') {
      if (t[0] === '.') { t.shift(); const tail = readTok(t); t.shift(); return xs.reduceRight<V>((r, e) => cons(e, r), tail); }
      xs.push(readTok(t));
    }
    t.shift(); return list(...xs);
  }
  if (x.startsWith('"')) return x.slice(1, -1);
  if (x === '#t') return true;
  if (x === '#f') return false;
  if (/^-?\d+(\.\d+)?$/.test(x)) return +x;
  return sym(x);
};
/** Reads one datum. read("(a (b) c)") */
export const read = (s: string): V => readTok(tokenize(s));
/** Prints a value the way Scheme does. */
export const show = (x: V): string => {
  if (x === true) return '#t';
  if (x === false) return '#f';
  if (x === NIL) return '()';
  if (x instanceof Sym) return x.name;
  if (x instanceof Pair) {
    const p: string[] = []; let y: V = x;
    while (y instanceof Pair) { p.push(show(y.car)); y = y.cdr; }
    return '(' + p.join(' ') + (y === NIL ? '' : ' . ' + show(y)) + ')';
  }
  if (typeof x === 'function') return '#<procedure>';
  if (typeof x === 'string') return '"' + x + '"';
  return String(x);
};
export const equal = (a: V, b: V): boolean => (a instanceof Pair && b instanceof Pair) ? equal(a.car, b.car) && equal(a.cdr, b.cdr) : a === b;
export const eq = (a: V, b: V) => a === b;
export class SchemeError extends Error {}
const err = (...a: V[]): never => { throw new SchemeError(a.map(x => typeof x === 'string' ? x : show(x)).join(' ')); };
const nums = (a: V[]) => { a.forEach(x => { if (typeof x !== 'number') err('Bad argument', x); }); return a as number[]; };

type Env = {vars: Map<Sym, V>; outer?: Env};
const lookup = (e: Env | undefined, k: Sym): V => { for (let x = e; x; x = x.outer) if (x.vars.has(k)) return x.vars.get(k); return err('Unbound variable', k); };
const G: Env = {vars: new Map()};
const def = (n: string, f: V) => G.vars.set(sym(n), f);
def('+', (...a) => nums(a).reduce((s, x) => s + x, 0));
def('*', (...a) => nums(a).reduce((s, x) => s * x, 1));
def('-', (a, ...b) => b.length ? (a as number) - nums(b).reduce((s, x) => s + x, 0) : -(a as number));
def('=', (a, b) => a === b); def('<', (a, b) => (a as number) < (b as number));
def('car', p => p instanceof Pair ? p.car : err('car of', p));
def('cdr', p => p instanceof Pair ? p.cdr : err('cdr of', p));
for (const c of ['caar', 'cadr', 'cdar', 'cddr', 'caddr']) def(c, x => { for (const o of c.slice(1, -1).split('').reverse()) x = o === 'a' ? (x as Pair).car : (x as Pair).cdr; return x; });
def('cons', cons); def('list', list); def('null?', x => x === NIL); def('pair?', x => x instanceof Pair);
def('number?', x => typeof x === 'number'); def('symbol?', x => x instanceof Sym);
def('equal?', equal); def('eq?', eq); def('not', x => x === false);
def('error', err);
def('assoc', (k, al) => arr(al).find(p => equal(k, (p as Pair).car)) ?? false);
def('length', x => arr(x).length);
def('map', (f, ...ls) => { const as = ls.map(arr); return list(...as[0].map((_, i) => (f as Fn)(...as.map(a => a[i])))); });

const ev = (x: V, e: Env = G): V => {
  if (x instanceof Sym) return lookup(e, x);
  if (!(x instanceof Pair)) return x;
  const op = x.car, args = arr(x.cdr), n = op instanceof Sym ? op.name : '';
  if (n === 'quote') return args[0];
  if (n === 'if') return ev(ev(args[0], e) !== false ? args[1] : args[2], e);
  if (n === 'cond') {
    for (const cl of args) { const c = arr(cl); if ((c[0] instanceof Sym && c[0].name === 'else') || ev(c[0], e) !== false) { let r: V; for (const b of c.slice(1)) r = ev(b, e); return r; } }
    return undefined;
  }
  if (n === 'and') { let r: V = true; for (const a of args) { r = ev(a, e); if (r === false) return false; } return r; }
  if (n === 'define') {
    if (args[0] instanceof Pair) { const name = args[0].car as Sym; e.vars.set(name, proc(arr(args[0].cdr) as Sym[], args.slice(1), e)); return name; }
    e.vars.set(args[0] as Sym, ev(args[1], e)); return args[0];
  }
  if (n === 'lambda') return proc(arr(args[0]) as Sym[], args.slice(1), e);
  if (n === 'let' || n === 'let*') {
    const bs = arr(args[0]).map(b => arr(b));
    let e2: Env = {vars: new Map(), outer: e};
    if (n === 'let') { const vals = bs.map(b => ev(b[1], e)); bs.forEach((b, i) => e2.vars.set(b[0] as Sym, vals[i])); }
    else for (const b of bs) { const e3: Env = {vars: new Map(), outer: e2}; e3.vars.set(b[0] as Sym, ev(b[1], e2)); e2 = e3; }
    let r: V; for (const b of args.slice(1)) r = ev(b, e2); return r;
  }
  const f = ev(op, e), vals = args.map(a => ev(a, e));
  if (typeof f !== 'function') err('Bad procedure', f);
  return (f as Fn)(...vals);
};
const proc = (ps: Sym[], body: V[], e: Env): Fn => (...a: V[]) => {
  const e2: Env = {vars: new Map(ps.map((p, i) => [p, a[i]])), outer: e};
  let r: V; for (const b of body) r = ev(b, e2); return r;
};
/** Evaluates every expression in src in the global environment; returns the printed value of the last
    ('ERROR: …' on an error). Definitions persist, so call order matters only for redefinitions like f. */
export const run = (src: string): string => {
  const t = tokenize(src); let out = '';
  while (t.length) { try { out = show(ev(readTok(t))); } catch (e) { if (e instanceof SchemeError) out = 'ERROR: ' + e.message; else throw e; } }
  return out;
};
/** Evaluates and returns the value itself (for drawing trees of results). */
export const evalV = (src: string): V => { const t = tokenize(src); let v: V; while (t.length) v = ev(readTok(t)); return v; };

// Every definition from the outline, as printed in the source (Fig. 10.5 with '() for the empty list).
export const PRELUDE = {
  square: `(define (square x) (* x x))`,
  fact: `(define (fact n) (if (= n 0) 1 (* n (fact (- n 1)))))`,
  length: `(define (length x) (cond ((null? x) 0) (else (+ 1 (length (cdr x))))))`,
  rev: `(define (rev x z) (cond ((null? x) z) (else (rev (cdr x) (cons (car x) z)))))`,
  append: `(define (append x z) (cond ((null? x) z) (else (cons (car x) (append (cdr x) z)))))`,
  map: `(define (map f x) (cond ((null? x) '()) (else (cons (f (car x)) (map f (cdr x))))))`,
  removeIf: `(define (remove-if f x) (cond ((null? x) '()) ((f (car x)) (remove-if f (cdr x))) (else (cons (car x) (remove-if f (cdr x))))))`,
  reduce: `(define (reduce f x v) (cond ((null? x) v) (else (f (car x) (reduce f (cdr x) v)))))`,
  flatten: `(define (flatten x) (cond ((null? x) x) ((not (pair? x)) (list x)) (else (append (flatten (car x)) (flatten (cdr x))))))`,
  bind: `(define (bind key value env) (cons (list key value) env))`,
  bindAll: `(define (bind-all keys values env) (append (map list keys values) env))`,
  properSum: `(define (proper-sum x) (cond ((null? x) 0) ((null? (cdr x)) (car x)) (else (cons '+ x))))`,
  makeSum: `(define (make-sum x) (cons '+ x))`,
  makeProduct: `(define (make-product x) (cons '* x))`,
  proper: `(define (proper make-kind id x) (cond ((null? x) id) ((null? (cdr x)) (car x)) (else (make-kind x))))`,
  d: `(define (d x E) (cond ((constant? E) (diff-constant x E)) ((variable? E) (diff-variable x E)) ((sum? E) (diff-sum x E)) ((product? E) (diff-product x E)) (else (error "d: cannot parse" E))))`,
  constant: `(define constant? number?)`, diffConstant: `(define (diff-constant x E) 0)`,
  variable: `(define variable? symbol?)`, diffVariable: `(define (diff-variable x E) (if (equal? x E) 1 0))`,
  sumP: `(define (sum? E) (and (pair? E) (equal? '+ (car E))))`,
  args: `(define (args E) (cdr E))`,
  diffSum: `(define (diff-sum x E) (make-sum (map (lambda (expr) (d x expr)) (args E))))`,
  productP: `(define (product? E) (and (pair? E) (equal? '* (car E))))`,
  diffProduct: `(define (diff-product x E) (let* ((arg-list (args E)) (nargs (length arg-list))) (cond ((equal? 0 nargs) 0) ((equal? 1 nargs) (d x (car arg-list))) (else (diff-product-args x arg-list)))))`,
  diffProductArgs: `(define (diff-product-args x arg-list) (let* ((E1 (car arg-list)) (EP (make-product (cdr arg-list))) (DE1 (d x E1)) (DEP (d x EP)) (term1 (make-product (list DE1 EP))) (term2 (make-product (list E1 DEP)))) (make-sum (list term1 term2))))`,
  simplify: `(define (simplify E) (cond ((sum? E) (simplify-sum E)) ((product? E) (simplify-product E)) (else E)))`,
  simplifySum: `(define (simplify-sum E) (simpl sum? make-sum 0 E))`,
  simplifyProduct: `(define (simplify-product E) (simpl product? make-product 1 E))`,
  simpl: `(define (simpl op? make-op id E) (let* ((u (args E)) (v (map simplify u)) (w (flat op? v)) (x (remove-if (lambda (z) (equal? id z)) w)) (y (proper make-op id x))) y))`,
  flat: `(define (flat f x) (cond ((null? x) '()) ((not (pair? x)) (list x)) ((f (car x)) (append (flat f (args (car x))) (flat f (cdr x)))) (else (cons (car x) (flat f (cdr x))))))`,
};
// map stays the built-in, which also takes several lists (S3.3); PRELUDE.map is its one-list definition, for display
run(Object.entries(PRELUDE).filter(([k]) => k !== 'map').map(([, v]) => v).join('\n'));
run(`(define pi 3.14159)`);
/** Evaluates one expression and returns its printed value: scm("(map square '(1 2 3 4 5))") → '(1 4 9 16 25)'. */
export const scm = (src: string) => run(src);

// ================================================================ the list tree
export type TN = {id: string; path: string; kind: 'pair' | 'atom' | 'nil'; label: string; x: number; y: number; parent?: string; side?: 'a' | 'd'};
/** Lays out a value as the source draws lists: every pair is a dot; its car hangs down-left and its cdr
    continues down-right. x comes from the in-order position (car, pair, cdr), y from the depth.
    Node ids are paths from the root: '' is the root, 'a' its car, 'd' its cdr, 'da' the car of the cdr (= cadr). */
export const treeLayout = (v: V, dx = 46, dy = 56): {nodes: TN[]; w: number; h: number} => {
  const nodes: TN[] = []; let i = 0; let maxD = 0;
  const go = (x: V, path: string, depth: number, parent?: string, side?: 'a' | 'd') => {
    maxD = Math.max(maxD, depth);
    if (x instanceof Pair) {
      go(x.car, path + 'a', depth + 1, path, 'a');
      nodes.push({id: path, path, kind: 'pair', label: '', x: i++ * dx, y: depth * dy, parent, side});
      go(x.cdr, path + 'd', depth + 1, path, 'd');
    } else nodes.push({id: path, path, kind: x === NIL ? 'nil' : 'atom', label: show(x), x: i++ * dx, y: depth * dy, parent, side});
  };
  go(v, '', 0);
  return {nodes, w: (i - 1) * dx, h: maxD * dy};
};
/** Converts a c…r name to a path: 'cadr' → 'da' (read right to left: first d, then a). */
export const cxrPath = (name: string) => name.slice(1, -1).split('').reverse().join('');
/** Draws a list tree at (x, y). show(id) gives each node's opacity (0..1); color(id) its colour.
    Leaves are labelled; () is drawn small and dim. */
export const ListTree: React.FC<{v: V; x: number; y: number; dx?: number; dy?: number; s?: number; show?: (id: string) => number; color?: (id: string) => string | undefined; dot?: number; lw?: number}> =
  ({v, x, y, dx = 46, dy = 56, s = 26, show = () => 1, color = () => undefined, dot = 7, lw = 3}) => {
    const {nodes} = treeLayout(v, dx, dy);
    const by = Object.fromEntries(nodes.map(n => [n.id, n]));
    return (
      <div style={{position: 'absolute', left: x, top: y}}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          {nodes.filter(n => n.parent !== undefined).map(n => {
            const p = by[n.parent!]; const o = Math.min(show(n.id), show(p.id));
            return <line key={'l' + n.id} x1={p.x} y1={p.y} x2={n.x} y2={n.y} stroke={color(n.id) || C.slate} strokeWidth={lw} opacity={o} strokeLinecap="round" />;
          })}
          {nodes.filter(n => n.kind === 'pair').map(n => <circle key={'c' + n.id} cx={n.x} cy={n.y} r={dot} fill={color(n.id) || C.text} opacity={show(n.id)} />)}
        </svg>
        {nodes.filter(n => n.kind !== 'pair').map(n => {
          const nil = n.kind === 'nil';
          return <div key={'t' + n.id} style={{position: 'absolute', left: n.x - 80, top: n.y + 2, width: 160, textAlign: 'center', fontFamily: MONO, fontSize: nil ? s * 0.72 : s, fontWeight: 700, color: color(n.id) || (nil ? NILC : SYM), opacity: show(n.id), whiteSpace: 'nowrap'}}>{n.label}</div>;
        })}
      </div>
    );
  };

// ================================================================ Scheme listings
const KW = /(?<![\w?!*-])(define|lambda|if|cond|else|let\*|let|quote|and)(?![\w?!*-])/g;
/** Colours one line of Scheme: keywords violet, numbers gold, comments green, parentheses by depth (if rainbow). */
const paint = (line: string, k: number, rainbow: boolean, depth0: number) => {
  const ci = line.indexOf(';');
  const code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
  const parts: React.ReactNode[] = []; let depth = depth0;
  const kwAt = new Map<number, number>(); let m: RegExpExecArray | null; KW.lastIndex = 0;
  while ((m = KW.exec(code))) kwAt.set(m.index, m[0].length);
  let buf = ''; const flush = (key: string) => { if (buf) { parts.push(<React.Fragment key={key}>{buf}</React.Fragment>); buf = ''; } };
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (kwAt.has(i)) { flush('b' + i); const L = kwAt.get(i)!; parts.push(<span key={'k' + i} style={{color: KWC, fontWeight: 700}}>{code.slice(i, i + L)}</span>); i += L - 1; continue; }
    if (rainbow && (ch === '(' || ch === ')')) {
      flush('b' + i); if (ch === ')') depth--;
      parts.push(<span key={'p' + i} style={{color: PAREN[((depth % PAREN.length) + PAREN.length) % PAREN.length], fontWeight: 700}}>{ch}</span>);
      if (ch === '(') depth++; continue;
    }
    if (ch === "'") { flush('b' + i); parts.push(<span key={'q' + i} style={{color: C.gold, fontWeight: 700}}>{ch}</span>); continue; }
    if (!rainbow) { if (ch === '(') depth++; if (ch === ')') depth--; }
    buf += ch;
  }
  flush('end');
  if (com) parts.push(<span key={k + 'c'} style={{color: rgba(C.green, 0.75), fontStyle: 'italic'}}>{com}</span>);
  return {parts, depth};
};
export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** A Scheme code card. Lines starting with '>' are interpreter replies: indented, in the reply colour, without the '>'.
    rainbow colours matching parentheses by depth. hl highlights lines a..b (1-based) from a cue. */
export const Listing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; code: string; hl?: LHL[]; o?: number; color?: string; rainbow?: boolean; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 26, title, code, hl = [], o = 1, color = C.slate, rainbow = false, style}) => {
    const S = useS();
    const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    let cur: LHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as LHL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    let depth = 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.78, fontWeight: 700, color: C.dim, padding: `${s * 0.34}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
        <div style={{padding: `${s * 0.5}px 0`}}>
          {lines.map((ln, i) => {
            const reply = ln.startsWith('>');
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.gold;
            let body: React.ReactNode;
            if (reply) body = ln.slice(1).trimStart();
            else { const r = paint(ln || ' ', i, rainbow, depth); depth = r.depth; body = r.parts; }
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: reply ? REPLY : C.text, fontStyle: reply ? 'italic' : undefined, opacity: ch ? (inHL ? 1 : 1 - 0.6 * p) : 1, padding: `0 ${s * 0.9}px 0 ${s * (reply ? 2.4 : 0.9)}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {body}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
/** The y of the middle of line i (1-based) of a Listing at y with size s. */
export const lineY = (y: number, s: number, i: number, title = false) => y + 2 + (title ? s * 0.78 * 1.2 + s * 0.68 + 1 : 0) + s * 0.5 + (i - 0.5) * s * 1.42;
export const charW = (s: number) => s * 0.6; // JetBrains Mono advance
/** One line of Scheme in mono with optional rainbow parentheses, no card. */
export const Code1: React.FC<{x: number; y: number; t: string; s?: number; rainbow?: boolean; c?: string; o?: number}> = ({x, y, t, s = 34, rainbow = true, c = C.text, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 600, color: c, whiteSpace: 'pre', opacity: o}}>{paint(t, 0, rainbow, 0).parts}</div>
);

// ================================================================ cons cells (S6)
/** A cons cell as a two-compartment box: car on the left, cdr on the right. Returns its anchor points via cellPts. */
export const CW = 120, CH = 56;
export const ConsBox: React.FC<{x: number; y: number; c?: string; o?: number; grey?: boolean; mark?: string; count?: number; s?: number}> = ({x, y, c = CELL, o = 1, grey, mark, count, s = 1}) => {
  const col = grey ? '#59617e' : c;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: CW * s, height: CH * s, opacity: o, display: 'flex', boxSizing: 'border-box', border: `3px solid ${col}`, borderRadius: 8, background: mark ? rgba(mark, 0.35) : rgba(col, 0.14)}}>
      <div style={{flex: 1, borderRight: `3px solid ${col}`}} />
      <div style={{flex: 1}} />
      {count !== undefined ? <div style={{position: 'absolute', right: -16, top: -18, minWidth: 30, height: 30, borderRadius: 15, background: count === 0 ? C.red : C.panel2, border: `2px solid ${count === 0 ? C.red : C.slate}`, fontFamily: MONO, fontSize: 18, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{count}</div> : null}
    </div>
  );
};
/** Pointer origins (centres of the compartments) and edges of a ConsBox at (x, y). */
export const cellPts = (x: number, y: number, s = 1) => ({
  car: {x: x + CW * s * 0.25, y: y + CH * s / 2}, cdr: {x: x + CW * s * 0.75, y: y + CH * s / 2},
  left: {x, y: y + CH * s / 2}, top: {x: x + CW * s / 2, y}, bottom: {x: x + CW * s / 2, y: y + CH * s}, right: {x: x + CW * s, y: y + CH * s / 2},
});

// ================================================================ masking tape (S1)
/** A strip of masking tape with a name written on it in marker. */
export const Tape: React.FC<{x: number; y: number; t: string; rot?: number; o?: number; s?: number; peel?: number; style?: React.CSSProperties}> = ({x, y, t, rot = -3, o = 1, s = 32, peel = 0, style}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: 'left center', ...style}}>
    <div style={{position: 'relative', padding: `${s * 0.18}px ${s * 0.6}px`, background: 'linear-gradient(180deg,#e9dcb4,#d9c999)', color: '#26231b', fontFamily: '"Marker Felt","Comic Sans MS",' + FONT, fontSize: s, fontWeight: 800, whiteSpace: 'nowrap', boxShadow: '0 3px 8px rgba(0,0,0,0.35)', clipPath: 'polygon(0 6%, 3% 0, 7% 8%, 12% 1%, 100% 0, 97% 50%, 100% 100%, 8% 100%, 4% 93%, 0 100%, 2% 50%)', transform: `perspective(400px) rotateY(${peel * 60}deg)`, transformOrigin: 'left center'}}>{t}</div>
  </div>
);

// ================================================================ the ladybug
/** A ladybug seen from above, centred at (x, y), facing rot degrees (0 = up). */
export const Ladybug: React.FC<{x: number; y: number; rot?: number; s?: number; o?: number}> = ({x, y, rot = 0, s = 1, o = 1}) => (
  <svg width={60 * s} height={70 * s} viewBox="-30 -35 60 70" style={{position: 'absolute', left: x - 30 * s, top: y - 35 * s, overflow: 'visible', opacity: o, transform: `rotate(${rot}deg)`}}>
    <circle cx={0} cy={-22} r={9} fill="#1b1b1b" />
    <ellipse cx={0} cy={4} rx={20} ry={24} fill="#e5383b" stroke="#1b1b1b" strokeWidth={2.5} />
    <line x1={0} y1={-19} x2={0} y2={28} stroke="#1b1b1b" strokeWidth={2.5} />
    {[[-9, -4], [9, -4], [-11, 10], [11, 10], [-6, 20], [6, 20]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={3.6} fill="#1b1b1b" />)}
    <circle cx={-4} cy={-25} r={1.6} fill="#fff" /><circle cx={4} cy={-25} r={1.6} fill="#fff" />
  </svg>
);

// ================================================================ effects, tags
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x: number; y: number; t?: string}> = ({x, y, t = 'for example'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);

export {interpolate, CL, T};
