import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, Sv, Arena, RinkPlan, PLAN, Guards, Sleeper, SkaterDefs, Panel, RK} from '../world';

/** Thumbnail: the title, and the rink with skate guards left on the gate ledge: someone is waiting. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Arena light={[65, 45]} />
    <div style={{position: 'absolute', left: 90, top: 90, fontFamily: FONT, fontSize: 176, fontWeight: 800, lineHeight: 0.98, color: C.text}}>Someone Is<br /><span style={{color: RK.rose}}>Waiting</span></div>
    <div style={{position: 'absolute', left: 98, top: 500, width: 760, fontFamily: FONT, fontSize: 56, fontWeight: 700, color: C.dim, lineHeight: 1.2}}>locks that sleep, in Rust</div>
    <Panel x={100} y={760} w={260} s={96} label="state" v={2} c={RK.rose} glow={0.6} />
    <Sv>
      <SkaterDefs />
      <RinkPlan x={830} y={440} s={1.3} id="thumb" lamp={0}>
        <Guards x={PLAN.ledge[0]} y={PLAN.ledge[1] - 2} s={0.8} />
        <Sleeper x={330} y={402} r={22} c="#6aa9ff" />
        <Sleeper x={230} y={402} r={22} c="#e08a5b" />
      </RinkPlan>
    </Sv>
  </AbsoluteFill>
);
