// Scenes for section 1: Why fewer inputs
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Lbl, Txt, lerp, clamp01, smooth, PAPER, INKD, INPUTS, Fm} from '../motifs';

// ---------------------------------------------------------------- S1-1 Five reasons to cut
const PH = {y: 340, w: 300, h: 480, gap: 40, x0: 130};
const phX = (i: number) => PH.x0 + i * (PH.w + PH.gap);
type Pic = React.FC<{x: number; y: number}>;
const PW = 260, PHh = 330;
const Clock: Pic = ({x, y}) => {
  const S = useS();
  const cx = x + 95, cy = y + 130, r = 66;
  const a1 = S.ease('s1', 30, 20), a2 = S.ease('10.96s', 24);
  const arc = (from: number, to: number) => {
    const p = (d: number) => [cx + Math.sin(d * Math.PI / 180) * (r - 12), cy - Math.cos(d * Math.PI / 180) * (r - 12)];
    const [x1, y1] = p(from), [x2, y2] = p(to);
    return `M${x1},${y1} A${r - 12},${r - 12} 0 0 1 ${x2},${y2}`;
  };
  return <g>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.text} strokeWidth={4} />
    {Array.from({length: 12}, (_, k) => <line key={k} x1={cx + Math.sin(k * Math.PI / 6) * (r - 6)} y1={cy - Math.cos(k * Math.PI / 6) * (r - 6)} x2={cx + Math.sin(k * Math.PI / 6) * r} y2={cy - Math.cos(k * Math.PI / 6) * r} stroke={C.text} strokeWidth={3} />)}
    {a1 > 0 ? <path d={arc(0, 1 + 89 * a1)} stroke={C.gold} strokeWidth={9} fill="none" strokeLinecap="round" /> : null}
    {a2 > 0 ? <path d={arc(100, 101 + 89 * a2)} stroke={C.gold} strokeWidth={9} fill="none" strokeLinecap="round" /> : null}
    <line x1={cx} y1={cy} x2={cx} y2={cy - r + 20} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={cx + 30} y2={cy + 10} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
    <rect x={x + 186} y={y + 100} width={58} height={58} rx={6} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
    {[0, 1, 2].map(k => <g key={k}>
      <line x1={x + 196 + k * 19} y1={y + 92} x2={x + 196 + k * 19} y2={y + 100} stroke={C.blue} strokeWidth={3} />
      <line x1={x + 196 + k * 19} y1={y + 158} x2={x + 196 + k * 19} y2={y + 166} stroke={C.blue} strokeWidth={3} />
    </g>)}
  </g>;
};
const Tape: Pic = ({x, y}) => (
  <g>
    <g transform={`rotate(-18 ${x + 130} ${y + 130})`}>
      <rect x={x + 10} y={y + 105} width={240} height={50} rx={4} fill="#e8c35a" />
      {Array.from({length: 24}, (_, k) => <line key={k} x1={x + 18 + k * 10} y1={y + 105} x2={x + 18 + k * 10} y2={y + 105 + (k % 5 === 0 ? 24 : 12)} stroke={INKD} strokeWidth={2} />)}
    </g>
    <line x1={x + 30} y1={y + 220} x2={x + 230} y2={y + 40} stroke={C.red} strokeWidth={9} strokeLinecap="round" />
  </g>
);
const Curves: Pic = ({x, y}) => {
  const S = useS();
  const k = S.ease('20s', 36);
  const A = [[30, 200], [230, 70]], B0 = [[30, 150], [230, 120]], B1 = [[30, 192], [230, 76]];
  const b = [[lerp(B0[0][0], B1[0][0], k), lerp(B0[0][1], B1[0][1], k)], [lerp(B0[1][0], B1[1][0], k), lerp(B0[1][1], B1[1][1], k)]];
  const ptsA = [[50, 175], [95, 170], [140, 128], [190, 112], [220, 70]], ptsB = [[45, 196], [110, 140], [150, 140], [180, 98], [215, 92]];
  return <g>
    {ptsA.map((p, i) => <circle key={'a' + i} cx={x + p[0]} cy={y + p[1]} r={6} fill={C.blue} />)}
    {ptsB.map((p, i) => <circle key={'b' + i} cx={x + p[0]} cy={y + p[1]} r={6} fill={C.gold} />)}
    <line x1={x + A[0][0]} y1={y + A[0][1]} x2={x + A[1][0]} y2={y + A[1][1]} stroke={C.blue} strokeWidth={3.5} />
    <line x1={x + b[0][0]} y1={y + b[0][1]} x2={x + b[1][0]} y2={y + b[1][1]} stroke={C.gold} strokeWidth={3.5} />
  </g>;
};
const Hidden: Pic = ({x, y}) => (
  <g>
    <circle cx={x + 45} cy={y + 62} r={30} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={3.5} strokeDasharray="6 5" />
    {[60, 130, 200].map(bx => {
      const dx = bx - 45, dy = 140, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      return <g key={bx}>
        <line x1={x + 45 + ux * 34} y1={y + 62 + uy * 34} x2={x + bx - ux * 26} y2={y + 202 - uy * 26} stroke={C.violet} strokeWidth={3} />
        <polygon points={`0,0 -14,-7 -14,7`} fill={C.violet} transform={`translate(${x + bx - ux * 22},${y + 202 - uy * 22}) rotate(${Math.atan2(uy, ux) * 180 / Math.PI})`} />
        <circle cx={x + bx} cy={y + 212} r={14} fill={C.blue} />
      </g>;
    })}
  </g>
);
const SCAT = Array.from({length: 22}, (_, i) => { const t = (i * 0.618) % 1, u = (i * 0.37 + 0.2) % 1; return [40 + t * 190, 210 - (t * 140 + (u - 0.5) * 70)]; });
const Scatter: Pic = ({x, y}) => {
  const S = useS();
  const ax = S.ease('32.8s', 18);
  return <g>
    {ax > 0 ? <>
      <line x1={x + 28} y1={y + 232} x2={x + 28 + 210 * ax} y2={y + 232} stroke={C.text} strokeWidth={3} />
      <line x1={x + 28} y1={y + 232} x2={x + 28} y2={y + 232 - 210 * ax} stroke={C.text} strokeWidth={3} />
    </> : null}
    {SCAT.map((p, i) => <circle key={i} cx={x + p[0]} cy={y + p[1]} r={6} fill={C.teal} />)}
  </g>;
};
const PHOTOS: {k: string; Pic: Pic; cap: string; sub?: [string, string]}[] = [
  {k: 's1', Pic: Clock, cap: 'cheaper', sub: ['10.96s', 'to train, and every use']},
  {k: 's2', Pic: Tape, cap: 'never measured', sub: ['14.16s', 'nothing to collect']},
  {k: 's3', Pic: Curves, cap: 'steadier', sub: ['20s', 'two small samples agree']},
  {k: 's4', Pic: Hidden, cap: 'interpretable'},
  {k: 's5', Pic: Scatter, cap: 'plottable'},
];
/** Animation S1-1: five instant photos pinned in a row, each developing (grey lifting) as its reason is spoken. */
export const F03: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.gold}>Five reasons to cut</H>
      <Lbl at="2.56s" x={100} y={232} s={32} w={500} c={C.dim}>a good learner could ignore what it doesn’t need …</Lbl>
      <Svg>
        {PHOTOS.map((ph, i) => {
          if (!S.on('4.88s', i * 4)) return null;
          const p = S.sp('4.88s', i * 4), x = phX(i), y = PH.y + (1 - p) * 30;
          const dev = S.ease(ph.k, 60);
          const rot = [-2.5, 1.5, -1, 2, -1.8][i];
          return (
            <g key={i} opacity={Math.min(1, p * 1.5)} transform={`rotate(${rot} ${x + PH.w / 2} ${y + PH.h / 2})`}>
              <rect x={x + 6} y={y + 10} width={PH.w} height={PH.h} rx={6} fill="rgba(0,0,0,0.45)" />
              <rect x={x} y={y} width={PH.w} height={PH.h} rx={6} fill={PAPER} />
              <rect x={x + 20} y={y + 20} width={PW} height={PHh} fill="#191c22" />
              {dev > 0 ? <ph.Pic x={x + 20} y={y + 55} /> : null}
              <rect x={x + 20} y={y + 20} width={PW} height={PHh} fill="#7d8088" opacity={1 - dev} />
              <circle cx={x + PH.w / 2} cy={y + 4} r={11} fill={C.red} stroke={INKD} strokeWidth={2} />
            </g>
          );
        })}
      </Svg>
      {PHOTOS.map((ph, i) => {
        const rot = [-2.5, 1.5, -1, 2, -1.8][i];
        return (
          <div key={i} style={{position: 'absolute', left: phX(i), top: PH.y + 364, width: PH.w, transform: `rotate(${rot}deg)`, transformOrigin: `${PH.w / 2}px ${PH.h / 2 - 364}px`}}>
            <Lbl at={ph.k} d={30} x={PH.w / 2} y={0} anchor="c" width={PH.w} s={36} w={800} c={INKD}>{ph.cap}</Lbl>
            {ph.sub ? <Lbl at={ph.sub[0]} x={PH.w / 2} y={50} anchor="c" width={PH.w} s={25} w={600} c="#4a4e57">{ph.sub[1]}</Lbl> : null}
          </div>
        );
      })}
      <Lbl at="27.44s" x={phX(3) + 100} y={PH.y + 100} s={24} w={700} c={C.violet} style={{transform: 'rotate(2deg)'}}>a hidden cause</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1-2 Select or extract
