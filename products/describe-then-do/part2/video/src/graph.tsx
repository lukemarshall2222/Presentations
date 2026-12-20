// The module graph: a D3 force simulation with forceLink, baked one tick per frame. Modules are pulled together by their
// imports; nodes and links are added on cue frames. Used in S0403, called back in S0501 and S0601.
import React from 'react';
// @ts-ignore
import * as d3 from 'd3';
import {C, FONT, rgba} from './kit';
import {mono} from './world';

export type GEvent = {f: number; add?: string; link?: [string, string]};
export type GFrame = Record<string, {x: number; y: number}>;
const cache = new Map<string, GFrame[]>();
/** Bakes the simulation: start lists the nodes there from the start (with their seed positions), links0 the links there
    from the start; settle runs that many ticks before frame 0 (a continued simulation). */
export const bakeGraph = (start: Record<string, [number, number]>, links0: [string, string][], events: GEvent[], frames: number, settle = 0, box = {w: 760, h: 560}, seedAt: Record<string, [number, number]> = {}) => {
  const key = JSON.stringify([start, links0, events, frames, settle, box, seedAt]);
  if (cache.has(key)) return cache.get(key)!;
  const nodes: any[] = Object.entries(start).map(([id, [x, y]]) => ({id, x, y}));
  const links: any[] = links0.map(([a, b]) => ({source: a, target: b}));
  const sim = d3.forceSimulation(nodes)
    .force('charge', d3.forceManyBody().strength(-900))
    .force('x', d3.forceX(0).strength(0.035)).force('y', d3.forceY(0).strength(0.05))
    .force('collide', d3.forceCollide(130))
    .force('link', d3.forceLink(links).id((d: any) => d.id).distance(210).strength(0.9))
    .alpha(1).alphaDecay(0.012).velocityDecay(0.45).stop();
  const clampBox = () => nodes.forEach(n => { n.x = Math.max(-box.w / 2 + 130, Math.min(box.w / 2 - 130, n.x)); n.y = Math.max(-box.h / 2 + 50, Math.min(box.h / 2 - 50, n.y)); });
  for (let i = 0; i < settle; i++) { sim.tick(); clampBox(); }
  if (settle) sim.alpha(0.3);
  const out: GFrame[] = [];
  for (let f = 0; f < frames; f++) {
    for (const e of events) if (e.f === f) {
      if (e.add) { const [x, y] = seedAt[e.add] ?? [0, 0]; nodes.push({id: e.add, x, y}); sim.nodes(nodes); }
      if (e.link) links.push({source: e.link[0], target: e.link[1]});
      (sim.force('link') as any).links(links);
      sim.alpha(Math.max(sim.alpha(), 0.7));
    }
    sim.tick(); clampBox();
    const fr: GFrame = {};
    nodes.forEach(n => { fr[n.id] = {x: n.x, y: n.y}; });
    out.push(fr);
  }
  cache.set(key, out);
  return out;
};
export const nodeW = (label: string) => Math.round(label.length * 24 * 0.6 + 56);
/** One module node: a rounded pill with the module name. */
export const GNode: React.FC<{x: number; y: number; label: React.ReactNode; w: number; color?: string; o?: number; glow?: number; scale?: number}> = ({x, y, label, w, color = C.blue, o = 1, glow = 0, scale = 1}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - 36, width: w, height: 72, opacity: o, transform: `scale(${scale})`, borderRadius: 36, boxSizing: 'border-box',
    background: `linear-gradient(180deg, ${rgba(color, 0.3)}, ${rgba(color, 0.14)}), linear-gradient(#1b1f27, #1b1f27)`, border: `3px solid ${rgba(color, 0.9)}`,
    boxShadow: `0 14px 30px rgba(0,0,0,0.45)${glow > 0 ? `, 0 0 ${30 * glow}px ${rgba(color, 0.6 * glow)}` : ''}`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>{label}</div>
);
/** A link drawn from a to b, growing with p. */
export const GLink: React.FC<{a: {x: number; y: number}; b: {x: number; y: number}; p: number; color?: string}> = ({a, b, p, color = C.blue}) => p <= 0 ? null : (
  <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * p} y2={a.y + (b.y - a.y) * p} stroke={rgba(color, 0.85)} strokeWidth={5} strokeLinecap="round" />
);
export {FONT};
