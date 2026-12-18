// S0 cold open: the clock that ran backwards; the six lanes.
import React, {useMemo} from 'react';
import {random} from 'remotion';
import {lines} from '@remotion/effects/lines';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, L, CAP, MEAS, LidoDefs, Water, Coping, CapSwim, PaceClock, NumCard, Ex, Sky, mix, cl01, fmt, sm} from '../world';
import {Fx, Note} from '../series';
import {RustCard} from '../rustkit';
import {Stage3D, project, drawTexture, useFontsReady, THREE, V3} from '../lib3d';
import * as code from '../code';

// ------------------------------------------------------------------ the two pace clocks (S0001, recalled in S0702)
const NOTCH_N = 64;
export const NOTCH_A = Array.from({length: NOTCH_N}, (_, i) => random('notch' + i) * 360);
const TALLY = code.BACKWARDS_RUNS[9]; // 2,327: one run's count (the tenth of the twenty, sorted)
/** How many notches are cut by frame f, when they come between n0 and n1, faster and faster. */
export const notchCount = (f: number, n0: number, n1: number) => { const u = cl01((f - n0) / (n1 - n0)); return {n: Math.floor(NOTCH_N * u * u + 1e-6), u}; };
/** The first clock's sweep hand: one turn every four seconds from f0, flicking back a step at every new notch. */
export const handA = (f: number, f0: number, n0: number, n1: number) => {
  let a = Math.max(0, f - f0) * 3;
  const {n} = notchCount(f, n0, n1);
  for (let i = Math.max(0, n - 4); i < n; i++) { const ti = n0 + (n1 - n0) * Math.sqrt((i + 1) / NOTCH_N); const dt = f - ti; if (dt >= 0 && dt < 7) a -= 16 * (1 - dt / 7); }
  return a;
};
/** A tally sign hung on a clock's post. */
export const Tally: React.FC<{x: number; y: number; n: number; label: string; c?: string; o?: number}> = ({x, y, n, label, c = L.ink, o = 1}) => (
  <g opacity={o}>
    <rect x={x - 190} y={y + 5} width={380} height={74} rx={10} fill="rgba(0,0,0,0.35)" />
    <rect x={x - 190} y={y} width={380} height={74} rx={10} fill={L.card} stroke="#bdb6a8" strokeWidth={3} />
    <text x={x - 170} y={y + 48} fontFamily={FONT} fontWeight={700} fontSize={26} fill="#5b564c">{label}</text>
    <text x={x + 170} y={y + 52} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={38} fill={c}>{fmt(n)}</text>
  </g>
);
/** The deep end: water, coping, three swimmers' caps looking up. */
export const DeepEnd: React.FC<{id: string; t: number; o?: number; caps?: number; xs?: number[]}> = ({id, t, o = 1, caps = 1, xs = [250, 440, 630]}) => <g opacity={o}>
  <Coping x={0} y={866} w={1920} h={26} />
  <Water id={id} x={0} y={892} w={1920} h={128} t={t} />
  {[CAP.A, CAP.B, CAP.other].map((c, i) => <CapSwim key={i} x={xs[i]} y={930} c={c} t={t + i * 20} o={cl01(caps * 3 - i)} />)}
</g>;

