import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {W, Sea, Surface, Boat, ListTray, Diver, Hose, Clip, Kelp, Rock, Bubbles, diverPt, onBoat, BACK, DECK, mono} from '../world';

// The closure as a diver: it swims off with a hose clipped to `list` on main's deck.
export const Thumb: React.FC = () => {
  const b = {x: 500, y: 630, s: 0.72, rock: 0.4};
  const d = {x: 1290, y: 870, s: 0.95, rot: -14};
  const clip = onBoat(b, 338, DECK - 64);
  return (
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: W.sea2}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <Sea y={630} f={40} bed={1010} /><Kelp x={1850} y={1020} f={40} h={260} /><Kelp x={90} y={1030} f={40} h={180} /><Rock x={1640} y={1030} s={0.8} />
        <Boat {...b} name="main" nameS={48} f={40}><ListTray x={250} y={DECK} /></Boat>
        <Surface y={630} f={40} />
        <Hose a={[clip[0], clip[1] + 14]} b={diverPt(d, BACK)} slack={160} side={-1} w={16} /><Clip x={clip[0]} y={clip[1]} s={0.9} />
        <Diver {...d} kick={1.2} />
        <Bubbles x={d.x + 190} y={d.y - 60} f={40} n={7} top={640} />
      </svg>
      <div style={{position: 'absolute', left: 80, top: 70, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1, textShadow: '0 6px 30px rgba(0,0,0,.6)'}}>Carry It With You</div>
      <div style={{position: 'absolute', left: 86, top: 250, fontFamily: FONT, fontSize: 60, fontWeight: 700, color: C.gold}}>closures in Rust <span style={{fontFamily: mono, color: C.blue, marginLeft: 20}}>||</span></div>
    </AbsoluteFill>
  );
};
