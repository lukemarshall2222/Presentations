// Part 8's own pieces: the verdict plinth (the SUCCESSFUL stamp held up by one pillar per condition) and the
// real code from check/part8.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {PL} from './motifs';
type K = string | number;

// ---------------------------------------------------------------- the verdict plinth
/** The six conditions, in the order the video names them. */
export const PILLARS = ['no unchecked UB', 'bounds held', 'no maths false alarm', 'nothing unsupported reached', 'sequential', 'not hidden by an override'];
export const PILLAR_C = [C.red, C.gold, C.violet, C.amber, C.teal, C.blue];
/** Full-size geometry: 700 wide, 430 tall (labels below). */
export const Plinth: React.FC<{x: number; y: number; scale?: number; grow?: number[]; lit?: number[]; labels?: boolean; tilt?: number; stamp?: 'ok' | 'hollow'; o?: number; glow?: number[]}> =
  ({x, y, scale = 1, grow = [], lit = [], labels = true, tilt = 0, stamp = 'ok', o = 1, glow = []}) => {
    const W = 700, PW = 84, GAP = 112, PH = 170, X0 = 28;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: 430, transform: `scale(${scale})`, transformOrigin: '0 0', opacity: o}}>
        {/* the stamp on top */}
        <div style={{position: 'absolute', left: 60, top: 0, width: W - 120, height: 86, boxSizing: 'border-box', transform: `rotate(${tilt}deg)`, transformOrigin: '50% 100%', border: `5px solid ${C.green}`, borderRadius: 14, background: stamp === 'ok' ? rgba(C.green, 0.14) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: stamp === 'ok' ? C.green : rgba(C.green, 0.5)}}>VERIFICATION:- SUCCESSFUL</div>
        {/* top slab */}
        <div style={{position: 'absolute', left: 0, top: 96, width: W, height: 30, borderRadius: 6, background: 'linear-gradient(180deg, #8a909c, #5d6370)', transform: `rotate(${tilt * 0.6}deg)`, transformOrigin: '50% 50%'}} />
        {/* pillars */}
        {PILLARS.map((t, i) => {
          const g = Math.max(0, Math.min(1, grow[i] ?? 0));
          const on = lit.includes(i);
          const gl = glow[i] ?? 0;
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: X0 + i * GAP, top: 126 + PH * (1 - g), width: PW, height: PH * g, borderRadius: 4, background: on || gl > 0 ? `linear-gradient(90deg, ${rgba(PILLAR_C[i], 0.55 + 0.3 * gl)}, ${rgba(PILLAR_C[i], 0.85)})` : 'linear-gradient(90deg, #6b717d, #9aa0ab 50%, #6b717d)', boxShadow: gl > 0 ? `0 0 ${30 * gl}px ${PILLAR_C[i]}` : undefined}} />
              {g <= 0 ? <div style={{position: 'absolute', left: X0 + i * GAP, top: 126, width: PW, height: PH, boxSizing: 'border-box', border: `2px dashed ${rgba(C.slate, 0.35)}`, borderRadius: 4}} /> : null}
              {labels && g > 0.5 ? <div style={{position: 'absolute', left: X0 + i * GAP - 12, top: 340, width: PW + 24, textAlign: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 700, lineHeight: 1.15, color: on ? PILLAR_C[i] : C.text, opacity: Math.min(1, (g - 0.5) * 3)}}>{t}</div> : null}
            </React.Fragment>
          );
        })}
        {/* base */}
        <div style={{position: 'absolute', left: -20, top: 296, width: W + 40, height: 34, borderRadius: 6, background: 'linear-gradient(180deg, #7a808c, #4b505b)'}} />
      </div>
    );
  };

