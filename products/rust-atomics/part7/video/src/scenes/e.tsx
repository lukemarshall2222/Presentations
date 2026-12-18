// S5 caching (second half): timing loads, a writer, a failing compare, false sharing, castling
import React, {useMemo} from 'react';
import R3 from '@dimforge/rapier3d-compat';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Room, Board, W, TOK, Token, CORAL, mix, seg, cl01, monoStack, AsmCard, RustBit, PieceDefs, Piece, MEAS, boardCell} from '../world';
import {Fx, Illus, Note} from '../series';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Ring} from '../kit';
import {Stage3D, useBaked, once, useFontsReady, textTexture, project, THREE, V3} from '../lib3d';
import {Board3D, sq3, PAWN3, boardTexture} from '../tex3d';
import * as code from '../code';

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

// ------------------------------------------------------------------ S0505 too fast to be true (zoomBlur)
export const S0505: React.FC = () => {
  const S = useS();
  const fz = S.at('fortytwo');
  const blur = S.f >= fz && S.f < fz + 12 ? 120 * (1 - (S.f - fz) / 12) : 0;
  const bb = S.on('bb');
  // before black box: the counter shows nothing, then "done"; after: it counts at a believable pace, landing on 273 ms
  const runP = S.lin('about', 50, -30);
  const count = bb ? 1e9 * runP : 0;
  const shownMs = bb ? 273 * runP : 0;
  const rg = rustGeom(110, 140, 28);
  return <>
    <Room lamp={[50, 25]} />
    <Fx x={980} y={130} w={840} h={260} effects={blur > 0 ? [zoomBlur({amount: blur, center: [0.5, 0.5], samples: 32})] : []}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: '#14171c', border: `3px solid ${rgba(C.gold, 0.5)}`}} />
      <div style={{position: 'absolute', left: 30, top: 20, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>loads counted</div>
      <div style={{position: 'absolute', left: 30, top: 66, fontFamily: MONO, fontSize: 72, fontWeight: 800, color: C.text}}>{!bb && S.on('fortytwo') ? '—' : fmt(count)}</div>
      <div style={{position: 'absolute', left: 30, top: 170, fontFamily: MONO, fontSize: 30, color: C.dim}}>of 1,000,000,000</div>
      {blur > 0 ? <div style={{position: 'absolute', left: 0, top: 120, width: 840, height: 30, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`}} /> : null}
      <div style={{position: 'absolute', right: 30, top: 170, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: bb ? C.green : CORAL, opacity: S.lin('fortytwo', 6, 12)}}>{bb ? `${Math.round(shownMs)} ms` : '42 ns ?!'}</div>
    </Fx>
    {!bb ? <RustCard code={code.TIME_NOBB} x={110} y={140} s={28} at="billion" /> :
      <RustCard code={code.TIME_ALONE} x={110} y={140} s={28} at="bb" hl={[{line: 1, at: 'bb', d: 10}, {line: 4, at: 'bb', d: 30}]} />}
    {bb ? <div style={{position: 'absolute', left: rg.colX(18) - 8, top: rg.lineTop(4), width: 15 * 28 * 0.6 + 16, height: rg.lh, border: `4px solid #000`, background: 'rgba(0,0,0,0.25)', boxShadow: `0 0 0 3px ${C.gold}`, borderRadius: 6, opacity: S.lin('bb', 12, 30), transform: `scale(${mix(1.4, 1, S.ease('bb', 16, 30))})`}} /> : null}
    <TerminalCard x={110} y={520} s={28} at={bb ? 'about' : 'fortytwo'} cmd="cargo run --release" lines={[bb ? code.T_273 : code.T_42]} title="Terminal" />
    {S.on('deleted') && !bb ? <>
      <AsmCard code={code.NOBB_ASM} arch="m4" x={980} y={470} w={640} s={28} at="deleted" title="main" />
      <div style={{position: 'absolute', left: 980, top: 470 + 50 + 20 + 1 * 28 * 1.42, width: 640, height: 3 * 28 * 1.42, border: `5px solid ${CORAL}`, borderRadius: 16, opacity: S.lin('deleted', 12, 20)}} />
      <Lbl x={1640} y={600} w={260} s={28} wt={700} c={CORAL} o={S.lin('deleted', 12, 26)}>no loop between now and elapsed</Lbl>
      <Illus x={980} y={420} t="trimmed" at="deleted" />
    </> : null}
    {bb ? <Lbl x={980} y={430} w={840} s={30} c={C.dim} o={S.lin('bb', 12)}>black_box: the compiler must assume it could do anything</Lbl> : null}
    <Note x={980} y={490} w={840} at="about" d={40}>measured: ten runs, 261–284 ms; {MEAS}</Note>
  </>;
};

// ------------------------------------------------------------------ S0506 swept off (Rapier)
type PS = {p: V3; q: [number, number, number, number]}[][];
const START: V3[] = [[-0.75, 0.2, -0.45], [-0.25, 0.2, -0.45], [0.25, 0.2, -0.45], [0.75, 0.2, -0.45], [-0.5, 0.2, 0.35], [0, 0.2, 0.35], [0.5, 0.2, 0.35]];
const bakeSweep = async (): Promise<PS> => {
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / 4;
  w.createCollider(R3.ColliderDesc.cuboid(3, 0.1, 2).setTranslation(0, -0.1, 0).setFriction(0.5));
  const bodies = START.map(s => { const b = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(...s)); w.createCollider(R3.ColliderDesc.cylinder(0.2, 0.11).setFriction(0.4).setRestitution(0.2).setDensity(1), b); return b; });
  const sweeper = w.createRigidBody(R3.RigidBodyDesc.kinematicPositionBased().setTranslation(-2.2, 0.3, 0));
  w.createCollider(R3.ColliderDesc.cuboid(0.08, 0.3, 1.4), sweeper);
  const out: PS = [];
  for (let f = 0; f < 40; f++) {
    out.push(bodies.map(b => { const t = b.translation(), r = b.rotation(); return {p: [t.x, t.y, t.z] as V3, q: [r.x, r.y, r.z, r.w] as [number, number, number, number]}; }));
    for (let i = 0; i < 4; i++) { const x = -2.2 + (f * 4 + i) / 4 * 0.16; sweeper.setNextKinematicTranslation({x, y: 0.3, z: 0}); w.step(); }
  }
  w.free();
  return out;
};
export const S0506: React.FC = () => {
  const S = useS();
  const baked = useBaked(() => once('sweep-s0506', bakeSweep));
  const k = S.f - S.at('stores');
  const cyc = 70, ph = k >= 0 ? k % cyc : -1;
  // 0..39 the sweep (baked), 40..69 the pieces are set back up
  const pieces = START.map((s, i) => {
    if (!baked || ph < 0) return {p: s, q: [0, 0, 0, 1] as [number, number, number, number]};
    if (ph < 40) return baked[ph][i];
    const e = baked[39][i], t = cl01((ph - 40) / 24);
    const qa = new THREE.Quaternion(...e.q), qb = new THREE.Quaternion(0, 0, 0, 1); qa.slerp(qb, t);
    return {p: [mix(e.p[0], s[0], t), mix(e.p[1], s[1], t), mix(e.p[2], s[2], t)] as V3, q: [qa.x, qa.y, qa.z, qa.w] as [number, number, number, number]};
  });
  const glintOn = ph < 0 || ph >= 64;
  const glintIdx = Math.floor(S.f / 4) % START.length;
  const P: V3 = [0, 4.2, 5.2], L: V3 = [0, 0, 0];
  const bar = S.on('slow') ? mix(274, 441, S.ease('slow', 40)) : 274;
  const tk = (x: number) => project([x, 0.6, -1.2], P, L, 40, 1920, 640);
  return <>
    <Room lamp={[60, 30]} />
    <Stage3D p={P} look={L} fov={40} w={1920} h={640} style={{top: 110}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]} receiveShadow><planeGeometry args={[30, 20]} /><meshStandardMaterial color="#2a211b" /></mesh>
      {[-2.6, 2.6].map((x, t) => <group key={t} position={[x, 0, 0]}>
        <mesh position={[0, -0.18, 0]} receiveShadow castShadow><boxGeometry args={[3.6, 0.24, 2.6]} /><meshStandardMaterial color={W.walnutL} roughness={0.6} /></mesh>
        <Board3D size={2.0} position={[0, 0.0, 0]} />
        {t === 1 ? pieces.map((pc, i) => <group key={i} position={pc.p} quaternion={new THREE.Quaternion(...pc.q)}>
          <mesh geometry={PAWN3} position={[0, -0.2, 0]} scale={[0.9, 0.9, 0.9]} castShadow><meshStandardMaterial color="#efe2c4" roughness={0.35} emissive={C.orange} emissiveIntensity={glintOn && i === glintIdx ? 0.9 : 0} /></mesh>
        </group>) : START.map((s, i) => <mesh key={i} geometry={PAWN3} position={[s[0], 0, s[2]]} scale={[0.9, 0.9, 0.9]} castShadow><meshStandardMaterial color="#efe2c4" roughness={0.35} /></mesh>)}
      </group>)}
    </Stage3D>
    <Sv>
      {[0, 1].map(t => { const [x, y] = tk(t ? 2.6 : -2.6); return <g key={t}>
        <Tx x={x} y={y + 110 - 30} s={28} w={700} c={C.dim}>{t ? 'main thread: the reader' : S.on('stores') ? 'background: storing' : S.on('loads') ? 'background: loading' : 'background thread'}</Tx>
        {S.on('loads') && !S.on('stores') ? <Token x={x + 220} y={y + 110 - 40} t="S" r={26} /> : null}
        {S.on('stores') ? <Token x={x + 220} y={y + 110 - 40} t={t ? (ph >= 0 && ph < 50 ? 'I' : 'S') : (ph >= 0 && ph < 50 ? 'M' : 'S')} r={26} /> : null}
      </g>; })}
    </Sv>
    <RustCard code={code.TIME_BG_STORE} x={110} y={760} s={26} at="bg" />
    <div style={{position: 'absolute', left: 900, top: 770, width: 920}}>
      {[['alone', 274, 0], ['background loading', 273, 'loads'], ['background storing', 441, 'slow']].map(([t, v, cue], i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, height: 52, opacity: S.lin(cue as any, 12)}}>
        <div style={{width: 300, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'right'}}>{t}</div>
        <div style={{height: 30, width: (i === 2 ? bar : (v as number)) * 1.1, background: i === 2 ? CORAL : C.teal, borderRadius: 6}} />
        <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 800, color: i === 2 ? CORAL : C.text}}>{i === 2 ? Math.round(bar) : v} ms</div>
      </div>)}
      <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, marginTop: 6}}>measured: median of ten runs each, a billion loads</div>
    </div>
    <Illus x={1640} y={130} t="illustration" at="bg" />
  </>;
};

