// Shared helpers for Part 10's scene files (not a scene module).
import React from 'react';
import {C, FONT, MONO, In, rgba, useS, interpolate, CL} from '../kit';
import {GoalChip, Illus, W, type Status} from '../series';
export {Fx, Illus, GoalChip, Code, Verdict, W} from '../series';
export {rgba};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
type K = string | number;

/** The six family swatches (recurring element): one colour per family of transformations. */
export const FAM = {
  eq: {c: '#d0844a', name: 'equations'},
  def: {c: '#3fd6c6', name: 'definitions'},
  comp: {c: '#b08cff', name: 'compute'},
  ind: {c: '#ffcf5c', name: 'induction'},
  clean: {c: '#b3bdd8', name: 'cleaning'},
  drv: {c: '#d8c08e', name: 'drivers'},
} as const;
export type Fam = keyof typeof FAM;
export const FAMS: Fam[] = ['eq', 'def', 'comp', 'ind', 'clean', 'drv'];
export const COPPER = FAM.eq.c;
/** Transformation commands: amber mono, as typed. */
export const CMD = C.amber;

// ---- WhyML colouring for hand-built lines (same palette as the series Code card) --------------
const KWS = new Set(['module', 'end', 'use', 'import', 'clone', 'with', 'let', 'rec', 'in', 'function', 'predicate', 'lemma', 'goal', 'axiom', 'theory',
  'type', 'val', 'constant', 'if', 'then', 'else', 'match', 'inductive', 'meta', 'as', 'fun', 'true', 'false', 'not', 'forall', 'exists', 'prop']);
/** Paint a fragment of WhyML: keywords, numbers, strings and attributes coloured. */
export const pw = (s: string, base: string = C.text): React.ReactNode[] =>
  s.split(/(\[@[^\]]*\]|"[^"]*"|[A-Za-z_][A-Za-z0-9_']*|\d[\d_]*)/).filter(t => t !== '').map((t, i) => {
    let col = base, wt = 500;
    if (/^"/.test(t)) col = W.str;
    else if (/^\[@/.test(t)) col = W.ghost;
    else if (KWS.has(t)) { col = W.kw; wt = 700; }
    else if (/^\d/.test(t)) col = W.num;
    return <span key={i} style={{color: col, fontWeight: wt}}>{t}</span>;
  });

/** Monospace character width (JetBrains Mono advance is 0.6 em). */
export const cw = (s: number) => s * 0.6;

