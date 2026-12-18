// The flight recorder, continued (S0702, S0706, S0707). S0702 and S0706 are three.js: the hangar floor seen from the
// roof gantry in an orthographic toy view (built from the same floor.mjs layout as the perspective hangar), and the
// orange recorder cut open by a clipping plane.
import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {C, FONT, MONO, HAND, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {V, CODE} from '../values';
import {mkProj, Floor, BackWall, Layer, Cam, Proj, sqXZ, RAM_X, BARE_X, FLASH_COLS, RAM_COLS, BARE_COLS, ROWS, BACK} from '../world';
import {Recorder, Drone, Label, TentTag, Bench, CaseBoard} from '../props';
import {Code, Pane, Steps, clamp01, ez, li, since, lerp, along} from '../motifs';
import {Stage3D, Settle, useFontsReady, textTexture, drawTexture, THREE, V3} from '../lib3d';
import {RopedCorner, CORNER} from './h';

// ================================================================ the orthographic toy view
type Iso = {yaw: number; el: number; zoom: number; at: V3; sx: number; sy: number};
const isoBasis = (c: Iso) => {
  const y = (c.yaw * Math.PI) / 180, e = (c.el * Math.PI) / 180;
  const dir = new THREE.Vector3(Math.sin(y) * Math.cos(e), Math.sin(e), Math.cos(y) * Math.cos(e));
  const fw = dir.clone().negate(), R = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), U = new THREE.Vector3().crossVectors(R, fw);
  // the camera's centre is placed so that `at` lands on screen at (sx, sy)
  const look = new THREE.Vector3(...c.at).addScaledVector(R, -(c.sx - 960) / c.zoom).addScaledVector(U, (c.sy - 540) / c.zoom);
  const pos = look.clone().addScaledVector(dir, 80);
  return {dir, R, U, look, pos};
};
const isoProject = (c: Iso, p: V3): [number, number] => {
  const {R, U} = isoBasis(c), v = new THREE.Vector3(p[0] - c.at[0], p[1] - c.at[1], p[2] - c.at[2]);
  return [c.sx + v.dot(R) * c.zoom, c.sy - v.dot(U) * c.zoom];
};
const OrthoCam: React.FC<{c: Iso}> = ({c}) => {
  const camera = useThree((s) => s.camera) as THREE.OrthographicCamera;
  useLayoutEffect(() => { const b = isoBasis(c); camera.position.copy(b.pos); camera.zoom = c.zoom; camera.near = 0.1; camera.far = 400; camera.lookAt(b.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); });
  return null;
};

