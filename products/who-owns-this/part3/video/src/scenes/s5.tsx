// Scenes for section 5: Outro
import React from 'react';
import {C, FONT, MONO, Svg, useS, rgba} from '../kit';
import {Illus} from '../fx';
import {monoStack} from '../palette';
import {Lab, lerp} from '../motifs';

// ---------------------------------------------------------------- S5-1 Safe, and checked early
export const F16: React.FC = () => {
  const S = useS();
  const R0 = 178, CY = 430;
  const cans = [
    {x: 420, c: C.green, name: 'ownership', more: 'one owner; dropped when it goes', at: '3.68s'},
    {x: 960, c: C.violet, name: 'borrowing', more: 'many readers or one writer; always valid', at: '8.08s'},
    {x: 1500, c: C.blue, name: 'slices', more: 'a view into part of a value', at: '15.12s'},
  ];
  const lab = S.ease('2.64s', 14);
  const band = S.ease('20.08s', 22);
  const win = S.sp('25.76s', 0, {damping: 16});
  const notches = Array.from({length: 24}, (_, k) => k);
  return (
    <>
      <Svg>
        {/* the bench */}
        <rect x={150} y={CY - 150} width={1620} height={300} rx={20} fill={rgba(C.slate, 0.06)} stroke={rgba(C.slate, 0.3)} strokeWidth={2} opacity={S.ease(0, 12)} />
        {cans.map((c, i) => {
          const p = S.sp(0, i * 4, {damping: 16});
          return (
            <g key={i} opacity={Math.min(1, p * 1.5)} transform={`translate(${c.x} ${CY + (1 - p) * 30})`}>
              <circle r={R0} fill="#1c1f26" stroke={C.slate} strokeWidth={4} />
              {notches.map(k => <line key={k} x1={Math.cos(k / 24 * 2 * Math.PI) * (R0 - 4)} y1={Math.sin(k / 24 * 2 * Math.PI) * (R0 - 4)} x2={Math.cos(k / 24 * 2 * Math.PI) * (R0 - 14)} y2={Math.sin(k / 24 * 2 * Math.PI) * (R0 - 14)} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />)}
              <circle r={R0 - 22} fill={rgba(c.c, 0.06 + 0.08 * lab)} stroke={rgba(c.c, 0.3 + 0.6 * lab)} strokeWidth={3} />
            </g>
          );
        })}
        {band > 0 ? (
          <rect x={lerp(960, 200, band)} y={CY - R0 - 26} width={lerp(0, 1520, band)} height={2 * R0 + 52} rx={40} fill="none" stroke={C.green} strokeWidth={8} opacity={Math.min(1, band * 2)} />
        ) : null}
        {win > 0 ? (
          <rect x={480 - (1 - win) * 40} y={800 - (1 - win) * 30} width={960 + (1 - win) * 80} height={150 + (1 - win) * 60} rx={18} fill={rgba(C.violet, 0.06)} stroke={C.violet} strokeWidth={5} opacity={Math.min(1, win * 1.4)} />
        ) : null}
      </Svg>
      {cans.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: c.x - 140, top: CY - 110, width: 280, textAlign: 'center', opacity: lab}}>
          <div style={{fontFamily: FONT, fontSize: 42, fontWeight: 800, color: c.c}}>{c.name}</div>
          {S.on(c.at) ? <div style={{marginTop: 16, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.25, opacity: S.ease(c.at, 14)}}>{c.more}</div> : null}
        </div>
      ))}
      {band > 0 ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: CY + R0 + 44, textAlign: 'center', opacity: band}}>
          <span style={{display: 'inline-block', fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.bg, background: C.green, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>
            checked when compiling
            {S.on('22.40s') ? <span style={{opacity: S.ease('22.40s', 10)}}> · no collector</span> : null}
            {S.on('24.00s') ? <span style={{opacity: S.ease('24.00s', 10)}}> · no hand-written frees</span> : null}
          </span>
        </div>
      ) : null}
      <Illus x={150} y={960} at={0} d={8} />
      {win > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: 822, textAlign: 'center', fontFamily: FONT, fontSize: 84, fontWeight: 800, color: C.text, opacity: Math.min(1, win * 1.5), letterSpacing: -1}}>A Window, Not a Copy</div> : null}
    </>
  );
};
