// This video's pictures: λ2 terms laid out on a fixed character grid (so any symbol can be found, wired,
// lit or swapped), the pour slot, type cards, the Dependency Grid, the context shelf and its tags, rule
// cards, flags with poles, and small captions. Everything takes keys for useS().
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';

type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25});
/** Opacity for something that fades in on one key and (optionally) out on another. */
export const useFade = () => {
  const S = useS();
  return (a: K, b?: K, dur = 12) => (S.on(a) ? S.lin(a, dur) : 0) * (b === undefined || !S.on(b) ? 1 : 1 - S.lin(b, dur));
};

// ---------------------------------------------------------------- terms on a character grid
export const CWF = 0.6;
export const cw = (s: number) => s * CWF;
export const tw = (t: string, s: number) => [...t].length * s * CWF;
/** Index of the n-th (0-based) occurrence of sub in t, counted in code points. */
export const ix = (t: string, sub: string, n = 0) => {
  const a = [...t], b = [...sub];
  let k = -1;
  for (let i = 0; i <= a.length - b.length; i++) {
    if (b.every((ch, j) => a[i + j] === ch)) { k++; if (k === n) return i; }
  }
  throw new Error(`ix: no ${n}th "${sub}" in "${t}"`);
};
/** Centre x of character i of a term whose left edge is x. */
export const chx = (x: number, s: number, i: number) => x + (i + 0.5) * s * CWF;

const TYV = new Set(['α', 'β', 'γ', 'δ', 'σ', 'τ', 'ρ', 'A', 'B']);
const TYW = new Set(['nat', 'bool', 'Nat', 'Bool']);
/** Colour of every character, by the video's colour code. */
export const paint = (t: string): string[] => {
  const a = [...t];
  const out: string[] = a.map(() => C.paper);
  let i = 0;
  while (i < a.length) {
    const ch = a[i];
    // words
    if (/[A-Za-z]/.test(ch)) {
      let j = i;
      while (j < a.length && /[A-Za-z0-9]/.test(a[j])) j++;
      const w = a.slice(i, j).join('');
      const c = TYW.has(w) ? C.violet : (w.length === 1 && TYV.has(w)) ? C.violet : C.paper;
      for (let k = i; k < j; k++) out[k] = c;
      i = j; continue;
    }
    if (ch === 'λ') {
      // binder: λ then names up to ':'; teal if it binds type variables (… : ∗)
      let j = i + 1;
      while (j < a.length && a[j] !== ':' && a[j] !== '.') j++;
      let k = j + 1;
      while (k < a.length && a[k] === ' ') k++;
      const second = a[j] === ':' && a[k] === '∗';
      const c = second ? C.teal : C.blue;
      out[i] = c;
      for (let q = i + 1; q < j; q++) if (a[q] !== ' ' && a[q] !== ',') out[q] = second ? C.teal : C.paper;
      i = j; continue;
    }
    if (ch === 'Π') {
      out[i] = C.teal;
      let j = i + 1;
      while (j < a.length && a[j] !== ':') { if (a[j] !== ' ' && a[j] !== ',') out[j] = C.teal; j++; }
      i = j; continue;
    }
    if (ch === '∗' || ch === '□') out[i] = C.teal;
    else if (ch === '→' || ch === '↠' || ch === '=') {
      if (a[i + 1] === 'β') { out[i] = C.amber; out[i + 1] = C.amber; i += 2; continue; }
      out[i] = ch === '→' ? C.violet : C.amber;
    } else if (TYV.has(ch)) out[i] = C.violet;
    else if (ch === '⊥') out[i] = C.gold;
    else if (ch === 'Γ' || ch === '∅') out[i] = C.slate;
    else if (':.,()⊢≡≢⟨⟩'.includes(ch)) out[i] = C.dim;
    i++;
  }
  return out;
};

