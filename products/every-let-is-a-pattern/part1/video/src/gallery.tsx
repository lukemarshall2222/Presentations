// Helpers copied from js-animation-gallery/src/lib.tsx and adapted to this project: frame numbers come from the
// scene's useS() outside the canvas and are passed in as props (the scene contexts do not reach inside a
// <ThreeCanvas>), canvases can be any size, and canvas text waits for the web fonts.
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {MONO, FONT} from './kit';
import {loadFont as loadMonoFont} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadFigtreeFont} from '@remotion/google-fonts/Figtree';
import {paintRust} from './rustkit';

/** The code font, quoted for a canvas font string. */
export const MONO_CSS = MONO.includes('"') || MONO.includes("'") ? MONO : `"${MONO}"`;
const FONT_CSS = FONT.includes('"') || FONT.includes("'") ? FONT : `"${FONT}"`;

export type V3 = [number, number, number];

/** Moves the default camera; call with frame-computed values. */
export const Cam: React.FC<{p: V3; look?: V3; fov?: number}> = ({p, look = [0, 0, 0], fov = 40}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.set(...p); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); });
  return null;
};

/** Where a 3D point lands in a w×h canvas (pixels from its top-left). */
export const project = (pt: V3, p: V3, look: V3, fov: number, w: number, h: number): [number, number] => {
  const c = new THREE.PerspectiveCamera(fov, w / h, 0.1, 1000); c.position.set(...p); c.lookAt(...look); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const v = new THREE.Vector3(...pt).project(c);
  return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h];
};

/** A 3D canvas of any size, with a camera set from props. */
export const Stage3D: React.FC<{w: number; h: number; p: V3; look?: V3; fov?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w, h, p, look, fov, children, style}) => (
  <ThreeCanvas width={w} height={h} style={style} camera={{position: p, fov: fov ?? 40, near: 0.1, far: 1000}}>
    <Cam p={p} look={look} fov={fov} />
    {children}
  </ThreeCanvas>
);

/** Put inside a canvas with post-processing: an EffectComposer is ready only a few commits after mounting, so this
    redraws a few times for frame f before letting the frame be captured. */
export const Settle: React.FC<{f: number; draws?: number}> = ({f, draws = 4}) => {
  const advance = useThree((s) => s.advance);
  useEffect(() => { const h = delayRender('settle'); let n = 0, id = 0; const go = () => { advance(performance.now()); if (++n < draws) id = requestAnimationFrame(go); else continueRender(h); }; id = requestAnimationFrame(go); return () => { cancelAnimationFrame(id); continueRender(h); }; }, [f]);
  return null;
};

/** True once the video's fonts are loaded (holds the render until then). Put it in the deps of any texture that draws text. */
export const useFontsReady = () => {
  const [ready, setReady] = useState(false);
  const [h] = useState(() => delayRender('fonts for canvas textures'));
  useEffect(() => {
    // The font loader adds each face to document.fonts only once it has loaded, so document.fonts.load alone can
    // resolve early and canvas text then comes out in a fallback or synthesized bold (differently per tab). Asking
    // for the kit's fonts again with the kit's own options returns the loader's promises (no new requests), so this
    // waits for every face first, then for document.fonts.
    Promise.all([loadMonoFont('normal', {weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext', 'greek']}).waitUntilDone(),
      loadFigtreeFont('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']}).waitUntilDone()])
      .then(() => Promise.all([document.fonts.load(`700 40px ${MONO_CSS}`), document.fonts.load(`400 40px ${MONO_CSS}`), document.fonts.load(`700 40px ${FONT_CSS}`)]))
      .then(() => document.fonts.ready).then(() => { setReady(true); continueRender(h); });
  }, []);
  return ready;
};

/** One line of Rust drawn on a 2D canvas in the kit's syntax colours (each token at its monospace column). */
export const drawRust = (g: CanvasRenderingContext2D, line: string, x: number, y: number, size: number) => {
  g.font = `400 ${size}px ${MONO_CSS}`; g.textBaseline = 'middle';
  let col = 0;
  for (const n of paintRust(line)) {
    if (typeof n === 'string') { col += n.length; continue; }
    const el = n as React.ReactElement<{style: {color: string}; children: string}>;
    const t = String(el.props.children);
    g.fillStyle = el.props.style.color;
    g.fillText(t, x + col * size * 0.6, y);
    col += t.length;
  }
};

/** A code card as a texture: a dark panel with a violet top edge and lines of Rust. Sizes in texture pixels. */
export const cardTexture = (lines: string[], o: {w: number; h: number; size: number; pad: number; padTop: number; draw?: (g: CanvasRenderingContext2D) => void}) => {
  const c = document.createElement('canvas'); c.width = o.w; c.height = o.h;
  // willReadFrequently keeps the canvas on the CPU: a GPU canvas rasterizes text differently from one page load to the next
  const g = c.getContext('2d', {willReadFrequently: true})!;
  const r = 30;
  g.fillStyle = '#1b1e25'; g.beginPath(); g.roundRect(0, 0, o.w, o.h, r); g.fill();
  g.strokeStyle = 'rgba(179,157,255,0.45)'; g.lineWidth = 4; g.beginPath(); g.roundRect(2, 2, o.w - 4, o.h - 4, r); g.stroke();
  g.save(); g.beginPath(); g.roundRect(0, 0, o.w, o.h, r); g.clip(); g.fillStyle = '#b39dff'; g.fillRect(0, 0, o.w, 10); g.restore();
  lines.forEach((l, i) => drawRust(g, l, o.pad, o.padTop + (i + 0.5) * o.size * 1.5, o.size));
  o.draw?.(g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};

export {THREE};
