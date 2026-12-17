// Bound to a Name: this video's recorded elements (an extended compiler message, a line insertion for code
// cards) and its classroom world (blackboard and chalk, timetable, seating plan, pencil tray, peg rail, desk).
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {R, monoStack} from './palette';
import {paintRust, paintRustc, ADV, LH} from './rustkit';

type K = string | number;
const PAD_X = 32, PAD_Y = 22;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'pre', lineHeight: 1.2});

// classroom colours (illustrations only, never code)
export const CHALK = '#e8e4da', BOARD = '#24352e', BRASS = '#c9a45a', WOOD = '#8a6a48';

/** A positioned label with its own opacity. */
export const Lab: React.FC<{x: number; y: number; w?: number; s?: number; c?: string; wt?: number; mono?: boolean; o?: number; center?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, s = 30, c = C.text, wt = 600, mono, o = 1, center, style, children}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, textAlign: center ? 'center' : undefined, ...txt(s, wt, c, mono), whiteSpace: w ? 'normal' : 'pre', ...style}}>{children}</div>
  );

/** A label that fades and rises in on a key. */
export const Cap: React.FC<{at: K; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; mono?: boolean; center?: boolean; out?: K; dim?: K; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, x, y, w, s = 30, c = C.text, wt = 600, mono, center, out, dim, style, children}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const p = S.ease(at, 14);
    const o = p * (out === undefined ? 1 : 1 - S.lin(out, 8)) * (dim === undefined ? 1 : 1 - 0.6 * S.lin(dim, 10));
    return <Lab x={x} y={y + (1 - p) * 16} w={w} s={s} c={c} wt={wt} mono={mono} o={o} center={center} style={style}>{children}</Lab>;
  };

/** A chip of Rust in mono, coloured by paintRust. */
export const RS: React.FC<{t: string; s?: number; style?: React.CSSProperties}> = ({t, s, style}) => <span style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', ...style}}>{paintRust(t)}</span>;

