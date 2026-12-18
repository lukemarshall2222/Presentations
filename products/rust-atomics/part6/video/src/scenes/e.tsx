// S5 paying only for what you use
import React, {useMemo} from 'react';
import {scaleLinear} from 'd3-scale';
import {linkHorizontal} from 'd3-shape';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {C, FONT, MONO, rgba, useS, TH, O, F, mix, seg, cl01, Sv, Tx, FieldBg, Kite, KLine, Stake, Flyer, handAt, ringAt, TagS, lineOf, ordHl, Dial, Draw, calmF, rnd} from '../world';
import {Illus, Note, Fx} from '../series';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Ring} from '../kit';
import {Stage3D, useBaked, useFontsReady, textTexture, THREE, type V3} from '../lib3d';
import {SoftMesh, bakeCut} from '../soft';
import {Ground3D, Stake3D, Kite3D, Flyer3D, Line3D, hand3, RING_Y} from '../field3d';
import * as code from '../code';

// ---------------------------------------------------------------- S5-1 queueing at the ring (D3 scales)
const NS = scaleLinear().domain([0, 32]).range([0, 520]);       // bar length per nanosecond
const TRIP = scaleLinear().domain([0, 32]).range([0, 600]);     // frames per round trip per nanosecond
const QPanel: React.FC<{x: number; y: number; rings: number; n: number; ns: number; f: number; label: string; o?: number}> = ({x, y, rings, n, ns, f, label, o = 1}) => {
  const P = TRIP(ns), SX = x + 250, SY = y + 250;
  // each flyer walks out to the stake, queues at each ring in turn, and walks back; queue slots stack along the path
  const flyers = Array.from({length: n}, (_, i) => {
    const t = ((f + i * P / n) % P) / P; // 0..1 round trip
    const out = seg(t, 0, 0.3), back = seg(t, 0.7, 1);
    const home = [x + 40 + i * 50, y + 360] as const;
    const waitN = rings === 2 && n > 1 ? Math.min(3, Math.round((ns - 17) / 4) + 1) : n > 1 ? 1 : 0;
    const qx = SX - 70 - (i % Math.max(1, waitN + 1)) * 38 * (t > 0.3 && t < 0.7 ? 1 : 0);
    const px = t < 0.3 ? mix(home[0], qx, out) : t < 0.7 ? qx : mix(qx, home[0], back);
    const py = t < 0.3 ? mix(home[1], SY + 30, out) : t < 0.7 ? SY + 30 : mix(SY + 30, home[1], back);
    return {px, py, c: [TH.A, TH.B, TH.C, TH.D][i]};
  });
  return <g opacity={o}>
    <rect x={x} y={y} width={620} height={420} rx={18} fill={rgba('#000000', 0.2)} stroke={rgba(C.text, 0.2)} strokeWidth={2} />
    <Tx x={x + 310} y={y + 44} s={28} w={700}>{label}</Tx>
    <Stake x={SX} y={SY + 60} s={0.8} dials={false} />
    {rings === 2 ? <circle cx={SX} cy={SY - 80} r={14} fill="none" stroke={F.brass} strokeWidth={5} /> : null}
    {flyers.map((q, i) => <Flyer key={i} x={q.px} y={q.py} s={0.55} c={q.c} />)}
  </g>;
};
export const S0501: React.FC = () => {
  const S = useS();
  const four = S.on('four');
  const n = four ? 4 : 1;
  const nsOne = four ? 17 : 3.3, nsTwo = four ? 29 : 3.5;
  const f = S.f;
  const bars = [{t: 'one thread', a: 3.3, b: 3.5, at: 'one'}, {t: 'four threads, one Arc', a: 17, b: 29, at: 'seventeen'}];
  return <>
    <FieldBg hy={-10} id="s0501" />
    <Sv>
      <QPanel x={60} y={140} rings={1} n={n} ns={nsOne} f={f} label="one counter" o={S.lin('two', 12)} />
      <QPanel x={700} y={140} rings={2} n={n} ns={nsTwo} f={f} label="two counters" o={S.lin('two', 12, 8)} />
      {/* the measured times, as bars to the same scale */}
      <g transform="translate(60,620)">
        <Tx x={0} y={0} s={26} a="start" c={C.dim}>nanoseconds per clone and drop</Tx>
        {bars.map((b, i) => S.on(b.at) ? <g key={i} transform={`translate(0,${40 + i * 150})`} opacity={S.lin(b.at, 12)}>
          <Tx x={0} y={28} s={28} a="start" w={700}>{b.t}</Tx>
          <rect x={360} y={0} width={NS(b.a) * S.ease(b.at, 20)} height={40} rx={6} fill={C.slate} /><Tx x={370 + NS(b.a)} y={30} s={28} a="start" f={MONO}>{b.a === 17 ? '16–19' : b.a}</Tx>
          {(i === 0 || S.on('twentynine')) ? <><rect x={360} y={56} width={NS(b.b) * (i === 0 ? S.ease(b.at, 20) : S.ease('twentynine', 20))} height={40} rx={6} fill={C.gold} /><Tx x={370 + NS(b.b)} y={86} s={28} a="start" f={MONO}>{b.b === 29 ? '28–31' : b.b}</Tx></> : null}
        </g> : null)}
        <g transform="translate(1000,40)"><rect width={26} height={26} fill={C.slate} /><Tx x={40} y={22} s={26} a="start">one counter</Tx><rect y={44} width={26} height={26} fill={C.gold} /><Tx x={40} y={66} s={26} a="start">two counters</Tx></g>
      </g>
    </Sv>
    <Note x={1380} y={160} w={480} at="one">measured on one ARM64 laptop</Note>
    <Illus x={1380} y={240} t="walks scaled" />
  </>;
};

