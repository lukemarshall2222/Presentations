// S0306's device: the three.js world token. A brass token is taken by each IO primitive (a code plate raised over the
// table) and the next one comes out the far side; the used token stays behind as a translucent ghost; the last is
// dropped through a slot back to the operating system.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {C, FONT} from './kit';
import {THREE, Cam, canvasTex, rr, V3} from './gallery';
import {mono, BRASS, BRASS2, BRASS3} from './world';

export const PLATES = ['IO.getStdin', 'putStrLn', 'getLine', 'putStrLn'];
export const PX = [-3.0, -1.0, 1.0, 3.0];  // plate centres along the row
export const SLOT = 5.05;

const tokenTop = (n: number) => canvasTex(512, 512, (g, w, h) => {
  const gr = g.createRadialGradient(w * 0.38, h * 0.32, 20, w / 2, h / 2, w / 2);
  gr.addColorStop(0, BRASS3); gr.addColorStop(0.55, BRASS); gr.addColorStop(1, BRASS2);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(80,60,20,0.75)'; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h / 2, w * 0.42, 0, Math.PI * 2); g.stroke();
  // a small globe
  g.lineWidth = 7; g.strokeStyle = '#5c4516';
  g.beginPath(); g.arc(w * 0.36, h * 0.5, 66, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.ellipse(w * 0.36, h * 0.5, 28, 66, 0, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(w * 0.36 - 66, h * 0.5); g.lineTo(w * 0.36 + 66, h * 0.5); g.stroke();
  g.font = `800 170px ${FONT}`; g.fillStyle = '#4a3810'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), w * 0.68, h * 0.53);
});
const plateTex = (t: string) => canvasTex(768, 320, (g, w, h) => {
  g.fillStyle = '#1b1f27'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#5e6676'; g.lineWidth = 8; rr(g, 6, 6, w - 12, h - 12, 22); g.stroke();
  g.font = `700 ${t.length > 9 ? 84 : 96}px ${mono}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = C.blue; g.fillText(t, w / 2, h / 2 + 4);
});

type P = {w: number; h: number; cam: {p: V3; look: V3; fov: number}; tok: {x: number; y: number; n: number; vis: boolean}; ghosts: {n: number; x: number; o: number}[]};
export const Token3D: React.FC<P> = ({w, h, cam, tok, ghosts}) => {
  const tex = useMemo(() => ({tops: [1, 2, 3, 4, 5].map(tokenTop), plates: PLATES.map(plateTex)}), []);
  const mats = useMemo(() => ({
    side: new THREE.MeshStandardMaterial({color: BRASS, metalness: 0.8, roughness: 0.32}),
    tops: tex.tops.map(t => new THREE.MeshStandardMaterial({map: t, metalness: 0.55, roughness: 0.4})),
    ghostSides: tex.tops.map(() => new THREE.MeshBasicMaterial({color: '#d9c08a', transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false})),
    ghostTops: tex.tops.map(t => new THREE.MeshBasicMaterial({map: t, transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false})),
    plates: tex.plates.map(t => new THREE.MeshBasicMaterial({map: t, toneMapped: false})),
    plateSide: new THREE.MeshStandardMaterial({color: '#2b303a', roughness: 0.6}),
    leg: new THREE.MeshStandardMaterial({color: '#3a404d', roughness: 0.5, metalness: 0.3}),
    table: new THREE.MeshStandardMaterial({color: '#2c313c', roughness: 0.8}),
    slot: new THREE.MeshBasicMaterial({color: '#050607'}),
    rim: new THREE.MeshStandardMaterial({color: '#4a505c', metalness: 0.5, roughness: 0.4}),
  }), [tex]);
  const coin = (n: number, o = 1) => {
    if (o >= 0.99) return [mats.side, mats.tops[n - 1], mats.side];
    mats.ghostSides[n - 1].opacity = o; mats.ghostTops[n - 1].opacity = o;
    return [mats.ghostSides[n - 1], mats.ghostTops[n - 1], mats.ghostSides[n - 1]];
  };
  return (
    <ThreeCanvas width={w} height={h} shadows gl={{alpha: true, antialias: true}} camera={{position: cam.p, fov: cam.fov, near: 0.1, far: 100}}>
      <Cam p={cam.p} look={cam.look} fov={cam.fov} />
      <ambientLight intensity={0.9} />
      <hemisphereLight args={['#e8eeff', '#30261a', 0.55]} />
      <directionalLight position={[-3, 7, 5]} intensity={1.8} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
        shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-camera-near={0.5} shadow-camera-far={30} shadow-bias={-0.0005} />
      <pointLight position={[2, 2.5, 3]} intensity={6} distance={12} color="#ffe2a8" />
      {/* the table, with a slot at the end of the row */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.4, 0, 0]} receiveShadow material={mats.table}><planeGeometry args={[40, 24]} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[SLOT, 0.005, 0]} material={mats.slot}><planeGeometry args={[0.95, 0.95]} /></mesh>
      {[[-0.5, 0], [0.5, 0], [0, -0.5], [0, 0.5]].map(([dx, dz], i) => (
        <mesh key={i} position={[SLOT + dx, 0.02, dz]} material={mats.rim} receiveShadow><boxGeometry args={[dx ? 0.06 : 1.06, 0.04, dz ? 0.06 : 1.06]} /></mesh>
      ))}
      {/* the plates: raised over the table, so the token can pass under */}
      {PX.map((x, k) => (
        <group key={k} position={[x, 0, 0]}>
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow material={[mats.plateSide, mats.plateSide, mats.plates[k], mats.plateSide, mats.plateSide, mats.plateSide]}><boxGeometry args={[1.78, 0.07, 0.82]} /></mesh>
          {[-0.7, 0.7].map(dz => <mesh key={dz} position={[0, 0.2, dz]} castShadow material={mats.leg}><boxGeometry args={[0.1, 0.4, 0.08]} /></mesh>)}
        </group>
      ))}
      {/* ghosts left behind */}
      {ghosts.map(gh => <mesh key={gh.n} position={[gh.x, 0.065, 0]} rotation={[0, Math.PI / 2, 0]} material={coin(gh.n, gh.o)}><cylinderGeometry args={[0.34, 0.34, 0.12, 48]} /></mesh>)}
      {/* the live token */}
      {tok.vis ? <mesh position={[tok.x, tok.y, 0]} rotation={[0, Math.PI / 2, 0]} castShadow material={coin(tok.n)}><cylinderGeometry args={[0.34, 0.34, 0.12, 48]} /></mesh> : null}
    </ThreeCanvas>
  );
};