/** Symbols the mono font lacks, drawn to fit one character cell (w × lh) on the font's math axis. */
const AX = 0.5;
const GLYPH: Record<string, (w: number, lh: number, s: number, c: string) => React.ReactNode> = {
  '∗': (w, lh, s, c) => {
    const cx = w / 2, cy = lh * AX, r = s * 0.2;
    return <g stroke={c} strokeWidth={s * 0.075} strokeLinecap="round">{[0, 60, 120].map(a => { const q = a * Math.PI / 180; return <line key={a} x1={cx - r * Math.sin(q)} y1={cy - r * Math.cos(q)} x2={cx + r * Math.sin(q)} y2={cy + r * Math.cos(q)} />; })}</g>;
  },
  '→': (w, lh, s, c) => {
    const y = lh * AX, a = w * 0.02, b = w * 0.98, hd = s * 0.17;
    return <g stroke={c} strokeWidth={s * 0.07} strokeLinecap="round" strokeLinejoin="round" fill="none"><line x1={a} y1={y} x2={b} y2={y} /><polyline points={`${b - hd},${y - hd} ${b},${y} ${b - hd},${y + hd}`} /></g>;
  },
  '↠': (w, lh, s, c) => {
    const y = lh * AX, a = w * 0.02, b = w * 0.98, hd = s * 0.15;
    return <g stroke={c} strokeWidth={s * 0.07} strokeLinecap="round" strokeLinejoin="round" fill="none"><line x1={a} y1={y} x2={b} y2={y} /><polyline points={`${b - hd},${y - hd} ${b},${y} ${b - hd},${y + hd}`} /><polyline points={`${b - hd * 2},${y - hd} ${b - hd},${y} ${b - hd * 2},${y + hd}`} /></g>;
  },
  '⇒': (w, lh, s, c) => {
    const y = lh * AX, a = w * 0.04, b = w * 0.96, hd = s * 0.2, g = s * 0.09;
    return <g stroke={c} strokeWidth={s * 0.06} strokeLinecap="round" strokeLinejoin="round" fill="none"><line x1={a} y1={y - g} x2={b - g * 1.2} y2={y - g} /><line x1={a} y1={y + g} x2={b - g * 1.2} y2={y + g} /><polyline points={`${b - hd},${y - hd * 1.1} ${b},${y} ${b - hd},${y + hd * 1.1}`} /></g>;
  },
  '⊢': (w, lh, s, c) => {
    const y = lh * AX, h = s * 0.32;
    return <g stroke={c} strokeWidth={s * 0.07} strokeLinecap="round"><line x1={w * 0.22} y1={y - h} x2={w * 0.22} y2={y + h} /><line x1={w * 0.22} y1={y} x2={w * 0.86} y2={y} /></g>;
  },
  '≢': (w, lh, s, c) => {
    const y = lh * AX, g = s * 0.13;
    return <g stroke={c} strokeWidth={s * 0.065} strokeLinecap="round">{[-g, 0, g].map(d => <line key={d} x1={w * 0.12} y1={y + d} x2={w * 0.88} y2={y + d} />)}<line x1={w * 0.68} y1={y - s * 0.3} x2={w * 0.32} y2={y + s * 0.3} /></g>;
  },
  '≡': (w, lh, s, c) => {
    const y = lh * AX, g = s * 0.13;
    return <g stroke={c} strokeWidth={s * 0.065} strokeLinecap="round">{[-g, 0, g].map(d => <line key={d} x1={w * 0.12} y1={y + d} x2={w * 0.88} y2={y + d} />)}</g>;
  },
  '↦': (w, lh, s, c) => {
    const y = lh * AX, a = w * 0.08, b = w * 0.98, hd = s * 0.17;
    return <g stroke={c} strokeWidth={s * 0.07} strokeLinecap="round" strokeLinejoin="round" fill="none"><line x1={a} y1={y - hd} x2={a} y2={y + hd} /><line x1={a} y1={y} x2={b} y2={y} /><polyline points={`${b - hd},${y - hd} ${b},${y} ${b - hd},${y + hd}`} /></g>;
  },
};

