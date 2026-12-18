// R2 the controller, and the plain electrical parts (meters, chips, the FET, coils, wires). Circuits stay plain.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {clamp01, mix} from './rail';

/** R2: a black box with one big knob and a % readout, bottom right. duty -100..100 is what the software is sending now.
    rev: show the direction switch (S3.3); flowIn: a teal stream entering the knob (S4.6). */
export const Controller: React.FC<{duty: number; x?: number; y?: number; s?: number; rev?: boolean; glow?: number; label?: string; dim?: number; children?: React.ReactNode}> =
  ({duty, x = 1560, y = 836, s = 1, rev = false, glow = 0, label = 'duty', dim = 0}) => {
    const d = Math.max(-100, Math.min(100, duty));
    const a = -135 + 270 * (Math.abs(d) / 100);
    const shown = Math.round(Math.abs(d)) === 0 ? '0' : `${d < 0 && !rev ? '−' : ''}${Math.round(Math.abs(d))}`;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: 300, height: 180, transform: `scale(${s})`, transformOrigin: '100% 100%', opacity: 1 - 0.6 * dim}}>
        <svg width={300} height={180} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <rect x={2} y={8} width={296} height={170} rx={16} fill="#000" opacity={0.45} />
          <rect x={0} y={0} width={296} height={170} rx={16} fill="#17191b" stroke="#3a3f44" strokeWidth={3} />
          <rect x={0} y={0} width={296} height={10} rx={5} fill="#2a2e32" />
          {/* scale arc 0..100 */}
          {Array.from({length: 11}, (_, i) => { const t = (-135 + 27 * i - 90) * Math.PI / 180; return <line key={i} x1={86 + Math.cos(t) * 62} y1={92 + Math.sin(t) * 62} x2={86 + Math.cos(t) * (i % 5 ? 68 : 72)} y2={92 + Math.sin(t) * (i % 5 ? 68 : 72)} stroke={C.dim} strokeWidth={i % 5 ? 2 : 3} />; })}
          {glow > 0 ? <circle cx={86} cy={92} r={58} fill={C.out} opacity={0.25 * glow} /> : null}
          <circle cx={86} cy={92} r={50} fill="#0b0c0d" />
          <circle cx={86} cy={92} r={44} fill="url(#knobg)" stroke="#555b61" strokeWidth={2} />
          <defs><radialGradient id="knobg" cx="40%" cy="35%"><stop offset="0" stopColor="#5a6066" /><stop offset="1" stopColor="#1f2225" /></radialGradient></defs>
          {Array.from({length: 18}, (_, i) => <line key={i} x1={86 + Math.cos(i * Math.PI / 9) * 40} y1={92 + Math.sin(i * Math.PI / 9) * 40} x2={86 + Math.cos(i * Math.PI / 9) * 44} y2={92 + Math.sin(i * Math.PI / 9) * 44} stroke="#111" strokeWidth={2} />)}
          <g transform={`rotate(${a}, 86, 92)`}><rect x={83} y={52} width={6} height={30} rx={3} fill={C.mark} /></g>
          {/* readout */}
          <rect x={160} y={34} width={120} height={64} rx={8} fill="#060707" stroke="#30353a" strokeWidth={2} />
          <text x={270} y={80} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={shown.length > 3 ? 31 : 38} fill={mix('#3a2a12', '#ffb347', 1 - dim)}>{shown}%</text>
          <text x={220} y={126} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim} letterSpacing={2}>{label.toUpperCase()}</text>
          {rev ? <g>
            <rect x={174} y={140} width={92} height={22} rx={11} fill="#0b0c0d" stroke="#3a3f44" strokeWidth={2} />
            <circle cx={d < 0 ? 186 : 254} cy={151} r={9} fill={d < 0 ? C.neg : C.pos} />
            <text x={152} y={158} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={20} fill={d < 0 ? C.text : C.dim}>REV</text>
            <text x={274} y={158} textAnchor="start" fontFamily={FONT} fontWeight={800} fontSize={20} fill={d >= 0 ? C.text : C.dim}>FWD</text>
          </g> : null}
        </svg>
      </div>
    );
  };

