// This video's own pieces: the shadow theatre (a value backstage, a paper screen, the @ lamp, the shadow
// that is its view, and the callers who only ever see the screen), plus the code quoted on screen.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {L} from './base';

export const PAPER = '#ece2c8', PAPER2 = '#d9cdb0', INK = '#1d1b18', WOOD = '#6b4a30';

/** A paper screen hanging from a rod. drop 0..1 rolls it down; lit 0..1 warms its centre (the lamp is on).
    Children are placed in the paper's own coordinates. */
export const Screen: React.FC<{x: number; y: number; w: number; h: number; drop?: number; lit?: number; label?: string; faint?: number; children?: React.ReactNode}> =
  ({x, y, w, h, drop = 1, lit = 0, label, faint = 0, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 22, opacity: 1 - faint}}>
      <div style={{position: 'absolute', left: -14, top: 0, width: w + 28, height: 16, borderRadius: 8, background: `linear-gradient(180deg, #8a6444, ${WOOD})`, boxShadow: '0 6px 14px rgba(0,0,0,0.45)'}} />
      <div style={{position: 'absolute', left: 0, top: 12, width: w, height: h * drop, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, background: `radial-gradient(ellipse at 50% 48%, ${rgba('#fff4d6', 0.55 * lit)}, transparent 70%), linear-gradient(180deg, ${PAPER}, ${PAPER2})`}}>
          {children}
        </div>
      </div>
      {label ? <div style={{position: 'absolute', left: 0, top: h + 30, width: w, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: drop}}>{label}</div> : null}
    </div>
  );

