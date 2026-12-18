// Part 5's world: a dead drop in a city park. A hollow behind a loose brick is the cell; a red drawing pin in the
// lamp post beside it means "loaded" (the ready flag). Courier and collector are only hands: gloved orange (the
// sending thread) and bare cream (main, which receives). Everything drawn from the park is an illustration.
import React from 'react';
import {C, FONT, MONO, HAND, rgba, useS, interpolate, CL, rnd} from './kit';
import {TH} from './series';

export type K = string | number;
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (p: number, a: number, b: number) => cl01((p - a) / (b - a));
export const ease = (p: number) => 1 - Math.pow(1 - cl01(p), 3);

/** The park's colours. */
export const P = {
  green: '#2c3a2f', green2: '#3f5a43', grass: '#34492f', grassHi: '#4d6a44', brick: '#8a4b3a', brickHi: '#a35c48', brickLo: '#6c3829',
  mortar: '#c9b79c', mortarLo: '#9c8b72', iron: '#4a5058', ironHi: '#6d7580', ironLo: '#2e3238', pin: '#e0524a', pinHi: '#ff8a7e', steel: '#c9ced6',
  paper: '#e9dcc0', paperLo: '#c9b48c', kraft: '#b98d5a', kraftLo: '#8d6536', string: '#efe2c4', wood: '#7a5636', woodHi: '#9a7049', woodLo: '#4e3522',
  brass: '#d9a648', brassLo: '#8f6a24', enamel: '#f2efe6', enamelBlue: '#2b4f8c', glove: TH.A, gloveLo: '#a95f3a', skin: '#e7c9a6', skinLo: '#b99573',
  sky0: '#1b2433', sky1: '#3b4a5e', dusk: '#6b5a6e', lamp: '#ffd98a', night: '#0f141c', leaf: '#5b7a3c', leaf2: '#7e8f3a',
};

// ------------------------------------------------------------------ SVG basics
export const Sv: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; f?: string; i?: boolean; o?: number; rot?: number; children?: React.ReactNode}> =
  ({x, y, s = 30, c = C.text, w = 600, a = 'middle', f = FONT, i, o = 1, rot, children}) => (
    <text x={x} y={y} fontFamily={f} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontStyle={i ? 'italic' : undefined} opacity={o} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
  );
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; o?: number; dash?: string}> = ({d, p, c, w = 5, o = 1, dash}) =>
  p <= 0 ? null : <path d={d} pathLength={1000} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash ?? '1000 1000'} strokeDashoffset={dash ? 0 : 1000 * (1 - Math.min(1, p))} />;

