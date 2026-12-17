// The thumbnail: title, and the yard with one van's rear doors open in bay 1 while a chit waits (1280×720).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {SER} from '../rtic';
import {Y, YardView, Ground, Bays, Office, Van, slotX, bayFill} from '../yard';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 20% 25%, ${rgba(C.blue, 0.12)}, transparent 55%), ${C.bg}`, color: C.text}}>
    <YardView x={560} y={40} w={700} h={640} cam={{cx: 500, cy: 330, s: 0.7}}>
      <Ground />
      <Bays fills={[bayFill(0), bayFill(1), bayFill(2), bayFill(3)]} />
      <Office />
      <Van x={slotX(0)} y={Y.dockY} kind="sw" name="foo" prio={0} chit="spawn()" />
      <Van x={slotX(1)} y={Y.dockY} kind="sw" name="task" prio={1} doors={1} light={SER.prio[1]} />
      <Van x={slotX(3)} y={Y.dockY} kind="hw" name="uart0" prio={3} />
    </YardView>
    <div style={{position: 'absolute', left: 64, top: 110, fontFamily: FONT, fontSize: 116, fontWeight: 900, lineHeight: 0.98, color: C.text, letterSpacing: -1}}>Spawn<br />and<br /><span style={{color: Y.mint}}>Await</span></div>
    <div style={{position: 'absolute', left: 68, top: 520, width: 480, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.dim, lineHeight: 1.25}}>Software tasks in RTIC</div>
  </AbsoluteFill>
);
