// Shared pieces for Part 5's scenes: labels, the accept/reject/warn chips, and the reading line.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {GoalChip, W} from '../series';
import {BUMP, TOKS, type Tok} from '../model';
export * from '../model';
export {Fx, Code, GoalChip, W} from '../series';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** A label that fades in on a cue (and out on another). */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; center?: boolean; mono?: boolean; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, c = C.text, s = 28, w = 700, center, mono, o = 1, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    return <div style={{position: 'absolute', left: center ? x - 700 : x, top: y, width: center ? 1400 : undefined, textAlign: center ? 'center' : undefined, opacity: p * o,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap', lineHeight: 1.2, ...style}}>{children}</div>;
  };
/** Plain text with an explicit colour (raw divs default to black). */
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w = 700, mono, o = 1, center, width, style, children}) => (
    <div style={{position: 'absolute', left: center ? x - (width || 600) / 2 : x, top: y, width: center ? width || 600 : width, textAlign: center ? 'center' : undefined, opacity: o, color: c,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2, ...style}}>{children}</div>
  );
/** Inline code in a sentence. */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c, children}) => <span style={{fontFamily: MONO, color: c ?? C.text}}>{children}</span>;

/** The series status chip used for syntax: accepted ✓, rejected ✗, warning ?. */
export const Ok: React.FC<{t: string; size?: number; at?: K; style?: React.CSSProperties}> = ({t, size = 26, style}) => <GoalChip name={t} status="proved" size={size} style={style} />;
export const No: React.FC<{t: string; size?: number; style?: React.CSSProperties}> = ({t, size = 26, style}) => <GoalChip name={t} status="invalid" size={size} style={style} />;
export const Warn: React.FC<{t: string; size?: number; style?: React.CSSProperties}> = ({t, size = 26, style}) => <GoalChip name={t} status="unknown" size={size} style={style} />;
/** A chip that springs in on a cue. */
export const ChipAt: React.FC<{at: K; d?: number; x: number; y: number; kind: 'ok' | 'no' | 'warn'; t: string; size?: number}> = ({at, d = 0, x, y, kind, t, size = 26}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const s = S.sp(at, d);
  const El = kind === 'ok' ? Ok : kind === 'no' ? No : Warn;
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, s * 1.6), transform: `scale(${0.7 + 0.3 * s})`, transformOrigin: '0 50%', color: C.text}}><El t={t} size={size} /></div>;
};

// ---------------------------------------------------------------- the reading line
export const RL = {fs: 36, cw: 36 * 0.6, lh: 56};
const KWS = new Set(['let', 'forall', 'old', 'result']);
const SPECS = new Set(['requires', 'ensures']);
const colOf = (t: string) => (SPECS.has(t) ? W.spec : KWS.has(t) ? W.kw : /^\d/.test(t) ? W.num : C.text);
/** Screen position (unscaled, relative to the line's box) of a token's left edge and baseline area. */
export const tokXY = (t: Tok, lh = RL.lh) => ({x: t.col * RL.cw, y: t.line * lh, w: t.len * RL.cw});

/** The `bump` specification, every token underlined. `under(t)` gives each underline's colour (amber = unread, green = read).
    `typed` is how many characters have appeared (typing in); `lineO(l)` dims or brightens a line; `tokO(t)` fades one token. */
export const ReadingLine: React.FC<{x: number; y: number; scale?: number; typed?: number; under?: (t: Tok) => string | null; underP?: number;
  lineO?: (l: number) => number; lineBg?: (l: number) => number; tokO?: (t: Tok) => number; showEq?: boolean; lh?: number; children?: React.ReactNode}> =
  ({x, y, scale = 1, typed = 1e9, under, underP = 1, lineO, lineBg, tokO, showEq = true, lh = RL.lh, children}) => {
    let left = typed;
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `scale(${scale})`, transformOrigin: '0 0', color: C.text}}>
        {BUMP.map((ln, l) => {
          if (l === 5 && !showEq) return null;
          const n = Math.max(0, Math.min(ln.length, left)); left -= ln.length + 4;
          const bg = lineBg ? lineBg(l) : 0;
          return (
            <div key={l} style={{position: 'absolute', left: -14, top: l * lh, height: RL.lh, width: ln.length * RL.cw + 28, borderRadius: 8, background: bg > 0 ? rgba(W.unknown, 0.16 * bg) : undefined,
              boxShadow: bg > 0 ? `inset 5px 0 0 ${rgba(W.unknown, bg)}` : undefined, opacity: lineO ? lineO(l) : 1}}>
              {TOKS.filter(t => t.line === l && t.col < n).map(t => (
                <span key={t.i} style={{position: 'absolute', left: 14 + t.col * RL.cw, top: 6, fontFamily: MONO, fontSize: RL.fs, fontWeight: 500, color: colOf(t.text),
                  opacity: tokO ? tokO(t) : 1, whiteSpace: 'pre', lineHeight: 1.2}}>{t.text.slice(0, Math.max(0, n - t.col))}</span>
              ))}
              {l === 5 ? <span style={{position: 'absolute', left: 14, top: 6, fontFamily: MONO, fontSize: RL.fs, color: C.dim, whiteSpace: 'pre', lineHeight: 1.2}}>{ln.slice(0, n)}</span> : null}
              {under && l < 5 ? TOKS.filter(t => t.line === l).map(t => {
                const c = under(t);
                if (!c) return null;
                return <div key={'u' + t.i} style={{position: 'absolute', left: 14 + t.col * RL.cw + 2, top: RL.lh - 9, height: 4, borderRadius: 2, width: Math.max(0, (t.len * RL.cw - 4) * underP), background: c}} />;
              }) : null}
            </div>
          );
        })}
        {children}
      </div>
    );
  };
/** The corner tally: how many tokens are still unread. */
export const Tally: React.FC<{x: number; y: number; n: number; o?: number}> = ({x, y, n, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'baseline', gap: 12, padding: '8px 18px', borderRadius: 14,
    border: `2px solid ${n === 0 ? W.proved : W.unknown}`, background: rgba(n === 0 ? W.proved : W.unknown, 0.12), color: C.text}}>
    <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: n === 0 ? W.proved : W.unknown}}>{n}</span>
    <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>unread</span>
  </div>
);

/** The provenance badge (*illustration*, *copied from the source* ...). Same look as the series' Illus, but at 24 px:
    the series one is 19 px, under the 24 px floor for on-screen text (reported; worked around here). */
export const Illus: React.FC<{x: number; y: number; t?: string; at?: K; d?: number; o?: number}> = ({x, y, t = 'illustration', at, d = 0, o = 1}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const p = (at !== undefined ? S.lin(at, 12, d) : 1) * o;
  return <div style={{position: 'absolute', left: x, top: y, opacity: p, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim,
    border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 12px', whiteSpace: 'nowrap'}}>{t}</div>;
};
