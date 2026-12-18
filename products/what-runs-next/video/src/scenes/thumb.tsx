// The thumbnail: the town at night, one lantern, the title.
import React from 'react';
import {FONT} from '../kit';
import {Night, Lantern, Stars, StreetBack, StreetGround, House, HOUSES, Fade, lampHead} from '../town';
export const Thumb: React.FC = () => {
  const xs = [-30, 290, 620, 1010, 1370, 1690];
  return <svg viewBox="0 0 1920 1080" width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
    <StreetBack horizon={700} />{HOUSES.map((_, i) => <House key={i} i={i} x={xs[i]} y={850} s={1.08} noSign />)}<StreetGround y={850} />
    <Night lights={[{x: 1440, y: 770, r: 820, ry: 620}]} /><Stars h={300} />
    <Fade from={960} to={1080} />
    <Lantern x={1440} y={690} s={4.4} t={3} />
    <text x={90} y={400} fontFamily={FONT} fontWeight={800} fontSize={210} fill="#fff7e2" stroke="#0e1524" strokeWidth={26} strokeLinejoin="round" paintOrder="stroke" letterSpacing={-5}><tspan x={90}>What</tspan><tspan x={90} dy={206}>Runs</tspan><tspan x={90} dy={206} fill="#f2b950">Next</tspan></text>
  </svg>;
};
void lampHead;
