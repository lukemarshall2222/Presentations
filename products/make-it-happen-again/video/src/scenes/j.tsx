// Merely very difficult, and the close (S0801, S0802, S0901, S0902).
import React, {useLayoutEffect, useMemo} from 'react';
import R from '@dimforge/rapier3d-compat';
import rough from 'roughjs';
import {area, curveMonotoneX, scaleLinear} from 'd3';
import {C, FONT, MONO, HAND, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {mkProj, Floor, BackWall, Roof, Racks, Night, Layer, WallPatch, Cam, BANKS, WALL_Z, V3} from '../world';
import {Drone, TagAt, TentTag, Label, Bench, Cone, PtrString, Recorder} from '../props';
import {WreckFloor, WreckTags, QSQ} from '../wreck';
import {Pane, Steps, clamp01, ez, li, since, lerp, along} from '../motifs';
import {Stage3D, useBaked, once, THREE} from '../lib3d';
import {RopedCorner, CORNER} from './h';
import {FnBay, ReturnArrow, BAY, bayXZ, PK} from './f';

const gen = rough.generator();
const Rough: React.FC<{d: any; t?: number; o?: number}> = ({d, t = 1, o = 1}) => <g opacity={o}>{gen.toPaths(d).map((p, i) =>
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} strokeLinecap="round" opacity={t > 0 ? 1 : 0} />)}</g>;

// ================================================================ S0801 Under a dust sheet (Rapier cloth, baked)
const CAM81: Cam = {tx: 19.3, ty: 0.3, tz: -7.0, dist: 6.6, pitch: 33, fov: 40};
const PART: V3 = [20.4, 0, -7.4]; // the scorched board on the RAM bay floor (illustration)
const N = 30, SZ = 2.7, SUB = 4;
type Cloth = {frames: Float32Array[]; index: Uint32Array; corner: number};
/** Throws a 30 x 30 sheet over the board, lets it settle, then (from frame `lift`) pins one corner and raises it. */
const bakeCloth = async (len: number, lift: number): Promise<Cloth> => {
  await R.init();
  const w = new R.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUB;
  w.createCollider(R.ColliderDesc.cuboid(30, 0.5, 30).setTranslation(0, -0.5, 0).setFriction(0.9));
  w.createCollider(R.ColliderDesc.cuboid(0.62, 0.03, 0.42).setTranslation(0, 0.03, 0).setFriction(0.8));
  w.createCollider(R.ColliderDesc.cylinder(0.24, 0.17).setTranslation(0.3, 0.3, -0.12).setFriction(0.8));
  w.createCollider(R.ColliderDesc.cuboid(0.2, 0.1, 0.16).setTranslation(-0.26, 0.16, 0.08).setFriction(0.8));
  const sb = w.createSoftBody(R.SoftBodyDesc.cloth({x: -SZ / 2 - 0.5, y: 3.0, z: -SZ / 2}, {x: SZ / (N - 1), y: 0.014, z: 0}, {x: 0, y: 0, z: SZ / (N - 1)}, N, N));
  const P0 = sb.particlePositions();
  let corner = 0; for (let i = 0; i < P0.length / 3; i++) if (P0[i * 3] + P0[i * 3 + 2] > P0[corner * 3] + P0[corner * 3 + 2]) corner = i;
  for (let i = 0; i < P0.length / 3; i++) sb.setParticleVelocity(i, {x: 0.6, y: -0.5, z: 0});
  const frames: Float32Array[] = [];
  let c0: number[] = [];
  for (let k = 0; k < len; k++) {
    if (k === lift) { const P = sb.particlePositions(); c0 = [P[corner * 3], P[corner * 3 + 1], P[corner * 3 + 2]]; sb.setParticlePinned(corner, true); }
    if (k > lift) { const u = Math.min(1, (k - lift) / 26), e = u * u * (3 - 2 * u); sb.setParticleKinematicTarget(corner, {x: c0[0] - 0.15 * e, y: c0[1] + 0.95 * e, z: c0[2] + 0.1 * e}); }
    frames.push(sb.particlePositions().slice());
    for (let i = 0; i < SUB; i++) w.step();
  }
  return {frames, index: sb.boundary().slice(), corner};
};
const ClothMesh: React.FC<{v: Float32Array; i: Uint32Array}> = ({v, i}) => {
  const g = useMemo(() => new THREE.BufferGeometry(), []);
  useLayoutEffect(() => { g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setIndex(new THREE.BufferAttribute(i, 1)); g.computeVertexNormals(); }, [v, i]);
  return <mesh geometry={g} castShadow receiveShadow frustumCulled={false}><meshStandardMaterial color="#d9d2c3" side={THREE.DoubleSide} roughness={0.9} /></mesh>;
};
const ScorchedBoard: React.FC = () => <group>
  <mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[1.24, 0.06, 0.84]} /><meshStandardMaterial color={C.board} roughness={0.7} /></mesh>
  <mesh position={[0.05, 0.062, 0.02]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.34, 32]} /><meshStandardMaterial color="#141414" transparent opacity={0.85} /></mesh>
  <mesh position={[0.3, 0.3, -0.12]} castShadow><cylinderGeometry args={[0.17, 0.17, 0.48, 24]} /><meshStandardMaterial color="#3d3a36" roughness={0.5} /></mesh>
  <mesh position={[0.3, 0.545, -0.12]}><cylinderGeometry args={[0.165, 0.165, 0.01, 24]} /><meshStandardMaterial color="#1a1a1a" /></mesh>
  <mesh position={[-0.26, 0.16, 0.08]} castShadow><boxGeometry args={[0.4, 0.2, 0.32]} /><meshStandardMaterial color="#1b1f24" roughness={0.6} /></mesh>
