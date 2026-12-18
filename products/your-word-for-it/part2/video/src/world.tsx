// Say Which One's world: a picture framer's workshop. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';
import {gen, R as RR} from './gallery';

export const mono = monoStack(MONO);
// fixed colours (outline, notation): Pilot blue, Wizard violet, Human gold; Dog teal, Animal orange; Millimeters blue, Meters orange
export const PILOT = C.blue, WIZARD = C.violet, HUMAN = C.gold, DOG = C.teal, ANIMAL = C.orange, MM = C.blue, MET = C.orange;
export const PAPER = '#f2e9d5', PAPER2 = '#e2d6bb', INK = '#2b2723', INK2 = '#7b705c', MOUNT = '#efe6d0', BEVEL = '#fbf7ec';
export const WOOD = '#6e4a2e', WOOD2 = '#8a6040', WOODD = '#4a301d', BRASS = '#d8a94c', STEEL = '#c9ced8', WALNUT = '#5b3a22', GILT = '#c99a3e';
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
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML), optionally centred on x. */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 700, bg, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...(bg ? {background: rgba(C.bg, 0.86), border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px'} : {}), ...style}}>{paintRust(t)}</div>
);

// ---------------------------------------------------------------------------------------- the bench
/** The workbench top: planks of oak with grain, a worn front edge, a cutting mat in one corner. (x, y) top left. */
export const Bench: React.FC<{x?: number; y?: number; w?: number; h?: number; light?: number; mat?: boolean; o?: number}> = ({x = -40, y = 180, w = 2000, h = 940, light = 1, mat = false, o = 1}) => {
  const id = useUid();
  const L = (c: string) => mix('#0b0908', c, light);
  const planks = Math.ceil(h / 118);
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={id + 'p'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={L('#7a5434')} /><stop offset="1" stopColor={L('#5e3f26')} /></linearGradient>
        <radialGradient id={id + 'l'} cx="0.5" cy="0.35" r="0.75"><stop offset="0" stopColor="#ffe2b0" stopOpacity={0.18 * light} /><stop offset="1" stopColor="#000" stopOpacity={0.3} /></radialGradient>
        <clipPath id={id + 'c'}><rect x={x} y={y} width={w} height={h} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        {Array.from({length: planks}, (_, i) => {
          const py = y + i * 118, tone = rnd('pl' + i);
          return (
            <g key={i}>
              <rect x={x} y={py} width={w} height={118} fill={`url(#${id}p)`} />
              <rect x={x} y={py} width={w} height={118} fill={tone > 0.5 ? '#fff' : '#000'} opacity={0.035 + 0.03 * tone} />
              {Array.from({length: 7}, (_, k) => {
                const gy = py + 12 + k * 15 + rnd(`g${i}${k}`) * 6, a = 3 + rnd(`ga${i}${k}`) * 5, ph = rnd(`gp${i}${k}`) * 900;
                return <path key={k} d={`M${x},${gy} ${Array.from({length: 9}, (_, j) => `Q${x + j * w / 8 + w / 16 + ph % 120},${gy + (j % 2 ? a : -a)} ${x + (j + 1) * w / 8},${gy}`).join(' ')}`} fill="none" stroke={L('#3c2716')} strokeOpacity={0.35} strokeWidth={1.6} />;
              })}
              {rnd('kn' + i) > 0.55 ? <ellipse cx={x + 200 + rnd('kx' + i) * (w - 400)} cy={py + 60} rx={18} ry={9} fill={L('#3a2414')} opacity={0.55} /> : null}
              <rect x={x} y={py + 114} width={w} height={4} fill="#000" opacity={0.45} />
              <rect x={x} y={py} width={w} height={2} fill="#fff" opacity={0.08} />
            </g>
          );
        })}
        {mat ? <g><rect x={x + w - 520} y={y + h - 330} width={600} height={400} rx={10} fill={L('#2d4a3c')} />{Array.from({length: 12}, (_, i) => <line key={i} x1={x + w - 520 + i * 50} x2={x + w - 520 + i * 50} y1={y + h - 330} y2={y + h + 70} stroke="#8fc0a8" strokeOpacity={0.25} strokeWidth={1.5} />)}{Array.from({length: 8}, (_, i) => <line key={i} x1={x + w - 520} x2={x + w + 80} y1={y + h - 330 + i * 50} y2={y + h - 330 + i * 50} stroke="#8fc0a8" strokeOpacity={0.25} strokeWidth={1.5} />)}</g> : null}
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id}l)`} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- mounts and frames
/** A mount board with a bevelled window. (x, y, w, h) outer; win = [wx, wy, ww, wh] window, relative to the board. */
export const Mount: React.FC<{x: number; y: number; w: number; h: number; win?: [number, number, number, number]; c?: string; bev?: number; shadow?: boolean; o?: number; back?: string; children?: React.ReactNode}> = ({x, y, w, h, win, c = MOUNT, bev = 9, shadow = true, o = 1, back = '#3a3226', children}) => {
  const W = win ?? [w * 0.18, h * 0.18, w * 0.64, h * 0.64];
  const [wx, wy, ww, wh] = W;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {shadow ? <rect x={10} y={14} width={w} height={h} rx={3} fill="#000" opacity={0.4} /> : null}
      <path d={`M0,0 H${w} V${h} H0 Z M${wx},${wy} V${wy + wh} H${wx + ww} V${wy} Z`} fill={c} fillRule="evenodd" />
      <rect x={wx} y={wy} width={ww} height={wh} fill={back} />
      {children}
      {/* the bevel: light on the top and left inner edges, shade on the others */}
      <path d={`M${wx - bev},${wy - bev} H${wx + ww + bev} L${wx + ww},${wy} H${wx} V${wy + wh} L${wx - bev},${wy + wh + bev} Z`} fill={BEVEL} />
      <path d={`M${wx + ww + bev},${wy - bev} V${wy + wh + bev} H${wx - bev} L${wx},${wy + wh} H${wx + ww} V${wy} Z`} fill={mix(c, '#8a7c62', 0.55)} />
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={mix(c, '#000000', 0.25)} strokeWidth={2} />
    </g>
  );
};
/** A moulded frame, four mitred sides. t is the moulding width. squared 0..1 closes the corners (at 0 the sides stand a little apart). */
export const Frame: React.FC<{x: number; y: number; w: number; h: number; t?: number; c?: string; apart?: number; o?: number; shadow?: boolean}> = ({x, y, w, h, t = 34, c = WALNUT, apart = 0, o = 1, shadow = true}) => {
  const id = useUid();
  const a = apart;
  const side = (d: string, k: number, dx: number, dy: number) => <g key={k} transform={`translate(${dx * a},${dy * a})`}><path d={d} fill={`url(#${id}${k % 2})`} /><path d={d} fill="none" stroke={dk(c, 0.45)} strokeWidth={1.5} /></g>;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs>
        <linearGradient id={id + '0'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={lt(c, 0.25)} /><stop offset="0.45" stopColor={c} /><stop offset="1" stopColor={dk(c, 0.35)} /></linearGradient>
        <linearGradient id={id + '1'} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={lt(c, 0.18)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={dk(c, 0.3)} /></linearGradient>
      </defs>
      {shadow ? <path d={`M12,16 h${w} v${h} h${-w} Z M${12 + t},${16 + t} v${h - 2 * t} h${w - 2 * t} v${-(h - 2 * t)} Z`} fill="#000" opacity={0.42} fillRule="evenodd" /> : null}
      {side(`M0,0 H${w} L${w - t},${t} H${t} Z`, 0, 0, -1)}
      {side(`M${w},0 V${h} L${w - t},${h - t} V${t} Z`, 1, 1, 0)}
      {side(`M${w},${h} H0 L${t},${h - t} H${w - t} Z`, 2, 0, 1)}
      {side(`M0,${h} V0 L${t},${t} V${h - t} Z`, 3, -1, 0)}
      <path d={`M${t * 0.35},${t * 0.35} H${w - t * 0.35}`} stroke="#fff" strokeOpacity={0.22} strokeWidth={2} transform={`translate(0,${-a})`} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the order ticket (recurring)
/** The framer's job ticket: two boxes, *type* and *as trait*. Values are written on with p 0..1 (left to right). */
export const Ticket: React.FC<{x: number; y: number; s?: number; type?: string; trait?: string; tP?: number; rP?: number; tC?: string; rC?: string; cross?: number; no?: string; o?: number; rot?: number; lit?: number; hole?: boolean}> =
  ({x, y, s = 1, type, trait, tP = 1, rP = 1, tC = C.teal, rC = C.orange, cross = 0, no = '27', o = 1, rot = 0, lit = 0, hole = true}) => {
  const id = useUid();
  const W = 420, H = 210;
  const box = (bx: number, label: string, val: string | undefined, p: number, col: string, k: string) => {
    const full = val !== undefined && p > 0;
    return (
      <g>
        <Tx x={bx + 6} y={92} s={22} c={INK2} a="start" w={700} ls={1.5}>{label}</Tx>
        <rect x={bx} y={104} width={180} height={78} rx={6} fill={full ? '#fffaf0' : '#f7efdc'} stroke={full ? dk(col, 0.25) : INK2} strokeWidth={full ? 3.5 : 2.5} strokeDasharray={full ? undefined : '9 7'} />
        {val !== undefined ? <g><clipPath id={id + k}><rect x={bx} y={104} width={180 * cl01(p)} height={78} /></clipPath>
          <text x={bx + 90} y={155} fontFamily={mono} fontSize={Math.min(34, 160 / (val.length * 0.6))} fontWeight={700} fill={dk(col, 0.28)} textAnchor="middle" clipPath={`url(#${id + k})`}>{val}</text></g> : null}
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={6} y={10} width={W} height={H} rx={6} fill="#000" opacity={0.35} />
      <path d={`M0,8 ${Array.from({length: 21}, (_, i) => `L${(i + 0.5) * W / 21},${i % 2 ? 8 : 0} L${(i + 1) * W / 21},${i % 2 ? 0 : 8}`).join(' ')} V${H} H0 Z`} fill={PAPER} />
      <rect x={0} y={34} width={W} height={3} fill={C.red} opacity={0.75} />
      <Tx x={hole ? 54 : 18} y={28} s={20} c={INK2} a="start" w={800} ls={3}>JOB TICKET</Tx>
      <Tx x={W - 16} y={28} s={20} c={INK2} a="end" w={600} i>No. {no}</Tx>
      {hole ? <g><circle cx={30} cy={21} r={10} fill={BRASS} /><circle cx={30} cy={21} r={5} fill="#3a3024" /></g> : null}
      {box(18, 'type', type, tP, tC, 't')}
      {box(222, 'as trait', trait, rP, rC, 'r')}
      {cross > 0 ? <path d={`M228,${172} L${228 + 168 * cl01(cross)},${114 + (1 - cl01(cross)) * 58}`} stroke={C.red} strokeWidth={6} strokeLinecap="round" /> : null}
      {lit > 0 ? <rect x={-4} y={-4} width={W + 8} height={H + 8} rx={9} fill="none" stroke={C.gold} strokeWidth={5} opacity={lit} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- hats
/** A captain's cap, centred on its band at (0,0), about 150 wide. */
export const Cap: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-78,-14 C-92,-52 -40,-74 6,-72 C58,-70 96,-52 80,-14 Z" fill="#f4f1ea" />
    <path d="M-78,-14 C-92,-52 -40,-74 6,-72 C20,-71 30,-69 40,-66 C10,-62 -40,-50 -60,-14 Z" fill="#fff" opacity={0.7} />
    <path d="M-70,-14 H70 V10 H-70 Z" fill="#1f2a44" />
    <path d="M-70,-6 H70" stroke={BRASS} strokeWidth={4} />
    <path d="M-72,10 C-40,34 40,34 76,10 C40,22 -40,22 -72,10 Z" fill="#0f1420" />
    <path d="M-64,14 C-30,28 30,28 66,14" stroke="#3b4a6e" strokeWidth={2.5} fill="none" />
    <g transform="translate(0,-34)"><ellipse rx={15} ry={12} fill={BRASS} /><path d="M-22,-2 q10,-6 16,2 M22,-2 q-10,-6 -16,2" stroke={BRASS} strokeWidth={4} fill="none" /><circle r={5} fill="#7a5a1c" /></g>
  </g>
);
/** A wizard's pointed hat, brim centre at (0,0), about 170 wide and 200 tall. */
export const WizHat: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; c?: string}> = ({x, y, s = 1, rot = 0, o = 1, c = '#6e56c8'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={88} ry={20} fill={dk(c, 0.35)} />
    <path d="M-56,0 C-40,-60 -14,-130 10,-178 C22,-196 46,-200 58,-186 C40,-186 30,-176 26,-160 C30,-110 44,-50 56,0 Z" fill={c} />
    <path d="M-56,0 C-40,-60 -14,-130 10,-178 C2,-150 -14,-80 -22,0 Z" fill={lt(c, 0.18)} />
    <path d="M-52,-14 C-20,-4 24,-4 54,-14 L56,0 C24,8 -24,8 -56,0 Z" fill={BRASS} />
    {[[-12, -64, 9], [18, -108, 7], [4, -30, 6]].map(([sx, sy, r], i) => <path key={i} d={`M${sx},${sy - r} L${sx + r * 0.3},${sy - r * 0.3} L${sx + r},${sy} L${sx + r * 0.3},${sy + r * 0.3} L${sx},${sy + r} L${sx - r * 0.3},${sy + r * 0.3} L${sx - r},${sy} L${sx - r * 0.3},${sy - r * 0.3} Z`} fill="#ffe7a0" />)}
    <path d="M30,-140 a12,12 0 1 0 6,14 a9,9 0 1 1 -6,-14 Z" fill="#ffe7a0" />
  </g>
);
/** A wooden peg, knob at (x, y), sticking out of a board. */
export const Peg: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={20} ry={10} fill="#000" opacity={0.35} />
    <rect x={-8} y={-2} width={16} height={26} rx={5} fill={WOODD} />
    <circle cx={0} cy={0} r={14} fill={WOOD2} /><circle cx={-4} cy={-4} r={5} fill="#c79a6a" opacity={0.7} />
  </g>
);

// ---------------------------------------------------------------------------------------- the shelter's papers
/** A kennel card on a string, top centre at (x, y): 300 x 200. */
export const Kennel: React.FC<{x: number; y: number; name?: string; p?: number; lit?: number; o?: number}> = ({x, y, name = 'Spot', p = 1, lit = 0, o = 1}) => {
  const id = useUid();
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <path d="M0,-40 L-128,30 M0,-40 L128,30" stroke="#b9a47a" strokeWidth={3} />
      <circle cx={0} cy={-42} r={8} fill={STEEL} />
      {lit > 0 ? <rect x={-162} y={2} width={324} height={224} rx={14} fill="none" stroke={DOG} strokeWidth={6} opacity={lit} /> : null}
      <rect x={-144} y={18} width={300} height={200} rx={8} fill="#000" opacity={0.3} />
      <rect x={-150} y={12} width={300} height={200} rx={8} fill="#cfe6df" />
      <rect x={-150} y={12} width={300} height={46} rx={8} fill={dk(DOG, 0.2)} /><rect x={-150} y={44} width={300} height={14} fill={dk(DOG, 0.2)} />
      <Tx x={0} y={44} s={24} c="#f4fbf8" w={800} ls={4}>KENNEL</Tx>
      <circle cx={-128} cy={34} r={7} fill="#cfe6df" /><circle cx={128} cy={34} r={7} fill="#cfe6df" />
      <Tx x={-128} y={110} s={24} c={INK2} a="start" w={700}>Name:</Tx>
      <line x1={-46} x2={130} y1={118} y2={118} stroke={INK2} strokeWidth={2} />
      <clipPath id={id}><rect x={-50} y={60} width={190 * cl01(p)} height={80} /></clipPath>
      <text x={-36} y={110} fontFamily="Snell Roundhand, Apple Chancery, cursive" fontSize={46} fontWeight={700} fill="#1d3f8a" clipPath={`url(#${id})`}>{name}</text>
      <Tx x={-128} y={172} s={22} c={INK2} a="start" w={600}>Breed: dog</Tx>
      <Tx x={-128} y={200} s={20} c={INK2} a="start" w={500} i>animal shelter</Tx>
    </g>
  );
};
/** A printed breed sheet, top left at (x, y): 300 x 250, headed with a trait-coloured band. */
export const BreedSheet: React.FC<{x: number; y: number; kind: string; young: string; head?: string; hc?: string; under?: number; lit?: number; o?: number; w?: number; dim?: number}> = ({x, y, kind, young, head = 'Animal', hc = ANIMAL, under = 0, lit = 0, o = 1, w = 300, dim = 0}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={6} y={8} width={w} height={250} rx={4} fill="#000" opacity={0.32} />
    <rect x={0} y={0} width={w} height={250} rx={4} fill={mix('#f7f3ea', '#8d8676', dim)} />
    <rect x={0} y={0} width={w} height={52} rx={4} fill={mix(hc, '#7d776a', dim)} /><rect x={0} y={40} width={w} height={12} fill={mix(hc, '#7d776a', dim)} />
    <text x={18} y={36} fontFamily={mono} fontSize={28} fontWeight={700} fill="#fff8ee">{head}</text>
    <Tx x={w - 16} y={34} s={20} c="#fff8ee" a="end" w={600}>breed sheet</Tx>
    <Tx x={18} y={96} s={22} c={INK2} a="start" w={700}>kind</Tx><text x={110} y={96} fontFamily={mono} fontSize={28} fontWeight={700} fill={dk(DOG, 0.35)}>{kind}</text>
    {[124, 140].map(ly => <line key={ly} x1={18} x2={w - 18} y1={ly} y2={ly} stroke="#cfc6b2" strokeWidth={2} />)}
    <Tx x={18} y={196} s={22} c={INK2} a="start" w={700}>young:</Tx>
    <text x={110} y={196} fontFamily={mono} fontSize={30} fontWeight={700} fill={INK}>{young}</text>
    {under > 0 ? <path d={`M106,${208} L${106 + (young.length * 18 + 10) * cl01(under)},${206}`} stroke={C.red} strokeWidth={5} strokeLinecap="round" /> : null}
    {lit > 0 ? <rect x={-6} y={-6} width={w + 12} height={262} rx={8} fill="none" stroke={C.gold} strokeWidth={5} opacity={lit} /> : null}
  </g>
);
/** Where a breed sheet's *young* value sits, for pointers and the arm. */
export const youngAt = (x: number, y: number) => [x + 150, y + 186] as const;

// ---------------------------------------------------------------------------------------- crates
/** A wooden crate seen from the front, top left (x, y). */
export const Crate: React.FC<{x: number; y: number; w: number; h: number; label: string; lc?: string; o?: number; c?: string; lit?: number}> = ({x, y, w, h, label, lc = C.text, o = 1, c = '#7b5a3a', lit = 0}) => {
  const slats = Math.max(3, Math.round(h / 62));
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <rect x={10} y={14} width={w} height={h} rx={6} fill="#000" opacity={0.4} />
      <rect x={0} y={0} width={w} height={h} rx={6} fill={dk(c, 0.45)} />
      {Array.from({length: slats}, (_, i) => { const sh = (h - 10) / slats; return <g key={i}><rect x={5} y={5 + i * sh} width={w - 10} height={sh - 6} rx={3} fill={i % 2 ? c : lt(c, 0.06)} />{Array.from({length: 3}, (_, k) => <path key={k} d={`M${20 + k * 7},${10 + i * sh + k * (sh - 16) / 3} q${w / 2},${(rnd(`cr${label}${i}${k}`) - 0.5) * 8} ${w - 40},0`} stroke={dk(c, 0.25)} strokeOpacity={0.45} strokeWidth={1.5} fill="none" />)}</g>; })}
      <rect x={0} y={0} width={22} height={h} fill={dk(c, 0.2)} /><rect x={w - 22} y={0} width={22} height={h} fill={dk(c, 0.2)} />
      {[[11, 14], [w - 11, 14], [11, h - 14], [w - 11, h - 14]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={4} fill="#2a1d12" />)}
      {lit > 0 ? <rect x={-6} y={-6} width={w + 12} height={h + 12} rx={10} fill="none" stroke={lc} strokeWidth={5} opacity={lit} /> : null}
      <rect x={w / 2 - 110} y={-22} width={220} height={44} rx={6} fill={PAPER} stroke={dk(PAPER, 0.3)} strokeWidth={2} />
      <text x={w / 2} y={10} fontFamily={label === 'your crate' ? FONT : mono} fontSize={28} fontWeight={800} fill={INK} textAnchor="middle">{label}</text>
    </g>
  );
};
/** A pair of scissors, pivot at (x, y), blades pointing right; open 0..1. */
export const Scissors: React.FC<{x: number; y: number; s?: number; open?: number; rot?: number; o?: number}> = ({x, y, s = 1, open = 0.5, rot = 0, o = 1}) => {
  const a = 4 + open * 22;
  const blade = (sgn: number) => (
    <g transform={`rotate(${sgn * a})`}>
      <path d={`M0,${-sgn * 2} L118,${sgn * 2} L120,${sgn * 7} L0,${sgn * 10} Z`} fill="#d9dee7" stroke="#6b7383" strokeWidth={2} />
      <path d={`M0,0 L-34,${sgn * 8}`} stroke="#c8352f" strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={-62} cy={sgn * 20} rx={28} ry={18} fill="none" stroke="#c8352f" strokeWidth={9} />
    </g>
  );
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>{blade(1)}{blade(-1)}<circle r={7} fill="#8a93a5" /><circle r={3} fill="#3a404d" /></g>;
};

// ---------------------------------------------------------------------------------------- the hand-drawn human (K04)
/** A Rough.js figure, hip centre at (x, y), about 420 tall. Arms: degrees out from hanging straight down. */
export const Sketch: React.FC<{x: number; y: number; seed: number; t?: number; aL?: number; aR?: number; o?: number}> = ({x, y, seed, t = 1, aL = 14, aR = 14, o = 1}) => {
  const base = {roughness: 1.5, bowing: 1.2, stroke: INK, strokeWidth: 4.5, seed};
  const ft = cl01(t * 1.6 - 0.6);
  const arm = (sx: number, a: number, k: number) => {
    const r = (a * Math.PI) / 180, px = sx * 54, py = -176, L = 150, wd = 15;
    const dx = sx * Math.sin(r), dy = Math.cos(r), nx = -dy, ny = dx;
    const P: [number, number][] = [[px + nx * wd, py + ny * wd], [px + dx * L + nx * wd, py + dy * L + ny * wd], [px + dx * L - nx * wd, py + dy * L - ny * wd], [px - nx * wd, py - ny * wd]];
    return <g key={k}>
      <RR d={gen.polygon(P, {...base, seed: seed + k, fill: HUMAN, fillStyle: 'hachure', hachureGap: 8, fillWeight: 2.4, hachureAngle: -40 + a})} t={t} ft={ft} />
      <RR d={gen.circle(px + dx * (L + 12), py + dy * (L + 12), 34, {...base, seed: seed + k + 2, fill: '#e9b48c', fillStyle: 'solid'})} t={t} ft={ft} />
    </g>;
  };
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {/* legs and shoes */}
      {[-1, 1].map(sx => <g key={sx}>
        <RR d={gen.polygon([[sx * 6, -36], [sx * 40, -36], [sx * 44, 128], [sx * 12, 128]], {...base, seed: seed + 10 + sx, fill: '#4a5a78', fillStyle: 'hachure', hachureGap: 7, fillWeight: 2.2})} t={t} ft={ft} />
        <RR d={gen.ellipse(sx * 34, 138, 62, 22, {...base, seed: seed + 14 + sx, fill: INK, fillStyle: 'solid'})} t={t} ft={ft} />
      </g>)}
      {/* body */}
      <RR d={gen.path('M-60,-186 Q0,-198 60,-186 L46,-30 Q0,-20 -46,-30 Z', {...base, seed: seed + 20, fill: HUMAN, fillStyle: 'cross-hatch', hachureGap: 11, fillWeight: 2})} t={t} ft={ft} />
      <RR d={gen.line(-46, -40, 46, -40, {...base, seed: seed + 21, strokeWidth: 6})} t={t} />
      {/* arms */}
      {arm(-1, aL, 30)}{arm(1, aR, 40)}
      {/* neck and head */}
      <RR d={gen.rectangle(-11, -214, 22, 26, {...base, seed: seed + 50, fill: '#e9b48c', fillStyle: 'solid'})} t={t} ft={ft} />
      <RR d={gen.circle(0, -258, 104, {...base, seed: seed + 51, fill: '#f0c39c', fillStyle: 'solid'})} t={t} ft={ft} />
      <RR d={gen.path('M-50,-268 Q-40,-318 4,-312 Q44,-310 52,-270 Q30,-292 -6,-290 Q-30,-290 -50,-268 Z', {...base, seed: seed + 52, fill: '#5b3a22', fillStyle: 'solid'})} t={t} ft={ft} />
      <RR d={gen.circle(-18, -258, 9, {...base, seed: seed + 53, fill: INK, fillStyle: 'solid'})} t={t} ft={ft} />
      <RR d={gen.circle(18, -258, 9, {...base, seed: seed + 54, fill: INK, fillStyle: 'solid'})} t={t} ft={ft} />
      <RR d={gen.arc(0, -236, 44, 26, 0.3, Math.PI - 0.3, false, {...base, seed: seed + 55, strokeWidth: 4})} t={t} />
    </g>
  );
};
