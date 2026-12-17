// Pieces shared by Part 1's scenes: the five forms of the heap (S0002, S0401), the replace animation (S0105),
// word lookup, the pause-beat question card.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {HeapTree, ModShape, Disc, treePos, ez, lerp, clamp01, Pos, Lab, paintSml} from '../motifs';
import {T0, IntH, StrH, MaxH, fill, L, show} from '../heap';
import type {Tree, InsStep} from '../heap';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** Scene-local frame of the nth occurrence (0-based) of an exact spoken word (punctuation ignored, case-insensitive).
    Exact word comparison by index, so letter-by-letter names can't misfire. */
export const wordF = (id: string, word: string, nth = 0) => {
  let k = 0;
  const want = word.toLowerCase();
  for (const w of TIMING[id].words) {
    if (w.w.toLowerCase().replace(/[^a-z0-9'-]/g, '') === want && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  }
  throw new Error(`${id}: no word "${word}" #${nth}`);
};

// ================================================================ the heap's forms
/** A small copy of the running heap, centred at (cx, cy). */
export const MiniHeap: React.FC<{cx: number; cy: number; o?: number; k?: number; t?: Tree<any>; fmt?: (x: any) => string; color?: string}> = ({cx, cy, o = 1, k = 1, t = T0, fmt, color}) => {
  const w = 130 * k, dy = 52 * k;
  const pos = treePos(t, w, dy, cx - w / 2, cy - dy);
  return <HeapTree t={t} pos={pos} r={17 * k} s={15 * k} o={o} fmt={fmt} color={color} />;
};
/** A curly brace (SVG), drawn in with p. */
const Brace: React.FC<{x: number; y: number; h: number; flip?: boolean; p: number; color?: string}> = ({x, y, h, flip, p, color = C.slate}) => {
  const s = flip ? -1 : 1, w = 26;
  const d = `M${x + s * w},${y} Q${x},${y} ${x},${y + h * 0.12} L${x},${y + h * 0.4} Q${x},${y + h / 2} ${x - s * w},${y + h / 2} Q${x},${y + h / 2} ${x},${y + h * 0.6} L${x},${y + h * 0.88} Q${x},${y + h} ${x + s * w},${y + h}`;
  const len = h * 1.3 + 4 * w;
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><path d={d} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} /></svg>;
};
export type FormKind = 'decls' | 'structure' | 'signature' | 'functor' | 'three';
/** One form of the heap in a slot centred at (cx, cy), w × h. p = how far it has formed (0..1). */
export const Form: React.FC<{kind: FormKind; cx: number; cy: number; w?: number; h?: number; p: number; o?: number; heapO?: number}> = ({kind, cx, cy, w = 300, h = 220, p, o = 1, heapO = 1}) => {
  const x = cx - w / 2, y = cy - h / 2;
  if (kind === 'decls') return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <MiniHeap cx={cx} cy={cy} o={heapO} />
      <Brace x={x + 40} y={y + 20} h={h - 40} p={p} />
      <Brace x={x + w - 40} y={y + 20} h={h - 40} p={p} flip />
    </div>
  );
  if (kind === 'three') {
    // the functor, and three heaps it made: integers, strings, largest-on-top (all computed)
    const tI = T0, tS = StrH.replace('man', StrH.replace('abe', StrH.initHeap(1))[1])[1], tM = fill(MaxH, 2, [3, 9]);
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        <ModShape x={x + 40} y={y + 10} w={w - 80} h={h * 0.3} kind="functor" label="Heap" color={C.violet} p={p} labelS={20} />
        <MiniHeap cx={cx - w * 0.33} cy={cy + h * 0.2} k={0.7} t={tI} o={clamp01(p * 2 - 0.6)} />
        <MiniHeap cx={cx} cy={cy + h * 0.2} k={0.95} t={tS} fmt={(s: string) => s} color={C.teal} o={clamp01(p * 2 - 0.8)} />
        <MiniHeap cx={cx + w * 0.33} cy={cy + h * 0.2} k={0.7} t={tM} color={C.amber} o={clamp01(p * 2 - 1)} />
      </div>
    );
  }
  const color = kind === 'functor' ? C.violet : kind === 'signature' ? C.gold : C.blue;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <ModShape x={x} y={y} w={w} h={h} kind={kind === 'functor' ? 'functor' : kind} color={color} p={kind === 'functor' ? 1 : p} nd={kind === 'functor' ? p : 1} />
      <MiniHeap cx={cx + (kind === 'functor' ? 14 : 0)} cy={cy} o={heapO * (kind === 'signature' ? 0.35 : 1)} />
    </div>
  );
};

