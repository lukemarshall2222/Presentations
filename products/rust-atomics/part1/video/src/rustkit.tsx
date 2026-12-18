// Shared Rust series cards: RustCard (code), TerminalCard (cargo output), CompilerMessage (rustc's
// error/warning layout). Copy unchanged into each Rust project's src/; put additions in separate files.
//
// Geometry: every card is placed by its top-left (x, y) and font size s. Text is JetBrains Mono, whose
// advance is 0.6 em, so column c of a line starts at  x + pad + c * 0.6 * s, and line i's text box starts at
// y + head + pad + i * LH * s. Use rustGeom / termGeom / msgGeom to aim overlays (arrows, lenses, boxes).
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {R, monoStack} from './palette';

type K = string | number;
export const ADV = 0.6;   // JetBrains Mono advance, in em
export const LH = 1.5;    // line height, in em
const PAD_X = 32, PAD_Y = 22, TAB_H = 46;

// ------------------------------------------------------------------------------------------ syntax
const KW = new Set(['as', 'break', 'const', 'continue', 'crate', 'dyn', 'else', 'enum', 'extern', 'false', 'fn', 'for', 'if', 'impl', 'in',
  'let', 'loop', 'match', 'mod', 'move', 'mut', 'pub', 'ref', 'return', 'self', 'static', 'struct', 'super', 'trait', 'true', 'type',
  'unsafe', 'use', 'where', 'while', 'async', 'await']);
