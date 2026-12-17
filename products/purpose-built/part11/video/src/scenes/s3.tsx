// Scenes for section 3: When to use interrupts (S3-1, S3-2)
import React from 'react';
import {wave} from '@remotion/effects/wave';
import {C, MONO, rgba, useS, In, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Draw, ChipIc, Stopwatch, lerp, clamp01, mix, txt} from '../motifs';

// S3-1: a ring buffer filled from behind; a timeline that won't hold still
export const F09: React.FC = () => {
  const S = useS();
  const wake = S.ease('19.68s', 14);
  // ring buffer: 8 slots, turning from "background" to s2
  const RC = [430, 420], RR = 120;
  const turn = S.on('8.48s') ? Math.min(S.at('s2'), S.f) - S.at('8.48s') : 0;
  const rot = turn * 0.012;
  const filled = (i: number) => S.on('8.48s', i * 9) ? 1 : 0;
  const taken = (i: number) => S.on('10.48s', i * 9) ? 1 : 0;
  // overhead blocks: one per interrupt, faster after "adds"
  const nSlow = S.on('20.96s') ? Math.min(5, Math.floor((S.f - S.at('20.96s')) / 12) + 1) : 0;
  const nFast = S.on('22.84s') ? Math.min(9, Math.floor((S.f - S.at('22.84s')) / 4)) : 0;
  const nBlk = Math.min(14, nSlow + nFast);
  // determinism timeline, rippled by `wave` for ~2 s from "With"
  const WX = 1040, WY = 500, WW = 780, WH = 170;
  const wOn = S.on('29.84s') && !S.on('29.84s', 62);
  const wp = clamp01(S.lin('29.84s', 62));
  const amp = Math.max(0, 12 * Math.sin(Math.PI * wp));
  const yShift = S.on('29.84s') ? 46 * Math.sin(wp * Math.PI * 3) * (1 - wp) : 0;
  const broken = S.ease('32.88s', 14);
  const slivers = S.on('29.84s') ? clamp01(S.lin('29.84s', 10)) : 0;
  const race = S.ease('35.44s', 16);
  const port = S.ease('42.96s', 14);
  const frame = S.ease('44.48s', 20);
  return (
    <>
      {/* column heads */}
      <In at="1.92s" x={100} y={150} w={800}><div style={{display: 'flex', alignItems: 'center', gap: 14, ...txt(42, 800, C.text)}}><span style={{color: C.green}}>✓</span>reach for an interrupt</div></In>
      <In at="1.92s" d={4} x={1040} y={150} w={780}><div style={{display: 'flex', alignItems: 'center', gap: 14, ...txt(42, 800, mix(C.dim, C.text, wake))}}><span style={{color: C.red}}>✗</span>what it costs</div></In>
      <Svg>
        <line x1={960} y1={170} x2={960} y2={990} stroke={C.line} strokeWidth={3} opacity={S.ease('1.92s', 12)} />
        {/* the ring buffer */}
        {S.on('3.44s') ? (
          <g opacity={S.ease('3.44s', 12)}>
            {Array.from({length: 8}, (_, i) => {
              const a = rot + (i / 8) * 2 * Math.PI;
              const x = RC[0] + Math.cos(a) * RR, y = RC[1] + Math.sin(a) * RR;
              const has = filled(i) && !taken(i);
              return <rect key={i} x={x - 26} y={y - 26} width={52} height={52} rx={8} transform={`rotate(${(a * 180) / Math.PI} ${x} ${y})`} fill={has ? rgba(C.rose, 0.7) : rgba(C.slate, 0.12)} stroke={has ? C.rose : C.slate} strokeWidth={3} />;
            })}
          </g>
        ) : null}
        <Draw d={`M110,${RC[1]} L${RC[0] - RR - 40},${RC[1]}`} p={S.ease('5.92s', 14)} c={C.copper} w={7} len={300} />
        {S.on('10.48s') ? <g opacity={S.ease('10.48s', 10)}><circle cx={RC[0] + RR + 70} cy={RC[1]} r={24} fill={C.blue} /><path d={`M${RC[0] + RR + 36},${RC[1]} L${RC[0] + RR + 10},${RC[1]}`} stroke={C.blue} strokeWidth={5} /></g> : null}
        {/* react fast: a button and a rose stopwatch */}
        {S.on('13.92s') ? (
          <g opacity={S.ease('13.92s', 12)}>
            <rect x={150} y={630} width={80} height={44} rx={10} fill={mix(C.bg, C.slate, 0.25)} stroke={C.slate} strokeWidth={4} />
            <ellipse cx={190} cy={628} rx={24} ry={11} fill={C.rose} />
            <line x1={230} y1={652} x2={320} y2={652} stroke={C.copper} strokeWidth={5} />
            <Stopwatch x={360} y={650} c={C.rose} a={0.15} s={1.1} />
          </g>
        ) : null}
        {/* checking would steal time: a loop that keeps stopping to look */}
        {S.on('15.44s') ? (() => {
          const t = Math.max(0, S.f - S.at('15.44s'));
          const stop = Math.floor(t / 14) % 2 === 1;
          const a = (Math.floor(t / 28) * 0.25 + (stop ? 0 : (t % 14) / 14 * 0.25)) * 2 * Math.PI;
          return (
            <g opacity={S.ease('15.44s', 12)}>
              <circle cx={230} cy={830} r={56} fill="none" stroke={C.blue} strokeWidth={6} />
              <circle cx={230 + Math.sin(a) * 56} cy={830 - Math.cos(a) * 56} r={12} fill={C.blue} stroke={C.text} strokeWidth={2} />
              {stop ? <text x={230} y={842} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={32}>?</text> : null}
            </g>
          );
        })() : null}
        {/* overhead: rose blocks stacking */}
        {Array.from({length: nBlk}, (_, i) => <rect key={i} x={1070 + (i % 2) * 6} y={430 - i * 13} width={110} height={11} rx={3} fill={rgba(C.rose, 0.7)} stroke={C.rose} strokeWidth={1.5} />)}
      </Svg>
      <Lb at="3.44s" x={RC[0] + 180} y={RC[1] - 110} s={30} c={C.text}>buffer</Lb>
      <Lb at="5.92s" x={110} y={RC[1] - 56} s={26} c={C.copper} wt={600}>serial port</Lb>
      <Lb at="8.48s" x={110} y={RC[1] + 40} s={26} c={C.rose} wt={600}>interrupt fills it</Lb>
      <Lb at="10.48s" x={RC[0] + RR + 110} y={RC[1] - 18} s={26} c={C.blue} wt={600}>main loop reads</Lb>
      <Lb at="13.92s" x={430} y={630} s={30} c={C.text}>must react fast</Lb>
      <Lb at="15.44s" x={330} y={810} s={30} c={C.text}>checking would steal time</Lb>
      <Lb at="20.96s" x={1220} y={330} s={32} c={C.rose}>overhead</Lb>
      <Lb at="22.84s" x={1220} y={378} s={26} c={C.dim} wt={600}>it adds up</Lb>
      {/* determinism: the timeline layer */}
      {S.on('24.08s') ? (
        <Fx x={WX} y={WY} w={WW} h={WH} effects={wOn ? [wave({direction: 'horizontal', amplitude: amp, wavelength: 180, phase: S.f * 0.35})] : []}>
          <svg width={WW} height={WH} style={{position: 'absolute', left: 0, top: 0}}>
            {broken > 0 ? (
              [[20, 210], [250, 420], [460, 600], [640, 760]].map(([a, b], i) => <line key={i} x1={a} y1={90} x2={b} y2={90} stroke={C.blue} strokeWidth={8} strokeLinecap="round" />)
            ) : <line x1={20} y1={90} x2={20 + 740 * S.ease('24.08s', 16)} y2={90} stroke={C.blue} strokeWidth={8} strokeLinecap="round" />}
            {slivers > 0 ? [230, 440, 620].map((x, i) => <rect key={i} x={x - 8 * (broken > 0 ? 1.4 : 1)} y={66} width={16 * (broken > 0 ? 1.4 : 1)} height={48} rx={4} fill={C.rose} opacity={slivers} />) : null}
            {S.on('27.68s') ? <g opacity={S.ease('27.68s', 8)}><line x1={40} y1={70} x2={40} y2={110} stroke={C.text} strokeWidth={5} /><text x={40} y={150} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={34}>x</text></g> : null}
            {S.on('28.56s') ? <g opacity={S.ease('28.56s', 8)} transform={`translate(${yShift},0)`}><line x1={520} y1={70} x2={520} y2={110} stroke={C.gold} strokeWidth={5} /><text x={520} y={150} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={34}>{S.on('30.84s') ? 'y?' : 'y'}</text></g> : null}
          </svg>
        </Fx>
      ) : null}
      <Lb at="24.08s" x={WX + 20} y={WY - 20} s={30} c={C.text}>determinism</Lb>
      {/* races */}
      <Svg>
        <Arrow2 on={S.on('35.44s')} p={race} />
        {race > 0.95 ? <g><circle cx={1260} cy={800} r={36} fill={rgba(C.red, 0.25)} /><path d="M1260,770 L1268,792 L1290,792 L1272,806 L1280,828 L1260,814 L1240,828 L1248,806 L1230,792 L1252,792 Z" fill={C.red} /></g> : null}
        {/* less portable: a chip swap under a small code card */}
        {S.on('42.96s') ? (
          <g>
            <ChipIc x={1640} y={845} w={lerp(110, 150, port)} h={lerp(70, 54, port)} pins={lerp(4, 6, port) > 5 ? 6 : 4} c={port > 0.5 ? C.copper : C.slate} />
          </g>
        ) : null}
      </Svg>
      <In at="35.44s" x={1220} y={830} w={100}><div style={{textAlign: 'center', border: `3px solid ${C.text}`, borderRadius: 8, ...txt(26, 700, C.text, true), background: C.panel}}>v</div></In>
      <Lb at="35.44s" d={14} x={1080} y={900} s={30} c={C.red}>race</Lb>
      <In at="42.96s" x={1460} y={680} w={360}>
        <div style={{border: `2px solid ${C.line}`, borderLeft: `6px solid ${C.lilac}`, borderRadius: 10, background: '#0f1218', padding: '8px 12px'}}>
          {['TIM2->DIER |= 0x01;', 'NVIC->ISER[0] = …'].map((l, i) => <div key={i} style={txt(24, 600, mix(C.text, C.red, port), true)}>{l}</div>)}
        </div>
      </In>
      <Lb at="42.96s" d={8} x={1520} y={895} s={28} c={C.red}>less portable</Lb>
      {frame > 0 ? <div style={{position: 'absolute', left: 1010, top: 230, width: 840, height: 720, border: `3px solid ${rgba(C.red, 0.6)}`, borderRadius: 24, opacity: frame}} /> : null}
      <Lb at="44.48s" d={6} x={1040} y={962} s={28} c={C.red} wt={700}>the price of a background task you can't see</Lb>
    </>
  );
};
/** A blue arrow and a rose arrow reaching one variable box at the same instant. */
const Arrow2: React.FC<{on: boolean; p: number}> = ({on, p}) => {
  if (!on) return null;
  return (
    <g>
      <line x1={1080} y1={720} x2={lerp(1080, 1215, p)} y2={lerp(720, 840, p)} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
      <line x1={1400} y1={720} x2={lerp(1400, 1325, p)} y2={lerp(720, 840, p)} stroke={C.rose} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

// S3-2: the ride's "you must be this tall" board
export const F10: React.FC = () => {
  const S = useS();
  const PX = 960;
  const marks: [number, string, string][] = [[820, 'time-critical', '7.52s'], [660, 'expensive to check', '9.96s'], [500, 'a short background task that smooths things out', '13.12s']];
  const step = S.ease('21.04s', 16) * (1 - S.ease('27.36s', 16));
  return (
    <>
      {/* build-and-maintain bars */}
      <Svg>
        <rect x={100} y={150} width={980 * S.ease('1.60s', 22)} height={40} rx={20} fill={rgba(C.gold, 0.8)} />
        <rect x={100} y={206} width={560 * S.ease('1.60s', 22, 6)} height={40} rx={20} fill={rgba(C.gold, 0.45)} />
      </Svg>
      <Lb at="1.60s" d={10} x={1100} y={150} s={30} c={C.text}>build and maintain: interrupt</Lb>
      <Lb at="1.60s" d={14} x={680} y={208} s={30} c={C.dim}>another solution</Lb>
      {/* the height board */}
      <Svg>
        {S.on('5.52s') ? (
          <g opacity={S.ease('5.52s', 14)}>
            <rect x={PX - 14} y={380} width={28} height={600} rx={6} fill={mix(C.bg, C.slate, 0.35)} stroke={C.slate} strokeWidth={3} />
            <rect x={PX - 370} y={290} width={740} height={90} rx={14} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={4} />
            {marks.map(([y, , k], i) => {
              const lit = S.ease(k, 10);
              return <rect key={i} x={PX - 60} y={y - 10} width={120} height={20} rx={8} fill={mix('#2a2e37', C.rose, lit)} stroke={lit > 0.5 ? C.rose : C.line} strokeWidth={3} />;
            })}
            <text x={PX} y={345} textAnchor="middle" fill={C.gold} fontFamily="Figtree" fontWeight={800} fontSize={34}>to ride as an interrupt, reach one mark</text>
          </g>
        ) : null}
        {/* the feed timer's dial steps up to the post */}
        {S.on('21.04s') ? (
          <g transform={`translate(${lerp(560, PX - 140, step)},0)`} opacity={S.ease('21.04s', 8)}>
            <circle cx={0} cy={860} r={52} fill={rgba(C.gold, 0.1)} stroke={C.gold} strokeWidth={5} />
            <path d="M0,860 L0,817 A43,43 0 0 1 41,871 Z" fill={rgba(C.gold, 0.7)} />
            <text x={0} y={946} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={24}>feed timer</text>
          </g>
        ) : null}
      </Svg>
      <Illus x={PX + 390} y={300} at="5.52s" />
      {marks.map(([y, t, k], i) => <Lb key={i} at={k} x={PX + 90} y={y - 22} s={32} c={C.rose}>{t}</Lb>)}
      <Lb at="11.52s" x={PX + 90 + 300} y={660 - 22} s={32} c={C.rose}>… and rare</Lb>
      <Lb at="17.92s" x={PX + 90} y={930} s={28} c={C.dim} wt={600} it>none of these? try it without an interrupt first</Lb>
      {/* the feed timer against each mark */}
      <Lb at="23.56s" x={110} y={560} s={30} c={C.dim} wt={600}>not time-critical</Lb>
      <Lb at="24.84s" x={110} y={610} s={30} c={C.dim} wt={600}>cheap to check</Lb>
      <Lb at="26.32s" x={110} y={660} s={30} c={C.dim} wt={600}>runs on a schedule</Lb>
      <Lb at="27.36s" x={110} y={730} s={38} c={C.gold}>not this ride</Lb>
    </>
  );
};
