// A search, part four: an applySearch plug in the evaluator's socket; two walkers up an expression (Rapier character controller).
import React from 'react';
import R from '@dimforge/rapier3d-compat';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {LeanCard, leanGeom, Info} from '../lean';
import {Fx, Illus, Lab, Question, useGapDim, Tick} from '../motifs';
import {Stage, project, useBaked, V3} from '../gallery';
import {TreeNode, TreeEdge, TNode, Chip, Tx, lerp, smooth, cl01, mix} from '../world';
import {PlugSocket} from '../socket';
import {EVAL_M, NEEDS, APPLY_SEARCH, OUT_36, OUT_EMPTY, EVAL_90, OUT_9, NINETY_EXPR} from '../code';

// ------------------------------------------------------------------ S0309 Search in the evaluator
const EM = {x: 90, y: 236, s: 24};
export const S0309: React.FC = () => {
  const S = useS();
  const L = EVAL_M.split('\n');
  const w = Math.max(...L.map(l => l.length)) * EM.s * 0.6 + 52;
  const g = leanGeom(EM.x, EM.y, EM.s);
  const SX = EM.x + w + 130, SY = g.mid(2);
  const code = [...NEEDS.split('\n'), '', ...APPLY_SEARCH.split('\n')];
  const lines = code.map((t, i) => ({t, at: i < 3 ? 'special' : 'choose'}));
  // the two trees: 1 + choose(2, 5) and 1 + 2 / 0; arguments are leaves, answers are chips beside each node
  const A: TNode[] = [{id: 'p', x: 300, y: 650, t: '+', kind: 'op'}, {id: '1', x: 170, y: 780, t: '1', kind: 'num'}, {id: 'c', x: 420, y: 780, t: 'choose', kind: 'op'},
    {id: 'a2', x: 360, y: 905, t: '2', kind: 'num'}, {id: 'a5', x: 480, y: 905, t: '5', kind: 'num'}];
  const B: TNode[] = [{id: 'p', x: 780, y: 650, t: '+', kind: 'op'}, {id: '1', x: 660, y: 780, t: '1', kind: 'num'}, {id: 'd', x: 900, y: 780, t: 'div', kind: 'op'},
    {id: 'b2', x: 840, y: 905, t: '2', kind: 'num'}, {id: 'b0', x: 960, y: 905, t: '0', kind: 'num'}];
  const ta = S.ease('ex1', 14), tb = S.ease('ex2', 14);
  const c1 = S.on('ex1', 14) ? S.sp('ex1', 14) : 0, c2 = S.on('three') ? S.sp('three') : 0;
  const e1 = S.on('ex2', 24) ? S.ease('ex2', 12, 24) : 0, e2 = S.on('ex2', 40) ? S.ease('ex2', 12, 40) : 0;
  const edges = (T: TNode[], red: boolean) => [[0, 1], [0, 2], [2, 3], [2, 4]].map(([i, j]) =>
    <TreeEdge key={i + '-' + j} a={T[i]} b={T[j]} r={i === 2 || j === 2 || i === 0 ? 40 : 34} c={red && i === 0 && j === 2 ? C.red : C.line} />);
  return (<>
    <H color={C.gold}>Search in the evaluator</H>
    <LeanCard x={EM.x} y={EM.y} s={EM.s} w={w} lines={L} at="back" border={S.on('same') ? mix(C.line, C.green, S.ease('same', 12)) : C.line} />
    <Tick x={EM.x + w - 56} y={EM.y + 10} at="same" s={44} />
    {S.on('same') ? <Lab x={EM.x + 8} y={g.line(L.length) + g.lh + 30} s={24} c={C.green} o={S.ease('same', 12, 6)}>not one line changed</Lab> : null}
    <PlugSocket x={SX} y={SY} side="right" at="back" name="applySpecial"
      plugs={[{name: 'applySearch', tag: 'Many', park: [SX + 360, SY + 40], show: ['back', 4], in: ['back', 14]}]} />
    <LeanCard x={1020} y={470} s={24} w={800} lines={lines} at="special" hl={[{at: 'choose', a: 6, b: 7, c: C.gold}, {at: 'div', a: 8, b: 11, c: C.gold}]} />
    {/* 1 + choose(2, 5) */}
    {ta > 0 ? <Svg style={{opacity: ta}}>{edges(A, false)}{A.map(n => <TreeNode key={n.id} n={n} r={n.kind === 'op' ? 42 : 32} />)}</Svg> : null}
    {c1 > 0 ? <><Chip x={505} y={780} t="2" s={28} sc={c1} /><Chip x={565} y={780} t="5" s={28} sc={c1} /></> : null}
    {c2 > 0 ? <><Chip x={385} y={650} t="3" s={30} sc={c2} glow={1 - c2 * 0.6} /><Chip x={448} y={650} t="6" s={30} sc={c2} glow={1 - c2 * 0.6} /></> : null}
    <Info x={80} y={600} w={150} lines={[OUT_36]} at="three" d={10} s={24} />
    {/* 1 + 2 / 0 */}
    {tb > 0 ? <Svg style={{opacity: tb}}>{edges(B, e2 > 0)}{B.map(n => <TreeNode key={n.id} n={n} r={n.kind === 'op' ? 42 : 32} ring={(n.id === 'd' && e1 > 0) || (n.id === 'p' && e2 > 0) ? C.red : undefined} />)}</Svg> : null}
    {e1 > 0 ? <Chip x={985} y={780} t="  " ghost c={C.red} o={e1} s={28} /> : null}
    {e2 > 0 ? <Chip x={865} y={650} t="  " ghost c={C.red} o={e2} s={28} /> : null}
    <Info x={565} y={600} w={140} lines={[OUT_EMPTY]} at="ex2" d={44} s={24} />
  </>);
};

