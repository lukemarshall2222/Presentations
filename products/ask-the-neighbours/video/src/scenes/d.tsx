// Chapters 6 and 7: it's all in the distance; outliers.
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, V2, M2, Pl, toS, ellipsePath, maha2, inv2, meanOf, covOf, sampleN, npdf, TC, TCL, TC_MEANS, TC_COVS, TC_CENTRES, TC_BOX, ST_PTS, ST_S, ST_EU, ST_MA, ST_W, OUT30, OUT_PT, OUT_BEFORE, OUT_AFTER, LOF_T, LOF_Q, LOF_V, dkT} from './_shared';
import {TP, PlanePts} from './c';

const CC = [C.amber, C.teal];
const dist = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const Q6: V2 = [0.2, 0.15];

// ---------------------------------------------------------------- S0601 Every classifier measures distance
export const S0601: React.FC = () => {
  const S = useS();
  const m = toS(TP), q = m(Q6);
  const phase = S.on('local') ? 3 : S.on('clusters') ? 2 : S.on('maha') ? 1 : 0;
  const eu = TC_MEANS.map(mu => dist(mu, Q6)), ma = TC_MEANS.map((mu, c) => Math.sqrt(maha2(Q6, mu, inv2(TC_COVS[c]))));
  const cd = TC_CENTRES.map(c => dist(c, Q6)), cwin = cd.indexOf(Math.min(...cd));
  const tiles: {c: V2; S: M2}[] = [];
  for (let gx = -2.6; gx <= 2.7; gx += 1.3) for (let gy = -1.6; gy <= 1.7; gy += 1.1) {
    const near = TC.filter(p => dist(p, [gx, gy]) < 1.1);
    if (near.length >= 5) tiles.push({c: [gx, gy], S: covOf(near)});
  }
  const nd = (d: number[]) => d.indexOf(Math.min(...d));
  return (
    <>
      <H color={C.blue}>Every classifier measures distance</H>
      <Svg>
        <PlanePts o={() => 0.55} />
        {phase <= 1 ? TC_MEANS.map((mu, c) => { const p = m(mu); const win = (phase === 0 ? nd(eu) : nd(ma)) === c; return <g key={c} opacity={S.lin('mean', 12)}>
          {phase === 0 ? <circle cx={p[0]} cy={p[1]} r={1.1 * TP.k} fill="none" stroke={CC[c]} strokeWidth={3} strokeDasharray="8 6" /> : <path d={ellipsePath(mu, TC_COVS[c], 1.5, m)} fill="none" stroke={CC[c]} strokeWidth={3.5} opacity={S.lin('maha', 14)} />}
          <line x1={q[0]} y1={q[1]} x2={p[0]} y2={p[1]} stroke={win ? C.gold : C.slate} strokeWidth={win ? 5 : 3} />
          <circle cx={p[0]} cy={p[1]} r={14} fill={CC[c]} stroke={C.text} strokeWidth={3} />
        </g>; }) : null}
        {phase === 2 ? TC_CENTRES.map((ce, k) => { const p = m(ce); const c = k < 2 ? 0 : 1; return <g key={k} opacity={S.lin('clusters', 12)}>
          <line x1={q[0]} y1={q[1]} x2={p[0]} y2={p[1]} stroke={k === cwin ? C.gold : C.slate} strokeWidth={k === cwin ? 5 : 2.5} />
          <rect x={p[0] - 12} y={p[1] - 12} width={24} height={24} rx={4} fill={CC[c]} stroke={C.text} strokeWidth={3} />
        </g>; }) : null}
        {phase === 3 ? tiles.map((t, k) => <path key={k} d={ellipsePath(t.c, t.S, 0.9, m)} fill="none" stroke={rgba(C.violet, 0.8)} strokeWidth={2.5} opacity={S.lin('local', 10, k * 2)} />) : null}
        <circle cx={q[0]} cy={q[1]} r={15} fill={C.gold} stroke={C.bg} strokeWidth={3} />
      </Svg>
      <Lbl at="mean" x={1280} y={300} c={C.text} s={30}>1. nearest mean</Lbl>
      {phase <= 1 ? TC_MEANS.map((_, c) => <Txt key={c} x={1300} y={356 + c * 44} c={CC[c]} s={26} mono o={S.lin('mean', 10, 20)}>{phase === 0 ? `Euclidean ${eu[c].toFixed(2)}` : `Mahalanobis ${ma[c].toFixed(2)}`}</Txt>) : null}
      <Lbl at="maha" d={4} x={1300} y={450} c={C.dim} s={22}>each class's own covariance</Lbl>
      <Lbl at="clusters" x={1280} y={520} c={C.text} s={30}>2. nearest cluster centre</Lbl>
      <Lbl at="clusters" d={10} x={1300} y={570} c={C.dim} s={24}>several centres per class</Lbl>
      <Lbl at="local" x={1280} y={640} c={C.text} s={30}>3. a distance per region</Lbl>
      <Lbl at="local" d={10} x={1300} y={690} c={C.dim} s={24}>locally adaptive: shaped by nearby data</Lbl>
      <Illus x={1000} y={210} />
    </>
  );
};

