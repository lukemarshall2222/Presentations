// Branches Into Rules: the recurring pieces (renewal tree, rule cards, planes and points, fences, game pieces) and
// small text helpers. Every number drawn comes from data.json (built and checked by tools/mkdata.mjs).
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg} from './kit';
import DATA from './data.json';

export const D = DATA as any;
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const rateC = (y: number) => (y >= 0.7 ? C.green : y >= 0.45 ? C.amber : C.red);

// ---------------------------------------------------------------- text
/** Text with real sub- and superscripts: x_1, N_m, N′_+, 2^d, w^T, x_{12}. */
export const tx = (s: string): React.ReactNode => {
  const out: React.ReactNode[] = [];
  const re = /([_^])(\{[^}]*\}|.)/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const body = m[2].startsWith('{') ? m[2].slice(1, -1) : m[2];
    out.push(m[1] === '_'
      ? <span key={k++} style={{fontSize: '0.68em', position: 'relative', top: '0.32em', lineHeight: 0}}>{body}</span>
      : <span key={k++} style={{fontSize: '0.66em', position: 'relative', top: '-0.52em', lineHeight: 0}}>{body}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
};

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.2, whiteSpace: 'nowrap'});

/** Absolutely placed text with an explicit colour. a: anchor ('l' | 'c' | 'r'). */
export const Txt: React.FC<{x: number; y: number; s?: number; w?: number; c?: string; mono?: boolean; o?: number; a?: 'l' | 'c' | 'r'; it?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, s = 30, w = 600, c = C.text, mono, o = 1, a = 'l', it, style, children}) => (
    <div style={{position: 'absolute', left: a === 'l' ? x : a === 'c' ? x - 800 : x - 1600, top: y, width: a === 'l' ? undefined : 1600, textAlign: a === 'l' ? 'left' : a === 'c' ? 'center' : 'right', opacity: o, fontStyle: it ? 'italic' : undefined, ...txt(s, w, c, mono), ...style}}>{children}</div>
  );

/** Text that fades and rises in on a key. */
export const Say: React.FC<{at: K; d?: number; x: number; y: number; s?: number; w?: number; c?: string; mono?: boolean; a?: 'l' | 'c' | 'r'; it?: boolean; o?: number; out?: K; children?: React.ReactNode}> =
  ({at, d = 0, x, y, s = 30, w = 600, c = C.text, mono, a = 'l', it, o = 1, out, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.ease(at, 14, d);
    const oo = out === undefined ? 1 : 1 - S.lin(out, 10);
    if (oo <= 0) return null;
    return <Txt x={x} y={y + (1 - p) * 16} s={s} w={w} c={c} mono={mono} a={a} it={it} o={p * o * oo}>{children}</Txt>;
  };

/** A stacked fraction, inline. */
export const Frac: React.FC<{n: React.ReactNode; d: React.ReactNode; c?: string}> = ({n, d, c}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.12em', lineHeight: 1.05, color: c}}>
    <span style={{padding: '0 0.15em'}}>{n}</span>
    <span style={{alignSelf: 'stretch', height: '0.07em', minHeight: 2, background: 'currentColor', margin: '0.06em 0'}} />
    <span style={{padding: '0 0.15em'}}>{d}</span>
  </span>
);

/** Small caps label (captions on boards). */
export const Cap: React.FC<{x: number; y: number; c?: string; o?: number; s?: number; children?: React.ReactNode}> = ({x, y, c = C.dim, o = 1, s = 24, children}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, ...txt(s, 800, c), letterSpacing: 2.5, textTransform: 'uppercase'}}>{children}</div>
);

// ---------------------------------------------------------------- planes and points
export type Pl = {x: number; y: number; s: number; lo?: number; hi?: number};
export const PX = (p: Pl, v: number) => p.x + ((v - (p.lo ?? 0)) / ((p.hi ?? 10) - (p.lo ?? 0))) * p.s;
export const PY = (p: Pl, v: number) => p.y + p.s - ((v - (p.lo ?? 0)) / ((p.hi ?? 10) - (p.lo ?? 0))) * p.s;
export const PP = (p: Pl, a: number, b: number): [number, number] => [PX(p, a), PY(p, b)];

