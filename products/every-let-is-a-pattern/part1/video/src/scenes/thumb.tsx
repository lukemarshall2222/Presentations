// Thumbnail (1280x720): the title, a let whose pattern can't fail, and a template with a value seated in it.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {Template, Tile, tplGeom, sockAt, Part} from '../template';
import {mono} from '../world';
import {paintRust} from '../rustkit';

const P: Part[] = ['Some(', {name: 'x'}, ')'];
export const Thumb: React.FC = () => {
  const s = 1.35, g = tplGeom(P), X = 1250 - g.w * s, Y = 236;
  const [tx, ty] = sockAt(g, X, Y, s, 0);
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(700px 520px at 78% 46%, ${rgba(C.gold, 0.16)}, transparent 70%), radial-gradient(600px 500px at 10% 90%, ${rgba(C.violet, 0.12)}, transparent 70%)`}} />
      <div style={{position: 'absolute', left: 70, top: 92, fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.02, color: C.text, letterSpacing: -1}}>
        Every <span style={{color: C.violet}}>let</span><br />is a pattern
      </div>
      <div style={{position: 'absolute', left: 70, top: 380, height: 92, lineHeight: '88px', padding: '0 30px', borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.5)}`, borderTop: `5px solid ${C.violet}`,
        fontFamily: mono, fontSize: 52, whiteSpace: 'pre', color: C.text}}>
        {paintRust('let ')}<span style={{background: '#f1efe9', color: '#16181d', borderRadius: 8, padding: '0 8px', fontWeight: 700}}>x</span>{paintRust(' = 5;')}
      </div>
      <div style={{position: 'absolute', left: 70, top: 516, fontFamily: FONT, fontWeight: 700, fontSize: 38, color: C.dim}}>where patterns go, and which may fail</div>
      <Template parts={P} x={X} y={Y} s={s} lit={{0: 1}} glow={{0: 0.8}} />
      <Tile x={tx} y={ty} v="7" s={s} />
    </AbsoluteFill>
  );
};
