// The recurring pieces of One Way In, One Way Out: the control token, the invariant pin, the runs,
// code panels with an execution bar, flow-diagram parts, small interpreters (so every run on screen
// is the real run), parse trees, and wrappers for effects.
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {getLength, getPointAtLength, getTangentAtLength} from '@remotion/paths';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';

type K = string | number;

// ---------------------------------------------------------------- palette additions
export const P = {
  ctl: C.gold,          // control: the token and the arrows it follows
  inv: C.teal,          // assertions and invariants
  val: C.blue,          // values in variables, on tapes
  ok: C.green, bad: C.red,
  pas: '#dfe7ff', mod: C.violet, cc: C.amber,  // Pascal, Modula-2, C
  tok: C.amber, nt: C.violet, ast: C.teal,      // for parse trees
  kw: '#8fb8ff',
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- trees
/** A tree spec: a leaf label, or a node with children. */
export type TT = string | {t: string; c: TT[]};
export const n = (t: string, ...c: TT[]): TT => ({t, c});
export type LN = {id: string; x: number; y: number; t: string; leaf: boolean; depth: number; parent?: string; kids: string[]};
export type Layout = {nodes: LN[]; byId: Record<string, LN>; edges: [string, string][]};

/** Lays a tree out: leaves evenly spaced left to right, each inner node centred over its children.
    Ids are paths: 'r', 'r0', 'r01', ... */
export const layoutTree = (tt: TT, o: {x0: number; x1: number; y0: number; dy: number; leafRow?: boolean}): Layout => {
  const leaves: string[] = [];
  const nodes: LN[] = [];
  const edges: [string, string][] = [];
  let maxDepth = 0;
  const walk1 = (t: TT, id: string, depth: number) => {
    maxDepth = Math.max(maxDepth, depth);
    if (typeof t === 'string') { leaves.push(id); return; }
    t.c.forEach((c, i) => walk1(c, id + i, depth + 1));
  };
  walk1(tt, 'r', 0);
  const lx = (i: number) => leaves.length === 1 ? (o.x0 + o.x1) / 2 : o.x0 + (i * (o.x1 - o.x0)) / (leaves.length - 1);
  const walk = (t: TT, id: string, depth: number, parent?: string): number => {
    const y = o.y0 + (o.leafRow && typeof t === 'string' ? maxDepth : depth) * o.dy;
    if (typeof t === 'string') {
      const x = lx(leaves.indexOf(id));
      nodes.push({id, x, y, t, leaf: true, depth, parent, kids: []});
      return x;
    }
    const me: LN = {id, x: 0, y, t: t.t, leaf: false, depth, parent, kids: t.c.map((_, i) => id + i)};
    nodes.push(me);
    const xs = t.c.map((c, i) => { edges.push([id, id + i]); return walk(c, id + i, depth + 1, id); });
    me.x = (xs[0] + xs[xs.length - 1]) / 2;
    return me.x;
  };
  walk(tt, 'r', 0);
  const byId: Record<string, LN> = {};
  nodes.forEach(nd => { byId[nd.id] = nd; });
  // breadth-first order, for top-down growth
  nodes.sort((a, b) => a.depth - b.depth || a.x - b.x);
  return {nodes, byId, edges};
};

/** Post-order of a layout (children before parents), for bottom-up reveals. */
export const postOrder = (L: Layout): string[] => {
  const out: string[] = [];
  const go = (id: string) => { L.byId[id].kids.forEach(go); out.push(id); };
  go('r');
  return out;
};

export type NodeKind = 'ast' | 'astw' | 'nt' | 't' | 'val';
export type NStyle = {c?: string; o?: number; label?: React.ReactNode; kind?: NodeKind; ring?: string; x?: number; y?: number; scale?: number};

/** One tree node, centred on (x, y). */
export const TNode: React.FC<{x: number; y: number; kind: NodeKind; c?: string; s?: number; o?: number; ring?: string; scale?: number; children?: React.ReactNode}> = ({x, y, kind, c, s = 1, o = 1, ring, scale = 1, children}) => {
  const col = c || (kind === 'ast' || kind === 'astw' ? P.ast : kind === 'nt' ? P.nt : kind === 't' ? P.tok : P.val);
  const base: React.CSSProperties = {position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${scale})`, opacity: o, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: ring ? `0 0 0 5px ${ring}` : '0 10px 24px rgba(0,0,0,0.4)'};
  if (kind === 'ast') {
    const d = 74 * s;
    return <div style={{...base, width: d, height: d, borderRadius: d, background: `radial-gradient(circle at 35% 30%, ${rgba(col, 0.45)}, ${rgba(col, 0.18)})`, border: `3px solid ${col}`, fontFamily: MONO, fontWeight: 700, fontSize: 34 * s, color: C.text}}>{children}</div>;
  }
  if (kind === 'astw') {
    return <div style={{...base, padding: `${8 * s}px ${18 * s}px`, borderRadius: 999, background: rgba(col, 0.25), border: `3px solid ${col}`, fontFamily: MONO, fontWeight: 700, fontSize: 28 * s, color: C.text}}>{children}</div>;
  }
  if (kind === 'nt') {
    return <div style={{...base, padding: `${6 * s}px ${16 * s}px`, borderRadius: 10 * s, background: rgba(col, 0.2), border: `2.5px solid ${col}`, fontFamily: FONT, fontStyle: 'italic', fontWeight: 700, fontSize: 28 * s, color: C.text}}>{children}</div>;
  }
  if (kind === 't') {
    return <div style={{...base, padding: `${4 * s}px ${14 * s}px`, borderRadius: 999, background: rgba(col, 0.2), border: `2.5px solid ${col}`, fontFamily: MONO, fontWeight: 700, fontSize: 34 * s, color: C.text, minWidth: 22 * s, textAlign: 'center'}}>{children}</div>;
  }
  return <div style={{...base, padding: `${4 * s}px ${14 * s}px`, borderRadius: 12, background: rgba(col, 0.92), fontFamily: MONO, fontWeight: 800, fontSize: 32 * s, color: C.bg}}>{children}</div>;
};

/** Draws a laid-out tree. Each node grows in on the cue, in breadth-first order (or with vis()).
    kind: 'ast' draws every node round; 'parse' draws inner nodes as nonterminals and leaves as terminals. */
export const TreeView: React.FC<{L: Layout; kind: 'ast' | 'parse'; at?: K; d?: number; step?: number; s?: number; color?: string; edge?: string; ew?: number;
  vis?: (id: string, i: number) => number; sty?: (id: string) => NStyle | undefined; labels?: Record<string, React.ReactNode>; opacity?: number}> =
  ({L, kind, at = 0, d = 0, step = 5, s = 1, color, edge, ew = 4, vis, sty, labels = {}, opacity = 1}) => {
    const S = useS();
    const order = L.nodes.map(nd => nd.id);
    const p = (id: string) => vis ? vis(id, order.indexOf(id)) : Math.min(1, S.sp(at, d + order.indexOf(id) * step));
    const pos = (id: string) => { const st = sty?.(id); const nd = L.byId[id]; return {x: st?.x ?? nd.x, y: st?.y ?? nd.y}; };
    const ecol = edge || (kind === 'ast' ? rgba(color || P.ast, 0.75) : rgba(color || P.nt, 0.6));
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {L.edges.map(([a, b]) => {
            const pb = p(b), sa = sty?.(a), sb = sty?.(b);
            if (pb <= 0) return null;
            const A = pos(a), B = pos(b);
            const o = Math.min(sa?.o ?? 1, sb?.o ?? 1);
            return <line key={a + b} x1={A.x} y1={A.y} x2={lerp(A.x, B.x, pb)} y2={lerp(A.y, B.y, pb)} stroke={sb?.c ? rgba(sb.c, 0.75) : ecol} strokeWidth={ew} strokeLinecap="round" opacity={o} />;
          })}
        </svg>
        {L.nodes.map(nd => {
          const pp = p(nd.id);
          if (pp <= 0) return null;
          const st = sty?.(nd.id) || {};
          const k: NodeKind = st.kind || (kind === 'ast' ? 'ast' : nd.leaf ? 't' : 'nt');
          const {x, y} = pos(nd.id);
          return <TNode key={nd.id} x={x} y={y} kind={k} c={st.c || (kind === 'ast' ? color : undefined)} s={s} o={Math.min(1, pp * 1.5) * (st.o ?? 1)} ring={st.ring} scale={(0.6 + 0.4 * pp) * (st.scale ?? 1)}>{st.label ?? labels[nd.id] ?? nd.t}</TNode>;
        })}
      </div>
    );
  };



// ---------------------------------------------------------------- the control token
/** The control token: a small gold disc that is the flow of control. */
export const Token: React.FC<{x: number; y: number; o?: number; s?: number; c?: string}> = ({x, y, o = 1, s = 1, c = P.ctl}) => (
  <div style={{position: 'absolute', left: x - 14 * s, top: y - 14 * s, width: 28 * s, height: 28 * s, borderRadius: 999, opacity: o, background: `radial-gradient(circle at 35% 35%, #fff6d6, ${c})`, boxShadow: `0 0 18px ${rgba(c, 0.9)}`}} />
);

// ---------------------------------------------------------------- the invariant pin
/** A teal pin carrying an assertion, pointing at (x, y). flash 0..1 lights it green. */
export const Pin: React.FC<{x: number; y: number; t: React.ReactNode; flash?: number; o?: number; s?: number; side?: 'right' | 'left'}> = ({x, y, t, flash = 0, o = 1, s = 1, side = 'right'}) => {
  const col = flash > 0.01 ? `rgb(${Math.round(lerp(63, 95, flash))},${Math.round(lerp(214, 224, flash))},${Math.round(lerp(198, 138, flash))})` : P.inv;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: 18, background: col, boxShadow: flash > 0.01 ? `0 0 ${20 * flash}px ${C.green}` : 'none'}} />
      <div style={{position: 'absolute', left: side === 'right' ? 0 : undefined, right: side === 'left' ? 0 : undefined, top: -3, width: 40, height: 6, background: col, transform: side === 'right' ? 'translateX(0)' : undefined}} />
      <div style={{position: 'absolute', left: side === 'right' ? 38 : undefined, right: side === 'left' ? 38 : undefined, top: -24, whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: 12, background: rgba(col, 0.16 + 0.2 * flash), border: `2.5px solid ${col}`, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>{t}</div>
    </div>
  );
};

// ---------------------------------------------------------------- code panels
export type CLine = {t: React.ReactNode; ind?: number};
/** A code panel: one line per entry; active line index gets a gold gutter bar. Line i's centre y = y + pad + i*lh + lh/2. */
export const Code: React.FC<{x: number; y: number; w: number; lines: CLine[]; lh?: number; s?: number; active?: number; title?: React.ReactNode; color?: string; o?: number; dimTo?: number}> =
  ({x, y, w, lines, lh = 46, s = 30, active = -1, title, color = C.slate, o = 1, dimTo}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', padding: '14px 0'}}>
      {title ? <T s={20} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', padding: '0 24px 8px'}}>{title}</T> : null}
      {lines.map((ln, i) => (
        <div key={i} style={{height: lh, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, color: C.text, whiteSpace: 'pre', paddingLeft: 24 + (ln.ind || 0) * s * 1.2, borderLeft: `6px solid ${i === active ? P.ctl : 'transparent'}`, background: i === active ? rgba(P.ctl, 0.1) : undefined, opacity: dimTo !== undefined && i > dimTo ? 0.25 : 1}}><span style={{whiteSpace: 'pre'}}>{ln.t}</span></div>
      ))}
    </div>
  );
export const codeY = (y: number, i: number, lh = 46, title = false) => y + 14 + (title ? 34 : 0) + i * lh + lh / 2;
/** Keyword and name styling for pseudocode. */
export const kw = (t: string) => <b style={{color: P.kw, fontWeight: 800}}>{t}</b>;
export const nm = (t: string) => <i style={{color: C.text}}>{t}</i>;
export const as_ = (t: React.ReactNode) => <span style={{color: P.inv}}>{'{ '}{t}{' }'}</span>;

// ---------------------------------------------------------------- the runs
export const INPUT = [1, 1, 2, 2, 2, 3, 1, 4, 4];
export const RUNS: [number, number][] = [[0, 1], [2, 4], [5, 5], [6, 6], [7, 8]];
/** Number chips in a row, with optional run brackets (count of runs shown) and highlights. */
export const Chips: React.FC<{x: number; y: number; vals: (number | string)[]; cell?: number; runs?: number; hi?: Record<number, string>; dim?: (i: number) => number; s?: number}> = ({x, y, vals, cell = 78, runs = 0, hi = {}, dim, s = 40}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    {RUNS.slice(0, runs).map(([a, b], k) => (
      <div key={k} style={{position: 'absolute', left: a * cell - 6, top: -8, width: (b - a + 1) * cell + 0, height: cell + 4, borderRadius: 14, background: rgba(C.teal, 0.12), border: `2.5px solid ${rgba(C.teal, 0.8)}`}} />
    ))}
    {vals.map((v, i) => (
      <div key={i} style={{position: 'absolute', left: i * cell + 6, top: 2, width: cell - 18, height: cell - 18, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: C.text, background: rgba(hi[i] || P.val, hi[i] ? 0.35 : 0.16), border: `2.5px solid ${hi[i] || rgba(P.val, 0.7)}`, opacity: dim ? dim(i) : 1}}>{v}</div>
    ))}
  </div>
);

// ---------------------------------------------------------------- interpreters
export type UStep = {line: number; x: number | null; next: number | null; pos: number; out: number[]; jump?: [number, number]};
/** The structured program (Fig. 3.4), as lines: 0 read(x); 1 while x≠0 do begin; 2 writeln(x); 3 repeat read(next) until next≠x; 4 x := next; 5 end. */
export const runUniq = (inp: number[]): UStep[] => {
  const st: UStep[] = []; let pos = 0, x: number | null = null, next: number | null = null; const out: number[] = [];
  const rec = (line: number) => st.push({line, x, next, pos, out: [...out]});
  x = inp[pos++]; rec(0);
  while (true) {
    rec(1);
    if (x === 0) break;
    out.push(x!); rec(2);
    do { next = inp[pos++]; rec(3); } while (next === x);
    x = next; rec(4);
  }
  rec(5);
  return st;
};
/** The goto program (Fig. II.1a), lines: 0 read(x); 1 "2: if x = 0 then goto 8"; 2 writeln(x); 3 "4: read(next)"; 4 if next = x then goto 4; 5 x := next; 6 goto 2; 7 "8: ;" */
export const runGoto = (inp: number[]): UStep[] => {
  const st: UStep[] = []; let pos = 0, x: number | null = null, next: number | null = null; const out: number[] = [];
  const rec = (line: number, jump?: [number, number]) => st.push({line, x, next, pos, out: [...out], jump});
  x = inp[pos++]; rec(0);
  let pc = 1;
  while (true) {
    if (pc === 1) { if (x === 0) { rec(1, [1, 7]); rec(7); break; } rec(1); out.push(x!); rec(2); pc = 3; }
    if (pc === 3) { next = inp[pos++]; rec(3); if (next === x) { rec(4, [4, 3]); continue; } rec(4); x = next; rec(5); rec(6, [6, 1]); pc = 1; }
  }
  return st;
};
/** Step index at a frame, given a start frame and frames per step. */
export const stepAt = (f: number, start: number, per: number, n: number) => (f < start ? -1 : Math.min(n - 1, Math.floor((f - start) / per)));

// ---------------------------------------------------------------- flow diagrams
export const Diamond: React.FC<{x: number; y: number; t: React.ReactNode; r?: number; c?: string; o?: number}> = ({x, y, t, r = 56, c = P.ctl, o = 1}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: o}}>
    <div style={{position: 'absolute', inset: r * 0.29, transform: 'rotate(45deg)', borderRadius: 10, background: rgba(c, 0.16), border: `3px solid ${c}`}} />
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text}}>{t}</div>
  </div>
);
export const FBox: React.FC<{x: number; y: number; t: React.ReactNode; w?: number; h?: number; c?: string; o?: number; round?: boolean}> = ({x, y, t, w = 120, h = 64, c = C.blue, o = 1, round}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o, borderRadius: round ? h : 12, background: rgba(c, 0.16), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text}}>{t}</div>
);
export const Dot: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = C.text}) => <div style={{position: 'absolute', left: x - 8, top: y - 8, width: 16, height: 16, borderRadius: 16, background: c}} />;
/** An SVG path that draws on with progress p, with an arrowhead at its end. */
export const FPath: React.FC<{d: string; p?: number; c?: string; w?: number; head?: boolean; dash?: boolean; o?: number}> = ({d, p = 1, c = rgba(C.slate, 0.8), w = 4, head = true, dash, o = 1}) => {
  if (p <= 0) return null;
  return (
    <g opacity={o}>
      <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? '0.012 0.012' : '1 1'} strokeDashoffset={dash ? 0 : 1 - p} />
      {head && p >= 0.98 ? <ArrowEnd d={d} c={c} w={w} /> : null}
    </g>
  );
};
const ArrowEnd: React.FC<{d: string; c: string; w: number}> = ({d, c, w}) => {
  const L = getLength(d); const pt = getPointAtLength(d, L); const tg = getTangentAtLength(d, Math.max(0, L - 0.5));
  const ang = Math.atan2(tg.y, tg.x) * 180 / Math.PI; const hs = w * 3;
  return <polygon points={`0,0 ${-hs * 1.4},${-hs * 0.7} ${-hs * 1.4},${hs * 0.7}`} fill={c} transform={`translate(${pt.x} ${pt.y}) rotate(${ang})`} />;
};
/** A point along an SVG path at progress u (0..1). */
export const along = (d: string, u: number) => { const L = getLength(d); return getPointAtLength(d, clamp01(u) * L); };

