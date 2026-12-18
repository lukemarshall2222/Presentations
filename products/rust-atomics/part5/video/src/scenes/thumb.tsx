import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, P, Park, Sv, DropSite, dropG, Parcel} from '../world';

/** Thumbnail: the title, and the drop site with one parcel in the wall and the pin in the post. */
export const Thumb: React.FC = () => {
  const D = dropG(920, 560, 6, 8, 2, 3, 150);
  return (
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: C.bg}}>
      <Park ground={928} dusk={1.3} />
      <Sv>
        <DropSite x={920} y={560} cols={6} rows={8} lc={2} lr={3} lampDx={150} lampH={700} id="th" out={1} pin={1} pinHover={1}
          inside={<Parcel x={D.cx} y={D.cy} w={D.hw - 12} h={D.hh - 10} />} />
      </Sv>
      <div style={{position: 'absolute', left: 90, top: 120, fontFamily: FONT, fontSize: 210, fontWeight: 800, lineHeight: 0.98, color: P.paper, textShadow: '0 8px 30px rgba(0,0,0,0.55)'}}>Send<br />It Once</div>
      <div style={{position: 'absolute', left: 96, top: 580, fontFamily: FONT, fontSize: 62, fontWeight: 700, color: P.lamp, textShadow: '0 4px 18px rgba(0,0,0,0.6)'}}>building channels in Rust</div>
    </AbsoluteFill>
  );
};
