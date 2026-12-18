// Thumbnail (1280x720): the title, and one image: a person between two hats, which one is meant?
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO} from '../kit';
import {paintRust} from '../rustkit';
import {PAPER, Bench, Cap, WizHat, Sketch} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
      <Bench x={-40} y={-20} w={1400} h={780} light={0.8} />
      {/* the paper the figure is drawn on */}
      <rect x={826} y={52} width={360} height={636} fill="#000" opacity={0.35} transform="translate(8,10)" />
      <rect x={826} y={52} width={360} height={636} fill={PAPER} />
      <Sketch x={1006} y={500} seed={4100} aL={34} aR={34} />
      {/* two hats, one either side of the head */}
      <Cap x={894} y={200} s={0.62} rot={-16} />
      <WizHat x={1114} y={216} s={0.5} rot={10} />
    </svg>
    <div style={{position: 'absolute', left: 70, top: 120, fontFamily: FONT, fontWeight: 800, fontSize: 132, lineHeight: 1.02, color: '#f4efe4', textShadow: '0 6px 18px rgba(0,0,0,.55)'}}>
      Say<br /><span style={{color: C.gold}}>Which</span> One
    </div>
    <div style={{position: 'absolute', left: 70, top: 470, padding: '16px 26px', borderRadius: 14, background: '#1b1e25', border: `3px solid ${C.violet}`, fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre', boxShadow: '0 10px 24px rgba(0,0,0,.5)'}}>
      <span>{paintRust('Pilot::fly(&person)')}</span>
    </div>
  </AbsoluteFill>
);