// ---------------------------------------------------------------- small pieces
export const Tok: React.FC<{c?: string; s?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.amber, s = 30, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.18}px ${s * 0.42}px`, borderRadius: s * 0.3, background: rgba(c, 0.18), border: `2.5px solid ${c}`, fontFamily: MONO, fontWeight: 700, fontSize: s, color: C.text, lineHeight: 1.15, whiteSpace: 'nowrap', ...style}}>{children}</span>
);
export const VarBox: React.FC<{x: number; y: number; name: string; v: React.ReactNode; w?: number; hi?: boolean; children?: React.ReactNode}> = ({x, y, name, v, w = 130, hi, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w}}>
    <T s={24} w={700} c={C.dim} center style={{fontStyle: 'italic'}}>{name}</T>
    <div style={{position: 'relative', height: 90, marginTop: 4, borderRadius: 14, border: `3px solid ${hi ? P.ctl : P.val}`, background: rgba(P.val, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 48, color: C.text, overflow: 'hidden'}}>{v}{children}</div>
  </div>
);
export const Gram: React.FC<{x: number; y: number; w: number; lines: React.ReactNode[]; at?: K; d?: number; step?: number; s?: number; title?: string; color?: string; o?: number}> =
  ({x, y, w, lines, at = 0, d = 0, step = 6, s = 30, title, color = P.nt, o = 1}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, S.lin(at, 8, d)) * o, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(color, 0.55)}`, borderTop: `6px solid ${color}`, padding: `${s * 0.5}px ${s * 0.8}px`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
        {title ? <T s={s * 0.62} w={800} c={color} style={{letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: s * 0.3}}>{title}</T> : null}
        {lines.map((ln, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.5, whiteSpace: 'pre', color: C.text, opacity: S.lin(at, 10, d + i * step)}}>{ln}</div>)}
      </div>
    );
  };
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>
);
export const Illus: React.FC<{x: number; y: number; t?: string}> = ({x, y, t = 'for example'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
export const Who: React.FC<{x: number; y: number; at?: K; d?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  return <T s={24} w={600} c={C.dim} style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 12, d), fontStyle: 'italic', whiteSpace: 'nowrap'}}>— {children}</T>;
};
export {CL as CLAMP, interpolate, useS};
export type {K};

