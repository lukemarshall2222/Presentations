// The chapter's terminal card (Functional Programming in Lean, "Hello, World!", all three parts). Built once in part1 and
// copied byte for byte into part2 and part3: do not edit per part.
//
// A flat card, never a device: a darker ground (#101216), a slate `$` prompt, the command and standard output in
// paper-white, standard error in its own rose band under a small "stderr" label, a line someone types in gold, and the
// exit code as a small chip at the bottom right (green for exit 0, rose otherwise).
//
// Lines are {t, k}: k = 'cmd' (typed after a `$`), 'out' (standard output, the default), 'in' (typed by a person, gold),
// 'err' (standard error; consecutive err lines share one band, with the label above it). A line appears on its own cue
// (at, d), or else follows the line before it (after that line has finished typing) by `stagger` frames.
//
// Geometry: use termG(props) with the same props as the card for pointers: lineTop(i) / lineY(i) are the top and centre of
// line i (0-based, in the order given), colX(c) the left edge of column c (prompts count: a cmd line's text starts at
// column 2), chip the exit chip's box, w and h the card's size.
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {R, monoStack} from './palette';
import {fixW} from './lean';

type K = string | number;
export type TLine = {
  t: string; k?: 'cmd' | 'out' | 'in' | 'err';
  at?: K; d?: number;   // its own cue (otherwise it follows the line before)
  type?: number;        // frames to type it (cmd and in lines are typed; default from the length)
  c?: string;           // colour override for the text
  dim?: K;              // dims from this cue on
};
export type Exit = number | {v: number; at?: K; d?: number}[];
export type TermProps = {
  x: number; y: number; w?: number /* default: fitted to the longest line */; s?: number;
  at?: K; d?: number; out?: K; title?: string;
  lines: (TLine | string)[]; stagger?: number;
  rows?: number;                                  // reserve room for this many line rows (default: all lines)
  exit?: Exit; exitAt?: K;                        // the chip: one code, or a list that changes on cues
  caret?: {at: K; until?: K; line: number; col?: number}; // a blinking block at a line and column
  style?: React.CSSProperties; children?: React.ReactNode;
};

const ADV = 0.6, LH = 1.5, PAD_X = 30, PAD_Y = 20, TAB_H = 44;
const LABEL = 0.82; // the stderr label row, in line heights

const norm = (ls: (TLine | string)[]) => ls.map(l => (typeof l === 'string' ? {t: l, k: 'out'} : {k: 'out', ...l}) as TLine & {k: string});

/** Where a terminal card drawn with these props puts its lines, columns and exit chip. */
export const termG = (p: {x: number; y: number; w?: number; s?: number; lines: (TLine | string)[]; rows?: number; exit?: Exit}) => {
  const s = p.s ?? 28, lh = s * LH, cw = s * ADV;
  const L = norm(p.lines);
  const tops: number[] = [];
  const labels: number[] = []; // y of each stderr label (top of its row)
  let yy = p.y + TAB_H + PAD_Y;
  L.forEach((l, i) => {
    if (l.k === 'err' && (i === 0 || L[i - 1].k !== 'err')) { labels.push(yy); yy += lh * LABEL; }
    tops.push(yy); yy += lh;
  });
  const extra = Math.max(0, (p.rows ?? L.length) - L.length) * lh;
  const chipF = Math.max(20, s * 0.72), chipH = Math.round(chipF * 1.75);
  const foot = p.exit === undefined ? 0 : chipH + 12;
  const longest = Math.max(8, ...L.map(l => l.t.length + (l.k === 'cmd' ? 2 : 0)));
  const w = p.w ?? Math.round(longest * cw + 2 * PAD_X + 8);
  const h = Math.round(yy - p.y + extra + PAD_Y + foot);
  const chipW = Math.round(6 * ADV * chipF + chipF * 1.5);
  return {
    s, lh, cw, w, h, tops, labels,
    // rows past the last line (room reserved with rows) continue the grid
    lineTop: (i: number) => (i < tops.length ? tops[i] : yy + (i - tops.length) * lh), lineY: (i: number) => (i < tops.length ? tops[i] : yy + (i - tops.length) * lh) + lh / 2,
    colX: (c: number) => p.x + PAD_X + c * cw,
    chip: {x: p.x + w - chipW - 16, y: p.y + h - chipH - 12, w: chipW, h: chipH, f: chipF},
  };
};

