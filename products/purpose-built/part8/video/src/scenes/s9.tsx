// Scenes for section 9: Outro (S9-1)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, BoardPic, Insert, DelayBar, LED_C, lerp, clamp01, mix, bump} from '../motifs';

type Row = {c: string; at: string; title: React.ReactNode; parts: [string, React.ReactNode][]};
const ROWS: Row[] = [
  {c: C.lilac, at: '3.36s', title: 'An input is a register bit too', parts: [['5.12s', 'a pull-up holds it high'], ['7.68s', 'the button pulls it low'], ['8.64s', <>a facade turns the level into <i>pressed</i></>]]},
  {c: C.rose, at: '11.44s', title: 'Poll or interrupt', parts: [['14.16s', 'polling reads simply · an interrupt is faster but couples modules'], ['17.60s', <>keep the ISR to a <span style={{fontFamily: MONO, color: C.lilac}}>volatile</span> flag</>], ['19.32s', 'on the edge you mean']]},
  {c: C.gold, at: '21.36s', title: 'Every button bounces', parts: [['22.40s', 'sample steadily'], ['24.72s', 'count agreeing samples'], ['26.28s', 'then change the debounced value'], ['28.24s', 'sized from the ringing and the shortest press']]},
  {c: C.teal, at: '30.56s', title: 'Choose once', parts: [['31.92s', 'a state variable'], ['33.36s', 'or an injected pin handler']]},
];

// S9-1: the end-of-ball bonus count
export const F26: React.FC = () => {
  const S = useS();
  const RY = (i: number) => 250 + i * 165;
  const ledI = S.on('33.36s') ? Math.floor((S.f - S.at('33.36s')) / 12) : -1;
  const ledLit = (i: number) => ledI >= 0 && ledI < 3 ? (ledI === i ? 1 : 0) : 0;
  const tally = S.on('10.32s') ? bump(S.lin('10.32s', 12)) : 0;
  // the delay bar, counting its own time, then the timer taking over
  const t0 = S.at('37.60s');
  const ticks = S.f >= t0 ? Math.floor((S.f - t0) / 15) : 0;
  const takeover = S.on('41.20s');
  const endF = S.at('42.32s');
  const fr = S.f >= t0 ? ((Math.min(S.f, endF) - t0) % 45) / 45 : 0;
  return (
    <>
      <H color={C.blue} at="0.20s">So, reading a button</H>
      <Svg>
        <g opacity={0.45 * S.ease('1.36s', 14)}>
          <BoardPic x={1330} y={300} s={0.85} leds={[LED_C.blue, LED_C.red, LED_C.yellow].map((c, i) => ({c, lit: ledLit(i) / 0.45 > 1 ? 1 : ledLit(i)}))} />
        </g>
        {ledI >= 0 && ledI < 3 ? <circle cx={1330 + 360 * 0.85} cy={300 + (66 + ledI * 70) * 0.85} r={30} fill={rgba([LED_C.blue, LED_C.red, LED_C.yellow][ledI], 0.5)} /> : null}
        {ROWS.map((r, i) => (
          <g key={i} opacity={S.ease('1.36s', 12, i * 3)}>
            <Insert x={170} y={RY(i) + 50} r={40} c={r.c} lit={S.on(r.at) ? S.ease(r.at, 8) : 0} pale="#23262e" />
            {i === 0 && tally > 0 ? <circle cx={170} cy={RY(i) + 50} r={60 + 20 * tally} fill="none" stroke={C.lilac} strokeWidth={3} opacity={tally} /> : null}
          </g>
        ))}
      </Svg>
      <Illus x={100} y={212} t="illustration" at="1.36s" />
      {ROWS.map((r, i) => (
        <React.Fragment key={i}>
          <Lb at={r.at} x={250} y={RY(i) + 8} s={36} c={r.c} wt={800}>{r.title}</Lb>
          <In at={r.parts[0][0]} x={250} y={RY(i) + 60} w={1020}>
            <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 600, color: C.text, lineHeight: 1.3}}>
              {r.parts.map(([k, t], j) => S.on(k) ? <span key={j} style={{opacity: S.ease(k, 8)}}>{j ? <span style={{color: C.dim}}> · </span> : null}{t}</span> : null)}
            </div>
          </In>
        </React.Fragment>
      ))}
      <Svg>
        {S.on('37.60s') ? (
          <g opacity={S.ease('37.60s', 10)}>
            <DelayBar x={250} y={960} w={700} frac={1 - fr} label={false} />
            <text x={250} y={945} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={24}>blink delay: {takeover ? 'counted by the timer' : 'counted by the main loop'}</text>
          </g>
        ) : null}
        {S.on('40.56s') ? (
          <g opacity={S.ease('40.56s', 10)}>
            <rect x={1000} y={930} width={150} height={66} rx={12} fill={rgba(C.slate, 0.2)} stroke={takeover ? C.gold : C.slate} strokeWidth={3} />
            <text x={1075} y={973} fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26} textAnchor="middle">timer</text>
            {takeover ? <line x1={955} y1={975} x2={998} y2={975} stroke={C.gold} strokeWidth={4} /> : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="41.20s" x={1180} y={940} s={28} c={C.gold}>a hardware timer can keep that time</Lb>
    </>
  );
};
