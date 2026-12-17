// Chapter 6: Curves from straight lines (S0601, S0602, S0603, S0604, S0605).
import React from 'react';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Ring, interpolate, CL} from '../kit';
import {Fx, Lab, Illus, Grass, Pts, Dot, Fence, EarTags, px, unitPx, lerp, clamp01} from '../motifs';
import type {Map} from '../motifs';
import {G, MATH} from '../palette';
import {V, fmtInt} from '../values';
import type {Pt} from '../values';

// ================================================================ S0601 A ring
const RM: Map = {x: 100, y: 226, s: 700, u0: -3, v0: -3, span: 6};
const RP = V.ring.pts, RY = V.ring.y;
const feats = (p: Pt) => [p[0], p[1], p[0] * p[1], p[0] * p[0], p[1] * p[1]];
const TRIES = ['a', 'b', 'c'] as const;
const BAR = 7;                // px per unit in the little gauges
export const S0601: React.FC = () => {
  const S = useS();
  const tryT = S.f - S.at('fail');
  const ti = S.on('fail') && !S.on('five') ? Math.min(3, Math.floor(tryT / 36)) : -1;
  const tr = ti >= 0 && ti < 3 ? V.ring.tries[TRIES[ti]] : null;
  const wrong = (i: number) => tr ? RY[i] * (tr.w[0] * RP[i][0] + tr.w[1] * RP[i][1] - tr.b) <= 0 : false;
  const gauges = S.ease('five', 20, 30);
  const sten = S.lin('stencil', 40);            // the stencil sweeps left to right
  const stack = S.ease('stencil', 20, 44);
  const sort = S.ease('cut', 40);
  const lift = S.lin('cut', 12, 40);
  const circ = S.ease('cut', 30, 56);
  const [ox, oy] = px(RM, [0, 0]);
  const U = unitPx(RM);
  // the sorted bar chart on the right
  const order = RP.map((_, i) => i).sort((a, b) => V.ring.heights[b] - V.ring.heights[a]);
  const CH = {x: 930, y: 860, w: 880, k: 62};
  const slot = (i: number) => CH.x + 20 + order.indexOf(i) * (CH.w - 40) / RP.length;
  return (
    <>
      <H at={0}>A ring</H>
      <EarTags lit={[1, 1, 0]} />
      <Svg>
        <Grass m={RM} id="ringclip" />
        {tr ? <Fence m={RM} n={tr.w as Pt} c={tr.b} /> : null}
        {circ > 0 ? <circle cx={ox} cy={oy} r={V.ring.radius * U * circ} fill="none" stroke={G.fence} strokeWidth={7} /> : null}
        <Pts m={RM} P={RP} Y={RY} fill={i => wrong(i) ? C.red : undefined} />
        {gauges > 0 ? RP.map((p, i) => {
          const [x0, y0] = px(RM, p);
          const f = feats(p);
          const gx = x0 + 18, gy = y0 - 6;
          const covered = clamp01(sten * 1.6 - (x0 - RM.x) / RM.s * 0.6);
          const tx = lerp(gx, slot(i), sort), ty = lerp(gy, CH.y, sort);
          const h2 = (f[3] + f[4]) * BAR * lerp(1, CH.k / BAR, sort);
          return <g key={i} opacity={gauges}>
            {stack < 1 ? <g opacity={1 - stack}>
              <rect x={gx - 2} y={gy - 36} width={5 * 7 + 4} height={56} rx={3} fill={rgba(C.bg, 0.8)} />
              {f.map((v, k) => <rect key={k} x={gx + k * 7} y={v >= 0 ? gy - 2 - v * BAR * 0.6 : gy - 2} width={5} height={Math.max(1, Math.abs(v) * BAR * 0.6)} fill={k >= 3 ? C.gold : C.slate} />)}
              {covered > 0 ? <rect x={gx - 3} y={gy - 37} width={3 * 7 + 1} height={58} rx={2} fill="#3a3226" stroke={C.brass} strokeWidth={1.5} opacity={covered * (1 - lift)} /> : null}
            </g> : null}
            {stack > 0 ? <g opacity={stack}>
              <rect x={tx} y={ty - h2} width={lerp(10, 26, sort)} height={Math.max(1, h2 * stack)} transform={`translate(0,${h2 * (1 - stack)})`} fill={RY[i] > 0 ? G.circle : '#cfd3d6'} stroke={C.bg} strokeWidth={1} />
            </g> : null}
          </g>;
        }) : null}
        {sort > 0 ? <g opacity={sort}>
          <line x1={CH.x} y1={CH.y} x2={CH.x + CH.w} y2={CH.y} stroke={C.line} strokeWidth={3} />
          <line x1={CH.x} y1={CH.y - V.ring.cut * CH.k} x2={CH.x + CH.w} y2={CH.y - V.ring.cut * CH.k} stroke={G.fence} strokeWidth={4} strokeDasharray="12 8" />
          <text x={CH.x + CH.w} y={CH.y - V.ring.cut * CH.k - 12} textAnchor="end" fill={G.fence} fontFamily={MONO} fontWeight={700} fontSize={26}>cut {V.ring.cut.toFixed(2)}</text>
          <text x={CH.x + 20} y={CH.y - 4.84 * CH.k - 12} fill={G.circle} fontFamily={MONO} fontWeight={700} fontSize={26}>4.84 on the ring</text>
          <text x={CH.x + CH.w - 20} y={CH.y - 0.64 * CH.k - 14} textAnchor="end" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24}>≤ 0.64 in the core</text>
        </g> : null}
      </Svg>
      <Illus x={RM.x + 16} y={RM.y + 16} o={S.lin('ring', 10, 10)} />
      {tr ? <Lab x={RM.x + RM.s - 180} y={RM.y + 20} s={30} c={C.text} mono style={{background: rgba(C.bg, 0.8), padding: '2px 10px', borderRadius: 8}}>{Math.round(tr.acc * 1000) / 10}% right</Lab> : null}
      <In at="fail" d={108} out="five" x={930} y={250} w={880}><T s={34} w={700}>best straight line: <span style={{color: C.red, fontFamily: MONO}}>{(V.ring.best.acc * 100).toFixed(1)}%</span></T><T s={28} w={500} c={C.dim} style={{marginTop: 6}}>everything on one side</T></In>
      <In at="five" d={8} out="cut" x={930} y={250} w={880}>
        <div style={{fontFamily: MATH, fontSize: 46, color: C.text}}>[<i>r</i>, <i>s</i>, <i>rs</i>, <i>r</i>², <i>s</i>²]</div>
        <T s={28} w={500} c={C.dim} style={{marginTop: 8}}>five new measurements from the old two</T>
      </In>
      <In at="stencil" x={930} y={400} w={880}>
        <div style={{fontFamily: MATH, fontSize: 40, color: C.text}}><i>w</i> = (0, 0, 0, 1, 1), <i>b</i> = 2.25</div>
      </In>
      <In at="cut" d={56} x={930} y={250} w={880}>
        <div style={{fontFamily: MATH, fontSize: 40, color: C.text}}><i>r</i>² + <i>s</i>² = 2.25</div>
        <T s={30} w={600} c={G.fence} style={{marginTop: 6}}>a circle of radius 1.5</T>
      </In>
    </>
  );
};

