// Part 1 motifs: R7 (the proof checklist), R8 (the array picture: keys, tints, carets, the v line),
// the A₀ envelope and the four postcondition pips.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {clamp01, lerp} from './series';

export const HATCH = `repeating-linear-gradient(135deg, ${rgba(C.dim, 0.42)} 0 5px, ${rgba(C.dim, 0.08)} 5px 13px)`;

// ================================================================ R8 geometry
export type G = {x0: number; floor: number; kw: number; gap: number; unit: number; base: number};
export const geo = (x0: number, floor: number, kw = 56, gap = 12, unit = 34, base = 26): G => ({x0, floor, kw, gap, unit, base});
export const kL = (g: G, i: number) => g.x0 + i * (g.kw + g.gap);
export const kC = (g: G, i: number) => kL(g, i) + g.kw / 2;
export const kH = (g: G, v: number) => g.base + v * g.unit;
export const kR = (g: G, n: number) => kL(g, n - 1) + g.kw;

export type KeySpec = {v: number; pos: number; t?: number; a?: number; g?: number; lift?: number; rise?: number; o?: number; glow?: string; glowP?: number; num?: number; hv?: number; red?: number};
/** One key: height from its value (or hv while it animates), fill layers plain → hatched grey → teal → amber. */
export const Key: React.FC<{G: G; k: KeySpec}> = ({G, k}) => {
  const h = kH(G, k.hv ?? k.v) * (k.rise ?? 1);
  if (h <= 0.5 || (k.o ?? 1) <= 0) return null;
  const t = k.t ?? 0, a = k.a ?? 0, gr = k.g ?? 0, red = k.red ?? 0;
  const edge = red > 0.5 ? C.red : a > 0.5 ? C.amber : t > 0.5 ? C.teal : gr > 0.5 ? C.dim : C.slate;
  const glow = k.glow && (k.glowP ?? 1) > 0 ? `0 0 ${22 * (k.glowP ?? 1)}px ${rgba(k.glow, 0.85 * (k.glowP ?? 1))}` : undefined;
  return (
    <div style={{position: 'absolute', left: kL(G, k.pos), top: G.floor - h - (k.lift ?? 0), width: G.kw, height: h, opacity: k.o ?? 1, color: C.text}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '10px 10px 4px 4px', overflow: 'hidden', border: `2.5px solid ${rgba(edge, 0.95)}`, boxSizing: 'border-box', background: rgba(C.slate, 0.16), boxShadow: glow}}>
        <div style={{position: 'absolute', inset: 0, background: HATCH, opacity: gr}} />
        <div style={{position: 'absolute', inset: 0, background: rgba(C.teal, 0.42), opacity: t}} />
        <div style={{position: 'absolute', inset: 0, background: rgba(C.amber, 0.42), opacity: a}} />
        <div style={{position: 'absolute', inset: 0, background: rgba(C.red, 0.42), opacity: red}} />
      </div>
      {h > 30 ? <div style={{position: 'absolute', left: 0, right: 0, top: 4, textAlign: 'center', fontFamily: MONO, fontSize: Math.min(32, G.kw * 0.56), fontWeight: 700, color: C.text, opacity: k.num ?? 1}}>{k.v}</div> : null}
    </div>
  );
};
export const Keys: React.FC<{G: G; keys: KeySpec[]}> = ({G, keys}) => <>{keys.map((k, i) => <Key key={i} G={G} k={k} />)}</>;
/** The dark floor the keys stand on. */
export const Floor: React.FC<{G: G; n: number; o?: number; pad?: number}> = ({G, n, o = 1, pad = 26}) => (
  <div style={{position: 'absolute', left: G.x0 - pad, top: G.floor, width: kR(G, n) - G.x0 + 2 * pad, height: 5, borderRadius: 3, background: C.line, opacity: o}} />
);
/** The thin v line across the picture, drawn left to right with p. */
export const VLine: React.FC<{G: G; n: number; v: number; p?: number; o?: number; label?: string; solid?: boolean; pad?: number}> = ({G, n, v, p = 1, o = 1, label, solid, pad = 26}) => {
  if (p <= 0 || o <= 0) return null;
  const y = G.floor - kH(G, v), x = G.x0 - pad, w = (kR(G, n) - G.x0 + 2 * pad) * p;
  return (
    <div style={{position: 'absolute', left: x, top: y - 1.5, width: w, height: 0, borderTop: `3px ${solid ? 'solid' : 'dashed'} ${rgba(C.gold, 0.9)}`, opacity: o, color: C.text}}>
      <div style={{position: 'absolute', left: w + 12, top: -19, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap', opacity: clamp01(p * 2 - 1)}}>{label ?? `v = ${v}`}</div>
    </div>
  );
};
/** i (teal) or k (amber) caret under the floor, at a (fractional) index. */
export const Caret: React.FC<{G: G; pos: number; which: 'i' | 'k'; o?: number; dy?: number}> = ({G, pos, which, o = 1, dy = 0}) => {
  if (o <= 0) return null;
  const c = which === 'i' ? C.teal : C.amber;
  const x = kC(G, pos), y = G.floor + 14 + dy + (which === 'k' ? 0 : 0);
  return (
    <div style={{position: 'absolute', left: x - 30, top: y, width: 60, opacity: o, textAlign: 'center', color: C.text}}>
      <svg width={60} height={22} style={{display: 'block'}}><polygon points="30,0 16,20 44,20" fill={c} /></svg>
      <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c, lineHeight: 1.1}}>{which}</div>
    </div>
  );
};
/** m over the first key and n over the last, at height y. */
export const MN: React.FC<{G: G; n: number; y: number; o?: number; first?: number; mL?: string; nL?: string}> = ({G, n, y, o = 1, first = 0, mL = 'm', nL = 'n'}) => o <= 0 ? null : (
  <>
    <div style={{position: 'absolute', left: kC(G, first) - 40, top: y, width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim, opacity: o}}>{mL}</div>
    <div style={{position: 'absolute', left: kC(G, n - 1) - 40, top: y, width: 80, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim, opacity: o}}>{nL}</div>
  </>
);
/** A tinted band along the floor under keys a..b (inclusive), for the schematic regions and the bellows. */
export const Band: React.FC<{G: G; a: number; b: number; c: string; y?: number; h?: number; o?: number; hatch?: boolean; label?: string}> = ({G, a, b, c, y, h = 16, o = 1, hatch, label}) => {
  if (o <= 0 || b < a - 0.001) return null;
  const x = kL(G, a), w = kL(G, b) + G.kw - x;
  return (
    <div style={{position: 'absolute', left: x, top: y ?? G.floor + 8, width: Math.max(0, w), height: h, borderRadius: 6, background: hatch ? HATCH : rgba(c, 0.55), border: `2px solid ${rgba(c, 0.9)}`, boxSizing: 'border-box', opacity: o, color: C.text}}>
      {label ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 4, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{label}</div> : null}
    </div>
  );
};

