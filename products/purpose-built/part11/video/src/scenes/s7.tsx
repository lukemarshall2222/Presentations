// Scenes for section 7: Time-based events (S7-1)
import React from 'react';
import {C, rgba, useS, In, Svg} from '../kit';
import {Lb, Board, LoopRing, ringPt, Code, Note, lerp, mix, txt} from '../motifs';

// S7-1: a gold stretch between two lines of code, filled with other work
export const F21: React.FC = () => {
  const S = useS();
  const TY = 900, TX0 = 300, TX1 = 1620;
  const fill = S.ease('10.96s', S.at('19.00s') - S.at('10.96s'));
  const roseOff = S.ease('20.52s', 18);
  const RC = [1430, 380], RX = 300, RY = 190;
  const tok = S.on('7.36s') ? (S.f - S.at('7.36s')) * (0.18 / 30) : 0;
  const [sx, sy] = ringPt(RC[0], RC[1], RX, RY, 0.5);
  return (
    <>
      <Svg>
        <g opacity={S.ease('0.40s', 12)}>
          <Board x={60} y={150} s={0.62} grain={S.lin('3.72s', 40)} hatch={S.ease('3.72s', 8) * (1 - S.ease('3.72s', 10, 40))} rose={1 - roseOff} roseC={mix(C.rose, C.dim, roseOff)} dial={0.4} />
        </g>
        {roseOff > 0 ? <path d={`M${60 + 182 * 0.62},${150 + 270 * 0.62 + roseOff * 60} l${44 * (1 - roseOff * 0.3)},0`} stroke={C.dim} strokeWidth={5} opacity={1 - roseOff} /> : null}
        {S.on('7.36s') ? <g opacity={S.ease('7.36s', 12)}><LoopRing cx={RC[0]} cy={RC[1]} rx={RX} ry={RY} tok={tok} stations={[{a: 0.5, c: C.gold, lit: S.ease('8.32s', 10)}, {a: 0.15}, {a: 0.8}]} /></g> : null}
        {S.on('8.32s') ? <line x1={sx} y1={sy + 20} x2={sx} y2={620} stroke={C.gold} strokeWidth={3} opacity={S.ease('8.32s', 10)} /> : null}
        {/* the timeline across the lower third */}
        {S.on('4.88s') ? (
          <g>
            <line x1={TX0 - 100} y1={TY} x2={TX1 + 120} y2={TY} stroke={C.line} strokeWidth={5} />
            <rect x={TX0} y={TY - 14} width={(TX1 - TX0) * fill} height={28} rx={8} fill={rgba(C.gold, 0.35)} />
            <g transform={`translate(0,${(1 - S.ease('4.88s', 12)) * -60})`}><rect x={TX0 - 6} y={TY - 40} width={12} height={80} rx={4} fill={C.gold} /></g>
            {S.on('8.32s') ? <rect x={TX1 - 6} y={TY - 40} width={12} height={80} rx={4} fill={C.gold} opacity={S.ease('8.32s', 10)} /> : null}
          </g>
        ) : null}
        {/* other work on the timeline */}
        {S.on('15.72s') ? <g opacity={S.ease('15.72s', 10)}><rect x={890} y={TY - 82} width={64} height={40} rx={8} fill={mix(C.bg, C.slate, 0.3)} stroke={C.slate} strokeWidth={3} /><ellipse cx={922} cy={TY - 84} rx={18} ry={8} fill={C.rose} /></g> : null}
        {S.on('17.76s') ? (() => {
          const d = S.ease('17.76s', 24);
          return (
            <g opacity={S.ease('17.76s', 8)}>
              <rect x={1230} y={TY - 140} width={110} height={120} rx={6} fill="none" stroke={C.slate} strokeWidth={3} />
              {[[0, 3], [1, 3], [2, 3], [3, 3], [0, 2], [3, 2]].map(([c, r], i) => <rect key={i} x={1236 + c * 26} y={TY - 134 + r * 28} width={24} height={26} fill={rgba(C.blue, 0.6)} />)}
              <rect x={1262} y={lerp(TY - 134, TY - 134 + 2 * 28, d)} width={50} height={26} fill={C.gold} />
            </g>
          );
        })() : null}
      </Svg>
      <Lb at="1.84s" x={760} y={140} s={44} c={C.gold} wt={800}>a time-based event</Lb>
      <Code x={60} y={520} w={560} s={28} at="4.88s" lines={[{t: 'lastFoodTime = TimeNow();', at: '4.88s'}]} />
      <Code x={700} y={620} w={1130} s={28} at="8.32s" lines={[
        {t: ['if (TimePassed(lastFoodTime) > ', {s: 'CHICKEN_FEED_TIMEOUT', u: '24.48s'}, ')'], at: '8.32s', hl: '22.32s', hc: C.gold},
        {t: '  // dispense some food', at: '8.32s'},
      ]} />
      <Note at="10.16s" x={700} y={765} s={26}>corrected: <span style={{fontFamily: 'JetBrains Mono'}}>TimePassed</span>, the function defined above</Note>
      <Lb at="7.36s" x={RC[0] - 110} y={RC[1] - 22} s={30} c={C.blue}>main loop</Lb>
      {S.on('14.00s') ? <div style={{position: 'absolute', left: 520, top: TY - 92, padding: '4px 12px', borderRadius: 14, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.14), ...txt(24, 700, C.teal), opacity: S.ease('14.00s', 8), transform: `scale(${0.8 + 0.2 * S.ease('14.00s', 8)})`}}>command {S.on('14.00s', 20) ? '✓' : '…'}</div> : null}
      <Lb at="14.00s" x={520} y={TY + 30} s={26} c={C.dim} wt={600}>listen for commands</Lb>
      <Lb at="15.72s" x={850} y={TY + 30} s={26} c={C.dim} wt={600}>panic button</Lb>
      <Lb at="17.76s" x={1190} y={TY + 30} s={26} c={C.dim} wt={600}>falling blocks</Lb>
      <Lb at="20.52s" x={60} y={430} s={28} c={C.dim} wt={700}>no longer an interrupt</Lb>
    </>
  );
};
