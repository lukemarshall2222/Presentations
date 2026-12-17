// A Window, Not a Copy: this video's own pieces. The cutting-room world: a string's bytes are frames on a strip
// of film (sprocket rails, edge numbers), a slice is an IN and an OUT mark on the original strip, a stack entry
// is a name over its rows. The Rust cards come from rustkit.tsx (shared, unchanged).
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {monoStack} from './palette';
import {paintRust} from './rustkit';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

/** Column range of a substring on one line of a code block (for RustCard hl and rustGeom). */
export const span = (code: string, line: number, sub: string, nth = 0) => {
  const l = code.replace(/^\n/, '').split('\n')[line];
  let i = -1;
  for (let k = 0; k <= nth; k++) i = l.indexOf(sub, i + 1);
  if (i < 0) throw new Error(`span: "${sub}" not on line ${line}: ${l}`);
  return {line, from: i, to: i + sub.length};
};

/** A label that fades in on a key (explicit colour always). */
export const Lab: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; dim?: K; c?: string; s?: number; w?: number; center?: boolean; mono?: boolean; wt?: number; italic?: boolean; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at, d = 0, out, dim, c = C.text, s = 30, w, center, mono, wt = 600, italic, o = 1, style, children}) => {
    const S = useS();
    if (at !== undefined && !S.on(at, d)) return null;
    const a = at === undefined ? 1 : S.ease(at, 12, d);
    const ou = out === undefined ? 1 : 1 - S.lin(out, 8);
    const dm = dim === undefined ? 1 : 1 - 0.6 * S.lin(dim, 10);
    return (
      <div style={{position: 'absolute', left: center && w ? x : x, top: y + (1 - a) * 12, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt,
        fontStyle: italic ? 'italic' : undefined, color: c, whiteSpace: w ? 'normal' : 'nowrap', lineHeight: 1.25, opacity: a * ou * dm * o, ...style}}>{children}</div>
    );
  };

/** Inline painted Rust (colours from rustkit's paintRust). */
export const Rs: React.FC<{t: string; s?: number}> = ({t, s}) => <span style={{fontFamily: monoStack(MONO), whiteSpace: 'pre', fontSize: s, color: C.text}}>{paintRust(t)}</span>;

/** A green tick (or red cross) that pops on a key. */
export const Tick: React.FC<{x: number; y: number; at: K; d?: number; s?: number; color?: string; cross?: boolean; o?: number}> = ({x, y, at, d = 0, s = 44, color, cross, o = 1}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d, {damping: 11});
  const c = color ?? (cross ? C.red : C.green);
  return <div style={{position: 'absolute', left: x, top: y, transform: `scale(${p})`, transformOrigin: '50% 60%', fontFamily: FONT, fontSize: s, fontWeight: 900, color: c, lineHeight: 1, opacity: o}}>{cross ? '✗' : '✓'}</div>;
};

// ------------------------------------------------------------------ the strip of film (recurring 4)
export const RAIL = 24;
export type SG = {x: number; y: number; fw: number; fh: number; n: number; fx: (i: number) => number; cx: (i: number) => number; top: number; bot: number; y1: number; edgeY: number; w: number};
/** Geometry of a strip whose top rail starts at y: frame i spans fx(i)..fx(i)+fw, top..bot. */
export const sg = (x: number, y: number, n: number, fw = 90, fh = 100): SG => ({
  x, y, fw, fh, n, w: n * fw,
  fx: i => x + i * fw, cx: i => x + (i + 0.5) * fw,
  top: y + RAIL, bot: y + RAIL + fh, y1: y + 2 * RAIL + fh, edgeY: y + 2 * RAIL + fh + 34,
});
export type Cell = {t: string; c?: string; fill?: string; stroke?: string; o?: number; w?: number /* in frames */; dy?: number};
/** A strip of film: frames between two sprocket rails. cells: one per frame (a cell may be w frames wide).
    edge: edge numbers under the frames; edgeP(i) gives each number's opacity (0..1). */
export const Strip: React.FC<{g: SG; cells: (Cell | string)[]; s?: number; o?: number; railO?: number; edge?: boolean; edgeP?: (i: number) => number; edgeC?: (i: number) => string; edgeS?: number; railC?: string; frameC?: string; cellBox?: number}> =
  ({g, cells, s = 40, o = 1, railO = 1, edge, edgeP, edgeC, edgeS = 26, railC = C.slate, frameC = C.blue, cellBox = 0}) => {
    const cs = cells.map(c => typeof c === 'string' ? {t: c} as Cell : c);
    const holes: React.ReactNode[] = [];
    const nh = Math.round(g.w / 30);
    for (let k = 0; k < nh; k++) {
      const hx = g.x + 9 + k * 30;
      holes.push(<rect key={'a' + k} x={hx} y={g.y + 7} width={13} height={10} rx={2.5} fill={C.bg} stroke={rgba(railC, 0.55)} strokeWidth={1.5} />);
      holes.push(<rect key={'b' + k} x={hx} y={g.bot + 7} width={13} height={10} rx={2.5} fill={C.bg} stroke={rgba(railC, 0.55)} strokeWidth={1.5} />);
    }
    let col = 0;
    return (
      <g opacity={o}>
        <g opacity={railO}>
          <rect x={g.x} y={g.y} width={g.w} height={g.fh + 2 * RAIL} rx={6} fill={rgba(railC, 0.13)} stroke={rgba(railC, 0.6)} strokeWidth={2} />
          {holes}
        </g>
        {cs.map((c, i) => {
          const w = (c.w ?? 1) * g.fw;
          const x0 = g.fx(col); col += c.w ?? 1;
          const fc = c.stroke ?? frameC;
          return (
            <g key={i} opacity={c.o ?? 1}>
              <rect x={x0 + 5} y={g.top + 5} width={w - 10} height={g.fh - 10} rx={6 + cellBox * 2} fill={c.fill ?? rgba(fc, 0.12)} stroke={rgba(fc, 0.75)} strokeWidth={2.5} />
              <text x={x0 + w / 2} y={g.top + g.fh / 2 + s * 0.36 + (c.dy ?? 0)} textAnchor="middle" fill={c.c ?? C.text} fontFamily={monoStack(MONO)} fontWeight={700} fontSize={s}>{c.t}</text>
            </g>
          );
        })}
        {edge ? Array.from({length: g.n}, (_, i) => {
          const p = edgeP ? edgeP(i) : 1;
          if (p <= 0) return null;
          return <text key={'e' + i} x={g.cx(i)} y={g.edgeY - (1 - p) * 8} textAnchor="middle" fill={edgeC ? edgeC(i) : C.dim} fontFamily={monoStack(MONO)} fontWeight={600} fontSize={edgeS} opacity={p}>{i}</text>;
        }) : null}
      </g>
    );
  };

