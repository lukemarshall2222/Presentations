// Shared helpers for Part 17's scene files (not a scene module).
import React from 'react';
import {C, FONT, MONO, In, rgba, useS, interpolate, CL, rnd} from '../kit';
import {Code, GoalChip, W, type Status} from '../series';
export {Fx, Illus, GoalChip, Code, Verdict, W} from '../series';
export {rgba};
export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const CWR = 0.6; // JetBrains Mono advance, in em
export const LH = 1.38; // Code's line height
export const CODE_PAD = {x: 28, y: 20};
/** Height of Code's title/tag row at sizes below 34 px. */
export const CODE_HEAD = 42;
export const codeTop = (i: number, s: number, head = false) => CODE_PAD.y + (head ? CODE_HEAD : 0) + i * s * LH;
export const codeH = (n: number, s: number, head = false) => 2 * CODE_PAD.y + (head ? CODE_HEAD : 0) + n * s * LH;

type HL = {k: K; d?: number; until?: K; ud?: number; lines: number[]};
/** A positioned code card: lines write in over `dur` frames from `at`; `hls` light lines (1-based) between cues. */
export const CodeAt: React.FC<{x: number; y: number; w?: number; s: number; code: string; lang?: any; tag?: string; title?: string; at?: K; d?: number; out?: K; dur?: number; hls?: HL[]; hlColor?: string; dimOthers?: boolean; o?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, s, code, lang = 'ocaml', tag, title, at = 0, d = 0, out, dur = 26, hls = [], hlColor = W.unknown, dimOthers, o = 1, from = 'up', style, children}) => {
    const S = useS();
    let hl: number[] = [];
    for (const h of hls) if (S.on(h.k, h.d ?? 0) && (h.until === undefined || !S.on(h.until, h.ud ?? 0))) hl = h.lines;
    return (
      <In at={at} d={d} x={x} y={y} w={w} out={out} from={from}>
        <div style={{position: 'relative', opacity: o, color: C.text}}>
          <Code code={code} lang={lang} size={s} tag={tag} title={title} w={w} hl={hl} hlColor={hlColor} dimOthers={dimOthers} show={Math.max(0.01, S.lin(at, dur, d + 2))} style={style} />
          {children}
        </div>
      </In>
    );
  };

/** A lit box over a token of a code card: line (0-based), column, length. Place inside CodeAt. */
export const Tok: React.FC<{line: number; col: number; len: number; s: number; head?: boolean; at: K; d?: number; until?: K; ud?: number; c?: string; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({line, col, len, s, head, at, d = 0, until, ud = 0, c = W.unknown, children, style}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const o = S.lin(at, 8, d) * (until === undefined ? 1 : 1 - S.lin(until, 8, ud));
    if (o <= 0) return null;
    return (
      <div style={{position: 'absolute', left: CODE_PAD.x + col * s * CWR - 4, top: codeTop(line, s, head) + 1, width: len * s * CWR + 8, height: s * LH - 2, boxSizing: 'border-box', borderRadius: 6,
        border: `2.5px solid ${c}`, background: rgba(c, 0.16), opacity: o, color: C.text, ...style}}>{children}</div>
    );
  };
/** Column of the nth occurrence of a token on a line of a card. */
export const colOf = (code: string, line: number, tok: string, n = 0) => {
  let i = -1; const l = code.split('\n')[line];
  for (let k = 0; k <= n; k++) i = l.indexOf(tok, i + 1);
  if (i < 0) throw new Error(`no ${tok} on line ${line}: ${l}`);
  return i;
};

/** Positioned text that fades or springs in on a cue. */
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );

/** A term and its definition, said once where it first appears. */
export const Def: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; word: string; out?: K; c?: string; mono?: boolean; children?: React.ReactNode}> = ({at = 0, d = 0, x, y, w, word, out, c = C.gold, mono, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{fontFamily: FONT, fontSize: 27, lineHeight: 1.32, color: C.dim, whiteSpace: w ? 'normal' : 'nowrap', boxSizing: 'border-box', padding: '10px 18px', borderRadius: 12, background: rgba(C.panel, 0.92), border: `1.5px solid ${rgba(c, 0.45)}`}}>
      <span style={{color: c, fontWeight: 800, fontFamily: mono ? MONO : FONT}}>{word}</span>{': '}{children}
    </div>
  </In>
);
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.text, children}) => <span style={{fontFamily: MONO, color: c, fontSize: '0.96em'}}>{children}</span>;