// ================================================================ S0602 Two problems
export const S0602: React.FC = () => {
  const S = useS();
  const unroll = S.ease('img', 90, 30);
  const G0 = {x: 120, y: 560, s: 256};
  const x0 = G0.x + G0.s + 20;
  const cw = lerp(16, 1.2, unroll);
  const xEnd = lerp(x0 + 16, 2100, unroll);
  const n = Math.min(1500, Math.floor((xEnd - x0) / cw));
  const count = interpolate(S.f, [S.at('count'), S.at('count') + 40], [256, V.count], CL);
  return (
    <>
      <H at={0}>Two problems</H>
      <EarTags lit={[1, 1, 0]} wink={S.lin('over', 24, 30)} />
      <In at="over" x={100} y={260} w={1100}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <T s={42} w={800}>1 · overfitting</T>
          <svg width={50} height={50} style={{opacity: S.lin('over', 10, 50)}}><path d="M8,26 L20,38 L44,10" fill="none" stroke={C.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg>
          <T s={32} w={500} c={C.dim}>handled by the margin</T>
        </div>
      </In>
      <In at="img" x={100} y={380} w={1100}><T s={42} w={800}>2 · cost</T></In>
      {S.on('img') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden', opacity: S.lin('img', 12)}}>
        <svg width={1920} height={1080}>
          {Array.from({length: 256}, (_, k) => {
            const r = Math.floor(k / 16), c = k % 16;
            const v = 0.25 + 0.6 * Math.abs(Math.sin(r * 0.7 + c * 0.45) * Math.cos(c * 0.3 - r * 0.2));
            return <rect key={k} x={G0.x + c * 16} y={G0.y + r * 16} width={15} height={15} fill={`rgb(${Math.round(v * 220)},${Math.round(v * 225)},${Math.round(v * 220)})`} />;
          })}
          <text x={G0.x} y={G0.y + G0.s + 40} fill={C.dim} fontFamily={MONO} fontSize={26}>16 × 16 = 256 values</text>
          {Array.from({length: n}, (_, k) => (
            <rect key={k} x={x0 + k * cw} y={G0.y + G0.s / 2 - cw / 2} width={Math.max(0.6, cw * 0.86)} height={Math.max(1.4, cw)} fill={k % 2 ? C.slate : C.dim} />
          ))}
        </svg>
      </div> : null}
      <Illus x={120} y={510} o={S.lin('img', 10, 10)} />
      <In at="count" x={900} y={440} w={920}>
        <T s={30} w={500} c={C.dim}>products of up to five of the 256 values</T>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 72, color: C.gold, marginTop: 6}}>{fmtInt(Math.round(count))}</div>
        <T s={30} w={600} style={{marginTop: 6}}>new measurements, for every single image</T>
      </In>
    </>
  );
};

