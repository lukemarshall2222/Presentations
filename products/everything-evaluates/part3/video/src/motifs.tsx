// Any Type Will Do: this video's own recurring elements and its shipping-port world.
// The container (a value: constructor stencilled on the door, cargo in its compartments, a teal placard for its type),
// the bead-string (a Nat as succ beads on a zero cap; a list with luggage), the quay with its crane and ships,
// and small text helpers. All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {paintLean} from './lean';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

/** Inline text style (always with an explicit colour). */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
/** Inline Lean, painted in the series' roles. */
export const lean = (t: string, k: React.Key = 'l') => <span style={{fontFamily: MONO, color: C.text}}>{paintLean(t, k)}</span>;
/** Inline mono in one colour. */
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, fontStyle: 'normal', fontSize: '0.92em', color: c}}>{t}</span>;

/** A caption, italic, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; dim?: K; left?: boolean; italic?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, dim, left, italic = true, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out} dim={dim}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: italic ? 'italic' : 'normal', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** A green banner (a checked rule), on a key. */
export const Banner: React.FC<{at: K; x?: number; y: number; w?: number; s?: number; c?: string; children?: React.ReactNode}> = ({at, x = 160, y, w = 1600, s = 36, c = C.green, children}) => (
  <In at={at} x={x} y={y} w={w} from="up">
    <div style={{boxSizing: 'border-box', borderRadius: 16, padding: '16px 28px', background: rgba(c, 0.12), border: `2.5px solid ${rgba(c, 0.85)}`, textAlign: 'center', ...txt(s, 700, C.text), whiteSpace: 'normal'}}>{children}</div>
  </In>
);

/** Advance, in em, of the first c characters of a mono string. JetBrains Mono as loaded has no → (U+2192):
    it falls back to a glyph exactly 1 em wide (measured); every other glyph used here is 0.6 em. */
export const advEm = (str: string, c: number) => { let w = 0; for (const ch of [...str].slice(0, c)) w += ch === '→' ? 1 : 0.6; return w; };
/** Geometry of a LeanCard without a title: x of a column (0-based), top of a line (1-based); at(str, c) is the
    x of column c of that line, counting the wide →. */
export const cg = (x: number, y: number, s = 28) => ({
  col: (c: number) => x + 2 + s * 0.8 + c * s * 0.6,
  at: (str: string, c: number) => x + 2 + s * 0.8 + advEm(str, c) * s,
  line: (i: number) => y + 2 + s * 0.5 + (i - 1) * s * 1.45,
  lh: s * 1.45, cw: s * 0.6,
});
/** Geometry of an Info card (Lean says): top of reply line i (1-based). */
export const ig = (x: number, y: number, s = 28) => ({
  col: (c: number) => x + 2 + s * 0.7 + c * s * 0.6,
  at: (str: string, c: number) => x + 2 + s * 0.7 + advEm(str, c) * s,
  line: (i: number) => y + 2 + s * 0.4 + Math.max(22, s * 0.72) * 1.25 + s * 0.2 + (i - 1) * s * 1.45,
  lh: s * 1.45, cw: s * 0.6,
});

/** A box drawn round columns a..b (0-based, end exclusive) of a code line, from geometry g. */
export const ColBox: React.FC<{g: ReturnType<typeof cg>; line: number; a: number; b: number; c?: string; o?: number; fill?: number; pad?: number; r?: number; w?: number}> = ({g, line, a, b, c = C.teal, o = 1, fill = 0.14, pad = 4, r = 8, w = 3}) => (
  o > 0 ? <div style={{position: 'absolute', left: g.col(a) - pad, top: g.line(line) + 2, width: (b - a) * g.cw + 2 * pad, height: g.lh - 4, borderRadius: r, border: `${w}px solid ${rgba(c, 0.95)}`, background: rgba(c, fill), opacity: o, boxSizing: 'border-box'}} /> : null
);

// ---------------------------------------------------------------- the container (recurring 2)
export type Slot = {label?: React.ReactNode; mark?: React.ReactNode; markC?: string; cargo?: React.ReactNode; cargoC?: string; o?: number; dim?: number; glow?: string; flex?: number; tag?: React.ReactNode; tagC?: string};
const CORR = `repeating-linear-gradient(90deg, ${rgba('#ffffff', 0.045)} 0 3px, transparent 3px 16px)`;

/** A value as a shipping container (HTML, absolutely placed). Body with one compartment per field (cutaway),
    a door end on the right with the constructor stencilled in lilac, an optional teal placard clipped on top.
    door: 0 closed .. 1 open (the leaves fold back to their hinges). shut: 0..1 hides the cutaway behind a
    corrugated side wall. dashed: an outline only. */
