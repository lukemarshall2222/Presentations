// Pause and Backtrack's recurring elements (outline header R1–R8) and shared helpers.
//   R1 QCard     the question card: deals in, tag "Problem k of 4", text prints as it is read
//   R2 Ring      (kit.tsx) the 4 s countdown ring, top right
//   R3 QStrip    the question shrunk to a strip along the top of a work frame
//   R4 Answer    the green answer box, landing with a spring; Wrong: the red ✗ with its one-line reason
//   R5 Banner    the "in plain words" banner sliding up under the work
//   R6 Toolkit   a card whose rows print one per phrase
//   R8 Pane      an SWI-style run pane; Listing: a Prolog code card
import React from 'react';
import {Easing} from 'remotion';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
type SS = ReturnType<typeof useS>;
/** progress 0..1 from a cue, 0 before it */
export const ez = (S: SS, k: K, dur = 20, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
export const lin = (S: SS, k: K, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
/** 0 before k, 1 from k, back to 0 after j */
export const win = (S: SS, k: K, j: K, fade = 10, dk = 0, dj = 0) => lin(S, k, fade, dk) * (1 - lin(S, j, fade, dj));
/** frames since a cue (negative before it) */
export const since = (S: SS, k: K, d = 0) => S.f - S.at(k, d);

export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.text, s = 30, w, center, right, o = 1, mono, wt = 600, style, children}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: center && w === undefined ? x - 400 : right && w === undefined ? x - 800 : x, top: y, width: w ?? (center ? 800 : right ? 800 : undefined), textAlign: center ? 'center' : right ? 'right' : undefined,
    fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
export const SvgBox: React.FC<{x?: number; y?: number; w?: number; h?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w = 1920, h = 1080, children, style}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', left: x, top: y, overflow: 'visible', ...style}}>{children}</svg>
);

