// S6 a cheaper condition variable
import React, {useMemo} from 'react';
import R3 from '@dimforge/rapier3d-compat';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Tx, Lbl, Cd, Arena, Ice, Skater, SkaterDefs, Booth, Tally, Panel, Sleeper, Zz, BenchTop,
  RK, O, TH, mix, cl01, seg, smooth, fmt, gen, RP, MEAS, pauseClock} from '../world';
import {Illus, Note} from '../series';
import {RustCard} from '../rustkit';
import {Ring} from '../kit';
import {Stage3D, useBaked, once, useFontsReady, textTexture, project, bakeMatter, snapAt, Matter, THREE, V3} from '../lib3d';
import * as code from '../code';

// ------------------------------------------------------------------ S0601 a count at the door (SVG)
type Walk = {t0: number; t1: number; from: [number, number]; via: [number, number]; to: [number, number]};
const walkAt = (f: number, w: Walk): [number, number] | null => {
  if (f < w.t0) return null;
  const p = smooth(seg(f, w.t0, w.t1));
  if (p < 0.7) { const u = p / 0.7; return [mix(w.from[0], w.via[0], u), mix(w.from[1], w.via[1], u)]; }
  const u = (p - 0.7) / 0.3; return [mix(w.via[0], w.to[0], u), mix(w.via[1], w.to[1], u)];
};
const DOOR6 = 1560, CORR = 690;
export const S0601: React.FC = () => {
  const S = useS();
  const Ad = S.at('adds'), Wk = S.at('wakes'), Nt = S.at('nothing');
  const B0 = Nt + 70, N2 = B0 + 150;
  const seats: [number, number][] = [[1650, 880], [1720, 880], [1650, 880]];
  // three skaters: one waits and is woken; then two wait, and a notification wakes one of them
  const ins: Walk[] = [
    {t0: Ad, t1: Ad + 100, from: [1020, CORR], via: [DOOR6 + 20, CORR], to: seats[0]},
    {t0: B0, t1: B0 + 90, from: [1020, CORR], via: [DOOR6 + 20, CORR], to: seats[1]},
    {t0: B0 + 26, t1: B0 + 116, from: [1020, CORR], via: [DOOR6 + 20, CORR], to: [1580, 880]},
  ];
  const outs: Walk[] = [
    {t0: Wk + 14, t1: Wk + 74, from: seats[0], via: [DOOR6 - 10, CORR], to: [1020, CORR]},
    {t0: 1e9, t1: 1e9 + 1, from: seats[1], via: [DOOR6, CORR], to: [1020, CORR]},
    {t0: N2 + 14, t1: N2 + 74, from: [1580, 880], via: [DOOR6 - 10, CORR], to: [1020, CORR]},
  ];
  // num_waiters: +1 just before the door, -1 on waking
  const passDoor = (w: Walk) => w.t0 + Math.round(0.55 * (w.t1 - w.t0));
  let nw = 0;
  ins.forEach((w, i) => { if (S.f >= passDoor(w)) nw++; if (S.f >= outs[i].t0 - 2) nw--; });
  const flashes = [Wk, N2];
  const lit = flashes.some(f => S.f >= f && S.f < f + 20);
  const tally = flashes.filter(f => S.f >= f + 4).length;
  const pos = ins.map((w, i) => { const o = walkAt(S.f, outs[i]); if (o) return {p: o, awake: true, out: S.f >= outs[i].t1 - 10}; const p = walkAt(S.f, w); return p ? {p, awake: S.f < w.t1, out: false} : null; });
  const skip = S.on(Nt) && S.f < B0 + 40;
  return <>
    <Arena light={[65, 40]} />
    <RustCard code={code.CV2_STRUCT} x={100} y={130} s={26} at={0} d={4} hl={[{line: 2, at: 'count', color: RK.rose}]} />
    <RustCard code={code.CV2_NOTIFY} x={100} y={360} s={26} at="notifying" hl={[{line: 1, at: 'nothing', color: RK.rose}]} />
    <RustCard code={code.CV2_WAIT_ADD} x={100} y={668} s={26} at="adds" title="in wait, before reading the counter" hl={[{line: 0, at: 'rlx', color: O.rlx, from: 30, to: 37}]} />
    <RustCard code={code.CV2_WAIT_SUB} x={100} y={817} s={26} at="wakes" title="in wait, after waking" hl={[{line: 0, at: 'rlx', color: O.rlx, from: 30, to: 37}]} />
    <Sv>
      <SkaterDefs />
      <rect x={1010} y={CORR - 50} width={DOOR6 - 1010} height={100} fill="#1c1f25" />
      <line x1={1010} y1={CORR - 50} x2={DOOR6} y2={CORR - 50} stroke={RK.wall} strokeWidth={10} />
      <line x1={1010} y1={CORR + 50} x2={DOOR6} y2={CORR + 50} stroke={RK.wall} strokeWidth={10} />
      <rect x={DOOR6} y={570} width={250} height={370} fill="#1a1d23" />
      <path d={`M${DOOR6},${CORR - 50} V570 H1810 V940 H${DOOR6} V${CORR + 50}`} fill="none" stroke={RK.wall} strokeWidth={10} />
      <BenchTop x={1580} y={905} w={200} />
      <Tx x={1685} y={610} s={24} c={C.dim} ls={2}>DRESSING ROOM</Tx>
      <Tx x={1030} y={CORR + 90} s={24} c={C.dim} a="start" ls={2}>CORRIDOR</Tx>
      <Booth x={1130} y={330} s={0.8} lamp={lit ? 1 : 0} id="s601b" />
      {pos.map((q, i) => q && !q.out ? <g key={i}>
        {q.awake ? <Skater x={q.p[0]} y={q.p[1]} c={[TH.A, TH.B, TH.C][i]} r={24} /> : <Sleeper x={q.p[0]} y={q.p[1]} r={24} c={[TH.A, TH.B, TH.C][i]} />}
        {!q.awake ? <Zz x={q.p[0] + 18} y={q.p[1] - 28} f={S.f} seed={'s601' + i} /> : null}
      </g> : null)}
      {skip ? <g opacity={S.lin(Nt, 8, 6)}>
        <circle cx={1130} cy={330 - 74 * 0.8} r={22} fill="none" stroke={RK.coral} strokeWidth={3} strokeDasharray="5 5" />
      </g> : null}
    </Sv>
    <Panel x={1450} y={400} w={260} s={56} label="num_waiters" v={nw} c={RK.rose} o={S.lin('count', 12)} glow={S.on('count') ? 0.4 : 0} />
    <Tally x={1240} y={230} w={170} s={40} v={tally} label="wake calls" o={S.lin('count', 12)} />
    <Lbl x={1010} y={420} w={420} s={26} wt={700} c={C.dim} o={skip ? S.lin(Nt, 10, 6) : 0}>notify, count 0: no call</Lbl>
    <Lbl x={1010} y={420} w={420} s={26} wt={700} c={RK.coral} o={S.lin(N2, 10) * (1 - S.lin(N2, 10, 90))}>notify, count 2: one call</Lbl>
    <Note x={100} y={966} w={880} at="usize" s={24}>a u-size can count every byte in memory, so it can count every thread</Note>
    <Note x={1010} y={966} w={810} at="rlx" s={24}>Relaxed is enough: the waiter adds one while it still holds the mutex</Note>
  </>;
};

