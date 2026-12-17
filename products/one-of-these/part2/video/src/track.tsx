// Every Case Covered's own pieces (the code, terminal and compiler cards and the palette are the Rust
// series' shared files, rustkit.tsx and palette.ts):
//   Track, Coin, rollPos   the coin-sorting track: a sloping rail with one hole per match arm, in order,
//                          and a coin that rolls to the first hole it fits (recurring: S0001 → S0402, S0801)
//   Fx, Illus, Lab         effect wrapper, "illustration"/"for example" tag, small labels
import React from 'react';
import {HtmlInCanvas, interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x?: number; y?: number; t?: string; o?: number}> = ({x = 0, y = 0, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? `${MONO}, Menlo, monospace` : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);

// ------------------------------------------------------------------------------------------ the track
/** A hole in the rail. label: the arm's pattern; val: the arm's value, hung under the hole. */
export type Hole = {label: React.ReactNode; val?: React.ReactNode; w?: number; at?: K; d?: number; grey?: K; close?: K; grow?: K; wFrom?: number; lit?: K; valC?: string; tag?: React.ReactNode; tagAt?: K};
export type TrackGeom = {x: number; y: number; w: number; drop: number; holes: {cx: number; w: number}[]; yAt: (x: number) => number};
/** Rail from (x, y) to (x + w, y + drop): it slopes gently down to the right. Holes are spread evenly
    along it (or placed by w), and holeX(i) is a hole's centre. */
export function trackGeom(x: number, y: number, w: number, holes: {w?: number}[], drop = 60, pad = 170): TrackGeom {
  const n = holes.length;
  const span = w - pad - 80;
  const cxs = holes.map((_, i) => x + pad + (n === 1 ? span / 2 : (span * (i + 0.5)) / n));
  return {x, y, w, drop, holes: holes.map((h, i) => ({cx: cxs[i], w: h.w ?? 130})), yAt: (px: number) => y + ((px - x) / w) * drop};
}

/** The coin-sorting track: rail, holes with pattern labels above, values hanging below. */
export const Track: React.FC<{g: TrackGeom; holes: Hole[]; at?: K; d?: number; s?: number; endTick?: K; noLabels?: boolean; out?: K}> = ({g, holes, at = 0, d = 0, s = 28, endTick, noLabels, out}) => {
  const S = useS();
  if (S.f < S.at(at, d)) return null;
  const p = S.ease(at, 22, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const RAIL = 14;
  // the rail is drawn as segments between holes, so the holes are real gaps
  const segs: [number, number][] = []; let from = g.x;
  holes.forEach((h, i) => {
    const hg = g.holes[i];
    const growP = h.grow === undefined ? 1 : lerp(h.wFrom ?? 0, 1, S.ease(h.grow, 16));
    const closeP = h.close === undefined ? 0 : S.ease(h.close, 16);
    const visible = h.at === undefined ? 1 : S.ease(h.at, 14, h.d ?? 0);
    const half = (hg.w / 2) * growP * (1 - closeP) * visible;
    segs.push([from, hg.cx - half]); from = hg.cx + half;
  });
  segs.push([from, g.x + g.w]);
  const xEnd = g.x + (g.w) * p;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {/* support legs */}
        {[g.x + 40, g.x + g.w - 40].map((lx, k) => <line key={k} x1={lx} y1={g.yAt(lx) + RAIL / 2} x2={lx} y2={g.yAt(lx) + 150} stroke={rgba(C.slate, 0.35)} strokeWidth={6} opacity={p} />)}
        {segs.map(([a, b], k) => {
          const bb = Math.min(b, xEnd);
          if (bb <= a) return null;
          return <line key={k} x1={a} y1={g.yAt(a)} x2={bb} y2={g.yAt(bb)} stroke={C.slate} strokeWidth={RAIL} strokeLinecap="butt" />;
        })}
        {/* lip on the far end */}
        {p > 0.98 ? <line x1={g.x + g.w} y1={g.yAt(g.x + g.w) - 30} x2={g.x + g.w} y2={g.yAt(g.x + g.w) + RAIL / 2} stroke={C.slate} strokeWidth={RAIL} /> : null}
        {endTick !== undefined && S.on(endTick) ? (
          <g opacity={S.ease(endTick, 12)} transform={`translate(${g.x + g.w + 40}, ${g.yAt(g.x + g.w) - 20})`}>
            <circle r={30} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={4} />
            <path d="M-13,1 L-3,11 L14,-10" fill="none" stroke={C.green} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}
      </svg>
      {holes.map((h, i) => {
        const hg = g.holes[i];
        const vis = (h.at === undefined ? 1 : S.ease(h.at, 14, h.d ?? 0)) * (h.grow === undefined || h.wFrom ? 1 : S.ease(h.grow, 16));
        if (vis <= 0) return null;
        const greyP = h.grey === undefined ? 0 : S.lin(h.grey, 12);
        const closeP = h.close === undefined ? 0 : S.ease(h.close, 16);
        const litP = h.lit === undefined ? 0 : S.ease(h.lit, 10);
        const yh = g.yAt(hg.cx);
        const labelC = greyP > 0 ? C.dim : C.teal;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: vis * (1 - 0.55 * greyP)}}>
            {/* the chute under the hole */}
            <div style={{position: 'absolute', left: hg.cx - hg.w / 2 + 6, top: yh + 8, width: hg.w - 12, height: 96 * (1 - closeP), borderLeft: `3px solid ${rgba(C.slate, 0.35)}`, borderRight: `3px solid ${rgba(C.slate, 0.35)}`, background: litP > 0 ? rgba(C.gold, 0.12 * litP) : undefined}} />
            {noLabels ? null : <Lab x={hg.cx - 200} y={yh - 76} w={400} center mono s={s} c={labelC} wt={700}>{h.label}</Lab>}
            {h.tag !== undefined && (h.tagAt === undefined || S.on(h.tagAt)) ? <Lab x={hg.cx - 160} y={yh + 26} w={320} center s={21} c={C.dim} wt={600} o={h.tagAt === undefined ? 1 : S.ease(h.tagAt, 10)}>{h.tag}</Lab> : null}
            {h.val !== undefined && closeP < 1 ? <Lab x={hg.cx - 140} y={yh + 112} w={280} center mono s={s} c={h.valC ?? C.gold} o={1 - closeP}>{h.val}</Lab> : null}
          </div>
        );
      })}
    </div>
  );
};

