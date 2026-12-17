// Scenes for section 6: TimePassed and rollover (S6-1 … S6-4)
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Board, LoopRing, ringPt, Wheel, carPos, boothPos, Code, Note, lerp, clamp01, mix, txt, mo, Verdict, useClicks} from '../motifs';

// S6-1: the loop clamped while the fox bell rings
export const F17: React.FC = () => {
  const S = useS();
  const RC = [1380, 600], RR = 260;
  const clamp = S.ease('6.24s', 14);
  const fStop = S.at('6.24s', 14);
  const tok = (Math.min(S.f, fStop) - S.at('0.48s')) * (0.22 / 30);
  const grey = S.ease('7.76s', 14);
  const pressed = S.ease('10.40s', 6);
  // the fox button on the board: local (770,150), board at (80,300) scale 0.8
  const BXo = 80, BYo = 300, BSo = 0.8;
  const bx = BXo + 770 * BSo, by = BYo + 150 * BSo;
  const rings = S.on('10.40s') ? Array.from({length: S.on('11.68s') ? 4 : 1}, (_, i) => {
    const t = ((S.f - S.at('10.40s')) / 40 + i * 0.25) % 1;
    return <circle key={i} cx={bx} cy={by} r={30 + t * 110} fill="none" stroke={C.rose} strokeWidth={4} opacity={1 - t} />;
  }) : null;
  const cardX = lerp(940, RC[0] - 150, clamp), cardY = lerp(200, RC[1] - RR - 36, clamp);
  return (
    <>
      <Svg>
        <g opacity={S.ease('0.48s', 12)}>
          <Board x={BXo} y={BYo} s={BSo} pressed={pressed} o={{fox: S.ease('8.88s', 10), chip: 1, chicken: 1, button: 1, feeder: 1, dial: 1, label: 1}} dial={0.5} />
          <LoopRing cx={RC[0]} cy={RC[1]} rx={RR} ry={RR * 0.9} tok={tok} grey={grey} />
        </g>
        {rings}
      </Svg>
      <Lb at="0.48s" x={RC[0] - 90} y={RC[1] - 22} s={34} c={mix(C.blue, C.dim, grey)}>main loop</Lb>
      {S.on('3.04s') ? (
        <div style={{position: 'absolute', left: cardX, top: cardY, width: 300, padding: '10px 18px', borderRadius: 12, border: `3px solid ${C.blue}`, background: '#0f1218', textAlign: 'center', ...txt(32, 700, C.text, true), opacity: S.ease('3.04s', 10), boxShadow: clamp > 0.9 ? `0 0 0 6px ${rgba(C.blue, 0.25)}` : undefined}}>DelayMs(…)</div>
      ) : null}
      <Lb at="4.72s" x={940} y={130} s={28} c={C.dim} wt={600}>until the next feed</Lb>
      <Lb at="7.76s" x={RC[0] - 60} y={RC[1] + 30} s={30} c={C.dim} wt={700}>stuck</Lb>
      {S.on('11.68s') ? <div style={{position: 'absolute', left: bx + 150, top: by - 30, opacity: S.ease('11.68s', 10)}}><Verdict ok={false} s={34}>no answer</Verdict></div> : null}
      <Lb at="15.20s" x={100} y={930} s={36} c={C.text}>while you wait with a delay, nothing else happens</Lb>
    </>
  );
};