// ------------------------------------------------------------------ S0602 two at the gate (Matter.js)
const GW = 760;
const bakeGate = () => bakeMatter(230, e => {
  e.gravity.y = 0;
  const st = {isStatic: true, restitution: 0.5, friction: 0};
  Matter.Composite.add(e.world, [Matter.Bodies.rectangle(GW, 540, 24, 410, st), Matter.Bodies.rectangle(GW, 1010, 24, 390, st)]);
  const A = Matter.Bodies.circle(1000, 640, 30, {restitution: 0.9, frictionAir: 0.01, friction: 0, density: 0.006});
  const B = Matter.Bodies.circle(1240, 930, 30, {restitution: 0.9, frictionAir: 0.02, friction: 0, density: 0.002});
  Matter.Composite.add(e.world, [A, B]);
  const steer = (b: Matter.Body, sp: number) => { const dx = 735 - b.position.x, dy = 780 - b.position.y, d = Math.hypot(dx, dy); Matter.Body.setVelocity(b, {x: dx / d * sp, y: dy / d * sp}); };
  return {track: [A, B], each: k => {
    if (k < 92) steer(A, 1.55);
    if (k < 63) { Matter.Body.setPosition(B, {x: 1240, y: 930}); Matter.Body.setVelocity(B, {x: 0, y: 0}); } else if (k < 92) steer(B, 8);
    if (k === 100) Matter.Body.setVelocity(B, {x: 2.2, y: 0.5});
  }};
}, 4);
type LB6 = {x0: number; x1: number; t: string; row: number; ghost?: boolean; c: string};
const ROWS6 = [210, 310, 410];
const L6: {b: LB6; at: string; d: number}[] = [
  {b: {x0: 200, x1: 390, t: 'read counter', row: 0, c: TH.A}, at: 'race', d: 0},
  {b: {x0: 405, x1: 520, t: 'unlock', row: 0, c: TH.A}, at: 'race', d: 14},
  {b: {x0: 535, x1: 900, t: 'not asleep yet', row: 0, c: TH.A, ghost: true}, at: 'asleep', d: 0},
  {b: {x0: 540, x1: 630, t: 'lock', row: 1, c: TH.B}, at: 'changes', d: 0},
  {b: {x0: 645, x1: 830, t: 'change data', row: 1, c: TH.B}, at: 'changes', d: 10},
  {b: {x0: 845, x1: 960, t: 'unlock', row: 1, c: TH.B}, at: 'changes', d: 20},
  {b: {x0: 975, x1: 1140, t: 'counter + 1', row: 1, c: TH.B}, at: 'changes', d: 30},
  {b: {x0: 1155, x1: 1320, t: 'wake_one', row: 1, c: TH.B}, at: 'changes', d: 40},
  {b: {x0: 200, x1: 1320, t: 'asleep', row: 2, c: TH.C, ghost: true}, at: 'race', d: 20},
  {b: {x0: 1335, x1: 1760, t: 'wait: counter changed, returns', row: 0, c: TH.A}, at: 'changed', d: 0},
  {b: {x0: 1335, x1: 1500, t: 'woken', row: 2, c: TH.C}, at: 'wakes', d: 0},
];
export const S0602: React.FC = () => {
  const S = useS();
  const snaps = useMemo(bakeGate, []);
  const Wk = S.at('wakes'), T0 = Wk - 63, Ch = S.at('changes'), Rc = S.at('race'), As = S.at('asleep'), Tw = S.at('two');
  const k = S.f - T0;
  // before the bake: A reads, unlocks and heads down the corridor; then stands, not yet asleep
  const pre = smooth(seg(S.f, Rc + 20, As));
  const aPre: [number, number] = [mix(800, 1000, pre), mix(700, 640, pre)];
  const snap = snapAt(snaps, k);
  const a: [number, number] = k < 0 ? aPre : [snap[0].x, snap[0].y];
  const b: [number, number] = k < 63 ? [1240, 930] : [snap[1].x, snap[1].y];
  const flash = S.f >= Ch + 40 && S.f < Ch + 62;
  const cv = S.f >= Ch + 34 ? 43 : 42;
  const both = S.lin(Tw, 12);
  return <>
    <Arena light={[50, 45]} />
    <Sv>
      <SkaterDefs />
      {ROWS6.map((y, i) => <g key={i} opacity={S.lin('race', 12)}>
        <line x1={200} y1={y} x2={1780} y2={y} stroke={rgba([TH.A, TH.B, TH.C][i], 0.3)} strokeWidth={3} strokeDasharray="4 10" />
        <circle cx={140} cy={y} r={28} fill={[TH.A, TH.B, TH.C][i]} /><Tx x={140} y={y + 10} s={28} w={800} c="#1a1d24">{'ABC'[i]}</Tx>
      </g>)}
      {L6.map(({b: bx, at, d}, i) => { const o = S.lin(at, 10, d); if (o <= 0) return null; const y = ROWS6[bx.row];
        const hot = both > 0 && (i === 9 || i === 10);
        return <g key={i} opacity={o}>
          <rect x={bx.x0} y={y - 30} width={bx.x1 - bx.x0} height={60} rx={10} fill={bx.ghost ? 'none' : rgba(bx.c, 0.16)} stroke={hot ? RK.coral : bx.c} strokeWidth={hot ? 4 : 2.5} strokeDasharray={bx.ghost ? '8 8' : undefined} />
          <Tx x={(bx.x0 + bx.x1) / 2} y={y + 9} s={24} w={700} c={bx.ghost ? C.dim : C.text} f={bx.t === 'wake_one' ? MONO : FONT}>{bx.t}</Tx>
        </g>; })}
      {/* the plan: the ice and its boards, the corridor, the room */}
      <rect x={110} y={520} width={GW - 122} height={480} rx={40} fill={rgba(RK.ice, 0.16)} stroke={RK.rail} strokeWidth={4} />
      <rect x={GW - 12} y={520} width={24} height={225} fill={RK.board} /><rect x={GW - 12} y={815} width={24} height={185} fill={RK.board} />
      <rect x={GW + 12} y={590} width={700} height={410} fill="#1c1f25" />
      <path d="M1080,1000 V850 H1150 M1260,850 H1420 V1000" fill="none" stroke={RK.wall} strokeWidth={8} />
      <BenchTop x={1130} y={955} w={220} />
      <Tx x={GW + 30} y={624} s={24} c={C.dim} a="start" ls={2}>CORRIDOR</Tx>
      <Tx x={1400} y={890} s={24} c={C.dim} a="end" ls={2}>ROOM</Tx>
      <Tx x={420} y={560} s={24} c={C.dim} ls={2}>ICE</Tx>
      <Booth x={1720} y={660} s={0.6} lamp={flash ? 1 : 0} id="s602b" />
      {S.on('race') ? <Sleeper x={a[0]} y={a[1]} r={30} c={TH.A} asleep={0} /> : null}
      <Sleeper x={b[0]} y={b[1]} r={30} c={TH.C} asleep={k < 63 ? 1 : 0} />
      {k < 63 ? <Zz x={b[0] + 22} y={b[1] - 30} f={S.f} seed="s602" /> : null}
      {S.on(As) && k < 20 ? <Tx x={a[0]} y={a[1] - 48} s={24} w={700} c={C.dim} o={S.lin(As, 10)}>not asleep yet</Tx> : null}
    </Sv>
    <Panel x={1490} y={560} w={190} s={44} label="counter" v={cv} glow={flash ? 1 : 0} o={S.lin('race', 12)} />
    <Lbl x={110} y={460} w={1680} s={28} wt={800} c={RK.coral} o={both} right>one notification, two threads awake</Lbl>
    <Lbl x={520} y={560} w={200} s={24} wt={700} c={C.green} o={S.lin(Tw, 10, 10)}>through</Lbl>
    <Lbl x={b[0] - 100} y={b[1] - 78} w={200} s={24} wt={700} c={RK.coral} o={S.lin(Tw, 10, 20)} center>wasted</Lbl>
    <Illus x={1580} y={124} at="race" />
  </>;
};

