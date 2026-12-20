// A search, part two: Many's bind as blobs that pinch apart and merge (three.js marching cubes); the first law, worked, with shine.
import React, {useLayoutEffect, useMemo} from 'react';
import * as THREE from 'three';
import {MarchingCubes} from 'three/examples/jsm/objects/MarchingCubes.js';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, paintLean} from '../lean';
import {Fx, Illus, Lab, Tick} from '../motifs';
import {Stage, project, V3} from '../gallery';
import {Tx, lerp, smooth, cl01, mix} from '../world';
import {M_BIND, MANY_LAW, MANY_LAWS_REST, M_INST} from '../code';

// ------------------------------------------------------------------ S0304 Bind for a search
const CV = {x: 860, y: 196, w: 980, h: 800};
const CAM: V3 = [-3.6, 1.6, 8.8], LOOK: V3 = [0.5, 0, 0], FOV = 40, SC = 3.6;
const ROWS = [0.74, 0.5, 0.26]; // field y of the three runs (top to bottom: 1, 2, 3)
type Ball = {p: V3; s: number; run: number; out: boolean};
/** Every ball's field position at frame f (relative cue frames passed in). Computed by formula: no physics. */
const blobState = (f: number, run: number, pool: number): Ball[] => {
  const a = smooth((f - run) / 36), b = smooth((f - run - 36) / 44), m = smooth((f - pool) / 44);
  const out: Ball[] = [];
  ROWS.forEach((ry, k) => {
    const y0 = 0.5 + (k - 1) * -0.055;
    const x = lerp(0.19, 0.36, a) + lerp(0, 0.28, b), y = lerp(y0, ry, a);
    if (b <= 0) { out.push({p: [x, y, 0.5], s: 0.62, run: k, out: false}); return; }
    // through the gate: one answer becomes two
    [-1, 1].forEach((sg, j) => {
      const yy = y + sg * 0.05 * b;
      const order = k * 2 + j; // 1's two answers first, then 2's, then 3's
      const tx = 0.8, ty = 0.68 - order * 0.072;
      out.push({p: [lerp(x, tx, m), lerp(yy, ty, m), 0.5], s: lerp(0.62, 0.5, b), run: k, out: true});
    });
  });
  return out;
};
const toWorld = (p: V3): V3 => [(p[0] * 2 - 1) * SC, (p[1] * 2 - 1) * SC, (p[2] * 2 - 1) * SC];
const Blobs: React.FC<{balls: Ball[]}> = ({balls}) => {
  const mc = useMemo(() => {
    const m = new MarchingCubes(48, new THREE.MeshStandardMaterial({color: '#ffc861', roughness: 0.25, metalness: 0.05, transparent: true, opacity: 0.68, depthWrite: false, emissive: '#a86a10', emissiveIntensity: 0.55}), false, false, 80000);
    m.isolation = 80;
    return m;
  }, []);
  useLayoutEffect(() => {
    mc.reset();
    for (const b of balls) mc.addBall(b.p[0], b.p[1], b.p[2], b.s, 12);
    mc.update();
  });
  return <primitive object={mc} scale={[SC, SC, SC]} />;
};
const GATE_X = 0.5;
const Gate: React.FC<{y: number; lit: number; o: number}> = ({y, lit, o}) => {
  const w = toWorld([GATE_X, y, 0.5]);
  const mat = <meshStandardMaterial color={C.blue} emissive={C.blue} emissiveIntensity={0.25 + 0.9 * lit} roughness={0.4} transparent opacity={o} toneMapped={false} />;
  return (
    <group position={w} rotation={[0, Math.PI / 2, 0]}>
      <mesh><torusGeometry args={[0.62, 0.075, 18, 64]} />{mat}</mesh>
    </group>
  );
};
export const S0304: React.FC = () => {
  const S = useS();
  const run = S.at('run'), pool = S.at('pool');
  const balls = blobState(S.f, run, pool);
  const gates = S.on('run', 20) ? S.ease('run', 16, 20) : 0;
  const three = (k: number) => S.on('three', k * 10) ? interpolate(S.f, [S.at('three', k * 10), S.at('three', k * 10 + 6), S.at('three', k * 10 + 26)], [0, 1, 0.35], CL) : 0;
  const lab = (p: V3) => project(toWorld(p), CAM, LOOK, FOV, CV.w, CV.h);
  const enter = S.ease('bind', 20);
  const merged = S.on('pool', 44);
  return (<>
    <H color={C.gold}>Bind for a search</H>
    <LeanCard x={80} y={260} s={26} w={760} lines={M_BIND.split('\n')} at="bind" hl={[{at: 'bind', a: 4, b: 5, c: C.gold, until: 'run'}, {at: 'union', a: 5, b: 5, c: C.blue}]} />
    <div style={{position: 'absolute', left: CV.x, top: CV.y, width: CV.w, height: CV.h, opacity: enter}}>
      <Stage x={0} y={0} w={CV.w} h={CV.h} p={CAM} look={LOOK} fov={FOV} shadows={false}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[-4, 6, 8]} intensity={2.2} />
        <pointLight position={[4, -2, 6]} intensity={30} color="#9cc8ff" />
        <Blobs balls={balls} />
        {balls.map((b, i) => (
          <mesh key={i} position={toWorld(b.p)} renderOrder={2}>
            <sphereGeometry args={[0.11, 20, 20]} />
            <meshBasicMaterial color={b.out ? '#fff6e0' : '#ffffff'} toneMapped={false} depthTest={false} />
          </mesh>
        ))}
        {ROWS.map((y, k) => <Gate key={k} y={y} lit={three(k)} o={gates} />)}
      </Stage>
      {/* labels, beside the objects (projected), never on them */}
      {!S.on('run', 10) ? ROWS.map((_, k) => { const b = balls[k]; const [x, y] = lab(b.p); return <Lab key={k} x={x - 70} y={y - 20} s={30} c={C.gold} mono o={enter * (1 - S.ease('run', 8))}>{k + 1}</Lab>; }) : null}
      {gates > 0 ? ROWS.map((y, k) => { const [gx, gy] = lab([GATE_X, y, 0.5]); return <Lab key={'g' + k} x={gx + 26} y={gy - 74} s={30} c={C.blue} mono o={gates}>f</Lab>; }) : null}
      {S.on('three') ? ROWS.map((y, k) => { const [gx, gy] = lab([GATE_X, y, 0.5]); return <Lab key={'r' + k} x={gx - 190} y={gy + 40} s={24} c={C.blue} o={S.ease('three', 10, k * 10)}>{['run 1', 'run 2', 'run 3'][k]}</Lab>; }) : null}
      {merged && S.on('each') ? (() => { const [x, y] = lab([0.8, 0.5, 0.5]); return <Lab x={x + 110} y={y - 40} s={26} c={C.dim} wt={600} o={S.ease('each', 12)}>two answers<br />from each run</Lab>; })() : null}
      {S.on('union') ? (() => { const [x, y] = lab([0.8, 0.2, 0.5]); return <Lab x={x - 110} y={y + 10} s={28} c={C.blue} o={S.ease('union', 12)}>their union</Lab>; })() : null}
    </div>
    <Illus x={CV.x + CV.w - 200} y={CV.y + CV.h - 10} t="illustration" o={enter} />
  </>);
};