// ================================================================ Days Are Not Integers additions
/** The type colours: the video's colour scheme. */
export const TC = {int: C.blue, char: C.green, real: C.amber, bool: C.violet, set: C.teal, ptr: C.gold, raw: '#7d89ad', bad: C.red};

export type Cell = {w?: number; t?: React.ReactNode; c?: string; o?: number; dash?: boolean; hi?: boolean; sub?: React.ReactNode; hatch?: boolean};
/** The memory strip: cells laid left to right from x, each U pixels per unit of width, with optional address labels. */
export const Strip: React.FC<{x: number; y: number; cells: Cell[]; U?: number; h?: number; addr?: (i: number) => React.ReactNode; s?: number; o?: number}> = ({x, y, cells, U = 64, h = 70, addr, s = 30, o = 1}) => {
  let cx = x;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {cells.map((c, i) => {
        const w = (c.w ?? 1) * U, left = cx; cx += w;
        const col = c.c || TC.raw;
        return (
          <div key={i} style={{position: 'absolute', left, top: y, width: w, height: h, boxSizing: 'border-box', border: `2px ${c.dash ? 'dashed' : 'solid'} ${c.hi ? C.text : rgba(col, 0.85)}`, background: c.hatch ? `repeating-linear-gradient(45deg, ${rgba(C.red, 0.25)} 0 6px, transparent 6px 12px)` : rgba(col, c.t !== undefined ? 0.2 : 0.06), opacity: c.o ?? 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden'}}>
            {c.t}
            {c.sub !== undefined ? <div style={{position: 'absolute', top: h + 4, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: C.dim}}>{c.sub}</div> : null}
            {addr ? <div style={{position: 'absolute', top: h + 4, left: 2, fontFamily: MONO, fontSize: 16, color: C.dim}}>{addr(i)}</div> : null}
          </div>
        );
      })}
    </div>
  );
};
/** x position of the left edge of cell k in a strip. */
export const cellX = (x: number, cells: Cell[], k: number, U = 64) => x + cells.slice(0, k).reduce((a, c) => a + (c.w ?? 1) * U, 0);

/** A pointer arrow: a curved arc from (x1,y1) to (x2,y2), gold, red when dangling. p draws it on. */
export const PArrow: React.FC<{x1: number; y1: number; x2: number; y2: number; bend?: number; c?: string; p?: number; dash?: boolean; w?: number}> = ({x1, y1, x2, y2, bend = -80, c = TC.ptr, p = 1, dash, w = 4}) => {
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bend;
  const d = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
  const ang = Math.atan2(y2 - my, x2 - mx) * 180 / Math.PI;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash ? '0.02 0.015' : '1 1'} strokeDashoffset={dash ? 0 : 1 - p} strokeLinecap="round" opacity={dash ? p : 1} />
      {p >= 0.97 ? <polygon points="0,0 -16,-8 -16,8" fill={c} transform={`translate(${x2} ${y2}) rotate(${ang})`} /> : null}
    </svg>
  );
};
/** A one-word pointer box. */
export const PtrBox: React.FC<{x: number; y: number; name: string; c?: string; nil?: boolean}> = ({x, y, name, c = TC.ptr, nil}) => (
  <div style={{position: 'absolute', left: x - 28, top: y - 28, width: 56, height: 56}}>
    <T s={26} w={800} c={C.text} style={{position: 'absolute', left: -46, top: 10, fontStyle: 'italic', width: 40, textAlign: 'right'}}>{name}</T>
    <div style={{width: 56, height: 56, borderRadius: 8, border: `3px solid ${c}`, background: rgba(c, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {nil ? <span style={{fontFamily: MONO, fontSize: 18, color: C.dim}}>nil</span> : <div style={{width: 14, height: 14, borderRadius: 14, background: c}} />}
    </div>
  </div>
);

// ================================================================ A Frame for Every Call additions
/** The video's colour scheme: the three steps, the two links, the four methods. */
export const FC = {scope: C.teal, loc: C.blue, val: C.amber, ctl: C.gold, acc: C.violet, byVal: C.blue, byRef: C.gold, byVR: C.teal, byName: C.violet, bad: C.red};

export type FField = {k: React.ReactNode; v?: React.ReactNode; c?: string; hi?: boolean; o?: number};
export const FH = 42;
export const frameH = (n: number, title = true) => (title ? 44 : 6) + n * FH + 8;
/** One activation record: a titled card with labelled field rows. */
export const FrameCard: React.FC<{x: number; y: number; w?: number; title?: React.ReactNode; fields: FField[]; c?: string; o?: number; shade?: boolean; s?: number}> =
  ({x, y, w = 300, title, fields, c = C.blue, o = 1, shade, s = 22}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${rgba(c, 0.85)}`, background: shade ? rgba(c, 0.22) : '#0f1630', boxShadow: '0 10px 26px rgba(0,0,0,0.4)', paddingBottom: 8}}>
      {title !== undefined ? <div style={{height: 44, display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: FONT, fontWeight: 800, fontSize: s + 4, color: c}}>{title}</div> : <div style={{height: 6}} />}
      {fields.map((f, i) => (
        <div key={i} style={{height: FH, margin: '0 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${rgba(C.line, 0.9)}`, padding: '0 8px', opacity: f.o ?? 1, background: f.hi ? rgba(f.c || c, 0.22) : undefined, borderRadius: f.hi ? 6 : 0}}>
          <span style={{fontFamily: FONT, fontWeight: 600, fontSize: s, color: f.c || C.dim}}>{f.k}</span>
          {f.v !== undefined ? <span style={{fontFamily: MONO, fontWeight: 700, fontSize: s + 2, color: C.text, whiteSpace: 'pre'}}>{f.v}</span> : null}
        </div>
      ))}
    </div>
  );

