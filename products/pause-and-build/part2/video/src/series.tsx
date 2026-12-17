// The Pause and Build series kit: the recurring elements R1–R6 of the outline (question card, countdown ring,
// question strip, answer box and ✗, takeaway banner, Toolkit card), plus code listings and panes.
// Series accent: copper (ACCENT) on card edges and tags, in all three parts. Part 2's inks are in INK.
//
//   QCard    R1  the question card: deals in, prints its text as it is read, then everything stops
//   QScene   R1 + R2: a whole question slide (card + countdown ring at the top right)
//   QStrip   R3  the question shrunk to a strip along the top of a work frame
//   Answer   R4  the green answer box, landing with a spring;  Wrong: a red ✗ with its one-line reason
//   Takeaway R5  the banner that slides up under the work
//   Toolkit  R6  a Toolkit card whose rows print one per phrase (the scene draws its device beside it)
//   INK      R8  Part 2's inks: integer data teal, string data amber, untyped (void *) grey, functions violet, rejected red
//   Listing, Pane, paintCode, codeX/codeY   code cards and interaction panes in ML, Prolog, C or Pascal
//   Cell, FrameCard, Rows, Fx, Illus, Lab, Mono, Strike
import React from 'react';
import {HtmlInCanvas, interpolate, Easing} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, Arrow, Ring, CL} from './kit';

type K = string | number;
type SS = ReturnType<typeof useS>;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ez = (S: SS, k: K, dur = 18, d = 0) => { const f0 = S.at(k, d); return interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: Easing.bezier(0.2, 0.7, 0.2, 1)}); };

// ================================================================ layout constants
export const L = {
  left: 100, right: 1820, width: 1720,
  stripY: 112, stripH: 66,          // R3
  workTop: 210,                     // first line of work under the strip
  bannerY: 948,                     // R5
  ring: {x: 1736, y: 236},          // R2 on question slides
};

// ================================================================ series accent and R8 inks (Part 2)
export const ACCENT = '#d08a4e';
export const INK = {int: C.teal, str: C.amber, untyped: C.slate, fn: C.violet, bad: C.red};
/** A control link (solid) or an access link (dashed) between two points. */
export const Link: React.FC<{kind: 'control' | 'access'; x1: number; y1: number; x2: number; y2: number; at?: K; d?: number; bend?: number; w?: number; color?: string; out?: K}> =
  ({kind, color, w = 5, ...p}) => <Arrow {...p} w={w} dash={kind === 'access'} color={color || (kind === 'control' ? C.amber : C.teal)} />;

// ================================================================ text helpers
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; weight?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.dim, s = 24, w, center, o = 1, weight = 700, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: weight, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
  );
export const Mono: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; weight?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 34, o = 1, weight = 700, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: weight, color: c, whiteSpace: 'pre', opacity: o, ...style}}>{children}</div>
  );
/** A tag marking an invented picture. */
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 9px', whiteSpace: 'nowrap'}}>{t}</div>
);
/** A line struck through a box of given size, drawn left to right with p. */
export const Strike: React.FC<{x: number; y: number; w: number; h: number; p: number; c?: string}> = ({x, y, w, h, p, c = C.red}) => p <= 0 ? null : (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={w} height={h}>
    <line x1={0} y1={h * 0.85} x2={w * p} y2={h * 0.85 - (h * 0.7) * p} stroke={c} strokeWidth={6} strokeLinecap="round" />
  </svg>
);
/** Number of characters of a string shown when a typewriter runs from frame f0 to f1. */
export const typedN = (S: SS, len: number, f0: number, f1: number) => Math.round(len * clamp01((S.f - f0) / Math.max(1, f1 - f0)));

// ================================================================ effects
/** Wraps HTML in an HtmlInCanvas so a @remotion/effects effect can act on it. Keep it inside the 1920×1080 frame
    and out from under CSS masks (it fails there). */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; active?: boolean; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, active = true, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  // an inactive (or fully transparent) effect is skipped: the children render as plain DOM
  if (!active) return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}><div style={{position: 'relative', width: w, height: h}}>{children}</div></div>;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};

