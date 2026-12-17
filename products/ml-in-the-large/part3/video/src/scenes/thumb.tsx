import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {NameChip} from '../deco';
import {paintSml} from '../motifs';

/** Thumbnail: the title, and the video's question in one picture: two datatypes spelled alike, two names. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 140, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Same Name,<br /><span style={{color: C.teal}}>Same Type</span></div>
    <div style={{position: 'absolute', left: 116, top: 500, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Standard ML: what sharing and matching mean</div>
    {[0, 1].map(i => (
      <div key={i} style={{position: 'absolute', left: 116, top: 640 + i * 130, fontFamily: MONO, fontSize: 60, fontWeight: 600, whiteSpace: 'pre'}}>
        {paintSml('datatype stack')}
        <NameChip x={14 * 36 + 80} y={70} name={i ? 't23' : 't1'} s={46} />
        <span style={{position: 'absolute', left: 14 * 36 + 170, top: 0}}>{paintSml(' = ST of …')}</span>
      </div>
    ))}
    <div style={{position: 'absolute', left: 1240, top: 640, fontFamily: MONO, fontSize: 220, fontWeight: 800, color: C.red}}>≠</div>
  </AbsoluteFill>
);
