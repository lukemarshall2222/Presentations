// Part 4 helpers: the question slip (recurring element 1), a part-local code card, labels and small shapes.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {W} from './series';

export {W};
export const PAPER = '#f2e9d0', PAPER2 = '#e6dbbb', INK = '#2b2416', INK2 = '#7a6d52';
/** Section colours: index tabs in S0-2 and S9-1, and each section's title rule. */
export const SEC = ['#5b9dff', '#3fd6c6', '#b08cff', '#ffcf5c', '#f28fc0', '#ff9d4d', '#8fd3ff', '#b8e06a'];
export const TABS = ['shape', 'size', 'termination', 'calls', 'facts', 'for loops', 'splitting', 'inference'];
export const REMIND = ['backwards', '[@vc:sp]', 'variant / diverges', 'keep_precondition', 'invariants · lemmas', 'n2 + 1', 'by · so', 'infer'];
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ---- code card -------------------------------------------------------------------------------
// A copy of series.tsx `Code` with two fixes (series.tsx is shared and must not be edited):
//  1. an attribute such as [@vc:sp] is coloured as one token, in amber (series.tsx colours only its "[@");
//  2. `diverges` is a contract clause, so it takes the contract colour (lilac), as the outline asks.
type Lang = 'whyml' | 'shell' | 'plain';
const KW = ['module', 'end', 'use', 'import', 'export', 'clone', 'with', 'let', 'rec', 'in', 'function', 'predicate', 'lemma', 'goal', 'axiom', 'theory',
  'type', 'val', 'constant', 'if', 'then', 'else', 'match', 'while', 'do', 'done', 'for', 'to', 'downto', 'raise', 'raises', 'exception', 'try', 'begin',
  'ghost', 'mutable', 'private', 'abstract', 'scope', 'meta', 'as', 'fun', 'return', 'break', 'continue', 'any', 'label',
  'true', 'false', 'not', 'forall', 'exists', 'by', 'so', 'old', 'at', 'result', 'partial'];