// ================================================================ S0603 Only pairs
const FIVE = [0, 3, 7, 15, 18].map(i => ({p: RP[i], y: RY[i]}));
const PAIRS: [number, number][] = [];
for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) PAIRS.push([a, b]);
const big = (u: Pt, v: Pt) => feats(u).reduce((s, x, k) => s + x * feats(v)[k], 0);
export const S0603: React.FC = () => {
  const S = useS();
  const PX = (k: number) => 360 + k * 300, PY = 390;
  const step = 16;
  const t0 = S.at('pairs', 20);
  const active = Math.floor((S.f - t0) / step);
  const flake = S.ease('pairs', 30, 10);
  const ghostK = 7;                               // the pair shown again with its big-space strip
  const ghostT = S.f - S.at('kernel');
  const ghost = S.on('kernel') ? clamp01(ghostT / 10) * (ghostT < 70 ? 1 : 0) : 0;
  const lit = S.ease('tag', 14);
  return (
    <>
      <H at={0}>Only pairs</H>
      <EarTags lit={[1, 1, lit]} />
      <Svg>
        {FIVE.map((q, k) => {
          let dx = 0;
          PAIRS.forEach(([a, b], j) => {
            const lt = (S.f - t0 - j * step) / step;
            if (lt > 0 && lt < 1 && (a === k || b === k)) { const lean = Math.sin(lt * Math.PI) * (PX(b) - PX(a)) * 0.32; dx = a === k ? lean : -lean; }
          });
          const dim = S.on('tag') ? 0.5 : 1;
          return <g key={k} opacity={dim}>
            <Dot m={{x: PX(k) - 50, y: PY - 50, s: 100, u0: 0, v0: 0, span: 1}} p={[0.5, 0.5]} y={q.y} r={22} dx={dx} />
            <text x={PX(k)} y={PY + 60 + flake * 120} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24} opacity={1 - flake}>({q.p[0].toFixed(1)}, {q.p[1].toFixed(1)})</text>
          </g>;
        })}
        {ghost > 0 ? <g opacity={ghost * (0.5 + 0.5 * Math.abs(Math.sin(ghostT / 3)))}>
          {Array.from({length: 30}, (_, k) => <rect key={k} x={PX(2) - 90 + k * 16} y={PY - 110} width={16} height={16} fill={rgba(C.slate, 0.6)} />)}
          <line x1={PX(2) - 100} y1={PY - 120} x2={PX(3) + 100} y2={PY - 84} stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={clamp01((ghostT - 20) / 8)} />
        </g> : null}
        {PAIRS.map(([a, b], j) => {
          const lt = (S.f - t0 - j * step) / step;
          if (lt < 0.5) return null;
          const drop = clamp01((lt - 0.5) / 1.2);
          const sx = (PX(a) + PX(b)) / 2, sy = PY;
          const tx = 200 + j * 156, ty = 640;
          const e = 1 - Math.pow(1 - drop, 3);
          const x = lerp(sx, tx, e), y = lerp(sy, ty, e);
          const hl = j === ghostK && ghost > 0;
          return <g key={j}>
            <rect x={x - 66} y={y - 30} width={132} height={60} rx={12} fill={hl ? rgba(C.gold, 0.3) : C.panel2} stroke={C.gold} strokeWidth={hl ? 4 : 2} />
            <text x={x} y={y + 11} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28}>{big(FIVE[a].p, FIVE[b].p).toFixed(2)}</text>
          </g>;
        })}
        {void active}
      </Svg>
      <Illus x={200} y={250} o={S.lin('pairs', 10)} />
      <Lab x={200} y={700} s={26} c={C.dim} o={S.lin('pairs', 10, 60)}>one number per pair: their dot product in the big space</Lab>
      <In at="pairs" d={40} x={200} y={770} w={1500}>
        <div style={{fontFamily: MATH, fontSize: 40, color: C.text}}>the points appear only in pairs: <i>x</i><sub>i</sub> · <i>x</i><sub>j</sub></div>
      </In>
      <In at="kernel" d={30} x={200} y={850} w={1600}>
        <div style={{fontFamily: MATH, fontSize: 36, color: C.text}}>kernel: <i>K</i>(<i>u</i>, <i>v</i>) = the big space's dot product, from <i>u</i> and <i>v</i> alone</div>
      </In>
    </>
  );
};