// ================================================================ code colouring (Prolog)
/** Colours one line of Prolog: variables pollen, functors sky, numbers maple, comments grey italic, :- and ?- heather. */
export const paint = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const re = /(%.*$|\d+|[A-Z_]\w*|[a-z]\w*|:-|\?-|\\=|\s+|.)/g;
  let m: RegExpExecArray | null; let k = 0;
  const push = (t: string, c?: string, w?: number, it?: boolean) => out.push(<span key={k++} style={{color: c, fontWeight: w, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  while ((m = re.exec(ln))) {
    const t = m[0];
    if (t.startsWith('%')) push(t, C.dim, 500, true);
    else if (/^\d/.test(t)) push(t, C.amber);
    else if (/^[A-Z_]/.test(t)) push(t, C.gold);
    else if (/^[a-z]/.test(t) && ln[re.lastIndex] === '(') push(t, C.blue, 700);
    else if (t === ':-' || t === '?-') push(t, C.violet);
    else push(t);
  }
  return out;
};

// ================================================================ R1: the question card
export type Run = string | {t: string; b?: boolean; mono?: boolean; c?: string; u?: K};
export type Para = {at?: K; d?: number; runs?: Run[]; pre?: string; notes?: string[]; brace?: {at: K; a: number; b: number; label?: string}; s?: number; c?: string; gap?: number; inst?: boolean};
const runText = (r: Run) => (typeof r === 'string' ? r : r.t);
/** Prints runs up to n characters. A run with u underlines from that cue. */
const Printed: React.FC<{runs: Run[]; n: number; s: number; c: string}> = ({runs, n, s, c}) => {
  const S = useS();
  let left = n;
  return (
    <>
      {runs.map((r, i) => {
        const t = runText(r);
        const shown = t.slice(0, Math.max(0, left));
        const rest = t.slice(shown.length);
        left -= t.length;
        const o = typeof r === 'string' ? {} as any : r;
        const up = o.u !== undefined ? ez(S, o.u, 14) : 0;
        const st: React.CSSProperties = {fontFamily: o.mono ? MONO : FONT, fontWeight: o.b ? 800 : 500, color: o.c ?? c, fontSize: o.mono ? s * 0.92 : s, whiteSpace: o.mono ? 'nowrap' : undefined,
          backgroundImage: up > 0 ? `linear-gradient(${C.amber}, ${C.amber})` : undefined, backgroundSize: `${up * 100}% 4px`, backgroundPosition: '0 100%', backgroundRepeat: 'no-repeat', paddingBottom: up > 0 ? 2 : undefined};
        return <React.Fragment key={i}><span style={st}>{shown}</span><span style={{...st, opacity: 0, backgroundImage: undefined}}>{rest}</span></React.Fragment>;
      })}
    </>
  );
};
export const CARD = {x: 100, y: 130, w: 1560, h: 870};
/** A column of card paragraphs; each prints from its cue as it is read. A pre paragraph is code (Prolog-coloured),
    with optional grey notes to the right of its lines and an optional brace over a range of lines. */
export const Paras: React.FC<{paras: Para[]; x?: number; y?: number; w?: number; s?: number; cps?: number}> = ({paras, x = 0, y = 0, w, s = 34, cps = 45}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      {paras.map((pa, i) => {
        const at = pa.at ?? 8;
        const total = pa.pre !== undefined ? pa.pre.length : pa.runs!.map(runText).join('').length;
        const n = S.on(at, pa.d ?? 0) ? (pa.inst ? 1e6 : Math.floor((S.f - S.at(at, pa.d ?? 0)) * (pa.pre !== undefined ? cps * 2.5 : cps) / 30)) : 0;
        const sz = pa.s ?? s;
        if (pa.pre !== undefined) {
          const shown = pa.pre.slice(0, Math.min(total, n));
          const lines = pa.pre.split('\n'); let left = shown.length;
          const lh = sz * 0.86 * 1.42;
          const br = pa.brace ? ez(S, pa.brace.at, 16) : 0;
          return (
            <div key={i} style={{position: 'relative', visibility: n > 0 ? 'visible' : 'hidden', marginBottom: pa.gap ?? 18, padding: '10px 22px', borderRadius: 14, background: rgba('#000000', 0.28), border: `1.5px solid ${rgba(C.line, 0.8)}`, display: 'inline-block', boxSizing: 'border-box'}}>
              {lines.map((ln, j) => {
                const vis = ln.slice(0, Math.max(0, left)); left -= ln.length + 1;
                const note = pa.notes?.[j];
                return <div key={j} style={{fontFamily: MONO, fontSize: sz * 0.86, lineHeight: 1.42, whiteSpace: 'pre', color: C.text}}>{paint(vis || ' ')}<span style={{opacity: 0}}>{ln.slice(vis.length)}</span>
                  {note && vis.length === ln.length ? <span style={{fontFamily: FONT, fontSize: sz * 0.66, fontWeight: 600, color: C.dim, marginLeft: 28, fontStyle: 'italic'}}>{note}</span> : null}</div>;
              })}
              {br > 0 && pa.brace ? (
                <svg style={{position: 'absolute', left: '100%', top: 10 + (pa.brace.a - 1) * lh, overflow: 'visible'}} width={60} height={(pa.brace.b - pa.brace.a + 1) * lh}>
                  <path d={`M6,4 Q22,4 22,${20} L22,${(pa.brace.b - pa.brace.a + 1) * lh / 2 - 12} Q22,${(pa.brace.b - pa.brace.a + 1) * lh / 2} 36,${(pa.brace.b - pa.brace.a + 1) * lh / 2} Q22,${(pa.brace.b - pa.brace.a + 1) * lh / 2} 22,${(pa.brace.b - pa.brace.a + 1) * lh / 2 + 12} L22,${(pa.brace.b - pa.brace.a + 1) * lh - 20} Q22,${(pa.brace.b - pa.brace.a + 1) * lh - 4} 6,${(pa.brace.b - pa.brace.a + 1) * lh - 4}`} fill="none" stroke={C.amber} strokeWidth={4} strokeLinecap="round" opacity={br} />
                  <text x={46} y={(pa.brace.b - pa.brace.a + 1) * lh / 2 + 10} fill={C.amber} fontFamily={FONT} fontWeight={800} fontSize={sz * 0.8} opacity={br}>{pa.brace.label}</text>
                </svg>
              ) : null}
            </div>
          );
        }
        return <div key={i} style={{fontFamily: FONT, fontSize: sz, lineHeight: 1.36, color: pa.c ?? C.text, marginBottom: pa.gap ?? 16}}><Printed runs={pa.runs!} n={Math.min(total, n)} s={sz} c={pa.c ?? C.text} /></div>;
      })}
    </div>
  );
};
export const QCard: React.FC<{k: number; x?: number; y?: number; w?: number; h?: number; paras: Para[]; tx?: number; ty?: number; tw?: number; s?: number; cps?: number; children?: React.ReactNode}> =
  ({k, x = CARD.x, y = CARD.y, w = CARD.w, h = CARD.h, paras, tx = 56, ty = 100, tw, s = 34, cps = 45, children}) => {
    const S = useS();
    const p = S.sp(0, 0, {damping: 14, stiffness: 120, mass: 0.8});
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `translateY(${(1 - p) * -90}px) rotate(${(1 - p) * -3}deg)`, opacity: clamp01(p * 1.8), transformOrigin: '30% 0%'}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.slate, 0.35)}`, borderTop: `7px solid ${C.amber}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 56, top: 34, fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.amber, whiteSpace: 'nowrap'}}>Problem {k} of 4</div>
        <Paras paras={paras} x={tx} y={ty} w={tw ?? w - 2 * tx} s={s} cps={cps} />
        {children}
      </div>
    );
  };

