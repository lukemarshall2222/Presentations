// Chapter 2: the standard kernels.
import React from 'react';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {
  Fx, Illus, Lbl, Txt, P, Swap, Dot, Frame, RoadG, roadOf, toS, polyD, shiftD, lerp, clamp01, rnd, type V2,
  PQ, PQ_BOX, PQ_FIT, PQ_LIN, PHI, PX, PY, PPROD, XOR, XOR_Q, XOR_QK, XOR_QSUM, xorG, kPoly,
  GP, GP_BOX, GP_FIT, GP_SPREADS, GV, CV, CV_C, CV_S2, CV_BEST, SIGX, SIGK, SIGE, MAHA_S, dot,
} from './_shared';

// ---------------------------------------------------------------- S0201 Polynomial
const TILES = ['1', '2x₁y₁', '2x₂y₂', '2x₁x₂y₁y₂', 'x₁²y₁²', 'x₂²y₂²'];
const XH = ['1', '√2·x₁', '√2·x₂', '√2·x₁x₂', 'x₁²', 'x₂²'], YH = XH.map(s => s.replace(/x/g, 'y'));
const TW = 196, TG = 36, TX = 100, TY = 430;
const COLX = 160, COLY = 584, COLDY = 56, COLW = 200, COLGAP = 110;
const IPL = (() => { const k = Math.min(600 / 5.2, 520 / 4.4); return {cx: 1500, cy: 590, k}; })();
const imap = toS(IPL);
const QROAD = roadOf(PQ_FIT.g, PQ_BOX, imap, 90, 80), LROAD2 = roadOf(PQ_LIN.g, PQ_BOX, imap, 60, 80);
const LIN_BAD = PQ.X.map((x: number[], i: number) => i).filter((i: number) => Math.sign(PQ_LIN.g(PQ.X[i])) !== PQ.r[i]);
export const S0201: React.FC = () => {
  const S = useS();
  const sp = S.ease('split', 34, 10);
  const q1 = S.ease('q1', 24, 6);
  return (
    <>
      <H color={C.blue}>Polynomial</H>
      <In at="poly" x={TX} y={270} from="left"><T s={44} mono>K(x, y) = (xᵀy + 1)<sup style={{fontSize: 28}}>q</sup></T></In>
      <In at="expand" x={TX} y={346} from="fade"><T s={34} mono c={C.dim}>q = 2: (x₁y₁ + x₂y₂ + 1)²  =</T></In>
      {/* the strip unfolds into six tiles, then each tile splits into its x half and its y half */}
      {TILES.map((t, i) => {
        const u = S.ease('expand', 14, 8 + i * 8);
        return <div key={i} style={{position: 'absolute', left: TX + i * (TW + TG), top: TY, width: TW, height: 70, perspective: 800, opacity: (u > 0 ? 1 : 0) * (1 - clamp01(sp * 1.6))}}>
          <div style={{width: TW, height: 70, borderRadius: 12, background: C.panel2, border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, color: C.text,
            transformOrigin: 'left center', transform: `rotateY(${(1 - u) * 88}deg)`}}>{t}</div>
          {i ? <div style={{position: 'absolute', left: -TG, top: 0, width: TG, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, color: C.dim, opacity: u}}>+</div> : null}
        </div>;
      })}
      {S.on('split') ? [0, 1].map(side => (H0 => TILES.map((_, i) => {
        const x0 = TX + i * (TW + TG) + side * (TW / 2), y0 = TY + 18;
        const x1 = COLX + side * (COLW + COLGAP), y1 = COLY + i * COLDY;
        const e = S.ease('split', 30, 6 + i * 5);
        return <div key={`${side}${i}`} style={{position: 'absolute', left: lerp(x0, x1, e), top: lerp(y0, y1, e), width: lerp(TW / 2, COLW, e), height: 46, borderRadius: 10,
          background: rgba(side ? C.violet : C.teal, 0.18), border: `2px solid ${side ? C.violet : C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: MONO, fontSize: lerp(17, 25, e), color: C.text, whiteSpace: 'nowrap', overflow: 'hidden'}}>{H0[i]}</div>;
      }))(side ? YH : XH)) : null}
      <Lbl at="split" d={34} x={COLX + COLW / 2} y={COLY - 50} s={28} c={C.teal} center mono>φ(x)</Lbl>
      <Lbl at="split" d={34} x={COLX + COLW * 1.5 + COLGAP} y={COLY - 50} s={28} c={C.violet} center mono>φ(y)</Lbl>
      <Lbl at="split" d={40} x={COLX + COLW + COLGAP / 2} y={COLY + 2.4 * COLDY} s={60} c={C.gold} center>·</Lbl>
      <Lbl at="split" d={48} x={COLX + 2 * COLW + COLGAP + 40} y={COLY + 2.6 * COLDY} s={32} c={C.gold} mono>= (xᵀy + 1)²</Lbl>
      {/* inset: a quadratic road, relaxing straight when q = 1 */}
      <Svg>
        <g opacity={S.lin('inset', 14)}>
          <Frame map={imap} box={PQ_BOX} axes={false} />
          <RoadG r={QROAD} o={1 - q1} />
          <RoadG r={LROAD2} o={q1} />
          {PQ.X.map((x: number[], i: number) => <Dot key={i} p={imap(x)} c={PQ.r[i] > 0 ? P.pos : P.neg} r={11} sv={(q1 < 0.5 ? PQ_FIT : PQ_LIN).sv.includes(i)} />)}
          {LIN_BAD.map((i: number) => { const p = imap(PQ.X[i]); return <g key={i} opacity={S.lin('q1', 8, 24)}><line x1={p[0] - 17} y1={p[1] - 17} x2={p[0] + 17} y2={p[1] + 17} stroke={C.red} strokeWidth={5} /><line x1={p[0] + 17} y1={p[1] - 17} x2={p[0] - 17} y2={p[1] + 17} stroke={C.red} strokeWidth={5} /></g>; })}
        </g>
      </Svg>
      <Lbl at="inset" d={8} x={imap([PQ_BOX[0], 0])[0]} y={imap([0, PQ_BOX[3]])[1] - 46} s={28} c={C.gold} mono out="q1">q = 2</Lbl>
      <Lbl at="q1" d={10} x={imap([PQ_BOX[0], 0])[0]} y={imap([0, PQ_BOX[3]])[1] - 46} s={28} c={C.gold} mono>q = 1: the linear kernel</Lbl>
      <Illus at="inset" x={imap([PQ_BOX[1], 0])[0] - 172} y={imap([0, PQ_BOX[3]])[1] - 44} />
      <Lbl at="inset" d={16} x={imap([PQ_BOX[0], 0])[0]} y={imap([0, PQ_BOX[2]])[1] + 14} s={24} c={C.dim}>one dot product, one addition, one square</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Pause: two ways to 36
const R2 = Math.SQRT2;
const showF = (v: number) => { if (Math.abs(v - Math.round(v)) < 1e-9) return `${Math.round(v)}`; const n = Math.round(v / R2); if (Math.abs(n * R2 - v) > 1e-9) throw new Error('feature form ' + v); return `${n === 1 ? '' : n}√2`; };
const FX = PHI(PX).map(showF), FY = PHI(PY).map(showF);
const PR = PPROD.map((v: number) => Math.round(v));
const PSUM = PR.reduce((a: number, b: number) => a + b, 0);
if (PSUM !== 36 || dot(PX, PY) !== 5) throw new Error('36');
export const S0202: React.FC = () => {
  const S = useS();
  const cx = [920, 1140, 1360], ry = (i: number) => 500 + i * 56;
  let acc = 0;
  PR.forEach((v: number, i: number) => { acc += v * S.ease('a2', 12, 250 + i * 16); });
  const sumW = (acc / 36) * 600;
  return (
    <>
      <H color={C.blue}>Pause: two ways to 36</H>
      <div style={{position: 'absolute', left: 120, top: 262, color: C.text}}>
        <In at="q" w={1400}><T s={38} mono>x = (1, 2),{'\u00a0\u00a0\u00a0'}y = (3, 1)</T></In>
        <In at="q" d={10} y={62} w={1400}><T s={38} mono>K(x, y) = (xᵀy + 1)²</T></In>
        <In at="q" d={20} y={124} w={1400}><T s={34} mono c={C.dim}>φ(v) = (1, √2v₁, √2v₂, √2v₁v₂, v₁², v₂²)</T></In>
      </div>
      <Ring x={1700} y={360} />
      {/* the direct route */}
      <Lbl at="a1" x={120} y={520} s={26} c={C.dim}>directly</Lbl>
      <Lbl at="a1" d={6} x={120} y={566} s={40} mono>xᵀy = 1·3 + 2·1 = 5</Lbl>
      <Lbl at="a1" d={40} x={120} y={630} s={40} mono>(5 + 1)² = <span style={{color: C.gold}}>36</span></Lbl>
      {/* the long route: six features each, multiplied in pairs */}
      <Lbl at="a2" x={cx[0]} y={448} s={26} c={C.teal} center mono>φ(x)</Lbl>
      <Lbl at="a2" d={8} x={cx[2]} y={448} s={26} c={C.violet} center mono>φ(y)</Lbl>
      <Lbl at="a2" d={240} x={cx[1]} y={448} s={26} c={C.gold} center>products</Lbl>
      {FX.map((t: string, i: number) => <Lbl key={i} at="a2" d={10 + i * 18} x={cx[0]} y={ry(i)} s={34} c={C.text} center mono>{t}</Lbl>)}
      {FY.map((t: string, i: number) => <Lbl key={i} at="a2" d={130 + i * 16} x={cx[2]} y={ry(i)} s={34} c={C.text} center mono>{t}</Lbl>)}
      {PR.map((v: number, i: number) => <Lbl key={i} at="a2" d={250 + i * 16} x={cx[1]} y={ry(i)} s={34} c={C.gold} center mono>{v}</Lbl>)}
      <Svg>
        {S.on('a2', 250) ? <g>
          <rect x={840} y={850} width={600} height={26} rx={13} fill={C.panel2} />
          <rect x={840} y={850} width={sumW} height={26} rx={13} fill={rgba(C.gold, 0.85)} />
        </g> : null}
        {S.on('eq') ? <path d={`M${420},${690} C${420},${870} ${700},${863} ${830},${863}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="1000" strokeDashoffset={1000 * (1 - S.ease('eq', 20, 6))} /> : null}
      </Svg>
      <Lbl at="a2" d={250} x={1460} y={840} s={34} c={C.gold} mono>Σ = {Math.round(acc)}</Lbl>
      <Lbl at="eq" d={20} x={600} y={790} s={44} c={C.gold} center>=</Lbl>
      <Lbl at="eq" d={30} x={1460} y={890} s={26} c={C.dim}>the kernel: one multiplication</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Pause: classify a new point
const XB = [-1.75, 2.75, -1.6, 1.6];
const X2 = {cx: 0, cy: 600, k: 150};
X2.cx = 540 - X2.k * (XB[0] + XB[1]) / 2;
const x2map = toS(X2);
const XROAD = roadOf(xorG, XB, x2map, 120, 90);
const KV = XOR_QK.map((v: number) => v.toFixed(2)), KB = XOR.X.map((x: number[]) => dot(x, XOR_Q) + 1);
export const S0203: React.FC = () => {
  const S = useS();
  const q = x2map(XOR_Q);
  const bnd = S.lin('bound', 20);
  const tally = XOR.X.map((_: number[], i: number) => (i ? (XOR.r[i] > 0 ? ' + ' : ' − ') : XOR.r[i] > 0 ? '' : '−') + KV[i]).join('');
  return (
    <>
      <H color={C.blue}>Pause: classify a new point</H>
      <Svg>
        <Frame map={x2map} box={XB} />
        <RoadG r={XROAD} o={bnd} tint={0.12} />
        {S.on('k') ? XOR.X.map((x: number[], i: number) => { const p = x2map(x), e = S.ease('k', 16, i * 26); return <line key={i} x1={p[0]} y1={p[1]} x2={lerp(p[0], q[0], e)} y2={lerp(p[1], q[1], e)} stroke={XOR.r[i] > 0 ? P.pos : P.neg} strokeWidth={4} opacity={0.75} />; }) : null}
        {XOR.X.map((x: number[], i: number) => <Dot key={i} p={x2map(x)} c={XOR.r[i] > 0 ? P.pos : P.neg} r={16} />)}
        <Dot p={q} c={P.q} r={15} />
        {S.on('bound', 30) ? <circle cx={q[0]} cy={q[1]} r={lerp(60, 26, S.ease('bound', 18, 30))} fill="none" stroke={C.text} strokeWidth={4} opacity={S.lin('bound', 8, 30)} /> : null}
      </Svg>
      {XOR.X.map((x: number[], i: number) => { const p = x2map(x); return <Txt key={i} x={p[0] + (x[0] > 0 ? 22 : -232)} y={p[1] + (x[1] > 0 ? -50 : 18)} s={22} c={XOR.r[i] > 0 ? P.pos : P.neg} mono width={210} style={{textAlign: x[0] > 0 ? 'left' : 'right', whiteSpace: 'nowrap'}}>{`${XOR.r[i] > 0 ? '+1' : '−1'}, α = 1/8`}</Txt>; })}
      {XOR.X.map((x: number[], i: number) => { const p = x2map(x), st = Math.abs(q[1] - p[1]) > Math.abs(q[0] - p[0]); return <Lbl key={i} at="k" d={i * 26 + 10} x={lerp(p[0], q[0], 0.42) + (st ? -74 : 8)} y={lerp(p[1], q[1], 0.42) - (st ? 16 : 34)} s={24} c={XOR.r[i] > 0 ? P.pos : P.neg} mono>{KV[i]}</Lbl>; })}
      <Lbl at={0} x={q[0] + 20} y={q[1] + 10} s={24} c={C.dim} mono out="k">(2, 0.5)?</Lbl>
      <div style={{position: 'absolute', left: 1080, top: 270, color: C.text}}>
        <In at="q" w={800}><T s={32} mono>K(x, y) = <Swap faces={[<span>xᵀy</span>, <span>(xᵀy + 1)²</span>]} k={1} s={32} /></T></In>
        <In at="q" d={10} y={78} w={800}><T s={32} mono>every α = 1/8,  b = 0</T></In>
        <In at="q" d={20} y={136} w={800}><T s={32} mono c={C.gold}>g(2, 0.5) = ?</T></In>
      </div>
      <Ring x={1700} y={640} />
      {XOR.X.map((x: number[], i: number) => <Lbl key={i} at="k" d={i * 26 + 4} x={1080} y={500 + i * 50} s={28} mono c={XOR.r[i] > 0 ? P.pos : P.neg}>{`(${String(KB[i]).replace("-", "−")})² = ${KV[i]}`}</Lbl>)}
      <Lbl at="sum" x={1080} y={720} s={28} mono>{`${tally} = ${String(XOR_QSUM).replace('-', '−')}`}</Lbl>
      <Lbl at="sum" d={60} x={1080} y={770} s={32} mono c={C.gold}>{`× 1/8 = ${String(XOR_QSUM / 8).replace('-', '−')}: class −1`}</Lbl>
      <Lbl at="bound" d={40} x={q[0] + 36} y={q[1] - 70} s={28} c={C.text} mono>g = −x₁x₂</Lbl>
      <Lbl at="bound" d={10} x={1080} y={840} s={26} c={C.dim}>gold: the axes, g = 0.  dashed: the margins, g = ±1</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0204 Gaussian (liquidContours)
const GPL2 = {cx: 0, cy: 612, k: 104};
GPL2.cx = 530;
const g2map = toS(GPL2);
const GA = g2map([GP_BOX[0], GP_BOX[3]]), GBp = g2map([GP_BOX[1], GP_BOX[2]]);
const GW = GBp[0] - GA[0], GH = GBp[1] - GA[1];
const GROADS = GP_FIT.map((m: any) => roadOf(m.g, GP_BOX, g2map, 110, 110));
const LIQ = [{a: '#0d4f4a', b: '#2fbfb1'}, {a: '#5a2e0c', b: '#e08a3e'}];
export const S0204: React.FC = () => {
  const S = useS();
  const idx = !S.on('narrow', 20) ? 0 : Math.min(3, 1 + Math.floor((S.f - S.at('narrow', 20)) / 50));
  const r = GROADS[idx];
  const fit = GP_FIT[idx];
  const on = S.on('g', 10);
  const liq = (side: 0 | 1) => (
    <Fx x={GA[0]} y={GA[1]} w={GW} h={GH} style={{clipPath: `path('${shiftD(side ? r.neg : r.pos, GA[0], GA[1])}')`, opacity: 0.5 * S.lin('g', 16, 10)}}
      effects={on ? [liquidContours({firstColor: LIQ[side].a, secondColor: LIQ[side].b, spacing: 30, scale: 240, complexity: 0.35, smoothness: 0.7, seed: 4 + side, phase: S.f / 75})] : []}>
      <div style={{position: 'absolute', inset: 0, background: side ? LIQ[1].a : LIQ[0].a}} />
    </Fx>
  );
  return (
    <>
      <H color={C.blue}>Gaussian</H>
      <Svg><Frame map={g2map} box={GP_BOX} axes={false} /></Svg>
      {liq(0)}{liq(1)}
      <Svg>
        <g opacity={S.lin('g', 14, 20)}>
          <path d={r.mPos} fill="none" stroke={rgba(P.pos, 0.9)} strokeWidth={3} strokeDasharray="12 10" />
          <path d={r.mNeg} fill="none" stroke={rgba(P.neg, 0.9)} strokeWidth={3} strokeDasharray="12 10" />
          <path d={r.zero} fill="none" stroke={P.bound} strokeWidth={6} strokeLinejoin="round" />
        </g>
        {GP.X.map((x: number[], i: number) => <Dot key={i} p={g2map(x)} c={GP.r[i] > 0 ? P.pos : P.neg} r={11} sv={fit.sv.includes(i)} />)}
      </Svg>
      <Illus x={GBp[0] - 190} y={GBp[1] + 12} />
      <In at="g" x={960} y={270} from="left"><T s={38} mono>K(x, y) = exp(−|x − y|² / 2s²)</T></In>
      <Lbl at="g" d={30} x={960} y={336} s={26} c={C.dim}>each support vector: a bump of radius about s</Lbl>
      <div style={{position: 'absolute', left: 960, top: 410, display: 'flex', gap: 14, color: C.text}}>
        {GP_SPREADS.map((s2: number, j: number) => (
          <div key={j} style={{opacity: S.lin('g', 10, 40 + j * 6), width: 196, padding: '10px 0', borderRadius: 14, textAlign: 'center', background: j === idx ? rgba(C.gold, 0.2) : C.panel2, border: `3px solid ${j === idx ? C.gold : C.line}`}}>
            <div style={{fontFamily: MONO, fontSize: 30, color: j === idx ? C.gold : C.text}}>{`s² = ${s2}`}</div>
            {j !== 2 ? <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, marginTop: 4, opacity: S.lin('narrow', 10, 200 + j * 20)}}>{`K at 1: ${GV[j][1] < 0.01 ? GV[j][1].toFixed(3) : GV[j][1].toFixed(2)}`}</div> : <div style={{height: 30}} />}
          </div>
        ))}
      </div>
      <Lbl at="narrow" d={6} x={960} y={540} s={26} c={C.dim}>wide: smooth.  narrow: wraps each point</Lbl>
      {/* choose C and s² together: three-fold cross-validation on these points */}
      {S.on('grid') ? <div style={{position: 'absolute', left: 1130, top: 610, color: C.text, opacity: S.lin('grid', 12)}}>
        <div style={{position: 'absolute', left: 0, top: -36, width: 320, textAlign: 'center', fontFamily: FONT, fontSize: 22, color: C.dim}}>s² →</div>
        {CV.map((row: number[], i: number) => row.map((v: number, j: number) => {
          const best = i === CV_BEST[0] && j === CV_BEST[1] && S.on('grid', 60);
          return <div key={`${i}${j}`} style={{position: 'absolute', left: j * 64, top: i * 54, width: 60, height: 50, borderRadius: 6, background: rgba(C.gold, 0.1 + 0.8 * clamp01((v - 0.5) / 0.45)),
            border: best ? `4px solid ${C.text}` : 'none', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 18, color: C.bg, fontWeight: 700}}>{Math.round(v * 100)}</div>;
        }))}
        {CV_S2.map((s: number, j: number) => <div key={j} style={{position: 'absolute', left: j * 64, top: 272, width: 60, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: C.dim}}>{s}</div>)}
        {CV_C.map((c: number, i: number) => <div key={i} style={{position: 'absolute', left: -78, top: i * 54 + 12, width: 66, textAlign: 'right', fontFamily: MONO, fontSize: 18, color: C.dim}}>{c}</div>)}
        <div style={{position: 'absolute', left: -78, top: -36, fontFamily: FONT, fontSize: 22, color: C.dim}}>C ↓</div>
      </div> : null}
      <Lbl at="grid" d={20} x={1480} y={620} s={24} c={C.text}>validation accuracy, %</Lbl>
      <Lbl at="grid" d={30} x={1480} y={656} s={22} c={C.dim}>three-fold, these 18 points</Lbl>
      <Lbl at="grid" d={60} x={1480} y={720} s={24} c={C.gold}>{`best: C = ${CV_C[CV_BEST[0]]}, s² = ${CV_S2[CV_BEST[1]]}`}</Lbl>
      <Lbl at="grid" d={70} x={1480} y={760} s={22} c={C.dim}>search both together</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0205 Other distances, and a sigmoid
const eig2 = (S: number[][]) => { const a = S[0][0], b = S[0][1], d = S[1][1], t = (a + d) / 2, q = Math.sqrt(((a - d) / 2) ** 2 + b * b); return {l1: t + q, l2: t - q, ang: 0.5 * Math.atan2(2 * b, a - d)}; };
const ellD = (m: number[], S: number[][], c: number, map: (p: number[]) => V2) => {
  const e = eig2(S), r1 = Math.sqrt(e.l1) * c, r2 = Math.sqrt(e.l2) * c, co = Math.cos(e.ang), si = Math.sin(e.ang);
  return polyD(Array.from({length: 73}, (_, i) => { const t = (2 * Math.PI * i) / 72, u = r1 * Math.cos(t), v = r2 * Math.sin(t); return [m[0] + co * u - si * v, m[1] + si * u + co * v]; }), map, true);
};
const FPL = {cx: 470, cy: 600, k: 110};
const fmap = toS(FPL);
const S0: number[][] = [[0.6, 0], [0, 0.6]];
// a cloud drawn from the covariance the footprint turns into (illustration)
const CLOUD = (() => { const [a, b, d] = [MAHA_S[0][0], MAHA_S[0][1], MAHA_S[1][1]]; const l11 = Math.sqrt(a), l21 = b / l11, l22 = Math.sqrt(d - l21 * l21);
  return Array.from({length: 30}, (_, i) => { const u = (rnd(`cl${i}a`) + rnd(`cl${i}b`) + rnd(`cl${i}c`) - 1.5) * 2, v = (rnd(`cl${i}d`) + rnd(`cl${i}e`) + rnd(`cl${i}f`) - 1.5) * 2; return [l11 * u, l21 * u + l22 * v, Math.hypot(u, v)]; }).filter(p => p[2] < 2.4).map(p => [p[0], p[1]]); })();
const TP = {x0: 150, x1: 860, yc: 620, yh: 200, lo: -3, hi: 3};
const tx = (u: number) => TP.x0 + ((u - TP.lo) / (TP.hi - TP.lo)) * (TP.x1 - TP.x0), ty = (v: number) => TP.yc - v * TP.yh;
const TANH = polyD(Array.from({length: 121}, (_, i) => { const u = TP.lo + ((TP.hi - TP.lo) * i) / 120; return [tx(u), ty(Math.tanh(2 * u + 1))]; }), (p: number[]) => p as V2);
export const S0205: React.FC = () => {
  const S = useS();
  const m = S.ease('maha', 40, 20);
  const Sm = S0.map((row, i) => row.map((v, j) => lerp(v, MAHA_S[i][j], m)));
  const foot = 1 - S.lin('sig', 16);
  const tl = S.ease('sig', 40, 10);
  return (
    <>
      <H color={C.blue}>Other distances, and a sigmoid</H>
      <Svg>
        <g opacity={foot}>
          {CLOUD.map((p, i) => { const q = fmap(p); return <circle key={i} cx={q[0]} cy={q[1]} r={7} fill={rgba(C.slate, 0.7)} opacity={S.lin('maha', 10, 10 + i)} />; })}
          {[0.2, 0.5, 0.8].map((lv, j) => <path key={j} d={ellD([0, 0], Sm, Math.sqrt(-2 * Math.log(lv)), fmap)} fill={rgba(C.violet, 0.1)} stroke={C.violet} strokeWidth={3} opacity={0.5 + j * 0.25} />)}
          <Dot p={fmap([0, 0])} c={C.text} r={10} />
        </g>
        {S.on('sig') ? <g>
          <line x1={TP.x0} y1={TP.yc} x2={TP.x1} y2={TP.yc} stroke={C.dim} strokeWidth={2} />
          <line x1={tx(0)} y1={TP.yc - TP.yh - 30} x2={tx(0)} y2={TP.yc + TP.yh + 30} stroke={C.dim} strokeWidth={2} />
          {[-1, 1].map(v => <line key={v} x1={TP.x0} y1={ty(v)} x2={TP.x1} y2={ty(v)} stroke={rgba(C.dim, 0.4)} strokeWidth={2} strokeDasharray="8 8" />)}
          <path d={TANH} fill="none" stroke={C.violet} strokeWidth={6} strokeDasharray="2000" strokeDashoffset={2000 * (1 - tl)} />
        </g> : null}
      </Svg>
      <Lbl at="maha" d={30} x={FPL.cx} y={FPL.cy + 220} s={24} c={C.dim} center out="sig">the footprint follows the cloud's covariance</Lbl>
      {!S.on('sig', 16) ? <Illus at="maha" d={10} x={FPL.cx - 300} y={FPL.cy - 260} /> : null}
      <Lbl at="sig" d={20} x={TP.x1} y={ty(1) - 50} s={28} c={C.violet} right mono>tanh(2xᵀy + 1)</Lbl>
      <Lbl at="sig" d={20} x={TP.x1} y={TP.yc + 12} s={22} c={C.dim} right mono>xᵀy</Lbl>
      <Lbl at="sig" d={20} x={tx(0) + 10} y={ty(1) - 20} s={22} c={C.dim} mono>+1</Lbl>
      <Lbl at="sig" d={20} x={tx(0) + 10} y={ty(-1) + 4} s={22} c={C.dim} mono>−1</Lbl>
      <In at="maha" x={980} y={270} from="left"><T s={34} mono>exp(−(x − y)ᵀS⁻¹(x − y) / 2)</T></In>
      <Lbl at="maha" d={40} x={980} y={326} s={24} c={C.dim}>S: a covariance matrix, such as the data's own</Lbl>
      <Lbl at="maha" d={150} x={980} y={370} s={30} mono>exp(−D(x, y) / 2s²), any distance D</Lbl>
      <In at="sig" d={10} x={980} y={440} from="left"><T s={34} mono>K(x, y) = tanh(2xᵀy + 1)</T></In>
      <Lbl at="sig" d={30} x={980} y={492} s={24} c={C.dim}>shaped like a hidden unit of a multilayer perceptron</Lbl>
      {S.on('caution') ? <div style={{position: 'absolute', left: 980, top: 570, color: C.text, opacity: S.lin('caution', 12, 10)}}>
        <T s={24} c={C.dim} mono>x = (0.1, 0), (−0.1, 0), (3, 0)</T>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 120px)', gap: 6, marginTop: 14, padding: '10px 16px', borderLeft: `4px solid ${C.slate}`, borderRight: `4px solid ${C.slate}`, borderRadius: 10, width: 'fit-content'}}>
          {SIGK.flat().map((v: number, i: number) => <div key={i} style={{fontFamily: MONO, fontSize: 30, textAlign: 'center', color: C.text}}>{v.toFixed(2)}</div>)}
        </div>
        <div style={{display: 'flex', gap: 26, marginTop: 22, alignItems: 'baseline'}}>
          <T s={24} c={C.dim}>eigenvalues</T>
          {SIGE.map((v: number, i: number) => <span key={i} style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: v < 0 && S.on('caution', 150) ? C.red : C.text}}>{v.toFixed(2).replace('-', '−')}</span>)}
        </div>
      </div> : null}
      <Lbl at="caution" d={160} x={980} y={846} s={28} c={C.red}>a negative eigenvalue: not positive semidefinite</Lbl>
    </>
  );
};
