// Every figure on screen comes from check/check.py, which models the locomotive, the P-I-D loop and the motion
// profiles and writes check/values.json (copied here as src/values.json; tools/values-check.mjs keeps the two equal
// and checks what the scenes and the narration say).
import VJ from './values.json';
export const V = VJ as any;
/** A whole number with commas. */
export const n = (x: number) => x.toLocaleString('en-US');
/** A number with a fixed count of decimals, trailing zeros dropped when whole. */
export const f1 = (x: number, dp = 1) => (Math.round(x * 10 ** dp) / 10 ** dp).toString();
