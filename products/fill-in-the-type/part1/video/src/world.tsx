// Fill In the Type's world: a vineyard and its cellar. All illustration. Every piece is a <g> in frame
// coordinates, to be put inside the kit's <Svg>. Growth, levels and tilts are plain 0..1 numbers from useS.
import React from 'react';
import {C, FONT, MONO, rgba, interpolate, CL, rnd} from './kit';
import {monoStack} from './palette';

export const V = {
  leaf: '#5f9e54', leafD: '#41763f', leafL: '#8dc26f', wood: '#8a6a45', woodD: '#5c4530', woodL: '#b08c5e', trunk: '#75583c',
  soil: '#3d2e23', soilL: '#57432f', pale: '#d5dc78', paleD: '#9ba647', paleL: '#f2f5bd', dark: '#73509e', darkD: '#452e66', darkL: '#b79ade',
  iron: '#6d7381', ironL: '#a3a9b6', ironD: '#3d424d', paper: '#efe8d6', ink: '#2b261d', rose: '#d8506d', roseD: '#9c2f4b', roseL: '#f08aa0',
  glass: '#2f5a44', glassL: '#7fb894', wine: '#a8345a', white: '#e8dc8a',
};
export type Kind = 'pale' | 'dark';
const g3 = (k: Kind) => (k === 'pale' ? [V.paleD, V.pale, V.paleL] : [V.darkD, V.dark, V.darkL]);
const seg = (p: number, a: number, b: number) => interpolate(p, [a, b], [0, 1], CL);
export const mixHex = (a: string, b: string, t: number) => {
  const n = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = n(a), B = n(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};

/** Text inside an <Svg>. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; mono?: boolean; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 28, c = C.text, mono, w = 700, a = 'middle', o = 1, children}) => (
  <text x={x} y={y + s * 0.35} textAnchor={a} fill={c} fontFamily={mono ? monoStack(MONO) : FONT} fontSize={s} fontWeight={w} opacity={o} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ---------------------------------------------------------------- leaves, grapes, tendrils
const LEAF = 'M0,0 C-10,5 -22,15 -34,9 C-45,3 -40,-10 -52,-17 C-45,-24 -47,-34 -55,-45 C-42,-46 -37,-54 -32,-64 C-23,-61 -16,-66 -11,-73 L0,-94 L11,-73 C16,-66 23,-61 32,-64 C37,-54 42,-46 55,-45 C47,-34 45,-24 52,-17 C40,-10 45,3 34,9 C22,15 10,5 0,0 Z';
/** A vine leaf, stem end at (x, y), pointing up before rotation. */
export const Leaf: React.FC<{x: number; y: number; s?: number; rot?: number; c?: string; o?: number}> = ({x, y, s = 0.6, rot = 0, c = V.leaf, o = 1}) => s <= 0.01 ? null : (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d={LEAF} fill={c} stroke={mixHex(c, '#10180f', 0.45)} strokeWidth={3} strokeLinejoin="round" />
    <path d="M0,0 C10,5 22,15 34,9 C45,3 40,-10 52,-17 C45,-24 47,-34 55,-45 C42,-46 37,-54 32,-64 C23,-61 16,-66 11,-73 L0,-94 Z" fill="#000" opacity={0.13} />
    <path d="M0,0 L0,-82 M0,-12 L-38,-40 M0,-12 L38,-40 M0,-34 L-22,-58 M0,-34 L22,-58 M0,-4 L-34,-2 M0,-4 L34,-2" fill="none" stroke={mixHex(c, '#ffffff', 0.35)} strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
  </g>
);

const BUNCH = [[-33, 8], [-11, 3], [11, 3], [33, 8], [-42, 27], [-21, 23], [0, 21], [21, 23], [42, 27], [-31, 46], [-10, 43], [12, 43], [32, 46], [-21, 65], [0, 63], [21, 65], [-10, 84], [11, 84], [0, 102]];
/** A bunch of grapes hanging from (x, y). `p` swells it; `kind` colours it; `raw` 0..1 keeps it green and unripe. */
export const Grapes: React.FC<{x: number; y: number; s?: number; kind?: Kind; p?: number; raw?: number; cols?: [string, string, string]}> = ({x, y, s = 0.7, kind = 'pale', p = 1, raw = 0, cols}) => {
  if (p <= 0.01) return null;
  const [d, m, l] = (cols ?? g3(kind)).map(c => mixHex(c, '#6f9a55', raw * 0.85));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0,-26 C2,-14 -2,-6 0,8" stroke={V.trunk} strokeWidth={6} fill="none" strokeLinecap="round" />
      {BUNCH.map(([gx, gy], i) => {
        const q = seg(p, (i / BUNCH.length) * 0.45, (i / BUNCH.length) * 0.45 + 0.55);
        return <g key={i} transform={`translate(${gx},${gy + 8}) scale(${0.35 + 0.65 * q})`} opacity={Math.min(1, q * 3)}>
          <circle r={14} fill={d} /><circle cx={-1.5} cy={-1.5} r={12} fill={m} /><circle cx={-5} cy={-5} r={4.2} fill={l} opacity={0.9} />
        </g>;
      })}
    </g>
  );
};

