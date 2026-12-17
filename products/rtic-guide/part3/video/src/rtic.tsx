// The RTIC series look, shared in spirit by all six videos (copied in, never imported across projects):
//   Fx, Illus        effect wrapper (pass [] to render plainly); the "illustration" tag
//   paintRust        Rust syntax inks: keywords, types/attributes, strings, comments, numbers, macros/functions
//   Listing          the code pane: panel ground, mono, "⋯ prelude" chip, line lights, underlines, margin notes,
//                    a gutter marker, scrolling; geometry helpers lineMid / colX for overlays
//   Console          the console pane: darker strip, the run command in muted text, output in green (errors red),
//                    each line with a small marker in the colour of the task that printed it
//   Refusal          a compile-time refusal: a red strike and a short reason
//   QCard            the question card of a pause beat (the kit's Ring is the countdown, in the series amber)
//   Facts            a short list of on-screen statements arriving on cues
//   Def              a term with its one-line definition
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';

export type K = string | number;
type SS = ReturnType<typeof useS>;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** eased progress 0..1 from a cue (0 before it) */
export const ez = (S: SS, k: K, dur = 18, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
export const ln = (S: SS, k: K, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
/** 0 before k, 1 from k, back to 0 after j */
export const win = (S: SS, k: K, j: K, fade = 10, dk = 0, dj = 0) => ln(S, k, fade, dk) * (1 - ln(S, j, fade, dj));
/** eased 0..1 between two absolute frames */
export const span = (f: number, a: number, b: number) => {
  const t = clamp01((f - a) / Math.max(1, b - a));
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
};

export const SER = {
  ground: '#0d1117', panel: '#161b22', border: '#30363d', text: '#e6edf3', muted: '#8b949e',
  kw: '#ff7b72', type: '#d2a8ff', str: '#a5d6ff', com: '#8b949e', num: '#79c0ff', fn: '#ffa657',
  console: '#0a0d12', out: '#7ee787', err: '#ff6b6b', amber: '#f2cc60',
  prio: ['#6e7681', '#58a6ff', '#3fb950', '#d29922', '#f78166', '#bc8cff'],
};

// ================================================================ effects and tags
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w: w0, h: h0, effects, children, style}) => {
  // HtmlInCanvas needs whole-pixel sizes
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
      {effects.length ? (
        <HtmlInCanvas width={w} height={h} effects={effects}>
          <div style={{position: 'relative', width: w, height: h}}>{children}</div>
        </HtmlInCanvas>
      ) : <div style={{position: 'relative', width: w, height: h}}>{children}</div>}
    </div>
  );
};

export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 18, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 9px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.6)}}>{t}</div>
);

