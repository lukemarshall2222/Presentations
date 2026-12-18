// Honest edges (S1001 to S1003) and Close (S1101).
import React, {useMemo} from 'react';
import R from '@dimforge/rapier3d-compat';
import * as d3 from 'd3';
import {waves} from '@remotion/effects/waves';
import {RoundedBox} from '@react-three/drei';
import {C, FONT, H, HAND, MONO, Svg, rgba, rnd, useS, In, T, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {Stage3D, THREE, Settle, drawTexture, once, project, useBaked, V3} from '../lib3d';
import {Code, Film, MiniCard, Pane, Planned, clamp01, ez, js, lerp, li, since, smooth} from '../motifs';

// ================================================================ S1001 What's built, what's planned
const TECH = V.techniques as {id: string; on: boolean}[];
const AREAS = Array.from(new Set(TECH.map(t => t.id.split('.')[0])));
const ROOT = d3.partition<any>().size([2 * Math.PI, 1])(d3.hierarchy({n: 'all', c: AREAS.map(a => ({n: a, c: TECH.filter(t => t.id.startsWith(a + '.')).map(t => ({n: t.id, on: t.on, v: 1}))}))}, (d: any) => d.c).sum((d: any) => d.v ?? 0));
const CXs = 620, CYs = 610, R0 = 120, R1 = 250, R2 = 410;
const arc = d3.arc<any>();
const PLANNED = ['outliers', 'where the data changed over time', 'groups of fields', 'tagged unions', 'shared definitions and recursion', 'patterns for map keys', 'keys and references', 'oneOf', 'benchmarks'];
export const S1001: React.FC = () => {
  const S = useS();
  const unfold = ez(S, 't0', 50, 6);
  const fill = ez(S, 'built', 30);
  const segs = ROOT.descendants().filter(d => d.depth > 0);
  const path = (d: any) => arc({innerRadius: d.depth === 1 ? R0 : R1, outerRadius: d.depth === 1 ? R1 - 6 : R2, startAngle: d.x0 * unfold, endAngle: d.x1 * unfold, padAngle: 0.008, cornerRadius: 4})!;
  const cp = segs.find(d => d.data.n === 'robust.change_point')!;
  const ripple = S.on('time') ? li(S, 'time', 16) : 0;
  return <>
    <H>What's built, what's planned</H>
    <Svg>
      <g transform={`translate(${CXs},${CYs})`}>
        {segs.map((d, i) => { const built = d.depth === 2 && d.data.on; return <path key={i} d={path(d)}
          fill={d.depth === 1 ? rgba(C.brass, 0.35) : built ? rgba(C.film, 0.25 + 0.65 * fill) : 'rgba(0,0,0,0.15)'}
          stroke={d.depth === 1 ? C.brass : built ? C.film : C.pencil} strokeWidth={3} strokeDasharray={d.depth === 2 && !built ? '10 7' : undefined} />; })}
        {segs.filter(d => d.depth === 1).map((d, i) => { const a = ((d.x0 + d.x1) / 2) * unfold - Math.PI / 2, r = (R0 + R1) / 2; const deg = (a * 180) / Math.PI; const flip = deg > 90 && deg < 270;
          return <text key={i} transform={`translate(${Math.cos(a) * r},${Math.sin(a) * r}) rotate(${flip ? deg + 180 : deg})`} textAnchor="middle" dy={9} fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.text} opacity={unfold}>{d.data.n}</text>; })}
        <text textAnchor="middle" dy={12} fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.film} opacity={fill}>{TECH.filter(t => t.on).length} / {TECH.length}</text>
      </g>
    </Svg>
    {/* the change-over-time segment ripples: the only part that moves */}
    {ripple > 0 ? <Fx x={CXs - R2} y={CYs - R2} w={2 * R2} h={2 * R2} effects={[waves({colors: [C.film, '#d8f3f7'], direction: 'horizontal', thickness: 10, amplitude: 7, wavelength: 70, phase: S.f * 0.12, maskToSourceAlpha: true} as any)]}>
      <svg width={2 * R2} height={2 * R2} style={{position: 'absolute', left: 0, top: 0, opacity: ripple}}><g transform={`translate(${R2},${R2})`}><path d={path(cp)} fill={C.film} /></g></svg>
    </Fx> : null}
    {S.on('time') ? (() => { const a = ((cp.x0 + cp.x1) / 2) - Math.PI / 2; return <div style={{position: 'absolute', left: CXs + Math.cos(a) * (R2 + 30), top: CYs + Math.sin(a) * (R2 + 30) - 20, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.film, transform: Math.cos(a) < 0 ? 'translateX(-100%)' : undefined, opacity: li(S, 'time', 10), whiteSpace: 'nowrap'}}>changes over time</div>; })() : null}
    <In at="built" x={1160} y={250} from="right"><div style={{width: 680}}>
      <T s={32} w={800}><span style={{color: C.film}}>built</span>: {TECH.filter(t => t.on).length} techniques</T>
      {S.on('around') ? <T s={26} w={500} c={C.dim} style={{marginTop: 6}}>and around them: reading, deciding, training, the Kernel, certificates, explanations</T> : null}
    </div></In>
    <In at="planned" x={1160} y={420} from="right"><div style={{width: 680, border: `3px dashed ${C.pencil}`, borderRadius: 12, padding: '14px 18px', boxSizing: 'border-box'}}>
      <T s={26} w={800} c={C.pencil} style={{letterSpacing: 2}}>PLANNED</T>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8}}>{PLANNED.map((p, i) => <span key={p} style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: i === 1 && S.on('time') ? C.film : C.text, border: `1.5px dashed ${C.pencil}`, borderRadius: 8, padding: '2px 10px', opacity: li(S, i === 0 ? 'out' : i === 1 ? 'time' : i < 8 ? 'groups' : 'bench', 10, i < 8 && i > 1 ? (i - 2) * 12 : 0)}}>{p}</span>)}</div>
    </div></In>
    <Planned at="speed" x={1160} y={850} w={680} h={110} tag="not measured yet" label={`target: ${n(V.facts.target_docs)} documents in ${V.facts.target_minutes} minutes on a laptop`} s={26} />
  </>;
};

