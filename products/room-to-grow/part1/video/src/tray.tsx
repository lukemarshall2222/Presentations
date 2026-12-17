// The seed tray: the recurring element of Room to Grow (both parts). A buffer drawn as a greenhouse seed
// tray of numbered cells. Part 1: a vector's buffer (filled cells = len, the whole tray = cap).
// Part 2: a String's bytes, one byte per cell. Also the greenhouse props: Seedling and WateringCan.
// Pure component: the scene decides what is shown when; the tray only draws.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {monoStack} from './palette';

export const TRAY = {
  body: '#26332c',      // the tray's moulded plastic, a dark greenhouse green
  rim: '#3d5446',
  cup: '#121815',       // an empty cell's recess
  cupHi: '#1c2520',
  soil: '#3b2d22',      // a filled cell's soil line
};

export type TrayGeom = {
  x: number; y: number; cap: number; cw: number; ch: number; gap: number; pad: number;
  W: number; H: number;
  cellX: (i: number) => number;   // left edge of cell i
  cellCx: (i: number) => number;  // centre x of cell i
  cellTop: number; cellBot: number; cy: number;
  edgeX: (k: number) => number;   // x of the boundary before cell k (k = cap is the far end)
};
export const trayGeom = (x: number, y: number, cap: number, cw = 110, ch = 110, gap = 12, pad = 16): TrayGeom => {
  const W = 2 * pad + cap * cw + Math.max(0, cap - 1) * gap;
  const H = 2 * pad + ch;
  const cellX = (i: number) => x + pad + i * (cw + gap);
  return {
    x, y, cap, cw, ch, gap, pad, W, H, cellX,
    cellCx: (i: number) => cellX(i) + cw / 2,
    cellTop: y + pad, cellBot: y + pad + ch, cy: y + pad + ch / 2,
    edgeX: (k: number) => k <= 0 ? x + pad - gap / 2 : k >= cap ? x + W - pad + gap / 2 : cellX(k) - gap / 2,
  };
};