const ISO: Iso = {yaw: -40, el: 35, zoom: 37, at: [12, 0, -8], sx: 1250, sy: 470};
const PAL = '#a07a48';
// the pallets: world boxes (x0, x1, z0, z1, resting y), the cue that lowers each, and its label. Sizes are an illustration.
type Pallet = {name: string; parts: [number, number, number, number][]; y: number; k: string; lab: V3};
const RACK_H = 0.55;
const PALLETS: Pallet[] = [
  {name: 'text', parts: [[0, 1, BACK + 1, 0], [1, 6, BACK, 0]], y: RACK_H, k: 'text', lab: [3.5, RACK_H + 0.3, -8]},
  {name: 'vectors', parts: [[0, 1, BACK, BACK + 1]], y: RACK_H, k: 'vec', lab: [0.5, RACK_H + 0.3, BACK + 0.5]},
  {name: 'data', parts: [[RAM_X, RAM_X + 1, BACK, 0]], y: 0, k: 'data', lab: [RAM_X + 0.5, 0.3, BACK + 4]},
  {name: 'bss', parts: [[RAM_X + 1, RAM_X + 2, BACK, 0]], y: 0, k: 'bss', lab: [RAM_X + 1.5, 0.3, -4]},
];
const HANG = 3.6;
const palletY = (S: ReturnType<typeof useS>, p: Pallet) => p.y + HANG * (1 - ez(S, p.k, 34));
const RACKS = (() => { const r: V3[] = []; for (let c = 0; c < FLASH_COLS; c++) for (let w = 0; w < ROWS; w++) { const [x, z] = sqXZ(c, w); r.push([x, RACK_H / 2, z]); } return r; })();
const IsoFloor: React.FC = () => {
  const S = useS();
  const ready = useFontsReady();
  const tex = useMemo(() => ready ? {
    p0: textTexture([V.map.flash.orgHex], {bg: '#8f9aa5', color: '#1d2228', size: 150, w: 1000, h: 289, x: 500, y0: 146, align: 'center', weight: 700}),
    p1: textTexture([V.map.ram.orgHex], {bg: '#8f9aa5', color: '#1d2228', size: 150, w: 1000, h: 289, x: 500, y0: 146, align: 'center', weight: 700}),
    grid: drawTexture(480, 960, (g) => { g.fillStyle = C.ram; g.fillRect(0, 0, 480, 960); g.strokeStyle = '#6d7a85'; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 60, 0); g.lineTo(i * 60, 960); g.stroke(); } for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo(0, i * 60); g.lineTo(480, i * 60); g.stroke(); } }),
  } : null, [ready]);
  const rackGeo = useMemo(() => new THREE.BoxGeometry(0.8, RACK_H, 0.8), []);
  const rackMat = useMemo(() => new THREE.MeshStandardMaterial({color: '#5d6b78', roughness: 0.6, metalness: 0.2}), []);
  const p0 = li(S, 'flash', 14, 6), p1 = li(S, 'ram', 14, 6);
  return <group>
    {/* the textures arrive after the fonts: draw again once they are in */}
    {tex ? <Settle /> : null}
    {/* concrete, the flash bay, the RAM bay (painted squares), bare concrete */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[16, -0.01, -8]} receiveShadow><planeGeometry args={[60, 44]} /><meshStandardMaterial color={C.concrete} roughness={0.95} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[FLASH_COLS / 2, 0, BACK / 2]} receiveShadow><planeGeometry args={[FLASH_COLS, ROWS]} /><meshStandardMaterial color="#2f3943" roughness={0.9} /></mesh>
    {tex ? <mesh rotation={[-Math.PI / 2, 0, 0]} position={[RAM_X + RAM_COLS / 2, 0, BACK / 2]} receiveShadow><planeGeometry args={[RAM_COLS, ROWS]} /><meshStandardMaterial map={tex.grid} roughness={0.9} /></mesh> : null}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[BARE_X + BARE_COLS / 2, 0, BACK / 2]} receiveShadow><planeGeometry args={[BARE_COLS, ROWS]} /><meshStandardMaterial color={C.bare} roughness={0.95} /></mesh>
    {/* yellow safety line round the two bays */}
    {[[BARE_X / 2, BACK, BARE_X, 0.12], [BARE_X / 2, 0, BARE_X, 0.12]].map(([x, z, w, d], i) => <mesh key={'h' + i} position={[x, 0.01, z]}><boxGeometry args={[w, 0.02, d]} /><meshBasicMaterial color={C.yellow} /></mesh>)}
    {[0, RAM_X, BARE_X].map((x, i) => <mesh key={'v' + i} position={[x, 0.01, BACK / 2]}><boxGeometry args={[0.12, 0.02, ROWS]} /><meshBasicMaterial color={C.yellow} /></mesh>)}
    {/* the flash racks */}
    {RACKS.map((r, i) => <mesh key={i} geometry={rackGeo} material={rackMat} position={r} castShadow receiveShadow />)}
    {/* address plates at each bay's start, as on the hangar floor */}
    {tex && p0 > 0 ? <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.1 + 2.5, 0.02, 1.15]} scale={[p0, p0, 1]}><planeGeometry args={[5.0, 1.44]} /><meshBasicMaterial map={tex.p0} toneMapped={false} /></mesh> : null}
    {tex && p1 > 0 ? <mesh rotation={[-Math.PI / 2, 0, 0]} position={[RAM_X + 0.1 + 2.5, 0.02, 1.15]} scale={[p1, p1, 1]}><planeGeometry args={[5.0, 1.44]} /><meshBasicMaterial map={tex.p1} toneMapped={false} /></mesh> : null}
    {/* the pallets, lowered from the gantry on their cues */}
    {PALLETS.map((p) => S.on('sec') ? <group key={p.name}>
      {p.parts.map(([x0, x1, z0, z1], j) => { const y = palletY(S, p);
        return <group key={j}>
          <mesh position={[(x0 + x1) / 2, y + 0.11, (z0 + z1) / 2]} castShadow receiveShadow><boxGeometry args={[x1 - x0 - 0.06, 0.22, z1 - z0 - 0.06]} /><meshStandardMaterial color={PAL} roughness={0.8} /></mesh>
          {y > p.y + 0.01 ? [[x0 + 0.15, z0 + 0.15], [x1 - 0.15, z1 - 0.15]].map(([cx, cz], q) => <mesh key={q} position={[cx, y + 0.22 + 10, cz]}><boxGeometry args={[0.04, 20, 0.04]} /><meshBasicMaterial color="#9aa3ab" /></mesh>) : null}
        </group>; })}
    </group> : null)}
  </group>;
};
const ROWS_T = [
  {k: 'flash', addr: V.map.flash.orgHex, size: `${V.map.flash.lenHex} (${V.map.flash.kb} KB)`, mem: 'flash', can: 'text, vectors'},
  {k: 'ram', addr: V.map.ram.orgHex, size: `${V.map.ram.lenHex} (${V.map.ram.kb} KB)`, mem: 'RAM', can: 'text, vectors, data, bss'},
];
export const S0702: React.FC = () => {
  const S = useS();
  const b = isoBasis(ISO);
  const labs = PALLETS.map(p => { if (!S.on('sec', 6)) return null; const y = palletY(S, p) - p.y; const q = isoProject(ISO, [p.lab[0], p.lab[1] + y, p.lab[2]]);
    return <Label key={p.name} x={q[0]} y={q[1] - 58} anchor="middle" mono o={li(S, 'sec', 12, 6)} c={S.on(p.k) ? C.text : C.dim}>{p.name}</Label>; });
  const cell = (s: React.ReactNode, w: number, c: string = C.text, mono = true) => <div style={{width: w, fontFamily: mono ? MONO : FONT, fontSize: 28, fontWeight: 600, color: c, whiteSpace: 'nowrap'}}>{s}</div>;
  const W = [210, 290, 170, 470];
  return <>
    <div style={{position: 'absolute', inset: 0}}>
      <ThreeCanvas orthographic width={1920} height={1080} shadows camera={{position: [b.pos.x, b.pos.y, b.pos.z], zoom: ISO.zoom, near: 0.1, far: 400}}>
        <OrthoCam c={ISO} />
        <color attach="background" args={[C.bg]} />
        <hemisphereLight args={['#eef3f7', '#2a3036', 2.0]} />
        <directionalLight position={[-6, 20, 10]} intensity={3.0} color="#f4f8fb" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-30} shadow-camera-right={30} shadow-camera-top={30} shadow-camera-bottom={-30} shadow-bias={-0.0005} />
        <IsoFloor />
      </ThreeCanvas>
    </div>
    {labs}
    {/* bay lengths along the front edge, to scale */}
    {S.on('flash') ? (() => { const a = isoProject(ISO, [0, 0, 3.6]), c = isoProject(ISO, [FLASH_COLS, 0, 3.6]); return <Label x={(a[0] + c[0]) / 2} y={(a[1] + c[1]) / 2 + 10} anchor="middle" o={li(S, 'flash', 12, 10)}>flash · {V.map.flash.kb} KB</Label>; })() : null}
    {S.on('ram') ? (() => { const a = isoProject(ISO, [RAM_X, 0, 3.6]), c = isoProject(ISO, [BARE_X, 0, 3.6]); return <Label x={(a[0] + c[0]) / 2} y={(a[1] + c[1]) / 2 + 10} anchor="middle" o={li(S, 'ram', 12, 10)}>RAM · {V.map.ram.kb} KB</Label>; })() : null}
    <Steps x={90} y={230} w={560} s={27} num={false} keys={['text', 'vec', 'data', 'bss']} items={[
      <><b style={{fontFamily: MONO}}>text</b>: code and constants</>,
      <><b style={{fontFamily: MONO}}>vectors</b>: the interrupt table, at the start of text</>,
      <><b style={{fontFamily: MONO}}>data</b>: globals with starting values</>,
      <><b style={{fontFamily: MONO}}>B S S</b>: globals that start at zero</>]} />
    {S.on('chip') ? <div style={{position: 'absolute', left: 90, top: 852, width: 1210, background: 'rgba(12,14,17,0.88)', border: `1.5px solid ${rgba(C.dim, 0.28)}`, borderRadius: 12, padding: '10px 22px', opacity: li(S, 'chip', 12)}}>
      <div style={{display: 'flex', gap: 14, borderBottom: `1.5px solid ${rgba(C.dim, 0.3)}`, paddingBottom: 6, marginBottom: 6}}>
        {['address', 'size', 'memory', 'can hold'].map((h, i) => cell(h, W[i], C.dim, false))}
      </div>
      {ROWS_T.map(r => S.on(r.k) ? <div key={r.k} style={{display: 'flex', gap: 14, opacity: li(S, r.k, 12), lineHeight: 1.45}}>
        {cell(r.addr, W[0], '#c3ccd4')}{cell(r.size, W[1])}{cell(r.mem, W[2], C.text, false)}{cell(r.can, W[3], C.text, false)}
      </div> : <div key={r.k} style={{height: 28 * 1.45}} />)}
    </div> : null}
    <Illus x={1580} y={975} />
    <H>Where things go</H>
  </>;
};

