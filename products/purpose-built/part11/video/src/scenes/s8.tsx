// Scenes for section 8: A small scheduler (S8-1 … S8-4)
import React from 'react';
import {C, MONO, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Board, LoopRing, ringPt, Wheel, carPos, boothPos, Code, Note, Bell, Egg, Led, Nest, lerp, clamp01, mix, txt, mo, Verdict, useClicks} from '../motifs';

// S8-1: the loop's checks lifted into the wheel's cars
export const F22: React.FC = () => {
  const S = useS();
  const clicks = useClicks();
  const RC = [800, 600];
  const bulge = S.ease('4.00s', 30);
  const rx = lerp(280, 330, bulge), ry = lerp(240, 270, bulge);
  const tok = S.on('1.12s') ? (S.f - S.at('1.12s')) * (0.16 / 30) : 0;
  const WC = [1520, 440], WR = 230;
  // stations: feed, fox, then four squeezed on, then egg; the half-on one on "another"/"stop"
  const sq = [0.15, 0.35, 0.55, 0.92];
  const lifts = [{a: 0.62, lab: 'feed', car: 3, d: 0}, {a: 0.8, lab: 'egg', car: 5, d: 8}, {a: sq[0], lab: '', car: 7, d: 16}, {a: sq[2], lab: '', car: 9, d: 24}];
  // the wheel clicks three cars so car 3 (feed) comes round to the platform, and its task lights
  const turn = clicks([S.at('20.72s'), S.at('20.72s', 5), S.at('20.72s', 10)], 5);
  const due = S.ease('20.72s', 8, 14);
  const lp = (i: number) => S.ease('16.56s', 22, lifts[i].d);
  return (
    <>
      <Svg>
        <g opacity={S.ease('5.84s', 12)}>
          <Board x={60} y={150} s={0.5} led={S.on('8.24s') ? Math.sin(clamp01(S.lin('8.24s', 26)) * Math.PI) + Math.sin(clamp01(S.lin('9.44s', 26)) * Math.PI) : 0} o={{nest: 1, led: 1, chip: 1, chicken: 1, button: 1, fox: 1, feeder: 1, dial: 1, label: 1}} />
        </g>
        {S.on('1.12s') ? (
          <g opacity={S.ease('1.12s', 12)}>
            <LoopRing cx={RC[0]} cy={RC[1]} rx={rx} ry={ry} tok={tok} stations={[
              {a: 0.62, c: C.gold, o: 1 - (S.on('16.56s') ? lp(0) : 0)},
              {a: 0.75, c: C.rose},
              {a: 0.8, c: C.red, o: S.ease('5.84s', 10) * (1 - (S.on('16.56s') ? lp(1) : 0))},
              ...sq.map((a, i) => ({a, o: S.ease('4.00s', 8, i * 6) * ((i === 0 || i === 2) ? 1 - (S.on('16.56s') ? lp(i === 0 ? 2 : 3) : 0) : 1)})),
            ]} />
            {/* the half-on station */}
            {S.on('11.52s') ? (() => { const [x, y] = ringPt(RC[0], RC[1], rx, ry, 0.45); const p = Math.min(0.5, S.lin('11.52s', S.at('13.44s') - S.at('11.52s')) * 0.5); return <circle cx={x + 60 * (1 - p * 2)} cy={y} r={20} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="6 5" opacity={1 - S.ease('16.56s', 10)} />; })() : null}
          </g>
        ) : null}
        {S.on('16.56s') ? (
          <g opacity={S.ease('16.56s', 12)}>
            <Wheel cx={WC[0]} cy={WC[1]} R={WR} step={turn} counter={null} cars={Array.from({length: 12}, (_, i) => {
              const L = lifts.find(l => l.car === i);
              const landed = L ? S.on('16.56s', 22 + L.d) : false;
              const lit = i === 3 ? due : 0;
              return landed ? {c: mix(C.blue, C.gold, lit), fill: 0.35 + 0.5 * lit, lab: L!.lab} : {};
            })} numS={22} carS={1.2} />
          </g>
        ) : null}
        {/* the checks in flight */}
        {S.on('16.56s') ? lifts.map((l, i) => {
          const p = lp(i);
          if (p <= 0 || p >= 1) return null;
          const [sx, sy] = ringPt(RC[0], RC[1], rx, ry, l.a);
          const [cx, cy] = carPos(WC[0], WC[1], WR, 12, 0, l.car, 1.2);
          const x = lerp(sx, cx, p), y = lerp(sy, cy, p) - Math.sin(p * Math.PI) * 160;
          return <circle key={i} cx={x} cy={y} r={20} fill={rgba(C.blue, 0.5)} stroke={C.blue} strokeWidth={4} />;
        }) : null}
      </Svg>
      <Lb at="1.12s" x={RC[0] - 90} y={RC[1] - 24} s={34} c={C.blue}>main loop</Lb>
      <Lb at="1.12s" x={RC[0] - rx - 200} y={RC[1] + 60} w={180} s={26} c={C.gold} wt={600} right out="16.56s">feed check</Lb>
      <Lb at="1.12s" x={RC[0] - rx - 200} y={RC[1] - 30} w={180} s={26} c={C.rose} wt={600} right>fox check</Lb>
      <Lb at="5.84s" x={RC[0] - rx - 200} y={RC[1] - 150} w={180} s={26} c={C.red} wt={600} right out="16.56s">egg check</Lb>
      <Lb at="4.00s" x={RC[0] + 80} y={RC[1] + ry + 30} s={28} c={C.dim} wt={600} out="16.56s">the loop is filling up</Lb>
      <Lb at="19.04s" x={WC[0] - 90} y={WC[1] - WR - 110} s={40} c={C.gold} wt={800}>scheduler</Lb>
      <Illus x={WC[0] + 120} y={130} at="16.56s" />
      <Lb at="20.72s" d={10} x={WC[0] - 260} y={WC[1] + WR + 160} s={28} c={C.gold}>due: its task runs</Lb>
    </>
  );
};

