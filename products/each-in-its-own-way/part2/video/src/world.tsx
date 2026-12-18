// Not Until It's Ready: a butterfly house. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {monoStack} from './palette';

export const mono = monoStack(MONO);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };
/** Map v from [a,b] to [0,1], clamped. */
export const span = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
/** Mix two hex colours. */
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** An id for gradients, masks and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

/** A lever pull as a pulse: down, a short hold, back up. */
export const pulse = (f: number, f0: number, up = 9, hold = 10, down = 14) => f < f0 ? 0 : f < f0 + up ? smooth((f - f0) / up) : f < f0 + up + hold ? 1 : 1 - smooth((f - f0 - up - hold) / down);

/** State colours, fixed for this video's drawings. */
export const ST = {draft: C.gold, review: C.violet, pub: C.green, sched: C.slate} as const;
export type StateKey = keyof typeof ST;
export const POST_TEXT = 'I ate a salad for lunch today';

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);

type Pt = [number, number];
const poly = (pts: Pt[], close = true) => 'M' + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L') + (close ? ' Z' : '');
/** A smooth path through points (Catmull-Rom as cubic Béziers). */
export const curve = (pts: Pt[], close = false) => {
  const n = pts.length; if (n < 2) return '';
  const P = (i: number) => pts[close ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  const last = close ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + (close ? ' Z' : '');
};

// ============================================================================================ the creature
// One path-driven body: a spine of N segments with a width at each sample. p = 0 is the caterpillar, crawling to
// the right along y = 0 (its tail at x = -170); p = 1 is the chrysalis, hanging from the origin. In between, the
// caterpillar hangs in a J and its outline draws in. Angles, lengths and widths are blended, never positions,
// so the body keeps its length while it bends.
const NS = 44;
const bump = (u: number, c: number, w: number) => Math.exp(-(((u - c) / w) ** 2));
type Spine = {P: Pt[]; D: Pt[]; W: number[]};
export const spine = (p: number, crawl = 0, feed = 0, lift = 0): Spine => {
  // the horizontal pose, as positions; its angles come from them
  const hx = (u: number) => -170 + 340 * u;
  const hy = (u: number) => -32 - 13 * bump(u, 1.15 - ((crawl % 1) + 1) % 1 * 1.3, 0.12) - lift * 120 * Math.max(0, u - 0.62) ** 2;
  const angH: number[] = [];
  for (let i = 0; i < NS; i++) { const u0 = i / NS, u1 = (i + 1) / NS; angH.push(Math.atan2(hy(u1) - hy(u0), hx(u1) - hx(u0)) + (u0 > 0.84 ? -0.32 * feed * (u0 - 0.84) / 0.16 : 0)); }
  const angJ = (u: number) => Math.PI / 2 - (u < 0.52 ? 0 : 3.3 * ((u - 0.52) / 0.48) ** 1.25);
  const angV = (u: number) => Math.PI / 2 + 0.05 * Math.sin(u * 3);
  const a1 = smooth(p / 0.5), a2 = smooth((p - 0.5) / 0.5);
  const len = p < 0.5 ? lerp(340, 330, a1) : lerp(330, 250, a2);
  const t0: Pt = p < 0.5 ? [lerp(hx(0), 0, a1), lerp(hy(0), 16, a1)] : [0, 16];
  // widths: a caterpillar with round ends and a slightly fuller head; a chrysalis, a spindle with a narrow top
  const cat = (u: number) => { const r = 0.085, e = Math.min(u, 1 - u); const cap = e < r ? Math.sqrt(1 - ((r - e) / r) ** 2) : 1; return (29 + 3 * bump(u, 0.9, 0.08) - 6 * bump(u, 0.02, 0.06)) * cap; };
  const chr = (u: number) => { const v = 0.02 + 0.96 * u; return 47 * Math.sin(Math.PI * v) ** 0.62 * (0.55 + 0.45 * smooth(u / 0.5)); };
  const wb = smooth((p - 0.35) / 0.65);
  const P: Pt[] = [t0], D: Pt[] = [], W: number[] = [];
  for (let i = 0; i <= NS; i++) {
    const u = i / NS, ui = Math.min(i, NS - 1);
    const a = p < 0.5 ? lerp(angH[ui], angJ(ui / NS), a1) : lerp(angJ(ui / NS), angV(ui / NS), a2);
    D.push([Math.cos(a), Math.sin(a)]);
    W.push(lerp(cat(u), chr(u), wb));
    if (i < NS) { const q = P[i]; P.push([q[0] + Math.cos(a) * len / NS, q[1] + Math.sin(a) * len / NS]); }
  }
  return {P, D, W};
};
const off = (sp: Spine, i: number, k: number): Pt => { const [px, py] = sp.P[i], [dx, dy] = sp.D[i]; return [px + dy * sp.W[i] * k, py - dx * sp.W[i] * k]; };
const band = (sp: Spine, k0: number, k1: number, i0 = 0, i1 = NS) => {
  const A: Pt[] = [], B: Pt[] = [];
  for (let i = i0; i <= i1; i++) { A.push(off(sp, i, k0)); B.push(off(sp, i, k1)); }
  return poly([...A, ...B.reverse()]);
};
const at = (sp: Spine, u: number) => Math.round(u * NS);

/** The caterpillar (p = 0), the chrysalis (p = 1), and every shape between them, as one body.
    crawl: the wave's phase; feed: jaws and head (0..1); em: emergence after p = 1 (darkens, then the shell clears);
    skin: drawn as an empty, papery skin; lift: the front of the body rears up (0..1). */
export const Creature: React.FC<{x: number; y: number; s?: number; rot?: number; p?: number; crawl?: number; feed?: number; em?: number; skin?: boolean; lift?: number; o?: number; text?: number}> =
  ({x, y, s = 1, rot = 0, p = 0, crawl = 0, feed = 0, em = 0, skin, lift = 0, o = 1, text = 0.5}) => {
    const sp = spine(p, crawl, feed, lift);
    const cp = smooth((p - 0.3) / 0.7);
    const dark = smooth(em / 0.4), clear = smooth((em - 0.4) / 0.6);
    let base = mix('#86c95a', '#62c79c', cp), hi = mix('#d4f29a', '#c9f5dd', cp), lo = mix('#3e7a2c', '#2b8a62', cp), line = mix('#29501f', '#226b4c', cp);
    if (dark > 0) { base = mix(base, '#273a32', dark * 0.85); hi = mix(hi, '#3f5a4c', dark * 0.8); lo = mix(lo, '#121c18', dark); }
    if (skin) { base = '#b9a77c'; hi = '#e8dcb8'; lo = '#7d6c49'; line = '#6a5b3c'; }
    const fo = skin ? 0.55 : 1 - 0.78 * clear;
    const outline = [...sp.P.map((_, i) => off(sp, i, 1)), ...sp.P.map((_, i) => off(sp, i, -1)).reverse()];
    const cat = 1 - smooth(p / 0.45); // caterpillar-only details
    const head = sp.P[NS], hd = sp.D[NS], ha = Math.atan2(hd[1], hd[0]) * 180 / Math.PI;
    const legs = [0.06, 0.36, 0.44, 0.52, 0.6], tl = [0.78, 0.83, 0.88];
    return (
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
        {/* the silk pad and stalk the chrysalis hangs from */}
        {p > 0.3 ? <g opacity={smooth((p - 0.3) / 0.4)}><ellipse cx={0} cy={2} rx={14} ry={5} fill="#e9e4d4" opacity={0.85} /><rect x={-3} y={2} width={6} height={18} rx={3} fill="#1d1f1a" /></g> : null}
        {/* legs under the body (caterpillar only) */}
        {cat > 0.01 && !skin ? <g opacity={cat}>
          {legs.map((u, k) => { const i = at(sp, u), b = off(sp, i, -0.78), [dx, dy] = sp.D[i], sw = Math.sin((crawl + u) * Math.PI * 2) * 4; return <line key={k} x1={b[0]} y1={b[1]} x2={b[0] - dy * -15 + dx * sw} y2={b[1] + dx * 15 + dy * sw} stroke={lo} strokeWidth={11} strokeLinecap="round" />; })}
          {tl.map((u, k) => { const i = at(sp, u), b = off(sp, i, -0.8), [dx, dy] = sp.D[i]; return <line key={k} x1={b[0]} y1={b[1]} x2={b[0] + dy * 16 + dx * 4} y2={b[1] + -dx * -16 + dy * 4} stroke="#2a2a1e" strokeWidth={5} strokeLinecap="round" />; })}
        </g> : null}
        {/* the body */}
        <path d={poly(outline)} fill={base} opacity={fo} />
        <path d={band(sp, 0.3, 0.82)} fill={hi} opacity={0.42 * fo} />
        <path d={band(sp, -0.42, -1)} fill={lo} opacity={0.55 * fo} />
        {/* creases (caterpillar), ridges (chrysalis) */}
        {Array.from({length: 11}, (_, k) => { const u = 0.13 + k * 0.068, i = at(sp, u), a = off(sp, i, 0.92), b = off(sp, i, -0.92), [dx, dy] = sp.D[i], m = sp.P[i];
          return <path key={k} d={`M${a[0]},${a[1]} Q${m[0] + dx * 7},${m[1] + dy * 7} ${b[0]},${b[1]}`} fill="none" stroke={line} strokeWidth={2.2} opacity={0.38 * cat * fo} />; })}
        {cp > 0.01 ? [0.28, 0.5, 0.72].map((k, j) => <path key={j} d={curve(sp.P.map((_, i) => off(sp, i, (j - 1) * 0.55)).slice(2, NS - 2))} fill="none" stroke={lt(base, 0.35)} strokeWidth={2} opacity={0.35 * cp * fo} />) : null}
        {/* side spots */}
        {!skin ? [0.2, 0.3, 0.4, 0.5, 0.6, 0.7].map((u, k) => { const q = off(sp, at(sp, u), 0.5); return <g key={k} opacity={cat}><circle cx={q[0]} cy={q[1]} r={6.5} fill="#1c2a14" /><circle cx={q[0]} cy={q[1]} r={4} fill="#f2d25a" /></g>; }) : null}
        {/* the text: a faint gold line inside, the same through every shape */}
        {text > 0 && !skin ? <path d={curve(sp.P.map((_, i) => off(sp, i, 0.08)).slice(Math.round(NS * 0.16), Math.round(NS * 0.86)))} fill="none" stroke={C.gold} strokeWidth={3.2} strokeDasharray="9 6" strokeLinecap="round" opacity={text * (1 - clear)} /> : null}
        {/* chrysalis crown: a row of gold dots */}
        {cp > 0.01 && !skin ? [-0.6, -0.3, 0, 0.3, 0.6].map((k, j) => { const q = off(sp, at(sp, 0.3), k); return <circle key={j} cx={q[0]} cy={q[1]} r={3.4} fill={C.gold} opacity={cp * 0.9 * (1 - clear)} />; }) : null}
        <path d={poly(outline)} fill="none" stroke={line} strokeWidth={skin ? 2.5 : 3} opacity={skin ? 0.9 : 0.9} strokeDasharray={skin ? '14 5 3 5' : undefined} />
        {/* the shell split open */}
        {clear > 0 ? <path d={curve([off(sp, NS - 1, 0), off(sp, at(sp, 0.78), 0.2), off(sp, at(sp, 0.6), -0.1)])} fill="none" stroke="#e9f5ea" strokeWidth={2.5} opacity={clear * 0.8} /> : null}
        {/* head capsule, jaws */}
        {cat > 0.01 ? <g transform={`translate(${head[0]},${head[1]}) rotate(${ha})`} opacity={cat}>
          <ellipse cx={-6} cy={0} rx={27} ry={29} fill={skin ? '#a89566' : '#6e8f37'} stroke={line} strokeWidth={3} opacity={skin ? 0.6 : 1} />
          {!skin ? <>
            <ellipse cx={-12} cy={-10} rx={13} ry={9} fill="#a9c766" opacity={0.6} />
            <circle cx={6} cy={-9} r={3.4} fill="#151810" /><circle cx={9} cy={-2} r={2.6} fill="#151810" />
            <g transform={`translate(16,10) rotate(${18 + 22 * feed})`}><path d="M0,-4 L14,0 L0,5 Z" fill="#3a2a16" /></g>
            <g transform={`translate(16,12) rotate(${-14 - 22 * feed})`}><path d="M0,-4 L13,2 L0,5 Z" fill="#2c1f10" /></g>
          </> : null}
        </g> : null}
      </g>
    );
  };

// ============================================================================================ the butterfly
const FW = 'M6,-14 C40,-80 130,-138 206,-130 C222,-92 206,-30 176,4 C130,18 60,16 8,6 Z';
const HW = 'M8,6 C70,10 146,34 154,86 C158,134 112,166 66,154 C32,142 12,96 4,22 Z';
/** A butterfly seen from the front: wings that open on a hinge at the body. open: 0 folded up, 1 flat;
    grow: wings expanding after emerging (0.25..1); text: read across the forewings, in gold. */
export const Butterfly: React.FC<{x: number; y: number; s?: number; rot?: number; open?: number; grow?: number; o?: number; text?: [string, string]; textO?: number; gold?: number; tongue?: number}> =
  ({x, y, s = 1, rot = 0, open = 1, grow = 1, o = 1, text, textO = 1, gold = 1, tongue = 0}) => {
    const id = useUid();
    const k = Math.max(0.05, Math.sin(clamp01(open) * Math.PI / 2));
    const shade = 1 - k;
    const wing = (side: 1 | -1) => (
      <g transform={`scale(${side * k * grow},${grow})`}>
        {/* hind wing, then fore wing: black ground, green field, veins, white spots */}
        <path d={HW} fill="#16201c" />
        <path d={HW} fill={`url(#${id}h)`} transform="translate(10,12) scale(0.8)" />
        <path d={FW} fill="#16201c" />
        <path d={FW} fill={`url(#${id}f)`} transform="translate(8,4) scale(0.82)" />
        {[[30, -20, 170, -116], [30, -10, 186, -60], [24, 0, 160, -10], [20, 14, 120, 120], [18, 18, 80, 140]].map(([a, b, c, d], i) =>
          <path key={i} d={`M${a},${b} Q${(a + c) / 2 + 10},${(b + d) / 2 - 10} ${c},${d}`} fill="none" stroke="#1d2a24" strokeWidth={2.5} opacity={0.55} />)}
        {[[196, -112], [200, -84], [192, -52], [176, -20], [142, 128], [112, 146], [146, 96]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={5} fill="#f1f6e8" />)}
        <path d={HW} fill="#000" opacity={0.5 * shade} /><path d={FW} fill="#000" opacity={0.5 * shade} />
      </g>
    );
    return (
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
        <defs>
          <radialGradient id={id + 'f'} cx={20} cy={0} r={220} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#c6ffd9" /><stop offset="0.45" stopColor="#62e3a0" /><stop offset="1" stopColor="#1f9a68" /></radialGradient>
          <radialGradient id={id + 'h'} cx={20} cy={20} r={170} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#a8f5c6" /><stop offset="0.5" stopColor="#4fcf8e" /><stop offset="1" stopColor="#177a52" /></radialGradient>
        </defs>
        {wing(1)}{wing(-1)}
        {/* the gold line, now the pattern on the wings */}
        {text && gold > 0 ? <g opacity={gold * textO}>
          <path d={`M${-196 * k * grow},-70 L${-30 * k * grow},-48`} stroke={C.gold} strokeWidth={3} strokeDasharray="9 6" opacity={0.35 * (1 - textO)} />
          <g transform={`translate(${-112 * k * grow},-64) scale(${k * grow},${grow})`}><text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontSize={23} fontWeight={800} fill={C.gold} stroke="#3c2c08" strokeWidth={3.2} paintOrder="stroke">{text[0]}</text></g>
          <g transform={`translate(${112 * k * grow},-64) scale(${k * grow},${grow})`}><text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontSize={23} fontWeight={800} fill={C.gold} stroke="#3c2c08" strokeWidth={3.2} paintOrder="stroke">{text[1]}</text></g>
        </g> : null}
        {/* body */}
        <path d="M-9,10 C-12,50 -8,96 0,112 C8,96 12,50 9,10 Z" fill="#2a2b2a" />
        {[26, 42, 58, 74, 90].map(v => <path key={v} d={`M-9,${v} Q0,${v + 4} 9,${v}`} stroke="#4a4c48" strokeWidth={2} fill="none" />)}
        <ellipse cx={0} cy={-6} rx={14} ry={24} fill="#323432" />
        <ellipse cx={-4} cy={-14} rx={5} ry={9} fill="#5a5d58" opacity={0.7} />
        <circle cx={0} cy={-36} r={12} fill="#2a2b2a" />
        <circle cx={-7} cy={-39} r={5} fill="#58625a" /><circle cx={7} cy={-39} r={5} fill="#58625a" />
        <path d="M-4,-46 C-14,-80 -34,-110 -46,-128" stroke="#2a2b2a" strokeWidth={3} fill="none" /><circle cx={-46} cy={-130} r={5.5} fill="#2a2b2a" />
        <path d="M4,-46 C14,-80 34,-110 46,-128" stroke="#2a2b2a" strokeWidth={3} fill="none" /><circle cx={46} cy={-130} r={5.5} fill="#2a2b2a" />
        {tongue > 0 ? <path d="M0,-26 C10,-22 12,-12 4,-10 C-3,-9 -4,-16 1,-17" fill="none" stroke="#8a6a3a" strokeWidth={2.4} opacity={tongue} /> : null}
      </g>
    );
  };

// ============================================================================================ plants
/** A broad leaf lying to the right of its stalk at (x, y). bite: how far along its top edge it has been eaten (0..1). */
export const Leaf: React.FC<{x: number; y: number; s?: number; rot?: number; w?: number; bite?: number; biteFrom?: number; o?: number; tone?: number}> = ({x, y, s = 1, rot = 0, w = 900, bite = 0, biteFrom = 0, o = 1, tone = 0}) => {
  const id = useUid();
  const h = w * 0.34;
  const top = (t: number) => -h * Math.sin(Math.PI * t) ** 0.8 * (1 - 0.18 * t);
  const bot = (t: number) => h * 0.92 * Math.sin(Math.PI * t) ** 0.9 * (1 - 0.1 * t);
  const N = 40;
  const T: Pt[] = Array.from({length: N + 1}, (_, i) => [w * i / N, top(i / N)]);
  const B: Pt[] = Array.from({length: N + 1}, (_, i) => [w * (N - i) / N, bot((N - i) / N)]);
  const outline = curve([...T, ...B.slice(1)], true);
  const nb = 16, bites: Pt[] = [];
  for (let k = 0; k < nb; k++) { const t = 0.1 + 0.8 * (k + 0.5) / nb; if (t >= biteFrom && t <= biteFrom + (0.9 - biteFrom) * bite + 0.0001 && bite > 0) bites.push([w * t, top(t) + 6]); }
  const g1 = mix('#4f9a3e', '#3d7a5a', tone), g2 = mix('#2e6b2a', '#24563f', tone);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <defs>
        <linearGradient id={id + 'g'} x1={0} y1={-h} x2={0} y2={h} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={lt(g1, 0.18)} /><stop offset="0.5" stopColor={g1} /><stop offset="1" stopColor={g2} /></linearGradient>
        <mask id={id + 'm'} maskUnits="userSpaceOnUse" x={-50} y={-h - 60} width={w + 100} height={2 * h + 120}>
          <rect x={-50} y={-h - 60} width={w + 100} height={2 * h + 120} fill="#fff" />
          {bites.map(([bx, by], k) => <circle key={k} cx={bx} cy={by} r={w * 0.032 + (k % 3) * 3} fill="#000" />)}
        </mask>
      </defs>
      <path d={`M-70,6 Q-30,0 4,0`} stroke="#5d7d34" strokeWidth={10} strokeLinecap="round" fill="none" />
      <g mask={`url(#${id}m)`}>
        <path d={outline} fill={`url(#${id}g)`} />
        <path d={`M0,0 Q${w * 0.5},${-h * 0.08} ${w},0`} stroke={lt(g1, 0.3)} strokeWidth={5} fill="none" />
        {Array.from({length: 7}, (_, k) => { const t = 0.12 + k * 0.12; return <g key={k}>
          <path d={`M${w * t},${-h * 0.04} Q${w * (t + 0.05)},${top(t + 0.06) * 0.5} ${w * (t + 0.1)},${top(t + 0.1) * 0.82}`} stroke={lt(g1, 0.22)} strokeWidth={2.5} fill="none" opacity={0.7} />
          <path d={`M${w * t},${-h * 0.02} Q${w * (t + 0.05)},${bot(t + 0.06) * 0.5} ${w * (t + 0.1)},${bot(t + 0.1) * 0.82}`} stroke={dk(g1, 0.12)} strokeWidth={2.5} fill="none" opacity={0.6} />
        </g>; })}
        <path d={outline} fill="none" stroke={dk(g2, 0.25)} strokeWidth={3} />
      </g>
    </g>
  );
};
/** Where a point along a leaf's top edge sits (leaf coordinates, before its transform). */
export const leafTop = (w: number, t: number): Pt => [w * t, -w * 0.34 * Math.sin(Math.PI * t) ** 0.8 * (1 - 0.18 * t)];

