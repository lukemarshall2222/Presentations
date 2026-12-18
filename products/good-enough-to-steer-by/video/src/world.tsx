// The chart room, drawn once and reused at every scale: the table, the log book, the almanac and the shelf,
// the lamp, dividers, slide rule, sand glasses, slate, clock, barometer and the rest. All SVG, all pure
// functions of their props. Gradients live in WorldDefs (mounted once by the Background); effect wrappers
// (HtmlInCanvas) can't see those, so anything drawn inside an effect passes flat={true}.
import React from 'react';
import {C, FONT, HAND, MONO, SERIF, rgba, rnd} from './kit';

export const WorldDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden>
    <defs>
      <linearGradient id="w-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0d27e" /><stop offset="0.45" stopColor={C.brass} /><stop offset="1" stopColor="#7a5a1c" /></linearGradient>
      <linearGradient id="w-brassH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a5a1c" /><stop offset="0.35" stopColor="#f0d27e" /><stop offset="0.6" stopColor={C.brass} /><stop offset="1" stopColor="#6e5018" /></linearGradient>
      <radialGradient id="w-brassR" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stopColor="#f6dc8e" /><stop offset="0.5" stopColor={C.brass} /><stop offset="1" stopColor="#6e5018" /></radialGradient>
      <linearGradient id="w-mah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8c5034" /><stop offset="0.5" stopColor={C.mahogany} /><stop offset="1" stopColor="#3e2115" /></linearGradient>
      <linearGradient id="w-mahH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3e2115" /><stop offset="0.3" stopColor="#7d4529" /><stop offset="0.7" stopColor={C.mahogany} /><stop offset="1" stopColor="#3e2115" /></linearGradient>
      <radialGradient id="w-paper" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#f5ebd0" /><stop offset="0.7" stopColor={C.paper} /><stop offset="1" stopColor="#d8c393" /></radialGradient>
      <linearGradient id="w-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity="0.10" /><stop offset="0.25" stopColor="#ffffff" stopOpacity="0.32" /><stop offset="0.5" stopColor="#ffffff" stopOpacity="0.06" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.16" /></linearGradient>
      <radialGradient id="w-flame" cx="0.5" cy="0.6" r="0.5"><stop offset="0" stopColor="#fff6d8" /><stop offset="0.45" stopColor="#ffc35a" /><stop offset="1" stopColor="#e8722a" stopOpacity="0" /></radialGradient>
      <radialGradient id="w-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffcf7a" stopOpacity="0.55" /><stop offset="0.4" stopColor="#f2a64a" stopOpacity="0.18" /><stop offset="1" stopColor="#f2a64a" stopOpacity="0" /></radialGradient>
      <linearGradient id="w-box" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1dca2" /><stop offset="1" stopColor="#d2b46d" /></linearGradient>
      <linearGradient id="w-lead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa0a6" /><stop offset="0.5" stopColor="#6c7177" /><stop offset="1" stopColor="#3f4347" /></linearGradient>
      <linearGradient id="w-iron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d5f63" /><stop offset="1" stopColor="#2b2c30" /></linearGradient>
      <linearGradient id="w-leather" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a1b12" /><stop offset="0.5" stopColor="#5e2c1b" /><stop offset="1" stopColor="#331810" /></linearGradient>
      <linearGradient id="w-slate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#353c43" /><stop offset="1" stopColor="#23282d" /></linearGradient>
      <linearGradient id="w-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6c98a" /><stop offset="1" stopColor="#b8924c" /></linearGradient>
      <linearGradient id="w-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24150f" /><stop offset="1" stopColor="#3a2216" /></linearGradient>
      <filter id="w-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
    </defs>
  </svg>
);

