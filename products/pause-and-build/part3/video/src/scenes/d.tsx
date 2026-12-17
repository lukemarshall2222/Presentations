// Chapters 3–4: Toolkit C (the display), Problem 3 (the same program with a display), outro.
import React from 'react';
import {interpolate} from 'remotion';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, rgba, useS, CL} from '../kit';
import {QScene, QStrip, Answer, Takeaway, Toolkit, Rows, Lab, Mono, Illus, Fx, ez, lerp, clamp01} from '../series';
import {Train, TCar, Gantry, AddrLabel, LabelMaker, BufferStop, Track, carX, CW, CH, TY, PC, ARM_X} from '../motifs';
import {ADDR, DISPLAY} from '../model.mjs';
import {ProgBlock} from './b';
import {m} from './a';

const cxm = (i: number) => carX(i) + CW / 2;
const pulse = (S: ReturnType<typeof useS>, k: string, d = 0, len = 24) => S.on(k, d) ? interpolate(S.f, [S.at(k, d), S.at(k, d + 6), S.at(k, d + len)], [0, 1, 0], CL) : 0;
/** A roof slot that holds the saved display entry. */
const RoofSlot: React.FC<{v?: string; o?: number; fs?: number}> = ({v, o = 1, fs = 26}) => (
  <div style={{position: 'absolute', left: 105 - fs * 2.2, top: -14 - fs * 1.7, width: fs * 4.4, height: fs * 1.7, boxSizing: 'border-box', borderRadius: 8, border: `2.5px dashed ${C.amber}`, background: rgba('#000000', 0.3), opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: fs, fontWeight: 700, color: C.amber}}>{v ?? ''}</div>
);
const Chip: React.FC<{x: number; y: number; t: string; o?: number; fs?: number}> = ({x, y, t, o = 1, fs = 26}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x - fs * 1.7, top: y - fs * 0.8, width: fs * 3.4, height: fs * 1.6, borderRadius: 8, border: `2.5px dashed ${C.amber}`, background: rgba(C.amber, 0.15), opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: fs, fontWeight: 700, color: C.amber}}>{t}</div>
);