// ---------------------------------------------------------------- S0602 Learning the distance
const SPL: Pl = {cx: 640, cy: 620, k: 110};
const Sym: React.FC<{c: 'x' | 'o'; x: number; y: number}> = ({c, x, y}) => c === 'x'
  ? <g stroke={C.amber} strokeWidth={6} strokeLinecap="round"><line x1={x - 13} y1={y - 13} x2={x + 13} y2={y + 13} /><line x1={x - 13} y1={y + 13} x2={x + 13} y2={y - 13} /></g>
  : <circle cx={x} cy={y} r={14} fill="none" stroke={C.teal} strokeWidth={6} />;
export const S0602: React.FC = () => {
  const S = useS();
  const m = toS(SPL), o = m([0, 0]);
  const r3 = dist(ST_PTS[ST_EU[2]].p, [0, 0]) * SPL.k + 18;
  const mc = Math.sqrt(maha2(ST_PTS[ST_MA[2]].p, [0, 0], inv2(ST_S))) * 1.08;
  const proj = S.ease('low', 40, 20);
  const pos = (p: V2): V2 => { const t = p[0] * ST_W[0] + p[1] * ST_W[1]; return [lerp(p[0], t * ST_W[0], proj), lerp(p[1], t * ST_W[1], proj)]; };
  const ellO = S.lin('learn', 14, 60) * (1 - S.lin('low', 10));
  return (
    <>
      <H color={C.blue}>Learning the distance</H>
      <Svg>
        {S.on('low') ? <line x1={m([-3.2 * ST_W[0], -3.2 * ST_W[1]])[0]} y1={m([-3.2 * ST_W[0], -3.2 * ST_W[1]])[1]} x2={m([3.2 * ST_W[0], 3.2 * ST_W[1]])[0]} y2={m([3.2 * ST_W[0], 3.2 * ST_W[1]])[1]} stroke={C.violet} strokeWidth={4} opacity={S.lin('low', 12)} /> : null}
        {S.on('euclid', 30) && !S.on('learn', 60) ? <circle cx={o[0]} cy={o[1]} r={r3 * S.ease('euclid', 30, 30)} fill={rgba(C.gold, 0.06)} stroke={C.gold} strokeWidth={4} /> : null}
        {ellO > 0 ? <path d={ellipsePath([0, 0], ST_S, mc, m)} fill={rgba(C.gold, 0.06)} stroke={C.gold} strokeWidth={4} opacity={ellO} /> : null}
        {ST_PTS.map((s, i) => { const p = m(pos(s.p)); return <Sym key={i} c={s.c} x={p[0]} y={p[1]} />; })}
        <circle cx={o[0]} cy={o[1]} r={13} fill={C.gold} stroke={C.bg} strokeWidth={3} />
      </Svg>
      <Lbl at="euclid" d={50} x={1230} y={300} c={C.text} s={28}>ordinary distance: 3 nearest</Lbl>
      <In at="euclid" d={60} x={1230} y={344}><Chip color={C.red} size={30} mono>○ ○ ×  → ○  wrong</Chip></In>
      <In at="learn" d={10} x={1230} y={440} w={660}><T s={27} w={700} mono c={C.text}>D(x, xᵗ | M) = (x − xᵗ)ᵀ M (x − xᵗ)</T></In>
      <Lbl at="learn" d={24} x={1230} y={492} c={C.dim} s={22}>large margin NN: own class nearer, by a margin</Lbl>
      <In at="learn" d={70} x={1230} y={540}><Chip color={C.amber} size={30} mono>× × ×  → ×</Chip></In>
      <In at="low" d={6} x={1230} y={640} w={660}><T s={27} w={700} mono c={C.text}>M = LᵀL,  z = Lx,  D = ‖z − zᵗ‖²</T></In>
      <Lbl at="low" d={50} x={1230} y={692} c={C.violet} s={24}>a plain distance after a projection</Lbl>
      <Lbl at="three" x={1230} y={780} c={C.gold} s={30}>distance · fewer dimensions · features</Lbl>
      <Illus x={1000} y={210} />
    </>
  );
};

