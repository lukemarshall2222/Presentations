// "Close": the server in four steps, the shop by day with one chair and a queue going grey, and three chairs sketched in.
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {Fx, Lab} from '../motifs';
import {ShopFront, FRONT, Interior, Station, Person, CHAIR_SIT, WORKER, MAIN_C} from '../shop';

// muted coats for the people queueing, so there is colour for the grey to take away
const COATS = ['#b4694a', '#5b8f7d', '#c4a04c', '#86699f', '#4f7fae', '#a65d6c'];
const SH = {x: 40, y: 975, s: 0.66};                          // the shop front: left edge, pavement line, scale
const Q = {x0: 1170, gap: 124, s: 0.66};                      // the queue, from the door outward
const QF = {x: 1090, y: 700, w: 770, h: 290};                 // the box the grayscale works in
const STEPS: [string, string][] = [['listens', 'listen'], ['reads', 'read the first line'], ['chooses', 'choose'], ['writes', 'write']];

const Queue: React.FC<{dx?: number; dy?: number; op?: (i: number) => number}> = ({dx = 0, dy = 0, op = () => 1}) => (
  <g transform={`translate(${dx},${dy})`}>
    {COATS.map((c, i) => op(i) > 0 ? <Person key={i} x={Q.x0 + i * Q.gap} y={SH.y} s={Q.s} c={c} lean={i % 2 ? 1.5 : -1} o={op(i)} /> : null)}
  </g>
);
export const S0701: React.FC = () => {
  const S = useS();
  const W = FRONT.win;
  const lamp = 1;
  const ghost = (i: number) => S.ease('pool', 40, i * 16);
  const inside = (
    <g>
      <Interior x={W.x - 40} y={W.y - 40} w={W.w + 80} h={W.h + 80} base={W.y + W.h - 140} light={1} />
      {[0, 1, 2].map(i => S.on('pool', i * 16) ? <Station key={i} x={W.x + 400 + i * 225} y={W.y + W.h - 24} s={0.5} ceil={640} wall={150} ghost={ghost(i)} gc={MAIN_C} /> : null)}
      <Station x={W.x + 150} y={W.y + W.h - 24} s={0.5} lamp={lamp} ceil={640} wall={150} yaw={0.12}>
        <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} c={'#7f6a5a'} />
      </Station>
      <Person x={W.x + 268} y={W.y + W.h - 20} s={0.5} c={WORKER[0]} hl={[-70, -230]} />
    </g>
  );
  // the grey runs from the door outward, one person at a time
  const grey = (i: number) => S.ease('one', 16, 10 + i * 16);
  return (<>
    <H at="so" color={C.gold}>One at a time</H>
    {/* the whole server, in four steps */}
    <div style={{position: 'absolute', left: 100, top: 210, display: 'flex', alignItems: 'center', gap: 24, fontFamily: FONT, fontSize: 46, fontWeight: 700}}>
      {STEPS.map(([k, t], i) => {
        const lit = S.ease(k, 12), next = i < 3 ? S.ease(STEPS[i + 1][0], 12) : S.ease('one', 12);
        return <React.Fragment key={k}>
          {i > 0 ? <span style={{color: C.dim, opacity: S.ease(k, 10)}}>⇒</span> : null}
          <span style={{color: next > 0 ? C.text : C.gold, opacity: 0.25 + 0.75 * lit, padding: '4px 14px', borderRadius: 10, background: rgba(C.gold, 0.14 * lit * (1 - next))}}>{t}</span>
        </React.Fragment>;
      })}
    </div>
    {S.on('one') ? <Lab x={114} y={300} s={34} c={C.teal} o={S.ease('one', 14)}>one request at a time</Lab> : null}
    <Svg>
      <ShopFront x={SH.x} y={SH.y} s={SH.s} light={1} inside={inside} glass={0.55} sign={{turn: 0}} />
      <Queue />
    </Svg>
    {/* grayscale over the queue, revealed from the door outward */}
    {S.on('one', 10) ? <Fx x={QF.x} y={QF.y} w={QF.w} h={QF.h} effects={[grayscale({amount: 1})]}>
      <svg width={QF.w} height={QF.h} style={{position: 'absolute', left: 0, top: 0}}><Queue dx={-QF.x} dy={-QF.y} op={grey} /></svg>
    </Fx> : null}
    {S.on('pool', 30) ? <Lab x={SH.x + (W.x + 330) * SH.s} y={372} s={28} c={MAIN_C} o={S.ease('pool', 14, 30)}>a pool of threads: more chairs</Lab> : null}
    {S.on('one', 60) ? <Lab x={Q.x0 - 40} y={QF.y - 50} s={24} c={C.dim} o={S.ease('one', 14, 60)}>waiting: the time they lose</Lab> : null}
  </>);
};
