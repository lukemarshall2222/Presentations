// Why3 guide: elements shared by all 17 parts. Copy this file unchanged into each part's src/;
// change it here and re-copy if a fix is needed, so every part looks the same.
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';

/** Series colours. Why3 green = proved; amber = unknown or obsolete. */
export const W = {
  proved: '#4fb37a', unknown: '#e0a84a', invalid: '#e5645e', timeout: '#8f9bb8',
  code: '#0e1428', codeEdge: '#2b3763', kw: '#7fb2ff', spec: '#c79bff', comment: '#7d8bb3',
  str: '#e6c07b', num: '#f0a86b', ghost: '#5fc9b8',
};

export type Status = 'proved' | 'unknown' | 'invalid' | 'timeout' | 'pending';
const STATUS: Record<Status, {c: string; g: string; word: string}> = {
  proved: {c: W.proved, g: '✓', word: 'proved'},
  unknown: {c: W.unknown, g: '?', word: 'unknown'},
  invalid: {c: W.invalid, g: '✗', word: 'invalid'},
  timeout: {c: W.timeout, g: '◷', word: 'timeout'},
  pending: {c: C.line, g: '·', word: 'not yet tried'},
};

/** The goal-status chip, the series' recurring element: a goal name with its status glyph.
    Pass `at` (a cue) to make the status change land on that word; before it the chip shows `from`. */
export const GoalChip: React.FC<{name: string; status: Status; from?: Status; at?: string | number; size?: number; word?: boolean; style?: React.CSSProperties}> =
  ({name, status, from, at, size = 30, word, style}) => {
    const S = useS();
    const flip = at === undefined || from === undefined ? 1 : S.ease(at, 12);
    const cur = flip >= 0.5 ? STATUS[status] : STATUS[from ?? status];
    const pop = at === undefined || from === undefined ? 1 : 1 + 0.18 * Math.sin(Math.PI * Math.min(1, flip));
    return (
      <div style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.4, padding: `${size * 0.22}px ${size * 0.55}px ${size * 0.22}px ${size * 0.25}px`,
        borderRadius: size, border: `3px solid ${cur.c}`, background: rgba(cur.c, 0.14), color: C.text, fontFamily: MONO, fontSize: size, fontWeight: 600,
        whiteSpace: 'nowrap', ...style}}>
        <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size * 1.25, height: size * 1.25, borderRadius: '50%',
          background: cur.c, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: size * 0.85, transform: `scale(${pop})`}}>{cur.g}</span>
        <span style={{color: C.text}}>{name}</span>
        {word ? <span style={{fontFamily: FONT, fontSize: size * 0.7, color: cur.c}}>{cur.word}</span> : null}
      </div>
    );
  };