// ================================================================ S0604 Which table is bigger? (pause)
export const S0604: React.FC = () => {
  const S = useS();
  const small = S.ease('small', 20);
  const grow = S.lin('big', 70);
  const sideBig = 140 * Math.pow(30, grow);
  const cnt = Math.pow(10, lerp(4, 12, S.ease('big', 70)));
  return (
    <>
      <H at={0}>Which table is bigger?</H>
      <EarTags lit={[1, 1, 1]} />
      <In at="q" x={100} y={240} w={1700}>
        <T s={34} w={600} c={C.dim}>training needs a similarity for every pair of points</T>
        <T s={40} w={700} style={{marginTop: 16}}>A · 100 points, a million measurements each</T>
        <T s={40} w={700} style={{marginTop: 8}}>B · a million points, 100 measurements each</T>
      </In>
      <Ring x={1500} y={640} />
      {small > 0 ? <div style={{position: 'absolute', left: 120, top: 520, opacity: small}}>
        <svg width={760} height={160}>
          <defs><pattern id="cells" width={7} height={7} patternUnits="userSpaceOnUse"><rect width={6} height={6} fill={rgba(C.teal, 0.55)} /></pattern></defs>
          <rect x={0} y={0} width={140} height={140} fill="url(#cells)" stroke={C.teal} strokeWidth={2} />
          {Array.from({length: 20}, (_, k) => <rect key={k} x={146} y={k * 7} width={600} height={4} fill={rgba(C.dim, 0.18)} />)}
          <text x={170} y={80} fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600}>a million measurements each: never used</text>
        </svg>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.teal, marginTop: 10}}>100² = 10,000</div>
      </div> : null}
      {S.on('big') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden', pointerEvents: 'none'}}>
        <div style={{position: 'absolute', left: 900, top: 520, width: sideBig, height: sideBig, background: rgba(C.amber, 0.28), border: `3px solid ${C.amber}`, backgroundImage: `linear-gradient(${rgba(C.amber, 0.25)} 1px, transparent 1px), linear-gradient(90deg, ${rgba(C.amber, 0.25)} 1px, transparent 1px)`, backgroundSize: '7px 7px'}} />
      </div> : null}
      <In at="big" x={900} y={440} w={1000}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.amber, background: rgba(C.bg, 0.8), padding: '4px 12px', borderRadius: 10, display: 'inline-block'}}>{S.on('big', 70) ? '1,000,000² = 1,000,000,000,000' : `${fmtInt(Math.round(cnt / 1e6) * 1e6)} entries…`}</div>
      </In>
      <In at="big" d={70} x={100} y={800} w={760}>
        <T s={32} w={700} style={{background: rgba(C.bg, 0.85), padding: '6px 12px', borderRadius: 10}}>the number of examples matters, not of measurements</T>
      </In>
    </>
  );
};