/** A horizontal twig from x0 to x1 at y, with bark, a fork stub and two small leaves. */
export const Twig: React.FC<{x0: number; x1: number; y: number; o?: number; leaves?: boolean}> = ({x0, x1, y, o = 1, leaves = true}) => {
  const id = useUid();
  const L = x1 - x0;
  return (
    <g opacity={o}>
      <defs><linearGradient id={id} x1={0} y1={y - 14} x2={0} y2={y + 14} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#9a7650" /><stop offset="0.5" stopColor="#7a5636" /><stop offset="1" stopColor="#4a321e" /></linearGradient></defs>
      <path d={`M${x0},${y - 9} C${x0 + L * 0.3},${y - 15} ${x0 + L * 0.7},${y - 7} ${x1},${y - 5} L${x1},${y + 5} C${x0 + L * 0.7},${y + 9} ${x0 + L * 0.3},${y + 15} ${x0},${y + 11} Z`} fill={`url(#${id})`} />
      {Array.from({length: Math.floor(L / 70)}, (_, k) => <path key={k} d={`M${x0 + 30 + k * 70},${y - 5} q14,4 26,0`} stroke="#3e2a18" strokeWidth={2} fill="none" opacity={0.6} />)}
      {leaves ? <>
        <path d={`M${x0 + 30},${y} q-40,-50 -10,-100 q40,40 10,100 Z`} fill="#4c8a3a" stroke="#2e5a24" strokeWidth={2} />
        <path d={`M${x1 - 40},${y} q50,-30 90,-10 q-40,40 -90,10 Z`} fill="#5a9a44" stroke="#2e5a24" strokeWidth={2} />
      </> : null}
    </g>
  );
};

