// Red First's world: a detective at work. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, useS, rnd} from './kit';
import {R, monoStack} from './palette';
import {RustCard, RustCardProps, rustGeom} from './rustkit';

export const PAPER = '#efe7d2', PAPER2 = '#d9ceb1', INK = '#2a2620', INK2 = '#6d6350', SKIN = '#cfae8c', MANILA = '#c79f62', NEON = '#ff77c8';
export const mono = monoStack(MONO);
export const NEVER = 1e6; // a frame no scene reaches: hides a RustCard line
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
/** Mix two hex colours. */
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join('');
};
const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);

/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ---------------------------------------------------------------------------------------- code helpers
/** A RustCard whose multi-line string literal is coloured as a string throughout (paintRust works line by line). */
export const TestCard: React.FC<RustCardProps & {strLines: number[]}> = ({strLines, ...p}) => {
  const S = useS();
  const L = p.code.split('\n'), g = rustGeom(0, 0, p.s ?? 30, p.title);
  const la = L.map((_, i) => strLines.includes(i) ? NEVER : p.lineAt?.[i]);
  return (
    <RustCard {...p} lineAt={la}>
      {strLines.map(i => {
        const at = p.lineAt?.[i];
        if (at !== undefined && !S.on(at)) return null;
        const q = /^(.*?")(;)$/.exec(L[i]);
        const dim = (p.dimLines ?? []).reduce((a, d) => d.lines.includes(i) ? Math.max(a, S.lin(d.at, 10)) : a, 0);
        return <div key={i} style={{position: 'absolute', left: g.colX(0), top: g.lineTop(i), lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: p.s ?? 30, whiteSpace: 'pre', color: R.str, opacity: (at === undefined ? 1 : S.sp(at)) * (1 - 0.7 * dim)}}>{q ? <>{q[1]}<span style={{color: R.punct}}>{q[2]}</span></> : L[i]}</div>;
      })}
      {p.children}
    </RustCard>
  );
};

/** A torn-free strip of paper with one line of text on it. */
export const Strip: React.FC<{x: number; y: number; w: number; h?: number; s?: number; t: React.ReactNode; rot?: number; o?: number; glow?: string; style?: React.CSSProperties}> = ({x, y, w, h = 54, s = 26, t, rot = 0, o = 1, glow, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: `linear-gradient(180deg, ${PAPER}, #e4d9be)`, boxShadow: glow ? `0 0 0 3px ${glow}, 0 10px 22px rgba(0,0,0,.45)` : '0 8px 18px rgba(0,0,0,.45)', borderRadius: 3, transform: `rotate(${rot}deg)`, opacity: o, fontFamily: mono, fontSize: s, fontWeight: 600, color: INK, lineHeight: `${h}px`, paddingLeft: 18, whiteSpace: 'pre', ...style}}>{t}</div>
);

// ---------------------------------------------------------------------------------------- the desk, from above
export const DeskTop: React.FC<{light?: number; lx?: number; ly?: number; o?: number}> = ({light = 1, lx = 960, ly = 480, o = 1}) => {
  const id = useUid();
  return (
  <svg style={{position: 'absolute', left: -60, top: -60, opacity: o}} width={2040} height={1200} viewBox="-60 -60 2040 1200">
    <defs>
      <radialGradient id={id} cx={lx} cy={ly} r={1050} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#ffd9a0" stopOpacity={0.24 * light} /><stop offset="0.55" stopColor="#ffb870" stopOpacity={0.07 * light} /><stop offset="1" stopColor="#000" stopOpacity={0.45} />
      </radialGradient>
    </defs>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#2b211a" />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={-60} y={-60 + i * 172} width={2040} height={172} fill={i % 2 ? '#2e241c' : '#281e18'} />)}
    {Array.from({length: 46}, (_, i) => {
      const y = -50 + i * 26 + 10 * rnd('g' + i), a = 3 + 9 * rnd('h' + i), x0 = 400 * rnd('i' + i);
      return <path key={i} d={`M-60,${y} C${400 + x0},${y - a} ${900 + x0},${y + a} 1980,${y + a / 2}`} stroke="#1c1511" strokeOpacity={0.55} strokeWidth={1 + 1.6 * rnd('j' + i)} fill="none" />;
    })}
    {Array.from({length: 6}, (_, i) => <line key={i} x1={-60} x2={1980} y1={112 + i * 172} y2={112 + i * 172} stroke="#140f0c" strokeWidth={3} />)}
    <rect x={-60} y={-60} width={2040} height={1200} fill={`url(#${id})`} />
  </svg>
  );
};