/** Program L, the scope example, on one fixed card. ren: 0..1 morphs D's n into r. hl: highlighted line. */
export const LCODE = (ren = 0): CLine[] => {
  const nr = (o: number) => ren <= 0 ? 'n' : ren >= 1 ? <span style={{color: C.teal}}>r</span> : <span style={{color: C.teal, opacity: 1}}>{ren < 0.5 ? 'n' : 'r'}</span>;
  return [
    {t: <>{kw('program')} L;</>},
    {t: <>{kw('var')} n : char;</>, ind: 1},
    {t: <>{kw('procedure')} W;</>, ind: 1},
    {t: <>{kw('begin')} writeln(n) {kw('end')};</>, ind: 1},
    {t: <>{kw('procedure')} D;</>, ind: 1},
    {t: <>{kw('var')} {nr(ren)} : char;</>, ind: 2},
    {t: <>{kw('begin')} {nr(ren)} := 'D'; W {kw('end')};</>, ind: 1},
    {t: <>{kw('begin')}</>},
    {t: <>n := 'L'; W; D</>, ind: 1},
    {t: <>{kw('end')}.</>},
  ];
};
export const LCard: React.FC<{x?: number; y?: number; active?: number; ren?: number; o?: number; w?: number}> = ({x = 120, y = 270, active = -1, ren = 0, o = 1, w = 640}) => (
  <Code x={x} y={y} w={w} lines={LCODE(ren)} lh={50} s={30} active={active} title="program L" o={o} />
);

/** The three-link chain, small, for the top-right ribbon. lit: indices of links to light (0 scope, 1 activation, 2 state). */
export const Ribbon: React.FC<{lit: number[]; o?: number}> = ({lit, o = 1}) => {
  const parts = ['name', 'declaration', 'location', 'value'];
  const cols = [FC.scope, FC.loc, FC.val];
  return (
    <div style={{position: 'absolute', right: 70, top: 52, display: 'flex', alignItems: 'center', gap: 8, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700}}>
      {parts.map((p, i) => (
        <React.Fragment key={p}>
          <span style={{color: C.dim}}>{p}</span>
          {i < 3 ? <span style={{color: lit.includes(i) ? cols[i] : rgba(C.dim, 0.35), fontSize: 26}}>→</span> : null}
        </React.Fragment>
      ))}
    </div>
  );
};
