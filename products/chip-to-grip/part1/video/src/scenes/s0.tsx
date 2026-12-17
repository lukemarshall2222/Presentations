// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg} from '../kit';
import {R, txt, lerp, clamp01, mix, Cap, Notes, Pill, ChipG, Arm, Washer, Dial, Tx} from '../motifs';

const bump = (S: any, k: string, dur = 14) => (S.on(k) ? Math.sin(Math.PI * clamp01(S.lin(k, dur))) : 0);

// ------------------------------------------------------------------ S0-1
export const F01: React.FC = () => {
  const S = useS();
  const CY = 640; // the three chips sit on this line
  const dimOthers = S.on('20.48s') ? 1 - 0.7 * S.lin('20.48s', 14) : 1;
  // the three service panels: screws back out on "Open" (one machine after another), panels swing down on "up"
  const screw = (i: number) => (S.on('5.36s', i * 8) ? S.ease('5.36s', 14, i * 8) : 0);
  const swing = S.on('6.24s') ? S.ease('6.24s', 16) : 0;
  const chipIn = S.on('7.44s') ? S.sp('7.44s') : 0;
  const pins = S.on('9.96s') ? S.ease('9.96s', 24) : 0;
  // the jobs: once on "over", again on "over," and together on the beat at "time."
  const act = bump(S, '13.88s', 16) + bump(S, '14.48s', 16) + bump(S, '15.92s', 16);
  const drum = (S.on('13.88s') ? 120 * S.ease('13.88s', 16) : 0) + (S.on('14.48s') ? 120 * S.ease('14.48s', 16) : 0) + (S.on('15.92s') ? 120 * S.ease('15.92s', 16) : 0);
  // the arm lifts off its line and swings
  const lift = S.on('22.72s') ? S.ease('22.72s', 16) : 0;
  const sw = S.on('22.72s') ? Math.sin(clamp01(S.lin('22.72s', 40)) * Math.PI * 2) : 0;
  const t1 = 72 + 22 * sw, t2 = -78 - 26 * act;
  const panel = (x: number, y: number, w: number, h: number, i: number) => {
    const th = swing * 125 * Math.PI / 180;
    const hh = h * Math.cos(th);
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={6} fill="#0f1115" stroke={rgba(R.paper, 0.5)} strokeWidth={2} />
        <rect x={x} y={hh >= 0 ? y + h - hh : y + h} width={w} height={Math.abs(hh)} rx={6} fill={mix('#2a2e36', '#20242b', swing)} stroke={R.paper} strokeWidth={3} />
        {[[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]].map(([sx, sy], k) => {
          const p = screw(i);
          const out = clamp01(p * 1.2);
          if (swing > 0.05) return null;
          return (
            <g key={k} opacity={1 - clamp01((p - 0.7) / 0.3)} transform={`translate(${sx + (sx < x + w / 2 ? -1 : 1) * 10 * out},${sy - 6 * out}) rotate(${p * 540})`}>
              <circle r={6} fill={R.paper} /><line x1={-4} y1={0} x2={4} y2={0} stroke="#1a1d22" strokeWidth={2} />
            </g>
          );
        })}
      </g>
    );
  };
  // the pacemaker can splits along its seam instead
  const pmLift = S.on('5.36s', 8) ? S.ease('5.36s', 14, 8) * 0.25 + swing * 0.75 : 0;
  return (
    <>
      <Notes items={[{t: 'illustration', at: '0.16s'}, {t: 'for example', at: '12.72s'}]} />
      <Svg>
        <g transform="translate(960,480) scale(1.2) translate(-960,-480)">
        {/* washing machine */}
        <g opacity={dimOthers * S.lin('0.16s', 12)}>
          <Washer x={270} y={330} drum={drum} />
          {panel(320, 612, 200, 66, 0)}
          {chipIn > 0 ? <ChipG x={420} y={CY + 5} w={70} h={42} pins={3} o={clamp01(chipIn * 1.5)} lit={S.on('8.72s') ? 0.6 : 0} /> : null}
          {pins > 0 ? <g stroke={R.decide} strokeWidth={3} fill="none" opacity={0.85}>
            <path d={`M420,622 L420,${lerp(622, 560, pins)}`} /><path d={`M455,640 L${lerp(455, 520, pins)},640 L${lerp(455, 520, pins)},${lerp(640, 400, pins)}`} />
          </g> : null}
        </g>
        {/* pacemaker: a sealed can with its lead */}
        <g opacity={dimOthers * S.lin('1.60s', 12)}>
          <rect x={850} y={560} width={220} height={130} rx={40} fill={rgba(R.paper, 0.08)} stroke={R.paper} strokeWidth={4} />
          <g transform={`translate(0,${-70 * pmLift}) rotate(${-8 * pmLift} 850 560)`}>
            <path d="M1010,486 C1030,400 1110,380 1120,320 C1128,276 1092,250 1070,270" fill="none" stroke={R.paper} strokeWidth={6} strokeLinecap="round" />
            <path d="M850,560 L850,530 Q850,486 894,486 L1026,486 Q1070,486 1070,530 L1070,560 Z" fill={mix('#2a2e36', rgba(R.paper, 0.08), 0)} stroke={R.paper} strokeWidth={4} />
          </g>
          {chipIn > 0 ? <ChipG x={960} y={CY} w={70} h={42} pins={3} o={clamp01(chipIn * 1.5)} lit={S.on('8.72s') ? 0.6 : 0} /> : null}
          {pins > 0 ? <path d={`M995,622 L1010,${lerp(622, 500, pins)}`} stroke={R.decide} strokeWidth={3} fill="none" /> : null}
          {/* a pulse spikes on the lead */}
          {act > 0.02 ? <path d={`M1130,330 l30,0 l10,${-50 * act} l12,${90 * act} l10,${-40 * act} l30,0`} fill="none" stroke={R.act} strokeWidth={5} strokeLinejoin="round" /> : null}
        </g>
        {/* robot arm on its factory line */}
        <g opacity={S.lin('4.00s', 12)}>
          <rect x={1330} y={700} width={340} height={22} rx={4} fill={rgba(R.slate, 0.3)} stroke={R.slate} strokeWidth={2} />
          {Array.from({length: 10}, (_, i) => <line key={i} x1={1340 + i * 32} y1={720} x2={1316 + i * 32} y2={702} stroke={rgba(R.gold, 0.6)} strokeWidth={6} />)}
        </g>
        <g opacity={S.lin('2.96s', 12)} transform={`translate(0,${-46 * lift})`}>
          <rect x={1390} y={560} width={220} height={138} rx={14} fill={rgba(R.paper, 0.08)} stroke={R.paper} strokeWidth={4} />
          {panel(1430, 600, 140, 74, 2)}
          {chipIn > 0 ? <ChipG x={1500} y={CY} w={70} h={42} pins={3} o={clamp01(chipIn * 1.5)} lit={S.on('8.72s') ? 0.6 : 0} /> : null}
          {pins > 0 ? <path d={`M1500,618 L1500,${lerp(618, 560, pins)}`} stroke={R.decide} strokeWidth={3} fill="none" /> : null}
          <Arm bx={1500} by={548} L1={190} L2={150} t1={t1} t2={t2} k={0.75} base={false} rings={1}
            tool={<g><line x1={0} y1={0} x2={26} y2={0} stroke={R.act} strokeWidth={6} /><line x1={26} y1={-12} x2={26} y2={12} stroke={R.act} strokeWidth={6} /></g>} />
          {act > 0.3 && !S.on('20.48s') ? <circle cx={armTip(t1, t2).x + 30} cy={armTip(t1, t2).y} r={10 + 8 * act} fill={rgba(R.gold, 0.8 * act)} /> : null}
        </g>
        {/* a dashed line joins the three chips */}
        {S.on('8.72s') ? <line x1={460} y1={CY} x2={lerp(460, 1460, S.ease('8.72s', 18))} y2={CY} stroke={R.decide} strokeWidth={4} strokeDasharray="12 10" opacity={dimOthers > 0.5 ? 0.85 : 0.3} /> : null}
        </g>
        {/* the shared beat line */}
        {S.on('13.88s') ? (
          <g opacity={S.lin('13.88s', 10) * (1 - S.lin('20.48s', 12))}>
            <line x1={300} y1={935} x2={1620} y2={935} stroke={R.dim} strokeWidth={3} />
            {Array.from({length: 12}, (_, i) => <line key={i} x1={360 + i * 110} y1={920} x2={360 + i * 110} y2={950} stroke={i === 8 && S.on('15.92s') ? C.green : R.dim} strokeWidth={i === 8 && S.on('15.92s') ? 6 : 3} />)}
            {S.on('15.92s') ? [R.paper, R.act, R.gold].map((c, i) => <circle key={i} cx={1240} cy={lerp(860, 912, S.ease('15.92s', 10))} r={11} fill={c} opacity={S.lin('15.92s', 4)} transform={`translate(${(i - 1) * 26},0)`} />) : null}
            <text x={300} y={990} fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>on time: every action on the beat</text>
          </g>
        ) : null}
      </Svg>
      {/* a small computer inside, then its name */}
      <Tx x={960} y={790} at="8.72s" out="18.92s" center s={34} w={700} c={R.decide}>a small computer inside</Tx>
      <Tx x={960} y={784} at="18.92s" center s={44} w={800} c={R.decide}>embedded system</Tx>
      <Pill x={312} y={852} at="12.72s" c={R.decide} s={30} o={dimOthers}>wash</Pill>
      <Pill x={960} y={852} at="12.72s" d={3} c={R.decide} s={30} o={dimOthers}>pace the heart</Pill>
      <Pill x={1608} y={852} at="12.72s" d={6} c={R.decide} s={30} o={S.on('22.72s') ? 1 - S.lin('22.72s', 10) : 1}>weld</Pill>
      <Cap at="23.36s" y={930} c={C.green} s={40}>a robot: an embedded system with a body that moves</Cap>
    </>
  );
};
const armTip = (t1: number, t2: number) => {
  const r = (d: number) => d * Math.PI / 180;
  const k = 0.75; void k;
  const jx = 1500 + 190 * Math.cos(r(t1)), jy = 548 - 190 * Math.sin(r(t1));
  return {x: jx + 150 * Math.cos(r(t1 + t2)), y: jy - 150 * Math.sin(r(t1 + t2))};
};

