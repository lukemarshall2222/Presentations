// Scenes for section 4: Outro (S4-1 The last line returns)
import React from 'react';
import {C, MONO, Svg, useS, rgba, In} from '../kit';
import {Illus} from '../fx';
import {Boat, Lab, lerp, clamp01, txt, WATER, Plank} from '../motifs';
import {MapLock} from './s0';
import {monoStack} from '../palette';

export const F23: React.FC = () => {
  const S = useS();
  const MY = 330, X0 = 140, X1 = 1780;
  const map = S.ease('0.80s', 30);
  const LOCKS = [690, 1230, 1690];
  const cols = [160, 730, 1270];
  const stretch = [
    {at: '1.68s', name: 'functions', notes: [['3.68s', 'types at the edges'], ['8.08s', 'the last expression returns'], ['9.76s', 'a semicolon: no value']]},
    {at: '14.08s', name: 'if', notes: [['15.00s', 'an expression: a value'], ['17.04s', 'the condition: a bool'], ['18.56s', 'arms share one type']]},
    {at: '20.52s', name: 'loops', notes: [['21.68s', 'loop: until break'], ['23.12s', 'while: a condition'], ['24.96s', 'for: each element, a range']]},
  ];
  // the boat moves stretch to stretch, then through the last lock
  const m1 = S.ease('1.68s', 30), m2 = S.ease('14.08s', 30), m3 = S.ease('20.52s', 30);
  const m4 = S.ease('42.24s', 14), m5 = S.ease('42.96s', 20);
  const bx = lerp(lerp(lerp(lerp(lerp(X0 + 40, 330, m1), 900, m2), 1420, m3), LOCKS[2], m4), 1840, m5);
  const open = S.ease('42.24s', 12);
  return (<>
    <Svg>
      {map > 0 ? <g opacity={map}>
        <line x1={X0} y1={MY} x2={lerp(X0, X1, map)} y2={MY} stroke={WATER} strokeWidth={34} strokeLinecap="round" />
        <line x1={X0} y1={MY - 26} x2={lerp(X0, X1, map)} y2={MY - 26} stroke={rgba(C.slate, 0.5)} strokeWidth={3} strokeDasharray="14 10" />
        {LOCKS.map((x, i) => <MapLock key={i} x={x} y={MY} o={clamp01((lerp(X0, X1, map) - x + 60) / 60)} open={i === 2 ? open : 0} lit={i === 2 ? open : 0} />)}
      </g> : null}
      <Boat x={bx} y={MY} bare k={0.7} o={map * (1 - clamp01((m5 - 0.7) * 3))} />
    </Svg>
    {map > 0 ? <Illus x={X0} y={MY + 40} /> : null}
    {stretch.map((st, i) => (
      <React.Fragment key={i}>
        <In at={st.at} x={cols[i]} y={MY - 100} from="up">
          <div style={{...txt(40, 800, i === 1 ? C.violet : C.text, i === 1)}}>{st.name}</div>
        </In>
        {st.notes.map(([k, t], j) => (
          <Lab key={j} at={k} x={cols[i]} y={MY + 90 + j * 58} s={30} c={C.text}>
            {i === 0 && j === 2 ? <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>{t}<svg width={30} height={52}><Plank px={15} y0={4} y1={48} /></svg></span> : t}
          </Lab>
        ))}
      </React.Fragment>
    ))}
    <In at="29.12s" x={160} y={620} w={1600} h={300} from="up">
      <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: rgba(C.gold, 0.07), border: `2.5px solid ${rgba(C.gold, 0.7)}`, borderTop: `6px solid ${C.gold}`}} />
      <div style={{position: 'absolute', left: 32, top: 22, ...txt(36, 800, C.gold)}}>try it</div>
    </In>
    <Lab at="32.72s" x={200} y={710} s={36} c={C.text}>Fahrenheit ↔ Celsius</Lab>
    <Lab at="35.68s" x={200} y={770} s={36} c={C.text}>the nth Fibonacci number</Lab>
    <Lab at="38.56s" x={200} y={830} s={36} c={C.text}>a song with a repeating verse</Lab>
    <In at="42.96s" x={760} y={96} w={1060} from="up">
      <div style={{...txt(84, 800, C.text), textAlign: 'right'}}>The Last Line <span style={{color: C.green}}>Returns</span></div>
    </In>
    {void MONO}{void monoStack}
  </>);
};
