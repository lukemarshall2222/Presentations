// S4: let the types say "once"
import React, {useMemo} from 'react';
import R3 from '@dimforge/rapier3d-compat';
import {C, FONT, MONO, HAND, rgba, useS, P, Park, Sv, Tx, mix, seg, ease, cl01, Vignette, Hand, Parcel, DropSite, dropG, LampPost, PinAt, Enamel, Gate, TH, BW, BH, Wall, wallG, PinToken, KeyToken, Padlock} from '../world';
import {Illus, Note} from '../series';
import {RustCard, TerminalCard, CompilerMessage, msgGeom} from '../rustkit';
import {SceneCtx, FrameCtx} from '../kit';
import {useBaked, once, Matter, bakeMatter, snapAt} from '../lib3d';
import {Head} from './c';
import {S0001} from './a';
import timingJson from '../timing.json';
import {cueFrames, sceneFrames} from '../timeline.mjs';
import * as code from '../code';

type K = string | number;

// ------------------------------------------------------------------ S0401 · tokens that are spent
export const S0401: React.FC = () => {
  const S = useS();
  const VX = 1060, VY = 130, VW = 760, VH = 800, X = 80, Y = 600 - 8 * BH, D = dropG(X, Y, 4, 8, 1, 4, 110);
  // the pin token goes into the post and becomes the pin
  const sp = S.ease('sender', 26);
  const tokX = mix(560, D.lx + 30, sp), tokY = mix(700, D.pinY, sp);
  const becomes = seg(sp, 0.85, 1);
  // the key goes into the brick, turns, the brick opens, the bow snaps off
  const kp = S.ease('receiver', 22), turn = S.ease('receiver', 12, 22), snap = S.ease('receiver', 12, 38);
  const out = S.ease('receiver', 18, 36) * 0.6;
  const keyX = mix(220, D.cx + 70, kp), keyY = mix(720, D.cy, kp);
  const again = S.lin('dup', 16);
  return <>
    <RustCard code={code.IFACE} x={90} y={140} s={30} at={0} d={4}
      hl={[{line: 0, at: 'sender', d: -40, color: C.blue}, {line: 2, at: 'sender', color: TH.A}, {line: 6, at: 'receiver', color: TH.main}]} />
    <Illus x={90} y={570} t="signatures only" />
    <Head x={90} y={650} at="compile" s={36}>better: a compile error</Head>
    <Head x={90} y={720} at="value" s={36}>take it by value: <span style={{fontFamily: MONO, color: C.blue}}>send(self, …)</span></Head>
    <Head x={90} y={790} at="moves" s={32} c={C.dim}>a type that isn't Copy moves away when the method is called</Head>
    <Head x={90} y={860} at="one" s={32} c={C.green}>move them anywhere; never duplicate them</Head>
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v41" ground={0.75} dusk={0.7}>
      <DropSite x={X} y={Y} cols={4} rows={8} lc={1} lr={4} lampDx={110} lampH={560} id="d41" pin={becomes > 0.99 ? 1 : 0} out={out}
        inside={<Parcel x={D.cx} y={D.cy} w={D.hw - 10} h={D.hh - 10} />} />
      {/* the gloved hand with the pin token */}
      <Hand x={tokX - 30 + (becomes > 0.99 ? S.ease('sender', 20, 30) * 200 : 0)} y={tokY + 10} ang={160 - sp * 20} kind="glove" s={0.5} o={S.lin(0, 12, 6)} />
      {becomes < 1 ? <PinToken x={tokX} y={tokY} s={0.9} o={1 - becomes} /> : null}
      {becomes > 0 && becomes < 1 ? <circle cx={D.lx + 30} cy={D.pinY} r={40 * becomes} fill={rgba(P.pin, 0.5 * (1 - becomes))} /> : null}
      {/* the bare hand with the key */}
      <Hand x={keyX + 60 + (snap > 0.5 ? S.ease('receiver', 20, 52) * 260 : 0)} y={keyY + 30} ang={200} kind="bare" s={0.5} o={S.lin(0, 12, 6)} />
      <g transform={`rotate(${turn * 90} ${keyX} ${keyY})`}><KeyToken x={keyX} y={keyY} s={0.8} rot={180} snapped={snap} /></g>
      {/* a second reach finds nothing to reach for */}
      {again > 0 ? <g opacity={again}>
        <circle cx={560} cy={700} r={46} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 7" />
        <circle cx={220} cy={720} r={46} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 7" />
        <text x={390} y={650} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text}>nothing left to reach for</text>
      </g> : null}
      <text x={560} y={640} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={TH.A} opacity={S.lin(0, 12, 10) * (1 - sp)}>Sender</text>
      <text x={220} y={660} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={TH.main} opacity={S.lin(0, 12, 10) * (1 - kp)}>Receiver</text>
    </Vignette>
  </>;
};

