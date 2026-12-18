// S0 cold open, S1 spin or sleep
import React, {useMemo} from 'react';
import R3 from '@dimforge/rapier3d-compat';
import {C, FONT, MONO, HAND, rgba, useS, TH, ST, mix, seg, cl01, Sv, Tx, Studio, OnAir, Door, gen, RP} from '../world';
import {Note, Illus} from '../series';
import {TerminalCard} from '../rustkit';
import {Stage3D, useBaked, once, THREE} from '../lib3d';
import * as code from '../code';

const INK = '#e9e2d3', INKD = '#b8b0a2';
/** A hand-drawn presenter. seed changes the wobble; eyes 'open' looks up at the lamp, 'shut' is asleep. */
export const RFig: React.FC<{x: number; y: number; seed: number; c: string; sit?: boolean; reach?: [number, number]; eyes?: 'open' | 'shut'; o?: number}> = ({x, y, seed, c, sit, reach, eyes = 'open', o = 1}) => {
  const op = {seed, roughness: 1.6, stroke: INK, strokeWidth: 5};
  const hy = sit ? y - 230 : y - 270, sh = hy + 46, hip = sit ? y - 92 : y - 120;
  const arm = reach ?? [x + 40, hip - 10];
  return <g opacity={o}>
    <RP d={gen.circle(x, hy, 66, {...op, fill: rgba(ST.skin, 0.9), fillStyle: 'solid'})} />
    {eyes === 'open' ? <><RP d={gen.circle(x - 10, hy - 8, 8, {...op, strokeWidth: 3, fill: INK, fillStyle: 'solid'})} /><RP d={gen.circle(x + 12, hy - 8, 8, {...op, strokeWidth: 3, fill: INK, fillStyle: 'solid'})} /></>
      : <><RP d={gen.line(x - 18, hy - 2, x - 4, hy, {...op, strokeWidth: 4})} /><RP d={gen.line(x + 6, hy, x + 20, hy - 2, {...op, strokeWidth: 4})} /></>}
    <RP d={gen.polygon([[x - 34, sh], [x + 34, sh], [x + 26, hip], [x - 26, hip]], {...op, fill: c, fillStyle: 'hachure', hachureGap: 9, fillWeight: 3})} />
    <RP d={gen.linearPath([[x - 30, sh + 10], [x - 46, sh + 70], [x - 36, hip]], op)} />
    <RP d={gen.linearPath([[x + 30, sh + 10], [mix(x + 30, arm[0], 0.5) + 10, mix(sh + 10, arm[1], 0.5)], arm], op)} />
    {sit ? <><RP d={gen.linearPath([[x - 14, hip], [x + 50, hip], [x + 54, y]], op)} /><RP d={gen.linearPath([[x + 10, hip], [x + 70, hip + 4], [x + 76, y]], op)} /></>
      : <><RP d={gen.line(x - 14, hip, x - 22, y, op)} /><RP d={gen.line(x + 14, hip, x + 22, y, op)} /></>}
  </g>;
};
/** A sketched clock face whose hand sweeps once with p. */
const RClock: React.FC<{x: number; y: number; r: number; p: number; seed: number}> = ({x, y, r, p, seed}) => {
  const a = -Math.PI / 2 + p * 2 * Math.PI, op = {seed, roughness: 1.2, stroke: INKD, strokeWidth: 4};
  return <g>
    <RP d={gen.circle(x, y, 2 * r, op)} />
    {p > 0 ? <path d={`M${x},${y} L${x},${y - r + 6} A${r - 6},${r - 6} 0 ${p > 0.5 ? 1 : 0} 1 ${x + Math.cos(a) * (r - 6)},${y + Math.sin(a) * (r - 6)} Z`} fill={rgba(C.gold, 0.25)} /> : null}
    <RP d={gen.line(x, y, x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8), {...op, stroke: C.gold, strokeWidth: 5})} />
  </g>;
};
/** The corridor: two doors with their lamps; the right-hand waiter boils while `boil` is true. Shared with S0501. */
export const Corridor: React.FC<{lit: [number, number]; open: [number, number]; boil: boolean; inside: [boolean, boolean]; left?: boolean; f: number; waiter?: {dx: number; o: number}; children?: React.ReactNode}> = ({lit, open, boil, inside, left = true, f, waiter, children}) => {
  const doors = left ? [{x: 150, c: C.text}, {x: 610, c: TH.A}] : [{x: 610, c: TH.A}];
  const seed = boil ? 1 + (Math.floor(f / 5) % 3) : 2;
  return <Sv><g transform="translate(10,-60) scale(1.15)">
    <RP d={gen.line(40, 860, 1020, 860, {seed: 4, roughness: 1.4, stroke: INKD, strokeWidth: 5})} />
    {doors.map((d, i) => {
      const k = left ? i : 1, w = 300, h = 520, y = 330;
      return <g key={k}>
        <RP d={gen.rectangle(d.x, y, w, h, {seed: 11 + k, roughness: 1.3, stroke: INK, strokeWidth: 5, fill: '#1a1715', fillStyle: 'solid'})} />
        <RP d={gen.rectangle(d.x + 14, y + 14, (w - 28) * (1 - 0.8 * open[k]), h - 14, {seed: 21 + k, roughness: 1.3, stroke: INK, strokeWidth: 4, fill: '#4f4540', fillStyle: 'hachure', hachureGap: 14, fillWeight: 2})} />
        {open[k] < 0.5 ? <RP d={gen.circle(d.x + w / 2, y + 140, 86, {seed: 31 + k, stroke: INK, strokeWidth: 4, fill: '#2b3a46', fillStyle: 'solid'})} /> : null}
        <RP d={gen.rectangle(d.x + 70, y - 104, 160, 60, {seed: 41 + k, roughness: 1, stroke: INK, strokeWidth: 4, fill: lit[k] > 0.5 ? ST.lamp : ST.lampOff, fillStyle: 'solid'})} />
        {lit[k] > 0.5 ? <ellipse cx={d.x + 150} cy={y - 74} rx={170} ry={70} fill={rgba(ST.lamp, 0.16)} /> : null}
        <Tx x={d.x + 150} y={y - 62} s={30} w={900} f={FONT} c={lit[k] > 0.5 ? '#fff4ea' : rgba('#000', 0.5)} ls={3}>ON AIR</Tx>
      </g>;
    })}
    {left && !inside[0] ? <><RP d={gen.rectangle(40, 760, 110, 26, {seed: 51, stroke: INKD, strokeWidth: 4, fill: ST.wood, fillStyle: 'solid'})} />
      <RFig x={70} y={860} seed={3} c={rgba(C.text, 0.6)} sit eyes="shut" /></> : null}
    {children}
    {!inside[1] ? <RFig x={975 + (waiter?.dx ?? 0)} y={860} seed={seed} c={rgba(TH.A, 0.8)} reach={waiter && waiter.dx < -20 ? undefined : [920, 640]} eyes="open" o={waiter?.o ?? 1} /> : null}
  </g></Sv>;
};