// ================================================================ R3: the question strip
export const STRIP = {x: 100, y: 116, w: 1720, h: 60};
export const QStrip: React.FC<{k: number; text: React.ReactNode; shrink?: boolean; from?: {x: number; y: number; w: number; h: number}}> = ({k, text, shrink, from = CARD}) => {
  const S = useS();
  const p = shrink ? interpolate(S.f, [2, 24], [0, 1], {...CL, easing: Easing.bezier(0.3, 0.6, 0.2, 1)}) : 1;
  const x = lerp(from.x, STRIP.x, p), y = lerp(from.y, STRIP.y, p), w = lerp(from.w, STRIP.w, p), h = lerp(from.h, STRIP.h, p);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: lerp(26, 14, p), background: rgba(C.panel2, lerp(1, 0.92, p)),
      border: `2px solid ${rgba(C.slate, 0.3)}`, borderLeft: `${lerp(2, 8, p)}px solid ${C.amber}`, borderTop: `${lerp(7, 2, p)}px solid ${p < 0.5 ? C.amber : rgba(C.slate, 0.3)}`,
      display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', overflow: 'hidden', opacity: p < 1 ? 0.6 + 0.4 * p : 1}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.amber, whiteSpace: 'nowrap', opacity: p}}>{`Problem ${k} of 4`}</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', opacity: p}}>{text}</div>
    </div>
  );
};

