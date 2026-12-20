// S0203's device: three.js TextGeometry letters. The expression's card lies on a table beside an empty terminal; when it's
// evaluated the string's letters lie printed flat on the card's face; when the action is executed they rise one after
// another as solid letters, cast their shadows, and step down onto the terminal's first line, where they stand.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
// @ts-ignore three has no types here
import {FontLoader} from 'three/examples/jsm/loaders/FontLoader.js';
// @ts-ignore
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';
import {C, FONT} from './kit';
import {THREE, Cam, canvasTex, rr, V3} from './gallery';
import {mono, lerp, smooth, cl01} from './world';
import FONTJSON from './assets/jbmono-hello.typeface.json';

const font = new FontLoader().parse(FONTJSON as any);
const SIZE = 0.42, ADV = SIZE * 0.6, DEPTH = 0.1;
const geoCache = new Map<string, any>();
const glyph = (ch: string) => {
  if (!geoCache.has(ch)) geoCache.set(ch, new TextGeometry(ch, {font, size: SIZE, depth: DEPTH, curveSegments: 6, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.008, bevelSegments: 2}));
  return geoCache.get(ch);
};

export const TEXT = 'Hello, world!';
// the scene's layout, in world units (y up, the table at y = 0)
const CARD = {x: -2.0, z: 0.25, w: 3.55, d: 1.6};
const TERM = {x: 2.0, z: 0.0, w: 3.75, d: 2.3};
const startX = CARD.x - (TEXT.length * ADV) / 2, startZ = CARD.z + 0.3;
const endX = TERM.x - TERM.w / 2 + 0.22, endZ = TERM.z - TERM.d / 2 + 0.95;

const cardFace = (label: boolean, expr: boolean) => canvasTex(1024, 448, (g, w, h) => {
  g.fillStyle = '#1b1f27'; g.fillRect(0, 0, w, h);
  g.strokeStyle = label ? C.teal : '#3a404d'; g.lineWidth = label ? 14 : 8; rr(g, 8, 8, w - 16, h - 16, 26); g.stroke();
  if (expr) {
    g.font = `500 52px ${mono}`; g.textBaseline = 'middle';
    const parts: [string, string][] = [['IO.println', C.teal], [' ', C.text], ['"Hello, world!"', C.gold]];
    let x = 70; for (const [t, c] of parts) { g.fillStyle = c; g.fillText(t, x, h * 0.46); x += g.measureText(t).width; }
  }
  if (label) { g.font = `700 50px ${mono}`; g.fillStyle = C.teal; g.textBaseline = 'alphabetic'; g.fillText(': IO Unit', w - 330, h - 44); }
});
const termFace = () => canvasTex(1024, 624, (g, w, h) => {
  g.fillStyle = '#101216'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#181b21'; g.fillRect(0, 0, w, 96);
  g.strokeStyle = 'rgba(154,163,181,0.35)'; g.lineWidth = 6; rr(g, 4, 4, w - 8, h - 8, 26); g.stroke();
  [0, 1, 2].map(k => { g.fillStyle = 'rgba(154,163,181,0.45)'; g.beginPath(); g.arc(50 + k * 40, 48, 13, 0, Math.PI * 2); g.fill(); });
  g.font = `600 40px ${FONT}`; g.fillStyle = C.dim; g.textBaseline = 'middle'; g.fillText('Terminal', 180, 50);
});

