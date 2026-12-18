// The proven core (S0701 to S0705).
import React, {useMemo} from 'react';
import rough from 'roughjs';
import {MeshPortalMaterial, RoundedBox} from '@react-three/drei';
import {C, FONT, H, HAND, MONO, Svg, rgba, rnd, useS, In, T, Arrow} from '../kit';
import {Illus} from '../fx';
import {V, n, OP, DAFNY, PYTHON} from '../values';
import {Stage3D, THREE, bakeMatter, snapAt, Matter, project, textTexture, useFontsReady, V3} from '../lib3d';
import {Checker, Code, Pane, PlannedSvg, clamp01, ez, js, lerp, li, since, smooth} from '../motifs';

const gen = rough.generator();
const Rough: React.FC<{d: any; t?: number}> = ({d, t = 1}) => <>{gen.toPaths(d).map((p, i) =>
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} strokeLinecap="round" opacity={t > 0 ? 1 : 0} />)}</>;

// ================================================================ S0701 Free to be wrong
const CLAIM = [
  `"status": {"enum": ${js(OP.status.enum)}}`,
  `"placed": {"format": "${OP.placed.format}"}`,
  `"id": {"minimum": ${OP.id.minimum}, "maximum": ${OP.id.maximum}}`,
  `"additionalProperties": ${V.orders_schema.additionalProperties}`,
];
const LX = 50, RX = 1140, LY = 420, RH = 92, BW = 750;
export const S0701: React.FC = () => {
  const S = useS();
  const boil = Math.floor(S.f / 5); // the sketch boils: a new seed every five frames
  const pass = (i: number) => smooth(clamp01(since(S, 'checked', i * 14) / 30));   // into the slot
  const out = (i: number) => smooth(clamp01(since(S, 'kernel', i * 14) / 30));      // out of the other side
  return <>
    <H>Free to be wrong</H>
    <In at="search" x={LX} y={270} from="left"><T s={30} w={700} c={C.dim}>the search: clustering, counting, learned models</T></In>
    <In at="kernel" x={RX} y={270} from="right"><T s={30} w={700} c={C.brass}>the Kernel: checks, and is proven</T></In>
    <Svg>
      {CLAIM.map((l, i) => {
        const y = LY + i * RH, p = pass(i), q = out(i);
        // the sketch on the left slides into the checker's slot and shrinks away
        const sx = lerp(LX, 840, p), sy = lerp(y, 640, p), ss = lerp(1, 0.08, p);
        const sk = gen.rectangle(0, 0, BW, 70, {seed: 1 + i * 31 + boil, roughness: 2.4, bowing: 2, stroke: C.pencil, strokeWidth: 3});
        const clean = gen.rectangle(0, 0, BW, 70, {seed: 2 + i, roughness: 0, bowing: 0, stroke: C.film, strokeWidth: 3, disableMultiStroke: true});
        return <g key={i}>
          {p < 1 ? <g transform={`translate(${sx},${sy}) scale(${ss})`} opacity={S.on('search') ? li(S, 'search', 10, i * 6) : 0}>
            <Rough d={sk} /><text x={18} y={46} fontFamily={HAND} fontSize={28} fill={C.text}>{l}</text></g> : null}
          {q > 0 ? <g transform={`translate(${lerp(1080, RX, q)},${lerp(640, y, q)}) scale(${lerp(0.08, 1, q)})`}>
            <rect x={0} y={0} width={BW} height={70} rx={4} fill="rgba(16,12,10,0.85)" /><Rough d={clean} />
            <text x={18} y={46} fontFamily={MONO} fontSize={26} fill={C.text}>{l}</text></g> : null}
        </g>;
      })}
      <Checker x={960} y={640} s={0.88} glow={S.on('kernel') ? 1 : 0} />
    </Svg>
    <In at="free" x={LX} y={830} from="pop"><div style={{fontFamily: HAND, fontSize: 56, color: C.red, transform: 'rotate(-3deg)'}}>free to be wrong</div></In>
    <In at="trust" x={LX} y={910} from="fade"><T s={28} w={600} c={C.dim}>not trusted: its answer is a claim</T></In>
    <In at="notfree" x={RX} y={830} from="pop"><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.brass}}>not free to be wrong</div></In>
  </>;
};

