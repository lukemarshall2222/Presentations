// The circus: tents, machines, animals and props. Each returns an SVG group (put it inside <Svg>) unless it says otherwise.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {monoStack} from './palette';
import {W, shade, lerp, Fig, walk, type P2, DEG, Plain, Clown} from './troupe';

const mono = monoStack(MONO);

/** Gradients and patterns shared by the drawings. Put one in each Svg that uses them. */
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="gMetal" x1="0" x2="1"><stop offset="0" stopColor="#6f7a8c" /><stop offset="0.35" stopColor="#d5dbe4" /><stop offset="1" stopColor="#4c5566" /></linearGradient>
    <linearGradient id="gGold" x1="0" x2="1"><stop offset="0" stopColor="#b57a22" /><stop offset="0.35" stopColor="#ffd98a" /><stop offset="1" stopColor="#8d5c16" /></linearGradient>
    <linearGradient id="gWood" x1="0" x2="1"><stop offset="0" stopColor="#8a5c30" /><stop offset="0.4" stopColor="#bb874f" /><stop offset="1" stopColor="#62401f" /></linearGradient>
    <linearGradient id="gRed" x1="0" x2="1"><stop offset="0" stopColor="#b33c34" /><stop offset="0.35" stopColor="#dd5e53" /><stop offset="1" stopColor="#7c2622" /></linearGradient>
    <linearGradient id="gShadeR" x1="0" x2="1"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.42" /></linearGradient>
    <linearGradient id="gShadeD" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></linearGradient>
    <radialGradient id="gLamp"><stop offset="0" stopColor="#ffe3a1" stopOpacity="0.95" /><stop offset="0.5" stopColor="#ffc861" stopOpacity="0.35" /><stop offset="1" stopColor="#ffc861" stopOpacity="0" /></radialGradient>
    <radialGradient id="gSpot"><stop offset="0" stopColor="#ffdf9e" stopOpacity="0.30" /><stop offset="1" stopColor="#ffdf9e" stopOpacity="0" /></radialGradient>
    <linearGradient id="gDoor" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1c1714" /><stop offset="1" stopColor="#100d0c" /></linearGradient>
    <linearGradient id="gDoorLit" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6b4a1f" /><stop offset="1" stopColor="#2c1e10" /></linearGradient>
  </defs>
);