// ================================================================ S0706 What goes in the box
const DS = V.dumpStruct as {key: string; fields: string[]; size: number; region: number; odds: string; offsets: number[]};
const NAMES = ['key', 'cause', 'r0', 'r1', 'r2', 'r3', 'return address', 'stack pointer', 'battery'];
const RW = 3.2, RH = 2.8, RD = 2.0, DH = 0.24, DSP = 0.27;
const drawerY = (i: number) => RH - 0.3 - i * DSP; // top drawer first: the key sits at offset 0
const CELLX = [0.05, 0.47, 0.89, 1.31];
// when each drawer fills, as it's named: key, cause, then where you were (return address, stack pointer, registers), battery
const FILLS: [string, number][] = [['key', 8], ['cause', 10], ['where', 100], ['where', 108], ['where', 116], ['where', 124], ['where', 36], ['where', 70], ['batt', 10]];
const RecorderCut: React.FC = () => {
  const S = useS();
  const xs = lerp(RW / 2 + 0.2, -RW / 2 - 0.2, ez(S, 0, 90, 24));
  const planes = useMemo(() => [new THREE.Plane(new THREE.Vector3(0, 0, -1), RD / 2 - 0.38), new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0)], []);
  planes[1].constant = xs;
  const filled = FILLS.map(([k, d]) => S.on(k, d));
  const cellOn = (i: number, j: number) => S.on(FILLS[i][0], FILLS[i][1] + j * 4);
  const n = filled.filter(Boolean).length;
  const g = n * 4 / DS.region;
  const shell = (c: string, extra: Record<string, unknown> = {}) => <meshStandardMaterial color={c} side={THREE.DoubleSide} clippingPlanes={planes} clipIntersection roughness={0.55} {...extra} />;
  return <group>
    {/* the bench top */}
    <mesh position={[0, -0.12, 0]} receiveShadow><boxGeometry args={[7.5, 0.24, 3.6]} /><meshStandardMaterial color="#59636d" roughness={0.8} /></mesh>
    {/* the shell, its white bands, the dark lining, the handle */}
    <mesh position={[0, RH / 2, 0]} castShadow><boxGeometry args={[RW, RH, RD]} />{shell(C.orange)}</mesh>
    {/* the white bands: four thin strips on the outside of the shell (a whole box would show its top and bottom inside) */}
    {[0.3, 0.62].map(t => <group key={t} position={[0, RH * t, 0]}>
      {[[0, RD / 2 + 0.012, RW + 0.02, 0.02], [0, -RD / 2 - 0.012, RW + 0.02, 0.02]].map(([x, z, w, d], i) => <mesh key={'z' + i} position={[x, 0, z]}><boxGeometry args={[w, RH * 0.09, d]} />{shell('#e9eef2')}</mesh>)}
      {[RW / 2 + 0.012, -RW / 2 - 0.012].map((x, i) => <mesh key={'x' + i} position={[x, 0, 0]}><boxGeometry args={[0.02, RH * 0.09, RD + 0.04]} />{shell('#e9eef2')}</mesh>)}
    </group>)}
    <mesh position={[0, RH / 2, 0]}><boxGeometry args={[RW - 0.1, RH - 0.1, RD - 0.1]} /><meshStandardMaterial color="#23282e" side={THREE.BackSide} clippingPlanes={planes} clipIntersection roughness={0.9} /></mesh>
    {[-0.7, 0.7].map(x => <mesh key={x} position={[x, RH + 0.22, 0]}><boxGeometry args={[0.12, 0.44, 0.12]} /><meshStandardMaterial color="#2a2f35" /></mesh>)}
    <mesh position={[0, RH + 0.44, 0]}><boxGeometry args={[1.52, 0.12, 0.14]} /><meshStandardMaterial color="#2a2f35" /></mesh>
    {/* nine drawers, four bytes each */}
    {NAMES.map((_, i) => <group key={i} position={[0, drawerY(i), -0.25]}>
      <mesh><boxGeometry args={[RW - 0.3, DH, 1.3]} /><meshStandardMaterial color="#3b434c" roughness={0.7} /></mesh>
      <mesh position={[0, 0, 0.66]}><boxGeometry args={[RW - 0.3, DH, 0.03]} /><meshStandardMaterial color={filled[i] ? '#4a5560' : '#353c44'} roughness={0.6} /></mesh>
      {CELLX.map((cx, j) => <mesh key={j} position={[cx, 0, 0.69]}><boxGeometry args={[0.36, DH * 0.7, 0.04]} /><meshStandardMaterial color={cellOn(i, j) ? C.yellow : '#262b31'} emissive={cellOn(i, j) ? C.yellow : '#000'} emissiveIntensity={cellOn(i, j) ? 0.35 : 0} /></mesh>)}
    </group>)}
    {/* the gauge on its side: how much of the 256 bytes is used */}
    <mesh position={[RW / 2 + 0.03, 1.35, 0.1]}><boxGeometry args={[0.04, 2.0, 0.36]} /><meshStandardMaterial color="#1b1f24" /></mesh>
    {g > 0 ? <mesh position={[RW / 2 + 0.06, 0.35 + g * 1.0, 0.1]}><boxGeometry args={[0.03, g * 2.0, 0.26]} /><meshStandardMaterial color={C.teal} emissive={C.teal} emissiveIntensity={0.3} /></mesh> : null}
  </group>;
};
const CAM6: {p: V3; look: V3; fov: number} = {p: [3.2, 3.4, 8.6], look: [-1.55, 1.2, 0], fov: 32};
export const S0706: React.FC = () => {
  const S = useS();
  const proj = (pt: V3) => { const c = new THREE.PerspectiveCamera(CAM6.fov, 1920 / 1080, 0.1, 1000); c.position.set(...CAM6.p); c.lookAt(...CAM6.look); c.updateMatrixWorld(); c.updateProjectionMatrix(); const v = new THREE.Vector3(...pt).project(c); return [(v.x * 0.5 + 0.5) * 1920, (-v.y * 0.5 + 0.5) * 1080]; };
  const filled = FILLS.map(([k, d]) => S.on(k, d));
  const n = filled.filter(Boolean).length;
  const hl = S.on('batt') ? [7] : S.on('where') ? [4, 5, 6] : S.on('cause') ? [3] : S.on('key') ? [0, 2] : [];
  const gp = proj([RW / 2 + 0.1, 2.45, 0.1]);
  return <>
    <Stage3D p={CAM6.p} look={CAM6.look} fov={CAM6.fov} gl={{localClippingEnabled: true}}>
      <color attach="background" args={[C.bg]} />
      <RecorderCut />
    </Stage3D>
    {/* drawer names, on the left of each drawer front, as each one fills */}
    {NAMES.map((nm, i) => { if (!filled[i] && !(i === 8 && S.on('useful'))) return null; const q = proj([-RW / 2 + 0.2, drawerY(i), 0.45]);
      const k = FILLS[i]; const o = filled[i] ? li(S, k[0], 10, k[1]) : li(S, 'useful', 10);
      return <Label key={i} x={q[0]} y={q[1] - 21} s={24} o={o} c={filled[i] ? C.text : C.dim} style={{padding: '2px 12px'}}>{nm}{i === 0 ? <span style={{fontFamily: MONO, color: C.yellow, marginLeft: 12}}>{DS.key}</span> : null}</Label>; })}
    {S.on(0, 30) ? <Label x={gp[0] + 30} y={gp[1] - 24} s={26} o={li(S, 0, 12, 30)}><span style={{fontFamily: MONO}}>{n * 4}</span> of {DS.region} B</Label> : null}
    <Code x={90} y={230} text={CODE.struct} s={26} hl={hl} />
    <Pane at="noise" d={30} x={90} y={640} w={760} s={28}>a random 32-bit word matches the key 1 time in {DS.odds}</Pane>
    <Pane at="flat" x={90} y={770} s={30}><span style={{fontFamily: MONO}}>{DS.fields.length} × 4 = {DS.size}</span> bytes, of {DS.region}</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>What goes in the box</H>
  </>;
};

