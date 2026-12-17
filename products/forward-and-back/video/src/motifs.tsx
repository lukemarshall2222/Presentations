// Forward and Back: this video's own pieces, on top of the shared Aeneas kit (kit, palette, lean, fx).
//   colours      FWD (blue), BACK (magenta), LLBC (sky), PAPER (cream counter paper), INK
//   paintFstar   F* as the 2022 paper prints it; paintRs wraps the kit's paintRust with orange lifetimes
//   Code, geo, Mark   a code card with a role-coloured gutter and a character grid for rings and underlines
//   Y22, Today, Cap, Lab, txt   the 2022 / today chips, captions, labels
//   The dry cleaner's counter: Rail, Counter, Hanger, Garment, Ticket, Stub, Sil, Bag, Slip
//   Timeline     recurring element 4: call and region-ends marks, forward arrow above, backward below
//   PathDraw, Check, Cross   small drawing helpers
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {P, monoStack} from './palette';
import {paintRust} from './lean';

type K = string | number;
export {CL, interpolate};

export const FWD = C.blue;
export const BACK = '#f06bd8';
export const LLBC = '#66d9ff';
export const PAPER = '#efe3c8';
export const INK = '#3b3224';
export const RAILC = '#c9d1e8';
export const MONOF = monoStack(MONO);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
/** 0 → 1 → 0 bump over p in [0, 1]. */
export const bump = (p: number) => { const v = Math.sin(Math.PI * clamp01(p)); return v < 1e-4 ? 0 : v; };

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONOF : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

