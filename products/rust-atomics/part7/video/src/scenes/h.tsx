// S8 the experiment, S9 close
import React from 'react';
import R3 from '@dimforge/rapier3d-compat';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Room, W, ARCH, O, CORAL, mix, seg, cl01, monoStack, AsmCard, asmGeom, RustBit, body, MEAS, X86NOTE, TH} from '../world';
import {Fx, Illus, Note, Lanes} from '../series';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Ring} from '../kit';
import {Stage3D, useBaked, once, project, THREE, V3} from '../lib3d';
import {Crosstable} from './a';
import * as code from '../code';
import TABLE from '../table.json';

/** Removes the common leading indentation of a listing. */
const dedent = (s: string) => { const L = s.split('\n'); const n = Math.min(...L.filter(l => l.trim()).map(l => l.length - l.trimStart().length)); return L.map(l => l.slice(n)).join('\n'); };

// ------------------------------------------------------------------ S0801 a fence with a gap (thread lanes)
export const S0801: React.FC = () => {
  const S = useS();
  const rows = [{t: 'A', c: TH.A}, {t: 'B', c: TH.B}, {t: 'C', c: TH.C}, {t: 'D', c: TH.D}];
  const bars = rows.flatMap((_, r) => [0, 1, 2].flatMap(k => {
    const a = k * 10 + r * 0.8;
    return [{row: r, a, b: a + 2, t: 'lock', at: 'relaxed', d: k * 8, c: O.rlx}, {row: r, a: a + 2.2, b: a + 5.2, t: '+1', at: 'relaxed', d: k * 8 + 4}, {row: r, a: a + 5.4, b: a + 7.4, t: 'unlock', at: 'relaxed', d: k * 8 + 8, c: O.rlx}];
  }));
  const LX = 110, LY = 650, LW = 1700, lw = 150, t1 = 30, rowH = 86;
  const px = (t: number) => LX + lw + (t / t1) * (LW - lw);
  const fence = S.ease('fences', 16);
  // the two tokens walk lane A from the left: the compiler stops at the first fence, the processor walks through
  const fx = px(2.1);
  const walkC = mix(px(0) - 60, fx - 40, S.ease('compiler', 30));
  const walkP = mix(px(0) - 60, px(9), S.ease('processor', 60));
  return <>
    <Room lamp={[40, 30]} />
    <RustCard code={dedent(code.LOCK_RELAXED)} x={110} y={130} s={26} at={0} hl={[{line: 0, at: 'relaxed', color: O.rlx}, {line: 8, at: 'relaxed', d: 6, color: O.rlx}, {line: 1, at: 'fences', color: C.gold}, {line: 7, at: 'fences', d: 4, color: C.gold}]} />
    <AsmCard code={code.LOCK_WRONG_ASM} arch="m4" x={1250} y={130} w={570} s={26} at="comment" hl={[{line: 4, at: 'comment', d: 8}, {line: 8, at: 'comment', d: 12}]} />
    <Lbl x={1250} y={92} w={570} s={24} c={C.dim} o={S.lin('comment', 12)}>the loop, as this laptop runs it</Lbl>
    <Lanes x={LX} y={LY} w={LW} rowH={rowH} lw={lw} t1={t1} rows={rows} bars={bars} at="relaxed">
      {fence > 0 ? rows.map((_, r) => [2.1, 5.3, 12.1, 15.3, 22.1, 25.3].map((t, k) => { const x = px(t), cy = LY + (r + 0.5) * rowH; return <g key={r + '-' + k} opacity={fence}>
        {[-14, 0, 14].map(dx => <rect key={dx} x={x + dx - 3} y={cy - 36 * fence} width={6} height={72 * fence} rx={2} fill={C.gold} />)}
        <rect x={x - 20} y={cy - 12} width={40} height={5} fill={C.gold} />
      </g>; })) : null}
      {S.on('compiler') ? <g transform={`translate(${walkC},${LY - 30})`}><rect x={-70} y={-22} width={140} height={40} rx={20} fill={C.slate} /><text y={8} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={800} fill={C.bg}>compiler</text></g> : null}
      {S.on('processor') ? <g transform={`translate(${walkP},${LY + rowH * 0.5})`}><rect x={-80} y={-22} width={160} height={40} rx={20} fill={C.teal} /><text y={8} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={800} fill={C.bg}>processor</text></g> : null}
    </Lanes>
    {S.on('comment') ? <Lbl x={1250} y={600} w={570} s={26} wt={700} c={C.gold} o={S.lin('comment', 12, 16)}>each compiler fence: only a comment</Lbl> : null}
    <Lbl x={110} y={1000 - 10} w={1700} s={28} wt={700} c={C.dim} o={S.lin('four', 12)}>four threads, a million each: if the lock works, 4000000</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0802 two walls (Rapier, after P02)
type WS = {balls: {p: V3}[]; chips: {p: V3; q: [number, number, number, number]}[]}[];
const NCHIP = 19, WX = [-2.6, 2.6];
const bakeWalls = async (): Promise<WS> => {
  await R3.init();
  const w = new R3.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / 4;
  w.createCollider(R3.ColliderDesc.cuboid(20, 0.1, 20).setTranslation(0, -0.1, 0).setFriction(0.7));
  for (const x of WX) w.createCollider(R3.ColliderDesc.cuboid(1.8, 1.4, 0.15).setTranslation(x, 1.4, 0).setRestitution(0.4));
  // chips: small blocks set into the Relaxed wall's face, held until the ball strikes
  const chips: R3.RigidBody[] = [];
  for (let i = 0; i < NCHIP; i++) {
    const cx = WX[0] + ((i % 5) - 2) * 0.42 + ((Math.floor(i / 5) % 2) * 0.2), cy = 0.6 + Math.floor(i / 5) * 0.42;
    const b = w.createRigidBody(R3.RigidBodyDesc.kinematicPositionBased().setTranslation(cx, cy, 0.24));
    w.createCollider(R3.ColliderDesc.cuboid(0.16, 0.1, 0.08).setDensity(0.4).setRestitution(0.3), b);
    chips.push(b);
  }
  const balls = WX.map(x => { const b = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(x, 1.2, 5).setLinvel(0, 1.2, -9).setCcdEnabled(true)); w.createCollider(R3.ColliderDesc.ball(0.45).setDensity(4).setRestitution(0.5), b); return b; });
  const out: WS = [];
  let hit = false;
  for (let f = 0; f < 120; f++) {
    out.push({balls: balls.map(b => { const t = b.translation(); return {p: [t.x, t.y, t.z] as V3}; }), chips: chips.map(b => { const t = b.translation(), r = b.rotation(); return {p: [t.x, t.y, t.z] as V3, q: [r.x, r.y, r.z, r.w] as [number, number, number, number]}; })});
    if (!hit && balls[0].translation().z < 1.0) {
      hit = true;
      chips.forEach((b, i) => { b.setBodyType(R3.RigidBodyType.Dynamic, true); const a = i * 2.39996; b.applyImpulse({x: Math.cos(a) * 0.05, y: 0.06 + 0.03 * Math.sin(a * 1.3), z: 0.1 + 0.03 * Math.sin(a)}, true); });
    }
    for (let i = 0; i < 4; i++) w.step();
  }
  w.free();
  return out;
};
const SHORT = code.LOCK_RUNS.map(v => 4000000 - v).filter(v => v > 0);
export const S0802: React.FC = () => {
  const S = useS();
  const baked = useBaked(() => once('walls-s0802', bakeWalls));
  const k = Math.max(0, Math.min(119, S.f - S.at('laptop', 10)));
  const fr = baked ? baked[k] : null;
  const P: V3 = [0, 2.4, 9.4], L: V3 = [0, 1.2, 0];
  const WW = 1300, HH = 620, OX = 310, OY = 140;
  return <>
    <Room lamp={[50, 30]} />
    {fr ? <div style={{position: 'absolute', left: OX, top: OY, width: WW, height: HH}}><Stage3D p={P} look={L} fov={40} w={WW} h={HH}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 20]} /><meshStandardMaterial color="#2a211b" /></mesh>
      {WX.map((x, wi) => <group key={wi}>
        {Array.from({length: 7}, (_, r) => Array.from({length: 7}, (_, c) => <mesh key={r + '-' + c} position={[x - 1.8 + (c + 0.5 + (r % 2 ? 0.25 : -0.25)) * (3.6 / 7.5) + 0.12, 0.2 + r * 0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.46, 0.36, 0.3]} /><meshStandardMaterial color={(r + c) % 3 ? '#9c5a3c' : '#8a4b31'} roughness={0.85} />
        </mesh>))}
        <mesh position={fr.balls[wi].p} castShadow><sphereGeometry args={[0.45, 32, 24]} /><meshStandardMaterial color="#3a3f48" metalness={0.6} roughness={0.3} /></mesh>
      </group>)}
      {fr.chips.map((c, i) => <mesh key={i} position={c.p} quaternion={new THREE.Quaternion(...c.q)} castShadow><boxGeometry args={[0.32, 0.2, 0.16]} /><meshStandardMaterial color={CORAL} roughness={0.6} /></mesh>)}
    </Stage3D></div> : null}
    {fr && S.on('laptop', 22) ? (() => { const placed: [number, number][] = []; return fr.chips.map((c, i) => { let [x, y] = project([c.p[0], c.p[1] + 0.25, c.p[2]], P, L, 40, WW, HH); if (y < 10 || y > HH - 10 || x < 10 || x > WW - 10) return null;
      // keep the numbers apart: move a label up until it clears the ones already placed
      for (let k = 0; k < 12 && placed.some(([px, py]) => Math.abs(px - x) < 76 && Math.abs(py - y) < 30); k++) y -= 30;
      placed.push([x, y]); return <div key={i} style={{position: 'absolute', left: OX + x - 40, top: OY + y - 30, width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: CORAL, textShadow: '0 2px 6px #000', opacity: S.lin('laptop', 10, 24)}}>−{SHORT[i]}</div>; }); })() : null}
    {WX.map((x, i) => { const [sx] = project([x, 0, 0], P, L, 40, WW, HH); return <Lbl key={i} x={OX + sx - 250} y={OY + HH + 4} w={500} center s={30} wt={800} c={i ? C.green : CORAL}>{i ? 'Acquire / Release' : 'Relaxed'}</Lbl>; })}
    <Lbl x={OX} y={OY + HH + 50} w={WW} center s={26} c={C.dim} o={S.lin('laptop', 12)}>the ball: four threads, a million each</Lbl>
    <TerminalCard x={60} y={130} s={26} at="laptop" cmd="" title="Relaxed, measured" lines={code.LOCK_RUNS.map(String)} stagger={2} />
    <TerminalCard x={1660} y={130} s={26} at="acqrel" cmd="" title="Acq/Rel, measured" lines={code.LOCK_RUNS.map(() => '4000000')} stagger={2} />
    <Note x={OX} y={900} w={WW} center at="x86">{X86NOTE}: both loops compile to identical instructions (xchg byte ptr [rdi], cl … mov byte ptr [rdi], 0)</Note>
    <Lbl x={OX} y={960} w={WW} center s={30} wt={800} c={C.gold} o={S.lin('hide', 12)}>a mistake like this can hide for years on a strongly ordered machine</Lbl>
    <Illus x={OX + WW - 180} y={OY + 10} t="illustration" at="laptop" />
  </>;
};

