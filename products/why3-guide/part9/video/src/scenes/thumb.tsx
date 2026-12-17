import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT} from '../kit';
import {W, Sheet, BranchG, Knot, FAM, type P2} from './_shared';
/** Thumbnail: a task sheet, a knot, and two green child tasks with sap rising; and the title. */
export const Thumb: React.FC = () => {
  const K: P2 = [470, 560];
  return (
    <AbsoluteFill>
      <Background />
      <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
        <Sheet x={140} y={250} w={660} s={34} name="task" lines={['axiom ac: a = c', 'axiom cb: c = b', 'goal G1 : a = b']} chip={{name: 'G1', st: 'proved'}} glow={0.6} />
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <BranchG p={[470, 250 + 34 + 3 * 34 * 1.38]} k={K} kids={[[245, 680], [695, 680]]} sap={[1, 1]} up={1} w={10} />
        </svg>
        <Knot k={K} label="apply transitivity with c" c={FAM.back} s={30} />
        <Sheet x={30} y={680} w={430} s={28} lines={['goal G1 : a = c']} chip={{name: 'G1', st: 'proved'}} />
        <Sheet x={480} y={680} w={430} s={28} lines={['goal G1 : c = b']} chip={{name: 'G1', st: 'proved'}} />
        <div style={{position: 'absolute', left: 980, top: 300, width: 860, color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.dim}}>Why<span style={{color: W.proved}}>3</span></div>
          <T s={150} w={800} lh={1.0}>Reshape the Task</T>
          <div style={{marginTop: 26, height: 10, width: 420, borderRadius: 5, background: rgba(W.proved, 0.9)}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
