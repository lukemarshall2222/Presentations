// The running mark and the thread-colour tabs: where each thread is, and which thread printed a line.
// Shared by both videos in this folder. Copy unchanged; depends on ./kit and ./rustkit only.
//
// <RunMark geom={rustGeom(x, y, s, title)} color={TH.main} steps={[...]} />
//   geom    the card's geometry. Over the frame: rustGeom(x, y, s, title). As a child of RustCard (moves with the
//           card as it springs in): rustGeom(0, 0, s, title).
//   color   the thread's colour: TH.main (cream), TH.one (orange), TH.two (blue), or any hex.
//   steps   where the thread is, in time order: {at, d?, line, blocked?, move?}. `at` is a cue name or a frame,
//           `d` frames after it, `line` a 0-based code line. `line` may be fractional (2.5 = halfway between lines).
//           The mark pops in at the first step, then eases to each next line in `move` frames (default 7).
//           blocked: true turns the triangle into two upright bars; the next step without it turns them back.
//   out     a cue (with outD) on which the mark fades: the thread has ended.
//   lane    0 = in the card's left gutter (default); 1 = just outside the card's left edge, for a second thread on
//           the same lines; any other number = that many px to the right of the gutter's middle.
//   size    scale of the mark (default 1: about 0.74 of the line's font size high, at least 18 px).
//   ring    0..1: a soft ring around the mark, to point it out.
// loopSteps(from, to, lines, per, opts?)  steps for a thread going round a loop: one line every `per` frames.
// markAt(S, steps)  {line, blocked (0..1), shown (0..1)} at this frame, to aim something else at the mark.
//
// <TermTabs geom={termGeom(x, y, s)} tabs={[{row, color, at?, d?}]} />
//   A small upright tab left of terminal row `row` (row 0 is the `$ command` when there is one), in the colour of the
//   thread that printed it. at/d: when it appears; give the same as the line's. o: opacity (default 1).
//   Inside TerminalCard's children use termGeom(0, 0, s).
import React from 'react';
import {C, useS, interpolate, CL} from './kit';
import type {Geom} from './rustkit';

type K = string | number;
/** Thread colours, the same in both videos: main thread, first and second spawned thread. */
export const TH = {main: C.text, one: C.orange, two: C.blue};
export type Step = {at: K; d?: number; line: number; blocked?: boolean; move?: number};
type SS = {f: number; at: (k?: K, d?: number) => number};

const eio = (t: number) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };

export const markAt = (S: SS, steps: Step[]) => {
  let line = steps[0]?.line ?? 0, blocked = steps[0]?.blocked ? 1 : 0;
  const shown = steps.length ? interpolate(S.f, [S.at(steps[0].at, steps[0].d ?? 0), S.at(steps[0].at, steps[0].d ?? 0) + 7], [0, 1], CL) : 0;
  for (let i = 1; i < steps.length; i++) {
    const f0 = S.at(steps[i].at, steps[i].d ?? 0);
    if (S.f < f0) break;
    const mv = steps[i].move ?? 7;
    line = line + (steps[i].line - line) * eio((S.f - f0) / mv);
    blocked = blocked + ((steps[i].blocked ? 1 : 0) - blocked) * eio((S.f - f0) / 8);
  }
  return {line, blocked, shown};
};

export const loopSteps = (from: number, to: number, lines: number[], per: number, opts: {move?: number; rounds?: number} = {}): Step[] => {
  const out: Step[] = [];
  const n = opts.rounds === undefined ? Infinity : opts.rounds * lines.length;
  for (let i = 0, f = from; f < to && i < n; i++, f += per) out.push({at: f, line: lines[i % lines.length], move: opts.move ?? Math.min(7, Math.max(2, per - 2))});
  return out;
};

export const RunMark: React.FC<{geom: Geom; color?: string; steps: Step[]; out?: K; outD?: number; lane?: number; size?: number; ring?: number; o?: number}> =
  ({geom, color = TH.main, steps, out, outD = 0, lane = 0, size = 1, ring = 0, o = 1}) => {
    const S = useS();
    const m = markAt(S, steps);
    if (m.shown <= 0) return null;
    const gone = out === undefined ? 1 : interpolate(S.f, [S.at(out, outD), S.at(out, outD) + 8], [1, 0], CL);
    if (gone <= 0) return null;
    const h = Math.max(18, (geom.lh / 1.5) * 0.74) * size, w = h * 0.9, b = m.blocked;
    const cx = geom.colX(0) - 16 + (lane === 1 ? -33 : lane), cy = geom.lineY(0) + m.line * geom.lh;
    const box = 4 * h, q = box / 2;
    // triangle: each half shrinks to an upright bar as the thread blocks
    const bw = w * 0.32, L = q - w / 2, Rx = q + w / 2, T = q - h / 2, B = q + h / 2;
    const mid = (p: number, r: number) => p + (r - p) * b;
    const left = `${L},${T} ${mid(q, L + bw)},${mid(q - h / 4, T)} ${mid(q, L + bw)},${mid(q + h / 4, B)} ${L},${B}`;
    const right = `${mid(q - 0.4, Rx - bw)},${mid(q - h / 4, T)} ${Rx},${mid(q, T)} ${Rx},${mid(q, B)} ${mid(q - 0.4, Rx - bw)},${mid(q + h / 4, B)}`;
    return (
      <svg width={box} height={box} style={{position: 'absolute', left: cx - q, top: cy - q, overflow: 'visible', opacity: m.shown * gone * o, transform: `scale(${0.4 + 0.6 * m.shown})`}}>
        {ring > 0 ? <circle cx={q} cy={q} r={h * 1.25} fill={color} fillOpacity={0.13 * ring} stroke={color} strokeOpacity={0.7 * ring} strokeWidth={2.5} /> : null}
        <g fill={color} stroke="#101216" strokeWidth={4} strokeLinejoin="round" style={{paintOrder: 'stroke'}}><polygon points={left} /><polygon points={right} /></g>
        <g fill={color}><polygon points={left} /><polygon points={right} /></g>
      </svg>
    );
  };

export type TermTab = {row: number; color: string; at?: K; d?: number; o?: number};
export const TermTabs: React.FC<{geom: Geom; tabs: TermTab[]}> = ({geom, tabs}) => {
  const S = useS();
  return (
    <>
      {tabs.map((t, i) => {
        const f0 = S.at(t.at ?? 0, t.d ?? 0);
        if (S.f < f0) return null;
        const p = interpolate(S.f, [f0, f0 + 6], [0, 1], CL), h = geom.lh * 0.74;
        return <div key={i} style={{position: 'absolute', left: geom.colX(0) - 18, top: geom.lineY(t.row) - h / 2, width: 8, height: h, borderRadius: 3, background: t.color, opacity: p * (t.o ?? 1), transform: `scaleY(${0.3 + 0.7 * p})`}} />;
      })}
    </>
  );
};