// ------------------------------------------------------------------ the park
/** Evening park: sky, a band of trees, lawn from `ground` down. dusk 0 = late afternoon, 1 = dusk, 2 = night. */
export const Park: React.FC<{ground?: number; dusk?: number; trees?: boolean; o?: number; lamps?: number[]}> = ({ground = 760, dusk = 1, trees = true, o = 1, lamps = []}) => {
  const top = dusk < 1 ? mix('#2a3a4e' as any, 0, 0) : 0; void top;
  const sk0 = dusk <= 1 ? mixHex('#33496a', P.sky0, dusk) : mixHex(P.sky0, P.night, dusk - 1);
  const sk1 = dusk <= 1 ? mixHex('#9a8a78', P.dusk, dusk) : mixHex(P.dusk, '#1d2230', dusk - 1);
  const dark = dusk <= 1 ? 0 : (dusk - 1) * 0.5;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${sk0} 0%, ${sk1} ${(ground / 1080) * 100}%, ${P.grass} ${(ground / 1080) * 100}%, #1f2b1d 100%)`}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {trees ? <TreeLine y={ground} /> : null}
        <rect x={0} y={ground} width={1920} height={1080 - ground} fill={`url(#lawn${ground})`} />
        <defs><linearGradient id={`lawn${ground}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.grassHi} /><stop offset="0.25" stopColor={P.grass} /><stop offset="1" stopColor="#1b2619" /></linearGradient></defs>
        {Array.from({length: 70}, (_, i) => { const x = rnd('gr' + i) * 1920, y = ground + 14 + rnd('gy' + i) * (1080 - ground - 20); return <path key={i} d={`M${x},${y} l4,-14 M${x + 6},${y} l-2,-12`} stroke={rgba('#6f8f5a', 0.45)} strokeWidth={2.5} strokeLinecap="round" />; })}
        {lamps.map((x, i) => <circle key={i} cx={x} cy={ground - 330} r={220} fill={`url(#glow${i})`} />)}
        <defs>{lamps.map((_, i) => <radialGradient key={i} id={`glow${i}`}><stop offset="0" stopColor={rgba(P.lamp, 0.28)} /><stop offset="1" stopColor={rgba(P.lamp, 0)} /></radialGradient>)}</defs>
      </svg>
      <div style={{position: 'absolute', inset: 0, background: `rgba(5,8,14,${dark})`}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)'}} />
    </div>
  );
};
export function mixHex(a: string, b: string, p: number) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), t = cl01(p);
  const ch = (s: number) => Math.round(mix((pa >> s) & 255, (pb >> s) & 255, t));
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
}
const TreeLine: React.FC<{y: number}> = ({y}) => (
  <g>
    {Array.from({length: 16}, (_, i) => { const x = i * 128 + rnd('tx' + i) * 60 - 20, r = 90 + rnd('tr' + i) * 70, h = 60 + rnd('th' + i) * 80;
      return <g key={i}><rect x={x - 8} y={y - h - 10} width={16} height={h + 10} fill="#1e271f" /><ellipse cx={x} cy={y - h - r * 0.55} rx={r} ry={r * 0.8} fill={i % 2 ? '#22301f' : '#1d2a1c'} /></g>; })}
  </g>
);

