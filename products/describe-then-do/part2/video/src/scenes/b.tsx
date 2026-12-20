// Actions are values: contrast between IO and pure signatures; the catapult held loaded and fired twice; #eval on actions
// with the standard-input monitor; nTimes and its dial.
import React, {useMemo} from 'react';
// @ts-ignore
import Matter from 'matter-js';
import {contrast} from '@remotion/effects/contrast';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Info, paintLean, fixW} from '../lean';
import {Fx, Illus, Lab, Tick} from '../motifs';
import {ActCard, actW, Catapult, CATA, cupAt, Dial, MonitorBody, monScreen, Tx, mono, lerp, path, smooth, cl01} from '../world';
import {SIG_SUCC, SIG_PRINTLN, SIG_GETLINE, SIG_PUTSTRLN, TWICE, TWICE_CHECK, TWICE_EVAL, TWICE_CHECK_OUT, SHY, EVAL_CODE, ROLLING, FOUR, TYPED,
  EVAL12, THREE, NTIMES, NTIMES_EVAL, PURE_CHECK, PURE_CHECK_OUT, HELLO3} from '../code';

// ------------------------------------------------------------------ S0201 Why keep them apart?
const SIGS = [SIG_SUCC, SIG_PRINTLN, SIG_GETLINE, SIG_PUTSTRLN];
export const S0201: React.FC = () => {
  const S = useS();
  const X = 150, Y = 270, fs = 34, LH = 76, FW = 1300, FH = 4 * LH + 40;
  const amt = 1 + 11 * S.ease('types', 30);
  const col = S.ease('types', 16, 30);
  const enter = (i: number) => S.ease('prog', 14, 6 + i * 5);
  const why = S.ease('why', 14), apart = S.ease('why', 26, 12);
  const n = S.ease('two', 12);
  const sigW = (t: string) => t.length * fs * 0.6;
  return (<>
    <H at="prog" color={C.teal}>Why keep them apart?</H>
    {/* the four signatures, a shade apart, inside the contrast layer */}
    <Fx x={X - 30} y={Y - 20} w={FW} h={FH} effects={[contrast({amount: amt})]}>
      {SIGS.map((t, i) => <div key={i} style={{position: 'absolute', left: 30, top: 20 + i * LH, fontFamily: mono, fontSize: fs, lineHeight: `${fs * 1.4}px`, whiteSpace: 'pre', color: i === 0 ? '#7a7a7a' : '#868686', opacity: enter(i), transform: `translateY(${(1 - enter(i)) * 20}px)`}}>{fixW(t, i)}</div>)}
    </Fx>
    {/* once pushed apart, the IO signatures take their colours */}
    {col > 0 ? SIGS.slice(1).map((t, i) => <div key={i} style={{position: 'absolute', left: X, top: Y + (i + 1) * LH, fontFamily: mono, fontSize: fs, lineHeight: `${fs * 1.4}px`, whiteSpace: 'pre', color: C.text, opacity: col}}>{paintLean(t, 'sg' + i)}</div>) : null}
    {S.on('easier') ? <Lab x={X + sigW(SIG_SUCC) + 50} y={Y + 6} s={28} c={C.green} o={S.ease('easier', 12)}>no effects: easier to reason about{S.on('bugs') ? <span style={{opacity: S.ease('bugs', 10)}}> · fewer bugs</span> : null}</Lab> : null}
    {/* evaluate and execute, pushed apart */}
    {why > 0 ? <div style={{opacity: why}}>
      <div style={{position: 'absolute', left: lerp(1470, 1330, apart), top: 380, width: 180, height: 60, borderRadius: 30, background: rgba(C.blue, 0.16), border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.blue}}>evaluate</div>
      <div style={{position: 'absolute', left: lerp(1650, 1650, apart), top: 380, width: 180, height: 60, borderRadius: 30, background: rgba(C.gold, 0.16), border: `2.5px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.gold}}>execute</div>
      <div style={{position: 'absolute', left: 1578, top: 356 + 54 * (1 - apart), width: 4, height: 108 * apart, background: rgba(C.text, 0.5), borderRadius: 2}} />
    </div> : null}
    {/* the two reasons */}
    {n > 0 ? <>
      <Lab x={X} y={680} s={40} c={C.dim} o={n}>1.</Lab>
      <Lab x={X} y={770} s={40} c={C.dim} o={n}>2.</Lab>
    </> : null}
    {S.on('first') ? <Lab x={X + 56} y={680} s={40} wt={600} c={C.text} o={S.ease('first', 14)}>the type says which functions can have effects</Lab> : null}
    {S.on('mention') ? <Lab x={X + 56} y={770} s={40} wt={600} c={C.text} o={S.ease('mention', 14)}>an action can be mentioned without being run</Lab> : null}
    {S.on('control') ? <Lab x={X + 56} y={836} s={30} c={C.violet} o={S.ease('control', 12)}>so ordinary functions can be control structures</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 twice
// The catapult: Matter.js arm on a pinned pivot with a counterweight, released from its loaded angle; the ball leaves the cup
// when the arm reaches the stop. One bake, played once per `action` line of twice.
const A0 = -24, STOP = 100, NB = 70;
type Shot = {arm: number[]; ball: ({x: number; y: number} | null)[]; rel: number};
let SHOT: Shot | null = null;
const bakeShot = (): Shot => {
  if (SHOT) return SHOT;
  const {Engine, Bodies, Body, Composite, Constraint} = Matter;
  (Matter.Common as any)._seed = 7;
  const e = Engine.create();
  const P = {x: CATA.pivX, y: CATA.pivY}, L = CATA.arm + CATA.back, off = (CATA.arm - CATA.back) / 2;
  const rect = Bodies.rectangle(P.x + off, P.y, L, 12, {density: 0.002, collisionFilter: {group: -1}});
  const weight = Bodies.circle(P.x - CATA.back, P.y, 22, {density: 0.03, collisionFilter: {group: -1}});
  const arm = Body.create({parts: [rect, weight], frictionAir: 0.004, collisionFilter: {group: -1}});
  const pin = Constraint.create({pointA: {...P}, bodyB: arm, pointB: {x: P.x - arm.position.x, y: P.y - arm.position.y}, stiffness: 1, length: 0});
  Composite.add(e.world, [arm, pin]);
  Body.rotate(arm, (A0 * Math.PI) / 180 + Math.PI, P);
  const STEPS = 4, dt = 1000 / 30 / STEPS, ts = dt / (1000 / 60);
  const tip = () => { const a = arm.angle - Math.PI; return {x: P.x - Math.cos(a) * (CATA.arm + 8), y: P.y - Math.sin(a) * (CATA.arm + 8)}; };
  let ball: any = null, rel = -1, stopped = false;
  const out: Shot = {arm: [], ball: [], rel: -1};
  for (let k = 0; k < NB; k++) {
    out.arm.push(((arm.angle - Math.PI) * 180) / Math.PI);
    out.ball.push(ball ? {x: ball.position.x, y: ball.position.y} : null);
    for (let j = 0; j < STEPS; j++) {
      const before = tip();
      Engine.update(e, dt);
      if (!stopped && ((arm.angle - Math.PI) * 180) / Math.PI >= STOP) {
        stopped = true;
        Body.setAngularVelocity(arm, 0);
        Body.setStatic(arm, true);
        const now = tip();
        ball = Bodies.circle(now.x, now.y, 13, {frictionAir: 0, collisionFilter: {group: -1}});
        Composite.add(e.world, ball);
        Body.setVelocity(ball, {x: (now.x - before.x) / ts, y: (now.y - before.y) / ts});
        rel = k + 1;
      }
    }
  }
  out.rel = rel;
  SHOT = out;
  return out;
};
const SHOTS = TWICE.split('\n').filter(l => l.trim() === 'action').length; // two
export const S0202: React.FC = () => {
  const S = useS();
  const shot = useMemo(bakeShot, []);
  const CARD = {x: 70, y: 220, s: 30, w: 860};
  const g = leanGeom(CARD.x, CARD.y, CARD.s);
  const lines = [...TWICE.split('\n'), '', TWICE_CHECK, TWICE_EVAL];
  // the catapult: beside the code, then slid into the action slot
  const SLOT = {x: 100, y: 606, w: 700, h: 390};
  const slide = S.ease('nothing', 30);
  const CS = 1.25;
  const CX = lerp(1300, SLOT.x + 430, slide), CY = lerp(640, SLOT.y + SLOT.h - 36, slide);
  // the reply the shots land in
  const OUT = {x: 1320, y: 560, w: 420, s: 32};
  // shots: release frames, reset after each
  const R = Array.from({length: SHOTS}, (_, j) => S.at('run', 6 + j * 44));
  const LAND = 24; // frames from leaving the cup to landing
  let armDeg = A0, latched = 1, loaded = true; let ballFx = null as {x: number; y: number; o: number} | null;
  R.forEach((r0, j) => {
    const k = S.f - r0;
    if (k < 0) return;
    const reset0 = shot.rel + LAND + 4, reset1 = reset0 + 14;
    if (k < reset0) { armDeg = shot.arm[Math.min(NB - 1, k)]; latched = 1 - cl01(k / 4); loaded = false; }
    else { const t = smooth((k - reset0) / (reset1 - reset0)); armDeg = lerp(shot.arm[NB - 1], A0, t); latched = k >= reset1 ? 1 : 0; loaded = k >= reset1; }
    // the ball in flight, steered onto its line in the reply (physics for the flight, the landing computed)
    if (k >= shot.rel && k <= shot.rel + LAND) {
      const map = (b: {x: number; y: number}) => ({x: CX + CS * b.x, y: CY + CS * b.y});
      const p = map(shot.ball[Math.min(NB - 1, k)]!), pl = map(shot.ball[Math.min(NB - 1, shot.rel + LAND)]!);
      const tgt = target(j);
      const w = smooth((k - shot.rel) / LAND);
      ballFx = {x: p.x + (tgt.x - pl.x) * w, y: p.y + (tgt.y - pl.y) * w, o: k > shot.rel + LAND - 4 ? (shot.rel + LAND - k) / 4 : 1};
    }
  });
  function target(j: number) { return {x: OUT.x + OUT.s * 0.7 + 30, y: OUT.y + OUT.s * 0.4 + 26 + OUT.s * 0.2 + (j + 0.5) * OUT.s * 1.45}; }
  const landF = (j: number) => R[j] + shot.rel + LAND - 2;
  const cup = cupAt(CX, CY, CS, armDeg);
  const enter = S.sp('code', 6, {damping: 16});
  const ballLab = S.ease('give', 12);
  const big = S.ease('itself', 16);
  return (<>
    <H at="code" color={C.blue}>twice</H>
    <LeanCard x={CARD.x} y={CARD.y} w={CARD.w} s={CARD.s} at="code" lines={[...lines.slice(0, 3), {t: '', at: 'itself'}, {t: lines[4], at: 'itself'}, {t: lines[5], at: 'run'}]}
      hl={[{at: 'body', a: 2, b: 3, c: C.violet, until: 'give'}, {at: 'run', a: 6, b: 6, c: C.gold}]}
      marks={[{at: 'takes', line: 1, a: 11, b: 28, c: C.teal, out: 'body'}, {at: 'returns', line: 1, a: 31, b: 38, c: C.teal, out: 'body'}]} />
    <Info x={960} y={CARD.y} w={700} s={28} at="itself" d={8} lines={[TWICE_CHECK_OUT]} />
    {/* the action slot, then the bigger card round it */}
    {S.on('nothing') ? <div style={{position: 'absolute', left: SLOT.x, top: SLOT.y, width: SLOT.w, height: SLOT.h, borderRadius: 22, border: `3px dashed ${rgba(C.teal, 0.7)}`, background: rgba(C.teal, 0.05), opacity: S.ease('nothing', 10)}}>
      <div style={{position: 'absolute', left: 22, top: 14, fontFamily: mono, fontSize: 28, color: C.text}}>action <span style={{color: C.dim}}>:</span> <span style={{color: C.teal}}>IO Unit</span></div>
    </div> : null}
    {big > 0 ? <div style={{position: 'absolute', left: SLOT.x - 30, top: SLOT.y - 70, width: SLOT.w + 60, height: SLOT.h + 90, borderRadius: 28, border: `3px solid ${rgba(C.blue, 0.8)}`, opacity: big, transform: `scale(${0.96 + 0.04 * big})`}}>
      <div style={{position: 'absolute', left: 24, top: 14, fontFamily: mono, fontSize: 30, whiteSpace: 'pre'}}>{paintLean('twice (IO.println "shy") : IO Unit', 'bg')}</div>
    </div> : null}
    {/* the catapult and its ball */}
    <Svg style={{opacity: Math.min(1, enter * 1.5)}}>
      <Catapult x={CX} y={CY + (1 - enter) * 40} s={CS} armDeg={armDeg} latched={latched} />
      {loaded ? <circle cx={cup.x} cy={cup.y - 4} r={15} fill={C.gold} stroke="#9a6a1e" strokeWidth={3} /> : null}
      {ballFx ? <circle cx={ballFx.x} cy={ballFx.y} r={15} fill={C.gold} stroke="#9a6a1e" strokeWidth={3} opacity={ballFx.o} /> : null}
    </Svg>
    {ballLab > 0 && loaded && !S.on('run') ? <div style={{position: 'absolute', left: cup.x - 30, top: cup.y - 84, opacity: ballLab, fontFamily: mono, fontSize: 26, whiteSpace: 'pre', background: rgba(C.bg, 0.85), border: `2px solid ${rgba(C.teal, 0.7)}`, borderRadius: 10, padding: '3px 12px'}}>{paintLean('IO.println "shy"', 'bl')}</div> : null}
    {/* the reply: each shot lands as a line */}
    <Info x={OUT.x} y={OUT.y} w={OUT.w} s={OUT.s} at="run" lines={Array.from({length: SHOTS}, (_, j) => ({t: SHY, at: landF(j)}))} />
  </>);
};

// ------------------------------------------------------------------ S0203 #eval runs actions
const EV = {x: 70, y: 220, s: 26, w: 700};
export const S0203: React.FC = () => {
  const S = useS();
  const g = leanGeom(EV.x, EV.y, EV.s);
  const L = EVAL_CODE.split('\n');
  // the rechecked flashes, at uneven moments, each re-setting the rolling reply
  const flashes = [S.at('again', 6), S.at('writes', 4)];
  const flash = flashes.reduce((m, f0) => Math.max(m, interpolate(S.f, [f0, f0 + 4, f0 + 22], [0, 1, 0], CL)), 0);
  const reset = flashes.reduce((m, f0) => Math.min(m, S.f >= f0 && S.f < f0 + 20 ? cl01((S.f - f0 - 8) / 10) : 1), 1);
  const MON = {x: 1420, y: 600, w: 380};
  const sc = monScreen(MON.x, MON.y, MON.w);
  const bars = S.ease('empty', 22);
  const RI = {x: 800, y: g.line(4) - 20, w: 360, s: 28};
  const AI = {x: 800, y: g.line(11) - 30, w: 480, s: 28};
  const brX = AI.x + AI.s * 0.7 + 2 + 11 * AI.s * 0.6, brY = AI.y + AI.s * 0.4 + 26 + AI.s * 0.2;
  return (<>
    <H at="seen" color={C.blue}><span style={{fontFamily: MONO}}>#eval</span> runs actions</H>
    <LeanCard x={EV.x} y={EV.y} w={EV.w} s={EV.s} at="seen" lines={L}
      hl={[{at: 'exec', a: 5, b: 5, c: C.gold, until: 'limits'}, {at: 'limits', a: 12, b: 12, c: C.gold}]}
      marks={[{at: 'shown', line: 1, a: 14, b: 20, c: C.teal, out: 'limits'}]} />
    {/* the usual case: an expression's value */}
    <Info x={1300} y={220} w={420} s={28} at="value" title="usually" lines={[EVAL12, {t: THREE, c: C.gold}]} />
    {S.on('text') ? <Lab x={1300} y={392} w={540} s={26} c={C.teal} o={S.ease('text', 12)} style={{lineHeight: 1.3}}>an I-O action has no text form, so it is executed</Lab> : null}
    {S.on('unit') ? <Lab x={RI.x} y={RI.y - 46} s={24} c={C.dim} o={S.ease('unit', 12)}>Unit result: nothing more shown</Lab> : null}
    {/* rollDie's replies */}
    <div style={{opacity: reset}}>
      <Info x={RI.x} y={RI.y} w={RI.w} s={RI.s} at="prints" lines={[ROLLING, {t: FOUR, at: 'four', c: C.gold}]} />
    </div>
    {/* askName and the standard-input monitor */}
    {S.on('stdin') ? <>
      <MonitorBody x={MON.x} y={MON.y} w={MON.w} />
      <Fx x={sc.x} y={sc.y} w={sc.w} h={sc.h} effects={bars > 0.01 ? [tvSignalOff({amount: bars})] : []}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'radial-gradient(ellipse at 50% 40%, #6c7380, #3f444d)'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: sc.h / 2 - 18, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: '#d8dce3', opacity: 0.6 + 0.4 * Math.sin(S.f / 6)}}>waiting…</div>
        </div>
      </Fx>
      <Lab x={MON.x} y={MON.y - 44} w={MON.w} center s={26} c={C.text} o={S.ease('stdin', 12)}>standard input</Lab>
    </> : null}
    <Info x={AI.x} y={AI.y} w={AI.w} s={AI.s} at="empty" d={10} lines={[TYPED]} />
    {S.on('empty', 16) ? <div style={{position: 'absolute', left: brX - 6, top: brY - 2, width: 2 * AI.s * 0.6 + 12, height: AI.s * 1.45 + 4, borderRadius: 10, border: `3px solid ${C.gold}`, transform: `scale(${S.sp('empty', 16)})`}} /> : null}
    {/* rechecked */}
    {flash > 0 ? <div style={{position: 'absolute', left: EV.x + EV.w - 190, top: EV.y - 22, padding: '4px 14px', borderRadius: 10, background: rgba(C.gold, 0.9 * flash), fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg}}>rechecked</div> : null}
    {S.on('again') ? <Illus x={EV.x} y={g.line(13) + 24} t="for example" /> : <Illus x={EV.x} y={g.line(13) + 24} t="for example" o={S.ease('seen', 12, 10)} />}
  </>);
};

// ------------------------------------------------------------------ S0204 Any number of times
const NT = {x: 70, y: 220, s: 30, w: 860};
export const S0204: React.FC = () => {
  const S = useS();
  const g = leanGeom(NT.x, NT.y, NT.s);
  const lines = [...NTIMES.split('\n'), '', NTIMES_EVAL, PURE_CHECK];
  // the dial: 0 for the base case, then 3 running down to 0
  const O = S.at('once'), Rr = S.at('rest');
  const steps = [O + 4, Rr + 2, Rr + 20];          // each `action` executed: Hello printed, dial turns down
  const base = Rr + 38;                              // the first arm reached: pure () hands back ()
  let turn = 0;
  if (S.on('succ')) turn = 3 - steps.reduce((a, f0) => a + smooth((S.f - f0) / 10), 0);
  const zero = S.ease('zero', 14);
  // pure (): slides in, closes, hands back a gold ()
  const pin = S.ease('zero', 18, 10), close = S.ease('pure', 14), give = S.ease('pure', 16, 12);
  const aside = S.ease('boring', 24);
  const again = S.on('rest') ? interpolate(S.f, [base, base + 6, base + 26], [0, 1, 0], CL) : 0;
  const PX = lerp(1180, 1000, aside), PY = lerp(560, 650, aside);
  const hl = [
    {at: 'zero', a: 2, b: 2, c: C.violet, until: 'succ'},
    {at: 'succ', a: 3, b: 5, c: C.violet, until: base},
    {at: base, a: 2, b: 2, c: C.violet, until: 'three'},
    {at: 'three', a: 7, b: 7, c: C.gold},
  ];
  return (<>
    <H at="code" color={C.blue}>Any number of times</H>
    <LeanCard x={NT.x} y={NT.y} w={NT.w} s={NT.s} at="code" lines={lines} hl={hl}
      marks={[{at: 'nt', line: 1, a: 11, b: 28, c: C.teal, out: 'zero'}, {at: 'nt', line: 1, a: 32, b: 35, c: C.teal, out: 'zero'}]} />
    <Info x={NT.x} y={g.line(9) + 20} w={500} s={28} at="returns" lines={[PURE_CHECK_OUT]} />
    {/* the dial */}
    {zero > 0 ? <Svg style={{opacity: zero}}><Dial x={1120} y={380} r={100} max={3} turn={turn} label="times left" lit={S.on('succ') ? 1 : 0} /></Svg> : null}
    {/* the pure () card */}
    {pin > 0 ? <div style={{position: 'absolute', left: PX, top: PY, width: 220 - 60 * aside, height: 120 - 30 * aside, opacity: Math.min(1, pin * 1.5) * (1 - 0.45 * aside), transform: `translateX(${(1 - pin) * 120}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(180deg, #232a33, #1a1f27)', border: `2px solid ${rgba(C.teal, 0.6 + 0.4 * again)}`, borderLeft: `8px solid ${C.teal}`, boxShadow: `0 12px 26px rgba(0,0,0,0.45)${again > 0 ? `, 0 0 ${26 * again}px ${rgba(C.teal, 0.5)}` : ''}`}} />
      {/* its lid, closing softly */}
      <div style={{position: 'absolute', left: 8, right: 0, top: 0, height: '50%', transformOrigin: '50% 0', transform: `perspective(500px) rotateX(${-70 * (1 - close)}deg)`, borderRadius: '14px 14px 0 0', background: rgba(C.teal, 0.12), borderBottom: `2px solid ${rgba(C.teal, 0.4)}`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: '50%', transform: 'translateY(-50%)', textAlign: 'center', fontFamily: mono, fontSize: 32 - 8 * aside, whiteSpace: 'pre', opacity: 1 - aside}}>{paintLean('pure ()', 'pc')}</div>
    </div> : null}
    {give > 0 ? <div style={{position: 'absolute', left: lerp(1180 + 230, 1000 + 180, aside), top: lerp(585, 665, aside), fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.gold, opacity: Math.min(1, give * 2), transform: `translateX(${(1 - give) * -40}px) scale(${1 + 0.3 * again})`}}>()</div> : null}
    {S.on('nothing') ? <Lab x={1180} y={710} s={26} c={C.dim} o={S.ease('nothing', 12) * (1 - aside)}>no effects, returns ()</Lab> : null}
    {/* each executed action prints */}
    <Info x={1320} y={330} w={420} s={30} at={steps[0]} lines={HELLO3.split('\n').map((t, i) => ({t, at: steps[i]}))} />
  </>);
};
