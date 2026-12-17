// Scenes for section 5: Stable Rust (S5-1 the contract's de-installation hook)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Svg} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {txt, lerp, bell, Cap, Lab, ly, cx} from '../motifs';

/** A detached attribute tag, stowed by the hook. */
const Tag: React.FC<{x: number; y: number; t: string; dashed?: boolean; o?: number}> = ({x, y, t, dashed, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '4px 12px', borderRadius: 8, border: `2.5px ${dashed ? 'dashed' : 'solid'} ${C.violet}`, background: dashed ? 'transparent' : rgba(C.violet, 0.15), ...txt(24, 700, C.violet, true)}}>{t}</div>
);

export const F18: React.FC = () => {
  const S = useS();
  const X = 100, Y = 330, s = 30, W = 640;
  const errOut = S.lin('s1', 12);
  const glowE = S.on('12.48s') ? S.lin('12.48s', 10) : 0;
  const hook = S.ease('16.96s', 16);
  const liftI = S.ease('17.52s', 22);
  const liftV = S.ease('18.40s', 22);
  const invY = ly(Y, s, 3), ensY = ly(Y, s, 0);
  // the second function
  const X2 = 1120, Y2 = 380, W2 = 700;
  const slot2 = S.on('23.76s') ? S.ease('23.76s', 12) : 0;
  const drop = S.on('28.20s') ? S.sp('28.20s') : 0;
  const hook2 = S.ease('31.48s', 12);
  const lift2 = S.ease('31.48s', 18, 8);
  return (
    <>
      <H color={C.violet}>Building with stable Rust</H>
      <In at={0} x={X} y={260} from="down"><Chip mono color={C.blue} size={28}>$ cargo build</Chip></In>
      <In at="4.32s" x={X + 300} y={260} from="down"><Chip color={C.gold} size={28}>stable Rust</Chip></In>
      <CodeCard x={X} y={Y} w={W} s={s} gut lines={[
        {t: '#[ensures(result == n)]', m: 'k'},
        {t: 'fn loop_add(n: u64) -> u64 {', m: 'c'},
        {t: '    let mut total = 0;', m: 'c'},
        {t: liftI > 0.3 ? '' : '    #[invariant(total <= n)]', m: liftI > 0.3 ? '' : 'k'},
        {t: '    while total < n {', m: 'c'},
        {t: '        total += 1;', m: 'c'},
        {t: '    }', m: 'c'},
        {t: '    total', m: 'c'},
        {t: '}', m: 'c'},
      ]} hl={[{at: '2.16s', a: 4, b: 4, c: C.red, until: 's1'}, {at: '12.48s', a: 1, b: 1, c: C.violet}]}
        style={{boxShadow: glowE > 0 ? `0 18px 44px rgba(0,0,0,0.5)` : undefined}} />
      {S.on('2.16s') && !S.on('s1') ? <div style={{position: 'absolute', left: cx(X, s, 4) - 6, top: invY + 2, width: 24 * s * 0.6 + 12, height: s * 1.45 - 4, borderRadius: 6, border: `3px solid ${C.red}`, opacity: S.lin('2.16s', 10)}} /> : null}
      {/* the error */}
      <In at="10.08s" x={1000} y={invY - 30} w={880} from="left">
        <div style={{opacity: 1 - errOut, padding: '16px 22px', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.7)}`, ...txt(24, 700, C.text, true)}}><span style={{color: C.red}}>error[E0658]</span>: attributes on expressions are experimental</div>
      </In>
      {S.on('10.08s') && errOut < 1 ? <Svg><line x1={cx(X, s, 28) + 12} y1={invY + 22} x2={1000} y2={invY + 8} stroke={C.red} strokeWidth={3} opacity={1 - errOut} /></Svg> : null}
      {/* the hook, from the ensures line into the body */}
      {hook > 0 ? (
        <Svg>
          <path d={`M ${X + W - 40},${ensY + 22} L ${X + W + 20},${ensY + 22} L ${X + W + 20},${lerp(ensY + 22, invY + 22, hook * (1 - Math.max(liftI, liftV) * 0.9))}`} fill="none" stroke={C.violet} strokeWidth={4} />
          <path d={`M ${X + W + 20},${lerp(ensY + 22, invY + 22, hook * (1 - Math.max(liftI, liftV) * 0.9))} q 0,22 -22,22`} fill="none" stroke={C.violet} strokeWidth={4} />
        </Svg>
      ) : null}
      {S.on('17.52s') ? <Tag x={lerp(cx(X, s, 4), X + W + 50, liftI)} y={lerp(invY + 4, ensY - 40, liftI)} t="#[invariant(…)]" /> : null}
      {S.on('18.40s') ? <Tag x={lerp(cx(X, s, 30), X + W + 50, liftV)} y={lerp(invY + 4, ensY + 6, liftV)} t="#[variant(…)]" dashed /> : null}
      {S.on('17.52s') ? <Lab x={X + W + 50} y={ensY + 56} s={24} c={C.dim} o={S.lin('18.40s', 12, 16)}>stowed in a normal build</Lab> : null}
      {S.on('20.72s') ? <div style={{position: 'absolute', left: X - 20, top: Y - 20, width: W + 40, height: 9 * s * 1.45 + 2 * s * 0.5 + 44, borderRadius: 18, border: `3px dashed ${rgba(C.violet, 0.7)}`, opacity: S.lin('20.72s', 12)}} /> : null}
      <Cap at="20.72s" x={X} y={Y + 9 * s * 1.45 + 60} w={W} s={30} c={C.violet}>only the loops inside this function</Cap>
      {/* a function with a loop invariant and no contract */}
      {S.on('s2') ? (
        <>
          {slot2 > 0 && drop === 0 ? <div style={{position: 'absolute', left: X2 + 30, top: Y2 + 18, width: 380, height: 40, borderRadius: 6, border: `2.5px dashed ${rgba(C.violet, 0.7)}`, opacity: slot2}} /> : null}
          <CodeCard x={X2} y={Y2} w={W2} s={s} gut at="s2" lines={[
            {t: drop > 0 ? '#[ensures(true)]' : '', m: drop > 0 ? 'k' : '', at: '23.76s'},
            {t: 'fn spin(mut k: u32) {', m: 'c'},
            {t: lift2 > 0.3 ? '' : '    #[invariant(k <= 10)]', m: lift2 > 0.3 ? '' : 'k'},
            {t: '    while k > 0 {', m: 'c'},
            {t: '        k -= 1;', m: 'c'},
            {t: '    }', m: 'c'},
            {t: '}', m: 'c'},
          ]} />
          <Illus x={X2 + W2 - 160} y={Y2 - 40} t="for example" at="s2" />
          {!S.on('31.48s') || lift2 < 0.3 ? <div style={{position: 'absolute', left: cx(X2, s, 4) - 6, top: ly(Y2, s, 2 * 0 + 1 + (S.on('23.76s') ? S.ease('23.76s', 12) : 0)) + 2, width: 21 * s * 0.6 + 12, height: s * 1.45 - 4, borderRadius: 6, border: `3px solid ${C.red}`, opacity: S.lin('s2', 10, 10) * (1 - lift2)}} /> : null}
          {S.on('31.48s') ? <Tag x={lerp(cx(X2, s, 4), X2 + 420, lift2)} y={lerp(ly(Y2, s, 2), ly(Y2, s, 0), lift2)} t="#[invariant(…)]" /> : null}
          {hook2 > 0 ? <Svg><path d={`M ${X2 + 320},${ly(Y2, s, 0) + 22} q 60,0 60,${30 * hook2}`} fill="none" stroke={C.violet} strokeWidth={4} /></Svg> : null}
        </>
      ) : null}
      <Cap at="28.20s" d={6} x={X2} y={Y2 + 7 * s * 1.45 + 50} w={W2} s={34} c={C.violet}>#[ensures(true)] promises nothing, but clears the loops</Cap>
    </>
  );
};
