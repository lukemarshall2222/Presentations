// Granite as low-poly facets, worked out once per surface and reused on every frame.
import React from 'react';
import {rnd} from './kit';
const hex = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lit = (c: string, k: number) => '#' + hex(c).map(v => Math.max(0, Math.min(255, Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k)))).toString(16).padStart(2, '0')).join('');
/** Triangles over a jittered grid. amp is how far a facet's shade strays from the base colour. */
export const facets = (x: number, y: number, w: number, h: number, cell: number, seed: string, base: string, amp = 0.16): React.ReactElement => {
  const nx = Math.ceil(w / cell), ny = Math.ceil(h / cell);
  const pt = (i: number, j: number): [number, number] => [x + (i + (rnd(`${seed}x${i},${j}`) - 0.5) * 0.8) * cell, y + (j + (rnd(`${seed}y${i},${j}`) - 0.5) * 0.8) * cell];
  const out: React.ReactElement[] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
    const flip = rnd(`${seed}f${i},${j}`) > 0.5;
    (flip ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]).forEach((t, k) => {
      // light falls from the upper left: facets leaning that way are a little brighter
      const s = (rnd(`${seed}s${i},${j},${k}`) - 0.5) * 2 * amp + (k ? -0.25 : 0.25) * amp;
      const fill = lit(base, s);
      out.push(<polygon key={`${i},${j},${k}`} points={t.map(p => p.map(v => v.toFixed(1)).join()).join(' ')} fill={fill} stroke={fill} strokeWidth={1} />);
    });
  }
  return <g>{out}</g>;
};