// S8-2: the wheel's ratchet clicking once a second
export const F23: React.FC = () => {
  const S = useS();
  const clicks = useClicks();
  const WC = [1555, 420], WR = 220;
  const f0 = S.at('10.72s');
  const keys = Array.from({length: 8}, (_, i) => f0 + i * 30);
  const step = clicks(keys, 6);
  const sinceClick = S.f >= f0 ? (S.f - f0) % 30 : 99;
  const [bpx, bpy] = boothPos(WC[0], WC[1], WR);
  const blink = S.on('22.40s') ? (sinceClick < 12 ? 1 : 0) : 0;
  const ring = S.on('24.40s') ? clamp01(S.lin('24.40s', 20)) : 0;
  return (
    <>
      <Code x={70} y={160} w={1185} s={25} gutter={C.blue} at="1.08s" lines={[
        {t: 'Run the scheduler after initialization is complete', at: '1.08s'},
        {t: 'LastScheduleTime = TimeNow()', at: '3.44s'},
        {t: ' '},
        {t: 'Loop forever:', at: '5.20s'},
        {t: '  if TimePassed(LastScheduleTime) > ONE_SECOND', at: '6.96s'},
        {t: '    Run the scheduler, it will call the functions (tasks) when they are due', at: '7.68s'},
        {t: '    LastScheduleTime = TimeNow()', at: '9.64s'},
      ]} />
      <Svg>
        <Wheel cx={WC[0]} cy={WC[1]} R={WR} step={step} ratchet={S.ease('10.72s', 10)} counter={null}
          cars={Array.from({length: 12}, (_, i) => ({ring: S.on('11.76s') && i === Math.round(step) % 12 ? C.gold : undefined, c: S.on('13.60s') && i === 3 && Math.round(step) % 12 >= 3 ? C.gold : C.slate, fill: S.on('13.60s') && i === 3 && Math.round(step) % 12 >= 3 ? 0.7 : 0.22}))} />
        {S.on('18.44s') ? <path d={`M1220,${470} C1300,${700} 1400,${780} ${bpx - 120},${bpy + 30}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="10 8" opacity={S.ease('18.44s', 12)} /> : null}
        {/* nest, LED and the fox bell */}
        {S.on('20.40s') ? (
          <g opacity={S.ease('20.40s', 10)}>
            <Nest x={190} y={870} s={1.4} />
            <Led x={350} y={860} lit={blink} s={1.6} />
          </g>
        ) : null}
        {S.on('24.40s') ? <Bell x={540} y={860} ring={ring} s={1.4} /> : null}
        {S.on('24.40s') ? (
          <g opacity={S.ease('24.40s', 8)}>
            <path d="M620,800 L620,786 L840,786 L840,800" stroke={C.red} strokeWidth={4} fill="none" />
          </g>
        ) : null}
      </Svg>
      <Illus x={1700} y={110} at="0.00s" />
      <Lb at="10.72s" x={WC[0] - 140} y={WC[1] - WR - 80} s={28} c={C.gold}>click: once a second</Lb>
      <In at="16.08s" x={bpx - 290} y={bpy + 90} w={300}><div style={{textAlign: 'right'}}><Pill c={C.teal} s={28} mono>SchedulerRun(now)</Pill></div></In>
      <Lb at="18.44s" x={960} y={800} s={26} c={C.teal} wt={600}>or whenever nothing else is running</Lb>
      <Lb at="24.40s" d={6} x={630} y={736} s={26} c={C.red}>up to a second</Lb>
      <Lb at="22.40s" x={130} y={950} s={26} c={C.dim} wt={600}>slow blink: plenty</Lb>
    </>
  );
};

// S8-3: a car's placard filled field by field, then locked behind the booth's levers
export const F24: React.FC = () => {
  const S = useS();
  const close = S.ease('20.88s', 16);
  const outl = (k: string) => S.on(k) ? S.ease(k, 10) : 0;
  const L = (k: string) => S.ease(k, 10);
  const lev = (k: string) => S.ease(k, 12);
  const touch = S.ease('29.12s', 14);
  return (
    <>
      <Svg>
        <Wheel cx={300} cy={360} R={170} step={0} counter={null} booth={false} cars={Array.from({length: 12}, (_, i) => i === 0 ? {o: 1 - S.ease('1.52s', 10), c: C.gold} : {})} />
      </Svg>
      <Illus x={140} y={610} at="0.00s" />
      {/* the struct card, opened from the car's placard */}
      <In at="1.52s" x={600} y={150} w={1250} from="pop">
        <div style={{position: 'relative'}}>
          <div style={{borderRadius: 16, background: '#0f1218', border: `2px solid ${C.line}`, borderLeft: `8px solid ${C.blue}`, padding: '14px 22px'}}>
            {[
              {k: '13.28s', t: <>struct Task;                                    <span style={{color: C.dim}}>// forward declaration of the struct</span></>},
              {k: '13.28s', t: <><span style={{outline: outl('18.56s') ? `3px solid ${rgba(C.teal, outl('18.56s'))}` : undefined, borderRadius: 4}}>void</span> <span style={{outline: outl('15.68s') ? `3px solid ${rgba(C.teal, outl('15.68s'))}` : undefined, borderRadius: 4}}>(*TaskCallback)</span><span style={{outline: outl('16.96s') ? `3px solid ${rgba(C.teal, outl('16.96s'))}` : undefined, borderRadius: 4}}>(struct Task *)</span>;    <span style={{color: C.dim}}>// type of the callback function</span></>, pre: 'typedef '},
              {k: '13.28s', t: <> </>},
              {k: '1.52s', t: <>struct Task {'{'}</>},
              {k: '3.28s', t: <>  tTime runNextAt;          <span style={{color: C.dim}}>// next timer tick at which to run this task</span></>},
              {k: '5.72s', t: <>  tTime timeBetweenRuns;    <span style={{color: C.dim}}>// for periodic tasks</span></>},
              {k: '9.00s', t: <>  TaskCallback callback;</>},
              {k: '12.24s', t: <>  int enabled;              <span style={{color: C.dim}}>// current status</span></>},
              {k: '1.52s', t: <>{'};'}</>},
            ].map((l: any, i) => (
              <div key={i} style={{...txt(24, 500, C.text, true), whiteSpace: 'pre', lineHeight: 1.5, opacity: L(l.k)}}>{l.pre || ''}{l.t}</div>
            ))}
          </div>
          {/* the slate panel that closes over it */}
          {close > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: `${close * 100}%`, borderRadius: 16, background: mix(C.bg, C.slate, 0.35), border: `3px solid ${C.slate}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.bg)}}>{close > 0.95 ? <span style={txt(34, 800, C.text)}>struct Task: fields hidden</span> : null}</div> : null}
        </div>
      </In>
      <Note at="1.52s" x={1430} y={110} s={24} out="20.88s"><span style={{fontFamily: MONO}}>typedef</span> with no name dropped</Note>
      {/* field icons, left of the card */}
      <Svg>
        {S.on('3.28s') && close < 1 ? <g opacity={L('3.28s') * (1 - close)}><circle cx={570} cy={290} r={16} fill="none" stroke={C.gold} strokeWidth={4} /><path d="M570,290 L570,280 M570,290 L578,294" stroke={C.gold} strokeWidth={3} /></g> : null}
        {S.on('5.72s') && close < 1 ? <g opacity={L('5.72s') * (1 - close)}><path d="M558,328 A14,14 0 1 1 572,342" fill="none" stroke={C.gold} strokeWidth={4} /><path d="M572,334 L574,344 L564,346" fill="none" stroke={C.gold} strokeWidth={3} /></g> : null}
        {S.on('12.24s') && close < 1 ? <g opacity={L('12.24s') * (1 - close)}><rect x={552} y={396} width={36} height={20} rx={10} fill={rgba(C.green, 0.3)} stroke={C.green} strokeWidth={3} /><circle cx={578} cy={406} r={7} fill={C.green} /></g> : null}
        {S.on('9.00s') ? <path d={`M640,${375} C560,${460} 560,${560} 640,${600}`} fill="none" stroke={C.teal} strokeWidth={4} opacity={L('9.00s') * (1 - close)} /> : null}
      </Svg>
      <In at="9.00s" x={650} y={575} w={260} out="20.88s"><div style={{border: `3px solid ${C.blue}`, borderRadius: 12, textAlign: 'center', padding: '6px 0', ...txt(26, 700, C.blue)}}>function to call</div></In>
      {/* the interface: three teal levers on the booth */}
      <In at="22.88s" x={600} y={720} w={1250} from="up">
        <div style={{borderRadius: 16, border: `3px solid ${C.slate}`, background: mix(C.bg, C.slate, 0.12), padding: '12px 24px', height: 230, boxSizing: 'border-box', position: 'relative'}}>
          <div style={txt(26, 800, C.teal)}>the booth's levers: the interface</div>
          {[['24.20s', 'void TaskResetPeriodic(struct Task *t);'], ['24.88s', 'void TaskSetNextTime(struct Task *t, tTime timeFromNow, tTime now);'], ['26.36s', 'void TaskDisable(struct Task *t);']].map(([k, t], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, opacity: lev(k)}}>
              <svg width={30} height={40}><line x1={15} y1={38} x2={15} y2={38 - 26 * lev(k)} stroke={C.teal} strokeWidth={6} strokeLinecap="round" /><circle cx={15} cy={38 - 28 * lev(k)} r={8} fill={C.teal} /></svg>
              <span style={txt(25, 600, C.text, true)}>{t}</span>
            </div>
          ))}
        </div>
      </In>
      {/* a caller: stopped at the closed panel, sent to the levers */}
      <In at="29.12s" x={110} y={820} w={200}><div style={{border: `3px solid ${C.blue}`, borderRadius: 12, textAlign: 'center', padding: '8px 0', ...txt(28, 700, C.blue)}}>caller</div></In>
      <Svg>
        {S.on('29.12s') ? <path d={`M310,840 L${lerp(320, 560, touch)},${lerp(830, 560, touch)}`} stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" opacity={1 - S.ease('29.12s', 8, 16)} /> : null}
        {S.on('29.12s', 16) ? <path d={`M310,870 L${lerp(310, 590, S.ease('29.12s', 12, 16))},870`} stroke={C.blue} strokeWidth={5} /> : null}
      </Svg>
    </>
  );
};

