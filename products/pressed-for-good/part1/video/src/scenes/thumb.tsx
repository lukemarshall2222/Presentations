import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {DiscFace, Sleeve, Pool, Band} from '../world';

/** Thumbnail: the title, and a pressed record half out of its sleeve, with a yanked copy behind it. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <Pool x={1380} y={560} rx={700} ry={520} o={0.8} c="#ffcf87" />
      <g transform="rotate(-6,1380,300)"><Sleeve x={1180} y={90} size={400} rec="gg" version="1.0.1" dim={0.35}><Band p={1} /></Sleeve></g>
      <Sleeve x={1000} y={400} size={520} rec="gg" version="1.0.0" out={0.55} />
    </svg>
    <div style={{position: 'absolute', left: 100, top: 200, fontFamily: FONT, fontSize: 190, fontWeight: 800, color: C.text, lineHeight: 1.02}}>Pressed<br />for <span style={{color: C.gold}}>Good</span></div>
    <div style={{position: 'absolute', left: 108, top: 640, fontFamily: FONT, fontSize: 60, fontWeight: 700, color: C.dim, lineHeight: 1.25}}>Docs, profiles and<br />publishing in Rust</div>
  </AbsoluteFill>
);
void DiscFace;