// ------------------------------------------------------------------ S0507 touch-move (three.js)
export const S0507: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const tex = useMemo(() => fonts ? {
    a: textTexture(['touch-move'], {size: 84, w: 640, h: 200, x: 320, y0: 100, align: 'center', color: W.ink, bg: W.brass, font: 'sans', weight: 800}),
    b: textTexture(["look, don't touch"], {size: 70, w: 640, h: 200, x: 320, y0: 100, align: 'center', color: W.ink, bg: W.brass, font: 'sans', weight: 800}),
  } : null, [fonts]);
  // the board slides to the comparing table and back: on "most" (nothing moves on it), and on "swap" (a piece moves)
  const trip = (cue: string) => { const a = S.ease(cue, 22, 4), b = S.ease(cue, 22, 44); return a * (1 - b); };
  const slide = Math.max(trip('most'), trip('swap'));
  const bx = mix(-2.6, 2.6, slide);
  const moved = S.ease('swap', 14, 26);
  const flip = S.ease('laptop', 20);
  const glass = S.on('laptop') && !S.on('swap') ? S.lin('laptop', 12, 10) : 0;
  const P: V3 = [0, 4.0, 5.6], L: V3 = [0, 0, 0.1];
  const tok = project([bx + 1.2, 0.6, -0.9], P, L, 40, 1920, 640);
  return <>
    <Room lamp={[50, 30]} />
    {tex ? <Stage3D p={P} look={L} fov={40} w={1920} h={640} style={{top: 110}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]} receiveShadow><planeGeometry args={[30, 20]} /><meshStandardMaterial color="#2a211b" /></mesh>
      {[-2.6, 2.6].map((x, t) => <mesh key={t} position={[x, -0.18, 0]} receiveShadow castShadow><boxGeometry args={[3.6, 0.24, 2.6]} /><meshStandardMaterial color={W.walnutL} roughness={0.6} /></mesh>)}
      <group position={[bx, 0, 0]}>
        <Board3D size={2.0} />
        {START.map((s, i) => <mesh key={i} geometry={PAWN3} position={[s[0] + (i === 5 ? 0 : 0), 0, s[2] - (i === 5 ? 0.5 * moved : 0)]} scale={[0.9, 0.9, 0.9]} castShadow><meshStandardMaterial color="#efe2c4" roughness={0.35} /></mesh>)}
      </group>
      {/* the plaque on the comparing table: it turns over on "this laptop" */}
      <group position={[2.6, 0.25, 1.15]} rotation={[-0.35, Math.PI * flip, 0]}>
        <mesh><boxGeometry args={[1.6, 0.5, 0.06]} /><meshStandardMaterial color={W.brassD} metalness={0.7} roughness={0.3} /></mesh>
        <mesh position={[0, 0, 0.035]}><planeGeometry args={[1.5, 0.45]} /><meshBasicMaterial map={tex.a} toneMapped={false} /></mesh>
        <mesh position={[0, 0, -0.035]} rotation={[0, Math.PI, 0]}><planeGeometry args={[1.5, 0.45]} /><meshBasicMaterial map={tex.b} toneMapped={false} /></mesh>
      </group>
      {glass > 0 ? <mesh position={[0, 0.7, 0]}><boxGeometry args={[0.06, 1.4, 2.4]} /><meshStandardMaterial color="#bfe3ff" transparent opacity={0.3 * glass} roughness={0.05} /></mesh> : null}
    </Stage3D> : null}
    <Sv>
      <Tx x={project([-2.6, 0, 1.4], P, L, 40, 1920, 640)[0]} y={110 + project([-2.6, 0, 1.4], P, L, 40, 1920, 640)[1] + 40} s={28} w={700} c={C.dim}>main thread: the reader</Tx>
      <Tx x={project([2.6, 0, 1.4], P, L, 40, 1920, 640)[0]} y={110 + project([2.6, 0, 1.4], P, L, 40, 1920, 640)[1] + 40} s={28} w={700} c={C.dim}>background: compare-and-exchange</Tx>
      <Token x={tok[0]} y={110 + tok[1]} t={slide > 0.5 ? 'E' : 'S'} r={26} />
    </Sv>
    <RustCard code={code.TIME_BG_CAS.trim()} x={110} y={790} s={26} at="cas" />
    <Lbl x={1500} y={796} s={32} wt={800} c={C.green} o={S.lin('laptop', 12)} mono>278 ms</Lbl>
    <RustCard code={code.TIME_BG_SWAP.trim()} x={110} y={880} s={26} at="swap" />
    <Lbl x={1500} y={886} s={32} wt={800} c={CORAL} o={S.lin('swap', 12, 20)} mono>446 ms</Lbl>
    <Note x={110} y={980} w={1300} at="laptop">on many processors the failing compare-and-exchange is slow too; on this laptop it wasn't</Note>
    <Lbl x={1100} y={130} w={720} right s={30} wt={800} c={C.gold} o={S.lin('advice', 12)}>spin loop: check with a plain load, then swap</Lbl>
    <Illus x={110} y={130} t="illustration" at="cas" />
  </>;
};

