// The recurring pieces of The Easy Part: trees (laid out from a nested spec, so every tree on
// screen is the real tree), the stack tube, token chips, grammar panels, the spine card, the
// date card, and wrappers for effects.
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';

type K = string | number;

// ---------------------------------------------------------------- palette additions
/** Colours with a fixed meaning for the whole video. */
export const P = {
  raw: '#dfe5f5',      // raw characters
  tok: C.amber,        // tokens and terminals
  nt: C.violet,        // nonterminals and grammar rules
  ast: C.teal,         // abstract syntax
  val: C.green,        // values and meaning
  cy: '#4cc3ff',       // reading one
  mg: '#ff5fd2',       // reading two
  bad: C.red,
  spine: C.blue,
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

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

// ---------------------------------------------------------------- the stack
/** A vertical stack tube with its values, bottom first. lift: index of a value shown leaving. */
export const StackTube: React.FC<{x: number; y: number; vals: (number | string)[]; w?: number; h?: number; cell?: number; hi?: number; mark?: number}> = ({x, y, vals, w = 200, h = 380, cell = 76, hi = -1, mark}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', inset: 0, borderLeft: `5px solid ${C.slate}`, borderRight: `5px solid ${C.slate}`, borderBottom: `5px solid ${C.slate}`, borderRadius: '0 0 22px 22px', background: rgba(C.slate, 0.06)}} />
    {mark !== undefined ? (
      <div style={{position: 'absolute', left: -30, right: -30, top: h - 10 - mark * cell, borderTop: `3px dashed ${C.amber}`}}>
        <T s={20} w={700} c={C.amber} style={{position: 'absolute', right: -120, top: -16}}>depth {mark}</T>
      </div>
    ) : null}
    {vals.map((v, i) => (
      <div key={i} style={{position: 'absolute', left: 14, width: w - 28, height: cell - 10, top: h - 10 - (i + 1) * cell + 5, borderRadius: 12, background: rgba(i === hi ? P.val : C.blue, 0.22), border: `3px solid ${i === hi ? P.val : C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.text}}>{v}</div>
    ))}
    <T s={22} w={700} c={C.dim} center style={{position: 'absolute', left: 0, right: 0, top: h + 14, letterSpacing: 3, textTransform: 'uppercase'}}>stack</T>
  </div>
);

/** Runs a postfix token list; returns the stack after each token. */
export const runPostfix = (toks: string[]): number[][] => {
  const st: number[] = [];
  const out: number[][] = [];
  for (const t of toks) {
    if ('+-*/−'.includes(t)) {
      const b = st.pop()!, a = st.pop()!;
      st.push(t === '+' ? a + b : t === '*' ? a * b : t === '/' ? a / b : a - b);
    } else st.push(+t);
    out.push([...st]);
  }
  return out;
};

// ---------------------------------------------------------------- small pieces
/** A mono token chip. */
export const Tok: React.FC<{c?: string; s?: number; bold?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = P.tok, s = 34, bold, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.18}px ${s * 0.42}px`, borderRadius: s * 0.3, background: rgba(c, 0.18), border: `2.5px solid ${c}`, fontFamily: bold ? FONT : MONO, fontWeight: bold ? 800 : 700, fontSize: s, color: C.text, lineHeight: 1.15, whiteSpace: 'nowrap', ...style}}>{children}</span>
);

/** A token in the source's convention: bold name with a subscript. */
export const TokSub: React.FC<{t: string; sub?: string; s?: number; c?: string}> = ({t, sub, s = 32, c = P.tok}) => (
  <Tok c={c} s={s} bold>{t}{sub ? <sub style={{fontFamily: MONO, fontSize: s * 0.6, fontWeight: 700, color: c, marginLeft: 2}}>{sub}</sub> : null}</Tok>
);

/** A grammar panel: rules typed in one line at a time, optionally one line lit. */
export const Gram: React.FC<{x: number; y: number; w: number; lines: React.ReactNode[]; at?: K; d?: number; step?: number; s?: number; lit?: number[]; title?: string; color?: string; out?: K; o?: number}> =
  ({x, y, w, lines, at = 0, d = 0, step = 6, s = 32, lit, title, color = P.nt, out, o = 1}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const oo = (out === undefined ? 1 : 1 - S.lin(out, 8)) * o;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, S.lin(at, 8, d)) * oo, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(color, 0.55)}`, borderTop: `6px solid ${color}`, padding: `${s * 0.5}px ${s * 0.8}px`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
        {title ? <T s={s * 0.62} w={800} c={color} style={{letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: s * 0.3}}>{title}</T> : null}
        {lines.map((ln, i) => {
          const p = S.lin(at, 10, d + i * step);
          const isLit = lit ? lit.includes(i) : false;
          return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.5, whiteSpace: 'pre', color: C.text, opacity: p * (lit && !isLit ? 0.38 : 1), transform: `translateX(${(1 - p) * -16}px)`, background: isLit ? rgba(color, 0.16) : undefined, borderRadius: 8, padding: '0 8px'}}>{ln}</div>;
        })}
      </div>
    );
  };
/** Angle-bracket nonterminal for BNF lines. */
export const nt = (t: string) => <span style={{color: P.nt}}>{'<'}{t}{'>'}</span>;
export const kw = (t: string) => <span style={{color: P.tok, fontWeight: 700}}>{t}</span>;

/** The spine card: b*b − 4*a*c in a small blue card, top-left by default. */
export const Spine: React.FC<{at?: K; d?: number; x?: number; y?: number; children?: React.ReactNode; sub?: React.ReactNode; out?: K}> = ({at = 0, d = 0, x = 1480, y = 60, children, sub, out}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.5) * o, transform: `translateY(${(1 - p) * -20}px)`, borderRadius: 14, background: rgba(P.spine, 0.14), border: `2.5px solid ${P.spine}`, padding: '8px 18px'}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text, whiteSpace: 'nowrap'}}>{children ?? 'b*b − 4*a*c'}</div>
      {sub ? <T s={20} w={600} c={C.dim}>{sub}</T> : null}
    </div>
  );
};

/** The form/meaning divider. */
export const Divider: React.FC<{x?: number; y0?: number; y1?: number; p?: number; left?: string; right?: string}> = ({x = 960, y0 = 250, y1 = 900, p = 1, left = 'syntax', right = 'semantics'}) => (
  <>
    <div style={{position: 'absolute', left: x - 1.5, top: y0, width: 3, height: (y1 - y0) * p, background: rgba(C.slate, 0.55)}} />
    <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: x - 260, top: y1 + 10, width: 230, textAlign: 'right', letterSpacing: 3, textTransform: 'uppercase', opacity: p}}>{left}</T>
    <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: x + 30, top: y1 + 10, width: 260, letterSpacing: 3, textTransform: 'uppercase', opacity: p}}>{right}</T>
  </>
);

/** The date card: the rule as ten slots, filled with 01/02/2001. fill: how many characters are in (0..10). */
export const DATE = '01/02/2001';
export const DateSlots: React.FC<{x: number; y: number; fill?: number; ok?: number; cell?: number}> = ({x, y, fill = 10, ok = 1, cell = 70}) => {
  const rule = 'DD/DD/DDDD';
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 10}}>
      {rule.split('').map((r, i) => {
        const has = i < fill;
        const slash = r === '/';
        return (
          <div key={i} style={{width: slash ? cell * 0.55 : cell, height: cell * 1.25, position: 'relative'}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, border: slash ? 'none' : `3px ${has ? 'solid' : 'dashed'} ${has ? rgba(P.val, 0.4 + 0.6 * ok) : rgba(C.slate, 0.6)}`, background: has && !slash ? rgba(P.val, 0.08 * ok) : undefined}} />
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: cell * 0.72, color: has ? C.text : rgba(C.slate, 0.8)}}>{has ? DATE[i] : r}</div>
          </div>
        );
      })}
    </div>
  );
};

/** A calendar page: month name and big day number. */
export const CalPage: React.FC<{x: number; y: number; c: string; month: string; day: string; place: string; o?: number; rise?: number}> = ({x, y, c, month, day, place, o = 1, rise = 1}) => (
  <div style={{position: 'absolute', left: x, top: y + (1 - rise) * 60, width: 300, opacity: o}}>
    <div style={{borderRadius: 18, overflow: 'hidden', border: `3px solid ${c}`, background: '#f4f6fb', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
      <div style={{background: c, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 32, textAlign: 'center', padding: '8px 0', letterSpacing: 2}}>{month}</div>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 120, color: '#1a2140', textAlign: 'center', lineHeight: 1.15}}>{day}</div>
      <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 24, color: '#59607a', textAlign: 'center', paddingBottom: 10}}>2001</div>
    </div>
    <T s={26} w={700} c={c} center style={{marginTop: 12}}>{place}</T>
  </div>
);

// ---------------------------------------------------------------- effects
/** Wraps HTML so a GPU effect can be applied to it. */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>
);

/** A label marking something drawn for the video rather than taken from the source. */
export const Illus: React.FC<{x: number; y: number; t?: string}> = ({x, y, t = 'illustration'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px'}}>{t}</div>
);

/** An on-screen attribution line (names stay off the narration). */
export const Who: React.FC<{x: number; y: number; at?: K; d?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  return <T s={24} w={600} c={C.dim} style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 12, d), fontStyle: 'italic'}}>— {children}</T>;
};

export {CL, interpolate, useS};
export type {K};
