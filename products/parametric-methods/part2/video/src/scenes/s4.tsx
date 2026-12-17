// Scenes for section 4: Choosing complexity
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, Eq, Fr, mx, cs, Lbl, Txt, Pl, PX, PY, Defs, Cloth, Pts, SizeTag, Draw, Iron, BraceH, pathXY, pathF, valAt, lerp, clamp01, npdf, fmt, FM, G41, CHALK, INK} from '../motifs';

const ftrue = (x: number) => 2 * Math.sin(1.5 * x);
const Green: React.FC<{x: number; y: number; o?: number; s?: number; children: React.ReactNode}> = ({x, y, o = 1, s = 36, children}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '14px 26px', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1)}}>
    <Eq x={0} y={0} s={s} c={C.green} style={{position: 'relative'}}>{children}</Eq>
  </div>
);
const ridgeE = (lam: React.ReactNode = 'λ') => <>{mx('E = Σ_t [r^t − g(x^t | w)]^2 ')}{cs(C.red, <>{'+ '}{lam}{mx(' Σ_i w_i^2')}</>)}</>;

// ---------------------------------------------------------------- F20 Hold some data back
export const F20: React.FC = () => {
  const S = useS();
  const cv = D.cv;
  const pL: Pl = {x: 150, y: 300, w: 760, h: 320, x0: 0, x1: 5, y0: -3.6, y1: 3.6};
  const pR: Pl = {...pL, x: 1010};
  const split = S.ease('9.68s', 30);
  const blurIn = S.lin('11.52s', 10), blurOut = S.lin('14.32s', 24);
  const blur = 26 * blurIn * (1 - blurOut);
  const blurOn = blur > 0.05;
  const fitK = (k: number, key: string) => S.ease(key, 12, k * 9);
  const ep: Pl = {x: 600, y: 700, w: 760, h: 200, x0: 0.5, x1: 8.5, y0: 0.7, y1: 2.9};
  const ptsO = S.lin('8.72s', 12);
  const title = S.on('36.4s');
  return (
    <>
      {title ? <H color={C.green} at="36.4s">Cross-validation</H> : <H color={C.green}>Hold some data back</H>}
      <Fx x={0} y={0} w={1920} h={700} effects={blurOn ? [regionBlur({topLeft: [(pR.x - 30) / 1920, (pL.y - 22) / 700], bottomRight: [(pR.x + pR.w + 30) / 1920, (pL.y + pL.h + 22) / 700], blurRadius: Math.min(200, Math.max(0, blur)), feather: 12})] : []}>
        <Svg>
          <Defs />
          <Cloth p={pL} xa={0} xb={5} o={ptsO} />
          <Cloth p={pR} xa={0} xb={5} o={S.lin('9.68s', 12)} />
          {/* training points stay; validation points lift and move to the right-hand cloth */}
          <Pts p={pL} xs={cv.x} rs={cv.r} r={7} o={() => ptsO} />
          {ptsO > 0 ? cv.xv.map((x: number, i: number) => {
            const q = S.ease('9.68s', 24, i % 10);
            const X = lerp(PX(pL, x), PX(pR, x), q), Y = PY(pL, cv.rv[i]) - Math.sin(q * Math.PI) * 60;
            return <circle key={i} cx={X} cy={Y} r={7} fill={q > 0.5 ? C.bg : C.gold} stroke={C.gold} strokeWidth={3} opacity={ptsO} />;
          }) : null}
          {S.on('11.52s') ? cv.fits.map((fv: number[], k: number) => <Draw key={k} d={pathXY(pL, G41, fv)} p={fitK(k, '11.52s')} c={k === 2 ? C.green : C.blue} w={k === 2 ? 4 : 2.5} o={k === 2 ? 1 : 0.55} />) : null}
          {S.on('14.32s') ? cv.fits.map((fv: number[], k: number) => <Draw key={k} d={pathXY(pR, G41, fv)} p={S.ease('14.32s', 16, 10)} c={k === 2 ? C.green : C.blue} w={k === 2 ? 4 : 2.5} o={k === 2 ? 1 : 0.55} />) : null}
        </Svg>
      </Fx>
      <Lbl at="9.68s" d={20} x={pL.x} y={pL.y + pL.h + 22} s={26} c={C.gold}>50 training points</Lbl>
      <Lbl at="11.52s" d={6} x={pL.x + 300} y={pL.y + pL.h + 22} s={26} c={C.blue}>fits of order 1 to 8</Lbl>
      <Lbl at="15.76s" x={pR.x} y={pR.y + pR.h + 22} s={26} c={C.gold} w={800}>validation set: 50 held back</Lbl>
      <Illus x={1650} y={236} t="one simulation" at="8.72s" d={6} />
      <Svg>
        {S.on('18.72s') ? <g>
          <line x1={ep.x} y1={ep.y + ep.h} x2={ep.x + ep.w + 10} y2={ep.y + ep.h} stroke={C.dim} strokeWidth={3} />
          <line x1={ep.x} y1={ep.y + ep.h} x2={ep.x} y2={ep.y - 10} stroke={C.dim} strokeWidth={3} />
          {[1, 2, 3, 4, 5, 6, 7, 8].map(o => <text key={o} x={PX(ep, o)} y={ep.y + ep.h + 30} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{o}</text>)}
          {[1, 2].map(v => <text key={v} x={ep.x - 12} y={PY(ep, v) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text>)}
          <Draw d={cv.tr.map((v: number, i: number) => `${i ? 'L' : 'M'}${PX(ep, i + 1)},${PY(ep, v)}`).join('')} p={S.ease('18.72s', 30)} c={C.blue} w={4} />
          {cv.tr.map((v: number, i: number) => <circle key={i} cx={PX(ep, i + 1)} cy={PY(ep, v)} r={6} fill={C.blue} opacity={S.lin('18.72s', 6, i * 3)} />)}
        </g> : null}
        {S.on('20.72s') ? <g>
          <Draw d={cv.va.map((v: number, i: number) => `${i ? 'L' : 'M'}${PX(ep, i + 1)},${PY(ep, v)}`).join('')} p={S.ease('20.72s', 30)} c={C.gold} w={4} dash="12 8" />
          {cv.va.map((v: number, i: number) => <circle key={i} cx={PX(ep, i + 1)} cy={PY(ep, v)} r={6} fill={C.gold} opacity={S.lin('20.72s', 6, i * 3)} />)}
        </g> : null}
        {S.on('26.8s') ? <circle cx={PX(ep, 3)} cy={PY(ep, cv.va[2])} r={30 * S.sp('26.8s')} fill="none" stroke={C.green} strokeWidth={4} /> : null}
        {S.on('26.8s') ? <SizeTag ax={PX(ep, 3) + 20} ay={PY(ep, cv.va[2]) - 24} tx={PX(ep, 3) + 70} ty={ep.y + 40} t="order 3" o={S.lin('26.8s', 10, 8)} /> : null}
        {S.on('32.8s') ? <line x1={ep.x} y1={PY(ep, 1)} x2={ep.x + ep.w} y2={PY(ep, 1)} stroke={C.slate} strokeWidth={3} strokeDasharray="4 6" opacity={S.lin('32.8s', 14)} /> : null}
      </Svg>
      <Lbl at="18.72s" d={4} x={ep.x - 420} y={ep.y + 10} s={26} c={C.blue}>training error ({cv.tr[0].toFixed(2)} → {cv.tr[7].toFixed(2)})</Lbl>
      <Lbl at="20.72s" d={4} x={ep.x - 420} y={ep.y + 50} s={26} c={C.gold}>validation error</Lbl>
      <Lbl at="20.72s" d={20} x={ep.x - 420} y={ep.y + 88} s={24} c={C.dim}>falls, then stops improving</Lbl>
      <Lbl at="18.72s" d={4} x={ep.x + ep.w + 30} y={ep.y + ep.h + 6} s={24} c={C.dim}>order</Lbl>
      <Lbl at="26.8s" d={10} x={ep.x + ep.w + 30} y={ep.y + 10} s={26} c={C.green} w={700}>the elbow: order 3 ({cv.va[2].toFixed(2)})</Lbl>
      <Lbl at="32.8s" d={6} x={ep.x + ep.w + 30} y={PY(ep, 1) - 44} s={24} c={C.slate}>noise variance, σ² = 1</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F21 Penalise the wiggles
export const F21: React.FC = () => {
  const S = useS();
  const R = D.ridge;
  const first = 1 - S.lin('s1', 14);
  const bars = R.srcmax as number[];
  const wr = (R.wraw as number[]).slice(1);
  const bp = {x: 170, base: 820, top: 420, w: 560};
  const bh = (v: number) => (v / 6.5) * (bp.base - bp.top);
  const wp = {x: 940, zero: 620, k: 34};
  const p: Pl = {x: 170, y: 470, w: 1300, h: 440, x0: 0, x1: 5, y0: -3.6, y1: 3};
  const c0 = R.curves['0'].curve, c1 = R.curves['1e-3'].curve, cK = R.curves['1000'].curve;
  const pass1 = S.ease('32.88s', 56), pass2 = S.ease('34.96s', 56);
  const ironX = S.on('34.96s') ? lerp(0, 5, pass2) : lerp(0, 5, pass1);
  // the curve: pressed behind the iron, as it was ahead of it
  const [behind, ahead] = S.on('34.96s') ? [cK, c1] : [c1, c0];
  const cBehind = S.on('34.96s') ? C.slate : C.blue, cAhead = S.on('34.96s') ? C.blue : C.red;
  const ironing = S.on('32.88s') && !(S.on('34.96s') && pass2 >= 1) && !(!S.on('34.96s') && pass1 >= 1);
  const ironY = PY(p, Math.max(valAt(G41, behind, ironX), valAt(G41, ahead, Math.min(5, ironX + 0.3)))) - 6;
  const dial = S.on('34.96s') ? 'λ = 1000' : <>{'λ = 10'}<tspan dy={-12} fontSize={18}>−3</tspan></>;
  return (
    <>
      <H color={C.green}>Penalise the wiggles</H>
      <Eq x={170} y={236} s={38} o={S.lin('1.44s', 10)}>{"E′ = error on data + "}<span style={{color: C.red}}>λ</span>{' · model complexity'}</Eq>
      <Svg>
        {S.on('5.6s') ? <Draw d="M688,292 L716,292" p={S.ease('5.6s', 10)} c={C.red} w={4} /> : null}
        {first > 0 && S.on('10.16s') ? <g opacity={first}>
          <line x1={bp.x - 10} y1={bp.base} x2={bp.x + bp.w} y2={bp.base} stroke={C.dim} strokeWidth={3} />
          {bars.map((v, i) => { const h = bh(v) * S.ease('10.16s', 18, i * 6); const x = bp.x + 20 + i * 135; return <g key={i}>
            <rect x={x} y={bp.base - h} width={90} height={h} rx={4} fill={rgba(C.blue, 0.7)} stroke={C.blue} strokeWidth={2} />
            <text x={x + 45} y={bp.base - h - 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24}>{v.toFixed(2)}</text>
            <text x={x + 45} y={bp.base + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{i + 1}</text>
          </g>; })}
        </g> : null}
        {first > 0 && S.on('16.24s') ? <g opacity={first}>
          <line x1={wp.x - 20} y1={wp.zero} x2={wp.x + 5 * 150} y2={wp.zero} stroke={C.dim} strokeWidth={3} />
          {wr.map((v, i) => { const q = S.ease('16.24s', 16, i * 5); const h = v * wp.k * q; const x = wp.x + i * 150; return <g key={i}>
            <rect x={x} y={h > 0 ? wp.zero - h : wp.zero} width={80} height={Math.abs(h)} rx={4} fill={rgba(v > 0 ? C.blue : C.red, 0.7)} />
            <text x={x + 40} y={h > 0 ? wp.zero - h - 12 : wp.zero - h + 32} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} opacity={q}>{(v > 0 ? '+' : '−') + Math.abs(v).toFixed(2)}</text>
          </g>; })}
        </g> : null}
      </Svg>
      {first > 0 ? <>
        <Lbl at="10.16s" d={4} x={bp.x} y={350} s={26} c={C.dim}>largest |w| of each least-squares fit, order 1 to 4</Lbl>
        <Lbl at="10.16s" d={30} x={bp.x} y={bp.base + 52} s={24} c={C.dim} o={first}>order</Lbl>
        <Illus x={bp.x + 360} y={bp.base + 54} t="one sample" at="10.16s" d={30} />
        <Lbl at="20.48s" x={bp.x + 20 + 3 * 135 + 100} y={bp.base - bh(6.05) - 20} s={28} c={C.gold} w={800} o={first}>about 6</Lbl>
        <Lbl at="16.24s" d={4} x={wp.x - 20} y={350} s={26} c={C.dim} o={first}>the order-5 fit’s own weights: large, opposite signs</Lbl>
        {wr.map((v, i) => <Lbl key={i} at="16.24s" d={i * 5} x={wp.x + i * 150 + 22} y={v > 0 ? wp.zero + 14 : wp.zero - 50} s={26} c={C.dim} mono o={first}>{mx(`w_${i + 1}`)}</Lbl>)}
        <Illus x={wp.x + 560} y={880} t="one simulation" at="16.24s" d={20} />
      </> : null}
      {S.on('22.72s') ? <Green x={170} y={320} o={S.lin('22.72s', 12)}>{ridgeE()}</Green> : null}
      <Lbl at="22.72s" d={16} x={1100} y={346} s={26} c={C.dim}>weights pulled toward zero: a smoother fit</Lbl>
      {S.on('31.76s') ? <Svg>
        <Defs />
        <Cloth p={p} xa={0} xb={5} o={S.lin('31.76s', 8)} />
        <Pts p={p} xs={R.x} rs={R.r} r={8} o={() => S.lin('31.76s', 8)} />
        {!S.on('32.88s') ? <Draw d={pathXY(p, G41, c0)} p={S.ease('31.76s', 22)} c={C.red} w={5} /> : <>
          <path d={pathXY(p, G41, ahead, Infinity, ironX)} fill="none" stroke={cAhead} strokeWidth={5} />
          <path d={pathXY(p, G41, behind, ironX)} fill="none" stroke={cBehind} strokeWidth={5} />
        </>}
        {ironing ? <Iron x={PX(p, ironX)} y={Math.max(p.y + 120, ironY)} dial={dial} /> : null}
      </Svg> : null}
      <Lbl at="31.76s" d={6} x={1570} y={500} s={28} c={C.red} w={700}>λ = 0: it swings</Lbl>
      <Lbl at="32.88s" d={40} x={1570} y={550} s={28} c={C.blue} w={700}>{'λ = 10⁻³: tamed'}</Lbl>
      <Lbl at="34.96s" d={40} x={1570} y={600} s={28} c={C.slate} w={700}>λ = 1000: flat</Lbl>
      <Illus x={1570} y={660} t="inputs rescaled to [0, 1]" at="32.88s" d={6} />
      <Illus x={1570} y={706} t="one simulation" at="31.76s" d={6} />
      <Lbl at="39.36s" x={170} y={940} s={30} c={C.green} w={700}>λ is chosen by cross-validation</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F22 Pause: turn the penalty up
export const F22: React.FC = () => {
  const S = useS();
  const W = D.ridgeW.small as number[], WL = D.ridgeW.large as number[];
  const g0 = S.gaps[0];
  const A1 = Math.max(S.at('s1'), g0 ? Math.round((g0.at + 0.2) * 30) + Math.round(g0.d * 30) + 1 : 0);
  const shrink = S.ease(Math.max(A1, S.at('9.64s')), 30);
  const p: Pl = {x: 720, y: 480, w: 1060, h: 440, x0: 0, x1: 5, y0: -3.6, y1: 3};
  const B = D.bundle;
  const R = D.ridge;
  // state of the bundle: loose (small) -> collapsed (large) -> apart (small) -> settled (moderate)
  const col = S.ease('15.56s', 30, 10);
  const apart = S.ease('24.68s', 14);
  const settle = S.ease('29.44s', 20);
  const curveOf = (i: number) => G41.map((_, k) => {
    const sm = B.small[i][k], lg = B.large[i][k], md = B.mod[i][k];
    let v = lerp(sm, lg, col);
    v = lerp(v, sm, apart);
    v = lerp(v, md, settle);
    return v;
  });
  const lamTxt = S.on('2.08s') ? (S.lin('2.08s', 40) < 1 ? String(Math.round(Math.pow(10, 3 * S.lin('2.08s', 40)))) : '∞') : '';
  const bcol = [C.blue, C.violet, C.teal];
  const slot = (x: number, label: string, ans: string, k: string, c: string) => (
    <div style={{position: 'absolute', left: x, top: 360, opacity: S.lin('4.32s', 10), display: 'flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontSize: 32, color: C.text}}>
      <span style={{fontWeight: 700}}>{label}</span>
      <span style={{display: 'inline-block', minWidth: 220, padding: '4px 16px', borderRadius: 10, border: `2px dashed ${rgba(C.slate, 0.7)}`, color: c, fontWeight: 800}}><span style={{opacity: S.lin(k, 10)}}>{ans}</span>&nbsp;</span>
    </div>
  );
  return (
    <>
      <H color={C.green}>Pause: turn the penalty up</H>
      <div style={{position: 'absolute', left: 100, top: 236, width: 1080, padding: '14px 26px', boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.panel2, 0.9), fontFamily: FONT, fontSize: 32, color: C.text, opacity: S.lin(0, 12)}}>
        As λ grows very large, what happens to bias and variance?
      </div>
      {S.on('2.08s') ? <Txt x={1230} y={244} s={44} mono c={C.red} w={700} o={S.lin('2.08s', 8)}>λ → {lamTxt} ↑</Txt> : null}
      {slot(100, 'variance?', 'drops', '15.56s', C.blue)}
      {slot(720, 'bias?', 'shoots up', '20.44s', C.red)}
      <Svg>
        {S.on(A1) ? <g opacity={S.lin(A1, 8)}>
          <line x1={140} y1={720} x2={620} y2={720} stroke={C.dim} strokeWidth={3} />
          {W.map((v, i) => { const h = lerp(v, WL[i], shrink) / 520 * 190; return <g key={i}>
            <rect x={160 + i * 92} y={h > 0 ? 720 - h : 720} width={60} height={Math.abs(h)} rx={4} fill={rgba(v > 0 ? C.blue : C.red, 0.75)} />
            <text x={190 + i * 92} y={940} textAnchor="middle" fill={C.dim} fontFamily={FM} fontSize={24}>{`w${'₁₂₃₄₅'[i]}`}</text>
          </g>; })}
        </g> : null}
        {S.on('12.76s') ? <g>
          <line x1={p.x} y1={PY(p, 0)} x2={p.x + p.w} y2={PY(p, 0)} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />
          <Pts p={p} xs={R.x} rs={R.r} r={7} o={() => 0.45} />
          {!S.on('15.56s') ? <Draw d={pathXY(p, G41, R.curves['1000'].curve)} p={S.ease('12.76s', 20)} c={C.slate} w={5} /> : null}
          {S.on('20.44s') ? <path d={pathF(p, ftrue, 0, 5) + ' ' + `L${PX(p, 5)},${PY(p, D.bundleMeans[1])} L${PX(p, 0)},${PY(p, D.bundleMeans[1])} Z`} fill={rgba(C.red, 0.25 * S.lin('20.44s', 14) * (1 - S.lin('24.68s', 10)))} /> : null}
          {S.on('20.44s') ? <Draw d={pathF(p, ftrue, 0, 5)} p={S.ease('20.44s', 18)} c={C.gold} w={4} dash="12 9" /> : null}
          {S.on('15.56s') ? [0, 1, 2].map(i => <path key={i} d={pathXY(p, G41, curveOf(i))} fill="none" stroke={bcol[i]} strokeWidth={4} opacity={S.lin('15.56s', 8)} />) : null}
        </g> : null}
      </Svg>
      <Lbl at={A1} d={4} x={140} y={480} s={26} c={C.dim}>{'the weights (inputs rescaled)'}</Lbl>
      <Lbl at="12.76s" d={10} x={p.x} y={p.y + p.h + 20} s={26} c={C.slate}>the fit lies flat, whatever the data say</Lbl>
      <Lbl at="15.56s" d={30} x={1340} y={p.y + p.h + 20} s={24} c={C.dim} out="24.68s">three samples: nearly the same flat fit</Lbl>
      <Lbl at="24.68s" d={4} x={1340} y={p.y + p.h + 20} s={24} c={C.red} out="29.44s">λ small: the wiggles are back</Lbl>
      <Lbl at="29.44s" d={10} x={1340} y={p.y + p.h + 20} s={24} c={C.green}>moderate λ: close, and following the wave</Lbl>
      <Illus x={p.x + p.w - 190} y={p.y - 46} t="one simulation" at="12.76s" d={10} />
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F23 Estimate the optimism
const MDL_ROW = (y: number, label: string, items: string[], c: string, p: number, key: string) => (
  <div key={key} style={{position: 'absolute', left: 110, top: y, height: 46, display: 'flex', alignItems: 'center', clipPath: `inset(0 ${100 - 100 * p}% 0 0)`, background: rgba(c, 0.14), border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 8, padding: '0 14px', fontFamily: MONO, fontSize: 22, color: C.text, whiteSpace: 'nowrap', gap: 14}}>
    <span style={{fontFamily: FONT, fontWeight: 800, color: c, fontSize: 24}}>{label}</span>
    {items.map((t, i) => <span key={i}>{t}</span>)}
  </div>
);
export const F23: React.FC = () => {
  const S = useS();
  const aside = S.ease('s2', 20);
  const base = 860, trH = 140, teH = 280;
  const fill = S.ease('8.96s', 18);
  // three dials (illustration, direction only)
  const dD = S.on('19.12s') ? Math.round(lerp(2, 6, S.lin('19.12s', 36))) : 2;
  const sg = 1 + 0.5 * S.ease('22.08s', 20);
  const nN = S.on('23.6s') ? Math.round(lerp(20, 200, S.lin('23.6s', 30)) / 10) * 10 : 20;
  const opt = (teH - trH) * (dD / 2) ** 0.3 * sg ** 0.6 / (nN / 20) ** 0.4 * fill;
  const optH = Math.min(opt, base - trH - 380);
  // SRM: nested outlines round the twenty points
  const cx = 640, cy = 450;   // SRM takes the space the AIC/BIC column leaves
  const pts = (D.sim.cold.x as number[]).map((x, i) => [cx + (x - 2.45) * 78, cy - D.sim.cold.r[i] * 46] as [number, number]);
  const shape = (s: number) => { let d = ''; for (let i = 0; i <= 72; i++) { const t = (i / 72) * 2 * Math.PI; const c = Math.cos(t), sn = Math.sin(t); const r = Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(sn), 4), -0.25); d += `${i ? 'L' : 'M'}${(cx + s * 230 * r * c).toFixed(1)},${(cy + s * 150 * r * sn).toFixed(1)}`; } return d + 'Z'; };
  const need = Math.max(...pts.map(([x, y]) => Math.pow(Math.pow(Math.abs((x - cx) / 230), 4) + Math.pow(Math.abs((y - cy) / 150), 4), 0.25)));
  const scales = [0.5, 0.74, 1.06, 1.24, 1.42].map(k => k * need);
  const tried = S.on('31.04s') ? Math.min(3, Math.floor((S.f - S.at('31.04s')) / 14) + 1) : 0;
  const w3 = (D.cold.w3 as number[]).map(v => fmt(v));
  const raw = (D.sim.cold.r as number[]).map(v => fmt(v));
  const w8 = (D.cold.w8 as number[]).map(v => (v < 0 ? '−' : '') + Math.abs(v).toPrecision(10));
  const mdl = S.on('s3');
  const dimAll = 1 - 0.7 * S.ease('s3', 16);
  return (
    <>
      <H color={C.green}>Estimate the optimism</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: dimAll}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${-140 * aside}px)`, opacity: 1 - aside}}>
          <Svg>
            {S.on('1.84s') ? <g opacity={S.lin('1.84s', 10)}>
              <line x1={110} y1={base} x2={560} y2={base} stroke={C.dim} strokeWidth={3} />
              <rect x={200} y={base - trH} width={150} height={trH} fill={rgba(C.blue, 0.7)} stroke={C.blue} strokeWidth={2} />
              <rect x={200} y={base - teH} width={150} height={teH} fill="none" stroke={C.text} strokeWidth={3} strokeDasharray="10 8" />
              {fill > 0 ? <rect x={200} y={base - trH - optH} width={150} height={optH} fill={rgba(C.red, 0.7)} stroke={C.red} strokeWidth={2} transform={`translate(0 ${(1 - fill) * -120})`} /> : null}
            </g> : null}
          </Svg>
          <Lbl at="1.84s" d={6} x={200} y={base + 14} s={26} c={C.blue} w={700}>training error</Lbl>
          <Lbl at="1.84s" d={10} x={370} y={base - teH - 10} s={26} c={C.text} w={700}>test error</Lbl>
          <Lbl at="1.84s" d={16} x={370} y={base - (teH + trH) / 2 - 16} s={26} c={C.red} out="8.96s">optimism</Lbl>
          <Lbl at="8.96s" d={10} x={370} y={base - trH - 40} s={26} c={C.red} w={700}>estimated optimism</Lbl>
          <Lbl at="8.96s" d={16} x={110} y={base + 56} s={24} c={C.dim}>≈ test error, no validation set</Lbl>
          {S.on('13.32s') ? <div style={{position: 'absolute', left: 160, top: 290 + (1 - S.ease('13.32s', 14)) * -60, opacity: S.lin('13.32s', 8), padding: '8px 22px', borderRadius: 12, background: C.panel2, border: `2px solid ${C.text}`, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.text}}>AIC / BIC</div> : null}
          <Lbl at="19.12s" x={620} y={420} s={26} c={C.text} mono>d = k + 1 = {dD}</Lbl>
          <Lbl at="22.08s" x={620} y={460} s={26} c={C.text} mono>σ² {sg > 1.01 ? '↑' : ''}</Lbl>
          <Lbl at="23.6s" x={620} y={500} s={26} c={C.text} mono>N = {nN}</Lbl>
           <Illus x={620} y={546} t="illustration: direction only" at="19.12s" d={4} />
        </div>
        {S.on('s2') ? <Svg>
          {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={C.gold} opacity={S.lin('s2', 10, 14)} />)}
          {scales.map((s, i) => {
            const st = tried > i ? (s >= need ? 2 : 1) : 0;
            const col = i === 2 && st === 2 ? C.green : st === 1 ? C.red : rgba(C.slate, 0.8);
            return <path key={i} d={shape(s)} fill="none" stroke={col} strokeWidth={st === 2 ? 5 : 2.5} strokeDasharray={st ? undefined : '8 6'} opacity={S.lin('s2', 10, 18 + i * 3)} />;
          })}
        </Svg> : null}
        <Lbl at="s2" d={4} x={1000} y={300} s={36} c={C.text} w={800}>SRM</Lbl>
        <Lbl at="s2" d={10} x={1000} y={350} s={26} c={C.dim}>models nested by</Lbl>
        <Lbl at="s2" d={10} x={1000} y={384} s={26} c={C.dim}>complexity, order 1 to 5</Lbl>
        <Lbl at="31.04s" d={44} x={1000} y={440} s={26} c={C.green} w={700}>order 3: the simplest</Lbl>
        <Lbl at="31.04s" d={44} x={1000} y={474} s={26} c={C.green} w={700}>that holds the points</Lbl>
        <Illus x={1000} y={530} at="s2" d={10} />
      </div>
      {mdl ? <>
        <Lbl at="s3" x={110} y={660} s={36} c={C.text} w={800}>MDL: the shortest description of the data</Lbl>
        {MDL_ROW(740, 'the data:', raw, C.gold, S.ease('39.48s', 30), 'a')}
        {MDL_ROW(820, 'order 3 + small corrections:', [...w3, '+ ±0.6 …'], C.green, S.ease('39.48s', 18, 34), 'b')}
        {MDL_ROW(900, 'order 8:', w8, C.red, S.ease('41.92s', 40), 'c')}
        <Illus x={1600} y={672} at="39.48s" d={0} />
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F24 A prior over models
export const F24: React.FC = () => {
  const S = useS();
  const pr = D.prior;
  const p: Pl = {x: 170, y: 470, w: 640, h: 420, x0: -2.3, x1: 2.3, y0: 0, y1: 3.3};
  const bellY = (w: number) => 4 * npdf(w, 0, 1);
  const ride = S.ease('24.24s', 22), go = S.ease('24.24s', 26, 30);
  const s2 = S.ease('s2', 18);
  const fadeA = 1 - s2;
  const cards = ['Bayes', 'regularization', 'SRM', 'MDL'];
  return (
    <>
      <H color={C.green}>A prior over models</H>
      <Eq x={110} y={236} s={38} o={S.lin('5.44s', 10)}>
        {mx('log p(model | data) = ')}<span style={{color: C.text}}>{mx('log p(data | model)')}</span>{' + '}<span style={{color: C.violet}}>{mx('log p(model)')}</span>{' − c'}
      </Eq>
      <Svg>
        <BraceH x1={600} x2={1000} y={300} c={C.text} p={S.ease('12.16s', 14)} />
        <BraceH x1={1060} x2={1350} y={300} c={C.violet} p={S.ease('15.76s', 14)} />
      </Svg>
      <Lbl at="12.16s" d={8} x={800} y={340} s={26} c={C.text} center width={400}>fit to the data</Lbl>
      <Lbl at="15.76s" d={8} x={1205} y={340} s={26} c={C.violet} center width={400}>penalty</Lbl>
      <div style={{opacity: fadeA}}>
        <Svg>
          {S.on('19.76s') ? <g>
            <line x1={p.x} y1={p.y + p.h} x2={p.x + p.w} y2={p.y + p.h} stroke={C.dim} strokeWidth={3} />
            <Draw d={pathF(p, bellY, -2.3, 2.3, 120)} p={S.ease('19.76s', 20)} c={C.violet} w={4} />
            <line x1={PX(p, -1)} y1={PY(p, bellY(1)) } x2={PX(p, 1)} y2={PY(p, bellY(1))} stroke={C.violet} strokeWidth={3} opacity={S.lin('19.76s', 10, 18)} />
            {S.on('24.24s') ? pr.w.map((w: number, i: number) => {
              const y1 = lerp(0, bellY(w), ride), y = lerp(y1, pr.nl[i], go);
              return <circle key={i} cx={PX(p, w)} cy={PY(p, y)} r={7} fill={go > 0.5 ? C.red : C.violet} />;
            }) : null}
            {S.on('24.24s', 56) ? <Draw d={pathF(p, (w: number) => w * w / 2 + 0.5 * Math.log(2 * Math.PI), -2.1, 2.1, 100)} p={S.ease('24.24s', 20, 56)} c={C.red} w={4} /> : null}
          </g> : null}
        </Svg>
        <Lbl at="19.76s" d={4} x={p.x} y={p.y + p.h + 14} s={26} c={C.dim}>a weight w</Lbl>
        <Lbl at="19.76s" d={12} x={PX(p, 1) + 14} y={PY(p, bellY(1)) - 20} s={26} c={C.violet} mono>variance 1/λ</Lbl>
        <Lbl at="19.76s" d={6} x={p.x} y={420} s={26} c={C.violet}>prior: Gaussian, centred at 0</Lbl>
        <Lbl at="24.24s" d={60} x={p.x} y={p.y + p.h + 52} s={26} c={C.red} mono>{mx('−log p(w) = (λ/2) w^2 + const')}</Lbl>
        <Illus x={p.x + p.w - 120} y={p.y + p.h + 14} t="λ = 1" at="24.24s" d={4} />
        <Eq x={950} y={540} s={34} o={S.lin('28.08s', 10)}>{mx('Σ_t [r^t − g(x^t | w)]^2 + λ')}<span style={{border: `2px solid ${C.gold}`, borderRadius: 6, padding: '0 4px', color: C.gold}}>σ²</span>{mx(' Σ_i w_i^2')}</Eq>
        <Lbl at="28.08s" d={8} x={950} y={490} s={24} c={C.dim}>minus the log posterior, up to a constant and a scale</Lbl>
        {S.on('32.4s') ? <div style={{position: 'absolute', left: lerp(1300, 950, S.ease('32.4s', 18)), top: 650, opacity: S.lin('32.4s', 10)}}><Green x={0} y={0} s={32}>{ridgeE()}</Green></div> : null}
        <Lbl at="32.4s" d={22} x={950} y={790} s={26} c={C.green} w={700}>the same penalty, λ scaled by σ²</Lbl>
      </div>
      {S.on('s2') ? <>
        {cards.map((t, i) => <div key={i} style={{position: 'absolute', left: 110 + i * 300, top: 560 + (1 - S.ease('s2', 16, i * 5)) * 60, opacity: S.lin('s2', 10, i * 5), width: 270, height: 110, borderRadius: 16, border: `2px solid ${rgba(C.text, 0.5)}`, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.text}}>{t}</div>)}
        <Svg>{S.on('43.44s') ? <Draw d="M110,700 L1280,700" p={S.ease('43.44s', 18)} c={C.green} w={6} /> : null}</Svg>
        <Lbl at="43.44s" d={8} x={110} y={720} s={30} c={C.green} w={700}>agree when simpler models get the higher prior</Lbl>
        {S.on('44.32s') ? <div style={{position: 'absolute', left: 1430, top: 540, opacity: S.lin('44.32s', 10), width: 400, padding: '18px 24px', boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.1), fontFamily: FONT, color: C.text}}>
          <div style={{fontSize: 32, fontWeight: 800, color: C.gold}}>cross-validation</div>
          <div style={{fontSize: 26, marginTop: 8}}>no prior; best with plenty of validation data</div>
        </div> : null}
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F25 Classification keeps its own score
export const F25: React.FC = () => {
  const S = useS();
  const X0 = 300, W = 1300, sx = (v: number) => X0 + v * W, y = 520;
  const sl = S.ease('7.36s', 20);
  const est = S.on('23.44s') ? lerp(0.8, 0.4, S.ease('23.44s', 40)) : 0.8;
  const climb = S.ease('27.12s', 16);
  const shadowX = lerp(Math.max(0.5, est), est, climb);
  const cg = {top: 690, bot: 860};
  const grey = S.lin('29.52s', 14);
  return (
    <>
      <H color={C.green}>Classification keeps its own score</H>
      <div style={{position: 'absolute', left: 110, top: 240, opacity: S.lin('2s', 10), padding: '8px 22px', borderRadius: 999, border: `2px solid ${grey > 0.5 ? C.slate : C.teal}`, background: rgba(grey > 0.5 ? C.slate : C.teal, 0.12), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: grey > 0.5 ? C.dim : C.teal, textDecoration: grey > 0.5 ? 'line-through' : 'none'}}>noise + bias² + variance</div>
      <Lbl at="2s" d={8} x={540} y={250} s={26} c={C.dim} out="29.52s">squared error, regression</Lbl>
      <Lbl at="29.52s" d={6} x={540} y={250} s={28} c={C.red} w={700}>no clean split for 0/1 loss</Lbl>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: sl, transform: `translateX(${(1 - sl) * 200}px)`}}>
        <Svg>
          <line x1={X0} y1={y} x2={X0 + W} y2={y} stroke={C.dim} strokeWidth={4} />
          {[0, 0.5, 1].map(v => <g key={v}><line x1={sx(v)} y1={y - 10} x2={sx(v)} y2={y + 10} stroke={C.dim} strokeWidth={3} /><text x={sx(v)} y={y + 44} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{v === 0.5 ? '1/2' : v}</text></g>)}
          <line x1={sx(0.5)} y1={y - 70} x2={sx(0.5)} y2={y + 14} stroke={C.green} strokeWidth={5} />
        </Svg>
        <Txt x={sx(0.75)} y={y - 120} s={28} c={C.text} w={700} center width={500}>choose C</Txt>
        <Txt x={sx(0.25)} y={y - 120} s={28} c={C.dim} w={700} center width={500}>choose the other class</Txt>
        <Txt x={X0 - 20} y={y - 16} s={24} c={C.dim} right width={300}>posterior of C</Txt>
      </div>
      <Svg>
        {S.on('14.16s') ? <g opacity={S.lin('14.16s', 8)}><polygon points={`${sx(0.7)},${y - 6} ${sx(0.7) - 13},${y - 32} ${sx(0.7) + 13},${y - 32}`} fill={C.gold} /></g> : null}
        {S.on('16.72s') ? <g opacity={S.lin('16.72s', 8)}><polygon points={`${sx(est)},${y + 6} ${sx(est) - 13},${y + 32} ${sx(est) + 13},${y + 32}`} fill={C.blue} /></g> : null}
        {S.on('21.32s') ? <g opacity={S.lin('21.32s', 10)}>
          <line x1={X0} y1={cg.bot} x2={X0 + W} y2={cg.bot} stroke={C.dim} strokeWidth={2} />
          <Draw d={`M${sx(1)},${cg.bot} L${sx(0.5)},${cg.bot} L${sx(0.5)},${cg.top} L${sx(0)},${cg.top}`} p={S.ease('21.32s', 20)} c={C.text} w={4} />
          <text x={X0 - 20} y={cg.bot + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>0</text>
          <text x={X0 - 20} y={cg.top + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>1</text>
          <line x1={sx(est)} y1={y + 40} x2={sx(shadowX)} y2={lerp(cg.bot, cg.top, climb) - 12} stroke={rgba(C.blue, 0.4)} strokeWidth={2} strokeDasharray="5 6" />
          <circle cx={sx(shadowX)} cy={lerp(cg.bot, cg.top, climb)} r={12} fill={climb > 0.5 ? C.red : C.blue} />
        </g> : null}
      </Svg>
      <Lbl at="14.16s" d={4} x={sx(0.7) - 40} y={y - 80} s={26} c={C.gold} w={700}>true 0.7</Lbl>
      {S.on('16.72s') ? <Txt x={sx(est) - 60} y={y + 70} s={26} c={C.blue} w={700} o={S.lin('16.72s', 8)}>estimate {est.toFixed(1)}</Txt> : null}
      <Lbl at="19.88s" x={sx(0.75) + 120} y={y - 120} s={28} c={C.green} w={800} out="23.44s">same decision</Lbl>
      <Lbl at="21.32s" d={8} x={110} y={cg.top + 40} s={26} c={C.dim}>0/1 cost</Lbl>
      <Lbl at="21.32s" d={14} x={sx(0.75) - 60} y={cg.bot + 16} s={26} c={C.green} w={700} out="27.12s">costs nothing</Lbl>
      <Lbl at="27.12s" d={10} x={sx(0.1)} y={cg.top - 50} s={28} c={C.red} w={800}>an error: cost 1</Lbl>
      <Illus x={sx(0.4) - 70} y={y + 116} t="for example" at="23.44s" d={6} />
    </>
  );
};