type GP = {x?: number; y?: number; s?: number; rot?: number; o?: number; children?: React.ReactNode};
/** A positioned, scaled, rotated SVG group. */
export const G: React.FC<GP & {ox?: number; oy?: number}> = ({x = 0, y = 0, s = 1, rot = 0, o = 1, ox = 0, oy = 0, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s}) translate(${-ox},${-oy})`} opacity={o}>{children}</g>
);
/** A soft drop shadow under an object lying on the table. */
export const Shadow: React.FC<{x: number; y: number; w: number; h: number; o?: number; r?: number}> = ({x, y, w, h, o = 0.5, r = 18}) => (
  <rect x={x + 10} y={y + 14} width={w} height={h} rx={r} fill="#000" opacity={o} filter="url(#w-soft)" />
);

// ---------------------------------------------------------------- parchment
/** A sheet of chart parchment, SVG. Double rule inside the edge, a few seeded stains. */
export const Sheet: React.FC<{x: number; y: number; w: number; h: number; rot?: number; border?: boolean; flat?: boolean; seed?: string; children?: React.ReactNode; o?: number}> = ({x, y, w, h, rot = 0, border = true, flat, seed = 's', children, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    {flat ? null : <Shadow x={0} y={0} w={w} h={h} r={4} o={0.55} />}
    <rect x={0} y={0} width={w} height={h} rx={3} fill={flat ? C.paper : 'url(#w-paper)'} />
    {flat ? null : [0, 1, 2].map(i => <ellipse key={i} cx={w * (0.15 + 0.7 * rnd(seed + 'sx' + i))} cy={h * (0.15 + 0.7 * rnd(seed + 'sy' + i))} rx={40 + 80 * rnd(seed + 'sr' + i)} ry={30 + 50 * rnd(seed + 'sq' + i)} fill="#b89b5e" opacity={0.08} />)}
    {border ? <><rect x={14} y={14} width={w - 28} height={h - 28} fill="none" stroke={rgba(C.ink, 0.55)} strokeWidth={2.5} /><rect x={20} y={20} width={w - 40} height={h - 40} fill="none" stroke={rgba(C.ink, 0.3)} strokeWidth={1} /></> : null}
    {children}
  </g>
);
/** HTML parchment card (for text): ink on parchment, a soft shadow. */
export const Parch: React.FC<{x: number; y: number; w?: number; h?: number; pad?: string; rot?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, pad = '14px 24px', rot = 0, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: pad, transform: rot ? `rotate(${rot}deg)` : undefined,
    background: `radial-gradient(ellipse at 50% 40%, #f6edd4, ${C.paper} 65%, #dcc89a)`, borderRadius: 4, boxShadow: '0 14px 34px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(80,60,30,0.25)',
    color: C.ink, fontFamily: FONT, ...style}}>{children}</div>
);

// ---------------------------------------------------------------- the log book
/** An open log book: leather boards, two ruled pages and a gutter. open: 0 closed (cover up) .. 1 flat open.
    Page content is passed as children in page coordinates (0..w across both pages, 0..h down). */
