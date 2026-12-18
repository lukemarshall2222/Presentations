// Part 4's world: a radio studio. The ON AIR lamp over the door is the lock's one boolean (lit = locked).
// Drawn pieces: the studio wall (acoustic panels), the lamp, a studio door, presenters, and Rough.js helpers.
import React, {useId} from 'react';
import rough from 'roughjs';
import {C, FONT, MONO, HAND, rgba, useS, interpolate, CL} from './kit';
import {R, monoStack} from './palette';
import {TH} from './series';

export {C, FONT, MONO, HAND, rgba, useS, R, monoStack, TH, interpolate, CL};
export type K = string | number;

/** The studio's own colours. The lamp red is only ever on the lamp's glass and on lit bands, never on text. */
export const ST = {
  wall: '#231f1d', wallHi: '#332b27', foam: '#2b2522', foamHi: '#3a312c', wood: '#7a5636', woodD: '#4a3221', woodL: '#9a7148',
  metal: '#9aa0aa', metalD: '#4b505a', metalK: '#2a2d33', lamp: '#ff4d3d', lampOff: '#3b2a28', glass: '#15181d',
  door: '#4f4540', doorD: '#342c28', doorL: '#665a53', skin: '#d9a983', felt: '#5b2e2a', ink: '#f3efe6',
  /** orderings, as in the series */
  acq: '#5fd99a', rel: '#ffbf5e', rlx: '#9aa3b5',
};
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (p: number, a: number, b: number) => cl01((p - a) / (b - a));
export const mixc = (a: string, b: string, p: number) => {
  const h = (s: string) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], cl01(p)))).join(',')})`;
};

export const Sv: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; f?: string; i?: boolean; o?: number; ls?: number; rot?: number; children?: React.ReactNode}> =
  ({x, y, s = 30, c = C.text, w = 600, a = 'middle', f = FONT, i, o = 1, ls, rot, children}) => (
    <text x={x} y={y} fontFamily={f} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontStyle={i ? 'italic' : undefined} opacity={o} letterSpacing={ls} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
  );
/** A path that draws itself with p (0..1). */
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; o?: number; dash?: string}> = ({d, p, c, w = 5, o = 1, dash}) =>
  p <= 0 ? null : <path d={d} pathLength={1000} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash ?? '1000 1000'} strokeDashoffset={dash ? 0 : 1000 * (1 - Math.min(1, p))} />;

// ------------------------------------------------------------------ the studio wall
/** Dark studio wall with acoustic foam panels in a grid, a warm light from (lx, ly)%, and an optional floor at y. */
export const Studio: React.FC<{floor?: number; lx?: number; ly?: number; o?: number; dim?: number}> = ({floor, lx = 50, ly = 20, o = 1, dim = 0}) => (
  <div style={{position: 'absolute', left: -40, top: -40, width: 2000, height: 1160, opacity: o, background: ST.wall, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0,
      backgroundImage: `linear-gradient(135deg, ${rgba('#ffffff', 0.035)} 25%, transparent 25%, transparent 50%, ${rgba('#000000', 0.18)} 50%, ${rgba('#000000', 0.18)} 75%, transparent 75%),
        linear-gradient(45deg, ${rgba('#000000', 0.12)} 25%, transparent 25%, transparent 75%, ${rgba('#ffffff', 0.02)} 75%)`,
      backgroundSize: '38px 38px'}} />
    <div style={{position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(90deg, rgba(0,0,0,0.55) 0 6px, transparent 6px 228px), repeating-linear-gradient(0deg, rgba(0,0,0,0.55) 0 6px, transparent 6px 228px)`}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1200px 820px at ${lx}% ${ly}%, rgba(255,205,150,0.13), transparent 70%), radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,${0.55 + dim}) 100%)`}} />
    {floor ? <div style={{position: 'absolute', left: 0, right: 0, top: floor + 40, bottom: 0, background: 'linear-gradient(180deg, #3b302a, #1d1816 60%)', borderTop: '6px solid #15110f'}}>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 160px)'}} />
    </div> : null}
  </div>
);

// ------------------------------------------------------------------ the ON AIR lamp
/** The lamp, centred on (x, y), w wide. lit 0..1. Words on the glass default to ON AIR. */
export const OnAir: React.FC<{x: number; y: number; w?: number; lit: number; text?: string; ts?: number; glow?: number; o?: number}> = ({x, y, w = 300, lit, text = 'ON AIR', ts, glow = 1, o = 1}) => {
  const id = useId().replace(/:/g, '');
  const h = w * 0.36, l = cl01(lit);
  const glass = mixc(ST.lampOff, ST.lamp, l);
  const fs = ts ?? h * 0.5;
  return (
    <g opacity={o}>
      {glow && l > 0 ? <>
        <defs><radialGradient id={`g${id}`}><stop offset="0" stopColor={ST.lamp} stopOpacity={0.55 * l} /><stop offset="1" stopColor={ST.lamp} stopOpacity={0} /></radialGradient></defs>
        <ellipse cx={x} cy={y + h * 0.2} rx={w * mix(0.7, 1.15, glow)} ry={h * mix(1.3, 2.6, glow)} fill={`url(#g${id})`} opacity={mix(0.6, 1, glow)} />
      </> : null}
      <rect x={x - w / 2 - 14} y={y - h / 2 - 12} width={w + 28} height={h + 24} rx={14} fill={ST.metalK} stroke={ST.metalD} strokeWidth={3} />
      <rect x={x - w / 2 - 6} y={y - h / 2 - 4} width={w + 12} height={6} rx={3} fill={rgba('#ffffff', 0.12)} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill={glass} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h * 0.45} rx={8} fill={rgba('#ffffff', 0.08 + 0.1 * l)} />
      <text x={x} y={y + fs * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} letterSpacing={fs * 0.12}
        fill={l > 0.5 ? '#fff4ea' : rgba('#000000', 0.45)} stroke={l > 0.5 ? undefined : rgba('#ffffff', 0.08)} strokeWidth={2}>{text}</text>
      {[-1, 1].map(k => <circle key={k} cx={x + k * (w / 2 + 2)} cy={y} r={5} fill={ST.metalD} />)}
    </g>
  );
};