const SPEC = ['requires', 'ensures', 'returns', 'variant', 'invariant', 'reads', 'writes', 'alias', 'assert', 'assume', 'check', 'pure', 'diverges'];
export const ATTR = C.amber;
const paint = (line: string, lang: Lang) => {
  if (lang !== 'whyml') {
    if (lang === 'shell' && /^\s*\$ /.test(line)) { const m = /^(\s*\$ )/.exec(line)!; return [<span key={0} style={{color: W.comment}}>{m[1]}</span>, <span key={1} style={{color: C.text}}>{line.slice(m[1].length)}</span>]; }
    return [<span key={0} style={{color: C.text}}>{line}</span>];
  }
  const kw = new Set(KW), spec = new Set(SPEC);
  const out: React.ReactNode[] = [];
  let k = 0;
  for (const seg of line.split(/(\(\*[\s\S]*?\*\)|\[@[^\]]*\])/)) {
    if (!seg) continue;
    if (/^\(\*/.test(seg)) { out.push(<span key={k++} style={{color: W.comment, fontStyle: 'italic'}}>{seg}</span>); continue; }
    if (/^\[@/.test(seg)) { out.push(<span key={k++} style={{color: ATTR, fontWeight: 700}}>{seg}</span>); continue; }
    for (const tok of seg.split(/("[^"]*"|[A-Za-z_#][A-Za-z0-9_'#.]*|\d+(?:\.\d+)?)/)) {
      if (!tok) continue;
      let col: string | undefined;
      if (/^"/.test(tok)) col = W.str;
      else if (spec.has(tok)) col = W.spec;
      else if (kw.has(tok)) col = W.kw;
      else if (/^\d/.test(tok)) col = W.num;
      out.push(<span key={k++} style={col ? {color: col, fontWeight: col === W.kw || col === W.spec ? 700 : 500} : {color: C.text}}>{tok}</span>);
    }
  }
  return out;
};
export const Code4: React.FC<{code: string; lang?: Lang; size?: number; hl?: number[]; hlColor?: string; dimOthers?: boolean; show?: number;
  title?: string; tag?: string; w?: number | string; style?: React.CSSProperties; lineStyle?: (i: number) => React.CSSProperties | undefined}> =
  ({code, lang = 'whyml', size = 28, hl = [], hlColor = W.unknown, dimOthers, show = 1, title, tag, w, style, lineStyle}) => {
    const lines = code.replace(/^\n+|\s+$/g, '').split('\n');
    const visible = Math.ceil(lines.length * show - 1e-6);
    return (
      <div style={{width: w, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, padding: '18px 26px', color: C.text, boxSizing: 'border-box', ...style}}>
        {title || tag ? (
          <div style={{display: 'flex', justifyContent: 'space-between', gap: 24, marginBottom: 10, fontFamily: FONT, fontSize: Math.max(24, size * 0.72), color: C.dim}}>
            <span style={{fontFamily: MONO, color: C.slate}}>{title}</span><span style={{fontStyle: 'italic'}}>{tag}</span>
          </div>
        ) : null}
        <div style={{fontFamily: MONO, fontSize: size, lineHeight: 1.38, whiteSpace: 'pre'}}>
          {lines.map((ln, i) => {
            const lit = hl.includes(i + 1);
            const op = i < visible ? (dimOthers && hl.length && !lit ? 0.35 : 1) : 0;
            return (
              <div key={i} style={{opacity: op, background: lit ? rgba(hlColor, 0.16) : undefined, boxShadow: lit ? `inset 5px 0 0 ${hlColor}` : undefined,
                margin: '0 -26px', padding: '0 26px', color: C.text, ...(lineStyle ? lineStyle(i + 1) : {})}}>{ln ? paint(ln, lang) : ' '}</div>
            );
          })}
        </div>
      </div>
    );
  };
/** Pixel geometry of a Code4 card, for pointing at lines: y of line n's centre, from the card's top. */
export const codeLineY = (n: number, size: number, tagged = true) => 18 + (tagged ? Math.max(24, size * 0.72) * 1.35 + 10 : 0) + (n - 0.5) * size * 1.38;
export const charW = (size: number) => size * 0.6;

// ---- placement -------------------------------------------------------------------------------
/** Absolutely placed block, faded in on a cue (or always on), optionally out on another. */
export const At: React.FC<{x: number; y: number; w?: number; h?: number; at?: string | number; d?: number; out?: string | number; od?: number; dur?: number; rise?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h, at, d = 0, out, od = 0, dur = 12, rise = 18, style, children}) => {
    const S = useS();
    if (at !== undefined && !S.on(at, d)) return null;
    const p = at === undefined ? 1 : S.ease(at, dur, d);
    const o = out === undefined ? 1 : 1 - S.lin(out, 10, od);
    if (o <= 0) return null;
    return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: p * o, transform: `translateY(${(1 - p) * rise}px)`, color: C.text, ...style}}>{children}</div>;
  };

/** A plain text label. */
export const Txt: React.FC<{s?: number; c?: string; w?: number; mono?: boolean; i?: boolean; center?: boolean; lh?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({s = 28, c = C.text, w = 500, mono, i, center, lh = 1.3, style, children}) => (
    <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: w, fontStyle: i ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: lh, ...style}}>{children}</div>
  );

/** The provenance badge at a legible size. series.tsx's Illus draws it at 19 px, under the series' 24 px floor. */
export const Badge: React.FC<{x: number; y: number; t?: string; at?: string | number; d?: number}> = ({x, y, t = 'illustration', at, d = 0}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim,
    border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 12px', whiteSpace: 'nowrap'}}>{t}</div>;
};

