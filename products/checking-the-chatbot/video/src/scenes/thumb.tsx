import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Board} from '../Board';
import {C, FONT, T, rgba} from '../kit';

/** Thumbnail: one moment from the video (F07@end), dimmed, under the title card. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FONT, background: C.bg}}>
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 360, top: -90, width: 1920, height: 1080, opacity: 0.8}}>
        <Board ids={['F07@end']} cols={1} bare />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(22,24,29,0.95) 0%, rgba(22,24,29,0.55) 45%, rgba(22,24,29,0) 75%)'}} />
      <div style={{position: 'absolute', left: 110, top: 650, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.amber}`}}>
        <T s={120} w={800} lh={1.02} c={C.text}>Checking the Chatbot</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Formal checks for chatbot answers</T>
      </div>
    </div>
  </AbsoluteFill>
);
