// Plus One, Proved: this video's recurring elements and lab-bench devices. The sample rack (inputs of add_one
// as test-tube slots), the generated src/lib.rs as a code card with its lilac contract label, the analyser
// (tray, prover cartridges, two run lamps), the results sheet (one row per goal), and small helpers.
// Positions are in the 1920×1080 frame.
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {paintRust} from './creusot';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
/** Inline mono. */
export const mo = (t: React.ReactNode, c?: string) => <span style={{fontFamily: MONO, fontStyle: 'normal', fontSize: '0.9em', color: c}}>{t}</span>;

/** A caption, italic, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; right?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, right, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : right ? 'right' : 'center', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** A plain absolutely placed label (no animation), with explicit colour. */
export const Lbl: React.FC<{x: number; y: number; s?: number; w?: number; c?: string; mono?: boolean; o?: number; center?: boolean; right?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, s = 28, w = 600, c = C.text, mono, o = 1, center, right, style, children}) => (
  <div style={{position: 'absolute', left: center ? x - 600 : right ? x - 1200 : x, top: y, width: center ? 1200 : right ? 1200 : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: o, ...txt(s, w, c, mono), ...style}}>{children}</div>
);

/** The bench: a dark worktop line along the lower third. */
export const Bench: React.FC<{y?: number; x?: number; w?: number; o?: number}> = ({y = 900, x = 0, w = 1920, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 120, opacity: o, background: `linear-gradient(180deg, ${rgba('#0c0d11', 0.95)}, ${rgba('#0c0d11', 0)})`, borderTop: `3px solid ${rgba(C.slate, 0.35)}`}} />
);

