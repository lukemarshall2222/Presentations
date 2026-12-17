// The ship-at-sea pieces for Crash and Burn (part 1). The navigation lights are the series' recurring sign
// for a Result (green starboard = Ok, red port = Err); everything else is drawn once, where the outline puts it.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {monoStack} from './palette';

/** The navigation lights: a green starboard light for Ok and a red port light for Err.
    ok / err are how brightly each one is lit, 0 (dark lens) to 1 (fully lit); 0.35 reads as "dim, either could be it". */
export const NavLights: React.FC<{x: number; y: number; s?: number; ok?: number; err?: number; labels?: boolean; gap?: number; o?: number; style?: React.CSSProperties}> =
  ({x, y, s = 1, ok = 0, err = 0, labels = true, gap = 120, o = 1, style}) => {
    const lamp = (col: string, lit: number, label: string, dx: number) => {
      const R = 34 * s;
      return (
        <div style={{position: 'absolute', left: dx, top: 0, width: R * 2 + 24 * s, textAlign: 'center'}}>
          {/* housing */}
          <div style={{position: 'relative', margin: '0 auto', width: R * 2 + 20 * s, height: R * 2 + 30 * s, borderRadius: `${14 * s}px ${14 * s}px ${R}px ${R}px`, background: '#2a2f38', border: `${3 * s}px solid #4a515e`, boxShadow: '0 10px 26px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: -2 * s, right: -2 * s, top: -12 * s, height: 12 * s, borderRadius: `${6 * s}px ${6 * s}px 0 0`, background: '#3a404d'}} />
            <div style={{position: 'absolute', left: 10 * s - 3 * s, top: 18 * s - 3 * s, width: R * 2, height: R * 2, borderRadius: R,
              background: `radial-gradient(circle at 40% 35%, ${rgba('#ffffff', 0.25 + 0.55 * lit)}, ${rgba(col, 0.2 + 0.8 * lit)} 45%, ${rgba(col, 0.08 + 0.5 * lit)} 100%)`,
              boxShadow: lit > 0.02 ? `0 0 ${28 * s * lit}px ${10 * s * lit}px ${rgba(col, 0.55 * lit)}` : undefined, border: `${2 * s}px solid ${rgba(col, 0.35 + 0.5 * lit)}`}} />
          </div>
          {labels ? <div style={{marginTop: 10 * s, fontFamily: monoStack(MONO), fontSize: 30 * s, fontWeight: 700, color: col, opacity: 0.45 + 0.55 * Math.max(lit, 0.3)}}>{label}</div> : null}
        </div>
      );
    };
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: o, ...style}}>
        {lamp(C.green, ok, 'Ok', 0)}
        {lamp(C.red, err, 'Err', gap * s)}
      </div>
    );
  };

/** A ship's bell on its bracket; swing is the bell's angle in degrees. */
export const Bell: React.FC<{x: number; y: number; s?: number; swing?: number; o?: number}> = ({x, y, s = 1, swing = 0, o = 1}) => (
  <svg width={220 * s} height={240 * s} viewBox="0 0 220 240" style={{position: 'absolute', left: x - 110 * s, top: y, opacity: o, overflow: 'visible'}}>
    <path d="M30 18 H190" stroke="#8a7350" strokeWidth={10} strokeLinecap="round" />
    <path d="M110 18 V40" stroke="#8a7350" strokeWidth={8} />
    <g transform={`rotate(${swing} 110 40)`}>
      <path d="M110 40 C 78 44, 70 70, 68 112 C 66 150, 58 168, 44 182 H176 C162 168, 154 150, 152 112 C 150 70, 142 44, 110 40 Z" fill="#c9973f" stroke="#e8c27a" strokeWidth={3} />
      <path d="M84 70 C 80 100, 78 140, 70 170" stroke={rgba('#fff2cc', 0.45)} strokeWidth={6} fill="none" strokeLinecap="round" />
      <rect x={40} y={178} width={140} height={14} rx={7} fill="#b4842f" />
      <line x1={110} y1={150} x2={110} y2={204} stroke="#6b5531" strokeWidth={4} />
      <circle cx={110} cy={210} r={9} fill="#6b5531" />
    </g>
  </svg>
);