export const S0001: React.FC = () => {
  const S = useS();
  const sweep = cl01((S.f - S.at('takes')) / Math.max(1, S.at('mutex') - S.at('takes')));
  const done = S.on('mutex');
  const inP = S.ease('mutex', 18);
  return <>
    <Studio lx={30} ly={30} />
    <Corridor f={S.f} lit={[done ? 0 : 1, done ? 0 : 1]} open={[inP * 0.9, inP * 0.9]} boil={!done} inside={[inP > 0.6, inP > 0.6]} />
    <Sv>
      <Tx x={1180} y={250} s={30} a="start" f={HAND} c={INKD} w={700} o={S.lin('takes', 12)}>processor time used while waiting</Tx>
      {[{y: 340, v: 0, t: 'std mutex', c: C.text}, {y: 470, v: 0.999 * sweep, t: 'our spin lock', c: C.gold}].map((m, i) => <g key={i} opacity={S.lin('takes', 12)}>
        <RClock x={1230} y={m.y} r={50} p={sweep} seed={61 + i} />
        <Tx x={1310} y={m.y - 14} s={30} a="start" f={HAND} c={INKD} w={700}>{m.t}</Tx>
        <Tx x={1310} y={m.y + 34} s={52} a="start" f={MONO} c={m.c} w={700}>{m.v.toFixed(3)} s</Tx>
      </g>)}
      <Tx x={620} y={150} s={32} f={HAND} c={INKD} w={700} o={S.lin('two', 12)}>main holds the lock for one second; a second thread waits</Tx>
    </Sv>
    <TerminalCard x={1150} y={590} s={26} at="mutex" cmd="" title="processor time while waiting" lines={[{t: code.HOLD.split('\n')[0], at: 'ours'}, {t: code.HOLD.split('\n')[1], at: 'mutex', d: 6}]} />
    <Note x={1154} y={770} w={730} at="ours" d={10}>measured on one ARM64 laptop, rustc 1.98.1; three runs: 0.998 to 1.001 s, and 0.000 s</Note>
    {S.on('never') ? <div style={{position: 'absolute', left: 1154, top: 870, width: 730, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text, opacity: S.lin('never', 12)}}>
      The waiting thread never stopped checking.</div> : null}
  </>;
};

