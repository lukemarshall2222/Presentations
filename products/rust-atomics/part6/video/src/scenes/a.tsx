// S0 cold open, S1 one value, many owners
import React, {useMemo} from 'react';
import {Delaunay} from 'd3-delaunay';
import {MeshSurfaceSampler} from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import {Ring} from '../kit';
import {C, FONT, MONO, rgba, useS, TH, F, mix, seg, Sv, Tx, FieldBg, Kite, KLine, Stake, Flyer, handAt, ringAt, lineOf, rnd, mixHex, calmF} from '../world';
import {Note, Illus} from '../series';
import {RustCard, TerminalCard, CompilerMessage} from '../rustkit';
import {Stage3D, THREE, Matter, bakeMatter, snapAt, project, withSeed, type V3} from '../lib3d';
import {Ground3D, Stake3D, Kite3D, Flyer3D, Line3D, hand3, RING_Y} from '../field3d';
import * as code from '../code';

/** Thread colours for the eight stress threads: the series' four, then four more slates. */
export const T8 = [TH.main, TH.A, TH.B, TH.C, '#7f8aa3', '#b8bfcc', '#6b7488', '#cdd2dc'];
export const WHO_LAST = [15, 8, 13, 13, 12, 15, 16, 8];
const CAM: V3 = [0, 2.9, 11.5], LOOK: V3 = [0, 2.7, 0], FOV = 46;
const KITE0: V3 = [0.4, 6.6, -5];

/** Spots on the grass, sampled from the field's surface (MeshSurfaceSampler, seeded). */
const useSpots = (seed: string, n = 70) => useMemo(() => withSeed(seed, () => {
  const g = new THREE.PlaneGeometry(15, 7, 8, 4); g.rotateX(-Math.PI / 2); g.translate(0, 0, 0.2);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial());
  const s = new MeshSurfaceSampler(m).build(), v = new THREE.Vector3(), out: V3[] = [];
  while (out.length < n) { s.sample(v); if (Math.hypot(v.x, v.z) > 1.3) out.push([v.x, 0, v.z]); }
  return out;
}), [seed]);

/** The field of flyers. f: frames since the threads started; fin[t]: frame thread t finishes; mainOn: main still holds its Arc. */
export const FieldOfFlyers: React.FC<{f: number; fin: number[]; mainOn: boolean; lastGone: number; kiteDown: number; seed: string; extra?: React.ReactNode; markers?: number[]; stakeLift?: number}> =
  ({f, fin, mainOn, lastGone, kiteDown, seed, extra, markers, stakeLift = 0}) => {
    const spots = useSpots(seed);
    const kp: V3 = [KITE0[0] + kiteDown * 2.2, mix(KITE0[1], 0.25, kiteDown), mix(KITE0[2], -3, kiteDown)];
    const kr: [number, number, number] = [-Math.PI / 2 * kiteDown, 0, 0.5 * kiteDown];
    const fl: {p: V3; c: string; k: string}[] = [];
    if (mainOn) fl.push({p: spots[0], c: T8[0], k: 'main'});
    for (let t = 0; t < 8; t++) for (let slot = 0; slot < 2; slot++) {
      const done = f >= fin[t];
      if (slot === 0) { // the thread's own clone, held until it finishes (the last one until lastGone)
        const keep = !done || (t === 6 && f < lastGone);
        if (keep) fl.push({p: spots[1 + t * 3], c: T8[t], k: `m${t}`});
        continue;
      }
      if (f < 0 || done) continue;
      const per = 7 + Math.floor(rnd(seed + 'p' + t) * 9), ph = Math.floor(rnd(seed + 'o' + t) * per), ep = Math.floor((f + ph) / per);
      if (((f + ph) % per) / per < 0.55) fl.push({p: spots[(25 + t * 5 + ep * 11) % spots.length], c: T8[t], k: `c${t}-${ep}`});
    }
    const ring: V3 = [0, RING_Y, 0];
    return (
      <Stage3D p={CAM} look={LOOK} fov={FOV}>
        <Ground3D />
        <Stake3D lift={stakeLift} />
        <Kite3D p={kp} rot={kr} />
        {fl.map(q => <group key={q.k}><Flyer3D p={q.p} c={q.c} s={0.9} /><Line3D pts={[hand3(q.p).map((v, i) => i === 1 ? v * 0.9 : v) as V3, [ring[0], ring[1] + stakeLift, ring[2]], kp]} c={q.c} w={1.6} o={0.85} /></group>)}
        {(markers ?? [1, 1, 1, 1, 1, 1, 1, 1]).map((m, t) => m <= 0 ? null : <group key={t} position={[-5.25 + t * 1.5, 0, 5.2]}>
          <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.06, 0.06, 0.7, 8]} /><meshStandardMaterial color="#d9d4c7" /></mesh>
          <mesh position={[0, 0.78, 0]}><sphereGeometry args={[0.16, 16, 12]} /><meshStandardMaterial color={T8[t]} emissive={T8[t]} emissiveIntensity={0.5 * m} transparent opacity={0.35 + 0.65 * m} /></mesh>
        </group>)}
        {extra}
      </Stage3D>
    );
  };
