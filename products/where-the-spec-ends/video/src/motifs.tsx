// Where the Spec Ends: this video's recurring elements and its map-room world.
// The line (recurring 1), the capability coin (2), the legend (3), the Capability Analysis Table (4),
// the two fixed fills (violet cross-hatch = abstraction, amber stipple = uncertainty), and the flat
// map-room props (sheet with neatline, rover mark, check ring, captions). Positions are in the 1920×1080 frame.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
export {CL, interpolate};

/** Inline text style (always with an explicit colour). */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, fontSize: '0.92em', color: c}}>{t}</span>;

/** Facet colours and names. */
export const FC: Record<string, string> = {T: C.violet, A: C.blue, P: C.slate, E: C.amber};
export const FN: Record<string, string> = {T: 'Context', A: 'Action', P: 'Platform', E: 'Environment'};

// ---------------------------------------------------------------- fills
/** Abstraction: violet cross-hatch (all must work). */
export const hatch = (o = 1): React.CSSProperties => ({
  backgroundColor: rgba(C.violet, 0.1 * o),
  backgroundImage: `repeating-linear-gradient(45deg, ${rgba(C.violet, 0.6 * o)} 0 2.5px, transparent 2.5px 13px), repeating-linear-gradient(-45deg, ${rgba(C.violet, 0.6 * o)} 0 2.5px, transparent 2.5px 13px)`,
});
/** Uncertainty: amber stipple (any will do: the robot decides). */
export const stip = (o = 1): React.CSSProperties => ({
  backgroundColor: rgba(C.amber, 0.07 * o),
  backgroundImage: `radial-gradient(${rgba(C.amber, 0.85 * o)} 1.7px, transparent 2.2px), radial-gradient(${rgba(C.amber, 0.55 * o)} 1.3px, transparent 1.8px)`,
  backgroundSize: '14px 14px, 14px 14px', backgroundPosition: '0 0, 7px 7px',
});
/** The obstacle mark: red single hatch. */
export const rhatch = (o = 1): React.CSSProperties => ({
  backgroundColor: rgba(C.red, 0.12 * o),
  backgroundImage: `repeating-linear-gradient(45deg, ${rgba(C.red, 0.75 * o)} 0 3px, transparent 3px 11px)`,
});
/** SVG pattern defs for the same fills (ids are document-global; identical everywhere). */
export const Defs: React.FC = () => (
  <defs>
    <pattern id="wse-hatch" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width={13} height={13} fill={rgba(C.violet, 0.1)} />
      <line x1={0} y1={0} x2={0} y2={13} stroke={rgba(C.violet, 0.65)} strokeWidth={3} />
      <line x1={0} y1={0} x2={13} y2={0} stroke={rgba(C.violet, 0.65)} strokeWidth={3} />
    </pattern>
    <pattern id="wse-stip" width={14} height={14} patternUnits="userSpaceOnUse">
      <rect width={14} height={14} fill={rgba(C.amber, 0.06)} />
      <circle cx={3} cy={3} r={1.8} fill={rgba(C.amber, 0.85)} />
      <circle cx={10} cy={10} r={1.4} fill={rgba(C.amber, 0.55)} />
    </pattern>
    <pattern id="wse-rhatch" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width={11} height={11} fill={rgba(C.red, 0.12)} />
      <line x1={0} y1={0} x2={0} y2={11} stroke={rgba(C.red, 0.8)} strokeWidth={3.5} />
    </pattern>
  </defs>
);