// ================================================================ code
export type Lang = 'ml' | 'pascal' | 'c' | 'prolog' | 'plain';
const KW: Record<Lang, RegExp> = {
  ml: /^(val|fun|fn|let|in|end|datatype|type|of|if|then|else|case|ref|and|andalso|orelse|nil|raise|exception|handle|op|rec|structure|signature|struct|sig|functor)$/,
  pascal: /^(var|procedure|function|begin|end|integer|real|array|of|if|then|else|while|do|for|to|new|dispose|record|type|nil)$/,
  c: /^(int|float|double|char|void|return|struct|union|typedef|if|else|while|for|sizeof|const|unsigned|long)$/,
  prolog: /^$/, plain: /^$/,
};
/** Colours one line of code: keywords violet, numbers amber, strings green, comments dim, type variables gold,
    Prolog variables gold and functors blue. */
export const paintCode = (ln: string, lang: Lang): React.ReactNode[] => {
  if (lang === 'plain') return [ln];
  const out: React.ReactNode[] = [];
  const re = lang === 'ml'
    ? /(\(\*.*?\*\)|"[^"]*"|'[a-z]\w*|~?\d+(?:\.\d+)?|[A-Za-z_][\w']*|=>|->|:=|::|\s+|.)/g
    : lang === 'prolog'
      ? /(%.*$|"[^"]*"|\d+|[A-Z_]\w*|[a-z]\w*|:-|\?-|\\=|\s+|.)/g
      : /(\/\/.*$|\/\*.*?\*\/|\{.*?\}(?=\s*$)|"[^"]*"|\d+(?:\.\d+)?|[A-Za-z_]\w*|:=|->|\s+|.)/g;
  let m: RegExpExecArray | null; let k = 0;
  const push = (t: string, c?: string, w?: number, it?: boolean) => out.push(<span key={k++} style={{color: c, fontWeight: w, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  while ((m = re.exec(ln))) {
    const t = m[0];
    if (/^(\(\*|%|\/\/|\/\*)/.test(t)) push(t, C.dim, 500, true);
    else if (/^"/.test(t)) push(t, C.green);
    else if (/^~?\d/.test(t)) push(t, C.amber);
    else if (lang === 'ml' && /^'[a-z]/.test(t)) push(t, C.gold, 700);
    else if (lang === 'prolog' && /^[A-Z_]/.test(t)) push(t, C.gold);
    else if (lang === 'prolog' && /^[a-z]/.test(t) && ln[re.lastIndex] === '(') push(t, C.blue, 700);
    else if (KW[lang].test(t)) push(t, C.violet, 700);
    else if (/^(=>|->|:=|:-|\?-)$/.test(t)) push(t, C.violet);
    else push(t);
  }
  return out;
};
/** Geometry of a Listing or Pane: line i (1-based) middle y, and the x of column c (0-based). */
export const codeY = (y: number, s: number, i: number, title = false) => y + (title ? s * 0.8 * 1.25 + s * 0.72 + 2 : 0) + s * 0.55 + 2 + (i - 0.5) * s * 1.42;
export const codeX = (x: number, s: number, c: number) => x + 2 + s * 0.9 + c * s * 0.6;
export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** A code card. show(i) (0-based line) gives the fraction of that line typed (0..1); hl lights lines a..b from a cue. */
export const Listing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; code: string; lang?: Lang; hl?: LHL[]; o?: number; color?: string; show?: (i: number) => number; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 28, title, code, lang = 'plain', hl = [], o = 1, color = C.slate, show, style}) => {
    const S = useS();
    const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    let cur: LHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as LHL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: FONT, fontSize: s * 0.72, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim, padding: `${s * 0.3}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9), lineHeight: 1.25}}>{title}</div> : null}
        <div style={{padding: `${s * 0.55}px 0`}}>
          {lines.map((ln, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.gold;
            const frac = show ? clamp01(show(i)) : 1;
            const t = frac >= 1 ? ln : ln.slice(0, Math.round(ln.length * frac));
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: C.text, opacity: frac > 0 ? (ch ? (inHL ? 1 : 1 - 0.55 * p) : 1) : 0, padding: `0 ${s * 0.9}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, marginLeft: -4, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {paintCode(t || ' ', lang)}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
export type PaneLine = {t: string; reply?: boolean; at?: K; d?: number; dur?: number; o?: number; c?: string};
/** An interaction pane: '- ' ML prompts, '?- ' Prolog queries, '$ ' shell lines. Each line types in from its cue;
    replies print whole, teal. A line without a cue is there from the start. */
export const Pane: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; lang?: Lang; lines: PaneLine[]; term?: boolean; color?: string; o?: number}> =
  ({x, y, w, h, s = 30, title, lang = 'ml', lines, term, color = C.teal, o = 1}) => {
    const S = useS();
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: term ? '#060a14' : '#0b1226', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
        {title ? <div style={{fontFamily: FONT, fontSize: s * 0.72, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim, padding: `${s * 0.3}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9), lineHeight: 1.25}}>{title}</div> : null}
        <div style={{padding: `${s * 0.55}px 0`}}>
          {lines.map((l, i) => {
            const f0 = l.at === undefined ? -1 : S.at(l.at, l.d || 0);
            if (S.f < f0) return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42}}>{' '}</div>;
            const n = l.reply || l.at === undefined ? l.t.length : typedN(S, l.t.length, f0, f0 + (l.dur ?? Math.min(28, 6 + l.t.length * 0.9)));
            const t = l.t.slice(0, n);
            const pm = /^(- |\?- |\$ )/.exec(t);
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', padding: `0 ${s * 0.9}px`, opacity: l.o ?? 1, color: l.reply ? (l.c || C.teal) : (term ? '#cfe8d6' : C.text), fontWeight: l.reply ? 600 : undefined}}>
                {l.reply || term ? t : pm ? [<span key="p" style={{color: C.dim}}>{pm[0]}</span>, ...paintCode(t.slice(pm[0].length), lang)] : paintCode(t, lang)}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

// ================================================================ R1, R2: the question
export type Seg = string | {t: string; c?: string; at?: K; mono?: boolean; b?: boolean; u?: boolean; after?: React.ReactNode};
const segLen = (s: Seg) => typeof s === 'string' ? s.length : s.t.length;
/** Renders segments, revealing the first n characters; a segment with c and at takes its colour from its cue. */
export const SegText: React.FC<{segs: Seg[]; n?: number}> = ({segs, n = 1e9}) => {
  const S = useS();
  let left = n;
  return <>{segs.map((sg, i) => {
    const o = typeof sg === 'string' ? {t: sg} : sg;
    const t = o.t.slice(0, Math.max(0, left)); left -= o.t.length;
    if (!t) return null;
    const lit = o.c ? (o.at === undefined ? 1 : S.lin(o.at, 10)) : 0;
    const full = t.length === o.t.length;
    // `after` (a small inline glyph) always takes its space, and shows once the segment is typed and its cue is reached
    const aft = o.after ? <span style={{display: 'inline-block', opacity: full && (o.at === undefined || S.on(o.at)) ? (o.at === undefined ? 1 : S.lin(o.at, 10)) : 0}}>{o.after}</span> : null;
    return <span key={i}><span style={{fontFamily: o.mono ? MONO : undefined, fontSize: o.mono ? '0.9em' : undefined, fontWeight: lit > 0 || o.b ? 800 : undefined, color: o.c && lit > 0 ? o.c : undefined, opacity: o.c && lit > 0 ? 0.55 + 0.45 * lit : undefined, textDecoration: o.u && lit > 0 ? 'underline' : undefined, textDecorationThickness: 4, textUnderlineOffset: 8, textDecorationColor: o.c}}>{t}</span>{aft}</span>;
  })}</>;
};
export type QProps = {k: number; n: number; part?: number; parts?: number; text: Seg[]; at?: K; end?: K; s?: number; w?: number; y?: number; code?: string; lang?: Lang; codeS?: number; children?: React.ReactNode};
const tagText = (k: number, n: number, part?: number, parts?: number) => `Problem ${k} of ${n}` + (part ? ` · part ${part} of ${parts}` : '');
/** R1: the question card. It deals in on `at`, prints its text from `at` to `end` (default: the scene's {try} cue),
    then is still. Optional code prints whole under the text. */
export const QCard: React.FC<QProps> = ({k, n, part, parts, text, at = 'q', end = 'try', s = 46, w = 1380, y = 270, code, lang = 'plain', codeS = 30, children}) => {
  const S = useS();
  const deal = S.sp(at, 0, {damping: 16, stiffness: 110});
  const len = text.reduce((a, b) => a + segLen(b), 0);
  const f0 = S.at(at, 8), f1 = Math.max(f0 + 10, S.at(end, -4));
  const shown = typedN(S, len, f0, f1);
  const x = (1920 - w) / 2 - 60;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: clamp01(deal * 1.6), transform: `translate(${(1 - deal) * 240}px, ${(1 - deal) * 40}px) rotate(${(1 - deal) * 4}deg)`, transformOrigin: '100% 0'}}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 26, padding: '34px 48px 40px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(ACCENT, 0.5)}`, borderTop: `8px solid ${ACCENT}`, boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: ACCENT, marginBottom: 18}}>{tagText(k, n, part, parts)}</div>
        <div style={{position: 'relative', fontFamily: FONT, fontSize: s, fontWeight: 600, lineHeight: 1.3, color: C.text}}>
          <div style={{visibility: 'hidden'}}><SegText segs={text} /></div>
          <div style={{position: 'absolute', left: 0, top: 0, right: 0}}><SegText segs={text} n={shown} /></div>
        </div>
        {code ? <div style={{marginTop: 24, fontFamily: MONO, fontSize: codeS, lineHeight: 1.42, whiteSpace: 'pre', padding: '16px 24px', borderRadius: 14, background: '#0d1328', border: `1.5px solid ${rgba(C.line, 0.9)}`}}>
          {code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n').map((ln, i) => <div key={i}>{paintCode(ln || ' ', lang)}</div>)}
        </div> : null}
        {children}
      </div>
    </div>
  );
};
/** A whole question slide: R1 and the R2 countdown ring at the top right. */
export const QScene: React.FC<QProps> = props => (
  <>
    <QCard {...props} />
    <Ring x={L.ring.x} y={L.ring.y} r={66} />
  </>
);

// ================================================================ R3: the question strip
/** R3: the question as a strip along the top of a work frame. With shrink, it starts as the question card and shrinks
    into place over the scene's first 20 frames (use it on the first work frame after a question). */
export const QStrip: React.FC<{k: number; n: number; part?: number; parts?: number; text: React.ReactNode; shrink?: boolean}> = ({k, n, part, parts, text, shrink}) => {
  const S = useS();
  const p = shrink ? interpolate(S.f, [2, 22], [0, 1], {...CL, easing: Easing.bezier(0.3, 0.6, 0.2, 1)}) : 1;
  const top = lerp(270, L.stripY, p), left = lerp(210, L.left, p), w = lerp(1380, L.width, p), h = lerp(330, L.stripH, p);
  return (
    <div style={{position: 'absolute', left, top, width: w, height: h, boxSizing: 'border-box', borderRadius: lerp(26, 14, p), background: rgba(C.panel2, lerp(1, 0.92, p)), border: `2px solid ${rgba(ACCENT, 0.5)}`, borderLeft: `${lerp(2, 8, p)}px solid ${ACCENT}`, borderTop: `${lerp(8, 2, p)}px solid ${p < 0.5 ? ACCENT : rgba(ACCENT, 0.5)}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', overflow: 'hidden'}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: ACCENT, whiteSpace: 'nowrap', opacity: p}}>{`Q${k}` + (part ? `.${part}` : '')}</div>
      <div style={{fontFamily: FONT, fontSize: lerp(40, 27, p), fontWeight: 600, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', opacity: 0.35 + 0.65 * p}}>{text}</div>
    </div>
  );
};

// ================================================================ R4: answers
/** R4: the green answer box, landing with a spring. */
export const Answer: React.FC<{x: number; y: number; w: number; at: K; d?: number; s?: number; k?: string; children?: React.ReactNode}> = ({x, y, w, at, d = 0, s = 32, k = 'Answer', children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const sp = S.sp(at, d, {damping: 11, stiffness: 160, mass: 0.8});
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translateY(${(1 - sp) * -70}px) scale(${0.92 + 0.08 * sp})`, opacity: clamp01(sp * 2), boxSizing: 'border-box', borderRadius: 18, padding: '16px 26px', background: rgba(C.green, 0.13), border: `3px solid ${C.green}`, boxShadow: `0 16px 40px rgba(0,0,0,0.45), 0 0 0 ${6 * (1 - S.lin(at, 18, d + 6))}px ${rgba(C.green, 0.25)}`}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.green, marginBottom: 4}}>{k}</div>
      <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, lineHeight: 1.25}}>{children}</div>
    </div>
  );
};
/** R4: a tempting wrong answer gets a red ✗ and its one-line reason. */
export const Wrong: React.FC<{x: number; y: number; at: K; d?: number; s?: number; reason?: React.ReactNode; size?: number}> = ({x, y, at, d = 0, s = 26, reason, size = 64}) => {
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

// ================================================================ R5: takeaway
/** R5: the takeaway banner, sliding up under the work. */
export const Takeaway: React.FC<{at: K; d?: number; s?: number; children?: React.ReactNode}> = ({at, d = 0, s = 30, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = ez(S, at, 20, d);
  // one line, or two for a long takeaway (the banner is 84 px tall, above the progress bar)
  return (
    <div style={{position: 'absolute', left: L.left, top: L.bannerY - 10, width: L.width, height: 86, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - p) * 90}px)`, boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(90deg, ${rgba(C.gold, 0.2)}, ${rgba(C.gold, 0.06)})`, borderLeft: `8px solid ${C.gold}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px'}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.gold, whiteSpace: 'nowrap'}}>In plain words</div>
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, lineHeight: 1.18}}>{children}</div>
      </div>
    </div>
  );
};

// ================================================================ R6: Toolkit card
export type TRow = {at: K; d?: number; k: React.ReactNode; t: React.ReactNode};
/** R6: a Toolkit card. Rows print one per phrase (a short typewriter reveal on each row). The scene draws the card's
    own device beside it. */
export const Toolkit: React.FC<{title: string; rows: TRow[]; at?: K; x?: number; y?: number; w?: number; s?: number; children?: React.ReactNode}> = ({title, rows, at = 'kit', x = L.left, y = 150, w = 980, s = 32, children}) => {
  const S = useS();
  const sp = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: clamp01(sp * 1.6), transform: `translateX(${(1 - sp) * -50}px)`}}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 24, padding: '26px 36px 30px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(ACCENT, 0.45)}`, borderLeft: `10px solid ${ACCENT}`, boxShadow: '0 24px 60px rgba(0,0,0,0.45)'}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 10}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: ACCENT}}>Toolkit</div>
          <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text}}>{title}</div>
        </div>
        {rows.map((r, i) => {
          const on = S.on(r.at, r.d || 0);
          const p = on ? ez(S, r.at, 16, r.d || 0) : 0;
          return (
            <div key={i} style={{display: 'flex', gap: 18, alignItems: 'baseline', marginTop: 18, opacity: on ? 0.25 + 0.75 * p : 0, transform: `translateX(${(1 - p) * 26}px)`}}>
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

// ================================================================ store pictures
/** A store cell: a labelled box with its contents. dotted = released; addr is a small address above it. */
export const Cell: React.FC<{x: number; y: number; w?: number; h?: number; label?: React.ReactNode; v?: React.ReactNode; color?: string; addr?: string; dotted?: boolean; o?: number; s?: number; labelLeft?: boolean; style?: React.CSSProperties; vColor?: string}> =
  ({x, y, w = 130, h = 92, label, v, color = C.slate, addr, dotted, o = 1, s = 44, labelLeft, style, vColor}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
      {addr ? <div style={{position: 'absolute', left: 0, right: 0, top: -30, textAlign: 'center', fontFamily: MONO, fontSize: 20, color: C.dim}}>{addr}</div> : null}
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 12, border: `3px ${dotted ? 'dashed' : 'solid'} ${rgba(color, dotted ? 0.6 : 0.9)}`, background: dotted ? 'transparent' : rgba(color, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: vColor || C.text}}>{v}</div>
      {label !== undefined ? <div style={labelLeft ? {position: 'absolute', right: w + 14, top: 0, height: h, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'} : {position: 'absolute', left: 0, right: 0, top: h + 16, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>{label}</div> : null}
    </div>
  );
/** An activation record: a card with the procedure's name and its slots. released = grey and dashed. */
export const FrameCard: React.FC<{x: number; y: number; w?: number; name: React.ReactNode; slots?: {n: string; v: React.ReactNode; c?: string}[]; color?: string; released?: boolean; o?: number; s?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w = 320, name, slots = [], color = C.blue, released, o = 1, s = 28, h, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 14, padding: '10px 18px 12px', background: released ? 'rgba(120,130,160,0.08)' : `linear-gradient(180deg, ${rgba(color, 0.22)}, ${rgba(color, 0.1)})`, border: `3px ${released ? 'dashed' : 'solid'} ${released ? rgba(C.dim, 0.6) : rgba(color, 0.9)}`, boxShadow: released ? undefined : '0 12px 30px rgba(0,0,0,0.4)', ...style}}>
      <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: released ? C.dim : C.text}}>{name}</div>
      {slots.map((sl, i) => (
        <div key={i} style={{display: 'flex', justifyContent: 'space-between', marginTop: 6, fontFamily: MONO, fontSize: s * 0.9, color: released ? C.dim : (sl.c || C.text), borderTop: `1px solid ${rgba(C.line, 0.9)}`, paddingTop: 4}}>
          <span>{sl.n}</span><span style={{fontWeight: 700}}>{sl.v}</span>
        </div>
      ))}
      {children}
    </div>
  );

// ================================================================ working rows
export type WRow = {at: K; d?: number; t: React.ReactNode; why?: React.ReactNode; c?: string};
/** Working, one step per line, with its reason in small grey text to the right (or under it with whyBelow). */
export const Rows: React.FC<{x: number; y: number; w: number; rows: WRow[]; s?: number; gap?: number; whyW?: number; whyBelow?: boolean; num?: boolean}> = ({x, y, w, rows, s = 30, gap = 16, whyW = 420, whyBelow, num}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      {rows.map((r, i) => {
        const on = S.on(r.at, r.d || 0);
        const p = on ? ez(S, r.at, 14, r.d || 0) : 0;
        return (
          <div key={i} style={{display: 'flex', flexDirection: whyBelow ? 'column' : 'row', gap: whyBelow ? 2 : 24, alignItems: whyBelow ? 'flex-start' : 'baseline', marginBottom: gap, opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>
            <div style={{flex: 1, display: 'flex', gap: 14, fontFamily: FONT, fontSize: s, fontWeight: 600, color: r.c || C.text, lineHeight: 1.28}}>
              {num ? <span style={{fontFamily: MONO, color: C.dim, fontSize: s * 0.85}}>{i + 1}.</span> : null}<span>{r.t}</span>
            </div>
            {r.why ? <div style={{width: whyBelow ? undefined : whyW, paddingLeft: whyBelow && num ? s * 1.3 : 0, fontFamily: FONT, fontSize: s * 0.72, fontWeight: 500, color: C.dim, lineHeight: 1.3}}>{r.why}</div> : null}
          </div>
        );
      })}
    </div>
  );
};
export {In, Arrow, Ring};