export const markerScreen = (t: number) => project([-5.25 + t * 1.5, 0.78, 5.2], CAM, LOOK, FOV);

export const S0001: React.FC = () => {
  const S = useS();
  const f = S.f - S.at('copies');
  const span = S.at('dropped') - S.at('copies');
  // threads finish one by one after "dropped"; thread 6 (16 times last) is last here
  const order = [3, 7, 1, 4, 0, 5, 2, 6];
  const fin = Array.from({length: 8}, (_, t) => span + 6 + order.indexOf(t) * 7);
  const lastGone = S.at('last') - S.at('copies');
  const kd = S.ease('last', 60, 6);
  const markers = Array.from({length: 8}, (_, t) => (f >= fin[t] ? 0.15 : 1) * (S.on('eight') ? S.lin('eight', 10, t * 3) : 0));
  const count = Math.round(2_000_000 * seg(S.f, S.at('copies'), S.at('dropped')));
  return <>
    <FieldOfFlyers f={f} fin={fin} mainOn={f < 4} lastGone={lastGone} kiteDown={kd} seed="s0001" markers={markers} />
    <div style={{position: 'absolute', left: 1360, top: 140, width: 480, padding: '16px 24px', borderRadius: 14, background: rgba('#101216', 0.78), color: C.text, fontFamily: FONT, opacity: S.lin('copies', 12)}}>
      <div style={{fontSize: 26, fontWeight: 600, color: C.dim}}>copies made and thrown away</div>
      <div style={{fontFamily: MONO, fontSize: 56, fontWeight: 700, color: C.gold}}>{count.toLocaleString('en-US')}</div>
    </div>
    {Array.from({length: 8}, (_, t) => { const [x, y] = markerScreen(t); return S.on('ran') ? <div key={t} style={{position: 'absolute', left: x - 50, top: y - 110, width: 100, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: T8[t], opacity: S.lin('ran', 10, t * 4), textShadow: '0 2px 8px #000'}}>{WHO_LAST[t]}</div> : null; })}
    {S.on('ran') ? <div style={{position: 'absolute', left: 64, top: 352, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: S.lin('ran', 12, 20), textShadow: '0 2px 8px #000'}}>times each thread was the one to let go last, of 100 runs</div> : null}
    <TerminalCard x={60} y={130} s={26} at="dropped" d={10} cmd="" title="stress test" lines={code.STRESS.map(t => ({t, c: C.green}))} />
    <Note x={64} y={306} w={1000} at="ran" d={30}>measured on one ARM64 laptop, rustc 1.98.1</Note>
  </>;
};

