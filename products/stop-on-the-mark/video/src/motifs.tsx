// Timing helpers, text blocks, the C code pane, and the samplers that read the baked models in values.json.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In} from './kit';
import {clamp01, lerp} from './rail';
import {V} from './values';

type S_ = ReturnType<typeof useS>;
type K = string | number;
export {clamp01, lerp};
export const since = (S: S_, k: K, d = 0) => S.f - S.at(k, d);
/** 0..1 over dur frames from a cue, eased. */
export const ez = (S: S_, k: K, dur = 20, d = 0) => S.ease(k, dur, d);
/** 0..1 over dur frames from a cue, linear. */
export const li = (S: S_, k: K, dur = 15, d = 0) => S.lin(k, dur, d);
/** A smooth 0..1 between two cues (or frame numbers). */
export const span = (S: S_, a: K, b: K, da = 0, db = 0) => { const x = S.at(a, da), y = Math.max(x + 1, S.at(b, db)); return clamp01((S.f - x) / (y - x)); };
/** Piecewise-linear retiming: pairs of [frame, model time]; held at both ends. */
export const warp = (f: number, pts: [number, number][]) => {
  if (f <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (f <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (f - pts[i - 1][0]) / Math.max(1e-6, pts[i][0] - pts[i - 1][0]));
  return pts[pts.length - 1][1];
};

// ---------------------------------------------------------------- the baked models
type PidQ = {t: number; x: number; e: number; P: number; I: number; D: number; out: number; duty: number};
export const PID = V.pid.curves as Record<'P' | 'PI' | 'PID' | 'tooP' | 'tooI' | 'PD', PidQ[]>;
/** A P-I-D run at model time t (s), linearly between its 50 ms samples. */
export const pidAt = (run: keyof typeof PID, t: number): PidQ => {
  const c = PID[run], dt = c[1].t - c[0].t;
  const u = Math.max(0, Math.min(c.length - 1.0001, t / dt)), i = Math.floor(u), k = u - i, a = c[i], b = c[i + 1];
  const o: any = {};
  for (const key of Object.keys(a)) o[key] = lerp((a as any)[key], (b as any)[key], k);
  return o;
};
type ProfQ = {t: number; a: number; v: number; x: number};
export const PROF = V.profiles.curves as Record<'tri' | 'trap' | 'scurve' | 'trap3' | 'scurve4', ProfQ[]>;
/** A motion profile at time t (s), between its 0.25 s samples; held at rest after the last sample. */
export const profAt = (p: keyof typeof PROF, t: number): ProfQ => {
  const c = PROF[p], dt = c[1].t - c[0].t;
  if (t >= c[c.length - 1].t) return c[c.length - 1];
  const u = Math.max(0, t / dt), i = Math.floor(u), k = u - i, a = c[i], b = c[i + 1];
  return {t, a: k < 0.5 ? a.a : b.a, v: lerp(a.v, b.v, k), x: lerp(a.x, b.x, k)};
};
/** Exact acceleration of each profile (the samples are 0.25 s apart; the steps must be sharp). */
export const accelAt = (p: keyof typeof PROF, t: number) => {
  const A = V.profiles.a_max, T4 = V.profiles.scurve.arrive_s / 4, J = A / T4;
  if (p === 'tri') return t < 0 ? 0 : t < 9 ? A : t < 18 ? -A : 0;
  if (p === 'trap') return t < 0 ? 0 : t < 4 ? A : t < 20.25 ? 0 : t < 24.25 ? -A : 0;
  if (p === 'trap3') return t < 0 ? 0 : t < 3 ? A : t < 27 ? 0 : t < 30 ? -A : 0;
  if (p === 'scurve') return t < 0 ? 0 : t < T4 ? J * t : t < 2 * T4 ? A - J * (t - T4) : t < 3 * T4 ? -J * (t - 2 * T4) : t < 4 * T4 ? -A + J * (t - 3 * T4) : 0;
  const T = 4, Jc = A / T;
  return t < 0 ? 0 : t < T ? Jc * t : t < 2 * T ? A - Jc * (t - T) : t < 20.25 ? 0 : t < 24.25 ? -Jc * (t - 20.25) : t < 28.25 ? -A + Jc * (t - 24.25) : 0;
};
/** Format mm for the gap label: one decimal under 10, else one decimal anyway (the model's precision). */
export const mm = (v: number, dp = 1) => `${Math.abs(v) < 0.05 ? '0.0' : Math.abs(v).toFixed(dp)} mm`;

// ---------------------------------------------------------------- text blocks
/** A short line of text on a soft dark panel. */
export const Pane: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties; from?: any}> = ({x, y, w, at = 0, d = 0, out, s = 30, c = C.text, center, children, style, from}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
    <div style={{display: 'inline-block', width: w ? '100%' : undefined, boxSizing: 'border-box', background: 'rgba(12,14,17,0.82)', border: `1.5px solid ${rgba(C.dim, 0.28)}`, borderRadius: 12, padding: '10px 20px', fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.3, textAlign: center ? 'center' : undefined, ...style}}>{children}</div>
  </In>
);
/** A word in mono with a tint, inside running text. */
export const K_: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.brass, children}) => <span style={{fontFamily: MONO, color: c, background: rgba(c, 0.12), borderRadius: 6, padding: '0 6px'}}>{children}</span>;
/** A small label in SVG with a dark backing (for text over the baize or the track). */
export const SLabel: React.FC<{x: number; y: number; t: string; s?: number; c?: string; anchor?: 'start' | 'middle' | 'end'; o?: number; mono?: boolean; w?: number; bold?: number}> = ({x, y, t, s = 24, c = C.text, anchor = 'middle', o = 1, mono, bold = 700}) => {
  const w = t.length * s * (mono ? 0.62 : 0.56) + 22;
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return (
    <g opacity={o}>
      <rect x={x0} y={y - s * 0.95} width={w} height={s * 1.45} rx={s * 0.3} fill="rgba(12,14,17,0.82)" />
      <text x={x0 + w / 2} y={y} textAnchor="middle" fontFamily={mono ? MONO : FONT} fontWeight={bold} fontSize={s} fill={c} style={{whiteSpace: 'pre'}}>{t}</text>
    </g>
  );
};

