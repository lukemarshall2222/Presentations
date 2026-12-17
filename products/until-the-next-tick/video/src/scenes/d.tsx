// Chapters 4–5: 6-1 (noise before the first write; pause on LocalState), 7-1 (notch to notch: the periodic task).
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, geo} from '../pat';
import {Defs, Ring, Planet, notchAngle, orb, Lbl, TT_TYPE, TT_BODY, PERIODIC, BRASS, clamp01, mix, bell} from '../orrery';

// ---------------------------------------------------------------- 6-1 · noise before the first write
export const S0401: React.FC = () => {
  const S = useS();
  const pic = 1 - S.lin('code', 14);
  const BX = 240, BY = 280, BW = 380, BH = 220;
  const noiseO = S.on('early') ? S.lin('early', 14) * (1 - S.lin('rule', 18)) : 0;
  const bar = S.on('early') ? clamp01(S.lin('early', 150)) : 0;   // package start-up, filling slowly
  const zero = S.on('rule') ? S.ease('rule', 14, 30) : 0;
  const OX = 1150, OY = 390;
  const startLap = S.on('rule', 50) ? S.f - S.at('rule', 50) : 0;
  const pa = S.on('rule', 50) ? notchAngle(startLap, 16, 8, 0.4, Math.PI) : Math.PI;
  const [plx, ply] = orb(OX, OY, 150, pa);
  const boxBody = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#1b1f27'}} />
  );
  const G = geo(22, true);
  return (
    <>
      <Title at="box">State that's yours alone</Title>
      {pic > 0.01 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: pic}}>
          {/* the slate LocalState box */}
          <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, borderRadius: 16, border: `3px solid ${C.slate}`, overflow: 'hidden', color: C.text}}>
            {noiseO > 0.01 ? (
              <Fx w={BW} h={BH} style={{opacity: 0.5 * noiseO}} effects={[fractalNoise({fractalType: 'turbulent-smooth', scale: 40, complexity: 5, evolution: S.f * 5, contrast: 1.6, brightness: 0.05, amount: 1, seed: 7})]}>{boxBody}</Fx>
            ) : boxBody}
            {zero > 0.01 ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 96, fontWeight: 800, color: C.green, opacity: zero, transform: `scale(${mix(1.4, 1, zero)})`}}>0</div> : null}
          </div>
          <div style={{position: 'absolute', left: BX, top: BY - 44, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.slate}}>LocalState</div>
          <div style={{position: 'absolute', left: BX, top: BY + BH + 10, fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>unprotected</div>
          {noiseO > 0.05 ? <div style={{position: 'absolute', left: BX + BW + 20, top: BY + 20, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: noiseO}}>whatever was there</div> : null}
          {/* a task, on its arm */}
          <Svg>
            <Defs />
            <Ring cx={OX} cy={OY} r={150} n={8} />
            <circle cx={OX} cy={OY} r={16} fill="url(#sunG)" />
            <Planet cx={OX} cy={OY} r={150} a={pa} size={22} />
            {S.on('early') && !S.on('rule') ? <path d={`M${plx - 18},${ply} Q ${(plx + BX + BW) / 2},${BY - 40} ${BX + BW - 30},${BY + 40}`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="8 8" opacity={S.lin('early', 12, 20)} /> : null}
            {S.on('rule') ? <line x1={plx - 18} y1={ply} x2={BX + BW + 4} y2={BY + BH / 2} stroke={C.green} strokeWidth={4} opacity={S.lin('rule', 12, 20) * (1 - S.lin('rule', 14, 60))} /> : null}
          </Svg>
          <Lbl at="early" d={30} x={BX + BW + 20} y={BY + 140} c={C.red} s={26} out="rule">read too early</Lbl>
          <Lbl at="box" d={10} x={OX - 60} y={OY + 90} c={C.blue} s={24}>a task</Lbl>
          {/* package start-up along the bottom */}
          {S.on('early') ? (
            <div style={{position: 'absolute', left: 240, top: 640, width: 900, color: C.text}}>
              <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, marginBottom: 8}}>package start-up (elaboration)</div>
              <div style={{width: 900, height: 26, borderRadius: 13, background: rgba('#ffffff', 0.08), overflow: 'hidden'}}>
                <div style={{width: `${bar * 100}%`, height: '100%', background: rgba(C.slate, 0.7)}} />
              </div>
            </div>
          ) : null}
          <Lbl at="rule" d={40} x={240} y={720} w={1100} c={C.green} s={28}>a task may use unprotected state only if it alone sets it up</Lbl>
          <Lbl at="rule" d={70} x={240} y={764} w={1100} c={C.dim} s={24}>no importing it, and no initialising it anywhere else</Lbl>
        </div>
      ) : null}
      {/* the pause beat: the real TT, declaration and body */}
      <Src x={100} y={190} w={1040} s={22} title="package P" lines={TT_TYPE} at="code"
        hl={[{at: 'q', a: 4, b: 5, c: C.violet}]} />
      <Src x={100} y={560} w={1240} s={22} title="package body P" lines={TT_BODY} at="code" d={10}
        hl={[{at: 'q', a: 6, b: 6, c: C.violet, until: 'ans'}, {at: 'ans', a: 3, b: 6, c: C.green}]}>
        {S.on('ans') ? (
          <svg width={60} height={260} style={{position: 'absolute', left: 4, top: G.th + G.pt + 2 * G.lh}}>
            <path d={`M44 ${3.5 * G.lh} C 6 ${3.5 * G.lh}, 6 ${0.5 * G.lh}, 40 ${0.5 * G.lh}`} fill="none" stroke={C.green} strokeWidth={4} strokeLinecap="round" opacity={S.lin('ans', 12, 30)} />
            <polygon points={`40,${0.5 * G.lh - 7} 52,${0.5 * G.lh} 40,${0.5 * G.lh + 7}`} fill={C.green} opacity={S.lin('ans', 12, 36)} />
          </svg>
        ) : null}
      </Src>
      <In at="q" x={1240} y={200} w={600} from="up" out="ans">
        <T s={34} w={700} lh={1.3}>Reads LocalState every lap, yet derives it from nothing. Is the annotation right?</T>
      </In>
      <Countdown x={1520} y={460} r={64} />
      <In at="ans" x={1240} y={200} w={600} from="up">
        <T s={34} w={800} c={C.green} lh={1.3}>It is.</T>
        <T s={28} w={600} lh={1.35} style={{marginTop: 12}}>Zero is written before the loop, so every value read was made inside the task.</T>
        <T s={28} w={600} c={C.dim} lh={1.35} style={{marginTop: 12}}>Nothing else initialises it: no start-up race.</T>
      </In>
      <Lbl at="ans" d={40} x={1380} y={760} c={C.green} s={24}>every value made here</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 7-1 · notch to notch
