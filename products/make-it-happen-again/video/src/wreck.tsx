// The wreck of a small device, laid out on the RAM bay with an evidence tag beside every piece (illustration).
// Pieces are drawn flat on the floor (inside a Floor's children, world x/z units); their tags stand up in screen space.
import React from 'react';
import {C, rgba} from './kit';
import {Proj} from './world';
import {TagAt} from './props';

export type Piece = {id: string; x: number; z: number; tag: [number, number]};
export const PIECES: Piece[] = [
  {id: 'shell', x: 17.6, z: -13.3, tag: [16.7, -12.0]},
  {id: 'base', x: 21.3, z: -13.0, tag: [22.9, -11.9]},
  {id: 'pcb', x: 18.1, z: -9.5, tag: [16.8, -8.4]},
  {id: 'battery', x: 21.6, z: -9.4, tag: [23.2, -8.6]},
  {id: 'bracket', x: 19.9, z: -6.2, tag: [21.4, -5.2]},
  {id: 'antenna', x: 17.3, z: -5.8, tag: [16.6, -4.6]},
  {id: 'cable', x: 22.6, z: -6.6, tag: [23.4, -4.9]},
  {id: 'lid', x: 17.9, z: -2.4, tag: [16.7, -1.0]},
  {id: 'screws', x: 20.3, z: -2.2, tag: [20.9, -0.9]},
];
/** The square from the cold open: a tag and nothing else. */
export const QSQ = {x: 22.5, z: -2.5};