/** Identity-tracked positions between two array states: a swap lifts both keys, trades them and drops them. */
export const swapPos = (from: number, to: number, p: number) => ({pos: lerp(from, to, p), lift: Math.sin(Math.PI * clamp01(p)) * 46});

// ================================================================ R7: the proof checklist
export const R7_ROWS = ['holds at the start', 'kept by every pass', 'exit gives the goal', 'it stops'];
export const R7_POS = {x: 1500, y: 728, s: 1};
/** The clipboard checklist. rows: how far each row's text has written (0..1); ticks: each box's tick (0..1). */
export const Clip: React.FC<{x?: number; y?: number; s?: number; rows?: number[]; ticks?: number[]; o?: number; clip?: number; hair?: number; children?: React.ReactNode}> =
  ({x = R7_POS.x, y = R7_POS.y, s = 1, rows = [1, 1, 1, 1], ticks = [0, 0, 0, 0], o = 1, clip = 1, children}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: 320, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o, color: C.text}}>
      <div style={{position: 'relative', boxSizing: 'border-box', width: 320, borderRadius: 16, padding: '26px 18px 14px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.copper, 0.55)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>
        <div style={{position: 'absolute', left: 110, top: -12, width: 100, height: 24, borderRadius: 8, background: rgba(C.copper, 0.85), opacity: clip}} />
        <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.copper, marginBottom: 6}}>the proof</div>
        {R7_ROWS.map((r, i) => {
          const tp = clamp01(ticks[i] ?? 0), wp = clamp01(rows[i] ?? 0);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 36}}>
              <svg width={28} height={28} style={{flex: '0 0 auto'}}>
                <rect x={2} y={2} width={24} height={24} rx={5} fill={rgba(C.green, 0.12 * tp)} stroke={tp > 0 ? C.green : C.dim} strokeWidth={2.5} />
                {tp > 0 ? <path d="M6,15 L12,21 L23,7" fill="none" stroke={C.green} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset={30 * (1 - tp)} /> : null}
              </svg>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: tp >= 1 ? C.text : C.dim, whiteSpace: 'nowrap', clipPath: `inset(-6px ${(1 - wp) * 100}% -6px 0)`}}>{r}</div>
            </div>
          );
        })}
        {children}
      </div>
    </div>
  );

// ================================================================ the A₀ envelope (P1-W1 to P4-W3)
export const ENV_POS = {x: 1810, y: 112};
export const Env: React.FC<{x?: number; y?: number; s?: number; o?: number}> = ({x = ENV_POS.x, y = ENV_POS.y, s = 0.75, o = 1}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: 110, height: 72, transform: `scale(${s})`, transformOrigin: '50% 50%', opacity: o, color: C.text}}>
    <svg width={110} height={72} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={2} y={2} width={106} height={68} rx={6} fill="#e9dcc2" stroke="#b9a37c" strokeWidth={2} />
      <path d="M4,6 L55,40 L106,6" fill="none" stroke="#b9a37c" strokeWidth={2.5} />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 38, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#5a4630'}}>A₀</div>
  </div>
);

// ================================================================ the four postcondition pips (P4)
export type PipState = 'empty' | 'green' | 'red';
export const Pips: React.FC<{x: number; y: number; st: PipState[]; fill?: number[]; o?: number; label?: boolean}> = ({x, y, st, fill = [1, 1, 1, 1], o = 1, label = true}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, opacity: o, color: C.text}}>
    {st.map((s, i) => {
      const c = s === 'green' ? C.green : s === 'red' ? C.red : C.dim;
      const f = s === 'empty' ? 0 : clamp01(fill[i] ?? 1);
      return <div key={i} style={{width: 34, height: 34, borderRadius: 17, border: `3px solid ${c}`, background: rgba(c, 0.85 * f), boxSizing: 'border-box', transform: `scale(${1 + 0.25 * Math.sin(Math.PI * f) * (f < 1 ? 1 : 0)})`}} />;
    })}
    {label ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginLeft: 6}}>parts of the postcondition</div> : null}
  </div>
);
