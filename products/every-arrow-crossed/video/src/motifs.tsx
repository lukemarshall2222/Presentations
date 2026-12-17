// Every Arrow Crossed: recurring elements (the double-V, X tags, the status board, challenge chips,
// the docked column) and the fire-station world's props. Slate = props, violet = models, blue = built
// system, teal = tests/evidence, amber = environment/uncertainty, red = broken assumptions, gold = challenges.
import React from 'react';
import {interpolate, interpolateColors, Easing} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';

type K = string | number;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.2});
/** Progress helpers bound to a scene. */
export const useP = () => {
  const S = useS();
  const e = (k: K, dur = 20, d = 0) => S.ease(k, dur, d);
  const l = (k: K, dur = 15, d = 0) => S.lin(k, dur, d);
  const sp = (k: K, d = 0) => (S.on(k, d) ? S.sp(k, d) : 0);
  return {S, e, l, sp};
};
/** progress from key a to key b (eased) */
export const span = (S: ReturnType<typeof useS>, a: K, b: K, ease = true) => {
  const fa = S.at(a), fb = Math.max(fa + 1, S.at(b));
  return interpolate(S.f, [fa, fb], [0, 1], ease ? {...CL, easing: Easing.bezier(0.3, 0.1, 0.3, 1)} : CL);
};

// ---------------------------------------------------------------- text helpers
/** Absolute text that fades/slides in on a key. a: 'l' left-anchored at x, 'c' centred on x, 'r' right-anchored. */
export const Lab: React.FC<{x: number; y: number; at?: K; d?: number; s?: number; w?: number; c?: string; a?: 'l' | 'c' | 'r'; o?: number; out?: K; dim?: K; italic?: boolean; mono?: boolean; maxW?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, at = 0, d = 0, s = 32, w = 600, c = C.text, a = 'l', o = 1, out, dim, italic, mono, maxW, children, style}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.sp(at, d);
    const fo = out === undefined ? 1 : 1 - S.lin(out, 10);
    const dm = dim === undefined ? 1 : 1 - 0.6 * S.lin(dim, 12);
    const tx = a === 'c' ? '-50%' : a === 'r' ? '-100%' : '0';
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `translateX(${tx}) translateY(${(1 - p) * 18}px)`, opacity: Math.min(1, p * 1.6) * o * fo * dm,
        ...txt(s, w, c, mono), fontStyle: italic ? 'italic' : undefined, whiteSpace: maxW ? 'normal' : 'nowrap', width: maxW, textAlign: a === 'c' ? 'center' : a === 'r' ? 'right' : 'left', ...style}}>{children}</div>
    );
  };
/** A dim caption line. */
export const Cap: React.FC<{x: number; y: number; at?: K; d?: number; s?: number; c?: string; a?: 'l' | 'c' | 'r'; out?: K; maxW?: number; children?: React.ReactNode}> = ({c = C.dim, s = 30, ...p}) => <Lab {...p} s={s} c={c} w={600} italic />;

