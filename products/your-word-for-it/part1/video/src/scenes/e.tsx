// "Unsafe functions, wrapped", second half: cut it yourself (Rapier cloth), split at seven (P02 wall), ten thousand items (lightning).
import React, {useLayoutEffect, useMemo} from 'react';
import R from '@dimforge/rapier3d-compat';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim} from '../motifs';
import {SPLIT_UNSAFE, SPLIT_SIG, SPLIT_7, PANIC_7, PANIC_OVF, ARB_SLICE, ARB_OUT, SEGV} from '../code';
import {AMBER, AMBER_L, STEEL, mix, lerp, cl01, smooth, mono, dk} from '../world';
import {Stage3D, useBaked, fontsReady, labelTexture, project, THREE, V3} from '../gallery';
import {rapier} from './b';

const SUB = 4;
/** fontsReady now waits for both the kit's faces (Figtree and JetBrains Mono). */
const monoReady = fontsReady;

// ================================================================== S0404 Cut it yourself (Rapier cloth)
const CLO = {nx: 30, ny: 18, w: 4.8, top: 1.5, gap: 0.16, drop: 11, damp: 2.5};
const cd = CLO.w / (CLO.nx - 1), CX0 = -CLO.w / 2, CHH = cd * (CLO.ny - 1);
type Topo = {i: Uint32Array; uv: Float32Array};
type ClothBake = {pre: Float32Array; frames: Float32Array[][]; topo: Topo[]; cutK: number; tex: THREE.CanvasTexture; corner: number[][]};
/** k = 0 is 20 frames before {mid}; the cut lands at k = 30 (as the blade reaches the hem); the second pin catches at k = catchK. */
const bakeCloth = async (catchK: number, N: number): Promise<ClothBake> => {
  await rapier(); await monoReady();
  const tex = labelTexture((g, W, Hh) => {
    g.fillStyle = '#e9e1cb'; g.fillRect(0, 0, W, Hh);
    g.strokeStyle = 'rgba(120,100,60,0.10)'; g.lineWidth = 2;
    for (let y = 6; y < Hh; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.setLineDash([18, 14]); g.strokeStyle = '#bba97f'; g.lineWidth = 5;
    for (let k = 1; k < 6; k++) { const x = (k * W) / 6; g.beginPath(); g.moveTo(x, 30); g.lineTo(x, Hh - 30); g.stroke(); }
    g.setLineDash([]); g.fillStyle = '#2c2722'; g.font = `700 230px "${MONO.replace(/["']/g, '')}"`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let k = 0; k < 6; k++) g.fillText(String(k + 1), ((k + 0.5) * W) / 6, Hh * 0.5);
  }, 1368, 800);
  const w = new R.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUB;
  const body = w.createSoftBody(R.SoftBodyDesc.cloth({x: CX0, y: CLO.top, z: 0}, {x: cd, y: 0, z: 0}, {x: 0, y: -cd, z: 0}, CLO.nx, CLO.ny).setCanSleep(false).setLinearDamping(CLO.damp));
  const P0 = body.particlePositions(), r0 = body.particleRestPosition(0), offY = P0[1] - r0.y;
  const isTop = (P: Float32Array, i: number) => P[i * 3 + 1] > CLO.top - 1e-3;
  for (let i = 0; i < body.numParticles(); i++) if (isTop(P0, i)) body.setParticlePinned(i, true);
  const step = () => { for (let i = 0; i < SUB; i++) w.step(); };
  const all = () => { const o: R.SoftBody[] = []; w.forEachSoftBody((s) => { o.push(s); }); return o; };
  const topoOf = (b: R.SoftBody): Topo => {
    const n = b.numParticles(), uv = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { const r = b.particleRestPosition(i); uv[i * 2] = (r.x - CX0) / CLO.w; uv[i * 2 + 1] = (r.y + offY - (CLO.top - CHH)) / CHH; }
    return {i: b.boundary().slice(), uv};
  };
  for (let k = 0; k < 45; k++) step();
  const topo: Topo[] = [topoOf(body)];
  const pre = body.particlePositions().slice();
  let left: R.SoftBody | null = null, right: R.SoftBody | null = null;
  const rTop: number[] = [], lTop: number[] = [];
  const home: Record<string, {x: number; y: number}> = {}, from: Record<string, {x: number; y: number; z: number}> = {};
  const frames: Float32Array[][] = [], corner: number[][] = [];
  const CUT = 30;
  for (let k = 0; k < N; k++) {
    if (k === CUT) {
      // free the two top particles beside the blade, or the cut leaves them joined
      const P = body.particlePositions();
      for (let i = 0; i < body.numParticles(); i++) if (isTop(P, i) && Math.abs(P[i * 3]) < cd) body.setParticlePinned(i, false);
      w.cutSoftBody(body, [{x: 0, y: CLO.top + 3, z: -3}, {x: 0, y: CLO.top + 3, z: 3}, {x: 0, y: CLO.top - CHH - 3, z: 0}])?.free();
      for (const b of all()) { const Q = b.particlePositions(); let m = 0; for (let i = 0; i < Q.length; i += 3) m += Q[i]; if (m > 0) right = b; else left = b; }
      let Q = right!.particlePositions();
      for (let i = 0; i < right!.numParticles(); i++) if (isTop(Q, i)) { rTop.push(i); home['R' + i] = {x: Q[i * 3], y: CLO.top}; }
      rTop.sort((a, b) => Q[a * 3] - Q[b * 3]);
      rTop.forEach((i, n) => right!.setParticlePinned(i, n >= CLO.drop));   // the cut edge sags
      Q = left!.particlePositions();
      for (let i = 0; i < left!.numParticles(); i++) if (isTop(Q, i)) { lTop.push(i); home['L' + i] = {x: Q[i * 3], y: CLO.top}; left!.setParticlePinned(i, true); }
      topo.push(topoOf(left!), topoOf(right!));
    }
    if (k >= catchK && left && right) {
      const t = k - catchK;
      if (t === 0) { for (const i of rTop) { right.setParticlePinned(i, true); from['R' + i] = right.particlePosition(i); } for (const i of lTop) from['L' + i] = left.particlePosition(i); }
      const tgt = (s: R.SoftBody, i: number, key: string, d: number, dur: number, dx: number) => {
        const e = smooth((t - d) / dur), h = home[key], f = from[key];
        s.setParticleKinematicTarget(i, {x: f.x + (h.x + dx - f.x) * e, y: f.y + (h.y - f.y) * e, z: f.z * (1 - e)});
      };
      if (t <= 40) { rTop.forEach((i, n) => tgt(right!, i, 'R' + i, n < CLO.drop ? 0 : 8, n < CLO.drop ? 14 : 22, CLO.gap)); for (const i of lTop) tgt(left, i, 'L' + i, 8, 22, -CLO.gap); }
    }
    step();
    frames.push(left && right ? [left.particlePositions().slice(), right.particlePositions().slice()] : [body.particlePositions().slice()]);
    const c = right ? right.particlePosition(rTop[0]) : {x: 0.08, y: CLO.top, z: 0};
    corner.push([c.x, c.y, c.z]);
  }
  w.free();
  return {pre, frames, topo, cutK: CUT, tex, corner};
};
const ClothMesh: React.FC<{v: Float32Array; t: Topo; tex: THREE.Texture}> = ({v, t, tex}) => {
  const g = useMemo(() => new THREE.BufferGeometry(), []);
  useLayoutEffect(() => {
    g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.BufferAttribute(t.uv, 2));
    g.setIndex(new THREE.BufferAttribute(t.i, 1)); g.computeVertexNormals(); g.computeBoundingSphere();
  }, [v, t]);
  return <mesh geometry={g} frustumCulled={false} castShadow receiveShadow><meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.85} /></mesh>;
};
/** A brass pin seen from the front: a round head on a short shaft along z. */
const Pin: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={s}>
    <mesh position={[0, 0, 0.22]}><sphereGeometry args={[0.085, 24, 16]} /><meshStandardMaterial color="#d9ad4f" metalness={0.7} roughness={0.3} /></mesh>
    <mesh position={[0, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.018, 0.018, 0.3, 10]} /><meshStandardMaterial color="#b88a35" metalness={0.7} roughness={0.35} /></mesh>
  </group>
);
const CV4 = {x: 1030, y: 196, w: 830, h: 660};
const CAM4 = {p: [0.3, 0.35, 6.6] as V3, look: [0.05, 0.05, 0] as V3, fov: 40};
export const S0404: React.FC = () => {
  const S = useS();
  const k0 = S.at('mid', -20), catchK = Math.round(S.at('further') - k0), N = Math.max(catchK + 60, Math.round(S.dur - k0) + 2);
  const B = useBaked(`S0404-cloth-${catchK}-${N}`, () => bakeCloth(catchK, N));
  const k = Math.round(S.f - k0);
  const fr = B ? (k < 0 ? [B.pre] : B.frames[Math.min(k, B.frames.length - 1)]) : null;
  const tps = B ? (fr!.length === 1 ? [B.topo[0]] : [B.topo[1], B.topo[2]]) : [];
  // the blade: poised on {one}, drawn down on {mid}
  const bladeIn = S.ease('one', 14), bladeY = lerp(CLO.top + 0.75, CLO.top - CHH - 0.7, S.ease('mid', 12, 0)), bladeO = bladeIn * (1 - S.lin('mid', 10, 14));
  const slit = S.on('mid') && k < (B?.cutK ?? 30) ? cl01((CLO.top + 0.1 - bladeY) / (CHH + 0.1)) : 0;
  const ptrIn = S.ease('ptr', 14), addIn = S.ease('further', 14);
  const cc = B ? B.corner[Math.max(0, Math.min(k, B.corner.length - 1))] : [0.08, CLO.top, 0];
  const pinLeft: V3 = [CX0 - CLO.gap * S.ease('further', 22, 8) + 0.02, CLO.top - 0.03, 0.02];
  const pinRight: V3 = [cc[0], cc[1] - 0.03, cc[2] + 0.02];
  const pj = (pt: V3) => project(pt, CAM4.p, CAM4.look, CAM4.fov, CV4.w, CV4.h);
  const [lpx, lpy] = pj([pinLeft[0], pinLeft[1] + 0.12, 0.3]), [rpx, rpy] = pj([CLO.gap + 0.1, CLO.top + 0.12, 0.3]);
  const [ax, ay] = pj([-CLO.w / 4 - CLO.gap, CLO.top - CHH - 0.25, 0]), [bx, by] = pj([CLO.w / 4 + CLO.gap, CLO.top - CHH - 0.25, 0]);
  const ab = S.ease('frp', 14);
  return (<>
    <H at="so" color={C.gold}>Cut it yourself</H>
    <RustCard code={SPLIT_UNSAFE} x={100} y={196} s={22} at="so" border={C.violet} hl={[
      {line: 6, at: 'len', color: C.blue, out: 'ptr'}, {line: 7, at: 'ptr', color: C.gold, from: 14, to: 33, out: 'check'}, {line: 9, at: 'check', color: C.blue, out: 'block'},
      {line: 11, at: 'block', color: C.violet, from: 4, to: 12}, {line: 16, at: 'block', color: C.violet, from: 4, to: 5},
      {line: 13, at: 'one', color: C.gold, from: 12, to: 47, out: 'further'}, {line: 13, at: 'mid', color: C.blue, from: 43, to: 46},
      {line: 14, at: 'further', color: C.teal, from: 38, to: 50, out: 'frp'},
      {line: 13, at: 'frp', color: C.gold, from: 12, to: 37}, {line: 14, at: 'frp', color: C.gold, from: 12, to: 37}, {line: 14, at: 'add', color: C.red, from: 42, to: 45}]} />
    {B ? <Stage3D x={CV4.x} y={CV4.y} w={CV4.w} h={CV4.h} p={CAM4.p} look={CAM4.look} fov={CAM4.fov}>
      {/* the rod the slice hangs from */}
      <mesh position={[0, CLO.top + 0.07, -0.08]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.05, 0.05, CLO.w + 1.1, 20]} /><meshStandardMaterial color="#8c96a5" metalness={0.6} roughness={0.35} /></mesh>
      {fr!.map((v, i) => <ClothMesh key={i + '-' + fr!.length} v={v} t={tps[i]} tex={B.tex} />)}
      {slit > 0 ? <mesh position={[0, CLO.top - (CHH * slit) / 2, 0.02]}><planeGeometry args={[0.03, CHH * slit]} /><meshBasicMaterial color="#3a2f24" toneMapped={false} /></mesh> : null}
      {bladeO > 0 ? <group position={[0, bladeY, 0.12]}>
        <mesh><boxGeometry args={[0.16, 1.1, 0.02]} /><meshStandardMaterial color="#e3e8ef" metalness={0.5} roughness={0.25} transparent opacity={bladeO} /></mesh>
        <mesh position={[0, -0.5, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.113, 0.113, 0.02]} /><meshStandardMaterial color="#e3e8ef" metalness={0.5} roughness={0.25} transparent opacity={bladeO} /></mesh>
        <mesh position={[0, 0.75, 0]}><boxGeometry args={[0.2, 0.4, 0.08]} /><meshStandardMaterial color="#3b3f47" roughness={0.6} transparent opacity={bladeO} /></mesh>
      </group> : null}
      {ptrIn > 0 ? <Pin p={[pinLeft[0], pinLeft[1], pinLeft[2] + (1 - ptrIn) * 0.9]} s={1.2} /> : null}
      {addIn > 0 ? <Pin p={[pinRight[0], pinRight[1], pinRight[2] + (1 - addIn) * 0.9]} s={1.2} /> : null}
    </Stage3D> : null}
    {ptrIn > 0 ? <Lab x={CV4.x + lpx - 20} y={CV4.y + lpy - 58} s={28} mono c={C.gold} o={ptrIn}>ptr</Lab> : null}
    {addIn > 0 ? <Lab x={CV4.x + rpx - 20} y={CV4.y + rpy - 58} s={28} mono c={C.teal} o={addIn}>ptr.add(mid)</Lab> : null}
    {ab > 0 ? <><Lab x={CV4.x + ax - 60} w={120} center y={CV4.y + ay} s={36} mono c={C.blue} o={ab}>a</Lab><Lab x={CV4.x + bx - 60} w={120} center y={CV4.y + by} s={36} mono c={C.teal} o={ab}>b</Lab></> : null}
    {S.on('add', 10) ? <Lab x={CV4.x + 20} w={CV4.w - 40} center y={CV4.y + CV4.h + 20} s={26} c={C.dim} o={S.ease('add', 12, 10)}>the cloth is for the look; the halves are the real output</Lab> : null}
  </>);
};

