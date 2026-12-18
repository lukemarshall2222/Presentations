// Thumbnail (1280x720): the title over the shop: four lit chairs, four barbers, a queue on the bench and the bell.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {Shop, Person, Token, Bell, BELL_SPOT, CHAIR_SIT, BENCH_SIT, benchSeats, shopLayout, WORKER} from '../shop';
import {IdGuard, RoomClip} from '../world';

const RW = 2520, SX = 20, SY = 650, SS = 0.49;
const LY = shopLayout(4, {stations: [1000, 1400, 1800, 2200]});
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <IdGuard />
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <RoomClip x={SX} y={SY} s={SS} w={RW}>
        <Shop x={SX} y={SY} s={SS} w={RW} chairs={4} layout={{stations: LY.stations}} lamps={[1, 1, 1, 1]}
          sitters={[0, 1, 2, 3].map(k => <Person key={k} x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} />)}
          benchItems={<>
            {benchSeats(3).slice(0, 2).map((x, k) => <React.Fragment key={k}><Person x={x} y={BENCH_SIT.feet} sit={1} seat={BENCH_SIT.seat} /><Token x={x} y={-400} r={40} kind={k ? 'sleep' : 'root'} /></React.Fragment>)}
            <Bell x={BELL_SPOT[0] + 150} y={BELL_SPOT[1]} shine={0.8} />
          </>}>
          {LY.stations.map((st, k) => <Person key={k} x={st + 140} y={-6} view="side" flip c={WORKER[k]} hl={[60, -230]} hr={[128 + (k % 2 ? 8 : -6), -300]} />)}
        </Shop>
      </RoomClip>
    </svg>
    <div style={{position: 'absolute', left: 48, top: 26, fontFamily: FONT, fontWeight: 900, fontSize: 132, lineHeight: 1, color: '#fff7e8', letterSpacing: -2, textShadow: '0 6px 24px rgba(0,0,0,0.6)'}}>Next, Please</div>
    <div style={{position: 'absolute', left: 54, top: 170, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.gold, textShadow: '0 4px 14px rgba(0,0,0,0.6)'}}>a thread pool, built from the call down</div>
  </AbsoluteFill>
);
