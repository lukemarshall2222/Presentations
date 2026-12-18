import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, TH, F, Sv, Tx, FieldBg, Kite, KLine, Stake, Flyer, handAt, ringAt} from '../world';

/** Thumbnail: the title, one kite, four lines through one ring, and the count. */
export const Thumb: React.FC = () => {
  const SX = 1340, SY = 940, ring = ringAt(SX, SY), KX = 1460, KY = 300;
  const fl = [[1040, 1000, TH.A], [1180, 1040, TH.B], [1560, 1040, TH.C], [1700, 1000, '#b8bfcc']] as const;
  return (
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Background /><FieldBg hy={720} id="thumb" />
      <Sv>
        {fl.map(([x, y, c], i) => { const [hx, hy] = handAt(x, y, 0.9); return <KLine key={i} pts={[[x > SX ? 2 * x - hx : hx, hy], ring, [KX, KY + 60]]} c={c} w={6} />; })}
        <Kite x={KX} y={KY} s={1.9} rot={6} />
        <Stake x={SX} y={SY} s={1} dials={false} />
        {fl.map(([x, y, c], i) => <Flyer key={i} x={x} y={y} s={0.9} c={c} face={x > SX ? -1 : 1} />)}
        <circle cx={SX + 200} cy={SY - 260} r={84} fill="#f2ead6" stroke={F.brassD} strokeWidth={10} />
        <Tx x={SX + 200} y={SY - 230} s={92} f={MONO} w={700} c="#2a2116">4</Tx>
      </Sv>
      <div style={{position: 'absolute', left: 90, top: 150, fontFamily: FONT, fontSize: 210, fontWeight: 800, lineHeight: 0.98, color: C.text, textShadow: '0 6px 18px rgba(0,0,0,0.5)'}}>Counted<br /><span style={{color: F.kiteL}}>Out</span></div>
      <div style={{position: 'absolute', left: 98, top: 610, fontFamily: FONT, fontSize: 62, fontWeight: 700, color: C.text, textShadow: '0 4px 12px rgba(0,0,0,0.5)'}}>building Arc in Rust</div>
    </AbsoluteFill>
  );
};
