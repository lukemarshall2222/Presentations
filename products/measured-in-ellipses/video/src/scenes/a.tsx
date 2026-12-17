// Chapters 0 to 2: cold open; many measurements; mean and covariance.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, Ring, rgba, useS} from '../kit';
import {P, Illus, Lbl, Txt, lerp, clamp01, V2, Pl, toS, ellipsePath, CLOUD, SIG, A_PT, B_PT, NEAR_A, NEAR_B, PlaneAxes, Dots, Tiles, PARA, TABLE, covOf, AGE, INC, VAR_AGE, VAR_INC, COV_AI, RHO, eig2} from './_shared';

// ---------------------------------------------------------------- shared: the cold-open plane and its compass circle
export const PL0: Pl = {cx: 860, cy: 590, k: 112};
export const BOX0: [number, number, number, number] = [PL0.cx - 3.3 * PL0.k, PL0.cy - 3.2 * PL0.k, PL0.cx + 3.4 * PL0.k, PL0.cy + 3.2 * PL0.k];
const m0 = toS(PL0);
/** The compass: needle at the centre, pencil on the circle at angle th (radians, y up). */
const Compass: React.FC<{c: V2; r: number; th: number; o?: number}> = ({c, r, th, o = 1}) => {
  const px = c[0] + r * Math.cos(th), py = c[1] - r * Math.sin(th);
  const mx = (c[0] + px) / 2, my = (c[1] + py) / 2;
  const hx = mx, hy = my - 190;
  return (
    <g opacity={o}>
      <line x1={hx} y1={hy} x2={c[0]} y2={c[1]} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
      <line x1={hx} y1={hy} x2={px} y2={py} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={13} fill={C.panel2} stroke={C.slate} strokeWidth={5} />
      <line x1={hx} y1={hy - 13} x2={hx} y2={hy - 42} stroke={C.slate} strokeWidth={7} strokeLinecap="round" />
      <polygon points={`${px - 7},${py - 22} ${px + 7},${py - 22} ${px},${py}`} fill={C.gold} />
      <circle cx={c[0]} cy={c[1]} r={5} fill={C.slate} />
    </g>
  );
};
const arcD = (c: V2, r: number, a0: number, a1: number) => {
  let d = ''; const n = 60;
  for (let i = 0; i <= n; i++) { const t = a0 + ((a1 - a0) * i) / n; d += `${i ? 'L' : 'M'}${(c[0] + r * Math.cos(t)).toFixed(1)},${(c[1] - r * Math.sin(t)).toFixed(1)}`; }
  return d;
};
/** Cloud, compass circle, A and B, ruler ticks. Used by S0001, S0403, S1001. */
export const ColdPlane: React.FC<{circle?: number; ab?: number; ticks?: number; dotO?: (i: number) => number; tag?: boolean}> = ({circle = 1, ab = 1, ticks = 1, dotO, tag = true}) => {
  const c = m0([0, 0]), a = m0(A_PT), b = m0(B_PT), R = 2 * PL0.k;
  return (
    <g>
      <PlaneAxes box={BOX0} xl="age" yl="income" />
      <Dots pts={CLOUD} pl={PL0} r={5} o={dotO ?? (() => 0.85)} />
      {circle > 0 ? <path d={arcD(c, R, Math.PI / 4, Math.PI / 4 + 2 * Math.PI * circle)} fill="none" stroke={C.slate} strokeWidth={3.5} strokeDasharray="10 8" /> : null}
      {ticks > 0 ? <g opacity={ticks}>
        <line x1={c[0]} y1={c[1]} x2={a[0]} y2={a[1]} stroke={C.gold} strokeWidth={3} />
        <line x1={c[0]} y1={c[1]} x2={b[0]} y2={b[1]} stroke={C.gold} strokeWidth={3} />
        <text x={(c[0] + a[0]) / 2 - 28} y={(c[1] + a[1]) / 2 - 8} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>2</text>
        <text x={(c[0] + b[0]) / 2 - 30} y={(c[1] + b[1]) / 2 + 32} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>2</text>
      </g> : null}
      {ab > 0 ? <g opacity={ab}>
        <circle cx={a[0]} cy={a[1]} r={13} fill={C.gold} stroke={C.bg} strokeWidth={3} />
        <circle cx={b[0]} cy={b[1]} r={13} fill={C.gold} stroke={C.bg} strokeWidth={3} />
        {tag ? <text x={a[0] + 22} y={a[1] - 14} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={40}>A</text> : null}
        {tag ? <text x={b[0] + 22} y={b[1] + 40} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={40}>B</text> : null}
      </g> : null}
      <circle cx={c[0]} cy={c[1]} r={7} fill={C.violet} />
    </g>
  );
};

