// Scenes for section 1: Isomap
import React from 'react';
import {waves} from '@remotion/effects/waves';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {DATA, SPX, ARC, N, toS, hue, lerp, clamp01, smooth, Lbl, RankTag, SpDots, SpEdges, SpPath, STRIPS, RANK, stripXY, Strip, StripPaper, range, atArc, dist, geodesic, Sb, Sp, V2, Pl} from '../motifs';

type K = string | number;

// ---------------------------------------------------------------- F03 Distance along the surface
/** The folded sheet: u along one head turn, v across people; a valley fold at u = 0.5. */
const hF = (u: number) => Math.sqrt((u - 0.5) ** 2 + 0.004) * 1.6;
const SH = (u: number, v: number): V2 => [960 + 620 * u + 160 * v, 830 - 340 * hF(u) - 200 * v];
const isoV = (v: number, u0 = 0, u1 = 1, n = 60) => range(0, n).map(k => SH(lerp(u0, u1, k / n), v));
const pd = (pts: V2[]) => pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join('');
const sheetPoly = (vmax: number, u0 = 0, u1 = 1) => pd([...isoV(0, u0, u1), ...range(0, 20).map(k => SH(u1, (vmax * k) / 20)), ...isoV(vmax, u0, u1).reverse(), ...range(0, 20).map(k => SH(u0, vmax * (1 - k / 20)))]) + 'Z';
const SURF: {u: number; v: number; off: number}[] = range(0, 29).map(k => ({u: ((k * 0.618) % 1) * 0.9 + 0.05, v: ((k * 0.377) % 1) * 0.85 + 0.08, off: k % 6 === 5 ? (k % 12 === 5 ? -46 : 52) : 0}));

const Face: React.FC<{s: number; grid?: number}> = ({s, grid = 0}) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{display: 'block'}}>
    <rect x={1} y={1} width={98} height={98} rx={3} fill={rgba(C.paper, 0.14)} stroke={rgba(C.paper, 0.6)} strokeWidth={1.2} />
    <ellipse cx={50} cy={50} rx={25} ry={32} fill="none" stroke={C.paper} strokeWidth={2} />
    <path d="M38,44 q4,-4 8,0 M54,44 q4,-4 8,0" fill="none" stroke={C.paper} strokeWidth={2} />
    <path d="M50,48 L47,60 L52,60" fill="none" stroke={C.paper} strokeWidth={1.6} />
    <path d="M42,68 q8,6 16,0" fill="none" stroke={C.paper} strokeWidth={2} />
    <path d="M25,48 q-5,3 0,10 M75,48 q5,3 0,10" fill="none" stroke={C.paper} strokeWidth={1.6} />
    {grid > 0 ? <g opacity={grid}>{range(1, 99).map(k => <g key={k}><line x1={k} y1={1} x2={k} y2={99} stroke={rgba(C.slate, 0.35)} strokeWidth={0.18} /><line x1={1} y1={k} x2={99} y2={k} stroke={rgba(C.slate, 0.35)} strokeWidth={0.18} /></g>)}</g> : null}
  </svg>
);

