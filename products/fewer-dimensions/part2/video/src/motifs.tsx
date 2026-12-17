// The recurring pieces of Hidden Causes, Faithful Maps: maths typesetting, the three matrix shapes, the marionette
// rig, the twelve-city map, the toy theatre and its placards, and the data every scene shows (src/data.json,
// written by tools/mkdata.py from the old deck's DATA plus the Iris MDS/PCA check).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import data from './data.json';

export const DATA = data as any;
type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const txt = (s: number, w: number, c: string, mono?: boolean): React.CSSProperties =>
  ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.2, whiteSpace: 'nowrap'});

// ---------------------------------------------------------------- maths
/** Tiny maths setter: a_{rs}, x^{T}, √{λ} (overlined radicand). Single characters need no braces. */
export const mx = (src: string, key = 'm'): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0, buf = '', n = 0;
  const flush = () => { if (buf) { out.push(<span key={key + n++}>{buf}</span>); buf = ''; } };
  const grab = () => {
    if (src[i] === '{') {
      let dep = 1, j = i + 1;
      while (j < src.length && dep) { if (src[j] === '{') dep++; if (src[j] === '}') dep--; j++; }
      const g = src.slice(i + 1, j - 1); i = j; return g;
    }
    const g = src[i]; i++; return g;
  };
  while (i < src.length) {
    const ch = src[i];
    if (ch === '_' || ch === '^') {
      flush(); i++;
      const g = grab();
      out.push(<span key={key + n++} style={{fontSize: '0.66em', position: 'relative', top: ch === '_' ? '0.34em' : '-0.52em', marginLeft: '0.02em', lineHeight: 0}}>{mx(g, key + n + 's')}</span>);
    } else if (ch === '‖' || ch === '|') {
      // norm and absolute-value bars as real rules at full cap height (the fallback glyph is thin and short)
      flush(); i++;
      const two = ch === '‖';
      out.push(<span key={key + n++} style={{display: 'inline-block', boxSizing: 'border-box', width: two ? '0.34em' : '0.12em', height: '0.92em', verticalAlign: '-0.12em', margin: '0 0.08em',
        borderLeft: '0.075em solid currentColor', borderRight: two ? '0.075em solid currentColor' : undefined}} />);
    } else if (ch === '√') {
      flush(); i++;
      const g = grab();
      out.push(<span key={key + n++} style={{whiteSpace: 'nowrap'}}><span style={{fontFamily: FONT}}>√</span><span style={{borderTop: '0.07em solid currentColor', paddingTop: '0.04em', marginLeft: '0.02em'}}>{mx(g, key + n + 'r')}</span></span>);
    } else { buf += ch; i++; }
  }
  flush();
  return out;
};
/** A formula line (mono). */
export const Eq: React.FC<{s?: number; c?: string; w?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 36, c = C.text, w = 600, style, children}) => (
  <div style={{...txt(s, w, c, true), whiteSpace: 'pre', display: 'inline-flex', alignItems: 'center', ...style}}>{children}</div>
);
export const Frac: React.FC<{n: React.ReactNode; d: React.ReactNode; c?: string}> = ({n, d, c}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.15em', color: c}}>
    <span style={{padding: '0 0.15em', lineHeight: 1.1}}>{n}</span>
    <span style={{alignSelf: 'stretch', height: '0.07em', minHeight: 2, background: 'currentColor'}} />
    <span style={{padding: '0 0.15em', lineHeight: 1.1}}>{d}</span>
  </span>
);
/** A placed block that fades in on a key (and can fade out). */
export const At: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; o?: number; w?: number; center?: boolean; dur?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, at = 0, d = 0, out, o = 1, w, center, dur = 10, children, style}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, dur, d) * (out === undefined ? 1 : 1 - S.lin(out, 8));
    if (p <= 0) return null;
    return <div style={{position: 'absolute', left: center ? x - (w || 1200) / 2 : x, top: y, width: center ? w || 1200 : w, textAlign: center ? 'center' : undefined, opacity: p * o, transform: `translateY(${(1 - S.ease(at, 14, d)) * 14}px)`, ...style}}>{children}</div>;
  };
export const Cap: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; center?: boolean; width?: number; italic?: boolean; o?: number; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, c = C.text, s = 30, w = 600, center, width, italic, o = 1, children}) => (
    <At x={x} y={y} at={at} d={d} out={out} center={center} w={width} o={o}>
      <div style={{...txt(s, w, c), fontStyle: italic ? 'italic' : undefined, whiteSpace: width && !center ? 'normal' : 'nowrap'}}>{children}</div>
    </At>
  );

