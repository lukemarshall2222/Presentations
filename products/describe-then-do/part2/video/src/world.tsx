// Run It Later's world: the launch control room at a launch site (countdown clock, launch sequence board with card clips,
// a window onto the pad), plus the small drawn objects the scenes use (action cards, catapult, dial, monitor, folder, files).
// Drawings only: each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {monoStack} from './palette';
import {paintLean} from './lean';

export const mono = monoStack(MONO);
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

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Lean (HTML). */
export const Lc: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; style?: React.CSSProperties}> = ({x, y, t, s = 28, o = 1, center, w = 500, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: C.text, ...style}}>{paintLean(t, 'lc')}</div>
);

// ------------------------------------------------------------------------------------------- an action card
/** An IO action as a held object: a small card, teal-edged (its type is IO), with the action's code on it. */
export const ActCard: React.FC<{x: number; y: number; t: string; s?: number; w?: number; o?: number; glow?: number; rot?: number; scale?: number; color?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, t, s = 26, w, o = 1, glow = 0, rot = 0, scale = 1, color = C.teal, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `rotate(${rot}deg) scale(${scale})`, transformOrigin: '50% 50%', boxSizing: 'border-box',
    padding: `${s * 0.42}px ${s * 0.7}px ${s * 0.42}px ${s * 0.9}px`, borderRadius: 14, background: 'linear-gradient(180deg, #232a33, #1a1f27)',
    border: `2px solid ${rgba(color, 0.55 + 0.45 * glow)}`, borderLeft: `8px solid ${color}`,
    boxShadow: `0 14px 30px rgba(0,0,0,0.45)${glow > 0 ? `, 0 0 ${30 * glow}px ${rgba(color, 0.45 * glow)}` : ''}`, whiteSpace: 'pre', ...style}}>
    <div style={{fontFamily: mono, fontSize: s, lineHeight: 1.25, color: C.text}}>{paintLean(t, 'ac')}</div>
    {children}
  </div>
);
/** Width of an ActCard for a text, at size s (no explicit w). */
export const actW = (t: string, s = 26) => Math.round(t.length * s * 0.6 + s * 1.6 + 12);
export const actH = (s = 26) => Math.round(s * 1.25 + s * 0.84 + 4);

// ------------------------------------------------------------------------------------------- the control room
/** The control room's wall: a dark panelled wall with seams and rivets. */
export const Wall: React.FC<{x?: number; y?: number; w?: number; h?: number; o?: number}> = ({x = 0, y = 0, w = 1920, h = 1080, o = 1}) => {
  const id = useUid();
  const seams = Array.from({length: Math.ceil(w / 320)}, (_, i) => x + 160 + i * 320);
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#202633" /><stop offset="0.7" stopColor="#1a1f2a" /><stop offset="1" stopColor="#151922" /></linearGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      {seams.map((sx, i) => <g key={i}><line x1={sx} y1={y} x2={sx} y2={y + h} stroke="#11151c" strokeWidth={3} /><line x1={sx + 2} y1={y} x2={sx + 2} y2={y + h} stroke="#2a3140" strokeWidth={1.5} /></g>)}
      {seams.flatMap((sx, i) => [y + 60, y + h - 60].map((ry, j) => <circle key={`${i}-${j}`} cx={sx - 14} cy={ry} r={4} fill="#2c3443" stroke="#10141a" strokeWidth={1.5} />))}
      <rect x={x} y={y + h - 40} width={w} height={40} fill="#12151c" />
      <rect x={x} y={y + h - 40} width={w} height={3} fill="#2e3646" />
    </g>
  );
};

