// Scenes for section 0: Cold open
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {CA, CB, MU, WP, WL, ANG_P, ANG_L, Cloud, Needle, Rail, Lbl, Txt, Bracket, damp, toS, dot, lerp, clamp01, shareAt, midT, proj, rnd, DEG, Pl} from '../motifs';

// ---------------------------------------------------------------- F01 The direction PCA picks
const PL0: Pl = {cx: 600, cy: 505, k: 96};
const R1 = 872, R2 = 964, RK = 96;
export const F01: React.FC = () => {
  const S = useS();
  const mu = toS(PL0, MU);
  const RC = mu[0];
  // drawing order along the clouds' length
  const rankA = CA.map((p, i) => [dot(p, WP), i]).sort((a, b) => a[0] - b[0]).map(r => r[1]);
  const rankB = CB.map((p, i) => [dot(p, WP), i]).sort((a, b) => a[0] - b[0]).map(r => r[1]);
  const posA: number[] = [], posB: number[] = [];
  rankA.forEach((i, r) => (posA[i] = r)); rankB.forEach((i, r) => (posB[i] = r));
  const cloudO = (i: number, c: number) => (c === 0 ? S.lin('1.12s', 6, posA[i] * 1.2) : S.lin('1.76s', 6, posB[i] * 1.4));
  // the needle
  const nOn = S.on('s1');
  const toPca = S.ease('8.96s', 22);
  const ang0 = lerp(90, ANG_P, toPca);
  const ang = S.on('20.48s') ? damp(S.f, S.at('20.48s'), ANG_P, ANG_L) : ang0;
  const green = S.lin('20.48s', 26);
  const nCol = interpolateColors(green, [0, 1], [C.cyan, C.green]);
  // the PCA axis: runs out, then (after the drop) swings down to become rail 1
  const zA = CA.map(p => dot([p[0] - MU[0], p[1] - MU[1]], WP)), zB = CB.map(p => dot([p[0] - MU[0], p[1] - MU[1]], WP));
  const axP = S.ease('10.88s', 22);
  const drop = S.ease('12.4s', 22);
  const swing = S.ease('13.56s', 32);
  const axAng = lerp(ANG_P, 0, swing);
  const axC: [number, number] = [lerp(mu[0], RC, swing), lerp(mu[1], R1, swing)];
  const ar = -axAng * DEG;
  const AL = 5.2 * RK;
  const ux = Math.cos(ar), uy = Math.sin(ar);
  const onAxis = (z: number, side: number): [number, number] => [axC[0] + ux * z * RK - uy * side * 14 * swing, axC[1] + uy * z * RK + ux * side * 14 * swing];
  // where a cloud point lands on the tilted axis, before the swing
  const foot = (z: number): [number, number] => [mu[0] + Math.cos(-ANG_P * DEG) * z * RK, mu[1] + Math.sin(-ANG_P * DEG) * z * RK];
  // threshold sweep on rail 1
  const tMid = midT(WP) - dot(MU, WP);
  const sweep = S.ease('16.8s', 64);
  const zLeft = -5.0;
  const tz = lerp(zLeft, tMid, sweep);
  const share = shareAt(WP, tz + dot(MU, WP));
  // rail 2: across the clouds
  const zA2 = CA.map(p => dot([p[0] - MU[0], p[1] - MU[1]], WL)), zB2 = CB.map(p => dot([p[0] - MU[0], p[1] - MU[1]], WL));
  const d2 = (i: number) => S.ease('23.04s', 26, (i % 12) * 0.8);
  const lo1 = Math.min(...zA, ...zB), hi1 = Math.max(...zA, ...zB);
  const brG = S.lin('29.04s', 14);
  return (
    <>
      <H color={C.cyan}>The direction PCA picks</H>
      <Svg>
        <Cloud pl={PL0} o={cloudO} />
        {/* the PCA axis line, then rail 1 */}
        {axP > 0 ? <line x1={axC[0] - ux * AL * axP} y1={axC[1] - uy * AL * axP} x2={axC[0] + ux * AL * axP} y2={axC[1] + uy * AL * axP} stroke={swing > 0.98 ? C.slate : C.cyan} strokeWidth={3} strokeLinecap="round" opacity={0.85} /> : null}
        {/* perpendicular drops, while the copies slide */}
        {S.on('12.4s') && drop < 1 ? [...CA.map((p, i) => [p, zA[i]] as const), ...CB.map((p, i) => [p, zB[i]] as const)].map(([p, z], i) => {
          const q = toS(PL0, p as any), f = foot(z);
          return <line key={i} x1={q[0]} y1={q[1]} x2={f[0]} y2={f[1]} stroke={C.dim} strokeWidth={1.5} opacity={0.5 * (1 - drop)} />;
        }) : null}
        {S.on('12.4s') ? <>
          {CA.map((p, i) => {
            const q = toS(PL0, p), f = foot(zA[i]), r = onAxis(zA[i], -1);
            const x = swing > 0 ? r[0] : lerp(q[0], f[0], drop), y = swing > 0 ? r[1] : lerp(q[1], f[1], drop);
            return <circle key={'a' + i} cx={x} cy={y} r={6} fill={C.blue} opacity={0.85} />;
          })}
          {CB.map((p, i) => {
            const q = toS(PL0, p), f = foot(zB[i]), r = onAxis(zB[i], 1);
            const x = swing > 0 ? r[0] : lerp(q[0], f[0], drop), y = swing > 0 ? r[1] : lerp(q[1], f[1], drop);
            return <circle key={'b' + i} cx={x} cy={y} r={6} fill={C.gold} opacity={0.85} />;
          })}
        </> : null}
        {/* the threshold tick */}
        {S.on('16.8s') ? <line x1={RC + tz * RK} y1={R1 - 34} x2={RC + tz * RK} y2={R1 + 34} stroke={C.text} strokeWidth={4} /> : null}
        {/* rail 2 */}
        {S.on('23.04s') ? <line x1={RC - AL} y1={R2} x2={RC + AL} y2={R2} stroke={C.slate} strokeWidth={3} strokeLinecap="round" opacity={S.lin('23.04s', 10)} /> : null}
        {S.on('23.04s') ? <>
          {CA.map((p, i) => { const q = toS(PL0, p), t = d2(i); return <circle key={'c' + i} cx={lerp(q[0], RC + zA2[i] * RK, t)} cy={lerp(q[1], R2 - 14, t)} r={6} fill={C.blue} opacity={0.85 * clamp01(t * 3)} />; })}
          {CB.map((p, i) => { const q = toS(PL0, p), t = d2(i + 5); return <circle key={'d' + i} cx={lerp(q[0], RC + zB2[i] * RK, t)} cy={lerp(q[1], R2 + 14, t)} r={6} fill={C.gold} opacity={0.85 * clamp01(t * 3)} />; })}
        </> : null}
        {/* the most-variance bracket over rail 1 */}
        {S.on('26.56s') ? <g opacity={S.lin('26.56s', 10)}><Bracket x0={RC + lo1 * RK} x1={RC + hi1 * RK} y={R1 - 38} c={brG > 0 ? (brG < 1 ? C.cyan : C.dim) : C.cyan} up o={1 - 0.55 * brG} w={4} /></g> : null}
        {nOn ? <Needle x={mu[0]} y={mu[1]} ang={ang} L={150} c={nCol} o={S.lin('s1', 10)} /> : null}
      </Svg>
      <Illus x={120} y={256} t="one simulation" at="1.12s" />
      <Lbl at="8.96s" d={10} out="20.48s" x={1050} y={300} c={C.cyan} s={32} w={700}>most spread (PCA)</Lbl>
      <Lbl at="15.36s" x={1110} y={R1 - 22} c={C.cyan} s={26} w={700}>along the clouds</Lbl>
      <Lbl at="23.04s" x={1110} y={R2 - 22} c={C.green} s={26} w={700}>across the clouds</Lbl>
      {/* readouts */}
      {S.on('16.8s') ? <Txt x={1400} y={R1 - 50} s={56} w={700} mono c={S.on('18.96s') ? C.red : C.text}>{`${Math.round((S.on('18.96s') ? shareAt(WP, midT(WP)) : share) * 100)} %`}</Txt> : null}
      <Lbl at="16.8s" x={1570} y={R1 - 36} s={26} c={C.dim}>{S.on('18.96s') ? 'threshold midway' : 'threshold'}</Lbl>
      <Lbl at="18.96s" x={1570} y={R1 - 2} s={26} c={C.red} w={700}>a coin toss: 50 %</Lbl>
      <Lbl at="25.12s" x={1400} y={R2 - 50} s={56} w={700} mono c={C.green}>100 %</Lbl>
      <Lbl at="26.56s" x={1110} y={R1 - 70} s={26} w={700} c={S.on('29.04s') ? C.dim : C.cyan}>most variance</Lbl>
      <Lbl at="31.2s" x={1110} y={470} s={42} w={700} c={C.green}>the labels choose</Lbl>
      <Lbl at="31.2s" d={4} x={1110} y={524} s={42} w={700} c={C.green}>the direction</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F02 Title: Pull Apart, Line Up
const TitleMagnet: React.FC<{x: number; y: number; word: string; nRight: boolean; o: number}> = ({x, y, word, nRight, o}) => {
  const W = 360, Hh = 112, cap = 46;
  const N = <div style={{width: cap, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.bg}}>N</div>;
  const Sx = <div style={{width: cap, background: '#5a6070', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.paper}}>S</div>;
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y, width: W, height: Hh, display: 'flex', borderRadius: 14, overflow: 'hidden', border: `2px solid ${rgba(C.gold, 0.6)}`, opacity: o, background: C.panel2}}>
      {nRight ? Sx : N}
      <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 72, color: C.text}}>{word}</div>
      {nRight ? N : Sx}
    </div>
  );
};
export const F02: React.FC = () => {
  const S = useS();
  const push = S.sp('0.48s', 0, {damping: 13, stiffness: 120});
  const gap = 140 * push;
  const needles = Array.from({length: 7}, (_, i) => ({x: 960 - 3 * 116 + i * 116, a0: -180 + 360 * rnd('nd' + i), fq: 1.1 + 0.5 * rnd('nf' + i)}));
  // left card: two little clouds
  const dots = Array.from({length: 14}, (_, i) => ({u: (rnd('cu' + i) - 0.5) * 120, v: (rnd('cv' + i) - 0.5) * 110}));
  const sep = S.ease('10.52s', 24);
  // right card: two views, points on one line
  const RX0 = 1030, RX1 = 1750, RY0 = 860, RY1 = 690;
  const lineY = (x: number) => lerp(RY0, RY1, (x - RX0) / (RX1 - RX0));
  const ptsX = [1080, 1130, 1180, 1240, 1300].map((x, i) => [x, lineY(x) + (rnd('px' + i) - 0.5) * 22]);
  const ptsY = [1480, 1540, 1590, 1650, 1700].map((x, i) => [x, lineY(x) + (rnd('py' + i) - 0.5) * 22]);
  const ln = S.ease('19.44s', 24);
  return (
    <>
      <TitleMagnet x={960 - 180 - gap / 2} y={120} word="Pull" nRight o={S.lin(0, 8)} />
      <TitleMagnet x={960 + 180 + gap / 2} y={120} word="Apart" nRight={false} o={S.lin('0.48s', 6)} />
      <Lbl at="1.04s" x={960} y={254} center width={900} s={76} w={800} c={C.cyan}>Line Up</Lbl>
      <Svg>
        {S.on('1.04s') ? needles.map((n, i) => (
          <Needle key={i} x={n.x} y={392} ang={damp(S.f, S.at('1.04s', 2), n.a0, 0, n.fq, 3.6)} L={44} w={12} c={C.cyan} o={S.lin('1.04s', 6)} />
        )) : null}
      </Svg>
      <Illus x={1500} y={378} t="illustration" at="1.04s" />
      <Lbl at="2.32s" x={960} y={428} center width={1400} s={36} w={500} c={C.dim}>Projections that use more than the inputs</Lbl>
      {/* the two cards */}
      {S.on('5.68s') ? <div style={{position: 'absolute', left: 130, top: 500, width: 800, height: 400, opacity: S.lin('5.68s', 10), borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.5)}`, borderTop: `6px solid ${C.gold}`, boxSizing: 'border-box'}} /> : null}
      {S.on('12.32s') ? <div style={{position: 'absolute', left: 990, top: 500, width: 800, height: 400, opacity: S.lin('12.32s', 10), borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.lilac, 0.5)}`, borderTop: `6px solid ${C.lilac}`, boxSizing: 'border-box'}} /> : null}
      <Lbl at="5.68s" x={170} y={528} s={50} w={800} c={C.gold}>pull apart</Lbl>
      <Lbl at="5.68s" d={4} x={170} y={592} s={32} w={500} c={C.text}>linear discriminant analysis</Lbl>
      {S.on('8.4s') ? <>
        <div style={{position: 'absolute', left: 840, top: 640 - (1 - S.sp('8.4s')) * 30, opacity: S.lin('8.4s', 6), padding: '6px 16px', borderRadius: 10, background: C.blue, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 26}}>label</div>
        <div style={{position: 'absolute', left: 840, top: 700 - (1 - S.sp('8.4s', 4)) * 30, opacity: S.lin('8.4s', 6, 4), padding: '6px 16px', borderRadius: 10, background: C.gold, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 26}}>label</div>
      </> : null}
      <Svg>
        {S.on('5.68s') ? dots.map((d, i) => <g key={i} opacity={S.lin('5.68s', 10, 6)}>
          <circle cx={480 - 40 * sep + d.u - 130 * sep} cy={780 + d.v} r={9} fill={C.blue} opacity={0.9} />
          <circle cx={480 + 40 * sep + d.u * 0.95 + 130 * sep} cy={780 - d.v * 0.9} r={9} fill={C.gold} opacity={0.9} />
        </g>) : null}
        {S.on('15.44s') ? <g opacity={S.lin('15.44s', 10)}>
          <rect x={1040} y={680} width={310} height={200} rx={12} fill={rgba(C.blue, 0.08)} stroke={rgba(C.blue, 0.6)} strokeWidth={2} />
          <rect x={1430} y={680} width={310} height={200} rx={12} fill={rgba(C.lilac, 0.08)} stroke={rgba(C.lilac, 0.6)} strokeWidth={2} />
          {ptsX.map((p, i) => <circle key={'x' + i} cx={p[0]} cy={p[1]} r={9} fill={C.blue} />)}
          {ptsY.map((p, i) => <circle key={'y' + i} cx={p[0]} cy={p[1]} r={9} fill={C.lilac} />)}
        </g> : null}
        {ln > 0 ? <line x1={RX0} y1={RY0} x2={lerp(RX0, RX1, ln)} y2={lineY(lerp(RX0, RX1, ln))} stroke={C.cyan} strokeWidth={4} strokeLinecap="round" /> : null}
        {S.on('22.56s') ? <g opacity={S.lin('22.56s', 10)}>
          <line x1={530} y1={900} x2={530} y2={930} stroke={C.green} strokeWidth={3} />
          <line x1={1390} y1={900} x2={1390} y2={930} stroke={C.green} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Illus x={190} y={852} t="illustration" at="10.52s" />
      <Lbl at="15.44s" x={1056} y={688} s={28} w={700} mono c={C.blue}>x</Lbl>
      <Lbl at="15.44s" x={1446} y={688} s={28} w={700} mono c={C.lilac}>y</Lbl>
      <Lbl at="12.32s" x={1030} y={528} s={50} w={800} c={C.lilac}>line up</Lbl>
      <Lbl at="12.32s" d={4} x={1030} y={592} s={32} w={500} c={C.text}>canonical correlation analysis</Lbl>
      {S.on('22.56s') ? <div style={{position: 'absolute', left: 330, top: 928, width: 1260, height: 66, borderRadius: 16, background: rgba(C.green, 0.12), border: `2px solid ${rgba(C.green, 0.7)}`, opacity: S.lin('22.56s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 34, color: C.green}}>an eigenvector problem</div> : null}
    </>
  );
};