export type Span = {a: number; b: number; c?: string; bg?: string; o?: number; glow?: number; lift?: number; w?: number; dx?: number; ch?: string};
export type Wire = {a: number; b: number[]; c: string; below?: boolean; p?: number; h?: number; sw?: number; o?: number; stop?: number};
/**
 * A term on a fixed character grid. x, y: top-left of the first character. spans recolour, dim, lift or
 * light ranges [a, b). wires: arcs from character a to each of b, above the text (term binders) or below
 * (type binders); p draws them in. sub: replaces characters (same count) for morphs and swaps.
 */
export const Term: React.FC<{x: number; y: number; t: string; s?: number; o?: number; spans?: Span[]; wires?: Wire[]; weight?: number; mask?: (i: number) => number; style?: React.CSSProperties}> =
  ({x, y, t, s = 40, o = 1, spans = [], wires = [], weight = 500, mask, style}) => {
    if (o <= 0) return null;
    const a = [...t];
    const col = paint(t);
    const w = s * CWF, lh = s * 1.3;
    const st: Span[] = a.map(() => ({a: 0, b: 0}));
    spans.forEach(sp => { for (let i = sp.a; i < sp.b && i < a.length; i++) st[i] = {...st[i], ...sp}; });
    return (
      <div style={{position: 'absolute', left: x, top: y, width: a.length * w, height: lh, opacity: o, ...style}}>
        {spans.filter(sp => sp.bg).map((sp, k) => (
          <div key={'b' + k} style={{position: 'absolute', left: sp.a * w - 4, top: 2, width: (sp.b - sp.a) * w + 8, height: lh - 4, borderRadius: 8, background: sp.bg, opacity: sp.o ?? 1}} />
        ))}
        {a.map((ch, i) => {
          const m = mask ? mask(i) : 1;
          if (ch === ' ' || m <= 0) return null;
          const c = st[i].c || col[i];
          const g = st[i].glow || 0;
          if (GLYPH[ch]) return (
            <svg key={i} style={{position: 'absolute', left: i * w + (st[i].dx || 0), top: -(st[i].lift || 0), overflow: 'visible', opacity: (st[i].o ?? 1) * m, filter: g ? `drop-shadow(0 0 ${8 * g}px ${c})` : undefined}} width={w} height={lh}>
              {GLYPH[ch](w, lh, s, c)}
            </svg>
          );
          return (
            <span key={i} style={{position: 'absolute', left: i * w + (st[i].dx || 0), top: -(st[i].lift || 0), width: w, height: lh, lineHeight: `${lh}px`, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: st[i].w || weight, color: c, opacity: (st[i].o ?? 1) * m, textShadow: g ? `0 0 ${14 * g}px ${c}, 0 0 ${4 * g}px ${c}` : undefined}}>{ch}</span>
          );
        })}
        {wires.length ? (
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={a.length * w} height={lh}>
            {wires.map((wi, k) => wi.b.map((b, j) => {
              const p = wi.p ?? 1;
              if (p <= 0) return null;
              const x1 = (wi.a + 0.5) * w, x2 = (b + 0.5) * w;
              const y0 = wi.below ? lh + 2 : 4;
              const hh = (wi.h ?? Math.min(s * 1.1, 14 + Math.abs(x2 - x1) * 0.18)) * (wi.below ? 1 : -1);
              const L = Math.abs(x2 - x1) * 1.25 + Math.abs(hh) * 1.2;
              const d = `M${x1},${y0} C${x1},${y0 + hh} ${x2},${y0 + hh} ${x2},${y0}`;
              return <path key={k + '-' + j} d={d} fill="none" stroke={wi.c} strokeWidth={wi.sw ?? 3} strokeLinecap="round" opacity={wi.o ?? 0.95} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />;
            }))}
          </svg>
        ) : null}
      </div>
    );
  };