/** A flower seen from the side-front: a stem, leaves and an open head, for a butterfly to sit on. Top of the head at (x, y). */
export const Flower: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,40 C-6,140 8,220 0,320" stroke="#3f7a36" strokeWidth={10} fill="none" />
    <path d="M2,200 C40,170 90,180 110,200 C80,220 40,222 2,200 Z" fill="#4f9a3e" />
    <path d="M-2,250 C-40,224 -86,232 -104,250 C-76,270 -36,270 -2,250 Z" fill="#46893a" />
    {Array.from({length: 9}, (_, k) => { const a = -90 + (k - 4) * 22; return <ellipse key={k} cx={0} cy={0} rx={22} ry={70} fill={k % 2 ? '#e86f8f' : '#f28aa5'} stroke="#a8435f" strokeWidth={2} transform={`translate(0,34) rotate(${a + 90}) translate(0,-52)`} />; })}
    <ellipse cx={0} cy={30} rx={46} ry={18} fill="#f2b33d" stroke="#a87414" strokeWidth={2} />
    {Array.from({length: 12}, (_, k) => <circle key={k} cx={-34 + k * 6.2} cy={26 + (k % 2) * 5} r={2.4} fill="#a5650f" />)}
  </g>
);

// ============================================================================================ the mesh cage
// Cage coordinates: the frame is 520 wide and 720 tall; the levers and their plates stand off the right post.
export const CAGE = {W: 520, H: 720, win: {x: 60, y: 96, w: 400, h: 132}, slot: {x: 90, y: 292, w: 340, h: 176}, strip: {x: 64, y: 548, w: 392, h: 58}, levers: [190, 360, 520], names: ['add_text', 'request_review', 'approve']};
/** Frame positions of a cage drawn at (x, y) with scale s. */
export const cageGeo = (x: number, y: number, s = 1) => {
  const P = (px: number, py: number): Pt => [x + px * s, y + py * s];
  const r = (q: {x: number; y: number; w: number; h: number}) => ({x: x + q.x * s, y: y + q.y * s, w: q.w * s, h: q.h * s});
  return {
    win: r(CAGE.win), slot: r(CAGE.slot), strip: r(CAGE.strip),
    card: P(CAGE.slot.x + CAGE.slot.w / 2, CAGE.slot.y + CAGE.slot.h / 2 + 6),
    lever: (i: number) => P(CAGE.W, CAGE.levers[i]),
    plate: (i: number) => P(CAGE.W + 96, CAGE.levers[i]),
    s,
  };
};
/** The mesh cage: one window (content), a card slot on its front, three brass levers on its right post.
    pull: per lever, 0..1 (pulled down); children are drawn between the mesh and the slot's rails (the card goes there).
    shut: the slot's cover (0..1); winFill: what the window shows when no overlay is used. */
