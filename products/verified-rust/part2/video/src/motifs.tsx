// Down to Zero: this video's recurring pieces. The results strip (verdicts land here), the dot triangle,
// the fuel gauge, the staircase/ring, the lap track, dominoes, paper fact tags, the termination switch,
// the pause question, and small layout helpers. The shared kit (kit.tsx, verus.tsx, fx.tsx, lib.tsx) is
// used as is.
import React from 'react';
import {interpolate} from 'remotion';
import {C, M, FONT, MONO, rgba, useS, CL} from './kit';
import {Results} from './verus';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const txt = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});
export const mono = (s: number, c: string = C.text, w = 600): React.CSSProperties => ({fontFamily: MONO, fontSize: s, fontWeight: w, color: c, whiteSpace: 'pre'});

/** An absolutely placed block with explicit opacity and transform. */
export const Abs: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; tr?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, o = 1, tr, style, children}) =>
  o <= 0.001 ? null : <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, o), transform: tr, color: C.text, ...style}}>{children}</div>;

/** Fade in on a key and (optionally) out on another. */
export const vis = (S: ReturnType<typeof useS>, a: K, out?: K, dIn = 10, dOut = 10) => S.lin(a, dIn) * (out === undefined ? 1 : 1 - S.lin(out, dOut));

/** Index of the active key: the last of ks that is on, or -1. */
export const step = (S: ReturnType<typeof useS>, ks: K[]) => { let i = -1; ks.forEach((k, j) => { if (S.on(k)) i = j; }); return i; };

