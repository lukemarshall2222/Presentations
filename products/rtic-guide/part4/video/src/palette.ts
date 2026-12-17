// Lock to the Ceiling's colours. The chrome, code and console are the RTIC series' own (brief: "Series look");
// the kitchen line is this video's illustration world (outline header, Palette).
import {C} from './kit';

/** Series code pane: Rust syntax colours on the panel ground. */
export const CODE = {
  bg: C.panel, border: C.line, text: C.text,
  kw: '#ff7b72', type: '#d2a8ff', str: '#a5d6ff', com: '#8b949e', num: '#79c0ff', fn: '#ffa657',
};
/** Series console pane. */
export const CON = {bg: '#0a0d12', cmd: C.dim, out: '#7ee787', err: '#ff6b6b'};
/** Series priority scale (higher = more urgent). */
export const PRIO = ['#6e7681', '#58a6ff', '#3fb950', '#d29922', '#f78166', '#bc8cff'];
export const ERR = '#ff6b6b';
export const RING = '#f2cc60';

/** The kitchen line (illustration). */
export const K = {
  slate: '#14181f', steel: '#9aa4ae', steelHi: '#d7dde3', steelLo: '#5f6870', tile: '#232a35', tileLine: '#2c3441',
  ink: '#e8edf2', toque: '#f4f1ea', toqueShade: '#d9d4c8',
  sw: '#5fd1b5', hw: '#ff8a3d', init: '#7aa2d6', idle: '#9aa3ae',
  shared: '#e5a83b', local: '#b39ddb', red: '#ff5a5a', dayDot: '#ffd23f',
  wood: '#a7774a', woodDark: '#6e4a2b', board: '#f7f5ef', brush: '#151515', paper: '#b58a5a', paperDark: '#8d6a43',
  plate: '#eef0f2', plateRim: '#c9ced4', sauce: '#c2452d', lamp: '#ff9d3a', canvas: '#c8b48a', canvasDark: '#8f7c57',
};
export type Role = 'sw' | 'hw' | 'init' | 'idle';
export const roleColor = (r: Role) => K[r];
