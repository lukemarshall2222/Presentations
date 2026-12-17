// Scenes for section 6: Outro
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Ax, X, Y, Shore, Lamp, Pool, Lbl, mx, lerp, bell, kc, M6, S6, W6, Harbour, RuleCard} from '../motifs';

const A19: Ax = {x0: 150, x1: 1350, lo: -3.2, hi: 3.2, base: 600, k: 190};
const g8 = (x: number) => { const p = M6.map((m, h) => bell(x, m, S6[h])); const t = p.reduce((a, b) => a + b, 0) || 1; return p.map(v => v / t); };
const LIGHTS = [{x: 260, k: '4.16s', t: 'local'}, {x: 560, k: '6.08s', t: 'fast'}, {x: 860, k: '10.08s', t: 'readable'}, {x: 1160, k: '15.44s', t: 'normalised'}];
const LY = 960;
const WY = (w: number) => 300 - w * 50;

export const F19: React.FC = () => {
  const S = useS();
  const one = S.ease('4.16s', 14);
  const fillP = S.lin('15.44s', S.at('20.48s') - S.at('15.44s'));
  const lev = S.ease('23.44s', 16);
  const tilt = S.ease('29.04s', 18);
  const dimAll = 1 - 0.6 * S.lin('32.96s', 18);
  const TH = 120 * fillP;
  // stacked partition band under the shore
  const band: string[] = [];
  if (fillP > 0) for (let h = 0; h < 8; h++) {
    let up = '', dn = '';
    for (let i = 0; i <= 240; i++) {
      const x = -3.2 + (6.4 * i) / 240, g = g8(x), below = g.slice(0, h).reduce((s, v) => s + v, 0);
      up += `${i ? 'L' : 'M'}${X(A19, x).toFixed(1)},${(A19.base + 16 + below * TH).toFixed(1)}`;
      dn = `L${X(A19, x).toFixed(1)},${(A19.base + 16 + (below + g[h]) * TH).toFixed(1)}` + dn;
    }
    band.push(up + dn + 'Z');
  }
  return (
    <>
      <H color={C.gold}>One bell per patch</H>
      <Svg>
        <g opacity={dimAll}>
          <Shore a={A19} water={150} />
          {band.map((d, h) => <path key={'b' + h} d={d} fill={rgba(kc(h), 0.5)} />)}
          {M6.map((m, h) => <Pool key={h} a={A19} m={m} s={S6[h]} c={kc(h)} fill={h === 4 ? 0.14 + 0.2 * one : 0.12} stroke={h === 4 ? 3 + 2 * one : 3} />)}
          {M6.map((m, h) => <Lamp key={'L' + h} a={A19} m={m} h={40} />)}
          {/* one number per patch */}
          {lev > 0 ? M6.map((m, h) => {
            const t = h === 5 ? tilt * 14 : 0;
            return <line key={'w' + h} x1={X(A19, m) - 34} y1={WY(W6[h])} x2={X(A19, m) + 34} y2={WY(W6[h])} stroke={C.blue} strokeWidth={6} strokeLinecap="round" opacity={lev} transform={`rotate(${-t} ${X(A19, m)} ${WY(W6[h])})`} />;
          }) : null}
        </g>
        {LIGHTS.map((l, i) => <Harbour key={i} x={l.x} y={LY} sc={0.55} lit={S.ease(l.k, 14) * dimAll} />)}
      </Svg>
      {LIGHTS.map((l, i) => <Lbl key={i} at={l.k} x={l.x + 30} y={LY - 46} c={C.gold} s={30} w={700}>{l.t}</Lbl>)}
      {S.on('10.08s') ? <RuleCard x={1236} y={784} s={22} o={S.lin('10.08s', 12) * dimAll} /> : null}
      <Lbl at="20.48s" x={1380} y={A19.base + 40} c={C.text} s={28} w={600}>fully to someone</Lbl>
      <Lbl at="23.44s" x={1390} y={250} c={C.blue} s={30} w={700}>{mx('w_h: one number per patch')}</Lbl>
      <Lbl at="29.04s" x={X(A19, M6[5]) + 44} y={WY(W6[5]) - 46} c={C.text} s={40} w={800}>?</Lbl>
    </>
  );
};
