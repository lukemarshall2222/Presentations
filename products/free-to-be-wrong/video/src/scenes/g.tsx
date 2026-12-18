// Making sure (S0801 to S0803) and Every line has a reason (S0901, S0902).
import React, {useMemo} from 'react';
import R from '@dimforge/rapier3d-compat';
import * as d3 from 'd3';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {ConvexObjectBreaker} from 'three/examples/jsm/misc/ConvexObjectBreaker.js';
import {C, FONT, H, HAND, MONO, Svg, rgba, rnd, useS, In, T, Arrow, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {Stage3D, THREE, once, project, textTexture, useBaked, withSeed, V3} from '../lib3d';
import {Checker, Code, Film, MiniCard, Pane, Planned, Tag, clamp01, ez, js, lerp, li, since, smooth} from '../motifs';

// ================================================================ S0801 The soundness loop
const RULES = ['enum', 'format', 'minimum', 'maximum', 'minItems', 'maxItems', 'required', 'additionalProperties'];
const DOM = RULES.map((_, i) => { const t = i / (RULES.length - 1), x = (t - 0.5) * 9, z = Math.sin(t * Math.PI) * 1.6; return {x, z, r: -Math.atan2(Math.cos(t * Math.PI) * 1.6 * Math.PI, 9)}; });
type V4 = [number, number, number, number];
const DOM_FR = 150, SUB = 4;
export const S0801: React.FC = () => {
  const S = useS();
  const B = useBaked(() => once('S0801', async () => {
    await R.init();
    const w = new R.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUB;
    w.createCollider(R.ColliderDesc.cuboid(60, 0.5, 60).setTranslation(0, -0.5, 0).setFriction(0.9));
    const bs = DOM.map(a => { const b = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(a.x, 1.0, a.z).setRotation({x: 0, y: Math.sin(a.r / 2), z: 0, w: Math.cos(a.r / 2)})); w.createCollider(R.ColliderDesc.cuboid(0.1, 1.0, 0.5).setFriction(0.4).setDensity(2), b); return b; });
    const out: {p: V3; q: V4}[][] = [];
    for (let k = 0; k < DOM_FR; k++) {
      if (k === 6) bs[0].applyImpulseAtPoint({x: 0.5, y: 0, z: 0}, {x: DOM[0].x, y: 1.9, z: DOM[0].z}, true);
      out.push(bs.map(b => { const p = b.translation(), q = b.rotation(); return {p: [p.x, p.y, p.z] as V3, q: [q.x, q.y, q.z, q.w] as V4}; }));
      for (let j = 0; j < SUB; j++) w.step();
    }
    w.free();
    return out;
  }));
  const k = since(S, 'removed'), fr = B ? B[Math.max(0, Math.min(DOM_FR - 1, k))] : null;
  const P: V3 = [0.5, 6, 11], L: V3 = [0, 0.6, 0], WW = 1180, HH = 600;
  const fallen = fr ? fr.filter(b => 2 * (b.q[0] ** 2 + b.q[2] ** 2) > 0.3).length : 0;
  const steps = [['every', 'validate every document'], ['fail', 'a failure?'], ['loosen', 'loosen by the smallest step'], ['kernel', 'the Kernel: it only widens'], ['again', 'check every document again'], ['five', 'after 5 passes: remove the rule']];
  return <>
    <H>The soundness loop</H>
    {steps.map(([c, t], i) => <In key={c} at={c} x={100} y={270 + i * 84} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 44, height: 44, borderRadius: 22, background: i === 3 ? C.brass : rgba(C.film, 0.2), border: `3px solid ${i === 3 ? C.brass : C.film}`, color: i === 3 ? '#2a2015' : C.film, fontFamily: MONO, fontWeight: 800, fontSize: 24, textAlign: 'center', lineHeight: '40px'}}>{i + 1}</div>
      <T s={30} w={600} c={i === 1 ? C.red : C.text}>{t}</T></div></In>)}
    <Svg><Arrow at="again" d={10} x1={90} y1={270 + 4 * 84 + 22} x2={90} y2={270 + 22} bend={-60} color={C.film} w={4} /></Svg>
    <Stage3D p={P} look={L} w={WW} h={HH} style={{left: 700, top: 300}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 60]} /><shadowMaterial opacity={0.4} /></mesh>
      {fr ? fr.map((b, i) => <mesh key={i} position={b.p} quaternion={b.q} castShadow><boxGeometry args={[0.2, 2.0, 1.0]} /><meshStandardMaterial color={2 * (b.q[0] ** 2 + b.q[2] ** 2) > 0.3 ? C.pencil : C.paper} /></mesh>) : null}
    </Stage3D>
    {fr ? fr.map((b, i) => { const [x, y] = project([b.p[0], b.p[1] + 1.25, b.p[2]], P, L, 40, WW, HH); const down = 2 * (b.q[0] ** 2 + b.q[2] ** 2) > 0.3;
      return <div key={i} style={{position: 'absolute', left: 700 + x, top: 300 + y - (i % 2) * 34, transform: 'translate(-50%,-100%)', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: down ? C.pencil : C.film, opacity: down ? 0.5 : 1, whiteSpace: 'nowrap'}}>{RULES[i]}</div>; }) : null}
    <In at="fewer" x={1340} y={250} from="up"><T s={30} w={700}>rules left: <b style={{color: C.film}}>{RULES.length - fallen}</b> · each round, fewer</T></In>
    <In at="end" x={1340} y={300} from="up"><T s={30} w={700} c={C.gold}>so the loop must end</T></In>
    <Pane at="found" x={700} y={930} w={1140} s={28}>in these examples: pass {V.soundness.passes} · {V.soundness.validated} documents valid · {V.soundness.relaxations} loosened · {V.soundness.removals} removed</Pane>
    <Illus x={700} y={880} t="dominoes: illustration" />
  </>;
};