// ================================================================ S0301 Toolkit C: the display — a signal gantry
export const S0301: React.FC = () => {
  const S = useS();
  const OX = 860, OY = 200, SC = 0.72;
  const sx = (x: number) => OX + SC * x, sy = (y: number) => OY + SC * y;
  const gP = S.on('kit') ? ez(S, 'kit', 24, 8) : 0;
  const trainP = S.on('point') ? ez(S, 'point', 16) : 0;
  const swing = [0, 1, 2, 3].map(i => (S.on('point') ? ez(S, 'point', 18, 10 + i * 10) : 0));
  const demoIn = S.on('save') ? ez(S, 'save', 18) : 0;
  const dropP = S.on('save') ? ez(S, 'save', 20, 20) : 0;
  const leave = S.on('restore') ? ez(S, 'restore', 26, 14) : 0;
  const riseP = S.on('restore') ? ez(S, 'restore', 18) : 0;
  const needle2 = S.on('restore') ? lerp(cxm(4), cxm(1), ez(S, 'restore', 16, 16)) : lerp(cxm(1), cxm(4), dropP);
  // the afterimage chip: from P1's roof up to the new car's roof slot, and back
  const chipX = lerp(lerp(cxm(1), cxm(4), dropP), cxm(1), riseP), chipY = lerp(lerp(TY - 30, TY - 36, dropP), 370, riseP);
  const chipO = S.on('save', 20) ? (riseP > 0.95 ? 1 - S.lin('restore', 8, 18) : 1) : 0;
  const glow = (k: number) => pulse(S, 'ctl', (k - 1) * 8, 22);
  const cars: TCar[] = [{id: 'M1', bare: true}, {id: 'P1', bare: true}, {id: 'Q1', bare: true}, {id: 'R1', bare: true}, ...(demoIn > 0 && leave < 1 ? [{id: 'P', label: 'demo', bare: true, o: demoIn * (1 - leave), dy: (1 - demoIn) * -110, dx: leave * 500, roof: <RoofSlot fs={34} v={dropP > 0.95 && riseP < 0.05 ? 'P1' : ''} />} as TCar] : [])];
  return (
    <>
      <Toolkit title="the display" w={740} s={26} rows={[
        {at: 'entries', k: <>A display is a global array {m('d[1..4]')},</>, t: <>one entry per nesting depth: {m('d[i]')} points to the most recent record at depth {m('i')}.</>},
        {at: 'lookup', k: <>A nonlocal at depth {m('i')}, slot {m('k')}, is at {m('d[i] + k')}.</>, t: 'One array lookup, with no chain of links.'},
        {at: 'save', k: <>Calling a procedure at depth {m('i')}:</>, t: <>save the old {m('d[i]')} in the new record, then point {m('d[i]')} at the new record.</>},
        {at: 'restore', k: 'Returning:', t: <>restore {m('d[i]')} from the saved copy. Control links are still needed, to pop back to the caller.</>},
      ]} />
      <div style={{position: 'absolute', left: OX, top: OY, width: 1400, height: 1000, transform: `scale(${SC})`, transformOrigin: '0 0', color: C.text}}>
        <div style={{opacity: trainP}}>
          <Train cars={cars} couple={{P: demoIn}} couplingGlow={glow} />
        </div>
        <Gantry o={gP} target={[cxm(0), needle2, cxm(2), cxm(3)]} swing={swing} after={[null, cxm(1)]} afterO={[0, dropP * (1 - riseP)]} />
        <Chip fs={34} x={chipX} y={chipY} t="P1" o={chipO * (riseP > 0 || dropP < 0.95 ? 1 : 0)} />
      </div>
      <Lab x={sx(cxm(1)) + 8} y={sy(560)} s={24} c={C.amber} o={dropP * (1 - riseP)}>old d[2], saved</Lab>
      <Lab x={sx(1060)} y={sy(910)} s={24} c={C.steel} o={pulse(S, 'ctl', 0, 40) > 0 ? 1 : 0}>control links stay</Lab>
      <Illus x={sx(110)} y={sy(960)} t="gantry and train: illustration" o={gP} />
    </>
  );
};

// ================================================================ S0302 Problem 3 question
export const S0302: React.FC = () => (
  <>
    <QScene k={3} n={3} part={1} parts={2} y={170} w={1440} s={38} text={['Redo the program with a display instead of access links. What does the compiler emit for each variable now, and what does each call and each return do to the display?']} />
    <div style={{position: 'absolute', left: 100, top: 520}}><ProgBlock s={24} tintP={0.6} /></div>
    <Lab x={100} y={480} s={24} c={C.dim}>the program from Problem 2</Lab>
    <div style={{position: 'absolute', left: 1020, top: 330, width: 1200, height: 1000, transform: 'scale(0.6)', transformOrigin: '0 0'}}>
      <Gantry target={[null, null, null, null]} fs={40} />
      <Track y={TY + CH + 26} x1={60} x2={1150} />
    </div>
    <Lab x={1080} y={900} s={24} c={C.dim}>an empty display: illustration</Lab>
  </>
);

