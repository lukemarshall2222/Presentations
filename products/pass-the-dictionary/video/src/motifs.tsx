// Recurring pieces of Pass the Dictionary:
//   DATA            every type, translation and value on screen, computed by check/export.py (classes.py + check.py)
//   type colours    Int blue, Float green, Char amber (TC)
//   Star            the two-tone star: one '*' glyph, Int-blue half and Float-green half (S0-1, S0-2, S1-1, S3-2)
//   DictCard, Slot  the dictionary card (a record of named slots, edged in its type's colour) and the dashed
//                   extra-argument slot it docks in (S1-6 onward)
//   CopyGrid        the eight-copies grid of squares (S1-2, called back in S2-3)
//   Hs, HsLine      code in the source's Haskell-like syntax; 'a --> b' lines show a translation, target in teal
//   Ctx             a type with its context kept visually apart: [Num a =>] a -> a
//   Rule            an inference rule: premises over a bar, name at the right
//   Fx, Illus       effect wrapper, "illustration" tag
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';
import data from './data.json';

export const DATA = data as any;
export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const charW = (s: number) => s * 0.6; // JetBrains Mono advance

// ---------------------------------------------------------------- colours
export const TC: Record<string, string> = {Int: C.blue, Float: C.green, Char: C.amber, Bool: C.violet};
export const KWC = C.violet, TRC = C.teal, COMC = C.dim, TYC = C.slate;
export const dictColor = (name: string) => /Float/.test(name) ? C.green : /Char/.test(name) ? C.amber : /Int/.test(name) ? C.blue : C.gold;

// ---------------------------------------------------------------- code painting
const KW = new Set(['class', 'instance', 'where', 'data', 'if', 'then', 'else', 'in', 'over', 'inst', 'let', 'module']);
/** Colours one line of Haskell-like code: keywords violet, Int/Float/Char names in their type colour,
    other capitalised names slate, dictionaries in their type's colour, '%' comments dim. */
