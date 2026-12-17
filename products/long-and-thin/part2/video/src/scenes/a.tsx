// Chapters 0 and 1 (first half): cold open; local and shared; filters, maps and channels.
import React from 'react';
import {Img} from 'remotion';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {outline} from '@remotion/effects/outline';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {Fx, Illus, Lbl, Txt, lerp, clamp01, rnd, EIGHT, EIGHT_URL, EDGE, EDGE_MAX, KV, N8, CH_SHARED, CH_SEPARATE} from './_shared';

// ---------------------------------------------------------------- shared drawing helpers
/** A layered network: columns of circles with all connections between neighbouring columns. */
export const Net: React.FC<{x: number; y: number; w: number; h: number; sizes: number[]; r?: number; o?: number; lit?: (l: number) => string | null; lineO?: number; lineC?: (l: number) => string | null}> = ({x, y, w, h, sizes, r = 9, o = 1, lit = () => null, lineO = 0.25, lineC = () => null}) => {
  const L = sizes.length, cx = (l: number) => x + (w * l) / (L - 1);
  const cy = (l: number, i: number) => y + h / 2 + (i - (sizes[l] - 1) / 2) * Math.min(h / Math.max(1, sizes[l] - 1), r * 3.2);
  return (
    <g opacity={o}>
      {sizes.slice(1).map((n, l) => Array.from({length: sizes[l]}, (_, i) => Array.from({length: n}, (_, j) => <line key={`${l}_${i}_${j}`} x1={cx(l)} y1={cy(l, i)} x2={cx(l + 1)} y2={cy(l + 1, j)} stroke={lineC(l) || rgba(C.slate, lineO)} strokeWidth={lineC(l) ? 2 : 1} />)))}
      {sizes.map((n, l) => Array.from({length: n}, (_, i) => <circle key={`${l}_${i}`} cx={cx(l)} cy={cy(l, i)} r={r} fill={lit(l) ? rgba(lit(l)!, 0.85) : C.panel2} stroke={lit(l) || C.slate} strokeWidth={2.5} />))}
    </g>
  );
};
/** The 8 as an image, s pixels square. */
export const Eight: React.FC<{x?: number; y?: number; s: number; o?: number}> = ({x = 0, y = 0, s, o = 1}) => (
  <Img src={EIGHT_URL} style={{position: 'absolute', left: x, top: y, width: s, height: s, imageRendering: 'pixelated', opacity: o}} />
);
/** The vertical-edge map as SVG cells (an alpha shape), revealed down to row `rows`. */
export const edgePath = (s: number, rows = N8, thr = 0.12) => {
  const k = s / N8; let d = '';
  for (let y = 0; y < Math.min(N8, rows); y++) for (let x = 0; x < N8; x++) if (EDGE[y][x] > thr * EDGE_MAX) d += `M${(x * k).toFixed(1)},${(y * k).toFixed(1)}h${k.toFixed(2)}v${k.toFixed(2)}h-${k.toFixed(2)}z`;
  return d;
};
export const EdgeMap: React.FC<{s: number; rows?: number; c?: string}> = ({s, rows, c = C.gold}) => (
  <svg width={s} height={s} style={{position: 'absolute', left: 0, top: 0}}><path d={edgePath(s, rows)} fill={c} /></svg>
);

