// Scenes for section 3: An IRQ happens (S3-1, S3-2, S3-3)
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, LoopRing, Isr, Bx, Panel, Lamp, Jack, Cord, LeverKey, ChipG, Chicken, Fox, Button, Dial, PillAt, Pill, lapAng, lerp, clamp01, txt, Tx, Draw} from '../motifs';

// S3-1: a round trip that comes back, and a return path that shatters
export const F06: React.FC = () => {
  const S = useS();
  const RX = 330, RY = 540, RR = 110;
  const ang = lapAng(S.f, S.at('3.52s'), 60);
  const UP = 'M400,460 C470,350 560,340 640,340 L1200,340';
  const OUT = 'M410,610 C470,720 540,740 620,740 L1200,740';
  const RET = 'M1200,810 L620,810';
  // the token's round trip on the upper path
  const go = S.lin('12.16s', 24), come = S.lin('14.64s', 24);
  const upT = come > 0 ? 1 - come : go;
  const upX = lerp(640, 1200, clamp01((upT - 0.15) / 0.85)), upY = upT < 0.15 ? lerp(460, 340, upT / 0.15) : 340;
  const fgo = S.lin('17.04s', 30, 20);
  const shOn = S.f >= S.at('26.72s') && S.f < S.at('28.64s');
  const shT = Math.max(0, (S.f - S.at('26.72s')) / 30);
  const retGone = S.on('26.72s');
  const loop = S.on('28.64s') ? 1 - S.lin('30.40s', 8) : 0;
  const reset = S.ease('30.40s', 12);
  const gauge = S.on('23.04s') ? lerp(-40, 30, S.ease('25.20s', 14)) : -40;
  const clockA = S.on('40.56s') ? (S.f - S.at('40.56s')) * 12 : 0;
  return (
    <>
      <H color={C.rose} at="0.10s">Two kinds of interrupt</H>
      <Svg>
        {S.on('3.52s') ? <LoopRing cx={RX} cy={RY} r={RR} s={0.75} ang={ang} o={S.ease('3.52s', 10)} /> : null}
        {S.on('3.52s') ? <Draw d={UP} p={S.ease('3.52s', 18)} c={rgba(C.rose, 0.7)} w={6} len={1200} /> : null}
        {S.on('3.52s') ? <Draw d={OUT} p={S.ease('3.52s', 18, 6)} c={rgba(C.slate, 0.5)} w={6} len={1200} dash={S.on('17.04s') ? undefined : '10 12'} /> : null}
        {S.on('17.04s') ? <Draw d={OUT} p={S.ease('17.04s', 16)} c={C.red} w={6} len={1200} /> : null}
        {go > 0 && come < 1 ? <circle cx={upX} cy={upY} r={14} fill={C.rose} stroke={C.text} strokeWidth={3} /> : null}
        {fgo > 0 && fgo < 1 ? <circle cx={lerp(620, 1200, fgo)} cy={740} r={14} fill={C.red} stroke={C.text} strokeWidth={3} /> : null}
        {/* the voltage gauge */}
        {S.on('23.04s') ? (
          <g opacity={S.ease('23.04s', 10)} transform="translate(1600,620)">
            <path d="M-60,0 A60,60 0 0 1 60,0" fill="none" stroke={C.slate} strokeWidth={5} />
            <line x1={-60} y1={-22} x2={60} y2={-22} stroke={C.red} strokeWidth={3} strokeDasharray="6 5" />
            <g transform={`rotate(${gauge})`}><line x1={0} y1={0} x2={0} y2={-54} stroke={C.gold} strokeWidth={5} strokeLinecap="round" /></g>
            <circle r={7} fill={C.gold} />
            <Tx x={0} y={36} s={22} c={C.dim} w={700}>supply voltage</Tx>
          </g>
        ) : null}
        {loop > 0 ? <g opacity={loop} transform={`translate(1530,775) rotate(${(S.f - S.at('28.64s')) * 14})`}><path d="M0,-30 A30,30 0 1 1 -28,10" fill="none" stroke={C.red} strokeWidth={6} /><polygon points="-36,4 -18,8 -30,22" fill={C.red} /></g> : null}
        {reset > 0 ? <g opacity={reset} transform="translate(1530,775)"><path d="M24,-18 A30,30 0 1 0 30,8" fill="none" stroke={C.red} strokeWidth={6} /><polygon points="16,-30 34,-14 14,-8" fill={C.red} /></g> : null}
        {S.on('40.56s') ? <g opacity={S.ease('40.56s', 8)} transform="translate(560,880)"><circle r={26} fill="none" stroke={C.gold} strokeWidth={4} /><line x1={0} y1={0} x2={18 * Math.sin(clockA * Math.PI / 180)} y2={-18 * Math.cos(clockA * Math.PI / 180)} stroke={C.gold} strokeWidth={4} strokeLinecap="round" /></g> : null}
      </Svg>
      {/* the return half of the lower path, on its own layer: it shatters on "never" */}
      {S.on('17.04s') && S.f < S.at('28.64s') ? (
        <Fx x={560} y={690} w={720} h={310} effects={shOn ? [shatter({time: Math.min(1.9, shT), pattern: 'glass', repetitions: 18, origin: [0.5, 0.39], center: [0.5, 0.39], radius: 0.5, depth: 0.08, strength: 3, gravity: 4, rotationSpeed: 0.4, seed: 7})] : []}>
          <svg width={720} height={310} style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M640,120 L70,120" stroke={C.red} strokeWidth={7} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - S.ease('17.04s', 16, 10))} strokeLinecap="round" fill="none" opacity={0.75} />
            <polygon points="50,120 74,106 74,134" fill={C.red} opacity={S.ease('17.04s', 8, 22)} />
            <text x={360} y={168} textAnchor="middle" fill={C.red} fontFamily="sans-serif" fontSize={24} fontWeight={700} opacity={S.ease('17.04s', 8, 22) * 0.9}>return</text>
          </svg>
        </Fx>
      ) : null}
      {(['7.84s', '8.96s', '10.24s'] as const).map((k, i) => <PillAt key={k} at={k} x={560 + i * 170} y={270} c={C.rose} s={26}>{['timer', 'input', 'communication'][i]}</PillAt>)}
      <In at="12.16s" x={1210} y={300} w={230} h={80} from="pop"><Isr x={0} y={0} w={230} h={80} t="ISR" s={32} style={{alignItems: 'center'}} /></In>
      <Lb at="14.64s" x={1470} y={318} s={32} c={C.rose}>task-like: comes back</Lb>
      <In at="17.04s" x={1210} y={700} w={260} h={150} from="pop"><Bx x={0} y={0} w={260} h={150} c={C.red} s={32}>{'fault'}</Bx></In>
      {(['18.60s', '19.64s', '21.12s', '23.04s'] as const).map((k, i) => <PillAt key={k} at={k} x={[520, 760, 1000, 1290][i]} y={620} c={C.red} s={26}>{['memory error', 'divide by zero', 'invalid instruction', 'brownout'][i]}</PillAt>)}
      <Lb at="25.20s" x={1680} y={560} s={26} c={C.red}>too low</Lb>
      <Lb at="28.64s" x={1580} y={755} s={30} c={C.red} out="30.40s">loops forever</Lb>
      <Lb at="30.40s" x={1580} y={755} s={30} c={C.red}>or resets</Lb>
      <Lb at="26.72s" x={680} y={860} s={30} c={C.red}>exception-like: never returns</Lb>
      <PillAt at="34.32s" x={150} y={330} c={C.blue} s={30}>you</PillAt>
      <In at="36.40s" x={150} y={840} w={360} h={80} from="up"><Bx x={0} y={0} w={360} h={80} c={C.slate} s={32}>startup code</Bx></In>
      <Lb at="38.96s" x={150} y={934} s={28} c={C.slate}>runs before <span style={{fontFamily: 'JetBrains Mono', color: C.blue}}>main</span></Lb>
      {(['41.84s', '42.20s', '42.56s'] as const).map((k, i) => (
        <In key={k} at={k} x={1230 + i * 200} y={876} w={180} h={60} from="down"><Bx x={0} y={0} w={180} h={60} c={C.slate} s={24} fill={0.2} tc={C.dim}>default</Bx></In>
      ))}
      <Lb at="43.60s" x={1230} y={950} s={28} c={C.slate}>default handlers</Lb>
    </>
  );
};

