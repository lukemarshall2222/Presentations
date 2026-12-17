// Chapters 2 and 3: The widest gap; The same answer from the other side (S0201, S0202, S0301, S0302, S0303).
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Ring, rnd} from '../kit';
import {Fx, Lab, Grass, Pts, Dot, SvRing, Fence, Strip, Pen, Hedge, EarTags, FM, px, unitPx, dot, norm, mid, lerp, clamp01, path} from '../motifs';
import {G, MATH} from '../palette';
import {V, FIELD, FIELD_Y} from '../values';
import type {Pt} from '../values';

const W = V.field.w, B = V.field.b;
const L = norm(W), HALF = 1 / L;
const U: Pt = [W[0] / L, W[1] / L];                       // unit normal, towards the circles
const DIR: Pt = [U[1] * -1, U[0]];                         // along the line
const M0 = mid(V.field.c, V.field.d);
const SV = V.field.sv;                                     // FIELD indices of the three support vectors
const along = (t: number, side: number): Pt => [M0[0] + DIR[0] * t + U[0] * side * HALF, M0[1] + DIR[1] * t + U[1] * side * HALF];

const Rings: React.FC<{at?: string; d?: number; o?: number}> = ({at, d = 0, o = 1}) => {
  const S = useS();
  return <>{SV.map((i, k) => <SvRing key={i} p={FIELD[i]} p0={at ? S.ease(at, 16, d + k * 8) : 1} o={o} />)}</>;
};
/** The +1 / −1 labels on the strip's edges, and the width between them. */
const EdgeMarks: React.FC<{o?: number; width?: boolean}> = ({o = 1, width = true}) => {
  if (o <= 0) return null;
  const [px1, py1] = px(FM, along(-2.6, 1)), [px2, py2] = px(FM, along(-2.6, -1));
  const [lx1, ly1] = px(FM, along(2.2, 1.0)), [lx2, ly2] = px(FM, along(2.2, -1.0));
  const ang = Math.atan2(-(DIR[1]), DIR[0]) * 180 / Math.PI + 180;
  const tag = (x: number, y: number, t: string, c: string) => <g transform={`translate(${x},${y}) rotate(${ang})`}>
    <rect x={-34} y={-22} width={68} height={40} rx={8} fill={rgba(C.bg, 0.78)} />
    <text x={0} y={11} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={28}>{t}</text>
  </g>;
  const mx = (px1 + px2) / 2, my = (py1 + py2) / 2;
  return <g opacity={o}>
    {tag(lx1 + U[0] * 30, ly1 - U[1] * 30, '+1', G.warm)}
    {tag(lx2 - U[0] * 30, ly2 + U[1] * 30, '−1', '#cfe0ff')}
    {width ? <>
      <line x1={px1} y1={py1} x2={px2} y2={py2} stroke={C.gold} strokeWidth={4} markerStart="url(#ah)" markerEnd="url(#ah)" />
      <defs><marker id="ah" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={5} markerHeight={5} orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={C.gold} /></marker></defs>
      <rect x={mx - 52 + 30} y={my - 70} width={104} height={44} rx={8} fill={rgba(C.bg, 0.85)} />
      <text x={mx + 30} y={my - 37} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={32}>{V.field.width.toFixed(2)}</text>
    </> : null}
  </g>;
};