// ------------------------------------------------------------------ S0402 · held by two ropes (Rapier)
const ROPE = {A: [[170, 110], [530, 110]] as [number, number][], att: [[-90, -45], [90, -45]] as [number, number][], bw: 220, bh: 90};
const bakeRopes = (frames: number) => once('ropes' + frames, async () => {
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / 4;
  const u = (px: number) => px / 100, v = (py: number) => -py / 100;
  const anchors = ROPE.A.map(([x, y]) => w.createRigidBody(R3.RigidBodyDesc.fixed().setTranslation(u(x), v(y), 0)));
  const brick = w.createRigidBody(R3.RigidBodyDesc.kinematicPositionBased().setTranslation(3.5, -5.6, 0).setAngularDamping(1.2).setLinearDamping(0.35).enabledTranslations(true, true, false).enabledRotations(false, false, true));
  w.createCollider(R3.ColliderDesc.cuboid(1.1, 0.45, 0.3).setDensity(2), brick);
  ROPE.att.forEach(([ax, ay], i) => w.createImpulseJoint(R3.JointData.rope(2.7, {x: 0, y: 0, z: 0}, {x: u(ax), y: v(ay), z: 0}), anchors[i], brick, true));
  const out: {x: number; y: number; a: number}[] = [];
  for (let k = 0; k < frames; k++) {
    if (k < 24) { const p = k / 23, e = 1 - Math.pow(1 - p, 3); brick.setNextKinematicTranslation({x: 3.5 - 0.9 * e, y: -5.6 + 1.6 * e, z: 0}); }
    if (k === 24) { brick.setBodyType(R3.RigidBodyType.Dynamic, true); brick.setLinvel({x: -1.6, y: 0.6, z: 0}, true); }
    const t = brick.translation(), r = brick.rotation();
    out.push({x: t.x * 100, y: -t.y * 100, a: -2 * Math.atan2(r.z, r.w)});
    for (let j = 0; j < 4; j++) w.step();
  }
  w.free();
  return out;
});
export const S0402: React.FC = () => {
  const S = useS();
  const VX = 1120, VY = 130, VW = 700, VH = 640;
  const f0 = S.at('both'), frames = Math.max(30, S.dur - f0 + 2);
  const B = useBaked(() => bakeRopes(frames), [frames]);
  const k = Math.max(0, S.f - f0);
  const b = B ? B[Math.min(B.length - 1, k)] : {x: 350, y: 560, a: 0};
  const ca = Math.cos(b.a), sa = Math.sin(b.a);
  const corner = ([ax, ay]: [number, number]) => [b.x + ax * ca - ay * sa, b.y + ax * sa + ay * ca];
  const ropes = S.on('both');
  const blow = S.ease('inuse', 40);
  return <>
    <RustCard code={code.TYPED_STRUCTS} x={90} y={130} s={26} at={0} d={4}
      hl={[{line: 1, at: 'arc', from: 13, to: 29, color: C.teal}, {line: 5, at: 'arc', from: 13, to: 29, color: C.teal}, {line: 8, at: 'private', color: C.violet}]} />
    <RustCard code={code.CHANNEL_FN} x={90} y={662} s={26} at="arc" d={14} hl={[{line: 1, at: 'arc', d: 30, from: 12, to: 20, color: C.teal}, {line: 5, at: 'arc', d: 50, color: C.gold}]} />
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v42" ground={0.88} dusk={0.7}>
      {/* the railing from before, with the white ribbon that comes untied and blows away */}
      <rect x={0} y={250} width={VW} height={10} rx={4} fill={P.ironHi} opacity={0.7} />
      {blow < 1 ? <g transform={`translate(${blow * 520},${-blow * 280}) rotate(${blow * 160} 620 280)`} opacity={1 - seg(blow, 0.7, 1)}>
        <path d={`M620,255 q${-10 - blow * 30},40 ${8 + blow * 40},${110 - blow * 50}`} stroke="#f6f3ea" strokeWidth={12} fill="none" strokeLinecap="round" />
      </g> : null}
      <Wall x={130} y={VH * 0.88 - 3 * BH - 30} cols={4} rows={3} lc={1} lr={1} id="w42" noLoose />
      {ropes ? ROPE.A.map((a, i) => { const [cx, cy] = corner(ROPE.att[i]); return <line key={i} x1={a[0]} y1={a[1] + 20} x2={cx} y2={cy} stroke="#cdb98f" strokeWidth={6} strokeLinecap="round" />; }) : null}
      <PinToken x={ROPE.A[0][0]} y={ROPE.A[0][1] - 26} s={1} o={S.lin('both', 12, -6)} />
      <g opacity={S.lin('both', 12, -6)}><KeyToken x={ROPE.A[1][0]} y={ROPE.A[1][1]} s={0.9} rot={0} /></g>
      <text x={40} y={120} textAnchor="start" fontFamily={MONO} fontWeight={700} fontSize={26} fill={TH.A} opacity={S.lin('both', 12)}>Sender</text>
      <text x={VW - 30} y={180} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={26} fill={TH.main} opacity={S.lin('both', 12)}>Receiver</text>
      <g transform={`translate(${b.x},${b.y}) rotate(${(b.a * 180) / Math.PI})`}>
        <rect x={-ROPE.bw / 2} y={-ROPE.bh / 2} width={ROPE.bw} height={ROPE.bh} rx={6} fill={P.brickHi} stroke="#5a2e22" strokeWidth={3} />
        <rect x={-ROPE.bw / 2 + 40} y={-ROPE.bh / 2 + 18} width={ROPE.bw - 80} height={ROPE.bh - 36} rx={4} fill="#120d0a" />
        <Parcel x={0} y={0} w={ROPE.bw - 100} h={ROPE.bh - 50} />
        {S.on('arc') ? <g opacity={S.lin('arc', 12)}><circle cx={ROPE.bw / 2 + 4} cy={-ROPE.bh / 2} r={30} fill={C.bg} stroke={C.teal} strokeWidth={4} />
          <text x={ROPE.bw / 2 + 4} y={-ROPE.bh / 2 + 12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.teal}>2</text></g> : null}
      </g>
      <text x={30} y={VH - 30} textAnchor="start" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.teal} opacity={S.lin('arc', 12, 20)}>Arc: counts its owners</text>
    </Vignette>
    {S.on('inuse') ? <div style={{position: 'absolute', left: 1120, top: 800, opacity: S.lin('inuse', 10), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.dim, padding: '8px 20px', borderRadius: 12, border: `2px solid ${rgba(C.red, 0.6)}`}}>
      <span style={{position: 'relative'}}>in_use: AtomicBool<span style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 5, background: C.red, transformOrigin: 'left', transform: `scaleX(${S.ease('inuse', 14, 6)})`}} /></span></div> : null}
    <Note x={1120} y={880} w={700} at="inuse" d={20} s={28}>the types already guarantee a single send</Note>
  </>;
};

