// Pieces shared by Part 3's scenes: word lookup, the pause-beat question card, a code span.
import React from 'react';
import {C, FONT, MONO, rgba} from '../kit';
import {paintSml} from '../motifs';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** Scene-local frame of the nth occurrence (0-based) of an exact spoken word (punctuation ignored, case-insensitive).
    Exact word comparison by index, so letter-by-letter names can't misfire. */
export const wordF = (id: string, word: string, nth = 0) => {
  let k = 0;
  const want = word.toLowerCase();
  for (const w of TIMING[id].words) {
    if (w.w.toLowerCase().replace(/[^a-z0-9'-]/g, '') === want && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  }
  throw new Error(`${id}: no word "${word}" #${nth}`);
};

/** The question shown during a countdown (series style, from Part 1). */
export const Question: React.FC<{x: number; y: number; w: number; o?: number; children?: React.ReactNode}> = ({x, y, w, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '20px 30px', borderRadius: 20, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.55)}`, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, lineHeight: 1.35}}>
    <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.amber, marginBottom: 6}}>Your turn</div>
    {children}
  </div>
);
export const code = (t: string, s?: number) => <span style={{fontFamily: MONO, fontSize: s ?? '0.9em', fontWeight: 600, whiteSpace: 'pre'}}>{paintSml(t)}</span>;