export const Cage: React.FC<{x: number; y: number; s?: number; pull?: number[]; shut?: number; o?: number; plates?: number; winText?: React.ReactNode; winDark?: number; strip?: React.ReactNode; children?: React.ReactNode; levers?: number; litLever?: number; hideSlot?: number; glow?: number}> =
  ({x, y, s = 1, pull = [0, 0, 0], shut = 0, o = 1, plates = 1, winText, winDark = 0.85, strip, children, levers = 1, litLever = -1, hideSlot = 0, glow = 0}) => {
    const id = useUid();
    const {W, H, win, slot, strip: st} = CAGE;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        <defs>
          <pattern id={id + 'm'} width={13} height={13} patternUnits="userSpaceOnUse"><path d="M0,0 L13,0 M0,0 L0,13" stroke="#cfd8c8" strokeWidth={1.3} opacity={0.32} /></pattern>
          <linearGradient id={id + 'p'} x1={0} y1={0} x2={1} y2={0}><stop offset="0" stopColor="#5a4330" /><stop offset="0.45" stopColor="#8b6a48" /><stop offset="1" stopColor="#4a3524" /></linearGradient>
          <linearGradient id={id + 'b'} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#f0cf7c" /><stop offset="0.5" stopColor="#c79a3e" /><stop offset="1" stopColor="#8a6524" /></linearGradient>
          <linearGradient id={id + 'i'} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#24302a" /><stop offset="1" stopColor="#141a17" /></linearGradient>
        </defs>
        {/* shadow, inside, mesh */}
        <ellipse cx={W / 2} cy={H + 34} rx={W * 0.62} ry={22} fill="#000" opacity={0.4} />
        <rect x={18} y={48} width={W - 36} height={H - 48} fill={`url(#${id}i)`} opacity={0.92} />
        {/* content strip, lying inside */}
        <g>
          <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={6} fill="#e9e1c9" opacity={0.92} />
          <text x={st.x + 10} y={st.y - 10} fontFamily={mono} fontSize={20} fontWeight={700} fill={C.dim}>content</text>
          {strip}
        </g>
        <rect x={18} y={48} width={W - 36} height={H - 48} fill={`url(#${id}m)`} />
        {/* frame: posts, top, plinth, finial */}
        <rect x={0} y={36} width={24} height={H - 20} rx={6} fill={`url(#${id}p)`} />
        <rect x={W - 24} y={36} width={24} height={H - 20} rx={6} fill={`url(#${id}p)`} />
        <rect x={-6} y={24} width={W + 12} height={30} rx={10} fill={`url(#${id}p)`} />
        <rect x={-22} y={H - 4} width={W + 44} height={40} rx={8} fill="#5d4532" /><rect x={-22} y={H - 4} width={W + 44} height={8} rx={4} fill="#8b6a48" />
        <path d={`M${W / 2 - 34},26 C${W / 2 - 34},-22 ${W / 2 + 34},-22 ${W / 2 + 34},26`} fill="none" stroke="#c79a3e" strokeWidth={8} />
        {/* the window */}
        <rect x={win.x - 10} y={win.y - 10} width={win.w + 20} height={win.h + 20} rx={14} fill={`url(#${id}b)`} />
        <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={8} fill="#0c100e" />
        {winText !== undefined ? <>
          <rect x={win.x} y={win.y} width={win.w} height={win.h} rx={8} fill="#1d2a24" opacity={1 - winDark} />
          <foreignObject x={win.x} y={win.y} width={win.w} height={win.h}><div style={{width: win.w, height: win.h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.gold}}>{winText}</div></foreignObject>
        </> : null}
        <path d={`M${win.x + 14},${win.y + 12} L${win.x + 70},${win.y + 12} L${win.x + 30},${win.y + win.h - 14} Z`} fill="#fff" opacity={0.06} />
        {/* the slot's back plate */}
        <rect x={slot.x} y={slot.y} width={slot.w} height={slot.h} rx={10} fill="#0b0e0c" opacity={0.7} stroke="#7d6030" strokeWidth={3} />
        {children}
        {/* the slot's rails, over the card's edges */}
        <rect x={slot.x - 12} y={slot.y + 8} width={14} height={slot.h - 4} rx={5} fill={`url(#${id}b)`} />
        <rect x={slot.x + slot.w - 2} y={slot.y + 8} width={14} height={slot.h - 4} rx={5} fill={`url(#${id}b)`} />
        <rect x={slot.x - 12} y={slot.y + slot.h - 2} width={slot.w + 24} height={14} rx={5} fill={`url(#${id}b)`} />
        <rect x={slot.x - 12} y={slot.y - 8} width={slot.w + 24} height={10} rx={4} fill="#4d3a1c" />
        {hideSlot > 0 ? <g opacity={hideSlot}><rect x={slot.x - 14} y={slot.y - 12} width={slot.w + 28} height={slot.h + 28} fill="#1a211d" /><rect x={slot.x - 14} y={slot.y - 12} width={slot.w + 28} height={slot.h + 28} fill={`url(#${id}m)`} /></g> : null}
        {glow > 0 ? <rect x={-14} y={14} width={W + 28} height={H + 30} rx={18} fill="none" stroke={C.gold} strokeWidth={5} opacity={glow * 0.8} /> : null}
        {shut > 0 ? <rect x={slot.x - 12} y={slot.y - 10} width={slot.w + 24} height={22 * shut + 4} rx={4} fill={`url(#${id}b)`} stroke="#6b4e1c" strokeWidth={2} /> : null}
        {/* levers and plates */}
        {levers > 0 ? CAGE.levers.map((ly, i) => {
          const a = lerp(-38, 30, smooth(pull[i] ?? 0));
          const lit = litLever === i;
          return (
            <g key={i} opacity={levers}>
              <g transform={`translate(${W},${ly}) rotate(${a})`}>
                <rect x={0} y={-6} width={74} height={12} rx={6} fill={`url(#${id}b)`} stroke="#6b4e1c" strokeWidth={1.5} />
                <circle cx={78} cy={0} r={13} fill={`url(#${id}b)`} stroke="#6b4e1c" strokeWidth={2} />
                <circle cx={74} cy={-4} r={4} fill="#fff6d8" opacity={0.6} />
              </g>
              <circle cx={W} cy={ly} r={14} fill="#8a6524" stroke="#5a3f14" strokeWidth={2} /><circle cx={W} cy={ly} r={5} fill="#f0cf7c" />
              {plates > 0 ? <g opacity={plates}>
                <rect x={W + 106} y={ly - 22} width={CAGE.names[i].length * 13.2 + 28} height={44} rx={8} fill={lit ? rgba(C.blue, 0.22) : '#2a2418'} stroke={lit ? C.blue : '#a07c3a'} strokeWidth={2} />
                <text x={W + 120} y={ly + 8} fontFamily={mono} fontSize={22} fontWeight={700} fill={C.blue}>{CAGE.names[i]}</text>
              </g> : null}
            </g>
          );
        }) : null}
      </g>
    );
  };