/** Printed output, in a lighter card labelled *example output*. */
export const Output: React.FC<{x: number; y: number; w?: number; s?: number; at?: K; d?: number; out?: K; text: string; label?: string; lang?: any; o?: number; children?: React.ReactNode}> = ({x, y, w, s = 26, at = 0, d = 0, out, text, label = 'example output', lang = 'plain', o = 1, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} out={out} from="up">
    <div style={{opacity: o}}>
      <Code code={text} lang={lang} size={s} tag={label} w={w} style={{background: '#27314f', border: `2px solid ${rgba(C.slate, 0.55)}`}} />
      {children}
    </div>
  </In>
);

export const ChipAt: React.FC<{x: number; y: number; name?: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K}> =
  ({x, y, name = '', status, from, flip, at = 0, d = 0, size = 26, out}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}><GoalChip name={name} status={status} from={from} at={flip} size={size} /></In>
  );
/** Just the round status glyph. */
export const Glyph: React.FC<{status: Status; size?: number; style?: React.CSSProperties}> = ({status, size = 34, style}) => {
  const c = status === 'proved' ? W.proved : status === 'unknown' ? W.unknown : status === 'invalid' ? W.invalid : W.timeout;
  return <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size * 1.25, height: size * 1.25, borderRadius: '50%', background: c, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: size * 0.85, ...style}}>{status === 'proved' ? '✓' : status === 'unknown' ? '?' : status === 'invalid' ? '✗' : '◷'}</span>;
};