/** Tick and cross marks, drawn on a progress 0..1. */
export const Tick: React.FC<{x: number; y: number; s?: number; c?: string; p: number; w?: number}> = ({x, y, s = 60, c = C.green, p, w = 9}) => p <= 0 ? null : (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={s} height={s}>
    <path d={`M${s * 0.1},${s * 0.55} L${s * 0.4},${s * 0.85} L${s * 0.92},${s * 0.18}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
  </svg>
);
export const Cross: React.FC<{x: number; y: number; s?: number; c?: string; p: number; w?: number}> = ({x, y, s = 60, c = C.red, p, w = 9}) => p <= 0 ? null : (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={s} height={s}>
    <path d={`M${s * 0.15},${s * 0.15} L${s * 0.85},${s * 0.85}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p * 2)} />
    <path d={`M${s * 0.85},${s * 0.15} L${s * 0.15},${s * 0.85}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p * 2 - 1)} />
  </svg>
);

// ------------------------------------------------------------------ compiler message, extended
export type MsgLit = {line: number; from: number; to: number; at: K; c?: string; out?: K; under?: boolean};
/** rustc's message as the shared CompilerMessage draws it, plus: per-line entrances, underline rows that draw
    left to right from their first marker, `+++` in green, and lit or underlined spans. */
export const Msg: React.FC<{text: string; x: number; y: number; s?: number; at: K; w?: number; stagger?: number;
  lineAt?: (K | undefined)[]; draw?: {line: number; at: K; dur?: number}[]; lit?: MsgLit[]; out?: K; dim?: K; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({text, x, y, s = 26, at, w, stagger = 3, lineAt = [], draw = [], lit = [], out, dim, style, children}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const L = text.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    const level = /^\s*warning/.test(L[0]) ? 'warning' : 'error';
    const col = level === 'error' ? R.err : R.warn;
    const sp = S.sp(at);
    const o = (out === undefined ? 1 : 1 - S.lin(out, 8)) * (dim === undefined ? 1 : 1 - 0.55 * S.lin(dim, 12));
    const cw = s * ADV, lh = s * LH;
    const W = w ?? Math.round(Math.max(...L.map(l => l.length)) * cw + 2 * PAD_X + 8);
    const H = 2 * PAD_Y + L.length * lh;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 26}px)`, ...style}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(col, 0.45)}`, borderLeft: `6px solid ${col}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
        {lit.map((h, k) => {
          if (!S.on(h.at)) return null;
          const p = S.ease(h.at, 12) * (h.out === undefined ? 1 : 1 - S.lin(h.out, 8));
          const c = h.c ?? C.gold;
          const x0 = PAD_X + h.from * cw - 4, x1 = PAD_X + h.to * cw + 4;
          return h.under
            ? <div key={k} style={{position: 'absolute', left: x0, top: PAD_Y + (h.line + 1) * lh - 6, width: (x1 - x0) * p, height: 4, borderRadius: 2, background: c}} />
            : <div key={k} style={{position: 'absolute', left: x0, top: PAD_Y + h.line * lh + 2, width: (x1 - x0) * p, height: lh - 4, borderRadius: 6, background: rgba(c, 0.2)}} />;
        })}
        {L.map((l, i) => {
          const la = lineAt[i];
          const f0 = la !== undefined ? S.at(la) : S.at(at) + i * stagger;
          if (S.f < f0) return null;
          const p = interpolate(S.f, [f0, f0 + 6], [0, 1], CL);
          const dr = draw.find(d => d.line === i);
          let clipW: number | undefined;
          if (dr) {
            const m = /^(\s*\d*\s*\|\s*)/.exec(l);
            const c0 = m ? m[1].length : 0;
            const q = S.ease(dr.at, dr.dur ?? 16);
            if (!S.on(dr.at)) clipW = c0 * cw; else clipW = (c0 + q * (l.length - c0)) * cw + 2;
          }
          const plus = /^(\s*\d*\s*\|)(\s*)(\++)(.*)$/.exec(l);
          return (
            <div key={i} style={{position: 'absolute', left: PAD_X, top: PAD_Y + i * lh, height: lh, lineHeight: `${lh}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: p, width: clipW, overflow: clipW === undefined ? undefined : 'hidden'}}>
              {plus ? <><span style={{color: R.note, fontWeight: 700}}>{plus[1]}</span>{plus[2]}<span style={{color: R.ok, fontWeight: 700}}>{plus[3]}</span><span style={{color: C.text}}>{plus[4]}</span></> : paintRustc(l, level)}
            </div>
          );
        })}
        {children}
      </div>
    );
  };
export const msgSize = (text: string, s = 26) => {
  const L = text.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
  return {w: Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 2 * PAD_X + 8), h: 2 * PAD_Y + L.length * s * LH};
};
export const codeSize = (code: string, s = 30) => {
  const L = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
  return {w: Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 2 * PAD_X + 8), h: 2 * PAD_Y + L.length * s * LH};
};

/** A child of RustCard: redraws line `line` as pre + an insertion (growing in with p) + post. ghost draws the
    insertion dashed, as a suggestion. bg covers the card's own text of that line. */
export const Ins: React.FC<{line: number; s: number; w: number; pre: string; ins: string; post: string; p: number; color?: string; ghost?: boolean; lit?: {c: string; o: number}}> =
  ({line, s, w, pre, ins, post, p, color = C.teal, ghost, lit}) => {
    const lh = s * LH, cw = s * ADV;
    return (
      <div style={{position: 'absolute', left: 8, top: PAD_Y + line * lh, width: w - 16, height: lh, background: R.code}}>
        {lit && lit.o > 0 ? <div style={{position: 'absolute', inset: 0, background: rgba(lit.c, 0.16 * lit.o), borderLeft: `5px solid ${rgba(lit.c, lit.o)}`, borderRadius: 6}} /> : null}
        <div style={{position: 'absolute', left: PAD_X - 8, top: 0, height: lh, lineHeight: `${lh}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.ident, display: 'flex'}}>
          <span>{paintRust(pre)}</span>
          <span style={{display: 'inline-block', width: p * ins.length * cw, overflow: 'hidden', color, position: 'relative',
            outline: ghost && p > 0.05 ? `2px dashed ${rgba(color, 0.8)}` : undefined, outlineOffset: -1, borderRadius: 4, background: ghost ? rgba(color, 0.08) : undefined, opacity: ghost ? 0.85 : 1}}>{ins}</span>
          <span>{paintRust(post)}</span>
        </div>
      </div>
    );
  };

/** A highlight box over columns from..to of a code line (RustCard child coordinates). */
export const ColBox: React.FC<{line: number; from: number; to: number; s: number; c?: string; p: number; under?: boolean; fill?: number}> = ({line, from, to, s, c = C.gold, p, under, fill = 0.16}) => {
  if (p <= 0) return null;
  const lh = s * LH, cw = s * ADV;
  const x0 = PAD_X + from * cw - 3, x1 = PAD_X + to * cw + 3;
  return under
    ? <div style={{position: 'absolute', left: x0, top: PAD_Y + (line + 1) * lh - 5, width: (x1 - x0) * p, height: 4, borderRadius: 2, background: c}} />
    : <div style={{position: 'absolute', left: x0, top: PAD_Y + line * lh + 3, width: (x1 - x0) * p, height: lh - 6, borderRadius: 6, background: rgba(c, fill), border: `2px solid ${rgba(c, 0.85)}`, boxSizing: 'border-box'}} />;
};

// ------------------------------------------------------------------ classroom
/** The blackboard: a dark green panel in a wooden frame with a chalk ledge. */
export const Blackboard: React.FC<{x: number; y: number; w: number; h: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: `radial-gradient(ellipse at 40% 35%, #2b3f37, ${BOARD} 70%)`, border: `14px solid ${WOOD}`, boxShadow: '0 22px 50px rgba(0,0,0,0.5), inset 0 0 60px rgba(0,0,0,0.35)'}} />
    <div style={{position: 'absolute', left: -24, right: -24, bottom: -30, height: 22, borderRadius: 6, background: `linear-gradient(180deg, #9b7a55, ${WOOD})`}} />
    <div style={{position: 'absolute', left: w * 0.72, bottom: -22, width: 54, height: 10, borderRadius: 4, background: CHALK, opacity: 0.85}} />
    {children}
  </div>
);
export const chalk = (s: number, w = 600): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: CHALK, whiteSpace: 'pre', lineHeight: 1.15, textShadow: `0 0 3px ${rgba(CHALK, 0.45)}`, letterSpacing: 0.5});

