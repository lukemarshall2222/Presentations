// The Last Line Returns: this video's own elements and its canal world.
// Recurring: the lock (a chamber between two pairs of mitre gates; in-gate left, out-gate right, an optional
// stop plank shaped like a semicolon), boats with a value painted on the deck (an empty deck is `()`), and a
// staged compiler message (rustc's text, each line on its own key, underline lines drawn left to right).
// All SVG pieces use frame coordinates (1920×1080) and sit inside the kit's <Svg>.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {paintRustc, ADV, LH} from './rustkit';
import {R, monoStack} from './palette';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

// canal accents (illustrations only)
export const WATER = '#2b4a5e';
export const WATER_LIT = '#3a6782';
export const WALL = '#5a5f6b';
export const BEAM = '#c9a45a';
export const HULL = '#3a404d';

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
/** Inline mono. */
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: monoStack(MONO), fontStyle: 'normal', fontSize: '0.92em', color: c}}>{t}</span>;

/** A label placed at x, y that fades/rises in on a key. */
export const Lab: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; it?: boolean; out?: K; dim?: K; center?: boolean; mono?: boolean; wrap?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 30, c = C.text, wt = 600, it, out, dim, center, mono, wrap, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from="up" out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, whiteSpace: wrap ? 'normal' : 'nowrap', ...style}}>{children}</div>
    </In>
  );

/** A rounded caption card (soft border in a colour). */
export const Note: React.FC<{at: K; d?: number; x: number; y: number; w?: number; c?: string; s?: number; out?: K; dim?: K; from?: any; solid?: boolean; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, c = C.blue, s = 30, out, dim, from = 'up', solid, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{boxSizing: 'border-box', padding: '14px 24px', borderRadius: 16, background: solid ? `linear-gradient(180deg, ${C.panel2}, ${C.panel})` : rgba(c, 0.1), border: `2.5px solid ${rgba(c, 0.75)}`, borderLeft: `8px solid ${c}`,
        ...txt(s, 600, C.text), whiteSpace: 'normal', lineHeight: 1.3, boxShadow: '0 14px 36px rgba(0,0,0,0.35)'}}>{children}</div>
    </In>
  );

/** A band along the bottom of the frame. */
export const Band: React.FC<{at: K; d?: number; c?: string; y?: number; s?: number; children?: React.ReactNode}> = ({at, d = 0, c = C.green, y = 920, s = 34, children}) => (
  <In at={at} d={d} x={160} y={y} w={1600} from="up">
    <div style={{boxSizing: 'border-box', textAlign: 'center', padding: '16px 30px', borderRadius: 18, background: rgba(c, 0.12), border: `2.5px solid ${rgba(c, 0.8)}`, ...txt(s, 700, C.text), whiteSpace: 'normal'}}>{children}</div>
  </In>
);

