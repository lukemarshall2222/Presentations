// Scenes for section 6: Outro
import React from 'react';
import {C, FONT, MONO, Svg, rgba, useS} from '../kit';
import {TOY, TM, A1, U1, proj, Lbl, Txt, Fm, lerp, clamp01} from '../motifs';

const LC = {x: 140, y: 250, w: 780, h: 560};
const RC = {x: 1000, y: 250, w: 780, h: 560};
const RCX = 1390, RCY = 520, RS = 62;
/** Animation S6-1: two cards recall the barn doors (select) and the straightened frame (extract); one quiet line for
    the eigenvector machinery; then the cards fade and the teal bracket of spread stretches into the title's rule. */
export const F23: React.FC = () => {
  const S = useS();
  const fade = 1 - S.ease('35.24s', 16);
  const doors = S.ease('3.12s', 22);
  const cen = S.ease('15.04s', 20), rot = S.ease('16.24s', 26);
  const only = S.lin('20.96s', 12);
  const ra = -A1 * rot;
  const pts = TOY.map(p => { const a = p[0] - cen * TM[0], b = p[1] - cen * TM[1]; return [a * Math.cos(ra) - b * Math.sin(ra), a * Math.sin(ra) + b * Math.cos(ra)]; });
  const zs = TOY.map(p => proj(p, U1));
  const z0 = Math.min(...zs), z1 = Math.max(...zs);
  // the bracket: in the card, then stretched into the rule
  const st = S.ease('35.24s', 26);
  const bx0 = lerp(RCX + z0 * RS, 260, st), bx1 = lerp(RCX + z1 * RS, 1660, st), by = lerp(RCY + 170, 640, st);
  const brO = S.lin('23.76s', 10);
  // mini table (left card)
  const TX = 220, TW = 110, TY = 340, TH = 44;
  const axA = A1 + ra;
  return (
    <>
      <Svg>
        <g opacity={fade}>
          {[LC, RC].map((c, k) => <g key={k} opacity={S.lin('0s', 12)}>
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={22} fill={C.panel} stroke={rgba(k ? C.gold : C.blue, 0.5)} strokeWidth={2} />
            <rect x={c.x} y={c.y} width={c.w} height={6} rx={3} fill={k ? C.gold : C.blue} />
          </g>)}
          {/* select: a small table under a light whose barn doors close on two columns */}
          {S.on('3.12s') ? <g opacity={S.lin('3.12s', 10)}>
            <polygon points={`${lerp(TX, TX + 2 * TW, doors)},${TY} ${TX + 4 * TW},${TY} ${TX + 4 * TW},${TY + 5 * TH} ${lerp(TX, TX + 2 * TW, doors)},${TY + 5 * TH}`} fill={rgba('#ffd9a0', 0.14)} />
            {[0, 1, 2, 3, 4, 5].map(r => <line key={r} x1={TX} y1={TY + r * TH} x2={TX + 4 * TW} y2={TY + r * TH} stroke={C.line} strokeWidth={2} />)}
            {[0, 1, 2, 3, 4].map(j => <line key={j} x1={TX + j * TW} y1={TY} x2={TX + j * TW} y2={TY + 5 * TH} stroke={C.line} strokeWidth={2} />)}
            <rect x={TX} y={TY} width={2 * TW} height={5 * TH} fill="#07080a" opacity={0.6 * doors} />
          </g> : null}
          {S.on('9.28s') ? <g opacity={S.lin('9.28s', 10)}>
            {[[0, 0, 1], [1, 0, 0], [0, 1, 0], [1, 1, 1]].map(([i, j, g], k) => <rect key={k} x={820 + i * 26} y={704 + j * 26} width={24} height={24} rx={3} fill={g ? C.gold : C.blue} />)}
          </g> : null}
          {/* extract: the cloud, centred and straightened */}
          {S.on('12.4s') ? <g opacity={S.lin('12.4s', 10)}>
            <path d={`M${RCX - 14},${RCY} h28 M${RCX},${RCY - 14} v28`} stroke={rgba(C.text, 0.7)} strokeWidth={2} />
            {rot > 0 ? <g opacity={rot}>
              <line x1={RCX - Math.cos(axA) * 230} y1={RCY + Math.sin(axA) * 230} x2={RCX + Math.cos(axA) * 230} y2={RCY - Math.sin(axA) * 230} stroke={C.gold} strokeWidth={3.5} />
              <line x1={RCX + Math.sin(axA) * 150} y1={RCY + Math.cos(axA) * 150} x2={RCX - Math.sin(axA) * 150} y2={RCY - Math.cos(axA) * 150} stroke={C.red} strokeWidth={3} opacity={1 - only} />
            </g> : null}
            {pts.map((p, i) => <circle key={i} cx={RCX + p[0] * RS} cy={RCY - p[1] * RS} r={5.5} fill={C.blue} />)}
          </g> : null}
        </g>
        {brO > 0 ? <path d={`M${bx0},${by + 12} v-16 H${bx1} v16`} fill="none" stroke={C.teal} strokeWidth={lerp(3.5, 5, st)} opacity={brO} /> : null}
      </Svg>
      <div style={{opacity: fade}}>
        <Txt x={LC.x + 36} y={LC.y + 26} s={44} w={800} c={C.blue} o={S.lin('3.12s', 10)}>select</Txt>
        {['x₁', 'x₂', 'x₃', 'x₄'].map((t, j) => <Txt key={t} x={TX + j * TW + TW / 2} y={TY + 4} anchor="c" width={TW} s={28} mono w={700} c={C.text} o={S.lin('3.12s', 10) * (j < 2 ? 1 - 0.6 * doors : 1)}>{t}</Txt>)}
        <Lbl at="5.92s" x={LC.x + 36} y={600} s={30} w={600} c={C.text}>judged on validation data</Lbl>
        <Lbl at="7.76s" x={LC.x + 36} y={646} s={30} w={600} c={C.text}>keeps real measurements</Lbl>
        <Lbl at="9.28s" x={LC.x + 36} y={692} s={30} w={600} c={C.dim} width={640} lh={1.2}>can miss inputs that only work together</Lbl>
        <Txt x={RC.x + 36} y={RC.y + 26} s={44} w={800} c={C.gold} o={S.lin('12.4s', 10)}>extract</Txt>
        <Lbl at="15.04s" x={RC.x + 36} y={RC.y + 90} s={28} w={600} c={C.dim}>centre</Lbl>
        <Lbl at="16.24s" x={RC.x + 150} y={RC.y + 90} s={28} w={600} c={C.dim}>· rotate</Lbl>
        <Lbl at="20.96s" x={RC.x + 280} y={RC.y + 90} s={28} w={600} c={C.gold}>· keep the largest</Lbl>
        <Lbl at="20.96s" x={RCX + 240} y={RCY - 50} s={30} mono w={700} c={C.gold}>z₁</Lbl>
        <Lbl at="23.76s" x={RCX} y={RCY + 186} anchor="c" width={500} s={28} w={700} c={C.teal}>the most spread</Lbl>
        <Lbl at="25.96s" x={RC.x + RC.w / 2} y={RC.y + RC.h + 30} anchor="c" width={900} s={32} w={600} c={C.text}><Fm t="Σ[w] = α[w]" s={32} c={C.violet} />: the eigenvector machinery</Lbl>
      </div>
      <Lbl at="37.28s" x={960} y={500} anchor="c" width={1600} s={110} w={800} c={C.text}>Keep the Spread</Lbl>
    </>
  );
};