</group>;
export const S0801: React.FC = () => {
  const S = useS();
  const pr = mkProj(CAM81);
  const t0 = S.at('trick', 10), lift = S.at('hidden', -4) - t0, len = S.dur - t0 + 2;
  const B = useBaked(() => once(`cloth-${len}-${lift}`, () => bakeCloth(len, lift)), [len, lift]);
  const k = S.f - t0;
  const fr = B && k >= 0 ? B.frames[Math.min(B.frames.length - 1, k)] : null;
  const cAt = (f: Float32Array): V3 => [f[B!.corner * 3] + PART[0], f[B!.corner * 3 + 1], f[B!.corner * 3 + 2] + PART[2]];
  // the drone waits to one side, comes over the corner once the sheet has settled, then lifts it with the corner
  const park: V3 = [PART[0] + 4.2, 1.6, PART[2] - 0.2]; // off to the right, out of frame
  const settled = B ? cAt(B.frames[Math.min(B.frames.length - 1, Math.max(0, lift))]) : park;
  const over: V3 = [settled[0], settled[1] + 0.8, settled[2]];
  let drone: V3 = park;
  if (S.on('away', 40)) drone = along([park, [lerp(park[0], over[0], 0.5), 2.2, lerp(park[2], over[2], 0.5)], over], ez(S, 'away', 50, 40)) as V3;
  const lifting = fr && k > lift;
  if (lifting && B) { const c = cAt(fr!); drone = [c[0], c[1] + 0.8, c[2]]; }
  // the tag on the sheet, at its highest point once settled
  let top: V3 = PART;
  if (B && lift > 0) { const f = B.frames[Math.max(0, lift - 1)]; let m = 0; for (let i = 0; i < f.length / 3; i++) if (f[i * 3 + 1] > f[m * 3 + 1]) m = i; top = [f[m * 3] + PART[0], f[m * 3 + 1], f[m * 3 + 2] + PART[2]]; }
  const tp = pr.p(top[0] + 0.15, top[1], top[2] + 0.1);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={130} x0={14} x1={26} z0={-13} z1={-2} plates={false} stencils={false} />
    <Stage3D p={pr.pos} look={[CAM81.tx, CAM81.ty ?? 0, CAM81.tz]} fov={CAM81.fov} lights={false}>
      <hemisphereLight args={['#eef3f7', '#2a3036', 1.6]} />
      <directionalLight position={[PART[0] - 3, 9, PART[2] + 4]} intensity={2.4} color="#f4f8fb" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-bias={-0.0005} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[PART[0], 0.001, PART[2]]} receiveShadow><planeGeometry args={[12, 12]} /><shadowMaterial transparent opacity={0.4} /></mesh>
      <group position={PART}>
        <ScorchedBoard />
        {fr ? <ClothMesh v={fr} i={B!.index} /> : null}
      </group>
    </Stage3D>
    <Layer>
      {lifting ? (() => { const a = pr.p(drone[0], drone[1] - 0.2, drone[2]), c = pr.p(...cAt(fr!)); return <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke="#9aa3ab" strokeWidth={3} />; })() : null}
      {S.on('away', 40) ? <Drone pr={pr} x={drone[0]} y={drone[1]} z={drone[2]} lamp={1} k={0.5} /> : null}
      {S.on('away', 24) && B ? <TentTag x={tp[0]} y={tp[1]} h={50} w={250} t="hidden, not fixed" mono={false} tone="red" o={li(S, 'away', 10, 24)} /> : null}
    </Layer>
    <Steps x={90} y={230} w={740} s={28} keys={['b1', 'b2', 'b3', 'b4']} items={['writing past the end of a buffer, or one too far', 'returning stack memory', 'stack overflows', 'uninitialized variables']} />
    <Pane at="trick" x={90} y={560} w={740} s={30}><span style={{color: C.yellow}}>Trick 1:</span> make it <span style={{fontFamily: MONO}}>static</span> or global. If that fixes it, it's hidden, not solved.</Pane>
    <Illus x={90} y={975} />
    <H>Where memory bugs come from</H>
  </>;
};