// ================================================================ S0802 One bad value, today
const AG = V.people_age;
const BEADS = (() => { const out: {x: number; y: number}[] = []; for (let r = 0; r < 20; r++) for (let c = 0; c < 50; c++) out.push({x: 200 + c * 16 + (r % 2) * 3, y: 400 + r * 22}); return out; })();
const ODD = 512; // the paper bead's place in the frame (illustration)
export const S0802: React.FC = () => {
  const S = useS();
  const stretch = ez(S, 'widen', 30);
  const reach = ez(S, 'flag', 50);
  return <>
    <H>One bad value, today</H>
    <Svg>
      <rect x={170} y={370} width={850} height={470} rx={14} fill="none" stroke="#8a6a45" strokeWidth={14} />
      {Array.from({length: 20}, (_, r) => <line key={r} x1={177} x2={1013} y1={400 + r * 22} y2={400 + r * 22} stroke="#5b4630" strokeWidth={2} />)}
      {BEADS.map((b, i) => i === ODD ? null : <circle key={i} cx={b.x} cy={b.y} r={7} fill={C.brass} opacity={S.on('thousand') ? li(S, 'thousand', 20, (i % 50) * 0.3) : 0} />)}
      {/* the paper bead */}
      {S.on('one') ? <g opacity={li(S, 'one', 10)} transform={`translate(${BEADS[ODD].x},${BEADS[ODD].y + 8 - 60 * reach * 0.0})`}>
        <rect x={-76} y={-20} width={152} height={40} rx={20} fill={C.paper} stroke={C.red} strokeWidth={3} />
        <text y={9} textAnchor="middle" fontFamily={HAND} fontSize={28} fill={C.blueInk}>"unknown"</text></g> : null}
      {/* the label over the frame stretches */}
      <g opacity={S.on('thousand') ? 1 : 0}>
        <rect x={420} y={290} width={lerp(200, 380, stretch)} height={54} rx={8} fill={C.manila} />
        <text x={440} y={327} fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{stretch > 0.5 ? 'integer or string' : 'integer'}</text>
      </g>
      {/* a dashed pencil hand reaches for the paper bead, and stops short */}
      {S.on('flag') ? <g opacity={li(S, 'flag', 10)} transform={`translate(${lerp(1300, BEADS[ODD].x + 150, reach)},${BEADS[ODD].y - 40})`}>
        <path d="M 0 30 C 20 -10, 60 -10, 80 10 L 200 10 L 200 50 L 80 50 C 60 70, 20 70, 0 30 Z M 10 22 L -30 10 M 10 30 L -34 30 M 10 38 L -30 50" fill="none" stroke={C.pencil} strokeWidth={4} strokeDasharray="12 9" strokeLinecap="round" />
        <text x={210} y={-6} fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={2} fill={C.pencil}>PLANNED</text></g> : null}
    </Svg>
    <In at="thousand" x={1100} y={300} from="right"><T s={32} w={700}>{n(V.people_n)} people · one age each</T></In>
    <Code at="widen" x={1100} y={380} w={740} s={26} title="today" text={`"age": {"type": ${js(AG.type)},\n        "minimum": ${AG.minimum}, "maximum": ${AG.maximum}}`} />
    <Pane at="useful" x={1100} y={540} w={740} s={28}>honest, and <b style={{color: C.gold}}>not very useful</b></Pane>
    <Planned at="flag" x={1100} y={640} w={740} h={110} label="flag it as an outlier, infer from the rest, and say so" s={26} />
    <Planned at="name" x={1100} y={800} w={740} h={100} label="the certificate names the flagged documents" s={26} />
    <Illus x={170} y={860} t="where the bead sits: illustration" />
  </>;
};

