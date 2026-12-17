// Chapters 9 and 10 (first beat): Same ideas, new jobs; Faces (S0901, S0902, S0903, S1001).
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {tile} from '@remotion/effects/tile';
import {scale as scaleFx} from '@remotion/effects/scale';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, interpolate, CL} from '../kit';
import {Fx, Lab, Src, Illus, Grass, Pts, Dot, SvRing, Band, Fence, FM, px, unitPx, lerp, clamp01} from '../motifs';
import type {Map} from '../motifs';
import {G, MATH} from '../palette';
import {V, FACES} from '../values';
import type {Pt} from '../values';

// ================================================================ S0901 A different ruler
export const S0901: React.FC = () => {
  const S = useS();
  const Z = {x: 160, y: 740, w: 1600, k: 180};
  const pitch = Z.w / 10;
  const keep = V.sparse.l1.map(v => v !== 0);
  let dropOrder = 0;
  return (
    <>
      <H at={0}>A different ruler</H>
      <In at="ruler" x={100} y={240} w={800}>
        <T s={30} w={700} c={C.dim}>length straight across</T>
        <div style={{fontFamily: MATH, fontSize: 44, color: C.text, marginTop: 4}}>√(<i>w</i>₁² + <i>w</i>₂² + …)</div>
      </In>
      <In at="ruler" d={60} x={900} y={240} w={900}>
        <T s={30} w={700} c={C.gold}>length part by part</T>
        <div style={{fontFamily: MATH, fontSize: 44, color: C.text, marginTop: 4}}>|<i>w</i>₁| + |<i>w</i>₂| + …</div>
        <T s={26} w={500} c={C.dim} style={{marginTop: 6}}>a linear program: flat sides instead of a bowl</T>
      </In>
      <Svg style={{opacity: S.lin('bars', 14)}}>
        <line x1={Z.x - 20} y1={Z.y} x2={Z.x + Z.w + 20} y2={Z.y} stroke={C.slate} strokeWidth={4} />
        {V.sparse.l2.map((v2, i) => {
          const v1 = V.sparse.l1[i];
          const d = keep[i] ? 0 : 8 + (dropOrder++) * 9;
          const t = S.ease('zero', 12, d);
          const v = lerp(v2, v1, t);
          const h = v * Z.k;
          const x = Z.x + i * pitch + pitch * 0.2, w = pitch * 0.6;
          const thud = !keep[i] && t > 0.98 ? Math.max(0, 1 - (S.f - S.at('zero', d + 12)) / 10) : 0;
          return <g key={i}>
            <rect x={x} y={h >= 0 ? Z.y - h : Z.y} width={w} height={Math.max(keep[i] || t < 1 ? 2 : 5, Math.abs(h))} rx={4} fill={keep[i] ? (i < 2 ? C.gold : C.amber) : t >= 1 ? '#6b746d' : C.blue} />
            {thud > 0 ? <ellipse cx={x + w / 2} cy={Z.y + 4} rx={w * (1.2 - 0.4 * thud)} ry={8} fill="none" stroke={rgba(C.text, thud)} strokeWidth={2} /> : null}
            <text x={x + w / 2} y={Z.y + 84} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>x{i + 1}</text>
            {S.on('zero', 90) && keep[i] ? <text x={x + w / 2} y={h >= 0 ? Z.y - h - 14 : Z.y - 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24}>{v1.toFixed(2)}</text> : null}
          </g>;
        })}
      </Svg>
      <In at="bars" x={100} y={410} w={900}><T s={30} w={600}>ten measurements, two that matter <span style={{color: C.dim, fontSize: 24, fontWeight: 600, letterSpacing: 2, marginLeft: 10, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 8px'}}>ILLUSTRATION · 40 POINTS</span></T></In>
      <In at="zero" d={80} x={1100} y={410} w={720}><T s={36} w={800} c={C.gold}>10 weights → {V.sparse.kept}</T></In>
    </>
  );
};

// ================================================================ S0902 Spotting the unusual
const NM: Map = {x: 100, y: 226, s: 700, u0: 2, v0: 2, span: 6};
const NV = V.nov;
export const S0902: React.FC = () => {
  const S = useS();
  const U = unitPx(NM);
  const [cx, cy] = px(NM, NV.centre);
  const R = NV.R * U;
  const run = S.lin('flock', 70, 20);
  const settle = S.ease('flock', 26, 90);
  const ball = S.ease('ball', 30);
  const cnt = S.on('count');
  const blink = cnt ? (Math.floor((S.f - S.at('count')) / 8) % 2 === 0 ? 1 : 0.35) * (S.on('count', 48) ? 0 : 1) + (S.on('count', 48) ? 1 : 0) : 0;
  const outside = new Set(NV.outside);
  // the sheepdog's loop: a wobbly circle that tightens onto the ball
  const loopR = (a: number) => R * (1.35 + 0.12 * Math.sin(3 * a)) * (1 - settle) + R * settle;
  const ang = run * Math.PI * 2 - Math.PI / 2;
  const dog = [cx + loopR(ang) * Math.cos(ang), cy + loopR(ang) * Math.sin(ang)];
  const trail = Array.from({length: 73}, (_, k) => { const a = -Math.PI / 2 + (k / 72) * run * Math.PI * 2; return `${k ? 'L' : 'M'}${cx + loopR(a) * Math.cos(a)},${cy + loopR(a) * Math.sin(a)}`; }).join(' ');
  const box = Math.ceil(2 * R + 40);
  return (
    <>
      <H at={0}>Spotting the unusual</H>
      <Svg>
        <Grass m={NM} id="novclip" />
        {S.on('flock', 20) ? <path d={trail} fill="none" stroke={rgba('#ffffff', 0.85)} strokeWidth={4} strokeDasharray={settle > 0.9 ? undefined : '10 8'} /> : null}
        {run > 0 && settle < 1 ? <g transform={`translate(${dog[0]},${dog[1]}) rotate(${ang * 180 / Math.PI + 90})`} opacity={1 - settle}>
          <ellipse cx={0} cy={0} rx={10} ry={22} fill="#1a1a1a" stroke="#eee" strokeWidth={2} />
          <circle cx={0} cy={-24} r={9} fill="#1a1a1a" stroke="#eee" strokeWidth={2} />
          <path d="M-6,-30 L-10,-38 L-2,-32 M6,-30 L10,-38 L2,-32" stroke="#eee" strokeWidth={2} fill="#1a1a1a" />
        </g> : null}
        {NV.pts.map((p, i) => {
          if (!outside.has(i) && ball > 0.5) return null;
          const o = outside.has(i);
          return <Dot key={i} m={NM} p={p} y={1} r={o ? 13 : 10} fill={o && cnt ? (blink > 0.5 ? C.amber : '#7a6a50') : '#b9c0bb'} edge={'#2a2f2c'} />;
        })}
      </Svg>
      {ball > 0 ? <div style={{position: 'absolute', left: cx - box / 2, top: cy - box / 2, opacity: ball}}>
        <Fx w={box} h={box} effects={[sphere({radius: R * lerp(1, 1.0, ball), position: [0.5, 0.5], rotationX: -14 * ball, rotationY: 10 * ball, shading: 0.45, render: 'front'})]}>
          <svg width={box} height={box}>
            <circle cx={box / 2} cy={box / 2} r={R} fill={G.mown} />
            {Array.from({length: 7}, (_, k) => <line key={k} x1={box / 2 - R} y1={box / 2 - R + k * 2 * R / 6} x2={box / 2 + R} y2={box / 2 - R + k * 2 * R / 6} stroke={G.mownStripe} strokeWidth={10} />)}
            {NV.pts.map((p, i) => {
              if (outside.has(i)) return null;
              const [x, y] = px(NM, p);
              return <circle key={i} cx={x - cx + box / 2} cy={y - cy + box / 2} r={10} fill="#d7dcd8" stroke="#2a2f2c" strokeWidth={2.5} />;
            })}
          </svg>
        </Fx>
      </div> : null}
      <Svg>
        {settle > 0.95 ? NV.sv.map((i, k) => {
          const [x, y] = px(NM, NV.pts[i]);
          return <g key={i} opacity={S.lin('flock', 10, 116 + k * 4)}>
            <line x1={x + 14} y1={y + 4} x2={x + 14} y2={y - 34} stroke={G.woodDark} strokeWidth={8} strokeLinecap="round" />
            <line x1={x + 14} y1={y + 4} x2={x + 14} y2={y - 34} stroke={G.wood} strokeWidth={4} strokeLinecap="round" />
            <circle cx={x + 14} cy={y - 36} r={6} fill={C.gold} />
          </g>;
        }) : null}
      </Svg>
      <Illus x={NM.x + 16} y={NM.y + 16} t="illustration · 60 points" />
      <In at="flock" d={40} x={880} y={250} w={940}>
        <T s={40} w={800} c={C.gold}>novelty detection</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 6}}>no labels: a machine starting to fail, an abnormal blood sample</T>
      </In>
      <In at="ball" x={880} y={410} w={940}><T s={32} w={600}>the smallest ball that holds most of the data; outside it: novel</T></In>
      <In at="count" x={880} y={510} w={940}>
        <T s={32} w={700}><span style={{color: C.amber}}>outside: 5 of 60</span> · <span style={{color: C.gold}}>support vectors (stakes): 7 of 60</span></T>
        <div style={{fontFamily: MATH, fontSize: 46, color: C.text, marginTop: 18}}>outside ≤ ν ≤ support vectors</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text, marginTop: 8}}><span style={{color: C.amber}}>{NV.outPct}%</span> ≤ {Math.round(NV.nu * 100)}% ≤ <span style={{color: C.gold}}>{NV.svPct}%</span></div>
      </In>
      <In at="apps" x={880} y={790} w={940}><T s={28} w={600} c={C.dim}>flagged: faults in ball-bearing cages, unusual handwritten digits</T></In>
      <Src at="apps">Tax &amp; Duin, ESANN 1999 · Schölkopf et al. 1999 · Campbell &amp; Bennett, NIPS 2001</Src>
      {void clamp01}
    </>
  );
};

