// 1280 × 720 thumbnail: the lit ON AIR lamp, the title under it.
import React from 'react';
import {C, FONT, rgba, ST, Studio, OnAir} from '../world';
export const Thumb: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: C.bg}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: 'top left'}}>
      <Studio lx={50} ly={30} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <OnAir x={960} y={330} w={760} lit={1} glow={0.6} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center', fontFamily: FONT, fontSize: 150, fontWeight: 900, color: C.text, letterSpacing: -2, textShadow: `0 0 50px ${rgba(ST.lamp, 0.45)}`}}>Spinning in Place</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: FONT, fontSize: 60, fontWeight: 700, color: C.dim}}>a spin lock in Rust</div>
    </div>
  </div>
);
