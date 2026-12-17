// Shared Lean / Rust code for the Aeneas pair. Copy unchanged; add in separate files.
//   paintLean(line), paintRust(line)   token colouring for one line
//   CodeLine                          one painted line, absolutely placed or inline
//   CodePanel                         a code card: title bar, lines, highlight ranges on cues, per-line opacity/strike
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {P, monoStack} from './palette';

type K = string | number;
const LEAN_KW = new Set(['def', 'theorem', 'lemma', 'example', 'fun', 'let', 'if', 'then', 'else', 'match', 'with', 'do', 'by', 'at', 'have', 'private', 'attribute', 'local', 'termination_by', 'decreasing_by', 'partial_fixpoint', 'import', 'open', 'namespace', 'end', 'in', 'as', 'show', 'from', 'calc', 'where', 'pure', 'ok', 'fail', 'massert', 'return']);
const TACTICS = new Set(['step', 'step*', 'step*?', 'unfold', 'split', 'simp', 'simp_all', 'simp_lists', 'simp_scalar', 'simp_ifs', 'simp_bool_prop', 'scalar_tac', 'scalar_decr_tac', 'agrind', 'grind', 'bv_tac', 'bvify', 'natify', 'zmodify', 'zify', 'ring', 'split_conjs', 'cases', 'dcases', 'constructor', 'intro', 'apply', 'exact', 'omega', 'decide', 'tauto', 'fcongr', 'rename_i', 'replace', 'try', 'only', 'rfl', 'sorry']);
const RUST_KW = new Set(['pub', 'fn', 'let', 'mut', 'if', 'else', 'while', 'return', 'loop', 'for', 'in', 'match', 'struct', 'enum', 'impl', 'panic', 'true', 'false']);

/** ⦃ and ⦄ are missing from JetBrains Mono, and the fallbacks draw them tiny: draw them as two overlapping
    braces in one character cell, in the spec colour. */
export const WBrace: React.FC<{open: boolean}> = ({open}) => (
  <span style={{display: 'inline-block', position: 'relative', width: '0.6em', color: P.spec, fontWeight: 800}}>
    <span style={{position: 'absolute', left: open ? '-0.02em' : '0.1em'}}>{open ? '{' : '}'}</span>
    <span style={{position: 'absolute', left: open ? '0.16em' : '-0.08em', opacity: 0.75}}>{open ? '{' : '}'}</span>
    <span style={{visibility: 'hidden'}}>{open ? '{' : '}'}</span>
  </span>
);