// ---------------------------------------------------------------- small pieces
/** A caption on a key, italic. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; right?: boolean; italic?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, right, italic = true, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : right ? 'right' : 'center', fontFamily: FONT, fontSize: s, fontStyle: italic ? 'italic' : 'normal', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);
/** A plain label placed absolutely, visible from a key (or always), optional fade-out. */
export const Lbl: React.FC<{at?: K; d?: number; x: number; y: number; s?: number; w?: number; c?: string; mono?: boolean; out?: K; o?: number; italic?: boolean; anchor?: 'l' | 'c' | 'r'; children?: React.ReactNode; style?: React.CSSProperties}> = ({at, d = 0, x, y, s = 30, w = 600, c = C.text, mono, out, o = 1, italic, anchor = 'l', children, style}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const a = at !== undefined ? S.lin(at, 10, d) : 1;
  const z = out !== undefined ? 1 - S.lin(out, 10) : 1;
  if (a * z * o <= 0) return null;
  const tx = anchor === 'c' ? 'translateX(-50%)' : anchor === 'r' ? 'translateX(-100%)' : undefined;
  return <div style={{position: 'absolute', left: x, top: y, opacity: a * z * o, transform: tx, ...txt(s, w, c, mono), fontStyle: italic ? 'italic' : undefined, ...style}}>{children}</div>;
};

/** A flat map sheet: dark paper with a neatline. */
export const Sheet: React.FC<{x: number; y: number; w: number; h: number; o?: number; c?: string; bg?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, o = 1, c = C.line, bg = C.panel2, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: bg, border: `2px solid ${c}`, boxShadow: '0 18px 44px rgba(0,0,0,0.4)'}} />
    <div style={{position: 'absolute', inset: 12, border: `1.5px solid ${rgba(c === C.line ? C.dim : c, 0.35)}`, borderRadius: 4}} />
    {children}
  </div>
);

/** The rover in top view (SVG): a slate body, four wheels, a sensor dot at the front (pointing along angle a). */
export const RoverTop: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; o?: number}> = ({x, y, s = 1, a = 0, c = C.slate, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <rect x={-30} y={-26} width={14} height={10} rx={3} fill={c} /><rect x={16} y={-26} width={14} height={10} rx={3} fill={c} />
    <rect x={-30} y={16} width={14} height={10} rx={3} fill={c} /><rect x={16} y={16} width={14} height={10} rx={3} fill={c} />
    <rect x={-32} y={-18} width={64} height={36} rx={9} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3.5} />
    <circle cx={26} cy={0} r={5} fill={c} />
  </g>
);