// ================================================================ R4: the answer box, and the red ✗
export const Answer: React.FC<{x: number; y: number; w?: number; at: K; d?: number; s?: number; k?: string; mono?: boolean; children?: React.ReactNode}> = ({x, y, w, at, d = 0, s = 32, k = 'Answer', mono, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const sp = S.sp(at, d, {damping: 10, stiffness: 170, mass: 0.8});
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translateY(${(1 - sp) * -60}px) scale(${0.9 + 0.1 * sp})`, transformOrigin: '50% 0%', opacity: clamp01(sp * 2), boxSizing: 'border-box', borderRadius: 18, padding: '12px 24px 14px',
      background: rgba(C.green, 0.13), border: `3px solid ${C.green}`, boxShadow: `0 16px 40px rgba(0,0,0,0.45), 0 0 0 ${6 * (1 - S.lin(at, 18, d + 6))}px ${rgba(C.green, 0.25)}`}}>
      <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.green, marginBottom: 2}}>{k}</div>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: mono ? 600 : 700, color: C.text, lineHeight: 1.3, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>
    </div>
  );
};
export const Wrong: React.FC<{x: number; y: number; at: K; d?: number; s?: number; reason?: React.ReactNode; size?: number}> = ({x, y, at, d = 0, s = 26, reason, size = 60}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const sp = S.sp(at, d, {damping: 10, stiffness: 200});
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{fontFamily: FONT, fontSize: size, fontWeight: 900, color: C.red, lineHeight: 1, transform: `scale(${0.4 + 0.6 * sp}) rotate(${(1 - sp) * -30}deg)`, opacity: clamp01(sp * 2)}}>✗</div>
      {reason ? <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.red, opacity: S.lin(at, 10, d + 6), whiteSpace: 'nowrap'}}>{reason}</div> : null}
    </div>
  );
};

// ================================================================ R5: in plain words
export const Banner: React.FC<{at: K; d?: number; s?: number; y?: number; children?: React.ReactNode}> = ({at, d = 0, s = 31, y = 930, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 20, d);
  return (
    <div style={{position: 'absolute', left: 100, top: y, width: 1720, height: 76, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - p) * 84}px)`, boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(90deg, ${rgba(C.green, 0.22)}, ${rgba(C.panel, 0.96)} 70%)`, borderLeft: `8px solid ${C.green}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px'}}>
        <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.green, whiteSpace: 'nowrap'}}>In plain words</div>
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{children}</div>
      </div>
    </div>
  );
};

// ================================================================ R6: Toolkit card
export type TRow = {at: K; d?: number; k: React.ReactNode; t: React.ReactNode};
/** Rows print one per phrase (a short wipe on each row). The scene draws the card's own device beside it. */
export const Toolkit: React.FC<{label: string; title: string; rows: TRow[]; x?: number; y?: number; w?: number; s?: number; children?: React.ReactNode}> = ({label, title, rows, x = 100, y = 140, w = 940, s = 30, children}) => {
  const S = useS();
  const sp = S.sp(0);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: clamp01(sp * 1.6), transform: `translateX(${(1 - sp) * -50}px)`}}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 24, padding: '24px 34px 30px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.teal, 0.4)}`, borderLeft: `10px solid ${C.teal}`, boxShadow: '0 24px 60px rgba(0,0,0,0.45)'}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 6}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.teal, whiteSpace: 'nowrap'}}>{label}</div>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>{title}</div>
        </div>
        {rows.map((r, i) => {
          const on = S.on(r.at, r.d || 0);
          const p = on ? ez(S, r.at, 16, r.d || 0) : 0;
          return (
            <div key={i} style={{display: 'flex', gap: 18, alignItems: 'baseline', marginTop: 16, opacity: on ? 0.25 + 0.75 * p : 0, transform: `translateX(${(1 - p) * 26}px)`}}>
              <div style={{flex: '0 0 auto', width: 10, height: 10, borderRadius: 5, background: C.teal, transform: 'translateY(-6px)'}} />
              <div style={{flex: 1, minWidth: 0, fontFamily: FONT, fontSize: s, lineHeight: 1.3, color: C.text, clipPath: `inset(-10px ${(1 - p) * 100}% -10px -10px)`}}>
                <span style={{fontWeight: 800, color: C.teal}}>{r.k} </span>{r.t}
              </div>
            </div>
          );
        })}
        {children}
      </div>
    </div>
  );
};