/** The countdown clock: a housing with red digits. lit 0..1 brightens them from dark (unlit glass, faint figures) to glowing. */
export const Clock: React.FC<{x: number; y: number; w: number; h: number; text: string; lit?: number; label?: string}> = ({x, y, w, h, text, lit = 0, label = 'COUNTDOWN'}) => {
  const id = useUid();
  const fs = h * 0.5;
  const dig = mix('#4d2c2f', '#ff5a4f', lit);
  return (
    <g>
      <defs>
        <linearGradient id={id + 'h'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3a4150" /><stop offset="1" stopColor="#20252f" /></linearGradient>
        <filter id={id + 'g'} x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation={10 * lit + 0.01} /></filter>
      </defs>
      <rect x={x + 8} y={y + 14} width={w} height={h} rx={18} fill="#000" opacity={0.35} />
      <rect x={x} y={y} width={w} height={h} rx={18} fill={`url(#${id}h)`} stroke="#0e1116" strokeWidth={3} />
      <rect x={x + 4} y={y + 4} width={w - 8} height={6} rx={3} fill="#ffffff" opacity={0.08} />
      <rect x={x + 26} y={y + 40} width={w - 52} height={h - 66} rx={10} fill="#0b0d11" stroke="#07080b" strokeWidth={2} />
      <Tx x={x + w / 2} y={y + 30} s={18} c="#8a93a5" ls={4}>{label}</Tx>
      {lit > 0 ? <text x={x + w / 2} y={y + 40 + (h - 66) / 2 + fs * 0.36} fontFamily={mono} fontWeight={700} fontSize={fs} fill="#ff4a3d" textAnchor="middle" filter={`url(#${id}g)`} opacity={0.8 * lit}>{text}</text> : null}
      <text x={x + w / 2} y={y + 40 + (h - 66) / 2 + fs * 0.36} fontFamily={mono} fontWeight={700} fontSize={fs} fill={dig} textAnchor="middle">{text}</text>
      {/* glass sheen */}
      <path d={`M${x + 30},${y + 44} L${x + w * 0.45},${y + 44} L${x + w * 0.3},${y + h - 30} L${x + 30},${y + h - 30} Z`} fill="#ffffff" opacity={0.035} />
      {[x + 14, x + w - 14].map((bx, i) => <circle key={i} cx={bx} cy={y + h - 14} r={4} fill="#4a5262" />)}
    </g>
  );
};

/** Where a launch sequence board drawn at (x, y, w, h) with n rails puts each clip and the card it holds. */
export const boardGeom = (x: number, y: number, w: number, h: number, n = 6) => {
  const top = y + 74, bottom = y + h - 28, step = (bottom - top) / n;
  return {
    step,
    rail: (i: number) => ({y: top + i * step + step / 2, clipX: x + 64, cardX: x + 92, cardY: top + i * step + 10, cardW: w - 92 - 34, cardH: step - 20}),
  };
};
/** The launch sequence board: a steel panel with a stencilled header and n rails, each with a spring clip at its left. */
export const SeqBoard: React.FC<{x: number; y: number; w: number; h: number; n?: number; open?: number[]; o?: number; header?: string}> = ({x, y, w, h, n = 6, open = [], o = 1, header = 'LAUNCH SEQUENCE'}) => {
  const id = useUid();
  const g = boardGeom(x, y, w, h, n);
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2f3a3a" /><stop offset="1" stopColor="#222b2c" /></linearGradient>
      </defs>
      <rect x={x + 10} y={y + 16} width={w} height={h} rx={16} fill="#000" opacity={0.4} />
      <rect x={x} y={y} width={w} height={h} rx={16} fill={`url(#${id})`} stroke="#0f1414" strokeWidth={4} />
      <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={10} fill="none" stroke="#3e4b4b" strokeWidth={2} />
      <rect x={x + 22} y={y + 18} width={w - 44} height={40} rx={6} fill="#1b2222" />
      <Tx x={x + w / 2} y={y + 47} s={24} c="#c9b98a" ls={6}>{header}</Tx>
      {Array.from({length: n}, (_, i) => {
        const r = g.rail(i);
        return (
          <g key={i}>
            <line x1={x + 40} y1={r.y} x2={x + w - 30} y2={r.y} stroke="#161c1c" strokeWidth={6} strokeLinecap="round" />
            <line x1={x + 40} y1={r.y - 3} x2={x + w - 30} y2={r.y - 3} stroke="#4a5858" strokeWidth={1.5} />
            <Tx x={x + 24} y={r.y + 8} s={20} c="#6f7f7f" m>{i + 1}</Tx>
          </g>
        );
      })}
      {Array.from({length: n}, (_, i) => <Clip key={'c' + i} x={g.rail(i).clipX} y={g.rail(i).y} open={open[i] ?? 0} />)}
    </g>
  );
};
/** A spring clip seen from the front: open 0 is shut on its card, 1 lifted. */
export const Clip: React.FC<{x: number; y: number; open?: number; s?: number}> = ({x, y, open = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-18} y={-30} width={36} height={60} rx={6} fill="#5d6673" stroke="#1e2228" strokeWidth={2.5} />
    <rect x={-14} y={-26} width={10} height={52} rx={4} fill="#9aa4b2" opacity={0.6} />
    <g transform={`translate(0,${-30}) rotate(${-38 * open})`}>
      <path d="M-14,0 L-6,-22 L6,-22 L14,0" fill="none" stroke="#c4ccd6" strokeWidth={4} strokeLinejoin="round" />
    </g>
    <circle cx={0} cy={18} r={4} fill="#2a3038" />
  </g>
);

