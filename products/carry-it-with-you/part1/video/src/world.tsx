// Carry It With You's world: a dive boat, its trays, and a diver. Drawings only; state comes in as props.
// The boat's deck is a scope, a tray on it is a variable, the diver is a closure.
// A hose from the boat means a borrow; a tank on the diver's back means ownership.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';

export const mono = monoStack(MONO);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
/** Mix two hex colours. */
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
export const W = {
  sky0: '#171b23', sky1: '#33495a', sea0: '#23727f', sea1: '#12475a', sea2: '#0a2434', foam: '#bfe6e6',
  hull: '#ece5d6', hullD: '#b8b09e', band: '#cf5f3f', keel: '#7a352b', wood: '#a3713f', woodL: '#cb9a61', woodD: '#68431f',
  suit: '#47566f', suitL: '#6d7f9e', suitD: '#2b3546', trim: '#f08a4b', glass: '#bfe9f2', steel: '#8d98a8', steelL: '#cfd6df', steelD: '#4b5566',
  sand: '#8a7a5c', sandD: '#5b5140', shirtR: '#d9534a', shirtB: '#4c86d8', rubber: '#1d232e',
};
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** One line of Rust, painted, placed by its left edge and the top of its line box. */
export const Ln: React.FC<{x: number; y: number; s?: number; t: string; o?: number; w?: number; style?: React.CSSProperties}> = ({x, y, s = 28, t, o = 1, w = 500, style}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.4, whiteSpace: 'pre', color: R.ident, opacity: o, ...style}}>{paintRust(t)}</div>
);