/** Where to break a title in two so the longer line is shortest. */
const d3cut = (ws: string[]) => { let best = 1, bl = 1e9; for (let k = 1; k < ws.length; k++) { const m = Math.max(ws.slice(0, k).join(' ').length, ws.slice(k).join(' ').length); if (m < bl) { bl = m; best = k; } } return best; };
export const LogBook: React.FC<{x: number; y: number; w: number; h: number; open?: number; title?: string; rules?: number; cols?: number[]; children?: React.ReactNode; flat?: boolean}> = ({x, y, w, h, open = 1, title, rules = 14, cols = [], children, flat}) => {
  const half = w / 2;
  const rh = (h - 70) / rules;
  const page = (px: number) => <g>
    <rect x={px} y={0} width={half} height={h} fill={flat ? C.paper : 'url(#w-paper)'} />
    {Array.from({length: rules + 1}, (_, i) => <line key={i} x1={px + 18} x2={px + half - 18} y1={50 + i * rh} y2={50 + i * rh} stroke={rgba(C.blue, 0.35)} strokeWidth={1.5} />)}
    <line x1={px + 64} x2={px + 64} y1={20} y2={h - 16} stroke={rgba(C.red, 0.4)} strokeWidth={1.5} />
    {cols.map((c, i) => <line key={'c' + i} x1={px + c} x2={px + c} y1={50} y2={50 + rules * rh} stroke={rgba(C.ink, 0.25)} strokeWidth={1.2} />)}
  </g>;
  if (open <= 0.001) return (
    <g transform={`translate(${x + half / 2},${y})`}>
      {flat ? null : <Shadow x={-8} y={-6} w={half + 16} h={h + 14} r={10} />}
      <rect x={-10} y={-8} width={half + 20} height={h + 16} rx={10} fill="url(#w-leather)" stroke="#1d0d08" strokeWidth={3} />
      <rect x={14} y={20} width={half - 28} height={h - 40} rx={6} fill="none" stroke={rgba(C.brass, 0.7)} strokeWidth={3} />
      {title ? (() => { const fs = Math.min(56, half / 9), ws = title.split(' '), two = title.length > 14, cut = d3cut(ws), l1 = two ? ws.slice(0, cut).join(' ') : title, l2 = two ? ws.slice(cut).join(' ') : '';
        return <text x={half / 2} y={h / 2 - (two ? fs * 0.45 : 0)} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={fs} fill={C.brassL}>{l1}{two ? <tspan x={half / 2} dy={fs * 1.2}>{l2}</tspan> : null}</text>; })() : null}
    </g>
  );
  // the right half of the cover swings over: scaleX from -1 (closed over the left) to 1
  const k = Math.cos(Math.PI * (1 - open));
  return (
    <g transform={`translate(${x},${y})`}>
      {flat ? null : <Shadow x={-12} y={-8} w={w + 24} h={h + 18} r={12} />}
      <rect x={-14} y={-10} width={w + 28} height={h + 20} rx={10} fill="url(#w-leather)" stroke="#1d0d08" strokeWidth={3} />
      {page(0)}
      <g transform={`translate(${half},0) scale(${k},1) translate(${-half},0)`}>{page(half)}</g>
      <rect x={half - 22} y={0} width={44} height={h} fill="url(#w-glow)" opacity={0} />
      <line x1={half} x2={half} y1={0} y2={h} stroke="#6d5a3a" strokeWidth={3} />
      <rect x={half - 26} y={0} width={26} height={h} fill="#000" opacity={0.08} />
      <rect x={half} y={0} width={14} height={h} fill="#000" opacity={0.06} />
      {open > 0.98 ? children : null}
    </g>
  );
};

// ---------------------------------------------------------------- books on a shelf
export type Book = {w: number; h: number; c: string; title?: string; band?: string};
/** A plank with books standing on it, left to right from x. Returns nothing fancy: spines with gilt bands. */
export const Shelf: React.FC<{x: number; y: number; w: number; books: Book[]; pull?: number[]; lit?: number; hide?: number[]}> = ({x, y, w, books, pull = [], lit = -1, hide = []}) => {
  let bx = x + 20;
  return (
    <g>
      {books.map((b, i) => {
        const px = bx; bx += b.w + 3;
        const dy = -(pull[i] || 0);
        if (hide.includes(i)) return null;
        return <g key={i} transform={`translate(${px},${y - b.h + dy})`}>
          <rect x={0} y={0} width={b.w} height={b.h} rx={4} fill={b.c} stroke="#140a06" strokeWidth={2} />
          <rect x={0} y={0} width={b.w * 0.28} height={b.h} fill="#fff" opacity={0.07} />
          {[0.1, 0.16, 0.84, 0.9].map((t, j) => <rect key={j} x={3} y={b.h * t} width={b.w - 6} height={4} fill={b.band || C.brass} opacity={0.85} />)}
          {b.title ? <text transform={`translate(${b.w / 2 + 7},${b.h * 0.5}) rotate(-90)`} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={Math.min(22, b.w * 0.5)} fill={b.band || C.brassL} letterSpacing={1.5}>{b.title}</text> : null}
          {i === lit ? <rect x={-3} y={-3} width={b.w + 6} height={b.h + 6} rx={6} fill="none" stroke={C.lamp} strokeWidth={4} /> : null}
        </g>;
      })}
      <rect x={x} y={y} width={w} height={22} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={2} />
      <rect x={x} y={y + 22} width={w} height={10} fill="#000" opacity={0.35} />
    </g>
  );
};