// ---------------------------------------------------------------- S0001 Cold open (turbulentDisplace)
const PIX = Array.from({length: 160}, (_, i) => [Math.floor(rnd('px' + i) * 100), Math.floor(rnd('py' + i) * 100)]);
export const S0001: React.FC = () => {
  const S = useS();
  const fwd = S.on('net', 20) ? Math.min(2, Math.floor((S.f - S.at('net', 20)) / 24)) : -1;
  const bwd = S.on('net', 110) ? Math.min(2, Math.floor((S.f - S.at('net', 110)) / 24)) : -1;
  const sw = S.ease('jumble', 50, 20) * (1 - S.ease('jumble', 60, 300));
  const ix = 1000, iy = 300, is = 380;
  return (
    <>
      <H color={C.blue}>A network that knows it's looking at an image</H>
      <Svg><Net x={160} y={330} w={560} h={360} sizes={[5, 6, 6, 3]} r={14} lit={l => (bwd >= 3 - l ? C.red : fwd >= l ? C.teal : null)} /></Svg>
      <Lbl at="net" d={20} x={160} y={730} c={C.teal} s={22}>weighted sums, nonlinearities</Lbl>
      <Lbl at="net" d={110} x={160} y={765} c={C.red} s={22}>errors sent back</Lbl>
      {S.on('image') ? <>
        <Svg>{PIX.map(([px, py], i) => <line key={i} x1={1640} y1={490} x2={ix + ((px + 0.5) * is) / 100} y2={iy + ((py + 0.5) * is) / 100} stroke={rgba(C.slate, 0.35)} strokeWidth={1} opacity={S.lin('image', 20, 10)} />)}
          <circle cx={1640} cy={490} r={26} fill={rgba(C.teal, 0.4)} stroke={C.teal} strokeWidth={3} opacity={S.lin('image', 12)} /></Svg>
        <div style={{opacity: S.lin('image', 12)}}>
          <Fx x={ix} y={iy} w={is} h={is} effects={[turbulentDisplace({displacement: 'turbulent', amount: 90 * sw, size: 40, complexity: 3, evolution: (S.f - S.at('jumble')) * 3, seed: 7, pinning: 'all', disabled: sw < 0.005})]}>
            <Eight s={is} />
          </Fx>
        </div>
        <Lbl at="image" d={6} x={ix} y={iy + is + 14} c={C.dim} s={20}>100 × 100 pixels</Lbl>
        <Illus x={ix + is - 150} y={iy + is + 12} />
        <In at="image" d={30} x={1500} y={560}><Chip color={C.slate} size={24} mono>10,000 weights per unit</Chip></In>
        <Lbl at="image" d={30} x={1500} y={620} c={C.dim} s={20}>(160 of the 10,000 lines drawn)</Lbl>
      </> : null}
      <Lbl at="jumble" d={30} x={ix - 20} y={250} c={C.red} s={24}>the arrangement means nothing to it</Lbl>
      <In at="build" x={160} y={880}><Chip color={C.gold} size={28}>patches for images</Chip></In>
      <In at="build" d={30} x={520} y={880}><Chip color={C.violet} size={28}>memory for sequences</Chip></In>
    </>
  );
};