/** A stroke that draws itself from start to end as p goes 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; o?: number; cap?: 'round' | 'butt'}> = ({d, p, c = V.leafL, w = 8, o = 1, cap = 'round'}) => p <= 0.002 ? null : (
  <path d={d} pathLength={1000} fill="none" stroke={c} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" strokeDasharray={`${1000 * p} 2000`} opacity={o} />
);

// ---------------------------------------------------------------- vines
/** An upright vine climbing beside a card: `leafP(i)` opens the i-th leaf, at leafYs[i]. */
export const VineV: React.FC<{x: number; y0: number; y1: number; p: number; leafYs?: number[]; leafP?: (i: number) => number; bunches?: [number, number][]; grapeP?: number; kind?: Kind; raw?: number; s?: number}> =
  ({x, y0, y1, p, leafYs = [], leafP = () => 0, bunches = [], grapeP = 0, kind = 'pale', raw = 0, s = 0.62}) => {
    const H = y0 - y1, n = 5;
    let d = `M${x},${y0}`;
    for (let i = 0; i < n; i++) { const a = y0 - (H * i) / n, b = y0 - (H * (i + 1)) / n, k = i % 2 ? 20 : -20; d += ` C${x + k},${a - H / n / 3} ${x + k},${b + H / n / 3} ${x},${b}`; }
    return (
      <g>
        <line x1={x + 4} y1={y0} x2={x + 4} y2={y1 - 24} stroke={V.woodD} strokeWidth={9} strokeLinecap="round" />
        <Draw d={d} p={p} c={mixHex(V.trunk, '#000000', 0.35)} w={19} /><Draw d={d} p={p} c={V.trunk} w={13} />
        {leafYs.map((ly, i) => {
          const q = leafP(i), side = i % 2 ? 1 : -1;
          return q > 0 ? <g key={i}><path d={`M${x},${ly + 10} q${side * 14},-4 ${side * 22 * q},-10`} stroke={V.leafD} strokeWidth={5} fill="none" /><Leaf x={x + side * 20} y={ly + 2} s={s * q} rot={side * 62} c={i % 3 === 1 ? V.leafL : V.leaf} /></g> : null;
        })}
        {bunches.map(([gx, gy], i) => <Grapes key={i} x={x + gx} y={gy} s={0.62} kind={kind} p={grapeP} raw={raw} />)}
      </g>
    );
  };

