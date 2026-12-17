// Part 2 (Modulo 3329) pieces. The goal view, code panel and palette are the Aeneas series' shared files.
//   QC        fixed colours: q gold, R teal, 169 violet
//   Canal     the recurring element: four basins at falling levels, lock gates, a boat (2·S3-1..3, 2·S8-1, 2·S10-1)
//   Register  a 32-cell bit register (2·S4-1, 2·S4-2)
//   Pallets   169 pallets of 65,536 boxes, the last one box short (2·S4-1)
//   Cassette  the named helper (2·S5-1, 2·S5-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {P, monoStack} from './palette';
import {paintLean} from './lean';

export type K = string | number;
export const QC = {q: C.gold, R: C.teal, r169: C.violet, result: C.amber, pure: '#7fb8ff'};
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const fmt = (n: number) => n.toLocaleString('en-US');

// ---------------------------------------------------------------- the canal
export const CANAL_NAMES = ['the standard', 'Lean spec', 'auxiliary spec', 'generated code'];
export type CanalProps = {
  x: number; y: number; w: number; h: number;      // bounding box
  reveal?: number[];                                // 0..1 per basin (drawing in)
  water?: number[];                                 // water top as a fraction of basin depth (0 = brim, 1 = floor) per basin
  gates?: number[];                                 // 0..1 open per gate g (between basin g and g + 1)
  gateLabels?: (React.ReactNode | null)[];
  waterColor?: (i: number) => string;
  boat?: {x: number; y: number; o?: number; ghost?: boolean} | null;  // in local coordinates (0..w, 0..h)
  ghost?: {x: number; y: number; o: number} | null;
  labels?: boolean; s?: number;
  content?: (i: number, box: {x: number; y: number; w: number; h: number}) => React.ReactNode;
  spill?: number;                                   // 0..1, the fail spillway on the bottom basin
};
/** Basin geometry in local coordinates: basin i steps down by `drop` each to the right. */
export const canalGeom = (w: number, h: number) => {
  const n = 4, gap = 18, bw = (w - gap * (n - 1)) / n, drop = h * 0.13, depth = h * 0.5;
  return Array.from({length: n}, (_, i) => {
    const x = i * (bw + gap), top = i * drop, floor = top + depth;
    return {x, w: bw, top, floor, depth};
  });
};
export const Canal: React.FC<CanalProps> = ({x, y, w, h, reveal = [1, 1, 1, 1], water = [0.2, 0.2, 0.2, 0.2], gates = [0, 0, 0], gateLabels = [], waterColor, boat, ghost, labels = true, s = 26, content, spill = 0}) => {
  const G = canalGeom(w, h);
  const wc = waterColor ?? (() => rgba(C.blue, 0.42));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {G.map((b, i) => {
          const r = reveal[i] ?? 1; if (r <= 0) return null;
          const wy = b.top + b.depth * (water[i] ?? 0.2);
          return (
            <g key={i} opacity={r}>
              <rect x={b.x} y={wy} width={b.w} height={b.floor - wy} fill={wc(i)} />
              <path d={`M${b.x},${b.top - 10} L${b.x},${b.floor} L${b.x + b.w},${b.floor} L${b.x + b.w},${b.top - 10}`} fill="none" stroke={C.slate} strokeWidth={5} strokeLinejoin="round" />
              {/* water surface line */}
              <line x1={b.x + 3} y1={wy} x2={b.x + b.w - 3} y2={wy} stroke={rgba('#cfe3ff', 0.65)} strokeWidth={2.5} />
            </g>
          );
        })}
        {/* lock gates: two leaves on the shared wall, opening outward */}
        {G.slice(0, 3).map((b, g) => {
          const nx = G[g + 1].x, gx = (b.x + b.w + nx) / 2, top = G[g + 1].top - 14, bot = b.floor;
          const o = gates[g] ?? 0; const r = Math.min(reveal[g] ?? 1, reveal[g + 1] ?? 1); if (r <= 0) return null;
          return (
            <g key={'g' + g} opacity={r}>
              <rect x={gx - 7} y={top + (bot - top) * o * 0.92} width={14} height={(bot - top) * (1 - o * 0.92)} rx={4} fill={o > 0.02 ? C.teal : C.slate} />
              <line x1={gx - 18} y1={top - 6} x2={gx + 18} y2={top - 6} stroke={C.slate} strokeWidth={4} />
            </g>
          );
        })}
        {spill > 0 ? (() => { const b = G[3]; const sx = b.x + b.w; const sy = b.top + b.depth * 0.45; return (
          <g opacity={spill}>
            <path d={`M${sx},${sy} l46,0 l0,${b.depth * 0.55 + 40}`} fill="none" stroke={C.red} strokeWidth={6} strokeLinejoin="round" />
            <text x={sx + 56} y={sy + b.depth * 0.45 + 40} fill={C.red} fontFamily={MONO} fontSize={s} fontWeight={700}>fail</text>
          </g>); })() : null}
      </svg>
      {labels ? G.map((b, i) => (reveal[i] ?? 1) > 0 ? (
        <div key={'l' + i} style={{position: 'absolute', left: b.x, top: b.floor + 12, width: b.w, textAlign: 'center', fontFamily: FONT, fontSize: s, fontWeight: 800, color: C.text, opacity: reveal[i] ?? 1}}>{CANAL_NAMES[i]}</div>
      ) : null) : null}
      {gateLabels.map((gl, g) => gl ? (() => { const b = G[g]; const nx = G[g + 1].x; const gx = (b.x + b.w + nx) / 2; return (
        <div key={'gl' + g} style={{position: 'absolute', left: gx - 150, top: G[g + 1].top - 70, width: 300, textAlign: 'center'}}>{gl}</div>); })() : null)}
      {content ? G.map((b, i) => <React.Fragment key={'c' + i}>{content(i, {x: b.x, y: b.top, w: b.w, h: b.depth})}</React.Fragment>) : null}
      {ghost && ghost.o > 0 ? <Boat x={ghost.x} y={ghost.y} o={ghost.o} ghost /> : null}
      {boat ? <Boat x={boat.x} y={boat.y} o={boat.o ?? 1} /> : null}
    </div>
  );
};
/** The proof as a small boat; (x, y) is its waterline centre. */
export const Boat: React.FC<{x: number; y: number; o?: number; ghost?: boolean}> = ({x, y, o = 1, ghost}) => (
  <svg width={120} height={70} style={{position: 'absolute', left: x - 60, top: y - 52, overflow: 'visible', opacity: o}}>
    <path d="M10,44 L110,44 L94,64 L26,64 Z" fill={ghost ? 'none' : C.gold} stroke={ghost ? rgba(C.gold, 0.8) : '#7a5a10'} strokeWidth={3} strokeDasharray={ghost ? '6 5' : undefined} />
    <line x1={60} y1={44} x2={60} y2={6} stroke={ghost ? rgba(C.gold, 0.8) : C.text} strokeWidth={3} strokeDasharray={ghost ? '5 4' : undefined} />
    <path d="M62,8 L92,36 L62,36 Z" fill={ghost ? 'none' : rgba(C.text, 0.9)} stroke={ghost ? rgba(C.gold, 0.8) : 'none'} strokeWidth={2} />
    {!ghost ? <text x={60} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={13} fill="#3a2a05">proof</text> : null}
  </svg>
);
/** Waterline y (local) of basin i at water fraction f. */
export const waterY = (w: number, h: number, i: number, f: number) => { const b = canalGeom(w, h)[i]; return b.top + b.depth * f; };
export const basinCx = (w: number, h: number, i: number) => { const b = canalGeom(w, h)[i]; return b.x + b.w / 2; };