const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t))).join(',')})`;
};

// ---- the six signatures (recurring) -----------------------------------------------------------------
export const SIGS = ['formulas and tasks', 'calling a prover', 'terms and theories', 'your own transformation', 'programs', 'counterexamples'];
export const SIGC = ['#5b9dff', '#ffcf5c', '#3fd6c6', '#b08cff', '#ff9d4d', '#ff6b7a'];
export const PAPER = '#f1ead8', INK = '#26221a';
/** Six folded paper sections at the top right; the one this part covers unfolds as the part begins. */
export const SigRow: React.FC<{i: number}> = ({i}) => {
  const S = useS();
  const t = S.ease(0, 22, 6);
  const openW = lerp(30, 340, t);
  let x = 0;
  const total = 5 * 40 + 340;
  return (
    <div style={{position: 'absolute', left: 1820 - total, top: 48, width: total, height: 62, opacity: S.lin(0, 10)}}>
      {SIGS.map((n, k) => {
        const w = k === i ? openW : 30; const left = x + (340 - openW) * (k > i ? 0 : 0); x += w + 10;
        return (
          <div key={n} style={{position: 'absolute', left: left + (340 - openW), top: 0, width: w, height: 58, boxSizing: 'border-box', background: k === i ? PAPER : mix('#f1ead8', '#6d6a63', 0.55), borderRadius: 4, borderLeft: `7px solid ${SIGC[k]}`,
            boxShadow: '0 6px 14px rgba(0,0,0,0.45)', overflow: 'hidden', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 700, fontSize: 26, lineHeight: '58px', color: INK, paddingLeft: k === i ? 14 : 0}}>
            {k === i ? <span style={{opacity: clamp01(t * 2 - 1)}}>{n}</span> : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 340 - openW, top: 50, width: total - 340 + openW, height: 3, background: W.proved, opacity: 0.9}} />
    </div>
  );
};

// ---- the split-flap board (S2-4, S2-5, S2-6) ----------------------------------------------------------
const FLAPS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
/** One row of split flaps. `t` is frames since the row started to clatter (negative = not yet). */
export const FlapRow: React.FC<{x: number; y: number; n: number; text: string; prev?: string; t: number; cw?: number; c?: string}> = ({x, y, n, text, prev = '', t, cw = 46, c = '#f6f1df'}) => {
  const h = cw * 1.45;
  return (
    <div style={{position: 'absolute', left: x, top: y, padding: 12, borderRadius: 12, background: '#11131b', border: '3px solid #3a3f52', boxShadow: '0 14px 34px rgba(0,0,0,0.5)', display: 'flex', gap: 3}}>
      {Array.from({length: n}, (_, i) => {
        const a = (prev[i] ?? ' '), b = (text[i] ?? ' ');
        const start = i * 0.6, len = a === b ? 0 : 9 + Math.floor(rnd(`fl${i}${text}`) * 5);
        const k = t - start;
        const ch = k < 0 ? a : k >= len ? b : FLAPS[Math.floor(rnd(`${i}-${Math.floor(k / 2)}-${text}`) * 26)];
        const sq = k >= 0 && k < len ? 0.35 + 0.65 * Math.abs(Math.cos((k % 2) * Math.PI / 2)) : 1;
        return (
          <div key={i} style={{position: 'relative', width: cw - 3, height: h, borderRadius: 5, background: 'linear-gradient(180deg, #2b2f3d 0%, #2b2f3d 49%, #20232f 51%, #20232f 100%)', overflow: 'hidden'}}>
            <div style={{position: 'absolute', inset: 0, textAlign: 'center', lineHeight: `${h}px`, fontFamily: MONO, fontWeight: 700, fontSize: cw * 0.86, color: c, transform: `scaleY(${sq})`}}>{ch}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 1, height: 2, background: '#0b0d14'}} />
          </div>
        );
      })}
    </div>
  );
};
export const BOARD: Record<string, {t: string; st?: Status}> = {
  Valid: {t: 'VALID', st: 'proved'}, Invalid: {t: 'INVALID', st: 'invalid'}, Timeout: {t: 'TIMEOUT', st: 'timeout'}, OutOfMemory: {t: 'OUT OF MEMORY'},
  StepLimitExceeded: {t: 'STEP LIMIT EXCEEDED'}, Unknown: {t: 'UNKNOWN "…"', st: 'unknown'}, Failure: {t: 'FAILURE "…"'}, HighFailure: {t: 'HIGH FAILURE "…"'},
};

/** Order spike (S2-2, S2-6): a steel spike on a counter. slip: 0 = held above, 1 = pushed down. */
export const Spike: React.FC<{x: number; y: number; k?: number; slip?: number; slipO?: number; children?: React.ReactNode}> = ({x, y, k = 1, slip = 0, slipO = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 420, height: 330, transform: `scale(${k})`, transformOrigin: '0 0', color: C.text}}>
    <div style={{position: 'absolute', left: -60, top: 296, width: 540, height: 26, borderRadius: 8, background: 'linear-gradient(180deg,#aab3c6,#636c82)'}} />
    <div style={{position: 'absolute', left: 130, top: 270, width: 160, height: 30, borderRadius: '50%', background: '#4c5468', border: '3px solid #8891a6'}} />
    <div style={{position: 'absolute', left: 206, top: 30, width: 9, height: 252, background: 'linear-gradient(90deg,#e6ebf5,#8d96aa)', clipPath: 'polygon(50% 0, 100% 10%, 100% 100%, 0 100%, 0 10%)'}} />
    <div style={{position: 'absolute', left: 30, top: lerp(-70, 196, slip), width: 360, opacity: slipO, transform: `rotate(${lerp(-4, -1.5, slip)}deg)`}}>{children}</div>
    {slip > 0.25 ? <div style={{position: 'absolute', left: 206, top: 30, width: 9, height: lerp(0, 190, slip), background: 'linear-gradient(90deg,#e6ebf5,#8d96aa)', clipPath: 'polygon(50% 0, 100% 10%, 100% 100%, 0 100%, 0 10%)', opacity: slipO}} /> : null}
  </div>
);
export const Slip: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{boxSizing: 'border-box', width: 360, padding: '12px 18px', background: PAPER, color: INK, fontFamily: MONO, fontWeight: 700, fontSize: 28, textAlign: 'center', borderRadius: 4, boxShadow: '0 8px 18px rgba(0,0,0,0.45)', ...style}}>{children}</div>
);
export {interpolate, CL};