/** A grease-pencil bracket under (or over) x0..x1, drawn by p (0..1). */
export const Pencil: React.FC<{x0: number; x1: number; y: number; p: number; c?: string; up?: boolean; w?: number; o?: number; depth?: number}> = ({x0, x1, y, p, c = C.text, up, w = 5, o = 1, depth = 18}) => {
  if (p <= 0) return null;
  const dd = up ? -depth : depth;
  const d = `M${x0},${y} q2,${dd * 0.7} 10,${dd} L${x1 - 10},${y + dd + 1.5} q8,${-dd * 0.3} 10,${-dd}`;
  const L = (x1 - x0) + 2 * Math.abs(dd) + 30;
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} opacity={o} />;
};

/** IN / OUT mark: a violet bracket clipped to both rails at x (IN opens right, OUT opens left). */
export const Mark: React.FC<{g: SG; x: number; kind: 'in' | 'out'; p: number; glow?: number; c?: string}> = ({g, x, kind, p, glow = 0, c = C.violet}) => {
  if (p <= 0) return null;
  const t = g.y - 10, b = g.y1 + 10, k = kind === 'in' ? 16 : -16;
  const drop = (1 - p) * -40;
  return (
    <g opacity={Math.min(1, p * 1.5)} transform={`translate(0 ${drop})`}>
      {glow > 0 ? <path d={`M${x + k},${t} L${x},${t} L${x},${b} L${x + k},${b}`} fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={0.28 * glow} /> : null}
      <path d={`M${x + k},${t} L${x},${t} L${x},${b} L${x + k},${b}`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <text x={x + k * 0.4} y={t - 10} textAnchor={kind === 'in' ? 'start' : 'end'} fill={c} fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={1.5}>{kind === 'in' ? 'IN' : 'OUT'}</text>
    </g>
  );
};

// ------------------------------------------------------------------ stack entries (memory diagram)
export const ROW_H = 58;
/** A stack entry: the name above, its rows side by side. rowW gives each row's width. */
export const Entry: React.FC<{x: number; y: number; name: string; rows: string[]; rowW?: number[]; color?: string; o?: number; lit?: number[]; litC?: string; s?: number; sub?: string; side?: boolean}> =
  ({x, y, name, rows, rowW, color = C.violet, o = 1, lit = [], litC = C.gold, s = 28, sub, side}) => {
    const ws = rowW ?? rows.map(() => 150);
    let cx = 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
        <div style={side ? {position: 'absolute', right: '100%', marginRight: 16, top: 40, textAlign: 'right', fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color, lineHeight: '29px', whiteSpace: 'nowrap'}
          : {fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color, height: 40, lineHeight: '40px', whiteSpace: 'nowrap'}}>{name}{side && sub ? <br /> : null}{sub ? <span style={{fontFamily: side ? monoStack(MONO) : FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginLeft: side ? 0 : 14}}>{sub}</span> : null}</div>
        {side ? <div style={{height: 40}} /> : null}
        <div style={{position: 'relative', height: ROW_H, width: ws.reduce((a, b) => a + b, 0)}}>
          {rows.map((r, i) => {
            const left = cx; cx += ws[i];
            const on = lit[i] ?? 0;
            return (
              <div key={i} style={{position: 'absolute', left, top: 0, width: ws[i], height: ROW_H, boxSizing: 'border-box', border: `2.5px solid ${rgba(color, 0.85)}`, borderLeftWidth: i ? 0 : 2.5,
                borderRadius: i === 0 ? '10px 0 0 10px' : i === rows.length - 1 ? '0 10px 10px 0' : 0, background: on > 0 ? rgba(litC, 0.12 + 0.2 * on) : rgba(color, 0.1),
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 600, color: on > 0.5 ? litC : C.text, whiteSpace: 'nowrap'}}>{r}</div>
            );
          })}
        </div>
      </div>
    );
  };
/** Where an Entry's row i sits: its centre x and the row's mid y. */
export const entryRow = (x: number, y: number, i: number, rowW: number[] = [150, 150, 150]) => {
  let l = x; for (let k = 0; k < i; k++) l += rowW[k];
  return {cx: l + rowW[i] / 2, l, r: l + rowW[i], y: y + 40 + ROW_H / 2, top: y + 40, bot: y + 40 + ROW_H};
};

/** A plain card box (question cards, notes, cut-list card). */
export const Panel: React.FC<{x: number; y: number; w: number; h?: number; c?: string; o?: number; soft?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, c = C.gold, o = 1, soft = 0.1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 18, background: rgba(c, soft), border: `2.5px solid ${rgba(c, 0.85)}`, padding: '18px 26px', opacity: o, color: C.text, fontFamily: FONT, ...style}}>{children}</div>
);
