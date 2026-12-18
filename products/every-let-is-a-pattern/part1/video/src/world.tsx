// Every Let Is a Pattern's world: a cricket ground (a new ball with its maker's stamp, the keeper's gloves,
// the ground from above with bowler, pitch and covers, a scorebook, stumps), plus the video's own diagrams
// (the broken number line, swatches, the program cursor). Drawings only; state comes in as props.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';

export const mono = monoStack(MONO);
export const NEVER = 1e6;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
/** A value that travels through [frame, value] knots with eased moves. */
export const path = (f: number, K: [number, number][]) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
/** Arm colours for drawings of one match (never on code cards). */
export const ARM = [C.gold, C.violet, C.teal, C.blue];
export const PAPER = '#f4ecd8', PAPER2 = '#e4d8bc', INK = '#2b2723', INK2 = '#6f6553';
export const GRASS = '#3f7a3c', GRASS2 = '#356b33', PITCH = '#c9b27a', LEATHER = '#a8231f';

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML). */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 700, bg, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...(bg ? {background: rgba(C.bg, 0.86), border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px'} : {}), ...style}}>{paintRust(t)}</div>
);
/** Width of n mono characters at size s. */
export const cw = (n: number, s: number) => n * 0.6 * s;

// ---------------------------------------------------------------------------------------- the new ball
/** A new cricket ball, turning about its vertical axis by theta (degrees). Its maker's stamp sits at the centre of
    the hemisphere that faces us at theta 0; the seam then runs round the silhouette. */
export const Ball: React.FC<{cx: number; cy: number; R: number; theta: number; stamp?: string[]; o?: number; shadow?: number}> = ({cx, cy, R, theta, stamp = [], o = 1, shadow = 1}) => {
  const id = useUid();
  const t = theta * Math.PI / 180, c = Math.cos(t), sn = Math.sin(t);
  // the seam: the great circle that faces us edge-on at theta 0; visible half is where -cos(u)·sin(t) > 0
  const seam = (dr: number) => {
    const pts: string[] = [];
    const sideRight = sn < 0;  // turning toward 0 from negative: the seam shows on the right
    for (let k = 0; k <= 60; k++) {
      const u = -Math.PI / 2 + (Math.PI * k) / 60;
      const x = (R + dr) * Math.cos(u) * Math.abs(c) * (sideRight ? 1 : -1), y = (R + dr) * Math.sin(u);
      pts.push(`${(cx + x).toFixed(1)},${(cy + y).toFixed(1)}`);
    }
    return 'M' + pts.join(' L');
  };
  const sx = cx + R * sn, scl = Math.max(0.02, c);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <defs>
        <radialGradient id={id + 'b'} cx="0.36" cy="0.3" r="0.78"><stop offset="0" stopColor="#e2554a" /><stop offset="0.35" stopColor={LEATHER} /><stop offset="0.8" stopColor="#6d1311" /><stop offset="1" stopColor="#3a0908" /></radialGradient>
        <radialGradient id={id + 's'} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.45" stopColor="#f2c25a" /><stop offset="0.55" stopColor="#c8922a" /><stop offset="1" stopColor="#f7d777" /></linearGradient>
        <clipPath id={id + 'c'}><circle cx={cx} cy={cy} r={R} /></clipPath>
      </defs>
      {shadow > 0 ? <ellipse cx={cx + 20} cy={cy + R * 0.98} rx={R * 0.85} ry={R * 0.12} fill="#000" opacity={0.45 * shadow} /> : null}
      <circle cx={cx} cy={cy} r={R} fill={`url(#${id}b)`} />
      <g clipPath={`url(#${id}c)`}>
        {/* the seam: two rows of stitching either side of a raised ridge */}
        {Math.abs(c) < 0.995 ? <>
          <path d={seam(0)} fill="none" stroke="#5a0d0b" strokeWidth={14} strokeLinecap="round" />
          <path d={seam(0)} fill="none" stroke="#c4473c" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
          <path d={seam(-14)} fill="none" stroke="#f1e6d0" strokeWidth={5} strokeDasharray="4 9" opacity={0.9} />
          <path d={seam(14)} fill="none" stroke="#f1e6d0" strokeWidth={5} strokeDasharray="4 9" opacity={0.9} />
        </> : null}
        {/* the maker's stamp, in gold foil, foreshortened as it turns */}
        {c > 0.05 && stamp.length ? <g transform={`translate(${sx},${cy}) scale(${scl},1)`}>
          <ellipse cx={0} cy={0} rx={R * 0.8} ry={R * 0.56} fill="none" stroke={`url(#${id}g)`} strokeWidth={6} />
          <ellipse cx={0} cy={0} rx={R * 0.74} ry={R * 0.5} fill="none" stroke={`url(#${id}g)`} strokeWidth={2.5} />
          {[-1, 1].map(k => <path key={k} d={`M${k * 18},${-R * 0.56 - 2} l${-k * 18},-22 l${-k * 18},22`} fill="none" stroke={`url(#${id}g)`} strokeWidth={4} />)}
          {stamp.map((l, i) => <text key={i} x={0} y={(i - (stamp.length - 1) / 2) * R * 0.28 + R * 0.09} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={R * 0.24} fill={`url(#${id}g)`} stroke="#7a4b0c" strokeWidth={1.2} strokeOpacity={0.6}>{l}</text>)}
        </g> : null}
        {/* lacquer: a soft highlight and a rim of reflected light */}
        <ellipse cx={cx - R * 0.38} cy={cy - R * 0.42} rx={R * 0.32} ry={R * 0.2} fill={`url(#${id}s)`} transform={`rotate(-30 ${cx - R * 0.38} ${cy - R * 0.42})`} />
        <circle cx={cx} cy={cy} r={R - 3} fill="none" stroke="#ff9a7a" strokeOpacity={0.18} strokeWidth={6} />
      </g>
    </svg>
  );
};

