// Timing helpers, code panes with C (and assembly, and linker script) colouring, and text panes.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In} from './kit';

type S_ = ReturnType<typeof useS>;
type K = string | number;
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
/** A damped pop: 0 before, overshoots a little, settles at 1. */
export const pop = (S: S_, k: K, d = 0) => S.sp(k, d, {damping: 11, stiffness: 170, mass: 0.6});

// ---------------------------------------------------------------- C colouring
const KW = new Set(['if', 'else', 'while', 'for', 'return', 'void', 'int', 'char', 'unsigned', 'long', 'struct', 'extern', 'volatile', 'static', 'const', 'sizeof', 'define',
  'uint8_t', 'uint16_t', 'uint32_t', 'int32_t', 'NULL']);
const ASM = new Set(['tst', 'ite', 'eq', 'mrseq', 'mrsne', 'b']);
const REG = new Set(['lr', 'msp', 'psp', 'r0', 'pc']);
const LD = new Set(['SECTIONS', 'MEMORY', 'ORIGIN', 'LENGTH', 'NOLOAD', 'Code', 'Data', 'Coredump', 'Flash', 'Ram', 'DumpRAM']);
export const SYN = {kw: '#8fc3ec', num: '#f0a868', str: '#b9d98a', com: '#7f8a95', pre: '#c3aef0', reg: '#c3aef0', fn: '#e9eef2', txt: '#dde3e8', punct: '#a9b3bd'};
export type Lang = 'c' | 'asm' | 'ld';
/** Splits one line into [text, colour, italic] tokens. */
export const tokens = (line: string, lang: Lang = 'c'): [string, string, boolean][] => {
  const out: [string, string, boolean][] = [];
  const re = /(\/\/.*$|\/\*.*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#\s*define|0x[0-9A-Fa-f?]+|\b\d+\b|#\d+|[A-Za-z_][A-Za-z0-9_]*|\s+|.)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    const t = m[0]; let c = SYN.txt, it = false;
    if (t.startsWith('//') || t.startsWith('/*')) { c = SYN.com; it = true; }
    else if (t[0] === '"' || t[0] === "'") c = SYN.str;
    else if (/^#\s*define/.test(t)) c = SYN.pre;
    else if (/^(0x|\d|#\d)/.test(t)) c = SYN.num;
    else if (lang === 'asm' && ASM.has(t)) c = SYN.kw;
    else if (lang === 'asm' && REG.has(t)) c = SYN.reg;
    else if (lang === 'ld' && LD.has(t)) c = SYN.kw;
    else if (KW.has(t)) c = SYN.kw;
    else if (/^[{}()[\];,=*&<>+\-/.!:]$/.test(t)) c = SYN.punct;
    out.push([t, c, it]);
  }
  return out;
};
/** One line as coloured HTML spans. */
export const colour = (line: string, lang: Lang = 'c'): React.ReactNode[] => tokens(line, lang).map(([t, c, it], k) => <span key={k} style={{color: c, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
/** One line as coloured SVG tspans (for code drawn on the floor). */
export const colourSvg = (line: string, lang: Lang = 'c'): React.ReactNode[] => tokens(line, lang).map(([t, c, it], k) => <tspan key={k} fill={c} fontStyle={it ? 'italic' : undefined} style={{whiteSpace: 'pre'}}>{t}</tspan>);
/** A code pane: C (or asm, or linker script) in mono on a dark card. hl: lines lit (the rest dim when any is lit);
    strike: lines struck through; extra: something drawn after a line; title: a small heading. */
export const Code: React.FC<{x: number; y: number; w?: number; text: string; s?: number; at?: K; d?: number; out?: K; hl?: number[]; strike?: number[]; lang?: Lang; title?: string;
  extra?: Record<number, React.ReactNode>; replace?: Record<number, React.ReactNode>; lh?: number; dimTo?: number; style?: React.CSSProperties; from?: 'up' | 'left' | 'right' | 'fade'}> =
  ({x, y, w, text, s = 26, at = 0, d = 0, out, hl = [], strike = [], lang = 'c', title, extra = {}, replace = {}, lh = 1.42, dimTo = 0.42, style, from = 'up'}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
    <div style={{background: 'rgba(14,17,21,0.93)', border: `2px solid ${rgba(C.line, 0.9)}`, borderRadius: 14, padding: '14px 22px', boxShadow: '0 18px 44px rgba(0,0,0,0.5)', ...style}}>
      {title ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, marginBottom: 6, letterSpacing: 1.5, textTransform: 'uppercase'}}>{title}</div> : null}
      {text.split('\n').map((l, i) => (
        <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: lh, whiteSpace: 'pre', minHeight: s * lh,
          opacity: hl.length && !hl.includes(i) ? dimTo : 1, background: hl.includes(i) ? rgba(C.yellow, 0.13) : undefined, borderRadius: 4, padding: '0 8px', margin: '0 -8px'}}>
          {replace[i] ?? colour(l, lang)}
          {strike.includes(i) ? <div style={{position: 'absolute', left: 4, right: 4, top: '52%', height: 3, background: C.red, borderRadius: 2}} /> : null}
          {extra[i] ?? null}
        </div>
      ))}
    </div>
  </In>
);
/** A short line of text on a dark panel. */
export const Pane: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties; from?: 'up' | 'left' | 'right' | 'fade' | 'pop'}> = ({x, y, w, at = 0, d = 0, out, s = 30, c = C.text, center, children, style, from = 'up'}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
    <div style={{display: 'inline-block', width: w ? '100%' : undefined, boxSizing: 'border-box', background: 'rgba(12,14,17,0.84)', border: `1.5px solid ${rgba(C.dim, 0.28)}`, borderRadius: 12, padding: '10px 20px', fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.3, textAlign: center ? 'center' : undefined, ...style}}>{children}</div>
  </In>
);
/** A numbered list on a dark panel; item i appears on cue keys[i] (or all at once). lit: index of the item to light. */
export const Steps: React.FC<{x: number; y: number; w: number; items: React.ReactNode[]; keys?: K[]; at?: K; s?: number; lit?: number; gap?: number; num?: boolean; start?: number}> = ({x, y, w, items, keys, at = 0, s = 28, lit = -1, gap = 10, num = true, start = 1}) => {
  const S = useS();
  return <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap}}>
    {items.map((t, i) => {
      const k = keys ? keys[i] : at;
      if (!S.on(k)) return <div key={i} style={{height: s * 1.3 + 16, visibility: 'hidden'}} />;
      const o = Math.min(1, S.sp(k) * 1.6);
      return <div key={i} style={{opacity: o, transform: `translateX(${(1 - S.sp(k)) * -30}px)`, display: 'flex', gap: 14, alignItems: 'baseline', background: i === lit ? rgba(C.yellow, 0.14) : 'rgba(12,14,17,0.8)', border: `1.5px solid ${i === lit ? rgba(C.yellow, 0.6) : rgba(C.dim, 0.22)}`, borderRadius: 10, padding: '7px 16px', fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, lineHeight: 1.3}}>
        {num ? <span style={{fontFamily: MONO, fontWeight: 700, color: C.yellow, minWidth: s * 0.8}}>{i + start}</span> : null}<span>{t}</span>
      </div>;
    })}
  </div>;
};
/** Inline code in running text. */
export const K_: React.FC<{c?: string; children?: React.ReactNode}> = ({c = SYN.txt, children}) => <span style={{fontFamily: MONO, color: c, background: 'rgba(255,255,255,0.07)', borderRadius: 6, padding: '0 6px'}}>{children}</span>;
/** A point along a smooth path (Catmull-Rom through the points) at t 0..1, with ease in and out. */
export const along = (pts: number[][], t: number, ease = true): number[] => {
  const u = ease ? smooth(clamp01(t)) : clamp01(t);
  const n = pts.length - 1, x = u * n, i = Math.min(n - 1, Math.floor(x)), f = x - i;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
  return p1.map((_, k) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * f + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f * f + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * f * f * f));
};