// ------------------------------------------------------------------ S0508 the folding board, and a pause (three.js)
const ORANGE = '#ff6a2a', CREAM = '#fffbea';
const RankFill: React.FC<{size: number; rank: number; c: string}> = ({size, rank, c}) => {
  const [, z] = sq3(0, rank, size);
  return <mesh position={[0, 0.012, z]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[size * 0.98, size / 8 * 0.96]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
};
const Hinge: React.FC<{x: number; size: number; glow: number}> = ({x, size, glow}) => <group position={[x, 0.07, 0]}>
  {[-0.33, 0, 0.33].map(z => <mesh key={z} position={[0, 0, z * size]}><boxGeometry args={[0.26, 0.16, 0.34]} /><meshStandardMaterial color={glow > 0 ? C.gold : W.brass} metalness={0.5} roughness={0.3} emissive={C.gold} emissiveIntensity={0.25 + glow * 1.6} /></mesh>)}
</group>;
export const S0508: React.FC = () => {
  const S = useS();
  const g0 = S.gaps[0], gapF = g0 ? Math.round(g0.at * 30) : S.at('neighbour') - 140;
  const phase = S.on('onetwoeight') ? 3 : S.on('space') ? 2 : 1;
  const sz = 1.5, gap = 0.06;
  // phase 1: the background table keeps pulling the folding board across (stops well before the pause)
  const pull = phase === 1 && S.on('fourfifty') ? Math.max(0, Math.sin((S.f - S.at('fourfifty')) / 40 * Math.PI)) * 0.8 : 0;
  const glow = S.on('neighbour') ? S.ease('neighbour', 12) : 0;
  const apart = S.ease('onetwoeight', 30, 10);
  const P: V3 = [0, 6.4, 2.8], L: V3 = [0, 0, 0.1];
  const q = S.f >= gapF - 90 && phase === 2 && !S.on('neighbour');
  const card = phase === 1 ? code.TIME_NEIGHBOURS : phase === 2 ? code.TIME_ALIGN64 : code.TIME_ALIGN128;
  return <>
    <Room lamp={[50, 40]} />
    <Stage3D p={P} look={L} fov={40} w={1920} h={600} style={{top: 110}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow><planeGeometry args={[30, 20]} /><meshStandardMaterial color="#2a211b" /></mesh>
      {phase === 1 ? <group position={[-0.8 + pull, 0, 0]}>
        <group position={[-sz / 2 - gap, 0, 0]}><Board3D size={sz} /><RankFill size={sz} rank={0} c={ORANGE} /><RankFill size={sz} rank={1} c={CREAM} /><RankFill size={sz} rank={2} c={ORANGE} /></group>
        <group position={[sz / 2 + gap, 0, 0]}><Board3D size={sz} /></group>
        <Hinge x={0} size={sz} glow={0} />
      </group> : null}
      {phase === 2 ? <group>
        {[-1.5, -0.5, 0.5, 1.5].map((k, i) => <group key={i} position={[k * (sz + 2 * gap) + (i >= 2 ? 0.35 : -0.35), 0, 0]}>
          <Board3D size={sz} />
          {i === 1 || i === 3 ? <RankFill size={sz} rank={0} c={ORANGE} /> : i === 2 ? <RankFill size={sz} rank={0} c={CREAM} /> : null}
          {i === 0 ? <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[sz, sz]} /><meshBasicMaterial color="#000" transparent opacity={0.45} /></mesh> : null}
        </group>)}
        <Hinge x={-1 * (sz + 2 * gap) - 0.35} size={sz} glow={0} />
        <Hinge x={1 * (sz + 2 * gap) + 0.35} size={sz} glow={glow} />
      </group> : null}
      {phase === 3 ? <group>
        {[-1, 0, 1].map((k, i) => <group key={i} position={[k * (2 * sz + 0.9) * (i === 1 ? 1 : mix(0.85, 1.15, apart)), 0, i === 1 ? 0 : mix(0, 0.5, apart)]}>
          <group position={[-sz / 2 - gap, 0, 0]}><Board3D size={sz} /><RankFill size={sz} rank={0} c={i === 1 ? CREAM : ORANGE} /></group>
          <group position={[sz / 2 + gap, 0, 0]}><Board3D size={sz} /></group>
          <Hinge x={0} size={sz} glow={0} />
        </group>)}
      </group> : null}
    </Stage3D>
    <Lbl x={110} y={140} w={900} s={28} c={C.dim} o={S.lin('three', 12)}>main thread loads the cream one; the background stores to the orange ones</Lbl>
    <RustCard code={card} x={110} y={720} s={26} at={phase === 1 ? 'three' : phase === 2 ? 'space' : 'onetwoeight'} />
    <div style={{position: 'absolute', left: 1080, top: 730, width: 760}}>
      {[['side by side', '450 ms', 'fourfifty', CORAL], ['aligned to 64', '330 ms (304–394)', 'threethirty', C.gold], ['aligned to 128', '266 ms', 'onetwoeight', C.green]].map(([t, v, cue, c], i) => <div key={i} style={{display: 'flex', gap: 20, height: 50, alignItems: 'center', opacity: S.lin(cue, 12)}}>
        <span style={{width: 260, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'right'}}>{t}</span>
        <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: c}}>{v}</span>
      </div>)}
      <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, marginTop: 4, opacity: S.lin('fourfifty', 12)}}>measured: median of ten runs each</div>
    </div>
    {q ? <Lbl x={1080} y={620} w={760} s={40} wt={800} c={C.gold}>why still 330?</Lbl> : null}
    {phase === 2 && S.on('neighbour') ? <Lbl x={1080} y={620} w={760} s={34} wt={800} c={C.gold} o={S.ease('neighbour', 12)}>the hinge: one 128-byte line, two boards</Lbl> : null}
    <Ring x={1720} y={300} />
  </>;
};

