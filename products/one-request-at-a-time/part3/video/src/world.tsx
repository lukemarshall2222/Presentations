// When to Let Go's own drawings (the barber's shop, browser card and request tokens are in shop.tsx, shared).
// Each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {R, monoStack} from './palette';
import {paintRust, TerminalCard, termGeom} from './rustkit';

export const mono = monoStack(MONO);
/** Worker colours, fixed for the series: worker 0 blue, 1 teal, 2 gold, 3 violet; main is cream. */
export const WC = [C.blue, C.teal, C.gold, C.violet];
export const MAINC = '#f3efe6';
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
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
/** A damped wobble: 0 at t<=0, rings down over `len` frames. */
export const wob = (t: number, len = 30, freq = 0.55) => t <= 0 ? 0 : Math.sin(t * freq) * Math.exp(-3 * t / len);

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML). */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 500, bg, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...(bg ? {background: R.code, border: `2px solid ${C.line}`, borderRadius: 12, padding: '8px 18px'} : {}), ...style}}>{paintRust(t)}</div>
);

// ---------------------------------------------------------------------------------------- terminal with thread tabs
type K = string | number;
export type TLine = {t: string; at: K; d?: number; tab?: string; c?: string};
/** A terminal card whose output lines carry a small tab in the colour of the thread that printed them. */
export const Term: React.FC<{x: number; y: number; s?: number; w?: number; cmd?: string; cmdAt?: K; at?: K; d?: number; out?: K; lines: TLine[]; title?: string; rows?: number; children?: React.ReactNode}> = ({x, y, s = 26, w, cmd, cmdAt, at = 0, d = 0, out, lines, title, rows, children}) => {
  const S = useS();
  const g = termGeom(x, y, s);
  const off = cmd ? 1 : 0;
  return (
    <TerminalCard x={x} y={y} s={s} w={w} cmd={cmd ?? ''} cmdAt={cmdAt} at={at} d={d} out={out} title={title} rows={rows} lines={lines.map(l => ({t: l.t, at: l.at, d: l.d, c: l.c}))}>
      {lines.map((l, i) => {
        if (!l.tab || !S.on(l.at, l.d ?? 0)) return null;
        const p = interpolate(S.f, [S.at(l.at, l.d ?? 0), S.at(l.at, (l.d ?? 0) + 6)], [0, 1], CL);
        return <div key={i} style={{position: 'absolute', left: 12, top: g.lineTop(i + off) - y + s * 0.18, width: 8, height: s * 1.14, borderRadius: 3, background: l.tab, opacity: p}} />;
      })}
      {children}
    </TerminalCard>
  );
};

// ---------------------------------------------------------------------------------------- the loop track
/** Worker 0's loop as a circular track, centre (cx, cy), radius r. The dot runs at angle `a` (radians, 0 = top, clockwise).
    A gate sits at the bottom (angle π) when `gate` > 0; `open` 0..1 swings it; the spur leaves there to a stop at (sx, sy).
    `sp` 0..1 is how far the dot has gone along the spur (it leaves the ring when sp > 0). */