/** A round meter with a needle (voltmeter, ammeter, the D needle). v in [lo, hi]; labels=false for a dial too small to number. */
export const Dial: React.FC<{x: number; y: number; r?: number; v: number; lo?: number; hi?: number; ticks?: number[]; unit: string; read?: string; color?: string; title?: string; zero?: boolean; labels?: boolean}> =
  ({x, y, r = 90, v, lo = 0, hi = 1, ticks = [], unit, read, color = C.mark, title, labels = true}) => {
    const t = clamp01((v - lo) / (hi - lo));
    const ang = (-120 + 240 * t - 90) * Math.PI / 180;
    const ta = (u: number) => (-120 + 240 * clamp01((u - lo) / (hi - lo)) - 90) * Math.PI / 180;
    return (
      <g transform={`translate(${x},${y})`}>
        <circle r={r + 10} fill="#000" opacity={0.4} cy={6} />
        <circle r={r + 8} fill="#2b2f33" stroke="#4a5056" strokeWidth={3} />
        <circle r={r} fill="#efe9da" />
        <path d={`M ${Math.cos(ta(lo)) * (r - 14)} ${Math.sin(ta(lo)) * (r - 14)} A ${r - 14} ${r - 14} 0 1 1 ${Math.cos(ta(hi)) * (r - 14)} ${Math.sin(ta(hi)) * (r - 14)}`} fill="none" stroke="#2a2a2e" strokeWidth={2} />
        {ticks.map(u => <g key={u}>
          <line x1={Math.cos(ta(u)) * (r - 14)} y1={Math.sin(ta(u)) * (r - 14)} x2={Math.cos(ta(u)) * (r - 26)} y2={Math.sin(ta(u)) * (r - 26)} stroke="#2a2a2e" strokeWidth={2.5} />
          {labels ? <text x={Math.cos(ta(u)) * (r - 44)} y={Math.sin(ta(u)) * (r - 44) + 7} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill="#2a2a2e">{u}</text> : null}
        </g>)}
        <text x={0} y={r * 0.42} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#2a2a2e">{unit}</text>
        <line x1={0} y1={0} x2={Math.cos(ang) * (r - 12)} y2={Math.sin(ang) * (r - 12)} stroke={color === C.mark ? '#c4302b' : color} strokeWidth={4} strokeLinecap="round" />
        <circle r={8} fill="#2a2a2e" />
        {read ? <g><rect x={-62} y={r + 18} width={124} height={42} rx={8} fill="rgba(12,14,17,0.9)" stroke={rgba(C.mark, 0.4)} /><text x={0} y={r + 49} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.mark}>{read}</text></g> : null}
        {title ? <text x={0} y={-r - 22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>{title}</text> : null}
      </g>
    );
  };

/** A chip in a package: body, pins along two sides, a label. heat 0..1 warms it to dull orange; burnt turns it black. */
export const Chip: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; pins?: number; heat?: number; burnt?: number; size?: number; sub?: string}> =
  ({x, y, w = 200, h = 130, label = '', pins = 6, heat = 0, burnt = 0, size = 26, sub}) => {
    const body = burnt > 0 ? mix(mix('#2b2e31', '#c8631f', heat), '#0a0a0a', burnt) : mix('#2b2e31', '#b8581c', heat);
    return (
      <g transform={`translate(${x},${y})`}>
        {Array.from({length: pins}, (_, i) => <g key={i}><rect x={10 + i * ((w - 30) / (pins - 1))} y={-12} width={10} height={14} fill="#b9c0c6" /><rect x={10 + i * ((w - 30) / (pins - 1))} y={h - 2} width={10} height={14} fill="#b9c0c6" /></g>)}
        <rect x={0} y={0} width={w} height={h} rx={8} fill={body} stroke="#4a5056" strokeWidth={2} />
        {heat > 0 && burnt < 0.5 ? <rect x={0} y={0} width={w} height={h} rx={8} fill="#ff7a2a" opacity={0.22 * heat} /> : null}
        <circle cx={18} cy={18} r={5} fill="#15171a" />
        <text x={w / 2} y={h / 2 + (sub ? 0 : size * 0.35)} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={burnt > 0.5 ? '#555' : C.text}>{label}</text>
        {sub ? <text x={w / 2} y={h / 2 + size} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={20} fill={C.dim}>{sub}</text> : null}
      </g>
    );
  };

/** A small electromagnet coil (copper windings on a former), drawn horizontally. on 0..1 glows it. */
export const Coil: React.FC<{x: number; y: number; w?: number; h?: number; on?: number; turns?: number; vertical?: boolean}> = ({x, y, w = 120, h = 60, on = 0, turns = 9, vertical}) => (
  <g transform={`translate(${x},${y}) ${vertical ? 'rotate(90)' : ''}`}>
    {on > 0 ? <rect x={-10} y={-10} width={w + 20} height={h + 20} rx={18} fill={C.pos} opacity={0.25 * on} /> : null}
    <rect x={0} y={0} width={w} height={h} rx={6} fill="#4a3424" />
    {Array.from({length: turns}, (_, i) => <rect key={i} x={6 + i * ((w - 12) / turns)} y={2} width={(w - 12) / turns - 2} height={h - 4} rx={3} fill={mix(C.copper, '#ffb070', on)} />)}
    <rect x={-6} y={-4} width={8} height={h + 8} rx={2} fill="#2b2e31" /><rect x={w - 2} y={-4} width={8} height={h + 8} rx={2} fill="#2b2e31" />
  </g>
);

/** A switch drawn as a hinged blade between two contacts (a, b), closed 0..1. */
export const Switch: React.FC<{a: [number, number]; b: [number, number]; closed: number; color?: string; w?: number}> = ({a, b, closed, color = C.steel, w = 6}) => {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const open = (1 - clamp01(closed)) * 32;
  return (
    <g>
      <circle cx={a[0]} cy={a[1]} r={8} fill="#2a2e32" stroke={color} strokeWidth={3} />
      <circle cx={b[0]} cy={b[1]} r={8} fill="#2a2e32" stroke={color} strokeWidth={3} />
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang * 180 / Math.PI - open})`}><line x1={0} y1={0} x2={L - 4} y2={0} stroke={color} strokeWidth={w} strokeLinecap="round" /></g>
    </g>
  );
};
