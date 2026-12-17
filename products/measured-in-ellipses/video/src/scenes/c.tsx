// Chapters 5 to 7: Gaussian classes; simpler and simpler; tuning complexity.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, Ring, rgba, useS} from '../kit';
import {P, CLS, Illus, Lbl, Txt, lerp, clamp01, V2, M2, Pl, toS, ellipsePath, PlaneAxes, Dots, Tiles, Ladder, CarIcon, RUNGS,
  PTS3, M3, S3, PRI3, PRI3B, B3, BOX3, modelCovs, pooled, scorer, boundaries, polyD, DRAG, meanOf, covOf, sampleN,
  TRUE2, SAMPLE2, BOX2, TRUE_LINE, FANS, Model, FIT2, rdaCovs, RDA_GRID, RDA_BEST, PRI2, R_SAME, npdf} from './_shared';

// ---------------------------------------------------------------- shared: the three-class plane
const PL3: Pl = {cx: 740, cy: 600, k: 100};
const m3 = toS(PL3);
const BOXS: [number, number, number, number] = [PL3.cx + BOX3[0] * PL3.k, PL3.cy - BOX3[3] * PL3.k, PL3.cx + BOX3[1] * PL3.k, PL3.cy - BOX3[2] * PL3.k];
const LADDER = {x: 1360, y: 300};
const f2 = (v: number) => v.toFixed(2);
/** Region tint: coarse cells coloured by the winning class. */
const Regions: React.FC<{g: (x: V2) => number[]; o?: number; n?: number; box?: [number, number, number, number]; map?: (p: V2) => V2; cols?: string[]}> = ({g, o = 1, n = 48, box = BOX3, map = m3, cols = CLS}) => {
  const [x0, x1, y0, y1] = box, dx = (x1 - x0) / n, dy = (y1 - y0) / n;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const c: V2 = [x0 + (i + 0.5) * dx, y0 + (j + 0.5) * dy];
    const v = g(c), k = v.indexOf(Math.max(...v));
    const a = map([x0 + i * dx, y0 + (j + 1) * dy]), b = map([x0 + (i + 1) * dx, y0 + j * dy]);
    out.push(<rect key={`${i}_${j}`} x={a[0]} y={a[1]} width={b[0] - a[0] + 0.6} height={b[1] - a[1] + 0.6} fill={cols[k]} />);
  }
  return <g opacity={0.13 * o}>{out}</g>;
};
/** Polylines revealed progressively (a plotter's pen), with the pen head at the tip. */
const Plotter: React.FC<{lines: V2[][]; p: number; map?: (p: V2) => V2; c?: string; w?: number; head?: boolean}> = ({lines, p, map = m3, c = C.text, w = 4, head = true}) => {
  const total = lines.reduce((s, l) => s + l.length, 0);
  let left = Math.round(total * clamp01(p)), tip: V2 | null = null;
  const out = lines.map((l, i) => {
    const k = Math.min(l.length, left); left -= k;
    if (k < 2) return null;
    tip = map(l[k - 1]);
    return <path key={i} d={polyD(l.slice(0, k), map)} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" />;
  });
  const t = tip as V2 | null;
  return <g>{out}{head && t && p < 1 ? <g transform={`translate(${t[0]} ${t[1]})`}><rect x={-14} y={-40} width={28} height={30} rx={5} fill={C.panel2} stroke={C.gold} strokeWidth={3} /><line x1={0} y1={-10} x2={0} y2={0} stroke={C.gold} strokeWidth={4} /></g> : null}</g>;
};
const ClassDots: React.FC<{o?: number[]; pts?: V2[][]}> = ({o = [1, 1, 1], pts = PTS3}) => (
  <g>{pts.map((ps, i) => ps.map((p, j) => { const q = m3(p); return <circle key={`${i}_${j}`} cx={q[0]} cy={q[1]} r={6} fill={CLS[i]} opacity={0.85 * o[i]} />; }))}</g>
);
const Ellipses: React.FC<{covs: M2[]; ms?: V2[]; o?: number; c?: number}> = ({covs, ms = M3, o = 1, c = 1.6}) => (
  <g opacity={o}>{covs.map((S, i) => <path key={i} d={ellipsePath(ms[i], S, c, m3)} fill="none" stroke={CLS[i]} strokeWidth={4} />)}</g>
);
const PlaneBase: React.FC = () => <PlaneAxes box={BOXS} xl="age" yl="income" />;
const covTxt = (S: M2) => [[f2(S[0][0]), f2(S[0][1])], [f2(S[1][0]), f2(S[1][1])]];
const lerpM = (a: M2, b: M2, t: number): M2 => [[lerp(a[0][0], b[0][0], t), lerp(a[0][1], b[0][1], t)], [lerp(a[1][0], b[1][0], t), lerp(a[1][1], b[1][1], t)]];