// S8-4: cars arriving at the platform: passed, run, skipped; one car that won't leave
export const F25: React.FC = () => {
  const S = useS();
  const clicks = useClicks();
  const WC = [1060, 400], WR = 240;
  const hook = S.ease('8.32s', 18);
  const step = clicks(['11.20s', '12.20s', '13.20s', '15.28s', '18.92s', '19.90s', '30.56s', '35.36s'], 9);
  const at = Math.round(step) % 12;
  const eggLit = S.on('15.28s') && !S.on('18.92s') ? 1 : 0;
  const ledBlink = S.on('17.68s') ? Math.sin(clamp01(S.lin('17.68s', 24)) * Math.PI) : 0;
  const crowd = S.ease('35.36s', 16);
  const bell = S.on('32.80s') ? ((S.f - S.at('32.80s')) % 30) / 30 : 0;
  const cars = Array.from({length: 12}, (_, i) => {
    if (i === 4) return {icon: <Egg x={0} y={0} s={0.9} />, o: hook, c: eggLit ? C.gold : C.blue, fill: eggLit ? 0.7 : 0.3};
    if (i === 5) return {chained: true, c: C.dim};
    if (i === 7) return {c: S.on('30.56s') && !S.on('35.36s') ? C.red : C.slate};
    if (i >= 9) return {o: crowd};
    return {};
  });
  void at;
  return (
    <>
      {/* the placard of a new car */}
      <In at="0.16s" x={90} y={170} w={500}>
        <div style={{border: `3px dashed ${C.slate}`, borderRadius: 16, padding: '14px 20px', background: rgba(C.slate, 0.06)}}>
          <div style={txt(26, 800, C.dim)}>new car's placard</div>
          {[['1.84s', 'callback'], ['2.80s', 'runNextAt'], ['4.00s', 'timeBetweenRuns']].map(([k, t]) => <div key={k} style={{...txt(30, 700, C.text, true), opacity: S.on(k) ? S.ease(k, 8) : 0.15}}>{t}</div>)}
        </div>
      </In>
      <Code x={90} y={400} w={560} s={28} at="5.68s" lines={[{t: 'SchedulerAddTask(&eggTask);', at: '5.68s'}]} />
      <Illus x={90} y={490} t="for example" at="5.68s" />
      <Svg>
        <Wheel cx={WC[0]} cy={WC[1]} R={WR} step={step} counter={null} cars={cars} carS={1.1} />
        {hook < 1 && S.on('8.32s') ? (() => { const [x, y] = carPos(WC[0], WC[1], WR, 12, step, 4, 1.1); return <rect x={lerp(560, x - 35, hook)} y={lerp(560, y - 25, hook)} width={70} height={50} rx={10} fill="none" stroke={C.blue} strokeWidth={3} />; })() : null}
        <g opacity={S.ease('15.28s', 10)}><Nest x={1600} y={300} /><Led x={1720} y={290} lit={ledBlink} /></g>
        {S.on('32.80s') ? <Bell x={1640} y={560} ring={bell} /> : null}
      </Svg>
      <Illus x={WC[0] + 170} y={110} at="0.00s" />
      {/* what happens at the platform */}
      <Lb at="13.20s" x={WC[0] - 320} y={WC[1] + WR + 110} w={260} s={28} c={C.dim} right out="15.28s">not due: passed over</Lb>
      <Lb at="15.28s" x={WC[0] - 320} y={WC[1] + WR + 110} w={260} s={28} c={C.gold} right out="18.92s">due: callback runs</Lb>
      <Lb at="18.92s" x={WC[0] - 320} y={WC[1] + WR + 110} w={260} s={28} c={C.dim} right out="20.88s">disabled: skipped</Lb>
      <Lb at="17.68s" x={1590} y={360} s={26} c={C.red} wt={600} out="20.88s">blink</Lb>
      <Lb at="22.88s" x={160} y={850} s={32} c={C.text}>not interrupt-level: no real-time work</Lb>
      <Lb at="27.48s" x={160} y={900} s={32} c={C.text}>cooperative: give control back quickly</Lb>
      <Lb at="28.40s" x={820} y={900} s={32} c={C.gold}>… nothing will take it away</Lb>
      <Lb at="30.56s" x={WC[0] - 320} y={WC[1] + WR + 110} w={260} s={28} c={C.red} right out="35.36s">a slow task</Lb>
      {S.on('32.80s') && !S.on('35.36s') ? <div style={{position: 'absolute', left: 1700, top: 530, opacity: S.ease('32.80s', 10)}}><Verdict ok={false} s={30}>fox waits</Verdict></div> : null}
      <Lb at="36.92s" x={1250} y={880} s={30} c={C.dim} wt={700}>you're writing an operating system</Lb>
      <Lb at="39.20s" x={1250} y={925} s={30} c={C.dim} wt={700}>… consider using one</Lb>
    </>
  );
};