// ============================================================================================ the rule card
const RULES: Record<StateKey, {name: string; l: [string, string][]}> = {
  draft: {name: 'Draft', l: [['review', 'PendingReview'], ['approve', 'stay']]},
  review: {name: 'PendingReview', l: [['review', 'stay'], ['approve', 'Published']]},
  pub: {name: 'Published', l: [['approve', 'stay'], ['content', 'the text']]},
  sched: {name: 'Scheduled', l: [['approve', 'Published'], ['', '']]},
};
export const CARD_W = 330, CARD_H = 156, CARD_IN = 0.96;
/** The rule card: a state object. Drawn centred on (x, y). lit: which line is lit (0, 1); blank: no rules yet;
    edit: replace line 1's answer with this text (and how far it's been written, editP). */
export const RuleCard: React.FC<{x: number; y: number; k: StateKey; s?: number; rot?: number; o?: number; lit?: number; litP?: number; blank?: boolean; edit?: string; editLine?: number; editP?: number; rub?: number; lines?: [string, string][]}> =
  ({x, y, k, s = 1, rot = 0, o = 1, lit = -1, litP = 1, blank, edit, editLine = 0, editP = 0, rub = 0, lines}) => {
    const c = ST[k], R0 = RULES[k];
    const L = lines ?? R0.l;
    const tone = (ans: string) => ans === 'stay' || ans === 'the text' || ans === 'text + date' ? '#4a4538' : dk(ST[ans === 'PendingReview' ? 'review' : ans === 'Published' ? 'pub' : ans === 'Scheduled' ? 'sched' : 'draft'], 0.35);
    return (
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
        <rect x={-CARD_W / 2 + 4} y={-CARD_H / 2 + 8} width={CARD_W} height={CARD_H} rx={10} fill="#000" opacity={0.35} />
        <rect x={-CARD_W / 2} y={-CARD_H / 2} width={CARD_W} height={CARD_H} rx={10} fill="#f3ecd9" />
        <rect x={-CARD_W / 2} y={-CARD_H / 2} width={CARD_W} height={48} rx={10} fill={c} />
        <rect x={-CARD_W / 2} y={-CARD_H / 2 + 38} width={CARD_W} height={10} fill={c} />
        <text x={-CARD_W / 2 + 18} y={-CARD_H / 2 + 34} fontFamily={mono} fontSize={28} fontWeight={700} fill="#1b1a17">{R0.name}</text>
        {!blank ? L.map(([a, b], i) => {
          const yy = -CARD_H / 2 + 86 + i * 44;
          const ax = -CARD_W / 2 + 16 + a.length * 13.6 + 40;
          const ed = edit !== undefined && i === editLine;
          return a ? (
            <g key={i}>
              {lit === i ? <rect x={-CARD_W / 2 + 8} y={yy - 28} width={(CARD_W - 16) * litP} height={38} rx={6} fill={rgba(c, 0.35)} /> : null}
              {!ed ? <text x={-CARD_W / 2 + 16} y={yy} fontFamily={FONT} fontSize={24} fontWeight={700} fill="#4a4538">{a} →<tspan dx={10} fontFamily={mono} fontSize={23} fill={tone(b)}>{b}</tspan></text>
                : <text x={-CARD_W / 2 + 16} y={yy} fontFamily={FONT} fontSize={24} fontWeight={700} fill="#4a4538">{a} →</text>}
              {ed && editP <= 0 ? <text x={ax} y={yy} fontFamily={mono} fontSize={23} fontWeight={700} fill={tone(b)} opacity={1 - rub}>{b}</text> : null}
              {ed && rub > 0 && editP <= 0 ? <rect x={ax - 4} y={yy - 22} width={b.length * 13.8 * rub + 8} height={28} rx={6} fill="#e9dfc4" /> : null}
              {ed && editP > 0 ? <text x={ax} y={yy} fontFamily={mono} fontSize={23} fontWeight={700} fill={tone(edit!)}>{edit!.slice(0, Math.ceil(edit!.length * editP))}</text> : null}
            </g>
          ) : null;
        }) : <>
          <line x1={-CARD_W / 2 + 18} y1={-CARD_H / 2 + 86} x2={CARD_W / 2 - 40} y2={-CARD_H / 2 + 86} stroke="#c9c0a8" strokeWidth={3} strokeDasharray="8 8" />
          <line x1={-CARD_W / 2 + 18} y1={-CARD_H / 2 + 128} x2={CARD_W / 2 - 80} y2={-CARD_H / 2 + 128} stroke="#c9c0a8" strokeWidth={3} strokeDasharray="8 8" />
        </>}
      </g>
    );
  };