// ------------------------------------------------------------------ a studio door
/** A studio door, top-left (x, y), w × h, with a porthole window. open 0..1 swings it inward (drawn narrowing to the hinge side). */
export const Door: React.FC<{x: number; y: number; w?: number; h?: number; open?: number; inside?: string; hinge?: 'l' | 'r'; o?: number}> = ({x, y, w = 260, h = 520, open = 0, inside = '#0d0f12', hinge = 'l', o = 1}) => {
  const id = useId().replace(/:/g, '');
  const ow = w * (1 - 0.82 * cl01(open));
  const dx = hinge === 'l' ? x : x + w - ow;
  const skew = 22 * cl01(open);
  const pts = hinge === 'l' ? `${dx},${y} ${dx + ow},${y + skew} ${dx + ow},${y + h - skew} ${dx},${y + h}` : `${dx},${y + skew} ${dx + ow},${y} ${dx + ow},${y + h} ${dx},${y + h - skew}`;
  const wx = dx + ow / 2, wy = y + h * 0.3;
  return (
    <g opacity={o}>
      <rect x={x - 22} y={y - 22} width={w + 44} height={h + 22} rx={6} fill={ST.doorD} stroke={rgba('#000000', 0.5)} strokeWidth={3} />
      <rect x={x} y={y} width={w} height={h} fill={inside} />
      <defs><linearGradient id={`d${id}`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={ST.doorL} /><stop offset="1" stopColor={ST.door} /></linearGradient></defs>
      <polygon points={pts} fill={`url(#d${id})`} stroke={rgba('#000000', 0.45)} strokeWidth={3} />
      {open < 0.6 ? <>
        <ellipse cx={wx} cy={wy} rx={ow * 0.24} ry={w * 0.24} fill="#2b3a46" stroke={ST.metal} strokeWidth={8} />
        <ellipse cx={wx - ow * 0.05} cy={wy - w * 0.06} rx={ow * 0.09} ry={w * 0.05} fill={rgba('#ffffff', 0.18)} />
        <rect x={hinge === 'l' ? dx + ow - 46 : dx + 20} y={y + h * 0.55} width={26} height={74} rx={10} fill={ST.metal} />
        <rect x={dx + ow * 0.12} y={y + h - 70} width={ow * 0.76} height={40} rx={4} fill={rgba('#000000', 0.25)} />
      </> : null}
    </g>
  );
};

// ------------------------------------------------------------------ a presenter
type Pose = 'stand' | 'sit' | 'reach' | 'walk';
/** A presenter in a thread's colour. (x, y) is between the feet; s = 1 is 300 px tall. arm: where the hand reaches. */
export const Figure: React.FC<{x: number; y: number; s?: number; c?: string; pose?: Pose; arm?: [number, number]; look?: number; o?: number; headset?: boolean; step?: number}> =
  ({x, y, s = 1, c = TH.A, pose = 'stand', arm, look = 0, o = 1, headset, step = 0}) => {
    const sit = pose === 'sit';
    const hip = sit ? -120 : -140, sh = sit ? -230 : -250, hd = sit ? -265 : -285;
    const leg = (side: number) => sit
      ? `M${side * 12},${hip} L${side * 12 + 60},${hip + 4} L${side * 12 + 64},0`
      : `M${side * 12},${hip} L${side * 16 + side * step * 26},-4`;
    const shade = 'rgba(0,0,0,0.25)';
    const ax = arm ? (arm[0] - x) / s : 46, ay = arm ? (arm[1] - y) / s : sh + 110;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        <path d={leg(-1)} stroke="#2c2f37" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={leg(1)} stroke="#363a44" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M-44,${sh + 10} Q-48,${hip + 6} -34,${hip + 10} L34,${hip + 10} Q48,${hip + 6} 44,${sh + 10} Q0,${sh - 12} -44,${sh + 10} Z`} fill={c} />
        <path d={`M8,${sh + 4} Q46,${sh + 10} 40,${hip + 8} L34,${hip + 10} L10,${hip + 10} Z`} fill={shade} />
        <path d={`M-38,${sh + 18} Q-58,${sh + 70} -46,${sh + 120}`} stroke={c} strokeWidth={22} strokeLinecap="round" fill="none" />
        <path d={`M38,${sh + 18} Q${(38 + ax) / 2 + 10},${(sh + 18 + ay) / 2 - 10} ${ax},${ay}`} stroke={c} strokeWidth={22} strokeLinecap="round" fill="none" />
        <circle cx={ax} cy={ay} r={12} fill={ST.skin} />
        <rect x={-9} y={hd + 24} width={18} height={22} fill={ST.skin} />
        <circle cx={0} cy={hd} r={34} fill={ST.skin} />
        <path d={`M-34,${hd - 4} Q-30,${hd - 42} 0,${hd - 40} Q32,${hd - 40} 34,${hd - 6} Q20,${hd - 24} 0,${hd - 26} Q-18,${hd - 24} -34,${hd - 4} Z`} fill="#3a2a1e" />
        {look !== 2 ? <circle cx={look * 14 + 6} cy={hd - 2} r={4} fill="#2a1d14" /> : null}
        {look !== 2 ? <circle cx={look * 14 - 10} cy={hd - 2} r={4} fill="#2a1d14" /> : null}
        {headset ? <><path d={`M-36,${hd} Q0,${hd - 62} 36,${hd}`} stroke="#1c1e22" strokeWidth={7} fill="none" /><rect x={-44} y={hd - 12} width={14} height={26} rx={6} fill="#1c1e22" /><rect x={30} y={hd - 12} width={14} height={26} rx={6} fill="#1c1e22" /></> : null}
      </g>
    );
  };

// ------------------------------------------------------------------ Rough.js
export const gen = rough.generator();
type Drawable = ReturnType<typeof gen.rectangle>;
/** Draws a Rough.js shape. t 0..1 draws the outline on; ft fills the shading in (defaults to t). */
export const RP: React.FC<{d: Drawable; t?: number; ft?: number; o?: number}> = ({d, t = 1, ft = t, o = 1}) => {
  const ps = gen.toPaths(d);
  return <g opacity={o}>{ps.map((p, i) => {
    const outline = i === ps.length - 1 && p.stroke === d.options.stroke, u = outline ? t : ft;
    if (u <= 0) return null;
    return <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray={u >= 1 ? undefined : '1 1'} strokeDashoffset={u >= 1 ? undefined : 1 - u} strokeLinecap="round" strokeLinejoin="round" />;
  })}</g>;
};
/** A code card that uses the series' RustCard look but takes plain lines, for slides that crop a listing. */
export const tabs = (t: string) => t.replace(/\t+/g, '  ');