// ---------------------------------------------------------------- painters
const FS_KW = new Set(['let', 'rec', 'match', 'with', 'if', 'then', 'else', 'not', 'fun', 'in']);
const FS_TY = new Set(['i32', 'u32', 't', 'list_t', 'result', 'unit', 'bool', 'Type']);
/** F* as the paper prints it: keywords violet, types slate, numerals amber, Return green, Fail red. */
export const paintFstar = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = []; let i = 0; let k = 0;
  const push = (t: string, c: string, w = 600) => out.push(<span key={k++} style={{color: c, fontWeight: w}}>{t}</span>);
  while (i < ln.length) {
    const rest = ln.slice(i); let m: RegExpMatchArray | null;
    if ((m = rest.match(/^\d+/))) { push(m[0], P.num); i += m[0].length; continue; }
    if ((m = rest.match(/^[A-Za-z_][A-Za-z0-9_']*/))) {
      const w = m[0];
      if (w === 'Return') push(w, C.green, 800);
      else if (w === 'Fail') push(w, C.red, 800);
      else if (w === 'true' || w === 'false') push(w, P.num, 600);
      else if (FS_KW.has(w)) push(w, P.kw, 700);
      else if (FS_TY.has(w)) push(w, P.type, 600);
      else push(w, C.text, 600);
      i += w.length; continue;
    }
    if ((m = rest.match(/^(<--|->|:=|\|)/))) { push(m[0], C.dim, 700); i += m[0].length; continue; }
    push(rest[0], C.slate, 500); i += 1;
  }
  return out;
};
/** LLBC lines: move, copy and &mut in sky, the rest plain. */
export const paintLlbc = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = []; let k = 0;
  ln.split(/(move|copy|&mut|:=)/).forEach(p => {
    if (!p) return;
    const c = p === ':=' ? C.dim : /^(move|copy|&mut)$/.test(p) ? LLBC : C.text;
    out.push(<span key={k++} style={{color: c, fontWeight: /^(move|copy|&mut)$/.test(p) ? 800 : 600}}>{p}</span>);
  });
  return out;
};
/** Rust through the kit's painter, with lifetimes ('a, 'α, 'β) orange as this video's roles ask. */
export const paintRs = (ln: string): React.ReactNode[] => {
  const parts = ln.split(/('[a-zα-ω]+)/);
  return parts.map((p, i) => /^'[a-zα-ω]+$/.test(p)
    ? <span key={i} style={{color: P.rust, fontWeight: 700}}>{p}</span>
    : <span key={i}>{p ? paintRust(p) : null}</span>);
};
/** Plain C: types and keywords slate, the rest text. */
export const paintC = (ln: string): React.ReactNode[] => ln.split(/(\bvoid\b|\bint\b|\d+)/).map((p, i) =>
  <span key={i} style={{color: /^(void|int)$/.test(p) ? C.slate : /^\d+$/.test(p) ? P.num : C.text, fontWeight: 600}}>{p}</span>);

export type Lang = 'rust' | 'fstar' | 'llbc' | 'c' | 'plain';
export const paintAny = (t: string, lang: Lang): React.ReactNode =>
  lang === 'rust' ? paintRs(t) : lang === 'fstar' ? paintFstar(t) : lang === 'llbc' ? paintLlbc(t) : lang === 'c' ? paintC(t) : t;
const EDGE: Record<Lang, string> = {rust: P.rust, fstar: C.violet, llbc: LLBC, c: C.slate, plain: C.slate};

/** One painted line, absolutely placed (frame coordinates). */
export const CodeText: React.FC<{x?: number; y?: number; t: string; s?: number; lang?: Lang; o?: number; c?: string; abs?: boolean; style?: React.CSSProperties}> = ({x = 0, y = 0, t, s = 30, lang = 'fstar', o = 1, c, abs = true, style}) => (
  <div style={{position: abs ? 'absolute' : 'relative', left: abs ? x : undefined, top: abs ? y : undefined, fontFamily: MONOF, fontSize: s, whiteSpace: 'pre', lineHeight: 1.3, opacity: o, color: c ?? C.text, ...style}}>
    {c ? t : paintAny(t, lang)}
  </div>
);

// ---------------------------------------------------------------- code card
/** Geometry of a Code card: line(i) is the top of line i (1-based), col(c) the left of column c (0-based). */
export const geo = (x: number, y: number, s: number, title = true) => {
  const lh = s * 1.45;
  const top = y + 2 + (title ? Math.round(s * 0.78 * 1.3 + s * 0.64) + 1 : 0) + s * 0.45;
  const padL = s * 1.1;
  return {lh, s, line: (i: number) => top + (i - 1) * lh, col: (c: number) => x + 2 + padL + c * s * 0.6, cw: s * 0.6};
};
export type CLine = string | {t: string; o?: number; bg?: string; c?: string; dx?: number; dy?: number; node?: React.ReactNode};
/** A code card in the pair's look: #0d1328 panel, a title bar, a thin role-coloured bar in each line's gutter. */
export const Code: React.FC<{x: number; y: number; w: number; s?: number; title?: React.ReactNode; lang?: Lang; lines: CLine[]; o?: number; edge?: string; chip?: React.ReactNode; h?: number; style?: React.CSSProperties}> =
  ({x, y, w, s = 28, title, lang = 'fstar', lines, o = 1, edge, chip, h, style}) => {
    const lh = s * 1.45, padL = s * 1.1;
    const e = edge ?? EDGE[lang];
    const th = Math.round(s * 0.78 * 1.3 + s * 0.64);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(e, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? (
          <div style={{height: th, boxSizing: 'border-box', fontFamily: FONT, fontSize: s * 0.78, lineHeight: 1.3, fontWeight: 700, color: C.dim, padding: `${s * 0.32}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9), display: 'flex', gap: 14, alignItems: 'center', whiteSpace: 'nowrap'}}>
            <span style={{width: s * 0.36, height: s * 0.36, borderRadius: 99, background: e, display: 'inline-block', flex: 'none'}} />
            <span>{title}</span>
            {chip ? <span style={{marginLeft: 'auto'}}>{chip}</span> : null}
          </div>
        ) : null}
        <div style={{padding: `${s * 0.45}px 0`}}>
          {lines.map((l0, i) => {
            const l = typeof l0 === 'string' ? {t: l0} : l0;
            return (
              <div key={i} style={{position: 'relative', height: lh, opacity: l.o ?? 1, background: l.bg}}>
                {l.t.trim() ? <div style={{position: 'absolute', left: s * 0.35, top: lh * 0.14, width: 4, height: lh * 0.72, borderRadius: 2, background: rgba(e, 0.7)}} /> : null}
                <div style={{position: 'absolute', left: padL, top: 0, transform: `translate(${l.dx ?? 0}px, ${l.dy ?? 0}px)`, fontFamily: MONOF, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: l.c ?? C.text}}>
                  {l.node ?? (l.c ? l.t : paintAny(l.t || ' ', lang))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };
/** A ring, underline, fill or glow over columns a..b of a Code card's line (frame coordinates). */
export const Mark: React.FC<{g: ReturnType<typeof geo>; line: number; a: number; b: number; c?: string; kind?: 'ring' | 'fill' | 'under' | 'hl'; o?: number; pad?: number}> = ({g, line, a, b, c = C.gold, kind = 'fill', o = 1, pad = 4}) => {
  if (o <= 0) return null;
  const x = g.col(a) - pad, w = (b - a) * g.cw + 2 * pad, y = g.line(line);
  if (kind === 'under') return <div style={{position: 'absolute', left: x + pad, top: y + g.lh * 0.86, width: (w - 2 * pad) * clamp01(o * 1.5), height: 4, borderRadius: 2, background: c, opacity: Math.min(1, o * 2)}} />;
  if (kind === 'ring') return <div style={{position: 'absolute', left: x - 6, top: y + 1, width: w + 12, height: g.lh - 2, borderRadius: 999, border: `3px solid ${c}`, opacity: o, boxSizing: 'border-box'}} />;
  if (kind === 'hl') return <div style={{position: 'absolute', left: x, top: y + 3, width: w, height: g.lh - 6, borderRadius: 6, background: rgba(c, 0.3), opacity: o}} />;
  return <div style={{position: 'absolute', left: x, top: y + 3, width: w, height: g.lh - 6, borderRadius: 6, background: rgba(c, 0.2), border: `2px solid ${c}`, opacity: o, boxSizing: 'border-box'}} />;
};
/** Column of a substring in a line (first occurrence after from). */
export const colOf = (line: string, sub: string, from = 0) => line.indexOf(sub, from);

// ---------------------------------------------------------------- chips and labels
export const Y22: React.FC<{s?: number; style?: React.CSSProperties}> = ({s = 22, style}) => (
  <span style={{display: 'inline-block', fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.slate, border: `2px solid ${rgba(C.slate, 0.8)}`, borderRadius: 999, padding: `${s * 0.12}px ${s * 0.6}px`, lineHeight: 1.15, letterSpacing: 1, whiteSpace: 'nowrap', ...style}}>2022</span>
);
export const Today: React.FC<{s?: number; t?: string; style?: React.CSSProperties}> = ({s = 22, t = 'today', style}) => (
  <span style={{display: 'inline-block', fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.bg, background: C.green, borderRadius: 999, padding: `${s * 0.14}px ${s * 0.6}px`, lineHeight: 1.15, whiteSpace: 'nowrap', ...style}}>{t}</span>
);
export const FTITLE = 'Aeneas output · F*, as in 2022';
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; italic?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 28, w, center, o = 1, mono, wt = 700, italic, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? MONOF : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, fontStyle: italic ? 'italic' : undefined, ...style}}>{children}</div>
);
/** A caption, italic, arriving on a key. */
export const Cap: React.FC<{at: K; d?: number; x?: number; y?: number; w?: number; c?: string; s?: number; out?: K; center?: boolean; children?: React.ReactNode}> = ({at, d = 0, x = 100, y = 930, w, c = C.text, s = 32, out, center, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: center ? 'center' : 'left', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>
  </In>
);
/** Inline mono. */
export const mo = (t: React.ReactNode, c?: string) => <span style={{fontFamily: MONOF, fontStyle: 'normal', fontSize: '0.92em', color: c}}>{t}</span>;
/** The semantics' symbols, in Figtree (Noto for Greek), slate italic for σ. */
export const sig = (t: string) => <span style={{fontFamily: FONT, fontStyle: 'italic', color: C.slate, fontWeight: 700}}>{t}</span>;

// ---------------------------------------------------------------- drawing helpers
/** A path that draws itself as p goes 0..1. */
export const PathDraw: React.FC<{d: string; p: number; c?: string; w?: number; dash?: string; o?: number; cap?: 'round' | 'butt'}> = ({d, p, c = C.text, w = 4, dash, o = 1, cap = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap={cap} opacity={o * clamp01(p * 2)} />;
  return <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeLinecap={cap} strokeDasharray={`${clamp01(p)} 2`} opacity={o} />;
};
export const Check: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 30, c = C.green, p = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={s} height={s}>
    <path d={`M${s * 0.1},${s * 0.55} L${s * 0.4},${s * 0.85} L${s * 0.95},${s * 0.15}`} pathLength={1} fill="none" stroke={c} strokeWidth={s * 0.16} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${clamp01(p)} 2`} />
  </svg>
);
export const Cross: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 30, c = C.red, p = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: clamp01(p * 2)}} width={s} height={s}>
    <path d={`M${s * 0.15},${s * 0.15} L${s * 0.85},${s * 0.85} M${s * 0.85},${s * 0.15} L${s * 0.15},${s * 0.85}`} fill="none" stroke={c} strokeWidth={s * 0.16} strokeLinecap="round" />
  </svg>
);
/** A strike line through a box of width w (p 0..1). */
export const Strike: React.FC<{p: number; c?: string; top?: string | number}> = ({p, c = C.red, top = '52%'}) => p > 0
  ? <div style={{position: 'absolute', left: -6, top, height: 4, width: `calc(${clamp01(p) * 100}% + 12px)`, background: c, borderRadius: 2}} /> : null;

// ---------------------------------------------------------------- the counter
/** The garment rail (recurring 2): a pale bar with end brackets, drawn from x1 to x2 as p goes 0..1. */
export const Rail: React.FC<{x1: number; x2: number; y: number; p?: number; o?: number}> = ({x1, x2, y, p = 1, o = 1}) => {
  if (p <= 0) return null;
  const xe = lerp(x1, x2, clamp01(p));
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1920} height={1080}>
      <line x1={x1} y1={y - 46} x2={x1} y2={y} stroke={rgba(RAILC, 0.5)} strokeWidth={6} strokeLinecap="round" />
      {p > 0.98 ? <line x1={x2} y1={y - 46} x2={x2} y2={y} stroke={rgba(RAILC, 0.5)} strokeWidth={6} strokeLinecap="round" /> : null}
      <line x1={x1} y1={y} x2={xe} y2={y} stroke={RAILC} strokeWidth={7} strokeLinecap="round" />
    </svg>
  );
};
/** The dark counter-top edge, a band across the frame (or a part of it). */
export const Counter: React.FC<{x?: number; y: number; w?: number; h?: number; o?: number}> = ({x = 0, y, w = 1920, h = 40, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, background: 'linear-gradient(180deg, #3a4670, #1a2140)', borderTop: `3px solid ${rgba(RAILC, 0.55)}`, boxShadow: '0 -10px 30px rgba(0,0,0,0.45)'}} />
);

