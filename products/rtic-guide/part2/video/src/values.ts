// Every value on screen comes from check/check.py, which writes check/values.json (copied here as src/values.json;
// tools/values-check.mjs keeps the two equal and asserts the values the scenes show).
// Outputs, commands, the verbose log, size figures, priority defaults, the hardware.rs time trace and all 18 listings.
import VJ from './values.json';

type Seg = [string, number, number, number];
export const V = VJ as any as {
  outputs: {hardware: string[]; locals: string[]; idle: string[]; 'idle-wfi': string[]; init: string[]};
  commands: Record<'locals' | 'init' | 'idle' | 'idle-wfi' | 'hardware' | 'plain_locals' | 'size', string>;
  allOk: string;
  log: string[];
  size: {text: number; data: number; bss: number; dec: number; hex: string; flashLimit: number};
  priority: {software: number; hardware: number; idle: number; hardwareZero: string};
  trace: {segments: Seg[]; flag: [number, number][]; end: number};
  listings: Record<string, string>;
  checks: number;
};
export const L = V.listings;
/** A number from a listing, e.g. num(L.common_init, /local_to_foo: (\d+)/). Throws if the listing lacks it. */
export const num = (src: string, re: RegExp) => {
  const m = re.exec(src);
  if (!m) throw new Error(`values: ${re} not in listing`);
  return m[1];
};
/** "foo: local_to_foo = 1" -> "1" */
export const lastNum = (line: string) => num(line, /(\d+)\s*$/);