export type TrayProps = {
  g: TrayGeom;
  vals?: (React.ReactNode | null | undefined)[];  // what each cell holds (null = empty)
  valO?: number[];                                 // per-cell value opacity
  valDy?: number[];                                // per-cell value vertical offset (a drop-in)
  valColor?: string; s?: number;                   // value colour and font size
  lit?: {i: number; c?: string; p?: number}[];     // cells lit (a soft glow inside the cup)
  ticks?: number;                                  // opacity of the index ticks under the cells (0..1)
  tickFlash?: {i: number; p: number};              // one tick flashed
  label?: React.ReactNode; labelO?: number;        // the type label, top left above the tray
  meta?: React.ReactNode; metaO?: number;          // the len / cap label, top right above the tray
  lenTick?: number; lenO?: number;                 // the len marker under the boundary after cell lenTick-1 (fractional moves)
  cellsO?: number[];                               // per-cell opacity of the cups themselves (clearing)
  o?: number;                                      // the whole tray's opacity
  style?: React.CSSProperties;
  children?: React.ReactNode;
};
/** A seed tray of g.cap cells. Values sit in their cups on a soil line; ticks number the cells from 0. */
export const Tray: React.FC<TrayProps> = ({g, vals = [], valO = [], valDy = [], valColor = C.gold, s = 44, lit = [], ticks = 0, tickFlash, label, labelO = 1, meta, metaO = 1, lenTick, lenO = 1, cellsO = [], o = 1, style, children}) => {
  const rel = (x: number) => x - g.x;
  return (
    <div style={{position: 'absolute', left: g.x, top: g.y, width: g.W, height: g.H, opacity: o, ...style}}>
      {/* the moulded body */}
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `linear-gradient(180deg, ${TRAY.rim}, ${TRAY.body} 22%, ${TRAY.body})`, border: `2.5px solid ${rgba(C.green, 0.38)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}} />
      {Array.from({length: g.cap}, (_, i) => {
        const v = vals[i];
        const filled = v !== null && v !== undefined;
        const L = lit.find(l => l.i === i);
        const lp = L ? (L.p ?? 1) : 0;
        const lc = L?.c ?? C.gold;
        return (
          <div key={i} style={{position: 'absolute', left: rel(g.cellX(i)), top: g.pad, width: g.cw, height: g.ch, opacity: cellsO[i] ?? 1}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: `linear-gradient(180deg, ${TRAY.cup}, ${TRAY.cupHi})`, boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.6)', border: `2px solid ${lp > 0 ? rgba(lc, 0.9 * lp) : 'rgba(0,0,0,0.35)'}`}} />
            {lp > 0 ? <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: rgba(lc, 0.22 * lp)}} /> : null}
            {filled && (valO[i] ?? 1) > 0.02 ? <>
              <div style={{position: 'absolute', left: 10, right: 10, bottom: 10, height: 12, borderRadius: 6, background: TRAY.soil, opacity: valO[i] ?? 1}} />
              <div style={{position: 'absolute', left: 0, right: 0, top: (g.ch - s * 1.2) / 2 - 6 + (valDy[i] ?? 0), height: s * 1.2, lineHeight: `${s * 1.2}px`, textAlign: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: s, color: valColor, whiteSpace: 'pre', opacity: valO[i] ?? 1}}>{v}</div>
            </> : null}
          </div>
        );
      })}
      {ticks > 0 ? Array.from({length: g.cap}, (_, i) => {
        const fl = tickFlash && tickFlash.i === i ? tickFlash.p : 0;
        return (
          <div key={'t' + i} style={{position: 'absolute', left: rel(g.cellX(i)), top: g.H + 8, width: g.cw, textAlign: 'center', opacity: ticks}}>
            <div style={{width: 3, height: 14, margin: '0 auto', background: fl > 0 ? C.gold : C.dim}} />
            <div style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: fl > 0 ? C.gold : C.dim, transform: `scale(${1 + 0.35 * fl})`}}>{i}</div>
          </div>
        );
      }) : null}
      {label ? <div style={{position: 'absolute', left: 4, top: -50, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.teal, whiteSpace: 'pre', opacity: labelO}}>{label}</div> : null}
      {meta ? <div style={{position: 'absolute', right: 4, top: -46, fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 600, color: C.dim, whiteSpace: 'pre', opacity: metaO}}>{meta}</div> : null}
      {lenTick !== undefined ? (
        <div style={{position: 'absolute', left: rel(g.edgeX(lenTick)) - 40, top: g.H + 4, width: 80, textAlign: 'center', opacity: lenO}}>
          <svg width={80} height={22}><polygon points="40,2 28,20 52,20" fill={C.green} /></svg>
          <div style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: C.green, whiteSpace: 'nowrap', marginLeft: -20, marginRight: -20}}>len {Math.round(lenTick)}</div>
        </div>
      ) : null}
      {children}
    </div>
  );
};

/** A seedling (illustration): a stem and two leaves rising from (x, y) by p in 0..1. */
export const Seedling: React.FC<{x: number; y: number; p: number; size?: number; sway?: number}> = ({x, y, p, size = 90, sway = 0}) => {
  if (p <= 0) return null;
  const h = size * p;
  const leaf = Math.max(0, (p - 0.45) / 0.55);
  return (
    <svg style={{position: 'absolute', left: x - size, top: y - size * 1.2, overflow: 'visible'}} width={size * 2} height={size * 1.2}>
      <g transform={`translate(${size}, ${size * 1.2}) rotate(${sway})`}>
        <path d={`M0,0 C ${-4},${-h * 0.4} ${4},${-h * 0.7} 0,${-h}`} stroke="#6fcf7f" strokeWidth={size * 0.07} fill="none" strokeLinecap="round" />
        <g transform={`translate(0, ${-h}) scale(${leaf})`}>
          <path d={`M0,0 C ${-size * 0.18},${-size * 0.26} ${-size * 0.46},${-size * 0.22} ${-size * 0.5},${-size * 0.04} C ${-size * 0.34},${size * 0.06} ${-size * 0.12},${size * 0.04} 0,0 Z`} fill="#5fd99a" />
          <path d={`M0,0 C ${size * 0.18},${-size * 0.3} ${size * 0.46},${-size * 0.28} ${size * 0.52},${-size * 0.08} C ${size * 0.34},${size * 0.04} ${size * 0.12},${size * 0.04} 0,0 Z`} fill="#4cc488" />
        </g>
      </g>
    </svg>
  );
};

/** A watering can (illustration), tipped by tilt degrees, with drops while it pours. */
export const WateringCan: React.FC<{x: number; y: number; tilt?: number; o?: number; pour?: number; size?: number}> = ({x, y, tilt = 0, o = 1, pour = 0, size = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}} width={260 * size} height={180 * size}>
    <g transform={`scale(${size}) rotate(${tilt}, 130, 110)`}>
      <path d="M70,60 h110 a10,10 0 0 1 10,10 v80 a14,14 0 0 1 -14,14 h-102 a14,14 0 0 1 -14,-14 v-80 a10,10 0 0 1 10,-10 Z" fill="#5a7d8c" stroke="#8fb3c2" strokeWidth={3} />
      <path d="M180,80 C 215,70 220,40 196,30" stroke="#8fb3c2" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M62,120 L 0,60" stroke="#8fb3c2" strokeWidth={12} strokeLinecap="round" />
      <rect x={-14} y={46} width={26} height={22} rx={5} fill="#8fb3c2" transform="rotate(-45 0 58)" />
      <path d="M88,60 C 96,20 154,20 162,60" stroke="#8fb3c2" strokeWidth={8} fill="none" />
    </g>
    {pour > 0 ? [0, 1, 2, 3, 4, 5].map(k => (
      <circle key={k} cx={(-6 + (k % 3) * 9) * size} cy={(70 + ((pour * 160 + k * 27) % 120)) * size} r={4 * size} fill="#7cc3e6" opacity={0.8 * Math.min(1, pour * 3)} />
    )) : null}
  </svg>
);

/** A small mono label in a given colour, for tray annotations. */
export const TrayNote: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', opacity: o}}>{children}</div>
);
