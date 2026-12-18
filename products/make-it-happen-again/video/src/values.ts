// Every address, listing, layout and series on screen comes from check/check.py, which writes check/values.json
// (copied here as src/values.json; tools/values-check.mjs keeps the two equal and checks what the scenes say).
import VJ from './values.json';
export const V = VJ as any;
/** A whole number with thin commas, as the narration says it. */
export const n = (x: number) => x.toLocaleString('en-US');
/** Hex as it is written on screen: 0x, upper case, at least w digits. */
export const hx = (v: number, w = 0) => '0x' + v.toString(16).toUpperCase().padStart(w, '0');
export const CODE = V.code as Record<string, string>;
