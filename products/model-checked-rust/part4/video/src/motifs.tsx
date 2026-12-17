// Write, Measure, Replay: this video's own recurring elements and studio props. Code is the checked code
// (Kani 0.68.0, scratchpad kani/check/part4: screen_sizes, screen_cov, refresher); output lines are as printed.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, rnd, CL, interpolate} from './kit';
import {paintRust} from './kani';
type K = string | number;

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, p))));
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export {CL, interpolate};

// ---------------------------------------------------------------- code
/** The `sizes` crate (screen_sizes/src/lib.rs): estimate_size lines 1–21, average 23–25 (line 24 is `(a + b) / 2`). */
export const SIG = [
  'pub fn estimate_size(x: u32) -> u32 { … }',
  'pub fn average(a: u32, b: u32) -> u32 { … }',
  'pub fn midpoint(a: u32, b: u32) -> u32 { … }',
  'pub fn initial(name: &str) -> Option<char> { … }',
];
export const FN4 = ['estimate_size', 'average', 'midpoint', 'initial'];
/** The refresher harness (refresher.rs). */
export const HARNESS = ['#[kani::proof]', 'fn check_estimate_size() {', '    let x: u32 = kani::any();', '    estimate_size(x);', '}'];
/** The second estimate_size and its harness (screen_cov/src/lib.rs, lines 1–32), assumption x < 4096. */
export const COV = [
  'fn estimate_size(x: u32) -> u32 {',
  '    assert!(x < 4096);',
  '',
  '    if x < 256 {',
  '        if x < 128 {',
  '            return 1;',
  '        } else {',
  '            return 3;',
  '        }',
  '    } else if x < 1024 {',
  '        if x > 1022 {',
  '            return 4;',
  '        } else {',
  '            return 5;',
  '        }',
  '    } else {',
  '        if x < 2048 {',
  '            return 7;',
  '        } else {',
  '            return 9;',
  '        }',
  '    }',
  '}',
  '',
  '#[cfg(kani)]',
  '#[kani::proof]',
  'fn verify_success() {',
  '    let x: u32 = kani::any();',
  '    kani::assume(x < 4096);',
  '    let y = estimate_size(x);',
  '    assert!(y < 10);',
  '}',
];
/** The coverage regions for estimate_size and verify_success (23_screen_cov_4096.out), [l1, c1, l2, c2]. */
export const REGIONS: [number, number, number, number][] = [
  [1, 1, 4, 15], [5, 12, 5, 19], [6, 20, 6, 21], [8, 20, 8, 21], [10, 15, 10, 23], [11, 12, 11, 20],
  [12, 20, 12, 21], [14, 20, 14, 21], [17, 12, 17, 20], [18, 20, 18, 21], [20, 20, 20, 21], [23, 1, 23, 2],
];

// ---------------------------------------------------------------- text helpers
/** A caption line, placed absolutely. */
export const Cap: React.FC<{at: K; d?: number; out?: K; y?: number; x?: number; w?: number; c?: string; s?: number; center?: boolean; w8?: number; children?: React.ReactNode}> =
  ({at, d = 0, out, y = 930, x = 100, w = 1720, c = C.text, s = 34, center, w8 = 700, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from="fade"><T s={s} w={w8} c={c} center={center}>{children}</T></In>
  );

/** Plain mono text at a point, with an explicit colour. */
export const Mono: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, s = 24, c = C.text, w = 500, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: w, color: c, whiteSpace: 'pre', ...style}}>{children}</div>
);

/** A line that types itself in after its key; `from` characters are already there. */
export const Typed: React.FC<{t: string; at: K; d?: number; from?: number; cps?: number; c?: string}> = ({t, at, d = 0, from = 0, cps = 40, c}) => {
  const S = useS();
  const n = t.length - from;
  const p = S.lin(at, Math.max(6, (n / cps) * 30), d);
  const shown = S.on(at, d) ? from + Math.round(n * p) : from;
  return <span style={{color: c}}>{t.slice(0, shown)}</span>;
};