// S3-2: a line hard-wired past the keys; two lamps at once, the fox answered first; rotary priority dials
export const F07: React.FC = () => {
  const S = useS();
  const PX = 160, PY = 250, PW = 1000, PH = 520;
  const LX0 = [360, 610, 860];
  const LY = 360, KY = 560;
  const crit = S.ease('7.68s', 10) * (1 - S.ease('s2', 12));
  const nmiDim = S.ease('s2', 14);
  const both = S.on('24.64s') ? 1 : 0;
  const s4 = S.ease('s4', 12);
  const resort = S.ease('37.48s', 22);
  // the order after the re-sort: timer 3 first
  const LXs = [lerp(LX0[0], LX0[1], resort), lerp(LX0[1], LX0[2], resort), lerp(LX0[2], LX0[0], resort)];
  const LXn = s4 > 0 ? LXs : LX0;
  const ambient = [0.55, 0.55, 0.55].map(v => v * (1 - crit) * (S.on('s2') ? 0 : 1));
  const foxL = S.on('24.64s') ? 1 : 0;
  const feedL = S.on('24.64s') ? (S.on('27.04s') ? 0.35 + 0.35 * (Math.floor((S.f - S.at('27.04s')) / 8) % 2) : 1) : 0;
  const lampLit = (i: number) => s4 > 0 ? 0 : i === 0 ? Math.max(ambient[0], foxL) : i === 1 ? Math.max(ambient[1], feedL) : ambient[2];
  // the NMI pulse runs from 7.68 s until s2
  const NMI = 'M40,900 L1500,900 L1500,560';
  const pulseT = S.on('7.68s') && !S.on('s2') ? ((S.f - S.at('7.68s')) % 30) / 30 : -1;
  const px = pulseT < 0 ? 0 : pulseT < 0.85 ? lerp(40, 1500, pulseT / 0.85) : 1500;
  const py = pulseT < 0.85 ? 900 : lerp(900, 560, (pulseT - 0.85) / 0.15);
  const ranks = ['33.04s', '34.00s', '34.80s'];
  const dials = S.ease('35.72s', 12);
  const turn3 = S.ease('37.48s', 18);
  return (
    <>
      <H color={C.rose} at="0.10s">Can't be switched off; who goes first</H>
      <Svg>
        {S.on('1.60s') ? (
          <g opacity={S.ease('1.60s', 12)}>
            <Panel x={PX} y={PY} w={PW} h={PH} />
            {LX0.map((x, i) => <path key={'w' + i} d={`M${PX + PW},${300 + i * 40} L1430,${300 + i * 40} L1430,${450 + i * 20} L1450,${450 + i * 20}`} fill="none" stroke={rgba(C.copper, 0.7)} strokeWidth={4} />)}
            {LXn.map((x, i) => <Lamp key={i} x={x} y={LY} r={30} lit={lampLit(i)} />)}
            {LX0.map((x, i) => <Jack key={'j' + i} x={x} y={450} />)}
            {s4 < 1 ? LX0.map((x, i) => <LeverKey key={'k' + i} x={x} y={KY} down={crit} o={1 - s4} />) : null}
            <ChipG x={1500} y={500} s={1.2} />
          </g>
        ) : null}
        {/* the hard-wired NMI line */}
        {S.on('3.04s') ? <Draw d={NMI} p={S.ease('3.04s', 18)} c={mix2(nmiDim)} w={7} len={2000} o={1 - 0.75 * nmiDim} /> : null}
        {pulseT >= 0 ? <circle cx={px} cy={py} r={14} fill={C.rose} stroke={C.text} strokeWidth={3} /> : null}
        {S.on('11.76s') ? <g opacity={S.ease('11.76s', 10) * (1 - 0.75 * nmiDim)}><rect x={14} y={890} width={30} height={20} rx={3} fill={C.copper} /></g> : null}
        {/* the answering cord: fox line first */}
        {S.on('27.04s') ? <Cord x1={LX0[0]} y1={450} x2={1060} y2={680} p={S.ease('27.04s', 14) * (1 - s4)} sag={30} /> : null}
        {S.on('27.04s') && s4 < 1 ? <g opacity={1 - s4}><Jack x={1060} y={680} /></g> : null}
        {/* fox and chicken */}
        {S.on('20.64s') ? (
          <g opacity={S.ease('20.64s', 10) * (1 - s4)}>
            <Fox x={1780} y={770} s={0.95} />
            <Chicken x={1430} y={760} s={0.85} />
            <Button x={1540} y={800} s={0.8} />
          </g>
        ) : null}
        {/* engraved ranks, then dials */}
        {s4 > 0 ? LX0.map((x, i) => {
          const r = S.on(ranks[i]) ? S.ease(ranks[i], 8) : 0;
          const n = i === 2 && turn3 > 0.5 ? '1' : i < 2 && turn3 > 0.5 ? String(i + 2) : String(i + 1);
          return (
            <g key={'r' + i} opacity={s4}>
              {dials < 1 ? <g opacity={1 - dials}><rect x={x - 34} y={KY - 34} width={68} height={68} rx={10} fill={rgba(C.gold, 0.08 + 0.3 * r)} stroke={r > 0 ? C.gold : C.slate} strokeWidth={3} /><Tx x={x} y={KY + 14} s={38} c={r > 0 ? C.gold : C.dim} w={800} mono>{String(i + 1)}</Tx></g> : null}
              {dials > 0 ? <Dial x={LXs[i]} y={KY} r={42} turn={i === 2 ? 300 * turn3 : 0} n={n} o={dials} /> : null}
            </g>
          );
        }) : null}
      </Svg>
      <Lb at="4.88s" x={60} y={840} s={32} c={C.rose} out="s2">NMI: nonmaskable</Lb>
      <Lb at="9.68s" x={600} y={920} s={28} c={C.rose} out="s2">processor faults</Lb>
      <Lb at="11.76s" x={50} y={928} s={28} c={C.copper} out="s2">on button</Lb>
      <Lb at="7.68s" x={PX + 30} y={PY + PH - 70} s={28} c={C.dim} out="s2">critical code: every key down</Lb>
      <Lb at="16.80s" x={PX + 30} y={PY + PH - 70} s={28} c={C.dim} out="s4">priorities</Lb>
      <Lb at="20.64s" x={LX0[0] - 110} y={LY - 90} w={220} s={28} c={C.rose} center out="s4">fox button</Lb>
      <Lb at="21.72s" x={LX0[1] - 110} y={LY - 90} w={220} s={28} c={C.rose} center out="s4">feed timer</Lb>
      <Lb at="27.04s" x={LX0[1] - 110} y={KY + 50} w={220} s={28} c={C.dim} center out="s4" it>waits</Lb>
      <In at="27.68s" x={420} y={800} out="s4" from="fade"><Pill c={C.text} s={34}>predators beat lunch</Pill></In>
      {s4 > 0 ? ['timer 1', 'timer 2', 'timer 3'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: LXs[i] - 100, top: LY - 92, width: 200, textAlign: 'center', opacity: s4, ...txt(28, 700, C.rose)}}>{t}</div>
      )) : null}
      <Lb at="34.80s" x={PX + 30} y={PY + PH + 30} s={32} c={C.gold} out="35.72s">fixed by peripheral</Lb>
      <Lb at="37.48s" x={PX + 30} y={PY + PH + 30} s={32} c={C.text}>set per interrupt</Lb>
    </>
  );
};
const mix2 = (t: number) => (t > 0.5 ? C.slate : C.rose);

