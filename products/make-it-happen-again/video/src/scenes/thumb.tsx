// 1280 x 720 thumbnail: the hangar at night, the orange flight recorder lit in its roped corner, the lone '?' tag behind.
import React from 'react';
import {C, FONT} from '../kit';
import {mkProj, Floor, BackWall, Racks, Night, Layer, V3} from '../world';
import {Recorder, TagAt} from '../props';
import {QSQ} from '../wreck';
import {RopedCorner, CORNER} from './h';

export const Thumb: React.FC = () => {
  const pr = mkProj({tx: 22.4, tz: -1.6, dist: 8.6, pitch: 27, fov: 40, cx: 1330, cy: 640});
  const rec: V3 = [CORNER.x0 + 0.5, 0, CORNER.z0 + 0.5];
  return <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
      <BackWall pr={pr} lit={0.5} />
      <Floor pr={pr} ppu={60} x0={12} x1={34} z0={-21} z1={6} plates={false} stencils={false} />
      <Racks pr={pr} cols={[12, 16]} />
      <Layer>
        <RopedCorner pr={pr} knot={1} />
        <Recorder pr={pr} x={rec[0]} z={rec[2]} k={0.9} lamp={1} />
        <TagAt pr={pr} x={QSQ.x} z={QSQ.z + 0.15} t="?" size={0.7} min={40} />
      </Layer>
      <Night pr={pr} level={0.8} pools={[{at: rec, r: 2.2, o: 1}, {at: [QSQ.x, 0, QSQ.z], r: 1.6, o: 0.8}]} id="nth" />
    </div>
    <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      <defs><linearGradient id="tl"><stop offset="0" stopColor="#0d0f12" stopOpacity={0.9} /><stop offset="0.45" stopColor="#0d0f12" stopOpacity={0.55} /><stop offset="0.7" stopColor="#0d0f12" stopOpacity={0} /></linearGradient></defs>
      <rect width={1280} height={720} fill="url(#tl)" />
    </svg>
    <div style={{position: 'absolute', left: 70, top: 130, fontFamily: FONT, fontWeight: 800, fontSize: 132, lineHeight: 1.0, letterSpacing: -4, color: C.text, textShadow: '0 8px 30px rgba(0,0,0,0.7)'}}>Make It<br />Happen<br />Again</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: C.orange}} />
  </div>;
};