const PRIM = new Set(['i8', 'i16', 'i32', 'i64', 'i128', 'isize', 'u8', 'u16', 'u32', 'u64', 'u128', 'usize', 'f32', 'f64', 'bool', 'char', 'str', 'Self']);
const TOK = /(\/\/.*$|#!?\[[^\]]*\]?)|("(?:\\.|[^"\\])*"?)|('(?:\\.|[^'\\])'(?!\w))|('[a-z_]\w*)|(\b\d[\d_]*(?:\.\d[\d_]*)?(?:[iu](?:8|16|32|64|128|size)|f32|f64)?\b)|([A-Za-z_]\w*)|(\s+)|(.)/g;

/** Colour one line of Rust. Keywords violet, types and variants teal, literals gold, strings soft gold,
    functions and macros blue, lifetimes and #[attributes] orange, comments dim. */
export function paintRust(line: string, opts: {base?: string} = {}): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let m: RegExpExecArray | null; let k = 0;
  TOK.lastIndex = 0;
  while ((m = TOK.exec(line))) {
    const [t, com, str, ch, life, num, id, ws] = m;
    let c = opts.base ?? R.punct;
    if (com) c = com[0] === '#' ? R.attr : R.comment;
    else if (str) c = R.str;
    else if (ch || num) c = R.val;
    else if (life) c = R.life;
    else if (id) {
      const rest = line.slice(TOK.lastIndex);
      if (id === 'true' || id === 'false') c = R.val;
      else if (KW.has(id)) c = R.kw;
      else if (PRIM.has(id) || /^[A-Z]/.test(id)) c = R.type;
      else if (/^\s*\(/.test(rest) || /^!(?!=)/.test(rest) || /\bfn\s+$/.test(line.slice(0, m.index))) c = R.fn;
      else c = opts.base ?? R.ident;
    } else if (ws) { out.push(t); continue; }
    out.push(<span key={k++} style={{color: c, fontStyle: com && com[0] !== '#' ? 'italic' : undefined}}>{t}</span>);
  }
  return out;
}

// ------------------------------------------------------------------------------------------ geometry
export type Geom = {lineY: (i: number) => number; lineTop: (i: number) => number; colX: (c: number) => number; lh: number; cw: number};
const geom = (x: number, y: number, s: number, head: number): Geom => ({
  lh: s * LH, cw: s * ADV,
  lineTop: (i: number) => y + head + PAD_Y + i * s * LH,
  lineY: (i: number) => y + head + PAD_Y + (i + 0.5) * s * LH,
  colX: (c: number) => x + PAD_X + c * s * ADV,
});
/** Where line i / column c of a RustCard sit on the frame. */
export const rustGeom = (x: number, y: number, s = 30, title?: string) => geom(x, y, s, title ? TAB_H : 0);
export const termGeom = (x: number, y: number, s = 28) => geom(x, y, s, TAB_H);
export const msgGeom = (x: number, y: number, s = 26) => geom(x, y, s, 0);

const lines = (code: string) => code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');

// ------------------------------------------------------------------------------------------ RustCard
type Hl = {line: number; at: K; d?: number; out?: K; color?: string; from?: number; to?: number};
export type RustCardProps = {
  code: string; x: number; y: number; w?: number; s?: number; at?: K; d?: number; out?: K;
  title?: string;               // a file tab above the code, e.g. "src/main.rs"
  type?: K; typeDur?: number;   // type the code in, starting on a cue, over typeDur frames
  lineAt?: (K | undefined)[];   // per line: the cue it appears on (undefined = with the card)
  hl?: Hl[];                    // line highlights (optionally a column range from..to)
  dimLines?: {lines: number[]; at: K}[];
  border?: string; style?: React.CSSProperties; children?: React.ReactNode;
};
/** A Rust code card: syntax colouring, optional typing-in, per-line entrances and highlights.
    Children are drawn inside the card's box (position them with rustGeom relative to x, y). */
export const RustCard: React.FC<RustCardProps> = ({code, x, y, w, s = 30, at = 0, d = 0, out, title, type, typeDur = 40, lineAt, hl = [], dimLines = [], border = C.violet, style, children}) => {
  const S = useS();
  const L = lines(code);
  if (S.f < S.at(at, d)) return null;
  const sp = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const longest = Math.max(...L.map(l => l.length));
  const W = w ?? Math.round(longest * s * ADV + 2 * PAD_X + 8);
  const head = title ? TAB_H : 0;
  const H = head + 2 * PAD_Y + L.length * s * LH;
  // typing: reveal characters across the whole card
  const total = L.reduce((a, l) => a + l.length, 0);
  const shown = type === undefined ? Infinity : Math.floor(total * S.lin(type, typeDur));
  let used = 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 30}px)`, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {title ? <div style={{position: 'absolute', left: PAD_X, top: 10, fontFamily: MONO, fontSize: 24, color: C.dim}}>{title}</div> : null}
      {hl.map((h, k) => {
        if (!S.on(h.at, h.d ?? 0) || (h.out !== undefined && S.on(h.out, 8))) return null;
        const p = S.ease(h.at, 10, h.d ?? 0) * (h.out === undefined ? 1 : 1 - S.lin(h.out, 8));
        const col = h.color ?? C.gold;
        const x0 = h.from === undefined ? 10 : PAD_X + h.from * s * ADV - 6;
        const x1 = h.to === undefined ? W - 10 : PAD_X + h.to * s * ADV + 6;
        return <div key={k} style={{position: 'absolute', left: x0, top: head + PAD_Y + h.line * s * LH, width: (x1 - x0) * p, height: s * LH, background: rgba(col, 0.16), borderLeft: h.from === undefined ? `5px solid ${col}` : undefined, borderRadius: 6}} />;
      })}
      {L.map((l, i) => {
        const la = lineAt?.[i];
        if (la !== undefined && !S.on(la)) { used += l.length; return null; }
        const lp = la === undefined ? 1 : S.sp(la);
        const dimmed = dimLines.some(dl => dl.lines.includes(i) && S.on(dl.at));
        const dimP = dimLines.reduce((a, dl) => dl.lines.includes(i) ? Math.max(a, S.lin(dl.at, 10)) : a, 0);
        const n = Math.max(0, Math.min(l.length, shown - used)); used += l.length;
        const txt = type === undefined ? l : l.slice(0, n);
        return (
          <div key={i} style={{position: 'absolute', left: PAD_X, top: head + PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.ident,
            opacity: Math.min(1, lp * 1.5) * (dimmed ? 1 - 0.7 * dimP : 1), transform: la === undefined ? undefined : `translateX(${(1 - lp) * -26}px)`}}>
            {paintRust(txt)}
          </div>
        );
      })}
      {children}
    </div>
  );
};

// ------------------------------------------------------------------------------------------ TerminalCard
export type TermLine = {t: string; at?: K; d?: number; c?: string};
export type TerminalCardProps = {
  x: number; y: number; w?: number /* default: fitted to the longest line */; s?: number; at?: K; d?: number; out?: K;
  cmd?: string; cmdAt?: K;      // the command typed after the prompt (default: with the card)
  lines: (TermLine | string)[]; // output lines; strings appear in a stagger after the command
  stagger?: number;             // frames between output lines that have no own cue
  title?: string; rows?: number; style?: React.CSSProperties; children?: React.ReactNode;
};
const CARGO = /^(\s*)(Compiling|Finished|Running|Checking|Creating|Blocking|Updating|Downloaded|Downloading)(\b.*)$/;
/** A terminal: a title bar, a `$ command` typed in, then real output lines. Cargo's status words are green. */
export const TerminalCard: React.FC<TerminalCardProps> = ({x, y, w, s = 28, at = 0, d = 0, out, cmd = 'cargo run', cmdAt, lines: ls, stagger = 5, title = 'Terminal', rows, style, children}) => {
  const S = useS();
  if (S.f < S.at(at, d)) return null;
  const sp = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const all = ls.map(l => typeof l === 'string' ? {t: l} as TermLine : l);
  const n = rows ?? all.length + (cmd ? 1 : 0);
  const H = TAB_H + 2 * PAD_Y + n * s * LH;
  // width: given, or fitted to the longest line (the prompt counts 2 columns)
  const Wd = w ?? Math.round(Math.max(cmd ? cmd.length + 2 : 0, ...all.map(l => l.t.length)) * s * ADV + 2 * PAD_X + 8);
  const cAt = cmdAt ?? at;
  const typed = cmd ? Math.floor(cmd.length * S.lin(cAt, Math.max(8, cmd.length * 1.6), cmdAt === undefined ? d + 6 : 0)) : 0;
  const after = S.at(cAt, (cmdAt === undefined ? d + 6 : 0) + Math.max(8, cmd.length * 1.6) + 6);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: Wd, height: H, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 30}px)`, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: TAB_H, borderBottom: `1px solid ${rgba(C.slate, 0.2)}`, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18}}>
        {[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{width: 14, height: 14, borderRadius: 7, background: rgba(c, 0.75)}} />)}
        <div style={{marginLeft: 14, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{title}</div>
      </div>
      {cmd ? (
        <div style={{position: 'absolute', left: PAD_X, top: TAB_H + PAD_Y, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.termText}}>
          <span style={{color: C.green}}>$ </span>{cmd.slice(0, typed)}
          {typed < cmd.length && S.f >= S.at(cAt) ? <span style={{background: rgba(C.text, 0.8)}}> </span> : null}
        </div>
      ) : null}
      {all.map((l, i) => {
        const row = i + (cmd ? 1 : 0);
        const f0 = l.at !== undefined ? S.at(l.at, l.d ?? 0) : (cmd ? after : S.at(at, d)) + i * stagger;
        if (S.f < f0) return null;
        const p = interpolate(S.f, [f0, f0 + 6], [0, 1], CL);
        const m = CARGO.exec(l.t);
        return (
          <div key={i} style={{position: 'absolute', left: PAD_X, top: TAB_H + PAD_Y + row * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: l.c ?? R.termText, opacity: p}}>
            {m ? <>{m[1]}<span style={{color: C.green, fontWeight: 700}}>{m[2]}</span>{m[3]}</> : l.t}
          </div>
        );
      })}
      {children}
    </div>
  );
};