/** A ship's hull in side view, with decks stacked inside it. rows: one entry per deck, top first. */
export type DeckRow = {label?: React.ReactNode; sub?: React.ReactNode; tone?: number; color?: string};
export const Hull: React.FC<{x: number; y: number; w: number; rowH: number; rows: DeckRow[]; num?: boolean; ground?: string; s?: number; children?: React.ReactNode}> =
  ({x, y, w, rowH, rows, num = true, ground = '#5a5f68', s = 24, children}) => {
    const H = rows.length * rowH;
    const bow = 90;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w + bow, height: H + 40}}>
        <svg width={w + bow} height={H + 40} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={`M0 0 H${w} L${w + bow} ${-26} L${w + bow - 30} ${H + 10} Q ${w / 2} ${H + 46} 30 ${H + 10} Z`} fill={ground} stroke="#8d939e" strokeWidth={3} />
        </svg>
        {rows.map((r, i) => (
          <div key={i} style={{position: 'absolute', left: 14, top: i * rowH + 4, width: w - 10, height: rowH - 8, borderRadius: 8, background: rgba(r.color ?? '#1d2128', 0.92 * (r.tone ?? 1)), border: `2px solid ${rgba('#a9b0bc', 0.5 * (r.tone ?? 1) + 0.1)}`, display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 14, boxSizing: 'border-box', overflow: 'hidden'}}>
            {num ? <div style={{fontFamily: monoStack(MONO), fontWeight: 700, fontSize: s, color: '#0f1115', background: '#c9ced8', borderRadius: 6, minWidth: s * 1.4, textAlign: 'center', flexShrink: 0}}>{i}</div> : null}
            <div style={{minWidth: 0}}>
              {r.label ? <div style={{fontFamily: monoStack(MONO), fontSize: s, color: C.text, whiteSpace: 'pre', lineHeight: 1.2}}>{r.label}</div> : null}
              {r.sub ? <div style={{fontFamily: monoStack(MONO), fontSize: s * 0.78, color: C.dim, whiteSpace: 'pre', lineHeight: 1.25}}>{r.sub}</div> : null}
            </div>
          </div>
        ))}
        {children}
      </div>
    );
  };

/** A crew member marker: a small figure in a life-jacket. */
export const Crew: React.FC<{x: number; y: number; s?: number; color?: string; o?: number; tool?: boolean}> = ({x, y, s = 1, color = '#ff9b4a', o = 1, tool}) => (
  <svg width={60 * s} height={96 * s} viewBox="0 0 60 96" style={{position: 'absolute', left: x - 30 * s, top: y - 96 * s, opacity: o, overflow: 'visible'}}>
    <circle cx={30} cy={14} r={11} fill="#e8d2b4" />
    <path d="M18 8 Q30 -4 42 8 Z" fill="#2c3e5c" />
    <path d="M14 30 Q30 22 46 30 L44 62 H16 Z" fill={color} />
    <path d="M24 30 V60 M36 30 V60" stroke={rgba('#ffffff', 0.6)} strokeWidth={3} />
    <path d="M18 62 L16 92 M42 62 L44 92" stroke="#2c3e5c" strokeWidth={8} strokeLinecap="round" />
    {tool ? <path d="M46 38 L62 22 M58 18 L66 26" stroke="#c9ced8" strokeWidth={5} strokeLinecap="round" /> : null}
  </svg>
);

/** A porthole; crack 0..1 draws a crack across the glass, mend 0..1 seals it with a brass patch. */
export const Porthole: React.FC<{x: number; y: number; r?: number; crack?: number; mend?: number}> = ({x, y, r = 70, crack = 0, mend = 0}) => (
  <svg width={2 * r + 40} height={2 * r + 40} style={{position: 'absolute', left: x - r - 20, top: y - r - 20, overflow: 'visible'}}>
    <circle cx={r + 20} cy={r + 20} r={r + 14} fill="#8a7350" stroke="#e8c27a" strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map(k => <circle key={k} cx={r + 20 + Math.cos(k * Math.PI / 4) * (r + 7)} cy={r + 20 + Math.sin(k * Math.PI / 4) * (r + 7)} r={4} fill="#5a4a30" />)}
    <circle cx={r + 20} cy={r + 20} r={r} fill="#1e3550" />
    <path d={`M${r + 20 - r * 0.6} ${r + 20 - r * 0.2} L${r + 20 - r * 0.1} ${r + 20 + r * 0.05} L${r + 20 + r * 0.15} ${r + 20 - r * 0.35} L${r + 20 + r * 0.65} ${r + 20 + r * 0.25}`}
      stroke={rgba('#e6f2ff', 0.85 * crack * (1 - mend))} strokeWidth={4} fill="none" strokeLinecap="round" />
    <rect x={r + 20 - r * 0.7} y={r + 20 - r * 0.22} width={r * 1.4 * mend} height={r * 0.36} rx={8} fill={rgba(C.green, 0.75)} />
  </svg>
);

/** The abandon-ship signal: a red flag with a white diagonal, hoisted up a mast by raise 0..1. */
export const AbandonFlag: React.FC<{x: number; y: number; raise?: number; s?: number}> = ({x, y, raise = 1, s = 1}) => {
  const mast = 200 * s, fy = mast - (mast - 20 * s) * raise;
  return (
    <svg width={160 * s} height={mast + 10} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <line x1={8 * s} y1={0} x2={8 * s} y2={mast} stroke="#c9ced8" strokeWidth={6 * s} strokeLinecap="round" />
      <g transform={`translate(${11 * s} ${fy})`}>
        <rect width={120 * s} height={80 * s} fill={C.red} />
        <path d={`M0 ${80 * s} L${120 * s} 0`} stroke="#ffffff" strokeWidth={14 * s} />
      </g>
    </svg>
  );
};

