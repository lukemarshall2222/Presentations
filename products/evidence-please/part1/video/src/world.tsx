// The orienteering race, drawn: the control flag (a white-and-hatched kite), the pin punch on its chain, the runner's control
// card with numbered boxes, the forest in paper-white line art, and a few props (envelope, balance, clock, pen, carriage).
// All SVG, in frame coordinates; every part is a pure function of its props.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';

export const PAPER = '#f1ece0', PAPER2 = '#e2dccd', INK = '#2b2f37', ORANGE = '#e8612c', ORANGE2 = '#b9461a', WOOD = '#8a6a48', WOOD2 = '#5e4630', STEEL = '#b9c0ca', STEEL2 = '#7c838e', PUNCH = '#d8352f', PUNCH2 = '#9a1f1b';
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };

/** A pin pattern for a control: 7 pins in a 5x5 grid, chosen by the control's number (the same number, the same holes). */
export const pinPattern = (n: number): [number, number][] => {
  const pts: [number, number][] = [];
  const used = new Set<string>();
  for (let i = 0; pts.length < 7 && i < 80; i++) {
    const gx = Math.floor(rnd(`pin${n}x${i}`) * 5), gy = Math.floor(rnd(`pin${n}y${i}`) * 5);
    const k = `${gx},${gy}`; if (used.has(k)) continue; used.add(k); pts.push([gx, gy]);
  }
  return pts;
};

/** The control flag: a three-sided kite turning on its cord, each face split diagonally into white and orange hatching.
    theta in degrees; face 0 faces the viewer at theta = -60. title: lines printed on face 0's white half. */
export const Kite: React.FC<{cx: number; top: number; w: number; h: number; theta: number; title?: string[]; titleS?: number; id: string}> = ({cx, top, w, h, theta, title, titleS = 54, id}) => {
  const r = w / Math.sqrt(3);
  const vx = (k: number) => cx + r * Math.sin(((theta + 120 * k) * Math.PI) / 180);
  const faces = [0, 1, 2].map(k => {
    const nrm = Math.cos(((theta + 120 * k + 60) * Math.PI) / 180);
    return {k, x1: vx(k), x2: vx(k + 1), nrm};
  }).filter(f => f.nrm > 0.02).sort((a, b) => a.nrm - b.nrm);
  return (
    <g>
      <defs>
        <pattern id={`hatch${id}`} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={14} height={14} fill={ORANGE} />
          <rect width={5} height={14} fill={ORANGE2} opacity={0.55} />
        </pattern>
      </defs>
      {faces.map(f => {
        const {x1, x2} = f, y0 = top, y1 = top + h;
        const light = 0.55 + 0.45 * f.nrm;
        const sc = (x2 - x1) / w;
        return (
          <g key={f.k}>
            <polygon points={`${x1},${y0} ${x2},${y0} ${x1},${y1}`} fill={PAPER} />
            <polygon points={`${x2},${y0} ${x2},${y1} ${x1},${y1}`} fill={`url(#hatch${id})`} />
            <polygon points={`${x1},${y0} ${x2},${y0} ${x2},${y1} ${x1},${y1}`} fill="#000" opacity={(1 - light) * 0.8} />
            <polygon points={`${x1},${y0} ${x2},${y0} ${x2},${y1} ${x1},${y1}`} fill="none" stroke="#c9c2b2" strokeWidth={2} />
            {f.k === 0 && title && sc > 0.15 ? (
              <g transform={`translate(${x1},${y0}) scale(${sc},1)`} opacity={(1 - light) < 0.4 ? 1 : 0.6}>
                {title.map((t, i) => <text key={i} x={w * 0.06} y={titleS * 1.15 + i * titleS * 1.08} fill={INK} fontFamily={FONT} fontWeight={800} fontSize={titleS}>{t}</text>)}
              </g>
            ) : null}
          </g>
        );
      })}
      {/* the top seam, where the cord ties on */}
      <line x1={Math.min(vx(0), vx(1), vx(2))} y1={top} x2={Math.max(vx(0), vx(1), vx(2))} y2={top} stroke="#a59d8c" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

/** The pin punch: a red plastic punch with a row of steel pins under it, hanging point at (x, y). down: 0..1 squeeze. */
export const PinPunch: React.FC<{x: number; y: number; s?: number; n?: number; squeeze?: number; o?: number}> = ({x, y, s = 1, n = 1, squeeze = 0, o = 1}) => {
  const pts = pinPattern(n);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {/* the jaw, closing as it squeezes */}
      <path d={`M-58,${0} C-62,-40 -30,-70 0,-70 C30,-70 62,-40 58,0 Z`} fill={PUNCH} />
      <path d={`M-58,0 C-62,-40 -30,-70 0,-70 L0,-58 C-24,-58 -46,-34 -44,0 Z`} fill="#ff7a6e" opacity={0.45} />
      <rect x={-64} y={-4} width={128} height={34 - 6 * squeeze} rx={8} fill={PUNCH2} />
      <rect x={-64} y={-4} width={128} height={8} rx={4} fill="#ff8a80" opacity={0.35} />
      {/* the ring for the chain */}
      <circle cx={0} cy={-80} r={11} fill="none" stroke={STEEL2} strokeWidth={5} />
      {/* the pins, in this control's pattern */}
      {pts.map(([gx, gy], i) => <rect key={i} x={-44 + gx * 22 - 2.5} y={30 - 6 * squeeze} width={5} height={10 + gy * 1.2} rx={2} fill={STEEL} />)}
    </g>
  );
};

/** A chain of small links from (x1, y1) to (x2, y2), sagging a little. */
export const Chain: React.FC<{x1: number; y1: number; x2: number; y2: number; sag?: number}> = ({x1, y1, x2, y2, sag = 30}) => {
  const n = Math.max(4, Math.round(Math.hypot(x2 - x1, y2 - y1) / 16));
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const t = (i + 0.5) / n, x = lerp(x1, x2, t), y = lerp(y1, y2, t) + Math.sin(t * Math.PI) * sag;
        return <ellipse key={i} cx={x} cy={y} rx={i % 2 ? 4 : 7} ry={i % 2 ? 7 : 4} fill="none" stroke={STEEL2} strokeWidth={3} />;
      })}
    </g>
  );
};