// ================================================================ S0605 The menu of kernels
const FXB = {x: 1000, y: 230, w: 820, h: 640};
export const S0605: React.FC = () => {
  const S = useS();
  const heat = S.ease('rbf', 24);
  const sg = S.on('sigma') ? 1 - 0.5 * Math.sin(Math.PI * S.lin('sigma', 60)) : 1;
  const sigma = 120 * sg;
  const cx = 300, cy = FXB.h / 2;
  const stops = Array.from({length: 21}, (_, k) => {
    const r = k * 0.25;                            // in sigmas
    const v = Math.round(255 * Math.exp(-r * r / 2));
    return `rgb(${v},${v},${v}) ${(r * sigma).toFixed(1)}px`;
  }).join(', ');
  const menu = [
    {n: 'polynomial', f: <>(<i>u</i>·<i>v</i> + 1)<sup><i>d</i></sup></>, at: 'menu'},
    {n: 'radial basis function', f: <>exp(−‖<i>u</i> − <i>v</i>‖² / 2σ²)</>, at: 'rbf'},
    {n: 'sigmoid', f: <>sigmoid(η(<i>u</i>·<i>v</i>) + <i>c</i>)</>, at: 'sigma'},
  ];
  return (
    <>
      <H at={0}>The menu of kernels</H>
      <EarTags lit={[1, 1, 1]} />
      {menu.map((m, i) => (
        <In key={i} at={m.at} d={i === 2 ? 50 : 0} x={100} y={260 + i * 170} w={840}>
          <div style={{borderLeft: `6px solid ${i === 1 && heat > 0 ? C.amber : C.line}`, paddingLeft: 22}}>
            <T s={30} w={700} c={C.dim}>{m.n}</T>
            <div style={{fontFamily: MATH, fontSize: 44, color: C.text, marginTop: 4}}>{m.f}{i === 2 && S.on('test') ? <sup style={{color: C.amber, fontFamily: FONT, fontSize: 30, marginLeft: 6}}>*</sup> : null}</div>
            {i === 2 ? <div style={{fontFamily: FONT, fontSize: 26, color: C.amber, fontWeight: 600, marginTop: 4, opacity: S.lin('test', 12, 20)}}>* valid only for some η, c</div> : null}
          </div>
        </In>
      ))}
      <In at="test" x={100} y={800} w={860}><T s={30} w={600}>only similarities that are a dot product somewhere qualify</T></In>
      {heat > 0 ? <div style={{position: 'absolute', left: FXB.x, top: FXB.y, width: FXB.w, height: FXB.h, opacity: heat}}>
        <Fx w={FXB.w} h={FXB.h} effects={[thermalVision({amount: 1, palette: ['#0b1030', '#173a8c', '#3a7bd5', '#b8322b', '#f08a3c', '#ffe3b0', '#ffffff']})]}>
          <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${cx}px ${cy}px, ${stops})`}} />
        </Fx>
        <svg width={FXB.w} height={FXB.h} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={cx} y1={cy} x2={cx + 3 * sigma + 30} y2={cy} stroke="#ffffff" strokeWidth={3} strokeDasharray="4 6" />
          {V.rbf.map((v, k) => {
            const x = cx + k * sigma;
            return <g key={k}>
              <circle cx={x} cy={cy} r={8} fill="#ffffff" stroke="#000" strokeWidth={2} />
              <text x={x} y={cy - 22} textAnchor="middle" fill="#ffffff" stroke="#000" strokeWidth={5} paintOrder="stroke" fontFamily={MONO} fontWeight={700} fontSize={28}>{v}</text>
              <text x={x} y={cy + 44} textAnchor="middle" fill="#ffffff" stroke="#000" strokeWidth={5} paintOrder="stroke" fontFamily={MONO} fontWeight={600} fontSize={22}>{k}σ</text>
            </g>;
          })}
        </svg>
      </div> : null}
      <Lab x={FXB.x} y={FXB.y + FXB.h + 14} s={26} c={C.dim} wt={600} o={heat}>similarity to one point: 1 when identical, fading with distance</Lab>
    </>
  );
};
void G;
