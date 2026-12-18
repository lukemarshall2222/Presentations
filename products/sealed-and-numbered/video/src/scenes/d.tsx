// Locked and sealed (S0501 to S0506).
import React, {useLayoutEffect, useMemo} from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {useThree} from '@react-three/fiber';
import {C, FONT, MONO, HAND, H, Svg, rgba, rnd, useS, In, Ring} from '../kit';
import {Illus, Fx} from '../fx';
import {V, n} from '../values';
import {Defs, Sky, Water, Harbour, Ship, Raider, Tug, PaperLabel, worldT, lerp, clamp01, smooth, since} from '../world';
import {Pane, Order, KnotCord} from '../motifs';
import {Stage3D, THREE, bakeMatter, snapAt, Matter} from '../lib3d';

const sup = (s: string) => <sup style={{fontSize: '0.62em'}}>{s}</sup>;

// ================================================================ S0501 A sum is not a seal
export const S0501: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const R = V.raider;
  const HX = 520, MX = 960, SX = 1420, OY = 700;
  // first crossing: harbour to mid-sea, the raider's visit, then on to the ship
  const go1 = smooth(clamp01((S.f - S.at('t0', 8)) / Math.max(1, S.at('raider') - S.at('t0', 8))));
  const on1At = (f: number) => smooth(clamp01((f - S.at('redo', 26)) / 40));
  const on1 = on1At(S.f);
  const rew = S.on('enc') ? smooth(clamp01(since(S, 'enc') / 24)) : 0;
  const run2 = S.on('enc');
  const go2 = smooth(clamp01((S.f - S.at('sig', 22)) / Math.max(1, S.at('both', -8) - S.at('sig', 22))));
  let ox: number;
  if (!run2) ox = on1 > 0 ? lerp(MX, SX, on1) : lerp(HX, MX, go1);
  else ox = rew < 1 ? lerp(lerp(MX, SX, on1At(S.at('enc'))), HX, rew) : lerp(HX, MX, go2);
  const oy = OY + Math.sin(t / 14) * 4;
  // what is written on the order
  const changed = !run2 ? S.on('raider', 40) : S.on('both', 8);
  const sumRedone = !run2 ? S.on('redo', 6) : S.on('both', 24);
  const lines = [changed ? R.after : R.before, `sum: ${sumRedone ? R.sum_after : R.sum_before}`];
  // the raider comes alongside, works, slips away
  const rv = (cIn: string | number, dIn: number, cOut: string | number, dOut: number) => {
    const a = smooth(clamp01((S.f - S.at(cIn, dIn)) / 30)), b = smooth(clamp01((S.f - S.at(cOut, dOut)) / 34));
    return {x: lerp(lerp(1500, MX + 280, a), MX - 260, b), y: lerp(lerp(1110, 905, a), 1150, b), o: a > 0 && b < 1 ? 1 : 0};
  };
  const rd = !run2 ? rv('raider', 0, 'redo', 20) : rv('both', -34, 'both', 54);
  const seal = run2 ? S.ease('sig', 16) : 0;
  const retie = run2 ? clamp01(since(S, 'both', 8) / 34) : 0;
  const cracked = run2 && S.on('both', 44);
  const okTick = !run2 && S.on('redo', 68);
  return <>
    <Svg>
      <Defs />
      <Sky h={600} />
      <Water h={600} t={t} />
      <Harbour x={330} y={900} s={0.72} breakwater={false} />
      <Ship x={1720} y={910} s={0.9} t={t} />
      {rd.o ? <Raider x={rd.x} y={rd.y} s={0.8} /> : null}
      <Order x={ox} y={oy} w={380} h={230} lines={lines} size={32} cord={run2} seal={seal} sealState={cracked ? 'cracked' : 'ok'}>
        {run2 ? <KnotCord x={-150} y={115 - 40} s={0.38} show={9} hex={R.digest_before + R.digest_after} to={R.digest_after + R.digest_before} retie={retie} labels={false} color="#c9b48a" diffColor={C.red} /> : null}
      </Order>
      {/* the ship checks the total: green */}
      {okTick ? <g opacity={S.lin('redo', 10, 68)}>
        <circle cx={SX + 150} cy={oy - 120} r={34} fill={C.green} stroke="#0b1118" strokeWidth={3} />
        <path d={`M ${SX + 134} ${oy - 120} l 11 12 l 22 -24`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g> : null}
      {cracked ? <circle cx={ox} cy={oy + 73} r={58 + 10 * S.sp('both', 44)} fill="none" stroke={C.red} strokeWidth={6} /> : null}
      {/* the rewind */}
      {rew > 0 && rew < 1 ? <g opacity={Math.sin(Math.PI * rew)}>
        <path d="M 940 340 l -40 30 l 40 30 Z M 990 340 l -40 30 l 40 30 Z" fill={C.text} />
      </g> : null}
    </Svg>
    <Pane at="redo" d={70} x={100} y={250} s={30}>checksums catch accidents, not raiders</Pane>
    <Pane at="enc" x={100} y={316} s={30}><b>encryption</b>: nobody can read it</Pane>
    <Pane at="auth" x={100} y={382} s={30}><b>authentication</b>: you know who sent it</Pane>
    <Pane at="sig" x={100} y={448} s={30}><b>signature</b>: a hash, locked with the sender's key</Pane>
    <Pane at="clones" x={100} y={514} s={30}><b>clones</b>: one serial number, seen too often</Pane>
    <H at="t0">A sum is not a seal</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0502 Lock what matters
const SHEET = {x: 120, y: 330, w: 640, h: 560};
const SHEET_LINES: [string, boolean][] = [['wind', false], ['sea state', false], ['position', true], ['course', true], ['fuel', false], ['speed', false]];
const scribble = (x: number, y: number, w: number, seed: string) => {
  let d = `M ${x} ${y}`;
  for (let k = 1; k <= 14; k++) d += ` q ${w / 28} ${(rnd(seed + k) - 0.5) * 26} ${w / 14} ${(rnd(seed + 'b' + k) - 0.5) * 6}`;
  return d;
};
/** The order sheet; red: whether the critical lines are drawn (in red ink). */
const OrderSheet: React.FC<{red: boolean; ox?: number; oy?: number}> = ({red, ox = 0, oy = 0}) => (
  <svg width={SHEET.w + 20} height={SHEET.h + 20} style={{position: 'absolute', left: ox, top: oy}}>
    <rect x={0} y={0} width={SHEET.w} height={SHEET.h} rx={8} fill="#efe6d2" stroke="#8d8574" strokeWidth={2} />
    <text x={30} y={56} fontFamily={FONT} fontWeight={800} fontSize={28} letterSpacing={4} fill="#6b5c3e">ORDER</text>
    <line x1={24} y1={76} x2={SHEET.w - 24} y2={76} stroke="#8d8574" strokeWidth={2} />
    {SHEET_LINES.map(([w, r], i) => (!r || red) ? <g key={w}>
      <text x={30} y={140 + i * 70} fontFamily={HAND} fontWeight={700} fontSize={36} fill={r ? '#c0182e' : '#1d2733'}>{w}</text>
      <path d={scribble(230, 128 + i * 70, 360, 'sc' + i)} stroke={r ? '#c0182e' : '#1d2733'} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g> : null)}
  </svg>
);
const CipherRow: React.FC<{x: number; y: number; p: number; seed: string}> = ({x, y, p, seed}) => (
  <g>{Array.from({length: 11}, (_, k) => {
    const q = clamp01(p * 14 - k);
    if (q <= 0) return null;
    return <g key={k} transform={`translate(${x + k * 50},${y - 30 * (1 - smooth(q))})`} opacity={q}>
      <rect x={0} y={-22} width={44} height={44} rx={5} fill="#1f3a52" stroke="#0b1118" strokeWidth={2} />
      {Array.from({length: 9}, (_, b) => rnd(seed + k + '-' + b) > 0.5 ? <rect key={b} x={6 + (b % 3) * 11} y={-16 + Math.floor(b / 3) * 11} width={9} height={9} fill={C.teal} /> : null)}
    </g>;
  })}</g>
);
const Counter: React.FC<{x: number; y: number; w: number; v: number; title: string; unit: string; o?: number; s?: number}> = ({x, y, w, v, title, unit, o = 1, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={0} y={0} width={w} height={210} rx={14} fill="url(#wBrass)" stroke="#3b2c10" strokeWidth={4} />
    <text x={w / 2} y={44} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#2a2015">{title}</text>
    <rect x={24} y={62} width={w - 48} height={96} rx={8} fill="#1a140c" />
    <text x={w / 2} y={132} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={64} fill={C.lamp}>{n(Math.round(v))}</text>
    <text x={w / 2} y={192} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill="#2a2015">{unit}</text>
  </g>
);
export const S0502: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const RS = V.rsa;
  const keyOn = S.on('crit') && !S.on('crit', 72);
  const keyed = S.on('crit');
  const fall = S.on('crit') ? clamp01(since(S, 'crit', 2) / 24) : 0;
  const ciph = S.on('crit', 14) ? clamp01(since(S, 'crit', 14) / 30) : 0;
  const chk = S.on('check') ? clamp01(since(S, 'check') / 20) : 0;
  const sgn = S.on('make') ? clamp01(since(S, 'make') / 54) : 0;
  const lift = S.ease('server', 24), sail = smooth(clamp01((S.f - S.at('server', 24)) / 60));
  const tugX = lerp(1250, 1560, sail);
  return <>
    <Svg>
      <Defs />
      <Water h={880} t={t} />
      <Harbour x={1900} y={960} s={0.5} breakwater={false} />
      <Tug x={tugX} y={960} s={1} />
      {/* the two counters; the heavy one is lifted onto the tug and taken to the harbour */}
      <Counter x={880} y={330} w={420} v={chk * RS.verify_mults} title="checking a signature" unit="multiplications" o={S.lin('check', 10)} />
      <Counter x={lerp(1360, tugX - 66, lift)} y={lerp(330, 838, lift)} w={460} v={sgn * RS.sign_mults} title="making one" unit={sgn >= 1 ? 'multiplications: about 3,000' : 'multiplications'} s={lerp(1, 0.3, lift)} o={S.lin('make', 10)} />
      {lift > 0 ? <g opacity={lift}>
        <rect x={1360} y={330} width={460} height={210} rx={14} fill="none" stroke={rgba(C.brass, 0.7)} strokeWidth={3} strokeDasharray="12 9" />
        <text x={1590} y={420} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.text}>making one:</text>
        <text x={1590} y={470} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.lamp}>about 3,000</text>
      </g> : null}
      {S.on('check') ? <text x={880} y={594} fontFamily={FONT} fontWeight={600} fontSize={24} fill={C.dim} opacity={S.lin('check', 10, 10) * (1 - lift)}>2048-bit public-key method, square-and-multiply</text> : null}
      {/* the sheet's backing: plain paper shows where the red ink is keyed out */}
      <rect x={SHEET.x} y={SHEET.y} width={SHEET.w} height={SHEET.h} rx={8} fill="#efe6d2" filter="url(#wShadow)" />
    </Svg>
    {keyOn
      ? <Fx x={SHEET.x} y={SHEET.y} w={SHEET.w + 20} h={SHEET.h + 20} effects={[colorKey({keyColor: '#c0182e', similarity: 0.14, smoothness: 0.06, spillSuppression: 0} as any)]}><OrderSheet red /></Fx>
      : <div style={{position: 'absolute', left: SHEET.x, top: SHEET.y}}><OrderSheet red={!keyed} /></div>}
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {/* the red lines drop out of the sheet */}
      {fall > 0 && fall < 1 ? [2, 3].map(i => <g key={i} transform={`translate(0,${fall * 90})`} opacity={1 - fall}>
        <text x={SHEET.x + 30} y={SHEET.y + 140 + i * 70} fontFamily={HAND} fontWeight={700} fontSize={36} fill="#c0182e">{SHEET_LINES[i][0]}</text>
        <path d={scribble(SHEET.x + 230, SHEET.y + 128 + i * 70, 360, 'sc' + i)} stroke="#c0182e" strokeWidth={4} fill="none" />
      </g>) : null}
      {ciph > 0 ? [2, 3].map(i => <CipherRow key={i} x={SHEET.x + 34} y={SHEET.y + 128 + i * 70} p={ciph} seed={'cr' + i} />) : null}
    </svg>
    <Pane at="hw" x={100} y={250} s={30}>check for crypto hardware first</Pane>
    <Pane at="crit" x={880} y={650} s={30} border={C.teal}>or encrypt only the critical fields</Pane>
    <H at="t0">Lock what matters</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0503 Pause: how long to try every key?
