// "Let the compiler drive", first half: S0401 (D3 treemap as Rapier blocks, shaken), S0402, S0403.
import React, {useMemo} from 'react';
// @ts-ignore: d3 ships without types here, and nothing more may be installed
import * as d3 from 'd3';
import R from '@dimforge/rapier3d-compat';
import {loadFont as loadFigtree} from '@remotion/google-fonts/Figtree';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {C, FONT, MONO, H, useS, rgba} from '../kit';
import {RustCard, CompilerMessage, msgGeom, rustGeom, paintRust, ADV} from '../rustkit';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {Fx, Lab, Illus, Tick} from '../motifs';
import {Stage3D, project, useBaked, THREE, V3} from '../gallery';
import {lerp, cl01, smooth, path, mix, Say, mono, Hl} from '../world';
import {E0433, LIB_STRUCT, USE_HELLO, E0599_NEW, E0599_EXEC, NEW_STUB, SPAWN_BOUNDS, EXECUTE_SIG} from '../code';
import {Svg, Arrow} from '../kit';

// ------------------------------------------------------------------ S0401 Error one: no such type
// The finished crate of this video (check/cases/p2_pool/src), each item's area its count of non-blank lines.
type Item = {name: string; v: number; bay: 'main' | 'lib'};
const ITEMS: Item[] = [
  {name: 'main', v: 10, bay: 'main'}, {name: 'handle_connection', v: 20, bay: 'main'},
  {name: 'ThreadPool', v: 4, bay: 'lib'}, {name: 'new', v: 17, bay: 'lib'}, {name: 'execute', v: 7, bay: 'lib'}, {name: 'Worker', v: 16, bay: 'lib'}, {name: 'Job', v: 1, bay: 'lib'},
];
const TW = 12, TD = 6.4;                       // the treemap's size on the table, in world units
const HB = {main: 2.1, lib: 1.0};              // block heights
const TOP = 0;                                  // the table's top surface
type Block = Item & {x0: number; x1: number; z0: number; z1: number};
const useTree = () => useMemo(() => {
  const root = d3.hierarchy({children: [{bay: 'main', children: ITEMS.filter(i => i.bay === 'main')}, {bay: 'lib', children: ITEMS.filter(i => i.bay === 'lib')}]}, (d: any) => d.children).sum((d: any) => d.v ?? 0)
    // main.rs first; main and ThreadPool first in their bays, so that they sit side by side across the gap: main uses ThreadPool
    .sort((a: any, b: any) => (a.data.bay === 'main' ? -1 : 1) - (b.data.bay === 'main' ? -1 : 1) || (['ThreadPool', 'main'].includes(a.data.name) ? -1 : ['ThreadPool', 'main'].includes(b.data.name) ? 1 : (b.value ?? 0) - (a.value ?? 0)));
  const t = d3.treemap().size([TW, TD]).paddingOuter(0.1).paddingInner(0.16).tile(d3.treemapSquarify.ratio(1.2))(root);
  const bays: {bay: 'main' | 'lib'; x0: number; x1: number; z0: number; z1: number}[] = t.children!.map((b: any) => ({bay: b.data.bay as 'main' | 'lib', x0: b.x0 - TW / 2, x1: b.x1 - TW / 2, z0: b.y0 - TD / 2, z1: b.y1 - TD / 2}));
  const blocks: Block[] = t.leaves().map((l: any) => ({...(l.data as Item), x0: l.x0 - TW / 2, x1: l.x1 - TW / 2, z0: l.y0 - TD / 2, z1: l.y1 - TD / 2}));
  return {bays, blocks};
}, []);
const SHAKE = 84, SETTLE = 46, SUB = 4;
type Pose = {p: V3; q: [number, number, number, number]};
/** Bakes the shake once per tab: the table is a kinematic body moved by formula; main.rs's blocks are loose, joined to
    ThreadPool by one rope; lib.rs's blocks are one compound body. Returns a pose per frame for [table, main, hc, lib]. */