// ------------------------------------------------------------------ the wall and its loose brick
export const BW = 112, BH = 46;
export type WallG = {x: number; y: number; w: number; h: number; hx: number; hy: number; hw: number; hh: number};
/** Geometry of a wall: (x, y) top-left, `cols` × `rows` bricks; the loose brick at (lc, lr). */
export const wallG = (x: number, y: number, cols: number, rows: number, lc: number, lr: number): WallG => {
  const off = lr % 2 ? BW / 2 : 0;
  return {x, y, w: cols * BW, h: rows * BH, hx: x + off + lc * BW + 3, hy: y + lr * BH + 3, hw: BW - 6, hh: BH - 6};
};
/** A garden wall with a coping and one loose brick. out: 0 flush .. 1 pulled out and set below. inside: drawn in the hollow. */
export const Wall: React.FC<{x: number; y: number; cols: number; rows: number; lc: number; lr: number; out?: number; id: string; inside?: React.ReactNode; tint?: number; scale?: number; noLoose?: boolean; crack?: number}> =
  ({x, y, cols, rows, lc, lr, out = 0, id, inside, tint = 0, noLoose, crack = 0}) => {
    const g = wallG(x, y, cols, rows, lc, lr);
    const bricks: React.ReactNode[] = [];
    for (let r = 0; r < rows; r++) {
      const off = r % 2 ? BW / 2 : 0;
      for (let c = -1; c <= cols; c++) {
        const bx = x + off + c * BW, isLoose = c === lc && r === lr;
        if (isLoose) continue;
        const x0 = Math.max(x, bx + 3), x1 = Math.min(x + cols * BW, bx + BW - 3);
        if (x1 - x0 < 8) continue;
        const v = rnd(`${id}b${r}_${c}`);
        bricks.push(<rect key={`${r}_${c}`} x={x0} y={y + r * BH + 3} width={x1 - x0} height={BH - 6} rx={3} fill={v < 0.33 ? P.brickLo : v < 0.7 ? P.brick : P.brickHi} />);
        bricks.push(<rect key={`h${r}_${c}`} x={x0} y={y + r * BH + 3} width={x1 - x0} height={7} rx={2} fill="rgba(255,220,190,0.10)" />);
      }
    }
    const o = ease(out);
    return (
      <g>
        <rect x={x} y={y} width={cols * BW} height={rows * BH} fill={P.mortar} />
        <rect x={x} y={y} width={cols * BW} height={rows * BH} fill={`url(#${id}mo)`} />
        <defs>
          <linearGradient id={`${id}mo`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(0,0,0,0)" /><stop offset="1" stopColor="rgba(0,0,0,0.35)" /></linearGradient>
          <linearGradient id={`${id}hol`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0907" /><stop offset="1" stopColor="#2a1f18" /></linearGradient>
          <clipPath id={`${id}clip`}><rect x={g.hx} y={g.hy} width={g.hw} height={g.hh} /></clipPath>
        </defs>
        {bricks}
        {/* coping stones */}
        <rect x={x - 16} y={y - 30} width={cols * BW + 32} height={30} rx={4} fill="#8f8a80" />
        <rect x={x - 16} y={y - 30} width={cols * BW + 32} height={8} rx={4} fill="#b4ada1" />
        {tint ? <rect x={x} y={y} width={cols * BW} height={rows * BH} fill={`rgba(10,14,22,${tint})`} /> : null}
        {/* the hollow */}
        <rect x={g.hx} y={g.hy} width={g.hw} height={g.hh} fill={`url(#${id}hol)`} />
        <g clipPath={`url(#${id}clip)`}>{inside}</g>
        {crack > 0 ? <path d={`M${g.hx + g.hw},${g.hy + 8} l22,-12 l10,14 l18,-20 M${g.hx},${g.hy + g.hh - 6} l-18,16 l-14,-6`} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - crack)} stroke="#2d2620" strokeWidth={3.5} fill="none" /> : null}
        {noLoose ? null : <g transform={`translate(${o * 34},${o * (g.hh + 26)}) rotate(${o * 8} ${g.hx + g.hw / 2} ${g.hy + g.hh / 2})`}>
          {o > 0.02 ? <rect x={g.hx + 6} y={g.hy + 10} width={g.hw} height={g.hh} rx={3} fill="rgba(0,0,0,0.45)" /> : null}
          <rect x={g.hx} y={g.hy} width={g.hw} height={g.hh} rx={3} fill={P.brickHi} stroke={o > 0.02 ? '#5a2e22' : 'none'} strokeWidth={2} />
          <rect x={g.hx} y={g.hy} width={g.hw} height={7} rx={2} fill="rgba(255,220,190,0.16)" />
        </g>}
      </g>
    );
  };