// ================================================================ S0803 The certificate
const CE = V.certificate;
const DIG = [['schema', CE.schemas[0].sha256], ['input', CE.inputs[0].sha256], ['kernel', CE.kernel.source_sha256]] as [string, string][];
const short = (h: string) => h.slice(0, 16) + '…';
const CertCard: React.FC<{x: number; y: number; ticks: number; altered?: number; rot?: number}> = ({x, y, ticks, altered = 0, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 620, height: 300, background: '#efe6cf', borderRadius: 8, boxShadow: '0 18px 40px rgba(0,0,0,0.5)', padding: '18px 26px', boxSizing: 'border-box', color: C.ink, fontFamily: FONT, transform: `rotate(${rot}deg)`}}>
    <div style={{fontSize: 26, fontWeight: 800, letterSpacing: 3, borderBottom: `2px solid ${rgba(C.ink, 0.4)}`, paddingBottom: 6}}>CERTIFICATE · {CE.documents} DOCUMENTS</div>
    {DIG.map(([k, h], i) => <div key={k} style={{display: 'flex', gap: 14, marginTop: 12, fontSize: 26}}>
      <div style={{width: 100, fontWeight: 700, color: rgba(C.ink, 0.7)}}>{k}</div>
      <div style={{fontFamily: MONO, fontWeight: 600, position: 'relative'}}>{i === 0 && altered > 0 ? <>
        <span>{h.slice(0, 5)}</span><span style={{color: C.red, fontFamily: HAND, fontSize: 32}}>{h[5] === '9' ? '8' : '9'}</span><span>{h.slice(6, 16)}…</span></> : short(h)}</div>
    </div>)}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 16, display: 'flex', gap: 0}}>{Array.from({length: 60}, (_, i) => <div key={i} style={{flex: 1, borderLeft: i / 60 < ticks ? `2px solid ${C.green}` : 'none'}} />)}</div>
  </div>
);
const Shards: React.FC<{t: number}> = ({t}) => {
  const bits = useMemo(() => withSeed('cert', () => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3, 0.12), new THREE.MeshStandardMaterial({color: '#efe6cf', roughness: 0.6, flatShading: true}));
    const b = new ConvexObjectBreaker(0.4); b.prepareBreakableObject(m, 4, new THREE.Vector3(), new THREE.Vector3(), true);
    return b.subdivideByImpact(m, new THREE.Vector3(-1.2, 0.9, 0.06), new THREE.Vector3(0, 0, 1), 2, 2).map((o: any, i: number) => ({o, p: o.position.clone(), s: [rnd('a' + i), rnd('b' + i), rnd('c' + i)]}));
  }), []);
  bits.forEach(({o, p, s}: any) => { const d = p.clone().sub(new THREE.Vector3(-1.2, 0.9, 0)), l = d.length() + 0.3; const v = d.normalize().multiplyScalar(2.4 / l); o.position.set(p.x + v.x * t, p.y + v.y * t - 1.6 * t * t, p.z + (s[0] * 2 + 0.5) * t); o.rotation.set(s[0] * 3 * t, s[1] * 3 * t, s[2] * 3 * t); });
  return <>{bits.map(({o}: any, i: number) => <primitive key={i} object={o} />)}</>;
};
export const S0803: React.FC = () => {
  const S = useS();
  const tick = ez(S, 'run', 40);
  const crack = S.on('refuse') ? 1.2 * (1 - Math.exp(-since(S, 'refuse') / 30)) : 0;
  return <>
    <H>The certificate</H>
    <In at="cert" x={100} y={270} from="up"><CertCard x={0} y={0} ticks={tick} /></In>
    <Pane at="inputs" x={100} y={585} w={620} s={26}>inputs, schema and Kernel, by their digests · {CE.documents} documents</Pane>
    <Code at="certify" x={780} y={270} w={1110} s={26} text={'jsinfer certify out/certificate.json --input orders.jsonl --out out'} />
    <In at="certify" d={14} x={800} y={350} from="fade"><T s={26} w={600} c={C.dim}>uses none of the code that inferred the schema</T></In>
    <Svg><Checker x={1300} y={560} s={0.8} glow={S.on('run') && !S.on('change') ? 1 : 0} /></Svg>
    <Code at="fast" x={800} y={690} w={480} s={26} text={`documents checked: ${V.certify.documents}\nruntime: ${V.certify.seconds} s`} />
    {/* the altered copy, then its shatter */}
    {S.on('change') && !S.on('refuse') ? <In at="change" x={100} y={640} from="up"><CertCard x={0} y={0} ticks={0} altered={1} rot={-2} /></In> : null}
    {S.on('refuse') ? <Stage3D p={[0, 0, 9]} look={[0, 0, 0]} w={900} h={460} style={{left: 0, top: 600}} shadows={false}><Shards t={crack} /></Stage3D> : null}
    <Code at="refuse" x={800} y={830} w={1020} s={26} color={C.red} text={`${V.certify.tampered.message}\nexit ${V.certify.tampered.exit}`} />
    <Pane at="says" x={1340} y={690} w={480} s={26}>it says: the schema accepts the documents</Pane>
    <Pane at="good" x={1340} y={760} w={480} s={26} c={C.gold}>not: the schema is a good one</Pane>
  </>;
};