const bakeShake = async (blocks: Block[]): Promise<Pose[][]> => {
  await R.init();
  const w = new R.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUB;
  const table = w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(0, TOP - 0.25, 0));
  w.createCollider(R.ColliderDesc.cuboid(TW / 2 + 1.3, 0.25, TD / 2 + 0.9).setFriction(2.2), table);
  const cx = (b: Block) => (b.x0 + b.x1) / 2, cz = (b: Block) => (b.z0 + b.z1) / 2;
  const mk = (b: Block) => { const h = HB[b.bay]; const body = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(cx(b), TOP + h / 2, cz(b)).setAngularDamping(0.4)); w.createCollider(R.ColliderDesc.cuboid((b.x1 - b.x0) / 2 - 0.01, h / 2, (b.z1 - b.z0) / 2 - 0.01).setFriction(2.2).setDensity(1), body); return body; };
  const mainB = mk(blocks.find(b => b.name === 'main')!), hcB = mk(blocks.find(b => b.name === 'handle_connection')!);
  const libs = blocks.filter(b => b.bay === 'lib');
  const lx = (Math.min(...libs.map(b => b.x0)) + Math.max(...libs.map(b => b.x1))) / 2, lz = (Math.min(...libs.map(b => b.z0)) + Math.max(...libs.map(b => b.z1))) / 2;
  const libB = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(lx, TOP + HB.lib / 2, lz).setAngularDamping(0.6));
  for (const b of libs) w.createCollider(R.ColliderDesc.cuboid((b.x1 - b.x0) / 2 - 0.01, HB.lib / 2, (b.z1 - b.z0) / 2 - 0.01).setTranslation(cx(b) - lx, 0, cz(b) - lz).setFriction(1.4).setDensity(1), libB);
  // the one joint between the bays: main to ThreadPool, a rope a little longer than the gap
  const tp = blocks.find(b => b.name === 'ThreadPool')!, mn = blocks.find(b => b.name === 'main')!;
  const a1 = {x: 0, y: HB.main / 2 - 0.1, z: 0}, a2 = {x: cx(tp) - lx, y: HB.lib / 2 - 0.1, z: cz(tp) - lz};
  const gap = Math.hypot(cx(tp) - cx(mn), (HB.lib - HB.main) / 2, cz(tp) - cz(mn));
  w.createImpulseJoint(R.JointData.rope(gap + 0.35, a1, a2), mainB, libB, true);
  const snap = (b: R.RigidBody): Pose => { const p = b.translation(), q = b.rotation(); return {p: [p.x, p.y, p.z], q: [q.x, q.y, q.z, q.w]}; };
  const out: Pose[][] = [];
  for (let f = 0; f < SHAKE + SETTLE; f++) {
    out.push([table, mainB, hcB, libB].map(snap));
    for (let k = 0; k < SUB; k++) {
      const t = (f + k / SUB) / 30, env = f < SHAKE ? Math.sin(Math.PI * Math.min(1, (f + k / SUB) / SHAKE)) : 0;
      table.setNextKinematicTranslation({x: 0.16 * env * Math.sin(2 * Math.PI * 2.3 * t), y: TOP - 0.25 + 0.03 * env * Math.abs(Math.sin(2 * Math.PI * 4.6 * t)), z: 0.06 * env * Math.sin(2 * Math.PI * 1.7 * t + 1)});
      w.step();
    }
  }
  w.free();
  return out;
};
/** A canvas texture with a block's name, drawn once the mono font is ready. */
const nameTex = (name: string, w: number, d: number, bg: string, ink: string) => {
  const k = 128, c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(d * k);
  // willReadFrequently keeps the canvas on the CPU: a GPU canvas rasterizes text differently from one page load to the next.
  const g = c.getContext('2d', {willReadFrequently: true})!; g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = 'rgba(0,0,0,0.22)'; g.lineWidth = 6; g.strokeRect(3, 3, c.width - 6, c.height - 6);
  const L = name.split('\n');
  let fs = Math.min(64, c.height * 0.36 / L.length); g.font = `700 ${fs}px "${MONO}", Menlo, monospace`;
  while (Math.max(...L.map(l => g.measureText(l).width)) > c.width * 0.88 && fs > 18) { fs -= 2; g.font = `700 ${fs}px "${MONO}", Menlo, monospace`; }
  g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
  L.forEach((l, i) => g.fillText(l, c.width / 2, c.height / 2 + (i - (L.length - 1) / 2) * fs * 1.15));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t;
};
// The font loader adds each face to document.fonts only once it has loaded, so document.fonts.load alone can resolve
// early and the canvas text then comes out in a fallback or synthesized bold. Asking for the kit's fonts again (same
// options) returns the loader's own promises, no new requests, so this waits for every face first.
const useFonts = () => useBaked('p2-fonts', async () => {
  await Promise.all([loadMono('normal', {weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext', 'greek']}).waitUntilDone(),
    loadFigtree('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']}).waitUntilDone()]);
  await Promise.all([document.fonts.load(`700 64px "${MONO}"`), document.fonts.load(`500 64px "${MONO}"`), document.fonts.load(`800 64px "${FONT}"`), document.fonts.load(`700 64px "${FONT}"`)]);
  await document.fonts.ready; return true;
});
const BCOL = {main: '#b9a58a', lib: '#5ec4b6'};
const BlockMesh: React.FC<{b: Block; up: number; center: V3; pose: Pose; off: V3; glow?: number}> = ({b, up, center, pose, off, glow = 0}) => {
  const h = HB[b.bay] * up + 0.001, w = b.x1 - b.x0 - 0.02, d = b.z1 - b.z0 - 0.02;
  const tex = useMemo(() => nameTex(b.name === 'handle_connection' ? 'handle_\nconnection' : b.name, w, d, BCOL[b.bay], '#16181d'), [b.name]);
  const side = mix(BCOL[b.bay], '#000000', 0.25);
  // the block's position relative to its body's centre
  const lc: V3 = [(b.x0 + b.x1) / 2 - center[0], (h - HB[b.bay]) / 2, (b.z0 + b.z1) / 2 - center[2]];
  return (
    <group position={[pose.p[0] + off[0], pose.p[1] + off[1], pose.p[2] + off[2]]} quaternion={pose.q as any}>
      <mesh position={lc} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        {[0, 1, 2, 3, 4, 5].map(i => i === 2 ? <meshStandardMaterial key={i} attach={`material-${i}`} map={tex} roughness={0.7} emissive={C.gold} emissiveIntensity={0.55 * glow} /> : <meshStandardMaterial key={i} attach={`material-${i}`} color={mix(side, C.gold, 0.7 * glow)} roughness={0.75} />)}
      </mesh>
    </group>
  );
};
const CW1 = 1920, CH1 = 620, CY1 = 400;
const CAM1: V3 = [0, 7.4, 8.9], LOOK1: V3 = [0, -0.2, 0.5], FOV1 = 46;
export const S0401: React.FC = () => {
  const S = useS();
  const {bays, blocks} = useTree();
  const fonts = useFonts();
  const baked = useBaked('s0401-shake', () => bakeShake(blocks));
  const up = S.on('lib') ? smooth(S.lin('lib', 26)) : 0;
  const k = baked ? Math.max(0, Math.min(baked.length - 1, Math.round(S.f - S.at('web', 2)))) : 0;
  const fr = baked ? baked[S.on('web', 2) ? k : 0] : null;
  const lift = S.on('any') ? smooth(S.lin('any', 30, 2)) : 0;
  const mainOff: V3 = [lift * -1.5, lift * 9, lift * -2.5];
  const mainGone = lift > 0.85;
  const center = (bay: 'main' | 'lib', name?: string): V3 => {
    if (bay === 'main') { const b = blocks.find(x => x.name === name)!; return [(b.x0 + b.x1) / 2, HB.main / 2, (b.z0 + b.z1) / 2]; }
    const libs = blocks.filter(b => b.bay === 'lib');
    return [(Math.min(...libs.map(b => b.x0)) + Math.max(...libs.map(b => b.x1))) / 2, HB.lib / 2, (Math.min(...libs.map(b => b.z0)) + Math.max(...libs.map(b => b.z1))) / 2];
  };
  const restPose = (c: V3): Pose => ({p: [c[0], TOP + c[1], c[2]], q: [0, 0, 0, 1]});
  const poseOf = (i: number, c: V3) => fr ? fr[i] : restPose(c);
  const tablePose = fr ? fr[0] : {p: [0, TOP - 0.25, 0] as V3, q: [0, 0, 0, 1] as [number, number, number, number]};
  // the rope's two ends, from the baked poses (main's top, ThreadPool's top)
  const tp = blocks.find(b => b.name === 'ThreadPool')!;
  const ropeEnd = (i: number, c: V3, local: V3, off: V3): V3 => {
    const pz = poseOf(i, c); const q = new THREE.Quaternion(...pz.q); const v = new THREE.Vector3(...local).applyQuaternion(q);
    return [pz.p[0] + v.x + off[0], pz.p[1] + v.y + off[1], pz.p[2] + v.z + off[2]];
  };
  const cMain = center('main', 'main'), cHc = center('main', 'handle_connection'), cLib = center('lib');
  const r1 = ropeEnd(1, cMain, [0, HB.main / 2 * up, 0], mainOff), r2 = ropeEnd(3, cLib, [(tp.x0 + tp.x1) / 2 - cLib[0], HB.lib / 2 * up, (tp.z0 + tp.z1) / 2 - cLib[2]], [0, 0, 0]);
  const rope = S.ease('use', 14) * (1 - lift);
  const ropeMid: V3 = [(r1[0] + r2[0]) / 2, (r1[1] + r2[1]) / 2 + 0.35, (r1[2] + r2[2]) / 2];
  const curve = useMemo(() => new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()), []);
  curve.v0.set(...r1); curve.v1.set(...ropeMid); curve.v2.set(...r2);
  // bay labels, projected above each bay's back edge
  const bayLab = (bay: 'main' | 'lib') => { const b = bays.find(x => x.bay === bay)!; const off = bay === 'main' ? mainOff : [0, 0, 0]; return project([(b.x0 + b.x1) / 2 + off[0], TOP + off[1], TD / 2 + 0.9 + off[2]], CAM1, LOOK1, FOV1, CW1, CH1); };
  const ml = bayLab('main'), ll = bayLab('lib');
  const show3d = S.on('lib');
  const msgO = 1;
  return (<>
    <H at="check">A library for the pool</H>
    <CompilerMessage x={60} y={222} s={22} text={E0433} at="err" />
    {show3d && fonts ? <div style={{position: 'absolute', left: 0, top: CY1, width: CW1, height: CH1, opacity: Math.min(1, up * 3)}}>
      <Stage3D w={CW1} h={CH1} p={CAM1} look={LOOK1} fov={FOV1} sun={[6, 12, 8]} sunI={2.4} skyI={1.0} shadowR={10}>
        {/* the table: a wooden top on four legs, moved as one */}
        <group position={tablePose.p}>
          <mesh receiveShadow castShadow><boxGeometry args={[TW + 2.6, 0.5, TD + 1.8]} /><meshStandardMaterial color="#6b4a32" roughness={0.8} /></mesh>
          <mesh position={[0, 0.251, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[TW + 2.5, TD + 1.7]} /><meshStandardMaterial color="#7d5a3e" roughness={0.85} /></mesh>
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => <mesh key={i} position={[sx * (TW / 2 + 0.9), -1.6, sz * (TD / 2 + 0.5)]} castShadow><boxGeometry args={[0.36, 2.8, 0.36]} /><meshStandardMaterial color="#553a27" roughness={0.85} /></mesh>)}
        </group>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.0, 0]} receiveShadow><planeGeometry args={[60, 60]} /><shadowMaterial opacity={0.35} /></mesh>
        {blocks.map(b => {
          if (b.bay === 'lib') return <BlockMesh key={b.name} b={b} up={up} center={cLib} pose={poseOf(3, cLib)} off={[0, 0, 0]} glow={b.name === 'ThreadPool' ? S.ease('simple', 14) : 0} />;
          const c = b.name === 'main' ? cMain : cHc;
          if (mainGone) return null;
          return <BlockMesh key={b.name} b={b} up={up} center={c} pose={poseOf(b.name === 'main' ? 1 : 2, c)} off={mainOff} />;
        })}
        {rope > 0.01 ? <mesh><tubeGeometry args={[curve, 24, 0.1, 10, false]} /><meshStandardMaterial color={C.gold} emissive={C.gold} emissiveIntensity={0.3} transparent opacity={rope} /></mesh> : null}
      </Stage3D>
    </div> : null}
    {show3d ? <>
      <Lab x={ml[0] - 200} y={CY1 + ml[1] + 14} w={400} center s={30} c={C.text} o={up * (1 - lift)} mono>src/main.rs</Lab>
      <Lab x={ll[0] - 200} y={CY1 + ll[1] + 14} w={400} center s={30} c={C.teal} o={up} mono>src/lib.rs</Lab>
      <Illus x={1500} y={520} t="the finished code, by lines" o={up} />
    </> : null}
    {/* the two lines that answer the error */}
    <RustCard x={1150} y={222} s={26} title="src/lib.rs" code={LIB_STRUCT} at="simple" border={C.teal} />
    <RustCard x={1150} y={354} s={26} title="src/main.rs" code={USE_HELLO} at="use" out="any" />
    <Say x={1150} y={360} at="any" d={20} s={30} c={C.teal}>the library stands on its own</Say>
  </>);
};