// ------------------------------------------------------------------ the lamp post and the pin
/** A cast-iron lamp post standing at x on the ground y, `h` tall. lit 0..1. pinY: height of the pin from the ground. */
export const LampPost: React.FC<{x: number; y: number; h?: number; lit?: number; pin?: number; pinY?: number; pinHover?: number; id: string; children?: React.ReactNode}> = ({x, y, h = 520, lit = 1, pin = 0, pinHover = 0, pinY = 260, id, children}) => {
  const top = y - h;
  return (
    <g>
      <defs><radialGradient id={`${id}lg`}><stop offset="0" stopColor={rgba(P.lamp, 0.55 * lit)} /><stop offset="1" stopColor={rgba(P.lamp, 0)} /></radialGradient>
        <linearGradient id={`${id}ir`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={P.ironLo} /><stop offset="0.45" stopColor={P.ironHi} /><stop offset="1" stopColor={P.ironLo} /></linearGradient></defs>
      <circle cx={x} cy={top + 40} r={230} fill={`url(#${id}lg)`} />
      <path d={`M${x - 34},${y} L${x - 22},${y - 70} L${x + 22},${y - 70} L${x + 34},${y} Z`} fill={`url(#${id}ir)`} />
      <rect x={x - 11} y={top + 70} width={22} height={h - 130} fill={`url(#${id}ir)`} />
      <rect x={x - 18} y={top + 80} width={36} height={10} rx={3} fill={P.iron} />
      {/* lantern */}
      <path d={`M${x - 40},${top + 72} L${x - 50},${top + 6} L${x + 50},${top + 6} L${x + 40},${top + 72} Z`} fill={mixHex('#5d5440', P.lamp, lit)} stroke={P.ironLo} strokeWidth={6} />
      <path d={`M${x},${top + 8} V${top + 70} M${x - 45},${top + 38} H${x + 45}`} stroke={P.ironLo} strokeWidth={4} />
      <path d={`M${x - 62},${top + 8} L${x},${top - 30} L${x + 62},${top + 8} Z`} fill={P.iron} />
      <circle cx={x} cy={top - 36} r={9} fill={P.iron} />
      {/* the pin */}
      {pin > 0 || pinHover > 0 ? <PinAt x={x + 11} y={y - pinY} p={pin} hover={pinHover} /> : null}
      {children}
    </g>
  );
};
/** A red-headed drawing pin pushed into a post from the right side. p: 0 hovering .. 1 pushed home. hover: visible amount while out. */
export const PinAt: React.FC<{x: number; y: number; p: number; hover?: number; s?: number}> = ({x, y, p, hover = 1, s = 1}) => {
  const off = (1 - ease(p)) * 60, o = p > 0 ? 1 : hover;
  return (
    <g transform={`translate(${x + off},${y}) scale(${s})`} opacity={o}>
      <rect x={-2} y={-3} width={14 * (1 - ease(p)) + 4} height={6} fill={P.steel} />
      <rect x={4} y={-16} width={10} height={32} rx={4} fill={P.pin} />
      <ellipse cx={22} cy={0} rx={13} ry={20} fill={P.pin} />
      <ellipse cx={18} cy={-7} rx={4} ry={7} fill={P.pinHi} opacity={0.7} />
    </g>
  );
};

// ------------------------------------------------------------------ hands
/** A hand reaching: (x, y) is the fingertips, ang the direction it points (deg, 0 = right). kind glove (orange, the sender) or bare (cream, main). */
export const Hand: React.FC<{x: number; y: number; ang?: number; kind?: 'glove' | 'bare' | 'slate'; grip?: number; o?: number; s?: number; holding?: React.ReactNode}> = ({x, y, ang = 0, kind = 'glove', grip = 0, o = 1, s = 1, holding}) => {
  const c = kind === 'glove' ? P.glove : kind === 'slate' ? TH.C : P.skin, lo = kind === 'glove' ? P.gloveLo : kind === 'slate' ? '#6a7284' : P.skinLo;
  const sleeve = kind === 'glove' ? '#3b3f4a' : kind === 'slate' ? '#3b3f4a' : '#5b4a3d';
  const fl = 46 * (1 - grip * 0.55);
  return (
    <g transform={`translate(${x},${y}) rotate(${ang}) scale(${s})`} opacity={o}>
      <rect x={-560} y={-46} width={440} height={92} rx={22} fill={sleeve} />
      <rect x={-560} y={-46} width={440} height={20} rx={10} fill="rgba(255,255,255,0.07)" />
      {kind === 'glove' ? <rect x={-140} y={-44} width={40} height={88} rx={10} fill={lo} /> : null}
      <path d={`M-112,-38 C-80,-44 -50,-40 -30,-30 L-30,32 C-56,42 -88,42 -112,36 Z`} fill={c} stroke={lo} strokeWidth={3} />
      {[-24, -8, 8, 24].map((yy, i) => <rect key={i} x={-36} y={yy - 8} width={fl + (i === 1 || i === 2 ? 8 : 0)} height={16} rx={8} fill={c} stroke={lo} strokeWidth={2.5} />)}
      <path d={`M-90,-36 C-74,-62 -50,-66 -34,-58`} stroke={lo} strokeWidth={22} strokeLinecap="round" fill="none" />
      <path d={`M-90,-36 C-74,-62 -50,-66 -34,-58`} stroke={c} strokeWidth={16} strokeLinecap="round" fill="none" />
      {holding ? <g transform={`translate(${fl - 30},0)`}>{holding}</g> : null}
    </g>
  );
};

// ------------------------------------------------------------------ things that are left in the drop
/** A brown-paper parcel tied with string, centred on (x, y). ghost: dashed outline only. */
export const Parcel: React.FC<{x: number; y: number; w?: number; h?: number; ghost?: boolean; o?: number; rot?: number; label?: string; c?: string}> = ({x, y, w = 92, h = 34, ghost, o = 1, rot = 0, label, c = P.kraft}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    {ghost ? <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill="none" stroke={C.text} strokeWidth={3} strokeDasharray="8 6" /> : <>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={c} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.3} rx={3} fill="rgba(255,240,210,0.18)" />
      <rect x={-w / 2} y={h * 0.25} width={w} height={h * 0.25} rx={3} fill="rgba(0,0,0,0.18)" />
      <path d={`M${-w * 0.12},${-h / 2} V${h / 2} M${-w / 2},${-h * 0.05} H${w / 2}`} stroke={P.string} strokeWidth={3} />
      <path d={`M${-w * 0.12},${-h * 0.05} l-10,-9 M${-w * 0.12},${-h * 0.05} l10,-9`} stroke={P.string} strokeWidth={3} strokeLinecap="round" />
    </>}
    {label ? <text x={0} y={h / 2 + 30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.text}>{label}</text> : null}
  </g>
);
/** A folded paper note, centred on (x, y). */
export const PaperNote: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number; o?: number; children?: React.ReactNode; s?: number}> = ({x, y, w = 160, h = 90, rot = 0, o = 1, children, s = 26}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-w / 2 + 4} y={-h / 2 + 6} width={w} height={h} rx={3} fill="rgba(0,0,0,0.35)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill={P.paper} />
    <path d={`M${-w / 2},0 H${w / 2}`} stroke={P.paperLo} strokeWidth={2} />
    <path d={`M${w / 2 - 26},${-h / 2} L${w / 2},${-h / 2 + 26} L${w / 2},${-h / 2} Z`} fill={P.paperLo} />
    {children ? <text x={0} y={s * 0.36} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={s} fill="#3a2c1c">{children}</text> : null}
  </g>
);
/** A white enamel sign with a blue rim, hung at (x, y) top-centre; flip 0 (edge on, hidden) .. 1 (down, readable). */
export const Enamel: React.FC<{x: number; y: number; w?: number; h?: number; flip?: number; s?: number; children?: React.ReactNode; bolts?: number[]; o?: number}> = ({x, y, w = 420, h = 84, flip = 1, s = 30, children, bolts, o = 1}) => {
  const f = cl01(flip);
  if (f <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) scale(1,${f})`} opacity={o}>
      <rect x={-w / 2 + 6} y={8} width={w} height={h} rx={12} fill="rgba(0,0,0,0.4)" />
      <rect x={-w / 2} y={0} width={w} height={h} rx={12} fill={P.enamel} stroke={P.enamelBlue} strokeWidth={7} />
      <rect x={-w / 2 + 12} y={10} width={w - 24} height={h - 20} rx={6} fill="none" stroke={rgba(P.enamelBlue, 0.4)} strokeWidth={2} />
      <text x={0} y={h / 2 + s * 0.35} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={s} fill={P.enamelBlue}>{children}</text>
      {(bolts ?? [0, 0, 0, 0]).map((b, i) => { const bx = i % 2 ? w / 2 - 18 : -w / 2 + 18, by = i < 2 ? 16 : h - 16; return <g key={i} transform={`translate(${bx + b * 30 * (i % 2 ? 1 : -1)},${by - b * 40})`} opacity={1 - seg(b, 0.6, 1)}><circle r={7} fill="#9aa1ab" /><path d="M-4,0 H4" stroke="#555" strokeWidth={2} transform={`rotate(${b * 540})`} /></g>; })}
    </g>
  );
};
/** A park bench seen from the front, its seat at (x, y) centre, width w. */
export const Bench: React.FC<{x: number; y: number; w?: number; o?: number; label?: string}> = ({x, y, w = 300, o = 1, label}) => (
  <g opacity={o}>
    {[0, 1, 2].map(i => <rect key={'b' + i} x={x - w / 2} y={y - 120 + i * 26} width={w} height={18} rx={5} fill={i % 2 ? P.wood : P.woodHi} />)}
    <rect x={x - w / 2 - 10} y={y - 6} width={w + 20} height={22} rx={6} fill={P.woodHi} />
    <rect x={x - w / 2 - 10} y={y + 10} width={w + 20} height={10} rx={4} fill={P.woodLo} />
    {[-1, 1].map(s => <path key={s} d={`M${x + s * (w / 2 - 20)},${y - 130} V${y + 90} M${x + s * (w / 2 - 20)},${y + 20} l${s * 18},${70}`} stroke={P.ironLo} strokeWidth={12} strokeLinecap="round" fill="none" />)}
    {label ? <text x={x} y={y + 130} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text}>{label}</text> : null}
  </g>
);
/** The sender's token: a brass disc with a pin through it. (x, y) centre. */
export const PinToken: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number}> = ({x, y, s = 1, o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <circle r={34} fill={P.brassLo} /><circle r={30} fill={P.brass} /><circle r={22} fill="none" stroke={P.brassLo} strokeWidth={2} />
    <circle cx={0} cy={-46} r={10} fill="none" stroke={P.brass} strokeWidth={5} />
    <PinAt x={-16} y={0} p={1} s={0.8} />
  </g>
);
/** The receiver's token: a cut key, bow on the left. (x, y) centre of the bow. snapped: the bow breaks off the shank. */
export const KeyToken: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number; snapped?: number}> = ({x, y, s = 1, o = 1, rot = 0, snapped = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <g opacity={1 - seg(snapped, 0.2, 1)} transform={`translate(${snapped * 30},${snapped * 10})`}>
      <rect x={24} y={-7} width={110} height={14} rx={4} fill={P.steel} />
      <path d="M100,7 v14 h10 v-8 h10 v12 h10 v-18" fill={P.steel} />
    </g>
    <circle r={30} fill={P.steel} /><circle r={13} fill={C.bg} />
    <circle cx={0} cy={-38} r={9} fill="none" stroke={P.steel} strokeWidth={4} />
  </g>
);
/** Wrought-iron park gate leaf, hinged at hx; swing 0 open (edge on) .. 1 shut across width w. */
export const Gate: React.FC<{hx: number; y: number; w: number; h?: number; swing: number}> = ({hx, y, w, h = 360, swing}) => {
  const sc = Math.max(0.02, ease(swing));
  return (
    <g transform={`translate(${hx},${y}) scale(${sc},1)`}>
      <rect x={0} y={-h} width={w} height={12} fill={P.ironLo} /><rect x={0} y={-24} width={w} height={12} fill={P.ironLo} />
      {Array.from({length: Math.floor(w / 46) + 1}, (_, i) => <g key={i}><rect x={i * 46} y={-h - 30} width={9} height={h + 30} fill={P.iron} /><path d={`M${i * 46 - 8},${-h - 28} l12,-22 l12,22 Z`} fill={P.iron} /></g>)}
      <path d={`M0,${-h / 2} Q${w / 2},${-h / 2 - 90} ${w},${-h / 2}`} stroke={P.ironLo} strokeWidth={8} fill="none" />
    </g>
  );
};
/** A small padlock, centred (x, y). open 0..1 lifts the shackle. */
export const Padlock: React.FC<{x: number; y: number; s?: number; open?: number; c?: string}> = ({x, y, s = 1, open = 0, c = P.brass}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M-16,${-6 - open * 16} V${-26 - open * 16} A16,16 0 0 1 16,${-26 - open * 16} V${-6 - (open > 0.5 ? open * 16 : 0)}`} stroke="#9aa1ab" strokeWidth={7} fill="none" />
    <rect x={-26} y={-8} width={52} height={42} rx={7} fill={c} /><rect x={-26} y={-8} width={52} height={10} rx={5} fill="rgba(255,255,255,0.2)" />
    <circle cx={0} cy={12} r={5} fill={P.brassLo} /><rect x={-2} y={12} width={4} height={12} fill={P.brassLo} />
  </g>
);
/** A drift of a few leaves (for "nothing happened, nothing will"). */
export const Leaves: React.FC<{x: number; y: number; p: number; n?: number; seed?: string}> = ({x, y, p, n = 5, seed = 'lv'}) => (
  <g>{Array.from({length: n}, (_, i) => { const fall = cl01(p * 1.4 - i * 0.08), dx = (rnd(seed + 'x' + i) - 0.5) * 120, ty = y - 160 + fall * (150 + rnd(seed + 'y' + i) * 20); if (fall <= 0) return null;
    return <path key={i} transform={`translate(${x + dx + Math.sin(fall * 7 + i) * 18},${ty}) rotate(${fall * 220 + i * 40})`} d="M0,-12 C10,-6 10,6 0,12 C-10,6 -10,-6 0,-12 Z" fill={i % 2 ? P.leaf : P.leaf2} />; })}</g>
);
/** A label in the park's hand: Kalam, for illustration captions drawn on the scene. */
export const HandLabel: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; children?: React.ReactNode}> = ({x, y, s = 30, c = C.text, a = 'middle', o = 1, children}) =>
  <text x={x} y={y} fontFamily={HAND} fontWeight={700} fontSize={s} fill={c} textAnchor={a} opacity={o}>{children}</text>;



