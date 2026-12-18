// The loop that sleeps (S0701 to S0704).
import React from 'react';
import R from '@dimforge/rapier3d-compat';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS, In, Ring} from '../kit';
import {Illus} from '../fx';
import {V, LOOP, FIX} from '../values';
import {useBaked, once} from '../lib3d';
import {Ground, CommandHut, Bell, Annunciator, Bits} from '../station';
import {Pane, B, CLine, Code, clamp01, ez, lerp, li, since, smooth, mix} from '../motifs';

const LINES = LOOP.split('\n');

// ================================================================ S0701 The annunciator board
export const S0701: React.FC = () => {
  const S = useS();
  // which lines are lit as the narration walks the loop
  const steps: [string, number[]][] = [['bit', [0]], ['copy', [6, 7, 8]], ['while', [9]], ['hex1', [11]], ['hex2', [12]], ['feed', [13]], ['again', [14, 15, 16]], ['once', [18, 19, 20, 21, 22, 23]]];
  let hl: number[] = [];
  for (const [k, ls] of steps) if (S.on(k)) hl = ls;
  // both bells ring and both flags drop; each handler lifts its own flag back
  const drop1 = ez(S, 'bit', 14, 20) * (1 - ez(S, 'hex1', 16, 8));
  const drop2 = ez(S, 'bit', 14, 30) * (1 - ez(S, 'hex2', 16, 8));
  const bits = S.on('hex2', 8) ? V.flags[2] : S.on('hex1', 8) ? V.flags[1] : S.on('bit', 20) ? V.flags[0] : '00000000';
  const ring1 = clamp01((S.f - S.at('bit', 4)) / 30), ring2 = clamp01((S.f - S.at('bit', 14)) / 30);
  const awake = 1 - li(S, 'once', 30, 20);
  return <>
    <Code x={40} y={108} text={LOOP} s={26} lh={1.3} hl={hl} at="t0" pad="10px 22px" />
    <Svg>
      <text x={1490} y={136} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.snow}>the cause</text>
      <Annunciator x={1490} y={156} s={1.25} drop={[drop1, drop2]} />
      <Bits x={1494} y={490} bits={bits} />
      <rect x={1462} y={950} width={470} height={140} fill="#d6e0ec" /><path d="M 1462 952 Q 1600 938 1700 950 T 1932 948" fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.5} />
      <Bell x={1520} y={970} s={0.5} ring={S.on('bit', 4) ? ring1 : 0} lit={ring1 > 0 && ring1 < 1 ? 1 : 0} />
      <Bell x={1862} y={970} s={0.5} ring={S.on('bit', 14) ? ring2 : 0} lit={ring2 > 0 && ring2 < 1 ? 1 : 0} />
      <CommandHut x={1690} y={968} w={250} awake={awake} seed="c71" sign={false} />
    </Svg>
    <Illus x={1494} y={560} t="illustration" at="bit" />
  </>;
};

// ================================================================ S0702 Pause: the gap
const LAST = LINES.slice(18, 24).map(l => l.slice(8));
export const S0702: React.FC = () => {
  const S = useS();
  const steps: [string, number[]][] = [['off', [0]], ['check', [1]], ['on', [2]], ['sleep', [3]]];
  let hl: number[] = [];
  for (const [k, ls] of steps) if (S.on(k)) hl = ls;
  const LH = 30 * 1.5, Y0 = 300;
  const gapY = Y0 + 12 + LH * 3 + 2;                 // between InterruptsOn(); and GoToSleep();
  const arrow = ez(S, 'fires', 16);
  return <>
    <H>Pause: the gap</H>
    <Code x={70} y={Y0} text={LAST.join('\n')} s={30} lh={1.5} hl={hl} pad="12px 22px" />
    <Svg>
      {arrow > 0 ? <g opacity={arrow}>
        <path d={`M 300 760 C 300 ${gapY + 120} 160 ${gapY + 40} ${lerp(40, 92, arrow)} ${gapY}`} fill="none" stroke={C.amber} strokeWidth={4} />
        <polygon points={`${lerp(40, 92, arrow) + 14},${gapY} ${lerp(40, 92, arrow) - 4},${gapY - 10} ${lerp(40, 92, arrow) - 2},${gapY + 12}`} fill={C.amber} />
        <line x1={92} x2={760} y1={gapY} y2={gapY} stroke={C.amber} strokeWidth={3} strokeDasharray="10 8" />
      </g> : null}
      <Annunciator x={1490} y={300} s={1.15} drop={[0, 0]} />
    </Svg>
    <In at="fires" x={230} y={770} from="pop"><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.amber, background: 'rgba(8,15,27,0.85)', border: `3px dashed ${C.amber}`, borderRadius: 12, padding: '8px 22px', whiteSpace: 'nowrap'}}>the timer fires here?</div></In>
    <Ring x={1660} y={800} />
  </>;
};