// ---------------------------------------------------------------- the dusk field with a lamp (S5-2, S5-9)
const HOLD: V3[] = [[-3.2, 0, 0.6], [-2.2, 0, 1.4], [-1.3, 0, 0.2]];
const STAKE: V3 = [2.6, 0, 0.3];
const LAMP: V3 = [0.2, 4.6, 5.2];
const KITE5: V3 = [-0.2, 6.2, -5];
const Beam: React.FC<{to: V3; on: number}> = ({to, on}) => {
  const {q, len, mid} = useMemo(() => {
    const a = new THREE.Vector3(...LAMP), b = new THREE.Vector3(...to), dir = b.clone().sub(a); const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.normalize());
    return {q, len, mid: a.clone().add(b).multiplyScalar(0.5)};
  }, [to[0], to[1], to[2]]);
  const target = useMemo(() => new THREE.Object3D(), []);
  target.position.set(...to); target.updateMatrixWorld();
  return <>
    <primitive object={target} />
    <spotLight position={LAMP} target={target} angle={0.32} penumbra={0.4} intensity={on * 160} distance={30} decay={1.6} color="#ffe6b0" castShadow />
    <mesh position={mid} quaternion={q}><coneGeometry args={[Math.tan(0.32) * len, len, 32, 1, true]} /><meshBasicMaterial color="#ffe6b0" transparent opacity={0.09 * on} side={THREE.DoubleSide} depthWrite={false} /></mesh>
  </>;
};
const inCone = (p: V3, to: V3) => { const a = new THREE.Vector3(...LAMP), d = new THREE.Vector3(...to).sub(a).normalize(), v = new THREE.Vector3(p[0], p[1] + 1, p[2]).sub(a).normalize(); return d.dot(v) > Math.cos(0.3) ? 1 : 0; };
const DuskField: React.FC<{beam: V3; on: number; loop: V3; rope?: number; tagAt?: V3 | null; w?: number; h?: number}> = ({beam, on, loop, rope = 0, tagAt, w = 1920, h = 1080}) => {
  const lit = inCone(loop, beam) * on;
  return <Stage3D p={[0.6, 3.4, 11]} look={[0, 1.8, 0]} fov={42} lights={false} w={w} h={h}>
    <Ground3D dusk={1} />
    <ambientLight intensity={0.22} color="#8fa4c8" />
    <hemisphereLight args={['#4a5a7a', '#101510', 0.25]} />
    <Beam to={beam} on={on} />
    <Stake3D p={STAKE} />
    <Kite3D p={KITE5} />
    {HOLD.map((p, i) => <group key={i}><Flyer3D p={p} c={[TH.A, TH.C, TH.D][i]} lit={inCone(p, beam) * on * 0.25} /><Line3D pts={[hand3(p), [STAKE[0], RING_Y, STAKE[2]], KITE5]} c={F.line} w={1.5} o={0.7} /></group>)}
    <Flyer3D p={loop} c={TH.B} lit={lit * 0.5} />
    {tagAt ? <mesh position={tagAt}><boxGeometry args={[0.28, 0.14, 0.02]} /><meshStandardMaterial color={F.tag} /></mesh> : null}
    {rope > 0 ? <group position={STAKE}>{[0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 0.9, 0.35 * rope, Math.sin(a) * 0.9]}><cylinderGeometry args={[0.03, 0.03, 0.7 * rope, 8]} /><meshStandardMaterial color={F.wood} /></mesh>; })}
      <mesh position={[0, 0.62 * rope, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.9, 0.02, 8, 48]} /><meshStandardMaterial color="#d24b4b" /></mesh></group> : null}
  </Stage3D>;
};
const LOOP_HOLD: V3 = [-2.6, 0, -0.5], LOOP_STAKE: V3 = [2.0, 0, 1.1];

