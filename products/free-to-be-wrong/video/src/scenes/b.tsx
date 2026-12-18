// Short descriptions win (S0201 to S0204).
import React, {useLayoutEffect, useMemo} from 'react';
import R from '@dimforge/rapier3d-compat';
import {Line} from '@react-three/drei';
import {C, FONT, H, MONO, Svg, rgba, useS, In, T, Ring} from '../kit';
import {Illus} from '../fx';
import {V, n} from '../values';
import {Stage3D, THREE, once, project, useBaked, V3} from '../lib3d';
import {Code, Pane, Tape, clamp01, ez, js, lerp, li, since, smooth} from '../motifs';

/** A soft-body mesh redrawn from baked particle positions. */
const SoftMesh: React.FC<{v: Float32Array; i: Uint32Array; c: string; o?: number; y?: number}> = ({v, i, c, o = 1, y = 0}) => {
  const g = useMemo(() => new THREE.BufferGeometry(), []);
  useLayoutEffect(() => { g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setIndex(new THREE.BufferAttribute(i, 1)); g.computeVertexNormals(); }, [v, i]);
  return <mesh geometry={g} position={[0, y, 0]} castShadow receiveShadow frustumCulled={false}><meshStandardMaterial color={c} side={THREE.DoubleSide} roughness={0.8} transparent={o < 1} opacity={o} /></mesh>;
};
/** A ground that shows only the shadows, so the walnut desk shows through. */
const ShadowGround: React.FC<{o?: number}> = ({o = 0.4}) => <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 60]} /><shadowMaterial opacity={o} /></mesh>;