// ================================================================ S0901 Ask why
const OS = V.orders_schema;
type Nd = {n: string; c?: Nd[]};
const TREE: Nd = {n: 'order', c: [{n: 'properties', c: Object.entries(OS.properties).map(([k, v]: [string, any]) => ({n: k, c: Object.keys(v).map(kk => ({n: kk}))}))}, {n: 'required'}, {n: 'additionalProperties'}]};
const PACK = (() => { const r = d3.pack<Nd>().size([900, 760]).padding(14)(d3.hierarchy(TREE, d => d.c).sum(d => (d.c ? 0 : 1))); return r; })();
const PATH = ['order', 'properties', 'status', 'enum'];
const NODES = PACK.descendants();
const along = PATH.map((p, i) => NODES.find(d => d.data.n === p && d.depth === i)!);
const EXPL = [
  {cue: 'prod', t: `producer: ${V.status.producer}`},
  {cue: 'all', t: `support.consistent: ${V.status.support[0]}   support.total: ${V.status.support[1]}`},
  {cue: 'two', t: `resolution.method: ${V.status.method}`},
  {cue: 'two', t: `candidates: closed ${V.status.closed.toFixed(1)} · open ${V.status.open.toFixed(1)}`},
];
export const S0901: React.FC = () => {
  const S = useS();
  // one smooth zoom through the rings
  const views = along.map(d => [d.x, d.y, d.r * 2.2] as [number, number, number]);
  const k = ez(S, 'addr', 30) + ez(S, 'status', 40) + ez(S, 'prod', 30, -10);
  const i = Math.min(2, Math.floor(k)), u = k - i;
  const iz = d3.interpolateZoom(views[i], views[Math.min(3, i + 1)]);
  const [vx, vy, vw] = iz(u);
  const W0 = 900, H0 = 760, sc = Math.min(W0, H0) / vw;
  const unfold = ez(S, 'prod', 20, 30);
  return <>
    <H>Ask why</H>
    <Code at="t0" d={6} x={100} y={250} w={1720} s={26} text={'jsinfer explain out/schema.json out/explanation.json /properties/status/enum'} />
    <div style={{position: 'absolute', left: 100, top: 330, width: W0, height: H0 - 60, overflow: 'hidden', borderRadius: 16, background: 'rgba(16,12,10,0.4)'}}>
      <svg width={W0} height={H0}>
        <g transform={`translate(${W0 / 2},${H0 / 2 - 30}) scale(${sc}) translate(${-vx},${-vy})`}>
          {NODES.map((d, j) => { const onPath = PATH[d.depth] === d.data.n && along[d.depth] === d; return <circle key={j} cx={d.x} cy={d.y} r={d.r} fill={d.children ? rgba(C.film, 0.05 + 0.03 * d.depth) : rgba(C.gold, 0.25)} stroke={onPath ? C.gold : rgba(C.film, 0.6)} strokeWidth={(onPath ? 3 : 1.5) / sc} />; })}
          {NODES.map((d, j) => { const fs = 24 / sc; if (d.r * sc < 34) return null; return <text key={'t' + j} x={d.x} y={d.children ? d.y - d.r + fs * 1.3 : d.y + fs / 3} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={fs} fill={PATH.includes(d.data.n) ? C.gold : C.text}>{d.data.n}</text>; })}
        </g>
      </svg>
    </div>
    {/* the reason tag turns over and unfolds into the explain output */}
    {S.on('prod', 30) ? <div style={{position: 'absolute', left: 1040, top: 360, width: 780, background: C.manila, color: C.ink, borderRadius: 10, padding: '18px 24px', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', transformOrigin: 'top', transform: `rotateX(${(1 - unfold) * 85}deg)`, opacity: unfold}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: rgba(C.ink, 0.6), marginBottom: 8}}>/properties/status/enum</div>
      {EXPL.map((e, j) => <div key={j} style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.5, whiteSpace: 'pre', opacity: S.on(e.cue) ? li(S, e.cue, 10, j * 6) : 0}}>{e.t}</div>)}
    </div> : null}
    <Pane at="model" x={1040} y={720} w={780} s={28}>a trained model would say so, with its probability</Pane>
    <Pane at="fall" x={1040} y={800} w={780} s={28}>a fallback would be named</Pane>
  </>;
};