/** A big ✓ or ✗ mark that pops in. */
export const Mark: React.FC<{at: K; d?: number; x: number; y: number; ok?: boolean; s?: number}> = ({at, d = 0, x, y, ok = true, s = 84}) => (
  <In at={at} d={d} x={x} y={y} from="pop">
    <div style={{width: s, height: s, borderRadius: s / 2, background: rgba(ok ? C.green : C.red, 0.16), border: `4px solid ${ok ? C.green : C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s * 0.6, 800, ok ? C.green : C.red)}}>{ok ? '✓' : '✗'}</div>
  </In>
);

// ------------------------------------------------------------------------------------------ boats
/** A boat seen from above, bow to the right, with a value painted on its deck. val null = an empty deck, `()`. */
export const Boat: React.FC<{x: number; y: number; val?: string | null; c?: string; o?: number; k?: number; a?: number; ghost?: boolean; w?: number; bare?: boolean}> = ({x, y, val = null, c = C.gold, o = 1, k = 1, a = 0, ghost, w: w0, bare}) => {
  if (o <= 0) return null;
  const t = val ?? '()';
  const w = w0 ?? (bare ? 110 : Math.max(120, t.length * 19 + 64)), h = 58;
  const x0 = -w / 2, x1 = w / 2;
  const hull = `M${x0 + 14},${-h / 2} L${x1 - 30},${-h / 2} Q${x1 + 6},${-h / 2 + 4} ${x1 + 14},0 Q${x1 + 6},${h / 2 - 4} ${x1 - 30},${h / 2} L${x0 + 14},${h / 2} Q${x0},${h / 2} ${x0},${h / 2 - 14} L${x0},${-h / 2 + 14} Q${x0},${-h / 2} ${x0 + 14},${-h / 2} Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${a}) scale(${k})`} opacity={o}>
      <path d={hull} fill={ghost ? 'none' : HULL} stroke={ghost ? rgba(C.slate, 0.8) : '#9aa3b5'} strokeWidth={3} strokeDasharray={ghost ? '8 7' : undefined} />
      {bare ? null : <><rect x={x0 + 10} y={-h / 2 + 9} width={w - 34} height={h - 18} rx={8} fill={val === null || ghost ? 'none' : rgba('#0b0c10', 0.55)} stroke={val === null ? rgba(C.dim, 0.8) : 'none'} strokeWidth={2.5} strokeDasharray={val === null ? '6 5' : undefined} />
      <text x={x0 + 10 + (w - 34) / 2} y={11} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={val === null ? C.dim : ghost ? rgba(c, 0.8) : c} transform={a ? `rotate(${-a} ${x0 + 10 + (w - 34) / 2} 0)` : undefined}>{t}</text></>}
    </g>
  );
};

// ------------------------------------------------------------------------------------------ the lock
/** Mitre gates (one pair) across a channel at gx, between walls y0 and y1. open 0..1 swings the leaves back to the walls. */
export const Gate: React.FC<{gx: number; y0: number; y1: number; open?: number; c?: string; o?: number; beams?: boolean}> = ({gx, y0, y1, open = 0, c = '#d8dbe2', o = 1, beams = true}) => {
  const h = y1 - y0, L = Math.hypot(h / 2, h * 0.22);
  const a0 = Math.atan2(h / 2, -h * 0.22), a1 = Math.atan2(8, -L);
  const a = lerp(a0, a1, clamp01(open));
  const tx = gx + Math.cos(a) * L, ty = y0 + Math.sin(a) * L;
  const bx = gx + Math.cos(a) * L * 0.4, by = y0 - Math.sin(a) * L * 0.4;
  return (
    <g opacity={o}>
      <line x1={gx} y1={y0} x2={tx} y2={ty} stroke={c} strokeWidth={9} strokeLinecap="round" />
      <line x1={gx} y1={y1} x2={tx} y2={y1 - (ty - y0)} stroke={c} strokeWidth={9} strokeLinecap="round" />
      {beams ? <>
        <line x1={gx} y1={y0} x2={bx} y2={by} stroke={BEAM} strokeWidth={7} strokeLinecap="round" />
        <line x1={gx} y1={y1} x2={bx} y2={y1 + (y0 - by)} stroke={BEAM} strokeWidth={7} strokeLinecap="round" />
      </> : null}
    </g>
  );
};

/** The stop plank, shaped like a semicolon, standing in the grooves at px across the channel y0..y1.
    drop 0..1 lowers it in from above; lift 0..1 raises it out. */
export const Plank: React.FC<{px: number; y0: number; y1: number; drop?: number; lift?: number; c?: string}> = ({px, y0, y1, drop = 1, lift = 0, c = C.red}) => {
  if (drop <= 0) return null;
  const h = y1 - y0;
  const off = (1 - drop) * -h * 0.9 - lift * h * 1.1;
  const o = clamp01(drop * 2) * (1 - clamp01(lift * 1.3));
  return (
    <g opacity={o}>
      <rect x={px - 9} y={y0 - 6 + off} width={18} height={h + 12} rx={5} fill={rgba(c, 0.45)} stroke={c} strokeWidth={2} />
      <text x={px} y={y0 + h * 0.62 + off} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={h * 0.95} fill={c} stroke="#0b0c10" strokeWidth={3} paintOrder="stroke">;</text>
    </g>
  );
};

export type LockProps = {
  x: number; y: number; w: number; h: number; p?: number; water?: number; inOpen?: number; outOpen?: number;
  inLabel?: React.ReactNode; outLabel?: React.ReactNode; labelAt?: number; plank?: number; plankLift?: number; outGlow?: number; tails?: boolean;
};
/** Recurring element 5: a lock chamber from above. Walls draw in with p; water brightens with `water`. */
export const Lock: React.FC<LockProps> = ({x, y, w, h, p = 1, water = 0.5, inOpen = 0, outOpen = 0, inLabel, outLabel, labelAt = 1, plank = 0, plankLift = 0, outGlow = 0, tails = true}) => {
  if (p <= 0) return null;
  const gi = x + 34, go = x + w - 34;
  const wl = interpolate(p, [0, 0.6], [0, 1], CL), go_ = interpolate(p, [0.5, 1], [0, 1], CL);
  return (
    <g>
      {tails ? <>
        <rect x={x - 90} y={y + 14} width={90} height={h - 28} fill={rgba(WATER, 0.7 * wl)} />
        <rect x={x + w} y={y + 14} width={90} height={h - 28} fill={rgba(WATER, 0.7 * wl)} />
      </> : null}
      <rect x={x} y={y} width={w * wl} height={h} fill={mix(WATER, WATER_LIT, water)} opacity={0.95} />
      {[0, 1].map(i => <line key={i} x1={x - 6} y1={i ? y + h : y} x2={x - 6 + (w + 12) * wl} y2={i ? y + h : y} stroke={WALL} strokeWidth={14} strokeLinecap="round" />)}
      {/* grooves for the stop plank, just outside the out-gate */}
      <rect x={go + 18} y={y - 14} width={14} height={10} fill={rgba(C.slate, 0.7 * go_)} />
      <rect x={go + 18} y={y + h + 4} width={14} height={10} fill={rgba(C.slate, 0.7 * go_)} />
      <Gate gx={gi} y0={y} y1={y + h} open={inOpen} o={go_} />
      {outGlow > 0 ? <rect x={go - 26} y={y - 10} width={52} height={h + 20} rx={14} fill={rgba(C.green, 0.25 * outGlow)} stroke={rgba(C.green, 0.9 * outGlow)} strokeWidth={3} /> : null}
      <Gate gx={go} y0={y} y1={y + h} open={outOpen} o={go_} />
      <Plank px={go + 25} y0={y} y1={y + h} drop={plank} lift={plankLift} />
      {inLabel ? <text x={gi} y={y - 56} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.teal} opacity={go_ * labelAt}>{inLabel}</text> : null}
      {outLabel ? <text x={go} y={y - 56} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.teal} opacity={go_ * labelAt}>{outLabel}</text> : null}
    </g>
  );
};

// ------------------------------------------------------------------------------------------ staged rustc message
export type MsgLine = {at: K; d?: number; split?: {col: number; at: K}; glow?: {from: number; to: number; at: K; c?: string; out?: K}; dimAt?: K};
/** rustc's message, coloured by the kit's paintRustc, each line on its own key; underline lines draw left to right. */
export const Msg: React.FC<{text: string; x: number; y: number; s?: number; at: K; lineAt: (MsgLine | K)[]; w?: number; out?: K; dim?: K}> = ({text, x, y, s = 24, at, lineAt, w, out, dim}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const L = text.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
  const level = /^\s*warning/.test(L[0]) ? 'warning' : 'error';
  const col = level === 'error' ? R.err : R.warn;
  const W = w ?? Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 64 + 8);
  const H = 44 + L.length * s * LH;
  const o = (out === undefined ? 1 : 1 - S.lin(out, 8)) * (dim === undefined ? 1 : 1 - 0.6 * S.lin(dim, 10));
  const sp = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 24}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(col, 0.45)}`, borderLeft: `6px solid ${col}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      {L.map((l, i) => {
        const spec = lineAt[i] ?? at;
        const m: MsgLine = typeof spec === 'object' ? spec : {at: spec};
        if (!S.on(m.at, m.d ?? 0)) return null;
        const under = /^\s*\d*\s*\|\s*[\^\-|]/.test(l);
        const draw = under ? S.ease(m.at, 14, m.d ?? 0) : 1;
        const op = S.lin(m.at, 6, m.d ?? 0);
        let cut = l.length * draw;
        if (m.split && !S.on(m.split.at)) cut = Math.min(cut, m.split.col);
        else if (m.split) cut = Math.max(Math.min(cut, m.split.col), m.split.col + (l.length - m.split.col) * S.ease(m.split.at, 12));
        const g = m.glow && S.on(m.glow.at) ? S.ease(m.glow.at, 10) * (m.glow.out === undefined ? 1 : 1 - S.lin(m.glow.out, 10)) : 0;
        const dm = m.dimAt === undefined ? 1 : 1 - 0.6 * S.lin(m.dimAt, 10);
        return (
          <React.Fragment key={i}>
            {g > 0 ? <div style={{position: 'absolute', left: 32 + m.glow!.from * s * ADV - 6, top: 22 + i * s * LH, width: (m.glow!.to - m.glow!.from) * s * ADV + 12, height: s * LH, borderRadius: 6, background: rgba(m.glow!.c ?? C.red, 0.22 * g), border: `2px solid ${rgba(m.glow!.c ?? C.red, 0.8 * g)}`}} /> : null}
            <div style={{position: 'absolute', left: 32, top: 22 + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: op * dm,
              clipPath: `inset(0 ${Math.max(0, (l.length - cut) * s * ADV)}px 0 0)`}}>
              {paintRustc(l, level)}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** A single rustc header line (e.g. the pause answers' one-line errors), coloured as rustc does. */
export const ErrLine: React.FC<{at: K; d?: number; x: number; y: number; s?: number; t: string}> = ({at, d = 0, x, y, s = 26, t}) => (
  <In at={at} d={d} x={x} y={y} from="up">
    <div style={{display: 'inline-block', padding: '10px 22px', borderRadius: 12, background: R.term, border: `2px solid ${rgba(C.red, 0.45)}`, borderLeft: `6px solid ${C.red}`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', lineHeight: 1.4}}>{paintRustc(t, 'error')}</div>
  </In>
);

/** A gold question card / green answer card frame (pause beats). */
export const QCard: React.FC<{at: K; x: number; y: number; w: number; h: number; c?: string; label?: string; children?: React.ReactNode}> = ({at, x, y, w, h, c = C.gold, label = 'Your turn', children}) => (
  <In at={at} x={x} y={y} w={w} h={h} from="up">
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: rgba(c, 0.07), border: `2.5px solid ${rgba(c, 0.7)}`, borderTop: `6px solid ${c}`}} />
    <div style={{position: 'absolute', left: 28, top: 18, ...txt(26, 800, c), letterSpacing: 2, textTransform: 'uppercase'}}>{label}</div>
    {children}
  </In>
);

/** A pulse 0..1..0 over n frames from a key (for brief glows). */
export const usePulse = (k: K, n = 18) => {
  const S = useS();
  if (!S.on(k)) return 0;
  const t = (S.f - S.at(k)) / n;
  return t >= 1 ? 0 : Math.sin(Math.PI * t);
};