/** A general-alarm siren light; flash 0..1 is the glow. */
export const Siren: React.FC<{x: number; y: number; flash?: number; s?: number}> = ({x, y, flash = 0, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 90 * s, height: 110 * s}}>
    <div style={{position: 'absolute', left: 10 * s, top: 0, width: 70 * s, height: 70 * s, borderRadius: `${35 * s}px ${35 * s}px 6px 6px`, background: `radial-gradient(circle at 50% 40%, ${rgba('#ffd3d3', 0.3 + 0.6 * flash)}, ${rgba(C.red, 0.4 + 0.6 * flash)})`, boxShadow: `0 0 ${40 * s * flash}px ${16 * s * flash}px ${rgba(C.red, 0.5 * flash)}`, border: `${3 * s}px solid ${rgba(C.red, 0.8)}`}} />
    <div style={{position: 'absolute', left: 0, top: 70 * s, width: 90 * s, height: 26 * s, borderRadius: 6 * s, background: '#3a404d', border: `${2 * s}px solid #59606d`}} />
  </div>
);

/** A barometer-style dial whose scale is marked with error kinds; needle 0..1 sweeps across the scale. */
export const Barometer: React.FC<{x: number; y: number; r?: number; marks: string[]; needle: number; lit?: number; o?: number}> = ({x, y, r = 170, marks, needle, lit = -1, o = 1}) => {
  const a0 = -150, a1 = -30; // degrees, measured from the +x axis (upwards is negative y)
  const ang = (t: number) => (a0 + (a1 - a0) * t) * Math.PI / 180;
  const cx = r + 30, cy = r + 30;
  const na = ang(needle);
  return (
    <svg width={2 * r + 60} height={2 * r + 60} style={{position: 'absolute', left: x - cx, top: y - cy, opacity: o, overflow: 'visible'}}>
      <circle cx={cx} cy={cy} r={r + 16} fill="#8a7350" stroke="#e8c27a" strokeWidth={4} />
      <circle cx={cx} cy={cy} r={r} fill="#f1e9d6" />
      <path d={`M${cx + Math.cos(ang(0)) * (r - 26)} ${cy + Math.sin(ang(0)) * (r - 26)} A ${r - 26} ${r - 26} 0 0 1 ${cx + Math.cos(ang(1)) * (r - 26)} ${cy + Math.sin(ang(1)) * (r - 26)}`} stroke="#5a4a30" strokeWidth={3} fill="none" />
      {marks.map((m, k) => {
        const t = marks.length === 1 ? 0.5 : k / (marks.length - 1);
        const a = ang(t);
        const on = k === lit;
        return (
          <g key={k}>
            <line x1={cx + Math.cos(a) * (r - 34)} y1={cy + Math.sin(a) * (r - 34)} x2={cx + Math.cos(a) * (r - 14)} y2={cy + Math.sin(a) * (r - 14)} stroke={on ? C.red : '#5a4a30'} strokeWidth={on ? 6 : 4} />
            <text x={cx + Math.cos(a) * (r - 62)} y={cy + Math.sin(a) * (r - 62) + 8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={on ? 22 : 20} fill={on ? '#b3261e' : '#3b3121'}>{m}</text>
          </g>
        );
      })}
      <text x={cx} y={cy + r * 0.42} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} letterSpacing={3} fill="#6b5531">ERROR KIND</text>
      <line x1={cx} y1={cy} x2={cx + Math.cos(na) * (r - 100)} y2={cy + Math.sin(na) * (r - 100)} stroke="#2a2218" strokeWidth={7} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={14} fill="#2a2218" />
    </svg>
  );
};

/** A message in a bottle: roll 0..1 rolls the note up; cork 0..1 lifts the cork out. */
export const Bottle: React.FC<{x: number; y: number; s?: number; roll?: number; cork?: number; angle?: number}> = ({x, y, s = 1, roll = 1, cork = 0, angle = -12}) => (
  <svg width={300 * s} height={120 * s} viewBox="0 0 300 120" style={{position: 'absolute', left: x, top: y, overflow: 'visible', transform: `rotate(${angle}deg)`}}>
    <path d="M20 30 Q20 14 40 14 H190 Q214 14 226 34 L246 44 H264 V76 H246 L226 86 Q214 106 190 106 H40 Q20 106 20 90 Z" fill={rgba('#7fd1a8', 0.28)} stroke={rgba('#bff0d6', 0.8)} strokeWidth={4} />
    <rect x={44} y={40} width={150 * roll + 4} height={40} rx={20} fill="#f1e7cf" stroke="#c4b48a" strokeWidth={2} opacity={roll} />
    <rect x={264 + 30 * cork} y={46 - 10 * cork} width={26} height={28} rx={5} fill="#a07a48" transform={`rotate(${cork * 35} ${277 + 30 * cork} ${60 - 10 * cork})`} />
  </svg>
);
