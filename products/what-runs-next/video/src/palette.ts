// What Runs Next's colours (outline header, Palette). The town is the illustration world; the stoplight's
// three colours are used only for the light; main is teal, interrupts violet, faults rose.
import {C} from './kit';

/** Code pane: a soft night syntax on the panel ground. */
export const CODE = {
  bg: '#131b30', border: C.line, text: C.text,
  kw: '#f2b950', type: '#8fd3d6', str: '#d8c79a', com: '#8f9bb6', num: '#f0a97c', fn: '#c3b0f5',
};
export const LIGHT: Record<string, string> = {Red: '#e5534b', Yellow: '#f0c23c', Green: '#4fb477'};
export const MAIN = C.teal, IRQ = C.violet, FAULT = C.rose, AMBER = C.gold;

/** The town by day. Night is these colours multiplied by NIGHT (see town.tsx), so one set of art serves both. */
export const NIGHT = {r: 0.20, g: 0.262, b: 0.42};
export const D = {
  skyTop: '#8fbbe0', skyLow: '#f3dfbd', hill: '#8ea79b', hill2: '#a9b9a6', back: '#8d97a8', back2: '#a3a9b3',
  pave: '#c9bda8', paveLine: '#aa9d87', kerb: '#e0d6c3', road: '#a39d97', cobble: '#8e8882', cobbleHi: '#b8b2ab',
  wood: '#8a5a37', woodDark: '#5d3b24', woodHi: '#b07b50', iron: '#39404f', ironHi: '#5b6579', stone: '#b9b2a6', stoneDark: '#948d82',
  grass: '#93a877', grassDark: '#758a5d', leaf: '#6f8f5f', leafHi: '#8dac78', leafDark: '#557148',
  cream: '#f4ead4', paper: '#f6f0df', ink: '#2a2f3d', glass: '#b9d3e2', glassDark: '#7e9cb3', slate: '#39434f',
};