// ---------------------------------------------------------------- S0002 What's ahead
const TILES = ['convolutional layers', 'famous networks', 'structure and shortcuts', 'networks that remember', 'gates', 'networks that make faces'];
const TileIcon: React.FC<{k: number}> = ({k}) => {
  const st = {fill: 'none', stroke: C.text, strokeWidth: 4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={220} height={150} style={{position: 'absolute', left: 20, top: 20}}>
      {k === 0 ? <g>{Array.from({length: 25}, (_, i) => <rect key={i} x={40 + (i % 5) * 28} y={10 + Math.floor(i / 5) * 28} width={26} height={26} fill={C.panel2} />)}<rect x={68} y={38} width={82} height={82} {...st} stroke={C.gold} /></g> : null}
      {k === 1 ? <g>{[0, 1, 2, 3, 4].map(i => <rect key={i} x={20 + i * 38} y={75 - (40 - i * 6)} width={26} height={2 * (40 - i * 6)} rx={4} fill={rgba(C.slate, 0.5)} stroke={C.slate} strokeWidth={2} />)}</g> : null}
      {k === 2 ? <g>{[0, 1, 2, 3].map(i => <rect key={i} x={20 + i * 50} y={90} width={30} height={40} rx={4} fill={C.panel2} stroke={C.slate} strokeWidth={2} />)}<path d="M35,85 C 60,20 160,20 185,85" {...st} stroke={C.gold} /></g> : null}
      {k === 3 ? <g><circle cx={110} cy={90} r={26} {...st} stroke={C.teal} /><path d="M128,70 C 170,20 60,10 92,68" {...st} stroke={C.violet} /></g> : null}
      {k === 4 ? <g><line x1={20} y1={80} x2={200} y2={80} {...st} strokeWidth={8} stroke={C.slate} /><circle cx={110} cy={80} r={22} fill={C.violet} /><line x1={110} y1={80} x2={124} y2={64} stroke={C.bg} strokeWidth={5} /></g> : null}
      {k === 5 ? <g><rect x={20} y={40} width={70} height={80} rx={10} {...st} stroke={C.amber} /><rect x={130} y={40} width={70} height={80} rx={10} {...st} stroke={C.green} /><path d="M95,80 L125,80" {...st} /></g> : null}
    </svg>
  );
};
export const S0002: React.FC = () => {
  const S = useS();
  const cues = ['t1', 't2', 't3', 't4', 't5', 't6'];
  return (
    <>
      <In at="tiles" x={0} y={250} w={1920}><T s={84} w={800} center>Built for the Data</T></In>
      {TILES.map((t, i) => (
        <In key={i} at={cues[i]} x={110 + i * 290} y={470} from="pop">
          <div style={{width: 260, height: 260, borderRadius: 18, background: C.panel, border: `2px solid ${C.line}`, position: 'relative', color: C.text}}>
            <TileIcon k={i} />
            <div style={{position: 'absolute', left: 14, right: 14, top: 186, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.text, lineHeight: 1.15}}>{t}</div>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Local and shared
// window positions along the 8's top loop (the stroke centre, slant included)
const PATH = Array.from({length: 13}, (_, k) => { const th = Math.PI + k * 0.42, y = 31 + 15 * Math.sin(th); return [Math.round(51 + 17 * Math.cos(th) + (y - 50) * 0.18), Math.round(y)]; });
export const S0101: React.FC = () => {
  const S = useS();
  const s = 500, k = s / N8, ox = 140, oy = 280;
  const moving = S.on('share') ? 6 + Math.min(6, Math.floor((S.f - S.at('share', 20)) / 24)) : S.on('window', 20) ? Math.min(6, Math.floor((S.f - S.at('window', 20)) / 40)) : 0;
  const [wx, wy] = PATH[Math.max(0, moving)];
  const share = S.on('share');
  const cell = 52, gx = 760, gy = 330;
  return (
    <>
      <H color={C.gold}>Local and shared</H>
      <Eight x={ox} y={oy} s={s} />
      <Svg>
        {share ? PATH.slice(6, moving).map(([px, py], i) => <rect key={i} x={ox + (px - 1) * k} y={oy + (py - 1) * k} width={3 * k} height={3 * k} fill={rgba(C.gold, 0.25)} stroke={rgba(C.gold, 0.5)} strokeWidth={1.5} />) : null}
        <rect x={ox + (wx - 1) * k} y={oy + (wy - 1) * k} width={3 * k} height={3 * k} fill="none" stroke={share ? C.gold : C.teal} strokeWidth={3} opacity={S.lin('window', 10, 10)} />
        <circle cx={ox + (wx + 0.5) * k} cy={oy + (wy + 0.5) * k} r={26} fill="none" stroke={share ? C.gold : C.teal} strokeWidth={2} strokeDasharray="4 4" opacity={S.lin('window', 10, 10)} />
        <line x1={ox + (wx + 2) * k} y1={oy + (wy - 1) * k} x2={gx} y2={gy} stroke={rgba(C.dim, 0.5)} strokeWidth={1.5} strokeDasharray="5 5" opacity={S.lin('window', 10, 10)} />
        <line x1={ox + (wx + 2) * k} y1={oy + (wy + 2) * k} x2={gx} y2={gy + 3 * cell} stroke={rgba(C.dim, 0.5)} strokeWidth={1.5} strokeDasharray="5 5" opacity={S.lin('window', 10, 10)} />
        {S.on('window', 10) ? Array.from({length: 9}, (_, i) => { const cx = i % 3, cy = Math.floor(i / 3), v = EIGHT[wy - 1 + cy][wx - 1 + cx]; return <g key={i}>
          <rect x={gx + cx * cell} y={gy + cy * cell} width={cell - 3} height={cell - 3} fill={share ? rgba(C.gold, 0.2 + 0.25 * ((KV[cy][cx] + 2) / 4)) : `rgba(240,244,255,${0.08 + 0.85 * v})`} stroke={share ? C.gold : C.line} strokeWidth={2} />
          {share ? <text x={gx + cx * cell + cell / 2 - 1} y={gy + cy * cell + cell / 2 + 8} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={22}>{KV[cy][cx]}</text> : null}
          <line x1={gx + cx * cell + cell / 2} y1={gy + cy * cell + cell / 2} x2={gx + 360} y2={gy + 1.5 * cell} stroke={share ? C.gold : C.teal} strokeWidth={2} />
        </g>; }) : null}
        <circle cx={gx + 360} cy={gy + 1.5 * cell} r={24} fill={rgba(C.teal, 0.4)} stroke={C.teal} strokeWidth={3} opacity={S.lin('window', 10, 10)} />
      </Svg>
      <Lbl at="window" d={30} x={gx} y={gy + 3 * cell + 16} c={C.teal} s={24}>9 lines, not 10,000</Lbl>
      {/* the cone */}
      {S.on('cone') ? <Svg>{[13, 9, 5, 1].map((n, l) => { const y = 800 - l * 110, w = 40; return <g key={l} opacity={S.lin('cone', 12, l * 14)}>
        {Array.from({length: n}, (_, i) => { const x = 1520 - (n * w) / 2 + i * w; return <rect key={i} x={x} y={y} width={w - 4} height={30} rx={4} fill={rgba(C.teal, 0.15 + 0.12 * l)} stroke={C.teal} strokeWidth={1.5} />; })}
        {l > 0 ? <path d={`M${1520 - (n * w) / 2},${y + 30} L${1520 - ((n + 4) * w) / 2},${y + 110} M${1520 + (n * w) / 2 - 4},${y + 30} L${1520 + ((n + 4) * w) / 2 - 4},${y + 110}`} stroke={rgba(C.teal, 0.6)} strokeWidth={2} fill="none" /> : null}
      </g>; })}</Svg> : null}
      {['pixels', 'edges', 'arcs and corners', 'parts'].map((t, l) => <Lbl key={l} at="cone" d={l * 14 + 6} x={1290 - (l === 0 ? 0 : 0)} y={800 - l * 110 + 34} c={C.dim} s={20}>{t}</Lbl>)}
      <Lbl at="cone" d={60} x={1300} y={420} c={C.teal} s={22}>the reach widens going up</Lbl>
      <In at="share" d={30} x={140} y={880}><Chip color={C.gold} size={26}>one filter, every position: gradients averaged, one update</Chip></In>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Filters, maps and channels (outline)
export const S0102: React.FC = () => {
  const S = useS();
  const s = 400, ox = 140, oy = 300, mx = 880;
  const rows = S.on('filter', 30) ? Math.min(N8, Math.floor(((S.f - S.at('filter', 30)) / 240) * N8)) : 0;
  const k = s / N8, scanY = Math.min(N8 - 3, rows), scanX = (S.f * 7) % (N8 - 2);
  const glow = S.ease('filter', 30, 280);
  const pad = S.ease('pad', 24);
  return (
    <>
      <H color={C.gold}>Filters, maps and channels</H>
      <Eight x={ox} y={oy} s={s} />
      <Svg>
        {rows > 0 && rows < N8 ? <rect x={ox + scanX * k} y={oy + scanY * k} width={3 * k} height={3 * k} fill="none" stroke={C.gold} strokeWidth={3} /> : null}
        <rect x={ox - 6} y={oy - 6} width={s + 12} height={s + 12} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="6 5" opacity={pad} />
        <rect x={mx} y={oy} width={s} height={s} fill="#05070f" stroke={C.line} strokeWidth={2} />
      </Svg>
      {S.on('filter', 30) ? <Fx x={mx} y={oy} w={s} h={s} effects={[outline({width: 3 + 2 * glow, color: C.gold, opacity: glow, outlineOnly: false, disabled: glow < 0.01})]}>
        <EdgeMap s={s} rows={rows} c={rgba(C.amber, 0.85)} />
      </Fx> : null}
      <In at="filter" d={10} x={580} y={360}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 70px)', gap: 6, color: C.text}}>{KV.flat().map((v, i) => <div key={i} style={{height: 64, borderRadius: 8, background: rgba(C.gold, 0.15), border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, color: C.text}}>{v}</div>)}</div>
      </In>
      <Lbl at="filter" d={10} x={580} y={590} c={C.gold} s={22}>a 3 × 3 vertical-edge filter</Lbl>
      <Lbl at="filter" d={40} x={580} y={630} c={C.dim} s={20}>dot product + bias, then ReLU</Lbl>
      <Lbl at="filter" d={30} x={mx} y={oy + s + 14} c={C.text} s={22}>{pad > 0.5 ? 'feature map: 100 × 100 (padded)' : 'feature map: vertical edges'}</Lbl>
      <Lbl at="pad" d={10} x={ox} y={oy + s + 14} c={C.dim} s={22}>one pixel of zeros all round</Lbl>
      {/* channels */}
      {S.on('channels') ? <Svg>{['R', 'G', 'B'].map((c, i) => { const col = [C.red, C.green, C.blue][i], x = 1360 + i * 30, y = 300 + i * 30; return <g key={c} opacity={S.lin('channels', 12, i * 10)}>
        <rect x={x} y={y} width={150} height={150} fill={rgba(col, 0.18)} stroke={col} strokeWidth={2.5} />
        <text x={x + 10} y={y + 28} fill={col} fontFamily={FONT} fontWeight={800} fontSize={22}>{c}</text>
        {Array.from({length: 9}, (_, j) => <rect key={j} x={1600 + (j % 3) * 22} y={290 + i * 70 + Math.floor(j / 3) * 20} width={19} height={17} fill={rgba(C.gold, 0.25 + 0.2 * rnd(`kc${i}${j}`))} stroke={C.gold} strokeWidth={1} />)}
        <line x1={1670} y1={318 + i * 70} x2={1740} y2={398} stroke={col} strokeWidth={2} />
      </g>; })}
        <circle cx={1760} cy={398} r={20} fill={C.panel2} stroke={C.text} strokeWidth={2} opacity={S.lin('channels', 12, 40)} />
        <text x={1760} y={407} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} opacity={S.lin('channels', 12, 40)}>Σ</text>
      </Svg> : null}
      <Lbl at="channels" d={40} x={1360} y={510} c={C.gold} s={20}>own 3 × 3 weights per input channel</Lbl>
      <Lbl at="channels" d={60} x={1360} y={540} c={C.dim} s={20}>{`3 → 6 channels: ${CH_SEPARATE} parameters (${CH_SHARED} if shared)`}</Lbl>
      {S.on('one') ? <Svg>{Array.from({length: 6}, (_, i) => <rect key={i} x={1400 + i * 14} y={640 + i * 14} width={110} height={110} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={1.5} opacity={S.lin('one', 10)} />)}
        <line x1={1440} y1={600} x2={1540} y2={800} stroke={C.gold} strokeWidth={4} opacity={S.lin('one', 12, 10)} />
        <circle cx={1440 + 0.5 * 100} cy={700} r={7} fill={C.gold} opacity={S.lin('one', 12, 10)} />
      </Svg> : null}
      <Lbl at="one" d={20} x={1620} y={700} c={C.gold} s={22}>1 × 1 filter:</Lbl>
      <Lbl at="one" d={24} x={1620} y={730} c={C.text} s={22}>mixes channels,</Lbl>
      <Lbl at="one" d={28} x={1620} y={760} c={C.text} s={22}>not pixels</Lbl>
    </>
  );
};
