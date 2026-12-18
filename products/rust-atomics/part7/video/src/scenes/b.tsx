// S2 load and store, S3 read-modify-write on x86-64
import React, {useMemo} from 'react';
import R3 from '@dimforge/rapier3d-compat';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Room, Board, W, ARCH, CORAL, mix, seg, cl01, monoStack, AsmCard, RustBit, asmGeom, PieceDefs, Piece, body} from '../world';
import {Illus, Note} from '../series';
import {RustCard} from '../rustkit';
import {Stage3D, useBaked, once, bakeMatter, snapAt, Matter, THREE, project, V3} from '../lib3d';
import {Board3D, sq3, PAWN3} from '../tex3d';
import {Arrow} from '../kit';
import * as code from '../code';

// ------------------------------------------------------------------ S0201 spot the difference, on tracing paper
const Pair: React.FC<{plain: string; atomic: string; arch: 'x86' | 'a8'; x: number; y: number; at: string; out?: string; slide: number}> = ({plain, atomic, arch, x, y, at, out, slide}) => (
  <>
    <AsmCard code={plain} arch={arch} x={x} y={y} w={520} s={32} at={at} out={out} skipLabel />
    <AsmCard code={atomic} arch={arch} x={mix(x + 640, x, slide)} y={y} w={520} s={32} at={at} d={10} out={out} skipLabel
      style={{filter: slide > 0 ? `opacity(${1 - 0.45 * slide})` : undefined}} />
  </>
);
export const S0201: React.FC = () => {
  const S = useS();
  const slideS = S.ease('identical', 26) * (1 - S.ease('loads', 14));
  const slideL = S.ease('loads', 26, 30);
  const loads = S.on('loads');
  const found = 0;
  // the search ring sweeps the overlaid cards while "identical" is said
  const sweep = S.lin('identical', 40, 20) * (1 - S.lin('loads', 6)) + S.lin('loads', 40, 50) * (S.on('already') ? 1 : 1);
  const ringY = 320 + Math.sin(sweep * Math.PI * 2) * 120 + (sweep > 0 ? 160 : 0), ringX = 520 + Math.cos(sweep * Math.PI * 2) * 160;
  return <>
    <Room lamp={[40, 25]} />
    <div style={{position: 'absolute', left: 200, top: 130, width: 520, textAlign: 'center', opacity: S.lin('store', 12)}}>
      <Lbl x={0} y={0} w={520} center s={26} c={C.dim}>plain, through &amp;mut i32</Lbl>
      <div style={{position: 'absolute', left: 0, top: 40, width: 520, textAlign: 'center'}}><RustBit t={loads ? 'let v = *x;' : '*x = 0;'} s={32} /></div>
    </div>
    <div style={{position: 'absolute', left: 840, top: 130, width: 520, textAlign: 'center', opacity: S.lin('relaxed', 12) * (1 - 0.6 * Math.max(slideS, slideL))}}>
      <Lbl x={0} y={0} w={520} center s={26} c={C.dim}>atomic, Relaxed</Lbl>
      <div style={{position: 'absolute', left: 0, top: 40, width: 520, textAlign: 'center'}}><RustBit t={loads ? 'x.load(Relaxed)' : 'x.store(0, Relaxed);'} s={32} /></div>
    </div>
    {!loads ? <>
      <Pair plain={code.X86_STORE_PLAIN} atomic={code.X86_STORE_RELAXED} arch="x86" x={200} y={250} at="store" slide={slideS} />
      <Pair plain={code.A8_STORE_PLAIN} atomic={code.A8_STORE_RELAXED} arch="a8" x={200} y={490} at="store" slide={slideS} />
    </> : <>
      <Pair plain={code.X86_LOAD_PLAIN} atomic={code.X86_LOAD_RELAXED} arch="x86" x={200} y={250} at="loads" slide={slideL} />
      <Pair plain={code.A8_LOAD_PLAIN} atomic={code.A8_LOAD_RELAXED} arch="a8" x={200} y={490} at="loads" slide={slideL} />
    </>}
    {S.on('identical') ? <Sv>
      <circle cx={ringX} cy={ringY} r={70} fill="none" stroke={C.gold} strokeWidth={6} opacity={0.85} />
      <line x1={ringX + 50} y1={ringY + 50} x2={ringX + 110} y2={ringY + 110} stroke={C.gold} strokeWidth={12} strokeLinecap="round" opacity={0.85} />
    </Sv> : null}
    <div style={{position: 'absolute', left: 1420, top: 270, width: 400, opacity: S.lin('identical', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>differences found</div>
      <div style={{fontFamily: monoStack(MONO), fontSize: 120, fontWeight: 800, color: C.green, lineHeight: 1.1}}>{found}</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, opacity: S.lin('loads', 12, 40)}}>loads too: 0</div>
    </div>
    <Lbl x={200} y={760} w={1500} s={34} wt={700} o={S.lin('already', 14)}>An aligned 32-bit load or store was already all-or-nothing.</Lbl>
    <Lbl x={200} y={830} w={1500} s={40} wt={800} c={C.green} o={S.lin('nothing', 14)}>Relaxed load and store: no extra cost on either.</Lbl>
    <Illus x={1420} y={210} t="tracing paper: an overlay" at="identical" />
  </>;
};

// ------------------------------------------------------------------ S0202 halves or whole (Matter.js)
const SQ = 100, SLOT_X = 360, SLOT2_X = 1160, FLOOR = 760;
const bakeSlot = (tiles: {w: number; x: number; delay: number}[]) => bakeMatter(110, (e) => {
  const st = {isStatic: true, friction: 0.6};
  const x0 = tiles[0].x;
  Matter.Composite.add(e.world, [
    Matter.Bodies.rectangle(x0 + 2 * SQ, FLOOR + 20, 4 * SQ + 40, 40, st),
    Matter.Bodies.rectangle(x0 - 20, FLOOR - 150, 40, 300, st),
    Matter.Bodies.rectangle(x0 + 4 * SQ + 20, FLOOR - 150, 40, 300, st),
  ]);
  const bodies = tiles.map((t, i) => Matter.Bodies.rectangle(t.x + t.w * SQ / 2, 160, t.w * SQ - 4, SQ - 4, {restitution: 0.15, friction: 0.5, angle: i ? 0.06 : -0.05}));
  return {track: bodies, each: (k) => tiles.forEach((t, i) => { if (k === t.delay) Matter.Composite.add(e.world, bodies[i]); })};
});
/** Frames before a tile's drop show it nowhere. */
const shown = (k: number, delay: number) => k >= delay;
const Tile: React.FC<{s: {x: number; y: number; a: number}; w: number; c: string; label: string}> = ({s, w, c, label}) => (
  <g transform={`translate(${s.x},${s.y}) rotate(${s.a * 180 / Math.PI})`}>
    <rect x={-w * SQ / 2 + 3} y={-SQ / 2 + 3} width={w * SQ - 6} height={SQ - 6} rx={12} fill={c} stroke="rgba(0,0,0,0.45)" strokeWidth={3} />
    {Array.from({length: w - 1}, (_, k) => <line key={k} x1={-w * SQ / 2 + (k + 1) * SQ} x2={-w * SQ / 2 + (k + 1) * SQ} y1={-SQ / 2 + 14} y2={SQ / 2 - 14} stroke="rgba(0,0,0,0.25)" strokeWidth={2} strokeDasharray="6 6" />)}
    <text y={12} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={800} fill={C.bg}>{label}</text>
  </g>
);
export const S0202: React.FC = () => {
  const S = useS();
  const halves = useMemo(() => bakeSlot([{w: 2, x: SLOT_X, delay: 0}, {w: 2, x: SLOT_X + 2 * SQ, delay: 14}]), []);
  const whole = useMemo(() => bakeSlot([{w: 4, x: SLOT2_X, delay: 0}]), []);
  const kh = S.f - S.at('halves'), kw = S.f - S.at('atomic');
  const screen = S.ease('see', 22);
  return <>
    <Room lamp={[50, 30]} />
    <Sv>
      {[SLOT_X, SLOT2_X].map((x0, j) => <g key={j} opacity={j ? S.lin('atomic', 12) : S.lin('mutref', 12)}>
        <rect x={x0 - 36} y={FLOOR - 300} width={4 * SQ + 72} height={336} rx={16} fill={W.walnutD} />
        {Array.from({length: 4}, (_, k) => <rect key={k} x={x0 + k * SQ} y={FLOOR - SQ} width={SQ} height={SQ} fill={k % 2 ? W.walnut : W.maple} />)}
        <rect x={x0 - 4} y={FLOOR - 300} width={4 * SQ + 8} height={200} fill={W.room} opacity={0.6} />
        <Tx x={x0 + 2 * SQ} y={FLOOR + 74} s={28} c={C.dim}>4 bytes: one i32</Tx>
      </g>)}
      {kh >= 0 ? <>{[0, 1].filter(i => shown(kh, i * 14)).map(i => <Tile key={i} s={snapAt(halves, kh)[i]} w={2} c={i ? '#e7b36a' : '#d99b52'} label={i ? 'high 16' : 'low 16'} />)}</> : null}
      {kw >= 0 ? <Tile s={snapAt(whole, kw)[0]} w={4} c={C.teal} label="all 32 bits" /> : null}
      {screen > 0 ? <g>
        <rect x={SLOT_X - 50} y={FLOOR - 340 + (1 - screen) * -300} width={4 * SQ + 100} height={380} rx={14} fill="#3b3229" stroke={W.brass} strokeWidth={4} opacity={0.97} />
        {Array.from({length: 7}, (_, k) => <line key={k} x1={SLOT_X - 50 + (k + 1) * 62} x2={SLOT_X - 50 + (k + 1) * 62} y1={FLOOR - 330 + (1 - screen) * -300} y2={FLOOR + 30 + (1 - screen) * -300} stroke="rgba(0,0,0,0.3)" strokeWidth={3} />)}
        <Tx x={SLOT_X + 2 * SQ} y={FLOOR - 140 + (1 - screen) * -300} s={30} w={800} c={W.maple}>no other thread can look</Tx>
      </g> : null}
    </Sv>
    <div style={{position: 'absolute', left: SLOT_X - 40, top: 150, width: 480, textAlign: 'center', opacity: S.lin('mutref', 12)}}><RustBit t="*x = n;  // x: &mut i32" s={30} /></div>
    <Lbl x={SLOT_X - 40} y={210} w={480} center s={28} c={C.dim} o={S.lin('halves', 12)}>could legally be two 16-bit halves</Lbl>
    <div style={{position: 'absolute', left: SLOT2_X - 40, top: 150, width: 480, textAlign: 'center', opacity: S.lin('atomic', 12)}}><RustBit t="x.store(n, Relaxed);" s={30} /></div>
    <Lbl x={SLOT2_X - 40} y={210} w={480} center s={28} c={C.dim} o={S.lin('atomic', 12)}>other threads can look</Lbl>
    <Lbl x={SLOT2_X - 40} y={870} w={480} center s={36} wt={800} c={C.teal} o={S.lin('whole', 12)}>each store stays whole</Lbl>
    <Illus x={80} y={960} t="illustration" at="halves" />
  </>;
};

// ------------------------------------------------------------------ S0301 four tables, a lock, and a clamp (Rapier)
type PSnap = [number, number][][]; // per frame, per piece: x, z
const NB = 4, NP = 3;
const bakeSlide = async (): Promise<PSnap> => {
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / 4;
  const out: PSnap = [];
  const bodies: R3.RigidBody[] = [];
  for (let b = 0; b < NB; b++) {
    const ox = (b - 1.5) * 4.2;
    w.createCollider(R3.ColliderDesc.cuboid(1.7, 0.1, 1.7).setTranslation(ox, -0.1, 0).setFriction(0).setRestitution(1));
    for (const [dx, dz, sx, sz] of [[0, 1.75, 1.8, 0.05], [0, -1.75, 1.8, 0.05], [1.75, 0, 0.05, 1.8], [-1.75, 0, 0.05, 1.8]]) w.createCollider(R3.ColliderDesc.cuboid(sx, 0.4, sz).setTranslation(ox + dx, 0.3, dz).setFriction(0).setRestitution(1));
    for (let p = 0; p < NP; p++) {
      const a = (b * 3 + p) * 2.39996, r = 0.5 + 0.35 * p;
      const body = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(ox + Math.cos(a) * r, 0.2, Math.sin(a) * r).setLinvel(Math.cos(a * 1.7) * 1.6, 0, Math.sin(a * 1.7) * 1.6).lockRotations().setLinearDamping(0));
      w.createCollider(R3.ColliderDesc.cylinder(0.2, 0.2).setFriction(0).setRestitution(1), body);
      bodies.push(body);
    }
  }
  for (let f = 0; f < 700; f++) {
    out.push(bodies.map(b => { const t = b.translation(); return [t.x, t.z]; }));
    for (let i = 0; i < 4; i++) w.step();
  }
  w.free();
  return out;
};
export const S0301: React.FC = () => {
  const S = useS();
  const baked = useBaked(() => once('slide-s0301', bakeSlide));
  const f0 = S.at('several'), fe = S.at('every'), fn = S.at('newer');
  // time on each board: runs from "several", every board stops on "every"; from "newer" all run except board 1, which is clamped
  const run = (b: number) => {
    const a = Math.max(0, Math.min(S.f, fe) - f0);
    if (S.f < fn) return a;
    return b === 1 ? a : a + (S.f - fn);
  };
  const P: V3 = [0, 9, 8.5], L: V3 = [0, 0, 0.3];
  const clamp = S.ease('newer', 18, 10);
  const frozen = S.on('every') && !S.on('newer');
  return <>
    <Room lamp={[50, 50]} />
    <Stage3D p={P} look={L} fov={38} w={1920} h={760} style={{top: 300}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 0]} receiveShadow><planeGeometry args={[40, 30]} /><meshStandardMaterial color="#2a211b" roughness={0.9} /></mesh>
      {Array.from({length: NB}, (_, b) => <group key={b}>
        <Board3D size={3.4} position={[(b - 1.5) * 4.2, 0, 0]} />
        {baked ? Array.from({length: NP}, (_, p) => { const s = snapAt(baked, run(b))[b * NP + p]; return <mesh key={p} geometry={PAWN3} position={[s[0], 0, s[1]]} scale={[1.6, 1.6, 1.6]} castShadow><meshStandardMaterial color={p % 2 ? '#3b2a20' : '#efe2c4'} roughness={0.4} /></mesh>; }) : null}
      </group>)}
      {clamp > 0 ? <group position={[-0.5 * 4.2, mix(3, 0.35, clamp), 0]}>
        <mesh castShadow><boxGeometry args={[3.9, 0.12, 0.3]} /><meshStandardMaterial color={W.brass} metalness={0.8} roughness={0.25} /></mesh>
        {[-1.9, 1.9].map(x => <mesh key={x} position={[x, -0.3, 0]} castShadow><boxGeometry args={[0.14, 0.6, 0.3]} /><meshStandardMaterial color={W.brass} metalness={0.8} roughness={0.25} /></mesh>)}
      </group> : null}
      {frozen ? <mesh position={[0, 0.7, 0]}><boxGeometry args={[17.5, 1.3, 3.8]} /><meshBasicMaterial color="#9fc8ff" transparent opacity={0.12} /></mesh> : null}
    </Stage3D>
    <AsmCard code={body(code.X86_ADD_TEN)} arch="x86" x={110} y={130} w={500} s={30} at={0} />
    <div style={{position: 'absolute', left: 640, top: 150, display: 'flex', gap: 14, opacity: S.lin(0, 12, 20)}}>
      {['load', 'add', 'store'].map((t, i) => <div key={t} style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 10, padding: '4px 16px', opacity: S.lin(0, 10, 30 + i * 8)}}>{t}</div>)}
    </div>
    <Lbl x={640} y={210} s={26} c={C.dim} o={S.lin(0, 12, 50)}>one instruction, three steps inside</Lbl>
    <div style={{position: 'absolute', left: 1170, top: 130, opacity: S.lin('lock', 12)}}>
      <span style={{fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 800, color: C.violet, border: `3px solid ${C.violet}`, borderRadius: 12, padding: '2px 18px'}}>lock</span>
      <span style={{fontFamily: FONT, fontSize: 28, color: C.dim, marginLeft: 18}}>a prefix: make it atomic</span>
    </div>
    <Lbl x={1170} y={200} s={28} wt={700} c={C.text} o={S.lin('every', 10) * (1 - S.lin('newer', 10))}>early: every core stops</Lbl>
    <Lbl x={1170} y={200} s={28} wt={700} c={W.brass} o={S.lin('newer', 10)}>newer: hold only that bit of memory</Lbl>
    <RustCard code="x.fetch_add(10, Relaxed);" x={110} y={890} s={28} at="lockadd" />
    <AsmCard code={body(code.X86_ADD_RELAXED)} arch="x86" x={640} y={870} w={520} s={30} at="lockadd" d={8} />
    <Illus x={1640} y={300} t="illustration" at="several" />
  </>;
};

