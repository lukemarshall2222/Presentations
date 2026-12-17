import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Shelf, Jar, Plate, Lamp, R} from '../jars';

/** Thumbnail: the title, and a shelf of labelled jars with the lamp. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 60, top: 70, padding: '24px 32px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text}}>
      <T s={84} w={800} lh={1.0}>Said Up Front</T>
      <T s={28} w={600} c={C.dim} style={{marginTop: 10}}>Declaring a concurrent SPARK program</T>
    </div>
    <Shelf x={120} y={610} w={1060} />
    <Jar x={300} y={610} w={150} h={230} label={<><div style={{fontSize: 17}}>Timer</div><div style={{fontSize: 14, color: '#8a5800'}}>priority 10</div></>} />
    <Plate x={300} y={644} t="task" c={R.task} s={18} />
    <Jar x={540} y={610} w={150} h={230} label={<><div style={{fontSize: 17}}>DataReady</div><div style={{fontSize: 14, color: '#8a5800'}}>suspendable</div></>} />
    <Plate x={540} y={644} t="protected" c={R.prot} s={18} />
    <Jar x={780} y={610} w={150} h={230} label={<><div style={{fontSize: 17}}>Buttons</div><div style={{fontSize: 14, color: '#8a5800'}}>interrupt</div></>} />
    <Plate x={780} y={644} t="protected" c={R.intr} s={18} />
    <Lamp x={1040} y={610} lit={1} s={1} />
  </AbsoluteFill>
);