// ================================================================ Rust inks
const KW = /^(fn|async|await|mod|use|struct|let|match|for|in|loop|pub|impl|return|true|false|self|super|crate|as|const|static|mut|if|else|where|type|enum|move|dyn|ref|unsafe)$/;
const PRIM = /^(i8|i16|i32|i64|u8|u16|u32|u64|usize|isize|bool|char|str)$/;
export const paintRust = (line: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const re = /(\/\/.*$|"(?:[^"\\]|\\.)*"|#!?\[[A-Za-z_][\w:]*|'static|\b\d+\b|[A-Za-z_]\w*!?|::|->|\s+|.)/g;
  let m: RegExpExecArray | null; let k = 0;
  const push = (t: string, c?: string, it?: boolean) => out.push(<span key={k++} style={{color: c, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  while ((m = re.exec(line))) {
    const t = m[0];
    const rest = line.slice(m.index + t.length);
    if (t.startsWith('//')) push(t, SER.com, true);
    else if (t.startsWith('"')) push(t, SER.str);
    else if (t.startsWith('#')) push(t, SER.type);
    else if (t === "'static") push(t, SER.kw);
    else if (/^\d/.test(t)) push(t, SER.num);
    else if (/!$/.test(t)) push(t, SER.fn);
    else if (KW.test(t)) push(t, SER.kw);
    else if (PRIM.test(t) || /^[A-Z]/.test(t)) push(t, SER.type);
    else if (/^[a-z_]\w*$/.test(t) && /^\(/.test(rest)) push(t, SER.fn);
    else push(t);
  }
  return out;
};

// ================================================================ Listing
export type LHL = {at: K; a: number; b: number; c?: string; until?: K; d?: number};
export type LNote = {at: K; line: number; t: React.ReactNode; c?: string; col?: number; d?: number; out?: K};
export type LUnder = {at: K; line: number; sub: string; c?: string; d?: number; strike?: boolean};
export const LH = 1.42;
export const lineMid = (y: number, s: number, i: number, scroll = 0) => y + s * 0.55 + (i - scroll + 0.5) * s * LH;
export const colX = (x: number, s: number, c: number) => x + 8 + s * 0.9 + c * s * 0.6;
/** The code pane. Line numbers in hl/notes/unders are 1-based; marker is a 1-based line (fractional allowed). */
export const Listing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; code: string; hl?: LHL[]; notes?: LNote[]; unders?: LUnder[];
  scroll?: number; marker?: {line: number; o: number; ring?: number}; o?: number; at?: K; dim?: number}> =
  ({x, y, w, h, s = 21, code, hl = [], notes = [], unders = [], scroll = 0, marker, o = 1, at, dim = 0.45}) => {
    const S = useS();
    if (at !== undefined && !S.on(at)) return null;
    const ap = at !== undefined ? S.lin(at, 10) : 1;
    const lines = code.split('\n');
    let cur: LHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at, hh.d || 0) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as LHL | null;
    const p = ch ? S.lin(ch.at, 8, ch.d || 0) : 0;
    const lh = s * LH;
    if (o * ap <= 0) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o * ap, boxSizing: 'border-box', borderRadius: 12, background: SER.panel, border: `1.5px solid ${SER.border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
        <div style={{position: 'relative', paddingTop: s * 0.55, transform: `translateY(${-scroll * lh}px)`}}>
          {lines.map((l, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.gold;
            const prelude = l.trim().startsWith('⋯');
            const lo = (ch ? (inHL ? 1 : 1 - dim * p) : 1) * clamp01(1 - (scroll - i) * 1.5);
            return (
              <div key={i} style={{position: 'relative', height: lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: SER.text, padding: `0 ${s * 0.9}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.11 * p) : undefined, opacity: lo}}>
                {prelude ? (
                  <span style={{display: 'inline-block', lineHeight: 1.2, fontSize: s * 0.8, color: SER.muted, border: `1.5px solid ${SER.border}`, borderRadius: 999, padding: `1px ${s * 0.6}px`, background: rgba('#ffffff', 0.03)}}>{l.trim()}</span>
                ) : paintRust(l || ' ')}
              </div>
            );
          })}
          {unders.map((u, k) => {
            if (!S.on(u.at, u.d || 0)) return null;
            const l = lines[u.line - 1] ?? '';
            const c0 = l.indexOf(u.sub);
            if (c0 < 0) throw new Error(`Listing: "${u.sub}" not on line ${u.line}`);
            const pp = S.ease(u.at, 12, u.d || 0);
            const col = u.c || C.teal;
            const x0 = s * 0.9 + 6 + c0 * s * 0.6, wd = u.sub.length * s * 0.6;
            const top = s * 0.55 + (u.line - 1) * lh;
            return u.strike
              ? <div key={k} style={{position: 'absolute', left: x0 - 4, top: top + lh * 0.5 - 2, width: (wd + 8) * pp, height: 4, background: col, borderRadius: 2}} />
              : <div key={k} style={{position: 'absolute', left: x0, top: top + lh - 5, width: wd * pp, height: 4, background: col, borderRadius: 2}} />;
          })}
          {notes.map((n, k) => {
            if (!S.on(n.at, n.d || 0)) return null;
            const pp = S.sp(n.at, n.d || 0);
            const oo = n.out !== undefined ? 1 - S.lin(n.out, 8) : 1;
            const l = lines[n.line - 1] ?? '';
            const col = n.c || C.teal;
            const c0 = n.col ?? l.length + 2;
            return (
              <div key={'n' + k} style={{position: 'absolute', left: s * 0.9 + 6 + c0 * s * 0.6, top: s * 0.55 + (n.line - 1) * lh + lh * 0.12, height: lh * 0.76, display: 'flex', alignItems: 'center', opacity: Math.min(1, pp * 1.5) * oo, transform: `translateX(${(1 - pp) * 18}px)`}}>
                <span style={{fontFamily: FONT, fontSize: s * 0.82, fontWeight: 700, color: col, background: rgba(col, 0.13), border: `1.5px solid ${rgba(col, 0.75)}`, borderRadius: 8, padding: `0 ${s * 0.4}px`, whiteSpace: 'nowrap', lineHeight: 1.25}}>{n.t}</span>
              </div>
            );
          })}
          {marker && marker.o > 0 ? (
            <div style={{position: 'absolute', left: 0, top: s * 0.55 + (marker.line - 1) * lh + lh * 0.5 - 9, opacity: marker.o}}>
              <svg width={22} height={18}><polygon points="2,1 18,9 2,17" fill={C.gold} /></svg>
              {marker.ring ? <div style={{position: 'absolute', left: -6, top: -10, width: 34, height: 38, borderRadius: 20, border: `3px solid ${rgba(C.gold, marker.ring)}`, transform: `scale(${1 + 0.5 * (1 - marker.ring)})`}} /> : null}
            </div>
          ) : null}
        </div>
      </div>
    );
  };