// ================================================================ S0903 Predicting a number
// the lane: y = 0.55 x + 2.2, epsilon = 1 (vertical half-width); points scattered along it (illustration)
const SLOPE = 0.55, ICPT = 2.2, EPS = V.eps.eps;
const LN: Pt = [-SLOPE, 1];
const RES = [0.3, -0.6, 1.6, 0.1, -1.4, 0.7, -0.2, 0.5, -0.8, 2.1, -0.4, 0.2, -1.9, 0.9, -0.1, 0.6, -0.7, 1.3, 0.0, -0.5];
const LP: Pt[] = RES.map((r, i) => { const x = 0.5 + i * 0.47; return [x, SLOPE * x + ICPT + r]; });
const OUT = RES.map(r => Math.abs(r) > EPS);
export const S0903: React.FC = () => {
  const S = useS();
  const lane = S.ease('lane', 24);
  const free = S.lin('free', 14);
  const gaps = S.ease('cost', 20);
  const CV = {x: 1000, y: 760, w: 760, h: 250, lo: -3.5, hi: 3.5, top: 2.5};
  const cxv = (e: number) => CV.x + ((e - CV.lo) / (CV.hi - CV.lo)) * CV.w;
  const cyv = (c: number) => CV.y - (c / CV.top) * CV.h;
  const curve = S.ease('cost', 40, 10);
  const pts = [CV.lo, -EPS, EPS, CV.hi].map((e): Pt => [e, Math.max(0, Math.abs(e) - EPS)]);
  const dpath = pts.map((p, i) => `${i ? 'L' : 'M'}${cxv(p[0])},${cyv(p[1])}`).join(' ');
  return (
    <>
      <H at={0}>Predicting a number</H>
      <Svg>
        <Grass />
        <g opacity={lane} clipPath="url(#fieldclip)">
          <Band n={LN} lo={ICPT - EPS} hi={ICPT + EPS} fill={rgba(G.mown, 0.8)} />
          <Fence n={LN} c={ICPT - EPS} color={G.hedge} w={22} />
          <Fence n={LN} c={ICPT + EPS} color={G.hedge} w={22} />
          <Fence n={LN} c={ICPT - EPS} color={G.hedgeEdge} w={8} dash="3 9" />
          <Fence n={LN} c={ICPT + EPS} color={G.hedgeEdge} w={8} dash="3 9" />
          <Fence n={LN} c={ICPT} />
        </g>
        {LP.map((p, i) => {
          if (!OUT[i] || gaps <= 0) return null;
          const edge = SLOPE * p[0] + ICPT + Math.sign(RES[i]) * EPS;
          const [x, y1] = px(FM, p), [, y2] = px(FM, [p[0], edge]);
          return <line key={i} x1={x} y1={y1} x2={x} y2={lerp(y1, y2, gaps)} stroke={C.amber} strokeWidth={4} />;
        })}
        <Pts P={LP} Y={LP.map(() => 1)} fill={i => !OUT[i] && free > 0 ? (free > 0.5 ? '#8d948f' : undefined) : undefined} o={i => !OUT[i] ? 1 - 0.4 * free : 1} />
        {S.on('sv') ? LP.map((p, i) => OUT[i] ? <SvRing key={i} p={p} p0={S.ease('sv', 14, i)} r={22} /> : null) : null}
        {/* the cost curve */}
        {curve > 0 ? <g>
          <line x1={CV.x} y1={CV.y} x2={CV.x + CV.w} y2={CV.y} stroke={C.slate} strokeWidth={3} />
          <line x1={cxv(0)} y1={CV.y} x2={cxv(0)} y2={CV.y - CV.h - 20} stroke={C.slate} strokeWidth={2} />
          <rect x={cxv(-EPS)} y={CV.y - CV.h - 20} width={cxv(EPS) - cxv(-EPS)} height={CV.h + 20} fill={rgba(G.mown, 0.25)} />
          <path d={dpath} fill="none" stroke={C.amber} strokeWidth={6} strokeDasharray="2000" strokeDashoffset={2000 * (1 - curve)} strokeLinejoin="round" />
          {[-EPS, EPS].map(e => <text key={e} x={cxv(e)} y={CV.y + 36} textAnchor="middle" fill={C.dim} fontFamily={MATH} fontStyle="italic" fontSize={30}>{e < 0 ? '−ε' : 'ε'}</text>)}
          <text x={CV.x + CV.w} y={CV.y + 36} textAnchor="end" fill={C.dim} fontFamily={FONT} fontSize={24}>error</text>
          <text x={cxv(0) + 10} y={CV.y - CV.h - 26} fill={C.dim} fontFamily={FONT} fontSize={24}>cost</text>
          {V.eps.err.map((e, k) => {
            const o = S.lin('cost', 8, 40 + k * 6);
            const c = V.eps.cost[k];
            return <g key={k} opacity={o}>
              <circle cx={cxv(e)} cy={cyv(c)} r={10} fill={C.gold} stroke={C.bg} strokeWidth={3} />
            </g>;
          })}
        </g> : null}
      </Svg>
      <Illus x={FM.x + 16} y={FM.y + 16} o={lane} />
      <In at="lane" d={20} x={880} y={250} w={940}><T s={32} w={600}>a tube of half-width <i style={{fontFamily: MATH}}>ε</i> round the prediction</T></In>
      <In at="free" x={880} y={330} w={940}>
        <div style={{fontFamily: MATH, fontSize: 36, color: C.text}}>cost = 0 if |error| ≤ ε, else |error| − ε</div>
      </In>
      <In at="cost" d={70} x={1000} y={830} w={800}>
        <div style={{display: 'grid', gridTemplateColumns: '120px repeat(5, 90px)', fontFamily: MONO, fontSize: 26, fontWeight: 700, rowGap: 4}}>
          <div style={{color: C.dim, fontFamily: FONT}}>error</div>{V.eps.err.map((e, k) => <div key={k} style={{color: C.text}}>{e}</div>)}
          <div style={{color: C.dim, fontFamily: FONT}}>cost</div>{V.eps.cost.map((c, k) => <div key={k} style={{color: C.gold}}>{c}</div>)}
        </div>
      </In>
      <In at="sv" x={880} y={400} w={940}>
        <T s={30} w={600}>support vectors: only points on the edge or outside</T>
        <T s={28} w={500} c={C.dim} style={{marginTop: 6}}>epsilon support vector regression</T>
      </In>
    </>
  );
};

