// S1: a queue behind a lock
import React, {useMemo, useLayoutEffect} from 'react';
import * as d3 from 'd3';
import R3 from '@dimforge/rapier3d-compat';
import {C, FONT, MONO, rgba, useS, P, Park, Sv, Tx, mix, seg, ease, cl01, Vignette, Envelope, Bell, Padlock, Hand, TH} from '../world';
import {Illus, Note} from '../series';
import {RustCard, rustGeom} from '../rustkit';
import {Stage3D, useBaked, once, THREE, project, V3} from '../lib3d';
import * as code from '../code';

type K = string | number;
const ChipLine: React.FC<{x: number; y: number; at: K; t: React.ReactNode; c?: string; lit?: number; mono?: boolean; s?: number}> = ({x, y, at, t, c = C.teal, lit = 1, mono, s = 34}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.6) * (0.4 + 0.6 * lit), transform: `translateX(${(1 - p) * 40}px)`, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: C.text,
    padding: '10px 26px', borderRadius: 16, background: rgba(c, 0.10 + 0.12 * lit), border: `2.5px solid ${rgba(c, 0.4 + 0.5 * lit)}`, whiteSpace: 'nowrap'}}>{t}</div>;
};

// ------------------------------------------------------------------ S0101 · who sends to whom (D10 Chords)
const RING = {x: 700, y: 585, r0: 300, r1: 342};
const GC = [TH.main, TH.A, TH.B, TH.C];
const PAT: [number, number][][] = [
  [[0, 1]],
  [[1, 0], [2, 0], [3, 0]],
  [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3], [2, 0], [3, 1]],
];
const ribbons = (pat: [number, number][]) => {
  const g0 = (i: number) => -Math.PI / 4 + i * (Math.PI / 2) + 0.07, g1 = (i: number) => -Math.PI / 4 + (i + 1) * (Math.PI / 2) - 0.07;
  const ends: {g: number; k: number}[][] = [[], [], [], []];
  pat.forEach(([a, b], k) => { ends[a].push({g: a, k: 2 * k}); ends[b].push({g: b, k: 2 * k + 1}); });
  const slot: Record<number, {startAngle: number; endAngle: number; radius: number}> = {};
  ends.forEach((list, g) => list.forEach((e, j) => { const span = (g1(g) - g0(g)) / list.length, w = Math.min(span - 0.04, 0.32), mid = g0(g) + span * (j + 0.5); slot[e.k] = {startAngle: mid - w / 2, endAngle: mid + w / 2, radius: RING.r0 - 6}; }));
  const rb = d3.ribbonArrow<any, any>().headRadius(26);
  return pat.map(([a], k) => ({d: rb({source: slot[2 * k], target: slot[2 * k + 1]}) as unknown as string, c: GC[a]}));
};
export const S0101: React.FC = () => {
  const S = useS();
  const R = useMemo(() => PAT.map(ribbons), []);
  const arc = d3.arc<any>().innerRadius(RING.r0).outerRadius(RING.r1);
  // which pattern is showing: each holds for its phrase; on "no single design" the ring cycles once and stops on none
  const c0 = S.at('single');
  const cyc = (i: number) => seg(S.f, c0 + i * 22, c0 + i * 22 + 8) * (1 - seg(S.f, c0 + i * 22 + 18, c0 + i * 22 + 26));
  const show = [
    S.lin('one', 14) * (1 - S.lin('many', 10, -4)) + cyc(0),
    S.lin('many', 14) * (1 - S.lin('several', 10, -4)) + cyc(1),
    S.lin('several', 14) * (1 - S.lin('single', 10, -6)) + cyc(2),
  ];
  const which = S.on('single') ? -1 : S.on('several') ? 2 : S.on('many') ? 1 : S.on('one') ? 0 : -1;
  return <>
    <Sv>
      <g transform={`translate(${RING.x},${RING.y})`}>
        {GC.map((c, i) => { const p = S.ease(0, 26, 4 + i * 6); const a0 = -Math.PI / 4 + i * (Math.PI / 2) + 0.07, a1 = -Math.PI / 4 + (i + 1) * (Math.PI / 2) - 0.07;
          return <path key={i} d={arc({startAngle: a0, endAngle: mix(a0, a1, p)})!} fill={c} />; })}
        {R.map((rs, pi) => show[pi] > 0.01 ? <g key={pi} opacity={cl01(show[pi])}>
          {rs.map((r, k) => <path key={k} d={r.d} fill={r.c} fillOpacity={0.72} stroke={C.bg} strokeWidth={2} />)}
        </g> : null)}
      </g>
    </Sv>
    <ChipLine x={1200} y={250} at="one" t="one to one" lit={which === 0 ? 1 : 0} />
    <ChipLine x={1200} y={350} at="many" t="many to one" lit={which === 1 ? 1 : 0} />
    <ChipLine x={1200} y={450} at="several" t="many to many" lit={which === 2 ? 1 : 0} />
    <ChipLine x={1200} y={620} at="wait" t="blocking or not" c={C.gold} lit={S.on('through') ? 0 : 1} />
    <ChipLine x={1200} y={720} at="through" t="throughput or latency" c={C.gold} lit={S.on('single') ? 0 : 1} />
  </>;
};