// ------------------------------------------------------------------ S0803 two letters (shine), and a pause
export const S0803: React.FC = () => {
  const S = useS();
  const s = 28, ax = 160, bx = 1000, ay = 500;
  const wrong = code.LOCK_WRONG_ASM;
  const R = code.LOCK_RIGHT_ASM.split('\n');
  const right = [...R.slice(0, 4), '', ...R.slice(4, 7), '', R[7]].join('\n');
  const ga = asmGeom(ax, ay, s), gb = asmGeom(bx, ay, s);
  const rs = dedent(code.LOCK_ACQREL);
  const rg = rustGeom(110, 120, 26);
  // letter positions: the "a" of swpab (line 1, column 2 + 4) and the "l" of stlrb (line 8, column 2 + 3)
  const aX = gb.colX(2 + 4), aY = gb.lineTop(1), lX = gb.colX(2 + 3), lY = gb.lineTop(8);
  const sh = (cue: string) => S.on(cue) ? [shine({progress: S.lin(cue, 26), angle: 30, haloSigma: 30, coreSigma: 10, haloIntensity: 0.4, coreIntensity: 0.5})] : [];
  const lit = (cue: string) => S.lin(cue, 12, 10);
  const Letter: React.FC<{x: number; y: number; ch: string; cue: string; c: string}> = ({x, y, ch, cue, c}) => <Fx x={x - 6} y={y} w={s * 0.6 + 12} h={gb.lh} effects={sh(cue)} style={{opacity: S.on(cue) ? 1 : 0}}>
    <div style={{position: 'absolute', left: 6, top: 0, height: gb.lh, lineHeight: `${gb.lh}px`, fontFamily: monoStack(MONO), fontSize: s, fontWeight: 800, color: c, background: '#1d2129'}}>{ch}</div>
  </Fx>;
  return <>
    <Room lamp={[50, 30]} />
    <RustCard code={rs} x={110} y={120} s={26} at={0} />
    <AsmCard code={wrong} arch="m4" x={ax} y={ay} w={600} s={s} at={0} title="wrong" dimLines={[4, 8]} />
    <AsmCard code={right} arch="m4" x={bx} y={ay} w={600} s={s} at={0} d={6} title="right" />
    <Letter x={aX} y={aY} ch="a" cue="swpa" c={O.acq} />
    <Letter x={lX} y={lY} ch="l" cue="stlr" c={O.rel} />
    <Sv>
      {S.on('swpa') ? <path d={`M ${rg.colX(31)} ${rg.lineY(0) + 12} C ${rg.colX(31)} ${aY - 60}, ${aX + 8} ${aY - 80}, ${aX + 8} ${aY + 4}`} fill="none" stroke={O.acq} strokeWidth={3} opacity={lit('swpa')} /> : null}
      {S.on('stlr') ? <path d={`M ${rg.colX(29)} ${rg.lineY(6) + 12} C ${rg.colX(29) + 200} ${rg.lineY(6) + 160}, ${lX + 260} ${lY}, ${lX + 22} ${lY + gb.lh / 2}`} fill="none" stroke={O.rel} strokeWidth={3} opacity={lit('stlr')} /> : null}
    </Sv>
    {/* Acquire and Release light up in the Rust card */}
    {S.on('swpa') ? <div style={{position: 'absolute', left: rg.colX(24) - 4, top: rg.lineTop(0), width: 7 * 26 * 0.6 + 8, height: rg.lh, borderRadius: 6, background: rgba(O.acq, 0.3), border: `2px solid ${O.acq}`, opacity: lit('swpa')}} /> : null}
    {S.on('stlr') ? <div style={{position: 'absolute', left: rg.colX(20) - 4, top: rg.lineTop(6), width: 7 * 26 * 0.6 + 8, height: rg.lh, borderRadius: 6, background: rgba(O.rel, 0.3), border: `2px solid ${O.rel}`, opacity: lit('stlr')}} /> : null}
    <Lbl x={1640} y={500 - 60} w={240} s={30} wt={800} c={O.acq} o={lit('swpa')} mono>Acquire → a</Lbl>
    <Lbl x={1640} y={500 - 20} w={240} s={30} wt={800} c={O.rel} o={lit('stlr')} mono>Release → l</Lbl>
    <Lbl x={1250} y={130} w={600} s={34} wt={800} c={C.gold}>How many letters differ?</Lbl>
    <Lbl x={1250} y={180} w={600} s={26} c={C.dim}>(leave aside the two comment lines)</Lbl>
    <Ring x={1540} y={340} />
  </>;
};

