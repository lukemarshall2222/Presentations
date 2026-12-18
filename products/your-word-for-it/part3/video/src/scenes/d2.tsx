// S0302 "Behind a pointer": the Rapier balloon. The text is a balloon in a clear box; a string runs out of the box to
// the bolt ticket (its first appearance): where / how long. On "however long the text" the balloon swells (setVolumeFactor)
// and presses on the box, while the ticket stays the same size. The physics is only the look; the sizes are the program's.
import React, {useLayoutEffect, useMemo} from 'react';
import RAPIER from '@dimforge/rapier3d-compat';
import {C, FONT, H, useS, rgba, interpolate, CL} from '../kit';
import {TerminalCard} from '../rustkit';
import {Illus, Lab, Badge} from '../motifs';
import {Stage3D, project, useBaked, THREE, V3} from '../gallery';
import {BRASS, BRASS_D, STRC, mono, lerp, smooth, BoltTicket} from '../world';
import {SIZES_LEN, SIZES} from '../code';

const CV = {x: 960, y: 190, w: 900, h: 560};
const CAM = {p: [0.5, 3.1, 7.6] as V3, look: [0, 1.45, 0] as V3, fov: 38};
const HX = 2, HY = 3.2, HZ = 1.5;                       // the clear box: x ±2, y 0..3.2, z ±1.5
const R0 = 0.82, SUB = 4, WARM = 50;
const HOLE: V3 = [-HX, 0.35, 0];
type Bake = {pos: Float32Array[]; idx: Uint32Array; knot: number; from: number};

/** The balloon's skin, from one baked frame. */
const Skin: React.FC<{v: Float32Array; i: Uint32Array}> = ({v, i}) => {
  const g = useMemo(() => new THREE.BufferGeometry(), []);
  useLayoutEffect(() => { g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setIndex(new THREE.BufferAttribute(i, 1)); g.computeVertexNormals(); g.computeBoundingSphere(); }, [v, i]);
  return <mesh geometry={g} frustumCulled={false}><meshStandardMaterial color={STRC} emissive={STRC} emissiveIntensity={0.12} roughness={0.32} metalness={0} side={THREE.DoubleSide} /></mesh>;
};
const Box3: React.FC = () => {
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2 * HX, HY, 2 * HZ)), []);
  return (
    <group position={[0, HY / 2, 0]}>
      <mesh><boxGeometry args={[2 * HX, HY, 2 * HZ]} /><meshStandardMaterial color="#bfe3ff" transparent opacity={0.1} roughness={0.1} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      <lineSegments geometry={edges}><lineBasicMaterial color="#d8e8f4" transparent opacity={0.75} /></lineSegments>
    </group>
  );
};

