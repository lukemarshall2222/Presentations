// The recurring pieces of Where the Proof Stops: the trust map (recurring element 1) with its stages,
// the typed results line (element 3), the trusted card with its padlock, a caption band that keeps
// clear of the corner map, and small helpers. The shared kit is used as is.
import React from 'react';
import {interpolate, interpolateColors} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {C, M, FONT, MONO, rgba, useS, CL, In, T} from './kit';
import {Padlock, paintRust} from './verus';

type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (t: number, a: string, b: string) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const GREY = '#3a3f4a';

export const txt = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});
export const mono = (s: number, c: string = C.text, w = 500): React.CSSProperties => ({fontFamily: MONO, fontSize: s, fontWeight: w, color: c, whiteSpace: 'pre'});

/** Absolutely placed plain text with an explicit colour. */
export const Lbl: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; m?: boolean; o?: number; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, s = 28, c = C.text, w = 700, m, o = 1, center, width, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width, opacity: o, textAlign: center ? 'center' : undefined, ...(m ? mono(s, c, w) : txt(s, w, c)), lineHeight: 1.25, ...style}}>{children}</div>
  );

// ---------------------------------------------------------------- results line (recurring element 3)
/** `verification results:: N verified, M errors`, typed in on a key. gold: colour the two numbers gold
    (the zeros of S5-2); suffix: an extra tail such as the partial-verification note. */
export const RLine: React.FC<{x: number; y: number; v: number; e: number; at: K; d?: number; s?: number; gold?: boolean; suffix?: string; sufC?: string; out?: K}> =
  ({x, y, v, e, at, d = 0, s = 26, gold, suffix = '', sufC = C.gold, out}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    if (out !== undefined && S.on(out)) return null;
    const head = 'verification results:: ';
    const body = `${v} verified, ${e} errors`;
    const full = head + body + suffix;
    const n = Math.round(full.length * S.lin(at, 14, d));
    const vis = (a: number, b: number) => full.slice(a, Math.max(a, Math.min(b, n)));
    const col = e ? M.bad : M.ok;
    const h = head.length, b1 = h + body.length;
    const numA = `${v}`.length, numB = body.indexOf(`${e} errors`);
    return (
      <div style={{position: 'absolute', left: x, top: y, ...mono(s, C.dim, 500)}}>
        <span style={{color: C.dim}}>{vis(0, h)}</span>
        {gold ? (
          <>
            <span style={{color: C.gold, fontWeight: 800}}>{vis(h, h + numA)}</span>
            <span style={{color: C.text, fontWeight: 700}}>{vis(h + numA, h + numB)}</span>
            <span style={{color: C.gold, fontWeight: 800}}>{vis(h + numB, h + numB + `${e}`.length)}</span>
            <span style={{color: C.text, fontWeight: 700}}>{vis(h + numB + `${e}`.length, b1)}</span>
          </>
        ) : <span style={{color: col, fontWeight: 700}}>{vis(h, b1)}</span>}
        <span style={{color: sufC, fontWeight: 700}}>{vis(b1, full.length)}</span>
      </div>
    );
  };

/** A dark terminal box (no title bar) to hold typed rows and results lines placed by the scene. */
export const TBox: React.FC<{x: number; y: number; w: number; h: number; at?: K; d?: number; out?: K; title?: string; border?: string; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w, h, at = 0, d = 0, out, title = 'terminal', border = C.line, children, style}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} h={h}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#0b0c10', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', ...style}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 34, padding: '0 14px', background: C.panel, borderBottom: `1px solid ${C.line}`}}>
          {[C.red, C.amber, C.green].map((c, i) => <div key={i} style={{width: 11, height: 11, borderRadius: 99, background: rgba(c, 0.7)}} />)}
          <div style={{...mono(16, C.dim), marginLeft: 8}}>{title}</div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 34, right: 0, bottom: 0}}>{children}</div>
      </div>
    </In>
  );

