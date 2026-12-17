// The thumbnail: title, a leaderboard with SPARK's row empty, and the three hallmarks (1280×720).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {Mark} from '../motifs';
import {VERICODING} from '../values';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 20% 20%, ${rgba(C.brass, 0.16)}, transparent 55%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 70, top: 70, fontFamily: FONT, fontSize: 112, fontWeight: 900, lineHeight: 0.98, color: C.brass, letterSpacing: -1}}>No<br />Ranking<br />Yet</div>
    <div style={{position: 'absolute', left: 74, top: 430, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>SPARK against other verifiers</div>
    <div style={{position: 'absolute', left: 70, top: 520, display: 'flex', gap: 22}}>
      {[0, 1, 2].map(i => <Mark key={i} i={i} struck={i !== 1} size={84} label={false} />)}
    </div>
    <div style={{position: 'absolute', left: 640, top: 150, width: 580, padding: 24, borderRadius: 22, background: 'linear-gradient(180deg, #1a1d23, #121418)', border: `2px solid ${rgba(C.brass, 0.5)}`, boxShadow: '0 22px 50px rgba(0,0,0,0.5)'}}>
      {[...VERICODING.map(r => ({t: r.t, v: r.v as number | undefined})), {t: 'SPARK', v: undefined}].map((r, i) => (
        <div key={i} style={{position: 'relative', height: 84, marginTop: i ? 14 : 0, borderRadius: 14, border: r.v === undefined ? `4px dashed ${C.brass}` : `2px solid ${C.line}`, background: r.v === undefined ? rgba(C.brass, 0.1) : C.panel2}}>
          <div style={{position: 'absolute', left: 20, top: 0, height: '100%', display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: r.v === undefined ? C.brass : C.text}}>{r.t}</div>
          {r.v !== undefined ? <div style={{position: 'absolute', left: 150, top: 32, width: 260 * r.v / 100, height: 20, borderRadius: 10, background: C.slate}} /> : null}
          <div style={{position: 'absolute', right: 20, top: 0, height: '100%', display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: r.v === undefined ? C.brass : C.text}}>{r.v === undefined ? '?' : `${r.v}%`}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
