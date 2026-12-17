// Colour roles. Series-standard (all six RTIC videos): the priority scale, the code pane's Rust colours,
// the console strip. This video's own: the instrument bench (outline header palette), via C in kit.tsx.
import {C} from './kit';

/** Priority colour scale, wherever priorities are coloured: 0..5, higher = more urgent. */
export const PRIO = ['#6e7681', '#58a6ff', '#3fb950', '#d29922', '#f78166', '#bc8cff'];
/** Rust syntax colours for code panes (series-standard). */
export const CODE = {kw: '#ff7b72', ty: '#d2a8ff', str: '#a5d6ff', com: '#8b949e', num: '#79c0ff', fn: '#ffa657', text: '#e6edf3'};
/** Task chips (R2): A teal, B coral, C violet, D green. */
export const TASK: Record<string, string> = {A: C.teal, B: C.coral, C: C.violet, D: C.green};
export const MATH = '"STIX Two Math", "Cambria Math", "Times New Roman", serif';
export const SERIF = '"Iowan Old Style", "Palatino", "Georgia", serif';
export const monoStack = (mono: string) => `${mono}, "Menlo", "Apple Symbols", "STIX Two Math", monospace`;
