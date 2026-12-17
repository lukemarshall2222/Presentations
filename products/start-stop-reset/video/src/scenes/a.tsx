// Chapter 0, cold open: 1-1 (three buttons), 1-2 (the rules on the lid, and the title).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {paint} from '../pat';
import {Watch, Lbl, Pill, BRASS, BRASS_D, mix, clamp01, bell} from '../watch';

/** Count shown on the watch in 1-1: 42, ticking once a second from Start until Stop, then 0 after Reset. */
const coldCount = (f: number, start: number, stop: number, reset: number) => {
  if (f >= reset) return 0;
  if (f < start) return 42;
  return 42 + Math.floor((Math.min(f, stop) - start) / 30);
};

// ---------------------------------------------------------------- 1-1 · three buttons
export const S0001: React.FC = () => {
  const S = useS();
  const st = S.at('start', 4), sp = S.at('stop', 4), rs = S.at('reset', 4);
  const press = [bell((S.f - st) / 14), bell((S.f - sp) / 14), bell((S.f - rs) / 14)];
  const count = coldCount(S.f, st + 8, sp + 8, rs + 8);
  const tags: [string, string, number, number][] = [['interrupts', C.orange, 560, 170], ['a task', C.blue, 300, 560], ['shared', C.teal, 1420, 600]];
  return (
    <>
      <Svg><Watch cx={960} cy={560} s={1.05} front={1} count={count} press={press} /></Svg>
      <Lbl at="reset" d={14} x={660} y={900} w={600} c={C.dim} s={28} center out="conc">zero, but still stopped</Lbl>
      {tags.map(([t, c, x, y], i) => <Pill key={t} x={x} y={y} c={c} s={30} mono={false} o={S.lin('conc', 12, 8 + i * 10)}>{t}</Pill>)}
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · the rules on the lid
const RULES: [string, string, string][] = [
  ['tasks', 'a fixed set of tasks, never ending', C.blue],
  ['shared', 'shared data only when protected', C.teal],
  ['prio', 'fixed priorities', C.gold],
  ['wait', 'wait until a time, or on one signal', C.slate],
];
export const S0002: React.FC = () => {
  const S = useS();
  const close = S.ease('title', 24);
  const lidO = S.lin('lid', 14);
  const wx = mix(520, 960, close), wy = mix(600, 680, close), ws = mix(0.78, 0.68, close);
  const PX = 900, PY = 250, PW = 900, PH = 520;
  return (
    <>
      <Svg>
        {/* the hinge from the watch to its lid */}
        <g opacity={lidO * (1 - close)}>
          <rect x={758} y={480} width={150} height={26} rx={8} fill="#3a404c" stroke="#5d6575" strokeWidth={3} />
        </g>
        <Watch cx={wx} cy={wy} s={ws} front={1} count={42} />
      </Svg>
      {/* the lid, with the rules engraved on it */}
      {lidO > 0.01 && close < 0.99 ? (
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: lidO * clamp01(1 - close * 2.2), transform: `scaleX(${1 - 0.5 * close})`, transformOrigin: '0 50%', color: C.text}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: '#2a2f39', border: '5px solid #5d6575', color: C.text}} />
          <div style={{position: 'absolute', left: 36, top: 36, right: 36, bottom: 36, borderRadius: 18, background: BRASS, border: `4px solid ${BRASS_D}`, color: C.text}}>
            {RULES.map(([k, t, c], i) => (
              <div key={k} style={{position: 'absolute', left: 36, top: 34 + i * 72, opacity: S.lin(k, 12), display: 'flex', alignItems: 'center', gap: 18, color: C.text}}>
                <div style={{width: 22, height: 22, borderRadius: 99, background: c, border: '3px solid #3b2d10'}} />
                <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: '#2d220a', whiteSpace: 'nowrap'}}>{t}</div>
              </div>
            ))}
            {/* one annotation line, scratched under them */}
            <div style={{position: 'absolute', left: 36, top: 340, opacity: S.lin('ann', 12), padding: '8px 16px', borderRadius: 10, background: '#111318', fontFamily: MONO, fontSize: 30, whiteSpace: 'pre', color: C.text}}>{paint('--# global in out Display.State;', 'ann')}</div>
          </div>
        </div>
      ) : null}
      <Lbl at="ann" d={16} x={PX} y={PY + PH + 24} c={rgba(C.violet, 0.95)} s={26} out="title">SPARK 2005 style: annotations are <span style={{fontFamily: MONO}}>--#</span> comments</Lbl>
      {/* title */}
      <In at="title" d={8} x={410} y={118} w={1100} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>Start, Stop, Reset</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>A stopwatch in RavenSPARK</T>
        </div>
      </In>
    </>
  );
};