/** The groundsman's bench: a plank seen from the front. */
export const Bench: React.FC<{y: number; o?: number}> = ({y, o = 1}) => o <= 0 ? null : (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <rect x={260} y={y} width={1400} height={46} rx={8} fill="#7a5532" />
    <rect x={260} y={y} width={1400} height={10} rx={5} fill="#a97c4f" />
    {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${330 + i * 230},${y + 22} q60,-6 120,2`} stroke="#5f4126" strokeWidth={3} fill="none" opacity={0.6} />)}
    <rect x={320} y={y + 46} width={40} height={240} fill="#5b3e24" /><rect x={1560} y={y + 46} width={40} height={240} fill="#5b3e24" />
  </svg>
);

/** A wicketkeeper's glove holding a ball centred at (cx, cy), radius R: the pocket and fingers sit behind the ball,
    and only the padded heel and the cuff come in front, below the ball's face, so its stamp stays readable.
    up 0..1 brings it from below; close 0..1 curls the fingers and thumb round the ball's edge.
    Draw it twice: once before the ball (back), once after it (front). */
export const Glove: React.FC<{cx: number; cy: number; R: number; up: number; close: number; front?: boolean; o?: number}> = ({cx, cy, R, up, close, front, o = 1}) => {
  const id = useUid();
  if (up <= 0) return null;
  const dy = (1 - up) * 760;
  const LEA = '#efe8d8', LEA2 = '#cfc5ae', LEA3 = '#8f846e', TRIM = '#2f8f5b';
  const P = (r: number, deg: number): [number, number] => [cx + r * R * Math.cos(deg * Math.PI / 180), cy + r * R * Math.sin(deg * Math.PI / 180)];
  /** A padded finger: a curved tube from its base, out along an angle, curling by `curl` degrees. */
  const finger = (k: string, base: number, out: number, curl: number, len: number, w: number) => {
    const b = P(0.86, base);
    const a0 = (out) * Math.PI / 180, a1 = (out + curl) * Math.PI / 180;
    const m: [number, number] = [b[0] + Math.cos(a0) * len * R * 0.55, b[1] + Math.sin(a0) * len * R * 0.55];
    const t: [number, number] = [m[0] + Math.cos(a1) * len * R * 0.5, m[1] + Math.sin(a1) * len * R * 0.5];
    const d = `M${b[0]},${b[1]} Q${m[0]},${m[1]} ${t[0]},${t[1]}`;
    return <g key={k}>
      <path d={d} stroke={LEA3} strokeWidth={w * R + 6} strokeLinecap="round" fill="none" />
      <path d={d} stroke={LEA2} strokeWidth={w * R} strokeLinecap="round" fill="none" />
      <path d={d} stroke={LEA} strokeWidth={w * R * 0.7} strokeLinecap="round" fill="none" transform="translate(-3,-4)" />
      <path d={d} stroke="#ffffff" strokeWidth={w * R * 0.18} strokeLinecap="round" fill="none" opacity={0.55} transform="translate(-6,-8)" />
      <path d={d} stroke={LEA3} strokeWidth={2.5} strokeDasharray="7 8" fill="none" opacity={0.75} />
    </g>;
  };
  // four fingers on the right, one thumb on the left; open they splay outwards, closed they hug the ball
  const F = [{b: 28, o0: 10, o1: -50, c0: 0, c1: -45}, {b: 6, o0: -14, o1: -72, c0: 0, c1: -45}, {b: -16, o0: -38, o1: -94, c0: 0, c1: -45}, {b: -36, o0: -60, o1: -114, c0: 0, c1: -40}];
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${dy}px)`, opacity: o}}>
      <defs>
        <linearGradient id={id + 'l'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.55" stopColor={LEA} /><stop offset="1" stopColor={LEA2} /></linearGradient>
        <radialGradient id={id + 'p'} cx="0.5" cy="0.35" r="0.7"><stop offset="0" stopColor="#7d5634" /><stop offset="1" stopColor="#3e2814" /></radialGradient>
      </defs>
      {!front ? <g>
        {/* the back of the hand and the dark pocket the ball sits in */}
        <ellipse cx={cx} cy={cy + R * 0.5} rx={R * 1.12} ry={R * 0.78} fill={`url(#${id}l)`} stroke={LEA3} strokeWidth={4} />
        <ellipse cx={cx} cy={cy + R * 0.42} rx={R * 0.98} ry={R * 0.62} fill={`url(#${id}p)`} />
        {F.map((f, i) => finger('f' + i, f.b, lerp(f.o0, f.o1, close), lerp(f.c0, f.c1, close), i === 1 || i === 2 ? 1.0 : 0.9, 0.27))}
        {finger('t', 168, lerp(200, 246, close), lerp(10, 45, close), 0.85, 0.3)}
      </g> : <g>
        {/* the padded heel, in front of the ball's lowest part, then the cuff and its strap */}
        <path d={`M${cx - R * 1.06},${cy + R * 0.62} C${cx - R * 0.8},${cy + R * 1.18} ${cx + R * 0.8},${cy + R * 1.18} ${cx + R * 1.06},${cy + R * 0.62}
          L${cx + R * 0.86},${cy + R * 1.34} L${cx - R * 0.86},${cy + R * 1.34} Z`} fill={`url(#${id}l)`} stroke={LEA3} strokeWidth={4} />
        <path d={`M${cx - R * 0.98},${cy + R * 0.72} C${cx - R * 0.7},${cy + R * 1.14} ${cx + R * 0.7},${cy + R * 1.14} ${cx + R * 0.98},${cy + R * 0.72}`} stroke={TRIM} strokeWidth={R * 0.07} fill="none" strokeLinecap="round" />
        <path d={`M${cx - R * 0.7},${cy + R * 1.0} C${cx - R * 0.4},${cy + R * 1.2} ${cx + R * 0.4},${cy + R * 1.2} ${cx + R * 0.7},${cy + R * 1.0}`} stroke={LEA3} strokeWidth={2.5} strokeDasharray="8 8" fill="none" />
        <rect x={cx - R * 0.84} y={cy + R * 1.3} width={R * 1.68} height={R * 0.36} rx={R * 0.07} fill={LEA2} stroke={LEA3} strokeWidth={3} />
        <rect x={cx - R * 0.84} y={cy + R * 1.38} width={R * 1.68} height={R * 0.15} fill={TRIM} />
        <rect x={cx + R * 0.36} y={cy + R * 1.34} width={R * 0.34} height={R * 0.23} rx={6} fill="#246f47" stroke="#1b5537" strokeWidth={2} />
      </g>}
    </svg>
  );
};