// ================================================================ S0802 The tide line (D3 area, seeded series)
const HW = V.hwm as {stack: number; untouched: number; mark: number; pct: number; use: number[]; peakAt: number};
const RZ = V.redzone as {word: string; alt: string; altBits: string};
const CH = {x0: 1040, x1: 1720, y0: 880, y1: 280}; // the stack bay: x is time, y is bytes in use (0 at the bottom)
export const S0802: React.FC = () => {
  const S = useS();
  const pr = mkProj({tx: 20, tz: -8, dist: 24, pitch: 80, fov: 40});
  const xs = scaleLinear().domain([0, HW.use.length - 1]).range([CH.x0, CH.x1]);
  const ys = scaleLinear().domain([0, HW.stack]).range([CH.y0, CH.y1]);
  // the time-lapse: from {run} to just before {hwm}
  const p = clamp01(since(S, 'run') / (S.at('hwm', -8) - S.at('run')));
  const kf = p * (HW.use.length - 1), k = Math.floor(kf);
  const pts: [number, number][] = HW.use.slice(0, k + 1).map((u, i) => [i, u]);
  if (k < HW.use.length - 1 && p > 0) pts.push([kf, lerp(HW.use[k], HW.use[k + 1], kf - k)]);
  const runMax = S.on('run') && pts.length ? Math.max(...pts.map(q => q[1])) : 0; // nothing is washed off before the run starts
  const d = pts.length > 1 ? area<[number, number]>().x(q => xs(q[0])).y0(CH.y0).y1(q => ys(q[1])).curve(curveMonotoneX)(pts) ?? '' : '';
  const paint = clamp01(since(S, 'paint') / 30);
  const tide = S.on('hwm') ? li(S, 'hwm', 16) : 0;
  // the red zone: two buffers and the hazard tape between them; on {changed} a few letters near one end are scuffed away
  const scuff = li(S, 'changed', 16, 10);
  const tape = `${RZ.word} ${RZ.word}`;
  const TX = 400, TW = 330;
  return <>
    <Floor pr={pr} ppu={30} plates={false} stencils={false} nothing={false} />
    <div style={{position: 'absolute', inset: 0, background: 'rgba(10,12,15,0.55)'}} />
    <div style={{position: 'absolute', left: TX, top: 250, width: TW, height: 70, opacity: li(S, 'rz', 14), background: `repeating-linear-gradient(45deg, #1b1d20 0 12px, ${C.yellow} 12px 24px)`}} />
    <Layer>
      {/* buffer A | red zone | buffer B */}
      <g opacity={li(S, 'rz', 14)}>
        <rect x={90} y={250} width={TX - 90 - 8} height={70} rx={8} fill="#3b4a58" stroke="#6d7a85" strokeWidth={2} />
        <text x={(90 + TX - 8) / 2} y={294} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>buffer A</text>
        <rect x={TX + TW + 8} y={250} width={980 - TX - TW - 8} height={70} rx={8} fill="#3b4a58" stroke="#6d7a85" strokeWidth={2} />
        <text x={(TX + TW + 8 + 980) / 2} y={294} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>buffer B</text>
        <rect x={TX + 6} y={262} width={TW - 12} height={46} rx={4} fill={C.yellow} />
        <text x={TX + TW / 2} y={294} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={25} fill="#1b1d20">{tape}</text>
        {/* buffer A ran on into the tape: its first letters are gone */}
        {scuff > 0 ? <g opacity={scuff}>
          <rect x={TX + 6} y={262} width={66} height={46} fill="#5b6570" />
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${TX + 8 + i * 9} 266 l 14 38`} stroke="#3b4148" strokeWidth={4} />)}
          <rect x={TX - 8} y={262} width={24} height={46} fill="#3b4a58" />
        </g> : null}
      </g>
      <g opacity={li(S, 'stack', 14)}>
        <rect x={CH.x0} y={CH.y1} width={CH.x1 - CH.x0} height={CH.y0 - CH.y1} fill="#2a3036" stroke="#6d7a85" strokeWidth={2} />
      </g>
    </Layer>
    {/* the paint: a fine hatch, put on from the bottom at {paint}, washed off below the highest use so far */}
    {S.on('paint') ? (() => { const top = Math.max(CH.y1, lerp(CH.y0, CH.y1, paint)), bot = ys(runMax);
      return bot > top ? <div style={{position: 'absolute', left: CH.x0 + 1, top, width: CH.x1 - CH.x0 - 2, height: bot - top, opacity: 0.9, background: 'repeating-linear-gradient(45deg, #c96f3a 0 3px, transparent 3px 11px)'}} /> : null; })() : null}
    <Layer>
      <g opacity={li(S, 'stack', 14)}>
        {d ? <path d={d} fill={rgba(C.blue, 0.55)} stroke={C.blue} strokeWidth={3} /> : null}
        {tide > 0 ? <g opacity={tide}>
          <line x1={CH.x0} x2={CH.x1} y1={ys(HW.mark)} y2={ys(HW.mark)} stroke="#b98b5a" strokeWidth={5} strokeDasharray="14 6" />
          <rect x={CH.x0 + 6} y={ys(HW.mark) - 46} width={136} height={40} rx={6} fill="rgba(12,14,17,0.84)" />
          <text x={CH.x0 + 16} y={ys(HW.mark) - 16} fontFamily={HAND} fontWeight={700} fontSize={28} fill="#e0b98a">tide line</text>
        </g> : null}
        <text x={(CH.x0 + CH.x1) / 2} y={CH.y0 + 40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>time</text>
        <text x={CH.x0} y={CH.y1 - 16} fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.text}>stack, {HW.stack.toLocaleString('en-US')} B</text>
        {/* the measuring tape up the side */}
        <rect x={CH.x1 + 18} y={CH.y1} width={44} height={CH.y0 - CH.y1} fill={C.yellow} rx={4} />
        {Array.from({length: 9}, (_, i) => { const y = ys(i * 128); return <line key={i} x1={CH.x1 + 18} x2={CH.x1 + (i % 2 ? 32 : 44)} y1={y} y2={y} stroke="#1b1d20" strokeWidth={2} />; })}
        {tide > 0 ? <polygon points={`${CH.x1 + 14},${ys(HW.mark)} ${CH.x1 - 4},${ys(HW.mark) - 12} ${CH.x1 - 4},${ys(HW.mark) + 12}`} fill={C.red} opacity={tide} /> : null}
      </g>
    </Layer>
    {tide > 0 ? <Label x={CH.x1 - 10} y={ys(HW.mark) - 64} anchor="end" s={26} o={tide}><span style={{fontFamily: MONO}}>{HW.mark}</span> of {HW.stack.toLocaleString('en-US')} B</Label> : null}
    <Pane at="rz" d={10} x={90} y={350} w={890} s={28}>red zones between buffers: <span style={{fontFamily: MONO}}>0x{RZ.word}</span> or <span style={{fontFamily: MONO}}>{RZ.alt}</span> <span style={{whiteSpace: 'nowrap'}}>(<span style={{fontFamily: MONO}}>{RZ.altBits}</span>)</span></Pane>
    <Pane at="paint" x={90} y={480} w={890} s={28}>paint the stack, run a long time, look</Pane>
    <Pane at="hwm" d={10} x={90} y={560} w={890} s={28}>for example: stack {HW.stack.toLocaleString('en-US')} B, {HW.untouched} B still painted: high-water mark {HW.mark} B, {HW.pct}%</Pane>
    <Pane at="bigger" x={90} y={690} w={890} s={28}>bigger stack: later?{S.on('smaller') ? <span style={{opacity: li(S, 'smaller', 10)}}> smaller: sooner?</span> : null}</Pane>
    <Pane at="fixed" x={90} y={770} w={890} s={28}>heap <span style={{color: C.yellow}}>→</span> fixed buffers</Pane>
    <Illus x={1580} y={975} />
    <H>Red zones and the high-water mark</H>
  </>;
};

// ================================================================ S0901 Teacher's marks (Rough.js on the build log)
const LOG = V.log as string[];
const KEEP = LOG.map((l, i) => l.startsWith('hardfaults.c') ? i : -1).filter(i => i >= 0); // the two that matter
const CAM91: Cam = {tx: 20, ty: 3.2, tz: -14, dist: 20.5, pitch: 12, fov: 40, cx: 960, cy: 640};
const LX0 = 8.8, LY0 = 8.7, LSP = 0.66, LFS = 0.5; // the log on the wall: left edge, first baseline, spacing, font (world units)
// the exhibits, laid on the floor near the wall: the wandering string (S4.5) and the reused bay (S5.1)
const WTAG: [number, number] = [25.2, -12.6], WCONE: [number, number] = [29.0, -14.6];
const BAYD: [number, number] = [-3.4, -8.4]; // where the S5.1 bay is laid out here, relative to its own place
export const S0901: React.FC = () => {
  const S = useS();
  const pr = mkProj(CAM91);
  // the log scrolls up the wall, a line at a time
  const nIn = Math.min(LOG.length, Math.floor(since(S, 't0', 10) / 14) + 1);
  const scroll = clamp01((since(S, 't0', 10) % 14) / 6);
  const lineY = (i: number) => { const fromBottom = Math.min(nIn, LOG.length) - 1 - i; const lift = nIn < LOG.length ? (1 - scroll) * LSP : 0; return LY0 - (LOG.length - 1) * LSP + fromBottom * LSP - lift; };
  const wall = (x: number, y: number) => pr.p(x, y, WALL_Z);
  const ppu = wall(LX0, LY0)[2];
  const textW = (s: string) => s.length * 0.6 * LFS;
  const trivial = LOG.map((_, i) => i).filter(i => !KEEP.includes(i));
  const strikeAt = (j: number) => S.at('caught', 14 + j * 26);
  const marks = trivial.map((i, j) => { const y = lineY(i) + LFS * 0.32; const a = wall(LX0 - 0.1, y), b = wall(LX0 + textW(LOG[i]) + 0.1, y);
    const t = clamp01((S.f - strikeAt(j)) / 10);
    return <Rough key={i} d={gen.line(a[0], a[1], b[0], b[1], {roughness: 1.6, bowing: 1.2, stroke: '#e4e8ea', strokeWidth: 3.5, seed: 30 + i})} t={t} />; });
  const circ = (i: number, k: string, seed: number) => { const y = lineY(i) + LFS * 0.3; const a = wall(LX0, y), b = wall(LX0 + textW(LOG[i]), y);
    const cx = (a[0] + b[0]) / 2, cy = a[1], w = b[0] - a[0] + 60, h = LFS * ppu + 34;
    return {cx, cy, w, h, el: <Rough d={gen.ellipse(cx, cy, w, h, {roughness: 1.4, stroke: C.red, strokeWidth: 4.5, seed})} t={ez(S, k, 22)} />}; };
  const c1 = circ(KEEP[0], 'w1', 7), c2 = circ(KEEP[1], 'w2', 9);
  // arrows down to the exhibits
  const e1 = pr.p(WCONE[0] - 1.2, 0.6, WCONE[1] + 0.6), bayC = bayXZ(PK), e2 = pr.p(bayC[0] + BAYD[0], 0.4, bayC[1] + BAYD[1]);
  const arrow = (x1: number, y1: number, x2: number, y2: number, k: string, seed: number) => { const t = ez(S, k, 24, 16); const ang = Math.atan2(y2 - y1 - 40, x2 - x1);
    const hx = x2 - 26 * Math.cos(ang - 0.4), hy = y2 - 26 * Math.sin(ang - 0.4), gx = x2 - 26 * Math.cos(ang + 0.4), gy = y2 - 26 * Math.sin(ang + 0.4);
    return <g>
      <Rough d={gen.curve([[x1, y1], [(x1 + x2) / 2 + 40, (y1 + y2) / 2 - 10], [x2, y2]], {roughness: 1.2, stroke: C.red, strokeWidth: 4, seed})} t={t} />
      <Rough d={gen.linearPath([[hx, hy], [x2, y2], [gx, gy]], {roughness: 0.8, stroke: C.red, strokeWidth: 4, seed: seed + 1})} t={clamp01((t - 0.85) / 0.15)} />
    </g>; };
  const show = (k: string) => 0.45 + 0.55 * li(S, k, 14, 30);
  return <>
    <BackWall pr={pr} />
    <WallPatch pr={pr} z={WALL_Z + 0.02} x0={LX0 - 0.6} x1={LX0 + textW(LOG[4]) + 0.6} y0={LY0 - LOG.length * LSP - 0.1} y1={LY0 + LSP} ppu={70}>
      <rect x={LX0 - 0.6} y={-(LY0 + LSP)} width={textW(LOG[4]) + 1.2} height={LOG.length * LSP + LSP + 0.1} fill="#101317" opacity={0.92} rx={0.12} />
      {LOG.map((l, i) => i < nIn ? <text key={i} x={LX0} y={-lineY(i)} fontFamily={MONO} fontWeight={600} fontSize={LFS} fill={KEEP.includes(i) && S.on('w1') ? '#e9eef2' : '#8a949e'}>{l}</text> : null)}
    </WallPatch>
    <Floor pr={pr} ppu={60} x0={12} x1={34} z0={-21} z1={-6} plates={false} stencils={false} nothing={false}>
      {/* the reused bay of S5.1, laid out here */}
      <g transform={`translate(${BAYD[0]} ${BAYD[1]})`} opacity={show('w2')}><FnBay chalk={1} tags={1} hot={PK} words={false} /><ReturnArrow scuff={1} words={false} />{/* too small here to read: the caption names it */}</g>
    </Floor>
    <Racks pr={pr} cols={[12, 16]} />
    <Layer>
      {/* the wandering string of S4.5: a tag, its string, and where it ended up: bare concrete */}
      <g opacity={show('w1')}>
        <PtrString pr={pr} a={[WTAG[0], 0.3, WTAG[1]]} b={[WCONE[0], 0, WCONE[1]]} c="#f3e2b8" w={0.06} />
        <TagAt pr={pr} x={WTAG[0]} z={WTAG[1]} t="ptr" min={40} size={0.5} w={1.8} />
        <Cone pr={pr} x={WCONE[0]} z={WCONE[1]} size={1.3} />
      </g>
      {marks}
      {S.on('w1') ? c1.el : null}
      {S.on('w2') ? c2.el : null}
      {S.on('w1', 16) ? arrow(c1.cx + c1.w / 2 - 20, c1.cy + 16, e1[0], e1[1] - 30, 'w1', 11) : null}
      {S.on('w2', 16) ? arrow(c2.cx - 120, c2.cy + c2.h / 2 - 4, e2[0], e2[1] - 30, 'w2', 13) : null}
    </Layer>
    {S.on('w1', 16) ? <Label x={e1[0] + 40} y={e1[1] + 90} anchor="middle" s={24} c={C.text} o={li(S, 'w1', 12, 16)}>an uninitialized pointer</Label> : null}
    {S.on('w2', 16) ? <Label x={e2[0]} y={e2[1] + 60} anchor="middle" s={24} c={C.text} o={li(S, 'w2', 12, 16)}>a pointer into the stack</Label> : null}
    <Pane at="clear" x={90} y={895} s={30}>Clear the small ones, so the big ones show.</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>The signs you drove past</H>
  </>;
};

// ================================================================ S0902 Lights down
const CAM92: Cam = {tx: 18.5, tz: -5, dist: 20, pitch: 28, fov: 42, cx: 1060, cy: 560};
/** A bank going off at frame k: a flicker, then dark. */
const off = (f: number, k: number) => f < k ? 1 : f < k + 3 ? 0.3 : f < k + 6 ? 0.8 : Math.max(0, 1 - (f - k - 6) / 10);
const PAD: V3 = [12, 1.75, 3.2]; // the drone's charging pad on the bench, as in the opening
export const S0902: React.FC = () => {
  const S = useS();
  const pr = mkProj(CAM92);
  const offs = [S.at('rec', 10), S.at('l1', 10), S.at('back', 10), S.at('mind', 10), S.at('stop', 30)];
  const on = offs.map(k => off(S.f, k));
  const home = clamp01(since(S, 't0', 20) / Math.max(40, S.at('stop') - S.at('t0') - 20));
  const path = [[QSQ.x - 0.4, 1.8, QSQ.z - 0.7], [17.5, 2.8, -4.2], [13.5, 3.2, 1.5], PAD];
  const [dx, dy, dz] = along(path, home);
  const lamp = S.on('stop') ? 1 - li(S, 'stop', 20) : 1;
  const recP: V3 = [CORNER.x0 + 0.5, 0, CORNER.z0 + 0.5];
  const pools = [...BANKS.map((b, i) => ({at: [b[0], 0, b[2] + 1.5] as V3, r: i < 3 ? 10 : 7, o: on[i]})), {at: [dx, 0, dz + 0.15] as V3, r: 1.6, o: lamp * 0.8},
    {at: recP, r: 1.7, o: 1}, {at: [QSQ.x, 0, QSQ.z] as V3, r: 1.7, o: 1}];
  const allOn = on.reduce((a, b) => a + b, 0) / on.length;
  const benchP = pr.p(12, 0, 3.6);
  const found = li(S, 'possible', 12);
  const titleK = 'rec';
  return <>
    <BackWall pr={pr} lit={0.6 + 0.4 * allOn} />
    <Floor pr={pr} pools={on} ppu={50}><WreckFloor /></Floor>
    <Racks pr={pr} />
    <Layer>
      <Bench x={benchP[0]} y={benchP[1]} s={benchP[2]} w={4} />
      <RopedCorner pr={pr} knot={1} />
      <Recorder pr={pr} x={recP[0]} z={recP[2]} k={0.85} lamp={1} />
    </Layer>
    <WreckTags pr={pr} q={found > 0.5 ? 'found' : '?'} qTone={found > 0.5 ? 'found' : 'value'} />
    <Layer><Drone pr={pr} x={dx} y={dy} z={dz} lamp={lamp} spot={[dx, dz + 0.15]} /></Layer>
    <Roof pr={pr} on={on} />
    <Night pr={pr} level={0.95 - 0.5 * allOn} pools={pools} id="n92" />
    <Steps x={90} y={230} w={640} s={28} num={false} keys={['possible', 'l1', 'l2', S.at('l2', 30), 'l3', S.at('l3', 34)]} items={['Ask the dull questions.', 'Make it happen again.', 'Explain it backwards.', 'Break it on purpose.', 'Let the processor tell you where.', 'Then take a break.']} />
    <Illus x={1600} y={975} />
    {S.on(titleK, 50) ? <div style={{position: 'absolute', left: 1340, top: 236, transform: `translateX(-50%) translateY(${(1 - ez(S, titleK, 30, 50)) * 30}px)`, opacity: li(S, titleK, 24, 50),
      fontFamily: FONT, fontWeight: 800, fontSize: 96, color: C.text, whiteSpace: 'nowrap', textShadow: '0 6px 28px rgba(0,0,0,0.85)', background: 'rgba(10,12,15,0.6)', borderRadius: 18, padding: '4px 34px'}}>Make It Happen Again</div> : null}
    <H>Lights down</H>
  </>;
};
