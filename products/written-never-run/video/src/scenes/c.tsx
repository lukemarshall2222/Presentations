// Chapter 2, the Rust it keeps: slides 3-1 (two jars), 4-1 (the token slot) and 4-2 (pause, then the other way).
import React from 'react';
import {vignette} from '@remotion/effects/vignette';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Pane, Txt, Title, Cap, Note, Strand, paint, clamp01, mix} from '../pl';

// ---------------------------------------------------------------- 3-1 · two jars
const KEEP = ['match', 'if', 'let', 'f(x)', 'a + b', 'p.x', '(a, b)', '*r'];
const LOSE = ['while', 'x = 1', 'return', '?', 'println!', 'vec!'];
const Jar: React.FC<{x: number; label: string; c: string}> = ({x, label, c}) => (
  <>
    <div style={{position: 'absolute', left: x, top: 380, width: 560, height: 440, boxSizing: 'border-box', borderRadius: '30px 30px 46px 46px', border: `4px solid ${rgba('#dfe8f5', 0.55)}`, borderTop: 'none', background: `linear-gradient(90deg, ${rgba('#ffffff', 0.07)}, ${rgba('#ffffff', 0.02)} 30%, ${rgba('#ffffff', 0.06)})`}} />
    <div style={{position: 'absolute', left: x - 12, top: 366, width: 584, height: 16, borderRadius: 8, background: rgba('#dfe8f5', 0.35)}} />
    <div style={{position: 'absolute', left: x, top: 836, width: 560, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: c}}>{label}</div>
  </>
);
const Token: React.FC<{t: string; x: number; y: number; c: string; o?: number; rot?: number}> = ({t, x, y, c, o = 1, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, opacity: o, padding: '8px 18px', borderRadius: 12, background: rgba(c, 0.14), border: `2.5px solid ${rgba(c, 0.8)}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>
);
const slotPos = (i: number, x0: number) => ({x: x0 + 34 + (i % 3) * 172, y: 720 - Math.floor(i / 3) * 74});
export const S0201: React.FC = () => {
  const S = useS();
  const drop = (k: string, i: number, n: number, x0: number, t: string, c: string, rot: number) => {
    const step = Math.max(5, Math.floor(70 / n));
    const p = S.ease(k, 18, i * step);
    if (p <= 0) return null;
    const end = slotPos(i, x0);
    return <Token key={k + i} t={t} x={end.x} y={mix(190, end.y, p)} c={c} o={Math.min(1, p * 2)} rot={rot * p} />;
  };
  const lid = S.ease('lid', 24);
  return (
    <>
      <Title at="keep">The Rust it keeps</Title>
      <Jar x={280} label="computes a value" c={C.green} />
      <Jar x={1080} label="does something" c={C.red} />
      {KEEP.map((t, i) => drop('keep', i, KEEP.length, 280, t, C.green, (i % 2 ? 3 : -3)))}
      {LOSE.map((t, i) => drop('lose', i, LOSE.length, 1080, t, C.red, (i % 2 ? -4 : 4)))}
      {lid > 0 ? (
        <div style={{position: 'absolute', left: 1068, top: mix(250, 346, lid), width: 584, height: 40, borderRadius: 12, background: `linear-gradient(180deg, #b9c0cc, #7e8796)`, transform: `rotate(${(1 - lid) * -14}deg)`, transformOrigin: '50% 50%', boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}}>
          <div style={{position: 'absolute', left: 150, top: -48, width: 284, textAlign: 'center', padding: '6px 0', borderRadius: 10, background: rgba(C.red, 0.18), border: `2.5px solid ${C.red}`, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red, opacity: S.lin('lid', 10, 18)}}>not in Pearlite</div>
        </div>
      ) : null}
      <Strand n={0} />
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · the token slot
const ERR1 = 'error: called program function `std::vec::Vec::<T, A>::len` in logic context';
const ERR1L = ' --> impure_functions.rs:6:19';
const ERR2 = 'error: called logic function `x` in program context';
const ERR2L = '  --> impure_functions.rs:10:13';
const SlotPlate: React.FC<{x: number; y: number; round: boolean; label: string; c: string; s?: number}> = ({x, y, round, label, c, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300 * s, height: 250 * s, borderRadius: 22 * s, background: `linear-gradient(180deg, #3a414e, #262b35)`, border: `3px solid ${C.line}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
    <div style={{position: 'absolute', left: 100 * s, top: 46 * s, width: 100 * s, height: 100 * s, borderRadius: round ? '50%' : 10 * s, background: '#0a0b0e', border: `${5 * s}px solid ${c}`, boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: 0, top: 172 * s, width: 300 * s, textAlign: 'center', fontFamily: FONT, fontSize: 28 * s, fontWeight: 800, color: c}}>{label}</div>
  </div>
);
const RoundTok: React.FC<{x: number; y: number; t: string; c?: string; o?: number; s?: number}> = ({x, y, t, c = C.violet, o = 1, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 150 * s, height: 150 * s, borderRadius: '50%', background: rgba(c, 0.2), border: `4px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24 * s, fontWeight: 700, color: C.text, opacity: o}}>{t}</div>
);
const SquareTok: React.FC<{x: number; y: number; t: string; c?: string; rot?: number; s?: number}> = ({x, y, t, c = C.blue, rot = 0, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 150 * s, height: 150 * s, borderRadius: 12 * s, background: rgba(c, 0.2), border: `4px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24 * s, fontWeight: 700, color: C.text, transform: `rotate(${rot}deg)`}}>{t}</div>
);
export const S0202: React.FC = () => {
  const S = useS();
  const PX = 520, PY = 430;
  // round token falls cleanly through
  const ok = S.ease('ok', 46);
  const okIn = ok > 0 ? clamp01(1 - (ok - 0.85) / 0.15) : 0;
  // square token falls and jams on the slot's rim
  const jam = S.sp('jam', 0, {damping: 9, stiffness: 120});
  const vig = S.ease('jam', 26, 22);
  const scene = (
    <>
      <SlotPlate x={PX} y={PY} round label="logic only" c={C.violet} />
      {S.on('ok') ? <RoundTok x={PX + 75} y={mix(200, PY + 20, Math.min(1, ok / 0.8))} t="v@.len()" o={okIn} /> : null}
      <In at="ok" d={22} x={PX + 40} y={PY + 275} from="pop"><div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.green, whiteSpace: 'nowrap'}}><span style={{fontSize: 44}}>✓</span><span>v@.len()</span></div></In>
      {S.on('jam') ? <SquareTok x={PX + 75} y={mix(160, PY - 110, jam)} t="v.len()" rot={jam * 11} /> : null}
      <In at="jam" d={20} x={1000} y={360} w={840} from="right">
        <div style={{padding: '18px 24px', borderRadius: 14, background: '#0b0c10', border: `2.5px solid ${C.red}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
          <Txt s={23} lines={[{t: 'error: called program function', c: C.red, w: 700}, {t: '`std::vec::Vec::<T, A>::len` in logic context', c: C.red, w: 700}, {t: ERR1L, c: C.dim}]} />
        </div>
      </In>
      <Note x={1000} y={560} at="jam" d={26}>tests/should_fail/impure_functions.rs</Note>
    </>
  );
  return (
    <>
      <Title at="slot">Only logic functions</Title>
      {vig > 0 ? <Fx x={0} y={0} w={1920} h={1080} effects={[vignette({amount: 0.82 * vig, radius: 0.32, feather: 0.42, roundness: 0.85, center: [0.66, 0.42]})]}>{scene}</Fx> : scene}
      <Cap at="jam" d={30} y={860} c={C.dim} s={28}>ordinary code might loop, panic or write</Cap>
      <Strand n={0} />
    </>
  );
};

