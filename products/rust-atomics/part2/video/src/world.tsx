// The auction room: everything drawn for this part. The price board is the atomic variable; people are threads.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {monoStack} from './palette';

type K = string | number;
export const A = {
  brass: '#d9b25f', brassD: '#8d6b2c', brassL: '#f4dc9c', green: '#1d2b25', greenL: '#2b4037', greenD: '#121c18',
  wood: '#5a3a26', woodL: '#7a5136', woodD: '#38231a', paper: '#efe3c6', paperD: '#d8c79f', ink: '#2b2418', inkSoft: '#75664a',
  red: '#b23a3f', redL: '#d4575b', redD: '#7c2429', sold: '#c8484d', cream: '#f3efe6',
  // the three families of operations
  ls: '#5fb0a6', fm: '#d9a441', cx: '#b07ad8',
};
export const M = monoStack(MONO);
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const cl = (p: number) => Math.max(0, Math.min(1, p));
/** progress of p within [a, b], clamped */
export const seg = (p: number, a: number, b: number) => cl((p - a) / (b - a));
/** smooth arc between two points: returns [x, y], lifted by `lift` px in the middle */
export const arc = (x0: number, y0: number, x1: number, y1: number, p: number, lift = 0): [number, number] => [mix(x0, x1, p), mix(y0, y1, p) - Math.sin(Math.PI * p) * lift];