export const S0001: React.FC = () => {
  const S = useS();
  const f0 = S.at('clock'), n0 = S.at('backwards', -30), n1 = S.at('counter', 30);
  const {n, u} = notchCount(S.f, n0, n1);
  const bIn = S.sp('counter', 4);
  const cardsOut = S.on('counter');
  return <>
    <Sky glow={[25, 40]} />
    <Sv>
      <LidoDefs id="s1" />
      <PaceClock id="s1a" x={440} y={500} r={240} hand={handA(S.f, f0, n0, n1)} notches={NOTCH_A.slice(0, n)} />
      <Tally x={440} y={790} n={Math.round(TALLY * u * u)} label="went backwards" c={n > 0 ? '#c4482f' : L.ink} />
      {bIn > 0.001 ? <g transform={`translate(${(1 - bIn) * 700},0)`} opacity={cl01(bIn * 1.5)}>
        <PaceClock id="s1b" x={1290} y={540} r={200} hand={Math.max(0, S.f - S.at('counter')) * 3} />
        <NumCard x={1548} y={392} n={8} w={120} />
        <Tally x={1290} y={790} n={0} label="went backwards" />
        <Tx x={1608} y={630} s={26} w={700} c={C.dim}>counter</Tx>
      </g> : null}
      <DeepEnd id="s1" t={S.f} caps={S.lin('three', 30)} />
    </Sv>
    <Lbl x={140} y={150} s={30} wt={700} c={C.dim} o={S.lin('clock', 12) * (1 - S.lin('counter', 10))}>one writer, three readers</Lbl>
    <RustCard code={code.SEQ_WRITE_CALL} x={850} y={140} s={26} title="writer" at="clock" d={8} out="counter" border={C.text} />
    <Ex x={850 + 977 - 170} y={146} at="clock" d={14} out="counter" />
    <RustCard code={code.SEQ_READER_TRIM} x={850} y={300} s={26} title="three readers" at="three" out="counter" border={C.blue} />
    <Ex x={850 + 712 - 300} y={306} at="three" d={6} out="counter" t="example, trimmed" />
    <Lbl x={850} y={548} w={980} s={32} wt={700} c={C.green} o={S.lin('undefined', 12) * (cardsOut ? 1 - S.lin('counter', 8) : 1)}>every load atomic: nothing undefined</Lbl>
    <Lbl x={850} y={600} w={980} s={32} wt={700} c={L.coral} o={S.lin('backwards', 12) * (cardsOut ? 1 - S.lin('counter', 8) : 1)}>yet the clock goes backwards</Lbl>
    {cardsOut ? <>
      <Lbl x={760} y={150} w={1080} s={30} wt={700} o={S.lin('counter', 12, 10)}>fields read directly: backwards <span style={{color: L.coral}}>1,740 to 2,819</span> times per run</Lbl>
      <Lbl x={760} y={196} w={1080} s={30} wt={700} o={S.lin('never', 12)}>with the counter: <span style={{color: C.green}}>0</span>, in 20 runs</Lbl>
      <Note x={760} y={246} w={1080} at="never" d={6}>{MEAS}; notch positions are illustration, the counts are measured</Note>
    </> : null}
  </>;
};