// ---------------------------------------------------------------------------------------- the sea
export const waveY = (x: number, f: number, y: number, a = 5) => y + a * Math.sin(x / 92 + f / 21) + a * 0.5 * Math.sin(x / 41 - f / 15);
const wave = (f: number, y: number, a = 5, x0 = -80, x1 = 2000) => Array.from({length: Math.ceil((x1 - x0) / 26) + 1}, (_, i) => { const x = x0 + i * 26; return `${i ? 'L' : 'M'}${x},${waveY(x, f, y, a).toFixed(1)}`; }).join(' ');
/** Sky, water and (with `bed`) the sea bed. y is the waterline; y < -100 puts the whole frame under water. */
export const Sea: React.FC<{y: number; f: number; bed?: number; rays?: number; dim?: number; a?: number}> = ({y, f, bed, rays = 1, dim = 0, a = 5}) => {
  const id = useUid();
  const top = Math.max(-80, y);
  return (
    <g>
      <defs>
        <linearGradient id={id + 'k'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={W.sky0} /><stop offset="1" stopColor={W.sky1} /></linearGradient>
        <linearGradient id={id + 'w'} x1="0" x2="0" y1={top} y2={1120} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={y < -60 ? '#175366' : W.sea0} /><stop offset="0.28" stopColor={W.sea1} /><stop offset="1" stopColor={W.sea2} /></linearGradient>
        <linearGradient id={id + 'r'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d8fbff" stopOpacity={0.17 * rays} /><stop offset="1" stopColor="#d8fbff" stopOpacity={0} /></linearGradient>
        <linearGradient id={id + 'b'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={W.sand} /><stop offset="1" stopColor={W.sandD} /></linearGradient>
      </defs>
      {y > -60 ? <>
        <rect x={-80} y={-80} width={2080} height={y + 100} fill={`url(#${id}k)`} />
        <path d={`M-80,${y + 12} L-80,${y - 22} Q120,${y - 48} 320,${y - 24} T760,${y - 18} T1240,${y - 16} Q1500,${y - 46} 1720,${y - 20} T2000,${y - 26} L2000,${y + 12} Z`} fill="#24343f" opacity={0.8} />
      </> : null}
      <path d={`${wave(f, y, a)} L2000,1160 L-80,1160 Z`} fill={`url(#${id}w)`} />
      {[180, 520, 900, 1320, 1690].map((x, i) => { const d = 26 * Math.sin(f / 70 + i * 1.7), w = 70 + 46 * rnd('ray' + i); return <polygon key={i} points={`${x + d},${top + 6} ${x + w + d},${top + 6} ${x + w * 2.4 + 150 + d * 2},${top + 620} ${x + 90 + d * 2},${top + 620}`} fill={`url(#${id}r)`} />; })}
      {Array.from({length: 34}, (_, i) => { const x = 1960 * rnd('mx' + i), yy = top + 60 + ((1000 * rnd('my' + i) + f * (0.18 + 0.2 * rnd('mv' + i))) % Math.max(80, 1080 - top)); return <circle key={i} cx={x + 8 * Math.sin(f / 40 + i)} cy={yy} r={1.4 + 1.6 * rnd('mr' + i)} fill="#cfeef0" opacity={0.2} />; })}
      {bed !== undefined ? <g>
        <path d={`M-80,${bed + 18} Q160,${bed - 22} 430,${bed + 6} T960,${bed} T1500,${bed + 10} T2000,${bed - 6} L2000,1170 L-80,1170 Z`} fill={`url(#${id}b)`} />
        <path d={`M-80,${bed + 18} Q160,${bed - 22} 430,${bed + 6} T960,${bed} T1500,${bed + 10} T2000,${bed - 6}`} fill="none" stroke="#b5a37d" strokeWidth={4} opacity={0.7} />
        {Array.from({length: 22}, (_, i) => { const x = 1960 * rnd('rp' + i), yy = bed + 26 + (1080 - bed) * 0.8 * rnd('rq' + i); return <path key={i} d={`M${x},${yy} q26,-8 52,0 t52,0`} fill="none" stroke="#4a4234" strokeWidth={3} opacity={0.5} />; })}
      </g> : null}
      {dim ? <rect x={-80} y={-80} width={2080} height={1260} fill="#06131c" opacity={dim} /> : null}
    </g>
  );
};
/** The surface line, drawn after the boat so the water laps its hull. */
export const Surface: React.FC<{y: number; f: number; a?: number; x0?: number; x1?: number}> = ({y, f, a = 5, x0, x1}) => (
  <g><path d={wave(f, y + 5, a, x0, x1)} fill="none" stroke={W.sea0} strokeWidth={14} opacity={0.75} /><path d={wave(f, y, a, x0, x1)} fill="none" stroke={W.foam} strokeWidth={4} opacity={0.75} /></g>
);
export const Kelp: React.FC<{x: number; y: number; h?: number; f: number; c?: string}> = ({x, y, h = 180, f, c = '#2f6f58'}) => (
  <g>{[-18, 4, 24].map((d, k) => { const q = h * (1 - 0.2 * k), w = (t: number) => Math.sin(f / 34 + t * 3 + k) * 15 * t;
    const L = Array.from({length: 9}, (_, i) => { const t = i / 8; return [x + d + w(t), y - q * t] as const; });
    return <g key={k}><path d={'M' + L.map(p => p.join(',')).join(' L')} fill="none" stroke={k % 2 ? lt(c, 0.12) : c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      {L.slice(1).map((p, i) => <ellipse key={i} cx={p[0] + (i % 2 ? 13 : -13)} cy={p[1]} rx={15} ry={6} fill={k % 2 ? lt(c, 0.12) : c} transform={`rotate(${i % 2 ? -28 : 28} ${p[0]} ${p[1]})`} />)}</g>; })}</g>
);
export const Rock: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#4d5a66'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-90,10 Q-96,-40 -52,-58 Q-10,-92 34,-62 Q92,-50 94,10 Z" fill={c} /><path d="M-52,-58 Q-10,-92 34,-62 Q10,-50 -8,-28 Q-30,-40 -52,-58 Z" fill={lt(c, 0.18)} /><path d="M34,-62 Q92,-50 94,10 L30,10 Q44,-26 34,-62 Z" fill={dk(c, 0.25)} /></g>
);
/** Bubbles rising from a point, from frame f0 on (or a steady stream with loop). */
export const Bubbles: React.FC<{x: number; y: number; f: number; n?: number; top?: number; loop?: number; seed?: string; s?: number}> = ({x, y, f, n = 8, top = 0, loop = 70, seed = 'b', s = 1}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const t = ((f + i * (loop / n)) % loop) / loop; if (f < 0) return null;
    const yy = y - t * 190 * s; if (yy < top) return null;
    const r = (3 + 6 * rnd(seed + i)) * (0.6 + 0.6 * t) * s;
    return <g key={i} opacity={Math.min(1, t * 6) * (1 - t * 0.8)}><circle cx={x + Math.sin(f / 9 + i * 2) * 7 + (rnd(seed + 'x' + i) - 0.5) * 22 * s} cy={yy} r={r} fill={rgba('#dff8fb', 0.22)} stroke="#e8fbfd" strokeWidth={1.8} /></g>;
  })}</g>
);
/** A splash at the surface: p 0..1. */
export const Splash: React.FC<{x: number; y: number; p: number; s?: number}> = ({x, y, p, s = 1}) => p <= 0 || p >= 1 ? null : (
  <g opacity={1 - p * p}>{Array.from({length: 22}, (_, i) => { const a = -Math.PI * (0.12 + 0.76 * (i / 21)), v = (110 + 130 * rnd('sp' + i)) * s; const px = x + Math.cos(a) * v * p * 1.1, py = y + Math.sin(a) * v * p * 2 + 260 * s * p * p; return <circle key={i} cx={px} cy={Math.min(py, y + 8)} r={(4 + 7 * rnd('sr' + i)) * s * (1 - p * 0.5)} fill={i % 3 ? '#d6f3f4' : '#ffffff'} />; })}
    <ellipse cx={x} cy={y + 2} rx={30 + 190 * s * p} ry={5 + 11 * p} fill="none" stroke="#dff6f7" strokeWidth={5} /></g>
);