/** A soft-edged shadow block on the screen. */
export const Shade: React.FC<{x: number; y: number; w: number; h: number; r?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, r = 10, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, background: rgba(INK, 0.9 * o), boxShadow: `0 0 10px 3px ${rgba(INK, 0.35 * o)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: h * 0.42, color: rgba(PAPER, 0.85 * o)}}>{children}</div>
);

/** A row of shadow squares (a sequence), left to right, optional labels inside. */
export const ShadeRow: React.FC<{x: number; y: number; n: number; s?: number; gap?: number; labels?: string[]; o?: number; last?: number}> = ({x, y, n, s = 90, gap = 22, labels = [], o = 1, last = 1}) => (
  <>{Array.from({length: n}, (_, i) => <Shade key={i} x={x + i * (s + gap)} y={y} w={s} h={s} o={o * (i === n - 1 ? last : 1)}>{labels[i] ?? ''}</Shade>)}</>
);

/** Text written as a shadow on the screen (ink, slightly soft). */
export const ShadeText: React.FC<{x: number; y: number; w?: number; s?: number; center?: boolean; mono?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, w, s = 48, center, mono, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 800, color: rgba(INK, 0.92 * o), textShadow: `0 0 6px ${rgba(INK, 0.45 * o)}`, lineHeight: 1.1, whiteSpace: 'nowrap'}}>{children}</div>
);

/** The @ lamp: a small lamp with a shade and an @ on its base; on 0..1 lights the bulb and a glow. */
export const Lamp: React.FC<{x: number; y: number; on?: number; s?: number}> = ({x, y, on = 0, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 120 * s, height: 150 * s}}>
    <div style={{position: 'absolute', left: -60 * s, top: -50 * s, width: 240 * s, height: 220 * s, borderRadius: '50%', background: `radial-gradient(circle, ${rgba('#ffd98a', 0.55 * on)}, transparent 65%)`}} />
    <svg width={120 * s} height={150 * s} viewBox="0 0 120 150" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d="M28,10 L92,10 L108,62 L12,62 Z" fill="#3d4250" stroke="#5a6070" strokeWidth={3} />
      <circle cx={60} cy={70} r={16} fill={on > 0.05 ? `rgba(255,217,138,${0.35 + 0.65 * on})` : '#4a4f5c'} />
      <rect x={56} y={84} width={8} height={40} fill="#4a4f5c" />
      <rect x={22} y={122} width={76} height={20} rx={8} fill="#3d4250" stroke="#5a6070" strokeWidth={3} />
      <text x={60} y={138} textAnchor="middle" fill={on > 0.05 ? C.gold : C.dim} fontFamily={MONO} fontWeight={700} fontSize={18}>@</text>
    </svg>
  </div>
);

/** The dark backstage area, labelled. */
export const Backstage: React.FC<{x: number; y: number; w: number; h: number; o?: number; label?: string; children?: React.ReactNode}> = ({x, y, w, h, o = 1, label = 'backstage', children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #121419, #0d0f13)', border: `2px dashed ${rgba(C.dim, 0.35)}`}} />
    <div style={{position: 'absolute', left: 18, top: 12, fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: rgba(C.dim, 0.8)}}>{label}</div>
    {children}
  </div>
);

/** The callers: a row of head-and-shoulders silhouettes in front of the screen. */
export const Audience: React.FC<{x: number; y: number; n?: number; w?: number; o?: number; label?: string}> = ({x, y, n = 5, w = 600, o = 1, label = 'callers'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 90, opacity: o}}>
    <svg width={w} height={80} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: n}, (_, i) => {
        const cx = (w / n) * (i + 0.5);
        return <g key={i} fill="#2b303b"><circle cx={cx} cy={26} r={17} /><path d={`M${cx - 34},80 Q${cx - 30},44 ${cx},44 Q${cx + 30},44 ${cx + 34},80 Z`} /></g>;
      })}
    </svg>
    <div style={{position: 'absolute', left: 0, top: 80, width: w, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: rgba(C.dim, 0.8)}}>{label}</div>
  </div>
);

/** A value tile backstage (a real Rust value, not its shadow). */
export const Val: React.FC<{x: number; y: number; v: string; s?: number; c?: string}> = ({x, y, v, s = 80, c = C.blue}) => (
  <div style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: 12, background: rgba(c, 0.18), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s * 0.42, color: C.text}}>{v}</div>
);

/** Small mono label. */
export const Lbl: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; center?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, s = 24, c = C.dim, w, center, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', opacity: o}}>{children}</div>
);

/** Fades a block in on a cue (no movement), for things that appear on a fixed layout. */
export const useFade = () => {
  const S = useS();
  return (k: string | number, d = 0, dur = 12) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
};

// ---------------------------------------------------------------- code on screen
// Invented for the video (labelled "for example").
export const STACK = L([
  'pub struct Stack<T> {',
  '    items: Vec<T>,',
  '}',
]);
export const STACK_VIEW = L([
  'impl<T> View for Stack<T> {',
  '    type ViewTy = Seq<T>;',
  '    #[logic]',
  '    fn view(self) -> Seq<T> { self.items@ }',
  '}',
]);
export const NEW_C = L(['#[ensures(result@ == Seq::empty())]', 'pub fn new() -> Self']);
export const PUSH_C = L(['#[ensures((^self)@ == self@.snoc(x))]', 'pub fn push(&mut self, x: T)']);
export const VIEW_SIG = L(['#[logic]', 'fn view(self) -> Seq<T>']);
export const CLIENT = L(['let mut s = Stack::new();', 's.push(5);']);

// creusot-std/src/model.rs (the trait, without its intrinsic attribute)
export const VIEW_TRAIT = L([
  'pub trait View {',
  '    type ViewTy;',
  '    #[logic]',
  '    fn view(self) -> Self::ViewTy;',
  '}',
]);

// The pair example, with its constructor corrected to brace syntax.
export const MYPAIR = L([
  'struct MyPair<T, U> {',
  '    fst: T,',
  '    snd: U,',
  '}',
  'impl<T, U> View for MyPair<T, U> {',
  '    type ViewTy = (T, U);',
  '    #[logic(open)]',
  '    fn view(self) -> Self::ViewTy {',
  '        (self.fst, self.snd)',
  '    }',
  '}',
  '#[ensures(result@ == (a, b))]',
  'fn my_pair<T, U>(a: T, b: U) -> MyPair<T, U> {',
  '    MyPair { fst: a, snd: b }',
  '}',
]);

// creusot-std/src/std/vec.rs
export const VEC_PUSH = L(['#[ensures((^self)@ == self@.snoc(v))]', 'fn push(&mut self, v: T);']);

// tests/should_succeed/mapping_test.rs
export const MAPPING = L([
  'struct T {',
  '    pub a: i32,',
  '}',
  'impl View for T {',
  '    type ViewTy = Mapping<Int, Int>;',
  '    #[trusted]',
  '    #[logic(opaque)]',
  '    #[ensures(',
  '        forall<i>',
  '            result[i] == (if 0 <= i && i < self.a@ { 1 } else { 0 }))]',
  '    fn view(self) -> Self::ViewTy {',
  '        dead',
  '    }',
  '}',
]);
export const MAP_INCR = L(['#[ensures( (^t)@ == t@.set((*t).a@,1) )]', 'fn incr(t: &mut T) {']);

// creusot-std/src/std/cmp.rs and std/slice.rs
export const EQ_SPEC = L([
  'trait PartialEq<Rhs: ?Sized + DeepModel<DeepModelTy = Self::DeepModelTy>>: DeepModel {',
  '    #[ensures(result == (self.deep_model() == rhs.deep_model()))]',
  '    fn eq(&self, rhs: &Rhs) -> bool;',
]);
export const BS_SPEC = L([
  '#[requires(self.deep_model().sorted())]',
  '#[ensures(forall<i:usize> result == Ok(i) ==>',
  '    i@ < self@.len() && (*self).deep_model()[i@] == x.deep_model())]',
  'fn binary_search(&self, x: &T) -> Result<usize, usize>',
]);

// creusot-std/src/model.rs (the DeepModel derive's documentation)
export const POINT = L([
  '#[derive(Copy, Clone, Eq, PartialEq, Ord, PartialOrd, DeepModel)]',
  '#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]',
  'pub struct Point {',
  '    pub x: i32,',
  '    pub y: i32,',
  '}',
]);

// tests/should_succeed/traits/18_trait_laws.rs
export const LAWS = L([
  '// Hack: return type must be sized for `a.op(b) == b.op(a)` to typecheck',
  '#[logic]',
  "fn op(self, _: Self) -> &'static Self;",
]);