// ---- the task card (recurring element) ---------------------------------------------------------
export type TL = {t: React.ReactNode; o?: number; dx?: number; dy?: number; hl?: string; k?: string; strike?: number; style?: React.CSSProperties};
const line = (l: TL | string): TL => (typeof l === 'string' ? {t: l} : l);
/** Hypotheses above a thin rule, the goal below, on a slate card. `fam` puts that family's swatch in the corner. */
export const TaskCard: React.FC<{hyps: (TL | string)[]; goal: (TL | string)[]; s?: number; w?: number; fam?: Fam; label?: string; chip?: React.ReactNode; pad?: number; style?: React.CSSProperties; lh?: number}> =
  ({hyps, goal, s = 28, w, fam, label, chip, pad = 22, style, lh = 1.42}) => {
    const row = (l0: TL | string, i: number) => {
      const l = line(l0);
      return (
        <div key={i} style={{position: 'relative', height: s * lh, lineHeight: `${s * lh}px`, whiteSpace: 'pre', opacity: l.o ?? 1, transform: `translate(${l.dx ?? 0}px, ${l.dy ?? 0}px)`,
          background: l.hl ? rgba(l.hl, 0.18) : undefined, boxShadow: l.hl ? `inset 5px 0 0 ${l.hl}` : undefined, margin: `0 -${pad}px`, padding: `0 ${pad}px`, color: C.text, ...l.style}}>
          {typeof l.t === 'string' ? pw(l.t) : l.t}
          {l.strike ? <div style={{position: 'absolute', left: pad - 4, top: '50%', height: 3, width: `calc(${l.strike * 100}% - ${2 * pad - 8}px)`, background: W.invalid, borderRadius: 2}} /> : null}
        </div>
      );
    };
    return (
      <div style={{position: 'relative', width: w, boxSizing: 'border-box', padding: `${pad * 0.8}px ${pad}px`, borderRadius: 16, background: 'linear-gradient(180deg, #1d2642, #151c34)',
        border: `2px solid ${rgba(C.slate, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', fontFamily: MONO, fontSize: s, color: C.text, ...style}}>
        {label ? <div style={{position: 'absolute', left: 4, top: -40, fontFamily: FONT, fontSize: 26, fontWeight: 700, fontStyle: 'italic', color: C.dim}}>{label}</div> : null}
        {fam ? <Swatch fam={fam} style={{position: 'absolute', right: -14, top: -18}} /> : null}
        {hyps.map(row)}
        {hyps.length ? <div style={{height: 2, background: rgba(C.slate, 0.55), margin: `${s * 0.18}px 0`}} /> : null}
        {goal.map((l, i) => row(l, i + 100))}
        {chip ? <div style={{position: 'absolute', right: pad, bottom: pad * 0.8 + 2}}>{chip}</div> : null}
      </div>
    );
  };

/** A paint chip in the family colour: the swatch a section's cards wear in their corner. */
export const Swatch: React.FC<{fam: Fam; w?: number; h?: number; style?: React.CSSProperties}> = ({fam, w = 34, h = 46, style}) => (
  <div style={{position: 'relative', width: w, height: h, borderRadius: 5, background: FAM[fam].c, border: '2px solid #f4efe4', boxShadow: '0 4px 10px rgba(0,0,0,0.5)', transform: 'rotate(8deg)', ...style}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h * 0.26, background: '#f4efe4', borderRadius: '0 0 3px 3px'}} />
  </div>
);

// ---- positioned bits ----------------------------------------------------------------------------
/** Positioned text that fades or springs in on a cue. */
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );

/** A small italic note at the bottom left. */
export const Note: React.FC<{at?: K; d?: number; y?: number; x?: number; out?: K; children?: React.ReactNode}> = ({at = 0, d = 0, y = 972, x = 100, out, children}) => (
  <In at={at} d={d} x={x} y={y} from="fade" out={out}>
    <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, whiteSpace: 'nowrap'}}>{children}</div>
  </In>
);

/** A term and its definition, said once where it first appears. */
export const Term: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; word: string; out?: K; c?: string; children?: React.ReactNode}> = ({at = 0, d = 0, x, y, w, word, out, c = C.gold, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{fontFamily: FONT, fontSize: 26, lineHeight: 1.3, color: C.dim, whiteSpace: w ? 'normal' : 'nowrap', boxSizing: 'border-box', padding: '6px 16px', borderRadius: 10, background: rgba(C.panel, 0.9), border: `1.5px solid ${rgba(c, 0.45)}`}}>
      <span style={{color: c, fontWeight: 800}}>{word}</span>{': '}{children}
    </div>
  </In>
);

/** A transformation command, typed out in amber mono. */
export const Cmd: React.FC<{x: number; y: number; at: K; d?: number; text: string; s?: number; out?: K; cps?: number; prompt?: boolean}> = ({x, y, at, d = 0, text, s = 32, out, cps = 1.1, prompt = true}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const n = Math.ceil(text.length * S.lin(at, Math.max(6, text.length * cps), d));
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontSize: s, fontWeight: 700, color: CMD, whiteSpace: 'pre', padding: '6px 16px', borderRadius: 10,
      background: rgba(CMD, 0.1), border: `2px solid ${rgba(CMD, 0.55)}`}}>
      {prompt ? <span style={{color: rgba(CMD, 0.55)}}>{'› '}</span> : null}{text.slice(0, n)}<span style={{opacity: 0}}>{text.slice(n)}</span>
    </div>
  );
};

/** A goal-status chip placed on the board, appearing on a cue (optionally flipping status later). */
export const ChipAt: React.FC<{x: number; y: number; name?: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K}> =
  ({x, y, name = '', status, from, flip, at = 0, d = 0, size = 26, out}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}>
      <GoalChip name={name} status={status} from={from} at={flip} size={size} />
    </In>
  );

/** Tag for a task copied from the source. */
export const Ex: React.FC<{x: number; y: number; at?: K; d?: number}> = ({x, y, at, d}) => <Illus x={x} y={y} at={at as any} d={d} t="example from Why3's reference" />;

/** Typed reveal of a string over `dur` frames from a cue. */
export const useType = () => {
  const S = useS();
  return (s: string, k: K, d = 0, cps = 1) => s.slice(0, Math.ceil(s.length * S.lin(k, Math.max(6, s.length * cps), d)));
};

/** A bump that rises on a cue and settles part-way: 0 -> 1 -> rest. */
export const useBump = () => {
  const S = useS();
  return (k: K, rest = 0.35, d = 0) => {
    if (!S.on(k, d)) return 0;
    const t = S.f - S.at(k, d);
    return interpolate(t, [0, 8, 22], [0, 1, rest], CL);
  };
};

const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t))).join(',')})`;
};

// ---- the fan of six paint chips (recurring: S0-2, called back in S7-1) --------------------------
/** A paint-chip fan pinned at (px, py). ang[i] is each chip's angle in degrees (0 = straight up);
    lift[i] pushes a chip out along its own axis. */
export const PaintFan: React.FC<{px: number; py: number; ang: number[]; r0?: number; len?: number; cw?: number; lift?: number[]; o?: number[]; names?: boolean}> =
  ({px, py, ang, r0 = 70, len = 360, cw: chipW = 132, lift = [], o = [], names = true}) => (
    <>
      {FAMS.map((f, i) => {
        const a = ang[i] ?? 0, L = lift[i] ?? 0;
        return (
          <div key={f} style={{position: 'absolute', left: px - chipW / 2, top: py - r0 - len - L, width: chipW, height: len, transformOrigin: `${chipW / 2}px ${len + r0 + L}px`,
            transform: `rotate(${a}deg)`, opacity: o[i] ?? 1, borderRadius: 10, background: '#f4efe4', boxShadow: '0 10px 24px rgba(0,0,0,0.5)', border: '2px solid #d9d0bd', color: '#1b1a17'}}>
            <div style={{position: 'absolute', left: 8, right: 8, top: 8, height: len * 0.68, borderRadius: 6, background: FAM[f].c}} />
            {names ? <div style={{position: 'absolute', left: chipW / 2 - len * 0.32, top: 8 + len * 0.34 - 18, width: len * 0.64, height: 36, transform: `rotate(${i < 3 ? 90 : -90}deg)`, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 27, lineHeight: '36px', color: '#1b1a17'}}>{FAM[f].name}</div> : null}
            <div style={{position: 'absolute', left: chipW / 2 - 9, top: len - 26, width: 18, height: 18, borderRadius: 9, background: '#9a8f78', opacity: 0.4}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: px - 20, top: py - r0 - 20, width: 40, height: 40, borderRadius: 20, background: 'radial-gradient(circle at 35% 35%, #f1e6c8, #8a7a55)', border: '3px solid #5a4d33'}} />
    </>
  );

/** Enlarge a block of content around a fixed corner, to fill the board. */
export const Zoom: React.FC<{k: number; x?: number; y?: number; children?: React.ReactNode}> = ({k, x = 100, y = 240, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: `${x}px ${y}px`, color: C.text}}>{children}</div>
);

/** Top of row i inside a TaskCard with n hypotheses. */
export const rowTop = (i: number, n: number, s: number, pad = 22) => 2 + pad * 0.8 + i * s * 1.42 + (i >= n ? s * 0.36 + 2 : 0);

/** A stretch of a line that turns from one text into another: width follows t, text swaps at the end. */
export const Slot: React.FC<{a: string; b: string; t: number; s: number; c?: string; show?: number}> = ({a, b, t, s, c, show}) => (
  <span style={{position: 'relative', display: 'inline-block', height: s * 1.42, verticalAlign: 'top', width: cw(s) * lerp(a.length, b.length, t), whiteSpace: 'pre'}}>
    <span style={{position: 'absolute', left: 0, top: 0, opacity: 1 - clamp01(t * 2.5)}}>{pw(a)}</span>
    <span style={{position: 'absolute', left: 0, top: 0, opacity: show ?? (t >= 0.98 ? 1 : 0), color: c}}>{c ? b : pw(b)}</span>
  </span>
);
