// This video's own pieces: the ten-bar (a SumTo10 as a bar exactly ten units long, split by a divider into a
// and b; rose overrun or gap when a + b isn't ten), the airlock room (a function: entry airlock = assumed,
// exit airlock = proved), error cards, ticks and crosses, and the real code listings.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {Pane, Txt, Note} from './pat';
type K = string | number;

// ---------------------------------------------------------------- the ten-bar
/** A SumTo10 as a bar. a and b may be fractional (for sliding); the frame is always 10 units long.
    unit = px per unit. When a + b > 10 the part past the frame is rose; when < 10 the gap is rose and dashed. */
export const TenBar: React.FC<{x: number; y: number; a: number; b: number; unit?: number; h?: number; o?: number; label?: string; nums?: boolean; aLab?: string; bLab?: string}> =
  ({x, y, a, b, unit = 56, h = 64, o = 1, label, nums = true, aLab, bLab}) => {
    const sum = a + b;
    const ok = Math.abs(sum - 10) < 0.02;
    const aw = Math.max(0, a) * unit, bw = Math.max(0, b) * unit;
    const end = 10 * unit;
    const over = Math.max(0, aw + bw - end);
    const gap = Math.max(0, end - aw - bw);
    const ra = Math.round(a), rb = Math.round(b);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: end + over + 4, height: h + 60, opacity: o, color: C.text}}>
        {label ? <div style={{position: 'absolute', left: 0, top: -36, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>{label}</div> : null}
        {/* the 10-unit frame */}
        <div style={{position: 'absolute', left: 0, top: 0, width: end, height: h, boxSizing: 'border-box', border: `3px solid ${ok ? rgba(C.green, 0.9) : rgba(C.dim, 0.6)}`, borderRadius: 10, background: rgba('#000000', 0.25)}} />
        {/* a */}
        <div style={{position: 'absolute', left: 3, top: 3, width: Math.max(0, aw - 3), height: h - 6, borderRadius: '8px 0 0 8px', background: rgba(C.blue, 0.75)}} />
        {/* b */}
        <div style={{position: 'absolute', left: aw, top: 3, width: Math.max(0, bw - 3), height: h - 6, borderRadius: aw + bw >= end ? 0 : '0 8px 8px 0', background: rgba(C.teal, 0.75)}} />
        {/* overrun past the frame */}
        {over > 0.5 ? <div style={{position: 'absolute', left: end, top: -4, width: over, height: h + 8, borderRadius: '0 10px 10px 0', background: rgba(C.red, 0.55), border: `3px solid ${C.red}`, boxSizing: 'border-box'}} /> : null}
        {/* gap short of the frame */}
        {gap > 0.5 ? <div style={{position: 'absolute', left: aw + bw, top: 3, width: gap - 3, height: h - 6, boxSizing: 'border-box', border: `3px dashed ${C.red}`, borderRadius: 6, background: rgba(C.red, 0.12)}} /> : null}
        {/* divider */}
        {aw > 0 ? <div style={{position: 'absolute', left: aw - 2, top: -8, width: 5, height: h + 16, borderRadius: 3, background: C.text}} /> : null}
        {nums ? (
          <>
            <div style={{position: 'absolute', left: aw > 40 ? 0 : -60, top: 0, width: aw > 40 ? aw : 56, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: h * 0.48, fontWeight: 800, color: aw > 40 ? '#0d1420' : C.blue}}>{aLab ?? ra}</div>
            {bw > 30 ? <div style={{position: 'absolute', left: aw, top: 0, width: bw, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: h * 0.48, fontWeight: 800, color: '#0d1420'}}>{bLab ?? rb}</div> : null}
          </>
        ) : null}
        {/* the 10 mark under the frame end */}
        {nums ? <div style={{position: 'absolute', left: end - 40, top: h + 8, width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: ok ? C.green : C.dim}}>10</div> : null}
        {nums ? <div style={{position: 'absolute', left: -20, top: h + 8, width: 40, textAlign: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.dim}}>0</div> : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the airlock room
/** A function as a room with an airlock at each end (HTML). The exit airlock is drawn separately (Airlock) so
    that 3-1 can wrap it in an effect. lit: 0..1 for each label. */
export const RoomShell: React.FC<{x: number; y: number; w: number; h: number; name: string; o?: number; inLit?: number; outLit?: number; outOk?: boolean; inLabel?: string; outLabel?: string; noEntry?: boolean}> =
  ({x, y, w, h, name, o = 1, inLit = 0, outLit = 0, outOk = true, inLabel = 'assumed', outLabel = 'proved', noEntry}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, color: C.text}}>
      {/* room walls */}
      <div style={{position: 'absolute', left: 90, top: 0, width: w - 180, height: h, boxSizing: 'border-box', border: `3px solid ${C.line}`, borderRadius: 18, background: rgba(C.panel, 0.55)}} />
      <div style={{position: 'absolute', left: 90, top: -40, width: w - 180, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{name}</div>
      {noEntry ? null : <Airlock x={0} y={h / 2 - 70} lit={inLit} c={C.green} label={inLabel} side="in" />}
      <Airlock x={w - 90} y={h / 2 - 70} lit={outLit} c={outOk ? C.green : C.red} label={outLabel} side="out" />
    </div>
  );

/** One airlock: a small chamber with two doors, and a label above that lights up. */
export const Airlock: React.FC<{x: number; y: number; lit?: number; c?: string; label?: string; side?: 'in' | 'out'; solid?: boolean}> = ({x, y, lit = 0, c = C.green, label, side = 'in', solid}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 90, height: 140, color: C.text}}>
    <div style={{position: 'absolute', left: 6, top: 0, width: 78, height: 140, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${lit > 0.05 ? rgba(c, 0.4 + 0.6 * lit) : C.line}`, background: solid ? '#1d2230' : rgba(c, 0.06 + 0.16 * lit)}} />
    {[16, 64].map(dx => <div key={dx} style={{position: 'absolute', left: dx, top: 14, width: 10, height: 112, borderRadius: 4, background: lit > 0.05 ? rgba(c, 0.5 + 0.5 * lit) : C.slate}} />)}
    {label ? <div style={{position: 'absolute', left: -60, top: -42, width: 210, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: lit > 0.05 ? c : C.dim, opacity: 0.35 + 0.65 * lit, whiteSpace: 'nowrap'}}>{label}</div> : null}
    <div style={{position: 'absolute', left: 0, top: 146, width: 90, textAlign: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 600, color: C.dim}}>{side === 'in' ? 'in' : 'out'}</div>
  </div>
);

/** A small value token travelling through a room (e.g. a NonZeroU32 with its > 0 label). */
export const Token: React.FC<{x: number; y: number; t: string; sub?: string; c?: string; o?: number}> = ({x, y, t, sub, c = C.blue, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '8px 16px', borderRadius: 10, background: rgba(c, 0.18), border: `2.5px solid ${c}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', textAlign: 'center'}}>
    {t}{sub ? <div style={{fontSize: 19, color: C.green, marginTop: 2}}>{sub}</div> : null}
  </div>
);

// ---------------------------------------------------------------- marks
export const Tick: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M15 27 L23 35 L38 18" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.red}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M17 17 L35 35 M35 17 L17 35" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" /></svg>
);
/** A tick or cross with a coloured label beside it. */
export const Verdict: React.FC<{ok: boolean; text: string; s?: number}> = ({ok, text, s = 28}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, color: C.text}}>
    {ok ? <Tick size={s * 1.6} /> : <Cross size={s * 1.6} />}
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: ok ? C.green : C.red, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);