// ============================================================================================ the house's windows
/** One tall arched window of the butterfly house. Interior is drawn by the caller underneath; paint: 0 clear, 1 painted over. */
export const HouseWindow: React.FC<{x: number; y: number; w?: number; h?: number; paint?: number; light?: number; catch_?: number; catchGone?: number; open?: number; o?: number}> =
  ({x, y, w = 420, h = 600, paint = 1, light = 0, catch_ = 0, catchGone = 0, open = 0, o = 1}) => {
    const id = useUid();
    const r = w / 2;
    const arch = `M0,${r} A${r},${r} 0 0 1 ${w},${r} L${w},${h} L0,${h} Z`;
    return (
      <g transform={`translate(${x},${y})`} opacity={o}>
        <defs>
          <clipPath id={id + 'c'}><path d={arch} /></clipPath>
          <pattern id={id + 'p'} width={60} height={24} patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><rect width={60} height={24} fill="#d9d4c4" /><path d="M0,6 Q30,2 60,7 M0,16 Q30,20 60,15" stroke="#c4bea9" strokeWidth={4} fill="none" /></pattern>
        </defs>
        {/* paint on the glass, and light behind it */}
        <g clipPath={`url(#${id}c)`}>
          {light > 0 ? <rect x={0} y={0} width={w} height={h} fill="#fff3c4" opacity={0.18 * light} /> : null}
          {paint > 0 ? <rect x={0} y={0} width={w} height={h} fill={`url(#${id}p)`} opacity={paint} /> : null}
          <path d={`M${w * 0.12},${h * 0.2} L${w * 0.3},${h * 0.2} L${w * 0.14},${h * 0.7} Z`} fill="#fff" opacity={0.05 + 0.05 * (1 - paint)} />
        </g>
        {/* glazing bars and frame; the right-hand sash swings open on its hinge */}
        <g>
          <line x1={0} y1={h * 0.5} x2={w} y2={h * 0.5} stroke="#e9e4d6" strokeWidth={8} opacity={1 - open} />
          <line x1={w / 2} y1={0} x2={w / 2} y2={h} stroke="#e9e4d6" strokeWidth={10} />
          <path d={`M${r * 0.3},${r * 0.45} L${w / 2},${r}`} stroke="#e9e4d6" strokeWidth={6} />
          <path d={`M${w - r * 0.3},${r * 0.45} L${w / 2},${r}`} stroke="#e9e4d6" strokeWidth={6} />
        </g>
        <path d={arch} fill="none" stroke="#efeadc" strokeWidth={18} />
        <path d={arch} fill="none" stroke="#9c9682" strokeWidth={3} transform="translate(0,6)" opacity={0.4} />
        {/* the catch, on the middle bar */}
        {catchGone < 1 ? <g transform={`translate(${w / 2},${h * 0.62}) rotate(${catch_ * 70})`} opacity={1 - catchGone}>
          <rect x={-8} y={-30} width={16} height={60} rx={8} fill="#b08a3e" stroke="#6b4e1c" strokeWidth={2} />
          <circle cx={0} cy={0} r={7} fill="#f0cf7c" />
        </g> : null}
        <rect x={-30} y={h} width={w + 60} height={22} rx={4} fill="#d8d2c0" />
      </g>
    );
  };

