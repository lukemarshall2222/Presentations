// "Five powers".
import React, {useMemo} from 'react';
import R from '@dimforge/rapier3d-compat';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, paintRustc, rustGeom} from '../rustkit';
import {Fx, Lab, Illus} from '../motifs';
import {STILL_CHECKS, E0502_HEAD, WARN_UNNEC, LONG_FILE, BLOCK_A, BLOCK_B} from '../code';
import {Fence, Yard, Tx, AMBER, AMBER_L, CREAM, CREAM_D, STRIPE, INK, INK2, STEEL, STEEL_D, STEEL_L, BRASS, mix, lerp, cl01, smooth, mono, useUid, dk, lt, path} from '../world';
import {Stage3D, useBaked, fontsReady, labelTexture, project, THREE, V3} from '../gallery';

/** A single rustc headline line, on a dark strip, typed in over `dur` frames from cue `at`. */
export const MsgLine: React.FC<{t: string; x: number; y: number; at: string; d?: number; s?: number; dur?: number; o?: number; level?: 'error' | 'warning'; w?: number}> = ({t, x, y, at, d = 0, s = 26, dur = 26, o = 1, level, w}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const lv = level ?? (/^warning/.test(t) ? 'warning' : 'error');
  const n = Math.floor(t.length * S.lin(at, dur, d));
  const col = lv === 'error' ? C.red : C.gold;
  return <div style={{position: 'absolute', left: x, top: y, width: w ?? t.length * s * 0.6 + 56, boxSizing: 'border-box', padding: '10px 26px', background: '#101216', border: `2px solid ${rgba(col, 0.45)}`, borderLeft: `6px solid ${col}`, borderRadius: 12, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: S.ease(at, 8, d) * o}}>{paintRustc(t.slice(0, n), lv)}</div>;
};