// ================================================================ S0201 Push the edges apart
export const S0201: React.FC = () => {
  const S = useS();
  const sc = S.ease('push', 54, 20);
  const lit = S.ease('tag', 14);
  return (
    <>
      <H at={0}>Push the edges apart</H>
      <EarTags lit={[lit, 0, 0]} />
      <Svg>
        <Grass />
        <Strip w={W} b={B} sc={sc} />
        <Pts P={FIELD} Y={FIELD_Y} />
        <Rings at="sv" />
        <EdgeMarks o={S.lin('width', 14)} />
      </Svg>
      <In at="sv" x={880} y={250} w={940}>
        <T s={36} w={700}><span style={{color: '#9fd07a'}}>margin</span>: the strip between the edges</T>
        <T s={36} w={700} style={{marginTop: 10}}><span style={{color: C.text, borderBottom: `4px solid ${C.text}`}}>support vectors</span>: the points it touches: 3</T>
      </In>
      <In at="width" x={880} y={440} w={940}>
        <div style={{fontFamily: MATH, fontSize: 50, color: C.text}}>width = 2 / length of <i style={{color: G.fence}}>w</i> = <b style={{color: C.gold}}>{V.field.width.toFixed(2)}</b></div>
        <T s={30} w={500} c={C.dim} style={{marginTop: 14}}>score +1 on one edge, −1 on the other</T>
      </In>
      <In at="width" d={70} x={880} y={620} w={940}>
        <T s={32} w={600}>shortest <i style={{fontFamily: MATH, color: G.fence}}>w</i> that keeps</T>
        <T s={32} w={600} style={{marginTop: 6}}>every circle at score ≥ +1, every square at ≤ −1</T>
      </In>
      <In at="tag" x={880} y={780} w={940}><T s={34} w={800} c={C.gold}>the whole training problem</T></In>
    </>
  );
};

// ================================================================ S0202 Only three points (pause)
const score = (p: Pt) => dot(W, p) - B;
const SEEDS: {p: Pt; y: number}[] = (() => {
  const out: {p: Pt; y: number}[] = [];
  let nc = 0, ns = 0;
  for (let k = 0; k < 2000 && (nc < 7 || ns < 8); k++) {
    const p: Pt = [0.6 + rnd(`sx${k}`) * 8.8, 0.6 + rnd(`sy${k}`) * 8.8];
    const s = score(p);
    if (Math.abs(s) < 1.5) continue;
    if ([...out.map(o => o.p), ...SV.map(i => FIELD[i])].some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1.0)) continue;
    if (s > 0 && nc < 7) { out.push({p, y: 1}); nc++; } else if (s < 0 && ns < 8) { out.push({p, y: -1}); ns++; }
  }
  return out;
})();
export const S0202: React.FC = () => {
  const S = useS();
  const U1 = unitPx(FM);
  const blow = (i: number) => {                     // the fifteen unringed points blow off to the right
    if (!S.on('no') || SV.includes(i)) return [0, 0] as [number, number];
    const t = S.lin('no', 70, (FIELD[i][0]) * 2);
    const e = t * t;
    return [e * (FM.s + 200 - (FIELD[i][0] / 10) * FM.s), -Math.sin(t * Math.PI) * 40 - e * 30 + Math.sin(S.f / 7 + i) * 6 * t] as [number, number];
  };
  return (
    <>
      <H at={0}>Only three points</H>
      <EarTags lit={[1, 0, 0]} />
      <Svg>
        <Grass />
        <Strip w={W} b={B} />
        <g clipPath="url(#fieldclip)">
          <Pts P={FIELD} Y={FIELD_Y} off={blow} skip={i => SV.includes(i)} />
          {SEEDS.map((s, k) => {
            if (!S.on('back')) return null;
            const t = S.ease('back', 50, k * 5);
            const [x0] = px(FM, [-1.5, 0]);
            const [x, y] = px(FM, s.p);
            return <Dot key={k} p={s.p} y={s.y} dx={(x0 - x) * (1 - t)} dy={-Math.sin(t * Math.PI) * 50} o={Math.min(1, t * 3)} />;
          })}
        </g>
        <Pts P={FIELD} Y={FIELD_Y} skip={i => !SV.includes(i)} />
        <Rings />
      </Svg>
      <In at="q" x={880} y={250} w={940}>
        <T s={40} w={700}>Delete every point except the three with rings.</T>
        <T s={44} w={800} c={C.gold} style={{marginTop: 18}}>Does the line move?</T>
      </In>
      <Ring x={1340} y={640} />
      <In at="no" x={880} y={500} w={940}>
        <T s={40} w={800}>It doesn't.</T>
        <T s={32} w={500} c={C.dim} style={{marginTop: 10}}>the answer depends only on the support vectors</T>
      </In>
      <In at="back" d={40} x={880} y={680} w={940}>
        <T s={36} w={700}>same line, same width: <span style={{color: C.gold, fontFamily: MONO}}>{V.field.width.toFixed(2)}</span></T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 8}}>any point outside the strip can move or vanish</T>
      </In>
      {void U1}
    </>
  );
};