// ------------------------------------------------------------------ S0310 Ninety, divided (pause)
// The expression laid out as a landscape: a start pad (choose), two lanes (-5 and 5), a "+ 5" platform on each, and the
// "90 /" summit. Which lane ends where comes from the evaluation: a lane whose sum is 0 meets a step too high to climb.
const SUM_A = -5 + 5, SUM_B = 5 + 5; // the two choices, after "+ 5"
const LANES = [{z: -1.6, choice: -5, sum: SUM_A}, {z: 1.6, choice: 5, sum: SUM_B}];
const PLAT_H = 0.6, SUMMIT_H = 1.6, X_PLAT0 = -1.4, X_PLAT1 = 1.0, X_SUMMIT = 3.0, SPEED = 2.7, NF = 210;
type WalkFrame = {p: [number, number, number][]};
const bakeWalk = async (): Promise<WalkFrame[]> => {
  await R.init();
  const w = new R.World({x: 0, y: -9.81, z: 0});
  w.timestep = 1 / 30;
  w.createCollider(R.ColliderDesc.cuboid(30, 0.5, 30).setTranslation(0, -0.5, 0));
  const wedge = (x0: number, x1: number, h0: number, h1: number, z: number, hw: number) => {
    const pts = new Float32Array([x0, 0, z - hw, x0, 0, z + hw, x1, 0, z - hw, x1, 0, z + hw, x0, h0, z - hw, x0, h0, z + hw, x1, h1, z - hw, x1, h1, z + hw]);
    w.createCollider(R.ColliderDesc.convexHull(pts)!);
  };
  for (const L of LANES) {
    wedge(-3.2, X_PLAT0, 0.02, PLAT_H, L.z, 0.9);               // up to "+ 5"
    wedge(X_PLAT0, X_PLAT1, PLAT_H, PLAT_H, L.z, 0.9);          // the "+ 5" platform
    if (L.sum === 0) wedge(X_PLAT1, X_SUMMIT, PLAT_H, PLAT_H, L.z, 0.9);      // level to the summit's wall: a step too high
    else wedge(X_PLAT1, X_SUMMIT, PLAT_H, SUMMIT_H, L.z, 0.9);                // a ramp up onto the summit
  }
  w.createCollider(R.ColliderDesc.cuboid(1.3, SUMMIT_H / 2, 3).setTranslation(X_SUMMIT + 1.3, SUMMIT_H / 2, 0));
  const ctl = w.createCharacterController(0.02);
  ctl.setMaxSlopeClimbAngle(40 * Math.PI / 180);
  ctl.enableAutostep(0.22, 0.2, false);
  ctl.enableSnapToGround(0.3);
  const bodies = LANES.map(L => w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(-5.4, 0.7, L.z)));
  const cols = bodies.map(b => w.createCollider(R.ColliderDesc.capsule(0.35, 0.25), b));
  const vy = LANES.map(() => 0);
  const out: WalkFrame[] = [];
  for (let f = 0; f < NF; f++) {
    out.push({p: bodies.map(b => { const t = b.translation(); return [t.x, t.y, t.z] as [number, number, number]; })});
    bodies.forEach((b, i) => {
      vy[i] = Math.max(-6, vy[i] - 9.81 / 30);
      const go = b.translation().x < X_SUMMIT + 1.3 ? SPEED / 30 : 0;   // a walker that reaches the summit stops on it
      ctl.computeColliderMovement(cols[i], {x: go, y: vy[i] / 30, z: 0});
      const m = ctl.computedMovement();
      if (ctl.computedGrounded()) vy[i] = 0;
      const t = b.translation();
      b.setNextKinematicTranslation({x: t.x + m.x, y: t.y + m.y, z: t.z + m.z});
    });
    w.step();
  }
  ctl.free(); w.free();
  return out;
};
const CV = {x: 60, y: 450, w: 1800, h: 550};
const CAM: V3 = [-0.6, 6.0, 9.0], LOOK: V3 = [-0.2, 0.5, 0], FOV = 34;
const Block: React.FC<{p: V3; s: V3; c: string; e?: number}> = ({p, s, c, e = 0}) => (
  <mesh position={p}><boxGeometry args={s} /><meshStandardMaterial color={c} roughness={0.85} emissive={c} emissiveIntensity={e} /></mesh>
);
const Ramp: React.FC<{x0: number; x1: number; h0: number; h1: number; z: number; c: string}> = ({x0, x1, h0, h1, z, c}) => {
  const len = Math.hypot(x1 - x0, h1 - h0), ang = Math.atan2(h1 - h0, x1 - x0);
  return (
    <group>
      <mesh position={[(x0 + x1) / 2, (h0 + h1) / 2 - 0.06, z]} rotation={[0, 0, ang]}><boxGeometry args={[len, 0.12, 1.8]} /><meshStandardMaterial color={c} roughness={0.8} /></mesh>
      {/* the side wall under the ramp */}
      <mesh position={[(x0 + x1) / 2, Math.min(h0, h1) / 2, z]}><boxGeometry args={[x1 - x0, Math.max(0.01, Math.min(h0, h1)), 1.8]} /><meshStandardMaterial color={mix(c, '#000000', 0.35)} roughness={0.9} /></mesh>
    </group>
  );
};
const Walker: React.FC<{p: V3; c: string}> = ({p, c}) => (
  <group position={p}>
    <mesh position={[0, -0.05, 0]}><capsuleGeometry args={[0.24, 0.5, 8, 16]} /><meshStandardMaterial color={c} roughness={0.5} /></mesh>
    <mesh position={[0, 0.55, 0]}><sphereGeometry args={[0.2, 20, 16]} /><meshStandardMaterial color={mix(c, '#ffffff', 0.25)} roughness={0.5} /></mesh>
  </group>
);
export const S0310: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.16);
  const B = useBaked('walk-s0310', bakeWalk);
  const ka = Math.max(0, Math.min(NF - 1, S.f - S.at('neg'))), kb = Math.max(0, Math.min(NF - 1, S.f - S.at('pos')));
  const pa = B ? B[S.on('neg') ? ka : 0].p[0] : [-5.4, 0.7, LANES[0].z];
  const pb = B ? B[S.on('pos') ? kb : 0].p[1] : [-5.4, 0.7, LANES[1].z];
  const lab = (v: V3) => project(v, CAM, LOOK, FOV, CV.w, CV.h);
  const onPlatA = pa[0] > X_PLAT0 - 0.2, onPlatB = pb[0] > X_PLAT0 - 0.2;
  const stuck = pa[0] > X_SUMMIT - 0.6 && S.on('zero');
  const top = pb[1] > SUMMIT_H + 0.4;
  const topP = top ? 1 : 0;
  const ground = '#3a4150', pad = '#5b4f86', plat = '#2f4b63', summit = '#5a4a2a';
  const EL = EVAL_90.split('\n'), EW = Math.max(...EL.map(l => l.length)) * 22 * 0.6 + 50, EX = 70 + EW + 50;
  return (<>
    <H color={C.gold}>Ninety, divided</H>
    <LeanCard x={70} y={236} s={22} w={EW} lines={EL} at="q" />
    <Lab x={EX} y={250} s={34} c={C.text} mono o={S.ease('q', 12)}>{NINETY_EXPR}</Lab>
    <Illus x={EX} y={322} t="for example" o={S.ease('q', 12)} />
    <div style={{opacity: dim}}>
      <Info x={EX + 600} y={318} w={150} lines={[OUT_9]} at="a" s={24} />
    </div>
    <div style={{position: 'absolute', left: CV.x, top: CV.y, width: CV.w, height: CV.h, opacity: S.ease('q', 16)}}>
      {B ? <Stage x={0} y={0} w={CV.w} h={CV.h} p={CAM} look={LOOK} fov={FOV} shadows={false}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[-5, 9, 6]} intensity={2.4} />
        <directionalLight position={[6, 3, -4]} intensity={0.6} color="#9cc8ff" />
        <Block p={[-0.6, -0.05, 0]} s={[12.4, 0.1, 6.4]} c={ground} />
        <mesh position={[-4.8, 0.03, 0]}><cylinderGeometry args={[1.25, 1.35, 0.1, 40]} /><meshStandardMaterial color={pad} roughness={0.6} /></mesh>
        {LANES.map((L, i) => (
          <group key={i}>
            <Ramp x0={-3.2} x1={X_PLAT0} h0={0.02} h1={PLAT_H} z={L.z} c={plat} />
            <Block p={[(X_PLAT0 + X_PLAT1) / 2, PLAT_H / 2, L.z]} s={[X_PLAT1 - X_PLAT0, PLAT_H, 1.8]} c={plat} e={(i === 0 ? onPlatA : onPlatB) ? 0.12 : 0} />
            {L.sum === 0
              ? <Block p={[(X_PLAT1 + X_SUMMIT) / 2, PLAT_H / 2, L.z]} s={[X_SUMMIT - X_PLAT1, PLAT_H, 1.8]} c={plat} />
              : <Ramp x0={X_PLAT1} x1={X_SUMMIT} h0={PLAT_H} h1={SUMMIT_H} z={L.z} c={plat} />}
          </group>
        ))}
        <Block p={[X_SUMMIT + 1.3, SUMMIT_H / 2, 0]} s={[2.6, SUMMIT_H, 6]} c={summit} e={topP * 0.35} />
        <Walker p={pa as V3} c={stuck ? C.red : C.gold} />
        <Walker p={pb as V3} c={top ? C.green : C.gold} />
      </Stage> : null}
      {/* labels beside the landscape (projected) */}
      {(() => { const [x, y] = lab([-6.2, 0.1, 0.6]); return <Lab x={x - 120} y={y - 16} s={26} c={C.violet} mono>choose</Lab>; })()}
      {LANES.map((L, i) => { const [x, y] = lab([-3.0, 0.2, L.z + (i ? 1.25 : -1.25)]); return <Lab key={'c' + i} x={x - 30} y={y - 16} s={28} c={C.gold} mono>{String(L.choice)}</Lab>; })}
      {LANES.map((L, i) => { const [x, y] = lab(i ? [-0.2, PLAT_H, L.z + 1.25] : [-2.4, PLAT_H + 1.1, L.z]); const on = i === 0 ? onPlatA : onPlatB; return (
        <Lab key={'p' + i} x={x - 40} y={y - 18} s={28} c={on ? C.gold : C.blue} mono>{on ? `= ${L.sum}` : '+ 5'}</Lab>); })}
      {(() => { const [x, y] = lab([X_SUMMIT + 2.6, SUMMIT_H * 0.5, 1.2]); return <Lab x={x + 24} y={y - 20} s={30} c={C.blue} mono>90 /</Lab>; })()}
      {stuck ? (() => { const [x, y] = lab([pa[0], pa[1] + 1.2, pa[2]]); return <Lab x={x - 150} y={y - 80} s={26} c={C.red}>divides by zero: no answer</Lab>; })() : null}
      {top ? (() => { const [x, y] = lab([X_SUMMIT + 1.6, SUMMIT_H + 1.2, LANES[1].z]); return <Chip x={x + 10} y={y - 54} t={OUT_9.slice(1, -1)} s={40} glow={0.6} />; })() : null}
      <Illus x={CV.w - 200} y={CV.h - 40} t="illustration" />
    </div>
    <Question at="q" x={EX} y={350} w={560}>What are the answers?</Question>
    <Ring x={1730} y={236} r={58} />
  </>);
};