// ---------------------------------------------------------------- S5-2 two sweeps of the lamp (pause)
export const S0502: React.FC = () => {
  const S = useS();
  const cf = calmF(S);
  const cyc = (k: number) => { const t = (k % 90) / 90; return t < 0.5 ? seg(t, 0.05, 0.45) : 1 - seg(t, 0.55, 0.95); };
  let u = S.on('loops') ? cyc(cf - S.at('loops')) : 0;
  if (S.on('arcs')) u = mix(cyc(S.at('arcs') - S.at('loops')), 1, S.ease('arcs', 16));
  if (S.on('by', -16)) u = 1 - S.ease('by', 16, -16);
  const loop: V3 = [mix(LOOP_HOLD[0], LOOP_STAKE[0], u), 0, mix(LOOP_HOLD[2], LOOP_STAKE[2], u)];
  const holdT: V3 = [-2.2, 0, 0.6];
  const sw = S.ease('by', 22);
  const beam: V3 = [mix(holdT[0], STAKE[0], sw), 0, mix(holdT[2], STAKE[2], sw)];
  const on = S.lin('arcs', 10);
  const tagAt: V3 | null = u > 0.6 ? [loop[0] + 0.25, 1.3, loop[2]] : null;
  return <>
    <DuskField beam={beam} on={on} loop={loop} tagAt={tagAt} w={1920} h={1080} />
    <RustCard code={code.ANNOYING} x={60} y={130} s={26} at="loops" hl={[{line: 4, at: 'loops', d: 20, color: C.teal}, {line: 7, at: 'loops', d: 30, color: C.gold}]} />
    {S.on('loops') ? <div style={{position: 'absolute', left: 1080, top: 450, width: 460, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, lineHeight: 1.4, opacity: S.lin('loops', 12, 30)}}>
      <div><span style={{color: C.teal}}>no Arc</span>: holds only a weak pointer</div><div><span style={{color: C.gold}}>no Weak</span>: holds only an Arc</div></div> : null}
    <Sv>
      {S.on('arcs') ? <g opacity={S.lin('arcs', 12, 10)}><rect x={1080} y={130} width={780} height={70} rx={14} fill={rgba('#000000', 0.5)} /><Tx x={1100} y={178} s={30} a="start" w={700}>1st read, Arc counter: <tspan fill={C.gold} fontFamily={MONO}>1</tspan></Tx></g> : null}
      {S.on('by', 10) ? <g opacity={S.lin('by', 12, 10)}><rect x={1080} y={214} width={780} height={70} rx={14} fill={rgba('#000000', 0.5)} /><Tx x={1100} y={262} s={30} a="start" w={700}>2nd read, weak counter: <tspan fill={C.gold} fontFamily={MONO}>0</tspan></Tx></g> : null}
    </Sv>
    {S.on('arcs', 30) && !S.on('either') ? <div style={{position: 'absolute', left: 1080, top: 300, width: 780, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, lineHeight: 1.3, opacity: S.lin('arcs', 12, 40)}}>One Arc, no weak pointers. How can the looping thread still hold a pointer?</div> : null}
    <Ring x={1620} y={560} r={64} />
    <div style={{position: 'absolute', left: 1080, top: 760, width: 800, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, lineHeight: 1.4, opacity: S.on('naive') ? S.lin('naive', 12) : 0, background: rgba('#000000', 0.45), padding: '10px 16px', borderRadius: 12}}>
      a naive check, not the real implementation · fooled at least once in <b style={{color: C.red}}>19 of 20</b> runs (Arc counter read first) and <b style={{color: C.red}}>18 of 20</b> (the other order), 2,000,000 tries each · measured on one ARM64 laptop</div>
    <Illus x={60} y={940} />
  </>;
};

