// One in Four Billion: this video's own recurring elements and world devices (search parties and maps).
// The search map (strip and 2-D sheet, scale bar, red pin), the trail map of estimate_size (editable trail
// ends), the readout, and the small map pieces that later slides call back (legend keys, hazard key, acetate
// overlays, cairn, waymarkers, byte-dot panel). Positions are in the 1920×1080 frame.
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, rnd, CL, interpolate} from './kit';
import {Term, TRow} from './kani';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** A caption, italic, centred in a band, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** Inline mono in a caption. */
export const mo = (t: React.ReactNode, c?: string) => <span style={{fontFamily: MONO, fontStyle: 'normal', fontSize: '0.9em', color: c}}>{t}</span>;

/** Grid lines for a map sheet, as a CSS background. */
export const gridBg = (cw: number, ch: number, c = rgba(C.violet, 0.35)) => ({
  backgroundImage: `linear-gradient(90deg, ${c} 1.5px, transparent 1.5px), linear-gradient(${c} 1.5px, transparent 1.5px)`,
  backgroundSize: `${cw}px ${ch}px`,
});
export const hatch = (c: string, a = 0.35, gap = 14) => `repeating-linear-gradient(45deg, ${rgba(c, a)} 0 3px, transparent 3px ${gap}px)`;

// ---------------------------------------------------------------- the search map
/**
 * The search map as a strip: a lilac survey map gridded into cells, with a scale bar under it.
 * wash: how far (0..1, from the left) it is filled lilac; grey: [a, b] fraction hatched grey (not considered).
 */
export const MapStrip: React.FC<{x: number; y: number; w: number; h?: number; cols?: number; rows?: number; wash?: number; washA?: number; o?: number; lo?: React.ReactNode; hi?: React.ReactNode; bar?: boolean; barLabel?: React.ReactNode; grey?: [number, number]; greyO?: number; children?: React.ReactNode; edge?: string}> =
  ({x, y, w, h = 150, cols = 64, rows = 3, wash = 0, washA = 0.5, o = 1, lo = '0', hi = '4,294,967,295', bar = true, barLabel, grey, greyO = 1, children, edge}) => {
    const cw = w / cols, ch = h / rows;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h + (bar ? 80 : 0), opacity: o}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 10, background: rgba(C.violet, 0.06), border: `2.5px solid ${edge || rgba(C.violet, 0.7)}`, boxSizing: 'border-box', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: w * clamp01(wash), height: h, background: rgba(C.violet, washA)}} />
          {grey ? <div style={{position: 'absolute', left: w * grey[0], top: 0, width: w * (grey[1] - grey[0]), height: h, background: `${hatch(C.slate, 0.4)}, ${rgba('#2a2d35', 0.92)}`, opacity: greyO}} /> : null}
          <div style={{position: 'absolute', inset: 0, ...gridBg(cw, ch)}} />
        </div>
        {bar ? (
          <div style={{position: 'absolute', left: 0, top: h + 14, width: w, height: 60}}>
            <div style={{position: 'absolute', left: 0, top: 8, width: w, height: 3, background: C.dim}} />
            <div style={{position: 'absolute', left: 0, top: 0, width: 3, height: 19, background: C.dim}} />
            <div style={{position: 'absolute', right: 0, top: 0, width: 3, height: 19, background: C.dim}} />
            <div style={{position: 'absolute', left: 0, top: 22, ...txt(26, 500, C.dim, true)}}>{lo}</div>
            <div style={{position: 'absolute', right: 0, top: 22, ...txt(26, 500, C.dim, true)}}>{hi}</div>
            {barLabel ? <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', ...txt(26, 700, C.text)}}>{barLabel}</div> : null}
          </div>
        ) : null}
        {children}
      </div>
    );
  };

