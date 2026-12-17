// Scenes for section 9: Outro (S9-1)
import React from 'react';
import {C, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Bee, Microwave, Whale, HeartMon, MiniRows, txt, lerp, mix, WAX, HONEY} from '../motifs';

// ---------------------------------------------------------------- S9-1: four rows, each pinned with a callback, and the warmed bee taking off
const RY = [170, 360, 550, 740];
const TH = {x: 100, w: 280, h: 160};
const Words: React.FC<{y: number; items: [string, string][]}> = ({y, items}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: 420, top: y, display: 'flex', gap: 34}}>
      {items.map(([t, k]) => (
        <div key={t} style={{...txt(28, 600, C.text), opacity: S.on(k) ? S.lin(k, 8) : 0, transform: `translateY(${S.on(k) ? (1 - S.ease(k, 10)) * 10 : 10}px)`}}>{t}</div>
      ))}
    </div>
  );
};
const BAND = [['power on', 160], ['reset vector', 560], ['startup code', 980], ['main()', 1420]] as const;
export const F28: React.FC = () => {
  const S = useS();
  const lit = S.ease('40.32s', 16);
  const fly = S.ease('44.24s', 34);
  const thumb = (i: number, k: string, children: React.ReactNode) => S.on(k) ? (
    <g opacity={S.lin(k, 10)}>
      <rect x={TH.x} y={RY[i]} width={TH.w} height={TH.h} rx={14} fill="#121826" stroke={C.line} strokeWidth={2.5} />
      {children}
    </g>
  ) : null;
  return (
    <>
      <Lb at="1.84s" x={0} y={60} w={1920} center s={36} c={C.text} wt={800}>Made for One Job</Lb>
      <Svg>
        {thumb(0, '3.48s', <>
          <Microwave x={160} y={RY[0] + 70} s={0.5} />
          <Whale x={240} y={RY[0] + 70} s={0.5} />
          <HeartMon x={320} y={RY[0] + 70} s={0.5} />
          {[160, 240, 320].map(x => <line key={x} x1={x - 30} y1={RY[0] + 128} x2={x + 30} y2={RY[0] + 128} stroke={C.blue} strokeWidth={5} strokeLinecap="round" />)}
        </>)}
        {thumb(1, '12.80s', <>
          <rect x={120} y={RY[1] + 28} width={110} height={104} rx={8} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={2.5} />
          <rect x={270} y={RY[1] + 28} width={90} height={104} rx={8} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={2.5} />
          <rect x={296} y={RY[1] + 62} width={38} height={38} rx={4} fill="#2a3346" stroke={C.slate} strokeWidth={2} />
          <path d={`M230,${RY[1] + 80} C250,${RY[1] + 60} 252,${RY[1] + 100} 270,${RY[1] + 80}`} fill="none" stroke={C.gold} strokeWidth={3} />
        </>)}
        {thumb(2, '23.12s', <MiniRows x={130} y={RY[2] + 26} s={0.44} />)}
        {thumb(3, '31.12s', <>
          {[0, 1, 2, 3, 4].map(i => <rect key={i} x={140 + i * 42} y={RY[3] + 24} width={30} height={112} rx={4} fill={HONEY} fillOpacity={0.35} stroke={WAX} strokeWidth={2.5} />)}
        </>)}
        {/* the shaft laid on its side */}
        {S.on('39.52s') ? <g opacity={S.lin('39.52s', 10)}>
          <rect x={100} y={918} width={1720} height={80} rx={16} fill="#0a0e18" stroke={C.line} strokeWidth={2.5} />
          {[0, 1, 2].map(i => <path key={i} d={`M${BAND[i][1] + 290},958 L${BAND[i + 1][1] - 50},958`} stroke={mix(C.dim, C.gold, lit)} strokeWidth={4} markerEnd="" />)}
          {[0, 1, 2].map(i => <path key={'h' + i} d={`M${BAND[i + 1][1] - 62},948 L${BAND[i + 1][1] - 48},958 L${BAND[i + 1][1] - 62},968`} fill="none" stroke={mix(C.dim, C.gold, lit)} strokeWidth={4} />)}
        </g> : null}
        {S.on('39.52s') ? (() => {
          const bx = lerp(1690, 2020, fly), by = lerp(958, 640, fly) - 60 * Math.sin(fly * Math.PI);
          return <Bee x={bx} y={by} s={1.4} r={-18 * fly} fold={0.15} buzz={fly > 0 ? 1 : 0.2} flap={S.f * 2.2} o={S.lin('39.52s', 10)} />;
        })() : null}
      </Svg>
      {/* row 1 */}
      <In at="3.48s" x={420} y={RY[0] + 14} from="left"><Pill c={C.blue} s={32}>purpose-built for one job</Pill></In>
      <Words y={RY[0] + 92} items={[['deterministic', '8.16s'], ['real-time', '9.32s'], ['fault-tolerant', '10.20s'], ['quick to stop', '11.36s']]} />
      {/* row 2 */}
      <In at="12.80s" x={420} y={RY[1] + 14} from="left"><Pill c={C.teal} s={32}>build on one machine, run and debug on another</Pill></In>
      <Words y={RY[1] + 92} items={[['cross-compiler', '16.16s'], ['debug probe', '17.76s'], ['few hardware breakpoints', '19.12s'], ['printf shifts the timing', '20.16s']]} />
      {/* row 3 */}
      <In at="23.12s" x={420} y={RY[2] + 14} from="left"><Pill c={C.gold} s={32}>five resources always short; change is the hardest</Pill></In>
      <Words y={RY[2] + 92} items={[['trade them', '27.36s'], ['measure them', '28.16s'], ['design for likely change', '28.96s']]} />
      {/* row 4 */}
      <In at="31.12s" x={420} y={RY[3] + 14} from="left"><Pill c={C.green} s={32}>modules behind interfaces, tested early, optimised last</Pill></In>
      <Lb at="35.76s" x={420} y={RY[3] + 92} s={32} c={C.text} wt={700}>the prototype is not the product</Lb>
      {/* band labels */}
      {BAND.map(([t, x], i) => (
        <Lb key={t} at="39.52s" x={x} y={938} w={280} center s={30} wt={700} mono={i === 3} c={i < 3 ? mix(C.dim, C.gold, lit) : C.blue}>{t}</Lb>
      ))}
      <Illus x={1640} y={870} t="illustration" at="39.52s" />
    </>
  );
};