// ------------------------------------------------------------------ S0403 · the sign comes down
export const S0403: React.FC = () => {
  const S = useS();
  const VX = 1240, VY = 130, VW = 580, VH = 800;
  const bolt = (i: number) => S.ease('never', 16, 10 + i * 12);
  const lift = S.ease('never', 30, 64);
  const pulse = seg(S.f, S.at('still', 4), S.at('still', 30));
  const lx = 300, ground = VH * 0.9;
  return <>
    <RustCard code={code.TYPED_SEND} x={90} y={130} s={26} at={0} d={4} hl={[{line: 1, at: 'never', color: C.green}, {line: 2, at: 'move', from: 4, to: 34, color: TH.A}]} />
    <RustCard code={code.TYPED_RECV} x={90} y={470} s={26} at="move" d={10} hl={[{line: 5, at: 'move', d: 20, from: 4, to: 30, color: TH.main}, {line: 7, at: 'still', color: C.red}, {line: 6, at: 'swaps', from: 22, to: 46, color: C.gold}]} />
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v43" ground={0.9} dusk={0.7}>
      <LampPost x={lx} y={ground} h={700} lit={0.8} pin={0} id="v43lp" />
      <g transform={`translate(${lift * 120},${-lift * 420}) rotate(${lift * -14} ${lx} 260)`} opacity={1 - seg(lift, 0.7, 1)}>
        <Enamel x={lx} y={230} w={540} h={74} s={24} bolts={[0, 1, 2, 3].map(bolt)}>can't send more than one message!</Enamel>
      </g>
      <Wall x={30} y={ground - 4 * BH} cols={4} rows={4} lc={1} lr={1} id="w43" />
      <g>
        <Enamel x={250} y={ground - 4 * BH - 110} w={380} h={70} s={26}>no message available!</Enamel>
        {pulse > 0 && pulse < 1 ? <rect x={250 - 190 - 10 * pulse} y={ground - 4 * BH - 110 - 10 * pulse} width={380 + 20 * pulse} height={70 + 20 * pulse} rx={14} fill="none" stroke={C.red} strokeWidth={6} opacity={1 - pulse} /> : null}
      </g>
    </Vignette>
    <Head x={1240} y={950} at="never" d={70} s={30} c={C.green}>send can no longer panic</Head>
  </>;
};