/** The sawdust floor: a lit oval and a long soft edge at height y. */
export const Floor: React.FC<{y: number; x0?: number; x1?: number; o?: number; spot?: [number, number]}> = ({y, x0 = 60, x1 = 1860, o = 1, spot}) => (
  <g opacity={o}>
    {spot ? <ellipse cx={spot[0]} cy={y + 6} rx={spot[1]} ry={46} fill="url(#gSpot)" /> : null}
    <rect x={x0} y={y} width={x1 - x0} height={7} rx={3.5} fill="#5d4a33" /><rect x={x0} y={y} width={x1 - x0} height={2.5} rx={1.2} fill="#8d7350" />
  </g>
);
export const Txt: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; rot?: number; ls?: number; children?: React.ReactNode}> = ({x, y, s = 28, c = W.cream, m, a = 'middle', w = 700, o = 1, rot, ls, children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={m ? mono : FONT} fontWeight={w} fontSize={s} fill={c} opacity={o} letterSpacing={ls} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A lettered board: cream with a gold rim (or any colours). (x, y) is its centre. */
export const Board: React.FC<{x: number; y: number; w: number; h: number; t: React.ReactNode; s?: number; m?: boolean; bg?: string; fg?: string; rim?: string; rot?: number; o?: number}> = ({x, y, w, h, t, s = 28, m = true, bg = W.canvas, fg = W.ink, rim = W.goldD, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-w / 2 - 4} y={-h / 2 - 1} width={w + 8} height={h + 8} rx={9} fill="#000" opacity={0.3} />
    <rect x={-w / 2 - 4} y={-h / 2 - 4} width={w + 8} height={h + 8} rx={9} fill={rim} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={bg} />
    <rect x={-w / 2} y={h * 0.18} width={w} height={h * 0.32} rx={6} fill="#000" opacity={0.07} />
    <Txt x={0} y={s * 0.35} s={s} m={m} c={fg}>{t}</Txt>
  </g>
);
export const boardW = (t: string, s = 28) => t.length * s * 0.6 + s * 1.4;

// ---------------------------------------------------------------- S0-1 the high striker
/** The test-your-strength tower. Base centre (x, y), height h. puck: 0..1 up the track; stuck pucks stay. ring: bell swing in degrees. */
export const HighStriker: React.FC<{x: number; y: number; h: number; puck: number; puckC?: string; stuck?: boolean; swing?: number; hit?: number; lit?: number}> = ({x, y, h, puck, puckC = W.steel, stuck, swing = 0, hit = 0, lit = 0}) => {
  const top = y - h, t0 = y - 120, t1 = top + 62;
  const py = (p: number) => lerp(t0, t1, p);
  const cols = ['#3f9d92', '#4f9fb8', '#e3ab42', '#e08a5b', '#c8473e'];
  return (
    <g>
      <ellipse cx={x} cy={y + 4} rx={200} ry={16} fill="#000" opacity={0.35} />
      {/* base and lever with its pad on the left */}
      <path d={`M${x - 84},${y} L${x - 62},${y - 96} L${x + 62},${y - 96} L${x + 84},${y} Z`} fill="url(#gRed)" />
      <path d={`M${x - 62},${y - 96} L${x + 62},${y - 96} L${x + 65},${y - 82} L${x - 65},${y - 82} Z`} fill={W.gold} />
      <Txt x={x} y={y - 34} s={26} c={W.cream}>★ ★ ★</Txt>
      <g transform={`rotate(${hit * 7} ${x - 70} ${y - 30})`}>
        <rect x={x - 236} y={y - 38} width={170} height={15} rx={6} fill="url(#gMetal)" />
        <rect x={x - 274} y={y - 62} width={112} height={26} rx={12} fill="#2f333d" /><rect x={x - 274} y={y - 64} width={112} height={11} rx={5.5} fill="#5b6272" />
      </g>
      {/* the track */}
      <rect x={x - 46} y={top} width={92} height={h - 96} rx={14} fill="#7c2622" /><rect x={x - 40} y={top + 6} width={80} height={h - 108} rx={10} fill={W.canvas} />
      {cols.map((c, i) => { const seg = (t0 - t1) / 5; return <rect key={i} x={x - 40} y={t0 - (i + 1) * seg} width={80} height={seg} fill={c} opacity={0.82} />; })}
      {Array.from({length: 21}, (_, i) => <rect key={i} x={x - 40} y={py(i / 20) - 1.5} width={i % 4 === 0 ? 26 : 14} height={3} fill={W.ink} opacity={0.55} />)}
      <rect x={x - 5} y={t1 - 14} width={10} height={t0 - t1 + 26} rx={5} fill="#2a2522" />
      <rect x={x + 10} y={top} width={36} height={h - 96} fill="url(#gShadeR)" />
      {/* lamps down both sides */}
      {Array.from({length: 11}, (_, i) => [-1, 1].map(q => <g key={`${i}${q}`}><circle cx={x + q * 43} cy={py(i / 10)} r={5} fill={lit * 11 > i ? '#ffe3a1' : '#8d6a3a'} />{lit * 11 > i ? <circle cx={x + q * 43} cy={py(i / 10)} r={16} fill="url(#gLamp)" /> : null}</g>))}
      {stuck ? <Puck x={x} y={py(1)} c={C.green} /> : null}
      {puck >= 0 ? <Puck x={x} y={py(puck)} c={puckC} /> : null}
      {/* the bell */}
      <g transform={`rotate(${swing} ${x} ${top - 34})`}>
        <path d={`M${x - 46},${top + 22} C${x - 44},${top - 26} ${x - 24},${top - 40} ${x},${top - 40} C${x + 24},${top - 40} ${x + 44},${top - 26} ${x + 46},${top + 22} Z`} fill="url(#gGold)" />
        <rect x={x - 54} y={top + 18} width={108} height={11} rx={5.5} fill="url(#gGold)" /><circle cx={x} cy={top + 34} r={9} fill={W.goldD} />
      </g>
      <circle cx={x} cy={top - 44} r={8} fill={W.goldD} />
    </g>
  );
};
const Puck: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => <g><rect x={x - 26} y={y - 12} width={52} height={24} rx={9} fill={shade(c, -0.35)} /><rect x={x - 26} y={y - 13} width={52} height={17} rx={8} fill={c} /><rect x={x - 18} y={y - 10} width={22} height={4} rx={2} fill="#fff" opacity={0.6} /></g>;

// ---------------------------------------------------------------- S1-1 the ticket booth, and people with placards
export const TicketBooth: React.FC<{x: number; y: number; s?: number; sign?: string}> = ({x, y, s = 1, sign = 'TICKETS'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={150} ry={14} fill="#000" opacity={0.35} />
    {/* walls: striped below, window above */}
    <rect x={-104} y={-330} width={208} height={330} fill={W.canvas} />
    {[-104, -52, 0, 52].map((dx, i) => i % 2 ? null : <rect key={dx} x={dx} y={-150} width={52} height={150} fill={W.red} />)}
    <rect x={-104} y={-330} width={208} height={330} fill="url(#gShadeR)" />
    <rect x={-84} y={-300} width={168} height={138} rx={8} fill="#3b2a18" /><rect x={-76} y={-292} width={152} height={122} rx={5} fill="url(#gDoorLit)" />
    <circle cx={0} cy={-285} r={58} fill="url(#gLamp)" opacity={0.75} />
    {/* the clerk: head and shoulders */}
    <path d="M-40,-170 C-40,-206 -22,-212 0,-212 C22,-212 40,-206 40,-170 Z" fill={W.navy} /><circle cx={0} cy={-230} r={20} fill={W.skin} /><path d="M-22,-236 Q0,-262 22,-236 L30,-232 L-22,-232 Z" fill={W.red} />
    {[-50, -25, 25, 50].map(dx => <rect key={dx} x={dx - 2} y={-292} width={4} height={78} fill={W.goldD} />)}
    <rect x={-116} y={-166} width={232} height={18} rx={5} fill="url(#gWood)" />
    {/* roof with a scalloped edge */}
    <path d="M-132,-326 L-40,-404 L40,-404 L132,-326 Z" fill={W.red} /><path d="M10,-404 L40,-404 L132,-326 L50,-326 Z" fill="#000" opacity={0.22} />
    {[-110, -66, -22, 22, 66, 110].map((dx, i) => <path key={dx} d={`M${dx - 22},-328 L${dx + 22},-328 A22,20 0 0 1 ${dx - 22},-328 Z`} fill={i % 2 ? W.red : W.cream} />)}
    <rect x={-92} y={-452} width={184} height={48} rx={10} fill={W.goldD} /><rect x={-87} y={-447} width={174} height={38} rx={7} fill={W.navy} /><Txt x={0} y={-419} s={27} c={W.cream} ls={3}>{sign}</Txt>
  </g>
);
/** A person walking with a word held up on a board. ph: walk phase, or undefined when standing. */
export const Bearer: React.FC<{x: number; y: number; t: string; s?: number; ts?: number; ph?: number; color?: string; suit?: string; legs?: string; flip?: boolean; o?: number; hat?: React.ReactNode; bg?: string; high?: number}> = ({x, y, t, s = 1, ts = 28, ph, color = C.gold, suit = W.teal, legs = W.navyD, flip, o = 1, hat, bg, high = -262}) => {
  const bob = ph === undefined ? 0 : Math.abs(Math.sin(ph)) * 5, w = boardW(t, ts), hd = Math.max(36 * s, Math.min(w / 2 - 12, 48 * s));
  return (
    <g opacity={o}>
      <Plain x={x} y={y} s={s} suit={suit} legs={legs} flip={flip} hip={[0, -104 + bob]} feet={ph === undefined ? undefined : walk(ph, 26, 14)} knee={ph === undefined ? undefined : {L: -1, R: -1}} {...(hat ? {hat} : {})}
        hands={{L: [-hd / s, high + 22 + bob], R: [hd / s, high + 22 + bob]}} elbow={{L: -1, R: 1}} />
      <Board x={x} y={y + (high + bob) * s} w={w} h={ts * 1.75} t={t} s={ts} rim={color} bg={bg ?? '#20242d'} fg={color} />
    </g>
  );
};
/** A striped gateway: two poles and a pennant banner with a word. */
export const Gateway: React.FC<{x: number; y: number; w: number; h: number; t: string; s?: number}> = ({x, y, w, h, t, s = 34}) => (
  <g>
    {[x, x + w].map((px, k) => <g key={k}>
      <clipPath id={`gw${k}`}><rect x={px - 13} y={y - h} width={26} height={h} rx={8} /></clipPath>
      <rect x={px - 13} y={y - h} width={26} height={h} rx={8} fill={W.cream} />
      <g clipPath={`url(#gw${k})`}>{Array.from({length: Math.ceil(h / 60) + 1}, (_, i) => <path key={i} d={`M${px - 16},${y - h + i * 60 + 24} l32,-26 l0,28 l-32,26 Z`} fill={W.red} />)}<rect x={px - 13} y={y - h} width={26} height={h} fill="url(#gShadeR)" /></g>
      <circle cx={px} cy={y - h - 10} r={17} fill="url(#gGold)" />
    </g>)}
    <path d={`M${x + 13},${y - h + 14} Q${x + w / 2},${y - h + 46} ${x + w - 13},${y - h + 14} L${x + w - 13},${y - h + 74} Q${x + w / 2},${y - h + 110} ${x + 13},${y - h + 74} Z`} fill={W.navy} stroke={W.gold} strokeWidth={4} />
    <Txt x={x + w / 2} y={y - h + 73} s={s} c={W.cream}>{t}</Txt>
  </g>
);

// ---------------------------------------------------------------- S1-2 the tiny car
export const TinyCar: React.FC<{x: number; y: number; s?: number; roll?: number; t?: string; bounce?: number; door?: number}> = ({x, y, s = 1, roll = 0, t = 'env::args()', bounce = 0, door = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={3} rx={190} ry={13} fill="#000" opacity={0.35} />
    <g transform={`translate(0,${bounce})`}>
      <path d="M-170,-40 C-176,-92 -150,-104 -108,-108 C-92,-158 -66,-176 -6,-176 C52,-176 76,-158 94,-110 C146,-106 172,-92 170,-40 Z" fill={W.gold} />
      <path d="M20,-176 C62,-172 78,-156 94,-110 C146,-106 172,-92 170,-40 L70,-40 C92,-90 64,-130 20,-176 Z" fill="#000" opacity={0.16} />
      <path d="M-92,-108 C-80,-148 -60,-160 -14,-160 L-14,-108 Z M2,-160 C44,-160 62,-146 76,-108 L2,-108 Z" fill="#2d3646" /><path d="M-80,-112 L-52,-152 L-40,-154 L-66,-112 Z" fill="#fff" opacity={0.25} />
      <rect x={-176} y={-58} width={352} height={17} rx={8} fill={W.red} />
      {[[-120, -84], [-60, -80], [130, -82]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={11} fill={[W.red, W.teal, W.navy][i]} />)}
      <circle cx={160} cy={-82} r={13} fill="#fff3cf" stroke={W.goldD} strokeWidth={3} />
      <g transform={`translate(-8,-176) rotate(${-door * 70})`}><rect x={-2} y={-9} width={64} height={9} rx={4} fill={W.goldD} /></g>
      <rect x={-96} y={-104} width={196} height={42} rx={8} fill={W.canvas} stroke={W.goldD} strokeWidth={3} /><Txt x={2} y={-75} s={26} m c={W.ink}>{t}</Txt>
    </g>
    {[-104, 104].map(wx => <g key={wx} transform={`translate(${wx},-30)`}><circle r={33} fill="#1f2128" /><circle r={20} fill={W.red} /><g transform={`rotate(${roll / DEG})`}>{[0, 1, 2, 3, 4].map(i => <rect key={i} x={-2.5} y={-20} width={5} height={20} fill={W.cream} transform={`rotate(${i * 72})`} />)}</g><circle r={6} fill={W.gold} /></g>)}
  </g>
);
/** A round stool with a number on its drum. */
export const Stool: React.FC<{x: number; y: number; n: React.ReactNode; s?: number; c?: string; w?: number; h?: number}> = ({x, y, n, s = 1, c = W.navy, w = 92, h = 66}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M${-w / 2 + 6},${-h} L${w / 2 - 6},${-h} L${w / 2},0 L${-w / 2},0 Z`} fill={c} /><path d={`M8,${-h} L${w / 2 - 6},${-h} L${w / 2},0 L12,0 Z`} fill="#000" opacity={0.22} />
    <rect x={-w / 2 - 3} y={-8} width={w + 6} height={9} rx={4} fill={W.gold} /><ellipse cx={0} cy={-h} rx={w / 2 - 2} ry={9} fill={W.red} /><ellipse cx={0} cy={-h - 3} rx={w / 2 - 2} ry={9} fill={shade(W.red, 0.15)} />
    <Txt x={0} y={-h / 2 + 14} s={34} m c={W.cream}>{n}</Txt>
  </g>
);

// ---------------------------------------------------------------- S1-3 the candyfloss machine
/** stick: 0 none, 1 dipped in. wind: how much floss has wound on. f drives the whirl. */
export const Candyfloss: React.FC<{x: number; y: number; s?: number; f: number; threads: number; stick: number; wind: number; label?: string}> = ({x, y, s = 1, f, threads, stick, wind, label = 'Vec'}) => {
  const cy = -246, a0 = f / 5;
  const sx = lerp(170, 26, stick), sy = lerp(-560, -268, stick);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={230} ry={16} fill="#000" opacity={0.35} />
      {/* cart */}
      <rect x={-150} y={-172} width={300} height={134} rx={14} fill="url(#gRed)" />{[-120, -60, 0, 60].map((dx, i) => <rect key={dx} x={dx} y={-172} width={30} height={134} fill={W.cream} opacity={i === 3 ? 0.7 : 0.92} />)}
      <rect x={-150} y={-172} width={300} height={134} rx={14} fill="url(#gShadeR)" />
      {[-100, 100].map(wx => <g key={wx}><circle cx={wx} cy={-34} r={34} fill="none" stroke={W.goldD} strokeWidth={9} /><circle cx={wx} cy={-34} r={8} fill={W.gold} />{[0, 45, 90, 135].map(q => <line key={q} x1={wx - 30 * Math.cos(q * DEG)} y1={-34 - 30 * Math.sin(q * DEG)} x2={wx + 30 * Math.cos(q * DEG)} y2={-34 + 30 * Math.sin(q * DEG)} stroke={W.gold} strokeWidth={4} />)}</g>)}
      <Board x={0} y={-104} w={210} h={44} t="collect()" s={28} />
      {/* bowl, back rim */}
      <ellipse cx={0} cy={cy} rx={196} ry={48} fill="#39414f" /><ellipse cx={0} cy={cy + 4} rx={178} ry={39} fill="#1c212a" />
      {/* whirling threads, back half then the head, then front half */}
      {Array.from({length: 26}, (_, i) => {
        const r = 70 + ((i * 37) % 100), a = a0 * (1 + (i % 5) * 0.07) + i * 2.4, len = 0.8 + (i % 4) * 0.25;
        const pt = (q: number): P2 => [Math.cos(q) * r, cy + 2 + Math.sin(q) * r * 0.21 - ((i * 13) % 26)];
        const [p0, pm, p1] = [pt(a), pt(a + len / 2), pt(a + len)];
        return <path key={i} d={`M${p0[0]},${p0[1]} Q${pm[0] * 1.06},${pm[1] + 3} ${p1[0]},${p1[1]}`} fill="none" stroke={i % 3 ? '#ffc4dd' : '#ff9cc4'} strokeWidth={3} strokeLinecap="round" opacity={0.85 * threads * (1 - 0.75 * wind)} />;
      })}
      <path d={`M-40,${cy + 8} L-30,${cy - 34} Q0,${cy - 46} 30,${cy - 34} L40,${cy + 8} Q0,${cy + 20} -40,${cy + 8} Z`} fill="url(#gMetal)" /><ellipse cx={0} cy={cy - 36} rx={30} ry={8} fill="#e3e8ef" />
      {stick > 0 ? <g transform={`rotate(${-18 + Math.sin(a0) * 5 * wind} ${sx} ${sy})`}>
        <rect x={sx + 78} y={sy - 176} width={12} height={240} rx={6} fill="url(#gWood)" transform={`translate(-84,0)`} />
        {wind > 0 ? <g transform={`translate(${sx},${sy + 6}) scale(${0.25 + 0.75 * wind})`}>
          <ellipse cx={0} cy={-14} rx={84} ry={76} fill="#f48bb8" /><circle cx={-42} cy={-40} r={42} fill="#ff9cc4" /><circle cx={34} cy={-52} r={46} fill="#ffaccd" /><circle cx={-20} cy={4} r={48} fill="#ffa4c8" /><circle cx={44} cy={2} r={40} fill="#f48bb8" /><circle cx={-6} cy={-66} r={38} fill="#ffc4dd" />
          {[0, 1, 2].map(i => <path key={i} d={`M${-60 + i * 12},${-30 + i * 24} Q0,${-56 + i * 26} ${62 - i * 10},${-24 + i * 22}`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />)}
        </g> : null}
        <Board x={sx} y={sy - 186} w={96} h={48} t={label} s={30} bg="#20242d" fg={C.teal} rim={C.teal} rot={18} />
      </g> : null}
      {/* bowl front */}
      <path d={`M-196,${cy} A196,48 0 0 0 196,${cy} L176,${cy + 62} Q0,${cy + 112} -176,${cy + 62} Z`} fill="url(#gMetal)" opacity={0.96} /><path d={`M-196,${cy} A196,48 0 0 0 196,${cy}`} fill="none" stroke="#eef2f7" strokeWidth={4} />
    </g>
  );
};

// ---------------------------------------------------------------- S1-5 the goldfish bowl (drawn over what's behind it)
export const FishBowl: React.FC<{x: number; y: number; r: number; f: number}> = ({x, y, r, f}) => {
  const fx = x + Math.sin(f / 34) * r * 0.36, dir = Math.cos(f / 34) > 0 ? 1 : -1, fy = y + r * 0.5 + Math.sin(f / 17) * 8;
  return (
    <g>
      <ellipse cx={x} cy={y + r * 0.98} rx={r * 0.8} ry={14} fill="#000" opacity={0.4} />
      <clipPath id="bowlClip"><circle cx={x} cy={y} r={r} /></clipPath>
      <g clipPath="url(#bowlClip)">
        <rect x={x - r} y={y - r * 0.55} width={2 * r} height={r * 1.6} fill="#5fb6d9" opacity={0.16} />
        <ellipse cx={x} cy={y - r * 0.55} rx={r * 0.84} ry={r * 0.1} fill="#bfe9ff" opacity={0.3} />
        <ellipse cx={x} cy={y + r * 1.02} rx={r * 0.9} ry={r * 0.22} fill="#c79a5c" />{Array.from({length: 16}, (_, i) => <circle key={i} cx={x - r * 0.6 + (i * r * 1.2) / 15} cy={y + r * (0.86 + 0.05 * ((i * 7) % 3))} r={6 + (i % 3) * 2} fill={['#e8c48c', '#a87c45', '#d9d2c4'][i % 3]} />)}
        <path d={`M${x - r * 0.6},${y + r * 0.86} q-14,-60 6,-96 M${x - r * 0.52},${y + r * 0.86} q18,-40 2,-72`} stroke="#4f9e6b" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
      <g transform={`translate(${fx},${fy}) scale(${dir},1)`}>
        <path d="M-30,0 Q-58,-24 -62,-12 Q-54,0 -62,14 Q-56,24 -30,0 Z" fill="#e8772e" /><path d="M-34,0 C-22,-24 18,-24 34,0 C18,22 -22,22 -34,0 Z" fill="#ff9a3f" /><path d="M-8,-17 Q4,-34 16,-17 Z" fill="#e8772e" /><path d="M-28,8 C-12,20 16,18 32,3 C18,22 -18,22 -28,8 Z" fill="#c95f1f" opacity={0.6} /><circle cx={21} cy={-5} r={4.4} fill="#fff" /><circle cx={22} cy={-5} r={2.4} fill="#1a1a1a" />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#cfe9f5" strokeWidth={5} opacity={0.75} />
      <path d={`M${x - r * 0.78},${y - r * 0.28} A${r * 0.84},${r * 0.84} 0 0 1 ${x - r * 0.3},${y - r * 0.74}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.5} />
      <path d={`M${x + r * 0.62},${y + r * 0.5} A${r * 0.82},${r * 0.82} 0 0 0 ${x + r * 0.8},${y + r * 0.1}`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.3} />
      <ellipse cx={x} cy={y - r * 0.93} rx={r * 0.46} ry={r * 0.085} fill={C.bg} stroke="#cfe9f5" strokeWidth={6} opacity={0.95} />
    </g>
  );
};
void Fig; void Clown; void rgba;

// ---------------------------------------------------------------- the big top (S3-3, S7-1, S7-2, S7-3)
/** A circus tent. (x, y) is the middle of its base. open: 0 flaps shut .. 1 tied back. lace: 1 laced shut .. 0 gone.
    sign: the name board over the door. inside: what stands in the doorway, drawn behind the flaps. */
export const Tent: React.FC<{x: number; y: number; w?: number; h?: number; s?: number; c1?: string; c2?: string; open?: number; lace?: number; lit?: number; dw?: number; dh?: number; sign?: string; signS?: number; o?: number; inside?: React.ReactNode; id: string}> =
  ({x, y, w = 820, h = 640, s = 1, c1 = W.red, c2 = W.cream, open = 0, lace = 0, lit = 0, dw = 500, dh = 290, sign, signS = 34, o = 1, inside, id}) => {
    const ey = -h * 0.5, hw = w / 2, N = 12;
    const ex = (i: number) => -hw + (w * i) / N, bx = (i: number) => (-hw + (w * i) / N) * 0.93, tx = (i: number) => (-hw + (w * i) / N) * 0.95;
    const roof = (i: number) => `${ex(i) * 0.34},${lerp(-h, ey, 0.62)}`;
    const fw = (dw / 2) * (1 - 0.86 * open), flap = (q: number) => `M${q * dw / 2},${-dh} L${q * (dw / 2 - fw)},${-dh} Q${q * (dw / 2 - fw * (1 - 0.1 * open))},${-dh * 0.5} ${q * (dw / 2 - fw * (1 - 0.35 * open))},${open > 0.02 ? -dh * (0.36) : -dh * 0.36} L${q * (dw / 2 - fw * (1 - 0.25 * open))},0 L${q * dw / 2},0 Z`;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        <ellipse cx={0} cy={6} rx={hw * 1.05} ry={20} fill="#000" opacity={0.35} />
        {/* guy ropes */}
        {[-1, 1].map(q => <g key={q}><path d={`M${q * hw},${ey} L${q * (hw + 62)},2`} stroke="#b9a67c" strokeWidth={4} /><path d={`M${q * (hw + 56)},-16 L${q * (hw + 68)},8`} stroke={W.wood} strokeWidth={8} strokeLinecap="round" /></g>)}
        {/* wall */}
        {Array.from({length: N}, (_, i) => <path key={i} d={`M${tx(i)},${ey} L${tx(i + 1) + 0.6},${ey} L${bx(i + 1) + 0.6},0 L${bx(i)},0 Z`} fill={i % 2 ? c2 : c1} />)}
        <path d={`M${tx(0)},${ey} L${tx(N)},${ey} L${bx(N)},0 L${bx(0)},0 Z`} fill="url(#gShadeD)" />
        <path d={`M${tx(7)},${ey} L${tx(N)},${ey} L${bx(N)},0 L${bx(7)},0 Z`} fill="#000" opacity={0.16} />
        {/* doorway */}
        <clipPath id={`door${id}`}><rect x={-dw / 2} y={-dh} width={dw} height={dh} /></clipPath>
        <rect x={-dw / 2 - 8} y={-dh - 8} width={dw + 16} height={dh + 8} fill={W.goldD} />
        <rect x={-dw / 2} y={-dh} width={dw} height={dh} fill="#181310" /><rect x={-dw / 2} y={-dh} width={dw} height={dh} fill="url(#gDoorLit)" opacity={lit} />
        {lit > 0 ? <ellipse cx={0} cy={-dh} rx={dw * 0.6} ry={dh * 0.9} fill="url(#gLamp)" opacity={0.45 * lit} clipPath={`url(#door${id})`} /> : null}
        <g clipPath={`url(#door${id})`}>{inside}</g>
        {[-1, 1].map(q => <g key={q}><path d={flap(q)} fill={c2} /><path d={flap(q)} fill="url(#gShadeD)" />
          {open > 0.3 ? <path d={`M${q * (dw / 2 - 2)},${-dh * 0.38} L${q * (dw / 2 - fw * 0.72)},${-dh * 0.35}`} stroke={W.gold} strokeWidth={9} strokeLinecap="round" opacity={Math.min(1, (open - 0.3) * 3)} /> : null}
          {open < 0.5 ? [0.28, 0.6].map(k => <path key={k} d={`M${q * (dw / 2) * k},${-dh} Q${q * (dw / 2) * (k + 0.05)},${-dh / 2} ${q * (dw / 2) * k},0`} fill="none" stroke="#000" strokeOpacity={0.12 * (1 - 2 * open)} strokeWidth={7} />) : null}</g>)}
        {open < 0.05 ? <line x1={0} y1={-dh} x2={0} y2={0} stroke="#000" strokeOpacity={0.4} strokeWidth={4} /> : null}
        {lace > 0 ? (() => {
          const n = 6, st = (dh - 60) / n, pts: string[] = [];
          for (let i = 0; i < n; i++) pts.push(`M-17,${-dh + 30 + i * st} L17,${-dh + 30 + (i + 1) * st} M17,${-dh + 30 + i * st} L-17,${-dh + 30 + (i + 1) * st}`);
          return <g fill="none" stroke={W.redD} strokeWidth={6} strokeLinecap="round">
            {pts.map((d, i) => <path key={i} d={d} opacity={lace * n > i ? 1 : 0} />)}
            {Array.from({length: n + 1}, (_, i) => [-17, 17].map(a => <circle key={`${i}${a}`} cx={a} cy={-dh + 30 + i * st} r={5} fill={W.goldD} stroke="none" />))}
            <g opacity={lace > 0.95 ? 1 : 0}><path d="M0,-28 C-34,-58 -52,-30 0,-28 C34,-58 52,-30 0,-28 M0,-28 L-18,-4 M0,-28 L18,-4" /></g>
          </g>;
        })() : null}
        {/* roof */}
        {Array.from({length: N}, (_, i) => <path key={i} d={`M0,${-h} Q${roof(i)} ${ex(i)},${ey} L${ex(i + 1) + 0.6},${ey} Q${roof(i + 1)} 0,${-h} Z`} fill={i % 2 ? c2 : c1} />)}
        <path d={`M0,${-h} Q${roof(7)} ${ex(7)},${ey} L${ex(N)},${ey} Q${roof(N)} 0,${-h} Z`} fill="#000" opacity={0.18} />
        {Array.from({length: N}, (_, i) => <g key={i}><path d={`M${ex(i)},${ey - 2} L${ex(i + 1)},${ey - 2} A${w / N / 2},${w / N / 2.1} 0 0 1 ${ex(i)},${ey - 2} Z`} fill={i % 2 ? c1 : c2} /><circle cx={(ex(i) + ex(i + 1)) / 2} cy={ey + w / N / 2.2} r={5} fill={W.gold} /></g>)}
        <rect x={-hw} y={ey - 7} width={w} height={9} rx={4} fill={W.gold} />
        {/* king pole and pennant */}
        <line x1={0} y1={-h + 4} x2={0} y2={-h - 62} stroke={W.goldD} strokeWidth={7} /><path d={`M3,${-h - 62} L64,${-h - 46} L3,${-h - 30} Z`} fill={W.gold} /><circle cx={0} cy={-h - 64} r={7} fill={W.gold} />
        {sign ? <Board x={0} y={ey - 46} w={sign.length * signS * 0.6 + 46} h={signS * 1.7} t={sign} s={signS} bg={W.navyD} fg={W.cream} rim={W.gold} /> : null}
      </g>
    );
  };

// ---------------------------------------------------------------- S2-1 a sash on the torso (figure units)
export const Sash: React.FC<{t: string; c?: string; p: number}> = ({t, c = W.gold, p}) => p <= 0 ? null : (
  <g transform={`translate(0,${(1 - p) * -150})`} opacity={Math.min(1, p * 3)}>
    <g transform="translate(0,-42) rotate(34)">
      <rect x={-41} y={-9.5} width={82} height={21} rx={2} fill={shade(c, -0.45)} /><rect x={-41} y={-11} width={82} height={20} rx={2} fill={c} /><rect x={-41} y={-9} width={82} height={2} fill="#fff" opacity={0.5} /><rect x={-41} y={5.5} width={82} height={2} fill="#fff" opacity={0.35} />
      <Txt x={0} y={3.6} s={13} m c={W.ink}>{t}</Txt>
    </g>
    <g transform="translate(34,-19)"><path d="M0,0 L-5,20 L3,17 L8,22 L7,0 Z" fill={shade(c, -0.2)} /><circle cx={1} cy={0} r={6} fill={c} /></g>
  </g>
);

// ---------------------------------------------------------------- S2-2 the aerial silk
export const Silk: React.FC<{w: number; h: number; lines: string[]; s: number; y0: number; lh: number}> = ({w, h, lines, s, y0, lh}) => (
  <g>
    <defs>
      <linearGradient id="silk" x1="0" x2="1">{[0, 0.08, 0.16, 0.3, 0.42, 0.55, 0.68, 0.8, 0.9, 1].map((o, i) => <stop key={i} offset={o} stopColor={i % 2 ? '#f6e9cb' : '#d8c398'} />)}</linearGradient>
      <linearGradient id="silkR" x1="0" x2="1"><stop offset="0" stopColor="#8e2c28" /><stop offset="0.5" stopColor="#d9564b" /><stop offset="1" stopColor="#7c2622" /></linearGradient>
    </defs>
    <path d={`M${w * 0.3},0 C${w * 0.28},${y0 * 0.45} ${w * 0.02},${y0 * 0.4} ${w * 0.04},${y0 * 0.82} C${w * 0.0},${h * 0.5} ${w * 0.06},${h * 0.75} ${w * 0.03},${h - 4} L${w * 0.28},${h - 46} L${w * 0.5},${h - 6} L${w * 0.72},${h - 46} L${w * 0.97},${h - 4} C${w * 0.94},${h * 0.75} ${w},${h * 0.5} ${w * 0.96},${y0 * 0.82} C${w * 0.98},${y0 * 0.4} ${w * 0.72},${y0 * 0.45} ${w * 0.7},0 Z`} fill="url(#silk)" />
    {[[0.03, 0.085], [0.915, 0.97]].map(([a, b], i) => <path key={i} d={`M${w * (i ? 0.66 : 0.31)},0 C${w * (i ? 0.68 : 0.3)},${y0 * 0.5} ${w * a},${y0 * 0.45} ${w * a + 5},${y0 * 0.85} C${w * a},${h * 0.5} ${w * a + 7},${h * 0.75} ${w * a + 4},${h - 12} L${w * b},${h - 22} C${w * b + 4},${h * 0.75} ${w * b - 5},${h * 0.5} ${w * b},${y0 * 0.85} C${w * b},${y0 * 0.45} ${w * (i ? 0.7 : 0.35)},${y0 * 0.5} ${w * (i ? 0.69 : 0.34)},0 Z`} fill="url(#silkR)" />)}
    {[0.2, 0.38, 0.6, 0.79].map((k, i) => <path key={i} d={`M${w * (0.42 + (k - 0.5) * 0.3)},0 C${w * (0.45 + (k - 0.5) * 0.3)},${y0 * 0.5} ${w * k},${y0 * 0.4} ${w * k},${y0 * 0.9}`} stroke="#8d7650" strokeOpacity={0.45} strokeWidth={5} fill="none" />)}
    {lines.map((l, i) => <Txt key={i} x={w * 0.11} y={y0 + i * lh} s={s} m a="start" w={600} c="#2a2620">{l}</Txt>)}
  </g>
);

// ---------------------------------------------------------------- S3-1 the giant clown shoe
/** Heel at (x, y); rot tips it about its ankle. */
export const ClownShoe: React.FC<{x: number; y: number; s?: number; rot?: number; t?: string}> = ({x, y, s = 1, rot = 0, t = 'main'}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot} 110 -210)`}>
    <path d="M0,-34 C-8,-120 10,-200 6,-300 L206,-300 C206,-244 226,-214 286,-200 C330,-236 470,-250 520,-160 C548,-104 540,-60 524,-34 Z" fill="url(#gRed)" />
    <path d="M286,-200 C330,-236 470,-250 520,-160 C548,-104 540,-60 524,-34 L350,-34 C366,-110 340,-170 286,-200 Z" fill={W.gold} /><path d="M430,-227 C470,-222 505,-192 520,-160 C548,-104 540,-60 524,-34 L470,-34 C500,-110 480,-190 430,-227 Z" fill="#000" opacity={0.18} />
    <ellipse cx={418} cy={-188} rx={48} ry={16} fill="#fff" opacity={0.32} transform="rotate(-8 418 -188)" />
    <path d="M-6,-40 L532,-40 C552,-40 552,0 528,0 L4,0 C-18,0 -20,-40 -6,-40 Z" fill={W.cream} /><path d="M-10,-16 L542,-16 C540,-6 536,0 528,0 L4,0 C-4,0 -10,-6 -10,-16 Z" fill="#000" opacity={0.2} />
    {/* cuff and its dark opening */}
    <ellipse cx={106} cy={-302} rx={112} ry={26} fill={W.cream} /><ellipse cx={106} cy={-306} rx={92} ry={17} fill="#17120f" />
    <path d="M-6,-302 A112,26 0 0 0 218,-302 L214,-262 Q106,-232 0,-262 Z" fill={W.cream} /><path d="M120,-277 A112,26 0 0 0 218,-302 L214,-262 Q170,-246 122,-246 Z" fill="#000" opacity={0.15} />
    {[[214, -236], [240, -208], [272, -196]].map(([a, b], i) => <g key={i}><path d={`M${a - 34},${b - 20} L${a + 8},${b + 16}`} stroke={W.white} strokeWidth={9} strokeLinecap="round" /></g>)}
    <circle cx={60} cy={-120} r={18} fill={W.gold} /><circle cx={120} cy={-170} r={18} fill={W.teal} /><circle cx={40} cy={-200} r={14} fill={W.cream} /><circle cx={250} cy={-130} r={20} fill={W.teal} /><circle cx={190} cy={-80} r={15} fill={W.gold} />
    <Board x={142} y={-120} w={120} h={50} t={t} s={32} />
  </g>
);
/** A lace that loops round a box (x, y, w, h) and ties in a bow on top. p: 0..1. */
export const Lace: React.FC<{x: number; y: number; w: number; h: number; p: number; c?: string}> = ({x, y, w, h, p, c = W.white}) => {
  if (p <= 0) return null;
  const r = 24, L = 2 * (w + h), k = Math.min(1, p / 0.65), b = Math.max(0, (p - 0.65) / 0.35), cx = x + w / 2;
  const d = `M${cx},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} L${x + r},${y + h} Q${x},${y + h} ${x},${y + h - r} L${x},${y + r} Q${x},${y} ${x + r},${y} Z`;
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={shade(c, -0.45)} strokeWidth={15} strokeDasharray={`${L * k} ${L}`} /><path d={d} stroke={c} strokeWidth={10} strokeDasharray={`${L * k} ${L}`} />
    {b > 0 ? <g transform={`translate(${cx},${y}) scale(${b})`}>{[shade(c, -0.45), c].map((col, i) => <path key={i} d="M0,0 C-40,-62 -104,-34 0,0 C40,-62 104,-34 0,0 M0,0 C-14,10 -30,12 -42,30 M0,0 C14,10 30,12 42,30" stroke={col} strokeWidth={i ? 10 : 15} />)}<circle r={11} fill={c} /></g> : null}
  </g>;
};

// ---------------------------------------------------------------- S3-2 custard pies and the tray
export const Pie: React.FC<{x: number; y: number; s?: number; l1: string; l2: string; rot?: number}> = ({x, y, s = 1, l1, l2, rot = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    <ellipse cx={0} cy={4} rx={180} ry={14} fill="#000" opacity={0.35} />
    <path d="M-158,-92 C-150,-128 -110,-128 -104,-146 C-88,-180 -52,-170 -34,-188 C-16,-212 10,-230 22,-206 C34,-188 66,-188 84,-162 C96,-140 148,-130 158,-92 Z" fill="#fbf1d2" />
    <path d="M22,-206 C34,-188 66,-188 84,-162 C96,-140 148,-130 158,-92 L60,-92 C84,-130 62,-176 22,-206 Z" fill="#d9c48c" opacity={0.45} />
    <path d="M-104,-146 C-60,-132 -10,-140 24,-156 M-128,-116 C-70,-100 20,-104 96,-126" stroke="#d9c48c" strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={10} cy={-212} r={15} fill={W.red} /><circle cx={5} cy={-217} r={4} fill="#fff" opacity={0.8} />
    {Array.from({length: 13}, (_, i) => <ellipse key={i} cx={-168 + i * 28} cy={-90} rx={18} ry={13} fill={i % 2 ? '#c98d44' : '#dba25a'} />)}
    <path d="M-172,-82 L172,-82 L146,0 L-146,0 Z" fill="url(#gMetal)" /><path d="M-172,-82 L172,-82 L170,-74 L-170,-74 Z" fill="#000" opacity={0.25} />
    <Txt x={0} y={-46} s={22} c={W.ink}>{l1}</Txt><Txt x={0} y={-19} s={22} c={W.ink}>{l2}</Txt>
  </g>
);
/** The tray where all the errors end up. (x, y): the middle of its underside. */
export const Tray: React.FC<{x: number; y: number; w?: number; t?: string; o?: number}> = ({x, y, w = 640, t = 'errors, for users', o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={w * 0.46} ry={9} fill="#000" opacity={0.35} />
    {[-1, 1].map(q => <path key={q} d={`M${q * (w / 2 - 18)},-44 C${q * (w / 2 + 34)},-66 ${q * (w / 2 + 34)},-20 ${q * (w / 2 - 22)},-26`} fill="none" stroke="url(#gGold)" strokeWidth={11} />)}
    <path d={`M${-w / 2},-52 L${w / 2},-52 L${w / 2 - 36},0 L${-w / 2 + 36},0 Z`} fill="url(#gMetal)" /><path d={`M${-w / 2},-52 L${w / 2},-52 L${w / 2 - 4},-45 L${-w / 2 + 4},-45 Z`} fill="#f2f5f9" />
    <path d={`M${w * 0.1},-45 L${w / 2 - 4},-45 L${w / 2 - 36},0 L${w * 0.1},0 Z`} fill="#000" opacity={0.18} />
    <Txt x={0} y={-12} s={28} c={W.ink}>{t}</Txt>
  </g>
);