export const F03: React.FC = () => {
  const S = useS();
  const tileIn = S.sp('3.04s');
  const shrink = S.ease('6.80s', 22);
  const dot0 = SH(0, 0);
  const tileC: V2 = [130 + 150, 300 + 150];
  const tx = lerp(tileC[0], dot0[0], shrink), ty = lerp(tileC[1], dot0[1], shrink), ts = lerp(300, 0, shrink);
  const turn = S.ease('11.36s', S.at('14.16s') - S.at('11.36s'));
  const trail = isoV(0, 0, turn, 60);
  const head = SH(turn, 0);
  const dashO = S.on('16.16s') ? S.lin('16.16s', 8) * (1 - S.lin('16.16s', 10, 34)) : 0;
  // the waves: lines stacking back, one more head turn each
  const grow = S.ease('18.76s', S.at('22.00s') - S.at('18.76s'));
  const vmax = Math.max(0.02, grow);
  const effOn = S.on('18.76s') && !S.on('23.5s');
  const effO = 1 - S.lin('22.70s', 24);
  const fillO = S.lin('22.00s', 30);
  const dimOff = S.on('25.76s') ? 1 - 0.75 * S.lin('25.76s', 14) : 1;
  const A = SH(0.15, 0.5), B = SH(0.85, 0.5);
  const geo = S.ease('31.72s', 40);
  const chord = S.ease('35.60s', 14);
  const wrong = S.lin('41.40s', 10);
  const boxO = S.lin('6.80s', 14);
  return (
    <>
      <H color={C.blue}>Distance along the surface</H>
      {/* the photo */}
      {S.on('3.04s') && shrink < 1 ? (
        <div style={{position: 'absolute', left: tx - ts / 2, top: ty - ts / 2, width: ts, height: ts, opacity: Math.min(1, tileIn * 1.5) * (1 - 0.3 * shrink)}}>
          <Face s={Math.max(1, ts)} grid={S.lin('4.40s', 12)} />
        </div>
      ) : null}
      {S.on('3.04s') && !S.on('6.80s', 10) ? <Illus x={130} y={256} t="illustration" /> : null}
      <Lbl x={130} y={620} at="4.40s" out="6.80s" s={34} mono c={C.text}>100 × 100 = 10,000 pixels</Lbl>
      <Svg>
        {/* the box of 10,000 dimensions, drawn as three axes */}
        {S.on('6.80s') ? <g opacity={boxO * 0.9}>
          <line x1={900} y1={930} x2={1820} y2={930} stroke={C.slate} strokeWidth={3} />
          <line x1={900} y1={930} x2={900} y2={270} stroke={C.slate} strokeWidth={3} />
          <line x1={900} y1={930} x2={1130} y2={740} stroke={C.slate} strokeWidth={3} />
        </g> : null}
        {/* the sheet */}
        {S.on('22.00s') ? <g opacity={fillO}>
          <path d={sheetPoly(1, 0, 0.5)} fill={rgba(C.paper, 0.2)} stroke={rgba(C.paper, 0.55)} strokeWidth={2} />
          <path d={sheetPoly(1, 0.5, 1)} fill={rgba(C.paper, 0.1)} stroke={rgba(C.paper, 0.55)} strokeWidth={2} />
          <path d={pd([SH(0.5, 0), SH(0.5, 1)])} stroke={rgba(C.paper, 0.8)} strokeWidth={3} strokeDasharray="12 9" />
          {[0.25, 0.5, 0.75].map(v => <path key={v} d={pd(isoV(v))} fill="none" stroke={rgba(C.paper, 0.22)} strokeWidth={2} />)}
          {SURF.map((p, k) => { const q = SH(p.u, p.v); return <circle key={k} cx={q[0]} cy={q[1] + p.off} r={7} fill={p.off ? C.slate : rgba(C.blue, 0.85)} opacity={p.off ? dimOff : 1} />; })}
        </g> : null}
        {/* one head turning: the trail */}
        {S.on('11.36s') ? <path d={pd(trail)} fill="none" stroke={C.blue} strokeWidth={6} strokeLinecap="round" opacity={S.on('22.00s') ? 1 - 0.6 * fillO : 1} /> : null}
        {dashO > 0 ? <line x1={dot0[0]} y1={dot0[1]} x2={SH(1, 0)[0]} y2={SH(1, 0)[1]} stroke={C.slate} strokeWidth={4} strokeDasharray="12 10" opacity={dashO} /> : null}
        {S.on('6.80s', 16) && !S.on('22.00s') ? <circle cx={head[0]} cy={head[1]} r={12} fill={C.text} /> : null}
        {/* s2: two photos, the path over the fold, and the chord */}
        {S.on('s2') ? <g>
          {S.on('31.72s') ? <path d={pd(isoV(0.5, 0.15, lerp(0.15, 0.85, geo)))} fill="none" stroke={C.green} strokeWidth={7} strokeLinecap="round" /> : null}
          {S.on('35.60s') ? <line x1={A[0]} y1={A[1]} x2={lerp(A[0], B[0], chord)} y2={lerp(A[1], B[1], chord)} stroke={C.red} strokeWidth={6} strokeLinecap="round" strokeDasharray={wrong > 0 ? '14 12' : undefined} opacity={1 - 0.45 * wrong} /> : null}
          <circle cx={A[0]} cy={A[1]} r={13} fill={C.text} opacity={S.lin('s2', 10)} />
          <circle cx={B[0]} cy={B[1]} r={13} fill={C.text} opacity={S.lin('s2', 10)} />
        </g> : null}
      </Svg>
      {/* the waves: many head-turn curves sweeping out the sheet */}
      {effOn ? (
        <Fx x={0} y={0} w={1920} h={1080} style={{opacity: effO}}
          effects={[waves({colors: ['#c9ced6', '#16181d'], thickness: 4, gap: 20, amplitude: 14, wavelength: 300, angle: -8, phase: ((S.f - S.at('18.76s')) * 4) % 360, offset: 0, maskToSourceAlpha: true})]}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={sheetPoly(vmax)} fill="#1b1e24" /></svg>
        </Fx>
      ) : null}
      {/* the small tile turning beside the dot */}
      {S.on('11.36s') && !S.on('s1') ? (
        <div style={{position: 'absolute', left: 680, top: 380, width: 150, height: 150, perspective: 600, opacity: S.lin('11.36s', 8) * (1 - S.lin('16.16s', 10, 34))}}>
          <div style={{transform: `rotateY(${lerp(-70, 70, turn)}deg)`}}><Face s={150} /></div>
        </div>
      ) : null}
      {S.on('6.80s') ? <Illus x={1560} y={960} t="illustration" /> : null}
      <Lbl x={100} y={300} at="6.80s" d={10} out="s1" s={38} c={C.text}>one point</Lbl>
      <Lbl x={100} y={350} at="6.80s" d={16} out="s1" s={34} w={500} c={C.dim}>in 10,000 dimensions</Lbl>
      <Lbl x={100} y={620} at="14.16s" out="s1" s={34} c={C.blue}>one head turning:</Lbl>
      <Lbl x={100} y={666} at="14.16s" d={6} out="s1" s={34} c={C.blue}>a curve</Lbl>
      <Lbl x={100} y={740} at="16.16s" out="s1" s={28} w={500} c={C.dim}>not a straight line</Lbl>
      <Lbl x={100} y={300} at="18.76s" out="s2" s={32} w={600} c={C.paper}>each line:</Lbl>
      <Lbl x={100} y={344} at="18.76s" out="s2" s={32} w={600} c={C.paper}>one more head turning</Lbl>
      <Lbl x={100} y={460} at="24.48s" out="s2" s={54} w={800} c={C.text}>manifold</Lbl>
      <Lbl x={100} y={530} at="25.76s" out="s2" s={30} w={500} c={C.dim}>the variation lies along it</Lbl>
      <Lbl x={100} y={330} at="33.60s" s={38} c={C.green}>geodesic distance</Lbl>
      <Lbl x={100} y={380} at="33.60s" d={6} s={28} w={500} c={C.dim}>measured along the surface</Lbl>
      <Lbl x={100} y={500} at="35.60s" s={38} c={C.red}>straight-line distance</Lbl>
      <Lbl x={100} y={556} at="37.84s" s={34} mono c={C.red}>√Σ (pixel differences)<Sp>2</Sp></Lbl>
      <Lbl x={100} y={640} at="41.40s" s={30} w={600} c={C.dim}>the wrong one</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- shared: the uncoil (spiral to strip)
/** Each dot leaves the spiral in turn from the blue end and slides to its slot on the strip. */
export const uncoilXY = (i: number, P: number, a: V2, b: V2): V2 => {
  const t = smooth((P * 1.3 - ARC[i]) / 0.3);
  const cx = (a[0] + b[0]) / 2, cy = Math.min(a[1], b[1]) - 60;
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * cx + t * t * b[0], u * u * a[1] + 2 * u * t * cy + t * t * b[1]];
};

// ---------------------------------------------------------------- F04 Isomap
const PL4: Pl = {cx: 1300, cy: 512, k: 48};
const STA = {x: 300, y: 850, w: 1200};
const STEPS = ['connect near neighbours', 'shortest paths through the graph', 'multidimensional scaling'];
const nearest = (i: number, k: number) => range(0, N - 1).filter(j => j !== i).sort((a, b) => dist(SPX[i], SPX[a]) - dist(SPX[i], SPX[b])).slice(0, k);
const NN120 = nearest(120, 5);
const GRID = 40;

export const F04: React.FC = () => {
  const S = useS();
  const m = toS(PL4);
  const disc = S.lin('4.44s', S.at('7.68s') - S.at('4.44s'));
  const edgeO = (k: number, e: number[]) => (S.on('4.44s') ? clamp01((disc - Math.max(ARC[e[0]], ARC[e[1]])) * 30) : 0);
  const thread = S.lin('20.96s', S.at('25.52s') - S.at('20.96s'));
  const P = S.lin('32.56s', 90);
  const uncoil = S.on('32.56s');
  const step = S.on('s2') ? 2 : S.on('s1') ? 1 : 0;
  const tbl = S.sp('27.68s');
  const slide = S.ease('28.96s', 24);
  const G = S.on('27.68s') ? geodesic() : null;
  const gmax = 18;
  const tx = lerp(110, 470, slide), ty = 640;
  const pos = (i: number): V2 => {
    const a = m(SPX[i]);
    if (!uncoil) return a;
    return uncoilXY(i, P, a, stripXY(STRIPS.iso, STA.x, STA.y, STA.w, i));
  };
  const runO = S.on('15.56s') && !S.on('s1') ? S.lin('15.56s', 10) : 0;
  const graphO = uncoil ? 1 - S.lin('32.56s', 20) : 1;
  return (
    <>
      <H color={C.blue}>Isomap</H>
      {STEPS.map((t, k) => (
        <Lbl key={k} x={100} y={270 + k * 64} at={k === 0 ? 0 : k === 1 ? 's1' : 's2'} s={34} w={700} c={k === step ? C.text : C.dim}>
          <span style={{fontFamily: MONO, color: k === step ? C.blue : C.dim, marginRight: 18}}>{k + 1}</span>{t}
        </Lbl>
      ))}
      <Svg>
        <g opacity={graphO}>
          <SpEdges pl={PL4} edges={DATA.spEdges} c={C.slate} w={2.5} o={edgeO} />
          {runO > 0 ? <SpEdges pl={PL4} edges={DATA.spEdges.filter((e: number[]) => e[0] >= 96 && e[1] <= 112)} c={C.cyan} w={5} o={runO} /> : null}
          {S.on('10.96s') && !S.on('12.80s') ? NN120.map(j => { const a = m(SPX[120]), b = m(SPX[j]); return <line key={j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.amber} strokeWidth={4} opacity={S.lin('10.96s', 8)} />; }) : null}
          {S.on('12.80s') && !S.on('s1') ? (() => { const a = m(SPX[0]), b = m(SPX[1]); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.cyan} strokeWidth={6} />; })() : null}
        </g>
        {S.on('4.44s') && !S.on('7.68s', 10) ? (() => { const c = m(atArc(disc)); return <circle cx={c[0]} cy={c[1]} r={0.6 * PL4.k} fill={rgba(C.cyan, 0.12)} stroke={C.cyan} strokeWidth={3} />; })() : null}
        {uncoil ? <StripPaper x={STA.x} y={STA.y} w={STA.w} o={S.lin('32.56s', 20)} /> : null}
        {S.on('37.92s') ? <Strip x={STA.x} y={STA.y + 100} w={STA.w} vals={STRIPS.pca} o={0.4 * S.lin('37.92s', 12)} r={6} /> : null}
        {range(0, N - 1).map(i => { const q = pos(i); return <circle key={i} cx={q[0]} cy={q[1]} r={uncoil ? 7 : 4.5} fill={hue(ARC[i])} />; })}
        {S.on('20.96s') && !uncoil ? <SpPath pl={PL4} ids={DATA.isoPath} p={thread} c={C.green} w={6} o={graphO} /> : null}
        {S.on('16.80s', 0) && S.on('20.96s') && !uncoil ? [60, 0].map(i => { const q = m(SPX[i]); return <circle key={i} cx={q[0]} cy={q[1]} r={15} fill="none" stroke={C.text} strokeWidth={4} />; }) : null}
        {/* the table of path lengths, then MDS */}
        {G && slide < 1 ? <g transform={`translate(${tx},${ty}) scale(${0.4 + 0.6 * tbl})`} opacity={Math.min(1, tbl * 1.5) * (1 - slide * 0.6)}>
          {range(0, GRID - 1).map(r => range(0, GRID - 1).map(c => { const v = G[r * 4][c * 4]; return <rect key={r * GRID + c} x={c * 5.5} y={r * 5.5} width={5.6} height={5.6} fill={rgba(C.cyan, 0.08 + 0.85 * Math.min(1, v / gmax))} />; }))}
          <rect x={0} y={15 * 5.5} width={5.5} height={5.5} fill={C.green} />
          <rect x={0} y={0} width={220} height={220} fill="none" stroke={C.cyan} strokeWidth={2} />
        </g> : null}
      </Svg>
      <Lbl x={100} y={500} at="7.68s" out="s1" s={34} mono c={C.text}>ε = 0.6 · 317 edges</Lbl>
      <Lbl x={100} y={560} at="10.96s" out="s1" s={30} w={600} c={C.amber}>or: n nearest neighbours</Lbl>
      {S.on('12.80s') && !S.on('s1') ? (() => { const a = m(SPX[0]); return <Lbl x={a[0] - 10} y={a[1] - 62} at="12.80s" s={28} mono c={C.cyan}>0.26</Lbl>; })() : null}
      <Lbl x={100} y={620} at="15.56s" out="s1" s={30} w={600} c={C.cyan}>short hops: straight is fine</Lbl>
      <Lbl x={100} y={500} at="20.96s" out="s2" s={30} w={600} c={C.green}>a thread through the graph</Lbl>
      <Lbl x={100} y={548} at="25.52s" out="s2" s={40} mono c={C.green}>≈ 14.2</Lbl>
      <Lbl x={110} y={600} at="27.68s" out="28.96s" s={24} w={600} c={C.dim}>160 × 160 path lengths</Lbl>
      {S.on('28.96s') ? <div style={{position: 'absolute', left: 430, top: 600, width: 300, height: 180, borderRadius: 14, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.12), opacity: S.lin('28.96s', 10) * (uncoil ? 1 - 0.5 * S.lin('32.56s', 10) : 1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.slate}}>MDS</div> : null}
      <Lbl x={STA.x + STA.w + 30} y={STA.y - 40} at="32.56s" d={20} s={26} w={600} c={C.dim}>Isomap, one number</Lbl>
      <RankTag x={STA.x + STA.w + 30} y={STA.y - 2} v={RANK.iso} at="35.60s" />
      <Lbl x={STA.x + STA.w + 30} y={STA.y + 70} at="37.92s" s={26} w={600} c={C.dim} o={0.8}>principal components</Lbl>
      <RankTag x={STA.x + STA.w + 30} y={STA.y + 108} v={RANK.pca} at="37.92s" o={0.7} />
      <Lbl x={100} y={940} at="37.92s" s={30} w={700} c={C.text}>unrolled</Lbl>
      <Illus x={1560} y={300} t="one simulation" />
    </>
  );
};

