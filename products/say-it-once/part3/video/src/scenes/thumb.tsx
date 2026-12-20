// Thumbnail (1280x720): the title, and the evaluator's socket with one plug seated and four waiting.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {Socket, Plug} from '../socket';

const PLUGS = [
  {name: 'divOption', tag: 'Option', x: 1500, y: 190},
  {name: 'divExcept', tag: 'Except String', x: 1500, y: 360},
  {name: 'applyEmpty', tag: 'Id', x: 1500, y: 720},
  {name: 'applySearch', tag: 'Many', x: 1500, y: 890},
];
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 40%, #232836, ${C.bg} 70%)`, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: 110, top: 250, fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 1.02, color: C.text, letterSpacing: -2}}>
        Bring<br />Your Own<br /><span style={{color: C.gold}}>Effects</span>
      </div>
      <div style={{position: 'absolute', left: 116, top: 800, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.teal}}>one evaluator · five monads</div>
      <Socket x={1150} y={540} side="right" s={1.3} lit={1} name="applySpecial" />
      <Plug x={1150} y={540} name="applyPrimReader" tag="Reader Env" s={1.3} />
      {PLUGS.map(P => <Plug key={P.name} x={P.x} y={P.y} name={P.name} tag={P.tag} s={1.0} dim={0.25} />)}
    </div>
  </AbsoluteFill>
);