/** A hanger on the rail at (x, y = the rail's y): a hook, shoulders, a neck tag with the variable's name;
    children hang below it (their top at y + 92). */
export const Hanger: React.FC<{x: number; y: number; name: React.ReactNode; o?: number; w?: number; tagC?: string; dim?: number; empty?: boolean; children?: React.ReactNode; s?: number}> = ({x, y, name, o = 1, w = 200, tagC = C.text, dim = 0, empty, children, s = 28}) => {
  const c = w / 2;
  const hc = empty ? '#7d86a3' : RAILC;
  return (
    <div style={{position: 'absolute', left: x - c, top: y - 26, width: w, opacity: o * (1 - 0.6 * dim)}}>
      <svg width={w} height={96} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={`M${c},62 L${c},30 Q${c},10 ${c - 14},12 Q${c - 26},14 ${c - 22},28`} fill="none" stroke={hc} strokeWidth={5} strokeLinecap="round" />
        <path d={`M${c - w * 0.44},96 L${c},62 L${c + w * 0.44},96 Z`} fill="none" stroke={hc} strokeWidth={5} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 0, width: w, top: 58, display: 'flex', justifyContent: 'center'}}>
        <div style={{...txt(s, 800, tagC, true), background: '#20294a', border: `2px solid ${rgba(hc, 0.8)}`, borderRadius: 10, padding: '0px 12px', lineHeight: `${s * 1.25}px`}}>{name}</div>
      </div>
      <div style={{position: 'absolute', left: 0, width: w, top: 118, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>{children}</div>
    </div>
  );
};

