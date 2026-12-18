// S7 Close: same knock, three settlings (Rapier soft bodies); pairing by hand (Rough.js arcs); the watch ends.
import React, {useLayoutEffect, useMemo} from 'react';
import Rp from '@dimforge/rapier3d-compat';
import * as d3 from 'd3';
import {C, FONT, HAND, MONO, SERIF, H, In, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Room, Sheet} from '../world';
import {Reckoning, Vernier, Fm, Note, ez, li, since, lerp, clamp01, smooth, fmt, gen, R} from '../motifs';
import {Stage3D, THREE, useBaked, once, project, V3} from '../lib3d';

// ================================================================ S0701 Same knock, three settlings (Rapier soft bodies)
// Softness is chosen for look: the first two blocks are the same material, the third is softer and less damped.
const SOFT: [number, number][] = [[8, 0.3], [8, 0.3], [4.5, 0.12]];
const BX = [-3.2, 0, 3.2], BAKE = 130, SUB = 4, WY0 = 3.2, WH = 0.25;
type Frame = {soft: Float32Array[]; w: number[]};
type Bake = {frames: Frame[]; index: Uint32Array[]};
const bakeKnock = (): Promise<Bake> => once('knock', async () => {
  await Rp.init();
  const w = new Rp.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUB;
  w.createCollider(Rp.ColliderDesc.cuboid(60, 0.5, 60).setTranslation(0, -0.5, 0).setFriction(0.9));
  SOFT.forEach(([q, d], i) => w.createSoftBody(Rp.SoftBodyDesc.cuboid({x: BX[i], y: 0.9, z: 0}, {x: 0.9, y: 0.9, z: 0.9}, 6, 6, 6).setSoftness(q, d)));
  const ws = BX.map(x => { const b = w.createRigidBody(Rp.RigidBodyDesc.dynamic().setTranslation(x, WY0, 0)); w.createCollider(Rp.ColliderDesc.cuboid(0.4, WH, 0.4).setDensity(3), b); return b; });
  const frames: Frame[] = []; const index: Uint32Array[] = [];
  w.forEachSoftBody(s => { index.push(s.boundary().slice()); });
  for (let k = 0; k < BAKE; k++) {
    const soft: Float32Array[] = []; w.forEachSoftBody(s => { soft.push(s.particlePositions().slice()); });
    frames.push({soft, w: ws.map(b => b.translation().y)});
    for (let i = 0; i < SUB; i++) w.step();
  }
  return {frames, index};
});
const SoftMesh: React.FC<{v: Float32Array; i: Uint32Array; c: string}> = ({v, i, c}) => {
  const g = useMemo(() => new THREE.BufferGeometry(), []);
  useLayoutEffect(() => { g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setIndex(new THREE.BufferAttribute(i, 1)); g.computeVertexNormals(); }, [v, i]);
  return <mesh geometry={g} castShadow receiveShadow frustumCulled={false}><meshStandardMaterial color={c} metalness={0.35} roughness={0.45} side={THREE.DoubleSide} flatShading /></mesh>;
};
const Weight: React.FC<{x: number; y: number}> = ({x, y}) => (
  <group position={[x, y, 0]}>
    <mesh castShadow><boxGeometry args={[0.8, WH * 2, 0.8]} /><meshStandardMaterial color="#3d3f44" metalness={0.7} roughness={0.4} /></mesh>
    <mesh position={[0, WH + 0.12, 0]} castShadow><torusGeometry args={[0.16, 0.05, 12, 32]} /><meshStandardMaterial color="#5d6066" metalness={0.8} roughness={0.35} /></mesh>
  </group>
);
export const S0701: React.FC = () => {
  const S = useS();
  const B = useBaked(bakeKnock);
  const d1 = S.at('fit', 16), d2 = S.at('retrained', 24);
  const run2 = S.f >= d2 - 20;
  // which baked frame to show; between the runs the weights are lifted back and the blocks recover
  const lift = run2 ? smooth(clamp01((S.f - (d2 - 20)) / 18)) : 0;
  const kOf = (f: number) => Math.max(0, Math.min(BAKE - 1, f));
  const k = run2 && S.f >= d2 ? kOf(S.f - d2) : kOf(S.f - d1);
  const P: V3 = [0, 5.2, 9.6], LOOK: V3 = [0, 1.1, 0], CW = 1280, CH = 600, CL = 60, CT = 330;
  let soft: Float32Array[] = [], wy = BX.map(() => WY0);
  if (B) {
    const fr = B.frames[k];
    if (run2 && S.f < d2) {                     // lifting back up: blend the settled state to the starting one
      const a = B.frames[BAKE - 1], b = B.frames[0];
      soft = a.soft.map((v, i) => { const o = new Float32Array(v.length); for (let j = 0; j < v.length; j++) o[j] = v[j] + (b.soft[i][j] - v[j]) * lift; return o; });
      wy = a.w.map((y, i) => y + (b.w[i] - y) * lift);
    } else { soft = fr.soft; wy = fr.w; }
  }
  const mark = B ? B.frames[BAKE - 1].w[0] - WH : 2.1;   // where the original settles
  const settledAt = (i: number) => (i < 2 ? 75 : 115);
  const runStart = run2 ? d2 : d1;
  const rowOn = (i: number) => S.f >= runStart + settledAt(i) && !(S.f >= S.at('retrained', 10) && S.f < d2 + settledAt(i));
  const cleared = S.on('retrained', 10) && S.f < d2 + 75;
  const SHOW: [string, number][] = [['trained', 0], ['trained', 50], ['trained', 80]];
  const show = (_i: number) => true;                    // the three blocks stand from the start; their tags come as they are named
  const tagOn = (i: number) => S.on(SHOW[i][0], SHOW[i][1]);
  const tags: [string, string][] = [['original', '(shipped in, trained elsewhere)'], ['your port', ''], ['your port,', 'squeezed to 8 bits']];
  const stages = ['collect data', 'choose features', 'design', 'train', 'infer'];
  return <>
    <H>Somebody else's black box</H>
    {B ? <Stage3D p={P} look={LOOK} fov={34} w={CW} h={CH} style={{left: CL, top: CT}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[240, 240]} /><meshStandardMaterial color="#4a2a1c" roughness={0.8} /></mesh>
      {soft.map((v, i) => show(i) ? <SoftMesh key={i} v={v} i={B.index[i]} c={i === 2 ? '#d7b25a' : '#c9a24a'} /> : null)}
      {wy.map((y, i) => S.on('fit') ? <Weight key={i} x={BX[i]} y={y} /> : null)}
      {BX.map((x, i) => show(i) ? <group key={i} position={[x + 1.25, 0, 0]}>
        <mesh position={[0, 1.4, 0]} castShadow><cylinderGeometry args={[0.04, 0.04, 2.8, 12]} /><meshStandardMaterial color="#c9a24a" metalness={0.8} roughness={0.3} /></mesh>
        <mesh position={[-0.2, mark, 0]}><boxGeometry args={[0.4, 0.05, 0.05]} /><meshStandardMaterial color="#c4473a" /></mesh>
      </group> : null)}
    </Stage3D> : null}
    {/* tags under the blocks */}
    {BX.map((x, i) => { if (!tagOn(i)) return null; const [px, py] = project([x, 0, 1], P, LOOK, 34, CW, CH); return <div key={i} style={{position: 'absolute', left: CL + px, top: CT + py + 14, transform: 'translateX(-50%)', textAlign: 'center', opacity: li(S, SHOW[i][0], 12, SHOW[i][1]),
      background: `linear-gradient(180deg, #f4ead0, ${C.paper2})`, borderRadius: 6, padding: '4px 14px', boxShadow: '0 8px 20px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.ink}}>{tags[i][0]}</div>
      {tags[i][1] ? <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 20, color: rgba(C.ink, 0.7)}}>{tags[i][1]}</div> : null}
    </div>; })}
    {S.on('retrained') ? (() => { const [px, py] = project([BX[0] - 0.6, 1.9, 0], P, LOOK, 34, CW, CH); return <div style={{position: 'absolute', left: CL + px - 150, top: CT + py - 110, opacity: li(S, 'retrained', 10), transform: 'rotate(-6deg)',
      background: '#f3ead2', border: `2px solid ${rgba(C.ink, 0.5)}`, borderRadius: 4, padding: '4px 14px', fontFamily: HAND, fontWeight: 700, fontSize: 32, color: '#7a1f18', whiteSpace: 'nowrap'}}>retrained</div>; })() : null}
    {/* the stages */}
    <In at="stages" x={110} y={226}><div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: SERIF, fontSize: 32, color: C.text, whiteSpace: 'nowrap'}}>
      {stages.map((t, i) => <React.Fragment key={t}><span style={i === 4 && S.on('inference') ? {background: `linear-gradient(180deg, #f0d27e, ${C.brass})`, color: C.ink, borderRadius: 6, padding: '0 10px', fontWeight: 700} : undefined}>{t}</span>{i < 4 ? <span style={{color: C.dim}}>→</span> : null}</React.Fragment>)}
      {S.on('inference') ? <span style={{color: C.brassL, fontSize: 28, opacity: li(S, 'inference', 10)}}>(on the device)</span> : null}
    </div></In>
    {/* the test card */}
    {S.on('test') ? <div style={{position: 'absolute', left: 1370, top: 330, width: 520, opacity: li(S, 'test', 12), background: `linear-gradient(180deg, #f4ead0, ${C.paper2})`, borderRadius: 6, padding: '14px 22px', boxShadow: '0 14px 34px rgba(0,0,0,0.55)', boxSizing: 'border-box'}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: rgba(C.ink, 0.6), marginBottom: 8}}>TEST CARD</div>
      {['original', 'your port', 'squeezed to 8 bits'].map((t, i) => <div key={t} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 52, borderTop: `1.5px solid ${rgba(C.blue, 0.35)}`,
        background: rowOn(i) && i === 2 && !cleared ? rgba(C.red, 0.18) : undefined, padding: '0 8px', fontFamily: FONT, fontWeight: 600, fontSize: 26, color: C.ink, whiteSpace: 'nowrap'}}>
        <span>{t}</span><span style={{fontFamily: HAND, fontWeight: 700, fontSize: 30, color: i === 2 ? C.red : '#2f5a2c'}}>{rowOn(i) && !cleared ? (i === 2 ? '✗ a notch off' : '✓') : ''}</span></div>)}
    </div> : null}
    <In at="test" x={1370} y={600}><Fm s={28} plain>test your version against the original,</Fm></In>
    <In at="test" d={8} x={1370} y={644}><Fm s={28} plain>again after every retraining</Fm></In>
    <Note at="less" x={1370} y={720} s={28} w={500}>a traditional algorithm may do the job with less</Note>
    <Illus x={110} y={960} t="soft blocks: illustration" />
  </>;
};