/** White random-test dots scattered over a strip (deterministic). n dots, shown up to count. */
export const Dots: React.FC<{w: number; h: number; n?: number; count?: number; o?: number; c?: string; r?: number; seed?: string; avoid?: number; hole?: [number, number]}> = ({w, h, n = 220, count, o = 1, c = '#ffffff', r = 4, seed = 'd', avoid = 0, hole}) => {
  const k = count === undefined ? n : Math.round(count);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, opacity: o}}>
      {Array.from({length: Math.min(n, k)}, (_, i) => {
        const px = avoid + rnd(seed + 'x' + i) * (w - avoid - 2 * r) + r, py = rnd(seed + 'y' + i) * (h - 2 * r - 8) + r + 4;
        if (hole && px > hole[0] && px < hole[1]) return null;
        return <div key={i} style={{position: 'absolute', left: px - r, top: py - r, width: 2 * r, height: 2 * r, borderRadius: r, background: c, opacity: 0.85}} />;
      })}
    </div>
  );
};

/** A red pin pushed into the map: tip at (x, y), a flag beside it. p is the push (0..1). */
export const Pin: React.FC<{x: number; y: number; p?: number; flag?: React.ReactNode; c?: string; left?: boolean; s?: number; outline?: boolean; fs?: number}> = ({x, y, p = 1, flag, c = C.red, left, s = 1, outline, fs = 28}) => {
  if (p <= 0) return null;
  const drop = (1 - Math.min(1, p)) * 90;
  return (
    <div style={{position: 'absolute', left: x - 22 * s, top: y - 70 * s - drop, opacity: Math.min(1, p * 2), width: 44 * s, height: 70 * s}}>
      <svg width={44 * s} height={70 * s} viewBox="0 0 44 70" style={{overflow: 'visible'}}>
        <line x1={22} y1={30} x2={22} y2={70} stroke={outline ? C.dim : '#d9dde6'} strokeWidth={4} />
        <circle cx={22} cy={20} r={17} fill={outline ? 'none' : c} stroke={outline ? C.dim : C.bg} strokeWidth={outline ? 3 : 3} strokeDasharray={outline ? '5 4' : undefined} />
        {outline ? null : <circle cx={16} cy={14} r={5} fill="rgba(255,255,255,0.45)" />}
      </svg>
      {flag ? <div style={{position: 'absolute', top: 0, [left ? 'right' : 'left']: 52 * s, whiteSpace: 'nowrap', fontFamily: MONO, fontSize: fs, fontWeight: 700, color: outline ? C.dim : C.text, background: rgba('#0b0c10', 0.92), border: `2.5px solid ${outline ? C.dim : c}`, padding: '3px 12px', borderRadius: 8}}>{flag}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- the trail map of estimate_size
/** Points of the trail map in unit coordinates (0..1 across, 0..1 down). */
const TP: Record<string, [number, number]> = {
  head: [0.0, 0.5], f0: [0.14, 0.5], f1: [0.4, 0.2], f2: [0.4, 0.68], f3: [0.64, 0.52], f4: [0.64, 0.86],
  e1: [0.9, 0.06], e3: [0.9, 0.3], ep: [0.92, 0.44], e5: [0.92, 0.6], e7: [0.92, 0.78], e9: [0.92, 0.95],
};
/** edges: from, to, draw window [t0, t1] in the map's draw progress; the panic trail finishes last. */
const TE: [string, string, number, number][] = [
  ['head', 'f0', 0, 0.12], ['f0', 'f1', 0.1, 0.3], ['f0', 'f2', 0.1, 0.3], ['f1', 'e1', 0.28, 0.5], ['f1', 'e3', 0.28, 0.5],
  ['f2', 'f4', 0.28, 0.48], ['f4', 'e7', 0.46, 0.66], ['f4', 'e9', 0.46, 0.66], ['f2', 'f3', 0.5, 0.66], ['f3', 'e5', 0.64, 0.8], ['f3', 'ep', 0.78, 1],
];
const COND: [string, string, [number, number]][] = [['f0', 'x < 256', [0.02, 0.43]], ['f1', 'x < 128', [0.27, 0.12]], ['f2', 'x < 1024', [0.2, 0.75]], ['f3', 'x > 1022', [0.47, 0.44]], ['f4', 'x < 2048', [0.46, 0.92]]];
export const ENDS = ['e1', 'e3', 'ep', 'e5', 'e7', 'e9'] as const;
const ENDV: Record<string, string> = {e1: '1', e3: '3', e5: '5', e7: '7', e9: '9'};
export const trailPt = (box: {x: number; y: number; w: number; h: number}, k: string): [number, number] => [box.x + TP[k][0] * box.w, box.y + TP[k][1] * box.h];
const pathOf = (box: {x: number; y: number; w: number; h: number}, a: string, b: string) => {
  const [x1, y1] = trailPt(box, a), [x2, y2] = trailPt(box, b);
  const mx = (x1 + x2) / 2;
  return {d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`, len: Math.hypot(x2 - x1, y2 - y1) * 1.15 + 10};
};
/** A route along the trails, for a walker: list of points. */
export const trailRoute = (box: {x: number; y: number; w: number; h: number}, to: string) => {
  const route: Record<string, string[]> = {ep: ['head', 'f0', 'f2', 'f3', 'ep'], e5: ['head', 'f0', 'f2', 'f3', 'e5']};
  return route[to];
};
/** Position along a route at t (0..1), following the same curves. */
export const alongRoute = (box: {x: number; y: number; w: number; h: number}, keys: string[], t: number): [number, number] => {
  const n = keys.length - 1;
  const u = clamp01(t) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i;
  const [x1, y1] = trailPt(box, keys[i]), [x2, y2] = trailPt(box, keys[i + 1]);
  const mx = (x1 + x2) / 2;
  // cubic with control points (mx,y1),(mx,y2)
  const b = (p0: number, p1: number, p2: number, p3: number) => (1 - f) ** 3 * p0 + 3 * (1 - f) ** 2 * f * p1 + 3 * (1 - f) * f * f * p2 + f ** 3 * p3;
  return [b(x1, mx, mx, x2), b(y1, y1, y2, y2)];
};

/**
 * The trail map: estimate_size's branches as forking trails from one trailhead, each ending at what it returns.
 * p: draw progress 0..1. panic: what the panic trail ends in ('x' = a small red ✗, or any node; null = plain).
 * green: tint every trail green (0..1). litEnds: ends to glow. dimOthers: dim all but the panic trail.
 */
export const TrailMap: React.FC<{x: number; y: number; w: number; h: number; p?: number; o?: number; panic?: React.ReactNode | 'x'; panicP?: number; green?: number; glow?: number; dimOthers?: number; conds?: boolean; ends?: Partial<Record<string, React.ReactNode>>; s?: number; flag?: number; children?: React.ReactNode}> =
  ({x, y, w, h, p = 1, o = 1, panic = 'x', panicP = 1, green = 0, glow = 0, dimOthers = 0, conds = true, ends = {}, s = 1, flag = 0, children}) => {
    const box = {x, y, w, h};
    const col = (k: string) => green > 0 ? interpolateColor(C.blue, C.green, green) : C.blue;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, pointerEvents: 'none'}}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {TE.map(([a, b, t0, t1], i) => {
            const q = clamp01((p - t0) / (t1 - t0));
            if (q <= 0) return null;
            const {d, len} = pathOf(box, a, b);
            const isP = b === 'ep' || (a === 'f2' && b === 'f3') || b === 'f2' && false;
            const op = isP ? 1 : 1 - 0.7 * dimOthers;
            return (
              <g key={i} opacity={op}>
                <path d={d} fill="none" stroke={rgba(col(b), 0.25)} strokeWidth={14 * s} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - q)} />
                <path d={d} fill="none" stroke={col(b)} strokeWidth={4 * s} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - q)} />
              </g>
            );
          })}
          {p > 0 ? <circle cx={x} cy={y + h / 2} r={11 * s} fill={C.teal} stroke={C.bg} strokeWidth={3} /> : null}
          {conds ? COND.map(([k, t, [ux, uy]], i) => {
            const q = clamp01((p - 0.1 - i * 0.12) / 0.15);
            return q > 0 ? <text key={k} x={x + ux * w} y={y + uy * h} fill={C.dim} fontFamily={MONO} fontSize={22 * s} opacity={q * (1 - 0.6 * dimOthers)}>{t}</text> : null;
          }) : null}
        </svg>
        {ENDS.map(k => {
          const e = TE.find(t => t[1] === k)!;
          const q = clamp01((p - e[3] + 0.04) / 0.06);
          if (q <= 0) return null;
          const [ex, ey] = trailPt(box, k);
          const isP = k === 'ep';
          const lab = ends[k] !== undefined ? ends[k] : isP ? null : ENDV[k];
          const g = glow * (isP ? 1 : 1);
          if (isP) {
            return (
              <div key={k} style={{position: 'absolute', left: ex + 6 * s, top: ey - 22 * s, opacity: q, display: 'flex', alignItems: 'center', gap: 8}}>
                {panic === 'x' ? <div style={{opacity: panicP, width: 40 * s, height: 40 * s, borderRadius: 99, background: rgba(C.red, 0.2), border: `3px solid ${C.red}`, ...txt(28 * s, 800, C.red), display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: flag ? `0 0 ${24 * flag}px ${C.red}` : undefined}}>✗</div>
                  : panic === null ? <div style={{width: 18 * s, height: 18 * s, borderRadius: 99, background: col(k)}} /> : <div style={{opacity: panicP}}>{panic}</div>}
              </div>
            );
          }
          return (
            <div key={k} style={{position: 'absolute', left: ex + 6 * s, top: ey - 21 * s, opacity: q * (1 - 0.7 * dimOthers), display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 42 * s, height: 42 * s, padding: '0 6px', boxSizing: 'border-box', borderRadius: 10, background: rgba(col(k), 0.16 + 0.3 * g), border: `2.5px solid ${col(k)}`, boxShadow: g ? `0 0 ${22 * g}px ${col(k)}` : undefined, ...txt(26 * s, 700, C.text, true)}}>{lab}</div>
          );
        })}
        {children}
      </div>
    );
  };
export const interpolateColor = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (sh: number) => Math.round(lerp((pa >> sh) & 255, (pb >> sh) & 255, clamp01(t)));
  return `#${[16, 8, 0].map(sh => ch(sh).toString(16).padStart(2, '0')).join('')}`;
};

/** estimate_size as first written (first-steps-v1, src/lib.rs). */
export const EST: string[] = [
  'fn estimate_size(x: u32) -> u32 {', '    if x < 256 {', '        if x < 128 {', '            return 1;', '        } else {', '            return 3;', '        }',
  '    } else if x < 1024 {', '        if x > 1022 {', '            panic!("Oh no, a failing corner case!");', '        } else {', '            return 5;', '        }',
  '    } else {', '        if x < 2048 {', '            return 7;', '        } else {', '            return 9;', '        }', '    }', '}',
];

// ---------------------------------------------------------------- the readout
/** The readout: a dark terminal card where Kani's output prints row by row. */
export const Readout: React.FC<{x: number; y: number; w: number; rows: TRow[]; at?: K; s?: number; out?: K; title?: string}> = ({x, y, w, rows, at = 0, s = 24, out, title = 'kani output'}) => (
  <Term x={x} y={y} w={w} s={s} rows={rows} at={at} out={out} title={title} />
);
/** Rows for one RESULTS: entry. */
export const entry = (n: number, name: string, ok: boolean | 'q', desc: string, at?: K, loc?: string): TRow[] => {
  const st = ok === 'q' ? 'UNDETERMINED' : ok ? 'SUCCESS' : 'FAILURE';
  const col = ok === 'q' ? C.amber : ok ? M.ok : M.bad;
  return [
    {t: `Check ${n}: ${name}`, c: C.text, at},
    {t: `         - Status: ${st}`, c: col, at},
    {t: `         - Description: "${desc}"`, at},
    ...(loc ? [{t: `         - Location: ${loc}`, at}] : []),
  ];
};
export const sumRow = (n: number, of: number, extra = '', at?: K): TRow => ({t: ` ** ${n} of ${of} failed${extra ? ' ' + extra : ''}`, c: n ? M.bad : M.ok, at});
export const verRow = (ok: boolean, at?: K): TRow => ({t: `VERIFICATION:- ${ok ? 'SUCCESSFUL' : 'FAILED'}`, c: ok ? M.ok : M.bad, at});

// ---------------------------------------------------------------- a 32-cell register
export const Register: React.FC<{x: number; y: number; n?: number; cw?: number; h?: number; bits?: (0 | 1)[]; fill?: number; label?: React.ReactNode; strike?: number; c?: string; o?: number; children?: React.ReactNode}> =
  ({x, y, n = 32, cw = 44, h = 56, bits, fill = 0, label, strike = 0, c = C.violet, o = 1, children}) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {label ? <div style={{position: 'absolute', left: 0, top: -44, ...txt(30, 700, C.text, true)}}>{label}</div> : null}
      <div style={{display: 'flex'}}>
        {Array.from({length: n}, (_, i) => (
          <div key={i} style={{width: cw, height: h, boxSizing: 'border-box', border: `2px solid ${rgba(c, 0.6)}`, marginLeft: i ? -2 : 0, background: rgba(c, 0.08 + 0.45 * fill), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(cw * 0.55, 700, C.text, true)}}>{bits ? bits[i] : ''}</div>
        ))}
      </div>
      {strike > 0 ? <div style={{position: 'absolute', left: -10, top: h / 2 - 3, width: (n * (cw - 2) + 20) * strike, height: 6, borderRadius: 3, background: C.red}} /> : null}
      {children}
    </div>
  );

// ---------------------------------------------------------------- the cairn
/** A small cairn of stones: the unwinding assertion at the edge of the search. b: build 0..1. */
export const Cairn: React.FC<{x: number; y: number; b?: number; c?: string; s?: number}> = ({x, y, b = 1, c = C.gold, s = 1}) => {
  const stones = [[0, 0, 34, 16], [-4, -15, 28, 14], [2, -28, 20, 12], [0, -39, 13, 10]];
  return (
    <svg style={{position: 'absolute', left: x - 30 * s, top: y - 60 * s, overflow: 'visible'}} width={60 * s} height={64 * s}>
      {stones.map(([dx, dy, rx, ry], i) => {
        const q = clamp01(b * 4 - i);
        return q > 0 ? <ellipse key={i} cx={(30 + dx) * s} cy={(52 + dy) * s - (1 - q) * 20 * s} rx={rx * s * 0.9} ry={ry * s * 0.6} fill={rgba(c, 0.3)} stroke={c} strokeWidth={3} opacity={q} /> : null;
      })}
    </svg>
  );
};

// ---------------------------------------------------------------- legend keys (S1-1, S11-1)
export const KeyRow: React.FC<{y: number; x?: number; w?: number; sym: React.ReactNode; t: React.ReactNode; o?: number; lit?: number; sub?: React.ReactNode}> = ({y, x = 0, w = 560, sym, t, o = 1, lit = 0, sub}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', alignItems: 'center', gap: 20, opacity: o, padding: '8px 12px', boxSizing: 'border-box', borderRadius: 12, background: lit ? rgba(C.text, 0.07 * lit) : undefined}}>
    <div style={{width: 76, height: 64, flexShrink: 0, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{sym}</div>
    <div>
      <div style={{...txt(32, 700), whiteSpace: 'normal'}}>{t}</div>
      {sub ? <div style={{...txt(24, 500, C.dim), whiteSpace: 'normal'}}>{sub}</div> : null}
    </div>
  </div>
);
/** Symbols used by the legend. */
export const SymFlag: React.FC<{c?: string; s?: number}> = ({c = C.teal, s = 1}) => (
  <svg width={56 * s} height={60 * s} viewBox="0 0 56 60"><line x1={14} y1={4} x2={14} y2={58} stroke={C.text} strokeWidth={4} strokeLinecap="round" /><path d="M16,6 L50,16 L16,28 Z" fill={c} /><ellipse cx={14} cy={57} rx={12} ry={3} fill={rgba(C.text, 0.4)} /></svg>
);
export const SymHatch: React.FC = () => <div style={{width: 60, height: 44, borderRadius: 6, border: `2.5px solid ${C.violet}`, background: `${hatch(C.violet, 0.7, 10)}, ${rgba(C.violet, 0.15)}`}} />;
export const SymCBMC: React.FC = () => (
  <div style={{width: 64, height: 48, borderRadius: 8, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(15, 800, '#e9ecf2', true)}}>CBMC</div>
);
export const SymPins: React.FC = () => (
  <svg width={66} height={60} viewBox="0 0 66 60">
    {[[18, C.green], [46, C.red]].map(([cx, c], i) => <g key={i}><line x1={cx as number} y1={22} x2={cx as number} y2={56} stroke="#d9dde6" strokeWidth={3} /><circle cx={cx as number} cy={16} r={12} fill={c as string} /></g>)}
  </svg>
);

// ---------------------------------------------------------------- the hazard key (S2-2, S11-1)
export const HAZ: {t: React.ReactNode; sym: string}[] = [
  {t: 'panic', sym: '!'}, {t: <>failing {mo('assert!')}</>, sym: '≠'}, {t: 'overflow', sym: '↑'},
  {t: 'division by zero', sym: '÷0'}, {t: 'out of bounds', sym: '[ ]'}, {t: 'bad pointer read', sym: '*'},
];
export const HazSym: React.FC<{sym: string; s?: number; c?: string; on?: number}> = ({sym, s = 46, c = C.amber, on = 1}) => (
  <svg width={s} height={s} viewBox="0 0 46 46" style={{flexShrink: 0}}>
    <path d="M23,3 L44,42 L2,42 Z" fill={rgba(c, 0.15 + 0.2 * on)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <text x={23} y={37} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={800} fontSize={sym.length > 2 ? 11 : sym.length > 1 ? 14 : 18}>{sym}</text>
  </svg>
);

// ---------------------------------------------------------------- acetate overlays (S4-3, S11-1)
/** One transparent acetate sheet, drawn as a skewed card. */
export const Acetate: React.FC<{x: number; y: number; w: number; h: number; c: string; lit?: number; o?: number; children?: React.ReactNode; label?: React.ReactNode}> = ({x, y, w, h, c, lit = 0, o = 1, children, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(c, 0.07 + 0.13 * lit), border: `3px solid ${rgba(c, 0.4 + 0.6 * lit)}`, boxShadow: lit ? `0 0 ${30 * lit}px ${rgba(c, 0.35)}` : undefined}} />
    <div style={{position: 'absolute', inset: 0, padding: '12px 20px', boxSizing: 'border-box'}}>{children}</div>
    {label ? <div style={{position: 'absolute', left: w + 26, top: h / 2 - 20, ...txt(30, 700, c), opacity: 0.4 + 0.6 * lit}}>{label}</div> : null}
  </div>
);

// ---------------------------------------------------------------- the waymarker trail (S7-5, S11-1)
/** A trail with posts: n sections drawn by progress p (0..n), n+1 posts; the last post gold when lastLit. */
export const Waymarks: React.FC<{x: number; y: number; w: number; n?: number; p?: number; lastLit?: number; s?: number; labels?: boolean; sign?: React.ReactNode; first?: React.ReactNode}> = ({x, y, w, n = 10, p = 10, lastLit = 0, s = 1, labels = true, sign, first}) => {
  const step = w / n;
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={w} height={10}>
        <line x1={0} y1={0} x2={step * Math.min(n, p)} y2={0} stroke={rgba(C.text, 0.6)} strokeWidth={4 * s} strokeDasharray={`${10 * s} ${8 * s}`} />
      </svg>
      {Array.from({length: n + 1}, (_, i) => {
        const q = clamp01(p - i + 1);
        if (i > 0 && q <= 0) return null;
        const last = i === n;
        const c = last ? interpolateColor(C.slate, C.gold, lastLit) : C.slate;
        return (
          <div key={i} style={{position: 'absolute', left: i * step - 6 * s, top: -50 * s, opacity: i === 0 ? 1 : q}}>
            <div style={{width: 12 * s, height: 58 * s, borderRadius: 3, background: c, boxShadow: last && lastLit ? `0 0 ${18 * lastLit}px ${C.gold}` : undefined}} />
            <div style={{position: 'absolute', left: -4 * s, top: 0, width: 20 * s, height: 14 * s, borderRadius: 3, background: c}} />
            {labels && i > 0 ? <div style={{position: 'absolute', left: -step / 2 - 4, width: step, top: 66 * s, textAlign: 'center', ...txt(20 * s, 600, C.dim)}}>{i}</div> : null}
          </div>
        );
      })}
      {first ? <div style={{position: 'absolute', left: -20, top: -100 * s, ...txt(24 * s, 700, C.slate)}}>{first}</div> : null}
      {sign ? <div style={{position: 'absolute', left: w - 80, top: -104 * s, ...txt(26 * s, 800, C.gold)}}>{sign}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- the byte-dot panel (S9-1, S11-1)
/** A byte's 256 patterns as a 16 × 16 grid of dots; lit: indexes lit. */
export const ByteDots: React.FC<{x: number; y: number; size?: number; dim?: number; lit?: number[]; litP?: number[]; gone?: number}> = ({x, y, size = 320, dim = 0.35, lit = [], litP = [], gone = 0}) => {
  const g = size / 16;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: size, height: size}}>
      {Array.from({length: 256}, (_, i) => {
        const li = lit.indexOf(i);
        const isLit = li >= 0;
        const lp = isLit ? (litP[li] ?? 1) : 0;
        const keep = isLit || i < 2;
        const o = keep ? 1 : dim * (1 - gone);
        if (o <= 0.01) return null;
        return <div key={i} style={{position: 'absolute', left: (i % 16) * g + g * 0.2, top: Math.floor(i / 16) * g + g * 0.2, width: g * 0.6, height: g * 0.6, borderRadius: 99, background: isLit && lp > 0 ? interpolateColor('#6b7080', C.violet, lp) : '#6b7080', opacity: o, boxShadow: lp > 0 ? `0 0 ${12 * lp}px ${C.violet}` : undefined}} />;
      })}
    </div>
  );
};

/** A tent (S7-6). */
export const Tent: React.FC<{x: number; y: number; c?: string; w?: number}> = ({x, y, c = C.teal, w = 150}) => (
  <svg style={{position: 'absolute', left: x - w / 2, top: y - w * 0.7, overflow: 'visible'}} width={w} height={w * 0.7} viewBox="0 0 150 105">
    <path d="M75,4 L146,102 L4,102 Z" fill={rgba(c, 0.2)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
    <path d="M75,40 L98,102 L52,102 Z" fill={rgba('#0b0c10', 0.8)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
  </svg>
);

/** A row of byte boxes with place values (S2-3). */
export const Box1: React.FC<{w?: number; h?: number; c?: string; dashed?: boolean; bg?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w = 70, h = 70, c = C.blue, dashed, bg = 0.12, children, style}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 10, border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, background: rgba(c, bg), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(Math.min(30, h * 0.42), 700, C.text, true), ...style}}>{children}</div>
);