// ================================================================ S0201 Too loose, too tight
// Three objects on the desk: a mug, a stapler, a ball of string. A loose sheet falls over them; then a tight one shows every detail.
const OBJ = {mug: [-2.1, 0.8, 0.3] as V3, stapler: [0.4, 0.45, -0.2] as V3, ball: [2.5, 0.7, 0.4] as V3};
const Objects: React.FC<{wrap?: number}> = ({wrap = 0}) => {
  const film = (k: string) => wrap > 0 ? <meshPhysicalMaterial key={k} color={C.film} transparent opacity={0.5 * wrap} roughness={0.15} clearcoat={1} /> : null;
  return <>
    <group position={OBJ.mug}>
      <mesh castShadow><cylinderGeometry args={[0.7, 0.62, 1.6, 40]} /><meshStandardMaterial color="#c8553d" roughness={0.5} /></mesh>
      <mesh position={[0.78, 0.05, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><torusGeometry args={[0.36, 0.11, 16, 32, Math.PI]} /><meshStandardMaterial color="#c8553d" roughness={0.5} /></mesh>
      {wrap > 0 ? <mesh scale={1.06}><cylinderGeometry args={[0.7, 0.62, 1.6, 40]} />{film('m')}</mesh> : null}
    </group>
    <group position={OBJ.stapler}>
      <mesh position={[0, -0.25, 0]} castShadow><boxGeometry args={[2.4, 0.4, 0.7]} /><meshStandardMaterial color="#3d3a38" roughness={0.6} /></mesh>
      <mesh position={[0.15, 0.2, 0]} rotation={[0, 0, 0.06]} castShadow><boxGeometry args={[2.2, 0.36, 0.6]} /><meshStandardMaterial color="#2d6fb0" roughness={0.4} metalness={0.3} /></mesh>
      {wrap > 0 ? <mesh scale={[1.04, 1.25, 1.12]}><boxGeometry args={[2.4, 0.9, 0.7]} />{film('s')}</mesh> : null}
    </group>
    <group position={OBJ.ball}>
      <mesh castShadow><sphereGeometry args={[0.7, 32, 24]} /><meshStandardMaterial color={C.gold} roughness={0.9} /></mesh>
      {[0, 1, 2, 3].map(k => <mesh key={k} rotation={[k * 0.8, k * 0.5, 0]}><torusGeometry args={[0.71, 0.02, 6, 48]} /><meshStandardMaterial color="#9b6a1c" /></mesh>)}
      {wrap > 0 ? <mesh scale={1.05}><sphereGeometry args={[0.7, 32, 24]} />{film('b')}</mesh> : null}
    </group>
  </>;
};
type Sm = {v: Float32Array; i: Uint32Array}[];
const CLOTH_N = 46, CLOTH_S = 8.4, CLOTH_FR = 150, SUB = 4;
export const S0201: React.FC = () => {
  const S = useS();
  const B = useBaked(() => once('S0201', async () => {
    await R.init();
    const w = new R.World({x: 0, y: -9.81, z: 0}); w.timestep = 1 / 30 / SUB;
    w.createCollider(R.ColliderDesc.cuboid(60, 0.5, 60).setTranslation(0, -0.5, 0).setFriction(0.9));
    w.createCollider(R.ColliderDesc.cylinder(0.8, 0.72).setTranslation(...OBJ.mug).setFriction(0.8));
    w.createCollider(R.ColliderDesc.cuboid(1.2, 0.45, 0.36).setTranslation(OBJ.stapler[0], 0.45, OBJ.stapler[2]).setFriction(0.8));
    w.createCollider(R.ColliderDesc.ball(0.72).setTranslation(...OBJ.ball).setFriction(0.8));
    w.createSoftBody(R.SoftBodyDesc.cloth({x: -CLOTH_S / 2 + 0.2, y: 3.2, z: -CLOTH_S / 2 + 0.1}, {x: CLOTH_S / (CLOTH_N - 1), y: 0, z: 0}, {x: 0, y: 0, z: CLOTH_S / (CLOTH_N - 1)}, CLOTH_N, CLOTH_N));
    const out: Sm[] = [];
    for (let k = 0; k < CLOTH_FR; k++) { const o: Sm = []; w.forEachSoftBody((s) => { o.push({v: s.particlePositions().slice(), i: s.boundary().slice()}); }); out.push(o); for (let j = 0; j < SUB; j++) w.step(); }
    w.free();
    return out;
  }));
  const k = since(S, 'loose'), cloth = B ? B[Math.max(0, Math.min(CLOTH_FR - 1, k))] : [];
  const lift = ez(S, 'tight', 30), wrap = ez(S, 'tight', 26, 18);
  const P: V3 = [0.5, 5.0, 8.6], L: V3 = [0.2, 0.7, 0], WW = 1180, HH = 760;
  const lumpAt = project([0.2, 2.6, 0], P, L, 40, WW, HH), tightAt = project([0.4, 2.3, 0], P, L, 40, WW, HH);
  return <>
    <H>Too loose, too tight</H>
    <Stage3D p={P} look={L} w={WW} h={HH} style={{left: 40, top: 260}}>
      <ShadowGround />
      <Objects wrap={wrap} />
      {S.on('loose') ? cloth.map((m, i) => <SoftMesh key={i} {...m} c="#e9e2d0" y={lift * 7} o={1 - lift} />) : null}
    </Stage3D>
    {S.on('loose', 50) && !S.on('tight', 4) ? <div style={{position: 'absolute', left: 40 + lumpAt[0] - 90, top: 260 + lumpAt[1] - 110, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.text, opacity: li(S, 'loose', 12, 50) * (1 - li(S, 'tight', 4)), textShadow: '0 3px 12px #000'}}>“anything”</div> : null}
    {S.on('tight', 30) ? <div style={{position: 'absolute', left: 40 + tightAt[0] - 190, top: 260 + tightAt[1] - 140, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.film, opacity: li(S, 'tight', 12, 30), textShadow: '0 3px 12px #000'}}>“these exact values”</div> : null}
    <Pane at="loose" x={1280} y={330} w={560}><b style={{color: C.slate}}>too loose</b>: the data costs a lot to write down</Pane>
    <Pane at="tight" x={1280} y={470} w={560}><b style={{color: C.gold}}>too tight</b>: the schema costs a lot to write down</Pane>
    <In at="short" x={1280} y={640} from="up"><T s={40} w={800} c={C.film}>the shortest description wins</T></In>
    <In at="both" x={1280} y={720} from="up"><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>
      <span style={{color: C.gold}}>schema</span> + <span style={{color: C.slate}}>data</span>, written down together</div></In>
    <Illus x={60} y={960} t="illustration" />
  </>;
};

// ================================================================ S0202 Bits as the price
// A valley: schema bits climb to the tight side, data bits climb to the loose side; a ball finds the lowest total.
const sch = (u: number) => 0.25 + 2.6 * Math.pow(u, 2.2), dat = (u: number) => 0.25 + 3.4 * Math.pow(1 - u, 1.7);
const tot = (u: number) => sch(u) + dat(u);
const UMIN = (() => { let b = 0, bv = 1e9; for (let i = 0; i <= 1000; i++) { const u = i / 1000, v = tot(u); if (v < bv) { bv = v; b = u; } } return b; })();
const VX = 12, VZ = 4.4, HS = 0.85;
const hAt = (x: number, z: number) => (tot(x / VX + 0.5) - tot(UMIN)) * HS + 0.12 * z * z;
const Valley: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(VX, VZ, 160, 40).rotateX(-Math.PI / 2), p = g.attributes.position, col: number[] = [];
    const am = new THREE.Color(C.gold), sl = new THREE.Color(C.slate), mid = new THREE.Color('#e9dcc0'), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), u = x / VX + 0.5; p.setY(i, hAt(x, z));
      const s = sch(u), d = dat(u), r = s / (s + d);
      if (r < 0.5) c.copy(sl).lerp(mid, r * 2); else c.copy(mid).lerp(am, (r - 0.5) * 2);
      const band = (Math.floor(hAt(x, z) * 5) % 2) * 0.06; c.offsetHSL(0, 0, -band);
      col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  return <mesh geometry={geo} receiveShadow castShadow><meshStandardMaterial vertexColors roughness={0.75} side={THREE.DoubleSide} /></mesh>;
};
export const S0202: React.FC = () => {
  const S = useS();
  const P: V3 = [0, 6.2, 9.6], L: V3 = [0, 1.0, 0], WW = 1920, HH = 760;
  // the ball rolls from the loose slope and settles: a damped swing about the lowest point
  const t = Math.max(0, since(S, 'add')) / 30, u0 = 0.04;
  const u = S.on('add') ? UMIN + (u0 - UMIN) * Math.exp(-1.25 * t) * Math.cos(2.6 * t) : u0;
  const bx = (u - 0.5) * VX, by = hAt(bx, 0) + 0.32;
  const ballOn = S.on('cheap');
  const trail = useMemo(() => Array.from({length: 61}, (_, i) => { const x = (i / 60 - 0.5) * VX; return [x, hAt(x, 0) + 0.04, 0] as V3; }), []);
  const lowAt = project([(UMIN - 0.5) * VX, 0.1, 0], P, L, 40, WW, HH);
  const looseAt = project([-VX / 2 + 0.6, hAt(-VX / 2 + 0.6, 0) + 0.5, 0], P, L, 40, WW, HH);
  const tightAt = project([VX / 2 - 0.6, hAt(VX / 2 - 0.6, 0) + 0.5, 0], P, L, 40, WW, HH);
  // the tapes at the lowest point
  const sB = sch(UMIN) * 150, dB = dat(UMIN) * 150, grow = ez(S, 'low', 30, 10);
  return <>
    <H>Bits as the price</H>
    <In at="t0" d={10} x={100} y={250} from="fade"><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>
      description length = <span style={{color: C.gold, opacity: S.on('sb') ? 1 : 0.35}}>schema bits</span> + <span style={{color: C.slate, opacity: S.on('db') ? 1 : 0.35}}>data bits</span></div></In>
    <Stage3D p={P} look={L} w={WW} h={HH} style={{left: 0, top: 300}}>
      <Valley />
      <Line points={trail} color={C.text} lineWidth={3} transparent opacity={0.5 * li(S, 'add', 20)} />
      {ballOn ? <mesh position={[bx, by, 0]} castShadow><sphereGeometry args={[0.32, 32, 24]} /><meshStandardMaterial color="#d9dbe2" metalness={0.8} roughness={0.2} /></mesh> : null}
    </Stage3D>
    <In at="db" x={looseAt[0] - 40} y={300 + looseAt[1] - 210} from="fade"><T s={30} w={700} c={C.slate}>loose:<br />data bits pile up</T></In>
    <In at="sb" x={tightAt[0] - 260} y={300 + tightAt[1] - 210} from="fade"><T s={30} w={700} c={C.gold} style={{textAlign: 'right', width: 300}}>tight:<br />schema bits pile up</T></In>
    <Pane at="cheap" x={130} y={980} w={720} s={28}>a loose schema is cheap, every value spelled out</Pane>
    <Pane at="costly" x={1070} y={980} w={720} s={28}>a tight schema costs more, the data is cheap</Pane>
    {S.on('low') ? <Svg>
      <line x1={lowAt[0]} x2={lowAt[0]} y1={300 + lowAt[1] + 20} y2={300 + lowAt[1] + 70} stroke={C.text} strokeWidth={3} strokeDasharray="6 6" opacity={li(S, 'low', 10)} />
      <Tape x={lowAt[0] - (sB + dB) / 2} y={300 + lowAt[1] + 80} a={sB * grow} b={dB * clamp01(grow * 2 - 1)} h={40} o={li(S, 'low', 8)} />
      <text x={lowAt[0]} y={300 + lowAt[1] + 160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={C.text} opacity={li(S, 'low', 12, 34)}>the lowest total</text>
    </Svg> : null}
    <Pane at="counts" x={1240} y={250} w={580} s={28} c={C.dim}>counted from how often each value occurs: the order of the documents doesn't matter</Pane>
    <Illus x={1640} y={190} t="illustration" />
  </>;
};

// ================================================================ S0203 Pause: closed or open?
const Tally: React.FC<{x: number; y: number; n: number; p: number; c: string}> = ({x, y, n: N, p, c}) => {
  const shown = Math.round(N * p), groups = Math.ceil(shown / 5);
  return <g>{Array.from({length: groups}, (_, g) => {
    const k = Math.min(5, shown - g * 5), gx = x + g * 28;
    return <g key={g}>{Array.from({length: Math.min(4, k)}, (_, j) => <line key={j} x1={gx + j * 6} x2={gx + j * 6 + 1} y1={y} y2={y + 34} stroke={c} strokeWidth={3} strokeLinecap="round" />)}
      {k === 5 ? <line x1={gx - 4} x2={gx + 24} y1={y + 28} y2={y + 6} stroke={c} strokeWidth={3} strokeLinecap="round" /> : null}</g>;
  })}</g>;
};
export const S0203: React.FC = () => {
  const S = useS();
  const st = V.status, words = st.values as string[];
  const box = (i: number) => ez(S, 'words', 14, i * 8);
  return <>
    <H>Your turn: closed or open?</H>
    <In at="t0" d={8} x={100} y={260} from="left"><T s={36} w={700}>{V.orders_n} orders · <span style={{fontFamily: MONO, color: C.film}}>status</span></T></In>
    <Svg>
      {words.map((w, i) => { const y = 380 + i * 110; return <g key={w} opacity={box(i)}>
        <rect x={140} y={y} width={56} height={56} rx={6} fill={C.paper} stroke={C.ink} strokeWidth={4} />
        <path d={`M ${150} ${y + 28} l 14 16 l 26 -34`} fill="none" stroke={C.blueInk} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={li(S, 'words', 8, 10 + i * 8)} />
        <text x={226} y={y + 42} fontFamily={MONO} fontWeight={700} fontSize={36} fill={C.text}>{w}</text>
        <Tally x={420} y={y + 10} n={st.counts[w]} p={ez(S, 'words', 40, 12 + i * 8)} c={C.paper} />
        <text x={1050} y={y + 40} fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.dim} opacity={li(S, 'words', 10, 50 + i * 8)}>{st.counts[w]}</text>
      </g>; })}
      {/* the brace: list the three words */}
      <g opacity={li(S, 'list', 12)}>
        <path d="M 100 380 q -30 0 -30 30 v 120 q 0 30 -24 36 q 24 6 24 36 v 120 q 0 30 30 30" fill="none" stroke={C.gold} strokeWidth={5} transform="translate(0,0)" />
        <text x={1200} y={500} fontFamily={FONT} fontWeight={800} fontSize={36} fill={C.gold}>list the three words?</text>
      </g>
      {/* the open-ended box */}
      <g opacity={li(S, 'open', 12)}>
        <path d="M 200 760 H 140 V 816 H 200" fill="none" stroke={C.film} strokeWidth={4} />
        <line x1={200} x2={1120} y1={760} y2={760} stroke={C.film} strokeWidth={4} strokeDasharray="14 12" />
        <line x1={200} x2={1120} y1={816} y2={816} stroke={C.film} strokeWidth={4} strokeDasharray="14 12" />
        <text x={226} y={800} fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.film}>any string …</text>
        <text x={1200} y={800} fontFamily={FONT} fontWeight={800} fontSize={36} fill={C.film}>or leave it open?</text>
      </g>
    </Svg>
    <Pane at="open" d={30} x={1200} y={880} w={620} s={30}>which is the shorter description?</Pane>
    <Ring x={1700} y={330} />
  </>;
};