// ---------------------------------------------------------------------------------------- a code card with moving lines
export type CL = {t: string; dy?: number; dx?: number; o?: number; red?: number; hidden?: boolean; n?: number};
/** A Rust code card whose lines can move, fade, be lifted out or turn red; same geometry as RustCard
    (rustGeom(x, y, s) aims at its lines). rows sets the card's height in lines (it may be fractional, to animate).
    n on a line types it in (characters shown). */
export const CodeCard: React.FC<{x: number; y: number; s?: number; w?: number; lines: CL[]; rows?: number; o?: number; border?: string; children?: React.ReactNode; clip?: boolean}> =
  ({x, y, s = 30, w, lines, rows, o = 1, border = C.violet, children}) => {
  const lh = s * 1.5;
  const W = w ?? Math.round(Math.max(...lines.map(l => l.t.length)) * s * 0.6 + 64 + 8);
  const H = 44 + (rows ?? lines.length) * lh;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {lines.map((l, i) => l.hidden || (l.o ?? 1) <= 0 ? null : (
        <div key={i} style={{position: 'absolute', left: 32 + (l.dx ?? 0), top: 22 + (i + (l.dy ?? 0)) * lh, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: l.o ?? 1}}>
          {(l.red ?? 0) > 0 ? <div style={{position: 'absolute', left: -10, right: -10, top: 2, bottom: 2, borderRadius: 6, background: rgba(C.red, 0.18 * (l.red ?? 0)), borderLeft: `4px solid ${rgba(C.red, l.red ?? 0)}`}} /> : null}
          <span style={{position: 'relative'}}>{paintRust(l.n === undefined ? l.t : l.t.slice(0, Math.max(0, Math.floor(l.n))))}</span>
        </div>
      ))}
      {children}
    </div>
  );
};
/** Lines of a multi-line string. */
export const L = (code: string) => code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');