/** One trellised plant: trunk up to the wire, arms along it, leaves above, bunches below. `leaf` and `grape` are 0..1. */
export const Plant: React.FC<{x: number; ground: number; h?: number; span?: number; p?: number; leaf?: number; grape?: number; kind?: Kind; seed: string; s?: number; n?: number; kinds?: Kind[]; raw?: number}> =
  ({x, ground, h = 190, span = 250, p = 1, leaf = 1, grape = 1, kind = 'pale', seed, s = 0.5, n = 13, kinds, raw = 0}) => {
    const wy = ground - h;
    return (
      <g>
        <Draw d={`M${x - 4},${ground} C${x - 22},${ground - h * 0.4} ${x + 16},${ground - h * 0.6} ${x},${wy}`} p={p} c={mixHex(V.trunk, '#000000', 0.35)} w={30 * s + 6} />
        <Draw d={`M${x - 4},${ground} C${x - 22},${ground - h * 0.4} ${x + 16},${ground - h * 0.6} ${x},${wy}`} p={p} c={V.trunk} w={26 * s} />
        <Draw d={`M${x},${wy + 2} C${x - span * 0.2},${wy - 12} ${x - span * 0.3},${wy + 4} ${x - span * 0.5},${wy - 2}`} p={seg(p, 0.5, 1)} c={V.trunk} w={14 * s + 2} />
        <Draw d={`M${x},${wy + 2} C${x + span * 0.2},${wy - 12} ${x + span * 0.3},${wy + 4} ${x + span * 0.5},${wy - 2}`} p={seg(p, 0.5, 1)} c={V.trunk} w={14 * s + 2} />
        {[0, 1, 2].map(i => <Grapes key={'g' + i} x={x + (i - 1) * span * 0.3} y={wy + 26 * s + (i === 1 ? 10 : 0)} s={s * 0.95} kind={kinds ? kinds[i % kinds.length] : kind} p={grape} raw={raw} />)}
        {Array.from({length: n}, (_, i) => {
          const u = (i + 0.5) / n - 0.5, q = seg(leaf, Math.abs(u) * 0.9, Math.abs(u) * 0.9 + 0.5);
          const lx = x + u * span, ly = wy + 4 - (i % 3 === 1 ? 46 * s : i % 3 === 2 ? 12 * s : -8 * s) - rnd(seed + i) * 14 * s;
          return <Leaf key={i} x={lx} y={ly} s={s * (0.85 + 0.3 * rnd(seed + 'z' + i)) * q} rot={u * 90 + (rnd(seed + 'r' + i) - 0.5) * 70 + (i % 4 === 3 ? 150 : 0)} c={[V.leaf, V.leafL, V.leafD, V.leaf][i % 4]} />;
        })}
      </g>
    );
  };
/** Posts, two wires and the ground line of a trellised row. */
export const Trellis: React.FC<{x0: number; x1: number; ground: number; h?: number; posts: number[]; o?: number; soil?: number}> = ({x0, x1, ground, h = 190, posts, o = 1, soil = 46}) => (
  <g opacity={o}>
    <path d={`M${x0},${ground} Q${(x0 + x1) / 2},${ground - 14} ${x1},${ground} L${x1 - 14},${ground + soil} L${x0 + 14},${ground + soil} Z`} fill={V.soil} />
    <path d={`M${x0},${ground} Q${(x0 + x1) / 2},${ground - 14} ${x1},${ground}`} fill="none" stroke={V.soilL} strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <ellipse key={i} cx={x0 + 50 + (i + 0.5 * rnd('s' + i)) * ((x1 - x0 - 90) / 8)} cy={ground + 12 + (i % 3) * 9} rx={13} ry={4} fill={V.soilL} opacity={0.7} />)}
    {posts.map(px => <g key={px}><rect x={px - 7} y={ground - h - 46} width={14} height={h + 52} rx={3} fill={V.wood} /><rect x={px + 1} y={ground - h - 46} width={6} height={h + 52} fill={V.woodD} opacity={0.6} /></g>)}
    {[0, 62].map(k => <line key={k} x1={posts[0]} y1={ground - h + k} x2={posts[posts.length - 1]} y2={ground - h + k} stroke={V.ironL} strokeWidth={2.5} opacity={0.75} />)}
  </g>
);