// ================================================================ S0702 Pairing by hand (Rough.js)
const GS = V.gauss;
const TX0 = 150, TP = 15, TY = 640;                      // tick i (1 … 100) at x = 150 + (i − 1) × 15
const tickX = (i: number) => TX0 + (i - 1) * TP;
const arcD = (i: number) => {
  const a = tickX(i), b = tickX(101 - i), w = b - a, h = 30 + w * 0.16;
  return gen.arc((a + b) / 2, TY - 24, w, 2 * h, Math.PI, 2 * Math.PI, false, {seed: 7 + i, roughness: 0.9, bowing: 0.6, stroke: i <= 2 ? C.red : C.pencil, strokeWidth: i <= 2 ? 3 : 1.6});
};
export const S0702: React.FC = () => {
  const S = useS();
  const ARCS = useMemo(() => d3.range(1, 51).map(arcD), []);
  const plus = S.on('hundred') ? Math.min(100, Math.floor(since(S, 'hundred') * 2.2)) : 0;   // a hundred + marks, two a frame
  const strike = S.on('formula') ? smooth(clamp01(since(S, 'formula', 4) / 16)) : 0;
  const rewrite = S.on('formula', 26) ? li(S, 'formula', 12, 26) : 0;
  const t1 = S.on('pair') ? clamp01(since(S, 'pair') / 18) : 0;
  const t2 = S.on('pair', 44) ? clamp01(since(S, 'pair', 44) / 18) : 0;
  const tAll = S.on('fifty') ? clamp01(since(S, 'fifty') / 22) : 0;
  const lab = (i: number, x: number, y: number, o: number) => <g opacity={o}><rect x={x - 34} y={y - 30} width={68} height={38} rx={5} fill={C.paper} /><text x={x} y={y} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill={C.red}>101</text></g>;
  const h1 = 30 + (tickX(100) - tickX(1)) * 0.16;
  return <>
    <H>Look up the answer</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Sheet x={110} y={300} w={1610} h={420} seed="scrap" border={false}>{null}</Sheet>
      {/* a hundred pencilled ticks */}
      {S.on('look') ? <g opacity={li(S, 'look', 14)}>
        <line x1={tickX(1) - 10} x2={tickX(100) + 10} y1={TY} y2={TY} stroke={C.pencil} strokeWidth={2} />
        {d3.range(1, 101).map(i => <line key={i} x1={tickX(i)} x2={tickX(i)} y1={TY} y2={TY - (i % 10 ? 16 : 26)} stroke={C.pencil} strokeWidth={2} />)}
        {[1, 50, 100].map(i => <text key={i} x={tickX(i)} y={TY + 36} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={24} fill={C.ink}>{i}</text>)}
      </g> : null}
      {/* the outermost pair, the next pair, then all fifty at once */}
      {t1 > 0 ? <R d={ARCS[0]} t={t1} /> : null}
      {t2 > 0 ? <R d={ARCS[1]} t={t2} /> : null}
      {tAll > 0 ? ARCS.slice(2).map((d, i) => <R key={i} d={d} t={tAll} />) : null}
      {t1 >= 1 ? lab(0, 892 - 90, TY - 24 - h1 + 4, li(S, 'pair', 8, 18)) : null}
      {t2 >= 1 ? lab(1, 892 + 90, TY - 24 - h1 + 10, li(S, 'pair', 8, 62)) : null}
      {tAll >= 1 ? <g opacity={li(S, 'fifty', 10, 22)}><rect x={892 - 150} y={TY + 46} width={300} height={44} rx={6} fill={C.paper} />
        <text x={892} y={TY + 80} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill={C.red}>{`${GS.pairs} arcs, each ${GS.pair}`}</text></g> : null}
    </svg>
    <In at="hundred" x={110} y={226}><Fm s={34} plain>{`1 + 2 + … + ${GS.n}: ${GS.n} additions`}</Fm></In>
    <In at="fifty" x={110} y={744}><Fm s={34} plain>{`1 + 100, 2 + 99 … ${GS.pairs} pairs of ${GS.pair}`}</Fm></In>
    <In at="formula" x={110} y={804}><Fm s={34} plain>{`→ ${GS.n} × ${GS.n + 1} / 2 = `}</Fm>{S.on('five') ? <Fm s={40} w={700} c={C.brassL} plain>{fmt(GS.sum)}</Fm> : null}<Fm s={28} c={C.dim} plain>{'  (1 ×, 1 +, 1 ≫)'}</Fm></In>
    <In at="size" x={110} y={868}><Fm s={30} plain>{`a 16-bit N needs a 32-bit answer: ${fmt(GS.n16)} → ${fmt(GS.sum16)}`}</Fm></In>
    <Note at="libs" x={110} y={930} s={28}>use your chip maker's maths and signal-processing libraries</Note>
    {S.on('hundred') ? <Reckoning t={{add: plus}} strike={strike} o={li(S, 'hundred', 10) * (1 - rewrite)} y0={226} y1={1010} /> : null}
    {rewrite > 0 ? <Reckoning t={{add: 2, mul: 1}} o={rewrite} y0={226} y1={1010} foot="3 ops" /> : null}
    <Illus x={1420} y={226} t="scrap: illustration" at="look" />
  </>;
};

