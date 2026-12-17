// This video's own pieces: the two floors (the program's ground floor and the ghost heap above it, in mist),
// pale ghost boxes, error cards, and all the code on screen (real, from the Creusot clone; invented
// examples are labelled "for example" where they are used).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T} from './kit';
import {L} from './base';
type K = string | number;

// ---------------------------------------------------------------- colours
/** Ghost things are drawn in a pale two-tone: light ice and a cool slate. */
export const G = {light: '#d9e8ff', mid: '#9fb4d6', dark: '#4a5a75', mist: '#c9d6ea'};

// ---------------------------------------------------------------- the upper floor (the ghost heap)
/** A band of the frame given over to the ghost heap: a pale floor line with drifting mist above it. */
export const MistFloor: React.FC<{x: number; y: number; w: number; h: number; o?: number; thick?: number; label?: boolean; children?: React.ReactNode}> =
  ({x, y, w, h, o = 1, thick = 0.5, label = true, children}) => {
    const S = useS();
    const drift = Math.sin(S.f / 40) * 18;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: `linear-gradient(180deg, ${rgba(G.mist, 0.05)}, ${rgba(G.mist, 0.1)})`, border: `1.5px dashed ${rgba(G.mid, 0.45)}`}} />
        {/* mist: two soft radial clouds that drift slowly */}
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', pointerEvents: 'none'}}>
          <div style={{position: 'absolute', left: -80 + drift, top: h * 0.15, width: w * 0.7, height: h * 0.8, background: `radial-gradient(ellipse at center, ${rgba(G.mist, 0.16 * thick * 2)}, transparent 70%)`}} />
          <div style={{position: 'absolute', left: w * 0.4 - drift, top: -h * 0.1, width: w * 0.7, height: h * 0.9, background: `radial-gradient(ellipse at center, ${rgba(G.mist, 0.13 * thick * 2)}, transparent 70%)`}} />
        </div>
        {/* the floor line */}
        <div style={{position: 'absolute', left: 0, top: h - 4, width: w, height: 4, borderRadius: 2, background: rgba(G.mid, 0.7)}} />
        {label ? <div style={{position: 'absolute', right: 18, top: 12, fontFamily: FONT, fontSize: 22, fontWeight: 700, letterSpacing: 2, color: G.mid, textTransform: 'uppercase'}}>ghost heap</div> : null}
        {children}
      </div>
    );
  };

/** The program's ground floor: a solid track line with a small label. */
export const Ground: React.FC<{x: number; y: number; w: number; o?: number; label?: string}> = ({x, y, w, o = 1, label = 'program'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    <div style={{height: 6, borderRadius: 3, background: C.line}} />
    <div style={{marginTop: 8, fontFamily: FONT, fontSize: 22, fontWeight: 700, letterSpacing: 2, color: C.dim, textTransform: 'uppercase'}}>{label}</div>
  </div>
);

/** A pale ghost box: a value in the ghost heap. */
export const GhostBox: React.FC<{w?: number; h?: number; label?: React.ReactNode; sub?: React.ReactNode; s?: number}> = ({w = 150, h = 100, label, sub, s = 40}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 16, background: rgba(G.light, 0.14), border: `2.5px solid ${rgba(G.light, 0.8)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 26px ${rgba(G.light, 0.18)}`}}>
    <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: G.light, lineHeight: 1.1}}>{label}</div>
    {sub ? <div style={{fontFamily: MONO, fontSize: s * 0.5, color: G.mid, marginTop: 4}}>{sub}</div> : null}
  </div>
);

