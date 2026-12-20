// Thumbnail (1280x720): the hills at dusk, a do line and what's behind it, the world token.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {paintLean} from '../lean';
import {Terrain, Token} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}><Terrain /></div>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(14,16,22,0.95) 0%, rgba(14,16,22,0.88) 52%, rgba(14,16,22,0.35) 100%)'}} />
    <div style={{position: 'absolute', left: 70, top: 70, fontFamily: FONT, fontWeight: 800, fontSize: 116, lineHeight: 1.0, color: C.text}}>
      Behind<br />the <span style={{fontFamily: MONO, color: C.violet}}>do</span>
    </div>
    <div style={{position: 'absolute', left: 70, top: 390, width: 700, borderRadius: 18, background: '#111318', border: `3px solid ${C.line}`, padding: '22px 30px', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
      <div style={{fontFamily: MONO, fontSize: 46, whiteSpace: 'pre', color: C.text, fontVariantLigatures: 'none', fontFeatureSettings: '"calt" 0, "liga" 0'}}>{paintLean('let n ← get', 't1')}</div>
      <div style={{height: 3, background: C.line, margin: '16px 0'}} />
      <div style={{fontFamily: MONO, fontSize: 46, whiteSpace: 'pre', color: C.text, fontVariantLigatures: 'none', fontFeatureSettings: '"calt" 0, "liga" 0'}}>get <span style={{color: C.blue, fontWeight: 800}}>{'>>='}</span> {paintLean('fun n =>', 't2')}</div>
    </div>
    <div style={{position: 'absolute', left: 820, top: 470, fontFamily: FONT, fontWeight: 800, fontSize: 60, color: C.blue, textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>= bind</div>
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}><Token x={1100} y={200} r={70} id="th" /></svg>
    <div style={{position: 'absolute', left: 1010, top: 290, width: 180, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.teal, textShadow: '0 2px 10px rgba(0,0,0,0.9)'}}>the world</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 10, background: rgba(C.violet, 0.9)}} />
  </AbsoluteFill>
);