/** Where a coin is: it rolls along the rail from the left end to holeX between f0 and f1, then drops.
    hole = -1: it rolls to the far end and stops at the lip. */
export function rollPos(g: TrackGeom, S: ReturnType<typeof useS>, at: K, dur: number, hole: number, d = 0, dropDur = 12, r = 34) {
  const f0 = S.at(at, d), f1 = f0 + dur;
  const xStart = g.x + 30;
  const xStop = hole < 0 ? g.x + g.w - r - 12 : g.holes[hole].cx;
  const t = interpolate(S.f, [f0, f1], [0, 1], {...CL, easing: (u: number) => u * u * (3 - 2 * u)});
  const x = lerp(xStart, xStop, t);
  const dropT = hole < 0 ? 0 : interpolate(S.f, [f1, f1 + dropDur], [0, 1], {...CL, easing: (u: number) => u * u});
  const y = g.yAt(x) - r - 7 + dropT * (2 * r + 20);
  const rot = ((x - xStart) / r) * (180 / Math.PI);
  const shown = S.f >= f0;
  return {x, y, rot, shown, dropped: dropT >= 1, dropT, rolling: t > 0 && t < 1};
}

/** A coin with a face label. */
export const Coin: React.FC<{x: number; y: number; r?: number; rot?: number; face?: React.ReactNode; c?: string; o?: number; s?: number}> = ({x, y, r = 34, rot = 0, face, c = C.gold, o = 1, s = 20}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', opacity: o,
    background: `radial-gradient(circle at 35% 30%, ${rgba('#ffffff', 0.35)}, ${rgba(c, 0.95)} 45%, ${rgba(c, 0.7)})`, border: `3px solid ${rgba('#000000', 0.25)}`,
    boxShadow: '0 6px 14px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{transform: `rotate(${rot}deg)`, fontFamily: FONT, fontWeight: 800, fontSize: s, color: '#2a2210', whiteSpace: 'nowrap'}}>{face}</div>
  </div>
);

/** A rolling coin on a track, positioned by rollPos. */
export const Rolling: React.FC<{g: TrackGeom; at: K; d?: number; dur?: number; hole: number; face?: React.ReactNode; c?: string; r?: number; s?: number; spin?: boolean; fadeDrop?: boolean}> = ({g, at, d = 0, dur = 40, hole, face, c, r = 34, s, spin = false, fadeDrop = false}) => {
  const S = useS();
  const p = rollPos(g, S, at, dur, hole, d, 12, r);
  if (!p.shown) return null;
  return <Coin x={p.x} y={p.y} r={r} rot={spin ? p.rot : 0} face={face} c={c} s={s} o={fadeDrop ? 1 - 0.85 * clamp01(p.dropT * 1.2 - 0.2) : 1} />;
};