/** Chalk text that writes itself left to right (a wipe with a chalk stub at the head) over progress p. */
export const ChalkWrite: React.FC<{x: number; y: number; s: number; p: number; w?: number; wt?: number; center?: boolean; width?: number; c?: string; children?: React.ReactNode}> = ({x, y, s, p, wt = 600, center, width, c, children}) => {
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width, textAlign: center ? 'center' : undefined}}>
      <div style={{display: 'inline-block', position: 'relative', clipPath: `inset(-20% ${(1 - p) * 100}% -20% -2%)`, ...chalk(s, wt), color: c ?? CHALK}}>{children}</div>
    </div>
  );
};

/** A chalk stroke (path) drawn on progress p. */
export const ChalkPath: React.FC<{d: string; p: number; w?: number; c?: string; o?: number}> = ({d, p, w = 6, c = CHALK, o = 1}) => p <= 0 ? null : (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} opacity={0.9 * o} style={{filter: `drop-shadow(0 0 2px ${rgba(c, 0.4)})`}} />
);

/** A small bell, for the timetable. */
const Bell: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 40, c = C.gold}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={s} height={s}>
    <path d={`M${s * 0.5},${s * 0.06} C${s * 0.2},${s * 0.1} ${s * 0.22},${s * 0.5} ${s * 0.12},${s * 0.72} L${s * 0.88},${s * 0.72} C${s * 0.78},${s * 0.5} ${s * 0.8},${s * 0.1} ${s * 0.5},${s * 0.06} Z`} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
    <circle cx={s * 0.5} cy={s * 0.84} r={s * 0.09} fill={c} />
  </svg>
);

/** The school timetable: two periods, build and run, a bell over run. */
export const Timetable: React.FC<{x: number; y: number; w: number; h?: number; o?: number; build?: number; strike?: number; runAlt?: number; buildTick?: number; runTick?: number; runTxt?: string; altTxt?: string}> =
  ({x, y, w, h = 150, o = 1, build = 0, strike = 0, runAlt = 0, buildTick = 0, runTick = 0, runTxt = 'run', altTxt = 'no program yet'}) => {
    if (o <= 0) return null;
    const cw = w / 2, hh = 38;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#1d2027', border: `2.5px solid ${rgba(C.slate, 0.6)}`}} />
        {['period 1', 'period 2'].map((t, i) => <div key={t} style={{position: 'absolute', left: i * cw, top: 0, width: cw, height: hh, borderBottom: `1.5px solid ${rgba(C.slate, 0.4)}`, borderLeft: i ? `2px solid ${rgba(C.slate, 0.5)}` : undefined, ...txt(22, 700, C.dim), lineHeight: `${hh}px`, textAlign: 'center', letterSpacing: 2, textTransform: 'uppercase'}}>{t}</div>)}
        <div style={{position: 'absolute', left: 0, top: hh, width: cw, height: h - hh, background: rgba(C.red, 0.55 * build), borderBottomLeftRadius: 12}} />
        <div style={{position: 'absolute', left: cw, top: hh, width: 2, height: h - hh, background: rgba(C.slate, 0.5)}} />
        <div style={{position: 'absolute', left: 0, top: hh, width: cw, height: h - hh, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 700, C.text)}}>build</div>
        <div style={{position: 'absolute', left: cw, top: hh, width: cw, height: h - hh, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 700, C.text), opacity: 1 - runAlt}}>{runTxt}</div>
        <div style={{position: 'absolute', left: cw, top: hh, width: cw, height: h - hh, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 600, C.dim), opacity: runAlt}}>{altTxt}</div>
        <Bell x={w - 66} y={hh + 10} s={42} />
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={w} height={h}>
          <ChalkPath d={`M${cw + 24},${h - 22} L${w - 14},${hh + 8}`} p={strike} w={7} o={1 - 0.65 * runAlt} />
        </svg>
        <Tick x={cw - 78} y={hh + 14} s={56} p={buildTick} />
        <Tick x={cw + 30} y={hh + 14} s={56} c={C.gold} p={runTick} />
      </div>
    );
  };