// ---------------------------------------------------------------------------------------- the boat
/** The dive boat, bow to the left. (x, y) is the waterline amidships; deck top is at y - 96 s. aft: length of the open deck. */
export const DECK = -96;
export const Boat: React.FC<{x: number; y: number; s?: number; rock?: number; aft?: number; name?: string; nameS?: number; nameX?: number; hullText?: React.ReactNode; f?: number; smoke?: number; children?: React.ReactNode}> = ({x, y, s = 1, rock = 0, aft = 430, name, nameS = 40, nameX, hullText, f = 0, smoke = 0, children}) => {
  const id = useUid();
  const st = aft;
  const body = `M-452,-150 C-400,-112 -300,-97 -180,-96 L${st},-96 L${st - 8},-8 Q${st - 22},44 ${st - 90},48 L-236,48 C-330,40 -410,-40 -452,-150 Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rock}) scale(${s})`}>
      <defs>
        <clipPath id={id}><path d={body} /></clipPath>
        <linearGradient id={id + 'h'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f8f3e7" /><stop offset="0.5" stopColor={W.hull} /><stop offset="1" stopColor={W.hullD} /></linearGradient>
        <linearGradient id={id + 'g'} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#9fd0dd" /><stop offset="0.5" stopColor="#5c93a8" /><stop offset="1" stopColor="#3c6a80" /></linearGradient>
      </defs>
      {/* wheelhouse, exhaust and mast */}
      {smoke > 0 ? Array.from({length: 9}, (_, i) => { const t = ((f * 1.3 + i * 8) % 72) / 72; return <circle key={i} cx={-104 + t * 130} cy={-318 - t * 74 - 6 * Math.sin(i)} r={9 + 24 * t} fill="#aeb8c2" opacity={0.42 * (1 - t) * smoke} />; }) : null}
      <rect x={-113} y={-322} width={17} height={60} rx={4} fill={W.steelD} /><rect x={-117} y={-326} width={25} height={12} rx={4} fill="#252c37" />
      <rect x={-228} y={-372} width={9} height={110} fill={W.steelD} /><circle cx={-224} cy={-376} r={9} fill={C.gold} />
      <path d="M-219,-366 L-160,-352 L-219,-334 Z" fill={W.band} />
      <path d="M-304,-100 L-286,-262 L-78,-262 L-70,-96 Z" fill={W.hull} /><path d="M-128,-262 L-78,-262 L-70,-96 L-128,-96 Z" fill="#000" opacity={0.13} />
      <path d="M-316,-262 L-296,-284 L-62,-284 L-54,-262 Z" fill={W.band} /><path d="M-316,-262 L-54,-262 L-54,-254 L-316,-254 Z" fill={dk(W.band, 0.35)} />
      <path d="M-276,-240 L-222,-240 L-222,-180 L-283,-180 Z" fill={`url(#${id}g)`} stroke={W.steelD} strokeWidth={5} /><rect x={-206} y={-240} width={62} height={60} fill={`url(#${id}g)`} stroke={W.steelD} strokeWidth={5} />
      <path d="M-268,-186 L-246,-236 L-236,-236 L-258,-186 Z M-192,-186 L-170,-236 L-160,-236 L-182,-186 Z" fill="#fff" opacity={0.35} />
      <path d="M-124,-96 L-124,-236 L-88,-236 L-84,-96 Z" fill={W.wood} stroke={W.woodD} strokeWidth={4} /><circle cx={-94} cy={-160} r={5} fill={C.gold} />
      {/* bow rail */}
      <path d="M-436,-196 C-392,-166 -350,-152 -312,-150" fill="none" stroke={W.steelL} strokeWidth={6} strokeLinecap="round" />
      {[[-424, -188, -140], [-380, -166, -119], [-336, -153, -108]].map(([a, b, c], i) => <line key={i} x1={a} x2={a} y1={b} y2={c} stroke={W.steelL} strokeWidth={5} />)}
      {children}
      {/* hull */}
      <path d={body} fill={`url(#${id}h)`} />
      <g clipPath={`url(#${id})`}>
        <rect x={-470} y={-4} width={st + 500} height={70} fill={W.keel} />
        <rect x={-470} y={-12} width={st + 500} height={12} fill={W.band} />
        <path d={`M-470,6 L${st},6 L${st},60 L-470,60 Z`} fill={W.sea1} opacity={0.62} />
        <path d={`M-452,-150 C-400,-112 -300,-97 -180,-96 L${st},-96`} fill="none" stroke={W.wood} strokeWidth={20} />
        {Array.from({length: 4}, (_, i) => <path key={i} d={`M-420,${-70 + i * 18} L${st},${-70 + i * 18}`} stroke="#000" strokeWidth={1.6} opacity={0.1} />)}
      </g>
      <path d={`M-458,-158 C-402,-116 -300,-101 -180,-100 L${st + 8},-100 L${st + 8},-88 L-180,-88 C-300,-89 -390,-102 -446,-138 Z`} fill={W.woodL} /><path d={`M-180,-91 L${st + 8},-91 L${st + 8},-87 L-180,-87 Z`} fill={W.woodD} />
      <circle cx={-382} cy={-72} r={11} fill={W.steelD} /><circle cx={-382} cy={-72} r={5} fill="#171b22" />
      {name ? <Tx x={nameX ?? (st - 120) / 2} y={-32} s={nameS} m c="#2c3340">{name}</Tx> : null}
      {hullText}
    </g>
  );
};
/** Point on the boat, in frame coordinates. */
export const onBoat = (b: {x: number; y: number; s?: number; rock?: number}, px: number, py: number) => {
  const s = b.s ?? 1, a = (b.rock ?? 0) * Math.PI / 180;
  return [b.x + s * (px * Math.cos(a) - py * Math.sin(a)), b.y + s * (px * Math.sin(a) + py * Math.cos(a))] as [number, number];
};