export const paintLean = (ln: string, base: string = P.code): React.ReactNode[] => {
  const out: React.ReactNode[] = []; let i = 0; let k = 0;
  const push = (t: string, c: string, w = 600) => out.push(<span key={k++} style={{color: c, fontWeight: w}}>{t}</span>);
  while (i < ln.length) {
    const rest = ln.slice(i); let m: RegExpMatchArray | null;
    if ((m = rest.match(/^--.*/))) { push(m[0], P.comment, 500); break; }
    if ((m = rest.match(/^\/-.*/))) { push(m[0], P.comment, 500); break; }
    if ((m = rest.match(/^@\[[^\]]*\]/))) { push(m[0], P.attr, 700); i += m[0].length; continue; }
    if ((m = rest.match(/^"[^"]*"/))) { push(m[0], P.num); i += m[0].length; continue; }
    if ((m = rest.match(/^[⦃⦄]/))) { out.push(<WBrace key={k++} open={m[0] === '⦃'} />); i += 1; continue; }
    if ((m = rest.match(/^\d+#(u|i)(8|16|32|64|128|size)\b/))) { push(m[0], P.num, 600); i += m[0].length; continue; }
    if ((m = rest.match(/^\d+(\.\d+)?/))) { push(m[0], P.num, 600); i += m[0].length; continue; }
    if ((m = rest.match(/^step\*\?|^step\*/))) { push(m[0], P.tactic, 800); i += m[0].length; continue; }
    if ((m = rest.match(/^[A-Za-z_][A-Za-z0-9_'.!?]*/))) {
      const w = m[0];
      if (TACTICS.has(w)) push(w, P.tactic, 800);
      else if (LEAN_KW.has(w)) push(w, P.kw, 700);
      else if (/^[A-Z]/.test(w)) push(w, P.type, 700);
      else push(w, base, 600);
      i += w.length; continue;
    }
    if ((m = rest.match(/^(←|:=|=>|→|↦|⟷|∀|∃|∧|∨|¬|≤|≥|<;>|<|>|::|\+\+)/))) { push(m[0], C.dim, 700); i += m[0].length; continue; }
    push(rest[0], C.slate, 500); i += 1;
  }
  return out;
};

export const paintRust = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = []; let i = 0; let k = 0;
  const push = (t: string, c: string, w = 600) => out.push(<span key={k++} style={{color: c, fontWeight: w}}>{t}</span>);
  while (i < ln.length) {
    const rest = ln.slice(i); let m: RegExpMatchArray | null;
    if ((m = rest.match(/^\/\/.*/))) { push(m[0], P.comment, 500); break; }
    if ((m = rest.match(/^'[a-z]+\b/))) { push(m[0], C.violet, 600); i += m[0].length; continue; }
    if ((m = rest.match(/^\d+/))) { push(m[0], P.num); i += m[0].length; continue; }
    if ((m = rest.match(/^[A-Za-z_][A-Za-z0-9_]*!?/))) {
      const w = m[0];
      push(w, RUST_KW.has(w.replace('!', '')) ? P.rust : /^[A-Z]/.test(w) ? P.type : C.text, RUST_KW.has(w.replace('!', '')) ? 800 : 600);
      i += w.length; continue;
    }
    if ((m = rest.match(/^(&mut|&|->|::|\+=|-=|==|<|>)/))) { push(m[0], P.rust, 700); i += m[0].length; continue; }
    push(rest[0], C.slate, 500); i += 1;
  }
  return out;
};

export type Lang = 'lean' | 'rust' | 'plain';
const paint = (t: string, lang: Lang, base?: string) => lang === 'rust' ? paintRust(t) : lang === 'plain' ? [t] : paintLean(t, base);

/** One painted line of code. */
export const CodeLine: React.FC<{x?: number; y?: number; t: string; s?: number; o?: number; lang?: Lang; c?: string; abs?: boolean; style?: React.CSSProperties}> =
  ({x = 0, y = 0, t, s = 32, o = 1, lang = 'lean', c, abs = true, style}) => (
    <div style={{position: abs ? 'absolute' : 'relative', left: abs ? x : undefined, top: abs ? y : undefined, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: o, lineHeight: 1.36, color: c ?? P.code, ...style}}>
      {paint(t || ' ', lang, c)}
    </div>
  );

export type CHL = {at: K; a: number; b: number; c?: string; until?: K};
/** A code card. Lines are 1-based in hl. show(i) (0-based) gives a line's opacity (for typing in / fading);
    strike(i) gives 0..1 for a strike-through; mark(i) can return a small React node drawn at the right of line i. */
export const CodePanel: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; code: string; lang?: Lang;
  hl?: CHL[]; o?: number; color?: string; show?: (i: number) => number; strike?: (i: number) => number; mark?: (i: number) => React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 28, title, code, lang = 'lean', hl = [], o = 1, color, show, strike, mark, style}) => {
    const S = useS();
    const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    let cur: CHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as CHL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    const edge = color ?? (lang === 'rust' ? P.rust : C.slate);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: P.panel, border: `2px solid ${rgba(edge, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: FONT, fontSize: s * 0.78, fontWeight: 700, color: C.dim, padding: `${s * 0.3}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9), display: 'flex', gap: 14, alignItems: 'center'}}>
          <span style={{width: s * 0.36, height: s * 0.36, borderRadius: 99, background: edge, display: 'inline-block'}} />{title}</div> : null}
        <div style={{padding: `${s * 0.45}px 0`}}>
          {lines.map((ln, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const op = (ch ? (inHL ? 1 : 1 - 0.55 * p) : 1) * (show ? show(i) : 1);
            const hc = (ch && ch.c) || C.gold;
            const st = strike ? strike(i) : 0;
            return (
              <div key={i} style={{position: 'relative', fontFamily: monoStack(MONO), fontSize: s, lineHeight: 1.4, whiteSpace: 'pre', opacity: op, padding: `0 ${s * 0.9}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {paint(ln || ' ', lang)}
                {st > 0 ? <div style={{position: 'absolute', left: s * 0.9, top: '52%', height: 3, width: `calc(${st * 100}% - ${s * 1.8}px)`, background: C.red}} /> : null}
                {mark ? <div style={{position: 'absolute', right: s * 0.6, top: 0}}>{mark(i)}</div> : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