// ---------------------------------------------------------------------------------------- people
type Pt = [number, number];
/** Elbow or knee position for a two-bone limb. */
const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
export type Hat = 'fedora' | 'cap' | 'helmet' | 'bowler' | 'bun' | 'hair' | 'flat' | 'none';
export type FigProps = {
  x: number; y: number; s?: number; color?: string; hat?: Hat; hatColor?: string; flip?: boolean; lean?: number; o?: number;
  walk?: number;                       // walk phase in radians; undefined = standing
  hl?: Pt; hr?: Pt;                    // hand targets, in the figure's own units (feet at 0,0; 400 tall)
  apron?: boolean; tie?: string; back?: boolean; legs?: boolean; trousers?: string; children?: React.ReactNode; // children are drawn in figure units, over the body
  under?: React.ReactNode;
};
/** A person as a solid silhouette: hat, coat, hands; no face. Feet at (x, y), 400·s tall. */
export const Fig: React.FC<FigProps> = ({x, y, s = 1, color = '#5a6a86', hat = 'fedora', hatColor, flip, lean = 0, o = 1, walk, hl, hr, tie = '#8b3a3a', back, legs = true, trousers = '#23262f', children, under}) => {
  const hc = hatColor ?? dk(color, 0.3), sw = walk === undefined ? 0 : Math.sin(walk), bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 5;
  const L: Pt = hl ?? [-80 - sw * 26, -134 + Math.abs(sw) * 10], Rr: Pt = hr ?? [80 - sw * 26, -134 + Math.abs(sw) * 10];
  const sl: Pt = [-56, -268], sr: Pt = [56, -268];
  const arm = (a: Pt, h: Pt, bend: number, c: string) => {
    const e = joint(a, h, 74, 70, bend);
    const ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
    return <g>
      <path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0] - 10 * Math.cos(ang)},${h[1] - 10 * Math.sin(ang)}`} stroke={c} strokeWidth={31} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx={h[0]} cy={h[1]} r={13} fill={SKIN} />
    </g>;
  };
  const leg = (hx: number, ph: number, c: string) => {
    const a = ph * 0.42, fx = hx + Math.sin(a) * 100, fy = -10 - Math.max(0, -Math.cos((walk ?? 0)) * Math.sign(hx) * (walk === undefined ? 0 : 1)) * 9;
    return <g><path d={`M${hx},-112 L${(hx + fx) / 2 + (walk === undefined ? 0 : 5)},-60 L${fx},${fy - 6}`} stroke={c} strokeWidth={29} strokeLinejoin="round" strokeLinecap="butt" fill="none" />
      <path d={`M${fx - 17},${fy + 10} q0,-20 18,-20 q10,8 26,10 q8,2 8,10 Z`} fill="#14151a" /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={76} ry={9} fill="#000" opacity={0.3} />
      {legs ? <>{leg(22, -sw, dk(trousers, 0.25))}{leg(-22, sw, trousers)}</> : null}
      <g transform={`translate(0,${bob}) rotate(${lean},0,-100)`}>
        {under}
        {/* coat */}
        <path d="M-28,-294 C-58,-290 -70,-272 -70,-242 L-58,-188 L-74,-86 Q0,-74 74,-86 L58,-188 L70,-242 C70,-272 58,-290 28,-294 Z" fill={color} />
        <path d="M10,-294 L28,-294 C58,-290 70,-272 70,-242 L58,-188 L74,-86 Q44,-79 14,-78 Z" fill="#000" opacity={0.17} />
        {back ? null : <>
          <path d="M-18,-294 L0,-222 L18,-294 Z" fill="#e9e4d8" />
          <path d="M-6,-288 L6,-288 L8,-246 L0,-226 L-8,-246 Z" fill={tie} />
          <path d="M-30,-295 L-16,-297 L2,-218 L-26,-240 L-22,-252 L-36,-258 Z" fill={lt(color, 0.14)} />
          <path d="M30,-295 L16,-297 L-2,-218 L26,-240 L22,-252 L36,-258 Z" fill={lt(color, 0.06)} />
          <line x1={2} y1={-218} x2={4} y2={-80} stroke="#000" strokeOpacity={0.28} strokeWidth={3} />
        </>}
        <path d="M-59,-196 L59,-196 L60,-180 L-60,-180 Z" fill={dk(color, 0.38)} />
        {back ? null : <rect x={-9} y={-199} width={20} height={22} rx={3} fill="none" stroke="#c9a45c" strokeWidth={4} />}
        {/* head */}
        <path d="M-13,-320 L13,-320 L16,-288 L-16,-288 Z" fill={dk(SKIN, 0.22)} />
        <ellipse cx={0} cy={-336} rx={28} ry={34} fill={back ? '#3a2f28' : SKIN} />
        {back ? null : <path d="M8,-368 A28,34 0 0 1 8,-303 Q20,-336 8,-368 Z" fill="#000" opacity={0.12} />}
        {hat === 'fedora' ? <g><path d="M-30,-354 C-32,-392 -22,-404 -8,-398 Q0,-392 10,-400 C26,-402 32,-388 30,-354 Z" fill={hc} /><path d="M-31,-364 L31,-364 L31,-353 L-31,-353 Z" fill="#14151a" /><path d="M-54,-348 C-36,-362 36,-362 54,-350 C40,-342 -36,-340 -54,-348 Z" fill={lt(hc, 0.1)} /><path d="M-27,-345 Q0,-340 27,-345 L26,-332 Q0,-326 -26,-332 Z" fill="#000" opacity={0.3} /></g> : null}
        {hat === 'bowler' ? <g><path d="M-30,-354 C-32,-402 32,-402 30,-354 Z" fill={hc} /><path d="M-44,-352 Q0,-366 44,-352 Q0,-342 -44,-352 Z" fill={lt(hc, 0.1)} /></g> : null}
        {hat === 'cap' ? <g><path d="M-38,-372 C-40,-394 40,-394 38,-372 L30,-354 L-30,-354 Z" fill={hc} /><path d="M-31,-362 L31,-362 L30,-352 L-30,-352 Z" fill="#14151a" /><path d="M-30,-353 Q0,-358 30,-353 Q26,-338 0,-338 Q-26,-338 -30,-353 Z" fill="#0d0e12" /><circle cx={0} cy={-374} r={6} fill="#d9b25e" /></g> : null}
        {hat === 'helmet' ? <g><path d="M-33,-350 C-34,-384 -22,-408 0,-410 C22,-408 34,-384 33,-350 Z" fill={hc} /><path d="M-42,-346 Q0,-360 42,-346 Q0,-338 -42,-346 Z" fill={lt(hc, 0.08)} /><path d="M0,-398 l5,10 11,2 -8,8 2,11 -10,-5 -10,5 2,-11 -8,-8 11,-2 Z" fill="#c8ccd6" /></g> : null}
        {hat === 'flat' ? <g><path d="M-34,-352 C-40,-384 20,-390 34,-366 L46,-352 Q10,-356 -34,-352 Z" fill={hc} /></g> : null}
        {hat === 'bun' ? <g><circle cx={0} cy={-382} r={17} fill={hc} /><path d="M-31,-334 C-34,-378 34,-378 31,-334 C24,-356 -8,-360 -31,-334 Z" fill={hc} /></g> : null}
        {hat === 'hair' ? <path d="M-31,-334 C-34,-380 34,-380 31,-334 C24,-354 -8,-360 -31,-334 Z" fill={hc} /> : null}
        {arm(sl, L, 1, lt(color, 0.04))}
        {arm(sr, Rr, -1, dk(color, 0.14))}
        {children}
      </g>
    </g>
  );
};
/** A name plate hung on a figure's chest, in figure units. */
export const Plate: React.FC<{t: string; c: string; w?: number; s?: number; y?: number}> = ({t, c, w = 168, s = 30, y = -212}) => (
  <g><path d={`M-40,-262 L${-w / 2 + 14},${y} M40,-262 L${w / 2 - 14},${y}`} stroke="#d8cfb8" strokeWidth={3} />
    <rect x={-w / 2} y={y} width={w} height={50} rx={7} fill="#15171c" stroke={c} strokeWidth={4} />
    <text x={0} y={y + 35} fontFamily={mono} fontSize={s} fontWeight={700} fill={c} textAnchor="middle">{t}</text></g>
);

// ---------------------------------------------------------------------------------------- the identikit portrait and its wall
/** The answer as a suspect, 380 x 480: sketched (portrait) or solid (in person), holding its line on a placard. */
const SuspectArt: React.FC<{solid?: boolean}> = ({solid}) => {
  const st = {fill: 'none', stroke: INK, strokeWidth: 3.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <g>
      <path d="M40,480 C40,350 76,300 150,286 L230,286 C304,300 340,350 340,480 Z" fill={solid ? '#4b566d' : '#d3c7a8'} {...(solid ? {} : {stroke: INK, strokeWidth: 3.2})} />
      <path d="M150,286 L190,372 L230,286 Z" fill={solid ? '#e9e4d8' : '#f4eddb'} stroke={solid ? 'none' : INK} strokeWidth={3} />
      <path d="M181,296 L199,296 L204,340 L190,368 L176,340 Z" fill={solid ? '#8b3a3a' : '#8c8066'} />
      <path d="M150,284 L136,322 L158,326 L190,384 M230,284 L244,322 L222,326 L190,384" {...st} stroke={solid ? '#2f374a' : INK} strokeWidth={solid ? 5 : 3.2} />
      <path d="M164,236 L164,292 Q190,310 216,292 L216,236 Z" fill={solid ? dk(SKIN, 0.2) : '#e2d7bb'} />
      <path d="M130,130 C126,200 146,258 190,262 C234,258 254,200 250,130 Z" fill={solid ? SKIN : '#f4eddb'} stroke={solid ? 'none' : INK} strokeWidth={3.2} />
      <path d="M210,130 L250,130 C254,200 234,258 190,262 C216,236 222,190 210,130 Z" fill="#000" opacity={solid ? 0.14 : 0.07} />
      {/* brows, eyes, nose, moustache */}
      <path d="M148,160 q14,-10 30,-2 M232,160 q-14,-10 -30,-2" {...st} strokeWidth={5} stroke={solid ? '#3a2f28' : INK} />
      <path d="M153,176 q11,-7 22,0 M227,176 q-11,-7 -22,0" {...st} stroke={solid ? '#3a2f28' : INK} /><circle cx={164} cy={177} r={4.5} fill={solid ? '#3a2f28' : INK} /><circle cx={216} cy={177} r={4.5} fill={solid ? '#3a2f28' : INK} />
      <path d="M191,174 L184,204 q6,7 14,3" {...st} strokeWidth={2.8} stroke={solid ? '#8f6f52' : INK} />
      <path d="M160,224 C172,208 186,212 190,217 C194,212 208,208 220,224 C206,228 198,224 190,223 C182,224 174,228 160,224 Z" fill={solid ? '#3a2f28' : INK} />
      <path d="M176,238 q14,5 28,0" {...st} strokeWidth={2.8} stroke={solid ? '#8f5f4f' : INK} />
      {/* hat */}
      <path d="M126,116 C120,48 142,26 170,38 Q190,50 212,34 C244,24 262,52 254,116 Z" fill={solid ? '#333c50' : '#bfb190'} stroke={solid ? 'none' : INK} strokeWidth={3.2} />
      <path d="M125,96 L255,96 L254,118 L126,118 Z" fill={solid ? '#171a22' : '#6d6350'} />
      <path d="M78,128 C118,102 262,102 302,126 C272,148 116,150 78,128 Z" fill={solid ? '#3d475e' : '#cbbe9d'} stroke={solid ? 'none' : INK} strokeWidth={3.2} />
      <path d="M134,140 Q190,150 246,140 L247,156 Q190,168 133,156 Z" fill="#000" opacity={solid ? 0.25 : 0.12} />
      {solid ? null : <path d="M62,420 l24,-60 M72,440 l32,-84 M300,350 l26,64 M286,346 l34,86 M146,60 l-10,34 M158,52 l-12,42" {...st} strokeWidth={2} opacity={0.5} />}
      {/* placard */}
      <rect x={14} y={372} width={352} height={78} rx={5} fill={solid ? '#efe7d2' : '#fbf6e8'} stroke={INK} strokeWidth={3.5} />
      <text x={190} y={420} fontFamily={mono} fontSize={23.5} fontWeight={700} fill={INK} textAnchor="middle">safe, fast, productive.</text>
      <path d="M30,372 q-14,2 -16,22 M350,372 q14,2 16,22" {...st} stroke={solid ? SKIN : INK} strokeWidth={solid ? 14 : 3.2} />
    </g>
  );
};
const CUTS = [0, 128, 208, 326, 480];
/** The identikit portrait: four paper strips, each shown by p[i] in 0..1 (sliding in from alternating sides). */
export const Portrait: React.FC<{x: number; y: number; s?: number; p?: number[]; o?: number; id?: string}> = ({x, y, s = 1, p = [1, 1, 1, 1], o = 1}) => {
  const id = useUid();
  return (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {CUTS.slice(0, 4).map((c, i) => {
      const h = CUTS[i + 1] - c, q = p[i];
      if (q <= 0) return null;
      return (
        <g key={i} transform={`translate(${(1 - q) * (i % 2 ? 420 : -420)},${(1 - q) * -14}) rotate(${(1 - q) * (i % 2 ? 7 : -7)},190,${c + h / 2})`} opacity={Math.min(1, q * 2)}>
          <clipPath id={`${id}${i}`}><rect x={0} y={c} width={380} height={h} /></clipPath>
          <rect x={4} y={c + 6} width={380} height={h} fill="#000" opacity={0.25 * (1 - q) + 0.06} />
          <rect x={0} y={c} width={380} height={h} fill={i % 2 ? '#ece3cb' : PAPER} />
          <g clipPath={`url(#${id}${i})`}><SuspectArt /></g>
          <line x1={0} x2={380} y1={c + h - 1} y2={c + h - 1} stroke="#a99c7c" strokeWidth={2} />
        </g>
      );
    })}
  </g>
  );
};
/** The mugshot wall, 440 x 560, ruled with heights; solid figure stands in front when `stand` > 0. */
export const MugWall: React.FC<{x: number; y: number; s?: number; stand?: number; o?: number; lamp?: number}> = ({x, y, s = 1, stand = 0, o = 1, lamp = 1}) => {
  const id = useUid();
  return (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <clipPath id={id}><rect x={0} y={0} width={440} height={560} rx={10} /></clipPath>
    <rect x={0} y={0} width={440} height={560} rx={10} fill="#a9aca3" />
    <g clipPath={`url(#${id})`}>
      <path d="M220,-40 L500,600 L-60,600 Z" fill="#fff6dc" opacity={0.25 * lamp} />
      {Array.from({length: 8}, (_, i) => <g key={i}>
        <line x1={0} x2={440} y1={44 + i * 62} y2={44 + i * 62} stroke={i % 2 ? '#7f837b' : '#4f534e'} strokeWidth={i % 2 ? 2 : 4} />
        {i % 2 ? null : <><text x={12} y={36 + i * 62} fontFamily={mono} fontSize={22} fontWeight={700} fill="#3d413c">{200 - i * 10}</text><text x={428} y={36 + i * 62} fontFamily={mono} fontSize={22} fontWeight={700} fill="#3d413c" textAnchor="end">{200 - i * 10}</text></>}
      </g>)}
      <rect x={0} y={530} width={440} height={30} fill="#5e615b" />
      {stand > 0 ? <g transform={`translate(${30 + (1 - stand) * 460},60)`}><ellipse cx={205} cy={482} rx={180} ry={16} fill="#000" opacity={0.25} /><path d="M60,490 C60,360 96,310 170,296 L250,296 C324,310 360,360 360,490 Z" fill="#000" opacity={0.14} /><SuspectArt solid /></g> : null}
    </g>
    <rect x={0} y={0} width={440} height={560} rx={10} fill="none" stroke="#2b2e2a" strokeWidth={5} />
  </g>
  );
};

