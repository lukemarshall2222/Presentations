// What Actually Runs: this video's own pieces. The recurring piano roll (what runs is a paper strip read left to
// right, one punched hole per call; ghost code is teal paint the piano can't read, contracts lilac pencil in the
// margin), the reading head, a small piano, marks, error cards, and the real listings (Creusot commit 4e12205).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In} from './kit';
import {Pane, Txt, Note, PL} from './pat';
type K = string | number;

export const PAPER = '#d9cfb4';
export const INK = '#2b2620';

export type Hole = {x: number; label: string; c?: string; o?: number; hot?: number};
export type Paint = {x: number; w: number; o?: number};
export type Pencil = {x: number; t: string; o?: number};

/** A strip of piano roll. Holes sit on the centre line, labels in ink under them; teal paint between holes is ghost
    code; lilac pencil in the top margin is a contract. reveal (0..1) unspools it from the left. */
export const Roll: React.FC<{x: number; y: number; w: number; h?: number; holes?: Hole[]; paint?: Paint[]; pencil?: Pencil[]; reveal?: number; o?: number; children?: React.ReactNode}> =
  ({x, y, w, h = 108, holes = [], paint = [], pencil = [], reveal = 1, o = 1, children}) => {
    const shown = Math.max(0, Math.min(1, reveal)) * w;
    if (reveal <= 0.01) return null;
    const cy = h * 0.5;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, color: C.text}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: shown, height: h, overflow: 'hidden', borderRadius: 6}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, background: `linear-gradient(180deg, #e3dac2, ${PAPER} 40%, #cfc4a6)`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>
            {/* sprocket edge and tracking rules */}
            {Array.from({length: Math.floor(w / 26)}, (_, i) => (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: 10 + i * 26, top: 5, width: 7, height: 7, borderRadius: 9, background: rgba(INK, 0.28)}} />
                <div style={{position: 'absolute', left: 10 + i * 26, top: h - 12, width: 7, height: 7, borderRadius: 9, background: rgba(INK, 0.28)}} />
              </React.Fragment>
            ))}
            <div style={{position: 'absolute', left: 0, top: cy, width: w, height: 1.5, background: rgba(INK, 0.16)}} />
            {paint.map((p, i) => (
              <div key={'p' + i} style={{position: 'absolute', left: p.x, top: h * 0.2, width: p.w, height: h * 0.6, borderRadius: 10, opacity: p.o ?? 1,
                background: `repeating-linear-gradient(105deg, ${rgba(C.teal, 0.85)} 0 9px, ${rgba(C.teal, 0.62)} 9px 15px)`}} />
            ))}
            {pencil.map((p, i) => (
              <div key={'n' + i} style={{position: 'absolute', left: p.x, top: 12, opacity: p.o ?? 1, fontFamily: MONO, fontSize: 17, fontStyle: 'italic', fontWeight: 700, color: '#7a5fd6', whiteSpace: 'nowrap', transform: 'rotate(-2deg)'}}>{p.t}</div>
            ))}
            {holes.map((hl, i) => (
              <div key={'h' + i} style={{position: 'absolute', left: hl.x - 30, top: cy - 17, width: 60, opacity: hl.o ?? 1}}>
                <div style={{width: 60, height: 30, borderRadius: 15, background: '#0d0f13', boxShadow: `inset 0 3px 6px rgba(0,0,0,0.8)${hl.hot ? `, 0 0 0 ${4 * hl.hot}px ${rgba(hl.c || C.green, 0.9)}` : ''}`}} />
                <div style={{position: 'absolute', left: -50, width: 160, top: 34, textAlign: 'center', fontFamily: MONO, fontSize: 19, fontWeight: 800, color: hl.c || INK, whiteSpace: 'nowrap'}}>{hl.label}</div>
              </div>
            ))}
          </div>
        </div>
        {/* the rolled-up end */}
        {reveal < 1 ? <div style={{position: 'absolute', left: shown - 10, top: -6, width: 22, height: h + 12, borderRadius: 11, background: `linear-gradient(90deg, #b9ad8e, #e6dec8, #b9ad8e)`, boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}} /> : null}
        {children}
      </div>
    );
  };

/** The reading head: a gold bar across one or more rolls, at x (absolute). */
export const Head: React.FC<{x: number; y: number; h: number; o?: number}> = ({x, y, h, o = 1}) => (
  <div style={{position: 'absolute', left: x - 4, top: y, width: 8, height: h, opacity: o, color: C.text}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 8, height: h, borderRadius: 4, background: rgba(C.gold, 0.9), boxShadow: `0 0 14px ${rgba(C.gold, 0.6)}`}} />
    <div style={{position: 'absolute', left: -10, top: -18, width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: `18px solid ${C.gold}`}} />
  </div>
);