/** Crossfade between two terms at the same place: the second rises in as the first sinks out. */
export const Morph: React.FC<{x: number; y: number; a: string; b: string; p: number; s?: number; o?: number; spansA?: Span[]; spansB?: Span[]; wiresA?: Wire[]; wiresB?: Wire[]; xb?: number}> =
  ({x, y, a, b, p, s = 40, o = 1, spansA, spansB, wiresA, wiresB, xb}) => (
    <>
      {p < 1 ? <Term x={x} y={y - p * 14} t={a} s={s} o={o * (1 - p)} spans={spansA} wires={wiresA} /> : null}
      {p > 0 ? <Term x={xb ?? x} y={y + (1 - p) * 14} t={b} s={s} o={o * p} spans={spansB} wires={wiresB} /> : null}
    </>
  );

// ---------------------------------------------------------------- small text
export const Cap: React.FC<{x: number; y: number; at: K; out?: K; s?: number; c?: string; w?: number; center?: boolean; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at, out, s = 28, c = C.text, w, center, mono, wt = 600, style, children}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const p = S.lin(at, 12) * (out === undefined || !S.on(out) ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    return <div style={{position: 'absolute', left: x, top: y + (1 - S.ease(at, 14)) * 16, width: w, opacity: p, textAlign: center ? 'center' : undefined, whiteSpace: w ? undefined : 'nowrap', ...txt(s, wt, c, mono), ...style}}>{children}</div>;
  };
/** A plain absolutely placed label (no timing). */
export const L: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; wt?: number; mono?: boolean; o?: number; center?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, s = 28, c = C.text, w, wt = 600, mono, o = 1, center, style, children}) => o > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, textAlign: center ? 'center' : undefined, whiteSpace: w ? undefined : 'nowrap', ...txt(s, wt, c, mono), ...style}}>{children}</div>
  ) : null;