/** A terminal row typed in on a key (inside a TBox, positioned by the caller). */
export const Typed: React.FC<{x: number; y: number; t: string; at: K; d?: number; s?: number; c?: string; cmd?: boolean; rate?: number; w?: number; out?: K}> =
  ({x, y, t, at, d = 0, s = 24, c, cmd, rate = 1.2, w = 500, out}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    if (out !== undefined && S.on(out)) return null;
    const n = Math.round(t.length * S.lin(at, Math.max(6, t.length * (cmd ? rate : 0.35)), d));
    return (
      <div style={{position: 'absolute', left: x, top: y, ...mono(s, c || (cmd ? C.text : '#c9ced8'), w)}}>
        {cmd ? <span style={{color: C.green}}>$ </span> : null}{t.slice(0, n)}
      </div>
    );
  };

// ---------------------------------------------------------------- caption band
/** A caption band that rises from the bottom, kept left of the corner map. */
export const Band: React.FC<{at: K; d?: number; c?: string; w?: number; y?: number; s?: number; x?: number; children?: React.ReactNode}> = ({at, d = 0, c = C.green, w = 1440, y = 920, s = 32, x = 100, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 18, d);
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 40, width: w, opacity: p, boxSizing: 'border-box', padding: '14px 26px', borderRadius: 14, background: rgba(c, 0.12), borderLeft: `6px solid ${c}`, ...txt(s, 700, C.text), lineHeight: 1.3}}>
      {children}
    </div>
  );
};

// ---------------------------------------------------------------- trusted card wrapper
/** An orange padlock badge pinned to a card's top-right corner. lift: 0 locked .. 1 lifted away. */
export const LockBadge: React.FC<{x: number; y: number; s?: number; at?: K; lift?: number; c?: string}> = ({x, y, s = 40, at, lift = 0, c = M.tr}) => {
  const S = useS();
  if (at !== undefined && !S.on(at)) return null;
  const p = at !== undefined ? S.sp(at) : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y - lift * 60, opacity: Math.min(1, p * 1.5) * (1 - lift), transform: `scale(${0.6 + 0.4 * p})`}}>
      <Padlock x={0} y={0} s={s} c={c} />
    </div>
  );
};

// ---------------------------------------------------------------- the trust map (recurring element 1)
// Map units: 400 × 300. Grey land 0..264, bedrock below. Garden walled at (104, 24, 188 × 206).
export const MAP_W = 400, MAP_H = 300;
export const WALL = {x: 104, y: 24, w: 188, h: 206, r: 18};
export const wallPath = (() => {
  const {x, y, w, h, r} = WALL;
  return `M${x + w / 2},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x + r} Q${x},${y + h} ${x},${y + h - r} V${y + r} Q${x},${y} ${x + r},${y} Z`;
})();
export const TILES: [number, number][] = [[112, 44], [112, 128], [262, 44], [262, 104]];
export const BARS: [number, number, number, string][] = [
  [142, 40, 96, 'e'], [142, 58, 70, 's'], [142, 76, 104, 'e'], [142, 94, 60, 'p'], [142, 112, 88, 'e'], [142, 130, 74, 's'], [142, 148, 50, 'e'], [142, 166, 44, 'p'], [142, 184, 52, 'e'],
];
const BARC: Record<string, string> = {e: M.ex, s: M.sp, p: M.pf};
export const GREYFN: [number, number][] = [[12, 28], [12, 88], [12, 148], [12, 208], [312, 28], [312, 208]];
export const YARD = {x: 200, y: 150, w: 80, h: 66};
export const CRATE2 = {x: 312, y: 86, w: 78, h: 96};

/** A small padlocked tile, in map units. */
export const MapTile: React.FC<{x: number; y: number; c?: string; o?: number; sc?: number; shut?: number}> = ({x, y, c = M.tr, o = 1, sc = 1, shut = 1}) => (
  <g transform={`translate(${x + 11} ${y + 11}) scale(${sc}) translate(-11 -11)`} opacity={o}>
    <rect x={0} y={0} width={22} height={22} rx={4} fill={rgba(c, 0.25)} stroke={c} strokeWidth={2} />
    <path d={`M7,11 V8 A4,4 0 0 1 15,8 V11`} fill="none" stroke={c} strokeWidth={2} transform={`translate(0 ${-(1 - shut) * 3})`} />
    <rect x={5.5} y={10.5} width={11} height={8} rx={1.5} fill={c} />
  </g>
);

