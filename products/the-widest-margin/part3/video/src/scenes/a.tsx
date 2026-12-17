// Chapters 0 and 1: cold open; regression.
import React from 'react';
import {lines as linesFx} from '@remotion/effects/lines';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Box, m} from '../lib';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, Recipe, RECIPE, RCARD, Mark, Pt, Grid, Xi, toS, PLANE, TUBE, OUTL, PAUSE7, P7_EPS, P7_SQ, Axes, sx_, sy_} from './_shared';

// ---------------------------------------------------------------- the road on the running plane (shared with the close)
const PL0 = {cx: 230, cy: 950, k: 100};
export const Road: React.FC<{p?: number; o?: number}> = ({p = 1, o = 1}) => {
  const mp = toS(PL0), q = (a: number[]) => mp(a as any).join(',');
  const band = [[0, 4], [4, 0], [6, 0], [6, 2], [2, 6], [0, 6]].map(q).join(' ');
  const [a, b] = mp([0, 6]), [c, d] = mp([6, 0]);
  const L = Math.hypot(c - a, d - b);
  return (
    <g opacity={o}>
      <polygon points={band} fill={rgba(C.gold, 0.1 * p)} />
      <line x1={mp([0, 4])[0]} y1={mp([0, 4])[1]} x2={mp([4, 0])[0]} y2={mp([4, 0])[1]} stroke={P.margin} strokeWidth={3} strokeDasharray="12 10" opacity={p} />
      <line x1={mp([2, 6])[0]} y1={mp([2, 6])[1]} x2={mp([6, 2])[0]} y2={mp([6, 2])[1]} stroke={P.margin} strokeWidth={3} strokeDasharray="12 10" opacity={p} />
      <line x1={a} y1={b} x2={c} y2={d} stroke={P.road} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
    </g>
  );
};