/** A small upright piano. press: keys (0..13) shown pressed. */
export const Piano: React.FC<{x: number; y: number; s?: number; press?: number[]; label?: string; o?: number}> = ({x, y, s = 1, press = [], label, o = 1}) => {
  const W = 210, KW = 15;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W * s, opacity: o, color: C.text}}>
      <svg width={W * s} height={170 * s} viewBox={`0 0 ${W} 170`}>
        <rect x={6} y={4} width={W - 12} height={74} rx={10} fill="#3b2a22" stroke="#6b4c3a" strokeWidth={3} />
        <rect x={40} y={18} width={W - 80} height={34} rx={6} fill="#22170f" stroke="#8a6a50" strokeWidth={2} />
        <rect x={0} y={78} width={W} height={16} rx={4} fill="#4a352a" />
        {Array.from({length: 13}, (_, i) => (
          <rect key={i} x={2 + i * KW + 4} y={94} width={KW - 1.5} height={52} rx={2} fill={press.includes(i) ? C.gold : '#efe9dc'} stroke="#8d8577" strokeWidth={1} />
        ))}
        {[0, 1, 3, 4, 5, 7, 8, 10, 11].map(i => (
          <rect key={'b' + i} x={6 + i * KW + KW * 0.65} y={94} width={KW * 0.62} height={30} rx={1.5} fill="#15120f" />
        ))}
        <rect x={10} y={146} width={14} height={22} fill="#3b2a22" /><rect x={W - 24} y={146} width={14} height={22} fill="#3b2a22" />
      </svg>
      {label ? <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 24 * Math.max(1, s * 0.9), fontWeight: 800, color: C.text, marginTop: 4}}>{label}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- marks
export const Tick: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M15 27 L23 35 L38 18" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.red}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M17 17 L35 35 M35 17 L17 35" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" /></svg>
);
export const Verdict: React.FC<{ok: boolean; text: string; s?: number}> = ({ok, text, s = 28}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, color: C.text}}>
    {ok ? <Tick size={s * 1.6} /> : <Cross size={s * 1.6} />}
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: ok ? C.green : C.red, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);

/** A compiler-output pane with its source named underneath. */
export const Err: React.FC<{x: number; y: number; w: number; lines: (string | {t: string; c?: string})[]; file?: string; at?: K; d?: number; s?: number; out?: K; title?: string; warn?: boolean}> = ({x, y, w, lines, file, at = 0, d = 0, s = 22, out, title = 'cargo creusot', warn}) => {
  const rows = lines.map(l => (typeof l === 'string' ? {t: l, c: l.startsWith('error') ? C.red : l.startsWith('warning') ? C.amber : C.dim} : l));
  const h = Math.round(s * 1.5) + rows.length * s * 1.45 + s * 0.9 + 6;
  return (
    <>
      <Pane x={x} y={y} w={w} title={title} term at={at} d={d} s={s} out={out} border={rgba(warn ? C.amber : C.red, 0.7)}>
        <Txt s={s} lines={rows} />
      </Pane>
      {file ? <In at={at} d={d + 6} out={out} x={x + 4} y={y + h + 10} from="fade"><div style={{fontFamily: MONO, fontSize: 19, color: C.dim, whiteSpace: 'nowrap'}}>{file}</div></In> : null}
    </>
  );
};