// ---------------------------------------------------------------------------------------- the case file
const PW = 560, PH = 620;
const Sheet: React.FC<{title: string; tc?: string; children?: React.ReactNode; ruled?: boolean}> = ({title, tc = INK, children, ruled}) => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(160deg, ${PAPER}, #e6dcc2)`, borderRadius: 4, overflow: 'hidden'}}>
    {ruled ? Array.from({length: 11}, (_, i) => <div key={i} style={{position: 'absolute', left: 40, right: 40, top: 152 + i * 40, height: 2, background: 'rgba(90,120,150,.28)'}} />) : null}
    <div style={{position: 'absolute', left: 40, top: 34, fontFamily: mono, fontSize: 44, fontWeight: 700, color: tc}}>{title}</div>
    <div style={{position: 'absolute', left: 40, right: 40, top: 98, height: 4, background: tc, opacity: 0.75}} />
    <div style={{position: 'absolute', left: 40, right: 34, top: 122, fontFamily: FONT, fontSize: 33, fontWeight: 600, color: INK, lineHeight: 1.36}}>{children}</div>
  </div>
);
const Job: React.FC<{n: string; children: React.ReactNode; o?: number}> = ({n, children, o = 1}) => <div style={{display: 'flex', gap: 16, marginBottom: 14, opacity: o}}><span style={{fontFamily: mono, color: '#9a4a3a', fontWeight: 700}}>{n}</span><span>{children}</span></div>;
/** The case file, centred on its spine at (x, y = top). turn: -1 shut, 0 open, 1 and 2 = that many sheets turned. */
export const CaseFile: React.FC<{x: number; y: number; s?: number; turn: number; run?: number; search?: React.ReactNode; searchHead?: number; ruled?: boolean; rot?: number; o?: number}> = ({x, y, s = 1, turn, run = 1, search, searchHead = 1, ruled = true, rot = 0, o = 1}) => {
  const cover = smooth(Math.min(1, turn + 1)), t1 = smooth(Math.max(0, Math.min(1, turn))), t2 = smooth(Math.max(0, Math.min(1, turn - 1)));
  const leaf = (p: number, front: React.ReactNode, back: React.ReactNode, z: number, inset = 14) => {
    const c = Math.cos(p * Math.PI), lift = Math.sin(p * Math.PI);
    return <div style={{position: 'absolute', left: 0, top: inset, width: PW - inset, height: PH - 2 * inset, transformOrigin: '0 50%', transform: `skewY(${-lift * 7 * Math.sign(c || 1)}deg) scaleX(${c})`, zIndex: z, filter: `brightness(${1 - 0.3 * lift})`, boxShadow: '0 4px 14px rgba(0,0,0,.28)'}}>
      {c >= 0 ? front : <div style={{position: 'absolute', inset: 0, transform: 'scaleX(-1)'}}>{back}</div>}
    </div>;
  };
  const board: React.CSSProperties = {position: 'absolute', inset: 0, borderRadius: 10, background: `linear-gradient(150deg, ${lt(MANILA, 0.12)}, ${dk(MANILA, 0.14)})`, border: `3px solid ${dk(MANILA, 0.32)}`, boxSizing: 'border-box'};
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, transform: `scale(${s}) rotate(${rot}deg)`, transformOrigin: '0 0', opacity: o}}>
      {/* back board with its tab */}
      <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, boxShadow: '0 26px 60px rgba(0,0,0,.6)', borderRadius: 10}}>
        <div style={{position: 'absolute', left: 330, top: -38, width: 190, height: 56, borderRadius: '12px 12px 0 0', background: dk(MANILA, 0.1), border: `3px solid ${dk(MANILA, 0.32)}`, borderBottom: 'none', textAlign: 'center', fontFamily: mono, fontSize: 26, fontWeight: 700, color: INK, lineHeight: '42px', boxSizing: 'border-box'}}>minigrep</div>
        <div style={board} />
      </div>
      {/* the last page */}
      <div style={{position: 'absolute', left: 0, top: 14, width: PW - 14, height: PH - 28, boxShadow: '0 4px 14px rgba(0,0,0,.28)'}}>
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(160deg, ${PAPER}, #e6dcc2)`, borderRadius: 4}} />
        <div style={{position: 'absolute', inset: 0, opacity: searchHead}}><Sheet title="search" tc="#a33b34" ruled={ruled}>{search}</Sheet></div>
      </div>
      {leaf(t2, <Sheet title="run" tc="#2f5c8f" ruled><div style={{opacity: run}}><Job n="1">reads the file</Job><Job n="2">hands the text to <span style={{fontFamily: mono, color: '#a33b34'}}>search</span></Job><Job n="3">prints what comes back</Job></div></Sheet>,
        <Sheet title="if anything fails" tc="#8c5a1e" ruled><Job n="1">main prints the error</Job><Job n="2">and exits with status 1</Job></Sheet>, t2 > 0.5 ? 3 : 2)}
      {leaf(t1, <Sheet title="main" tc="#2f5c8f" ruled><Job n="1">reads the arguments</Job><Job n="2">builds a <span style={{fontFamily: mono, color: '#1f7f72'}}>Config</span></Job><Job n="3">calls <span style={{fontFamily: mono, color: '#2f5c8f'}}>run</span></Job></Sheet>,
        <Sheet title="Config" tc="#1f7f72" ruled><div style={{marginBottom: 14}}>holds</div><Job n="•">the query</Job><Job n="•">the file path</Job></Sheet>, t1 > 0.5 ? (t2 > 0.5 ? 2 : 3) : 4)}
      {/* the cover */}
      <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, transformOrigin: '0 50%', transform: `skewY(${-Math.sin(cover * Math.PI) * 6 * Math.sign(Math.cos(cover * Math.PI) || 1)}deg) scaleX(${Math.cos(cover * Math.PI)})`, zIndex: cover > 0.5 ? 1 : 6}}>
        <div style={board} />
        {cover < 0.5 ? <>
          <div style={{position: 'absolute', left: 90, top: 170, width: 380, height: 190, background: PAPER, border: `3px solid ${INK2}`, boxSizing: 'border-box', textAlign: 'center', fontFamily: mono, fontWeight: 700, color: INK}}>
            <div style={{fontSize: 24, color: INK2, marginTop: 26, letterSpacing: 4}}>CASE FILE</div><div style={{fontSize: 52, marginTop: 14}}>minigrep</div>
          </div>
          <div style={{position: 'absolute', right: 40, bottom: 60, width: 150, height: 150, borderRadius: 75, border: '6px solid rgba(150,40,34,.5)', boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', right: 62, bottom: 82, width: 106, height: 106, borderRadius: 53, border: '4px solid rgba(150,40,34,.4)', boxSizing: 'border-box'}} />
        </> : <div style={{position: 'absolute', inset: 14, transform: 'scaleX(-1)'}}>
          <Sheet title="minigrep" ruled><div style={{marginBottom: 20}}>Give it a word and a file.</div><div>It should print the lines that contain the word.</div></Sheet>
        </div>}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------------------- fire: the match
/** A flame with its base at (x, y), size s; f drives the flicker. */
export const Flame: React.FC<{x: number; y: number; s?: number; f: number; p?: number; red?: number}> = ({x, y, s = 1, f, p = 1, red = 0}) => {
  if (p <= 0) return null;
  const a = Math.sin(f / 5.3) * 5 + Math.sin(f / 2.9) * 3, b = 1 + 0.05 * Math.sin(f / 4.1);
  const o1 = mix('#ff9d3c', '#ff4a3a', red), o2 = mix('#ffd26a', '#ff8a5a', red);
  return (
    <g transform={`translate(${x},${y}) scale(${s * p},${s * p * b})`}>
      <path d={`M0,8 C-40,-4 -44,-52 -16,-92 C-8,-112 ${a - 2},-130 ${a},-168 C${a + 10},-124 24,-106 30,-70 C38,-34 34,-2 0,8 Z`} fill={o1} />
      <path d={`M0,4 C-24,-6 -28,-44 -8,-72 C-2,-88 ${a * 0.6},-96 ${a * 0.6},-118 C${a * 0.6 + 8},-90 18,-72 20,-48 C24,-18 18,0 0,4 Z`} fill={o2} />
      <path d={`M0,2 C-12,-6 -14,-26 -4,-44 C2,-54 4,-58 4,-66 C10,-48 12,-34 10,-20 C10,-8 8,0 0,2 Z`} fill="#fff4d0" />
    </g>
  );
};
/** A paper match: the head at (x, y), the stick running down at `rot` degrees. burn 0..1 blackens the head. */
export const Match: React.FC<{x: number; y: number; s?: number; rot?: number; burn?: number}> = ({x, y, s = 1, rot = 0, burn = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-9,10 L9,10 L10,250 L-10,250 Z" fill={mix('#e2cfa4', '#5c4a35', burn * 0.15)} /><path d="M3,10 L9,10 L10,250 L3,250 Z" fill="#000" opacity={0.16} />
    <path d="M-9,10 L9,10 L9,60 L-9,48 Z" fill="#2a211b" opacity={burn} />
    <path d="M-13,14 C-18,-18 18,-18 13,14 C12,30 -12,30 -13,14 Z" fill={mix('#c2362f', '#1c1815', burn)} /><ellipse cx={-4} cy={-1} rx={4} ry={6} fill="#fff" opacity={0.25 * (1 - burn)} />
  </g>
);

// ---------------------------------------------------------------------------------------- handcuffs
/** A pair of cuffs: rings at a and b, a chain between. ca, cb: 0 open, 1 shut. */
export const Cuffs: React.FC<{a: Pt; b: Pt; ca?: number; cb?: number; sag?: number; o?: number; color?: string; r?: number}> = ({a, b, ca = 1, cb = 1, sag = 34, o = 1, color = '#c9d0de', r = 22}) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(3, Math.round(d / 17)), ux = (b[0] - a[0]) / (d || 1);
  const ring = (p: Pt, c: number, side: number) => (
    <g transform={`translate(${p[0]},${p[1]})`}>
      <path d={`M0,${r} A${r},${r} 0 0 ${side > 0 ? 0 : 1} 0,${-r}`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" />
      <g transform={`rotate(${side * (1 - c) * 105},0,${-r})`}><path d={`M0,${-r} A${r},${r} 0 0 ${side > 0 ? 0 : 1} 0,${r}`} fill="none" stroke={mix(color, '#000000', 0.22)} strokeWidth={9} strokeLinecap="round" /></g>
      <rect x={side > 0 ? r - 8 : -r - 8} y={-10} width={16} height={20} rx={4} fill={mix(color, '#000000', 0.12)} />
    </g>
  );
  const s0: Pt = [a[0] + r * Math.sign(ux || 1) + 6, a[1]], s1: Pt = [b[0] - r * Math.sign(ux || 1) - 6, b[1]];
  return (
    <g opacity={o}>
      {Array.from({length: n}, (_, i) => { const t = (i + 0.5) / n, x = lerp(s0[0], s1[0], t), y = lerp(s0[1], s1[1], t) + sag * 4 * t * (1 - t); const an = Math.atan2(s1[1] - s0[1] + sag * 4 * (1 - 2 * t), s1[0] - s0[0]) * 180 / Math.PI; return <ellipse key={i} cx={x} cy={y} rx={10} ry={i % 2 ? 3 : 6.5} fill="none" stroke={color} strokeWidth={4} transform={`rotate(${an},${x},${y})`} />; })}
      {ring(a, ca, Math.sign(ux || 1))}{ring(b, cb, -Math.sign(ux || 1))}
    </g>
  );
};
/** A padded, pinned sheet of paper in SVG, top-left at (x, y). */
export const Sheet2: React.FC<{x: number; y: number; w: number; h: number; rot?: number; o?: number; c?: string; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, c = PAPER, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot},${w / 2},${h / 2})`} opacity={o}>
    <rect x={8} y={12} width={w} height={h} fill="#000" opacity={0.35} /><rect x={0} y={0} width={w} height={h} rx={3} fill={c} /><path d={`M0,${h} L${w},${h} L${w},0 Z`} fill="#8a7a55" opacity={0.08} />{children}
  </g>
);
/** A bulldog clip, 260 wide, its jaw line at (x, y); open 0..1 lifts the front jaw. Draw what it holds between back and front. */
export const ClipBack: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-128,-92 L128,-92 L138,0 L-138,0 Z" fill="#1d2027" /><path d="M-34,-92 C-60,-190 60,-190 34,-92" fill="none" stroke="#8c93a3" strokeWidth={12} /></g>
);
export const ClipFront: React.FC<{x: number; y: number; s?: number; open?: number; rot?: number; label?: string}> = ({x, y, s = 1, open = 0, rot = 0, label}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <g transform={`translate(0,${-74}) scale(1,${1 - 0.62 * open}) translate(0,${74})`}>
      <path d="M-130,-84 Q0,-100 130,-84 L142,0 Q0,12 -142,0 Z" fill="#343a47" /><path d="M-130,-84 Q0,-100 130,-84 L132,-66 Q0,-82 -132,-66 Z" fill="#5a6275" /><path d="M-141,-10 Q0,2 141,-10 L142,0 Q0,12 -142,0 Z" fill="#171a20" />
      {label ? <text x={0} y={-22} fontFamily={mono} fontSize={32} fontWeight={700} fill={C.gold} textAnchor="middle">{label}</text> : null}
    </g>
    <path d={`M-38,-78 C-66,${-210 + 70 * open} 66,${-210 + 70 * open} 38,-78`} fill="none" stroke="#c6ccd9" strokeWidth={13} strokeLinecap="round" /><rect x={-62} y={-88} width={124} height={20} rx={10} fill="#757d90" />
  </g>
);
/** A paper strip in SVG, left-middle at (x, y). */
export const StripG: React.FC<{x: number; y: number; w: number; h?: number; s?: number; t: React.ReactNode; rot?: number; o?: number; c?: string}> = ({x, y, w, h = 56, s = 28, t, rot = 0, o = 1, c = INK}) => (
  <g transform={`translate(${x},${y}) rotate(${rot},${w / 2},0)`} opacity={o}><rect x={5} y={-h / 2 + 8} width={w} height={h} fill="#000" opacity={0.35} /><rect x={0} y={-h / 2} width={w} height={h} rx={2} fill={PAPER} /><rect x={0} y={h / 2 - 8} width={w} height={8} fill="#8a7a55" opacity={0.14} />
    <text x={18} y={s * 0.35} fontFamily={mono} fontSize={s} fontWeight={600} fill={c} style={{whiteSpace: 'pre'}}>{t}</text></g>
);

// ---------------------------------------------------------------------------------------- the neon sign and the office window
/** The neon sign, centred at (x, y). lit 0..1; behind = seen from the back, lettering reversed behind its frame. */
export const Neon: React.FC<{x: number; y: number; s?: number; lit: number; t?: string; behind?: boolean}> = ({x, y, s = 1, lit, t = 'IGNORE_CASE', behind}) => {
  const id = useUid(), W = 600, H = 168;
  const tube = (c: string, w: number, o: number) => <g opacity={o} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
    <rect x={-W / 2 + 18} y={-H / 2 + 18} width={W - 36} height={H - 36} rx={30} />
    <text x={0} y={25} fontFamily={mono} fontSize={72} fontWeight={500} textAnchor="middle" strokeWidth={w * 0.62}>{t}</text></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <radialGradient id={id}><stop offset="0" stopColor={NEON} stopOpacity={0.42} /><stop offset="0.5" stopColor={NEON} stopOpacity={0.13} /><stop offset="1" stopColor={NEON} stopOpacity={0} /></radialGradient>
      {lit > 0 ? <ellipse cx={0} cy={0} rx={620} ry={330} fill={`url(#${id})`} opacity={lit} /> : null}
      <path d={`M${-W / 2 + 70},${-H / 2} v-46 M${W / 2 - 70},${-H / 2} v-46`} stroke="#20242d" strokeWidth={12} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={16} fill={behind ? '#1a1620' : '#17141d'} stroke="#39364a" strokeWidth={5} />
      <g transform={behind ? 'scale(-1,1)' : undefined}>
        {tube('#4c4a5c', 7, 1)}
        {lit > 0 ? <>{tube(NEON, 30, 0.12 * lit)}{tube(NEON, 17, 0.3 * lit)}{tube(NEON, 9, lit)}{tube('#ffe6f6', 3.6, lit)}</> : null}
      </g>
      {behind ? <g stroke="#2d2a38" strokeWidth={13} fill="none"><path d={`M${-W / 2 + 120},${-H / 2} V${H / 2} M0,${-H / 2} V${H / 2} M${W / 2 - 120},${-H / 2} V${H / 2}`} /><path d={`M${-W / 2},${H / 2 - 24} L${-W / 2 + 120},${-H / 2 + 24} L0,${H / 2 - 24} L${W / 2 - 120},${-H / 2 + 24} L${W / 2},${H / 2 - 24}`} strokeWidth={7} /><path d={`M0,${H / 2} q-30,50 -8,90`} strokeWidth={6} stroke="#15131b" /></g> : null}
    </g>
  );
};
/** The office window and the street outside it. dawn 0 = night, 1 = morning. */
export const OfficeWindow: React.FC<{x: number; y: number; w: number; h: number; lit: number; t?: string; behind?: boolean; dawn?: number; ns?: number; o?: number}> = ({x, y, w, h, lit, t, behind, dawn = 0, ns = 1, o = 1}) => {
  const id = useUid(), cols = Math.ceil(w / 150);
  const brick = mix('#1d2029', '#6b5f66', dawn * 0.8), skyT = mix('#0a0e1a', '#6f8fc0', dawn), skyB = mix('#1a2036', '#f2b98a', dawn);
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <clipPath id={id + 'c'}><rect x={0} y={0} width={w} height={h} /></clipPath>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={skyT} /><stop offset="1" stopColor={skyB} /></linearGradient>
      <rect x={0} y={0} width={w} height={h} fill={`url(#${id})`} />
      <g clipPath={`url(#${id}c)`}>
        {Array.from({length: 22}, (_, i) => <circle key={i} cx={w * rnd('sx' + i)} cy={h * 0.3 * rnd('sy' + i)} r={1 + 1.4 * rnd('sr' + i)} fill="#fff" opacity={0.7 * (1 - dawn)} />)}
        {behind ? <>
          {/* rooftops beyond, and the roof the sign stands on */}
          {Array.from({length: 7}, (_, i) => <g key={i}><rect x={i * w / 6 - 60} y={h * (0.42 + 0.2 * rnd('rt' + i))} width={w / 6 + 20} height={h} fill={mix('#12151f', '#8a7f90', dawn * 0.6)} />{[0, 1, 2].map(k => <rect key={k} x={i * w / 6 - 36 + k * 44} y={h * 0.72} width={18} height={24} fill="#ffd983" opacity={rnd(`rw${i}${k}`) > 0.6 ? 0.5 * (1 - dawn) : 0.04} />)}</g>)}
          <rect x={0} y={h - 34} width={w} height={40} fill={brick} />
          <path d={`M${w / 2 - 190 * ns},${h - 30} L${w / 2 - 190 * ns},${h / 2} M${w / 2 + 190 * ns},${h - 30} L${w / 2 + 190 * ns},${h / 2}`} stroke="#2d2a38" strokeWidth={14} />
        </> : <>
          <rect x={0} y={h * 0.13} width={w} height={h} fill={brick} /><rect x={0} y={h * 0.13 - 14} width={w} height={18} fill={mix(brick, '#ffffff', 0.12)} />
          {Array.from({length: Math.ceil(h / 22)}, (_, r) => <path key={r} d={`M0,${h * 0.13 + 22 * r} H${w}`} stroke="#000" strokeOpacity={0.22} strokeWidth={2} />)}
          {Array.from({length: cols}, (_, i) => [h * 0.2, h * 0.83].map((wy, k) => <rect key={`${i}${k}`} x={28 + i * 150} y={wy} width={72} height={h * 0.13} fill={rnd(`bw${i}${k}`) > 0.75 ? mix('#ffd983', '#b9b9c9', dawn) : mix('#0c0f17', '#7f8da6', dawn)} opacity={0.85} stroke={mix('#2c303c', '#9c9099', dawn)} strokeWidth={5} />))}
        </>}
        <Neon x={w / 2} y={h * 0.52} s={ns} lit={lit} t={t} behind={behind} />
        {lit > 0 ? <rect x={0} y={0} width={w} height={h} fill={NEON} opacity={0.05 * lit} /> : null}
        <path d={`M${w * 0.06},0 L${w * 0.2},0 L${w * 0.02},${h} L${-w * 0.12},${h} Z`} fill="#fff" opacity={0.035} />
      </g>
      {/* frame and sill */}
      <rect x={-10} y={-10} width={w + 20} height={h + 20} fill="none" stroke="#4b3a2c" strokeWidth={26} /><rect x={1} y={1} width={w - 2} height={h - 2} fill="none" stroke="#2b2018" strokeWidth={5} />
      <rect x={-40} y={h + 18} width={w + 80} height={26} rx={4} fill="#5f4a37" /><rect x={-40} y={h + 18} width={w + 80} height={7} fill="#806549" />
      {lit > 0 ? <rect x={-40} y={h + 18} width={w + 80} height={7} fill={NEON} opacity={0.45 * lit} /> : null}
    </g>
  );
};
/** The flicker of a tube catching, then holding: 0..1 from frames since it was switched on. */
export const catchOn = (t: number) => t < 0 ? 0 : t < 3 ? 0.8 : t < 7 ? 0.1 : t < 10 ? 0.95 : t < 14 ? 0.3 : 1;
/** The desk seen from the chair: a wood slab from y down, with light on it. */
export const DeskFront: React.FC<{y: number; glow?: number; warm?: number}> = ({y, glow = 0, warm = 0}) => {
  const id = useUid();
  return (
    <g>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a3526" /><stop offset="1" stopColor="#241a13" /></linearGradient>
      <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={NEON} stopOpacity={0.5} /><stop offset="1" stopColor={NEON} stopOpacity={0.08} /></linearGradient>
      <rect x={-60} y={y} width={2040} height={1200 - y} fill={`url(#${id})`} /><rect x={-60} y={y} width={2040} height={9} fill="#6d513a" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M-60,${y + 24 + i * i * 2.6 + i * 10} C600,${y + 16 + i * i * 2.6 + i * 10} 1300,${y + 34 + i * i * 2.6 + i * 10} 1980,${y + 22 + i * i * 2.6 + i * 10}`} stroke="#1a120c" strokeOpacity={0.5} strokeWidth={2} fill="none" />)}
      {warm > 0 ? <rect x={-60} y={y} width={2040} height={1200 - y} fill="#ffd9a0" opacity={0.2 * warm} /> : null}
      {glow > 0 ? <rect x={-60} y={y} width={2040} height={1200 - y} fill={`url(#${id}g)`} opacity={glow} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the station, in section
export const ST = {up: 560, gr: 900, L: 430, R: 1390};
/** Both ways down, as points: the main staircase out to the street, or the fire escape. */
export const STAIR: Pt[] = [[640, 560], [770, 560], [1150, 900], [1330, 900], [1690, 900]];
export const ESCAPE: Pt[] = [[640, 560], [300, 560], [390, 730], [300, 900], [150, 900]];
/** Position along a polyline, t in 0..1 by length; also whether it's heading left. */
export const along = (P: Pt[], t: number): {x: number; y: number; left: boolean} => {
  const d = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), tot = d.reduce((a, b) => a + b, 0);
  let k = Math.max(0, Math.min(1, t)) * tot, i = 0;
  while (i < d.length - 1 && k > d[i]) { k -= d[i]; i++; }
  const q = Math.min(1, k / d[i]);
  return {x: lerp(P[i][0], P[i + 1][0], q), y: lerp(P[i][1], P[i + 1][1], q), left: P[i + 1][0] < P[i][0]};
};
/** A three-drawer cabinet standing on (x, y); open 0..1 pulls the top drawer; glow marks it. */
export const Cabinet: React.FC<{x: number; y: number; s?: number; open?: number; label?: string; inside?: React.ReactNode; o?: number}> = ({x, y, s = 1, open = 0, label = 'output.txt', inside, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-92} y={-246} width={184} height={246} rx={6} fill="#5b6b58" /><rect x={58} y={-246} width={34} height={246} fill="#000" opacity={0.16} />
    {[0, 1, 2].map(i => i === 0 && open > 0.02 ? <rect key={i} x={-80} y={-234} width={160} height={68} fill="#14171a" /> : <g key={i}><rect x={-80} y={-234 + i * 78} width={160} height={68} rx={4} fill="#74866f" stroke="#465343" strokeWidth={3} /><rect x={-26} y={-190 + i * 78} width={52} height={11} rx={5} fill="#c9ced9" /></g>)}
    {open > 0.02 ? <g transform={`translate(0,${26 * open}) scale(${1 + 0.1 * open})`}><path d={`M-80,-234 L80,-234 L80,${-234 - 4} L-80,${-234 - 4} Z`} fill="#3c4839" />{inside}<rect x={-80} y={-222} width={160} height={62} rx={4} fill="#80947a" stroke="#465343" strokeWidth={3} /><rect x={-26} y={-182} width={52} height={11} rx={5} fill="#c9ced9" /></g> : null}
    <g transform={`translate(0,${open > 0.02 ? 26 * open : 0}) scale(${1 + 0.1 * open})`}><rect x={-70} y={-226 + 4 * open} width={140} height={30} rx={3} fill={PAPER} /><text x={0} y={-204 + 4 * open} fontFamily={mono} fontSize={21} fontWeight={700} fill={INK} textAnchor="middle">{label}</text></g>
  </g>
);
/** The station in cross-section: an upstairs office, the main staircase, a fire escape outside, and the street. */
export const Station: React.FC<{street?: string; streetGlow?: number; children?: React.ReactNode; ext?: number; x0?: number}> = ({street = 'the street: your screen', streetGlow = 0, children, ext = 1980, x0 = -60}) => {
  const {up, gr, L, R: RR} = ST;
  return (
    <g>
      <rect x={L - 20} y={256} width={RR - L + 40} height={gr - 256} fill="#4a5060" /><path d={`M${L - 44},260 L${L - 10},222 L${RR + 10},222 L${RR + 44},260 Z`} fill="#666e82" />
      <rect x={L} y={278} width={RR - L} height={up - 278} fill="#3a3a44" /><rect x={L} y={278} width={RR - L} height={up - 278} fill="#ffd9a0" opacity={0.1} /><rect x={L} y={up + 20} width={RR - L} height={gr - up - 20} fill="#2e3039" />
      {/* upstairs: a desk where the program works, and a window to the escape */}
      <rect x={820} y={320} width={110} height={130} fill="#141c2c" stroke="#545b6c" strokeWidth={7} /><rect x={1000} y={320} width={110} height={130} fill="#141c2c" stroke="#545b6c" strokeWidth={7} /><path d="M875,320 v130 M1055,320 v130" stroke="#545b6c" strokeWidth={5} />
      <rect x={530} y={300} width={180} height={50} rx={6} fill="#15171c" stroke={C.slate} strokeWidth={3} /><Tx x={620} y={334} s={25} c={C.text}>the program</Tx>
      <path d="M1290,330 q-24,30 -24,56 h48 q0,-26 -24,-56 Z" fill="#c9a45c" /><path d="M1290,278 v54" stroke="#20232c" strokeWidth={5} /><path d={`M1266,386 L1200,${up} L1380,${up} L1314,386 Z`} fill="#ffe3a0" opacity={0.12} />
      <rect x={L} y={up} width={340} height={20} fill="#666e82" /><rect x={1150} y={up} width={RR - 1150} height={20} fill="#666e82" />
      {/* the main staircase */}
      <path d={`M770,${up} L1150,${gr} L1090,${gr} L770,${up + 54} Z`} fill="#6b5744" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${770 + i * 31.67},${up + i * 28.3} h32 v28.3 h-32 Z`} fill={i % 2 ? '#8a7054' : '#97795b'} />)}
      <path d={`M790,${up - 78} L1150,${gr - 82}`} stroke="#b98f5c" strokeWidth={8} strokeLinecap="round" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${800 + i * 58},${up - 70 + i * 52.5} v76`} stroke="#b98f5c" strokeWidth={4} />)}
      {/* front door, open to the street */}
      <rect x={RR - 4} y={gr - 222} width={28} height={222} fill="#1b1e26" /><path d={`M${RR + 24},${gr - 222} l44,18 v204 l-44,0 Z`} fill="#2f5570" />
      {/* the fire escape */}
      <rect x={L - 24} y={up - 206} width={28} height={206} fill="#141c2c" /><rect x={230} y={up} width={L - 250} height={12} fill="#8c93a3" />
      <g stroke="#8c93a3" strokeWidth={5} fill="none"><path d={`M236,${up - 72} H${L - 24} M236,${up - 72} V${up} M300,${up - 72} V${up} M364,${up - 72} V${up}`} />
        <path d={`M286,${up + 10} L396,${up + 178} M318,${up + 10} L428,${up + 178}`} /><path d={`M236,${up + 178} H${L - 20}`} strokeWidth={10} /><path d={`M400,${up + 180} L290,${gr} M368,${up + 180} L258,${gr}`} />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${292 + i * 13.8},${up + 20 + i * 21} h32 M${394 - i * 13.8 - 26},${up + 192 + i * 20} h32`} strokeWidth={4} />)}</g>
      {/* the street */}
      <rect x={x0} y={gr} width={ext - x0} height={110} fill="#262a34" /><rect x={x0} y={gr} width={ext - x0} height={8} fill="#7a8298" />{streetGlow > 0 ? <rect x={-60} y={gr} width={ext + 60} height={110} fill={C.green} opacity={0.13 * streetGlow} /> : null}
      <Tx x={(L + RR) / 2} y={gr + 66} s={34} c={streetGlow > 0.5 ? C.green : C.dim}>{street}</Tx>
      {children}
    </g>
  );
};
/** A message on its way out: a small figure carrying a labelled note. */
export const Runner: React.FC<{p: Pt[]; t: number; f: number; label: string; c: string; s?: number; w?: number}> = ({p, t, f, label, c, s = 0.5, w = 170}) => {
  const a = along(p, t), mv = t > 0.001 && t < 0.999;
  return <g><Fig x={a.x} y={a.y + 2} s={s} color={mix(c, '#22262f', 0.45)} hat="cap" hatColor="#1c2233" flip={a.left} walk={mv ? f * 0.42 : undefined} /><g transform={`translate(${a.x},${a.y - 400 * s - 34})`}><rect x={-w / 2} y={-26} width={w} height={48} rx={5} fill={PAPER} stroke={c} strokeWidth={5} /><text x={0} y={8} fontFamily={mono} fontSize={26} fontWeight={700} fill={mix(c, '#000000', 0.45)} textAnchor="middle">{label}</text></g></g>;
};