// ---------------------------------------------------------------- error cards
/** A compiler-error pane with its file named underneath, outside the panel. */
export const Err: React.FC<{x: number; y: number; w: number; lines: (string | {t: string; c?: string})[]; file?: string; at?: K; d?: number; s?: number; out?: K; title?: string}> = ({x, y, w, lines, file, at = 0, d = 0, s = 22, out, title = 'cargo creusot'}) => {
  const rows = lines.map(l => (typeof l === 'string' ? {t: l, c: l.startsWith('error') ? C.red : C.dim} : l));
  const h = Math.round(s * 1.5) + rows.length * s * 1.45 + s * 0.9 + 6;
  return (
    <>
      <Pane x={x} y={y} w={w} title={title} term at={at} d={d} s={s} out={out} border={rgba(C.red, 0.7)}>
        <Txt s={s} lines={rows} />
      </Pane>
      {file ? <Note x={x + 4} y={y + h + 10} at={at} d={d + 6}>{file}</Note> : null}
    </>
  );
};

// ---------------------------------------------------------------- real listings
/** The struct (from the invariant's own example). */
export const STRUCT = [
  {t: 'struct SumTo10 {'},
  {t: '    a: i32,'},
  {t: '    b: i32,'},
  {t: '}'},
];
/** creusot-std/src/invariant.rs, the doc example's impl. */
export const IMPL = [
  {t: 'impl Invariant for SumTo10 {'},
  {t: '    #[logic(open)]', spec: true},
  {t: '    fn invariant(self) -> bool {'},
  {t: '        pearlite! {'},
  {t: '            self.a@ + self.b@ == 10'},
  {t: '        }'},
  {t: '    }'},
  {t: '}'},
];
/** tests/should_succeed/type_invariants/non_zero.rs */
export const NZ_TYPE = [
  {t: 'pub struct NonZeroU32(pub u32);'},
  {t: 'impl Invariant for NonZeroU32 {'},
  {t: '    #[logic(open)]', spec: true},
  {t: '    fn invariant(self) -> bool {'},
  {t: '        pearlite! { self.0@ > 0 }'},
  {t: '    }'},
  {t: '}'},
];
export const NZ_NEW = [
  {t: '#[requires(n@ > 0)]', spec: true},
  {t: 'pub fn new(n: u32) -> Self {'},
  {t: '    Self(n)'},
  {t: '}'},
];
export const NZ_ADD = [
  {t: '#[requires(self.0@ + rhs.0@ <= u32::MAX@)]', spec: true},
  {t: 'pub fn add(self, rhs: Self) -> Self {'},
  {t: '    Self(self.0 + rhs.0)'},
  {t: '}'},
];
/** creusot-std/src/invariant.rs, the doc example invariant_holds. */
export const HOLDS = [
  {t: '// #[requires(inv(x))]     // generated by Creusot'},
  {t: '// #[ensures(inv(result))] // generated by Creusot'},
  {t: 'fn invariant_holds(mut x: SumTo10) -> SumTo10 {'},
  {t: '    assert!(x.a + x.b == 10); // We are given the invariant when entering the function'},
  {t: '    x.a = 5; // we can break it locally!'},
  {t: '    x.b = 5; // but it must be restored eventually'},
  {t: '    x'},
  {t: '}'},
];
/** The swap example, corrected: `;` added, `r.a = r.b` (not `*r.a`), `inv(s)` (not `inv(v)`). */
export const SWAP = [
  {t: 'fn swap() {'},
  {t: '    let mut s = SumTo10 { a: 3, b: 7 };'},
  {t: '    let r = &mut s;'},
  {t: '    // Creusot can prophetically assume inv(^r) holds:'},
  {t: '    proof_assert! { inv(^r) };'},
  {t: '    let tmp = r.a;'},
  {t: '    r.a = r.b;'},
  {t: '    r.b = tmp;'},
  {t: '    // The lifetime of r ends: We must prove inv(*r)'},
  {t: '    proof_assert! { inv(s) }; // provable since s = ^r = *r'},
  {t: '}'},
];
/** tests/should_fail/type_invariants/borrows.rs, excerpt. */
export const INNER = [
  {t: 'pub struct NonZero(pub i32);'},
  {t: '…'},
  {t: 'impl NonZero {'},
  {t: '    #[ensures((*self).0@ == (*result)@)]', spec: true},
  {t: '    #[ensures((^self).0@ == (^result)@)]', spec: true},
  {t: '    pub fn inner_mut(&mut self) -> &mut i32 {'},
  {t: '        &mut self.0'},
  {t: '        // cannot prove (^self).inv() as *self = ^result which is unknown'},
  {t: '    }'},
  {t: '}'},
];
export const IN_PROGRAM = [
  {t: '#[ensures(x.a@ + x.b@ == 10)]', spec: true},
  {t: 'fn inv_in_program(x: SumTo10) {}'},
];
export const IN_LOGIC = [
  {t: '#[logic]'},
  {t: '#[ensures(x.a@ + x.b@ == 10)]', spec: true},
  {t: 'fn no_inv_in_logic(x: SumTo10) {}'},
];
export const IN_LOGIC_FIXED = [
  {t: '#[logic]'},
  {t: '#[requires(inv(x))]', spec: true},
  {t: '#[ensures(x.a@ + x.b@ == 10)]', spec: true},
  {t: 'fn no_inv_in_logic(x: SumTo10) {}'},
];

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
