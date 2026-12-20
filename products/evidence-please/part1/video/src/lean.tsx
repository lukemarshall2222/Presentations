// Lean pieces for the Functional Programming in Lean videos (shared by every part; copied by fpl2/setup.sh; do not edit per part).
// Ported from the first four Lean videos (everything-evaluates) onto the Rust-series kit:
// paintLean (Lean 4 highlighting in the series' colour roles), LeanCard (the code card), leanGeom (where a card's lines and
// columns are, for pointers), Info (what Lean replies) and Nope (the "Lean says no" card). Colour roles: gold values · teal types ·
// lilac keywords and constructors · blue commands and functions · rose errors · green checked answers · grey unknowns.
// Positions are in the 1920×1080 frame.
import React from 'react';
import {C, MONO, FONT, rgba, useS, In} from './kit';
const M = {bad: C.red};

type K = string | number;
export const LEAN = {value: C.gold, type: C.teal, kw: C.violet, cmd: C.blue, err: C.red, ok: C.green, unknown: C.slate, comment: C.dim};

// The mono font as loaded (latin, latin-ext, greek) has no arrows, logic or subscript glyphs (→ ← ⊢ ∀ ¬ ∧ ⟨ ₁ …): they fall
// back to a wider font and push every later column out of line. fixW gives each such glyph exactly one column (0.6 em),
// squeezed a little so it doesn't touch its neighbours; leanGeom's columns then hold for the whole line.
const WIDE = /[^\u0000-\u024F\u0370-\u03FF]/u;
export const fixW = (t: string, key: React.Key = 'w'): React.ReactNode => {
  if (!WIDE.test(t)) return t;
  return Array.from(t).map((ch, i) => WIDE.test(ch)
    ? <span key={`${key}w${i}`} style={{display: 'inline-block', width: '0.6em', textAlign: 'center', whiteSpace: 'pre'}}><span style={{display: 'inline-block', transform: 'scaleX(0.82)'}}>{ch}</span></span>
    : ch);
};