// ------------------------------------------------------------------ S0402 Errors two and three
const MS = 25, MX2 = 60, MY2 = 214;
const MG2 = msgGeom(MX2, MY2, MS);
const caretOf = (t: string) => { const L = t.split('\n'), r = L.length - 1, c = L[r].indexOf('^'); return {r, c, n: (L[r].match(/\^+/) ?? [''])[0].length}; };
const CK = {x: 90, y: 520, w: 470};
const ITEM_Y = (i: number) => CK.y + 84 + i * 78;
const STUB = {x: 1000, y: 520, s: 32};
const SG = rustGeom(STUB.x, STUB.y, STUB.s, 'src/lib.rs');
export const S0402: React.FC = () => {
  const S = useS();
  const cn = caretOf(E0599_NEW), ce = caretOf(E0599_EXEC);
  const tick2 = S.at('stub', 46);
  const wish = S.ease('wish', 14);
  const waitP = S.on('exec', 24) ? 0.5 + 0.5 * Math.sin((S.f - S.at('exec')) / 6) : 0;
  const items = ['ThreadPool', 'new', 'execute'];
  // the caret's line: down from the carets, round the list's right side, and in to the item
  const caretLine = (c: {r: number; c: number; n: number}, i: number, at: string, out?: string) => {
    const x1 = MG2.colX(c.c + c.n / 2), y1 = MG2.lineTop(c.r) + MS * 1.5 + 6, xr = CK.x + CK.w + 60, yi = ITEM_Y(i) + 22;
    const pts: [number, number][] = [[x1, y1], [x1, y1 + 36], [xr, y1 + 36], [xr, yi], [CK.x + CK.w + 12, yi]];
    const len = pts.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]), 0);
    const p = S.ease(at, 24, 18) * (out === undefined ? 1 : 1 - S.lin(out, 8));
    if (p <= 0) return null;
    const end = pts[pts.length - 1];
    return <g opacity={out === undefined ? 1 : 1 - S.lin(out, 8)}>
      <path d={'M' + pts.map(q => q.join(',')).join(' L')} fill="none" stroke={C.red} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${len * S.ease(at, 24, 18)} ${len + 10}`} />
      {S.ease(at, 24, 18) > 0.97 ? <polygon points="0,0 16,-9 16,9" fill={C.red} transform={`translate(${end[0] - 2},${end[1]})`} /> : null}
    </g>;
  };
  return (<>
    <H at="again">Errors two and three</H>
    <CompilerMessage text={E0599_NEW} x={MX2} y={MY2} s={MS} at="again" d={6} out="again2" />
    <CompilerMessage text={E0599_EXEC} x={MX2} y={MY2} s={MS} at="again2" d={8} />
    {/* the wish list: the calls we wrote first */}
    <div style={{position: 'absolute', left: CK.x, top: CK.y, width: CK.w, height: 330, borderRadius: 18, background: '#171a21', border: `2px solid ${wish > 0 ? mix(C.slate, C.gold, wish) : C.slate}`, boxShadow: wish > 0 ? `0 0 ${30 * wish}px ${rgba(C.gold, 0.35)}` : '0 14px 36px rgba(0,0,0,0.4)', opacity: S.ease('again', 14, 10)}}>
      <div style={{position: 'absolute', left: 28, top: 18, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: wish > 0 ? mix(C.dim, C.gold, wish) : C.dim}}>the calls we wrote first</div>
      {items.map((t, i) => (
        <div key={i} style={{position: 'absolute', left: 28, top: ITEM_Y(i) - CK.y, height: 44, display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{width: 40, height: 40, borderRadius: 8, border: `3px solid ${i === 2 && waitP > 0 ? mix(C.slate, C.red, waitP) : C.slate}`, boxSizing: 'border-box'}} />
          <span style={{fontFamily: mono, fontSize: 34, color: C.text}}>{t}</span>
        </div>
      ))}
    </div>
    <Tick x={CK.x + 30} y={ITEM_Y(0) - 2} at="again" d={14} s={44} />
    <Tick x={CK.x + 30} y={ITEM_Y(1) - 2} at={tick2} s={44} />
    <Svg>
      {caretLine(cn, 1, 'new', 'again2')}
      {caretLine(ce, 2, 'exec')}
    </Svg>
    {/* the simplest new */}
    <RustCard code={NEW_STUB} x={STUB.x} y={STUB.y} s={STUB.s} title="src/lib.rs" at="stub" type="stub" typeDur={40} border={C.teal} />
    {S.on('usize') ? <div style={{position: 'absolute', left: SG.colX(NEW_STUB.indexOf('usize')) - 4, top: SG.lineTop(0) + STUB.s * 1.5 - 8, width: 5 * STUB.s * ADV + 8, height: 4, borderRadius: 2, background: C.gold, transformOrigin: 'left', transform: `scaleX(${S.ease('usize', 12)})`}} /> : null}
    <Say x={STUB.x} y={SG.lineTop(3) + 40} at="neg" s={30} c={C.gold}>u-size: never negative</Say>
    <Say x={STUB.x} y={SG.lineTop(3) + 86} at="len" s={30} c={C.gold}>and the type for a collection's length</Say>
  </>);
};

// ------------------------------------------------------------------ S0403 Borrowing spawn's bounds (barrelDistortion)
const XS = 32, XC = {x: 90, y: 300};
const XG = rustGeom(XC.x, XC.y, XS);
const XL = EXECUTE_SIG.split('\n');
const XW = Math.round(Math.max(...XL.map(l => l.length)) * XS * ADV + 56);
const BS = 40, BC = {x: 1150, y: 372};
const BG = rustGeom(BC.x, BC.y, BS);
const BL = SPAWN_BOUNDS.split('\n');
const BW = Math.round(Math.max(...BL.map(l => l.length)) * BS * ADV + 56);
const BH = 44 + BL.length * BS * 1.5;
const WHERE = 2;                                            // execute's bound line
type Bound = {t: string; br: number; bc: number; xc: number; cue: string};
const BOUNDS: Bound[] = [
  {t: 'FnOnce()', br: 0, bc: BL[0].indexOf('FnOnce'), xc: XL[WHERE].indexOf('FnOnce'), cue: 'fo'},
  {t: 'Send', br: 1, bc: BL[1].indexOf('Send'), xc: XL[WHERE].indexOf('Send'), cue: 'send'},
  {t: "'static", br: 1, bc: BL[1].indexOf("'static"), xc: XL[WHERE].indexOf("'static"), cue: 'st'},
];
const lensAt = (b: Bound) => [BG.colX(b.bc + (b.t === 'FnOnce()' ? 3 : b.t.length / 2)), BG.lineY(b.br)] as const;
const LENS = 180;
/** spawn's side of the picture: its label and its bounds (drawn twice: once, and again under the lens). */
const SpawnSide: React.FC<{dx: number; dy: number; dim: number}> = ({dx, dy, dim}) => {
  const S = useS();
  return (<>
    <Lab x={BC.x + dx} y={BC.y - 86 + dy} s={28} c={C.dim} o={S.ease('hand', 14, 10)}><span style={{fontFamily: mono, color: C.text}}>thread::spawn</span> asks of its closure</Lab>
    <div style={{opacity: 1 - 0.55 * dim}}>
      <RustCard code={SPAWN_BOUNDS} x={BC.x + dx} y={BC.y + dy} w={BW} s={BS} at="hand" d={10} border={C.orange} />
    </div>
  </>);
};
export const S0403: React.FC = () => {
  const S = useS();
  const look = S.at('look'), fo = S.at('fo'), same = S.at('same');
  // the lens: in at the line's start, a quick pass over the three while they're named, then one at a time
  const P = BOUNDS.map(lensAt);
  const start = [BG.colX(0), BG.lineY(0)] as const;
  const keys: [number, readonly [number, number]][] = [
    [look, start], [look + 34, P[0]], [look + 70, P[1]], [look + 106, P[2]],
    [fo - 18, P[2]], [fo, P[0]], [S.at('send', -14), P[0]], [S.at('send'), P[1]], [S.at('st', -14), P[1]], [S.at('st'), P[2]],
  ];
  const lx = path(S.f, keys.map(([f, p]) => [f, p[0]] as [number, number]));
  const ly = path(S.f, keys.map(([f, p]) => [f, p[1]] as [number, number]));
  const parked = Math.max(...BOUNDS.map(b => S.on(b.cue) ? S.ease(b.cue, 14, 4) * (1 - S.lin(b === BOUNDS[2] ? 'same' : BOUNDS[BOUNDS.indexOf(b) + 1].cue, 10, -14)) : 0));
  const amount = 0.25 + 0.7 * parked;
  const lensO = S.ease('look', 12) * (1 - S.lin('same', 12));
  const fx = Math.round(lx - LENS / 2), fy = Math.round(ly - LENS / 2);
  // the bounds lift out of spawn's line, one by one, into execute's where clause
  const fly = BOUNDS.map((_, i) => smooth(cl01((S.f - (same + i * 14)) / 22)));
  const seps = S.ease('same', 12, 3 * 14 + 10);
  const brP = S.on('br') ? Math.sin(Math.PI * cl01((S.f - S.at('br')) / 24)) : 0;
  const reasons = ["FnOnce: a request's job runs once", 'Send: it goes to another thread', "'static: kept for as long as the thread lives"];
  const xrow = XL[WHERE];
  return (<>
    <H at="what">Borrowing spawn's bounds</H>
    <RustCard code={EXECUTE_SIG} x={XC.x} y={XC.y} w={XW} s={XS} at="what" lineAt={XL.map((_, i) => i === WHERE ? 1e9 : undefined)} />
    {/* execute's where line: "F:" and an empty slot, until the bounds arrive */}
    <div style={{position: 'absolute', left: XG.colX(0), top: XG.lineTop(WHERE), height: XS * 1.5, lineHeight: `${XS * 1.5}px`, fontFamily: mono, fontSize: XS, whiteSpace: 'pre', opacity: S.ease('what', 12)}}>{paintRust(xrow.slice(0, BOUNDS[0].xc))}</div>
    <div style={{position: 'absolute', left: XG.colX(BOUNDS[0].xc) - 4, top: XG.lineTop(WHERE) + 6, width: (xrow.length - BOUNDS[0].xc) * XS * ADV + 8, height: XS * 1.5 - 12, borderRadius: 8, border: `2px dashed ${rgba(C.slate, 0.8)}`, opacity: S.ease('what', 12) * (1 - fly[2])}} />
    <div style={{position: 'absolute', left: XG.colX(0), top: XG.lineTop(WHERE), height: XS * 1.5, lineHeight: `${XS * 1.5}px`, fontFamily: mono, fontSize: XS, whiteSpace: 'pre', opacity: seps}}>
      {paintRust(' '.repeat(BOUNDS[0].xc + 8) + xrow.slice(BOUNDS[0].xc + 8, BOUNDS[1].xc) + ' '.repeat(4) + xrow.slice(BOUNDS[1].xc + 4, BOUNDS[2].xc) + ' '.repeat(7) + xrow.slice(BOUNDS[2].xc + 7))}
    </div>
    {brP > 0 ? <div style={{position: 'absolute', left: XG.colX(BOUNDS[0].xc + 6) - 4, top: XG.lineTop(WHERE) + 2, width: 2 * XS * ADV + 8, height: XS * 1.5 - 4, borderRadius: 8, border: `3px solid ${C.gold}`, boxShadow: `0 0 ${24 * brP}px ${rgba(C.gold, 0.7)}`, opacity: brP}} /> : null}
    {/* the three kinds of closure bound */}
    <div style={{position: 'absolute', left: XC.x, top: 660, display: 'flex', gap: 22, opacity: S.ease('three', 14)}}>
      {['Fn', 'FnMut', 'FnOnce'].map((t, i) => {
        const pick = i === 2 ? S.ease('fo', 12) : 0, dim = i < 2 ? S.lin('fo', 12) : 0;
        return <div key={t} style={{fontFamily: mono, fontSize: 34, padding: '8px 22px', borderRadius: 12, color: C.text, border: `2.5px solid ${pick > 0 ? mix(C.slate, C.gold, pick) : C.slate}`, background: rgba(C.gold, 0.12 * pick), opacity: 1 - 0.6 * dim, transform: `translateY(${(1 - S.ease('three', 14, i * 6)) * 16}px)`}}>{t}</div>;
      })}
    </div>
    {/* handed on to spawn */}
    <Svg><Arrow x1={XG.colX(XL[0].indexOf('f: F') + 2)} y1={XG.lineTop(0) - 2} x2={BC.x - 14} y2={BC.y + 40} at="hand" d={6} color={C.orange} w={4} bend={-90} dur={24} /></Svg>
    <SpawnSide dx={0} dy={0} dim={fly[2]} />
    <Illus x={BC.x + BW + 18} y={BC.y + 8} t="trimmed" o={S.ease('hand', 12, 16)} />
    {/* the lens */}
    {lensO > 0 ? <>
      <Fx x={fx} y={fy} w={LENS} h={LENS} style={{borderRadius: '50%', overflow: 'hidden', opacity: lensO}} effects={[barrelDistortion({amount})]}>
        <div style={{position: 'absolute', left: 0, top: 0, width: LENS, height: LENS, background: '#12141b'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: LENS, height: LENS, transformOrigin: `${lx - fx}px ${ly - fy}px`, transform: `scale(${1.12 + 0.5 * parked})`}}>
          <SpawnSide dx={-fx} dy={-fy} dim={fly[2]} />
        </div>
      </Fx>
      <svg style={{position: 'absolute', left: fx - 10, top: fy - 10, overflow: 'visible', opacity: lensO}} width={LENS + 20} height={LENS + 20}>
        <circle cx={LENS / 2 + 10} cy={LENS / 2 + 10} r={LENS / 2 + 3} fill="none" stroke="#c9a24a" strokeWidth={7} />
        <circle cx={LENS / 2 + 10} cy={LENS / 2 + 10} r={LENS / 2 - 3} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
        <path d={`M${LENS * 0.25 + 10},${LENS * 0.3 + 10} A${LENS * 0.36},${LENS * 0.36} 0 0 1 ${LENS * 0.55 + 10},${LENS * 0.14 + 10}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={5} fill="none" strokeLinecap="round" />
      </svg>
    </> : null}
    {/* why each one */}
    {reasons.map((t, i) => <Say key={i} x={BC.x} y={BC.y + BH + 40 + i * 48} at={BOUNDS[i].cue} d={6} s={30} c={C.text}>{t}</Say>)}
    {/* the bounds in flight */}
    {BOUNDS.map((b, i) => {
      if (fly[i] <= 0) return null;
      const t = fly[i];
      const x = lerp(BG.colX(b.bc), XG.colX(b.xc), t), y = lerp(BG.lineTop(b.br), XG.lineTop(WHERE), t) - Math.sin(Math.PI * t) * 60;
      const fs = lerp(BS, XS, t);
      return <div key={i} style={{position: 'absolute', left: x, top: y, height: fs * 1.5, lineHeight: `${fs * 1.5}px`, fontFamily: mono, fontSize: fs, whiteSpace: 'pre'}}>{paintRust(b.t)}</div>;
    })}
  </>);
};
