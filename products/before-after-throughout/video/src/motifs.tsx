// Before, After, Throughout: this video's recurring elements and museum devices. The condition report
// (goal lines with empty / ? / ✓ / ✗ boxes), the prover box (a slate cabinet with an intake slot on its
// left), the wall label (signature and contract lines only), the vitrine plaqued "not in operation", the
// audio-guide plaques and keypad, the cell strip, and small text helpers. Positions are in the 1920×1080 frame.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {paintRust} from './creusot';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export {CL, interpolate};

/** Rec. 709 luma grey of a hex colour: what grayscale / saturation(0) turn it into. */
export const grey = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const l = Math.round(0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255));
  const h = l.toString(16).padStart(2, '0');
  return `#${h}${h}${h}`;
};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** Inline mono in a caption. */
export const mo = (t: React.ReactNode, c?: string) => <span style={{fontFamily: MONO, fontStyle: 'normal', fontSize: '0.9em', color: c}}>{t}</span>;

/** One line of Rust, coloured with the Creusot roles. */
export const RL: React.FC<{t: string; s?: number; c?: string; style?: React.CSSProperties}> = ({t, s = 28, c, style}) => (
  <span style={{fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: c || C.text, ...style}}>{c ? t : paintRust(t, 'rl')}</span>
);

/** A caption, italic, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; center?: boolean; from?: any; children?: React.ReactNode}> =
  ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 32, out, center, from = 'fade', children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out}>
      <div style={{textAlign: center ? 'center' : 'left', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
    </In>
  );

/** A small absolutely placed label (no animation). */
export const Lab: React.FC<{x: number; y: number; s?: number; w?: number; c?: string; mono?: boolean; o?: number; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, s = 28, w = 600, c = C.text, mono, o = 1, center, width, style, children}) => (
    <div style={{position: 'absolute', left: center && width ? x - width / 2 : x, top: y, width, textAlign: center ? 'center' : undefined, opacity: o, ...txt(s, w, c, mono), ...style}}>{children}</div>
  );