// ================================================================ S0204 Answer: closed, by a long way
const PXB = 0.6; // px per bit
export const S0204: React.FC = () => {
  const S = useS();
  const st = V.status, model = st.model_bits, closedData = st.closed - st.model_bits;
  const DX = 320; // where the tapes leave the dispenser
  // closed: amber (the three words) then slate (a choice of one in three per order)
  const ca = model * PXB * ez(S, 'model', 24), cb = closedData * PXB * ez(S, 'pick', 30);
  // open: slate only, spelled out; it keeps coming after the closed tape stops
  const openLen = st.open * PXB, op = clamp01(since(S, 'spell') / 40) * 0.12 + 0.88 * smooth(clamp01(since(S, 'open') / 120));
  const ol = openLen * (S.on('spell') ? op : 0);
  // the camera follows the open tape's end once it leaves the frame
  const pan = Math.max(0, DX + ol - 1450);
  const back = ez(S, 'enum', 30);
  const camX = pan * (1 - back);
  return <>
    <H>Answer: closed, by a long way</H>
    {/* the dispenser stays on the desk at the left; it scrolls away with the camera */}
    <div style={{position: 'absolute', left: 140 - camX, top: 420, width: 180, height: 420, background: `linear-gradient(180deg, ${C.brass}, #8a6d2c)`, borderRadius: 18, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', left: 30, top: 30, width: 120, height: 120, borderRadius: 60, background: '#5a4423', border: '6px solid #e9c97a'}} />
      <div style={{position: 'absolute', left: 30, top: 250, width: 120, height: 120, borderRadius: 60, background: '#5a4423', border: '6px solid #e9c97a'}} />
    </div>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${-camX}px)`}}>
      <Svg>
        <Tape x={DX} y={470} a={ca} b={cb} h={52} label={S.on('model') ? 'closed' : undefined} right={S.on('closed') ? `${n(Math.round(st.closed))} bits` : undefined} />
        {S.on('model') ? <text x={DX + 16} y={570} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.gold} opacity={li(S, 'model', 10, 10)}>the three words: {Math.round(model)} bits</text> : null}
        {S.on('pick') ? <text x={DX + 16} y={606} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.slate} opacity={li(S, 'pick', 10, 14)}>under 2 bits an order</text> : null}
        <Tape x={DX} y={700} a={0} b={ol} h={52} label={S.on('spell') ? 'open' : undefined} right={S.on('open', 110) ? `${n(Math.round(st.open))} bits` : undefined} />
        {S.on('spell') ? <text x={DX + 16} y={800} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.slate} opacity={li(S, 'spell', 10)}>every word spelled out, in every order</text> : null}
      </Svg>
    </div>
    <Code at="enum" x={560} y={880} w={1000} s={28} text={`"status": {"enum": ${js(st.values)}, "type": "string"}`} />
  </>;
};
