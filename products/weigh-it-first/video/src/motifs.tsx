// Timing helpers, text blocks and the C code pane. The trek's recurring things (rucksack, packing list, kitchen scale,
// route card) are in world.tsx.
import React from 'react';
import {C, FONT, HAND, MONO, rgba, useS, In, CL, interpolate} from './kit';

type S_ = ReturnType<typeof useS>;
export type K = string | number;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const since = (S: S_, k: K, d = 0) => S.f - S.at(k, d);
/** 0..1 over dur frames from a cue, eased. */
export const ez = (S: S_, k: K, dur = 20, d = 0) => S.ease(k, dur, d);
/** 0..1 over dur frames from a cue, linear. */
export const li = (S: S_, k: K, dur = 15, d = 0) => S.lin(k, dur, d);
/** A smooth 0..1 between two cues (or frame numbers). */
export const span = (S: S_, a: K, b: K, da = 0, db = 0) => { const x = S.at(a, da), y = Math.max(x + 1, S.at(b, db)); return clamp01((S.f - x) / (y - x)); };
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** frames since a cue, as a 0..1 window [a, b] in frames after it */
export const win = (S: S_, k: K, a: number, b: number) => clamp01((S.f - S.at(k) - a) / Math.max(1, b - a));
/** a value that steps through a list on successive frames (k from a cue, every `every` frames) */
export const stepIdx = (S: S_, k: K, every: number, n: number) => Math.max(-1, Math.min(n - 1, Math.floor((S.f - S.at(k)) / every)));

// ---------------------------------------------------------------- text
/** A short line of text on a soft dark panel. */
export const Pane: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; center?: boolean; nowrap?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, at = 0, d = 0, out, s = 30, c = C.text, center, nowrap, children, style}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w}>
    <div style={{display: 'inline-block', width: w ? '100%' : undefined, boxSizing: 'border-box', background: 'rgba(12,17,15,0.82)', border: `1.5px solid ${rgba(C.dim, 0.28)}`, borderRadius: 12, padding: '10px 20px', fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.3, textAlign: center ? 'center' : undefined, whiteSpace: nowrap ? 'nowrap' : undefined, ...style}}>{children}</div>
  </In>
);
/** A word in mono with a tinted background, inside running text. */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.text, children}) => <span style={{fontFamily: MONO, color: c, background: rgba(c, 0.12), borderRadius: 6, padding: '0 6px', whiteSpace: 'nowrap'}}>{children}</span>;
/** A one-line label placed in SVG coordinates, as HTML (so it measures like text), nowrap. anchor: 'l' | 'm' | 'r'. */
export const Lab: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; hand?: boolean; anchor?: 'l' | 'm' | 'r'; o?: number; bg?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, s = 26, c = C.text, w = 700, mono, hand, anchor = 'l', o = 1, bg, children, style}) => (
  o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(${anchor === 'l' ? 0 : anchor === 'm' ? -50 : -100}%, -50%)`, opacity: o, fontFamily: mono ? MONO : hand ? HAND : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap', lineHeight: 1.15,
    ...(bg ? {background: 'rgba(12,17,15,0.82)', borderRadius: 10, padding: '4px 12px'} : {}), ...style}}>{children}</div>
);
/** A bullet list of short lines that appear on cues. */
export const Bullets: React.FC<{x: number; y: number; w: number; items: {at: K; d?: number; t: React.ReactNode; c?: string}[]; s?: number; gap?: number}> = ({x, y, w, items, s = 28, gap = 14}) => {
  const S = useS();
  return <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap}}>
    {items.map((it, i) => {
      if (!S.on(it.at, it.d || 0)) return <div key={i} style={{visibility: 'hidden', fontSize: s, fontFamily: FONT, lineHeight: 1.3, paddingLeft: 30}}>{it.t}</div>;
      const p = S.sp(it.at, it.d || 0);
      return <div key={i} style={{position: 'relative', fontFamily: FONT, fontSize: s, fontWeight: 600, color: it.c || C.text, lineHeight: 1.3, paddingLeft: 30, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 24}px)`}}>
        <span style={{position: 'absolute', left: 4, top: s * 0.5, width: 10, height: 10, borderRadius: 5, background: it.c || C.tan}} />{it.t}</div>;
    })}
  </div>;
};

