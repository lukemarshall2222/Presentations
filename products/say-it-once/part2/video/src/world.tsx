// Pure and Bind: this video's own drawings and small helpers. The gliding club (the chart legend, the club printer),
// expression trees, value chips, threads between code positions, and a typing helper for code cards.
import React from 'react';
import {C, MONO, FONT, rgba, useS, interpolate, CL} from './kit';
import {fixW, paintLean, leanGeom} from './lean';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (t: number) => { const u = cl01(t); return u * u * (3 - 2 * u); };
export const eo = (t: number) => 1 - Math.pow(1 - cl01(t), 3);
export const mono = MONO;
export const NEVER = 1e9;
/** Mixes two #rrggbb colours. */
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b), u = cl01(t);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`;
};

/** SVG text, centred by default. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; m?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; ls?: number; it?: boolean; children?: React.ReactNode}> =
  ({x, y, s = 28, c = C.text, w = 700, m, a = 'middle', o = 1, ls, it, children}) => (
    <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} fontFamily={m ? MONO : FONT} textAnchor={a} opacity={o} letterSpacing={ls} fontStyle={it ? 'italic' : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
  );

/** Code lines that type on one after another from a frame, `per` frames apart (for LeanCard's lines). */
export const typed = (lines: string[], from: number, per = 5) => lines.map((t, i) => ({t, at: from + i * per}));

/** Inline painted Lean (for chips and labels). */
export const Ln: React.FC<{t: string; s?: number; c?: string; style?: React.CSSProperties}> = ({t, s = 28, c, style}) => (
  <span style={{fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: c ?? C.text, ...style}}>{c ? fixW(t) : paintLean(t, 'ln')}</span>
);

/** A gold string or number chip (a value), centred on (x, y). */
export const ValChip: React.FC<{x: number; y: number; t: React.ReactNode; s?: number; c?: string; o?: number; lit?: number; rot?: number; sc?: number}> =
  ({x, y, t, s = 26, c = C.gold, o = 1, lit = 0, rot = 0, sc = 1}) => (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${sc})`, opacity: o,
      fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: 1.15, color: c, background: `linear-gradient(180deg, ${rgba(c, 0.2)}, ${rgba(c, 0.08)})`,
      border: `2px solid ${rgba(c, 0.75)}`, borderRadius: s * 0.32, padding: `${s * 0.16}px ${s * 0.42}px`, whiteSpace: 'pre',
      boxShadow: `0 8px 18px rgba(0,0,0,0.4)${lit > 0 ? `, 0 0 ${22 * lit}px ${rgba(c, 0.7 * lit)}` : ''}`}}>{t}</div>
  );

/** A thread between two points: a soft curve, drawn on by p (0..1); colour may change along its length from c to c2 (by t2). */
export const Thread: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; c?: string; c2?: string; t2?: number; w?: number; bend?: number; o?: number; dash?: boolean}> =
  ({x1, y1, x2, y2, p = 1, c = C.teal, c2, t2 = 0, w = 4, bend = -60, o = 1, dash}) => {
    const id = React.useId().replace(/:/g, '');
    if (p <= 0) return null;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    const cx = mx - (dy / L) * bend, cy = my + (dx / L) * bend;
    const len = L * 1.15 + Math.abs(bend);
    const k = cl01(t2);
    return (
      <g opacity={o}>
        {c2 ? (
          <defs>
            <linearGradient id={`th${id}`} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
              <stop offset={0} stopColor={c2} /><stop offset={Math.max(0, k - 0.05)} stopColor={c2} /><stop offset={Math.min(1, k + 0.05)} stopColor={c} /><stop offset={1} stopColor={c} />
            </linearGradient>
          </defs>
        ) : null}
        <path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} fill="none" stroke={c2 ? `url(#th${id})` : c} strokeWidth={w} strokeLinecap="round"
          strokeDasharray={dash ? `${w * 2} ${w * 2.2}` : `${len} ${len}`} strokeDashoffset={dash ? 0 : len * (1 - p)} />
        <circle cx={x1} cy={y1} r={w * 1.4} fill={c2 && k > 0 ? c2 : c} opacity={p > 0 ? 1 : 0} />
        {p >= 1 ? <circle cx={x2} cy={y2} r={w * 1.4} fill={c2 && k >= 1 ? c2 : c} /> : null}
      </g>
    );
  };

