// Cold open: the index carriage on its rail, stopped where the list ends; the title on a control flag.
import React, {useMemo} from 'react';
import R from '@dimforge/rapier3d-compat';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom, fixW} from '../lean';
import {Illus, Lab} from '../motifs';
import {Stage, project, useFontsReady, canvasTex, useBaked, THREE, V3} from '../gallery';
import {Kite, PinPunch, Chain, Forest, PAPER, WOOD, WOOD2, lerp, smooth, cl01} from '../world';
import {WOODLAND, HEDGE, SNAIL, OOPS, OUT_HEDGE, OUT_SNAIL, INDEX_ERR1, INDEX_GOAL} from '../code';

// ------------------------------------------------------------------ S0001 A position that isn't there
// The rail, in metres: cells at x = -3, 0, 3; the carriage starts left of cell 0. The stop is bolted where
// (length - 1) cells end, so its place comes from the list's length, not from the physics.
const LIST = ['hedgehog', 'deer', 'snail'];
const CELL = 3, X0 = -3, START = -5.6;
const cellX = (i: number) => X0 + i * CELL;
const STOP_X = cellX(LIST.length - 1) + 0.8 + 0.55; // carriage half-length + a little room, past the last cell
const CART_HALF = 0.8;
const CX = 100, CY = 560, CW = 1720, CH = 420;
const CAM: V3 = [0.6, 0.7, 10.6], LOOK: V3 = [0.6, 1.0, 0], FOV = 22;

const bakeRail = async (zeroF: number, twoF: number, threeF: number, N: number) => {
  await R.init();
  const w = new R.World({x: 0, y: 0, z: 0});
  const SUB = 4; w.timestep = 1 / 30 / SUB;
  const rail = w.createRigidBody(R.RigidBodyDesc.fixed());
  // the stop: a fixed block on the rail body
  w.createCollider(R.ColliderDesc.cuboid(0.18, 0.55, 0.6).setTranslation(STOP_X + 0.18, 0.35, 0).setRestitution(0.35).setFriction(0), rail);
  const cart = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(START, 0.35, 0).setLinearDamping(0.2).setCcdEnabled(true));
  w.createCollider(R.ColliderDesc.cuboid(CART_HALF, 0.25, 0.5).setRestitution(0.35).setFriction(0).setDensity(1), cart);
  const j = w.createImpulseJoint(R.JointData.prismatic({x: START, y: 0.35, z: 0}, {x: 0, y: 0, z: 0}, {x: 1, y: 0, z: 0}), rail, cart, true) as R.PrismaticImpulseJoint;
  j.setContactsEnabled(true);
  j.setLimits(-0.2, STOP_X - START + 0.5); // looser than the stop: the stop block is what halts it
  const out: number[] = [];
  let mode = 0, hit = -1;
  for (let f = 0; f < N; f++) {
    const x = cart.translation().x;
    if (f >= threeF && hit < 0 && x + CART_HALF >= STOP_X - 0.02) hit = f;
    if (f < zeroF) j.configureMotorPosition(0, 40, 14);
    else if (f < twoF) j.configureMotorPosition(cellX(0) - START, 40, 14);
    else if (f < threeF) j.configureMotorPosition(cellX(2) - START, 40, 14);
    else if (hit < 0) { if (mode !== 3) { j.configureMotorVelocity(7, 60); mode = 3; } }
    else if (f < hit + 3) { j.configureMotorVelocity(0, 0); mode = 4; } // the drive lets go at the impact; it rebounds
    else j.configureMotorPosition(STOP_X - START - CART_HALF + 0.05, 14, 7); // then it is pressed gently back against the stop
    out.push(x);
    for (let i = 0; i < SUB; i++) w.step();
  }
  w.free();
  return out;
};

