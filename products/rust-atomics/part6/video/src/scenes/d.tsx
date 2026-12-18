// S4 weak pointers
import React, {useMemo} from 'react';
import {hierarchy, pack, treemap} from 'd3-hierarchy';
import {outline} from '@remotion/effects/outline';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {rings} from '@remotion/effects/rings';
import {C, FONT, MONO, rgba, useS, TH, O, F, mix, seg, cl01, Sv, Tx, FieldBg, Kite, KLine, Stake, Flyer, handAt, ringAt, TagS, lineOf, ordHl, Dial, Draw, calmF, rnd} from '../world';
import {Illus, Note, Fx} from '../series';
import {RustCard, TerminalCard} from '../rustkit';
import {Ring} from '../kit';
import {Stage3D, Matter, bakeMatter, snapAt, useBaked, once, project, THREE, type V3} from '../lib3d';
import {R, world0, SUB} from '../soft';
import {Stake3D, Kite3D, Line3D, RING_Y} from '../field3d';
import * as code from '../code';

// ---------------------------------------------------------------- S4-1 kites that fall (D3 pack → Matter.js)
type PN = {name: string; v?: number; children?: PN[]};
const TREE: PN = {name: 'root', children: [{name: 'a', children: [{name: 'a1', v: 1}]}, {name: 'b', children: [{name: 'b1', v: 1}]}]};
const PACK = (() => { const h = hierarchy(TREE).sum(d => d.v ?? 0); return pack<PN>().size([620, 620]).padding(26)(h).descendants().map(n => ({x: n.x + 650, y: n.y + 120, r: n.depth === 2 ? n.r * 0.5 : n.r, depth: n.depth, name: n.data.name, parent: n.parent?.data.name})); })();
const GROUND_Y = 960;
const fallBake = (dropRoot: boolean) => bakeMatter(150, (e) => {
  e.gravity.y = 1;
  const ground = Matter.Bodies.rectangle(960, GROUND_Y + 30, 3000, 60, {isStatic: true, friction: 0.6});
  const bodies = PACK.filter(n => dropRoot || n.depth > 0).map((n, i) => Matter.Bodies.circle(n.x, n.y, n.r, {restitution: 0.25, friction: 0.5, frictionAir: 0.01, collisionFilter: {group: -1}, angle: 0}));
  bodies.forEach((b, i) => Matter.Body.setAngularVelocity(b, (rnd('pk' + i) - 0.5) * 0.06));
  Matter.Composite.add(e.world, [ground, ...bodies]);
  return {track: bodies};
}, 4);
/** A kite seen from below, inside its pack circle. */
const KiteDisc: React.FC<{x: number; y: number; r: number; a?: number; o?: number; root?: boolean; cut?: number}> = ({x, y, r, a = 0, o = 1, root, cut = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${a * 57.3})`} opacity={o}>
    <circle r={r} fill={root ? rgba(F.kite, 0.12) : rgba(F.kite, 0.85)} stroke={root ? F.kiteL : F.kiteD} strokeWidth={root ? 5 : 4} strokeDasharray={cut > 0 ? `${(1 - cut) * 40} ${cut * 40 + 1}` : undefined} />
    {!root ? <><path d={`M0,${-r * 0.8} L${r * 0.55},0 L0,${r * 0.8} L${-r * 0.55},0 Z`} fill={F.kiteL} opacity={0.6} /><line x1={0} y1={-r * 0.8} x2={0} y2={r * 0.8} stroke={F.spar} strokeWidth={3} /><line x1={-r * 0.55} y1={0} x2={r * 0.55} y2={0} stroke={F.spar} strokeWidth={3} /></> : null}
  </g>
);
export const S0401: React.FC = () => {
  const S = useS();
  const B1 = useMemo(() => fallBake(false), []), B2 = useMemo(() => fallBake(true), []);
  const take2 = S.on('back');
  const k1 = S.f - S.at('dropnode', 14), k2 = S.f - S.at('weak', 10);
  const turn = take2 && S.on('nothing') ? (calmF(S) - S.at('nothing')) * 0.004 : 0;
  const root = PACK[0];
  const rot = (x: number, y: number): [number, number] => { const dx = x - root.x, dy = y - root.y, c = Math.cos(turn), s = Math.sin(turn); return [root.x + dx * c - dy * s, root.y + dx * s + dy * c]; };
  const flyer = {x: 260, y: 980};
  const holding = take2 ? !S.on('hold', 40) : !S.on('dropnode');
  const kids = PACK.filter(n => n.depth > 0);
  let drawn: {x: number; y: number; r: number; a: number; root?: boolean; name: string}[];
  if (!take2) drawn = k1 < 0 ? PACK.map(n => ({...n, a: 0, root: n.depth === 0})) : [{...root, a: 0, root: true}, ...kids.map((n, i) => ({...n, ...{x: snapAt(B1, k1)[i].x, y: snapAt(B1, k1)[i].y}, a: snapAt(B1, k1)[i].a}))];
  else drawn = k2 < 0 ? PACK.map(n => { const [x, y] = rot(n.x, n.y); return {...n, x, y, a: turn, root: n.depth === 0}; }) : PACK.map((n, i) => ({...n, x: snapAt(B2, k2)[i].x, y: snapAt(B2, k2)[i].y, a: snapAt(B2, k2)[i].a, root: n.depth === 0}));
  const rootCut = !take2 ? S.lin('dropnode', 14) : 0;
  const reset = take2 ? S.lin('back', 14) : 1;
  return <>
    <FieldBg hy={-10} id="s0401" />
    <Sv>
      <rect x={0} y={GROUND_Y} width={1920} height={120} fill={F.grassD} />
      {holding ? <KLine pts={[handAt(flyer.x, flyer.y, 0.8), [drawn[0].x - root.r * 0.6, drawn[0].y + root.r * 0.75]]} c={TH.A} w={3.5} /> : null}
      <Flyer x={flyer.x} y={flyer.y} s={0.8} c={TH.A} up={holding ? 1 : 0.1} />
      {drawn.map((n, i) => <KiteDisc key={n.name} x={n.x} y={n.y} r={n.r} a={n.a} root={n.root} cut={n.root ? rootCut : 0} o={(n.root && !take2 && S.on('dropnode') ? 1 - S.lin('dropnode', 12, 10) : 1) * (take2 && !S.on('back', 14) ? reset : 1)} />)}
      {/* take two: each child is tied back up to the root; on "weak" the ties become dotted tags */}
      {take2 ? kids.filter(n => n.depth === 1).map(n => { const c = drawn.find(d => d.name === n.name)!, r0 = drawn[0]; const weak = S.on('weak');
        return <path key={n.name} d={`M${c.x},${c.y - c.r} Q${(c.x + r0.x) / 2},${r0.y - r0.r - 40} ${r0.x},${r0.y - r0.r + 8}`} stroke={weak ? F.string : C.gold} strokeWidth={4} fill="none" strokeDasharray={weak ? '6 8' : undefined} opacity={S.lin('back', 14, 10)} />; }) : null}
    </Sv>
    {!take2 ? <div style={{position: 'absolute', left: 1340, top: 200, width: 520, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, opacity: S.lin('trees', 12)}}>a tree: each node holds its children</div> : null}
    {take2 ? <div style={{position: 'absolute', left: 1340, top: 200, width: 520, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.gold, opacity: S.lin('back', 12, 10)}}>each child holds an <span style={{fontFamily: MONO}}>Arc</span> back to its parent</div> : null}
    {S.on('nothing') ? <div style={{position: 'absolute', left: 1340, top: 330, width: 520, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, opacity: S.lin('nothing', 12)}}>held up by nobody: nothing is freed</div> : null}
    <TerminalCard x={60} y={130} s={26} at="nothing" d={60} cmd="" title="cycle" lines={code.CYCLE_OUT.map((t, i) => ({t, c: C.green, at: i ? 'weak' : 'nothing', d: i ? 10 : 70}))} />
    <Illus x={1700} y={940} />
  </>;
};

// ---------------------------------------------------------------- S4-2 only the outline (outline effect)
export const S0402: React.FC = () => {
  const S = useS();
  const SX = 960, SY = 900, KX = 1000, KY = 300;
  const take2 = S.on('none');
  const walk = take2 ? S.ease('none', 30) : S.ease('upgrade', 40);
  const HX = mix(1700, SX + 90, walk);
  const fill = !take2 ? S.ease('upgrade', 20, 40) : 0;
  const clip = !take2 && S.on('upgrade', 56);
  return <>
    <FieldBg hy={640} id="s0402" />
    <Sv>
      <Stake x={SX} y={SY} s={0.9} dials={false} />
      <TagS x={SX + 40} y={SY - 70} sx={SX + 8} sy={SY - 100} t="Weak" s={1.2} />
      {clip ? <KLine pts={[handAt(HX, SY + 40, 1), ringAt(SX, SY, 0.9), [KX, KY + 60]]} c={TH.B} w={3.5} p={S.ease('upgrade', 16, 56)} /> : null}
      <Flyer x={HX} y={SY + 40} c={TH.B} face={-1} up={clip ? 1 : 0.2} walk={walk < 1 ? walk * 6 : 0} />
    </Sv>
    {/* the kite as the tag sees it: only an outline, until an upgrade fills it */}
    <Fx x={KX - 260} y={KY - 220} w={520} h={460} effects={[outline({width: 2, color: F.kite, opacity: 1})]}>
      <svg width={520} height={460} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M260,64 L372,181 L260,415 L148,181 Z" fill="none" stroke={F.kite} strokeWidth={2} />
      </svg>
    </Fx>
    {fill > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: fill}}><Kite x={KX} y={KY} s={1.3} /></svg> : null}
    <RustCard code={'pub struct Weak<T> { … }\n' + code.UPG_SIG + ' … }'} x={60} y={130} s={28} at="weak" hl={[{line: 1, at: 'upgrade', from: 25, to: 39, color: C.teal}]} />
    {S.on('upgrade', 56) && !take2 ? <div style={{position: 'absolute', left: KX + 200, top: KY - 40, fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.green, opacity: S.lin('upgrade', 10, 60)}}>Some(Arc)</div> : null}
    {take2 ? <div style={{position: 'absolute', left: KX + 200, top: KY - 40, fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.red, opacity: S.lin('none', 10, 30)}}>None</div> : null}
    {take2 ? <div style={{position: 'absolute', left: 60, top: 330, width: 700, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: S.lin('none', 12, 40)}}>the kite is already packed: nothing to fill</div> : null}
    <Illus x={60} y={940} />
  </>;
};

// ---------------------------------------------------------------- S4-3 the block, shaken (D3 treemap → Rapier blocks)
const TM = (() => { const h = hierarchy<{n: string; v?: number; children?: any[]}>({n: 'block', children: [{n: 'Arcs', v: 8}, {n: 'Arcs + Weaks', v: 8}, {n: 'Option<u64>', v: 16}]}).sum(d => d.v ?? 0);
  return treemap<{n: string; v?: number}>().size([3.6, 1.8]).paddingInner(0.1)(h).leaves().map(l => ({n: l.data.n, v: l.data.v!, x0: l.x0 - 1.8, x1: l.x1 - 1.8, z0: l.y0 - 0.9, z1: l.y1 - 0.9})); })();
const BH = 2.4; // block height
type BlockBake = {frames: {p: V3; q: [number, number, number, number]}[][]; ground: number[]; sizes: V3[]};
const bakeBlock = (key: string, s1: number, s2: number, total: number) => once('blk' + key, async (): Promise<BlockBake> => {
  const w = await world0(-9.81);
  const g = w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased());
  w.createCollider(R.ColliderDesc.cuboid(12, 0.5, 12).setTranslation(0, -0.5, 0).setFriction(0.9), g);
  const bodies: R.RigidBody[] = [], sizes: V3[] = [];
  for (const t of TM) {
    const wx = t.x1 - t.x0, wz = t.z1 - t.z0;
    if (t.n === 'Option<u64>') {
      // the data block: many loose bytes, stacked
      const nx = 4, ny = 4, nz = 2, cx = wx / nx, cy = BH / ny, cz = wz / nz;
      for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) for (let c = 0; c < nz; c++) {
        const bd = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(t.x0 + (a + 0.5) * cx, (b + 0.5) * cy, t.z0 + (c + 0.5) * cz));
        w.createCollider(R.ColliderDesc.cuboid(cx / 2 * 0.97, cy / 2 * 0.97, cz / 2 * 0.97).setFriction(0.25), bd); bodies.push(bd); sizes.push([cx * 0.97, cy * 0.97, cz * 0.97]);
      }
    } else {
      const bd = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation((t.x0 + t.x1) / 2, BH / 2, (t.z0 + t.z1) / 2));
      w.createCollider(R.ColliderDesc.cuboid(wx / 2, BH / 2, wz / 2).setFriction(0.6).setDensity(3), bd); bodies.push(bd); sizes.push([wx, BH, wz]);
    }
  }
  const frames: BlockBake['frames'] = [], ground: number[] = [];
  const nData = bodies.length - 2;
  for (let f = 0; f < total; f++) {
    let gx = 0;
    if (f >= s1 && f < s1 + 24) gx = Math.sin((f - s1) * 1.4) * 0.08 * (1 - (f - s1) / 24);
    if (f >= s2 && f < s2 + 40) gx = Math.sin((f - s2) * 1.1) * 0.22 * (1 - (f - s2) / 40);
    if (f === s1) bodies.forEach((b, i) => { if (i >= 2) { const m = b.mass(); b.applyImpulse({x: m * (rnd('i1' + i) - 0.5) * 1.6, y: m * 0.6, z: m * (rnd('j1' + i) - 0.5) * 1.6}, true); b.applyTorqueImpulse({x: m * (rnd('t1' + i) - 0.5) * 0.15, y: 0, z: m * (rnd('u1' + i) - 0.5) * 0.15}, true); } });
    if (f === s2) bodies.forEach((b, i) => { const m = b.mass(); if (i < 2) b.applyImpulseAtPoint({x: m * 2.2, y: 0, z: m * (i ? 1 : -1) * 0.8}, {x: b.translation().x, y: BH, z: b.translation().z}, true); else b.applyImpulse({x: m * (rnd('i2' + i) + 0.5) * 3, y: m * 2, z: m * (rnd('j2' + i) - 0.5) * 3}, true); });
    for (let k = 0; k < SUB; k++) w.step();
    frames.push(bodies.map(b => { const p = b.translation(), q = b.rotation(); return {p: [p.x, p.y, p.z] as V3, q: [q.x, q.y, q.z, q.w] as [number, number, number, number]}; }));
    ground.push(gx); void nData;
  }
  w.free();
  return {frames, ground, sizes};
});
export const S0403: React.FC = () => {
  const S = useS();
  const t0 = S.at('two', 50), s1 = S.at('dropped', 6) - t0, s2 = S.at('freed', 6) - t0, total = Math.min(S.dur - t0, s2 + 120);
  const B = useBaked(() => bakeBlock(`${s1}-${s2}`, s1, s2, total));
  const rise = S.ease('two', 40, 6);
  const k = Math.max(0, Math.min(total - 1, S.f - t0));
  const cols = [O.rlx, C.blue, C.gold];
  const CAM: V3 = [4.2, 5.4, 9.4], LOOK: V3 = [0, 1.0, 0];
  let bi = 0;
  return <>
    <FieldBg hy={-10} id="s0403" />
    {B ? <Stage3D p={CAM} look={LOOK} fov={40} w={860} h={1080}>
      <mesh position={[B.ground[k], -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[24, 24]} /><meshStandardMaterial color="#2f4a2c" roughness={0.95} /></mesh>
      {TM.map((t, i) => <lineSegments key={'o' + i} position={[(t.x0 + t.x1) / 2 + B.ground[k], BH / 2, (t.z0 + t.z1) / 2]}><edgesGeometry args={[new THREE.BoxGeometry(t.x1 - t.x0, BH, t.z1 - t.z0)]} /><lineBasicMaterial color={cols[i]} transparent opacity={S.on('dropped') ? 0.8 : 0} /></lineSegments>)}
      {TM.map((t, i) => { const n = t.n === 'Option<u64>' ? 32 : 1; const out = []; for (let j = 0; j < n; j++, bi++) { const b = S.f < t0 ? {p: [B.frames[0][bi].p[0], B.frames[0][bi].p[1] * rise, B.frames[0][bi].p[2]] as V3, q: [0, 0, 0, 1] as [number, number, number, number]} : B.frames[k][bi]; const sz = B.sizes[bi];
        out.push(<mesh key={bi} position={b.p} quaternion={b.q} scale={[1, S.f < t0 ? Math.max(0.01, rise) : 1, 1]} castShadow receiveShadow><boxGeometry args={sz} /><meshStandardMaterial color={cols[i]} roughness={0.6} /></mesh>); } return out; })}
    </Stage3D> : null}
    <Sv>
      {TM.map((t, i) => <g key={i} opacity={S.lin('two', 12, 40 + i * 6)}><rect x={60} y={140 + i * 46} width={28} height={28} rx={4} fill={cols[i]} /><Tx x={102} y={164 + i * 46} s={28} a="start" w={700} c={C.text}>{t.n}: {t.v} bytes</Tx></g>)}
    </Sv>
    {S.on('dropped') ? <div style={{position: 'absolute', left: 60, top: 860, width: 780, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: S.lin('dropped', 12, 20)}}>{S.on('freed') ? 'second counter at zero: the memory is freed' : 'Arc counter at zero: the value is dropped, the block stays'}</div> : null}
    <RustCard code={code.ARCDATA2} x={880} y={130} s={26} at="two" hl={[{line: 2, at: 'two', color: O.rlx, out: 'cell'}, {line: 4, at: 'dropped', d: 60, color: C.blue, out: 'cell'}, {line: 6, at: 'cell', color: C.gold}]} />
    <RustCard code={code.ARC2} x={880} y={560} s={26} at="contain" />
    <RustCard code={code.WEAK2} x={1340} y={560} s={26} at="contain" d={8} />
    <TerminalCard x={880} y={770} s={26} at="contain" d={30} cmd="" title="size" lines={code.SIZE2.map(t => ({t, c: C.green}))} />
    <Illus x={60} y={940} />
  </>;
};

// ---------------------------------------------------------------- S4-4 the kite comes down, the stake stays (pixelDissolve)
export const S0404: React.FC = () => {
  const S = useS();
  const SX = 360, SY = 900, KX = 300, KY = 300, FX = 120, FY = 980;
  const gone = S.on('arcdrop', 14);
  const dis = S.lin('arcdrop', 40, 14);
  const knot = !S.on('fields', 20);
  const knotFall = S.ease('fields', 24, 20);
  const [rx, ry] = ringAt(SX, SY, 0.9);
  return <>
    <FieldBg hy={540} id="s0404" />
    <Sv>
      <Stake x={SX} y={SY} s={0.9} lines={gone ? 0 : 1} second={knot ? 2 : 1} dialY={SY - 380} glowL={gone && !S.on('arcdrop', 40) ? 1 : 0} glowS={S.on('fields', 20) && !S.on('fields', 50) ? 1 : 0} />
      <TagS x={SX + 40} y={SY - 70} sx={SX + 8} sy={SY - 100} t="Weak" />
      {!gone ? <KLine pts={[handAt(FX, FY, 0.85), [rx, ry], [KX, KY + 60]]} c={TH.A} w={3.5} /> : null}
      {knot ? <g><circle cx={rx - 4} cy={ry + 16} r={9} fill={TH.A} /><path d={`M${rx - 4},${ry + 16} l-8,16 M${rx - 4},${ry + 16} l6,18`} stroke={TH.A} strokeWidth={3} /></g>
        : <g transform={`translate(0,${knotFall * 120})`} opacity={1 - knotFall}><circle cx={rx - 4} cy={ry + 16} r={9} fill={TH.A} /></g>}
      <Flyer x={FX} y={FY} s={0.85} c={TH.A} up={gone ? 0.1 : 1} />
    </Sv>
    {dis < 1 ? <Fx x={KX - 160} y={KY - 160} w={320} h={360} effects={dis > 0 ? [pixelDissolve({progress: dis, columns: 18, rows: 20, seed: 3, feather: 0.2})] : []}>
      <svg width={320} height={360} style={{position: 'absolute', left: 0, top: 0}}><Kite x={160} y={160} s={1} /></svg>
    </Fx> : null}
    <RustCard code={code.WCLONE2} x={700} y={130} s={26} at="weakclone" title="Weak: clone" hl={ordHl(code.WCLONE2, 'weakclone')} />
    <RustCard code={code.ACLONE2} x={700} y={300} s={26} at="arcclone" title="Arc: clone" hl={ordHl(code.ACLONE2, 'arcclone')} />
    <RustCard code={code.WDROP2} x={700} y={510} s={26} at="weakdrop" title="Weak: drop" hl={ordHl(code.WDROP2, 'weakdrop')} />
    <RustCard code={code.ADROP2 + '\n    ' + code.ADROP2_NONE} x={700} y={680} s={26} at="arcdrop" title="Arc: drop" hl={[...ordHl(code.ADROP2, 'arcdrop'), {line: 1, at: 'none', color: C.gold}]} />
    {S.on('fields') ? <div style={{position: 'absolute', left: 704, top: 920, width: 1160, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: S.lin('fields', 12)}}>
      first <span style={{fontFamily: MONO, color: C.teal}}>Drop::drop</span> runs, then each field is dropped</div> : null}
    <Illus x={60} y={140} />
  </>;
};

// ---------------------------------------------------------------- S4-5 the tag on the stake (pause)
export const S0405: React.FC = () => {
  const S = useS();
  const SX = 760, SY = 900, KX = 760, KY = 280, FX = 420, FY = 980;
  const cf = calmF(S);
  const step = S.on('upgraded');
  const HX = step ? SX + 100 : 1180, HY = step ? SY + 60 : 1000;
  const card = cl01((cf - 20) / 300);
  const cx = mix(1150, FX + 70, step ? 0.75 : card * 0.75), cy = mix(820, 720, step ? 0.75 : card * 0.75);
  const flip = step ? S.ease('upgraded', 16, 20) : 0;
  return <>
    <FieldBg hy={560} id="s0405" />
    <Sv>
      <Stake x={SX} y={SY} s={0.9} dials={false} />
      <TagS x={SX + 40} y={SY - 70} sx={SX + 8} sy={SY - 100} t="Weak" />
      <KLine pts={[handAt(FX, FY, 0.85), ringAt(SX, SY, 0.9), [KX, KY + 60]]} c={TH.A} w={3.5} />
      {step ? <KLine pts={[handAt(HX, HY, 0.85), ringAt(SX, SY, 0.9), [KX + 6, KY + 60]]} c={TH.B} w={3.5} p={S.ease('upgraded', 14, 6)} /> : null}
      <Kite x={KX} y={KY} s={1} />
      <Flyer x={FX} y={FY} s={0.85} c={TH.A} />
      {step ? <Flyer x={HX} y={HY} s={0.85} c={TH.B} face={-1} /> : <g transform={`translate(${HX},${HY})`}><ellipse cx={0} cy={4} rx={40} ry={8} fill={rgba('#000000', 0.3)} /><path d="M-30,0 Q-30,-50 0,-60 Q24,-50 26,0 Z" fill={TH.B} /><circle cx={0} cy={-80} r={15} fill={F.skin} /></g>}
      <g transform={`translate(${cx},${cy}) scale(1,${Math.abs(Math.cos(flip * Math.PI)) || 0.02})`}>
        <rect x={-90} y={-36} width={180} height={72} rx={12} fill={C.panel} stroke={flip > 0.5 ? C.red : C.green} strokeWidth={4} />
        <text x={0} y={14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={flip > 0.5 ? C.red : C.green}>{flip > 0.5 ? 'None' : 'Some'}</text>
      </g>
      <Tx x={1180} y={1000 - 110} s={24} c={C.dim} o={step ? 0 : 1}>holds a weak pointer</Tx>
    </Sv>
    <RustCard code={code.GETMUT2_IF} x={60} y={130} s={26} at="second" hl={[{line: 0, at: 'second', from: 14, to: 29, color: C.blue}, ...ordHl(code.GETMUT2_IF, 'second')]} />
    {S.on('stop') && !S.on('upgraded') ? <div style={{position: 'absolute', left: 1000, top: 150, width: 860, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, opacity: S.lin('stop', 12)}}>Weak pointers can't read the value. Why should they stop get_mut?</div> : null}
    <Ring x={1500} y={460} r={64} />
    <TerminalCard x={1060} y={300} s={26} at="upgraded" d={40} cmd="" title="get_mut" lines={code.GETMUT2_OUT.map((t, i) => ({t, c: C.green, at: i ? 'one' : 'upgraded', d: i ? 0 : 50}))} />
    <Illus x={60} y={940} />
  </>;
};

// ---------------------------------------------------------------- S4-6 a clip at the ring (three.js close-up)
export const S0406: React.FC = () => {
  const S = useS();
  const take2 = S.on('ok');
  // take one: the loop reads 1, the last flyer lets go, the exchange fails, reads 0, withdraws
  const slack = !take2 ? S.ease('zero', 40, -20) : 0;
  const kiteY = mix(5.2, 2.6, !take2 ? S.ease('zero', 80, -10) : 0);
  const reach = take2 ? S.ease('ok', 30) : S.ease('read', 24) * (1 - S.ease('zero', 30, 50));
  const fail = !take2 && S.on('zero', 6) && !S.on('zero', 50);
  const ok2 = take2 && S.on('ok', 34);
  const n = take2 ? (ok2 ? 2 : 1) : (S.on('zero', -10) ? 0 : 1);
  const CAM: V3 = [0.5, 1.45, 1.5], LOOK: V3 = [0, 1.45, 0];
  const ring: V3 = [0, RING_Y, 0], kite: V3 = [0.6, kiteY, -6];
  const hand: V3 = [mix(0.9, 0.16, reach), RING_Y + 0.1, mix(0.6, 0.05, reach)];
  const mid: V3 = [(ring[0] + kite[0]) / 2, (ring[1] + kite[1]) / 2 - slack * 0.9, (ring[2] + kite[2]) / 2];
  const lineCol = fail ? C.red : F.line;
  return <>
    <Stage3D p={CAM} look={LOOK} fov={38} w={960} h={1080} style={{left: -140}}>
      <color attach="background" args={['#22324a']} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#2f4a2c" /></mesh>
      <Stake3D />
      <Kite3D p={kite} />
      <Line3D pts={[[-0.6, 1.0, 1.6], ring, mid, kite]} c={lineCol} w={4} />
      {ok2 ? <Line3D pts={[hand, [hand[0] * 0.5, (hand[1] + kite[1]) / 2, -3], kite]} c={TH.B} w={4} /> : null}
      <group position={hand}>
        <mesh><sphereGeometry args={[0.05, 16, 12]} /><meshStandardMaterial color={F.skin} /></mesh>
        <mesh position={[-0.07, 0, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.03, 0.009, 8, 16, Math.PI * (reach > 0.95 && (take2 || !fail) ? 2 : 1.4)]} /><meshStandardMaterial color={F.brass} metalness={0.8} roughness={0.3} /></mesh>
      </group>
    </Stage3D>
    <Sv>
      <Dial x={680} y={200} v={n} label="Arc count" r={54} glow={fail || (take2 && S.on('ok', 34) && !S.on('ok', 60)) ? 1 : 0} />
      {fail ? <Tx x={340} y={990} s={30} w={700} c={C.red}>exchange failed: found 0</Tx> : null}
      {!take2 && S.on('zero', 50) ? <Tx x={340} y={990} s={30} w={700} c={C.text} f={MONO}>return None</Tx> : null}
      {ok2 ? <Tx x={340} y={990} s={30} w={700} c={C.green}>exchange succeeded: 1 → 2</Tx> : null}
    </Sv>
    <RustCard code={code.UPGRADE2} x={790} y={130} s={26} at="adds" out="down" hl={[{line: 1, at: 'read', color: C.teal, out: 'zero'}, {line: 3, at: 'zero', color: C.red, out: 'ok'}, {line: 4, at: 'zero', d: 50, color: C.red, out: 'ok'}, ...ordHl(code.UPGRADE2, 'ok'), {line: lineOf(code.UPGRADE2, 'compare_exchange_weak'), at: 'loop', color: C.gold, out: 'read'}]} />
    <RustCard code={code.DOWNGRADE2} x={790} y={360} s={28} at="down" />
    <Illus x={1700} y={960} />
  </>;
};

// ---------------------------------------------------------------- S4-7 the stake pulled up (rings)
export const S0407: React.FC = () => {
  const S = useS();
  const SX = 760, SY = 520;
  const untie = S.on('stays'), walk = S.ease('stays', 60, 20);
  const pull = S.ease('only', 24), rp = S.lin('only', 60, 10);
  return <>
    <FieldBg hy={300} id="s0407" />
    {/* the ripples where the stake stood */}
    {S.on('only', 8) ? <Fx x={SX - 300} y={SY - 120} w={600} h={240} effects={[rings({colors: ['#8fc27a', '#3d5e36'], center: [0.5, 0.5], thickness: 10, gap: 6, offset: rp * 90, maskToSourceAlpha: true})]} style={{opacity: 1 - seg(rp, 0.6, 1)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(61,94,54,1) 60%, rgba(61,94,54,0) 100%)'}} />
    </Fx> : null}
    <Sv>
      {/* the kite, packed in its bag at the edge */}
      <g transform="translate(240,560)"><rect x={-120} y={-36} width={240} height={72} rx={26} fill="#3c4b5e" stroke="#26303d" strokeWidth={4} /><Tx x={0} y={70} s={24} c={C.dim}>value dropped</Tx></g>
      <g transform={`translate(0,${-pull * 260})`} opacity={1 - seg(pull, 0.6, 1)}><Stake x={SX} y={SY} s={0.9} dials={false} /></g>
      {!untie ? <TagS x={SX + 120} y={SY - 40} sx={SX + 8} sy={SY - 100} t="Weak" /> : null}
      <Flyer x={mix(SX + 170, 1500, walk)} y={SY + 30} s={0.8} c={TH.B} face={walk > 0 ? 1 : -1} walk={walk < 1 ? walk * 6 : 0} />
      {untie ? <g transform={`translate(${mix(SX + 200, 1530, walk)},${SY - 90})`}><path d="M0,0 L18,-14 L78,-14 L78,14 L18,14 Z" fill={F.tag} stroke={F.tagD} strokeWidth={2} /></g> : null}
      {S.on('only', 40) ? <Tx x={SX} y={SY + 100} s={30} w={700} c={C.text} o={S.lin('only', 12, 40)}>allocation freed</Tx> : null}
    </Sv>
    <TerminalCard x={60} y={640} s={26} at={0} d={10} cmd="" title="weak test" lines={[{t: code.PASSED[0], c: C.green, at: 0, d: 20}, ...code.WEAK_OUT.map((t, i) => ({t, c: C.green, at: ['alloc', 'alloc', 'alloc', 'only'][i], d: [10, 50, 90, 20][i]}))]} />
    <Illus x={1700} y={140} />
  </>;
};
