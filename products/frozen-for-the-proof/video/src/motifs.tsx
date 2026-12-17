// This video's own pieces: the amber drop (a snapshot: a value sealed in resin, kept beside the code and
// never in the program), value tiles, the insertion sort's swaps, and the code quoted on screen.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {L} from './base';

export const AMBER = '#e9a23b', AMBER_D = '#b2621a', RESIN_INK = '#3a2208';

/** A drop of amber resin. set 0..1 hardens it (fill and gloss come up); children sit in its centre.
    The glossy rim is drawn in CSS here; the one bevelAlpha drop is in slide 2-1. */
export const Drop: React.FC<{x: number; y: number; w: number; h: number; set?: number; o?: number; label?: React.ReactNode; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w, h, set = 1, o = 1, label, children, style}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
      <DropBody w={w} h={h} set={set}>{children}</DropBody>
      {label ? <div style={{position: 'absolute', left: -40, right: -40, top: h + 12, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap'}}>{label}</div> : null}
    </div>
  );

export const DROP_RADIUS = '47% 53% 50% 50% / 56% 54% 46% 44%';
/** The drop's body alone, in its own box (used inside effect wrappers). */
export const DropBody: React.FC<{w: number; h: number; set?: number; gloss?: boolean; children?: React.ReactNode}> = ({w, h, set = 1, gloss = true, children}) => (
  <div style={{position: 'relative', width: w, height: h}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: DROP_RADIUS,
      background: `radial-gradient(ellipse at 34% 28%, ${rgba('#fff0c8', 0.55 * set + 0.1)}, ${rgba(AMBER, 0.35 + 0.57 * set)} 46%, ${rgba(AMBER_D, 0.4 + 0.55 * set)})`,
      border: `2px solid ${rgba('#ffd28a', 0.35 + 0.35 * set)}`,
      boxShadow: `0 18px 40px rgba(0,0,0,${0.25 + 0.3 * set}), inset 0 -14px 26px ${rgba('#7a3e08', 0.45 * set)}`}} />
    {gloss ? <div style={{position: 'absolute', left: w * 0.16, top: h * 0.1, width: w * 0.3, height: h * 0.16, borderRadius: '50%', background: `radial-gradient(ellipse, ${rgba('#ffffff', 0.55 * set)}, transparent 70%)`}} /> : null}
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: RESIN_INK}}>{children}</div>
  </div>
);

/** A value tile. amber: drawn as if seen through resin. */
export const Tile: React.FC<{v: string; s?: number; amber?: boolean; c?: string; o?: number; style?: React.CSSProperties}> = ({v, s = 70, amber, c, o = 1, style}) => (
  <div style={{width: s, height: s, boxSizing: 'border-box', borderRadius: s * 0.16, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: MONO, fontWeight: 800, fontSize: s * 0.46, opacity: o,
    color: amber ? RESIN_INK : C.text,
    background: amber ? rgba('#fff1d2', 0.32) : '#1b1f27',
    border: `2.5px solid ${amber ? rgba('#5a3208', 0.55) : c || C.blue}`, ...style}}>{v}</div>
);

/** A row of tiles at fixed spacing, inline. */
export const TileRow: React.FC<{vs: string[]; s?: number; gap?: number; amber?: boolean; c?: string}> = ({vs, s = 70, gap = 14, amber, c}) => (
  <div style={{display: 'flex', gap}}>{vs.map((v, i) => <Tile key={i} v={v} s={s} amber={amber} c={c} />)}</div>
);

/** Small caption in the sans face. */
export const Note: React.FC<{x: number; y: number; w?: number; s?: number; c?: string; center?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, w, s = 24, c = C.dim, center, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, opacity: o, lineHeight: 1.3}}>{children}</div>
);