// ------------------------------------------------------------------ S0302 captures into a tray
const Tray: React.FC<{x: number; y: number; label?: string; empty?: boolean; o?: number; piece?: number; kind?: 'pawn' | 'rook' | 'knight'}> = ({x, y, label, empty, o = 1, piece = 0, kind = 'pawn'}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={180} height={90} rx={16} fill={W.walnutD} stroke={W.brass} strokeWidth={3} />
    <rect x={x + 10} y={y + 10} width={160} height={70} rx={10} fill={W.felt} />
    {piece > 0 ? <Piece x={x + 90 + (1 - piece) * -260} y={y + 30 - Math.sin(piece * Math.PI) * 60} s={0.9} kind={kind} /> : null}
    {empty ? <text x={x + 90} y={y + 56} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim}>empty</text> : null}
    {label ? <text x={x + 200} y={y + 56} fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.gold}>{label}</text> : null}
  </g>
);
export const S0302: React.FC = () => {
  const S = useS();
  const rows: {rs: string; asm: string; at: string; tray?: string; bit?: boolean}[] = [
    {rs: 'x.fetch_add(10, Relaxed);', asm: body(code.X86_ADD_RELAXED), at: 'lockadd'},
    {rs: 'let old = x.fetch_add(10, Relaxed);', asm: body(code.X86_ADD_RELAXED_OLD), at: 'xadd', tray: 'eax'},
    {rs: 'let old = x.swap(1, Relaxed);', asm: body(code.X86_SWAP_RELAXED), at: 'xchg', tray: 'eax'},
    {rs: 'let old = x.fetch_or(1, Relaxed);', asm: body(code.X86_SET_BIT_OLD), at: 'bts', tray: 'al', bit: true},
  ];
  const Y = [130, 330, 560, 790];
  return <>
    <Room lamp={[40, 30]} />
    {rows.map((r, i) => <React.Fragment key={i}>
      <RustCard code={r.rs} x={90} y={Y[i] + 10} s={26} at={r.at} />
      <AsmCard code={r.asm} arch="x86" x={720} y={Y[i] - 10} w={560} s={28} at={r.at} d={6} />
    </React.Fragment>)}
    <Sv>
      <PieceDefs />
      {rows.map((r, i) => r.tray ? <Tray key={i} x={1320} y={Y[i] + 30} label={r.tray} piece={S.ease(r.at, 22, 18)} kind={r.bit ? 'knight' : 'pawn'} o={S.lin(r.at, 10, 6)} /> : null)}
      {S.on('lockadd') ? <Tx x={1410} y={Y[0] + 70} s={26} c={C.dim} o={S.lin('lockadd', 12, 10)}>old value: gone</Tx> : null}
    </Sv>
    {S.on('xchg') ? <Lbl x={1320} y={Y[2] + 128} s={24} c={C.dim} o={S.lin('xchg', 12, 20)}>always locked, prefix or not</Lbl> : null}
    {S.on('bts') ? <Lbl x={1320} y={Y[3] + 128} s={24} c={C.dim} o={S.lin('bts', 12, 20)}>the old bit lands in al</Lbl> : null}
    {S.on('nothing') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: rgba(W.room, 0.9 * S.lin('nothing', 12))}}>
      <Lbl x={0} y={240} w={1920} center s={40} wt={800} o={S.lin('nothing', 12)}>no exchange version, no single instruction</Lbl>
      <Sv>
        {['fetch_and', 'fetch_or', 'fetch_xor', 'fetch_max'].map((t, i) => <g key={t} opacity={S.lin('nothing', 10, 6 + i * 5)}>
          <Tray x={230 + i * 390} y={430} empty />
          <Tx x={320 + i * 390} y={590} s={30} f={MONO} c={C.text}>{t}</Tx>
        </g>)}
      </Sv>
    </div> : null}
  </>;
};

