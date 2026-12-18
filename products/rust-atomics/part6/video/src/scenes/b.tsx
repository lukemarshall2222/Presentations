// S2 counting up and down
import React, {useMemo} from 'react';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, MONO, rgba, useS, TH, O, F, mix, seg, cl01, Sv, Tx, FieldBg, Kite, KLine, Stake, Flyer, handAt, ringAt, lineOf, ordHl, rnd, Dial, Draw} from '../world';
import {Note, Illus, Fx} from '../series';
import {RustCard, TerminalCard} from '../rustkit';
import {Stage3D, Matter, bakeMatter, snapAt, useBaked, once, THREE, type V3} from '../lib3d';
import {R, SoftMesh, bakeTear, SAIL, world0, SUB} from '../soft';
import * as code from '../code';

// ---------------------------------------------------------------- S2-1 clipped to a line in hand
export const S0201: React.FC = () => {
  const S = useS();
  const KX = 560, KY = 250, AX = 330, AY = 900, SX = 520, SY = 960;
  const [ax, ay] = handAt(AX, AY);
  const ring = ringAt(SX, SY, 0.8);
  // the newcomer walks in from the left, reaches up and clips onto A's line just above A's hand
  const walk = S.ease('clone', 50, 10), reach = S.ease('clone', 16, 62), clip = S.on('clone', 78);
  const clipT = 0.14; // along A's line from the hand to the ring
  const cx = mix(ax, ring[0], clipT), cy = mix(ay, ring[1], clipT) + 6;
  const BX = mix(-120, 150, walk), BY = 960;
  const [bx, by] = handAt(BX, BY, 1, reach);
  const sway = Math.sin(S.f / 22) * 3;
  return <>
    <FieldBg hy={520} id="s0201" />
    <Sv>
      <Stake x={SX} y={SY} s={0.8} lines={clip ? 2 : 1} glowL={clip ? 1 - S.lin('clone', 20, 78) : 0} dialY={SY - 300} dials={false} />
      <KLine pts={[[ax, ay], ring, [KX, KY + 40]]} c={TH.A} w={3.5} />
      <Kite x={KX + sway} y={KY} s={1.1} rot={sway} />
      <Flyer x={AX} y={AY} c={TH.A} />
      <Flyer x={BX} y={BY} c={TH.B} up={reach} walk={walk < 1 ? walk * 5 : 0} />
      {S.on('clone', 62) ? <KLine pts={[[bx, by], [mix(bx, cx, S.ease('clone', 14, 64)), mix(by, cy, S.ease('clone', 14, 64))]]} c={TH.B} w={3.5} /> : null}
      {clip ? <g transform={`translate(${cx},${cy}) rotate(-30)`}><rect x={-10} y={-6} width={20} height={12} rx={5} fill={F.brass} stroke={F.brassD} strokeWidth={2} /></g> : null}
      {/* the lines dial, larger, beside the stake */}
      <Dial x={780} y={560} v={clip ? 2 : 1} label="lines" r={62} glow={clip ? 1 - S.lin('clone', 24, 80) : 0} />
      {S.on('already') ? <g opacity={S.lin('already', 12)}>
        <path d={`M${cx + 14},${cy - 4} C${cx + 90},${cy + 40} ${cx + 160},${cy + 60} 600,${cy + 70}`} stroke={rgba(C.text, 0.6)} strokeWidth={3} fill="none" strokeDasharray="6 8" />
        <Tx x={606} y={cy + 80} s={28} a="start" w={600}>clipped onto a line already held</Tx>
      </g> : null}
      {S.on('two') ? <Tx x={480} y={1000} s={30} w={700} c={C.text} o={S.lin('two', 12)}>two ways to reach the same kite</Tx> : null}
    </Sv>
    <RustCard code={code.CLONE0} x={920} y={200} s={28} at="clone" d={4} hl={[...ordHl(code.CLONE0, 'relaxed'), {line: lineOf(code.CLONE0, 'fetch_add'), at: 'relaxed', from: 8, to: 44, color: O.rlx}]} />
    {S.on('relaxed') ? <div style={{position: 'absolute', left: 924, top: 690, width: 900, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, lineHeight: 1.35, opacity: S.lin('relaxed', 12, 20)}}>
      <span style={{color: O.rlx, fontFamily: MONO}}>Relaxed</span>: nothing before it, nothing after it</div> : null}
    <Illus x={60} y={140} />
  </>;
};

