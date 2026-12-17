// Chapter 6, close: 10-1 (the full orrery, the recap, the title).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Defs, Base, Ring, Planet, Comet, Flag, notchAngle, orb, clamp01, mix, bell, smooth} from '../orrery';

const ROWS: [string, string][] = [
  ['wait', 'only delay until an absolute time; never in a function or protected operation'],
  ['admit it', 'declare delay and declare suspends, passed up the call tree'],
  ['declare', 'a task type in a spec, a static priority, its globals; own task, announced with its type'],
  ['never end', "the body's last statement is a plain loop"],
  ['your own state', 'a task initialises any unprotected state it uses'],
  ['patterns', 'periodic from an epoch; sporadic on one suspension object: a flag, not a count'],
];
const OX = 1400, OY = 440;
const RS = [{r: 120, step: 15, size: 16, fill: 'planetB'}, {r: 200, step: 26, size: 20, fill: 'planetG'}, {r: 280, step: 34, size: 22, fill: 'planetS'}];

export const S0601: React.FC = () => {
  const S = useS();
  const dur = S.at('line') - S.at('recap');
  const rowAt = (i: number) => S.at('recap') + Math.round((i * dur) / ROWS.length * 0.92);
  const park: [number, number] = [1730, 560];
  const u = S.on('recap') ? clamp01((S.f - S.at('recap', 150)) / 160) : 0;
  let cx = park[0], cy = park[1], dir = Math.PI * 0.85;
  if (u > 0 && u < 1) {
    const a0 = Math.atan2((park[1] - OY) / 0.36, park[0] - OX);
    const a = a0 - smooth(u) * 2 * Math.PI;
    const rr = mix(Math.hypot(park[0] - OX, (park[1] - OY) / 0.36), 340, bell(u));
    cx = OX + rr * Math.cos(a); cy = OY + rr * 0.36 * Math.sin(a);
    const [x2, y2] = [OX + rr * Math.cos(a - 0.05), OY + rr * 0.36 * Math.sin(a - 0.05)];
    dir = Math.atan2(y2 - cy, x2 - cx);
  }
  const flagUp = S.on('recap', 130) && u < 0.04 ? 1 : 0;
  const titleP = S.ease('title', 20);
  return (
    <>
      <div style={{position: 'absolute', left: 100, top: 150, width: 860, color: C.text, opacity: 1 - 0.6 * titleP}}>
        {ROWS.map(([k, v], i) => (
          <In key={k} at={rowAt(i)} x={0} y={i * 112} w={860} from="left">
            <div style={{display: 'flex', gap: 20, alignItems: 'baseline'}}>
              <div style={{width: 210, flexShrink: 0, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold}}>{k}</div>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, lineHeight: 1.3, color: C.text}}>{v}</div>
            </div>
          </In>
        ))}
      </div>
      <div style={{opacity: 1 - 0.5 * titleP}}>
        <Svg>
          <Defs />
          <Base cx={OX} cy={OY} w={520} />
          {RS.map((R, i) => <Ring key={i} cx={OX} cy={OY} r={R.r} n={12} />)}
          {RS.map((R, i) => <Planet key={i} cx={OX} cy={OY} r={R.r} a={notchAngle(S.f, R.step, 12, 0.4, -Math.PI / 2 + i * 1.3)} size={R.size} fill={R.fill} />)}
          {u === 0 || u >= 1 ? <line x1={park[0]} y1={park[1]} x2={1790} y2={690} stroke={C.slate} strokeWidth={3} /> : null}
          <Flag x={1790} y={700} up={flagUp} />
          <Comet x={cx} y={cy} dir={dir} s={15} tail={u > 0 && u < 1 ? 1 : 0.35} />
        </Svg>
      </div>
      <In at="line" x={100} y={850} w={1720} from="up" out="title">
        <T s={30} w={700} center lh={1.35}>A RavenSPARK task is a promise written down in advance: what it touches, what it waits for, and that it will still be going round.</T>
      </In>
      <In at="title" x={460} y={560} w={1000} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.94), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={96} w={800} lh={1.02} center>Until the Next Tick</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Tasks in RavenSPARK</T>
        </div>
      </In>
      {void MONO}{void orb}
    </>
  );
};