// ---------------------------------------------------------------- the bit register
/** 32 cells, bit 31 on the left. lit(i) brightens cell i (i = bit index), dim(i) dims it. */
export const Register: React.FC<{x: number; y: number; value: number; cw?: number; label?: React.ReactNode; lit?: (bit: number) => number; dim?: (bit: number) => number; zero?: (bit: number) => number; divider?: number; o?: number; s?: number}> =
  ({x, y, value, cw = 46, label, lit, dim, zero, divider = 0, o = 1, s = 26}) => {
    const bits = Array.from({length: 32}, (_, k) => 31 - k);
    const v = BigInt(value) & 0xffffffffn;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
        {label ? <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.dim, marginBottom: 8}}>{label}</div> : null}
        <div style={{position: 'relative', display: 'flex', gap: 3}}>
          {bits.map(b => {
            const bit = Number((v >> BigInt(b)) & 1n);
            const z = zero ? zero(b) : 0;
            const shown = z > 0.5 ? 0 : bit;
            const l = lit ? lit(b) : 0, d = dim ? dim(b) : 0;
            return (
              <div key={b} style={{width: cw, height: cw * 1.25, boxSizing: 'border-box', borderRadius: 6, marginLeft: b === 15 ? 10 : 0,
                border: `2px solid ${rgba(b < 16 ? QC.R : C.slate, 0.35 + 0.5 * l)}`, background: rgba(z > 0 ? C.green : shown ? (b < 16 ? QC.R : C.blue) : C.panel2, z > 0 ? 0.25 * z : shown ? 0.28 + 0.3 * l : 0.6),
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: cw * 0.6, fontWeight: 700, color: C.text, opacity: 1 - 0.7 * d}}>{shown}</div>
            );
          })}
          {divider > 0 ? <div style={{position: 'absolute', left: 16 * (cw + 3) + 1, top: -14, width: 6, height: cw * 1.25 + 28, borderRadius: 3, background: QC.R, boxShadow: `0 0 ${18 * divider}px ${rgba(QC.R, 0.9 * divider)}`, opacity: divider}} /> : null}
        </div>
        <div style={{position: 'relative', height: 26, fontFamily: MONO, fontSize: 18, color: C.dim}}>
          <span style={{position: 'absolute', left: 0, top: 4}}>bit 31</span>
          <span style={{position: 'absolute', left: 16 * (cw + 3) - 70, top: 4}}>16 | 15</span>
          <span style={{position: 'absolute', left: 32 * (cw + 3) - 40, top: 4}}>bit 0</span>
        </div>
      </div>
    );
  };