/** A small labelled illustration tag in SVG space (for labels inside SVG scenes use the HTML Illus). */
export const Tick: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 40, c = C.teal, o = 1}) => (
  <path d={`M${x - s * 0.45},${y} L${x - s * 0.12},${y + s * 0.32} L${x + s * 0.5},${y - s * 0.38}`} fill="none" stroke={c} strokeWidth={s * 0.16} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
);
export const Cross: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; w?: number}> = ({x, y, s = 40, c = C.red, o = 1, w}) => (
  <g opacity={o} stroke={c} strokeWidth={w ?? s * 0.16} strokeLinecap="round">
    <line x1={x - s / 2} y1={y - s / 2} x2={x + s / 2} y2={y + s / 2} />
    <line x1={x + s / 2} y1={y - s / 2} x2={x - s / 2} y2={y + s / 2} />
  </g>
);
export const Q: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 44, c = C.amber, o = 1}) => (
  <text x={x} y={y + s * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={s} fill={c} opacity={o}>?</text>
);

// ---------------------------------------------------------------- the double-V
export const VG = {W: 1780, H: 700, bw: 276, bh: 76, lx: (i: number) => 330 + i * 80, rx: (i: number) => 1390 - i * 80, y: (i: number) => 50 + i * 135};
const TB = {lw: 96, lh: 42, ls: 30, rw: (i: number) => (i === 0 ? 160 : 150), rh: 42, rs: 70};
export const L_NAMES = ['user requirements', 'system requirements', 'architecture', 'component design', 'unit design'];
export const R_NAMES = ['operational system', 'integrated system', 'subsystems', 'components', 'units'];
export const R_TABS = ['acceptance', 'system', 'integration', 'integration', 'unit'];
export const SPLIT_Y = 117;
const VX = 860, VY = 690; // the tip of the V

/** Assumption number → the targets its X tags land on (Appendix A.2). */
export const TAGS: Record<number, string[]> = {
  1: ['tL0', 'tL1', 'aL0', 'aL1'],
  2: ['tL2', 'tL3', 'tL4'],
  3: ['c0', 'c1', 'c2', 'c3', 'c4', 'tR2', 'tR3'],
  4: ['c0', 'c1', 'c2', 'c3', 'c4', 'kR0', 'kR1', 'kR2', 'kR3', 'kR4'],
  5: ['tR0', 'tR1', 'tR2', 'tR3', 'tR4'],
  6: ['kR0', 'kR1', 'kR2', 'kR3', 'kR4', 'aR0', 'aR1', 'aR2', 'aR3'],
  7: ['tR1', 'tR2', 'tR3', 'tR4'],
  8: ['tR0', 'aR0'],
};
export const SHORT = ['specification', 'analysis tools', 'emergent behavior', 'unknown unknowns · state space', 'reproducibility', 'ground truth', 'communication latency', 'learning'];
export const SLOT_NAME = [['specification'], ['analysis tools'], ['emergent', 'behavior'], ['unknown', 'unknowns ·', 'state space'], ['reproducibility'], ['ground truth'], ['communication', 'latency'], ['learning']];

/** A target's anchor in V-local space: [x, y, slot step dx, slot step dy, badge side]. */
const target = (t: string): [number, number, number, number, 'b' | 'l' | 'r'] => {
  const i = +t.slice(-1);
  const {bw, bh, lx, rx, y} = VG;
  switch (t.slice(0, 2)) {
    case 'aL': return [(lx(i) + lx(i + 1)) / 2, (y(i) + bh / 2 + y(i + 1) - bh / 2) / 2, 0, 0, 'l'];
    case 'aR': return [(rx(i) + rx(i + 1)) / 2, (y(i) + bh / 2 + y(i + 1) - bh / 2) / 2, 0, 0, 'r'];
    // X tags sit beside the test tabs (outside them), so the tab words stay readable
    case 'tL': return [lx(i) - bw / 2 - TB.ls - TB.lw - 30, y(i), -44, 0, 'b'];
    case 'tR': return [rx(i) + bw / 2 + TB.rs + TB.rw(i) + (i === 0 ? 30 : 26), y(i), 44, 0, 'b'];
    case 'kR': return [rx(i) + bw / 2 + TB.rs / 2, y(i), 34, 0, 'b'];
    default: return [(lx(i) + bw / 2 + rx(i) - bw / 2) / 2, y(i), 60, 0, 'b']; // c: cross link
  }
};
const slotOf = (n: number, t: string) => {
  const hits = Object.keys(TAGS).map(Number).filter(k => TAGS[k].includes(t));
  return {k: hits.indexOf(n), m: hits.length};
};
/** Local position of assumption n's tag on target t. */
export const tagPos = (n: number, t: string) => {
  const [x, y, dx, dy, side] = target(t);
  const {k, m} = slotOf(n, t);
  const o = t.startsWith('t') ? k : k - (m - 1) / 2;
  return {x: x + dx * o, y: y + dy * o, side};
};
/** Global position of a V-local point, for a V at (vx, vy) with scale s. */
export const vGlobal = (p: {x: number; y: number}, vx: number, vy: number, s: number) => ({x: vx + p.x * s, y: vy + p.y * s});

export type Tg = {n: number; t: string; p: number; dim?: number; pulse?: number; o?: number};
/** One X tag: a red X with a hanging numbered badge. p = drop progress. */
export const XTag: React.FC<{x: number; y: number; n: number; p?: number; dim?: number; pulse?: number; side?: 'b' | 'l' | 'r'; s?: number; o?: number; c?: string}> = ({x, y, n, p = 1, dim = 0, pulse = 0, side = 'b', s = 1, o = 1, c}) => {
  if (p <= 0) return null;
  const col = c ?? mix(C.red, C.dim, dim);
  const sc = s * (1 + 0.45 * pulse);
  const bx = side === 'b' ? 0 : side === 'l' ? -40 : 40, by = side === 'b' ? 40 : 0;
  return (
    <g transform={`translate(${x} ${y - (1 - p) * 70}) scale(${sc})`} opacity={clamp01(p * 1.4) * o * (1 - 0.35 * dim)}>
      <line x1={0} y1={0} x2={bx * 0.6} y2={by * 0.6} stroke={col} strokeWidth={3} />
      <rect x={bx - 16} y={by - 16} width={32} height={32} rx={7} fill={col} />
      <text x={bx} y={by + 8.5} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={23} fill={C.bg}>{n}</text>
      <line x1={-15} y1={-15} x2={15} y2={15} stroke={C.bg} strokeWidth={11} strokeLinecap="round" />
      <line x1={15} y1={-15} x2={-15} y2={15} stroke={C.bg} strokeWidth={11} strokeLinecap="round" />
      <line x1={-15} y1={-15} x2={15} y2={15} stroke={col} strokeWidth={6.5} strokeLinecap="round" />
      <line x1={15} y1={-15} x2={-15} y2={15} stroke={col} strokeWidth={6.5} strokeLinecap="round" />
    </g>
  );
};

type Arr = number | number[];
const at5 = (v: Arr | undefined, i: number, def = 1) => (v === undefined ? def : typeof v === 'number' ? v : v[i] ?? def);
export type VProps = {
  x?: number; y?: number; s?: number; o?: number;
  outline?: number;         // the bare V outline (S1-1 opening, S0-2 faint)
  strokeL?: number; strokeR?: number; colL?: number; colR?: number; rDash?: boolean;
  boxL?: Arr; boxR?: Arr; tabL?: Arr; tabR?: Arr; cross?: Arr; rules?: Arr; labels?: boolean;
  split?: number; washV?: number; washA?: number; hiL?: Arr; hiR?: Arr; bigAcc?: number;
  tags?: Tg[]; bright?: number; boxO?: Arr; hideTop?: boolean; fade?: number; rSolid?: number; hlLink?: number;
};
/** The testers' double-V: models down the violet left stroke, built parts up the blue right stroke, teal test tabs,
    dotted cross links, the validation/verification line, and the X tags. All progress values 0..1 (default: built). */
export const DoubleV: React.FC<VProps> = (P) => {
  const {x = 0, y = 0, s = 1, o = 1, outline = 0, strokeL = 1, strokeR = 1, colL = 1, colR = 1, rDash, labels = true, split = 0, washV = 0, washA = 0, tags = [], bright = 0, bigAcc = 0, hideTop, fade = 0} = P;
  const {W, bw, bh, lx, rx, y: ly} = VG;
  const cl = mix(C.line, C.violet, colL), cr = mix(C.line, C.blue, colR);
  const lPath = `M${lx(0)},${ly(0)} L${lx(4)},${ly(4)} Q${VX - 60},${VY + 8} ${VX},${VY}`;
  const rPath = `M${VX},${VY} Q${VX + 60},${VY + 8} ${rx(4)},${ly(4)} L${rx(0)},${ly(0)}`;
  const head = (x0: number, y0: number, x1: number, y1: number, c: string, op: number, key: string) => {
    const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    return <polygon key={key} points="9,0 -8,-8 -8,8" fill={c} opacity={op} transform={`translate(${(x0 + x1) / 2} ${(y0 + y1) / 2}) rotate(${a})`} />;
  };
  const dimO = 1 - 0.6 * fade;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {washV > 0 ? <rect x={20} y={SPLIT_Y} width={W - 40} height={VY - SPLIT_Y + 10} rx={18} fill={rgba(C.teal, 0.07 * washV)} /> : null}
      {washA > 0 ? <rect x={20} y={-10} width={W - 40} height={SPLIT_Y + 10} rx={18} fill={rgba(C.dim, 0.09 * washA)} /> : null}
      {outline > 0 ? <path d={`${lPath} ${rPath.replace('M', 'L')}`} fill="none" stroke={C.line} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - outline} /> : null}
      <g opacity={dimO}>
        {strokeL > 0 ? <path d={lPath} fill="none" stroke={cl} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - strokeL} /> : null}
        {rDash ? <path d={rPath} fill="none" stroke={C.line} strokeWidth={5} strokeDasharray="14 14" opacity={P.rSolid === undefined ? strokeR : 1} /> : null}
        {(!rDash || P.rSolid !== undefined) && (P.rSolid ?? strokeR) > 0 ? <path d={rPath} fill="none" stroke={cr} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - (P.rSolid ?? strokeR)} /> : null}
        {[0, 1, 2, 3].map(i => head(lx(i), ly(i) + bh / 2, lx(i + 1), ly(i + 1) - bh / 2, cl, strokeL >= 0.95 ? 1 : 0, 'hl' + i))}
        {!rDash || P.rSolid !== undefined ? [0, 1, 2, 3].map(i => head(rx(i + 1), ly(i + 1) - bh / 2, rx(i), ly(i) + bh / 2, cr, (P.rSolid ?? strokeR) >= 0.95 ? 1 : 0, 'hr' + i)) : null}
        {bright > 0 ? (
          <g opacity={bright} stroke={C.text} strokeWidth={9} strokeLinecap="round" fill="none">
            <line x1={lx(2)} y1={ly(2) + bh / 2} x2={lx(3)} y2={ly(3) - bh / 2} />
            <line x1={lx(3)} y1={ly(3) + bh / 2} x2={lx(4)} y2={ly(4) - bh / 2} />
            <path d={`M${lx(4) + 20},${ly(4) + bh / 2} Q${VX},${VY + 60} ${rx(4) - 20},${ly(4) + bh / 2}`} />
          </g>
        ) : null}
        {/* cross links */}
        {[0, 1, 2, 3, 4].map(i => {
          const p = at5(P.cross, i, 0);
          if (p <= 0) return null;
          const x0 = lx(i) + bw / 2, x1 = rx(i) - bw / 2;
          return <line key={'c' + i} x1={x0} y1={ly(i)} x2={x0 + (x1 - x0) * p} y2={ly(i)} stroke={C.slate} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" opacity={0.85} />;
        })}
        {split > 0 ? <line x1={30} y1={SPLIT_Y} x2={30 + (W - 60) * split} y2={SPLIT_Y} stroke={C.dim} strokeWidth={4} strokeDasharray="22 14" /> : null}
        {/* left: models */}
        {[0, 1, 2, 3, 4].map(i => {
          const p = at5(P.boxL, i), t = at5(P.tabL, i), h = at5(P.hiL, i, 0), r = at5(P.rules, i, 0), bo = at5(P.boxO, i);
          const cx = lx(i), cy = ly(i);
          const tx = cx - bw / 2 - TB.ls - TB.lw;
          return (
            <g key={'L' + i}>
              {t > 0 ? (
                <g opacity={clamp01(t * 1.5)} transform={`translate(${(1 - t) * -24} 0)`}>
                  <line x1={tx + TB.lw} y1={cy} x2={cx - bw / 2} y2={cy} stroke={C.teal} strokeWidth={4} />
                  <rect x={tx} y={cy - TB.lh / 2} width={TB.lw} height={TB.lh} rx={9} fill={rgba(C.teal, 0.18)} stroke={C.teal} strokeWidth={3} />
                  {labels ? <text x={tx + TB.lw / 2} y={cy + 8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={23} fill={C.teal}>tests</text> : null}
                </g>
              ) : null}
              {p > 0 ? (
                <g opacity={clamp01(p * 1.5) * bo} transform={`translate(${cx} ${cy}) scale(${0.85 + 0.15 * p})`}>
                  {h > 0 ? <rect x={-bw / 2 - 8} y={-bh / 2 - 8} width={bw + 16} height={bh + 16} rx={20} fill="none" stroke={C.violet} strokeWidth={5} opacity={h * 0.8} /> : null}
                  <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={14} fill={mix(C.panel, '#2a2450', h)} stroke={cl} strokeWidth={3} />
                  {r > 0 ? Array.from({length: i + 1}, (_, k) => {
                    const yy = -bh / 2 + (bh * (k + 1)) / (i + 2);
                    const pr = clamp01(r * (i + 1) - k);
                    return <line key={k} x1={-bw / 2 + 14} y1={yy} x2={-bw / 2 + 14 + (bw - 28) * pr} y2={yy} stroke={C.violet} strokeWidth={2} opacity={0.45} />;
                  }) : null}
                  {labels ? <text x={0} y={9} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>{L_NAMES[i]}</text> : null}
                </g>
              ) : null}
            </g>
          );
        })}
        {/* right: built parts */}
        {[0, 1, 2, 3, 4].map(i => {
          if (hideTop && i === 0) return null;
          const p = at5(P.boxR, i), t = at5(P.tabR, i), h = at5(P.hiR, i, 0);
          const cx = rx(i), cy = ly(i);
          const tw = TB.rw(i) * (i === 0 ? 1 + 0.12 * bigAcc : 1), th = TB.rh * (i === 0 ? 1 + 0.25 * bigAcc : 1);
          const tx = cx + bw / 2 + TB.rs;
          return (
            <g key={'R' + i}>
              {t > 0 ? (
                <g opacity={clamp01(t * 1.5)} transform={`translate(${(1 - t) * 24} 0)`}>
                  <line x1={cx + bw / 2} y1={cy} x2={tx} y2={cy} stroke={C.teal} strokeWidth={4} />
                  <rect x={tx} y={cy - th / 2} width={tw} height={th} rx={9} fill={rgba(C.teal, 0.18)} stroke={C.teal} strokeWidth={3} />
                  {labels ? <text x={tx + tw / 2} y={cy + 8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={23} fill={C.teal}>{R_TABS[i]}</text> : null}
                </g>
              ) : null}
              {p > 0 ? (
                <g opacity={clamp01(p * 1.5)} transform={`translate(${cx} ${cy}) scale(${0.85 + 0.15 * p})`}>
                  {h > 0 ? <rect x={-bw / 2 - 8} y={-bh / 2 - 8} width={bw + 16} height={bh + 16} rx={20} fill="none" stroke={C.blue} strokeWidth={5} opacity={h * 0.8} /> : null}
                  <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={14} fill={C.panel} stroke={cr} strokeWidth={3} />
                  {labels ? <text x={0} y={9} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>{R_NAMES[i]}</text> : null}
                </g>
              ) : null}
            </g>
          );
        })}
      </g>
      {tags.map((g, k) => {
        const q = tagPos(g.n, g.t);
        return <XTag key={k} x={q.x} y={q.y} n={g.n} p={g.p} dim={g.dim} pulse={g.pulse} side={q.side} o={g.o} />;
      })}
    </g>
  );
};