const KW = new Set(['import', 'for', 'unless', 'mut', 'try', 'catch', 'finally', 'throw', 'have', 'show', 'from', 'export', 'universe', 'set_option', 'attribute', 'macro', 'macro_rules', 'syntax', 'notation', 'infixl', 'infixr', 'calc', 'nomatch', 'def', 'fun', 'match', 'with', 'structure', 'inductive', 'where', 'if', 'then', 'else', 'let', 'rec', 'abbrev', 'namespace', 'open', 'in', 'end', 'deriving', 'do', 'return', 'example', 'theorem', 'instance', 'class', 'λ', 'by', 'at', 'termination_by', 'decreasing_by', 'section', 'variable', 'mutual', 'partial', 'private', 'protected']);
const TOK = /(--.*$)|("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)')|(#[a-z]+)|(\?[\w.]+)|([A-Za-zα-ωΑ-Ω_][\w'?!α-ωΑ-Ω₀-₉]*(?:\.[\w'?!₀-₉]+)*)|(\d+(?:\.\d+)?)|(\s+)|(.)/g;

/** Colours one line of Lean 4: comments grey, strings/chars/numbers gold, #commands blue, keywords lilac,
    capitalised names (types, and dotted names whose parts are all capitalised) teal, metavariables (?m.3) grey.
    `plain` gives uncoloured code. */
export const paintLean = (ln: string, key: React.Key, plain?: boolean): React.ReactNode[] => {
  if (plain) return [fixW(ln, key)];
  const out: React.ReactNode[] = [];
  const re = new RegExp(TOK.source, 'g');
  let m: RegExpExecArray | null, n = 0;
  while ((m = re.exec(ln)) && m[0] !== '') {
    const [tok, com, str, chr, cmd, meta, id, num] = m;
    let c: string | undefined, it = false, w: number | undefined;
    if (com) c = LEAN.comment, it = true;
    else if (str || chr || num) c = LEAN.value;
    else if (cmd) c = LEAN.cmd, w = 700;
    else if (meta) c = LEAN.unknown;
    else if (id) {
      if (KW.has(id)) c = LEAN.kw;
      else if (/^(Type|Prop|Sort)$/.test(id) || id.split('.').every(p => /^[A-Z]/.test(p))) c = LEAN.type;
    }
    out.push(c ? <span key={`${key}-${n++}`} style={{color: c, fontStyle: it ? 'italic' : undefined, fontWeight: w}}>{fixW(tok, `${key}-${n}`)}</span> : <React.Fragment key={`${key}-${n++}`}>{fixW(tok, `${key}-${n}`)}</React.Fragment>);
    if (re.lastIndex >= ln.length) break;
  }
  return out;
};

export type Ln = string | {t: string; at?: K; out?: K; c?: string; dim?: K};
export type CHL = {at: K; a: number; b: number; c?: string; until?: K};
export type CMark = {at: K; line: number; a: number; b: number; c?: string; wave?: boolean; out?: K};

/**
 * The Lean code card. lines: strings or {t, at (appears), out (fades and closes up), c (whole-line colour, no highlighting), dim (dims)}.
 * hl lights lines a..b (1-based) from `at` until the next hl or `until`. marks underline columns a..b (0-based, end exclusive)
 * of a line (1-based); wave gives a squiggle (an error). title is the small header (e.g. a file name).
 */
export const LeanCard: React.FC<{
  x: number; y: number; w: number; s?: number; title?: React.ReactNode; lines: Ln[]; plain?: boolean;
  at?: K; d?: number; out?: K; hl?: CHL[]; marks?: CMark[]; border?: string; style?: React.CSSProperties; from?: any;
}> = ({x, y, w, s = 28, title, lines, plain, at = 0, d = 0, out, hl = [], marks = [], border = C.line, style, from = 'up'}) => {
  const S = useS();
  const L = lines.map(l => (typeof l === 'string' ? {t: l} : l)) as Exclude<Ln, string>[];
  const lh = s * 1.45;
  let cur: CHL | null = null;
  hl.forEach(h => { if (S.on(h.at) && (h.until === undefined || !S.on(h.until))) cur = h; });
  const H = cur as CHL | null;
  const hp = H ? S.lin(H.at, 8) : 0;
  const cw = s * 0.6; // JetBrains Mono advance
  const padL = s * 0.8;
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 16, background: '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.72, lineHeight: `${s * 1.1}px`, fontWeight: 700, color: C.dim, padding: `${s * 0.34}px ${s * 0.8}px`, borderBottom: `1px solid ${C.line}`, background: C.panel, whiteSpace: 'nowrap', overflow: 'hidden'}}>{title}</div> : null}
        <div style={{padding: `${s * 0.5}px 0`, position: 'relative'}}>
          {L.map((ln, i) => {
            const show = ln.at === undefined ? 1 : S.ease(ln.at, 12);
            const gone = ln.out === undefined ? 0 : S.ease(ln.out, 16);
            const vis = show * (1 - gone);
            const hgt = lh * (ln.at === undefined ? 1 : show) * (1 - gone);
            if (hgt < 0.5) return null;
            const inH = H && i + 1 >= H.a && i + 1 <= H.b;
            const hc = (H && H.c) || C.gold;
            const dm = ln.dim === undefined ? 1 : 1 - 0.6 * S.lin(ln.dim, 10);
            const op = (H ? (inH ? 1 : 1 - 0.55 * hp) : 1) * vis * dm;
            const mk = marks.filter(mm => mm.line === i + 1 && S.on(mm.at) && (mm.out === undefined || !S.on(mm.out)));
            return (
              <div key={i} style={{position: 'relative', height: hgt, overflow: 'hidden', opacity: op, background: inH ? rgba(hc, 0.12 * hp) : undefined}}>
                {inH ? <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: rgba(hc, hp)}} /> : null}
                <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: ln.c || C.text, paddingLeft: padL}}>
                  {ln.c ? fixW(ln.t || ' ', i) : paintLean(ln.t || ' ', i, plain)}
                </div>
                {mk.map((mm, j) => {
                  const p = S.ease(mm.at, 10);
                  const x0 = padL + mm.a * cw, ww = (mm.b - mm.a) * cw * p;
                  const col = mm.c || LEAN.err;
                  return mm.wave
                    ? <svg key={j} style={{position: 'absolute', left: x0, top: lh * 0.82, overflow: 'visible'}} width={Math.max(1, ww)} height={8}><path d={`M0,4 ${Array.from({length: Math.ceil(ww / 8)}, (_, q) => `Q${q * 8 + 2},${q % 2 ? 8 : 0} ${q * 8 + 4},4 T${q * 8 + 8},4`).join(' ')}`} fill="none" stroke={col} strokeWidth={2.5} /></svg>
                    : <div key={j} style={{position: 'absolute', left: x0, top: lh * 0.86, width: ww, height: 3.5, borderRadius: 2, background: col}} />;
                })}
              </div>
            );
          })}
        </div>
      </div>
    </In>
  );
};