/** A ring of keys hanging from a hook; origin at the hook's point. */
export const KeyRing: React.FC<{x: number; y: number; s?: number; o?: number; count?: number}> = ({x, y, s = 1, o = 1, count = 9}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M 0 -150 L 0 -40 Q 0 -6 -26 -6 Q -46 -6 -46 -26" fill="none" stroke="#8a97a3" strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={60} r={64} fill="none" stroke="url(#wBrass)" strokeWidth={10} />
    {Array.from({length: count}, (_, i) => {
      const a = 196 + (i / (count - 1)) * 148, r = (a * Math.PI) / 180;
      const px = Math.cos(r) * 64, py = 60 - Math.sin(r) * 64;
      return <g key={i} transform={`translate(${px},${py}) rotate(${(a - 270) * 1.25 + (rnd('kr' + i) - 0.5) * 8})`}>
        <circle cx={0} cy={22} r={16} fill={i % 3 ? '#c9a13b' : '#b9bfc6'} stroke="#3b2c10" strokeWidth={2.5} />
        <circle cx={0} cy={22} r={6} fill="#0e1b2a" />
        <rect x={-5} y={36} width={10} height={96} rx={3} fill={i % 3 ? '#c9a13b' : '#b9bfc6'} stroke="#3b2c10" strokeWidth={2} />
        {[0, 1, 2].map(k => <rect key={k} x={5} y={96 + k * 12 + (rnd('kt' + i + k) * 4)} width={8 + rnd('kw' + i + k) * 10} height={7} fill={i % 3 ? '#c9a13b' : '#b9bfc6'} stroke="#3b2c10" strokeWidth={1.5} />)}
      </g>;
    })}
  </g>
);
export const S0503: React.FC = () => {
  const S = useS();
  return <>
    <Svg>
      <Defs />
      <rect x={560} y={300} width={400} height={18} rx={4} fill="#5b4126" />
      <KeyRing x={760} y={470} s={1.3} o={S.lin('t0', 14)} />
      {S.on('k56') ? <g opacity={S.lin('k56', 12)}>
        <rect x={1060} y={500} width={330} height={150} rx={14} fill="url(#wBrass)" stroke="#3b2c10" strokeWidth={4} />
        <rect x={1084} y={522} width={282} height={106} rx={8} fill="#1a140c" />
        <text x={1225} y={598} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={58} fill={C.lamp}>2<tspan dy={-26} fontSize={36}>56</tspan><tspan dy={26}> keys</tspan></text>
      </g> : null}
    </Svg>
    <Pane at="k56" x={100} y={250} s={32}>a 56-bit key</Pane>
    <Pane at="rate" x={100} y={322} s={32}>a trillion guesses a second</Pane>
    <Illus x={1600} y={40} at="rate" t="for example" />
    <Ring x={1680} y={830} r={78} />
    <H at="t0">Pause: how long to try every key?</H>
  </>;
};

