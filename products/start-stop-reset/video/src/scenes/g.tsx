// Chapter 6, close: 8-1 (the watch closes and runs; the mine pump, sketched; the title).
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx} from '../fx';
import {Watch, Lbl, clamp01, bell, smooth, mix} from '../watch';

const ROWS: [string, string, string, string][] = [
  ['recap', 'specs first', 'every part, its priority and what it touches', C.violet],
  ['r2', 'buttons', 'interrupt handlers with named sources, at interrupt priority', C.orange],
  ['r3', 'the catch', 'a suspension object: one waiter, no ceiling', C.teal],
  ['r4', 'the display', 'a protected object that owns its port, ceiling 31', C.teal],
  ['r5', 'the whole program', 'its flow on the main program, checked before any body', C.gold],
  ['r6', "what's left", 'timing races, which flow analysis can\'t see', C.red],
];

/** The mine pump: requirements only, sketched. */
const PB = {x: 1240, y: 360, w: 640, h: 480};
const Pump: React.FC = () => (
  <svg width={PB.w} height={PB.h}>
    {/* the shaft and the water */}
    <rect x={40} y={60} width={150} height={380} rx={10} fill="#1a1e26" stroke={C.slate} strokeWidth={4} />
    <rect x={44} y={300} width={142} height={136} fill={rgba(C.blue, 0.45)} />
    <text x={115} y={40} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={800} fill={C.text}>shaft</text>
    {/* the pump */}
    <circle cx={115} cy={400} r={30} fill="#2a2f39" stroke={C.teal} strokeWidth={5} />
    {[0, 1, 2, 3].map(i => <line key={i} x1={115} y1={400} x2={115 + 24 * Math.cos(i * Math.PI / 2 + 0.4)} y2={400 + 24 * Math.sin(i * Math.PI / 2 + 0.4)} stroke={C.teal} strokeWidth={5} />)}
    <path d="M 145 400 L 250 400 L 250 120" fill="none" stroke={C.teal} strokeWidth={8} />
    {/* water-level gauge */}
    <rect x={260} y={250} width={34} height={190} rx={6} fill="#1a1e26" stroke={C.blue} strokeWidth={4} />
    <rect x={264} y={330} width={26} height={106} fill={C.blue} />
    <text x={277} y={238} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.blue}>level</text>
    {/* methane sensor */}
    <rect x={330} y={110} width={110} height={70} rx={10} fill="#2a2f39" stroke={C.red} strokeWidth={4} />
    <text x={385} y={154} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.red}>CH4</text>
    {/* operator panel */}
    <rect x={470} y={100} width={140} height={120} rx={12} fill="#2a2f39" stroke={C.orange} strokeWidth={4} />
    <circle cx={510} cy={150} r={14} fill={C.green} /><circle cx={570} cy={150} r={14} fill={C.red} />
    <text x={540} y={200} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.orange}>operator</text>
    {/* the log */}
    <rect x={470} y={270} width={140} height={170} rx={10} fill="#f0ead6" />
    {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={488} y1={300 + i * 22} x2={592 - (i % 3) * 18} y2={300 + i * 22} stroke="#6b6250" strokeWidth={4} />)}
    <text x={540} y={466} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.dim}>log</text>
  </svg>
);

export const S0601: React.FC = () => {
  const S = useS();
  const close = smooth(S.lin('recap', 30, 20));
  const st = S.at('recap', 60);
  const press = [bell((S.f - st) / 14), 0, 0];
  const count = S.f < st + 8 ? 0 : Math.floor((S.f - st - 8) / 30) + 1;
  const pumpO = S.lin('pump', 16, 30);
  const dim = S.lin('title', 18);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.7 * dim, color: C.text}}>
        {ROWS.map(([k, h, t, c], i) => (
          <div key={k} style={{position: 'absolute', left: 100, top: 150 + i * 92, width: 1000, opacity: S.lin(k, 12), color: C.text}}>
            <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c}}>{h}</div>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, marginTop: 4}}>{t}</div>
          </div>
        ))}
        <Svg><Watch cx={mix(1440, 1060, pumpO)} cy={mix(560, 880, pumpO)} s={mix(0.62, 0.34, pumpO)} front={close} count={count} press={press} linkSS={1} linkR={1} /></Svg>
        {pumpO > 0.01 ? (
          <div style={{position: 'absolute', left: PB.x, top: PB.y, opacity: pumpO, color: C.text}}>
            <Fx x={0} y={0} w={PB.w} h={PB.h} effects={[linearProgressivePixelate({start: [0.42, 0.5], end: [1, 0.5], startBlockSize: 1, endBlockSize: 22})]}><Pump /></Fx>
          </div>
        ) : null}
        <Lbl at="pump" d={40} x={PB.x + 120} y={PB.y + PB.h + 16} c={C.dim} s={24}>a mine pump: requirements only</Lbl>
        <Lbl at="line" d={6} x={100} y={720} w={1050} c={C.text} s={28}>A promise, written down before it runs, of exactly what can affect what.</Lbl>
      </div>
      <In at="title" d={6} x={410} y={380} w={1100} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.94), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>Start, Stop, Reset</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>A stopwatch in RavenSPARK</T>
        </div>
      </In>
    </>
  );
};