// ---------------------------------------------------------------------------------------- trays and what's in them
/** A gold tile with a value on it, centred on x, standing on y. */
export const Tile: React.FC<{x: number; y: number; t: string; s?: number; c?: string; o?: number; w?: number}> = ({x, y, t, s = 1, c = C.gold, o = 1, w}) => {
  const ww = w ?? Math.max(44, t.length * 22 + 20);
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><rect x={-ww / 2 + 3} y={-49} width={ww} height={52} rx={8} fill="#000" opacity={0.28} /><rect x={-ww / 2} y={-52} width={ww} height={52} rx={8} fill={c} /><rect x={-ww / 2} y={-52} width={ww} height={17} rx={8} fill="#fff" opacity={0.25} /><Tx x={0} y={-13} s={36} m c="#241a08">{t}</Tx></g>;
};
/** An open wooden tray, front view; (x, y) is the middle of its base. Contents (children) are drawn behind the front board, base at y = -16. */
export const Tray: React.FC<{x: number; y: number; w?: number; h?: number; s?: number; label?: string; ls?: number; c?: string; o?: number; rot?: number; children?: React.ReactNode}> = ({x, y, w = 200, h = 62, s = 1, label, ls = 32, c = W.wood, o = 1, rot = 0, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d={`M${-w / 2 + 14},${-h - 18} L${w / 2 - 14},${-h - 18} L${w / 2},${-h + 4} L${-w / 2},${-h + 4} Z`} fill={dk(c, 0.55)} />
    {children}
    <path d={`M${-w / 2},${-h} L${w / 2},${-h} L${w / 2 - 6},0 L${-w / 2 + 6},0 Z`} fill={c} />
    <path d={`M${-w / 2},${-h} L${w / 2},${-h} L${w / 2 - 1},${-h + 9} L${-w / 2 + 1},${-h + 9} Z`} fill={lt(c, 0.28)} />
    <path d={`M${-w / 2 + 4},${-h / 2 + 5} L${w / 2 - 4},${-h / 2 + 5}`} stroke={dk(c, 0.4)} strokeWidth={2.5} opacity={0.6} />
    <path d={`M${w / 2 - 22},${-h} L${w / 2},${-h} L${w / 2 - 6},0 L${w / 2 - 26},0 Z`} fill="#000" opacity={0.17} />
    {[-1, 1].map(k => <g key={k}><circle cx={k * (w / 2 - 14)} cy={-h + 20} r={3.4} fill={dk(c, 0.6)} /><circle cx={k * (w / 2 - 16)} cy={-12} r={3.4} fill={dk(c, 0.6)} /></g>)}
    {label ? <><rect x={-(label.length * ls * 0.6 + 26) / 2} y={-h / 2 - ls * 0.62 + 3} width={label.length * ls * 0.6 + 26} height={ls * 1.28} rx={6} fill="#f1e8d3" /><Tx x={0} y={-h / 2 + ls * 0.36 + 3} s={ls} m c="#2a2a30">{label}</Tx></> : null}
  </g>
);
/** The list in its tray: tiles standing behind the front board. */
export const ListTray: React.FC<{x: number; y: number; s?: number; vals?: string[]; label?: string; o?: number; w?: number; slots?: number; rot?: number; extra?: React.ReactNode}> = ({x, y, s = 1, vals = ['1', '2', '3'], label = 'list', o = 1, w, slots, rot, extra}) => {
  const n = slots ?? vals.length, ww = w ?? n * 58 + 40;
  return <Tray x={x} y={y} s={s} w={ww} label={label} o={o} rot={rot}>{vals.map((v, i) => <Tile key={i} x={(i - (n - 1) / 2) * 58} y={-44} t={v} />)}{extra}</Tray>;
};
/** A T-shirt, centred on (x, y), about 200 x 210 at s = 1. */
export const Shirt: React.FC<{x: number; y: number; s?: number; c?: string; rot?: number; o?: number; hanger?: boolean}> = ({x, y, s = 1, c = W.shirtB, rot = 0, o = 1, hanger}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {hanger ? <path d="M-62,-88 L0,-122 L62,-88 M0,-122 L0,-134 C0,-146 18,-146 18,-158 C18,-174 -8,-174 -10,-158" fill="none" stroke={W.steelL} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /> : null}
    <path d="M-34,-98 Q0,-78 34,-98 L74,-82 L108,-18 L70,4 L60,-14 L64,100 Q0,114 -64,100 L-60,-14 L-70,4 L-108,-18 L-74,-82 Z" fill={c} />
    <path d="M-34,-98 Q0,-78 34,-98 Q22,-64 0,-64 Q-22,-64 -34,-98 Z" fill={dk(c, 0.42)} /><path d="M-34,-98 Q0,-58 34,-98" fill="none" stroke={lt(c, 0.3)} strokeWidth={7} strokeLinecap="round" />
    <path d="M60,-14 L64,100 Q36,108 12,109 Q42,40 40,-30 Z" fill="#000" opacity={0.17} /><path d="M74,-82 L108,-18 L70,4 L58,-24 Z" fill="#000" opacity={0.12} />
    <path d="M-58,-24 Q-62,-42 -54,-60 M58,-24 Q62,-42 54,-60" fill="none" stroke={dk(c, 0.35)} strokeWidth={4} strokeLinecap="round" />
    <path d="M-36,40 Q-20,60 -26,96 M-8,56 Q4,74 -2,102 M28,34 Q16,58 26,92" fill="none" stroke={dk(c, 0.28)} strokeWidth={4} strokeLinecap="round" opacity={0.75} />
    <path d="M-63,88 Q0,102 63,88" fill="none" stroke={dk(c, 0.3)} strokeWidth={3} strokeDasharray="7 5" /><path d="M-74,-62 L-92,-26" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.22} />
  </g>
);