// ================================================================ S0504 Answer: about twenty hours
// Three heaps of grains at three scales: the harbour basin of key grains (2^56), a beach whose grains are each
// a harbour, and an ocean whose grains are each a beach. The camera's distance runs on a log scale.
const LV = {
  A: {r: 0.032, mound: 12},     // key grains in the harbour basin; the basin sits on top of the beach's mound
  B: {r: 1.0, R: 70, top: 12},  // beach: grains the size of the harbour
  C: {r: 75, sp: 165, R: 9000}, // ocean: grains the size of the beach
};
type Inst = {pos: Float32Array; col: Float32Array; s: Float32Array; n: number};
const mkInst = (pts: [number, number, number, number, number][]): Inst => {
  const N = pts.length, pos = new Float32Array(N * 3), col = new Float32Array(N), s = new Float32Array(N);
  pts.forEach(([x, y, z, c, sc], i) => { pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; col[i] = c; s[i] = sc; });
  return {pos, col, s, n: N};
};
const buildGrains = () => {
  // A: basin 2.0 x 1.2, heaped above its rim; sorted bottom-up so emptying removes the top first
  const a: [number, number, number, number, number][] = [];
  const st = 0.062;
  for (let x = -0.96; x <= 0.961; x += st) for (let z = -0.56; z <= 0.561; z += st) {
    const m = 1 - (x / 1.02) ** 2 - (z / 0.62) ** 2;
    const h = 0.32 + 0.3 * Math.max(0, m);
    for (let y = 0.03; y < h; y += 0.055) a.push([x + (rnd(`ax${x}${z}${y}`) - 0.5) * 0.02, y + LV.A.mound, z + (rnd(`az${x}${z}${y}`) - 0.5) * 0.02, rnd(`ac${x}${z}${y}`), 0.8 + rnd(`as${x}${z}${y}`) * 0.4]);
  }
  a.sort((p, q) => p[1] - q[1]);
  // B: the beach, a mound of grains each the size of the harbour; a gap at the top where the harbour sits
  const b: [number, number, number, number, number][] = [];
  const sb = 2.15;
  for (let x = -LV.B.R; x <= LV.B.R; x += sb) for (let z = -LV.B.R; z <= LV.B.R; z += sb) {
    const r = Math.hypot(x, z); if (r > LV.B.R) continue;
    const top = LV.B.top * (1 - (r / LV.B.R) ** 2);
    for (let y = Math.max(0, top - 4.3); y <= top; y += 2.1) {
      if (Math.abs(x) < 1.8 && Math.abs(z) < 1.4 && y > top - 2.2) continue;
      b.push([x + (rnd(`bx${x}${z}${y}`) - 0.5) * 0.6, y, z + (rnd(`bz${x}${z}${y}`) - 0.5) * 0.6, rnd(`bc${x}${z}${y}`), 0.8 + rnd(`bs${x}${z}${y}`) * 0.4]);
    }
  }
  // C: the ocean, one layer of grains each the size of the beach, stretching away from the beach at its edge
  const c: [number, number, number, number, number][] = [];
  for (let x = -LV.C.R; x <= LV.C.R; x += LV.C.sp) for (let z = 120; z >= -LV.C.R * 1.6; z -= LV.C.sp) {
    if (Math.hypot(x, z) < 150) continue;
    c.push([x + (rnd(`cx${x}${z}`) - 0.5) * 60, 0, z + (rnd(`cz${x}${z}`) - 0.5) * 60, rnd(`cc${x}${z}`), 0.75 + rnd(`cs${x}${z}`) * 0.5]);
  }
  return {A: mkInst(a), B: mkInst(b), C: mkInst(c)};
};
const GRAINS = {v: null as ReturnType<typeof buildGrains> | null};
const grains = () => (GRAINS.v ||= buildGrains());