// ------------------------------------------------------------------------------------------ CompilerMessage
export type CompilerMessageProps = {
  text: string; x: number; y: number; w?: number; s?: number; at?: K; d?: number; out?: K;
  stagger?: number;             // frames between lines as it builds
  faded?: number[];             // line indices shown faded (e.g. "today's rustc adds this")
  card?: boolean;               // draw a card behind it (default true)
  style?: React.CSSProperties; children?: React.ReactNode;
};
/** Colour one line of rustc output the way rustc does: the level and code (error red / warning gold), the
    message bold, `-->`, the gutter and `|` blue, carets in the level's colour, `-` underlines blue, = help/note. */
export function paintRustc(line: string, level: 'error' | 'warning'): React.ReactNode {
  const lv = level === 'error' ? R.err : R.warn;
  let m = /^(error|warning)(\[E\d{4}\])?(:)(.*)$/.exec(line);
  if (m) return <><span style={{color: m[1] === 'error' ? R.err : R.warn, fontWeight: 700}}>{m[1]}{m[2] ?? ''}</span><span style={{fontWeight: 700, color: C.text}}>{m[3]}{m[4]}</span></>;
  m = /^(\s*)(-->)(.*)$/.exec(line);
  if (m) return <>{m[1]}<span style={{color: R.note, fontWeight: 700}}>{m[2]}</span><span style={{color: C.text}}>{m[3]}</span></>;
  m = /^(\s*)(=)(\s*)(help|note)(:)(.*)$/.exec(line);
  if (m) return <>{m[1]}<span style={{color: R.note, fontWeight: 700}}>{m[2]}</span>{m[3]}<span style={{fontWeight: 700, color: C.text}}>{m[4]}{m[5]}</span><span style={{color: C.text}}>{m[6]}</span></>;
  m = /^(help|note)(:)(.*)$/.exec(line);
  if (m) return <><span style={{fontWeight: 700, color: m[1] === 'help' ? R.ok : C.text}}>{m[1]}{m[2]}</span><span style={{color: C.text}}>{m[3]}</span></>;
  m = /^(\s*\d*\s*)([|~])(.*)$/.exec(line);
  if (m) {
    const rest = m[3];
    // an underline line: only spaces, ^, -, ~ and a label after them
    const u = /^(\s*)([\^\-]+)(.*)$/.exec(rest);
    if (u && !/[A-Za-z0-9_]/.test(rest.slice(0, rest.indexOf(u[2])))) {
      // rustc may mix ---- (blue) and ^^^^ (error colour) on one line; a label takes the colour of the mark before it
      const runs = rest.match(/\^+|-+(?=[-^\s]|$)|\s+|[^\s^-].*$|-+/g) ?? [rest];
      let c = R.note;
      return <><span style={{color: R.note, fontWeight: 700}}>{m[1]}{m[2]}</span>{runs.map((r, k) => {
        if (r[0] === '^') c = lv; else if (/^-+$/.test(r)) c = R.note;
        return <span key={k} style={{color: c, fontWeight: 700}}>{r}</span>;
      })}</>;
    }
    // the start or end of a multi-line span:  ____^   or   |____^ label   (an outer span's | before it is blue)
    const sp = !/\d/.test(m[1]) && /^([\s|]*?)(\|?_+[\^-])(.*)$/.exec(rest);
    if (sp) return <><span style={{color: R.note, fontWeight: 700}}>{m[1]}{m[2]}{sp[1]}</span><span style={{color: sp[2].endsWith('^') ? lv : R.note, fontWeight: 700}}>{sp[2]}{sp[3]}</span></>;
    // rustc's suggestion marks (+++, ~~~) are green
    if (!/\d/.test(m[1]) && /^\s*[+~]+\s*$/.test(rest)) return <><span style={{color: R.note, fontWeight: 700}}>{m[1]}{m[2]}</span><span style={{color: R.ok, fontWeight: 700}}>{rest}</span></>;
    // a hanging label under a ---- mark (its | connector, then the text) is blue, like the mark
    const hang = !/\d/.test(m[1]) && (/^[\s|]+$/.test(rest) || /^\s+[A-Za-z`&'][^^+]*$/.test(rest));
    return <><span style={{color: R.note, fontWeight: 700}}>{m[1]}{m[2]}</span><span style={{color: hang ? R.note : C.text, fontWeight: hang ? 700 : undefined}}>{rest}</span></>;
  }
  return <span style={{color: C.text}}>{line}</span>;
}
export const CompilerMessage: React.FC<CompilerMessageProps> = ({text, x, y, w, s = 26, at = 0, d = 0, out, stagger = 3, faded = [], card = true, style, children}) => {
  const S = useS();
  if (S.f < S.at(at, d)) return null;
  const L = lines(text);
  const level = /^\s*warning/.test(L[0]) ? 'warning' : 'error';
  const sp = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const W = w ?? Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 2 * PAD_X + 8);
  const H = 2 * PAD_Y + L.length * s * LH;
  const col = level === 'error' ? R.err : R.warn;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: Math.min(1, sp * 1.6) * o, ...style}}>
      {card ? <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(col, 0.45)}`, borderLeft: `6px solid ${col}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} /> : null}
      {L.map((l, i) => {
        const f0 = S.at(at, d) + i * stagger;
        if (S.f < f0) return null;
        const p = interpolate(S.f, [f0, f0 + 6], [0, 1], CL);
        return (
          <div key={i} style={{position: 'absolute', left: PAD_X, top: PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: p * (faded.includes(i) ? 0.38 : 1)}}>
            {paintRustc(l, level)}
          </div>
        );
      })}
      {children}
    </div>
  );
};