// ---------------------------------------------------------------- S0001 The recipe (the road draws itself; the card's middle line flickers)
export const S0001: React.FC = () => {
  const S = useS();
  const mp = toS(PL0);
  const roadP = S.ease('road', 40);
  const dimO = 1 - 0.55 * S.lin('dual', 14, 20);
  const isSV = (x: number[]) => PLANE.sv.some((s: number[]) => s[0] === x[0] && s[1] === x[1]);
  const ring = S.sp('dual', 8);
  return (
    <>
      <H color={C.gold} at="card" sub="a support vector machine, as three lines">The recipe</H>
      <Svg>
        <Grid pl={PL0} x0={0} x1={6} y0={0} y1={6} o={S.lin('card', 14)} axes={false} />
        {S.on('road') ? <Road p={roadP} /> : null}
        {PLANE.pos.map((x: number[], i: number) => { const [a, b] = mp(x as any); return <Pt key={'p' + i} x={a} y={b} cls={1} o={S.lin('card', 12, 6 + i * 3) * (isSV(x) ? 1 : dimO)} />; })}
        {PLANE.neg.map((x: number[], i: number) => { const [a, b] = mp(x as any); return <Pt key={'n' + i} x={a} y={b} cls={-1} o={S.lin('card', 12, 18 + i * 3) * (isSV(x) ? 1 : dimO)} />; })}
        {PLANE.sv.map((x: number[], i: number) => { const [a, b] = mp(x as any); return <Mark key={'r' + i} x={a} y={b} kind="edge" p={ring} r={22} />; })}
      </Svg>
      {PLANE.sv.map((x: number[], i: number) => { const [a, b] = mp(x as any); return <Lbl key={'a' + i} at="dual" d={14} x={a + (i ? 28 : -150)} y={b + (i ? -48 : 14)} c={P.alpha} s={26} mono>α = 1/4</Lbl>; })}
      <Lbl at="dual" d={24} x={PL0.cx + 330} y={PL0.cy - 100} c={C.dim} s={22}>the rest: α = 0</Lbl>
      <Illus x={PL0.cx + 420} y={PL0.cy + 14} o={S.lin('card', 12)} />
      <Recipe x={1020} y={300} w={600} s={46} at="card" flicker="notonly" />
      <Box x={1020} y={690} w={600} at="road" d={30} c={C.gold} s={27} soft k="minimize">{m('‖w‖² / 2  +  C Σ ξᵗ', C.text)}</Box>
      <Box x={1020} y={810} w={290} at="dual" d={4} c={P.alpha} s={25} soft k="dual">one α per example</Box>
      <Box x={1330} y={810} w={290} at="kern" c={C.teal} s={25} soft k="kernel">{m('xᵀy → K(x, y)', C.text)}</Box>
      <Lbl at="notonly" d={30} x={1020} y={950} c={C.gold} s={30}>…isn't only for separating classes</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0002 What's ahead (a hand of five cards fans out)
const JOBS = [
  {t: 'a tube', j: 'fitting a curve'}, {t: 'pairs', j: 'putting things in order'}, {t: 'a sphere', j: 'spotting outliers'},
  {t: 'neighbours', j: 'learning a distance'}, {t: 'variance', j: 'reducing dimensions'},
];
export const MiniCard: React.FC<{t: string; j: string; lit?: number; w?: number}> = ({t, j, lit = 0, w = 300}) => (
  <div style={{width: w, boxSizing: 'border-box', borderRadius: 18, padding: '18px 22px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.4 + 0.5 * lit)}`, borderTop: `5px solid ${C.gold}`, boxShadow: `0 18px 40px rgba(0,0,0,0.5), 0 0 ${40 * lit}px ${rgba(C.gold, 0.35 * lit)}`, color: C.text}}>
    <div style={{fontFamily: FONT, fontSize: 16, fontWeight: 800, letterSpacing: 2.5, color: C.gold}}>THE RECIPE</div>
    {[RECIPE[0], t, RECIPE[2]].map((s, i) => (
      <div key={i} style={{fontFamily: MONO, fontSize: 26, fontWeight: i === 1 ? 700 : 500, color: i === 1 ? C.gold : C.slate, marginTop: 10, whiteSpace: 'nowrap'}}>{s}</div>
    ))}
    <div style={{height: 2, background: C.line, margin: '16px 0 12px'}} />
    <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.text, lineHeight: 1.2, minHeight: 56}}>{j}</div>
  </div>
);
export const S0002: React.FC = () => {
  const S = useS();
  const fan = S.ease('fan', 30);
  const cues = ['t1', 't2', 't3', 't4', 't5'];
  return (
    <>
      {JOBS.map((c, i) => {
        const ang = (i - 2) * 11 * fan, lift = S.on(cues[i]) ? S.sp(cues[i]) * (1 - 0.6 * (i < 4 ? S.lin(cues[i + 1], 10) : 0)) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: 960 - 150, top: 380 - 46 * lift, width: 300, transformOrigin: '150px 1800px', transform: `rotate(${ang}deg)`, opacity: clamp01(S.lin('fan', 8, i * 3) * 1.2)}}>
            <MiniCard t={c.t} j={c.j} lit={lift} />
          </div>
        );
      })}
      <In at="t5" d={36} x={0} y={170} w={1920} from="down"><T s={84} w={800} center>One Recipe, <span style={{color: C.gold}}>Five Jobs</span></T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Tolerate small errors (an outlier drops in and the fit tilts, then swings back)
const LP = {x: 150, y: 380, w: 680, h: 470};
const RP = {x: 1080, y: 380, w: 680, h: 470};
const EPS_DEMO = 1;   // ε drawn wide enough to see at this scale (labelled)
export const S0101: React.FC = () => {
  const S = useS();
  const lx = (e: number) => sx_(LP, e, -8, 8), ly = (v: number) => sy_(LP, v, 0, 64);
  const rx = (x: number) => sx_(RP, x, 0, 8), ry = (y: number) => sy_(RP, y, -2.5, 4);
  const path = (f: (e: number) => number) => Array.from({length: 161}, (_, i) => { const e = -8 + i * 0.1; return `${i ? 'L' : 'M'}${lx(e).toFixed(1)},${ly(f(e)).toFixed(1)}`; }).join('');
  const sqP = S.ease('sq', 30), epP = S.ease('eps', 30);
  const L1 = 2000;
  // the outlier falls in, the fitted line follows it, then swings back
  const n = OUTL.xs.length, drop = S.on('outlier') ? S.sp('outlier', 0, {damping: 9, stiffness: 120}) : 0;
  const tilt = S.ease('outlier', 30, 16), back = S.ease('swap', 34);
  const w = lerp(lerp(OUTL.clean.w, OUTL.ls.w, tilt), OUTL.sv.w, back), b = lerp(lerp(OUTL.clean.b, OUTL.ls.b, tilt), OUTL.sv.b, back);
  const lineC = back > 0.5 ? C.gold : tilt > 0.5 ? C.blue : C.text;
  const zeroBand = S.lin('robust', 14);
  return (
    <>
      <H color={C.teal} at="line">Tolerate small errors</H>
      <Svg>
        {/* left: the two losses over the error */}
        <g opacity={S.lin('sq', 10)}>
          <Axes p={LP} xl="error  r − f(x)" yl="loss" />
          {[-8, -4, 0, 4].map(e => <text key={e} x={lx(e)} y={LP.y + LP.h + 34} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">{e}</text>)}
          <text x={LP.x - 14} y={ly(64) + 8} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="end">64</text>
          <path d={path(e => e * e)} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray={`${L1} ${L1}`} strokeDashoffset={L1 * (1 - sqP)} />
        </g>
        {zeroBand > 0 ? <rect x={lx(-EPS_DEMO)} y={LP.y + LP.h - 20} width={lx(EPS_DEMO) - lx(-EPS_DEMO)} height={20} fill={rgba(C.green, 0.5 * zeroBand)} /> : null}
        {S.on('eps') ? <path d={path(e => Math.max(0, Math.abs(e) - EPS_DEMO))} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray={`${L1} ${L1}`} strokeDashoffset={L1 * (1 - epP)} /> : null}
        {/* right: a small regression with one heavy outlier */}
        <g opacity={S.lin('line', 10)}>
          <Axes p={RP} xl="x" yl="r" />
          {OUTL.xs.slice(0, n - 1).map((x: number, i: number) => <Pt key={i} x={rx(x)} y={ry(OUTL.rs[i])} cls={0} s={12} />)}
          <line x1={rx(0)} y1={ry(OUTL.clean.b)} x2={rx(8)} y2={ry(OUTL.clean.b + 8 * OUTL.clean.w)} stroke={C.dim} strokeWidth={2.5} strokeDasharray="8 8" opacity={tilt} />
          {back > 0 ? <line x1={rx(0)} y1={ry(OUTL.ls.b)} x2={rx(8)} y2={ry(OUTL.ls.b + 8 * OUTL.ls.w)} stroke={C.blue} strokeWidth={3} strokeDasharray="10 8" opacity={0.7 * back} /> : null}
          <line x1={rx(0)} y1={ry(b)} x2={rx(8)} y2={ry(b + 8 * w)} stroke={lineC} strokeWidth={5.5} strokeLinecap="round" />
        </g>
        {drop > 0 ? (
          <g>
            <circle cx={rx(OUTL.xs[n - 1])} cy={lerp(RP.y - 60, ry(OUTL.rs[n - 1]), drop)} r={15} fill={C.red} />
            <circle cx={rx(OUTL.xs[n - 1])} cy={lerp(RP.y - 60, ry(OUTL.rs[n - 1]), drop)} r={24} fill="none" stroke={C.red} strokeWidth={2.5} opacity={0.6} />
          </g>
        ) : null}
      </Svg>
      <Lbl at="sq" d={20} x={LP.x} y={250} c={C.blue} s={26} mono>— squared: e²</Lbl>
      <Lbl at="eps" d={24} x={LP.x} y={292} c={C.gold} s={26} mono>— ε-sensitive: max(0, |e| − ε)</Lbl>
      <Lbl at="eps" d={30} x={LP.x + 520} y={296} c={C.dim} s={21}>(drawn with ε = 1)</Lbl>
      <Lbl at="robust" d={6} x={lx(-2.2)} y={LP.y + LP.h + 50} c={C.green} s={24}>zero loss → sparse</Lbl>
      <Lbl at="line" d={10} x={RP.x + 40} y={RP.y + RP.h + 50} c={C.text} s={28} mono>f(x) = wᵀx + w₀</Lbl>
      <Lbl at="outlier" d={40} x={RP.x + 560} y={ry(OUTL.ls.b + 8 * OUTL.ls.w) + 10} c={C.blue} s={24}>squared</Lbl>
      <Lbl at="swap" d={30} x={RP.x + 420} y={ry(OUTL.sv.b + 8 * OUTL.sv.w) - 60} c={C.gold} s={24}>ε-sensitive</Lbl>
      <Illus x={RP.x + RP.w - 150} y={RP.y - 60} o={S.lin('line', 10)} />
      <Lbl at="robust" d={20} x={960} y={950} center c={C.teal} s={32}>tolerant of noise · robust to outliers</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- the tube plot (shared by S0102 and S0103)
const TP = {x: 150, y: 300, w: 1080, h: 540};
const TY0 = 0.8, TY1 = 2.8;
const tx = (x: number) => sx_(TP, x, 0, 8), ty = (y: number) => sy_(TP, y, TY0, TY1);
const tubePath = (f: (x: number) => number, e: number, ox = 0, oy = 0) => {
  const N = 120, up: string[] = [], dn: string[] = [];
  for (let i = 0; i <= N; i++) { const x = (8 * i) / N; up.push(`${(tx(x) - ox).toFixed(1)},${(ty(f(x) + e) - oy).toFixed(1)}`); dn.push(`${(tx(x) - ox).toFixed(1)},${(ty(f(x) - e) - oy).toFixed(1)}`); }
  return `M${up.join('L')}L${dn.reverse().join('L')}Z`;
};
const curve = (f: (x: number) => number, dy = 0) => Array.from({length: 121}, (_, i) => { const x = (8 * i) / 120; return `${i ? 'L' : 'M'}${tx(x).toFixed(1)},${ty(f(x) + dy).toFixed(1)}`; }).join('');
const fLin = (x: number) => TUBE.lin.b + TUBE.lin.w * x;
const TubeAxes: React.FC<{o?: number}> = ({o = 1}) => (
  <g opacity={o}>
    <Axes p={TP} xl="x" yl="r" />
    {[0, 2, 4, 6, 8].map(v => <text key={v} x={tx(v)} y={TP.y + TP.h + 34} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">{v}</text>)}
    {[1, 2].map(v => <text key={v} x={TP.x - 14} y={ty(v) + 8} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="end">{v}</text>)}
  </g>
);

// ---------------------------------------------------------------- S0102 The tube (lines: the no-cost band hatched)
export const S0102: React.FC = () => {
  const S = useS();
  const tubeP = S.ease('tube', 26);
  const hinge = S.ease('hinges', 24);
  // the hinge panel
  const HX = 1600, HY = 700, HK = 60;
  const hL = `M${HX - 200 - 220 * (1 - hinge)},${HY - 140} L${HX - HK - 220 * (1 - hinge)},${HY} L${HX - 220 * (1 - hinge)},${HY}`;
  const hR = `M${HX + 220 * (1 - hinge)},${HY} L${HX + HK + 220 * (1 - hinge)},${HY} L${HX + 200 + 220 * (1 - hinge)},${HY - 140}`;
  return (
    <>
      <H color={C.teal} at="card">The tube</H>
      <Recipe {...RCARD} at="card" swap={{i: 1, to: 'slack outside a tube', at: 'card'}} />
      <Svg><TubeAxes o={S.lin('card', 12)} /></Svg>
      {S.on('tube') ? (
        <Fx x={TP.x} y={TP.y} w={TP.w} h={TP.h} style={{opacity: 0.6 * tubeP}} effects={[linesFx({colors: [C.teal, C.bg], thickness: 6, gap: 0, angle: 45, maskToSourceAlpha: true} as any)]}>
          <svg width={TP.w} height={TP.h} style={{position: 'absolute', left: 0, top: 0}}>
            <defs><clipPath id="tubeclip"><rect x={0} y={0} width={TP.w * tubeP} height={TP.h} /></clipPath></defs>
            <path d={tubePath(fLin, TUBE.eps, TP.x, TP.y)} fill="#ffffff" clipPath="url(#tubeclip)" />
          </svg>
        </Fx>
      ) : null}
      <Svg>
        {S.on('tube') ? <>
          <path d={curve(fLin, TUBE.eps)} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={tubeP} />
          <path d={curve(fLin, -TUBE.eps)} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={tubeP} />
        </> : null}
        <path d={curve(fLin)} fill="none" stroke={P.road} strokeWidth={5} opacity={S.lin('card', 12, 6)} />
        {TUBE.xs.map((x: number, i: number) => <Pt key={i} x={tx(x)} y={ty(TUBE.rs[i])} cls={0} s={13} o={S.lin('card', 10, 4 + i)} />)}
        {TUBE.xs.map((x: number, i: number) => {
          if (TUBE.kind[i] !== 'out') return null;
          const r = TUBE.rs[i], e = r > fLin(x) ? TUBE.eps : -TUBE.eps, p = S.ease('rods', 16, i * 2);
          return <line key={'rod' + i} x1={tx(x)} y1={ty(r)} x2={tx(x)} y2={lerp(ty(r), ty(fLin(x) + e), p)} stroke={P.slack} strokeWidth={6} strokeLinecap="round" />;
        })}
        {/* two hinges, back to back */}
        {S.on('hinges') ? <>
          <line x1={HX - 260} y1={HY} x2={HX + 260} y2={HY} stroke={C.dim} strokeWidth={2.5} opacity={hinge} />
          <path d={hL} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" opacity={hinge} />
          <path d={hR} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" opacity={hinge} />
        </> : null}
      </Svg>
      {TUBE.xs.map((x: number, i: number) => {
        if (TUBE.kind[i] !== 'out') return null;
        const above = TUBE.rs[i] > fLin(x);
        return <Lbl key={'xl' + i} at="rods" d={10 + i * 2} x={tx(x) + 14} y={(ty(TUBE.rs[i]) + ty(fLin(x) + (above ? 1 : -1) * TUBE.eps)) / 2 - 20} c={P.slack} s={30} mono><Xi s={above ? '+' : '−'} /></Lbl>;
      })}
      <Lbl at="tube" d={30} x={tx(5.75)} y={ty(fLin(5.9)) - 60} c={C.teal} s={24}><span style={{background: rgba(C.bg, 0.85), padding: '2px 10px', borderRadius: 8}}>no cost</span></Lbl>
      <Lbl at="tube" d={20} x={tx(0.2)} y={ty(fLin(0.2) + TUBE.eps) - 44} c={C.teal} s={24} mono>± ε</Lbl>
      <Illus x={TP.x + TP.w - 150} y={TP.y - 40} o={S.lin('card', 12)} t="data ours" />
      <Box x={150} y={890} w={1080} at="opt" c={C.gold} s={28} soft pad="12px 22px">
        {m('min  ‖w‖² / 2 + C Σ (', C.text)}{m(<Xi s="+" />, P.slack)}{m(' + ', C.text)}{m(<Xi s="−" />, P.slack)}{m(')', C.text)}
        <span style={{color: C.dim, fontSize: 23, marginLeft: 26}}>with every point within ε, give or take its slack</span>
      </Box>
      <Lbl at="hinges" d={10} x={HX} y={HY - 220} center c={C.gold} s={30}>two hinges, back to back</Lbl>
      <Lbl at="hinges" d={20} x={HX} y={HY + 26} center c={C.dim} s={24} mono>−ε   0   +ε</Lbl>
      <Lbl at="hinges" d={26} x={HX} y={HY + 70} center c={C.text} s={24}>= the ε-sensitive loss</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Who's a support vector (the tube bends: line → polynomial → Gaussian)
export const S0103: React.FC = () => {
  const S = useS();
  const kq = S.ease('kernel', 36, 6), kg = S.ease('gauss', 36, 6);
  const f = (x: number) => lerp(lerp(fLin(x), TUBE.poly.f(x), kq), TUBE.gaus.f(x), kg);
  // which fit the marks belong to, and how far they have settled
  const stage = kg > 0 ? 2 : kq > 0 ? 1 : 0;
  const kinds = [TUBE.kind, TUBE.poly.kind, TUBE.gaus.kind][stage];
  const settle = stage === 0 ? 1 : clamp01((stage === 1 ? kq : kg) * 2 - 1);
  const mE = stage === 0 ? S.sp('edge', 6) : settle, mO = stage === 0 ? S.sp('out', 4) : settle;
  const ink = S.lin('marks', 12, 30) * (1 - S.lin('edge', 10));
  const kname = kg > 0.5 ? 'Gaussian' : kq > 0.5 ? 'polynomial, degree 2' : 'linear: xᵀx';
  return (
    <>
      <H color={C.teal} at="marks">Who's a support vector</H>
      <Svg>
        <TubeAxes />
        <path d={tubePath(f, TUBE.eps)} fill={rgba(C.teal, 0.16)} stroke={rgba(C.teal, 0.7)} strokeWidth={2.5} />
        <path d={curve(f)} fill="none" stroke={P.road} strokeWidth={5} />
        {TUBE.xs.map((x: number, i: number) => <Pt key={i} x={tx(x)} y={ty(TUBE.rs[i])} cls={0} s={13} c={kinds[i] === 'in' && ink > 0 ? lerp(0, 1, ink) > 0.5 ? C.green : P.raw : P.raw} />)}
        {TUBE.xs.map((x: number, i: number) => <Mark key={'m' + i} x={tx(x)} y={ty(TUBE.rs[i])} kind={kinds[i]} p={kinds[i] === 'edge' ? mE : mO} r={20} />)}
      </Svg>
      <Lbl at="marks" d={36} x={tx(1.2)} y={ty(1.0)} c={C.green} s={24} o={1 - S.lin('edge', 10)}>inside: both multipliers zero</Lbl>
      {/* legend, right column */}
      <Box x={1320} y={300} w={500} at="marks" d={20} c={C.slate} s={25} soft k="pair per example">{m('α₊, α₋', P.alpha)}, one per side</Box>
      <In at="edge" x={1320} y={440} w={500}>
        <svg width={50} height={50} style={{position: 'absolute', left: 4, top: 6}}><circle cx={25} cy={25} r={17} fill="none" stroke="#fff" strokeWidth={3.5} /></svg>
        <div style={{marginLeft: 66}}><T s={26} w={700}>on the edge</T><T s={23} w={500} c={C.dim}>0 &lt; α &lt; C · gives the bias</T></div>
      </In>
      <In at="out" x={1320} y={540} w={500}>
        <svg width={50} height={50} style={{position: 'absolute', left: 4, top: 6}}><rect x={8} y={8} width={34} height={34} fill="none" stroke="#fff" strokeWidth={3.5} /></svg>
        <div style={{marginLeft: 66}}><T s={26} w={700}>outside</T><T s={23} w={500} c={C.dim}>α = C</T></div>
      </In>
      <In at="kernel" x={1320} y={650} w={500}><Chip color={C.teal} size={26}>{kname}</Chip></In>
      <Box x={150} y={890} w={1080} at="sum" c={C.gold} s={30} soft pad="12px 22px">
        {m('f(x) = Σ (α₊ᵗ − α₋ᵗ) ', C.text)}
        <span style={{display: 'inline-block', position: 'relative'}}>
          <span style={{opacity: 0}}>{m('K(xᵗ, x)', C.teal)}</span>
          <span style={{position: 'absolute', left: 0, top: 0, opacity: 1 - S.lin('kernel', 12), whiteSpace: 'nowrap'}}>{m('(xᵗ)ᵀx', C.text)}</span>
          <span style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('kernel', 12), whiteSpace: 'nowrap'}}>{m('K(xᵗ, x)', C.teal)}</span>
        </span>
        {m('  + w₀', C.text)}
      </Box>
      <Illus x={TP.x + TP.w - 380} y={TP.y - 40} t="data ours · C = 10, ε = 0.25" />
      <Box x={1320} y={760} w={500} at="nu" c={C.violet} s={25} soft k="ν version">fix the fraction of support vectors, not ε · <span style={{color: C.gold}}>C still needed</span></Box>
    </>
  );
};

// ---------------------------------------------------------------- S0104 Pause: what does the tube forgive?
export const S0104: React.FC = () => {
  const S = useS();
  const K = 200, CY = 560, X0 = 170, X1 = 990;
  const xs = [300, 480, 660, 840];
  const yOf = (e: number) => CY - K * e;
  const kinds = ['in', 'edge', 'out', 'out'];
  const rowY = (i: number) => 430 + i * 90;
  const cols = [1160, 1400, 1600];
  return (
    <>
      <H color={C.amber} at="q">Pause: what does the tube forgive?</H>
      <Ring x={1740} y={200} />
      <Svg>
        <rect x={X0} y={yOf(0.25)} width={X1 - X0} height={K * 0.5} fill={rgba(C.teal, 0.16)} stroke={rgba(C.teal, 0.7)} strokeWidth={2.5} />
        <line x1={X0} y1={CY} x2={X1} y2={CY} stroke={P.road} strokeWidth={5} />
        {PAUSE7.res.map((e: number, i: number) => <g key={i}>
          <line x1={xs[i]} y1={CY} x2={xs[i]} y2={yOf(e)} stroke={C.dim} strokeWidth={2} strokeDasharray="5 6" />
          <Pt x={xs[i]} y={yOf(e)} cls={0} s={14} />
          <Mark x={xs[i]} y={yOf(e)} kind={kinds[i]} p={S.sp('a2', i * 8)} r={22} />
        </g>)}
      </Svg>
      {PAUSE7.res.map((e: number, i: number) => <Txt key={i} x={xs[i] + 34} y={yOf(e) - (e < 0 ? -4 : 40)} c={C.text} s={26} mono>{e === -1 ? '−1.0' : String(e)}</Txt>)}
      <Txt x={X1 + 14} y={yOf(0.25) - 16} c={C.teal} s={24} mono>+ε</Txt>
      <Txt x={X1 + 14} y={yOf(-0.25) - 16} c={C.teal} s={24} mono>−ε</Txt>
      <Txt x={X0} y={300} c={C.teal} s={30} mono>ε = 0.25</Txt>
      {/* the table */}
      <Svg><line x1={1120} y1={395} x2={1820} y2={395} stroke={C.line} strokeWidth={2.5} /></Svg>
      {['residual', 'ε-loss', 'squared'].map((h, j) => <Txt key={h} x={cols[j]} y={345} c={j ? C.gold : C.dim} s={26}>{h}</Txt>)}
      {PAUSE7.res.map((e: number, i: number) => <React.Fragment key={i}>
        <Txt x={cols[0]} y={rowY(i)} c={C.text} s={32} mono>{e === -1 ? '−1.0' : String(e)}</Txt>
        <Lbl at="a1" d={i * 12} x={cols[1]} y={rowY(i)} c={C.text} s={32} mono>{String(+P7_EPS[i].toFixed(4))}</Lbl>
        <Lbl at="a1" d={60 + i * 12} x={cols[2]} y={rowY(i)} c={C.text} s={32} mono>{String(+P7_SQ[i].toFixed(4))}</Lbl>
      </React.Fragment>)}
      <Lbl at="a2" d={0} x={xs[0] - 50} y={yOf(-0.25) + 14} c={C.green} s={24}>α = 0</Lbl>
      <Lbl at="a2" d={8} x={xs[1] - 60} y={yOf(-0.25) + 14} c={C.text} s={24}>on the edge</Lbl>
      <Lbl at="a2" d={16} x={xs[2] - 140} y={yOf(0.6) - 18} c={P.alpha} s={24} mono>α = C</Lbl>
      <Lbl at="a2" d={24} x={xs[3] - 140} y={yOf(-1) - 18} c={P.alpha} s={24} mono>α = C</Lbl>
    </>
  );
};