// ================================================================ S0301 Pens around each group
const HO = V.field.hullO, HB = V.field.hullB, CP = V.field.c, DP = V.field.d;
const PensPic: React.FC<{p0?: number; r?: number; cd?: number; fence?: number; ticks?: number; id: string}> = ({p0 = 1, r = HALF, cd = 1, fence = 1, ticks = 0, id}) => {
  const [cx, cy] = px(FM, CP), [dx, dy] = px(FM, DP);
  const mm = px(FM, mid(CP, DP));
  return <>
    <g clipPath="url(#fieldclip)">
      <Hedge P={HO} r={r} id={id + 'o'} />
      <Hedge P={HB} r={r} id={id + 'b'} />
    </g>
    <Pen P={HO} p0={p0} color={G.wood} />
    <Pen P={HB} p0={p0} color={'#7c6a58'} />
    {fence > 0 ? <Fence n={W} c={B} o={fence} p0={fence} /> : null}
    {cd > 0 ? <g opacity={cd}>
      <line x1={cx} y1={cy} x2={dx} y2={dy} stroke={C.gold} strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" />
      {ticks > 0 ? [FIELD[6], FIELD[8]].map((q, k) => { const [qx, qy] = px(FM, q); return <line key={k} x1={qx} y1={qy} x2={lerp(qx, cx, ticks)} y2={lerp(qy, cy, ticks)} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" />; }) : null}
      <circle cx={cx} cy={cy} r={11} fill={C.gold} stroke={C.bg} strokeWidth={3} />
      <circle cx={dx} cy={dy} r={22} fill="none" stroke={C.gold} strokeWidth={4} />
      <circle cx={mm[0]} cy={mm[1]} r={6} fill={C.gold} />
    </g> : null}
  </>;
};
const CDLabels: React.FC<{o: number}> = ({o}) => {
  if (o <= 0) return null;
  const [cx, cy] = px(FM, CP), [dx, dy] = px(FM, DP);
  return <g opacity={o} fontFamily={MATH} fontStyle="italic" fontWeight={700} fontSize={40}>
    <text x={cx - 44} y={cy + 12} fill={C.gold} stroke={C.bg} strokeWidth={6} paintOrder="stroke">c</text>
    <text x={dx + 28} y={dy + 40} fill={C.gold} stroke={C.bg} strokeWidth={6} paintOrder="stroke">d</text>
  </g>;
};
export const S0301: React.FC = () => {
  const S = useS();
  const r = HALF * S.ease('close', 70, 10);
  const cd = S.lin('cross', 12);
  return (
    <>
      <H at={0}>Pens around each group</H>
      <EarTags lit={[1, 0, 0]} />
      <Svg>
        <Grass />
        <PensPic id="p31" p0={S.lin('pens', 70, 10)} r={r} cd={cd} fence={S.ease('cross', 20, 14)} ticks={S.ease('blend', 20)} />
        <Pts P={FIELD} Y={FIELD_Y} />
        <CDLabels o={cd} />
      </Svg>
      <In at="pens" d={30} x={880} y={250} w={940}>
        <T s={36} w={700}>the smallest straight-sided pen round each group</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 8}}>its name: the <span style={{color: G.wood, fontWeight: 700}}>convex hull</span></T>
      </In>
      <In at="close" x={880} y={430} w={940}>
        <T s={34} w={700}>grow both hedges at the same speed</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 8}}>they first touch halfway between the closest points</T>
      </In>
      <In at="cross" x={880} y={590} w={940}>
        <T s={34} w={700}>the line: at right angles to <i style={{fontFamily: MATH, color: C.gold}}>c</i>–<i style={{fontFamily: MATH, color: C.gold}}>d</i>, through the middle</T>
        <T s={32} w={600} style={{marginTop: 10}}>distance <span style={{color: C.gold, fontFamily: MONO}}>{V.field.gap.toFixed(2)}</span></T>
      </In>
      <In at="blend" x={880} y={760} w={940}>
        <T s={32} w={600}><i style={{fontFamily: MATH, color: C.gold}}>c</i>: a blend of two circles · <i style={{fontFamily: MATH, color: C.gold}}>d</i>: one square</T>
      </In>
    </>
  );
};

