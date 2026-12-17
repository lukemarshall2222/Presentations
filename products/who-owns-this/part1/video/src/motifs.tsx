// Scene helpers for One Owner at a Time. The series cards live in rustkit.tsx (shared, unchanged); this file
// adds the memory diagram (recurring 4), a compiler-message card with per-line cues, and the moving-house props.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import {R, monoStack} from './palette';
import {RustCard, RustCardProps, paintRust, paintRustc, ADV, LH} from './rustkit';
export {Fx, Illus} from './fx';

type K = string | number;
const PAD_X = 32, PAD_Y = 22;

/** Fade-in (and optional fade-out) amount for a key. */
export const useFade = () => {
  const S = useS();
  return (at: K, out?: K, dur = 12) => {
    if (!S.on(at)) return 0;
    const i = S.ease(at, dur);
    return out === undefined ? i : i * (1 - S.lin(out, 10));
  };
};

/** A placed label. */
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 30, w, center, o = 1, mono, wt = 600, style, children}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);

/** Inline mono, coloured as code. */
export const Rs: React.FC<{t: string}> = ({t}) => <span style={{fontFamily: monoStack(MONO), whiteSpace: 'pre'}}>{paintRust(t)}</span>;
/** Inline mono in one colour. */
export const Mo: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.gold, children}) => <span style={{fontFamily: monoStack(MONO), color: c, fontSize: '0.92em', whiteSpace: 'pre'}}>{children}</span>;

/** The Rust code card with this video's orange edge. */
export const Code: React.FC<RustCardProps> = (p) => <RustCard border={C.orange} {...p} />;

/** An underline under a column range of a code card line (sits below the text, never over it). */
export const Under: React.FC<{g: {lineTop: (i: number) => number; colX: (c: number) => number; lh: number; cw: number}; line: number; from: number; to: number; at: K; d?: number; out?: K; c?: string; w?: number; o?: number}> = ({g, line, from, to, at, d = 0, out, c = C.red, w = 4, o = 1}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 12, d) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  const x0 = g.colX(from), x1 = g.colX(to);
  return <div style={{position: 'absolute', left: x0, top: g.lineTop(line) + g.lh - 7, width: (x1 - x0) * p, height: w, borderRadius: w, background: c, opacity: o}} />;
};

// ------------------------------------------------------------------------------------------ memory diagram
export const ENTRY_W = 340, ENTRY_HEAD = 54, ENTRY_ROW = 56;
export type Row = [string, string];
export const STRING_ROWS: Row[] = [['ptr', '•'], ['len', '5'], ['capacity', '5']];
/** Where an entry's pointer dot sits. */
export const ptrAt = (x: number, y: number, w = ENTRY_W, row = 0) => ({x: x + w - 34, y: y + ENTRY_HEAD + row * ENTRY_ROW + ENTRY_ROW / 2});
export const entryH = (n: number) => ENTRY_HEAD + n * ENTRY_ROW + 6;