// ---------------------------------------------------------------- the lamp
/** The gimballed oil lamp: bracket, gimbal ring, brass font, glass chimney, flame. swing in degrees; level 0..1 (turned down). */
export const Lamp: React.FC<{x: number; y: number; s?: number; swing?: number; level?: number; glow?: boolean}> = ({x, y, s = 1, swing = 0, level = 1, glow = true}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow ? <circle cx={0} cy={150} r={360} fill="url(#w-glow)" opacity={0.25 + 0.75 * level} /> : null}
    <rect x={-60} y={-14} width={120} height={20} rx={6} fill="url(#w-mah)" />
    <path d="M -36 4 L -36 40 M 36 4 L 36 40" stroke="url(#w-brass)" strokeWidth={7} />
    <g transform={`translate(0,40) rotate(${swing})`}>
      <ellipse cx={0} cy={40} rx={74} ry={16} fill="none" stroke="url(#w-brassH)" strokeWidth={9} />
      <line x1={-74} y1={40} x2={-36} y2={-2} stroke="url(#w-brass)" strokeWidth={6} />
      <line x1={74} y1={40} x2={36} y2={-2} stroke="url(#w-brass)" strokeWidth={6} />
      {/* smoke bell */}
      <path d="M -30 -6 Q 0 -30 30 -6 L 22 6 L -22 6 Z" fill="url(#w-brass)" />
      {/* chimney */}
      <path d="M -16 8 L -16 48 Q -34 76 -34 104 Q -34 126 -22 140 L 22 140 Q 34 126 34 104 Q 34 76 16 48 L 16 8 Z" fill="url(#w-glass)" stroke={rgba('#ffffff', 0.45)} strokeWidth={2.5} />
      <ellipse cx={0} cy={112 - 14 * (1 - level)} rx={12 * (0.35 + 0.65 * level)} ry={28 * (0.3 + 0.7 * level)} fill="url(#w-flame)" />
      <rect x={-30} y={138} width={60} height={14} rx={4} fill="url(#w-brass)" />
      {/* font */}
      <path d="M -52 152 Q -66 196 -40 222 L 40 222 Q 66 196 52 152 Z" fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2.5} />
      <ellipse cx={0} cy={222} rx={42} ry={9} fill="#6e5018" />
      <circle cx={46} cy={150} r={7} fill="url(#w-brassR)" />
    </g>
  </g>
);

// ---------------------------------------------------------------- dividers
/** Brass dividers standing on two points (ax, ay) and (bx, by), legs of length L, hinge above. */
export const Dividers: React.FC<{ax: number; bx: number; y: number; L?: number; o?: number; lift?: number}> = ({ax, bx, y, L = 330, o = 1, lift = 0}) => {
  const d = Math.abs(bx - ax) / 2, mx = (ax + bx) / 2, hh = Math.sqrt(Math.max(L * L - d * d, 40)), hy = y - lift - hh;
  const leg = (px: number) => {
    const a = Math.atan2(y - lift - hy, px - mx), nx = -Math.sin(a), ny = Math.cos(a);
    const tx = px, ty = y - lift, w0 = 11, w1 = 4;
    const sx = mx + (tx - mx) * 0.86, sy = hy + (ty - hy) * 0.86;
    return <g>
      <path d={`M ${mx + nx * w0} ${hy + ny * w0} L ${sx + nx * w1} ${sy + ny * w1} L ${sx - nx * w1} ${sy - ny * w1} L ${mx - nx * w0} ${hy - ny * w0} Z`} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={1.5} />
      <path d={`M ${sx + nx * w1} ${sy + ny * w1} L ${tx} ${ty} L ${sx - nx * w1} ${sy - ny * w1} Z`} fill="#c9ced3" stroke="#6a6f74" strokeWidth={1} />
    </g>;
  };
  return <g opacity={o}>
    {leg(ax)}{leg(bx)}
    <circle cx={mx} cy={hy} r={20} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
    <circle cx={mx} cy={hy} r={6} fill="#6e5018" />
    <rect x={mx - 5} y={hy - 46} width={10} height={28} rx={4} fill="url(#w-brass)" />
  </g>;
};

