// Part-local helpers for Reshape the Task (not a scene module): the task sheet, the branch with its sap,
// labels, typed command strips.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from '../kit';
import {W, Code, GoalChip, type Status} from '../series';
export {W, Code, GoalChip, Fx, Illus, Verdict, type Status} from '../series';
export {interpolate, CL};

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export type P2 = [number, number];

/** The five families of move (plus hiding), each with its knot accent. */
export const FAM = {split: C.teal, ctx: C.blue, back: C.violet, fwd: C.amber, cases: '#ff7aa8', hide: C.gold, none: C.slate};

/** A label that fades in on a cue (and out on another). */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; mono?: boolean; o?: number; italic?: boolean; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, c = C.text, s = 28, w = 700, center, right, mono, o = 1, italic, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    return <div style={{position: 'absolute', left: center ? x - 700 : right ? x - 1400 : x, top: y, width: center || right ? 1400 : undefined, textAlign: center ? 'center' : right ? 'right' : undefined,
      opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap', fontStyle: italic ? 'italic' : undefined}}>{children}</div>;
  };

/** Plain text with an explicit colour (raw divs default to black). */
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w = 700, mono, o = 1, center, width, style, children}) => (
    <div style={{position: 'absolute', left: center ? x - (width || 600) / 2 : x, top: y, width: center ? width || 600 : width, textAlign: center ? 'center' : undefined, opacity: o, color: c,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2, ...style}}>{children}</div>
  );

/** One line of WhyML (or other code), coloured by the series' Code card but with no card around it. */
export const CodeLine: React.FC<{t: string; s?: number; lang?: any; x?: number; y?: number; o?: number; style?: React.CSSProperties}> = ({t, s = 26, lang = 'whyml', x, y, o = 1, style}) => (
  <div style={{position: x === undefined ? 'relative' : 'absolute', left: x, top: y, opacity: o, color: C.text, ...style}}>
    <Code code={t || ' '} lang={lang} size={s} style={{background: 'transparent', border: 'none', padding: 0, borderRadius: 0}} />
  </div>
);

// ---------------------------------------------------------------- the task sheet (recurring)
export const LH = (s: number) => s * 1.38;
export const PADT = 14, PADL = 22, PADB = 20;
export const sheetH = (n: number, s = 26) => PADT + PADB + n * LH(s);
/** Top of line i inside a sheet placed at y. */
export const lineTop = (y: number, s: number, i: number) => y + PADT + i * LH(s);
/** Left of column c inside a sheet placed at x (JetBrains Mono advances 0.6 em). */
export const colX = (x: number, s: number, c: number) => x + PADL + c * s * 0.6;
export type SL = string | {t: string; o?: number; dx?: number; dy?: number; lang?: any};
export type Chip = {name: string; st: Status; from?: Status; at?: K};
/** Why3's printed task as a sheet: a tab with the task's name, every line at the same weight, the goal line at the bottom
    with the series status chip at its right end. */
