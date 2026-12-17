// Shared pieces for Part 2's scenes (not a scene module): labels, postcards, houses, cells, cups.
import React from 'react';
import {C, FONT, MONO, In, T, rgba, useS, interpolate, CL} from '../kit';
import {W, GoalChip, type Status} from '../series';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Positioned text that arrives on a cue. */
export const Lbl: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; mono?: boolean; center?: boolean; wt?: number; out?: K; from?: any; children?: React.ReactNode}> =
  ({at = 0, d = 0, x, y, w, s = 28, c = C.text, mono, center, wt = 600, out, from = 'fade', children}) => (
    <In at={at} d={d} x={x} y={y} w={w} out={out} from={from}>
      <T s={s} c={c} mono={mono} center={center} w={wt}>{children}</T>
    </In>
  );

/** Geometry of the series code card (series.tsx Code): where line n (1-based) sits. */
export const codeGeo = (x: number, y: number, size: number, titled = false) => {
  const top = y + 2 + 18 + (titled ? size * 0.72 * 1.25 + 10 : 0);
  const lh = size * 1.38;
  const cw = size * 0.6;
  return {lineY: (n: number) => top + (n - 1) * lh, lh, colX: (c: number) => x + 2 + 26 + c * cw, cw};
};

/** Mono text placed by character column (JetBrains Mono advances 0.6 em). */
export const MonoAt: React.FC<{x: number; y: number; s: number; c?: string; o?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, s, c = C.text, o = 1, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, lineHeight: 1.38, whiteSpace: 'pre', color: c, opacity: o, ...style}}>{children}</div>
);

// ---------------------------------------------------------------- the three postcards (S0-1, S4-1)
export const CARD_X = [180, 740, 1300], CARD_Y = 330, CARD_W = 440, CARD_H = 300;
const MiniHouses: React.FC = () => (
  <svg width={CARD_W - 40} height={200} viewBox="0 0 400 200">
    {[0, 1, 2, 3, 4].map(i => (
      <g key={i} transform={`translate(${20 + i * 74},70)`}>
        <polygon points="0,40 30,8 60,40" fill={rgba(C.slate, 0.5)} />
        <rect x={6} y={40} width={48} height={60} fill={rgba(C.slate, 0.28)} stroke={C.slate} strokeWidth={2} />
        <rect x={22} y={72} width={16} height={28} fill={rgba(C.bg, 0.8)} />
      </g>
    ))}
    <g transform="translate(200,40)"><Fish s={1.1} /></g>
    <text x={236} y={34} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={34}>?</text>
  </svg>
);
const MiniBars: React.FC = () => (
  <svg width={CARD_W - 40} height={200} viewBox="0 0 400 200">
    {[3, 7, 2, 5].map((v, i) => <rect key={i} x={60 + i * 62} y={180 - v * 22} width={44} height={v * 22} rx={6} fill={rgba(C.blue, 0.7)} />)}
    <text x={310} y={70} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28}>sum</text>
    <text x={310} y={110} fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={28}>max</text>
  </svg>
);
const MiniArcs: React.FC = () => {
  const a = [3, 0, 4, 1, 2];
  const x = (k: number) => 60 + k * 70;
  return (
    <svg width={CARD_W - 40} height={200} viewBox="0 0 400 200">
      {a.map((v, i) => <rect key={'a' + i} x={x(i) - 22} y={20} width={44} height={36} rx={6} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={2} />)}
      {a.map((v, i) => <rect key={'b' + i} x={x(i) - 22} y={144} width={44} height={36} rx={6} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={2} />)}
      {a.map((v, i) => <path key={'p' + i} d={`M${x(i)},58 Q${(x(i) + x(v)) / 2},${100 + (i % 2 ? 22 : -22)} ${x(v)},142`} fill="none" stroke={C.gold} strokeWidth={3} />)}
    </svg>
  );
};
export const POSTCARDS = [
  {pic: <MiniHouses />, goal: 'G', kind: 'theory'},
  {pic: <MiniBars />, goal: 'max_sum', kind: 'module'},
  {pic: <MiniArcs />, goal: 'inverting', kind: 'module'},
];
/** One pinned postcard; `swing` 0..1 brings it in on its pin. */
export const Postcard: React.FC<{i: number; swing: number; status: Status; from?: Status; flipAt?: K; kind?: number; children?: React.ReactNode}> = ({i, swing, status, from, flipAt, kind = 0, children}) => {
  const pc = POSTCARDS[i];
  if (swing <= 0) return null;
  const rot = (1 - swing) * (i === 1 ? 14 : -18) + (i - 1) * 1.6;
  return (
    <div style={{position: 'absolute', left: CARD_X[i], top: CARD_Y, width: CARD_W, opacity: Math.min(1, swing * 2), color: C.text}}>
      <div style={{transform: `rotate(${rot}deg)`, transformOrigin: '50% 0'}}>
        <div style={{height: CARD_H, borderRadius: 14, background: 'linear-gradient(180deg,#232c52,#1a2244)', border: `3px solid ${C.line}`, boxShadow: '0 22px 50px rgba(0,0,0,0.5)', padding: 20, boxSizing: 'border-box', position: 'relative', color: C.text}}>
          {pc.pic}
          <div style={{position: 'absolute', right: 16, bottom: 14, opacity: kind, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: pc.kind === 'theory' ? C.violet : C.blue, border: `2px solid ${pc.kind === 'theory' ? C.violet : C.blue}`, borderRadius: 8, padding: '0 10px'}}>{pc.kind}</div>
        </div>
        <div style={{position: 'absolute', left: CARD_W / 2 - 13, top: -13, width: 26, height: 26, borderRadius: '50%', background: C.red, boxShadow: '0 4px 8px rgba(0,0,0,0.5)'}} />
      </div>
      {children}
    </div>
  );
};
export const PostcardChip: React.FC<{i: number; status: Status; from?: Status; at?: K; o?: number}> = ({i, status, from, at, o = 1}) => (
  <div style={{position: 'absolute', left: CARD_X[i], top: CARD_Y + CARD_H + 36, width: CARD_W, display: 'flex', justifyContent: 'center', opacity: o}}>
    <GoalChip name={POSTCARDS[i].goal} status={status} from={from} at={at} size={30} />
  </div>
);