// ================================================================ S1002 Bounds come from your data
const EVX = V.events_schema.anyOf[1].properties.x;
type V4 = [number, number, number, number];
const ANCH: V3 = [0, 8, 0], LEN = 7, BR = 0.7, FENCE_X = BR + 0.12;
const WB_FR = 120, SUBW = 4;
export const S1002: React.FC = () => {
  const S = useS();
  const B = useBaked(() => once('S1002', async () => {
    await R.init();
    const w = new R.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUBW;
    const anchor = w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(...ANCH));
    const a0 = -1.1;
    const ball = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(Math.sin(a0) * LEN, ANCH[1] - Math.cos(a0) * LEN, 0).setLinearDamping(0.05));
    w.createCollider(R.ColliderDesc.ball(BR).setDensity(6).setRestitution(0), ball);
    w.createImpulseJoint(R.JointData.spherical({x: 0, y: 0, z: 0}, {x: -Math.sin(a0) * LEN, y: Math.cos(a0) * LEN, z: 0}), anchor, ball, true);
    // the fence: fixed slats just past the lowest point
    for (let i = -3; i <= 3; i++) w.createCollider(R.ColliderDesc.cuboid(0.08, 1.2, 0.18).setTranslation(FENCE_X + 0.08, 1.2, i * 0.5).setRestitution(0));
    const out: {p: V3}[] = [];
    for (let k = 0; k < WB_FR; k++) { const p = ball.translation(); out.push({p: [p.x, p.y, p.z]}); for (let j = 0; j < SUBW; j++) w.step(); }
    w.free();
    return out;
  }));
  const k = since(S, 'tomorrow', -40);
  const bp: V3 = B ? B[Math.max(0, Math.min(WB_FR - 1, k))].p : [Math.sin(-1.1) * LEN, ANCH[1] - Math.cos(-1.1) * LEN, 0];
  const P: V3 = [-3, 4.5, 13], L: V3 = [-1, 3.2, 0], WW = 1100, HH = 800;
  const [lx, ly] = project([bp[0], bp[1] - 1.0, bp[2]], P, L, 40, WW, HH);
  const [fx, fy] = project([FENCE_X + 0.6, 2.9, 1.8], P, L, 40, WW, HH);
  return <>
    <H>Bounds come from your data</H>
    <Stage3D p={P} look={L} w={WW} h={HH} style={{left: 40, top: 240}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 60]} /><shadowMaterial opacity={0.4} /></mesh>
      <mesh position={ANCH}><sphereGeometry args={[0.15, 16, 12]} /><meshStandardMaterial color={C.dim} /></mesh>
      <mesh position={[(ANCH[0] + bp[0]) / 2, (ANCH[1] + bp[1]) / 2, 0]} rotation={[0, 0, Math.atan2(bp[0] - ANCH[0], -(bp[1] - ANCH[1]))]}><cylinderGeometry args={[0.04, 0.04, LEN, 8]} /><meshStandardMaterial color={C.dim} /></mesh>
      <mesh position={bp} castShadow><sphereGeometry args={[BR, 32, 24]} /><meshStandardMaterial color="#d9dbe2" metalness={0.6} roughness={0.25} /></mesh>
      {Array.from({length: 7}, (_, i) => <mesh key={i} position={[FENCE_X + 0.08, 1.2, (i - 3) * 0.5]} castShadow><boxGeometry args={[0.16, 2.4, 0.36]} /><meshStandardMaterial color="#c9a86e" roughness={0.8} /></mesh>)}
      <mesh position={[FENCE_X + 0.08, 1.9, 0]}><boxGeometry args={[0.2, 0.18, 3.6]} /><meshStandardMaterial color="#a8854f" /></mesh>
    </Stage3D>
    <div style={{position: 'absolute', left: 40 + fx, top: 240 + fy, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.gold, transform: 'translate(-50%,-100%)', opacity: li(S, 'says', 10)}}>{EVX.maximum}</div>
    <div style={{position: 'absolute', left: 40 + lx, top: 240 + ly, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text, transform: 'translate(-60%,0)', background: 'rgba(16,12,10,0.75)', padding: '2px 10px', borderRadius: 6, opacity: li(S, 'tomorrow', 10, -40), whiteSpace: 'nowrap'}}>tomorrow: x = 1910</div>
    <Pane at="bounds" x={1180} y={250} w={660} s={28}>bounds come from the data you gave</Pane>
    <In at="seen" x={1180} y={340} from="right"><T s={30} w={700}>largest <span style={{fontFamily: MONO, color: C.film}}>x</span> seen: <b>{V.events.x_seen}</b></T></In>
    <Code at="says" x={1180} y={400} w={660} s={26} text={`"x": {"maximum": ${EVX.maximum}, "minimum": ${EVX.minimum},
      "type": "${EVX.type}"}`} />
    <In at="tomorrow" d={30} x={1180} y={530} from="up"><T s={30} w={700} c={C.red}>a click at 1910: refused</T></In>
    <Pane at="add" x={1180} y={600} w={660} s={28}>add data, or switch bounds off</Pane>
    <Pane at="values" x={1180} y={690} w={660} s={28}>enums, bounds, the report and explanations hold values from your documents</Pane>
    <Pane at="conf" x={1180} y={820} w={660} s={28} c={C.gold}>confidential data? read them before you share the schema</Pane>
    <Illus x={60} y={960} t="the wrecking ball: illustration" />
  </>;
};