/** A person as a plain silhouette, standing at (x, y = feet), seen from behind. arm: the right arm raised (0..1). */
export const Visitor: React.FC<{x: number; y: number; s?: number; o?: number; lean?: number; arm?: number}> = ({x, y, s = 1, o = 1, lean = 0, arm = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={64} ry={10} fill="#000" opacity={0.35} />
    <g transform={`rotate(${lean})`}>
      <rect x={-26} y={-150} width={22} height={150} rx={8} fill="#232836" />
      <rect x={4} y={-150} width={22} height={150} rx={8} fill="#232836" />
      <path d="M-30,-300 C-50,-298 -56,-280 -56,-250 L-60,-130 L60,-130 L56,-250 C56,-280 50,-298 30,-300 Z" fill="#363e52" />
      <path d="M-54,-270 C-66,-230 -68,-190 -62,-150" stroke="#363e52" strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d={`M54,-270 C${66 + arm * 20},${-230 - arm * 50} ${68 + arm * 30},${-190 - arm * 90} ${62 + arm * 40},${-150 - arm * 150}`} stroke="#363e52" strokeWidth={20} strokeLinecap="round" fill="none" />
      <rect x={-12} y={-318} width={24} height={24} fill="#2b3142" />
      <ellipse cx={0} cy={-346} rx={30} ry={34} fill="#2b3142" />
    </g>
  </g>
);

/** A boxed state: a parcel in the state's colour, with its name on the side. Centred on (x, y). hollow: only its outline. */
export const Parcel: React.FC<{x: number; y: number; k: StateKey; s?: number; o?: number; rot?: number; name?: string; hollow?: boolean}> = ({x, y, k, s = 1, o = 1, rot = 0, name, hollow}) => {
  const c = ST[k];
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      {hollow ? <rect x={-80} y={-60} width={160} height={120} rx={8} fill="none" stroke={c} strokeWidth={4} strokeDasharray="12 8" /> : <>
        <ellipse cx={0} cy={66} rx={92} ry={12} fill="#000" opacity={0.35} />
        <path d="M-80,-40 L-40,-70 L120,-70 L80,-40 Z" fill={lt(c, 0.25)} />
        <path d="M80,-40 L120,-70 L120,30 L80,60 Z" fill={dk(c, 0.3)} />
        <rect x={-80} y={-40} width={160} height={100} fill={c} />
        <rect x={-8} y={-40} width={16} height={100} fill={dk(c, 0.18)} opacity={0.6} />
        <path d="M-8,-40 L32,-70 L48,-70 L8,-40 Z" fill={dk(c, 0.15)} opacity={0.6} />
        {name ? <text x={0} y={30} textAnchor="middle" fontFamily={mono} fontSize={name.length > 8 ? 18 : 24} fontWeight={700} fill="#1b1a17">{name}</text> : null}
      </>}
    </g>
  );
};