/** Where a LeanCard drawn at (x, y) with size s (and a title, if it has one) puts things, when no line is hidden or collapsing:
    line(n) is the top of line n (1-based), mid(n) its vertical centre, col(c) the left edge of column c (0-based, monospaced),
    under(n) just below the glyphs (where an underline goes). Use it for pointers; never guess positions. */
export const leanGeom = (x: number, y: number, s = 28, title?: boolean) => {
  const lh = s * 1.45, cw = s * 0.6, padL = s * 0.8;
  const top = y + 2 + (title ? s * 1.1 + s * 0.68 + 1 : 0) + s * 0.5;
  return {lh, cw, line: (n: number) => top + (n - 1) * lh, mid: (n: number) => top + (n - 0.5) * lh, under: (n: number) => top + (n - 1) * lh + lh * 0.86,
    col: (c: number) => x + 2 + padL + c * cw};
};

/** What Lean replies (the infoview): a header and mono lines. lines may be Lean (painted) or plain strings with c. */
export const Info: React.FC<{x: number; y: number; w: number; s?: number; lines: Ln[]; title?: string; at?: K; d?: number; out?: K; c?: string; paint?: boolean; from?: any}> =
  ({x, y, w, s = 28, lines, title = 'Lean says', at = 0, d = 0, out, c = C.teal, paint = true, from = 'up'}) => {
  const S = useS();
  const L = lines.map(l => (typeof l === 'string' ? {t: l} : l)) as Exclude<Ln, string>[];
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: rgba(c, 0.07), border: `2px solid ${rgba(c, 0.8)}`, padding: `${s * 0.4}px ${s * 0.7}px ${s * 0.5}px`}}>
        <div style={{fontFamily: FONT, fontSize: Math.max(22, s * 0.72), fontWeight: 700, color: c, marginBottom: s * 0.2}}>{title}</div>
        {L.map((ln, i) => {
          const show = ln.at === undefined ? 1 : S.ease(ln.at, 12);
          if (show <= 0) return null;
          return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: ln.c || C.text, opacity: show}}>{ln.c || !paint ? fixW(ln.t, i) : paintLean(ln.t, i)}</div>;
        })}
      </div>
    </In>
  );
};

/** "Lean says no": a rose card with the message (mono, a few lines) and an optional plain reading in sans under a rule. */
export const Nope: React.FC<{x: number; y: number; w: number; s?: number; msg: string[]; plain?: React.ReactNode; title?: string; at?: K; d?: number; out?: K; plainAt?: K; from?: any}> =
  ({x, y, w, s = 26, msg, plain, title = 'Lean says no', at = 0, d = 0, out, plainAt, from = 'up'}) => {
  const S = useS();
  const pa = plainAt === undefined ? 1 : S.ease(plainAt, 12);
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: rgba(M.bad, 0.08), border: `2.5px solid ${M.bad}`, padding: `${s * 0.4}px ${s * 0.7}px ${s * 0.5}px`}}>
        <div style={{fontFamily: FONT, fontSize: Math.max(22, s * 0.8), fontWeight: 800, color: M.bad, marginBottom: s * 0.25}}>{title}</div>
        {msg.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre-wrap', color: C.text}}>{fixW(l, i)}</div>)}
        {plain ? <div style={{marginTop: s * 0.5, paddingTop: s * 0.4, borderTop: `1px solid ${rgba(M.bad, 0.4)}`, fontFamily: FONT, fontSize: s * 1.05, fontWeight: 600, color: C.text, opacity: pa}}>{plain}</div> : null}
      </div>
    </In>
  );
};