// ------------------------------------------------------------------ S0102 · the notice case (SVG)
/** The park's glass-fronted notice case, its frame at (x, y) w × h, on a post; children are drawn inside the glass. */
const NoticeCase: React.FC<{x: number; y: number; w: number; h: number; lock: number; ring: number; children?: React.ReactNode; lean?: number}> = ({x, y, w, h, lock, ring, children, lean = 0}) => (
  <g>
    <rect x={x + w / 2 - 16} y={y + h} width={32} height={300} fill={P.woodLo} />
    <g transform={`skewX(${lean})`} style={{transformOrigin: `${x + w / 2}px ${y + h}px`, transformBox: 'view-box'} as any}>
      <rect x={x - 18} y={y - 18} width={w + 36} height={h + 36} rx={10} fill={P.wood} />
      <rect x={x} y={y} width={w} height={h} fill="#1d2b33" />
      {children}
      <rect x={x} y={y} width={w} height={h} fill="rgba(200,230,255,0.07)" />
      <path d={`M${x + 30},${y + 20} l120,${h - 40} M${x + 90},${y + 20} l60,${h * 0.5}`} stroke="rgba(255,255,255,0.13)" strokeWidth={10} />
      <path d={`M${x - 24},${y - 22} L${x + w / 2},${y - 70} L${x + w + 24},${y - 22} Z`} fill={P.woodHi} />
    </g>
    <Padlock x={x + w + 18} y={y + h / 2} s={1.3} open={lock} />
    <Bell x={x + w + 10} y={y - 10} ring={ring} s={1.1} />
  </g>
);
export const S0102: React.FC = () => {
  const S = useS();
  const VX = 1010, VY = 140, VW = 810, VH = 830;
  const CX = 120, CY = 170, CW = 520, CH = 300;
  const open = (k: K, d0: number, d1: number) => seg(S.f, S.at(k, d0), S.at(k, d0 + 8)) * (1 - seg(S.f, S.at(k, d1), S.at(k, d1 + 8)));
  const lock = Math.max(open('send', -4, 26), open('recv', -4, 26), open('empty', -4, 16), open('wakes', -4, 26));
  const ring = seg(S.f, S.at('wakes', 22), S.at('wakes', 60));
  const slotX = (i: number) => CX + 70 + i * 80;
  // the envelope sent on "send" goes in at the back and is taken from the front on "recv"; the one sent on "wakes" goes to the waiting receiver
  const inA = S.ease('send', 22), outA = S.ease('recv', 22, 4);
  const inB = S.ease('wakes', 20), outB = S.ease('wakes', 22, 36);
  const eA = {x: mix(mix(CX + CW + 200, slotX(5), inA), slotX(0), seg(S.f, S.at('recv'), S.at('recv', 14))) - outA * 360, o: inA > 0 && outA < 1 ? 1 : 0};
  const eB = {x: mix(CX + CW + 200, slotX(5), inB) - outB * 520, o: inB > 0 && outB < 1 ? 1 : 0};
  const waiting = S.on('empty', 4) ? cl01(S.lin('empty', 12, 4)) : 0;
  return <>
    <RustCard code={code.MUTEX_STRUCT} x={90} y={140} w={880} s={26} at={0} d={4} border={C.violet}
      hl={[{line: 1, at: 'deque', from: 11, to: 29, color: C.teal}, {line: 2, at: 'empty', color: C.blue}]} />
    <RustCard code={code.MUTEX_SEND} x={90} y={360} w={880} s={26} at="send" d={-10} border={TH.A}
      hl={[{line: 1, at: 'send', color: C.gold}, {line: 2, at: 'wakes', color: C.gold}]} />
    <RustCard code={code.MUTEX_RECV} x={90} y={580} w={880} s={26} at="recv" d={-10} border={TH.main}
      hl={[{line: 3, at: 'recv', color: C.green, out: 'empty'}, {line: 6, at: 'empty', color: C.blue}]} />
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v12" ground={0.62} dusk={0.5}>
      <NoticeCase x={CX} y={CY} w={CW} h={CH} lock={lock} ring={ring}>
        <rect x={CX + 30} y={CY + CH - 70} width={CW - 60} height={14} fill={P.woodHi} />
        <text x={CX + 40} y={CY + 50} fontFamily={FONT} fontWeight={700} fontSize={26} fill={rgba(C.text, 0.7)}>front</text>
        <text x={CX + CW - 40} y={CY + 50} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={26} fill={rgba(C.text, 0.7)}>back</text>
        <g clipPath="url(#v12clip)">
          {eA.o ? <Envelope x={eA.x} y={CY + CH - 110} w={60} h={80} /> : null}
          {eB.o ? <Envelope x={eB.x} y={CY + CH - 110} w={60} h={80} /> : null}
        </g>
        <defs><clipPath id="v12clip"><rect x={CX - 400} y={CY + 60} width={CW + 800} height={CH - 60} /></clipPath></defs>
      </NoticeCase>
      {/* the receiver waits by the case while the queue is empty */}
      {waiting > 0 ? <g opacity={waiting}>
        <Hand x={CX - 10 + outB * 0} y={CY + CH - 110} ang={0} kind="bare" s={0.55} />
        <text x={CX + 30} y={CY + CH + 70} fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text} opacity={1 - S.lin('wakes', 10, 40)}>waiting…</text>
      </g> : null}
      {S.on('send', -4) ? <g opacity={1 - S.lin('recv', 10, -6)}><Hand x={mix(CX + CW + 330, CX + CW + 220, S.ease('send', 14, -4))} y={CY + CH - 110} ang={180} kind="glove" s={0.55} /></g> : null}
      {S.on('wakes', -4) ? <g opacity={1 - S.lin('wakes', 10, 30)}><Hand x={mix(CX + CW + 330, CX + CW + 220, S.ease('wakes', 14, -4))} y={CY + CH - 110} ang={180} kind="glove" s={0.55} /></g> : null}
      <text x={VW / 2} y={VH - 140} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text} opacity={S.lin('mutex', 12)}>padlock: Mutex · bell: Condvar</text>
    </Vignette>
  </>;
};