// ------------------------------------------------------------------ S0603 the permission on the hook (Rough.js), and a pause
export const S0603: React.FC = () => {
  const S = useS();
  const D = useMemo(() => ({
    corrA: gen.line(200, 640, 1200, 640, {seed: 1, stroke: '#c9cfda', strokeWidth: 3, roughness: 1.4}),
    corrB: gen.line(200, 780, 1200, 780, {seed: 2, stroke: '#c9cfda', strokeWidth: 3, roughness: 1.4}),
    room: gen.linearPath([[1200, 640], [1200, 520], [1750, 520], [1750, 980], [1200, 980], [1200, 780]], {seed: 3, stroke: '#c9cfda', strokeWidth: 3, roughness: 1.4}),
    bench: gen.rectangle(1360, 900, 280, 40, {seed: 4, stroke: '#c9cfda', strokeWidth: 3, fill: rgba(RK.woodL, 0.5), fillStyle: 'hachure', hachureGap: 9}),
    hook: gen.path('M1150,560 L1150,600 Q1150,622 1132,618', {seed: 5, stroke: '#c9cfda', strokeWidth: 4, roughness: 1}),
    tag: gen.rectangle(-28, 0, 56, 74, {seed: 6, stroke: C.gold, strokeWidth: 3, fill: rgba(C.gold, 0.25), fillStyle: 'hachure', hachureGap: 7}),
    hole: gen.circle(0, 12, 10, {seed: 7, stroke: C.gold, strokeWidth: 2}),
    sleeper: gen.circle(0, 0, 60, {seed: 8, stroke: '#cfd6e2', fill: TH.C, fillStyle: 'hachure', hachureGap: 7}),
    newbie: gen.circle(0, 0, 60, {seed: 9, stroke: '#f3c3a5', fill: TH.A, fillStyle: 'hachure', hachureGap: 7}),
    arm: gen.line(0, 0, 1, 0, {seed: 10, stroke: '#cfd6e2', strokeWidth: 4}),
  }), []);
  const draw = (i: number) => S.lin(0, 20, 6 + i * 6);
  const Nf = S.at('notify'), Th = S.at('third'), Tk = S.at('takes'), Wk = S.at('wakes'), Nv = S.at('never');
  const clk = pauseClock(S);
  // the newcomer: walks to the hook, takes the tag, turns straight back
  const go = smooth(seg(S.f, Tk - 46, Tk + 6)), ret = smooth(seg(S.f, Tk + 14, Tk + 70));
  const nx = mix(mix(270, 1095, go), 270, ret);
  const hasTag = S.f >= Tk + 6;
  const tagDrop = S.ease(Nf, 16, 6);
  const tagX = hasTag ? nx + 26 : 1132, tagY = hasTag ? 650 : mix(560, 618, tagDrop);
  // the sleeper stirs, reaches for the hook, finds nothing, lies down again
  const reach = smooth(seg(S.f, Wk, Wk + 26)) * (1 - smooth(seg(S.f, Wk + 56, Wk + 78)));
  const awake = S.f >= Wk && S.f < Wk + 80;
  const SX = 1440, SY = 860;
  const ax = mix(SX + 30, 1150, reach * 0.55), ay = mix(SY - 10, 640, reach * 0.55);
  return <>
    <Arena light={[50, 45]} />
    <Lbl x={100} y={130} w={1400} s={36} wt={800} c={C.text}>allowed to wake: notify +1, wait −1 (or sleep again)</Lbl>
    <Illus x={100} y={190} t="a design described, not built" at={0} d={10} />
    <Lbl x={100} y={250} w={1400} s={30} wt={700} c={C.gold} o={S.lin('what', 10)}>one waits; notify_one; a third thread calls wait before the first wakes. what happens?</Lbl>
    <Lbl x={100} y={330} w={1700} s={28} wt={700} c={RK.coral} o={S.lin(Nv, 12, 30)}>a notification can be taken by a thread that started waiting later, even by the notifier itself</Lbl>
    <Sv>
      <RP d={D.corrA} t={draw(0)} /><RP d={D.corrB} t={draw(0)} /><RP d={D.room} t={draw(1)} /><RP d={D.bench} t={draw(2)} /><RP d={D.hook} t={draw(3)} />
      <Tx x={1475} y={570} s={30} f={HAND} c="#c9cfda" o={draw(1)}>dressing room</Tx>
      {S.on(Nf, 6) ? <g transform={`translate(${tagX},${tagY})`} opacity={S.lin(Nf, 8, 6)}><RP d={D.tag} /><RP d={D.hole} />
        <text x={0} y={56} textAnchor="middle" fontFamily={HAND} fontSize={30} fontWeight={700} fill={C.gold}>1</text></g> : null}
      <Tx x={1000} y={540} s={28} f={HAND} c={C.gold} o={S.lin(Nf, 10, 10) * (1 - S.lin(Tk, 8, -40))}>notify: one permission</Tx>
      {reach > 0 ? <line x1={SX + 24} y1={SY - 16} x2={ax} y2={ay} stroke="#cfd6e2" strokeWidth={4} strokeLinecap="round" /> : null}
      <g transform={`translate(${SX},${SY})`} opacity={draw(2)}>
        <RP d={D.sleeper} />
        {awake ? <g><circle cx={-10} cy={-6} r={3.5} fill="#1a1d24" /><circle cx={12} cy={-6} r={3.5} fill="#1a1d24" /></g>
          : <path d="M-16,-4 q6,6 12,0 M6,-4 q6,6 12,0" fill="none" stroke="#1a1d24" strokeWidth={3} />}
      </g>
      {!awake ? <Zz x={SX + 36} y={SY - 34} f={clk} seed="s603" o={draw(2)} /> : null}
      {S.on(Th) ? <g transform={`translate(${nx},710)`} opacity={S.lin(Th, 10)}><RP d={D.newbie} />
        <circle cx={-10} cy={-6} r={3.5} fill="#1a1d24" /><circle cx={12} cy={-6} r={3.5} fill="#1a1d24" /></g> : null}
      <Tx x={270} y={800} s={28} f={HAND} c="#f3c3a5" o={S.lin(Th, 10) * (1 - S.lin(Tk, 8, -46))}>newcomer: calls wait</Tx>
      <Tx x={1475} y={640} s={28} f={HAND} c="#cfd6e2" o={seg(S.f, Wk + 30, Wk + 42)}>nothing on the hook: back to sleep</Tx>
      {S.on(Nv) ? <Tx x={SX + 10} y={SY - 70} s={40} f={HAND} c={RK.coral} o={S.lin(Nv, 10)}>again?</Tx> : null}
      <Tx x={nx} y={790} s={28} f={HAND} c={C.gold} o={hasTag && ret < 1 ? 1 : seg(ret, 1, 1)}>{hasTag && ret < 0.98 ? 'took it' : ''}</Tx>
    </Sv>
    <Ring x={1700} y={250} />
  </>;
};