/** A rocket standing (bottom centre at x, y), size h. */
export const Rocket: React.FC<{x: number; y: number; h?: number; flame?: number; f?: number}> = ({x, y, h = 300, flame = 0, f = 0}) => {
  const id = useUid();
  const w = h * 0.16;
  const fl = flame * (0.85 + 0.15 * Math.sin(f * 1.7));
  return (
    <g transform={`translate(${x},${y})`}>
      <defs>
        <linearGradient id={id + 'b'} x1="0" x2="1"><stop offset="0" stopColor="#9aa2ad" /><stop offset="0.35" stopColor="#f2f0ea" /><stop offset="0.6" stopColor="#dedbd3" /><stop offset="1" stopColor="#7d8590" /></linearGradient>
        <linearGradient id={id + 'f'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff6d0" /><stop offset="0.35" stopColor="#ffbf5e" /><stop offset="1" stopColor="#ff6b3d" stopOpacity="0" /></linearGradient>
      </defs>
      {fl > 0 ? <path d={`M${-w * 0.32},0 Q${-w * 0.5},${h * 0.25 * fl} 0,${h * 0.55 * fl} Q${w * 0.5},${h * 0.25 * fl} ${w * 0.32},0 Z`} fill={`url(#${id}f)`} /> : null}
      <path d={`M${-w * 0.3},${-h * 0.02} L${-w * 0.36},${h * 0.03} L${w * 0.36},${h * 0.03} L${w * 0.3},${-h * 0.02} Z`} fill="#3d434d" />
      <rect x={-w / 2} y={-h * 0.82} width={w} height={h * 0.8} fill={`url(#${id}b)`} />
      <path d={`M${-w / 2},${-h * 0.82} Q${-w / 2},${-h * 0.95} 0,${-h} Q${w / 2},${-h * 0.95} ${w / 2},${-h * 0.82} Z`} fill={`url(#${id}b)`} />
      <path d={`M${-w / 2},${-h * 0.86} Q${-w * 0.2},${-h * 0.98} 0,${-h} Q${w * 0.2},${-h * 0.98} ${w / 2},${-h * 0.86} L${w / 2},${-h * 0.84} L${-w / 2},${-h * 0.84} Z`} fill="#c94a40" />
      <rect x={-w / 2} y={-h * 0.6} width={w} height={h * 0.035} fill="#2d333c" />
      <rect x={-w / 2} y={-h * 0.3} width={w} height={h * 0.025} fill="#2d333c" />
      <circle cx={0} cy={-h * 0.7} r={w * 0.17} fill="#33506a" stroke="#1e2630" strokeWidth={3} />
      <circle cx={-w * 0.05} cy={-h * 0.71} r={w * 0.06} fill="#9cc6e6" opacity={0.8} />
      {[-1, 1].map(sg => <path key={sg} d={`M${sg * w / 2},${-h * 0.22} L${sg * w * 1.05},${-h * 0.02} L${sg * w * 1.05},${h * 0.03} L${sg * w / 2},${-h * 0.03} Z`} fill="#b8403a" stroke="#6e221e" strokeWidth={2} />)}
    </g>
  );
};

/** The launch pad seen through the control room window: sky, distant ground, gantry tower, pad, and a rocket.
    lift raises the rocket (px), flame its exhaust; rocket=false leaves the pad empty. */
export const Window: React.FC<{x: number; y: number; w: number; h: number; lift?: number; flame?: number; f?: number; rocket?: boolean; smoke?: number}> = ({x, y, w, h, lift = 0, flame = 0, f = 0, rocket = true, smoke = 0}) => {
  const id = useUid();
  const gx = x + w * 0.5, gy = y + h - 60;
  const rh = h * 0.5;
  return (
    <g>
      <defs>
        <linearGradient id={id + 's'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2b4d7a" /><stop offset="0.6" stopColor="#6e8fb5" /><stop offset="1" stopColor="#d9b38c" /></linearGradient>
        <clipPath id={id + 'c'}><rect x={x} y={y} width={w} height={h} rx={10} /></clipPath>
      </defs>
      <rect x={x - 18} y={y - 18} width={w + 36} height={h + 36} rx={22} fill="#2c3340" stroke="#0e1117" strokeWidth={4} />
      <g clipPath={`url(#${id}c)`}>
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id}s)`} />
        <path d={`M${x},${gy - 30} Q${x + w * 0.25},${gy - 70} ${x + w * 0.5},${gy - 40} T${x + w},${gy - 50} L${x + w},${y + h} L${x},${y + h} Z`} fill="#55627a" opacity={0.7} />
        <rect x={x} y={gy} width={w} height={h} fill="#4a4f56" />
        <rect x={x} y={gy} width={w} height={6} fill="#6b7078" />
        {/* the pad */}
        <path d={`M${gx - w * 0.3},${gy} L${gx - w * 0.22},${gy - 26} L${gx + w * 0.22},${gy - 26} L${gx + w * 0.3},${gy} Z`} fill="#8b8f95" stroke="#3a3e44" strokeWidth={2} />
        <rect x={gx - w * 0.08} y={gy - 26} width={w * 0.16} height={12} fill="#2e3137" />
        {/* the gantry: a lattice tower with an arm */}
        <g stroke="#c4553e" strokeWidth={4} fill="none">
          <line x1={gx - w * 0.2} y1={gy - 26} x2={gx - w * 0.2} y2={gy - 26 - rh * 1.15} />
          <line x1={gx - w * 0.13} y1={gy - 26} x2={gx - w * 0.13} y2={gy - 26 - rh * 1.15} />
          {Array.from({length: 9}, (_, i) => { const a = gy - 26 - i * rh * 1.15 / 9, b = gy - 26 - (i + 1) * rh * 1.15 / 9; return <g key={i}><line x1={gx - w * 0.2} y1={a} x2={gx - w * 0.13} y2={b} /><line x1={gx - w * 0.2} y1={b} x2={gx - w * 0.13} y2={b} /></g>; })}
          <line x1={gx - w * 0.13} y1={gy - 26 - rh * 0.8} x2={gx - w * 0.04} y2={gy - 26 - rh * 0.8} strokeWidth={6} />
        </g>
        {rocket ? <Rocket x={gx} y={gy - 26 - lift} h={rh} flame={flame} f={f} /> : null}
        {smoke > 0 ? Array.from({length: 9}, (_, i) => {
          const sgn = i % 2 ? 1 : -1, d = (i + 1) / 9;
          return <circle key={i} cx={gx + sgn * d * w * 0.38 * smoke} cy={gy - 20 - (i % 3) * 14 * smoke} r={(18 + 26 * d) * Math.min(1, smoke * 1.4)} fill="#e7e2d8" opacity={0.75 * (1 - 0.5 * d) * Math.min(1, smoke * 2)} />;
        }) : null}
      </g>
      {/* transom and glass */}
      <line x1={x} y1={y + h * 0.16} x2={x + w} y2={y + h * 0.16} stroke="#2c3340" strokeWidth={10} />
      <path d={`M${x + 20},${y + 20} L${x + w * 0.22},${y + 20} L${x + 20},${y + h * 0.4} Z`} fill="#ffffff" opacity={0.08} />
    </g>
  );
};

/** A desk calendar with a big day number; flip 0..1 turns the top page over. */
export const Calendar: React.FC<{x: number; y: number; day: string; next?: string; flip?: number; label?: string}> = ({x, y, day, next, flip = 0, label = 'DAY'}) => {
  const W = 170, Hh = 190;
  const page = (t: string, top: number, sy: number, shade: number) => (
    <g transform={`translate(0,${top}) scale(1,${sy})`}>
      <rect x={0} y={0} width={W} height={Hh - 44} rx={6} fill={mix('#efe9dc', '#9a958a', shade)} />
      <Tx x={W / 2} y={(Hh - 44) * 0.68} s={84} c="#2b2f36" w={800}>{t}</Tx>
    </g>
  );
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={8} y={12} width={W} height={Hh} rx={10} fill="#000" opacity={0.35} />
      <rect x={0} y={0} width={W} height={Hh} rx={10} fill="#d24c3f" />
      <Tx x={W / 2} y={32} s={22} c="#fff3e6" ls={4}>{label}</Tx>
      <g transform={`translate(0,44)`}>
        {page(next ?? day, 0, 1, 0)}
        {flip < 1 ? page(day, 0, Math.abs(Math.cos(flip * Math.PI / 2)) * (flip < 0.5 ? 1 : 1), flip * 0.5) : null}
      </g>
      {[40, W - 40].map((rx, i) => <rect key={i} x={rx - 6} y={-10} width={12} height={28} rx={5} fill="#7a828e" />)}
    </g>
  );
};

// ------------------------------------------------------------------------------------------- the catapult
/** A small wooden catapult (pivot at px, py in its own units, drawn at x, y, scale s). armDeg: 0 = arm pointing back along
    the ground (loaded), 90 = upright against the stop. latched shows the catch hooked over the arm. */
export const CATA = {pivX: 0, pivY: -96, arm: 170, back: 54};
export const Catapult: React.FC<{x: number; y: number; s?: number; armDeg: number; latched?: number; cup?: boolean}> = ({x, y, s = 1, armDeg, latched = 1}) => {
  const id = useUid();
  const W1 = '#8a5a34', W2 = '#5c3a20', W3 = '#b07a4a';
  const a = (armDeg * Math.PI) / 180;
  // the arm points left-down when loaded (angle measured from the -x axis, rising clockwise towards vertical)
  const tipX = CATA.pivX - Math.cos(a) * CATA.arm, tipY = CATA.pivY - Math.sin(a) * CATA.arm;
  const bkX = CATA.pivX + Math.cos(a) * CATA.back, bkY = CATA.pivY + Math.sin(a) * CATA.back;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={W3} /><stop offset="1" stopColor={W1} /></linearGradient></defs>
      <ellipse cx={0} cy={6} rx={150} ry={10} fill="#000" opacity={0.35} />
      {/* base frame */}
      <rect x={-140} y={-30} width={260} height={20} rx={4} fill={`url(#${id})`} stroke={W2} strokeWidth={3} />
      {/* wheels */}
      {[-104, 84].map((wx, i) => <g key={i}><circle cx={wx} cy={-6} r={20} fill={W2} stroke="#2e1c0e" strokeWidth={3} /><circle cx={wx} cy={-6} r={6} fill="#c9ced6" /></g>)}
      {/* uprights (an A-frame) and the stop bar */}
      <path d={`M-30,-30 L${CATA.pivX},${CATA.pivY} L30,-30`} fill="none" stroke={W1} strokeWidth={14} strokeLinejoin="round" />
      <path d={`M-30,-30 L${CATA.pivX},${CATA.pivY} L30,-30`} fill="none" stroke={W3} strokeWidth={4} opacity={0.5} />
      <line x1={8} y1={CATA.pivY} x2={8} y2={CATA.pivY - 120} stroke={W2} strokeWidth={12} strokeLinecap="round" />
      <rect x={-6} y={CATA.pivY - 132} width={28} height={16} rx={4} fill="#6b4529" stroke={W2} strokeWidth={2} />
      {/* the latch post and hook */}
      <line x1={-150} y1={-30} x2={-150} y2={-64} stroke={W2} strokeWidth={10} />
      <g transform={`translate(-150,-64) rotate(${-50 * (1 - latched)})`}><path d="M0,0 L14,-10 L22,-2" fill="none" stroke="#c9ced6" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
      {/* arm, counterweight end, cup */}
      <line x1={bkX} y1={bkY} x2={tipX} y2={tipY} stroke={W1} strokeWidth={12} strokeLinecap="round" />
      <line x1={bkX} y1={bkY} x2={tipX} y2={tipY} stroke={W3} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(${bkX},${bkY})`}><rect x={-22} y={-4} width={44} height={40} rx={6} fill="#4f5560" stroke="#22262c" strokeWidth={3} /><rect x={-18} y={0} width={12} height={32} rx={3} fill="#8a919c" opacity={0.6} /></g>
      <g transform={`translate(${tipX},${tipY}) rotate(${armDeg})`}><path d="M-18,-4 Q-18,-26 0,-26 Q18,-26 18,-4 Z" fill={W2} transform="rotate(-90)" /></g>
      <circle cx={CATA.pivX} cy={CATA.pivY} r={9} fill="#c9ced6" stroke="#4a4f57" strokeWidth={3} />
    </g>
  );
};
/** Where the catapult's cup is, in frame coordinates. */
export const cupAt = (x: number, y: number, s: number, armDeg: number) => {
  const a = (armDeg * Math.PI) / 180;
  return {x: x + s * (CATA.pivX - Math.cos(a) * (CATA.arm + 8)), y: y + s * (CATA.pivY - Math.sin(a) * (CATA.arm + 8))};
};

// ------------------------------------------------------------------------------------------- the dial
/** A round counter dial with the remaining count in its middle. turn is the needle's position in counts (fractional). */
export const Dial: React.FC<{x: number; y: number; r?: number; max?: number; turn: number; label?: string; lit?: number}> = ({x, y, r = 96, max = 3, turn, label, lit = 0}) => {
  const id = useUid();
  const ang = (v: number) => -140 + (v / max) * 280; // degrees from up
  const shown = Math.max(0, Math.round(turn));
  return (
    <g transform={`translate(${x},${y})`}>
      <defs><radialGradient id={id} cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#3a4252" /><stop offset="1" stopColor="#1b1f27" /></radialGradient></defs>
      <circle cx={6} cy={10} r={r + 10} fill="#000" opacity={0.35} />
      <circle cx={0} cy={0} r={r + 10} fill="#4b5262" stroke="#14171d" strokeWidth={3} />
      <circle cx={0} cy={0} r={r} fill={`url(#${id})`} />
      {Array.from({length: max + 1}, (_, v) => {
        const t = (ang(v) * Math.PI) / 180;
        return <g key={v}><line x1={Math.sin(t) * (r - 14)} y1={-Math.cos(t) * (r - 14)} x2={Math.sin(t) * (r - 2)} y2={-Math.cos(t) * (r - 2)} stroke={C.dim} strokeWidth={4} />
          <text x={Math.sin(t) * (r - 32)} y={-Math.cos(t) * (r - 32) + 8} fontFamily={mono} fontSize={22} fontWeight={700} fill={C.dim} textAnchor="middle">{v}</text></g>;
      })}
      <g transform={`rotate(${ang(turn)})`}><path d={`M-5,8 L0,${-(r - 20)} L5,8 Z`} fill={C.gold} /></g>
      <circle cx={0} cy={0} r={30} fill="#11141a" stroke={rgba(C.gold, 0.5 + 0.5 * lit)} strokeWidth={3} />
      <text x={0} y={13} fontFamily={mono} fontSize={38} fontWeight={700} fill={C.gold} textAnchor="middle">{shown}</text>
      {label ? <text x={0} y={r + 50} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim} textAnchor="middle">{label}</text> : null}
    </g>
  );
};

// ------------------------------------------------------------------------------------------- the monitor
/** A small CRT monitor's body (the screen is drawn separately, inside an effect, at monScreen). */
export const monScreen = (x: number, y: number, w: number) => ({x: x + w * 0.09, y: y + w * 0.08, w: w * 0.82, h: w * 0.56});
export const MonitorBody: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
  const id = useUid();
  const h = w * 0.72, sc = monScreen(x, y, w);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4a5160" /><stop offset="1" stopColor="#2a2f38" /></linearGradient></defs>
      <rect x={x + 8} y={y + 12} width={w} height={h} rx={22} fill="#000" opacity={0.35} />
      <rect x={x} y={y} width={w} height={h} rx={22} fill={`url(#${id})`} stroke="#14171c" strokeWidth={3} />
      <rect x={sc.x - 6} y={sc.y - 6} width={sc.w + 12} height={sc.h + 12} rx={16} fill="#0b0c10" />
      <rect x={x + w * 0.42} y={y + h} width={w * 0.16} height={w * 0.08} fill="#2a2f38" />
      <rect x={x + w * 0.28} y={y + h + w * 0.08} width={w * 0.44} height={14} rx={7} fill="#3a404c" />
      <circle cx={x + w - 34} cy={y + h - 22} r={6} fill="#2f3a2f" />
    </svg>
  );
};