/** Title: a folded kite lifts, its spars open, and the title is printed across the sail. */
export const S0002: React.FC = () => {
  const S = useS();
  const lift = S.ease(0, 34, 4), sp1 = S.ease(0, 16, 26), sp2 = S.ease(0, 16, 40), climb = S.ease(0, 40, 48);
  const open = Math.max(0.08, sp2);
  const x = mix(760, 960, lift), y = mix(900, mix(640, 450, climb), lift), rot = mix(-80, mix(-12, 0, climb), lift);
  const s = mix(1.2, 2.5, Math.max(sp1 * 0.4, climb));
  const sway = Math.sin(S.f / 16) * 1.5 * climb;
  return <>
    <FieldBg hy={700} id="s0002" />
    <Sv>
      <g transform={`rotate(${sway} ${x} ${y})`}>
        <Kite x={x} y={y} s={s} rot={rot} open={open} />
      </g>
    </Sv>
    <div style={{position: 'absolute', left: x - 300, top: y - 150, width: 600, textAlign: 'center', transform: `rotate(${rot + sway}deg)`, transformOrigin: '300px 150px',
      fontFamily: FONT, fontWeight: 800, fontSize: 78, lineHeight: 1.0, color: '#fff7ec', textShadow: '0 4px 10px rgba(0,0,0,0.4)',
      clipPath: `inset(0 ${100 - 100 * S.lin(0, 24, 52)}% 0 0)`}}>Counted<br />Out</div>
    <div style={{position: 'absolute', left: 160, right: 160, top: 900, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 600, color: C.text, opacity: S.lin('build', 14), textShadow: '0 2px 10px #000'}}>
      building Arc: shared ownership, weak pointers, and every ordering explained</div>
  </>;
};

// ---------------------------------------------------------------- S1-1 patches of the field (D3 Voronoi)
const FX0 = 60, FY0 = 120, FX1 = 1860, FY1 = 1000, STK: [number, number] = [960, 560];
/** A flyer seen from above: a coloured disc with a head dot. */
const TopFlyer: React.FC<{x: number; y: number; c: string; o?: number}> = ({x, y, c, o = 1}) => <g opacity={o}>
  <circle cx={x + 4} cy={y + 6} r={30} fill={rgba('#000000', 0.3)} /><circle cx={x} cy={y} r={30} fill={c} stroke="#1a1d22" strokeWidth={3} /><circle cx={x} cy={y - 4} r={13} fill={F.skin} /></g>;
