// Thumbnail (1280x720): the barber's shop at night, one lit chair, two people waiting at the door, and the title in gilt.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {ShopFront, FRONT, Interior, Station, Person, CHAIR_SIT, WORKER} from '../shop';

const SH = {x: 470, y: 712, s: 0.44};
const W = FRONT.win;
export const Thumb: React.FC = () => {
  const inside = (
    <g>
      <Interior x={W.x - 40} y={W.y - 40} w={W.w + 80} h={W.h + 80} base={W.y + W.h - 140} light={0.75} />
      <Station x={W.x + 330} y={W.y + W.h - 24} s={0.72} lamp={1} ceil={660} wall={170} yaw={0.14}>
        <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} c={'#7f6a5a'} />
      </Station>
      <Person x={W.x + 510} y={W.y + W.h - 20} s={0.72} c={WORKER[0]} hl={[-70, -230]} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 70% 60%, #23283a 0%, ${C.bg} 70%)`}}>
      <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
        <ShopFront x={SH.x} y={SH.y} s={SH.s} light={0.3} glow={0.6} inside={inside} glass={0.75} />
        {['#8f97a8', '#7d8596'].map((c, i) => <Person key={i} x={1075 + i * 88} y={SH.y} s={0.46} c={c} lean={i ? 1.5 : -1} />)}
      </svg>
      <div style={{position: 'absolute', left: 54, top: 46, fontFamily: FONT, fontSize: 104, fontWeight: 800, lineHeight: 1.0, whiteSpace: 'pre', letterSpacing: 1,
        color: 'transparent', backgroundImage: 'linear-gradient(100deg, #8a5a14 0%, #f7d58a 38%, #fff3cf 44%, #c8902c 56%, #7a4e10 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', filter: 'drop-shadow(0 4px 0 rgba(40,22,4,.85))'}}>{'One Request\nat a Time'}</div>
      <div style={{position: 'absolute', left: 58, top: 268, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>a web server in Rust, from the bytes up</div>
    </AbsoluteFill>
  );
};