// ---------------------------------------------------------------- 4-2 · pause, then the other way
const IMPURE = [
  'extern crate creusot_std;',
  'use creusot_std::{logic::*, prelude::*};',
  '',
  '#[logic]',
  'fn x<T>(v: &Vec<T>) -> Int {',
  '    pearlite! { v.len()@ }',
  '}',
  '',
  'pub fn y() {',
  '    let _ = x(&Vec::<()>::new());',
  '}',
];
export const S0203: React.FC = () => {
  const S = useS();
  return (
    <>
      <Title at="q">Does it compile?</Title>
      <Src x={100} y={200} w={860} s={24} title="impure_functions.rs" at="q" lines={IMPURE.map((t, i) => ({t, spec: i === 5}))}
        hl={[{at: 'ans', a: 6, b: 6, c: C.red, until: 'back'}, {at: 'back', a: 10, b: 10, c: C.red}]} />
      <Ring x={1720} y={270} />
      <In at="q" d={10} x={1040} y={220} w={560} from="fade" out="ans"><T s={34} w={700} c={C.dim}>a logic function returning <span style={{fontFamily: MONO, color: C.violet}}>v.len()@</span></T></In>
      <In at="ans" x={1020} y={200} w={820} from="right">
        <div style={{padding: '16px 22px', borderRadius: 14, background: '#0b0c10', border: `2.5px solid ${C.red}`}}>
          <Txt s={21} lines={[{t: 'error: called program function', c: C.red, w: 700}, {t: '`std::vec::Vec::<T, A>::len` in logic context', c: C.red, w: 700}, {t: ' --> impure_functions.rs:6:19', c: C.dim}]} />
        </div>
      </In>
      <In at="ans" d={26} x={1020} y={360} w={820} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, padding: '8px 18px', borderRadius: 12, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.1), whiteSpace: 'pre'}}>{paint('pearlite! { v@.len() }', 'f')}</div>
          <T s={26} w={700} c={C.green}>the view's length: an Int</T>
        </div>
      </In>
      {/* the other way round: a logic token jams in a program slot */}
      {S.on('back') ? (() => {
        const p = S.sp('back', 0, {damping: 9, stiffness: 120});
        return <>
          <SlotPlate x={1020} y={560} round={false} label="program" c={C.blue} s={0.72} />
          <RoundTok x={1020 + 54} y={mix(440, 560 - 70, p)} t="x(…)" s={0.72} />
        </>;
      })() : null}
      <In at="back" d={18} x={1260} y={590} w={600} from="right">
        <div style={{padding: '14px 18px', borderRadius: 14, background: '#0b0c10', border: `2.5px solid ${C.red}`}}>
          <Txt s={19} lines={[{t: 'error: called logic function `x`', c: C.red, w: 700}, {t: 'in program context', c: C.red, w: 700}, {t: '  --> impure_functions.rs:10:13', c: C.dim}]} />
        </div>
      </In>
      <Note x={100} y={712} at="q" d={10}>tests/should_fail/impure_functions.rs · errors from its .stderr</Note>
      <Strand n={0} />
    </>
  );
};