/** The drop site: a garden wall (cols × rows, its loose brick at lc, lr) standing on the ground, with the lamp post lampDx to its right. */
export const DropSite: React.FC<{x: number; y: number; cols?: number; rows?: number; lc?: number; lr?: number; id: string; out?: number; inside?: React.ReactNode; pin?: number; pinHover?: number; lit?: number; lampDx?: number; lampH?: number; tint?: number; noLamp?: boolean; children?: React.ReactNode}> =
  ({x, y, cols = 6, rows = 6, lc = 2, lr = 2, id, out = 0, inside, pin = 0, pinHover = 0, lit = 1, lampDx = 130, lampH, tint = 0, noLamp, children}) => {
    const g = wallG(x, y, cols, rows, lc, lr), ground = y + rows * BH;
    const lx = x + cols * BW + lampDx;
    return (
      <g>
        <Wall x={x} y={y} cols={cols} rows={rows} lc={lc} lr={lr} out={out} id={id} inside={inside} tint={tint} />
        {noLamp ? null : <LampPost x={lx} y={ground} h={lampH ?? rows * BH + 200} lit={lit} pin={pin} pinHover={pinHover} pinY={ground - (g.hy + g.hh / 2)} id={id + 'lp'} />}
        {children}
      </g>
    );
  };