// ================================================================ code card
/** Number of characters of a string shown when a typewriter runs from frame f0 to f1. */
export const typedN = (S: SS, len: number, f0: number, f1: number) => Math.round(len * clamp01((S.f - f0) / Math.max(1, f1 - f0)));
export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** A Prolog code card. type: lines type in from a cue (each [cue, first line, last line]); hl lights lines a..b from a cue. */
export const Listing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; code: string; type?: [K, number, number, number?][]; hl?: LHL[]; o?: number; color?: string; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 26, title, code, type = [], hl = [], o = 1, color = C.slate, style}) => {
    const S = useS();
    const lines = code.split('\n');
    let cur: LHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as LHL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    const frac = (i: number) => {
      const t = type.find(([, a, b]) => i + 1 >= a && i + 1 <= b);
      if (!t) return 1;
      const [k, a, , per = 14] = t;
      const f0 = S.at(k) + (i + 1 - a) * per;
      return clamp01((S.f - f0) / Math.max(6, Math.min(26, lines[i].length * 0.45)));
    };
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: '#0a100c', border: `2px solid ${rgba(color, 0.4)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: FONT, fontSize: s * 0.72, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim, padding: `${s * 0.3}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9), lineHeight: 1.25}}>{title}</div> : null}
        <div style={{padding: `${s * 0.5}px 0`}}>
          {lines.map((ln, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.gold;
            const fr = frac(i);
            const t = fr >= 1 ? ln : ln.slice(0, Math.round(ln.length * fr));
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: C.text, opacity: fr > 0 ? (ch ? (inHL ? 1 : 1 - 0.55 * p) : 1) : 0, padding: `0 ${s * 0.8}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {paint(t || ' ')}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

// ================================================================ R8: run pane
export type PaneLine = {t: string; kind?: 'q' | 'a' | 'end' | 'cursor' | 'note'; at?: K; d?: number; c?: string; strike?: K; mark?: React.ReactNode; tail?: {t: string; at?: K; d: number; col?: number}[]};
/** An SWI-style interaction pane. Query lines ('?- …') type in from their cue; answers print whole; a cursor line
    blinks (the search is still running); a line without a cue is there from the start. */
export const Pane: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; lines: PaneLine[]; o?: number; color?: string}> =
  ({x, y, w, h, s = 26, title = 'run', lines, o = 1, color = C.teal}) => {
    const S = useS();
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: '#070c09', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
        <div style={{fontFamily: FONT, fontSize: s * 0.72, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim, padding: `${s * 0.3}px ${s * 0.8}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9), lineHeight: 1.25}}>{title}</div>
        <div style={{padding: `${s * 0.45}px 0`}}>
          {lines.map((l, i) => {
            const kind = l.kind ?? (l.t.startsWith('?-') ? 'q' : 'a');
            const f0 = l.at === undefined ? -1 : S.at(l.at, l.d || 0);
            if (S.f < f0) return null;
            const n = kind === 'q' && l.at !== undefined ? typedN(S, l.t.length, f0, f0 + Math.min(26, 6 + l.t.length * 0.5)) : l.t.length;
            const t = l.t.slice(0, n);
            const blink = kind === 'cursor' ? (Math.floor(S.f / 15) % 2 === 0 ? 1 : 0.15) : 1;
            const st = l.strike !== undefined ? lin(S, l.strike, 10) : 0;
            const col = l.c ?? (kind === 'q' ? C.text : kind === 'end' ? C.slate : kind === 'note' ? C.dim : C.teal);
            return (
              <div key={i} style={{position: 'relative', fontFamily: kind === 'note' ? FONT : MONO, fontSize: kind === 'note' ? s * 0.85 : s, lineHeight: 1.42, whiteSpace: 'pre', padding: `0 ${s * 0.8}px`, color: col, fontWeight: kind === 'a' ? 600 : undefined, fontStyle: kind === 'note' ? 'italic' : undefined, opacity: 1 - 0.55 * st}}>
                {kind === 'q' ? [<span key="p" style={{color: C.dim}}>{t.slice(0, 3)}</span>, ...paint(t.slice(3))] : kind === 'cursor' ? <span style={{opacity: blink, color: C.text}}>{t || '█'}</span> : t}
                {l.tail ? l.tail.map((tl, j) => S.on(tl.at ?? l.at ?? 0, tl.d) ? <span key={j} style={{position: 'absolute', left: s * 0.8 + (tl.col ?? 0) * s * 0.6, color: /^(false|true)\.$/.test(tl.t) ? C.slate : C.teal, fontWeight: 600}}>{tl.t}</span> : null) : null}
                {l.mark ? <span style={{fontFamily: FONT, fontSize: s * 0.8, marginLeft: 16, color: C.dim, fontStyle: 'normal'}}>{l.mark}</span> : null}
                {st > 0 ? <div style={{position: 'absolute', left: s * 0.8 - 4, top: '52%', height: 3, width: st * (t.length * 0.6 * s + 8), background: C.red}} /> : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
