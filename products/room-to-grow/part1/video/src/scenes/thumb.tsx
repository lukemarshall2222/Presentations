import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {monoStack} from '../palette';
import {Tray, trayGeom, Seedling} from '../tray';

/** Thumbnail: the title, and the seed tray potted on, with seedlings in its filled cells. */
export const Thumb: React.FC = () => {
  const g = trayGeom(116, 820, 10, 120, 110, 12);
  return (
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Background />
      <div style={{position: 'absolute', left: 110, top: 170, fontFamily: FONT, fontSize: 170, fontWeight: 800, color: C.text, lineHeight: 1}}>Room to<br /><span style={{color: C.green}}>Grow</span></div>
      <div style={{position: 'absolute', left: 116, top: 560, fontFamily: FONT, fontSize: 50, fontWeight: 600, color: C.dim}}>
        <span style={{fontFamily: monoStack(MONO), color: C.teal}}>Vec</span> and <span style={{fontFamily: monoStack(MONO), color: C.teal}}>String</span>, the collections that grow
      </div>
      <Tray g={g} vals={['1', '2', '3', '4', '5', '6', null, null, null, null]} meta="len 6, cap 10" s={44} />
      {[0, 1, 2, 3, 4, 5].map(i => <Seedling key={i} x={g.cellCx(i)} y={g.cellTop + 6} p={1} size={84} sway={(i % 2 ? 3 : -3)} />)}
    </AbsoluteFill>
  );
};