export const Sheet: React.FC<{x: number; y: number; w: number; lines: SL[]; s?: number; name?: string; tag?: string; chip?: Chip | null; o?: number; edge?: string; glow?: number;
  h?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w, lines, s = 26, name, tag, chip, o = 1, edge, glow = 0, h, children, style}) => {
    if (o <= 0.002) return null;
    const n = lines.length;
    const H = h ?? sheetH(n, s);
    const cs = Math.max(24, Math.round(s * 0.86));
    const chipH = cs * 1.25 + cs * 0.44 + 6;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: H, opacity: o, color: C.text, ...style}}>
        {name ? <div style={{position: 'absolute', left: 16, top: -36, height: 36, boxSizing: 'border-box', padding: '3px 14px 0', borderRadius: '10px 10px 0 0', background: '#1f2950',
          border: `2px solid ${edge ?? '#3a4778'}`, borderBottom: 'none', fontFamily: MONO, fontSize: 24, color: C.slate, whiteSpace: 'nowrap'}}>{name}</div> : null}
        {tag ? <div style={{position: 'absolute', right: 6, top: -34, fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, whiteSpace: 'nowrap'}}>{tag}</div> : null}
        <div style={{position: 'absolute', inset: 0, borderRadius: '8px 26px 8px 8px', background: 'linear-gradient(180deg, #1a2346, #141b38)', border: `2px solid ${edge ?? '#3a4778'}`,
          boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(W.proved, 0.6 * glow)}, 0 14px 34px rgba(0,0,0,0.45)` : '0 14px 34px rgba(0,0,0,0.45)'}} />
        {/* folded corner */}
        <div style={{position: 'absolute', right: 0, top: 0, width: 0, height: 0, borderTop: `22px solid ${C.bg}`, borderLeft: '22px solid #2c3866'}} />
        {lines.map((l, i) => {
          const L = typeof l === 'string' ? {t: l} : l;
          if (L.o !== undefined && L.o <= 0.002) return null;
          return <CodeLine key={i} t={L.t} s={s} lang={L.lang} x={PADL + (L.dx ?? 0)} y={PADT + i * LH(s) + (L.dy ?? 0)} o={L.o ?? 1} />;
        })}
        {chip ? <div style={{position: 'absolute', right: 12, top: PADT + (n - 1) * LH(s) + LH(s) / 2 - chipH / 2}}>
          <GoalChip name={chip.name} status={chip.st} from={chip.from} at={chip.at} size={cs} />
        </div> : null}
        {children}
      </div>
    );
  };

// ---------------------------------------------------------------- the branch, with its knot and sap (recurring)
const stemD = (a: P2, b: P2) => `M${a[0]},${a[1]} C${a[0]},${(a[1] + b[1]) / 2} ${b[0]},${(a[1] + b[1]) / 2} ${b[0]},${b[1]}`;
const kidD = (k: P2, c: P2, side: boolean) => {
  return side ? `M${k[0]},${k[1]} C${k[0]},${c[1]} ${(k[0] + c[0]) / 2},${c[1]} ${c[0]},${c[1]}`
    : `M${k[0]},${k[1]} C${k[0]},${k[1] + (c[1] - k[1]) * 0.55} ${c[0]},${k[1] + (c[1] - k[1]) * 0.35} ${c[0]},${c[1]}`;
};
const kidR = (k: P2, c: P2, side: boolean) => {
  return side ? `M${c[0]},${c[1]} C${(k[0] + c[0]) / 2},${c[1]} ${k[0]},${c[1]} ${k[0]},${k[1]}`
    : `M${c[0]},${c[1]} C${c[0]},${k[1] + (c[1] - k[1]) * 0.35} ${k[0]},${k[1] + (c[1] - k[1]) * 0.55} ${k[0]},${k[1]}`;
};
export const BARK = '#7d6b57';
/** SVG part of a branch: the stem from a parent's goal line down to the knot, the twigs to each child, and green sap.
    grow: 0..1 draws the stem then the twigs; sap[i]: 0..1 fills child i's twig upward; up: 0..1 fills the stem up to the parent. */
export const BranchG: React.FC<{p: P2; k: P2; kids: P2[]; grow?: number; sap?: number[]; up?: number; o?: number; w?: number; side?: boolean}> = ({p, k, kids, grow = 1, sap = [], up = 0, o = 1, w = 7, side = false}) => {
  const g1 = clamp01(grow * 2), g2 = clamp01(grow * 2 - 1);
  return (
    <g opacity={o}>
      {g1 > 0 ? <path d={stemD(p, k)} fill="none" stroke={BARK} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={`${g1} 1`} /> : null}
      {g2 > 0 ? kids.map((c, i) => <path key={i} d={kidD(k, c, side)} fill="none" stroke={BARK} strokeWidth={w - 1} strokeLinecap="round" pathLength={1} strokeDasharray={`${g2} 1`} />) : null}
      {kids.map((c, i) => (sap[i] ?? 0) > 0 ? <path key={'s' + i} d={kidR(k, c, side)} fill="none" stroke={W.proved} strokeWidth={w - 2} strokeLinecap="round" pathLength={1} strokeDasharray={`${sap[i]} 1`} /> : null)}
      {up > 0 ? <path d={stemD(k, p)} fill="none" stroke={W.proved} strokeWidth={w - 1} strokeLinecap="round" pathLength={1} strokeDasharray={`${up} 1`} /> : null}
    </g>
  );
};
/** The knot: a small node labelled in mono with the transformation just applied, in its family's accent. */
export const Knot: React.FC<{k: P2; label: string; c?: string; o?: number; s?: number; sap?: number; scale?: number}> = ({k, label, c = FAM.split, o = 1, s = 24, sap = 0, scale = 1}) => o <= 0.002 ? null : (
  <div style={{position: 'absolute', left: k[0], top: k[1], transform: `translate(-50%, -50%) scale(${scale})`, opacity: o, color: C.text}}>
    <div style={{padding: '4px 16px', borderRadius: 999, background: sap > 0 ? `linear-gradient(0deg, ${rgba(W.proved, 0.55)} ${sap * 100}%, #0f1530 ${sap * 100}%)` : '#0f1530',
      border: `3px solid ${c}`, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', boxShadow: `0 0 18px ${rgba(c, 0.35)}`}}>{label}</div>
  </div>
);

/** Characters of `text` typed since cue `at`, at `cps` characters a second. */
export const typed = (S: ReturnType<typeof useS>, at: K, text: string, cps = 38, d = 0) => {
  if (!S.on(at, d)) return '';
  const n = Math.floor(((S.f - S.at(at, d)) / 30) * cps);
  return text.slice(0, Math.max(0, n));
};

/** The IDE's text command field as a strip: a command typed in on a cue. */
export const Field: React.FC<{x: number; y: number; w: number; text: string; at?: K; d?: number; s?: number; cps?: number; o?: number; label?: string; caret?: boolean}> =
  ({x, y, w, text, at = 0, d = 0, s = 28, cps = 34, o = 1, label, caret = true}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const t = typed(S, at, text, cps, d);
    const blink = caret && Math.floor((S.f - S.at(at, d)) / 15) % 2 === 0;
    return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o * S.lin(at, 6, d), color: C.text}}>
      {label ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 6}}>{label}</div> : null}
      <div style={{border: `2px solid ${C.blue}`, borderRadius: 12, background: '#070b17', padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 12}}>
        <span style={{fontFamily: MONO, fontSize: s, color: C.blue}}>›</span>
        <Code code={t + (t.length < text.length || blink ? '▌' : ' ')} lang="plain" size={s} style={{background: 'transparent', border: 'none', padding: 0}} />
      </div>
    </div>;
  };

/** A small tile standing for a whole task (used where full sheets would not fit). */
export const Tile: React.FC<{x: number; y: number; st: Status; w?: number; label?: string; o?: number}> = ({x, y, st, w = 120, label, o = 1}) => {
  const col = st === 'proved' ? W.proved : st === 'unknown' ? W.unknown : st === 'invalid' ? W.invalid : st === 'timeout' ? W.timeout : C.line;
  const g = st === 'proved' ? '✓' : st === 'unknown' ? '?' : st === 'invalid' ? '✗' : st === 'timeout' ? '◷' : '·';
  return <div style={{position: 'absolute', left: x - w / 2, top: y - 22, width: w, height: 44, opacity: o, boxSizing: 'border-box', borderRadius: '6px 14px 6px 6px', background: '#1a2346',
    border: `2px solid ${rgba(col, 0.9)}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px 0 12px', color: C.text}}>
    <span style={{fontFamily: MONO, fontSize: 24, color: C.slate}}>{label ?? 'task'}</span>
    <span style={{display: 'inline-flex', width: 30, height: 30, borderRadius: 15, background: col, color: C.bg, alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 24}}>{g}</span>
  </div>;
};
