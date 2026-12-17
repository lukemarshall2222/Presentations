// Model, Test, Prove's own pieces (the goal view, code panel and palette are the Aeneas series' shared files):
//   TERMS, Rail        the term cards and the glossary rail (recurring: S0101 → S0801)
//   Tabs               the four divider tabs model / test / prove / map (S0002, section markers, S0801)
//   Listing            a code card with per-line language (Lean, Rust, comment), highlights and typing
//   Json               a translation.json panel, keys and values in two tones
//   Fx, Illus, Lab, L  effect wrapper, "for example"/"illustration" tag, small labels, inline Lean
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {P, monoStack} from './palette';
import {paintLean, paintRust} from './lean';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x?: number; y?: number; t?: string; o?: number; rel?: boolean}> = ({x = 0, y = 0, t = 'illustration', o = 1, rel}) => (
  <div style={{position: rel ? 'relative' : 'absolute', left: rel ? undefined : x, top: rel ? undefined : y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', display: 'inline-block'}}>{t}</div>
);
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
/** Painted code inline. */
export const L: React.FC<{t: string; c?: string; rust?: boolean}> = ({t, c, rust}) => <span style={{fontFamily: monoStack(MONO), whiteSpace: 'pre'}}>{rust ? paintRust(t) : paintLean(t, c)}</span>;

// ---------------------------------------------------------------- term cards and the glossary rail
/** The video's glossary, in the order the cards dock. The definitions follow today's code (outline Appendix A). */
export const TERMS: {k: string; t: string; d: string; code?: boolean}[] = [
  {k: 'charon', t: 'Charon', d: 'reads the Rust, writes LLBC'},
  {k: 'llbc', t: 'LLBC', d: 'Low-Level Borrow Calculus: a borrow-aware middle form'},
  {k: 'result', t: 'Result', d: 'ok with a value, or fail on panic or overflow', code: true},
  {k: 'spec', t: 'spec', d: '`f x ⦃ r => P r ⦄`: succeeds, and r satisfies P'},
  {k: 'stepthm', t: 'step theorem', d: 'a spec tagged `@[step]`; the step tactic uses it'},
  {k: 'model', t: 'model', d: 'hand-written Lean for a Rust std item'},
  {k: 'pfix', t: 'partial_fixpoint', d: 'recursion that stays unfoldable', code: true},
  {k: 'vtest', t: '#[verify::test]', d: 'a Rust test the Lean build re-checks', code: true},
  {k: 'manifest', t: 'manifest', d: '`translation.json`: what Aeneas produced, from where'},
  {k: 'loop', t: 'loop', d: '`ControlFlow`: `cont x` goes round, `done y` stops'},
  {k: 'types', t: 'Types.lean', d: 'generated: the Rust types', code: true},
  {k: 'funs', t: 'Funs.lean', d: 'generated: the Rust functions', code: true},
  {k: 'ext', t: 'FunsExternal.lean', d: 'hand-written models of external functions', code: true},
  {k: 'props', t: 'Properties/', d: 'proofs: specs, lemmas, theorems', code: true},
  {k: 'specf', t: 'Spec.lean', d: 'pure mathematical specs', code: true},
];
const RX = 1648, RW = 232, RY = 150, RH = 46;
const idx = (k: string) => TERMS.findIndex(t => t.k === k);
/** A definition: text, with `code` segments painted as Lean. */
const defNode = (d: string) => d.split('`').map((seg, i) => (i % 2 ? <span key={i} style={{fontFamily: monoStack(MONO), whiteSpace: 'pre'}}>{paintLean(seg)}</span> : <React.Fragment key={i}>{seg}</React.Fragment>));

/** The glossary rail at the right edge. `before`: how many TERMS are already docked when the scene starts.
    `add`: cards introduced in this scene, each popping out on its cue with its definition, then docking.
    `fan` (0..1) spreads the docked cards across the screen once (S0801). */
export type RailAdd = {k: string; at: K; d?: number; hold?: number; px?: number; py?: number};
export const Rail: React.FC<{before: number; add?: RailAdd[]; o?: number; fan?: number}> = ({before, add = [], o = 1, fan = 0}) => {
  const S = useS();
  // each card holds out with its definition until shortly before the next card pops (20..70 frames)
  const starts = add.map(a => S.at(a.at, a.d ?? 0));
  const holdOf = (a: RailAdd) => {
    if (a.hold !== undefined) return a.hold;
    const t = S.at(a.at, a.d ?? 0);
    const next = starts.filter(x => x > t).sort((u, v) => u - v)[0];
    return next === undefined ? 70 : Math.max(20, Math.min(70, next - t - 14));
  };
  const docked = (i: number) => {
    if (i < before) return 1;
    const a = add.find(x => idx(x.k) === i);
    if (!a || !S.on(a.at, a.d ?? 0)) return -1;
    return S.ease(a.at, 16, (a.d ?? 0) + holdOf(a));
  };
  const shown = TERMS.map((_, i) => docked(i)).filter(v => v >= 0).length;
  if (shown === 0) return null;
  const top = RY - 46;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <div style={{position: 'absolute', left: RX - 14, top: top, width: RW + 28, height: 34, fontFamily: FONT, fontSize: 19, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: rgba(C.dim, 0.85 * (1 - fan))}}>glossary</div>
      <div style={{position: 'absolute', left: RX - 14, top: RY - 8, width: 3, height: Math.max(RH, shown * RH), background: rgba(C.line, 0.9 * (1 - fan)), borderRadius: 2}} />
      {TERMS.map((t, i) => {
        const p = docked(i);
        if (p < 0) return null;
        const a = add.find(x => idx(x.k) === i);
        const pop = a ? S.sp(a.at, a.d ?? 0) : 1;
        // big card: out to the left of the rail with its definition; then it shrinks into its slot
        const big = a ? 1 - p : 0;
        const bx = a?.px ?? RX - 470, by = a?.py ?? RY + i * RH - 18;
        const x = lerp(RX, bx, big), y = lerp(RY + i * RH, by, big);
        const w = lerp(RW, 560, big);
        // fan: the docked cards spread into a wide grid once
        const col = i % 5, row = Math.floor(i / 5);
        const fx = 140 + col * 340, fy = 300 + row * 150;
        const X = lerp(x, fx, fan), Y = lerp(y, fy, fan), W = lerp(w, 320, fan);
        return (
          <div key={t.k} style={{position: 'absolute', left: X, top: Y, width: W, boxSizing: 'border-box', borderRadius: 10, opacity: Math.min(1, pop * 1.4),
            transform: a ? `translateX(${(1 - pop) * 40}px)` : undefined,
            background: big > 0.05 || fan > 0.05 ? `linear-gradient(180deg, ${C.panel2}, ${C.panel})` : rgba(C.panel, 0.92), border: `2px solid ${rgba(C.gold, 0.35 + 0.4 * Math.max(big, fan))}`,
            padding: `${lerp(4, 12, Math.max(big, fan))}px ${lerp(10, 18, Math.max(big, fan))}px`, boxShadow: big > 0.05 ? '0 16px 40px rgba(0,0,0,0.5)' : undefined}}>
            <div style={{fontFamily: t.code ? monoStack(MONO) : FONT, fontSize: lerp(20, 30, Math.max(big, fan)), fontWeight: 800, color: C.gold, whiteSpace: 'nowrap', lineHeight: 1.25}}>{t.t}</div>
            {Math.max(big, fan) > 0.02 ? <div style={{fontFamily: FONT, fontSize: lerp(12, 22, Math.max(big, fan)), fontWeight: 500, color: C.text, opacity: Math.max(big, fan), lineHeight: 1.3, marginTop: 4}}>{defNode(t.d)}</div> : null}
          </div>
        );
      })}
    </div>
  );
};
export const railCount = (k: string) => idx(k) + 1;

// ---------------------------------------------------------------- the divider tabs
export const TABS = ['model', 'test', 'prove', 'map'];
/** Small divider tabs, top right, as section markers. lit: which tab is lit (0..3), or -1. */
export const Tabs: React.FC<{lit?: number; at?: K; o?: number; x?: number; y?: number}> = ({lit = -1, at = 0, o = 1, x = 1060, y = 44}) => {
  const S = useS();
  const a = S.ease(at, 14);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 6, opacity: a * o}}>
      {TABS.map((t, i) => {
        const on = i === lit;
        const w = i === 3 ? 96 : 122;
        return (
          <div key={t} style={{width: w, height: 40, boxSizing: 'border-box', borderRadius: '12px 12px 0 0', border: `2px solid ${on ? C.gold : rgba(C.line, 0.9)}`, borderBottom: 'none', background: on ? rgba(C.gold, 0.18) : rgba(C.panel, 0.9),
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: i === 3 ? 19 : 22, fontWeight: 800, color: on ? C.gold : C.dim, letterSpacing: 1.2, textTransform: 'uppercase', transform: on ? 'translateY(-4px)' : undefined}}>{t}</div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- code listing with per-line language
export type Hl = {at: K; a: number; b: number; c?: string; until?: K};
type LineLang = 'lean' | 'rust' | 'comment';
export const lineH = (s: number) => s * 1.4;
/** A code card. lines are 1-based in hl. lang(i) picks each line's painter (0-based). show(i) gives a line's
    opacity (typing in); chars(i) cuts a line to that many characters (typing); over(i) draws a node over a line. */
export const Listing: React.FC<{x: number; y: number; w: number; code: string; s?: number; title?: string; edge?: string; lang?: LineLang | ((i: number) => LineLang);
  hl?: Hl[]; o?: number; show?: (i: number) => number; chars?: (i: number) => number; over?: (i: number) => React.ReactNode; style?: React.CSSProperties; noPad?: boolean}> =
  ({x, y, w, code, s = 26, title, edge, lang = 'lean', hl = [], o = 1, show, chars, over, style, noPad}) => {
    const S = useS();
    const lines = code.split('\n');
    let cur: Hl | null = null;
    hl.forEach(h => { if (S.on(h.at) && !(h.until !== undefined && S.on(h.until))) cur = h; });
    const ch = cur as Hl | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    const lg = (i: number) => (typeof lang === 'function' ? lang(i) : lang);
    const ec = edge ?? (lg(0) === 'rust' ? P.rust : C.slate);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(ec, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: FONT, fontSize: s * 0.78, fontWeight: 700, color: C.dim, padding: `${s * 0.3}px ${s * 0.8}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9), display: 'flex', gap: 12, alignItems: 'center'}}>
          <span style={{width: s * 0.34, height: s * 0.34, borderRadius: 99, background: ec, display: 'inline-block'}} />{title}</div> : null}
        <div style={{padding: noPad ? 0 : `${s * 0.4}px 0`}}>
          {lines.map((ln, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const op = (ch ? (inHL ? 1 : 1 - 0.5 * p) : 1) * (show ? show(i) : 1);
            const hc = (ch && ch.c) || C.gold;
            const n = chars ? chars(i) : ln.length;
            const t = ln.slice(0, Math.max(0, Math.round(n)));
            const L2 = lg(i);
            return (
              <div key={i} style={{position: 'relative', fontFamily: monoStack(MONO), fontSize: s, lineHeight: `${lineH(s)}px`, height: lineH(s), whiteSpace: 'pre', opacity: op, padding: `0 ${s * 0.8}px`, borderLeft: `5px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {L2 === 'comment' ? <span style={{color: P.comment, fontWeight: 500}}>{t || ' '}</span> : L2 === 'rust' ? paintRust(t || ' ') : paintLean(t || ' ')}
                {over ? over(i) : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
/** y of the top of 0-based line i inside a Listing (with title) placed at y0. */
export const listingLineY = (y0: number, s: number, i: number, title = true) => y0 + (title ? s * 0.78 * 1.25 + s * 0.6 + 1 : 0) + s * 0.4 + lineH(s) * i;
export const colX = (x0: number, s: number, col: number) => x0 + 2 + 5 + s * 0.8 + col * s * 0.6;

// ---------------------------------------------------------------- translation.json
export type JRow = {t: string; at?: K; d?: number; ind?: number; hl?: K; c?: string};
const paintJson = (t: string) => {
  const out: React.ReactNode[] = []; let k = 0;
  const re = /("[^"]*")(\s*:)?|(\b\d+\b|true|false|null)|([{}\[\],])|([^"{}\[\],\d]+)/g; let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    if (m[1]) out.push(<span key={k++} style={{color: m[2] ? C.blue : C.green, fontWeight: 700}}>{m[1]}</span>, m[2] ? <span key={k++} style={{color: C.dim}}>{m[2]}</span> : null);
    else if (m[3]) out.push(<span key={k++} style={{color: C.amber, fontWeight: 700}}>{m[3]}</span>);
    else if (m[4]) out.push(<span key={k++} style={{color: C.dim}}>{m[4]}</span>);
    else out.push(<span key={k++} style={{color: C.slate}}>{m[5]}</span>);
  }
  return out;
};
export const Json: React.FC<{x: number; y: number; w: number; rows: JRow[]; s?: number; title?: string; o?: number; edge?: string}> = ({x, y, w, rows, s = 24, title = 'translation.json', o = 1, edge = C.blue}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(edge, 0.5)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: s * 0.8, fontWeight: 700, color: edge, padding: `${s * 0.3}px ${s * 0.8}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(edge, 0.07)}}>{title}</div>
      <div style={{padding: `${s * 0.4}px 0`}}>
        {rows.map((r, i) => {
          if (r.at !== undefined && !S.on(r.at, r.d ?? 0)) return null;
          const a = r.at === undefined ? 1 : S.ease(r.at, 12, r.d ?? 0);
          const lit = r.hl !== undefined && S.on(r.hl) ? S.lin(r.hl, 8) : 0;
          return (
            <div key={i} style={{fontFamily: monoStack(MONO), fontSize: s, lineHeight: `${s * 1.42}px`, whiteSpace: 'pre', padding: `0 ${s * 0.8}px`, paddingLeft: s * 0.8 + (r.ind ?? 0) * s * 1.2, opacity: a, transform: `translateX(${(1 - a) * 18}px)`, background: rgba(r.c ?? C.gold, 0.13 * lit), borderLeft: `5px solid ${rgba(r.c ?? C.gold, lit)}`}}>
              {paintJson(r.t)}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export {interpolate, CL};
