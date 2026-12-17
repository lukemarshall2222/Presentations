// The poem card: poem.txt as a sheet of paper, eight lines with the blank line after the fourth.
// Shared by both videos of this project (copied unchanged); depends only on kit, palette and rustkit.
// Line indices are those of POEM: 0..3 first stanza, 4 the blank line, 5..8 second stanza.
import React from 'react';
import {C, MONO, rgba, useS} from './kit';
import {monoStack} from './palette';
import {rustGeom, ADV, LH} from './rustkit';

type K = string | number;

/** The file's lines, copied from check/cases/*\/poem.txt. */
export const POEM = [
  "I'm nobody! Who are you?",
  'Are you nobody, too?',
  "Then there's a pair of us - don't tell!",
  "They'd banish us, you know.",
  '',
  'How dreary to be somebody!',
  'How public, like a frog',
  'To tell your name the livelong day',
  'To an admiring bog!',
];

const PAPER = '#f1ead9', PAPER2 = '#ddd2ba', INK = '#2a2620';
const PAD_X = 32, PAD_Y = 22, TAB_H = 46;

/** Same helpers as rustGeom: lineY(i) centre, lineTop(i), colX(c), lh, cw. */
export const poemGeom = (x: number, y: number, s = 26) => rustGeom(x, y, s, 'poem.txt');
/** The card's size at font size s. */
export const poemSize = (s = 26) => ({
  w: Math.round(Math.max(...POEM.map(l => l.length)) * s * ADV + 2 * PAD_X + 8),
  h: Math.round(TAB_H + 2 * PAD_Y + POEM.length * s * LH),
});

type Hl = {line: number; at: K; color?: string; from?: number; to?: number};
export type PoemCardProps = {
  x: number; y: number; s?: number; at: K; d?: number; out?: K;
  hl?: Hl[];                               // a marker-pen stroke on a line, or on columns from..to
  dimLines?: {lines: number[]; at: K}[];   // these lines fade back from the cue on
  title?: string;
};
export const PoemCard: React.FC<PoemCardProps> = ({x, y, s = 26, at, d = 0, out, hl = [], dimLines = [], title = 'poem.txt'}) => {
  const S = useS();
  if (S.f < S.at(at, d)) return null;
  const sp = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const {w, h} = poemSize(s);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 30}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '10px 34px 10px 10px', background: `linear-gradient(165deg, ${PAPER}, #e9dfc9 78%, ${PAPER2})`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      {/* the turned corner */}
      <svg style={{position: 'absolute', right: 0, top: 0}} width={46} height={46}>
        <path d="M0,0 C6,18 4,30 0,46 C16,40 30,42 46,46 Z" fill="#cbbe9f" />
      </svg>
      <div style={{position: 'absolute', left: PAD_X, right: PAD_X, top: TAB_H - 2, height: 2, background: rgba('#8a7d60', 0.35)}} />
      <div style={{position: 'absolute', left: PAD_X, top: 10, fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700, color: '#7d7157'}}>{title}</div>
      {hl.map((k, i) => {
        if (!S.on(k.at)) return null;
        const p = S.ease(k.at, 12);
        const n = POEM[k.line].length;
        const x0 = PAD_X + (k.from ?? 0) * s * ADV - 6, x1 = PAD_X + (k.to ?? n) * s * ADV + 6;
        return <div key={i} style={{position: 'absolute', left: x0, top: TAB_H + PAD_Y + k.line * s * LH + s * 0.12, width: (x1 - x0) * p, height: s * (LH - 0.24), borderRadius: 6, background: rgba(k.color ?? C.gold, 0.62)}} />;
      })}
      {POEM.map((l, i) => {
        const dim = dimLines.reduce((a, dl) => dl.lines.includes(i) ? Math.max(a, S.lin(dl.at, 10)) : a, 0);
        return <div key={i} style={{position: 'absolute', left: PAD_X, top: TAB_H + PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: monoStack(MONO), fontSize: s, fontWeight: 500, whiteSpace: 'pre', color: INK, opacity: 1 - 0.66 * dim}}>{l}</div>;
      })}
    </div>
  );
};