// ================================================================ S0703 The watch ends
const LINES: [string, string][] = [['range', 'Know your range.'], ['budget', 'Know your error budget.'], ['add', 'Add and shift; divide last.'], ['shape', 'Shape the formula.'],
  ['table', 'Look it up.'], ['fake', 'Fake the fractions.'], ['lib', 'Use the library.']];
export const S0703: React.FC = () => {
  const S = useS();
  const back = S.on('steer') ? smooth(clamp01(since(S, 'steer', 4) / 40)) : 0;      // the camera pulls back from the log book
  const close = S.on('steer') ? smooth(clamp01(since(S, 'steer', 36) / 30)) : 0;    // the book closes
  const down = S.on('steer') ? smooth(clamp01(since(S, 'steer', 62) / 30)) : 0;     // the lamp is turned down
  const z = lerp(2.55, 1, back), cx = lerp(1030, 960, back), cy = lerp(790, 540, back);
  const tx = 960 - cx * z, ty = 560 - cy * z;
  const open = 1 - close;
  const lineO = clamp01((open - 0.55) / 0.45);
  // R2: the error settles into its band once the shortcuts are checked
  const tc = since(S, 'check', 4);
  const err = S.on('check', 4) ? 0.55 + 1.1 * Math.exp(-tc / 14) * Math.cos(tc / 4.5) : 1.65;
  return <>
    <div style={{position: 'absolute', inset: 0, transform: `translate(${tx}px,${ty}px) scale(${z})`, transformOrigin: '0 0'}}>
      <Room swing={0} spot={[lerp(1030, 960, back), lerp(790, 600, back)]} spotR={lerp(480, 900, back)} logOpen={open} logTitle="Good Enough to Steer By" level={1 - 0.85 * down} dim={0.37 + 0.45 * down}>
        {lineO > 0 ? <g opacity={lineO}>
          {LINES.map(([k, t], i) => S.on(k) ? <text key={k} x={720 + 72} y={660 + 50 + (i + 1) * 22.2 - 4} fontFamily={HAND} fontWeight={700} fontSize={17.5} fill={C.ink}
            style={{clipPath: `inset(0 ${100 - 100 * clamp01(since(S, k) / 18)}% 0 0)`}}>{t}</text> : null)}
        </g> : null}
      </Room>
    </div>
    <H>Good enough to steer by</H>
    {S.on('check') && back < 1 ? <Vernier err={err} budget={1} max={2} o={li(S, 'check', 10) * (1 - back)} x={1290} y={520} label="error" /> : null}
    <Illus x={100} y={960} t="illustration" at="range" />
  </>;
};