/** A garment (illustration): a flat shirt shape with its value printed on it. */
export const Garment: React.FC<{v?: React.ReactNode; w?: number; h?: number; c?: string; fill?: string; vs?: number; o?: number; glow?: number; children?: React.ReactNode}> = ({v, w = 150, h = 118, c = C.amber, fill = '#2a3563', vs = 44, o = 1, glow = 0, children}) => (
  <div style={{position: 'relative', width: w, height: h, opacity: o, flex: 'none'}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {glow > 0 ? <ellipse cx={w / 2} cy={h / 2} rx={w * 0.7} ry={h * 0.62} fill={rgba(c, 0.22 * glow)} /> : null}
      <path d={`M${w * 0.32},2 Q${w * 0.5},${h * 0.14} ${w * 0.68},2 L${w - 2},${h * 0.2} L${w * 0.86},${h * 0.4} L${w * 0.8},${h * 0.34} L${w * 0.8},${h - 2} L${w * 0.2},${h - 2} L${w * 0.2},${h * 0.34} L${w * 0.14},${h * 0.4} L2,${h * 0.2} Z`}
        fill={fill} stroke={rgba(c, 0.85)} strokeWidth={3} strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.28, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(vs, 800, c, true)}}>{v}</div>
    {children}
  </div>
);
/** A dashed silhouette: a symbolic value σ, type known, value not. */
export const Sil: React.FC<{v?: React.ReactNode; w?: number; h?: number; o?: number; c?: string; vs?: number; children?: React.ReactNode; fill?: string}> = ({v = 'σ', w = 150, h = 118, o = 1, c = C.slate, vs = 46, children, fill = 'transparent'}) => (
  <div style={{position: 'relative', width: w, height: h, opacity: o, flex: 'none'}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={`M${w * 0.32},2 Q${w * 0.5},${h * 0.14} ${w * 0.68},2 L${w - 2},${h * 0.2} L${w * 0.86},${h * 0.4} L${w * 0.8},${h * 0.34} L${w * 0.8},${h - 2} L${w * 0.2},${h - 2} L${w * 0.2},${h * 0.34} L${w * 0.14},${h * 0.4} L2,${h * 0.2} Z`}
        fill={fill} stroke={c} strokeWidth={3} strokeDasharray="9 7" strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.26, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontStyle: 'italic', fontWeight: 700, fontSize: vs, color: c}}>{v}</div>
    {children}
  </div>
);
/** A cream ticket (a borrow: blue ink) or stub (a loan: magenta ink, torn edge). */
export const Ticket: React.FC<{t: React.ReactNode; c?: string; s?: number; stub?: boolean; o?: number; ghost?: boolean; style?: React.CSSProperties}> = ({t, c = FWD, s = 26, stub, o = 1, ghost, style}) => (
  <div style={{position: 'relative', display: 'inline-block', flex: 'none', opacity: o * (ghost ? 0.4 : 1), ...style}}>
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 800, color: ghost ? '#6b6a70' : c, background: ghost ? 'transparent' : PAPER, border: ghost ? `2px dashed ${rgba(C.dim, 0.9)}` : `2px solid ${rgba(c, 0.6)}`,
      borderRadius: stub ? '4px 10px 10px 4px' : 8, padding: `${s * 0.14}px ${s * 0.5}px ${s * 0.14}px ${s * 0.7}px`, whiteSpace: 'nowrap', lineHeight: 1.2,
      clipPath: stub ? `polygon(0 0, 100% 0, 100% 100%, 0 100%, ${s * 0.22}px 84%, 0 68%, ${s * 0.22}px 50%, 0 32%, ${s * 0.22}px 16%)` : undefined,
      boxShadow: ghost ? undefined : '0 6px 14px rgba(0,0,0,0.35)'}}>
      {!stub && !ghost ? <span style={{position: 'absolute', left: s * 0.28, top: 4, bottom: 4, borderLeft: `2px dashed ${rgba(INK, 0.35)}`}} /> : null}
      {t}
    </div>
  </div>
);
/** The ℓ glyph and friends, kept in the sans stack. */
export const L1 = 'ℓ', L2 = 'ℓ′';