/** A stack entry, drawn as a removal-box label: a gold header with the name, then ruled fields. */
export const Entry: React.FC<{x: number; y: number; name: React.ReactNode; rows?: Row[]; w?: number; o?: number; rowO?: number[]; glow?: number[]; dimRows?: number[];
  dead?: number; ok?: number; scale?: number; color?: string; notes?: {t: string; o: number}[]; style?: React.CSSProperties}> =
  ({x, y, name, notes = [], rows = STRING_ROWS, w = ENTRY_W, o = 1, rowO, glow = [], dimRows = [], dead = 0, ok = 0, scale = 1, color = C.gold, style}) => {
    if (o <= 0) return null;
    const col = interpolate(dead, [0, 1], [0, 1], CL) > 0.5 ? C.slate : color;
    const edge = dead > 0 ? (dead > 0.5 ? C.red : color) : ok > 0 ? C.green : color;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: entryH(rows.length), opacity: o * (1 - 0.45 * dead), transform: `scale(${scale})`, transformOrigin: 'top left', ...style}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(edge, 0.85)}`,
          boxShadow: ok > 0 ? `0 0 ${24 * ok}px ${rgba(C.green, 0.55 * ok)}` : '0 14px 30px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: ENTRY_HEAD, borderRadius: '12px 12px 0 0', background: rgba(col, 0.2), borderBottom: `2px solid ${rgba(col, 0.6)}`,
          display: 'flex', alignItems: 'center', paddingLeft: 20, boxSizing: 'border-box', fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: col}}>{name}</div>
        {rows.map(([k, v], i) => {
          const ro = rowO ? rowO[i] ?? 1 : 1;
          const gl = glow[i] ?? 0, dm = dimRows[i] ?? 0;
          return (
            <div key={i} style={{position: 'absolute', left: 8, right: 8, top: ENTRY_HEAD + i * ENTRY_ROW + 3, height: ENTRY_ROW - 6, borderRadius: 8, opacity: ro * (1 - 0.65 * dm),
              background: gl > 0 ? rgba(C.gold, 0.22 * gl) : 'transparent', borderBottom: i < rows.length - 1 ? `1.5px solid ${rgba(C.slate, 0.3)}` : undefined,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px 0 14px', boxSizing: 'border-box', fontFamily: monoStack(MONO), fontSize: 28}}>
              <span style={{color: C.dim}}>{k}{notes[i] && notes[i].o > 0 ? <span style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', marginLeft: 18, opacity: notes[i].o, color: C.dim}}>{notes[i].t}</span> : null}</span>
              <span style={{color: dead > 0.5 ? C.slate : (k === 'ptr' ? C.blue : C.gold), fontWeight: 700, fontSize: k === 'ptr' ? 36 : 28}}>{v}</span>
            </div>
          );
        })}
      </div>
    );
  };

export const cellX = (x: number, i: number, cell = 84, gap = 8) => x + i * (cell + gap);
/** Heap bytes: blue cells with letters (indices optional above). */
export const Heap: React.FC<{x: number; y: number; chars: string[]; cell?: number; gap?: number; o?: number; idx?: number; lit?: number[]; cellO?: number[]; dim?: number; color?: string; dashed?: boolean; fs?: number; style?: React.CSSProperties}> =
  ({x, y, chars, cell = 84, gap = 8, o = 1, idx = 0, lit = [], cellO, dim = 0, color = C.blue, dashed, fs, style}) => {
    if (o <= 0) return null;
    const col = dim > 0.5 ? C.slate : color;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: o, ...style}}>
        {chars.map((ch, i) => {
          const co = cellO ? cellO[i] ?? 1 : 1;
          if (co <= 0) return null;
          const l = lit[i] ?? 0;
          return (
            <React.Fragment key={i}>
              {idx > 0 ? <div style={{position: 'absolute', left: i * (cell + gap), top: -40, width: cell, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 24, color: C.dim, opacity: idx}}>{i}</div> : null}
              <div style={{position: 'absolute', left: i * (cell + gap), top: 0, width: cell, height: cell, borderRadius: 10, boxSizing: 'border-box', opacity: co * (1 - 0.45 * dim),
                background: rgba(col, 0.14 + 0.3 * l), border: `${dashed ? 2.5 : 3}px ${dashed ? 'dashed' : 'solid'} ${rgba(col, 0.85)}`,
                boxShadow: l > 0 ? `0 0 ${22 * l}px ${rgba(col, 0.7 * l)}` : undefined,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: fs ?? cell * 0.48, fontWeight: 700, color: dim > 0.5 ? C.slate : (dashed ? rgba(C.blue, 0.8) : C.text), whiteSpace: 'pre'}}>{ch}</div>
            </React.Fragment>
          );
        })}
      </div>
    );
  };
export const HELLO = ['h', 'e', 'l', 'l', 'o'];

/** A closing brace as a large glyph. */
export const Brace: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; glow?: number}> = ({x, y, s = 90, c = C.text, o = 1, glow = 0}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: c, opacity: o, lineHeight: 1, textShadow: glow > 0 ? `0 0 ${30 * glow}px ${rgba(c, 0.9 * glow)}` : undefined}}>{'}'}</div>
);

/** A green tick or red cross that pops in. */
export const Tick: React.FC<{x: number; y: number; at: K; d?: number; s?: number; cross?: boolean; o?: number}> = ({x, y, at, d = 0, s = 44, cross, o = 1}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: s, fontWeight: 900, color: cross ? C.red : C.green, lineHeight: 1, transform: `scale(${p})`, opacity: o}}>{cross ? '✗' : '✓'}</div>;
};

/** A key ring (illustration): a split ring with two keys, hanging from its top point at (x, y). */
export const KeyRing: React.FC<{x: number; y: number; rot?: number; s?: number; o?: number; c?: string}> = ({x, y, rot = 0, s = 1, o = 1, c = C.gold}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={18} stroke={C.slate} strokeWidth={3} />
      <circle cx={0} cy={36} r={18} fill="none" stroke={C.slate} strokeWidth={4} />
      <g transform="translate(-6,50) rotate(18)">
        <rect x={-9} y={0} width={18} height={50} rx={4} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
        <circle cx={0} cy={0} r={13} fill={C.bg} stroke={c} strokeWidth={3} />
        <path d="M9,30 h8 M9,40 h12" stroke={c} strokeWidth={3} />
      </g>
      <g transform="translate(8,50) rotate(-22)">
        <rect x={-8} y={0} width={16} height={42} rx={4} fill={rgba(C.text, 0.12)} stroke={C.text} strokeWidth={2.5} />
        <circle cx={0} cy={0} r={11} fill={C.bg} stroke={C.text} strokeWidth={2.5} />
        <path d="M8,26 h8 M8,34 h6" stroke={C.text} strokeWidth={2.5} />
      </g>
    </g>
  </svg>
);

// ------------------------------------------------------------------------------------------ compiler message
/** rustc's message, coloured as rustkit's CompilerMessage colours it, with a cue per line (lineAt). */
export const msgW = (text: string, s: number) => Math.round(Math.max(...text.split('\n').map(l => l.length)) * s * ADV + 2 * PAD_X + 8);
export const msgH = (text: string, s: number) => 2 * PAD_Y + text.split('\n').length * s * LH;
export const RustcCard: React.FC<{text: string; x: number; y: number; s?: number; at?: K; lineAt?: K[]; stagger?: number; out?: K; w?: number; children?: React.ReactNode}> = ({text, x, y, s = 26, at = 0, lineAt, stagger = 4, out, w, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const L = text.split('\n');
  const level = /^\s*warning/.test(L[0]) ? 'warning' : 'error';
  const col = level === 'error' ? R.err : R.warn;
  const sp = S.sp(at);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w ?? msgW(text, s), height: msgH(text, s), opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 40}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(col, 0.45)}`, borderLeft: `6px solid ${col}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      {L.map((l, i) => {
        const f0 = lineAt ? S.at(lineAt[i] ?? at) : S.at(at) + i * stagger;
        if (S.f < f0) return null;
        const p = interpolate(S.f, [f0, f0 + 6], [0, 1], CL);
        return (
          <div key={i} style={{position: 'absolute', left: PAD_X, top: PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: p}}>
            {paintRustc(l, level)}
          </div>
        );
      })}
      {children}
    </div>
  );
};

/** Diagonal hatching over a rectangle (plain SVG), for "not valid here". */
export const Hatch: React.FC<{id: string; x: number; y: number; w: number; h: number; o?: number; c?: string}> = ({id, x, y, w, h, o = 1, c = C.slate}) => (
  w <= 0 || h <= 0 || o <= 0 ? null :
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <defs>
      <pattern id={id} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect x={0} y={0} width={3} height={14} fill={rgba(c, 0.5)} />
      </pattern>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
  </svg>
);