/** A lead line or arrow in a full-frame SVG layer, drawn on a key. */
export const Lead: React.FC<{x1: number; y1: number; x2: number; y2: number; at: K; d?: number; out?: K; c?: string; w?: number; head?: boolean; bend?: number; dash?: boolean; o?: number}> = ({x1, y1, x2, y2, at, d = 0, out, c = C.dim, w = 3, head = false, bend = 0, dash, o = 1}) => {
  const S = useS();
  const p = S.ease(at, 14, d);
  if (p <= 0) return null;
  const oo = (out === undefined ? 1 : 1 - S.lin(out, 10)) * o;
  if (oo <= 0) return null;
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / L) * bend, cy = (y1 + y2) / 2 + (dx / L) * bend;
  const len = L + Math.abs(bend);
  const ang = Math.atan2(y2 - cy, x2 - cx);
  const hs = w * 3.4;
  const ex = head ? x2 - Math.cos(ang) * hs : x2, ey = head ? y2 - Math.sin(ang) * hs : y2;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}} width={1920} height={1080}>
      <g opacity={oo}>
        <path d={`M${x1},${y1} Q${cx},${cy} ${ex},${ey}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? `${w * 2.5} ${w * 2.5}` : `${len} ${len}`} strokeDashoffset={dash ? 0 : len * (1 - p)} opacity={dash ? p : 1} />
        {head && p > 0.8 ? <polygon points={`0,0 ${-hs * 1.4},${-hs * 0.7} ${-hs * 1.4},${hs * 0.7}`} fill={c} transform={`translate(${x2},${y2}) rotate(${ang * 180 / Math.PI})`} /> : null}
      </g>
    </svg>
  );
};

/** A small round mark (✓, ?, ✗) drawn plainly, for sheets and trees. dashed draws a dashed ring. */
export const Tick: React.FC<{x: number; y: number; kind?: 'ok' | 'q' | 'bad'; s?: number; o?: number; c?: string; dashed?: boolean; p?: number}> = ({x, y, kind = 'ok', s = 40, o = 1, c, dashed, p = 1}) => {
  const col = c || (kind === 'ok' ? M.ok : M.bad);
  return (
    <svg style={{position: 'absolute', left: x - s / 2, top: y - s / 2, opacity: o, overflow: 'visible', transform: `scale(${0.6 + 0.4 * clamp01(p)})`}} width={s} height={s}>
      <circle cx={s / 2} cy={s / 2} r={s / 2 - 2} fill={dashed ? 'none' : rgba(col, 0.16)} stroke={col} strokeWidth={2.5} strokeDasharray={dashed ? '4 4' : undefined} />
      {kind === 'ok' ? <path d={`M${s * 0.25},${s * 0.52} L${s * 0.44},${s * 0.7} L${s * 0.77},${s * 0.32}`} fill="none" stroke={col} strokeWidth={s * 0.11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashed ? '5 4' : undefined} />
        : kind === 'bad' ? <path d={`M${s * 0.3},${s * 0.3} L${s * 0.7},${s * 0.7} M${s * 0.7},${s * 0.3} L${s * 0.3},${s * 0.7}`} stroke={col} strokeWidth={s * 0.11} strokeLinecap="round" />
        : <text x={s / 2} y={s * 0.71} textAnchor="middle" fill={col} fontFamily={FONT} fontWeight={800} fontSize={s * 0.62}>?</text>}
    </svg>
  );
};

// ---------------------------------------------------------------- the code card: src/lib.rs as `new` writes it
export const LIB = [
  'use creusot_std::prelude::*;',
  '',
  '#[requires(a@ < i64::MAX@)]',
  '#[ensures(result@ == a@ + 1)]',
  'pub fn add_one(a: i64) -> i64 {',
  '    a + 1',
  '}',
];
const LIB_MODE = ['c', '', 'k', 'k', 'c', 'c', 'c'];
/** Columns (0-based) of the tokens scenes point at: [line, from, to). */
export const TOK = {
  use: [1, 0, 28], req: [3, 0, 27], ens: [4, 0, 29], reqLt: [3, 14, 15], reqA: [3, 11, 13], reqMax: [3, 16, 25],
  at1: [3, 12, 13], at2: [3, 24, 25], at3: [4, 16, 17], at4: [4, 22, 23],
  result: [4, 10, 17], resultW: [4, 10, 16], eq: [4, 18, 20], aPlus1: [4, 21, 27], plus1: [4, 24, 27], one: [4, 26, 27],
  sig: [5, 0, 31], argA: [5, 15, 21], ret: [5, 23, 29], body: [6, 4, 9], bodyPlus1: [6, 6, 9],
} as const;
export type Tok = readonly [number, number, number];

/** Geometry of a LibCard at (x, y) with font size s: centre of a line, x of a column, a token's box. */
export const libGeo = (x: number, y: number, s: number) => {
  const lh = s * 1.5, cw = s * 0.6, top = s * 1.5 + s * 0.5, padL = s * 1.25;
  const ly = (ln: number) => y + top + (ln - 1) * lh + lh / 2;
  const cx = (col: number) => x + padL + col * cw;
  const box = (t: Tok) => ({x: cx(t[1]), y: ly(t[0]) - lh / 2, w: (t[2] - t[1]) * cw, h: lh, cx: cx((t[1] + t[2]) / 2), cy: ly(t[0])});
  return {lh, cw, top, padL, ly, cx, box, h: top + 7 * lh + s * 0.5};
};

export type LineFx = {dx?: number; dy?: number; o?: number; t?: React.ReactNode; grey?: number; bg?: string; c?: string; blur?: number};
export type TokFx = {tok: Tok; c?: string; glow?: number; o?: number};
/**
 * The generated src/lib.rs, seven lines, mode gutter bars, the two attribute lines on a lilac contract label.
 * fx: per-line offsets/opacity/greying or replacement text; tint: tokens recoloured (and glowing).
 * label: the contract label's strength (0 hides it), labelDash: dashed border (if proved), labelC its colour.
 * attrs: render the attribute lines (lines 3-4) or leave their space empty (a scene may draw them itself).
 */
export const LibCard: React.FC<{x: number; y: number; s?: number; w?: number; at?: K; d?: number; out?: K; o?: number; fx?: Record<number, LineFx>; tint?: TokFx[]; label?: number; labelDash?: boolean; labelC?: string; attrs?: boolean; title?: string; border?: string; from?: any; children?: React.ReactNode}> =
  ({x, y, s = 28, w, at = 0, d = 0, out, o = 1, fx = {}, tint = [], label = 1, labelDash, labelC = C.violet, attrs = true, title = 'src/lib.rs', border = C.line, from = 'up', children}) => {
    const g = libGeo(0, 0, s);
    const W = w ?? Math.round(g.padL + 32 * g.cw + s);
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={W} h={g.h} from={from}>
        <div style={{position: 'absolute', inset: 0, opacity: o}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: s * 1.5, boxSizing: 'border-box', borderBottom: `1px solid ${C.line}`, background: C.panel, borderRadius: '16px 16px 0 0', padding: `0 ${s * 0.8}px`, ...txt(s * 0.72, 700, C.dim, true), lineHeight: `${s * 1.5}px`}}>{title}</div>
          {/* the contract label behind lines 3-4 */}
          {label > 0 ? (
            <div style={{position: 'absolute', left: g.padL - s * 0.45, top: g.ly(3) - g.lh / 2 - 4, width: 30 * g.cw + s * 0.9, height: g.lh * 2 + 8, borderRadius: 10, background: rgba(labelC, 0.12 * label), border: `2.5px ${labelDash ? 'dashed' : 'solid'} ${rgba(labelC, 0.8 * label)}`, boxSizing: 'border-box', opacity: (fx[3]?.o ?? 1) * (fx[3]?.grey ? 1 - 0.5 * fx[3].grey : 1)}} />
          ) : null}
          {LIB.map((ln, i) => {
            const n = i + 1;
            if (!attrs && (n === 3 || n === 4)) return null;
            const f = fx[n] || {};
            const tk = tint.filter(t => t.tok[0] === n);
            const grey = f.grey ?? 0;
            const base = n === 3 || n === 4 ? C.violet : C.text;
            let content: React.ReactNode;
            if (f.t !== undefined) content = f.t;
            else if (f.c) content = <span style={{color: f.c}}>{ln}</span>;
            else if (tk.length) {
              // split at the tinted tokens; attribute lines are lilac, others are painted as Rust
              const cuts = tk.slice().sort((a, b) => a.tok[1] - b.tok[1]);
              const parts: React.ReactNode[] = [];
              let pos = 0;
              cuts.forEach((t, j) => {
                const seg = ln.slice(pos, t.tok[1]);
                if (seg) parts.push(n === 3 || n === 4 ? <span key={'p' + j} style={{color: base, fontWeight: 700}}>{seg}</span> : <span key={'p' + j} style={{color: C.text}}>{paintRust(seg, 'p' + j)}</span>);
                const gl = t.glow ?? 0;
                parts.push(<span key={'t' + j} style={{color: t.c || base, fontWeight: 800, opacity: t.o ?? 1, textShadow: gl > 0 ? `0 0 ${14 * gl}px ${t.c || base}` : undefined}}>{ln.slice(t.tok[1], t.tok[2])}</span>);
                pos = t.tok[2];
              });
              const rest = ln.slice(pos);
              if (rest) parts.push(n === 3 || n === 4 ? <span key="rest" style={{color: base, fontWeight: 700}}>{rest}</span> : <span key="rest" style={{color: C.text}}>{paintRust(rest, 'rest')}</span>);
              content = parts;
            } else content = n === 3 || n === 4 ? <span style={{color: C.violet, fontWeight: 700}}>{ln}</span> : paintRust(ln || ' ', n);
            const mode = LIB_MODE[i];
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: g.ly(n) - g.lh / 2, width: '100%', height: g.lh, opacity: f.o ?? 1, transform: `translate(${f.dx ?? 0}px, ${f.dy ?? 0}px)`, background: f.bg}}>
                {mode ? <div style={{position: 'absolute', left: s * 0.4, top: g.lh * 0.14, width: s * 0.22, height: g.lh * 0.72, borderRadius: 3, background: mode === 'k' ? C.violet : C.blue, opacity: 1 - 0.7 * grey}} /> : null}
                <div style={{position: 'absolute', left: g.padL, top: 0, fontFamily: MONO, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.text, filter: grey > 0 ? `grayscale(${grey})` : f.blur ? `blur(${f.blur}px)` : undefined, opacity: grey > 0 ? 1 - 0.45 * grey : 1}}>{content}</div>
              </div>
            );
          })}
          {children}
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- the sample rack
/** The rack in world units: slot i centred at slotX(i); the top bar at y 0; vials stand above, labels below. */
export const RACK = {n: 40, sp: 84, x0: 60};
export const slotX = (i: number) => RACK.x0 + i * RACK.sp + RACK.sp / 2;
export const RACK_W = RACK.x0 * 2 + RACK.n * RACK.sp;
export const SLOT = {neg7: 2, zero: 7, two: 9, mil: 15, max: 39};
export const SLOT_LAB: Record<number, string> = {2: '−7', 7: '0', 9: '2', 15: '1,000,000', 39: 'i64::MAX'};

/** One vial: a test tube standing in the rack, its base at world y 0. kind: tested (blue liquid), grey, faint. */
export const Vial: React.FC<{x: number; kind: 'tested' | 'grey' | 'faint' | 'green'; p?: number; o?: number; lift?: number}> = ({x, kind, p = 1, o = 1, lift = 0}) => {
  if (p <= 0) return null;
  const col = kind === 'tested' ? C.blue : kind === 'grey' ? C.slate : kind === 'green' ? C.green : C.slate;
  const fillA = kind === 'faint' ? 0.12 : kind === 'grey' ? 0.25 : 0.55;
  const drop = (1 - clamp01(p)) * 60;
  return (
    <div style={{position: 'absolute', left: x - 15, top: -96 - drop - lift, width: 30, height: 116, opacity: o * Math.min(1, p * 2)}}>
      <svg width={30} height={116} style={{overflow: 'visible'}}>
        <path d="M3,4 V96 A12,12 0 0 0 27,96 V4" fill={rgba('#ffffff', 0.04)} stroke={rgba(col, kind === 'faint' ? 0.45 : 0.9)} strokeWidth={2.5} strokeDasharray={kind === 'faint' ? '5 4' : undefined} />
        <path d="M4,48 V96 A11,11 0 0 0 26,96 V48 Z" fill={rgba(col, fillA)} />
        <rect x={0} y={0} width={30} height={6} rx={3} fill={rgba(col, kind === 'faint' ? 0.4 : 0.9)} />
      </svg>
    </div>
  );
};

export type RackState = {
  tested?: number; testedLift?: number; testedO?: number; tag3?: number; tagOk?: number; testedApart?: number;
  greys?: [number, number, number]; greyO?: number; dimOthers?: number;
  maxRed?: number; maxTag?: number; faint?: number; faintTicks?: number; solid?: number; flash?: number;
  fence?: number; fenceGlow?: number; lightAll?: number; slotGlow?: number;
};
/**
 * The sample rack, drawn in world units and placed by a camera: screen = (tx + s·worldX, y + s·worldY).
 * Labels keep their screen size (they are counter-scaled).
 */
export const Rack: React.FC<{y: number; tx: number; s: number; st: RackState; o?: number}> = ({y, tx, s, st, o = 1}) => {
  const inv = 1 / s;
  const lab = (i: number, t: string, c: string, dy = 34, size = 26) => (
    <div key={'l' + i} style={{position: 'absolute', left: slotX(i), top: dy, transform: `scale(${inv})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: -200, width: 400, textAlign: 'center', ...txt(size, 700, c, true)}}>{t}</div>
    </div>
  );
  const greys = st.greys || [0, 0, 0];
  const gi = [SLOT.zero, SLOT.neg7, SLOT.mil];
  const dimO = 1 - 0.6 * (st.dimOthers ?? 0);
  return (
    <div style={{position: 'absolute', left: 0, top: y, width: 1920, height: 0, opacity: o}}>
      <div style={{position: 'absolute', left: tx, top: 0, width: RACK_W, height: 0, transform: `scale(${s})`, transformOrigin: '0 0'}}>
        {/* the rack's top bar with holes, and its legs */}
        <div style={{position: 'absolute', left: 0, top: -6, width: RACK_W, height: 22, borderRadius: 6, background: 'linear-gradient(180deg, #3b414e, #2a2e37)', border: `2px solid ${rgba(C.slate, 0.55)}`, boxSizing: 'border-box', opacity: dimO}} />
        {Array.from({length: RACK.n}, (_, i) => {
          const isMax = i === SLOT.max;
          const lit = st.lightAll ?? 0;
          return (
            <div key={i} style={{position: 'absolute', left: slotX(i) - 17, top: -4, width: 34, height: 14, borderRadius: 7, background: '#0d0f13', border: `2px solid ${isMax && (st.maxRed ?? 0) > 0 ? rgba(C.red, st.maxRed!) : lit > 0 ? rgba(C.violet, 0.4 + 0.6 * lit) : rgba(C.slate, 0.5 * dimO)}`, boxShadow: lit > 0 ? `0 0 ${14 * lit}px ${rgba(C.violet, lit)}` : undefined, boxSizing: 'border-box'}} />
          );
        })}
        <div style={{position: 'absolute', left: 20, top: 16, width: 16, height: 70, background: '#2a2e37', opacity: dimO}} />
        <div style={{position: 'absolute', left: RACK_W - 36, top: 16, width: 16, height: 70, background: '#2a2e37', opacity: dimO}} />
        {/* the red outline round the last slot */}
        {(st.maxRed ?? 0) > 0 ? <div style={{position: 'absolute', left: slotX(SLOT.max) - 34, top: -130, width: 68, height: 160, borderRadius: 14, border: `4px solid ${rgba(C.red, st.maxRed!)}`, boxSizing: 'border-box', boxShadow: `0 0 20px ${rgba(C.red, 0.5 * st.maxRed!)}`}} /> : null}
        {/* faint vials in every slot but the last (and not where a real vial stands) */}
        {(st.faint ?? 0) > 0 ? Array.from({length: RACK.n - 1}, (_, i) => {
          if (i === SLOT.two || gi.includes(i)) return null;
          const fl = st.flash ?? 0;
          const inStretch = (i > SLOT.neg7 && i < SLOT.zero) || (i > SLOT.two && i < SLOT.mil);
          const sol = st.solid ?? 0;
          return (
            <React.Fragment key={'f' + i}>
              <Vial x={slotX(i)} kind={sol > 0.5 ? 'green' : 'faint'} p={st.faint} o={(0.75 + (inStretch ? 0.6 * fl : 0)) * (sol > 0 ? lerp(1, 1.2, sol) : 1)} />
              {(st.faintTicks ?? 0) > 0 ? <div style={{position: 'absolute', left: slotX(i), top: -128}}><Tick x={0} y={0} s={26} dashed={sol < 0.5} o={st.faintTicks} /></div> : null}
            </React.Fragment>
          );
        }) : null}
        {/* the grey vials: 0, −7, 1,000,000 */}
        {gi.map((i, k) => greys[k] > 0 ? (
          <React.Fragment key={'g' + i}>
            <Vial x={slotX(i)} kind={(st.solid ?? 0) > 0.5 ? 'green' : 'grey'} p={greys[k]} o={st.greyO ?? 1} />
            {(st.faintTicks ?? 0) > 0 ? <div style={{position: 'absolute', left: slotX(i), top: -128}}><Tick x={0} y={0} s={26} dashed={(st.solid ?? 0) < 0.5} o={st.faintTicks} /></div> : null}
          </React.Fragment>
        ) : null)}
        {/* the tested vial, 2, and its result tag */}
        {(st.tested ?? 0) > 0 ? (
          <div style={{position: 'absolute', left: (st.testedApart ?? 0) * -260, top: (st.testedApart ?? 0) * 150}}>
            <Vial x={slotX(SLOT.two)} kind="tested" p={st.tested} o={st.testedO ?? 1} lift={st.testedLift ?? 0} />
            {(st.tag3 ?? 0) > 0 ? (
              <div style={{position: 'absolute', left: slotX(SLOT.two) + 14, top: -150 - (st.testedLift ?? 0), opacity: st.tag3, transform: `scale(${inv})`, transformOrigin: '0 100%'}}>
                <div style={{position: 'absolute', left: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 8, padding: '2px 10px', borderRadius: 8, border: `2.5px solid ${(st.tagOk ?? 0) > 0 ? C.green : C.slate}`, background: rgba((st.tagOk ?? 0) > 0 ? C.green : C.slate, 0.16), ...txt(26, 800, (st.tagOk ?? 0) > 0 ? C.green : C.text, true)}}>
                  3{(st.tagOk ?? 0) > 0 ? <span style={{opacity: st.tagOk}}>✓</span> : null}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
        {/* the gold fence in front of the last slot */}
        {(st.fence ?? 0) > 0 ? (
          <div style={{position: 'absolute', left: slotX(SLOT.max) - 52, top: -170 - (1 - st.fence!) * 120, width: 14, height: 200, opacity: Math.min(1, st.fence! * 2)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 4, background: `repeating-linear-gradient(180deg, ${C.gold} 0 22px, ${rgba(C.gold, 0.35)} 22px 30px)`, boxShadow: `0 0 ${10 + 24 * (st.fenceGlow ?? 0)}px ${rgba(C.gold, 0.5 + 0.5 * (st.fenceGlow ?? 0))}`}} />
            <div style={{position: 'absolute', left: 7, top: -12, transform: `scale(${inv})`, transformOrigin: '0 100%'}}>
              <div style={{position: 'absolute', right: 6, bottom: 0, padding: '2px 10px', borderRadius: 8, background: rgba(C.gold, 0.18), border: `2px solid ${C.gold}`, ...txt(24, 800, C.gold, true)}}>requires</div>
            </div>
          </div>
        ) : null}
        {/* slot labels */}
        {Object.entries(SLOT_LAB).map(([k, t]) => {
          const i = +k;
          const on = i === SLOT.two ? (st.tested ?? 0) > 0 : i === SLOT.max ? (st.maxRed ?? 0) > 0 || (st.fence ?? 0) > 0 : (greys[gi.indexOf(i)] ?? 0) > 0;
          if (!on) return null;
          const c = i === SLOT.two ? C.blue : i === SLOT.max ? ((st.maxRed ?? 0) > 0 ? C.red : C.dim) : C.dim;
          if (i === SLOT.two && (st.testedApart ?? 0) > 0) return null;
          return lab(i, t, c);
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the analyser
export type Lamp = {label: React.ReactNode; on?: number; ok?: number; bar?: number};
/**
 * The analyser: a slate bench instrument. Prover cartridges click into its top (carts: names, each with its
 * own appear value 0..1), a tray slides in at the front left (tray: 0..1 in, trayLabel), a readout screen on
 * the front (screen: children), and up to two run lamps with fill bars on the right.
 */
export const Analyser: React.FC<{x: number; y: number; s?: number; o?: number; carts?: {t: string; p: number}[]; tray?: number; trayLabel?: React.ReactNode; trayItems?: React.ReactNode; screen?: React.ReactNode; lamps?: Lamp[]; name?: React.ReactNode; outline?: number; glow?: string}> =
  ({x, y, s = 1, o = 1, carts = [], tray = 0, trayLabel, trayItems, screen, lamps = [], name, outline = 0, glow}) => {
    const W = 560, Hh = 300;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: Hh, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o}}>
        {/* cartridges on top */}
        {carts.map((c, i) => c.p > 0 ? (
          <div key={i} style={{position: 'absolute', left: 30 + i * 172, top: -70 - (1 - clamp01(c.p)) * 50, width: 150, height: 74, opacity: Math.min(1, c.p * 2)}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 150, height: 56, borderRadius: 10, background: 'linear-gradient(180deg, #59606f, #3f4552)', border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, '#eef0f5', true)}}>{c.t}</div>
            <div style={{position: 'absolute', left: 50, top: 56, width: 50, height: 18, background: '#2b2f38'}} />
          </div>
        ) : null)}
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: outline > 0 ? `rgba(53,59,71,${1 - outline})` : 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${M.z}`, boxShadow: outline > 0 ? undefined : glow ? `0 0 40px ${rgba(glow, 0.5)}` : '0 20px 50px rgba(0,0,0,0.55)'}} />
        {name ? <div style={{position: 'absolute', left: 26, top: 16, ...txt(24, 800, rgba('#e9ecf2', 1 - 0.6 * outline)), letterSpacing: 2, textTransform: 'uppercase'}}>{name}</div> : null}
        {/* readout screen */}
        <div style={{position: 'absolute', left: 26, top: 58, width: lamps.length ? 300 : 508, height: 150, borderRadius: 12, background: '#0d1013', border: `2px solid ${rgba(C.slate, 0.7)}`, overflow: 'hidden', opacity: 1 - 0.6 * outline}}>{screen}</div>
        {/* run lamps */}
        {lamps.map((l, i) => {
          const on = l.on ?? 0, ok = l.ok ?? 0;
          const col = ok > 0 ? C.green : C.slate;
          return (
            <div key={i} style={{position: 'absolute', left: 350, top: 62 + i * 80, width: 190, opacity: 1 - 0.6 * outline}}>
              <div style={{position: 'absolute', left: 0, top: 4, width: 30, height: 30, borderRadius: 15, background: on > 0 ? rgba(col, 0.35 + 0.65 * on) : '#262a33', border: `2px solid ${rgba(col, 0.9)}`, boxShadow: on > 0 ? `0 0 ${18 * on}px ${col}` : undefined}} />
              <div style={{position: 'absolute', left: 42, top: 4, ...txt(22, 700, on > 0 ? '#eef0f5' : rgba('#eef0f5', 0.6))}}>{l.label}</div>
              <div style={{position: 'absolute', left: 0, top: 44, width: 180, height: 10, borderRadius: 5, background: '#262a33'}}>
                <div style={{width: `${clamp01(l.bar ?? 0) * 100}%`, height: '100%', borderRadius: 5, background: col}} />
              </div>
            </div>
          );
        })}
        {/* the tray slot and tray */}
        <div style={{position: 'absolute', left: 26, top: 232, width: 508, height: 16, borderRadius: 6, background: '#1b1e24', opacity: 1 - 0.6 * outline}} />
        {tray > 0 || trayLabel ? (
          <div style={{position: 'absolute', left: 30, top: 222 + (1 - tray) * 110, width: 500, height: 60, opacity: tray > 0 ? 1 : 0}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#2b2f38', border: `2px solid ${C.slate}`}} />
            {trayItems}
            {trayLabel ? <div style={{position: 'absolute', right: 10, top: 66, ...txt(22, 700, C.slate, true)}}>{trayLabel}</div> : null}
          </div>
        ) : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the results sheet
export type SheetCell = React.ReactNode;
/**
 * The results sheet: a paper lab sheet headed add_one, one row per goal, a result cell each, a signature line.
 * rows: per row {o (appear), cell (the result content), dy (vertical spread), lit}. divider: a ruled line between.
 */
export const Sheet: React.FC<{x: number; y: number; w?: number; s?: number; o?: number; rows: {o?: number; cell?: SheetCell; dy?: number; lit?: number; name?: string}[]; sign?: number; signText?: string; divider?: number; tag?: boolean}> =
  ({x, y, w = 640, s = 1, o = 1, rows, sign = 0, signText = 'add_one: verified', divider = 0, tag = true}) => {
    const names = ['[integer overflow]', '[add_one ensures]'];
    const RH = 96;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 150 + 2 * RH + 90 + (rows[1]?.dy ?? 0), borderRadius: 10, background: '#efe9de', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 30, top: 22, ...txt(22, 800, '#7a7060'), letterSpacing: 2.5, textTransform: 'uppercase'}}>results sheet</div>
        <div style={{position: 'absolute', left: 30, top: 54, ...txt(36, 800, '#23262d', true)}}>add_one</div>
        {tag ? <div style={{position: 'absolute', left: 210, top: 62, padding: '2px 10px', borderRadius: 6, border: '2px solid #9a8f7a', ...txt(22, 700, '#6b604d'), fontStyle: 'italic'}}>the goals, in outline</div> : null}
        <div style={{position: 'absolute', left: 30, top: 112, width: w - 60, height: 2, background: '#c9c0ad'}} />
        <div style={{position: 'absolute', left: w - 200, top: 118, ...txt(20, 800, '#7a7060'), letterSpacing: 2, textTransform: 'uppercase'}}>result</div>
        {rows.map((r, i) => {
          const ry = 150 + i * RH + (r.dy ?? 0);
          const op = r.o ?? 1;
          if (op <= 0) return null;
          return (
            <div key={i} style={{position: 'absolute', left: 20, top: ry, width: w - 40, height: RH - 14, opacity: op, borderRadius: 8, background: (r.lit ?? 0) > 0 ? rgba(C.gold, 0.25 * r.lit!) : 'transparent'}}>
              <div style={{position: 'absolute', left: 10, top: (RH - 14) / 2 - 20, ...txt(30, 700, '#1f6f66', true), clipPath: `inset(0 ${(1 - clamp01(op * 1.2)) * 100}% 0 0)`}}>{r.name ?? names[i]}</div>
              <div style={{position: 'absolute', left: w - 220, top: 6, width: 160, height: RH - 26, borderRadius: 8, border: '2px solid #c9c0ad', background: '#f8f4ec'}}>{r.cell}</div>
            </div>
          );
        })}
        {divider > 0 ? <div style={{position: 'absolute', left: 30, top: 150 + RH - 7 + (rows[1]?.dy ?? 0) / 2, width: (w - 60) * divider, height: 3, background: '#7a7060'}} /> : null}
        <div style={{position: 'absolute', left: 30, top: 150 + 2 * RH + 30 + (rows[1]?.dy ?? 0), width: w - 60, height: 2, background: '#c9c0ad'}} />
        {sign > 0 ? <div style={{position: 'absolute', left: 34, top: 150 + 2 * RH + 36 + (rows[1]?.dy ?? 0), ...txt(28, 700, '#1d7a4c', true), clipPath: `inset(0 ${(1 - sign) * 100}% 0 0)`}}>{signText}</div> : null}
      </div>
    );
  };
/** Sheet geometry helpers: the centre of row i's name and result cell. */
export const sheetGeo = (x: number, y: number, w = 640, s = 1, dy1 = 0) => ({
  cell: (i: number) => ({x: x + s * (w - 220 + 80 + 20), y: y + s * (150 + i * 96 + (i ? dy1 : 0) + 41)}),
  name: (i: number) => ({x: x + s * 30, y: y + s * (150 + i * 96 + (i ? dy1 : 0) + 41)}),
});

/** A blank slip covering a result cell; text optional. */
export const Slip: React.FC<{t?: string; lift?: number}> = ({t, lift = 0}) => (
  <div style={{position: 'absolute', inset: -4, borderRadius: 6, background: '#d9d2c4', border: '2px solid #a89f8c', transform: `translateY(${-lift * 70}px) rotate(${-lift * 8}deg)`, opacity: 1 - clamp01(lift * 1.2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(16, 700, '#5c5446', true)}}>{t}</div>
);
/** A result mark centred in a sheet cell. */
export const CellMark: React.FC<{kind: 'ok' | 'q' | 'bad'; p?: number; c?: string; dashed?: boolean}> = ({kind, p = 1, c, dashed}) => p > 0 ? (
  <div style={{position: 'absolute', left: 80, top: 35, opacity: Math.min(1, p * 2)}}><Tick x={0} y={0} kind={kind} s={50} p={p} c={c} dashed={dashed} /></div>
) : null;

/** A terminal-like single prompt line card (used where a full Term is too heavy). */
export const Prompt: React.FC<{x: number; y: number; t: string; p: number; s?: number; c?: string; w?: number; o?: number; extra?: React.ReactNode}> = ({x, y, t, p, s = 30, c = C.text, w, o = 1, extra}) => {
  const n = Math.round(t.length * clamp01(p));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, padding: `${s * 0.35}px ${s * 0.6}px`, borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)', opacity: o, ...txt(s, 500, c, true), boxSizing: 'border-box'}}>
      <span style={{color: C.green}}>$ </span>{t.slice(0, n)}{extra}
    </div>
  );
};

/** Typed text: the first p of t. */
export const typed = (t: string, p: number) => t.slice(0, Math.round(t.length * clamp01(p)));

/** A camera that moves through steps in order: each step eases from the previous state over dur frames. */
export const camera = (S: ReturnType<typeof useS>, init: {tx: number; s: number}, steps: {at: K; dur?: number; tx: number; s: number}[]) => {
  let tx = init.tx, s = init.s;
  for (const st of steps) { const p = S.ease(st.at, st.dur ?? 20); tx = lerp(tx, st.tx, p); s = lerp(s, st.s, p); }
  return {tx, s};
};

/** The contract label on its own (as stuck on a specimen): the two attribute lines on a lilac label. */
export const ContractLabel: React.FC<{x: number; y: number; s?: number; o?: number; dash?: boolean; reqC?: string; ensC?: string; reqGlow?: number; ensGlow?: number; border?: string; children?: React.ReactNode}> = ({x, y, s = 30, o = 1, dash, reqC = C.violet, ensC = C.violet, reqGlow = 0, ensGlow = 0, border = C.violet, children}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: `${s * 0.4}px ${s * 0.7}px`, borderRadius: 12, background: '#15131f', border: `3px ${dash ? 'dashed' : 'solid'} ${border}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
    <div style={{...txt(s, 700, reqC, true), lineHeight: 1.5, textShadow: reqGlow > 0 ? `0 0 ${16 * reqGlow}px ${reqC}` : undefined}}>{'#[requires(a@ < i64::MAX@)]'}</div>
    <div style={{...txt(s, 700, ensC, true), lineHeight: 1.5, textShadow: ensGlow > 0 ? `0 0 ${16 * ensGlow}px ${ensC}` : undefined}}>{'#[ensures(result@ == a@ + 1)]'}</div>
    {children}
  </div>
);

// ---------------------------------------------------------------- the lab balance (S3-2, S3-4)
export const MAX_S = '9,223,372,036,854,775,807';
/**
 * A slate lab balance with a printed maximum: a pan on top, a display (64 bit cells, or a reading), a plate
 * under the display reading Max …, and optionally a debug/release selector on its side and a red panic lamp.
 * Local size 640×330 (selector adds 150 on the right).
 */
export const Balance: React.FC<{x: number; y: number; s?: number; o?: number; bits?: number; reading?: string; readC?: string; flash?: number; plate?: number; grain?: number; bright?: number; sel?: number; selOn?: number; lamp?: number; fence?: number; green?: number}> =
  ({x, y, s = 1, o = 1, bits = 0, reading, readC = C.teal, flash = 0, plate = 1, grain = -1, bright = 0, sel, selOn = 0, lamp = 0, fence = 0, green = 0}) => {
    const rc = green > 0 ? C.green : flash > 0 ? C.red : readC;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: 640, height: 330, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o}}>
        {/* pan and stem */}
        <div style={{position: 'absolute', left: 300, top: 24, width: 40, height: 40, background: '#3b414e'}} />
        <div style={{position: 'absolute', left: 180, top: 0, width: 280, height: 28, borderRadius: '50%', background: 'linear-gradient(180deg, #c9ced8, #8f96a3)', border: '2px solid #6c7380'}} />
        {grain >= 0 && grain < 1.2 ? <div style={{position: 'absolute', left: 314, top: -150 + 146 * Math.min(1, grain), width: 12, height: 12, borderRadius: 6, background: C.gold, opacity: grain > 1 ? 1 - (grain - 1) * 5 : 1}} /> : null}
        <div style={{position: 'absolute', left: 0, top: 60, width: 640, height: 270, borderRadius: 24, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${M.z}`, boxShadow: bright > 0 ? `0 0 ${40 * bright}px ${rgba(C.slate, 0.6 * bright)}` : '0 20px 50px rgba(0,0,0,0.55)'}} />
        {/* display */}
        <div style={{position: 'absolute', left: 30, top: 86, width: 580, height: 84, borderRadius: 10, background: flash > 0 ? rgba(C.red, 0.25 * flash) : '#0d1013', border: `2px solid ${flash > 0 ? C.red : rgba(C.slate, 0.7)}`, overflow: 'hidden'}}>
          {reading === undefined ? (
            <div style={{position: 'absolute', left: 12, top: 22, display: 'flex', gap: 1}}>
              {Array.from({length: 64}, (_, i) => <div key={i} style={{width: 7.9, height: 40, borderRadius: 1.5, background: i < Math.round(64 * bits) ? rgba(C.teal, 0.85) : '#1f242b'}} />)}
            </div>
          ) : (
            <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', ...txt(34, 700, rc, true)}}>{reading}</div>
          )}
        </div>
        {/* the printed maximum */}
        {plate > 0 ? (
          <div style={{position: 'absolute', left: 60, top: 196, width: 520, height: 50, borderRadius: 6, background: 'linear-gradient(180deg, #b8bdc7, #8f96a3)', opacity: plate, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, '#23262d', true)}}>Max {MAX_S}</div>
        ) : null}
        {fence > 0 ? <div style={{position: 'absolute', left: 588, top: 160 - (1 - clamp01(fence)) * 80, width: 16, height: 110, borderRadius: 4, opacity: Math.min(1, fence * 2), background: `repeating-linear-gradient(180deg, ${C.gold} 0 18px, ${rgba(C.gold, 0.35)} 18px 25px)`, boxShadow: `0 0 18px ${rgba(C.gold, 0.6)}`}} /> : null}
        {/* panic lamp */}
        {lamp >= 0 ? (
          <div style={{position: 'absolute', left: 60, top: 262, display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{width: 30, height: 30, borderRadius: 15, background: lamp > 0 ? rgba(C.red, 0.4 + 0.6 * lamp) : '#262a33', border: `2px solid ${rgba(C.red, 0.7)}`, boxShadow: lamp > 0 ? `0 0 ${24 * lamp}px ${C.red}` : undefined}} />
            <div style={{...txt(24, 800, lamp > 0 ? C.red : rgba(C.red, 0.45))}}>panic</div>
          </div>
        ) : null}
        {/* the debug / release selector on its side */}
        {sel !== undefined ? (
          <div style={{position: 'absolute', left: 650, top: 120, width: 150, height: 150, opacity: sel}}>
            <div style={{position: 'absolute', left: 30, top: 30, width: 80, height: 80, borderRadius: 40, background: '#3b414e', border: `3px solid ${C.slate}`}}>
              <div style={{position: 'absolute', left: 36, top: 6, width: 8, height: 36, borderRadius: 4, background: C.text, transformOrigin: '4px 34px', transform: `rotate(${lerp(-45, 45, selOn)}deg)`}} />
            </div>
            <div style={{position: 'absolute', left: -20, top: 0, ...txt(22, 700, selOn < 0.5 ? C.text : C.dim)}}>debug</div>
            <div style={{position: 'absolute', left: 90, top: 0, ...txt(22, 700, selOn >= 0.5 ? C.text : C.dim)}}>release</div>
          </div>
        ) : null}
      </div>
    );
  };
