// The Datasheet Is the API: this video's recurring elements (the board, the schedule, the Triceratops and its
// datasheet, the scope panel) and its pharmacy world (paper leaflets, pads, labels, stickers, a dosing syringe).
// Flat, thin-outlined icons; SVG groups are drawn round their centre unless a component says otherwise.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

/** Label paper: the pharmacy's paper things (leaflets, datasheet pages, pad, label, sticker backing, slips). */
export const PAPER = '#efe9dc';
/** Ink on paper. */
export const INK = '#2b2721';
export const INK2 = '#6e675c';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export {CL, interpolate};

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag as a plain inline element. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 30, solid, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** A path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string; cap?: 'round' | 'butt'}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none', cap = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap={cap} />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap={cap} strokeLinejoin="round" />;
};

/** SVG text. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'middle', o = 1, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontWeight={w} fontSize={s} textAnchor={a} opacity={o}>{children}</text>
);

/** Green tick / red cross marks (drawn, so they never depend on a glyph). */
export const Tick: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 1, c = C.green, p = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={clamp01(p * 2)}>
    <path d="M-14,0 L-4,11 L16,-12" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60 60" strokeDashoffset={60 * (1 - clamp01(p))} />
  </g>
);
export const Cross: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 1, c = C.red, p = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={clamp01(p * 2)}>
    <path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke={c} strokeWidth={6} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- the pharmacy's paper
/** A sheet of label paper (HTML), with ink text inside. */
export const Paper: React.FC<{x?: number; y?: number; w: number; h?: number; edge?: string; r?: number; pad?: number | string; rot?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x = 0, y = 0, w, h, edge, r = 8, pad = 0, rot = 0, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: PAPER, borderRadius: r, padding: pad, color: INK, fontFamily: FONT,
    boxShadow: '0 16px 40px rgba(0,0,0,0.45)', borderLeft: edge ? `10px solid ${edge}` : undefined, transform: rot ? `rotate(${rot}deg)` : undefined, ...style}}>{children}</div>
);

/** Grey lines standing for a paragraph of text on paper. */
export const Lines: React.FC<{n: number; w: number; gap?: number; h?: number; c?: string; seed?: number; o?: number}> = ({n, w, gap = 16, h = 7, c = 'rgba(43,39,33,0.28)', seed = 1, o = 1}) => (
  <div style={{opacity: o}}>
    {Array.from({length: n}, (_, i) => (
      <div key={i} style={{height: h, borderRadius: h / 2, background: c, width: i === n - 1 ? w * 0.55 : w * (0.82 + 0.18 * Math.abs(Math.sin(seed * 7 + i * 3.1))), marginBottom: gap - h}} />
    ))}
  </div>
);

/** A round auxiliary sticker (HTML), pressed on with a spring. */
export const Sticker: React.FC<{x: number; y: number; at: K; c: string; t: string; r?: number; rot?: number; arrow?: number}> = ({x, y, at, c, t, r = 74, rot = -10, arrow = 0}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 0, {damping: 11, stiffness: 170});
  return (
    <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: c, border: `6px solid ${PAPER}`, boxShadow: '0 10px 26px rgba(0,0,0,0.5)', boxSizing: 'border-box',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `rotate(${rot}deg) scale(${lerp(1.5, 1, p)})`, opacity: clamp01(p * 2)}}>
      <div style={{...txt(r * 0.36, 900, INK), textAlign: 'center', lineHeight: 1.0, whiteSpace: 'normal', width: r * 1.6}}>{t}</div>
      {arrow > 0 ? <div style={{...txt(r * 0.38, 900, INK), opacity: arrow, marginTop: 2}}>↓</div> : null}
    </div>
  );
};