// ================================================================ S0302 One question, two sides
const ALPHA = V.field.alpha as Record<string, number>;
export const S0302: React.FC = () => {
  const S = useS();
  const slideIn = S.ease('lay', 40, 8);
  const lit = S.ease('dual', 14);
  const wt = S.ease('wts', 16);
  const zeroFade = S.lin('wts', 20, 40);
  const shift = (1 - slideIn) * 1100;
  return (
    <>
      <H at={0}>One question, two sides</H>
      <EarTags lit={[1, lit, 0]} />
      <Svg>
        <Grass />
        <PensPic id="p32" cd={1} fence={1} ticks={1} />
        <Pts P={FIELD} Y={FIELD_Y} />
        <CDLabels o={1} />
        {/* the strip picture as a translucent sheet */}
        {slideIn > 0 ? <g transform={`translate(${shift},0)`} opacity={0.62 * Math.min(1, slideIn * 2)}>
          <rect x={FM.x} y={FM.y} width={FM.s} height={FM.s} rx={26} fill={rgba('#d8f0ff', 0.08)} stroke={rgba('#d8f0ff', 0.6)} strokeWidth={3} />
          <Strip w={W} b={B} id="mow32" />
          <Rings />
        </g> : null}
        {wt > 0 ? FIELD.map((p, i) => {
          const a = ALPHA[String(i)];
          const [x, y] = px(FM, p);
          const o = a ? wt : wt * (1 - zeroFade);
          if (o <= 0.01) return null;
          return <g key={i} opacity={o}>
            <line x1={x} y1={y + 14} x2={x} y2={y + 30} stroke={a ? C.gold : C.dim} strokeWidth={2} />
            <rect x={x - (a ? 44 : 18)} y={y + 30} width={a ? 88 : 36} height={34} rx={7} fill={a ? C.gold : rgba(C.bg, 0.8)} stroke={a ? C.gold : C.dim} strokeWidth={2} />
            <text x={x} y={y + 56} textAnchor="middle" fill={a ? '#1c1606' : C.dim} fontFamily={MONO} fontWeight={700} fontSize={24}>{a ? a.toFixed(3) : '0'}</text>
          </g>;
        }) : null}
      </Svg>
      <In at="lay" d={40} x={880} y={250} w={940}>
        <T s={36} w={700}>the same line, from the same three points</T>
        <T s={32} w={500} c={C.dim} style={{marginTop: 8}}>distance between the pens = width of the strip = <span style={{color: C.gold, fontFamily: MONO}}>{V.field.width.toFixed(2)}</span></T>
      </In>
      <In at="dual" x={880} y={440} w={940}>
        <T s={40} w={800} c={C.gold}>duality</T>
        <T s={32} w={500} style={{marginTop: 6}}>one problem, asked from two sides, with one answer</T>
      </In>
      <In at="wts" x={880} y={610} w={940}>
        <T s={32} w={600}>each point gets a weight; only the support vectors' are above zero</T>
        <T s={30} w={500} c={C.dim} mono style={{marginTop: 10}}>0.170 + 0.163 (circles) · 0.333 (square)</T>
      </In>
      <In at="simple" x={880} y={790} w={940}><T s={32} w={600}>the pen version has simpler rules: it stretches furthest</T></In>
    </>
  );
};