/** A cream garment bag on its own hanger (recurring 3): a region abstraction A(ρ). open 0..1 unzips its front.
    Children sit inside it (local coordinates from the bag's top-left, inner area from y 80). */
export const Bag: React.FC<{x: number; y: number; w?: number; h?: number; label?: React.ReactNode; open?: number; o?: number; glow?: number; children?: React.ReactNode; tagLit?: number}> = ({x, y, w = 280, h = 330, label = 'A(ρ)', open = 0, o = 1, glow = 0, children, tagLit = 0}) => {
  const c = w / 2;
  return (
    <div style={{position: 'absolute', left: x - c, top: y - 26, width: w, height: h + 60, opacity: o}}>
      <svg width={w} height={h + 60} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {glow > 0 ? <rect x={-14} y={50} width={w + 28} height={h + 4} rx={40} fill={rgba(PAPER, 0.18 * glow)} /> : null}
        <path d={`M${c},62 L${c},30 Q${c},10 ${c - 14},12 Q${c - 26},14 ${c - 22},28`} fill="none" stroke={RAILC} strokeWidth={5} strokeLinecap="round" />
        <path d={`M${c - 40},62 L${c + 40},62 L${w - 6},${118} L${w - 6},${h + 40} Q${w - 6},${h + 54} ${w - 22},${h + 54} L22,${h + 54} Q6,${h + 54} 6,${h + 40} L6,118 Z`}
          fill={PAPER} stroke="#b9ab8a" strokeWidth={3} strokeLinejoin="round" />
        {/* the zip down the front, opening as a dark slit */}
        <line x1={c} y1={74} x2={c} y2={h + 46} stroke="#a89a78" strokeWidth={3} strokeDasharray="5 4" />
        {open > 0 ? <path d={`M${c},74 Q${c - 60 * open},${(h + 120) / 2} ${c},${74 + (h - 28) * clamp01(open * 1.4)} Q${c + 60 * open},${(h + 120) / 2} ${c},74 Z`} fill="#141a30" stroke="#a89a78" strokeWidth={2} /> : null}
      </svg>
      <div style={{position: 'absolute', left: w - 30, top: 70, ...txt(26, 800, mix(INK, '#a4127f', tagLit), false), background: '#f7efdc', border: `2px solid ${mix('#b9ab8a', BACK, tagLit)}`, borderRadius: 8, padding: '0 10px', transform: 'rotate(8deg)'}}>{label}</div>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h + 60}}>{children}</div>
    </div>
  );
};