/** A one-command shell panel: `$ ` + text that types in, plus extra text typed later (appended flags). */
export const Shell: React.FC<{x: number; y: number; w?: number; s?: number; parts: {t: string; at: K; d?: number; c?: string; lock?: boolean | K; hl?: K; hc?: string; ul?: K}[]; at?: K; out?: K; title?: string; rows?: {t: string; at: K; c?: string; w?: number}[]}> =
  ({x, y, w, s = 26, parts, at = 0, out, title = 'terminal', rows = []}) => {
    const S = useS();
    return (
      <In at={at} out={out} x={x} y={y} w={w}>
        <div style={{boxSizing: 'border-box', borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', display: 'inline-block', minWidth: w ? '100%' : undefined}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: `${s * 0.25}px ${s * 0.6}px`, background: C.panel, borderBottom: `1px solid ${C.line}`}}>
            {[C.red, C.amber, C.green].map((c, i) => <div key={i} style={{width: s * 0.4, height: s * 0.4, borderRadius: 99, background: rgba(c, 0.7)}} />)}
            <div style={{fontFamily: MONO, fontSize: s * 0.62, color: C.dim, marginLeft: 8}}>{title}</div>
          </div>
          <div style={{padding: `${s * 0.45}px ${s * 0.7}px`}}>
            <div style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, display: 'flex', alignItems: 'center'}}>
              <span style={{color: C.green}}>$ </span>
              {parts.map((p, i) => {
                if (!S.on(p.at, p.d || 0)) return null;
                const n = p.t.length, pr = S.lin(p.at, Math.max(6, n * 0.8), p.d || 0);
                const done = pr >= 1;
                return (
                  <React.Fragment key={i}>
                    <span style={{color: p.c || C.text, background: p.hl !== undefined && S.on(p.hl) ? rgba(p.hc || C.gold, 0.22 * S.lin(p.hl, 8)) : undefined, borderRadius: 4, textDecoration: p.ul !== undefined && S.on(p.ul) ? `underline ${p.hc || C.gold} 3px` : undefined, textUnderlineOffset: 6}}>{p.t.slice(0, Math.round(n * pr))}</span>
                    {p.lock !== undefined && p.lock !== false && done && (p.lock === true || S.on(p.lock as K)) ? <span style={{display: 'inline-block', position: 'relative', width: s * 1.1, height: s}}><LockIcon s={s * 0.9} /></span> : null}
                  </React.Fragment>
                );
              })}
            </div>
            {rows.map((r, i) => S.on(r.at) ? <div key={i} style={{fontFamily: MONO, fontSize: s * 0.9, lineHeight: 1.45, whiteSpace: 'pre', color: r.c || '#c9ced8', fontWeight: r.w, opacity: S.lin(r.at, 8)}}>{r.t}</div> : null)}
          </div>
        </div>
      </In>
    );
  };

/** The orange padlock as an inline icon (open 0..1 lifts the shackle). */
export const LockIcon: React.FC<{s?: number; open?: number; c?: string; style?: React.CSSProperties}> = ({s = 28, open = 0, c = C.orange, style}) => (
  <svg width={s} height={s * 1.2} style={{position: 'absolute', left: s * 0.1, top: -s * 0.05, overflow: 'visible', ...style}}>
    <path d={`M${s * 0.25},${s * 0.55} V${s * 0.35} A${s * 0.25},${s * 0.25} 0 0 1 ${s * 0.75},${s * 0.35} V${s * 0.55}`} fill="none" stroke={c} strokeWidth={s * 0.11} transform={`translate(${open * s * 0.25} ${-open * s * 0.22})`} />
    <rect x={s * 0.1} y={s * 0.52} width={s * 0.8} height={s * 0.6} rx={s * 0.1} fill={c} />
    <circle cx={s / 2} cy={s * 0.8} r={s * 0.08} fill={C.bg} />
  </svg>
);

