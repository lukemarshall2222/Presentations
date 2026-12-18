// S0203 "Which guesses?": the T03 flythrough, built from the loop over ["ten", "  7 ", "-3", "42"].
// A teal pipe runs through five gates; at the match gate an Err branch curves up and back to the top of the loop.
// Everything is computed here from useS() and passed into the canvas as props.
import React, {useMemo} from 'react';
import {RoundedBox} from '@react-three/drei';
import {C, FONT, Svg, H, Arrow, useS, rgba, CL, interpolate} from '../kit';
import {Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {R} from '../palette';
import {Illus, Lab, Badge, Question, useGapDim} from '../motifs';
import {Stage3D, project, THREE, V3} from '../gallery';
import {lerp, smooth, mono} from '../world';
import {LOOP, LOOP_OUT} from '../code';

const CW = 980, CH = 800, CX = 880, CY = 190, FOV = 50;
const GATES = [{z: 0, t: 'top of loop'}, {z: -5, t: 'turn into u32'}, {z: -10, t: 'match'}, {z: -15, t: 'let guess'}, {z: -20, t: 'print'}];
const ZS = 9, ZE = -25;                                         // the main pipe runs from z = 9 to z = -33 along x = y = 0
const EPTS: V3[] = [[0, 0, -10], [-0.5, 0.3, -12], [-2.2, 1.9, -13.4], [-3.6, 3.4, -10.5], [-3.8, 3.7, -4], [-3.2, 3.1, 2.4], [-1.6, 1.4, 4.4], [-0.3, 0.15, 2.6], [0, 0, 0.9]];
const ERR = new THREE.CatmullRomCurve3(EPTS.map(p => new THREE.Vector3(...p)), false, 'centripetal');
const LE = ERR.getLength();
const Z0 = 1.6, DZ = 1.5;                                      // queue spots in front of the first gate
type Pk = {raw: string; ok: boolean; val: string; cue: string; dur: number};
const PK: Pk[] = [
  {raw: '"ten"', ok: false, val: 'Err', cue: 'ten', dur: 56},
  {raw: '"  7 "', ok: true, val: '7', cue: 'seven', dur: 64},
  {raw: '"-3"', ok: false, val: 'Err', cue: 'minus', dur: 66},
  {raw: '"42"', ok: true, val: '42', cue: 'ft', dur: 58},
];
const ZEND = -21.2;
const routeLen = (p: Pk) => p.ok ? Z0 - ZEND : (Z0 + 10) + LE;
/** Position and direction at distance s along a packet's route. */
const along = (p: Pk, s: number): {P: V3; T: V3; leg: 'main' | 'err'} => {
  const m = Z0 + 10;
  if (p.ok || s <= m) return {P: [0, 0, Z0 - s], T: [0, 0, -1], leg: 'main'};
  const u = Math.min(1, (s - m) / LE);
  const a = ERR.getPointAt(u), t = ERR.getTangentAt(u);
  return {P: [a.x, a.y, a.z], T: [t.x, t.y, t.z], leg: 'err'};
};
const easeIO = (t: number) => { const x = Math.max(0, Math.min(1, t)); return x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2; };
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const WAIT = {p: [20, 15, 2] as V3, look: [-0.6, 0.6, -5.5] as V3};
const OVER = {p: [12, 9, -6] as V3, look: [-1.4, 1.3, -9.5] as V3};

/** The 3D world, from props only. */
const World: React.FC<{cam: {p: V3; look: V3}; packets: {P: V3; c: string; o: number; sc: number}[]; errLit: number; ghost: {P: V3; o: number} | null; g4: number}> = ({cam, packets, errLit, ghost, g4}) => {
  const mainGeo = useMemo(() => new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0, ZS), new THREE.Vector3(0, 0, ZE)), 8, 0.42, 24, false), []);
  const errGeo = useMemo(() => new THREE.TubeGeometry(ERR, 160, 0.36, 20, false), []);
  const errCol = new THREE.Color('#9aa3b5').lerp(new THREE.Color(C.orange), errLit);
  return (
    <Stage3D w={CW} h={CH} p={cam.p} look={cam.look} fov={FOV}>
      <color attach="background" args={['#0f1218']} />
      <fog attach="fog" args={['#0f1218', 16, 58]} />
      <hemisphereLight args={['#dfe8ff', '#20242e', 0.8]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 12, 8]} intensity={2.4} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, -10]}><planeGeometry args={[140, 140]} /><meshStandardMaterial color="#161a22" roughness={0.95} /></mesh>
      <gridHelper args={[120, 60, '#2a313d', '#1f252f']} position={[0, -1.88, -10]} />
      {/* the main pipe and the Err branch */}
      <mesh geometry={mainGeo}><meshStandardMaterial color={C.teal} transparent opacity={0.26} emissive={C.teal} emissiveIntensity={0.18} roughness={0.25} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={errGeo}><meshStandardMaterial color={errCol} transparent opacity={0.28 + 0.3 * errLit} emissive={errCol} emissiveIntensity={0.1 + 0.8 * errLit} roughness={0.3} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      {/* the gates */}
      {GATES.map((g, i) => (
        <group key={i} position={[0, 0, g.z]}>
          <mesh><torusGeometry args={[i === 2 ? 1.05 : 0.82, 0.1, 18, 64]} /><meshStandardMaterial color={i === 3 && g4 > 0 ? new THREE.Color('#d8a94c').lerp(new THREE.Color(C.red), g4 * 0.6) : '#d8a94c'} metalness={0.55} roughness={0.32} /></mesh>
          <mesh position={[0, -1.35, 0]}><cylinderGeometry args={[0.06, 0.06, 1.1, 12]} /><meshStandardMaterial color="#8a6a26" metalness={0.4} roughness={0.5} /></mesh>
          <mesh position={[0, -1.88, 0]}><cylinderGeometry args={[0.32, 0.38, 0.08, 24]} /><meshStandardMaterial color="#3a2f22" /></mesh>
        </group>
      ))}
      {/* packets */}
      {packets.map((k, i) => k.o > 0 ? (
        <RoundedBox key={i} args={[0.52, 0.52, 0.52]} radius={0.09} smoothness={3} position={k.P} scale={k.sc}>
          <meshStandardMaterial color={k.c} emissive={k.c} emissiveIntensity={0.35} roughness={0.4} transparent={k.o < 1} opacity={k.o} />
        </RoundedBox>
      ) : null)}
      {ghost ? <RoundedBox args={[0.48, 0.48, 0.48]} radius={0.09} smoothness={3} position={ghost.P}><meshStandardMaterial color={C.red} emissive={C.red} emissiveIntensity={0.4} transparent opacity={ghost.o} /></RoundedBox> : null}
    </Stage3D>
  );
};