// ---------------------------------------------------------------------------------------- the diver
type P2 = [number, number];
const elbow = (a: P2, b: P2, l1: number, l2: number, bend: number): P2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), n = Math.hypot(dx, dy) || 1;
  return [a[0] + dx / n * k - dy / n * h * bend, a[1] + dy / n * k + dx / n * h * bend];
};
const rad = (d: number) => d * Math.PI / 180;
export type DiverAt = {x: number; y: number; s?: number; rot?: number; flip?: boolean};
/** Torso coordinates (hip at 0,0; shoulders at 118,0; back towards -y) to frame coordinates, and back. */
export const diverPt = (d: DiverAt, p: P2): P2 => {
  const s = d.s ?? 1, a = rad(d.rot ?? 0), x = (p[0] * Math.cos(a) - p[1] * Math.sin(a)) * s, y = (p[0] * Math.sin(a) + p[1] * Math.cos(a)) * s;
  return [d.x + (d.flip ? -x : x), d.y + y];
};
const toTorso = (d: DiverAt, p: P2): P2 => {
  const s = d.s ?? 1, a = -rad(d.rot ?? 0), x = (d.flip ? -(p[0] - d.x) : p[0] - d.x) / s, y = (p[1] - d.y) / s;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
export const BACK: P2 = [92, -34];   // where the hose clips on
export const TANK: P2 = [58, -62];   // the tank's centre
export type DiverProps = DiverAt & {
  kick?: number;                      // swimming: kick phase, radians
  legs?: [P2, P2];                    // [thigh, shin] angles from the torso's own +x, degrees: 180 = straight back
  foot?: number;                      // foot angle from the shin: 0 trailing, -90 standing
  head?: number; hl?: P2; hr?: P2;    // hand targets in frame coordinates (far hand, near hand)
  bend?: [number, number]; o?: number;
  tank?: string | true; turn?: number; tankS?: number;  // contents read through the gauge window; turn 0 = facing us, 1 = turned away
  lamp?: number; slate?: boolean; children?: React.ReactNode;
};
/** A brass tank lying on its side, centred on 0,0, with its contents in the gauge window. turn: 0 the window faces us, 1 it's turned away. */
export const TankArt: React.FC<{t: string; turn?: number; hose?: boolean; flip?: boolean; straps?: boolean; w?: number}> = ({t, turn = 0, hose, flip, straps, w}) => {
  const id = useUid(), tw = w ?? Math.max(150, t.length * 22 + 62), show = Math.cos(clamp01(turn) * Math.PI / 2);
  return <g>
    <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b97c25" /><stop offset="0.3" stopColor="#ffdf9d" /><stop offset="0.62" stopColor="#e7a53f" /><stop offset="1" stopColor="#7c4f14" /></linearGradient></defs>
    <path d={`M${tw / 2 - 4},-6 L${tw / 2 + 18},-6 L${tw / 2 + 18},-14 L${tw / 2 + 30},-14 L${tw / 2 + 30},14 L${tw / 2 + 18},14 L${tw / 2 + 18},6 L${tw / 2 - 4},6 Z`} fill={W.steel} />
    {hose ? <path d={`M${tw / 2 + 26},4 C${tw / 2 + 62},20 144,44 144,66`} fill="none" stroke="#12161e" strokeWidth={8} strokeLinecap="round" /> : null}
    <rect x={-tw / 2} y={-28} width={tw} height={56} rx={26} fill={`url(#${id})`} /><rect x={-tw / 2 + 16} y={-28} width={9} height={56} fill="#5a3a10" opacity={0.55} /><rect x={tw / 2 - 25} y={-28} width={9} height={56} fill="#5a3a10" opacity={0.55} />
    {show > 0.06 ? <g transform={`translate(0,${-23 * (1 - show)}) scale(1,${show})`}><rect x={-tw / 2 + 31} y={-19} width={tw - 62} height={38} rx={10} fill="#14181f" stroke="#fff3d4" strokeWidth={3} /><g transform={flip ? 'scale(-1,1)' : undefined}><Tx x={0} y={10} s={28} m c={C.gold}>{t}</Tx></g></g> : null}
    {straps ? <><rect x={-40} y={24} width={12} height={22} fill="#12161e" /><rect x={30} y={24} width={12} height={22} fill="#12161e" /></> : null}
  </g>;
};
/** The diver: wetsuit, hood, mask, fins; no face. x, y is the hip. rot 0 = swimming right, -90 = upright, facing right. */
export const Diver: React.FC<DiverProps> = (p) => {
  const {x, y, s = 1, rot = 0, flip, kick, foot = 0, head = 0, bend = [1, 1], o = 1, tank, turn = 0, lamp = 0} = p;
  const id = useUid();
  const k = kick === undefined ? 0 : Math.sin(kick);
  const legs: [P2, P2] = p.legs ?? [[180 - 13 * k, 180 - 13 * k + 12 * Math.cos(kick ?? 1.6) - 6], [180 + 13 * k, 180 + 13 * k - 12 * Math.cos(kick ?? 1.6) - 6]];
  const sh: P2 = [112, 2];
  const hl = p.hl ? toTorso(p, p.hl) : [196, 64] as P2, hr = p.hr ? toTorso(p, p.hr) : [176, 78] as P2;
  const arm = (h0: P2, b: number, c: string, far: boolean) => {
    const d = Math.hypot(h0[0] - sh[0], h0[1] - sh[1]), m = 126, h: P2 = d > m ? [sh[0] + (h0[0] - sh[0]) * m / d, sh[1] + (h0[1] - sh[1]) * m / d] : h0;
    const e = elbow(sh, h, 64, 64, b), an = Math.atan2(h[1] - e[1], h[0] - e[0]);
    return <g>
      <path d={`M${sh[0]},${sh[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}`} fill="none" stroke={c} strokeWidth={27} strokeLinecap="round" strokeLinejoin="round" />
      {far ? null : <path d={`M${sh[0] - 2},${sh[1] - 6} L${e[0] - 1},${e[1] - 6}`} fill="none" stroke={W.suitL} strokeWidth={5} strokeLinecap="round" opacity={0.8} />}
      <path d={`M${h[0] - 25 * Math.cos(an)},${h[1] - 25 * Math.sin(an)} L${h[0] - 14 * Math.cos(an)},${h[1] - 14 * Math.sin(an)}`} stroke={W.trim} strokeWidth={28} opacity={far ? 0.6 : 1} />
      <g transform={`translate(${h[0]},${h[1]}) rotate(${an * 180 / Math.PI})`}><path d="M-14,-13 L4,-13 Q22,-11 23,-3 Q24,9 8,13 L-14,13 Z" fill={far ? '#151a23' : W.rubber} /><path d="M-2,-11 Q6,-22 13,-17 Q13,-9 6,-5 Z" fill={far ? '#151a23' : '#2b3341'} /></g>
    </g>;
  };
  const leg = ([a, b]: P2, c: string, far: boolean) => {
    const hx = 4, kn: P2 = [hx + 78 * Math.cos(rad(a)), 78 * Math.sin(rad(a))], an: P2 = [kn[0] + 76 * Math.cos(rad(b)), kn[1] + 76 * Math.sin(rad(b))];
    return <g>
      <g transform={`translate(${an[0]},${an[1]}) rotate(${b + foot})`}>
        <path d="M-14,-14 Q6,-17 22,-13 L98,-27 Q114,0 98,27 L22,13 Q4,17 -14,14 Z" fill={far ? dk(W.trim, 0.45) : W.trim} /><path d="M30,-8 L98,-15 M32,0 L104,0 M30,8 L98,15" stroke={dk(W.trim, far ? 0.6 : 0.32)} strokeWidth={4} strokeLinecap="round" />
        <path d="M-14,-14 Q6,-17 24,-12 L24,12 Q4,17 -14,14 Z" fill={W.rubber} />
      </g>
      <path d={`M${hx},0 L${kn[0]},${kn[1]}`} stroke={c} strokeWidth={40} strokeLinecap="round" /><path d={`M${kn[0]},${kn[1]} L${an[0]},${an[1]}`} stroke={c} strokeWidth={30} strokeLinecap="round" />
      {far ? null : <path d={`M${kn[0] - 6},${kn[1]} L${kn[0] + 8},${kn[1]}`} stroke={W.suitD} strokeWidth={30} opacity={0.55} />}
    </g>;
  };
  const tl = tank === true ? '' : tank ?? '';
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s}) rotate(${rot})`} opacity={o}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={W.suitL} /><stop offset="0.45" stopColor={W.suit} /><stop offset="1" stopColor={W.suitD} /></linearGradient>
      </defs>
      {arm(hl, bend[0], W.suitD, true)}
      {leg(legs[1], W.suitD, true)}
      {leg(legs[0], W.suit, false)}
      {tank ? <g transform={`translate(${TANK[0]},${TANK[1]}) scale(${p.tankS ?? 1})`}><TankArt t={tl} turn={turn} hose flip={flip} straps /></g> : null}
      {/* torso */}
      <path d="M-18,-22 C10,-30 50,-32 84,-34 C112,-36 132,-24 134,-2 C135,22 116,34 88,35 C52,36 14,30 -18,22 Q-28,0 -18,-22 Z" fill={`url(#${id})`} />
      <path d="M34,-32 C60,-34 70,-34 84,-34 L80,35 C64,36 50,35 32,33 Z" fill="#1a202b" opacity={0.55} />
      <path d="M-10,12 C30,22 80,24 120,14" fill="none" stroke={W.trim} strokeWidth={6} strokeLinecap="round" />
      <rect x={-4} y={-28} width={17} height={56} rx={5} fill="#12161e" /><rect x={-1} y={-6} width={11} height={14} rx={2} fill={W.steelL} />
      {/* head */}
      <g transform={`translate(146,-6) rotate(${head})`}>
        <path d="M-26,-16 L4,-22 L4,20 L-26,18 Z" fill={W.suitD} />
        <ellipse cx={18} cy={-2} rx={36} ry={32} fill={W.suitD} /><path d="M-8,-24 Q18,-42 42,-22 Q20,-28 -8,-24 Z" fill={W.suitL} opacity={0.8} />
        <path d="M-12,-6 L34,-12" stroke="#0f131a" strokeWidth={9} />
        <path d="M26,-24 L50,-19 Q60,-4 52,12 L30,13 Q22,-6 26,-24 Z" fill={W.trim} /><path d="M32,-18 L48,-14 Q54,-3 48,7 L34,8 Q29,-5 32,-18 Z" fill={W.glass} /><path d="M37,-15 L44,-13 L38,5 L34,5 Z" fill="#fff" opacity={0.75} />
        <path d="M34,17 L54,15 L58,25 L48,33 L34,29 Z" fill="#12161e" /><circle cx={50} cy={24} r={5} fill={W.steel} />
        {lamp > 0 ? <><rect x={6} y={-48} width={30} height={15} rx={5} fill={W.steelD} /><circle cx={40} cy={-40} r={9} fill="#fff4cf" opacity={lamp} /></> : null}
      </g>
      {p.children}
      {arm(hr, bend[1], W.suit, false)}
    </g>
  );
};
/** Upright and seated legs for Diver. */
export const STAND: [P2, P2] = [[184, 180], [174, 178]];
export const SIT: [P2, P2] = [[96, 172], [88, 184]];