// ================================================================ Console
export type CLine = {t: string; at: K; d?: number; c?: string; err?: boolean; tag?: string; lit?: number; ghost?: boolean};
/** The console pane: the run command, then each output line as it prints (from its cue). */
export const Console: React.FC<{x: number; y: number; w: number; h?: number; s?: number; cmd?: string; lines: CLine[]; o?: number; title?: React.ReactNode}> =
  ({x, y, w, h, s = 22, cmd, lines, o = 1, title}) => {
    const S = useS();
    if (o <= 0) return null;
    const lh = s * 1.42;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 10, background: SER.console, border: `1.5px solid ${SER.border}`, padding: `${s * 0.45}px ${s * 0.8}px`, overflow: 'hidden'}}>
        {title ? <div style={{position: 'absolute', right: 14, top: 8}}>{title}</div> : null}
        {cmd ? <div style={{fontFamily: MONO, fontSize: s * 0.86, lineHeight: `${lh}px`, color: SER.muted, whiteSpace: 'pre'}}>{cmd}</div> : null}
        {lines.map((l, i) => {
          const on = S.on(l.at, l.d || 0);
          const pp = on ? S.lin(l.at, 6, l.d || 0) : 0;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: lh, opacity: pp, transform: `translateY(${(1 - pp) * 6}px)`}}>
              <div style={{width: 6, height: lh * 0.62, borderRadius: 3, background: l.c || SER.muted, flexShrink: 0}} />
              <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: l.err ? SER.err : SER.out, opacity: l.ghost ? 0.5 : 1, background: l.lit ? rgba(l.err ? SER.err : SER.out, 0.12 * l.lit) : undefined, borderRadius: 4, padding: '0 4px'}}>{l.t}</div>
              {l.tag ? <div style={{fontFamily: FONT, fontSize: s * 0.72, fontWeight: 700, color: C.gold, border: `1.5px solid ${rgba(C.gold, 0.6)}`, borderRadius: 7, padding: '0 8px', fontStyle: 'italic', whiteSpace: 'nowrap'}}>{l.tag}</div> : null}
            </div>
          );
        })}
      </div>
    );
  };

// ================================================================ Refusal
/** A compile-time refusal: a red strike across `w` and the short reason under it. */
export const Refusal: React.FC<{x: number; y: number; w: number; p: number; reason: React.ReactNode; s?: number; label?: string}> = ({x, y, w, p, reason, s = 26, label = 'compile error'}) => (
  p <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.5)}}>
    <div style={{height: 5, width: `${p * 100}%`, background: SER.err, borderRadius: 3, boxShadow: `0 0 10px ${rgba(SER.err, 0.5)}`}} />
    <div style={{marginTop: 10, display: 'flex', gap: 12, alignItems: 'baseline', justifyContent: 'center'}}>
      <span style={{fontFamily: FONT, fontSize: s, fontWeight: 800, color: SER.err}}>✗ {label}</span>
      <span style={{fontFamily: FONT, fontSize: s * 0.82, fontWeight: 600, color: C.text}}>{reason}</span>
    </div>
  </div>
);

// ================================================================ QCard, Facts, Def
export const QCard: React.FC<{x: number; y: number; w: number; s?: number; children: React.ReactNode}> = ({x, y, w, s = 34, children}) => {
  const S = useS();
  const p = S.sp(0, 2);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 20}px)`, boxSizing: 'border-box', borderRadius: 16, padding: '18px 28px 22px', background: SER.panel, border: `1.5px solid ${SER.border}`, borderTop: `6px solid ${SER.amber}`}}>
      <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: SER.amber, marginBottom: 8}}>Pause and try</div>
      <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, lineHeight: 1.28, color: C.text}}>{children}</div>
    </div>
  );
};

export type Fact = {at: K; t: React.ReactNode; c?: string; d?: number};
export const Facts: React.FC<{x: number; y: number; w: number; items: Fact[]; s?: number; gap?: number}> = ({x, y, w, items, s = 28, gap = 12}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap}}>
      {items.map((it, i) => {
        const on = S.on(it.at, it.d || 0);
        const p = on ? S.sp(it.at, it.d || 0) : 0;
        const col = it.c || C.teal;
        return (
          <div key={i} style={{visibility: on ? 'visible' : 'hidden', opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * -24}px)`, display: 'flex', gap: 14, alignItems: 'flex-start', padding: '10px 16px', borderRadius: 12, background: rgba(col, 0.07), border: `1.5px solid ${rgba(col, 0.35)}`}}>
            <div style={{width: 10, height: 10, borderRadius: 5, background: col, marginTop: s * 0.45, flexShrink: 0}} />
            <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, lineHeight: 1.26, color: C.text}}>{it.t}</div>
          </div>
        );
      })}
    </div>
  );
};

/** inline code in prose */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = SER.fn, children}) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, fontWeight: 600}}>{children}</span>;
/** a term in bold with its definition after a colon */
export const D: React.FC<{t: React.ReactNode; c?: string; children?: React.ReactNode}> = ({t, c = C.teal, children}) => <><span style={{color: c, fontWeight: 800}}>{t}</span>{children ? <>: <span style={{color: C.text, fontWeight: 500}}>{children}</span></> : null}</>;