// ---------------------------------------------------------------- the insertion sort's swaps
// [5, 2, 4, 1] sorted by the real loop: five adjacent swaps.
export const START = [5, 2, 4, 1];
const SWAPS: [number, number][] = [[0, 1], [1, 2], [2, 3], [1, 2], [0, 1]];
/** The array after k swaps. */
export const after = (k: number) => {
  const a = [...START];
  for (let i = 0; i < Math.min(k, SWAPS.length); i++) { const [p, q] = SWAPS[i]; [a[p], a[q]] = [a[q], a[p]]; }
  return a;
};
export const NSWAPS = SWAPS.length;
/** Slot (0..3) of value v at continuous swap progress t (0..5), with a smooth hop between steps. */
export const slotOf = (v: number, t: number) => {
  const k = Math.max(0, Math.min(NSWAPS, Math.floor(t))), f = Math.max(0, Math.min(1, t - k));
  const a = after(k).indexOf(v), b = after(Math.min(NSWAPS, k + 1)).indexOf(v);
  const e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
  // the element moving right arcs up, the one moving left dips down, so a swapped pair never collides
  return {slot: a + (b - a) * e, moving: a !== b && f > 0 && f < 1, lift: a !== b ? Math.sin(Math.PI * e) * (b > a ? 1 : -1) : 0};
};

// ---------------------------------------------------------------- code (examples/insertion_sort.rs, creusot-std, tests)
export const SORT_CONTRACT = L([
  '#[ensures(array@.permutation_of((^array)@))]',
  '#[ensures(sorted((^array)@))]',
  'pub fn insertion_sort(array: &mut [i32]) {',
  '    …',
  '}',
]);
export const SORT_LOOP = L([
  '    let original = snapshot!(array); // remember the original value',
  '    let n = array.len();',
  '    #[invariant(sorted_range(array@, 0, produced.len() + 1))]',
  '    #[invariant(array@.len() == n@)]',
  '    #[invariant(original@.permutation_of(array@))]',
  '    for i in 1..n {',
  '        let mut j = i;',
  '        …',
  '    }',
  '',
  '    proof_assert!(sorted_range(array@, 0, array@.len()));',
]);
export const SNAP_LINE = L(['let original = snapshot!(array); // remember the original value']);
export const SNAP_DOCS = L([
  'let x: Snapshot<Int> = snapshot!(1);',
  'let m: Snapshot<Mapping<Int, Int>> = snapshot!(|x| x + 1);',
]);
export const OLD_EX = L([
  'let old = snapshot!(v@);',
  'v.push(1);',
  'proof_assert!(v@.len() == old.len() + 1);',
]);
export const VEC_PUSH = L(['#[ensures((^self)@ == self@.snoc(v))]', 'fn push(&mut self, v: T);']);
export const PRINT_EX = L(['println!("{:?}", *original);']);
export const DEREF_IMPL = L([
  '#[cfg(creusot)]',
  'impl<T: ?Sized> Deref for Snapshot<T> {',
  '    type Target = T;',
  '    #[check(ghost)]',
  '    #[requires(false)]',
  '    #[logic_alias(self.deref_logic())]',
  '    fn deref(&self) -> &Self::Target {',
  '        panic!("Snapshot values cannot be dereferenced in program")',
  '    }',
  '}',
]);
export const INNER_BORROW = L([
  "pub fn write_inner_borrow<'a, T>(x: &mut &'a mut T, b: &'a mut T, value: T) {",
  '    let r = &mut **x;',
  '    let snap = snapshot!(&mut **x);',
  '    *x = b;',
  '    **x = value; // r does not refer to the same borrow, so r is in fact final !',
  '    proof_assert!(r == *snap);',
  '}',
]);
export const LEMMA_CALL = L([
  '            // the tricky assertions, that needs lemmas',
  '            snapshot! { lemma_num_of_pos_strictly_increasing(i@,t@) };',
  '            proof_assert! { num_of_pos(0,i@,t@) < num_of_pos(0,i@+1,t@)};',
]);
export const LEMMA_DEF = L([
  '#[logic(opaque)]',
  '#[requires(0 <= i && i < t.len())]',
  '#[requires(t[i]@ > 0)]',
  '#[ensures(num_of_pos(0,i,t) < num_of_pos(0,i+1,t))]',
  'fn lemma_num_of_pos_strictly_increasing(i: Int, t: Seq<i32>) {}',
]);
export const CLONE_IMPL = L([
  'impl<T: ?Sized> Clone for Snapshot<T> {',
  '    #[check(ghost)]',
  '    #[ensures(result == *self)]',
  '    fn clone(&self) -> Self {',
]);
export const NEW_FN = L([
  '    #[logic]',
  '    #[builtin("identity")]',
  '    pub fn new(value: T) -> Snapshot<T> {',
]);
export const REASSIGN_EX = L([
  'let mut s = snapshot!(v@);',
  'v.push(2);',
  's = snapshot!(v@);',
]);
