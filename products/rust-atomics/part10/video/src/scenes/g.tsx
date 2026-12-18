// S7 close: evening at the lido (three.js, with linearGradientTint), and the two clocks again.
import React, {useMemo} from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, L, CAP, MEAS, PaceClock, NumCard, Sky, mix, cl01, sm} from '../world';
import {Fx, Note} from '../series';
import {Stage3D, project, drawTexture, useFontsReady, THREE, V3} from '../lib3d';
import {NOTCH_A, Tally, DeepEnd} from './a';
import {dialTex, cardTex} from './f';
import * as code from '../code';

// ------------------------------------------------------------------ S0701 evening at the lido (three.js, with linearGradientTint)
const P7: V3 = [3.9, 15.5, 12.5], L7: V3 = [3.9, 0, -0.6], FOV7 = 40;
const PW = 12, PD = 6;
const IDEAS = [
  {name: 'semaphore', line: 'a counter that blocks', at: 'a1'},
  {name: 'read, copy, update', line: 'a pointer swapped whole', at: 'a2'},
  {name: 'lock-free linked list', line: 'a list that grows at the front', at: 'a3'},
  {name: 'queue-based lock', line: 'a lock that queues its own waiters', at: 'a4'},
  {name: 'parking lot', line: 'one table of parked threads', at: 'a5'},
  {name: 'sequence lock', line: "a counter that's odd while you write", at: 'a6'},
];
const PIECES = ['atomics', 'compare-and-exchange', 'memory orderings', 'sleep and wake'];
const waterTex = () => drawTexture(512, 64, g => { const gr = g.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, L.shallow); gr.addColorStop(1, L.deep); g.fillStyle = gr; g.fillRect(0, 0, 512, 64); });
const planTexS = () => drawTexture(256, 180, g => { g.fillStyle = L.card; g.fillRect(0, 0, 256, 180); g.fillStyle = '#2f8fa3'; [0, 1, 2].forEach(i => g.fillRect(24, 30 + i * 46, 120 + i * 30, 26)); g.strokeStyle = '#8b8477'; g.lineWidth = 6; g.strokeRect(3, 3, 250, 174); });
const Glow: React.FC<{p: V3; h: number; r?: number}> = ({p, h, r = 1.4}) => h <= 0.01 ? null : <>
  <pointLight position={[p[0], p[1] + 2.2, p[2] + 0.6]} intensity={h * 26} distance={6} decay={2} color="#ffcf8a" />
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[p[0], 0.03, p[2]]}><circleGeometry args={[r, 40]} /><meshBasicMaterial color="#ffcf8a" transparent opacity={0.35 * h} depthWrite={false} /></mesh>
</>;
const M: React.FC<{c: string; r?: number; m?: number; map?: THREE.Texture}> = ({c, r = 0.6, m = 0, map}) => <meshStandardMaterial color={c} roughness={r} metalness={m} map={map} />;

