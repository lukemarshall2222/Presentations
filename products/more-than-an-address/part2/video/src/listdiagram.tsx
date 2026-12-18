// The shared-tail list in the memory diagram (S5): stack slots a, b, c and the heap chain 5 -> 10 -> Nil.
// Positions are in local units; place the whole thing with ox, oy, k. pt() maps a local point to the frame.
import React from 'react';
import {C} from './kit';
import {Zones, Slot, Block, Line, slotDot, blockDot, port, P2} from './memory';
import {Tx} from './world';

export const LD = {
  stack: {x: 120, y: 220, w: 500, h: 420}, heap: {x: 700, y: 220, w: 1100, h: 420},
  a: {x: 300, y: 280, w: 120, h: 76},
  b: {x: 250, y: 400, w: 240, h: 80, cells: [{t: '3'}, {ptr: true}]},
  c: {x: 250, y: 530, w: 240, h: 80, cells: [{t: '4'}, {ptr: true}]},
  b5: {x: 800, y: 380, w: 230, h: 92, cells: [{t: '5'}, {ptr: true}]},
  b10: {x: 1150, y: 380, w: 230, h: 92, cells: [{t: '10'}, {ptr: true}]},
  nil: {x: 1500, y: 380, w: 190, h: 92, cells: [{t: 'Nil', c: C.teal}]},
};
export const ldPt = (ox: number, oy: number, k: number) => (p: P2): P2 => [ox + k * p[0], oy + k * p[1]];
export const aDot = slotDot(LD.a), bDot = blockDot(LD.b, 1), cDot = blockDot(LD.c, 1);
export const into5 = (k: number) => port(LD.b5, 'l', k);
/** The fixed part: zones, the tail blocks and their links. Everything is optional by opacity. */
export const ListBase: React.FC<{zones?: number; tail?: number; lit5?: number; lit10?: number; names?: number; a?: number; b?: number; c?: number; aGhost?: number}> = ({zones = 1, tail = 1, lit5 = 0, lit10 = 0, names = 1, a = 1, b = 0, c = 0, aGhost = 0}) => (
  <g>
    <Zones stack={LD.stack} heap={LD.heap} o={zones} />
    <Block {...LD.b5} p={tail} lit={lit5} />
    <Block {...LD.b10} p={tail} lit={lit10} />
    <Block {...LD.nil} p={tail} />
    {tail > 0.5 ? <><Line from={blockDot(LD.b5, 1)} to={port(LD.b10, 'l')} o={tail} /><Line from={blockDot(LD.b10, 1)} to={port(LD.nil, 'l')} o={tail} /></> : null}
    <Slot {...LD.a} name="a" ptr p={a} ghost={aGhost} s={40} />
    <Block {...LD.b} p={b} />
    <Block {...LD.c} p={c} />
    {b > 0 ? <Tx x={LD.b.x - 22} y={LD.b.y + 54} s={40} m a="end" o={Math.min(1, b * 2) * names}>b</Tx> : null}
    {c > 0 ? <Tx x={LD.c.x - 22} y={LD.c.y + 54} s={40} m a="end" o={Math.min(1, c * 2) * names}>c</Tx> : null}
  </g>
);
