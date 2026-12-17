// Chapter 2, second half: Problem 2 parts 2–5, traced on the train (R8).
import React from 'react';
import {interpolate, random} from 'remotion';
import {lightTrail} from '@remotion/effects/light-trail';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, FONT, MONO, rgba, useS, CL} from '../kit';
import {QScene, QStrip, Answer, Takeaway, Wrong, Rows, Lab, Mono, Illus, Fx, ez, lerp, clamp01} from '../series';
import {Train, TCar, TTow, Car, Towline, towPoint, towGeom, Lantern, AddrLabel, carX, CW, CH, TY, PC} from '../motifs';
import {ADDR} from '../model.mjs';

type K = string | number;
const cxm = (i: number) => carX(i) + CW / 2;
export const ST: Record<number, {cars: TCar[]; tows: TTow[]; lantern: string}> = {
  2: {cars: [{id: 'M1'}, {id: 'P1'}], tows: [{from: 'P1', to: 'M1'}], lantern: 'P1'},
  3: {cars: [{id: 'M1'}, {id: 'P1'}, {id: 'Q1'}], tows: [{from: 'P1', to: 'M1'}, {from: 'Q1', to: 'P1'}], lantern: 'Q1'},
  4: {cars: [{id: 'M1'}, {id: 'P1'}, {id: 'Q1'}, {id: 'R1'}], tows: [{from: 'P1', to: 'M1'}, {from: 'Q1', to: 'P1'}, {from: 'R1', to: 'Q1'}], lantern: 'R1'},
  5: {cars: [{id: 'M1'}, {id: 'P1'}, {id: 'Q1'}, {id: 'R1'}, {id: 'P2'}], tows: [{from: 'P1', to: 'M1'}, {from: 'Q1', to: 'P1'}, {from: 'R1', to: 'Q1'}, {from: 'P2', to: 'M1'}], lantern: 'P2'},
};
const TrainIllus: React.FC<{x?: number; y?: number}> = ({x = 1580, y = 868}) => <Illus x={x} y={y} t="train: illustration" />;
/** A question slide with the train below in the state the question starts from. */
const QTrain: React.FC<{part: number; text: any[]; st: number}> = ({part, text, st}) => (
  <>
    <QScene k={2} n={3} part={part} parts={5} y={180} w={1440} s={40} text={text} />
    <Train {...ST[st]} />
    <TrainIllus />
  </>
);
const mono = (t: string) => ({t, mono: true});
/** Where the lantern hangs when it travels from car a to car b (by index) with progress p. */
const lanX = (ia: number, ib: number, p: number) => lerp(carX(ia), carX(ib), p);

// ================================================================ S0205 Q2
export const S0205: React.FC = () => <QTrain part={2} st={2} text={['M has called P. In this first activation of P, trace ', mono('x := Q'), ' and then ', mono('w := Q'), '. What happens when each call is made, what happens when it returns, and how is each variable\'s cell found?']} />;

