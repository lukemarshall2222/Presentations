// Local Lean pieces for this video: the goal panel (a recurring element of this video only), a code frame for lines that
// change shape (insertions, swaps), and a rose message card that takes pictures as lines.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, interpolate, CL} from './kit';
import {paintLean, fixW, Ln} from './lean';

type K = string | number;

/** The goal panel: the infoview under a small "goal" heading, with a "facts you may assume" band above the ⊢ lines.
    Lines reserve their space from the start, so pointers to them never move. */
export const GoalPanel: React.FC<{
  x: number; y: number; w: number; s?: number; at?: K; out?: K; from?: any;
  facts?: Ln[]; factRows?: number; goals?: {t: string; at?: K; out?: K; c?: string; under?: K; test?: K}[];
  factsLit?: K; factsNote?: {t: string; at: K}; caption?: {t: string; at: K}; dim?: number;
}> = ({x, y, w, s = 28, at = 0, out, from = 'up', facts = [], factRows, goals = [], factsLit, factsNote, caption, dim = 1}) => {
  const S = useS();
  const lh = s * 1.45;
  const F = facts.map(l => (typeof l === 'string' ? {t: l} : l)) as Exclude<Ln, string>[];
  const rows = Math.max(1, factRows ?? F.length + (factsNote ? 1 : 0));
  const lit = factsLit === undefined ? 0 : S.ease(factsLit, 12);
  const cap = caption ? S.ease(caption.at, 14) : 0;
  return (
    <In at={at} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: rgba(C.teal, 0.07), border: `2px solid ${rgba(C.teal, 0.8)}`, padding: `${s * 0.4}px ${s * 0.7}px ${s * 0.55}px`, opacity: dim}}>
        <div style={{fontFamily: FONT, fontSize: Math.max(22, s * 0.72), fontWeight: 700, color: C.teal, marginBottom: s * 0.3}}>goal</div>
        <div style={{position: 'relative', borderRadius: 10, background: rgba(C.teal, 0.05 + 0.08 * lit), border: `1.5px dashed ${rgba(C.teal, 0.35 + 0.5 * lit)}`, padding: `${s * 0.2}px ${s * 0.5}px ${s * 0.3}px`, marginBottom: s * 0.35}}>
          <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 1, color: rgba(C.teal, 0.85), marginBottom: 2}}>facts you may assume</div>
          <div style={{position: 'relative', height: rows * lh}}>
            {F.map((ln, i) => {
              const show = ln.at === undefined ? 1 : S.ease(ln.at, 12);
              const gone = ln.out === undefined ? 0 : S.ease(ln.out, 12);
              const dm = ln.dim === undefined ? 1 : 1 - 0.6 * S.lin(ln.dim, 10);
              return <div key={i} style={{position: 'absolute', left: 0, top: i * lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: ln.c || C.text, opacity: show * (1 - gone) * dm, transform: `translateX(${(1 - show) * 16}px)`}}>{ln.c ? fixW(ln.t, i) : paintLean(ln.t, i)}</div>;
            })}
            {factsNote ? (() => { const p = S.ease(factsNote.at, 14); return (
              <div style={{position: 'absolute', left: 0, top: F.length * lh + lh * 0.12, height: lh * 0.76, display: 'flex', alignItems: 'center', gap: 12, opacity: p}}>
                <div style={{width: 160 * p, height: lh * 0.6, borderRadius: 8, border: `2px dashed ${rgba(C.slate, 0.8)}`}} />
                <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.slate, whiteSpace: 'nowrap'}}>{factsNote.t}</div>
              </div>); })() : null}
          </div>
        </div>
        <div style={{position: 'relative', height: Math.max(1, goals.length) * lh}}>
          {goals.map((g, i) => {
            const show = g.at === undefined ? 1 : S.ease(g.at, 12);
            const gone = g.out === undefined ? 0 : S.ease(g.out, 16);
            const und = g.under === undefined ? 0 : S.ease(g.under, 10);
            const test = g.test === undefined ? 0 : interpolate(S.f, [S.at(g.test), S.at(g.test) + 6, S.at(g.test) + 14], [0, 1, 0], CL);
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: i * lh, height: lh, opacity: show * (1 - gone)}}>
                {test > 0 ? <div style={{position: 'absolute', left: -8, right: -400, top: 2, bottom: 2, borderRadius: 6, background: rgba(C.green, 0.18 * test)}} /> : null}
                <div style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: g.c || C.text}}>{g.c ? fixW(g.t, i) : paintLean(g.t, i)}</div>
                {und > 0 ? <div style={{position: 'absolute', left: 0, top: lh * 0.86, width: s * 0.6 * und, height: 4, borderRadius: 2, background: C.gold}} /> : null}
              </div>
            );
          })}
          {caption && cap > 0 ? <div style={{position: 'absolute', left: 0, top: 0, height: lh, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: s * 0.95, fontWeight: 700, color: C.green, opacity: cap, transform: `translateY(${(1 - cap) * 10}px)`}}>{caption.t}</div> : null}
        </div>
      </div>
    </In>
  );
};
/** Height of a GoalPanel with these sizes (for laying things out under it). */
export const goalH = (s: number, factRows: number, goalRows: number) => {
  const lh = s * 1.45;
  return s * 0.4 + Math.max(22, s * 0.72) * 1.2 + s * 0.3 + (s * 0.2 + 20 * 1.25 + 2 + factRows * lh + s * 0.3 + 3) + s * 0.35 + goalRows * lh + s * 0.55 + 4;
};