// ================================================================ S0902 Same data, same bytes
const DIGEST = CE.schemas[0].sha256.slice(0, 16);
const Sheet: React.FC<{x: number; y: number; relief: number; label: string; o?: number}> = ({x, y, relief, label, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 560, height: 300, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, background: '#efe6cf', borderRadius: 8, boxShadow: '0 18px 40px rgba(0,0,0,0.45)'}} />
    <div style={{position: 'absolute', left: 24, top: 16, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: rgba(C.ink, 0.6)}}>{label}</div>
    <Fx x={20} y={90} w={520} h={120} effects={relief > 0 ? [bevelAlpha({edgeThickness: 6 * relief, lightAngle: 135, lightColor: '#ffffff', lightIntensity: 0.9 * relief})] : []}>
      <div style={{position: 'absolute', left: 0, top: 20, fontFamily: MONO, fontWeight: 800, fontSize: 54, color: '#d9cdb0', letterSpacing: 2}}>{DIGEST}</div>
    </Fx>
    <div style={{position: 'absolute', left: 24, bottom: 18, fontFamily: MONO, fontSize: 24, color: rgba(C.ink, 0.6)}}>schema.json · sha256</div>
  </div>
);
const Press: React.FC<{x: number; hands: number; t: number}> = ({x, hands, t}) => (
  <g>
    <rect x={x} y={300} width={300} height={190} rx={16} fill={C.brass} stroke="#8a6d2c" strokeWidth={5} />
    <rect x={x + 30} y={300 + 150 + Math.sin(t * Math.PI * 4) * 8} width={240} height={26} rx={6} fill="#5a4423" />
    {Array.from({length: hands}, (_, i) => <g key={i} transform={`translate(${x - 70},${320 + i * 40 + (hands === 1 ? 50 : 0)})`}>
      <rect width={60} height={26} rx={13} fill={C.paper} /><MiniCard x={92} y={13} w={46} h={30} seed={i} /></g>)}
    <text x={x + 150} y={290 - 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.text}>{hands} worker{hands > 1 ? 's' : ''}</text>
  </g>
);
export const S0902: React.FC = () => {
  const S = useS();
  const relief = ez(S, 'same', 24, 30);
  const slide = ez(S, 'cores', 40, 30);
  const files = Object.entries(V.workers_identical as Record<string, boolean>);
  return <>
    <H>Same data, same bytes</H>
    <Svg><Press x={260} hands={1} t={since(S, 't0') / 30} /><Press x={1060} hands={4} t={since(S, 't0') / 30} /></Svg>
    <Sheet x={lerp(130, 560, slide)} y={540} relief={relief} label="1 WORKER" />
    <Sheet x={lerp(930, 560, slide)} y={540} relief={relief} label="4 WORKERS" o={lerp(1, 0.55, slide)} />
    <In at="cores" d={50} x={1180} y={560} from="right"><div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
      {files.map(([f, ok], i) => <Chip key={f} color={ok ? C.green : C.red} size={26} mono style={{opacity: li(S, 'cores', 10, 50 + i * 8)}}>{f} {ok ? 'identical' : 'differs'}</Chip>)}</div></In>
    <Pane at="split" x={100} y={900} w={560} s={26}>documents split across workers, merged in a fixed order</Pane>
    <Pane at="counts" x={680} y={900} w={560} s={26}>scores from counts, never from document order</Pane>
    <Pane at="layout" x={1260} y={900} w={560} s={26}>one fixed layout: compare runs with an ordinary diff</Pane>
    <Pane at="asks" x={1180} y={800} w={640} s={26} c={C.dim}>never asks you anything: it finishes, or says why not</Pane>
  </>;
};