export const S0701: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const tex = useMemo(() => ready ? {water: waterTex(), dial: dialTex(), card: cardTex(8), plan: planTexS()} : null, [ready]);
  const slide = useMemo(() => new THREE.CatmullRomCurve3([new THREE.Vector3(-7.8, 2.6, -2.2), new THREE.Vector3(-7.0, 2.0, -0.8), new THREE.Vector3(-6.0, 1.1, -1.6), new THREE.Vector3(-5.2, 0.25, -1.0)]), []);
  if (!ready || !tex) return null;
  const at = IDEAS.map(d => S.at(d.at));
  const pc = S.at('pieces');
  const hi = (i: number) => {
    const next = i + 1 < at.length ? at[i + 1] : pc;
    return cl01((S.f - at[i]) / 12) * (1 - 0.7 * cl01((S.f - next) / 20)) + 0.25 * cl01((S.f - pc) / 20);
  };
  const front = mix(-0.15, 1.5, sm(cl01((S.f - at[0] + 20) / (pc + 30 - at[0] + 20))));
  const corners: {p: V3; a: 'start' | 'end'; dy: number}[] = [{p: [-5.8, 0, -2.8], a: 'start', dy: 24}, {p: [5.8, 0, -2.8], a: 'end', dy: 24}, {p: [-5.8, 0, 2.8], a: 'start', dy: -10}, {p: [5.8, 0, 2.8], a: 'end', dy: -10}];
  return <>
    <Sky glow={[35, 40]} />
    <Fx w={1920} h={1080} effects={[linearGradientTint({start: [front - 0.45, 0.5], end: [front, 0.5], startColor: 'rgba(255,160,80,1)', endColor: 'rgba(255,160,80,0)', amount: 0.2})]}>
      <Stage3D p={P7} look={L7} fov={FOV7}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow><planeGeometry args={[60, 40]} /><M c="#4a463f" r={0.95} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow><planeGeometry args={[PW, PD]} /><meshStandardMaterial map={tex.water} roughness={0.15} metalness={0.1} /></mesh>
        {[[0, -PD / 2 - 0.2, PW + 0.8, 0.4], [0, PD / 2 + 0.2, PW + 0.8, 0.4], [-PW / 2 - 0.2, 0, 0.4, PD], [PW / 2 + 0.2, 0, 0.4, PD]].map(([x, z, w, d], i) => <mesh key={i} position={[x, 0.06, z]} receiveShadow castShadow><boxGeometry args={[w, 0.12, d]} /><M c="#e6e0d2" r={0.7} /></mesh>)}
        {/* 1. the basket at the gate, and the water slide */}
        <group position={[-5.2, 0, 4.7]}>
          <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.45, 0.38, 0.6, 24, 1, true]} /><meshStandardMaterial color="#9aa7ad" side={THREE.DoubleSide} /></mesh>
          {['#5ec4b6', '#ffbf5e', '#b39dff'].map((c, i) => <mesh key={i} position={[(i - 1) * 0.18, 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[0.14, 0.05, 10, 24]} /><M c={c} /></mesh>)}
          {[-0.9, 0.9].map(x => <mesh key={x} position={[x - 0.6, 0.9, 1.1]} castShadow><boxGeometry args={[0.35, 1.8, 0.35]} /><M c="#8a4b3a" /></mesh>)}
        </group>
        <Glow p={[-5.2, 0, 4.7]} h={hi(0)} r={1.2} />
        <mesh position={[-7.8, 1.3, -2.2]} castShadow><boxGeometry args={[0.8, 2.6, 0.8]} /><M c="#8e897d" /></mesh>
        <mesh castShadow><tubeGeometry args={[slide, 48, 0.26, 12, false]} /><M c="#ffbf5e" r={0.35} /></mesh>
        <Glow p={[-7.2, 0, -1.8]} h={hi(0)} r={1.5} />
        {/* 2. the lane-plan board on its stand */}
        <group position={[-3.5, 0, -4.4]}>
          {[-0.55, 0.55].map(x => <mesh key={x} position={[x, 0.6, 0]} castShadow><boxGeometry args={[0.08, 1.2, 0.08]} /><M c={L.iron} /></mesh>)}
          <mesh position={[0, 1.25, 0.05]} rotation={[-0.35, 0, 0]} castShadow><planeGeometry args={[1.4, 1]} /><meshStandardMaterial map={tex.plan} roughness={0.6} side={THREE.DoubleSide} /></mesh>
        </group>
        <Glow p={[-3.5, 0, -4.4]} h={hi(1)} />
        {/* 3. the chain of rubber rings in the shallow end */}
        {[0, 1, 2, 3].map(i => <mesh key={i} position={[-4.6 + i * 0.75, 0.08, 1.3 + (i % 2) * 0.12]} rotation={[-Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.28, 0.1, 12, 28]} /><M c={i === 3 ? '#ffbf5e' : L.coral} r={0.4} /></mesh>)}
        <Glow p={[-3.5, 0, 1.3]} h={hi(2)} />
        {/* 4. the high board */}
        <group position={[5.0, 0, -4.4]}>
          <mesh position={[0, 1.5, 0]} castShadow><boxGeometry args={[0.8, 3, 0.8]} /><M c="#8e897d" /></mesh>
          <mesh position={[0, 3.05, 1.0]} castShadow><boxGeometry args={[0.6, 0.1, 2.4]} /><M c="#e9e3d6" /></mesh>
          {[-0.25, 0.25].map(x => <mesh key={x} position={[x + 0.7, 1.5, -0.3]} castShadow><boxGeometry args={[0.05, 3, 0.05]} /><M c="#c9d2d6" m={0.6} /></mesh>)}
        </group>
        <Glow p={[5.0, 0, -3.6]} h={hi(3)} />
        {/* 5. the lockers and the waiting terrace */}
        <group position={[1.2, 0, -5.2]}>
          {Array.from({length: 6}, (_, i) => <mesh key={i} position={[-1.25 + i * 0.5, 0.65, 0]} castShadow><boxGeometry args={[0.46, 1.3, 0.4]} /><M c="#3f5560" /></mesh>)}
          {[0, 1].map(i => <mesh key={'b' + i} position={[-0.6 + i * 1.4, 0.22, 1.2]} castShadow><boxGeometry args={[1.1, 0.12, 0.35]} /><M c="#a07a4e" /></mesh>)}
        </group>
        <Glow p={[1.2, 0, -4.8]} h={hi(4)} r={1.7} />
        {/* 6. the pace clock and its number card */}
        <group position={[6.9, 0, 4.4]}>
          <mesh position={[0, 0.8, 0]} castShadow><boxGeometry args={[0.14, 1.6, 0.14]} /><M c={L.iron} /></mesh>
          <group position={[0, 2.2, 0.1]} rotation={[-0.75, 0, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.04]} castShadow><cylinderGeometry args={[0.76, 0.76, 0.08, 40]} /><M c={L.iron} /></mesh>
            <mesh position={[0, 0, 0.005]}><circleGeometry args={[0.7, 48]} /><meshStandardMaterial map={tex.dial} /></mesh>
            <mesh position={[-1.05, -0.1, 0]}><planeGeometry args={[0.4, 0.52]} /><meshStandardMaterial map={tex.card} /></mesh>
          </group>
        </group>
        <Glow p={[6.6, 0, 4.5]} h={hi(5)} />
      </Stage3D>
      {corners.map((c, i) => {
        const [x, y] = project(c.p, P7, L7, FOV7);
        const o = S.lin('pieces', 12, i * 8);
        return o > 0 ? <div key={i} style={{position: 'absolute', left: c.a === 'start' ? x : x - 400, top: y + c.dy - 20, width: 400, textAlign: c.a === 'start' ? 'left' : 'right', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: '#ffe2b0', opacity: o, textShadow: '0 2px 8px rgba(0,0,0,0.7)'}}>{PIECES[i]}</div> : null;
      })}
    </Fx>
    <div style={{position: 'absolute', left: 1290, top: 120, width: 610, height: 590, borderRadius: 20, background: 'rgba(16,20,26,0.84)', border: `2px solid ${C.line}`, opacity: S.lin('a1', 12, -10)}} />
    {IDEAS.map((d, i) => {
      const o = S.lin(d.at, 12);
      if (o <= 0) return null;
      const lit = hi(i);
      return <div key={i} style={{position: 'absolute', left: 1320, top: 136 + i * 84, width: 560, opacity: o}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: lit > 0.6 ? C.gold : C.dim}}>{d.name}</div>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>{d.line}</div>
      </div>;
    })}
    <Lbl x={1320} y={650} w={560} s={30} wt={800} c="#ffe2b0" o={S.lin('pieces', 12)}>the same few pieces, every time</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0702 the clock, again (callback to S0001)
