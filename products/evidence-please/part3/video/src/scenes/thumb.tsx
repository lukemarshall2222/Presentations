// Thumbnail (1280x720): the orienteering map with its route to control 8, and the one instance row the search lands on.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO} from '../kit';
import {Course} from '../course';
import {TPOS, TNAT} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      <Course x={640} y={40} w={600} h={640} start={false} first={6} r={30} draw={1} run={1} seed="fbs" lit={[2]} litP={1}
        ctrls={[{x: 90, y: 120}, {x: 420, y: 90}, {x: 470, y: 280}]} />
    </svg>
    {/* the call and the row it finds, on a dark card over the map */}
    <div style={{position: 'absolute', left: 700, top: 470, width: 500, background: '#16181dee', border: `3px solid ${C.line}`, borderRadius: 18, padding: '20px 26px', boxShadow: '8px 14px 0 rgba(0,0,0,0.35)'}}>
      <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
        (3 : <span style={{color: TPOS}}>Pos</span>) + (5 : <span style={{color: TNAT}}>Nat</span>)
      </div>
      <div style={{marginTop: 16, display: 'flex', gap: 12, fontFamily: MONO, fontSize: 32, fontWeight: 700}}>
        <span style={{color: C.violet, padding: '4px 0'}}>HAdd</span>
        {['Pos', 'Nat', 'Pos'].map((t, i) => <span key={i} style={{color: i === 1 ? TNAT : TPOS, border: `3px solid ${C.gold}`, background: '#3a3220', borderRadius: 10, padding: '2px 12px'}}>{t}</span>)}
      </div>
    </div>
    <div style={{position: 'absolute', left: 52, top: 190, width: 560, fontFamily: FONT, fontWeight: 800, fontSize: 96, lineHeight: 1.02, color: C.text, letterSpacing: -1}}>
      Found<br /><span style={{color: C.gold}}>by Search</span>
    </div>
    <div style={{position: 'absolute', left: 56, top: 420, width: 540, fontFamily: FONT, fontWeight: 700, fontSize: 40, lineHeight: 1.2, color: C.dim}}>how Lean picks an instance</div>
  </AbsoluteFill>
);