// S6-2: a tag clipped to one car, and the arc of cars counted since
export const F18: React.FC = () => {
  const S = useS();
  const clicks = useClicks();
  const WC = [1420, 400], WR = 240;
  const ticks = Array.from({length: 7}, (_, i) => S.at('8.56s', 10 + i * 9));
  const step = clicks(ticks, 6);
  const n = Math.round(step);
  const counter = S.on('4.80s') ? 1200 + n : '';
  const [bpx, bpy] = boothPos(WC[0], WC[1], WR);
  const tagged = S.on('8.56s');
  const arcOn = S.on('10.88s');
  const RC = [430, 770], RX = 250, RY = 160;
  const tokOn = S.on('16.88s');
  const tok = tokOn ? (S.f - S.at('16.88s')) * (0.25 / 30) : 0;
  const foxLit = S.ease('23.52s', 10);
  return (
    <>
      <Svg>
        <Wheel cx={WC[0]} cy={WC[1]} R={WR} step={step} counter={counter} cars={Array.from({length: 12}, (_, i) => ({tag: tagged && i === 0 ? true : undefined, tagC: C.blue}))} arc={arcOn ? {from: 1, to: 7, o: S.ease('10.88s', 10)} : undefined} />
        {/* threads from the cards to the hub */}
        {S.on('1.84s') ? [230, 350].map((y, i) => <line key={i} x1={1000} y1={y + 30} x2={WC[0] - 18} y2={WC[1]} stroke={rgba(C.blue, 0.5)} strokeWidth={3} strokeDasharray="6 6" opacity={S.ease('1.84s', 12, i * 4)} />) : null}
        {S.on('4.80s') ? <path d={`M${bpx},${bpy + 60} L${bpx},${bpy + 90} L${1060},${bpy + 90} L${1060},${250} L${1004},${250}`} fill="none" stroke={C.lilac} strokeWidth={3} strokeDasharray="4 6" opacity={0.8 * S.ease('4.80s', 10) * (1 - S.ease('13.96s', 10))} /> : null}
        {/* never read it directly */}
        {S.on('13.96s') ? (
          <g opacity={S.ease('13.96s', 10)}>
            <line x1={980} y1={580} x2={bpx - 90} y2={bpy + 10} stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" />
            <line x1={1180} y1={620} x2={1260} y2={680} stroke={C.red} strokeWidth={6} /><line x1={1260} y1={620} x2={1180} y2={680} stroke={C.red} strokeWidth={6} />
          </g>
        ) : null}
        {/* the main loop at the left */}
        {S.on('16.88s') ? (
          <g opacity={S.ease('16.88s', 14)} transform={`translate(${(1 - S.ease('16.88s', 18)) * -200},0)`}>
            <LoopRing cx={RC[0]} cy={RC[1]} rx={RX} ry={RY} tok={tok} stations={[{a: 0.25, c: C.gold, lit: S.ease('18.40s', 10)}, {a: 0.75, c: C.rose, lit: foxLit}, {a: 0.5}]} />
            {(() => { const [x, y] = ringPt(RC[0], RC[1], RX, RY, 0.0); return <g><line x1={x} y1={y} x2={x} y2={y + 18} stroke={C.blue} strokeWidth={3} /><rect x={x - 16} y={y + 18} width={32} height={20} rx={4} fill={C.blue} /></g>; })()}
          </g>
        ) : null}
      </Svg>
      <Illus x={WC[0] + 160} y={110} at="0.00s" />
      {/* the two cards */}
      <In at="1.84s" x={300} y={200} w={700}>
        <div style={{border: `3px solid ${C.blue}`, borderRadius: 12, background: '#0f1218', padding: '10px 18px', minHeight: 44, ...txt(30, 700, C.text, true)}}>{S.on('3.52s') ? 'tTime TimeNow();' : ''}</div>
      </In>
      <In at="1.84s" d={4} x={300} y={320} w={700}>
        <div style={{border: `3px solid ${C.blue}`, borderRadius: 12, background: '#0f1218', padding: '10px 18px', minHeight: 44, ...txt(30, 700, C.text, true)}}>{S.on('7.52s') ? 'tTime TimePassed(tTime since);' : ''}</div>
      </In>
      <Lb at="6.40s" x={300} y={140} s={28} c={C.lilac}>ticks since boot</Lb>
      <Lb at="8.56s" x={WC[0] - 120} y={WC[1] + WR + 120} s={28} c={C.blue} mono>since = 1200</Lb>
      {arcOn ? <div style={{position: 'absolute', left: WC[0] - 440, top: WC[1] + 60, ...txt(60, 800, C.gold, true), opacity: S.ease('10.88s', 10)}}>7</div> : null}
      <Illus x={WC[0] - 120} y={WC[1] + WR + 170} t="for example" at="4.80s" />
      <In at="13.96s" x={760} y={540} w={220}><div style={{border: `2px solid ${C.blue}`, borderRadius: 10, padding: '4px 10px', textAlign: 'center', ...txt(26, 700, C.blue)}}>your code</div></In>
      <Lb at="13.96s" d={8} x={1000} y={700} s={28} c={C.red}>never read it directly</Lb>
      <Lb at="16.88s" x={RC[0] - 60} y={RC[1] - RY - 80} s={26} c={C.blue} wt={600}>note the time</Lb>
      <Lb at="18.40s" x={RC[0] + RX + 40} y={RC[1] - 22} s={28} c={C.gold} mono>TimePassed(start) &gt; delay?</Lb>
      <Lb at="22.64s" x={RC[0] - 120} y={RC[1] + RY + 20} s={26} c={C.dim} wt={600}>other work</Lb>
      <Lb at="23.52s" x={RC[0] - RX - 160} y={RC[1] - 22} w={140} s={26} c={C.rose} right>fox button</Lb>
      <Lb at="25.52s" x={RC[0] + RX + 40} y={RC[1] + 60} s={40} c={C.text} wt={800}>polling{S.on('26.64s') ? <span style={{color: C.gold}}>, against a clock</span> : ''}</Lb>
    </>
  );
};