/** An HTML label over the canvas at a 3D point; hidden behind the camera, outside the frame, or far away. */
const Tag3: React.FC<{pt: V3; cam: {p: V3; look: V3}; children: React.ReactNode; c?: string; o?: number; far?: number; s?: number; m?: boolean; below?: boolean}> = ({pt, cam, children, c = C.text, o = 1, far = 34, s = 24, m, below}) => {
  const [x, y, front] = project(pt, cam.p, cam.look, FOV, CW, CH);
  const d = Math.hypot(pt[0] - cam.p[0], pt[1] - cam.p[1], pt[2] - cam.p[2]);
  const vis = front ? interpolate(d, [1.6, 3.2, far - 6, far], [0, 1, 1, 0], CL) * interpolate(x, [30, 90, CW - 90, CW - 30], [0, 1, 1, 0], CL) * interpolate(y, [40, 80, CH - 40, CH], [0, 1, 1, 0], CL) : 0;
  if (vis * o <= 0.01) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: below ? 'translate(-50%,0)' : 'translate(-50%,-100%)', opacity: vis * o, fontFamily: m ? mono : FONT, fontSize: s, fontWeight: 700, color: c, background: 'rgba(15,18,24,0.86)', border: `2px solid ${rgba(c, 0.6)}`, borderRadius: 10, padding: '3px 12px', whiteSpace: 'pre'}}>{children}</div>;
};