// ---------------------------------------------------------------- the rosebush
export const Rose: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => s <= 0.01 ? null : (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx={0} cy={-17} rx={18} ry={16} fill={V.rose} stroke={V.roseD} strokeWidth={2} transform={`rotate(${a})`} />)}
    {[36, 108, 180, 252, 324].map(a => <ellipse key={a} cx={0} cy={-10} rx={12} ry={11} fill={V.roseL} stroke={V.roseD} strokeWidth={1.6} transform={`rotate(${a})`} />)}
    <circle r={9} fill={V.rose} stroke={V.roseD} strokeWidth={2} /><path d="M-5,0 a5,5 0 1 1 5,5" fill="none" stroke={V.roseD} strokeWidth={2.4} />
  </g>
);
/** A rosebush at the head of a row, with a wooden plate in front that carries the declaring <T>. */
export const RoseBush: React.FC<{x: number; ground: number; p: number; s?: number; label?: string; plate?: number}> = ({x, ground, p, s = 1, label = '<T>', plate = 1}) => {
  if (p <= 0.01) return null;
  const st: [number, number][] = [[-70, -150], [-34, -212], [6, -236], [44, -196], [78, -140]];
  return (
    <g transform={`translate(${x},${ground}) scale(${s})`}>
      {st.map(([a, b], i) => <Draw key={i} d={`M${a * 0.1},4 C${a * 0.2},${b * 0.4} ${a * 0.8},${b * 0.5} ${a},${b}`} p={seg(p, 0, 0.6)} c="#4f7a3f" w={8} />)}
      {st.flatMap(([a, b], i) => [0.45, 0.62, 0.8].map((t, k) => {
        const q = seg(p, 0.25 + t * 0.3, 0.5 + t * 0.4), sd = (k + i) % 2 ? 1 : -1;
        return <g key={`${i}${k}`} transform={`translate(${a * (0.15 + t * 0.8)},${b * t}) rotate(${sd * 60 + a * 0.3}) scale(${q})`}><path d="M0,0 C-18,-12 -16,-34 0,-48 C16,-34 18,-12 0,0 Z" fill={(k + i) % 2 ? '#4f8a4a' : '#6fa95c'} stroke="#2f5530" strokeWidth={2} /><path d="M0,0 L0,-40" stroke="#a9d08f" strokeWidth={1.6} /></g>;
      }))}
      {st.map(([a, b], i) => <Rose key={i} x={a} y={b - 8} s={1.05 * seg(p, 0.55 + i * 0.06, 0.8 + i * 0.05)} />)}
      {plate > 0.01 ? <g transform={`translate(0,-62) scale(${plate})`}>
        <rect x={-66} y={-36} width={132} height={72} rx={10} fill={V.woodL} stroke={V.woodD} strokeWidth={5} /><path d="M-54,-18 H54 M-54,20 H40" stroke={V.wood} strokeWidth={3} opacity={0.5} />
        <text y={17} textAnchor="middle" fontFamily={monoStack(MONO)} fontWeight={700} fontSize={48} fill="#173c36">{label}</text>
      </g> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the net
/** A bird net hung over a row: top edge at y, sagging between x0 and x1, hem at y1. p drops it into place. */
export const Net: React.FC<{x0: number; x1: number; y: number; y1: number; p: number; sag?: {x: number; d: number}; id: string}> = ({x0, x1, y, y1, p, sag = {x: 0, d: 0}, id}) => {
  if (p <= 0.01) return null;
  const top = (px: number) => y - (1 - p) * 330 + sag.d * Math.exp(-(((px - sag.x) / 110) ** 2)) + 9 * Math.sin(((px - x0) / (x1 - x0)) * Math.PI * 4);
  const n = 40, xs = Array.from({length: n + 1}, (_, i) => x0 + ((x1 - x0) * i) / n);
  const hem = (i: number) => top(xs[i]) + (y1 - y) * p + (i % 4 === 0 ? 10 : 0);
  const rows = 14;
  const L: string[] = [];
  for (let r = 0; r <= rows; r++) for (const dir of [0, 1]) {
    let d = '';
    for (let i = 0; i <= n; i++) { const t = (r + ((i + dir + r) % 2 ? 0.5 : -0.5)) / rows; const tt = Math.max(0, Math.min(1, t)); d += `${i ? 'L' : 'M'}${xs[i].toFixed(1)},${(top(xs[i]) * (1 - tt) + hem(i) * tt).toFixed(1)} `; }
    L.push(d);
  }
  const edge = xs.map((px, i) => `${i ? 'L' : 'M'}${px.toFixed(1)},${top(px).toFixed(1)}`).join(' ');
  return (
    <g key={id} opacity={Math.min(1, p * 2)}>
      {L.map((d, i) => <path key={i} d={d} fill="none" stroke="#dfe6ee" strokeWidth={1.7} opacity={0.5} />)}
      <path d={edge} fill="none" stroke="#eef2f7" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- cooperage
/** A wine barrel on its side (seen from the side), centre (x, y). */
export const Barrel: React.FC<{x: number; y: number; s?: number; rot?: number; label?: string}> = ({x, y, s = 1, rot = 0, label}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-92,-50 Q0,-84 92,-50 L92,50 Q0,84 -92,50 Z" fill={V.wood} stroke={V.woodD} strokeWidth={5} />
    {[-30, -10, 10, 30].map(k => <path key={k} d={`M-92,${k} Q0,${k * 1.7} 92,${k}`} fill="none" stroke={V.woodD} strokeWidth={3} />)}
    <path d="M-92,-50 Q0,-84 92,-50 L92,-30 Q0,-56 -92,-30 Z" fill="#fff" opacity={0.14} /><path d="M-92,30 Q0,58 92,30 L92,50 Q0,84 -92,50 Z" fill="#000" opacity={0.22} />
    {[-78, -42, 42, 78].map(k => { const b = 50 + 17 * (1 - (k / 92) ** 2); return <path key={k} d={`M${k},${-b} Q${k + 7},0 ${k},${b}`} fill="none" stroke={V.iron} strokeWidth={11} />; })}
    {label ? <g><rect x={-36 - label.length * 3} y={-19} width={72 + label.length * 6} height={38} rx={6} fill={V.paper} /><text y={9} textAnchor="middle" fontFamily={monoStack(MONO)} fontWeight={700} fontSize={26} fill="#1f5f55">{label}</text></g> : null}
  </g>
);

/** A basket press. `plate` 0..1 lowers the pressing plate. Basket mouth at (cx, base - 372). */
export const Press: React.FC<{cx: number; base: number; plate: number; name?: number; sign?: number}> = ({cx, base, plate, name = 1, sign = 1}) => {
  const top = base - 350, bot = base - 74, W = 168;
  const py = top - 96 + plate * 150;
  return (
    <g>
      {/* legs and tray */}
      <path d={`M${cx - 190},${base - 30} l-14,62 h30 l12,-62 Z M${cx + 190},${base - 30} l14,62 h-30 l-12,-62 Z`} fill={V.woodD} />
      {/* inside, seen over the rim */}
      <ellipse cx={cx} cy={top} rx={W} ry={26} fill="#20170f" stroke={V.woodD} strokeWidth={5} />
      {/* screw, crossbar, plate */}
      <rect x={cx - 13} y={top - 190} width={26} height={plate * 150 + 100} fill={V.ironL} />
      {Array.from({length: 18}, (_, i) => top - 182 + i * 13).filter(yy => yy < py - 24).map(yy => <path key={yy} d={`M${cx - 15},${yy} l30,-7`} stroke={V.ironD} strokeWidth={4} />)}
      <g transform={`translate(${cx},${top - 196}) scale(${Math.cos(plate * Math.PI * 4) * 0.3 + 0.7},1)`}><rect x={-118} y={-11} width={236} height={20} rx={10} fill={V.iron} /><circle cx={-118} r={15} fill={V.ironL} /><circle cx={118} r={15} fill={V.ironL} /><rect x={-24} y={-20} width={48} height={38} rx={6} fill={V.ironD} /></g>
      <g transform={`translate(${cx},${py})`}><ellipse cx={0} cy={14} rx={W - 18} ry={22} fill={V.woodD} /><ellipse cx={0} cy={0} rx={W - 18} ry={22} fill={V.woodL} stroke={V.woodD} strokeWidth={4} /><rect x={-34} y={-26} width={68} height={24} rx={5} fill={V.wood} stroke={V.woodD} strokeWidth={3} /></g>
      {/* basket front */}
      <path d={`M${cx - W},${top} A${W},26 0 0 0 ${cx + W},${top} L${cx + W},${bot} A${W},26 0 0 1 ${cx - W},${bot} Z`} fill="#1c140d" />
      {Array.from({length: 13}, (_, i) => {
        const a = Math.PI * ((i + 0.5) / 13), a0 = Math.PI * ((i + 0.1) / 13), a1 = Math.PI * ((i + 0.9) / 13);
        const x0 = cx - W * Math.cos(a0), x1 = cx - W * Math.cos(a1), dy = 26 * Math.sin(a);
        return <path key={i} d={`M${x0},${top + dy} L${x1},${top + dy} L${x1},${bot + dy} L${x0},${bot + dy} Z`} fill={mixHex(V.woodD, V.woodL, 0.25 + 0.7 * Math.sin(a) * (i < 7 ? 1 : 0.75))} />;
      })}
      {[0.16, 0.84].map(t => <path key={t} d={`M${cx - W - 3},${top + (bot - top) * t} a${W + 3},26 0 0 0 ${2 * W + 6},0`} fill="none" stroke={V.iron} strokeWidth={17} />)}
      {[0.16, 0.84].map(t => <path key={t} d={`M${cx - W - 3},${top + (bot - top) * t - 5} a${W + 3},26 0 0 0 ${2 * W + 6},0`} fill="none" stroke={V.ironL} strokeWidth={3} opacity={0.7} />)}
      {/* tray and spout */}
      <path d={`M${cx - 222},${base - 72} Q${cx},${base - 4} ${cx + 222},${base - 72} L${cx + 206},${base - 26} Q${cx},${base + 36} ${cx - 206},${base - 26} Z`} fill={V.wood} stroke={V.woodD} strokeWidth={5} />
      <path d={`M${cx + 196},${base - 50} l78,10 l0,22 l-84,-6 Z`} fill={V.iron} stroke={V.ironD} strokeWidth={4} />
      {name > 0 ? <g transform={`translate(${cx},${top + 160}) scale(${name})`}><rect x={-112} y={-34} width={224} height={68} rx={10} fill={V.paper} stroke={V.ink} strokeWidth={3} /><text y={13} textAnchor="middle" fontFamily={monoStack(MONO)} fontSize={40} fontWeight={700} fill="#2a5fae">largest</text></g> : null}
      {sign > 0 ? null : null}
    </g>
  );
};
export const PRESS = (cx: number, base: number) => ({mouth: base - 350, spoutX: cx + 270, spoutY: base - 24});

/** A harvest basket, tilted by `rot`, heaped with grapes. Centre of its mouth at (x, y). */
export const Basket: React.FC<{x: number; y: number; rot?: number; kind?: Kind; s?: number; full?: number}> = ({x, y, rot = 0, kind = 'pale', s = 1, full = 1}) => {
  const [d, m, l] = g3(kind);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-70,-4 C-70,-96 70,-96 70,-4" fill="none" stroke={V.woodD} strokeWidth={10} />
      {full > 0.05 ? Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${(i - 5) * 13},${-8 - 22 * Math.sin((Math.PI * (i + 0.5)) / 11) * full})`}><circle r={15} fill={d} /><circle cx={-1} cy={-1} r={13} fill={m} /><circle cx={-5} cy={-5} r={4} fill={l} /></g>) : null}
      <path d="M-84,-4 L84,-4 L64,84 Q0,98 -64,84 Z" fill={V.woodL} stroke={V.woodD} strokeWidth={4} />
      {[16, 36, 56, 74].map((k, i) => <path key={k} d={`M${-80 + i * 5},${k} Q0,${k + 14} ${80 - i * 5},${k}`} fill="none" stroke={V.woodD} strokeWidth={4} opacity={0.65} />)}
      {[-54, -36, -18, 0, 18, 36, 54].map(k => <path key={k} d={`M${k},0 L${k * 0.8},88`} stroke={V.woodD} strokeWidth={3} opacity={0.5} />)}
      <rect x={-90} y={-12} width={180} height={17} rx={8} fill={V.wood} stroke={V.woodD} strokeWidth={3} />
    </g>
  );
};

/** A stemmed glass; foot at (x, y). level 0..1. */
export const Glass: React.FC<{x: number; y: number; s?: number; level: number; c?: string; id: string}> = ({x, y, s = 1, level, c = V.wine, id}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <clipPath id={id}><path d="M-40,-150 C-52,-92 -34,-60 0,-58 C34,-60 52,-92 40,-150 Z" /></clipPath>
    <rect x={-60} y={-58 - 78 * level} width={120} height={90} fill={c} opacity={level > 0 ? 0.92 : 0} clipPath={`url(#${id})`} />
    <path d="M-40,-150 C-52,-92 -34,-60 0,-58 C34,-60 52,-92 40,-150 Z" fill={rgba('#dfeaf5', 0.09)} stroke="#cfdbe8" strokeWidth={4} />
    <path d="M0,-58 L0,-6" stroke="#cfdbe8" strokeWidth={6} /><ellipse cx={0} cy={-3} rx={34} ry={7} fill={rgba('#dfeaf5', 0.25)} stroke="#cfdbe8" strokeWidth={3.5} />
    <path d="M-30,-136 C-36,-104 -28,-84 -18,-76" stroke="#fff" strokeWidth={4} fill="none" opacity={0.55} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- bottles
/** A bottle standing on (x, y), w wide and h tall. `level` fills clear glass; leave it out for a dark full bottle. */
export const Bottle: React.FC<{x: number; y: number; w?: number; h?: number; glass?: string; level?: number; liquid?: string; label?: React.ReactNode; labelS?: number; ry?: number; labelC?: string; cap?: string; id?: string; cork?: boolean}> =
  ({x, y, w = 96, h = 300, glass = V.glass, level, liquid = V.wine, label, labelS = 32, ry = 10, labelC = V.ink, cap = '#8d2f43', id = 'b', cork = true}) => {
    const n = w * 0.17, sh = h * 0.36;
    const d = `M${-w / 2},0 L${-w / 2},${-h + sh + w * 0.3} C${-w / 2},${-h + sh - w * 0.18} ${-n},${-h + sh - w * 0.06} ${-n},${-h + sh * 0.55} L${-n},${-h} L${n},${-h} L${n},${-h + sh * 0.55} C${n},${-h + sh - w * 0.06} ${w / 2},${-h + sh - w * 0.18} ${w / 2},${-h + sh + w * 0.3} L${w / 2},0 A${w / 2},${ry} 0 0 1 ${-w / 2},0 Z`;
    const clear = level !== undefined;
    return (
      <g transform={`translate(${x},${y})`}>
        <path d={d} fill={clear ? rgba('#cfe0ea', 0.1) : glass} stroke={clear ? '#c5d3df' : mixHex(glass, '#000000', 0.45)} strokeWidth={4} />
        {clear ? <><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h * level!} width={w} height={h * level! + 20} fill={liquid} opacity={0.9} />{level! > 0.01 ? <rect x={-w / 2} y={-h * level!} width={w} height={5} fill="#fff" opacity={0.45} /> : null}</g></> : null}
        <path d={`M${-w * 0.33},${-h * 0.06} L${-w * 0.33},${-h + sh + w * 0.35}`} stroke="#fff" strokeWidth={w * 0.07} opacity={0.28} strokeLinecap="round" />
        <path d={`M${w * 0.3},0 L${w * 0.3},${-h + sh + w * 0.3} L${w * 0.5},${-h + sh + w * 0.35} L${w * 0.5},0 Z`} fill="#000" opacity={clear ? 0.06 : 0.22} />
        {cork ? <rect x={-n - 3} y={-h - 4} width={2 * n + 6} height={h * 0.13} rx={3} fill={cap} /> : <rect x={-n - 4} y={-h - 3} width={2 * n + 8} height={9} rx={3} fill={clear ? '#c5d3df' : glass} />}
        {label ? <g><rect x={-w / 2 + 3} y={-h * 0.42} width={w - 6} height={h * 0.28} fill={V.paper} /><rect x={-w / 2 + 3} y={-h * 0.42} width={w - 6} height={5} fill={C.gold} /><text x={0} y={-h * 0.28 + labelS * 0.36} textAnchor="middle" fontFamily={monoStack(MONO)} fontSize={labelS} fontWeight={700} fill={labelC}>{label}</text></g> : null}
      </g>
    );
  };

// ---------------------------------------------------------------- people
/** A picker seen from the side: hat, bent back, one arm out to the vine, a basket on the hip. Feet at (x, y). flip = faces left. */
export const Picker: React.FC<{x: number; y: number; shirt: string; s?: number; flip?: boolean; reach?: number; kind?: Kind; full?: number; tag?: string; tagO?: number; o?: number}> = ({x, y, shirt, s = 1, flip, reach = 0, kind = 'pale', full = 0, tag, tagO = 1, o = 1}) => {
  const [d, m, l] = g3(kind);
  const ax = 66 + 12 * reach, ay = -150 - 26 * reach;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <g transform={flip ? 'scale(-1,1)' : undefined}>
        <ellipse cx={0} cy={2} rx={52} ry={8} fill="#000" opacity={0.3} />
        <path d="M-20,0 L-16,-66 L-2,-92 L14,-66 L22,0 L8,0 L0,-54 L-8,0 Z" fill="#33405a" stroke="#1d2536" strokeWidth={3} strokeLinejoin="round" />
        <path d="M-24,-78 C-34,-130 -14,-168 14,-172 C32,-170 34,-146 26,-120 L18,-78 Z" fill={shirt} stroke={mixHex(shirt, '#000000', 0.4)} strokeWidth={3} />
        <path d={`M14,-152 Q44,-138 ${ax},${ay}`} fill="none" stroke={mixHex(shirt, '#000000', 0.15)} strokeWidth={17} strokeLinecap="round" /><circle cx={ax + 4} cy={ay - 2} r={9} fill="#d8b894" />
        <circle cx={26} cy={-192} r={21} fill="#d8b894" /><path d="M-8,-198 Q26,-222 62,-196 L52,-194 Q26,-204 2,-192 Z" fill={V.woodL} stroke={V.woodD} strokeWidth={2.5} /><path d="M6,-204 Q12,-232 32,-230 Q48,-226 48,-204 Q26,-212 6,-204 Z" fill={V.woodL} stroke={V.woodD} strokeWidth={2.5} />
        {full > 0 ? [0, 1, 2, 3, 4, 5].map(i => <g key={i} transform={`translate(${-64 + i * 11},${-84 - 12 * full * Math.sin((Math.PI * (i + 0.5)) / 6)})`}><circle r={10 * Math.min(1, full * 2)} fill={d} /><circle r={8 * Math.min(1, full * 2)} fill={m} /><circle cx={-3} cy={-3} r={2.6 * full} fill={l} /></g>) : null}
        <path d="M-76,-82 L2,-82 L-8,-36 Q-36,-28 -66,-36 Z" fill={V.woodL} stroke={V.woodD} strokeWidth={3} /><path d="M-72,-66 Q-36,-58 -2,-66 M-69,-50 Q-36,-42 -5,-50" stroke={V.woodD} strokeWidth={2.5} fill="none" />
      </g>
      {tag ? <g opacity={tagO} transform={`translate(0,-128)`}><circle r={21} fill={C.bg} stroke={shirt} strokeWidth={3} /><text y={10} textAnchor="middle" fontFamily={monoStack(MONO)} fontWeight={700} fontSize={28} fill={shirt}>{tag}</text></g> : null}
    </g>
  );
};