export const S0101: React.FC = () => {
  const S = useS();
  // phases: Arc (one owner, then clones), last clone gone; box; reference; raw pointer: three owners again
  const a1 = S.ease('cloning', 30), lc = S.ease('lastclone', 50, 10), bx = S.ease('box', 18), rf = S.ease('reference', 20), rw = S.ease('raw', 30);
  // flyer positions (top view). Three positions put the stake exactly on the Voronoi vertex (equal distances).
  const tri = [0, 1, 2].map(k => { const a = -Math.PI / 2 + k * 2 * Math.PI / 3 + 0.3; return [STK[0] + Math.cos(a) * 300, STK[1] + Math.sin(a) * 300] as [number, number]; });
  const home: [number, number] = [480, 300];
  type P = {x: number; y: number; c: string; on: number};
  let pts: P[];
  if (!S.on('box')) {
    // the Arc story: one owner, two more walk on, then all leave one by one, the last one takes the kite down
    const enter = (k: number) => a1 * (k === 0 ? 1 : 1);
    pts = [
      {x: mix(home[0], tri[0][0], a1), y: mix(home[1], tri[0][1], a1), c: TH.A, on: 1 - seg(lc, 0.66, 0.9)},
      {x: mix(1900, tri[1][0], enter(1)), y: mix(980, tri[1][1], enter(1)), c: TH.B, on: (S.on('cloning') ? 1 : 0) * (1 - seg(lc, 0, 0.25))},
      {x: mix(20, tri[2][0], enter(2)), y: mix(980, tri[2][1], enter(2)), c: TH.C, on: (S.on('cloning') ? 1 : 0) * (1 - seg(lc, 0.33, 0.58))},
    ];
  } else if (!S.on('raw')) {
    pts = [{x: 560, y: 520, c: TH.A, on: bx}];
  } else {
    pts = tri.map((t, k) => ({x: mix(k === 0 ? 560 : k === 1 ? 1900 : 20, t[0], rw), y: mix(k === 0 ? 520 : 1000, t[1], rw), c: [TH.A, TH.B, TH.C][k], on: k === 0 ? 1 : rw}));
  }
  const live = pts.filter(p => p.on > 0.5);
  const del = live.length ? Delaunay.from(live, p => p.x, p => p.y) : null;
  const vor = del ? del.voronoi([FX0, FY0, FX1, FY1]) : null;
  const kiteGone = S.on('box') ? 0 : seg(lc, 0.86, 1);
  return <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><pattern id="s0101g" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill={F.grass} /><path d="M6,30 l-3,-8 M6,30 l2,-9 M26,14 l-3,-8 M26,14 l2,-9" stroke={F.grassL} strokeWidth={2} /></pattern></defs>
      <rect x={FX0} y={FY0} width={FX1 - FX0} height={FY1 - FY0} rx={20} fill="url(#s0101g)" />
      {vor ? live.map((p, i) => <path key={i} d={vor.renderCell(i)} fill={rgba(p.c, 0.2)} stroke={rgba(p.c, 0.9)} strokeWidth={4} />) : null}
      {/* a visitor's blanket inside the one patch, tied by a short cord: it must go before the flyer does */}
      {S.on('reference') && !S.on('raw') ? <g opacity={rf}>
        <rect x={700} y={640} width={180} height={120} rx={8} fill="#7d5ba6" stroke="#4d3770" strokeWidth={4} transform="rotate(-8 790 700)" />
        <path d="M712,650 L868,632 M716,680 L872,662 M720,710 L876,692 M724,740 L880,722" stroke="#9b7cc4" strokeWidth={4} />
        <path d={`M700,660 Q630,600 ${pts[0].x + 20},${pts[0].y + 20}`} stroke={F.tag} strokeWidth={4} fill="none" strokeDasharray="10 6" />
      </g> : null}
      <circle cx={STK[0]} cy={STK[1]} r={30} fill="none" stroke={F.brassD} strokeWidth={10} /><circle cx={STK[0]} cy={STK[1]} r={30} fill="none" stroke={F.brass} strokeWidth={6} /><circle cx={STK[0]} cy={STK[1]} r={12} fill={F.wood} />
      {/* the kite overhead, small, with its shadow */}
      <g opacity={1 - kiteGone}><Kite x={STK[0] + 40} y={STK[1] - 60 + kiteGone * 80} s={0.55} rot={18} /></g>
      {live.map((p, i) => <line key={'l' + i} x1={p.x} y1={p.y} x2={STK[0]} y2={STK[1]} stroke={rgba(F.line, 0.7)} strokeWidth={2.5} />)}
      {pts.map((p, i) => p.on > 0.01 ? <TopFlyer key={i} x={p.x} y={p.y} c={p.c} o={p.on} /> : null)}
    </svg>
    {[
      {t: <><span style={{fontFamily: MONO, color: C.teal}}>Arc::new(…)</span>, <span style={{fontFamily: MONO, color: C.blue}}>.clone()</span></>, a: 0, b: 'box'},
      {t: <><span style={{fontFamily: MONO, color: C.teal}}>Box</span>: one owner</>, a: 'box', b: 'reference'},
      {t: <><span style={{fontFamily: MONO, color: C.violet}}>&amp;T</span>: a lifetime</>, a: 'reference', b: 'raw'},
      {t: <><span style={{fontFamily: MONO, color: C.teal}}>Arc</span>: until the last clone is dropped</>, a: 'raw', b: undefined},
    ].map((c, i) => S.on(c.a) && (c.b === undefined || !S.on(c.b)) ? <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 136, textAlign: 'center', fontFamily: FONT, fontSize: 44, fontWeight: 700, color: C.text, opacity: S.lin(c.a, 12), textShadow: '0 2px 10px #000'}}>{c.t}</div> : null)}
    {S.on('lastclone') && !S.on('box') ? <div style={{position: 'absolute', left: 0, right: 0, top: 930, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, opacity: S.lin('lastclone', 12, 40), textShadow: '0 2px 10px #000'}}>the last owner leaves: the memory is freed</div> : null}
    {S.on('raw') ? <div style={{position: 'absolute', left: STK[0] - 300, width: 600, textAlign: 'center', top: STK[1] + 44, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: F.brassL, opacity: S.lin('raw', 12, 24), textShadow: '0 2px 8px #000'}}>a raw pointer: owned by none of them alone</div> : null}
    <Illus x={1660} y={940} />
  </>;
};

