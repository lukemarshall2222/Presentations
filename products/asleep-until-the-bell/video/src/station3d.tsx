// The station in three.js (S0.1, S9.1, the thumbnail): five huts with lit windows on a snow plain, the fuel store on
// stilts, the generator shed with its governor, an instrument mast, and the night bell on its post. The sky, the
// sun and the stars are drawn in SVG behind a transparent canvas, so the snow plane hides the sun as it sets.
import React, {useMemo} from 'react';
import {C, rnd} from './kit';
import {mix, clamp01} from './motifs';
import {Stage3D, THREE, project, drawTexture, V3} from './lib3d';

export type HutState = {light: number; smoke: number; grey: number; ember?: number};
export type StationState = {
  night: number;          // 0 dusk .. 1 polar night
  sun: number;            // sun centre, in sun radii above the horizon (negative: below)
  smoke: number;          // chimney smoke 0..1
  huts: Record<string, HutState>;
  gov: number;            // governor angle, radians (the caller integrates the speed)
  govSpread: number;      // 0..1 how far the governor's balls fly out
  bellGleam: number;      // 0..1 first light on the bell
  f: number;
};
export const HUTS: {id: string; p: V3; w: number; d: number; h: number; win: number; cupola?: boolean; sled?: boolean}[] = [
  {id: 'conv', p: [-2.9, 0, 1.3], w: 2.6, d: 2.2, h: 1.8, win: 1},
  {id: 'cmd', p: [0.7, 0, -0.5], w: 3.8, d: 3.0, h: 2.3, win: 2, cupola: true},
  {id: 'radio', p: [4.3, 0, 0.9], w: 2.6, d: 2.2, h: 1.8, win: 1},
  {id: 'inst', p: [7.6, 0, -0.6], w: 2.4, d: 2.0, h: 1.7, win: 1, sled: true},
  {id: 'mem', p: [-6.0, 0, 2.4], w: 2.2, d: 2.0, h: 1.6, win: 1},
];
export const GEN = {p: [-6.4, 0, -1.6] as V3, w: 3.4, d: 2.8, h: 2.3};
const SNOW = '#e6edf5', ROOFC = '#3a2a22', GLASS = '#1a2433', WARM = '#ffcf7a';

const plankTex = (w: number, h: number) => drawTexture(256, 256, (g) => {
  g.fillStyle = C.timber; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#80532f' : '#93613f'; g.fillRect(0, i * 21.3, 256, 20); g.fillStyle = '#5c3a24'; g.fillRect(0, i * 21.3 + 19, 256, 2.3); }
});
const Smoke3D: React.FC<{at: V3; amount: number; f: number; seed: string; s?: number}> = ({at, amount, f, seed, s = 1}) => amount <= 0 ? null : <>
  {Array.from({length: 12}, (_, i) => {
    const ph = ((f / 30) * 0.2 + i / 12 + rnd(seed + i) * 0.03) % 1;
    return <mesh key={i} position={[at[0] + (ph * 1.6 + Math.sin(ph * 5 + i) * 0.14) * s, at[1] + ph * 2.8 * s, at[2] - ph * 0.3]}>
      <sphereGeometry args={[(0.18 + ph * 0.6) * s, 14, 10]} />
      <meshStandardMaterial color="#b9c4d2" transparent opacity={amount * (1 - ph) * 0.28 * Math.min(1, ph * 6)} depthWrite={false} roughness={1} />
    </mesh>;
  })}
