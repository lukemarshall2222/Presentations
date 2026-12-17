// Chapters 0 and 1: cold open, the kernel trick.
import React from 'react';
import {gridlines} from '@remotion/effects/gridlines';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS, interpolate} from '../kit';
import {
  Fx, Illus, Lbl, Txt, P, Swap, DOTF, KF, Dot, Frame, RoadG, roadOf, toS, polyD, contourD, runsD, lerp, clamp01, xx,
  LIN, LIN_Q, LIN_TERMS, LIN_GQ, LIN_BOX, LIN_G, XOR, XOR_K, XOR_EIG, XOR_BOX, nfeat, dot, contour, runs,
  PQ, PQ_BOX, PQ_FIT, GP, GP_BOX, GP_FIT, MC3, mcArg, type V2,
} from './_shared';

const sgn = (v: number) => (v >= 0 ? '+' : '−');
const fmt = (v: number, dp = 3) => `${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(dp)}`;

// ---------------------------------------------------------------- S0001 In one picture
export const LPL = {cx: 170, cy: 930, k: 58};
const lmap = toS(LPL);
export const LROAD = roadOf(LIN_G, LIN_BOX, lmap, 40, 70);
const ALPHA_T = ['1/18', '1/18', '0', '1/9', '0', '0'];
LIN.a.forEach((a: number, i: number) => { const [n, d] = ALPHA_T[i].split('/').map(Number); if (Math.abs(a - (d ? n / d : n)) > 1e-12) throw new Error('alpha labels'); });
const ALPHA_OFF = [[-30, -24], [34, 44], [30, -24]];
const SVS = LIN.a.map((a: number, i: number) => i).filter((i: number) => LIN.a[i] > 0);
export const LinPlane: React.FC<{o?: number; ring?: number}> = ({o = 1, ring = 1}) => (
  <g opacity={o}>
    <Frame map={lmap} box={LIN_BOX} axes={false} />
    <RoadG r={LROAD} tint={0.09} />
    {LIN.X.map((x: number[], i: number) => <Dot key={i} p={lmap(x)} c={LIN.r[i] > 0 ? P.pos : P.neg} sv={LIN.a[i] > 0} ring={ring} />)}
  </g>
);
export const S0001: React.FC = () => {
  const S = useS();
  const q = lmap(LIN_Q);
  const k = S.ease('swap', 14, 4) - S.ease('swap', 14, 50);
  // the gauge counts up as each support vector's term arrives, then the bias
  const steps = [...SVS.map((i: number) => LIN_TERMS[i]), LIN.b];
  const cum = steps.reduce((a: number[], v: number) => [...a, a[a.length - 1] + v], [0]);
  let gv = 0;
  steps.forEach((_: number, j: number) => { gv = lerp(gv, cum[j + 1], S.ease('query', 16, 30 + j * 22)); });
  const gx = (v: number) => 1010 + ((v + 4) / 8) * 720;
  return (
    <>
      <H color={C.gold}>A support vector machine, in one picture</H>
      <Svg>
        <g opacity={S.lin('plane', 14)}><LinPlane /></g>
        {SVS.map((i: number, j: number) => { const p = lmap(LIN.X[i]), o = ALPHA_OFF[j]; return <text key={i} x={p[0] + o[0]} y={p[1] + o[1]} textAnchor={o[0] > 0 ? 'start' : 'end'} fill={P.alpha} fontFamily={MONO} fontWeight={700} fontSize={24} opacity={S.lin('plane', 12, 20 + j * 6)}>{`α = ${ALPHA_T[i]}`}</text>; })}
        {S.on('query') ? SVS.map((i: number, j: number) => {
          const p = lmap(LIN.X[i]), e = S.ease('query', 18, 8 + j * 22), w = 2 + Math.abs(LIN_TERMS[i]) * 2.6;
          const mx = lerp(p[0], q[0], 0.62), my = lerp(p[1], q[1], 0.62);
          return <g key={i} opacity={e}>
            <line x1={p[0]} y1={p[1]} x2={lerp(p[0], q[0], e)} y2={lerp(p[1], q[1], e)} stroke={LIN.r[i] > 0 ? P.pos : P.neg} strokeWidth={w} strokeLinecap="round" opacity={0.8} />
            <text x={mx + (j === 1 ? 16 : 14)} y={my + (j === 1 ? 4 : -12)} fill={C.text} fontFamily={MONO} fontSize={22} fontWeight={700}>{`${dot(LIN.X[i], LIN_Q)}`}</text>
          </g>;
        }) : null}
        {S.on('query') ? <Dot p={q} c={P.q} r={15} o={S.lin('query', 10)} /> : null}
      </Svg>
      <Lbl at="query" x={q[0] - 196} y={q[1] - 30} s={22} c={C.dim}>new point (3, 2)</Lbl>
      <In at="plane" d={10} x={900} y={284} w={940}>
        <div style={{fontFamily: MONO, fontSize: 42, color: C.text, textAlign: 'center', whiteSpace: 'nowrap'}}>
          g(x) = Σ αᵗ rᵗ <Swap faces={[DOTF, KF]} k={k} s={40} /> + b
        </div>
      </In>
      {S.on('query') ? <div style={{position: 'absolute', left: 980, top: 440, color: C.text}}>
        {[...SVS, -1].map((i: number, j: number) => (
          <div key={j} style={{opacity: S.lin('query', 10, 30 + j * 22), fontFamily: MONO, fontSize: 30, height: 58, display: 'flex', gap: 18, color: C.text}}>
            {i >= 0 ? <>
              <span style={{width: 120, color: P.alpha}}>{ALPHA_T[i]}</span>
              <span style={{width: 80, color: LIN.r[i] > 0 ? P.pos : P.neg}}>{`${sgn(LIN.r[i])}1`}</span>
              <span style={{width: 130}}>{`× ${dot(LIN.X[i], LIN_Q)}`}</span>
              <span style={{color: C.gold}}>{`= ${fmt(LIN_TERMS[i])}`}</span>
            </> : <><span style={{width: 348, color: C.dim}}>bias b</span><span style={{color: C.gold}}>{`= ${fmt(LIN.b)}`}</span></>}
          </div>
        ))}
      </div> : null}
      <Svg>
        <g opacity={S.lin('query', 12, 20)}>
          <line x1={gx(-4)} y1={790} x2={gx(4)} y2={790} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
          {[-4, -2, 0, 2, 4].map(v => <g key={v}><line x1={gx(v)} y1={780} x2={gx(v)} y2={800} stroke={C.dim} strokeWidth={3} /><text x={gx(v)} y={836} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">{v}</text></g>)}
          <rect x={Math.min(gx(0), gx(gv))} y={770} width={Math.abs(gx(gv) - gx(0))} height={18} rx={9} fill={gv >= 0 ? rgba(P.pos, 0.8) : rgba(P.neg, 0.8)} />
          <circle cx={gx(gv)} cy={779} r={12} fill={C.text} />
        </g>
      </Svg>
      <Lbl at="query" d={130} x={1010} y={860} s={30} c={P.pos}>{`g(3, 2) = ${LIN_GQ.toFixed(2)} > 0: class +1`}</Lbl>
      <Lbl at="swap" d={10} x={1370} y={364} s={28} c={C.gold} center>…something else?</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0002 What's ahead
const PAN = {w: 300, h: 230};
const PCX = [230, 595, 960, 1325, 1690];
const PCY = PCX.map(x => 700 - 190 * Math.pow((x - 230) / 1460, 2.2));
const pathY = (x: number) => 700 - 190 * Math.pow(Math.max(0, (x - 230) / 1460), 2.2);
const miniMap = (box: number[], cx: number, cy: number, w: number, h: number) => { const k = Math.min(w / (box[1] - box[0]), h / (box[3] - box[2])); return toS({cx: cx - k * (box[0] + box[1]) / 2, cy: cy + k * (box[2] + box[3]) / 2, k}); };
const M1 = miniMap(PQ_BOX, PCX[0], PCY[0] - 18, 260, 170), M2 = miniMap(GP_BOX, PCX[1], PCY[1] - 18, 260, 170);
const MINI1 = roadOf(PQ_FIT.g, PQ_BOX, M1, 60, 40), MINI2 = roadOf(GP_FIT[2].g, GP_BOX, M2, 70, 44);
const MC_BOX = [-4.4, 4.4, -3.6, 3.6];
const M5 = miniMap(MC_BOX, PCX[4], PCY[4] - 18, 260, 170);
const MINI5 = [0, 1, 2].map(k => runsD(runs((x: number[]) => (mcArg(x) === k ? 1 : -1), MC_BOX, 40, (v: number) => v > 0), M5));
const AHEAD = ['curved boundaries', 'standard kernels', 'built for the application', 'combining kernels', 'many classes'];
export const S0002: React.FC = () => {
  const S = useS();
  const line = S.ease(0, 40, 6);
  const curve = Array.from({length: 61}, (_, i) => [80 + (1760 * i) / 60, 0]).map(([x]) => [x, pathY(x)]);
  return (
    <>
      <In at={0} x={0} y={170} w={1920} from="fade"><T s={104} w={800} center>Similar Enough</T></In>
      <Svg>
        <path d={polyD(curve.slice(0, Math.max(2, Math.round(61 * line))), (p: number[]) => p as V2)} fill="none" stroke={rgba(C.gold, 0.55)} strokeWidth={6} strokeLinecap="round" />
      </Svg>
      {PCX.map((x, i) => (
        <In key={i} at={`t${i + 1}`} x={x - PAN.w / 2} y={PCY[i] - PAN.h / 2} w={PAN.w} h={PAN.h} from="pop">
          <div style={{width: PAN.w, height: PAN.h, borderRadius: 20, background: C.panel, border: `3px solid ${C.line}`, color: C.text}} />
        </In>
      ))}
      <Svg>
        <g opacity={S.lin('t1', 12, 6)}>
          <path d={MINI1.pos} fill={rgba(P.pos, 0.16)} /><path d={MINI1.neg} fill={rgba(P.neg, 0.12)} />
          <path d={MINI1.zero} fill="none" stroke={P.bound} strokeWidth={4} />
          {PQ.X.map((x: number[], i: number) => <circle key={i} cx={M1(x)[0]} cy={M1(x)[1]} r={5} fill={PQ.r[i] > 0 ? P.pos : P.neg} />)}
        </g>
        <g opacity={S.lin('t2', 12, 6)}>
          <path d={MINI2.pos} fill={rgba(P.pos, 0.16)} /><path d={MINI2.neg} fill={rgba(P.neg, 0.12)} />
          <path d={MINI2.zero} fill="none" stroke={P.bound} strokeWidth={4} />
          {GP.X.map((x: number[], i: number) => <circle key={i} cx={M2(x)[0]} cy={M2(x)[1]} r={5} fill={GP.r[i] > 0 ? P.pos : P.neg} />)}
        </g>
        <g opacity={S.lin('t4', 12, 6)}>
          <circle cx={PCX[3] - 36} cy={PCY[3] - 18} r={62} fill={rgba(C.red, 0.55)} />
          <circle cx={PCX[3] + 36} cy={PCY[3] - 18} r={62} fill={rgba(C.blue, 0.55)} />
        </g>
        <g opacity={S.lin('t5', 12, 6)}>{MINI5.map((d, k) => <path key={k} d={d} fill={rgba(MC3.c[k], 0.55)} />)}</g>
      </Svg>
      {S.on('t3') ? <div style={{position: 'absolute', left: PCX[2] - 125, top: PCY[2] - 98, display: 'flex', gap: 18, opacity: S.lin('t3', 12, 6), color: C.text}}>
        {[['the', 'kernel', 'measures'], ['a', 'kernel', 'compares']].map((ws, j) => (
          <div key={j} style={{width: 116, height: 150, borderRadius: 10, background: C.panel2, border: `2px solid ${C.slate}`, padding: 10, boxSizing: 'border-box', fontFamily: FONT, fontSize: 17, color: C.text}}>
            {ws.map(w => <div key={w} style={{marginBottom: 6, color: w === 'kernel' ? C.gold : C.dim, fontWeight: w === 'kernel' ? 800 : 500}}>{w}</div>)}
          </div>
        ))}
      </div> : null}
      {PCX.map((x, i) => <Lbl key={i} at={`t${i + 1}`} d={8} x={x} y={PCY[i] + 72} s={24} c={C.text} center>{AHEAD[i]}</Lbl>)}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Curved from straight
const XPL = {cx: 470, cy: 620, k: 140};
const xmap = toS(XPL);
const TRIES: {n: number[]; c: number}[] = [{n: [1, 0], c: 0}, {n: [0, 1], c: -0.3}, {n: [1, 1], c: -1.2}];
const TRY_ERR = TRIES.map(({n, c}) => {
  const errs = (s: number) => XOR.X.map((x: number[], i: number) => i).filter((i: number) => Math.sign(s * (dot(n, XOR.X[i]) + c)) !== XOR.r[i]);
  const a = errs(1), b = errs(-1);
  return a.length <= b.length ? a : b;
});
TRY_ERR.forEach(e => { if (e.length === 0) throw new Error('a straight line separated XOR'); });
const lineEnds = (n: number[], c: number): [V2, V2] => {
  // points on n.x + c = 0, long enough to cross the box
  const d = [-n[1], n[0]], L = Math.hypot(n[0], n[1]), p0 = [(-c * n[0]) / (L * L), (-c * n[1]) / (L * L)];
  return [[p0[0] - 4 * d[0] / L, p0[1] - 4 * d[1] / L], [p0[0] + 4 * d[0] / L, p0[1] + 4 * d[1] / L]];
};
const NL = {x0: 1040, x1: 1720, y: 560};
const nlx = (v: number) => NL.x0 + ((v + 1.6) / 3.2) * (NL.x1 - NL.x0);
export const S0101: React.FC = () => {
  const S = useS();
  const tri = S.on('xor', 40) ? Math.min(2, Math.floor((S.f - S.at('xor', 40)) / 34)) : -1;
  const triesOn = tri >= 0 && !S.on('feat');
  const slide = S.ease('sep', 30);
  const xa = xmap([XOR_BOX[0], XOR_BOX[3]]), xb = xmap([XOR_BOX[1], XOR_BOX[2]]);
  const seen: Record<number, number> = {};
  const ks = [`d = 2`, `k = ${nfeat(2, 2)}`, `k = ${nfeat(2, 5)}`, '…'];
  const kcap = ['inputs', 'degree 2', 'degree 5', ''];
  return (
    <>
      <H color={C.teal}>Curved from straight</H>
      <In at={0} d={6} x={1000} y={270}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, color: C.text}}>
          <Chip color={C.slate} size={34} mono>x</Chip><T s={40} c={C.dim}>→</T><Chip color={C.teal} size={34} mono>z = φ(x)</Chip>
          <T s={28} c={C.dim} w={600}>linear in z = curved in x</T>
        </div>
      </In>
      <Svg>
        <defs><clipPath id="xorbox"><rect x={xa[0]} y={xa[1]} width={xb[0] - xa[0]} height={xb[1] - xa[1]} rx={14} /></clipPath></defs>
        <g opacity={S.lin('xor', 12)}><Frame map={xmap} box={XOR_BOX} /></g>
        {S.on('sep') ? XOR.X.map((x: number[], i: number) => <circle key={i} cx={xmap(x)[0]} cy={xmap(x)[1]} r={17} fill="none" stroke={XOR.r[i] > 0 ? P.pos : P.neg} strokeWidth={3} strokeDasharray="6 6" opacity={0.5 * S.lin('sep', 12, 20)} />) : null}
        {triesOn ? (() => { const [a, b] = lineEnds(TRIES[tri].n, TRIES[tri].c); const pa = xmap(a), pb = xmap(b); return <line x1={pa[0]} y1={pa[1]} x2={pb[0]} y2={pb[1]} stroke={C.slate} strokeWidth={5} strokeDasharray="16 10" clipPath="url(#xorbox)" />; })() : null}
        {XOR.X.map((x: number[], i: number) => {
          const v = x[0] * x[1];
          seen[v] = (seen[v] || 0) + 1;
          const off = seen[v] === 1 ? -22 : 22;
          const a = xmap(x), b: V2 = [nlx(v) + off, NL.y];
          const p: V2 = [lerp(a[0], b[0], slide), lerp(a[1], b[1], slide)];
          return <g key={i} opacity={S.lin('xor', 12, 4 + i * 4)}>
            <Dot p={p} c={XOR.r[i] > 0 ? P.pos : P.neg} r={17} />
            {S.on('feat') && slide < 1 ? <g opacity={S.lin('feat', 10, 6 + i * 5) * (1 - slide)}>
              <rect x={p[0] + (slide > 0.5 ? -26 : 20)} y={p[1] + (slide > 0.5 ? (off < 0 ? -66 : 26) : -52)} width={52} height={34} rx={9} fill={C.panel2} stroke={XOR.r[i] > 0 ? P.pos : P.neg} strokeWidth={2} />
              <text x={p[0] + (slide > 0.5 ? 0 : 46)} y={p[1] + (slide > 0.5 ? (off < 0 ? -42 : 50) : -28)} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={22} fontWeight={700}>{v > 0 ? '+1' : '−1'}</text>
            </g> : null}
          </g>;
        })}
        {triesOn ? TRY_ERR[tri].map(i => { const p = xmap(XOR.X[i]); return <g key={i}><line x1={p[0] - 20} y1={p[1] - 20} x2={p[0] + 20} y2={p[1] + 20} stroke={C.red} strokeWidth={6} /><line x1={p[0] + 20} y1={p[1] - 20} x2={p[0] - 20} y2={p[1] + 20} stroke={C.red} strokeWidth={6} /></g>; }) : null}
        {S.on('sep') ? <g opacity={S.lin('sep', 12, 10)}>
          <line x1={NL.x0} y1={NL.y} x2={NL.x1} y2={NL.y} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
          {[-1, 0, 1].map(v => <text key={v} x={nlx(v)} y={NL.y + 54} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{v > 0 ? '+1' : v < 0 ? '−1' : '0'}</text>)}
          <text x={NL.x1} y={NL.y - 70} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">x₁x₂</text>
        </g> : null}
        {S.on('sep', 30) ? <line x1={nlx(0)} y1={lerp(NL.y - 200, NL.y - 70, S.ease('sep', 14, 30))} x2={nlx(0)} y2={NL.y + 30} stroke={C.gold} strokeWidth={7} strokeLinecap="round" opacity={S.lin('sep', 6, 30)} /> : null}
      </Svg>
      <Lbl at="xor" d={40} x={xa[0]} y={xb[1] + 14} s={24} c={C.red}>no straight line separates them</Lbl>
      <Lbl at="sep" d={44} x={nlx(0) + 14} y={NL.y - 150} s={26} c={C.gold}>one threshold separates them</Lbl>
      {S.on('k') ? <div style={{position: 'absolute', left: 1000, top: 700, display: 'flex', alignItems: 'flex-start', gap: 16, color: C.text}}>
        {ks.map((t, i) => (
          <React.Fragment key={i}>
            {i ? <div style={{opacity: S.lin('k', 8, i * 18), fontFamily: FONT, fontSize: 36, color: C.dim, marginTop: 6}}>→</div> : null}
            <div style={{opacity: S.lin('k', 8, i * 18), transform: `translateY(${(1 - S.ease('k', 14, i * 18)) * 30}px)`, textAlign: 'center'}}>
              <div style={{fontFamily: MONO, fontSize: 42, fontWeight: 700, color: i ? C.violet : C.text}}>{t}</div>
              <div style={{fontFamily: FONT, fontSize: 20, color: C.dim}}>{kcap[i]}</div>
            </div>
          </React.Fragment>
        ))}
      </div> : null}
      <Lbl at="k" d={120} x={1000} y={830} s={26} c={C.teal}>k ≫ d, maybe k &gt; N: solve the dual (its size is N)</Lbl>
      <Lbl at="k" d={260} x={1000} y={874} s={26} c={C.amber}>and keep the soft margin: separation isn't guaranteed</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Swap the dot product
const LONG1 = <span>φ(xᵗ)ᵀφ(xˢ) = φ₁(xᵗ)φ₁(xˢ) + φ₂(xᵗ)φ₂(xˢ) + φ₃(xᵗ)φ₃(xˢ) + … + φₖ(xᵗ)φₖ(xˢ)</span>;
const LONG2 = <span>φ(xᵗ)ᵀφ(x) = φ₁(xᵗ)φ₁(x) + φ₂(xᵗ)φ₂(x) + φ₃(xᵗ)φ₃(x) + … + φₖ(xᵗ)φₖ(x)</span>;
export const S0102: React.FC = () => {
  const S = useS();
  const k = S.ease('phi', 14, 6) + S.ease('k', 14, 6);
  const row = (y: number, cap: string, pre: React.ReactNode, faces: React.ReactNode[], tag = false) => (
    <In at={0} d={y > 500 ? 10 : 0} x={0} y={y} w={1920} from="fade">
      <div style={{position: 'absolute', left: 120, top: -50, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>{cap}</div>
      <div style={{position: 'absolute', left: 960, top: 0, transform: 'translateX(-50%)', fontFamily: MONO, fontSize: 40, color: C.text, whiteSpace: 'nowrap'}}>
        {pre}<Swap faces={faces} k={k} s={38} tag={tag ? 'φ never computed' : undefined} tagO={S.lin('never', 12)} />
      </div>
    </In>
  );
  return (
    <>
      <H color={C.teal}>Swap the dot product</H>
      {row(380, 'dual', <>L<sub style={{fontSize: 26}}>d</sub> = Σ αᵗ − 1/2 Σ Σ αᵗαˢ rᵗrˢ</>, [<span>(xᵗ)ᵀxˢ</span>, LONG1, <span>K(xᵗ, xˢ)</span>])}
      {row(600, 'discriminant', <>g(x) = Σ αᵗ rᵗ</>, [DOTF, LONG2, KF], true)}
      <Lbl at="phi" d={14} x={960} y={470} s={26} c={C.dim} center out="k">in the new space: k terms, every time</Lbl>
      <Lbl at="k" d={16} x={960} y={470} s={26} c={C.gold} center>computed directly in the original space</Lbl>
      <In at="never" d={20} x={0} y={800} w={1920} from="up">
        <div style={{display: 'flex', justifyContent: 'center', gap: 28, color: C.text}}>
          <Chip color={C.gold} size={30}>the kernel trick</Chip>
          <Chip color={C.violet} size={30}>rewritten with K: kernelized</Chip>
          <Chip color={C.slate} size={30}>every valid K has some φ</Chip>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 The Gram matrix (gridlines)
const G0 = {x: 570, y: 340, c: 136};
const GPL = {cx: 300, cy: 610, k: 105};
const gmap = toS(GPL);
const SUP = ['¹', '²', '³', '⁴', '⁵'];
export const S0103: React.FC = () => {
  const S = useS();
  const lay = S.ease('grid', 40, 4);
  const th = 180 * S.ease('sym', 30, 10) - 180 * S.ease('sym', 30, 80);
  const matchG = S.on('sym', 38) && !S.on('sym', 82) ? 1 : 0;
  const pointsO = S.lin(0, 12) * (1 - S.lin('share', 24));
  const nx = S.ease('new', 30, 8);
  const N4 = G0.c * 4;
  return (
    <>
      <H color={C.violet}>The Gram matrix</H>
      <Svg>
        <g opacity={pointsO}>
          <Frame map={gmap} box={[-1.6, 1.6, -1.6, 1.6]} />
          {XOR.X.map((x: number[], i: number) => { const p = gmap(x); return <g key={i}><Dot p={p} c={XOR.r[i] > 0 ? P.pos : P.neg} r={14} /><text x={p[0] + (x[0] > 0 ? 24 : -24)} y={p[1] + 8} textAnchor={x[0] > 0 ? 'start' : 'end'} fill={C.text} fontFamily={MONO} fontSize={24}>{`x${SUP[i]}`}</text></g>; })}
          <text x={GPL.cx} y={GPL.cy + 220} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>K(x, y) = (xᵀy + 1)²</text>
        </g>
      </Svg>
      {/* the lattice: the video's only ruled grid, laid row by row */}
      <Fx x={G0.x} y={G0.y} w={N4 + 4} h={N4 + 4} effects={S.on('grid') ? [gridlines({gridSize: G0.c, lineWidth: 3, lineColor: C.slate, offsetX: 2, offsetY: 2})] : []}
        style={{clipPath: `inset(0 0 ${(1 - lay) * 100}% 0)`}}>
        <div style={{position: 'absolute', left: 2, top: 2, width: N4, height: N4, background: rgba(C.panel, 0.7), borderRadius: 4}} />
      </Fx>
      {XOR_K.map((row: number[], i: number) => row.map((v: number, j: number) => {
        const d = 22 + (i * 4 + j) * 3, green = matchG && i > j;
        return <div key={`${i}${j}`} style={{position: 'absolute', left: G0.x + 2 + j * G0.c, top: G0.y + 2 + i * G0.c, width: G0.c, height: G0.c, display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: S.lin('grid', 8, d), fontFamily: MONO, fontSize: 52, fontWeight: 700, color: green ? C.green : i === j ? C.gold : C.slate, background: green ? rgba(C.green, 0.18) : 'transparent'}}>{v}</div>;
      }))}
      {[0, 1, 2, 3].map(i => <React.Fragment key={i}>
        <Txt x={G0.x + 2 + i * G0.c + G0.c / 2} y={G0.y - 44} center width={G0.c} s={24} c={C.dim} mono o={S.lin('grid', 10, 10)}>{`x${SUP[i]}`}</Txt>
        <Txt x={G0.x - 70} y={G0.y + i * G0.c + G0.c / 2 - 14} s={24} c={C.dim} mono o={S.lin('grid', 10, 10)}>{`x${SUP[i]}`}</Txt>
      </React.Fragment>)}
      {/* the fold: the upper triangle turns over the diagonal and lands on the lower one */}
      {th > 0.5 ? <div style={{position: 'absolute', left: G0.x + 2, top: G0.y + 2, width: N4, height: N4, perspective: 2400}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `rotate3d(1, 1, 0, ${th}deg)`, transformStyle: 'preserve-3d'}}>
          {XOR_K.map((row: number[], i: number) => row.map((v: number, j: number) => j > i ? (
            <div key={`${i}${j}`} style={{position: 'absolute', left: j * G0.c + 6, top: i * G0.c + 6, width: G0.c - 12, height: G0.c - 12, borderRadius: 10, background: rgba(C.gold, 0.28), border: `3px solid ${C.gold}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, color: C.text, backfaceVisibility: 'visible'}}>
              <span style={{opacity: 1 - clamp01(th / 30)}}>{v}</span>
            </div>
          ) : null))}
        </div>
      </div> : null}
      <Lbl at="sym" d={6} x={1300} y={350} s={30} c={C.gold}>symmetric: K(xᵗ, xˢ) = K(xˢ, xᵗ)</Lbl>
      <Lbl at="sym" d={84} x={1300} y={404} s={26} c={C.text}>{`eigenvalues ${XOR_EIG.map((v: number) => Math.round(v)).join(', ')}, none negative:`}</Lbl>
      <Lbl at="sym" d={92} x={1300} y={442} s={26} c={C.green}>positive semidefinite</Lbl>
      <Lbl at="share" d={10} x={1300} y={540} s={28} c={C.violet}>shared as just this table</Lbl>
      <Lbl at="share" d={40} x={1300} y={584} s={24} c={C.dim}>an input: thousands of dimensions</Lbl>
      <Lbl at="share" d={56} x={1300} y={618} s={24} c={C.dim}>the table: N × N numbers</Lbl>
      {/* a new point looks for a row and a column */}
      {S.on('new') ? <>
        <div style={{position: 'absolute', left: G0.x + 2 + N4, top: G0.y + 2, width: G0.c, height: N4, border: `3px dashed ${rgba(C.red, 0.7)}`, borderRadius: 8, opacity: S.lin('new', 10, 20), boxSizing: 'border-box', color: C.text}}>
          {[0, 1, 2, 3].map(i => <div key={i} style={{height: G0.c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 50, fontWeight: 800, color: C.red, opacity: S.lin('new', 8, 34 + i * 6)}}>?</div>)}
        </div>
        <Svg><Dot p={[lerp(300, G0.x + N4 + G0.c / 2, nx), lerp(610, G0.y - 30, nx)]} c={P.q} r={15} /></Svg>
      </> : null}
      <Lbl at="new" d={40} x={1300} y={720} s={28} c={C.red}>a new point has no row and no column:</Lbl>
      <Lbl at="new" d={48} x={1300} y={762} s={28} c={C.red}>train and test only on these examples</Lbl>
    </>
  );
};