// ---------------------------------------------------------------------------------------- hose
/** The air hose, a to b, drawn up to p. slack: how far it bows (px). */
export const Hose: React.FC<{a: P2; b: P2; slack?: number; p?: number; c?: string; w?: number; o?: number; dash?: boolean; side?: number}> = ({a, b, slack = 90, p = 1, c = C.blue, w = 12, o = 1, dash, side = 1}) => {
  if (p <= 0) return null;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const c1: P2 = [a[0] + dx * 0.1 + slack * side, a[1] + dy * 0.42], c2: P2 = [b[0] - dx * 0.12 - slack * side * 0.8, b[1] - dy * 0.3 - slack * 0.2];
  const pts: P2[] = []; const N = 60;
  for (let i = 0; i <= N * p; i++) { const t = i / N, u = 1 - t; pts.push([u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0], u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1]]); }
  const d = 'M' + pts.map(q => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L');
  if (dash) return <path d={d} fill="none" stroke={c} strokeWidth={w * 0.5} strokeDasharray="4 16" strokeLinecap="round" opacity={o} />;
  return <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#0c1c2a" strokeWidth={w + 7} opacity={0.55} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke={dk(c, 0.3)} strokeWidth={w} strokeDasharray="3 13" strokeLinecap="butt" /><path d={d} stroke="#fff" strokeWidth={w * 0.22} opacity={0.5} transform={`translate(${-w * 0.2},${-w * 0.2})`} /></g>;
};
/** The brass clip that joins a hose to a tray's rim. */
export const Clip: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.blue, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><rect x={-15} y={-20} width={30} height={34} rx={7} fill={W.steelD} /><rect x={-11} y={-17} width={12} height={28} rx={5} fill={W.steelL} /><circle cx={0} cy={18} r={11} fill={c} stroke="#0c1c2a" strokeWidth={3} /></g>
);

