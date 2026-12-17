// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Board, bpt, Reg, Scope, sqEdges, pwm, CodeCard, Mkt, Lb, Tx, Draw, Pill, lerp, clamp01, mix, txt, usePulse} from '../motifs';

// S0-1: a bit wired to its pin; an uneven lap down the old loop
const LAPS = [30, 46, 24, 40, 33, 52, 27, 44, 36];
const LAPS2 = [16, 24, 13, 21, 15, 26, 14, 22, 17, 25, 14, 20];
export const F01: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const B = {x: 560, y: 540, s: 1.18};
  // the marker: laps of uneven length from "whenever"; after "faster." the laps halve, still uneven
  const m0 = S.at('9.84s'), mF = S.at('13.28s'), mEnd = S.at('s2');
  const sched: number[] = [];
  {let t = m0, i = 0; while (t < mF) { sched.push(t); t += LAPS[i++ % LAPS.length]; } i = 0; while (t < mEnd) { sched.push(t); t += LAPS2[i++ % LAPS2.length]; } sched.push(t);}
  let lapI = -1; sched.forEach((t, i) => { if (S.f >= t) lapI = i; });
  const running = S.f >= m0 && S.f < mEnd;
  let mk = 0; // 0..1 down, 1..2 back up
  if (running && lapI >= 0 && lapI < sched.length - 1) mk = 2 * (S.f - sched[lapI]) / (sched[lapI + 1] - sched[lapI]);
  const mY = mk <= 1 ? mk * 2 : (2 - mk) * 2; // line index 0..2
  // the LED flips each time the marker passes the toggle line (one third of the way down)
  let flips = 0; sched.forEach((t, i) => { if (i < sched.length - 1 && S.f >= t + (sched[i + 1] - t) * 0.25 && t + (sched[i + 1] - t) * 0.25 < mEnd) flips++; });
  let led = running || S.f >= mEnd ? flips % 2 : 0;
  if (S.f >= mEnd) led = 0;
  // the register bit lights the LED
  const bitOn = S.on('20.08s') && !S.on('20.80s');
  if (bitOn) led = 1;
  const btn = pulse('13.28s', 12) + pulse('25.28s', 12);
  const wire = S.ease('19.76s', 18);
  const rose = S.ease('22.24s', 18);
  const rp = S.lin('25.28s', 10);
  const flash = pulse('25.28s', 22, 9);
  const RX = 300, RY = 830, CW = 68;
  const bit3x = RX + 4 * CW + CW / 2;
  return (
    <>
      <H color={C.blue} at="0.30s">Where we are</H>
      <Illus x={150} y={280} at="2.00s" />
      <Svg>
        <g opacity={S.ease('2.00s', 16)} transform={`translate(0 ${(1 - S.ease('2.00s', 16)) * 30})`}>
          <Board {...B} ledShow={S.ease('4.56s', 14)} btnShow={S.ease('6.32s', 14)} led={led} btn={btn} />
        </g>
        {/* the register row and its wire to the LED */}
        {S.on('18.24s') ? <g opacity={S.ease('18.24s', 14)}>
          <Reg x={RX} y={RY} n={8} cw={CW} ch={64} bits={bitOn ? [0, 0, 0, 1] : 0} cellC={i => i === 3 && wire > 0 ? C.lilac : undefined} />
        </g> : null}
        <Draw d={`M${bit3x},${RY} L${bit3x},790 L1060,790 L1060,469 L${B.x + 370 * B.s},469`} p={wire} c={C.copper} w={5} />
        {/* the interrupt line */}
        <Draw d={`M${B.x + 372 * B.s},611 L1120,611`} p={rose} c={C.rose} w={6} />
        {rp > 0 && rp < 1 ? <circle cx={lerp(B.x + 372 * B.s, 1120, rp)} cy={611} r={13} fill={C.rose} /> : null}
      </Svg>
      <Lb at="18.24s" x={100} y={RY + 12} s={28} c={C.slate}><Pill c={C.slate} s={26}>an address</Pill></Lb>
      <Lb at="20.80s" x={RX + 8 * CW + 30} y={RY + 10} s={34} c={C.lilac} wt={600}>an address whose bits drive the hardware</Lb>
      {/* the rose box */}
      <In at="22.24s" d={8} x={1120} y={572} w={420} from="left">
        <div style={{boxSizing: 'border-box', width: 420, padding: '14px 22px', borderRadius: 16, border: `3px solid ${C.rose}`, background: rgba(C.rose, 0.12 + 0.4 * flash), boxShadow: flash > 0 ? `0 0 ${40 * flash}px ${rgba(C.rose, 0.7)}` : undefined, ...txt(30, 700, C.text)}}>a function of yours</div>
      </In>
      <Lb at="25.28s" d={6} x={1120} y={660} s={30} c={C.rose} it>the hardware calls your code</Lb>
      {/* the old main loop */}
      <Illus x={1100} y={232} t="sketch" at="8.24s" />
      <CodeCard at="8.24s" dim="s2" x={1100} y={272} w={740} s={28}
        lines={[{t: 'loop forever:'}, {t: '    if enough time has passed: toggle LED'}, {t: '    if button pressed: halve the delay'}]}
        lit={[...(running && mY > 0.6 && mY < 1.4 ? [1] : []), ...(pulse('13.28s', 20) > 0.05 ? [2] : [])]}>
        {running ? <div style={{position: 'absolute', left: -30, top: 14 + 40.6 * mY + 11, width: 18, height: 18, borderRadius: 9, background: C.blue, boxShadow: `0 0 12px ${C.blue}`}} /> : null}
      </CodeCard>
    </>
  );
};