// ---------------------------------------------------------------------------------------- paint swatches
/** A paint chip: a swatch of colour with a drip of paint on top, and its name. grey 0..1 greys it out; pick 0..1 picks it out. */
export const Swatch: React.FC<{x: number; y: number; c: string | string[]; label: string; grey?: number; pick?: number; o?: number; w?: number}> = ({x, y, c, label, grey = 0, pick = 0, o = 1, w = 330}) => {
  const id = useUid();
  const cols = Array.isArray(c) ? c : [c];
  const g = (col: string) => mix(col, '#4a4e57', grey * 0.85);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 84, opacity: o * (1 - 0.35 * grey), transform: `scale(${1 + 0.08 * pick})`, transformOrigin: '0 50%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#262b35', border: `2px solid ${pick > 0 ? rgba(C.text, 0.4 + 0.6 * pick) : '#3a404d'}`, boxShadow: `0 10px 24px rgba(0,0,0,0.4)${pick > 0 ? `, 0 0 ${30 * pick}px ${rgba(g(cols[0]), 0.7 * pick)}` : ''}`}} />
      <svg width={110} height={84} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">{cols.map((col, i) => <stop key={i} offset={cols.length === 1 ? 0 : i / (cols.length - 1)} stopColor={g(col)} />)}{cols.length === 1 ? <stop offset="1" stopColor={dk(g(cols[0]), 0.25)} /> : null}</linearGradient>
        </defs>
        <path d="M12,22 Q12,10 24,10 L86,10 Q98,10 98,22 L98,62 Q98,74 86,74 L24,74 Q12,74 12,62 Z" fill={`url(#${id})`} />
        <path d="M30,74 q0,14 7,14 q7,0 7,-14 Z" fill={g(cols[cols.length - 1])} />
        <path d="M22,18 H70" stroke="#fff" strokeOpacity={0.4} strokeWidth={5} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: 116, top: 0, height: 84, lineHeight: '84px', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: grey > 0.5 ? C.dim : C.text}}>{label}</div>
    </div>
  );
};
/** A thin connector from (x1, y1) to (x2, y2), bending horizontally. */
export const Wire: React.FC<{x1: number; y1: number; x2: number; y2: number; c?: string; p?: number; o?: number; w?: number}> = ({x1, y1, x2, y2, c = C.gold, p = 1, o = 1, w = 3}) => {
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2, len = Math.hypot(x2 - x1, y2 - y1) * 1.25;
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}><path d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`} fill="none" stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} /></svg>;
};

// ---------------------------------------------------------------------------------------- the ground from above
/** A person seen from above: shoulders, arms, and a capped head. facing in degrees (0 = right). */
export const Above: React.FC<{x: number; y: number; facing?: number; shirt?: string; cap?: string; s?: number; arm?: number; o?: number}> = ({x, y, facing = 0, shirt = '#f2efe6', cap = '#1f4f8a', s = 1, arm = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${facing}) scale(${s})`} opacity={o}>
    <ellipse cx={4} cy={6} rx={22} ry={44} fill="#000" opacity={0.25} />
    {/* arms */}
    <path d={`M0,-30 Q${16 + 20 * arm},-46 ${30 + 26 * arm},${-40 - 10 * arm}`} stroke={shirt} strokeWidth={13} strokeLinecap="round" fill="none" />
    <path d="M0,30 Q16,46 30,40" stroke={shirt} strokeWidth={13} strokeLinecap="round" fill="none" />
    <circle cx={30 + 26 * arm} cy={-40 - 10 * arm} r={7} fill="#c99a76" />
    <circle cx={30} cy={40} r={7} fill="#c99a76" />
    <ellipse cx={0} cy={0} rx={17} ry={38} fill={shirt} stroke="#b9b3a4" strokeWidth={2} />
    <circle cx={2} cy={0} r={15} fill={cap} />
    <path d="M10,-11 Q24,0 10,11 Z" fill={dk(cap, 0.3)} />
  </g>
);
/** The ground from above: grass with mowing stripes, the boundary, the pitch with its creases and stumps.
    covers 0..1 pulls the covers over the pitch from the right; rain darkens the grass. */