</>;
/** One hut: walls of planks, a gable roof under snow, windows that glow, a stovepipe. Front faces +z. */
export const Hut3D: React.FC<{p: V3; w: number; d: number; h: number; win: number; st: HutState; f: number; seed: string; cupola?: boolean; sled?: boolean}> = ({p, w, d, h, win, st, f, seed, cupola, sled}) => {
  const tex = useMemo(() => { const t = plankTex(w, h); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 1.4, h / 1.4); return t; }, [w, h]);
  const rh = w * 0.34, o = 0.22, slope = Math.atan2(rh, w / 2), len = Math.hypot(w / 2 + o, rh + o * Math.tan(slope));
  const gable = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(0, rh); s.lineTo(w / 2, 0); s.lineTo(-w / 2, 0); const g = new THREE.ExtrudeGeometry(s, {depth: d, bevelEnabled: false}); g.translate(0, 0, -d / 2); return g; }, [w, d, rh]);
  const grey = st.grey, wallC = mix('#ffffff', '#8a8f96', grey);
  const glass = mix(GLASS, WARM, st.light * (1 - grey));
  const ww = Math.min(w * 0.22, h * 0.36), lift = sled ? 0.28 : 0;
  const wx = (i: number) => win === 1 ? -w * 0.18 : -w * 0.3 + i * w * 0.34;
  const ember = (st.ember ?? 0) * (1 - st.light);
  return <group position={[p[0], p[1] + lift, p[2]]}>
    {sled ? <>{[-d * 0.3, d * 0.3].map((z, i) => <mesh key={i} position={[0, -0.16, z]} castShadow><boxGeometry args={[w + 0.6, 0.1, 0.16]} /><meshStandardMaterial color="#8c99a8" metalness={0.5} roughness={0.5} /></mesh>)}</> : null}
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /><meshStandardMaterial map={tex} color={wallC} roughness={0.9} /></mesh>
    <mesh geometry={gable} position={[0, h, 0]} castShadow><meshStandardMaterial map={tex} color={mix('#d8c8b8', '#8a8f96', grey)} roughness={0.9} /></mesh>
    {[-1, 1].map(sd => <group key={sd} position={[sd * w / 4, h + rh / 2, 0]} rotation={[0, 0, -sd * slope]}>
      <mesh position={[sd * 0.02, 0.06, 0]} castShadow receiveShadow><boxGeometry args={[len, 0.12, d + 2 * o]} /><meshStandardMaterial color={mix(ROOFC, '#4a4d52', grey)} roughness={0.8} /></mesh>
      <mesh position={[sd * 0.01, 0.17, 0]} castShadow receiveShadow><boxGeometry args={[len * 0.98, 0.14, d + 2 * o - 0.06]} /><meshStandardMaterial color={SNOW} roughness={0.95} /></mesh>
    </group>)}
    {Array.from({length: win}, (_, i) => <group key={i} position={[wx(i), h * 0.56, d / 2 + 0.012]}>
      <mesh position={[0, 0, -0.004]}><planeGeometry args={[ww + 0.16, ww + 0.16]} /><meshStandardMaterial color={mix('#b98a62', '#8a8f96', grey)} roughness={0.8} /></mesh>
      <mesh><planeGeometry args={[ww, ww]} /><meshBasicMaterial color={glass} toneMapped={false} /></mesh>
      {ember > 0 ? <mesh position={[0, -ww * 0.3, 0.002]}><planeGeometry args={[ww, ww * 0.4]} /><meshBasicMaterial color={C.ember} transparent opacity={0.85 * ember} toneMapped={false} /></mesh> : null}
      <mesh position={[0, 0, 0.004]}><planeGeometry args={[0.05, ww]} /><meshStandardMaterial color="#b98a62" /></mesh>
      <mesh position={[0, 0, 0.004]}><planeGeometry args={[ww, 0.05]} /><meshStandardMaterial color="#b98a62" /></mesh>
    </group>)}
    {st.light * (1 - grey) > 0.02 ? <pointLight position={[wx(0) + (win > 1 ? w * 0.17 : 0), h * 0.5, d / 2 + 1.1]} color={WARM} intensity={6 * st.light * (1 - grey)} distance={6} decay={2} /> : null}
    <mesh position={[w * 0.24, h * 0.33, d / 2 + 0.012]}><planeGeometry args={[w * 0.2, h * 0.66]} /><meshStandardMaterial color={mix('#5a3824', '#55585d', grey)} roughness={0.9} /></mesh>
    <mesh position={[w * 0.27, h + rh * 0.62, -d * 0.1]} castShadow><cylinderGeometry args={[0.09, 0.09, rh * 1.1, 12]} /><meshStandardMaterial color="#2a3038" metalness={0.4} roughness={0.6} /></mesh>
    <Smoke3D at={[w * 0.27, h + rh * 1.2, -d * 0.1]} amount={st.smoke * (1 - grey)} f={f} seed={seed} />
    {cupola ? <group position={[0, h + rh + 0.05, 0]}>
      <mesh castShadow><boxGeometry args={[0.8, 0.6, 0.8]} /><meshStandardMaterial map={tex} roughness={0.9} /></mesh>
      <mesh position={[0, 0.02, 0.41]}><planeGeometry args={[0.42, 0.3]} /><meshBasicMaterial color={glass} toneMapped={false} /></mesh>
      <mesh position={[0, 0.48, 0]} castShadow><coneGeometry args={[0.66, 0.42, 4]} /><meshStandardMaterial color={SNOW} roughness={0.95} /></mesh>
    </group> : null}
    <mesh position={[0, 0.02, d / 2 + 0.5]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[w * 0.5, 24]} /><meshBasicMaterial color={WARM} transparent opacity={0.16 * st.light * (1 - grey)} depthWrite={false} /></mesh>
  </group>;
};
const FuelStore3D: React.FC = () => <group position={[-10.2, 0, -2.6]}>
  {[[-1.2, -0.6], [1.2, -0.6], [-1.2, 0.6], [1.2, 0.6]].map(([x, z], i) => <mesh key={i} position={[x, 0.8, z]} castShadow><boxGeometry args={[0.16, 1.6, 0.16]} /><meshStandardMaterial color="#4b3a2e" /></mesh>)}
  <mesh position={[0, 2.35, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow><cylinderGeometry args={[0.95, 0.95, 3.4, 32]} /><meshStandardMaterial color="#9aa8b8" metalness={0.35} roughness={0.5} /></mesh>
  <mesh position={[0, 2.35, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.965, 0.965, 0.7, 32]} /><meshStandardMaterial color={C.amber} roughness={0.6} /></mesh>
  <mesh position={[0, 3.22, 0]} castShadow><boxGeometry args={[3.2, 0.14, 1.0]} /><meshStandardMaterial color={SNOW} roughness={0.95} /></mesh>
</group>;
const Mast3D: React.FC = () => <group position={[10.6, 0, -1.8]}>
  <mesh position={[0, 3.2, 0]} castShadow><cylinderGeometry args={[0.06, 0.09, 6.4, 10]} /><meshStandardMaterial color="#9aa7b6" metalness={0.6} roughness={0.4} /></mesh>
  <mesh position={[0, 5.4, 0]} castShadow><boxGeometry args={[1.6, 0.06, 0.06]} /><meshStandardMaterial color="#9aa7b6" metalness={0.6} roughness={0.4} /></mesh>
  {[0, 1, 2].map(i => { const a = i * Math.PI * 2 / 3; return <mesh key={i} position={[0.8 + Math.cos(a) * 0.3, 5.7, Math.sin(a) * 0.3]}><sphereGeometry args={[0.1, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#c9d2dc" side={THREE.DoubleSide} /></mesh>; })}
  <mesh position={[0.8, 5.55, 0]}><cylinderGeometry args={[0.025, 0.025, 0.3, 6]} /><meshStandardMaterial color="#9aa7b6" /></mesh>
  <mesh position={[-0.8, 5.55, 0]} castShadow><boxGeometry args={[0.36, 0.26, 0.26]} /><meshStandardMaterial color="#d8dee6" /></mesh>
</group>;
export const BELL: V3 = [2.9, 0, 2.9];
const Bell3D: React.FC<{gleam: number}> = ({gleam}) => {
  const prof = useMemo(() => new THREE.LatheGeometry([[0.02, 0.62], [0.2, 0.6], [0.26, 0.42], [0.3, 0.16], [0.42, 0.0], [0.4, -0.02]].map(([x, y]) => new THREE.Vector2(x, y)), 24), []);
  return <group position={BELL}>
    <mesh position={[0, 1.4, 0]} castShadow><boxGeometry args={[0.16, 2.8, 0.16]} /><meshStandardMaterial color="#7a5034" /></mesh>
    <mesh position={[0.45, 2.74, 0]} castShadow><boxGeometry args={[1.0, 0.12, 0.14]} /><meshStandardMaterial color="#6a4329" /></mesh>
    <mesh position={[0.78, 1.98, 0]} geometry={prof} castShadow><meshStandardMaterial color="#c38a3c" metalness={0.75} roughness={0.32} emissive="#ffb347" emissiveIntensity={0.9 * gleam} /></mesh>
    <mesh position={[0.78, 2.66, 0]}><cylinderGeometry args={[0.02, 0.02, 0.16, 6]} /><meshStandardMaterial color="#333" /></mesh>
  </group>;
};
const Gen3D: React.FC<{st: HutState; f: number; gov: number; spread: number}> = ({st, f, gov, spread}) => {
  const {p, w, d, h} = GEN;
  const tex = useMemo(() => { const t = plankTex(w, h); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 1.4, h / 1.4); return t; }, []);
  const arm = 0.55, phi = 0.35 + 0.75 * spread;
  return <group position={p}>
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /><meshStandardMaterial map={tex} color={mix('#c8ced6', '#8a8f96', st.grey)} roughness={0.9} /></mesh>
    <mesh position={[0, h + 0.1, 0]} castShadow receiveShadow><boxGeometry args={[w + 0.4, 0.2, d + 0.4]} /><meshStandardMaterial color={ROOFC} /></mesh>
    <mesh position={[0, h + 0.27, 0]} castShadow><boxGeometry args={[w + 0.3, 0.16, d + 0.3]} /><meshStandardMaterial color={SNOW} roughness={0.95} /></mesh>
    <mesh position={[-w * 0.12, h * 0.4, d / 2 + 0.012]}><planeGeometry args={[w * 0.5, h * 0.8]} /><meshStandardMaterial color="#4f3524" /></mesh>
    <mesh position={[w * 0.3, h * 0.6, d / 2 + 0.012]}><planeGeometry args={[0.5, 0.5]} /><meshBasicMaterial color={mix(GLASS, WARM, st.light)} toneMapped={false} /></mesh>
    <mesh position={[w * 0.32, h + 0.9, -d * 0.2]} castShadow><cylinderGeometry args={[0.13, 0.13, 1.6, 12]} /><meshStandardMaterial color="#2a3038" metalness={0.4} /></mesh>
    <Smoke3D at={[w * 0.32, h + 1.75, -d * 0.2]} amount={st.smoke} f={f} seed="gen" s={1.3} />
    {/* the flyball governor on the roof */}
    <group position={[-w * 0.22, h + 0.35, 0.2]}>
      <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.04, 0.04, 1.1, 8]} /><meshStandardMaterial color="#c9a26a" metalness={0.7} roughness={0.3} /></mesh>
      <group position={[0, 1.08, 0]} rotation={[0, gov, 0]}>
        {[-1, 1].map(sd => <group key={sd} rotation={[0, 0, sd * phi]}>
          <mesh position={[0, -arm / 2, 0]}><cylinderGeometry args={[0.02, 0.02, arm, 6]} /><meshStandardMaterial color="#c9a26a" metalness={0.7} roughness={0.3} /></mesh>
          <mesh position={[0, -arm, 0]} castShadow><sphereGeometry args={[0.13, 16, 12]} /><meshStandardMaterial color="#d6b06a" metalness={0.8} roughness={0.25} /></mesh>
        </group>)}
      </group>
    </group>
  </group>;
};
const Ground3D: React.FC<{c: string}> = ({c}) => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(420, 420, 140, 140).rotateX(-Math.PI / 2), pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i), r = Math.hypot(x / 14, z / 6), k = clamp01(r - 1);
      pos.setY(i, k * (0.25 * Math.sin(x * 0.21 + z * 0.13) + 0.18 * Math.sin(x * 0.07 - z * 0.31) + 0.1 * Math.sin(x * 0.5))); }
    g.computeVertexNormals(); return g;
  }, []);
  return <mesh geometry={geo} receiveShadow><meshStandardMaterial color={c} roughness={0.92} /></mesh>;
};
const Ridges: React.FC = () => <>{Array.from({length: 9}, (_, i) => <mesh key={i} position={[-150 + i * 38 + rnd('rx' + i) * 14, 0, -175 - rnd('rz' + i) * 30]}><coneGeometry args={[26 + rnd('rr' + i) * 22, 10 + rnd('rh' + i) * 14, 5]} /><meshStandardMaterial color="#9fb2c8" roughness={1} /></mesh>)}</>;