// ================================================================ S0303 One bottom
const BOWL = {x: 450, y: 570, rx: 320, ry: 285, rot: -18, n: 9};
const pools = [{x: 0.24, y: 0.33, r: 0.15}, {x: 0.63, y: 0.68, r: 0.13}, {x: 0.8, y: 0.26, r: 0.1}];
export const S0303: React.FC = () => {
  const S = useS();
  const show = S.ease('bowl', 24);
  const fill = S.ease('one', 90, 6);
  const inset = S.ease('nn', 20);
  const pourIn = S.ease('nn', 70, 16);
  const IW = 820, IH = 350;
  return (
    <>
      <H at={0}>One bottom</H>
      <EarTags lit={[1, 1, 0]} />
      <Svg style={{opacity: show}}>
        <defs>
          <radialGradient id="water"><stop offset="0" stopColor="#2f6fa3" /><stop offset="1" stopColor={G.water} /></radialGradient>
        </defs>
        <g transform={`translate(${BOWL.x},${BOWL.y}) rotate(${BOWL.rot})`}>
          <ellipse cx={0} cy={0} rx={BOWL.rx + 40} ry={BOWL.ry + 40} fill={G.grassDark} />
          {/* the water: one pool, filling the lowest ring first, then the next */}
          {fill > 0 ? <ellipse cx={0} cy={0} rx={BOWL.rx * fill} ry={BOWL.ry * fill} fill="url(#water)" opacity={0.92} stroke={G.waterEdge} strokeWidth={3} /> : null}
          {Array.from({length: BOWL.n}, (_, k) => {
            const f = (k + 1) / BOWL.n;
            return <ellipse key={k} cx={0} cy={0} rx={BOWL.rx * f} ry={BOWL.ry * f} fill="none" stroke={rgba('#e8f4d0', fill >= f - 0.02 ? 0.85 : 0.5)} strokeWidth={k === BOWL.n - 1 ? 3 : 2} opacity={S.lin('bowl', 8, k * 3)} />;
          })}
          <circle cx={0} cy={0} r={7} fill={C.gold} opacity={S.lin('one', 10)} />
        </g>
        <text x={BOWL.x} y={BOWL.y + BOWL.ry + 76} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>cost over two of the weights, seen from above</text>
      </Svg>
      <In at="one" d={20} x={1000} y={230} w={820}>
        <T s={38} w={800}>one lowest point; no false dips</T>
        <T s={30} w={500} c={C.dim} style={{marginTop: 8}}>any method that finds a bottom has found the best answer</T>
      </In>
      {inset > 0 ? <div style={{position: 'absolute', left: 1000, top: 420, width: IW, height: IH + 60, opacity: inset}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: IW, height: IH, outline: `2px solid ${C.line}`}}>
          <Fx w={IW} h={IH} effects={[contourLines({lineColor: '#d8e8c8', lineWidth: 1.8, spacing: 26, scale: 210, complexity: 0.6, smoothness: 0.6, seed: 11, opacity: 0.75} as any)]}>
            <div style={{position: 'absolute', inset: 0, background: G.grassDark}} />
          </Fx>
          <svg width={IW} height={IH} style={{position: 'absolute', left: 0, top: 0}}>
            {pools.map((p, k) => {
              const t = clamp01(pourIn * 1.3 - k * 0.15);
              return t > 0 ? <ellipse key={k} cx={p.x * IW} cy={p.y * IH} rx={p.r * IW * t} ry={p.r * IW * 0.7 * t} fill={rgba(G.water, 0.85)} stroke={G.waterEdge} strokeWidth={3} /> : null;
            })}
          </svg>
        </div>
        <Lab x={0} y={IH + 14} s={26} c={C.dim} wt={600}>neural network training, for contrast: three pools, three answers</Lab>
      </div> : null}
      <In at="ready" x={1000} y={850} w={820}><T s={30} w={600} c={C.text}>studied for decades: good solvers ready to use</T></In>
    </>
  );
};
void FONT; void path; void Lab;
