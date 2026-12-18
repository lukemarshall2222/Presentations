// S5: borrow it instead
import React, {useMemo, useLayoutEffect} from 'react';
import R3 from '@dimforge/rapier3d-compat';
import {C, FONT, MONO, HAND, rgba, useS, P, Park, Sv, Tx, mix, seg, ease, cl01, Vignette, Hand, Parcel, DropSite, dropG, LampPost, PinAt, Enamel, Gate, TH, BW, BH, Wall, wallG, PinToken, KeyToken} from '../world';
import {Illus, Note} from '../series';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {R, monoStack} from '../palette';
import {Ring} from '../kit';
import {Stage3D, useBaked, once, THREE, project, V3} from '../lib3d';
import {Head} from './c';
import * as code from '../code';

type K = string | number;

/** A house's own garden: a facade with a door and a number, and a low front wall with a gate. (x, y) is the wall's top-left. */
const Garden: React.FC<{x: number; y: number; w: number; id: string; lc?: number; out?: number; inside?: React.ReactNode; noLoose?: boolean}> = ({x, y, w, id, lc = 2, out = 0, inside, noLoose}) => {
  const cols = Math.floor(w / BW);
  return (
    <g>
      <rect x={x + 40} y={y - 330} width={cols * BW - 80} height={330} fill="#5d4a44" />
      <rect x={x + 40} y={y - 330} width={cols * BW - 80} height={14} fill="#7a625a" />
      {[0, 1].map(i => <rect key={i} x={x + 90 + i * (cols * BW - 300)} y={y - 270} width={110} height={130} rx={4} fill={rgba(P.lamp, 0.55)} stroke="#3a2d28" strokeWidth={8} />)}
      <rect x={x + cols * BW / 2 - 50} y={y - 210} width={100} height={210} rx={6} fill={P.woodLo} />
      <rect x={x + cols * BW / 2 - 34} y={y - 250} width={68} height={32} rx={6} fill={P.enamel} stroke={P.enamelBlue} strokeWidth={3} />
      <text x={x + cols * BW / 2} y={y - 225} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={P.enamelBlue}>12</text>
      <Wall x={x} y={y} cols={cols} rows={3} lc={lc} lr={1} id={id} out={out} inside={inside} noLoose={noLoose} />
    </g>
  );
};