// ------------------------------------------------------------------ S0604 eight at one gate (Rapier + three.js)
type HS = {p: V3}[][];
const HOME: V3[] = [...[1.3, 2.1, 2.9, 3.7].map(z => [-3.3, 0.55, z] as V3), ...[1.3, 2.1, 2.9, 3.7].map(z => [3.3, 0.55, z] as V3)];
const bakeHerd = async (): Promise<HS> => {
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / 4;
  w.createCollider(R3.ColliderDesc.cuboid(20, 0.1, 20).setTranslation(0, -0.1, 0).setFriction(0.04));
  for (const sx of [-1, 1]) w.createCollider(R3.ColliderDesc.cuboid(3.6, 0.6, 0.12).setTranslation(sx * 4.05, 0.6, 0).setFriction(0.05).setRestitution(0.3));
  for (const sx of [-1, 1]) w.createCollider(R3.ColliderDesc.cuboid(0.12, 0.6, 3).setTranslation(sx * 4.2, 0.6, 3).setFriction(0.05));
  w.createCollider(R3.ColliderDesc.cuboid(4.2, 0.6, 0.12).setTranslation(0, 0.6, 6).setFriction(0.05));
  const bodies = HOME.map((h, i) => {
    const b = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(h[0] * 0.85, 0.55, h[2]).lockRotations().setLinearDamping(0.15));
    w.createCollider(R3.ColliderDesc.capsule(0.28, 0.27).setFriction(0.05).setRestitution(0.45).setDensity(1), b);
    const dx = -h[0] * 0.85, dz = -h[2] + 0.2, d = Math.hypot(dx, dz), sp = 4.2 + 0.25 * Math.sin(i * 2.3) + (i === 1 ? 0.7 : 0);
    b.setLinvel({x: dx / d * sp, y: 0, z: dz / d * sp}, true);
    return b;
  });
  const out: HS = [];
  for (let f = 0; f < 150; f++) {
    out.push(bodies.map(b => { const t = b.translation(); return {p: [t.x, t.y, t.z] as V3}; }));
    for (let j = 0; j < 4; j++) w.step();
  }
  w.free();
  return out;
};
const HC = [TH.A, TH.B, TH.C, TH.D, '#d9a3e8', '#e8c46b', '#7fd1c7', '#c98f7a'];
export const S0604: React.FC = () => {
  const S = useS();
  const baked = useBaked(() => once('herd-s0604', bakeHerd));
  const Ev = S.at('every'), On = S.at('one'), Hd = S.at('herd');
  const k = S.f - Ev;
  const fr = baked ? baked[Math.max(0, Math.min(baked.length - 1, k))] : null;
  const last = baked ? baked[baked.length - 1] : null;
  const winner = last ? last.reduce((bi, b, i) => b.p[2] < last[bi].p[2] ? i : bi, 0) : 0;
  const ret = (i: number) => { const j = [0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== winner).indexOf(i); return smooth(seg(S.f, On + 20 + j * 14, On + 60 + j * 14)); };
  const pos = (i: number): V3 => {
    if (!fr || !last) return [HOME[i][0] * 0.85, 0.55, HOME[i][2]];
    if (k < 0) return [HOME[i][0] * 0.85, 0.55, HOME[i][2]];
    if (i === winner) { const p = last[i].p, u = smooth(seg(S.f, Ev + 150, On + 80)); return k < 150 ? fr[i].p : [p[0], p[1], mix(p[2], -2.6, u)]; }
    const r = ret(i); const p = k < 150 ? fr[i].p : last[i].p;
    return [mix(p[0], HOME[i][0] * 0.85, r), p[1], mix(p[2], HOME[i][2], r)];
  };
  const landed = (i: number) => i !== winner && ret(i) >= 1;
  const backN = [0, 1, 2, 3, 4, 5, 6, 7].filter(landed).length;
  const flashRose = (i: number) => { const j = [0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== winner).indexOf(i); const f0 = On + 60 + j * 14; return S.f >= f0 && S.f < f0 + 14; };
  const lit = k >= 0 && k < 20;
  const P: V3 = [0, 7.2, 8.6], L: V3 = [0, 0, 1.6];
  return <>
    <Arena light={[35, 40]} />
    <div style={{position: 'absolute', left: 100, top: 130, width: 1100, height: 760, borderRadius: 18, overflow: 'hidden', background: '#0e1014'}}>
      {fr ? <Stage3D p={P} look={L} fov={40} w={1100} h={760}>
        <color attach="background" args={['#0e1014']} />
        <pointLight position={[0, 6, 3]} intensity={40} color="#fff1dc" />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3]} receiveShadow><planeGeometry args={[8.4, 6]} /><meshStandardMaterial color="#252a33" roughness={0.9} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -3]} receiveShadow><planeGeometry args={[12, 6]} /><meshStandardMaterial color="#9fb6c6" roughness={0.3} /></mesh>
        {[-1, 1].map(sx => <mesh key={sx} position={[sx * 4.05, 0.6, 0]} castShadow><boxGeometry args={[7.2, 1.2, 0.24]} /><meshStandardMaterial color="#3a4250" /></mesh>)}
        {[-1, 1].map(sx => <mesh key={'w' + sx} position={[sx * 4.2, 0.6, 3]}><boxGeometry args={[0.24, 1.2, 6]} /><meshStandardMaterial color="#2c313b" /></mesh>)}
        <mesh position={[0, 0.6, 6]}><boxGeometry args={[8.4, 1.2, 0.24]} /><meshStandardMaterial color="#2c313b" /></mesh>
        {[-1, 1].map(sx => <mesh key={'b' + sx} position={[sx * 3.55, 0.2, 2.5]}><boxGeometry args={[0.6, 0.4, 3.4]} /><meshStandardMaterial color={RK.wood} roughness={0.8} /></mesh>)}
        <mesh position={[0, 1.7, 0]}><sphereGeometry args={[0.16, 24, 16]} /><meshStandardMaterial color={lit ? RK.coral : '#4a3533'} emissive={RK.coral} emissiveIntensity={lit ? 2.2 : 0} toneMapped={!lit} /></mesh>
        {lit ? <pointLight position={[0, 1.9, 0.4]} intensity={8} color={RK.coral} distance={6} /> : null}
        {HOME.map((_, i) => { const p = pos(i), rose = flashRose(i); return <mesh key={i} position={p} castShadow>
          <capsuleGeometry args={[0.27, 0.56, 8, 16]} /><meshStandardMaterial color={rose ? RK.rose : HC[i]} emissive={RK.rose} emissiveIntensity={rose ? 0.9 : 0} roughness={0.5} /></mesh>; })}
      </Stage3D> : null}
    </div>
    <Lbl x={1250} y={140} w={570} s={44} wt={800} c={C.text} o={S.lin(Hd, 12)}>the thundering herd</Lbl>
    <Tally x={1250} y={230} w={300} s={48} v={backN} label="back to sleep" c={RK.rose} o={S.lin(On, 12)} />
    <Lbl x={1250} y={410} w={570} s={28} wt={600} c={C.text} o={S.lin('ninety', 12)}>8 threads woken by one notify_all, each then holding the mutex for 200 µs</Lbl>
    <Lbl x={1250} y={530} w={570} s={28} wt={700} c={RK.rose} o={S.lin('ninety', 12, 20)}>going back to sleep on the mutex: 7 in 91 of 100 trials</Lbl>
    <Lbl x={1250} y={612} w={570} s={26} wt={600} c={C.dim} o={S.lin('ninety', 12, 40)}>6 in 6, 5 in 1, 3 in 2</Lbl>
    <Note x={1250} y={666} w={570} at="ninety" d={50} s={24}>{MEAS}; the tally shows the usual count, the motion is an illustration</Note>
    <Lbl x={100} y={950} w={1100} s={26} wt={600} c={C.dim} o={S.lin('ninety', 12, 180)}>one view: waking everyone is the mistake, not worth optimizing for</Lbl>
    <Illus x={1250} y={780} at={0} d={10} />
    <Lbl x={100} y={900} w={1100} s={24} wt={600} c={C.dim}>the dressing room, and its one gate to the ice</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0605 cards moved between hooks (three.js)
