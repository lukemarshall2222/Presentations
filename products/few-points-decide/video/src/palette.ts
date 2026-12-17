// Few Points Decide's colour roles: a pasture, the source's orange circles and black squares,
// a blue fence line, dotted strip edges and bold rings.
import {C} from './kit';

export const G = {
  grass: '#2c4a2a', grass2: '#355a31', grassDark: '#203a1f', mown: '#557e45', mownStripe: '#62904f',
  circle: '#f08a3c', circleEdge: '#6b2f08', square: '#121212', squareEdge: '#e9e6dc',
  fence: C.blue, ring: '#0a0a0a', ringHalo: '#f4f1e8',
  wood: '#a8794a', woodDark: '#6f4b2a', hedge: '#2f6b2c', hedgeEdge: '#4f9442',
  warm: '#f08a3c', cool: '#6aa9ff', water: '#4a90c8', waterEdge: '#9fd0f5',
  tag: '#f2c94c', tagEdge: '#8a6a12', red: C.red, hay: '#d9b45a', hayDark: '#9c7a2e',
};
/** Fallback chain for glyphs a web font may lack. */
export const monoStack = (mono: string) => `${mono}, "Menlo", "Apple Symbols", "STIX Two Math", monospace`;
export const MATH = '"STIX Two Math", "Cambria Math", "Times New Roman", serif';