type P = {evaluated: number; rise: number; back: number; w: number; h: number; cam: {p: V3; look: V3; fov: number}};
/** evaluated: 0..1 (the card's face turns into the action); rise: frames since "executed" (or -1); back: 0..1, the () returning. */
export const Letters3D: React.FC<P> = ({evaluated, rise, back, w, h, cam}) => {
  const tex = useMemo(() => ({a: cardFace(false, true), b: cardFace(true, false), t: termFace()}), []);
  const mats = useMemo(() => ({
    side: new THREE.MeshStandardMaterial({color: '#262b35', roughness: 0.6}),
    a: new THREE.MeshBasicMaterial({map: tex.a, transparent: true, toneMapped: false}),
    b: new THREE.MeshBasicMaterial({map: tex.b, transparent: true, toneMapped: false}),
    t: new THREE.MeshBasicMaterial({map: tex.t, toneMapped: false}),
    gold: new THREE.MeshStandardMaterial({color: C.gold, roughness: 0.35, metalness: 0.25, emissive: new THREE.Color('#5a3c08'), emissiveIntensity: 0.35}),
    shadow: new THREE.ShadowMaterial({opacity: 0.5, color: new THREE.Color('#000000'), transparent: true, depthWrite: false}),
  }), [tex]);
  mats.a.opacity = 1 - evaluated; mats.b.opacity = evaluated;
  const chars = Array.from(TEXT);
  return (
    <ThreeCanvas width={w} height={h} shadows gl={{alpha: true, antialias: true}} camera={{position: cam.p, fov: cam.fov, near: 0.1, far: 100}}>
      <Cam p={cam.p} look={cam.look} fov={cam.fov} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#dfe8ff', '#2a2116', 0.5]} />
      <directionalLight position={[-6, 4.5, 2.5]} intensity={1.7} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
        shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-camera-near={0.5} shadow-camera-far={30} shadow-bias={-0.0006} />
      {/* the table takes the shadows only */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={mats.shadow}><planeGeometry args={[20, 12]} /></mesh>
      {/* the action's card: two faces cross-faded (expression, then the action's label) */}
      <mesh position={[CARD.x, 0.04, CARD.z]} receiveShadow castShadow material={mats.side}><boxGeometry args={[CARD.w, 0.08, CARD.d]} /></mesh>
      <mesh position={[CARD.x, 0.081, CARD.z]} rotation={[-Math.PI / 2, 0, 0]} material={mats.a} receiveShadow><planeGeometry args={[CARD.w, CARD.d]} /></mesh>
      <mesh position={[CARD.x, 0.082, CARD.z]} rotation={[-Math.PI / 2, 0, 0]} material={mats.b} receiveShadow><planeGeometry args={[CARD.w, CARD.d]} /></mesh>
      <mesh position={[CARD.x, 0.083, CARD.z]} rotation={[-Math.PI / 2, 0, 0]} material={mats.shadow} receiveShadow><planeGeometry args={[CARD.w, CARD.d]} /></mesh>
      {/* the terminal, lying beside it */}
      <mesh position={[TERM.x, 0.04, TERM.z]} receiveShadow castShadow material={mats.side}><boxGeometry args={[TERM.w, 0.08, TERM.d]} /></mesh>
      <mesh position={[TERM.x, 0.081, TERM.z]} rotation={[-Math.PI / 2, 0, 0]} material={mats.t} receiveShadow><planeGeometry args={[TERM.w, TERM.d]} /></mesh>
      <mesh position={[TERM.x, 0.083, TERM.z]} rotation={[-Math.PI / 2, 0, 0]} material={mats.shadow} receiveShadow><planeGeometry args={[TERM.w, TERM.d]} /></mesh>
      {/* the letters: flat on the card once evaluated, then rising one by one into the terminal */}
      {chars.map((ch, i) => {
        if (ch === ' ' || evaluated <= 0) return null;
        const t0 = i * 4, p = rise < 0 ? 0 : smooth(cl01((rise - t0) / 20));
        const lift = Math.sin(Math.PI * p) * 1.1;
        const x = lerp(startX + i * ADV, endX + i * ADV, p), z = lerp(startZ, endZ, p);
        const y = 0.085 + lift;
        const rx = lerp(-Math.PI / 2, 0, smooth(cl01(p * 1.4)));
        const dz = lerp(0.04, 1, smooth(cl01(p * 2)));
        return <mesh key={i} geometry={glyph(ch)} material={mats.gold} position={[x, y, z]} rotation={[rx, 0, 0]} scale={[1, 1, dz]} castShadow />;
      })}
      {/* the () that comes back to the card */}
      {back > 0 ? ['(', ')'].map((ch, k) => {
        const p = smooth(back);
        const x = lerp(endX + (TEXT.length + 0.6 + k) * ADV, CARD.x - 0.25 + k * ADV, p), z = lerp(endZ, CARD.z + 0.25, p);
        return <mesh key={ch} geometry={glyph(ch)} material={mats.gold} position={[x, 0.085 + Math.sin(Math.PI * p) * 0.6, z]} rotation={[0, 0, 0]} castShadow />;
      }) : null}
    </ThreeCanvas>
  );
};
