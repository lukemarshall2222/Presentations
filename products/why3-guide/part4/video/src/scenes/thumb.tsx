import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {Slip, INK, SEC, W} from '../p4';
import {GoalChip} from '../series';
/** Thumbnail: the question slip with the one formula a prover sees, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 0, top: 110, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 132, fontWeight: 800, color: C.text, lineHeight: 1.05}}>What the Prover<br />Is Asked</div>
      <div style={{position: 'absolute', left: 230, top: 560, transform: 'rotate(-3deg)'}}>
        {SEC.map((c, i) => <div key={i} style={{position: 'absolute', left: 40 + i * 180, top: -56, width: 160, height: 70, borderRadius: '14px 14px 0 0', background: c}} />)}
        <Slip head="f'vc" w={1460} h={300} headSize={48}>
          <div style={{fontFamily: MONO, fontSize: 84, fontWeight: 800, color: INK, whiteSpace: 'nowrap', marginTop: 20}}>∀ x. Pre ⇒ WP(body, Post)</div>
        </Slip>
      </div>
      <div style={{position: 'absolute', left: 1380, top: 880}}><GoalChip name="Why3" status="proved" size={56} /></div>
      <div style={{position: 'absolute', left: 260, top: 900, fontFamily: FONT, fontSize: 48, fontWeight: 700, color: W.unknown}}>the one formula, read</div>
    </div>
  </AbsoluteFill>
);