const PX = 1390, PY = 430, PR = 320, PN = 8;
export const S0501: React.FC = () => {
  const S = useS();
  const notchA = (i: number) => Math.PI / 2 + (i * 2 * Math.PI) / PN;   // notch 0 at the front
  const move = S.ease('add', 26, 4);
  const a = S.on('add') ? mix(notchA(0), notchA(1), move) : notchA(0);
  const flash = S.on('work') ? bell(S.lin('work', 30)) : 0;
  const arcP = S.ease('add', 22);
  const arc = (a0: number, a1: number, p: number, r: number) => {
    const pts: string[] = [];
    for (let k = 0; k <= 40 * p; k++) { const aa = a0 + (a1 - a0) * (k / 40); const [x, y] = orb(PX, PY, r, aa); pts.push(`${x.toFixed(1)},${y.toFixed(1)}`); }
    return pts.join(' ');
  };
  const late = 0.18;   // where the work finished, a little past the notch
  return (
    <>
      <Title at="code">The periodic task</Title>
      <Src x={100} y={190} w={880} s={24} title="periodic task · template" lines={PERIODIC} at="code"
        hl={[{at: 'loop', a: 9, b: 9, c: C.blue, until: 'work'}, {at: 'work', a: 10, b: 10, c: C.gold, until: 'add'}, {at: 'add', a: 11, b: 11, c: C.gold, until: 'clean'}]} />
      <Svg>
        <Defs />
        <Ring cx={PX} cy={PY} r={PR} n={PN} a0={Math.PI / 2} />
        {['T_Start', '+50 ms', '+100 ms', '+150 ms'].map((t, i) => { const aa = notchA(i); const [x, y] = orb(PX, PY, PR, aa); const front = Math.sin(aa) > 0.2; return <text key={t} x={x + Math.cos(aa) * 40} y={front ? y + 62 : y - 26} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={700} fill={C.dim}>{t}</text>; })}
        <circle cx={PX} cy={PY} r={22} fill="url(#sunG)" />
        {S.on('add') ? <polyline points={arc(notchA(0), notchA(1), arcP, PR + 22)} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" /> : null}
        {S.on('notnow') ? (
          <g opacity={S.lin('notnow', 12)}>
            <polyline points={arc(notchA(1) + late, notchA(2) + late, 1, PR - 30)} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="10 8" />
            {(() => { const [x, y] = orb(PX, PY, PR - 30, (notchA(1) + notchA(2)) / 2 + late); return <line x1={x - 26} y1={y - 18} x2={x + 26} y2={y + 18} stroke={C.red} strokeWidth={5} />; })()}
          </g>
        ) : null}
        <Planet cx={PX} cy={PY} r={PR} a={a} size={28} flash={flash} />
      </Svg>
      <Lbl at="loop" x={PX - 300} y={PY + PR * 0.36 + 110} w={600} c={C.blue} s={26} center out="work">rests at the notch: delay until Release_Time</Lbl>
      <Lbl at="work" d={10} x={PX - 300} y={PY + PR * 0.36 + 110} w={600} c={C.gold} s={26} center out="add">Do_Periodic_Work</Lbl>
      <Lbl at="add" d={10} x={PX - 300} y={PY + PR * 0.36 + 110} w={600} c={C.gold} s={26} center>exactly one period, from the previous release time</Lbl>
      <Lbl at="notnow" d={8} x={PX - 300} y={PY + PR * 0.36 + 152} w={600} c={C.red} s={26} center>not from now</Lbl>
      {/* the task type's annotation stays clean */}
      <In at="clean" x={1060} y={800} from="up">
        <div style={{width: 760, padding: '14px 20px', boxSizing: 'border-box', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.violet, fontWeight: 700}}>--# global ...;</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.violet, fontWeight: 700, opacity: 1 - S.lin('clean', 24, 30), textDecoration: S.on('clean', 20) ? 'line-through' : undefined}}>--#        in Ada.Real_Time.ClockTime;</div>
          <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim, marginTop: 6}}>needed only if the first release came from the clock</div>
        </div>
      </In>
      <Lbl at="clean" d={40} x={100} y={880} w={880} c={C.dim} s={20}>template comment corrected: Ada.Real_Time.ClockTime</Lbl>
      <Cap at="clean" d={10} y={960} s={28} c={C.text}>Start from a shared start time, and no clock in its globals.</Cap>
    </>
  );
};
void BRASS; void Cap;