// ------------------------------------------------------------------ S0404 · lights out, last one leaving
export const S0404: React.FC = () => {
  const S = useS();
  const VX = 90, VY = 130, VW = 1730, VH = 520, ground = VH * 0.86;
  const n = S.on('second', 10) ? 0 : S.on('goes', 10) ? 1 : 2;
  const leave1 = S.ease('goes', 30), leave2 = S.ease('second', 30, -10);
  const dark = S.lin('second', 10, 10);
  const X = 160, Y = ground - 5 * BH, D = dropG(X, Y, 4, 5, 1, 2, 110);
  const flush = 1 - S.ease('second', 18, 12);
  const empty = S.on('second', 12);
  const gateX = 880;
  return <>
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v44" ground={0.86} dusk={mix(1.2, 1.7, dark)}>
      <DropSite x={X} y={Y} cols={4} rows={5} lc={1} lr={2} lampDx={110} lampH={300} id="d44" pin={empty ? 0 : 1} out={0.5 * flush}
        inside={!empty ? <Parcel x={D.cx} y={D.cy} w={D.hw - 10} h={D.hh - 10} /> : null} lit={1 - dark} />
      {/* the gate and its lodge with a counter in the window */}
      <rect x={gateX - 20} y={ground - 330} width={40} height={330} fill={P.ironLo} /><rect x={gateX + 380} y={ground - 330} width={40} height={330} fill={P.ironLo} />
      <Gate hx={gateX + 20} y={ground} w={110} h={300} swing={0.15} />
      <g transform={`translate(${gateX + 380 + 20},0) scale(-1,1)`}><Gate hx={0} y={ground} w={110} h={300} swing={0.15} /></g>
      <rect x={gateX + 470} y={ground - 260} width={300} height={260} fill={P.woodLo} />
      <path d={`M${gateX + 450},${ground - 260} L${gateX + 620},${ground - 360} L${gateX + 790},${ground - 260} Z`} fill={P.brickLo} />
      <rect x={gateX + 540} y={ground - 210} width={160} height={120} rx={6} fill={mix(1, 0, dark) > 0.5 ? P.lamp : '#2a2d33'} opacity={1} />
      <rect x={gateX + 540} y={ground - 210} width={160} height={120} rx={6} fill={rgba(P.lamp, 0.9 * (1 - dark))} />
      <text x={gateX + 620} y={ground - 125} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={76} fill={dark > 0.5 ? C.dim : '#2a2016'}>{n}</text>
      {/* the two holders leave through the gate */}
      <g transform={`translate(${mix(820, gateX + 200, leave1) + leave1 * 400},${ground - 120})`} opacity={1 - seg(leave1, 0.75, 1)}><Hand x={0} y={0} ang={0} kind="glove" s={0.5} /><PinToken x={14} y={-4} s={0.7} /></g>
      <g transform={`translate(${mix(700, gateX + 200, leave2) + leave2 * 400},${ground - 60})`} opacity={1 - seg(leave2, 0.75, 1)}><Hand x={0} y={0} ang={0} kind="bare" s={0.5} /><KeyToken x={14} y={0} s={0.6} /></g>
    </Vignette>
    <TerminalCard x={90} y={690} s={28} at="goes" d={4} cmd="" title="output" lines={[
      {t: code.TYPED_OUT.split('\n')[0], at: 'goes', d: 14},
      {t: code.TYPED_OUT.split('\n')[1], at: 'second', d: 10, c: C.gold},
      {t: code.TYPED_OUT.split('\n')[2], at: 'second', d: 24},
    ]} />
    <Head x={800} y={720} at="dropped" s={32}>the count reaches 0: the channel is dropped</Head>
    <Head x={800} y={790} at="changes" s={30} c={C.dim}>the test barely changes: it still parks and unparks by hand</Head>
  </>;
};