/** Tags of assumptions 1..n-1, all dimmed (already marked earlier). */
export const oldTags = (n: number, dim = 1): Tg[] => {
  const out: Tg[] = [];
  for (let k = 1; k < n; k++) for (const t of TAGS[k]) out.push({n: k, t, p: 1, dim});
  return out;
};
/** Assumption n's tags dropping: groups of targets, each group starting on its key, staggered by st frames. */
export const dropTags = (S: ReturnType<typeof useS>, n: number, groups: [K, string[]][], st = 5): Tg[] => {
  const out: Tg[] = [];
  for (const [k, ts] of groups) ts.forEach((t, j) => {
    const p = S.on(k, j * st) ? S.sp(k, j * st, {damping: 12, stiffness: 170}) : 0;
    out.push({n, t, p});
  });
  return out;
};
export const VPOS = {x: 159, y: 250, s: 0.9};

// ---------------------------------------------------------------- status board
export const BOARD = {x: 60, y: 893, w: 1800, h: 112};
/** Eight numbered slots along the bottom. fill/lit/flip are per-slot progress; flip shows the back face (back[i]). */
export const StatusBoard: React.FC<{x?: number; y?: number; w?: number; h?: number; o?: number; draw?: number; fill?: Arr; lit?: Arr; flip?: Arr; back?: string[]; fs?: number; red?: Arr}> =
  ({x = BOARD.x, y = BOARD.y, w = BOARD.w, h = BOARD.h, o = 1, draw = 1, fill, lit, flip, back, fs = 24, red}) => {
    if (draw <= 0 || o <= 0) return null;
    const gap = 8, sw = (w - 16 - gap * 7) / 8;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w * draw, height: h, overflow: 'hidden', opacity: o, borderRadius: 14, background: C.panel2, border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
        {Array.from({length: 8}, (_, i) => {
          const f = at5(fill, i, 0), lt = at5(lit, i, 0), fl = at5(flip, i, 0), rd = at5(red, i, 0);
          const showBack = fl > 0.5;
          const rot = fl * 180;
          const accent = mix(C.dim, C.red, Math.max(f, rd));
          return (
            <div key={i} style={{position: 'absolute', left: 8 + i * (sw + gap), top: 7, width: sw, height: h - 18, perspective: 600}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 10, transform: `rotateX(${showBack ? rot - 180 : rot}deg)`, boxSizing: 'border-box',
                background: showBack ? rgba(C.dim, 0.12) : mix(C.panel, '#3a1f33', lt * 0.9 + f * 0.25), border: `2px solid ${showBack ? rgba(C.dim, 0.6) : mix(C.line, C.red, Math.max(lt, f * 0.6))}`, padding: '4px 10px', overflow: 'hidden'}}>
                {showBack ? (
                  <div style={{...txt(fs, 600, C.text), lineHeight: 1.12}}>{back?.[i]}</div>
                ) : (
                  <>
                    <div style={{position: 'absolute', right: 9, bottom: 3, ...txt(fs - 2, 700, accent, true)}}>{i + 1}</div>
                    <div style={{...txt(fs, 700, C.text), opacity: f, lineHeight: 1.08, transform: `translateY(${(1 - f) * 10}px)`}}>
                      {SLOT_NAME[i].map((l, k) => <div key={k} style={{whiteSpace: 'nowrap'}}>{l}</div>)}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };
/** slot fill array: slots < n full, slot n at progress p. */
export const fills = (n: number, p: number) => Array.from({length: 8}, (_, i) => (i + 1 < n ? 1 : i + 1 === n ? p : 0));

// ---------------------------------------------------------------- challenge chips
export const AREAS = [
  {name: 'Models', a: 1, b: 4},
  {name: 'Abstraction', a: 5, b: 9},
  {name: 'Testing', a: 10, b: 20},
  {name: 'Tools', a: 21, b: 27},
];
export const areaOf = (n: number) => AREAS.findIndex(A => n >= A.a && n <= A.b);
/** A gold challenge chip (SVG). ring: amber "unsolved" ring progress. */
export const ChipD: React.FC<{x: number; y: number; n: number; r?: number; o?: number; ring?: number; dim?: number; glow?: number}> = ({x, y, n, r = 30, o = 1, ring = 0, dim = 0, glow = 0}) => {
  if (o <= 0) return null;
  const fillc = mix(C.gold, '#6b6450', dim);
  return (
    <g opacity={o}>
      {glow > 0 ? <circle cx={x} cy={y} r={r + 10} fill={rgba(C.gold, 0.25 * glow)} /> : null}
      {ring > 0 ? <circle cx={x} cy={y} r={r + 9} fill="none" stroke={C.amber} strokeWidth={Math.max(3, r * 0.16)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} transform={`rotate(-90 ${x} ${y})`} /> : null}
      <circle cx={x} cy={y} r={r} fill={fillc} />
      <circle cx={x} cy={y} r={r - 4} fill="none" stroke={rgba('#000000', 0.18)} strokeWidth={2} />
      <text x={x} y={y + r * 0.33} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={r * 0.95} fill={C.bg}>{n}</text>
    </g>
  );
};
/** Positions for the four-column board (S7-1, S12-1, S13-1): chips 2 wide. */
export const colPos = (n: number, X0 = 200, colW = 400, Y0 = 430, pitch = 84) => {
  const ai = areaOf(n), A = AREAS[ai];
  const k = n - A.a;
  return {x: X0 + ai * colW + colW / 2 - pitch / 2 + (k % 2) * pitch, y: Y0 + Math.floor(k / 2) * pitch};
};

// ---------------------------------------------------------------- the docked column and the challenge strip (S8–S11)
const DOCK = {x: 40, y: 140, w: 176, pitch: 64, r: 25};
export const dockPos = (n: number) => {
  const A = AREAS[areaOf(n)];
  const k = n - A.a;
  return {x: DOCK.x + DOCK.w / 2 - DOCK.pitch / 2 + (k % 2) * DOCK.pitch, y: DOCK.y + 96 + Math.floor(k / 2) * DOCK.pitch};
};
export type Ch = {n: number; at: K; q: string; show?: K; ring?: K; ringT?: string};
/** The area's column docked at the left edge; chips lift out on their keys into a strip across the top.
    The active chip (latest show key) is large and glowing; its question follows the row of lifted chips. */
export const Dock: React.FC<{area: number; at?: K; chs: Ch[]}> = ({area, at = 0, chs}) => {
  const S = useS();
  const A = AREAS[area];
  const dk = S.on(at) ? S.ease(at, 18) : 0;
  const ns = Array.from({length: A.b - A.a + 1}, (_, k) => A.a + k);
  const rows = Math.ceil(ns.length / 2);
  let act = -1, actF = -Infinity;
  chs.forEach((c, i) => { const k = c.show ?? c.at; if (S.on(k) && S.at(k) >= actF) { act = i; actF = S.at(k); } });
  const SY = 158, SX = 300, CMP = 76;
  const lifted = chs.filter(cc => S.on(cc.at));
  return (
    <>
      <div style={{position: 'absolute', left: DOCK.x - (1 - dk) * 240, top: DOCK.y, width: DOCK.w, height: 120 + rows * DOCK.pitch, borderRadius: 18, background: rgba(C.gold, 0.06), border: `2px solid ${rgba(C.gold, 0.4)}`, opacity: dk}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 16, textAlign: 'center', ...txt(A.name.length > 8 ? 25 : 28, 800, C.gold)}}>{A.name}</div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {ns.map(n => {
          const ci = chs.findIndex(c => c.n === n);
          const home = dockPos(n);
          const hx = home.x - (1 - dk) * 240;
          if (ci < 0 || !S.on(chs[ci].at)) return <ChipD key={n} x={hx} y={home.y} n={n} r={DOCK.r} o={dk} />;
          const c = chs[ci];
          const lift = S.ease(c.at, 22);
          const li = lifted.findIndex(cc => cc.n === n);
          const isAct = ci === act;
          const tr = isAct ? lerp(28, 36, S.ease(c.show ?? c.at, 12)) : 28;
          const r = lerp(DOCK.r, tr, lift);
          const x = lerp(hx, SX + li * CMP, lift), y = lerp(home.y, SY, lift) - Math.sin(lift * Math.PI) * 30;
          const ring = c.ring !== undefined && S.on(c.ring) ? S.ease(c.ring, 20) : 0;
          return (
            <g key={n}>
              <circle cx={hx} cy={home.y} r={DOCK.r} fill="none" stroke={rgba(C.gold, 0.35)} strokeWidth={2} strokeDasharray="4 6" opacity={lift} />
              <ChipD x={x} y={y} n={n} r={r} ring={ring} glow={isAct ? lift : 0} dim={isAct ? 0 : 0.35} />
            </g>
          );
        })}
      </svg>
      {act >= 0 ? (() => {
        const c = chs[act];
        const p = S.ease(c.show ?? c.at, 18, 6);
        return (
          <div style={{position: 'absolute', left: SX + (lifted.length - 1) * CMP + 62, top: SY - 24, opacity: p, transform: `translateX(${(1 - p) * 20}px)`, ...txt(38, 700, C.text), whiteSpace: 'nowrap'}}>
            {c.q}
            {c.ring !== undefined && S.on(c.ring) ? <span style={{...txt(32, 700, C.amber), marginLeft: 24, opacity: S.lin(c.ring, 12)}}>{c.ringT}</span> : null}
          </div>
        );
      })() : null}
    </>
  );
};
/** Fades its children out from key k (and drops them once gone). */
export const Out: React.FC<{k?: K; dur?: number; children?: React.ReactNode}> = ({k, dur = 12, children}) => {
  const S = useS();
  if (k === undefined) return <>{children}</>;
  const o = 1 - S.lin(k, dur);
  if (o <= 0) return null;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>{children}</div>;
};
/** The double-V coming back at the end of an assumption slide: earlier tags dim, assumption n's tags drop by
    groups, and status-board slot n fills on fillAt. */
export const VBack: React.FC<{n: number; at: K; groups: [K, string[]][]; fillAt: K; hiL?: Arr; cross?: Arr; st?: number; children?: React.ReactNode}> = ({n, at, groups, fillAt, hiL, cross, st = 5, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const o = S.ease(at, 18);
  const f = S.on(fillAt) ? S.ease(fillAt, 14) : 0;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <g transform={`translate(0 ${(1 - o) * 30})`}>
          <DoubleV {...VPOS} o={o} tags={[...oldTags(n), ...dropTags(S, n, groups, st)]} hiL={hiL} cross={cross ?? 1} />
          {children}
        </g>
      </svg>
      <StatusBoard o={o} fill={fills(n, f)} lit={Array.from({length: 8}, (_, i) => (i + 1 === n ? f * (1 - 0.6 * S.lin(fillAt, 20, 16)) : 0))} />
    </>
  );
};
/** Content area right of the dock. */
export const CX0 = 280;

// ---------------------------------------------------------------- vehicles and robots (blue, illustration)
/** A small autonomous ground vehicle: body, wheels, sensor mast. (x, y) = ground point under its centre. */
export const Rover: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; rot?: number; mast?: number; fill?: string}> = ({x, y, s = 1, c = C.blue, o = 1, rot = 0, mast = 1, fill}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-70} y={-62} width={140} height={44} rx={12} fill={fill ?? rgba(c, 0.16)} stroke={c} strokeWidth={4} />
    <rect x={-40} y={-84} width={70} height={24} rx={7} fill={fill ?? rgba(c, 0.1)} stroke={c} strokeWidth={3.5} />
    {mast > 0 ? <g opacity={mast}><line x1={20} y1={-84} x2={20} y2={-112} stroke={c} strokeWidth={4} /><circle cx={20} cy={-118} r={8} fill={rgba(c, 0.3)} stroke={c} strokeWidth={3.5} /></g> : null}
    {[-44, 44].map(wx => <g key={wx}><circle cx={wx} cy={-16} r={16} fill={C.bg} stroke={c} strokeWidth={4} /><circle cx={wx} cy={-16} r={5} fill={c} /></g>)}
  </g>
);
/** A small mobile robot seen from the side: a box body on tracks with a sensor head. */
export const Bot: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; dash?: boolean; fill?: string}> = ({x, y, s = 1, c = C.blue, o = 1, dash, fill}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeDasharray={dash ? '10 8' : undefined}>
    <rect x={-60} y={-34} width={120} height={30} rx={15} fill={fill ?? C.bg} stroke={c} strokeWidth={4} />
    {[-38, 0, 38].map(wx => <circle key={wx} cx={wx} cy={-19} r={9} fill="none" stroke={c} strokeWidth={3} />)}
    <rect x={-46} y={-104} width={92} height={66} rx={12} fill={fill ?? rgba(c, 0.16)} stroke={c} strokeWidth={4} />
    <line x1={0} y1={-104} x2={0} y2={-124} stroke={c} strokeWidth={4} />
    <rect x={-28} y={-150} width={56} height={28} rx={10} fill={fill ?? rgba(c, 0.12)} stroke={c} strokeWidth={4} />
    <circle cx={-10} cy={-136} r={5} fill={c} /><circle cx={10} cy={-136} r={5} fill={c} />
  </g>
);
/** A small flame (emergent behavior). */
export const Flame: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = C.red}) => {
  const S = useS();
  const w = 1 + 0.06 * Math.sin(S.f / 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * w} ${s / w})`} opacity={o}>
      <path d="M0,-46 C14,-28 26,-14 22,6 C19,22 8,28 0,28 C-8,28 -19,22 -22,6 C-26,-14 -10,-22 0,-46 Z" fill={rgba(c, 0.85)} />
      <path d="M0,-12 C7,-2 11,6 9,14 C7,22 3,24 0,24 C-3,24 -7,22 -9,14 C-11,6 -5,0 0,-12 Z" fill={C.gold} opacity={0.9} />
    </g>
  );
};
export const Drone: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.blue, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-26} y={-12} width={52} height={24} rx={8} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} />
    <line x1={-26} y1={-4} x2={-58} y2={-14} stroke={c} strokeWidth={4} /><line x1={26} y1={-4} x2={58} y2={-14} stroke={c} strokeWidth={4} />
    <ellipse cx={-58} cy={-18} rx={24} ry={5} fill="none" stroke={c} strokeWidth={3} /><ellipse cx={58} cy={-18} rx={24} ry={5} fill="none" stroke={c} strokeWidth={3} />
  </g>
);
export const Sub: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.blue, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-70,0 C-70,-20 -40,-24 0,-24 C40,-24 70,-14 78,0 C70,14 40,24 0,24 C-40,24 -70,20 -70,0 Z" fill={rgba(c, 0.16)} stroke={c} strokeWidth={4} />
    <rect x={-8} y={-40} width={30} height={18} rx={5} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3.5} />
    <path d="M-70,0 L-88,-16 L-88,16 Z" fill="none" stroke={c} strokeWidth={3.5} />
  </g>
);
export const Craft: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.blue, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-22} y={-26} width={44} height={52} rx={6} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} />
    {[-1, 1].map(k => <g key={k}><line x1={22 * k} y1={0} x2={34 * k} y2={0} stroke={c} strokeWidth={4} /><rect x={k < 0 ? -84 : 34} y={-14} width={50} height={28} rx={3} fill={rgba(c, 0.1)} stroke={c} strokeWidth={3} /><line x1={k < 0 ? -59 : 59} y1={-14} x2={k < 0 ? -59 : 59} y2={14} stroke={c} strokeWidth={2} /></g>)}
    <path d="M-10,-26 L0,-42 L10,-26" fill="none" stroke={c} strokeWidth={3.5} />
  </g>
);

// ---------------------------------------------------------------- the probe field (S10-2, recalled in S12-1 and S13-1)
/** An amber field with a hidden curved boundary; probes land, then gather on the edge, which shows dashed red.
    land: 0..1 scattered probes; gather: 0..1 probes along the edge; edge: 0..1 the boundary drawn. */
export const ProbeField: React.FC<{x: number; y: number; w: number; h: number; land: number; gather: number; edge: number; o?: number; seed?: string}> = ({x, y, w, h, land, gather, edge, o = 1, seed = 'pf'}) => {
  const bx = (t: number) => x + w * (0.12 + 0.76 * t);
  const by = (t: number) => y + h * (0.5 + 0.28 * Math.sin(t * 5.2 + 0.6) - 0.15 * t);
  const scat = Array.from({length: 7}, (_, k) => ({x: x + w * (0.08 + 0.84 * ((k * 0.381 + 0.13) % 1)), y: y + h * (0.12 + 0.76 * ((k * 0.617 + 0.31) % 1))}));
  const edgeN = 16;
  const pts = Array.from({length: 40}, (_, k) => `${bx(k / 39)},${by(k / 39)}`).join(' ');
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={16} fill={rgba(C.amber, 0.08)} stroke={rgba(C.amber, 0.5)} strokeWidth={2.5} />
      <defs><clipPath id={`pfc-${seed}`}><rect x={x} y={y} width={w} height={h} rx={16} /></clipPath></defs>
      {edge > 0 ? <polyline points={pts} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="14 10" opacity={edge} clipPath={`url(#pfc-${seed})`} /> : null}
      {scat.map((p, k) => {
        const q = clamp01(land * 7 - k);
        return q > 0 ? <circle key={'s' + k} cx={p.x} cy={p.y} r={9} fill={C.teal} opacity={q} /> : null;
      })}
      {Array.from({length: edgeN}, (_, k) => {
        const q = clamp01(gather * edgeN - k);
        const t = ((k * 7) % edgeN) / (edgeN - 1);
        const side = k % 2 ? 1 : -1;
        return q > 0 ? <circle key={'e' + k} cx={bx(t)} cy={by(t) + side * 12 * (1 - 0.4 * q)} r={8} fill={C.teal} opacity={q} /> : null;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- the drill yard (S3-2, recalled in S10-1, S10-2, S11-3)
/** Clean swept concrete inside a slate yard outline, with seam lines. */
export const Yard: React.FC<{x: number; y: number; w: number; h: number; o?: number; label?: string}> = ({x, y, w, h, o = 1, label = 'drill yard'}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="#1d2440" stroke={C.slate} strokeWidth={3} />
    {Array.from({length: Math.floor(w / 120)}, (_, k) => <line key={k} x1={x + (k + 1) * 120} y1={y + 4} x2={x + (k + 1) * 120} y2={y + h - 4} stroke={rgba(C.slate, 0.18)} strokeWidth={2} />)}
    <line x1={x + 4} y1={y + h / 2} x2={x + w - 4} y2={y + h / 2} stroke={rgba(C.slate, 0.18)} strokeWidth={2} />
    {label ? <text x={x + 18} y={y + 36} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.slate}>{label}</text> : null}
  </g>
);
/** Gravel: amber speckle in a rectangle. */
export const Gravel: React.FC<{x: number; y: number; w: number; h: number; o?: number; seed?: string}> = ({x, y, w, h, o = 1, seed = 'g'}) => {
  const dots = React.useMemo(() => {
    const r: {x: number; y: number; r: number; a: number}[] = [];
    let s = 0;
    for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) % 9973;
    const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const n = Math.floor((w * h) / 520);
    for (let k = 0; k < n; k++) r.push({x: x + 6 + rand() * (w - 12), y: y + 6 + rand() * (h - 12), r: 2 + rand() * 4.5, a: 0.25 + rand() * 0.5});
    return r;
  }, [x, y, w, h, seed]);
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#231d22" stroke={rgba(C.amber, 0.7)} strokeWidth={3} />
      {dots.map((d, k) => <circle key={k} cx={d.x} cy={d.y} r={d.r} fill={C.amber} opacity={d.a} />)}
    </g>
  );
};

/** A plain card (HTML) placed absolutely. */
export const Panel: React.FC<{x: number; y: number; w: number; h?: number; c?: string; o?: number; children?: React.ReactNode; style?: React.CSSProperties; pad?: string | number; soft?: boolean}> = ({x, y, w, h, c = C.slate, o = 1, children, style, pad = '16px 22px', soft}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 18, padding: pad, opacity: o,
    background: soft ? rgba(c, 0.08) : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${rgba(c, 0.75)}`, color: C.text, fontFamily: FONT, ...style}}>{children}</div>
);
