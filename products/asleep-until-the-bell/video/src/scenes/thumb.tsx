// 1280 x 720 thumbnail: the station at night, windows lit, the bell on its post, R1 at the right edge, the title over the sky.
import React from 'react';
import {C, FONT} from '../kit';
import {V} from '../values';
import {V3} from '../lib3d';
import {Gauge} from '../station';
import {Station, allHuts} from '../station3d';

export const Thumb: React.FC = () => {
  const huts = allHuts(1, 0.8);
  huts.cmd = {light: 0.15, smoke: 0.25, grey: 0, ember: 1};   // the command hut asleep, stove banked
  const cam: V3 = [0.6, 4.6, 13.5], look: V3 = [0.6, 2.4, 0];
  // the station is drawn at 1920 x 1080 and scaled to the thumbnail's 1280 x 720
  return <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: C.bg}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
      <Station st={{night: 1, sun: -2, smoke: 0.8, huts, gov: 0.6, govSpread: 0.55, bellGleam: 0.35, f: 40}} cam={cam} look={look} />
      <Gauge level={V.gauge.winter} />
    </div>
    <div style={{position: 'absolute', left: 64, top: 40, fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.0, letterSpacing: -3, color: C.snow, textShadow: '0 6px 28px rgba(0,0,0,0.75)'}}>Asleep Until<br />the Bell</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 12, background: C.amber}} />
  </div>;
};
