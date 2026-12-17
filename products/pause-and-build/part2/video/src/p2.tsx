// Part 2 drawing helpers: search-tree nodes and layouts, inline code spans, and the question strips.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {INK} from './series';

/** Inline mono span in an ink. */
export const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;

export type P = {x: number; y: number};
/** The seven-value tree 50 / 30, 70 / 20, 40, 60, 80, centred at (cx, top), with level spacing dy and leaf spacing dx. */
export const tree7 = (cx: number, top: number, dx = 110, dy = 120, mirror = false): Record<number, P> => {
  const s = mirror ? -1 : 1;
  return {
    50: {x: cx, y: top},
    30: {x: cx - s * 2 * dx, y: top + dy}, 70: {x: cx + s * 2 * dx, y: top + dy},
    20: {x: cx - s * 3 * dx, y: top + 2 * dy}, 40: {x: cx - s * dx, y: top + 2 * dy},
    60: {x: cx + s * dx, y: top + 2 * dy}, 80: {x: cx + s * 3 * dx, y: top + 2 * dy},
  };
};
export const EDGES7: [number, number][] = [[50, 30], [50, 70], [30, 20], [30, 40], [70, 60], [70, 80]];
/** The five-value tree 50 / 30, 70 / 20, 40 (the union and void * runs). */
export const EDGES5: [number, number][] = [[50, 30], [50, 70], [30, 20], [30, 40]];

/** A round tree node with its value. */
export const TNode: React.FC<{p: P; v: React.ReactNode; c?: string; r?: number; rw?: number; o?: number; fill?: string; s?: number; ring?: number; ringC?: string; style?: React.CSSProperties; tc?: string}> =
  ({p, v, c = INK.int, r = 40, rw, o = 1, fill, s, ring = 0, ringC = INK.int, style, tc}) => (
    <div style={{position: 'absolute', left: p.x - (rw ?? r), top: p.y - r, width: 2 * (rw ?? r), height: 2 * r, opacity: o, color: C.text, ...style}}>
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: rw ? r : '50%', border: `3.5px solid ${c}`, background: fill ?? `linear-gradient(${rgba(c, 0.18)}, ${rgba(c, 0.18)}), #0e1529`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s ?? Math.round(r * 0.78), color: tc ?? C.text}}>{v}</div>
      {ring > 0 ? <div style={{position: 'absolute', left: -12, top: -12, right: -12, bottom: -12, borderRadius: rw ? r + 12 : '50%', border: `5px solid ${ringC}`, opacity: ring, transform: `scale(${1.3 - 0.3 * ring})`}} /> : null}
    </div>
  );
/** Tree edges as SVG lines from the bottom of the parent circle to the top of the child. */
export const Edges: React.FC<{pos: Record<number, P>; edges: [number, number][]; c?: string; w?: number; o?: number; r?: number; each?: (a: number, b: number) => {c?: string; o?: number; w?: number; dash?: boolean} | undefined}> =
  ({pos, edges, c = C.line, w = 4, o = 1, r = 40, each}) => (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
      {edges.map(([a, b], i) => {
        const A = pos[a], B = pos[b]; if (!A || !B) return null;
        const L = Math.hypot(B.x - A.x, B.y - A.y), ux = (B.x - A.x) / L, uy = (B.y - A.y) / L;
        const e = each ? each(a, b) || {} : {};
        return <line key={i} x1={A.x + ux * r} y1={A.y + uy * r} x2={B.x - ux * r} y2={B.y - uy * r} stroke={e.c ?? c} strokeWidth={e.w ?? w} strokeLinecap="round" opacity={(e.o ?? 1) * o} strokeDasharray={e.dash ? '8 10' : undefined} />;
      })}
    </svg>
  );

/** The question strips (R3), one per question card. */
export const STRIP = {
  q11: <>Declare a C type for integer binary search trees, using structures and pointers.</>,
  q12: <>Write {m('member(tree, value, eq, lt)')}, with the relations passed in.</>,
  q13: <>Write {m('insert(tree, value, eq, lt)')}: change nothing in the tree you're given.</>,
  q14: <>Write {m('printtree(tree, print)')}: an in-order walk.</>,
  q21: <>Using a union, define {m('StrorIntType')}: an integer or a string.</>,
  q22: <>A tree of {m('StrorIntType')}: {m('member')}, {m('insert')}, {m('printtree')} with the same arguments.</>,
  q3: <>A tree for elements of any type; test with integers, strings and one more kind of data.</>,
  q4: <>Critique the three designs: flexibility, generality, space and time, type safety.</>,
};
export const FONTS = {FONT, MONO};
