// Pieces shared by Part 2's scenes: word lookup, the pause-beat question card, the hash buckets (recurring,
// S0102–S0302), the build board (recurring, S0601–S0602), and a module box with nested boxes.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {ez, lerp, clamp01, paintSml} from '../motifs';
import {real, NB} from '../symtbl';
import type {Table, Pair} from '../symtbl';
import {buckets} from '../symtbl';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** Scene-local frame of the nth occurrence (0-based) of an exact spoken word (punctuation ignored, case-insensitive). */
export const wordF = (id: string, word: string, nth = 0) => {
  let k = 0;
  const want = word.toLowerCase();
  for (const w of TIMING[id].words) {
    if (w.w.toLowerCase().replace(/[^a-z0-9'-]/g, '') === want && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  }
  throw new Error(`${id}: no word "${word}" #${nth}`);
};

/** The question shown during a countdown. */
export const Question: React.FC<{x: number; y: number; w: number; o?: number; children?: React.ReactNode}> = ({x, y, w, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '20px 30px', borderRadius: 20, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.55)}`, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, lineHeight: 1.35}}>
    <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.amber, marginBottom: 6}}>Your turn</div>
    {children}
  </div>
);
export const code = (t: string, c?: string) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{c ? t : paintSml(t)}</span>;

// ================================================================ the hash buckets
/** A (symbol, value) pair as a chip. */
export const PairChip: React.FC<{x: number; y: number; p: Pair; w?: number; s?: number; o?: number; c?: string; glow?: number}> = ({x, y, p, w = 196, s: s0 = 22, o = 1, c = C.blue, glow = 0}) => {
  // the font shrinks so the symbol and value always fit the chip
  const s = Math.min(s0, (w - 14) / ((p[0].length + 2 + real(p[1]).length + 1) * 0.6 + 0.8));
  return (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: s * 1.8, boxSizing: 'border-box', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: `linear-gradient(${rgba(c, 0.22 + 0.2 * glow)}, ${rgba(c, 0.1 + 0.2 * glow)}), ${C.bg}`, border: `2.5px solid ${rgba(c, 0.85)}`, boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${rgba(c, 0.7)}` : '0 6px 16px rgba(0,0,0,0.35)',
    fontFamily: MONO, fontSize: s, fontWeight: 700, opacity: o, whiteSpace: 'pre', padding: `0 ${s * 0.4}px`}}>
    <span style={{color: C.green}}>"{p[0]}"</span><span style={{color: C.amber}}>{real(p[1])}</span>
  </div>
  );
};
/** An SVG path that draws itself from its start as p goes 0 → 1 (no endpoint lerp, so no loops). */
export const DPath: React.FC<{d: string; p: number; c: string; w?: number; o?: number}> = ({d, p, c, w = 4, o = 1}) =>
  p > 0 ? <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={o} /> : null;
export type BucketGeo = {x: number; y: number; bw: number; gap: number; h: number; chipH: number};
export const bucketGeo = (x: number, y: number, bw = 216, gap = 22, h = 190, chipH = 46): BucketGeo => ({x, y, bw, gap, h, chipH});
/** Top-left of the slot for the k-th pair (front first) of bucket n. */
export const slotXY = (g: BucketGeo, n: number, k: number) => ({x: g.x + n * (g.bw + g.gap) + 10, y: g.y + 12 + k * (g.chipH + 8)});
/** A row of NB buckets, empty. hiB: a bucket to light (colour), with strength hiP. */
export const BucketRow: React.FC<{g: BucketGeo; o?: number; hiB?: number; hiP?: number; hiC?: string; label?: boolean; n?: number}> = ({g, o = 1, hiB = -1, hiP = 0, hiC = C.gold, label = true, n = NB}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {Array.from({length: n}, (_, i) => {
      const lit = i === hiB ? hiP : 0;
      const col = lit > 0 ? hiC : C.slate;
      return (
        <div key={i}>
          <div style={{position: 'absolute', left: g.x + i * (g.bw + g.gap), top: g.y, width: g.bw, height: g.h, boxSizing: 'border-box', borderLeft: `4px solid ${rgba(col, 0.55 + 0.45 * lit)}`, borderRight: `4px solid ${rgba(col, 0.55 + 0.45 * lit)}`, borderBottom: `4px solid ${rgba(col, 0.55 + 0.45 * lit)}`, borderRadius: '0 0 18px 18px', background: rgba(col, 0.04 + 0.1 * lit), boxShadow: lit > 0 ? `0 0 ${30 * lit}px ${rgba(hiC, 0.45)}` : undefined}} />
          {label ? <div style={{position: 'absolute', left: g.x + i * (g.bw + g.gap), top: g.y + g.h + 8, width: g.bw, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: lit > 0 ? hiC : C.dim}}>{i}</div> : null}
        </div>
      );
    })}
  </div>
);
/** The pairs of a table in their buckets. With prev and p, pairs move from their place in prev to their place in t;
    a pair new in t drops in from above its bucket. o(sym) and c(sym) style single pairs. */
