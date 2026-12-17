// Chapter 3, borrows: 5-1 (the borrow's lifetime, corrected swap), 6-1 (pause: handing out a field).
import React from 'react';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {noise} from '@remotion/effects/noise';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, ly} from '../pat';
import {TenBar, Verdict, SWAP, INNER, mix, clamp01} from '../tbc';

// ---------------------------------------------------------------- 5-1 · the borrow's lifetime
export const S0301: React.FC = () => {
  const S = useS();
  // lifetime: from "assume" to "ends"
  const t0 = S.at('assume'), t1 = S.at('ends');
  const life = S.on('assume') ? clamp01((S.f - t0) / Math.max(1, t1 - t0)) : 0;
  const a = mix(3, 7, S.ease('swap', 18, 6));
  const b = mix(7, 3, S.ease('swap', 18, 66));
  const done = S.on('ends');
  return (
    <>
      <Title at="code">Borrows: checked when they end</Title>
      <Src x={100} y={190} w={960} s={24} title="swap · corrected" lines={SWAP} at="code"
        hl={[{at: 'assume', a: 4, b: 5, c: C.violet, until: 'swap'}, {at: 'swap', a: 6, b: 8, c: C.gold, until: 'ends'}, {at: 'ends', a: 9, b: 10, c: C.green, until: 'fixes'}, {at: 'fixes', a: 7, b: 7, c: C.green}]} />
      {/* the lifetime gauge: a disc revealed clockwise as the borrow lives */}
      {S.on('assume') ? (
        <>
          <Fx x={1170} y={200} w={280} h={280} effects={[radialWipe({progress: 1 - life, startAngle: 0, direction: 'clockwise', feather: 4})]}>
            <div style={{position: 'absolute', left: 20, top: 20, width: 240, height: 240, borderRadius: '50%', background: done ? rgba(C.green, 0.45) : rgba(C.teal, 0.4), border: `6px solid ${done ? C.green : C.teal}`, boxSizing: 'border-box'}} />
          </Fx>
          <div style={{position: 'absolute', left: 1170, top: 200, width: 280, height: 280, boxSizing: 'border-box', borderRadius: '50%', border: `3px dashed ${rgba(C.dim, 0.5)}`, transform: 'scale(0.86)'}} />
          <div style={{position: 'absolute', left: 1170, top: 310, width: 280, textAlign: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.text}}>r</div>
          <div style={{position: 'absolute', left: 1130, top: 492, width: 360, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>r's lifetime</div>
        </>
      ) : null}
      <In at="assume" d={16} x={1500} y={250} w={380} from="left">
        <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet}}>^r</div>
        <T s={24} w={700} c={C.green}>assumed valid, from the start</T>
      </In>
      <In at="ends" d={6} x={1500} y={370} w={380} from="pop">
        <Verdict ok text="inv(*r) checked: 7 + 3" s={24} />
      </In>
      <In at="code" d={20} x={0} y={0} from="fade">
        <TenBar x={1170} y={630} a={a} b={b} unit={50} label="s, through r" />
      </In>
      {/* the two corrections */}
      <In at="fixes" x={100} y={700} w={960} from="up">
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
            <div style={{fontFamily: MONO, fontSize: 26, color: C.red, textDecoration: 'line-through', width: 400}}>*r.a = r.b;</div>
            <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.green}}>r.a = r.b;</div>
          </div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
            <div style={{fontFamily: MONO, fontSize: 26, color: C.red, textDecoration: 'line-through', width: 400}}>proof_assert! {'{'} inv(v) {'}'};</div>
            <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.green}}>proof_assert! {'{'} inv(s) {'}'};</div>
          </div>
          <T s={22} w={600} c={C.dim}>corrected: an i32 can't be dereferenced, and the value is s</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · pause: handing out a field
const FIELD_VALUES = [5, 0, -3, 17, 0, 42, 1, 0, -8, 9];
export const S0302: React.FC = () => {
  const S = useS();
  const p = S.ease('ans', 20, 6);
  const v = FIELD_VALUES[Math.floor(Math.max(0, S.f - S.at('ans')) / 9) % FIELD_VALUES.length];
  const zero = v === 0;
  return (
    <>
      <Title at="code">Handing out a field</Title>
      <Src x={100} y={200} w={1180} s={24} title="tests/should_fail/type_invariants/borrows.rs · excerpt" lines={INNER} at="code"
        hl={[{at: 'code', a: 6, b: 7, c: C.gold, until: 'ans'}, {at: 'ans', a: 8, b: 8, c: C.red}]} />
      <In at="q" x={1340} y={220} w={520} from="fade"><T s={34} w={700}>Can <span style={{fontFamily: MONO}}>inner_mut</span> be proved?</T></In>
      <Ring x={1600} y={470} />
      {S.on('ans') ? (
        <>
          <div style={{position: 'absolute', left: 1340, top: 620, width: 480, height: 220, opacity: p, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.line}`, background: C.panel}}>
            <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>NonZero</div>
            <div style={{position: 'absolute', left: 18, top: 50, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>field .0, open to whoever holds the borrow</div>
          </div>
          <Fx x={1360} y={710} w={440} h={110} effects={[noise({amount: 0.55 * p, seed: Math.floor(S.f / 2)})]}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 440, height: 110, borderRadius: 12, background: '#2a2f3a', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: zero ? C.red : C.text}}>{v}</div>
            </div>
          </Fx>
          <Svg><Arrow x1={1292} y1={200 + ly(24, 6) + 18} x2={1500} y2={612} at="ans" color={C.red} w={4} bend={-40} /></Svg>
        </>
      ) : null}
      <In at="ans" d={20} x={100} y={680} w={1180} from="pop">
        <Verdict ok={false} text="can't be proved: the final value might be 0" s={28} />
      </In>
      <Cap at="lesson" y={900} s={30}>offer methods that keep the rule true, not the field itself</Cap>
    </>
  );
};