// ---------------------------------------------------------------- matrix shapes
/** A matrix drawn as a coloured rectangle with its name inside and optional edge labels. */
export const MShape: React.FC<{x: number; y: number; w: number; h: number; c: string; name?: React.ReactNode; s?: number; o?: number; fill?: number; top?: React.ReactNode; left?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w, h, c, name, s = 40, o = 1, fill = 0.16, top, left, style}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: rgba(c, fill), border: `3px solid ${c}`}} />
      {name ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 700, c, true)}}>{name}</div> : null}
      {top ? <div style={{position: 'absolute', left: 0, right: 0, top: -40, textAlign: 'center', ...txt(28, 600, C.dim, true)}}>{top}</div> : null}
      {left ? <div style={{position: 'absolute', left: -50, top: 0, bottom: 0, width: 40, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', ...txt(28, 600, C.dim, true)}}>{left}</div> : null}
    </div>
  );

// ---------------------------------------------------------------- the marionette rig (SVG)
export type Tok = {x: number; y: number; label?: React.ReactNode; c?: string; o?: number; dx?: number; dy?: number};
/** A wooden token: amber-outlined rounded block in blue. */
export const Token: React.FC<Tok & {r?: number; s?: number}> = ({x, y, label, c = C.blue, o = 1, r = 40, s = 30, dx = 0, dy = 0}) => (
  <g opacity={o} transform={`translate(${x + dx},${y + dy})`}>
    <rect x={-r} y={-r * 0.8} width={2 * r} height={1.6 * r} rx={r * 0.35} fill={rgba(c, 0.28)} stroke={c} strokeWidth={4} />
    <circle cx={0} cy={-r * 0.8} r={5} fill={C.text} />
    {label !== undefined ? <text x={0} y={s * 0.36} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={s}>{label}</text> : null}
  </g>
);
/** A control bar (one hidden factor): amber wooden outline, optional tilt about its centre. */
export const CBar: React.FC<{x: number; y: number; w: number; tilt?: number; o?: number; label?: React.ReactNode; lc?: string}> = ({x, y, w, tilt = 0, o = 1, label, lc = C.amber}) => (
  <g opacity={o} transform={`rotate(${tilt} ${x} ${y})`}>
    <rect x={x - w / 2} y={y - 13} width={w} height={26} rx={9} fill={rgba(C.amber, 0.22)} stroke={C.amber} strokeWidth={4} />
    <circle cx={x} cy={y} r={7} fill={C.amber} />
    {label ? <text x={x} y={y - 30} textAnchor="middle" fill={lc} fontFamily={FONT} fontWeight={700} fontSize={28}>{label}</text> : null}
  </g>
);
/** The valance: a slate drape with a scalloped hem, hiding the control bars behind it. */
export const Valance: React.FC<{x: number; y: number; w: number; h: number; o?: number; dropP?: number}> = ({x, y, w, h, o = 1, dropP = 1}) => {
  const hh = h * dropP;
  if (hh <= 1) return null;
  const n = Math.max(3, Math.round(w / 70)), sw = w / n;
  let d = `M${x},${y} L${x + w},${y} L${x + w},${y + hh}`;
  for (let i = n - 1; i >= 0; i--) d += ` Q${x + (i + 0.5) * sw},${y + hh + 22} ${x + i * sw},${y + hh}`;
  d += ' Z';
  return (
    <g opacity={o}>
      <path d={d} fill="#2b313c" stroke={C.slate} strokeWidth={3} />
      {Array.from({length: n - 1}, (_, i) => <line key={i} x1={x + (i + 1) * sw} y1={y + 8} x2={x + (i + 1) * sw} y2={y + hh - 4} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />)}
    </g>
  );
};
/** A string from (x1,y1) to (x2,y2); thickness = loading. */
export const Str: React.FC<{x1: number; y1: number; x2: number; y2: number; w?: number; c?: string; o?: number; p?: number; slack?: number}> = ({x1, y1, x2, y2, w = 3, c = C.text, o = 1, p = 1, slack = 0}) => {
  if (p <= 0) return null;
  const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
  const mx_ = (x1 + ex) / 2 + slack * 0.4, my = (y1 + ey) / 2 + slack;
  return <path d={`M${x1},${y1} Q${mx_},${my} ${ex},${ey}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />;
};

// ---------------------------------------------------------------- cities
export const CITY: string[] = DATA.cities;
const raw: number[][] = DATA.mdsRaw, ali: number[][] = DATA.mdsAligned;
/** The rotation (radians, counter-clockwise, north-up maths frame) that takes the raw MDS map onto the aligned one. */
export const TILT = (() => {
  let a = 0, b = 0;
  raw.forEach((p, i) => { const q = ali[i]; a += p[0] * q[1] - p[1] * q[0]; b += p[0] * q[0] + p[1] * q[1]; });
  return Math.atan2(a, b);
})();
// label side per city in the north-up map: [dx, dy, anchor]
const LAB: Record<string, [number, number, 'start' | 'end' | 'middle']> = {
  Lisbon: [-14, 34, 'end'], Madrid: [14, 34, 'start'], Dublin: [-16, -8, 'end'], London: [16, -6, 'start'], Paris: [-16, 30, 'end'],
  Zurich: [16, 30, 'start'], Rome: [0, 40, 'middle'], Berlin: [16, -8, 'start'], Helsinki: [16, -8, 'start'], Athens: [0, 42, 'middle'],
  Istanbul: [16, 30, 'start'], Moscow: [0, -20, 'middle'],
};
/** Points of the map in screen space. t: 0 raw MDS output, 1 turned north-up. mirror: 0..1 flips east-west (about the centre). */
export const cityPts = (cx: number, cy: number, s: number, t = 1, mirror = 0) => {
  const th = TILT * t, c = Math.cos(th), sn = Math.sin(th);
  return raw.map(p => {
    const x = p[0] * c - p[1] * sn, y = p[0] * sn + p[1] * c;
    const xm = lerp(x, -x, mirror);
    return [cx + xm * s, cy - y * s];
  });
};
export const CityMap: React.FC<{cx: number; cy: number; s: number; t?: number; mirror?: number; names?: number; r?: number; ls?: number; o?: number; dotC?: string; only?: number[]; lineO?: number}> =
  ({cx, cy, s, t = 1, mirror = 0, names = 1, r = 9, ls = 28, o = 1, dotC = C.cyan, only, lineO = 0}) => {
    const P = cityPts(cx, cy, s, t, mirror);
    const flip = mirror > 0.5;
    return (
      <g opacity={o}>
        {lineO > 0 ? P.map((a, i) => P.slice(i + 1).map((b, j) => <line key={i + '-' + j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.cyan} strokeWidth={1.6} opacity={lineO * 0.55} />)) : null}
        {P.map((p, i) => (only && !only.includes(i) ? null : (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r={r} fill={dotC} stroke={C.bg} strokeWidth={2} />
            {names > 0 ? (() => {
              const [dx, dy, an] = LAB[CITY[i]];
              const a2 = flip ? (an === 'start' ? 'end' : an === 'end' ? 'start' : 'middle') : an;
              return <text x={p[0] + (flip ? -dx : dx) * ls / 28} y={p[1] + dy * ls / 28} textAnchor={a2} fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={ls} opacity={names}>{CITY[i]}</text>;
            })() : null}
          </g>
        )))}
      </g>
    );
  };

// ---------------------------------------------------------------- the toy theatre
/** Proscenium arch (slate outline) with a stage floor. Inner opening x0..x1, y0..y1. */
export const Proscenium: React.FC<{x0: number; y0: number; x1: number; y1: number; o?: number}> = ({x0, y0, x1, y1, o = 1}) => (
  <g opacity={o}>
    <path d={`M${x0 - 60},${y1 + 40} L${x0 - 60},${y0 - 30} Q${(x0 + x1) / 2},${y0 - 110} ${x1 + 60},${y0 - 30} L${x1 + 60},${y1 + 40}`} fill="none" stroke={C.slate} strokeWidth={6} />
    <path d={`M${x0},${y1} L${x0},${y0 + 10} Q${(x0 + x1) / 2},${y0 - 60} ${x1},${y0 + 10} L${x1},${y1}`} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={3} />
    <line x1={x0 - 90} y1={y1 + 40} x2={x1 + 90} y2={y1 + 40} stroke={C.slate} strokeWidth={6} />
    <rect x={x0 - 60} y={y1} width={x1 - x0 + 120} height={40} fill={rgba(C.slate, 0.1)} />
  </g>
);
/** The curtain: slate pleats hanging from y0 down to y0 + h (h shrinks as it rises). */
export const Curtain: React.FC<{x0: number; x1: number; y0: number; h: number; o?: number}> = ({x0, x1, y0, h, o = 1}) => {
  if (h <= 2) return null;
  const n = 14, w = (x1 - x0) / n;
  return (
    <g opacity={o}>
      <rect x={x0} y={y0} width={x1 - x0} height={h} fill="#2d3340" />
      {Array.from({length: n}, (_, i) => (
        <rect key={i} x={x0 + i * w} y={y0} width={w} height={h} fill={`url(#pleat)`} />
      ))}
      <line x1={x0} y1={y0 + h} x2={x1} y2={y0 + h} stroke={C.slate} strokeWidth={4} />
    </g>
  );
};
export const PleatDef: React.FC = () => (
  <defs>
    <linearGradient id="pleat" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#222731" />
      <stop offset="0.5" stopColor="#3a4250" />
      <stop offset="1" stopColor="#222731" />
    </linearGradient>
  </defs>
);
/** A placard hanging on two fly lines from a batten at y = by. Sway in degrees about the batten point. */
export const Placard: React.FC<{cx: number; by: number; y: number; w: number; h: number; c: string; sway?: number; o?: number; lit?: number; children?: React.ReactNode}> =
  ({cx, by, y, w, h, c, sway = 0, o = 1, lit = 1, children}) => (
    <div style={{position: 'absolute', left: cx - w / 2, top: by, width: w, height: y - by + h, opacity: o, transformOrigin: '50% 0', transform: `rotate(${sway}deg)`}}>
      <div style={{position: 'absolute', left: w * 0.18, top: 0, width: 3, height: y - by, background: rgba(C.text, 0.75)}} />
      <div style={{position: 'absolute', left: w * 0.82 - 3, top: 0, width: 3, height: y - by, background: rgba(C.text, 0.75)}} />
      <div style={{position: 'absolute', left: 0, top: y - by, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(180deg, ${rgba(c, 0.1 + 0.16 * lit)}, ${rgba(c, 0.05 + 0.08 * lit)}), ${C.panel}`,
        border: `3px solid ${rgba(c, 0.35 + 0.6 * lit)}`, boxShadow: lit > 0.5 ? `0 0 ${30 * lit}px ${rgba(c, 0.25 * lit)}` : undefined}}>{children}</div>
    </div>
  );

// ---------------------------------------------------------------- small pieces
/** Where card i of a fanned stack of photo tiles sits: a hand of cards pivoting about a point R below the middle card.
    (cx, cy) is the centre of the middle card; p 0 = squared up, 1 = fanned; returns the tile's top-left and rotation. */
export const fanPos = (i: number, cx: number, cy: number, p = 1, w = 100, n = 40, R = 300, step = 2) => {
  const a = (-(n - 1) / 2 + i) * step * p * Math.PI / 180;
  const ccx = cx + R * Math.sin(a), ccy = cy + R * (1 - Math.cos(a));
  return {x: ccx - w / 2, y: ccy - w * 0.6, rot: a * 180 / Math.PI};
};
export const FanStack: React.FC<{cx: number; cy: number; p?: number; n?: number; w?: number; o?: number; skip?: number[]; dimP?: number; top?: string}> = ({cx, cy, p = 1, n = 40, w = 100, o = 1, skip = [], dimP = 0, top}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      if (skip.includes(i)) return null;
      const f = fanPos(i, cx, cy, p, w, n);
      return <Tile key={i} x={f.x} y={f.y} w={w} rot={f.rot} c={i === n - 1 && top ? top : '#8a92a0'} o={1 - 0.45 * dimP} />;
    })}
  </g>
);
/** A blank grey face tile with an oval outline (the forty photos are never drawn as faces). */
export const Tile: React.FC<{x: number; y: number; w?: number; o?: number; c?: string; rot?: number; z?: number}> = ({x, y, w = 90, o = 1, c = '#7d8593', rot = 0}) => (
  <g opacity={o} transform={`rotate(${rot} ${x + w / 2} ${y + w * 0.6})`}>
    <rect x={x} y={y} width={w} height={w * 1.2} rx={8} fill="#3b414d" stroke={c} strokeWidth={2.5} />
    <ellipse cx={x + w / 2} cy={y + w * 0.6} rx={w * 0.3} ry={w * 0.4} fill="none" stroke={rgba(C.text, 0.45)} strokeWidth={2.5} />
  </g>
);
export const fmt = (v: number, dp = 2) => v.toFixed(dp);
export const comma = (v: number) => v.toLocaleString('en-GB');
