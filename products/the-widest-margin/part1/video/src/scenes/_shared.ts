// Shared imports for the scene files (not a scene module).
export * from '../motifs';
export {rnd, gauss} from '../kit';
import type {Pl} from '../motifs';

/** The standard plane: 0..7 on both axes, left of centre, text to its right from x = 1000. */
export const PL: Pl = {cx: 200, cy: 965, k: 96};
/** The countdown ring's place (top right). */
export const RING = {x: 1760, y: 250};

/** A 3-D colour look-up table as a .cube string: f maps r, g, b in 0..1 to a colour. Rows loop b, g, r with r fastest. */
export const cube = (n: number, f: (r: number, g: number, b: number) => [number, number, number], title = 'grade') => {
  const rows: string[] = [`TITLE "${title}"`, `LUT_3D_SIZE ${n}`];
  for (let b = 0; b < n; b++) for (let g = 0; g < n; g++) for (let r = 0; r < n; r++) {
    const o = f(r / (n - 1), g / (n - 1), b / (n - 1)).map(v => Math.max(0, Math.min(1, v)).toFixed(4));
    rows.push(o.join(' '));
  }
  return rows.join('\n');
};