// ------------------------------------------------------------------ S0-2
export const F02: React.FC = () => {
  const S = useS();
  // the closing caption splits at "with", drifts apart, then slides into the display
  const split = S.on('1.68s') ? S.ease('1.68s', 18) : 0;
  const into = S.on('2.60s') ? S.ease('2.60s', 18) : 0;
  const titleO = S.on('2.60s') ? S.lin('2.60s', 12, 12) : 0;
  const panelO = S.lin('1.68s', 16);
  // the dial: off, then stops 1, 2, 3, and back to 1
  const stopAt = (k: string, from: number, to: number) => (S.on(k) ? lerp(from, to, S.sp(k, 0, {damping: 13, stiffness: 220, mass: 0.5})) : from);
  let stop = -1;
  stop = stopAt('3.44s', stop, 0);
  if (S.on('10.16s')) stop = stopAt('10.16s', 0, 1);
  if (S.on('15.60s')) stop = stopAt('15.60s', 1, 2);
  if (S.on('22.88s')) stop = stopAt('22.88s', 2, 0);
  const grp = S.on('15.60s') ? 2 : S.on('10.16s') ? 1 : S.on('3.44s') ? 0 : -1;
  const gO = (g: number) => (S.on('22.88s') ? 1 : grp === g ? 1 : 0.42);
  const unroll = (k: string) => (S.on(k) ? S.ease(k, 18) : 0);
  const Row: React.FC<{y: number; k: string; g: number; s?: number; w?: number; c?: string; children: React.ReactNode}> = ({y, k, g, s = 38, w = 600, c = C.text, children}) => {
    const p = unroll(k);
    if (p <= 0) return null;
    return (
      <div style={{position: 'absolute', left: 700, top: y, width: 1060, height: s * 1.4, overflow: 'hidden', opacity: gO(g)}}>
        <div style={{...txt(s, w, c), clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>{children}</div>
      </div>
    );
  };
  const num = (y: number, g: number, k: string) => S.on(k) ? (
    <div style={{position: 'absolute', left: 620, top: y, width: 52, height: 52, borderRadius: 26, background: grp === g || S.on('22.88s') ? R.decide : C.panel2, opacity: S.lin(k, 10), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, grp === g || S.on('22.88s') ? C.bg : C.text, true)}}>{g + 1}</div>
  ) : null;
  return (
    <>
      <Notes items={[{t: 'illustration', at: '3.44s'}]} />
      {/* the washing machine's front panel */}
      <div style={{position: 'absolute', left: 120, top: 170, width: 1680, height: 830, borderRadius: 34, border: `4px solid ${R.paper}`, background: rgba(R.paper, 0.05), opacity: panelO}} />
      <div style={{position: 'absolute', left: 180, top: 220, width: 1560, height: 250, borderRadius: 18, background: '#0b0d10', border: `3px solid ${rgba(R.paper, 0.7)}`, opacity: panelO}} />
      <div style={{position: 'absolute', left: 180, top: 250, width: 1560, textAlign: 'center', opacity: titleO, ...txt(104, 800, C.text)}}>Sense, Decide, Act</div>
      <div style={{position: 'absolute', left: 180, top: 392, width: 1560, textAlign: 'center', opacity: titleO, ...txt(38, 500, R.dim)}}>what embedded systems and robots are</div>
      {/* the two halves of the sentence */}
      {into < 1 ? (
        <>
          <div style={{position: 'absolute', left: lerp(lerp(250, 120, split), 520, into), top: lerp(930, 300, into), opacity: (1 - into) * 1, ...txt(40, 600, C.green), fontStyle: 'italic'}}>
            <span style={{opacity: 1 - split}}>a robot: </span>an embedded system
          </div>
          <div style={{position: 'absolute', left: lerp(lerp(880, 1060, split), 900, into), top: lerp(930, 300, into), opacity: (1 - into), ...txt(40, 600, C.green), fontStyle: 'italic'}}>with a body that moves</div>
        </>
      ) : null}
      <Svg>
        <Dial x={360} y={760} r={130} stop={stop} o={S.lin('2.60s', 14)} lit={grp >= 0 ? 0.5 : 0} />
      </Svg>
      {num(566, 0, '3.44s')}{num(756, 1, '10.16s')}{num(890, 2, '15.60s')}
      <Row y={560} k="3.44s" g={0} s={42} w={800}>what an embedded system is</Row>
      <Row y={618} k="6.72s" g={0} s={34} w={500} c={R.dim}>what's inside one</Row>
      <Row y={668} k="9.12s" g={0} s={34} w={500} c={R.dim}>how it differs from a laptop</Row>
      <Row y={750} k="10.16s" g={1} s={42} w={800}>what turns one into a robot</Row>
      <Row y={808} k="13.80s" g={1} s={34} w={500} c={R.dim}>a little history</Row>
      <Row y={884} k="16.96s" g={2} s={42} w={800}>the words for a robot's body</Row>
    </>
  );
};
void MONO;