// ---------------------------------------------------------------- S1-2 the spare pattern
const HEX = (seed: string, k: number) => Array.from({length: 8}, (_, i) => { const v = i < 2 ? 0 : i === 2 ? 0x60 : Math.floor(rnd(seed + k + '-' + i) * 256); return v; }).reverse();
const ByteRow: React.FC<{x: number; y: number; bytes: number[]; zero?: number; label?: React.ReactNode; tint?: string}> = ({x, y, bytes, zero = 0, label, tint = C.teal}) => (
  <g>
    {bytes.map((b, i) => <g key={i}>
      <rect x={x + i * 112} y={y} width={100} height={84} rx={10} fill={mixHex('#1b1e25', '#3a2a12', zero)} stroke={zero > 0.5 ? C.gold : rgba(tint, 0.7)} strokeWidth={3} />
      <text x={x + i * 112 + 50} y={y + 56} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={700} fill={zero > 0.5 ? C.gold : C.text}>{(zero > 0.5 ? 0 : b).toString(16).padStart(2, '0')}</text>
    </g>)}
    {label}
  </g>
);
export const S0102: React.FC = () => {
  const S = useS();
  const tick = Math.floor(S.f / 6);
  const row1 = HEX('r1', tick), row2 = HEX('r2', tick + 3);
  const z1 = S.on('zero') && !S.on('optional') ? seg(S.f - S.at('zero'), 0, 10) * (1 - seg(S.f - S.at('zero'), 22, 30)) : 0;
  const z2 = S.ease('optional', 16, 34);
  const stampP = S.sp('zero', 12);
  return <>
    <RustCard code={code.ARCDATA1} x={80} y={150} s={30} hl={[{line: 1, at: 'inside', color: C.teal}]} />
    <RustCard code={code.ARC1} x={80} y={380} s={30} at="nonnull" hl={[{line: 1, at: 'nonnull', from: 9, to: 16, color: C.teal}]} />
    <Sv>
      <Tx x={1000} y={232} s={30} a="start" w={700} c={C.dim} f={MONO}>Arc&lt;u64&gt;</Tx>
      <ByteRow x={1000} y={256} bytes={row1} zero={z1} />
      {S.on('zero') ? <g opacity={Math.min(1, stampP) * (S.on('optional') ? 1 - S.lin('optional', 10) : 1)} transform={`translate(1440,300) rotate(-10) scale(${mix(1.6, 1, Math.min(1, stampP))})`}>
        <rect x={-120} y={-44} width={240} height={88} rx={12} fill="none" stroke={C.red} strokeWidth={7} /><text x={0} y={20} textAnchor="middle" fontFamily={FONT} fontSize={54} fontWeight={800} fill={C.red}>never</text></g> : null}
      {S.on('optional') ? <g opacity={S.lin('optional', 12)}>
        <Tx x={1000} y={482} s={30} a="start" w={700} c={C.dim} f={MONO}>Option&lt;Arc&lt;u64&gt;&gt;</Tx>
        <ByteRow x={1000} y={506} bytes={row2} zero={z2} />
        {z2 > 0.5 ? <Tx x={1000 + 4 * 112 - 6} y={650} s={40} w={800} c={C.gold} f={MONO}>None</Tx> : null}
      </g> : null}
      {S.on('both') ? <g opacity={S.lin('both', 12)}>
        <line x1={1000} x2={1884} y1={700} y2={700} stroke={C.text} strokeWidth={3} /><line x1={1000} x2={1000} y1={688} y2={712} stroke={C.text} strokeWidth={3} /><line x1={1884} x2={1884} y1={688} y2={712} stroke={C.text} strokeWidth={3} />
        <Tx x={1442} y={748} s={36} w={700}>8 bytes</Tx></g> : null}
    </Sv>
    {S.on('nonnull') ? <div style={{position: 'absolute', left: 84, top: 560, width: 840, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, opacity: S.lin('nonnull', 12, 16)}}>
      <span style={{fontFamily: MONO, color: C.teal}}>NonNull</span>: a pointer that can never be null</div> : null}
    <TerminalCard x={80} y={700} s={30} at="both" d={8} cmd="" title="sizes" lines={code.SIZES1.map(t => ({t, c: C.green}))} />
    <Note x={84} y={900} w={900} at="both" d={20}>on one ARM64 laptop, rustc 1.98.1 · addresses: illustration</Note>
  </>;
};