// ---------------------------------------------------------------- tick boxes
export type St = 'none' | 'q' | 'ok' | 'bad';
/** A condition-report tick box: empty, gold ?, green ✓ or red ✗. p is the draw-in of the mark. */
export const TickBox: React.FC<{st: St; s?: number; p?: number}> = ({st, s = 36, p = 1}) => {
  const col = st === 'ok' ? C.green : st === 'bad' ? C.red : st === 'q' ? C.gold : rgba(C.text, 0.55);
  return (
    <svg width={s} height={s} style={{flexShrink: 0, overflow: 'visible'}}>
      <rect x={2} y={2} width={s - 4} height={s - 4} rx={6} fill={st === 'none' ? 'none' : rgba(col, 0.14)} stroke={col} strokeWidth={2.5} />
      {st === 'q' ? <text x={s / 2} y={s * 0.74} textAnchor="middle" fill={col} fontFamily={FONT} fontWeight={800} fontSize={s * 0.7} opacity={p}>?</text> : null}
      {st === 'ok' ? <path d={`M${s * 0.22},${s * 0.52} L${s * 0.43},${s * 0.72} L${s * 0.8},${s * 0.28}`} fill="none" stroke={col} strokeWidth={s * 0.12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100" strokeDashoffset={100 * (1 - p)} pathLength={100} /> : null}
      {st === 'bad' ? <path d={`M${s * 0.28},${s * 0.28} L${s * 0.72},${s * 0.72} M${s * 0.72},${s * 0.28} L${s * 0.28},${s * 0.72}`} fill="none" stroke={col} strokeWidth={s * 0.12} strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100 * (1 - p)} pathLength={100} /> : null}
    </svg>
  );
};

// ---------------------------------------------------------------- the condition report
export type RRow = {t: string; sub?: React.ReactNode; at?: K; st?: [K, St][]; out?: K; c?: string; box?: boolean; strike?: K};
/** The condition report: a clipboard card headed "Condition report" and the function's name, one goal line
    per row with a tick box. Goal lines are illustration. children go under the rows (e.g. a damage diagram). */
export const Report: React.FC<{x: number; y: number; w: number; fn: string; rows: RRow[]; at?: K; d?: number; out?: K; s?: number; illus?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, fn, rows, at = 0, d = 0, out, s = 26, illus = true, style, children}) => {
    const S = useS();
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} from="up" style={style}>
        <div style={{position: 'relative', boxSizing: 'border-box', width: '100%', borderRadius: 14, border: `2px solid ${rgba(C.text, 0.55)}`, background: rgba(C.text, 0.06), padding: '30px 22px 18px', boxShadow: '0 16px 40px rgba(0,0,0,0.4)'}}>
          {/* the clip */}
          <div style={{position: 'absolute', left: '50%', top: -14, width: 120, marginLeft: -60, height: 26, borderRadius: 8, background: C.slate, border: `2px solid ${rgba('#000000', 0.3)}`}} />
          <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12}}>
            <div style={{...txt(20, 800, C.dim), letterSpacing: 2.5, textTransform: 'uppercase'}}>Condition report</div>
            {illus ? <div style={{...txt(17, 700, rgba(C.dim, 0.85)), letterSpacing: 1.5, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.45)}`, borderRadius: 6, padding: '1px 7px'}}>illustration</div> : null}
          </div>
          <div style={{...txt(s, 700, C.text, true), marginTop: 4, marginBottom: 10}}>{fn}</div>
          <div style={{height: 2, background: rgba(C.text, 0.25), marginBottom: 6}} />
          {rows.map((r, i) => {
            if (r.at !== undefined && !S.on(r.at)) return null;
            if (r.out !== undefined && S.lin(r.out, 10) >= 1) return null;
            let st: St = 'none', sk: K | undefined;
            (r.st || []).forEach(([k, v]) => { if (S.on(k)) { st = v; sk = k; } });
            const p = sk === undefined ? 1 : S.ease(sk, 12);
            const o = (r.at === undefined ? 1 : S.lin(r.at, 10)) * (r.out === undefined ? 1 : 1 - S.lin(r.out, 10));
            const sh = r.at === undefined ? 1 : S.ease(r.at, 12);
            const strike = r.strike === undefined ? 0 : S.ease(r.strike, 12);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '8px 0', opacity: o, transform: `translateY(${(1 - sh) * -16}px)`}}>
                {r.box === false ? <div style={{width: 36, flexShrink: 0}} /> : <TickBox st={st} p={p} />}
                <div style={{position: 'relative'}}>
                  <div style={{...txt(s, 600, r.c || C.text, true)}}>{r.c ? r.t : paintRust(r.t, 'rr' + i)}</div>
                  {r.sub ? <div style={{...txt(s * 0.86, 500, C.dim), fontStyle: 'italic', marginTop: 2}}>{r.sub}</div> : null}
                  {strike > 0 ? <div style={{position: 'absolute', left: 0, top: s * 0.62, width: `${strike * 100}%`, height: 3, background: C.red}} /> : null}
                </div>
              </div>
            );
          })}
          {children}
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- the prover box
/** The prover box: a slate cabinet labelled "provers", with an intake slot on its left. No insides, no run button. */
export const ProverBox: React.FC<{x: number; y: number; w?: number; h?: number; at?: K; d?: number; out?: K; glow?: number; o?: number}> = ({x, y, w = 250, h = 190, at = 0, d = 0, out, glow = 0, o = 1}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} h={h} from="pop" style={o !== 1 ? {opacity: o} : undefined}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`, boxShadow: `0 20px 50px rgba(0,0,0,0.55)${glow > 0 ? `, 0 0 ${40 * glow}px ${rgba(C.slate, 0.8 * glow)}` : ''}`}} />
    {/* intake slot on the left */}
    <div style={{position: 'absolute', left: -6, top: h * 0.2, width: 18, height: h * 0.6, borderRadius: 6, background: '#0b0c10', border: `2px solid ${C.slate}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.32, textAlign: 'center', ...txt(40, 700, '#e9ecf2', true), letterSpacing: 2}}>provers</div>
    <div style={{position: 'absolute', left: w * 0.2, right: w * 0.12, top: h * 0.68, height: 3, background: rgba('#000000', 0.3)}} />
    <div style={{position: 'absolute', left: w * 0.2, right: w * 0.12, top: h * 0.78, height: 3, background: rgba('#000000', 0.3)}} />
  </In>
);

// ---------------------------------------------------------------- the wall label
export type WRow = {t: string; at?: K; type?: boolean; strike?: K; out?: K; glow?: K};
/** The wall label: a museum label with the function's signature and its contract lines only, never its body.
    Rows type themselves in (type: true) from their key. head: a small heading on a key. */
export const WallLabel: React.FC<{x: number; y: number; w: number; sig: string; rows: WRow[]; at?: K; d?: number; out?: K; s?: number; head?: React.ReactNode; headAt?: K; glow?: number; slot?: K}> =
  ({x, y, w, sig, rows, at = 0, d = 0, out, s = 26, head, headAt, glow = 0, slot}) => {
    const S = useS();
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} from="fade">
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 6, border: `2px solid ${rgba(C.text, 0.6)}`, background: rgba(C.text, 0.07), padding: '20px 26px 22px', boxShadow: `0 14px 36px rgba(0,0,0,0.45)${glow > 0 ? `, 0 0 ${50 * glow}px ${rgba(C.violet, 0.7 * glow)}` : ''}`}}>
          {head && headAt !== undefined && S.on(headAt) ? <div style={{...txt(22, 800, C.violet), letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 8, opacity: S.lin(headAt, 10)}}>{head}</div> : null}
          <div style={{...txt(s, 700, C.text, true)}}>{paintRust(sig, 'sig')}</div>
          <div style={{height: 2, background: rgba(C.text, 0.3), margin: '12px 0 8px'}} />
          {rows.map((r, i) => {
            if (r.at !== undefined && !S.on(r.at)) return null;
            if (r.out !== undefined && S.lin(r.out, 12) >= 1) return null;
            const n = r.type && r.at !== undefined ? Math.round(r.t.length * S.lin(r.at, Math.max(10, r.t.length * 0.9))) : r.t.length;
            const strike = r.strike === undefined ? 0 : S.ease(r.strike, 10);
            const o = r.out === undefined ? 1 : 1 - S.lin(r.out, 12);
            const gl = r.glow !== undefined && S.on(r.glow) ? bell(S.lin(r.glow, 24)) : 0;
            return (
              <div key={i} style={{position: 'relative', opacity: o, padding: '3px 0', borderRadius: 6, background: rgba(C.violet, 0.2 * gl)}}>
                <div style={{...txt(s, 600, C.text, true)}}>{paintRust(r.t.slice(0, n) || ' ', 'w' + i)}</div>
                {strike > 0 ? <div style={{position: 'absolute', left: 0, top: s * 0.7, width: `${strike * 100}%`, height: 4, background: C.red}} /> : null}
              </div>
            );
          })}
          {slot !== undefined && S.on(slot) && rows.every(r => r.at === undefined || !S.on(r.at)) ? <div style={{height: s * 1.4, border: `2px dashed ${rgba(C.violet, 0.6)}`, borderRadius: 6, opacity: S.lin(slot, 10)}} /> : null}
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- the vitrine
/** A glass vitrine front lowered over a region (p 0..1), with a brass plaque "not in operation". */
export const Vitrine: React.FC<{x: number; y: number; w: number; h: number; p: number; plaque?: React.ReactNode; glow?: number}> = ({x, y, w, h, p, plaque = 'not in operation', glow = 0}) => {
  if (p <= 0) return null;
  const hh = h * p;
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, width: w, height: hh, borderRadius: 10, border: `3px solid ${rgba('#d8e6f0', 0.55)}`, borderTop: `10px solid ${rgba('#c8a75a', 0.9)}`, background: `linear-gradient(115deg, ${rgba('#cfe3f5', 0.10)} 0%, ${rgba('#cfe3f5', 0.03)} 38%, ${rgba('#ffffff', 0.14)} 42%, ${rgba('#cfe3f5', 0.03)} 47%, ${rgba('#cfe3f5', 0.06)} 100%)`, boxSizing: 'border-box', pointerEvents: 'none'}} />
      {p > 0.95 ? (
        <div style={{position: 'absolute', left: x + w / 2 - 170, top: y + h - 24, width: 340, textAlign: 'center', padding: '6px 0', borderRadius: 6, background: 'linear-gradient(180deg, #d9b968, #a9873c)', border: '2px solid #7a6026', boxShadow: `0 6px 16px rgba(0,0,0,0.5)${glow > 0 ? `, 0 0 ${40 * glow}px ${rgba(C.gold, 0.9 * glow)}` : ''}`, ...txt(26, 800, '#2a2110'), letterSpacing: 1.5, opacity: interpolate(p, [0.95, 1], [0, 1], CL)}}>{plaque}</div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- audio-guide plaques and keypad
export const STOPS = [
  {n: 1, name: '#[requires]', code: 'requires', d: 'what holds before'},
  {n: 2, name: '#[ensures]', code: 'ensures', d: 'what holds after'},
  {n: 3, name: '#[invariant]', code: 'invariant', d: 'throughout a loop'},
  {n: 4, name: '#[variant]', code: 'variant', d: 'what shrinks'},
  {n: 5, name: 'proof_assert!', code: 'proof_assert!', d: 'stepping stones'},
];
/** One audio-guide wall plaque: a stop number in a circle, a code name and what it is for. fill 0..1. */
export const Plaque: React.FC<{x: number; y: number; w: number; h: number; n: number | string; name?: React.ReactNode; desc?: React.ReactNode; fill: number; lit?: number; c?: string; pic?: React.ReactNode}> =
  ({x, y, w, h, n, name, desc, fill, lit = 0, c = C.violet, pic}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${rgba(C.text, 0.35 + 0.4 * fill)}`, background: rgba(C.text, 0.04 + 0.05 * fill), boxShadow: lit > 0 ? `0 0 ${36 * lit}px ${rgba(c, 0.55 * lit)}` : undefined}}>
      <div style={{position: 'absolute', left: w / 2 - 34, top: -34, width: 68, height: 68, borderRadius: 34, background: lit > 0.01 ? `color-mix(in srgb, ${c} ${Math.round(lit * 100)}%, ${C.panel2})` : C.panel2, border: `3px solid ${rgba(C.text, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 800, lit > 0.5 ? C.bg : C.text, true)}}>{n}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', opacity: fill}}>
        <div style={{...txt(30, 700, c, true)}}>{name}</div>
        <div style={{...txt(28, 600, C.text), marginTop: 10, whiteSpace: 'normal', lineHeight: 1.2}}>{desc}</div>
      </div>
      {pic ? <div style={{position: 'absolute', left: 0, right: 0, top: 150, bottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{pic}</div> : null}
    </div>
  );

/** The audio-guide keypad: a small handset with a display showing the current stop. */
export const Keypad: React.FC<{x: number; y: number; show: string; lit?: number}> = ({x, y, show, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 150, height: 260, borderRadius: 26, background: 'linear-gradient(180deg, #3a404d, #262b35)', border: `2px solid ${rgba(C.text, 0.45)}`, boxShadow: '0 14px 34px rgba(0,0,0,0.5)'}}>
    <div style={{position: 'absolute', left: 18, right: 18, top: 18, height: 62, borderRadius: 8, background: '#0b1410', border: `2px solid ${rgba(C.teal, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 700, C.teal, true), textShadow: lit > 0 ? `0 0 ${14 * lit}px ${C.teal}` : undefined}}>{show}</div>
    <div style={{position: 'absolute', left: 22, top: 98, display: 'grid', gridTemplateColumns: 'repeat(3, 30px)', gap: 9}}>
      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''].map((k, i) => (
        <div key={i} style={{width: 30, height: 30, borderRadius: 15, background: k === '' ? 'transparent' : k === show ? C.teal : '#1a1e25', border: k === '' ? undefined : `1.5px solid ${rgba(C.text, 0.4)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(16, 700, k === show ? C.bg : C.dim, true)}}>{k}</div>
      ))}
    </div>
  </div>
);

// ---------------------------------------------------------------- cell strip
/** A strip of slice cells. col: colour per cell; lift: per-cell lift in px; o: per-cell opacity. */
export const Cells: React.FC<{x: number; y: number; vals: (string | number)[]; cw?: number; h?: number; col?: (i: number) => string; lift?: (i: number) => number; o?: (i: number) => number; first?: boolean; s?: number}> =
  ({x, y, vals, cw = 96, h = 80, col = () => C.blue, lift = () => 0, o = () => 1, first, s = 34}) => (
    <div style={{position: 'absolute', left: x, top: y, width: vals.length * cw, height: h}}>
      {vals.map((v, i) => {
        const c = col(i);
        return (
          <div key={i} style={{position: 'absolute', left: i * cw, top: -lift(i), width: cw - 8, height: h, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${first && i === 0 ? C.gold : c}`, background: rgba(c.length === 7 ? c : C.blue, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o(i), ...txt(s, 700, C.text, true)}}>{v}</div>
        );
      })}
    </div>
  );

