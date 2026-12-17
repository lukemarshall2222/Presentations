// Scenes for section 8: Interrupts off (S8-1, S8-2, S8-3)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Panel, Lamp, LeverKey, MasterKey, ChipG, Bx, PillAt, Pill, Mark, lerp, clamp01, txt, Tx, Draw, mix} from '../motifs';

// S8-1: the switchboard's master key muting every lamp; the hard-wired NMI line going through
export const F26: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 420, PW = 1000, PH = 430;
  const LAMPS = [260, 420, 580, 740];
  const off = S.ease('9.36s', 12);
  const one = S.ease('28.16s', 12);
  const keyOff = off * (1 - one);
  const lit = (i: number) => (i === 2 ? (1 - keyOff) * (one ? 0 : 1) : 1 - keyOff) * 0.7;
  // incoming pulses bounce off the board's edge
  const bounce = (k: string, y: number, d = 0) => {
    if (!S.on(k, d)) return null;
    const t = S.lin(k, 24, d);
    if (t >= 1) return null;
    const x = t < 0.5 ? lerp(-20, PX - 14, t * 2) : lerp(PX - 14, -20, (t - 0.5) * 2);
    return <circle cx={x} cy={y} r={13} fill={C.rose} stroke={C.text} strokeWidth={3} />;
  };
  const NMI = `M0,960 L1700,960 L1700,${480}`;
  const nmiP = S.lin('18.16s', 30);
  const nx = nmiP < 0.8 ? lerp(0, 1700, nmiP / 0.8) : 1700, ny = nmiP < 0.8 ? 960 : lerp(960, 480, (nmiP - 0.8) / 0.2);
  const cell = S.lin('24.96s', 20);
  return (
    <>
      <H color={C.rose} at="0.10s">The master switch</H>
      <In at="2.48s" x={100} y={250}><Pill c={C.blue} s={32} mono>__disable_irq();</Pill></In>
      <In at="4.32s" x={500} y={250}><Pill c={C.blue} s={32} mono>__enable_irq();</Pill></In>
      <PillAt at="6.24s" x={880} y={254} c={C.teal} s={28}>vendor's support code</PillAt>
      <Svg>
        {S.on('8.48s') ? <g opacity={S.ease('8.48s', 8)}><rect x={230} y={326} width={14} height={30} rx={4} fill={C.gold} /><rect x={620} y={326} width={14} height={30} rx={4} fill={C.gold} /></g> : null}
        {S.on('9.36s') ? (
          <g opacity={S.ease('9.36s', 10)}>
            <Panel x={PX} y={PY} w={PW} h={PH} />
            {LAMPS.map((x, i) => <g key={i}><Lamp x={x} y={PY + 110} r={30} lit={lit(i)} />{S.on('28.16s') ? <LeverKey x={x} y={PY + 250} down={i === 2 ? one : 0} o={S.ease('28.16s', 8)} /> : null}</g>)}
            <MasterKey x={940} y={PY + 200} off={keyOff} r={50} label={S.on('26.40s') ? 'all' : 'master key'} />
          </g>
        ) : null}
        {bounce('11.92s', 520)}{bounce('11.92s', 640, 8)}{bounce('11.92s', 760, 16)}
        {S.on('16.24s') ? <Draw d={NMI} p={S.ease('16.24s', 18)} c={C.rose} w={6} len={2400} /> : null}
        {nmiP > 0 && nmiP < 1 ? <circle cx={nx} cy={ny} r={14} fill={C.rose} stroke={C.text} strokeWidth={3} /> : null}
        {S.on('16.24s') ? <ChipG x={1700} y={420} s={1.2} /> : null}
        {/* the critical section */}
        {S.on('20.64s') ? <path d={`M1180,590 L1160,590 L1160,810 L1180,810`} fill="none" stroke={C.rose} strokeWidth={5} opacity={S.ease('20.64s', 10)} /> : null}
        {cell > 0 && cell < 1 ? <circle cx={1440} cy={lerp(520, 640, cell < 0.5 ? cell * 2 : 2 - cell * 2)} r={13} fill={C.rose} stroke={C.text} strokeWidth={3} /> : null}
      </Svg>
      <Lb at="8.48s" x={100} y={360} s={24} c={C.gold}>one instruction each</Lb>
      <Lb at="14.56s" x={1180} y={440} s={30} c={C.text}>preventing nesting: almost free</Lb>
      <Lb at="16.24s" x={40} y={900} s={30} c={C.rose}>NMI: goes straight through</Lb>
      <In at="20.64s" x={1180} y={590} w={500} h={220} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1), padding: '12px 18px'}}>
          <div style={{...txt(28, 700, C.blue)}}>main code</div>
          {S.on('22.72s') ? <div style={{marginTop: 30, marginLeft: 180, width: 120, height: 64, borderRadius: 10, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.3), ...txt(24, 700, C.text), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.ease('22.72s', 8)}}>shared</div> : null}
        </div>
      </In>
      <Lb at="20.64s" x={1180} y={820} s={30} c={C.rose}>critical section</Lb>
      <In at="30.92s" x={PX} y={PY + PH + 10} w={PW} from="fade"><div style={{...txt(28, 600, C.dim), whiteSpace: 'normal'}}>disabling just one: priority inversion, a trap of its own</div></In>
    </>
  );
};