// ================================================================ S0703 Two futures from one bell
// Rapier, baked once: snow falls on the command hut's roof. The world is snapshotted at the bell; one copy keeps a
// cold roof (snow piles up), the other gets a warm one (snow slides off). Positions are in metres, 80 px a metre.
const K = 80, NSNOW = 150, SUB = 5, PRE = 36;
type Pose = {x: number; y: number; a: number}[];
type Baked = {pre: Pose[]; cold: Pose[]; warm: Pose[]};
const bakeFutures = (frames: number) => once('s0703-' + frames, async (): Promise<Baked> => {
  await R.init();
  const w0 = new R.World({x: 0, y: -9.81, z: 0});
  w0.timestep = 1 / 30 / SUB;
  w0.createCollider(R.ColliderDesc.cuboid(20, 0.5, 2).setTranslation(0, -0.5, 0).setFriction(1));
  w0.createCollider(R.ColliderDesc.cuboid(2.5, 1.5, 1).setTranslation(0, 1.5, 0).setFriction(1));            // the walls
  const half = Math.hypot(2.5, 1.5) / 2, ang = Math.atan2(1.5, 2.5);
  const roof = [-1, 1].map(sg => w0.createCollider(R.ColliderDesc.cuboid(half + 0.12, 0.08, 1)
    .setTranslation(sg * 1.25, 3.75, 0).setRotation({x: 0, y: 0, z: Math.sin(-sg * ang / 2), w: Math.cos(ang / 2)}).setFriction(1.2)).handle);
  const flakes: number[] = [];
  for (let i = 0; i < NSNOW; i++) {
    const b = w0.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation((rnd('sx' + i) - 0.5) * 6.4, 5 + rnd('sy' + i) * 16, (rnd('sz' + i) - 0.5) * 0.6)
      .setLinearDamping(5).setAngularDamping(2).enabledTranslations(true, true, false).enabledRotations(false, false, true));
    w0.createCollider(R.ColliderDesc.cuboid(0.1, 0.1, 0.1).setFriction(1).setDensity(0.4), b);
    flakes.push(b.handle);
  }
  const pose = (w: R.World): Pose => flakes.map(h => { const b = w.getRigidBody(h), p = b.translation(), q = b.rotation(); return {x: p.x, y: p.y, a: 2 * Math.atan2(q.z, q.w)}; });
  const run = (w: R.World, n: number) => { const out: Pose[] = []; for (let f = 0; f < n; f++) { out.push(pose(w)); for (let k = 0; k < SUB; k++) w.step(); } return out; };
  const pre = run(w0, PRE);
  const snap = w0.takeSnapshot();
  const cold = R.World.restoreSnapshot(snap), warm = R.World.restoreSnapshot(snap);
  for (const h of roof) { const c = warm.getCollider(h); c.setFriction(0.0); c.setFrictionCombineRule(R.CoefficientCombineRule.Min); }
  const out = {pre, cold: run(cold, frames), warm: run(warm, frames)};
  w0.free(); cold.free(); warm.free();
  return out;
});
const Snow: React.FC<{pose: Pose; cx: number; base: number}> = ({pose, cx, base}) => <g>{pose.map((p, i) => {
  const x = cx + p.x * K, y = base - p.y * K;
  return y < 150 ? null : <rect key={i} x={x - 8} y={y - 8} width={16} height={16} rx={5} fill="#f4f8fc" stroke="#b9c9da" strokeWidth={1} transform={`rotate(${-p.a * 180 / Math.PI}, ${x}, ${y})`} />;
})}</g>;
export const S0703: React.FC = () => {
  const S = useS();
  const split = S.at('t0', PRE), fix = S.at('fix');
  const B_ = useBaked(() => bakeFutures(Math.ceil(S.dur) + 10), []);
  if (!B_) return null;
  const sp = ez(S, split, 26);
  const LX = lerp(960, 480, sp), RX = 1440, BASE = 900;
  // the bell rings at the start, in the gap; the 0x01 flag drops
  const ring = clamp01(S.f / 34), drop = ez(S, 't0', 14, 6);
  const leftPose = S.f < split ? B_.pre[Math.min(PRE - 1, S.f)] : B_.cold[Math.min(B_.cold.length - 1, S.f - split)];
  const rightRun = S.f >= fix ? S.f - fix : 0;
  const rightPose = B_.warm[Math.min(B_.warm.length - 1, rightRun)];
  const leftAwake = 1 - li(S, 'sleeps', 14);
  const merge = ez(S, 'fix', 24), wake = li(S, 'fix', 8, 22);
  const rightDrop = 1 - ez(S, 'fix', 16, 34);
  const frozen = S.on(split) && !S.on('fix');
  return <>
    <H>A missed bell</H>
    <Svg>
      <Ground y0={BASE - 10} seed="s73" ridge={false} />
      <CommandHut x={LX} y={BASE} w={400} awake={S.f < split ? 0.6 : 0.6 * leftAwake} seed="c73a" sign={false} />
      <Bell x={LX + 300} y={BASE} s={0.6} ring={ring < 1 ? ring : 0} lit={ring < 1 ? 1 - ring : 0} />
      <Annunciator x={LX - 420} y={560} s={0.7} drop={[drop, 0]} />
      <Snow pose={leftPose} cx={LX} base={BASE} />
      {sp > 0 ? <g opacity={sp}>
        <line x1={960} x2={960} y1={200} y2={1020} stroke={rgba(C.snow, 0.5)} strokeWidth={3} />
        <CommandHut x={RX} y={BASE} w={400} awake={lerp(0.6 * (S.on('fix') ? 0 : 1), 1, wake)} seed="c73b" sign={false} />
        <Bell x={RX + 300} y={BASE} s={0.6} ring={0} lit={0} />
        <Annunciator x={RX - 420} y={560} s={0.7} drop={[drop * rightDrop, 0]} />
        <Snow pose={rightPose} cx={RX} base={BASE} />
        {frozen ? <rect x={964} y={200} width={956} height={820} fill="#0f1a2b" opacity={0.45} /> : null}
      </g> : null}
    </Svg>
    {/* the two lines over each half; on the right they slide together into one step */}
    {sp > 0 ? <>
      <div style={{position: 'absolute', left: 60, top: 216, opacity: sp, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.snow}}>as written</div>
      <div style={{position: 'absolute', left: 1000, top: 216, opacity: sp, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.amber}}>one step</div>
      <div style={{position: 'absolute', left: 60, top: 270, opacity: sp, background: 'rgba(7,13,24,0.92)', borderRadius: 12, padding: '8px 20px', fontFamily: MONO, fontSize: 28, lineHeight: 1.4}}>
        <div><CLine t="InterruptsOn();" /></div><div><CLine t="GoToSleep();" /></div></div>
      <div style={{position: 'absolute', left: 1000, top: 270, opacity: sp, background: 'rgba(7,13,24,0.92)', borderRadius: 12, padding: '8px 20px', fontFamily: MONO, fontSize: 28, lineHeight: 1.4, width: 520, height: 98, boxSizing: 'border-box'}}>
        {merge < 1 ? <>
          <div style={{position: 'absolute', left: 20, top: 8 + 19 * merge, opacity: 1 - merge}}><CLine t="InterruptsOn();" /></div>
          <div style={{position: 'absolute', left: 20, top: 47 - 19 * merge, opacity: 1 - merge}}><CLine t="GoToSleep();" /></div>
        </> : null}
        {merge > 0 ? <div style={{position: 'absolute', left: 20, top: 27, opacity: merge}}><CLine t={FIX} /></div> : null}
      </div>
      {S.on('fix') ? <div style={{position: 'absolute', left: 1540, top: 296, opacity: merge, fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', textTransform: 'uppercase'}}>sketch</div> : null}
    </> : null}
    <Pane at="sleeps" x={60} y={400} s={24} nowrap>the handler sets its bit → the processor sleeps anyway</Pane>
    <Pane at="nothing" x={60} y={460} s={24} nowrap>→ the work waits for the next interrupt</Pane>
    <Pane at="fix" x={1000} y={400} s={24} nowrap>fix: enable interrupts and sleep in one step</Pane>
    <Illus x={1650} y={216} t="illustration" at={split} />
  </>;
};

// ================================================================ S0704 The ticker tape
const HX7 = 470, HB7 = 860, SLOT = {x: HX7 + 210, y: 760}, PITCH = 150;
export const S0704: React.FC = () => {
  const S = useS();
  const T = V.tape as string[];
  // when each line is printed: four passes from {print}, then one more pass at {during}, the 02 at {bits}, then 00
  const p0 = S.at('print');
  const times = [p0, p0 + 36, p0 + 72, p0 + 108, S.at('during'), S.at('bits'), S.at('bits', 40)];
  const printed = times.filter(t => S.f >= t).length;
  const feed = times.reduce((acc, t) => acc + ez(S, t, 14), 0);        // the tape advances one pitch per line
  const lastT = times[Math.max(0, printed - 1)];
  const cur = printed ? T[printed - 1] : '00';
  const awake = printed && cur !== '00' ? li(S, lastT, 8) : printed ? 1 - li(S, lastT, 16) : 0.2;
  const convRing = clamp01((S.f - S.at('during', 30)) / 34);
  const timerRing = (t: number) => clamp01((S.f - t + 10) / 30);
  return <>
    <H>Why the loop does the work</H>
    <Svg>
      <Ground y0={HB7 - 10} seed="s74" />
      <Bell x={140} y={HB7} s={0.8} ring={[times[0], times[4]].some(t => S.f >= t - 10 && S.f < t + 20) ? timerRing(S.f >= times[4] - 10 ? times[4] : times[0]) : 0} lit={0} />
      <text x={140} y={HB7 + 40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.ink}>slow timer</text>
      <Bell x={HX7 + 380} y={HB7} s={0.8} ring={S.on('during', 30) && convRing < 1 ? convRing : (S.f >= times[2] - 10 && S.f < times[2] + 20 ? clamp01((S.f - times[2] + 10) / 30) : 0)} lit={0} />
      <text x={HX7 + 380} y={HB7 + 40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.ink}>converter</text>
      <CommandHut x={HX7} y={HB7} w={400} awake={awake} seed="c74" />
      {/* the tape: out of a slot in the hut's wall, over to the right */}
      <rect x={SLOT.x - 6} y={SLOT.y - 44} width={12} height={88} rx={3} fill="#20262e" />
      <rect x={SLOT.x} y={SLOT.y - 34} width={Math.min(1760 - SLOT.x, 40 + feed * PITCH)} height={68} fill="#f1ece0" stroke="#a99a7c" strokeWidth={2} />
      {T.slice(0, printed).map((c, i) => {
        const x = SLOT.x + 40 + (feed - i - 1) * PITCH + 50;
        if (x > 1720) return null;
        return <g key={i}><text x={x} y={SLOT.y + 14} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={40} fill={c === '00' ? '#8d96a3' : C.ink}>{c}</text>
          {i ? <text x={x + PITCH / 2} y={SLOT.y + 10} textAnchor="middle" fontFamily={MONO} fontSize={30} fill="#8d96a3">·</text> : null}</g>;
      })}
    </Svg>
    {S.on('during') && !S.on('bits', 40) ? <div style={{position: 'absolute', left: HX7 - 150, top: 420, opacity: li(S, 'during', 10), fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.amber, background: 'rgba(8,15,27,0.85)', borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap'}}>slow timer handler running</div> : null}
    <Pane at="short" x={1000} y={220} s={28} nowrap>short handlers: a <B>responsive</B> system</Pane>
    <Pane at="print" x={1000} y={300} s={28} w={720}>print the cause each pass: a record of what woke it</Pane>
    <Pane at="during" x={1000} y={420} s={28} w={720}>interrupts during a handler: picked up next look</Pane>
    <Illus x={100} y={960} t="illustration" />
  </>;
};