// ================================================================ S0707 After the reboot
const CAM77: Cam = {tx: 23.6, ty: 0.8, tz: 0.6, dist: 12, pitch: 26, fov: 40, cx: 720, cy: 470};
const BENCH = {x: 25.9, z: 1.7};
const BOARD = {x: 1580, y: 960, s: 160};
export const S0707: React.FC = () => {
  const S = useS();
  const pr = mkProj(CAM77);
  const home: V3 = [CORNER.x0 + 0.5, 0, CORNER.z0 + 0.5], bench: V3 = [BENCH.x, 1.5, BENCH.z];
  // the drone carries the recorder to the bench on {key}, and back on {erase}
  const out = clamp01(since(S, 'key', 4) / 56), back = clamp01(since(S, 'erase', 30) / 56);
  const pathOut = [[home[0], 0, home[2]], [home[0], 1.2, home[2]], [(home[0] + bench[0]) / 2, 2.6, (home[2] + bench[2]) / 2], [bench[0], 2.1, bench[2]], [bench[0], 1.5, bench[2]]];
  const pathBack = [...pathOut].reverse();
  const rec = S.on('erase', 30) ? along(pathBack, back) : S.on('key', 4) ? along(pathOut, out) : [home[0], 0, home[2]];
  const carrying = (S.on('key', 4) && out < 1) || (S.on('erase', 30) && back < 1);
  const droneAt: V3 = carrying ? [rec[0], rec[1] + 1.3, rec[2]] : S.on('erase', 30) ? [lerp(home[0], home[0] - 1.2, ez(S, 'erase', 30, 86)), lerp(1.3, 2.4, ez(S, 'erase', 30, 86)), home[2]] : S.on('key', 4) ? [bench[0] + lerp(0, 1.4, ez(S, 'key', 30, 60)), lerp(2.8, 3.1, ez(S, 'key', 30, 60)), bench[2]] : [lerp(home[0] - 3, home[0], ez(S, 0, 40)), 1.3, home[2]];
  // the key check: a template slides down over the readout, then a green tag drops
  const onBench = S.on('key', 60) && !S.on('erase', 30);
  const tmpl = ez(S, 'key', 18, 66), match = S.on('key', 84);
  const tagDrop = S.on('key', 88) ? ez(S, 'key', 14, 88) : 0;
  const rp = pr.p(bench[0], bench[1] + 0.56, bench[2]);
  const bp = pr.p(BENCH.x, 0, BENCH.z);
  // the printout flies to the case board and is pinned
  const fly = ez(S, 'rec', 40, 20);
  const B0 = {x: BOARD.x - 1.8 * BOARD.s, y: BOARD.y - 3.55 * BOARD.s}; // board face top-left on screen
  const u = (v: number) => v * BOARD.s;
  const pin = {x: B0.x + u(0.2), y: B0.y + u(0.15)};
  const px = lerp(rp[0] - 60, pin.x, fly), py = lerp(rp[1] - 40, pin.y, fly), ps = lerp(0.25, 1, fly);
  const lines = [['key', DS.key], ['cause', V.div0.on], ['return address', V.mapfile.addr]];
  // the map file: tracing paper across the board; the number slides down under it and comes out as a name
  const paper = li(S, 'map', 16, 10);
  const slide = ez(S, 'num', 70, 30);
  const nx = B0.x + u(1.62), ny0 = B0.y + u(0.86), ny1 = B0.y + u(2.02);
  const ny = lerp(ny0, ny1, slide);
  const swap = clamp01((slide - 0.45) / 0.15);
  const paperY0 = B0.y + u(1.1), paperY1 = B0.y + u(1.62);
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={90} x0={12} x1={34} z0={-12} z1={6} plates={false} stencils={false} />
    <Layer>
      <RopedCorner pr={pr} knot={1} />
      <Bench x={bp[0]} y={bp[1]} s={bp[2]} w={2.6} />
      {/* the case board */}
      <CaseBoard x={BOARD.x} y={BOARD.y} s={BOARD.s}>
        {S.on('rec', 20) ? <g transform={`translate(${0.2 + (1 - fly) * 0} 0.15)`} opacity={fly}>
          <rect x={0} y={0} width={2.9} height={0.82} fill="#f3efe4" rx={0.02} />
          {lines.map(([k, v], i) => <text key={k} x={0.12} y={0.22 + i * 0.24} fontFamily={FONT} fontWeight={700} fontSize={0.155} fill="#2a2f35">{k}: <tspan fontFamily={MONO} fill={i === 2 && S.on('num') ? C.red : '#2a2f35'}>{v}</tspan></text>)}
          <circle cx={1.45} cy={0.02} r={0.06} fill={C.red} />
        </g> : null}
      </CaseBoard>
      {/* the number, sliding down under the tracing paper */}
      {S.on('num', 30) ? <g>
        <text x={nx} y={ny} fontFamily={MONO} fontWeight={800} fontSize={u(0.19)} fill="#f3efe4" opacity={1 - swap} textAnchor="middle">{V.mapfile.addr}</text>
        <text x={nx} y={ny} fontFamily={MONO} fontWeight={800} fontSize={u(0.19)} fill={C.yellow} opacity={swap} textAnchor="middle">{V.mapfile.fn}</text>
      </g> : null}
      {paper > 0 ? <g opacity={paper}>
        <rect x={B0.x + u(0.08)} y={paperY0} width={u(3.44)} height={paperY1 - paperY0} fill="#eef0ea" opacity={0.82} />
        <text x={B0.x + u(3.4)} y={paperY0 + u(0.36)} textAnchor="end" fontFamily={HAND} fontWeight={700} fontSize={u(0.2)} fill="#3a4048">map file</text>
        {[0.16, 0.3, 0.44].map(t => <line key={t} x1={B0.x + u(0.25)} x2={B0.x + u(2.2)} y1={paperY0 + u(t)} y2={paperY0 + u(t)} stroke="#9aa1a8" strokeWidth={2} opacity={0.6} />)}
      </g> : null}
      <Recorder pr={pr} x={rec[0]} y={rec[1]} z={rec[2]} k={0.85} />
      {carrying ? (() => { const a = pr.p(droneAt[0], droneAt[1] - 0.2, droneAt[2]), c = pr.p(rec[0], rec[1] + 0.56 * 0.85 + 0.14, rec[2]); return <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke="#9aa3ab" strokeWidth={3} />; })() : null}
      {tagDrop > 0 && !S.on('erase', 30) ? (() => { const q = pr.p(bench[0] + 0.9, 1.5 + (1 - tagDrop) * 1.6, bench[2] + 0.3); return <TentTag x={q[0]} y={q[1]} h={48} w={120} t="match" tone="found" mono={false} />; })() : null}
      <Drone pr={pr} x={droneAt[0]} y={droneAt[1]} z={droneAt[2]} lamp={1} k={0.9} />
    </Layer>
    {/* the readout and its template */}
    {onBench ? <div style={{position: 'absolute', left: rp[0] - 150, top: rp[1] - 150, width: 300, opacity: li(S, 'key', 12, 60)}}>
      <div style={{position: 'relative', height: 50, background: 'rgba(12,14,17,0.9)', border: `2px solid ${match ? C.green : rgba(C.dim, 0.4)}`, borderRadius: 10, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.yellow, lineHeight: '46px'}}>
        {DS.key}
        {S.on('key', 66) ? <div style={{position: 'absolute', left: -8, right: -8, top: lerp(-70, -6, tmpl), height: 58, border: `3px dashed ${match ? C.green : '#c3ccd4'}`, borderRadius: 12}} /> : null}
      </div>
    </div> : null}
    {S.on('erase', 86) ? (() => { const q = pr.p(home[0], 0.9, home[2]); return <Label x={q[0]} y={q[1] - 70} anchor="middle" mono s={26} c={C.dim} o={li(S, 'erase', 12, 86)}>key: ––––––––</Label>; })() : null}
    {S.on('rec', 60) ? <Label x={B0.x + u(3.6)} y={B0.y - 64} anchor="end" s={22} c={C.dim} o={li(S, 'rec', 12, 60)}>for example</Label> : null}
    <Steps x={90} y={730} w={880} s={28} keys={['key', 'rec', 'erase']} items={[
      <>at start-up: <span style={{fontFamily: MONO}}>key == COREDUMP_KEY</span>?</>,
      'record it (flash, serial, network)',
      'erase it']} />
    <Pane at="map" x={1090} y={230} w={760} s={28}>keep the map file with every released binary</Pane>
    <Illus x={90} y={975} t="illustration" />
    <H>After the reboot</H>
  </>;
};