// ------------------------------------------------------------------ seating plan (256 seats)
export const seatXY = (x: number, y: number, size: number, i: number) => {
  const pitch = size / 16;
  const k = ((Math.floor(i) % 256) + 256) % 256;
  return {cx: x + (k % 16 + 0.5) * pitch, cy: y + (Math.floor(k / 16) + 0.5) * pitch, pitch};
};
/** Marker position for a continuous seat count v (wraps 255 → 0 by hopping out at the right and in at the left). */
export const seatPos = (x: number, y: number, size: number, v: number) => {
  const i = Math.floor(v), fr = v - i;
  const a = seatXY(x, y, size, i), b = seatXY(x, y, size, i + 1);
  const wrapRow = (i % 16) === 15;
  if (!wrapRow) return {x: lerp(a.cx, b.cx, fr), y: a.cy, o: 1};
  // to the next row: leave at the right, come in at the left
  return fr < 0.5 ? {x: a.cx + fr * a.pitch, y: a.cy, o: 1 - fr * 1.6} : {x: b.cx - (1 - fr) * a.pitch, y: b.cy, o: 1 - (1 - fr) * 1.6};
};
export const SeatPlan: React.FC<{x: number; y: number; size: number; o?: number; glow?: {from: number; to: number; p: number}; mark?: {v: number; o?: number; c?: string}; flag?: number; wall?: number; rowLabels?: boolean; picks?: {i: number; c?: string; p: number}[]}> =
  ({x, y, size, o = 1, glow, mark, flag = 0, wall = 0, rowLabels = true, picks = []}) => {
    if (o <= 0) return null;
    const pitch = size / 16, sw = pitch * 0.72;
    const seats: React.ReactNode[] = [];
    for (let i = 0; i < 256; i++) {
      const {cx, cy} = seatXY(x, y, size, i);
      const g = glow && i >= glow.from && i <= glow.to ? glow.p : 0;
      const pk = picks.find(q => q.i === i);
      seats.push(<rect key={i} x={cx - sw / 2} y={cy - sw / 2} width={sw} height={sw} rx={sw * 0.22}
        fill={pk ? rgba(pk.c ?? C.gold, 0.25 + 0.4 * pk.p) : g ? rgba(C.gold, 0.12 + 0.3 * g) : '#262b35'} stroke={pk ? pk.c ?? C.gold : g ? rgba(C.gold, 0.4 + 0.5 * g) : rgba(C.slate, 0.45)} strokeWidth={1.5} />);
    }
    const mp = mark ? seatPos(x, y, size, mark.v) : null;
    const wallX = x + size + 6;
    return (
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1920} height={1080}>
        <rect x={x - 12} y={y - 12} width={size + 24} height={size + 24} rx={14} fill="none" stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
        {seats}
        {rowLabels ? Array.from({length: 16}, (_, r) => r % 3 === 0 || r === 15 ? <text key={r} x={x - 22} y={y + (r + 0.5) * pitch + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{r * 16}</text> : null) : null}
        {wall > 0 ? <line x1={wallX + 6} y1={y + size - pitch * 1.2} x2={wallX + 6} y2={y + size + 8} stroke={C.red} strokeWidth={6 * wall} strokeLinecap="round" /> : null}
        {mp ? <g opacity={(mark!.o ?? 1) * mp.o}>
          <circle cx={mp.x + wall * (wallX - pitch * 0.2 - mp.x) * 0} cy={mp.y} r={pitch * 0.42} fill={mark!.c ?? C.gold} stroke={C.bg} strokeWidth={2} />
        </g> : null}
        {mp && flag > 0 ? <g transform={`translate(${mp.x + pitch * 0.1}, ${mp.y - pitch * 0.3})`} opacity={flag}>
          <line x1={0} y1={0} x2={0} y2={-pitch * 1.4 * flag} stroke={C.text} strokeWidth={3} />
          <polygon points={`0,${-pitch * 1.4 * flag} ${pitch * 0.9},${-pitch * 1.15 * flag} 0,${-pitch * 0.9 * flag}`} fill={C.red} />
        </g> : null}
      </svg>
    );
  };

