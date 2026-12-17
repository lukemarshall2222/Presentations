// Scenes for section 11: Outro
import React from 'react';
import {C, Svg, rgba, useS} from '../kit';
import {Tx, Wire, Grid, Dict, RuleWall, lerp, txt, CW} from '../motifs';
import {DICT4, DICT5} from './s6';

// ---------------------------------------------------------------- F38: types from terms (one long camera move)
export const F38: React.FC = () => {
  const S = useS();
  const k = (key: string, d = 20) => S.on(key) ? S.ease(key, d) : 0;
  // camera
  const g1 = k('recap', 30), g2 = k('15.6s', 30), pb = k('missing', 30), zm = k('title', 24);
  let tx = -1920 * g1 - 1920 * g2, ty = 0, sc = 1;
  tx = lerp(tx, 0, pb); ty = lerp(0, 360, pb); sc = lerp(1, 1 / 3, pb);
  tx = lerp(tx, 192, zm); ty = lerp(ty, 46, zm); sc = lerp(sc, 0.8, zm);
  // board pieces
  const GX = 455, GY = 240, GCW = 420, GCH = 260, gs = 34;
  const cellL = GX + 170, cellT = GY + 50 + GCH; // the coral cell (types on terms)
  const fan = k('2.64s', 12), pi = S.on('5.04s') ? S.lin('5.04s', 10) : 0, wire = k('5.04s', 16);
  const DX = 1920 + 260, DY = 200;
  const lit = (key: string) => S.on(key) ? S.lin(key, 10) : 0;
  const rows = [...DICT4, DICT5, {l: 'A ⇒ B', r: 'A → B'}, {l: '∀x∈S P(x)', r: '{c|Π}x : S. P x'}]
    .map((r, i) => ({...r, lit: i === 2 ? lit('8.48s') : i === 3 ? lit('10.64s') : i === 5 ? lit('12.64s') : i === 6 ? lit('14.36s') : 0}));
  const right = k('25.84s', 14);
  const dash = k('26.96s', 20);
  const titleK = k('26.96s', 18);
  const sym = ['¬', '∧', '∨', '∃'], symK = ['19.84s', '20.72s', '21.6s', '22.56s'];
  const ps = 32, pcw = CW * ps;
  const piX = cellL + 40, piY = cellT + 130;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 5760, height: 1080, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${sc})`}}>
        <div style={{position: 'absolute', left: 60, top: 120, width: 5640, height: 880, borderRadius: 40, opacity: 1 - zm, border: `4px solid ${rgba(C.line, 1)}`, background: rgba('#ffffff', 0.015)}} />
        {/* the grid */}
        <Grid x={GX} y={GY} cw={GCW} ch={GCH} tl={1} coral={1} fill={0.8} s={gs} right={right} />
        {right > 0 ? [0, 1].map(r => <div key={r} style={{position: 'absolute', left: GX + 170 + GCW + 4, top: GY + 54 + r * GCH, width: GCW - 8, height: GCH - 8, borderRadius: 14, boxShadow: `inset 0 0 40px ${rgba(C.lilac, 0.35 * right)}`, border: `2.5px solid ${rgba(C.lilac, 0.5 * right)}`, boxSizing: 'border-box'}} />) : null}
        <div style={{position: 'absolute', left: GX + 170, top: GY + 50 + 2 * GCH + 14, width: GCW, textAlign: 'center', ...txt(30, 700, C.coral)}}>types depending on terms</div>
        <Tx x={cellL + 40} y={cellT + 40} t="V 0   V 1   V 2" s={ps} c={C.lilac} o={fan} />
        <Tx x={piX} y={piY} t="{c|Π}n : nat. V n" s={ps} o={pi} />
        <Svg>
          <Wire x1={piX + 1.5 * pcw} y1={piY + 2} x2={piX + 12.5 * pcw} y2={piY + 2} h={40} p={wire} />
          {dash > 0 ? <rect x={GX + 164} y={GY + 44} width={2 * GCW + 12} height={2 * GCH + 12} rx={18} fill="none" stroke={C.paper} strokeWidth={4}
            strokeDasharray={`14 12`} opacity={dash} style={{clipPath: `inset(0 ${100 - 100 * dash}% 0 0)`}} /> : null}
        </Svg>
        {/* the Dictionary */}
        <Dict x={DX} y={DY} w={1400} rows={rows} rh={78} s={34} o={1 - zm} />
        {/* the Rule Wall */}
        <RuleWall x={3840 + 100} y={300} o={1 - zm} lit={{appl: lit('16.64s'), abst: lit('17.32s')}} />
      </div>
      {/* outside the board: no place for these */}
      {sym.map((c, i) => S.on(symK[i]) ? (
        <div key={i} style={{position: 'absolute', left: 660 + i * 180, top: 770 + (1 - S.ease(symK[i], 12)) * 20, width: 120, textAlign: 'center', opacity: S.lin(symK[i], 8) * (1 - zm), ...txt(80, 800, C.parch)}}>{c}</div>
      ) : null)}
      <div style={{position: 'absolute', left: 0, top: 900, width: 1920, textAlign: 'center', opacity: S.on('22.56s') ? S.lin('22.56s', 10, 8) * (1 - zm) : 0, ...txt(30, 600, C.dim)}}>no place on the board</div>
      {/* the title */}
      {titleK > 0 ? <div style={{position: 'absolute', left: 0, top: 770 + (1 - titleK) * 24, width: 1920, textAlign: 'center', opacity: titleK}}>
        <div style={{...txt(84, 800, C.paper), letterSpacing: 1}}>Types From Terms</div>
        <div style={{...txt(34, 500, C.dim), marginTop: 10}}>The system λP: types that depend on values, and proofs that are programs</div>
      </div> : null}
    </>
  );
};