// ---------------------------------------------------------------- slide rule (flat, for the room)
export const SlideRule2D: React.FC<{x: number; y: number; w: number; h?: number; slide?: number; cursor?: number; rot?: number}> = ({x, y, w, h = 70, slide = 0, cursor = 0.4, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <Shadow x={0} y={0} w={w} h={h} r={6} o={0.45} />
    <rect x={0} y={0} width={w} height={h} rx={6} fill="url(#w-box)" stroke="#8d7440" strokeWidth={2} />
    <rect x={slide} y={h * 0.32} width={w} height={h * 0.36} fill="#ead29a" stroke="#8d7440" strokeWidth={1.5} />
    {Array.from({length: 60}, (_, i) => { const t = Math.log10(1 + i * 9 / 59), px = 12 + t * (w - 24); return <line key={i} x1={px} x2={px} y1={0} y2={i % 6 ? h * 0.14 : h * 0.24} stroke={C.ink} strokeWidth={1.3} />; })}
    {Array.from({length: 60}, (_, i) => { const t = Math.log10(1 + i * 9 / 59), px = slide + 12 + t * (w - 24); return px < w - 4 ? <line key={'s' + i} x1={px} x2={px} y1={h * 0.32} y2={h * 0.32 + (i % 6 ? h * 0.1 : h * 0.18)} stroke={C.ink} strokeWidth={1.1} /> : null; })}
    <rect x={cursor * w - 22} y={-8} width={44} height={h + 16} rx={5} fill={rgba('#ffffff', 0.12)} stroke="url(#w-brass)" strokeWidth={5} />
    <line x1={cursor * w} x2={cursor * w} y1={-6} y2={h + 6} stroke={C.red} strokeWidth={2} />
  </g>
);

// ---------------------------------------------------------------- sand glass
/** A sand glass of height H in a wooden frame. top: fraction of sand still above (0..1); flowing draws the stream; rot turns it over. */
export const SandGlass: React.FC<{x: number; y: number; H: number; top?: number; flowing?: boolean; rot?: number; tag?: string; tagS?: number}> = ({x, y, H, top = 1, flowing = false, rot = 0, tag, tagS = 30}) => {
  const W = H * 0.5, bw = W * 0.42, neck = Math.max(3, H * 0.015), cy = H / 2;
  const bulb = (dir: number) => `M ${-bw} ${cy - dir * (H / 2 - 14)} C ${-bw * 1.25} ${cy - dir * H * 0.22}, ${-neck * 3} ${cy - dir * H * 0.08}, ${-neck} ${cy} L ${neck} ${cy} C ${neck * 3} ${cy - dir * H * 0.08}, ${bw * 1.25} ${cy - dir * H * 0.22}, ${bw} ${cy - dir * (H / 2 - 14)} Z`;
  // sand heights: top pile sits on the neck, bottom pile on the floor
  const topH = (H / 2 - 22) * Math.sqrt(Math.max(0, top)), botH = (H / 2 - 22) * Math.sqrt(Math.max(0, 1 - top));
  return (
    <g transform={`translate(${x},${y})`}>
      <g transform={`rotate(${rot} 0 ${cy})`}>
        <defs>
          <clipPath id={`sg-t-${x}-${y}`}><path d={bulb(1)} /></clipPath>
          <clipPath id={`sg-b-${x}-${y}`}><path d={bulb(-1)} /></clipPath>
        </defs>
        <g clipPath={`url(#sg-t-${x}-${y})`}><rect x={-bw * 1.4} y={cy - topH - 6} width={bw * 2.8} height={topH + 6} fill="url(#w-sand)" /></g>
        <g clipPath={`url(#sg-b-${x}-${y})`}><path d={`M ${-bw * 1.4} ${H - 14} L ${-bw * 1.4} ${H - 14 - botH * 0.6} Q 0 ${H - 14 - botH * 1.5} ${bw * 1.4} ${H - 14 - botH * 0.6} L ${bw * 1.4} ${H - 14} Z`} fill="url(#w-sand)" /></g>
        {flowing && top > 0.002 ? <line x1={0} x2={0} y1={cy} y2={H - 14 - botH} stroke="#d9b874" strokeWidth={Math.max(2, neck * 0.9)} /> : null}
        <path d={bulb(1)} fill="url(#w-glass)" stroke={rgba('#ffffff', 0.5)} strokeWidth={2.5} />
        <path d={bulb(-1)} fill="url(#w-glass)" stroke={rgba('#ffffff', 0.5)} strokeWidth={2.5} />
        <rect x={-W / 2 - 6} y={-6} width={W + 12} height={22} rx={5} fill="url(#w-mah)" />
        <rect x={-W / 2 - 6} y={H - 16} width={W + 12} height={22} rx={5} fill="url(#w-mah)" />
        {[-1, 1].map(k => <rect key={k} x={k * (W / 2 - 4) - 5} y={14} width={10} height={H - 30} rx={4} fill="url(#w-mahH)" />)}
      </g>
      {tag ? <g transform={`translate(0,${H + 34})`}>
        <rect x={-Math.max(56, tag.length * tagS * 0.36 + 26)} y={-tagS * 0.95} width={2 * Math.max(56, tag.length * tagS * 0.36 + 26)} height={tagS * 1.5} rx={8} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
        <text x={0} y={tagS * 0.2} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={tagS} fill={C.ink}>{tag}</text>
      </g> : null}
    </g>
  );
};

// ---------------------------------------------------------------- slate
/** A framed school slate. Children are SVG in slate coordinates. */
export const Slate: React.FC<{x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode; flat?: boolean}> = ({x, y, w, h, rot = 0, children, flat}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    {flat ? null : <Shadow x={-10} y={-10} w={w + 20} h={h + 20} r={8} />}
    <rect x={-16} y={-16} width={w + 32} height={h + 32} rx={8} fill={flat ? C.mahogany : 'url(#w-mah)'} stroke="#1d0d08" strokeWidth={2} />
    <rect x={0} y={0} width={w} height={h} rx={3} fill={flat ? C.slate : 'url(#w-slate)'} />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M ${w * (0.1 + 0.2 * i)} ${h * 0.2} q ${w * 0.1} ${h * 0.25} ${w * 0.04} ${h * 0.6}`} stroke="#ffffff" strokeOpacity={0.03} strokeWidth={30} fill="none" />)}
    {children}
  </g>
);
/** Chalk text on a slate (SVG). */
export const Chalk: React.FC<{x: number; y: number; s?: number; anchor?: 'start' | 'middle' | 'end'; o?: number; c?: string; serif?: boolean; children?: React.ReactNode}> = ({x, y, s = 40, anchor = 'start', o = 1, c = C.chalk, serif, children}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? SERIF : HAND} fontSize={s} fill={c} opacity={o * 0.94} fontWeight={serif ? 500 : 400}>{children}</text>
);

// ---------------------------------------------------------------- a ship's bell clock and small bulkhead lamps
export const BellClock: React.FC<{x: number; y: number; r?: number; h?: number; m?: number}> = ({x, y, r = 110, h = 8, m = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <circle cx={0} cy={8} r={r + 20} fill="#000" opacity={0.4} filter="url(#w-soft)" />
    <circle cx={0} cy={0} r={r + 18} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={3} />
    <circle cx={0} cy={0} r={r} fill="#f3ead2" stroke="#6e5018" strokeWidth={3} />
    {Array.from({length: 60}, (_, i) => { const a = i * Math.PI / 30, l = i % 5 ? 8 : 18; return <line key={i} x1={Math.sin(a) * (r - 6)} y1={-Math.cos(a) * (r - 6)} x2={Math.sin(a) * (r - 6 - l)} y2={-Math.cos(a) * (r - 6 - l)} stroke={C.ink} strokeWidth={i % 5 ? 1.5 : 4} />; })}
    {[12, 3, 6, 9].map((n, i) => <text key={n} x={Math.sin(i * Math.PI / 2) * (r - 40)} y={-Math.cos(i * Math.PI / 2) * (r - 40) + 11} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={r * 0.26} fill={C.ink}>{n}</text>)}
    <line x1={0} y1={0} x2={Math.sin((h + m / 60) * Math.PI / 6) * r * 0.5} y2={-Math.cos((h + m / 60) * Math.PI / 6) * r * 0.5} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin(m * Math.PI / 30) * r * 0.78} y2={-Math.cos(m * Math.PI / 30) * r * 0.78} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
    <circle cx={0} cy={0} r={7} fill="url(#w-brassR)" />
  </g>
);
/** A ship's bell on a bracket. swing in degrees. */
export const ShipBell: React.FC<{x: number; y: number; s?: number; swing?: number}> = ({x, y, s = 1, swing = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-70} y={-10} width={140} height={22} rx={6} fill="url(#w-mah)" />
    <rect x={-6} y={8} width={12} height={20} fill="url(#w-brass)" />
    <g transform={`translate(0,26) rotate(${swing})`}>
      <path d="M -18 0 Q -24 0 -26 18 Q -30 62 -58 80 L 58 80 Q 30 62 26 18 Q 24 0 18 0 Z" fill="url(#w-brassH)" stroke="#6e5018" strokeWidth={2.5} />
      <rect x={-62} y={78} width={124} height={10} rx={5} fill="url(#w-brass)" />
      <line x1={0} y1={80} x2={0} y2={102} stroke="#6e5018" strokeWidth={5} />
      <circle cx={0} cy={106} r={8} fill="url(#w-brassR)" />
    </g>
  </g>
);
/** A small caged bulkhead lamp, lit (amber) or dark. */
export const BulkLamp: React.FC<{x: number; y: number; on: number; r?: number; label?: string}> = ({x, y, on, r = 46, label}) => (
  <g transform={`translate(${x},${y})`}>
    {on > 0 ? <circle cx={0} cy={0} r={r * 2.6} fill="url(#w-glow)" opacity={on} /> : null}
    <rect x={-r * 0.7} y={-r * 1.5} width={r * 1.4} height={r * 0.4} rx={6} fill="url(#w-brass)" />
    <circle cx={0} cy={0} r={r} fill={on > 0 ? `rgb(${Math.round(60 + 195 * on)},${Math.round(50 + 150 * on)},${Math.round(40 + 40 * on)})` : '#2a2620'} stroke="url(#w-brass)" strokeWidth={5} />
    {[-0.5, 0, 0.5].map(k => <line key={k} x1={k * r * 1.6} y1={-r * 0.95} x2={k * r * 1.6} y2={r * 0.95} stroke="url(#w-brass)" strokeWidth={4} />)}
    <line x1={-r} x2={r} y1={0} y2={0} stroke="url(#w-brass)" strokeWidth={4} />
    {label ? <text x={0} y={r + 44} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.text}>{label}</text> : null}
  </g>
);

// ---------------------------------------------------------------- a wooden ledger strip (bulkhead backing)
/** A mahogany panel for wall-mounted things (clock, barometer, bell-pull). */
export const Panel: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="url(#w-wall)" stroke="#120806" strokeWidth={3} />
    {Array.from({length: Math.floor(w / 120)}, (_, i) => <line key={i} x1={x + (i + 1) * 120} x2={x + (i + 1) * 120} y1={y + 6} y2={y + h - 6} stroke="#140a06" strokeWidth={3} opacity={0.7} />)}
    <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={rgba(C.brass, 0.25)} strokeWidth={2} />
  </g>
);

// ---------------------------------------------------------------- the chart table itself, seen from above at an angle
/** The establishing view: back wall, shelf, lamp, chart table with log book, almanac, dividers and slide rule.
    spot: where the lamplight falls (0..1 each, in room coordinates); shown instruments light up as named. */
export const Room: React.FC<{swing?: number; level?: number; spot?: [number, number]; spotR?: number; logOpen?: number; logTitle?: string; dim?: number; children?: React.ReactNode}> = ({swing = 0, level = 1, spot = [960, 600], spotR = 520, logOpen = 0, logTitle, dim = 0.55, children}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    <defs>
      <radialGradient id="room-spot" cx={spot[0] / 1920} cy={spot[1] / 1080} r={spotR / 1920} gradientUnits="objectBoundingBox"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="0.55" stopColor="#000" stopOpacity={dim * 0.4} /><stop offset="1" stopColor="#000" stopOpacity={dim} /></radialGradient>
    </defs>
    {/* back wall: panelling */}
    <rect x={0} y={0} width={1920} height={560} fill="url(#w-wall)" />
    {Array.from({length: 17}, (_, i) => <rect key={i} x={i * 120 + 8} y={20} width={104} height={520} rx={4} fill="#2c1a12" stroke="#170c08" strokeWidth={3} />)}
    <rect x={0} y={0} width={1920} height={34} fill="url(#w-mah)" />
    {/* shelf of books, top left */}
    <Shelf x={130} y={330} w={620} books={[
      {w: 64, h: 230, c: '#4a1e16', title: 'ALMANAC'}, {w: 58, h: 210, c: '#2d3a2a', title: 'TABLES'}, {w: 70, h: 236, c: '#3b2a1a', title: 'TABLES II'},
      {w: 46, h: 190, c: '#55301d'}, {w: 60, h: 220, c: '#1f2c36', title: 'TIDES'}, {w: 52, h: 200, c: '#4a1e16'}, {w: 66, h: 226, c: '#3a3320', title: 'STORES'}, {w: 48, h: 196, c: '#2d3a2a'},
    ]} />
    {/* barometer and clock on the right wall */}
    <BellClock x={1560} y={230} r={92} h={8} m={0} />
    {/* the table */}
    <path d="M 60 600 L 1860 600 L 1920 1080 L 0 1080 Z" fill="url(#w-mah)" />
    <path d="M 60 600 L 1860 600 L 1864 618 L 56 618 Z" fill="#9a5a3a" opacity={0.6} />
    <path d="M 150 640 L 1770 640 L 1830 1060 L 90 1060 Z" fill="url(#w-paper)" />
    <path d="M 172 656 L 1748 656 L 1804 1044 L 116 1044 Z" fill="none" stroke={rgba(C.ink, 0.4)} strokeWidth={2} />
    {/* faint chart lines: rhumb lines from a compass rose */}
    {Array.from({length: 16}, (_, i) => { const a = i * Math.PI / 8; return <line key={i} x1={1180} y1={860} x2={1180 + Math.cos(a) * 900} y2={860 + Math.sin(a) * 400} stroke={rgba(C.blue, 0.18)} strokeWidth={1.5} />; })}
    <circle cx={1180} cy={860} r={90} fill="none" stroke={rgba(C.blue, 0.35)} strokeWidth={2} />
    <circle cx={1180} cy={860} r={70} fill="none" stroke={rgba(C.blue, 0.25)} strokeWidth={1.5} />
    {/* instruments on the table */}
    <g transform="translate(250,700) rotate(-4)"><rect x={0} y={0} width={250} height={320} rx={8} fill="url(#w-leather)" stroke="#1d0d08" strokeWidth={3} /><rect x={14} y={14} width={222} height={292} rx={4} fill="none" stroke={rgba(C.brass, 0.7)} strokeWidth={3} /><text x={125} y={170} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={40} fill={C.brassL}>ALMANAC</text></g>
    <Dividers ax={1490} bx={1650} y={990} L={250} />
    <SlideRule2D x={600} y={960} w={560} h={58} slide={60} cursor={0.45} rot={-2} />
    <LogBook x={720} y={660} w={620} h={270} open={logOpen} title={logTitle || 'LOG'} rules={9} />
    {children}
    <rect x={0} y={0} width={1920} height={1080} fill="url(#room-spot)" />
    {/* the lamp, hanging from the deckhead: always lit */}
    <Lamp x={960} y={30} s={0.85} swing={swing} level={level} />
  </svg>
);

// ---------------------------------------------------------------- small helpers for scenes
/** A brass name tag (SVG). */
export const BrassTag: React.FC<{x: number; y: number; t: string; s?: number; mono?: boolean; anchor?: 'middle' | 'start'}> = ({x, y, t, s = 28, mono = true, anchor = 'middle'}) => {
  const w = Math.max(60, t.length * s * (mono ? 0.62 : 0.55) + 30), x0 = anchor === 'middle' ? x - w / 2 : x;
  return <g>
    <rect x={x0} y={y - s * 0.95} width={w} height={s * 1.45} rx={7} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
    <text x={x0 + w / 2} y={y + s * 0.18} textAnchor="middle" fontFamily={mono ? MONO : FONT} fontWeight={700} fontSize={s} fill={C.ink}>{t}</text>
  </g>;
};
/** Ink handwriting on paper (SVG). */
export const Ink: React.FC<{x: number; y: number; s?: number; c?: string; anchor?: 'start' | 'middle' | 'end'; o?: number; w?: number; children?: React.ReactNode}> = ({x, y, s = 34, c = C.ink, anchor = 'start', o = 1, w = 400, children}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={HAND} fontWeight={w} fontSize={s} fill={c} opacity={o}>{children}</text>
);
/** Printed text in the serif (SVG). */
export const Print: React.FC<{x: number; y: number; s?: number; c?: string; anchor?: 'start' | 'middle' | 'end'; o?: number; w?: number; italic?: boolean; children?: React.ReactNode}> = ({x, y, s = 34, c = C.ink, anchor = 'start', o = 1, w = 500, italic, children}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={SERIF} fontWeight={w} fontStyle={italic ? 'italic' : undefined} fontSize={s} fill={c} opacity={o}>{children}</text>
);