const TB = {x: 170, y: 380, cw: 170, hh: 90, rh: 56};
const ROWS = [[5.1, 3.5, 1.4, 0.2], [7.0, 3.2, 4.7, 1.4], [6.3, 3.3, 6.0, 2.5], [5.8, 2.7, 5.1, 1.9]];
const colX = (j: number) => TB.x + j * TB.cw;
const rowY = (r: number) => TB.y + TB.hh + r * TB.rh;
const W1 = ['0.36', '−0.08', '0.86', '0.36'], W2 = ['0.66', '0.73', '−0.17', '−0.08'];
const VX = 910, VW = 110, VY = 380, VH = 66; // the first row, stood up as a column vector
const LENS = {x: 1190, y: rowY(0) + 28};
const ZX = [1300, 1480], ZW = 160;
/** Animation S1-2: the Iris table; barn doors on a studio light close until only x₃ and x₄ stand in the light;
    then the first row's four values pass through a converging lens into a new column z₁ (and z₂), each ray with its weight. */
export const F04: React.FC = () => {
  const S = useS();
  const doors = S.ease('7.84s', 30);
  const back = S.ease('s2', 16);
  const lightO = 1 - back;
  const shadow = doors * (1 - 0.55 * back);
  const vec = S.ease('17.76s', 18);
  const r1 = S.ease('17.76s', 24, 14), r2 = S.ease('20.24s', 24);
  const zO = S.lin('s2', 14, 8);
  const tblR = TB.x + 4 * TB.cw, tblB = rowY(5) - 10;
  // the beam: top at the lamp, bottom across the lit columns
  const bl = lerp(TB.x - 10, colX(2), doors), br = tblR + 10;
  const tl = lerp(470, 520, doors), tr = 600;
  const rays = (W: string[], tx: number, p: number, c: string) => W.map((w, i) => {
    const sx = VX + VW, sy = VY + i * VH + VH / 2 - 2, lx = LENS.x, ly = LENS.y + (i - 1.5) * 40;
    const neg = w.startsWith('−');
    const L1 = Math.hypot(lx - sx, ly - sy), L2 = Math.hypot(tx - lx, LENS.y - ly), L = L1 + L2;
    return <path key={c + i} d={`M${sx},${sy} L${lx},${ly} L${tx},${LENS.y}`} fill="none" stroke={c} strokeWidth={3}
      strokeDasharray={neg ? '9 7' : `${L} ${L}`} strokeDashoffset={neg ? 0 : L * (1 - p)} opacity={neg ? p : 1} />;
  });
  return (
    <>
      <H color={C.blue}>Select or extract</H>
      <Svg>
        {/* the studio light and its beam */}
        {S.on('s1') && lightO > 0 ? <g opacity={S.lin('s1', 12) * lightO}>
          <polygon points={`${tl},300 ${tr},300 ${br},${tblB} ${bl},${tblB}`} fill={rgba('#ffd9a0', 0.13)} />
          <rect x={470} y={246} width={130} height={56} rx={10} fill="#2b2f38" stroke={C.slate} strokeWidth={2.5} />
          <line x1={535} y1={246} x2={535} y2={222} stroke={C.slate} strokeWidth={4} />
          {/* barn doors, hinged at the lamp's lower corners */}
          <line x1={470} y1={302} x2={470 + Math.cos(lerp(110, 30, doors) * Math.PI / 180) * 70} y2={302 + Math.sin(lerp(110, 30, doors) * Math.PI / 180) * 70} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
          <line x1={600} y1={302} x2={600 + Math.cos(70 * Math.PI / 180) * 70} y2={302 + Math.sin(70 * Math.PI / 180) * 70} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
        </g> : null}
        {/* table grid */}
        <rect x={TB.x} y={TB.y} width={4 * TB.cw} height={TB.hh} fill={rgba(C.slate, 0.1)} />
        {[0, 1, 2, 3, 4, 5].map(r => <line key={r} x1={TB.x} y1={rowY(r)} x2={tblR} y2={rowY(r)} stroke={C.line} strokeWidth={2} />)}
        {[0, 1, 2, 3, 4].map(j => <line key={j} x1={colX(j)} y1={TB.y} x2={colX(j)} y2={rowY(5) - 10} stroke={C.line} strokeWidth={2} />)}
        {/* N x d bracket */}
        <path d={`M${TB.x - 16},${rowY(0)} h-12 V${rowY(5) - 10} h12`} fill="none" stroke={C.dim} strokeWidth={3} />
        {/* the shadow of the barn doors on columns x1, x2 */}
        {shadow > 0 ? <rect x={TB.x} y={TB.y} width={2 * TB.cw} height={rowY(5) - 10 - TB.y} fill="#07080a" opacity={0.62 * shadow} /> : null}
        {doors > 0 ? [0, 1].map(j => <line key={j} x1={colX(j) + 30} y1={TB.y + 30} x2={colX(j) + 30 + (TB.cw - 60) * doors} y2={TB.y + 30} stroke={C.red} strokeWidth={4} opacity={1 - back} />) : null}
        {/* row and column outlines */}
        {S.on('2.48s') ? <rect x={TB.x - 4} y={rowY(0) + 2} width={4 * TB.cw + 8} height={TB.rh - 4} rx={8} fill="none" stroke={C.gold} strokeWidth={3.5} opacity={S.lin('2.48s', 10) * (1 - S.lin('s1', 10))} /> : null}
        {S.on('4.16s') ? <rect x={colX(2) + 3} y={TB.y - 4} width={TB.cw - 6} height={rowY(5) - TB.y} rx={8} fill="none" stroke={C.teal} strokeWidth={3.5} opacity={S.lin('4.16s', 10) * (1 - S.lin('s1', 10))} /> : null}

        {/* s2: the extracted columns, the first row as a vector, the lens and the rays */}
        {zO > 0 ? <g opacity={zO}>
          {ZX.map(x => <g key={x}>
            <rect x={x} y={TB.y} width={ZW} height={TB.hh} fill={rgba(C.gold, 0.1)} />
            {[0, 1, 2, 3, 4, 5].map(r => <line key={r} x1={x} y1={rowY(r)} x2={x + ZW} y2={rowY(r)} stroke={C.line} strokeWidth={2} />)}
            <line x1={x} y1={TB.y} x2={x} y2={rowY(5) - 10} stroke={C.line} strokeWidth={2} />
            <line x1={x + ZW} y1={TB.y} x2={x + ZW} y2={rowY(5) - 10} stroke={C.line} strokeWidth={2} />
          </g>)}
        </g> : null}
        {vec > 0 ? <g opacity={vec}>
          {[0, 1, 2, 3].map(i => <rect key={i} x={VX} y={VY + i * VH} width={VW} height={VH - 4} rx={6} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={2} />)}
          <ellipse cx={LENS.x} cy={LENS.y} rx={18} ry={110} fill={rgba(C.teal, 0.14)} stroke={C.teal} strokeWidth={3} />
        </g> : null}
        {r1 > 0 ? <g opacity={1 - 0.6 * S.lin('20.24s', 10)}>{rays(W1, ZX[0], r1, C.gold)}</g> : null}
        {r2 > 0 ? <g>{rays(W2, ZX[1], r2, C.red)}</g> : null}
        {/* the z cells fill with a blend */}
        {r1 >= 1 ? <rect x={ZX[0] + 14} y={rowY(0) + 10} width={ZW - 28} height={TB.rh - 20} rx={6} fill="url(#blend)" opacity={S.lin('17.76s', 10, 36)} /> : null}
        {r2 >= 1 ? <rect x={ZX[1] + 14} y={rowY(0) + 10} width={ZW - 28} height={TB.rh - 20} rx={6} fill="url(#blend)" opacity={S.lin('20.24s', 10, 22)} /> : null}
        <defs><linearGradient id="blend" x1="0" x2="1"><stop offset="0" stopColor={C.blue} /><stop offset="0.5" stopColor={C.gold} /><stop offset="1" stopColor={C.violet} /></linearGradient></defs>
      </Svg>
      {/* table text */}
      {[0, 1, 2, 3].map(j => {
        const dark = j < 2 ? doors * (1 - 0.55 * back) : 0;
        return (
          <div key={j} style={{position: 'absolute', left: colX(j), top: TB.y + 8, width: TB.cw, textAlign: 'center', opacity: 1 - 0.6 * dark}}>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: j < 2 ? C.text : (S.on('10.8s') && !S.on('s2') ? C.gold : C.text)}}>{`x${'₁₂₃₄'[j]}`}</div>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{INPUTS[j]}</div>
          </div>
        );
      })}
      {ROWS.map((row, r) => row.map((v, j) => (
        <div key={r + '-' + j} style={{position: 'absolute', left: colX(j), top: rowY(r) + 10, width: TB.cw, textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 500, color: C.text, opacity: j < 2 ? 1 - 0.6 * doors * (1 - 0.55 * back) : 1}}>{v.toFixed(1)}</div>
      )))}
      {[0, 1, 2, 3].map(j => <div key={'d' + j} style={{position: 'absolute', left: colX(j), top: rowY(4) + 6, width: TB.cw, textAlign: 'center', fontFamily: MONO, fontSize: 32, color: C.dim}}>…</div>)}
      <Txt x={TB.x - 40} y={(rowY(0) + rowY(5)) / 2 - 22} anchor="r" width={160} s={30} mono c={C.dim}>N × d</Txt>
      <Lbl at="2.48s" out="s1" x={tblR + 24} y={rowY(0) + 10} s={28} c={C.gold}>one example</Lbl>
      <Lbl at="4.16s" out="s1" x={colX(2) + TB.cw / 2} y={TB.y - 48} anchor="c" width={300} s={28} c={C.teal}>one input</Lbl>
      <Lbl at="10.8s" out="s2" x={TB.x} y={rowY(5) + 16} s={32} c={C.gold}>petal length · petal width: <span style={{color: C.text}}>still real measurements</span></Lbl>
      {/* s2 */}
      <Lbl at="s2" d={8} x={ZX[0] + ZW / 2} y={TB.y + 18} anchor="c" width={ZW} s={34} mono c={C.gold}>z₁</Lbl>
      <Lbl at="s2" d={8} x={ZX[1] + ZW / 2} y={TB.y + 18} anchor="c" width={ZW} s={34} mono c={C.red}>z₂</Lbl>
      <Lbl at="17.76s" x={VX + VW / 2} y={VY - 44} anchor="c" width={200} s={30} mono c={C.blue}><b>x</b></Lbl>
      {[0, 1, 2, 3].map(i => <Lbl key={i} at="17.76s" x={VX + VW / 2} y={VY + i * VH + 12} anchor="c" width={VW} s={30} mono c={C.text}>{ROWS[0][i].toFixed(1)}</Lbl>)}
      {W1.map((w, i) => <Lbl key={'w1' + i} at="17.76s" d={14 + i * 3} out="20.24s" x={1092} y={(VY + i * VH + VH / 2 + LENS.y + (i - 1.5) * 40) / 2 - 36} anchor="c" width={110} s={24} mono w={700} c={C.gold}>{w}</Lbl>)}
      {W2.map((w, i) => <Lbl key={'w2' + i} at="20.24s" d={i * 3} x={1092} y={(VY + i * VH + VH / 2 + LENS.y + (i - 1.5) * 40) / 2 - 36} anchor="c" width={110} s={24} mono w={700} c={C.red}>{w}</Lbl>)}
      <Lbl at="17.76s" d={30} x={TB.x} y={rowY(5) + 14}><Fm t="z₁ = 0.36x₁ − 0.08x₂ + 0.86x₃ + 0.36x₄" s={32} c={C.gold} /></Lbl>
      <Lbl at="20.24s" d={24} x={TB.x} y={rowY(5) + 64}><Fm t="z₂ = 0.66x₁ + 0.73x₂ − 0.17x₃ − 0.08x₄" s={32} c={C.red} /></Lbl>
      <Lbl at="20.24s" x={(ZX[0] + ZX[1] + ZW) / 2} y={rowY(5) + 14} anchor="c" width={400} s={34} mono c={C.gold}>k = 2 new</Lbl>
      <Lbl at="22.08s" x={(ZX[0] + ZX[1] + ZW) / 2} y={rowY(5) + 64} anchor="c" width={400} s={34} mono c={C.text}>d = 4 old</Lbl>
      <Lbl at="25.68s" x={960} y={rowY(5) + 140} anchor="c" width={1200} s={40} w={800} c={C.text}>a blend, not a measurement</Lbl>
    </>
  );
};