// ---------------------------------------------------------------- S2-2 the sail under strain (Rapier tearing cloth)
const SAIL_CAM: V3 = [3.2, -2.4, 7.6];
const keepDiamond = (x: number, y: number) => Math.abs(x) + Math.abs(y) <= SAIL.s / 2 + 0.06;
const kAt = (z: number[], v: number, lim: number) => { for (let k = 0; k < lim; k++) if (z[k] >= v) return k; return lim; };
const LINE_ENDS = Array.from({length: 60}, (_, i) => [(rnd('le' + i) - 0.5) * 7, -6 - rnd('ly' + i) * 2, 3 + rnd('lz' + i) * 3] as V3);
const Gauge: React.FC<{x: number; y: number; v: number; mark: number; markOld?: number; o?: number}> = ({x, y, v, mark, o = 1}) => {
  const ang = (t: number) => Math.PI * (1 - Math.min(1.12, t) / 1.12);
  const pt = (t: number, r: number) => [x + Math.cos(ang(t)) * r, y - Math.sin(ang(t)) * r];
  const [nx, ny] = pt(v, 150), [m1x, m1y] = pt(mark, 176), [m2x, m2y] = pt(mark, 130), [bx1, by1] = pt(1, 176), [bx2, by2] = pt(1, 130);
  return <g opacity={o}>
    <path d={`M${x - 190},${y} A190,190 0 0 1 ${x + 190},${y} Z`} fill="#f2ead6" stroke={F.brassD} strokeWidth={8} />
    {Array.from({length: 23}, (_, i) => { const [a, b] = pt(i / 20.5 * 1.12, 180), [c, d] = pt(i / 20.5 * 1.12, i % 5 ? 168 : 158); return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#6b5a3a" strokeWidth={3} />; })}
    <line x1={bx1} y1={by1} x2={bx2} y2={by2} stroke="#2a2116" strokeWidth={6} strokeDasharray="6 5" />
    <Tx x={bx1 + 6} y={by1 - 12} s={24} w={700} c="#2a2116" a="start">tears</Tx>
    <line x1={m1x} y1={m1y} x2={m2x} y2={m2y} stroke={C.red} strokeWidth={10} />
    <line x1={x} y1={y} x2={nx} y2={ny} stroke="#2a2116" strokeWidth={7} strokeLinecap="round" />
    <circle cx={x} cy={y} r={14} fill={F.brassD} />
    <Tx x={x} y={y + 44} s={26} w={700}>strain on the sail</Tx>
  </g>;
};
export const S0202: React.FC = () => {
  const S = useS();
  const B = useBaked(() => bakeTear());
  // three takes; each maps scene frames onto the one baked run
  const take = S.on('room') ? 3 : S.on('whyhalf') ? 2 : 1;
  const z = B?.z ?? [0], zT = B?.zTear ?? 1, tear = B?.tearAt ?? 1;
  const kHalf = kAt(z, 0.5 * zT, tear), kHigh = kAt(z, 0.9 * zT, tear), kLate3 = kAt(z, 0.62 * zT, tear);
  let k = 0, mark = 0.5, late = 0;
  if (take === 1) k = Math.round(mix(0, kHalf, seg(S.f, S.at('overflow'), S.at('aborts'))));
  else if (take === 2) {
    mark = mix(0.5, 0.9, S.ease('whyhalf', 20)); const t0 = S.at('whyhalf', 24), tl = S.at('late');
    k = S.f < tl ? Math.round(mix(0, kHigh, seg(S.f, t0, tl))) : Math.min(B ? B.frames.length - 1 : 0, kHigh + Math.round((S.f - tl) * 0.9));
    late = S.f < tl ? 0 : Math.min(12, (S.f - tl) / 5);
  } else {
    mark = mix(0.9, 0.5, S.ease('room', 20)); const t0 = S.at('room', 20);
    const kr = Math.round(mix(0, kHalf, seg(S.f, t0, t0 + 70)));
    k = S.f < t0 + 70 ? kr : Math.round(mix(kHalf, kLate3, seg(S.f, t0 + 70, t0 + 120)));
    late = S.f < t0 + 70 ? 0 : Math.min(8, (S.f - t0 - 70) / 6);
  }
  const fr = B ? B.frames[Math.min(k, B.frames.length - 1)] : null;
  const strain = Math.min(1.12, (z[Math.min(k, z.length - 1)] ?? 0) / zT);
  const torn = take === 2 && k >= tear;
  const nLines = Math.min(40, 1 + Math.floor(k / 4)), nLate = Math.floor(late);
  const black = S.on('aborts') && !S.on('whyhalf') ? 1 : 0;
  const centre: V3 = fr ? (() => { let best: V3 = [0, 0, 0], bd = 9; for (const q of fr) for (let i = 0; i < q.v.length; i += 3) { const d = Math.hypot(q.v[i], q.v[i + 1]); if (d < bd) { bd = d; best = [q.v[i], q.v[i + 1], q.v[i + 2]]; } } return best; })() : [0, 0, 0];
  return <>
    <FieldBg hy={760} id="s0202" />
    {fr ? <Stage3D p={SAIL_CAM} look={[0, -0.6, -0.3]} fov={40} w={1060} h={1080} shadows={false} style={{left: 860}}>
      <ambientLight intensity={0.6} />
      {fr.map((q, i) => <SoftMesh key={i} v={q.v} i={q.i} c={F.kite} keep={keepDiamond} rough={0.6} />)}
      <mesh position={[0, 0, 0.03]}><boxGeometry args={[0.05, SAIL.s, 0.05]} /><meshStandardMaterial color={F.spar} /></mesh>
      <mesh position={[0, 0, 0.03]}><boxGeometry args={[SAIL.s, 0.05, 0.05]} /><meshStandardMaterial color={F.spar} /></mesh>
      {Array.from({length: nLines + nLate}, (_, i) => { const isLate = i >= nLines; const e = LINE_ENDS[i % LINE_ENDS.length]; const pts = [centre, [mix(centre[0], e[0], 0.5), mix(centre[1], e[1], 0.5) - 0.2, mix(centre[2], e[2], 0.5)], e].map(p => new THREE.Vector3(...p));
        return <line key={i}><bufferGeometry attach="geometry" onUpdate={(g: THREE.BufferGeometry) => g.setFromPoints(pts)} /><lineBasicMaterial attach="material" color={isLate ? C.orange : F.line} /></line>; })}
    </Stage3D> : null}
    <Sv>
      <Gauge x={300} y={950} v={strain} mark={mark} />
      {torn ? <Tx x={1390} y={190} s={40} w={800} c={C.red} o={S.lin(S.at('late') + (tear - kHigh) / 0.9, 10)}>torn: the count wrapped</Tx> : null}
      {take >= 2 && late > 0 ? <Tx x={1390} y={240} s={28} w={700} c={C.orange}>late clones, still arriving</Tx> : null}
    </Sv>
    <RustCard code={code.OVF} x={60} y={140} s={26} at="checks" hl={[...ordHl(code.OVF, 'checks'), {line: 0, at: 'checks', from: 52, to: 67, color: C.gold}]} />
    {S.on('whyhalf') ? <>
      <TerminalCard x={60} y={310} s={26} at="whyhalf" d={4} cmd="" title="count set directly" lines={code.OVF_OUT.map(t => ({t, c: C.green}))} />
      <div style={{position: 'absolute', left: 60, top: 450, padding: '6px 18px', borderRadius: 10, background: C.red, color: '#1b0d0d', fontFamily: FONT, fontSize: 30, fontWeight: 800, opacity: S.lin('whyhalf', 10, 14)}}>next clone: process aborted</div>
    </> : null}
    {S.on('rate') ? <div style={{position: 'absolute', left: 60, top: 530, width: 780, color: C.text, fontFamily: FONT, fontSize: 32, fontWeight: 600, lineHeight: 1.5}}>
      <div style={{opacity: S.lin('rate', 12)}}><span style={{fontFamily: MONO, color: C.gold}}>1.65 ns</span> per forgotten clone</div>
      <div style={{opacity: S.lin('years', 12)}}>half of <span style={{fontFamily: MONO}}>usize::MAX</span> ≈ <span style={{fontFamily: MONO, color: C.gold}}>480 years</span></div>
      <div style={{opacity: S.lin('secs', 12)}}>half of a 32-bit counter ≈ <span style={{fontFamily: MONO, color: C.red}}>3.5 s</span></div>
    </div> : null}
    <Note x={64} y={690} w={760} at="rate" d={20}>measured on one ARM64 laptop; the rest computed from it</Note>
    <Illus x={1700} y={960} />
    {black ? <div style={{position: 'absolute', inset: 0, background: '#000'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'center', fontFamily: MONO, fontSize: 40, color: C.red, opacity: S.lin('aborts', 8, 14)}}>process aborted</div>
    </div> : null}
  </>;
};

// ---------------------------------------------------------------- S2-3 brick by brick (Rapier voxels)
type VoxBake = {post: boolean[]; bricks: {p: V3; q: [number, number, number, number]}[][]; rubble: {p: V3; q: [number, number, number, number]}[][]; kite: V3[]};
const VS = 0.25, PX = 2, PY = 9, PZ = 2; // the post: 2 x 9 x 2 voxels
const bakeVox = (key: string, outs: number[], fall: number, sweep: number, total: number) => once('vox' + key, async (): Promise<VoxBake> => {
  const w = await world0(-9.81);
  w.createCollider(R.ColliderDesc.cuboid(30, 0.5, 30).setTranslation(0, -0.5, 0).setFriction(0.8));
  const coords: number[] = []; for (let x = 0; x < PX; x++) for (let y = 0; y < PY; y++) for (let z = 0; z < PZ; z++) coords.push(x, y, z);
  const postBody = w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(-PX * VS / 2, 0, -PZ * VS / 2));
  const post = w.createCollider(R.ColliderDesc.voxels(new Int32Array(coords), {x: VS, y: VS, z: VS}), postBody);
  const top = PY * VS;
  const bricks = [0, 1, 2].map(i => { const b = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(0, top + 0.16 + i * 0.32, 0)); w.createCollider(R.ColliderDesc.cuboid(0.3, 0.15, 0.3).setFriction(0.9).setRestitution(0.05), b); return b; });
  const filled = new Array(PX * PY * PZ).fill(true);
  const rub: R.RigidBody[] = []; let kite: V3 = [1.4, top + 1.9, -1.2], kv = 0;
  const sweeper = w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(-8, 1, 0));
  w.createCollider(R.ColliderDesc.cuboid(0.7, 2, 4), sweeper);
  const out: VoxBake = {post: [], bricks: [], rubble: [], kite: []};
  const snap = (b: R.RigidBody) => { const p = b.translation(), q = b.rotation(); return {p: [p.x, p.y, p.z] as V3, q: [q.x, q.y, q.z, q.w] as [number, number, number, number]}; };
  const gone = new Set<number>();
  for (let f = 0; f < total; f++) {
    outs.forEach((o, n) => { if (f === o) { const idx = [1, 0, 2][n]; w.removeRigidBody(bricks[idx]); gone.add(idx); } });
    if (f === fall) {
      // the post comes apart: every voxel is cleared and becomes a loose block
      let i = 0;
      for (let x = 0; x < PX; x++) for (let y = 0; y < PY; y++) for (let z = 0; z < PZ; z++, i++) {
        post.setVoxel(x, y, z, false); filled[i] = false;
        const b = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(-PX * VS / 2 + (x + 0.5) * VS, (y + 0.5) * VS, -PZ * VS / 2 + (z + 0.5) * VS)
          .setLinvel((x - 0.5) * 0.8 + 0.4, 0, (z - 0.5) * 0.8).setAngvel({x: (rnd('ra' + i) - 0.5) * 3, y: 0, z: (rnd('rb' + i) - 0.5) * 3}));
        w.createCollider(R.ColliderDesc.cuboid(VS / 2 * 0.96, VS / 2 * 0.96, VS / 2 * 0.96).setFriction(0.7), b); rub.push(b);
      }
      const b0 = postBody; void b0;
    }
    if (f > fall) { kv += 0.02; kite = [kite[0] + 0.03, Math.max(0.15, kite[1] - kv), kite[2]]; }
    if (f >= sweep) { const t = (f - sweep) / 110; sweeper.setNextKinematicTranslation({x: -8 + t * 22, y: 1, z: 0}); if (f > sweep) kite = [Math.max(kite[0], -8 + t * 22 + 0.4), kite[1], kite[2]]; }
    out.post.push(filled.some(Boolean)); out.bricks.push(bricks.map((b, i) => gone.has(i) ? {p: [0, -99, 0] as V3, q: [0, 0, 0, 1] as [number, number, number, number]} : snap(b))); out.rubble.push(rub.map(snap)); out.kite.push(kite);
    for (let k = 0; k < SUB; k++) w.step();
  }
  w.free();
  return out;
});
export const S0203: React.FC = () => {
  const S = useS();
  const outs = [S.at('drop', 30), S.at('drop', 90), S.at('zero', 8)], fall = S.at('zero', 30), sweep = S.at('raw', 20), total = Math.min(S.dur, S.at('raw', 120));
  const B = useBaked(() => bakeVox(`${outs.join(',')}-${fall}-${sweep}`, outs, fall, sweep, total));
  const k = Math.min(S.f, total - 1);
  const count = 3 - outs.filter(o => S.f >= o).length;
  const vox: V3[] = []; for (let x = 0; x < PX; x++) for (let y = 0; y < PY; y++) for (let z = 0; z < PZ; z++) vox.push([-PX * VS / 2 + (x + 0.5) * VS, (y + 0.5) * VS, -PZ * VS / 2 + (z + 0.5) * VS]);
  return <>
    <FieldBg hy={430} id="s0203" />
    {B ? <Stage3D p={[0.8, 2.3, 8.6]} look={[0.8, 2.0, 0]} fov={42} w={960} h={1080}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><shadowMaterial opacity={0.35} /></mesh>
      {B.post[k] ? vox.map((p, i) => <mesh key={i} position={p} castShadow receiveShadow><boxGeometry args={[VS * 0.97, VS * 0.97, VS * 0.97]} /><meshStandardMaterial color={i % 3 ? F.wood : F.woodL} roughness={0.8} /></mesh>) : null}
      {B.rubble[k].map((b, i) => <mesh key={'r' + i} position={b.p} quaternion={b.q} castShadow><boxGeometry args={[VS * 0.93, VS * 0.93, VS * 0.93]} /><meshStandardMaterial color={i % 3 ? F.wood : F.woodL} roughness={0.8} /></mesh>)}
      {B.bricks[k].map((b, i) => <mesh key={'b' + i} position={b.p} quaternion={b.q} castShadow><boxGeometry args={[0.6, 0.3, 0.6]} /><meshStandardMaterial color={F.brass} metalness={0.4} roughness={0.4} /></mesh>)}
      <group position={B.kite[k]} scale={0.6} rotation={[S.f > fall ? -Math.min(1.4, (S.f - fall) * 0.04) : 0, 0, 0.1]}>
        <mesh><shapeGeometry args={[(() => { const sh = new THREE.Shape(); sh.moveTo(0, 0.9); sh.lineTo(0.62, 0.2); sh.lineTo(0, -1.1); sh.lineTo(-0.62, 0.2); sh.closePath(); return sh; })()]} /><meshStandardMaterial color={F.kite} side={THREE.DoubleSide} /></mesh>
      </group>
      {B.post[k] ? <mesh position={[0, PY * VS + 0.08, 0.32]}><torusGeometry args={[0.14, 0.03, 10, 24]} /><meshStandardMaterial color={F.brass} metalness={0.8} roughness={0.3} /></mesh> : null}
    </Stage3D> : null}
    <Sv><Dial x={780} y={300} v={count} label="lines" r={58} glow={S.on('zero', 8) && !S.on('zero', 30) ? 1 : 0} /></Sv>
    <RustCard code={code.DROP0} x={960} y={180} s={26} at="drop" hl={[{line: lineOf(code.DROP0, 'fetch_sub'), at: 'zero', color: C.gold, out: 'raw'}, {line: lineOf(code.DROP0, 'Box::from_raw'), at: 'raw', color: C.teal}]} />
    {S.on('zero') ? <div style={{position: 'absolute', left: 964, top: 640, width: 900, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, lineHeight: 1.4, opacity: S.lin('zero', 12, 20)}}>
      saw the count go from <span style={{fontFamily: MONO, color: C.gold}}>1</span> to <span style={{fontFamily: MONO, color: C.gold}}>0</span>: owns the block now</div> : null}
    {S.on('raw') ? <div style={{position: 'absolute', left: 964, top: 760, width: 900, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, opacity: S.lin('raw', 12, 10)}}>
      <span style={{fontFamily: MONO, color: C.teal}}>Box::from_raw</span>, then drop: value dropped, memory freed</div> : null}
    <Illus x={60} y={940} />
  </>;
};