// ---------------------------------------------------------------- F05 Your turn: a radius too large
const PL5: Pl = {cx: 1220, cy: 540, k: 46};
const CI = 100;
const NEXT = range(CI + 15, N - 1).sort((a, b) => dist(SPX[CI], SPX[a]) - dist(SPX[CI], SPX[b]))[0];

export const F05: React.FC = () => {
  const S = useS();
  const m = toS(PL5);
  const gapO = S.lin('1.44s', 12);
  const rad = S.on('5.36s') ? lerp(0.6, 2.2, S.ease('5.36s', S.at('6.24s') - S.at('5.36s'))) : 0.6;
  const staple = (k: number) => S.ease('14.44s', 8, k * 0.9);
  const snap = S.ease('24.29s', 14);
  const shuffle = S.ease('31.49s', 30);
  const pcaIn = S.ease('33.17s', 20);
  const a = m(SPX[CI]), b = m(SPX[NEXT]);
  const ST = {x: 100, y: 850, w: 1200};
  return (
    <>
      <H color={C.amber}>Your turn: a radius too large</H>
      <Ring x={1760} y={160} />
      <Svg>
        <SpEdges pl={PL5} edges={DATA.spEdges} c={C.slate} w={2.2} o={0.7} />
        <SpDots pl={PL5} r={4.5} />
        {S.on('1.44s') ? <g opacity={gapO}>
          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.amber} strokeWidth={4} />
          {[a, b].map((p, k) => { const dx = b[1] - a[1], dy = -(b[0] - a[0]), L = Math.hypot(dx, dy); return <line key={k} x1={p[0] - (dx / L) * 12} y1={p[1] - (dy / L) * 12} x2={p[0] + (dx / L) * 12} y2={p[1] + (dy / L) * 12} stroke={C.amber} strokeWidth={4} />; })}
        </g> : null}
        {S.on('5.36s') && !S.on('14.44s') ? <circle cx={a[0]} cy={a[1]} r={rad * PL5.k} fill={rgba(C.cyan, 0.08)} stroke={C.cyan} strokeWidth={3} strokeDasharray="10 6" /> : null}
        {S.on('14.44s') ? DATA.spShort.map((e: number[], k: number) => {
          const p = m(SPX[e[0]]), q = m(SPX[e[1]]), s = staple(k);
          if (s <= 0) return null;
          const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), nx = -dy / L * 6, ny = dx / L * 6;
          return <g key={k} opacity={s}><line x1={p[0]} y1={p[1]} x2={lerp(p[0], q[0], s)} y2={lerp(p[1], q[1], s)} stroke={C.red} strokeWidth={2.5} />
            <line x1={p[0] - nx} y1={p[1] - ny} x2={p[0] + nx} y2={p[1] + ny} stroke={C.red} strokeWidth={3} /><line x1={q[0] - nx} y1={q[1] - ny} x2={q[0] + nx} y2={q[1] + ny} stroke={C.red} strokeWidth={3} opacity={s >= 1 ? 1 : 0} /></g>;
        }) : null}
        {S.on('24.29s') ? <>
          <SpPath pl={PL5} ids={DATA.isoPath} c={C.green} w={5} o={1 - snap} />
          <SpPath pl={PL5} ids={DATA.isoPathBad} p={snap} c={C.text} w={6} />
          {[60, 0].map(i => { const q = m(SPX[i]); return <circle key={i} cx={q[0]} cy={q[1]} r={14} fill="none" stroke={C.text} strokeWidth={4} />; })}
        </> : null}
        {S.on('31.49s') ? <g>
          <StripPaper x={ST.x} y={ST.y} w={ST.w} o={S.lin('31.49s', 8)} />
          {range(0, N - 1).map(i => { const p0 = stripXY(STRIPS.iso, ST.x, ST.y, ST.w, i), p1 = stripXY(STRIPS.isoBad, ST.x, ST.y, ST.w, i); return <circle key={i} cx={lerp(p0[0], p1[0], shuffle)} cy={p0[1] - Math.sin(Math.PI * shuffle) * ((i % 7) - 3) * 8} r={7} fill={hue(ARC[i])} opacity={S.lin('31.49s', 8)} />; })}
        </g> : null}
        {S.on('33.17s') ? <g transform={`translate(${(1 - pcaIn) * -200},0)`} opacity={pcaIn}><Strip x={ST.x} y={ST.y + 100} w={ST.w} vals={STRIPS.pca} /></g> : null}
      </Svg>
      {S.on('3.20s') ? <Lbl x={(a[0] + b[0]) / 2 + 22} y={(a[1] + b[1]) / 2 - 20} at="3.20s" s={30} mono c={C.amber}>≈ 2.0</Lbl> : null}
      <Lbl x={100} y={300} at="1.44s" out="14.44s" s={30} w={600} c={C.dim}>gap between turns</Lbl>
      <Lbl x={100} y={360} at="6.24s" out="14.44s" s={40} mono c={C.cyan}>ε: 0.6 → 2.2</Lbl>
      <Lbl x={100} y={560} at="9.76s" out="14.44s" s={36} w={700} c={C.text}>ε = 2.2, a bit more than the gap.</Lbl>
      <Lbl x={100} y={612} at="9.76s" out="14.44s" s={40} w={800} c={C.amber}>What goes wrong?</Lbl>
      <Lbl x={100} y={300} at="14.44s" s={36} c={C.red}>shortcuts across the gaps</Lbl>
      <Lbl x={100} y={352} at="22.53s" s={34} mono c={C.red}>498 shortcut edges</Lbl>
      <Lbl x={100} y={404} at="22.53s" d={4} s={24} w={500} c={C.dim}>(63 drawn)</Lbl>
      <Lbl x={100} y={480} at="24.29s" s={30} w={600} c={C.text}>the thread takes them</Lbl>
      <Lbl x={100} y={526} at="27.97s" s={30} w={600} c={C.dim}>about the straight-line distance</Lbl>
      <Lbl x={ST.x + ST.w + 30} y={ST.y - 40} at="31.49s" s={26} w={600} c={C.dim}>Isomap, ε = 2.2</Lbl>
      <RankTag x={ST.x + ST.w + 30} y={ST.y - 2} v={RANK.isoBad} at="31.49s" d={20} />
      <Lbl x={ST.x + ST.w + 30} y={ST.y + 60} at="33.17s" s={26} w={600} c={C.dim}>principal components</Lbl>
      <RankTag x={ST.x + ST.w + 30} y={ST.y + 98} v={RANK.pca} at="33.17s" d={8} />
      <Illus x={1560} y={720} t="one simulation" />
    </>
  );
};