// ------------------------------------------------------------------ S0201 Five things, inside a block
const HOOKS = [330, 645, 960, 1275, 1590], RACK_Y = 418, ITEM_Y = 548;
const NAMES = [['follow a', 'raw pointer'], ['call an', 'unsafe function'], ['read or change', 'a mutable static'], ['implement an', 'unsafe trait'], ["read a union's", 'field']];
/** The five items, drawn about (0,0), hanging from a hook at (0,-96). */
const Item: React.FC<{k: number}> = ({k}) => {
  const hang = <g><path d="M0,-122 v18 a10,10 0 1 0 10,10" fill="none" stroke={STEEL_L} strokeWidth={4} /><line x1={0} y1={-96} x2={0} y2={-78} stroke={STEEL} strokeWidth={3} /></g>;
  if (k === 0) return <g>{hang}<rect x={-96} y={-78} width={192} height={150} rx={14} fill="#2b2f37" stroke="#4a515c" strokeWidth={3} />
    <circle cx={-60} cy={0} r={14} fill={C.gold} /><path d="M-60,0 H38" stroke={C.gold} strokeWidth={14} strokeLinecap="round" /><polygon points="66,0 26,-26 26,26" fill={C.gold} /><path d="M-56,-6 H30" stroke="#fff" strokeWidth={3} opacity={0.35} /></g>;
  if (k === 1) return <g>{hang}<rect x={-80} y={-78} width={160} height={150} rx={10} fill={CREAM} stroke={CREAM_D} strokeWidth={3} />
    <text x={-56} y={-34} fontFamily={mono} fontSize={30} fontWeight={700} fill="#5b3fa8">fn</text>{[0, 1, 2].map(i => <rect key={i} x={-56} y={-14 + i * 16} width={[96, 70, 84][i]} height={6} rx={3} fill={INK2} opacity={0.6} />)}
    <circle cx={44} cy={44} r={24} fill="#a5262b" /><circle cx={44} cy={44} r={16} fill="none" stroke="#e05a5a" strokeWidth={3} /><path d="M36,44 h16 M44,36 v16" stroke="#e05a5a" strokeWidth={3} /><path d="M30,64 l-8,18 M56,64 l8,18" stroke="#a5262b" strokeWidth={8} strokeLinecap="round" /></g>;
  if (k === 2) return <g>{hang}
    <path d="M-6,-78 C40,-70 60,-30 58,10" fill="none" stroke={BRASS} strokeWidth={7} /><rect x={-14} y={60} width={28} height={16} rx={4} fill={dk(BRASS, 0.3)} /><rect x={-50} y={74} width={100} height={10} rx={5} fill={dk(BRASS, 0.4)} />
    <circle cx={0} cy={0} r={62} fill="#2f6f8f" /><path d="M-38,-30 c18,-10 30,6 46,-4 c12,-6 22,6 26,18 c-14,10 -30,2 -40,12 c-12,10 -32,4 -32,-26 Z M-20,26 c12,-6 30,-2 36,10 c-8,14 -28,14 -36,-10 Z" fill="#5fa86a" />
    <ellipse cx={0} cy={0} rx={62} ry={22} fill="none" stroke="#9fd0e6" strokeWidth={1.5} opacity={0.6} /><ellipse cx={0} cy={0} rx={26} ry={62} fill="none" stroke="#9fd0e6" strokeWidth={1.5} opacity={0.6} />
    <circle cx={-22} cy={-24} r={18} fill="#fff" opacity={0.18} /><circle cx={0} cy={0} r={62} fill="none" stroke={dk('#2f6f8f', 0.4)} strokeWidth={3} />
    <g transform="translate(64,4)"><rect x={0} y={-6} width={34} height={12} rx={4} fill={STEEL_L} /><rect x={28} y={-6} width={12} height={40} rx={5} fill={STEEL} /><circle cx={34} cy={36} r={9} fill={dk(BRASS, 0.1)} /></g></g>;
  if (k === 3) return <g>{hang}<rect x={-86} y={-78} width={172} height={150} rx={10} fill="#e8e2d2" stroke="#c9bfa5" strokeWidth={3} /><rect x={-86} y={-78} width={172} height={30} rx={10} fill="#5a4a9a" /><rect x={-86} y={-60} width={172} height={12} fill="#5a4a9a" />
    <text x={0} y={-56} fontFamily={mono} fontSize={20} fontWeight={700} fill="#efeaff" textAnchor="middle">trait</text>{[0, 1].map(i => <rect key={i} x={-64} y={-24 + i * 18} width={[118, 90][i]} height={6} rx={3} fill={INK2} opacity={0.55} />)}
    <line x1={-64} y1={46} x2={64} y2={46} stroke={INK} strokeWidth={2.5} strokeDasharray="6 5" /><text x={-64} y={64} fontFamily={FONT} fontSize={14} fontWeight={700} fill={INK2}>sign here</text></g>;
  return <g>{hang}<rect x={-92} y={-78} width={184} height={150} rx={12} fill="#2a2e36" stroke="#4a515c" strokeWidth={3} />
    <rect x={-70} y={-40} width={140} height={74} rx={8} fill="#15171b" />
    <rect x={-70} y={-40} width={140} height={74} rx={8} fill="none" stroke={C.teal} strokeWidth={5} />
    <rect x={-62} y={-48} width={140} height={74} rx={8} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="12 7" />
    <text x={-40} y={58} fontFamily={mono} fontSize={18} fontWeight={700} fill={C.teal} textAnchor="middle">u32</text><text x={40} y={58} fontFamily={mono} fontSize={18} fontWeight={700} fill={C.gold} textAnchor="middle">f32</text></g>;
};
export const S0201: React.FC = () => {
  const S = useS();
  const cues = ['p1', 'p2', 'p3', 'p4', 'p5'];
  const plate = S.ease('kw', 18);
  const open = Math.min(S.ease('p1', 18, -14), 1 - S.ease('all', 20));
  // where each item is: 0 at the gate's front, 0.5 in the gate, 1 on its hook
  const carry = (i: number) => S.on(cues[i], -6) ? smooth(S.lin(cues[i], 34, -6)) : -1;
  const pos = (i: number, t: number): [number, number, number] => t < 0.5 ? [960, lerp(960, 800, t * 2), lerp(1.08, 0.92, t * 2)] : [lerp(960, HOOKS[i], smooth((t - 0.5) * 2)), lerp(800, ITEM_Y, smooth((t - 0.5) * 2)) - Math.sin((t - 0.5) * 2 * Math.PI) * 50, lerp(0.92, 1, (t - 0.5) * 2)];
  const itemG = (i: number) => { const t = carry(i); if (t < 0) return null; const [x, y, s] = pos(i, t); const sw = t >= 1 ? Math.sin((S.f - S.at(cues[i], 28)) / 5) * 4 * Math.exp(-(S.f - S.at(cues[i], 28)) / 18) : 0; return <g key={i} transform={`translate(${x},${y}) scale(${s}) rotate(${t < 1 ? 0 : sw} 0 -96)`}><Item k={i} /></g>; };
  const front = [0, 1, 2, 3, 4].filter(i => carry(i) >= 0 && carry(i) < 0.42), back = [0, 1, 2, 3, 4].filter(i => carry(i) >= 0.42);
  return (<>
    <Yard ground={700} lit={0.35} o={0.7} />
    <H at="fence" color={C.gold}>Five things, inside a block</H>
    <Svg>
      {/* the rack inside the yard */}
      <g opacity={S.ease('inside', 20)}>
        <rect x={176} y={RACK_Y - 26} width={1568} height={326} rx={10} fill="#15171c" /><rect x={176} y={RACK_Y - 26} width={1568} height={326} rx={10} fill="none" stroke="#2c313a" strokeWidth={4} />
        {Array.from({length: 7}, (_, r) => Array.from({length: 40}, (_, c) => <circle key={r + '-' + c} cx={200 + c * 39} cy={RACK_Y + 10 + r * 42} r={3} fill="#0a0b0e" />))}
        <rect x={190} y={RACK_Y - 8} width={1540} height={16} rx={8} fill={STEEL} /><rect x={190} y={RACK_Y - 8} width={1540} height={5} rx={3} fill={STEEL_L} opacity={0.7} />
        {[176, 1728].map(x => <rect key={x} x={x} y={RACK_Y - 20} width={16} height={560} fill={STEEL_D} />)}
        {HOOKS.map(x => <circle key={x} cx={x} cy={RACK_Y + 8} r={6} fill={STEEL_L} />)}
      </g>
      {back.map(itemG)}
      <Fence x0={-143} x1={2062} ground={980} h={600} gate={{cx: 960, w: 250, open, posts: ['unsafe {', '}'], plate, plateY: 760, plateS: 38}} mesh={0.3} tint={STEEL} step={315} cell={28} />
      {front.map(itemG)}
    </Svg>
    {[0, 1, 2, 3, 4].map(i => {
      if (!S.on(cues[i], 20)) return null;
      const full = NAMES[i].join(' '), n = Math.ceil(full.length * S.lin(cues[i], 22, 20));
      const a = full.slice(0, n), l1 = a.slice(0, NAMES[i][0].length), l2 = a.slice(NAMES[i][0].length + 1);
      return <div key={i} style={{position: 'absolute', left: HOOKS[i] - 140, top: 628, width: 280, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, lineHeight: 1.25}}>
        <span style={{background: rgba(C.bg, 0.85), padding: '0 8px', borderRadius: 6}}>{l1 || '\u00a0'}</span><br /><span style={{background: rgba(C.bg, 0.85), padding: '0 8px', borderRadius: 6}}>{l2 || '\u00a0'}</span></div>;
    })}
    {S.on('all') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 880, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.gold, opacity: S.ease('all', 16)}}><span style={{background: rgba(C.bg, 0.85), padding: '2px 18px', borderRadius: 10}}>that's the whole list</span></div> : null}
    <Illus x={1660} y={210} o={S.ease('p1', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0202 Everything else stays on (Rapier voxel demolition)
const NX = 10, NY = 5, VS = 0.6, WX0 = -(NX * VS) / 2;
const KINDS = ['borrows', 'types', 'lifetimes', 'moves', 'bounds', 'privacy', 'init'];
const HOLES: [number, number][] = [[1, 3], [3, 1], [5, 3], [7, 1], [8, 3]];
const HOLE_WORDS = ['raw *ptr', 'unsafe fn', 'static mut', 'unsafe impl', 'union'];
const LIT: [number, number] = [6, 3];
const word = (ix: number, iy: number) => {
  const h = HOLES.findIndex(([a, b]) => a === ix && b === iy);
  if (h >= 0) return HOLE_WORDS[h];
  if (ix === LIT[0] && iy === LIT[1]) return 'borrows';
  return KINDS[Math.floor(rnd(`vw${ix}-${iy}`) * KINDS.length)];
};
const REM = [0, 12, 24, 36, 48], NBAKE = 140, SUB = 4;
let rapierInit: Promise<void> | null = null;
export const rapier = () => (rapierInit ??= R.init());
type Snap = {p: V3; q: [number, number, number, number]}[];
const vCenter = (ix: number, iy: number): V3 => [WX0 + (ix + 0.5) * VS, (iy + 0.5) * VS, 0];
const bakeVoxels = async () => {
  await rapier(); await fontsReady();
  const w = new R.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUB;
  w.createCollider(R.ColliderDesc.cuboid(30, 0.5, 30).setTranslation(0, -0.5, 0).setFriction(0.8));
  const coords: number[] = []; for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) coords.push(x, y, 0);
  const wallBody = w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(WX0, 0, -VS / 2));
  const wall = w.createCollider(R.ColliderDesc.voxels(new Int32Array(coords), {x: VS, y: VS, z: VS}), wallBody);
  const blocks: R.RigidBody[] = [];
  const out: Snap[] = [];
  for (let f = 0; f < NBAKE; f++) {
    const k = REM.indexOf(f);
    if (k >= 0) {
      const [ix, iy] = HOLES[k];
      wall.setVoxel(ix, iy, 0, false);
      const c = vCenter(ix, iy);
      // pushed straight out of its slot (no spin until it has cleared the wall, or its corners jam), then it tumbles down
      const b = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(c[0], c[1], c[2]).setLinvel(0, 0.4, -3.4).lockRotations().setGravityScale(0));
      w.createCollider(R.ColliderDesc.cuboid(VS * 0.47, VS * 0.47, VS * 0.47).setFriction(0).setDensity(2), b);
      blocks.push(b);
    }
    blocks.forEach((b, j) => { if (b.gravityScale() === 0 && b.translation().z < -VS * 1.15) { b.setGravityScale(1, true); b.lockRotations(false, true); b.setAngvel({x: -2.4, y: 0.9 * (rnd('ba' + j) - 0.5), z: 0.8 * (rnd('bz' + j) - 0.5)}, true); } });
    out.push(blocks.map(b => { const p = b.translation(), q = b.rotation(); return {p: [p.x, p.y, p.z] as V3, q: [q.x, q.y, q.z, q.w] as [number, number, number, number]}; }));
    for (let i = 0; i < SUB; i++) w.step();
  }
  w.free();
  // stencilled faces, one texture per word
  const tex: Record<string, THREE.Texture> = {};
  const words = Array.from(new Set([...KINDS, ...HOLE_WORDS]));
  for (const t of words) tex[t] = labelTexture((g, W, Hh) => {
    g.fillStyle = HOLE_WORDS.includes(t) ? '#5a5240' : '#4a5160'; g.fillRect(0, 0, W, Hh);
    for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,255,255,${0.03 + 0.05 * rnd(t + 'n' + i)})`; g.fillRect(rnd(t + 'x' + i) * W, rnd(t + 'y' + i) * Hh, 2, 2); }
    g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 6; g.strokeRect(3, 3, W - 6, Hh - 6);
    const fs = t.length > 8 ? 44 : t.length > 6 ? 50 : 58;
    g.font = `800 ${fs}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = HOLE_WORDS.includes(t) ? 'rgba(255,214,150,0.95)' : 'rgba(232,236,244,0.8)'; g.fillText(t, W / 2, Hh / 2 + 2);
  });
  const floor = labelTexture((g, W, Hh) => { const r = g.createRadialGradient(W / 2, Hh / 2, 0, W / 2, Hh / 2, W / 2); r.addColorStop(0, 'rgba(10,11,14,0.9)'); r.addColorStop(0.7, 'rgba(10,11,14,0.5)'); r.addColorStop(1, 'rgba(10,11,14,0)'); g.fillStyle = r; g.fillRect(0, 0, W, Hh); });
  return {frames: out, tex, floor};
};
const CAM: {p: V3; look: V3; fov: number} = {p: [-1.5, 2.0, 6.9], look: [0.15, 1.45, -0.4], fov: 38};
const CV = {x: 720, y: 196, w: 1140, h: 600};
export const S0202: React.FC = () => {
  const S = useS();
  const B = useBaked('S0202-voxels', bakeVoxels);
  const rise = (ix: number) => smooth(S.lin('wall', 22, ix * 1.2));
  const t = S.on('five') ? Math.min(NBAKE - 1, Math.max(0, Math.round(S.f - S.at('five')))) : -1;
  const gone = (k: number) => t >= REM[k];
  const bc = interpolate(S.f, [S.at('bc'), S.at('bc', 10), S.at('bc', 36)], [0, 1, 0], CL);
  const red = S.ease('else', 12);
  const [lx, ly] = project(vCenter(LIT[0], LIT[1]).map((v, i) => i === 2 ? v + VS / 2 : v) as V3, CAM.p, CAM.look, CAM.fov, CV.w, CV.h);
  const g = rustGeom(100, 250, 26);
  return (<>
    <H at="wall" color={C.blue}>Everything else stays on</H>
    {B ? <Stage3D x={CV.x} y={CV.y} w={CV.w} h={CV.h} p={CAM.p} look={CAM.look} fov={CAM.fov}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, -0.6]}><planeGeometry args={[12, 6]} /><meshBasicMaterial map={B.floor} transparent depthWrite={false} /></mesh>
      {/* the yard behind the wall, lit amber: what shows through a hole */}
      <mesh visible={rise(NX - 1) > 0.999} position={[0, NY * VS / 2, -2.4]}><planeGeometry args={[NX * VS + 1.2, NY * VS + 0.4]} /><meshBasicMaterial color="#7a5a2a" toneMapped={false} /></mesh>
      {Array.from({length: NX * NY}, (_, k) => {
        const ix = k % NX, iy = Math.floor(k / NX);
        const h = HOLES.findIndex(([a, b]) => a === ix && b === iy);
        if (h >= 0 && gone(h)) return null;
        const [x, y, z] = vCenter(ix, iy), wd = word(ix, iy), r = rise(ix);
        const isLit = ix === LIT[0] && iy === LIT[1];
        const em = isLit && red > 0 ? red : wd === 'borrows' ? bc * 0.6 : 0, emc = isLit && red > 0 ? C.red : '#8fb6ff';
        return <mesh key={k} position={[x, y - (1 - r) * 4, z]} castShadow receiveShadow>
          <boxGeometry args={[VS * 0.97, VS * 0.97, VS * 0.97]} />
          {[0, 1, 2, 3, 4, 5].map(f => <meshStandardMaterial key={f} attach={`material-${f}`} map={f === 4 ? B.tex[wd] : null} color={f === 4 ? '#ffffff' : f === 2 ? '#5a6272' : '#363c46'} roughness={0.85} emissive={emc} emissiveIntensity={em * (f === 4 ? 0.9 : 0.5)} />)}
        </mesh>;
      })}
      {t >= 0 ? B.frames[t].map((b, k) => <mesh key={'b' + k} position={b.p} quaternion={b.q} castShadow>
        <boxGeometry args={[VS * 0.97, VS * 0.97, VS * 0.97]} />
        {[0, 1, 2, 3, 4, 5].map(f => <meshStandardMaterial key={f} attach={`material-${f}`} map={f === 4 ? B.tex[HOLE_WORDS[k]] : null} color={f === 4 ? '#ffffff' : '#3d3a33'} roughness={0.85} />)}
      </mesh>) : null}
    </Stage3D> : null}
    <RustCard code={STILL_CHECKS} x={100} y={250} s={26} at="two" border={C.violet} hl={[{line: 3, at: 'err', color: C.red, from: 8, to: 21}, {line: 4, at: 'err', color: C.red, from: 8, to: 25}]} />
    {S.on('two') ? <Illus x={100} y={612} t="for example" o={S.ease('two', 10)} /> : null}
    <MsgLine t={E0502_HEAD} x={100} y={826} at="err" s={25} />
    <MsgLine t={WARN_UNNEC} x={100} y={908} at="warn" s={25} />
    {S.on('warn') ? <Illus x={720} y={922} t="output trimmed" o={S.ease('warn', 10)} /> : null}
    {red > 0 ? <Svg><path d={`M${CV.x + lx},${CV.y + ly + 62} C${CV.x + lx},${800} ${1500},${800} ${1440},${846}`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" opacity={red} />
      <circle cx={CV.x + lx} cy={CV.y + ly} r={62} fill="none" stroke={C.red} strokeWidth={4} opacity={red} /></Svg> : null}
    {S.on('else', 10) ? <Lab x={CV.x + lx - 100} y={CV.y + 22} s={28} c={C.red} o={S.ease('else', 12, 10)} style={{background: rgba(C.bg, 0.85), borderRadius: 8, padding: '0 8px'}}>still checking</Lab> : null}
    {S.on('five', 50) ? <Lab x={CV.x + 40} y={CV.y + 4} s={28} c={C.gold} o={S.ease('five', 14, 50)}>five checks out; the rest stand</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Small, so they're easy to find (shadowsHighlights)
const FL = {x: 160, y: 226, w: 1600, h: 760};
const COLS = 3, ROWS = 35, LS = 13, LH = 20.5;
// where the two unsafe blocks sit: [column, first row]
const BA: [number, number] = [0, 19], BB: [number, number] = [2, 9];
export const S0203: React.FC = () => {
  const S = useS();
  const k = S.ease('bug', 40);
  const posts = S.ease('taken', 16), pulse = interpolate(S.f, [S.at('marked'), S.at('marked', 8), S.at('marked', 30)], [0, 1, 0], CL);
  const colW = FL.w / COLS;
  const line = (c: number, r: number): {t: string; blk: number} => {
    if (c === BA[0] && r >= BA[1] && r < BA[1] + BLOCK_A.length) return {t: BLOCK_A[r - BA[1]], blk: 1};
    if (c === BB[0] && r >= BB[1] && r < BB[1] + BLOCK_B.length) return {t: BLOCK_B[r - BB[1]], blk: 2};
    return {t: LONG_FILE[(c * 31 + r * 7) % LONG_FILE.length], blk: 0};
  };
  const blockBox = (b: [number, number], L: string[]) => ({x: FL.x + b[0] * colW + 18, y: FL.y + 30 + b[1] * LH, w: Math.max(...L.map(l => l.length)) * LS * 0.6 + 26, h: L.length * LH});
  const A = blockBox(BA, BLOCK_A), Bb = blockBox(BB, BLOCK_B);
  // the search cursor: from the top of the file, to block A, then to block B, where it stops
  const sx = path(S.f, [[S.at('little'), FL.x + 30], [S.at('little', 12), A.x - 6], [S.at('little', 30), A.x - 6], [S.at('little', 42), Bb.x - 6]]);
  const sy = path(S.f, [[S.at('little'), FL.y + 20], [S.at('little', 12), A.y - 4], [S.at('little', 30), A.y - 4], [S.at('little', 42), Bb.y - 4]]);
  const sw = path(S.f, [[S.at('little'), 120], [S.at('little', 12), A.w + 12], [S.at('little', 30), A.w + 12], [S.at('little', 42), Bb.w + 12]]);
  const sh = path(S.f, [[S.at('little'), 24], [S.at('little', 12), A.h + 8], [S.at('little', 30), A.h + 8], [S.at('little', 42), Bb.h + 8]]);
  const so = S.ease('little', 10);
  const squeeze = S.ease('small', 16);
  const fx = k > 0 ? [shadowsHighlights({shadows: -1 * k, highlights: 0.7 * k}), shadowsHighlights({shadows: -1 * k, highlights: 0.5 * k}), ...Array.from({length: 6}, () => shadowsHighlights({shadows: -1 * k, highlights: 0}))] : [];
  return (<>
    <H at="so" color={C.gold}>Small, so they're easy to find</H>
    <div style={{position: 'absolute', left: FL.x, top: FL.y, width: FL.w, height: FL.h, opacity: S.ease('so', 16)}}>
      <Fx w={FL.w} h={FL.h} effects={fx}>
        <div style={{position: 'absolute', inset: 0, background: '#1e2128', borderRadius: 18, border: '2px solid #3a404d'}} />
        {Array.from({length: COLS * ROWS}, (_, i) => {
          const c = Math.floor(i / ROWS), r = i % ROWS, L = line(c, r);
          return <div key={i} style={{position: 'absolute', left: c * colW + 30, top: 30 + r * LH, fontFamily: mono, fontSize: LS, lineHeight: `${LH}px`, whiteSpace: 'pre', color: L.blk ? '#fff1d6' : '#6b717c'}}>{L.t}</div>;
        })}
        <svg width={FL.w} height={FL.h} style={{position: 'absolute', left: 0, top: 0}}>
          {[A, Bb].map((b, i) => { const x = b.x - FL.x, y = b.y - FL.y, sq = 6 * squeeze; return <g key={i} opacity={posts}>
            <rect x={x - 14 + sq} y={y - 4} width={8} height={b.h + 8} rx={3} fill={mix(AMBER, AMBER_L, pulse)} />
            <rect x={x + b.w - 6 - sq} y={y - 4} width={8} height={b.h + 8} rx={3} fill={mix(AMBER, AMBER_L, pulse)} /></g>; })}
        </svg>
      </Fx>
    </div>
    {so > 0 ? <Svg><g opacity={so}><rect x={sx} y={sy} width={sw} height={sh} rx={6} fill="none" stroke={C.blue} strokeWidth={3} />
      <g transform={`translate(${sx + sw + 10},${sy + sh / 2})`}><circle cx={14} cy={0} r={12} fill="none" stroke={C.blue} strokeWidth={4} /><line x1={23} y1={9} x2={34} y2={20} stroke={C.blue} strokeWidth={5} strokeLinecap="round" /></g></g></Svg> : null}
    <Illus x={1610} y={176} o={S.ease('so', 12)} />
  </>);
};