/** Scene headline with a section-coloured rule (the tab colour from S0-2). */
export const Head: React.FC<{c: string; children: React.ReactNode; sub?: React.ReactNode}> = ({c, children, sub}) => {
  const S = useS();
  const p = S.ease(0, 20, 2);
  return (
    <div style={{position: 'absolute', left: 100, top: 118, display: 'flex', gap: 24, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * -30}px)`, color: C.text}}>
      <div style={{width: 10, borderRadius: 5, background: c, transformOrigin: 'top', transform: `scaleY(${p})`}} />
      <div>
        <div style={{fontFamily: FONT, fontSize: 56, fontWeight: 800, lineHeight: 1.08, color: C.text}}>{children}</div>
        {sub ? <div style={{fontFamily: FONT, fontSize: 28, color: C.dim, marginTop: 6}}>{sub}</div> : null}
      </div>
    </div>
  );
};

// ---- the question slip (recurring element 1) --------------------------------------------------
export const Slip: React.FC<{head?: React.ReactNode; headShow?: number; w: number; h?: number; pad?: number; glow?: number; style?: React.CSSProperties; children?: React.ReactNode; headSize?: number}> =
  ({head, headShow = 1, w, h, pad = 22, glow = 0, style, children, headSize = 30}) => (
    <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', background: `linear-gradient(180deg, ${PAPER}, ${PAPER2})`, borderRadius: 6,
      boxShadow: `0 16px 40px rgba(0,0,0,0.5)${glow ? `, 0 0 ${40 * glow}px ${rgba(C.gold, 0.6 * glow)}` : ''}`, color: INK, padding: pad, overflow: 'hidden', ...style}}>
      {/* a faint ruled edge at left, so it reads as a paper slip */}
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: rgba('#b9a77a', 0.55)}} />
      {head !== undefined ? (
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, borderBottom: `2px solid ${rgba(INK2, 0.35)}`, paddingBottom: 6, marginBottom: 10, opacity: headShow}}>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: headSize, color: INK}}>{head}</span>
        </div>
      ) : null}
      {children}
    </div>
  );
/** Grey placeholder bars: a formula not yet read. */
export const Bars: React.FC<{n?: number; w: number; seed?: number; h?: number}> = ({n = 1, w, seed = 1, h = 14}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
    {Array.from({length: n}, (_, r) => (
      <div key={r} style={{display: 'flex', gap: 10}}>
        {[0.18, 0.1, 0.24, 0.08, 0.16, 0.12].map((f, i) => <div key={i} style={{width: w * f * (0.8 + 0.4 * (((i + 3) * (r + seed) * 7) % 5) / 5), height: h, borderRadius: h / 2, background: rgba(INK2, 0.38)}} />)}
      </div>
    ))}
  </div>
);
/** Typewriter: the first n characters of s. */
export const typed = (s: string, p: number) => s.slice(0, Math.round(s.length * clamp01(p)));

/** Mono formula lines on the slip, with optional per-line spans to light. */
export const SlipText: React.FC<{lines: string[]; size?: number; lit?: (line: number, text: string) => React.ReactNode; lineStyle?: (i: number) => React.CSSProperties | undefined}> = ({lines, size = 25, lit, lineStyle}) => (
  <div style={{fontFamily: MONO, fontSize: size, lineHeight: 1.36, whiteSpace: 'pre', color: INK}}>
    {lines.map((ln, i) => <div key={i} style={{color: INK, ...(lineStyle ? lineStyle(i + 1) : {})}}>{lit ? lit(i + 1, ln) : ln || ' '}</div>)}
  </div>
);

/** A thin line between two points, drawn on a cue (no head). */
export const Thread: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; c?: string; w?: number; bend?: number; dash?: boolean; o?: number}> = ({x1, y1, x2, y2, p, c = C.teal, w = 3, bend = 0, dash, o = 1}) => {
  if (p <= 0) return null;
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / L) * bend, cy = (y1 + y2) / 2 + (dx / L) * bend;
  const len = L + Math.abs(bend) * 0.8;
  return <path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o}
    strokeDasharray={dash ? `${w * 2} ${w * 2.5}` : `${len} ${len}`} strokeDashoffset={dash ? 0 : len * (1 - p)} />;
};
export {interpolate, CL};