// ------------------------------------------------------------------ S0501 · back into a wall you own
export const S0501: React.FC = () => {
  const S = useS();
  const VX = 720, VY = 140, VW = 1100, VH = 780, WX = 150, WY = 560;
  const g = wallG(WX, WY, 7, 3, 2, 1);
  const down = S.ease('own', 40);
  // the brick hangs from two ropes, then is lowered into the garden wall; the ropes become short leads
  const bx = g.hx + g.hw / 2, by = mix(200, g.hy + g.hh / 2, down);
  const lead = S.ease('borrow', 30);
  const tokL = {x: mix(300, g.hx - 150, lead), y: mix(60, g.hy - 90, lead)}, tokR = {x: mix(800, g.hx + g.hw + 170, lead), y: mix(60, g.hy - 90, lead)};
  const tag = S.lin('ref', 12);
  const heapX = S.ease('own', 14, 20);
  return <>
    <RustCard code={code.BORROW_CH} x={90} y={140} s={30} at="public" d={-6} hl={[{line: 0, at: 'public', from: 0, to: 3, color: C.violet}]} />
    <RustCard code={code.BORROW_STRUCTS} x={90} y={260} s={30} at="ref" d={-10} hl={[{line: 1, at: 'ref', d: 10, from: 13, to: 15, color: C.gold}, {line: 5, at: 'ref', d: 10, from: 13, to: 15, color: C.gold}]} />
    <Head x={90} y={680} at="conv" s={34}>trade a little convenience</Head>
    <Head x={90} y={740} at="own" d={10} s={30} c={C.dim}>the user owns the channel: a local variable</Head>
    <Head x={90} y={800} at="borrow" s={30} c={C.dim}>sender and receiver borrow it</Head>
    <Head x={90} y={860} at="just" s={30} c={C.green}>each half is just one reference</Head>
    <Vignette x={VX} y={VY} w={VW} h={VH} id="v51" ground={0.85} dusk={0.5}>
      <Garden x={WX} y={WY} w={7 * BW} id="g51" lc={2} noLoose />
      {/* the leads: long ropes at first, then short leads with a lifetime tag */}
      {[tokL, tokR].map((t, i) => <line key={i} x1={t.x} y1={t.y + 20} x2={bx + (i ? 40 : -40)} y2={by - 14} stroke="#cdb98f" strokeWidth={6} strokeLinecap="round" />)}
      <g transform={`translate(${bx},${by})`}>
        <rect x={-g.hw / 2} y={-g.hh / 2} width={g.hw} height={g.hh} rx={3} fill={P.brickHi} stroke="#5a2e22" strokeWidth={2} />
      </g>
      <PinToken x={tokL.x} y={tokL.y} s={0.8} /><KeyToken x={tokR.x} y={tokR.y} s={0.7} />
      {tag > 0 ? [tokL, tokR].map((t, i) => { const mx = (t.x + bx + (i ? 40 : -40)) / 2, my = (t.y + 20 + by - 14) / 2; return <g key={i} opacity={tag}>
        <rect x={mx - 30} y={my - 22} width={60} height={40} rx={8} fill={P.paper} stroke={C.gold} strokeWidth={3} />
        <text x={mx} y={my + 9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill="#7a4a12">'a</text></g>; }) : null}
      {/* the heap, crossed out */}
      <g transform="translate(960,90)" opacity={S.lin(0, 12, 6)}>
        <rect x={-50} y={-50} width={100} height={100} rx={12} fill={rgba(C.red, 0.15)} stroke={C.red} strokeWidth={3} />
        {[0, 1, 2].map(i => <rect key={i} x={-32} y={-34 + i * 24} width={64} height={16} rx={4} fill={rgba(C.red, 0.5)} />)}
        <text x={0} y={84} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.red}>heap</text>
        <path d="M-60,-60 L60,60" stroke={C.red} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - heapX} />
      </g>
    </Vignette>
  </>;
};

// ------------------------------------------------------------------ S0502 · the sheet on the rod (P04 CutSheet, Rapier)
const CLOTH = {nx: 34, ny: 22, d: 0.2, y0: 5.2};
type Sm = {v: Float32Array; i: Uint32Array};
const bakeCloth = (frames: number, cutAt: number) => once(`cloth${frames}_${cutAt}`, async () => {
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / 4;
  const {nx, ny, d, y0} = CLOTH, x0 = -((nx - 1) * d) / 2;
  const desc = () => R3.SoftBodyDesc.cloth({x: x0, y: y0, z: 0}, {x: d, y: 0, z: 0}, {x: 0, y: -d, z: 0}, nx, ny);
  const probe = w.createSoftBody(desc()), Pp = probe.particlePositions(), top: number[] = [];
  for (let i = 0; i < Pp.length / 3; i++) if (Pp[i * 3 + 1] > y0 - 0.01) top.push(i);
  w.removeSoftBody(probe);
  w.createSoftBody(desc().setPinnedParticles(top));
  const out: Sm[] = [];
  const bases: Map<number, {x: number; y: number; z: number}>[] = [];
  for (let k = 0; k < frames; k++) {
    if (k === cutAt) { const all: R3.SoftBody[] = []; w.forEachSoftBody((q) => { all.push(q); }); for (const q of all) w.cutSoftBody(q, [{x: 0.01, y: 12, z: -6}, {x: 0.01, y: -6, z: -6}, {x: 0.01, y: 3, z: 14}])?.free(); }
    if (k > cutAt) {
      // both halves stay hung on the same rod; their hooks slide a little apart, so the halves swing gently apart
      const s = Math.min(1, (k - cutAt) / 40);
      let bi = 0;
      w.forEachSoftBody((q) => { const n = q.numParticles(); const base = bases[bi] ?? (bases[bi] = new Map());
        for (let i = 0; i < n; i++) if (q.isParticlePinned(i)) { if (!base.has(i)) { const p = q.particlePosition(i); base.set(i, {x: p.x, y: p.y, z: p.z}); } const r = base.get(i)!; q.setParticleKinematicTarget(i, {x: r.x + Math.sign(r.x) * 0.3 * s, y: r.y, z: r.z}); }
        bi++; });
    }
    w.forEachSoftBody((q) => { out.push({v: q.particlePositions().slice(), i: q.boundary().slice()}); });
    for (let j = 0; j < 4; j++) w.step();
  }
  w.free();
  return out;
});
/** The cloth, coloured by side once it is cut: left half orange (the sender), right half cream (the receiver). */
const ClothMesh: React.FC<{m: Sm; cut: number}> = ({m, cut}) => {
  const g = useMemo(() => new THREE.BufferGeometry(), []);
  useLayoutEffect(() => {
    g.setAttribute('position', new THREE.BufferAttribute(m.v, 3)); g.setIndex(new THREE.BufferAttribute(m.i, 1)); g.computeVertexNormals();
    const n = m.v.length / 3, col = new Float32Array(n * 3), a = new THREE.Color(C.violet), L = new THREE.Color(TH.A), R = new THREE.Color('#e8e0cf'), t = new THREE.Color();
    for (let i = 0; i < n; i++) { t.copy(a).lerp(m.v[i * 3] < 0 ? L : R, cut); col.set([t.r, t.g, t.b], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }, [m, cut]);
  return <mesh geometry={g} frustumCulled={false}><meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.8} /></mesh>;
};
export const S0502: React.FC = () => {
  const S = useS();
  const cutAt = S.at('share'), frames = S.dur + 2;
  const B = useBaked(() => bakeCloth(frames, cutAt), [frames, cutAt]);
  const cam: V3 = [0, 3.0, 11], look: V3 = [0, 2.9, 0], fov = 40;
  const m = B ? B[Math.min(B.length - 1, S.f)] : null;
  const cut = S.ease('share', 30, 10);
  const pr = (x: number, y: number) => project([x, y, 0], cam, look, fov);
  const [rodL] = pr(-3.9, CLOTH.y0 + 0.1), [rodR, rodY] = pr(3.9, CLOTH.y0 + 0.1);
  const hook = S.on('still') ? mix(rodL + 30, rodR - 30, (Math.sin(seg(S.f, S.at('still'), S.at('still', 90)) * Math.PI * 1.5) + 1) / 2) : 0;
  const blade = seg(S.f, S.at('share', -16), S.at('share', 4));
  const [bx, by0] = pr(0, CLOTH.y0), [, by1] = pr(0, 0.6);
  return <>
    {m ? <Stage3D p={cam} look={look} fov={fov} shadows={false} lights={false}>
      <color attach="background" args={[C.bg]} />
      <ambientLight intensity={1.0} /><directionalLight position={[3, 6, 8]} intensity={2.2} />
      <mesh position={[0, CLOTH.y0 + 0.08, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.08, 0.08, 7.8]} /><meshStandardMaterial color="#9aa1ab" metalness={0.5} roughness={0.4} /></mesh>
      <ClothMesh m={m} cut={cut} />
    </Stage3D> : null}
    <Sv>
      <text x={rodL - 20} y={rodY + 10} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}>channel</text>
      {blade > 0 && blade < 1 ? <g transform={`translate(${bx},${mix(by0 - 20, by1 + 20, blade)})`}><path d="M-10,-40 L10,-40 L4,10 L0,26 L-4,10 Z" fill="#dfe4ea" stroke="#7d8590" strokeWidth={2} /></g> : null}
      {S.on('still') ? <g opacity={S.lin('still', 10) * (1 - S.lin('over', 10, -10))}>
        <path d={`M${hook},${rodY - 6} q0,-30 18,-30 q18,0 18,18`} stroke={C.gold} strokeWidth={6} fill="none" strokeLinecap="round" />
        <text x={hook} y={rodY - 56} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.gold}>no room</text>
      </g> : null}
    </Sv>
    <Head x={110} y={140} at="excl" s={34}><span style={{fontFamily: MONO, color: C.violet}}>&amp;'a mut self</span>: borrowed exclusively</Head>
    {S.on('share', 20) ? <>
      <div style={{position: 'absolute', right: 1920 - 440, top: 520, opacity: S.lin('share', 12, 30), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: TH.A}}>Sender&lt;'a, T&gt;</div>
      <div style={{position: 'absolute', left: 1480, top: 520, opacity: S.lin('share', 12, 30), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: TH.main}}>Receiver&lt;'a, T&gt;</div>
    </> : null}
    <RustCard code={code.SPLIT} x={90} y={840} s={26} at="split" d={-6} hl={[{line: 0, at: 'excl', from: 13, to: 31, color: C.violet}, {line: 2, at: 'share', color: C.gold}, {line: 1, at: 'over', color: C.teal}]} />
    <Illus x={1560} y={972} t="illustration" />
  </>;
};

// ------------------------------------------------------------------ S0503 · pushed out by a fresh brick
export const S0503: React.FC = () => {
  const S = useS();
  const VX = 90, VY = 360, VW = 1100, VH = 440;
  const fadeV = 1 - S.lin('elide', 12, -10);
  // the wall in section: the gap runs front (left) to back (right)
  const WX = 300, WY = 120, WW = 360, WH = 200, gy = WY + 70, gh = 60;
  const push = S.ease('over', 40, 4);
  const oldX = WX + 60 + push * (WW + 40), fall = seg(push, 0.75, 1);
  const newX = mix(WX - 260, WX + 60, push);
  const leads = S.lin('over', 12, 50);
  return <>
    <RustCard code={code.SPLIT} x={90} y={130} s={26} at={0} d={4} hl={[{line: 1, at: 'reset', color: C.gold}]} />
    {fadeV > 0 ? <Vignette x={VX} y={VY} w={VW} h={VH} id="v53" ground={0.82} dusk={0.2} o={fadeV} badge={false}>
      <text x={WX + WW + 30} y={WY + 30} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>the garden wall, from the side</text>
      <rect x={WX} y={WY} width={WW} height={WH} fill={P.brick} />
      {Array.from({length: 4}, (_, r) => <rect key={r} x={WX} y={WY + r * 50 + 46} width={WW} height={4} fill={P.mortar} opacity={0.6} />)}
      <rect x={WX} y={gy} width={WW} height={gh} fill="#120d0a" />
      <text x={WX - 20} y={gy + 40} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>front</text>
      {/* the old brick, with the parcel and the pin, pushed out of the back into a skip */}
      <g transform={`translate(${oldX + fall * 40},${gy + fall * 120}) rotate(${fall * 25})`}>
        <rect x={0} y={4} width={200} height={gh - 8} rx={4} fill={P.brickHi} stroke="#5a2e22" strokeWidth={2} />
        <Parcel x={100} y={gh / 2} w={110} h={34} /><PinAt x={170} y={-6} p={1} s={0.8} />
      </g>
      {push > 0 ? <g transform={`translate(${newX},${gy})`}><rect x={0} y={4} width={200} height={gh - 8} rx={4} fill="#c06a52" stroke="#5a2e22" strokeWidth={2} /><text x={100} y={gh / 2 + 9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.bg}>new, empty</text></g> : null}
      <path d={`M${WX + WW + 20},${WY + 230} h180 l-20,80 h-140 Z`} fill="#c7a227" stroke="#8a6f12" strokeWidth={4} />
      <text x={WX + WW + 110} y={WY + 290} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#3a2c10">skip</text>
      {leads > 0 ? <g opacity={leads}>
        <line x1={newX + 40} y1={gy + 4} x2={newX - 40} y2={gy - 80} stroke="#cdb98f" strokeWidth={6} /><PinToken x={newX - 50} y={gy - 100} s={0.6} />
        <line x1={newX + 160} y1={gy + 4} x2={newX + 120} y2={gy - 80} stroke="#cdb98f" strokeWidth={6} /><KeyToken x={newX + 110} y={gy - 96} s={0.5} />
      </g> : null}
    </Vignette> : null}
    {fadeV > 0 ? <div style={{position: 'absolute', inset: 0, opacity: fadeV}}><Illus x={VX + VW - 230} y={VY + 16} /></div> : null}
    <Head x={90} y={830} at="ends" s={30} out="elide">both halves gone: the borrow ends, split can be called again</Head>
    <Head x={90} y={890} at="still" s={30} c={C.gold} out="elide">the ready flag is still set</Head>
    <TerminalCard x={1220} y={380} s={28} at="still" d={-10} cmd="" title="output" out="elide" lines={[
      {t: code.BORROW_OUT.split('\n')[0], at: 'still', d: 0},
      {t: code.BORROW_OUT.split('\n')[1], at: 'over', d: 40, c: C.gold},
      {t: code.BORROW_OUT.split('\n')[2], at: 'over', d: 64},
    ]} />
    <RustCard code={code.ELIDED_SIG} x={90} y={380} s={26} at="elide" d={6} border={C.gold} />
    <CompilerMessage text={code.WARN_ELIDE} x={90} y={500} s={26} at="warns" d={-4} />
    <CompilerMessage text={code.HELP_ELIDE} x={90} y={610} s={26} at="warns" d={14} />
    <Illus x={90} y={800} t="output trimmed" at="warns" d={20} />
  </>;
};

// ------------------------------------------------------------------ S0504 · wet cement
const SLAB = {x: 160, y: 130, w: 1000, h: 58};
export const S0504: React.FC = () => {
  const S = useS();
  const L = code.TEST_BORROW.split('\n');
  const slabY = (i: number) => SLAB.y + i * SLAB.h;
  const wet = (i: number) => i >= 2 && i <= 12;
  const ans = S.lin('answer', 30, 4);
  // the three ghost markers: before the scope, inside it, after it
  const marks = [{y: slabY(1) - 2, t: 'before', ok: true, at: 'before'}, {y: slabY(4) - 2, t: 'inside', ok: false, at: 'inside'}, {y: slabY(13) + 4, t: 'after', ok: true, at: 'after'}];
  const sink = S.ease('inside2', 30, 6);
  return <>
    <Sv>
      {L.map((l, i) => { const w = wet(i) ? ans : 0;
        return <g key={i}>
          <rect x={SLAB.x} y={slabY(i) + 3} width={SLAB.w} height={SLAB.h - 6} rx={8} fill={`rgb(${Math.round(mix(62, 26, w))},${Math.round(mix(64, 28, w))},${Math.round(mix(70, 32, w))})`} />
          {w > 0.5 ? <rect x={SLAB.x + 40} y={slabY(i) + 8} width={SLAB.w * 0.5} height={6} rx={3} fill="rgba(255,255,255,0.18)" /> : null}
          <rect x={SLAB.x} y={slabY(i) + 3} width={SLAB.w} height={SLAB.h - 6} rx={8} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={2} />
        </g>; })}
    </Sv>
    {L.map((l, i) => <div key={i} style={{position: 'absolute', left: SLAB.x + 28, top: slabY(i) + 3, height: SLAB.h - 6, lineHeight: `${SLAB.h - 6}px`, fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre', color: R.ident, opacity: S.lin(0, 10, 2 + i * 2)}}>{paintRust(l)}</div>)}
    {S.on('created') ? <div style={{position: 'absolute', left: SLAB.x - 6, top: slabY(0) - 3, width: SLAB.w + 12, height: SLAB.h + 6, borderRadius: 12, border: `4px solid ${C.gold}`, opacity: S.lin('created', 10)}} /> : null}
    {/* keep off: the borrow, from the first split() to the scope's closing brace */}
    {ans > 0.3 ? <Sv><g opacity={ans}>
      <path d={`M${SLAB.x - 22},${slabY(2) + 8} V${slabY(13) - 8}`} stroke={C.violet} strokeWidth={6} strokeLinecap="round" />
      <g transform={`translate(${1650},${slabY(2) + 50})`}>
        <rect x={86} y={0} width={10} height={70} fill={P.wood} /><rect x={-10} y={-56} width={200} height={58} rx={8} fill="#e8d36a" stroke="#6b5a12" strokeWidth={3} />
        <text x={90} y={-17} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#2a2010">KEEP OFF</text>
        <text x={90} y={110} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.violet}>the borrow</text>
      </g>
    </g></Sv> : null}
    {marks.map((m, i) => { if (!S.on(m.at, -6)) return null; const ok = S.on('answer', 10); const isIn = !m.ok;
      const sk = isIn ? sink : 0;
      const col = ok ? (m.ok ? C.green : C.red) : C.dim;
      return <div key={i} style={{position: 'absolute', left: SLAB.x + SLAB.w + (isIn ? 240 : 30), top: m.y - 24 + sk * 20, opacity: S.lin(m.at, 10, -6) * (1 - sk * 0.5), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: col,
        border: `3px ${ok ? 'solid' : 'dashed'} ${col}`, borderRadius: 12, padding: '4px 14px', background: rgba(col, 0.1), whiteSpace: 'nowrap', clipPath: `inset(0 0 ${sk * 60}% 0)`}}>
        {ok ? (m.ok ? '✓ ' : '✗ ') : ''}channel.split()<span style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginLeft: 12}}>{m.t}</span></div>; })}
    {/* a red footprint where the inside marker sank */}
    {sink > 0.5 ? <Sv><g opacity={seg(sink, 0.5, 1)} transform={`translate(${SLAB.x + SLAB.w + 330},${slabY(4) + 30})`}>
      <ellipse cx={0} cy={0} rx={20} ry={30} fill={C.red} /><ellipse cx={0} cy={44} rx={14} ry={16} fill={C.red} />
      {[-14, -4, 6, 15].map((dx, k) => <circle key={k} cx={dx} cy={-38 - (k % 2) * 4} r={5} fill={C.red} />)}
    </g></Sv> : null}
    <CompilerMessage text={code.E0499} x={90} y={924} s={26} at="inside2" d={10} />
    <Illus x={1340} y={944} t="output trimmed" at="inside2" d={16} />
    <Ring x={1700} y={560} />
    <Note x={1240} y={780} w={600} at="one" s={28}>compared with the Arc version, the cost to the user is one line</Note>
  </>;
};
