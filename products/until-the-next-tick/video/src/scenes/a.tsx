// Chapter 0, cold open: 1-1 (the orrery assembles, and the title).
import React from 'react';
import {C, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Defs, Base, Ring, Planet, notchAngle, mix, clamp01} from '../orrery';

const CX = 960, CY = 560;
const RINGS = [{r: 160, n: 8, step: 16, size: 18, fill: 'planetB'}, {r: 260, n: 10, step: 22, size: 24, fill: 'planetG'}, {r: 360, n: 12, step: 30, size: 21, fill: 'planetS'}];

/** The orrery as it stands in 1-1; reused by the outro and the thumbnail. */
export const BigOrrery: React.FC<{cx?: number; cy?: number; reveal?: number; arms?: number; drop?: number[]; run?: number; t0?: number; rim?: string; rimO?: number; engr?: string[]; engrO?: number[]; scale?: number}> =
  ({cx = CX, cy = CY, reveal = 1, arms = 1, drop = [1, 1, 1], run = 0, t0 = 0, rim, rimO = 0, engr = [], engrO = []}) => {
    const S = useS();
    return (
      <g>
        <Base cx={cx} cy={cy} w={600} reveal={reveal} rim={rim} rimO={rimO} engr={engr} engrO={engrO} />
        {RINGS.map((R, i) => <Ring key={i} cx={cx} cy={cy} r={R.r} n={R.n} draw={clamp01(arms * 1.4 - i * 0.2)} o={clamp01(arms * 2)} />)}
        {RINGS.map((R, i) => {
          const d = drop[i] ?? 0;
          if (d <= 0.01) return null;
          const t = run > 0 ? S.f - t0 : 0;
          const a = notchAngle(t, R.step, R.n, 0.45, Math.PI / 2 - i * 0.9);
          return <g key={i} transform={`translate(0 ${(1 - d) * -120})`} opacity={clamp01(d * 1.5)}><Planet cx={cx} cy={cy} r={R.r} a={a} size={R.size} fill={R.fill} /></g>;
        })}
      </g>
    );
  };

// ---------------------------------------------------------------- 1-1 · the orrery
export const S0001: React.FC = () => {
  const S = useS();
  const reveal = S.ease('build', 40, 6);
  const arms = S.ease('build', 36, 40);
  const drop = [0, 1, 2].map(i => S.sp('fixed', i * 6, {damping: 11, stiffness: 120}));
  const engrO = [S.lin('fixed', 12, 20), S.lin('absolute', 12), S.lin('prio', 12)];
  const lift = S.ease('title', 26);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${mix(0, 70, lift)}px) scale(${mix(1, 0.86, lift)})`, transformOrigin: '50% 100%'}}>
        <Svg>
          <Defs />
          <BigOrrery reveal={reveal} arms={arms} drop={S.on('fixed') ? drop : [0, 0, 0]} run={S.on('never') ? 1 : 0} t0={S.at('never')}
            rim="--# global in out P.State;" rimO={S.lin('ann', 20)}
            engr={['fixed set of tasks', 'absolute time only', 'fixed priorities']} engrO={engrO} />
        </Svg>
      </div>
      <In at="never" d={4} x={1460} y={300} out="ann" from="fade"><T s={28} w={700} c={C.blue}>round and round,<br />never ending</T></In>
      <In at="ann" d={8} x={1380} y={760} out="title" from="fade"><T s={24} w={600} c={rgba(C.violet, 0.95)}>SPARK 2005 style: annotations<br />written as <span style={{fontFamily: MONO}}>--#</span> comments</T></In>
      {/* title */}
      <In at="title" x={460} y={120} w={1000} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>Until the Next Tick</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Tasks in RavenSPARK</T>
        </div>
      </In>
    </>
  );
};