// ------------------------------------------------------------------ S0303 the takeback loop
const strip = (s: string) => s.replace('#[unsafe(no_mangle)] ', '');
export const S0303: React.FC = () => {
  const S = useS();
  const g = asmGeom(110, 260, 30);
  const L = code.X86_OR_RELAXED_OLD.split('\n').slice(1); // 7 lines: mov, .LBB, mov, or, lock cmpxchg, jne, ret
  const hl = [
    {line: 0, at: 'load', out: 'compute'},
    {line: 2, at: 'compute', out: 'try'}, {line: 3, at: 'compute', out: 'try'},
    {line: 4, at: 'try', out: 'yourself'},
  ];
  // a piece moved forward, then taken back along the loop arrow when somebody else changed the value
  const back = S.ease('did', 28);
  const y5 = g.lineY(5), y1 = g.lineY(1);
  const right = 110 + 720;
  const loopP = S.lin('did', 36, 4);
  const tokY = y5 + (y1 - y5) * Math.sin(Math.min(1, loopP) * Math.PI / 2), tokX = right + 40 + Math.sin(Math.min(1, loopP) * Math.PI) * 90;
  const yo = S.on('yourself');
  const weak = S.ease('weak', 20);
  return <>
    <Room lamp={[30, 30]} />
    <RustCard code="let old = x.fetch_or(10, Relaxed);" x={110} y={140} s={28} at="cmpxchg" out="weak" />
    <AsmCard code={L.join('\n')} arch="x86" x={110} y={260} w={720} s={30} at="cmpxchg" hl={hl} out="weak" />
    <Sv>
      {back > 0 && !S.on('yourself', 8) ? <g opacity={1 - S.lin('yourself', 8)}>
        <path d={`M ${right + 10} ${y5} C ${right + 140} ${y5}, ${right + 140} ${y1}, ${right + 10} ${y1}`} fill="none" stroke={C.gold} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - back} markerEnd="" />
        <polygon points={`${right + 10},${y1} ${right + 30},${y1 - 12} ${right + 30},${y1 + 12}`} fill={C.gold} opacity={back} />
        <PieceDefs />
        <Piece x={tokX} y={tokY - 10} s={0.7} kind="pawn" o={cl01(loopP * 4) * (1 - S.lin('yourself', 8))} />
        <Tx x={right + 160} y={(y1 + y5) / 2 + 10} a="start" s={28} c={C.gold} o={back}>changed? take it back, try again</Tx>
      </g> : null}
    </Sv>
    {yo ? <>
      <RustCard code={strip(code.OPS_OR_BY_HAND)} x={940} y={140} s={22} at="yourself" out="weak" />
      <AsmCard code={body(code.X86_OR_BY_HAND)} arch="x86" x={940} y={560} w={600} s={26} at="yourself" d={14} out="weak" />
      <Lbl x={940} y={950} w={900} s={32} wt={800} c={C.green} o={S.lin('yourself', 12, 30) * (1 - S.lin('weak', 8))}>same instructions (only the label's number differs)</Lbl>
      <Illus x={940} y={92} t="attribute trimmed" at="yourself" out="weak" />
    </> : null}
    {S.on('weak') ? <>
      <RustCard code="x.compare_exchange_weak(5, 6, Relaxed, Relaxed)" x={160} y={200} s={26} at="weak" />
      <RustCard code="x.compare_exchange(5, 6, Relaxed, Relaxed)" x={1000} y={200} s={26} at="weak" d={4} />
      <AsmCard code={body(code.X86_CAS_WEAK)} arch="x86" x={160} y={330} w={620} s={30} at="weak" d={8} />
      <AsmCard code={body(code.X86_CAS_STRONG)} arch="x86" x={mix(1000, 160, cl01(S.lin('weak', 24, 40)))} y={330} w={620} s={30} at="weak" d={12} style={{opacity: 1 - 0.5 * S.lin('weak', 24, 40)}} />
      <Lbl x={160} y={620} w={1500} s={40} wt={800} c={C.green} o={S.lin('weak', 12, 60)}>weak and strong: one and the same instruction</Lbl>
    </> : null}
  </>;
};