// ---------------------------------------------------------------- S1-3 a line over the stream
export const S0103: React.FC = () => {
  const S = useS();
  const hand = S.ease('sent', 34), sync = S.ease('sync', 20), send = S.ease('send', 50);
  const KX = 960, KY = 190, LX = 600, RX = 1320, FY = 510;
  // the second line travels across the water, hand to hand
  const [lhx, lhy] = handAt(LX, FY), [rhx, rhy] = handAt(RX, FY, 1, sync);
  const carryX = mix(lhx + 30, rhx - 0, hand), carryY = mix(lhy + 10, rhy, hand) - Math.sin(Math.PI * hand) * 30;
  const walk = send;
  const nearX = LX - walk * 700;
  return <>
    <FieldBg hy={330} id="s0103" />
    <Sv>
      {/* the stream between the two banks: the line between two thread lanes */}
      <path d={`M920,330 C900,430 880,520 860,640 L860,1080 L1060,1080 L1060,640 C1040,520 1020,430 1000,330 Z`} fill={F.stream} />
      <path d="M940,360 C925,440 905,540 890,640 M975,380 C965,470 950,560 960,700 M1010,420 C1020,520 1030,620 1035,760" stroke={F.streamL} strokeWidth={3} fill="none" opacity={0.6} strokeDasharray="30 22" strokeDashoffset={-calmF(S)} />
      <Kite x={KX} y={KY} s={0.9} rot={4} />
      {/* the near flyer's line */}
      <KLine pts={[[lhx, lhy], [KX, KY]]} c={TH.A} w={3.5} o={1 - seg(walk, 0, 0.2)} />
      {/* the second line: carried over the water, then held by the far flyer */}
      {S.on('sent') ? <KLine pts={[[carryX, carryY], [KX, KY]]} c={TH.B} w={3.5} /> : null}
      <Flyer x={nearX} y={FY} c={TH.A} up={1 - seg(walk, 0, 0.15)} face={walk > 0.05 ? -1 : 1} walk={walk * 6} o={1 - seg(walk, 0.7, 1)} />
      <Flyer x={RX} y={FY} c={TH.B} up={S.on('sent') ? Math.max(hand > 0.95 ? 1 : 0.4, sync) : 0.2} face={-1} />
      {S.on('sync') ? <g opacity={sync}>
        <path d={`M${LX},${FY - 140} L${KX - 20},${KY + 80}`} stroke={rgba(C.text, 0.5)} strokeWidth={3} strokeDasharray="6 10" />
        <path d={`M${RX},${FY - 140} L${KX + 20},${KY + 80}`} stroke={rgba(C.text, 0.5)} strokeWidth={3} strokeDasharray="6 10" />
      </g> : null}
      <Tx x={LX - 140} y={FY + 44} s={28} w={700} c={TH.A}>thread A</Tx>
      <Tx x={RX + 140} y={FY + 44} s={28} w={700} c={TH.B}>thread B</Tx>
      {S.on('send') ? <Tx x={RX + 60} y={FY - 190} s={26} a="start" w={600} c={C.gold} o={S.lin('send', 12, 40)}>may hold the last line: drops it here</Tx> : null}
    </Sv>
    <RustCard code={code.SENDSYNC} x={60} y={124} s={28} at="promise" hl={[{line: 0, at: 'send', from: 15, to: 28, color: C.gold}, {line: 0, at: 'sync', from: 15, to: 28, color: C.gold, out: 'send'}]} />
    {S.on('sent') && !S.on('both') ? <div style={{position: 'absolute', left: 1060, right: 60, top: 140, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, lineHeight: 1.25, opacity: S.lin('sent', 12, 30), textShadow: '0 2px 10px #000'}}>
      An Arc is sent to another thread. What must the value inside allow, and why?</div> : null}
    <Ring x={1700} y={370} r={64} />
    <CompilerMessage text={[...code.E_SYNC_HEAD, ...code.E_SYNC_NOTE].join('\n')} x={60} y={600} at="sync" />
    <CompilerMessage text={[...code.E_SEND_HEAD, ...code.E_SEND_NOTE].join('\n')} x={60} y={790} at="send" />
    <Illus x={1560} y={600} t="output trimmed" at="sync" />
  </>;
};