/** A rounded panel (a card a term sits on). */
export const Plate: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; glow?: number; dash?: boolean; fill?: string; r?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h, c = C.line, o = 1, glow = 0, dash, fill, r = 18, style, children}) => o > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: r, background: fill ?? `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px ${dash ? 'dashed' : 'solid'} ${c}`, boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(c, 0.55 * glow)}, 0 14px 30px rgba(0,0,0,0.4)` : '0 14px 30px rgba(0,0,0,0.4)', ...style}}>{children}</div>
  ) : null;

// ---------------------------------------------------------------- the pour slot and type cards
/** Points of a five-pointed star centred at (cx, cy). */
export const starPts = (cx: number, cy: number, R: number, r = R * 0.45, rot = -90) =>
  Array.from({length: 10}, (_, i) => {
    const a = (rot + i * 36) * Math.PI / 180, rr = i % 2 ? r : R;
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
/** The pour slot: a teal star-shaped gate on a card's top edge. open 0..1 (0 closed: a flat seam). */
export const Slot: React.FC<{x: number; y: number; R?: number; open?: number; o?: number; c?: string; glow?: number; fill?: string}> = ({x, y, R = 30, open = 1, o = 1, c = C.teal, glow = 0, fill}) => {
  if (o <= 0) return null;
  return (
    <svg style={{position: 'absolute', left: x - R - 20, top: y - R - 20, overflow: 'visible', opacity: o}} width={2 * R + 40} height={2 * R + 40}>
      {open > 0.02 ? <polygon points={starPts(R + 20, R + 20, R * open, R * 0.45 * open)} fill={fill ?? '#0d0f13'} stroke={c} strokeWidth={4} strokeLinejoin="round" style={{filter: glow ? `drop-shadow(0 0 ${10 * glow}px ${c})` : undefined}} /> : null}
      {open < 1 ? <line x1={R + 20 - R * 0.8} y1={R + 20} x2={R + 20 + R * 0.8} y2={R + 20} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={1 - open} /> : null}
    </svg>
  );
};
/** A lilac type card (a type passed as an argument). Anchored by its centre. */
export const TCard: React.FC<{x: number; y: number; t: string; s?: number; o?: number; c?: string; rot?: number; scale?: number; glow?: number}> = ({x, y, t, s = 30, o = 1, c = C.violet, rot = 0, scale = 1, glow = 0}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`, opacity: o, padding: `${s * 0.3}px ${s * 0.6}px`, borderRadius: 12, background: `linear-gradient(180deg, ${rgba(c, 0.3)}, ${rgba(c, 0.14)})`, border: `2.5px solid ${c}`, boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(c, 0.6)}` : '0 8px 18px rgba(0,0,0,0.45)', whiteSpace: 'nowrap', fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, lineHeight: 1.2}}>{t}</div>
) : null;
/** A small badge with a painted term inside (a type badge, or a judgement). Anchored top-left. */
export const Badge: React.FC<{x: number; y: number; t: string; s?: number; o?: number; c?: string; spans?: Span[]; pad?: number}> = ({x, y, t, s = 30, o = 1, c = C.violet, spans, pad = 14}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: tw(t, s) + 2 * pad, height: s * 1.3 + 2 * pad * 0.6, opacity: o, boxSizing: 'border-box', borderRadius: 14, background: rgba(c, 0.12), border: `2.5px solid ${rgba(c, 0.85)}`}}>
    <Term x={pad - 2.5} y={pad * 0.6 - 2.5} t={t} s={s} spans={spans} />
  </div>
) : null;

// ---------------------------------------------------------------- the Dependency Grid
export type Cell = {c?: string; p?: number; t?: React.ReactNode; glow?: number; faint?: number};
/** Rows: terms / types. Columns: depending on terms / depending on types. cells: [tt, ty, Tt, Ty]. */
export const Grid: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; cells?: Cell[]; s?: number; rowLit?: number; draw?: number; children?: React.ReactNode}> =
  ({x, y, w = 760, h = 380, o = 1, cells = [], s = 26, rowLit = 0, draw = 1, children}) => {
    if (o <= 0) return null;
    const lw = w * 0.22, hh = s * 2.4;
    const cwid = (w - lw) / 2, ch = (h - hh) / 2;
    const rows = ['terms', 'types'], cols = ['depending on terms', 'depending on types'];
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
        {cols.map((c, j) => <div key={c} style={{position: 'absolute', left: lw + j * cwid, top: 0, width: cwid, height: hh, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: draw, ...txt(Math.max(24, s * 0.92), 700, C.dim)}}>{c}</div>)}
        {rows.map((r, i) => <div key={r} style={{position: 'absolute', left: 0, top: hh + i * ch, width: lw - 12, height: ch, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', opacity: draw, ...txt(s, 700, i === 0 ? (rowLit ? C.text : C.dim) : C.dim), textShadow: i === 0 && rowLit ? `0 0 ${12 * rowLit}px ${rgba(C.text, 0.6)}` : undefined}}>{r}</div>)}
        {[0, 1, 2, 3].map(k => {
          const i = Math.floor(k / 2), j = k % 2;
          const cl = cells[k] || {};
          const p = cl.p ?? 0, col = cl.c || C.line;
          const g = cl.glow || 0;
          return (
            <div key={k} style={{position: 'absolute', left: lw + j * cwid + 6, top: hh + i * ch + 6, width: cwid - 12, height: ch - 12, borderRadius: 16, boxSizing: 'border-box', opacity: draw,
              border: `2.5px solid ${p > 0 ? rgba(col, 0.4 + 0.6 * p) : rgba(C.dim, 0.3)}`, background: p > 0 ? rgba(col, 0.28 * p) : g ? rgba(C.violet, 0.12 * g) : 'rgba(255,255,255,0.03)',
              boxShadow: g ? `0 0 ${40 * g}px ${rgba(C.violet, 0.35 * g)}` : p > 0 ? `0 0 ${30 * p}px ${rgba(col, 0.25 * p)}` : undefined, overflow: 'hidden'}}>
              {p < 1 && !cl.t ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: (1 - p) * 0.5 * (1 - g * 0.6), ...txt(s * 1.6, 800, C.dim)}}>?</div> : null}
              {cl.t ? <div style={{position: 'absolute', inset: 0}}>{cl.t}</div> : null}
            </div>
          );
        })}
        {children}
      </div>
    );
  };
/** Geometry of a Grid cell (k: 0 tt, 1 ty, 2 Tt, 3 Ty), in frame coordinates. */
export const gridCell = (x: number, y: number, k: number, w = 760, h = 380, s = 26) => {
  const lw = w * 0.22, hh = s * 2.4, cwid = (w - lw) / 2, ch = (h - hh) / 2;
  const i = Math.floor(k / 2), j = k % 2;
  return {x: x + lw + j * cwid + 6, y: y + hh + i * ch + 6, w: cwid - 12, h: ch - 12};
};

// ---------------------------------------------------------------- the context shelf
/** A declaration tag on the shelf. typ: a type declaration (teal edge). Anchored top-left. */
export const Tag: React.FC<{x: number; y: number; t: string; s?: number; o?: number; typ?: boolean; c?: string; glow?: number; w?: number; spans?: Span[]; junk?: boolean}> = ({x, y, t, s = 30, o = 1, typ, c, glow = 0, w, spans, junk}) => {
  if (o <= 0) return null;
  const ww = w ?? tw(t, s) + 36;
  const edge = c || (typ ? C.teal : C.slate);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ww, height: s * 1.3 + 16, opacity: o, boxSizing: 'border-box', borderRadius: 10,
      background: junk ? '#2a2c31' : `linear-gradient(180deg, ${rgba(C.slate, 0.26)}, ${rgba(C.slate, 0.14)})`, border: `2.5px solid ${rgba(C.slate, 0.8)}`, borderLeft: `8px solid ${edge}`,
      boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(edge, 0.6)}` : '0 6px 14px rgba(0,0,0,0.4)'}}>
      <Term x={10} y={8 - 2.5} t={t} s={s} spans={spans} />
    </div>
  );
};
export const tagH = (s = 30) => s * 1.3 + 16;
/** The shelf board itself: a slate rail with a label. vertical: a tall board that tags stack down. */
export const Shelf: React.FC<{x: number; y: number; w: number; h: number; o?: number; label?: string}> = ({x, y, w, h, o = 1, label = 'Γ'}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(C.slate, 0.06), border: `2px solid ${rgba(C.slate, 0.45)}`}} />
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, borderRadius: '14px 0 0 14px', background: rgba(C.slate, 0.7)}} />
    {label ? <div style={{position: 'absolute', left: 18, top: -40, ...txt(28, 700, C.slate, true)}}>{label}</div> : null}
  </div>
) : null;

