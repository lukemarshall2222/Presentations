// Helpers shared by the Part 5 scenes.
import React from 'react';
import {Session, ex, val0, Ex} from '../motifs';
import {FRow} from '../mod5';
import {C, FONT} from '../kit';

/** Runs a program of phrases separated by ';;'. Throws if any phrase is rejected, so a scene can't show a broken setup. */
export const runAll = (s: Session, prog: string) => {
  for (const p of prog.split(/;;\s*/).map(x => x.trim()).filter(Boolean)) {
    const r = s.run(p.endsWith(';') ? p : p + ';');
    if (r.some(l => l.k === 'tyerr' || l.k === 'parse' || l.k === 'raise')) throw new Error(`setup failed: ${p}\n${JSON.stringify(r)}`);
  }
  return s;
};
/** A bound structure's components as frame rows; values come from the engine (functions print as fn). */
export const rowsOf = (s: Session, path: string, opts: {values?: boolean} = {}): FRow[] => s.rows(path).map(r => {
  if (r.k === 'type') {
    const m = /^type (.*?)(?: = (.*))?$/.exec(r.text)!;
    return {id: r.name, kind: 'type', name: m[1], def: m[2]};
  }
  if (r.k === 'structure') return {id: r.name, kind: 'str', name: r.name};
  if (r.k === 'exception') return {id: r.name, kind: 'exn', name: r.name};
  const type = r.text.replace(/^val [^:]*: /, '');
  let value = 'fn';
  if (opts.values !== false && !type.includes('->')) value = val0(ex(s, `${path}.${r.name};`)).value;
  return {id: r.name, kind: 'val', name: r.name, value, type};
});
/** Checks two strings are equal (a computed fact a scene relies on). */
export const same = (a: string, b: string, what: string) => { if (a !== b) throw new Error(`${what}: ${a} vs ${b}`); return a; };
export {ex, val0};
export type {Ex};
/** A small rounded label. */
export const Pill: React.FC<{c?: string; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({c = C.text, s = 26, children, style}) => (
  <span style={{display: 'inline-block', fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, border: `2px solid ${c}`, borderRadius: 999, padding: '4px 18px', whiteSpace: 'nowrap', ...style}}>{children}</span>
);
