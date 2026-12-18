// Every figure on screen comes from check/check.py, which models each checksum, CRC, digest, mesh, boot and sum and writes
// check/values.json (copied here as src/values.json; tools/values-check.mjs keeps the two equal and checks what the scenes say).
import VJ from './values.json';
export const V = VJ as any;
/** A whole number with commas, as the narration says it. */
export const n = (x: number) => x.toLocaleString('en-US');
/** Bytes as two-digit hex. */
export const hx = (x: number) => x.toString(16).toUpperCase().padStart(2, '0');