// ---------------------------------------------------------------- results strip (recurring element 3)
export type SItem = {
  at: K; until?: K; err?: string; src?: string; caret?: [number, number]; label?: string; results?: [number, number];
  extra?: {t: string; c?: string}[]; ok?: string; kind?: 'error' | 'warning';
};
/** The terminal strip at the bottom left of a code slide: the latest active item shows. Anchored by its bottom edge. */
export const Strip: React.FC<{x?: number; bottom?: number; w?: number; s?: number; items: SItem[]; pulse?: K}> = ({x = 100, bottom = 1000, w = 900, s = 22, items, pulse}) => {
  const S = useS();
  let cur: SItem | null = null, ci = -1;
  items.forEach((it, i) => { if (S.on(it.at) && (it.until === undefined || !S.on(it.until))) { cur = it; ci = i; } });
  if (!cur) return null;
  const it = cur as SItem;
  const p = S.ease(it.at, 10);
  const col = it.err ? (it.kind === 'warning' ? C.amber : M.bad) : M.ok;
  const pl = pulse !== undefined && S.on(pulse) ? Math.sin(Math.PI * cl01((S.f - S.at(pulse)) / 18)) : 0;
  const row = (k: string, c: React.ReactNode) => <div key={k} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: '#c9ced8'}}>{c}</div>;
  return (
    <div key={ci} style={{position: 'absolute', left: x, bottom: 1080 - bottom, width: w, opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(col, 0.55 + 0.45 * pl)}`, padding: `${s * 0.5}px ${s * 0.8}px`, boxShadow: `0 14px 36px rgba(0,0,0,0.5), 0 0 ${30 * pl}px ${rgba(col, 0.7 * pl)}`}}>
        {it.err ? row('m', <><span style={{color: col, fontWeight: 700}}>{it.kind || 'error'}</span><span style={{color: C.text, fontWeight: 700}}>: {it.err}</span></>) : null}
        {it.src !== undefined ? row('s', <><span style={{color: C.blue}}>{'   | '}</span>{it.src}</>) : null}
        {it.caret ? row('c', <><span style={{color: C.blue}}>{'   | '}</span>{' '.repeat(it.caret[0])}<span style={{color: col, fontWeight: 700}}>{'^'.repeat(Math.max(1, it.caret[1]))}{it.label ? ' ' + it.label : ''}</span></>) : null}
        {(it.extra || []).map((e, i) => row('x' + i, <span style={{color: e.c || '#c9ced8'}}>{e.t}</span>))}
        {it.results ? <div style={{marginTop: it.err ? s * 0.3 : 0}}><Results v={it.results[0]} e={it.results[1]} s={s} /></div> : null}
        {it.ok ? row('ok', <span style={{color: M.ok, fontWeight: 700}}>{'✓ ' + it.ok}</span>) : null}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- dot triangle (recurring element 4)
/** triangle(n) drawn as n rows of dots (1, 2, … n), centred on cx. rows: how many rows show (fractional = the
    next row fading in). hot: rows < hot are lit teal. gone: rows >= n - gone are removed (from the bottom). */
export const Dots: React.FC<{cx: number; y: number; n: number; r?: number; gap?: number; rows?: number; hot?: number; color?: string; hotColor?: string; gone?: number; o?: number; glow?: number}> =
  ({cx, y, n, r = 11, gap = 32, rows = n, hot = 0, color = C.violet, hotColor = C.teal, gone = 0, o = 1, glow = 0}) => {
    const out: React.ReactNode[] = [];
    for (let k = 0; k < n; k++) {
      const vis0 = cl01(rows - k);
      const rem = cl01(gone - (n - 1 - k));
      const v = vis0 * (1 - rem);
      if (v <= 0.01) continue;
      for (let i = 0; i <= k; i++) {
        const x = cx + (i - k / 2) * gap;
        const yy = y + k * gap * 0.88 - (1 - vis0) * 30;
        const lit = k < hot;
        out.push(<circle key={k + '-' + i} cx={x} cy={yy} r={r * (0.6 + 0.4 * v)} fill={lit ? hotColor : color} opacity={v * o} style={glow ? {filter: `drop-shadow(0 0 ${6 * glow}px ${hotColor})`} : undefined} />);
      }
    }
    return <g>{out}</g>;
  };
/** Height of a dot triangle of n rows, for layout. */
export const dotsH = (n: number, gap = 32) => (n - 1) * gap * 0.88;

// ---------------------------------------------------------------- fuel gauge (part of the Z3 machine)
/** A slate half dial, 0 … max, needle at v. Placed by its centre (cx, cy). */
export const Gauge: React.FC<{cx: number; cy: number; r?: number; v: number; max?: number; o?: number; label?: string; top?: number}> = ({cx, cy, r = 90, v, max = 12, o = 1, label = 'fuel', top}) => {
  const ang = (t: number) => Math.PI * (1 - t / max);
  const pt = (t: number, rr: number) => [cx + rr * Math.cos(ang(t)), cy - rr * Math.sin(ang(t))];
  const [nx, ny] = pt(v, r * 0.84);
  const ticks = [];
  for (let t = 0; t <= max; t++) {
    const [ax, ay] = pt(t, r), [bx, by] = pt(t, r * (t % 5 === 0 || t === 1 || t === 11 ? 0.78 : 0.86));
    ticks.push(<line key={t} x1={ax} y1={ay} x2={bx} y2={by} stroke={C.slate} strokeWidth={3} />);
  }
  const lab = (t: number) => { const [x, y] = pt(t, r * 0.62); return <text key={'l' + t} x={x} y={y + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>{t}</text>; };
  return (
    <g opacity={o}>
      <path d={`M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy} Z`} fill="#20242d" stroke={C.slate} strokeWidth={4} />
      {ticks}
      {[1, top ?? 11].map(lab)}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={10} fill={C.gold} />
      <text x={cx} y={cy + 40} textAnchor="middle" fill={C.slate} fontFamily={FONT} fontSize={26} fontWeight={700}>{label}</text>
    </g>
  );
};

// ---------------------------------------------------------------- staircase that becomes a ring (S2-2, S13-1)
/** Points of a side-view staircase with n treads from (x, y), tread width tw, riser height rh; and a ring of
    the same number of points (centre cx, cy, radii rx, ry). Morph by lerping points. */
export const stairPts = (x: number, y: number, n: number, tw: number, rh: number) => {
  const p: [number, number][] = [];
  for (let i = 0; i < n; i++) { p.push([x + i * tw, y + i * rh]); p.push([x + (i + 1) * tw, y + i * rh]); }
  return p;
};
export const ringPts = (cx: number, cy: number, rx: number, ry: number, count: number) =>
  Array.from({length: count}, (_, i) => { const a = -Math.PI + (i / count) * Math.PI * 2; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as [number, number]; });
export const mix = (a: [number, number][], b: [number, number][], t: number) => a.map((p, i) => [lerp(p[0], b[i][0], t), lerp(p[1], b[i][1], t)] as [number, number]);
export const poly = (p: [number, number][], close = false) => 'M' + p.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' L') + (close ? ' Z' : '');

// ---------------------------------------------------------------- lap track (S6-2, S7-1, S13-1)
/** An oval track seen from above, centre (cx, cy). Returns the point at lap fraction t (0 = the flag, top centre, clockwise). */
export const trackPt = (cx: number, cy: number, rx: number, ry: number, t: number): [number, number] => {
  const a = -Math.PI / 2 + t * Math.PI * 2;
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
};
export const Track: React.FC<{cx: number; cy: number; rx: number; ry: number; draw?: number; o?: number; lane?: number}> = ({cx, cy, rx, ry, draw = 1, o = 1, lane = 46}) => {
  return (
    <g opacity={o}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#2a2f3a" strokeWidth={lane} pathLength={1} strokeDasharray={`${draw} 1`} />
      <ellipse cx={cx} cy={cy} rx={rx + lane / 2} ry={ry + lane / 2} fill="none" stroke={C.slate} strokeWidth={3} pathLength={1} strokeDasharray={`${draw} 1`} />
      <ellipse cx={cx} cy={cy} rx={rx - lane / 2} ry={ry - lane / 2} fill="none" stroke={C.slate} strokeWidth={3} pathLength={1} strokeDasharray={`${draw} 1`} />
    </g>
  );
};
/** A small car at (x, y), heading angle in degrees, with a plate. */
export const Car: React.FC<{x: number; y: number; ang?: number; plate?: string; color?: string; o?: number}> = ({x, y, ang = 0, plate, color = C.blue, o = 1}) => (
  <g opacity={o}>
    <g transform={`translate(${x},${y}) rotate(${ang})`}>
      <rect x={-22} y={-13} width={44} height={26} rx={8} fill={color} />
      <rect x={4} y={-9} width={10} height={18} rx={3} fill="#111318" />
    </g>
    {plate ? <g><rect x={x - 46} y={y - 62} width={92} height={36} rx={8} fill="#0b0c10" stroke={color} strokeWidth={2} /><text x={x} y={y - 35} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>{plate}</text></g> : null}
  </g>
);
/** A checkpoint flag planted at (x, y) (the foot of the pole). */
export const Flag: React.FC<{x: number; y: number; color?: string; o?: number; h?: number; s?: number}> = ({x, y, color = C.teal, o = 1, h = 90, s = 1}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={-h} stroke={C.text} strokeWidth={4} />
    <path d={`M0,${-h} L46,${-h + 16} L0,${-h + 32} Z`} fill={color} />
  </g>
);
/** Tally marks grouped in fives; colors per mark. */
export const Tally: React.FC<{x: number; y: number; n: number; cols?: (i: number) => string; s?: number}> = ({x, y, n, cols, s = 1}) => {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / 5), k = i % 5;
    const gx = x + g * 78 * s;
    const c = cols ? cols(i) : C.text;
    out.push(k < 4
      ? <line key={i} x1={gx + k * 14 * s} y1={y} x2={gx + k * 14 * s} y2={y + 44 * s} stroke={c} strokeWidth={5} strokeLinecap="round" />
      : <line key={i} x1={gx - 8 * s} y1={y + 36 * s} x2={gx + 52 * s} y2={y + 8 * s} stroke={c} strokeWidth={5} strokeLinecap="round" />);
  }
  return <g>{out}</g>;
};

// ---------------------------------------------------------------- dominoes (S5-2, S5-3, S13-1)
/** One domino standing at (x, base y), tipped by angle (deg, falling right). */
export const Domino: React.FC<{x: number; y: number; w?: number; h?: number; ang?: number; c?: string; lit?: number; label?: string; o?: number}> = ({x, y, w = 26, h = 110, ang = 0, c = C.teal, lit = 0, label, o = 1}) => (
  <g opacity={o}>
    <g transform={`rotate(${ang} ${x + w} ${y})`}>
      <rect x={x} y={y - h} width={w} height={h} rx={5} fill={rgba(c, 0.18 + 0.6 * lit)} stroke={c} strokeWidth={3} />
      <circle cx={x + w / 2} cy={y - h * 0.72} r={4} fill={C.text} />
      <circle cx={x + w / 2} cy={y - h * 0.3} r={4} fill={C.text} />
    </g>
    {label ? <text x={x + w / 2} y={y + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24} fontWeight={700}>{label}</text> : null}
  </g>
);

// ---------------------------------------------------------------- paper fact tag (S4-2, S4-5)
/** A teal paper tag holding a fact. fold 0 = flat, 1 = folded shut (squashed). */
export const PTag: React.FC<{x: number; y: number; t: string; fold?: number; o?: number; s?: number; c?: string; lit?: number; dashed?: boolean}> = ({x, y, t, fold = 0, o = 1, s = 24, c = C.teal, lit = 0, dashed}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scaleX(${1 - 0.55 * fold})`, transformOrigin: 'left center'}}>
    <div style={{position: 'relative', padding: `4px 14px 4px 26px`, borderRadius: 6, background: lit ? rgba(C.green, 0.25 * lit + 0.05) : rgba(c, 0.16), border: `2px ${dashed ? 'dashed' : 'solid'} ${lit ? C.green : c}`, ...mono(s, C.text, 600)}}>
      <div style={{position: 'absolute', left: 8, top: '50%', marginTop: -5, width: 10, height: 10, borderRadius: 5, border: `2px solid ${lit ? C.green : c}`}} />
      {t}
    </div>
  </div>
);