// ================================================================ S0303 W1: one lookup per name — labels re-printed
export const S0303: React.FC = () => {
  const S = useS();
  const decl = ['M, depth 1', 'P, depth 2', 'P, depth 2', 'P, depth 2'];
  const OX = 1000, OY = 150, SC = 0.62;
  const red = pulse(S, 'd1', 0, 26);
  const glow1 = S.on('d1') && !S.on('q3') ? 1 : 0;
  const lift = [0, pulse(S, 'p2', 0, 30), pulse(S, 'q3', 0, 30), pulse(S, 'r4', 0, 30)];
  return (
    <>
      <QStrip k={3} n={3} part={1} parts={2} shrink text={<>With a display: what each variable compiles to, what each call and return does</>} />
      <LabelMaker x={100} y={204} p={S.on('reprint') ? ez(S, 'reprint', 14, -10) : 0} print={S.on('reprint') && !S.on('reprint', 50) ? 1 : 0} />
      {ADDR.map((a, r) => {
        const tp = S.on('reprint') ? ez(S, 'reprint', 16, 6 + r * 10) : 0;
        const np = S.on('reprint') ? ez(S, 'reprint', 14, 16 + r * 10) : 0;
        const di = a.decl === 'M' ? 1 : 2;
        return (
          <React.Fragment key={r}>
            <Mono x={100} y={330 + r * 92} s={30} c={PC[a.in]}>{a.asg}</Mono>
            <Lab x={250} y={334 + r * 92} s={26} c={C.text}>{`${a.v} in ${a.in} → ${decl[r]}`}</Lab>
            <AddrLabel x={580} y={324 + r * 92} left={String(a.hops)} right={String(a.slot)} s={28} lw={110} rw={64} torn={tp} newLeft={`d[${di}]`} newP={np} />
          </React.Fragment>
        );
      })}
      <Lab x={100} y={700} s={26} c={C.gold} o={S.on('d1') ? S.lin('d1', 10) : 0}>The x trap again: d[1], not d[3]</Lab>
      <div style={{position: 'absolute', left: OX, top: OY, width: 1400, height: 800, transform: `scale(${SC})`, transformOrigin: '0 0'}}>
        <Gantry target={[null, null, null, null]} red={[0, 0, red, 0]} glow={[glow1, 0, 0, 0]} lift={lift} legH={260} fs={40} />
      </div>
      <Lab x={OX + SC * 300} y={OY + SC * 520} s={24} c={C.dim}>display: illustration</Lab>
      <Rows x={1000} y={520} w={820} s={26} gap={10} rows={[
        {at: 'q3', t: <>Call Q (depth 3), for x := Q and w := Q: save d[3], then d[3] := the new record</>},
        {at: 'r4', t: <>Call R (depth 4), for y := R: save d[4]</>},
        {at: 'p2', t: <>Call P (depth 2), for z := P: save d[2]</>},
        {at: 'p2', d: 50, t: <>Return: restore the saved entry, then pop along the control link</>},
        {at: 'sys', t: <>Kept globally: d[1..4], the frame pointer and the stack top</>},
      ]} />
      <Answer x={100} y={760} w={860} at="sys" d={30} s={27}>Every name is d[depth] + slot; a call at depth i saves and replaces d[i], and its return restores it.</Answer>
    </>
  );
};

// ================================================================ S0304 Q2 of Problem 3
export const S0304: React.FC = () => (
  <>
    <QScene k={3} n={3} part={2} parts={2} y={170} w={1440} s={38} text={['R\'s call to P, with a display. What are ', {t: 'd[1]', mono: true}, ' to ', {t: 'd[4]', mono: true}, ' while P2 runs, what happens when P2 returns, and how does R1 then find ', {t: 'z', mono: true}, '?']} />
    <Gantry gy={500} target={[cxm(0), cxm(1), cxm(2), cxm(3)]} />
    <Train cars={[{id: 'M1'}, {id: 'P1'}, {id: 'Q1'}, {id: 'R1'}]} lantern="R1" />
    <Illus x={1440} y={868} t="display and train: illustration" />
  </>
);