// ------------------------------------------------------------------ pencil tray (tuples)
export type Comp = {w: number; shape: 'rect' | 'oval' | 'round'};
export const trayGeom = (x: number, y: number, comps: Comp[], h = 170, pad = 22, gap = 18) => {
  let cx = x + pad;
  const out = comps.map(c => { const r = {x: cx, y: y + pad, w: c.w, h: h - 2 * pad, cx: cx + c.w / 2, cy: y + h / 2}; cx += c.w + gap; return r; });
  return {comps: out, w: cx - gap + pad - x, h};
};
export const Tray: React.FC<{x: number; y: number; comps: Comp[]; h?: number; o?: number; lit?: number[]; litP?: number; rim?: string[]; rimP?: number[]; empty?: boolean; w?: number}> =
  ({x, y, comps, h = 170, o = 1, lit = [], litP = 0, rim = [], rimP = [], empty, w}) => {
    if (o <= 0) return null;
    const g = trayGeom(x, y, comps, h);
    const W = w ?? g.w;
    return (
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1920} height={1080}>
        <rect x={x} y={y} width={W} height={h} rx={26} fill="#2d3340" stroke={rgba(C.slate, 0.8)} strokeWidth={3} />
        <rect x={x + 6} y={y + 6} width={W - 12} height={10} rx={5} fill={rgba('#ffffff', 0.06)} />
        {empty ? <rect x={x + 22} y={y + 22} width={W - 44} height={h - 44} rx={18} fill="#1b1f27" stroke={rgba(C.slate, 0.35)} strokeWidth={2} /> : null}
        {!empty ? g.comps.map((c, i) => {
          const sh = comps[i].shape;
          const rx = sh === 'rect' ? 14 : sh === 'oval' ? c.h / 2 : c.h / 2;
          const L = lit.includes(i) ? litP : 0;
          const ww = sh === 'round' ? Math.min(c.w, c.h) : c.w;
          const xx = sh === 'round' ? c.cx - ww / 2 : c.x;
          return <rect key={i} x={xx} y={c.y} width={ww} height={c.h} rx={rx} fill={L ? rgba(C.gold, 0.12 + 0.2 * L) : '#1b1f27'} stroke={L ? C.gold : rgba(C.slate, 0.45)} strokeWidth={L ? 3 : 2} />;
        }) : null}
        {rim.map((t, i) => rimP[i] > 0 ? <text key={i} x={g.comps[i].cx} y={y - 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={rimP[i]}>{t}</text> : null)}
      </svg>
    );
  };

