// Chapter 3, erroneous programs: 4-1 (two ringers, one counter), 4-2 (ringing before the frame is rigged),
// 4-3 (a bell never hung).
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {blur} from '@remotion/effects/blur';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg} from '../kit';
import {Fx} from '../fx';
import {Title, Src} from '../pat';
import {Tower, Counter, Cupboard, Ringer, Scaffold, BellG, R, FLOOR_Y, LINE, BRONZE, swingAt, mix, clamp01, COUNTERS, MONITOR, Small, Chip, Tick, Hook} from '../tower';

// ---------------------------------------------------------------- 4-1 · one counter, two ringers
export const S0301: React.FC = () => {
  const S = useS();
  const TX = 200, TY = 175, TS = 0.9;
  const g = (lx: number, ly: number) => [TX + lx * TS, TY + ly * TS] as const;
  const CX = 300, CY = 490; // the counter, local
  const fly = S.ease('both', 22, 10);
  const hit = S.on('broken');
  const shT = hit ? S.lin('broken', 46) : 0;
  const rebuilt = S.on('checks');
  const moveP = S.ease('checks', 30, 10);
  // the ringers: one on floor 0 (left), one on floor 2 (right), each reaching for the counter
  const [c1x, c1y] = g(CX, CY);
  const cnt = (val: string, col = BRONZE) => <svg width={110} height={110} viewBox="-55 -55 110 110"><Counter x={0} y={0} r={44} val={val} c={col} /></svg>;
  return (
    <>
      <Title at="counter">One counter, no lock</Title>
      <In at="counter" x={0} y={0} from="fade">
        <Tower x={TX} y={TY} s={TS} tick={S.f * 3} bells={[{x: 150, floor: 0, ringer: false}, {x: 410, floor: 2, ringer: false}]}>
          <Ringer x={170} floorY={FLOOR_Y[0]} reach={S.on('both') ? 100 : -14} reachY={S.on('both') ? 46 : -44} c={R.task} />
          <Ringer x={440} floorY={FLOOR_Y[2]} reach={S.on('both') ? -100 : -14} reachY={S.on('both') ? -178 : -44} c={R.task} />
          {rebuilt ? <Cupboard x={60} floorY={FLOOR_Y[0]} label="task 1's" c={C.green} o={S.lin('checks', 10)} /> : null}
          {rebuilt && S.on('checks', 30) ? (
            <g opacity={S.lin('checks', 10, 30)}>
              <path d="M 372 572 l 30 30 m 0 -30 l -30 30" stroke={C.red} strokeWidth={5} />
              <text x={362} y={594} textAnchor="end" fill={C.red} fontFamily={FONT} fontSize={24} fontWeight={800}>not yours</text>
            </g>
          ) : null}
        </Tower>
      </In>
      {/* the two values flying at the counter */}
      {S.on('both', 10) && !hit ? (
        <>
          <div style={{position: 'absolute', left: mix(g(260, 440)[0], c1x - 40, fly), top: mix(g(260, 440)[1], c1y - 40, fly), fontFamily: MONO, fontSize: 40, fontWeight: 800, color: R.task}}>3</div>
          <div style={{position: 'absolute', left: mix(g(350, 540)[0], c1x + 10, fly), top: mix(g(350, 540)[1], c1y - 10, fly), fontFamily: MONO, fontSize: 40, fontWeight: 800, color: R.task}}>7</div>
        </>
      ) : null}
      {/* the counter itself: shattered by the two writes, then rebuilt in task 1's cupboard */}
      {!rebuilt ? (
        hit && shT < 0.999 ? (
          <Fx x={c1x - 110} y={c1y - 110} w={220} h={220} effects={[shatter({time: shT * 0.9, pattern: 'glass', repetitions: 9, strength: 1.6, gravity: 0.4, viscosity: 0.5, rotationSpeed: 0.2, radius: 0.45, seed: 5} as any)]}>
            <div style={{position: 'absolute', left: 55, top: 55}}>{cnt('0')}</div>
          </Fx>
        ) : (
          <div style={{position: 'absolute', left: c1x - 55, top: c1y - 55, opacity: S.on('counter') ? S.lin('counter', 10) : 0}}>{cnt(hit ? '73' : '0', hit ? C.red : BRONZE)}</div>
        )
      ) : (
        <div style={{position: 'absolute', left: mix(c1x - 55, g(86, 393)[0] - 55, moveP), top: mix(c1y - 55, g(86, 393)[1] - 55, moveP), transform: `scale(${mix(1, 0.6, moveP)})`, opacity: S.lin('checks', 8)}}>{cnt('0', C.green)}</div>
      )}
      {/* text, right */}
      <In at="both" x={900} y={260} w={900} from="left">
        <T s={38} w={800}>two tasks, one plain counter, no lock</T>
        <T s={26} w={500} c={C.dim} style={{marginTop: 8}}>task 1 writes 3, task 2 writes 7, at the same moment <span style={{fontFamily: MONO, fontSize: 20}}>(for example)</span></T>
      </In>
      <In at="broken" d={40} x={900} y={420} w={900} from="left" out="checks">
        <T s={34} w={800} c={C.red}>neither wrote this</T>
        <T s={26} w={500} c={C.dim}>erroneous: the result can be anything</T>
      </In>
      <In at="checks" d={20} x={900} y={420} w={900} from="left">
        <T s={34} w={800} c={C.green}>unprotected data belongs to one task</T>
        <T s={26} w={500} c={C.dim} style={{marginTop: 6}}>no argument from timing: RavenSPARK checks it is never shared</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 4-2 · ringing before the frame is rigged
export const S0302: React.FC = () => {
  const S = useS();
  // the elaboration progress line: first pass on "rig"; on "ans" it restarts and stops halfway; on "policy" it finishes
  const P0 = 200, P1 = 1300;
  let p = S.on('rig') ? S.ease('rig', 70) : 0;
  if (S.on('ans')) p = 0.5 * S.ease('ans', 34);
  if (S.on('policy')) p = 0.5 + 0.5 * S.ease('policy', 50, 10);
  const px = mix(P0, P1, p);
  const monitorReady = px >= 740;
  const countersReady = px >= 1290;
  const reading = S.on('ans', 30);
  const frozen = S.on('policy');
  const sharp = S.on('policy', 64);
  const blurR = reading && !sharp ? 14 : 0;
  const swing = monitorReady && !frozen ? swingAt(S.f, 0, 16) : 0;
  return (
    <>
      <Title at="rig">Ringing before the frame is rigged</Title>
      {/* two packages as two scaffold sections, rigged left to right */}
      <In at="rig" x={0} y={0} from="fade">
        <svg width={1920} height={560} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <g>
            {monitorReady ? <rect x={200} y={200} width={520} height={250} rx={8} fill={rgba('#2a2f3a', 0.6)} stroke={LINE} strokeWidth={3} /> : <Scaffold x={200} y={200} w={520} h={250} />}
          </g>
          {countersReady ? <rect x={780} y={200} width={520} height={250} rx={8} fill={rgba('#2a2f3a', 0.6)} stroke={LINE} strokeWidth={3} /> : <Scaffold x={780} y={200} w={520} h={250} />}
          <text x={460} y={236} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={800}>Monitor</text>
          <text x={1040} y={236} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={800}>Counters</text>
          {/* Monitor's bell and ringer */}
          <g transform="translate(250 110) scale(0.62)"><BellG x={160} floor={0} swing={swing} c={R.task} /></g>
          {/* Counters' value */}
          <text x={1040} y={330} textAnchor="middle" fill={countersReady ? C.green : C.dim} fontFamily={MONO} fontSize={28} fontWeight={800}>{countersReady ? 'Count := 0' : 'Count  (not yet set)'}</text>
          {/* the progress line */}
          <line x1={P0} y1={482} x2={P1} y2={482} stroke={rgba(C.slate, 0.4)} strokeWidth={6} strokeLinecap="round" />
          <line x1={P0} y1={482} x2={px} y2={482} stroke={R.prio} strokeWidth={6} strokeLinecap="round" />
          <circle cx={px} cy={482} r={10} fill={R.prio} />
          <text x={P0} y={520} fill={R.prio} fontFamily={FONT} fontSize={22} fontWeight={700}>elaboration order →</text>
          {frozen && !sharp ? <text x={232} y={420} fill={R.prio} fontFamily={FONT} fontSize={24} fontWeight={800}>held</text> : null}
        </svg>
      </In>
      {/* the read: Count, out of focus until it has been set */}
      {reading ? (
        <div style={{position: 'absolute', left: 470, top: 300, opacity: S.lin('ans', 10, 30)}}>
          <Fx x={0} y={0} w={180} h={90} effects={blurR > 0.01 ? [blur({radius: blurR})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `3px solid ${sharp ? C.green : C.red}`, background: rgba(C.bg, 0.9), display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text}}>
              <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 800, color: sharp ? C.green : C.text}}>{sharp ? '0' : '81924'}</div>
            </div>
          </Fx>
          <div style={{position: 'absolute', left: -30, top: -34, fontFamily: MONO, fontSize: 20, color: C.dim, whiteSpace: 'nowrap'}}>Seen := Counters.Count</div>
        </div>
      ) : null}
      <In at="ans" d={44} x={420} y={398} from="left" out="policy"><T s={26} w={800} c={C.red}>read before it was set</T></In>
      {/* the for-example code */}
      <Src x={100} y={560} w={640} s={20} title="Monitor · for example" lines={MONITOR} at="code" />
      <Src x={800} y={560} w={600} s={20} title="Counters · for example" lines={COUNTERS} at="code" d={8} />
      <Ring x={1640} y={720} />
      {/* the pragma, corrected */}
      <In at="policy" d={6} x={1440} y={560} w={420} from="left">
        <Chip c={R.prio} mono s={18}>pragma Partition_Elaboration_Policy</Chip>
        <div style={{marginTop: 6}}><Chip c={R.prio} mono s={18}>(Sequential);</Chip></div>
        <T s={22} w={600} c={C.dim} style={{marginTop: 10}}>holds every task back until elaboration is done</T>
        <div style={{fontFamily: MONO, fontSize: 18, color: C.green, marginTop: 8}}>corrected · in Ada since 2005 (H.6)</div>
      </In>
      {/* RavenSPARK's own rules */}
      <In at="rules" x={1440} y={810} w={440} from="up">
        <T s={23} w={700} c={C.green}>a task initialises the unprotected data it uses</T>
        <T s={23} w={700} c={C.green} style={{marginTop: 8}}>protected data is initialised at its declaration</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 4-3 · a bell never hung
export const S0303: React.FC = () => {
  const S = useS();
  const TX = 300, TY = 130, TS = 0.95;
  const flowP = S.ease('flow', 50, 6);
  return (
    <>
      <Title at="hook">A bell never hung</Title>
      <In at="hook" x={0} y={0} from="fade">
        <Tower x={TX} y={TY} s={TS} tick={S.f * 3} hooks={[430]} bells={[130, 230, 330].map((x, i) => ({x, floor: i, swing: swingAt(S.f, i * 2, 7)}))}>
          {S.on('builds', 10) ? <BellG x={430} floor={1} dashed ringer={false} ropeO={0} c={C.red} o={S.lin('builds', 14, 10)} /> : null}
          {S.on('flow') ? (
            <g>
              <path d={`M -60 300 L ${mix(-60, 400, clamp01(flowP / 0.62))} 300`} stroke={R.ann} strokeWidth={5} strokeLinecap="round" />
              {flowP > 0.62 ? (
                <>
                  <path d="M 412 288 l 24 24 m 0 -24 l -24 24" stroke={C.red} strokeWidth={5} />
                  <path d={`M 450 300 L ${mix(450, 640, clamp01((flowP - 0.62) / 0.38))} 300`} stroke={rgba(R.ann, 0.4)} strokeWidth={5} strokeDasharray="10 9" />
                </>
              ) : null}
            </g>
          ) : null}
        </Tower>
      </In>
      <In at="hook" d={30} x={980} y={260} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, color: C.text}}><Tick size={58} /><T s={36} w={800} c={C.green}>builds</T></div>
        <T s={26} w={500} c={C.dim} style={{marginTop: 8}}>the package with the fourth task was never <span style={{fontFamily: MONO}}>with</span>ed</T>
      </In>
      <In at="builds" d={10} x={980} y={430} w={860} from="left">
        <T s={34} w={800} c={C.red}>legal, but not the program you meant</T>
        <T s={26} w={500} c={C.dim} style={{marginTop: 6}}>a different program, doing part of the job</T>
      </In>
      <In at="flow" d={30} x={980} y={600} w={860} from="left">
        <T s={32} w={800} c={R.ann}>the whole-program flow won't match</T>
        <T s={26} w={500} c={C.dim} style={{marginTop: 6}}>RavenSPARK checks how information flows through every task, against what the main program says it should be</T>
      </In>
    </>
  );
};
void FONT; void Hook; void Svg; void Cupboard; void clamp01;
