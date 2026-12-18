// S3 putting the data inside
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {CCDIKSolver} from 'three/addons/animation/CCDIKSolver.js';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, FONT, MONO, HAND, rgba, useS, TH, ST, mix, seg, cl01, Sv, Tx, Studio, OnAir, Figure} from '../world';
import {Note, Illus, Fx} from '../series';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Ring} from '../kit';
import {R} from '../palette';
import {Stage3D, project, useFontsReady, textTexture, THREE, type V3} from '../lib3d';
import {bakeJelly, JEL} from '../bakes';
import * as code from '../code';

const pick = (t: string, idx: number[]) => { const L = t.split('\n'); return idx.map(i => L[i]).join('\n'); };

// ------------------------------------------------------------------ S0301 the unsafe block moves house
export const S0301: React.FC = () => {
  const S = useS();
  const LX = 300, LY = 170, UX = 300, UY = 640, s = 34;
  const lg = rustGeom(LX, LY, s), ug = rustGeom(UX, UY, s);
  const lift = S.ease('hold', 14), fly = S.ease('hold', 30, 10), arrive = S.at('hold', 40);
  const moved = S.f >= arrive;
  const src = {x: ug.colX(0) - 10, y: ug.lineTop(1)}, dst = {x: lg.colX(4) - 10, y: lg.lineTop(2)};
  const bx = mix(src.x, dst.x, fly), by = mix(src.y - 26 * lift, dst.y, fly) - Math.sin(Math.PI * fly) * 90;
  const tagS = (t: string, y: number, c: string, at: string | number = 0) => <div style={{position: 'absolute', left: 90, top: y, width: 190, textAlign: 'right', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: c, opacity: S.lin(at, 12)}}>{t}</div>;
  return <>
    <Studio lx={40} ly={30} dim={0.1} />
    {tagS('the lock', LY + 30, C.violet)}
    {tagS("the user's side", UY + 30, TH.main)}
    {!moved ? <RustCard code={pick(code.UNSAFE_STRUCT, [0, 1, 3]).replace('SpinLock<T>', 'SpinLock')} x={LX} y={LY} s={s} at={0} />
      : <RustCard code={code.UNSAFE_STRUCT} x={LX} y={LY} s={s} at={0} lineAt={[undefined, undefined, arrive, undefined]} hl={[{line: 0, at: arrive, from: 19, to: 22, color: C.teal}, {line: 2, at: arrive, color: C.teal}]} />}
    <RustCard code={S.on('hold') ? 'lock.lock();\n\nlock.unlock();' : code.USER_SIDE} x={UX} y={UY} s={s} at={0} d={12} />
    {S.on('unsafe') ? <div style={{position: 'absolute', left: bx, top: by, height: s * 1.5, padding: '0 10px', lineHeight: `${s * 1.5}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre',
      border: `4px solid ${C.red}`, borderRadius: 10, background: S.on('hold') ? R.code : 'transparent', boxShadow: S.on('hold') ? '0 16px 30px rgba(0,0,0,0.5)' : undefined,
      opacity: S.lin('unsafe', 10) * (1 - cl01((S.f - arrive + 6) / 8))}}>{paintRust('unsafe { *n.get() += 1 };')}</div> : null}
    {S.on('mutref') ? <div style={{position: 'absolute', left: 1080, top: 180, width: 760, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, opacity: S.lin('mutref', 12)}}>
      better: <span style={{fontFamily: MONO, color: C.blue}}>lock()</span> hands back <span style={{fontFamily: MONO, color: C.gold}}>&amp;mut T</span></div> : null}
    {S.on('hold') ? <div style={{position: 'absolute', left: 1080, top: 250, width: 760, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim, opacity: S.lin('hold', 12)}}>so the lock has to hold the data itself</div> : null}
    {S.on('cell') ? <div style={{position: 'absolute', left: 930, top: lg.lineTop(2) + 6, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.teal, opacity: S.lin('cell', 12)}}>
      ← interior mutability: changed through a shared reference</div> : null}
    {moved ? <div style={{position: 'absolute', left: 930, top: ug.lineTop(1) + 4, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim, opacity: S.lin(arrive, 12, 10)}}>nothing unsafe left here</div> : null}
    {moved ? <div style={{position: 'absolute', left: 300, top: 900, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text, opacity: S.lin(arrive, 12, 50)}}>From here on, the lock makes the promises.</div> : null}
  </>;
};

// ------------------------------------------------------------------ S0302 the sound lock
type Cand = {t: string; x: number; c: string};
export const S0302: React.FC = () => {
  const S = useS();
  const FL = 950, TW = 640, OD = 1000, ID = 1280, LOB = [OD + 30, ID - 10];
  const wide = S.ease('rw', 30);
  const gallery = mix(ID, 1800, wide);
  const sent = S.lin('only', 10), shared = S.lin('rw', 10, 20);
  // each candidate's walk: x over time
  const t0 = S.at('move');
  const rcP = seg(S.f, t0, t0 + 24), rcBack = seg(S.f, t0 + 30, t0 + 56);
  const vecP = seg(S.f, t0 + 64, t0 + 100), vecIn = seg(S.f, t0 + 104, t0 + 140);
  const cellP = seg(S.f, S.at('cellok'), S.at('cellok', 36)), cellIn = seg(S.f, S.at('cellok', 40), S.at('cellok', 76));
  const ez = (p: number) => p * p * (3 - 2 * p);
  const rcX = mix(560, OD - 90, ez(rcP) * (1 - ez(rcBack)));
  const vecX = vecIn > 0 ? mix(LOB[0] + 110, 1520, ez(vecIn)) : mix(380, LOB[0] + 110, ez(vecP));
  const cellX = cellIn > 0 ? mix(LOB[0] + 110, 1700, ez(cellIn)) : mix(740, LOB[0] + 110, ez(cellP));
  const outerOpen = Math.max(seg(S.f, t0 + 80, t0 + 92) * (1 - seg(S.f, t0 + 100, t0 + 108)), seg(S.f, S.at('cellok', 20), S.at('cellok', 30)) * (1 - seg(S.f, S.at('cellok', 36), S.at('cellok', 44))));
  const innerOpen = Math.max(seg(S.f, t0 + 102, t0 + 112) * (1 - seg(S.f, t0 + 140, t0 + 150)), seg(S.f, S.at('cellok', 40), S.at('cellok', 50)) * (1 - seg(S.f, S.at('cellok', 76), S.at('cellok', 86))));
  const cands: (Cand & {X: number})[] = [{t: 'Vec<i32>', x: 380, c: C.teal, X: vecX}, {t: 'Rc<i32>', x: 560, c: C.red, X: rcX}, {t: 'Cell<i32>', x: 740, c: C.gold, X: cellX}];
  const Tok: React.FC<{c: Cand & {X: number}; y?: number}> = ({c, y = FL - 40}) => <g>
    <rect x={c.X - 80} y={y - 34} width={160} height={68} rx={34} fill={rgba(c.c, 0.18)} stroke={c.c} strokeWidth={4} />
    <Tx x={c.X} y={y + 10} s={28} f={MONO} c={c.c} w={700}>{c.t}</Tx>
  </g>;
  const door = (x: number, open: number) => <g>
    <rect x={x - 16} y={TW} width={32} height={FL - TW} fill={ST.metalK} />
    <rect x={x - 14} y={mix(TW + 10, TW, open)} width={28} height={(FL - TW - 10) * (1 - 0.92 * open)} rx={4} fill={ST.door} stroke={ST.metal} strokeWidth={3} />
  </g>;
  const sign = (x: number, t: string, lit: number) => <g>
    <rect x={x - 150} y={TW - 60} width={300} height={46} rx={8} fill={lit > 0.5 ? rgba(C.gold, 0.22) : ST.metalK} stroke={lit > 0.5 ? C.gold : ST.metalD} strokeWidth={3} />
    <Tx x={x} y={TW - 28} s={26} c={lit > 0.5 ? C.gold : C.dim} w={800}>{t}</Tx>
  </g>;
  const noSync = !S.on('move', 30);
  return <>
    <Studio lx={50} ly={20} floor={FL - 40} dim={0.1} />
    {noSync ? <CompilerMessage text={code.E_NOSYNC + '\n' + code.E_NOSYNC_HELP} x={90} y={130} s={26} at="isnt" />
      : <CompilerMessage text={code.E_NOTSEND + '\n' + code.E_NOTSEND_BOUND} x={90} y={130} s={26} at={S.at('move', 30)} />}
    <Illus x={1580} y={272} t="output trimmed" at="isnt" />
    <RustCard code={code.SYNC_IMPL} x={90} y={320} s={30} at="promise" hl={S.on('only') ? [{line: 0, at: 'only', from: 47, to: 51, color: C.gold}] : []}>
      {!S.on('only') ? <div style={{position: 'absolute', left: 32 + 47 * 18 - 6, top: 22, width: 4 * 18 + 12, height: 45, borderRadius: 8, background: C.gold, color: C.bg, fontFamily: MONO, fontSize: 30, fontWeight: 800, textAlign: 'center', lineHeight: '45px', opacity: 1}}>?</div> : null}
    </RustCard>
    {S.on('what') ? <div style={{position: 'absolute', left: 1140, top: 330, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text, opacity: S.lin('what', 12) * (1 - S.lin('only', 10))}}>Send, Sync, or both?</div> : null}
    {S.on('only') ? <div style={{position: 'absolute', left: 1140, top: 330, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text, opacity: S.lin('only', 12) * (1 - S.lin('cellok', 10))}}>Only <span style={{fontFamily: MONO, color: C.gold}}>Send</span>.</div> : null}
    <Ring x={1760} y={400} />
    <TerminalCard x={90} y={420} s={26} at="cellok" d={50} cmd="" title="Cell under the lock" lines={[{t: code.SYNC_OUT, at: 'cellok', d: 56}]} />
    <Sv>
      {/* the sound lock: outer door, a lobby for one, inner door, the studio */}
      <rect x={OD} y={TW} width={gallery - OD} height={FL - TW} fill={rgba('#000', 0.3)} />
      <rect x={ID} y={TW} width={1840 - ID} height={FL - TW} fill={rgba('#000', 0.18)} />
      <line x1={OD} y1={TW} x2={1840} y2={TW} stroke={ST.metalD} strokeWidth={8} />
      {door(OD, outerOpen)}
      {wide < 1 ? <g opacity={1 - wide}>{door(ID, innerOpen)}</g> : null}
      <Tx x={(OD + ID) / 2} y={TW + 50} s={24} c={C.dim} w={700} o={1 - wide}>lobby: one at a time</Tx>
      <Tx x={1510} y={TW + 50} s={24} c={C.dim} w={700} o={1 - wide}>inside the lock</Tx>
      {sign(OD, 'can it be sent?', sent)}
      {shared > 0 ? <g opacity={shared}>{sign(1410, 'can it be shared?', shared)}</g> : null}
      {wide > 0 ? [0, 1, 2].map(i => <g key={i} opacity={wide}>
        <rect x={1420 + i * 120 - 46} y={FL - 74} width={92} height={68} rx={34} fill={rgba(C.violet, 0.18)} stroke={C.violet} strokeWidth={4} />
        <Tx x={1420 + i * 120} y={FL - 30} s={28} f={MONO} c={C.violet} w={700}>&amp;T</Tx></g>) : null}
      {cands.map((c, i) => (c.t.startsWith('Vec') && vecIn >= 1) || (c.t.startsWith('Cell') && cellIn >= 1) ? null : <Tok key={i} c={c} />)}
      {vecIn >= 1 && wide < 1 ? <g opacity={1 - wide}><Tok c={{...cands[0], X: 1520}} /></g> : null}
      {cellIn >= 1 && wide < 1 ? <g opacity={1 - wide}><Tok c={{...cands[2], X: 1700}} /></g> : null}
      {rcBack > 0 ? <Tx x={rcX} y={FL - 100} s={26} f={HAND} c={C.red} w={700} o={rcBack}>turned back</Tx> : null}
    </Sv>
    {S.on('rw') ? <div style={{position: 'absolute', left: 1300, top: 700, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.violet, opacity: shared}}>a reader-writer lock: not this one</div> : null}
    {S.on('one') && !S.on('cellok', 50) ? <div style={{position: 'absolute', left: 90, top: 620, width: 820, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: S.lin('one', 12)}}>only one thread reaches it at a time: never needs <span style={{fontFamily: MONO, color: C.gold}}>Sync</span></div> : null}
    <Illus x={90} y={980} at="only" />
  </>;
};

// ------------------------------------------------------------------ S0303 reach, then grip (CCDIKSolver)
const makeArm = () => {
  const lens = [1.75, 1.55, 1.45];
  const bones: THREE.Bone[] = [];
  const root = new THREE.Bone(); bones.push(root);
  let prev = root;
  for (const L of lens) { const b = new THREE.Bone(); b.position.set(0, L, 0); prev.add(b); bones.push(b); prev = b; }
  const target = new THREE.Bone(); bones.push(target);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute([0, 0, 0, 0], 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute([1, 0, 0, 0], 4));
  const mesh = new THREE.SkinnedMesh(geo, new THREE.MeshBasicMaterial());
  mesh.add(root); mesh.add(target); mesh.bind(new THREE.Skeleton(bones));
  const Z = new THREE.Vector3(0, 0, 1);
  const solver = new CCDIKSolver(mesh as any, [{target: 4, effector: 3, iteration: 40, links: [
    {index: 2, limitation: Z, rotationMin: new THREE.Vector3(0, 0, -2.6), rotationMax: new THREE.Vector3(0, 0, 0)},
    {index: 1, limitation: Z, rotationMin: new THREE.Vector3(0, 0, -2.6), rotationMax: new THREE.Vector3(0, 0, 0)},
    {index: 0, limitation: Z}]}] as any);
  return {mesh, bones, target, solver};
};
const MOUNT: V3 = [-2.4, 1.0, 0];
/** Solves the arm for a target (in world space) from the same folded start every frame, so a frame is a pure function of its target. */
const solveArm = (arm: ReturnType<typeof makeArm>, t: V3) => {
  const {mesh, bones, target, solver} = arm;
  mesh.position.set(...MOUNT);
  [-2.7, -1.2, -1.2].forEach((a, i) => bones[i].quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a));
  target.position.set(t[0] - MOUNT[0], t[1] - MOUNT[1], 0);
  mesh.updateMatrixWorld(true);
  solver.update();
  mesh.updateMatrixWorld(true);
  return [0, 1, 2, 3].map(i => { const v = new THREE.Vector3(); bones[i].getWorldPosition(v); return [v.x, v.y, v.z] as V3; });
};
const Seg: React.FC<{a: V3; b: V3; r: number; c: string}> = ({a, b, r, c}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const m = A.clone().add(B).multiplyScalar(0.5);
  return <mesh position={[m.x, m.y, m.z]} quaternion={q} castShadow><cylinderGeometry args={[r, r, L, 20]} /><meshStandardMaterial color={c} metalness={0.5} roughness={0.35} /></mesh>;
};
export const S0303: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const face = useMemo(() => ready ? textTexture(['ON AIR'], {font: 'sans', size: 130, w: 1024, h: 400, x: 512, y0: 200, align: 'center', color: '#fff4ea', bg: ST.lamp, weight: 900}) : null, [ready]);
  const arm = useMemo(makeArm, []);
  const DATA: V3 = [2.0, -1.33, 0];
  const reach = S.ease('get', 40), grip = S.ease('turn', 14);
  const rest: V3 = [-1.2, -0.3, 0], goal: V3 = [DATA[0], DATA[1] + 0.42, 0];
  const t: V3 = [mix(rest[0], goal[0], reach), mix(rest[1], goal[1], reach) + Math.sin(Math.PI * reach) * 0.9, 0];
  const J = solveArm(arm, t);
  const tip = new THREE.Vector3(...J[3]), dir = tip.clone().sub(new THREE.Vector3(...J[2])).normalize();
  const fingerA = mix(0.55, 0.12, grip);
  const side = new THREE.Vector3(-dir.y, dir.x, 0);
  const band = S.ease('written', 36);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(J.map(p => new THREE.Vector3(p[0], p[1], 0.2))), [J.map(p => p.join()).join()]);
  const tube = useMemo(() => band > 0 ? new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve.getPoints(60).slice(0, Math.max(2, Math.round(61 * band)))), 80, 0.075, 12) : null, [band, curve]);
  const cam: V3 = [0, 0.2, 10], look: V3 = [0, -0.2, 0], cw = 1000, ch = 900;
  const lab = (p: V3) => { const [x, y] = project(p, cam, look, 36, cw, ch); return {x: 900 + x, y: 120 + y}; };
  const mid = lab([J[1][0], J[1][1] + 0.4, 0.2]), dat = lab([DATA[0], DATA[1] - 0.6, 0]);
  return <>
    <Studio lx={70} ly={20} floor={900} />
    <RustCard code={code.UNSAFE_LOCK_FN} x={90} y={150} s={28} at={0} hl={[{line: 4, at: 'get', from: 13, to: 33, color: C.blue}, {line: 4, at: 'turn', from: 4, to: 13, color: C.gold}]} />
    <RustCard code={code.EXPLICIT_SIG} x={90} y={560} s={28} at="written" hl={[{line: 0, at: 'written', d: 20, from: 11, to: 14, color: C.gold}, {line: 0, at: 'written', d: 20, from: 22, to: 25, color: C.gold}, {line: 0, at: 'written', d: 20, from: 34, to: 37, color: C.gold}]} />
    <Stage3D p={cam} look={look} fov={36} w={cw} h={ch} style={{left: 900, top: 120}}>
      <mesh position={[0, -1.62, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[14, 6]} /><meshStandardMaterial color={ST.woodD} roughness={0.85} /></mesh>
      {/* the lamp's housing, on the wall, with the arm's mount under it */}
      <mesh position={[MOUNT[0], MOUNT[1] + 0.42, -0.1]} castShadow><boxGeometry args={[1.5, 0.7, 0.5]} /><meshStandardMaterial color={ST.metalK} roughness={0.5} /></mesh>
      <mesh position={[MOUNT[0], MOUNT[1] + 0.42, 0.16]}><planeGeometry args={[1.32, 0.52]} /><meshBasicMaterial map={face ?? undefined} color={face ? '#ffffff' : ST.lamp} toneMapped={false} /></mesh>
      <mesh position={MOUNT}><sphereGeometry args={[0.16, 20, 16]} /><meshStandardMaterial color={ST.metal} metalness={0.6} roughness={0.3} /></mesh>
      {/* the glass booth and the data */}
      <mesh position={[DATA[0], -1.1, 0]}><boxGeometry args={[1.9, 1.0, 1.3]} /><meshStandardMaterial color="#9fd3ff" transparent opacity={0.16} roughness={0.1} depthWrite={false} /></mesh>
      <lineSegments position={[DATA[0], -1.1, 0]}><edgesGeometry args={[new THREE.BoxGeometry(1.9, 1.0, 1.3)]} /><lineBasicMaterial color="#cfe8ff" /></lineSegments>
      <mesh position={DATA} castShadow><boxGeometry args={[0.6, 0.5, 0.5]} /><meshStandardMaterial color={C.gold} roughness={0.5} /></mesh>
      {J.slice(0, 3).map((p, i) => <Seg key={i} a={p} b={i < 2 ? J[i + 1] : [tip.x - dir.x * 0.22, tip.y - dir.y * 0.22, 0]} r={0.1 - i * 0.015} c={i % 2 ? '#c7ccd6' : '#aeb4c0'} />)}
      {J.slice(1, 3).map((p, i) => <mesh key={i} position={p}><sphereGeometry args={[0.14, 20, 16]} /><meshStandardMaterial color={ST.metalD} metalness={0.5} roughness={0.4} /></mesh>)}
      {[-1, 1].map(k => { const a = k * fingerA, d2 = dir.clone().applyAxisAngle(new THREE.Vector3(0, 0, 1), a), base = tip.clone().sub(dir.clone().multiplyScalar(0.22)).add(side.clone().multiplyScalar(0.07 * k));
        return <Seg key={k} a={[base.x, base.y, 0]} b={[base.x + d2.x * 0.36, base.y + d2.y * 0.36, 0]} r={0.045} c="#e6e9ef" />; })}
      {tube ? <mesh geometry={tube}><meshStandardMaterial color={C.gold} emissive={C.gold} emissiveIntensity={0.35} /></mesh> : null}
    </Stage3D>
    {S.on('get') ? <div style={{position: 'absolute', left: 1240, top: 170, width: 640, textAlign: 'right', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.blue, opacity: S.lin('get', 12, 34) * (1 - S.lin('turn', 8))}}>
      <span style={{fontFamily: MONO}}>get()</span>: a raw pointer, it points and holds nothing</div> : null}
    {S.on('turn') ? <div style={{position: 'absolute', left: 1240, top: 170, width: 640, textAlign: 'right', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.gold, opacity: S.lin('turn', 12, 8)}}>
      <span style={{fontFamily: MONO}}>&amp;mut *</span>: now it holds</div> : null}
    <div style={{position: 'absolute', left: dat.x - 100, top: dat.y, width: 200, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold}}>T</div>
    {band > 0.5 ? <div style={{position: 'absolute', left: mid.x - 40, top: mid.y - 30, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.gold, opacity: cl01((band - 0.5) * 3)}}>'a</div> : null}
    {S.on('written') ? <div style={{position: 'absolute', left: 90, top: 700, width: 780, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: S.lin('written', 12, 30)}}>
      the grip lasts as long as the borrow of the lock</div> : null}
    {S.on('turn') && !S.on('written') ? <div style={{position: 'absolute', left: 90, top: 560, width: 780, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, opacity: S.lin('turn', 12, 30)}}>
      the lifetimes are left out, so they're the same</div> : null}
    <Illus x={1700} y={940} at={0} />
  </>;
};

// ------------------------------------------------------------------ S0304 a clause that won't set (Matter.js soft body)
const JOKE_L = code.JOKE.split('\n');
export const S0304: React.FC = () => {
  const S = useS();
  const base = S.at('end');
  const drop = S.at('cant') - base, lowerF = Math.max(30, S.at('english') - base - 10);
  const B = useMemo(() => bakeJelly(drop + 140, drop, lowerF), [drop, lowerF]);
  const k = Math.max(0, Math.min(B.pts.length - 1, S.f - base));
  const P = B.pts[k], {cols, rows, rest} = B;
  const ring = [...P.slice(0, cols), ...d3.range(1, rows).map(j => P[j * cols + cols - 1]), ...P.slice((rows - 1) * cols).reverse().slice(1), ...d3.range(rows - 2, 0, -1).map(j => P[j * cols])];
  const outline = d3.line<{x: number; y: number}>(p => p.x, p => p.y).curve(d3.curveCatmullRomClosed.alpha(0.5))(ring)!;
  // each character rides the particle grid: its rest place, in grid units, read back through the bent grid
  const at = (gu: number, gv: number) => {
    const i = Math.max(0, Math.min(cols - 2, Math.floor(gu))), j = Math.max(0, Math.min(rows - 2, Math.floor(gv))), u = gu - i, v = gv - j;
    const p = (a: number, b: number) => P[b * cols + a];
    const x = mix(mix(p(i, j).x, p(i + 1, j).x, u), mix(p(i, j + 1).x, p(i + 1, j + 1).x, u), v);
    const y = mix(mix(p(i, j).y, p(i + 1, j).y, u), mix(p(i, j + 1).y, p(i + 1, j + 1).y, u), v);
    const a = Math.atan2(mix(p(i + 1, j).y - p(i, j).y, p(i + 1, j + 1).y - p(i, j + 1).y, v), mix(p(i + 1, j).x - p(i, j).x, p(i + 1, j + 1).x - p(i, j + 1).x, v)) * 180 / Math.PI;
    return {x, y, a};
  };
  const chars = JOKE_L.slice(1).flatMap((l, li) => l.split('').map((t, c) => {
    const rx = rest.x0 - rest.r + 22 + (c + 0.5) * 16.8, ry = rest.y0 + 6 + li * 40;
    return t === ' ' ? null : {t, ...at((rx - rest.x0) / rest.dx, (ry - rest.y0) / rest.dy)};
  })).filter(Boolean) as {t: string; x: number; y: number; a: number}[];
  const slabOn = S.on('end');
  const ledge = (x: number, w: number) => <g>
    <rect x={x} y={JEL.slotY} width={w} height={JEL.slotD} fill={R.code} stroke={C.violet} strokeWidth={4} />
    {[0, 1, 2].map(i => <line key={i} x1={x + 10} y1={JEL.slotY + 30 + i * 34} x2={x + w - 10} y2={JEL.slotY + 30 + i * 34} stroke={rgba(C.violet, 0.35)} strokeWidth={6} strokeLinecap="round" />)}
  </g>;
  return <>
    <Studio lx={50} ly={10} dim={0.1} />
    <div style={{position: 'absolute', left: 380, top: 140, width: 1160, height: 840, borderRadius: 18, background: rgba(R.code, 0.92), border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`}} />
    <div style={{position: 'absolute', left: 420, top: 170, fontFamily: MONO, fontSize: 34, whiteSpace: 'pre', color: R.ident}}>{paintRust(JOKE_L[0])}</div>
    <Sv>
      {ledge(380, JEL.x - 380)}{ledge(JEL.x + JEL.w, 1540 - JEL.x - JEL.w)}
      <Tx x={JEL.x + JEL.w / 2} y={JEL.slotY + JEL.slotD / 2 + 12} s={28} c={rgba(C.violet, 0.8)} w={700} o={1 - (slabOn ? S.lin('end', 10) : 0)}>where …</Tx>
      <line x1={380} y1={JEL.floor} x2={1540} y2={JEL.floor} stroke={rgba(C.violet, 0.45)} strokeWidth={4} />
      {slabOn ? <g opacity={S.lin('end', 10)}>
        <path d={outline} fill="#efe2cf" stroke="#b79f80" strokeWidth={rest.r * 2} strokeLinejoin="round" />
        <path d={outline} fill="#efe2cf" />
        {chars.map((ch, j) => <text key={j} x={0} y={0} transform={`translate(${ch.x},${ch.y}) rotate(${ch.a})`} fontFamily={MONO} fontSize={28} fontWeight={600} fill="#2a2420" textAnchor="middle">{ch.t}</text>)}
      </g> : null}
    </Sv>
    {S.on('no') ? <div style={{position: 'absolute', left: 1580, top: 200, width: 300, opacity: S.lin('no', 12)}}>
      <svg width={300} height={140} style={{position: 'absolute', left: 0, top: 0}}><OnAir x={150} y={60} w={240} lit={S.on('do') ? 0.35 : 1} glow={0} /></svg>
      <div style={{position: 'absolute', top: 130, width: 300, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>{S.on('do') ? 'but we do want to unlock' : 'locked once, for good: sound'}</div></div> : null}
    {S.on('english') ? <div style={{position: 'absolute', left: 1580, top: 420, width: 300, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, opacity: S.lin('english', 12)}}>
      You can say it in English.{S.on('cant') ? <div style={{marginTop: 12, opacity: S.lin('cant', 12)}}>You can't say it in Rust.</div> : null}</div> : null}
    <Illus x={1580} y={140} t="not real Rust" at="end" />
  </>;
};

// ------------------------------------------------------------------ S0305 a notice on the door (cornerPin)
const NOTICE = ['/// Safety:', 'The &mut T from', 'lock() must be', 'gone!', '(And no cheating', 'by keeping', 'reference to', 'fields of that T', 'around!)'];
export const S0305: React.FC = () => {
  const S = useS();
  // the door in perspective: frame corners, and a leaf hinged on the left that narrows as it opens
  const FX = 1290, FY = 200, FW = 420, FH = 780;
  const fTL = [1300, 240], fTR = [1680, 300], fBR = [1680, 900], fBL = [1300, 960];
  const yAt = (a: number[], b: number[], x: number) => a[1] + (x - a[0]) * (b[1] - a[1]) / (b[0] - a[0]);
  const t0 = S.at('breaks');
  const steps = [0, 26, 52, 78, 104].map(d => t0 + d);
  const stepOn = (i: number) => S.f >= steps[i];
  const opened = 0.8 * seg(S.f, steps[0], steps[0] + 12) - 0.3 * seg(S.f, steps[0] + 18, steps[0] + 26) + 0.3 * seg(S.f, steps[2], steps[2] + 10) - 0.15 * seg(S.f, steps[2] + 22, steps[2] + 30);
  const xr = mix(fTR[0], fTL[0] + 90, opened);
  const leaf = {TL: fTL, TR: [xr, yAt(fTL, fTR, xr)], BR: [xr, yAt(fBL, fBR, xr)], BL: fBL};
  const bil = (u: number, v: number) => { const top = [mix(leaf.TL[0], leaf.TR[0], u), mix(leaf.TL[1], leaf.TR[1], u)], bot = [mix(leaf.BL[0], leaf.BR[0], u), mix(leaf.BL[1], leaf.BR[1], u)]; return [mix(top[0], bot[0], v), mix(top[1], bot[1], v)]; };
  const uv = (p: number[]) => [(p[0] - FX) / FW, (p[1] - FY) / FH] as [number, number];
  const pin = S.ease('note', 30, 40);
  const flat = {TL: [FX + 20, FY + 120], TR: [FX + FW - 20, FY + 120], BR: [FX + FW - 20, FY + 640], BL: [FX + 20, FY + 640]};
  const onLeaf = {TL: bil(0.1, 0.1), TR: bil(0.9, 0.1), BR: bil(0.9, 0.68), BL: bil(0.1, 0.68)};
  const corner = (k: 'TL' | 'TR' | 'BR' | 'BL') => uv([mix(flat[k][0], onLeaf[k][0], pin), mix(flat[k][1], onLeaf[k][1], pin)]);
  const lit = !stepOn(0) ? 0 : !stepOn(1) ? 1 : !stepOn(2) ? 0 : 1;
  const aX = stepOn(0) ? mix(1180, 1560, seg(S.f, steps[0] + 4, steps[0] + 22)) : 1180;
  const bX = stepOn(2) ? mix(1180, 1630, seg(S.f, steps[2] + 4, steps[2] + 24)) : 1180;
  const two = stepOn(4);
  return <>
    <Studio lx={70} ly={20} />
    <RustCard code={code.UNLOCK_UNSAFE} x={90} y={130} s={26} at="unsafefn" type="note" typeDur={60} hl={[{line: 2, at: 'unsafefn', from: 4, to: 10, color: C.red}]} />
    <RustCard code={code.MISUSE} x={90} y={420} s={26} at="wont" hl={steps.map((f, i) => ({line: i, at: f, out: i < 4 ? steps[i + 1] : undefined, color: i === 1 ? C.red : C.gold}))} />
    {S.on('wont') ? <div style={{position: 'absolute', left: 90, top: 690, width: 1140, height: 110, borderRadius: 14, border: `3px dashed ${C.line}`, background: rgba(C.panel, 0.6), opacity: S.lin('wont', 12)}}>
      <div style={{position: 'absolute', left: 24, top: 12, fontFamily: MONO, fontSize: 26, color: C.dim}}>$ cargo build</div>
      <div style={{position: 'absolute', left: 24, top: 56, fontFamily: FONT, fontSize: 28, fontStyle: 'italic', color: C.dim}}>compiler output: none</div></div> : null}
    {S.on('compiles') ? <div style={{position: 'absolute', left: 90, top: 830, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text, opacity: S.lin('compiles', 12)}}>compiles; running it is undefined behaviour</div> : null}
    <Sv>
      <OnAir x={1490} y={170} w={250} lit={lit} glow={0.3} />
      <polygon points={[fTL, fTR, fBR, fBL].map(p => p.join(',')).join(' ')} fill="#0c0d10" stroke={ST.doorD} strokeWidth={22} strokeLinejoin="round" />
      {/* inside, seen past the open leaf */}
      {stepOn(0) ? <rect x={1520} y={760} width={90} height={60} rx={8} fill={C.gold} opacity={0.9} /> : null}
      {stepOn(0) ? <Tx x={1565} y={800} s={26} f={MONO} c={C.bg} w={800}>Vec</Tx> : null}
      {stepOn(0) ? <Figure x={aX} y={950} s={0.62} c={TH.A} arm={two || stepOn(0) ? [1540, 780] : undefined} o={1} /> : null}
      {stepOn(2) ? <Figure x={bX} y={950} s={0.62} c={TH.B} arm={two ? [1600, 780] : undefined} /> : null}
      <polygon points={[leaf.TL, leaf.TR, leaf.BR, leaf.BL].map(p => p.join(',')).join(' ')} fill={ST.door} stroke={rgba('#000', 0.5)} strokeWidth={3} />
      {stepOn(0) ? <Tx x={aX} y={700} s={28} f={MONO} c={TH.A} w={800}>a</Tx> : null}
      {stepOn(2) ? <Tx x={bX} y={700} s={28} f={MONO} c={TH.B} w={800}>b</Tx> : null}
    </Sv>
    {S.on('note') ? <Fx x={FX} y={FY} w={FW} h={FH} effects={[cornerPin({topLeft: corner('TL'), topRight: corner('TR'), bottomRight: corner('BR'), bottomLeft: corner('BL')})]} style={{opacity: 1}}>
      <div style={{position: 'absolute', inset: 0, background: '#f1e8d4', border: '10px solid #c9b48a', boxSizing: 'border-box', padding: '40px 24px', fontFamily: MONO, color: '#3a2f22'}}>
        <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 900, letterSpacing: 4, textAlign: 'center', marginBottom: 20, color: '#8a3a2a'}}>NOTICE</div>
        {NOTICE.map((l, i) => <div key={i} style={{fontSize: 40, lineHeight: 1.3, fontWeight: 700}}>{l}</div>)}
      </div>
    </Fx> : null}
    {pin >= 1 ? <Sv>{(['TL', 'TR', 'BR', 'BL'] as const).map(k => <circle key={k} cx={onLeaf[k][0]} cy={onLeaf[k][1]} r={9} fill={C.red} stroke="#000" strokeWidth={2} />)}</Sv> : null}
    {two ? <div style={{position: 'absolute', left: 1300, top: 968, width: 400, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.lin(steps[4], 12)}}>two hands on one Vec</div> : null}
  </>;
};