// ---------------------------------------------------------------- rule cards
/** A rule card: name, premisses over a line over the conclusion, all in mono. Anchored top-left. */
export const Rule: React.FC<{x: number; y: number; w: number; name: string; c: string; prem?: string[]; concl: string; s?: number; o?: number; glow?: number; bgO?: number; side?: string; pO?: number[]; cO?: number; grey?: number; h?: number; premSpans?: Span[][]; conclSpans?: Span[]; scale?: number}> =
  ({x, y, w, name, c, prem = [], concl, s = 26, o = 1, glow = 0, bgO = 1, side, pO, cO = 1, grey = 0, h, premSpans = [], conclSpans, scale = 1}) => {
    if (o <= 0) return null;
    const lh = s * 1.3;
    const pw = prem.reduce((a, p) => a + tw(p, s), 0) + Math.max(0, prem.length - 1) * s * 1.6;
    const cwid = tw(concl, s);
    const inner = Math.max(pw, cwid) + 20;
    const H = h ?? (s * 1.6 + (prem.length ? lh + 22 : 0) + lh + (side ? s * 1.2 : 0) + 34);
    let px = (w - pw) / 2;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: H, opacity: o * (1 - 0.6 * grey), transform: `scale(${scale})`, transformOrigin: '0 0', filter: grey ? `grayscale(${grey})` : undefined}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: `linear-gradient(180deg, ${rgba(C.panel2, bgO)}, ${rgba(C.panel, bgO)})`, border: `2.5px solid ${rgba(c, 0.7)}`, borderTop: `6px solid ${c}`, boxShadow: glow ? `0 0 ${34 * glow}px ${rgba(c, 0.55 * glow)}` : '0 14px 30px rgba(0,0,0,0.45)'}} />
        <div style={{position: 'absolute', left: 16, top: 10, ...txt(s * 0.95, 800, c, true)}}>({name})</div>
        {prem.map((p, i) => {
          const el = <Term key={i} x={px} y={s * 1.6 + 6} t={p} s={s} o={pO ? pO[i] : 1} spans={premSpans[i]} />;
          px += tw(p, s) + s * 1.6;
          return el;
        })}
        {prem.length ? <div style={{position: 'absolute', left: (w - inner) / 2, top: s * 1.6 + lh + 14, width: inner, height: 3, background: rgba(C.text, 0.7 * cO)}} /> : null}
        <Term x={(w - cwid) / 2} y={s * 1.6 + (prem.length ? lh + 22 : 0)} t={concl} s={s} o={cO} spans={conclSpans} />
        {side ? <div style={{position: 'absolute', left: 0, width: w, textAlign: 'center', top: s * 1.6 + (prem.length ? lh + 22 : 0) + lh + 4, ...txt(Math.max(24, s), 500, C.dim), wordSpacing: 6}}>{side}</div> : null}
      </div>
    );
  };