// ---------------------------------------------------------------- pallets
export const Pallets: React.FC<{x: number; y: number; n?: number; cols?: number; size?: number; reveal?: number; short?: number; lift?: number}> = ({x, y, n = 169, cols = 13, size = 26, reveal = 1, short = 0, lift = 0}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    {Array.from({length: n}, (_, k) => {
      const r = clamp01(reveal * n - k); if (r <= 0) return null;
      const last = k === n - 1;
      return (
        <div key={k} style={{position: 'absolute', left: (k % cols) * (size + 5), top: Math.floor(k / cols) * (size + 5), width: size, height: size, borderRadius: 3, opacity: r,
          background: rgba(QC.r169, 0.45 + 0.35 * lift), border: `1.5px solid ${rgba(QC.r169, 0.9)}`, boxSizing: 'border-box'}}>
          {last && short > 0 ? <div style={{position: 'absolute', right: -2, top: -2, width: size * 0.38, height: size * 0.38, background: C.bg, border: `2px solid ${rgba(C.red, short)}`, boxSizing: 'border-box'}} /> : null}
        </div>
      );
    })}
  </div>
);

// ---------------------------------------------------------------- the cassette (a named helper)
export const Cassette: React.FC<{x: number; y: number; w: number; h: number; title: string; spine?: React.ReactNode; stamp?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, title, spine, stamp = 0, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: 'linear-gradient(180deg, #2a2f48, #1a1f36)', border: `3px solid ${rgba(C.gold, 0.8)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
    <div style={{position: 'absolute', left: 16, top: 10, right: 16, fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 800, color: C.gold, whiteSpace: 'nowrap'}}>{title}</div>
    {spine ? <div style={{position: 'absolute', left: 16, right: 16, bottom: 10, fontFamily: monoStack(MONO), fontSize: 22, whiteSpace: 'nowrap', color: C.text}}>{spine}</div> : null}
    {children}
    {stamp > 0 ? <div style={{position: 'absolute', right: 18, top: -22, transform: `rotate(-8deg) scale(${1.4 - 0.4 * stamp})`, opacity: stamp, fontFamily: FONT, fontWeight: 900, fontSize: 26, color: C.green, border: `3px solid ${C.green}`, borderRadius: 8, padding: '2px 12px', background: rgba(C.bg, 0.85)}}>local</div> : null}
  </div>
);

/** Painted Lean inline. */
export const LN: React.FC<{t: string; c?: string; s?: number}> = ({t, c, s}) => <span style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre'}}>{paintLean(t, c)}</span>;
export {interpolate, CL, useS};