// ---------------------------------------------------------------- F06 Isomap's limits
const CW = 560, CY = 250, CH = 740, CX = [100, 680, 1260];
const PL6a: Pl = {cx: CX[0] + CW / 2, cy: 560, k: 38};
const PL6b: Pl = {cx: CX[1] + CW / 2, cy: 450, k: 20};
const PL6c: Pl = {cx: CX[2] + CW / 2, cy: 450, k: 20};
const COMP: number[] = DATA.eps03Comp;
const NC = Math.max(...COMP) + 1;
const compC = (c: number) => [C.blue, C.amber, C.violet, C.cyan, C.green, C.paper][c % 6];
const centroid = (c: number): V2 => { const ids = range(0, N - 1).filter(i => COMP[i] === c); return [ids.reduce((s, i) => s + SPX[i][0], 0) / ids.length, ids.reduce((s, i) => s + SPX[i][1], 0) / ids.length]; };
const CEN = range(0, NC - 1).map(centroid);
const LMK = [10, 40, 70, 100, 130, 155];
const NEWP: V2 = [4.95, 0.6];
const NEW_SLOT = 0.79; // its place along the curve (next to points 125–126), illustration

const LimCard: React.FC<{k: number; t: string; at: K; next?: K}> = ({k, t, at, next}) => {
  const S = useS();
  const lit = S.on(at) && (next === undefined || !S.on(next));
  const o = S.on(at) ? 1 : 0.45;
  return (
    <div style={{position: 'absolute', left: CX[k], top: CY, width: CW, height: CH, borderRadius: 14, background: rgba(C.paper, lit ? 0.09 : 0.05), border: `${lit ? 3 : 2}px solid ${rgba(C.paper, lit ? 0.7 : 0.3)}`, opacity: o, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 26, top: 18, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: lit ? C.text : C.dim}}>{t}</div>
    </div>
  );
};

