// S3 only call if someone is waiting
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {blur} from '@remotion/effects/blur';
import {scale} from '@remotion/effects/scale';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Arena, Ice, Skater, SkaterDefs, Guards, Booth, Tally, Panel, Sleeper, Zz,
  RK, O, TH, MEAS, mix, cl01, seg, smooth, fmt, monoStack} from '../world';
import {Fx, Illus, Note} from '../series';
import {RustCard, rustGeom} from '../rustkit';
import {Ring} from '../kit';
import {bakeMatter, snapAt, Matter} from '../lib3d';
import * as code from '../code';

// ------------------------------------------------------------------ S0301 two distances (D3 scaleLog)
export const S0301: React.FC = () => {
  const S = useS();
  const x = d3.scaleLog().domain([1, 1000]).range([220, 1700]);
  const ticks = [1, 10, 100, 1000];
  const axO = S.lin('sys', 14);
  const step = S.ease('sys', 20, 60);
  const walk = S.ease('unlock', 40);
  const gx = x(1), bx = x(120);
  const loop = `M${gx},530 C${gx + 200},330 ${bx - 260},300 ${bx},290 C${bx - 200},420 ${gx + 300},520 ${gx},540`;
  // on "five million calls": the walk repeats faster and faster; the tally runs up
  const k = S.f - S.at('calls'), runP = k < 0 ? 0 : seg(k, 0, 80);
  const cycles = k < 0 ? 0 : 3 * runP * runP * 8;
  const ph = cycles % 1;
  const ref = useMemo(() => { if (typeof document === 'undefined') return null; const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', loop); return p; }, [loop]);
  const L = ref ? ref.getTotalLength() : 1;
  const dot = ref && k >= 0 && runP < 1 ? ref.getPointAtLength(ph * L) : null;
  const lamp = dot && ph > 0.4 && ph < 0.6 ? 1 : 0;
  return <>
    <Arena light={[50, 40]} />
    <Sv>
      <SkaterDefs />
      <Ice x={160} y={300} w={1620} h={250} r={110} id="s301" />
      <g opacity={axO}>
        <line x1={x(1)} y1={600} x2={x(1000)} y2={600} stroke={C.dim} strokeWidth={4} />
        {ticks.map(t => <g key={t}><line x1={x(t)} y1={590} x2={x(t)} y2={612} stroke={C.dim} strokeWidth={3} /><Tx x={x(t)} y={648} s={28} f={MONO} c={C.dim}>{t === 1000 ? '1 µs' : `${t} ns`}</Tx></g>)}
        {d3.range(2, 10).flatMap(m => [m, m * 10, m * 100]).map(t => <line key={t} x1={x(t)} y1={594} x2={x(t)} y2={606} stroke={C.dim} strokeWidth={1.5} opacity={0.6} />)}
        <Tx x={x(1000)} y={690} s={24} c={C.dim} a="end" i>log scale: each tick ten times the last</Tx>
      </g>
      {/* the gate at the start of the straight */}
      <g opacity={axO}><rect x={gx - 40} y={540} width={80} height={16} fill={RK.rubber} /><rect x={gx - 52} y={548} width={12} height={30} fill={RK.board} /><rect x={gx + 40} y={548} width={12} height={30} fill={RK.board} /></g>
      <Booth x={bx} y={205} s={0.9} lamp={lamp + (walk > 0.45 && walk < 0.6 ? 1 : 0)} id="s301b" />
      {step > 0 ? <g><line x1={x(1)} y1={578} x2={x(1) + (x(1.7) - x(1)) * step} y2={578} stroke={C.orange} strokeWidth={10} strokeLinecap="round" />
        <Tx x={x(1)} y={712} s={28} w={700} c={C.orange} a="start" o={step}>orange: lock + unlock, nobody waiting: about 1.7 ns</Tx></g> : null}
      {walk > 0 ? <path d={loop} fill="none" stroke={RK.coral} strokeWidth={7} strokeDasharray={`${walk * 3000} 3000`} strokeLinecap="round" opacity={0.85} /> : null}
      {walk > 0.9 ? <g opacity={seg(walk, 0.9, 1)}><Tx x={bx + 90} y={170} s={28} w={700} c={RK.coral} a="start">one call to wake, nobody there:</Tx><Tx x={bx + 90} y={206} s={28} w={700} c={RK.coral} a="start">about 120 ns</Tx></g> : null}
      {dot ? <Skater x={dot.x} y={dot.y} c={TH.A} r={16} /> : null}
    </Sv>
    <Lbl x={160} y={130} w={1000} s={34} wt={700} c={C.text} o={S.lin('sys', 12)}>a system call: into the operating system's kernel</Lbl>
    <Tally x={240} y={770} w={330} s={44} v={Math.round(5_000_000 * runP)} label="wake calls" o={S.lin('calls', 10)} />
    <Tally x={620} y={770} w={330} s={44} v={0} label="wait calls" c={RK.led} o={S.lin('calls', 10)} />
    <Lbl x={1100} y={766} w={700} s={30} wt={700} c={C.text} o={S.lin('calls', 12, 30)}>two states, one thread, 5,000,000 locks: 0 wait calls, 5,000,000 wake calls</Lbl>
    <Note x={1100} y={850} w={700} at="calls" d={40}>counted on one ARM64 laptop; the same in five runs</Note>
    <Note x={160} y={930} w={1600} at="unlock" d={40}>1.7 ns and 120 ns from the timings: 8.4 ms and 606 ms over 5,000,000 lock-unlock pairs, {MEAS}</Note>
  </>;
};

// ------------------------------------------------------------------ S0302 guards on the ledge (Matter.js)
const BX0 = 820, BX1 = 1820, BTOP = 450, BBOT = 620, GT0 = 1180, GT1 = 1290, LEDGE = {x: 1320, w: 260, y: 442};
const bakeGuards = () => bakeMatter(80, (e) => {
  Matter.Composite.add(e.world, [Matter.Bodies.rectangle(LEDGE.x + LEDGE.w / 2, LEDGE.y + 9, LEDGE.w, 18, {isStatic: true, friction: 0.9})]);
  const g = [Matter.Bodies.rectangle(1420, 330, 80, 14, {chamfer: {radius: 6}, friction: 0.8, restitution: 0.3, density: 0.002}), Matter.Bodies.rectangle(1470, 300, 80, 14, {chamfer: {radius: 6}, friction: 0.8, restitution: 0.3, density: 0.002})];
  Matter.Body.setAngularVelocity(g[0], 0.18); Matter.Body.setAngularVelocity(g[1], -0.22); Matter.Body.setVelocity(g[1], {x: 1.2, y: 0});
  Matter.Composite.add(e.world, g);
  return {track: g};
});
const GuardBody: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => <g transform={`translate(${x},${y}) rotate(${a * 180 / Math.PI})`}>
  <rect x={-40} y={-7} width={80} height={14} rx={7} fill={RK.rose} stroke="rgba(0,0,0,0.45)" strokeWidth={1.5} />
  <rect x={-34} y={-2.5} width={68} height={5} rx={2.5} fill="rgba(0,0,0,0.25)" />
  <rect x={-38} y={-6} width={76} height={3} rx={1.5} fill="#fff" opacity={0.3} />
</g>;
/** The boards in front view, with the gate (open 0..1) and the ledge; the ice is the pale band behind. */
const Boards: React.FC<{gate?: number; id: string}> = ({gate = 0, id}) => <g>
  <defs><linearGradient id={id + 'ice'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={RK.ice} stopOpacity={0.08} /><stop offset="1" stopColor={RK.ice} stopOpacity={0.26} /></linearGradient></defs>
  <rect x={BX0} y={300} width={BX1 - BX0} height={BTOP - 300} fill={`url(#${id}ice)`} />
  <rect x={BX0} y={BTOP} width={GT0 - BX0} height={BBOT - BTOP} fill={RK.board} />
  <rect x={GT1} y={BTOP} width={BX1 - GT1} height={BBOT - BTOP} fill={RK.board} />
  {[BX0, GT1].map((x0, k) => Array.from({length: 6}, (_, i) => <line key={k + ':' + i} x1={x0 + 30 + i * 90} y1={BTOP + 20} x2={x0 + 30 + i * 90} y2={BBOT - 10} stroke="#000" strokeOpacity={0.15} strokeWidth={2} />))}
  <rect x={BX0} y={BTOP - 8} width={BX1 - BX0} height={10} fill={RK.rail} />
  <rect x={GT0} y={BTOP} width={(GT1 - GT0) * (1 - gate * 0.85)} height={BBOT - BTOP} fill="#454d5e" stroke={RK.boardD} strokeWidth={3} />
  <rect x={GT0 + 10} y={BTOP + 70} width={16} height={8} rx={3} fill="#c9d1dc" opacity={1 - gate} />
  <rect x={LEDGE.x} y={LEDGE.y} width={LEDGE.w} height={18} rx={3} fill="#5b6474" stroke={RK.boardD} strokeWidth={2} />
  <rect x={BX0} y={BBOT} width={BX1 - BX0} height={24} fill={RK.rubber} />
</g>;
export const S0302: React.FC = () => {
  const S = useS();
  const snaps = useMemo(bakeGuards, []);
  const cas = S.at('cas'), sw = S.at('swap2'), tk = S.at('taken');
  const kd = S.f - (sw + 10);
  const landed = kd >= 22;
  // blue: arrives on "cas", tries, then on "swap2" drops its guards and walks off; on "taken" it comes back and steps on
  const arrive = smooth(seg(S.f, cas - 10, cas + 30));
  const away = smooth(seg(S.f, sw + 30, sw + 70));
  const back = smooth(seg(S.f, tk + 12, tk + 40));
  const on = smooth(seg(S.f, tk + 50, tk + 74));
  let bx = mix(1900, 1400, arrive), by = BBOT - 36;
  if (S.f >= sw + 30) bx = mix(1400, 1900, away);
  if (S.f >= tk + 12) bx = mix(1900, 1240, back);
  if (on > 0) { bx = 1240; by = mix(BBOT - 36, 380, on); }
  const orangeGone = S.f >= tk;
  const ox = orangeGone ? mix(1100, 700, seg(S.f, tk, tk + 20)) : 1000 + Math.sin(S.f / 22) * 120;
  let panel = 1, rose = false;
  if (landed) { panel = 2; rose = true; }
  if (S.f >= tk && S.f < tk + 34) { panel = 0; rose = false; }
  if (S.f >= tk + 34) { panel = 2; rose = true; }
  const chip = (t: string, c: string, o: number) => o > 0 ? <g opacity={o}><rect x={bx - 170} y={by - 118} width={340} height={46} rx={10} fill={C.panel} stroke={c} strokeWidth={2} /><Tx x={bx} y={by - 85} s={26} f={MONO} w={700} c={c}>{t}</Tx></g> : null;
  return <>
    <Arena light={[65, 35]} />
    <RustCard code={code.M3_DOC} x={100} y={140} s={28} at={0} hl={[{line: 0, at: 'zero', out: 'two'}, {line: 1, at: 'zero', d: 45, out: 'two'}, {line: 2, at: 'two', color: RK.rose}]} />
    <RustCard code={code.M3_LOCK} x={100} y={660} s={26} at="cas" hl={[{line: 1, at: 'cas', out: 'swap2', color: O.acq}, {line: 2, at: 'swap2', color: RK.rose}, {line: 3, at: 'swap2', d: 30}]} />
    <Sv>
      <SkaterDefs />
      <Boards id="s302" gate={on} />
      <Skater x={ox} y={390} c={TH.A} a={orangeGone ? 180 : Math.cos(S.f / 22) > 0 ? 0 : 180} o={orangeGone ? 1 - seg(S.f, tk + 10, tk + 20) : 1} />
      {S.f >= cas - 10 ? <Sleeper x={bx} y={by} r={34} c={TH.B} asleep={0} /> : null}
      {chip('compare_exchange(0, 1): Err(1)', O.acq, S.lin('cas', 8, 30) * (1 - S.lin('swap2', 8)))}
      {chip('swap(2) → 1: wait', RK.rose, S.lin('swap2', 8) * (1 - S.lin('swap2', 8, 34)))}
      {chip('swap(2) → 0: mine', C.green, S.lin('taken', 8, 36) * (1 - S.lin('taken', 8, 70)))}
      {kd >= 0 ? snapAt(snaps, kd).map((g, i) => <GuardBody key={i} x={g.x} y={g.y} a={g.a} />) : null}
      <Tx x={1560} y={BBOT + 60} s={26} w={700} c={RK.rose} o={landed ? 1 : 0}>guards on the ledge: someone is waiting</Tx>
    </Sv>
    <Panel x={1560} y={140} w={200} label="state" v={panel} c={rose ? RK.rose : RK.led} />
    <Lbl x={860} y={150} w={640} s={28} wt={600} c={C.dim} o={S.lin('waiting', 12)}>ledge bare: 1. guards on the ledge: 2.</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0303 out of focus (SVG, with blur)
export const S0303: React.FC = () => {
  const S = useS();
  const sw = S.at('swap'), tw = S.at('two'), th = S.at('thrown');
  const case2 = S.f >= tw;
  const t0 = case2 ? tw : sw;
  const leave = smooth(seg(S.f, t0 + 6, t0 + 40));
  const sx = 1235, sy = mix(380, 720, leave);
  const done = leave >= 1;
  const panel = done ? 0 : case2 ? 2 : 1;
  const lamp = case2 && S.f >= tw + 40 && S.f < tw + 60 ? 1 : 0;
  const tally = case2 && S.f >= tw + 40 ? 1 : 0;
  const bl = S.ease('thrown', 30);
  const got = case2 ? '2' : '1';
  return <>
    <Arena light={[60, 35]} />
    <RustCard code={code.M3_DROP} x={100} y={150} s={30} at={0} hl={[{line: 2, at: 'swap', color: O.rel}, {line: 3, at: 'two', color: RK.rose}]} />
    <Sv>
      <SkaterDefs />
      <g transform="translate(0,0)">
        <Boards id="s303" gate={leave > 0 && leave < 1 ? 1 : 0} />
      </g>
      {!done ? <Sleeper x={sx} y={sy < 470 ? sy : sy} r={34} c={TH.A} asleep={0} /> : <Sleeper x={sx + 180 + (S.f - t0 - 40) * 3} y={BBOT - 36} r={34} c={TH.A} asleep={0} o={1 - seg(S.f, t0 + 40, t0 + 70)} />}
      {leave > 0.6 ? <g opacity={seg(leave, 0.6, 0.8) * (1 - seg(S.f, t0 + 70, t0 + 80))}><rect x={sx + 50} y={BBOT - 120} width={260} height={46} rx={10} fill={C.panel} stroke={case2 ? RK.rose : C.slate} strokeWidth={2} />
        <Tx x={sx + 180} y={BBOT - 87} s={26} f={MONO} w={700} c={case2 ? RK.rose : C.slate}>swap(0) → {got}</Tx></g> : null}
      <Booth x={1660} y={790} s={1} lamp={lamp} id="s303b" />
    </Sv>
    {case2 ? <Fx x={LEDGE.x - 40} y={LEDGE.y - 50} w={LEDGE.w + 80} h={80} effects={bl > 0.01 ? [blur({radius: 18 * bl})] : []}>
      <svg width={LEDGE.w + 80} height={80} viewBox={`${LEDGE.x - 40} ${LEDGE.y - 50} ${LEDGE.w + 80} 80`} style={{position: 'absolute', left: 0, top: 0}}>
        <Guards x={LEDGE.x + 110} y={LEDGE.y - 16} />
      </svg>
    </Fx> : null}
    <Panel x={1560} y={140} w={200} label="state" v={panel} c={panel === 2 ? RK.rose : RK.led} />
    <Tally x={1540} y={880} w={240} s={34} v={tally} label="wake calls" />
    <Lbl x={100} y={560} w={1000} s={30} wt={700} c={C.slate} o={S.lin('swap', 12, 40) * (1 - S.lin('two', 8))}>a 1 came back: nobody waiting, no call</Lbl>
    <Lbl x={100} y={560} w={1000} s={30} wt={700} c={RK.rose} o={S.lin('two', 12, 40) * (1 - S.lin('thrown', 8))}>a 2 came back: wake one</Lbl>
    <Lbl x={100} y={560} w={700} s={30} wt={700} c={C.gold} o={S.lin('thrown', 12, 20)}>the state reads 0: it no longer says whether anyone is still asleep</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0304 the plank that says one (M03 Snap, Matter.js), and a pause
const NP = 13, PX0 = 440, PSTEP = 86.7, PY = 470, CUT = 6;
type BridgeBake = {S: {x: number; y: number; a: number}[][]; L: number[][][]};
const bakeBridge = (): BridgeBake => {
  (Matter.Common as any)._seed = 0;
  const e = Matter.Engine.create({positionIterations: 10, velocityIterations: 8});
  const g = Matter.Body.nextGroup(true);
  const pl = Array.from({length: NP}, (_, i) => Matter.Bodies.rectangle(PX0 + i * PSTEP, PY, 80, 26, {collisionFilter: {group: g}, density: 0.004, frictionAir: 0.02}));
  const cs: Matter.Constraint[] = [];
  for (let i = 0; i < NP - 1; i++) cs.push(Matter.Constraint.create({bodyA: pl[i], pointA: {x: 40, y: 0}, bodyB: pl[i + 1], pointB: {x: -40, y: 0}, length: 7, stiffness: 0.95}));
  cs.push(Matter.Constraint.create({pointA: {x: PX0 - 50, y: PY}, bodyB: pl[0], pointB: {x: -40, y: 0}, length: 4, stiffness: 0.95}), Matter.Constraint.create({pointA: {x: PX0 + (NP - 1) * PSTEP + 50, y: PY}, bodyB: pl[NP - 1], pointB: {x: 40, y: 0}, length: 4, stiffness: 0.95}));
  const boxes = [760, 960, 1160].map((x, i) => Matter.Bodies.rectangle(x, 330 - i * 30, 96, 96, {density: 0.0012, friction: 0.8, chamfer: {radius: 14}}));
  Matter.Composite.add(e.world, [...pl, ...cs, ...boxes, Matter.Bodies.rectangle(960, 1010, 1900, 40, {isStatic: true})]);
  for (let k = 0; k < 360; k++) Matter.Engine.update(e, 1000 / 30 / 8); // settle under load, unrecorded
  const S: BridgeBake['S'] = [], L: BridgeBake['L'] = [];
  for (let k = 0; k < 110; k++) {
    if (k === 0) Matter.Composite.remove(e.world, cs[CUT]);
    S.push([...pl, ...boxes].map(o => ({x: o.position.x, y: o.position.y, a: o.angle})));
    L.push(cs.filter(c => Matter.Composite.allConstraints(e.world).includes(c)).map(c => { const a = Matter.Constraint.pointAWorld(c), b = Matter.Constraint.pointBWorld(c); return [a.x, a.y, b.x, b.y]; }));
    for (let j = 0; j < 8; j++) Matter.Engine.update(e, 1000 / 30 / 8);
  }
  return {S, L};
};
const settled = (B: BridgeBake) => {
  // the uncut bridge: the first recorded frame with every link drawn
  const L0 = B.L[0];
  const S0 = B.S[0];
  const full = [...L0];
  const a = S0[CUT], b = S0[CUT + 1];
  full.splice(CUT, 0, [a.x + Math.cos(a.a) * 40, a.y + Math.sin(a.a) * 40, b.x - Math.cos(b.a) * 40, b.y - Math.sin(b.a) * 40]);
  return {S: S0, L: full};
};
export const S0304: React.FC = () => {
  const S = useS();
  const B = useMemo(bakeBridge, []);
  const kw = S.f - S.at('writes'), kAlw = S.at('always') - S.at('writes');
  const rw = S.ease('always', 24);
  let frame = -1;
  if (kw >= 0) frame = S.f < S.at('always') ? Math.min(109, kw) : Math.round(mix(Math.min(109, kAlw), 0, rw));
  const cut = frame >= 0 && !(S.on('always') && rw >= 1);
  const st = frame > 0 || (frame === 0 && S.f < S.at('always')) ? {S: B.S[frame], L: B.L[frame]} : settled(B);
  const showS = cut ? st : settled(B);
  const one = kw >= 0 && !(S.on('always') && rw >= 1);
  const C3 = [TH.B, TH.C, TH.A];
  const gone = cut && frame > 60;
  return <>
    <Arena light={[50, 40]} />
    <Sv>
      <defs><linearGradient id="s304gap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0c10" stopOpacity={0.2} /><stop offset="1" stopColor="#050608" /></linearGradient></defs>
      <rect x={395} y={PY + 20} width={1130} height={990 - PY - 20} fill="url(#s304gap)" />
      <rect x={120} y={PY - 14} width={275} height={990 - PY + 14} fill={RK.wall} stroke={RK.wallD} strokeWidth={3} />
      <rect x={1525} y={PY - 14} width={275} height={990 - PY + 14} fill={RK.wall} stroke={RK.wallD} strokeWidth={3} />
      <Tx x={960} y={960} s={30} w={700} c={C.dim} o={gone ? 1 : 0.35}>never woken</Tx>
      {showS.L.map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />)}
      {showS.S.map((b, i) => i < NP ? <g key={i} transform={`translate(${b.x},${b.y}) rotate(${b.a * 180 / Math.PI})`}>
        <rect x={-40} y={-13} width={80} height={26} rx={5} fill={i === CUT && one ? RK.led : RK.wood} stroke={RK.woodD} strokeWidth={2} />
        <text y={9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={i === CUT && one ? '#14171d' : RK.rose}>{i === CUT && one ? '1' : '2'}</text>
      </g> : <g key={i} transform={`translate(${b.x},${b.y}) rotate(${b.a * 180 / Math.PI})`}>
        <rect x={-48} y={-48} width={96} height={96} rx={16} fill={C3[i - NP]} stroke="rgba(0,0,0,0.45)" strokeWidth={3} />
        <path d="M-24,-6 q8,8 16,0 M8,-6 q8,8 16,0" fill="none" stroke="#1a1d24" strokeWidth={4} strokeLinecap="round" />
      </g>)}
    </Sv>
    <Lbl x={100} y={140} w={1300} s={44} wt={800} c={C.gold}>woken, lock free: why not set 1?</Lbl>
    <Lbl x={100} y={204} w={1300} s={28} wt={600} c={C.dim}>each plank: a moment the state said 2. three sleepers rest on it.</Lbl>
    <Lbl x={100} y={300} w={760} s={30} wt={700} c={RK.coral} o={S.lin('writes', 12) * (1 - S.lin('always', 8))}>a 1: its unlock skips the wake-up</Lbl>
    <Lbl x={100} y={300} w={760} s={30} wt={700} c={C.green} o={S.lin('always', 12, 20)}>after waiting, always set 2</Lbl>
    {S.on('always') ? <div style={{position: 'absolute', left: 1080, top: 290, opacity: S.lin('always', 12, 20)}}>
      <RustCard code={code.M3_SWAP2} x={0} y={0} s={28} at="always" d={20} />
      <div style={{position: 'absolute', left: 32, top: 22 + 28 * 1.5 - 4, width: 41 * 28 * 0.6 * S.ease('always', 14, 34), height: 5, background: RK.rose, borderRadius: 3}} />
    </div> : null}
    <Lbl x={100} y={348} w={760} s={28} wt={600} c={C.dim} o={S.lin('outside', 12)}>so compare-and-exchange sits outside the loop</Lbl>
    <Ring x={1700} y={200} />
  </>;
};

// ------------------------------------------------------------------ S0305 sticky notes (SVG)
type Bx = {lane: 0 | 1; a: number; b: number; t: string[]; note?: boolean; ord?: 'rel' | 'acq'; mono?: boolean};
const BOXES: Bx[] = [
  {lane: 0, a: 240, b: 500, t: ['compare-exchange', '0 → 1 (acquire)'], ord: 'acq'}, {lane: 0, a: 512, b: 650, t: ['access', 'data']},
  {lane: 0, a: 720, b: 900, t: ['swap 2 → 0', '(release)'], ord: 'rel'}, {lane: 0, a: 912, b: 1062, t: ['wake_one'], note: true, mono: true},
  {lane: 1, a: 330, b: 570, t: ['compare-exchange', 'sees 1']}, {lane: 1, a: 582, b: 760, t: ['swap 1 → 2', '(acquire)'], ord: 'acq'},
  {lane: 1, a: 772, b: 1062, t: ['wait'], note: true, mono: true}, {lane: 1, a: 1100, b: 1280, t: ['swap 0 → 2', '(acquire)'], ord: 'acq'},
  {lane: 1, a: 1292, b: 1430, t: ['access', 'data']}, {lane: 1, a: 1442, b: 1622, t: ['swap 2 → 0', '(release)'], ord: 'rel'}, {lane: 1, a: 1634, b: 1784, t: ['wake_one'], mono: true},
];
const LY = [330, 590], BH = 104;
export const S0305: React.FC = () => {
  const S = useS();
  const t1 = S.at('two');
  const lift = S.ease('connect', 50);
  return <>
    <Arena light={[50, 40]} />
    <Sv>
      {[0, 1].map(i => <g key={i}><line x1={230} y1={LY[i]} x2={1800} y2={LY[i]} stroke={C.line} strokeWidth={4} /><Tx x={110} y={LY[i] + 10} s={32} w={800} c={i ? TH.B : TH.A} a="start">{i ? 'B' : 'A'}</Tx></g>)}
      {BOXES.map((b, i) => {
        const f0 = mix(4, t1 - 20, i / BOXES.length), p = seg(S.f, f0, f0 + 10);
        if (p <= 0) return null;
        const y = LY[b.lane] - BH / 2;
        const hot = b.ord === 'rel' && i === 2 ? S.lin('release', 10) : b.ord === 'acq' && i === 7 ? S.lin('acquire', 10) : 0;
        if (b.note) {
          const dy = -lift * 520 - (i === 6 ? 40 : 0) * lift, dx = lift * (i === 6 ? 120 : -60), rot = (i === 6 ? -3 : 4) + lift * (i === 6 ? 14 : -18);
          return <g key={i} opacity={p * (1 - seg(lift, 0.6, 1))} transform={`translate(${dx},${dy}) rotate(${rot} ${(b.a + b.b) / 2} ${LY[b.lane]})`}>
            <rect x={b.a + 6} y={y + 10} width={b.b - b.a} height={BH} fill="rgba(0,0,0,0.35)" />
            <rect x={b.a} y={y} width={b.b - b.a} height={BH} fill="#f3e7a1" />
            <rect x={b.a} y={y} width={b.b - b.a} height={16} fill="#e6d888" />
            <circle cx={(b.a + b.b) / 2} cy={y + 8} r={8} fill={RK.coral} stroke="#7a3a33" strokeWidth={2} />
            <Tx x={(b.a + b.b) / 2} y={y + 70} s={28} w={700} c="#3a3320" f={b.mono ? MONO : FONT}>{b.t[0]}</Tx>
          </g>;
        }
        const col = b.ord === 'rel' ? O.rel : b.ord === 'acq' ? O.acq : (b.lane ? TH.B : TH.A);
        return <g key={i} opacity={p}>
          <rect x={b.a} y={y} width={b.b - b.a} height={BH} rx={12} fill={rgba(col, 0.2 + 0.25 * hot)} stroke={col} strokeWidth={2.5 + 3 * hot} />
          {b.t.map((t, k) => <Tx key={k} x={(b.a + b.b) / 2} y={y + (b.t.length === 1 ? 64 : 44 + k * 34)} s={b.mono ? 26 : 24} w={700} c={C.text} f={b.mono ? MONO : FONT}>{t}</Tx>)}
        </g>;
      })}
      {S.f >= t1 - 10 ? <path d={`M987,${LY[0] + BH / 2} C987,${LY[0] + 150} 917,${LY[1] - 150} 917,${LY[1] - BH / 2}`} fill="none" stroke="#c9b65a" strokeWidth={3} strokeDasharray="7 7"
        transform={`translate(${lift * 30},${-lift * 520})`} opacity={seg(S.f, t1 - 10, t1) * (1 - seg(lift, 0.6, 1))} /> : null}
      {S.on('acquire') ? (() => { const p = S.ease('acquire', 18, 6); const x1 = 840, y1 = LY[0] + BH / 2 + 4, x2 = 1150, y2 = LY[1] - BH / 2 - 4; return <g>
        <defs><linearGradient id="s305ar" x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={O.rel} /><stop offset="1" stopColor={O.acq} /></linearGradient></defs>
        <path d={`M${x1},${y1} C${x1},${y1 + 90} ${x2},${y2 - 90} ${x2},${y2 - 14}`} fill="none" stroke="url(#s305ar)" strokeWidth={7} strokeDasharray={`${p * 600} 600`} />
        {p > 0.9 ? <polygon points={`${x2 - 13},${y2 - 22} ${x2 + 13},${y2 - 22} ${x2},${y2}`} fill={O.acq} /> : null}
      </g>; })() : null}
    </Sv>
    <Lbl x={110} y={150} w={1700} s={34} wt={700} o={S.lin(0, 12)}>three states, two threads: what puts them in order?</Lbl>
    <Lbl x={110} y={760} w={1700} s={30} wt={700} c={C.text} o={S.lin('two', 12)}>four threads, 5,000,000 locks each: 76,929–110,888 waits, 196,916–273,354 wakes</Lbl>
    <Note x={110} y={810} w={1700} at="two" d={20}>counted in five runs, {MEAS}</Note>
    <Lbl x={110} y={880} w={1700} s={32} wt={700} c={C.gold} o={S.lin('connect', 12, 30)}>release → acquire, seeing the 0: that is the order. wait and wake only save time.</Lbl>
    <Illus x={1580} y={150} t="illustration" />
  </>;
};

// ------------------------------------------------------------------ S0306 blown up to size (SVG, with scale)
export const S0306: React.FC = () => {
  const S = useS();
  const X0 = 200, W = 1500, xs = (ms: number) => X0 + (ms / 650) * W;
  const b1 = S.ease('six', 24), b2 = S.ease('eight', 14);
  const sliverW = xs(8.4) - X0;
  const lift = S.ease('eight', 16, 16);
  const grow = S.ease('eight', 36, 34);
  const factor = 606 / 8.4;
  const sc = 1 + (factor - 1) * grow;
  const third = S.ease('much', 20);
  const ticksO = seg(grow, 0.95, 1);
  return <>
    <Arena light={[40, 30]} />
    <RustCard code={code.BENCH1_MAIN} x={100} y={130} s={26} at={0} hl={[{line: 1, at: 'black', out: 'six'}, {line: 4, at: 'measure', out: 'black'}]} />
    <div style={{position: 'absolute', left: 1180, top: 150, width: 640}}>
      <Lbl x={0} y={0} s={30} wt={700} c={C.dim} o={S.lin('six', 12)}>ten runs each:</Lbl>
      <Lbl x={0} y={50} s={32} wt={700} c={RK.coral} o={S.lin('six', 12)}>two states: 601–635 ms (median 606)</Lbl>
      <Lbl x={0} y={100} s={32} wt={700} c={C.text} o={S.lin('eight', 12)}>three states: 8.2–16.6 ms (median 8.4)</Lbl>
      <Lbl x={0} y={170} w={620} s={26} wt={600} c={C.dim} o={S.lin('depends', 12)}>some operating systems' wake functions skip the kernel when nobody waits; there the difference is small (not measured here)</Lbl>
    </div>
    <Note x={1180} y={480} w={620} at="six" d={20}>{MEAS}</Note>
    <Sv>
      <rect x={X0} y={600} width={(xs(606) - X0) * b1} height={50} rx={8} fill={RK.coral} />
      <Tx x={X0 - 14} y={636} s={26} w={700} c={RK.coral} a="end" o={b1}>2</Tx>
      <Tx x={xs(606) + 16} y={636} s={28} w={700} c={RK.coral} a="start" o={b1}>606 ms</Tx>
      <rect x={X0} y={672} width={sliverW * b2} height={50} rx={3} fill={C.text} />
      <Tx x={X0 - 14} y={708} s={26} w={700} c={C.text} a="end" o={b2}>3</Tx>
      <Tx x={X0 + 40} y={708} s={28} w={700} c={C.text} a="start" o={b2}>8.4 ms</Tx>
      <line x1={X0} y1={745} x2={xs(650)} y2={745} stroke={C.dim} strokeWidth={3} opacity={b1} />
      {[0, 100, 200, 300, 400, 500, 600].map(t => <g key={t} opacity={b1}><line x1={xs(t)} y1={738} x2={xs(t)} y2={752} stroke={C.dim} strokeWidth={2} /><Tx x={xs(t)} y={782} s={24} f={MONO} c={C.dim}>{t}</Tx></g>)}
      <Tx x={xs(650) + 20} y={782} s={24} c={C.dim} a="start" o={b1}>ms</Tx>
      {lift > 0 && grow <= 0 ? <rect x={mix(X0, 899 - sliverW / 2, lift)} y={mix(672, 826, lift)} width={sliverW} height={50} rx={3} fill={C.text} /> : null}
      {ticksO > 0 ? <g opacity={ticksO}>{[0, 2, 4, 6, 8].map(t => <g key={t}><line x1={899 + (t / 8.4 - 0.5) * sliverW * factor} y1={884} x2={899 + (t / 8.4 - 0.5) * sliverW * factor} y2={898} stroke={C.text} strokeWidth={2} /><Tx x={899 + (t / 8.4 - 0.5) * sliverW * factor} y={926} s={24} f={MONO} c={C.text}>{t}</Tx></g>)}
        <Tx x={899 + 0.5 * sliverW * factor + 24} y={926} s={24} c={C.text} a="start">ms</Tx>
        <Tx x={X0 - 14} y={862} s={26} w={700} c={C.gold} a="end">3 ×72</Tx></g> : null}
      {third > 0 ? <g opacity={third}>
        <rect x={X0} y={950} width={xs(13) - X0} height={36} rx={3} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="6 5" />
      </g> : null}
    </Sv>
    {grow > 0 ? <Fx x={199} y={820} w={1400} h={62} effects={[scale({scale: sc, vertical: false})]}>
      <div style={{position: 'absolute', left: 700 - sliverW / 2, top: 6, width: sliverW, height: 50, background: C.text, borderRadius: 3}} />
    </Fx> : null}
    <Illus x={xs(13) + 30} y={948} t="illustration: a wake that skips the kernel" at="much" />
  </>;
};
