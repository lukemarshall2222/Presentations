// The whole hill (S0001, S0802) and the trail map (S0104, S0505, S0506).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {P} from './palette';
import {V} from './values';
import {Dot, Skier, Hut, Pine, Slope, Stars, Pill, Tx, along, bez, pd, lerp, clamp01, Pt} from './motifs';

// ================================================================ the whole hill at opening time
export const HUTS = {computer: 215, sensor: 545, radio: 850, memory: 1290, screen: 1668};
export const WAY = {
  track: bez([918, 318], [790, 440], [470, 620], [262, 724]),
  rope: bez([935, 300], [880, 400], [780, 520], [698, 628]),
  rails: bez([1010, 300], [1080, 410], [1230, 560], [1282, 716]),
  lanes: bez([1062, 340], [1180, 450], [1420, 610], [1580, 752]),
};
const offset = (pts: Pt[], d: (t: number) => number): Pt[] => pts.map((p, i) => {
  const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = d(i / (pts.length - 1));
  return [p[0] - ((b[1] - a[1]) / L) * k, p[1] + ((b[0] - a[0]) / L) * k];
});
const RIDGE = 'M-20,770 C300,700 560,470 800,320 Q960,225 1120,320 C1360,470 1620,700 1940,770';
export type Ways = Partial<Record<'track' | 'rope' | 'rails' | 'lanes' | 'lift', number>>;
export const LIFT = {cx: 1000, cy: 590, rx: 56, ry: 205};