const shadow = (el: React.ReactNode, k: string) => <g key={k} transform="translate(0.07,0.09)" opacity={0.45}>{el}</g>;
/** One piece, flat on the floor; lifted 0..1 raises it (shadow drifts, piece shrinks a touch toward the camera). */
export const PieceArt: React.FC<{id: string; x: number; z: number; o?: number; scorch?: number}> = ({id, x, z, o = 1, scorch = 0}) => {
  let el: React.ReactNode = null;
  if (id === 'shell') el = <g><rect x={-1} y={-0.65} width={2} height={1.3} rx={0.25} fill="#c3c9cf" stroke="#7d868f" strokeWidth={0.05} />
    <rect x={-0.8} y={-0.45} width={1.6} height={0.9} rx={0.15} fill="none" stroke="#9aa3ab" strokeWidth={0.04} />
    {[[-0.85, -0.5], [0.85, -0.5], [-0.85, 0.5], [0.85, 0.5]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={0.06} fill="#6d757d" />)}
    <path d="M 0.2 -0.65 L 0.35 -0.2 L 0.15 0.1" fill="none" stroke="#5b636b" strokeWidth={0.03} /></g>;
  if (id === 'base') el = <g><rect x={-1} y={-0.65} width={2} height={1.3} rx={0.25} fill="#8f98a1" stroke="#5b636b" strokeWidth={0.05} />
    {[-0.5, 0, 0.5].map(a => <line key={a} x1={a} x2={a} y1={-0.5} y2={0.5} stroke="#737c85" strokeWidth={0.05} />)}
    <rect x={-0.9} y={-0.1} width={0.25} height={0.2} fill="#5b636b" /></g>;
  if (id === 'pcb') el = <g><rect x={-1} y={-0.62} width={2} height={1.24} rx={0.06} fill={C.board} stroke="#1d4a32" strokeWidth={0.04} />
    <rect x={-0.35} y={-0.3} width={0.6} height={0.6} rx={0.03} fill="#1b1f24" />
    <rect x={0.45} y={-0.4} width={0.35} height={0.22} fill="#1b1f24" /><rect x={0.45} y={0.12} width={0.35} height={0.22} fill="#1b1f24" />
    <path d="M -0.9 -0.4 H -0.4 M -0.9 0 H -0.35 M -0.9 0.4 H -0.4 M 0.25 0 H 0.45" stroke="#7fd19c" strokeWidth={0.03} />
    {[[-0.85, -0.52], [0.88, 0.5]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={0.05} fill="#c9a640" />)}
    {scorch > 0 ? <ellipse cx={0.05} cy={0} rx={0.45} ry={0.35} fill="#151515" opacity={0.75 * scorch} /> : null}</g>;
  if (id === 'battery') el = <g><rect x={-0.7} y={-0.34} width={1.4} height={0.68} rx={0.3} fill="#2b4a78" stroke="#1a2e4d" strokeWidth={0.04} />
    <rect x={0.7} y={-0.12} width={0.1} height={0.24} fill="#9aa3ab" /><text x={0.35} y={0.1} fontSize={0.3} fontWeight={800} fill="#c9d6ea" textAnchor="middle">+</text>
    <rect x={-0.55} y={-0.3} width={0.25} height={0.6} fill="#e9eef2" opacity={0.25} /></g>;
  if (id === 'bracket') el = <g><path d="M -0.7 -0.45 H 0.7 V -0.15 H -0.4 V 0.45 H -0.7 Z" fill="#a8b2bb" stroke="#5f6a74" strokeWidth={0.05} />
    <circle cx={-0.55} cy={0.25} r={0.07} fill="#3d454e" /><circle cx={0.45} cy={-0.3} r={0.07} fill="#3d454e" />
    {[[-0.75, 0.85], [0.95, 0.65]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={0.17} fill="#7d8791" stroke="#4b545d" strokeWidth={0.04} /><path d={`M ${a - 0.08} ${b} H ${a + 0.08} M ${a} ${b - 0.08} V ${b + 0.08}`} stroke="#3d454e" strokeWidth={0.04} /></g>)}</g>;
  if (id === 'antenna') el = <g transform="rotate(-24)"><rect x={-1.1} y={-0.06} width={2.2} height={0.12} rx={0.06} fill="#1f2429" /><circle cx={1.1} cy={0} r={0.1} fill="#1f2429" /><rect x={-1.25} y={-0.1} width={0.3} height={0.2} fill="#c9a640" /></g>;
  if (id === 'cable') el = <g><path d="M -0.9 -0.4 C -0.4 -0.9 0 0.2 0.4 -0.2 S 0.9 0.4 0.6 0.7" fill="none" stroke="#c0392b" strokeWidth={0.09} strokeLinecap="round" />
    <path d="M -0.8 -0.3 C -0.3 -0.8 0.1 0.3 0.5 -0.1 S 1.0 0.5 0.7 0.8" fill="none" stroke="#1f2429" strokeWidth={0.09} strokeLinecap="round" />
    <rect x={-1.05} y={-0.5} width={0.3} height={0.22} rx={0.04} fill="#e9eef2" /></g>;
  if (id === 'lid') el = <g><rect x={-0.8} y={-0.5} width={1.6} height={1.0} rx={0.08} fill="#1d2227" stroke="#4b545d" strokeWidth={0.05} />
    <rect x={-0.66} y={-0.38} width={1.32} height={0.76} fill="#22303c" />
    <path d="M -0.2 -0.38 L 0 -0.05 L -0.3 0.2 M 0 -0.05 L 0.4 0.1" fill="none" stroke="#9fb3c4" strokeWidth={0.025} /></g>;
  if (id === 'screws') el = <g>{[[-0.4, -0.1], [-0.1, 0.2], [0.25, -0.15], [0.45, 0.25], [0.05, -0.35]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={0.09} fill="#b4bdc6" stroke="#5f6a74" strokeWidth={0.03} /><line x1={a - 0.05} x2={a + 0.05} y1={b} y2={b} stroke="#5f6a74" strokeWidth={0.03} /></g>)}</g>;
  return <g transform={`translate(${x},${z})`} opacity={o}>{shadow(<g fill="#000">{el}</g>, 's')}{el}</g>;
};
/** All the pieces flat on the floor (use inside a Floor). skip: ids to leave out; fade: per-id opacity. */
export const WreckFloor: React.FC<{fade?: Record<string, number>; scorch?: number}> = ({fade = {}, scorch = 0}) => <g>
  {PIECES.map(p => <PieceArt key={p.id} id={p.id} x={p.x} z={p.z} o={fade[p.id] ?? 1} scorch={p.id === 'pcb' ? scorch : 0} />)}
</g>;
/** The evidence tags beside the pieces, numbered 1..9, and optionally the lone '?' tag. */
export const WreckTags: React.FC<{pr: Proj; fade?: Record<string, number>; q?: string | null; qTone?: 'value' | 'found'; min?: number; qo?: number}> = ({pr, fade = {}, q = '?', qTone = 'value', min = 26, qo = 1}) => {
  const items = PIECES.map((p, i) => ({d: pr.dep(p.tag[0], 0, p.tag[1]), el: <TagAt key={p.id} pr={pr} x={p.tag[0]} z={p.tag[1]} t={String(i + 1)} size={0.55} min={min} o={fade[p.id] ?? 1} />}));
  if (q) items.push({d: pr.dep(QSQ.x, 0, QSQ.z), el: <TagAt key="q" pr={pr} x={QSQ.x} z={QSQ.z + 0.15} t={q} size={0.7} min={min + 6} tone={qTone} mono={q.length === 1} w={q.length > 1 ? 2.6 : undefined} o={qo} />});
  items.sort((a, b) => b.d - a.d);
  return <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{items.map(i => i.el)}</svg>;
};
export {rgba};