// ================================================================ S1003 What no tool can promise
const boxesTex = (seed: string, color: string, bg: string) => drawTexture(900, 700, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 900, 700);
  g.strokeStyle = color; g.lineWidth = 8;
  for (let r = 0; r < 6; r++) { const w = 260 + rnd(seed + r) * 480; g.strokeRect(70, 70 + r * 100, w, 70); }
});
export const S1003: React.FC = () => {
  const S = useS();
  const author = useMemo(() => boxesTex('author', '#1f2a44', '#efe6cf'), []);
  const ours = useMemo(() => boxesTex('ours', '#5ec8d8', '#000000'), []);
  // the frost starts to clear, then stops: it stays frosted
  const clear = ez(S, 'acc', 50) * 0.45;
  const rough = lerp(0.9, 0.9 - 0.45, clear / 0.45) + 0.0;
  return <>
    <H>What no tool can promise</H>
    <Stage3D p={[1.2, 0.6, 9]} look={[0, 0, 0]} w={1160} h={780} style={{left: 20, top: 250}} shadows={false}>
      <ambientLight intensity={0.8} /><directionalLight position={[-4, 3, 6]} intensity={1.4} />
      {/* behind the glass: the author's own blank form */}
      <mesh position={[0.3, 0, -2.2]}><planeGeometry args={[5.4, 4.2]} /><meshStandardMaterial map={author} /></mesh>
      <RoundedBox args={[6, 4.8, 0.3]} radius={0.06} position={[0, 0, -0.6]}><meshPhysicalMaterial transmission={1} thickness={0.6} roughness={rough} ior={1.4} color="#eef6ff" /></RoundedBox>
      {/* in front: the inferred film, held against the glass */}
      <mesh position={[-0.6, -0.1, 0.2]} rotation={[0, 0.12, -0.03]}><planeGeometry args={[3.6, 2.8]} /><meshBasicMaterial map={ours} transparent opacity={0.85} blending={THREE.AdditiveBlending} /></mesh>
      <Settle />
    </Stage3D>
    <In at="ex" x={1220} y={260} from="right"><T s={40} w={800}><span style={{color: C.film}}>examples</span></T></In>
    <In at="int" x={1220} y={320} from="right"><T s={40} w={800} c={C.dim}>not intentions</T></In>
    <Pane at="acc" x={1220} y={440} w={620} s={30}><span style={{color: C.green}}>✓</span> accepts the documents it was given</Pane>
    <Pane at="why" x={1220} y={530} w={620} s={30}><span style={{color: C.green}}>✓</span> says why each line is there</Pane>
    <Pane at="author" x={1220} y={620} w={620} s={30}><span style={{color: C.red}}>✗</span> the schema the author had in mind</Pane>
  </>;
};