// ---------------------------------------------------------------- S0501 Each class a cloud
const LUMPS: V2[] = [...sampleN(12, [-3.0, 2.45], [[0.05, 0], [0, 0.05]], 'lumpA'), ...sampleN(12, [-3.0, 0.75], [[0.05, 0], [0, 0.05]], 'lumpB')];
export const S0501: React.FC = () => {
  const S = useS();
  const split = S.on('split') ? S.lin('split', 12) * (1 - S.lin('split', 14, 120)) : 0;
  const lc = covOf(LUMPS), lm = meanOf(LUMPS);
  return (
    <>
      <H color={C.amber}>Each class a cloud</H>
      <Svg>
        <PlaneBase />
        {PTS3.map((ps, i) => ps.map((p, j) => {
          const t = S.sp('burst', i * 14 + (j % 12) * 1.5, {damping: 14});
          if (!S.on('burst', i * 14)) return null;
          const q = m3([lerp(M3[i][0], p[0], t), lerp(M3[i][1], p[1], t)]);
          return <circle key={`${i}_${j}`} cx={q[0]} cy={q[1]} r={6} fill={CLS[i]} opacity={0.85} />;
        }))}
        {M3.map((mm, i) => { const q = m3(mm); return <CarIcon key={i} x={q[0]} y={q[1] - 4} c={CLS[i]} s={S.sp('cars', i * 8)} />; })}
        {split > 0 ? <g opacity={split}>
          {LUMPS.map((p, j) => { const q = m3(p); return <circle key={j} cx={q[0]} cy={q[1]} r={6} fill={C.slate} />; })}
          <path d={ellipsePath(lm, lc, 1.6, m3)} fill="none" stroke={C.slate} strokeWidth={3.5} strokeDasharray="10 8" />
        </g> : null}
      </Svg>
      {['type A', 'type B', 'type C'].map((t, i) => <Lbl key={t} at="cars" d={10 + i * 8} x={m3(M3[i])[0] - 40} y={m3(M3[i])[1] + 22} c={CLS[i]} s={22}>{t}</Lbl>)}
      <In at="burst" d={30} x={1320} y={320} w={520}><T s={30} w={700}>prototype + noise</T><T s={24} w={600} c={C.dim} style={{marginTop: 8}}>each class: one typical buyer, spread by correlated noise</T></In>
      {split > 0 ? <div style={{position: 'absolute', left: m3([-3.4, 3.2])[0], top: m3([0, 3.2])[1] - 6, opacity: split}}><Chip color={C.red} size={24}>two groups: needs a mixture</Chip></div> : null}
      <Illus x={1660} y={950} t="for example" o={S.lin('cars', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0502 The quadratic discriminant (the plotter and the dragged point)
const FEW = PTS3[0].slice(0, 7);
const FAR = (() => { const mm = meanOf(FEW); let b = 0, d = -1; FEW.forEach((p, i) => { const e = Math.hypot(p[0] - mm[0], p[1] - mm[1]); if (e > d) { d = e; b = i; } }); return b; })();
export const S0502: React.FC = () => {
  const S = useS();
  const g = scorer(M3, S3, PRI3);
  // the drag: amber shrinks to 7 points; one is pulled out and released
  const dragOn = S.on('drag');
  const dt = dragOn ? (S.f - S.at('drag', 30)) / 60 : -1;
  const off = dt > 0 && dt < 1 ? Math.sin(Math.PI * dt) : 0;
  const few = FEW.map((p, i) => (i === FAR ? [p[0] + 0.9 * off, p[1] - 0.9 * off] as V2 : p));
  const fewLines = dragOn ? boundaries(scorer([meanOf(few), M3[1], M3[2]], [covOf(few), S3[1], S3[2]], PRI3), BOX3, 56) : [];
  const hand = m3(few[FAR]);
  return (
    <>
      <H color={C.amber}>The quadratic discriminant</H>
      <Svg>
        <PlaneBase />
        {S.on('plot') ? <Regions g={g} o={S.lin('plot', 20, 30) * (dragOn ? 1 - S.lin('drag', 10) : 1)} /> : null}
        <ClassDots o={dragOn ? [0, 1, 1] : [1, 1, 1]} />
        {dragOn ? few.map((p, i) => { const q = m3(p); return <circle key={i} cx={q[0]} cy={q[1]} r={8} fill={P.c1} opacity={S.lin('drag', 10)} />; }) : null}
        <Ellipses covs={S3} o={S.lin('own', 14) * (dragOn ? 0.3 : 1)} />
        {S.on('plot') && !dragOn ? <Plotter lines={B3.quad} p={S.lin('plot', 70)} /> : null}
        {dragOn ? fewLines.map((l, i) => <path key={i} d={polyD(l, m3)} fill="none" stroke={C.text} strokeWidth={4} />) : null}
        {dragOn && off > 0.02 ? <g transform={`translate(${hand[0] + 6} ${hand[1] + 6})`}><path d="M0,0 L0,34 L9,26 L16,42 L22,39 L15,24 L27,24 Z" fill="#eef1f8" stroke={C.bg} strokeWidth={2} /></g> : null}
      </Svg>
      {S3.map((Sx, i) => S.on('own', 8 + i * 8) ? <div key={i} style={{opacity: S.lin('own', 10, 8 + i * 8)}}><Tiles x={1290 + i * 200} y={290} s={76} vals={covTxt(Sx)} c={CLS[i]} fs={19} /></div> : null)}
      <In at="score" x={1300} y={490} w={600}>
        <T s={26} w={700} mono c={C.text}>gᵢ(x) = −(1/2) log |Sᵢ|</T>
        <T s={26} w={700} mono c={C.violet} style={{marginTop: 6}}>  − (1/2)(x − mᵢ)ᵀ Sᵢ⁻¹ (x − mᵢ)</T>
        <T s={26} w={700} mono c={C.text} style={{marginTop: 6}}>  + log P(Cᵢ)</T>
      </In>
      <Lbl at="plot" d={40} x={1300} y={640} c={C.text} s={26}>curved boundaries: quadratic</Lbl>
      {S.on('rung') ? <div style={{opacity: S.lin('rung', 12)}}><Ladder x={1310} y={700} w={110} h={300} lit={[1, 0, 0, 0]} /></div> : null}
      <Lbl at="drag" d={10} x={m3([-3.4, 0])[0]} y={BOXS[1] - 4} c={C.red} s={24}>few examples: one dot moves, the boundary swings</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0503 Share the covariance: a linear discriminant (taut strings)
export const S0503: React.FC = () => {
  const S = useS();
  const Sp = pooled(S3, PRI3);
  const pl = S.ease('pool', 30);
  const covs = S3.map(Sx => lerpM(Sx, Sp, pl));
  const pr = S.on('prior') ? S.ease('prior', 40) : 0;
  const pri = PRI3.map((p, i) => lerp(p, PRI3B[i], pr));
  const g = scorer(M3, modelCovs(S3, PRI3, 'lin'), pri);
  const lines = pr > 0 ? boundaries(g, BOX3, 60) : B3.lin;
  const taut = S.on('taut') ? (S.f - S.at('taut')) / 30 : -1;
  const sag = taut < 0 ? 0 : 60 * Math.exp(-3 * taut) * Math.cos(9 * taut);
  const band = S.on('band') ? (S.f - S.at('band')) / 30 : -1;
  const bp1: V2 = [M3[1][0] - 0.5 + 0.25 * Math.sin(band * 2), M3[1][1] - 0.3 + 0.2 * Math.cos(band * 1.6)];
  const bp2: V2 = [M3[1][0] + 0.9 + 0.2 * Math.cos(band * 1.8), M3[1][1] + 0.1 - 0.25 * Math.sin(band * 2.3)];
  return (
    <>
      <H color={C.amber}>Share the covariance: a linear discriminant</H>
      <Svg>
        <PlaneBase />
        {S.on('taut') ? <Regions g={g} o={S.lin('taut', 16, 20)} /> : null}
        <ClassDots />
        <Ellipses covs={covs} />
        {!S.on('taut') ? B3.quad.map((l, i) => <path key={i} d={polyD(l, m3)} fill="none" stroke={C.text} strokeWidth={4} opacity={1 - S.lin('pool', 20, 20)} />) : null}
        {S.on('taut') ? lines.map((l, i) => {
          const a = m3(l[0]), b = m3(l[l.length - 1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
          return <g key={i}><path d={`M${a[0]},${a[1]} Q${mx + nx * sag},${my + ny * sag} ${b[0]},${b[1]}`} fill="none" stroke={C.text} strokeWidth={4} />
            <circle cx={a[0]} cy={a[1]} r={6} fill={C.gold} /><circle cx={b[0]} cy={b[1]} r={6} fill={C.gold} /></g>;
        }) : null}
        {band >= 0 ? <g opacity={S.lin('band', 10) * (1 - S.lin('rung', 10))}>
          <line x1={m3(bp1)[0]} y1={m3(bp1)[1]} x2={m3(bp2)[0]} y2={m3(bp2)[1]} stroke={C.violet} strokeWidth={5} />
          <circle cx={m3(bp1)[0]} cy={m3(bp1)[1]} r={10} fill={C.violet} /><circle cx={m3(bp2)[0]} cy={m3(bp2)[1]} r={10} fill={C.violet} />
        </g> : null}
      </Svg>
      {S3.map((Sx, i) => {
        const x = lerp(1290 + i * 200, 1490, pl);
        return <div key={i} style={{opacity: i === 0 ? 1 : 1 - pl * 0.999}}><Tiles x={x} y={290} s={76} vals={covTxt(lerpM(Sx, Sp, pl))} c={pl > 0.6 ? P.tile : CLS[i]} fs={20} /></div>;
      })}
      <Lbl at="pool" d={30} x={1440} y={480} c={C.slate} s={24}>pooled: one shared covariance</Lbl>
      <Lbl at="taut" d={30} x={1300} y={540} c={C.text} s={26}>straight boundaries: linear</Lbl>
      {S.on('prior') ? <div style={{position: 'absolute', left: 1300, top: 600}}><Chip color={C.amber} mono size={26}>P(type A) = {pri[0].toFixed(2)}</Chip></div> : null}
      <Lbl at="prior" d={20} x={1300} y={660} c={C.dim} s={22}>the boundary moves toward the less likely classes</Lbl>
      <Lbl at="band" d={10} x={1300} y={700} c={C.violet} s={24}>convex: a band inside a region stays inside</Lbl>
      {S.on('rung') ? <div style={{opacity: S.lin('rung', 12)}}><Ladder x={1310} y={750} w={110} h={260} lit={[0.35, 1, 0, 0]} /></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0601 Drop the correlations: naive Bayes (the eraser)
export const S0601: React.FC = () => {
  const S = useS();
  const Sp = pooled(S3, PRI3), Sd: M2 = [[Sp[0][0], 0], [0, Sp[1][1]]];
  const er = S.lin('erase', 26);
  const up = S.ease('upright', 26);
  const covs = S3.map(() => lerpM(Sp, Sd, up));
  const probe: V2 = [-0.4, -0.5];
  const zx = (probe[0] - M3[0][0]) / Math.sqrt(Sd[0][0]), zy = (probe[1] - M3[0][1]) / Math.sqrt(Sd[1][1]);
  const sum = S.ease('sum', 30);
  const eraserX = 1490 + 92 + lerp(-10, 80, er), eraserY = 290 + 40 + lerp(0, 92, er);
  return (
    <>
      <H color={C.amber}>Drop the correlations: naive Bayes</H>
      <Svg>
        <PlaneBase />
        {S.on('upright') ? <Regions g={scorer(M3, modelCovs(S3, PRI3, 'diag'), PRI3)} o={S.lin('upright', 16, 20)} /> : <Regions g={scorer(M3, modelCovs(S3, PRI3, 'lin'), PRI3)} />}
        <ClassDots />
        <Ellipses covs={covs} />
        {S.on('sum') ? <g opacity={S.lin('sum', 10)}>
          <circle cx={m3(probe)[0]} cy={m3(probe)[1]} r={11} fill={C.gold} stroke={C.bg} strokeWidth={3} />
          <line x1={m3(probe)[0]} y1={m3(probe)[1]} x2={m3([M3[0][0], probe[1]])[0]} y2={m3(probe)[1]} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" />
          <line x1={m3([M3[0][0], probe[1]])[0]} y1={m3(probe)[1]} x2={m3(M3[0])[0]} y2={m3(M3[0])[1]} stroke={C.teal} strokeWidth={3} strokeDasharray="6 6" />
          <rect x={1300} y={640} width={zx * zx * 70 * sum} height={34} rx={6} fill={rgba(C.gold, 0.8)} />
          <rect x={1300 + zx * zx * 70 * sum} y={640} width={zy * zy * 70 * sum} height={34} rx={6} fill={rgba(C.teal, 0.8)} />
        </g> : null}
      </Svg>
      <Tiles x={1490} y={290} s={80} vals={covTxt(Sp)} erase={er} fs={20} />
      {S.on('erase') && er < 1 ? <div style={{position: 'absolute', left: eraserX, top: eraserY, width: 70, height: 36, borderRadius: 8, background: '#f2a7b5', border: '3px solid #c96a7d', transform: 'rotate(-20deg)'}} /> : null}
      <Lbl at="erase" d={30} x={1440} y={480} c={C.dim} s={24}>covariances: zero</Lbl>
      <Lbl at="upright" d={24} x={1300} y={540} c={C.text} s={26}>ellipses line up with the axes</Lbl>
      <Lbl at="sum" d={10} x={1300} y={600} c={C.text} s={24}>a sum over inputs, in standard deviations</Lbl>
      <Lbl at="sum" d={30} x={1300} y={684} c={C.dim} s={22}>age term + income term</Lbl>
      {S.on('rung') ? <div style={{opacity: S.lin('rung', 12)}}><Ladder x={1310} y={720} w={110} h={280} lit={[0.35, 0.35, 1, 0]} /></div> : null}
      <Lbl at="rung" d={14} x={1640} y={970} c={C.gold} s={24} mono>~d²/2 → d</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0602 Equal spread: nearest mean (spirit level, templates, magnets)
export const S0602: React.FC = () => {
  const S = useS();
  const Sp = pooled(S3, PRI3), s2 = (Sp[0][0] + Sp[1][1]) / 2;
  const lev = S.ease('level', 30, 10);
  const h1 = lerp(Sp[0][0], s2, lev), h2 = lerp(Sp[1][1], s2, lev);
  const rd = S.ease('round', 24);
  const covs = S3.map(() => [[lerp(Sp[0][0], s2, rd), 0], [0, lerp(Sp[1][1], s2, rd)]] as M2);
  const probe: V2 = [-0.2, 0.2];
  const d = M3.map(mm => Math.hypot(probe[0] - mm[0], probe[1] - mm[1]));
  const best = d.indexOf(Math.min(...d));
  const tStep = S.on('tmpl') ? Math.min(2, Math.floor((S.f - S.at('tmpl')) / 30)) : -1;
  const mag = S.ease('mag', 40);
  const tmplO = S.on('mag') ? 1 - S.lin('mag', 10) : 1;
  const bubble = (h1 - h2) * 120;
  return (
    <>
      <H color={C.amber}>Equal spread: nearest mean</H>
      <Svg>
        <PlaneBase />
        {S.on('round') ? <Regions g={scorer(M3, modelCovs(S3, PRI3, 'sph'), PRI3)} o={S.lin('round', 16, 20)} /> : <Regions g={scorer(M3, modelCovs(S3, PRI3, 'diag'), PRI3)} />}
        <ClassDots />
        <Ellipses covs={covs} />
        {S.on('round') ? <g opacity={S.lin('round', 12, 26)}>
          <circle cx={m3(probe)[0]} cy={m3(probe)[1]} r={11} fill={C.gold} stroke={C.bg} strokeWidth={3} />
          {M3.map((mm, i) => <line key={i} x1={m3(probe)[0]} y1={m3(probe)[1]} x2={m3(mm)[0]} y2={m3(mm)[1]} stroke={CLS[i]} strokeWidth={i === best ? 5 : 3} strokeDasharray={i === best ? undefined : '8 8'} />)}
        </g> : null}
        {/* the spirit level on two variance bars */}
        <g opacity={1 - S.lin('tmpl', 10)}>
          <rect x={1340} y={560 - h1 * 220} width={90} height={h1 * 220} rx={6} fill={rgba(P.tile, 0.35)} stroke={P.tile} strokeWidth={3} />
          <rect x={1450} y={560 - h2 * 220} width={90} height={h2 * 220} rx={6} fill={rgba(P.tile, 0.35)} stroke={P.tile} strokeWidth={3} />
          <g transform={`rotate(${Math.atan2(-(h2 - h1) * 220, 110) * 180 / Math.PI} 1440 ${560 - ((h1 + h2) / 2) * 220 - 22})`}>
            <rect x={1310} y={560 - ((h1 + h2) / 2) * 220 - 44} width={260} height={30} rx={8} fill="#7fd1c7" stroke="#3a8f86" strokeWidth={3} />
            <rect x={1410} y={560 - ((h1 + h2) / 2) * 220 - 40} width={60} height={22} rx={11} fill="#d8fff8" />
            <ellipse cx={1440 + Math.max(-24, Math.min(24, bubble))} cy={560 - ((h1 + h2) / 2) * 220 - 29} rx={12} ry={7} fill="#ffffff" />
          </g>
          <text x={1385} y={600} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={20}>age</text>
          <text x={1495} y={600} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={20}>income</text>
        </g>
        {/* magnets */}
        {S.on('mag') ? <g opacity={S.lin('mag', 10) * (1 - S.lin('rung', 10))}>
          {[[1360 + 40 * mag, 'x₁', CLS[1]], [1560 - 40 * mag, 'x₂', CLS[1]], [1760 + 50 * mag, 'x₃', CLS[0]]].map(([x, t, c], i) => (
            <g key={i}><circle cx={x as number} cy={500} r={18} fill={c as string} /><text x={x as number} y={460} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24}>{t as string}</text></g>
          ))}
          <path d={`M${1430 + 40 * mag},${560} a30,30 0 0 0 60,0 l0,-26 l-16,0 l0,26 a14,14 0 0 1 -28,0 l0,-26 l-16,0 Z`} fill="#e45b6b" />
        </g> : null}
      </Svg>
      {!S.on('tmpl') ? <Lbl at="level" d={40} x={1330} y={620} c={C.teal} s={24}>equal variances: a level bubble</Lbl> : null}
      <Lbl at="round" d={20} x={1300} y={680} c={C.text} s={26}>circles: plain Euclidean distance</Lbl>
      {/* templates */}
      {S.on('tmpl') ? <div style={{opacity: S.lin('tmpl', 10) * tmplO}}>
        {M3.map((mm, i) => {
          const lit = tStep >= i;
          return (
            <div key={i} style={{position: 'absolute', left: 1300 + i * 190, top: 300, width: 170, height: 130, borderRadius: 14, background: i === best && tStep === 2 ? rgba(CLS[i], 0.4) : C.panel, border: `3px solid ${CLS[i]}`, color: C.text}}>
              <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: CLS[i], padding: '10px 14px'}}>template {['A', 'B', 'C'][i]}</div>
              {lit ? <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, padding: '4px 14px'}}>d = {d[i].toFixed(2)}</div> : null}
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 1300 + Math.min(2, Math.max(0, tStep)) * 190 + 20, top: 450, width: 130, height: 50, borderRadius: 10, background: rgba(C.gold, 0.25), border: `3px solid ${C.gold}`, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.gold, textAlign: 'center', lineHeight: '44px'}}>input</div>
        <Txt x={1300} y={520} c={C.dim} s={22}>nearest mean wins · equal priors</Txt>
      </div> : null}
      <Lbl at="mag" d={20} x={1340} y={590} c={C.text} s={26} mono>D(x₁, x₂) &lt; D(x₁, x₃)</Lbl>
      <Lbl at="mag" d={30} x={1340} y={636} c={C.dim} s={22}>a distance that can be learned</Lbl>
      {S.on('rung') ? <div style={{opacity: S.lin('rung', 12)}}><Ladder x={1310} y={730} w={110} h={270} lit={[0.35, 0.35, 0.35, 1]} /></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0603 The ladder (beads and bowing rungs)
export const S0603: React.FC = () => {
  const S = useS();
  const X = 560, Y = 260, W = 380, HH = 680, gap = HH / 4.4;
  const counts = RUNGS.map(r => r.v);
  const shown = counts.map((n, i) => Math.round(n * S.lin('beads', 40, i * 22)));
  const bow = shown.map(n => n * 0.16);
  return (
    <>
      <H color={C.gold}>The ladder</H>
      <Ladder x={X} y={Y} w={W} h={HH} lit={[1, 1, 1, 1]} bow={bow} labels={false} />
      <Svg>
        {RUNGS.map((r, i) => {
          const yy = Y + gap * (i + 0.7);
          return Array.from({length: shown[i]}, (_, k) => {
            const col = k % 33, row = Math.floor(k / 33);
            const x = X + 32 + col * ((W - 64) / 32), sagY = bow[i] * 0.5 * (1 - ((col - 16) / 16) ** 2) * 2;
            return <circle key={`${i}_${k}`} cx={x} cy={yy - 12 - row * 10 + sagY} r={4} fill={C.gold} />;
          });
        })}
        {S.on('means') ? RUNGS.map((r, i) => {
          const yy = Y + gap * (i + 0.7);
          return Array.from({length: 30}, (_, k) => <circle key={`m${i}_${k}`} cx={X + 40 + k * ((W - 80) / 29)} cy={yy + 26} r={4} fill={C.teal} opacity={S.lin('means', 10, i * 4)} />);
        }) : null}
      </Svg>
      {RUNGS.map((r, i) => (
        <In key={r.k} at="ladder" d={i * 6} x={X + W + 40} y={Y + gap * (i + 0.7) - 30} w={560}>
          <T s={28} w={700}>{r.t}</T>
          <T s={26} w={700} mono c={C.gold}>{r.n}{S.on('beads', 40 + i * 22) ? `  =  ${r.v}` : ''}</T>
        </In>
      ))}
      <Lbl at="beads" d={4} x={X} y={Y - 40} c={C.dim} s={24}>ten inputs, three classes: covariance numbers to estimate</Lbl>
      <Lbl at="means" d={20} x={X + W + 40} y={Y + HH + 10} c={C.teal} s={26}>+ 30 for the means, on every rung</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0701 Bias against variance (split panes and fans)
const PANES: {m: Model; t: string}[] = [{m: 'quad', t: 'each class its own'}, {m: 'lin', t: 'shared'}, {m: 'diag', t: 'shared, axis-aligned'}, {m: 'sph', t: 'shared, one variance'}];
export const S0701: React.FC = () => {
  const S = useS();
  const split = S.ease('panes', 26);
  const fan = S.lin('fan', 30);
  const PW = 500, PH = 330, X0 = 120, Y0 = 250;
  return (
    <>
      <H color={C.gold}>Bias against variance</H>
      {PANES.map((pn, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = lerp(X0 + 260, X0 + col * (PW + 30), split), y = lerp(Y0 + 180, Y0 + row * (PH + 30), split);
        const pl: Pl = {cx: x + PW / 2, cy: y + PH / 2 + 20, k: 62};
        const mp = toS(pl);
        const bright = pn.m === 'lin' && S.on('small');
        return (
          <div key={pn.m} style={{position: 'absolute', left: x, top: y, width: PW, height: PH, borderRadius: 16, overflow: 'hidden', background: C.panel, border: `${bright ? 5 : 2}px solid ${bright ? C.gold : C.line}`, opacity: i === 0 ? 1 : split}}>
            <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
              <g transform={`translate(${-x} ${-y})`}>
                {SAMPLE2.map((ps, c) => ps.map((p, j) => { const q = mp(p); return <circle key={`${c}_${j}`} cx={q[0]} cy={q[1]} r={4.5} fill={[P.c1, P.c2][c]} opacity={0.85} />; }))}
                {TRUE_LINE ? <path d={polyD(TRUE_LINE, mp)} fill="none" stroke={C.text} strokeWidth={3} strokeDasharray="9 8" /> : null}
                {FANS[pn.m].map((l, k) => S.on('fan', k * 3) ? <path key={k} d={polyD(l, mp)} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={0.55 * S.lin('fan', 8, k * 3)} /> : null)}
              </g>
            </svg>
            <div style={{position: 'absolute', left: 14, top: 10, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.text}}>{pn.t}</div>
          </div>
        );
      })}
      <In at="fan" d={20} x={1200} y={270} w={660}><T s={28} w={700} c={C.gold}>gold: eight resamples</T><T s={26} w={600} c={C.dim} style={{marginTop: 6}}>dashed: the true boundary</T></In>
      <Lbl at="fan" d={60} x={1200} y={380} c={C.text} s={26}>top rung: a wide fan · variance</Lbl>
      <Lbl at="fan" d={80} x={1200} y={424} c={C.text} s={26}>bottom rung: tight, but off the line · bias</Lbl>
      <In at="small" x={1200} y={490}><Chip color={C.gold} size={26}>small data: shared often wins</Chip></In>
      {/* standardising */}
      {S.on('std') ? (() => {
        const t = S.ease('std', 30, 30);
        return (
          <div style={{position: 'absolute', left: 1200, top: 590, width: 660, height: 400, opacity: S.lin('std', 12)}}>
            <svg width={660} height={400}>
              <line x1={60} y1={330} x2={600} y2={330} stroke={C.dim} strokeWidth={3} /><line x1={60} y1={330} x2={60} y2={30} stroke={C.dim} strokeWidth={3} />
              <ellipse cx={330} cy={190} rx={120} ry={lerp(4, 120, t)} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={4} />
              {[0, 1, 2, 3, 4].map(k => <text key={k} x={60 + k * 130} y={364} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={20}>{t < 0.5 ? 20 + k * 12 : -2 + k}</text>)}
              {[0, 1, 2].map(k => <text key={k} x={50} y={330 - k * 140} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={18}>{t < 0.5 ? `${30 + k * 30}k` : -1 + k}</text>)}
            </svg>
            <Txt x={70} y={0} c={C.dim} s={22}>{t < 0.5 ? 'raw units: years and dollars' : 'standardised: both in standard deviations'}</Txt>
          </div>
        );
      })() : null}
      <Illus x={X0 + 2 * PW + 30 - 170} y={Y0 + 2 * PH + 46} o={S.lin('panes', 10, 20)} />
    </>
  );
};

// ---------------------------------------------------------------- S0702 Blending the rungs (the triangle and its puck)
const TRI = {q: [380, 900] as V2, l: [1020, 900] as V2, n: [700, 360] as V2};
const bary = (a: number, b: number): V2 => [TRI.q[0] * (1 - a - b) + TRI.l[0] * b + TRI.n[0] * a, TRI.q[1] * (1 - a - b) + TRI.l[1] * b + TRI.n[1] * a];
const PLI: Pl = {cx: 1520, cy: 640, k: 70};
export const S0702: React.FC = () => {
  const S = useS();
  const stops: [string, number, number][] = [['tri', 1 / 3, 1 / 3], ['quad', 0, 0], ['lin', 0, 1], ['nm', 1, 0], ['cv', RDA_BEST.a, RDA_BEST.b]];
  let ab: [number, number] = [1 / 3, 1 / 3];
  stops.forEach(([k, a, b], i) => { if (i > 0 && S.on(k, i === 4 ? 40 : 0)) { const t = S.ease(k, 26, i === 4 ? 40 : 0); const pa = stops[i - 1]; ab = [lerp(pa[1], a, t), lerp(pa[2], b, t)]; } });
  const puck = bary(ab[0], ab[1]);
  const mi = toS(PLI);
  const g = scorer(FIT2.ms, rdaCovs(clamp01(ab[0]), clamp01(ab[1])), PRI2);
  const line = boundaries(g, BOX2, 50)[0];
  const eMin = Math.min(...RDA_GRID.map(c => c.e)), eMax = Math.max(...RDA_GRID.map(c => c.e));
  const shade = S.lin('cv', 20);
  return (
    <>
      <H color={C.gold}>Blending the rungs</H>
      <Svg>
        <defs><clipPath id="tri702"><polygon points={`${TRI.q[0]},${TRI.q[1]} ${TRI.l[0]},${TRI.l[1]} ${TRI.n[0]},${TRI.n[1]}`} /></clipPath></defs>
        {shade > 0 ? <g clipPath="url(#tri702)">{RDA_GRID.map((c, i) => { const p = bary(c.a, c.b); const t = (c.e - eMin) / (eMax - eMin || 1); return <circle key={i} cx={p[0]} cy={p[1]} r={34} fill={t < 0.5 ? C.green : C.red} opacity={shade * (0.08 + 0.3 * Math.abs(t - 0.5) * 2)} />; })}</g> : null}
        <polygon points={`${TRI.q[0]},${TRI.q[1]} ${TRI.l[0]},${TRI.l[1]} ${TRI.n[0]},${TRI.n[1]}`} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={4} opacity={S.lin('tri', 12)} />
        <circle cx={puck[0]} cy={puck[1]} r={22} fill={C.gold} stroke={C.bg} strokeWidth={4} opacity={S.lin('tri', 12, 10)} />
        {/* inset */}
        <rect x={PLI.cx - 260} y={PLI.cy - 230} width={520} height={460} rx={16} fill={C.panel} stroke={C.line} strokeWidth={2} />
        {SAMPLE2.map((ps, c) => ps.map((p, j) => { const q = mi(p); return <circle key={`${c}_${j}`} cx={q[0]} cy={q[1]} r={4.5} fill={[P.c1, P.c2][c]} opacity={0.85} />; }))}
        {line ? <path d={polyD(line, mi)} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
      </Svg>
      <Txt x={TRI.q[0] - 60} y={TRI.q[1] + 18} c={C.amber} s={26}>quadratic</Txt>
      <Txt x={TRI.l[0] - 40} y={TRI.l[1] + 18} c={C.amber} s={26}>linear</Txt>
      <Txt x={TRI.n[0] - 80} y={TRI.n[1] - 52} c={C.amber} s={26}>nearest mean</Txt>
      <In at="tri" d={14} x={1180} y={270} w={700}><T s={28} w={700} mono c={C.text}>Sᵢ′ = α σ²I + β S + (1 − α − β) Sᵢ</T></In>
      <Txt x={PLI.cx - 240} y={PLI.cy - 220} c={C.dim} s={20}>{`α = ${clamp01(ab[0]).toFixed(2)}, β = ${clamp01(ab[1]).toFixed(2)}`}</Txt>
      <Lbl at="cv" d={10} x={1260} y={PLI.cy + 250} c={C.green} s={24}>green: low cross-validation error</Lbl>
      <Illus x={PLI.cx + 80} y={PLI.cy - 222} o={S.lin('tri', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0703 Pause: same centre (side view, lighthouse sweep, pinwheel, flood)
const PL7: Pl = {cx: 640, cy: 620, k: 110};
const TIGHT = sampleN(60, [0, 0], [[0.5, 0], [0, 0.5]], 'tight'), WIDE = sampleN(60, [0, 0], [[2, 0], [0, 2]], 'wide');
const CR1 = sampleN(60, [0, 0], [[2, 0], [0, 0.5]], 'cr1'), CR2 = sampleN(60, [0, 0], [[0.5, 0], [0, 2]], 'cr2');
export const S0703: React.FC = () => {
  const S = useS();
  const m = toS(PL7), c = m([0, 0]);
  const phase = S.on('flood') ? 3 : S.on('cross') ? 2 : 1;
  const sw = S.ease('sweep', 50);
  const R = R_SAME * PL7.k;
  const clip = <clipPath id="c703"><rect x={PL7.cx - 3 * PL7.k} y={PL7.cy - 3 * PL7.k} width={6 * PL7.k} height={6 * PL7.k} rx={14} /></clipPath>;
  const dots = (pts: V2[], col: string, o = 1) => pts.map((p, j) => { const q = m(p); return <circle key={col + j} cx={q[0]} cy={q[1]} r={5.5} fill={col} opacity={0.85 * o} />; });
  const L = 3 * PL7.k;
  return (
    <>
      <H color={C.gold}>Same centre</H>
      <Svg>
        <defs>{clip}</defs>
        <rect x={PL7.cx - L} y={PL7.cy - L} width={2 * L} height={2 * L} rx={14} fill={C.panel} stroke={C.line} strokeWidth={2} />
        <g clipPath="url(#c703)">
          {phase === 1 ? <>
            {S.on('sweep') && sw >= 1 ? <><rect x={PL7.cx - L} y={PL7.cy - L} width={2 * L} height={2 * L} fill={rgba(C.teal, 0.12)} /><circle cx={c[0]} cy={c[1]} r={R} fill={rgba(C.amber, 0.2)} /></> : null}
            {dots(WIDE, P.c2)}{dots(TIGHT, P.c1)}
            {S.on('sweep') ? <>
              <path d={`M${c[0] + R},${c[1]} ${Array.from({length: 61}, (_, i) => { const t = 2 * Math.PI * sw * i / 60; return `L${c[0] + R * Math.cos(t)},${c[1] - R * Math.sin(t)}`; }).join(' ')}`} fill="none" stroke={C.text} strokeWidth={4} />
              {sw < 1 ? <line x1={c[0]} y1={c[1]} x2={c[0] + 3 * L * Math.cos(2 * Math.PI * sw)} y2={c[1] - 3 * L * Math.sin(2 * Math.PI * sw)} stroke={rgba(C.gold, 0.6)} strokeWidth={10} /> : null}
            </> : null}
          </> : null}
          {phase === 2 ? <>
            <g opacity={S.lin('cross', 14)}>
              <polygon points={`${c[0]},${c[1]} ${c[0] + L},${c[1] - L} ${c[0] + L},${c[1] + L}`} fill={rgba(C.amber, 0.18)} />
              <polygon points={`${c[0]},${c[1]} ${c[0] - L},${c[1] - L} ${c[0] - L},${c[1] + L}`} fill={rgba(C.amber, 0.18)} />
              <polygon points={`${c[0]},${c[1]} ${c[0] - L},${c[1] - L} ${c[0] + L},${c[1] - L}`} fill={rgba(C.teal, 0.18)} />
              <polygon points={`${c[0]},${c[1]} ${c[0] - L},${c[1] + L} ${c[0] + L},${c[1] + L}`} fill={rgba(C.teal, 0.18)} />
              <line x1={c[0] - L} y1={c[1] - L} x2={c[0] + L} y2={c[1] + L} stroke={C.text} strokeWidth={4} />
              <line x1={c[0] - L} y1={c[1] + L} x2={c[0] + L} y2={c[1] - L} stroke={C.text} strokeWidth={4} />
            </g>
            {dots(CR1, P.c1)}{dots(CR2, P.c2)}
          </> : null}
          {phase === 3 ? <>
            <rect x={PL7.cx - L} y={PL7.cy - L} width={2 * L * S.ease('flood', 30)} height={2 * L} fill={rgba(C.amber, 0.2)} />
            {dots(sampleN(60, [0, 0], [[1, 0.5], [0.5, 1]], 'sh1'), P.c1)}{dots(sampleN(60, [0, 0], [[1, 0.5], [0.5, 1]], 'sh2'), P.c2)}
          </> : null}
        </g>
        {/* side view */}
        {S.on('side') && phase === 1 ? <g opacity={S.lin('side', 14)}>
          <line x1={1180} y1={720} x2={1820} y2={720} stroke={C.dim} strokeWidth={3} />
          <path d={Array.from({length: 161}, (_, i) => { const v = -3.2 + i * 0.04; return `${i ? 'L' : 'M'}${1500 + v * 95},${720 - npdf(v, 0, Math.sqrt(0.5)) * 560}`; }).join('')} fill="none" stroke={P.c1} strokeWidth={4} />
          <path d={Array.from({length: 161}, (_, i) => { const v = -3.2 + i * 0.04; return `${i ? 'L' : 'M'}${1500 + v * 95},${720 - npdf(v, 0, Math.sqrt(2)) * 560}`; }).join('')} fill="none" stroke={P.c2} strokeWidth={4} />
          {[-1, 1].map(sg => <g key={sg}><line x1={1500 + sg * R_SAME * 95} y1={720} x2={1500 + sg * R_SAME * 95} y2={720 - npdf(R_SAME, 0, Math.sqrt(2)) * 560 - 30} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" />
            <text x={1500 + sg * R_SAME * 95} y={756} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={24}>{(sg * R_SAME).toFixed(2)}</text></g>)}
        </g> : null}
      </Svg>
      <In at="q" d={10} x={1180} y={300} w={680}><T s={34} w={700}>Two classes, exactly the same mean.</T><T s={36} w={800} c={C.gold} style={{marginTop: 14}}>Can any boundary separate them?</T></In>
      {phase === 1 ? <Lbl at="side" d={20} x={1180} y={790} c={C.dim} s={24}>through the centre: tight and tall, wide and low</Lbl> : null}
      {phase === 1 ? <Lbl at="sweep" d={56} x={1180} y={840} c={C.amber} s={26}>inside the circle, the tight class wins</Lbl> : null}
      <Lbl at="cross" d={20} x={1180} y={500} c={C.text} s={26}>crossed shapes: two crossing lines, four wedges</Lbl>
      <Lbl at="flood" d={20} x={1180} y={580} c={C.text} s={26}>same shape too: one class wins everywhere</Lbl>
      <Illus x={PL7.cx + L - 170} y={PL7.cy + L + 14} o={S.lin('q', 10)} />
      <Ring x={1740} y={210} />
    </>
  );
};
