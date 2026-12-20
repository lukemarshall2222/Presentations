// This video's drawings: the gliding club's route-choice map and briefing chart, value chips, Many's cell rows,
// expression trees with answers at their nodes, the effect shelf. Colour roles: gold values · teal types ·
// lilac constructors and keywords · blue functions · rose errors · green checked answers · grey unknowns.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const u = cl01(t); return u * u * (3 - 2 * u); };
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b), u = cl01(t);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('');
};
export const NEVER = 1e9;

/** SVG text, centred by default. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; m?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; ls?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, s = 28, c = C.text, w = 700, m, a = 'middle', o = 1, ls, children, style}) => (
    <text x={x} y={y} fill={c} fontFamily={m ? MONO : FONT} fontWeight={w} fontSize={s} textAnchor={a} opacity={o} letterSpacing={ls} style={style}>{children}</text>
  );

// ------------------------------------------------------------------ value chips
/** A gold value chip (HTML), centred on (x, y). struck draws a rose line through it; ghost is a dashed outline only. */
export const Chip: React.FC<{x: number; y: number; t: React.ReactNode; c?: string; s?: number; o?: number; sc?: number; struck?: number; ghost?: boolean; w?: number; glow?: number}> =
  ({x, y, t, c = C.gold, s = 32, o = 1, sc = 1, struck = 0, ghost, w, glow = 0}) => {
    const h = s * 1.55, ww = w ?? Math.max(h, String(t).length * s * 0.6 + s * 0.9);
    return (
      <div style={{position: 'absolute', left: x - ww / 2, top: y - h / 2, width: ww, height: h, opacity: o, transform: `scale(${sc})`,
        boxSizing: 'border-box', borderRadius: 12, border: ghost ? `2.5px dashed ${rgba(c, 0.55)}` : `2.5px solid ${rgba(c, 0.85)}`,
        background: ghost ? 'transparent' : `linear-gradient(180deg, ${rgba(c, 0.26)}, ${rgba(c, 0.1)})`,
        boxShadow: ghost ? undefined : `0 6px 16px rgba(0,0,0,0.35)${glow ? `, 0 0 ${24 * glow}px ${rgba(c, 0.8 * glow)}` : ''}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: ghost ? 'transparent' : c, whiteSpace: 'pre'}}>
        {t}
        {struck > 0 ? <div style={{position: 'absolute', left: -6, top: h / 2 - 2.5, width: (ww + 12) * struck, height: 5, borderRadius: 3, background: C.red, transform: 'rotate(-14deg)', transformOrigin: '0 50%'}} /> : null}
      </div>
    );
  };

// ------------------------------------------------------------------ expression trees
export type TNode = {id: string; x: number; y: number; t: string; kind: 'op' | 'num'};
/** An operator node: a shaded lilac disc with its name; a number node: a gold tile. */
export const TreeNode: React.FC<{n: TNode; o?: number; sc?: number; dim?: number; ring?: string; r?: number}> = ({n, o = 1, sc = 1, dim = 0, ring, r = 46}) => {
  const op = n.kind === 'op';
  const c = op ? C.violet : C.gold;
  const id = `tn-${n.id}`;
  return (
    <g opacity={o * (1 - 0.6 * dim)} transform={`translate(${n.x},${n.y}) scale(${sc})`}>
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="80%"><stop offset="0" stopColor={mix(c, '#ffffff', 0.25)} /><stop offset="0.55" stopColor={mix(c, '#1b1e25', 0.45)} /><stop offset="1" stopColor={mix(c, '#000000', 0.7)} /></radialGradient>
      </defs>
      <ellipse cx={4} cy={r * 0.92} rx={r * 0.95} ry={r * 0.22} fill="#000" opacity={0.35} />
      {op
        ? <circle r={r} fill={`url(#${id})`} stroke={ring ?? mix(c, '#ffffff', 0.2)} strokeWidth={ring ? 5 : 2.5} />
        : <rect x={-r * 0.95} y={-r * 0.72} width={r * 1.9} height={r * 1.44} rx={12} fill={rgba(C.gold, 0.16)} stroke={ring ?? rgba(C.gold, 0.85)} strokeWidth={ring ? 5 : 2.5} />}
      {op ? <ellipse cx={-r * 0.3} cy={-r * 0.45} rx={r * 0.42} ry={r * 0.2} fill="#fff" opacity={0.16} /> : null}
      <text y={op ? 10 : 11} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={op ? (n.t.length > 4 ? 24 : 30) : 32} fill={op ? '#f6f1ff' : C.gold}>{n.t}</text>
    </g>
  );
};
/** A tree edge between two node centres, trimmed to the node radius. */
export const TreeEdge: React.FC<{a: TNode; b: TNode; o?: number; c?: string; r?: number; dash?: boolean}> = ({a, b, o = 1, c = C.line, r = 46, dash}) => {
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  return <line x1={a.x + dx / L * r} y1={a.y + dy / L * r} x2={b.x - dx / L * r * 0.9} y2={b.y - dy / L * r * 0.9} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={o} strokeDasharray={dash ? '10 10' : undefined} />;
};

// ------------------------------------------------------------------ Many's cell row
/** A row of answer cells, left to right. vals[i] null is an empty (dashed) cell. o[i] fades each cell. */
export const CellRow: React.FC<{x: number; y: number; vals: (string | null)[]; cw?: number; h?: number; gap?: number; c?: string | string[]; o?: number[]; lift?: number[]; s?: number; label?: React.ReactNode}> =
  ({x, y, vals, cw = 92, h = 74, gap = 10, c = C.gold, o = [], lift = [], s = 32}) => (
    <>
      {vals.map((v, i) => {
        const col = Array.isArray(c) ? c[i] : c;
        const op = o[i] ?? 1;
        if (op <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: x + i * (cw + gap), top: y - (lift[i] ?? 0), width: cw, height: h, opacity: op, boxSizing: 'border-box', borderRadius: 12,
            border: v === null ? `2.5px dashed ${rgba(col, 0.5)}` : `2.5px solid ${rgba(col, 0.85)}`,
            background: v === null ? 'transparent' : `linear-gradient(180deg, ${rgba(col, 0.24)}, ${rgba(col, 0.08)})`,
            boxShadow: v === null ? undefined : '0 8px 18px rgba(0,0,0,0.35)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: col}}>{v}</div>
        );
      })}
    </>
  );

// ------------------------------------------------------------------ the sailplane, from above
/** A sailplane seen from directly above: long thin wings, slim fuselage, T-tail. Nose points along +x when rot = 0. */
export const Sailplane: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; shadow?: number}> = ({x, y, s = 1, rot = 0, o = 1, shadow = 14}) => (
  <g opacity={o}>
    <g transform={`translate(${x + shadow},${y + shadow * 1.4}) rotate(${rot}) scale(${s})`} opacity={0.28}>
      <path d="M-40,-3 L30,-2 Q42,0 30,2 L-40,3 Z M2,-4 L10,-4 L12,-84 L6,-86 L0,-84 Z M2,4 L10,4 L12,84 L6,86 L0,84 Z M-40,-16 L-34,-16 L-34,16 L-40,16 Z" fill="#000" />
    </g>
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      {/* wings: tapered, with a lighter leading edge */}
      <path d="M2,-4 L11,-4 L13,-84 Q8,-88 1,-84 Z" fill="#e9ecf1" stroke="#8d95a3" strokeWidth={0.8} />
      <path d="M2,4 L11,4 L13,84 Q8,88 1,84 Z" fill="#d9dde4" stroke="#8d95a3" strokeWidth={0.8} />
      <path d="M8,-4 L11,-4 L13,-84 L11,-84 Z M8,4 L11,4 L13,84 L11,84 Z" fill="#ffffff" />
      {/* tailplane */}
      <path d="M-41,-17 L-35,-17 L-34,17 L-41,17 Z" fill="#dde1e8" stroke="#8d95a3" strokeWidth={0.8} />
      {/* fuselage */}
      <path d="M-44,-2 L18,-3.6 Q34,-3.2 38,0 Q34,3.2 18,3.6 L-44,2 Z" fill="#f4f6f9" stroke="#8d95a3" strokeWidth={0.8} />
      {/* canopy */}
      <ellipse cx={22} cy={0} rx={8} ry={2.6} fill="#3d5878" />
      <ellipse cx={24} cy={-0.8} rx={3} ry={0.9} fill="#9fc3e8" />
      {/* red wingtips, as club gliders often have */}
      <path d="M12,-76 L13,-84 Q8,-88 1,-84 L1.5,-76 Z M12,76 L13,84 Q8,88 1,84 L1.5,76 Z" fill="#d9534f" />
    </g>
  </g>
);

// ------------------------------------------------------------------ the route-choice map
/** A stretch of country between two turnpoints, from above: fields, woods, a long ridge to the north, a river in the
    valley. Two dashed routes: along the ridge (curving north) and straight across the valley. */
export const MAP = {x: 70, y: 200, w: 1780, h: 790, tp1: [300, 700] as [number, number], tp2: [1620, 700] as [number, number]};
export const RIDGE_ROUTE = `M${MAP.tp1[0]},${MAP.tp1[1]} C 520,330 1400,330 ${MAP.tp2[0]},${MAP.tp2[1]}`;
export const VALLEY_ROUTE = `M${MAP.tp1[0]},${MAP.tp1[1]} L ${MAP.tp2[0]},${MAP.tp2[1]}`;
const FIELDS = (() => {
  const out: {x: number; y: number; w: number; h: number; r: number; c: string}[] = [];
  const cols = ['#33452f', '#3b4c32', '#2f4030', '#4a5235', '#3c4a3a', '#445238', '#384634'];
  let k = 0;
  for (let gy = 0; gy < 7; gy++) for (let gx = 0; gx < 13; gx++) {
    const j = (n: number) => (Math.sin(k * 12.9898 + n * 78.233) * 43758.5453) % 1;
    const fx = MAP.x + gx * 140 + Math.abs(j(1)) * 30 - 20, fy = MAP.y + gy * 118 + Math.abs(j(2)) * 24 - 10;
    out.push({x: fx, y: fy, w: 130 + Math.abs(j(3)) * 40, h: 104 + Math.abs(j(4)) * 30, r: (j(5)) * 6, c: cols[Math.floor(Math.abs(j(6)) * cols.length) % cols.length]});
    k++;
  }
  return out;
})();
const WOODS: [number, number, number][] = [[520, 820, 46], [560, 860, 38], [600, 828, 34], [1180, 860, 44], [1230, 900, 36], [1140, 905, 30], [880, 610, 30], [920, 640, 26], [1500, 820, 40], [1460, 860, 32], [240, 880, 36], [1720, 540, 30], [700, 560, 24]];
/** The ridge: a long hill band drawn as nested shaded lobes, light from the north-west. */
const RIDGE: [number, number, number, number][] = [[480, 420, 260, 90], [760, 360, 300, 100], [1060, 350, 320, 104], [1360, 400, 280, 92], [1580, 470, 160, 70]];

export const RouteMap: React.FC<{ridge?: number; valley?: number; plane?: number; planeRoute?: 'ridge' | 'valley' | 'none'; idp?: string; o?: number; dim?: number}> =
  ({ridge = 1, valley = 1, plane = 0, planeRoute = 'none', idp = 'rm', o = 1, dim = 0}) => {
    const M = MAP;
    const pathPt = (route: 'ridge' | 'valley', t: number): [number, number, number] => {
      const [x0, y0] = M.tp1, [x3, y3] = M.tp2;
      if (route === 'valley') return [lerp(x0, x3, t), lerp(y0, y3, t), 0];
      const P = [[x0, y0], [520, 330], [1400, 330], [x3, y3]];
      const b = (i: number, u: number) => (1 - u) ** 3 * P[0][i] + 3 * (1 - u) ** 2 * u * P[1][i] + 3 * (1 - u) * u ** 2 * P[2][i] + u ** 3 * P[3][i];
      const u2 = Math.min(1, t + 0.01), u1 = Math.max(0, t - 0.01);
      return [b(0, t), b(1, t), Math.atan2(b(1, u2) - b(1, u1), b(0, u2) - b(0, u1)) * 180 / Math.PI];
    };
    const pp = planeRoute !== 'none' ? pathPt(planeRoute, plane) : null;
    return (
      <g opacity={o}>
        <defs>
          <clipPath id={`${idp}-clip`}><rect x={M.x} y={M.y} width={M.w} height={M.h} rx={26} /></clipPath>
          <radialGradient id={`${idp}-hill`} cx="38%" cy="30%" r="75%"><stop offset="0" stopColor="#7d8a5c" /><stop offset="0.5" stopColor="#56653f" /><stop offset="1" stopColor="#2b3626" /></radialGradient>
          <linearGradient id={`${idp}-valley`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3f5038" stopOpacity="0" /><stop offset="0.5" stopColor="#4d6143" stopOpacity="0.55" /><stop offset="1" stopColor="#3f5038" stopOpacity="0" /></linearGradient>
          <radialGradient id={`${idp}-vig`} cx="50%" cy="50%" r="70%"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.5" /></radialGradient>
        </defs>
        <rect x={M.x + 10} y={M.y + 16} width={M.w} height={M.h} rx={26} fill="#000" opacity={0.45} />
        <g clipPath={`url(#${idp}-clip)`}>
          <rect x={M.x} y={M.y} width={M.w} height={M.h} fill="#34442f" />
          {FIELDS.map((f, i) => <rect key={i} x={f.x} y={f.y} width={f.w} height={f.h} fill={f.c} stroke="#29361f" strokeWidth={2} transform={`rotate(${f.r} ${f.x + f.w / 2} ${f.y + f.h / 2})`} opacity={0.95} />)}
          {/* the valley floor and its river */}
          <rect x={M.x} y={640} width={M.w} height={200} fill={`url(#${idp}-valley)`} />
          <path d={`M${M.x},770 C 300,740 420,800 600,770 S 900,720 1060,760 S 1380,800 1560,760 S 1800,740 ${M.x + M.w},760`} fill="none" stroke="#2c4a5e" strokeWidth={22} strokeLinecap="round" />
          <path d={`M${M.x},770 C 300,740 420,800 600,770 S 900,720 1060,760 S 1380,800 1560,760 S 1800,740 ${M.x + M.w},760`} fill="none" stroke="#4f86a8" strokeWidth={12} strokeLinecap="round" />
          <path d={`M${M.x},768 C 300,738 420,798 600,768 S 900,718 1060,758 S 1380,798 1560,758 S 1800,738 ${M.x + M.w},758`} fill="none" stroke="#9cc6dd" strokeWidth={2.5} opacity={0.6} />
          {/* the ridge: shadow side south-east, crest line */}
          {RIDGE.map(([x, y, rx, ry], i) => <ellipse key={'s' + i} cx={x + 18} cy={y + 22} rx={rx} ry={ry} fill="#1d271b" opacity={0.6} transform={`rotate(${-6 + i * 3} ${x} ${y})`} />)}
          {RIDGE.map(([x, y, rx, ry], i) => <ellipse key={'h' + i} cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${idp}-hill)`} transform={`rotate(${-6 + i * 3} ${x} ${y})`} />)}
          {RIDGE.map(([x, y, rx, ry], i) => <ellipse key={'t' + i} cx={x - rx * 0.12} cy={y - ry * 0.2} rx={rx * 0.55} ry={ry * 0.42} fill="#93a06c" opacity={0.35} transform={`rotate(${-6 + i * 3} ${x} ${y})`} />)}
          <path d="M250,450 C 450,380 700,330 1000,318 S 1450,350 1700,450" fill="none" stroke="#b9c48f" strokeWidth={3} opacity={0.55} strokeDasharray="2 9" strokeLinecap="round" />
          {/* woods: clumps of trees, each with a shadow */}
          {WOODS.map(([x, y, r], i) => (
            <g key={'w' + i}>
              {[0, 1, 2, 3, 4].map(k => { const a = k * 1.26 + i, rr = r * (0.42 + 0.1 * (k % 3)); const cx = x + Math.cos(a) * r * 0.45, cy = y + Math.sin(a) * r * 0.4; return (
                <g key={k}><circle cx={cx + 6} cy={cy + 8} r={rr} fill="#141c12" opacity={0.6} /><circle cx={cx} cy={cy} r={rr} fill="#25381f" /><circle cx={cx - rr * 0.3} cy={cy - rr * 0.3} r={rr * 0.5} fill="#3b5530" /></g>); })}
            </g>
          ))}
          {/* a lane and a village */}
          <path d="M120,980 C 400,930 600,960 900,900 S 1500,940 1840,880" fill="none" stroke="#8b8266" strokeWidth={5} opacity={0.7} />
          {[[905, 888], [925, 902], [890, 912], [945, 885]].map(([x, y], i) => <g key={'h' + i}><rect x={x + 4} y={y + 5} width={16} height={12} fill="#000" opacity={0.4} /><rect x={x} y={y} width={16} height={12} fill="#b79a74" /><rect x={x} y={y} width={16} height={5} fill="#8c5a44" /></g>)}
          <rect x={M.x} y={M.y} width={M.w} height={M.h} fill={`url(#${idp}-vig)`} />
          <rect x={M.x} y={M.y} width={M.w} height={M.h} fill={C.bg} opacity={dim} />
        </g>
        <rect x={M.x} y={M.y} width={M.w} height={M.h} rx={26} fill="none" stroke="#5c6656" strokeWidth={3} />
        {/* the two routes, drawn on by ridge / valley (0..1) */}
        <RoutePath d={RIDGE_ROUTE} p={ridge} c="#ffd27a" />
        <RoutePath d={VALLEY_ROUTE} p={valley} c="#ffd27a" />
        {/* turnpoints: a ring with an observation sector */}
        {[M.tp1, M.tp2].map(([x, y], i) => (
          <g key={'tp' + i}>
            <path d={`M${x},${y} L${x + (i ? 70 : -70) * Math.cos(Math.PI / 4)},${y + 70 * Math.sin(Math.PI / 4)} A70,70 0 0 ${i ? 0 : 1} ${x + (i ? 70 : -70) * Math.cos(Math.PI / 4)},${y - 70 * Math.sin(Math.PI / 4)} Z`} fill={rgba('#ffd27a', 0.12)} stroke={rgba('#ffd27a', 0.6)} strokeWidth={2} />
            <circle cx={x} cy={y} r={19} fill="#1b2218" stroke="#ffd27a" strokeWidth={5} />
            <circle cx={x} cy={y} r={6} fill="#ffd27a" />
          </g>
        ))}
        {pp ? <Sailplane x={pp[0]} y={pp[1] - 2} rot={pp[2]} s={0.9} /> : null}
      </g>
    );
  };
/** A dashed route, drawn on from its start. */
export const RoutePath: React.FC<{d: string; p: number; c: string; w?: number}> = ({d, p, c, w = 5}) => {
  if (p <= 0) return null;
  const id = React.useId().replace(/:/g, '');
  return (
    <g>
      <defs><mask id={`rp${id}`} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><path d={d} fill="none" stroke="#fff" strokeWidth={w + 8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} /></mask></defs>
      <path d={d} fill="none" stroke="#000" strokeWidth={w + 5} strokeDasharray={`${w * 3} ${w * 2.4}`} opacity={0.4} mask={`url(#rp${id})`} />
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={`${w * 3} ${w * 2.4}`} strokeLinecap="round" mask={`url(#rp${id})`} />
    </g>
  );
};

// ------------------------------------------------------------------ the briefing chart
/** One sheet of the task briefing chart: cream paper with a fold line, a title strip, and the task printed in magenta. */
export const SheetPaper: React.FC<{w: number; h: number; tint?: string; children?: React.ReactNode}> = ({w, h, tint = '#efe7d2', children}) => (
  <div style={{position: 'relative', width: w, height: h, borderRadius: 6, background: `linear-gradient(165deg, ${mix(tint, '#ffffff', 0.25)}, ${tint} 55%, ${mix(tint, '#9a8f74', 0.3)})`,
    boxShadow: '0 22px 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(0,0,0,0.15)', overflow: 'hidden'}}>
    {children}
    <div style={{position: 'absolute', left: w / 2 - 1, top: 0, width: 2, height: h, background: 'rgba(0,0,0,0.07)'}} />
  </div>
);
/** The task drawn over the chart: two turnpoints joined by a magenta leg, with the observation sectors. */
export const TaskOverlay: React.FC<{w: number; h: number; p?: number; alt?: boolean}> = ({w, h, p = 1, alt}) => {
  const a: [number, number] = alt ? [w * 0.22, h * 0.7] : [w * 0.2, h * 0.62], b: [number, number] = alt ? [w * 0.8, h * 0.36] : [w * 0.8, h * 0.62];
  const mid: [number, number] = alt ? [w * 0.52, h * 0.24] : [w * 0.5, h * 0.3];
  const MG = '#b0306a';
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M${a[0]},${a[1]} L${mid[0]},${mid[1]} L${b[0]},${b[1]} Z`} fill="none" stroke={MG} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      {[a, mid, b].map(([x, y], i) => (
        <g key={i} opacity={cl01(p * 3 - i * 0.6)}>
          <circle cx={x} cy={y} r={14} fill="none" stroke={MG} strokeWidth={4} />
          <circle cx={x} cy={y} r={4} fill={MG} />
          <text x={x + 20} y={y - 14} fontFamily={FONT} fontWeight={800} fontSize={20} fill={MG}>{['START', 'TP 1', 'TP 2'][i]}</text>
        </g>
      ))}
    </svg>
  );
};

// ------------------------------------------------------------------ the `other` slot among the operators
/** The empty lilac slot that takes a special operator: a raised lilac rim round a dark recess. (x, y) is its top left. */
export const SlotRim: React.FC<{x: number; y: number; w: number; h: number; o?: number; flash?: number; label?: React.ReactNode; rimText?: string; rimP?: number; mouth?: boolean}> =
  ({x, y, w, h, o = 1, flash = 0, label, rimText, rimP = 1, mouth = true}) => {
    const id = React.useId().replace(/:/g, '');
    const t = Math.min(w, h) * (rimText ? 0.15 : 0.13);
    return (
      <svg style={{position: 'absolute', left: x - 20, top: y - 20, overflow: 'visible', opacity: o}} width={w + 40} height={h + 40}>
        <defs>
          <linearGradient id={`r${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mix(C.violet, '#ffffff', 0.35)} /><stop offset="0.5" stopColor={C.violet} /><stop offset="1" stopColor={mix(C.violet, '#000000', 0.5)} /></linearGradient>
          <linearGradient id={`m${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#07080a" /><stop offset="1" stopColor="#1d2028" /></linearGradient>
        </defs>
        <rect x={26} y={30} width={w} height={h} rx={t * 1.6} fill="#000" opacity={0.45} />
        <rect x={20} y={20} width={w} height={h} rx={t * 1.6} fill={`url(#r${id})`} stroke={mix(mix(C.violet, '#ffffff', 0.3), C.green, flash)} strokeWidth={2 + 4 * flash} />
        {mouth ? <rect x={20 + t} y={20 + t} width={w - 2 * t} height={h - 2 * t} rx={t * 0.8} fill={`url(#m${id})`} /> : null}
        {mouth ? <rect x={20 + t} y={20 + t} width={w - 2 * t} height={Math.max(4, t * 0.5)} rx={2} fill="#000" opacity={0.5} /> : null}
        <rect x={20 + t * 0.4} y={20 + t * 0.25} width={w - t * 0.8} height={t * 0.3} rx={t * 0.15} fill="#fff" opacity={0.22} />
        {rimText ? <text x={20 + w / 2} y={20 + t * 0.78} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.max(24, t * 0.8)} fill="#0b2f2b" opacity={rimP}>{rimText}</text> : null}
        {label ? <text x={20 + w / 2} y={20 + h + 44} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.violet}>{label}</text> : null}
      </svg>
    );
  };
/** An operator chip: a lilac constructor name on a shaded tablet. */
export const OpChip: React.FC<{x: number; y: number; t: string; w?: number; h?: number; o?: number; rot?: number; c?: string; tag?: React.ReactNode; s?: number}> = ({x, y, t, w = 150, h = 72, o = 1, rot = 0, c = C.violet, tag, s = 32}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg)`}}>
    {tag ? <div style={{position: 'absolute', left: -14, top: -14, right: -14, bottom: -14, borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12)}} /> : null}
    {tag ? <div style={{position: 'absolute', left: -14, top: -50, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>{tag}</div> : null}
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, ${mix(c, '#ffffff', 0.12)}, ${mix(c, '#1b1e25', 0.55)})`, border: `2.5px solid ${mix(c, '#ffffff', 0.25)}`,
      boxShadow: '0 10px 22px rgba(0,0,0,0.45), inset 0 2px 0 rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: '#f6f1ff'}}>{t}</div>
  </div>
);