/** A square plane: border, faint squares like a board, axis names and end ticks. SVG part. */
export const PlaneG: React.FC<{p: Pl; o?: number; squares?: number; fill?: string}> = ({p, o = 1, squares = 10, fill}) => (
  <g opacity={o}>
    <rect x={p.x} y={p.y} width={p.s} height={p.s} fill={fill ?? rgba(C.panel2, 0.7)} stroke={C.line} strokeWidth={2.5} rx={6} />
    {Array.from({length: squares - 1}, (_, i) => (
      <g key={i}>
        <line x1={p.x + ((i + 1) * p.s) / squares} y1={p.y} x2={p.x + ((i + 1) * p.s) / squares} y2={p.y + p.s} stroke={rgba(C.slate, 0.1)} strokeWidth={1.5} />
        <line x1={p.x} y1={p.y + ((i + 1) * p.s) / squares} x2={p.x + p.s} y2={p.y + ((i + 1) * p.s) / squares} stroke={rgba(C.slate, 0.1)} strokeWidth={1.5} />
      </g>
    ))}
  </g>
);
/** HTML labels for a plane: x₁ under the right end, x₂ by the top of the left side, and optional end ticks. */
export const PlaneL: React.FC<{p: Pl; o?: number; ticks?: boolean; s?: number}> = ({p, o = 1, ticks = true, s = 28}) => (
  <>
    <Txt x={p.x + p.s - 10} y={p.y + p.s + 8} s={s} w={700} c={C.dim} o={o} a="r" mono>{tx('x_1')}</Txt>
    <Txt x={p.x - 14} y={p.y - 4} s={s} w={700} c={C.dim} o={o} a="r" mono>{tx('x_2')}</Txt>
    {ticks ? <>
      <Txt x={p.x} y={p.y + p.s + 8} s={24} w={600} c={C.dim} o={o} a="c" mono>{p.lo ?? 0}</Txt>
      <Txt x={p.x + p.s / 2} y={p.y + p.s + 8} s={24} w={600} c={C.dim} o={o} a="c" mono>{((p.lo ?? 0) + (p.hi ?? 10)) / 2}</Txt>
      <Txt x={p.x - 12} y={p.y + p.s / 2 - 15} s={24} w={600} c={C.dim} o={o} a="r" mono>{((p.lo ?? 0) + (p.hi ?? 10)) / 2}</Txt>
    </> : null}
  </>
);

/** Class markers: 0 = circle (blue), 1 = square (amber). */
export const Mk: React.FC<{x: number; y: number; k: number; r?: number; o?: number; fo?: number; c?: string}> = ({x, y, k, r = 9, o = 1, fo = 0.35, c}) => k
  ? <rect x={x - r * 0.9} y={y - r * 0.9} width={r * 1.8} height={r * 1.8} fill={rgba(c || C.amber, fo)} stroke={c || C.amber} strokeWidth={2.4} opacity={o} />
  : <circle cx={x} cy={y} r={r} fill={rgba(c || C.blue, fo)} stroke={c || C.blue} strokeWidth={2.4} opacity={o} />;

/** A green peg (a positive) and a hollow ring (a negative), as on the covering board. */
export const Peg: React.FC<{x: number; y: number; r?: number; o?: number; c?: string}> = ({x, y, r = 9, o = 1, c = C.green}) => (
  <g opacity={o}>
    <circle cx={x + 1.5} cy={y + 2.5} r={r} fill="rgba(0,0,0,0.45)" />
    <circle cx={x} cy={y} r={r} fill={c} stroke={rgba('#ffffff', 0.5)} strokeWidth={1.5} />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.3} fill={rgba('#ffffff', 0.55)} />
  </g>
);
export const Hollow: React.FC<{x: number; y: number; r?: number; o?: number; c?: string}> = ({x, y, r = 8, o = 1, c = C.slate}) => (
  <circle cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth={2.4} opacity={o} />
);