// ================================================================== S0405 Split at seven (P02 wall)
type RB = {p: V3; q: [number, number, number, number]};
const snap = (b: R.RigidBody): RB => { const p = b.translation(), q = b.rotation(); return {p: [p.x, p.y, p.z], q: [q.x, q.y, q.z, q.w]}; };
const BALL = {x0: -3.75, r: 0.33}, FACE = 3.5;
const TILE = (i: number) => -2.75 + i * 1.1;
type WallBake = {frames: RB[][]; tex: Record<string, THREE.CanvasTexture>};
let texCache: Promise<Record<string, THREE.CanvasTexture>> | null = null;
const wallTextures = () => (texCache ??= (async () => {
  await monoReady();
  const fam = MONO.replace(/["']/g, '');
  const tiles = labelTexture((g, W, Hh) => {
    g.clearRect(0, 0, W, Hh);
    for (let i = 0; i < 6; i++) { const x = i * (W / 6.6) * 1.1 + 4; g.fillStyle = '#2a2e36'; g.fillRect(x, 4, (W / 6.6) - 8, Hh - 8); g.strokeStyle = '#d4a64a'; g.lineWidth = 6; g.strokeRect(x + 3, 7, (W / 6.6) - 14, Hh - 14);
      g.fillStyle = '#ffd08a'; g.font = `700 ${Hh * 0.62}px "${fam}"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), x + (W / 6.6 - 8) / 2, Hh / 2 + 6); }
  }, 1320, 200);
  const stripes = labelTexture((g, W, Hh) => { g.fillStyle = '#1b1d22'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#d4a64a'; for (let x = -Hh; x < W + Hh; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 32, 0); g.lineTo(x + 32 - Hh, Hh); g.lineTo(x - Hh, Hh); g.closePath(); g.fill(); } }, 256, 256);
  const brick = labelTexture((g, W, Hh) => { g.fillStyle = '#8f949c'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#b8904f'; g.fillRect(0, Hh * 0.42, W, Hh * 0.16); g.strokeStyle = '#5c6068'; g.lineWidth = 6; g.strokeRect(3, 3, W - 6, Hh - 6); }, 256, 128);
  const ball = labelTexture((g, W, Hh) => { g.fillStyle = '#d9dde4'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#c8463d'; g.font = `700 ${Hh * 0.55}px "${fam}"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('7', W * 0.25, Hh / 2); g.fillText('7', W * 0.75, Hh / 2); }, 512, 256);
  const ground = labelTexture((g, W, Hh) => { const r = g.createLinearGradient(0, 0, W, 0); r.addColorStop(0, '#22252c'); r.addColorStop(0.56, '#262a31'); r.addColorStop(0.64, '#121418'); r.addColorStop(1, '#050608'); g.fillStyle = r; g.fillRect(0, 0, W, Hh); }, 512, 64);
  return {tiles, stripes, brick, ball, ground};
})());
const bakeWall = async (kind: 'wall' | 'course', N: number): Promise<WallBake> => {
  await rapier(); const tex = await wallTextures();
  const w = new R.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUB;
  w.createCollider(R.ColliderDesc.cuboid(40, 0.5, 40).setTranslation(0, -0.5, 0).setFriction(0.9));
  const blocks: R.RigidBody[] = [];
  if (kind === 'wall') for (let iy = 0; iy < 4; iy++) for (let iz = 0; iz < 2; iz++) {
    const b = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(FACE + 0.2, 0.2 + iy * 0.4, -0.5 + iz * 1.0));
    w.createCollider(R.ColliderDesc.cuboid(0.2, 0.2, 0.5).setDensity(40).setFriction(0.9), b); blocks.push(b);
  } else for (let iy = 0; iy < 2; iy++) for (let iz = 0; iz < 4; iz++) {
    const b = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(FACE + 0.075, 0.125 + iy * 0.25, -0.75 + iz * 0.5));
    w.createCollider(R.ColliderDesc.cuboid(0.075, 0.125, 0.25).setDensity(0.35).setFriction(0.5), b); blocks.push(b);
  }
  const v = kind === 'wall' ? 8.5 : 15;
  const ball = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(BALL.x0, BALL.r, 0).setCcdEnabled(true).setLinvel(v, 0, 0).setAngvel({x: 0, y: 0, z: -v / BALL.r}));
  w.createCollider(R.ColliderDesc.ball(BALL.r).setDensity(kind === 'wall' ? 3 : 8).setFriction(0.9).setRestitution(0.05), ball);
  const frames: RB[][] = [];
  for (let k = 0; k < N; k++) { frames.push([...blocks.map(snap), snap(ball)]); for (let i = 0; i < SUB; i++) w.step(); }
  w.free();
  return {frames, tex};
};
const rollQ = (x: number): [number, number, number, number] => { const a = -(x - BALL.x0) / BALL.r; return [0, 0, Math.sin(a / 2), Math.cos(a / 2)]; };
// seen from the front right, so the track runs down the frame's diagonal: x 760–1840, y 300–800
const CV5 = {x: 720, y: 236, w: 1160, h: 640};
const LOOK5: V3 = [1.55, 0.15, 0.1], AZ5 = (36 * Math.PI) / 180, EL5 = (28 * Math.PI) / 180, D5 = 8.0;
const CAM5 = {p: [LOOK5[0] + D5 * Math.sin(AZ5) * Math.cos(EL5), LOOK5[1] + D5 * Math.sin(EL5), LOOK5[2] + D5 * Math.cos(AZ5) * Math.cos(EL5)] as V3, look: LOOK5, fov: 31};
const MASK5 = 'radial-gradient(ellipse 62% 64% at 50% 50%, #000 76%, transparent 100%)';
// after the course bursts, the ball (bake B's, which flies on at full speed) is eased to rest here, past the end
const HIT_X = 3.3, REST_X = 4.7, ROLL_T = 30;
export const S0405: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const NA = 90, NB = 150;
  const A = useBaked(`S0405-wall-${NA}`, () => bakeWall('wall', NA));
  const Bk = useBaked(`S0405-course-${NB}`, () => bakeWall('course', NB));
  const hitK = useMemo(() => { if (!Bk) return NB; const k = Bk.frames.findIndex(fr => fr[8].p[0] >= HIT_X); return k < 0 ? NB : k; }, [Bk]);
  const stage = S.ease('test', 20);
  // --- where everything is, frame by frame
  const fA = (k: number) => A!.frames[Math.max(0, Math.min(NA - 1, Math.round(k)))];
  const fB = (k: number) => Bk!.frames[Math.max(0, Math.min(NB - 1, Math.round(k)))];
  let wallBlocks: RB[] = [], course: RB[] = [], ball: RB = {p: [BALL.x0, BALL.r, 0], q: [0, 0, 0, 1]};
  let wallDrop = 0, courseUp = 0;
  if (A && Bk) {
    const aEnd = fA(NA - 1), aBall = (k: number) => fA(k)[8];
    wallBlocks = S.on('panic') ? fA(S.f - S.at('panic')).slice(0, 8) : fA(0).slice(0, 8);
    course = fB(0).slice(0, 8);
    if (S.on('panic')) ball = aBall(S.f - S.at('panic'));
    if (S.on('without')) {
      wallBlocks = aEnd.slice(0, 8); wallDrop = S.ease('without', 22); courseUp = S.ease('without', 22, 10);
      const u = S.ease('without', 24, 4), x = lerp(aEnd[8].p[0], BALL.x0, u); ball = {p: [x, BALL.r, 0], q: rollQ(x)};
    }
    if (S.on('sub')) ball = aBall(S.f - S.at('sub'));
    if (S.on('release')) { const from = aBall(S.at('release') - S.at('sub')); const u = S.ease('release', 14), x = lerp(from.p[0], BALL.x0, u); ball = {p: [x, BALL.r, 0], q: rollQ(x)}; }
    if (S.on('release', 16)) {
      const k = S.f - S.at('release', 16), fr = fB(k); course = fr.slice(0, 8); ball = fr[8];
      // through the course the ball loses most of its speed and rolls to a stop past the end (computed, not baked)
      if (k >= hitK) { const u = cl01((k - hitK) / ROLL_T), x = HIT_X + (REST_X - HIT_X) * (1 - (1 - u) ** 3); ball = {p: [x, BALL.r, 0], q: rollQ(x)}; }
    }
  }
  const pj = (pt: V3) => project(pt, CAM5.p, CAM5.look, CAM5.fov, CV5.w, CV5.h);
  const [rx, ry] = pj([REST_X, 0, 0.2]);
  const [wx, wy] = pj([FACE + 0.2, 1.75, 0]), [cx, cy] = pj([FACE + 0.1, 1.45, 0]), [bx, by] = pj([ball.p[0], ball.p[1] + 0.55, ball.p[2]]), [ex, ey] = pj([3.55, 0, 0.5]);
  const ballLab = ball.p[0] < 7.2 ? 1 : cl01(1 - (ball.p[0] - 7.2) / 1.5);
  // --- the safe abstraction, before the test
  const shell = S.ease('abs', 20) * (1 - S.lin('test', 12));
  const tries = S.ease('misuse', 26);
  const tg = termGeom(100, 716, 22);
  const rel = S.on('release');
  return (<>
    <H at="sig" color={C.blue}>Split at seven</H>
    <div style={{opacity: dim}}>
      <RustCard code={SPLIT_SIG} x={100} y={220} s={26} at="sig" border={C.blue} hl={[{line: 0, at: 'sig', color: C.blue, out: 'comes'}, {line: 3, at: 'sig', color: C.blue, out: 'comes'}, {line: 5, at: 'comes', color: C.gold, from: 14, to: 33, out: 'keeps'}, {line: 7, at: 'keeps', color: C.blue, out: 'test'}]} />
      {S.on('sig', 20) && !S.on('test') ? <Lab x={100} y={590} s={28} c={C.blue} o={S.ease('sig', 12, 20) * (1 - S.lin('test', 10))}>no <span style={{fontFamily: mono, color: C.violet}}>unsafe</span> in the signature</Lab> : null}
    </div>
    {shell > 0 ? <Svg>
      <g opacity={shell}>
        <rect x={900} y={258} width={800} height={380} rx={40} fill={rgba(C.blue, 0.08)} stroke={C.blue} strokeWidth={6} />
        <rect x={1070} y={378} width={460} height={150} rx={20} fill={rgba(AMBER, 0.22)} stroke={AMBER} strokeWidth={4} strokeDasharray="14 8" />
        <text x={1300} y={466} fontFamily={mono} fontSize={30} fontWeight={700} fill={AMBER_L} textAnchor="middle">unsafe {'{ … }'}</text>
        <text x={940} y={308} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.blue}>safe outside</text>
        <text x={1510} y={566} fontFamily={FONT} fontSize={26} fontWeight={700} fill={AMBER_L} textAnchor="end">unsafe inside</text>
        {[0, 1, 2].map(i => { const y = 330 + i * 120, t = cl01(tries * 1.6 - i * 0.3), x = lerp(1800, 1708, smooth(t)), hit = t >= 1;
          return tries > 0 ? <g key={i} opacity={cl01(t * 3)}><path d={`M${x + 52},${y} H${x + 6}`} stroke={hit ? C.red : C.text} strokeWidth={6} strokeLinecap="round" /><polygon points={`${x},${y} ${x + 18},${y - 11} ${x + 18},${y + 11}`} fill={hit ? C.red : C.text} />{hit ? <path d={`M${x - 14},${y - 14} l-10,-10 M${x - 14},${y + 14} l-10,10`} stroke={C.red} strokeWidth={4} /> : null}</g> : null; })}
      </g>
    </Svg> : null}
    {S.on('misuse', 20) && !S.on('test') ? <Lab x={900} y={660} w={800} center s={28} c={C.text} o={S.ease('misuse', 12, 20) * (1 - S.lin('test', 10))}>no way to misuse it from outside</Lab> : null}
    {/* the test: tiles, the wall, the ball */}
    {A && Bk && stage > 0 ? <div style={{position: 'absolute', inset: 0, opacity: stage}}>
      <Stage3D x={CV5.x} y={CV5.y} w={CV5.w} h={CV5.h} p={CAM5.p} look={CAM5.look} fov={CAM5.fov} style={{WebkitMaskImage: MASK5, maskImage: MASK5}}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.5, 0, 0]} receiveShadow><planeGeometry args={[26, 30]} /><meshStandardMaterial map={A.tex.ground} roughness={0.95} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} receiveShadow><planeGeometry args={[6.6, 1.0]} /><meshStandardMaterial map={A.tex.tiles} transparent roughness={0.8} /></mesh>
        {wallDrop < 1 ? wallBlocks.map((b, i) => <mesh key={'w' + i} position={[b.p[0], b.p[1] - 1.8 * wallDrop, b.p[2]]} quaternion={b.q} castShadow receiveShadow><boxGeometry args={[0.4, 0.4, 1.0]} /><meshStandardMaterial map={A.tex.stripes} roughness={0.6} /></mesh>) : null}
        {courseUp > 0 ? course.map((b, i) => <mesh key={'c' + i} position={[b.p[0], b.p[1] - 0.6 * (1 - courseUp), b.p[2]]} quaternion={b.q} castShadow receiveShadow><boxGeometry args={[0.15, 0.25, 0.5]} /><meshStandardMaterial map={A.tex.brick} roughness={0.7} /></mesh>) : null}
        <mesh position={ball.p} quaternion={ball.q} castShadow><sphereGeometry args={[BALL.r, 40, 28]} /><meshStandardMaterial map={A.tex.ball} metalness={0.45} roughness={0.3} /></mesh>
        <fog attach="fog" args={[C.bg, 12, 20]} />
      </Stage3D>
      {wallDrop < 0.6 ? <Lab x={CV5.x + wx - 160} w={320} center y={CV5.y + wy - 40} s={24} mono c={AMBER_L} o={1 - wallDrop / 0.6}>assert!(mid &lt;= len)</Lab> : null}
      {courseUp > 0.4 ? <Lab x={CV5.x + cx - 170} w={340} center y={CV5.y + cy - 30} s={24} c={rel ? C.red : C.dim} o={cl01((courseUp - 0.4) / 0.4) * (S.on('release', 30) ? 1 - S.lin('release', 12, 30) : 1)}>{rel ? 'release build: no check' : 'debug build only'}</Lab> : null}
      {ballLab > 0 ? <Lab x={CV5.x + bx - 140 + 60 * cl01((ball.p[0] - 3.6) / 1.0)} w={160} center y={CV5.y + by - 36} s={24} mono c={C.text} o={ballLab}>mid = 7</Lab> : null}
      <Lab x={CV5.x + ex - 80 - 240} w={240} y={CV5.y + ey + 8} s={22} c={C.dim} style={{textAlign: 'right'}}>end of the vector</Lab>
    </div> : null}
    <RustCard code={SPLIT_7} x={100} y={612} s={26} at="call" border={C.gold} hl={[{line: 0, at: 'call', color: C.gold, from: 34, to: 35}]} />
    <TerminalCard x={100} y={716} s={22} at="panic" cmdAt="panic" out="without" lines={[{t: PANIC_7[0], at: 'panic', d: 24}, {t: PANIC_7[1], at: 'panic', d: 28, c: C.red}]} />
    {S.on('panic', 24) && !S.on('without') ? <Lab x={tg.colX(15) - 40} y={tg.lineTop(3) + 46} s={22} c={C.dim} o={S.ease('panic', 10, 24) * (1 - S.lin('without', 8))}>↑ thread id: yours will differ</Lab> : null}
    <TerminalCard x={100} y={716} s={22} at="without" d={8} cmdAt="sub" lines={[{t: PANIC_OVF[0], at: 'sub', d: 22}, {t: PANIC_OVF[1], at: 'sub', d: 26, c: C.red}]} />
    {S.on('without', 8) ? <Illus x={100} y={918} t="for example: without the assert!" o={S.ease('without', 10, 8)} /> : null}
    {S.on('past') ? <>
      <Svg><line x1={CV5.x + rx} y1={CV5.y + ry + 6} x2={CV5.x + rx} y2={CV5.y + ry + 30} stroke={C.red} strokeWidth={3} opacity={S.ease('past', 12)} /></Svg>
      <Lab x={CV5.x + rx + 70 - 600} w={600} y={CV5.y + ry + 34} s={28} c={C.red} o={S.ease('past', 12)} style={{textAlign: 'right', whiteSpace: 'nowrap'}}>the slices could run past the end</Lab>
    </> : null}
    {S.on('every') ? <Lab x={CV5.x} w={CV5.w} center y={CV5.y + 8} s={34} c={C.text} o={S.ease('every', 14)}>safe for <span style={{color: C.gold}}>every</span> argument</Lab> : null}
    {S.on('sound') ? <div style={{position: 'absolute', left: CV5.x, width: CV5.w, top: 300, textAlign: 'center', fontFamily: FONT, fontSize: 84, fontWeight: 800, color: C.gold, opacity: S.ease('sound', 16), transform: `scale(${0.9 + 0.1 * S.sp('sound')})`, transformOrigin: '50% 50%'}}>soundness</div> : null}
    <Question at="ask" x={900} y={830} w={760}>Split six numbers at <span style={{fontFamily: mono, color: C.gold}}>7</span>. What happens?</Question>
    <Ring x={1740} y={876} />
  </>);
};

