// "One at a time": a slow path drawn as a map, one connection stuck behind another, and three slow requests.
import React, {useMemo} from 'react';
import RAPIER from '@dimforge/rapier3d-compat';
import {curves} from '@remotion/effects/curves';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, CompilerMessage} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Browser, Token, TokenKind} from '../shop';
import {mono, lerp, cl01, path, Mark} from '../world';
import {useBaked, roughGen as rg, RoughShape} from '../gallery';
import {MATCH, E0308_HEAD, E0308_SPAN, E0308_HELP, SLEEP_TIME, T_5, T_10, T_15} from '../code';

const PENCIL = '#e6e1d3';
const harness = (t: string) => t.replace(/^--- /, '');     // the check script's timing line, without its marker

// ------------------------------------------------------------------ S0601 A slow path (Rough.js map)
const MC = {x: 400, y: 470};                                // the crossroads
const LEGY = (k: number) => 780 - 64 * (k - 1);             // the hairpin road's six legs, k = 1..6
const XL = 560, XR = 840, HR = 32;
const ROAD_A = `M${MC.x},${MC.y} C480,440 600,380 742,348`;
const ROAD_B = (() => {
  let d = `M${MC.x},${MC.y} C440,560 470,700 520,${LEGY(1)} L${XR},${LEGY(1)}`;
  for (let k = 1; k <= 5; k++) {
    const right = k % 2 === 1;
    d += right ? ` A${HR},${HR} 0 0 0 ${XR},${LEGY(k + 1)}` : ` A${HR},${HR} 0 0 1 ${XL},${LEGY(k + 1)}`;
    d += k < 5 ? ` L${right ? XL : XR},${LEGY(k + 1)}` : ` L800,${LEGY(6)} L800,364`;
  }
  return d;
})();
const ROAD_C = `M${MC.x},${MC.y} C360,560 300,640 272,734`;
const ENTRY = `M70,${MC.y} L${MC.x},${MC.y}`;
const TURN_AT = [0.31, 0.47, 0.63, 0.79, 0.95];            // where along the hairpin road each bend is finished
const HOUSE = {x: 740, y: 292, w: 120, h: 70};
export const S0601: React.FC = () => {
  const S = useS();
  const o = (seed: number, extra = {}) => ({seed, roughness: 1.3, bowing: 1.2, stroke: PENCIL, strokeWidth: 3.5, ...extra});
  const D = useMemo(() => ({
    entry: rg.path(ENTRY, o(1, {strokeWidth: 70, stroke: rgba(PENCIL, 0.16), roughness: 0.6})),
    entryEdge: [rg.line(70, MC.y - 35, MC.x - 30, MC.y - 35, o(2)), rg.line(70, MC.y + 35, MC.x - 30, MC.y + 35, o(3))],
    bandA: rg.path(ROAD_A, o(4, {strokeWidth: 26, stroke: rgba(PENCIL, 0.2), roughness: 0.5})),
    lineA: rg.path(ROAD_A, o(5)),
    bandB: rg.path(ROAD_B, o(6, {strokeWidth: 26, stroke: rgba(PENCIL, 0.2), roughness: 0.5})),
    lineB: rg.path(ROAD_B, o(7)),
    bandC: rg.path(ROAD_C, o(8, {strokeWidth: 26, stroke: rgba(PENCIL, 0.2), roughness: 0.5})),
    lineC: rg.path(ROAD_C, o(9)),
    cross: rg.circle(MC.x, MC.y, 54, o(10, {fill: rgba(C.gold, 0.5), fillStyle: 'hachure', hachureGap: 7})),
    house: rg.rectangle(HOUSE.x, HOUSE.y, HOUSE.w, HOUSE.h, o(11, {fill: rgba(C.teal, 0.55), fillStyle: 'hachure', hachureGap: 9})),
    roof: rg.polygon([[HOUSE.x - 12, HOUSE.y], [HOUSE.x + HOUSE.w / 2, HOUSE.y - 50], [HOUSE.x + HOUSE.w + 12, HOUSE.y]], o(12, {fill: rgba(C.red, 0.45), fillStyle: 'hachure', hachureGap: 8})),
    door: rg.rectangle(HOUSE.x + 46, HOUSE.y + 28, 28, 42, o(13)),
    bar: rg.rectangle(238, 744, 72, 16, o(14, {fill: rgba(C.red, 0.7), fillStyle: 'zigzag', hachureGap: 6})),
    post: rg.line(155, 690, 155, 790, o(15)),
    board: rg.rectangle(80, 648, 150, 44, o(16, {fill: rgba(PENCIL, 0.12), fillStyle: 'solid'})),
    tick: [rg.line(700, LEGY(1) - 16, 700, LEGY(1) + 16, o(17)), rg.line(724, LEGY(1) - 16, 724, LEGY(1) + 16, o(18))],
    cart: rg.rectangle(0, 0, 124, 62, o(19, {fill: rgba(C.gold, 0.75), fillStyle: 'hachure', hachureGap: 6})),
    wheel: [rg.circle(26, 64, 22, o(20)), rg.circle(98, 64, 22, o(21))],
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), []);
  const tA = S.ease('slow', 50, 24), tB = S.lin('sleep', 130), tC = S.ease('match', 50);
  // the String cart: rolls up to the crossroads, can't fit the &str-wide roads, and is turned back
  const cartIn = S.ease('wont', 60), cartBack = S.ease('err', 40);
  const shake = S.on('leave') && !S.on('leave', 16) ? Math.sin((S.f - S.at('leave')) * 2.2) * 5 : 0;
  const cartX = lerp(lerp(72, MC.x - 30 - 124, cartIn), 72, cartBack) + shake;
  const labelO = (k: string, d = 0) => S.ease(k, 12, d);
  return (<>
    <H at="slow" color={C.gold}>A slow path</H>
    <Svg>
      <RoughShape d={D.entry} t={S.ease('slow', 20)} />
      {D.entryEdge.map((d, i) => <RoughShape key={i} d={d} t={S.ease('slow', 20, 4)} />)}
      <RoughShape d={D.bandA} t={tA} /><RoughShape d={D.lineA} t={tA} />
      <RoughShape d={D.house} t={S.ease('slow', 24, 60)} ft={S.ease('slow', 24, 70)} />
      <RoughShape d={D.roof} t={S.ease('slow', 20, 66)} ft={S.ease('slow', 20, 76)} />
      <RoughShape d={D.door} t={S.ease('slow', 12, 80)} />
      {S.on('sleep') ? <><RoughShape d={D.bandB} t={tB} /><RoughShape d={D.lineB} t={tB} /></> : null}
      {S.on('match') ? <><RoughShape d={D.bandC} t={tC} /><RoughShape d={D.lineC} t={tC} />
        <RoughShape d={D.bar} t={S.ease('match', 14, 40)} ft={S.ease('match', 14, 46)} />
        <RoughShape d={D.post} t={S.ease('match', 12, 44)} />
        <RoughShape d={D.board} t={S.ease('match', 14, 50)} ft={S.ease('match', 10, 56)} /></> : null}
      <RoughShape d={D.cross} t={S.ease('slow', 16, 6)} ft={S.ease('slow', 16, 14)} />
      {S.on('lit') ? D.tick.map((d, i) => <RoughShape key={i} d={d} t={S.ease('lit', 10, i * 6)} />) : null}
      {/* the String cart */}
      {S.on('wont') ? <g transform={`translate(${cartX},${MC.y - 46})`} opacity={cl01(cartIn * 3) * (1 - 0.6 * cartBack)}>
        <RoughShape d={D.cart} /><RoughShape d={D.wheel[0]} /><RoughShape d={D.wheel[1]} />
        <text x={62} y={40} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill={C.bg} stroke={PENCIL} strokeWidth={5} paintOrder="stroke">String</text>
      </g> : null}
      {/* where the cart jams: the String is wider than any road out */}
      {S.on('leave') ? <g opacity={S.ease('leave', 10) * (1 - S.ease('err', 20))}>
        <path d={`M${MC.x - 34},${MC.y - 40} L${MC.x - 14},${MC.y - 20} M${MC.x - 14},${MC.y - 40} L${MC.x - 34},${MC.y - 20}`} stroke={C.red} strokeWidth={5} strokeLinecap="round" />
      </g> : null}
    </Svg>
    {/* map labels: kept off the roads */}
    <Lab x={MC.x - 44} y={MC.y - 88} s={26} mono c={C.gold} o={labelO('slow', 20)}>match</Lab>
    <Lab x={548} y={356} s={26} mono c={PENCIL} o={labelO('slow', 50)}>/</Lab>
    <Lab x={HOUSE.x - 10} y={HOUSE.y - 92} w={HOUSE.w + 20} center s={24} mono c={C.teal} o={labelO('slow', 80)}>hello.html</Lab>
    {S.on('sleep') ? <Lab x={540} y={LEGY(1) + 18} s={26} mono c={PENCIL} o={labelO('sleep', 10)}>/sleep</Lab> : null}
    {TURN_AT.map((u, k) => {
      const right = k % 2 === 0, yc = LEGY(k + 1) - HR;
      const o2 = cl01((tB - u) * 20);
      return o2 > 0 ? <div key={k} style={{position: 'absolute', left: right ? XR - 92 : XL + 20, top: yc - 13, width: 70, textAlign: right ? 'right' : 'left', fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.gold, opacity: o2}}>{k + 1} s</div> : null;
    })}
    {S.on('match') ? <Lab x={338} y={618} s={28} mono c={PENCIL} o={labelO('match', 30)}>_</Lab> : null}
    {S.on('match', 56) ? <div style={{position: 'absolute', left: 80, top: 648, width: 150, height: 44, lineHeight: '44px', textAlign: 'center', fontFamily: mono, fontSize: 22, fontWeight: 700, color: C.red, opacity: S.ease('match', 10, 56)}}>404.html</div> : null}
    {S.on('lit') ? <Lab x={668} y={LEGY(1) + 18} s={24} mono c={C.teal} o={labelO('lit', 12)}>&amp;str</Lab> : null}
    {S.on('leave', 6) ? <Lab x={80} y={MC.y + 56} s={24} c={C.red} o={S.ease('leave', 12, 6) * (1 - S.ease('err', 20, 30))}>too wide for every road</Lab> : null}
    {/* the code */}
    <RustCard code={MATCH} x={910} y={236} s={22} at="match" hl={[
      {line: 0, at: 'match', d: 10, from: 30, to: 35, color: C.gold, out: 'slice'},
      {line: 0, at: 'slice', from: 36, to: 53, color: C.violet, out: 'lit'},
      {line: 1, at: 'lit', from: 4, to: 20, color: C.teal},
      {line: 2, at: 'lit', d: 6, from: 4, to: 25, color: C.teal},
    ]}>
      {S.on('amp') ? [[36, 1], [49, 4]].map(([c, n], i) => <Mark key={i} x={32 + c * 13.2 - 3} y={22} w={n * 13.2 + 6} h={33} p={S.ease('amp', 10, i * 8) * (1 - S.ease('lit', 10))} c={C.gold} />) : null}
      {S.on('leave') ? [[36, 1], [49, 4]].map(([c, n], i) => <React.Fragment key={i}>
        <Mark x={32 + c * 13.2 - 3} y={22} w={n * 13.2 + 6} h={33} p={S.ease('leave', 10, i * 6)} c={C.red} />
        <div style={{position: 'absolute', left: 32 + c * 13.2 - 3, top: 22 + 16, width: (n * 13.2 + 6) * S.ease('leave', 10, i * 6 + 4), height: 3, background: C.red}} />
      </React.Fragment>) : null}
    </RustCard>
    <CompilerMessage x={910} y={580} s={22} at="err" text={[...E0308_HEAD.split('\n'), ...E0308_SPAN.split('\n').slice(2), ...E0308_HELP.split('\n').filter((_, i) => i >= 2)].join('\n')} />
    {S.on('err', 20) ? <Illus x={910} y={836} t="output trimmed" o={S.ease('err', 10, 20)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Stuck behind (Rapier marble run)
// The accept loop as a single-file track. Physics in metres (y up); 200 px to the metre.
const PXM = 200;
const TRK: [number, number][] = [[120, 300], [720, 540], [1180, 620], [1640, 780], [1840, 780]];
const ACC = {x: 720, up: 540 - 42, h: 42, drop: 96};       // the accept stop: a bar that drops to let one in
const GATE = {x: 1180, up: 620 - 48, h: 48, drop: 110};    // the gate at handle_connection's end
const MR = 30;                                              // marble radius, px
type Spawn = {f: number; kind: TokenKind};
type Bake = {pos: ({x: number; y: number; a: number} | null)[][]; acc: number[]; gate: number[]; arrive: number[]};
let BAKE: {key: string; p: Promise<Bake>} | null = null;
const bakeRun = async (spawns: Spawn[], five: number, n: number): Promise<Bake> => {
  await RAPIER.init();
  const w = new RAPIER.World({x: 0, y: -9.81, z: 0});
  w.timestep = 1 / 120;
  const W = (x: number, y: number) => ({x: x / PXM, y: (1080 - y) / PXM, z: 0});
  const rotZ = (a: number) => ({x: 0, y: 0, z: Math.sin(a / 2), w: Math.cos(a / 2)});
  const plank = (a: [number, number], b: [number, number], th = 16) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    const nx = -dy / L, ny = dx / L;                        // screen normal, pointing down
    const cx = (a[0] + b[0]) / 2 + nx * th / 2, cy = (a[1] + b[1]) / 2 + ny * th / 2;
    w.createCollider(RAPIER.ColliderDesc.cuboid((L / 2 + 8) / PXM, th / 2 / PXM, 0.4).setTranslation(W(cx, cy).x, W(cx, cy).y, 0).setRotation(rotZ(Math.atan2(-dy, dx))).setFriction(0.8).setRestitution(0.05));
  };
  for (let i = 0; i < TRK.length - 1; i++) plank(TRK[i], TRK[i + 1]);
  w.createCollider(RAPIER.ColliderDesc.cuboid(8 / PXM, 36 / PXM, 0.4).setTranslation(W(104, 268).x, W(104, 268).y, 0));      // back wall
  w.createCollider(RAPIER.ColliderDesc.cuboid(8 / PXM, 60 / PXM, 0.4).setTranslation(W(1848, 730).x, W(1848, 730).y, 0));    // end wall
  const bar = (x: number, upY: number, h: number) => {
    const b = w.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(W(x, upY).x, W(x, upY).y, 0));
    w.createCollider(RAPIER.ColliderDesc.cuboid(7 / PXM, h / PXM, 0.4).setFriction(0.2), b);
    return b;
  };
  const acc = bar(ACC.x, ACC.up, ACC.h), gate = bar(GATE.x, GATE.up, GATE.h);
  let accOff = ACC.drop, gateOff = 0, accTarget = ACC.drop, gateTarget = 0;   // the accept stop starts open
  let gateDownAt = -1;
  const balls: (RAPIER.RigidBody | null)[] = spawns.map(() => null);
  const out: Bake = {pos: [], acc: [], gate: [], arrive: spawns.map(() => -1)};
  const px = (b: RAPIER.RigidBody) => { const t = b.translation(); return {x: t.x * PXM, y: 1080 - t.y * PXM}; };
  for (let f = 0; f < n; f++) {
    spawns.forEach((s, i) => {
      if (s.f !== f) return;
      const p = W(176, 270);
      const b = w.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(p.x, p.y, 0).setCcdEnabled(true).enabledTranslations(true, true, false).enabledRotations(false, false, true).setLinearDamping(0.15).setAngularDamping(0.1));
      w.createCollider(RAPIER.ColliderDesc.ball(MR / PXM).setFriction(0.7).setRestitution(0.08).setDensity(1), b);
      balls[i] = b;
    });
    const xs = balls.map(b => b ? px(b).x : -1);
    const inSection = xs.filter(x => x > ACC.x + 8 && x < GATE.x + MR).length;
    // one connection at a time: the stop closes behind a marble that has gone in, and opens when the section is empty
    if (accTarget > 0 && xs.some(x => x > ACC.x + MR + 14 && x < GATE.x)) accTarget = 0;
    if (accTarget === 0 && inSection === 0) accTarget = ACC.drop;
    // handle_connection: the first marble is held 5 s; the gate stays down until the one behind it is through
    if (f === five) { gateTarget = GATE.drop; gateDownAt = f; }
    if (gateDownAt >= 0 && gateTarget > 0 && f > gateDownAt + 20 && inSection === 0 && xs.filter(x => x > GATE.x).length >= 2) gateTarget = 0;
    xs.forEach((x, i) => { if (out.arrive[i] < 0 && x > GATE.x - MR - 40) out.arrive[i] = f; });
    out.pos.push(balls.map(b => { if (!b) return null; const p = px(b), r = b.rotation(); return {x: p.x, y: p.y, a: 2 * Math.atan2(r.z, r.w)}; }));
    out.acc.push(accOff); out.gate.push(gateOff);
    for (let k = 0; k < 4; k++) {
      accOff += Math.sign(accTarget - accOff) * Math.min(Math.abs(accTarget - accOff), 3);
      gateOff += Math.sign(gateTarget - gateOff) * Math.min(Math.abs(gateTarget - gateOff), 3.5);
      acc.setNextKinematicTranslation(W(ACC.x, ACC.up + accOff));
      gate.setNextKinematicTranslation(W(GATE.x, GATE.up + gateOff));
      w.step();
    }
  }
  w.free();
  return out;
};
const TL = {x: 330, y: 846, w: 1100, lane: 58};            // the time-line at the bottom: 0..5 s
export const S0602: React.FC = () => {
  const S = useS();
  const spawns: Spawn[] = useMemo(() => [
    {f: S.at('sleep'), kind: 'sleep'}, {f: S.at('after'), kind: 'root'},
    {f: S.at('keep'), kind: 'sleep'}, {f: S.at('keep', 12), kind: 'root'}, {f: S.at('keep', 24), kind: 'other'},
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ], []);
  const five = S.at('five'), N = S.dur + 4;
  const B = useBaked(() => {
    const key = JSON.stringify([spawns, five, N]);
    if (!BAKE || BAKE.key !== key) BAKE = {key, p: bakeRun(spawns, five, N)};
    return BAKE.p;
  });
  if (!B) return null;
  const f = Math.max(0, Math.min(B.pos.length - 1, S.f));
  const pos = B.pos[f];
  // the gate's counter: seconds since the slow marble reached it (the first one is held exactly 5 s)
  const t0 = five - 150;
  const t1 = B.arrive[2] >= 0 ? B.arrive[2] : 1e9;
  const count = f >= t1 ? Math.floor((f - t1) / 30) : f >= t0 && f < five + 30 ? Math.min(5, Math.floor((f - t0) / 30)) : null;
  const trackD = 'M' + TRK.map(p => p.join(',')).join(' L');
  const accY = ACC.up + B.acc[f], gateY = GATE.up + B.gate[f];
  const inTray = (i: number) => pos[i] && pos[i]!.x > 1640;
  const timesO = S.ease('five', 14, 70);
  const lanes = S.ease('sat', 20);
  return (<>
    <H at="start" color={C.gold}>Stuck behind</H>
    <Svg>
      {/* the track */}
      <path d={trackD} fill="none" stroke="#2c313b" strokeWidth={22} strokeLinejoin="round" transform="translate(0,11)" />
      <path d={trackD} fill="none" stroke="#7c8698" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M104,234 L104,300`} stroke="#7c8698" strokeWidth={10} strokeLinecap="round" />
      <path d={`M1848,690 L1848,780`} stroke="#7c8698" strokeWidth={10} strokeLinecap="round" />
      {/* section bracket */}
      <path d={`M${ACC.x + 10},${432} L${ACC.x + 10},${418} L${GATE.x - 10},${418} L${GATE.x - 10},${432}`} fill="none" stroke={rgba(C.violet, 0.9)} strokeWidth={3} />
      {S.on('completely') ? <path d={`M${ACC.x + 10},${418} L${GATE.x - 10},${418}`} stroke={C.gold} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('completely', 30)} opacity={1 - S.ease('completely', 20, 60)} /> : null}
      {/* the accept stop and the gate (kinematic bars from the bake) */}
      <rect x={ACC.x - 7} y={accY - ACC.h} width={14} height={ACC.h * 2} rx={4} fill={C.teal} opacity={0.95} />
      <rect x={GATE.x - 7} y={gateY - GATE.h} width={14} height={GATE.h * 2} rx={4} fill={C.red} opacity={0.95} />
      {/* the track's top surface drawn again, so the bars sink out of sight behind it */}
      <path d={trackD} fill="none" stroke={C.bg} strokeWidth={26} strokeLinejoin="round" transform="translate(0,19)" />
      <path d={trackD} fill="none" stroke="#2c313b" strokeWidth={14} strokeLinejoin="round" transform="translate(0,11)" />
      <path d={trackD} fill="none" stroke="#7c8698" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      {/* the marbles */}
      {pos.map((p, i) => p ? <Token key={i} x={p.x} y={p.y} r={MR} kind={spawns[i].kind} rot={-p.a * 180 / Math.PI} dial={spawns[i].kind === 'sleep' && count !== null && ((i === 0 && f < five + 30) || i === 2) ? count : undefined} /> : null)}
      {/* the gate's counter */}
      <g transform={`translate(${GATE.x + 70},${520})`} opacity={S.ease('sleep', 14)}>
        <circle r={34} fill="#1b1e25" stroke={C.gold} strokeWidth={3} />
        <text y={10} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700} fill={C.gold}>{count === null ? '–' : `${count} s`}</text>
      </g>
    </Svg>
    <Lab x={330} y={590} s={24} c={C.teal} o={S.ease('start', 12)}>accept: lets one connection in</Lab>
    <Lab x={ACC.x + 10} y={372} w={GATE.x - ACC.x - 20} center s={24} mono c={C.violet} o={S.ease('start', 12)}>handle_connection</Lab>
    {S.on('one') ? <Lab x={ACC.x + 10} y={300} w={GATE.x - ACC.x - 20} center s={26} c={C.text} o={S.ease('one', 12)}>one thread, one connection at a time</Lab> : null}
    {/* times, in the tray */}
    {[0, 1].map(i => inTray(i) && timesO > 0 ? <div key={i} style={{position: 'absolute', left: pos[i]!.x - 50, top: pos[i]!.y - MR - 44, width: 100, textAlign: 'center', fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.gold, opacity: timesO}}>5 s</div> : null)}
    {S.on('five', 70) ? <Lab x={1560} y={600} s={22} c={C.dim} o={timesO}>{harness(SLEEP_TIME)}, each</Lab> : null}
    {/* the bottom time-line: / waited the whole 5 s, and took no time itself */}
    {lanes > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: lanes}}>
      {[{n: '/sleep', k: 0}, {n: '/', k: 1}].map(({n, k}) => {
        const y = TL.y + k * TL.lane;
        return <React.Fragment key={k}>
          <div style={{position: 'absolute', left: TL.x - 150, top: y, width: 130, textAlign: 'right', fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.text, lineHeight: '40px'}}>{n}</div>
          <div style={{position: 'absolute', left: TL.x, top: y + 4, width: TL.w * S.ease('sat', 30, k * 10), height: 32, borderRadius: 6,
            background: k === 0 ? rgba(C.teal, 0.75) : `repeating-linear-gradient(135deg, ${rgba(C.gold, 0.45)} 0 8px, ${rgba(C.gold, 0.12)} 8px 16px)`, border: k === 1 ? `2px solid ${rgba(C.gold, 0.8)}` : undefined}} />
          <div style={{position: 'absolute', left: TL.x + TL.w + 20, top: y, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: k === 0 ? C.teal : C.gold, lineHeight: '40px', opacity: S.ease('sat', 12, 30 + k * 10)}}>{k === 0 ? 'sleeping' : 'waiting'}</div>
        </React.Fragment>;
      })}
      {[0, 1, 2, 3, 4, 5].map(s => <div key={s} style={{position: 'absolute', left: TL.x + (TL.w * s) / 5 - 20, top: TL.y + 2 * TL.lane + 2, width: 40, textAlign: 'center', fontFamily: mono, fontSize: 21, color: C.dim}}>{s} s</div>)}
    </div> : null}
    {S.on('keep', 30) ? <Lab x={150} y={420} s={24} c={C.gold} o={S.ease('keep', 12, 30)}>everyone waits</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 Three slow ones (pause beat; curves)
const BW = 560, BH = 330, BX = [70, 680, 1290], BY = 290;
export const S0603: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  // the clock: frozen until "Fifteen seconds", then runs so each page lands on its own words
  const clock = path(S.f, [[S.at('fifteen'), 0], [S.at('five'), 5], [S.at('ten'), 10], [S.at('third'), 15]]);
  const g = S.gaps[0], g0 = g ? Math.round((g.at + 0.2) * 30) : 1e9, g1 = g ? g0 + Math.round(g.d * 30) : 1e9;
  const live = S.f < g0 ? S.f : S.f < g1 ? g0 : S.f - (g1 - g0);       // spinners stand still during the pause
  const lines = [T_5, T_10, T_15].map(harness);
  return (<>
    <H at="three" color={C.gold}>Three slow ones</H>
    {[0, 1, 2].map(k => {
      const due = 5 * (k + 1);
      const done = clock >= due;
      const back = done ? S.ease(['five', 'ten', 'third'][k], 12) : 0;
      const n = Math.min(Math.floor(clock), due - 1);               // whole seconds spent waiting so far
      const dark = 0.045 * n * (1 - back);
      const typed = S.lin('three', 16, 14 + k * 10) * 22;
      return <React.Fragment key={k}>
        <Fx x={BX[k]} y={BY} w={BW} h={BH} effects={[curves({points: [[0, 0], [0.5, Math.max(0.05, 0.5 - dark * 0.9)], [1, Math.max(0.1, 1 - dark)]], interpolation: 'smooth'})]} style={{opacity: S.ease('three', 12, k * 10) * (k < 3 ? 1 : dim)}}>
          <Browser x={0} y={0} w={BW} h={BH} url="127.0.0.1:7878/sleep" typed={typed} tab={done ? 'Hello!' : '127.0.0.1:7878/sleep'} page={done ? 'hello' : 'blank'} pageO={done ? back : 1}
            loading={!done && typed >= 20 ? (live - S.at('three', 30)) * 14 : undefined} />
        </Fx>
        <div style={{position: 'absolute', left: BX[k], top: BY - 46, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: S.ease('three', 12, k * 10) * dim}}>{['first', 'second', 'third'][k]}</div>
        {done ? <div style={{position: 'absolute', left: BX[k], top: BY + BH + 18, width: BW, textAlign: 'center', fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.gold, opacity: back}}>{lines[k]}</div> : null}
      </React.Fragment>;
    })}
    {/* the clock, once time runs */}
    {S.on('fifteen') ? <div style={{position: 'absolute', left: 860, top: 700, width: 200, textAlign: 'center', fontFamily: mono, fontSize: 44, fontWeight: 700, color: C.text, opacity: S.ease('fifteen', 10) * (1 - S.ease('waits', 12))}}>{Math.floor(clock)} s</div> : null}
    {S.on('third', 20) ? <Illus x={BX[2] + BW - 150} y={BY + BH + 66} t="for example" o={S.ease('third', 10, 20)} /> : null}
    {/* each waits for everyone ahead: one thread's time, laid end to end */}
    {S.on('waits') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('waits', 16)}}>
      {[0, 1, 2].map(k => {
        const x0 = 330, unit = 1100 / 15, y = 790 + k * 52;
        const solidX = lerp(x0 + unit * 5 * k, x0 + unit * 5 * k, 1);
        const lane = S.ease('thread', 24);
        return <React.Fragment key={k}>
          <div style={{position: 'absolute', left: x0 - 150, top: y, width: 130, textAlign: 'right', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, lineHeight: '38px', opacity: 1 - lane}}>{['first', 'second', 'third'][k]}</div>
          {k > 0 ? <div style={{position: 'absolute', left: x0, top: y + 4, width: unit * 5 * k * S.ease('waits', 24, k * 8) * (1 - lane), height: 30, borderRadius: 6, background: `repeating-linear-gradient(135deg, ${rgba(C.gold, 0.45)} 0 8px, ${rgba(C.gold, 0.12)} 8px 16px)`, border: `2px solid ${rgba(C.gold, 0.7)}`, opacity: 1 - lane}} /> : null}
          <div style={{position: 'absolute', left: solidX, top: lerp(y, 842, lane) + 4, width: unit * 5 - 4, height: 30, borderRadius: 6, background: rgba(C.teal, 0.75), opacity: S.ease('waits', 14, 20 + k * 8)}} />
        </React.Fragment>;
      })}
      {[0, 5, 10, 15].map(s => <div key={s} style={{position: 'absolute', left: 330 + (1100 / 15) * s - 30, top: 950, width: 60, textAlign: 'center', fontFamily: mono, fontSize: 22, color: C.dim}}>{s} s</div>)}
      {S.on('thread') ? <div style={{position: 'absolute', left: 180, top: 842, width: 130, textAlign: 'right', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal, lineHeight: '38px', opacity: S.ease('thread', 14, 16)}}>one thread</div> : null}
    </div> : null}
    <Question at="q">How long does the third one wait for its page?</Question>
    <Ring x={1680} y={840} />
  </>);
};