// ================================================================ S0305 W2: saving and restoring d[2] — the region blur
export const S0305: React.FC = () => {
  const S = useS();
  const pin = S.on('saved') ? ez(S, 'saved', 18) : 0;
  const dropP = S.on('saved') ? ez(S, 'saved', 20, 18) : 0;
  const back = S.on('back') ? ez(S, 'back', 24) : 0;
  const riseP = S.on('back') ? ez(S, 'back', 18, 6) : 0;
  const n2 = S.on('back') ? lerp(cxm(4), cxm(1), ez(S, 'back', 16, 14)) : lerp(cxm(1), cxm(4), dropP);
  const blur = S.on('stale') ? interpolate(S.f, [S.at('stale'), S.at('stale', 16), S.at('back', 10), S.at('back', 30)], [0, 1, 1, 0], CL) : 0;
  const g = S.on('turn') ? S.f - S.at('turn') : -1;
  const qIn = clamp01(g / 10), rIn = clamp01((g - 12) / 10), rOut = clamp01((g - 40) / 10), qOut = clamp01((g - 52) / 10);
  const n3 = lerp(cxm(2), cxm(5), qIn * (1 - qOut)), n4 = lerp(cxm(3), cxm(6), rIn * (1 - rOut));
  const zP = S.on('z', 10);
  const lan = S.on('saved') ? ez(S, 'saved', 12, 30) * (1 - (S.on('back') ? ez(S, 'back', 12) : 0)) : 0;
  const chipX = lerp(lerp(cxm(1), cxm(4), dropP), cxm(1), riseP), chipY = lerp(lerp(TY - 30, TY - 36, dropP), GYW + 60, riseP);
  const chipO = S.on('saved', 18) ? (riseP > 0.95 ? 1 - S.lin('back', 8, 24) : 1) : 0;
  const cars: TCar[] = [
    {id: 'M1'}, {id: 'P1', slots: zP ? {z: 'res'} : {}, hl: zP && !S.on('z', 50) ? ['z'] : []}, {id: 'Q1'}, {id: 'R1'},
    ...(pin > 0 && back < 1 ? [{id: 'P2', o: pin * (1 - back), dy: (1 - pin) * -110, dx: back * 900, roof: <RoofSlot v={dropP > 0.95 && riseP < 0.05 ? 'P1' : ''} />} as TCar] : []),
    ...(qIn > 0 && qOut < 1 ? [{id: 'Q2', i: 5, o: qIn * (1 - qOut), dy: (1 - qIn) * -110} as TCar] : []),
    ...(rIn > 0 && rOut < 1 ? [{id: 'R2', i: 6, o: rIn * (1 - rOut), dy: (1 - rIn) * -110} as TCar] : []),
  ];
  const FX = 560, FY = GYW - 40, FW = 1300, FH = TY + 20 - FY;
  const tgt = [cxm(0), n2, n3, n4];
  return (
    <>
      <QStrip k={3} n={3} part={2} parts={2} shrink text={<>{"R1's call to P, with a display: d[1] to d[4] during and after P2, and z"}</>} />
      <Gantry gy={GYW} target={tgt} only={[]} />
      <Train cars={cars} couple={{P2: pin, Q2: qIn, R2: rIn}} lantern={lerp(carX(3), carX(4), lan)} />
      <Fx x={FX} y={FY} w={FW} h={FH} effects={blur > 0.02 ? [regionBlur({topLeft: [0, 0], bottomRight: [1, 1], blurRadius: 14 * blur, feather: 20})] : []}>
        <div style={{position: 'absolute', left: -FX, top: -FY, width: 1920, height: 1080}}>
          <Gantry gy={GYW} target={tgt} only={[2, 3]} beam={false} />
        </div>
      </Fx>
      <Gantry gy={GYW} target={tgt} only={[0, 1]} beam={false} glow={[0, S.on('z') && !S.on('z', 40) ? 1 : 0]} after={[null, cxm(1)]} afterO={[0, dropP * (1 - riseP)]} />
      <Chip x={chipX} y={chipY} t="P1" o={chipO * (riseP > 0 || dropP < 0.95 ? 1 : 0)} />
      <div style={{position: 'absolute', left: ARM_X[2] - 40, top: 398, opacity: blur, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text, background: rgba(C.panel2, 0.85), border: `2px solid ${C.dim}`, borderRadius: 10, padding: '4px 14px'}}>stale, unused</div>
      <Rows x={1150} y={212} w={670} s={26} gap={8} rows={[
        {at: 'before', t: <>Before: d = [{DISPLAY.before.join(', ')}]</>},
        {at: 'saved', t: <>Call P (depth 2): save d[2] = P1 in P2; d[2] := P2</>},
        {at: 'stale', t: <>d[3], d[4] still at Q1, R1: stale, but P never reads them</>},
        {at: 'back', t: <>Return: d[2] := P1 from the saved copy</>},
        {at: 'z', t: <>Store z: d[2] + 2 ⇒ {"P1's"} z</>},
      ]} />
      <Answer x={1150} y={590} w={670} at="z" d={30} s={26}>{`During P2: [${DISPLAY.during.join(', ')}]; after the return: [${DISPLAY.after.join(', ')}]; z → P1's slot 2.`}</Answer>
      <Takeaway at="tw" d={4} s={26}>A display trades walking a chain of links for keeping one small array up to date, saving one entry on every call and putting it back on every return.</Takeaway>
    </>
  );
};
const GYW = 330;

