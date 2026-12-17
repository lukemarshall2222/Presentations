// Every value on screen. check/check.py writes check/values.json (copied here as src/values.json;
// tools/values-check.mjs keeps the two equal and asserts what the scenes show).
import VJ from './values.json';

type Row = {n: number; instant: number; timeout: number; hal_ms: number; result: 'ok' | 'timeout'; at: number};
export const V = VJ as any as {
  outputs: Record<string, string[]>;
  cap1_before_first_receive: string[];
  select: {short: [string, number]; long: [string, number]};
  loop: Row[];
  drift: {work_ms: number; relative: number[]; absolute: number[]; drift_ms: number};
  timer_queue: {arrivals: [number, string][]; order: number[]; compares: number[]};
  wraps: {'16bit_ms': number; '32bit_min': number; '64bit_years': number};
  race: {bits: number; true_us: number; overflows_read: number; counter_read: number; naive_us: number; error_us: number; half_periods_read: number; fixed_us: number};
  copies: {buffer_bytes: number; copies: number; bytes_by_value: number; pointer_bytes: number; bytes_by_pointer: number};
  pool: {capacity: number; block: string; allocs: number};
  code: Record<string, string>;
  console: Record<string, string[]>;
  exit_line: string;
  consts: {capacity_s1: number; capacity_s2: number; mono_hz: number; delay_ms: number; select_limits: number[]; period_ms: number; window_ms: number; tick_hz: number; prescaler: number; third_wait: number; start_ms: number};
};
export const CODE = V.code;
export const CON = V.console;
/** the Err(…) at the end of a printed line */
export const errOf = (line: string) => line.slice(line.indexOf('Err('));
export const fmtInt = (n: number) => n.toLocaleString('en-US');