/** The graduated oral dosing syringe (SVG, horizontal; tip on the right). level 0..1 is the plunger draw; marks lit by index. */
export const Syringe: React.FC<{x: number; y: number; level: number; marks?: string[]; lit?: (number | string)[]; s?: number}> = ({x, y, level, marks = [], lit = [], s = 1}) => {
  const L = 420, H = 64, N = 5;
  const fx = -L / 2 + 24 + level * (L - 48);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* liquid drawn in */}
      <rect x={-L / 2 + 6} y={-H / 2 + 6} width={Math.max(0, L - 12) * level} height={H - 12} fill={rgba(C.gold, 0.35)} transform={`translate(${(L - 12) * (1 - level)},0)`} />
      <rect x={-L / 2} y={-H / 2} width={L} height={H} rx={14} fill="none" stroke={PAPER} strokeWidth={4} />
      <path d={`M${L / 2},-12 L${L / 2 + 50},-6 L${L / 2 + 50},6 L${L / 2},12`} fill="none" stroke={PAPER} strokeWidth={4} strokeLinejoin="round" />
      {Array.from({length: N}, (_, i) => {
        const mx = L / 2 - 30 - (i + 1) * ((L - 60) / N);
        const col = lit[i] ? (typeof lit[i] === 'string' ? lit[i] as string : C.gold) : rgba(PAPER, 0.7);
        return (
          <g key={i}>
            <line x1={mx} y1={-H / 2} x2={mx} y2={-H / 2 + 22} stroke={col} strokeWidth={4} />
            {marks[i] ? <text x={mx} y={-H / 2 - 14} fill={col} fontFamily={MONO} fontSize={24} fontWeight={700} textAnchor="middle">{marks[i]}</text> : null}
          </g>
        );
      })}
      {/* plunger: rod out to the left */}
      <g transform={`translate(${L / 2 - 30 - level * (L - 60)},0)`}>
        <rect x={-10} y={-H / 2 + 4} width={14} height={H - 8} rx={4} fill={C.slate} />
        <line x1={-10} y1={0} x2={-10 - 150} y2={0} stroke={C.slate} strokeWidth={10} />
        <rect x={-10 - 160} y={-30} width={14} height={60} rx={5} fill={C.slate} />
      </g>
      {void fx}
    </g>
  );
};

// ---------------------------------------------------------------- the board (recurring 1)
/** Anchor points of the board's parts, local to its centre at s = 1. */
export const BP = {led: [-300, -95], btn: [-300, 95], sens: [300, -95], mot: [300, 95]} as Record<string, [number, number]>;
const PIN_Y = [-80, -48, -16, 16, 48, 80];
export const Board: React.FC<{x: number; y: number; s?: number; o?: number; pins?: number; led?: number; btn?: number; sens?: number; mot?: number; lit?: number; litC?: string; ang?: number; ring?: number; children?: React.ReactNode}> =
  ({x, y, s = 1, o = 1, pins = 1, led = 1, btn = 1, sens = 1, mot = 1, lit = 0, litC = C.green, ang = 0, ring = 0, children}) => {
    const wire = (from: [number, number], to: [number, number], p: number) => {
      const d = `M${from[0]},${from[1]} L${(from[0] + to[0]) / 2},${from[1]} L${(from[0] + to[0]) / 2},${to[1]} L${to[0]},${to[1]}`;
      return <Draw d={d} p={p} c={C.copper} w={4} len={500} />;
    };
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        {/* pins */}
        {PIN_Y.map((py, i) => (
          <g key={i} opacity={clamp01(pins * 6 - i)}>
            <rect x={-118} y={py - 7} width={30} height={14} rx={3} fill={C.copper} />
            <rect x={88} y={py - 7} width={30} height={14} rx={3} fill={C.copper} />
          </g>
        ))}
        {/* wires to the parts */}
        {wire([-118, -80], [BP.led[0] + 40, BP.led[1]], led)}
        {wire([-118, 80], [BP.btn[0] + 40, BP.btn[1]], btn)}
        {wire([118, -80], [BP.sens[0] - 40, BP.sens[1]], sens)}
        {wire([118, 80], [BP.mot[0] - 46, BP.mot[1]], mot)}
        <rect x={-90} y={-110} width={180} height={220} rx={16} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={5} />
        <circle cx={-62} cy={-82} r={7} fill={C.slate} />
        <rect x={-46} y={-46} width={92} height={92} rx={8} fill="none" stroke={rgba(C.slate, 0.5)} strokeWidth={3} />
        {/* LED */}
        <g transform={`translate(${BP.led[0]},${BP.led[1]})`} opacity={clamp01(led * 2)}>
          {lit > 0 ? <circle r={44} fill={rgba(litC, 0.28 * lit)} /> : null}
          <path d="M-22,14 L-22,-6 A22,22 0 0 1 22,-6 L22,14 Z" fill={lit > 0 ? mix(rgba(C.slate, 0.15), litC, lit) : rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
          <rect x={-28} y={14} width={56} height={8} rx={3} fill={C.slate} />
          <line x1={22} y1={18} x2={40} y2={18} stroke={C.copper} strokeWidth={4} />
          {ring > 0 ? <circle r={50} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="330 330" strokeDashoffset={330 * (1 - ring)} transform="rotate(-90)" /> : null}
        </g>
        {/* button */}
        <g transform={`translate(${BP.btn[0]},${BP.btn[1]})`} opacity={clamp01(btn * 2)}>
          <rect x={-26} y={-26} width={52} height={52} rx={8} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
          <circle r={14} fill={rgba(C.slate, 0.5)} stroke={C.slate} strokeWidth={3} />
          <line x1={26} y1={0} x2={40} y2={0} stroke={C.copper} strokeWidth={4} />
        </g>
        {/* sensor */}
        <g transform={`translate(${BP.sens[0]},${BP.sens[1]})`} opacity={clamp01(sens * 2)}>
          <rect x={-30} y={-22} width={60} height={44} rx={6} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
          <path d="M-16,0 Q-8,-12 0,0 T16,0" fill="none" stroke={C.slate} strokeWidth={3} />
          <line x1={-30} y1={0} x2={-40} y2={0} stroke={C.copper} strokeWidth={4} />
        </g>
        {/* motor */}
        <g transform={`translate(${BP.mot[0]},${BP.mot[1]})`} opacity={clamp01(mot * 2)}>
          <circle r={38} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
          <circle r={8} fill={C.slate} />
          <line x1={0} y1={0} x2={30 * Math.cos((ang - 90) * Math.PI / 180)} y2={30 * Math.sin((ang - 90) * Math.PI / 180)} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
          <line x1={-38} y1={0} x2={-46} y2={0} stroke={C.copper} strokeWidth={4} />
        </g>
        {children}
      </g>
    );
  };