// S0-2: one blink lifted out and split into its two toggles; ten pulses shed 20 ticks
const UNEVEN = [372, 430, 545, 590, 700, 790, 832, 968, 1030, 1110, 1260, 1300, 1420, 1505, 1640, 1700];
export const F02: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const X0 = 300, X1 = 1780, HI = 828, LO = 900;
  const scope = S.ease('1.44s', 18);
  const trace = S.ease('1.44s', 40, 6);
  const guides = S.ease('4.00s', 18);
  const flick = pulse('14.00s', 10);
  const toEven = S.ease('23.80s', 18);
  const even = S.on('23.80s');
  const BX0 = 380, BX1 = 1580; // one second, ten pulses
  const P = (BX1 - BX0) / 10;
  const evenEdges = Array.from({length: 20}, (_, i) => BX0 + i * P / 2);
  const ticks = S.ease('25.04s', 22);
  const lift = S.ease('21.20s', 22);
  const s3 = S.ease('s3', 16);
  const redraw = S.ease('35.12s', 30);
  const titleIn = S.ease('33.20s', 20);
  return (
    <>
      <H color={C.blue} at="0.30s">Three exact blink rates</H>
      <Svg>
        <Scope x={100} y={700} w={1720} h={250} o={scope} />
        {scope > 0 ? <g opacity={scope}>
          <g opacity={1 - toEven}>
            <Tx x={130} y={768} s={26} c={C.blue} w={700}>loop</Tx>
            {UNEVEN.map((e, i) => <line key={i} x1={e} y1={740} x2={e} y2={780} stroke={C.blue} strokeWidth={5} opacity={clamp01(trace * 18 - i)} />)}
            {UNEVEN.map((e, i) => <line key={'g' + i} x1={e} y1={786} x2={e} y2={HI - 6} stroke={rgba(C.blue, 0.8)} strokeWidth={2.5} strokeDasharray="6 6" opacity={guides} />)}
          </g>
          <Tx x={130} y={874} s={26} c={C.gold} w={700}>LED</Tx>
          {!even || toEven < 1 ? <g opacity={(1 - toEven) * (1 - 0.7 * flick)}><Draw d={sqEdges(X0, X1, HI, LO, UNEVEN)} p={trace} c={C.gold} w={5} /></g> : null}
          {even ? <g opacity={toEven}>
            <Draw d={sqEdges(X0, X1, HI, LO, evenEdges)} p={1} c={mix(C.gold, '#fff3d6', S.on('35.12s') ? 1 - redraw : 0)} w={5} />
            <path d={`M${BX0},${722} L${BX0},${736} M${BX0},${729} L${840},${729} M${1120},${729} L${BX1},${729} M${BX1},${722} L${BX1},${736}`} stroke={C.gold} strokeWidth={3} fill="none" opacity={1 - s3} />
          </g> : null}
          {S.on('35.12s') ? <rect x={X0} y={HI - 20} width={(X1 - X0) * redraw} height={LO - HI + 40} fill={rgba(C.gold, 0.08 * (1 - redraw))} /> : null}
        </g> : null}
        {/* one pulse lifted out and enlarged */}
        {lift > 0 ? <g opacity={lift * (1 - s3)}>
          <path d={`M150,520 L300,520 L300,330 L560,330 L560,520 L710,520`} fill="none" stroke={C.gold} strokeWidth={7} strokeLinejoin="round" />
          <circle cx={300} cy={425} r={22 + 20 * pulse('21.92s', 18)} fill={rgba(C.gold, 0.25 * S.ease('21.92s', 8))} />
          <circle cx={560} cy={425} r={22 + 20 * pulse('22.72s', 18)} fill={rgba(C.gold, 0.25 * S.ease('22.72s', 8))} />
        </g> : null}
        {/* twenty ticks */}
        {ticks > 0 ? <g opacity={1 - s3}>
          {evenEdges.map((e, i) => <line key={i} x1={e} y1={lerp(HI, 600, clamp01(ticks * 1.6 - i * 0.03))} x2={e} y2={lerp(HI, 600, clamp01(ticks * 1.6 - i * 0.03)) + 40} stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={clamp01(ticks * 3)} />)}
        </g> : null}
      </Svg>
      <Lb at="21.92s" out="s3" x={300} y={260} s={30} c={C.gold} align="center" w={300}>toggle</Lb>
      <Lb at="22.72s" out="s3" x={560} y={260} s={30} c={C.gold} align="center" w={300}>toggle</Lb>
      <Lb at="23.80s" out="s3" x={980} y={720} s={26} c={C.gold} align="center" w={400}>1 second</Lb>
      <Lb at="25.04s" d={10} out="s3" x={980} y={530} s={36} c={C.text} align="center" w={1200}>
        10 Hz blink = <span style={{display: 'inline-block', padding: '0 10px', borderRadius: 40, border: `4px solid ${rgba(C.gold, S.ease('31.92s', 10))}`, color: C.gold}}>20</span> toggles a second
      </Lb>
      {/* marketing */}
      <Mkt at="5.76s" out="s3" x={1100} y={230} w={720}>
        {S.on('9.32s') ? <div style={{...txt(34, 700, C.text), opacity: S.ease('9.32s', 10), marginBottom: 14}}>three <span style={{color: C.text, borderBottom: `5px solid ${rgba(C.gold, S.ease('20.08s', 10))}`}}>exact</span> blink rates</div> : null}
        <div style={{display: 'flex', gap: 14, height: 56}}>
          {[['6.5 Hz', '10.80s', '13', '30.00s'], ['8.5 Hz', '11.76s', '17', '27.84s'], ['10 Hz', '12.84s', '20', '23.80s']].map(([t, k, n, k2]) => S.on(k) ? (
            <div key={t} style={{opacity: S.ease(k, 10)}}><Pill c={C.gold} s={26} mono>{t}{S.on(k2) ? <span style={{color: C.gold}}> → {n}</span> : null}</Pill></div>
          ) : null)}
        </div>
      </Mkt>
      <Svg>
        {S.on('1.44s') ? <g opacity={S.ease('1.44s', 14) * (1 - S.ease('21.20s', 12))}><Board x={430} y={440} s={0.8} led={(() => { const head = lerp(X0, X1, trace); let n = 0; UNEVEN.forEach(e => { if (e < head) n++; }); return n % 2; })()} pinLbl={false} /></g> : null}
      </Svg>
      {S.on('1.44s') && !S.on('21.20s') ? <Illus x={150} y={250} t="illustration" /> : null}
      {/* the title */}
      {titleIn > 0 ? <div style={{position: 'absolute', left: 0, top: 290, width: 1920, textAlign: 'center', opacity: titleIn, transform: `translateY(${(1 - titleIn) * 30}px)`, ...txt(120, 800, C.text)}}>Divide by 200,000</div> : null}
      <Svg>
        {S.on('s3') ? <g opacity={S.ease('33.80s', 16)}><Board x={960} y={545} s={0.42} timer={S.ease('36.52s', 10)} timerHi={pulse('36.52s', 14)} pinLbl={false} /></g> : null}
      </Svg>
      <Illus x={1200} y={460} t="illustration" at="33.80s" />
    </>
  );
};