const CellMesh: React.FC<{i: number; lift: number; ready: boolean}> = ({i, lift}) => {
  const tex = useMemo(() => canvasTex(512, 200, (g, W, Hh) => {
    g.fillStyle = '#f2b75c'; g.fillRect(0, 0, W, Hh);
    g.fillStyle = '#ffcf7a'; g.fillRect(0, 0, W, 10);
    g.fillStyle = '#2a2014'; g.font = `700 62px ${MONO}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(`"${LIST[i]}"`, W / 2, Hh / 2 + 4);
  }), [i]);
  const gold = '#f2b75c';
  return (
    <mesh position={[cellX(i), 2.05 + lift, 0]} castShadow>
      <boxGeometry args={[2.6, 1.0, 0.9]} />
      <meshStandardMaterial attach="material-0" color={gold} roughness={0.5} metalness={0.1} toneMapped={false} />
      <meshStandardMaterial attach="material-1" color={gold} roughness={0.5} metalness={0.1} toneMapped={false} />
      <meshStandardMaterial attach="material-2" color="#ffd896" roughness={0.5} toneMapped={false} />
      <meshStandardMaterial attach="material-3" color="#8a5d1e" roughness={0.6} />
      <meshBasicMaterial attach="material-4" map={tex} toneMapped={false} />
      <meshStandardMaterial attach="material-5" color={gold} roughness={0.5} metalness={0.1} toneMapped={false} />
    </mesh>
  );
};

export const S0001: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const N = S.dur + 2;
  const zeroF = S.at('zero'), twoF = S.at('two'), threeF = S.at('three', 10);
  const xs = useBaked(`S0001:${zeroF}:${twoF}:${threeF}:${N}`, () => bakeRail(zeroF, twoF, threeF, N));
  const cartX = xs ? xs[Math.max(0, Math.min(xs.length - 1, S.f))] : START;
  const stage = S.ease('list', 24);
  const lifts = LIST.map((_, i) => 0.18 * smooth(1 - Math.abs(cartX - cellX(i)) / 1.3));
  const ghost = S.ease('three', 16);
  const idx = S.on('three') ? 3 : S.on('two') ? 2 : S.on('zero') ? 0 : null;
  const g = leanGeom(100, 230, 26);
  const lines = WOODLAND.split('\n');
  // labels from the 3D scene, placed as HTML
  const pj = (p: V3) => { const [x, y] = project(p, CAM, LOOK, FOV, CW, CH); return [CX + x, CY + y]; };
  const [sx, sy] = pj([STOP_X + 0.02, 0.62, 0.62]);
  const [ix, iy] = pj([cartX, -0.42, 0.5]);
  const stamp = S.on('couldnt') ? S.sp('couldnt', 0, {damping: 13, stiffness: 180}) : 0;
  const [wx] = pj([0, 0, 0]);
  return (<>
    <LeanCard x={100} y={230} w={700} s={26} at="list" lines={[lines[0], lines[1], '', HEDGE, SNAIL, '', {t: OOPS, at: 'three'}]}
      marks={[{at: 'brackets', line: 4, a: 32, b: 35, c: C.gold}, {at: 'brackets', line: 5, a: 29, b: 32, c: C.gold}, {at: 'couldnt', line: 7, a: 28, b: 31, wave: true}]} />
    <Info x={880} y={230} w={300} s={26} at="zero" lines={[{t: OUT_HEDGE}, {t: OUT_SNAIL, at: 'two'}]} />
    {S.on('most') ? <Lab x={1220} y={250} s={24} c={C.slate} o={S.ease('most', 12) * (1 - 0.5 * S.ease('lean', 10))} wt={600}>elsewhere: it compiles,<br />then fails when it runs</Lab> : null}
    {S.on('most') ? <Illus x={1220} y={330} t="sketch" o={S.ease('most', 12) * (1 - 0.5 * S.ease('lean', 10))} /> : null}
    <Nope x={880} y={378} w={880} s={24} at="lean" msg={[INDEX_ERR1, '  …', INDEX_GOAL]} />
    {S.on('lean') ? <Illus x={1760 - 196} y={390} t="output trimmed" o={S.ease('lean', 12)} /> : null}
    {/* the rail */}
    {ready ? (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: stage, transform: `translateY(${(1 - stage) * 40}px)`}}>
        <Stage x={CX} y={CY} w={CW} h={CH} p={CAM} look={LOOK} fov={FOV} shadows>
          <hemisphereLight args={['#eef3ff', '#30343e', 1.5]} />
          <ambientLight intensity={0.35} />
          <directionalLight position={[3, 8, 9]} intensity={2.8} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={6} shadow-camera-bottom={-4} />
          <mesh position={[0, -0.32, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 8]} /><shadowMaterial transparent opacity={0.35} /></mesh>
          {/* the rail: a steel bar on mounting blocks */}
          <mesh position={[(START - 1.2 + STOP_X + 0.6) / 2, 0, 0]} castShadow receiveShadow><boxGeometry args={[STOP_X + 0.6 - (START - 1.2), 0.16, 0.34]} /><meshStandardMaterial color="#c9d0da" metalness={0.35} roughness={0.3} /></mesh>
          {[-6.4, -4, -1.5, 1, 3.5].map((x, k) => <mesh key={k} position={[x, -0.2, 0]} castShadow><boxGeometry args={[0.36, 0.24, 0.7]} /><meshStandardMaterial color="#4a505c" roughness={0.6} /></mesh>)}
          {/* the stop, bolted to the rail */}
          <group position={[STOP_X + 0.18, 0.35, 0]}>
            <mesh castShadow><boxGeometry args={[0.36, 1.1, 1.2]} /><meshStandardMaterial color="#c8463f" roughness={0.45} metalness={0.3} /></mesh>
            {[[-0.3, 0.32], [0.3, 0.32], [-0.3, -0.32], [0.3, -0.32]].map(([z, y], k) => <mesh key={k} position={[-0.19, y, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.07, 0.06, 12]} /><meshStandardMaterial color="#d9dde3" metalness={0.9} roughness={0.2} /></mesh>)}
          </group>
          {/* the carriage on its slider */}
          <group position={[cartX, 0.35, 0]}>
            <mesh castShadow><boxGeometry args={[CART_HALF * 2, 0.5, 1.0]} /><meshStandardMaterial color="#6b7c96" roughness={0.4} metalness={0.2} /></mesh>
            <mesh position={[0, 0.27, 0]}><boxGeometry args={[CART_HALF * 2 - 0.1, 0.05, 0.92]} /><meshStandardMaterial color="#8ea0b8" roughness={0.35} metalness={0.4} /></mesh>
            {[-0.5, 0.5].map((x, k) => <mesh key={k} position={[x, -0.27, 0.36]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.12, 16]} /><meshStandardMaterial color="#2b2f37" roughness={0.5} /></mesh>)}
            {/* the pointer up to the cell */}
            <mesh position={[0, 0.62, 0]}><coneGeometry args={[0.16, 0.42, 16]} /><meshStandardMaterial color="#ffbf5e" toneMapped={false} roughness={0.4} /></mesh>
          </group>
          {LIST.map((_, i) => <CellMesh key={i} i={i} lift={lifts[i]} ready={ready} />)}
          {/* where a fourth cell would be */}
          {ghost > 0 ? <mesh position={[cellX(3), 2.05, 0]}><boxGeometry args={[2.6, 1.0, 0.9]} /><meshBasicMaterial color="#ff6b6b" wireframe transparent opacity={0.55 * ghost} toneMapped={false} /></mesh> : null}
        </Stage>
      </div>
    ) : null}
    {/* the index the carriage carries */}
    {idx !== null && stage > 0.5 ? <div style={{position: 'absolute', left: ix - 40, top: iy, width: 80, textAlign: 'center', opacity: 1 - S.ease('ideas', 10), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: idx === 3 ? C.red : C.gold}}>[{idx}]</div> : null}
    {S.on('three') ? <Lab x={pj([cellX(3), 1.35, 0])[0] - 120} y={pj([cellX(3), 1.35, 0])[1]} w={240} center s={22} c={C.red} o={ghost * 0.9}>no cell here</Lab> : null}
    {/* the goal, stamped on the stop's face */}
    {stamp > 0 ? (
      <div style={{position: 'absolute', left: sx + 4, top: sy - 46, transformOrigin: '0 50%', transform: `scale(${1.35 - 0.35 * Math.min(1, stamp)}) rotate(-3deg)`, opacity: Math.min(1, stamp * 2),
        fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#fff', background: rgba(C.red, 0.92), border: '3px solid #ffd2d2', borderRadius: 8, padding: '4px 14px', whiteSpace: 'pre', boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>
        {fixW(INDEX_GOAL)}
      </div>
    ) : null}
    {/* three ideas */}
    {S.on('ideas') ? (
      <div style={{position: 'absolute', left: 0, width: 1920, top: 936, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, letterSpacing: 1}}>
        {['propositions', 'proofs', 'tactics'].map((t, i) => { const p = S.ease('ideas', 14, i * 9); return <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, margin: '0 18px', color: [C.teal, C.gold, C.blue][i]}}>{t}{i < 2 ? <span style={{color: C.dim, marginLeft: 36}}>·</span> : null}</span>; })}
      </div>
    ) : null}
    {void wx}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const enter = S.ease('flag', 30);
  // a slow quarter turn on the cord, coming to rest face on as the title is said
  const turn = interpolate(S.f, [0, S.at('title', 54)], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
  const sway = Math.sin(S.f / 26) * 1.2 * (1 - turn * 0.6);
  const theta = -150 + 90 * turn + sway;
  const sub = S.ease('sub', 26);
  const stakeX = 700, armY = 300, kx = 1030, ktop = 380;
  return (<>
    <Svg style={{opacity: enter}}>
      <Forest />
      {/* the stake and its arm */}
      <rect x={stakeX + 8} y={armY - 10} width={30} height={600} fill="#000" opacity={0.25} />
      <rect x={stakeX - 14} y={armY - 20} width={28} height={600} rx={6} fill={WOOD} />
      <rect x={stakeX - 14} y={armY - 20} width={9} height={600} rx={4} fill="#a8855e" opacity={0.7} />
      <rect x={stakeX - 14} y={armY - 20} width={kx - stakeX + 40} height={16} rx={6} fill={WOOD2} />
      {/* the cord */}
      <line x1={kx} y1={armY - 4} x2={kx} y2={ktop} stroke="#cfc7b6" strokeWidth={3} />
      <Kite cx={kx} top={ktop} w={430} h={440} theta={theta} title={S.on('title') ? ['Evidence,', 'Please'] : undefined} titleS={60} id="t" />
      {/* the pin punch on its chain, clipped to the stake */}
      <Chain x1={stakeX - 14} y1={armY + 150} x2={stakeX - 74} y2={armY + 330} sag={14} />
      <PinPunch x={stakeX - 78} y={armY + 420} s={0.78} n={1} />
    </Svg>
    <Lab x={0} w={1920} center y={930} s={44} wt={600} c={C.text} o={sub} style={{transform: `translateY(${(1 - sub) * 14}px)`}}>propositions, proofs, and lookups that can't miss</Lab>
    <Illus x={100} y={940} o={enter} />
  </>);
};