// S6-3: three wheels of three sizes, each coming round to zero; rain and the bulbs out
export const F19: React.FC = () => {
  const S = useS();
  const clicks = useClicks();
  const cnt = S.on('5.28s') ? '0' : S.on('4.56s', 10) ? '65535' : S.on('4.56s') ? '65534' : S.on('1.52s') ? '65533' : '';
  const turn = clicks(Array.from({length: 12}, (_, i) => S.at('8.40s', i * 3)), 3);
  const rainOn = S.on('25.12s') && !S.on('25.12s', 75);
  const bulbs = 1 - S.ease('25.44s', 8) * (1 - S.ease('27.60s', 10));
  const t = Math.max(0, (S.f - S.at('25.12s')) / 30);
  return (
    <>
      {/* the counter, close up */}
      <In at="1.52s" x={760} y={150} w={400} from="pop" out="6.32s">
        <div style={{textAlign: 'center', border: `4px solid ${C.lilac}`, borderRadius: 16, background: '#0d0f14', padding: '12px 0', ...txt(72, 800, C.lilac, true)}}>{cnt}</div>
      </In>
      <Lb at="1.52s" x={1180} y={180} s={28} c={C.dim} wt={600} out="6.32s">the booth's counter</Lb>
      <Fx x={0} y={0} w={1920} h={1080} effects={rainOn ? [rainFall({time: Math.min(9.9, t), drops: 4000, appearance: 'soft-solid', color: '#8b919c', opacity: 0.6, size: 1.4, transferMode: 'composite', seed: 7})] : []}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {S.on('6.60s') ? <g opacity={S.ease('6.60s', 12)}><Wheel cx={330} cy={560} R={150} step={turn} bulbs={bulbs} booth={false} cars={[{lab: '0', c: C.gold}]} numS={18} /></g> : null}
          {S.on('14.80s') ? <g opacity={S.ease('14.80s', 12)}><Wheel cx={900} cy={600} R={250} step={0} bulbs={bulbs} booth={false} /></g> : null}
          {S.on('19.16s') ? <g opacity={S.ease('19.16s', 14)}><Wheel cx={1960} cy={-330} R={960} n={24} step={0} bulbs={bulbs} booth={false} carS={1.2} platform={false} spokesO={0.6} /></g> : null}
          {S.on('13.12s') ? (
            <g opacity={S.ease('13.12s', 10)}>
              <rect x={130} y={820} width={393} height={30} rx={8} fill={rgba(C.slate, 0.4)} stroke={C.slate} strokeWidth={2} />
              <rect x={130} y={870} width={393} height={30} rx={8} fill={rgba(C.gold, 0.8)} />
              <rect x={523} y={870} width={27} height={30} rx={6} fill={C.red} />
            </g>
          ) : null}
        </svg>
      </Fx>
      <Lb at="6.60s" x={250} y={330} s={32} c={C.text} mono>16-bit</Lb>
      <Lb at="9.52s" x={130} y={770} s={28} c={C.gold}>one turn: 65.5 s</Lb>
      <Lb at="13.12s" x={570} y={866} s={28} c={C.gold}>70 s</Lb>
      <Lb at="13.12s" d={6} x={130} y={914} s={28} c={C.red}>can't measure</Lb>
      <Lb at="14.80s" x={820} y={300} s={32} c={C.text} mono>32-bit</Lb>
      <Lb at="16.84s" x={790} y={930} s={34} c={C.gold}>49.7 days</Lb>
      <Lb at="19.16s" x={1500} y={760} s={32} c={C.text} mono>64-bit</Lb>
      <Lb at="20.80s" x={1400} y={810} s={34} c={C.gold}>0.58 billion years</Lb>
      <Lb at="25.44s" x={560} y={170} s={48} c={C.text} wt={800} out="27.60s">power cut?</Lb>
      <Lb at="27.60s" x={100} y={980} w={1720} s={32} c={C.text} center>the counter's size sets the longest time you can measure</Lb>
      <Illus x={100} y={150} at="6.60s" />
    </>
  );
};