export const S0702: React.FC = () => {
  const S = useS();
  const k = Math.floor(Math.max(0, S.f - 10) / 34), into = Math.max(0, S.f - 10) - k * 34;
  const n = 2 + 2 * k, flip = cl01(into / 10);
  const close = S.lin('build', 14);
  return <>
    <Sky glow={[50, 30]} />
    <Sv>
      <PaceClock id="s702a" x={440} y={540} r={220} hand={S.f * 3} notches={NOTCH_A} />
      <Tally x={440} y={800} n={code.BACKWARDS_RUNS[9]} label="went backwards" c="#c4482f" />
      <PaceClock id="s702b" x={1290} y={540} r={200} hand={S.f * 3} />
      <NumCard x={1548} y={392} n={n} prev={k > 0 ? n - 2 : undefined} flip={flip} w={120} />
      <Tally x={1290} y={800} n={0} label="went backwards" />
      <Tx x={1608} y={630} s={26} w={700} c={C.dim}>counter</Tx>
      <DeepEnd id="s702" t={S.f} caps={1} />
    </Sv>
    <div style={{opacity: 1 - close}}>
      <Lbl x={760} y={150} w={1080} s={30} wt={700} o={S.lin('clock', 12)}>fields read directly: backwards <span style={{color: L.coral}}>1,740 to 2,819</span> times per run</Lbl>
      <Lbl x={760} y={196} w={1080} s={30} wt={700} o={S.lin('never', 12)}>with the counter: <span style={{color: C.green}}>0</span>, in 20 runs</Lbl>
      <Note x={760} y={246} w={1080} at="never" d={6}>{MEAS}</Note>
    </div>
    {close > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: 130, textAlign: 'center', opacity: close}}>
      <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text, lineHeight: 1}}>Yours to Build</div>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, marginTop: 10, opacity: S.lin('explain', 14)}}>build them, measure them, explain them to someone else</div>
    </div> : null}
  </>;
};