export type MapProps = {
  x: number; y: number; w: number;
  stage?: number;          // sections whose additions are shown (3 labels … 10 crack)
  addAt?: K;               // key on which the addition for `stage` draws in
  wall?: number; garden?: number; grey?: number; bars?: number;
  tiles?: number[];        // per-tile visibility 0..1 (four tiles)
  tileC?: string;          // tile colour (red after the sweep)
  shut?: number[];         // per-tile padlock shut 0..1
  bedrock?: number;        // 0 dark, 1 lit
  yardOrange?: number;
  o?: number;
  children?: React.ReactNode;  // overlay, in map units
  style?: React.CSSProperties;
};

/** The plan view of one crate: grey land, the green-walled verus! garden with its code bars, orange
    padlocked tiles inside the wall, the bedrock strip, and each section's addition. */
export const TrustMap: React.FC<MapProps> = ({x, y, w, stage = 0, addAt, wall = 1, garden = 1, grey = 1, bars = 1, tiles = [1, 1, 1, 1], tileC = M.tr, shut, bedrock, o = 1, children, style}) => {
  const S = useS();
  const sc = w / MAP_W;
  const ap = (st: number) => (st < stage ? 1 : st > stage ? 0 : addAt === undefined ? 1 : S.ease(addAt, 22));
  const ev = evolvePath(clamp01(wall), wallPath);
  const bed = bedrock ?? (stage >= 8 ? 1 : 0);
  const p3 = ap(3), p4 = ap(4), p5 = ap(5), p6 = ap(6), p7 = ap(7), p9 = ap(9), p10 = ap(10);
  const p8 = stage === 8 ? ap(8) : bed;
  return (
    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} width={w} height={MAP_H * sc} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o, ...style}}>
      <rect x={0} y={0} width={MAP_W} height={264} rx={14} fill={GREY} opacity={grey} />
      <rect x={0} y={0} width={MAP_W} height={264} rx={14} fill="none" stroke={rgba('#ffffff', 0.08)} strokeWidth={2} />
      {GREYFN.map(([gx, gy], i) => (i === 3 && p5 > 0) || grey <= 0 ? null : <rect key={i} x={gx} y={gy} width={76} height={24} rx={5} fill="#2b2f37" stroke="#565c69" strokeWidth={1.5} opacity={grey} />)}
      {/* bedrock */}
      <rect x={0} y={270} width={MAP_W} height={30} rx={6} fill={mix(p8, '#23262d', '#59606e')} />
      {p8 > 0 ? [0, 1, 2, 3].map(i => <rect key={i} x={8 + i * 98} y={276} width={90} height={18} rx={3} fill={rgba(C.slate, 0.55 * p8)} />) : null}
      {/* garden */}
      <path d={wallPath} fill={rgba(C.green, 0.13)} opacity={garden} />
      {bars > 0 ? BARS.map(([bx, by, bw, m], i) => <rect key={i} x={bx} y={by} width={bw * Math.min(1, bars * 1.4 - i * 0.04)} height={9} rx={4.5} fill={BARC[m]} opacity={0.85 * bars} />) : null}
      <path d={wallPath} fill="none" stroke={C.green} strokeWidth={6} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
      {/* S6 gate in the bottom wall */}
      {p6 > 0 ? (
        <g opacity={p6}>
          <rect x={176} y={222} width={44} height={16} fill={GREY} />
          <rect x={172} y={216} width={6} height={26} rx={2} fill={C.green} />
          <rect x={218} y={216} width={6} height={26} rx={2} fill={C.green} />
          {[0, 1, 2, 3].map(i => <line key={i} x1={182 + i * 10} y1={220} x2={182 + i * 10} y2={240} stroke={C.green} strokeWidth={2.5} transform={`translate(0 ${(1 - p6) * -10})`} />)}
        </g>
      ) : null}
      {/* S7 fenced yard */}
      {p7 > 0 ? (
        <g opacity={p7}>
          <rect x={YARD.x} y={YARD.y} width={YARD.w} height={YARD.h} rx={4} fill={rgba(M.tr, 0.14)} stroke={M.tr} strokeWidth={2.5} strokeDasharray="5 4" />
          {[0, 1, 2, 3, 4].map(i => <rect key={i} x={YARD.x - 2 + i * 20} y={YARD.y - 4} width={4} height={8} fill={M.tr} />)}
          <rect x={YARD.x + 12} y={YARD.y + 14} width={40} height={8} rx={4} fill={M.tr} opacity={0.8} />
          <rect x={YARD.x + 12} y={YARD.y + 32} width={28} height={8} rx={4} fill={M.tr} opacity={0.8} />
        </g>
      ) : null}
      {/* tiles */}
      {TILES.map(([tx, ty], i) => tiles[i] > 0 ? <MapTile key={i} x={tx} y={ty} c={tileC} o={Math.min(1, tiles[i] * 1.5)} sc={0.6 + 0.4 * tiles[i]} shut={shut ? shut[i] : 1} /> : null)}
      {/* S3 labels on grey-land functions */}
      {p3 > 0 ? [0, 4].map(i => <g key={i} opacity={p3}><rect x={GREYFN[i][0] + 50} y={GREYFN[i][1] - 6} width={30} height={14} rx={3} fill={M.tr} transform={`rotate(-8 ${GREYFN[i][0] + 65} ${GREYFN[i][1]})`} /></g>) : null}
      {/* S4 flag on an outside type */}
      {p4 > 0 ? (
        <g opacity={p4}>
          <line x1={GREYFN[2][0] + 66} y1={GREYFN[2][1]} x2={GREYFN[2][0] + 66} y2={GREYFN[2][1] - 26 * p4} stroke={C.text} strokeWidth={2} />
          <path d={`M${GREYFN[2][0] + 66},${GREYFN[2][1] - 26 * p4} l20,5 l-20,6 Z`} fill={M.tr} />
        </g>
      ) : null}
      {/* S5 a caller from the grey land */}
      {p5 > 0 ? (
        <g opacity={p5}>
          <rect x={GREYFN[3][0]} y={GREYFN[3][1]} width={76} height={24} rx={5} fill="#2b2f37" stroke={M.tr} strokeWidth={2} />
          <path d={`M${GREYFN[3][0] + 76},${GREYFN[3][1] + 8} Q${100},${190} ${WALL.x + 30},${170}`} fill="none" stroke={M.tr} strokeWidth={3} strokeDasharray="6 4" />
          <polygon points={`${WALL.x + 30},170 ${WALL.x + 18},166 ${WALL.x + 22},178`} fill={M.tr} />
        </g>
      ) : null}
      {/* S9 a second crate */}
      {p9 > 0 ? (
        <g opacity={p9}>
          <rect x={CRATE2.x} y={CRATE2.y} width={CRATE2.w} height={CRATE2.h} rx={12} fill={rgba(C.green, 0.13)} stroke={C.green} strokeWidth={4} />
          {[0, 1, 2].map(i => <rect key={i} x={CRATE2.x + 12} y={CRATE2.y + 18 + i * 20} width={[48, 34, 40][i]} height={8} rx={4} fill={[M.ex, M.sp, M.ex][i]} opacity={0.85} />)}
          <line x1={WALL.x + WALL.w} y1={134} x2={CRATE2.x} y2={134} stroke={C.green} strokeWidth={2.5} strokeDasharray="4 3" />
        </g>
      ) : null}
      {/* S10 a crack through a function */}
      {p10 > 0 ? (
        <path d={`M${BARS[8][0] + 20},${BARS[8][1] - 8} l5,8 l-6,6 l7,9`} fill="none" stroke={C.green} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" opacity={p10} />
      ) : null}
      {children}
    </svg>
  );
};