// S6-4: pause — after the rollover; the branch evaluated term by term, then counted car by car
const LAB = (i: number) => (i < 6 ? 65530 + i : i - 6);
export const F20: React.FC = () => {
  const S = useS();
  const clicks = useClicks();
  const WC = [1430, 520], WR = 255;
  // car 5 (65535) at the top at first: step 11; car 0 (65530) to the platform on "65,530,"; on to car 11 (5) on "now" … "5."
  const run = Array.from({length: 11}, (_, i) => S.at('21.28s', i * 2));
  const step = 11 + clicks(['18.76s'], 8) + clicks(run, 2);
  const tag = S.on('18.76s');
  const lit = S.on('49.32s') ? 11 : S.on('48.20s') ? 6 : S.on('46.92s') ? 5 : 0;
  const ev = (k: string) => S.on(k);
  return (
    <>
      <Code x={100} y={260} w={860} s={30} gutter={C.blue} at="1.04s" lines={[
        {t: 'tTime TimePassed(tTime since) {'},
        {t: '  tTime now = gSystemTicks;'},
        {t: ['  if (now >= since) {return ', {s: '(now - since)', u: '5.64s'}, ';}'], hl: '3.76s', hlOut: '6.72s', hc: C.gold},
        {t: '  // rollover has occurred'},
        {t: ['  return (now + (', {s: '1 +', u: '10.08s'}, ' ', {s: 'TIME_MAX - since', u: '8.48s'}, '));'], hl: '6.72s', hlOut: '11.84s', hc: C.gold},
        {t: '}'},
      ]} />
      <Svg>
        {S.on('11.84s') ? (
          <g opacity={S.ease('11.84s', 14)}>
            <Wheel cx={WC[0]} cy={WC[1]} R={WR} step={step} numS={22} carS={1.35} boothX={WC[0] + WR * 0.55} counter={String(LAB(((Math.round(step) % 12) + 12) % 12))}
              cars={Array.from({length: 12}, (_, i) => ({lab: String(LAB(i)), tag: tag && i === 0 ? true : undefined, tagC: C.blue, c: i >= 1 && i <= lit ? C.gold : C.slate, fill: i >= 1 && i <= lit ? 0.75 : 0.22}))} />
          </g>
        ) : null}
      </Svg>
      <Lb at="14.40s" x={WC[0] - 260} y={WC[1] - WR - 40} w={200} s={26} c={C.gold} mono right>TIME_MAX</Lb>
      <Lb at="18.76s" x={WC[0] - 330} y={WC[1] + WR + 70} s={28} c={C.blue}>since</Lb>
      <Lb at="21.92s" x={WC[0] - 330} y={WC[1] + WR + 110} s={28} c={C.gold}>now</Lb>
      <Illus x={1000} y={770} at="11.84s" />
      <In at="24.32s" x={100} y={140} w={1450}><div style={txt(40, 700, C.text)}>16-bit ticks: {mo('since', C.blue)} = 65530, now = 5. What does {mo('TimePassed', C.gold)} return?</div></In>
      <Ring x={1760} y={190} />
      {/* the answer, term by term */}
      <Lb at="29.00s" x={990} y={300} s={90} c={C.gold} mono wt={800}>11</Lb>
      <Lb at="30.32s" x={110} y={600} s={34} c={C.red} mono>5 &gt;= 65530  ⇒ false</Lb>
      {S.on('36.28s') ? (
        <div style={{position: 'absolute', left: 110, top: 670, ...txt(38, 800, C.gold, true), opacity: S.ease('36.28s', 10)}}>
          {ev('44.88s') ? '11' : ev('43.64s') ? '5 + 6' : ev('42.52s') ? '6' : '1 + 65535 − 65530'}
        </div>
      ) : null}
      <Lb at="34.76s" x={110} y={740} s={26} c={C.dim} wt={600} out="36.28s">the rollover branch</Lb>
      {/* counted car by car */}
      <div style={{position: 'absolute', left: 110, top: 770, display: 'flex', gap: 30}}>
        {[['46.92s', '5 to the top'], ['48.20s', '1 to wrap'], ['49.32s', '5 more']].map(([k, t]) => <span key={k} style={{...txt(32, 700, C.gold), opacity: S.on(k) ? S.ease(k, 8) : 0}}>{t}</span>)}
      </div>
      <Lb at="51.32s" x={WC[0] - 150} y={WC[1] + WR + 150} s={28} c={C.lilac} mono>65530 ⇒ 5 ↓</Lb>
      <Lb at="51.32s" d={6} x={110} y={830} s={30} c={C.text} wt={700}>the counter went backwards; time didn't</Lb>
      {S.on('54.04s') ? (
        <div style={{position: 'absolute', left: 110, top: 900, ...txt(28, 600, C.dim), opacity: S.ease('54.04s', 10)}}>
          unsigned arithmetic: {mo('now - since', C.text)} = 5 − 65530 wraps to <span style={{...txt(30, 800, S.on('57.24s') ? C.gold : C.dim, true), padding: '0 8px', borderRadius: 8, border: S.on('57.24s') ? `2px solid ${C.gold}` : 'none'}}>11</span>
        </div>
      ) : null}
    </>
  );
};
