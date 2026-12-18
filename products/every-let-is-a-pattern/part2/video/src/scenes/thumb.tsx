// Thumbnail (1280x720): the title, and a template whose two values spring out of their sockets.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {Template, tplGeom, sockAt, Tile, type Part} from '../template';
import {mono} from '../world';

const PARTS: Part[] = ['Point { ', {name: 'x'}, ', ', {name: 'y'}, ' }'];
export const Thumb: React.FC = () => {
  const s = 1.3, g = tplGeom(PARTS);
  const x = 1225 - g.w * s, y = 420;
  const socks = [0, 1].map(i => sockAt(g, x, y, s, i));
  const out = [{v: '0', dx: -60, dy: -200, rot: -14}, {v: '7', dx: 60, dy: -240, rot: 11}];
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 70% 60%, #232837 0%, ${C.bg} 70%)`, color: C.text, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 64, top: 52, fontSize: 112, fontWeight: 800, letterSpacing: -1, lineHeight: 1}}>Take It</div>
      <div style={{position: 'absolute', left: 64, top: 170, fontSize: 112, fontWeight: 800, letterSpacing: -1, lineHeight: 1, color: C.gold}}>Apart</div>
      <div style={{position: 'absolute', left: 68, top: 312, fontSize: 30, fontWeight: 700, color: C.dim}}>Rust patterns, piece by piece</div>
      {/* chips for the tools, down the left */}
      {[['_', C.gold], ['..', C.gold], ['if', C.green], ['@', C.violet]].map(([t, col], i) => (
        <div key={t} style={{position: 'absolute', left: 68 + i * 94, top: 604, width: 80, height: 66, borderRadius: 14, border: `3px solid ${col}`, background: rgba(col, 0.12),
          fontFamily: mono, fontSize: 40, fontWeight: 700, color: col, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{t}</div>))}
      <Template parts={PARTS} x={x} y={y} s={s} glow={{0: 0.8, 1: 0.8}} />
      {/* motion arcs from each socket to its tile */}
      <svg style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 720}}>
        {socks.map(([cx, cy], i) => <path key={i} d={`M${cx},${cy - 40} Q${cx + out[i].dx * 0.2},${cy + out[i].dy * 0.55} ${cx + out[i].dx},${cy + out[i].dy + 60}`} fill="none" stroke={rgba(C.gold, 0.55)} strokeWidth={4} strokeDasharray="6 10" strokeLinecap="round" />)}
      </svg>
      {socks.map(([cx, cy], i) => <Tile key={i} x={cx + out[i].dx} y={cy + out[i].dy} v={out[i].v} s={s} rot={out[i].rot} lift={1} />)}
    </AbsoluteFill>
  );
};
