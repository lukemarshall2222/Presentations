import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, Svg} from '../kit';
import {DeskTop, Flame, Match, mono} from '../world';

/** 1280 x 720, drawn at 1920 x 1080 and scaled: the struck match, lighting the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <DeskTop light={0.5} lx={1480} ly={560} />
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 1500px 520px, rgba(255,140,60,.75), rgba(230,60,40,.42) 26%, rgba(120,20,20,.22) 52%, transparent 76%)'}} />
    <Svg><Match x={1510} y={620} s={2.1} rot={9} burn={0.35} /><Flame x={1510} y={640} s={2.7} f={31} red={0.35} /></Svg>
    <div style={{position: 'absolute', left: 90, top: 170, fontFamily: FONT, fontSize: 330, fontWeight: 800, letterSpacing: -8, lineHeight: 0.92, color: 'transparent', backgroundImage: 'linear-gradient(100deg, #d9402f 5%, #ff7a50 55%, #ffd08a 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,.7))'}}>Red<br />First</div>
    <div style={{position: 'absolute', left: 104, top: 846, fontFamily: mono, fontSize: 64, fontWeight: 700, color: C.text, background: '#101216', border: `5px solid ${C.red}`, borderRadius: 18, padding: '14px 34px'}}>test … <span style={{color: C.red}}>FAILED</span></div>
  </AbsoluteFill>
);
