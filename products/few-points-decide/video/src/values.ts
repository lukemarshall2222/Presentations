// Every value on screen. Toy data and everything computed from it come from check/check.py,
// which writes check/values.json (copied here as src/values.json; tools/values-check.mjs keeps them equal).
// Study figures are exactly as the source states them (outline, S10 and S8).
import VJ from './values.json';

export type Pt = [number, number];
export const V = VJ as any as {
  field: {orange: Pt[]; black: Pt[]; w: Pt; b: number; width: number; sv: number[]; alpha: Record<string, number>; hullO: Pt[]; hullB: Pt[]; c: Pt; d: Pt; gap: number};
  swing: {spans: Record<string, number>; normals: Record<string, [number, number]>; best: number};
  stray: {p: Pt; hullO: Pt[]; redO: Pt[]; redB: Pt[]; c: Pt; d: Pt; gap: number;
    soft: {C: number; w: Pt; b: number; width: number; sv: number[]; errors: number; alpha: Record<string, number>}[]; slack: Record<string, number>};
  ring: {pts: Pt[]; y: number[]; heights: number[]; cut: number; radius: number; best: {acc: number}; tries: Record<string, {w: Pt; b: number; acc: number}>};
  count: number;
  rbf: number[];
  vote: {x: Pt; sv: number[]; parts: number[]; b: number; total: number};
  sparse: {l2: number[]; l1: number[]; kept: number};
  nov: {pts: Pt[]; centre: Pt; R: number; outside: number[]; sv: number[]; nu: number; outPct: number; svPct: number};
  eps: {eps: number; err: number[]; cost: number[]};
};

/** All 18 field points, circles first (indices 0–8), then squares (9–17), as check.py numbers them. */
export const FIELD: Pt[] = [...V.field.orange, ...V.field.black];
export const FIELD_Y = FIELD.map((_, i) => (i < 9 ? 1 : -1));
/** The field plus the stray: circles 0–8, the stray 9, squares 10–18 (check.py's X2). */
export const FIELD2: Pt[] = [...V.field.orange, V.stray.p, ...V.field.black];
export const FIELD2_Y = FIELD2.map((_, i) => (i < 10 ? 1 : -1));

export const fmtInt = (n: number) => n.toLocaleString('en-US');

export * from './figures.mjs';