/** The plinth docked bottom-right. n pillars stand; if add is given, pillar n grows in on that cue. */
export const Dock: React.FC<{n: number; add?: K; d?: number; at?: K}> = ({n, add, d = 0, at = 0}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const grow = PILLARS.map((_, i) => (i < n ? 1 : i === n && add !== undefined ? S.ease(add, 22, d) : 0));
  const pulse = add !== undefined && S.on(add, d) ? Math.sin(Math.min(1, S.lin(add, 40, d)) * Math.PI) : 0;
  return (
    <div style={{opacity: S.lin(at, 10)}}>
      <Plinth x={1690} y={850} scale={0.3} grow={grow} labels={false} glow={PILLARS.map((_, i) => (i === n ? pulse : 0))} />
      {add !== undefined && S.on(add, d + 8) ? <div style={{position: 'absolute', left: 1460, top: 900, width: 220, textAlign: 'right', opacity: S.lin(add, 10, d + 8) * (1 - S.lin(add, 16, d + 90)), fontFamily: FONT, fontSize: 20, fontWeight: 800, color: PILLAR_C[n]}}>+ {PILLARS[n]}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- real code (check/part8)
const h = (t: string): PL => ({t, m: t ? 'h' : undefined});
const c = (t: string): PL => ({t, m: t ? 'c' : undefined});
export const ALIAS: PL[] = ['#[kani::proof]', 'fn two_mut_refs() {', '    let mut x = 0u32;', '    let p = &mut x as *mut u32;', '    let a = unsafe { &mut *p };', '    let b = unsafe { &mut *p };', '    *a += 1;', '    *b += 1;', '    assert!(x == 2);', '}'].map(h);
export const SHIFT: PL[] = ['let s: u32 = kani::any();', 'let v = 1u32 << s;'].map(h);
export const F2I: PL[] = ['let f: f32 = kani::any();', 'let i: i32 = unsafe { f.to_int_unchecked() };'].map(h);
export const UNALIGNED: PL[] = ['let bytes = [0u8; 8];', 'let p = bytes.as_ptr().wrapping_add(1) as *const u32;', 'let v = unsafe { *p };'].map(h);
export const LEAK: PL[] = ['let b = Box::new(7u32);', 'std::mem::forget(b);'].map(h);
export const OVERFLOW: PL[] = ['let a: u8 = kani::any();', 'let b: u8 = kani::any();', 'let _ = a + b;'].map(h);
export const NONZERO: PL[] = ['use std::num::NonZeroU32;', '', '#[kani::proof]', 'fn zero_into_nonzero() {', '    let _n: NonZeroU32 = unsafe { std::mem::transmute(0u32) };', '}'].map(h);
export const UNINIT: PL[] = ['let layout = Layout::new::<u32>();', 'let p = alloc(layout) as *mut u32;', 'if !p.is_null() {', '    let v = *p;', '    …', '}'].map(h);
export const SIN: PL[] = ['#[kani::proof]', 'fn sin_of_one() {', '    let x: f64 = 1.0;', '    assert!(x.sin() > 0.8); // sin(1.0) is about 0.841', '}'].map(h);
export const TRACK: PL[] = [c('use std::panic::Location;'), c(''), c('#[track_caller]'), c('fn whence() -> u32 {'), c('    Location::caller().line()'), c('}'), {t: ''}, h('#[kani::proof]'), h('fn caller_location() {'), h('    let l = whence();'), h('    assert!(l > 0);'), h('}')];
export const THREAD: PL[] = ['let h = std::thread::spawn(|| 1u8);', 'assert!(h.join().unwrap() == 1);'].map(h);
export const ATOMIC: PL[] = ['let a = AtomicU32::new(1);', 'a.fetch_add(1, Ordering::SeqCst);', 'assert!(a.load(Ordering::SeqCst) == 2);'].map(h);
export const ASSUME: PL[] = ['let x: u8 = kani::any();', 'kani::assume(x > 200 && x < 100);', 'kani::cover!(true);', 'assert!(x == 0);'].map(h);
export const RATING: PL[] = [c('#[derive(Copy, Clone)]'), c('pub enum Rating {'), c('    One,'), c('    Two,'), c('    Three,'), c('}'), {t: ''}, c('pub fn any_rating() -> Rating {'), c('    match kani::any() {'), c('        0 => Rating::One,'), c('        1 => Rating::Two,'), c('        _ => Rating::Three,'), c('    }'), c('}')];