// ---- code cards -------------------------------------------------------------------------------
type Lang = 'whyml' | 'ocaml' | 'c' | 'java' | 'coq' | 'python' | 'shell' | 'plain' | 'pvs' | 'isabelle' | 'json';
const KW: Record<string, string[]> = {
  whyml: ['module', 'end', 'use', 'import', 'export', 'clone', 'with', 'let', 'rec', 'in', 'function', 'predicate', 'lemma', 'goal', 'axiom', 'theory',
    'type', 'val', 'constant', 'if', 'then', 'else', 'match', 'while', 'do', 'done', 'for', 'to', 'downto', 'raise', 'raises', 'exception', 'try', 'begin',
    'ghost', 'mutable', 'private', 'abstract', 'scope', 'inductive', 'coinductive', 'meta', 'as', 'fun', 'return', 'break', 'continue', 'any', 'label',
    'true', 'false', 'not', 'forall', 'exists', 'by', 'so', 'old', 'at', 'result', 'partial'],
  spec: ['requires', 'ensures', 'returns', 'variant', 'invariant', 'reads', 'writes', 'alias', 'assert', 'assume', 'check', 'pure', 'diverges'],
  ocaml: ['let', 'rec', 'in', 'match', 'with', 'fun', 'function', 'if', 'then', 'else', 'type', 'module', 'struct', 'sig', 'end', 'open', 'val', 'of',
    'begin', 'and', 'exception', 'raise', 'try', 'functor', 'mutable', 'true', 'false', 'while', 'do', 'done', 'for', 'to', 'assert', 'include'],
  c: ['int', 'char', 'void', 'unsigned', 'long', 'struct', 'return', 'if', 'else', 'while', 'for', 'do', 'break', 'continue', 'const', 'static',
    'typedef', 'sizeof', 'uint64_t', 'int32_t', 'int64_t', 'uint32_t', 'uint8_t', 'size_t', 'bool', '#include', 'NULL'],
  java: ['public', 'private', 'protected', 'class', 'interface', 'enum', 'static', 'final', 'new', 'return', 'if', 'else', 'while', 'for', 'void',
    'int', 'boolean', 'throws', 'throw', 'try', 'catch', 'import', 'package', 'extends', 'implements', 'this', 'null', 'abstract'],
  coq: ['Require', 'Import', 'Export', 'Definition', 'Fixpoint', 'Inductive', 'Lemma', 'Theorem', 'Proof', 'Qed', 'Admitted', 'Defined', 'Axiom',
    'Parameter', 'Hypothesis', 'forall', 'exists', 'fun', 'match', 'with', 'end', 'intros', 'auto', 'apply', 'rewrite', 'simpl', 'lia', 'Open', 'Scope'],
  python: ['def', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'range', 'and', 'or', 'not', 'True', 'False', 'None', 'import', 'from'],
  pvs: ['THEORY', 'BEGIN', 'END', 'LEMMA', 'THEOREM', 'AXIOM', 'MACRO', 'TYPE', 'FORALL', 'EXISTS', 'IMPORTING', 'LAMBDA', 'IF', 'THEN', 'ELSE', 'ENDIF'],
  isabelle: ['theory', 'imports', 'begin', 'end', 'lemma', 'theorem', 'by', 'definition', 'where', 'fun', 'datatype', 'section', 'proof', 'qed', 'apply', 'done'],
  shell: [], plain: [], json: ['true', 'false', 'null'],
};
const COMMENT: Record<string, RegExp> = {
  whyml: /\(\*[\s\S]*?\*\)/, ocaml: /\(\*[\s\S]*?\*\)/, coq: /\(\*[\s\S]*?\*\)/, c: /\/\*[\s\S]*?\*\/|\/\/.*$/, java: /\/\*[\s\S]*?\*\/|\/\/.*$/,
  python: /#.*$/, shell: /(^|\s)#.*$/, pvs: /%.*$/, isabelle: /\(\*[\s\S]*?\*\)/, plain: /$^/, json: /$^/,
};