/** A small dev kit: a board with its own copper header pins. */
export const DevKit: React.FC<{x: number; y: number; s?: number; o?: number; c?: string; blink?: number}> = ({x, y, s = 1, o = 1, c = C.slate, blink = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-44} width={140} height={88} rx={8} fill={rgba(c, 0.14)} stroke={c} strokeWidth={4} />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-56 + i * 15} y={-38} width={8} height={10} fill={C.copper} />)}
    {Array.from({length: 8}, (_, i) => <rect key={'b' + i} x={-56 + i * 15} y={28} width={8} height={10} fill={C.copper} />)}
    <rect x={-22} y={-18} width={44} height={36} rx={4} fill={rgba(c, 0.35)} stroke={c} strokeWidth={3} />
    <circle cx={46} cy={0} r={7} fill={blink > 0 ? mix(C.bg, C.green, blink) : C.bg} stroke={c} strokeWidth={2.5} />
  </g>
);

/** A slate chip outline (no names, no logos). */
export const Chip: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; c?: string; pins?: number; fill?: number; dash?: boolean; children?: React.ReactNode}> = ({x, y, w = 120, h = 120, o = 1, c = C.slate, pins = 4, fill = 0.14, dash, children}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {Array.from({length: pins}, (_, i) => {
      const t = (i + 1) / (pins + 1);
      return (
        <g key={i}>
          <rect x={-w / 2 - 14} y={-h / 2 + t * h - 4} width={14} height={8} fill={C.copper} />
          <rect x={w / 2} y={-h / 2 + t * h - 4} width={14} height={8} fill={C.copper} />
          <rect x={-w / 2 + t * w - 4} y={-h / 2 - 14} width={8} height={14} fill={C.copper} />
          <rect x={-w / 2 + t * w - 4} y={h / 2} width={8} height={14} fill={C.copper} />
        </g>
      );
    })}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={rgba(c, fill)} stroke={c} strokeWidth={4} strokeDasharray={dash ? '10 8' : undefined} />
    {children}
  </g>
);