// S3-3: a handler's time bar split in two by a bar dropped on top
export const F08: React.FC = () => {
  const S = useS();
  const AX0 = 160, AX1 = 1760, AY = 800;
  const MAIN_Y = 740;
  const replay = S.ease('25.12s', 14);
  const a = 1 - replay;
  const FEED0 = 500, SPLIT = 820, FOXW = 260;
  const f1 = S.ease('4.84s', S.at('11.84s') - S.at('4.84s'));
  const drop = S.ease('11.84s', 10);
  const foxRun = S.ease('11.84s', S.at('13.60s') - S.at('11.84s'), 6);
  const f2 = S.ease('15.20s', 12);
  const ghost = S.ease('20.56s', 14) * (1 - S.ease('22.72s', 14));
  const r2Fox = S.ease('25.12s', 26, 30);
  const bar = (x: number, w: number, h: number, c: string, t: string, o = 1, fill = 0.28, dash = false) => w > 1 ? (
    <g opacity={o}>
      <rect x={x} y={AY - h} width={w} height={h} rx={8} fill={rgba(c, fill)} stroke={c} strokeWidth={4} strokeDasharray={dash ? '10 8' : undefined} />
      {w > 120 ? <text x={x + w / 2} y={AY - h + 36} textAnchor="middle" fill={C.text} fontFamily="sans-serif" fontSize={26} fontWeight={700}>{t}</text> : null}
    </g>
  ) : null;
  const feedW1 = (SPLIT - FEED0) * f1;
  return (
    <>
      <H color={C.rose} at="0.10s">Nested interrupts</H>
      <Svg>
        {S.on('0.48s') ? (
          <g opacity={S.ease('0.48s', 12)}>
            <rect x={AX0} y={MAIN_Y} width={AX1 - AX0} height={56} rx={8} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={3} />
            <Tx x={AX0 + 20} y={MAIN_Y + 38} s={26} c={C.blue} a="start">main loop</Tx>
            <line x1={AX0} y1={AY} x2={AX1} y2={AY} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
            <polygon points={`${AX1 + 20},${AY} ${AX1},${AY - 12} ${AX1},${AY + 12}`} fill={C.gold} />
            <Tx x={AX1} y={AY + 46} s={26} c={C.gold} a="end">time</Tx>
          </g>
        ) : null}
        <g opacity={a}>
          {/* the feed bar, waiting, then running */}
          {S.on('1.76s') && !S.on('4.84s') ? bar(FEED0, SPLIT - FEED0, 120, C.rose, 'feed handler', S.ease('1.76s', 10) * 0.7, 0.08, true) : null}
          {S.on('4.84s') ? bar(FEED0, feedW1, 120, C.rose, 'feed handler') : null}
          {/* the fox bar: waiting above, then dropped */}
          {S.on('7.20s') ? bar(SPLIT, FOXW * (drop > 0 ? foxRun : 1), 220, C.rose, 'fox handler', S.ease('7.20s', 10) * (drop > 0 ? 1 : 0.6), drop > 0 ? 0.4 : 0.1, drop <= 0) : null}
          {S.on('7.20s') && drop <= 0 ? null : null}
          {/* the unfinished half, shoved right */}
          {S.on('11.84s') ? bar(SPLIT + FOXW * drop, (1 - f2) * 0 + 220 * f2, 120, C.rose, 'feed, cont.', 1) : null}
          {S.on('11.84s') && f2 < 1 ? <rect x={SPLIT + FOXW * drop} y={AY - 120} width={220} height={120} rx={8} fill="none" stroke={rgba(C.rose, 0.6)} strokeWidth={3} strokeDasharray="8 8" /> : null}
          {/* ghosts: more bars stacked on top */}
          {ghost > 0 ? <>{bar(SPLIT + 40, 160, 320, C.rose, '', ghost * 0.8, 0.06, true)}{bar(SPLIT + 70, 90, 420, C.rose, '', ghost * 0.8, 0.06, true)}</> : null}
        </g>
        {/* the custom: the fox waits, then slides in after */}
        {replay > 0 ? (
          <g opacity={replay}>
            {bar(FEED0, SPLIT - FEED0 + 220, 120, C.rose, 'feed handler')}
            {bar(lerp(1400, SPLIT + 220, r2Fox), FOXW, 220, C.rose, 'fox handler', 1, r2Fox > 0.99 ? 0.4 : 0.1, r2Fox < 0.99)}
            {S.on('26.88s') ? <path d={`M${FEED0},${AY - 150} L${FEED0},${AY - 170} L${SPLIT + 220},${AY - 170} L${SPLIT + 220},${AY - 150}`} fill="none" stroke={C.rose} strokeWidth={5} opacity={S.ease('26.88s', 10)} /> : null}
          </g>
        ) : null}
      </Svg>
      {/* the fox bar waits above before it drops */}
      {S.on('7.20s') && !S.on('11.84s') ? <div style={{position: 'absolute', left: SPLIT, top: 330, opacity: S.ease('7.20s', 10), ...txt(28, 700, C.rose)}}>higher priority ↓</div> : null}
      <Lb at="13.60s" x={SPLIT + 10} y={AY - 300} s={28} c={C.rose} out="17.28s">runs to the end</Lb>
      <Lb at="17.28s" x={AX0} y={860} s={40} c={C.rose} wt={800} out="25.12s">nested interrupts</Lb>
      <Lb at="20.56s" x={1180} y={420} s={30} c={C.dim} out="22.72s">more complexity than you need</Lb>
      {ghost > 0 ? <Illus x={1180} y={470} t="sketch" /> : null}
      <Lb at="26.88s" x={FEED0} y={AY - 230} s={28} c={C.rose}>other interrupts off</Lb>
      <Lb at="27.92s" x={AX0} y={870} s={34} c={C.text} wt={700}>customary: other interrupts off while a handler runs</Lb>
    </>
  );
};