// ---------------------------------------------------------------- S5-3 many strings, one loop (T14 Untangle)
const N6 = 6;
const ringPos = (i: number, n: number): V3 => { const a = Math.PI * (0.15 + 0.7 * i / (n - 1)); return [Math.cos(a) * 3.2, 0, Math.sin(a) * 1.6 + 0.6]; };
export const S0503: React.FC = () => {
  const S = useS();
  const open = S.ease('single', 50, 10);
  const join = S.ease('cloning', 30);
  const n = S.on('cloning') ? 6 : 5;
  const people: V3[] = Array.from({length: N6}, (_, i) => i < 5 ? ringPos(i, 5) : [3.6, 0, 2.6]);
  if (S.on('cloning')) people[5] = [mix(5.5, 2.4, join), 0, mix(3.5, 2.0, join)];
  const stakeTop: V3 = [0, 0.6, -0.6];
  const knot: V3 = [0.2, 0.9, -0.1];
  // the loop: a closed curve through every holder's hand (6th joins once it arrives)
  const loopPts = (m: number) => { const ps: THREE.Vector3[] = []; for (let i = 0; i < m; i++) { const h = hand3(people[i]); ps.push(new THREE.Vector3(h[0] * 1.08, h[1] - 0.4, h[2] * 1.08)); } return new THREE.CatmullRomCurve3(ps, true, 'centripetal'); };
  const loopN = S.on('cloning', 24) ? 6 : 5;
  const loopC = loopPts(loopN);
  const tubes = Array.from({length: 5}, (_, i) => {
    const h = new THREE.Vector3(...hand3(people[i]));
    const a = [h, new THREE.Vector3(knot[0] + Math.sin(i * 2.1) * 0.2, knot[1] + Math.cos(i * 1.7) * 0.15, knot[2] + Math.sin(i) * 0.2), new THREE.Vector3(...stakeTop)];
    const b = Array.from({length: 3}, (_, k) => loopC.getPoint(((i + k / 2) / loopN) % 1));
    const pts = a.map((p, k) => p.clone().lerp(b[k], open));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.025, 6, false);
  });
  const loopTube = open > 0.98 ? new THREE.TubeGeometry(loopC, 120, 0.025, 6, true) : null;
  const tagLine = open > 0.85 ? new THREE.TubeGeometry(new THREE.CatmullRomCurve3([loopC.getPoint(0.42), new THREE.Vector3(0.1, 0.8, -0.2), new THREE.Vector3(...stakeTop)]), 16, 0.025, 6, false) : null;
  const KITE: V3 = [0, 6, -6];
  const lines = n, second = open > 0.9 ? 1 : 5;
  return <>
    <Stage3D p={[0, 5.2, 8.4]} look={[0, 1.4, 0]} fov={42} w={1920} h={560}>
      <Ground3D />
      <Stake3D p={[0, 0, -0.6]} />
      <Kite3D p={KITE} s={0.8} />
      {people.slice(0, n).map((p, i) => <group key={i}><Flyer3D p={p} c={[TH.A, TH.B, TH.C, TH.D, '#b8bfcc', '#cdd2dc'][i]} s={0.9} /><Line3D pts={[hand3(p), KITE]} c={F.line} w={1.4} o={0.7} /></group>)}
      {open < 0.98 ? tubes.map((g, i) => <mesh key={i} geometry={g}><meshStandardMaterial color={F.string} /></mesh>) : null}
      {loopTube ? <mesh geometry={loopTube}><meshStandardMaterial color={F.string} /></mesh> : null}
      {tagLine ? <mesh geometry={tagLine}><meshStandardMaterial color={F.string} /></mesh> : null}
    </Stage3D>
    <Sv>
      <Dial x={1600} y={190} v={lines} label="lines" r={50} glow={S.on('cloning', 24) && !S.on('cloning', 50) ? 1 : 0} />
      <Dial x={1740} y={190} v={second} label="second" r={50} glow={open > 0.9 && !S.on('single', 80) ? 1 : 0} />
    </Sv>
    {S.on('single') ? <div style={{position: 'absolute', left: 60, top: 140, width: 900, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: S.lin('single', 12, 50), textShadow: '0 2px 8px #000'}}>all the Arcs together count as one weak pointer</div> : null}
    <RustCard code={code.ARCDATA3} x={60} y={580} s={26} at="single" hl={[{line: 3, at: 'single', color: C.gold}, {line: 6, at: 'manual', from: 10, to: 34, color: C.teal}]} />
    <TerminalCard x={1200} y={620} s={26} at="smaller" cmd="" title="size" lines={[{t: 'before: 32 bytes', c: C.dim}, {t: 'now:    24 bytes', c: C.green, at: 'smaller', d: 12}]} />
    <Note x={1200} y={800} w={640} at="smaller" d={20}>size of ArcData&lt;u64&gt; here, on one ARM64 laptop</Note>
    <Illus x={1700} y={540} />
  </>;
};