/** Where a drop site's hollow, lamp and pin are. */
export const dropG = (x: number, y: number, cols = 6, rows = 6, lc = 2, lr = 2, lampDx = 130) => {
  const g = wallG(x, y, cols, rows, lc, lr), ground = y + rows * BH;
  return {...g, ground, lx: x + cols * BW + lampDx, pinX: x + cols * BW + lampDx + 11 + 22, pinY: g.hy + g.hh / 2, cx: g.hx + g.hw / 2, cy: g.hy + g.hh / 2};
};

// ------------------------------------------------------------------ a framed view of the park, beside code
/** A rounded window onto the park at (x, y), w × h. Children draw in the window's own coordinates (0..w, 0..h). */
export const Vignette: React.FC<{x: number; y: number; w: number; h: number; ground?: number; dusk?: number; id: string; o?: number; children?: React.ReactNode; trees?: boolean; badge?: boolean}> = ({x, y, w, h, ground = 0.72, dusk = 0.6, id, o = 1, children, trees = true, badge = true}) => {
  const gy = h * ground;
  const sk0 = dusk <= 1 ? mixHex('#33496a', P.sky0, dusk) : mixHex(P.sky0, P.night, dusk - 1);
  const sk1 = dusk <= 1 ? mixHex('#9a8a78', P.dusk, dusk) : mixHex(P.dusk, '#1d2230', dusk - 1);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 22, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.45)', border: `2px solid ${rgba(P.mortar, 0.35)}`, color: C.text}}>
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sk0} /><stop offset="1" stopColor={sk1} /></linearGradient>
          <linearGradient id={`${id}lawn`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.grassHi} /><stop offset="0.3" stopColor={P.grass} /><stop offset="1" stopColor="#1b2619" /></linearGradient>
        </defs>
        <rect x={0} y={0} width={w} height={gy} fill={`url(#${id}sky)`} />
        {trees ? Array.from({length: Math.ceil(w / 130) + 1}, (_, i) => { const tx = i * 130 + rnd(id + 'tx' + i) * 50 - 20, r = 70 + rnd(id + 'tr' + i) * 50, th = 40 + rnd(id + 'th' + i) * 50;
          return <g key={i}><rect x={tx - 6} y={gy - th - 8} width={12} height={th + 8} fill="#1e271f" /><ellipse cx={tx} cy={gy - th - r * 0.5} rx={r} ry={r * 0.75} fill={i % 2 ? '#22301f' : '#1d2a1c'} /></g>; }) : null}
        <rect x={0} y={gy} width={w} height={h - gy} fill={`url(#${id}lawn)`} />
        {children}
        {dusk > 1 ? <rect x={0} y={0} width={w} height={h} fill={`rgba(5,8,14,${(dusk - 1) * 0.45})`} pointerEvents="none" /> : null}
      </svg>
      {badge ? <div style={{position: 'absolute', right: 14, bottom: 12, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: rgba(C.text, 0.75), background: 'rgba(10,12,16,0.55)', borderRadius: 8, padding: '2px 10px'}}>illustration</div> : null}
    </div>
  );
};
/** An envelope, centred (x, y). */
export const Envelope: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; rot?: number; c?: string}> = ({x, y, w = 70, h = 46, o = 1, rot = 0, c = P.paper}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill={c} stroke={P.paperLo} strokeWidth={2} />
    <path d={`M${-w / 2},${-h / 2} L0,${h * 0.1} L${w / 2},${-h / 2}`} stroke={P.paperLo} strokeWidth={2} fill="none" />
  </g>
);
/** A small brass bell; ring 0..1 swings it and draws two sound marks. */
export const Bell: React.FC<{x: number; y: number; ring?: number; s?: number}> = ({x, y, ring = 0, s = 1}) => {
  const sw = ring > 0 && ring < 1 ? Math.sin(ring * Math.PI * 6) * 22 * (1 - ring) : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-30,-8 H0" stroke={P.ironLo} strokeWidth={5} />
      <g transform={`rotate(${sw} 0 0)`}>
        <path d="M-22,34 C-22,6 -14,-2 0,-2 C14,-2 22,6 22,34 Z" fill={P.brass} stroke={P.brassLo} strokeWidth={2} />
        <rect x={-26} y={32} width={52} height={7} rx={3} fill={P.brassLo} /><circle cx={0} cy={44} r={5} fill={P.brassLo} />
      </g>
      {ring > 0 && ring < 1 ? [1, -1].map(d => <path key={d} d={`M${d * 34},6 q${d * 12},16 0,32 M${d * 46},0 q${d * 16},22 0,44`} stroke={rgba(P.lamp, 1 - ring)} strokeWidth={3} fill="none" />) : null}
    </g>
  );
};

export {C, FONT, MONO, HAND, rgba, useS, interpolate, CL, TH, rnd};