export const paintHs = (ln: string, base: string = C.text): React.ReactNode[] => {
  const out: React.ReactNode[] = []; let i = 0; let k = 0;
  const push = (t: string, c: string, w = 600) => out.push(<span key={k++} style={{color: c, fontWeight: w}}>{t}</span>);
  while (i < ln.length) {
    const rest = ln.slice(i); let m: RegExpMatchArray | null;
    if ((m = rest.match(/^%.*/))) { push(m[0], COMC, 500); break; }
    if ((m = rest.match(/^"[^"]*"/))) { push(m[0], C.gold); i += m[0].length; continue; }
    if ((m = rest.match(/^'[^']'/))) { push(m[0], C.gold); i += m[0].length; continue; }
    if ((m = rest.match(/^(numD|eqD)(Int|Float|Char|List|Pair|Set|[a-c])\b/))) { push(m[0], m[2] === 'Int' ? C.blue : m[2] === 'Float' ? C.green : m[2] === 'Char' ? C.amber : C.gold, 700); i += m[0].length; continue; }
    if ((m = rest.match(/^(addInt|mulInt|negInt|eqInt|addFloat|mulFloat|negFloat|eqChar)\b/))) { push(m[0], dictColor(m[0]), 600); i += m[0].length; continue; }
    if ((m = rest.match(/^(Int|Float|Char)\b/))) { push(m[0], TC[m[0]], 700); i += m[0].length; continue; }
    if ((m = rest.match(/^[A-Z][A-Za-z0-9_]*/))) { push(m[0], TYC, 700); i += m[0].length; continue; }
    if ((m = rest.match(/^[a-z][A-Za-z0-9_']*/))) { push(m[0], KW.has(m[0]) ? KWC : base, KW.has(m[0]) ? 700 : 600); i += m[0].length; continue; }
    if ((m = rest.match(/^(=>|->|-->|::|==|\\\/|&)/))) { push(m[0], m[0] === '-->' ? TRC : C.dim, 700); i += m[0].length; continue; }
    push(rest[0], C.slate, 500); i += 1;
  }
  return out;
};
/** One mono line. 'src --> target' paints the target in teal (a translation). */
export const HsLine: React.FC<{x?: number; y?: number; t: string; s?: number; o?: number; c?: string; abs?: boolean; style?: React.CSSProperties}> = ({x = 0, y = 0, t, s = 34, o = 1, c, abs = true, style}) => {
  const ix = t.indexOf(' --> ');
  const body = ix < 0 ? paintHs(t, c) : [...paintHs(t.slice(0, ix), c), <span key="arr" style={{color: TRC, fontWeight: 700}}>{'  -->  '}</span>, ...paintHs(t.slice(ix + 5), TRC)];
  return <div style={{position: abs ? 'absolute' : 'relative', left: abs ? x : undefined, top: abs ? y : undefined, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', opacity: o, lineHeight: 1.3, ...style}}>{body}</div>;
};
export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** A code card. hl lights lines a..b (1-based) from a cue; show(i) (0-based line) fades lines in. */
export const Hs: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; code: string; hl?: LHL[]; o?: number; color?: string; show?: (i: number) => number; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 28, title, code, hl = [], o = 1, color = C.slate, show, style}) => {
    const S = useS();
    const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    let cur: LHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as LHL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.82, fontWeight: 700, color: C.dim, padding: `${s * 0.32}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
        <div style={{padding: `${s * 0.5}px 0`}}>
          {lines.map((ln, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const op = (ch ? (inHL ? 1 : 1 - 0.55 * p) : 1) * (show ? show(i) : 1);
            const hc = (ch && ch.c) || C.gold;
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', opacity: op, padding: `0 ${s * 0.9}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                <HsLine abs={false} t={ln || ' '} s={s} />
              </div>
            );
          })}
        </div>
      </div>
    );
  };

// ---------------------------------------------------------------- the two-tone star
/** The recurring '*': a six-armed asterisk, left half Int blue, right half Float green.
    split pulls the halves apart (px); fadeL / fadeR dim one half; mono draws it one colour. */
export const Star: React.FC<{x: number; y: number; r?: number; split?: number; fadeL?: number; fadeR?: number; o?: number; mono?: string; w?: number; lc?: string; rc?: string}> =
  ({x, y, r = 60, split = 0, fadeL = 1, fadeR = 1, o = 1, mono, w, lc = C.blue, rc = C.green}) => {
    const sw = w ?? r * 0.34;
    const arms = [90, 30, -30, -90, -150, 150].map(a => a * Math.PI / 180);
    const half = (side: -1 | 1) => (
      <g transform={`translate(${side * split / 2},0)`} clipPath={`url(#half${side}_${Math.round(x)}_${Math.round(y)})`}>
        {arms.map((a, i) => <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={-Math.sin(a) * r} stroke={mono || (side < 0 ? lc : rc)} strokeWidth={sw} strokeLinecap="round" />)}
      </g>
    );
    return (
      <svg style={{position: 'absolute', left: x - r - 40, top: y - r - 10, overflow: 'visible', opacity: o}} width={2 * r + 80} height={2 * r + 20}>
        <defs>
          <clipPath id={`half-1_${Math.round(x)}_${Math.round(y)}`}><rect x={-r - 20} y={-r - 20} width={r + 20} height={2 * r + 40} /></clipPath>
          <clipPath id={`half1_${Math.round(x)}_${Math.round(y)}`}><rect x={0} y={-r - 20} width={r + 20} height={2 * r + 40} /></clipPath>
        </defs>
        <g transform={`translate(${r + 40},${r + 10})`}>
          <g opacity={fadeL}>{half(-1)}</g>
          <g opacity={fadeR}>{half(1)}</g>
        </g>
      </svg>
    );
  };

// ---------------------------------------------------------------- dictionary card and slot
export type DSlot = {k: string; v?: string; c?: string; o?: number};
/** The dictionary card: a record of named slots, edged in its type's colour. w is fixed; height follows the slots. */
export const DictCard: React.FC<{x: number; y: number; name?: string; slots: DSlot[]; color?: string; w?: number; s?: number; o?: number; scale?: number; glow?: number; style?: React.CSSProperties}> =
  ({x, y, name, slots, color = C.blue, w = 300, s = 26, o = 1, scale = 1, glow = 0, style}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `scale(${scale})`, transformOrigin: '0 0', boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${color}`, boxShadow: `0 14px 34px rgba(0,0,0,0.45)${glow ? `, 0 0 ${30 * glow}px ${rgba(color, 0.7 * glow)}` : ''}`, overflow: 'hidden', ...style}}>
      {name ? <div style={{fontFamily: MONO, fontSize: s * 0.95, fontWeight: 700, color, padding: `${s * 0.25}px ${s * 0.6}px`, background: rgba(color, 0.14), borderBottom: `2px solid ${rgba(color, 0.6)}`, whiteSpace: 'nowrap'}}>{name}</div> : null}
      {slots.map((sl, i) => (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: s * 0.5, padding: `${s * 0.22}px ${s * 0.6}px`, borderTop: i ? `1px dashed ${rgba(color, 0.35)}` : undefined, opacity: sl.o ?? 1}}>
          <div style={{fontFamily: FONT, fontSize: s * 0.72, fontWeight: 800, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', minWidth: s * 1.9}}>{sl.k}</div>
          <div style={{fontFamily: MONO, fontSize: s * 0.9, fontWeight: 700, color: sl.c || C.text, whiteSpace: 'nowrap'}}>{sl.v ?? ''}</div>
        </div>
      ))}
    </div>
  );
/** The dashed extra-argument slot a dictionary card docks in. */
export const Slot: React.FC<{x: number; y: number; w: number; h: number; o?: number; color?: string; lit?: number; label?: string}> = ({x, y, w, h, o = 1, color = C.dim, lit = 0, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 14, border: `3px dashed ${rgba(color, 0.55 + 0.45 * lit)}`, background: rgba(color, 0.05 + 0.08 * lit)}}>
    {label ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 6, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>{label}</div> : null}
  </div>
);
/** A compact card that fits in a slot: only the name, edged in the type colour. */
export const MiniCard: React.FC<{x: number; y: number; name: string; w?: number; h?: number; s?: number; o?: number; color?: string}> = ({x, y, name, w = 200, h = 56, s = 26, o = 1, color}) => {
  const c = color || dictColor(name);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 12, background: `linear-gradient(180deg, ${rgba(c, 0.3)}, ${rgba(c, 0.14)})`, border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, boxShadow: '0 10px 24px rgba(0,0,0,0.4)', whiteSpace: 'nowrap'}}>{name}</div>
  );
};

// ---------------------------------------------------------------- the eight-copies grid
/** squares stamped out once per combination of Int/Float tags (computed: DATA.versions). shown(i) 0..1 per copy. */
export const CopyGrid: React.FC<{x: number; y: number; cw?: number; ch?: number; gap?: number; cols?: number; shown?: (i: number) => number; lift?: number; s?: number; o?: number; pos?: (i: number) => {dx: number; dy: number; sc: number}}> =
  ({x, y, cw = 380, ch = 120, gap = 22, cols = 4, shown = () => 1, lift = -1, s = 22, o = 1, pos}) => (
    <>
      {(DATA.versions as string[][]).map((v, i) => {
        const p = shown(i); if (p <= 0) return null;
        const col = i % cols, row = Math.floor(i / cols);
        const P = pos ? pos(i) : {dx: 0, dy: 0, sc: 1};
        const up = i === lift;
        return (
          <div key={i} style={{position: 'absolute', left: x + col * (cw + gap) + P.dx, top: y + row * (ch + gap) + P.dy - (up ? 26 : 0), width: cw, height: ch, opacity: Math.min(1, p * 1.5) * o, transform: `scale(${(0.8 + 0.2 * p) * P.sc})`, transformOrigin: '50% 50%', boxSizing: 'border-box', borderRadius: 14, background: up ? rgba(C.gold, 0.14) : rgba(C.panel2, 0.95), border: `2px solid ${up ? C.gold : rgba(C.line, 1)}`, padding: '10px 14px', boxShadow: up ? `0 0 24px ${rgba(C.gold, 0.5)}` : '0 8px 20px rgba(0,0,0,0.35)'}}>
            <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>squares</div>
            <div style={{display: 'flex', gap: 8, marginTop: 10}}>
              {v.map((t, k) => <span key={k} style={{fontFamily: MONO, fontSize: s * 0.9, fontWeight: 700, color: TC[t], background: rgba(TC[t], 0.14), border: `2px solid ${rgba(TC[t], 0.7)}`, borderRadius: 8, padding: '2px 8px'}}>{t}</span>)}
            </div>
          </div>
        );
      })}
    </>
  );

// ---------------------------------------------------------------- typesetting
/** A type with its context in a separate pill: Ctx('Num a => a -> a'). lit lights the context's predicates one by one. */
export const Ctx: React.FC<{x?: number; y?: number; name?: string; t: string; s?: number; o?: number; ctxLit?: number[]; abs?: boolean; style?: React.CSSProperties}> = ({x = 0, y = 0, name, t, s = 40, o = 1, ctxLit, abs = true, style}) => {
  const ix = t.indexOf(' => ');
  const ctx = ix < 0 ? null : t.slice(0, ix), ty = ix < 0 ? t : t.slice(ix + 4);
  const preds = ctx ? ctx.split(', ') : [];
  return (
    <div style={{position: abs ? 'absolute' : 'relative', left: abs ? x : undefined, top: abs ? y : undefined, display: 'flex', alignItems: 'center', gap: s * 0.35, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', opacity: o, ...style}}>
      {name ? <span><span style={{color: C.text}}>{name}</span><span style={{color: C.dim}}> ::</span></span> : null}
      {ctx ? (
        <span style={{display: 'inline-flex', gap: s * 0.3, alignItems: 'center', padding: `${s * 0.08}px ${s * 0.3}px`, borderRadius: s * 0.3, background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.55)}`}}>
          {preds.map((p, i) => <span key={i} style={{color: C.gold, opacity: ctxLit ? 0.35 + 0.65 * (ctxLit[i] ?? 1) : 1, textShadow: ctxLit && (ctxLit[i] ?? 0) > 0.5 ? `0 0 14px ${rgba(C.gold, 0.8)}` : undefined}}>{p}{i < preds.length - 1 ? ',' : ''}</span>)}
          <span style={{color: C.dim}}>=&gt;</span>
        </span>
      ) : null}
      <span>{paintHs(ty)}</span>
    </div>
  );
};
/** An inference rule: premises over a bar, the conclusion under it, the name at the right. */
export const Rule: React.FC<{x: number; y: number; name: string; prem: string[]; concl: string; s?: number; o?: number; w?: number; color?: string; hl?: number}> = ({x, y, name, prem, concl, s = 26, o = 1, w, color = C.blue, hl = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontSize: s, fontWeight: 600, color: C.text, width: w}}>
    <div style={{display: 'flex', gap: s * 1.6, justifyContent: 'center', whiteSpace: 'pre'}}>{prem.map((p, i) => <span key={i}>{p}</span>)}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, margin: `${s * 0.2}px 0`}}>
      <div style={{flex: 1, height: 3, background: color, borderRadius: 2, boxShadow: hl ? `0 0 ${16 * hl}px ${rgba(color, 0.9)}` : undefined}} />
      <span style={{fontFamily: FONT, fontSize: s * 0.82, fontWeight: 800, color, letterSpacing: 1}}>{name}</span>
    </div>
    <div style={{textAlign: 'center', whiteSpace: 'pre'}}>{concl}</div>
  </div>
);

// ================================================================ effects and tags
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
/** A small absolutely placed label. */
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
/** A boolean result chip: True green, False red. */
export const Bool: React.FC<{x: number; y: number; v: boolean; s?: number; o?: number}> = ({x, y, v, s = 30, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontSize: s, fontWeight: 800, color: v ? C.green : C.red, background: rgba(v ? C.green : C.red, 0.14), border: `2px solid ${rgba(v ? C.green : C.red, 0.75)}`, borderRadius: 10, padding: '2px 14px'}}>{v ? 'True' : 'False'}</div>
);
/** Hex colour to hue in degrees. */
export const hueOf = (hex: string) => {
  const n = parseInt(hex.slice(1), 16); const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return 0;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};

export {interpolate, CL, T};