/** A flat, faceless role icon: a rounded head-and-shoulders shape. */
export const Role: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.slate, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-34} r={22} fill={rgba(c, 0.2)} stroke={c} strokeWidth={4} />
    <path d="M-40,40 C-40,0 40,0 40,40 Z" fill={rgba(c, 0.2)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/** The small blue "you" cursor (an arrow pointer). */
export const Cursor: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.blue, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,0 L0,40 L11,30 L19,48 L26,45 L18,27 L32,27 Z" fill={c} stroke={C.bg} strokeWidth={2.5} strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- the schedule (recurring 2)
export type Own = 'all' | 'hw' | 'sw' | 'hs' | 'mfg';
export const OWN: Record<Own, {c: string; t: string}> = {all: {c: PAPER, t: 'All'}, hw: {c: C.slate, t: 'HW'}, sw: {c: C.blue, t: 'SW'}, hs: {c: C.slate, t: 'HW + SW'}, mfg: {c: '#7d8492', t: 'MFG'}};
/** Rows: [label, owner, start week, end week, milestones (weeks)]. A row with a == b is a milestone row. */
export const ROWS: [string, Own, number, number, number[]][] = [
  ['requirements gathering', 'all', 0, 4, []],
  ['system design', 'all', 3, 8, []],
  ['component selection', 'hw', 6, 10, []],
  ['dev kit prototypes built', 'hw', 8, 11, []],
  ['bring up', 'hs', 10, 13, []],
  ['dev kit prototesting', 'sw', 12, 24, []],
  ['schematic capture', 'hw', 10, 16, []],
  ['schematic review', 'hw', 15.5, 15.5, [15.5]],
  ['kitting of components', 'mfg', 15.5, 22, []],
  ['boards in layout', 'hw', 15.5, 20, []],
  ['fab and assembly', 'hw', 20, 24, []],
  ['engineering prototype boards back', 'hw', 24, 24, [24]],
  ['board power testing', 'hw', 24, 26, []],
  ['board bring up, peripherals working', 'hs', 25, 29, []],
  ['software development', 'sw', 26, 39, [31, 35, 39]],
  ['manufacturing software', 'sw', 33, 38, [38]],
  ['production start', 'mfg', 38, 44, [38, 41, 44]],
];
export const WEEKS = 45;
export type BarSt = {g?: number; dx?: number; ext?: number; da?: number; o?: number; glow?: number; gc?: string; c?: string; ms?: number[]; lo?: number};
/** Geometry of the schedule placed at (x, y) with width w (labels inside the first lw px). */
export const schedGeo = (x: number, y: number, w: number, rowH: number, lw: number) => ({
  px: (wk: number) => x + lw + (wk / WEEKS) * (w - lw), ry: (i: number) => y + i * rowH, rowH, x, y, w, lw, H: ROWS.length * rowH,
});
let patId = 0;
/** The schedule: rows, owner-styled bars, ◆ milestones. st(i) gives each row's state (grow, offsets, opacity). */
export const Sched: React.FC<{x: number; y: number; w: number; rowH?: number; lw?: number; st: (i: number) => BarSt; labels?: number; s?: number; grid?: number; uid?: string}> =
  ({x, y, w, rowH = 40, lw = 470, st, labels = 1, s = 24, grid = 1, uid = 'g'}) => {
    const G = schedGeo(x, y, w, rowH, lw);
    const id = `pat-${uid}`;
    void patId;
    return (
      <g>
        <defs>
          <pattern id={id + 'h'} width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={12} height={12} fill={rgba('#7d8492', 0.35)} /><line x1={0} y1={0} x2={0} y2={12} stroke="#9aa0ad" strokeWidth={5} />
          </pattern>
          <pattern id={id + 's'} width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={11} height={22} fill={C.slate} /><rect x={11} width={11} height={22} fill={C.blue} />
          </pattern>
        </defs>
        {grid > 0 ? (
          <g opacity={grid}>
            {Array.from({length: 10}, (_, i) => <line key={i} x1={G.px(i * 4.5)} y1={y - 6} x2={G.px(i * 4.5)} y2={y + G.H} stroke={rgba(C.line, 0.55)} strokeWidth={1.5} />)}
            <line x1={x + lw} y1={y + G.H + 4} x2={x + w} y2={y + G.H + 4} stroke={C.dim} strokeWidth={2.5} />
          </g>
        ) : null}
        {ROWS.map(([t, own, a, b, ms], i) => {
          const q = st(i);
          const g = q.g ?? 0, o = q.o ?? 1;
          const top = G.ry(i) + rowH * 0.2, bh = rowH * 0.6;
          const dx = q.dx ?? 0, da = q.da ?? 0;
          const xa = G.px(a + dx + da), xb = G.px(a + dx + da + (b + (q.ext ?? 0) - a - da) * g);
          const col = q.c || OWN[own].c;
          const fill = own === 'mfg' ? `url(#${id}h)` : own === 'hs' ? `url(#${id}s)` : own === 'all' ? rgba(PAPER, 0.08) : rgba(col, 0.85);
          return (
            <g key={i} opacity={o}>
              {labels > 0 ? <text x={x + lw - 16} y={G.ry(i) + rowH * 0.66} textAnchor="end" fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={s} opacity={(q.lo ?? 1) * labels * clamp01(g * 4 + (q.ms && q.ms.length ? 1 : 0))}>{t}</text> : null}
              {a !== b && g > 0 ? (
                <g>
                  {q.glow ? <rect x={xa - 6} y={top - 6} width={Math.max(0, xb - xa) + 12} height={bh + 12} rx={10} fill="none" stroke={q.gc || C.gold} strokeWidth={4} opacity={q.glow} /> : null}
                  <rect x={xa} y={top} width={Math.max(0, xb - xa)} height={bh} rx={6} fill={fill} stroke={own === 'all' ? PAPER : own === 'mfg' ? '#9aa0ad' : 'none'} strokeWidth={own === 'all' || own === 'mfg' ? 2.5 : 0} />
                </g>
              ) : null}
              {(q.ms ?? []).map((m, k) => {
                const mx = G.px(m + dx), my = G.ry(i) + rowH / 2;
                return <rect key={k} x={mx - 11} y={my - 11} width={22} height={22} fill={C.gold} stroke={C.bg} strokeWidth={2} transform={`rotate(45 ${mx} ${my})`} />;
              })}
            </g>
          );
        })}
      </g>
    );
  };

/** The owner legend (HTML), swatches in a row. */
export const Legend: React.FC<{x: number; y: number; pulse?: number; s?: number}> = ({x, y, pulse = 0, s = 24}) => {
  const items: [Own, string][] = [['sw', 'SW'], ['hw', 'HW'], ['hs', 'HW + SW'], ['mfg', 'MFG'], ['all', 'All']];
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 26, alignItems: 'center'}}>
      {items.map(([k, t], i) => {
        const bg = k === 'hs' ? `repeating-linear-gradient(45deg, ${C.slate} 0 8px, ${C.blue} 8px 16px)` : k === 'mfg' ? `repeating-linear-gradient(45deg, #9aa0ad 0 4px, ${rgba('#7d8492', 0.35)} 4px 10px)` : k === 'all' ? 'transparent' : OWN[k].c;
        const sc = 1 + 0.3 * bump(clamp01(pulse * 1.6 - i * 0.15));
        return (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{width: 40, height: 20, borderRadius: 5, background: bg, border: k === 'all' ? `2.5px solid ${PAPER}` : undefined, transform: `scale(${sc})`}} />
            <span style={txt(s, 700, C.text)}>{t}</span>
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- the Triceratops (recurring 3)
/** The flat triceratops icon, facing right, centred on its body. legs: lift 0..1 for [FT1, FT2, HND1, HND2];
    lit: gold amount per leg; holes 0..1 opens two fenestrae in the frill; frill 0..1 fades the frill to an outline. */
export const Trike: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; legs?: number[]; lit?: number[]; holes?: number; frill?: number; big?: boolean; leads?: number; horn?: number}> =
  ({x, y, s = 1, c = C.slate, o = 1, legs = [0, 0, 0, 0], lit = [0, 0, 0, 0], holes = 0, frill = 1, big, leads = 0, horn = 0}) => {
    // leg x positions: FT2 (far hind), FT1 (near hind), HND2 (far fore), HND1 (near fore)
    const LX = [-52, -78, 58, 34];
    const far = [false, true, false, true];
    const fr = big ? 74 : 54;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        {/* far legs first */}
        {[1, 3, 0, 2].map(i => {
          const lift = legs[i] ?? 0;
          const col = mix(c, C.gold, lit[i] ?? 0);
          return (
            <g key={i} transform={`translate(${LX[i]},${-16 * lift})`} opacity={far[i] ? 0.75 : 1}>
              <rect x={-14} y={22} width={28} height={64} rx={9} fill={far[i] ? rgba(col, 0.35) : rgba(col, 0.28)} stroke={col} strokeWidth={4} />
              {leads > 0 ? <line x1={0} y1={86 + 16 * lift} x2={0} y2={86 + 16 * lift + 36 * leads} stroke={C.copper} strokeWidth={5} /> : null}
            </g>
          );
        })}
        {/* tail */}
        <path d="M-96,-6 C-140,-4 -180,14 -210,30 C-176,26 -140,22 -96,26 Z" fill={rgba(c, 0.2)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
        {/* frill */}
        <g opacity={1}>
          <circle cx={108} cy={-46} r={fr} fill={mix(C.bg, c, 0.22 * frill)} stroke={c} strokeWidth={4} />
          {holes > 0 ? (
            <g>
              <ellipse cx={100 - fr * 0.25} cy={-46 - fr * 0.42} rx={11 * holes} ry={8 * holes} fill={C.bg} stroke={c} strokeWidth={3} />
              <ellipse cx={108 + fr * 0.1} cy={-46 - fr * 0.6} rx={10 * holes} ry={7 * holes} fill={C.bg} stroke={c} strokeWidth={3} />
            </g>
          ) : null}
        </g>
        {/* body */}
        <ellipse cx={0} cy={0} rx={112} ry={50} fill={mix(C.bg, c, 0.25)} stroke={c} strokeWidth={4} />
        {/* head */}
        <path d="M100,-36 C140,-40 170,-20 182,6 C168,14 140,20 112,16 C100,4 96,-20 100,-36 Z" fill={mix(C.bg, c, 0.3)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
        {/* horns: two brow horns and a nose horn */}
        <path d="M134,-30 L196,-62 L142,-18 Z" fill={mix(rgba(c, 0.4), C.gold, horn)} stroke={mix(c, C.gold, horn)} strokeWidth={3} strokeLinejoin="round" />
        <path d="M120,-30 L176,-70 L128,-20 Z" fill={mix(rgba(c, 0.3), C.gold, horn)} stroke={mix(c, C.gold, horn)} strokeWidth={3} strokeLinejoin="round" opacity={0.8} />
        <path d="M172,-4 L190,-24 L182,4 Z" fill={rgba(c, 0.4)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
      </g>
    );
  };

/** Pin geometry of the Triceratops chip, local to its centre (360 × 220 outline). [name, barred, x, y, side] */
export const TPINS: [string, boolean, number, number, 'b' | 'r' | 't' | 'l', string][] = [
  ['FT1', true, -160, 110, 'b', '1'], ['FT2', true, -70, 110, 'b', '2'], ['HND1', true, 70, 110, 'b', '3'], ['HND2', true, 160, 110, 'b', '4'],
  ['VIN', false, 180, 30, 'r', '5'], ['HORN', false, 120, -110, 't', '6'], ['GND', false, -180, 0, 'l', '7'],
];
/** A pin name with an optional bar over it (SVG, mono). */
export const Barred: React.FC<{x: number; y: number; t: string; bar?: number; s?: number; c?: string; barC?: string; a?: 'start' | 'middle' | 'end'; o?: number}> = ({x, y, t, bar = 0, s = 30, c = C.text, barC = C.lilac, a = 'middle', o = 1}) => {
  const W = t.length * s * 0.6;
  const x0 = a === 'middle' ? x - W / 2 : a === 'end' ? x - W : x;
  return (
    <g opacity={o}>
      <text x={x} y={y} fill={c} fontFamily={MONO} fontWeight={700} fontSize={s} textAnchor={a}>{t}</text>
      {bar > 0 ? <line x1={x0} y1={y - s * 0.86} x2={x0 + W * bar} y2={y - s * 0.86} stroke={barC} strokeWidth={4} strokeLinecap="round" /> : null}
    </g>
  );
};
/** The Triceratops as a chip outline with seven copper pins. pins 0..1 grows them in order; names[i] 0..1; bars 0..1. */
export const TriChip: React.FC<{x: number; y: number; s?: number; o?: number; pins?: number[]; names?: number[]; bar?: number; barGlow?: number; ghost?: number; nameOver?: Record<number, React.ReactNode>; lit?: number[]}> =
  ({x, y, s = 1, o = 1, pins = [1, 1, 1, 1, 1, 1, 1], names = [1, 1, 1, 1, 1, 1, 1], bar = 1, barGlow = 0, ghost = 1, nameOver = {}, lit = []}) => (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-180} y={-110} width={360} height={220} rx={22} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={5} />
      <g opacity={0.35 * ghost}><Trike x={-6} y={4} s={0.62} c={C.slate} /></g>
      {TPINS.map(([n, b, px, py, sd, num], i) => {
        const p = pins[i] ?? 1;
        const L = 46 * p;
        const lc = (lit[i] ?? 0) > 0 ? mix(C.copper, C.gold, lit[i]) : C.copper;
        const r = sd === 'b' ? <rect x={px - 9} y={py} width={18} height={L} fill={lc} /> : sd === 't' ? <rect x={px - 9} y={py - L} width={18} height={L} fill={lc} />
          : sd === 'r' ? <rect x={px} y={py - 9} width={L} height={18} fill={lc} /> : <rect x={px - L} y={py - 9} width={L} height={18} fill={lc} />;
        const nx = sd === 'b' ? px : sd === 't' ? px : sd === 'r' ? px + 62 : px - 62;
        const ny = sd === 'b' ? py + 92 : sd === 't' ? py - 62 : py + 11;
        const a = sd === 'r' ? 'start' : sd === 'l' ? 'end' : 'middle';
        const no = names[i] ?? 1;
        return (
          <g key={i}>
            {p > 0 ? r : null}
            {p > 0.6 ? <text x={sd === 'b' ? px : sd === 't' ? px - 26 : sd === 'r' ? px + 23 : px - 23} y={sd === 'b' ? py + 32 : sd === 't' ? py - 14 : py - 16} fill={C.dim} fontFamily={MONO} fontSize={22} fontWeight={700} textAnchor={sd === 'l' ? 'end' : sd === 'r' ? 'start' : 'middle'}>{num}</text> : null}
            {no > 0 ? (nameOver[i] !== undefined ? <g opacity={no}>{nameOver[i]}</g> : <Barred x={nx} y={ny} t={n} bar={b ? bar : 0} s={30} a={a as any} o={no} barC={mix(C.lilac, '#e3d8ff', barGlow)} />) : null}
          </g>
        );
      })}
    </g>
  );

export const FEATURES = ['Ceratopsidae genus', 'Three-hoofed hands', 'No fenestrae frills', 'Ultrasmall brain', 'Supply range: 2.7 V to 5 V'];
export const DESCRIPTION = 'Triceratops is a genus of herbivorous ceratopsid dinosaur that lived during the late Maastrichtian stage of the Late Cretaceous Period, around 68 to 65 million years ago in what is now North America.';
/** The Triceratops datasheet front page (HTML, label paper). Parts appear by their 0..1 amounts. */
export const FrontPage: React.FC<{x: number; y: number; w?: number; h?: number; maker?: number; nums?: number; title?: number; feat?: number; featN?: number; desc?: number; diag?: number; grey?: number; descLit?: number; dense?: number; featCustom?: React.ReactNode; featBody?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w = 820, h = 640, maker = 1, nums = 1, title = 1, feat = 1, featN = 5, desc = 1, diag = 1, grey = 0, descLit = 0, dense = 0, featCustom, featBody = 1, children, style}) => {
    const colW = (w - 84) / 2;
    return (
      <Paper x={x} y={y} w={w} h={h} style={style}>
        <div style={{position: 'absolute', left: 30, top: 22, right: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16}}>
          <span style={{...txt(w < 700 ? 26 : 30, 800, INK), opacity: maker}}>Dino Industries</span>
          <span style={{...txt(24, 700, INK2, w >= 700), opacity: nums}}>T. HORRIDUS · T. PRORSUS</span>
        </div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 74, height: 58, borderRadius: 6, background: INK, opacity: title, display: 'flex', alignItems: 'center', paddingLeft: 20}}>
          <span style={txt(36, 800, PAPER)}>Analog Triceratops</span>
        </div>
        <div style={{position: 'absolute', left: 30, top: 154, width: colW, opacity: feat * (1 - 0.6 * grey), filter: grey > 0 ? `grayscale(${grey})` : undefined}}>
          <div style={{...txt(28, 800, INK), borderBottom: `2px solid ${INK}`, paddingBottom: 4, marginBottom: 10}}>Features</div>
          {featCustom ?? <div style={{opacity: featBody}}>{FEATURES.slice(0, featN).map((f, i) => (
            <div key={i} style={{display: 'flex', gap: 10, marginBottom: 8}}>
              <span style={txt(25, 800, INK)}>•</span><span style={{...txt(25, 600, INK), whiteSpace: 'normal'}}>{f}</span>
            </div>
          ))}</div>}
        </div>
        <div style={{position: 'absolute', left: 54 + colW, top: 154, width: colW, opacity: desc}}>
          <div style={{...txt(28, 800, INK), borderBottom: `2px solid ${INK}`, paddingBottom: 4, marginBottom: 12}}>Description</div>
          <Lines n={6} w={colW} gap={lerp(19, 14, dense)} h={8} c={descLit > 0 ? `rgba(43,39,33,${lerp(0.28, 0.6, descLit)})` : 'rgba(43,39,33,0.28)'} seed={3} />
          <div style={{marginTop: 20, height: h - 154 - 250, border: `2.5px dashed ${INK2}`, borderRadius: 8, opacity: diag, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 8, boxSizing: 'border-box'}}>
            <span style={txt(22, 700, INK2)}>block diagram</span>
          </div>
        </div>
        {children}
      </Paper>
    );
  };