/** A small sealed lamp: glass, cage, glow. (x, y) is the glass centre. */
export const Lamp: React.FC<{x: number; y: number; s?: number; c?: string; on?: number; o?: number}> = ({x, y, s = 1, c = C.gold, on = 1, o = 1}) => {
  const id = useUid();
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.75 * on} /><stop offset="0.35" stopColor={c} stopOpacity={0.25 * on} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle r={120} fill={`url(#${id})`} />
    <path d="M0,-58 a14,14 0 1 1 0.1,0" fill="none" stroke={W.steelL} strokeWidth={6} /><path d="M-20,-34 L-14,-52 L14,-52 L20,-34 Z" fill={W.steelD} /><rect x={-26} y={-38} width={52} height={13} rx={5} fill={W.steel} />
    <path d="M-22,-26 L22,-26 Q30,4 18,28 L-18,28 Q-30,4 -22,-26 Z" fill={mix('#26303c', lt(c, 0.55), on)} /><path d="M-9,-22 Q-15,2 -8,24" stroke="#fff" strokeWidth={5} opacity={0.6} fill="none" strokeLinecap="round" />
    <path d="M-9,-26 Q-13,2 -7,28 M9,-26 Q13,2 7,28 M-25,0 L25,0" stroke={W.steelD} strokeWidth={4} fill="none" /><rect x={-24} y={26} width={48} height={13} rx={5} fill={W.steel} />
  </g>;
};

/** A small tag ("for example", "output trimmed") with its own dark ground, for use over water or sand. */
export const Tag: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#c3c9d4', background: 'rgba(16,20,27,.82)', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
/** Whole-line highlight for a RustCard that can fade out again (the card's own left bar never does). */
export const HL = (code: string, line: number, at: string | number, color: string, out?: string | number, d = 0) => { const l = code.split('\n')[line] ?? ''; return {line, at, d, out, color, from: l.length - l.trimStart().length, to: l.length}; };