/** Sky colours by night 0..1: top, horizon. */
export const skyAt = (night: number, dawn = 0) => ({
  top: mix(mix('#24365a', '#0a1322', night), '#2c4470', dawn),
  mid: mix(mix('#6a5f86', '#13233a', night), '#7a7aa0', dawn),
  hor: mix(mix('#f0a05a', '#1d3048', night), '#f3b06a', dawn),
});
/** The whole station: sky in SVG, the 3D scene over it. cam: camera position and target. */
export const Station: React.FC<{st: StationState; cam: V3; look: V3; dawn?: number; fov?: number; children?: React.ReactNode}> = ({st, cam, look, dawn = 0, fov = 40, children}) => {
  const sky = skyAt(st.night, dawn);
  const hz = project([cam[0], 0, -205], cam, look, fov)[1];
  const sunR = 46, sunX = 700;
  const sunY = hz - st.sun * sunR;
  const starO = clamp01(st.night * 1.3 - 0.3) * (1 - dawn * 0.8);
  const sunCol = mix('#ffcf7a', '#ff9a4a', clamp01(1 - st.sun));
  const hemi = mix(mix('#d9cfd6', '#33496b', st.night), '#f0d2b8', dawn);
  const sunI = clamp01((st.sun + 1.2) / 2.2) * 1.8;
  const moon = st.night * 0.9;
  const ground = mix(mix('#e8eef6', '#7f93ad', st.night), '#eee6e6', dawn);
  return <>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky.top} /><stop offset={Math.max(0.05, hz / 1080 - 0.25)} stopColor={sky.mid} /><stop offset={hz / 1080} stopColor={sky.hor} /><stop offset="1" stopColor={sky.hor} /></linearGradient>
        <radialGradient id="sunglow"><stop offset="0" stopColor={sunCol} stopOpacity={0.55} /><stop offset="1" stopColor={sunCol} stopOpacity={0} /></radialGradient></defs>
      <rect width={1920} height={1080} fill="url(#sky)" />
      {Array.from({length: 140}, (_, i) => { const y = rnd('ty' + i) * (hz - 60); return <circle key={i} cx={rnd('tx' + i) * 1920} cy={y} r={0.7 + rnd('tr' + i) * 1.5} fill="#e6eef8" opacity={starO * (0.25 + 0.6 * rnd('to' + i)) * (1 - y / hz * 0.5)} />; })}
      {st.sun > -1.6 ? <><circle cx={sunX} cy={sunY} r={sunR * 4} fill="url(#sunglow)" opacity={clamp01(st.sun + 1.6)} /><circle cx={sunX} cy={sunY} r={sunR} fill={sunCol} /></> : null}
    </svg>
    <Stage3D p={cam} look={look} fov={fov} lights={false}>
      <fog attach="fog" args={[mix(sky.hor, sky.mid, 0.45), 45, 240]} />
      <hemisphereLight args={[hemi, '#26344c', 1.0 + (0.45 - 1.0) * st.night + dawn * 0.4]} />
      <directionalLight position={[-30, 9, -60]} intensity={sunI} color={sunCol} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-camera-far={120} shadow-bias={-0.0006} />
      <directionalLight position={[10, 16, 18]} intensity={moon} color="#9db8e0" />
      <Ground3D c={ground} />
      <Ridges />
      <FuelStore3D />
      <Mast3D />
      <Bell3D gleam={st.bellGleam} />
      <Gen3D st={st.huts.gen} f={st.f} gov={st.gov} spread={st.govSpread} />
      {HUTS.map(h => <Hut3D key={h.id} {...h} st={st.huts[h.id]} f={st.f} seed={h.id} />)}
      {children}
    </Stage3D>
  </>;
};
/** All huts lit and smoking by amount. */
export const allHuts = (light: number, smoke: number): Record<string, HutState> =>
  Object.fromEntries([...HUTS.map(h => h.id), 'gen'].map(id => [id, {light, smoke, grey: 0, ember: 0}]));