const Rod: React.FC<{a: V3; b: V3; r?: number; c: string; e?: number}> = ({a, b, r = 0.012, c, e = 0}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const m = A.clone().add(B).multiplyScalar(0.5);
  return <mesh position={[m.x, m.y, m.z]} quaternion={q}><cylinderGeometry args={[r, r, len, 8]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={e} /></mesh>;
};
const HX = [-4.1, -3.6, -3.1, -2.6, -2.1], SXR = [-0.4, 0.1, 0.6, 1.1];
const CC = [TH.A, TH.B, TH.C, '#d9a3e8', '#e8c46b'];
export const S0605: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const tex = useMemo(() => ready ? {
    counter: textTexture(['17'], {size: 130, w: 512, h: 256, x: 256, y0: 128, align: 'center', color: '#eaf4ff', bg: '#060709', weight: 700}),
    state: textTexture(['2'], {size: 130, w: 512, h: 256, x: 256, y0: 128, align: 'center', color: '#eaf4ff', bg: '#060709', weight: 700}),
    other: textTexture(['0'], {size: 130, w: 512, h: 256, x: 256, y0: 128, align: 'center', color: '#eaf4ff', bg: '#060709', weight: 700}),
  } : null, [ready]);
  const Rq = S.at('requeue'), Mv = S.at('move'), Rm = S.at('remember');
  const lift = S.ease(Rq, 24, 10);
  const slide = (i: number) => smooth(seg(S.f, Mv + 10 + (4 - i) * 26, Mv + 40 + (4 - i) * 26));
  const cardPos = (i: number): V3 => i === 0 ? [HX[0], 0.55 + 0.9 * lift, 0.08] : [mix(HX[i], SXR[i - 1], slide(i)), 0.55, 0.08];
  const SLEEP = (i: number): V3 => [-4.6 + i * 1.25, -1.55 + (i === 0 ? 0.5 * lift : 0), 1.3];
  const railGlow = S.lin(Rm, 14);
  const P: V3 = [-1.2, 0.4, 7.6], L: V3 = [-0.6, 0.1, 0];
  const W = 1720, H = 600;
  const [ox, oy] = project([4.3, 1.75, 0], P, L, 40, W, H);
  const labs = ([['counter', -3.1], ['state', 0.35], ["another mutex's state", 4.3]] as [string, number][]).map(([t, x]) => { const [px, py] = project([x, 2.2, 0], P, L, 40, W, H); return {t, px, py: py - 34}; });
  return <>
    <Arena light={[50, 35]} />
    <div style={{position: 'absolute', left: 100, top: 130, width: W, height: H, borderRadius: 18, overflow: 'hidden', background: '#0e1014'}}>
      {tex ? <Stage3D p={P} look={L} fov={40} w={W} h={H}>
        <color attach="background" args={['#0e1014']} />
        <pointLight position={[-1, 3, 5]} intensity={34} color="#fff1dc" />
        <mesh position={[0, 0, -0.1]}><planeGeometry args={[16, 8]} /><meshStandardMaterial color="#2a2f38" roughness={0.9} /></mesh>
        {[['counter', -3.1, tex.counter], ['state', 0.35, tex.state], ['other', 4.3, tex.other]].map(([k, x, t]) => <group key={k as string} position={[x as number, 1.75, 0]}>
          <mesh><boxGeometry args={[1.6, 0.85, 0.12]} /><meshStandardMaterial color="#20242c" /></mesh>
          <mesh position={[0, 0, 0.07]}><planeGeometry args={[1.45, 0.72]} /><meshBasicMaterial map={t as THREE.Texture} toneMapped={false} /></mesh>
        </group>)}
        {/* hooks */}
        {[...HX, ...SXR].map((x, i) => <mesh key={i} position={[x, 0.98, 0.08]}><cylinderGeometry args={[0.03, 0.03, 0.16]} /><meshStandardMaterial color="#8d95a5" metalness={0.6} /></mesh>)}
        {/* the rail, fixed to this mutex's state; nothing reaches the other one */}
        <Rod a={[-4.4, 1.14, 0.1]} b={[1.5, 1.14, 0.1]} r={0.03} c={railGlow > 0 ? RK.rose : '#6b7383'} e={railGlow * 0.8} />
        <Rod a={[1.5, 1.14, 0.1]} b={[1.1, 1.33, 0.05]} r={0.03} c={railGlow > 0 ? RK.rose : '#6b7383'} e={railGlow * 0.8} />
        {CC.map((c, i) => { const p = cardPos(i), s = SLEEP(i); const o = i === 0 ? 1 - seg(lift, 0.6, 1) : 1; return <group key={i}>
          {o > 0 ? <mesh position={p}><boxGeometry args={[0.34, 0.44, 0.03]} /><meshStandardMaterial color={c} transparent opacity={o} /></mesh> : null}
          {o > 0 ? <Rod a={[p[0], p[1] - 0.22, p[2]]} b={[s[0], s[1] + 0.3, s[2]]} c="#c9d1dc" /> : null}
          <mesh position={s} rotation={[0, 0, i === 0 && lift > 0.5 ? 0 : Math.PI / 2]}><capsuleGeometry args={[0.24, 0.5, 8, 16]} /><meshStandardMaterial color={c} roughness={0.5} /></mesh>
        </group>; })}
        <mesh position={[-2.1, -1.95, 1.3]}><boxGeometry args={[6.4, 0.3, 0.9]} /><meshStandardMaterial color={RK.wood} roughness={0.8} /></mesh>
      </Stage3D> : null}
      {labs.map(l => <Lbl key={l.t} x={l.px - 160} y={l.py - 6} w={320} s={24} wt={700} c={C.dim} mono center>{l.t}</Lbl>)}
      <Lbl x={ox - 160} y={oy + 96} w={320} s={24} wt={700} c={C.dim} center o={railGlow}>another mutex: no rail reaches it</Lbl>
    </div>
    <Lbl x={100} y={760} w={1720} s={30} wt={700} c={C.text} o={S.lin(Rq, 12)}>requeue: move sleepers from the condition variable's counter to the mutex's state, without waking them</Lbl>
    <Illus x={100} y={812} t="not available through our three functions; not run here" at="requeue" d={20} />
    <Lbl x={100} y={870} w={1720} s={28} wt={700} c={RK.rose} o={S.lin('pitfalls', 12)}>the moved threads must lock to state 2: the ordinary lock won't do</Lbl>
    <Lbl x={100} y={920} w={1720} s={28} wt={700} c={C.text} o={S.lin(Rm, 12)}>the condition variable has to remember its mutex</Lbl>
    <Lbl x={100} y={970} w={1720} s={28} wt={700} c={C.gold} o={S.lin('two', 12)}>so: one condition variable, one mutex</Lbl>
  </>;
};