// ------------------------------------------------------------------------------------------- folder and files
/** A folder card: a tab with the folder's name and a body. Children are drawn inside the body. */
export const Folder: React.FC<{x: number; y: number; w: number; h: number; name: string; o?: number; badge?: React.ReactNode; children?: React.ReactNode}> = ({x, y, w, h, name, o = 1, badge, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, height: 50, padding: '0 26px', borderRadius: '14px 14px 0 0', background: '#3b3426', border: `2px solid ${rgba(C.gold, 0.5)}`, borderBottom: 'none', display: 'flex', alignItems: 'center', gap: 12}}>
      <svg width={30} height={24}><path d="M1,4 Q1,1 4,1 L11,1 L14,5 L26,5 Q29,5 29,8 L29,21 Q29,23 27,23 L3,23 Q1,23 1,21 Z" fill={C.gold} opacity={0.85} /></svg>
      <span style={{fontFamily: mono, fontSize: 28, fontWeight: 700, color: C.text}}>{name}</span>
    </div>
    <div style={{position: 'absolute', left: 0, top: 48, right: 0, bottom: 0, borderRadius: '0 16px 16px 16px', background: 'linear-gradient(180deg, #2d2920, #221f19)', border: `2px solid ${rgba(C.gold, 0.5)}`, boxShadow: '0 20px 46px rgba(0,0,0,0.5)'}}>
      {children}
    </div>
    {badge ? <div style={{position: 'absolute', right: 18, top: 6}}>{badge}</div> : null}
  </div>
);
/** A file card that can turn over (flip 0..1) to show its contents on the back. edge colours the left edge. */
export const FileCard: React.FC<{x: number; y: number; w: number; h: number; name: string; edge?: string; note?: string; back?: React.ReactNode; flip?: number; o?: number; dim?: boolean; scale?: number; origin?: string}> = ({x, y, w, h, name, edge = C.slate, note, back, flip = 0, o = 1, dim, scale = 1, origin = '0 50%'}) => {
  const ang = flip * 180;
  const front = ang < 90;
  const face: React.CSSProperties = {position: 'absolute', inset: 0, borderRadius: 12, boxSizing: 'border-box', background: dim ? '#1f2228' : 'linear-gradient(180deg, #2b313b, #222730)',
    border: `2px solid ${rgba(edge, dim ? 0.3 : 0.6)}`, borderLeft: `8px solid ${rgba(edge, dim ? 0.45 : 1)}`, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 14, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'};
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scale(${scale})`, transformOrigin: origin}}>
      <div style={{position: 'absolute', inset: 0, transform: `perspective(900px) rotateX(${front ? ang : ang - 180}deg)`}}>
        {front ? (
          <div style={face}>
            <svg width={22} height={28}><path d="M1,1 L14,1 L21,8 L21,27 L1,27 Z" fill="none" stroke={dim ? C.dim : C.text} strokeWidth={2} /><path d="M14,1 L14,8 L21,8" fill="none" stroke={dim ? C.dim : C.text} strokeWidth={2} /></svg>
            <span style={{fontFamily: mono, fontSize: 26, fontWeight: 700, color: dim ? C.dim : C.text, whiteSpace: 'pre'}}>{name}</span>
            {note ? <span style={{marginLeft: 'auto', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: edge, whiteSpace: 'nowrap'}}>{note}</span> : null}
          </div>
        ) : (
          <div style={{...face, background: '#14171c'}}>{back}</div>
        )}
      </div>
    </div>
  );
};
