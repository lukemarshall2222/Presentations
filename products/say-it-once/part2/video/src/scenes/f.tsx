// The contract: pure changes nothing (wave); order matters, grouping doesn't (Rapier, glued in either order);
// a bind that breaks it (pause beat, filmBurn).
import React from 'react';
import R from '@dimforge/rapier3d-compat';
import {wave} from '@remotion/effects/wave';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, H, Svg, useS, rgba, Ring, FONT} from '../kit';
import {LeanCard, leanGeom, Info, paintLean} from '../lean';
import {Fx, Illus, Lab, Question} from '../motifs';
import {Ctor} from '../coupling';
import {Stage, useBaked, project, V3} from '../gallery';
import {lerp, smooth, cl01, eo, mono} from '../world';
import {LAW_LEFT, LAW_RIGHT, LAW_ASSOC, BAD_INST, F_DEF, EVAL_BAD_F, EVAL_F3, EVAL_BAD_SOME, R_SOME4} from '../code';

const wOf = (L: string[], s: number) => Math.round(Math.max(...L.map(l => l.length)) * s * 0.6 + 2 * s * 0.8 + 8);
const Tok: React.FC<{t: string; x: number; y: number; s: number; o?: number; sy?: number; c?: string}> = ({t, x, y, s, o = 1, sy = 1, c}) => {
  if (o <= 0.001) return null;
  return <div style={{position: 'absolute', left: x, top: y, height: s * 1.45, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.45}px`, whiteSpace: 'pre', opacity: o,
    transform: sy !== 1 ? `scaleY(${sy})` : undefined, transformOrigin: '50% 50%', color: c ?? C.text}}>{c ? t : paintLean(t, t)}</div>;
};

// ------------------------------------------------------------------ S0501 Pure changes nothing (wave)
const LS = 46, LCW = LS * 0.6, LLH = LS * 1.45;
const LX = 260, EQX = LX + 16 * LCW + 10, RX = EQX + LCW + 44;
const ROW = [330, 520, 710];
const WIN = 170; // the ripple: one wavelength wide
// law 1: "bind (pure v) f" folds to "f v"; law 2: "bind v pure" closes up to "v"
const L1 = LAW_LEFT[0], L2 = LAW_RIGHT[0];
type LawState = {fold: number; slide: number; back: number};
const Law1: React.FC<{ox: number; oy: number; st: LawState; o: number}> = ({ox, oy, st, o}) => {
  const {fold, slide, back} = st;
  const y = ROW[0] - oy, x0 = LX - ox, dx = slide * (RX - LX);
  const iv = L1.indexOf('v'), iff = L1.lastIndexOf('f');
  const rest = L1.split('').map((ch, i) => (i === iv || i === iff ? ' ' : ch)).join('');
  const gone = cl01(fold / 0.5), mv = smooth(cl01((fold - 0.4) / 0.6));
  return (<div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <Tok t={rest} x={x0} y={y} s={LS} o={(1 - gone) * (1 - back)} sy={1 - 0.9 * gone} />
    <Tok t="v" x={x0 + lerp(iv, 2, mv) * LCW + dx} y={y} s={LS} />
    <Tok t="f" x={x0 + lerp(iff, 0, mv) * LCW + dx} y={y} s={LS} />
    <Tok t={L1} x={x0} y={y} s={LS} o={back} />
    <Tok t="=" x={EQX - ox} y={y} s={LS} o={back} />
  </div>);
};
const Law2: React.FC<{st: LawState; o: number}> = ({st, o}) => {
  const {fold, slide, back} = st;
  const y = ROW[1], dx = slide * (RX - LX);
  const iv = L2.indexOf('v');
  const rest = L2.split('').map((ch, i) => (i === iv ? ' ' : ch)).join('');
  const gone = cl01(fold / 0.5), mv = smooth(cl01((fold - 0.4) / 0.6));
  return (<div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <Tok t={rest} x={LX} y={y} s={LS} o={(1 - gone) * (1 - back)} sy={1 - 0.9 * gone} />
    <Tok t="v" x={LX + lerp(iv, 0, mv) * LCW + dx} y={y} s={LS} />
    <Tok t={L2} x={LX} y={y} s={LS} o={back} />
    <Tok t="=" x={EQX} y={y} s={LS} o={back} />
  </div>);
};
export const S0501: React.FC = () => {
  const S = useS();
  // the hash analogy
  const hashO = S.on('contract') ? S.ease('contract', 16) : 0;
  const numO = S.on('three') ? S.ease('three', 14) : 0;
  // law 1 with the ripple
  const a1 = S.on('left') ? S.ease('left', 12) : 0;
  const r0 = S.at('left', 14), RD = 54;
  const rt = cl01((S.f - r0) / RD);
  const winX = lerp(LX - WIN, LX + L1.length * LCW, rt);
  const rippling = S.f >= r0 && S.f < r0 + RD;
  const tFold = r0 + Math.round(RD * ((L1.indexOf('pure') * LCW + WIN / 2) / (L1.length * LCW + WIN)));
  const st1: LawState = {fold: cl01((S.f - tFold) / 20), slide: smooth(cl01((S.f - (r0 + RD + 6)) / 18)), back: smooth(cl01((S.f - (r0 + RD + 18)) / 14))};
  const amp = 13 * Math.sin(Math.PI * cl01(rt * 1.05));
  // law 2, no ripple
  const a2 = S.on('right') ? S.ease('right', 12) : 0;
  const st2: LawState = {fold: S.on('right') ? S.lin('right', 20, 20) : 0, slide: S.on('right') ? smooth(S.lin('right', 18, 44)) : 0, back: S.on('right') ? smooth(S.lin('right', 14, 56)) : 0};
  const sameO = S.on('same') ? S.ease('same', 14) : 0;
  const ul = S.on('mustnt') ? smooth(S.lin('mustnt', 16)) : 0;
  const bx = RX + 3 * LCW + 60;
  return (<>
    <H at="contract">Pure changes nothing</H>
    {/* like equal values, equal hashes (illustration) */}
    <div style={{position: 'absolute', left: 1240, top: 620, width: 560, opacity: hashO, transform: `translateY(${(1 - hashO) * 20}px)`, fontFamily: FONT}}>
      <div style={{boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${C.line}`, background: C.panel, padding: '22px 30px'}}>
        <div style={{fontSize: 26, fontWeight: 700, color: C.dim, marginBottom: 14}}>a contract, like this one:</div>
        <div style={{fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.6}}>equal values <span style={{color: C.dim}}>→</span> equal hashes</div>
      </div>
      <Illus x={0} y={-44} />
    </div>
    {/* three numbered rules */}
    {numO > 0 ? <Svg style={{opacity: numO}}>
      {ROW.map((y, i) => (<g key={i}>
        <circle cx={160} cy={y + LLH / 2} r={30} fill={rgba(C.teal, 0.1)} stroke={C.teal} strokeWidth={3} />
        <text x={160} y={y + LLH / 2 + 11} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill={C.teal}>{i + 1}</text>
      </g>))}
      <rect x={LX} y={ROW[2] + 4} width={RX + 3 * LCW - LX} height={LLH - 8} rx={12} fill="none" stroke={C.line} strokeWidth={2.5} strokeDasharray="10 8" />
    </Svg> : null}
    {/* law 1: a single ripple runs through the line */}
    {a1 > 0 ? (rippling ? (<>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: `inset(0 ${1920 - winX}px 0 0)`}}><Law1 ox={0} oy={0} st={st1} o={a1} /></div>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: `inset(0 0 0 ${winX + WIN}px)`}}><Law1 ox={0} oy={0} st={st1} o={a1} /></div>
      <Fx x={winX} y={ROW[0] - 30} w={WIN} h={LLH + 60} effects={[wave({direction: 'horizontal', amplitude: amp, wavelength: WIN, phase: 0})]}>
        <Law1 ox={winX} oy={ROW[0] - 30} st={st1} o={a1} />
      </Fx>
    </>) : <Law1 ox={0} oy={0} st={st1} o={a1} />) : null}
    {a2 > 0 ? <Law2 st={st2} o={a2} /> : null}
    {/* both say the same thing: pure has no effects */}
    {sameO > 0 ? <>
      <Svg style={{opacity: sameO}}><path d={`M${bx},${ROW[0] + 8} h18 V${ROW[1] + LLH - 8} h-18`} fill="none" stroke={C.dim} strokeWidth={3} /></Svg>
      <Lab x={bx + 36} y={(ROW[0] + ROW[1] + LLH) / 2 - 18} s={28} c={C.text} o={sameO}>pure has no effects</Lab>
    </> : null}
    {ul > 0 ? <Svg>
      <rect x={RX} y={ROW[0] + LLH - 2} width={3 * LCW * ul} height={5} rx={2.5} fill={C.green} />
      <rect x={RX} y={ROW[1] + LLH - 2} width={1 * LCW * ul} height={5} rx={2.5} fill={C.green} />
    </Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Order matters, grouping doesn't (Rapier)
// Two lanes on a grey table; in each, blocks v, f, g. Upper lane (the left side): f slides to v and is welded, then g to
// the pair. Lower lane (the right side): f slides to g, then v to the pair. Then the table tips and both assemblies
// slide onto one tray. Which joints are made first follows the law; the physics is for looks. Baked once per tab.
const SUB = 4, HB = 0.36, LANE = [-0.9, 0.9], XS = [-1.5, 0, 1.5], SLIDE = 10, TILT = 36, TILT_A = (25 * Math.PI) / 180;
type AssocBake = {frames: Float32Array[]; tilt: number[]; welds: {f: number; at: V3}[]};
type AssocTimes = {u1: number; u2: number; l1: number; l2: number; tip: number; n: number};
const bakeAssoc = async (T: AssocTimes): Promise<AssocBake> => {
  await R.init();
  const w = new R.World({x: 0, y: -9.81, z: 0});
  w.timestep = 1 / 30 / SUB;
  const table = w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(0, -0.15, 0));
  w.createCollider(R.ColliderDesc.cuboid(2.6, 0.15, 1.8).setFriction(0.3), table);
  // the tray in front, lower down, with a lip
  w.createCollider(R.ColliderDesc.cuboid(2.6, 0.1, 1.25).setTranslation(0, -0.75, 3.1).setFriction(0.35));
  w.createCollider(R.ColliderDesc.cuboid(2.6, 0.3, 0.08).setTranslation(0, -0.35, 4.35).setFriction(0.35));
  const bodies = LANE.flatMap(z => XS.map(x => {
    const b = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x, HB, z).setLinearDamping(0.05).setAngularDamping(1.5));
    w.createCollider(R.ColliderDesc.cuboid(HB, HB, HB).setFriction(0.3).setDensity(1), b);
    return b;
  }));
  // a join: `mover` slides (kinematic) until it touches `to` on side `dir`, then a fixed joint holds them
  type Join = {at: number; mover: number; to: number; dir: number};
  const joins: Join[] = [
    {at: T.u1, mover: 1, to: 0, dir: 1}, {at: T.u2, mover: 2, to: 1, dir: 1},
    {at: T.l1, mover: 4, to: 5, dir: -1}, {at: T.l2, mover: 3, to: 4, dir: -1},
  ];
  const welds: {f: number; at: V3}[] = [];
  const frames: Float32Array[] = [], tilt: number[] = [];
  const active: {j: Join; from: {x: number; y: number; z: number}; k: number}[] = [];
  for (let f = 0; f < T.n; f++) {
    const fr = new Float32Array(bodies.length * 7);
    bodies.forEach((b, i) => { const p = b.translation(), q = b.rotation(); fr.set([p.x, p.y, p.z, q.x, q.y, q.z, q.w], i * 7); });
    frames.push(fr);
    const a = TILT_A * smooth(cl01((f - T.tip) / TILT));
    tilt.push(a);
    joins.forEach(j => { if (j.at === f) { const m = bodies[j.mover]; m.setBodyType(R.RigidBodyType.KinematicPositionBased, true); active.push({j, from: {...m.translation()}, k: 0}); } });
    for (let s = 0; s < SUB; s++) {
      // the table pivots about its front edge (y 0, z 1.8)
      const aa = lerp(tilt[f], TILT_A * smooth(cl01((f + 1 - T.tip) / TILT)), (s + 1) / SUB);
      const cy = -0.15 * Math.cos(aa) + 1.8 * Math.sin(aa), cz = 1.8 + (-0.15 * Math.sin(aa) - 1.8 * Math.cos(aa));
      table.setNextKinematicTranslation({x: 0, y: cy, z: cz});
      table.setNextKinematicRotation({x: Math.sin(aa / 2), y: 0, z: 0, w: Math.cos(aa / 2)});
      active.forEach(A => {
        const to = bodies[A.j.to].translation();
        const tx = to.x + A.j.dir * 2 * HB, u = smooth(cl01((A.k + (s + 1) / SUB) / SLIDE));
        bodies[A.j.mover].setNextKinematicTranslation({x: lerp(A.from.x, tx, u), y: A.from.y, z: A.from.z});
      });
      w.step();
    }
    for (let i = active.length - 1; i >= 0; i--) {
      const A = active[i];
      A.k++;
      if (A.k >= SLIDE) {
        const m = bodies[A.j.mover], o = bodies[A.j.to];
        m.setBodyType(R.RigidBodyType.Dynamic, true);
        const d = A.j.dir;
        w.createImpulseJoint(R.JointData.fixed({x: d * HB, y: 0, z: 0}, {x: 0, y: 0, z: 0, w: 1}, {x: -d * HB, y: 0, z: 0}, {x: 0, y: 0, z: 0, w: 1}), o, m, true);
        const p = o.translation();
        welds.push({f: f + 1, at: [p.x + d * HB, p.y, p.z]});
        active.splice(i, 1);
      }
    }
  }
  w.free();
  return {frames, tilt, welds};
};
const ST = {x: 60, y: 330, w: 1800, h: 690};
const CAM: V3 = [0, 4.6, 8.6], LOOK: V3 = [0, -0.3, 1.2], FOV = 34;
const BLK = [{t: 'v', c: '#e0a84e'}, {t: 'f', c: '#5d8fd6'}, {t: 'g', c: '#4fae9f'}];
const AL = LAW_ASSOC;
const AS = 34, ACW = AS * 0.6;
export const S0502: React.FC = () => {
  const S = useS();
  const times: AssocTimes = {u1: S.at('lhs', 14), u2: S.at('lhs', 44), l1: S.at('rhs', 14), l2: S.at('rhs', 44), tip: S.at('order', 4), n: S.dur + 2};
  const B = useBaked(`s0502-${times.u1}-${times.u2}-${times.l1}-${times.l2}-${times.tip}-${times.n}`, () => bakeAssoc(times));
  if (!B) return null;
  const f = Math.max(0, Math.min(B.frames.length - 1, S.f));
  const fr = B.frames[f];
  const a = B.tilt[f];
  const stageO = S.on('third') ? S.ease('third', 16) : 0;
  const lhsO = S.on('lhs') ? S.ease('lhs', 12) : 0;
  const rhsO = S.on('rhs') ? S.ease('rhs', 12) : 0;
  const seqO = S.on('seq') ? S.ease('seq', 12) : 0;
  const lit = (k: number) => (S.on('seq') ? Math.sin(Math.PI * cl01((S.f - S.at('seq') - k * 14) / 20)) : 0);
  const pr = (p: V3): [number, number] => { const [x, y] = project(p, CAM, LOOK, FOV, ST.w, ST.h); return [ST.x + x, ST.y + y]; };
  const eqY = 232;
  const rhsX = 100 + (AL[0].length + 3) * ACW;
  // lane labels at the lanes' left ends
  const lab0 = pr([-2.5, 0.05, LANE[0]]), lab1 = pr([-2.5, 0.05, LANE[1]]);
  return (<>
    <H at="third">Order matters, grouping doesn't</H>
    <Tok t={AL[0]} x={100} y={eqY} s={AS} o={lhsO} />
    <Tok t="=" x={100 + (AL[0].length + 1) * ACW} y={eqY} s={AS} o={rhsO} />
    <Tok t={AL[1]} x={rhsX} y={eqY} s={AS} o={rhsO} />
    {seqO > 0 ? (
      <div style={{position: 'absolute', left: 1360, top: eqY + 4, opacity: seqO, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
        {BLK.map((b, i) => <span key={i}>{i ? <span style={{color: C.dim}}>, then </span> : null}<span style={{fontFamily: mono, color: b.c, textShadow: lit(i) > 0 ? `0 0 ${16 * lit(i)}px ${b.c}` : undefined}}>{b.t}</span></span>)}
      </div>
    ) : null}
    <div style={{position: 'absolute', left: 0, top: 0, opacity: stageO}}>
      <Stage x={ST.x} y={ST.y} w={ST.w} h={ST.h} p={CAM} look={LOOK} fov={FOV}>
        <hemisphereLight args={['#fff1dc', '#20242e', 1.0]} />
        <directionalLight position={[4, 9, 7]} intensity={2.2} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} />
        <group position={[0, 0, 1.8]} rotation={[a, 0, 0]}>
          <mesh position={[0, -0.15, -1.8]} receiveShadow><boxGeometry args={[5.2, 0.3, 3.6]} /><meshStandardMaterial color="#6a707b" roughness={0.85} /></mesh>
        </group>
        <mesh position={[0, -0.75, 3.1]} receiveShadow><boxGeometry args={[5.2, 0.2, 2.5]} /><meshStandardMaterial color="#454b57" roughness={0.8} /></mesh>
        <mesh position={[0, -0.35, 4.35]} receiveShadow><boxGeometry args={[5.2, 0.6, 0.16]} /><meshStandardMaterial color="#3a404b" roughness={0.8} /></mesh>
        {[0, 1, 2, 3, 4, 5].map(i => {
          const k = i % 3, L = lit(k);
          return (
            <mesh key={i} position={[fr[i * 7], fr[i * 7 + 1], fr[i * 7 + 2]]} quaternion={[fr[i * 7 + 3], fr[i * 7 + 4], fr[i * 7 + 5], fr[i * 7 + 6]]} castShadow receiveShadow>
              <boxGeometry args={[2 * HB, 2 * HB, 2 * HB]} />
              <meshStandardMaterial color={BLK[k].c} roughness={0.55} emissive={BLK[k].c} emissiveIntensity={0.05 + 0.6 * L} />
            </mesh>
          );
        })}
      </Stage>
      {/* labels: each block's letter, at its centre nudged towards the camera */}
      {[0, 1, 2, 3, 4, 5].map(i => {
        const p: V3 = [fr[i * 7], fr[i * 7 + 1], fr[i * 7 + 2]];
        const d = [CAM[0] - p[0], CAM[1] - p[1], CAM[2] - p[2]], n = Math.hypot(d[0], d[1], d[2]);
        const [x, y] = pr([p[0] + (d[0] / n) * HB * 1.2, p[1] + (d[1] / n) * HB * 1.2, p[2] + (d[2] / n) * HB * 1.2]);
        return <div key={i} style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', fontFamily: mono, fontWeight: 700, fontSize: 34, color: '#111318'}}>{BLK[i % 3].t}</div>;
      })}
      {/* weld flashes */}
      <Svg>
        {B.welds.map((wd, i) => {
          const t = (S.f - wd.f) / 14;
          if (t < 0 || t > 1) return null;
          const [x, y] = pr(wd.at);
          return <g key={i} opacity={1 - t}>
            <circle cx={x} cy={y} r={12 + 36 * eo(t)} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
            <path d={`M${x},${y - 34} V${y + 34}`} stroke="#dcecff" strokeWidth={5} strokeLinecap="round" />
          </g>;
        })}
      </Svg>
      <Lab x={lab0[0] - 20} y={lab0[1] - 18} s={26} c={C.dim} o={lhsO * (1 - (S.on('order') ? S.ease('order', 10) : 0))} style={{transform: 'translateX(-100%)'}}>left side</Lab>
      <Lab x={lab1[0] - 20} y={lab1[1] - 18} s={26} c={C.dim} o={rhsO * (1 - (S.on('order') ? S.ease('order', 10) : 0))} style={{transform: 'translateX(-100%)'}}>right side</Lab>
      <Illus x={1660} y={ST.y + 10} />
    </div>
  </>);
};

// ------------------------------------------------------------------ S0503 A bind that breaks it (pause, filmBurn)
const BC = {x: 100, y: 270, s: 34};
const BL = [...BAD_INST.split('\n'), '', F_DEF];
const BW = wOf(BL, BC.s);
const BG = leanGeom(BC.x, BC.y, BC.s);
const BH = 2 + BC.s + BL.length * BG.lh + 2;
const BURN = {x: BC.x - 20, y: BC.y - 20, w: BW + 40, h: BH + 40};
const CX0 = 1110;
const BadCard: React.FC<{ox: number; oy: number; lines: any[]; hl: any[]}> = ({ox, oy, lines, hl}) => (
  <LeanCard x={BC.x - ox} y={BC.y - oy} s={BC.s} w={BW} lines={lines} hl={hl} at="inst" />
);
export const S0503: React.FC = () => {
  const S = useS();
  const lines = BL.map((t, i) => (i < 3 ? t : {t, at: S.at('first')}));
  const hl = [{at: 'inst', a: 3, b: 3, c: C.red, until: 'q'}, {at: 'burn', a: 3, b: 3, c: C.red}];
  const burnOn = S.on('burn');
  const bp = burnOn ? 0.4 * smooth(cl01(S.lin('burn', 40))) : 0;
  // once the burn has peaked (40 f) and held (8 f), the burned card fades out over 15 f and leaves the space empty
  const burnO = burnOn ? 1 - smooth(cl01(S.lin('burn', 15, 48))) : 1;
  const cu = (BG.col(4) - BURN.x) / BURN.w, cv = (BG.mid(3) - BURN.y) / BURN.h;
  const capO = (k: string) => (S.on(k) ? S.ease(k, 12) : 0);
  const eq1 = S.on('none') ? S.ease('none', 12) : 0;
  const eq2 = S.on('second') ? S.ease('second', 12, 30) : 0;
  const Eq: React.FC<{x: number; y: number; r: number; o: number}> = ({x, y, r, o}) => (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', opacity: o, fontFamily: mono, fontWeight: 700, fontSize: 44, lineHeight: 1, color: r > 0 ? C.red : C.dim}}>
      =
      {/* struck through as the differing result appears: the law's "=" does not hold here */}
      {r > 0 ? <div style={{position: 'absolute', left: '50%', top: '50%', width: 5, height: 46, marginLeft: -2.5, marginTop: -23, borderRadius: 3, background: C.red, transform: `rotate(35deg) scaleY(${r})`}} /> : null}
    </div>
  );
  return (<>
    <H at="inst">A bind that breaks it</H>
    {burnOn
      ? (burnO > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: burnO}}><Fx x={BURN.x} y={BURN.y} w={BURN.w} h={BURN.h} effects={[filmBurn({progress: bp, center: [cu, cv], seed: 7})]}><BadCard ox={BURN.x} oy={BURN.y} lines={lines} hl={hl} /></Fx></div> : null)
      : <BadCard ox={0} oy={0} lines={lines} hl={hl} />}
    <Question at="q" x={100} y={BC.y + BH + 60} w={960}>Which rule does it break?</Question>
    <Ring x={1490} y={480} />
    {/* rule 1, with this bind: none against some 4 */}
    <Lab x={CX0} y={262} s={24} o={capO('first')}>rule 1: <span style={{fontFamily: mono, color: C.text}}>{LAW_LEFT[0]} = {LAW_LEFT[1]}</span></Lab>
    <Illus x={1860 - 160} y={214} t="illustration" o={capO('first')} />
    <Info x={CX0} y={310} w={440} s={26} at="first" lines={[EVAL_BAD_F, {t: 'none', at: 'none'}]} />
    <Eq x={CX0 + 470} y={385} r={eq1} o={capO('f3')} />
    <Info x={CX0 + 500} y={310} w={250} s={26} at="f3" lines={[EVAL_F3, R_SOME4]} />
    {/* rule 2: none against some 3 itself */}
    <Lab x={CX0} y={542} s={24} o={capO('second')}>rule 2: <span style={{fontFamily: mono, color: C.text}}>{LAW_RIGHT[0]} = {LAW_RIGHT[1]}</span></Lab>
    <Info x={CX0} y={590} w={480} s={26} at="second" lines={[EVAL_BAD_SOME, {t: 'none', at: S.at('second', 30)}]} />
    <Eq x={CX0 + 510} y={665} r={eq2} o={capO('second')} />
    {S.on('second') ? <div style={{position: 'absolute', left: CX0 + 620, top: 665, transform: 'translate(-50%, -50%)', opacity: S.ease('second', 12, 10)}}><Ctor k="some" v="3" s={30} /></div> : null}
    {S.on('second') ? <Lab x={CX0 + 620} y={705} s={22} o={S.ease('second', 12, 10)} style={{transform: 'translateX(-50%)'}}>v itself</Lab> : null}
  </>);
};
