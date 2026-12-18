// Timing helpers, text blocks and the C code pane. The station itself is in station.tsx (2D) and station3d.tsx (3D).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In} from './kit';

type S_ = ReturnType<typeof useS>;
type K = string | number;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const since = (S: S_, k: K, d = 0) => S.f - S.at(k, d);
/** 0..1 over dur frames from a cue, eased. */
export const ez = (S: S_, k: K, dur = 20, d = 0) => S.ease(k, dur, d);
/** 0..1 over dur frames from a cue, linear. */
export const li = (S: S_, k: K, dur = 15, d = 0) => S.lin(k, dur, d);
/** A smooth 0..1 between two cues (or frame numbers). */
export const span = (S: S_, a: K, b: K, da = 0, db = 0) => { const x = S.at(a, da), y = Math.max(x + 1, S.at(b, db)); return clamp01((S.f - x) / (y - x)); };
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** Mixes two #rrggbb colours. */
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b), k = clamp01(t);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
/** Formats a number with thousands commas. */
export const fmt = (x: number, dp = 0) => x.toLocaleString('en-US', {minimumFractionDigits: dp, maximumFractionDigits: dp});

// ---------------------------------------------------------------- text
/** A short line of text on a dark panel. */
export const Pane: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; center?: boolean; nowrap?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, at = 0, d = 0, out, s = 30, c = C.text, center, nowrap, children, style}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w}>
    <div style={{display: 'inline-block', width: w ? '100%' : undefined, boxSizing: 'border-box', background: 'rgba(8,15,27,0.82)', border: `1.5px solid ${rgba(C.dim, 0.28)}`, borderRadius: 12, padding: '10px 20px', fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.3, textAlign: center ? 'center' : undefined, whiteSpace: nowrap ? 'nowrap' : undefined, ...style}}>{children}</div>
  </In>
);
/** A sum in mono with units. */
export const Sum: React.FC<{x: number; y: number; at?: K; d?: number; s?: number; w?: number; c?: string; children?: React.ReactNode; out?: K}> = ({x, y, at = 0, d = 0, s = 32, w, c = C.text, children, out}) => (
  <In at={at} d={d} x={x} y={y} w={w} out={out} from="left">
    <div style={{display: 'inline-block', background: 'rgba(8,15,27,0.82)', borderRadius: 12, padding: '8px 18px', border: `1.5px solid ${rgba(C.amber, 0.35)}`, fontFamily: MONO, fontSize: s, fontWeight: 600, color: c, whiteSpace: 'nowrap'}}>{children}</div>
  </In>
);
/** A word set off in a colour. */
export const B: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.amber, children}) => <b style={{color: c, fontWeight: 800}}>{children}</b>;

// ---------------------------------------------------------------- C code
const KW = /^(volatile|void|while|if|else|return|for|static|const)$/;
const TY = /^(uint16_t|uint8_t|uint32_t|int|char|bool)$/;
const CODE = {kw: '#8fc3e6', ty: '#e9c77c', fn: '#f6f2e8', num: '#f0a46a', com: '#7d90a9', punct: '#b4c0d0', id: '#dbe5f0'};
/** One line of C, coloured: keywords ice, types amber, calls bright, numbers ember, comments grey-blue. */
export const CLine: React.FC<{t: string}> = ({t}) => {
  const ci = t.indexOf('//');
  const body = ci >= 0 ? t.slice(0, ci) : t, com = ci >= 0 ? t.slice(ci) : '';
  const parts = body.split(/(\b0x[0-9A-Fa-f]+\b|\b\d+\b|\b[A-Za-z_]\w*\b|\s+|[^\sA-Za-z_0-9]+)/).filter(x => x);
  return <>{parts.map((p, i) => {
    let c = CODE.punct, w = 500;
    if (KW.test(p)) c = CODE.kw, w = 700;
    else if (TY.test(p)) c = CODE.ty;
    else if (/^(0x[0-9A-Fa-f]+|\d+)$/.test(p)) c = CODE.num;
    else if (/^[A-Za-z_]\w*$/.test(p)) { const rest = parts.slice(i + 1).join(''); c = /^\s*\(/.test(rest) ? CODE.fn : CODE.id; if (c === CODE.fn) w = 700; }
    return <span key={i} style={{color: c, fontWeight: w}}>{p}</span>;
  })}{com ? <span style={{color: CODE.com, fontStyle: 'italic'}}>{com}</span> : null}</>;
};
/** A C listing on a dark panel. hl: 0-based lines lit amber; dim: lines dimmed; mark: one line with an ember bar. */
export const Code: React.FC<{x: number; y: number; w?: number; text: string; s?: number; lh?: number; at?: K; d?: number; hl?: number[]; dim?: number[]; style?: React.CSSProperties; pad?: string}> = ({x, y, w, text, s = 26, lh = 1.32, at = 0, d = 0, hl = [], dim = [], style, pad = '12px 22px'}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade">
    <div style={{background: 'rgba(7,13,24,0.92)', border: `2px solid ${rgba(C.ice, 0.35)}`, borderRadius: 14, padding: pad, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', ...style}}>
      {text.split('\n').map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: lh, whiteSpace: 'pre', opacity: dim.includes(i) ? 0.32 : 1, background: hl.includes(i) ? rgba(C.amber, 0.22) : undefined, boxShadow: hl.includes(i) ? `inset 5px 0 0 ${C.amber}` : undefined, borderRadius: 4, padding: '0 8px', margin: '0 -8px'}}><CLine t={l || ' '} /></div>)}
    </div>
  </In>
);
