// The module tree: the recurring element of "A Place for Everything" (both parts).
// A horizontal tree with `crate` at the left, module nodes as teal pills, function leaves in blue,
// and a privacy state on every node: dim and closed while private, bright and open once `pub`.
// Shared with Part 2 through scratchpad rpl67/shared/ch7-moduletree.tsx: copy unchanged, add elsewhere.
import React from 'react';
import {interpolate} from 'remotion';
import {C, MONO, FONT, rgba, useS, CL} from './kit';

type K = string | number;
export type TKind = 'crate' | 'mod' | 'fn' | 'item';
export type TNode = {
  id: string; label?: string; kind: TKind; parent?: string;
  at?: K; d?: number;            // when the node (and its edge) draws in; default: at once
  pub?: boolean | K;             // public from the start (true), or from a cue
  out?: K;                       // fades out on a cue
};
export type Box = {x: number; y: number; w: number; h: number; cx: number; cy: number; depth: number};
export type TreeOpts = {x?: number; y?: number; colW?: number; rowH?: number; s?: number};

const kindColor = (k: TKind) => k === 'crate' ? C.violet : k === 'mod' ? C.teal : k === 'fn' ? C.blue : C.gold;
export const nodeW = (n: TNode, s = 30) => Math.max(n.kind === 'crate' ? 150 : 120, (n.label ?? n.id).length * s * 0.62 + 40);

/** Lays the tree out: x by depth, leaves stacked top to bottom in the order given, parents centred on their children. */
export function treeLayout(nodes: TNode[], o: TreeOpts = {}): Record<string, Box> {
  const {x = 120, y = 300, colW = 330, rowH = 74, s = 30} = o;
  const kids: Record<string, string[]> = {};
  const roots: string[] = [];
  for (const n of nodes) { if (n.parent) (kids[n.parent] ||= []).push(n.id); else roots.push(n.id); }
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const out: Record<string, Box> = {};
  let row = 0;
  const place = (id: string, depth: number): number => {
    const ch = kids[id] || [];
    let cy: number;
    if (!ch.length) { cy = y + row * rowH; row++; }
    else { const ys = ch.map(c => place(c, depth + 1)); cy = (ys[0] + ys[ys.length - 1]) / 2; }
    const w = nodeW(byId[id], s), h = s * 1.6;
    const bx = x + depth * colW;
    out[id] = {x: bx, y: cy - h / 2, w, h, cx: bx + w / 2, cy, depth};
    return cy;
  };
  roots.forEach(r => place(r, 0));
  return out;
}

/** The point where an edge leaves a node (right side) or enters it (left side). */
export const portOut = (b: Box) => ({x: b.x + b.w, y: b.cy});
export const portIn = (b: Box) => ({x: b.x, y: b.cy});
const elbow = (a: {x: number; y: number}, b: {x: number; y: number}) => {
  const mx = a.x + Math.max(18, (b.x - a.x) * 0.45);
  return `M${a.x},${a.y} L${mx},${a.y} L${mx},${b.y} L${b.x},${b.y}`;
};
const elbowLen = (a: {x: number; y: number}, b: {x: number; y: number}) => Math.abs(b.x - a.x) + Math.abs(b.y - a.y);

export type Route = {
  ids: string[];      // node ids along the route, in order
  at: K; d?: number;  // starts drawing on a cue
  color?: string;
  step?: number;      // frames per segment
  bad?: {from: number; at: K; d?: number};   // segments from index `from` turn red on a cue
  out?: K;
  w?: number;
  start?: string;     // optional extra start node drawn as a dot (a route that starts beside a node)
};

/** Fraction of a node's "public-ness": 0 private, 1 public. */
const pubAmt = (S: ReturnType<typeof useS>, n: TNode) =>
  n.pub === true ? 1 : n.pub === undefined || n.pub === false ? 0 : S.ease(n.pub, 14);