/** A solid box on the ground floor: a real value. */
export const RealBox: React.FC<{w?: number; h?: number; label?: React.ReactNode; sub?: React.ReactNode; s?: number; c?: string}> = ({w = 150, h = 100, label, sub, s = 40, c = C.blue}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 16, background: C.panel2, border: `2.5px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 30px rgba(0,0,0,0.4)'}}>
    <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, lineHeight: 1.1}}>{label}</div>
    {sub ? <div style={{fontFamily: MONO, fontSize: s * 0.5, color: C.dim, marginTop: 4}}>{sub}</div> : null}
  </div>
);

/** A small mono tag, like an attribute clipped to a card. */
export const Tag: React.FC<{c?: string; s?: number; children?: React.ReactNode}> = ({c = G.light, s = 22, children}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, padding: '4px 12px', borderRadius: 8, border: `2px solid ${rgba(c, 0.75)}`, background: rgba(c, 0.1), whiteSpace: 'nowrap'}}>{children}</span>
);

/** A compiler error card: lines in mono, the first in red. */
export const ErrCard: React.FC<{lines: string[]; s?: number; w?: number}> = ({lines, s = 22, w}) => (
  <div style={{width: w, boxSizing: 'border-box', padding: '14px 20px', borderRadius: 12, background: '#0f1115', border: `2px solid ${rgba(C.red, 0.85)}`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)'}}>
    <div style={{fontFamily: MONO, fontSize: s * 0.7, color: C.dim, marginBottom: 6}}>● ● ● cargo creusot</div>
    {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, color: i === 0 ? C.red : C.text, whiteSpace: 'pre'}}>{l}</div>)}
  </div>
);

/** A struck-through wrong name, with the right one beside it. */
export const Struck: React.FC<{bad: string; good: string; s?: number}> = ({bad, good, s = 30}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, whiteSpace: 'nowrap'}}>
    <span style={{fontFamily: MONO, fontSize: s, color: C.red, textDecoration: 'line-through', textDecorationThickness: 3}}>{bad}</span>
    <span style={{fontFamily: FONT, fontSize: s * 0.8, color: C.dim}}>→</span>
    <span style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.green}}>{good}</span>
  </div>
);

// ---------------------------------------------------------------- code (real unless labelled)
/** The first ghost example (the docs' own). */
export const EX1 = L([
  'let mut g = ghost!(50);',
  'ghost! {',
  '    *g *= 2;',
  '};',
  'proof_assert!(g@ == 100);',
]);
/** creusot-std-proc/src/dummy.rs: what ghost! becomes in a normal build. */
export const EXPAND = L([
  'if false {',
  '    ::creusot_std::ghost::Ghost::new({ #body })',
  '} else {',
  '    ::creusot_std::ghost::Ghost::conjure()',
  '}',
]);
/** The docs' ghost-function example. */
export const ADD_ONE = L([
  '#[check(ghost)]',
  '#[requires(*g < i32::MAX)]',
  '#[ensures((^g)@ == (*g)@ + 1)]',
  'fn add_one(g: &mut i32) {',
  '    *g += 1;',
  '}',
  '',
  'let mut g = ghost!(41);',
  'ghost! {',
  '    add_one(&mut *g);',
  '};',
  'proof_assert!(g@ == 42);',
]);
/** tests/should_fail/ghost/non_ghost.rs */
export const NON_GHOST = L([
  '#[check(terminates)]',
  'fn terminating() {}',
  '',
  'pub fn calls_terminating() {',
  '    ghost! {',
  '        terminating();',
  '    };',
  '}',
]);
export const NON_GHOST_ERR = ['error: called non-ghost function `terminating` in ghost context', ' --> non_ghost.rs:9:9'];
/** For example: a program with three ghost lines (2, 5, 7). */
export const PROG = L([
  'let mut total = 0;',
  'let count = ghost!(0int);',
  'for x in [3, 4, 5] {',
  '    total += x;',
  '    ghost! { *count += 1int; };',
  '}',
  'let note = ghost!(total);',
  'println!("{total}");',
]);
export const PROG_GHOST = [2, 5, 7];
/** tests/should_fail/ghost/capture_non_copy_data.rs */
export const CAPTURE = L([
  'pub fn capture_non_copy_data(v: Vec<i32>) {',
  '    ghost!(v);',
  '}',
]);
export const CAPTURE_ERR = ['error: cannot move a non-ghost variable into a `ghost!` block', ' --> capture_non_copy_data.rs:5:12', 'note: variable defined here is not copy'];
/** tests/should_fail/ghost/mutate_in_program.rs */
export const MUTATE = L([
  'pub fn mutate_ghost_in_program() {',
  '    let mut g = ghost!(2);',
  '    *g = 3;',
  '}',
]);
export const MUTATE_ERR = ['error: dereference of a ghost variable in program context', ' --> mutate_in_program.rs:6:5'];
export const MORE_ERR = [
  'error: cannot create a ghost variable in program context',
  'error: trying to access the contents of a ghost variable in program context',
];
/** For example: ordinary code may hold and pass a ghost value. */
export const PASS = L([
  'fn keep(g: Ghost<i32>) -> Ghost<i32> {',
  '    g',
  '}',
]);
/** creusot-std/src/cell/pcell.rs (signatures). */
export const PCELL = L([
  'pub fn new(value: T) -> (Self, Ghost<Perm<PCell<T>>>)',
  "pub unsafe fn borrow<'a>(&'a self, perm: Ghost<&'a Perm<PCell<T>>>) -> &'a T",
  'pub unsafe fn set(&self, perm: Ghost<&mut Perm<PCell<T>>>, val: T)',
]);
/** creusot-std/src/std/vec.rs: Vec::push's spec. */
export const VEC_PUSH = L([
  '#[check(terminates)] // can OOM',
  '#[ensures((^self)@ == self@.snoc(v))]',
  'fn push(&mut self, v: T);',
]);
/** tests/should_succeed/ghost/ghost_vec.rs (excerpt). */
export const GHOST_VEC = L([
  'let mut v = Seq::new();',
  'ghost! {',
  '    v.push_back(21);',
  '    …',
  '    v.push_back(10);',
  '    v.push_back(30);',
  '    let len = v.len();',
  '    proof_assert!(len == 3);',
  '    …',
  '};',
]);
/** tests/should_succeed/ghost/integers.rs */
export const INTEGERS = L([
  'let x = ghost!(1int);',
  'ghost! {',
  '    let y = 2int;',
  '    let z = *x + y;',
  '    let w = z * 3int;',
  '    proof_assert!(w == 9);',
  '};',
]);
/** tests/should_succeed/ghost/loop_in_ghost.rs */
export const LOOP = L([
  'ghost! {',
  '    let mut y = 0;',
  '    let mut i = x;',
  '    #[variant(i)]',
  '    #[invariant(y@ + i@ == x@)]',
  '    while i > 0 {',
  '        i -= 1;',
  '        y += 1;',
  '    }',
  '    y',
  '}',
]);
export {T, In};
export type {K};