export const LoopTrack: React.FC<{cx: number; cy: number; r: number; a: number; c?: string; gate?: number; open?: number; spur?: number; sp?: number; sx?: number; sy?: number; stop?: React.ReactNode; dim?: number; arrows?: boolean; dot?: number}> =
  ({cx, cy, r, a, c = C.blue, gate = 0, open = 0, spur = 0, sp = 0, sx, sy, stop, dim = 0, arrows = true, dot = 1}) => {
  const id = useUid();
  const at = (t: number, rr = r): [number, number] => [cx + Math.sin(t) * rr, cy - Math.cos(t) * rr];
  const gx = cx, gy = cy + r;              // the gate, at the bottom
  const ex = sx ?? cx + r * 0.9, ey = sy ?? cy + r + 170;
  const spurD = `M${gx},${gy} C${gx},${gy + 90} ${ex - 140},${ey} ${ex},${ey}`;
  const L = 440;
  // dot position: on the ring, or along the spur
  let dx: number, dy: number;
  if (sp > 0) {
    const t = cl01(sp), u = 1 - t;
    const P = [[gx, gy], [gx, gy + 90], [ex - 140, ey], [ex, ey]];
    dx = u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0];
    dy = u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1];
  } else [dx, dy] = at(a);
  const ink = mix('#3a404d', '#1c1f26', dim);
  return (
    <g>
      <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.55} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      {spur > 0 ? <g>
        <path d={spurD} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={50} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - spur)} transform="translate(5,8)" />
        <path d={spurD} fill="none" stroke="#2b303b" strokeWidth={46} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - spur)} />
        <path d={spurD} fill="none" stroke="#545c6c" strokeWidth={3} strokeDasharray="14 14" opacity={cl01(spur * 2 - 1)} />
        {stop ? <g opacity={cl01(spur * 3 - 2)}>{stop}</g> : null}
      </g> : null}
      {/* the ring: a road with a raised kerb */}
      <circle cx={cx + 6} cy={cy + 10} r={r} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={56} />
      <circle cx={cx} cy={cy} r={r + 26} fill="none" stroke={mix('#4a5162', '#22252d', dim)} strokeWidth={5} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#2b303b" strokeWidth={50} />
      <circle cx={cx} cy={cy} r={r - 26} fill="none" stroke={mix('#4a5162', '#22252d', dim)} strokeWidth={5} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={ink} strokeWidth={3} strokeDasharray="16 18" />
      {arrows ? [0.25, 0.75].map(k => { const [x, y] = at(k * 2 * Math.PI), ang = k * 360 + 90; return <path key={k} d="M-12,-11 L10,0 L-12,11" fill="none" stroke="#6b7385" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x},${y}) rotate(${ang})`} />; }) : null}
      {gate > 0 ? <g opacity={gate}>
        <rect x={gx - 34} y={gy - 34} width={10} height={68} rx={4} fill="#8a93a6" /><rect x={gx + 24} y={gy - 34} width={10} height={68} rx={4} fill="#8a93a6" />
        <g transform={`translate(${gx + 29},${gy - 30}) rotate(${-open * 80})`}><rect x={-62} y={-6} width={64} height={12} rx={5} fill={mix(C.red, C.green, open)} /><rect x={-62} y={-6} width={64} height={4} rx={2} fill="#fff" opacity={0.25} /></g>
      </g> : null}
      {dot > 0 ? <g opacity={dot}><circle cx={dx} cy={dy} r={46} fill={`url(#${id})`} /><circle cx={dx} cy={dy} r={19} fill={c} stroke={dk(c, 0.45)} strokeWidth={3} /><circle cx={dx - 6} cy={dy - 6} r={6} fill="#fff" opacity={0.45} /></g> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- a tag on a string
/** A paper tag hanging by a string from (ax, ay); the tag's top centre at (tx, ty). cut > 0 cuts the string at its top end. */
export const HTag: React.FC<{ax: number; ay: number; tx: number; ty: number; t: string; c?: string; s?: number; o?: number; rot?: number; cut?: number; sag?: number}> = ({ax, ay, tx, ty, t, c = C.teal, s = 24, o = 1, rot = 0, cut = 0, sag = 0}) => {
  const w = t.length * s * 0.6 + 34, h = s * 1.6;
  const mx = (ax + tx) / 2, my = (ay + ty) / 2 + sag;
  return (
    <g opacity={o}>
      {cut < 1 ? <path d={`M${ax},${ay} Q${mx},${my} ${tx},${ty}`} fill="none" stroke="#d8cfb8" strokeWidth={3} opacity={1 - cut} /> : null}
      <g transform={`translate(${tx},${ty}) rotate(${rot})`}>
        <path d={`M${-w / 2 + 14},6 L${w / 2},6 L${w / 2},${h + 6} L${-w / 2 + 14},${h + 6} L${-w / 2},${h / 2 + 6} Z`} fill="#000" opacity={0.3} transform="translate(4,5)" />
        <path d={`M${-w / 2 + 14},6 L${w / 2},6 L${w / 2},${h + 6} L${-w / 2 + 14},${h + 6} L${-w / 2},${h / 2 + 6} Z`} fill="#efe6cf" stroke={dk(c, 0.2)} strokeWidth={3} />
        <circle cx={-w / 2 + 14} cy={h / 2 + 6} r={5} fill="#16181d" stroke="#b8ad92" strokeWidth={2} />
        <line x1={0} y1={0} x2={-w / 2 + 14} y2={h / 2 + 6} stroke="#d8cfb8" strokeWidth={3} opacity={cut < 1 ? 1 : 0} />
        <text x={8} y={h / 2 + 6 + s * 0.35} fontFamily={mono} fontSize={s} fontWeight={700} fill={dk(c, 0.55)} textAnchor="middle">{t}</text>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- a worker card
/** A worker as a small solid card: its id in its colour, and a slot for its thread handle. Top left at (x, y). */
export const WorkerCard: React.FC<{x: number; y: number; id: number; w?: number; h?: number; o?: number; rot?: number; s?: number; children?: React.ReactNode}> = ({x, y, id, w = 230, h = 132, o = 1, rot = 0, s = 1, children}) => {
  const c = WC[id];
  return (
    <g transform={`translate(${x},${y}) rotate(${rot},${w / 2},${h / 2}) scale(${s})`} opacity={o}>
      <rect x={6} y={10} width={w} height={h} rx={16} fill="#000" opacity={0.4} />
      <rect width={w} height={h} rx={16} fill="#252a34" stroke={rgba(c, 0.8)} strokeWidth={3} />
      <path d={`M0,16 a16,16 0 0 1 16,-16 h${w - 32} a16,16 0 0 1 16,16 v34 h${-w} Z`} fill={dk(c, 0.45)} />
      <circle cx={26} cy={25} r={9} fill={c} />
      <text x={46} y={35} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.text}>Worker {id}</text>
      <text x={20} y={86} fontFamily={mono} fontSize={22} fill={C.dim}>id: <tspan fill={C.gold}>{id}</tspan></text>
      <text x={20} y={116} fontFamily={mono} fontSize={22} fill={C.dim}>thread: …</text>
      {children}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- a hand on an arm
/** A hand at (x, y) on a sleeved arm that runs off toward angle `dir` (degrees; 0 = the arm goes off to the right,
    so the hand reaches left). grip 1 is a closed fist, 0 an open hand. Colour c (worker colours, main cream). */
export const Hand: React.FC<{x: number; y: number; dir?: number; c?: string; arm?: number; s?: number; o?: number; grip?: number}> = ({x, y, dir = 0, c = MAINC, arm = 300, s = 1, o = 1, grip = 1}) => {
  const open = 1 - cl01(grip);
  const skin = lt(c, 0.25);
  return (
    <g transform={`translate(${x},${y}) rotate(${dir}) scale(${s})`} opacity={o}>
      <path d={`M30,-30 L${arm},-40 L${arm},44 L30,34 Z`} fill={dk(c, 0.35)} /><path d={`M30,-30 L${arm},-40 L${arm},-24 L30,-16 Z`} fill="#fff" opacity={0.1} />
      <rect x={22} y={-36} width={30} height={76} rx={8} fill={dk(c, 0.1)} />
      {open > 0 ? [-24, -8, 8, 22].map((fy, i) => <path key={i} d={`M-20,${fy * 0.7} L${-40 - 30 * open},${fy * (1 + 0.5 * open)}`} stroke={skin} strokeWidth={13} strokeLinecap="round" />) : null}
      <path d="M24,-28 C4,-38 -20,-36 -32,-24 C-44,-12 -44,16 -32,28 C-20,38 4,38 24,32 Z" fill={skin} />
      <path d="M-32,-22 C-46,-18 -48,-4 -36,-2 M-34,-2 C-48,2 -48,16 -36,18 M-34,18 C-44,24 -40,36 -28,32" stroke={dk(skin, 0.3)} strokeWidth={3} fill="none" opacity={1 - open} />
      <path d="M-4,-32 C-18,-48 -40,-44 -42,-28" stroke={dk(skin, 0.28)} strokeWidth={3} fill={lt(skin, 0.05)} />
    </g>
  );
};

/** Clips a Shop (placed at x, y, scale s, width w) to its room. shop.tsx's Interior draws its wainscot panels
    every 160 units without stopping at w, so one panel pokes out past the right wall when w isn't a multiple of 160. */
export const RoomClip: React.FC<{x: number; y: number; s: number; w: number; children?: React.ReactNode}> = ({x, y, s, w, children}) => {
  const id = useUid();
  return (<>
    <defs><clipPath id={id}><rect x={x} y={y - 780 * s} width={w * s} height={900 * s} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
  </>);
};
// ---------------------------------------------------------------------------------------- a half-built page
/** A small page of HTML lines, centred at (0,0), w x h; `fill` 0..1 of its lines are written. */
export const PageIcon: React.FC<{w: number; h: number; fill: number; c?: string}> = ({w, h, fill, c = '#efe6cf'}) => {
  const n = 7, top = -h / 2 + 22;
  return (
    <g>
      <path d={`M${-w / 2},${-h / 2} h${w - 22} l22,22 v${h - 22} h${-w} Z`} fill={c} stroke="#8d8268" strokeWidth={3} />
      <path d={`M${w / 2 - 22},${-h / 2} v22 h22`} fill="#d8cdb2" stroke="#8d8268" strokeWidth={2} />
      {Array.from({length: n}, (_, i) => {
        const p = cl01(fill * n - i); if (p <= 0) return null;
        const lw = (w - 30) * (i === 0 ? 0.5 : 0.55 + 0.4 * ((i * 37) % 10) / 10) * p;
        return <rect key={i} x={-w / 2 + 14} y={top + i * ((h - 34) / n)} width={lw} height={Math.max(3, h / 40)} rx={2} fill={i === 0 ? C.blue : '#7b705c'} />;
      })}
    </g>
  );
};
export {interpolate, CL};