/** A fence: a line with posts, staked from a to b as p goes 0 → 1. */
export const Fence: React.FC<{a: [number, number]; b: [number, number]; p: number; c?: string; o?: number}> = ({a, b, p, c = C.violet, o = 1}) => {
  if (p <= 0) return null;
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(2, Math.round(L / 46));
  const e = mix(a, b, p);
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={rgba(c, 0.35)} strokeWidth={11} strokeLinecap="round" />
      {Array.from({length: n + 1}, (_, i) => i / n).filter(t => t <= p + 1e-6).map((t, i) => {
        const q = mix(a, b, t);
        return <rect key={i} x={q[0] - 5} y={q[1] - 5} width={10} height={10} rx={2} fill={c} stroke={C.bg} strokeWidth={1.5} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- tree pieces
/** An oval decision node, centred at (x, y). */
export const Oval: React.FC<{x: number; y: number; t?: React.ReactNode; s?: number; c?: string; o?: number; sc?: number; w?: number; h?: number; glow?: number; mono?: boolean}> =
  ({x, y, t, s = 30, c = C.violet, o = 1, sc = 1, w, h, glow = 0, mono = true}) => {
    const ww = w ?? (typeof t === 'string' ? t.length * s * 0.62 + s * 1.5 : 160), hh = h ?? s * 2.1;
    return (
      <div style={{position: 'absolute', left: x - ww / 2, top: y - hh / 2, width: ww, height: hh, borderRadius: '50%', opacity: o, transform: `scale(${sc})`,
        background: `radial-gradient(ellipse at 50% 35%, ${rgba(c, 0.3)}, ${rgba(c, 0.12)})`, border: `3px solid ${c}`, boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(c, 0.7 * glow)}` : '0 10px 26px rgba(0,0,0,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', ...txt(s, 700, C.text, mono)}}>{t}</div>
    );
  };
/** A square leaf, centred at (x, y), its value in mono. */
export const Leaf: React.FC<{x: number; y: number; v?: React.ReactNode; c?: string; s?: number; size?: number; o?: number; sc?: number; glow?: number}> =
  ({x, y, v, c = C.green, s = 30, size, o = 1, sc = 1, glow = 0}) => {
    const z = size ?? s * 3.1;
    return (
      <div style={{position: 'absolute', left: x - z / 2, top: y - z * 0.4, width: z, height: z * 0.8, borderRadius: 8, opacity: o, transform: `scale(${sc})`,
        background: rgba(c, 0.16), border: `3px solid ${c}`, boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(c, 0.7 * glow)}` : undefined,
        display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', ...txt(s, 700, c, true)}}>{v}</div>
    );
  };

// ---------------------------------------------------------------- the renewal tree (recurring element 1)
export type Box = {x: number; y: number; w: number; h: number};
export const RT_NODES = {
  root: {u: 0.5, v: 0.06, t: 'months > 18.5'},
  plan: {u: 0.24, v: 0.46, t: 'plan?'},
  calls: {u: 0.76, v: 0.46, t: 'calls > 2.5'},
  A: {u: 0.075, v: 0.9, y: 0.77}, B: {u: 0.24, v: 0.9, y: 0.72}, Cc: {u: 0.405, v: 0.9, y: 0.48},
  Y: {u: 0.64, v: 0.9, y: 0.29}, N: {u: 0.88, v: 0.9, y: 0.54},
} as const;
export type RTId = keyof typeof RT_NODES;
export const RT_EDGES: {id: string; a: RTId; b: RTId; l: string}[] = [
  {id: 'rp', a: 'root', b: 'plan', l: 'Yes'}, {id: 'rc', a: 'root', b: 'calls', l: 'No'},
  {id: 'pA', a: 'plan', b: 'A', l: 'A'}, {id: 'pB', a: 'plan', b: 'B', l: 'B'}, {id: 'pC', a: 'plan', b: 'Cc', l: 'C'},
  {id: 'cY', a: 'calls', b: 'Y', l: 'Yes'}, {id: 'cN', a: 'calls', b: 'N', l: 'No'},
];
export const rtPos = (b: Box, id: RTId): [number, number] => [b.x + RT_NODES[id].u * b.w, b.y + RT_NODES[id].v * b.h];
/** Paths from the root, as edge ids, in leaf order A, B, C, Y, N. */
export const RT_PATHS: Record<string, string[]> = {A: ['rp', 'pA'], B: ['rp', 'pB'], Cc: ['rp', 'pC'], Y: ['rc', 'cY'], N: ['rc', 'cN']};

type RTProps = {
  b: Box; s?: number; o?: number;
  at?: Partial<Record<'root' | 'plan' | 'calls' | 'leaves', K>>;
  lit?: Record<string, number>; litC?: Record<string, string>;
  nodeO?: Partial<Record<RTId, number>>; glow?: Partial<Record<RTId, number>>;
  fold?: number; below?: Partial<Record<RTId, number>>; labels?: boolean;
};
/** The renewal tree in box b. at: when root / plan / calls / leaves appear; lit: edge highlight progress 0..1;
    fold: the plan? subtree folding into one leaf (F06); below: extra room under a node before its edges start. */
export const RTree: React.FC<RTProps> = ({b, s = 30, o = 1, at = {}, lit = {}, litC = {}, nodeO = {}, glow = {}, fold = 0, below = {}, labels = true}) => {
  const S = useS();
  const app = (k?: K, d = 0) => (k === undefined ? 1 : S.on(k, d) ? S.sp(k, d) : 0);
  const ap: Record<RTId, number> = {
    root: app(at.root), plan: app(at.plan), calls: app(at.calls),
    A: app(at.leaves, 0), B: app(at.leaves, 3), Cc: app(at.leaves, 6), Y: app(at.leaves, 9), N: app(at.leaves, 12),
  };
  const pos = (id: RTId): [number, number] => {
    const p = rtPos(b, id);
    if (fold > 0 && (id === 'A' || id === 'B' || id === 'Cc')) return mix(p, rtPos(b, 'plan'), fold);
    return p;
  };
  const leafS = s * 0.95;
  const top = (id: RTId) => (id === 'root' || id === 'plan' || id === 'calls' ? s * 1.05 : leafS * 1.25);
  const bot = (id: RTId) => (id === 'root' || id === 'plan' || id === 'calls' ? s * 1.05 : leafS * 1.25) + (below[id] || 0);
  const nO = (id: RTId) => clamp01(ap[id] * 1.5) * (nodeO[id] ?? 1);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
      <Svg>
        {RT_EDGES.map(e => {
          const [x1, y1b] = pos(e.a), [x2, y2b] = pos(e.b);
          const y1 = y1b + bot(e.a), y2 = y2b - top(e.b);
          const eo = Math.min(nO(e.a), nO(e.b));
          if (eo <= 0) return null;
          const lp = lit[e.id] || 0;
          const lc = litC[e.id] || C.green;
          return (
            <g key={e.id} opacity={eo}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.slate} strokeWidth={3.5} opacity={0.75} />
              {lp > 0 ? <line x1={x1} y1={y1} x2={lerp(x1, x2, lp)} y2={lerp(y1, y2, lp)} stroke={lc} strokeWidth={9} strokeLinecap="round" opacity={0.85} /> : null}
            </g>
          );
        })}
      </Svg>
      {labels ? RT_EDGES.map(e => {
        const [x1, y1] = pos(e.a), [x2, y2] = pos(e.b);
        const eo = Math.min(nO(e.a), nO(e.b));
        if (eo <= 0) return null;
        const mx = (x1 + x2) / 2, my = (y1 + bot(e.a) + y2 - top(e.b)) / 2;
        const left = x2 < x1 - 5, mid = Math.abs(x2 - x1) <= 5;
        return <Txt key={e.id} x={mid ? mx + 14 : left ? mx - 14 : mx + 14} y={my - s * 0.62} s={Math.max(24, s * 0.82)} w={600} c={C.dim} it a={left ? 'r' : 'l'} o={eo}>{e.l}</Txt>;
      }) : null}
      {(['root', 'plan', 'calls'] as RTId[]).map(id => {
        const [x, y] = pos(id);
        if (id === 'plan' && fold > 0.5) {
          return <Leaf key={id} x={x} y={y} s={leafS} c={C.slate} v="leaf" o={nO(id) * clamp01((fold - 0.5) * 2)} />;
        }
        return <Oval key={id} x={x} y={y} t={(RT_NODES as any)[id].t} s={s} o={nO(id) * (id === 'plan' ? 1 - clamp01(fold * 2) * 0.7 : 1)} sc={0.7 + 0.3 * Math.min(1, ap[id])} glow={glow[id] || 0} />;
      })}
      {(['A', 'B', 'Cc', 'Y', 'N'] as RTId[]).map(id => {
        const [x, y] = pos(id);
        const v = (RT_NODES as any)[id].y as number;
        const fo = id === 'A' || id === 'B' || id === 'Cc' ? 1 - fold : 1;
        return <Leaf key={id} x={x} y={y} s={leafS} c={rateC(v)} v={v.toFixed(2)} o={nO(id) * fo} sc={0.7 + 0.3 * Math.min(1, ap[id])} glow={glow[id] || 0} />;
      })}
    </div>
  );
};

// ---------------------------------------------------------------- rule cards (recurring element 2)
export type RL = {pre?: string; t: React.ReactNode; lit?: number; dimmed?: number; o?: number};
/** A rule card: violet frame, name top-left, one line per condition, the THEN line at the foot, a corner pip. */
export const RCard: React.FC<{x: number; y: number; w: number; name?: React.ReactNode; lines: RL[]; then?: React.ReactNode; thenLit?: number; thenO?: number;
  c?: string; s?: number; o?: number; pip?: React.ReactNode; pipO?: number; lift?: number; glow?: number; children?: React.ReactNode; frame?: number; h?: number; rot?: number}> =
  ({x, y, w, name, lines, then, thenLit = 0, thenO = 1, c = C.violet, s = 28, o = 1, pip, pipO = 1, lift = 0, glow = 0, children, frame = 1, h, rot = 0}) => {
    const lh = s * 1.5;
    const H0 = h ?? (name ? s * 1.25 + 14 : 6) + lines.length * lh + (then !== undefined ? lh + 14 : 0) + 26;
    return (
      <div style={{position: 'absolute', left: x, top: y - lift, width: w, height: H0, opacity: o, transform: rot ? `rotate(${rot}deg)` : undefined}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(c, 0.85 * frame)}`, boxShadow: `0 ${12 + lift}px ${28 + lift}px rgba(0,0,0,0.45)${glow ? `, 0 0 ${34 * glow}px ${rgba(c, 0.6 * glow)}` : ''}`, opacity: Math.max(0.15, frame)}} />
        <div style={{position: 'absolute', inset: 7, borderRadius: 9, border: `1.5px solid ${rgba(c, 0.35 * frame)}`}} />
        {name ? <div style={{position: 'absolute', left: 20, top: 12, ...txt(s * 0.86, 800, c, true)}}>{name}</div> : null}
        <div style={{position: 'absolute', left: 20, right: 16, top: name ? s * 1.25 + 22 : 16}}>
          {lines.map((l, i) => (
            <div key={i} style={{height: lh, display: 'flex', alignItems: 'center', opacity: (l.o ?? 1) * (1 - 0.6 * (l.dimmed || 0)), borderRadius: 8, background: rgba(c, 0.2 * (l.lit || 0)), paddingLeft: 6, marginLeft: -6}}>
              <span style={{...txt(s * 0.86, 700, C.dim, true), width: s * 2.5, flexShrink: 0}}>{l.pre ?? (i === 0 ? 'IF' : 'AND')}</span>
              <span style={{...txt(s, 600, (l.lit || 0) > 0.5 ? C.text : rgba(C.text, 0.82), true)}}>{l.t}</span>
            </div>
          ))}
          {then !== undefined ? (
            <div style={{borderTop: `2px solid ${rgba(c, 0.4)}`, marginTop: 6, paddingTop: 6, opacity: thenO}}>
              <div style={{height: lh, display: 'flex', alignItems: 'center', borderRadius: 8, background: rgba(c, 0.2 * thenLit), paddingLeft: 6, marginLeft: -6}}>
                <span style={{...txt(s * 0.86, 700, C.dim, true), width: s * 2.5, flexShrink: 0}}>THEN</span>
                <span style={{...txt(s, 700, C.text, true)}}>{then}</span>
              </div>
            </div>
          ) : null}
        </div>
        {pip !== undefined && pipO > 0 ? (
          <div style={{position: 'absolute', right: -14, top: -18, opacity: pipO, transform: `scale(${0.6 + 0.4 * pipO})`, padding: '4px 14px', borderRadius: 999, background: C.bg, border: `2.5px solid ${c}`, ...txt(24, 700, c, true)}}>{pip}</div>
        ) : null}
        {children}
      </div>
    );
  };
export const cardH = (s: number, n: number, name = true, then = true) => (name ? s * 1.25 + 14 : 6) + n * s * 1.5 + (then ? s * 1.5 + 14 : 0) + 26;

/** A strike line drawn across a box (pen), progress p. */
export const StrikeL: React.FC<{x: number; y: number; w: number; p: number; c?: string}> = ({x, y, w, p, c = C.red}) => p > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: w * p, height: 5, borderRadius: 3, background: c, transform: 'rotate(-1.5deg)', transformOrigin: 'left center'}} />
) : null;

/** A pen, nib at (x, y). */
export const Pen: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <svg width={160} height={160} style={{position: 'absolute', left: x - 8, top: y - 152, opacity: o, overflow: 'visible'}}>
    <g transform="rotate(38 8 152)">
      <rect x={-1} y={40} width={18} height={92} rx={4} fill={C.gold} stroke={C.bg} strokeWidth={2} />
      <rect x={-1} y={40} width={18} height={16} rx={3} fill="#8a6f2a" />
      <polygon points="-1,132 17,132 8,152" fill="#f3efe6" stroke={C.bg} strokeWidth={2} />
    </g>
  </svg>
);

// ---------------------------------------------------------------- game pieces
/** A rook (moves along files and ranks), base centred at (x, y). */
export const Rook: React.FC<{x: number; y: number; z?: number; c?: string; o?: number}> = ({x, y, z = 1, c = C.text, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${z})`} opacity={o}>
    <path d="M-22,0 L22,0 L22,-8 L16,-12 L13,-38 L19,-44 L19,-58 L11,-58 L11,-52 L4,-52 L4,-58 L-4,-58 L-4,-52 L-11,-52 L-11,-58 L-19,-58 L-19,-44 L-13,-38 L-16,-12 L-22,-8 Z"
      fill={c} stroke={C.bg} strokeWidth={3} strokeLinejoin="round" />
  </g>
);
/** A bishop (moves along diagonals). */
export const Bishop: React.FC<{x: number; y: number; z?: number; c?: string; o?: number}> = ({x, y, z = 1, c = C.text, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${z})`} opacity={o}>
    <path d="M-22,0 L22,0 L22,-8 L14,-12 C10,-20 16,-30 14,-38 C12,-48 6,-56 0,-62 C-6,-56 -12,-48 -14,-38 C-16,-30 -10,-20 -14,-12 L-22,-8 Z" fill={c} stroke={C.bg} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={0} cy={-66} r={5} fill={c} stroke={C.bg} strokeWidth={2} />
    <line x1={-5} y1={-44} x2={6} y2={-52} stroke={C.bg} strokeWidth={3} />
  </g>
);

/** A pawn (turn track). */
export const Pawn: React.FC<{x: number; y: number; c?: string; z?: number}> = ({x, y, c = C.gold, z = 1}) => (
  <svg width={80} height={100} style={{position: 'absolute', left: x - 40, top: y - 92, overflow: 'visible'}}>
    <g transform={`translate(40 92) scale(${z})`}>
      <ellipse cx={0} cy={-2} rx={26} ry={8} fill="rgba(0,0,0,0.4)" />
      <path d="M-24,0 L24,0 L20,-10 L10,-16 L8,-40 L-8,-40 L-10,-16 L-20,-10 Z" fill={c} stroke={C.bg} strokeWidth={3} />
      <circle cx={0} cy={-54} r={17} fill={c} stroke={C.bg} strokeWidth={3} />
    </g>
  </svg>
);

/** Small tree glyph for pictograms: a root and two children, nodes as ovals. Drawn in SVG. */
export const MiniTree: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; root?: string; kids?: string[]}> = ({x, y, w, h, c = C.violet, o = 1, root, kids}) => {
  const r = [x + w / 2, y + h * 0.15], a = [x + w * 0.22, y + h * 0.85], b = [x + w * 0.78, y + h * 0.85];
  return (
    <g opacity={o}>
      <line x1={r[0]} y1={r[1]} x2={a[0]} y2={a[1]} stroke={C.slate} strokeWidth={3} />
      <line x1={r[0]} y1={r[1]} x2={b[0]} y2={b[1]} stroke={C.slate} strokeWidth={3} />
      <ellipse cx={r[0]} cy={r[1]} rx={w * 0.16} ry={h * 0.14} fill={rgba(root || c, 0.3)} stroke={root || c} strokeWidth={3} />
      <ellipse cx={a[0]} cy={a[1]} rx={w * 0.13} ry={h * 0.12} fill={rgba((kids && kids[0]) || c, 0.3)} stroke={(kids && kids[0]) || c} strokeWidth={3} />
      <ellipse cx={b[0]} cy={b[1]} rx={w * 0.13} ry={h * 0.12} fill={rgba((kids && kids[1]) || c, 0.3)} stroke={(kids && kids[1]) || c} strokeWidth={3} />
    </g>
  );
};

/** A bare tree whose branches straighten into a page's ruled lines (S0-2, S5-1). u[i] is branch i's progress 0..1. */
export const BRANCHES = (x: number, y: number, w: number, h: number) => {
  // tree: trunk from bottom centre; four branches. Lines: four rules across the page; trunk → margin rule.
  const cx = x + w / 2;
  const tree = [
    [[cx, y + h * 0.55], [cx - w * 0.12, y + h * 0.35], [cx - w * 0.3, y + h * 0.3]],
    [[cx, y + h * 0.45], [cx + w * 0.12, y + h * 0.28], [cx + w * 0.32, y + h * 0.2]],
    [[cx, y + h * 0.3], [cx - w * 0.06, y + h * 0.12], [cx - w * 0.18, y + h * 0.02]],
    [[cx, y + h * 0.25], [cx + w * 0.07, y + h * 0.08], [cx + w * 0.16, y - h * 0.02]],
  ];
  const lines = [0, 1, 2, 3].map(i => [[x + w * 0.04, y + h * (0.2 + i * 0.22)], [x + w * 0.5, y + h * (0.2 + i * 0.22)], [x + w * 0.96, y + h * (0.2 + i * 0.22)]]);
  const trunk = [[[cx, y + h * 1.02], [cx, y + h * 0.7], [cx, y + h * 0.25]], [[x + w * 0.1, y + h * 1.0], [x + w * 0.1, y + h * 0.5], [x + w * 0.1, y + h * 0.02]]];
  return {tree, lines, trunk};
};
export const qPath = (pts: number[][]) => `M${pts[0][0]},${pts[0][1]} Q${pts[1][0]},${pts[1][1]} ${pts[2][0]},${pts[2][1]}`;
export const mixPts = (a: number[][], b: number[][], t: number) => a.map((p, i) => [lerp(p[0], b[i][0], t), lerp(p[1], b[i][1], t)]);
export const UnbendTree: React.FC<{x: number; y: number; w: number; h: number; u: number[]; trunkU: number; o?: number; lineC?: string}> = ({x, y, w, h, u, trunkU, o = 1, lineC = C.slate}) => {
  const g = BRANCHES(x, y, w, h);
  const brown = '#b59a74';
  return (
    <Svg>
      <g opacity={o}>
        <path d={qPath(mixPts(g.trunk[0], g.trunk[1], trunkU))} stroke={trunkU > 0.5 ? rgba(C.red, 0.7) : brown} strokeWidth={lerp(14, 3, trunkU)} fill="none" strokeLinecap="round" />
        {g.tree.map((t, i) => (
          <path key={i} d={qPath(mixPts(t, g.lines[i], u[i]))} stroke={u[i] > 0.5 ? lineC : brown} strokeWidth={lerp(9, 3, u[i])} fill="none" strokeLinecap="round" />
        ))}
      </g>
    </Svg>
  );
};

/** Wraps a scene's content in the standard frame fade (nothing). Kept for symmetry. */
export const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);
