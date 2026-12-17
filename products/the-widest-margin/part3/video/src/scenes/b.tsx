// Chapters 2 and 3: ranking; outliers.
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {starburst} from '@remotion/effects/starburst';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Box, m} from '../lib';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, Recipe, RCARD, Mark, Pt, Grid, toS, contourSegs, segsPath, RANK, RDIFF, RSCORE, PAUSE8, P8, CLOUD, PAUSE9, P9} from './_shared';

const sup = (b: string, s: string) => <span>{b}<sup style={{fontSize: '0.62em'}}>{s}</sup></span>;

// ---------------------------------------------------------------- S0201 Pairs as examples (xyTranslate: each pair's layer slides so v lands on the origin)
const PLR = {cx: 330, cy: 800, k: 160};
const FXR = {x: 150, y: 270, w: 780, h: 750};
const PAIR_C = [C.blue, C.green, C.teal];
export const S0201: React.FC = () => {
  const S = useS();
  const mp = toS(PLR);
  const items = Object.entries(RANK.items) as [string, number[]][];
  const shift = S.ease('diff', 40);
  const base = S.lin('pairs', 12) * (1 - 0.85 * shift);
  const road = S.ease('diff', 24, 44);
  // the road z1 + z2 = 0 and the margin z1 + z2 = 1, clipped to the plane's box
  const seg = (c: number) => { const x0 = Math.max(-1, c - 3.1), x1 = Math.min(3.3, c + 1.3); const a = mp([x0, c - x0]), b = mp([x1, c - x1]); return {x1: a[0], y1: a[1], x2: b[0], y2: b[1]}; };
  return (
    <>
      <H color={C.blue} at="card">Pairs as examples</H>
      <Recipe {...RCARD} at="card" swap={{i: 1, to: 'slack per pair', at: 'card'}} />
      <Svg>
        <Grid pl={PLR} x0={-1} x1={3.3} y0={-1.3} y1={3.1} o={0.8 * S.lin('card', 12)} />
        {S.on('diff') ? <>
          <polygon points={[mp([-1, 1]), mp([-1, 2]), mp([2.3, -1.3]), mp([1.3, -1.3])].map(p => p.join(',')).join(' ')} fill={rgba(C.gold, 0.1 * road)} />
          <line {...seg(0)} stroke={P.road} strokeWidth={5} opacity={road} />
          <line {...seg(1)} stroke={P.margin} strokeWidth={3} strokeDasharray="12 10" opacity={road} />
        </> : null}
        {items.map(([k, x]) => { const [a, b] = mp(x as any); return <g key={k} opacity={base}><circle cx={a} cy={b} r={13} fill={P.raw} /></g>; })}
      </Svg>
      {items.map(([k, x]) => { const [a, b] = mp(x as any); return <Txt key={k} x={a + 16} y={b - 44} c={C.text} s={26} o={base}>{k}</Txt>; })}
      {/* one layer per pair: u, v and the "before" arrow, slid by −v */}
      {RANK.pairs.map(([u, v]: [string, string], j: number) => {
        if (!S.on('pairs', 20 + j * 14)) return null;
        const [ua, ub] = mp(RANK.items[u]), [va, vb] = mp(RANK.items[v]);
        const p = S.ease('pairs', 16, 20 + j * 14);
        const dx = -PLR.k * RANK.items[v][0] * shift, dy = PLR.k * RANK.items[v][1] * shift;
        const L = Math.hypot(va - ua, vb - ub), ux = (va - ua) / L, uy = (vb - ub) / L;
        const ex = ua + (va - ua) * p - ux * 18, ey = ub + (vb - ub) * p - uy * 18;
        return (
          <Fx key={j} x={FXR.x} y={FXR.y} w={FXR.w} h={FXR.h} effects={[xyTranslate({x: dx, y: dy})]}>
            <svg width={FXR.w} height={FXR.h} style={{position: 'absolute', left: 0, top: 0}}>
              <g transform={`translate(${-FXR.x} ${-FXR.y})`}>
                <line x1={ua + ux * 18} y1={ub + uy * 18} x2={ex} y2={ey} stroke={PAIR_C[j]} strokeWidth={4} strokeDasharray={shift > 0 ? '8 7' : undefined} opacity={1 - 0.5 * shift} />
                <polygon points={`${ex + ux * 16},${ey + uy * 16} ${ex - uy * 9},${ey + ux * 9} ${ex + uy * 9},${ey - ux * 9}`} fill={PAIR_C[j]} opacity={p * (1 - 0.5 * shift)} />
                <circle cx={ua} cy={ub} r={14} fill={PAIR_C[j]} />
                <circle cx={va} cy={vb} r={9} fill="none" stroke={PAIR_C[j]} strokeWidth={3} opacity={1 - shift} />
              </g>
            </svg>
          </Fx>
        );
      })}
      <Svg>
        {RDIFF.map((z: number[], j: number) => { const [a, b] = mp(z as any); return <Mark key={j} x={a} y={b} kind={RSCORE[j] < 1 ? 'edge' : 'in'} p={S.sp('sv', 4)} r={24} />; })}
        {S.on('diff') ? <circle cx={PLR.cx} cy={PLR.cy} r={7} fill={C.text} opacity={shift} /> : null}
      </Svg>
      {RANK.pairs.map(([u, v]: [string, string], j: number) => {
        const [ua, ub] = mp(RANK.items[u]);
        const [za, zb] = mp(RDIFF[j]);
        return <React.Fragment key={j}>
          <Lbl at="pairs" d={30 + j * 14} x={ua + 18} y={ub + 10} c={PAIR_C[j]} s={22} o={1 - S.lin('diff', 10)}>{`${u} before ${v}`}</Lbl>
          <Lbl at="diff" d={44} x={j === 0 ? za - 120 : j === 2 ? za + 124 : za + 26} y={zb - 16} c={PAIR_C[j]} s={23} mono>{`${u} − ${v}`}</Lbl>
          <Lbl at="sv" d={8} x={j === 0 ? za - 80 : j === 2 ? za + 124 : za + 26} y={j === 0 ? zb - 70 : zb + 14} c={RSCORE[j] < 1 ? C.text : C.green} s={21} mono>{RSCORE[j] < 1 ? `wᵀz = ${RSCORE[j].toFixed(1)}: support vector` : `wᵀz = ${RSCORE[j].toFixed(1)}: α = 0`}</Lbl>
        </React.Fragment>;
      })}
      <Lbl at="diff" d={60} x={mp([1.3, -1.3])[0] - 150} y={mp([1.3, -1.3])[1] - 36} c={P.road} s={22} mono>wᵀz = 0</Lbl>
      <Lbl at="diff" d={66} x={mp([-1, 2])[0] + 24} y={mp([-1, 2])[1] - 34} c={P.margin} s={22} mono>wᵀz = 1</Lbl>
      <Illus x={FXR.x + 470} y={FXR.y + 4} o={S.lin('card', 12)} />
      {/* the right column */}
      <Box x={1000} y={300} w={820} at="margin" c={C.gold} s={29} soft k="require a margin" pad="12px 22px">
        <span style={{fontFamily: MONO}}>w{sup('ᵀx', 'u')} ≥ w{sup('ᵀx', 'v')} + 1 − {sup('ξ', 't')}</span><br />
        <span style={{fontFamily: MONO, color: C.dim, fontSize: 25}}>min ‖w‖² / 2 + C Σ {sup('ξ', 't')}</span>
      </Box>
      <Box x={1000} y={500} w={820} at="count" c={C.slate} s={26} soft pad="12px 22px">a constraint per ordered pair: up to <span style={{fontFamily: MONO, color: C.gold}}>N²</span> of them</Box>
      <Box x={1000} y={610} w={820} at="diff" c={C.teal} s={29} soft k="classify the differences" pad="12px 22px">
        <span style={{fontFamily: MONO}}>wᵀ({sup('x', 'u')} − {sup('x', 'v')}) ≥ 1 − {sup('ξ', 't')}</span>
      </Box>
      <Box x={1000} y={780} w={820} at="sv" c={P.alpha} s={25} soft pad="12px 22px">
        satisfied: α = 0 · inside the margin or misranked: support vectors<br />
        <span style={{fontFamily: MONO, color: C.text}}>score(x) = Σ {sup('α', 't')} ({sup('x', 'u')} − {sup('x', 'v')})ᵀx</span>
      </Box>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Pause: a pair to rank (score bars rise; the shortfall fills rose)
export const S0202: React.FC = () => {
  const S = useS();
  const BX = 1180, BW = 150, GAP = 170, BASE = 930, KK = 115;
  const up = S.ease('a1', 30);
  const yOf = (v: number) => BASE - KK * v;
  const need = S.ease('a2', 20);
  return (
    <>
      <H color={C.amber} at="q">Pause: a pair to rank</H>
      <Ring x={1740} y={200} />
      <Box x={130} y={320} w={820} at="q" d={4} c={C.amber} s={36} soft pad="22px 30px">
        <div style={{fontFamily: MONO, lineHeight: 1.6}}>
          w = (1, 2)<br />{sup('x', 'u')} = (2, 1)<br />{sup('x', 'v')} = (1, 1.2)
        </div>
        <div style={{fontFamily: MONO, fontSize: 30, color: C.dim, marginTop: 12}}>w{sup('ᵀx', 'u')} ≥ w{sup('ᵀx', 'v')} + 1 − ξ</div>
        <div style={{fontSize: 28, color: C.text, marginTop: 10}}>u should rank above v. Met? Slack?</div>
      </Box>
      <Svg>
        <line x1={BX - 40} y1={BASE} x2={BX + BW * 2 + GAP + 60} y2={BASE} stroke={C.dim} strokeWidth={3} />
        {S.on('a1') ? <>
          <rect x={BX} y={yOf(P8.su * up)} width={BW} height={KK * P8.su * up} rx={8} fill={rgba(C.teal, 0.75)} />
          <rect x={BX + BW + GAP} y={yOf(P8.sv * up)} width={BW} height={KK * P8.sv * up} rx={8} fill={rgba(C.blue, 0.75)} />
        </> : null}
        {S.on('a1', 34) ? <g opacity={S.lin('a1', 12, 34)}>
          <line x1={BX + BW} y1={yOf(P8.su)} x2={BX + BW + GAP + BW + 30} y2={yOf(P8.su)} stroke={C.text} strokeWidth={2} strokeDasharray="6 6" />
          <line x1={BX + BW + GAP + BW + 20} y1={yOf(P8.su)} x2={BX + BW + GAP + BW + 20} y2={yOf(P8.sv)} stroke={C.text} strokeWidth={3} />
        </g> : null}
        {S.on('a2') ? <g>
          <line x1={BX - 30} y1={yOf(P8.sv + 1)} x2={BX + BW * 2 + GAP + 60} y2={yOf(P8.sv + 1)} stroke={P.margin} strokeWidth={3} strokeDasharray="12 10" opacity={need} />
          <rect x={BX} y={yOf(P8.su + 0.4 * need)} width={BW} height={KK * 0.4 * need} rx={4} fill={rgba(C.red, 0.75)} />
        </g> : null}
      </Svg>
      <Lbl at="a1" d={20} x={BX + BW / 2} y={yOf(P8.su) + 14} center c={C.bg} s={34} mono>4</Lbl>
      <Lbl at="a1" d={20} x={BX + BW + GAP + BW / 2} y={yOf(P8.sv) + 14} center c={C.bg} s={34} mono>3.4</Lbl>
      <Lbl at="a1" d={0} x={BX + BW / 2} y={BASE + 14} center c={C.dim} s={26} mono>wᵀxᵘ</Lbl>
      <Lbl at="a1" d={0} x={BX + BW + GAP + BW / 2} y={BASE + 14} center c={C.dim} s={26} mono>wᵀxᵛ</Lbl>
      <Lbl at="a1" d={40} x={BX + BW * 2 + GAP + 40} y={(yOf(P8.su) + yOf(P8.sv)) / 2 - 18} c={C.text} s={30} mono>0.6</Lbl>
      <Lbl at="a2" d={10} x={BX + BW * 2 + GAP + 70} y={yOf(P8.sv + 1) - 20} c={P.margin} s={24} mono>3.4 + 1</Lbl>
      <Lbl at="a2" d={16} x={BX - 210} y={yOf(P8.su + 0.2) - 20} c={P.slack} s={32} mono>ξ = 0.4</Lbl>
      <Box x={130} y={760} w={820} at="a2" d={30} c={C.gold} s={30} soft pad="14px 26px">
        <span style={{fontFamily: MONO}}>{sup('x', 'u')} − {sup('x', 'v')} = (1, −0.2)</span><br />
        <span style={{fontFamily: MONO}}>wᵀz = 0.6</span><span style={{color: C.dim}}>: inside the margin</span>
      </Box>
    </>
  );
};

// ---------------------------------------------------------------- the one-class plane (shared by S0301 and S0302)
const PLC = {cx: 760, cy: 630, k: 200};
const cm = toS(PLC);
const sv2 = (p: number[]) => cm(p as any);
const Cloud: React.FC<{o?: number; marks?: string[]; mp?: number; hide?: number}> = ({o = 1, marks, mp = 1}) => (
  <>
    {CLOUD.pts.map((p: number[], i: number) => { const [a, b] = sv2(p); return <circle key={i} cx={a} cy={b} r={10} fill={i >= 26 ? '#c7cde2' : P.grey} opacity={o} />; })}
    {marks ? CLOUD.pts.map((p: number[], i: number) => { const [a, b] = sv2(p); return <Mark key={'m' + i} x={a} y={b} kind={marks[i]} p={mp} r={17} />; }) : null}
  </>
);
const R0 = Math.sqrt(CLOUD.fit.R2) * PLC.k;
const VEIL = {x: 140, y: 250, w: 1260, h: 770};
const A0 = sv2(CLOUD.fit.a);

// ---------------------------------------------------------------- S0301 The smallest sphere (irisWipe: a lit circle closes in on the cloud)
export const S0301: React.FC = () => {
  const S = useS();
  // the iris: from beyond the frame down to R, slowing as it meets the cloud
  const ip = S.ease('small', 80, 4);
  const R = S.on('small') ? lerp(1100, R0, ip) : 0;
  const settled = S.on('small', 84);
  const mk = S.sp('small', 90);
  const strays = CLOUD.pts.map((p: number[], i: number) => i).filter((i: number) => CLOUD.fit.kind[i] === 'out');
  const svs = CLOUD.pts.map((p: number[], i: number) => i).filter((i: number) => CLOUD.fit.kind[i] !== 'in');
  const thr = S.ease('dual', 24, 6);
  return (
    <>
      <H color={C.red} at="cloud">The smallest sphere</H>
      <Recipe {...RCARD} at="card" swap={{i: 0, to: 'radius', at: 'card'}} />
      {S.on('small') ? (
        <Fx x={VEIL.x} y={VEIL.y} w={VEIL.w} h={VEIL.h} style={{opacity: 0.85 * S.lin('small', 14)}} effects={R > 0.5 ? [irisWipe({center: [(A0[0] - VEIL.x) / VEIL.w, (A0[1] - VEIL.y) / VEIL.h], points: 64, outerRadius: Math.min(2000, R), feather: 18})] : []}>
          <div style={{position: 'absolute', inset: 0, background: '#05070f'}} />
        </Fx>
      ) : null}
      <Svg>
        {S.on('small') ? <circle cx={A0[0]} cy={A0[1]} r={R} fill={rgba(C.gold, 0.06)} stroke={P.road} strokeWidth={5} /> : null}
        <g opacity={S.lin('cloud', 14)}><Cloud marks={settled ? CLOUD.fit.kind : undefined} mp={mk} /></g>
        {settled ? strays.map((i: number) => {
          const p = sv2(CLOUD.pts[i]), dx = p[0] - A0[0], dy = p[1] - A0[1], L = Math.hypot(dx, dy), q = S.ease('small', 16, 96);
          return <line key={i} x1={p[0] - (dx / L) * 18} y1={p[1] - (dy / L) * 18} x2={lerp(p[0], A0[0] + (dx / L) * R0, q)} y2={lerp(p[1], A0[1] + (dy / L) * R0, q)} stroke={P.slack} strokeWidth={6} strokeLinecap="round" />;
        }) : null}
        {S.on('dual') ? <>
          {svs.map((i: number) => { const p = sv2(CLOUD.pts[i]); return <line key={i} x1={A0[0]} y1={A0[1]} x2={lerp(A0[0], p[0], thr)} y2={lerp(A0[1], p[1], thr)} stroke={P.alpha} strokeWidth={2} opacity={0.85} />; })}
          <circle cx={A0[0]} cy={A0[1]} r={9} fill={P.alpha} />
        </> : null}
        {S.on('test') ? (() => { const p = sv2(CLOUD.pts[strays[0]]); return <line x1={A0[0]} y1={A0[1]} x2={lerp(A0[0], p[0], S.ease('test', 20))} y2={lerp(A0[1], p[1], S.ease('test', 20))} stroke={C.text} strokeWidth={3} strokeDasharray="8 8" />; })() : null}
      </Svg>
      <Lbl at="dual" d={20} x={A0[0] + 14} y={A0[1] + 10} c={P.alpha} s={26} mono>a</Lbl>
      <Lbl at="small" d={70} x={A0[0] + R0 * 0.72 + 12} y={A0[1] - R0 * 0.72 - 40} c={P.road} s={28} mono>R</Lbl>
      <Illus x={140} y={930} o={S.lin('cloud', 12)} />
      <Box x={1440} y={300} w={400} at="iris" c={C.gold} s={26} soft k="minimize" pad="12px 20px">
        <span style={{fontFamily: MONO}}>R² + C Σ ξ<sup style={{fontSize: '0.62em'}}>t</sup></span>
      </Box>
      <Box x={1440} y={430} w={400} at="small" d={60} c={C.slate} s={24} soft k="requiring" pad="12px 20px">
        <span style={{fontFamily: MONO}}>‖xᵗ − a‖² ≤ R² + ξᵗ</span>
      </Box>
      <Box x={1440} y={560} w={400} at="dual" c={P.alpha} s={24} soft k="dual" pad="12px 20px">
        <span style={{fontFamily: MONO}}>Σ αᵗ = 1,  a = Σ αᵗxᵗ</span>
        <div style={{fontSize: 22, color: C.dim, marginTop: 6, lineHeight: 1.35}}>inside: α = 0<br />on the sphere: 0 &lt; α &lt; C, sets R<br />outside: α = C, the outliers</div>
      </Box>
      <Box x={1440} y={800} w={400} at="test" c={C.red} s={24} soft k="outlier if" pad="12px 20px">
        <span style={{fontFamily: MONO}}>‖x − a‖² &gt; R²</span>
      </Box>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Beyond spheres (the circle melts into a kernel boundary; starburst on a new outlier)
const BOX: [number, number, number, number] = [-2.6, -1.95, 2.6, 1.95];
const QUAD_D = segsPath(contourSegs(CLOUD.quad.d2, CLOUD.quad.R2, BOX, 90), cm as any);
const GAUS_D = segsPath(contourSegs(CLOUD.gaus.d2, CLOUD.gaus.R2, BOX, 110), cm as any);
export const S0302: React.FC = () => {
  const S = useS();
  const kq = S.ease('kernel', 30, 20), kg = S.ease('gauss', 30);
  const stage = kg > 0 ? 2 : kq > 0 ? 1 : 0;
  const settle = stage === 0 ? 1 : clamp01((stage === 1 ? kq : kg) * 2 - 1);
  const kinds = [CLOUD.fit.kind, CLOUD.quad.kind, CLOUD.gaus.kind][stage];
  const NP = sv2(CLOUD.newPt);
  const burst = S.on('new', 60) ? S.lin('new', 8, 60) * (1 - S.lin('new', 26, 90)) : 0;
  return (
    <>
      <H color={C.red} at="kernel">Beyond spheres</H>
      <Svg>
        <circle cx={A0[0]} cy={A0[1]} r={R0} fill={rgba(C.gold, 0.06)} stroke={P.road} strokeWidth={5} opacity={1 - kq} />
        {kq > 0 ? <path d={QUAD_D} fill="none" stroke={P.road} strokeWidth={5} strokeLinecap="round" opacity={kq * (1 - kg)} /> : null}
        {kg > 0 ? <path d={GAUS_D} fill="none" stroke={P.road} strokeWidth={5} strokeLinecap="round" opacity={kg} /> : null}
        <Cloud marks={kinds} mp={settle} />
      </Svg>
      {burst > 0 ? (
        <Fx x={NP[0] - 330} y={NP[1] - 330} w={660} h={660} style={{opacity: 0.7 * burst, WebkitMaskImage: 'radial-gradient(circle, black 18%, transparent 66%)', maskImage: 'radial-gradient(circle, black 18%, transparent 66%)'}}
          effects={[starburst({rays: 22, colors: ['#ff6b7a', '#0a0f1f'], rotation: (S.f * 0.6) % 360, smoothness: 0.1})]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      <Svg>
        {S.on('new') ? <>
          <circle cx={NP[0]} cy={NP[1]} r={12} fill={S.on('new', 60) ? C.red : '#c7cde2'} opacity={S.lin('new', 10)} />
          {S.on('new', 60) ? <rect x={NP[0] - 20} y={NP[1] - 20} width={40} height={40} fill="none" stroke="#fff" strokeWidth={3.5} opacity={S.lin('new', 10, 60)} /> : null}
        </> : null}
      </Svg>
      <Lbl at="new" d={70} x={NP[0] - 300} y={NP[1] - 76} c={C.red} s={26} mono>Σ αᵗK(x, xᵗ) &lt; R_c</Lbl>
      <Illus x={140} y={930} t="illustration · data ours" />
      <Box x={1440} y={300} w={400} at="kernel" d={10} c={C.teal} s={24} soft k="polynomial, degree 2" pad="12px 20px">a quadratic surface</Box>
      <Box x={1440} y={430} w={400} at="gauss" c={C.teal} s={24} soft k="Gaussian" pad="12px 20px">a union of local spheres</Box>
      <Box x={1440} y={560} w={400} at="new" d={40} c={C.red} s={24} soft k="test" pad="12px 20px">like a density estimate with a threshold, keeping only the support vectors</Box>
      <Box x={1440} y={760} w={400} at="nu" c={C.violet} s={24} soft k="ν version" pad="12px 20px">the usual <span style={{fontFamily: MONO}}>‖w‖² / 2</span> smoothness instead</Box>
    </>
  );
};

// ---------------------------------------------------------------- S0303 Pause: inside or out?
export const S0303: React.FC = () => {
  const S = useS();
  const PL = {cx: 700, cy: 640, k: 130};
  const mp = toS(PL);
  const [ox, oy] = mp([0, 0]);
  const cols = [C.teal, C.red, C.gold];
  const words = ['inside', 'outlier', 'on the boundary'];
  const rec = S.ease('a2', 14);
  return (
    <>
      <H color={C.amber} at="q">Pause: inside or out?</H>
      <Ring x={1740} y={200} />
      <Svg>
        <Grid pl={PL} x0={-2.5} x1={2.5} y0={-2.5} y1={2.5} />
        <circle cx={ox} cy={oy} r={2 * PL.k} fill={rgba(C.gold, 0.06)} stroke={P.road} strokeWidth={5} />
        <circle cx={ox} cy={oy} r={7} fill={P.road} />
        {PAUSE9.pts.map((p: number[], i: number) => {
          const [a, b] = mp(p as any), t = S.ease('a1', 18, i * 12);
          return <g key={i}>
            {S.on('a1', i * 12) ? <line x1={ox} y1={oy} x2={lerp(ox, a, t)} y2={lerp(oy, b, t)} stroke={C.text} strokeWidth={3} /> : null}
            <circle cx={a} cy={b} r={14} fill={rec > 0 ? cols[i] : P.grey} />
          </g>;
        })}
      </Svg>
      {PAUSE9.pts.map((p: number[], i: number) => { const [a, b] = mp(p as any); return <Txt key={'c' + i} x={i === 0 ? a - 46 : a + 20} y={i === 0 ? b - 62 : b - 48} c={C.text} s={26} mono>{`(${p[0]}, ${p[1]})`}</Txt>; })}
      {PAUSE9.pts.map((p: number[], i: number) => { const [a, b] = mp(p as any); return <Lbl key={'d' + i} at="a1" d={i * 12 + 14} x={(ox + a) / 2 + (i === 2 ? 14 : 4)} y={(oy + b) / 2 + (i === 2 ? -20 : 6)} c={C.gold} s={28} mono>{String(P9[i])}</Lbl>; })}
      <Txt x={mp([-1.7, 1.75])[0] - 40} y={mp([-1.7, 1.75])[1] - 30} c={P.road} s={26} mono>R = 2</Txt>
      <In at="a1" d={40} x={1260} y={330}><Chip color={C.gold} size={32} mono>R² = 4</Chip></In>
      {PAUSE9.pts.map((p: number[], i: number) => (
        <Lbl key={'w' + i} at="a2" d={i * 12} x={1260} y={470 + i * 100} c={cols[i]} s={34} mono>{`(${p[0]}, ${p[1]})  ${P9[i]} ${['<', '>', '='][i]} 4  ${words[i]}`}</Lbl>
      ))}
    </>
  );
};