// ================================================================ S1001 Faces
const CW = 16, CH = 16, ROWS = 5, COLS = 40, COPIES = 7, GAP = 18;
const BAND = ROWS * CH + GAP;                  // one copy, with a gap below it
const WALL = {x: 110, y: 226, w: COLS * CW, h: BAND * COPIES};
/** one card, drawn 7 times taller than it shows: the scale effect squashes the canvas by 7 so tile can repeat it */
const Card: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => {
  const sy = COPIES;
  const tint = 150 + (k * 37) % 70;
  return <g transform={`translate(${x},${y}) scale(1,${sy})`}>
    <rect x={1} y={1} width={CW - 2} height={CH - 2} rx={2} fill="#26302a" />
    <ellipse cx={CW / 2} cy={CH / 2} rx={5.5} ry={7} fill={`rgb(${tint},${tint - 20},${tint - 40})`} />
    <rect x={CW / 2 - 3} y={CH / 2 - 2} width={1.6} height={1.2} fill="#333" /><rect x={CW / 2 + 1.4} y={CH / 2 - 2} width={1.6} height={1.2} fill="#333" />
    <rect x={CW / 2 - 1.8} y={CH / 2 + 3} width={3.6} height={0.9} fill="#553" />
  </g>;
};
export const S1001: React.FC = () => {
  const S = useS();
  const wall = S.lin('wall', 30);
  const copies = S.on('copies');
  const reveal = S.ease('copies', 36);
  const BX = {x: 960, y: 330, w: 760, k: 760 / 6};
  const bars = [
    {at: 'e1', ...FACES.errs[0], c: C.blue},
    {at: 'e2', ...FACES.errs[1], c: C.blue},
    {at: 'bars', ...FACES.errs[2], c: C.gold},
    {at: 'other', ...FACES.errs[3], c: C.slate},
  ];
  const bandTop = WALL.y + BAND * 3 + GAP / 2;
  return (
    <>
      <H at={0}>Faces</H>
      <div style={{position: 'absolute', left: WALL.x, top: WALL.y, opacity: wall}}>
        <Fx w={WALL.w} h={WALL.h} effects={[scaleFx({scale: 1 / COPIES, horizontal: false}), ...(copies ? [tile({horizontal: false, vertical: true})] : [])]}>
          <svg width={WALL.w} height={WALL.h}>
            {Array.from({length: COLS * ROWS}, (_, k) => {
              const c = Math.floor(k / ROWS), r = k % ROWS;
              return <Card key={k} x={c * CW} y={(GAP / 2 + r * CH) * COPIES} k={k} />;
            })}
          </svg>
        </Fx>
      </div>
      {/* copies above and below the original come into view outward from it */}
      {copies && reveal < 1 ? <svg width={WALL.w + 20} height={WALL.h + 20} style={{position: 'absolute', left: WALL.x - 10, top: WALL.y - 10}}>
        <rect x={0} y={0} width={WALL.w + 20} height={(bandTop - WALL.y) * (1 - reveal) + 10} fill={C.bg} />
        <rect x={0} y={bandTop - WALL.y + ROWS * CH + 10 + (WALL.h - (bandTop - WALL.y) - ROWS * CH) * reveal} width={WALL.w + 20} height={WALL.h} fill={C.bg} />
      </svg> : null}
      {!copies ? <div style={{position: 'absolute', left: WALL.x - 6, top: bandTop - 6, width: WALL.w + 12, height: ROWS * CH + 12, border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, opacity: wall}} /> : null}
      <Lab x={WALL.x} y={WALL.y + WALL.h + 14} s={26} c={C.dim} wt={600} o={wall}>{copies ? `${FACES.train} images × ${COPIES} = ${FACES.aug.toLocaleString('en-US')}` : `${FACES.people} people × ${FACES.per} = ${FACES.images} images; ${FACES.train} for training`}</Lab>
      <Lab x={WALL.x + WALL.w - 150} y={WALL.y - 26} s={18} c={C.dim} o={wall} style={{letterSpacing: 2}}>ILLUSTRATION</Lab>
      <Lab x={BX.x} y={BX.y - 70} s={30} c={C.text} o={S.lin('e1', 10)}>test error</Lab>
      {bars.map((b, i) => {
        if (!S.on(b.at)) return null;
        const p = S.ease(b.at, 24);
        return <div key={i} style={{position: 'absolute', left: BX.x, top: BX.y + i * 110, width: 860}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: b.other ? C.slate : C.dim}}>{b.t}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 6}}>
            <div style={{width: b.v * BX.k * p, height: 34, borderRadius: 8, background: b.c}} />
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: b.c, opacity: p}}>{b.v}%</div>
          </div>
        </div>;
      })}
      <Src at="e1">Fernández &amp; Viennet, ESANN 1999</Src>
    </>
  );
};
void interpolate; void CL;