export const S0002: React.FC = () => {
  const S = useS();
  const t = S.f - S.at('build');
  const flick = t < 0 ? 0 : t < 3 ? 1 : t < 7 ? 0 : t < 10 ? 1 : t < 14 ? 0.2 : 1;
  return <>
    <Studio lx={50} ly={36} />
    <Sv>
      <Door x={780} y={720} w={360} h={400} />
      <OnAir x={960} y={330} w={1240} lit={flick} glow={0} text={flick > 0.5 ? 'Spinning in Place' : 'ON AIR'} ts={flick > 0.5 ? 108 : 150} />
    </Sv>
    {flick > 0.5 ? <div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center', fontFamily: FONT, fontSize: 52, fontWeight: 700, color: C.text,
      textShadow: `0 0 40px ${rgba(ST.lamp, 0.55)}`}}>building a spin lock in Rust</div> : null}
  </>;
};

// ------------------------------------------------------------------ S0101 shading the wait
export const S0101: React.FC = () => {
  const S = useS();
  const X0 = 360, X1 = 1780, tx = (t: number) => X0 + (t / 10) * (X1 - X0);
  const held = S.ease('normal', 30);
  const op = (seed: number, c: string) => ({seed, roughness: 1.4, stroke: c, strokeWidth: 4});
  const spinP = cl01((S.f - S.at('spin')) / Math.max(1, S.at('busy') - S.at('spin') + 30));
  const gap = mix(30, 7, spinP);
  const woke = S.ease('wakes', 14), inO = S.ease('moment', 18), inC = S.ease('moment', 18, 26);
  const yL = [520, 760];
  return <>
    <Studio lx={50} ly={10} dim={0.1} />
    <Sv>
      <Tx x={X0 - 30} y={330} s={28} a="end" c={C.dim} w={700}>lock held</Tx>
      {held > 0 ? <RP d={gen.rectangle(tx(0), 300, (tx(6) - tx(0)) * held, 44, {seed: 7, roughness: 1, stroke: ST.lamp, strokeWidth: 4, fill: rgba(ST.lamp, 0.85), fillStyle: 'solid'})} /> : null}
      {[0, 1].map(i => <g key={i}><RP d={gen.line(X0, yL[i], X1, yL[i], op(8 + i, rgba('#ffffff', 0.25)))} />
        <Tx x={X0 - 30} y={yL[i] + 10} s={30} a="end" c={i ? TH.A : TH.main} w={800}>{i ? 'spin lock' : 'mutex'}</Tx></g>)}
      {/* cream: asleep, an empty dashed outline */}
      {S.on('sleep') ? <g opacity={S.lin('sleep', 12)}><rect x={tx(1)} y={yL[0] - 32} width={(tx(6) - tx(1)) * S.ease('sleep', 24)} height={64} rx={12} fill="none" stroke={TH.main} strokeWidth={3} strokeDasharray="10 9" />
        <Tx x={(tx(1) + tx(6)) / 2} y={yL[0] - 50} s={28} f={HAND} c={TH.main} w={700}>asleep: uses nothing</Tx></g> : null}
      {woke > 0 ? <g opacity={woke}><RP d={gen.linearPath([[tx(6) + 8, yL[0] - 6], [tx(6) + 22, yL[0] + 14], [tx(6) + 52, yL[0] - 30]], {seed: 9, stroke: TH.main, strokeWidth: 5})} />
        <Tx x={tx(6) + 70} y={yL[0] - 40} s={28} f={HAND} c={TH.main} a="start" w={700}>woken</Tx></g> : null}
      {inC > 0 ? <RP d={gen.rectangle(tx(6.9), yL[0] - 26, (tx(9.4) - tx(6.9)) * inC, 52, {seed: 13, roughness: 1, stroke: TH.main, strokeWidth: 3, fill: rgba(TH.main, 0.85), fillStyle: 'solid'})} /> : null}
      {inC > 0.9 ? <Tx x={tx(8.15)} y={yL[0] + 10} s={28} c={C.bg} w={800}>in</Tx> : null}
      {/* orange: spinning, hachure that packs tighter with every try */}
      {spinP > 0 ? <RP d={gen.rectangle(tx(1), yL[1] - 32, (tx(6) - tx(1)) * Math.min(1, spinP * 1.6), 64, {seed: 17, roughness: 1.2, stroke: TH.A, strokeWidth: 4, fill: TH.A, fillStyle: 'hachure', hachureGap: gap, fillWeight: 3, hachureAngle: -60})} /> : null}
      {spinP > 0 ? <Tx x={(tx(1) + tx(6)) / 2} y={yL[1] - 50} s={28} f={HAND} c={TH.A} w={700}>every stroke is one more try</Tx> : null}
      {inO > 0 ? <RP d={gen.rectangle(tx(6.05), yL[1] - 26, (tx(8.6) - tx(6.05)) * inO, 52, {seed: 19, roughness: 1, stroke: TH.A, strokeWidth: 3, fill: rgba(TH.A, 0.9), fillStyle: 'solid'})} /> : null}
      {inO > 0.9 ? <Tx x={tx(7.3)} y={yL[1] + 10} s={28} c={C.bg} w={800}>in</Tx> : null}
      {S.on('sooner') ? <g opacity={S.lin('sooner', 12)}><RP d={gen.line(tx(6.05), yL[1] + 60, tx(6.9), yL[1] + 60, {seed: 23, stroke: C.gold, strokeWidth: 5})} />
        <Tx x={(tx(6.05) + tx(6.9)) / 2} y={yL[1] + 104} s={28} f={HAND} c={C.gold} w={700}>sooner</Tx></g> : null}
    </Sv>
    <div style={{position: 'absolute', left: 100, top: 150, display: 'flex', gap: 60, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>
      <span style={{opacity: S.lin('sleep', 12)}}><span style={{color: TH.main}}>mutex:</span> sleep until woken</span>
      <span style={{opacity: S.lin('tries', 12)}}><span style={{color: TH.A}}>spin lock:</span> try, and try again</span>
    </div>
    {S.on('busy') ? <div style={{position: 'absolute', left: 100, top: 890, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.gold, opacity: S.lin('busy', 12)}}>busy-looping, or spinning</div> : null}
    <Illus x={1600} y={900} at="normal" />
  </>;
};

// ------------------------------------------------------------------ S0102 a spinning top that lies down (Rapier)
type TopSnap = {p: [number, number, number]; q: [number, number, number, number]}[];
/** Upright phase is computed (spin, growing wobble); at the cue the top becomes a Rapier body and falls over by itself. */
const bakeTop = async (tilt0: number, axis: [number, number, number], omega: number): Promise<TopSnap> => {
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 120;
  w.createCollider(R3.ColliderDesc.cuboid(10, 0.1, 10).setTranslation(0, -0.1, 0).setFriction(0.9));
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(...axis).normalize(), tilt0);
  const body = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(0, 0.02, 0).setRotation({x: q.x, y: q.y, z: q.z, w: q.w})
    .setAngularDamping(0.35).setLinearDamping(0.1).setCcdEnabled(true));
  const flip = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
  w.createCollider(R3.ColliderDesc.cone(0.32, 0.55).setTranslation(0, 0.38, 0).setRotation({x: flip.x, y: flip.y, z: flip.z, w: flip.w}).setFriction(0.8).setDensity(1), body);
  w.createCollider(R3.ColliderDesc.ball(0.06).setTranslation(0, 0.06, 0).setFriction(0.6), body);
  w.createCollider(R3.ColliderDesc.cylinder(0.18, 0.07).setTranslation(0, 0.86, 0).setDensity(0.6), body);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
  body.setAngvel({x: up.x * omega + axis[0] * 1.2, y: up.y * omega, z: up.z * omega + axis[2] * 1.2}, true);
  const out: TopSnap = [];
  for (let f = 0; f < 150; f++) {
    const t = body.translation(), r = body.rotation();
    out.push({p: [t.x, t.y, t.z], q: [r.x, r.y, r.z, r.w]});
    for (let i = 0; i < 4; i++) w.step();
  }
  w.free();
  return out;
};
const Top: React.FC<{pos: [number, number, number]; quat: [number, number, number, number]; spin: number}> = ({pos, quat, spin}) => (
  <group position={pos} quaternion={new THREE.Quaternion(...quat)}>
    <group rotation={[0, spin, 0]}>
      <mesh position={[0, 0.38, 0]} rotation={[Math.PI, 0, 0]} castShadow><coneGeometry args={[0.55, 0.64, 40]} /><meshStandardMaterial color="#c9452f" roughness={0.45} metalness={0.1} /></mesh>
      <mesh position={[0, 0.72, 0]} castShadow><cylinderGeometry args={[0.55, 0.55, 0.06, 40]} /><meshStandardMaterial color="#e8d2a0" roughness={0.5} /></mesh>
      {[0, 1, 2, 3].map(k => <mesh key={k} position={[Math.cos(k * Math.PI / 2) * 0.42, 0.755, Math.sin(k * Math.PI / 2) * 0.42]}><boxGeometry args={[0.16, 0.02, 0.06]} /><meshStandardMaterial color="#3a4f86" /></mesh>)}
      <mesh position={[0, 0.06, 0]}><sphereGeometry args={[0.06, 16, 12]} /><meshStandardMaterial color="#888" metalness={0.6} roughness={0.3} /></mesh>
      <mesh position={[0, 0.9, 0]} castShadow><cylinderGeometry args={[0.07, 0.07, 0.36, 20]} /><meshStandardMaterial color="#7a5636" roughness={0.6} /></mesh>
    </group>
  </group>
);
export const S0102: React.FC = () => {
  const S = useS();
  const TIP = S.at('sleep');
  const axis: [number, number, number] = [0.8, 0, 0.6];
  const tilt0 = 0.34;
  const baked = useBaked(() => once('top-s0102', () => bakeTop(tilt0, axis, 3)));
  const t = S.f / 30;
  // upright phase: fast spin, a slow precession, and a wobble that grows as the spin dies
  const grow = seg(S.f, S.at('spin'), TIP);
  const spinAng = (40 * t - 6 * t * t * (S.f / Math.max(TIP, 1)));
  let pos: [number, number, number] = [0, 0.02, 0], quat: [number, number, number, number] = [0, 0, 0, 1], spin = spinAng;
  if (S.f < TIP || !baked) {
    const tilt = mix(0.02, tilt0, grow * grow), prec = t * mix(2.2, 5.5, grow);
    const ax = new THREE.Vector3(Math.cos(prec), 0, Math.sin(prec));
    const endAx = new THREE.Vector3(...axis).normalize();
    const a = ax.lerp(endAx, seg(S.f, TIP - 20, TIP)).normalize();
    const q = new THREE.Quaternion().setFromAxisAngle(a, tilt);
    quat = [q.x, q.y, q.z, q.w];
  } else {
    const k = Math.min(baked.length - 1, Math.round(S.f - TIP));
    pos = baked[k].p; quat = baked[k].q; spin = spinAng * 0 + 40 * (TIP / 30) * 0.7 + 3 * Math.min(k, 40) / 30;
  }
  const asleep = S.ease('sleep', 30, 20);
  return <>
    <Studio floor={720} lx={50} ly={10} />
    <Stage3D p={[0, 1.7, 3.5]} look={[0, 0.45, 0]} fov={38}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[14, 8]} /><meshStandardMaterial color={ST.woodD} roughness={0.8} /></mesh>
      <mesh position={[0, -0.06, 0]} receiveShadow><boxGeometry args={[9, 0.1, 4.6]} /><meshStandardMaterial color={ST.wood} roughness={0.7} /></mesh>
      <Top pos={pos} quat={quat} spin={spin} />
    </Stage3D>
    <Sv><OnAir x={960} y={150} w={320} lit={1} /></Sv>
    <div style={{position: 'absolute', left: 1290, top: 330, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: mix(0, 1, asleep) > 0.5 ? C.dim : C.gold}}>
      <span style={{opacity: 1 - asleep}}>spinning</span><span style={{position: 'absolute', left: 0, opacity: asleep}}>asleep</span></div>
    {S.on('real') ? <div style={{position: 'absolute', left: 100, top: 150, fontFamily: FONT, fontSize: 42, fontWeight: 800, color: C.text, opacity: S.lin('real', 12)}}>spin briefly, then sleep</div> : null}
    <Note x={100} y={220} w={620} at="depends">whether the spin paid off depends on when the lamp goes out</Note>
    <Illus x={1600} y={900} at="real" />
  </>;
};