// ================================================================ S0401 outro: three tail lamps
export const S0401: React.FC = () => {
  const S = useS();
  const out = (k: number) => (S.on('three') ? ez(S, 'three', 30, 6 + (3 - k) * 8) : 0);
  const cars: TCar[] = [{id: 'M1'}, ...[1, 2, 3].map(k => ({id: ['', 'P1', 'Q1', 'R1'][k], dx: out(k) * 1900, o: 1 - out(k) * 0.5} as TCar))];
  const lampY = [470, 600, 730], lampX = carX(0) + CW + 34;
  const keys = ['l1', 'l2', 'l3'];
  const lines = [
    <>One fragment, four results: assign to the formal, change the actual's cell directly, and move {m('i')} before using {m('x')}.</>,
    <>Access links follow the program text: each name is a hop count and a slot, fixed before the run.</>,
    <>A display does the same with one array, saving and restoring one entry per call.</>,
  ];
  const titleP = S.on('three') ? ez(S, 'three', 30, 10) : 0;
  return (
    <>
      <div style={{position: 'absolute', left: 110, top: 180 + (1 - titleP) * -30, opacity: titleP, fontFamily: FONT, fontSize: 96, fontWeight: 800, color: C.text}}>Follow the Links</div>
      <Train cars={cars} couple={{P1: 1 - out(1)}} />
      <BufferStop x={lampX + 30} />
      <div style={{position: 'absolute', left: lampX - 8, top: lampY[0] - 30, width: 16, height: TY + 40 - lampY[0], background: C.steel, borderRadius: 4}} />
      {keys.map((k, i) => {
        const on = S.on(k) ? S.lin(k, 10) : 0;
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: lampX - 22, top: lampY[i] - 22, width: 44, height: 44, borderRadius: 22, background: on > 0 ? `rgba(255,${120 - 40 * on},${110 - 50 * on},${0.4 + 0.6 * on})` : '#2a1d24', border: `4px solid ${C.steel}`, boxShadow: on > 0 ? `0 0 ${34 * on}px ${rgba(C.red, 0.9)}` : undefined}} />
            <div style={{position: 'absolute', left: lampX + 110, top: lampY[i] - 26, width: 1300, fontFamily: FONT, fontSize: 32, fontWeight: 600, lineHeight: 1.3, color: C.text, opacity: on, transform: `translateX(${(1 - on) * 20}px)`}}>{lines[i]}</div>
          </React.Fragment>
        );
      })}
      <Illus x={110} y={TY + CH + 50} t="M1 and its tail lamps: illustration" />
    </>
  );
};
void Mono; void ADDR;