/** A cream slip of counter paper with a title and lines. */
export const Slip: React.FC<{x: number; y: number; w: number; title?: React.ReactNode; o?: number; children?: React.ReactNode; dx?: number}> = ({x, y, w, title, o = 1, children, dx = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateX(${dx}px)`, background: PAPER, borderRadius: 10, boxShadow: '0 16px 36px rgba(0,0,0,0.45)', padding: '16px 26px 20px', boxSizing: 'border-box', color: INK, fontFamily: FONT}}>
    {title ? <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#7a6b4e', borderBottom: `2px dashed ${rgba(INK, 0.3)}`, paddingBottom: 8, marginBottom: 10}}>{title}</div> : null}
    {children}
  </div>
);

// ---------------------------------------------------------------- the timeline (recurring 4)
/** A horizontal strip with two marks, call (blue) and region ends (magenta), the forward arrow above it and
    the backward arrow below. p draws the strip; fwd/back draw the arrows; labels can change. SVG, frame coords. */
export const Timeline: React.FC<{x1: number; x2: number; y: number; xa: number; xb: number; p?: number; fwd?: number; back?: number; fwdL?: React.ReactNode; backL?: React.ReactNode; endL?: string; ticks?: boolean; s?: number; o?: number; hideStrip?: boolean}> =
  ({x1, x2, y, xa, xb, p = 1, fwd = 0, back = 0, fwdL = 'forward', backL = 'backward', endL = "'a ends", ticks = true, s = 1, o = 1, hideStrip}) => {
    if (p <= 0) return null;
    const xe = lerp(x1, x2, clamp01(p));
    const H = 30 * s;
    const lw = 5 * s;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {!hideStrip ? <rect x={x1} y={y - H / 2} width={Math.max(0, xe - x1)} height={H} rx={H / 2} fill="#1d2645" stroke={rgba(RAILC, 0.6)} strokeWidth={2} /> : null}
          {!hideStrip && ticks ? Array.from({length: Math.floor((xe - x1 - 20) / (24 * s))}, (_, i) => (
            <line key={i} x1={x1 + 14 * s + i * 24 * s} y1={y - H * 0.28} x2={x1 + 14 * s + i * 24 * s} y2={y + H * 0.28} stroke={rgba(RAILC, 0.35)} strokeWidth={2} />
          )) : null}
          {p > 0.5 ? <g opacity={clamp01(p * 2 - 1)}>
            <line x1={xa} y1={y - H} x2={xa} y2={y + H} stroke={FWD} strokeWidth={lw} strokeLinecap="round" />
            <line x1={xb} y1={y - H} x2={xb} y2={y + H} stroke={BACK} strokeWidth={lw} strokeLinecap="round" />
          </g> : null}
          {fwd > 0 ? <PathDraw d={`M${xa},${y - H * 1.9} L${xb - 14 * s},${y - H * 1.9}`} p={fwd} c={FWD} w={lw} /> : null}
          {fwd > 0.9 ? <polygon points={`${xb},${y - H * 1.9} ${xb - 20 * s},${y - H * 1.9 - 11 * s} ${xb - 20 * s},${y - H * 1.9 + 11 * s}`} fill={FWD} /> : null}
          {back > 0 ? <PathDraw d={`M${xb},${y + H * 1.9} L${xa + 14 * s},${y + H * 1.9}`} p={back} c={BACK} w={lw} /> : null}
          {back > 0.9 ? <polygon points={`${xa},${y + H * 1.9} ${xa + 20 * s},${y + H * 1.9 - 11 * s} ${xa + 20 * s},${y + H * 1.9 + 11 * s}`} fill={BACK} /> : null}
        </svg>
        {p > 0.5 ? <>
          <Lab x={xa - 200} w={400} center y={y + H * 0.7 + (back > 0 ? 64 * s : 6 * s)} s={26 * s} c={FWD} o={clamp01(p * 2 - 1)}>call</Lab>
          <Lab x={xb - 200} w={400} center y={y + H * 0.7 + (back > 0 ? 64 * s : 6 * s)} s={26 * s} c={BACK} o={clamp01(p * 2 - 1)} mono>{endL}</Lab>
        </> : null}
        {fwd > 0.3 ? <Lab x={(xa + xb) / 2 - 400} w={800} center y={y - H * 1.9 - 46 * s} s={28 * s} c={FWD} o={clamp01(fwd * 2)}>{fwdL}</Lab> : null}
        {back > 0.3 ? <Lab x={(xa + xb) / 2 - 400} w={800} center y={y + H * 1.9 + 12 * s} s={28 * s} c={BACK} o={clamp01(back * 2)}>{backL}</Lab> : null}
      </div>
    );
  };

/** The lift-and-hang icon (callback of S2-5): a hanger, a garment lifted down (blue) and hung back (magenta). */
export const LiftIcon: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}} width={120 * s} height={100 * s} viewBox="0 0 120 100">
    <line x1={4} y1={8} x2={116} y2={8} stroke={RAILC} strokeWidth={4} strokeLinecap="round" />
    <path d="M40,8 L40,22 M22,34 L40,22 L58,34 Z" fill="none" stroke={RAILC} strokeWidth={3} strokeLinejoin="round" />
    <path d="M28,66 Q40,72 52,66 L58,72 L54,78 L52,76 L52,96 L28,96 L28,76 L26,78 L22,72 Z" fill="#2a3563" stroke={C.amber} strokeWidth={2} />
    <path d="M70,30 Q84,50 72,80" fill="none" stroke={FWD} strokeWidth={4} strokeLinecap="round" />
    <polygon points="72,86 66,74 78,76" fill={FWD} />
    <path d="M92,80 Q104,56 92,28" fill="none" stroke={BACK} strokeWidth={4} strokeLinecap="round" />
    <polygon points="91,22 86,34 98,33" fill={BACK} />
  </svg>
);