// pseudo-code cards (Figtree on a grey card)
const PCard: React.FC<{x: number; y: number; w: number; lines: string[]; hl?: (i: number) => number; red?: number[]; s?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, lines, hl = () => 0, red = [], s = 30, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: rgba(C.slate, 0.12), border: `2px solid ${rgba(C.slate, 0.55)}`, padding: '14px 0'}}>
    {lines.map((l, i) => (
      <div key={i} style={{height: s * 1.65, display: 'flex', alignItems: 'center', paddingLeft: i ? 56 : 24, background: hl(i) ? rgba(C.gold, 0.16 * hl(i)) : undefined, borderLeft: `6px solid ${hl(i) ? rgba(C.gold, hl(i)) : 'transparent'}`, ...txt(s, i ? 600 : 800, red[i] ? mix(C.text, C.red, red[i]) : i ? C.text : C.dim)}}>{l}</div>
    ))}
    {children}
  </div>
);
const pY = (y: number, i: number, s = 30) => y + 14 + s * 1.65 * (i + 0.5);

/** The interrupts-enabled level trace: points [x, high?], drawn up to x = head. */
const Trace: React.FC<{pts: [number, boolean][]; head: number; hi: number; lo: number; red?: [number, number] | null; redP?: number; c?: string; o?: number}> = ({pts, head, hi, lo, red, redP = 0, c = C.gold, o = 1}) => {
  let d = '';
  let last = pts[0];
  d = `M${pts[0][0]},${pts[0][1] ? hi : lo}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, h] = pts[i];
    const px = Math.min(x, head);
    d += ` L${px},${last[1] ? hi : lo}`;
    if (x > head) break;
    d += ` L${x},${h ? hi : lo}`;
    last = pts[i];
  }
  return (
    <g opacity={o}>
      {red && redP > 0 ? <rect x={red[0]} y={hi - 10} width={red[1] - red[0]} height={lo - hi + 20} fill={rgba(C.red, 0.2 * redP)} /> : null}
      <path d={d} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};

// S8-2: the interrupts-enabled line as a level trace under the code, going high too early
const HH = ['HandyHelperFunction:', 'disable interrupts', 'do critical things', 'enable interrupts'];
const CF = ['CriticalFunction:', 'disable interrupts', 'call HandyHelperFunction', 'do supposedly critical things // unprotected!', 'enable interrupts'];
export const F27: React.FC = () => {
  const S = useS();
  const HX = 80, CX = 960, Y = 250;
  const HI = 660, LO = 760;
  // tracer: which card, which line
  const step = S.on('21.36s') ? 'c3' : S.on('20.28s') ? 'h3' : S.on('17.44s') ? 'h2' : S.on('14.60s') ? 'h1' : S.on('11.60s') ? 'c1' : '';
  const hlH = (i: number) => (step === 'h' + i ? 1 : 0);
  const hlC = (i: number) => (step === 'c' + i ? 1 : 0) || (i === 2 && (step === 'h1' || step === 'h2' || step === 'h3') ? 0.35 : 0);
  const redL = S.ease('24.20s', 10);
  const pts: [number, boolean][] = [[100, true], [300, false], [600, false], [850, false], [1100, true], [1300, true], [1820, true]];
  const head = S.on('21.36s') ? lerp(1100, 1820, S.ease('21.36s', 60)) : S.on('20.28s') ? 1100 : S.on('17.44s') ? 850 : S.on('15.84s') ? 600 : S.on('13.12s') ? 300 : S.on('11.60s') ? 300 - 1 : 100;
  const walk = S.ease('26.24s', 16);
  return (
    <>
      <H color={C.rose} at="0.10s">Critical code inside critical code</H>
      <In at="2.44s" x={HX} y={Y} w={760} from="fade"><PCard x={0} y={0} w={760} lines={HH} hl={hlH} /></In>
      <In at="7.68s" x={CX} y={Y} w={880} from="fade"><PCard x={0} y={0} w={880} lines={CF} hl={hlC} red={[0, 0, 0, redL, 0]} /></In>
      <Svg>
        {S.on('10.72s') ? <Arrow x1={CX + 20} y1={pY(Y, 2)} x2={HX + 760 + 6} y2={pY(Y, 0)} at="10.72s" color={C.teal} w={5} bend={40} /> : null}
        {S.on('11.60s') ? (
          <g opacity={S.ease('11.60s', 10)}>
            <line x1={100} y1={HI} x2={1820} y2={HI} stroke={rgba(C.dim, 0.25)} strokeWidth={2} strokeDasharray="6 8" />
            <line x1={100} y1={LO} x2={1820} y2={LO} stroke={rgba(C.dim, 0.25)} strokeWidth={2} strokeDasharray="6 8" />
            <Trace pts={pts} head={head} hi={HI} lo={LO} red={[1100, 1820]} redP={redL} />
          </g>
        ) : null}
        {walk > 0 ? <g opacity={walk}><Arrow x1={1500} y1={560} x2={1500} y2={HI - 8} at="26.24s" color={C.rose} w={6} /></g> : null}
      </Svg>
      <Lb at="11.60s" x={100} y={HI - 50} s={24} c={C.gold}>interrupts on</Lb>
      <Lb at="11.60s" x={100} y={LO + 10} s={24} c={C.gold}>off</Lb>
      {([['13.12s', 300, 'caller: disable'], ['15.84s', 600, 'helper: disable'], ['17.44s', 850, 'helper: critical'], ['20.28s', 1100, 'helper: enable'], ['24.20s', 1400, 'caller: critical things']] as const).map(([k, x, t]) => (
        <Lb key={t} at={k} x={x - 90} y={LO + 44} w={240} s={24} c={t === 'caller: critical things' ? C.red : C.dim} center>{t}</Lb>
      ))}
      <Lb at="26.24s" x={1530} y={560} s={26} c={C.rose}>an interrupt walks in</Lb>
      <div style={{position: 'absolute', left: 100, top: 900, display: 'flex', gap: 16}}>
        {([['28.96s', 'keep them short'], ['29.84s', "don't nest"], ['31.00s', 'name the functions that turn interrupts off']] as const).map(([k, t]) => S.on(k) ? <span key={k} style={{opacity: S.ease(k, 8)}}><Pill c={C.text} s={28}>{t}</Pill></span> : null)}
      </div>
    </>
  );
};

// S8-3: each disable keeping a miniature of the master key and setting the real one from it
const HH2 = ['HandyHelperFunction:', 'interrupt status = disable interrupts()', 'do critical things', 'enable interrupts(interrupt status)'];
const CF2 = ['CriticalFunction:', 'interrupt status = disable interrupts()', 'call HandyHelperFunction', 'do critical things', 'enable interrupts(interrupt status)'];
export const F28: React.FC = () => {
  const S = useS();
  const HX = 60, CX = 960, Y = 250, s = 27;
  const HI = 680, LO = 780;
  const fix = S.ease('2.24s', 14);
  const hlH = (i: number) => (i === 1 && S.on('5.12s') && !S.on('7.68s')) || (i === 3 && S.on('7.68s') && !S.on('8.72s')) ? 1 : (i === 1 && S.on('12.40s') && !S.on('17.36s')) || (i === 3 && S.on('17.36s') && !S.on('20.4s')) ? 1 : 0;
  const hlC = (i: number) => (i === 1 && S.on('5.12s') && !S.on('7.68s')) || (i === 4 && S.on('7.68s') && !S.on('8.72s')) ? 1 : (i === 1 && S.on('8.72s') && !S.on('12.40s')) || (i === 3 && S.on('20.4s') && !S.on('23.92s')) || (i === 4 && S.on('23.92s')) ? 1 : 0;
  // the real master key: on, turned off by the caller's disable, set from the miniatures
  const realOff = S.on('23.92s') ? 1 - S.ease('23.92s', 12) : S.on('8.72s') ? S.ease('8.72s', 10) : 0;
  const miniC = S.ease('8.72s', 10), miniH = S.ease('12.40s', 10);
  const pts: [number, boolean][] = [[120, true], [320, false], [620, false], [900, false], [1180, false], [1460, true], [1560, true]];
  const head = S.on('24.64s') ? lerp(1180, 1560, S.ease('24.64s', 20)) : S.on('22.72s') ? 1180 : S.on('20.40s') ? lerp(320, 1180, S.ease('20.40s', 50)) : 120;
  return (
    <>
      <H color={C.green} at="0.10s">Put back what you found</H>
      <In at="0.10s" x={HX} y={Y} w={860} from="fade">
        <PCard x={0} y={0} w={860} s={s} lines={fix > 0.5 ? HH2 : HH} hl={hlH}>
          {miniH > 0 ? <svg width={80} height={80} style={{position: 'absolute', right: -40, top: pY(0, 1, s) - 40, overflow: 'visible', opacity: miniH}}><MasterKey x={40} y={40} r={22} off={1} marks={false} /></svg> : null}
        </PCard>
      </In>
      <In at="0.10s" x={CX} y={Y} w={900} from="fade">
        <PCard x={0} y={0} w={900} s={s} lines={fix > 0.5 ? CF2 : CF} hl={hlC}>
          {miniC > 0 ? <svg width={80} height={80} style={{position: 'absolute', right: -40, top: pY(0, 1, s) - 40, overflow: 'visible', opacity: miniC}}><MasterKey x={40} y={40} r={22} off={0} marks={false} /></svg> : null}
        </PCard>
      </In>
      <Lb at="11.44s" x={CX + 900 - 100} y={pY(Y, 1, s) + 34} s={26} c={C.green} center w={120}>on</Lb>
      <Lb at="15.04s" x={HX + 860 - 100} y={pY(Y, 1, s) + 34} s={26} c={C.gold} center w={120}>off</Lb>
      <Svg>
        {S.on('8.72s') ? <g opacity={S.ease('8.72s', 10)}><MasterKey x={1720} y={760} r={50} off={realOff} label="the real switch" /></g> : null}
        {S.on('20.40s') ? (
          <g opacity={S.ease('20.40s', 10)}>
            <line x1={120} y1={HI} x2={1560} y2={HI} stroke={rgba(C.dim, 0.25)} strokeWidth={2} strokeDasharray="6 8" />
            <line x1={120} y1={LO} x2={1560} y2={LO} stroke={rgba(C.dim, 0.25)} strokeWidth={2} strokeDasharray="6 8" />
            <Trace pts={pts} head={head} hi={HI} lo={LO} />
          </g>
        ) : null}
      </Svg>
      <Lb at="17.36s" x={1150} y={600} w={320} s={26} c={C.gold} center out="20.40s">helper restores: off</Lb>
      <Lb at="18.96s" x={1150} y={640} w={320} s={26} c={C.dim} center out="20.40s">nothing changes</Lb>
      <Lb at="20.40s" x={120} y={HI - 46} s={24} c={C.gold}>interrupts on</Lb>
      <Lb at="20.40s" x={120} y={LO + 10} s={24} c={C.gold}>off</Lb>
      <Lb at="22.72s" x={760} y={LO + 10} s={26} c={C.text}>still protected</Lb>
      <In at="24.64s" x={1300} y={HI - 70} from="pop"><Mark ok s={32}>restores on</Mark></In>
      <Lb at="25.44s" x={120} y={860} s={40} c={C.green} wt={800}>put back what you found</Lb>
      <div style={{position: 'absolute', left: 120, top: 940, display: 'flex', gap: 14, alignItems: 'center'}}>
        {S.on('27.28s') ? <span style={{opacity: S.ease('27.28s', 8), ...txt(28, 700, C.dim)}}>no save and restore?</span> : null}
        {S.on('29.60s') ? <span style={{opacity: S.ease('29.60s', 8)}}><Pill c={C.dim} s={26}>don't nest</Pill></span> : null}
        {S.on('30.48s') ? <span style={{opacity: S.ease('30.48s', 8)}}><Pill c={C.dim} s={26}>name the functions that turn interrupts off</Pill></span> : null}
      </div>
    </>
  );
};
