import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT, MONO} from '../kit';
import {MiniCard} from './a';
/** Thumbnail: the recipe card dealt as a hand of five, and the title. */
const JOBS = ['a tube', 'pairs', 'a sphere', 'neighbours', 'variance'];
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      {JOBS.map((t, i) => (
        <div key={i} style={{position: 'absolute', left: 520 - 150, top: 330, width: 300, transformOrigin: '150px 1150px', transform: `rotate(${(i - 2) * 12}deg)`}}>
          <MiniCard t={t} j="" lit={i === 2 ? 1 : 0} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 1080, top: 360, width: 760, padding: '34px 44px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`, color: C.text, fontFamily: FONT}}>
        <T s={112} w={800} center lh={1.02}>One Recipe, <span style={{color: C.gold}}>Five Jobs</span></T>
        <div style={{fontFamily: MONO, fontSize: 34, color: C.dim, textAlign: 'center', marginTop: 18}}>margin · slack · ‖w‖² / 2</div>
      </div>
    </div>
  </AbsoluteFill>
);