/** A code card frame drawn exactly like LeanCard (same padding and line height, so leanGeom holds), whose lines are any
    React nodes. Use for lines that change shape (an insertion growing, a word swapped). */
export const CodeFrame: React.FC<{x: number; y: number; w: number; s?: number; rows: React.ReactNode[]; at?: K; out?: K; border?: string; from?: any; hl?: {line: number; c: string; p: number}[]}> =
  ({x, y, w, s = 28, rows, at = 0, out, border = C.line, from = 'up', hl = []}) => {
  const lh = s * 1.45;
  return (
    <In at={at} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 16, background: '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
        <div style={{padding: `${s * 0.5}px 0`, position: 'relative'}}>
          {rows.map((r, i) => {
            const h = hl.find(q => q.line === i + 1);
            return (
              <div key={i} style={{position: 'relative', height: lh, background: h ? rgba(h.c, 0.13 * h.p) : undefined}}>
                {h ? <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: rgba(h.c, h.p)}} /> : null}
                <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text, paddingLeft: s * 0.8, height: lh}}><span>{r}</span></div>
              </div>
            );
          })}
        </div>
      </div>
    </In>
  );
};
/** Painted Lean text, inline. */
export const Pt: React.FC<{t: string; k?: string; c?: string; o?: number}> = ({t, k = 'p', c, o = 1}) => <span style={{whiteSpace: 'pre', opacity: o, color: c}}>{c ? fixW(t, k) : paintLean(t, k)}</span>;
/** Text that grows from nothing to full width (an insertion), clipped while it grows. */
export const Grow: React.FC<{t: string; p: number; s: number; k?: string}> = ({t, p, s, k = 'g'}) => (
  <span style={{display: 'inline-block', width: Array.from(t).length * s * 0.6 * p, overflow: 'hidden', whiteSpace: 'pre', verticalAlign: 'top'}}><span style={{opacity: interpolate(p, [0.5, 1], [0, 1], CL)}}>{paintLean(t, k)}</span></span>
);
/** Typing: the first n characters of t. */
export const typed = (t: string, p: number) => Array.from(t).slice(0, Math.round(Array.from(t).length * Math.max(0, Math.min(1, p)))).join('');

/** "Lean says no" with lines that may be pictures (same look as Nope). */
export const NopeNode: React.FC<{x: number; y: number; w: number; s?: number; lines: React.ReactNode[]; title?: string; at?: K; out?: K; from?: any}> = ({x, y, w, s = 26, lines, title = 'Lean says no', at = 0, out, from = 'up'}) => (
  <In at={at} out={out} x={x} y={y} w={w} from={from}>
    <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: rgba(C.red, 0.08), border: `2.5px solid ${C.red}`, padding: `${s * 0.4}px ${s * 0.7}px ${s * 0.5}px`}}>
      <div style={{fontFamily: FONT, fontSize: Math.max(22, s * 0.8), fontWeight: 800, color: C.red, marginBottom: s * 0.25}}>{title}</div>
      {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre-wrap', color: C.text}}>{l}</div>)}
    </div>
  </In>
);