// ---------------------------------------------------------------- S2-4 the read that warps (noiseDisplacement)
const LX0 = 200, LX1 = 900, LY = [330, 520, 710];
export const S0204: React.FC = () => {
  const S = useS();
  const ord = S.ease('releases', 30);
  const tx = (t: number) => mix(LX0, LX1, t);
  // A: read then drop. Relaxed: the read drifts late, past B's free; ordered: it sits before A's own release.
  const readT = mix(0.62, 0.2, ord), freeT = 0.52, freeE = 0.9, RW = 130;
  const warp = S.on('reading') ? (1 - S.ease('releases', 26, 10)) * S.lin('frees', 14) : 0;
  const bar = (row: number, a: number, b: number, c: string, t: string, o = 1) => <g opacity={o}>
    <rect x={tx(a)} y={LY[row] - 30} width={tx(b) - tx(a)} height={60} rx={12} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
    <Tx x={(tx(a) + tx(b)) / 2} y={LY[row] + 10} s={26} w={700} f={MONO}>{t}</Tx></g>;
  const relA = 0.42, relC = 0.36, fenceB = 0.5; void 0;
  return <>
    <Sv>
      {['thread A', 'thread C', 'thread B'].map((t, i) => <g key={t}><line x1={LX0} x2={LX1} y1={LY[i]} y2={LY[i]} stroke={rgba(C.text, 0.25)} strokeWidth={3} /><Tx x={LX0 - 16} y={LY[i] + 10} s={26} a="end" c={[TH.A, TH.C, TH.B][i]} w={700}>{t}</Tx></g>)}
      <Tx x={(LX0 + LX1) / 2} y={230} s={26} c={C.dim}>time →</Tx>
      {bar(1, 0.06, 0.24, TH.C, 'read')}
      {bar(0, relA, relA + 0.12, TH.A, 'drop')}
      {bar(1, relC, relC + 0.12, TH.C, 'drop')}
      {bar(2, freeT, freeE, C.red, 'last drop: free')}
      {/* B's free reaches across every lane while it runs */}
      <rect x={tx(freeT)} y={LY[0] - 60} width={tx(freeE) - tx(freeT)} height={LY[2] - LY[0] + 90} fill={rgba(C.red, 0.07)} stroke={rgba(C.red, 0.4)} strokeDasharray="8 8" strokeWidth={2} />
      {S.on('releases') ? <g opacity={S.lin('releases', 12)}>
        {[[relA, 0], [relC, 1]].map(([t, r]) => <g key={r}><rect x={tx(t) - 8} y={LY[r] - 44} width={16} height={88} rx={4} fill={O.rel} /><Tx x={tx(t)} y={LY[r] - 54} s={24} c={O.rel} w={700}>release</Tx></g>)}
      </g> : null}
      {S.on('acquires') ? <g opacity={S.lin('acquires', 12)}>
        <rect x={tx(fenceB) - 9} y={LY[2] - 48} width={18} height={96} rx={4} fill={O.acq} /><Tx x={tx(fenceB)} y={LY[2] + 82} s={24} c={O.acq} w={700}>acquire</Tx>
        {[[relA, 0], [relC, 1]].map(([t, r]) => <Draw key={r} d={`M${tx(t) + 8},${LY[r] + 44} C${tx(t) + 80},${LY[r] + 140} ${tx(fenceB) - 80},${LY[2] - 140} ${tx(fenceB) - 9},${LY[2] - 40}`} p={S.ease('acquires', 24, 6 + r * 8)} c={O.rel} w={5} />)}
      </g> : null}
    </Sv>
    {/* A's read of the value: it warps while it sits over freed memory */}
    <Fx x={tx(readT) - 20} y={LY[0] - 50} w={RW + 40} h={100}
      effects={warp > 0.02 ? [noiseDisplacement({center: [0.5, 0.5], radius: 0.9, strength: 26 * warp, grainSize: 6, seed: Math.floor(S.f / 3)})] : []}>
      <div style={{position: 'absolute', left: 20, top: 20, right: 20, bottom: 20, borderRadius: 12, background: rgba(TH.A, 0.25), border: `3px solid ${TH.A}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>read 42</div>
    </Fx>
    {S.on('reading') && !S.on('releases') ? <div style={{position: 'absolute', left: 60, top: 840, width: 860, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.red, opacity: S.lin('frees', 12)}}>
      all relaxed: A's read can land after B frees the memory</div> : null}
    {S.on('acquires') ? <div style={{position: 'absolute', left: 60, top: 840, width: 860, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: S.lin('acquires', 12, 20)}}>
      every release before the fence: A's read happens before the free</div> : null}
    <RustCard code={code.DROP1} x={870} y={200} s={26} at="releases" hl={[...ordHl(code.DROP1, 'releases', ['Release']), ...ordHl(code.DROP1, 'acquires', ['Acquire']), {line: lineOf(code.DROP1, 'fence'), at: 'fence', color: O.acq}]} />
    <Illus x={60} y={940} />
  </>;
};

// ---------------------------------------------------------------- S2-5 the landing patch (Matter.js sensor + flip counter)
const PATCH = {x: 520, y: 880, w: 360};
export const S0205: React.FC = () => {
  const S = useS();
  const f0 = S.at('other'), f1 = S.at('dropit');
  const N = Math.max(1, S.at('passes') - f0 + 60);
  const res = useMemo(() => {
    let hitAt = -1;
    const snaps = bakeMatter(N, (e) => {
      e.gravity.y = 1;
      const kite = Matter.Bodies.polygon(PATCH.x, 380, 4, 60, {frictionAir: 0.04, density: 0.002, angle: 0});
      const ground = Matter.Bodies.rectangle(960, 960, 3000, 40, {isStatic: true});
      const patch = Matter.Bodies.rectangle(PATCH.x, PATCH.y + 20, PATCH.w, 60, {isStatic: true, isSensor: true});
      const hands = [{x: 180, y: 780}, {x: 860, y: 780}];
      const lines = hands.map(h => Matter.Constraint.create({bodyA: kite, pointA: {x: 0, y: 40}, pointB: h, stiffness: 0.02, damping: 0.1, length: Math.hypot(h.x - PATCH.x, h.y - 420) * 0.98}));
      Matter.Composite.add(e.world, [kite, ground, patch, ...lines]);
      let wind = 1;
      Matter.Events.on(e, 'collisionStart', (ev: any) => { for (const p of ev.pairs) if ((p.bodyA === patch || p.bodyB === patch) && hitAt < 0) hitAt = cur; });
      let cur = 0;
      return {track: [kite], each: (k: number) => {
        cur = k;
        if (k === 0) { /* the first line is let go on "other" */ }
        if (k === 1) Matter.Composite.remove(e.world, lines[0]);
        if (k === f1 - f0) { Matter.Composite.remove(e.world, lines[1]); wind = 0; }
        if (wind) Matter.Body.applyForce(kite, kite.position, {x: 0, y: -kite.mass * 0.0013});
      }};
    }, 4);
    return {snaps, hitAt};
  }, [N, f0, f1]);
  const k = S.f - f0;
  const kp = k < 0 ? {x: PATCH.x, y: 380, a: 0} : snapAt(res.snaps, k)[0];
  const lineA = k < 1, lineB = S.f < f1;
  const flipped = res.hitAt >= 0 && k >= res.hitAt;
  const flipP = res.hitAt >= 0 ? cl01((k - res.hitAt) / 8) : 0;
  return <>
    <FieldBg hy={560} id="s0205" />
    <Sv>
      <rect x={PATCH.x - PATCH.w / 2} y={PATCH.y} width={PATCH.w} height={50} rx={25} fill={rgba(C.gold, 0.18)} stroke={rgba(C.gold, 0.7)} strokeDasharray="10 8" strokeWidth={3} />
      <Tx x={PATCH.x} y={PATCH.y + 90} s={24} c={C.dim}>landing patch</Tx>
      <Flyer x={150} y={930} c={TH.A} up={lineA ? 1 : 0.1} />
      <Flyer x={830} y={930} c={TH.B} face={-1} up={lineB ? 1 : 0.1} />
      {lineA ? <KLine pts={[handAt(150, 930), [kp.x, kp.y + 40]]} c={TH.A} w={3} /> : null}
      {lineB ? <KLine pts={[[830 - 34, 930 - 166], [kp.x, kp.y + 40]]} c={TH.B} w={3} /> : null}
      <g transform={`rotate(${kp.a * 57.3 + 45 - 45} ${kp.x} ${kp.y})`}><Kite x={kp.x} y={kp.y} s={0.6} /></g>
      {/* the flip counter on its peg */}
      <g transform="translate(1000,820)">
        <rect x={-6} y={0} width={12} height={130} fill={F.woodD} />
        <rect x={-70} y={-120} width={140} height={130} rx={10} fill={F.wood} stroke={F.woodD} strokeWidth={4} />
        <rect x={-54} y={-104} width={108} height={98} rx={6} fill="#f2ead6" />
        <g transform={`translate(0,-55) scale(1,${flipped ? Math.abs(Math.cos(flipP * Math.PI)) : 1})`}>
          <text x={0} y={30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={84} fill="#2a2116">{flipped && flipP > 0.5 ? 1 : 0}</text>
        </g>
        <Tx x={0} y={170} s={24} c={C.text}>drops</Tx>
      </g>
    </Sv>
    <RustCard code={code.DETECT} x={1160} y={130} s={26} at="test" out="other" />
    <RustCard code={code.TEST_TRIM} x={1160} y={130} s={26} at="other" out="stress" hl={[{line: lineOf(code.TEST_TRIM, 'load(Relaxed), 0'), at: 'other', d: 30, color: C.teal}, {line: lineOf(code.TEST_TRIM, 'drop(y)'), at: 'dropit', color: C.gold}, {line: lineOf(code.TEST_TRIM, 'load(Relaxed), 1'), at: 'dropit', d: 20, color: C.teal}]} />
    <Illus x={1160} y={88} t="trimmed" at="other" out="stress" />
    <TerminalCard x={1160} y={620} s={26} at="passes" cmd="" title="test" lines={code.PASSED.map(t => ({t, c: C.green}))} />
    <TerminalCard x={790} y={150} s={26} at="stress" d={8} cmd="" title="stress test" lines={code.STRESS.map((t, i) => ({t, c: C.green, at: i ? 'once' : 'stress', d: i ? 0 : 14}))} />
    <Illus x={60} y={140} />
  </>;
};
