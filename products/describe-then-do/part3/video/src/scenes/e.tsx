// Opening a file (S0301); the descriptor on threads, Rapier (S0302); process (S0303); not partial (S0304).
import React from 'react';
import R from '@dimforge/rapier3d-compat';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Info} from '../lean';
import {Term} from '../term';
import {Illus, Lab, Tick} from '../motifs';
import {StreamPanel, FileCard, NameCard, ExitChip, lerp, smooth} from '../world';
import {Stage, project, useBaked, once, useFontsReady, canvasTex, THREE, V3} from '../gallery';
import {FILESTREAM, HANDLE_MK_T, OFHANDLE_T, NOPE_ERR, PROCESS, FILEPATH_FIELD, FD3} from '../code';

// ------------------------------------------------------------------ S0301 Opening a file
const FC = {x: 80, y: 240, s: 22};
export const S0301: React.FC = () => {
  const S = useS();
  const hl = [
    {at: 'fs', a: 1, b: 1}, {at: 'exists', a: 2, b: 3}, {at: 'not', a: 4, b: 5, c: C.red}, {at: 'none', a: 6, b: 6, c: C.violet},
    {at: 'does', a: 7, b: 7}, {at: 'mk', a: 8, b: 8, c: C.teal}, {at: 'of', a: 9, b: 9, c: C.teal}, {at: 'some', a: 9, b: 9, c: C.violet},
  ];
  // the fork, drawn from the if
  const NX = 1510, NY = 260, LX = 1300, RX = 1720;
  const fork = S.on('exists') ? S.ease('exists', 16) : 0;
  const leftF = S.on('not') ? S.ease('not', 22) : 0;
  const rightF = S.on('does') ? S.ease('does', 22) : 0;
  const toHandle = S.on('mk') ? S.ease('mk', 14) : 0;
  const rowsFill = [0, 1, 2, 3, 4, 5].map(i => (S.on('fill') ? interpolate(S.f, [S.at('fill', i * 9), S.at('fill', i * 9 + 10)], [0, 1], CL) : 0));
  const panelIn = S.on('of') ? S.ease('of', 14) : 0;
  const some = S.on('some') ? S.ease('some', 14) : 0;
  return (<>
    <H color={C.teal}>Opening a file</H>
    <LeanCard x={FC.x} y={FC.y} w={1080} s={FC.s} lines={FILESTREAM} at="dump" hl={hl} />
    <Info x={FC.x} y={590} w={1080} s={22} lines={[{t: HANDLE_MK_T[0], at: 'mk'}, {t: OFHANDLE_T[0], at: 'of'}]} at="mk" />
    {S.on('dump') ? <Lab x={FC.x} y={770} s={26} c={C.dim} w={1040} wt={600} o={S.ease('dump', 12, 10)}><span style={{fontFamily: MONO, color: C.blue}}>dump</span> copies a stream as it is; <span style={{fontFamily: MONO, color: C.blue}}>fileStream</span> turns a file path into one</Lab> : null}
    {/* the fork */}
    {fork > 0 ? <>
      <div style={{position: 'absolute', left: NX - 110, top: NY - 6, width: 220, opacity: fork, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, background: rgba(C.violet, 0.12), border: `2px solid ${rgba(C.violet, 0.7)}`, borderRadius: 12, padding: '6px 0', textAlign: 'center'}}><span style={{color: C.violet}}>if</span> exists?</div>
      <Svg style={{opacity: fork}}>
        <path d={`M${NX},${NY + 40} C${NX},${NY + 80} ${LX},${NY + 70} ${LX},${NY + 130} L${LX},${NY + 330}`} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${NX},${NY + 40} C${NX},${NY + 80} ${RX},${NY + 70} ${RX},${NY + 130} L${RX},${NY + 200}`} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={10} strokeLinecap="round" />
      </Svg>
      <Lab x={LX - 120} y={NY + 80} s={22} c={C.dim} o={fork}>no</Lab>
      <Lab x={RX + 34} y={NY + 80} s={22} c={C.dim} o={fork}>yes</Lab>
    </> : null}
    {leftF > 0 ? <FileCard x={LX - 60} y={lerp(NY + 40, NY + 110, leftF)} w={120} h={74} name="?" missing o={Math.min(1, leftF * 2)} s={24} /> : null}
    <Term x={1010} y={NY + 470} s={22} w={380} title="illustration" lines={[{t: NOPE_ERR[0], k: 'err', at: 'not', d: 18}]} at="not" d={10} />
    {S.on('none') ? <div style={{position: 'absolute', left: LX - 50, top: NY + 360, opacity: S.ease('none', 12), transform: `translateY(${(1 - S.ease('none', 14)) * -20}px)`, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.violet}}>none</div> : null}
    {rightF > 0 && toHandle < 1 ? <FileCard x={RX - 60} y={lerp(NY + 60, NY + 190, rightF)} w={120} h={74} name="file" o={Math.min(1, rightF * 2) * (1 - toHandle)} s={22} /> : null}
    {toHandle > 0 ? <div style={{position: 'absolute', left: RX - 110, top: NY + 190, width: 220, opacity: toHandle, transform: `scale(${0.7 + 0.3 * toHandle})`}}>
      <svg width={220} height={92}>
        <defs><linearGradient id="hdl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fe0d2" /><stop offset="1" stopColor="#2f8f82" /></linearGradient></defs>
        <rect x={20} y={16} width={180} height={62} rx={31} fill="url(#hdl)" stroke="#bff3ea" strokeWidth={2} />
        <circle cx={52} cy={47} r={12} fill="#16312d" stroke="#bff3ea" strokeWidth={2} />
        <rect x={74} y={38} width={110} height={18} rx={9} fill="#ffffff" opacity={0.22} />
      </svg>
      <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.teal, textAlign: 'center', marginTop: -4}}>IO.FS.Handle</div>
    </div> : null}
    {panelIn > 0 ? <StreamPanel x={1420} y={NY + 360} w={430} s={22} title={<>{some > 0 ? <span style={{color: C.violet, opacity: some}}>some </span> : null}IO.FS.Stream</>} fill={rowsFill} emptyRows o={panelIn}
      style={{outline: some > 0 ? `3px solid ${rgba(C.violet, some)}` : undefined, outlineOffset: 5, borderRadius: 18}} /> : null}
    {S.on('fill') ? <Illus x={1420} y={NY + 660} t="illustration" o={S.ease('fill', 10)} /> : null}
    {S.on('fill') ? <Svg>{rowsFill.map((p, i) => p > 0 && p < 1 ? <line key={i} x1={RX} y1={NY + 290} x2={lerp(RX, 1610, p)} y2={lerp(NY + 250, NY + 360 + 2.5 + 22 * 1.8 + 1.5 + (i + 0.5) * 22 * 1.75, p)} stroke={C.teal} strokeWidth={2.5} /> : null)}</Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Closed for you (Rapier: the descriptor on threads)
const CW = 1300, CH = 800, CX = 580, CY = 200;
const CAM: V3 = [0, -0.1, 9], LOOK: V3 = [0, -0.2, 0], FOV = 40;
const ANCH: V3[] = [[-1.7, 2.75, 0], [0, 2.75, 0], [1.7, 2.75, 0]];
const ATT: V3[] = [[-0.62, 0.42, 0], [0, 0.42, 0], [0.62, 0.42, 0]];
const TAG = {w: 1.6, h: 0.84, d: 0.14};
const ORDER = [0, 2, 1];   // which thread each cut removes: the handle's, dump's argument's, then the stream's
const TLEN = Math.hypot(1.7 - 0.62, 2.75 - 0.42);
type Pose = {p: V3; q: [number, number, number, number]};
const bakeThreads = (frames: number, cuts: number[]) => once(`threads-${frames}-${cuts.join(',')}`, async () => {
  await R.init();
  const w = new R.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / 4;
  // the tray: a floor and two low walls
  w.createCollider(R.ColliderDesc.cuboid(1.6, 0.1, 0.6).setTranslation(0, -2.95, 0).setFriction(0.8));
  w.createCollider(R.ColliderDesc.cuboid(30, 0.1, 5).setTranslation(0, -3.3, 0));
  w.createCollider(R.ColliderDesc.cuboid(0.1, 0.35, 0.6).setTranslation(-1.6, -2.6, 0));
  w.createCollider(R.ColliderDesc.cuboid(0.1, 0.35, 0.6).setTranslation(1.6, -2.6, 0));
  const tag = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(0.25, 0.2, 0).enabledTranslations(true, true, false).enabledRotations(false, false, true).setLinearDamping(0.25).setAngularDamping(0.6));
  w.createCollider(R.ColliderDesc.cuboid(TAG.w / 2, TAG.h / 2, TAG.d / 2).setDensity(2).setRestitution(0.2).setFriction(0.7), tag);
  const joints = ANCH.map((a, i) => {
    const b = w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(...a));
    const len = Math.hypot(a[0] - ATT[i][0], a[1] - (ATT[i][1])) + 0.05;
    return w.createImpulseJoint(R.JointData.rope(len, {x: 0, y: 0, z: 0}, {x: ATT[i][0], y: ATT[i][1], z: 0}), b, tag, true);
  });
  const out: Pose[] = [];
  for (let f = 0; f < frames; f++) {
    cuts.forEach((c, k) => { if (f === c) w.removeImpulseJoint(joints[ORDER[k]], true); });
    const p = tag.translation(), q = tag.rotation();
    out.push({p: [p.x, p.y, p.z], q: [q.x, q.y, q.z, q.w]});
    for (let i = 0; i < 4; i++) w.step();
  }
  w.free();
  return out;
});
const worldOf = (pose: Pose, local: V3): V3 => {
  const v = new THREE.Vector3(...local).applyQuaternion(new THREE.Quaternion(...pose.q));
  return [pose.p[0] + v.x, pose.p[1] + v.y, pose.p[2] + v.z];
};
const Thread: React.FC<{a: V3; b: V3; c?: string}> = ({a, b, c = '#e8dcc0'}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const m = A.clone().add(B).multiplyScalar(0.5);
  return <mesh position={[m.x, m.y, m.z]} quaternion={q}><cylinderGeometry args={[0.018, 0.018, len, 8]} /><meshStandardMaterial color={c} roughness={0.7} /></mesh>;
};
const TagMesh: React.FC<{pose: Pose; tex: THREE.Texture | null}> = ({pose, tex}) => (
  <group position={pose.p} quaternion={pose.q}>
    <mesh castShadow><boxGeometry args={[TAG.w, TAG.h, TAG.d]} /><meshStandardMaterial color="#c9a24a" metalness={0.55} roughness={0.35} /></mesh>
    {tex ? <mesh position={[0, -0.06, TAG.d / 2 + 0.002]}><planeGeometry args={[TAG.w * 0.9, TAG.h * 0.62]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh> : null}
    {ATT.map((a, i) => <mesh key={i} position={[a[0], a[1] - 0.02, TAG.d / 2]}><torusGeometry args={[0.05, 0.018, 8, 16]} /><meshStandardMaterial color="#6b727c" metalness={0.8} roughness={0.3} /></mesh>)}
  </group>
);
export const S0302: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const cuts = [S.at('gone'), S.at('more'), S.at('fin')];
  const B = useBaked(() => bakeThreads(S.dur + 2, cuts), [cuts.join(',')]);
  const tex = React.useMemo(() => (fonts ? canvasTex(512, 200, (g, w, h) => { g.fillStyle = '#2a1c0b'; g.font = `700 120px ${MONO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(FD3[0], w / 2, h / 2 + 6); }) : null), [fonts]);
  const names = [<>handle</>, <>stream</>, <><span style={{fontFamily: MONO}}>dump</span>'s argument</>];
  const show = S.ease('none', 14);
  if (!B || !fonts) return null;
  const pose = B[Math.max(0, Math.min(B.length - 1, S.f))];
  const cutAt = [0, 0, 0]; ORDER.forEach((j, k) => { cutAt[j] = cuts[k]; });
  const cutP = cutAt.map(c => (S.f >= c ? smooth((S.f - c) / 10) : 0));
  const live = cutP.filter(p => p === 0).length;
  const toScreen = (pt: V3) => { const [x, y] = project(pt, CAM, LOOK, FOV, CW, CH); return [CX + x, CY + y]; };
  return (<>
    <H color={C.teal}>Closed for you</H>
    <div style={{opacity: show}}>
      <Stage x={CX} y={CY} w={CW} h={CH} p={CAM} look={LOOK} fov={FOV}>
        <hemisphereLight args={['#fff1dc', '#20242e', 1.0]} />
        <directionalLight position={[4, 8, 9]} intensity={2.4} castShadow />
        {/* the rail */}
        <mesh position={[0, 2.85, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.09, 0.09, 5.2, 20]} /><meshStandardMaterial color="#8a93a3" metalness={0.7} roughness={0.3} /></mesh>
        {ANCH.map((a, i) => <mesh key={i} position={a}><sphereGeometry args={[0.09, 16, 12]} /><meshStandardMaterial color="#5a616c" metalness={0.7} roughness={0.35} /></mesh>)}
        {/* the threads: one per live reference; a cut one draws back up to its knot */}
        {ANCH.map((a, i) => {
          const end = worldOf(pose, [ATT[i][0], ATT[i][1] + 0.03, 0]);
          if (cutP[i] === 0) return <Thread key={i} a={a} b={end} />;
          const len = TLEN * lerp(0.6, 0.18, cutP[i]);
          return <Thread key={i} a={a} b={[a[0], a[1] - len, 0]} c="#9c8f74" />;
        })}
        <TagMesh pose={pose} tex={tex} />
        {/* the tray */}
        <group position={[0, -2.95, 0]}>
          <mesh receiveShadow><boxGeometry args={[3.4, 0.2, 1.2]} /><meshStandardMaterial color="#3d4350" roughness={0.8} /></mesh>
          {[-1, 1].map(k => <mesh key={k} position={[k * 1.6, 0.35, 0]}><boxGeometry args={[0.2, 0.7, 1.2]} /><meshStandardMaterial color="#4a5160" roughness={0.8} /></mesh>)}
          <mesh position={[0, 0.3, -0.55]}><boxGeometry args={[3.4, 0.6, 0.1]} /><meshStandardMaterial color="#353b47" roughness={0.8} /></mesh>
        </group>
      </Stage>
    </div>
    {/* labels above the rail, one per thread */}
    {ANCH.map((a, i) => { const [x, y] = toScreen([a[0], a[1] + 0.3, 0]); return (
      <div key={i} style={{position: 'absolute', left: x - 120, top: y - 44, width: 240, textAlign: 'center', opacity: show * (1 - 0.65 * cutP[i]), fontFamily: FONT, fontSize: 26, fontWeight: 700, color: cutP[i] > 0 ? C.dim : C.gold, textDecoration: cutP[i] > 0.5 ? 'line-through' : undefined}}>{names[i]}</div>); })}
    {(() => { const [x, y] = toScreen([0, -3.25, 0]); return <div style={{position: 'absolute', left: x - 250, top: y + 4, width: 500, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: show}}>operating system{S.on('fin') ? <span style={{color: C.green, opacity: S.ease('fin', 12, 14)}}>: closed</span> : null}</div>; })()}
    {(() => { const [x, y] = toScreen([1.0, 0.9, 0]); return S.on('fd') ? <Illus x={x + 40} y={y - 20} t="illustration" o={S.ease('fd', 10)} /> : null; })()}
    {/* the two statements */}
    <div style={{position: 'absolute', left: 100, top: 300, width: 470, display: 'flex', flexDirection: 'column', gap: 50, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.3}}>
      {S.on('fd') ? <div style={{opacity: S.ease('fd', 12)}}><span style={{fontFamily: MONO, color: C.teal}}>handle</span> → file descriptor{S.on('number') ? <span style={{color: C.dim, opacity: S.ease('number', 12)}}> (the OS's number for an open file)</span> : null}</div> : null}
      {S.on('gone') ? <div style={{opacity: S.ease('gone', 12)}}>no references left → <span style={{color: S.on('fin') ? C.green : C.text}}>the finalizer closes it</span></div> : null}
    </div>
    {S.on('gone') ? <Lab x={100} y={760} s={28} c={live ? C.gold : C.green} wt={700}>{live} {live === 1 ? 'reference' : 'references'} left</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 process
const PC = {x: 80, y: 240, s: 24};
const ARM = {nil: 3, dash: 4, file: 8, none: 11, some: 13};
const SPOT = 1180;
export const S0303: React.FC = () => {
  const S = useS();
  const g = leanGeom(PC.x, PC.y, PC.s);
  // three arguments walk into the arms: "-" on {dash}, nope.txt on {fail}, test1.txt on {works}
  const end = S.at('works', 70);
  const hl = [
    {at: 'nil', a: 3, b: 3}, {at: 'dash', a: 4, b: 7}, {at: 'file', a: 8, b: 9}, {at: 'fail', a: 10, b: 12, c: C.red},
    {at: 'works', a: 13, b: 15, c: C.green}, {at: end, a: 3, b: 3, c: C.gold}, {at: 'match', a: 10, b: 15, c: C.violet}, {at: 'angle', a: 9, b: 9, c: C.teal},
  ];
  const cards = [
    {t: '-', w: 52, steps: [{at: S.at('dash'), line: ARM.dash}]},
    {t: 'nope.txt', w: 166, steps: [{at: S.at('fail'), line: ARM.file}, {at: S.at('fail', 26), line: ARM.none}]},
    {t: 'test1.txt', w: 182, steps: [{at: S.at('works'), line: ARM.file}, {at: S.at('works', 26), line: ARM.some}]},
  ];
  const ROWY = 250;
  let rx = 1360;
  const home = cards.map(c => { const x = rx; rx += c.w + 18; return x; });
  const chip1 = S.on('one') ? S.ease('one', 12) : 0;
  const chipOut = f0(S.f, end);
  const rowShift = (i: number) => {
    // later cards slide left as earlier ones leave
    let dx = 0;
    for (let k = 0; k < i; k++) dx += (cards[k].w + 18) * smooth((S.f - cards[k].steps[0].at) / 14);
    return dx;
  };
  const chipX = lerp(1220, SPOT, chipOut), chipY = lerp(ROWY, g.mid(ARM.nil) - 22, chipOut);
  return (<>
    <H color={C.blue}>process</H>
    <LeanCard x={PC.x} y={PC.y} w={1070} s={PC.s} lines={PROCESS} at="main" hl={hl as any} marks={[{at: 'carry', line: 1, a: 13, b: 30, c: C.green}, {at: 'names', line: 1, a: 32, b: 50, c: C.gold}]} />
    {/* the arguments of one run, for example */}
    {S.on('names') ? <>
      {cards.map((c, i) => {
        const p = S.sp('names', i * 6);
        let x = home[i] - rowShift(i), y = ROWY, o = Math.min(1, p * 1.5);
        c.steps.forEach((st, k) => {
          const e = smooth((S.f - st.at) / 18);
          if (e > 0) { const tx = SPOT, ty = g.mid(st.line) - 22; x = lerp(k === 0 ? x : x, tx, e); y = lerp(y, ty, e); }
        });
        const last = c.steps[c.steps.length - 1];
        o *= 1 - smooth((S.f - last.at - 40) / 12);
        if (o <= 0) return null;
        return <NameCard key={i} x={x} y={y} t={c.t} s={26} o={o} />;
      })}
      <Illus x={1360} y={ROWY + 60} t="arguments, for example" o={S.ease('names', 12) * (1 - S.ease('dash', 12))} />
    </> : null}
    {S.on('carry') ? <>
      <ExitChip x={chipX} y={chipY} v={0} s={26} o={S.ease('carry', 12) * (1 - chip1)} />
      {chip1 > 0 ? <ExitChip x={chipX} y={chipY} v={1} s={26} o={chip1} style={{transform: `scale(${1.3 - 0.3 * chip1})`}} /> : null}
    </> : null}
    {S.on('match') ? <Svg style={{opacity: 0.6 * S.ease('match', 14)}}>{null}</Svg> : null}
    {S.on('match') ? [ARM.dash, ARM.file, ARM.none, ARM.some].map((ln, i) => {
      const len = [PROCESS[ln - 1].length, PROCESS[ln - 1].length, PROCESS[ln - 1].length, PROCESS[ln - 1].length][i];
      return <div key={ln} style={{position: 'absolute', left: g.col(len + 1), top: g.line(ln), lineHeight: `${g.lh}px`, fontFamily: MONO, fontSize: PC.s, fontWeight: 700, color: C.violet, opacity: 0.5 * S.ease('branch', 12, i * 5)}}>do</div>;
    }) : null}
    {S.on('branch') ? <Illus x={SPOT} y={g.line(15) + 50} t="ghost do: illustration" o={S.ease('branch', 12)} /> : null}
    {S.on('angle') ? <Svg><rect x={g.col(28) - 6} y={g.line(9) + 2} width={g.col(38) - g.col(28) + 12} height={g.lh - 4} rx={10} fill="none" stroke={C.teal} strokeWidth={3} opacity={S.ease('angle', 12)} /></Svg> : null}
    <Info x={PC.x} y={830} w={760} s={24} title="#print System.FilePath" lines={[FILEPATH_FIELD[0]]} at="field" />
    {S.on('field') ? <Illus x={PC.x + 780} y={846} t="output trimmed" o={S.ease('field', 12)} /> : null}
    {S.on('field') ? <Lab x={PC.x + 780} y={890} s={26} c={C.dim} o={S.ease('field', 12, 8)} wt={600}>one field, a string: <span style={{fontFamily: MONO}}>⟨filename⟩</span> builds a <span style={{fontFamily: MONO, color: C.teal}}>System.FilePath</span></Lab> : null}
  </>);
};
const f0 = (f: number, at: number) => smooth((f - at) / 20);

// ------------------------------------------------------------------ S0304 Not partial
export const S0304: React.FC = () => {
  const S = useS();
  const names = ['-', 'nope.txt', 'test1.txt', 'test2.txt'];
  const n = S.on('tail') ? Math.max(0, 4 - Math.floor((S.f - S.at('tail')) / 16 + 1)) : 4;
  const shown = S.on('tail') ? n : 4;
  const tick = S.on('structural');
  const right = S.on('see') ? S.ease('see', 14) : 0;
  return (<>
    <H color={C.green}>Not partial</H>
    <LeanCard x={100} y={250} w={760} s={30} title="process: its two recursive calls" lines={[PROCESS[11].trim(), PROCESS[14].trim()]} at="not"
      marks={[{at: 'tail', line: 1, a: 10, b: 14, c: C.green}, {at: 'tail', line: 2, a: 17, b: 21, c: C.green}]} />
    {/* the list loses its first name at each call */}
    {S.on('not') ? <div style={{position: 'absolute', left: 100, top: 470, opacity: S.ease('not', 12, 8)}}>
      {[4, 3, 2, 1, 0].map((k, row) => {
        const vis = S.on('tail') ? interpolate(S.f, [S.at('tail', row * 16), S.at('tail', row * 16 + 8)], [0, 1], CL) : row === 0 ? 1 : 0;
        if (vis <= 0) return null;
        const lst = names.slice(4 - k);
        return <div key={row} style={{position: 'absolute', left: 0, top: row * 82, display: 'flex', alignItems: 'center', gap: 12, opacity: vis, whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: MONO, fontSize: 26, color: C.blue, width: 140}}>call {row + 1}</span>
          {k === 0 ? <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold}}>[]</span>
            : lst.map((t, j) => <span key={j} style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold, border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 8, padding: '2px 10px', background: '#1d1a14'}}>{t}</span>)}
          {k === 0 && tick ? <span style={{fontFamily: FONT, fontSize: 44, fontWeight: 900, color: C.green, marginLeft: 12, transform: `scale(${S.sp('structural')})`, display: 'inline-block'}}>✓</span> : null}
        </div>;
      })}
    </div> : null}
    {void shown}
    {S.on('finite') ? <Lab x={100} y={890} s={28} c={C.text} o={S.ease('finite', 12)} wt={600}>every Lean list is finite: each call gets a shorter one</Lab> : null}
    {S.on('structural') ? <Lab x={620} y={810} s={28} c={C.green} o={S.ease('structural', 12)} wt={700}>structural recursion</Lab> : null}
    {/* dump: the same stream every time */}
    {right > 0 ? <div style={{position: 'absolute', left: 1080, top: 250, opacity: right}}>
      <LeanCard x={0} y={0} w={680} s={30} title="dump: its recursive call" lines={['dump stream']} marks={[{at: 'see', line: 1, a: 5, b: 11, c: C.slate}]} />
      {[0, 1, 2, 3].map(row => <div key={row} style={{position: 'absolute', left: 0, top: 220 + row * 82, display: 'flex', alignItems: 'center', gap: 12, opacity: interpolate(S.f, [S.at('see', row * 6), S.at('see', row * 6 + 8)], [0, 1], CL), whiteSpace: 'nowrap'}}>
        <span style={{fontFamily: MONO, fontSize: 26, color: C.blue, width: 140}}>call {row + 1}</span>
        <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.slate, border: `2px solid ${rgba(C.slate, 0.6)}`, borderRadius: 8, padding: '2px 10px'}}>stream</span>
      </div>)}
      <div style={{position: 'absolute', left: 0, top: 560, width: 700, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: S.ease('see', 12, 24)}}>… the same stream, no end in sight: no tick</div>
    </div> : null}
  </>);
};