// ---------------------------------------------------------------- Kani tables
/** Colour for a table cell: verdict words take their result colour. */
const cellColour = (t: string) => /^Success/.test(t.trim()) ? C.green : /^Failure/.test(t.trim()) ? C.red : undefined;
export type KRow = {c: string[]; at?: K; d?: number; out?: K; dim?: K; hl?: K; hc?: string; y?: number; head?: boolean};
/** A Kani table, rows as printed (`| a | b |`), columns padded to the widest cell. y offsets let rows move. */
export const KTab: React.FC<{x: number; y: number; rows: KRow[]; s?: number; lh?: number; widths?: number[]; cellStyle?: (r: number, c: number) => React.CSSProperties | undefined; cellNode?: (r: number, c: number, t: string) => React.ReactNode}> =
  ({x, y, rows, s = 24, lh = 1.6, widths, cellStyle, cellNode}) => {
    const S = useS();
    const n = Math.max(...rows.map(r => r.c.length));
    const wd = widths || Array.from({length: n}, (_, i) => Math.max(...rows.map(r => (r.c[i] || '').length)));
    const H = s * lh;
    return (
      <>
        {rows.map((r, i) => {
          if (r.at !== undefined && !S.on(r.at, r.d || 0)) return null;
          const o = (r.at === undefined ? 1 : S.lin(r.at, 8, r.d || 0)) * (r.out === undefined ? 1 : 1 - S.lin(r.out, 8)) * (r.dim === undefined ? 1 : 1 - 0.6 * S.lin(r.dim, 10));
          const lit = r.hl !== undefined && S.on(r.hl) ? S.lin(r.hl, 8) : 0;
          const top = y + (r.y !== undefined ? r.y : i * H);
          return (
            <div key={i} style={{position: 'absolute', left: x, top, height: H, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: r.head ? C.dim : '#c9ced8', opacity: o, background: lit ? rgba(r.hc || C.gold, 0.16 * lit) : undefined, borderRadius: 6}}>
              {r.c.map((t, k) => {
                const pad = t.padEnd(wd[k]);
                const col = r.head ? C.dim : cellColour(t);
                return (
                  <React.Fragment key={k}>
                    <span style={{color: rgba(C.dim, 0.7)}}>{'| '}</span>
                    <span style={{color: col || (r.head ? C.dim : '#d9dde5'), fontWeight: col ? 700 : 500, ...(cellStyle ? cellStyle(i, k) : {})}}>{cellNode ? cellNode(i, k, pad) : pad}</span>
                    <span>{' '}</span>
                  </React.Fragment>
                );
              })}
              <span style={{color: rgba(C.dim, 0.7)}}>|</span>
            </div>
          );
        })}
      </>
    );
  };
/** Width in px of n mono characters at size s. */
export const cw = (n: number, s: number) => n * s * 0.6;

// ---------------------------------------------------------------- the input cloud
/** The lilac input cloud: a field of dots in a box. p: how much of it is drawn; cut: fraction past which dots
    go grey (an assumption); drop: how far the cut-off part has fallen away (0..1). */
export const Cloud: React.FC<{x: number; y: number; w: number; h: number; n?: number; p?: number; seed?: string; cut?: number; cutP?: number; drop?: number; r?: number; red?: number; redP?: number; drift?: boolean}> =
  ({x, y, w, h, n = 90, p = 1, seed = 'c', cut, cutP = 1, drop = 0, r = 6, red, redP = 0, drift = true}) => {
    const S = useS();
    if (p <= 0) return null;
    return (
      <g>
        {Array.from({length: n}, (_, i) => {
          const fx = rnd(seed + 'x' + i), fy = rnd(seed + 'y' + i);
          const t = interpolate(p, [i / n * 0.7, i / n * 0.7 + 0.3], [0, 1], CL);
          if (t <= 0) return null;
          const wob = drift ? Math.sin(S.f / 20 + i) * 2 : 0;
          const past = cut !== undefined && fx > cut;
          const isRed = red === i;
          const col = isRed && redP > 0 ? C.red : past ? (cutP > 0 ? C.slate : C.violet) : C.violet;
          const op = past ? (1 - drop) * (1 - 0.5 * cutP) : 1;
          const dy = past ? drop * 160 : 0;
          return <circle key={i} cx={x + fx * w} cy={y + fy * h + wob + dy} r={(isRed ? r * (1 + 0.6 * redP) : r) * t} fill={col} opacity={op * (0.55 + 0.45 * rnd(seed + 'o' + i))} />;
        })}
      </g>
    );
  };

// ---------------------------------------------------------------- the three transport buttons
/** The transport panel: ● Write (red when lit), a level-meter needle for Measure, ▶ Replay (green when lit).
    w, m, r are 0..1 lit amounts; locks 0..1 shows a padlock on each; label shows the names under them. */
