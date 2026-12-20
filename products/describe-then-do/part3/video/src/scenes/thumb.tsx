// Thumbnail (1280x720): the well in cross-section, the bucket tipping a block of pellets into the trough.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO} from '../kit';
import {Well, Bucket, Pellet, bucketSlot, WG} from '../world';

const PR = 10;
export const Thumb: React.FC = () => {
  const tipX = 330, tipY = WG.troughTop - 128, tilt = 70;
  const a = tilt * Math.PI / 180, hy = -26 - WG.bh / 2;
  const hx = tipX - hy * Math.sin(a), hY = tipY + WG.bh / 2 + hy * Math.cos(a);
  const pile = Array.from({length: 30}, (_, i) => { const row = Math.floor(i / 10), col = i % 10; return <Pellet key={i} x={-100 + col * 22 + (row % 2) * 9} y={WG.D - 20 - row * 19} r={PR} />; });
  // a stream of pellets falling from the bucket's mouth into the trough
  const fall = Array.from({length: 9}, (_, i) => <Pellet key={i} x={tipX + 70 + i * 9 + (i % 2) * 6} y={tipY + 30 + i * 13} r={PR} />);
  const inTrough = Array.from({length: 10}, (_, i) => <Pellet key={i} x={WG.troughX0 + 30 + i * 22} y={-WG.troughWall - PR} r={PR} />);
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text, fontFamily: FONT}}>
      <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(800,450) scale(0.66)">
          <Well x={0} y={0} s={1} mode="cut" ropeTo={[hx, hY]} channel evening={0.6} shaft={<g>{pile}</g>} troughFill={<g>{inTrough}</g>}>
            {fall}
            <Bucket x={tipX} y={tipY} tilt={tilt}>
              {Array.from({length: 6}, (_, i) => { const p = bucketSlot(i, PR - 1); return <Pellet key={i} x={p.x} y={p.y} r={PR - 1} />; })}
            </Bucket>
          </Well>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 60, top: 70, fontSize: 108, fontWeight: 800, color: '#f2ecdf', letterSpacing: -2, lineHeight: 1.02}}>A Bucket<br />at a Time</div>
      <div style={{position: 'absolute', left: 64, top: 318, fontSize: 38, fontWeight: 600, color: C.gold}}>a cat in Lean, one block at a time</div>
      <div style={{position: 'absolute', left: 64, top: 600, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim}}>stream.read bufsize</div>
    </AbsoluteFill>
  );
};
