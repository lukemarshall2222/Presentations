import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Kiosk, Person, Rail, HeightPost, kgeo} from '../kiosk';

/** Thumbnail: the title, and the kiosk with one customer at its window and one on the rail. */
export const Thumb: React.FC = () => {
  const g = kgeo(980, 620, 300, 290);
  return (
    <AbsoluteFill>
      <Background />
      <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={700} y1={620} x2={1250} y2={620} stroke="#3a404d" strokeWidth={3} />
        <Rail x={730} by={620} w={110} />
        <Kiosk cx={980} by={620} w={300} h={290} name="PO" stock={[{t: "Data", v: "7"}]} />
        <HeightPost x={1180} by={620} top={g.top - 44} label="10" />
        <Person x={980} by={620} s={0.9} />
        <Person x={785} by={620} s={0.9} />
      </svg>
      <div style={{position: 'absolute', left: 60, top: 200, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text}}>
        <T s={84} w={800} lh={1.0}>One at<br />a Time</T>
        <T s={30} w={600} c={C.dim} style={{marginTop: 12}}>Protected objects in RavenSPARK</T>
      </div>
    </AbsoluteFill>
  );
};