// ------------------------------------------------------------------ S0405 · the bird box (callback to S0-1)
const T0 = (timingJson as any).S0001;
const S1CTX = {cues: cueFrames(T0), dur: sceneFrames(T0, false, 0), gaps: [], id: 'S0001'};
export const S0405: React.FC = () => {
  const S = useS();
  const z = S.ease(0, 36, 6);
  const zoom = 1 + 1.4 * z;
  const cx = 1520, cy = 560;
  const dim = S.lin('twice', 14, 20);
  const G = msgGeom(250, 330, 26);
  const unfold = S.ease('twice', 24, 22);
  const away = S.ease('moved', 40, 10);
  return <>
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `translate(${(960 - cx) * z}px,${(560 - cy) * z}px) scale(${zoom})`, opacity: 1 - 0.65 * dim}}>
      <SceneCtx.Provider value={S1CTX as any}><FrameCtx.Provider value={S1CTX.dur - 1}><S0001 /></FrameCtx.Provider></SceneCtx.Provider>
    </div>
    {unfold > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: `inset(0 0 ${(1 - unfold) * 100}% 0)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 330 + 400 * unfold, overflow: 'hidden'}}>
        <CompilerMessage text={code.E0382} x={250} y={330} s={26} at="twice" d={22} stagger={4} />
      </div>
    </div> : null}
    {/* the ---- under the first call is the pin token being carried away; the ^^^^^^ under the second, an empty glove */}
    {S.on('moved') ? <Sv>
      <g opacity={S.lin('moved', 10)}><path d={`M${1680},${G.lineY(4)} H${1730}`} stroke={C.blue} strokeWidth={4} strokeDasharray="8 6" /></g>
      <g opacity={S.lin('moved', 10) * (1 - seg(away, 0.85, 1))} transform={`translate(${away * 260},${-away * 30})`}><PinToken x={1770} y={G.lineY(4)} s={0.6} /></g>
      <g opacity={S.lin('cant', 10)}><path d={`M${1680},${G.lineY(6)} H${1720}`} stroke={C.red} strokeWidth={4} strokeDasharray="8 6" /><Hand x={1800} y={G.lineY(6)} ang={180} kind="glove" s={0.3} grip={1} />
        <text x={1790} y={G.lineY(6) + 60} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.text}>empty</text></g>
    </Sv> : null}
    <Illus x={250} y={750} t="output trimmed" at="twice" d={30} />
    {S.on('ub') ? <div style={{position: 'absolute', left: 250, top: 820, display: 'flex', gap: 18, alignItems: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>
      {[['undefined behaviour', C.red], ['a panic', C.gold], ['an error message', C.green]].map(([t, c], i) => <React.Fragment key={i}>
        {i ? <span style={{opacity: S.lin('ub', 10, i * 14), color: C.dim}}>⇒</span> : null}
        <span style={{opacity: S.lin('ub', 10, i * 14), padding: '6px 18px', borderRadius: 12, border: `2.5px solid ${c}`, background: rgba(c as string, 0.12)}}>{t}</span></React.Fragment>)}
    </div> : null}
  </>;
};

// ------------------------------------------------------------------ S0406 · five tiles and a magnet (Matter.js magnetism)
const TILES = [
  {t: 'safety', x: 420, y: 420, f: 1, cue: 'safety'},
  {t: 'convenience', x: 460, y: 800, f: 1, cue: 'conv'},
  {t: 'flexibility', x: 1000, y: 340, f: 0.04, cue: 'flex'},
  {t: 'simplicity', x: 940, y: 860, f: 0.04, cue: 'simp'},
  {t: 'performance', x: 1180, y: 600, f: -1, cue: 'perf'},
];
const MAG = {x: 860, y: 600, r: 84}, HEAP = {x: 1640, y: 600};
const bakeMagnet = (starts: number[], frames: number) => bakeMatter(frames, (e) => {
  e.gravity.y = 0;
  const {Bodies, Composite} = Matter;
  const tiles = TILES.map((t) => Bodies.rectangle(t.x, t.y, 30 + t.t.length * 19, 64, {frictionAir: 0.12, restitution: 0.15, chamfer: {radius: 10}}));
  const walls = [Bodies.rectangle(960, 270, 1700, 20, {isStatic: true}), Bodies.rectangle(960, 930, 1700, 20, {isStatic: true}), Bodies.rectangle(120, 600, 20, 700, {isStatic: true}), Bodies.rectangle(1720, 600, 20, 700, {isStatic: true}),
    Bodies.circle(MAG.x, MAG.y, MAG.r, {isStatic: true}), Bodies.rectangle(HEAP.x, HEAP.y, 120, 120, {isStatic: true})];
  Composite.add(e.world, [...tiles, ...walls]);
  return {track: tiles, each: (k) => {
    tiles.forEach((b, i) => {
      if (k < starts[i]) return;
      const T = TILES[i], tx = T.f > 0 ? MAG.x : HEAP.x, ty = T.f > 0 ? MAG.y : HEAP.y;
      const dx = tx - b.position.x, dy = ty - b.position.y, d = Math.hypot(dx, dy) || 1;
      const mag = 0.0016 * b.mass * Math.abs(T.f);
      Matter.Body.applyForce(b, b.position, {x: (dx / d) * mag, y: (dy / d) * mag});
    });
  }};
}, 4);
export const S0406: React.FC = () => {
  const S = useS();
  const starts = TILES.map((t) => S.at(t.cue));
  const B = useMemo(() => bakeMagnet(starts, S.dur + 2), [starts.join(','), S.dur]);
  const sn = snapAt(B, S.f);
  return <>
    <Sv>
      <rect x={110} y={260} width={1620} height={680} rx={30} fill={P.wood} />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={110} y={260 + i * 76 + 6} width={1620} height={4} fill={P.woodLo} opacity={0.5} />)}
      <circle cx={MAG.x} cy={MAG.y} r={MAG.r} fill={C.bg} stroke={P.brass} strokeWidth={5} />
      <PinToken x={MAG.x - 30} y={MAG.y + 6} s={0.8} /><KeyToken x={MAG.x + 10} y={MAG.y} s={0.55} />
      <text x={MAG.x} y={MAG.y + MAG.r + 36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.text}>Sender / Receiver</text>
      <g opacity={S.lin('heap', 12)}>
        <rect x={HEAP.x - 60} y={HEAP.y - 60} width={120} height={120} rx={14} fill={rgba(C.red, 0.18)} stroke={C.red} strokeWidth={4} />
        {[0, 1, 2].map(i => <rect key={i} x={HEAP.x - 40} y={HEAP.y - 40 + i * 28} width={80} height={20} rx={4} fill={rgba(C.red, 0.5)} />)}
        <text x={HEAP.x} y={HEAP.y + 100} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.red}>allocation</text>
      </g>
      {TILES.map((t, i) => { const b = sn[i], w = 30 + t.t.length * 19; const lit = S.on(t.cue);
        return <g key={i} transform={`translate(${b.x},${b.y}) rotate(${(b.a * 180) / Math.PI})`}>
          <rect x={-w / 2} y={-32} width={w} height={64} rx={10} fill={lit ? (t.f > 0.5 ? rgba(C.green, 0.9) : t.f < 0 ? rgba(C.red, 0.85) : C.panel2) : C.panel2} stroke={C.line} strokeWidth={2} />
          <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={lit && t.f > 0.5 ? C.bg : C.text}>{t.t}</text>
        </g>; })}
    </Sv>
    <Head x={110} y={140} at="heap" s={40}><span style={{fontFamily: MONO, color: C.teal}}>Arc::new</span> allocates</Head>
    <Head x={110} y={960} at="better" s={32} c={C.dim}>making one of these better often costs another</Head>
    <Illus x={1560} y={140} t="illustration" />
  </>;
};