// ---------------------------------------------------------------- the scope panel (recurring 4)
/** A step/ramp trace: pts are [t (0..1 across the panel), level (0 low .. 1 high)]; drawn up to t = upto. */
export const tracePath = (pts: [number, number][], x0: number, w: number, yHi: number, yLo: number, upto = 1) => {
  const out: string[] = [];
  const X = (t: number) => x0 + t * w, Y = (l: number) => lerp(yLo, yHi, l);
  for (let i = 0; i < pts.length; i++) {
    const [t, l] = pts[i];
    if (t > upto) {
      if (i > 0) {
        const [t0, l0] = pts[i - 1];
        const k = t === t0 ? 1 : (upto - t0) / (t - t0);
        out.push(`L${X(upto)},${Y(lerp(l0, l, clamp01(k)))}`);
      }
      break;
    }
    out.push(`${i ? 'L' : 'M'}${X(t)},${Y(l)}`);
  }
  return out.join(' ');
};
/** Builds square-wave points for a duty pattern: high from `on` to `off` in each period (fractions), periods n. */
export const squarePts = (n: number, on: number, off: number, t0 = 0, t1 = 1, base = 0): [number, number][] => {
  const pts: [number, number][] = [[t0, base]];
  const P = (t1 - t0) / n;
  for (let k = 0; k < n; k++) {
    const a = t0 + k * P + on * P, b = t0 + k * P + off * P;
    pts.push([a, base], [a, 1 - base], [b, 1 - base], [b, base]);
  }
  pts.push([t1, base]);
  return pts;
};
/** The scope panel: dark, a faint grid. Children in the same local frame (SVG). */
export const ScopePanel: React.FC<{x: number; y: number; w: number; h: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, o = 1, children}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={16} fill="#0f1218" stroke={C.line} strokeWidth={3} />
    {Array.from({length: Math.floor(w / 80) - 1}, (_, i) => <line key={'v' + i} x1={x + (i + 1) * 80} y1={y + 8} x2={x + (i + 1) * 80} y2={y + h - 8} stroke={rgba('#ffffff', 0.05)} strokeWidth={1.5} />)}
    {Array.from({length: Math.floor(h / 60) - 1}, (_, i) => <line key={'h' + i} x1={x + 8} y1={y + (i + 1) * 60} x2={x + w - 8} y2={y + (i + 1) * 60} stroke={rgba('#ffffff', 0.05)} strokeWidth={1.5} />)}
    {children}
  </g>
);
