// Canvas textures and small 3D pieces shared by part 7's 3D scenes.
import React, {useMemo} from 'react';
import {THREE, drawTexture} from './lib3d';
import {C, FONT, MONO} from './kit';
import {ARCH, Arch, W} from './world';

const mnem = '#7fc4ff';
/** A code card as a texture: optional architecture tab, then mono lines (asm colouring when arch is given). */
export const cardTexture = (lines: string[], o: {arch?: Arch; head?: string; w?: number; h?: number; size?: number; border?: string} = {}) => {
  const {arch, head, w = 1200, h = 640, size = 52, border = C.violet} = o;
  return drawTexture(w, h, (g) => {
    g.fillStyle = '#1b1e25'; g.fillRect(0, 0, w, h);
    const col = arch ? ARCH[arch].c : border;
    g.strokeStyle = col; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
    let y0 = 40;
    if (arch || head) {
      g.fillStyle = col; g.globalAlpha = 0.22; g.fillRect(0, 0, w, 84); g.globalAlpha = 1; g.fillRect(0, 80, w, 6);
      g.font = `800 42px ${FONT}`; g.fillStyle = col; g.textBaseline = 'middle'; g.fillText(arch ? ARCH[arch].t : head!, 32, 44);
      y0 = 130;
    }
    g.textBaseline = 'middle';
    lines.forEach((l, i) => {
      const y = y0 + i * size * 1.45 + size * 0.5;
      g.font = `600 ${size}px ${MONO}`;
      if (!arch) { g.fillStyle = C.text; g.fillText(l, 36, y); return; }
      const t = l.trimStart(); const x0 = 36 + (l.length - t.length) * size * 0.6;
      if (/^[\w.]+:$/.test(t) || t.startsWith(';')) { g.fillStyle = C.dim; g.fillText(l, 36, y); return; }
      const [m, ...rest] = t.split(' ');
      g.fillStyle = mnem; g.fillText(m, x0, y);
      g.fillStyle = C.text; g.fillText(' ' + rest.join(' '), x0 + m.length * size * 0.6, y);
    });
  });
};
/** A checkerboard texture (8 x 8, or n x n). */
export const boardTexture = (n = 8, a = W.maple, b = W.walnut, px = 64) => drawTexture(n * px, n * px, (g) => {
  for (let r = 0; r < n; r++) for (let f = 0; f < n; f++) { g.fillStyle = (r + f) % 2 ? b : a; g.fillRect(f * px, r * px, px, px); }
});
/** A 3D chessboard: a walnut slab with a checkered top, centred on the origin, side `size`. */
export const Board3D: React.FC<{size?: number; position?: [number, number, number]; rotation?: [number, number, number]; tex?: THREE.Texture; frame?: string}> = ({size = 4, position = [0, 0, 0], rotation = [0, 0, 0], tex, frame = W.walnutD}) => {
  const t = useMemo(() => tex ?? boardTexture(), [tex]);
  return <group position={position} rotation={rotation}>
    <mesh position={[0, -0.09, 0]} castShadow receiveShadow><boxGeometry args={[size * 1.08, 0.16, size * 1.08]} /><meshStandardMaterial color={frame} roughness={0.6} /></mesh>
    <mesh position={[0, 0.0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[size, size]} /><meshStandardMaterial map={t} roughness={0.55} /></mesh>
  </group>;
};
/** Square (file 0..7, rank 0..7) to local board coordinates, rank 0 at the far side. */
export const sq3 = (file: number, rank: number, size = 4): [number, number] => [(-size / 2) + (file + 0.5) * size / 8, (-size / 2) + (rank + 0.5) * size / 8];
/** A turned chess piece from a lathe profile (x = radius, y = height). */
export const lathe = (pts: [number, number][], seg = 40) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
export const PAWN3 = lathe([[0, 0], [0.2, 0], [0.2, 0.05], [0.14, 0.09], [0.09, 0.22], [0.12, 0.25], [0.07, 0.29], [0.11, 0.36], [0.1, 0.42], [0.05, 0.47], [0, 0.48]]);
export {THREE};
