// The recurring pieces of "The Rust You Already Write": the sealed envelope (a value that exists but is
// not yet known) and its gold wires, memory slots for tuples and Vecs, the loop wall (with an optional
// gland), the gold question line for pause beats, captions, and small text helpers. Everything else
// comes from the shared kit (kit.tsx, verus.tsx, fx.tsx, lib.tsx).
import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL, In} from './kit';

type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Text styles: words (Figtree) and code (JetBrains Mono). Every raw element gets an explicit colour. */
export const tx = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.2});
export const mn = (s: number, c: string = C.text, w = 500): React.CSSProperties => ({fontFamily: MONO, fontSize: s, fontWeight: w, color: c, whiteSpace: 'pre', lineHeight: 1.25});

/** Absolutely placed plain block (no spring): appears with a fade on `at`, fades on `out`. */
export const At: React.FC<{at?: K; d?: number; out?: K; x?: number; y?: number; w?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({at = 0, d = 0, out, x = 0, y = 0, w, o = 1, style, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const op = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 8)) * o;
  if (op <= 0.001) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: op, ...style}}>{children}</div>;
};

/** A gold question at the bottom centre (pause beats). */
export const Ask: React.FC<{at: K; y?: number; out?: K; children?: React.ReactNode}> = ({at, y = 930, out, children}) => (
  <In at={at} out={out} x={160} y={y} w={1600} from="up">
    <div style={{...tx(36, 800, C.gold), textAlign: 'center'}}>{children}</div>
  </In>
);

/** A one-line caption, centred, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; c?: string; s?: number; out?: K; x?: number; w?: number; children?: React.ReactNode}> = ({at, d = 0, y = 940, c = C.gold, s = 34, out, x = 100, w = 1720, children}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from="fade">
    <div style={{...tx(s, 800, c), textAlign: 'center'}}>{children}</div>
  </In>
);

// ---------------------------------------------------------------- memory slots
/** One memory slot: a blue box holding a value. dashed = empty (to be filled). */
export const Slot: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; dashed?: boolean; glow?: number; s?: number; children?: React.ReactNode; o?: number}> = ({x, y, w = 110, h = 80, c = C.blue, dashed, glow = 0, s = 36, children, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 12, opacity: o,
    border: `3px ${dashed ? 'dashed' : 'solid'} ${dashed ? rgba(c, 0.7) : c}`, background: dashed ? 'transparent' : rgba(c, 0.14),
    boxShadow: glow ? `0 0 ${28 * glow}px ${rgba(C.gold, 0.8 * glow)}` : undefined,
    display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(s, C.text, 700)}}>{children}</div>
);

// ---------------------------------------------------------------- the sealed envelope (recurring 1)
/**
 * A lilac envelope with a wax seal: a value that exists but isn't known yet. Positioned by its top-left.
 * seal: 0..1 press of the seal (1 = pressed shut); open: 0..1 (flap lifts, value slides out above).
 * label: mono text under it; addr: text written on its face; val: what slides out when it opens.
 */