export const Transport: React.FC<{x: number; y: number; sc?: number; w?: number; m?: number; r?: number; locks?: number; label?: boolean; o?: number}> = ({x, y, sc = 1, w = 0, m = 0, r = 0, locks = 0, label, o = 1}) => {
  const B = 150 * sc, gap = 60 * sc;
  const btn = (i: number, lit: number, col: string, child: React.ReactNode, name: string) => (
    <div key={i} style={{position: 'absolute', left: i * (B + gap), top: 0, width: B, height: B}}>
      <div style={{width: B, height: B, boxSizing: 'border-box', borderRadius: 22 * sc, background: `linear-gradient(180deg, #3d434f, #2b3039)`, border: `${3 * sc}px solid ${rgba(lit > 0.05 ? col : C.slate, 0.5 + 0.5 * lit)}`, boxShadow: lit > 0.05 ? `0 0 ${40 * sc * lit}px ${rgba(col, 0.5 * lit)}, 0 12px 30px rgba(0,0,0,0.5)` : '0 12px 30px rgba(0,0,0,0.5)', position: 'relative'}}>
        {child}
      </div>
      {locks > 0 ? <div style={{position: 'absolute', left: B - 26 * sc, top: -24 * sc, width: 40 * sc, height: 48 * sc, opacity: locks, transform: `translateY(${(1 - locks) * -20}px)`}}><LockIcon s={40 * sc} /></div> : null}
      {label ? <div style={{position: 'absolute', left: -20, right: -20, top: B + 10 * sc, textAlign: 'center', fontFamily: FONT, fontSize: 24 * sc, fontWeight: 700, color: lit > 0.5 ? col : C.dim, letterSpacing: 1}}>{name}</div> : null}
    </div>
  );
  const ang = -60 + 100 * m;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 3 * B + 2 * gap, height: B, opacity: o}}>
      {btn(0, w, C.red, <div style={{position: 'absolute', left: B * 0.28, top: B * 0.28, width: B * 0.44, height: B * 0.44, borderRadius: 999, background: w > 0.05 ? mixHex('#5a3a3a', C.red, w) : '#5a3a3a', boxShadow: w > 0.3 ? `0 0 ${24 * sc}px ${C.red}` : undefined}} />, 'write')}
      {btn(1, m, C.gold, (
        <svg width={B} height={B} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M${B * 0.2},${B * 0.68} A${B * 0.32},${B * 0.32} 0 0 1 ${B * 0.8},${B * 0.68}`} fill="none" stroke={rgba(C.text, 0.35)} strokeWidth={4 * sc} />
          <path d={`M${B * 0.66},${B * 0.42} A${B * 0.32},${B * 0.32} 0 0 1 ${B * 0.8},${B * 0.68}`} fill="none" stroke={rgba(C.red, 0.7)} strokeWidth={4 * sc} />
          <line x1={B / 2} y1={B * 0.72} x2={B / 2 + Math.sin(ang * Math.PI / 180) * B * 0.34} y2={B * 0.72 - Math.cos(ang * Math.PI / 180) * B * 0.34} stroke={m > 0.05 ? C.gold : C.slate} strokeWidth={5 * sc} strokeLinecap="round" />
          <circle cx={B / 2} cy={B * 0.72} r={7 * sc} fill={m > 0.05 ? C.gold : C.slate} />
        </svg>
      ), 'measure')}
      {btn(2, r, C.green, <svg width={B} height={B} style={{position: 'absolute', left: 0, top: 0}}><polygon points={`${B * 0.38},${B * 0.28} ${B * 0.38},${B * 0.72} ${B * 0.74},${B * 0.5}`} fill={r > 0.05 ? mixHex('#3a5a48', C.green, r) : '#3a5a48'} /></svg>, 'replay')}
    </div>
  );
};

/** Mixes two hex colours. */
export const mixHex = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp01(t)));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
};

/** A light that goes on (0..1), with a small glow. */
export const Lamp: React.FC<{x: number; y: number; r?: number; on?: number; c?: string; off?: string}> = ({x, y, r = 12, on = 0, c = C.green, off = '#2a2f38'}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: 99, background: on > 0.02 ? mixHex(off, c, on) : off, border: `2px solid ${rgba(C.slate, 0.6)}`, boxShadow: on > 0.3 ? `0 0 ${r * 1.6 * on}px ${c}` : undefined}} />
);

/** A bordered tag of text that appears on a key. */
export const Note: React.FC<{x: number; y: number; at: K; d?: number; out?: K; c?: string; s?: number; mono?: boolean; w?: number; from?: any; dim?: K; children?: React.ReactNode}> = ({x, y, at, d = 0, out, c = C.dim, s = 28, mono, w, from = 'fade', dim, children}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from={from} dim={dim}>
    <div style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.55}px`, borderRadius: 10, border: `2px solid ${rgba(c, 0.7)}`, background: rgba(c, 0.1), fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre'}}>{children}</div>
  </In>
);

/** One line of Rust, coloured, placed absolutely. */
export const RustLine: React.FC<{x: number; y: number; t: string; s?: number; o?: number}> = ({x, y, t, s = 26, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text, opacity: o}}>{paintRust(t, 'rl')}</div>
);

/** A seven-segment-ish counter: digits in a dark window. */
export const Counter: React.FC<{x: number; y: number; v: string; s?: number; c?: string; label?: string; roll?: number}> = ({x, y, v, s = 48, c = C.gold, label, roll = 0}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <div style={{display: 'flex', gap: 4, padding: 6, background: '#0b0c10', border: `3px solid ${C.slate}`, borderRadius: 10}}>
      {v.split('').map((ch, i) => (
        <div key={i} style={{width: s * 0.75, height: s * 1.25, borderRadius: 6, background: '#1a1d24', overflow: 'hidden', position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: (s * 0.12) - roll * s * 1.25 * ((i + 1) % 2), textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: c}}>{ch}</div>
        </div>
      ))}
    </div>
    {label ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginTop: 6, textAlign: 'center', letterSpacing: 1}}>{label}</div> : null}
  </div>
);