export const S0302: React.FC = () => {
  const S = useS();
  const from = S.at('however', -60);
  // volume factor over the frames after "however": 12 -> 15 bytes, then much larger
  const vf = (k: number) => { const h = k + from - S.at('however'); return h < 0 ? 1 : h < 24 ? lerp(1, 1.25, smooth(h / 24)) : h < 34 ? 1.25 : lerp(1.25, 8.5, smooth((h - 34) / 60)); };
  const n = Math.max(1, S.dur - from + 2);
  const B = useBaked<Bake>(async () => {
    const t0 = performance.now();
    await RAPIER.init();
    const w = new RAPIER.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUB;
    const wall = (x: number, y: number, z: number, hx: number, hy: number, hz: number) => w.createCollider(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z).setFriction(0.3));
    wall(0, -0.05, 0, HX + 0.1, 0.05, HZ + 0.1); wall(0, HY + 0.05, 0, HX + 0.1, 0.05, HZ + 0.1);
    wall(-HX - 0.05, HY / 2, 0, 0.05, HY / 2, HZ); wall(HX + 0.05, HY / 2, 0, 0.05, HY / 2, HZ);
    wall(0, HY / 2, -HZ - 0.05, HX, HY / 2, 0.05); wall(0, HY / 2, HZ + 0.05, HX, HY / 2, 0.05);
    const ball = w.createSoftBody(RAPIER.SoftBodyDesc.sphere({x: 0.15, y: R0 + 0.05, z: 0}, R0, 3).setGravityScale(0.35).setLinearDamping(0.6).setVolumeFactor(1));
    const P0 = ball.particlePositions(); let knot = 0;
    for (let i = 0; i < P0.length / 3; i++) if (P0[i * 3 + 1] < P0[knot * 3 + 1]) knot = i;
    for (let k = 0; k < WARM; k++) for (let j = 0; j < SUB; j++) w.step();
    const pos: Float32Array[] = [];
    for (let k = 0; k < n; k++) { ball.setVolumeFactor(vf(k)); pos.push(ball.particlePositions().slice()); for (let j = 0; j < SUB; j++) w.step(); }
    const idx = ball.boundary().slice();
    w.free();
    console.log(`S0302 balloon baked: ${n} frames in ${Math.round(performance.now() - t0)} ms`);
    return {pos, idx, knot, from};
  }, `S0302:${from}:${n}`);
  const k = B ? Math.max(0, Math.min(B.pos.length - 1, S.f - B.from)) : 0;
  const v = B?.pos[k];
  const knot: V3 = v ? [v[B!.knot * 3], v[B!.knot * 3 + 1], v[B!.knot * 3 + 2]] : [0, 0, 0];
  let top: V3 = [0, 0, 0];
  if (v) { let ty = -1; for (let i = 0; i < v.length / 3; i++) if (v[i * 3 + 1] > ty) { ty = v[i * 3 + 1]; top = [v[i * 3], ty, v[i * 3 + 2]]; } }
  const pj = (p: V3) => { const [x, y] = project(p, CAM.p, CAM.look, CAM.fov, CV.w, CV.h); return [CV.x + x, CV.y + y]; };
  const [kx, ky] = pj(knot), [hx, hy] = pj(HOLE), [bx, by] = pj([0, HY + 0.15, 0]);
  // the ticket
  const TX = 100, TY = 330, TW = 380, TH = 140;
  const tIn = S.on('two') ? S.sp('two', 0, {damping: 13}) : 0;
  const str = S.on('two', 10) ? smooth(S.lin('two', 18, 10)) : 0;
  const h = S.f - S.at('however');
  const howLong = !S.on('len') ? undefined : h < 12 ? '12' : h < 40 ? '15' : 'any';
  const text = h < 12 ? '"Hello there!"' : h < 40 ? '"How\'s it going?"' : 'longer still…';
  const bytes = h < 12 ? '12 bytes' : h < 40 ? '15 bytes' : 'any length';
  const show = S.ease('slice', 16);
  const pulse = S.on('behind') ? 0.5 + 0.5 * Math.sin((S.f - S.at('behind')) * 0.3) * Math.exp(-(S.f - S.at('behind')) * 0.03) : 0;
  const glowA = S.on('addr') && !S.on('len') ? S.ease('addr', 8) : 0, glowL = (S.on('len') && !S.on('sixteen')) || (S.on('extra') && !S.on('box')) ? 1 : 0;
  const ex = (S.on('box') ? S.sp('box', 0, {damping: 13}) : 0);
  const sizeLines = SIZES.split('\n');
  const lines = [{t: SIZES_LEN, at: 'sixteen', d: 4}, {t: sizeLines[0], at: 'sixteen', d: 10}, {t: sizeLines[1], at: 'twice', d: 0}, {t: sizeLines[2], at: 'twice', d: 8}, {t: sizeLines[3], at: 'box', d: 6}, {t: sizeLines[4], at: 'box', d: 12}];
  return (<>
    <H at="slice" color={C.teal}>Behind a pointer</H>
    <div style={{position: 'absolute', left: 100, top: 200, opacity: show * (1 - S.lin('rule', 10))}}><Badge t="&str" color={C.teal} s={30} /><span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, marginLeft: 16}}>a string slice</span></div>
    <Lab x={100} y={204} s={28} c={C.gold} o={S.ease('rule', 12)}>The rule: an unsized value lives behind a pointer</Lab>
    {/* the clear box and the balloon */}
    <div style={{position: 'absolute', left: CV.x, top: CV.y, width: CV.w, height: CV.h, opacity: show}}>
      {B && v ? <Stage3D w={CV.w} h={CV.h} p={CAM.p} look={CAM.look} fov={CAM.fov}>
        <hemisphereLight args={['#eef3ff', '#2a2420', 0.9]} />
        <directionalLight position={[4, 8, 6]} intensity={2.2} />
        <ambientLight intensity={0.25} />
        <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2 * HX + 0.4, 2 * HZ + 0.4]} /><meshStandardMaterial color="#3a2f22" roughness={0.8} /></mesh>
        <Skin v={v} i={B.idx} />
        <Box3 />
      </Stage3D> : null}
    </div>
    {/* the string: from the balloon, out through the box wall, to the ticket */}
    {B && str > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: show}}>
      <path d={`M${TX + TW},${TY + TH / 2} Q${(TX + TW + hx) / 2},${Math.max(TY + TH / 2, hy) + 70} ${lerp(TX + TW, hx, str)},${lerp(TY + TH / 2, hy, str)}`} fill="none" stroke={pulse > 0 ? C.teal : '#e9dfc6'} strokeWidth={3 + 3 * pulse} />
      {str >= 1 ? <path d={`M${hx},${hy} Q${(hx + kx) / 2},${Math.max(hy, ky) + 30} ${kx},${ky}`} fill="none" stroke={pulse > 0 ? C.teal : '#e9dfc6'} strokeWidth={3 + 3 * pulse} /> : null}
      <circle cx={hx} cy={hy} r={6} fill={BRASS} stroke={BRASS_D} strokeWidth={2} />
    </svg> : null}
    {B ? <Lab x={bx - 200} y={by - 78} w={400} center s={26} mono c={C.gold} o={show}>{text}</Lab> : null}
    {B ? <Lab x={bx - 200} y={by - 44} w={400} center s={24} c={C.dim} o={show}>{bytes}</Lab> : null}
    {/* the ticket: where / how long, always the same size */}
    {tIn > 0 ? <BoltTicket x={TX} y={TY - (1 - tIn) * 60} w={TW} h={TH} o={Math.min(1, tIn * 2)} vals={[S.on('addr') ? 'address' : undefined, howLong]} sizes={S.on('sixteen') ? S.ease('sixteen', 12) : 0} /> : null}
    {glowA + glowL > 0 ? <div style={{position: 'absolute', left: TX + (glowL ? TW / 2 : 0) - 4, top: TY - 4, width: TW / 2 + 8, height: TH + 8, borderRadius: 12, border: `4px solid ${glowL ? C.gold : C.teal}`}} /> : null}
    <Lab x={TX + TW + 24} y={TY + TH + 16} s={28} c={C.text} o={S.ease('sixteen', 12, 10)}>= 16 bytes</Lab>
    {/* two more tickets of the same size */}
    {ex > 0 ? [{x: 760, t: 'Box<str>'}, {x: 1200, t: 'Rc<str>'}].map((q, i) => <React.Fragment key={i}>
      <BoltTicket x={q.x} y={830 + (1 - ex) * 50} w={TW} h={TH} o={Math.min(1, ex * 2)} pin={false} />
      <Lab x={q.x} y={790} s={24} mono c={C.teal} o={Math.min(1, ex * 2)}>{q.t}: 16 bytes</Lab>
    </React.Fragment>) : null}
    {S.on('sixteen') ? <TerminalCard x={100} y={590} s={22} at="sixteen" rows={7} lines={lines} /> : null}
    <Illus x={100} y={548} t="for example; on a 64-bit machine" o={S.ease('sixteen', 10)} />
  </>);
};