export const BigHill: React.FC<{ways: Ways; t?: number; huts?: Record<string, number>; hutO?: number; top?: number; topO?: number; names?: boolean; showLift?: boolean; liftA?: number; children?: React.ReactNode}> = ({ways, t, huts = {}, hutO = 1, top = 1, topO = 1, names = true, showLift, liftA = 0, children}) => {
  const w = (k: keyof Ways) => ways[k] ?? 0;
  const col = (k: keyof Ways, c: string) => w(k) > 0.02 ? c : P.rope;
  const op = (k: keyof Ways) => 0.3 + 0.7 * w(k);
  const run = (k: keyof Ways, pts: Pt[], n: number, per: number, c: string, bits: number[], r = 11, back = false) => t === undefined || w(k) <= 0.02 ? null : <g opacity={w(k)}>
    {Array.from({length: n}, (_, i) => { const u = ((t / per + i / n) % 1 + 1) % 1; const q = along(pts, back ? 1 - u : u); const e = Math.min(1, u * 8, (1 - u) * 8); return <Skier key={i} x={q.x} y={q.y - r} r={r} ang={Math.max(-40, Math.min(40, Math.abs(q.a) > 90 ? q.a - 180 : q.a))} c={c} bit={bits[i % bits.length]} o={e} />; })}
  </g>;
  const bH = V.bytes.H.bits, bi = V.bytes.i.bits;
  const rA = offset(WAY.rails, () => -13), rB = offset(WAY.rails, () => 13);
  const laneAt = (k: number) => offset(WAY.lanes, u => lerp(16, 84, u) * k);
  const lane = [...laneAt(-1), ...laneAt(1).reverse()];
  return <g>
    <Stars seed="hill" h={420} n={90} />
    <path d="M-20,620 Q240,430 520,560 T1100,520 T1600,500 T1940,600 L1940,1080 L-20,1080Z" fill="#152536" />
    <Slope id="hill" d={`${RIDGE} L1940,1090 L-20,1090 Z`} edge={RIDGE} y0={260} y1={1080} />
    {[[60, 770, 0.9], [130, 738, 0.7], [395, 690, 0.8], [1060, 800, 0.6], [1440, 830, 0.85], [1830, 770, 0.9], [1900, 800, 1.1], [1110, 770, 0.8]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} />)}
    {/* the ways down */}
    <path d={pd(WAY.track)} fill="none" stroke={col('track', P.snow)} strokeWidth={13} strokeLinecap="round" opacity={op('track')} />
    <path d={pd(WAY.track)} fill="none" stroke={P.slope} strokeWidth={5} strokeLinecap="round" opacity={op('track')} />
    <g opacity={op('rope')} stroke={col('rope', P.gold)} strokeWidth={5} fill="none" strokeLinecap="round">
      <path d={pd(offset(WAY.rope, () => -6))} /><path d={pd(offset(WAY.rope, () => 6))} />
      <path d="M455,622 Q698,648 940,622 M455,636 Q698,662 940,636" /><path d="M545,642 V712 M850,642 V712" strokeWidth={4} />
      <path d="M455,610 V700 M940,610 V700" stroke={P.woodHi} strokeWidth={9} />
    </g>
    <g opacity={op('rails')} fill="none">
      {WAY.rails.filter((_, i) => i % 3 === 1).map((p, i) => <line key={i} x1={p[0] - 19} y1={p[1] + 5} x2={p[0] + 19} y2={p[1] - 5} stroke={P.woodHi} strokeWidth={6} />)}
      <path d={pd(rA)} stroke={col('rails', P.ropeHi)} strokeWidth={6} /><path d={pd(rB)} stroke={col('rails', P.ropeHi)} strokeWidth={6} />
    </g>
    <g opacity={op('lanes')}>
      <path d={pd(lane) + 'Z'} fill={rgba(P.snow, 0.1 + 0.14 * w('lanes'))} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={pd(laneAt(-1 + i / 4))} fill="none" stroke={col('lanes', P.snow)} strokeWidth={i % 8 ? 2 : 4} opacity={i % 8 ? 0.5 : 0.95} />)}
    </g>
    {showLift ? <g opacity={op('lift')}>
      {[[LIFT.cx, LIFT.cy - LIFT.ry + 6], [LIFT.cx, LIFT.cy + LIFT.ry - 6]].map(([x, y], i) => <g key={i}><rect x={x - 7} y={y} width={14} height={58} fill={P.woodHi} /><circle cx={x} cy={y} r={20} fill={P.deep} stroke={P.ropeHi} strokeWidth={6} /></g>)}
      <ellipse cx={LIFT.cx} cy={LIFT.cy} rx={LIFT.rx} ry={LIFT.ry} fill="none" stroke={P.ropeHi} strokeWidth={5} />
      {Array.from({length: 8}, (_, i) => { const a = (i / 8) * 2 * Math.PI + liftA; const x = LIFT.cx + LIFT.rx * Math.cos(a), y = LIFT.cy + LIFT.ry * Math.sin(a); return <g key={i}>
        <line x1={x} y1={y} x2={x} y2={y + 22} stroke={P.ropeHi} strokeWidth={4} /><rect x={x - 17} y={y + 22} width={34} height={8} rx={4} fill={P.ropeHi} />
        {i % 8 < 5 ? <Dot x={x} y={y + 11} r={10} c={P.coral} bit={bH[i]} /> : null}
      </g>; })}
    </g> : null}
    {run('track', WAY.track, 5, 130, P.blue, bH)}
    {t !== undefined && w('rope') > 0.02 ? <g opacity={w('rope')}>{[0, 1, 2].map(i => { const u = (t / 110 + i / 3) % 1; const q = along(WAY.rope, (i % 2) ? 1 - u : u); return <Dot key={i} x={q.x} y={q.y} r={10} c={i % 2 ? P.coral : P.blue} bit={i !== 2 ? 1 : 0} o={Math.min(1, u * 8, (1 - u) * 8)} />; })}
      {[0, 1].map(i => { const u = (t / 90 + i / 2) % 1; return <Dot key={'h' + i} x={lerp(698, i ? 850 : 545, u)} y={643 - 8 * u * u} r={10} c={P.coral} bit={i} o={Math.min(1, u * 8, (1 - u) * 8)} />; })}</g> : null}
    {run('rails', rA, 2, 100, P.blue, bH)}{run('rails', rB, 2, 100, P.coral, bi, 11, true)}
    {t !== undefined && w('lanes') > 0.02 ? <g opacity={w('lanes')}>{[0, 1].map(j => { const u = (t / 100 + j / 2) % 1; return Array.from({length: 8}, (_, i) => { const q = along(laneAt(-0.875 + i / 4), u); return <Dot key={j + '-' + i} x={q.x} y={q.y} r={lerp(3, 11, u)} c={P.blue} bit={bi[i]} o={Math.min(1, u * 8, (1 - u) * 8)} />; }); })}</g> : null}
    <Hut x={968} y={296} s={1.05} c={P.blue} lit={top} o={topO} />
    {names ? <Pill x={968} y={150} c={P.blue} s={28} o={topO}>processor</Pill> : null}
    {Object.entries(HUTS).map(([k, x]) => <Hut key={k} x={x} y={806} s={0.98} lit={huts[k] ?? 0.25} label={names ? k : undefined} labelY={838} ls={28} o={hutO} />)}
    {children}
  </g>;
};