// ================================================================ S0206 W2a: calling Q from P — the split-flap board
const GLYPHS = 'ABCDEFGHIJKLMNOPRSTUVWXYZ0123456789';
const FlapRow: React.FC<{y: number; k: string; t: string; at: K; n: number}> = ({y, k, t, at, n}) => {
  const S = useS();
  const full = `${k.padEnd(13)}${t}`;
  if (!S.on(at)) return <div style={{position: 'absolute', left: 120, top: y, width: 1680, height: 46, borderRadius: 6, background: '#090d1d', border: `1px solid ${rgba(C.line, 0.7)}`}} />;
  const f = S.f - S.at(at);
  const shown = Math.min(full.length + 4, Math.floor(f * 3.2));
  const chars = full.split('').map((ch, i) => (i < shown - 4 ? ch : i < shown ? (ch === ' ' ? ' ' : GLYPHS[Math.floor(random(`${n}-${i}-${f}`) * GLYPHS.length)]) : ' ')).join('');
  return (
    <div style={{position: 'absolute', left: 120, top: y, width: 1680, height: 46, borderRadius: 6, background: '#090d1d', border: `1px solid ${rgba(C.line, 0.7)}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 22, height: 2, background: 'rgba(0,0,0,0.85)', zIndex: 2}} />
      <div style={{position: 'absolute', left: 18, top: 4, fontFamily: MONO, fontSize: 27, fontWeight: 700, whiteSpace: 'pre', color: '#ffe0a0'}}><span style={{color: C.copper}}>{chars.slice(0, 13)}</span>{chars.slice(13)}</div>
    </div>
  );
};
export const S0206: React.FC = () => {
  const S = useS();
  const resP = S.on('reserve') ? ez(S, 'reserve', 24) : 0;
  const sides = S.on('fp') ? ez(S, 'fp', 16) : 0;
  const hop = S.on('fp') ? ez(S, 'fp', 18, 4) : 0;
  const rows = [
    {k: 'RESERVE', t: "Q's result, two links, saved state, at the stack top", at: 'reserve'},
    {k: 'CONTROL LINK', t: ':= P1, the caller', at: 'ctl'},
    {k: 'ACCESS LINK', t: '2 − 3 + 1 = 0 links ⇒ P1 itself (Q is declared in P)', at: 'self'},
    {k: 'FRAME PTR', t: '→ Q1; Q1 reserves its own x', at: 'fp'},
    {k: 'BODY', t: 'Q1 runs: parts 3 to 5 happen inside it', at: 'body'},
  ];
  const cars: TCar[] = [{id: 'M1'}, {id: 'P1'}, {id: 'Q1', o: resP, dy: (1 - resP) * -110, sides, hl: S.on('ownx') ? ['x'] : [], label: sides > 0.5 ? 'Q1' : ' '}];
  return (
    <>
      <QStrip k={2} n={3} part={2} parts={5} shrink text={<>In P1: trace x := Q, then w := Q</>} />
      <div style={{position: 'absolute', left: 100, top: 200, width: 1720, height: 290, borderRadius: 14, background: '#121831', border: `2px solid ${rgba(C.steel, 0.5)}`}} />
      <Lab x={120} y={204} s={24} c={C.dim}>departures: the call x := Q</Lab>
      {rows.map((r, i) => <FlapRow key={i} n={i} y={238 + i * 50} k={r.k} t={r.t} at={r.at} />)}
      <Train cars={cars} tows={[{from: 'P1', to: 'M1'}, {from: 'Q1', to: 'P1', p: S.on('self') ? ez(S, 'self', 20) : 0}]} couple={{Q1: S.on('ctl') ? S.lin('ctl', 8) : 0}}
        lantern={lanX(1, 2, hop)} buffer={lerp(carX(2), carX(3), resP) - 8} />
      <Lab x={carX(2) - 60} y={TY + CH + 48} s={24} c={C.steel} o={S.on('ctl') ? S.lin('ctl', 10) : 0}>control link</Lab>
      <Lab x={carX(1) + 120} y={TY - 168} s={24} c={C.amber} o={S.on('self') ? S.lin('self', 10, 10) : 0}>access link</Lab>
      <Lab x={carX(2) + 100} y={TY - 120} s={24} c={C.text} o={hop}>frame pointer</Lab>
      <TrainIllus />
    </>
  );
};

// ================================================================ S0207 W2b: returning, storing x and w — the pneumatic capsule
export const S0207: React.FC = () => {
  const S = useS();
  const y = 680, tubeY = y + CH + 56;
  const back = S.on('back') ? ez(S, 'back', 18) : 0;
  const off = S.on('back') ? ez(S, 'back', 34, 14) : 0;
  // capsule: drop from Q1 into the tube, slide under P1; then shoot to M1 and rise into M's x
  const a1 = S.on('result') ? ez(S, 'result', 14) : 0, a2 = S.on('result') ? ez(S, 'result', 20, 14) : 0;
  const b1 = S.on('hop') ? ez(S, 'hop', 20) : 0, b2 = S.on('hop') ? ez(S, 'hop', 14, 20) : 0;
  const capX = lerp(lerp(cxm(2), cxm(1), a2), cxm(0), b1), capY = lerp(lerp(y + 100, tubeY, a1), y + 90, b2);
  const capO = S.on('result') && b2 < 0.98 ? 1 : 0;
  const mx = b2 > 0.98;
  // the same call again, at double speed
  const g = S.on('again') ? S.f - S.at('again') : -1;
  const gIn = clamp01(g / 10), gOut = clamp01((g - 34) / 14);
  const wCap = S.on('w') ? ez(S, 'w', 16) : 0;
  const cars: TCar[] = [
    {id: 'M1', slots: mx ? {x: 'res'} : {}, hl: mx && !S.on('hop', 60) ? ['x'] : []},
    {id: 'P1', slots: wCap > 0.95 ? {w: 'res'} : {}, hl: wCap > 0.95 && !S.on('w', 40) ? ['w'] : []},
    ...(off < 1 ? [{id: 'Q1', dx: off * 1400, o: 1 - off * 0.3} as TCar] : []),
  ];
  if (g >= 0 && gOut < 1) cars.push({id: 'Q', i: 2, label: 'Q', dy: (1 - gIn) * -110, o: gIn * (1 - gOut), dx: gOut * 900});
  return (
    <>
      <QStrip k={2} n={3} part={2} parts={5} text={<>In P1: trace x := Q, then w := Q</>} />
      <Rows x={100} y={212} w={1720} s={26} gap={8} rows={[
        {at: 'result', t: <>Q1 leaves its value in the result slot</>},
        {at: 'back', t: <>Frame pointer back along the control link to P1; Q1 and its links and x are popped</>},
        {at: 'hop', t: <>Store x, (1, 0): from P1 follow 1 access link, to M1, slot 0</>},
        {at: 'w', t: <>w := Q: a fresh Q, linked to P1; store w, (0, 0): P1's own slot 0</>},
      ]} />
      <div style={{position: 'absolute', left: 100, top: tubeY - 13, width: 1000, height: 26, borderRadius: 13, border: `2px solid ${rgba(C.teal, 0.6)}`, background: rgba(C.teal, 0.08)}} />
      <Lab x={1110} y={tubeY - 16} s={24} c={C.teal}>tube: illustration</Lab>
      <Train y={y} cars={cars} tows={[
        {from: 'P1', to: 'M1', bright: S.on('hop') ? interpolate(S.f, [S.at('hop'), S.at('hop', 8), S.at('hop', 30)], [0, 1, 0], CL) : 0},
        {from: 'Q1', to: 'P1', o: 1 - off},
        ...(g >= 0 && gOut < 1 ? [{from: 'Q', to: 'P1', p: clamp01((g - 12) / 10), o: 1 - gOut} as TTow] : []),
      ]} couple={{Q1: 1 - back * 0.999}} lantern={lanX(2, 1, back)} />
      {capO ? <div style={{position: 'absolute', left: capX - 24, top: capY - 11, width: 48, height: 22, borderRadius: 11, background: C.gold, boxShadow: `0 0 14px ${rgba(C.gold, 0.8)}`}} /> : null}
      {wCap > 0 && wCap < 0.98 ? <div style={{position: 'absolute', left: cxm(1) - 24 - 34, top: lerp(tubeY, y + 90, wCap) - 11, width: 48, height: 22, borderRadius: 11, background: C.gold}} /> : null}
      <Lab x={carX(0)} y={y - 200} s={24} c={C.gold} o={mx ? S.lin('hop', 10, 34) : 0}>{"M's x ← Q's result"}</Lab>
      {g >= 0 && gOut < 1 ? <Lab x={carX(2) + 20} y={y - 150} s={24} c={C.violet} o={gIn * (1 - gOut)}>same call again, double speed</Lab> : null}
      <Takeaway at="tw" d={4} s={26}>A call into a procedure declared right inside the caller links to the caller; the store then counts towlines from wherever the code is running.</Takeaway>
      <TrainIllus x={1580} y={y + 120} />
    </>
  );
};

// ================================================================ S0208 Q3
export const S0208: React.FC = () => <QTrain part={3} st={3} text={['Inside Q, ', mono('y := R'), ' is executed. Trace it: the call, the return and the store.']} />;

// ================================================================ S0209 W3: calling R from Q — the semaphore
export const S0209: React.FC = () => {
  const S = useS();
  const rin = S.on('call') ? ez(S, 'call', 18) : 0;
  const sem = S.on('zero') ? ez(S, 'zero', 16) : 0;
  const pop = S.on('pop') ? ez(S, 'pop', 30) : 0;
  const lanIn = S.on('call') ? ez(S, 'call', 14, 30) : 0;
  const lanBack = S.on('pop') ? ez(S, 'pop', 12) : 0;
  const ghost = S.on('next') ? interpolate(S.f, [S.at('next'), S.at('next', 6), S.at('next', 12), S.at('next', 18), S.at('next', 30)], [0, 0.5, 0.15, 0.45, 0], CL) : 0;
  const yP = S.on('lands') ? 1 : 0;
  const cars: TCar[] = [{id: 'M1'}, {id: 'P1', slots: yP ? {y: 'res'} : {}, hl: yP && !S.on('lands', 40) ? ['y'] : []}, {id: 'Q1'}, {id: 'R1', o: rin * (1 - pop * 0.4), dy: (1 - rin) * -110, dx: pop * 1300}];
  const semX = 1460, semY = 470;
  const ang = lerp(0, 50, sem);       // arm drops from level (no reading) to the 0 mark
  return (
    <>
      <QStrip k={2} n={3} part={3} parts={5} shrink text={<>Inside Q1: trace y := R</>} />
      <Rows x={100} y={212} w={1720} s={26} gap={8} rows={[
        {at: 'call', t: <>Call: control link := Q1; access link 3 − 4 + 1 = 0 links ⇒ Q1 itself (R is declared in Q)</>},
        {at: 'pop', t: <>Return: R1 leaves its value; frame pointer back to Q1; R1 is popped</>},
        {at: 'hop', t: <>Store y, (1, 1): from Q1 follow 1 access link, to P1, slot 1</>},
      ]} />
      <Train cars={cars} tows={[{from: 'P1', to: 'M1'}, {from: 'Q1', to: 'P1', bright: S.on('hop') ? interpolate(S.f, [S.at('hop'), S.at('hop', 10), S.at('hop', 36)], [0, 1, 0], CL) : 0}]} couple={{R1: S.on('call') ? S.lin('call', 8, 14) * (1 - pop) : 0}}
        lantern={lanX(2, 3, lanIn * (1 - lanBack))} />
      {/* R1's towline: amber-brown, looping onto Q1 */}
      <Towline xa={carX(3) + pop * 1300} xb={carX(2)} p={sem} o={1 - pop} color={C.brown} />
      {ghost > 0 ? <div style={{position: 'absolute', left: carX(4), top: TY, width: CW, height: CH, borderRadius: 14, border: `3px dashed ${C.teal}`, opacity: ghost}} /> : null}
      {/* the semaphore */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.on('call') ? S.lin('call', 12) : 0}} width={1920} height={1080}>
        <rect x={semX - 7} y={semY} width={14} height={TY + CH + 26 - semY} fill={C.steel} />
        {[0, 1, 2, 3].map(k => { const a = (50 - k * 25) * Math.PI / 180; return <text key={k} x={semX + Math.cos(a) * 190} y={semY + Math.sin(a) * 190 + 10} fill={C.dim} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle">{k}</text>; })}
        <g transform={`translate(${semX},${semY}) rotate(${ang})`}>
          <rect x={0} y={-14} width={150} height={28} rx={6} fill={C.red} stroke="#fff" strokeWidth={3} />
          <rect x={110} y={-14} width={14} height={28} fill="#fff" />
        </g>
        <circle cx={semX} cy={semY} r={12} fill={C.text} />
      </svg>
      <Lab x={semX - 120} y={semY - 60} s={24} c={C.dim} o={S.on('call') ? 1 : 0}>links to follow</Lab>
      <Lab x={semX - 120} y={TY + CH + 40} s={24} c={C.dim} o={S.on('call') ? 1 : 0}>semaphore: illustration</Lab>
      <Answer x={100} y={400} w={1150} at="lands" d={20} s={30}>R1 is coupled and linked to Q1; y lands in P1, one towline up.</Answer>
    </>
  );
};

// ================================================================ S0210 Q4
export const S0210: React.FC = () => <QTrain part={4} st={4} text={['Inside R, ', mono('z := P'), ' is executed. P is declared in M, not in R. Trace the call and the return, and find ', mono('z'), '\'s cell.']} />;

// ================================================================ S0211 W4a: calling P from R, three hops — the light trail
export const S0211: React.FC = () => {
  const S = useS();
  const pin = S.on('ctl') ? ez(S, 'ctl', 18) : 0;
  const seg = (k: number) => (S.on('walk') ? clamp01((S.f - S.at('walk', 4 + k * 22)) / 20) : 0);
  const s = [seg(0), seg(1), seg(2)];
  const hopN = s.filter(v => v >= 1).length;
  const legs = [[3, 2], [2, 1], [1, 0]];
  const cur = s.findIndex(v => v > 0 && v < 1);
  const pt = cur >= 0 ? towPoint(carX(legs[cur][0]), carX(legs[cur][1]), s[cur]) : null;
  const done = S.on('walk', 70);
  const streakO = done ? 1 - S.lin('walk', 30, 70) : 1;
  const tow = S.on('string') ? ez(S, 'string', 30) : 0;
  const lan = S.on('fresh') ? ez(S, 'fresh', 14, -16) : 0;
  const FY = 380, FH = 400;
  const cars: TCar[] = [{id: 'M1'}, {id: 'P1'}, {id: 'Q1'}, {id: 'R1'}, {id: 'P2', o: pin, dy: (1 - pin) * -110, hl: S.on('fresh') ? ['w', 'y', 'z'] : []}];
  return (
    <>
      <QStrip k={2} n={3} part={4} parts={5} shrink text={<>Inside R1: trace z := P, where P is declared in M</>} />
      <Rows x={100} y={212} w={1720} s={26} gap={8} rows={[
        {at: 'ctl', t: <>Control link := R1, the caller</>},
        {at: 'walk', t: <>Access link: 4 − 2 + 1 = 3 links from R1: R1 → Q1 → P1 → M1 (P is declared in M)</>},
        {at: 'fresh', t: <>Frame pointer → P2; P2 reserves fresh w, y, z</>},
      ]} />
      <Wrong x={100} y={364} at="cant" s={26} size={52} reason={<>Link P2 to R1, its caller: that is the control link's job</>} />
      <Train cars={cars} tows={[...ST[4].tows, {from: 'P2', to: 'M1', p: tow}]} couple={{P2: S.on('ctl') ? S.lin('ctl', 8, 14) : 0}} lantern={lanX(3, 4, lan)} />
      <Fx x={0} y={FY} w={1920} h={FH} effects={S.on('walk') && streakO > 0.02 ? [lightTrail({direction: 0, distance: 150, intensity: 2.4, decay: 0.9, samples: 32, color: '#ffe2a8'})] : []} o={S.on('walk') ? streakO : 0}>
        <svg style={{position: 'absolute', left: 0, top: -FY, overflow: 'visible'}} width={1920} height={1080}>
          {legs.map(([a, b], k) => {
            if (s[k] <= 0) return null;
            const g = towGeom(carX(a), carX(b));
            const d = `M${g.ax},${g.ay} Q${g.cx},${g.cy} ${g.bx},${g.by}`;
            return <path key={k} d={d} fill="none" stroke="#fff3d0" strokeWidth={6} strokeLinecap="round" pathLength={100} strokeDasharray={`${100 * s[k]} 100`} opacity={0.75} />;
          })}
          {pt ? <circle cx={pt.x} cy={pt.y} r={13} fill="#ffffff" /> : null}
        </svg>
      </Fx>
      {S.on('walk') ? <div style={{position: 'absolute', left: 1450, top: 450, color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>hops</div>
        <div style={{fontFamily: MONO, fontSize: 84, fontWeight: 800, color: C.amber}}>{hopN}</div>
      </div> : null}
      <Lab x={carX(3) - 40} y={TY - 300} s={24} c={C.amber} o={tow}>{"P2's access link, to M1"}</Lab>
      <TrainIllus />
    </>
  );
};

// ================================================================ S0212 W4b: returning from P, storing z — the film burn
export const S0212: React.FC = () => {
  const S = useS();
  const burn = S.on('pop') ? clamp01((S.f - S.at('pop')) / 45) : 0;
  const lan = S.on('pop') ? ez(S, 'pop', 16, -24) : 0;
  const m1 = S.on('hops') ? clamp01((S.f - S.at('hops')) / 20) : 0, m2 = S.on('hops') ? clamp01((S.f - S.at('hops', 22)) / 20) : 0;
  const zP = S.on('val');
  const ghost = S.on('not') ? interpolate(S.f, [S.at('not'), S.at('not', 6), S.at('not', 30)], [0, 0.55, 0.25], CL) : 0;
  const FX = 200, FY = 460, FW = 1160, FH = 460;
  const cars: TCar[] = [{id: 'M1'}, {id: 'P1', slots: zP ? {z: 'res'} : {}, hl: zP && !S.on('val', 40) ? ['z'] : []}, {id: 'Q1'}, {id: 'R1'}];
  const mk = (v: number, a: number, b: number) => { if (v <= 0 || v >= 1) return null; const p = towPoint(carX(a), carX(b), v); return <div style={{position: 'absolute', left: p.x - 11, top: p.y - 11, width: 22, height: 22, borderRadius: 11, background: C.amber, boxShadow: `0 0 12px ${C.amber}`}} />; };
  return (
    <>
      <QStrip k={2} n={3} part={4} parts={5} text={<>Inside R1: trace z := P, where P is declared in M</>} />
      <Rows x={100} y={212} w={1720} s={26} gap={8} rows={[
        {at: 'pop', t: <>P2 leaves its result; frame pointer back along the control link to R1; P2 is popped</>},
        {at: 'hops', t: <>Store z, (2, 2): from R1 follow 2 access links, R1 → Q1 → P1, and write slot 2</>},
      ]} />
      <Train cars={cars} tows={ST[4].tows} lantern={lanX(4, 3, lan)} />
      {burn < 1 ? <>
        <Fx x={FX} y={FY} w={FW} h={FH} effects={burn > 0 ? [filmBurn({progress: burn, center: [(cxm(4) - FX) / FW, 0.6], seed: 7})] : []}>
          <div style={{position: 'absolute', left: -FX, top: -FY, width: 1920, height: 1080}}>
            <Car id="P2" x={carX(4)} />
            <Towline xa={carX(4)} xb={carX(0)} />
          </div>
        </Fx>
        <div style={{position: 'absolute', left: carX(3) + CW, top: TY + CH - 47, width: 40, height: 14, borderRadius: 7, background: C.steel, opacity: 1 - burn}} />
      </> : null}
      {mk(m1, 3, 2)}{mk(m2, 2, 1)}
      {ghost > 0 ? <div style={{position: 'absolute', left: carX(4), top: TY, width: CW, height: CH, borderRadius: 14, border: `3px dashed ${C.teal}`, opacity: ghost}} /> : null}
      <Wrong x={carX(4) + 20} y={TY + 40} at="not" d={6} s={26} reason={<>z is P2's z</>} />
      <Answer x={100} y={330} w={1250} at="not" d={34} s={28}>P2 is coupled to R1 and towed to M1; z lands in P1, two towlines up from R1.</Answer>
      <Takeaway at="tw" d={4} s={26}>The control link follows the caller; the access link follows the program text, however many cars lie in between.</Takeaway>
      <TrainIllus />
    </>
  );
};

// ================================================================ S0213 Q5
export const S0213: React.FC = () => <QTrain part={5} st={5} text={['When P is entered through R\'s call, P2 runs ', mono('x := Q'), ' and ', mono('w := Q'), ' too. What is different from the first time, and what is the same?']} />;

// ================================================================ S0214 W5: same code, different cars — the express-line route map
export const S0214: React.FC = () => {
  const S = useS();
  const map = S.on('where') ? ez(S, 'where', 30) : 0;
  const qin = S.on('newq') ? ez(S, 'newq', 18) : 0;
  const qoff = S.on('skip') ? ez(S, 'skip', 18, -14) : 0;
  const spur = S.on('newq') ? ez(S, 'newq', 16, 16) : 0;
  const yM = S.on('yhop') ? clamp01((S.f - S.at('yhop')) / 18) : 0;
  const xM = S.on('skip') ? clamp01((S.f - S.at('skip', 6)) / 30) : 0;
  const lan = S.on('newq') ? ez(S, 'newq', 12, 24) * (1 - qoff) : 0;
  const glow = (k: number) => S.on('who') ? interpolate(S.f, [S.at('who', (k - 1) * 9), S.at('who', (k - 1) * 9 + 6), S.at('who', (k - 1) * 9 + 22)], [0, 1, 0], CL) : 0;
  const EY = 470, LY = 560;
  const yF = yM >= 1, xF = xM >= 1, wF = S.on('w', 6);
  const cars: TCar[] = [
    {id: 'M1', slots: xF ? {x: 'res'} : {}, hl: xF && !S.on('skip', 70) ? ['x'] : []},
    {id: 'P1'}, {id: 'Q1'}, {id: 'R1'},
    {id: 'P2', slots: {...(yF ? {y: 'res'} : {}), ...(wF ? {w: 'res'} : {})}, hl: [...(yF && !S.on('yhop', 50) ? ['y'] : []), ...(wF && !S.on('w', 40) ? ['w'] : [])]},
    ...(qin > 0 && qoff < 1 ? [{id: 'Q2', o: qin, dy: (1 - qin) * -110, dx: qoff * 600} as TCar] : []),
  ];
  const lbl = ADDR.map(a => ({asg: a.asg, h: a.hops, s: a.slot, c: PC[a.in]}));
  const stations = [0, 1, 2, 3, 4];
  return (
    <>
      <QStrip k={2} n={3} part={5} parts={5} shrink text={<>P entered again through R: what changes, what stays the same?</>} />
      {/* the four labels, pinned and unchanged */}
      {lbl.map((l, i) => (
        <React.Fragment key={i}>
          <Mono x={100 + i * 360} y={210} s={28} c={l.c}>{l.asg}</Mono>
          <AddrLabel x={220 + i * 360} y={204} left={String(l.h)} right={String(l.s)} s={26} lw={56} rw={56} />
        </React.Fragment>
      ))}
      <Lab x={1560} y={212} s={28} c={C.gold}>the same</Lab>
      <Train cars={cars} tows={[...ST[5].tows.map(t => ({...t, o: 1 - map * 0.85})), ...(qin > 0 && qoff < 1 ? [{from: 'Q2', to: 'P2', p: spur, o: (1 - qoff) * (1 - map * 0.85)} as TTow] : [])]}
        couple={{Q2: qin}} lantern={lanX(4, 5, lan)} couplingGlow={glow} />
      {/* the route map overlay */}
      {map > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: map}} width={1920} height={1080}>
        <line x1={cxm(0)} y1={LY} x2={cxm(0) + (cxm(3) - cxm(0)) * map} y2={LY} stroke={rgba(C.amber, 0.7)} strokeWidth={5} />
        {stations.slice(0, 4).map(i => <circle key={i} cx={cxm(i)} cy={LY} r={11} fill={C.amber} />)}
        <line x1={cxm(4)} y1={EY} x2={cxm(4) - (cxm(4) - cxm(0)) * map} y2={EY} stroke={C.amber} strokeWidth={12} strokeLinecap="round" />
        <line x1={cxm(4)} y1={EY} x2={cxm(4)} y2={TY - 12} stroke={rgba(C.amber, 0.6)} strokeWidth={4} strokeDasharray="8 8" />
        <line x1={cxm(0)} y1={EY} x2={cxm(0)} y2={LY - 12} stroke={rgba(C.amber, 0.6)} strokeWidth={4} strokeDasharray="8 8" />
        {[1, 2, 3].map(i => <circle key={i} cx={cxm(i)} cy={EY} r={15} fill={C.bg} stroke={C.amber} strokeWidth={5} />)}
        <circle cx={cxm(4)} cy={EY} r={17} fill={C.amber} />
        <circle cx={cxm(0)} cy={EY} r={17} fill={C.amber} />
        {spur > 0 && qoff < 1 ? <><line x1={cxm(5)} y1={LY} x2={cxm(5) - (cxm(5) - cxm(4)) * spur} y2={LY} stroke={C.violet} strokeWidth={6} opacity={1 - qoff} /><circle cx={cxm(5)} cy={LY} r={11} fill={C.violet} opacity={1 - qoff} /><circle cx={cxm(4)} cy={LY} r={11} fill={C.teal} opacity={1 - qoff} /></> : null}
        {yM > 0 && yM < 1 ? <circle cx={lerp(cxm(5), cxm(4), yM)} cy={LY} r={13} fill={C.gold} /> : null}
        {xM > 0 && xM < 1 ? <circle cx={lerp(cxm(4), cxm(0), xM)} cy={EY} r={14} fill={C.gold} /> : null}
      </svg> : null}
      <Lab x={cxm(1)} y={EY - 52} s={24} c={C.amber} o={map}>{"P2's link: express to M1, passing R1, Q1, P1"}</Lab>
      <Lab x={1270} y={EY - 18} s={24} c={C.dim} o={map}>route map: illustration</Lab>
      <Answer x={100} y={290} w={1720} at="who" d={34} s={28}>{"Same pairs, same hop counts; the links decide which cars they reach: P2's y and w, and still M's x."}</Answer>
      <Takeaway at="tw" d={4} s={26}>{"Where records sit on the stack depends on the calls; the hop counts don't, because the access links carry the program's text structure along."}</Takeaway>
      <TrainIllus />
    </>
  );
};
void Lantern; void rgba;