/** The corner map: the trust map at its small home, bottom right. */
export const CORNER = {x: 1596, y: 840, w: 220};
export const CornerMap: React.FC<{stage?: number; addAt?: K; at?: K} & Partial<MapProps>> = ({stage = 0, addAt, at, ...rest}) => {
  const S = useS();
  if (at !== undefined && !S.on(at)) return null;
  const o = at !== undefined ? S.lin(at, 12) : 1;
  return <TrustMap x={CORNER.x} y={CORNER.y} w={CORNER.w} stage={stage} addAt={addAt} o={o} {...rest} />;
};

/** A map pin (red), point at (x, y). */
export const Pin: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.red, o = 1}) => (
  <svg style={{position: 'absolute', left: x - 20 * s, top: y - 52 * s, overflow: 'visible', opacity: o}} width={40 * s} height={54 * s} viewBox="0 0 40 54">
    <path d="M20,52 C14,38 2,30 2,18 A18,18 0 0 1 38,18 C38,30 26,38 20,52 Z" fill={c} stroke="#7a1f1f" strokeWidth={2} />
    <circle cx={20} cy={18} r={7} fill="#2a0c0c" />
  </svg>
);

/** A drawn stroke along an SVG path, revealed by evolvePath. */
export const Stroke: React.FC<{d: string; p: number; c?: string; w?: number; dash?: string; o?: number; fill?: string}> = ({d, p, c = C.gold, w = 4, dash, o = 1, fill = 'none'}) => {
  if (p <= 0) return null;
  const ev = evolvePath(clamp01(p), d);
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o}
    strokeDasharray={dash && p >= 1 ? dash : ev.strokeDasharray} strokeDashoffset={dash && p >= 1 ? 0 : ev.strokeDashoffset} />;
};

