// Scenes for section 5: Outro
import React from 'react';
import {C, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {Lbl, D, mk, pathXY, GRID, U, lerp, Room, Glyph} from '../motifs';

// ---------------------------------------------------------------- S5-1 Who answers, and how (glass walls or solid ones)
const TreeGlyph: React.FC<{w?: number}> = ({w = 100}) => (
  <svg width={w} height={70} viewBox="0 0 100 70">
    <line x1={50} y1={12} x2={25} y2={40} stroke={C.slate} strokeWidth={3} /><line x1={50} y1={12} x2={75} y2={40} stroke={C.slate} strokeWidth={3} />
    <line x1={25} y1={40} x2={12} y2={62} stroke={C.slate} strokeWidth={3} /><line x1={25} y1={40} x2={38} y2={62} stroke={C.slate} strokeWidth={3} />
    <line x1={75} y1={40} x2={62} y2={62} stroke={C.slate} strokeWidth={3} /><line x1={75} y1={40} x2={88} y2={62} stroke={C.slate} strokeWidth={3} />
    {[[50, 12], [25, 40], [75, 40]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={8} fill={C.gold} />)}
  </svg>
);
export const F20: React.FC = () => {
  const S = useS();
  const CX = [200, 740, 1280], CW = 440, CY = 250, CHh = 200;
  const P = mk(200, 560, 1520, 300, [-3.2, 3.2], [-0.3, 3.5]);
  const ax = P.y + P.h;
  const regions = S.lin('15.12s', 12);
  const drop = S.ease('17.12s', 20);
  const s1o = S.lin('21.20s', 12);
  const glyphO = 1 - s1o;
  const coopO = S.lin('21.20s', 12) * (1 - 0.5 * S.lin('22.32s', 12));
  const compO = S.lin('22.32s', 12) * (1 - 0.5 * S.lin('24.64s', 14));
  const coopO2 = S.on('24.64s') ? lerp(0.5, 0.5, 1) : coopO;
  // walls: 0 = none, glass, solid, half
  const glass = S.lin('21.20s', 10), solid = S.lin('22.32s', 10) * (1 - 0.5 * S.lin('24.64s', 14));
  const wallX = [CX[1] - 50, CX[2] - 50];
  const wall = (x: number, y0: number, y1: number, k: string) => glass > 0 ? (
    <g key={k}>
      <rect x={x - 12} y={y0} width={24} height={y1 - y0} rx={4} fill={rgba('#dfe6f5', 0.12 * glass)} stroke={rgba('#dfe6f5', 0.4 * glass)} strokeWidth={2} />
      <rect x={x - 12} y={y0} width={24} height={y1 - y0} rx={4} fill={C.slate} opacity={solid} />
    </g>
  ) : null;
  const glyph = (i: number) => i === 0 ? <Glyph kind="dash" c={U[0]} w={110} /> : i === 1 ? <Glyph kind="line" c={U[1]} w={110} /> : <TreeGlyph w={100} />;
  const keys = ['3.36s', '5.76s', '9.12s'], names = ['bells', 'experts', 'soft trees'], cols = [U[0], U[1], C.slate];
  return (
    <>
      <H color={C.slate}>Who answers, and how</H>
      <Svg>
        {/* regions under the corridor */}
        {regions > 0 ? [0, 1, 2].map(i => <rect key={i} x={CX[i] - 20 + 4} y={CY + CHh + 20} width={CW + 100 - 8} height={ax - (CY + CHh + 20)} rx={10} fill={rgba(cols[i], 0.06 * regions * glyphO)} />) : null}
        {regions > 0 ? <line x1={P.x} y1={ax} x2={P.x + P.w} y2={ax} stroke={C.slate} strokeWidth={3} opacity={regions} /> : null}
        {coopO2 > 0 ? <path d={pathXY(P, GRID, D.moe.coop.y)} fill="none" stroke={C.green} strokeWidth={6} opacity={S.on('24.64s') ? 0.5 : coopO} /> : null}
        {S.on('22.32s') ? <path d={pathXY(P, GRID, D.moe.comp.y)} fill="none" stroke={C.green} strokeWidth={6} strokeDasharray={S.on('24.64s') ? '14 9' : undefined} opacity={S.on('24.64s') ? 0.5 + 0.5 * compO : compO} /> : null}
        {wallX.map((x, i) => wall(x, CY - 10, CY + CHh + 10, 'w' + i))}
        {wall(P.X(0), P.y + 20, ax, 'wp')}
      </Svg>
      {[0, 1, 2].map(i => (
        <In key={i} at={keys[i]} x={CX[i]} y={CY} w={CW} h={CHh}>
          <Room x={0} y={0} w={CW} h={CHh} c={cols[i]} name={names[i]}>
            <div style={{opacity: 1 - drop * 0.6}}>{glyph(i)}</div>
          </Room>
        </In>
      ))}
      {S.on('17.12s') && glyphO > 0 ? [0, 1, 2].map(i => (
        <div key={i} style={{position: 'absolute', left: CX[i] + CW / 2 - 55, top: lerp(CY + 90, ax - 90, drop), opacity: drop * glyphO}}>{glyph(i)}</div>
      )) : null}
      <Lbl at="15.12s" x={P.x} y={ax + 16} c={C.dim} s={26} w={600} out="21.20s">input space, split into regions</Lbl>
      <Lbl at="21.20s" x={P.x} y={ax + 16} c={C.text} s={28} w={700} out="22.32s">cooperating: glass walls, a smooth answer</Lbl>
      <Lbl at="22.32s" x={P.x} y={ax + 16} c={C.text} s={28} w={700} out="24.64s">competing: solid walls, a sharp hand-over</Lbl>
      <Lbl at="24.64s" x={P.x} y={ax + 16} c={C.dim} s={28} w={700}>how much they share is a choice</Lbl>
      <Lbl at="21.20s" x={P.x} y={P.y - 20} c={C.dim} s={24} w={600}>the two experts on the kinked line, trained both ways</Lbl>
      {S.on('29.28s') ? <div style={{position: 'absolute', left: 200, right: 200, top: 940, textAlign: 'center', opacity: S.lin('29.28s', 10), fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>
        How much the units share decides how smooth the answer is.
      </div> : null}
    </>
  );
};