// ---------------------------------------------------------------- S0603 Beyond vectors
const A1 = ['red', 'round', 'small', 'metal', 'new', 'A', '3', 'yes'], A2 = ['red', 'square', 'small', 'wood', 'new', 'B', '3', 'yes'];
const SIMS = [0.92, 0.15, 0.71, 0.05, 0.33, 0.88, 0.21, 0.47, 0.64, 0.09];
export const S0603: React.FC = () => {
  const S = useS();
  const hd = A1.filter((a, i) => a !== A2[i]).length;
  return (
    <>
      <H color={C.blue}>Beyond vectors</H>
      {[A1, A2].map((row, r) => <div key={r} style={{position: 'absolute', left: 140, top: 290 + r * 70, display: 'flex', gap: 10}}>
        {row.map((a, i) => { const bad = A1[i] !== A2[i] && S.on('hamming', 30); return <div key={i} style={{width: 108, height: 52, borderRadius: 10, border: `2px solid ${bad ? C.red : C.line}`, background: bad ? rgba(C.red, 0.2) : C.panel2, color: C.text, fontFamily: FONT, fontSize: 22, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('hamming', 10, i * 2)}}>{a}</div>; })}
      </div>)}
      <Lbl at="hamming" d={40} x={1100} y={320} c={C.red} s={34} mono>{`HD = ${hd}`}</Lbl>
      <Lbl at="hamming" d={46} x={1100} y={372} c={C.dim} s={22}>attributes that differ</Lbl>
      {/* three other similarities */}
      {S.on('others') ? <Svg>
        <g opacity={S.lin('others', 12)}>
          {[0, 1].map(k => <g key={k}>{Array.from({length: 16}, (_, i) => <rect key={i} x={160 + k * 120 + (i % 4) * 22} y={520 + Math.floor(i / 4) * 22} width={20} height={20} fill={rgba(k ? C.teal : C.amber, 0.25 + 0.6 * (((i * 7 + k * 3) % 5) / 5))} />)}</g>)}
        </g>
      </Svg> : null}
      <Lbl at="others" d={4} x={160} y={630} c={C.dim} s={22}>image parts</Lbl>
      <Lbl at="others" d={10} x={500} y={520} c={C.text} s={28} mono>ACGTTAGC</Lbl>
      <Lbl at="others" d={14} x={500} y={560} c={C.text} s={28} mono>ACG-TAGC</Lbl>
      <Lbl at="others" d={16} x={500} y={630} c={C.dim} s={22}>gene sequences, aligned</Lbl>
      {S.on('others', 20) ? <div style={{position: 'absolute', left: 860, top: 510, display: 'flex', gap: 14, opacity: S.lin('others', 12, 20)}}>
        {['the nearest house', 'a house nearby'].map((t, k) => <div key={k} style={{width: 170, padding: 10, borderRadius: 10, background: C.panel2, border: `2px solid ${C.line}`, color: C.text, fontFamily: FONT, fontSize: 20}}>
          {t.split(' ').map((w, i) => <span key={i} style={{color: w === 'house' ? C.gold : C.dim, textDecoration: w === 'house' ? 'underline' : 'none', marginRight: 6}}>{w}</span>)}
        </div>)}
      </div> : null}
      <Lbl at="others" d={22} x={860} y={630} c={C.dim} s={22}>documents</Lbl>
      {['0.82', '0.91', '0.64'].map((v, k) => <In key={k} at="others" d={30 + k * 6} x={[160, 500, 860][k]} y={670}><Chip color={C.gold} size={24} mono>{`s = ${v}`}</Chip></In>)}
      <Lbl at="others" d={40} x={1300} y={560} c={C.text} s={26}>no coordinates needed</Lbl>
      {/* a new vector of similarities */}
      {S.on('vector') ? <Svg>
        <circle cx={200} cy={880} r={16} fill={C.gold} opacity={S.lin('vector', 10)} />
        {SIMS.map((v, i) => <g key={i} opacity={S.lin('vector', 8, 10 + i * 3)}>
          <rect x={300 + i * 62} y={930 - v * 140} width={44} height={v * 140} fill={C.violet} />
        </g>)}
      </Svg> : null}
      <Lbl at="vector" d={4} x={140} y={920} c={C.dim} s={22}>x</Lbl>
      <Lbl at="vector" d={44} x={950} y={820} c={C.text} s={28} mono>{"x' = [s(x, x¹), …, s(x, xᴺ)]"}</Lbl>
      <Lbl at="vector" d={54} x={950} y={870} c={C.dim} s={24}>a new vector any learner can use</Lbl>
      <Illus x={1700} y={250} o={S.lin('others', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- marching squares (segments) for density contours
const contourSegs = (f: (p: V2) => number, lvl: number, box: [number, number, number, number], n = 60): [V2, V2][] => {
  const [x0, y0, x1, y1] = box, dxs = (x1 - x0) / n, dys = (y1 - y0) / n;
  const v = Array.from({length: n + 1}, (_, i) => Array.from({length: n + 1}, (_, j) => f([x0 + i * dxs, y0 + j * dys]) - lvl));
  const segs: [V2, V2][] = [];
  const ip = (a: V2, b: V2, va: number, vb: number): V2 => { const t = va / (va - vb); return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const P0: V2 = [x0 + i * dxs, y0 + j * dys], P1: V2 = [P0[0] + dxs, P0[1]], P2: V2 = [P0[0] + dxs, P0[1] + dys], P3: V2 = [P0[0], P0[1] + dys];
    const a = v[i][j], b = v[i + 1][j], c = v[i + 1][j + 1], d = v[i][j + 1];
    const pts: V2[] = [];
    if ((a > 0) !== (b > 0)) pts.push(ip(P0, P1, a, b));
    if ((b > 0) !== (c > 0)) pts.push(ip(P1, P2, b, c));
    if ((c > 0) !== (d > 0)) pts.push(ip(P2, P3, c, d));
    if ((d > 0) !== (a > 0)) pts.push(ip(P3, P0, d, a));
    if (pts.length >= 2) segs.push([pts[0], pts[1]]);
    if (pts.length === 4) segs.push([pts[2], pts[3]]);
  }
  return segs;
};

// ---------------------------------------------------------------- S0701 What doesn't normally happen (exposure)
const TYP: V2[] = [...sampleN(40, [-1.1, 0.3], [[0.28, 0.08], [0.08, 0.2]], 'ty0'), ...sampleN(30, [1.2, -0.5], [[0.18, -0.05], [-0.05, 0.22]], 'ty1')];
const STRAY: V2 = [2.3, 1.7];
const kde2 = (p: V2) => TYP.reduce((s, q) => s + Math.exp(-((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2) / (2 * 0.35 * 0.35)), 0) / (TYP.length * 2 * Math.PI * 0.35 * 0.35);
const KDE_SEGS = contourSegs(kde2, 0.03, [-3, -2.4, 3.2, 2.4]);
const MIXC = [TYP.slice(0, 40), TYP.slice(40)];
const OPL = {x0: 170, y0: 960, k: 28};
const om = (p: V2): V2 => [OPL.x0 + p[0] * OPL.k, OPL.y0 - p[1] * OPL.k];
const ICONS = ['fraud', 'tumour', 'intrusion', "a patient's change", 'a faulty reading'];
export const S0701: React.FC = () => {
  const S = useS();
  const iconsO = S.lin('cases', 12) * (1 - S.lin('one', 12));
  const pl: Pl = {cx: 620, cy: 620, k: 130}, m = toS(pl);
  const oneO = S.lin('one', 12) * (1 - S.lin('robust', 12));
  const mi = S.on('models') ? Math.min(2, Math.floor((S.f - S.at('models')) / 50)) : -1;
  const land = S.at('robust', 50);
  const exp = S.f < land ? 0 : Math.max(0, 4 * (1 - (S.f - land) / 24));
  const drop = S.ease('robust', 40, 10);
  const after = S.f >= land;
  const st = after ? OUT_AFTER : OUT_BEFORE;
  const outerSeg = (segs: [V2, V2][]) => segs.map((s, k) => <line key={k} x1={m(s[0])[0]} y1={m(s[0])[1]} x2={m(s[1])[0]} y2={m(s[1])[1]} stroke={C.violet} strokeWidth={4} strokeLinecap="round" />);
  return (
    <>
      <H color={C.red}>What doesn't normally happen</H>
      {iconsO > 0.01 ? <Svg>
        {ICONS.map((t, i) => { const x = 240 + i * 340, y = 520; return <g key={i} opacity={iconsO * S.lin('cases', 10, i * 8)} stroke={C.slate} strokeWidth={4} fill="none">
          {i === 0 ? <><rect x={x - 70} y={y - 45} width={140} height={90} rx={12} /><line x1={x - 70} y1={y - 15} x2={x + 70} y2={y - 15} strokeWidth={10} /></> : null}
          {i === 1 ? <><circle cx={x} cy={y} r={60} /><circle cx={x + 18} cy={y - 10} r={14} fill={C.red} stroke="none" /></> : null}
          {i === 2 ? <>{[[-50, -30], [40, -40], [0, 30], [60, 40], [-55, 45]].map((p, k) => <circle key={k} cx={x + p[0]} cy={y + p[1]} r={10} fill={k === 3 ? C.red : 'none'} />)}<path d={`M${x - 50},${y - 30} L${x + 40},${y - 40} L${x},${y + 30} L${x - 55},${y + 45} M${x},${y + 30} L${x + 60},${y + 40}`} /></> : null}
          {i === 3 ? <path d={`M${x - 80},${y} L${x - 40},${y} L${x - 25},${y - 30} L${x - 5},${y + 40} L${x + 15},${y - 60} L${x + 30},${y} L${x + 80},${y}`} /> : null}
          {i === 4 ? <><path d={`M${x - 60},${y + 30} A60,60 0 0 1 ${x + 60},${y + 30}`} /><line x1={x} y1={y + 30} x2={x + 48} y2={y - 26} stroke={C.red} /></> : null}
          <text x={x} y={y + 110} textAnchor="middle" fill={C.dim} stroke="none" fontFamily={FONT} fontWeight={700} fontSize={26}>{t}</text>
        </g>; })}
      </Svg> : null}
      {oneO > 0.01 ? <div style={{position: 'absolute', inset: 0, opacity: oneO}}>
        <Svg>
          {TYP.map((p, i) => <circle key={i} cx={m(p)[0]} cy={m(p)[1]} r={7} fill={P.raw} />)}
          {mi < 0 || mi === 2 ? outerSeg(KDE_SEGS) : null}
          {mi === 0 ? <path d={ellipsePath(meanOf(TYP), covOf(TYP), 2.4, m)} fill="none" stroke={C.violet} strokeWidth={4} /> : null}
          {mi === 1 ? MIXC.map((g, k) => <path key={k} d={ellipsePath(meanOf(g), covOf(g), 2.4, m)} fill="none" stroke={C.violet} strokeWidth={4} />) : null}
          <circle cx={m(STRAY)[0]} cy={m(STRAY)[1]} r={11} fill={S.on('one', 30) ? C.red : P.raw} />
        </Svg>
        <Lbl at="one" d={10} x={1250} y={330} c={C.violet} s={30}>model what's typical</Lbl>
        <Lbl at="one" d={30} x={1250} y={380} c={C.red} s={28}>flag what doesn't fit</Lbl>
        {mi >= 0 ? <Txt x={1250} y={470} c={C.text} s={30}>{['one Gaussian', 'a mixture of clusters', 'a kernel density'][mi]}</Txt> : null}
        <Lbl at="one" d={10} x={1250} y={560} c={C.dim} s={22}>one-class classification</Lbl>
      </div> : null}
      {S.on('robust') ? <div style={{position: 'absolute', inset: 0, opacity: S.lin('robust', 12)}}>
        <Fx x={0} y={180} w={1180} h={880} effects={[exposure({stops: exp})]}>
          <svg width={1180} height={880} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform="translate(0 -180)">
              <line x1={OPL.x0} y1={OPL.y0} x2={1100} y2={OPL.y0} stroke={C.dim} strokeWidth={3} />
              <line x1={OPL.x0} y1={OPL.y0} x2={OPL.x0} y2={230} stroke={C.dim} strokeWidth={3} />
              {OUT30.map((p, i) => <circle key={i} cx={om(p)[0]} cy={om(p)[1]} r={6} fill={P.raw} />)}
              <path d={ellipsePath(st.m, st.S, 2, om)} fill="none" stroke={after ? C.red : C.violet} strokeWidth={4} />
              <circle cx={lerp(1000, om(OUT_PT)[0], drop)} cy={lerp(180, om(OUT_PT)[1], drop)} r={10} fill={C.red} opacity={drop} />
            </g>
          </svg>
        </Fx>
        <Txt x={1250} y={380} c={C.text} s={30}>one outlier in thirty points</Txt>
        <Txt x={1250} y={450} c={after ? C.red : C.text} s={30} mono>{`sd    ${OUT_BEFORE.sd.toFixed(2)}${after ? ` → ${OUT_AFTER.sd.toFixed(2)}` : ''}`}</Txt>
        <Txt x={1250} y={500} c={after ? C.red : C.text} s={30} mono>{`corr  ${OUT_BEFORE.corr.toFixed(2)}${after ? ` → ${OUT_AFTER.corr.toFixed(2)}` : ''}`}</Txt>
        <Lbl at="robust" d={80} x={1250} y={580} c={C.violet} s={26}>nonparametric is safer</Lbl>
      </div> : null}
      <Illus x={1000} y={210} o={S.lin('one', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0702 The local outlier factor
const LPL0 = {x0: 220, y0: 960, k: 78};
const lm = (p: V2): V2 => [LPL0.x0 + p[0] * LPL0.k, LPL0.y0 - p[1] * LPL0.k];
export const S0702: React.FC = () => {
  const S = useS();
  const qi = S.on('far') ? 1 : S.on('edge') ? 0 : -1;
  const GW = 560, GX = 1200;
  return (
    <>
      <H color={C.red}>The local outlier factor</H>
      <Svg>
        <defs><clipPath id="lofclip"><rect x={0} y={230} width={1150} height={820} /></clipPath></defs>
        <g clipPath="url(#lofclip)">
        {LOF_T.map((p, j) => { const q = lm(p); return <g key={j} opacity={S.lin('circles', 10, j * 6)}>
          <circle cx={q[0]} cy={q[1]} r={dkT(p, 3, j) * LPL0.k} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={2.5} />
          <circle cx={q[0]} cy={q[1]} r={9} fill={P.raw} />
        </g>; })}
        {LOF_Q.map((p, k) => { if (k > qi) return null; const cue = k ? 'far' : 'edge'; const q = lm(p), r = dkT(p) * LPL0.k * S.ease(cue, 30, 10); return <g key={k} opacity={k < qi ? 0.35 : 1}>
          <circle cx={q[0]} cy={q[1]} r={r} fill={rgba(C.gold, 0.05)} stroke={k ? C.red : C.gold} strokeWidth={4} />
          <circle cx={q[0]} cy={q[1]} r={12} fill={k ? C.red : C.gold} />
        </g>; })}
        </g>
        {qi >= 0 ? (() => { const v = LOF_V[qi], cue = qi ? 'far' : 'edge', w = (Math.min(4, v) / 4) * GW * S.ease(cue, 30, 40); return <g>
          <rect x={GX} y={560} width={GW} height={36} rx={10} fill={C.panel2} stroke={C.line} strokeWidth={2} />
          <rect x={GX} y={560} width={w} height={36} rx={10} fill={qi ? C.red : C.gold} />
          {[0, 1, 2, 3, 4].map(t => <g key={t}><line x1={GX + (t / 4) * GW} y1={600} x2={GX + (t / 4) * GW} y2={612} stroke={C.dim} strokeWidth={2} /><text x={GX + (t / 4) * GW} y={640} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{t}</text></g>)}
          <line x1={GX + GW / 4} y1={546} x2={GX + GW / 4} y2={606} stroke={C.text} strokeWidth={3} />
        </g>; })() : null}
      </Svg>
      <Lbl at="circles" d={20} x={GX} y={300} c={C.dim} s={24}>each circle: the reach to the 3rd nearest</Lbl>
      <In at="circles" d={40} x={GX} y={360} w={680}><T s={25} w={700} mono c={C.text}>LOF(x) = d₃(x) / average of d₃(s)</T></In>
      <Lbl at="circles" d={50} x={GX} y={410} c={C.dim} s={22}>over the neighbours s of x</Lbl>
      {qi >= 0 ? <Txt x={GX} y={490} c={qi ? C.red : C.gold} s={40} mono w={800}>{`LOF = ${LOF_V[qi].toFixed(1)}`}</Txt> : null}
      <Lbl at="edge" d={50} x={GX} y={680} c={C.gold} s={26}>{qi === 1 ? '' : 'about as dense as its neighbours'}</Lbl>
      <Lbl at="far" d={50} x={GX} y={680} c={C.red} s={26}>much emptier: likely an outlier</Lbl>
      <Illus x={GX + 460} y={210} />
    </>
  );
};