export const Env: React.FC<{x: number; y: number; w?: number; seal?: number; open?: number; label?: React.ReactNode; addr?: React.ReactNode; addrP?: number; val?: React.ReactNode; valC?: string; o?: number; glow?: number; labelS?: number; labelAbove?: boolean}> =
  ({x, y, w = 150, seal = 1, open = 0, label, addr, addrP = 1, val, valC = C.gold, o = 1, glow = 0, labelS = 24, labelAbove}) => {
    const h = w * 0.64;
    const fy = interpolate(open, [0, 1], [h * 0.56, -h * 0.5], CL);
    const sealO = seal * (1 - clamp01(open * 3));
    const sealS = lerp(1.7, 1, seal);
    const vp = clamp01((open - 0.35) / 0.65);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
        {val !== undefined && vp > 0 ? (
          <div style={{position: 'absolute', left: w * 0.14, width: w * 0.72, top: lerp(h * 0.3, -h * 0.95, vp), height: h * 0.62, borderRadius: 8, background: '#f3efe6', border: `3px solid ${valC}`, boxShadow: `0 0 18px ${rgba(valC, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(Math.max(24, w * 0.2), '#16181d', 700), opacity: vp}}>{val}</div>
        ) : null}
        <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <rect x={1.5} y={1.5} width={w - 3} height={h - 3} rx={6} fill="#3b3160" stroke={C.violet} strokeWidth={3} style={{filter: glow ? `drop-shadow(0 0 ${12 * glow}px ${C.gold})` : undefined}} />
          <path d={`M2,${h - 2} L${w / 2},${h * 0.48} L${w - 2},${h - 2}`} fill="none" stroke={rgba(C.violet, 0.6)} strokeWidth={2.5} />
          <path d={`M2,2 L${w / 2},${fy} L${w - 2},2 Z`} fill={open > 0.5 ? '#2c2448' : '#4a3d78'} stroke={C.violet} strokeWidth={3} strokeLinejoin="round" />
          {sealO > 0.01 ? (
            <g opacity={sealO} transform={`translate(${w / 2} ${h * 0.56}) scale(${sealS})`}>
              <circle r={w * 0.1} fill="#8a3b5c" stroke="#5e2440" strokeWidth={2} />
              <circle r={w * 0.055} fill="none" stroke="#c76a90" strokeWidth={2} />
            </g>
          ) : null}
        </svg>
        {addr !== undefined && addrP > 0 ? (
          <div style={{position: 'absolute', left: 0, width: w, top: h * 0.74, textAlign: 'center', ...mn(Math.max(22, w * 0.09), C.gold, 700), opacity: addrP}}>{addr}</div>
        ) : null}
        {label !== undefined ? (
          <div style={{position: 'absolute', left: -80, width: w + 160, top: labelAbove ? -labelS * 1.6 : h + 8, textAlign: 'center', ...mn(labelS, C.violet, 700)}}>{label}</div>
        ) : null}
      </div>
    );
  };

/** A gold wire (SVG path) drawn by p in 0..1. Give it inside an <Svg>. */
export const Wire: React.FC<{d: string; p?: number; c?: string; w?: number; dash?: boolean; o?: number}> = ({d, p = 1, c = C.gold, w = 5, dash, o = 1}) => {
  if (p <= 0) return null;
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={dash ? '0.012 0.012' : '1 1'} strokeDashoffset={dash ? 0 : 1 - p} opacity={(dash ? p : 1) * o} />;
};

// ---------------------------------------------------------------- the loop wall (recurring 4)
/** A dashed teal wall around a loop body; it rises from the bottom on `at`. gland: a ringed hole at gy (0..1 opening). */
export const Wall: React.FC<{x: number; y: number; w: number; h: number; at: K; d?: number; gy?: number; gland?: number; label?: string; o?: number}> = ({x, y, w, h, at, d = 0, gy, gland = 0, label = 'loop', o = 1}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 20, d);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <g style={{transformOrigin: `0 ${h}px`, transform: `scaleY(${p})`}}>
          <rect x={4} y={4} width={w - 8} height={h - 8} rx={20} fill={rgba(C.teal, 0.05)} stroke={C.teal} strokeWidth={8} strokeDasharray="22 14" />
        </g>
        {gy !== undefined && gland > 0 ? (
          <g transform={`translate(4 ${gy})`}>
            <circle r={26 * gland} fill={C.bg} stroke={C.gold} strokeWidth={5} />
            <circle r={36 * gland} fill="none" stroke={rgba(C.gold, 0.6)} strokeWidth={3} />
          </g>
        ) : null}
      </svg>
      <div style={{position: 'absolute', left: 24, top: -40, ...tx(26, 800, C.teal), opacity: p, letterSpacing: 2, textTransform: 'uppercase'}}>{label}</div>
    </div>
  );
};

/** A small pill label. */
export const Pill: React.FC<{c?: string; s?: number; mono?: boolean; solid?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 26, mono, solid, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.6}px`, borderRadius: 999, fontSize: s, fontWeight: 700, fontFamily: mono ? MONO : FONT,
    color: solid ? C.bg : c, background: solid ? c : rgba(c, 0.14), border: `2px solid ${rgba(c, 0.75)}`, whiteSpace: 'nowrap', lineHeight: 1.2, ...style}}>{children}</span>
);

/** A plain dark panel with a coloured edge, absolutely placed. */
export const Panel: React.FC<{x: number; y: number; w: number; h?: number; c?: string; o?: number; dashed?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, c = C.line, o = 1, dashed, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, background: C.panel, border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, opacity: o, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', ...style}}>{children}</div>
);

// ---------------------------------------------------------------- compiler messages
/** Colours one line of a Verus/rustc message the way a terminal shows it. */
const msgLine = (t: string, k: React.Key, s: number) => {
  const vr = /^verification results:: (\d+) verified, (\d+) errors/.exec(t);
  if (vr) {
    const bad = +vr[2] > 0;
    return <div key={k} style={{...mn(s, C.dim), lineHeight: 1.45}}>verification results:: <span style={{color: bad ? C.red : C.green, fontWeight: 700}}>{vr[1]} verified, {vr[2]} errors</span></div>;
  }
  const head = /^(error(\[E\d+\])?|warning|note)(:.*)$/.exec(t);
  if (head) return <div key={k} style={{...mn(s, C.text, 700), lineHeight: 1.45}}><span style={{color: head[1].startsWith('error') ? C.red : head[1] === 'note' ? C.dim : C.amber}}>{head[1]}</span>{head[3]}</div>;
  const g = /^(\s*\d*\s*\|)(.*)$/.exec(t) || /^(\s*-->)(.*)$/.exec(t) || /^(\s*=)(.*)$/.exec(t);
  if (g) {
    const rest = g[2];
    const mark = /^(\s*)([\^]+|[-]+)(.*)$/.exec(rest);
    const isMark = !!mark && /^[\s^\-]*[\^\-]/.test(rest) && !/[A-Za-z(]/.test(rest.split(/[\^\-]+/)[0]);
    return (
      <div key={k} style={{...mn(s, '#c9ced8'), lineHeight: 1.45}}>
        <span style={{color: C.blue, fontWeight: 700}}>{g[1]}</span>
        {isMark && mark ? <>{mark[1]}<span style={{color: mark[2][0] === '^' ? C.red : C.blue, fontWeight: 700}}>{mark[2]}{mark[3]}</span></> : rest}
      </div>
    );
  }
  return <div key={k} style={{...mn(s, t === '...' || t === '…' ? C.dim : '#c9ced8'), lineHeight: 1.45}}>{t || ' '}</div>;
};

/** A real compiler message, cut to its key lines (each line a string, or {t, at} to appear later). */
export const Msg: React.FC<{x: number; y: number; w: number; s?: number; lines: (string | {t: string; at?: K; c?: string})[]; at?: K; d?: number; out?: K; ok?: boolean; from?: any}> = ({x, y, w, s = 22, lines, at = 0, d = 0, out, ok, from}) => {
  const S = useS();
  return (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(ok ? C.green : C.red, 0.6)}`, padding: `${s * 0.55}px ${s * 0.8}px`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)'}}>
        {lines.map((l, i) => {
          const L = typeof l === 'string' ? {t: l} : l;
          if (L.at !== undefined && !S.on(L.at)) return null;
          const o = L.at !== undefined ? S.lin(L.at, 8) : 1;
          return <div key={i} style={{opacity: o}}>{L.c ? <div style={{...mn(s, L.c), lineHeight: 1.45}}>{L.t}</div> : msgLine(L.t, i, s)}</div>;
        })}
      </div>
    </In>
  );
};

/** A CodeCard title at the 24 px floor (the card's own title size is s * 0.72). */
export const Ttl: React.FC<{children?: React.ReactNode}> = ({children}) => <span style={{fontSize: 24, color: C.dim}}>{children}</span>;