// ---------------------------------------------------------------- the C code pane
export const CODE = {bg: 'rgba(13,18,16,0.94)', border: '#3c4843', text: '#efe6d2', kw: '#e6b980', type: '#9cc9c0', fn: '#f3d9a4', num: '#e8a08f', com: '#8e9a93', pre: '#c9a7dc', str: '#d9c87e'};
const KW = /^(return|if|else|while|for|struct|enum|const|static|void|sizeof|do|break|union)$/;
const TY = /^(uint8_t|uint16_t|uint32_t|int|char|unsigned|long|float|double|tTime)$/;
export const paintC = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0, k = 0;
  const push = (t: string, c?: string, it?: boolean) => out.push(<span key={k++} style={{color: c, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  if (/^\s*#/.test(ln)) {
    const m = /^(\s*#\w+)(.*)$/.exec(ln)!;
    push(m[1], CODE.pre); ln = m[2]; if (!ln) return out;
  }
  while (i < ln.length) {
    const rest = ln.slice(i);
    let m: RegExpExecArray | null;
    if (rest.startsWith('//') || rest.startsWith('/*')) {
      const e = rest.startsWith('/*') ? rest.indexOf('*/') : -1;
      if (e >= 0) { push(rest.slice(0, e + 2), CODE.com, true); i += e + 2; continue; }
      push(rest, CODE.com, true); break;
    }
    if ((m = /^"[^"]*"/.exec(rest))) { push(m[0], CODE.str); i += m[0].length; continue; }
    if ((m = /^(0x[0-9a-fA-F]+|\d+u?)\b/.exec(rest))) { push(m[0], CODE.num); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(rest))) {
      const w = m[0], next = ln.slice(i + w.length);
      push(w, KW.test(w) ? CODE.kw : TY.test(w) ? CODE.type : /^\s*\(/.test(next) ? CODE.fn : CODE.text);
      i += w.length; continue;
    }
    push(ln[i], CODE.text); i++;
  }
  return out;
};
export const LH = 1.5;
export type CHL = {at: K; d?: number; until?: K; a: number; b?: number; c?: string};
/** Shows a listing verbatim at s px (never smaller than 26); hl lights lines on cues (the latest lit one wins).
    grey: line indexes to grey out (0..1 by greyP). */
export const Code: React.FC<{x: number; y: number; w: number; s?: number; code: string; hl?: CHL[]; at?: K; d?: number; out?: K; title?: string; grey?: number[]; greyP?: number; o?: number; style?: React.CSSProperties}> = ({x, y, w, s = 26, code, hl = [], at, d = 0, out, title, grey = [], greyP = 0, o = 1, style}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const p = at !== undefined ? S.sp(at, d) : 1;
  const fo = out === undefined ? 1 : 1 - S.lin(out, 10);
  if (fo <= 0) return null;
  const lines = code.split('\n');
  const lh = s * LH;
  const live = hl.filter(h => S.on(h.at, h.d || 0) && !(h.until !== undefined && S.on(h.until)));
  const cur = live[live.length - 1];
  const lp = cur ? S.lin(cur.at, 8, cur.d || 0) : 0;
  return <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: `${s * 0.45}px 0`, borderRadius: 14, background: CODE.bg, border: `2px solid ${CODE.border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: Math.min(1, p * 1.5) * fo * o, transform: `translateY(${(1 - p) * 26}px)`, ...style}}>
    {title ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, padding: `0 ${s * 0.7}px 6px`, letterSpacing: 1}}>{title}</div> : null}
    {lines.map((ln, i) => {
      const on = cur && i >= cur.a && i <= (cur.b ?? cur.a);
      const hc = (cur && cur.c) || C.orange;
      const g = grey.includes(i) ? greyP : 0;
      return <div key={i} style={{height: lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: CODE.text, padding: `0 ${s * 0.7}px`, borderLeft: `6px solid ${on ? rgba(hc, lp) : 'transparent'}`, background: on ? rgba(hc, 0.16 * lp) : undefined, opacity: (cur && !on ? 1 - 0.35 * lp : 1) * (1 - 0.82 * g), filter: g > 0 ? `grayscale(${g})` : undefined}}>{paintC(ln || ' ')}</div>;
    })}
  </div>;
};
/** Plain mono lines (map-file lines): no colouring; lit lines on cues. */
export const MapLines: React.FC<{x: number; y: number; w: number; lines: string[]; s?: number; hl?: CHL[]; at?: K; d?: number; title?: string}> = ({x, y, w, lines, s = 26, hl = [], at, d = 0, title}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const p = at !== undefined ? S.sp(at, d) : 1;
  const live = hl.filter(h => S.on(h.at, h.d || 0) && !(h.until !== undefined && S.on(h.until)));
  const cur = live[live.length - 1];
  const lp = cur ? S.lin(cur.at, 8, cur.d || 0) : 0;
  const lh = s * LH;
  return <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: `${s * 0.45}px 0`, borderRadius: 14, background: CODE.bg, border: `2px solid ${CODE.border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 26}px)`}}>
    {title ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, padding: `0 ${s * 0.7}px 6px`, letterSpacing: 1}}>{title}</div> : null}
    {lines.map((ln, i) => {
      const on = cur && i >= cur.a && i <= (cur.b ?? cur.a);
      const hc = (cur && cur.c) || C.orange;
      return <div key={i} style={{height: lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text, padding: `0 ${s * 0.7}px`, borderLeft: `6px solid ${on ? rgba(hc, lp) : 'transparent'}`, background: on ? rgba(hc, 0.16 * lp) : undefined, opacity: cur && !on ? 1 - 0.4 * lp : 1}}>{ln || ' '}</div>;
    })}
  </div>;
};

/** For-example tag (invented numbers). */
export const ForEx: React.FC<{x: number; y: number; at?: K; d?: number}> = ({x, y, at = 0, d = 0}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  return <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 12, d), fontFamily: FONT, fontSize: 22, fontWeight: 700, fontStyle: 'italic', color: C.orange, border: `1.5px dashed ${rgba(C.orange, 0.6)}`, borderRadius: 8, padding: '2px 10px', whiteSpace: 'nowrap', background: 'rgba(12,17,15,0.7)'}}>for example</div>;
};
export {interpolate, CL};