// ---------------------------------------------------------------- termination switch (S4-3, S13-1)
export const Switch: React.FC<{x: number; y: number; on: number; label?: string; o?: number}> = ({x, y, on, label = 'termination check', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 14}}>
    <div style={{position: 'relative', width: 80, height: 40, borderRadius: 20, background: rgba(on > 0.5 ? C.teal : C.slate, 0.35), border: `2px solid ${on > 0.5 ? C.teal : C.slate}`}}>
      <div style={{position: 'absolute', top: 4, left: 4 + 40 * on, width: 28, height: 28, borderRadius: 14, background: C.text}} />
    </div>
    <span style={txt(24, 700, C.dim)}>{label}</span>
  </div>
);

// ---------------------------------------------------------------- the pause question (bottom left)
export const Ask: React.FC<{at: K; out?: K; children: React.ReactNode; x?: number; y?: number; w?: number}> = ({at, out, children, x = 100, y = 880, w = 1100}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 14) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
      <div style={{display: 'inline-block', padding: '14px 26px', borderRadius: 16, background: rgba(C.amber, 0.1), border: `2px solid ${rgba(C.amber, 0.7)}`, ...txt(32, 700, C.text)}}>
        <span style={{color: C.amber, marginRight: 14}}>?</span>{children}
      </div>
    </div>
  );
};

/** A small slate label box with mono text. */
export const MBox: React.FC<{x: number; y: number; t: React.ReactNode; c?: string; s?: number; o?: number; tr?: string; fill?: string; dashed?: boolean; w?: number; center?: boolean}> = ({x, y, t, c = C.slate, s = 24, o = 1, tr, fill, dashed, w, center}) =>
  o <= 0.001 ? null : (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: tr, width: w, boxSizing: 'border-box', textAlign: center ? 'center' : undefined, padding: '6px 14px', borderRadius: 10, background: fill ?? rgba(c, 0.14), border: `2px ${dashed ? 'dashed' : 'solid'} ${c}`, ...mono(s, C.text, 600)}}>{t}</div>
  );

/** Pixel x of a character column in a CodeCard (x, s, gut). */
export const colX = (cardX: number, s: number, col: number, gut = true) => cardX + 2 + (gut ? s * 1.1 : s * 0.8) + col * s * 0.6;
/** Pixel y of the top of line i (1-based) in a CodeCard with no title. */
export const lineY = (cardY: number, s: number, i: number, title = false) => cardY + 2 + (title ? s * 0.72 * 1.45 + s * 0.68 + 1 : 0) + s * 0.5 + (i - 1) * s * 1.45;

export {interpolate, CL};
