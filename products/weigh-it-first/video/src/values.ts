// Every figure on screen comes from check/check.py, which writes check/values.json
// (copied here as src/values.json; tools/values-check.mjs keeps the two equal and checks what the scenes say).
import VJ from './values.json';
export const V = VJ as any;
/** A whole number with commas, as written on screen. */
export const n = (x: number) => x.toLocaleString('en-US');
/** Bytes with a thin space before the unit. */
export const B = (x: number) => `${n(x)} B`;