// ------------------------------------------------------------------ coat-peg rail (arrays)
export const railGeom = (x: number, y: number, n = 5, pitch = 150) => ({
  pegX: (i: number) => x + 70 + i * pitch, y, end: x + 70 + (n - 1) * pitch + 80, start: x, n, pitch,
});
export const PegRail: React.FC<{x: number; y: number; n?: number; pitch?: number; o?: number; tags?: (i: number) => {t: string; o?: number; lift?: number; c?: string; edge?: number} | null; caps?: number; capR?: {o?: number; c?: string; flash?: number}; pulse?: number; nums?: number}> =
  ({x, y, n = 5, pitch = 150, o = 1, tags, caps = 0, capR = {}, pulse = 0, nums = 1}) => {
    if (o <= 0) return null;
    const g = railGeom(x, y, n, pitch);
    const tw = Math.min(110, pitch - 26), th = 84;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <rect x={g.start} y={y - 14} width={g.end - g.start} height={28} rx={8} fill={WOOD} stroke="#5e4630" strokeWidth={2} />
          {caps > 0 ? <rect x={g.start - 18} y={y - 30} width={18} height={60} rx={5} fill={C.slate} opacity={caps} /> : null}
          {caps > 0 ? <rect x={g.end} y={y - 30} width={18 + 6 * (capR.flash ?? 0)} height={60} rx={5} fill={capR.c ?? C.slate} opacity={caps * (capR.o ?? 1)} /> : null}
          {Array.from({length: n}, (_, i) => <g key={i}>
            <circle cx={g.pegX(i)} cy={y} r={11 + 4 * pulse} fill="#c9ccd4" stroke="#6b707c" strokeWidth={2} />
            <text x={g.pegX(i)} y={y - 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={nums}>{i}</text>
          </g>)}
        </svg>
        {tags ? Array.from({length: n}, (_, i) => {
          const tg = tags(i);
          if (!tg || (tg.o ?? 1) <= 0) return null;
          const lift = tg.lift ?? 0;
          return (
            <div key={i} style={{position: 'absolute', left: g.pegX(i) - tw / 2, top: y + 22 - lift * 40, width: tw, height: th, opacity: tg.o ?? 1}}>
              <div style={{position: 'absolute', left: tw / 2 - 1, top: -18, width: 2, height: 20, background: '#c9ccd4'}} />
              <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#2a2f3a', border: `3px solid ${(tg.edge ?? 0) > 0 ? rgba(C.teal, 0.3 + 0.7 * (tg.edge ?? 0)) : rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: lift ? `0 0 ${24 * lift}px ${rgba(C.gold, 0.5 * lift)}` : undefined}}>
                <span style={txt(40, 700, tg.c ?? C.gold, true)}>{tg.t}</span>
              </div>
            </div>
          );
        }) : null}
      </div>
    );
  };

// ------------------------------------------------------------------ desk and name cards
/** A desk drawn front-on: a top and two legs. */
export const Desk: React.FC<{x: number; y: number; w: number; h?: number; o?: number; label?: string}> = ({x, y, w, h = 200, o = 1, label}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={w} height={h}>
      <rect x={0} y={0} width={w} height={26} rx={6} fill={WOOD} stroke="#5e4630" strokeWidth={2} />
      <rect x={18} y={26} width={18} height={h - 26} fill="#6f5439" />
      <rect x={w - 36} y={26} width={18} height={h - 26} fill="#6f5439" />
      <rect x={18} y={26} width={w - 36} height={Math.min(60, h * 0.3)} fill="#5e4630" opacity={0.6} />
    </svg>
    {label ? <div style={{position: 'absolute', left: 0, width: w, top: 34, textAlign: 'center', ...txt(32, 700, CHALK, true)}}>{label}</div> : null}
  </div>
);
/** A folded name card (tent), front-on: a trapezoid face with text. Positioned by its bottom centre. */
export const TentCard: React.FC<{cx: number; by: number; w?: number; h?: number; o?: number; dim?: number; children?: React.ReactNode; edge?: string}> = ({cx, by, w = 300, h = 150, o = 1, dim = 0, children, edge = C.gold}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: cx - w / 2, top: by - h, width: w, height: h, opacity: o}}>
    <svg style={{position: 'absolute', left: 0, top: 0}} width={w} height={h}>
      <polygon points={`${w * 0.06},${h} ${w * 0.94},${h} ${w * 0.88},0 ${w * 0.12},0`} fill={dim ? `rgb(${Math.round(lerp(240, 120, dim))},${Math.round(lerp(234, 118, dim))},${Math.round(lerp(220, 112, dim))})` : '#f0eadc'} stroke={edge} strokeWidth={3} />
      <line x1={w * 0.12} y1={6} x2={w * 0.88} y2={6} stroke={rgba('#000000', 0.25)} strokeWidth={3} />
    </svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(46, 700, '#1b1e25', true), opacity: 1 - 0.4 * dim}}>{children}</div>
  </div>
);

/** Question card (gold) and answer card (green) for the pause beats. */
export const QA: React.FC<{x: number; y: number; w: number; h: number; c: string; p: number; label?: string; children?: React.ReactNode}> = ({x, y, w, h, c, p, label, children}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: `linear-gradient(180deg, ${rgba(c, 0.13)}, ${rgba(c, 0.05)})`, border: `3px solid ${rgba(c, 0.75)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.4)'}} />
    {label ? <div style={{position: 'absolute', left: 28, top: 18, ...txt(24, 800, c), letterSpacing: 3, textTransform: 'uppercase'}}>{label}</div> : null}
    {children}
  </div>
);