/** A small rounded label with a bordered box (stations, chips). */
export const Box: React.FC<{c?: string; s?: number; mono?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({c = C.teal, s = 24, mono, children, style}) => (
  <div style={{display: 'inline-block', padding: `${s * 0.3}px ${s * 0.65}px`, borderRadius: 10, border: `2.5px solid ${c}`, background: rgba(c, 0.14), fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));

// ---------------------------------------------------------------- real listings (commit 4e12205)
const L = (ts: string[], spec: number[] = []): PL[] => ts.map((t, i) => ({t, spec: spec.includes(i)}));

/** The worked example: the original h, f, g. */
export const H_ORIG = L(['fn h(x: A) {', '    g(f(x))', '}']);
/** The verified h2. */
export const H2 = L(['#[erasure(h)]', '#[requires(...)]', '#[ensures(...)]', 'fn h2(x: A) {', '    let (y, i) = f2(x);', '    ghost!(...);', '    g2(y, i)', '}'], [1, 2]);
export const F2 = L(['#[erasure(f)]', 'fn f2(x: A) -> (B, Ghost<I>) { /* ... */ }']);
export const G2 = L(['#[erasure(g)]', 'fn g2(y: B, i: Ghost<I>) { /* ... */ }']);

/** tests/should_succeed/specification/erasure.rs */
export const FOO = L(['fn foo(x: i32) -> i32 {', '    x', '}']);
export const FOO2 = L(['#[erasure(foo)]', 'fn foo2(x: i32, _: Ghost<Int>) -> i32 {', '    x', '}']);
export const QUUX2_OK = L(['#[erasure(<i32 as Quux>::quux)]', 'fn quux2(x: &i32, y: Ghost<Int>) -> Ghost<Int> {', '    let _ = foo2(*x, y);', '    ghost! { 0int }', '}']);
export const TEST_FOO = L([
  'pub fn test_foo(x: i32) -> i32 {',
  '    let a = foo(x);',
  '    let b = foo(a);',
  '    let c = baz::<42>();',
  '    let mut p = (0i32, 1i32);',
  '    p.1 = p.0;',
  '    p.0 += p.1;',
  '    p.0.quux();',
  '    if -10 < a && a < 10 && -10 < b && b < 10 { a + b } else { c }',
  '}',
]);
export const TEST_FOO2 = L([
  '#[erasure(test_foo)]',
  'pub fn test_foo2(x: i32, y: Ghost<Int>) -> i32 {',
  '    let a = foo(x);',
  '    let b = foo2(a, y);',
  '    let c = baz::<42>();',
  '    let mut p = (0i32, 1i32);',
  '    p.1 = p.0;',
  '    p.0 += p.1;',
  '    quux2(&p.0, y);',
  '    if -10 < a && a < 10 && -10 < b && b < 10 { a + b } else { c }',
  '}',
]);

/** tests/should_fail/bad_erasure.rs */
export const ADD = L(['pub fn add(x: usize, y: usize) -> usize {', '    x + y', '}']);
export const ADD2 = L(['#[erasure(add)]', 'pub fn add2(x: usize, y: usize) -> usize {', '    x + x', '}']);
export const QUUX_BAD = L(['pub trait Quux {', '    fn quux();', '}', '#[erasure(T::quux)]', 'pub fn quux2<T: Quux>() {}']);
export const P = L(['pub fn p() -> P {', '    P { a: q(), b: q() }', '}']);
export const P2 = L(['// Wrong if `q` returns different values.', '#[erasure(p)]', 'pub fn p2() -> P {', '    P { b: q(), a: q() }', '}']);

/** creusot-std/src/std/ptr.rs */
export const FROM_BOX = L([
  '#[trusted]',
  '#[erasure(Box::<T>::into_raw)]',
  'pub fn from_box(val: Box<T>) -> (*mut T, Ghost<Perm<*const T>>) {',
  '    (Box::into_raw(val), Ghost::conjure())',
  '}',
]);

/** creusot-std/src/ghost.rs */
export const BORROW = L([
  'impl<T: ?Sized> Ghost<T> {',
  '    #[trusted]',
  '    #[erasure(_)]',
  '    #[check(ghost)]',
  '    #[ensures(**result == **self)]',
  '    pub fn borrow(&self) -> Ghost<&T> {',
  '        Ghost::conjure()',
  '    }',
  '}',
], [4]);
export const CONJURE = L(['#[trusted]', '#[erasure(_)]', '#[check(ghost)]', '#[requires(false)]', 'pub fn conjure() -> Self {', '    Ghost(PhantomData)', '}'], [3]);

/** creusot-std/src/std/option.rs (extern_spec! block, elided) */
export const IS_SOME = L([
  'extern_spec! {',
  '    // ...',
  '    impl<T> Option<T> {',
  '        #[check(ghost)]',
  '        #[erasure]',
  '        #[ensures(result == (*self != None))]',
  '        fn is_some(&self) -> bool { /* ... */ }',
], [5]);
/** creusot-std/src/macros.rs (doc examples) */
export const PRIVATE = L(['#[erasure(private crate_name::full::path::to::f2)]', 'fn g2(y: bool) { /* ... */ }']);
export const ERASE = L(['erase! {', '    fn spec::Queue::<T>::new => nospec::Queue::<T>::new;', '}']);
/** The nested-function example. */
export const NEST_F = L(['fn f() {', '  fn inside_f() {}', '  inside_f()', '}']);
export const NEST_G = L(['#[erasure(f)]', 'fn g() {', '  fn inside_f() {}', '  inside_f()', '}']);