// ================================================================ S1101 Infer, ask why, certify
export const S1101: React.FC = () => {
  const S = useS();
  const DX = 560, DY = 620; // drawer front, top left
  const stack = (i: number) => smooth(clamp01(since(S, 't0', i * 2) / 26));
  const film = ez(S, 'read', 20), fold = ez(S, 'cert', 20), slide = ez(S, 'use', 26);
  const steps = [['infer', 'infer'], ['read', 'read'], ['ask', 'explain'], ['cert', 'certify'], ['use', 'any validator']];
  return <>
    <H>Infer, ask why, certify</H>
    <div style={{position: 'absolute', left: 100, top: 250, display: 'flex', gap: 14}}>
      {steps.map(([c, t], i) => S.on(c) ? <Chip key={c} color={i === 4 ? C.green : C.film} size={30} mono={i < 4 && i !== 1} style={{opacity: li(S, c, 8)}}>{t}</Chip> : null)}
    </div>
    <Svg>
      {/* the cards go back into the drawer, stacked */}
      {Array.from({length: 18}, (_, i) => { const p = stack(i); const sx = 200 + rnd('sx' + i) * 1500, sy = 400 + rnd('sy' + i) * 500;
        return <MiniCard key={i} x={lerp(sx, DX + 400, p)} y={lerp(sy, DY - 20 - i * 4, p)} a={lerp((rnd('sa' + i) - 0.5) * 1.4, 0, p)} w={lerp(150, 520, p)} h={lerp(96, 150, p)} seed={i} />; })}
      <rect x={DX} y={DY} width={800} height={330} rx={14} fill="#5a4231" stroke="#2a1d14" strokeWidth={5} />
      <rect x={DX + 330} y={DY + 70} width={140} height={74} rx={8} fill="none" stroke={C.brass} strokeWidth={8} />
      <rect x={DX + 340} y={DY + 80} width={120} height={54} rx={4} fill={slide > 0.9 ? rgba(C.film, 0.35) : '#2b2019'} />
      {slide > 0.9 ? <text x={DX + 400} y={DY + 117} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill={C.film}>schema</text> : null}
      <rect x={DX + 340} y={DY + 200} width={120} height={26} rx={13} fill={C.brass} />
    </Svg>
    {/* the film over the top card, folded once, slid into the label slot */}
    {S.on('read') ? <Film x={lerp(DX + 140, DX + 340, slide)} y={lerp(DY - 105, DY + 80, slide) - (1 - film) * 200} w={lerp(520, 120, Math.max(fold * 0.5, slide))} h={lerp(150, 54, slide)} o={film * (1 - li(S, 'use', 6, 22))} grid /> : null}
    <Pane at="search" x={100} y={340} w={560} s={28}>the search makes guesses: <b style={{color: C.red}}>free to be wrong</b></Pane>
    <Pane at="check" x={1260} y={340} w={560} s={28}>the check is small, proven: <b style={{color: C.brass}}>not</b></Pane>
    <In at="reason" x={1360} y={760} from="pop"><svg width={480} height={200}><g transform="translate(10,10)">
      <path d="M 0 0 Q 30 20 44 46" fill="none" stroke="#b9a77d" strokeWidth={4} />
      <path d="M 44 40 H 440 V 140 H 44 L 14 90 Z" fill={C.manila} stroke="#a8956a" strokeWidth={3} />
      <text x={80} y={100} fontFamily={HAND} fontSize={34} fill={C.ink}>a reason, every line</text></g></svg></In>
  </>;
};
