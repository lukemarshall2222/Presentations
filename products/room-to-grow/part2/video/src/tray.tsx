// The series' recurring elements for chapter 8: the seed tray (a buffer of numbered cells) and, for Part 2,
// the standings board (a hash map drawn as a tournament board). Both are drawn here once and reused.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {monoStack} from './palette';

type K = string | number;

// ------------------------------------------------------------------------------------------ seed tray
// Colours and shapes match Part 1's seed tray (part1/video/src/tray.tsx) so the series element is identical.
export const TRAY = {body: '#26332c', rim: '#3d5446', cup: '#121815', cupHi: '#1c2520', soil: '#3b2d22'};
export type TrayProps = {
  x: number; y: number; n: number; cw?: number; ch?: number; gap?: number;
  at?: K; d?: number; stagger?: number;          // cells arrive one by one from `at`
  cells?: (i: number) => React.ReactNode;        // what sits in cell i
  lit?: (i: number) => string | undefined;       // a cell's highlight colour
  idx?: boolean; idxAt?: K; idxS?: number;       // zero-based index ticks under the cells
  o?: number; label?: React.ReactNode;           // overall opacity; a small label at the tray's left end
};
/** The seed tray: a dark green plastic tray of recessed square cells. Cell i's left edge is trayX(i). */
export const trayGeom = (x: number, cw = 72, gap = 8) => ({
  cx: (i: number) => x + i * (cw + gap) + cw / 2,
  left: (i: number) => x + i * (cw + gap),
  right: (i: number) => x + i * (cw + gap) + cw,
  edge: (b: number) => x + b * (cw + gap) - gap / 2,   // the boundary before cell b
  width: (n: number) => n * cw + (n - 1) * gap,
});
export const Tray: React.FC<TrayProps> = ({x, y, n, cw = 72, ch = 72, gap = 8, at = 0, d = 0, stagger = 1.2, cells, lit, idx, idxAt, idxS = 20, o = 1, label}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const g = trayGeom(x, cw, gap);
  const W = g.width(n);
  const body = S.ease(at, 16, d);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <div style={{position: 'absolute', left: x - 16, top: y - 16, width: (W + 32) * body, height: ch + 32, borderRadius: 18,
        background: `linear-gradient(180deg, ${TRAY.rim}, ${TRAY.body} 22%, ${TRAY.body})`, border: `2.5px solid ${rgba(C.green, 0.38)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}} />
      {Array.from({length: n}, (_, i) => {
        const p = S.ease(at, 10, d + 4 + i * stagger);
        if (p <= 0) return null;
        const l = lit?.(i);
        const v = cells?.(i);
        const filled = v !== null && v !== undefined && v !== false;
        const r = Math.min(12, cw * 0.17), sh = Math.max(5, Math.round(ch * 0.1));
        return (
          <div key={i} style={{position: 'absolute', left: g.left(i), top: y, width: cw, height: ch, opacity: p}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: r, background: `linear-gradient(180deg, ${TRAY.cup}, ${TRAY.cupHi})`, boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.6)', border: `2px solid ${l ? rgba(l, 0.9) : 'rgba(0,0,0,0.35)'}`}} />
            {l ? <div style={{position: 'absolute', inset: 0, borderRadius: r, background: rgba(l, 0.22)}} /> : null}
            {filled ? <div style={{position: 'absolute', left: Math.round(cw * 0.12), right: Math.round(cw * 0.12), bottom: Math.round(sh * 0.8), height: sh, borderRadius: sh / 2, background: TRAY.soil}} /> : null}
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: filled ? sh : 0, boxSizing: 'border-box',
              fontFamily: monoStack(MONO), fontWeight: 700, color: C.gold, fontSize: Math.min(34, cw * 0.42)}}>{v}</div>
          </div>
        );
      })}
      {idx ? Array.from({length: n}, (_, i) => {
        const a = idxAt ?? at;
        const p = S.ease(a, 8, (idxAt === undefined ? d + 10 : 0) + i * 0.8);
        return <div key={'i' + i} style={{position: 'absolute', left: g.left(i), top: y + ch + 18, width: cw, textAlign: 'center', fontFamily: MONO, fontSize: idxS, color: C.dim, opacity: p}}>{i}</div>;
      }) : null}
      {label ? <div style={{position: 'absolute', left: x - 16, top: y - 56, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', opacity: body}}>{label}</div> : null}
    </div>
  );
};

/** A bracket spanning [x0, x1], ticks pointing at the cells (down when above them, up when below). */
export const Brk: React.FC<{x0: number; x1: number; y: number; p?: number; color?: string; below?: boolean; w?: number; dash?: boolean; tick?: number; label?: React.ReactNode; ls?: number; lc?: string}> =
  ({x0, x1, y, p = 1, color = C.teal, below, w = 4, dash, tick = 14, label, ls = 26, lc}) => {
    if (p <= 0) return null;
    const m = (x0 + x1) / 2, hw = ((x1 - x0) / 2) * p;
    const t = below ? -tick : tick;
    return (
      <>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <path d={`M${m - hw},${y + t} L${m - hw},${y} L${m + hw},${y} L${m + hw},${y + t}`} fill="none" stroke={color} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dash ? '9 8' : undefined} />
        </svg>
        {label !== undefined ? <div style={{position: 'absolute', left: m - 150, width: 300, top: below ? y + 6 : y - ls * 1.5 - 4, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: ls, fontWeight: 700, color: lc ?? color, opacity: interpolate(p, [0.6, 1], [0, 1], CL), lineHeight: 1.3}}>{label}</div> : null}
      </>
    );
  };

// ------------------------------------------------------------------------------------------ standings board
export type SRow = {k: React.ReactNode; v: React.ReactNode; at?: K; d?: number; kc?: string; lit?: K; out?: K};
export type StandingsProps = {
  x: number; y: number; w?: number; at?: K; d?: number; rows: SRow[]; heads?: [string, string];
  rowH?: number; s?: number; split?: number; minRows?: number; title?: string; o?: number;
  valSlot?: (i: number) => React.ReactNode;     // replaces row i's value cell (for an effect wrapper)
};
/** The standings board: a dark tournament board with TEAM and POINTS columns; rows flip in on their cues. */
export const standingsGeom = (x: number, y: number, w = 640, rowH = 78, split = 0.62) => ({
  head: 70, rowTop: (i: number) => y + 70 + 14 + i * (rowH + 10), rowMid: (i: number) => y + 70 + 14 + i * (rowH + 10) + rowH / 2,
  keyX: x + 28, valX: x + w * split, valW: w * (1 - split) - 28, keyW: w * split - 40,
});
export const Standings: React.FC<StandingsProps> = ({x, y, w = 640, at = 0, d = 0, rows, heads = ['TEAM', 'POINTS'], rowH = 78, s = 40, split = 0.62, minRows = 3, title, o = 1, valSlot}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const g = standingsGeom(x, y, w, rowH, split);
  const p = S.sp(at, d);
  const n = Math.max(minRows, rows.length);
  const H = 70 + 14 + n * (rowH + 10) + 14;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, p * 1.5) * o}}>
      <div style={{position: 'absolute', left: x, top: y + (1 - p) * 30, width: w, height: H, borderRadius: 18, background: 'linear-gradient(180deg, #121821, #0c1017)',
        border: `3px solid ${rgba(C.slate, 0.4)}`, boxShadow: '0 22px 50px rgba(0,0,0,0.55), inset 0 0 0 6px rgba(0,0,0,0.35)'}}>
        <div style={{position: 'absolute', left: 28, top: 22, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: C.dim}}>{heads[0]}</div>
        <div style={{position: 'absolute', left: w * split, top: 22, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: C.dim}}>{heads[1]}</div>
        <div style={{position: 'absolute', left: 18, right: 18, top: 66, height: 2, background: rgba(C.slate, 0.35)}} />
        <div style={{position: 'absolute', left: w * split - 22, top: 74, bottom: 14, width: 2, background: rgba(C.slate, 0.2)}} />
        {title ? <div style={{position: 'absolute', right: 24, top: 22, fontFamily: MONO, fontSize: 22, color: rgba(C.teal, 0.8)}}>{title}</div> : null}
      </div>
      {Array.from({length: n}, (_, i) => (
        <div key={'slot' + i} style={{position: 'absolute', left: x + 16, top: g.rowTop(i), width: w - 32, height: rowH, borderRadius: 10, background: rgba('#ffffff', 0.025), border: `1px solid ${rgba(C.slate, 0.12)}`}} />
      ))}
      {rows.map((r, i) => {
        const ra = r.at ?? at;
        if (!S.on(ra, r.d ?? 0)) return null;
        const fl = S.ease(ra, 14, r.d ?? 0);
        const lit = r.lit !== undefined && S.on(r.lit) ? S.lin(r.lit, 8) : 0;
        const out = r.out !== undefined ? 1 - S.lin(r.out, 10) : 1;
        return (
          <div key={i} style={{position: 'absolute', left: x + 16, top: g.rowTop(i), width: w - 32, height: rowH, perspective: 600, opacity: out}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, transformOrigin: '50% 0%', transform: `rotateX(${(1 - fl) * -90}deg)`,
              background: `linear-gradient(180deg, ${rgba(r.kc ?? C.blue, 0.2 + 0.15 * lit)}, ${rgba(r.kc ?? C.blue, 0.08)})`, border: `2px solid ${rgba(r.kc ?? C.blue, 0.5 + 0.4 * lit)}`}}>
              <div style={{position: 'absolute', left: 12, top: 0, height: rowH, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.text}}>{r.k}</div>
              {valSlot ? null : <div style={{position: 'absolute', left: w * split - 16, top: 0, height: rowH, display: 'flex', alignItems: 'center', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: C.gold}}>{r.v}</div>}
            </div>
          </div>
        );
      })}
      {valSlot ? rows.map((_, i) => <React.Fragment key={'v' + i}>{valSlot(i)}</React.Fragment>) : null}
    </div>
  );
};

/** A plain mono word set in gold (literals on screen). */
export const Word: React.FC<{t: string; x: number; y: number; s?: number; c?: string; o?: number; center?: boolean; w?: number; font?: string; style?: React.CSSProperties}> = ({t, x, y, s = 64, c = C.gold, o = 1, center, w, font, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: font ?? monoStack(MONO), fontSize: s, fontWeight: 700, color: c, opacity: o, whiteSpace: 'pre', lineHeight: 1.1, ...style}}>{t}</div>
);

/** Devanagari needs a system font: JetBrains Mono has no Devanagari. */
export const DEVA = '"Kohinoor Devanagari", "Devanagari Sangam MN", "ITF Devanagari", "Noto Sans Devanagari", sans-serif';
