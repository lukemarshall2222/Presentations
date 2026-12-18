import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {EVENING, SkyBand, SeaBand, Pier, Angler, Rod, Bell, Float, Line, Rest, Pt} from '../world';

// The pier at evening: three rods out, one in the angler's hands, the other two ringing. Title over the sky.
const HOR = 640, TOP = 860, FRONT = 912, FB = 990, FEET = 886;
const RB = [900, 1180, 1460];
export const Thumb: React.FC = () => {
  const p = EVENING, ax = 760, AS = 0.66;
  const fig = (q: Pt): Pt => [(q[0] - ax) / AS, (q[1] - FEET) / AS];
  const hb: Pt = [ax + 26, FEET - 132 * AS], ht: Pt = [ax + 300, FEET - 132 * AS - 330];
  return (
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: C.bg}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <SkyBand p={p} hor={HOR} sunX={1500} sunY={HOR - 40} sunR={70} />
        <SeaBand p={p} hor={HOR} t={3} sunX={1500} seed="th" />
        <Pier p={p} x0={-40} x1={1980} top={TOP} front={FRONT} fb={FB} />
        {[1, 2].map(i => {
          const tip: Pt = [RB[i] + 230, TOP - 360], fl: Pt = [RB[i] + 300, 740];
          return <g key={i}>
            <Line a={tip} b={fl} sag={30} o={0.85} /><Float x={fl[0]} y={fl[1]} s={0.9} />
            <Rest x={RB[i] + 70} y={TOP - 100} />
            <Rod bx={RB[i]} by={TOP + 8} tx={tip[0]} ty={tip[1]} bend={22} />
            <Bell x={tip[0]} y={tip[1]} s={1.4} swing={i === 1 ? 18 : -14} ring={1} />
          </g>;
        })}
        <Line a={ht} b={[ht[0] + 160, 720]} sag={0} c="#eef1f6" w={3} o={0.9} />
        <Rod bx={hb[0]} by={hb[1]} tx={ht[0]} ty={ht[1]} bend={70} />
        <Bell x={ht[0]} y={ht[1]} s={1.4} />
        <Angler x={ax} y={FEET} s={AS} lean={-8} hr={fig(hb)} hl={fig([lerp(hb[0], ht[0], 0.24), lerp(hb[1], ht[1], 0.24)])} crouch={0.2} />
      </svg>
      <div style={{position: 'absolute', left: 90, top: 70, fontFamily: FONT, fontSize: 168, fontWeight: 800, lineHeight: 1.0, color: '#fff3e2', textShadow: '0 6px 30px rgba(0,0,0,0.55)'}}>Whose Turn<br />Is It?</div>
      <div style={{position: 'absolute', left: 96, top: 440, fontFamily: FONT, fontSize: 54, fontWeight: 700, color: C.gold, textShadow: '0 4px 20px rgba(0,0,0,0.6)'}}>taking turns in async Rust</div>
    </AbsoluteFill>
  );
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