// ---------------------------------------------------------------- S0001 Equally far, not equally strange
export const S0001: React.FC = () => {
  const S = useS();
  const batches = 5, per = 10;
  const shown = (i: number) => clamp01((S.f - S.at('cloud') - Math.floor(i / (CLOUD.length / batches)) * per) / 10);
  const swing = S.ease('compass', 50);
  const R = 2 * PL0.k, c = m0([0, 0]);
  const eye = S.lin('eye', 16);
  const nearA = (i: number) => Math.hypot(CLOUD[i][0] - A_PT[0], CLOUD[i][1] - A_PT[1]) < 0.6;
  const dotO = (i: number) => shown(i) * (S.on('eye') ? lerp(0.85, nearA(i) ? 1 : 0.28, eye) : 0.85);
  const compassO = S.on('two') ? 1 - S.lin('two', 12) : 1;
  return (
    <>
      <Svg>
        <ColdPlane circle={S.on('compass') ? swing : 0} ab={S.lin('two', 10)} ticks={S.lin('two', 12, 12)} dotO={dotO} />
        {S.on('compass') && compassO > 0 ? <Compass c={c} r={R} th={Math.PI / 4 + 2 * Math.PI * swing} o={compassO * S.lin('compass', 8)} /> : null}
        {S.on('eye') ? <g opacity={eye}>
          <circle cx={m0(A_PT)[0]} cy={m0(A_PT)[1]} r={0.6 * PL0.k} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="6 6" />
          <circle cx={m0(B_PT)[0]} cy={m0(B_PT)[1]} r={0.6 * PL0.k} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="6 6" />
        </g> : null}
      </Svg>
      <Lbl at="eye" d={10} x={1330} y={330} c={C.violet} s={28}>{NEAR_A} buyers near A</Lbl>
      <Lbl at="eye" d={18} x={1330} y={745} c={C.violet} s={28}>{NEAR_B} buyers near B</Lbl>
      <In at="eye" d={30} x={1330} y={520} w={520}>
        <T s={36} w={800}>same ruler distance<span style={{color: C.red}}> ?</span></T>
      </In>
      <Illus x={1560} y={140} t="for example" o={S.lin('cloud', 12, 20)} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 Many measurements at once (the folding rule)
const SEGS = ['age', 'income', 'marital status', '…', ''];
const TOPICS = ['shape', 'distance', 'classify', 'how much to trust', 'predict a number'];
export const S0002: React.FC = () => {
  const S = useS();
  const L = 300, x0 = 210, y0 = 600;
  return (
    <>
      <Svg>
        {SEGS.map((s, i) => {
          const p = S.sp('unfold', 6 + i * 9, {damping: 18});
          const ang = (1 - p) * (i % 2 ? 170 : -170);
          const hx = x0 + i * L;
          return (
            <g key={i} transform={`translate(${hx} ${y0}) rotate(${ang})`} opacity={S.on('unfold', i * 9) ? 1 : 0}>
              <rect x={0} y={-30} width={L} height={60} rx={6} fill="#e9c56b" stroke="#b08a2e" strokeWidth={3} />
              {Array.from({length: 15}, (_, k) => <line key={k} x1={k * 20 + 10} y1={-30} x2={k * 20 + 10} y2={k % 5 === 4 ? -6 : -16} stroke="#6b5420" strokeWidth={2.5} />)}
              <circle cx={0} cy={0} r={7} fill="#8a6a26" />
            </g>
          );
        })}
        <circle cx={x0} cy={y0} r={18} fill={C.gold} stroke={C.bg} strokeWidth={3} opacity={1 - S.lin('unfold', 10)} />
      </Svg>
      {SEGS.map((s, i) => s ? <Lbl key={i} at="unfold" d={14 + i * 9} x={x0 + i * L + L / 2} y={505} c={C.dim} s={26} center>{s}</Lbl> : null)}
      {TOPICS.map((t, i) => <In key={t} at={`t${i + 1}`} x={x0 + i * L + 10} y={660} w={L - 20}><T s={30} w={800} c={C.gold} center>{t}</T></In>)}
      <In at="t5" d={30} x={0} y={260} w={1920}><T s={96} w={800} center>Measured in Ellipses</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 The data matrix (dealt index cards)
const TX = 560, TY = 330, RH = 60, CW = [170, 230, 230];
const colX = (k: number) => TX + CW.slice(0, k).reduce((a, b) => a + b, 0);
export const S0101: React.FC = () => {
  const S = useS();
  const W = CW.reduce((a, b) => a + b, 0);
  return (
    <>
      <H color={C.slate}>The data matrix</H>
      {/* the deck */}
      {[0, 1, 2].map(k => <div key={k} style={{position: 'absolute', left: 150 + k * 4, top: 400 - k * 4, width: 230, height: 140, borderRadius: 12, background: '#eef1f8', border: '2px solid #b9c2dc', opacity: S.on('deal', 8 * 8) ? 0.3 : 1}} />)}
      <Lbl at="deal" x={150} y={560} c={C.dim} s={22}>customer records</Lbl>
      {TABLE.map((r, i) => {
        const p = S.ease('deal', 18, 10 + i * 8);
        if (p <= 0) return null;
        const x = lerp(150, TX, p), y = lerp(400, TY + 70 + i * RH, p), w = lerp(230, W, p), h = lerp(140, RH - 8, p);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 10, background: lerp(1, 0, p) > 0.5 ? '#eef1f8' : rgba('#eef1f8', 0.08), border: `2px solid ${rgba('#b9c2dc', 0.6)}`, display: 'flex', alignItems: 'center', color: C.text}}>
            {p > 0.6 ? r.map((v, k) => <div key={k} style={{position: 'absolute', left: colX(k) - TX + 20, fontFamily: k === 1 ? FONT : MONO, fontSize: 26, fontWeight: 600, color: C.text, opacity: (p - 0.6) / 0.4}}>{v}</div>) : null}
          </div>
        );
      })}
      {['age', 'marital status', 'yearly income'].map((h, k) => <Lbl key={h} at="cols" d={k * 6} x={colX(k) + 20} y={TY + 14} c={C.text} s={26}>{h}</Lbl>)}
      {['years', 'category', 'money'].map((h, k) => <In key={h} at="units" d={k * 6} x={colX(k) + 16} y={TY + 70 + 8 * RH + 12}><Chip color={k === 1 ? C.violet : C.teal} size={22}>{h}</Chip></In>)}
      <Svg>
        {S.on('cols') ? <g opacity={S.lin('cols', 12)}>
          <path d={`M${TX - 24},${TY + 70} L${TX - 36},${TY + 70} L${TX - 36},${TY + 62 + 8 * RH} L${TX - 24},${TY + 62 + 8 * RH}`} fill="none" stroke={C.dim} strokeWidth={3} />
        </g> : null}
        {S.on('thread') ? <path d={`M${colX(0) + 50},${TY + 50} Q${(colX(0) + colX(2)) / 2 + 60},${TY - 90} ${colX(2) + 80},${TY + 50}`} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="1000" strokeDashoffset={1000 * (1 - S.ease('thread', 24))} /> : null}
        <Arrow at="aims" x1={TX + W + 30} y1={TY + 200} x2={1560} y2={360} color={C.slate} w={4} />
        <Arrow at="aims" d={8} x1={TX + W + 30} y1={TY + 260} x2={1560} y2={500} color={C.slate} w={4} />
        <Arrow at="aims" d={16} x1={TX + W + 30} y1={TY + 320} x2={1560} y2={640} color={C.slate} w={4} />
        <Arrow at="aims" d={34} x1={1720} y1={672} x2={1640} y2={790} color={C.gold} w={4} />
        <Arrow at="aims" d={40} x1={1740} y1={672} x2={1800} y2={790} color={C.gold} w={4} />
      </Svg>
      <Lbl at="cols" d={4} x={TX - 140} y={TY + 300} c={C.dim} s={24}>N rows</Lbl>
      <Lbl at="cols" d={4} x={TX + W + 20} y={TY + 16} c={C.dim} s={24}>← d columns</Lbl>
      <Lbl at="thread" d={14} x={(colX(0) + colX(2)) / 2 - 10} y={TY - 98} c={C.violet} s={24}>correlated</Lbl>
      <Lbl at="aims" d={6} x={1580} y={340} c={C.text} s={30}>summarise</Lbl>
      <Lbl at="aims" d={14} x={1580} y={480} c={C.text} s={30}>explore</Lbl>
      <Lbl at="aims" d={22} x={1580} y={620} c={C.gold} s={30}>predict</Lbl>
      <In at="aims" d={44} x={1500} y={800} w={190}><T s={22} w={700} c={C.text} center>a category:<br />classification</T></In>
      <In at="aims" d={50} x={1710} y={800} w={190}><T s={22} w={700} c={C.text} center>a number:<br />regression</T></In>
      <Illus x={TX + W - 190} y={TY + 70 + 8 * RH + 70} t="for example" o={S.lin('deal', 10, 30)} />
    </>
  );
};

// ---------------------------------------------------------------- S0201 Where the cloud sits: the mean vector (see-saws)
const AGES = TABLE.map(r => +r[0]), INCS = TABLE.map(r => +r[2].replace(',', '') / 1000);
const MA = AGES.reduce((a, b) => a + b, 0) / 8, MI = INCS.reduce((a, b) => a + b, 0) / 8;
const SeeSaw: React.FC<{x: number; y: number; w: number; vals: number[]; lo: number; hi: number; at: string; d: number; label: string; unit: string; c: string}> = ({x, y, w, vals, lo, hi, at, d, label, unit, c}) => {
  const S = useS();
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const X = (v: number) => x + ((v - lo) / (hi - lo)) * w;
  const p = S.ease(at, 46, d);
  const fx = lerp(X(lo + (hi - lo) * 0.18), X(mean), p);
  const torque = vals.reduce((s, v) => s + (X(v) - fx), 0) / vals.length;
  const tilt = Math.max(-11, Math.min(11, torque * 0.06));
  return (
    <g opacity={S.lin(at, 10, d)}>
      <g transform={`rotate(${tilt} ${fx} ${y})`}>
        <line x1={x - 20} y1={y} x2={x + w + 20} y2={y} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
        {vals.map((v, i) => <circle key={i} cx={X(v)} cy={y - 18} r={13} fill={rgba(c, 0.8)} stroke={C.bg} strokeWidth={2} />)}
      </g>
      <polygon points={`${fx},${y + 6} ${fx - 26},${y + 50} ${fx + 26},${y + 50}`} fill={p >= 1 ? C.violet : C.dim} />
      <text x={x - 30} y={y - 60} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>{label}</text>
      {p >= 1 ? <text x={fx} y={y + 88} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={28}>{mean.toFixed(1)}{unit}</text> : null}
    </g>
  );
};
export const S0201: React.FC = () => {
  const S = useS();
  const pl: Pl = {cx: 1480, cy: 640, k: 70}, m = toS(pl);
  const mean = m([(MA - AGE.m) / AGE.s, (MI - INC.m) / INC.s]);
  return (
    <>
      <H color={C.violet}>Where the cloud sits: the mean</H>
      <Svg>
        <SeeSaw x={180} y={440} w={720} vals={AGES} lo={20} hi={65} at="beam" d={0} label="age" unit=" years" c={C.teal} />
        <SeeSaw x={180} y={760} w={720} vals={INCS} lo={25} hi={95} at="beam" d={14} label="yearly income ($ thousands)" unit="k" c={C.teal} />
        {S.on('cross') ? <g opacity={S.lin('cross', 12)}>
          <PlaneAxes box={[pl.cx - 3 * pl.k, pl.cy - 3 * pl.k, pl.cx + 3 * pl.k, pl.cy + 3 * pl.k]} xl="age" yl="" />
          {TABLE.map((r, i) => { const q = m([(AGES[i] - AGE.m) / AGE.s, (INCS[i] - INC.m) / INC.s]); return <circle key={i} cx={q[0]} cy={q[1]} r={9} fill={P.raw} />; })}
          <line x1={mean[0]} y1={pl.cy - 3 * pl.k} x2={mean[0]} y2={pl.cy + 3 * pl.k} stroke={C.violet} strokeWidth={3} strokeDasharray={`${640 * S.ease('cross', 18)} 900`} />
          <line x1={pl.cx - 3 * pl.k} y1={mean[1]} x2={pl.cx + 3 * pl.k} y2={mean[1]} stroke={C.violet} strokeWidth={3} strokeDasharray={`${640 * S.ease('cross', 18, 8)} 900`} />
          <circle cx={mean[0]} cy={mean[1]} r={12} fill={C.violet} opacity={S.lin('cross', 8, 20)} />
        </g> : null}
      </Svg>
      <In at="vec" x={1100} y={262} w={760}>
        <T s={40} w={700} mono c={C.violet}>m = [{MA.toFixed(1)}, {MI.toFixed(1)}k]</T>
        <T s={24} w={600} c={C.dim} style={{marginTop: 8}}>the mean vector: one average per input</T>
      </In>
      <Lbl at="cross" d={24} x={mean[0] + 14} y={pl.cy - 3 * pl.k - 8} c={C.violet} s={24}>the centre of the cloud</Lbl>
      <Illus x={1660} y={950} t="for example" o={S.lin('beam', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0202 How it spreads and tilts: the covariance matrix
const PL2: Pl = {cx: 560, cy: 610, k: 105};
const SUB = CLOUD.slice(0, 44);
const COVN = covOf(CLOUD)[0][1], COVN1 = COVN * CLOUD.length / (CLOUD.length - 1);
export const S0202: React.FC = () => {
  const S = useS();
  const m = toS(PL2), c = m([0, 0]);
  const fold = S.lin('fold', 30);
  const fs = Math.abs(1 - 2 * fold);
  const T0 = {x: 1180, y: 300, s: 170};
  const tog = S.ease('toggle', 12, 30);
  return (
    <>
      <H color={C.violet}>How it spreads and tilts: the covariance</H>
      <Svg>
        <PlaneAxes box={[PL2.cx - 3.2 * PL2.k, PL2.cy - 3.1 * PL2.k, PL2.cx + 3.2 * PL2.k, PL2.cy + 3.1 * PL2.k]} xl="age" yl="income" />
        {SUB.map((p, i) => {
          const q = m(p), pos = p[0] * p[1] > 0, o = S.lin('rects', 6, 8 + i * 1.2);
          return <rect key={i} x={Math.min(c[0], q[0])} y={Math.min(c[1], q[1])} width={Math.abs(q[0] - c[0])} height={Math.abs(q[1] - c[1])} fill={rgba(pos ? C.green : C.red, 0.09)} stroke={rgba(pos ? C.green : C.red, 0.4)} strokeWidth={1.5} opacity={o} />;
        })}
        <line x1={c[0]} y1={PL2.cy - 3.1 * PL2.k} x2={c[0]} y2={PL2.cy + 3.1 * PL2.k} stroke={rgba(C.violet, 0.7)} strokeWidth={2.5} />
        <line x1={PL2.cx - 3.2 * PL2.k} y1={c[1]} x2={PL2.cx + 3.2 * PL2.k} y2={c[1]} stroke={rgba(C.violet, 0.7)} strokeWidth={2.5} />
        <Dots pts={SUB} pl={PL2} r={6} />
        {S.on('fold') && fold < 1 ? <line x1={T0.x - 20} y1={T0.y - 20} x2={T0.x + 2 * T0.s + 32} y2={T0.y + 2 * T0.s + 32} stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" /> : null}
      </Svg>
      <Lbl at="rects" d={30} x={PL2.cx + 40} y={PL2.cy - 3.1 * PL2.k - 10} c={C.green} s={24}>rise together</Lbl>
      <Lbl at="rects" d={40} x={PL2.cx - 3.0 * PL2.k} y={PL2.cy - 3.1 * PL2.k - 10} c={C.red} s={24}>one rises, one falls</Lbl>
      <Lbl at="rects" d={56} x={PL2.cx - 3.0 * PL2.k} y={PL2.cy + 3.1 * PL2.k + 54} c={C.dim} s={22}>average signed area = covariance</Lbl>
      {S.on('tiles') ? <div style={{opacity: S.lin('tiles', 12)}}><Tiles sans x={T0.x} y={T0.y} s={T0.s} vals={[['σ₁²', 'σ₁₂'], ['σ₂₁', 'σ₂²']]} labels={[['variance of age', 'covariance'], ['covariance', 'variance of income']]} fs={40} /></div> : null}
      {S.on('fold') && fold < 1 ? <div style={{position: 'absolute', left: T0.x + T0.s + 12, top: T0.y, width: T0.s, height: T0.s, borderRadius: 16, boxSizing: 'border-box', background: rgba(C.gold, 0.25), border: `3px solid ${C.gold}`,
        transformOrigin: `${-6}px ${T0.s + 6}px`, transform: `translate(${-(T0.s + 12) * fold}px, ${(T0.s + 12) * fold}px) scale(${0.5 + 0.5 * fs})`, opacity: 0.9}} /> : null}
      <Lbl at="fold" d={20} x={T0.x} y={T0.y + 2 * T0.s + 40} c={C.gold} s={26}>symmetric: σ₁₂ = σ₂₁</Lbl>
      <Lbl at="count" x={T0.x} y={T0.y + 2 * T0.s + 84} c={C.text} s={26} mono>d variances, d(d − 1)/2 covariances</Lbl>
      {S.on('toggle') ? <div style={{position: 'absolute', left: T0.x, top: 830, opacity: S.lin('toggle', 10)}}>
        <div style={{position: 'relative', width: 380, height: 56, borderRadius: 28, background: C.panel2, border: `2px solid ${C.line}`}}>
          <div style={{position: 'absolute', left: 4 + tog * 186, top: 4, width: 186, height: 44, borderRadius: 22, background: rgba(C.violet, 0.35), border: `2px solid ${C.violet}`}} />
          <div style={{position: 'absolute', left: 0, width: 190, top: 10, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>÷ N</div>
          <div style={{position: 'absolute', left: 190, width: 190, top: 10, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>÷ (N − 1)</div>
        </div>
      </div> : null}
      <Lbl at="toggle" d={8} x={T0.x + 400} y={838} c={C.violet} s={30} mono>{(tog < 0.5 ? COVN : COVN1).toFixed(3)}</Lbl>
      <Lbl at="toggle" d={44} x={T0.x} y={900} c={C.dim} s={22}>if this choice matters, there's too little data</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Pause: zero correlation (balloon, dial, weather vane)
const Dial: React.FC<{x: number; y: number; r?: number; v?: number | null; o?: number}> = ({x, y, r = 150, v, o = 1}) => {
  const ang = (t: number) => Math.PI - ((t + 1) / 2) * Math.PI;
  return (
    <g opacity={o}>
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}`} fill="none" stroke={C.line} strokeWidth={14} />
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x},${y - r}`} fill="none" stroke={rgba(C.red, 0.55)} strokeWidth={14} />
      <path d={`M${x},${y - r} A${r},${r} 0 0 1 ${x + r},${y}`} fill="none" stroke={rgba(C.green, 0.55)} strokeWidth={14} />
      {[-1, 0, 1].map(t => <text key={t} x={x + (r + 34) * Math.cos(ang(t))} y={y - (r + 34) * Math.sin(ang(t)) + 10} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={26}>{t > 0 ? '+1' : t}</text>)}
      {v === null || v === undefined ? <text x={x} y={y - 20} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={64}>?</text>
        : <><line x1={x} y1={y} x2={x + (r - 24) * Math.cos(ang(v))} y2={y - (r - 24) * Math.sin(ang(v))} stroke={C.gold} strokeWidth={7} strokeLinecap="round" /><circle cx={x} cy={y} r={12} fill={C.gold} /></>}
    </g>
  );
};
export const S0203: React.FC = () => {
  const S = useS();
  const qOn = S.on('q');
  const infl = S.ease('balloon', 26, 30) * (1 - S.ease('dial', 20));
  const pl: Pl = {cx: 560, cy: 700, k: 85}, m = toS(pl);
  const vane = S.on('vane') ? (() => { const t = (S.f - S.at('vane')) / 30; return 38 * Math.exp(-2.2 * t) * Math.cos(5 * t); })() : 30;
  const c = m([0, 2]);
  const needle = S.on('zero') ? 0 : null;
  return (
    <>
      <H color={C.violet}>Zero correlation</H>
      {!qOn ? <>
        <Svg>
          <path d={`M760,${560 - 40 * infl + 110 + 190 * infl} q-20,60 0,120 q20,60 0,110`} fill="none" stroke={C.dim} strokeWidth={2.5} />
          <ellipse cx={760} cy={560 - 40 * infl} rx={120 + 210 * infl} ry={110 + 190 * infl} fill={rgba(C.slate, 0.14 + 0.1 * infl)} stroke={C.slate} strokeWidth={3} />
          <text x={760} y={560 - 40 * infl + 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={34 + 24 * infl}>{infl > 0.5 ? '17,280,000' : '172,800'}</text>
          <text x={760} y={560 - 40 * infl + 60 + 40 * infl} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>{infl > 0.5 ? 'covariance: years × cents' : 'covariance: years × dollars'}</text>
          {S.on('dial') ? <Dial x={1420} y={640} v={S.ease('dial', 26, 20) * RHO} o={S.lin('dial', 12)} /> : null}
        </Svg>
        <In at="dial" d={6} x={1140} y={320} w={600}><T s={40} w={700} mono c={C.violet}>ρ = σ₁₂ / (σ₁ σ₂)</T><T s={24} w={600} c={C.dim} style={{marginTop: 8}}>the correlation: between −1 and +1</T></In>
        <Lbl at="dial" d={50} x={1270} y={720} c={C.gold} s={28} mono>car buyers: 0.8</Lbl>
      </> : <>
        <Svg>
          <PlaneAxes box={[pl.cx - 2.6 * pl.k, pl.cy - 4.6 * pl.k, pl.cx + 2.6 * pl.k, pl.cy + 0.9 * pl.k]} xl="x" yl="y" />
          {PARA.map((p, i) => { const q = m(p); const col = S.on('halves') && i < 2 ? C.red : S.on('halves') && i > 2 ? C.green : P.raw; return <circle key={i} cx={q[0]} cy={q[1]} r={14} fill={col} />; })}
          {S.on('vane') ? <g transform={`rotate(${-vane} ${c[0]} ${c[1]})`} opacity={S.lin('vane', 8)}>
            <line x1={c[0] - 250} y1={c[1]} x2={c[0] + 250} y2={c[1]} stroke={C.violet} strokeWidth={5} />
            <polygon points={`${c[0] + 250},${c[1]} ${c[0] + 222},${c[1] - 16} ${c[0] + 222},${c[1] + 16}`} fill={C.violet} />
          </g> : null}
          <Dial x={1380} y={640} v={needle} />
        </Svg>
        {PARA.map((p, i) => <Lbl key={i} at="q" d={6 + i * 4} x={m(p)[0] - 40} y={m(p)[1] + 18} c={C.dim} s={22} mono>({p[0]}, {p[1]})</Lbl>)}
        <In at="q" d={10} x={1100} y={300} w={720}><T s={36} w={700}>y = x². Knowing x tells you y exactly.</T><T s={36} w={800} c={C.gold} style={{marginTop: 14}}>How correlated are they?</T></In>
        <Lbl at="zero" d={12} x={1325} y={690} c={C.gold} s={40} mono>ρ = 0</Lbl>
        <Lbl at="vane" d={40} x={c[0] + 120} y={c[1] - 64} c={C.violet} s={24}>best line: flat</Lbl>
        <Lbl at="halves" d={10} x={1150} y={800} c={C.text} s={32}>dependent, yet uncorrelated</Lbl>
        <Ring x={1740} y={210} />
      </>}
    </>
  );
};

// ---------------------------------------------------------------- S0204 Reading a covariance matrix (callipers)
const PL4: Pl = {cx: 560, cy: 620, k: 100};
/** Callipers: a bar along one edge of the plot with two jaws that open to [a, b] (screen coordinates along the bar). */
const Callipers: React.FC<{a: number; b: number; at: number; reach: number; open: number; side: 'top' | 'left'; label: string; o?: number}> = ({a, b, at, reach, open, side, label, o = 1}) => {
  const mid = (a + b) / 2, pa = lerp(mid, a, open), pb = lerp(mid, b, open);
  if (side === 'top') { const sg = reach > at ? 1 : -1; return (
    <g opacity={o}>
      <line x1={pa - 12} y1={at} x2={pb + 12} y2={at} stroke={C.gold} strokeWidth={9} strokeLinecap="round" />
      {[pa, pb].map((x, i) => <g key={i}><polygon points={`${x},${at} ${x + (i ? -16 : 16)},${at} ${x},${at + 46 * sg}`} fill={C.gold} /><line x1={x} y1={at + 46 * sg} x2={x} y2={reach} stroke={C.gold} strokeWidth={3} strokeDasharray="4 7" /></g>)}
      <text x={pb + 28} y={at + 9} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={26}>{label}</text>
    </g>
  ); }
  return (
    <g opacity={o}>
      <line x1={at} y1={pa - 12} x2={at} y2={pb + 12} stroke={C.gold} strokeWidth={9} strokeLinecap="round" />
      {[pa, pb].map((y, i) => <g key={i}><polygon points={`${at},${y} ${at},${y + (i ? -16 : 16)} ${at + 46},${y}`} fill={C.gold} /><line x1={at + 46} y1={y} x2={reach} y2={y} stroke={C.gold} strokeWidth={3} strokeDasharray="4 7" /></g>)}
      <text x={at - 14} y={pa - 22} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={26}>{label}</text>
    </g>
  );
};
export const S0204: React.FC = () => {
  const S = useS();
  const m = toS(PL4);
  const e = eig2(SIG);
  const L = 3.2 * PL4.k;
  return (
    <>
      <H color={C.violet}>Reading a covariance matrix</H>
      <Svg>
        <PlaneAxes box={[PL4.cx - 3.2 * PL4.k, PL4.cy - 3.1 * PL4.k, PL4.cx + 3.2 * PL4.k, PL4.cy + 3.1 * PL4.k]} xl="age" yl="income" />
        <Dots pts={CLOUD} pl={PL4} r={4.5} o={0.8} />
        {S.on('w') ? <Callipers a={m([-2, 0])[0]} b={m([2, 0])[0]} at={PL4.cy + 3.72 * PL4.k} reach={PL4.cy - 3.1 * PL4.k} open={S.ease('w', 26)} side="top" label="± 2 sd: ± 24 years" o={S.on('h') ? 0.35 : 1} /> : null}
        {S.on('h') ? <Callipers a={m([0, 2])[1]} b={m([0, -2])[1]} at={PL4.cx + 3.5 * PL4.k} reach={PL4.cx - 3.2 * PL4.k} open={S.ease('h', 26)} side="left" label="± 2 sd: ± 36k" /> : null}
        {S.on('tilt') ? <line x1={PL4.cx - L * Math.cos(e.ang)} y1={PL4.cy + L * Math.sin(e.ang)} x2={PL4.cx - L * Math.cos(e.ang) + 2 * L * Math.cos(e.ang) * S.ease('tilt', 24)} y2={PL4.cy + L * Math.sin(e.ang) - 2 * L * Math.sin(e.ang) * S.ease('tilt', 24)} stroke={C.violet} strokeWidth={5} /> : null}
      </Svg>
      {S.on('cloud') ? <div style={{opacity: S.lin('cloud', 12)}}><Tiles x={1220} y={300} s={190}
        vals={[[String(VAR_AGE), COV_AI.toFixed(1)], [COV_AI.toFixed(1), String(VAR_INC)]]}
        labels={[['variance of age', 'covariance'], ['covariance', 'variance of income']]} fs={44}
        o={[[S.on('w') ? 1 : 0.55, S.on('tilt') ? 1 : 0.55], [S.on('tilt') ? 1 : 0.55, S.on('h') ? 1 : 0.55]]} /></div> : null}
      <In at="tilt" d={20} x={PL4.cx + 1.6 * PL4.k} y={PL4.cy - 2.9 * PL4.k}><Chip color={C.violet} mono size={30}>ρ = 0.8</Chip></In>
      <Lbl at="h" d={10} x={1220} y={720} c={C.dim} s={22}>income's variance: much larger units</Lbl>
      <Illus x={1660} y={950} t="for example" o={S.lin('cloud', 10)} />
    </>
  );
};