export const F06: React.FC = () => {
  const S = useS();
  const ma = toS(PL6a);
  const close = S.on('2.64s') ? S.ease('2.64s', 18) : 0;
  const drop = S.lin('4.16s', 14);
  const drift = S.ease('7.20s', 24);
  const posA = (i: number): V2 => { const p = ma(SPX[i]); const c = CEN[COMP[i]]; const L = Math.hypot(c[0] - 0.5, c[1] - 0.5) || 1; return [p[0] + drift * 10 * (c[0] - 0.5) / L, p[1] - drift * 10 * (c[1] - 0.5) / L]; };
  const hang = S.ease('10.56s', 26);
  const comp1 = range(0, N - 1).filter(i => COMP[i] === 1);
  // card 2
  const gridIn = S.sp('17.52s');
  const tint = S.lin('19.28s', 14);
  const swell = S.ease('25.36s', 30) * (1 - S.ease('29.20s', 20));
  const rows = S.on('29.20s') ? lerp(16, 4, S.ease('29.20s', 20)) : 16;
  const gs = 240 * (1 + 1.6 * swell);
  // card 3
  const mc = toS(PL6c);
  const SY3 = 760, SX3 = CX[2] + 30, SW3 = CW - 60;
  const redo = S.on('37.52s') && !S.on('39.80s') ? 1 - Math.sin(Math.PI * S.lin('37.52s', 36)) * 0.85 : 1;
  const newIn = S.lin('36.24s', 10);
  const fIn = S.sp('39.80s');
  const toF = S.ease('39.80s', 22, 8), toSlot = S.ease('41.52s', 20);
  const np = mc(NEWP), fb: V2 = [CX[2] + CW / 2, 610], slot: V2 = [SX3 + 16 + NEW_SLOT * (SW3 - 32), SY3];
  const nd: V2 = S.on('41.52s') ? [lerp(fb[0], slot[0], toSlot), lerp(fb[1], slot[1], toSlot)] : [lerp(np[0], fb[0], toF), lerp(np[1], fb[1], toF)];
  return (
    <>
      <H color={C.blue}>Isomap's limits</H>
      <LimCard k={0} t="too small" at={0} next="s1" />
      <LimCard k={1} t="expensive" at="s1" next="s2" />
      <LimCard k={2} t="no mapping" at="s2" />
      <Svg>
        {/* card 1: epsilon 0.3, the graph in pieces */}
        <SpEdges pl={PL6a} edges={DATA.spEdges.filter((e: number[]) => dist(SPX[e[0]], SPX[e[1]]) > 0.3)} c={C.slate} w={2} o={0.8 * (1 - drop)} />
        {S.on('7.20s') ? range(0, NC - 1).map(c => { const ids = range(0, N - 1).filter(i => COMP[i] === c); return <path key={c} d={ids.map((i, k) => { const q = posA(i); return `${k ? 'L' : 'M'}${q[0]},${q[1]}`; }).join('')} fill="none" stroke={rgba(compC(c), 0.35)} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" opacity={drift} />; }) : null}
        {DATA.eps03Edges.map((e: number[], k: number) => { const a = posA(e[0]), b = posA(e[1]); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.slate} strokeWidth={2} opacity={0.8} />; })}
        <SpDots pl={PL6a} r={5} pos={posA} />
        {S.on('0.0s') && !S.on('7.20s') ? (() => { const c = ma(SPX[100]); return <circle cx={c[0]} cy={c[1]} r={lerp(0.6, 0.3, close) * PL6a.k} fill={rgba(C.cyan, 0.1)} stroke={C.cyan} strokeWidth={3} strokeDasharray="8 5" />; })() : null}
        {S.on('10.56s') ? (() => {
          const ids = comp1.filter(i => i >= 50); const n = Math.max(1, Math.round(hang * ids.length));
          const pts = ids.slice(0, n).map(posA); const end = pts[pts.length - 1];
          const loose = hang >= 1 ? ` q 20,40 -6,80` : '';
          return <path d={pts.map((q, k) => `${k ? 'L' : 'M'}${q[0]},${q[1]}`).join('') + loose} fill="none" stroke={C.text} strokeWidth={4} strokeLinecap="round" />;
        })() : null}
        {/* card 2: N x N, then landmarks */}
        {S.on('s1') ? <g opacity={S.lin('s1', 10)}><SpDots pl={PL6b} r={4} /></g> : null}
        {S.on('29.20s') ? LMK.map((i, k) => { const q = toS(PL6b)(SPX[i]); const o = S.sp('29.20s', 6 + k * 3); return <g key={i} opacity={Math.min(1, o * 1.5)}><line x1={q[0]} y1={q[1]} x2={q[0]} y2={q[1] - 34} stroke={C.paper} strokeWidth={3} /><path d={`M${q[0]},${q[1] - 34} l22,7 l-22,7 Z`} fill={C.paper} /></g>; }) : null}
        {S.on('17.52s') ? <g transform={`translate(${CX[1] + CW / 2 - gs / 2},${720 - (gs * rows) / 16 / 2})`} opacity={Math.min(1, gridIn * 1.5)}>
          {range(0, Math.ceil(rows) - 1).map(r => range(0, 15).map(c => <rect key={r * 16 + c} x={(c * gs) / 16} y={(r * gs) / 16} width={gs / 16 - 2} height={gs / 16 - 2} fill={tint > 0 ? rgba(C.violet, 0.12 + 0.5 * tint * ((r * 7 + c * 3) % 5) / 5) : rgba(C.slate, 0.2)} stroke={rgba(tint > 0 ? C.violet : C.slate, 0.6)} strokeWidth={1} opacity={r + 1 > rows ? rows - r : 1} />))}
        </g> : null}
        {/* card 3: coordinates only for the given points */}
        {S.on('s2') ? <g opacity={S.lin('s2', 10)}>
          <SpDots pl={PL6c} r={4} />
          <g opacity={redo}><Strip x={SX3} y={SY3} w={SW3} vals={STRIPS.iso} r={4.5} h={44} jit={4} /></g>
          {S.on('33.36s') ? range(0, N - 1).filter(i => i % 2 === 0).map(i => { const q = stripXY(STRIPS.iso, SX3, SY3, SW3, i, 0); return <rect key={i} x={q[0] - 3} y={SY3 - 16} width={6} height={32} fill="none" stroke={rgba(C.paper, 0.55)} strokeWidth={1} opacity={S.lin('33.36s', 12) * redo} />; }) : null}
          {S.on('36.24s') ? <>
            <rect x={slot[0] - 14} y={SY3 - 34} width={28} height={68} fill="none" stroke={C.amber} strokeWidth={3} strokeDasharray="6 5" opacity={newIn * (S.on('41.52s', 20) ? 0 : 1)} />
            <circle cx={nd[0]} cy={nd[1]} r={9} fill={C.text} stroke={C.amber} strokeWidth={3} opacity={newIn} />
          </> : null}
        </g> : null}
      </Svg>
      <Lbl x={CX[0] + 26} y={CY + 76} at="2.64s" s={30} mono c={C.cyan}>ε = 0.3</Lbl>
      <Lbl x={CX[0] + CW / 2} y={810} center width={CW - 40} at="7.20s" s={28} w={600} c={C.text}>the spiral splits into pieces</Lbl>
      <Lbl x={CX[0] + CW / 2} y={860} center width={CW - 40} at="12.32s" s={30} c={C.red}>no path: no distance</Lbl>
      <Lbl x={CX[1] + CW / 2} y={556} center width={CW - 40} at="17.52s" s={28} mono c={C.slate}>N × N pairs</Lbl>
      <Lbl x={CX[1] + CW / 2} y={880} center width={CW - 40} at="19.28s" out="23.36s" s={28} w={600} c={C.violet}>then an N × N eigenproblem</Lbl>
      <Lbl x={CX[1] + CW / 2} y={880} center width={CW - 40} at="23.36s" out="25.36s" s={30} c={C.green}>a few thousand: fine</Lbl>
      <Lbl x={CX[1] + CW / 2} y={880} center width={CW - 40} at="25.36s" out="29.20s" s={30} c={C.red}>millions: slow</Lbl>
      <Lbl x={CX[1] + CW / 2} y={880} center width={CW - 40} at="29.20s" s={30} c={C.paper}>landmarks: a few rows</Lbl>
      <Lbl x={CX[2] + 30} y={SY3 + 50} at="33.36s" s={26} w={600} c={C.dim}>a slot for each given point</Lbl>
      <Lbl x={slot[0] - 10} y={SY3 - 84} at="36.24s" out="41.52s" s={34} mono c={C.amber}>?</Lbl>
      <Lbl x={CX[2] + 30} y={SY3 + 96} at="37.52s" out="39.80s" s={28} c={C.text}>run it again</Lbl>
      <Lbl x={CX[2] + 30} y={SY3 + 96} at="41.52s" s={28} c={C.text}>trained on the results</Lbl>
      {S.on('39.80s') ? <div style={{position: 'absolute', left: fb[0] - 50, top: fb[1] - 40, width: 100, height: 80, borderRadius: 12, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.12), opacity: Math.min(1, fIn * 1.5) * (S.on('41.52s') ? 1 - 0.5 * S.lin('41.52s', 14) : 1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.amber, fontStyle: 'italic'}}>f</div> : null}
      {S.on('36.24s') ? <Illus x={CX[2] + CW - 200} y={CY + 76} t="illustration" /> : null}
    </>
  );
};