// ------------------------------------------------------------------ S0305 It keeps the contract
const EQ = {x: 150, y: 250, s: 36};
const ST = {x: 110, y: 380, s: 30};
export const S0305: React.FC = () => {
  const S = useS();
  const steps = MANY_LAW.split('\n');
  const cues = ['law', 'unfold', 'bindg', 'none'];
  // the gold-lit part of each step, the part the next step rewrites
  const lit: [number, number][] = [[11, 21], [0, 47], [13, 34], [-1, -1]];
  const close = S.on('close') ? smooth(S.lin('close', 22)) : 0;
  const eqIn = S.ease('obey', 16);
  const left = 'Many.bind (Many.one v) f', right = 'f v';
  const cw = EQ.s * 0.6;
  const eqX = EQ.x + 30 + (left.length + 1) * cw;
  const sh = S.on('close', 18) ? S.lin('close', 26, 18) : 0;
  const ok = S.on('close', 30) ? S.ease('close', 12, 30) : 0;
  const rest = MANY_LAWS_REST.split('\n');
  const tail = '.union Many.none';
  return (<>
    <H color={C.green}>It keeps the contract</H>
    {/* the law, left against right, with an = that shine passes along once */}
    {eqIn > 0 ? <Fx x={EQ.x} y={EQ.y} w={(left.length + right.length + 5) * cw + 60} h={84} effects={sh > 0 && sh < 1 ? [shine({progress: sh, angle: 0, coreIntensity: 0.5, haloIntensity: 0.25, coreSigma: 40, haloSigma: 120})] : []}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#111318', border: `2px solid ${mix(C.line, C.green, ok)}`, opacity: eqIn}} />
      <div style={{position: 'absolute', left: 30, top: 0, height: 84, lineHeight: '84px', fontFamily: MONO, fontSize: EQ.s, whiteSpace: 'pre', color: C.text, opacity: eqIn}}>
        {paintLean(left, 'l')}<span style={{color: mix(C.slate, C.green, ok), fontWeight: 700}}> = </span>{paintLean(right, 'r')}
      </div>
    </Fx> : null}
    {ok > 0 ? <Tick x={EQ.x + (left.length + right.length + 5) * cw + 80} y={EQ.y + 18} at="close" d={30} s={48} /> : null}
    {/* the steps, by hand */}
    {S.on('law') ? <div style={{position: 'absolute', left: ST.x, top: ST.y, width: 1040, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, padding: `${ST.s * 0.5}px 0`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
      {steps.map((t, i) => {
        const p = S.on(cues[i]) ? S.ease(cues[i], 14) : 0;
        const next = i < 3 && S.on(cues[i + 1]);
        const [a, b] = lit[i];
        const last = i === 3;
        return (
          <div key={i} style={{position: 'relative', height: ST.s * 1.6 * p, opacity: p, overflow: 'hidden', fontFamily: MONO, fontSize: ST.s, lineHeight: `${ST.s * 1.6}px`, whiteSpace: 'pre', paddingLeft: ST.s * 0.8, color: C.text}}>
            {last ? <>
              <span style={{opacity: 1 - close}}>(</span>{paintLean('f v', 'fv')}<span style={{opacity: 1 - close}}>)</span>
              <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', width: `${tail.length * 0.6 * (1 - close)}em`, opacity: 1 - close}}>{paintLean(tail, 't')}</span>
              {close > 0 ? <span style={{marginLeft: 24, color: C.green, fontFamily: FONT, fontWeight: 700, fontSize: ST.s * 0.8, opacity: close}}>nothing on the right</span> : null}
            </> : a >= 0 && next ? <>
              {paintLean(t.slice(0, a), i + 'a')}<span style={{background: rgba(C.gold, 0.22), borderRadius: 6, boxShadow: `0 0 0 2px ${rgba(C.gold, 0.6)}`}}>{paintLean(t.slice(a, b), i + 'b')}</span>{paintLean(t.slice(b), i + 'c')}
            </> : paintLean(t, i + 'p')}
          </div>
        );
      })}
    </div> : null}
    <Illus x={ST.x + 1040 - 150} y={ST.y - 44} t="by hand" o={S.ease('law', 10)} />
    {/* the other two laws, stated and ticked */}
    {[0, 1].map(i => {
      const cue = i === 0 ? 'wraps' : 'regroup';
      if (!S.on(cue)) return null;
      const p = S.ease(cue, 14);
      return (
        <div key={i} style={{position: 'absolute', left: 150, top: 720 + i * 66, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: C.text}}>
          {paintLean(rest[i], 'r' + i)}
        </div>
      );
    })}
    <Tick x={100} y={716} at="wraps" d={10} s={36} />
    <Tick x={100} y={782} at="regroup" d={10} s={36} />
    {S.on('other') ? <Lab x={150} y={672} s={26} c={C.dim} wt={600} o={S.ease('other', 12)}>the other two laws, for the same reason</Lab> : null}
    <LeanCard x={1240} y={430} s={28} w={540} lines={M_INST.split('\n')} at="inst" hl={[{at: 'inst', a: 2, b: 3, c: C.green}]} />
  </>);
};