/** The runner's control card: cream card, numbered boxes (punched 0..1), and the course list beside them. */
export const ControlCard: React.FC<{x: number; y: number; box?: number; punched: number[]; course?: number[]; ticks?: number[]; o?: number; rot?: number}> = ({x, y, box = 190, punched, course = [1, 2, 3], ticks = [], o = 1, rot = 0}) => {
  const n = punched.length, gap = 26, pad = 34;
  const W = pad * 2 + n * box + (n - 1) * gap + 250, H = box + pad * 2 + 60;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <rect x={8} y={14} width={W} height={H} rx={14} fill="#000" opacity={0.35} />
      <rect x={0} y={0} width={W} height={H} rx={14} fill={PAPER} />
      <rect x={0} y={0} width={W} height={46} rx={14} fill={PAPER2} />
      <rect x={0} y={30} width={W} height={16} fill={PAPER2} />
      <text x={pad} y={32} fill={INK} fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={3}>CONTROL CARD</text>
      {punched.map((p, i) => {
        const bx = pad + i * (box + gap), by = 46 + pad;
        const pts = pinPattern(i + 1);
        return (
          <g key={i}>
            <rect x={bx} y={by} width={box} height={box} rx={6} fill="#fbf8f1" stroke={INK} strokeWidth={2.5} />
            <text x={bx + 12} y={by + 32} fill={INK} fontFamily={FONT} fontWeight={800} fontSize={28}>{i + 1}</text>
            {p > 0 ? pts.map(([gx, gy], k) => {
              const cx = bx + box * 0.24 + gx * box * 0.13, cy = by + box * 0.3 + gy * box * 0.13;
              return <g key={k} opacity={p}><circle cx={cx} cy={cy} r={6.5} fill="#3a2f2a" /><circle cx={cx - 1.5} cy={cy - 1.5} r={2} fill="#8d7f75" /></g>;
            }) : null}
          </g>
        );
      })}
      {/* the course list */}
      {(() => { const lx = pad + n * (box + gap) + 10, ly = 46 + pad; return (
        <g>
          <text x={lx} y={ly + 26} fill={INK} fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={2}>COURSE</text>
          {course.map((c, i) => (
            <g key={i}>
              <text x={lx + 4} y={ly + 70 + i * 44} fill={INK} fontFamily={FONT} fontWeight={700} fontSize={30}>{`control ${c}`}</text>
              {ticks[i] > 0 ? <path d={`M${lx + 160},${ly + 58 + i * 44} l10,12 l22,-26`} fill="none" stroke="#1d6b45" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset={60 * (1 - ticks[i])} /> : null}
            </g>
          ))}
        </g>); })()}
    </g>
  );
};
export const cardSize = (n = 3, box = 190) => ({w: 34 * 2 + n * box + (n - 1) * 26 + 250, h: box + 34 * 2 + 60, boxX: (i: number) => 34 + i * (box + 26), boxY: 46 + 34});