// ---------------------------------------------------------------- flags
/** A flag (a declaration) with a pole running down from its left edge. pole: pole length in px. */
export const Flag: React.FC<{x: number; y: number; t: string; s?: number; o?: number; pole?: number; typ?: boolean; c?: string; lift?: number}> = ({x, y, t, s = 30, o = 1, pole = 0, typ, c, lift = 0}) => {
  if (o <= 0) return null;
  const edge = c || (typ ? C.teal : C.slate);
  const fw = tw(t, s) + 40, fh = s * 1.3 + 16;
  return (
    <div style={{position: 'absolute', left: x, top: y - lift, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 6, height: fh + pole, borderRadius: 3, background: edge}} />
      <div style={{position: 'absolute', left: 6, top: 0, width: fw, height: fh, background: rgba(edge, 0.18), border: `2.5px solid ${edge}`, borderLeft: 'none', clipPath: `polygon(0 0, 100% 0, calc(100% - 18px) 50%, 100% 100%, 0 100%)`}} />
      <Term x={16} y={8} t={t} s={s} />
    </div>
  );
};
export const flagH = (s = 30) => s * 1.3 + 16;

// ---------------------------------------------------------------- marks
export const Mark: React.FC<{x: number; y: number; ok?: boolean; s?: number; o?: number}> = ({x, y, ok, s = 40, o = 1}) => o > 0 ? (
  <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: 99, opacity: o, background: rgba(ok ? C.green : C.red, 0.18), border: `3px solid ${ok ? C.green : C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s * 0.62, 800, ok ? C.green : C.red), lineHeight: 1}}>{ok ? '✓' : '✗'}</div>
) : null;
/** An amber "?" for a type still owed. */
export const Q: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 44, o = 1, c = C.amber}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: s, height: s * 1.1, borderRadius: 10, opacity: o, background: rgba(c, 0.18), border: `2.5px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s * 0.75, 800, c)}}>?</div>
) : null;
/** A brace under a span, with a label. */
export const Brace: React.FC<{x: number; y: number; w: number; label?: string; c?: string; p?: number; s?: number}> = ({x, y, w, label, c = C.dim, p = 1, s = 26}) => p > 0 ? (
  <>
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: p}} width={w} height={24}>
      <path d={`M2,2 Q2,12 ${w * 0.25},12 L${w / 2 - 10},12 Q${w / 2},12 ${w / 2},22 Q${w / 2},12 ${w / 2 + 10},12 L${w * 0.75},12 Q${w - 2},12 ${w - 2},2`} fill="none" stroke={c} strokeWidth={3} />
    </svg>
    {label ? <div style={{position: 'absolute', left: x - 60, width: w + 120, top: y + 26, textAlign: 'center', opacity: p, ...txt(s, 700, c)}}>{label}</div> : null}
  </>
) : null;