/** Colour one line of code. Line-local: a comment must open and close on the line (or the whole line is one). */
const paint = (line: string, lang: Lang) => {
  const kw = new Set([...(KW[lang] ?? []), ...(lang === 'whyml' ? KW.spec : [])]);
  const spec = new Set(lang === 'whyml' ? KW.spec : []);
  const out: React.ReactNode[] = [];
  const com = COMMENT[lang];
  let rest = line, k = 0;
  if (lang === 'shell' && /^\s*\$ /.test(rest)) {
    const m = /^(\s*\$ )/.exec(rest)!; out.push(<span key={k++} style={{color: W.comment}}>{m[1]}</span>); rest = rest.slice(m[1].length);
  }
  while (rest.length) {
    const cm = com.exec(rest);
    const head = cm ? rest.slice(0, cm.index) : rest;
    for (const tok of head.split(/(\[@[^\]]*\]|"[^"]*"|[A-Za-z_#][A-Za-z0-9_'#.]*|0[xXbBoO][0-9A-Fa-f_]+|\d[\d_]*(?:\.\d+)?)/)) {
      if (!tok) continue;
      let col: string | undefined;
      if (/^"/.test(tok)) col = W.str;
      else if (spec.has(tok)) col = W.spec;
      else if (kw.has(tok)) col = W.kw;
      else if (/^\d/.test(tok)) col = W.num;
      else if (/^\[@/.test(tok)) col = W.ghost;
      out.push(<span key={k++} style={col ? {color: col, fontWeight: col === W.kw || col === W.spec ? 700 : 500} : {color: C.text}}>{tok}</span>);
    }
    if (!cm) break;
    out.push(<span key={k++} style={{color: W.comment, fontStyle: 'italic'}}>{cm[0]}</span>);
    rest = rest.slice(cm.index + cm[0].length);
  }
  return out;
};

/** A code card. `hl` lists 1-based lines to highlight (others dim while any is lit, if `dimOthers`).
    `show` (0..1) reveals lines top to bottom; `tag` labels the card (e.g. *copied from the source*). */
export const Code: React.FC<{code: string; lang?: Lang; size?: number; hl?: number[]; hlColor?: string; dimOthers?: boolean; show?: number;
  title?: string; tag?: string; w?: number | string; style?: React.CSSProperties}> =
  ({code, lang = 'whyml', size = 28, hl = [], hlColor = W.unknown, dimOthers, show = 1, title, tag, w, style}) => {
    const lines = code.replace(/^\n+|\s+$/g, '').split('\n');
    const visible = Math.ceil(lines.length * show - 1e-6);
    return (
      <div style={{width: w, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, padding: '18px 26px', color: C.text, boxSizing: 'border-box', ...style}}>
        {title || tag ? (
          <div style={{display: 'flex', justifyContent: 'space-between', gap: 24, marginBottom: 10, fontFamily: FONT, fontSize: Math.max(24, size * 0.72), color: C.dim}}>
            <span style={{fontFamily: MONO, color: C.slate, whiteSpace: 'pre'}}>{title}</span><span style={{fontStyle: 'italic'}}>{tag}</span>
          </div>
        ) : null}
        <div style={{fontFamily: MONO, fontSize: size, lineHeight: 1.38, whiteSpace: 'pre'}}>
          {lines.map((ln, i) => {
            const lit = hl.includes(i + 1);
            const op = i < visible ? (dimOthers && hl.length && !lit ? 0.35 : 1) : 0;
            return (
              <div key={i} style={{opacity: op, background: lit ? rgba(hlColor, 0.16) : undefined, boxShadow: lit ? `inset 5px 0 0 ${hlColor}` : undefined,
                margin: '0 -26px', padding: '0 26px', color: C.text}}>{ln ? paint(ln, lang) : ' '}</div>
            );
          })}
        </div>
      </div>
    );
  };

/** The prover's verdict line, as the IDE or `why3 prove` prints it. */
export const Verdict: React.FC<{prover?: string; goal: string; status: Status; time?: string; size?: number}> = ({prover = 'Alt-Ergo', goal, status, time, size = 26}) => (
  <div style={{fontFamily: MONO, fontSize: size, color: C.text, whiteSpace: 'nowrap'}}>
    <span style={{color: C.dim}}>{goal}</span>{'  '}<span style={{color: C.slate}}>{prover}</span>{'  '}
    <span style={{color: STATUS[status].c, fontWeight: 700}}>{STATUS[status].word === 'proved' ? 'Valid' : STATUS[status].word === 'unknown' ? 'Unknown' : STATUS[status].word === 'invalid' ? 'Invalid' : 'Timeout'}</span>
    {time ? <span style={{color: C.dim}}>{` (${time})`}</span> : null}
  </div>
);

// ---- heavy effects and labels ----------------------------------------------------------------
/** Applies @remotion/effects to a block of HTML; pass [] to render it plainly.
    Effects run only while the block is visible (an invisible canvas has no paint record). */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w: w0, h: h0, effects, children, style}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  const visible = style?.opacity === undefined || Number(style.opacity) > 0.002;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, color: C.text, ...style}}>
      {effects.length && visible ? (
        <HtmlInCanvas width={w} height={h} effects={effects}>
          <div style={{position: 'relative', width: w, height: h, color: C.text}}>{children}</div>
        </HtmlInCanvas>
      ) : <div style={{position: 'relative', width: w, height: h, color: C.text}}>{children}</div>}
    </div>
  );
};

/** Badge for anything drawn for the video rather than taken from the source (*illustration*, *example output*, *shortened* ...). */
export const Illus: React.FC<{x: number; y: number; t?: string; at?: string | number; d?: number}> = ({x, y, t = 'illustration', at, d = 0}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim,
    border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>;
};
