// Scenes for section 3: Beyond one input
import React from 'react';
import {C, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {flannel} from '@remotion/effects/flannel';
import {pattern} from '@remotion/effects/pattern';
import {D, Txt, Say, txt, tx, lerp, mix, clamp01, Pl, PX, PY, PP, PlaneG, PlaneL, Mk, Rook, Bishop, Oval, Leaf} from '../motifs';

// ---------------------------------------------------------------- F16 A slanted question
const PL: Pl = {x: 180, y: 330, s: 570};
const PR: Pl = {x: 1080, y: 330, s: 570};
const LEAVES = D.obLeaves as {lo: number[]; hi: number[]; k: number}[];
const CUTS = D.cuts as number[][];
const cutK = (i: number) => ({k: '20.8s', d: i * 18});
export const F16: React.FC = () => {
  const S = useS();
  const planes = S.lin('5.4s', 12);
  const pts = S.lin('15.2s', 14);
  // the test's line pivots through several angles on "angle"
  const piv = S.on('13.7s') && !S.on('15.2s', 10) ? S.lin('13.7s', 40) : -1;
  const cutDone = (i: number) => S.at(cutK(i).k, cutK(i).d + 14);
  const leafAt = (l: {lo: number[]; hi: number[]}) => {
    let f = S.at('23.2s');
    CUTS.forEach((c, i) => {
      const [ax, v, lo, hi] = c;
      const edges = ax === 0 ? [l.lo[0], l.hi[0]] : [l.lo[1], l.hi[1]];
      const span = ax === 0 ? [l.lo[1], l.hi[1]] : [l.lo[0], l.hi[0]];
      if (edges.some(e => Math.abs(e - v) < 1e-9) && span[0] >= lo - 1e-9 && span[1] <= hi + 1e-9) f = Math.max(f, cutDone(i));
    });
    return f;
  };
  // rook: rides the cut being drawn
  let rook: [number, number] | null = null;
  CUTS.forEach((c, i) => {
    const kk = cutK(i);
    if (S.on(kk.k, kk.d)) {
      const p = S.ease(kk.k, 14, kk.d);
      const [ax, v, lo, hi] = c;
      rook = ax === 0 ? PP(PL, v, lerp(lo, hi, p)) : PP(PL, lerp(lo, hi, p), v);
    }
  });
  const bish = S.ease('32.5s', 30);
  const snap = S.ease('46.7s', 18);
  const ang = lerp(Math.PI / 4, Math.PI / 2, snap); // the line's direction
  const cx = 5, cy = 5.3;
  const L = 7.6;
  const a0 = PP(PR, cx - L * Math.cos(ang), cy - L * Math.sin(ang)), a1 = PP(PR, cx + L * Math.cos(ang), cy + L * Math.sin(ang));
  const bp = mix(PP(PR, 0, 0.3), PP(PR, 9.7, 10), bish);
  return (
    <>
      <H color={C.cyan}>A slanted question</H>
      <Say at="5.4s" x={100} y={232} s={44} w={700} c={C.cyan} mono>{tx('w^Tx + w_0 > 0')}</Say>
      <Say at="s3" x={600} y={240} s={36} w={700} c={C.text} mono>w = (−1, {S.on('46.7s') ? <span style={{color: C.gold}}>0</span> : '1'})</Say>
      <Svg>
        <defs>
          <clipPath id="f16l"><rect x={PL.x} y={PL.y} width={PL.s} height={PL.s} /></clipPath>
          <clipPath id="f16r"><rect x={PR.x} y={PR.y} width={PR.s} height={PR.s} /></clipPath>
        </defs>
        <PlaneG p={PL} o={planes} />
        <PlaneG p={PR} o={planes} />
        {/* leaf boxes tint by class */}
        {LEAVES.map((l, i) => {
          const f = leafAt(l);
          if (S.f < f) return null;
          const o = clamp01((S.f - f) / 10);
          const [x0, y1] = PP(PL, l.lo[0], l.hi[1]), [x1, y0] = PP(PL, l.hi[0], l.lo[1]);
          return <rect key={i} x={x0} y={y1} width={x1 - x0} height={y0 - y1} fill={rgba(l.k ? C.amber : C.blue, 0.2 * o)} />;
        })}
        {D.ob.map((p: number[], i: number) => <Mk key={'l' + i} x={PX(PL, p[0])} y={PY(PL, p[1])} k={p[2]} r={6.5} o={pts} />)}
        {D.ob.map((p: number[], i: number) => <Mk key={'r' + i} x={PX(PR, p[0])} y={PY(PR, p[1])} k={p[2]} r={6.5} o={pts} />)}
        {/* univariate cuts */}
        {CUTS.map((c, i) => {
          const kk = cutK(i);
          if (!S.on(kk.k, kk.d)) return null;
          const p = S.ease(kk.k, 14, kk.d);
          const [ax, v, lo, hi] = c;
          const a = ax === 0 ? PP(PL, v, lo) : PP(PL, lo, v), b = ax === 0 ? PP(PL, v, lerp(lo, hi, p)) : PP(PL, lerp(lo, hi, p), v);
          return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.violet} strokeWidth={4} />;
        })}
        {S.on('30.7s') ? <line x1={PX(PL, 0)} y1={PY(PL, 0.3)} x2={PX(PL, 9.7)} y2={PY(PL, 10)} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('30.7s', 10)} /> : null}
        {rook ? <Rook x={rook[0]} y={rook[1] + 10} z={0.75} c={C.text} /> : null}
        {/* pivoting line before the points arrive */}
        {piv >= 0 ? (() => {
          const t = lerp(-0.2, Math.PI * 0.95, piv);
          const p0 = PP(PR, 5 - 6 * Math.cos(t), 5 - 6 * Math.sin(t)), p1 = PP(PR, 5 + 6 * Math.cos(t), 5 + 6 * Math.sin(t));
          return <line x1={p0[0]} y1={p0[1]} x2={p1[0]} y2={p1[1]} stroke={C.cyan} strokeWidth={4} opacity={1 - S.lin('15.2s', 10)} clipPath="url(#f16r)" />;
        })() : null}
        {/* the bishop's single diagonal move, then the special case */}
        {bish > 0 ? <g clipPath="url(#f16r)">
          {snap > 0 ? <line x1={a0[0]} y1={a0[1]} x2={a1[0]} y2={a1[1]} stroke={C.cyan} strokeWidth={5} />
            : <line x1={PX(PR, 0)} y1={PY(PR, 0.3)} x2={bp[0]} y2={bp[1]} stroke={C.cyan} strokeWidth={5} />}
        </g> : null}
        {bish > 0 && !S.on('s3') ? <Bishop x={bp[0]} y={bp[1] + 12} z={0.75} c={C.text} o={1 - S.lin('41.4s', 10)} /> : null}
      </Svg>
      <PlaneL p={PL} o={planes} />
      <PlaneL p={PR} o={planes} />
      <Say at="27.1s" x={PL.x} y={950} s={32} w={800} c={C.violet}>8 questions</Say>
      <Say at="28.2s" x={PL.x + 230} y={950} s={32} w={800} c={C.violet}>· 9 leaves</Say>
      <Say at="32.5s" x={PR.x + PR.s} y={282} s={30} w={700} c={C.cyan} a="r" mono out="46.7s">{tx('x_2 − x_1 − 0.3 > 0')}</Say>
      <Say at="41.4s" x={PR.x} y={950} s={32} w={800} c={C.cyan}>1 question · 0 errors</Say>
      <Say at="46.7s" x={PR.x + PR.s} y={282} s={30} w={700} c={C.gold} a="r">the special case: one input</Say>
      {S.on('20.8s') ? <Illus x={1660} y={236} t="illustration" at="20.8s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F17 The price of slant
const P17: Pl = {x: 150, y: 290, s: 540};
const LOGX = (e: number) => 820 + (e / 16) * 900;
export const F17: React.FC = () => {
  const S = useS();
  const s2 = S.ease('s2', 18);
  const a = 1 - s2; // the distinct-value set and its threads
  const axes = S.lin('6.0s', 12);
  const thV = S.lin('10.5s', 20), thH = S.lin('10.5s', 20, 22);
  const fl0 = S.at('13.4s'), fl1 = fl0 + 90;
  const flOn = S.f >= fl0 && S.f < fl1;
  const amt = clamp01(Math.min((S.f - fl0) / 10, (fl1 - S.f) / 10)) * 0.9;
  const tang = S.lin('19.8s', 34);
  const grey = S.lin('36.1s', 12);
  const dist = D.dist as number[][];
  // s2: CART dials and the line they swing
  const d1 = S.ease('41.5s', 50), d2 = S.ease('41.5s', 50, 60);
  const lineAng = lerp(lerp(0.15, 0.45, d1), Math.PI / 4, d2);
  const pool = S.ease('52.2s', 24);
  const lda = S.lin('52.2s', 12, 20);
  const m0 = D.lda.m0, m1 = D.lda.m1;
  const W = D.lda.w, W0 = D.lda.w0;
  // LDA line endpoints at x1 = 0 and 10: w1 x1 + w2 x2 + w0 = 0
  const ly = (x: number) => -(W[0] * x + W0) / W[1];
  const threads = (
    <svg width={P17.s} height={P17.s} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={P17.s} height={P17.s} fill="#1b1f27" />
      {D.thrX.map((v: number, i: number) => i / 99 <= thV ? <line key={'v' + i} x1={(v / 10) * P17.s} y1={0} x2={(v / 10) * P17.s} y2={P17.s} stroke={C.slate} strokeWidth={1.4} opacity={0.75} /> : null)}
      {D.thrY.map((v: number, i: number) => i / 99 <= thH ? <line key={'h' + i} x1={0} y1={P17.s - (v / 10) * P17.s} x2={P17.s} y2={P17.s - (v / 10) * P17.s} stroke={C.slate} strokeWidth={1.4} opacity={0.75} /> : null)}
    </svg>
  );
  return (
    <>
      <H color={C.cyan}>The price of slant</H>
      <Svg><PlaneG p={P17} /></Svg>
      {thV > 0 && a > 0 ? (
        <div style={{opacity: a * (1 - 0.6 * tang)}}>
          <Fx x={P17.x} y={P17.y} w={P17.s} h={P17.s} effects={flOn ? [flannel({amount: amt, size: 54, softness: 0.3, baseColor: '#3c4454', stripeColor: '#9aa3b5'})] : []}>{threads}</Fx>
        </div>
      ) : null}
      <Svg>
        <defs><clipPath id="f17"><rect x={P17.x} y={P17.y} width={P17.s} height={P17.s} /></clipPath></defs>
        {a > 0 ? dist.map((p, i) => <circle key={i} cx={PX(P17, p[0])} cy={PY(P17, p[1])} r={5.5} fill={C.text} opacity={a * S.lin(0, 12, 6)} />) : null}
        {tang > 0 && a > 0 ? <g clipPath="url(#f17)" opacity={a * (1 - 0.5 * grey)}>
          {D.pairs.slice(0, Math.round(140 * tang)).map(([i, j]: number[], k: number) => {
            const p = dist[i], q = dist[j];
            const dx = q[0] - p[0], dy = q[1] - p[1];
            const A = PP(P17, p[0] - dx * 20, p[1] - dy * 20), B = PP(P17, p[0] + dx * 20, p[1] + dy * 20);
            return <line key={k} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={grey > 0 ? C.dim : C.cyan} strokeWidth={1.3} opacity={0.5} />;
          })}
        </g> : null}
        {/* axis arrows */}
        {axes > 0 && a > 0 ? <g opacity={axes * a}>
          <line x1={P17.x} y1={P17.y + P17.s + 18} x2={P17.x + P17.s * axes} y2={P17.y + P17.s + 18} stroke={C.violet} strokeWidth={5} />
          <line x1={P17.x - 18} y1={P17.y + P17.s} x2={P17.x - 18} y2={P17.y + P17.s - P17.s * axes} stroke={C.violet} strokeWidth={5} />
        </g> : null}
        {/* s2: the diagonal set */}
        {s2 > 0 ? <g opacity={s2} clipPath="url(#f17)">
          {D.ob.map((p: number[], i: number) => {
            const m = p[2] ? m1 : m0;
            return <Mk key={i} x={PX(P17, lerp(p[0], m[0], pool * 0.55))} y={PY(P17, lerp(p[1], m[1], pool * 0.55))} k={p[2]} r={6} />;
          })}
          {(() => {
            const o = 1 - lda;
            const c = [5, 5.3];
            const A = PP(P17, c[0] - 8 * Math.cos(lineAng), c[1] - 8 * Math.sin(lineAng)), B = PP(P17, c[0] + 8 * Math.cos(lineAng), c[1] + 8 * Math.sin(lineAng));
            return <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C.cyan} strokeWidth={5} opacity={o} />;
          })()}
          {lda > 0 ? <line x1={PX(P17, 0)} y1={PY(P17, ly(0))} x2={PX(P17, 10)} y2={PY(P17, ly(10))} stroke={C.green} strokeWidth={5} opacity={lda} /> : null}
        </g> : null}
      </Svg>
      <PlaneL p={P17} ticks={false} />
      <Txt x={P17.x} y={P17.y + P17.s + 40} s={26} w={500} c={C.dim} it o={a}>for example: 100 points, all values distinct</Txt>
      {/* counts */}
      <Say at="13.4s" x={760} y={300} s={40} w={700} c={C.violet} mono out="s2">{tx('d × (N_m − 1) = 198')}</Say>
      <Say at="13.4s" d={6} x={760} y={350} s={26} w={600} c={C.dim} out="s2">every axis-parallel question: few enough to try</Say>
      <Say at="14.3s" x={760} y={404} s={40} w={700} c={C.cyan} mono out="s2">{tx('2^d · C(N_m, d)')}</Say>
      <Say at="14.3s" d={6} x={760} y={454} s={26} w={600} c={C.dim} out="s2">distinct linear splits, at most</Say>
      {/* s1: table over a log strip */}
      {S.on('s1') && a > 0 ? (
        <div style={{opacity: S.lin('s1', 10) * a}}>
          <div style={{position: 'absolute', left: 820, top: 520, display: 'grid', gridTemplateColumns: '220px 260px 420px', rowGap: 12, ...txt(32, 700, C.text, true)}}>
            <span style={txt(24, 800, C.dim)}>INPUTS</span><span style={txt(24, 800, C.violet)}>UNIVARIATE</span><span style={txt(24, 800, C.cyan)}>LINEAR</span>
            <span>d = 2</span><span style={{opacity: S.lin('23.8s', 8)}}>198</span><span style={{opacity: S.lin('26.9s', 8)}}>19,800</span>
            <span style={{opacity: S.lin('31.4s', 8)}}>d = 10</span><span style={{opacity: S.lin('31.4s', 8)}}>990</span><span style={{opacity: S.lin('33.7s', 8)}}>about 1.8 × 10{tx('^{16}')}</span>
          </div>
          <Svg>
            <line x1={LOGX(0)} y1={760} x2={LOGX(16)} y2={760} stroke={C.dim} strokeWidth={4} />
            {[0, 4, 8, 12, 16].map(e => <line key={e} x1={LOGX(e)} y1={750} x2={LOGX(e)} y2={770} stroke={C.dim} strokeWidth={3} />)}
            {[{v: 198, k: '23.8s', c: C.violet, y: 735}, {v: 19800, k: '26.9s', c: C.cyan, y: 735}, {v: 990, k: '31.4s', c: C.violet, y: 785}, {v: 1.7725756883394560e16, k: '33.7s', c: C.cyan, y: 785}].map((m, i) =>
              S.on(m.k) ? <circle key={i} cx={LOGX(Math.log10(m.v))} cy={m.y} r={11} fill={m.c} opacity={S.lin(m.k, 8)} /> : null)}
          </Svg>
          {[0, 4, 8, 12, 16].map(e => <Txt key={e} x={LOGX(e)} y={800} s={24} w={600} c={C.dim} a="c" mono>10{tx('^{' + e + '}')}</Txt>)}
          <Txt x={820} y={690} s={24} w={600} c={C.dim}>candidates, log scale (rows: d = 2 above, d = 10 below)</Txt>
        </div>
      ) : null}
      <Say at="36.1s" x={820} y={870} s={38} w={800} c={C.red} out="s2">exhaustive search: out</Say>
      {/* s2: heuristics */}
      {[{k: '41.5s', t: 'multivariate CART: tune one weight at a time, on a subset of inputs'}, {k: '47.8s', t: 'OC1: extends that search'},
        {k: '52.2s', t: 'two groups of classes, fit the line by linear discriminant analysis'}, {k: '57.1s', t: 'or train it to minimise classification error'}].map((it, i) =>
        <Say key={i} at={it.k} x={800} y={300 + i * 130} s={32} w={600} c={i === 2 ? C.green : C.text}><div style={{whiteSpace: 'normal', width: 1000, lineHeight: 1.25}}>{it.t}</div></Say>)}
      {S.on('41.5s') ? <>
        <Svg>
          {[0, 1].map(i => {
            const ang = (i === 0 ? d1 : d2) * Math.PI * 1.2 - Math.PI / 2;
            const x = 300 + i * 260, y = 930;
            return (
              <g key={i} opacity={S.lin('41.5s', 10)}>
                <circle cx={x} cy={y} r={48} fill={C.panel2} stroke={C.cyan} strokeWidth={4} />
                <line x1={x} y1={y} x2={x + 38 * Math.cos(ang)} y2={y + 38 * Math.sin(ang)} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
              </g>
            );
          })}
        </Svg>
        <Txt x={200} y={910} s={30} w={700} c={C.cyan} a="r" mono o={S.lin('41.5s', 10)}>{tx('w_1')}</Txt>
        <Txt x={460} y={910} s={30} w={700} c={C.cyan} a="r" mono o={S.lin('41.5s', 10)}>{tx('w_2')}</Txt>
        <Illus x={620} y={918} />
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F18 Pause: counting candidates
const BRX = 230, BRW = 1500;
const hx = (j: number) => BRX + 20 + (j * (BRW - 40)) / 99;
const rowY = (r: number) => 440 + r * 96;
export const F18: React.FC = () => {
  const S = useS();
  const fill1 = S.lin('17.2s', 30);
  const big = S.ease('19.4s', 14);
  const rest = S.lin('22.3s', 10);
  return (
    <>
      <H color={C.amber}>Your turn: counting candidates</H>
      <Ring x={1760} y={160} />
      <Txt x={100} y={236} s={34} w={600} c={C.text}>A node holds 100 points with 5 numeric inputs, all values distinct.</Txt>
      {S.on(0) ? <div style={{position: 'absolute', left: 100, top: 290}}>
        <span style={{...txt(34, 700, C.text), borderBottom: `4px solid ${rgba(C.gold, S.lin('9.4s', 10))}`, paddingBottom: 3}}>How many univariate splits does it need to try?</span>
      </div> : null}
      {[0, 1, 2, 3, 4].map(r => {
        const k = r === 0 ? '2.1s' : '3.3s', d = r === 0 ? 0 : (r - 1) * 4;
        if (!S.on(k, d)) return null;
        const o = S.lin(k, 10, d);
        const pegP = r === 0 ? fill1 : rest;
        return (
          <React.Fragment key={r}>
            <div style={{position: 'absolute', left: BRX, top: rowY(r) - 30, width: BRW, height: 60, borderRadius: 30, opacity: o, background: 'linear-gradient(180deg, #5a4630, #43341f)', border: '2px solid #7a6040'}} />
            <Txt x={BRX - 24} y={rowY(r) - 22} s={32} w={700} c={C.dim} a="r" mono o={o}>{tx(`x_${r + 1}`)}</Txt>
            <Svg>
              <g opacity={o}>
                {Array.from({length: 100}, (_, j) => {
                  const e = r === 0 && (j === 49 || j === 50) ? big : 0;
                  return <circle key={j} cx={hx(j)} cy={rowY(r)} r={4.5 * (1 + e * 1.6)} fill="#1a140c" stroke={e > 0 ? C.text : 'none'} strokeWidth={2} />;
                })}
                {Array.from({length: 99}, (_, j) => {
                  if (pegP <= j / 99) return null;
                  const e = r === 0 && j === 49 ? big : 0;
                  return <circle key={'p' + j} cx={(hx(j) + hx(j + 1)) / 2} cy={rowY(r)} r={4.5 * (1 + e * 2.2)} fill={C.gold} stroke={e > 0 ? C.bg : 'none'} strokeWidth={2} />;
                })}
              </g>
            </Svg>
          </React.Fragment>
        );
      })}
      {S.on('19.4s') ? <Txt x={(hx(49) + hx(50)) / 2} y={rowY(0) - 84} s={26} w={700} c={C.gold} a="c" o={big}>a threshold between two neighbouring values</Txt> : null}
      <Say at="14.0s" x={960} y={900} s={60} w={800} c={C.green} a="c" mono>5 × 99 = 495</Say>
    </>
  );
};

// ---------------------------------------------------------------- F19 Curved questions
const PQ: Pl = {x: 90, y: 320, s: 470, lo: -3, hi: 3};
const PS: Pl = {x: 800, y: 320, s: 460};
const PN: Pl = {x: 1400, y: 424, s: 390};
const pathOf = (p: Pl, f: (t: number) => [number, number], n = 160, t0 = 0, t1 = 1) => {
  let d = '';
  for (let i = 0; i <= n; i++) { const [a, b] = f(t0 + ((t1 - t0) * i) / n); d += `${i ? 'L' : 'M'}${PX(p, a).toFixed(1)},${PY(p, b).toFixed(1)}`; }
  return d;
};
export const F19: React.FC = () => {
  const S = useS();
  const conic = S.on('15.0s') ? 2 : S.on('13.7s') ? 1 : S.on('12.9s') ? 0 : -1;
  const ck = ['12.9s', '13.7s', '15.0s'][Math.max(0, conic)];
  const draw = conic >= 0 ? S.ease(ck, 14) : 0;
  const W22 = ['2', '0', '−1'][Math.max(0, conic)];
  const eqs = [tx('x_1^2 + 2x_2^2 − 4 > 0'), tx('x_1^2 − x_2 > 0'), tx('x_1^2 − x_2^2 > 0')];
  const ww = [['w = 0', 'w_0 = −4'], ['w = (0, −1)', 'w_0 = 0'], ['w = 0', 'w_0 = 0']];
  const paths = [
    [pathOf(PQ, t => [2 * Math.cos(t * 2 * Math.PI), Math.SQRT2 * Math.sin(t * 2 * Math.PI)])],
    [pathOf(PQ, t => [lerp(-1.73, 1.73, t), lerp(-1.73, 1.73, t) ** 2])],
    [pathOf(PQ, t => [lerp(-3, 3, t), lerp(-3, 3, t)]), pathOf(PQ, t => [lerp(-3, 3, t), -lerp(-3, 3, t)])],
  ];
  const spin = S.ease('18.5s', 26);
  const cxy = PP(PS, 5, 5), R = (3 / 10) * PS.s;
  const net = S.lin('23.2s', 12);
  const ridge = (i: number) => S.ease('25.0s', 14, i * 14);
  const bend = S.ease('27.5s', 30);
  const line = S.lin('31.7s', 12);
  const lineup = S.on('31.7s');
  return (
    <>
      <H color={C.cyan}>Curved questions</H>
      {/* quadratic */}
      <Say at="3.5s" x={90} y={240} s={34} w={700} c={C.text} mono><span style={{borderBottom: `4px solid ${C.gold}`}}>{tx('x^TWx')}</span>{tx(' + w^Tx + w_0 > 0')}</Say>
      {S.on('3.5s') ? (
        <>
          <Svg>
            <g opacity={S.lin('3.5s', 12)}>
              <PlaneG p={PQ} squares={6} />
              <line x1={PX(PQ, 0)} y1={PQ.y} x2={PX(PQ, 0)} y2={PQ.y + PQ.s} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />
              <line x1={PQ.x} y1={PY(PQ, 0)} x2={PQ.x + PQ.s} y2={PY(PQ, 0)} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />
              <defs><clipPath id="f19q"><rect x={PQ.x} y={PQ.y} width={PQ.s} height={PQ.s} /></clipPath></defs>
              {conic >= 0 ? paths[conic].map((d, i) => <path key={conic + '_' + i} d={d} fill="none" stroke={C.cyan} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} clipPath="url(#f19q)" />) : null}
            </g>
          </Svg>
          <div style={{position: 'absolute', left: 584, top: 340, opacity: S.lin('3.5s', 12), display: 'flex', alignItems: 'center', gap: 10, ...txt(32, 700, C.text, true)}}>
            <span>W =</span>
            <div style={{borderLeft: `3px solid ${C.text}`, borderRight: `3px solid ${C.text}`, borderRadius: 6, padding: '4px 10px', display: 'grid', gridTemplateColumns: '44px 44px', rowGap: 4, textAlign: 'center'}}>
              <span>1</span><span>0</span><span>0</span><span style={{color: conic >= 0 ? C.gold : C.text}}>{conic >= 0 ? W22 : 'a'}</span>
            </div>
          </div>
          {conic >= 0 ? <>
            <Txt x={584} y={460} s={26} w={600} c={C.dim} mono>{tx(ww[conic][0])}</Txt>
            <Txt x={584} y={496} s={26} w={600} c={C.dim} mono>{tx(ww[conic][1])}</Txt>
            <Txt x={PQ.x} y={PQ.y + PQ.s + 16} s={28} w={700} c={C.cyan} mono>{eqs[conic]}</Txt>
            <Txt x={584} y={550} s={28} w={700} c={C.text}>{['ellipse', 'parabola', 'pair of lines'][conic]}</Txt>
            <Illus x={584} y={600} t="for example" />
          </> : null}
        </>
      ) : null}
      {/* sphere: a spinner */}
      <Say at="s1" x={800} y={236} s={38} w={600} c={C.text}><span style={{letterSpacing: -3, marginRight: 4}}>||</span>x − c<span style={{letterSpacing: -3, marginLeft: 4, marginRight: 10}}>||</span>≤ α</Say>
      {S.on('16.1s') ? (
        <>
          <Svg>
            <g opacity={S.lin('16.1s', 10)}>
              <PlaneG p={PS} squares={10} />
              {spin > 0 ? <path d={`M${cxy[0]},${cxy[1]} L${cxy[0] + R},${cxy[1]} A${R},${R} 0 ${spin > 0.5 ? 1 : 0} 0 ${cxy[0] + R * Math.cos(spin * 2 * Math.PI - 1e-4)},${cxy[1] - R * Math.sin(spin * 2 * Math.PI - 1e-4)} Z`} fill={rgba(C.cyan, 0.28)} stroke="none" /> : null}
              {spin >= 1 ? <circle cx={cxy[0]} cy={cxy[1]} r={R} fill="none" stroke={C.cyan} strokeWidth={4} /> : null}
              <line x1={cxy[0]} y1={cxy[1]} x2={cxy[0] + R * Math.cos(spin * 2 * Math.PI)} y2={cxy[1] - R * Math.sin(spin * 2 * Math.PI)} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
              <circle cx={cxy[0] + R * Math.cos(spin * 2 * Math.PI)} cy={cxy[1] - R * Math.sin(spin * 2 * Math.PI)} r={9} fill={C.gold} />
              <circle cx={cxy[0]} cy={cxy[1]} r={10} fill={C.text} />
            </g>
          </Svg>
          <Say at="19.3s" x={cxy[0] + R / 2} y={cxy[1] - 54} s={34} w={800} c={C.gold} a="c">α</Say>
          <Say at="20.0s" x={cxy[0] - 22} y={cxy[1] + 8} s={32} w={800} c={C.text} a="r">c</Say>
          <Illus x={PS.x} y={PS.y + PS.s + 16} t="for example" />
        </>
      ) : null}
      {/* network node */}
      {S.on('23.2s') ? (
        <>
          <div style={{position: 'absolute', left: 1400, top: 226, width: 380, height: 150, borderRadius: '50%', opacity: net, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1)}} />
          <Svg>
            <g opacity={net}>
              {[[1480, 270], [1480, 330]].map((a, i) => [[1590, 255], [1590, 300], [1590, 345]].map((b, j) => <line key={i + '' + j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(C.gold, 0.6)} strokeWidth={2} />))}
              {[[1590, 255], [1590, 300], [1590, 345]].map((b, j) => <line key={'o' + j} x1={b[0]} y1={b[1]} x2={1700} y2={300} stroke={rgba(C.gold, 0.6)} strokeWidth={2} />)}
              {[[1480, 270], [1480, 330], [1700, 300]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={11} fill={C.panel2} stroke={C.gold} strokeWidth={3} />)}
              {[[1590, 255], [1590, 300], [1590, 345]].map((p, i) => <circle key={'h' + i} cx={p[0]} cy={p[1]} r={11} fill={ridge(i) > 0 ? C.gold : C.panel2} stroke={C.gold} strokeWidth={3} />)}
              <PlaneG p={PN} squares={10} />
              <defs><clipPath id="f19n"><rect x={PN.x} y={PN.y} width={PN.s} height={PN.s} /></clipPath></defs>
              <g clipPath="url(#f19n)">
                {D.ridges.map((r: any, i: number) => {
                  const p = ridge(i);
                  if (p <= 0) return null;
                  // the unit's line u . x + b = 0, drawn as a soft ridge band
                  const x2 = (x: number) => -(r.u[0] * x + r.b) / r.u[1];
                  const A = PP(PN, 0, x2(0)), B = PP(PN, 10, x2(10));
                  const E = mix(A, B, p);
                  return (
                    <g key={i} opacity={1 - 0.6 * bend}>
                      <line x1={A[0]} y1={A[1]} x2={E[0]} y2={E[1]} stroke={rgba(C.gold, 0.18)} strokeWidth={34} strokeLinecap="round" />
                      <line x1={A[0]} y1={A[1]} x2={E[0]} y2={E[1]} stroke={rgba(C.gold, 0.6)} strokeWidth={3} />
                    </g>
                  );
                })}
                {bend > 0 ? <path d={pathOf(PN, t => D.bound[Math.min(120, Math.round(t * 120))] as [number, number], 120)} fill="none" stroke={C.gold} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - bend} /> : null}
              </g>
            </g>
          </Svg>
          <Txt x={1590} y={384} s={24} w={600} c={C.dim} a="c" o={net}>2 inputs · 3 hidden · 1 output</Txt>
          {bend > 0 ? <Illus x={PN.x} y={PN.y + PN.s + 14} t="for example" /> : null}
        </>
      ) : null}
      {/* lineup, in order of flexibility */}
      {lineup ? (
        <>
          <Svg>
            {[0, 1, 2, 3].map(i => {
              const x = 330 + i * 300, y = 862, s = 120;
              const o = S.lin('31.7s', 8, i * 3);
              return (
                <g key={i} opacity={o}>
                  <rect x={x} y={y} width={s} height={s} rx={10} fill={C.panel2} stroke={C.line} strokeWidth={2} />
                  {i === 0 ? <line x1={x + 15} y1={y + s - 15} x2={x + s - 15} y2={y + 15} stroke={C.cyan} strokeWidth={4} /> : null}
                  {i === 1 ? <ellipse cx={x + s / 2} cy={y + s / 2} rx={42} ry={28} fill="none" stroke={C.cyan} strokeWidth={4} /> : null}
                  {i === 2 ? <circle cx={x + s / 2} cy={y + s / 2} r={36} fill={rgba(C.cyan, 0.28)} stroke={C.cyan} strokeWidth={4} /> : null}
                  {i === 3 ? <path d={`M${x + 8},${y + 90} C${x + 40},${y + 10} ${x + 60},${y + 120} ${x + 112},${y + 30}`} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
                </g>
              );
            })}
          </Svg>
          <Txt x={1520} y={902} s={32} w={800} c={C.text} o={line}>more flexible →</Txt>
          {['line', 'conic', 'disc', 'network'].map((t, i) => <Txt key={i} x={330 + i * 300 + 140} y={904} s={26} w={600} c={C.dim} o={line}>{t}</Txt>)}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F20 How complex should a node be?
const BIG = (() => {
  const n: {x: number; y: number; l: number}[] = [];
  for (let l = 0; l < 4; l++) for (let i = 0; i < 2 ** l; i++) n.push({x: 100 + ((i + 0.5) * 800) / 2 ** l, y: 300 + l * 125, l});
  return n;
})();
const SM = [{x: 1400, y: 330}, {x: 1210, y: 560}, {x: 1590, y: 560}];
export const F20: React.FC = () => {
  const S = useS();
  const A = 1 - S.lin('s1', 12);
  const swell = S.ease('23.8s', 30);
  const gone = S.lin('27.2s', 12);
  // particles stream down the big tree
  const parts = Array.from({length: 40}, (_, i) => {
    const r = (k: number) => { const v = Math.sin((i + 1) * k) * 10000; return v - Math.floor(v); };
    let idx = 0; const path = [0];
    const depth = r(3.1) < 0.45 ? 1 : r(3.1) < 0.8 ? 2 : 3;
    for (let d = 0; d < depth; d++) { idx = 2 * idx + 1 + (r(7.7 + d) < 0.5 ? 0 : 1); path.push(idx); }
    return {path, t0: S.at('15.9s') + Math.floor(r(1.3) * 90)};
  });
  const tryout = S.on('s1');
  const chips = [{t: 'one input', c: C.violet, sc: 0.62}, {t: 'linear', c: C.cyan, sc: 0.68}, {t: 'network', c: C.gold, sc: 0.7}];
  const slide = S.ease('45.0s', 22);
  const levels = [{n: 8, sc: 1}, {n: 16, sc: 0.5}, {n: 32, sc: 0.25}];
  const TW = 100, TH = 44;
  return (
    <>
      <H color={C.gold}>How complex should a node be?</H>
      {/* part 1: a big readable tree and a small dense one */}
      {A > 0 ? (
        <div style={{opacity: A}}>
          <Svg>
            {BIG.map((n, i) => i > 0 ? (() => { const p = BIG[Math.floor((i - 1) / 2)]; const o = S.lin('9.1s', 8, n.l * 6); return <line key={i} x1={p.x} y1={p.y} x2={n.x} y2={n.y} stroke={C.slate} strokeWidth={2.5} opacity={o} />; })() : null)}
            {parts.map((p, i) => {
              const t = (S.f - p.t0) / 14;
              if (t < 0 || t > p.path.length) return null;
              const seg = Math.min(p.path.length - 2, Math.floor(t)), u = clamp01(t - seg);
              if (p.path.length < 2) return null;
              const a = BIG[p.path[seg]], b = BIG[p.path[seg + 1]];
              const fade = t > p.path.length - 1 ? 1 - (t - (p.path.length - 1)) : 1;
              return <circle key={i} cx={lerp(a.x, b.x, u)} cy={lerp(a.y, b.y, u)} r={6} fill={C.green} opacity={fade} />;
            })}
            {SM.slice(1).map((n, i) => <line key={i} x1={SM[0].x} y1={SM[0].y} x2={n.x} y2={n.y} stroke={C.slate} strokeWidth={3} opacity={S.lin('12.8s', 8) * (1 - gone)} />)}
          </Svg>
          {BIG.map((n, i) => <Oval key={i} x={n.x} y={n.y} w={74} h={42} s={22} t="" c={C.violet} o={S.lin('9.1s', 8, n.l * 6)} />)}
          <Say at="9.1s" x={100} y={760} s={30} w={700} c={C.violet}>simple nodes: a large tree you can read</Say>
          {SM.map((n, i) => i === 0 ? null : <Oval key={i} x={n.x} y={n.y} w={190} h={90} t="" c={C.cyan} o={S.lin('12.8s', 8, i * 4) * (1 - swell)} />)}
          <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('12.8s', 8)}}>
            <Oval x={SM[0].x} y={SM[0].y + swell * 90} w={230 + swell * 520} h={100 + swell * 260} t="" c={C.gold} sc={1} />
          </div>
          {/* dense: draw a tiny network glyph in each complex node */}
          <Svg>
            {SM.map((n, i) => (i === 0 || swell < 0.3) ? (
              <g key={i} opacity={S.lin('12.8s', 8) * (i === 0 ? 1 : 1 - swell)} transform={`translate(${n.x} ${n.y + (i === 0 ? swell * 90 : 0)})`}>
                {[-30, 0, 30].map(a => [-24, 24].map(b => <line key={a + '_' + b} x1={-36} y1={b * 0.6} x2={0} y2={a * 0.7} stroke={rgba(C.text, 0.5)} strokeWidth={2} />))}
                {[-30, 0, 30].map(a => <line key={'o' + a} x1={0} y1={a * 0.7} x2={36} y2={0} stroke={rgba(C.text, 0.5)} strokeWidth={2} />)}
                {[[-36, -14], [-36, 14], [0, -21], [0, 0], [0, 21], [36, 0]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r={6} fill={C.text} />)}
              </g>
            ) : null)}
          </Svg>
          <Say at="12.8s" x={1060} y={800} s={30} w={700} c={C.gold} out="23.8s">complex nodes: small, hard to read</Say>
          {/* overfit inset by a deep complex node */}
          {S.on('20.1s') ? (() => {
            const o = S.lin('20.1s', 10) * (1 - swell);
            const pts = [[1650, 640], [1690, 660], [1672, 700], [1630, 690]];
            return (
              <Svg>
                <g opacity={o} transform="translate(0 50)">
                  <line x1={SM[2].x} y1={SM[2].y - 5} x2={1660} y2={610} stroke={C.slate} strokeWidth={2} strokeDasharray="6 6" />
                  <path d="M1618,650 C1610,610 1680,600 1702,640 C1730,690 1690,740 1660,712 C1640,700 1652,730 1620,712 C1596,700 1626,676 1618,650 Z" fill={rgba(C.red, 0.15)} stroke={C.red} strokeWidth={3} />
                  {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill={C.green} />)}
                </g>
              </Svg>
            );
          })() : null}
          <Say at="20.1s" x={1500} y={850} s={28} w={700} c={C.red} out="23.8s">few examples: it overfits</Say>
          <Say at="15.9s" x={100} y={806} s={26} w={600} c={C.green}>examples thin out at every level</Say>
          <Say at="27.2s" x={1400} y={850} s={36} w={800} c={C.slate} a="c">no longer a tree</Say>
          <Illus x={1660} y={236} />
        </div>
      ) : null}
      {/* part 2: a tryout at one node */}
      {tryout ? (
        <div style={{opacity: S.lin('s1', 12)}}>
          <Txt x={100} y={250} s={30} w={700} c={C.text}>omnivariate: choose the node type per node</Txt>
          <Oval x={480} y={360} w={240} h={84} t="" c={C.slate} />
          {chips.map((c, i) => {
            if (!S.on('39.3s', i * 5)) return null;
            const p = S.sp('39.3s', i * 5);
            const into = i === 0 ? slide : 0;
            const x = lerp(140 + i * 250, 480 - 105, into), y = lerp(470, 335, into);
            return <div key={i} style={{position: 'absolute', left: x, top: y + (1 - p) * 20, width: 210, height: 52, borderRadius: 26, opacity: Math.min(1, p * 1.5) * (i > 0 ? 1 - 0.5 * slide : 1),
              background: rgba(c.c, 0.18), border: `3px solid ${c.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, c.c)}}>{c.t}</div>;
          })}
          {S.on('43.7s') ? (
            <Svg>
              {chips.map((c, i) => {
                const h = c.sc * 260 * S.ease('43.7s', 16, i * 4);
                return <rect key={i} x={185 + i * 250} y={880 - h} width={120} height={h} rx={6} fill={rgba(c.c, 0.4)} stroke={c.c} strokeWidth={2.5} />;
              })}
              <line x1={140} y1={880 - 0.8 * 260} x2={860} y2={880 - 0.8 * 260} stroke={C.text} strokeWidth={3} strokeDasharray="12 8" opacity={S.lin('43.7s', 10, 10)} />
              {Array.from({length: 24}, (_, j) => <circle key={j} cx={160 + j * 30} cy={910} r={7} fill={j % 3 ? C.blue : C.amber} opacity={S.lin('43.7s', 10)} />)}
            </Svg>
          ) : null}
          <Say at="43.7s" d={10} x={500} y={622} s={26} w={700} c={C.text} a="c">significantly better</Say>
          <Say at="43.7s" x={160} y={936} s={24} w={600} c={C.dim}>scored on validation data</Say>
          <Say at="45.0s" x={760} y={340} s={28} w={700} c={C.violet}>the simpler one</Say>
        </div>
      ) : null}
      {/* part 3: an omnivariate tree, and the one-input tiles multiplying */}
      {S.on('s2') ? (
        <>
          <Svg>
            {[[1410, 300, 1210, 400], [1410, 300, 1610, 400], [1210, 400, 1110, 490], [1210, 400, 1310, 490], [1610, 400, 1510, 490], [1610, 400, 1710, 490]].map(([a, b, c, d], i) =>
              <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={C.slate} strokeWidth={3} opacity={i < 2 ? S.lin('51.4s', 10) : S.lin('56.6s', 10)} />)}
          </Svg>
          <Oval x={1410} y={300} w={170} h={66} t="network" s={24} mono={false} c={C.gold} o={S.lin('51.4s', 10)} />
          <Oval x={1210} y={400} w={140} h={56} t="linear" s={24} mono={false} c={C.cyan} o={S.lin('51.4s', 10, 6)} />
          <Oval x={1610} y={400} w={140} h={56} t="linear" s={24} mono={false} c={C.cyan} o={S.lin('51.4s', 10, 6)} />
          {[1110, 1310, 1510, 1710].map((x, i) => <Oval key={i} x={x} y={490} w={88} h={40} t="" c={C.violet} o={S.lin('56.6s', 10, i * 3)} />)}
          <Say at="51.4s" x={1010} y={232} s={26} w={600} c={C.dim}>near the root: complex nodes</Say>
          <Say at="56.6s" x={1810} y={520} s={24} w={600} c={C.violet} a="r">near the leaves: one input</Say>
          {S.on('58.2s') ? levels.map((lv, r) => {
            const d = r * 14;
            if (!S.on('58.2s', d)) return null;
            const rev = S.ease('58.2s', 16, d);
            const y = 560 + [0, 60, 96][r];
            return (
              <div key={r} style={{position: 'absolute', left: 1010, top: y, width: 800, height: TH, clipPath: `inset(0 ${100 - rev * 100}% 0 0)`}}>
                <Fx w={800} h={TH} effects={[pattern({scale: lv.sc, cropRight: 800 - TW, gapY: 200, wrap: false})]}>
                  <div style={{position: 'absolute', left: 6, top: 2, width: TW - 12, height: TH - 4, borderRadius: '50%', border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.3), boxSizing: 'border-box'}} />
                </Fx>
              </div>
            );
          }) : null}
          {S.on('58.2s') ? levels.map((lv, r) => <Txt key={r} x={995} y={560 + [0, 60, 96][r] + [4, -6, -14][r]} s={24} w={700} c={C.violet} a="r" mono o={S.lin('58.2s', 8, r * 14)}>{lv.n}</Txt>) : null}
          <Say at="60.5s" x={1010} y={680} s={32} w={800} c={C.violet}>most nodes: one input</Say>
          <Illus x={1660} y={680} />
        </>
      ) : null}
    </>
  );
};
void Leaf; void PlaneL; void Bishop;