// ================================================================ S0702 Written to be proven
const Room: React.FC<{tick: number}> = ({tick}) => {
  // the long signature line is split so the listing can be drawn at 38 px (about 27 px on screen)
  const lines = DAFNY.split('\n').flatMap(l => l.includes(', o: ') ? [l.slice(0, l.indexOf(', o: ') + 1), '               ' + l.slice(l.indexOf(', o: ') + 2)] : [l]);
  const tex = useMemo(() => textTexture(lines.map((l, i) => (i === 1 ? '  ' : '✓ ') + l), {color: '#1f2a44', bg: '#f6f2e8', size: 38, font: 'mono', w: 1600, h: 640, x: 30, y0: 50, lh: 1.5, weight: 700}), []);
  return <>
    <color attach="background" args={['#eaf6f8']} />
    <ambientLight intensity={1.2} /><directionalLight position={[3, 5, 4]} intensity={1.6} />
    <mesh position={[0, 0.2, -3.5]}><planeGeometry args={[6.4, 2.56]} /><meshStandardMaterial map={tex} /></mesh>
    <mesh position={[-3.2, 0.2, -1.5]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[4, 3]} /><meshStandardMaterial color="#dce9ec" /></mesh>
    <mesh position={[3.2, 0.2, -1.5]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[4, 3]} /><meshStandardMaterial color="#dce9ec" /></mesh>
    <mesh position={[0, -1.6, -1.5]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[6.4, 4]} /><meshStandardMaterial color="#cfe0e4" /></mesh>
    <mesh position={[0, 1.65, -3.45]}><boxGeometry args={[6.4 * tick, 0.06, 0.02]} /><meshStandardMaterial color={C.green} /></mesh>
  </>;
};
export const S0702: React.FC = () => {
  const S = useS();
  const walk = ez(S, 'dafny', 90, 10);
  const z = lerp(10, 2.7, walk), cx = lerp(2.6, 0, walk);
  const fade = 1 - ez(S, 'py', 20);
  const fonts = useFontsReady(); // the room's listing is canvas text: mount the 3D stage once the fonts are in
  return <>
    <H>Written to be proven</H>
    {fade > 0 && fonts ? <div style={{opacity: fade}}>
      <Stage3D p={[cx, 0.5, z]} look={[cx * 0.5, 0.3, 0]} w={1380} h={760} style={{left: 520, top: 260}} shadows={false}>
        <mesh position={[0, 0, -0.08]}><boxGeometry args={[3.4, 4.4, 0.14]} /><meshStandardMaterial color="#6b4a30" roughness={0.6} /></mesh>
        <mesh><planeGeometry args={[3, 4]} /><MeshPortalMaterial resolution={0} blur={0}><Room tick={ez(S, 'every', 40)} /></MeshPortalMaterial></mesh>
        <mesh position={[0, -2.25, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[30, 20]} /><meshStandardMaterial color="#3a2e27" roughness={0.9} /></mesh>
      </Stage3D>
    </div> : null}
    <Pane at="dafny" x={80} y={270} w={420} out="py" s={30}><span><b style={{color: C.film}}>Dafny</b>: a language with a built-in prover</span></Pane>
    <Pane at="every" x={80} y={400} w={420} out="py" s={28} c={C.dim}>it checks the code meets its specification, for every input</Pane>
    {/* the same function, proven and compiled */}
    <Code at="py" x={100} y={250} w={1240} s={26} title="proven: Dafny" text={DAFNY} />
    <Code at="py" d={20} x={100} y={640} w={1240} s={26} title="compiled: Python, the code that runs" text={PYTHON} />
    <Svg><Arrow at="py" d={10} x1={700} y1={590} x2={700} y2={636} color={C.film} w={6} /></Svg>
    <Pane at="same" x={1390} y={300} w={450} s={30}>the code that was proven is the code that runs</Pane>
    <In at="first" x={1390} y={560} from="up"><div style={{display: 'flex', gap: 20, alignItems: 'center'}}>
      <div style={{position: 'relative', padding: '10px 18px', border: `3px solid ${C.dim}`, borderRadius: 10, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>first version: no proven core
        <svg style={{position: 'absolute', left: 0, top: 0}} width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1={0} y1={100} x2={100 * ez(S, 'again', 14)} y2={100 - 100 * ez(S, 'again', 14)} stroke={C.red} strokeWidth={3} vectorEffect="non-scaling-stroke" /></svg></div>
    </div></In>
    <In at="again" d={10} x={1390} y={660} from="up"><div style={{display: 'flex', flexWrap: 'wrap', width: 450, alignItems: 'center', gap: 12, fontFamily: FONT, fontSize: 28, fontWeight: 700}}>
      <svg width={80} height={64}><path d="M 4 14 H 30 L 38 22 H 76 V 60 H 4 Z" fill="none" stroke={C.text} strokeWidth={4} /></svg>
      <span>started again from an empty folder,</span><span style={{color: C.brass}}>core first</span></div></In>
  </>;
};

// ================================================================ S0703 Four questions, one kind of mistake ruled out
type Dial = {q: string; proven: string; cue: string; notches: string[]; planned?: boolean};
const DIALS: Dial[] = [
  {q: 'Does this schema accept this document?', proven: 'yes and no are both right', cue: 'q1', notches: ['yes', 'no']},
  {q: 'Does the loosened schema accept everything the old one did?', proven: '"yes" is always right', cue: 'q2', notches: ['yes', 'not shown']},
  {q: 'Does schema A accept only what schema B accepts?', proven: '"yes" is always right', cue: 'q3', notches: ['yes', 'not shown']},
  {q: 'Can a value fit two of these branches?', proven: 'planned: the proof behind oneOf', cue: 'q4', notches: [], planned: true},
];
const DR = 130, DY = 470;
const DialFace: React.FC<{x: number; d: Dial; o: number; needle: number; solid: number; S: ReturnType<typeof useS>}> = ({x, d, o, needle, solid, S}) => {
  if (d.planned) return <g opacity={o}><circle cx={x} cy={DY} r={DR} fill="none" stroke={C.pencil} strokeWidth={4} strokeDasharray="14 10" />
    <text x={x} y={DY + 10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} letterSpacing={2} fill={C.pencil}>PLANNED</text></g>;
  const ang = [-50, 50]; // notch angles, degrees from straight up
  const pt = (a: number, r: number) => [x + Math.sin((a * Math.PI) / 180) * r, DY - Math.cos((a * Math.PI) / 180) * r];
  return <g opacity={o}>
    <circle cx={x} cy={DY} r={DR + 10} fill="#7a5f2a" />
    <circle cx={x} cy={DY} r={DR} fill="url(#brassFace)" />
    {d.notches.map((nm, i) => { const [nx, ny] = pt(ang[i], DR - 18), [lx, ly] = pt(ang[i], DR + 46); return <g key={nm}>
      <circle cx={nx} cy={ny} r={13} fill="#2a2015" stroke={C.gold} strokeWidth={3} />
      <text x={lx} y={ly + 8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={nm === 'no' ? C.red : nm === 'yes' ? C.green : C.dim}>{nm}</text></g>; })}
    {/* where a false yes would sit: solid brass, no notch */}
    {d.notches[1] === 'not shown' ? (() => { const [fx, fy] = pt(180, DR - 22); return <g opacity={solid}>
      <circle cx={fx} cy={fy} r={15} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="5 5" />
      <text x={fx} y={DY + DR + 50} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.red}>false yes: no notch</text></g>; })() : null}
    <line x1={x} y1={DY} x2={pt(needle, DR - 26)[0]} y2={pt(needle, DR - 26)[1]} stroke="#1a1208" strokeWidth={8} strokeLinecap="round" />
    <circle cx={x} cy={DY} r={14} fill="#1a1208" />
  </g>;
};
export const S0703: React.FC = () => {
  const S = useS();
  const XS = [300, 740, 1180, 1620];
  // the first needle swings between yes and no; the next two rest on "not shown", and one tries for a false yes
  const n1 = S.on('both') ? (Math.floor(since(S, 'both') / 36) % 2 ? 50 : -50) : 0;
  const tryFalse = S.on('never') ? Math.sin(clamp01(since(S, 'never') / 40) * Math.PI) : 0;
  const n2 = S.on('ns') ? lerp(0, 50, ez(S, 'ns', 16)) + 110 * tryFalse : -50;
  return <>
    <H>Four questions, one kind of mistake ruled out</H>
    <Svg>
      <defs><radialGradient id="brassFace" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#f1d58a" /><stop offset="0.6" stopColor={C.brass} /><stop offset="1" stopColor="#8a6d2c" /></radialGradient></defs>
      {DIALS.map((d, i) => <DialFace key={i} x={XS[i]} d={d} o={Math.max(0.22 * li(S, 't0', 12), S.on(d.cue) ? li(S, d.cue, 12) : 0)} needle={i === 0 ? n1 : i === 3 ? 0 : (i === 1 ? n2 : (S.on('ns') ? lerp(0, 50, ez(S, 'ns', 16, 8)) : -50))} solid={S.on('never') ? li(S, 'never', 10) : 0} S={S} />)}
    </Svg>
    {DIALS.map((d, i) => <In key={i} at={d.cue} d={6} x={XS[i] - 200} y={720} w={400} from="up">
      <div style={{textAlign: 'center', fontFamily: FONT}}>
        <T s={28} w={700} center>{d.q}</T>
        <T s={26} w={700} center c={d.planned ? C.pencil : C.gold} style={{marginTop: 10}}>{d.proven}</T>
      </div></In>)}
  </>;
};

// ================================================================ S0704 What it stands on
const LAYERS = [{l: 'the Kernel: proven', cue: 'lines', brass: true}, {l: 'adapter', cue: 'adapt'}, {l: 'JSON parsers', cue: 'parse'}, {l: 'Python', cue: 'py'}, {l: 'compiler to Python', cue: 'comp'}, {l: 'Dafny and its solver', cue: 'dafny'}];
export const S0704: React.FC = () => {
  const S = useS();
  const open = ez(S, 'trusted', 50, -20);
  const a = lerp(0.35, 0.75, clamp01(S.f / Math.max(1, S.dur)));
  const P: V3 = [Math.sin(a) * 15, 7, Math.cos(a) * 15], LK: V3 = [0, 0, 0];
  const y = (i: number) => (2.5 - i) * lerp(0.5, 1.25, open) - 0.6;
  return <>
    <H>What it stands on</H>
    <Stage3D p={P} look={LK} w={1920} h={1080} style={{top: 120}}>
      {LAYERS.map((L, i) => <group key={i} position={[0, y(i), 0]}>
        <RoundedBox args={[6, i ? 0.4 : 0.8, 4]} radius={0.08} castShadow receiveShadow><meshStandardMaterial color={L.brass ? C.brass : '#8d8a84'} metalness={L.brass ? 0.6 : 0} roughness={L.brass ? 0.35 : 0.8} /></RoundedBox>
      </group>)}
    </Stage3D>
    {LAYERS.map((L, i) => { const [x, yy] = project([3.1, y(i), 0], P, LK); const on = S.on(L.cue); return <div key={i} style={{position: 'absolute', left: x + 30, top: 120 + yy - 22, display: 'flex', gap: 14, alignItems: 'center', opacity: i === 0 ? li(S, 'lines', 10) : open * (on ? 1 : 0.0)}}>
      <T s={i ? 30 : 36} w={800} c={L.brass ? C.brass : C.text}>{L.l}</T>
      {i > 0 && on ? <span style={{background: C.manila, color: C.ink, fontFamily: FONT, fontWeight: 800, fontSize: 24, padding: '2px 12px', borderRadius: 6, transform: 'rotate(-4deg)', display: 'inline-block'}}>trusted</span> : null}
    </div>; })}
    <In at="lines" x={100} y={260} from="left"><div style={{background: 'rgba(16,12,10,0.85)', borderRadius: 12, padding: '14px 22px', fontFamily: FONT}}>
      <T s={32} w={700}>about <b style={{color: C.brass}}>{n(Math.round(V.kernel_lines / 1000) * 1000)}</b> lines of Dafny</T>
      {S.on('proofs') ? <T s={32} w={700}><b style={{color: C.brass}}>{n(V.facts.proofs)}</b> proofs pass</T> : null}
      {S.on('none') ? <T s={32} w={700}><b style={{color: C.green}}>{V.facts.escapes}</b> steps simply assumed</T> : null}
    </div></In>
    <Pane at="tested" x={100} y={430} w={540} s={28}>even the proofs are tested: deliberately broken code must be caught</Pane>
  </>;
};

// ================================================================ S0705 Why not borrow a checker?
const NB = 18;
export const S0705: React.FC = () => {
  const S = useS();
  const T0 = S.at('tried'), hit = S.at('wrong') - T0 + 20, end = Math.max(90, S.at('none') - T0 + 60);
  const blocks = useMemo(() => Array.from({length: NB}, (_, i) => gen.toPaths(gen.rectangle(-70, -35, 140, 70, {seed: i + 1, roughness: 2.2, stroke: C.text, strokeWidth: 3, fill: rgba(C.gold, 0.8), fillStyle: 'hachure', hachureGap: 9, fillWeight: 3}))), []);
  const snaps = useMemo(() => bakeMatter(end, (e) => {
    const b = Array.from({length: NB}, (_, i) => Matter.Bodies.rectangle(560 + ((i % 3) - 1) * 144, 985 - Math.floor(i / 3) * 71, 140, 70, {friction: 0.7}));
    const pebble = Matter.Bodies.circle(120, 960, 26, {density: 0.12});
    const floor = Matter.Bodies.rectangle(960, 1050, 2400, 60, {isStatic: true});
    Matter.Composite.add(e.world, [...b, pebble, floor]);
    return {track: [...b, pebble], each: (k) => { if (k < hit) Matter.Body.setPosition(pebble, {x: 120, y: 960}); if (k === hit) Matter.Body.setVelocity(pebble, {x: 42, y: -9}); }};
  }, 6), [end, hit]);
  const k = S.f - T0, snap = k < 0 ? snapAt(snaps, 0) : snapAt(snaps, k);
  const col = ez(S, 'kernel', 30);
  return <>
    <H>Why not borrow a checker?</H>
    <Svg>
      <line x1={0} x2={1920} y1={1021} y2={1021} stroke={C.dim} strokeWidth={3} />
      {snap.map((b, i) => i < NB ? <g key={i} transform={`translate(${b.x},${b.y}) rotate(${(b.a * 180) / Math.PI})`} opacity={S.on('tried') ? 1 : 0}>
        {blocks[i].map((p, j) => <path key={j} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill ?? 'none'} />)}
        <text y={10} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={C.ink}>yes</text></g>
        : <g key={i} transform={`translate(${b.x},${b.y})`} opacity={S.on('wrong') ? 1 : 0}><circle r={26} fill="#8d8a84" stroke={C.text} strokeWidth={3} /><text y={9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.ink}>{'{}'}</text></g>)}
      {/* the Kernel's column: squat, brass, untouched */}
      <g opacity={col}>
        {Array.from({length: 4}, (_, i) => <rect key={i} x={1060} y={1021 - (i + 1) * 66 * col} width={200} height={62} rx={6} fill={C.brass} stroke="#8a6d2c" strokeWidth={3} />)}
        <text x={1160} y={1021 - 4 * 66 - 20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.brass}>the Kernel's answers</text>
      </g>
    </Svg>
    <In at="tried" x={1340} y={260} from="right"><T s={30} w={600} c={C.dim} style={{width: 480}}>a widely used open-source inclusion checker</T></In>
    <Pane at="wrong" x={1340} y={350} w={480} s={28}><b style={{color: C.red}}>{V.facts.outside_kinds}</b> kinds of wrong answer, mostly a yes where the answer was no</Pane>
    <In at="refuse" x={1340} y={490} from="up"><div style={{width: 480, background: 'rgba(16,12,10,0.8)', borderRadius: 12, padding: '12px 18px'}}>
      <T s={26} w={600} c={C.dim}>refuse those cases: safe, but</T>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10}}>{Array.from({length: V.facts.outside_questions[0]}, (_, i) => {
        const openQ = i >= V.facts.outside_questions[0] - V.facts.outside_questions[1];
        const filled = !openQ || ez(S, 'none', 6, (i - 16) * 1.2) > 0.5;
        return <div key={i} style={{width: 30, height: 30, borderRadius: 5, background: filled ? (openQ ? C.brass : C.green) : 'transparent', border: `2px solid ${filled ? 'transparent' : C.pencil}`, boxSizing: 'border-box', opacity: S.on('open') || !openQ ? 1 : 0.3}} />;
      })}</div>
      {S.on('open') ? <T s={28} w={700} style={{marginTop: 10}}>{S.on('none') ? <span style={{color: C.green}}>0 left open</span> : <span><b style={{color: C.pencil}}>{V.facts.outside_questions[1]}</b> of {V.facts.outside_questions[0]} left open</span>}</T> : null}
    </div></In>
    <Pane at="kernel" x={1340} y={830} w={480} s={26}>the Kernel's proven check + a search for a counterexample it confirms</Pane>
    <Illus x={100} y={250} t="the tower: illustration" />
  </>;
};