// ------------------------------------------------------------------ S0509 castling (SVG)
export const S0509: React.FC = () => {
  const S = useS();
  const sq = 82, bx = 980, by = 290;
  const c = S.ease('same', 26);
  const kingF = mix(4, 6, c), rookF = mix(7, 5, c);
  const lift = Math.sin(c * Math.PI) * 30;
  const at = (f: number) => ({x: bx + f * sq + sq / 2, y: by + 7 * sq + sq / 2});
  return <>
    <Room lamp={[60, 30]} />
    <Sv>
      <PieceDefs />
      {/* left: a dense array of small locks on one board */}
      <g opacity={S.lin('unrelated', 12)}>
        <Board x={150} y={300} sq={70} id="s509a" />
        {Array.from({length: 8}, (_, f) => <g key={f}><rect x={150 + f * 70 + 8} y={300 + 8} width={54} height={54} rx={8} fill={f % 2 ? '#e08a5b' : '#6aa9ff'} />
          <text x={150 + f * 70 + 35} y={300 + 46} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.bg}>L{f}</text></g>)}
        <Tx x={430} y={900} s={30} w={700} c={CORAL}>eight unrelated locks, one line: they fight</Tx>
      </g>
      {/* right: castling, lock flag and data together */}
      <g opacity={S.lin('cuts', 12)}>
        <Board x={bx} y={by} sq={sq} id="s509b" />
        <rect x={bx} y={by + 7 * sq} width={8 * sq} height={sq} fill="none" stroke={C.gold} strokeWidth={4} opacity={0.7} />
        <Piece x={at(kingF).x} y={at(kingF).y - 8 - lift} s={1.15} kind="king" c="#efe6d2" />
        <Piece x={at(rookF).x} y={at(rookF).y - 8 - lift} s={1.15} kind="rook" c="#efe6d2" />
        <Tx x={at(4).x} y={by + 8 * sq + 52} s={28} w={700} c={C.gold} o={S.lin('next', 12)}>lock flag</Tx>
        <Tx x={at(7).x - 20} y={by + 8 * sq + 52} s={28} w={700} c={C.teal} o={S.lin('next', 12)}>data</Tx>
        <Tx x={bx + 4 * sq} y={by - 30} s={32} w={800} c={C.text} o={S.lin('same', 12)}>one move: both arrive together</Tx>
      </g>
    </Sv>
    <Lbl x={150} y={150} w={700} s={34} wt={800} o={S.lin('unrelated', 12)}>don't pack unrelated atomics tightly</Lbl>
    <Lbl x={980} y={150} w={760} s={34} wt={800} o={S.lin('cuts', 12)}>keep together what goes together</Lbl>
    <Illus x={1640} y={970} t="illustration" at="cuts" />
  </>;
};
