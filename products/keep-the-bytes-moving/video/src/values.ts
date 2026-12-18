// Every value on screen comes from check/check.py, which writes check/values.json (copied here as
// src/values.json; tools/values-check.mjs keeps the two equal and asserts what the scenes show).
import VJ from './values.json';
export type Snap = {pos: Record<string, number>; at: Record<string, number>; full: number[]; op?: string};
export const V = VJ as any as {
  bytes: Record<string, {hex: string; bits: number[]}>;
  frameH: number[]; frames_hi: number[][]; trace_hel: number[]; trace_uu3: number[]; clock: number[];
  baud: number; bytes_s: number; overhead: number; eth_bytes_s: number; eth_ratio: number;
  cable: {loss_m: number; readable_v: number; end_m: number; low_v: number; high_v: number; low_lost_m: number; high_at_end_v: number};
  spi: {tx: string; rx: string; rx2: string; states: [number[], number[]][]; ff: [number[], number[]][]};
  bitbang: {per_bit: number; per_byte: number; spi_mhz: number; timer_mhz: number};
  i2c: {flags: [string, 'c' | 'p'][]; addr: string; kb: number; plates: string[]; flipped: string};
  screen: {w: number; h: number; bpp: number; kb: number; fps: number; mb_s: number; mbit_s: number; per_wire: number};
  port: {old: number[]; data: number[]; ored: number[]; cleared: number[]; right: number[]};
  card: {wires: number; rare: number; times: number; total: number};
  fifo: {size: number; half: number; us_per_byte: number; response_us: number; need: number; threshold: number; mbs: number; last_us: number};
  snow: {rows: {k: string; v: number; times: number; r: number}[]};
  ring_run: Snap[]; ring_fill: Snap[]; ring_gap: Snap[]; ring_wrapped: Snap; ring_write: Snap[]; samples: number[];
  stencil: {ones: number[]; mask: number[]; seven: number[]; len: number};
  three: {free: number; read: number; write: number; in_use: number[]; waiting: number[]; writable: number};
  pipe: {t: number; pos: Record<'write' | 'read' | 'processed' | 'free', number>}[]; gain: number;
  listings: Record<string, string>;
};
export const LST = (beat: string) => {
  const l = V.listings[beat];
  if (!l) throw new Error(`no listing for ${beat}`);
  return l;
};
export const fmt = (n: number) => n.toLocaleString('en-US');
