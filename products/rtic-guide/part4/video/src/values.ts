// Every value on screen comes from check/check.py, which writes check/values.json (copied here as
// src/values.json; tools/values-check.mjs keeps the two equal and asserts what the scenes show).
import VJ from './values.json';

type Out = {output: string[]};
type Listing = {file: string; text: string};
type Console = {cmd: string; example: string; lines: string[]};
export type StripSeg = {task: string; level: number; events: [string, string][]; instant: boolean};
export const V = VJ as any as {
  lock: Out & {ceiling: number; priorities: Record<string, number>; strip: StripSeg[]};
  multilock: Out & {before: number[]; after: number[]};
  'only-shared-access': Out & {key: string};
  'lock-free': Out & {counts: number[]};
  locals: Out & {initial: Record<string, number>; final: Record<string, number>};
  destructure: Out & {abc: number[]};
  'static-resources-in-init': Out & {messages: number[]};
  ceilings: Record<string, number>;
  priorities: Record<string, Record<string, number>>;
  defaults: {software: number; hardware: number; idle: number};
  refused_shown: {title: string; lines: {task: string; code: string}[]; error: string}[];
  lost_update: {start: number; lost: number; right: number; plates: number; cooks: number[]; ceiling: number};
  listings: Record<string, Listing>;
  consoles: Record<string, Console>;
};
/** A listing by the beat it belongs to (S1.1, S3.3, ...). */
export const LST = (beat: string) => {
  const l = V.listings[beat];
  if (!l) throw new Error(`no listing for ${beat}`);
  return l.text;
};
export const CONS = (beat: string) => {
  const c = V.consoles[beat];
  if (!c) throw new Error(`no console for ${beat}`);
  return c;
};
/** Line index (0-based) of the first line of a listing containing a piece of text. */
export const lineOf = (code: string, needle: string, from = 0) => {
  const i = code.split('\n').findIndex((l, k) => k >= from && l.includes(needle));
  if (i < 0) throw new Error(`listing has no line with ${needle}`);
  return i;
};