/** A teal check ring (SVG), drawn by p; with an optional tick or a "?". */
export const CheckRing: React.FC<{x: number; y: number; r?: number; p?: number; c?: string; tick?: number; q?: boolean; w?: number}> = ({x, y, r = 30, p = 1, c = C.teal, tick = 0, q, w = 5}) => {
  if (p <= 0) return null;
  const L = 2 * Math.PI * r;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={rgba(c, 0.08)} stroke={c} strokeWidth={w} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - clamp01(p))} transform={`rotate(-90 ${x} ${y})`} strokeLinecap="round" />
      {tick > 0 ? <path d={`M${x - r * 0.42},${y + r * 0.02} l${r * 0.3},${r * 0.3} l${r * 0.55},${r * -0.6}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={tick} /> : null}
      {q ? <text x={x} y={y + r * 0.36} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={800} fontSize={r * 1.05}>?</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------- recurring 1: the line
/** The gold dashed line between specification (left, violet) and design (right, blue). SVG. */
export const GoldLine: React.FC<{x: number; y1: number; y2: number; p?: number; o?: number; w?: number; labels?: number; ly?: number; ls?: number; q?: number; qs?: number; solidLit?: number}> = ({x, y1, y2, p = 1, o = 1, w = 6, labels = 0, ly, ls = 34, q = 0, qs = 1}) => {
  if (p <= 0 || o <= 0) return null;
  const ye = lerp(y1, y2, clamp01(p));
  const yl = ly ?? y1 + 40;
  return (
    <g opacity={o}>
      <line x1={x} y1={y1} x2={x} y2={ye} stroke={C.gold} strokeWidth={w} strokeDasharray={`${w * 3} ${w * 2.2}`} strokeLinecap="round" />
      {labels > 0 ? (
        <g opacity={labels}>
          <text x={x - 28} y={yl} textAnchor="end" fill={C.violet} fontFamily={FONT} fontWeight={700} fontSize={ls}>specification</text>
          <text x={x + 28} y={yl} textAnchor="start" fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={ls}>design</text>
        </g>
      ) : null}
      {q > 0 ? (
        <g opacity={q} transform={`translate(${x},${(y1 + y2) / 2}) scale(${qs})`}>
          <circle cx={0} cy={0} r={40} fill={C.bg} stroke={C.gold} strokeWidth={4} />
          <text x={0} y={18} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={52}>?</text>
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- recurring 2: the coin
/** The capability coin: gold rim with its name, violet face (task) and blue face (behavior), flipped in CSS 3D.
    rot is the Y rotation in degrees (0 = violet face, 180 = blue face). (x, y) is the centre. */
export const Coin: React.FC<{x: number; y: number; r?: number; name: string; rot?: number; o?: number; crack?: number; faceT?: React.ReactNode; faceB?: React.ReactNode; lit?: number; ringC?: string; scale?: number}> = ({x, y, r = 90, name, rot = 0, o = 1, crack = 0, faceT, faceB, lit = 0, ringC = C.gold, scale = 1}) => {
  if (o <= 0) return null;
  const face = (back: boolean) => {
    const col = back ? C.blue : C.violet;
    const rr = r * 0.84;
    const fs = Math.min(r * 0.2, (Math.PI * rr * 0.92) / (name.length * 0.62));
    const id = `coinp-${Math.round(r)}`;
    return (
      <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: back ? 'rotateY(180deg)' : undefined}}>
        <svg width={2 * r + 20} height={2 * r + 20} style={{position: 'absolute', left: -10, top: -10, overflow: 'visible'}}>
          <defs><path id={id} d={`M${10 + r - rr},${10 + r} a${rr},${rr} 0 1,1 ${2 * rr},0 a${rr},${rr} 0 1,1 ${-2 * rr},0`} /></defs>
          {lit > 0 ? <circle cx={10 + r} cy={10 + r} r={r + 8} fill="none" stroke={rgba(C.gold, 0.5 * lit)} strokeWidth={10} /> : null}
          <circle cx={10 + r} cy={10 + r} r={r} fill={ringC} />
          <circle cx={10 + r} cy={10 + r} r={r - 4} fill="none" stroke={rgba('#000000', 0.25)} strokeWidth={2} />
          <circle cx={10 + r} cy={10 + r} r={r * 0.7} fill={col} stroke={rgba('#000000', 0.3)} strokeWidth={2} />
          <circle cx={10 + r} cy={10 + r} r={r * 0.7} fill={`url(#coin-sheen)`} opacity={0.0} />
          <text fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={fs} textAnchor="middle" dominantBaseline="central"><textPath href={`#${id}`} startOffset="25%">{name}</textPath></text>
          {crack > 0 ? <polyline points={`${10 + r * 0.25},${10 + r * 0.05} ${10 + r * 0.6},${10 + r * 0.35} ${10 + r * 0.85},${10 + r * 0.15} ${10 + r * 1.2},${10 + r * 0.5} ${10 + r * 1.45},${10 + r * 0.3} ${10 + r * 1.8},${10 + r * 0.6}`} fill="none" stroke={C.bg} strokeWidth={Math.max(3, r * 0.05)} strokeLinejoin="round" strokeDasharray={`${r * 2.2} ${r * 2.2}`} strokeDashoffset={r * 2.2 * (1 - clamp01(crack))} /> : null}
        </svg>
        <div style={{position: 'absolute', left: r * 0.3, top: r * 0.3, width: r * 1.4, height: r * 1.4, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...txt(Math.max(18, r * 0.24), 800, C.bg), whiteSpace: 'normal'}}>
          {back ? (faceB ?? 'behavior') : (faceT ?? 'task')}
        </div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: o, perspective: 1100, transform: scale !== 1 ? `scale(${scale})` : undefined}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${rot}deg)`}}>
        {face(false)}{face(true)}
      </div>
    </div>
  );
};
/** A flip: degrees for a coin that turns once from k (over dur frames) and, if back, turns back after hold frames. */
export const flipDeg = (S: ReturnType<typeof useS>, k: K, dur = 18, back = false, hold = 14) => {
  let a = 180 * S.ease(k, dur);
  if (back) a -= 180 * S.ease(k, dur, dur + hold);
  return a;
};

// ---------------------------------------------------------------- recurring 3: the legend
export type LLine = {t: React.ReactNode; at?: K; d?: number; fill?: 'hatch' | 'stip'; fillP?: number; c?: string; o?: number; lit?: number};
export type LRow = {f: 'T' | 'A' | 'P' | 'E'; at?: K; d?: number; lines?: LLine[]; lit?: number; o?: number; icon?: React.ReactNode; edge?: number; side?: React.ReactNode};
/** The Capability Representation drawn as a map legend: a framed box, one swatch per facet with its entry lines. */
export const Legend: React.FC<{x: number; y: number; w: number; title?: React.ReactNode; rows: LRow[]; s?: number; at?: K; o?: number; titleC?: string; gap?: number; pad?: number; minH?: number; flow?: boolean}> = ({x, y, w, title, rows, s = 28, at, o = 1, titleC = C.text, gap = 14, pad = 24, minH, flow}) => {
  const S = useS();
  if (at !== undefined && !S.on(at)) return null;
  const a = at !== undefined ? S.lin(at, 12) : 1;
  const sw = Math.round(s * 1.9);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: a * o, boxSizing: 'border-box', padding: pad, borderRadius: 12, background: C.panel2, border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.4)', minHeight: minH}}>
      <div style={{position: 'absolute', inset: 8, border: `1.5px solid ${rgba(C.dim, 0.3)}`, borderRadius: 6, pointerEvents: 'none'}} />
      {title ? <div style={{...txt(s * 0.82, 800, titleC), letterSpacing: 2, textTransform: 'uppercase', marginBottom: gap, position: 'relative'}}>{title}</div> : null}
      {rows.map((r, i) => {
        const on = r.at === undefined || S.on(r.at, r.d || 0);
        const ra = r.at === undefined ? 1 : S.lin(r.at, 10, r.d || 0);
        const col = FC[r.f];
        return (
          <div key={i} style={{display: 'flex', gap: 18, alignItems: 'flex-start', marginTop: i ? gap : 0, position: 'relative', opacity: (r.o ?? 1)}}>
            <div style={{position: 'relative', width: sw, height: sw, flexShrink: 0, borderRadius: 8, border: `2.5px solid ${on ? col : C.line}`, background: on ? rgba(col, 0.28 + 0.4 * (r.lit || 0)) : 'transparent', boxShadow: r.lit ? `0 0 ${24 * r.lit}px ${rgba(col, 0.7 * r.lit)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s * 1.05, 800, on ? C.text : C.line, true)}}>
              <span style={{opacity: ra}}>{r.f}</span>
              {r.edge ? <div style={{position: 'absolute', right: -9, top: -2, bottom: -2, width: 14 * r.edge, borderRadius: 3, ...stip(1)}} /> : null}
            </div>
            <div style={{opacity: ra, minHeight: sw, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span style={{...txt(s, 800, col)}}>{r.f} · {FN[r.f]}</span>
                {r.icon}
              </div>
              <div style={flow ? {display: 'flex', flexWrap: 'wrap', columnGap: 4, alignItems: 'center'} : undefined}>
              {(r.lines || []).map((l, k) => {
                if (l.at !== undefined && !S.on(l.at, l.d || 0)) return null;
                const la = l.at !== undefined ? S.lin(l.at, 10, l.d || 0) : 1;
                const fp = l.fillP ?? (l.fill ? 1 : 0);
                return (
                  <div key={k} style={{marginTop: 6, marginRight: flow ? 10 : 0, opacity: la * (l.o ?? 1), alignSelf: 'flex-start', position: 'relative'}}>
                    <span style={{position: 'relative', display: 'inline-block', padding: '2px 10px', borderRadius: 6, ...txt(s * 0.86, 500, l.c || C.text, true), background: l.lit ? rgba(col, 0.25 * l.lit) : undefined, border: flow ? `1.5px solid ${rgba(col, 0.45)}` : undefined}}>
                      {l.fill && fp > 0 ? <span style={{position: 'absolute', inset: 0, borderRadius: 6, opacity: fp, ...(l.fill === 'hatch' ? hatch(1) : stip(1))}} /> : null}
                      <span style={{position: 'relative'}}>{l.t}</span>
                    </span>
                  </div>
                );
              })}
              </div>
              {r.side}
            </div>
          </div>
        );
      })}
    </div>
  );
};
/** A teal S-tag chip. */
export const STag: React.FC<{v?: React.ReactNode; s?: number; o?: number; lit?: number; style?: React.CSSProperties}> = ({v, s = 26, o = 1, lit = 0, style}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.6}px`, borderRadius: 999, ...txt(s, 700, C.teal, true), background: rgba(C.teal, 0.14 + 0.3 * lit), border: `2px solid ${rgba(C.teal, 0.8)}`, opacity: o, boxShadow: lit ? `0 0 ${20 * lit}px ${rgba(C.teal, 0.6 * lit)}` : undefined, ...style}}>S-tag ={v !== undefined ? <> {v}</> : null}</span>
);

// ---------------------------------------------------------------- recurring 4: the table
export type GCol = {w: number; t?: React.ReactNode; c?: string; sub?: boolean};
export type GGroup = {a: number; n: number; t: React.ReactNode; c?: string; at?: K; d?: number};
export type GRow = {cells: React.ReactNode[]; at?: K; d?: number; c?: string; dash?: number; lit?: number; litC?: string; o?: number; h?: number; cellLit?: (number | undefined)[]};
/** The Capability Analysis Table, drawn plain: header row (optional group row above), rows that arrive on keys.
    Column 0 is the output header column. A dashed row is a ghost row (red dashed outline). */
export const Grid: React.FC<{x: number; y: number; cols: GCol[]; rows: GRow[]; groups?: GGroup[]; headH?: number; rowH?: number; groupH?: number; s?: number; at?: K; o?: number; headAt?: K; colAt?: (K | undefined)[]; mono?: boolean; title?: React.ReactNode}> = ({x, y, cols, rows, groups = [], headH = 60, rowH = 74, groupH = 52, s = 26, at, o = 1, headAt, colAt = [], mono = true, title}) => {
  const S = useS();
  if (at !== undefined && !S.on(at)) return null;
  const a = at !== undefined ? S.lin(at, 12) : 1;
  const W = cols.reduce((p, c) => p + c.w, 0);
  const xs: number[] = []; cols.reduce((p, c) => { xs.push(p); return p + c.w; }, 0);
  const gh = groups.length ? groupH : 0;
  const hy = y + gh;
  const vis = (k: K | undefined, d = 0) => k === undefined || S.on(k, d);
  const op = (k: K | undefined, d = 0) => k === undefined ? 1 : S.lin(k, 10, d);
  let cy = hy + headH;
  const ha = headAt !== undefined ? (S.on(headAt) ? S.lin(headAt, 10) : 0) : 1;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: a * o}}>
      {title ? <div style={{position: 'absolute', left: x, top: y - gh - 8 - s * 1.5 + gh, ...txt(s * 1.05, 800, C.text)}}>{title}</div> : null}
      {groups.map((g, i) => vis(g.at, g.d) ? (
        <div key={i} style={{position: 'absolute', left: x + xs[g.a], top: y, width: cols.slice(g.a, g.a + g.n).reduce((p, c) => p + c.w, 0), height: groupH - 6, boxSizing: 'border-box', borderRadius: '8px 8px 0 0', background: rgba(g.c || C.dim, 0.14), border: `2px solid ${rgba(g.c || C.dim, 0.6)}`, borderBottom: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: op(g.at, g.d), ...txt(s * 0.95, 700, g.c || C.text)}}>{g.t}</div>
      ) : null)}
      {ha > 0 ? (
        <div style={{position: 'absolute', left: x, top: hy, width: W, height: headH, opacity: ha, background: rgba(C.line, 0.45), borderRadius: 8, border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
          {cols.map((c, i) => vis(colAt[i]) && c.t !== undefined ? (
            <div key={i} style={{position: 'absolute', left: xs[i], top: 0, width: c.w, height: headH - 4, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: op(colAt[i]), ...txt(c.sub ? s * 0.8 : s * 0.85, 700, c.c || C.dim), letterSpacing: c.sub ? 0.5 : 1, whiteSpace: 'normal', lineHeight: 1.1}}>{c.t}</div>
          ) : null)}
        </div>
      ) : null}
      {rows.map((r, i) => {
        const h = r.h ?? rowH;
        const top = cy; cy += h + 6;
        if (!vis(r.at, r.d)) return null;
        const ro = op(r.at, r.d) * (r.o ?? 1);
        const dash = r.dash || 0;
        const lc = r.litC || C.blue;
        return (
          <div key={i} style={{position: 'absolute', left: x, top, width: W, height: h, opacity: ro, boxSizing: 'border-box', borderRadius: 8, background: dash ? rgba(C.red, 0.06) : r.lit ? rgba(lc, 0.12 * r.lit) : rgba(C.panel, 0.92), border: dash ? `3px dashed ${rgba(C.red, 0.9 * dash)}` : `2px solid ${r.lit ? rgba(lc, 0.4 + 0.5 * r.lit) : C.line}`}}>
            {cols.map((c, k) => (
              <React.Fragment key={k}>
                {k > 0 ? <div style={{position: 'absolute', left: xs[k], top: 6, bottom: 6, width: 0, borderLeft: `${c.sub ? 1.5 : 2}px ${c.sub ? 'dotted' : 'solid'} ${rgba(C.line, 0.95)}`}} /> : null}
                {r.cellLit && r.cellLit[k] ? <div style={{position: 'absolute', left: xs[k] + 4, top: 4, width: c.w - 8, bottom: 4, borderRadius: 6, background: rgba(lc, 0.3 * (r.cellLit[k] || 0)), border: `2px solid ${rgba(lc, 0.9 * (r.cellLit[k] || 0))}`}} /> : null}
                <div style={{position: 'absolute', left: xs[k], top: 0, width: c.w, height: h, display: 'flex', alignItems: 'center', justifyContent: k === 0 ? 'flex-start' : 'center', paddingLeft: k === 0 ? 16 : 0, boxSizing: 'border-box', textAlign: 'center', ...txt(k === 0 ? s : s * 0.9, k === 0 ? 700 : 500, k === 0 ? (r.c || C.text) : C.text, mono && k > 0), whiteSpace: 'nowrap'}}>{r.cells[k]}</div>
              </React.Fragment>
            ))}
          </div>
        );
      })}
    </div>
  );
};
/** Row y of row i in a Grid (top edge), for annotations. */
export const gridRowY = (y: number, i: number, {headH = 60, rowH = 74, groupH = 52, groups = false} = {}) => y + (groups ? groupH : 0) + headH + i * (rowH + 6);
/** A T / P / O condition chip. */
export const Cond: React.FC<{k: 'T' | 'P' | 'O'; s?: number; c?: string; children?: React.ReactNode}> = ({k, s = 24, c = C.gold, children}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}>
    <span style={{display: 'inline-block', padding: '0px 8px', borderRadius: 6, background: rgba(c, 0.2), border: `2px solid ${rgba(c, 0.8)}`, ...txt(s, 800, c, true)}}>{k}</span>
    {children ? <span style={{...txt(s, 500, C.text, true)}}>{children}</span> : null}
  </span>
);