export {interpolate, CL};

// ---------------------------------------------------------------- code-card geometry (matches CodeCard)
/** Top of line i (1-based) of a CodeCard at y with font size s (no title). */
export const lineY = (y: number, s: number, i: number) => y + 2 + s * 0.5 + (i - 1) * s * 1.45;
/** Left of column c (0-based) of a CodeCard at x with font size s. */
export const colX = (x: number, s: number, c: number, gut = false) => x + 2 + (gut ? 1.1 : 0.8) * s + c * 0.6 * s;
/** Height of a CodeCard with n lines. */
export const cardH = (s: number, n: number) => 4 + s + n * s * 1.45;

// ---------------------------------------------------------------- the orange label (assume_specification)
/** An orange luggage-tag label holding code lines: what assume_specification sticks onto a function.
    peel 0..1 curls its top-left corner back (as it comes off its backing sheet). */
export const OLabel: React.FC<{x: number; y: number; w: number; lines: string[]; s?: number; c?: string; o?: number; peel?: number; rot?: number; hole?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, lines, s = 24, c = M.tr, o = 1, peel = 0, rot = 0, hole = true, style, children}) => {
    const h = s * 1.45 * lines.length + s * 0.9;
    const cut = 22;
    const fold = 46 * peel;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: '0 50%', ...style}}>
        <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={`M${cut + fold},0 H${w - 10} Q${w},0 ${w},10 V${h - 10} Q${w},${h} ${w - 10},${h} H${cut} L0,${h - cut} V${cut + fold} ${fold > 0 ? '' : `L${cut},0`} Z`} fill="#2a1d16" stroke={c} strokeWidth={3} />
          {fold > 0 ? <path d={`M0,${cut + fold} L${cut + fold},0 L${cut + fold * 0.9},${cut + fold * 0.9} Z`} fill={rgba(c, 0.55)} stroke={c} strokeWidth={2} /> : null}
          {hole ? <circle cx={cut * 0.9} cy={h / 2} r={6} fill={C.bg} stroke={c} strokeWidth={2} /> : null}
        </svg>
        <div style={{position: 'absolute', left: cut + 16, top: s * 0.45}}>
          {lines.map((t, i) => <div key={i} style={{...mono(s, C.text, 500), lineHeight: `${s * 1.45}px`}}>{paintRust(t || ' ', i)}</div>)}
        </div>
        {children}
      </div>
    );
  };