/** A box drawn round columns a..b (end exclusive) of line n of a LeanCard (uses leanGeom). */
export const codeBox = (g: ReturnType<typeof leanGeom>, n: number, a: number, b: number, pad = 4) =>
  ({x: g.col(a) - pad, y: g.line(n) + 2, w: (b - a) * g.cw + 2 * pad, h: g.lh - 4});

/** A soft highlight box (rounded, coloured) over a code span; o fades it. */
export const SpanBox: React.FC<{g: ReturnType<typeof leanGeom>; n: number; a: number; b: number; c?: string; o?: number; fill?: number; pad?: number}> =
  ({g, n, a, b, c = C.gold, o = 1, fill = 0.14, pad = 4}) => {
    if (o <= 0) return null;
    const r = codeBox(g, n, a, b, pad);
    return <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={8} fill={rgba(c, fill * o)} stroke={c} strokeWidth={2.5} opacity={o} />;
  };

// ------------------------------------------------------------------------------------------ expression trees
export type TNode = {id: string; label: string; kind: 'op' | 'num'; x: number; y: number; kids?: string[]};
/** One tree node: an operator (lilac, a constructor of Arith) or a constant (gold). val shows the value it evaluated to
    (gold) or, with bad, an error (rose). */
export const TreeNode: React.FC<{n: TNode; s?: number; o?: number; sc?: number; val?: React.ReactNode; valP?: number; bad?: number; lit?: number}> =
  ({n, s = 1, o = 1, sc = 1, val, valP = 0, bad = 0, lit = 0}) => {
    const op = n.kind === 'op';
    const w = (op ? 128 : 92) * s, h = 64 * s;
    const col = bad > 0 ? mix(op ? '#b39dff' : '#ffbf5e', '#ff6b6b', bad) : op ? C.violet : C.gold;
    const vShown = valP > 0 && val !== undefined;
    return (
      <div style={{position: 'absolute', left: n.x - w / 2, top: n.y - h / 2, width: w, height: h, opacity: o, transform: `scale(${sc})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: op ? 18 * s : h / 2, background: `linear-gradient(180deg, ${rgba(col, 0.32)}, ${rgba(col, 0.12)})`,
          border: `${3 * s}px solid ${col}`, boxShadow: `0 10px 24px rgba(0,0,0,0.45)${lit > 0 ? `, 0 0 ${26 * lit}px ${rgba(col, 0.8 * lit)}` : ''}`}} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700,
          fontSize: 28 * s, color: col, opacity: vShown ? 1 - valP : 1}}>{n.label}</div>
        {vShown ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800,
          fontSize: 30 * s, color: bad > 0 ? C.red : C.gold, opacity: valP, transform: `scale(${0.7 + 0.3 * valP})`}}>{val}</div> : null}
      </div>
    );
  };
/** The edges of a tree (drawn under its nodes); edge (parent→child) shows by p(id). */
export const TreeEdges: React.FC<{nodes: TNode[]; p?: (childId: string) => number; c?: string; w?: number}> = ({nodes, p = () => 1, c = '#58606e', w = 4}) => {
  const by = Object.fromEntries(nodes.map(n => [n.id, n]));
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {nodes.flatMap(n => (n.kids ?? []).map(k => {
        const ch = by[k], q = cl01(p(k));
        if (q <= 0) return null;
        return <line key={n.id + k} x1={n.x} y1={n.y + 26} x2={lerp(n.x, ch.x, q)} y2={lerp(n.y + 26, ch.y - 26, q)} stroke={c} strokeWidth={w} strokeLinecap="round" />;
      }))}
    </svg>
  );
};

// ------------------------------------------------------------------------------------------ the chart legend (world)
/** The legend of an aeronautical chart: a printed key of symbols, the same on every chart. Drawn at (x, y), w wide.
    header: what is printed in the header row; first: words for the first row (one to a column). p: printing (0..1). */
const SYMS = ['airfield', 'turnpoint', 'ridge', 'airspace', 'glider', 'mast', 'town', 'river'] as const;
const SYM_NAME: Record<(typeof SYMS)[number], string> = {airfield: 'Airfield, grass runway', turnpoint: 'Turnpoint', ridge: 'Ridge line', airspace: 'Controlled airspace', glider: 'Gliding site, winch launch', mast: 'Obstacle (mast)', town: 'Town', river: 'River'};
const INK = '#2c2a26', PAPER = '#efe7d2', PAPER2 = '#e4d9bd', MAG = '#a4457a', CHART_BLUE = '#3f6fae';
export const LegendSymbol: React.FC<{k: (typeof SYMS)[number]; x: number; y: number; s?: number}> = ({k, x, y, s = 1}) => {
  if (k === 'airfield') return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={22} fill="none" stroke={CHART_BLUE} strokeWidth={4} />
      <rect x={-30} y={-5} width={60} height={10} rx={2} fill={CHART_BLUE} transform="rotate(-28)" />
      <circle r={5} fill={PAPER} stroke={CHART_BLUE} strokeWidth={2} />
    </g>
  );
  if (k === 'turnpoint') return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0,-24 L22,14 L-22,14 Z" fill="none" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <circle r={5} fill={INK} cy={2} />
      <circle r={30} fill="none" stroke={MAG} strokeWidth={2} strokeDasharray="5 5" />
    </g>
  );
  if (k === 'ridge') return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-34,8 Q-17,-14 0,-2 T34,-8" fill="none" stroke="#7b5a35" strokeWidth={4} />
      {Array.from({length: 7}, (_, i) => { const t = -30 + i * 10; const yy = 8 - 0.5 * (i < 3 ? 10 * i : 20 - 4 * (i - 3)); return <line key={i} x1={t} y1={yy - 2} x2={t - 3} y2={yy + 12} stroke="#7b5a35" strokeWidth={2.4} />; })}
    </g>
  );
  if (k === 'glider') return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={24} fill="none" stroke={CHART_BLUE} strokeWidth={3} />
      <path d="M-30,-2 Q0,-8 30,-2 L30,1 Q0,-3 -30,1 Z" fill={CHART_BLUE} />
      <path d="M-3,-6 L3,-6 L2,16 L-2,16 Z" fill={CHART_BLUE} />
      <path d="M-9,15 L9,15 L9,18 L-9,18 Z" fill={CHART_BLUE} />
    </g>
  );
  if (k === 'mast') return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0,-26 L12,16 L-12,16 Z" fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <line x1={0} y1={-26} x2={0} y2={16} stroke={INK} strokeWidth={2.5} />
      <circle cy={-26} r={4} fill={MAG} />
      <text x={20} y={14} fontFamily={FONT} fontWeight={700} fontSize={15} fill={INK}>1240</text>
    </g>
  );
  if (k === 'town') return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-28,-10 L-10,-20 L14,-16 L28,0 L18,18 L-8,20 L-26,8 Z" fill="#e8c35a" stroke="#9a7a26" strokeWidth={2} />
      <rect x={-6} y={-6} width={12} height={12} fill="#9a7a26" />
    </g>
  );
  if (k === 'river') return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-34,6 C-22,-12 -10,18 2,0 S24,-12 34,-4" fill="none" stroke={CHART_BLUE} strokeWidth={5} strokeLinecap="round" />
      <path d="M-34,6 C-22,-12 -10,18 2,0 S24,-12 34,-4" fill="none" stroke="#9cc0ea" strokeWidth={2} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-32} y={-22} width={64} height={44} rx={6} fill={rgba(CHART_BLUE, 0.15)} stroke={CHART_BLUE} strokeWidth={3} />
      {Array.from({length: 8}, (_, i) => <line key={i} x1={-32 + i * 8} y1={22} x2={-32 + i * 8 + 10} y2={12} stroke={CHART_BLUE} strokeWidth={2} />)}
      <text y={6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={16} fill={CHART_BLUE}>CTR</text>
    </g>
  );
};

export const Legend: React.FC<{x: number; y: number; w: number; header?: string; first?: string[]; headP?: number; firstP?: number; s?: number; o?: number; rows?: number}> =
  ({x, y, w, header = '', first = [], headP = 1, firstP = 1, s = 1, o = 1, rows = 4}) => {
    const id = React.useId().replace(/:/g, '');
    const HH = 132 * s, R1 = 70 * s, RH = 74 * s;
    const lines = Math.min(rows, 4);
    const h = HH + (first.length ? R1 : 0) + lines * RH + 40 * s;
    const hx = x + 40 * s;
    // printing: the header's letters come in left to right behind a print head
    const nH = Math.round(header.length * cl01(headP));
    const nF = Math.round(first.length * cl01(firstP));
    const headX = lerp(x + 30 * s, x + w - 30 * s, cl01(headP));
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <defs>
            <linearGradient id={`pp${id}`} x1="0" x2="0.3" y1="0" y2="1"><stop offset="0" stopColor={PAPER} /><stop offset="1" stopColor={PAPER2} /></linearGradient>
          </defs>
          <rect x={x + 10 * s} y={y + 16 * s} width={w} height={h} rx={10 * s} fill="#000" opacity={0.45} />
          <rect x={x} y={y} width={w} height={h} rx={10 * s} fill={`url(#pp${id})`} stroke="#b7aa86" strokeWidth={2} />
          {/* a fold line and a faint stain: printed paper */}
          <line x1={x + w * 0.5} y1={y + 4} x2={x + w * 0.5} y2={y + h - 4} stroke="#cdbf9c" strokeWidth={1.5} opacity={0.7} />
          <rect x={x + 14 * s} y={y + 14 * s} width={w - 28 * s} height={h - 28 * s} rx={4 * s} fill="none" stroke={INK} strokeWidth={2.5 * s} />
          <line x1={x + 14 * s} y1={y + HH} x2={x + w - 14 * s} y2={y + HH} stroke={INK} strokeWidth={2.5 * s} />
          {first.length ? <line x1={x + 14 * s} y1={y + HH + R1} x2={x + w - 14 * s} y2={y + HH + R1} stroke={INK} strokeWidth={1.5 * s} /> : null}
          {first.length ? first.map((_, i) => i > 0 ? <line key={i} x1={x + 14 * s + i * (w - 28 * s) / first.length} y1={y + HH + 10 * s} x2={x + 14 * s + i * (w - 28 * s) / first.length} y2={y + HH + R1 - 10 * s} stroke={INK} strokeWidth={1} opacity={0.4} /> : null) : null}
          <text x={x + w - 34 * s} y={y + 44 * s} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={20 * s} fill={INK} letterSpacing={3} opacity={0.75}>LEGEND</text>
          {Array.from({length: rows}, (_, i) => {
            const ry = y + HH + (first.length ? R1 : 0) + 20 * s + (i % 4) * RH + RH / 2;
            const k = SYMS[i % 8];
            const col2 = i >= 4;
            return (
              <g key={i}>
                <LegendSymbol k={k} x={hx + 50 * s + (col2 ? w / 2 : 0)} y={ry} s={s} />
                <text x={hx + 120 * s + (col2 ? w / 2 : 0)} y={ry + 9 * s} fontFamily={FONT} fontWeight={600} fontSize={28 * s} fill={INK}>{SYM_NAME[k]}</text>
                <line x1={hx + 120 * s + (col2 ? w / 2 : 0)} y1={ry + 22 * s} x2={hx + 120 * s + (col2 ? w / 2 : 0) + 360 * s} y2={ry + 22 * s} stroke={INK} strokeWidth={0.8} opacity={0.25} />
              </g>
            );
          })}
          {/* printed text */}
          <text x={hx} y={y + HH * 0.66} fontFamily={FONT} fontWeight={800} fontSize={78 * s} fill={INK} style={{whiteSpace: 'pre'}}>{header.slice(0, nH)}</text>
          {first.map((wd, i) => i < nF ? (
            <text key={i} x={x + 14 * s + (i + 0.5) * (w - 28 * s) / first.length} y={y + HH + R1 * 0.64} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={30 * s} fill={INK}>{wd}</text>
          ) : null)}
          {/* the print head, while printing */}
          {headP > 0 && headP < 1 ? (
            <g transform={`translate(${headX},${y + 20 * s})`}>
              <rect x={-16 * s} y={-30 * s} width={32 * s} height={HH - 20 * s} rx={6 * s} fill="#4a505c" />
              <rect x={-16 * s} y={-30 * s} width={10 * s} height={HH - 20 * s} rx={4 * s} fill="#7c8492" />
              <rect x={-4 * s} y={HH - 54 * s} width={8 * s} height={10 * s} fill={INK} />
            </g>
          ) : null}
        </svg>
      </div>
    );
  };
export const legendHeight = (s = 1, first = true, rows = 4) => 132 * s + (first ? 70 * s : 0) + Math.min(rows, 4) * 74 * s + 40 * s;

// ------------------------------------------------------------------------------------------ the club printer (world)
/** The club's little printer: a box with a slot on top; a paper strip feeds up out of it, one line per entry.
    lines: what is printed so far (oldest at the top of the strip); feed (0..1) animates the newest line rising. */
export const Printer: React.FC<{x: number; y: number; lines: string[]; feed?: number; s?: number; o?: number; busy?: number; title?: string}> =
  ({x, y, lines, feed = 1, s = 1, o = 1, busy = 0, title = 'CLUB PRINTER'}) => {
    const id = React.useId().replace(/:/g, '');
    const W = 300 * s, Hb = 170 * s, LH = 58 * s;
    const sw = 170 * s;
    const n = lines.length;
    const stripH = 40 * s + n * LH - (1 - cl01(feed)) * LH;
    const top = y - stripH;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <defs>
            <linearGradient id={`pb${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d8dbe0" /><stop offset="0.15" stopColor="#b9bec7" /><stop offset="1" stopColor="#7c828d" /></linearGradient>
            <linearGradient id={`pf${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3a404c" /><stop offset="1" stopColor="#22262e" /></linearGradient>
          </defs>
          {/* the strip, coming out of the slot */}
          <rect x={x - sw / 2 + 6 * s} y={top + 8 * s} width={sw} height={stripH} fill="#000" opacity={0.3} />
          <path d={`M${x - sw / 2},${y} L${x - sw / 2},${top + 10 * s} ${Array.from({length: 9}, (_, i) => `L${x - sw / 2 + (i + 0.5) * sw / 9},${top + (i % 2 ? 10 : 0) * s}`).join(' ')} L${x + sw / 2},${top + 10 * s} L${x + sw / 2},${y} Z`} fill="#f3ecd9" stroke="#cbbf9f" strokeWidth={1.5} />
          {lines.map((t, i) => {
            const ly = top + 40 * s + (i + 0.5) * LH;
            return (
              <g key={i}>
                <text x={x} y={ly + 11 * s} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36 * s} fill="#2e2a22">{t}</text>
                <line x1={x - sw / 2 + 14 * s} y1={ly + LH / 2} x2={x + sw / 2 - 14 * s} y2={ly + LH / 2} stroke="#cbbf9f" strokeWidth={1} strokeDasharray="4 5" />
              </g>
            );
          })}
          {/* the box */}
          <rect x={x - W / 2 + 10 * s} y={y + 14 * s} width={W} height={Hb} rx={22 * s} fill="#000" opacity={0.45} />
          <rect x={x - W / 2} y={y - 6 * s} width={W} height={Hb} rx={22 * s} fill={`url(#pb${id})`} stroke="#5d636e" strokeWidth={2} />
          <rect x={x - W / 2 + 16 * s} y={y - 2 * s} width={W - 32 * s} height={8 * s} rx={4 * s} fill="#fff" opacity={0.35} />
          <rect x={x - sw / 2 - 12 * s} y={y - 6 * s} width={sw + 24 * s} height={14 * s} rx={5 * s} fill="#1d2026" />
          <rect x={x - W / 2 + 26 * s} y={y + 40 * s} width={W - 52 * s} height={70 * s} rx={10 * s} fill={`url(#pf${id})`} />
          <text x={x - W / 2 + 44 * s} y={y + 84 * s} fontFamily={FONT} fontWeight={800} fontSize={22 * s} fill="#9aa3b5" letterSpacing={2}>{title}</text>
          <circle cx={x + W / 2 - 50 * s} cy={y + 75 * s} r={10 * s} fill={busy > 0 ? mix('#3a5a3a', '#5fd99a', busy) : '#3a4a3a'} stroke="#1d2026" strokeWidth={2} />
          {busy > 0 ? <circle cx={x + W / 2 - 50 * s} cy={y + 75 * s} r={18 * s} fill={rgba(C.green, 0.25 * busy)} /> : null}
          <rect x={x - W / 2 + 30 * s} y={y + Hb - 20 * s} width={W - 60 * s} height={6 * s} rx={3 * s} fill="#000" opacity={0.2} />
        </svg>
      </div>
    );
  };

/** Fades/slides helper: progress of a cue with a delay, eased. */
export const useP = () => {
  const S = useS();
  return (k: string | number, dur = 20, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
};
export {interpolate, CL};