// ---------------------------------------------------------------- fish and houses
export const Fish: React.FC<{s?: number; c?: string}> = ({s = 1, c = C.gold}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={0} rx={26} ry={14} fill={c} />
    <polygon points="22,0 42,-14 42,14" fill={c} />
    <circle cx={-13} cy={-3} r={3.2} fill={C.bg} />
  </g>
);
/** A row of five houses; x0 is the left edge of house 1, each w wide with gap g, ground at y. */
export const houseX = (x0: number, w: number, g: number) => (i: number) => x0 + i * (w + g);
export const House: React.FC<{x: number; y: number; w: number; h: number; fill?: string; stroke?: string; door?: boolean}> = ({x, y, w, h, fill = '#3a4572', stroke = C.slate, door = true}) => (
  <g>
    <polygon points={`${x - 8},${y - h} ${x + w / 2},${y - h - w * 0.42} ${x + w + 8},${y - h}`} fill={stroke} />
    <rect x={x} y={y - h} width={w} height={h} fill={fill} stroke={stroke} strokeWidth={3} />
    {door ? <rect x={x + w / 2 - w * 0.13} y={y - h * 0.42} width={w * 0.26} height={h * 0.42} fill="#151b33" /> : null}
  </g>
);

// ---------------------------------------------------------------- array cells
/** A row of square cells with grey indices above. vals[i] null = empty. */
export const Cells: React.FC<{x: number; y: number; vals: (React.ReactNode | null)[]; size?: number; gap?: number; c?: string; idx?: boolean; label?: React.ReactNode; o?: number;
  cellStyle?: (i: number) => React.CSSProperties | undefined; s?: number}> =
  ({x, y, vals, size = 100, gap = 14, c = C.blue, idx = true, label, o = 1, cellStyle, s}) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, color: C.text}}>
      {label ? <div style={{position: 'absolute', right: '100%', marginRight: 24, top: size / 2 - 24, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{label}</div> : null}
      {vals.map((v, i) => (
        <div key={i} style={{position: 'absolute', left: i * (size + gap), top: 0, width: size, height: size}}>
          {idx ? <div style={{position: 'absolute', left: 0, width: size, top: -38, textAlign: 'center', fontFamily: MONO, fontSize: 26, color: C.dim}}>{i}</div> : null}
          <div style={{width: size, height: size, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${rgba(c, 0.85)}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: MONO, fontSize: s ?? size * 0.46, fontWeight: 700, color: C.text, ...(cellStyle ? cellStyle(i) : {})}}>{v}</div>
        </div>
      ))}
    </div>
  );
export const cellX = (x: number, size = 100, gap = 14) => (i: number) => x + i * (size + gap);

// ---------------------------------------------------------------- cups (S2-1, callback S2-6)
/** A cup of height h (px) holding `fill` px of liquid. */
export const Cup: React.FC<{x: number; base: number; w: number; h: number; fill: number; o?: number; label?: React.ReactNode}> = ({x, base, w, h, fill, o = 1, label}) => (
  <g opacity={o}>
    <rect x={x + 4} y={base - Math.min(fill, h)} width={w - 8} height={Math.max(0, Math.min(fill, h))} fill={rgba(C.teal, 0.75)} />
    <path d={`M${x},${base - h} L${x},${base} L${x + w},${base} L${x + w},${base - h}`} fill="none" stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
    {label ? <text x={x + w / 2} y={base + 40} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>{label}</text> : null}
  </g>
);

/** A green check / red cross glyph in a circle. */
export const Mark: React.FC<{ok: boolean; s?: number; o?: number}> = ({ok, s = 44, o = 1}) => (
  <span style={{display: 'inline-flex', width: s, height: s, borderRadius: '50%', alignItems: 'center', justifyContent: 'center', background: ok ? W.proved : W.invalid, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: s * 0.7, opacity: o}}>{ok ? '✓' : '✗'}</span>
);

export {interpolate, CL};
