// Scenes for section 10: Outro (S10-1)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Panel, Lamp, lerp, clamp01, txt} from '../motifs';

// S10-1: the directory written line by line as each of five lamps lights; the board darkening to the chicken's lamp
const ROWS: {k: string; head: string; items: [string, string][]}[] = [
  {k: '3.52s', head: 'IRQ:', items: [['5.76s', 'most come back'], ['6.48s', 'faults may not'], ['7.92s', "NMIs can't be switched off"], ['10.28s', 'priority picks who goes first']]},
  {k: 's2', head: 'Save:', items: [['15.76s', 'PC and some registers onto the stack'], ['16.56s', 'latency adds up'], ['18.96s', 'keep handlers short']]},
  {k: 's3', head: 'Look up:', items: [['20.96s', 'an array of function pointers'], ['23.20s', 'number × 4 finds the entry']]},
  {k: 's4', head: 'Call:', items: [['26.64s', 'set a flag, get out'], ['28.60s', 'nothing non-reentrant'], ['29.64s', 'acknowledge it'], ['31.12s', 'check every cause']]},
  {k: 's5', head: 'Restore:', items: [['33.76s', 'put back what you found']]},
];
export const F30: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 230, PW = 1720, PH = 740;
  const LY = (i: number) => PY + 90 + i * 140;
  const dimS = S.ease('35.68s', 12);
  const all = S.on('36.76s') ? Math.sin(Math.PI * S.lin('36.76s', 22)) : 0;
  const dark = S.ease('40.72s', 14);
  const blink = S.on('40.72s') ? Math.sin(Math.PI * S.lin('40.72s', 18, 10)) : 0;
  return (
    <>
      <In at="37.88s" x={100} y={110} w={1720} from="down"><div style={{textAlign: 'center', ...txt(64, 800, C.text)}}>Save, Look Up, Call, Restore</div></In>
      <Svg>
        {S.on('2.32s') ? (
          <g opacity={S.ease('2.32s', 12)}>
            <Panel x={PX} y={PY} w={PW} h={PH} dark={dark * 0.8} />
            {ROWS.map((r, i) => {
              const own = S.on(r.k) ? (S.on(ROWS[i + 1]?.k ?? '35.68s') ? 0.55 : 1) : 0;
              const lit = Math.max(own * (1 - dimS), all);
              const final = i === 0 ? Math.max(lit * (1 - dark), blink) : lit * (1 - dark);
              return (
                <g key={i}>
                  <Lamp x={PX + 100} y={LY(i)} r={34} lit={final} />
                  <text x={PX + 100} y={LY(i) + 11} textAnchor="middle" fill={final > 0.5 ? C.bg : C.dim} fontFamily="JetBrains Mono" fontWeight={800} fontSize={30}>{i + 1}</text>
                  <rect x={PX + 170} y={LY(i) - 50} width={PW - 220} height={100} rx={12} fill={rgba('#f3efe6', 0.03)} stroke={rgba(C.slate, 0.4)} strokeWidth={2} opacity={1 - dark} />
                </g>
              );
            })}
          </g>
        ) : null}
      </Svg>
      {ROWS.map((r, i) => (
        <div key={i} style={{position: 'absolute', left: PX + 196, top: LY(i) - 24, display: 'flex', gap: 18, alignItems: 'baseline', opacity: (1 - 0.6 * dimS) * (1 - dark)}}>
          {S.on(r.k) ? <span style={{...txt(34, 800, C.rose), opacity: S.ease(r.k, 8)}}>{r.head}</span> : null}
          {r.items.map(([k, t], j) => S.on(k) ? <span key={j} style={{...txt(30, 600, C.text), opacity: S.ease(k, 8)}}>{t}{j < r.items.length - 1 ? <span style={{color: C.dim}}>&nbsp;·</span> : null}</span> : null)}
        </div>
      ))}
    </>
  );
};