// ---------------------------------------------------------------- S5-4 the listing cut in two (Rapier cloth + code)
const clothTex = (lines: string[]) => textTexture(lines, {font: 'mono', size: 56, color: '#1d2230', bg: '#efe6d2', w: 1240, h: 1024, x: 60, y0: 130, lh: 1.3, weight: 700});
export const S0504: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const cutAt = S.at('contain', 16), total = Math.min(S.dur, S.at('side', 140));
  const B = useBaked(() => bakeCut(`${cutAt}-${total}`, cutAt, total));
  const k = Math.min(S.f, total - 1);
  const stitched = S.on('side', 60);
  const top = ['pub struct Arc<T> {', stitched ? '    ptr: NonNull<ArcData<T>>,' : '    weak: Weak<T>,', '}'];
  const tex = useMemo(() => ready ? clothTex([...top, '', '', '', 'pub struct Weak<T> {', '    ptr: NonNull<ArcData<T>>,', '}']) : null, [ready, stitched]);
  if (tex) { tex.flipY = true; tex.needsUpdate = true; }
  const fr = B ? B.frames[k] : null;
  return <>
    <FieldBg hy={-10} id="s0504" dusk={0.3} />
    {fr ? <Stage3D p={[2, 2.55, 4.9]} look={[2, 2.55, 0]} fov={40} w={1920} h={640} shadows={false} style={{top: 70}}>
      <ambientLight intensity={0.7} />
      <mesh position={[2, 4.06, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 8.4]} /><meshStandardMaterial color={F.wood} /></mesh>
      {fr.map((q, i) => <SoftMesh key={i} v={q.v} i={q.i} uv={q.uv} c="#ffffff" map={tex} rough={0.85} />)}
      {S.on('contain', 4) && !S.on('contain', 40) ? <mesh position={[mix(-3, 7, S.lin('contain', 20, 6)), 2.58, 0.1]} rotation={[0, 0, -0.2]}><boxGeometry args={[0.9, 0.04, 0.3]} /><meshStandardMaterial color="#cfd6e2" metalness={0.9} roughness={0.2} /></mesh> : null}
    </Stage3D> : null}
    {S.on('side', 60) ? <div style={{position: 'absolute', left: 1100, top: 440, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.gold, opacity: S.lin('side', 12, 60)}}>stitched over: the same pointer, side by side</div> : null}
    <RustCard code={code.ACLONE3} x={60} y={660} s={26} at="clone" out="read" dimLines={[{lines: [0, 1, 3, 4, 5, 6, 7], at: 'atomic'}]} hl={[{line: 2, at: 'atomic', color: O.rlx}]} />
    <RustCard code={code.DEREF3} x={60} y={760} s={28} at="read" title="Deref" />
    <Illus x={1700} y={940} />
  </>;
};

// ---------------------------------------------------------------- S5-5 the loop becomes a tag
export const S0505: React.FC = () => {
  const S = useS();
  const SX = 300, SY = 900, KX = 280, KY = 260, FX = 120, FY = 990;
  const take2 = S.on('not');
  const t0 = take2 ? S.at('not') : S.at('last');
  const go = S.f >= t0;
  const kfade = take2 ? 1 : S.lin('last', 20);
  const tighten = take2 ? S.ease('not', 30, 10) : S.ease('make', 40);
  const untied = take2 ? S.on('not', 44) : S.on('make', 60);
  const real = !take2;
  const lines = go ? 0 : 1;
  const second = untied ? (real ? 1 : 0) : (real ? 2 : 1);
  const pulled = take2 ? S.ease('not', 24, 56) : 0;
  const [rx, ry] = ringAt(SX, SY, 0.9);
  // the loop of string: a circle round the flyer that draws in to a tag in their hand
  const lr = mix(120, 8, tighten), lcx = mix(FX + 60, FX + 34, tighten), lcy = mix(FY - 60, FY - 140, tighten);
  return <>
    <FieldBg hy={540} id="s0505" />
    <Sv>
      <g transform={`translate(0,${-pulled * 200})`} opacity={1 - seg(pulled, 0.6, 1)}>
        <Stake x={SX} y={SY} s={0.9} lines={lines} second={second} dialY={SY - 380} glowL={go && !S.on(t0 - S.at(0) + 30) ? 1 : 0} glowS={untied ? 1 - cl01((S.f - (take2 ? S.at('not', 44) : S.at('make', 60))) / 20) : 0} />
        {real ? <TagS x={SX + 40} y={SY - 70} sx={SX + 8} sy={SY - 100} t="Weak" /> : null}
      </g>
      {!go ? <KLine pts={[handAt(FX, FY, 0.85), [rx, ry], [KX, KY + 60]]} c={TH.A} w={3.5} /> : null}
      <Kite x={KX} y={KY + (go ? S.ease(t0 - S.at(0), 40) * 40 : 0)} s={0.9} o={1 - (go ? (take2 ? 1 : kfade) : 0)} />
      {/* the loop, and its string to the stake until it is untied */}
      {lr > 10 ? <ellipse cx={lcx} cy={lcy} rx={lr} ry={lr * 0.45} fill="none" stroke={F.string} strokeWidth={4} /> : <g transform={`translate(${lcx},${lcy})`}><path d="M0,0 L18,-14 L78,-14 L78,14 L18,14 Z" fill={F.tag} stroke={F.tagD} strokeWidth={2} /></g>}
      {!untied ? <path d={`M${lcx + lr},${lcy} Q${(lcx + SX) / 2},${SY - 20} ${SX - 8},${SY - 100}`} stroke={F.string} strokeWidth={3} fill="none" /> : null}
      <Flyer x={FX} y={FY} s={0.85} c={TH.A} up={go ? 0.2 : 1} />
      {take2 ? <Tx x={SX} y={SY + 70} s={26} c={C.text} o={S.lin('not', 12)}>replay: no real weak pointers</Tx> : null}
    </Sv>
    <RustCard code={code.ADROP3} x={600} y={130} s={26} at={0} d={6} hl={[...ordHl(code.ADROP3, 'last'), {line: lineOf(code.ADROP3, 'ManuallyDrop::drop'), at: 'last', d: 30, color: C.teal}, {line: lineOf(code.ADROP3, 'drop(Weak'), at: 'make', color: C.gold}]} />
    <RustCard code={code.UPG3_LAST} x={600} y={800} s={28} at="upgrade" title="upgrade, last line" />
    <Illus x={60} y={140} />
  </>;
};