/** The title, groomed into the snow: corduroy letters, uncovered from the left by p. */
export const GroomedTitle: React.FC<{p: number; text: string; x?: number; y?: number; s?: number; id?: string}> = ({p, text, x = 960, y = 985, s = 128, id = 'gt'}) => p <= 0 ? null : (
  <g>
    <defs>
      <pattern id={`${id}-cord`} width={9} height={9} patternUnits="userSpaceOnUse"><rect width={9} height={9} fill={P.snow} /><rect y={6} width={9} height={2.2} fill={P.ropeHi} /></pattern>
      <clipPath id={`${id}-clip`}><rect x={0} y={0} width={1920 * p} height={1080} /></clipPath>
    </defs>
    <g clipPath={`url(#${id}-clip)`}>
      <text x={x} y={y + 6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={s} fill={P.deep} opacity={0.55} letterSpacing={1}>{text}</text>
      <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={s} fill={`url(#${id}-cord)`} letterSpacing={1}>{text}</text>
    </g>
  </g>
);

// ================================================================ the trail map
export type IconK = 'clock' | 'starter' | 'arrows' | 'lines' | 'fork' | 'dial' | 'ruler' | 'turns' | 'single' | 'rare' | 'stack';
export const Icon: React.FC<{k: IconK; x: number; y: number; s?: number; c?: string}> = ({k, x, y, s = 1, c = P.ink}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: 4.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const body: Record<IconK, React.ReactNode> = {
    clock: <><circle r={22} {...st} /><path d="M0,-13 V0 L10,7" {...st} /></>,
    starter: <><path d="M-16,24 V-22 L16,-12 L-16,-2" {...st} fill={c} /></>,
    arrows: <><path d="M-22,-9 H20 M11,-18 L21,-9 L11,0 M22,11 H-20 M-11,2 L-21,11 L-11,20" {...st} /></>,
    turns: <><path d="M-22,0 H22 M13,-9 L22,0 L13,9 M-13,-9 L-22,0 L-13,9" {...st} /></>,
    lines: <><path d="M-22,-15 H22 M-22,-5 H22 M-22,5 H22 M-22,15 H22" {...st} /></>,
    fork: <><path d="M0,22 V2 M0,2 Q0,-8 -18,-18 M0,2 Q0,-8 18,-18 M0,2 V-20" {...st} /></>,
    dial: <><path d="M-22,12 A24,24 0 1 1 22,12 M0,4 L13,-10" {...st} /><circle cy={4} r={4} fill={c} /></>,
    ruler: <><rect x={-25} y={-10} width={50} height={20} rx={3} {...st} /><path d="M-13,-10 V0 M-1,-10 V3 M11,-10 V0" {...st} strokeWidth={3.5} /></>,
    single: <><circle cx={-18} r={7} {...st} fill={c} /><circle cx={18} r={7} {...st} fill={c} /><path d="M-10,0 H10" {...st} /></>,
    rare: <><path d="M0,-22 L6,-7 L22,-6 L10,5 L14,21 L0,12 L-14,21 L-10,5 L-22,-6 L-6,-7 Z" {...st} /></>,
    stack: <><path d="M-22,-12 L0,-22 L22,-12 L0,-2 Z M-22,-1 L0,9 L22,-1 M-22,10 L0,20 L22,10" {...st} /></>,
  };
  return <g transform={`translate(${x},${y}) scale(${s})`}>{body[k]}</g>;
};
export type MapItem = {ic: IconK; t: string; p: number; glow?: number};
/** The difficulty sign: circle, square, diamond in outline; sel (0..1) fills the black diamond. */
export const DiffSign: React.FC<{x: number; y: number; s?: number; sel?: number; ink?: string}> = ({x, y, s = 1, sel = 0, ink = P.ink}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={-130} r={36} fill={rgba(P.pineHi, 0.08)} stroke={P.pine} strokeWidth={6} strokeDasharray="13 9" opacity={1 - 0.55 * sel} />
    <rect x={-35} y={-35} width={70} height={70} fill={rgba(P.blue, 0.08)} stroke="#2f7ab0" strokeWidth={6} strokeDasharray="13 9" opacity={1 - 0.55 * sel} />
    <g transform={`translate(130,0) scale(${1 + 0.22 * sel})`}><polygon points="0,-46 44,0 0,46 -44,0" fill={sel > 0 ? rgba('#0a0f15', sel) : 'none'} stroke={ink} strokeWidth={6} strokeDasharray={sel > 0.5 ? undefined : '13 9'} /></g>
  </g>
);
/** open: 0 folded to its middle panel, 1 flat. The left two panels are the map, the right one the legend. */
export const TrailMap: React.FC<{open: number; items: MapItem[]; flap: number; sel?: number; title?: string; x?: number; y?: number; rowH?: number; two?: boolean; children?: React.ReactNode}> = ({open, items, flap, sel = 0, title = 'how to read a bus', x = 150, y = 180, rowH = 70, two, children}) => {
  const W = 540, H = 830;
  const pA = two ? 0 : clamp01(open * 2), pB = two ? open : clamp01(open * 2 - 1);
  const lx = x + 2 * W;
  const panel = (px: number, shade: number, key: string) => <g key={key}><rect x={px} y={y} width={W} height={H} fill={P.paper} /><rect x={px} y={y} width={W} height={H} fill={rgba(P.ink, shade)} /></g>;
  const piste = (d: string, c: string, w = 9) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return <g>
    <rect x={x + W * (1 - pA) + 10} y={y + 14} width={W * (1 + pA + pB)} height={H} fill="#000" opacity={0.3} />
    {/* middle panel and, hinged on its left edge, the left one */}
    <g transform={`translate(${x + W},0) scale(${Math.max(0.001, pA)},1) translate(${-(x + W)},0)`} opacity={pA > 0.01 ? 1 : 0}>
      {panel(x, 0.22 * (1 - pA), 'l')}
      <clipPath id="tm-l"><rect x={x} y={y} width={W} height={H} /></clipPath><g clipPath="url(#tm-l)"><MapArt x={x} y={y} piste={piste} /></g>
    </g>
    {panel(x + W, 0, 'm')}
    <clipPath id="tm-m"><rect x={x + W} y={y} width={W} height={H} /></clipPath><g clipPath="url(#tm-m)"><MapArt x={x} y={y} piste={piste} /></g>
    <g transform={`translate(${lx},0) scale(${Math.max(0.001, pB)},1) translate(${-lx},0)`} opacity={pB > 0.01 ? 1 : 0}>
      {panel(lx, 0.22 * (1 - pB), 'r')}
      <rect x={lx + 18} y={y + 18} width={W - 36} height={H - 36} rx={10} fill="#f3f6f8" stroke={P.ink} strokeWidth={3} />
      <Tx x={lx + W / 2} y={y + 64} s={30} c={P.ink} wt={800}>{title}</Tx>
      <line x1={lx + 40} x2={lx + W - 40} y1={y + 82} y2={y + 82} stroke={P.ink} strokeWidth={3} />
      {items.map((it, i) => it.p <= 0 ? null : <g key={i} opacity={Math.min(1, it.p * 1.5)}>
        {it.glow ? <rect x={lx + 28} y={y + 92 + i * rowH} width={W - 56} height={rowH - 6} rx={10} fill={rgba(P.gold, 0.45 * it.glow)} /> : null}
        <g transform={`translate(${lx + 72},${y + 89 + i * rowH + rowH / 2}) scale(${lerp(1.9, 1, clamp01(it.p))})`}><Icon k={it.ic} x={0} y={0} s={rowH > 80 ? 1.15 : 1} /></g>
        <Tx x={lx + 118} y={y + 98 + i * rowH + rowH / 2} s={28} c={P.ink} a="start" wt={700}>{it.t}</Tx>
      </g>)}
      {/* the corner that folds over into the difficulty sign */}
      {flap > 0 ? <g transform={`translate(0,${y + H - 18}) scale(1,${Math.max(0.001, flap)}) translate(0,${-(y + H - 18)})`}>
        <rect x={lx + 18} y={y + H - 218} width={W - 36} height={200} fill="#fff" stroke={P.ink} strokeWidth={3} />
        <rect x={lx + 18} y={y + H - 218} width={W - 36} height={14} fill={rgba(P.ink, 0.12)} />
        <Tx x={lx + W / 2} y={y + H - 166} s={27} c={P.ink} wt={800}>how long will the driver take?</Tx>
        <DiffSign x={lx + W / 2} y={y + H - 88} sel={sel} s={0.95} />
      </g> : null}
    </g>
    {/* folds */}
    {pA > 0.5 ? <line x1={x + W} x2={x + W} y1={y} y2={y + H} stroke={rgba(P.ink, 0.18)} strokeWidth={4} /> : null}
    {pB > 0.5 ? <line x1={lx} x2={lx} y1={y} y2={y + H} stroke={rgba(P.ink, 0.18)} strokeWidth={4} /> : null}
    {children}
  </g>;
};
const MapArt: React.FC<{x: number; y: number; piste: (d: string, c: string, w?: number) => React.ReactNode}> = ({x, y, piste}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M60,760 C180,560 330,300 540,120 C760,300 920,560 1030,760 Z" fill="#fff" />
    {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${60 + i * 78},760 C${180 + i * 60},${560 + i * 20} ${330 + i * 36},${300 + i * 46} 540,${120 + i * 70} C${760 - i * 36},${300 + i * 46} ${920 - i * 60},${560 + i * 20} ${1030 - i * 80},760`} fill="none" stroke={P.paperLo} strokeWidth={4} />)}
    <path d="M300,425 C380,320 460,200 540,120 C630,205 700,300 790,425 L730,380 L670,440 L600,370 L540,430 L470,360 L400,440 Z" fill="#dfe7ee" />
    {piste('M520,170 C420,320 300,480 190,690', P.ink, 8)}
    {piste('M535,190 C500,380 470,520 440,700', '#2f7ab0', 12)}
    {piste('M550,190 C590,370 640,540 660,700', P.pine, 8)}{piste('M572,190 C612,370 662,540 682,700', P.pine, 8)}
    {Array.from({length: 8}, (_, i) => <React.Fragment key={i}>{piste(`M${580 + i * 4},${180 + i * 4} C${700 + i * 8},${340 - i * 2} ${820 + i * 10},${520 - i * 4} ${850 + i * 14},${700 - i * 2}`, '#b8873a', 4)}</React.Fragment>)}
    {[[190, 712], [440, 722], [671, 722], [900, 716]].map(([a, b], i) => <g key={i}><rect x={a - 22} y={b - 8} width={44} height={34} fill={P.coral} /><polygon points={`${a - 32},${b - 6} ${a + 32},${b - 6} ${a},${b - 38}`} fill={P.ink} /></g>)}
    <g><rect x={516} y={120} width={48} height={38} fill={P.blue} /><polygon points="504,122 576,122 540,86" fill={P.ink} /></g>
    {[[110, 660], [330, 640], [565, 650], [770, 660], [1000, 640], [960, 560], [130, 560], [880, 430], [220, 430]].map(([a, b], i) => <polygon key={i} points={`${a - 16},${b} ${a + 16},${b} ${a},${b - 46}`} fill={P.pine} />)}
    <g transform="translate(110,150)"><circle r={50} fill="none" stroke={P.ink} strokeWidth={4} /><polygon points="0,-42 12,0 0,42 -12,0" fill={P.ink} /><text y={-60} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={28} fill={P.ink}>N</text></g>
  </g>
);