// ------------------------------------------------------------------ S0103 · tags that add up (SVG)
const SyncTag: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,0 L18,-20 H110 V20 H18 Z" fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={3} />
    <circle cx={22} cy={0} r={5} fill={C.teal} />
    <text x={66} y={10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.teal}>Sync</text>
  </g>
);
export const S0103: React.FC = () => {
  const S = useS();
  const X = 110, Y = 300, s = 40, G = rustGeom(X, Y, s);
  const tag = (line: number, col: number) => ({x: G.colX(col) + 20, y: G.lineY(line)});
  const t1 = tag(1, 29), t2 = tag(2, 23), top = tag(0, 23);
  const up = S.ease('works', 26);
  const fuse = seg(up, 0.85, 1);
  const pos = (t: {x: number; y: number}) => ({x: mix(t.x, top.x, up), y: mix(t.y, top.y, up)});
  const a = pos(t1), b = pos(t2);
  const tagIn = S.ease('both', 14);
  return <>
    <div style={{position: 'absolute', left: 110, top: 150, display: 'flex', gap: 22}}>
      {['no atomics', 'no unsafe', 'no unsafe impl'].map((t, i) => <div key={i} style={{opacity: S.lin('missing', 12, i * 8), fontFamily: i ? MONO : FONT, fontSize: 32, fontWeight: 700, color: C.text, padding: '8px 22px', borderRadius: 14, border: `2.5px solid ${rgba(C.green, 0.7)}`, background: rgba(C.green, 0.12)}}>
        {i === 0 ? 'no atomics' : i === 1 ? <>no <span style={{color: C.violet}}>unsafe</span></> : <>no <span style={{color: C.violet}}>unsafe impl</span></>}</div>)}
    </div>
    <RustCard code={code.MUTEX_STRUCT} x={X} y={Y} w={900} s={s} at={0} d={2} />
    <Sv>
      {tagIn > 0 && fuse < 1 ? <><SyncTag x={a.x} y={a.y} o={tagIn * (1 - fuse)} /><SyncTag x={b.x} y={b.y} o={tagIn * (1 - fuse)} /></> : null}
      {fuse > 0 ? <SyncTag x={top.x} y={top.y} o={fuse} s={1 + 0.25 * Math.sin(Math.PI * fuse)} /> : null}
    </Sv>
    {S.on('works', 30) ? <div style={{position: 'absolute', left: 110, top: 640, width: 960, opacity: S.lin('works', 14, 30), fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.7}}>
      <div><span style={{color: C.teal}}>Mutex</span>&lt;<span style={{color: C.teal}}>VecDeque</span>&lt;<span style={{color: C.teal}}>T</span>&gt;&gt;: <span style={{color: C.teal}}>Sync</span></div>
      <div><span style={{color: C.teal}}>Condvar</span>: <span style={{color: C.teal}}>Sync</span></div>
      <div>⇒ <span style={{color: C.teal}}>Channel</span>&lt;<span style={{color: C.teal}}>T</span>&gt;: <span style={{color: C.teal}}>Sync</span></div>
    </div> : null}
    <Illus x={110} y={900} t="worked out by the compiler, never written" at="works" d={30} />
    {S.on('waiting', -6) ? <Vignette x={1150} y={300} w={670} h={560} id="v13" ground={0.8} dusk={0.6} o={S.lin('waiting', 14, -6)}>
      {/* the padlock seen from the side: open, while the receiver's key hangs on its hook and the bell is silent */}
      <rect x={40} y={110} width={590} height={250} rx={8} fill={P.wood} />
      <rect x={60} y={130} width={550} height={210} fill="#1d2b33" />
      <Padlock x={250} y={235} s={2.2} open={1} />
      <path d="M470,150 v40" stroke={P.ironLo} strokeWidth={6} /><path d="M462,190 q8,14 16,0" stroke={P.ironLo} strokeWidth={5} fill="none" />
      <g transform="translate(470,250) rotate(90)">
        <rect x={20} y={-7} width={80} height={14} rx={4} fill={P.steel} /><circle r={22} fill={P.steel} /><circle r={9} fill="#1d2b33" />
      </g>
      <Bell x={560} y={60} ring={0} s={1.2} />
      <text x={250} y={420} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text}>lock: open</text>
      <text x={470} y={420} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text}>key on its hook</text>
    </Vignette> : null}
    <Note x={1150} y={880} w={670} at="unlocks" s={28}>waiting unlocks the mutex, and locks it again before it returns</Note>
  </>;
};