// ---------------------------------------------------------------- S5-6 the dial locks (radialWipe)
export const S0506: React.FC = () => {
  const S = useS();
  const SX = 1460, SY = 940;
  const cover = S.on('unlocks') ? 1 - S.ease('unlocks', 20) : S.ease('locked', 24);
  const DX = SX + 62, DY = SY - 380;
  const reach = S.ease('waits', 20);
  return <>
    <FieldBg hy={560} id="s0506" />
    <Sv>
      <Stake x={SX} y={SY} s={0.9} lines={1} second={1} dialY={SY - 380} glowL={S.on('reads') && !S.on('unlocks') ? 1 - S.lin('reads', 40) : 0} />
      <Flyer x={SX + 260} y={SY + 40} c={TH.B} face={-1} s={0.9} up={reach} />
      {S.on('waits') ? <g transform={`translate(${SX + 200},${SY - 130})`}><path d="M0,0 L18,-14 L78,-14 L78,14 L18,14 Z" fill={F.tag} stroke={F.tagD} strokeWidth={2} /></g> : null}
      {S.on('waits') && !S.on('unlocks') ? <Tx x={SX + 260} y={SY + 90} s={24} c={C.gold} o={S.lin('waits', 12)}>waits</Tx> : null}
    </Sv>
    {/* the cover over the second dial: wiped on clockwise, wiped off the other way */}
    {cover > 0.001 ? <Fx x={DX - 60} y={DY - 60} w={120} h={120} effects={[radialWipe({progress: 1 - cover, startAngle: 0, direction: S.on('unlocks') ? 'counterclockwise' : 'clockwise', center: [0.5, 0.5], feather: 4})]}>
      <div style={{position: 'absolute', left: 6, top: 6, width: 108, height: 108, borderRadius: 54, background: '#141821', border: `4px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.gold}}>locked</div>
    </Fx> : null}
    <div style={{position: 'absolute', left: 60, top: 140, width: 1060, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.5}}>
      <div style={{opacity: S.lin('both', 12)}}>get_mut must see <b>both</b> counters at one</div>
      <div style={{opacity: S.lin('arcfirst', 12)}}><span style={{color: C.red}}>✗</span> Arc counter first: misses an upgrade</div>
      <div style={{opacity: S.lin('secondfirst', 12)}}><span style={{color: C.red}}>✗</span> second counter first: misses a downgrade</div>
    </div>
    <RustCard code={code.LOCKCAS} x={60} y={420} s={28} at="tiny" hl={[{line: 1, at: 'locked', from: 7, to: 17, color: C.gold}, ...ordHl(code.LOCKCAS, 'locked', ['Acquire'])]} />
    {S.on('locked') ? <div style={{position: 'absolute', left: 64, top: 640, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold, opacity: S.lin('locked', 12, 10)}}><span style={{fontFamily: MONO}}>usize::MAX</span> = locked</div> : null}
    <Illus x={60} y={940} />
  </>;
};

// ---------------------------------------------------------------- S5-7 arcs between partners (D3 links)
const GM = code.GETMUT3_TRIM, PART = [{c: code.WDROP3, t: 'Weak::drop', w: 'Release'}, {c: code.DOWN_CAS, t: 'downgrade', w: 'Acquire'}, {c: code.ADROP3_LINE, t: 'Arc::drop', w: 'Release'}];
export const S0507: React.FC = () => {
  const S = useS();
  const gx = 60, gy = 120, s = 26, g = rustGeom(gx, gy, s, 'get_mut');
  const word = (codeStr: string, geom: ReturnType<typeof rustGeom>, sub: string, nth = 0, end = false): [number, number] => { const ln = lineOf(codeStr, sub, nth); const col = codeStr.split('\n')[ln].indexOf(sub) + (end ? sub.length : 0); return [geom.colX(col), geom.lineY(ln)]; };
  const py = [800, 888, 976];
  const pg = PART.map((p, i) => rustGeom(60, py[i] - 22 - 19, s));
  const links = [
    {from: word(GM, g, 'Acquire', 0, true), to: word(PART[0].c, pg[0], 'Release', 0, true), c: O.acq, at: 'lock'},
    {from: word(GM, g, 'Release', 0, true), to: word(PART[1].c, pg[1], 'Acquire', 0, true), c: O.rel, at: 'unlock'},
    {from: word(GM, g, 'fence(Acquire)', 0, true), to: word(PART[2].c, pg[2], 'Release', 0, true), c: O.acq, at: 'fence'},
  ];
  // links start and end just past each card's right edge, so they never cross the code
  const edge = (codeStr: string, geom: ReturnType<typeof rustGeom>) => geom.colX(Math.max(...codeStr.split('\n').map(l => l.length))) + 24;
  links[0].from[0] = edge(GM, g); links[1].from[0] = edge(GM, g); links[2].from[0] = edge(GM, g);
  links.forEach((l, i) => { l.to[0] = edge(PART[i].c, pg[i]); });
  const lk = linkHorizontal<{source: [number, number]; target: [number, number]}, [number, number]>().x(d => d[0]).y(d => d[1]);
  const relaxedLine = lineOf(GM, 'data_ref_count.load(Relaxed)');
  return <>
    <RustCard code={GM} x={gx} y={gy} s={s} at={0} d={4} title="get_mut" hl={[...ordHl(GM, 'lock', ['Acquire']).filter(h => h.line < 4), ...ordHl(GM, 'unlock', ['Release']), {line: lineOf(GM, 'fence'), at: 'fence', color: O.acq}]} dimLines={[{lines: [relaxedLine], at: S.at('fence', 40)}]} />
    {PART.map((p, i) => <React.Fragment key={i}>
      <RustCard code={p.c} x={60} y={py[i] - 41} s={s} at={['lock', 'unlock', 'fence'][i]} d={6} hl={ordHl(p.c, ['lock', 'unlock', 'fence'][i], [p.w as any])} />
      {S.on(['lock', 'unlock', 'fence'][i], 6) ? <div style={{position: 'absolute', left: 1600, top: py[i] - 24, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: S.lin(['lock', 'unlock', 'fence'][i], 12, 6)}}>{p.t}</div> : null}
    </React.Fragment>)}
    <Sv>
      {links.map((l, i) => { const src: [number, number] = [l.from[0], l.from[1]], tgt: [number, number] = [l.to[0], l.to[1]]; const mid: [number, number] = [1300 + i * 120, (src[1] + tgt[1]) / 2];
        const d = (lk({source: src, target: mid}) ?? '') + ' ' + (lk({source: mid, target: tgt}) ?? '').replace(/^M[^C]*/, '');
        return S.on(l.at) ? <Draw key={i} d={d} p={S.ease(l.at, 30, 10)} c={l.c} w={5} len={3000} /> : null; })}
    </Sv>
    {S.on('fence', 40) ? <div style={{position: 'absolute', left: 1240, top: 300, width: 620, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: S.lin('fence', 12, 40)}}>the relaxed load in the middle needs no partner</div> : null}
    <Illus x={1500} y={130} t="comments trimmed" />
  </>;
};

// ---------------------------------------------------------------- S5-8 a circle trodden in the grass
export const S0508: React.FC = () => {
  const S = useS();
  const SX = 1500, SY = 920, DX = SX + 62, DY = SY - 380;
  const cover = S.on('gone') ? 1 - S.ease('gone', 16) : 1;
  const laps = S.on('spins') ? Math.min(S.f, S.at('gone')) - S.at('spins') : 0;
  const ang = laps / 22 * Math.PI * 2;
  const CX = SX + 220, CY = SY + 30;
  const stepOut = S.ease('gone', 30, 16);
  const fx = S.on('gone', 16) ? mix(CX + Math.cos(ang) * 40, SX + 90, stepOut) : CX + Math.cos(ang) * 40;
  const fy = S.on('gone', 16) ? mix(CY + Math.sin(ang) * 14, SY + 30, stepOut) : CY + Math.sin(ang) * 14;
  const tied = S.on('gone', 50);
  return <>
    <FieldBg hy={500} id="s0508" />
    <Sv>
      <ellipse cx={CX} cy={CY} rx={44} ry={16} fill="none" stroke={rgba('#16220f', Math.min(0.85, laps / 160))} strokeWidth={18} />
      <Stake x={SX} y={SY} s={0.9} lines={1} second={tied ? 2 : 1} dialY={SY - 380} glowS={tied && !S.on('gone', 80) ? 1 : 0} />
      {cover > 0.01 ? <g opacity={cover}><circle cx={DX} cy={DY} r={52} fill="#141821" stroke={C.gold} strokeWidth={4} /><Tx x={DX} y={DY + 8} s={24} w={800} c={C.gold}>locked</Tx></g> : null}
      {tied ? <TagS x={SX + 40} y={SY - 70} sx={SX + 8} sy={SY - 100} /> : null}
      <Flyer x={fx} y={fy} c={TH.B} face={-1} s={0.85} walk={S.on('spins') && !S.on('gone', 46) ? laps / 11 : 0} up={0.3} />
      {!tied ? <g transform={`translate(${fx - 40},${fy - 110})`}><path d="M0,0 L18,-14 L78,-14 L78,14 L18,14 Z" fill={F.tag} stroke={F.tagD} strokeWidth={2} /></g> : null}
    </Sv>
    <RustCard code={code.DOWNGRADE3} x={60} y={130} s={26} at={0} d={4} hl={[{line: 3, at: 'spins', color: C.gold}, {line: 4, at: 'spins', d: 10, color: C.gold}, {line: 5, at: 'spins', d: 20, color: C.gold}, {line: 6, at: 'spins', d: 30, color: C.gold}, ...ordHl(code.DOWNGRADE3, 'gone', ['Acquire'])]} />
    {S.on('spinlock') ? <div style={{position: 'absolute', left: 1240, top: 160, width: 620, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: S.lin('spinlock', 12)}}>a spin lock made of one special value, held for one load</div> : null}
    <Illus x={1700} y={960} />
  </>;
};

// ---------------------------------------------------------------- S5-9 the lamp again
export const S0509: React.FC = () => {
  const S = useS();
  const t0 = S.at('never'), t1 = S.at('back');
  const rope = S.on('nearly', 20) ? 1 - S.ease('nearly', 20, 20) : S.ease('tests', 30, 10);
  const span = (t1 - t0) / 3;
  const sweep = S.on('never') && !S.on('back') ? Math.min(2, Math.floor((S.f - t0) / span)) : -1;
  const where: V3[] = [LOOP_HOLD, [STAKE[0] - 0.9, 0, STAKE[2] + 0.9], [-1.8, 0, 1.0]];
  const loop: V3 = sweep >= 0 ? where[sweep] : S.on('nearly', 20) ? [mix(LOOP_STAKE[0], STAKE[0] - 0.3, S.ease('nearly', 20, 30)), 0, mix(LOOP_STAKE[2], STAKE[2] + 0.4, S.ease('nearly', 20, 30))] : where[2];
  const beamTo: V3 = sweep >= 0 ? where[sweep] : [-2.2, 0, 0.6];
  const on = sweep >= 0 ? S.lin(t0 + sweep * span, 10) : 0;
  return <>
    <DuskField beam={beamTo} on={on} loop={loop} rope={rope} tagAt={sweep === 1 ? [loop[0] + 0.25, 1.3, loop[2]] : null} h={640} />
    <Sv>{sweep >= 0 ? <Tx x={960} y={110 + 60} s={36} w={800} c={C.red} f={MONO} o={S.lin(t0 + sweep * span, 10, 14)}>{`sweep ${sweep + 1}: caught: None`}</Tx> : null}</Sv>
    <TerminalCard x={60} y={650} s={26} at="tests" cmd="" title="optimized Arc" lines={[{t: code.PASSED[0], c: C.green}, {t: code.OPT_RACE[0], c: C.green, at: 'never', d: 10}]} />
    <div style={{position: 'absolute', left: 60, top: 840, width: 1240, color: C.text, fontFamily: FONT, fontSize: 26, opacity: S.lin('back', 12)}}>
      <div style={{fontWeight: 700, marginBottom: 6}}>four threads sharing one Arc, ns per clone and drop</div>
      <div style={{display: 'flex', gap: 34, fontFamily: MONO}}><span>one counter 16–19</span><span>two counters 28–31</span><span style={{color: C.green}}>optimized 16–19</span><span style={{color: S.on('nearly') ? C.gold : C.dim}}>standard library 14–19</span></div>
    </div>
    <Note x={64} y={960} w={900} at="back" d={20}>measured on one ARM64 laptop</Note>
    {S.on('nearly') ? <div style={{position: 'absolute', left: 1340, top: 660, width: 520, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: S.lin('nearly', 12)}}>nearly the Arc in Rust's standard library</div> : null}
    <Illus x={1700} y={600} />
  </>;
};
