// Every figure on screen comes from check/check.py, which recomputes the outline's arithmetic and writes check/values.json
// (copied here as src/values.json; tools/values-check.mjs keeps the two equal and checks what the scenes and narration say).
import VJ from './values.json';
export const V = VJ as any;
/** A whole number with commas. */
export const n = (x: number) => x.toLocaleString('en-US');