export const ModuleTree: React.FC<{
  nodes: TNode[]; opts?: TreeOpts; layout?: Record<string, Box>;
  pulse?: {ids: string[]; at: K; d?: number}[];          // a brief glow on nodes
  litEdges?: {child: string; at: K; d?: number; c?: string}[];  // an edge brightening
  routes?: Route[];
  tags?: {id: string; t: React.ReactNode; at: K; d?: number; c?: string; side?: 'r' | 'b' | 't'}[];
  dimAll?: K;          // fade the whole tree back (for overlays)
  hide?: string[];     // node ids not drawn (a scene draws them itself)
}> = ({nodes, opts = {}, layout, pulse = [], litEdges = [], routes = [], tags = [], dimAll, hide = []}) => {
  const S = useS();
  const L = layout ?? treeLayout(nodes, opts);
  const s = opts.s ?? 30;
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const appear = (n: TNode) => (n.at === undefined ? 1 : S.ease(n.at, 14, n.d ?? 0)) * (n.out === undefined ? 1 : 1 - S.lin(n.out, 10));
  const dim = dimAll === undefined ? 1 : 1 - 0.6 * S.lin(dimAll, 12);
  const glow = (id: string) => Math.max(0, ...pulse.filter(p => p.ids.includes(id)).map(p => {
    const f0 = S.at(p.at, p.d ?? 0);
    return interpolate(S.f, [f0, f0 + 8, f0 + 30], [0, 1, 0.25], CL);
  }));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {nodes.filter(n => n.parent && !hide.includes(n.id)).map(n => {
          const a = portOut(L[n.parent!]), b = portIn(L[n.id]);
          const p = appear(n);
          if (p <= 0) return null;
          const le = litEdges.find(e => e.child === n.id);
          const lit = le ? S.ease(le.at, 12, le.d ?? 0) : 0;
          const len = elbowLen(a, b);
          const pubN = pubAmt(S, n);
          return (
            <path key={n.id} d={elbow(a, b)} fill="none" stroke={lit > 0 ? (le!.c ?? C.text) : rgba(C.slate, 0.45 + 0.4 * pubN)} strokeWidth={3 + 2 * lit}
              strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} strokeLinejoin="round" />
          );
        })}
        {routes.map((r, ri) => {
          const segs = r.ids.slice(1).map((id, i) => ({a: L[r.ids[i]], b: L[id]}));
          const step = r.step ?? 12;
          const col = r.color ?? C.gold;
          const o = r.out === undefined ? 1 : 1 - S.lin(r.out, 10);
          return (
            <g key={ri} opacity={o}>
              {r.start ? (() => { const b = L[r.start]; const pr = S.ease(r.at, 8, r.d ?? 0); return pr > 0 ? <circle cx={b.x - 26} cy={b.cy} r={11 * pr} fill={col} /> : null; })() : null}
              {segs.map((sg, i) => {
                const pr = S.ease(r.at, step, (r.d ?? 0) + i * step);
                if (pr <= 0) return null;
                // a child edge goes parent → child (out → in); a route may also climb child → parent
                const down = sg.b.depth > sg.a.depth;
                const pa = down ? portOut(sg.a) : portIn(sg.a), pb = down ? portIn(sg.b) : portOut(sg.b);
                const d = down ? elbow(pa, pb) : elbow(pb, pa);
                const len = elbowLen(pa, pb);
                const bad = r.bad && i >= r.bad.from ? S.ease(r.bad.at, 10, r.bad.d ?? 0) : 0;
                return (
                  <path key={i} d={d} fill="none" stroke={bad > 0.5 ? C.red : col} strokeWidth={r.w ?? 9} strokeLinecap="round" strokeLinejoin="round" opacity={0.9}
                    strokeDasharray={`${len} ${len}`} strokeDashoffset={down ? len * (1 - pr) : -len * (1 - pr)} />
                );
              })}
            </g>
          );
        })}
      </svg>
      {nodes.filter(n => !hide.includes(n.id)).map(n => {
        const b = L[n.id];
        const p = appear(n);
        if (p <= 0) return null;
        const col = kindColor(n.kind);
        const pu = n.kind === 'crate' ? 1 : pubAmt(S, n);
        const g = glow(n.id);
        const isFn = n.kind === 'fn';
        return (
          <div key={n.id} style={{
            position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, boxSizing: 'border-box', borderRadius: isFn ? 12 : 999,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            fontFamily: MONO, fontSize: s * (isFn ? 0.82 : 0.86), fontWeight: 700, whiteSpace: 'nowrap',
            color: pu > 0.5 ? (isFn ? C.text : C.bg) : rgba(C.text, 0.55),
            background: isFn ? rgba(col, 0.12 + 0.22 * pu) : pu > 0.5 ? col : rgba(col, 0.1 + 0.12 * pu),
            border: `2.5px ${pu > 0.5 ? 'solid' : 'dashed'} ${rgba(col, 0.45 + 0.55 * pu)}`,
            boxShadow: g > 0 ? `0 0 ${28 * g}px ${rgba(col, 0.8 * g)}` : 'none',
            opacity: p, transform: `scale(${0.85 + 0.15 * p})`,
          }}>
            {n.kind !== 'crate' && n.kind !== 'item' ? <Lock open={pu} c={pu > 0.5 && !isFn ? C.bg : col} s={s * 0.5} /> : null}
            <span>{n.label ?? n.id}</span>
          </div>
        );
      })}
      {tags.map((t, i) => {
        const b = L[t.id];
        const p = S.sp(t.at, t.d ?? 0);
        if (S.f < S.at(t.at, t.d ?? 0)) return null;
        const side = t.side ?? 'r';
        const pos = side === 'r' ? {left: b.x + b.w + 14, top: b.cy - 18} : side === 'b' ? {left: b.x, top: b.y + b.h + 8} : {left: b.x, top: b.y - 44};
        return (
          <div key={i} style={{position: 'absolute', ...pos, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: t.c ?? C.red, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 10}px)`, whiteSpace: 'nowrap',
            background: rgba(t.c ?? C.red, 0.12), border: `2px solid ${rgba(t.c ?? C.red, 0.6)}`, borderRadius: 8, padding: '2px 10px'}}>{t.t}</div>
        );
      })}
    </div>
  );
};

/** A small padlock: closed while private (open = 0), shackle lifts as it opens (open = 1). */
export const Lock: React.FC<{open: number; c: string; s?: number}> = ({open, c, s = 16}) => (
  <svg width={s} height={s * 1.25} viewBox="0 0 20 25" style={{flex: 'none'}}>
    <path d={`M5,11 V${7 - 3 * open} a5,5 0 0 1 10,0 V${9 - 4 * open}`} fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round"
      transform={`translate(${open * 4},${-open * 3})`} />
    <rect x={2.5} y={11} width={15} height={11} rx={2.5} fill={c} />
  </svg>
);

/** The restaurant's module tree as most scenes use it (Listing 7-1 plus eat_at_restaurant). */
export const RESTAURANT: TNode[] = [
  {id: 'crate', kind: 'crate'},
  {id: 'front_of_house', kind: 'mod', parent: 'crate'},
  {id: 'hosting', kind: 'mod', parent: 'front_of_house'},
  {id: 'add_to_waitlist', kind: 'fn', parent: 'hosting'},
  {id: 'seat_at_table', kind: 'fn', parent: 'hosting'},
  {id: 'serving', kind: 'mod', parent: 'front_of_house'},
  {id: 'take_order', kind: 'fn', parent: 'serving'},
  {id: 'serve_order', kind: 'fn', parent: 'serving'},
  {id: 'take_payment', kind: 'fn', parent: 'serving'},
];