// ------------------------------------------------------------------ S0104 · pulled through one point (D09 Bundle)
export const S0104: React.FC = () => {
  const S = useS();
  const CX = 700, CY = 590, R = 330;
  const dots = useMemo(() => Array.from({length: 12}, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI * 2 + Math.PI / 12; return {x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R, send: i % 3 !== 2}; }), []);
  const senders = dots.filter(d => d.send), recv = dots.filter(d => !d.send);
  const beta = mix(0, 0.92, S.ease('lock', 40));
  const pinch = seg(S.f, S.at('grow'), S.at('grow', 16)) * (1 - seg(S.f, S.at('grow', 70), S.at('grow', 96)));
  const k = mix(0.42, 0.06, pinch);
  const line = d3.line<[number, number]>().curve(d3.curveBundle.beta(beta));
  const links = senders.flatMap((a, i) => recv.map((b, j) => {
    const pts: [number, number][] = [[a.x, a.y], [CX + (a.x - CX) * k, CY + (a.y - CY) * k], [CX, CY], [CX + (b.x - CX) * k, CY + (b.y - CY) * k], [b.x, b.y]];
    return {d: line(pts)!, i, j};
  }));
  const lockIn = S.ease('lock', 16, 20);
  const rack = 1 + S.ease('grow', 30, 6);
  return <>
    <Sv>
      {links.map((l, n) => <path key={n} d={l.d} fill="none" stroke={TH.A} strokeOpacity={mix(0.35, 0.22, pinch)} strokeWidth={mix(3, 1.5, pinch)} />)}
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={20} fill={d.send ? TH.A : TH.main} stroke={C.bg} strokeWidth={4} />)}
      {lockIn > 0 ? <g opacity={lockIn}><circle cx={CX} cy={CY} r={46} fill={C.bg} stroke={P.brass} strokeWidth={4} /><Padlock x={CX} y={CY - 2} s={1.05} /></g> : null}
      <text x={CX - R - 10} y={CY + R + 70} fontFamily={FONT} fontWeight={700} fontSize={28} fill={TH.A}>● 8 senders</text>
      <text x={CX + 60} y={CY + R + 70} fontFamily={FONT} fontWeight={700} fontSize={28} fill={TH.main}>● 4 receivers</text>
    </Sv>
    <ChipLine x={1180} y={260} at="flexible" t="any number of threads" c={C.green} lit={S.on('lock') ? 0 : 1} />
    <ChipLine x={1180} y={370} at="lock" t="every operation takes the same lock" c={C.gold} lit={S.on('grow') ? 0.3 : 1} s={32} />
    {S.on('grow') ? <div style={{position: 'absolute', left: 1180, top: 500, opacity: S.lin('grow', 12), fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>
      <span style={{fontFamily: MONO, color: C.blue}}>push_back</span> ⇒ grow and copy</div> : null}
    {S.on('grow') ? <Sv>
      <g opacity={S.lin('grow', 12)}>
        <rect x={1180} y={600} width={260 * rack} height={110} rx={10} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" />
        {Array.from({length: 4}, (_, i) => <Envelope key={i} x={1220 + i * 60} y={655} w={44} h={70} o={0.8} />)}
        {Array.from({length: 4}, (_, i) => <Envelope key={'c' + i} x={1220 + 260 + i * 60} y={655} w={44} h={70} o={0.8 * seg(S.f, S.at('grow', 20 + i * 8), S.at('grow', 30 + i * 8)) * 0.6} />)}
        <text x={1180} y={760} fontFamily={FONT} fontWeight={600} fontSize={26} fill={C.dim}>the buffer doubles; everyone waits</text>
      </g>
    </Sv> : null}
    <Illus x={1180} y={960} t="illustration" />
  </>;
};

// ------------------------------------------------------------------ S0105 · the swelling rack (Rapier balloon)
const BAL = {fps: 30, sub: 3, cx: -3.0, cy: -0.4, hw: 3.4, hh: 2.3, hd: 1.1};
/** The queue: four envelopes a second go in, one comes out; its length sets the bag's volume. Computed, not simulated. */
const queueAt = (t: number) => Math.max(0, Math.floor(t * 4) - Math.floor(t * 1));
type Sm = {v: Float32Array; i: Uint32Array};
const bakeBalloon = (frames: number) => once('balloon' + frames, async () => {
  await R3.init();
  const w = new R3.World({x: 0, y: 0, z: 0}); w.timestep = 1 / BAL.fps / BAL.sub;
  const {cx, cy, hw, hh, hd} = BAL;
  const wall = (x: number, y: number, z: number, a: number, b: number, c: number) => w.createCollider(R3.ColliderDesc.cuboid(a, b, c).setTranslation(x, y, z).setFriction(0.2));
  wall(cx, cy - hh - 0.25, 0, hw + 0.5, 0.25, hd + 0.5); wall(cx, cy + hh + 0.25, 0, hw + 0.5, 0.25, hd + 0.5);
  wall(cx, cy, -hd - 0.25, hw + 0.5, hh + 0.5, 0.25); wall(cx, cy, hd + 0.25, hw + 0.5, hh + 0.5, 0.25);
  // the sides are bars with gaps, so the bag can bulge between them
  for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) wall(cx + sx * (hw + 0.15), cy - hh + 0.3 + k * ((2 * hh - 0.6) / 3), 0, 0.15, 0.16, hd + 0.3);
  const body = w.createSoftBody(R3.SoftBodyDesc.sphere({x: cx + 0.8, y: cy - 0.6, z: 0}, 0.85, 3).setVolumeFactor(1).setSoftness(3, 0.5));
  const out: Sm[] = [];
  for (let k = 0; k < frames; k++) {
    const n = queueAt(k / BAL.fps);
    body.setVolumeFactor(1 + n * 0.95);
    out.push({v: body.particlePositions().slice(), i: body.boundary().slice()});
    for (let j = 0; j < BAL.sub; j++) w.step();
  }
  w.free();
  return out;
});
const SoftMesh: React.FC<{v: Float32Array; i: Uint32Array; c: string}> = ({v, i, c}) => {
  const g = useMemo(() => new THREE.BufferGeometry(), []);
  useLayoutEffect(() => { g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setIndex(new THREE.BufferAttribute(i, 1)); g.computeVertexNormals(); }, [v, i]);
  return <mesh geometry={g} frustumCulled={false}><meshStandardMaterial color={c} roughness={0.45} side={THREE.DoubleSide} /></mesh>;
};
export const S0105: React.FC = () => {
  const S = useS();
  const f0 = S.at('faster'), frames = Math.max(1, S.dur - f0 + 2);
  const B = useBaked(() => bakeBalloon(frames), [frames]);
  const k = Math.max(0, S.f - f0), t = k / 30;
  const n = S.on('faster') ? queueAt(t) : 0;
  const cam: V3 = [0, 0, 22], fov = 34;
  const pr = (x: number, y: number) => project([x, y, BAL.hd + 0.4], cam, [0, 0, 0], fov);
  const [x0, y0] = pr(BAL.cx - BAL.hw, BAL.cy + BAL.hh), [x1, y1] = pr(BAL.cx + BAL.hw, BAL.cy - BAL.hh);
  const press = cl01((n - 18) / 30);
  const lean = press * 5;
  const frame = B ? B[Math.min(B.length - 1, k)] : null;
  return <>
    <Park ground={864} dusk={0.8} />
    <Sv>
      <rect x={(x0 + x1) / 2 - 18} y={y1 + 18} width={36} height={1080 * 0.8 - y1 - 18} fill={P.woodLo} />
      <rect x={x0 - 26} y={y0 - 26} width={x1 - x0 + 52} height={y1 - y0 + 52} rx={10} fill={P.wood} transform={`skewX(${-lean * 0.5})`} style={{transformOrigin: `${(x0 + x1) / 2}px ${y1}px`, transformBox: 'view-box'} as any} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#1d2b33" />
    </Sv>
    {frame ? <Stage3D p={cam} fov={fov} shadows={false} lights={false}>
      <ambientLight intensity={1.1} /><directionalLight position={[4, 6, 10]} intensity={2.2} />
      <SoftMesh v={frame.v} i={frame.i} c="#b0663f" />
    </Stage3D> : null}
    <Sv>
      {/* the glass and the frame's bars over the bag */}
      <g transform={`skewX(${-lean})`} style={{transformOrigin: `${(x0 + x1) / 2}px ${y1}px`, transformBox: 'view-box'} as any}>
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="rgba(200,230,255,0.08)" stroke={P.woodHi} strokeWidth={10} />
        <path d={`M${x0 + 40},${y0 + 20} l90,${y1 - y0 - 40}`} stroke="rgba(255,255,255,0.12)" strokeWidth={14} />
        <path d={`M${x0 - 34},${y0 - 30} L${(x0 + x1) / 2},${y0 - 90} L${x1 + 34},${y0 - 30} Z`} fill={P.woodHi} />
      </g>
      {/* envelopes in at the top (four a second), out at the bottom (one a second) */}
      {S.on('faster') ? Array.from({length: 4}, (_, i) => { const ph = ((t * 4 + i * 0.25) % 1); return <Envelope key={'i' + i} x={x1 + 160 - ph * 150} y={y0 + 40 + i * 6} w={56} h={38} o={(1 - ph) * 0.9} />; }) : null}
      {S.on('faster') ? <Envelope x={x0 - 60 - ((t % 1) * 140)} y={y1 - 40} w={56} h={38} o={1 - (t % 1)} /> : null}
      <text x={x1 + 150} y={y0 - 10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={TH.A} opacity={S.lin('faster', 12)}>4 in a second</text>
      <text x={x0 - 140} y={y1 + 30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={TH.main} opacity={S.lin('faster', 12)}>1 out</text>
    </Sv>
    <div style={{position: 'absolute', left: 1330, top: 300, width: 480, color: C.text, opacity: S.lin('faster', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>messages waiting</div>
      <div style={{fontFamily: MONO, fontSize: 120, fontWeight: 700, color: n > 30 ? C.red : C.gold, lineHeight: 1.1}}>{n}</div>
    </div>
    <ChipLine x={1330} y={560} at="growing" t="the queue has no bound" c={C.red} s={32} />
    <Illus x={1330} y={960} t="illustration" />
  </>;
};
