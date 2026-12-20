// A counter: numbering a tree in order, a variable seen from outside, State (radialWipe on the dial; the coupling's dial),
// and numbering with State (a three.js Line2 fat line walking the tree, a small dial riding its tip).
import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {Line2} from 'three/examples/jsm/lines/Line2.js';
import {LineGeometry} from 'three/examples/jsm/lines/LineGeometry.js';
import {LineMaterial} from 'three/examples/jsm/lines/LineMaterial.js';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {C, FONT, MONO, H, Svg, useS, rgba} from '../kit';
import {LeanCard, Info, leanGeom} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {Coupling, Dial} from '../coupling';
import {codeW, codeH, VChip, Sketch, TreeDraw, TNode, NumBadge, cl01, lerp, smooth} from '../world';
import {Stage, project, V3} from '../gallery';
import {ATREE, NUMBERING, PY, PY_OUT, NUMBER_PLAIN, STATE, NUMBER_STATE, NUMBERING_STATE} from '../code';

const ORDER = ['a', 'b', 'c', 'd', 'e'];

// ------------------------------------------------------------------ S0501 Numbering in order
const AL = ATREE.split('\n'), NL = NUMBERING.split('\n');
const T5: TNode[] = [
  {id: 'd', x: 1500, y: 250, label: 'd', kids: ['c', 'e']},
  {id: 'c', x: 1330, y: 360, label: 'c', kids: ['a', null]},
  {id: 'e', x: 1670, y: 360, label: 'e'},
  {id: 'a', x: 1190, y: 470, label: 'a', kids: [null, 'b']},
  {id: 'b', x: 1300, y: 580, label: 'b'},
];
const byId = Object.fromEntries(T5.map(n => [n.id, n]));
// the in-order walk, drawn as a dotted contour round the tree: down the left of each branch, under it, up its right
const WALK = 'M1440,214 C1360,230 1300,290 1280,330 C1230,380 1160,410 1140,450 C1120,520 1170,540 1190,520 C1230,520 1240,560 1250,600 C1270,650 1350,640 1340,580 C1330,520 1300,470 1330,420 C1380,430 1440,330 1500,300 C1580,330 1610,400 1630,420 C1660,450 1720,440 1720,360 C1700,300 1600,230 1560,214';
export const S0501: React.FC = () => {
  const S = useS();
  const treeO = S.on('last', 10) ? S.ease('last', 14, 10) : 0;
  const walk = S.on('label', 10) ? smooth(S.lin('label', 230, 10)) : 0;
  const walkO = S.on('awk') ? 1 - S.ease('awk', 14) : 1;
  const badgeAt = (k: number) => S.at('walk', 156 + k * 14);
  const lit: Record<string, number> = {};
  ORDER.forEach((id, k) => { lit[id] = S.on(badgeAt(k)) ? Math.max(0.25, 1 - S.lin(badgeAt(k), 24)) : 0; });
  const dep = S.on('dep') ? S.ease('dep', 14) : 0;
  const glow2 = S.on('dep', 20) ? S.ease('dep', 10, 20) : 0;
  const run = S.on('right') ? smooth(S.lin('right', 40)) : 0;
  const bpos = (id: string): [number, number] => [byId[id].x + 36, byId[id].y - 36];
  const [cX, cY] = bpos('c'), [dX, dY] = bpos('d'), [eX, eY] = bpos('e');
  const len1 = Math.hypot(dX - cX, dY - cY), len2 = Math.hypot(eX - dX, eY - dY);
  const d1 = cl01(run * (len1 + len2) / len1), d2 = cl01((run * (len1 + len2) - len1) / len2);
  return (<>
    <H at="last">Numbering in order</H>
    <LeanCard x={100} y={200} w={codeW(AL, 26)} s={26} at="last" lines={AL} />
    {treeO > 0 ? <TreeDraw nodes={T5} o={treeO} lit={lit} s={34} r={36} /> : null}
    {walk > 0 ? <Svg><defs><mask id="s0501walk" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
        <path d={WALK} stroke="#fff" strokeWidth={14} fill="none" pathLength={1} strokeDasharray={`${walk} 2`} /></mask></defs>
      <path d={WALK} mask="url(#s0501walk)" stroke={rgba(C.blue, 0.8 * walkO)} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" fill="none" /></Svg> : null}
    {walk > 0 ? <Lab x={1100} y={680} s={24} c={C.blue} o={Math.min(1, walk * 4) * walkO}>an in-order walk: left, the value, right</Lab> : null}
    {/* the left subtree of d, outlined; its highest number runs on into d and e */}
    {dep > 0 ? <Svg><rect x={1110} y={318} width={300} height={352} rx={30} fill={rgba(C.blue, 0.05 * dep)} stroke={rgba(C.blue, 0.8 * dep)} strokeWidth={3} strokeDasharray="10 8" />
      {run > 0 ? <><line x1={cX} y1={cY} x2={lerp(cX, dX, d1)} y2={lerp(cY, dY, d1)} stroke={C.gold} strokeWidth={3} />
        {d2 > 0 ? <line x1={dX} y1={dY} x2={lerp(dX, eX, d2)} y2={lerp(dY, eY, d2)} stroke={C.gold} strokeWidth={3} /> : null}</> : null}</Svg> : null}
    {dep > 0 ? <Lab x={1110} y={676} w={320} s={22} c={C.blue} o={dep}>left subtree of d</Lab> : null}
    {ORDER.map((id, k) => {
      if (!S.on(badgeAt(k))) return null;
      const [x, y] = bpos(id);
      const gl = id === 'c' ? glow2 : id === 'd' ? cl01(d1 * 1.2 - 0.2) * (run > 0 ? 1 : 0) : id === 'e' ? (d2 >= 1 ? 1 : 0) : 0;
      return <NumBadge key={id} x={x} y={y} v={String(k)} p={S.sp(badgeAt(k))} glow={gl} s={24} />;
    })}
    <Info x={100} y={712} w={codeW(NL, 22) + 10} s={22} at="awk" d={10} lines={NL} />
  </>);
};

// ------------------------------------------------------------------ S0502 A variable you can change
const PYL = PY.split('\n'), NPL = NUMBER_PLAIN.split('\n');
const HB = {x: 1220, y: 330, w: 600, h: 300};      // the helper, seen from outside
const NUMBOX = {x: 1220, y: 196};
export const S0502: React.FC = () => {
  const S = useS();
  const pyO = S.on('py') ? S.sp('py') : 0;
  const pyDim = S.on('novar') ? 1 - 0.55 * S.ease('novar', 12) : 1;
  const outO = S.on('py', 40) ? S.ease('py', 12, 40) * (S.on('outside') ? 1 - S.ease('outside', 12) : 1) : 0;
  const ch = (k: number) => S.at('change', 20 + k * 22);
  let v = 0; for (let k = 0; k < 6; k++) if (S.on(ch(k))) v = k;
  const push = S.on(ch(v)) && v > 0 ? smooth(S.lin(ch(v), 10)) : 1;
  const numLit = S.on('change') ? S.ease('change', 10) * (1 - S.lin('novar', 10)) : 0;
  const box = S.on('outside') ? smooth(S.lin('outside', 26)) : 0;
  const inW = S.on('start') ? S.ease('start', 12) : 0, outW = S.on('end') ? S.ease('end', 12) : 0;
  const nbx = lerp(NUMBOX.x, HB.x + HB.w / 2 - 70, box), nby = lerp(NUMBOX.y, HB.y + HB.h / 2 - 30, box);
  const g = leanGeom(100, 700, 22);
  const nCol = NPL[1].indexOf('(n') + 1, iCol = NPL[6].indexOf('(i') + 1;
  const link = S.on('arg', 20) ? S.ease('arg', 16, 20) : 0;
  const winY = HB.y + HB.h / 2;
  const Win: React.FC<{x: number; t: string; p: number; c: string}> = ({x, t, p, c}) => (
    <div style={{position: 'absolute', left: x - 44, top: winY - 40, width: 88, height: 80, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${rgba(c, 0.4 + 0.6 * p)}`,
      background: p > 0 ? rgba(c, 0.16 * p) : '#151820', boxShadow: p > 0 ? `0 0 ${24 * p}px ${rgba(c, 0.6 * p)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: MONO, fontSize: 40, fontWeight: 800, color: c, opacity: box}}><span style={{opacity: p}}>{t}</span></div>
  );
  return (<>
    <H at="py">A variable you can change</H>
    <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, pyO * 1.5) * pyDim, transform: `translateY(${(1 - pyO) * 30}px)`}}>
      <Sketch x={100} y={196} w={1040} head="Python" tag="another language" lines={PYL} s={22} />
      {S.on('change', 10) ? <div style={{position: 'absolute', left: 100 + 2 + 15.4 + 12 * 13.2 - 6, top: 196 + 2 + 11 + 24 + 7.7 + 9 * 30.8, width: 8 * 13.2 + 12, height: 30.8,
        borderRadius: 6, background: rgba(C.gold, 0.2 * S.ease('change', 10, 10) * (1 - S.lin('novar', 10)))}} /> : null}
    </div>
    {outO > 0 ? <div style={{position: 'absolute', left: 100, top: 196 + 560, width: 1040, boxSizing: 'border-box', borderRadius: 14, border: `2px solid ${rgba(C.slate, 0.4)}`, background: '#1c1f25',
      padding: '10px 16px', fontFamily: MONO, fontSize: 22, lineHeight: 1.35, color: C.slate, opacity: outO, wordBreak: 'break-all'}}>
      <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, marginBottom: 4}}>Python prints</div>{PY_OUT}</div> : null}
    {/* num: overwritten as it goes; then seen from outside, inside a closed box with two windows */}
    {S.on('py', 20) ? <div style={{position: 'absolute', left: nbx, top: nby, opacity: S.ease('py', 12, 20)}}>
      <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.slate, marginBottom: 6}}>num</div>
      <div style={{position: 'relative', width: 140, height: 84, overflow: 'hidden', borderRadius: 14, border: `3px solid ${rgba(C.gold, 0.5 + 0.5 * numLit)}`, background: '#171b22',
        boxShadow: numLit > 0 ? `0 0 ${20 * numLit}px ${rgba(C.gold, 0.5 * numLit)}` : undefined}}>
        {v > 0 && push < 1 ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 800, color: C.gold, transform: `translateY(${-push * 84}px)`}}>{v - 1}</div> : null}
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 800, color: C.gold, transform: `translateY(${(1 - push) * 84}px)`}}>{v}</div>
      </div>
    </div> : null}
    {box > 0 ? <>
      <div style={{position: 'absolute', left: HB.x, top: HB.y, width: HB.w, height: HB.h, boxSizing: 'border-box', borderRadius: 24, border: `3px solid ${rgba(C.slate, 0.8 * box)}`,
        background: rgba('#2a2f3a', 0.55 * box)}} />
      <Lab x={HB.x + 24} y={HB.y + 16} s={26} c={C.slate} o={box} mono>helper</Lab>
      <Win x={HB.x} t="0" p={inW} c={C.teal} />
      <Win x={HB.x + HB.w} t="5" p={outW} c={C.gold} />
      <Lab x={HB.x - 80} w={160} center y={winY + 52} s={22} c={C.teal} o={inW}>starts</Lab>
      <Lab x={HB.x + HB.w - 80} w={160} center y={winY + 52} s={22} c={C.gold} o={outW}>ends</Lab>
    </> : null}
    <LeanCard x={100} y={700} w={codeW(NPL, 22)} s={22} at="arg" lines={NPL}
      marks={[{at: S.at('arg', 30), line: 2, a: nCol, b: nCol + 1, c: C.teal}, {at: S.at('arg', 44), line: 7, a: iCol, b: iCol + 1, c: C.gold}]} />
    {link > 0 ? <Svg>
      <path d={`M${HB.x},${winY + 42} C${HB.x},${g.mid(2)} ${HB.x - 80},${g.mid(2)} ${g.col(NPL[1].length) + 16},${g.mid(2)}`} stroke={rgba(C.teal, 0.85 * link)} strokeWidth={3} fill="none" strokeDasharray="8 6" />
      <path d={`M${HB.x + HB.w},${winY + 42} V${g.mid(7) - 60} Q${HB.x + HB.w},${g.mid(7)} ${HB.x + HB.w - 60},${g.mid(7)} H${g.col(NPL[6].length) + 16}`} stroke={rgba(C.gold, 0.85 * link)} strokeWidth={3} fill="none" strokeDasharray="8 6" />
    </Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 State (radialWipe; the coupling's dial)
const STL = STATE.split('\n');
const BD = {x: 1460, y: 330, r: 104};
export const S0503: React.FC = () => {
  const S = useS();
  const lineAt = (i: number) => (i < 2 ? 'name' : i < 5 ? 'ok' : i < 8 ? 'get' : i < 11 ? 'set' : 'first');
  const dialO = S.on('name', 20) ? S.ease('name', 14, 20) : 0;
  const rowO = S.on('fn', 30) ? S.ease('fn', 12, 30) : 0;
  const getCopy = S.on('get', 30) ? smooth(S.lin('get', 22, 30)) : 0;
  const wipe = S.on('set', 40) ? smooth(S.lin('set', 40, 40)) : 0;
  const setOn = S.on('set');
  const cIn = S.on('first', 20) ? S.sp('first', 20) : 0;
  const dp = S.on('pass') ? S.lin('pass', 50, 4) : 0;
  const RY = 560;
  // what the pair row shows: s -> (s', x); ok: (s, x); get: (5, 5); set 6: (6, ())
  const phase = setOn ? 'set' : S.on('get') ? 'get' : S.on('ok') ? 'ok' : 'fn';
  const st = phase === 'fn' ? "s'" : phase === 'ok' ? 's' : phase === 'get' ? '5' : '6';
  const val = phase === 'fn' || phase === 'ok' ? 'x' : phase === 'get' ? (getCopy >= 1 ? '5' : '') : '()';
  const inS = phase === 'get' || phase === 'set' ? '5' : 's';
  const hand = wipe * 360;
  const pulse = (d: number) => (S.on('fn', d) ? Math.sin(Math.PI * cl01(S.lin('fn', 40, d))) : 0);
  const g1 = pulse(110), g2 = pulse(150);
  return (<>
    <H at="name">State</H>
    <LeanCard x={100} y={200} w={codeW(STL, 22)} s={22} at="name" lines={STL.map((t, i) => (i < 2 ? t : {t, at: lineAt(i)}))}
      hl={[{at: 'ok', a: 4, b: 5, c: C.gold, until: 'get'}, {at: 'get', a: 7, b: 8, c: C.teal, until: 'set'}, {at: 'set', a: 10, b: 11, c: C.red, until: 'first'}, {at: 'first', a: 13, b: 16, c: C.blue}]} />
    {/* the counter dial, with set's wipe from 5 to 6 */}
    {dialO > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: dialO}}>
      <Dial x={BD.x} y={BD.y} r={BD.r} only="body" />
      <Dial x={BD.x} y={BD.y} r={BD.r} only="face" v="6" />
      <Fx x={BD.x - BD.r} y={BD.y - BD.r} w={2 * BD.r} h={2 * BD.r} effects={[radialWipe({progress: wipe, startAngle: 0, direction: 'clockwise', feather: 6, disabled: wipe <= 0})]}>
        <svg width={2 * BD.r} height={2 * BD.r} style={{position: 'absolute', left: 0, top: 0}}><circle cx={BD.r} cy={BD.r} r={BD.r * 0.62} fill="#141820" /></svg>
        <div style={{position: 'absolute', left: 0, top: 0, width: 2 * BD.r, height: 2 * BD.r, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: BD.r * 0.82, color: C.gold}}>5</div>
      </Fx>
      {wipe > 0 && wipe < 1 ? <Svg><line x1={BD.x} y1={BD.y} x2={BD.x + Math.sin(hand * Math.PI / 180) * BD.r * 0.8} y2={BD.y - Math.cos(hand * Math.PI / 180) * BD.r * 0.8} stroke={C.text} strokeWidth={4} strokeLinecap="round" /></Svg> : null}
      <Illus x={BD.x + BD.r + 24} y={BD.y - 20} />
      <Lab x={BD.x - 120} w={240} center y={BD.y + BD.r + 14} s={24} c={C.dim}>the counter</Lab>
    </div> : null}
    {setOn ? <div style={{position: 'absolute', left: BD.x - BD.r - 250, top: BD.y - 30, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.red, opacity: S.ease('set', 10)}}>set 6</div> : null}
    {/* a State step: a starting state in, a pair out */}
    {rowO > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: rowO}}>
      <VChip x={1150} y={RY} t={inS} s={34} c={C.teal} />
      <Svg><path d={`M1196,${RY} H1268`} stroke={C.blue} strokeWidth={4} /><path d={`M1256,${RY - 10} l12,10 l-12,10`} stroke={C.blue} strokeWidth={4} fill="none" strokeLinecap="round" /></Svg>
      <div style={{position: 'absolute', left: 1290, top: RY - 40, height: 80, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.dim}}>
        <span>(</span>
        <span style={{minWidth: 64, textAlign: 'center', padding: '2px 12px', borderRadius: 10, border: `2.5px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.12 + 0.2 * g1), color: C.teal, fontSize: 34, boxShadow: g1 > 0 ? `0 0 ${20 * g1}px ${rgba(C.teal, 0.6 * g1)}` : undefined}}>{st}</span>
        <span>,</span>
        <span style={{minWidth: 64, textAlign: 'center', padding: '2px 12px', borderRadius: 10, border: `2.5px solid ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.12 + 0.2 * g2), color: C.gold, fontSize: 34, boxShadow: g2 > 0 ? `0 0 ${20 * g2}px ${rgba(C.gold, 0.6 * g2)}` : undefined}}>{val || ' '}</span>
        <span>)</span>
      </div>
      <Lab x={1100} y={RY + 50} s={22} c={C.dim}>start state</Lab>
      <Lab x={1330} y={RY + 50} s={22} c={C.dim}>final state, value</Lab>
    </div> : null}
    {getCopy > 0 && getCopy < 1 ? <VChip x={lerp(BD.x, 1470, getCopy)} y={lerp(BD.y, RY, getCopy)} t="5" s={34} /> : null}
    {cIn > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, cIn * 1.5), transform: `translateY(${(1 - cIn) * 40}px)`}}>
      <Coupling x={1100} y={660} s={0.8} label="andThen" tag="State Nat" left="set 6" right="fun () => get" kind="dial" p={dp} dial="6" value="()" />
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 Numbering with State (three.js Line2)
const NSL = NUMBER_STATE.split('\n'), NSO = NUMBERING_STATE.split('\n');
type N3 = {id: string; x: number; z: number; kids?: [string | null, string | null]};
const T3: N3[] = [{id: 'd', x: 0.6, z: -2.6, kids: ['c', 'e']}, {id: 'c', x: -1.4, z: -0.9, kids: ['a', null]}, {id: 'e', x: 2.6, z: -0.9}, {id: 'a', x: -2.8, z: 0.8, kids: [null, 'b']}, {id: 'b', x: -1.5, z: 2.5}];
const B3 = Object.fromEntries(T3.map(n => [n.id, n]));
const RR = 0.95, Y0 = 0.08;
// the walk: down the left of each branch, under it (the visit), up its right; leaves are small bumps
const tourPts = (() => {
  const pts: THREE.Vector3[] = [], visits: Record<string, number> = {};
  const P = (x: number, z: number) => pts.push(new THREE.Vector3(x, Y0, z));
  const go = (id: string) => {
    const n = B3[id];
    P(n.x - RR, n.z - 0.15);
    const [l, r] = n.kids ?? [null, null];
    if (l) go(l); else P(n.x - RR * 0.9, n.z + RR * 0.75);
    P(n.x, n.z + RR); visits[id] = pts.length - 1;
    if (r) go(r); else P(n.x + RR * 0.9, n.z + RR * 0.75);
    P(n.x + RR, n.z - 0.15);
  };
  P(B3.d.x - 1.6, B3.d.z - 1.0);
  go('d');
  P(B3.d.x + 1.6, B3.d.z - 1.0);
  return {pts, visits};
})();
const CURVE = new THREE.CatmullRomCurve3(tourPts.pts, false, 'centripetal');
const NS = 400;
const SAMPLES = CURVE.getSpacedPoints(NS);
// the curve parameter at each visit: the sample nearest the visit point
const VISIT_U: Record<string, number> = Object.fromEntries(Object.entries(tourPts.visits).map(([id, i]) => {
  const p = tourPts.pts[i]; let best = 0, bd = 1e9;
  SAMPLES.forEach((q, k) => { const d = q.distanceTo(p); if (d < bd) { bd = d; best = k; } });
  return [id, best / NS];
}));
const ST3 = {x: 1000, y: 190, w: 860, h: 520};
const CAM3: {p: V3; look: V3; fov: number} = {p: [0, 7.2, 6.0], look: [0, 0, 0.3], fov: 42};
const Trail: React.FC<{u: number}> = ({u}) => {
  const n = Math.max(2, Math.round(u * NS) + 1);
  const line = useMemo(() => {
    const mat = new LineMaterial({color: 0x6aa5ff, linewidth: 10, worldUnits: false, transparent: true, opacity: 0.95});
    mat.resolution.set(ST3.w, ST3.h);
    return new Line2(new LineGeometry(), mat);
  }, []);
  const pos = useMemo(() => {
    const a: number[] = [];
    SAMPLES.slice(0, n).forEach(p => a.push(p.x, p.y, p.z));
    return a;
  }, [n]);
  line.geometry.dispose();
  line.geometry = new LineGeometry();
  (line.geometry as LineGeometry).setPositions(pos);
  line.computeLineDistances();
  useEffect(() => () => { line.geometry.dispose(); (line.material as THREE.Material).dispose(); }, [line]);
  return <primitive object={line} />;
};
export const S0504: React.FC = () => {
  const S = useS();
  const t0 = S.at('left', 4), t1 = S.at('zero', -10);
  const u = S.on('left', 4) ? cl01((S.f - t0) / (t1 - t0)) : 0;
  const tip = CURVE.getPointAt(Math.max(0.0001, u));
  const count = ORDER.filter(id => u >= VISIT_U[id]).length;
  const pr = (p: V3) => { const [x, y] = project(p, CAM3.p, CAM3.look, CAM3.fov, ST3.w, ST3.h); return [ST3.x + x, ST3.y + y]; };
  const [tx, ty] = pr([tip.x, tip.y, tip.z]);
  const dialO = S.on('left', 4) ? S.ease('left', 10, 4) * (S.on('drop') ? 1 - S.ease('drop', 20, 10) : 1) : 0;
  const stageO = S.on('now', 10) ? S.ease('now', 14, 10) : 0;
  const stampAt = (id: string) => t0 + VISIT_U[id] * (t1 - t0);
  return (<>
    <H at="now">Numbering with State</H>
    <LeanCard x={100} y={200} w={codeW(NSL, 22)} s={22} at="now" lines={NSL}
      marks={[{at: S.at('drop', 110), line: 6, a: 6, b: 9, c: C.teal}, {at: S.at('drop', 118), line: 7, a: 6, b: 9, c: C.teal}]}
      hl={[{at: 'left', a: 5, b: 5, c: C.blue, until: 'get'}, {at: 'get', a: 6, b: 7, c: C.gold, until: 'right'}, {at: 'right', a: 8, b: 9, c: C.blue, until: 'zero'}, {at: 'zero', a: 10, b: 10, c: C.teal}]} />
    <div style={{position: 'absolute', left: 0, top: 0, opacity: stageO}}>
      <Stage x={ST3.x} y={ST3.y} w={ST3.w} h={ST3.h} p={CAM3.p} look={CAM3.look} fov={CAM3.fov}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[-4, 10, 6]} intensity={1.4} castShadow />
        <mesh position={[0, -0.06, 0]} receiveShadow><boxGeometry args={[9.4, 0.1, 7.6]} /><meshStandardMaterial color="#1b2029" /></mesh>
        {T3.map(n => (n.kids ?? [null, null]).map((k, i) => {
          const to = k ? B3[k] : {x: n.x + (i ? 0.8 : -0.8), z: n.z + 1.1};
          const dx = to.x - n.x, dz = to.z - n.z, len = Math.hypot(dx, dz);
          return <mesh key={`${n.id}${i}`} position={[(n.x + to.x) / 2, 0.03, (n.z + to.z) / 2]} rotation={[0, -Math.atan2(dz, dx), 0]}>
            <boxGeometry args={[len, 0.04, 0.07]} /><meshStandardMaterial color="#5b6372" /></mesh>;
        }))}
        {T3.map(n => (n.kids ?? [null, null]).map((k, i) => k ? null : <mesh key={`l${n.id}${i}`} position={[n.x + (i ? 0.8 : -0.8), 0.05, n.z + 1.1]}><cylinderGeometry args={[0.13, 0.13, 0.08, 16]} /><meshStandardMaterial color="#596170" /></mesh>))}
        {T3.map(n => <mesh key={n.id} position={[n.x, 0.1, n.z]} castShadow><cylinderGeometry args={[0.5, 0.5, 0.2, 32]} /><meshStandardMaterial color="#2c3340" roughness={0.6} /></mesh>)}
        {u > 0 ? <Trail u={u} /> : null}
      </Stage>
      {/* letters and badges, placed by projecting the 3D positions */}
      {T3.map(n => { const [x, y] = pr([n.x, 0.2, n.z]); return <div key={n.id} style={{position: 'absolute', left: x - 30, top: y - 24, width: 60, textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{n.id}</div>; })}
      {T3.map((n, k) => {
        const [x, y] = pr([n.x + 0.62, 0.2, n.z - 0.55]);
        const at = stampAt(n.id), on = S.f >= at;
        return <NumBadge key={n.id} x={x} y={y} s={22} blank={!on} v={String(ORDER.indexOf(n.id))} p={on ? S.sp(at) : 0} glow={on ? Math.max(0, 1 - (S.f - at) / 16) : 0} />;
        void k;
      })}
    </div>
    {dialO > 0 ? <Dial x={tx + 34} y={ty - 40} r={30} v={String(count)} lit={0.6} style={{opacity: dialO}} /> : null}
    {S.on('drop', 10) ? <Lab x={tx + 74} y={ty - 56} s={24} c={C.dim} o={S.ease('drop', 10, 10) * (1 - S.ease('drop', 12, 40))}>.snd drops it</Lab> : null}
    {S.on('drop', 110) ? <Lab x={100} y={200 + codeH(NSL.length, 22) + 16} s={24} c={C.teal} o={S.ease('drop', 10, 110)}>one variable, so get and set need no name for it</Lab> : null}
    <Info x={100} y={724} w={codeW(NSO, 22) + 10} s={22} at="zero" d={20} lines={NSO} />
  </>);
};
void Fx;