// ================================================================ replace, animated
type Ev = {f: number; moves: [string, string][]};
/** Item discs moving through a replace: the old top lifts out to outPos, the new item enters the root and goes down
    the side of the smaller top, each step on its frame. steps come from heap.replaceTrace. */
export const ReplaceAnim: React.FC<{before: Tree<number>; item: number; steps: InsStep<number>[]; pos: Record<string, Pos>; outPos: Pos; f0: number; fSteps: number[]; r?: number; s?: number; o?: number; tagO?: number; outO?: number}> =
  ({before, item, steps, pos, outPos, f0, fSteps, r = 46, s = 36, o = 1, tagO = 1, outO = 1}) => {
    const S = useS();
    // discs: one per slot of `before`, plus the new item
    const items: Record<string, number> = {};
    const walk = (n: Tree<number>, p: string) => { items[p] = n.i; if (n.k === 'N') { walk(n.l, p + 'l'); walk(n.r, p + 'r'); } };
    walk(before, '');
    const discs = [...Object.keys(items).map(p => ({id: p, v: items[p], slot: p})), {id: 'new', v: item, slot: 'top'}];
    const evs: Ev[] = [{f: f0, moves: [['', 'out'], ['top', '']]}];
    steps.forEach((st, k) => { if (st.dir === 'l' || st.dir === 'r') evs.push({f: fSteps[k], moves: [[st.path + st.dir, st.path], [st.path, st.path + st.dir]]}); });
    const where = (slot: string): Pos => slot === 'out' ? outPos : slot === 'top' ? {x: pos[''].x, y: pos[''].y - 150} : pos[slot];
    // slot of each disc after each event; interpolate during the 16 frames after an event
    const at = discs.map(d => {
      let cur = d.slot, from = d.slot, fFrom = -1;
      for (const ev of evs) {
        if (S.f < ev.f) break;
        const mv = ev.moves.find(([a]) => a === cur);
        // the disc at slot a moves to b; check against the slots *before* this event (moves are simultaneous)
        if (mv) { from = cur; cur = mv[1]; fFrom = ev.f; }
      }
      const P = where(cur), Q = where(from);
      const t = fFrom < 0 ? 1 : ez(S, fFrom, 16);
      return {d, x: lerp(Q.x, P.x, t), y: lerp(Q.y, P.y, t), slot: cur};
    });
    const newO = S.f < f0 ? 0 : ez(S, f0, 10);
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        {at.map(({d, x, y, slot}) => <Disc key={d.id} x={x} y={y} r={r} s={s} leaf={slot !== 'out' && slot !== 'top' && !(slot + 'l' in pos)} c={d.id === 'new' ? C.amber : slot === 'out' ? C.teal : C.blue} o={d.id === 'new' ? newO : slot === 'out' ? outO : 1}>{d.v}</Disc>)}
        {steps.map((st, k) => {
          if (st.dir === 'leaf' || st.min === undefined) return null;
          const fk = fSteps[k];
          if (S.f < fk - 14) return null;
          const p = pos[st.path];
          const show = ez(S, fk - 14, 10) * (1 - ez(S, fk + 34, 10)) * tagO;
          const txt = st.dir === 'stop' ? `${st.item} ≤ ${st.min}: stays` : `min = ${st.min}`;
          return <div key={k} style={{position: 'absolute', left: p.x - 150, top: p.y + r + 10, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: st.dir === 'stop' ? C.green : C.gold, opacity: show}}>
            <span style={{background: rgba(C.bg, 0.9), padding: '2px 10px', borderRadius: 8}}>{txt}</span></div>;
        })}
      </div>
    );
  };

// ================================================================ pause beats
/** The question shown during a countdown. */
export const Question: React.FC<{x: number; y: number; w: number; o?: number; children?: React.ReactNode}> = ({x, y, w, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '20px 30px', borderRadius: 20, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.55)}`, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, lineHeight: 1.35}}>
    <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.amber, marginBottom: 6}}>Your turn</div>
    {children}
  </div>
);
export const code = (t: string) => <span style={{fontFamily: MONO, fontSize: '0.9em'}}>{paintSml(t)}</span>;
export {show, IntH, L};