export const Cont: React.FC<{
  x: number; y: number; w: number; h: number; stencil?: React.ReactNode; stencilS?: number; slots?: Slot[]; placard?: React.ReactNode; placardO?: number; placardX?: number;
  door?: number; doorW?: number; o?: number; dashed?: boolean; shut?: number; edge?: string; slotS?: number; noDoor?: boolean; children?: React.ReactNode; style?: React.CSSProperties; stencilY?: number;
}> = ({x, y, w, h, stencil, stencilS = 30, stencilY, slots = [], placard, placardO = 1, placardX = 18, door = 0, doorW = 150, o = 1, dashed, shut = 0, edge = '#5d6676', slotS = 34, noDoor, children, style}) => {
  if (o <= 0) return null;
  const bodyW = noDoor ? w : w - doorW;
  const tot = slots.reduce((a, s) => a + (s.flex ?? 1), 0) || 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
      {placard && placardO > 0 ? (
        <div style={{position: 'absolute', left: placardX, top: -50, opacity: placardO, transform: `translateY(${(1 - placardO) * -16}px)`}}>
          <div style={{position: 'absolute', left: 20, top: 34, width: 4, height: 18, background: rgba(C.teal, 0.8)}} />
          <div style={{...txt(26, 700, C.teal, true), padding: '2px 14px', borderRadius: 6, background: '#10261f', border: `2.5px solid ${C.teal}`}}>{placard}</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, border: `3px ${dashed ? 'dashed' : 'solid'} ${edge}`, background: dashed ? 'transparent' : `${CORR}, linear-gradient(180deg, #2b313d, #222731)`, boxSizing: 'border-box', overflow: 'hidden'}}>
        {/* compartments */}
        <div style={{position: 'absolute', left: 10, top: 10, width: bodyW - 20, height: h - 20, display: 'flex', gap: 8}}>
          {slots.map((s, i) => {
            const so = s.o ?? 1;
            return (
              <div key={i} style={{flex: s.flex ?? 1, position: 'relative', borderRadius: 6, background: s.glow ? rgba(s.glow, 0.16) : 'rgba(10,12,16,0.55)', border: `2px solid ${s.glow ? s.glow : rgba('#ffffff', 0.08)}`, opacity: 1 - 0.65 * (s.dim ?? 0), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, overflow: 'hidden'}}>
                {s.label ? <div style={{position: 'absolute', left: 10, top: 4, ...txt(22, 600, C.dim, true)}}>{s.label}</div> : null}
                {s.mark ? <div style={{...txt(slotS * 0.85, 700, s.markC || C.teal, true), opacity: so}}>{s.mark}</div> : null}
                {s.cargo !== undefined && s.cargo !== null ? <div style={{...txt(slotS, 700, s.cargoC || C.gold, true), opacity: so}}>{s.cargo}</div> : null}
                {s.tag ? <div style={{position: 'absolute', bottom: 6, ...txt(22, 700, s.tagC || C.text, true), padding: '0 10px', borderRadius: 6, border: `2px solid ${rgba(s.tagC || C.text, 0.7)}`, background: rgba(C.bg, 0.8)}}>{s.tag}</div> : null}
              </div>
            );
          })}
        </div>
        {shut > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: bodyW * shut, height: h, background: `${CORR}, linear-gradient(180deg, #333a47, #282d38)`, borderRight: `2px solid ${edge}`}} /> : null}
        {children}
        {/* the door end */}
        {noDoor ? null : (
          <div style={{position: 'absolute', left: bodyW, top: 0, width: doorW, height: h, borderLeft: `3px solid ${edge}`, boxSizing: 'border-box', background: door > 0 ? '#0d0f13' : undefined}}>
            {[0, 1].map(k => (
              <div key={k} style={{position: 'absolute', top: 4, height: h - 14, left: k === 0 ? 4 : doorW / 2, width: doorW / 2 - 7, transformOrigin: k === 0 ? 'left center' : 'right center', transform: `scaleX(${lerp(1, 0.12, clamp01(door))})`, background: `${CORR}, linear-gradient(180deg, #353c49, #2a303b)`, border: `2px solid ${edge}`, borderRadius: 4, boxSizing: 'border-box'}}>
                <div style={{position: 'absolute', left: '30%', top: 8, bottom: 8, width: 3, background: rgba('#ffffff', 0.13)}} />
                <div style={{position: 'absolute', left: '70%', top: 8, bottom: 8, width: 3, background: rgba('#ffffff', 0.13)}} />
              </div>
            ))}
            {stencil ? <div style={{position: 'absolute', left: 0, right: 0, top: stencilY ?? h / 2 - stencilS * 0.7, textAlign: 'center', ...txt(stencilS, 700, C.violet, true), opacity: 1 - 0.4 * clamp01(door), textShadow: '0 2px 6px rgba(0,0,0,0.8)'}}>{stencil}</div> : null}
          </div>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the bead-string (recurring 3), SVG
export type Bead = {label?: string; o?: number; c?: string; dx?: number; dy?: number; glow?: number; ls?: number};
/** succ beads (left to right) on a cap at the right end. x, y: the first bead's centre. */
export const Beads: React.FC<{x: number; y: number; r?: number; gap?: number; beads: Bead[]; cap?: {label: string; o?: number; c?: string; glow?: number; dx?: number; dy?: number}; c?: string; s?: number; cordO?: number}> = ({x, y, r = 40, gap = 104, beads, cap, c = C.violet, s = 24, cordO = 1}) => {
  const n = beads.length;
  const capX = x + n * gap + (cap?.dx || 0);
  const shown = beads.filter(b => (b.o ?? 1) > 0).length;
  return (
    <g>
      {cordO > 0 && (shown > 0 || cap) ? <line x1={x - r - 14} y1={y} x2={cap && (cap.o ?? 1) > 0 ? capX : x + (n - 1) * gap} y2={y} stroke={rgba('#d8dbe2', 0.55)} strokeWidth={4} opacity={cordO} /> : null}
      {beads.map((b, i) => {
        const o = b.o ?? 1;
        if (o <= 0) return null;
        const bx = x + i * gap + (b.dx || 0), by = y + (b.dy || 0), col = b.c || c;
        return (
          <g key={i} opacity={Math.min(1, o)}>
            {b.glow ? <circle cx={bx} cy={by} r={r + 10} fill={rgba(C.gold, 0.25 * b.glow)} /> : null}
            <circle cx={bx} cy={by} r={r} fill={rgba(col, 0.28)} stroke={col} strokeWidth={4} />
            {b.label ? <text x={bx} y={by + (b.ls || s) * 0.36} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={b.ls || s}>{b.label}</text> : null}
          </g>
        );
      })}
      {cap && (cap.o ?? 1) > 0 ? (
        <g opacity={cap.o ?? 1} transform={`translate(${capX}, ${y + (cap.dy || 0)})`}>
          {cap.glow ? <rect x={-12} y={-r - 22} width={r * 2.4 + 24} height={2 * r + 44} rx={16} fill={rgba(C.gold, 0.3 * cap.glow)} /> : null}
          <rect x={0} y={-r - 10} width={r * 2.4} height={2 * r + 20} rx={10} fill={rgba(cap.c || c, 0.45)} stroke={cap.c || c} strokeWidth={4} />
          <text x={r * 1.2} y={s * 0.36} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={s}>{cap.label}</text>
        </g>
      ) : null}
    </g>
  );
};

/** A cargo sack (SVG, local to its hanging point): line from the bead, sack with a gold stencil. */
export const Sack: React.FC<{x: number; y: number; t: string; o?: number; drop?: number; line?: number; w?: number; s?: number; fill?: string}> = ({x, y, t, o = 1, drop = 0, line = 50, w = 78, s = 28, fill = '#8a6a3e'}) => {
  if (o <= 0) return null;
  const top = y + line + drop;
  return (
    <g opacity={o}>
      {drop < 4 ? <line x1={x} y1={y} x2={x} y2={top + 4} stroke="#cdb48a" strokeWidth={3} /> : null}
      <path d={`M${x - w * 0.2},${top} L${x + w * 0.2},${top} L${x + w * 0.5},${top + w * 0.35} Q${x + w * 0.58},${top + w * 1.05} ${x},${top + w * 1.08} Q${x - w * 0.58},${top + w * 1.05} ${x - w * 0.5},${top + w * 0.35} Z`} fill={fill} stroke="#d9b779" strokeWidth={3} />
      <text x={x} y={top + w * 0.72} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={s} stroke="#2a1d0c" strokeWidth={4} paintOrder="stroke">{t}</text>
    </g>
  );
};

// ---------------------------------------------------------------- the quay, ships and the crane (SVG)
export const QUAY = '#cfd3dc';
/** The quay: one pale line with bollards. */
export const Quay: React.FC<{x1: number; x2: number; y: number; o?: number; bollards?: number[]}> = ({x1, x2, y, o = 1, bollards = []}) => (
  <g opacity={o}>
    <line x1={x1} y1={y} x2={x2} y2={y} stroke={rgba(QUAY, 0.8)} strokeWidth={4} strokeLinecap="round" />
    {bollards.map((bx, i) => <rect key={i} x={bx - 9} y={y - 22} width={18} height={22} rx={6} fill="#7c8494" />)}
  </g>
);
/** A low ship, flat: deck line at y, hull below, bow to the right. */
export const Ship: React.FC<{x: number; y: number; w: number; o?: number; c?: string}> = ({x, y, w, o = 1, c = '#8e97a8'}) => (
  <g opacity={o}>
    <path d={`M${x},${y} L${x + w},${y} L${x + w - 46},${y + 70} L${x + 18},${y + 70} Z`} fill="#262b35" stroke={c} strokeWidth={4} strokeLinejoin="round" />
    <line x1={x + 10} y1={y + 18} x2={x + w - 14} y2={y + 18} stroke={rgba(c, 0.5)} strokeWidth={2} />
    <rect x={x + 16} y={y - 46} width={46} height={46} rx={4} fill="#262b35" stroke={c} strokeWidth={3} />
  </g>
);
/** A blue gantry crane (SVG) on a rail at y: legs spread w, beam at height h. trolley: x offset of the cab from
    centre; drop: cable length below the beam. label sits on the beam. */
export const Crane: React.FC<{x: number; y: number; w?: number; h?: number; trolley?: number; drop?: number; c?: string; o?: number; label?: string; spreaderW?: number; labelS?: number; cab?: React.ReactNode}> = ({x, y, w = 300, h = 380, trolley = 0, drop = 120, c = C.blue, o = 1, label, spreaderW = 120, labelS = 30, cab}) => {
  const top = y - h;
  const tx = x + trolley;
  return (
    <g opacity={o}>
      <line x1={x - w / 2} y1={y} x2={x - w / 2 + 20} y2={top} stroke={c} strokeWidth={10} strokeLinecap="round" />
      <line x1={x + w / 2} y1={y} x2={x + w / 2 - 20} y2={top} stroke={c} strokeWidth={10} strokeLinecap="round" />
      <line x1={x - w / 2 + 10} y1={y - h * 0.45} x2={x + w / 2 - 10} y2={y - h * 0.45} stroke={rgba(c, 0.6)} strokeWidth={5} />
      <rect x={x - w / 2 - 70} y={top - 26} width={w + 140} height={26} rx={6} fill={rgba(c, 0.35)} stroke={c} strokeWidth={4} />
      {label ? <text x={x - w / 2 - 50} y={top - 40} fill={c} fontFamily={MONO} fontWeight={700} fontSize={labelS}>{label}</text> : null}
      <rect x={tx - 46} y={top - 4} width={92} height={48} rx={6} fill="#1b2a44" stroke={c} strokeWidth={4} />
      {cab}
      <line x1={tx - 20} y1={top + 44} x2={tx - spreaderW / 2 + 8} y2={top + 44 + drop} stroke={rgba('#d8dbe2', 0.7)} strokeWidth={3} />
      <line x1={tx + 20} y1={top + 44} x2={tx + spreaderW / 2 - 8} y2={top + 44 + drop} stroke={rgba('#d8dbe2', 0.7)} strokeWidth={3} />
      <rect x={tx - spreaderW / 2} y={top + 44 + drop} width={spreaderW} height={14} rx={4} fill={c} />
    </g>
  );
};

/** A teal placard (HTML). */
export const Plac: React.FC<{s?: number; c?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({s = 28, c = C.teal, style, children}) => (
  <span style={{display: 'inline-block', ...txt(s, 700, c, true), padding: `${s * 0.12}px ${s * 0.5}px`, borderRadius: 6, background: rgba(c, 0.12), border: `2.5px solid ${c}`, ...style}}>{children}</span>
);

/** A small green tick in a ring. */
export const Tick: React.FC<{x: number; y: number; o?: number; s?: number; c?: string}> = ({x, y, o = 1, s = 56, c = C.green}) => (
  o > 0 ? <div style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: 99, border: `4px solid ${c}`, background: rgba(c, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s * 0.58, 800, c), opacity: o, transform: `scale(${0.6 + 0.4 * o})`}}>✓</div> : null
);

/** An eased 0..1 that is 0 before its key (shorthand). */
export const useP = () => {
  const S = useS();
  const e = (k: K, dur = 18, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const l = (k: K, dur = 12, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
  return {S, e, l};
};