// ------------------------------------------------------------------ S0002 six lanes (three.js, with lines)
const POOL = {L: 16, W: 7, D: 1.6};
const LANES = ['semaphore', 'read-copy-update', 'linked list', 'queue lock', 'parking lot', 'sequence lock'];
const P2: V3 = [0, 14.2, 8.6], LK2: V3 = [0, 0, -0.9], FOV2 = 38;
const laneZ = (i: number) => -POOL.W / 2 + (i + 0.5) * (POOL.W / 6);
const X0 = -POOL.L / 2 + 3.7, X1 = POOL.L / 2 - 1.6;
const tileTex = (rep: [number, number]) => {
  const t = drawTexture(256, 256, g => { g.fillStyle = '#eef3f4'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#b5c3c7'; g.lineWidth = 6; g.strokeRect(0, 0, 256, 256); g.fillStyle = 'rgba(0,0,0,0.03)'; g.fillRect(8, 8, 120, 120); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); return t;
};
const Pool3D: React.FC = () => {
  const floor = useMemo(() => tileTex([POOL.L * 2, POOL.W * 2]), []);
  const wallL = useMemo(() => tileTex([POOL.L * 2, POOL.D * 2]), []);
  const wallS = useMemo(() => tileTex([POOL.W * 2, POOL.D * 2]), []);
  const {L: PL, W: PW, D} = POOL;
  const deck = '#34312c';
  return <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[PL, PW]} /><meshStandardMaterial map={floor} roughness={0.8} /></mesh>
    <mesh position={[0, D / 2, -PW / 2]} receiveShadow><planeGeometry args={[PL, D]} /><meshStandardMaterial map={wallL} roughness={0.8} /></mesh>
    <mesh position={[0, D / 2, PW / 2]} rotation={[0, Math.PI, 0]} receiveShadow><planeGeometry args={[PL, D]} /><meshStandardMaterial map={wallL} roughness={0.8} /></mesh>
    <mesh position={[-PL / 2, D / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow><planeGeometry args={[PW, D]} /><meshStandardMaterial map={wallS} roughness={0.8} /></mesh>
    <mesh position={[PL / 2, D / 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow><planeGeometry args={[PW, D]} /><meshStandardMaterial map={wallS} roughness={0.8} /></mesh>
    {/* coping and deck */}
    {[[0, -PW / 2 - 0.25, PL + 1, 0.5], [0, PW / 2 + 0.25, PL + 1, 0.5]].map(([x, z, w, d], i) => <mesh key={i} position={[x, D + 0.06, z]} castShadow receiveShadow><boxGeometry args={[w, 0.12, d]} /><meshStandardMaterial color="#e6e0d2" roughness={0.7} /></mesh>)}
    {[[-PL / 2 - 0.25, 0, 0.5, PW], [PL / 2 + 0.25, 0, 0.5, PW]].map(([x, z, w, d], i) => <mesh key={'s' + i} position={[x, D + 0.06, z]} castShadow receiveShadow><boxGeometry args={[w, 0.12, d]} /><meshStandardMaterial color="#e6e0d2" roughness={0.7} /></mesh>)}
    {[[0, -PW / 2 - 4, PL + 12, 7], [0, PW / 2 + 4, PL + 12, 7], [-PL / 2 - 3.5, 0, 6, PW + 1], [PL / 2 + 3.5, 0, 6, PW + 1]].map(([x, z, w, d], i) => <mesh key={'d' + i} position={[x, D - 0.01, z]} receiveShadow><boxGeometry args={[w, 0.02, d]} /><meshStandardMaterial color={deck} roughness={0.95} /></mesh>)}
    {/* a ladder at the deep end */}
    {[-0.35, 0.35].map(dz => <mesh key={dz} position={[PL / 2 - 0.15, D * 0.75, PW / 2 - 1.2 + dz]} castShadow><cylinderGeometry args={[0.05, 0.05, D * 1.4, 10]} /><meshStandardMaterial color="#cfd6da" metalness={0.8} roughness={0.25} /></mesh>)}
  </group>;
};
export const S0002: React.FC = () => {
  const S = useS();
  const t0 = S.at('six', -6), per = 16, dur = 26;
  const prog = LANES.map((_, i) => sm((S.f - t0 - i * per) / dur));
  const pr = (pt: V3) => project(pt, P2, LK2, FOV2);
  // each lane line: a strip 0.26 wide along the lane, with a T at the deep end, revealed from the shallow end
  const polys = LANES.map((_, i) => {
    const z = laneZ(i), p = prog[i];
    if (p <= 0) return null;
    const xe = mix(X0, X1, p), hw = 0.13;
    const strip = [[X0, z - hw], [xe, z - hw], [xe, z + hw], [X0, z + hw]].map(([x, zz]) => pr([x, 0.002, zz]));
    const tee = p >= 1 ? [[X1 - 0.13, z - 0.55], [X1 + 0.13, z - 0.55], [X1 + 0.13, z + 0.55], [X1 - 0.13, z + 0.55]].map(([x, zz]) => pr([x, 0.002, zz])) : null;
    return {strip, tee};
  });
  return <>
    <Sky glow={[50, 20]} />
    <Stage3D p={P2} look={LK2} fov={FOV2}>
      <Pool3D />
    </Stage3D>
    <Fx w={1920} h={1080} effects={[lines({colors: ['#1d3a56', '#2a5478'], direction: 'horizontal', thickness: 3, gap: 0, maskToSourceAlpha: true})]}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {polys.map((q, i) => q ? <g key={i}>
          <polygon points={q.strip.map(p => p.join(',')).join(' ')} fill="#000" />
          {q.tee ? <polygon points={q.tee.map(p => p.join(',')).join(' ')} fill="#000" /> : null}
        </g> : null)}
      </svg>
    </Fx>
    {LANES.map((name, i) => {
      const [x, y] = pr([-POOL.L / 2 + 0.35, 0, laneZ(i)]);
      return <div key={i} style={{position: 'absolute', left: x, top: y - 17, fontFamily: FONT, fontSize: 27, fontWeight: 800, color: '#1d3a56', opacity: cl01((prog[i] - 0.05) * 4), whiteSpace: 'nowrap'}}>{name}</div>;
    })}
    <div style={{position: 'absolute', left: 0, width: 1920, top: 112, textAlign: 'center', opacity: S.lin(0, 14), color: C.text}}>
      <div style={{display: 'inline-block', padding: '10px 36px 14px', borderRadius: 18, background: 'rgba(22,24,29,0.86)'}}>
        <div style={{fontFamily: FONT, fontSize: 76, fontWeight: 800, lineHeight: 1}}>Yours to Build</div>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, marginTop: 6, opacity: S.lin(0, 14, 10)}}>six ideas made from atomics and locks</div>
      </div>
    </div>
  </>;
};