export const Ground: React.FC<{x: number; y: number; w: number; h: number; py: number; p0: number; p1: number; covers?: number; wet?: number}> = ({x, y, w, h, py, p0, p1, covers = 0, wet = 0}) => {
  const id = useUid();
  const g1 = mix(GRASS, '#22412a', wet * 0.5), g2 = mix(GRASS2, '#1d3a25', wet * 0.5);
  const cw0 = p1 - p0 + 60, cx1 = p1 + 30, cx0 = cx1 - cw0 * covers;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={180} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={g1} />
        {Array.from({length: Math.ceil(w / 70)}, (_, i) => i % 2 ? <rect key={i} x={x + i * 70} y={y} width={70} height={h} fill={g2} /> : null)}
        <rect x={x + 26} y={y + 26} width={w - 52} height={h - 52} rx={160} fill="none" stroke="#f4f1e8" strokeWidth={5} opacity={0.85} />
      </g>
      <rect x={x} y={y} width={w} height={h} rx={180} fill="none" stroke="#1d3a22" strokeWidth={6} />
      {/* the pitch */}
      <rect x={p0} y={py - 50} width={p1 - p0} height={100} rx={6} fill={mix(PITCH, '#8d7a52', wet * 0.4)} />
      {[0.3, 0.55, 0.8].map((t, i) => <ellipse key={i} cx={lerp(p0, p1, t)} cy={py + (i - 1) * 14} rx={50} ry={16} fill="#b59a62" opacity={0.45} />)}
      {[p0 + 40, p1 - 40].map((cx, i) => <g key={i}>
        <path d={`M${cx},${py - 62} V${py + 62}`} stroke="#fff" strokeWidth={4} />
        <path d={`M${cx + (i ? 30 : -30)},${py - 26} V${py + 26}`} stroke="#fff" strokeWidth={4} />
        {[-9, 0, 9].map(d => <rect key={d} x={cx + (i ? 30 : -30) - 3} y={py + d - 3} width={6} height={6} rx={1} fill="#e8cf94" stroke="#6b4a2e" strokeWidth={1.5} />)}
      </g>)}
      {/* the covers, pulled from the right */}
      {covers > 0 ? <g>
        <rect x={cx0} y={py - 64} width={cx1 - cx0} height={128} rx={8} fill="#cfd8e3" stroke="#7d8a9c" strokeWidth={3} />
        {Array.from({length: Math.floor((cx1 - cx0) / 60)}, (_, i) => <path key={i} d={`M${cx1 - 30 - i * 60},${py - 62} q-10,62 0,124`} stroke="#93a1b4" strokeWidth={3} fill="none" opacity={0.7} />)}
        <rect x={cx0} y={py - 64} width={14} height={128} rx={5} fill="#7d8a9c" />
      </g> : null}
    </svg>
  );
};