// ------------------------------------------------------------------ S0901 the cards come home (the summary table)
type Cell = {x86: string; a8: string; m4: string} | null;
const ORD = ['Relaxed', 'Acquire', 'Release', 'AcqRel', 'SeqCst'];
const ARCHS = ['x86', 'a8', 'm4'] as const;
export const S0901: React.FC = () => {
  const S = useS();
  const T = TABLE as {op: string; cells: Cell[]}[];
  const X0 = 60, C0 = 420, CW = 284, Y0 = 200, RH = 40;
  // rows arrive with the narration: loads and stores, read-modify-write, the loops, SeqCst stores, fences
  const rowCue = ['loads', 'loads', 'rmw', 'rmw', 'loop', 'stores'];
  return <>
    <Room lamp={[50, 30]} />
    <Lbl x={X0} y={120} w={1800} s={32} wt={800} o={S.lin(0, 12)}>everything on one card: from this video's own compiler output</Lbl>
    {ORD.map((o, j) => <div key={o} style={{position: 'absolute', left: C0 + j * CW + 12, top: Y0 - 44, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: [O.rlx, O.acq, O.rel, C.orange, O.sc][j], opacity: S.lin(0, 12, j * 4)}}>{o}</div>)}
    {T.map((row, i) => {
      const y = Y0 + i * 3 * RH, cue = rowCue[i];
      return <React.Fragment key={row.op}>
        <div style={{position: 'absolute', left: X0, top: y + 2, width: 200, height: 3 * RH - 6, borderTop: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.text, paddingTop: 6, opacity: S.lin(cue, 12)}}>{row.op}</div>
        {ARCHS.map((a, k) => <div key={a} style={{position: 'absolute', left: C0 - 150, top: y + k * RH + 6, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: ARCH[a].c, opacity: S.lin(cue, 12) * 0.85}}>{a === 'x86' ? 'x86-64' : a === 'a8' ? 'ARM64 v1' : 'this laptop'}</div>)}
        {row.cells.map((cell, j) => ARCHS.map((a, k) => {
          const d = j * 5 + k * 2 + (i === 5 && j === 4 ? 0 : 0);
          const c2 = i === 5 ? (j === 4 ? 'stores' : 'nothing') : cue;
          const p = S.ease(c2, 16, d);
          if (p <= 0) return null;
          const x = C0 + j * CW, yy = y + k * RH;
          const txt = cell ? cell[a] : '';
          return <div key={j + a} style={{position: 'absolute', left: mix(x + 300, x, p), top: yy + 4, width: CW - 16, height: RH - 6, transform: `scale(${mix(1.5, 1, p)})`, transformOrigin: '0 50%', opacity: Math.min(1, p * 1.5),
            borderLeft: `6px solid ${ARCH[a].c}`, background: cell ? '#1d2129' : 'transparent', borderRadius: 4, paddingLeft: 10, fontFamily: monoStack(MONO), fontSize: 26, lineHeight: `${RH - 6}px`, color: txt === '(nothing)' ? C.dim : '#7fc4ff', fontWeight: 700, whiteSpace: 'nowrap'}}>{cell ? txt : '—'}</div>;
        }))}
      </React.Fragment>;
    })}
    <Lbl x={X0} y={Y0 + 18 * RH + 20} w={1800} s={28} c={C.dim} o={S.lin('nothing', 12, 30)}>x86-64 charges only for SeqCst stores and fences; ARM charges for acquire and release, then SeqCst is free</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0902 the crosstable, again
export const S0902: React.FC = () => {
  const S = useS();
  return <>
    <Room lamp={[30, 30]} />
    <Crosstable x={110} y={150} p={1} marks={1} second={S.lin(0, 70, 10)} />
    <div style={{position: 'absolute', left: 1080, top: 300, width: 760}}>
      <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, lineHeight: 1.2, opacity: S.lin('rules', 14)}}>pick orderings by the rules,</div>
      <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.gold, lineHeight: 1.2, opacity: S.lin('rules', 14, 10)}}>not by the machine</div>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim, marginTop: 40, opacity: S.lin('where', 14)}}>slow, or works on one machine and not another? look below the code</div>
    </div>
    <Note x={1080} y={800} w={760} at={0} d={20}>{MEAS}: Relaxed, 19 of 20 short; Acquire / Release, 20 of 20 exact</Note>
  </>;
};