/** grow 0..1 raises the grains from nothing, outward from the middle (rMax: the heap's radius). */
const Grains: React.FC<{d: Inst; r: number; count: number; o: number; base: string; hi?: number; grow?: number; rMax?: number}> = ({d, r, count, o, base, hi = -1, grow = 1, rMax = 1}) => {
  const geo = useMemo(() => new THREE.IcosahedronGeometry(r, 0), [r]);
  const mesh = React.useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = mesh.current; if (!m) return;
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), Sc = new THREE.Vector3(), col = new THREE.Color(), b = new THREE.Color(base);
    for (let i = 0; i < d.n; i++) {
      E.set(d.col[i] * 6, d.col[i] * 11, d.col[i] * 3); Q.setFromEuler(E);
      P.set(d.pos[i * 3], d.pos[i * 3 + 1], d.pos[i * 3 + 2]);
      const g = grow >= 1 ? 1 : smooth(clamp01(grow * 2.2 - 1.2 * Math.min(1, Math.hypot(d.pos[i * 3], d.pos[i * 3 + 2]) / rMax)));
      Sc.setScalar(d.s[i] * Math.max(1e-4, g));
      M.compose(P, Q, Sc); m.setMatrixAt(i, M);
      col.copy(b).offsetHSL((d.col[i] - 0.5) * 0.04, 0, (d.col[i] - 0.5) * 0.18); if (i === hi) col.set('#ffffff');
      m.setColorAt(i, col);
    }
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [d, hi, grow]);
  useLayoutEffect(() => { if (mesh.current) mesh.current.count = count; });
  return <instancedMesh ref={mesh} args={[geo, undefined, d.n]} frustumCulled={false} visible={o > 0.01 && count > 0}>
    <meshStandardMaterial color="#ffffff" metalness={0.55} roughness={0.38} transparent={o < 1} opacity={o} />
  </instancedMesh>;
};
const LogCam: React.FC<{D: number; look: [number, number, number]; dir: [number, number, number]; fog: [number, number]}> = ({D, look, dir, fog}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const scene = useThree((s) => s.scene);
  useLayoutEffect(() => {
    const l = Math.hypot(...dir);
    camera.position.set(look[0] + dir[0] / l * D, look[1] + dir[1] / l * D, look[2] + dir[2] / l * D);
    camera.near = D * 0.02; camera.far = D * 60; camera.fov = 40;
    camera.lookAt(...look); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    scene.fog = new THREE.Fog('#0e1b2a', fog[0], fog[1]);
  });
  return null;
};
const Basin: React.FC<{y: number; o: number; flow: number; pumping: boolean}> = ({y, o, flow, pumping}) => (
  <group position={[0, y, 0]} visible={o > 0.01}>
    {/* quay stones round the basin, and its floor */}
    <mesh position={[0, -0.03, 0]}><boxGeometry args={[2.1, 0.06, 1.3]} /><meshStandardMaterial color="#3b4652" /></mesh>
    {[[0, 0.18, 0.75, 2.7, 0.36, 0.2], [0, 0.18, -0.75, 2.7, 0.36, 0.2], [1.25, 0.18, 0, 0.2, 0.36, 1.3], [-1.25, 0.18, 0, 0.2, 0.36, 1.3]].map(([x, yy, z, w, h, d], i) =>
      <mesh key={i} position={[x, yy, z]}><boxGeometry args={[w, h, d]} /><meshStandardMaterial color="#6b7886" roughness={0.9} /></mesh>)}
    {/* the pump house and its pipe */}
    <mesh position={[1.62, 0.22, 0.1]}><boxGeometry args={[0.42, 0.44, 0.42]} /><meshStandardMaterial color="#5f6f7e" /></mesh>
    <mesh position={[1.62, 0.5, 0.1]} rotation={[0, 0, 0]}><coneGeometry args={[0.33, 0.16, 4]} /><meshStandardMaterial color="#2a333d" /></mesh>
    <mesh position={[0.85, 0.5, 0.1]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.04, 0.04, 1.3, 12]} /><meshStandardMaterial color="#9fb0bf" metalness={0.6} roughness={0.3} /></mesh>
    {pumping ? Array.from({length: 6}, (_, k) => { const u = ((flow + k / 6) % 1); return <mesh key={k} position={[0.25 + u * 1.25, 0.5, 0.1]}><sphereGeometry args={[0.028, 10, 8]} /><meshBasicMaterial color="#ffd27a" /></mesh>; }) : null}
  </group>
);
export const S0504: React.FC = () => {
  const S = useS();
  const BR = V.brute;
  const G = grains();
  // the camera: from one grain, out to the harbour; later out to the beach, then the ocean
  const lg = (a: number, b: number, p: number) => Math.exp(lerp(Math.log(a), Math.log(b), smooth(p)));
  const p0 = clamp01((S.f - S.at('t0', 12)) / 34);
  const p1 = clamp01((S.f - S.at('dbl', 4)) / Math.max(30, S.at('k128') - S.at('dbl', 4)));
  const p2 = clamp01((S.f - S.at('k128', 4)) / 66);
  const D = p2 > 0 ? lg(260, 7000, p2) : p1 > 0 ? lg(3.3, 260, p1) : lg(0.5, 3.3, p0);
  const look: [number, number, number] = [0, lerp(LV.A.mound + 0.64, LV.A.mound * 0.5, smooth(clamp01((Math.log(D) - Math.log(30)) / (Math.log(2000) - Math.log(30))))), 0];
  // the pump empties the harbour while the clock runs to 20 hours
  const e0 = S.at('t0', 40), e1 = Math.max(e0 + 40, S.at('avg', 46));
  const empty = clamp01((S.f - e0) / (e1 - e0));
  const hours = empty * BR.t56_h;
  const countA = Math.round(G.A.n * (1 - 0.94 * empty));
  const oA = 1 - clamp01((D - 30) / 40), oB = clamp01((D - 7) / 10), oC = clamp01((D - 700) / 900);
  const ringOn = S.f < S.at('t0', 12);
  const lbl = (D: number, a: number, b: number) => clamp01((D - a) / (a * 0.3)) * (1 - clamp01((D - b) / (b * 0.3)));
  return <>
    <Stage3D p={[0, 14, 6]} shadows={false}>
      <LogCam D={D} look={look} dir={[0, 0.62, 1]} fog={D > 400 ? [D * lerp(1.6, 0.9, oC), D * lerp(9, 1.45, oC)] : [D * 1.6, D * 9]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} visible={oB > 0.01}><planeGeometry args={[400000, 400000]} /><meshStandardMaterial color="#123049" roughness={0.6} transparent opacity={oB} /></mesh>
      <ambientLight intensity={0.5} />
      <Grains d={G.A} r={LV.A.r} count={countA} o={oA} base="#d8b04a" hi={ringOn ? G.A.n - 1 : -1} />
      <Basin y={LV.A.mound} o={oA} flow={S.f / 30} pumping={empty > 0 && empty < 1} />
      <Grains d={G.B} r={LV.B.r} count={G.B.n} o={oB > 0 ? 1 : 0} grow={oB} rMax={LV.B.R} base="#caa04a" />
      <Grains d={G.C} r={LV.C.r} count={G.C.n} o={oC > 0 ? 1 : 0} grow={oC} rMax={LV.C.R} base="#b8923f" />
    </Stage3D>
    {/* the key ring from the question shrinks into one grain */}
    {S.f < S.at('t0', 16) ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Defs />
      <KeyRing x={960} y={lerp(470, 540, smooth(clamp01(since(S, 't0') / 14)))} s={lerp(1.3, 0.05, smooth(clamp01(since(S, 't0') / 14)))} o={1 - clamp01((since(S, 't0') - 8) / 8)} />
    </svg> : null}
    {/* the clock */}
    {S.on('t0', 30) ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('t0', 10, 30) * (1 - clamp01((D - 40) / 60))}}>
      <circle cx={1700} cy={360} r={96} fill={C.paper} stroke="url(#wBrass)" strokeWidth={10} />
      {Array.from({length: 20}, (_, i) => <line key={i} x1={1700} y1={276} x2={1700} y2={i % 5 ? 288 : 298} stroke={C.ink} strokeWidth={i % 5 ? 2 : 4} transform={`rotate(${i * 18} 1700 360)`} />)}
      <path d={`M 1700 360 L 1700 284 A 76 76 0 ${hours > 10 ? 1 : 0} 1 ${1700 + Math.sin(hours / 20 * 2 * Math.PI) * 76} ${360 - Math.cos(hours / 20 * 2 * Math.PI) * 76} Z`} fill={rgba(C.brass, 0.45)} />
      <line x1={1700} y1={360} x2={1700 + Math.sin(hours / 20 * 2 * Math.PI) * 70} y2={360 - Math.cos(hours / 20 * 2 * Math.PI) * 70} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
      <circle cx={1700} cy={360} r={8} fill={C.ink} />
      <rect x={1630} y={474} width={140} height={50} rx={10} fill="rgba(8,16,26,0.86)" />
      <text x={1700} y={510} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}>{Math.floor(hours)} h</text>
    </svg> : null}
    {/* scale labels */}
    {oA > 0 && S.on('t0', 34) ? <div style={{position: 'absolute', left: 860, top: 760, opacity: S.lin('t0', 10, 34) * lbl(D, 2.2, 12), fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.text, background: 'rgba(8,16,26,0.86)', borderRadius: 10, padding: '6px 16px', whiteSpace: 'nowrap'}}>2{sup('56')} keys</div> : null}
    {p1 > 0.6 && p2 < 0.3 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: clamp01((p1 - 0.6) * 5) * (1 - clamp01(p2 * 4))}}><circle cx={960} cy={540} r={34} fill="none" stroke={C.text} strokeWidth={4} /><line x1={986} y1={516} x2={1060} y2={450} stroke={C.text} strokeWidth={3} /></svg> : null}
    {p1 > 0.6 && p2 < 0.3 ? <div style={{position: 'absolute', left: 1066, top: 412, opacity: clamp01((p1 - 0.6) * 5) * (1 - clamp01(p2 * 4)), fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.text, background: 'rgba(8,16,26,0.86)', borderRadius: 10, padding: '6px 16px', whiteSpace: 'nowrap'}}>the harbour, one grain of the beach</div> : null}
    {p2 > 0.7 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: clamp01((p2 - 0.7) * 4)}}><circle cx={960} cy={540} r={30} fill="none" stroke={C.text} strokeWidth={4} /><line x1={984} y1={518} x2={1060} y2={450} stroke={C.text} strokeWidth={3} /></svg> : null}
    {p2 > 0.7 ? <div style={{position: 'absolute', left: 1066, top: 412, opacity: clamp01((p2 - 0.7) * 4), fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.text, background: 'rgba(8,16,26,0.86)', borderRadius: 10, padding: '6px 16px', whiteSpace: 'nowrap'}}>the beach, one grain of the ocean</div> : null}
    {p2 > 0.85 ? <div style={{position: 'absolute', left: 860, top: 300, opacity: clamp01((p2 - 0.85) * 6), fontFamily: FONT, fontWeight: 800, fontSize: 48, color: C.lamp, background: 'rgba(8,16,26,0.86)', borderRadius: 12, padding: '6px 22px', whiteSpace: 'nowrap'}}>2{sup('128')} keys</div> : null}
    <Pane at="t0" d={30} x={100} y={250} s={30}><span>2{sup('56')} ÷ 10{sup('12')} a second = {n(BR.t56_s)} s ≈ <b style={{color: C.lamp}}>{BR.t56_h} hours</b></span></Pane>
    <Pane at="avg" x={100} y={322} s={28} c={C.dim}>{BR.t56_avg_h} hours on average</Pane>
    <Pane at="dbl" x={100} y={900} s={30}>each extra bit doubles it</Pane>
    <Pane at="k128" x={100} y={966} s={30}>128 bits: <b style={{color: C.lamp}}>{BR.t128_years.split(' × ')[0]} × 10{sup(BR.t128_years.split('^')[1])} years</b></Pane>
    {p2 > 0.5 ? <Illus x={1560} y={980} t="not to scale" /> : null}
    <H at="t0">Answer: about twenty hours</H>
  </>;
};