// ---------------------------------------------------------------- a numbered code panel (coverage scenes)
export type NHL = {line: number; at: K; c?: string; until?: K};
/** Code with line numbers in the gutter. Geometry: column c (1-based) of line l sits at
    x + NC.pad + (c - 1) * s * 0.6, top y + NC.top + (l - first) * s * 1.45. */
export const NC = {pad: 0, top: 0};
export const ncGeom = (x: number, y: number, s: number, first = 1) => {
  const gut = s * 0.6 * 3 + 30;
  const top = s * 0.5;
  return {col: (c: number) => x + 2 + gut + (c - 1) * s * 0.6, line: (l: number) => y + 2 + top + (l - first) * s * 1.45, lh: s * 1.45, cw: s * 0.6, gut};
};
export const NumCode: React.FC<{x: number; y: number; w: number; s?: number; lines: string[]; first?: number; hl?: NHL[]; at?: K; mode?: (l: number) => string | undefined; lineNode?: (l: number, t: string) => React.ReactNode; dimAll?: number}> =
  ({x, y, w, s = 22, lines, first = 1, hl = [], at = 0, mode, lineNode, dimAll = 0}) => {
    const S = useS();
    const g = ncGeom(x, y, s, first);
    return (
      <In at={at} x={x} y={y} w={w} from="fade">
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, padding: `${s * 0.5}px 0`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
          {lines.map((t, i) => {
            const l = first + i;
            const h = hl.filter(q => q.line === l && S.on(q.at) && (q.until === undefined || !S.on(q.until))).pop();
            const hp = h ? S.lin(h.at, 8) : 0;
            const m = mode ? mode(l) : undefined;
            return (
              <div key={i} style={{position: 'relative', height: g.lh, display: 'flex', alignItems: 'center', background: h ? rgba(h.c || C.gold, 0.16 * hp) : undefined, opacity: 1 - 0.5 * dimAll}}>
                {m ? <div style={{position: 'absolute', left: 4, top: g.lh * 0.15, width: 4, height: g.lh * 0.7, borderRadius: 2, background: m}} /> : null}
                <div style={{width: g.gut - 16, textAlign: 'right', paddingRight: 16, fontFamily: MONO, fontSize: s * 0.85, color: rgba(C.dim, 0.7)}}>{l}</div>
                <div style={{fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text}}>{lineNode ? lineNode(l, t) : paintRust(t || ' ', 'n' + i)}</div>
              </div>
            );
          })}
        </div>
      </In>
    );
  };
