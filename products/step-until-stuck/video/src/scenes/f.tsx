// Chapter 10: Close (S1001–S1002).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip, interpolate, CL} from '../kit';
import {GoalView, GL} from '../GoalView';
import {P, monoStack} from '../palette';
import {Illus} from '../motifs';

// ================================================================ S1001 Then make it short
export const S1001: React.FC = () => {
  const S = useS();
  const N = 18;
  const s0 = S.at('short');
  const kept = (i: number) => i < 5 ? 1 : 1 - interpolate(S.f, [s0 + 10 + (N - i) * 3, s0 + 22 + (N - i) * 3], [0, 1], CL);
  // heartbeat trace: peaks above the limit, lowered by each of the three moves
  const lower = ['split', 'have', 'cut'].reduce((n, k) => n + (S.on(k) ? S.ease(k, 16) : 0), 0);
  const limitUp = S.ease('last', 20);
  const X0 = 100, X1 = 1820, BASE = 930, LIM = 860 - 40 * limitUp;
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = X0 + (X1 - X0) * i / 120;
    const ph = i % 20;
    const peak = ph === 10 ? 1 : ph === 9 || ph === 11 ? 0.35 : 0;
    const h = peak * (110 - 30 * lower);
    pts.push(`${x},${BASE - h - 6 * Math.sin(i / 3)}`);
  }
  return (
    <>
      <H at={0}>Then make it short</H>
      <div style={{position: 'absolute', left: 100, top: 270, width: 700}}>
        {Array.from({length: N}, (_, i) => {
          const k = kept(i);
          return <div key={i} style={{height: 22 * k, marginBottom: 6 * k, width: `${40 + ((i * 29) % 50)}%`, background: i < 5 ? rgba(C.teal, 0.6) : rgba(C.slate, 0.4), borderRadius: 6, opacity: k}} />;
        })}
      </div>
      <Illus x={100} y={236} t="a proof: for example" o={S.lin(0, 10)} />
      {[{k: 'maintain', t: 'easier to maintain'}, {k: 'fast', t: 'faster to check'}, {k: 'read', t: 'easier to read'}].map((c, i) => (
        <In key={c.k} at={c.k} x={900} y={290 + i * 70}><Chip color={C.green} size={30}>{'✓ ' + c.t}</Chip></In>
      ))}
      {S.on('slow') ? <>
        <Svg>
          <line x1={X0} y1={LIM} x2={X1} y2={LIM} stroke={rgba(C.red, 0.8 - 0.5 * limitUp)} strokeWidth={3} strokeDasharray="12 10" />
          <polyline points={pts.join(' ')} fill="none" stroke={C.amber} strokeWidth={4} opacity={S.lin('slow', 10)} />
        </Svg>
        <div style={{position: 'absolute', left: X1 - 220, top: LIM - 40, fontFamily: MONO, fontSize: 24, color: rgba(C.red, 0.9 - 0.5 * limitUp)}}>maxHeartbeats</div>
      </> : null}
      {[{k: 'split', t: 'split into lemmas'}, {k: 'have', t: 'add a have'}, {k: 'cut', t: 'cut the function'}].map((c, i) => (
        <In key={c.k} at={c.k} x={900 + i * 300} y={560}><Chip color={C.teal} size={26}>{c.t}</Chip></In>
      ))}
      <In at="last" x={1300} y={680}><T s={28} w={600} c={C.dim}>raising the limit: the last resort</T></In>
    </>
  );
};

// ================================================================ S1002 The whole flow
const FLOW = ['unfold', 'split if it branches', 'step*', 'if that fails, step*?', 'prove the leftovers, or register lemmas', 'loops: an invariant and a measure', 'big functions: fold theorems', 'bridge with a middle spec', 'refold', 'check the time'];
export const S1002: React.FC = () => {
  const S = useS();
  const e = S.at('end');
  const goals: GL[] = ['i1.val = i.val - 1', "(back x').toList = l.toList.set i.val x'", 'x = l.toList[i.val]', 'tl.toList.length = l.toList.length - 1', 'i.val - 1 < tl.toList.length'].map((t, k) => ({t, closeAt: e + 8 + k * 10}));
  return (
    <>
      <H at={0}>The whole flow</H>
      {FLOW.map((t, i) => (
        <In key={i} at={`f${i + 1}`} x={100} y={260 + i * 62}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{width: 44, height: 44, borderRadius: 22, background: rgba(C.teal, 0.16), border: `2px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.teal}}>{i + 1}</span>
            <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>{t}</span>
          </div>
        </In>
      ))}
      <In at="end" x={1000} y={300} w={820}><GoalView x={0} y={0} w={820} s={24} goals={goals} /></In>
      <In at="end" d={40} x={1000} y={720} w={820}><T s={40} w={800} lh={1.2}>Unfold, split, step until stuck, <span style={{color: C.teal}}>then let the goal decide.</span></T></In>
    </>
  );
};