// ================================================================ S0505 The weakest link
const CH = {N: 18, L: 72, anchor: [300, 968] as [number, number], ship0: [880, 560] as [number, number], taut: 1490, surf: 560};
const LINK_LABEL: Record<number, string> = {3: '128-bit key', 7: 'read-protected chip', 11: 'signed updates', 15: 'key in an email'};
const RUSTY = 15;
const bakeChain = (k0: number, k1: number, kc: number, frames: number) => {
  // ship path: steady, then pushed by the rising wind until the chain is nearly straight; after the cut it drifts away
  const shipX = (k: number) => k < k0 ? CH.ship0[0] : k < kc ? lerp(CH.ship0[0], CH.taut, smooth(clamp01((k - k0) / (k1 - k0)))) : CH.taut + (k - kc) * 4 + (k - kc) ** 2 * 0.03;
  // initial positions along a sagging curve whose length is the chain's
  const [ax, ay] = CH.anchor, [sx, sy] = CH.ship0, len = CH.N * CH.L;
  // slack chain: along the seabed from the anchor to xs, then straight up and back to the ship
  const curve = (xs: number) => { const pts: [number, number][] = []; for (let i = 0; i <= 200; i++) pts.push([lerp(ax, xs, i / 200), ay]); for (let i = 1; i <= 200; i++) pts.push([lerp(xs, sx, i / 200), lerp(ay, sy, i / 200)]); return pts; };
  const arc = (p: [number, number][]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
  let lo = ax, hi = ax + len; for (let it = 0; it < 40; it++) { const m = (lo + hi) / 2; if (arc(curve(m)) < len) lo = m; else hi = m; }
  const pts = curve(lo), cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const at = (s: number) => { let i = cum.findIndex(c => c >= s); if (i < 0) i = cum.length - 1; if (i < 1) i = 1; const u = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; };
  let cut: Matter.Constraint | null = null, shipC: Matter.Constraint | null = null, eng: Matter.Engine | null = null;
  const snaps = bakeMatter(frames, (e) => {
    eng = e;
    e.gravity.y = 0.6;
    const links: Matter.Body[] = [];
    for (let i = 0; i < CH.N; i++) {
      const [x0, y0] = at(i * CH.L), [x1, y1] = at((i + 1) * CH.L);
      const b = Matter.Bodies.rectangle((x0 + x1) / 2, (y0 + y1) / 2, CH.L, 16, {frictionAir: 0.06, density: 0.004, collisionFilter: {group: -1}});
      Matter.Body.setAngle(b, Math.atan2(y1 - y0, x1 - x0));
      links.push(b);
    }
    // constraint offsets are given in world orientation at creation, so turn them with each link
    const end = (b: Matter.Body, sgn: number) => ({x: sgn * Math.cos(b.angle) * CH.L / 2, y: sgn * Math.sin(b.angle) * CH.L / 2});
    const cons: Matter.Constraint[] = [Matter.Constraint.create({pointA: {x: ax, y: ay}, bodyB: links[0], pointB: end(links[0], -1), length: 0, stiffness: 1})];
    for (let i = 0; i < CH.N - 1; i++) {
      const c = Matter.Constraint.create({bodyA: links[i], pointA: end(links[i], 1), bodyB: links[i + 1], pointB: end(links[i + 1], -1), length: 0, stiffness: 0.95});
      cons.push(c); if (i === RUSTY) cut = c;
    }
    shipC = Matter.Constraint.create({pointA: {x: sx, y: sy}, bodyB: links[CH.N - 1], pointB: end(links[CH.N - 1], 1), length: 0, stiffness: 1});
    const seabed = Matter.Bodies.rectangle(960, CH.anchor[1] + 29, 2400, 40, {isStatic: true});
    Matter.Composite.add(e.world, [...links, ...cons, shipC, seabed]);
    return {track: links, each: (k: number) => {
      shipC!.pointA = {x: shipX(k), y: CH.surf};
      if (k === kc && cut) Matter.Composite.remove(eng!.world, cut);
    }};
  });
  return {snaps, shipX};
};
export const S0505: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const k0 = Math.round(S.at('micro')), k1 = Math.round(S.at('guest', 20)), kc = Math.round(S.at('weak', 6));
  const B = useMemo(() => bakeChain(k0, k1, kc, Math.round(S.dur) + 2), [k0, k1, kc]);
  const sn = snapAt(B.snaps, S.f);
  const wind = S.f < k0 ? 0 : S.f < kc ? clamp01((S.f - k0) / (k1 - k0)) : 1;
  const shipX = B.shipX(S.f);
  const broken = S.f >= kc;
  return <>
    <Svg>
      <Defs />
      <Sky h={CH.surf} />
      {/* under the surface: dark water down to the seabed */}
      <rect x={0} y={CH.surf} width={1920} height={1080 - CH.surf} fill="#0b2233" />
      <rect x={0} y={CH.surf} width={1920} height={1080 - CH.surf} fill="url(#wSea)" opacity={0.6} />
      <path d={`M 0 ${CH.anchor[1] + 6} Q 480 ${CH.anchor[1] - 14} 960 ${CH.anchor[1] + 4} T 1920 ${CH.anchor[1]} L 1920 1080 L 0 1080 Z`} fill="#3b3a32" />
      {/* the wind: streaks over the water, more of them as it rises */}
      {Array.from({length: 22}, (_, i) => {
        const on = rnd('w' + i) < wind; if (!on) return null;
        const y = 360 + rnd('wy' + i) * 170, sp = 14 + rnd('ws' + i) * 10, x = ((rnd('wx' + i) * 2200 + (S.f - k0) * sp) % 2300) - 200;
        return <line key={i} x1={x} y1={y} x2={x + 90 + rnd('wl' + i) * 80} y2={y} stroke="#cfe0ee" strokeWidth={2.5} opacity={0.35} strokeLinecap="round" />;
      })}
      {/* the anchor */}
      <g transform={`translate(${CH.anchor[0]},${CH.anchor[1]})`}>
        <path d="M 0 -6 L 0 40 M -44 14 Q 0 70 44 14" stroke="#5f6f7e" strokeWidth={14} fill="none" strokeLinecap="round" />
        <circle cx={0} cy={-10} r={12} fill="none" stroke="#5f6f7e" strokeWidth={7} />
      </g>
      {/* the chain */}
      {sn.map((b, i) => {
        const rusty = i === RUSTY, strong = !!LINK_LABEL[i] && !rusty;
        return <g key={i} transform={`translate(${b.x},${b.y}) rotate(${b.a * 180 / Math.PI})`}>
          {rusty && broken
            ? <path d={`M ${CH.L / 2 - 4} -10 A 26 12 0 1 0 ${CH.L / 2 - 4} 10`} fill="none" stroke="#a0522d" strokeWidth={5} strokeLinecap="round" />
            : <ellipse cx={0} cy={0} rx={CH.L / 2 + 2} ry={rusty ? 11 : 15} fill="none" stroke={rusty ? '#a0522d' : strong ? '#c9d3dc' : '#7d8a96'} strokeWidth={rusty ? 4 : strong ? 11 : 8} strokeDasharray={rusty ? '9 4' : undefined} />}
        </g>;
      })}
      <Water h={CH.surf} y1={CH.surf + 26} t={t} />
      <Ship x={shipX + 140 * 0.9} y={CH.surf + 8} s={0.9} t={t} />
      {/* labels on four links */}
      {Object.entries(LINK_LABEL).map(([k, w]) => {
        const b = sn[+k]; const rusty = +k === RUSTY;
        const off = b.y > CH.anchor[1] - 80 ? -46 : -40;
        const fade = rusty ? 1 : 1 - clamp01((S.f - kc - 50) / 14);
        return fade > 0 ? <PaperLabel key={k} x={b.x} y={b.y + off} t={w} size={24} color={rusty ? '#fff' : C.ink} bg={rusty ? '#8a3f1f' : undefined} o={S.lin('t0', 12, 10) * fade} /> : null;
      })}
    </Svg>
    <Pane at="assume" x={100} y={250} s={30}>assume they know the method, not the key</Pane>
    <Pane at="micro" x={100} y={316} s={28} c={C.dim}>read the chip under a microscope?</Pane>
    <Pane at="email" x={100} y={376} s={28} c={C.dim}>find the key in an old email?</Pane>
    <Pane at="guest" x={100} y={436} s={28} c={C.dim}>log in as a guest?</Pane>
    <Pane at="cost" x={1080} y={250} s={28}>the cost to fix it, against the cost of leaving it</Pane>
    <H at="t0">The weakest link</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0506 Better than yesterday
const WALL = V.wall as [string, string[]][];
const COLX = (i: number) => 70 + i * 358, STW = 340, STH = 72, ROWY = (r: number) => 800 - r * 80;
const WEAK: [number, number, string][] = [[2, 0, 'time'], [4, 1, 'better']];
const Stone: React.FC<{x: number; y: number; label?: string; lit: number; weak?: boolean; seed: string}> = ({x, y, label, lit, weak, seed}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={0} y={0} width={STW} height={STH} rx={7} fill={weak ? '#4d4a44' : lit ? '#7a8998' : '#46525e'} stroke="#0b1118" strokeWidth={2.5} />
    <path d={`M 6 ${STH - 8} Q ${STW * 0.3} ${STH - 3} ${STW * 0.6} ${STH - 9} T ${STW - 6} ${STH - 7}`} stroke="#0b1118" strokeWidth={1.5} opacity={0.35} fill="none" />
    {lit ? <rect x={0} y={0} width={STW} height={STH} rx={7} fill={rgba(C.lamp, 0.18 * lit)} /> : null}
    {weak ? <>
      <path d={`M 14 0 l 10 18 l -8 14 l 12 24 l -6 16 M ${STW - 30} ${STH} l -8 -20 l 12 -14 l -6 -22`} stroke="#0b1118" strokeWidth={3} fill="none" />
      <circle cx={STW - 16} cy={14} r={5} fill="#2a2a26" /><circle cx={22 + rnd(seed) * 6} cy={STH - 14} r={4} fill="#2a2a26" />
    </> : null}
    {label ? <text x={STW / 2} y={STH / 2 + 9} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={lit ? '#0e1b2a' : '#a9b4be'}>{label}</text> : null}
  </g>
);
export const S0506: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const cues = ['proc', 'tools', 'inputs', 'debug', 'privacy'];
  // the weak stones: lifted out on a hook and a sound one set in, a calendar page each
  const swap = (cue: string) => {
    if (!S.on(cue)) return {phase: 0, u: 0};
    const f = since(S, cue);
    return f < 22 ? {phase: 1, u: f / 22} : f < 44 ? {phase: 2, u: (f - 22) / 22} : f < 66 ? {phase: 3, u: (f - 44) / 22} : {phase: 4, u: 1};
  };
  const day = S.on('better', 5) ? 'Wed' : S.on('time', 5) ? 'Tue' : 'Mon';
  const fl = (c: string) => S.on(c) && !S.on(c, 10) ? Math.abs(Math.cos(since(S, c) / 10 * Math.PI)) : 1;
  const flip = Math.max(0.05, fl('time') * fl('better'));
  const LIFT = 560;
  return <>
    <Svg>
      <Defs />
      <Sky h={540} />
      {/* the harbour behind the wall */}
      <g opacity={0.8}><Harbour x={900} y={548} s={0.55} breakwater={false} /></g>
      {/* the wall: mortar body, coping, five sections of stones */}
      <rect x={50} y={540} width={1820} height={350} fill="#2b3540" stroke="#0b1118" strokeWidth={3} />
      <rect x={40} y={524} width={1840} height={20} rx={4} fill="#5f6f7e" stroke="#0b1118" strokeWidth={2} />
      {WALL.map(([sec, items], i) => {
        const lit = S.ease(cues[i], 16);
        return <g key={sec}>
          {[0, 1, 2, 3].map(r => {
            const j = items.length - 1 - r;
            const it = j >= 0 ? items[j] : undefined;
            const w = it ? WEAK.find(([a, b]) => a === i && b === j) : undefined;
            let dy = 0, weak = !!w;
            if (w) {
              const s = swap(w[2]);
              if (s.phase === 2) dy = -smooth(s.u) * LIFT;
              else if (s.phase >= 3) { weak = false; dy = -(1 - smooth(s.phase === 3 ? s.u : 1)) * LIFT; }
            }
            const tilt = dy < 0 ? -5 * Math.min(1, -dy / 60) : 0;
            return <g key={r} transform={`rotate(${tilt} ${COLX(i) + STW - 30} ${ROWY(r) + dy})`}><Stone x={COLX(i)} y={ROWY(r) + dy} label={it} lit={lit} weak={weak} seed={'st' + i + r} /></g>;
          })}
          <PaperLabel x={COLX(i) + STW / 2} y={500} t={sec} size={26} bold={800} color={lit > 0.5 ? C.ink : '#55606b'} bg={lit > 0.5 ? C.lamp : '#9aa6b1'} />
        </g>;
      })}
      {/* the sea working at the foot of the wall, all along it */}
      <Water h={880} y1={1030} t={t} />
      {Array.from({length: 20}, (_, i) => {
        const x = 60 + i * 94 + rnd('sp' + i) * 40, ph = ((t * 1.2 + rnd('sq' + i) * 80) % 80) / 80, k = Math.sin(ph * Math.PI);
        const h = k * (6 + rnd('sh' + i) * 6); // low enough that no drop reaches the bottom stones' labels
        return <g key={i} opacity={0.25 + 0.55 * k}>
          <path d={`M ${x - 60} 886 Q ${x - 30} ${884 - h} ${x} ${884 - h * 1.1} Q ${x + 30} ${884 - h} ${x + 60} 886 Z`} fill="#d7e6f2" opacity={0.5} />
          {[0, 1, 2].map(d => <circle key={d} cx={x - 20 + d * 20 + (rnd('dx' + i + d) - 0.5) * 16} cy={884 - h - 2 - k * (3 + d * 2)} r={2.5 + rnd('dr' + i + d) * 2} fill="#e6f0f8" />)}
        </g>;
      })}
      {/* the hook */}
      {WEAK.map(([i, j, cue]) => {
        const s = swap(cue); if (s.phase === 0 || s.phase === 4) return null;
        const r = WALL[i][1].length - 1 - j, sx = COLX(i) + STW - 30, sy = ROWY(r);
        const hy = s.phase === 1 ? lerp(120, sy, smooth(s.u)) : s.phase === 2 ? sy - smooth(s.u) * LIFT : sy - (1 - smooth(s.u)) * LIFT;
        return <g key={cue}>
          <rect x={sx - 18} y={96} width={36} height={22} rx={4} fill="#5f6f7e" stroke="#0b1118" strokeWidth={2} />
          <line x1={sx} y1={118} x2={sx} y2={hy - 16} stroke="#8a97a3" strokeWidth={4} />
          <path d={`M ${sx} ${hy - 18} l 0 14 q 0 14 -12 12`} stroke="#c9d3dc" strokeWidth={5} fill="none" />
        </g>;
      })}
      {/* the calendar */}
      <g transform={`translate(1250,250) translate(0,36) scale(1,${flip}) translate(0,-36)`}>
        <rect x={0} y={0} width={130} height={140} rx={10} fill={C.paper} stroke="#8d8574" strokeWidth={2} />
        <rect x={0} y={0} width={130} height={36} rx={10} fill={C.red} />
        <text x={65} y={106} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.ink}>{day}</text>
      </g>
    </Svg>
    <H at="t0">Better than yesterday</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};
