// 1280 x 720 thumbnail: the chart room by lamplight, the log book open under the lamp, the title over the dark panelling.
import React from 'react';
import {C, SERIF} from '../kit';
import {Room, WorldDefs} from '../world';
export const Thumb: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: 'rgb(10,8,8)', overflow: 'hidden'}}>
    <WorldDefs />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'translateX(170px) scale(0.6667)', transformOrigin: '0 0'}}>
      <Room swing={3} spot={[1030, 760]} spotR={620} logOpen={1} dim={0.6} />
    </div>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgb(10,8,8) 0px, rgb(10,8,8) 172px, rgba(10,8,8,0.6) 420px, rgba(10,8,8,0) 800px)'}} />
    <div style={{position: 'absolute', left: 56, top: 70, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 104, lineHeight: 1.02, color: C.brassL, textShadow: '0 6px 26px rgba(0,0,0,0.75)', whiteSpace: 'nowrap'}}>Good Enough<br />to Steer By</div>
    <div style={{position: 'absolute', left: 60, top: 330, fontFamily: SERIF, fontSize: 40, color: C.text, opacity: 0.92, whiteSpace: 'nowrap', textShadow: '0 4px 18px rgba(0,0,0,0.8)'}}>maths on a small processor</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 12, background: C.brass}} />
  </div>
);