// ---------------------------------------------------------------- CodeCard geometry
/** Top of line i (0-based) of a CodeCard at y with font size s (no title). */
export const ly = (y: number, s: number, i: number) => y + 2 + s * 0.5 + i * s * 1.45;
/** Left of column c of a CodeCard at x with font size s. */
export const cx = (x: number, s: number, c: number, gut = true) => x + 2 + (gut ? 1.1 : 0.8) * s + c * 0.6 * s;

// ---------------------------------------------------------------- the result plinth
/** A museum plinth: a top slab, a column, a brass plate (label). children sit on the top. */
export const Plinth: React.FC<{x: number; y: number; w?: number; h?: number; label: React.ReactNode; glow?: number; o?: number; children?: React.ReactNode}> = ({x, y, w = 260, h = 230, label, glow = 0, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 22, borderRadius: 6, background: '#d9d4ca', boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}} />
    <div style={{position: 'absolute', left: w * 0.1, top: 22, width: w * 0.8, height: h - 22, background: 'linear-gradient(90deg, #b9b3a7, #e8e3d9 45%, #a8a296)', borderRadius: '0 0 6px 6px'}} />
    <div style={{position: 'absolute', left: w * 0.18, top: h * 0.42, width: w * 0.64, padding: '6px 0', textAlign: 'center', borderRadius: 5, background: 'linear-gradient(180deg, #d9b968, #a9873c)', border: '2px solid #7a6026', boxShadow: glow > 0 ? `0 0 ${36 * glow}px ${rgba(C.gold, 0.9 * glow)}` : undefined, ...txt(28, 700, '#2a2110', true)}}>{label}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: h - 2, display: 'flex', justifyContent: 'center'}}>{children}</div>
  </div>
);

/** A handling tag on a string: a card tag with an eyelet. */
export const HTag: React.FC<{w?: number; red?: number; children?: React.ReactNode}> = ({w = 520, red = 0, children}) => (
  <div style={{position: 'relative', width: w, boxSizing: 'border-box', padding: '16px 22px 16px 54px', borderRadius: '8px 12px 12px 8px', border: `2.5px solid ${red > 0 ? `color-mix(in srgb, ${C.red} ${Math.round(red * 100)}%, ${rgba(C.text, 0.7)})` : rgba(C.text, 0.7)}`, background: red > 0 ? rgba(C.red, 0.25 * red) : rgba(C.text, 0.07), clipPath: 'polygon(28px 0, 100% 0, 100% 100%, 28px 100%, 0 50%)'}}>
    <div style={{position: 'absolute', left: 24, top: '50%', marginTop: -9, width: 18, height: 18, borderRadius: 9, border: `3px solid ${rgba(C.text, 0.7)}`, boxSizing: 'border-box'}} />
    {children}
  </div>
);
