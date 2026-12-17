import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT} from '../kit';
import {Grid, Mark, SVR, Road, RX, RR, RW, RB} from './_shared';
import type {Pl} from '../motifs';
const PLT: Pl = {cx: 150, cy: 1000, k: 120};
/** Thumbnail: the running plane with its road, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{color: C.text, position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <Grid pl={PLT} labels={false} xl="" yl="" o={0.6} />
        <Road pl={PLT} w={RW} b={RB} lw={9} />
        {RX.map((x, i) => <Mark key={i} x={x} r={RR[i]} pl={PLT} sc={1.5} />)}
        <SVR x={[2, 2]} pl={PLT} r={34} /><SVR x={[4, 4]} pl={PLT} r={34} />
      </svg>
      <div style={{position: 'absolute', left: 1140, top: 380, width: 680, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`, color: C.text, fontFamily: FONT}}>
        <T s={120} w={800} center lh={1.02}>The Widest Margin</T>
      </div>
    </div>
  </AbsoluteFill>
);