export const BucketPairs: React.FC<{g: BucketGeo; t: Table; prev?: Table; p?: number; o?: (s: string) => number; c?: (s: string) => string | undefined; glow?: (s: string) => number}> = ({g, t, prev, p = 1, o, c, glow}) => {
  const where = (tb: Table) => {
    const m: Record<string, {x: number; y: number; pr: Pair}> = {};
    buckets(tb, NB).forEach((l, n) => l.forEach((pr, k) => { m[pr[0]] = {...slotXY(g, n, k), pr}; }));
    return m;
  };
  const now = where(t), before = prev ? where(prev) : now;
  return (
    <>
      {Object.entries(now).map(([s, q]) => {
        const b = before[s];
        const from = b ?? {x: q.x, y: q.y - 150};
        const op = b ? 1 : clamp01(p * 3);
        return <PairChip key={s} x={lerp(from.x, q.x, p)} y={lerp(from.y, q.y, p)} p={q.pr} w={g.bw - 20} s={22} o={op * (o ? o(s) : 1)} c={c?.(s) ?? C.blue} glow={glow?.(s) ?? 0} />;
      })}
    </>
  );
};

// ================================================================ the build board
export type BBlock = {id: string; x: number; y: number; t: string; sub?: string; c?: string; f: number};
export type BWire = {a: string; b: string; f: number};
/** A board of structure blocks (dropped in on frame f) and wires (argument → user). trace: wires to draw thick in a colour. */
export const BuildBoard: React.FC<{blocks: BBlock[]; wires: BWire[]; bw?: number; bh?: number; trace?: {a: string; b: string; c: string; p: number}[]; tint?: Record<string, {c: string; p: number}>; o?: number}> = ({blocks, wires, bw = 250, bh = 92, trace = [], tint = {}, o = 1}) => {
  const S = useS();
  const B = Object.fromEntries(blocks.map(b => [b.id, b]));
  const drop = (b: BBlock) => (S.f < b.f ? 0 : ez(S, b.f, 14));
  const mid = (id: string) => ({x: B[id].x + bw / 2, y: B[id].y + bh / 2});
  const path = (a: string, b: string) => {
    const A = mid(a), Bp = mid(b);
    const y1 = B[a].y + bh, y2 = B[b].y;
    return `M${A.x},${y1} C${A.x},${(y1 + y2) / 2} ${Bp.x},${(y1 + y2) / 2} ${Bp.x},${y2}`;
  };
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {wires.map((w, i) => {
          const p = S.f < w.f ? 0 : ez(S, w.f, 16);
          if (p <= 0) return null;
          return <path key={i} d={path(w.a, w.b)} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={4} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - p)} />;
        })}
        {trace.map((t, i) => t.p > 0 ? <path key={'t' + i} d={path(t.a, t.b)} fill="none" stroke={t.c} strokeWidth={9} strokeLinecap="round" strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - t.p)} /> : null)}
      </svg>
      {blocks.map(b => {
        const d = drop(b);
        if (d <= 0) return null;
        const col = tint[b.id] && tint[b.id].p > 0 ? tint[b.id].c : b.c || C.blue;
        const tp = tint[b.id]?.p ?? 0;
        return (
          <div key={b.id} style={{position: 'absolute', left: b.x, top: b.y - (1 - d) * 60, width: bw, height: bh, opacity: d, boxSizing: 'border-box', borderRadius: 16,
            background: `linear-gradient(${rgba(col, 0.26 + 0.14 * tp)}, ${rgba(col, 0.12 + 0.1 * tp)}), ${C.bg}`, border: `3px solid ${rgba(col, 0.9)}`, boxShadow: tp > 0 ? `0 0 ${34 * tp}px ${rgba(col, 0.6)}` : '0 12px 28px rgba(0,0,0,0.45)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: b.t ? C.text : C.dim}}>{b.t || '(unnamed)'}</div>
            {b.sub ? <div style={{fontFamily: MONO, fontSize: 19, fontWeight: 600, color: C.dim, marginTop: 2}}>{b.sub}</div> : null}
          </div>
        );
      })}
    </div>
  );
};

/** A module box with a mono name tab and rows of mono text. */
export const ModBox: React.FC<{x: number; y: number; w: number; h: number; name?: React.ReactNode; c?: string; o?: number; dashed?: boolean; s?: number; children?: React.ReactNode; glow?: number}> = ({x, y, w, h, name, c = C.blue, o = 1, dashed, s = 26, children, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, border: `3.5px ${dashed ? 'dashed' : 'solid'} ${rgba(c, 0.9)}`, background: dashed ? rgba(c, 0.03) : `linear-gradient(${rgba(c, 0.14)}, ${rgba(c, 0.06)}), ${rgba(C.bg, 0.6)}`, boxShadow: glow > 0 ? `0 0 ${30 * glow}px ${rgba(c, 0.6)}` : undefined}}>
    {name !== undefined ? <div style={{position: 'absolute', left: 16, top: -s * 0.78, background: C.bg, padding: '0 10px', fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', borderRadius: 6}}>{name}</div> : null}
    {children}
  </div>
);
