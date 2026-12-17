// This video's own pieces: the stand-in ledger, the face-down card (a borrow's final value), the value tile,
// the fingerprint (a borrow's id, drawn with `rings` masked to an oval), the borrow pair, and the real code.
import React from 'react';
import {rings} from '@remotion/effects/rings';
import {C, FONT, MONO, rgba, useS} from './kit';
import {Fx} from './fx';
import {PL, L, mix, clamp01} from './base';
type K = string | number;

// ---------------------------------------------------------------- the stand-in ledger
/** Rows of the ledger, in the order they are settled. Stage numbers say what is shown:
    1 u32 · 2 all scalars · 3 slices · 4 &T/Box · 5 struct/enum · 6 opaque note · 7 &mut (current, final, …) · 8 … id */
export const LROWS = (stage: number) => {
  const r: {rust: string; logic: string; k: number}[] = [];
  if (stage >= 1) r.push({rust: stage >= 2 ? 'bool, u32, char, f64' : 'u32', logic: 'same type, same range', k: stage >= 2 ? 2 : 1});
  if (stage >= 3) r.push({rust: '[T], [T; N]', logic: 'sequence, fits a usize', k: 3});
  if (stage >= 4) r.push({rust: '&T, Box<T>', logic: 'T', k: 4});
  if (stage >= 5) r.push({rust: 'struct, enum', logic: stage >= 6 ? 'record, sum type (opaque if hidden)' : 'record, sum type', k: stage >= 6 ? 6 : 5});
  if (stage >= 7) r.push({rust: '&mut T', logic: stage >= 8 ? 'current, final, id' : 'current, final, …', k: stage >= 8 ? 8 : 7});
  return r;
};
export const LEDGER = {x: 1490, y: 170, w: 380};
/** The small ledger at the right edge. `stage` is what it shows once `at` has passed; before that, stage - 1. */
export const Ledger: React.FC<{stage: number; at?: K; enter?: K; x?: number; y?: number}> = ({stage, at, enter, x = LEDGER.x, y = LEDGER.y}) => {
  const S = useS();
  const live = at === undefined || S.on(at) ? stage : stage - 1;
  const fresh = at !== undefined && S.on(at) ? S.sp(at) : 1;
  const ent = enter === undefined ? 1 : S.ease(enter, 22);
  if (ent <= 0) return null;
  const rows = LROWS(live);
  return (
    <div style={{position: 'absolute', left: x + (1 - ent) * 420, top: y, width: LEDGER.w, opacity: ent, boxSizing: 'border-box', borderRadius: 14, background: rgba(C.panel, 0.92), border: `2px solid ${C.line}`, padding: '12px 16px 14px', color: C.text, fontFamily: FONT}}>
      <div style={{fontSize: 17, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, marginBottom: 8}}>stand-ins</div>
      <div style={{display: 'grid', gridTemplateColumns: '150px 1fr', columnGap: 12, fontSize: 18, fontWeight: 700, color: C.dim, borderBottom: `1px solid ${C.line}`, paddingBottom: 6}}>
        <div>Rust</div><div>in logic</div>
      </div>
      {rows.length === 0 ? <div style={{height: 40}} /> : null}
      {rows.map((r, i) => {
        const isNew = at !== undefined && r.k === stage && i === rows.length - 1 || (at !== undefined && r.k === stage);
        const o = isNew ? Math.min(1, fresh * 1.5) : 1;
        return (
          <div key={i} style={{display: 'grid', gridTemplateColumns: '150px 1fr', columnGap: 12, padding: '8px 0', borderBottom: i < rows.length - 1 ? `1px solid ${rgba(C.line, 0.6)}` : undefined, opacity: o, transform: `translateX(${isNew ? (1 - fresh) * 30 : 0}px)`}}>
            <div style={{fontFamily: MONO, fontSize: 18, color: '#e6c07b', lineHeight: 1.3}}>{r.rust}</div>
            <div style={{fontSize: 19, fontWeight: 600, color: r.k >= 7 ? C.violet : C.text, lineHeight: 1.3}}>{r.logic}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- value tile and face-down card
const fit = (v: React.ReactNode, s: number, w: number) => (typeof v === 'string' && v.length > 2 ? Math.min(s, (w - 16) / (v.length * 0.6)) : s);
export const Tile: React.FC<{x: number; y: number; v: React.ReactNode; w?: number; h?: number; label?: React.ReactNode; c?: string; s?: number; o?: number}> = ({x, y, v, w = 110, h = 150, label, c = C.text, s = 54, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    {label ? <div style={{position: 'absolute', left: -40, right: -40, top: -36, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>{label}</div> : null}
    <div style={{boxSizing: 'border-box', width: w, height: h, borderRadius: 14, background: C.panel2, border: `3px solid ${rgba(c, 0.8)}`, boxShadow: '0 12px 28px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: fit(v, s, w), fontWeight: 700, color: c}}>{v}</div>
  </div>
);

/** The back of the card: indigo, a gold crescent and a few stars. */
const CardBack: React.FC<{w: number; h: number}> = ({w, h}) => (
  <svg width={w} height={h} style={{display: 'block'}}>
    <rect x={2} y={2} width={w - 4} height={h - 4} rx={14} fill="#2b2552" stroke="#c9a85a" strokeWidth={3} />
    <rect x={10} y={10} width={w - 20} height={h - 20} rx={9} fill="none" stroke={rgba('#c9a85a', 0.45)} strokeWidth={1.5} />
    <path d={`M${w * 0.58},${h * 0.3} A${w * 0.22},${w * 0.22} 0 1 0 ${w * 0.58},${h * 0.3 + w * 0.42} A${w * 0.17},${w * 0.17} 0 1 1 ${w * 0.58},${h * 0.3}`} fill="#e3c578" />
    {[[0.25, 0.2], [0.75, 0.62], [0.3, 0.8], [0.7, 0.22]].map(([a, b], i) => <circle key={i} cx={w * a} cy={h * b} r={2.4} fill="#e3c578" />)}
  </svg>
);
/** A card: face-down (flip 0) shows the crescent back; face-up (flip 1) shows v. Turns about its vertical axis. */
export const FaceCard: React.FC<{x: number; y: number; v?: React.ReactNode; flip?: number; w?: number; h?: number; label?: React.ReactNode; s?: number; c?: string; glow?: number}> = ({x, y, v, flip = 0, w = 110, h = 150, label, s = 54, c = C.violet, glow = 0}) => {
  const ang = flip * 180;
  const face = ang > 90;
  const sx = Math.abs(Math.cos(ang * Math.PI / 180));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      {label ? <div style={{position: 'absolute', left: -40, right: -40, top: -36, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap'}}>{label}</div> : null}
      <div style={{width: w, height: h, transform: `scaleX(${Math.max(0.02, sx)})`, boxShadow: glow ? `0 0 ${40 * glow}px ${rgba(C.gold, 0.6 * glow)}` : '0 12px 28px rgba(0,0,0,0.45)', borderRadius: 14}}>
        {face ? (
          <div style={{boxSizing: 'border-box', width: w, height: h, borderRadius: 14, background: '#f3efe6', border: `3px solid #c9a85a`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: fit(v, s, w), fontWeight: 700, color: '#2b2552'}}>{v}</div>
        ) : <CardBack w={w} h={h} />}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the fingerprint
/** A thumbprint: concentric rings (the `rings` effect, masked to an oval). seed moves the whorl's centre. */
export const Print: React.FC<{x: number; y: number; seed?: number; w?: number; h?: number; o?: number; press?: number; c?: string; tag?: string}> = ({x, y, seed = 1, w = 70, h = 92, o = 1, press = 1, c = '#cdbfff', tag}) => {
  if (o <= 0 || press <= 0) return null;
  const cx = 0.18 + 0.64 * ((seed * 0.618) % 1), cy = 0.2 + 0.6 * ((seed * 0.377) % 1);
  const sc = 1.25 - 0.25 * press;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o * Math.min(1, press * 1.6), transform: `scale(${sc})`}}>
      <Fx w={w} h={h} effects={[rings({colors: [c, rgba('#16181d', 0)], center: [cx, cy], thickness: 2.4 + (seed % 3) * 0.5, gap: 2.4, offset: seed * 1.7, maskToSourceAlpha: true})]}>
        <div style={{width: w, height: h, borderRadius: '50%', background: '#ffffff', transform: `rotate(${(seed * 37) % 30 - 15}deg)`}} />
      </Fx>
      {tag ? <div style={{position: 'absolute', left: w - 6, top: h - 30, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: c}}>{tag}</div> : null}
    </div>
  );
};

/** A borrow: its name above, the value tile, the card, and (from §9 on) its print. */
export const Pair: React.FC<{x: number; y: number; name?: React.ReactNode; cur: React.ReactNode; fin?: React.ReactNode; flip?: number; print?: number | null; press?: number; tag?: string; o?: number; s?: number; curC?: string; leak?: React.ReactNode; glow?: number}> =
  ({x, y, name, cur, fin, flip = 0, print = null, press = 1, tag, o = 1, s = 1, curC, glow = 0}) => (
    <div style={{position: 'absolute', left: x, top: y, width: 330, height: 220, opacity: o, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      {name ? <div style={{position: 'absolute', left: 0, top: -86, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{name}</div> : null}
      <Tile x={0} y={0} v={cur} label="current" c={curC} />
      <FaceCard x={130} y={0} v={fin} flip={flip} label="final" glow={glow} />
      {print !== null ? <Print x={262} y={34} seed={print} press={press} tag={tag} /> : null}
    </div>
  );

// ---------------------------------------------------------------- real code
/** The release notes' increment example, with the precondition written on *x (for example). */
export const INCR = L(['#[requires(*x < 1000u32)]', '#[ensures(^x == *x + 1u32)]', 'fn incr(x: &mut u32) {', '    *x += 1;', '}']);
export const CALLER = L(['let mut a = 5u32;', 'incr(&mut a);', 'proof_assert!(a == 6u32);']);
export const RS = L(['let r = &mut a;', '*r = 7;', '*r = 9;']);
/** tests/should_succeed/bug/final_borrows.rs */
export const REBORROW_ID = L(['#[ensures(result == r)]', 'pub fn reborrow_id<T>(r: &mut T) -> &mut T {', '    r', '}']);
export const REBORROW_FIELD = L(['#[ensures(result == &mut r.0)]', 'pub fn reborrow_field<T>(r: &mut (T, T)) -> &mut T {', '    &mut r.0', '}']);
export const INDEX_MUT_SLICE = L(['#[requires(v@.len() == 42)]', '#[ensures(result == &mut v[12])]', 'pub fn index_mut_slice<T>(v: &mut [T]) -> &mut T {', '    &mut v[12]', '}']);
/** tests/should_fail/final_borrows.rs */
export const STORE_CHANGES = L(['pub fn store_changes_prophecy<T: Copy>(bor: &mut T) {', '    let b1 = &mut *bor;', '    let val = *b1;', '    *bor = val;', '    proof_assert!(b1 == bor);', '}']);
export const NOT_FINAL = L(['pub fn not_final_borrow<T: Copy>(bor: &mut T) {', '    let b1 = &mut *bor;', '    let _b2 = &mut *bor;', '    proof_assert!(b1 == bor);', '}']);
/** tests/should_fail/bug/869.rs, without its comments. */
export const UNSOUND = L([
  'pub fn unsound() {',
  '    let mut x: Snapshot<bool> = snapshot! { true };',
  '    let xm: &mut Snapshot<bool> = &mut x;',
  '    let b: &mut Snapshot<bool> = &mut *xm;',
  '    let bg: Snapshot<&mut Snapshot<bool>> = snapshot! { b };',
  '    proof_assert! { ***bg == true && *^*bg == true };',
  '    let evil: &mut Snapshot<bool> = &mut *xm;',
  '    proof_assert! { (evil == *bg) == (*^evil == true) };',
  '    *evil = snapshot! { if evil == *bg { false } else { true } };',
  '    proof_assert! { **evil == !*^evil };',
  '    proof_assert! { **evil == !**evil };',
  '}',
]);
export {mix, clamp01};
export type {PL};