// ------------------------------------------------------------------------------------------ the room
/** The room: panelled wall, picture rail, boarded floor and a soft lamp pool. `floor` is the y of the skirting. */
export const Room: React.FC<{floor?: number; lamp?: [number, number]; o?: number; id: string}> = ({floor = 800, lamp = [960, 360], o = 1, id}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <defs>
      <radialGradient id={`rl${id}`} cx={lamp[0] / 1920} cy={lamp[1] / 1080} r={0.62}><stop offset="0" stopColor="#3b574b" /><stop offset="0.45" stopColor="#22332c" /><stop offset="1" stopColor="#0e1613" /></radialGradient>
      <linearGradient id={`rf${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a271c" /><stop offset="1" stopColor="#1a110d" /></linearGradient>
      <linearGradient id={`rp${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a3122" /><stop offset="1" stopColor="#301f16" /></linearGradient>
    </defs>
    <rect x={-60} y={-60} width={2040} height={floor + 60} fill={`url(#rl${id})`} />
    {Array.from({length: 13}, (_, i) => <rect key={i} x={-60 + i * 160} y={-60} width={80} height={floor + 60} fill="#ffffff" opacity={0.014} />)}
    <rect x={-60} y={floor - 92} width={2040} height={92} fill={`url(#rp${id})`} />
    <rect x={-60} y={floor - 100} width={2040} height={10} fill={A.woodL} /><rect x={-60} y={floor - 90} width={2040} height={3} fill="#000" opacity={0.35} />
    {Array.from({length: 11}, (_, i) => <rect key={i} x={20 + i * 180} y={floor - 72} width={144} height={50} rx={3} fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={4} />)}
    <rect x={-60} y={floor} width={2040} height={1140 - floor} fill={`url(#rf${id})`} />
    {Array.from({length: 17}, (_, i) => { const k = i - 8; return <line key={i} x1={960 + k * 150} y1={floor} x2={960 + k * 330} y2={1140} stroke="#000" strokeOpacity={0.28} strokeWidth={3} />; })}
    <rect x={-60} y={floor} width={2040} height={8} fill="#000" opacity={0.4} />
    <ellipse cx={lamp[0]} cy={floor + 130} rx={760} ry={110} fill="#ffdf9e" opacity={0.05} />
  </svg>
);

// ------------------------------------------------------------------------------------------ the board
/** The price board: an atomic variable. The number is always what memory holds. Top-left at x, y. */
export const Board: React.FC<{x: number; y: number; w?: number; h?: number; name: string; v: React.ReactNode; s?: number; c?: string; o?: number; glow?: number; children?: React.ReactNode; cords?: boolean; style?: React.CSSProperties; nameS?: number}> =
  ({x, y, w = 360, h = 210, name, v, s = 110, c = A.cream, o = 1, glow = 0, children, cords, style, nameS = 28}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
      {cords ? <svg width={w} height={120} style={{position: 'absolute', left: 0, top: -118, overflow: 'visible'}}><line x1={w * 0.2} y1={120} x2={w * 0.5} y2={0} stroke={A.brassD} strokeWidth={5} /><line x1={w * 0.8} y1={120} x2={w * 0.5} y2={0} stroke={A.brassD} strokeWidth={5} /><circle cx={w / 2} cy={0} r={9} fill={A.brass} /></svg> : null}
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(145deg, ${A.brassL}, ${A.brass} 35%, ${A.brassD} 75%, ${A.brass})`, boxShadow: `0 22px 50px rgba(0,0,0,0.55), 0 0 ${60 * glow}px ${rgba(A.brass, 0.7 * glow)}`}} />
      <div style={{position: 'absolute', inset: 14, borderRadius: 7, background: `radial-gradient(ellipse at 50% 30%, ${A.greenL}, ${A.greenD})`, boxShadow: 'inset 0 5px 16px rgba(0,0,0,0.7)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: M, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{v}</div>
        {children}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: h - 14, textAlign: 'center'}}><span style={{display: 'inline-block', fontFamily: M, fontSize: nameS, fontWeight: 700, color: A.ink, background: `linear-gradient(180deg, ${A.brassL}, ${A.brass})`, borderRadius: 7, padding: '3px 16px', boxShadow: '0 6px 14px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'}}>{name}</span></div>
    </div>
  );

// ------------------------------------------------------------------------------------------ people
const ik = (sx: number, sy: number, tx: number, ty: number, a: number, b: number, bend: number) => {
  const dx = tx - sx, dy = ty - sy, d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, a + b - 0.5);
  const ux = dx / d0, uy = dy / d0, k = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - k * k)) * bend;
  return {ex: sx + ux * k - uy * h, ey: sy + uy * k + ux * h, hx: sx + ux * d, hy: sy + uy * d};
};
export type PersonProps = {
  x: number; y: number; s?: number; c: string; skin?: string; hair?: string; style?: 'short' | 'bun' | 'bald' | 'long' | 'cap'; f?: number;
  l?: [number, number]; r?: [number, number]; lb?: number; rb?: number; walk?: number; lean?: number; apron?: string; tag?: string; legs?: boolean; o?: number; look?: number; children?: React.ReactNode; front?: React.ReactNode;
};
/** A person, feet at (x, y), 300 units tall at s = 1. l / r are hand targets in local units (origin at the feet, up negative).
    f is the facing (-1 left, 0 front, 1 right); walk is a phase in radians; look tilts the head (-1 up, 1 down). */
export const Person: React.FC<PersonProps> = ({x, y, s = 1, c, skin = '#d9a57f', hair = '#3a2a20', style = 'short', f = 0, l = [-44, -118], r = [44, -118], lb, rb, walk, lean = 0, apron, tag, legs = true, o = 1, look = 0, children, front}) => {
  // elbows fall downwards and outwards unless a bend is given
  const best = (sx: number, t: [number, number], b?: number) => { if (b !== undefined) return ik(sx, -216, t[0], t[1], 56, 56, b); const p = ik(sx, -216, t[0], t[1], 56, 56, 1), q = ik(sx, -216, t[0], t[1], 56, 56, -1), sc = (e: typeof p) => e.ey + Math.sign(sx) * e.ex * 0.8; return sc(p) > sc(q) ? p : q; };
  const L = best(-30, l, lb), R = best(30, r, rb);
  const sw = walk === undefined ? 0 : Math.sin(walk) * 26, bob = walk === undefined ? 0 : Math.abs(Math.cos(walk)) * 4;
  const dark = '#23252e';
  const arm = (a: typeof L, sx: number, k: string) => (
    <g key={k}>
      <path d={`M${sx},-216 L${a.ex},${a.ey} L${a.hx},${a.hy}`} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={27} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${sx},-216 L${a.ex},${a.ey} L${a.hx},${a.hy}`} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={a.hx} cy={a.hy} r={12} fill={skin} stroke="#000" strokeOpacity={0.25} strokeWidth={2} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y - bob * s}) scale(${s})`} opacity={o}>
      {legs ? <>
        <path d={`M-16,-120 L${-18 + sw},-8`} stroke={dark} strokeWidth={26} strokeLinecap="round" /><path d={`M16,-120 L${18 - sw},-8`} stroke={dark} strokeWidth={26} strokeLinecap="round" />
        <ellipse cx={-18 + sw + f * 8} cy={-4} rx={20} ry={9} fill="#0f1014" /><ellipse cx={18 - sw + f * 8} cy={-4} rx={20} ry={9} fill="#0f1014" />
      </> : null}
      <g transform={`rotate(${lean},0,-120)`}>
        {f > 0 ? arm(L, -30, 'l') : f < 0 ? arm(R, 30, 'r') : null}
        <path d="M-40,-112 C-46,-160 -50,-200 -38,-222 C-28,-236 28,-236 38,-222 C50,-200 46,-160 40,-112 Z" fill={c} stroke="#000" strokeOpacity={0.25} strokeWidth={3} />
        <path d="M14,-232 C42,-232 52,-190 40,-112 L14,-112 Z" fill="#000" opacity={0.13} />
        <path d={`M${-13 + f * 5},-233 L${f * 8},-196 L${13 + f * 5},-233 Z`} fill={A.cream} /><path d={`M${f * 8 - 4},-222 l4,24 l4,-24 z`} fill={A.redD} />
        {apron ? <><path d="M-30,-190 L30,-190 L38,-108 L-38,-108 Z" fill="#cfc6b2" /><path d="M-30,-190 L-12,-226 M30,-190 L12,-226" stroke="#cfc6b2" strokeWidth={5} />
          <text x={0} y={-132} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={44} fill={A.ink}>{apron}</text></> : null}
        <rect x={-9} y={-246} width={18} height={18} fill={skin} /><rect x={-9} y={-240} width={18} height={10} fill="#000" opacity={0.15} />
        <g transform={`translate(${f * 4},-268) rotate(${look * 14 * (f || 1)})`}>
          {style === 'long' ? <><path d="M-26,-6 C-34,24 -36,44 -30,54 L-12,50 C-16,36 -14,20 -18,-4 Z" fill={hair} /><path d="M26,-6 C34,24 36,44 30,54 L12,50 C16,36 14,20 18,-4 Z" fill={hair} /></> : null}
          <ellipse cx={0} cy={0} rx={23} ry={27} fill={skin} />
          {f !== 0 ? <path d={`M${f * 21},-3 q${f * 9},7 ${f * 1},10`} fill={skin} /> : null}
          <circle cx={f * 10 - 8} cy={-1 + look * 3} r={2.8} fill="#1c1713" /><circle cx={f * 10 + 8} cy={-1 + look * 3} r={2.8} fill="#1c1713" />
          <path d={`M${f * 9 - 6},13 q6,4 12,0`} stroke="#7a4a3a" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          {style === 'bald' ? <path d="M-23,-4 q-3,10 2,14 M23,-4 q3,10 -2,14" stroke={hair} strokeWidth={7} fill="none" /> : style === 'cap' ? <><path d="M-25,-8 C-25,-36 25,-36 25,-8 Z" fill={A.woodD} /><path d={`M${-24 + f * 10},-8 h48`} stroke={A.woodD} strokeWidth={7} strokeLinecap="round" /></>
            : <path d={`M-24,-2 C-30,-34 -8,-36 2,-33 C22,-36 30,-18 24,-2 C20,-14 ${8 + f * 8},-18 -2,-17 C-14,-16 -20,-12 -24,-2 Z`} fill={hair} />}
          {style === 'bun' ? <circle cx={-f * 12} cy={-36} r={13} fill={hair} /> : null}
        </g>
        {children}
        {f > 0 ? arm(R, 30, 'r') : f < 0 ? arm(L, -30, 'l') : <>{arm(L, -30, 'l')}{arm(R, 30, 'r')}</>}
        {front}
      </g>
      {tag ? <g transform="translate(0,-336)"><rect x={-tag.length * 8.6 - 14} y={-22} width={tag.length * 17.2 + 28} height={38} rx={9} fill={c} /><text x={0} y={7} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={28} fill="#16181d">{tag}</text></g> : null}
    </g>
  );
};
/** Four stock looks, so each thread keeps the same face through the video. */
export const LOOK = {
  main: {c: '#e8e2d2', skin: '#c98f68', hair: '#2b2018', style: 'short' as const},
  A: {c: '#e08a5b', skin: '#f0c7a4', hair: '#7a3d22', style: 'bun' as const},
  B: {c: '#6aa9ff', skin: '#8d5a3b', hair: '#17110d', style: 'short' as const},
  C: {c: '#9aa3b5', skin: '#e3b591', hair: '#c9c2b6', style: 'bald' as const},
  D: {c: '#7f8aa3', skin: '#b67a52', hair: '#1f1712', style: 'long' as const},
  clerk: {c: '#4b5a52', skin: '#e0b08c', hair: '#4a3524', style: 'short' as const},
  auct: {c: '#6b2730', skin: '#e6bb97', hair: '#ddd6c8', style: 'short' as const},
};

// ------------------------------------------------------------------------------------------ furniture and props
export const Easel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-440 L0,-10" stroke={A.woodD} strokeWidth={16} /><path d="M-18,-430 L-150,0 M18,-430 L150,0" stroke={A.woodL} strokeWidth={18} strokeLinecap="round" />
    <path d="M-160,-130 H160" stroke={A.wood} strokeWidth={22} strokeLinecap="round" /><path d="M-160,-137 H160" stroke={A.woodL} strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** A framed landscape, top-left at x, y. v picks the scene. */
export const Painting: React.FC<{x: number; y: number; w: number; h: number; v?: number; id: string; frame?: boolean}> = ({x, y, w, h, v = 0, id, frame = true}) => {
  const P = [['#f2b880', '#7fb0c9', '#4f7d5c', '#2f5a48', '#f6e3a1'], ['#8fc1d8', '#dfeaf0', '#b08a4a', '#7d5a32', '#fff3c4'], ['#3d4a78', '#e08a6a', '#39465f', '#222c42', '#f7d9b0']][v % 3];
  const b = frame ? Math.min(w, h) * 0.075 : 0;
  return (
    <g transform={`translate(${x},${y})`}>
      <defs><linearGradient id={`ps${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P[1]} /><stop offset="1" stopColor={P[0]} /></linearGradient><clipPath id={`pc${id}`}><rect x={b} y={b} width={w - 2 * b} height={h - 2 * b} /></clipPath>
        <linearGradient id={`pf${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={A.brassL} /><stop offset="0.4" stopColor={A.brass} /><stop offset="1" stopColor={A.brassD} /></linearGradient></defs>
      {frame ? <><rect x={6} y={14} width={w} height={h} fill="#000" opacity={0.35} /><rect width={w} height={h} fill={`url(#pf${id})`} /><rect x={b * 0.55} y={b * 0.55} width={w - b * 1.1} height={h - b * 1.1} fill="none" stroke={A.brassD} strokeWidth={b * 0.16} /></> : null}
      <g clipPath={`url(#pc${id})`}>
        <rect width={w} height={h} fill={`url(#ps${id})`} /><circle cx={w * 0.7} cy={h * 0.36} r={h * 0.1} fill={P[4]} />
        <path d={`M0,${h * 0.62} Q${w * 0.25},${h * 0.4} ${w * 0.5},${h * 0.6} T${w},${h * 0.52} V${h} H0 Z`} fill={P[2]} />
        <path d={`M0,${h * 0.78} Q${w * 0.35},${h * 0.6} ${w * 0.65},${h * 0.76} T${w},${h * 0.72} V${h} H0 Z`} fill={P[3]} />
        <path d={`M${w * 0.44},${h} Q${w * 0.5},${h * 0.85} ${w * 0.6},${h * 0.76} l${w * 0.03},${h * 0.01} Q${w * 0.56},${h * 0.88} ${w * 0.58},${h} Z`} fill={P[4]} opacity={0.7} />
        <g transform={`translate(${w * 0.24},${h * 0.7}) scale(${h / 400})`}><rect x={-6} y={-40} width={12} height={60} fill="#3b2a1d" /><circle cx={0} cy={-70} r={42} fill={P[3]} /><circle cx={-24} cy={-48} r={28} fill={P[3]} /><circle cx={24} cy={-50} r={28} fill={P[2]} /></g>
        <g transform={`translate(${w * 0.8},${h * 0.72}) scale(${h / 400})`}><rect x={-34} y={-40} width={68} height={44} fill="#efe3c6" /><path d="M-44,-38 L0,-74 L44,-38 Z" fill={A.red} /><rect x={-8} y={-20} width={16} height={24} fill="#4a3122" /></g>
      </g>
    </g>
  );
};
/** A gavel: pivot at the end of the handle (x, y); a in degrees, 0 = handle horizontal to the left, head down on the block. */
export const Gavel: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${a})`}>
    <rect x={-330} y={-13} width={330} height={26} rx={13} fill={A.woodL} /><rect x={-330} y={2} width={330} height={11} rx={6} fill="#000" opacity={0.2} /><rect x={-56} y={-17} width={60} height={34} rx={17} fill={A.wood} />
    <rect x={-390} y={-90} width={96} height={180} rx={16} fill={A.wood} /><rect x={-390} y={-90} width={30} height={180} rx={14} fill="#fff" opacity={0.08} />
    <rect x={-398} y={-70} width={112} height={18} rx={7} fill={A.brass} /><rect x={-398} y={52} width={112} height={18} rx={7} fill={A.brass} />
  </g>
);
/** A sheet or slip of paper with mono text. */
export const Slip: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number; o?: number; s?: number; c?: string; bg?: string; sc?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, s = 40, c = A.ink, bg = A.paper, sc = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg) scale(${sc})`, opacity: o, background: `linear-gradient(170deg, ${bg}, ${bg === A.paper ? A.paperD : bg})`, color: c, fontFamily: M, fontSize: s, fontWeight: 700, borderRadius: 6, padding: '8px 18px', boxSizing: 'border-box', boxShadow: '0 10px 24px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', whiteSpace: 'pre', lineHeight: 1.2, ...style}}>{children}</div>
);
/** Full-frame SVG layer. */
export const G: React.FC<{children?: React.ReactNode; o?: number}> = ({children, o = 1}) => <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>{children}</svg>;
/** Plain text placed on the frame. */
export const Tx: React.FC<{x: number; y: number; w?: number; s?: number; c?: string; b?: number; mono?: boolean; center?: boolean; right?: boolean; o?: number; it?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, s = 34, c = C.text, b = 600, mono, center, right, o = 1, it, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: mono ? M : FONT, fontSize: s, fontWeight: b, color: c, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: o, fontStyle: it ? 'italic' : undefined, lineHeight: 1.25, whiteSpace: w ? 'pre-wrap' : 'pre', ...style}}>{children}</div>
);

// ------------------------------------------------------------------------------------------ the three ribbons
const FAM = [{t: 'load · store', c: A.ls}, {t: 'fetch · modify', c: A.fm}, {t: 'compare · exchange', c: A.cx}];
/** The catalogue's three ribbons, hanging at the right edge: the video's map. `on` is the family being discussed. */
export const Ribbons: React.FC<{on?: number; o?: number}> = ({on, o = 1}) => {
  const S = useS();
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {FAM.map((r, i) => {
        const act = on === i, p = act ? S.ease(0, 24, 4) : 0, len = mix(90, 380, p), x = 1744 + i * 52;
        return <g key={i} opacity={act || on === undefined ? 1 : 0.6}><path d={`M${x},-20 V${len} l20,-18 l20,18 V-20 Z`} fill={r.c} /><path d={`M${x + 28},-20 V${len - 12} l12,12 V-20 Z`} fill="#000" opacity={0.14} />
          {act ? <text transform={`translate(${x + 11},16) rotate(90)`} fontFamily={FONT} fontWeight={800} fontSize={27} fill="#1c1713" opacity={seg(p, 0.6, 1)}>{r.t}</text> : null}</g>;
      })}
    </svg>
  );
};
export {interpolate, CL};