/** The forest at first light, in thin paper-white line art. */
export const Forest: React.FC<{o?: number}> = ({o = 1}) => {
  const trees = [
    [140, 760, 1.25], [300, 720, 0.9], [430, 790, 1.4], [1500, 740, 1.1], [1640, 790, 1.5], [1790, 730, 0.95], [1330, 800, 0.8], [600, 820, 0.7],
  ];
  return (
    <g opacity={o}>
      <defs>
        <radialGradient id="dawn" cx="0.72" cy="0.18" r="0.6">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.22" />
          <stop offset="0.5" stopColor="#ffbf5e" stopOpacity="0.06" />
          <stop offset="1" stopColor="#ffbf5e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#dawn)" />
      {/* far ridge */}
      <path d="M0,700 C200,660 380,690 560,670 C760,648 900,690 1100,672 C1320,652 1500,690 1700,664 C1800,652 1880,660 1920,668" fill="none" stroke={PAPER} strokeWidth={2} opacity={0.22} />
      {/* ground */}
      <path d="M0,880 C300,862 620,876 960,866 C1300,856 1600,874 1920,864" fill="none" stroke={PAPER} strokeWidth={2.5} opacity={0.4} />
      {trees.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x},${y}) scale(${s})`} opacity={0.42}>
          <line x1={0} y1={0} x2={0} y2={90} stroke={PAPER} strokeWidth={3} />
          {[0, 1, 2, 3].map(k => <path key={k} d={`M0,${-150 + k * 50} L${-46 - k * 16},${-70 + k * 50} L${46 + k * 16},${-70 + k * 50} Z`} fill="none" stroke={PAPER} strokeWidth={2.2} strokeLinejoin="round" />)}
        </g>
      ))}
      {/* grass strokes */}
      {Array.from({length: 26}, (_, i) => { const x = 60 + i * 72 + rnd('g' + i) * 30, y = 870 + rnd('gy' + i) * 14; return <path key={i} d={`M${x},${y} q4,-18 10,-26 M${x + 8},${y} q2,-14 -4,-22`} fill="none" stroke={PAPER} strokeWidth={1.6} opacity={0.3} />; })}
    </g>
  );
};

/** A sealed envelope with a rose stamp. */
export const Envelope: React.FC<{x: number; y: number; w?: number; label?: string}> = ({x, y, w = 300, label = 'crash'}) => {
  const h = w * 0.62;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={6} y={10} width={w} height={h} rx={8} fill="#000" opacity={0.35} />
      <rect x={0} y={0} width={w} height={h} rx={8} fill={PAPER} />
      <path d={`M0,${h} L${w * 0.42},${h * 0.5} M${w},${h} L${w * 0.58},${h * 0.5}`} stroke="#cfc7b6" strokeWidth={2.5} />
      <path d={`M0,0 L${w / 2},${h * 0.58} L${w},0`} fill={PAPER2} stroke="#bfb6a3" strokeWidth={2.5} />
      <circle cx={w / 2} cy={h * 0.56} r={w * 0.07} fill="#b8322c" />
      <g transform={`translate(${w * 0.66},${h * 0.78}) rotate(-10)`}>
        <rect x={-w * 0.2} y={-22} width={w * 0.4} height={40} rx={6} fill="none" stroke={C.red} strokeWidth={4} />
        <text x={0} y={9} textAnchor="middle" fill={C.red} fontFamily={FONT} fontWeight={900} fontSize={26} letterSpacing={3}>{label.toUpperCase()}</text>
      </g>
    </g>
  );
};

/** A small beam balance; tilt -1 (left down) .. 1 (right down). */
export const Balance: React.FC<{x: number; y: number; tilt: number; left: string; right: string; litRight?: number}> = ({x, y, tilt, left, right, litRight = 0}) => {
  const a = tilt * 14, L = 150;
  const ex = Math.cos((a * Math.PI) / 180) * L, ey = Math.sin((a * Math.PI) / 180) * L;
  const pan = (px: number, py: number, t: string, lit: number) => (
    <g>
      <line x1={px} y1={py} x2={px - 46} y2={py + 80} stroke={STEEL2} strokeWidth={2} />
      <line x1={px} y1={py} x2={px + 46} y2={py + 80} stroke={STEEL2} strokeWidth={2} />
      <path d={`M${px - 62},${py + 80} Q${px},${py + 116} ${px + 62},${py + 80} Z`} fill={STEEL} stroke={STEEL2} strokeWidth={2} />
      <text x={px} y={py + 150} textAnchor="middle" fill={lit > 0 ? C.text : C.dim} fontFamily={FONT} fontWeight={700} fontSize={28}>{t}</text>
    </g>
  );
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-8} y={0} width={16} height={230} fill={WOOD} />
      <rect x={-70} y={222} width={140} height={20} rx={6} fill={WOOD2} />
      <circle cx={0} cy={0} r={12} fill={STEEL2} />
      <line x1={-ex} y1={-ey} x2={ex} y2={ey} stroke={STEEL} strokeWidth={8} strokeLinecap="round" />
      {pan(-ex, -ey, left, 0)}
      {pan(ex, ey, right, litRight)}
      <polygon points="0,-30 -10,-8 10,-8" fill={STEEL2} transform={`rotate(${a})`} />
    </g>
  );
};

/** A small clock face. */
export const Clock: React.FC<{x: number; y: number; r?: number; t?: number; c?: string}> = ({x, y, r = 26, t = 0, c = C.gold}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill={rgba(c, 0.12)} stroke={c} strokeWidth={4} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.62} stroke={c} strokeWidth={4} strokeLinecap="round" transform={`rotate(${t * 360})`} />
    <line x1={0} y1={0} x2={r * 0.45} y2={0} stroke={c} strokeWidth={4} strokeLinecap="round" />
    <circle r={3.5} fill={c} />
  </g>
);

/** The official's pen, nib at (x, y). */
export const Pen: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = -35}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <path d="M0,0 L14,-40 L-14,-40 Z" fill="#d9d2c0" />
    <path d="M0,0 L4,-12 L-4,-12 Z" fill={INK} />
    <rect x={-16} y={-250} width={32} height={212} rx={10} fill="#22344f" />
    <rect x={-16} y={-250} width={10} height={212} rx={5} fill="#3e5a82" opacity={0.7} />
    <rect x={-18} y={-120} width={36} height={14} rx={3} fill="#c9a44e" />
    <rect x={10} y={-240} width={6} height={90} rx={3} fill="#c9a44e" />
  </g>
);

/** The index carriage against its stop, flat (for the summary). */
export const Carriage2D: React.FC<{x: number; y: number; w?: number; atStop?: number}> = ({x, y, w = 560, atStop = 1}) => {
  const cell = w / 4.2;
  const cx = lerp(cell * 0.5, cell * 2.5, atStop);
  return (
    <g transform={`translate(${x},${y})`}>
      {[0, 1, 2].map(i => <g key={i}><rect x={i * cell + 6} y={0} width={cell - 12} height={46} rx={8} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={2.5} /></g>)}
      <rect x={0} y={92} width={cell * 3 + 40} height={12} rx={4} fill={STEEL} />
      <rect x={0} y={100} width={cell * 3 + 40} height={4} fill={STEEL2} />
      <rect x={cell * 3 + 28} y={62} width={22} height={52} rx={4} fill={C.red} />
      <g transform={`translate(${cx},0)`}>
        <rect x={-40} y={66} width={80} height={28} rx={6} fill="#5d6b80" />
        <rect x={-40} y={66} width={80} height={8} rx={4} fill="#8ea0b8" />
        <polygon points="0,52 -10,66 10,66" fill={C.gold} />
      </g>
    </g>
  );
};
export {MONO};