// ---------------------------------------------------------------- C code
const KW = new Set(['int', 'int16_t', 'uint16_t', 'uint8_t', 'void', 'return', 'if', 'else', 'for', 'while', 'const', 'static', 'unsigned', 'float']);
const COL = {kw: '#8fc1e3', num: '#f0b86e', com: '#8e978f', id: C.text, punct: '#b9bdb4', fn: '#9fd6a8'};
/** One line of C, tokenised for a light syntax palette. */
export const CLine: React.FC<{line: string}> = ({line}) => {
  const out: React.ReactNode[] = [];
  const re = /(\/\/.*$)|(\b\d[\d,]*\b)|([A-Za-z_][A-Za-z0-9_]*)(\s*\()?|(\s+)|([^\sA-Za-z0-9_]+)/g;
  let m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(line))) {
    if (m[1]) out.push(<span key={k++} style={{color: COL.com, fontStyle: 'italic'}}>{m[1]}</span>);
    else if (m[2]) out.push(<span key={k++} style={{color: COL.num}}>{m[2]}</span>);
    else if (m[3]) { out.push(<span key={k++} style={{color: KW.has(m[3]) ? COL.kw : m[4] ? COL.fn : COL.id}}>{m[3]}</span>); if (m[4]) out.push(<span key={k++} style={{color: COL.punct}}>{m[4]}</span>); }
    else if (m[5]) out.push(<span key={k++}>{m[5]}</span>);
    else out.push(<span key={k++} style={{color: COL.punct}}>{m[6]}</span>);
  }
  return <>{out}</>;
};
/** A block of C on a dark panel. lines: each with an optional colour bar (the P, I or D term), a tag and its own cue. */
export type CodeLine = {t: string; bar?: string; tag?: string; at?: K; n?: number};
export const Code: React.FC<{x: number; y: number; w?: number; lines: CodeLine[]; s?: number; at?: K; d?: number; out?: K; title?: string; hl?: number; style?: React.CSSProperties}> = ({x, y, w, lines, s = 27, at = 0, d = 0, out, title, hl = -1, style}) => {
  const S = useS();
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={w}>
      <div style={{background: 'rgba(10,12,14,0.9)', border: `2px solid ${rgba(C.steel, 0.35)}`, borderRadius: 14, padding: '14px 22px', boxShadow: '0 16px 40px rgba(0,0,0,0.45)', ...style}}>
        {title ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, marginBottom: 6, letterSpacing: 1.5, textTransform: 'uppercase'}}>{title}</div> : null}
        {lines.map((l, i) => {
          const o = l.at === undefined ? 1 : S.lin(l.at, 10);
          if (l.at !== undefined && !S.on(l.at)) return null;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: o, background: hl === i ? rgba(l.bar || C.brass, 0.16) : undefined, borderRadius: 6, margin: '0 -8px', padding: '0 8px'}}>
              <div style={{width: 6, alignSelf: 'stretch', borderRadius: 3, background: l.bar || 'transparent'}} />
              <div style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre'}}><CLine line={l.n === undefined ? l.t : l.t.slice(0, Math.max(0, Math.floor(l.n)))} /></div>
              {l.tag ? <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: C.bg, background: C.brass, borderRadius: 6, padding: '1px 8px', whiteSpace: 'nowrap'}}>{l.tag}</div> : null}
            </div>
          );
        })}
      </div>
    </In>
  );
};

/** A speed that follows target(frame) with a first-order lag of tau frames (the plant's 0.5 s by default),
    summed from frame 0 to f. Returns where it has got to and how fast it is going (px a frame). Pure in f. */
export const lagRun = (f: number, target: (k: number) => number, tau = V.pid.plant.tau_s * 30) => {
  let v = 0, x = 0;
  for (let k = 0; k < f; k++) { v += (target(k) - v) / tau; x += v; }
  return {x, v};
};