// ================================================================== S0406 Ten thousand items nobody owns (lightning)
const ROAD = {x: 250, y: 640, w: 120, h: 96};
/** Ghost cell n of the road: shrinking towards a vanishing point on the right. */
const roadCell = (n: number) => {
  const s = Math.pow(0.86, n), x = 1810 - (1810 - ROAD.x) * Math.pow(0.86, n * 0.92);
  return {x, y: 600 + (ROAD.y - 600) * s, w: ROAD.w * s, h: ROAD.h * s};
};
export const S0406: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 212, 24);
  const road = S.ease('ten', 40);
  const nCells = 44;
  const flash = S.on('read', 3) && !S.on('read', 5) ? 1 : 0; // two frames of arc flash
  const boltOn = S.on('read') && !S.on('read', 12);
  const dark = S.ease('read', 10, 5);
  const c0 = roadCell(0);
  const FXR = {x: 0, y: 180, w: 1920, h: 820};
  const uv = (x: number, y: number): [number, number] => [x / FXR.w, (y - FXR.y) / FXR.h];
  const fx = boltOn ? [lightning({lightningType: 'strike', origin: uv(g.colX(31.5), g.lineY(5) + 14), direction: uv(c0.x + c0.w / 2, c0.y + 8),
    conductivityState: 4 + Math.floor((S.f - S.at('read')) / 2), coreColor: '#ffffff', coreRadius: 3, glowColor: '#9fb8ff', glowRadius: 44, glowOpacity: 0.9, seed: 7} as any)] : [];
  const hitGlow = interpolate(S.f, [S.at('read', 2), S.at('read', 6), S.at('read', 40)], [0, 1, 0.25], CL);
  const tg = termGeom(100, 790, 26);
  return (<>
    <H at="cmp" color={C.red}>Ten thousand items nobody owns</H>
    <RustCard code={ARB_SLICE} x={100} y={212} s={24} at="cmp" border={C.blue} hl={[{line: 0, at: 'addr', color: C.gold, from: 14, to: 26}, {line: 3, at: 'ten', color: C.gold, from: 59, to: 64}, {line: 3, at: 'ub', color: C.red}, {line: 4, at: 'made', color: C.blue, out: 'read'}, {line: 5, at: 'read', color: C.red, from: 27, to: 36}]} />
    <Illus x={1190} y={228} t="for example" o={S.ease('cmp', 12)} />
    <Svg>
      {/* the road of ghost cells, drawn outward from the address */}
      {Array.from({length: nCells}, (_, n) => {
        const c = roadCell(n), on = cl01(road * nCells * 1.1 - n);
        if (on <= 0) return null;
        const red = S.ease('ub', 20) * 0.6;
        return <rect key={n} x={c.x} y={c.y} width={c.w} height={c.h} rx={Math.max(2, 10 * c.w / ROAD.w)} fill={n === 0 ? mix('#1c1f26', '#e8eefc', hitGlow * 0.6) : '#1a1d23'} stroke={mix('#4a4f5a', C.red, red)} strokeWidth={Math.max(1, 3 * c.w / ROAD.w)} strokeDasharray={n === 0 ? undefined : `${6 * c.w / ROAD.w} ${4 * c.w / ROAD.w}`} opacity={on * (n === 0 ? 1 : 0.85)} />;
      })}
      {road > 0.6 ? <path d={`M${roadCell(nCells).x},${roadCell(nCells).y + roadCell(nCells).h / 2} L1830,600`} stroke="#4a4f5a" strokeWidth={2} opacity={cl01((road - 0.6) / 0.4)} /> : null}
    </Svg>
    {S.on('addr', 20) ? <Lab x={c0.x - 30} w={c0.w + 60} center y={c0.y + c0.h + 12} s={24} mono c={C.gold} o={S.ease('addr', 12, 20)}>0x01234</Lab> : null}
    {road > 0.5 ? <Lab x={1520} y={560} s={26} c={C.dim} o={cl01((road - 0.5) * 2)}>…10 000 items</Lab> : null}
    {S.on('own') ? <Lab x={560} y={540} s={30} c={C.text} o={S.ease('own', 14)}>nobody owns these</Lab> : null}
    {S.on('ub') ? <Lab x={560} y={746} s={30} c={C.red} o={S.ease('ub', 14)}>making the slice: already undefined behaviour</Lab> : null}
    {/* the terminal; it goes dark when the read lands */}
    <TerminalCard x={100} y={790} w={560} s={26} at="made" d={-8} cmdAt="made" lines={[{t: ARB_OUT, at: 'made', d: 22}]} rows={3} />
    {dark > 0 ? <div style={{position: 'absolute', left: 100, top: 790, width: 560, height: 46 + 44 + 3 * 39, borderRadius: 16, background: `rgba(0,0,0,${0.82 * dark})`}} /> : null}
    {S.on('seg') ? <div style={{position: 'absolute', left: tg.colX(0), top: tg.lineTop(2), height: tg.lh, lineHeight: `${tg.lh}px`, fontFamily: mono, fontSize: 26, color: '#ff8a80', fontWeight: 700, opacity: S.ease('seg', 8)}}>{SEGV}</div> : null}
    {S.on('seg') ? <Illus x={680} y={930} t="output trimmed" o={S.ease('seg', 10)} /> : null}
    {S.on('len', 4) ? <Lab x={680} y={862} s={26} c={C.green} o={S.ease('len', 12, 4) * (1 - dark)}>✓ made, no complaint</Lab> : null}
    {boltOn ? <Fx x={FXR.x} y={FXR.y} w={FXR.w} h={FXR.h} effects={fx}><div style={{position: 'absolute', inset: 0}} /></Fx> : null}
    {flash > 0 ? <div style={{position: 'absolute', inset: 0, background: '#ffffff', opacity: 0.85 * flash}} /> : null}
  </>);
};