/** The terminal card. */
export const Term: React.FC<TermProps> = (props) => {
  const {x, y, at = 0, d = 0, out, title = 'Terminal', stagger = 5, exit, exitAt, caret, style, children} = props;
  const S = useS();
  if (S.f < S.at(at, d)) return null;
  const g = termG(props);
  const {s, lh, cw} = g;
  const L = norm(props.lines);
  const sp = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  // when each line starts and finishes (typed lines take time)
  const typeDur = (l: TLine) => l.k === 'cmd' ? (l.type ?? Math.max(8, Math.round(l.t.length * 1.3))) : l.k === 'in' ? (l.type ?? Math.max(6, l.t.length * 3)) : 0;
  const starts: number[] = [], ends: number[] = [];
  L.forEach((l, i) => {
    const f0 = l.at !== undefined ? S.at(l.at, l.d ?? 0) : i === 0 ? S.at(at, d) + 6 : ends[i - 1] + stagger;
    starts.push(f0); ends.push(f0 + typeDur(l));
  });
  const mono = monoStack(MONO);
  const row = (i: number, child: React.ReactNode, op: number, extra?: React.CSSProperties) => (
    <div key={i} style={{position: 'absolute', left: PAD_X, top: g.tops[i] - y, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: op, ...extra}}>{child}</div>
  );
  const blockCursor = <span style={{display: 'inline-block', width: cw, height: s * 1.15, verticalAlign: 'middle', marginTop: -s * 0.12, background: rgba(C.text, 0.85)}} />;
  // the exit chip: the latest code whose cue has come
  let code: number | null = null, codeAt = 0;
  if (typeof exit === 'number') { codeAt = exitAt !== undefined ? S.at(exitAt) : (ends[ends.length - 1] ?? S.at(at, d)) + 8; if (S.f >= codeAt) code = exit; }
  else if (Array.isArray(exit)) exit.forEach(e => { const f0 = e.at !== undefined ? S.at(e.at, e.d ?? 0) : (ends[ends.length - 1] ?? 0) + 8; if (S.f >= f0) { code = e.v; codeAt = f0; } });
  const chipP = code === null ? 0 : S.sp(codeAt);
  const chipC = code === 0 ? C.green : C.red;
  // stderr bands: one per run of err lines
  const bands: {top: number; n: number; f0: number}[] = [];
  L.forEach((l, i) => { if (l.k !== 'err') return; if (i === 0 || L[i - 1].k !== 'err') bands.push({top: g.tops[i], n: 1, f0: starts[i]}); else bands[bands.length - 1].n++; });
  return (
    <div style={{position: 'absolute', left: x, top: y, width: g.w, height: g.h, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 30}px)`, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: TAB_H, borderBottom: `1px solid ${rgba(C.slate, 0.2)}`, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18}}>
        {[0, 1, 2].map(k => <div key={k} style={{width: 13, height: 13, borderRadius: 7, background: rgba(C.slate, 0.45)}} />)}
        <div style={{marginLeft: 12, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>{title}</div>
      </div>
      {bands.map((b, k) => {
        if (S.f < b.f0) return null;
        const p = interpolate(S.f, [b.f0, b.f0 + 6], [0, 1], CL);
        return (
          <React.Fragment key={'b' + k}>
            <div style={{position: 'absolute', left: PAD_X, top: b.top - y - lh * LABEL + 2, fontFamily: FONT, fontSize: Math.max(20, s * 0.66), fontStyle: 'italic', fontWeight: 600, color: rgba(C.red, 0.9), opacity: p, lineHeight: `${lh * LABEL - 4}px`}}>stderr</div>
            <div style={{position: 'absolute', left: PAD_X - 14, right: 14, top: b.top - y, height: b.n * lh, borderRadius: 8, background: rgba(C.red, 0.11), borderLeft: `4px solid ${rgba(C.red, 0.85)}`, opacity: p}} />
          </React.Fragment>
        );
      })}
      {L.map((l, i) => {
        const f0 = starts[i];
        if (S.f < f0) return null;
        const dm = l.dim === undefined ? 1 : 1 - 0.6 * S.lin(l.dim, 10);
        if (l.k === 'cmd' || l.k === 'in') {
          const n = Math.floor(l.t.length * interpolate(S.f, [f0, ends[i]], [0, 1], CL));
          const typing = S.f < ends[i];
          const txt = <span style={{color: l.c ?? (l.k === 'in' ? C.gold : C.text)}}>{fixW(l.t.slice(0, n), i)}</span>;
          return row(i, <>{l.k === 'cmd' ? <span style={{color: C.slate, fontWeight: 700}}>$ </span> : null}{txt}{typing ? blockCursor : null}</>, dm);
        }
        const p = interpolate(S.f, [f0, f0 + 6], [0, 1], CL);
        const tick = /^✔/.test(l.t);
        const body = tick ? <><span style={{color: C.green}}>{fixW('✔', i)}</span>{fixW(l.t.slice(1), `${i}r`)}</> : fixW(l.t, i);
        return row(i, body, p * dm, {color: l.c ?? (l.k === 'err' ? C.red : C.text)});
      })}
      {caret && S.on(caret.at) && (caret.until === undefined || !S.on(caret.until)) && Math.floor((S.f - S.at(caret.at)) / 15) % 2 === 0 ? (
        <div style={{position: 'absolute', left: PAD_X + (caret.col ?? 0) * cw, top: g.lineTop(caret.line) - y + (lh - s * 1.15) / 2, width: cw, height: s * 1.15, background: rgba(C.text, 0.85)}} />
      ) : null}
      {code !== null ? (
        <div style={{position: 'absolute', left: g.chip.x - x, top: g.chip.y - y, width: g.chip.w, height: g.chip.h, boxSizing: 'border-box', borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: mono, fontSize: g.chip.f, fontWeight: 700, color: chipC, background: rgba(chipC, 0.14), border: `2px solid ${rgba(chipC, 0.75)}`, opacity: Math.min(1, chipP * 1.5), transform: `scale(${0.8 + 0.2 * chipP})`}}>
          {`exit ${code}`}
        </div>
      ) : null}
      {children}
    </div>
  );
};