/** A hand reaching down from above: (x, y) is where it grips. grip 0 open, 1 closed. */
export const Hand: React.FC<{x: number; y: number; s?: number; o?: number; grip?: number}> = ({x, y, s = 1, o = 1, grip = 0}) => {
  const sp = lerp(26, 14, grip);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-46} y={-420} width={92} height={260} rx={30} fill="#3a4256" />
      <rect x={-50} y={-180} width={100} height={26} rx={10} fill="#2b3142" />
      <path d="M-44,-158 C-50,-110 -46,-70 -30,-50 L30,-50 C46,-70 50,-110 44,-158 Z" fill="#d9b48f" />
      {[-1.5, -0.5, 0.5, 1.5].map((k, i) => <rect key={i} x={k * sp - 9} y={-66} width={18} height={lerp(70, 54, grip) - Math.abs(k) * 6} rx={9} fill={i % 2 ? '#cfa780' : '#d9b48f'} stroke="#a77f5c" strokeWidth={1.5} />)}
      <rect x={38} y={-120} width={18} height={60} rx={9} fill="#cfa780" stroke="#a77f5c" strokeWidth={1.5} transform={`rotate(${-20 + 30 * grip} 47 -120)`} />
    </g>
  );
};

/** The spring flag that keeps a compartment from being bare: hinged at (x, y), lying flat (up 0) or standing (up 1). */
export const NoneFlag: React.FC<{x: number; y: number; up: number; s?: number; o?: number}> = ({x, y, up, s = 1, o = 1}) => {
  const a = lerp(0, -90, clamp01(up));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-14} y={-8} width={28} height={16} rx={4} fill="#8a6524" />
      <g transform={`rotate(${a})`}>
        <rect x={0} y={-4} width={150} height={8} rx={4} fill="#c9ccd4" />
        <path d="M70,-4 L150,-4 L150,-70 L70,-70 Z" fill={C.teal} />
        <g transform={`translate(110,-37) rotate(${-a})`}><text x={0} y={8} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill="#0f2a26">None</text></g>
      </g>
      <circle r={9} fill="#f0cf7c" />
    </g>
  );
};

/** The grid of answers: one row per state, one column per method; each cell shows the state it hands back.
    cells[r][c] is a state key, or '' for "an empty string" and 'text' for the post's text. p[r][c] reveals a cell.
    cutRows / cutCols pull the grid apart along its rows or its columns (0..1). */
export const GRID_ROWS: StateKey[] = ['draft', 'review', 'pub'];
export const GRID_NAMES = ['Draft', 'PendingReview', 'Published'];
export const AnswerGrid: React.FC<{x: number; y: number; cols: string[]; cells: string[][]; p?: number[][]; cw?: number; ch?: number; lw?: number; cutRows?: number; cutCols?: number; o?: number; ring?: [number, number] | null; ringP?: number; dimOthers?: number; scale?: number; glow?: {r: number; c: number; p: number; color?: string}[]}> =
  ({x, y, cols, cells, p, cw = 250, ch = 104, lw = 290, cutRows = 0, cutCols = 0, o = 1, ring = null, ringP = 1, dimOthers = 0, scale = 1, glow = []}) => {
    const gapR = 46 * cutRows, gapC = 46 * cutCols;
    const cx = (c: number) => lw + c * (cw + gapC), cy = (r: number) => 60 + r * (ch + gapR);
    const name = (k: string) => k === 'draft' ? 'Draft' : k === 'review' ? 'Pending' : k === 'pub' ? 'Published' : k === 'text' ? 'the text' : '""';
    const col = (k: string) => k in ST ? ST[k as StateKey] : k === 'text' ? ST.pub : '#5a6070';
    return (
      <g transform={`translate(${x},${y}) scale(${scale})`} opacity={o}>
        {cols.map((t, c) => <text key={c} x={cx(c) + cw / 2} y={36} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill={C.blue}>{t}</text>)}
        {GRID_ROWS.map((k, r) => (
          <g key={r}>
            <rect x={0} y={cy(r) + 6} width={lw - 16} height={ch - 12} rx={10} fill={rgba(ST[k], 0.14)} stroke={ST[k]} strokeWidth={2.5} />
            <text x={18} y={cy(r) + ch / 2 + 9} fontFamily={mono} fontSize={GRID_NAMES[r].length > 10 ? 25 : 27} fontWeight={700} fill={ST[k]}>{GRID_NAMES[r]}</text>
            {cols.map((_, c) => {
              const v = cells[r][c], q = p ? p[r][c] : 1;
              const dim = ring && !(ring[0] === r && ring[1] === c) ? 1 - 0.65 * dimOthers : 1;
              return (
                <g key={c} opacity={dim}>
                  <rect x={cx(c) + 6} y={cy(r) + 6} width={cw - 12} height={ch - 12} rx={10} fill="#1b1e25" stroke={C.line} strokeWidth={2} />
                  {q > 0 ? <g opacity={q}>
                    <rect x={cx(c) + 6} y={cy(r) + 6} width={(cw - 12) * q} height={ch - 12} rx={10} fill={col(v)} opacity={v === '' ? 0.35 : 0.9} />
                    <text x={cx(c) + cw / 2} y={cy(r) + ch / 2 + 9} textAnchor="middle" fontFamily={v === '' ? mono : FONT} fontSize={26} fontWeight={800} fill={v === '' ? C.text : '#15171c'}>{name(v)}</text>
                  </g> : null}
                </g>
              );
            })}
          </g>
        ))}
        {glow.map((g, i) => g.p > 0 ? <rect key={'g' + i} x={cx(g.c) + 1} y={cy(g.r) + 1} width={cw - 2} height={ch - 2} rx={13} fill="none" stroke={g.color ?? C.text} strokeWidth={6} opacity={g.p} /> : null)}
        {ring ? <rect x={cx(ring[1]) - 4} y={cy(ring[0]) - 4} width={cw + 8} height={ch + 8} rx={14} fill="none" stroke={C.text} strokeWidth={6} strokeDasharray={`${(cw + ch) * 2.2 * ringP} 2000`} /> : null}
      </g>
    );
  };
