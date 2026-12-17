// Scenes for section 4: Outro
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Lbl, Mx, Needle, Magnet, damp, lerp, clamp01, rnd, DEG} from '../motifs';

// ---------------------------------------------------------------- F15 Spread, separation, correlation
const CARDS = [
  {x: 120, c: C.cyan, at: '4.36s', head: 'PCA', l1: 'no labels: keep the spread', m: 'eigenvectors of S', m2: ''},
  {x: 690, c: C.gold, at: '7.84s', head: 'LDA', l1: 'labels: pull the classes apart', m: 'S_W^{−1}S_B', m2: '≤ K − 1 dimensions'},
  {x: 1260, c: C.lilac, at: '15.6s', head: 'CCA', l1: 'two views: line them up', m: 'S_{xx}^{−1}S_{xy}S_{yy}^{−1}S_{yx}', m2: 'λ = ρ^2'},
];
const CW = 540, CY = 236, CH = 290;
const PIV = [960, 820] as const;
const MX = [390, 960, 1530];
const MY = 610;
const ang = (mx: number) => Math.atan2(PIV[1] - MY, mx - PIV[0]) / DEG;
// the rolled-up sheet: points on a spiral band, coloured along the roll
const ROLL = Array.from({length: 260}, (_, i) => {
  const t = 1.2 * Math.PI + (i / 260) * 2.6 * Math.PI + (rnd('rt' + i) - 0.5) * 0.06;
  const r = 34 * t / Math.PI + (rnd('rr' + i) - 0.5) * 14;
  return {x: 960 + r * Math.cos(t), y: 640 - r * Math.sin(t) * 0.92, t: i / 260};
});
export const F15: React.FC = () => {
  const S = useS();
  const dimC = S.lin('s1', 14);
  const endO = 1 - S.lin('37.12s', 18); // fully out before the title at 38.0s
  const toL = S.ease('10.4s', 22), toC = S.ease('17.68s', 22);
  const mxp = lerp(lerp(MX[0], MX[1], toL), MX[2], toC);
  const a0 = 90;
  let na = S.on('5.68s') ? damp(S.f, S.at('5.68s', 6), a0, ang(MX[0]), 1.1, 3.2) : a0;
  if (S.on('10.4s')) na = damp(S.f, S.at('10.4s', 8), ang(MX[0]), ang(MX[1]), 1.1, 3.2);
  if (S.on('17.68s')) na = damp(S.f, S.at('17.68s', 8), ang(MX[1]), ang(MX[2]), 1.1, 3.2);
  const lowO = (1 - S.lin('s1', 12));
  const roll = S.lin('30.96s', 14);
  const sq = S.ease('34.92s', 26);
  const sdim = 1 - 0.6 * S.lin('37.12s', 12);
  return (
    <>
      <div style={{opacity: endO}}><H color={C.green}>Spread, separation, correlation</H></div>
      <div style={{opacity: (1 - 0.65 * dimC) * endO}}>
        {CARDS.map((c, i) => S.on(c.at) ? (
          <div key={i} style={{position: 'absolute', left: c.x, top: CY, width: CW, height: CH, borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c.c, 0.5)}`, borderTop: `6px solid ${c.c}`, boxSizing: 'border-box', padding: '22px 28px', opacity: S.lin(c.at, 10)}}>
            <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: c.c}}>{c.head}</div>
            <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, marginTop: 8}}>{c.l1}</div>
            <div style={{fontFamily: MONO, fontSize: 30, color: C.text, marginTop: 22, display: 'inline-block', borderBottom: `4px solid ${S.on('25.52s', i * 8) ? C.green : 'transparent'}`, paddingBottom: 4}}><Mx t={c.m} /></div>
            {c.m2 ? <div style={{fontFamily: MONO, fontSize: 28, color: C.dim, marginTop: 14}}><Mx t={c.m2} /></div> : null}
          </div>
        ) : null)}
      </div>
      {/* one needle, three magnets */}
      {lowO > 0 ? <div style={{opacity: lowO}}>
        <Svg>
          <circle cx={PIV[0]} cy={PIV[1]} r={150} fill="none" stroke={rgba(C.dim, 0.4)} strokeWidth={2} strokeDasharray="4 8" />
          {S.on('5.68s') ? <Magnet x={mxp} y={MY} w={170} h={52} c={C.red} ang={0} o={S.lin('5.68s', 8)} /> : null}
          <Needle x={PIV[0]} y={PIV[1]} ang={na} L={130} w={20} c={C.green} />
        </Svg>
        <Illus x={PIV[0] + 170} y={PIV[1] + 40} t="illustration" />
        <Lbl at="25.52s" d={20} x={960} y={PIV[1] + 150} center width={1500} s={30} w={600} c={C.text}>same needle (an eigenvector), a different magnet (the matrix)</Lbl>
      </div> : null}
      {/* s1: a rolled-up sheet, squashed by a straight projection */}
      {S.on('30.96s') ? <div style={{opacity: endO}}><Svg>
        <g opacity={roll * sdim}>
          {ROLL.map((p, i) => <circle key={i} cx={p.x} cy={lerp(p.y, 930, sq)} r={6} fill={interpolateColors(p.t, [0, 1], [C.blue, C.gold])} opacity={0.85} />)}
        </g>
        {S.on('34.0s') ? <line x1={620} y1={946} x2={lerp(620, 1300, S.ease('34.0s', 12))} y2={946} stroke={C.text} strokeWidth={3} strokeLinecap="round" opacity={sdim} /> : null}
      </Svg>
        <Illus x={1320} y={570} t="illustration" at="30.96s" />
        <Lbl at="30.96s" d={6} x={1320} y={616} s={30} w={600} c={C.dim}>a rolled-up sheet</Lbl>
        <Lbl at="34.92s" d={10} x={1320} y={900} s={30} w={600} c={C.red}>turns land on top of each other</Lbl>
      </div> : null}
      <Lbl at="28.4s" x={120} y={600} s={34} w={600} c={C.text} o={endO}>all of them: straight lines</Lbl>
      {/* s2: the title returns */}
      <Lbl at="38.0s" x={960} y={420} center width={1600} s={120} w={800} c={C.gold}>Pull Apart,</Lbl>
      <Lbl at="39.12s" x={960} y={570} center width={1600} s={120} w={800} c={C.cyan}>Line Up</Lbl>
    </>
  );
};
void clamp01;