export const S0203: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const f = S.f;
  const D = PK.map(p => S.at(p.cue));
  const spot = (k: number) => k - D.slice(0, k).reduce((a, d) => a + smooth((f - d) / 14), 0);
  const state = (k: number, fr = f) => {
    const p = PK[k];
    if (fr < D[k]) return {...along(p, 0), P: [0, 0, Z0 + DZ * Math.max(0, k - D.slice(0, k).reduce((a, d) => a + smooth((fr - d) / 14), 0))] as V3, s: 0, done: 0};
    const s = easeIO((fr - D[k]) / p.dur) * routeLen(p);
    return {...along(p, s), s, done: fr >= D[k] + p.dur ? Math.min(1, (fr - D[k] - p.dur) / 8) : 0};
  };
  const chase = (k: number) => {
    const st = state(k);
    const T = st.T, side = norm([-T[2], 0, T[0]]);
    return {p: add(add(add(st.P, T, -4.4), [0, 1.9, 0]), side, -1.1), look: add(add(st.P, T, 3), [0, 0.2, 0])};
  };
  const blend = (a: {p: V3; look: V3}, b: {p: V3; look: V3}, t: number) => ({p: lerp3(a.p, b.p, smooth(t)), look: lerp3(a.look, b.look, smooth(t))});
  const tFail = S.at('fail');
  let cam = WAIT;
  if (f >= D[0]) cam = blend(WAIT, chase(0), (f - D[0]) / 18);
  if (f >= D[1] - 13) cam = blend(chase(0), chase(1), (f - (D[1] - 13)) / 13);
  if (f >= D[2] - 16) cam = blend(chase(1), chase(2), (f - (D[2] - 16)) / 16);
  if (f >= D[3] - 14) cam = blend(chase(2), chase(3), (f - (D[3] - 14)) / 14);
  if (f >= tFail) cam = blend(chase(3), OVER, (f - tFail) / 36);
  // packets: colour by stage (text, then a u32 or an Err after the second gate)
  const parsed = (k: number) => { const st = state(k); return st.leg === 'err' || st.P[2] < -5; };
  const packets = PK.map((p, k) => {
    const st = state(k);
    const pop = S.on('in', k * 7) ? S.sp('in', k * 7, {damping: 12}) : 0;
    const c = !parsed(k) ? C.green : p.ok ? C.gold : C.red;
    return {P: st.P, c, o: (1 - st.done) * Math.min(1, pop * 2), sc: pop * (1 - st.done * 0.6)};
  });
  const errLit = S.on('fail') ? S.ease('fail', 24) : 0;
  const ghost = S.on('never') ? (() => { const u = (((f - S.at('never')) * 0.2) % LE) / LE; const a = ERR.getPointAt(u); return {P: [a.x, a.y, a.z] as V3, o: 0.75 * S.ease('never', 12)}; })() : null;
  const g4 = S.on('never') ? S.ease('never', 14) : 0;
  // when each packet passes the match gate, and when the good ones print
  const passAt = (k: number, z: number) => { for (let fr = D[k]; fr < D[k] + PK[k].dur; fr++) if (state(k, fr).P[2] <= z || state(k, fr).leg === 'err') return fr; return D[k] + PK[k].dur; };
  const printAt = [1, 3].map(k => D[k] + PK[k].dur - 2);
  const g = rustGeom(80, 262, 22);
  const cardR = 80 + 53 * 22 * 0.6 + 72;
  const show = S.ease('loop', 18);
  const farGate = f < D[0] + 10 || f >= tFail + 20 ? 60 : 13;
  const hl = [
    {line: 5, at: 'ans', out: 'loop', color: C.orange},
    {line: 1, at: 'in', out: 'turn', color: C.gold},
    {line: 3, at: 'turn', out: 'print', color: C.teal},
    {line: 7, at: 'print', out: 'q', color: C.teal},
    ...PK.map((p, k) => ({line: p.ok ? 4 : 5, at: passAt(k, -10), out: passAt(k, -10) + 26, color: p.ok ? C.gold : C.orange})),
    ...printAt.map(fr => ({line: 7, at: fr, out: fr + 24, color: C.green})),
    {line: 5, at: 'fail', color: C.orange},
    {line: 3, at: 'any', color: C.gold},
  ];
  return (<>
    <H at="ans" color={C.teal}>Which guesses?</H>
    <Illus x={80} y={222} t="for example" o={S.ease('ans', 10)} />
    <RustCard code={LOOP} x={80} y={262} s={22} at="ans" hl={hl} />
    {/* before the pipe: continue's type, and where it jumps */}
    <div style={{opacity: 1 - S.lin('loop', 12)}}>
      {S.on('ans', 30) ? <div style={{position: 'absolute', left: 970, top: g.lineTop(5) - 8, opacity: S.ease('ans', 12, 30)}}><Badge t="continue: !" color={C.orange} s={30} /></div> : null}
      <Lab x={970} y={g.lineTop(5) + 50} s={26} c={C.dim} o={S.ease('ans', 12, 60)}>no value: control goes elsewhere</Lab>
      <Svg><Arrow x1={cardR + 8} y1={g.lineY(5)} x2={cardR + 8} y2={g.lineY(2)} bend={120} at="jump" dur={18} color={C.orange} /></Svg>
      <Lab x={970} y={g.lineTop(2) - 10} s={26} c={C.orange} o={S.ease('jump', 12, 12)}>back to the top of the loop</Lab>
    </div>
    {/* the flythrough */}
    {S.on('loop') ? <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, borderRadius: 18, overflow: 'hidden', border: `2px solid ${C.line}`, opacity: show * dim, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
      <World cam={cam} packets={packets} errLit={errLit} ghost={ghost} g4={g4} />
      {GATES.map((gt, i) => <Tag3 key={i} pt={[0, i % 2 ? 2.9 : i === 2 ? 1.75 : 1.5, gt.z]} cam={cam} far={farGate} c={(i === 1 && S.on('turn') && !S.on('print')) || (i === 4 && S.on('print') && !S.on('q')) ? C.gold : C.teal}>{gt.t}{i === 3 && g4 > 0 ? <span style={{color: C.orange, opacity: g4}}>{'\n'}never reached on Err</span> : null}</Tag3>)}
      <Tag3 pt={add([ERR.getPointAt(0.45).x, ERR.getPointAt(0.45).y, ERR.getPointAt(0.45).z], [0, 0.8, 0])} cam={cam} c={C.orange}>Err → continue</Tag3>
      <Tag3 pt={[0.9, 0.9, -12.5]} cam={cam} c={C.gold} far={22}>Ok</Tag3>
      {PK.map((p, k) => { const st = state(k); const o = packets[k].o; return o > 0.05 ? <Tag3 key={k} pt={add(st.P, [0, k % 2 && !S.on(p.cue) ? -0.62 : 0.62, 0])} below={k % 2 === 1 && !S.on(p.cue)} cam={cam} m s={22} far={40} c={!parsed(k) ? C.green : p.ok ? C.gold : C.red} o={o}>{parsed(k) ? p.val : p.raw}</Tag3> : null; })}
    </div> : null}
    <Question at="q" x={80} y={664} w={772}>Which guesses get printed?</Question>
    <Ring x={466} y={880} />
    {S.on('ten') ? <TerminalCard x={80} y={664} s={24} at="ten" cmdAt={S.at('ten', 4)} rows={3} lines={LOOP_OUT.split('\n').map((t, i) => ({t, at: printAt[i]}))} /> : null}
    <Lab x={80} y={884} w={772} s={26} c={C.teal} o={S.ease('any', 14)}>continue has type !, which can stand where a u32 must go</Lab>
  </>);
};