// ---------------------------------------------------------------- S1-4 the padlock drops (Matter.js)
const BAG = {x: 360, y: 770};
const usePadlock = () => useMemo(() => bakeMatter(150, (e) => {
  const lock = Matter.Bodies.rectangle(BAG.x + 150, BAG.y - 34, 52, 60, {restitution: 0.55, friction: 0.02, frictionAir: 0.004, density: 0.004});
  Matter.Body.setVelocity(lock, {x: -2.4, y: -6});
  Matter.Body.setAngularVelocity(lock, -0.08);
  const ground = Matter.Bodies.rectangle(900, BAG.y + 60 + 30, 3000, 60, {isStatic: true, friction: 0.02});
  Matter.Composite.add(e.world, [lock, ground]);
  return {track: [lock]};
}, 6), []);
export const S0104: React.FC = () => {
  const S = useS();
  const snaps = usePadlock();
  const k = S.f - S.at('leak');
  const lock = snapAt(snaps, k)[0];
  const opn = S.ease('leak', 20, 18), up = S.ease('leak', 50, 30);
  const kx = mix(BAG.x + 60, 430, up), ky = mix(BAG.y - 10, 300, up);
  const SX = 560, SY = 900;
  const look = S.ease('deref', 20);
  return <>
    <FieldBg hy={560} id="s0104" />
    <Sv>
      {/* the kite bag, hasped shut until "Box leak" */}
      <g transform={`translate(${BAG.x},${BAG.y})`}>
        <rect x={-150} y={-56} width={320} height={96} rx={30} fill="#3c4b5e" stroke="#26303d" strokeWidth={4} />
        <path d="M-130,-30 L150,-30" stroke="#2c3846" strokeWidth={4} strokeDasharray="12 8" />
        <g transform={`translate(0 ${-14 * opn}) rotate(${-24 * opn} -150 -56)`}><rect x={-150} y={-70} width={320} height={34} rx={14} fill="#4a5c73" stroke="#26303d" strokeWidth={4} /></g>
        <rect x={140} y={-50} width={20} height={34} rx={4} fill={F.brassD} />
      </g>
      {S.on('from') ? <KLine pts={[ringAt(SX, SY), [kx, ky + 40]]} c={F.line} w={3} p={S.ease('from', 24)} /> : null}
      <Kite x={kx} y={ky} s={mix(0.3, 1, up)} rot={mix(-80, 6, up)} open={mix(0.1, 1, up)} o={S.on('leak') ? Math.min(1, up * 3) : 0} />
      {/* the stake, marked NonNull, and the bridle ring dropping over it */}
      {S.on('from') ? <g opacity={S.lin('from', 10)}>
        <Stake x={SX} y={SY} dials={false} />
        <Tx x={SX - 30} y={SY - 150} s={28} a="end" w={700} f={MONO} c={C.teal}>NonNull</Tx>
      </g> : null}
      {/* the winder painted DerefMut, latched throughout */}
      <g transform={`translate(${SX + 150},${SY - 20})`} opacity={S.on('from') ? S.lin('from', 12, 10) : 0}>
        <rect x={-40} y={-40} width={80} height={80} rx={16} fill="#5b4632" stroke="#3a2c1e" strokeWidth={4} />
        <circle cx={0} cy={0} r={26} fill="#7a6046" /><rect x={-4} y={-30} width={8} height={30} fill="#3a2c1e" />
        <rect x={18} y={-56} width={30} height={26} rx={4} fill={C.red} /><path d="M24,-56 v-10 a9,9 0 0 1 18,0 v10" stroke={C.red} strokeWidth={5} fill="none" />
        <Tx x={0} y={78} s={26} w={700} f={MONO} c={C.red}>DerefMut</Tx>
      </g>
      {S.on('deref') ? [[110, 1000], [250, 1000], [420, 1000]].map(([x, y], i) => <g key={i} opacity={look}>
        <Flyer x={x} y={y} c={[TH.A, TH.B, TH.C][i]} s={0.7} up={0.15} />
        <path d={`M${x},${y - 110} L${kx},${ky + 40}`} stroke={rgba(C.text, 0.45)} strokeWidth={3} strokeDasharray="6 10" />
      </g>) : null}
      {/* the padlock marked Box: a baked drop that bounces twice and skids away */}
      {S.on('leak') ? <g transform={`translate(${lock.x},${lock.y}) rotate(${lock.a * 57.3})`}>
        <path d="M-16,-30 v-12 a16,16 0 0 1 32,0 v12" stroke="#9aa3b5" strokeWidth={7} fill="none" />
        <rect x={-26} y={-30} width={52} height={60} rx={8} fill={F.brass} stroke={F.brassD} strokeWidth={3} />
        <text x={0} y={12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#3a2c12">Box</text>
      </g> : <g transform={`translate(${BAG.x + 150},${BAG.y - 34})`}>
        <path d="M-16,-30 v-12 a16,16 0 0 1 32,0 v12" stroke="#9aa3b5" strokeWidth={7} fill="none" />
        <rect x={-26} y={-30} width={52} height={60} rx={8} fill={F.brass} stroke={F.brassD} strokeWidth={3} />
        <text x={0} y={12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#3a2c12">Box</text></g>}
    </Sv>
    <RustCard code={code.NEW1} x={880} y={128} s={26} at="alloc" out="deref" hl={[{line: lineOf(code.NEW1, 'Box::leak'), at: 'leak', color: C.gold}, {line: lineOf(code.NEW1, 'ref_count: AtomicUsize::new(1)'), at: 'alloc', color: C.teal, out: 'leak'}]} />
    <RustCard code={code.DATA1} x={880} y={640} s={26} at="helper" />
    <RustCard code={code.DEREF1} x={880} y={128} s={26} at="deref" />
    {S.on('nomut') ? <div style={{position: 'absolute', left: 884, top: 440, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.red, opacity: S.lin('nomut', 12)}}>
      no <span style={{fontFamily: MONO}}>DerefMut</span></div> : null}
    <Illus x={60} y={940} />
  </>;
};
