// Read the Verdict: this video's own recurring elements and world devices (an air-traffic control tower).
// The strip bay and its flight strips, the verdict readout, the lilac cloud, radar scopes, the holding
// pattern, the altitude tape, the taxiway, the waypoint, and the real code of the running examples.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, rnd, CL} from './kit';
type K = string | number;

export const ROSE = '#ee8fd8';
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export {CL, interpolate};

/** Text style shorthand. */
export const txt = (s: number, w: number, c: string, mono?: boolean): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25});

// ---------------------------------------------------------------- the running examples (real code)
export const ROUND_UP = [
  '/// Round `x` up to the next multiple of `align`.',
  'fn round_up(x: u32, align: u32) -> u32 {',
  '    (x + align - 1) / align * align',
  '}',
];
export const TEST = [
  '#[test]',
  'fn rounds_up() {',
  '    assert_eq!(round_up(10, 8), 16);',
  '    assert_eq!(round_up(16, 8), 16);',
  '}',
];
export const HARN = [
  '#[kani::proof]',
  'fn check_round_up() {',
  '    let x: u32 = kani::any();',
  '    let align: u32 = kani::any();',
  '    let r = round_up(x, align);',
  '    assert!(r >= x);',
  '}',
];
export const ROUND_UP_OPT = [
  'fn round_up(x: u32, align: u32) -> Option<u32> {',
  '    if align == 0 {',
  '        return None;',
  '    }',
  '    Some(x.checked_add(align - 1)? / align * align)',
  '}',
];
export const HARN_OPT = [
  '#[kani::proof]',
  'fn check_round_up() {',
  '    let x: u32 = kani::any();',
  '    let align: u32 = kani::any();',
  '    if let Some(r) = round_up(x, align) {',
  '        assert!(r >= x);',
  '        assert!(r - x < align);',
  '    }',
  '}',
];
export const ROUND_UP_BUG = [
  'fn round_up(x: u32, align: u32) -> u32 {',
  '    (x + align - 1) / align * align',
  '}',
];
export const SMALL = [
  '#[kani::proof]',
  'fn check_round_up_small() {',
  '    let x: u32 = kani::any();',
  '    let align: u32 = kani::any();',
  '    kani::assume(align > 0 && align < 8);',
  '    kani::assume(x < 100 && x > 1000);',
  '    let r = round_up(x, align);',
  '    assert!(r >= x);',
  '}',
];

// ---------------------------------------------------------------- code-card geometry
/** Where things sit in a kani CodeCard placed at (x, y): line tops and column lefts. */
export const geo = (x: number, y: number, s: number, gut = false, title = false) => {
  const th = title ? s * 0.72 * 1.32 + s * 0.68 + 1 : 0;
  const lh = s * 1.45, padL = gut ? s * 1.1 : s * 0.8;
  return {
    lh, cw: s * 0.6,
    top: (i: number) => y + 2 + th + s * 0.5 + i * lh,
    mid: (i: number) => y + 2 + th + s * 0.5 + i * lh + lh / 2,
    col: (c: number) => x + 2 + padL + c * s * 0.6,
  };
};

// ---------------------------------------------------------------- statuses and flight strips
export type St = 'ok' | 'bad' | 'unr' | 'und' | 'sat' | 'unsat';
export const ST: Record<St, {c: string; t: string; mk: string}> = {
  ok: {c: C.green, t: 'SUCCESS', mk: '✓'}, bad: {c: C.red, t: 'FAILURE', mk: '✗'},
  unr: {c: C.amber, t: 'UNREACHABLE', mk: '?'}, und: {c: C.amber, t: 'UNDETERMINED', mk: '?'},
  sat: {c: C.green, t: 'SATISFIED', mk: '✓'}, unsat: {c: C.red, t: 'UNSATISFIABLE', mk: '✗'},
};

/** A status mark: a small ring with ✓, ✗ or ?, and optionally the status word. */
export const StMark: React.FC<{st: St; s?: number; word?: boolean; p?: number}> = ({st, s = 26, word = true, p = 1}) => {
  const d = ST[st];
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap: s * 0.35, opacity: p, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>
      <span style={{width: s * 1.25, height: s * 1.25, borderRadius: 99, border: `${Math.max(2, s * 0.1)}px solid ${d.c}`, background: rgba(d.c, 0.15), display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: s * 0.85, color: d.c, boxSizing: 'border-box'}}>{d.mk}</span>
      {word ? <span style={{fontFamily: MONO, fontWeight: 700, fontSize: s, color: d.c}}>{d.t}</span> : null}
    </span>
  );
};

/** One check drawn as a slim flight strip: name, status at the right, description under. edge: a coloured
    left edge (teal for the harness's own assert). one: a single-row strip. */
export const StripBody: React.FC<{w: number; name: string; desc?: string; st?: St | null; stP?: number; edge?: string; s?: number; one?: boolean; glow?: number; tag?: React.ReactNode; descC?: string}> =
  ({w, name, desc, st, stP = 1, edge, s = 24, one, glow = 0, tag, descC}) => {
    const col = st ? ST[st].c : C.slate;
    const eC = edge || (st && stP > 0.5 ? col : C.slate);
    return (
      <div style={{position: 'relative', width: w, boxSizing: 'border-box', borderRadius: 8, background: `linear-gradient(180deg, #2a303b, #232833)`, border: `2px solid ${rgba(st && stP > 0.5 ? col : C.slate, 0.35 + 0.5 * glow)}`, boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${rgba(edge || col, 0.55 * glow)}` : '0 8px 20px rgba(0,0,0,0.35)', padding: `${s * 0.32}px ${s * 0.6}px ${s * 0.32}px ${s * 0.9}px`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: s * 0.38, background: eC}} />
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18, minWidth: 0}}>
            <span style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{name}</span>
            {one && desc ? <span style={{fontFamily: MONO, fontSize: s * 0.92, color: descC || C.dim, whiteSpace: 'nowrap'}}>{`"${desc}"`}</span> : null}
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            {tag}
            {st && stP > 0 ? <StMark st={st} s={s * 0.9} p={stP} /> : null}
          </div>
        </div>
        {!one && desc ? <div style={{fontFamily: MONO, fontSize: s * 0.9, color: descC || C.dim, whiteSpace: 'nowrap', marginTop: 2}}>{`"${desc}"`}</div> : null}
      </div>
    );
  };

/** A strip placed on the frame, sliding in on a key, its status arriving on stAt. */
export const FStrip: React.FC<{x: number; y: number; w: number; name: string; desc?: string; st?: St; stAt?: K; at?: K; d?: number; out?: K; dim?: K; edge?: string; s?: number; one?: boolean; glow?: number; from?: any; tag?: React.ReactNode}> =
  ({x, y, w, name, desc, st, stAt, at = 0, d = 0, out, dim, edge, s = 24, one, glow, from = 'right', tag}) => {
    const S = useS();
    const shown = st && (stAt === undefined || S.on(stAt));
    const p = shown ? (stAt === undefined ? 1 : S.sp(stAt)) : 0;
    return (
      <In at={at} d={d} out={out} dim={dim} x={x} y={y} w={w} from={from}>
        <StripBody w={w} name={name} desc={desc} st={shown ? st : null} stP={p} edge={edge} s={s} one={one} glow={glow} tag={tag} />
      </In>
    );
  };

/** The strip bay: a slim rack at the side of the screen, labelled. */
export const Bay: React.FC<{x: number; y: number; w: number; h: number; at?: K; out?: K; label?: string; o?: number}> = ({x, y, w, h, at = 0, out, label = 'checks', o = 1}) => (
  <In at={at} out={out} x={x} y={y} w={w} h={h} from="fade">
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.4)}`, background: `repeating-linear-gradient(180deg, ${rgba(C.slate, 0.05)} 0 2px, transparent 2px 44px), ${rgba('#0b0d12', 0.6)}`, opacity: o}} />
    <div style={{position: 'absolute', left: 22, top: -18, padding: '0 10px', background: C.bg, borderRadius: 6, ...txt(22, 800, C.slate), letterSpacing: 2, textTransform: 'uppercase', opacity: o}}>{label}</div>
  </In>
);

// ---------------------------------------------------------------- the verdict readout
/** The one-line verdict display. sum: summary lines above the verdict, each with its colour. */
export const Readout: React.FC<{x: number; y: number; w?: number; state: 'ok' | 'bad' | 'off'; s?: number; at?: K; d?: number; out?: K; sum?: {t: string; c?: string; o?: number}[]; glow?: number; from?: any; o?: number}> =
  ({x, y, w, state, s = 30, at = 0, d = 0, out, sum = [], glow = 0, from = 'up', o = 1}) => {
    const col = state === 'ok' ? C.green : state === 'bad' ? C.red : C.dim;
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
        <div style={{display: 'inline-block', boxSizing: 'border-box', minWidth: w, borderRadius: 12, background: '#07080b', border: `3px solid ${C.slate}`, padding: `${s * 0.35}px ${s * 0.7}px`, boxShadow: `inset 0 0 18px rgba(0,0,0,0.9)${glow > 0 ? `, 0 0 ${30 * glow}px ${rgba(col, 0.6 * glow)}` : ''}`, opacity: o}}>
          {sum.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s * 0.82, fontWeight: 700, color: l.c || C.text, whiteSpace: 'pre', opacity: l.o ?? 1, lineHeight: 1.4}}>{l.t}</div>)}
          <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: col, whiteSpace: 'pre', textShadow: state === 'off' ? undefined : `0 0 12px ${rgba(col, 0.6)}`, lineHeight: 1.35}}>
            {state === 'off' ? 'VERIFICATION:- ' : `VERIFICATION:- ${state === 'ok' ? 'SUCCESSFUL' : 'FAILED'}`}
          </div>
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- the lilac cloud
/** A cloud of possible inputs: lilac dots scattered in an ellipse. */
export const Cloud: React.FC<{cx: number; cy: number; rx: number; ry: number; n?: number; seed?: string; o?: number; r?: number}> = ({cx, cy, rx, ry, n = 60, seed = 'c', o = 1, r = 6}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
    <ellipse cx={cx} cy={cy} rx={rx * 1.08} ry={ry * 1.08} fill={rgba(C.violet, 0.1 * o)} stroke={rgba(C.violet, 0.35 * o)} strokeWidth={2} strokeDasharray="5 7" />
    {Array.from({length: n}, (_, i) => {
      const a = rnd(seed + 'a' + i) * Math.PI * 2, d = Math.sqrt(rnd(seed + 'd' + i));
      return <circle key={i} cx={cx + Math.cos(a) * d * rx} cy={cy + Math.sin(a) * d * ry} r={r * (0.6 + 0.5 * rnd(seed + 'r' + i))} fill={C.violet} opacity={o * (0.55 + 0.45 * rnd(seed + 'o' + i))} />;
    })}
  </svg>
);

// ---------------------------------------------------------------- radar scope (SVG)
/** A radar scope: dark disc, faint slate rim, range rings. sweep: the sweep line's angle in degrees (null: none). */
export const Scope: React.FC<{cx: number; cy: number; r: number; o?: number; sweep?: number | null; sweepC?: string; children?: React.ReactNode; dim?: number}> = ({cx, cy, r, o = 1, sweep = null, sweepC = C.slate, children, dim = 0}) => {
  const rad = (a: number) => (a * Math.PI) / 180;
  return (
    <g opacity={o}>
      <circle cx={cx} cy={cy} r={r} fill="#0c1016" stroke={rgba(C.slate, 0.55)} strokeWidth={4} />
      {[0.33, 0.66].map(k => <circle key={k} cx={cx} cy={cy} r={r * k} fill="none" stroke={rgba(C.slate, 0.18)} strokeWidth={2} strokeDasharray="4 8" />)}
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={rgba(C.slate, 0.12)} strokeWidth={2} />
      <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke={rgba(C.slate, 0.12)} strokeWidth={2} />
      {sweep !== null ? (
        <g>
          {Array.from({length: 10}, (_, k) => {
            const a0 = rad(sweep - (k + 1) * 3), a1 = rad(sweep - k * 3);
            return <path key={k} d={`M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 0 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z`} fill={rgba(sweepC, 0.2 * (1 - k / 10))} />;
          })}
          <line x1={cx} y1={cy} x2={cx + Math.cos(rad(sweep)) * r} y2={cy + Math.sin(rad(sweep)) * r} stroke={sweepC} strokeWidth={4} strokeLinecap="round" />
        </g>
      ) : null}
      {children}
      {dim > 0 ? <circle cx={cx} cy={cy} r={r + 3} fill={rgba(C.bg, 0.75 * dim)} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the holding pattern (SVG)
/** A racetrack point at parameter u (0..1 = one lap), for a track of w × h centred on (cx, cy). */
export const racetrack = (cx: number, cy: number, w: number, h: number, u: number) => {
  const r = h / 2, L = w - h, per = 2 * L + Math.PI * h;
  let d = (((u % 1) + 1) % 1) * per;
  if (d < L) return [cx - L / 2 + d, cy - r];
  d -= L;
  if (d < Math.PI * r) { const a = -Math.PI / 2 + d / r; return [cx + L / 2 + Math.cos(a) * r, cy + Math.sin(a) * r]; }
  d -= Math.PI * r;
  if (d < L) return [cx + L / 2 - d, cy + r];
  d -= L;
  const a = Math.PI / 2 + d / r;
  return [cx - L / 2 + Math.cos(a) * r, cy + Math.sin(a) * r];
};
/** The holding pattern: a racetrack, a blip at lap position u, gold lap ticks, an amber flag (0..1), a check. */
export const Hold: React.FC<{cx: number; cy: number; w?: number; h?: number; u?: number | null; ticks?: number; flag?: number; check?: 'grey' | 'green' | null; o?: number; count?: string | null}> =
  ({cx, cy, w = 220, h = 90, u = null, ticks = 0, flag = 0, check = null, o = 1, count = null}) => {
    const r = h / 2, L = w - h;
    const path = `M${cx - L / 2},${cy - r} H${cx + L / 2} A${r},${r} 0 0 1 ${cx + L / 2},${cy + r} H${cx - L / 2} A${r},${r} 0 0 1 ${cx - L / 2},${cy - r} Z`;
    const p = u === null ? null : racetrack(cx, cy, w, h, u);
    const tx = cx + w / 2 + 26;
    return (
      <g opacity={o}>
        <path d={path} fill="none" stroke={rgba(C.gold, 0.7)} strokeWidth={3} strokeDasharray="10 8" />
        <circle cx={cx - L / 2} cy={cy - r} r={7} fill={C.gold} />
        {p ? <g><circle cx={p[0]} cy={p[1]} r={16} fill={rgba(C.violet, 0.25)} /><circle cx={p[0]} cy={p[1]} r={9} fill={C.violet} /></g> : null}
        {Array.from({length: ticks}, (_, i) => <rect key={i} x={tx + i * 22} y={cy - 18} width={9} height={36} rx={3} fill={C.gold} />)}
        {count !== null ? <text x={tx} y={cy + 12} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={32}>{count}</text> : null}
        {flag > 0 ? (
          <g transform={`translate(${tx + Math.max(ticks, 1) * 22 + 14 + (count ? 70 : 0)}, ${cy + 22})`}>
            <line x1={0} y1={0} x2={0} y2={-62 * flag} stroke={C.amber} strokeWidth={4} />
            <path d={`M0,${-62 * flag} l34,10 l-34,10 Z`} fill={C.amber} opacity={flag} />
          </g>
        ) : null}
        {check ? (
          <g transform={`translate(${tx + 120}, ${cy})`}>
            <circle r={20} fill={rgba(check === 'green' ? C.green : C.slate, 0.15)} stroke={check === 'green' ? C.green : rgba(C.slate, 0.7)} strokeWidth={3} />
            <path d="M-9,1 L-3,8 L10,-7" fill="none" stroke={check === 'green' ? C.green : rgba(C.slate, 0.7)} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}
      </g>
    );
  };

// ---------------------------------------------------------------- the altitude tape
/** Where a u32 value sits on the tape, as a fraction from the bottom (piecewise, for reading, not to scale). */
export const tapeF = (v: number) => {
  const P: [number, number][] = [[0, 0], [100, 0.18], [1000, 0.36], [1000000, 0.62], [4294967295, 1]];
  for (let i = 1; i < P.length; i++) if (v <= P[i][0]) return lerp(P[i - 1][1], P[i][1], (v - P[i - 1][0]) / (P[i][0] - P[i - 1][0]));
  return 1;
};
/** The altitude tape of x values. lilac: ranges of fill [lo, hi, opacity]; bands: gold bands [lo, hi, progress, dx].
    marks: show the scale labels. */
export const AltTape: React.FC<{x: number; y: number; w?: number; h: number; lilac?: [number, number, number][]; bands?: [number, number, number, number, string?][]; marks?: boolean; s?: number; label?: boolean; o?: number}> =
  ({x, y, w = 70, h, lilac = [], bands = [], marks = true, s = 22, label = true, o = 1}) => {
    const Y = (v: number) => y + h - tapeF(v) * h;
    const M = [[0, '0'], [100, '100'], [1000, '1000'], [1000000, '1000000'], [4294967295, '4294967295']] as [number, string][];
    return (
      <g opacity={o}>
        <rect x={x} y={y} width={w} height={h} rx={8} fill="#0c1016" stroke={rgba(C.slate, 0.6)} strokeWidth={3} />
        {lilac.map(([lo, hi, op], i) => op > 0 ? <rect key={i} x={x + 4} y={Y(hi)} width={w - 8} height={Math.max(0, Y(lo) - Y(hi))} rx={4} fill={rgba(C.violet, 0.75 * op)} /> : null)}
        {marks ? M.map(([v, t]) => (
          <g key={t}>
            <line x1={x - 12} y1={Y(v)} x2={x} y2={Y(v)} stroke={C.dim} strokeWidth={2.5} />
            <text x={x - 18} y={Y(v) + s * 0.35} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={s}>{t}</text>
          </g>
        )) : null}
        {bands.map(([lo, hi, p, dx, t], i) => p > 0 ? (
          <g key={'b' + i} opacity={clamp01(p * 1.5)}>
            <rect x={x + w + 14 + dx} y={Y(hi)} width={26} height={Math.max(2, (Y(lo) - Y(hi)) * p)} rx={5} fill={rgba(C.gold, 0.85)} />
            {t ? <text x={x + w + 52 + dx} y={(Y(hi) + Math.min(Y(lo), Y(hi) + (Y(lo) - Y(hi)) * p)) / 2 + s * 0.4} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={s + 2}>{t}</text> : null}
          </g>
        ) : null)}
        {label ? <text x={x + w / 2} y={y + h + s + 14} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={s + 2}>x: u32</text> : null}
      </g>
    );
  };

// ---------------------------------------------------------------- taxiway (miniature, for callbacks)
/** The S4-2 taxiway in small: a main taxiway, a side taxiway to the assert with a stop bar (stop 0..1, dashed 0..1). */
export const TaxiMini: React.FC<{x: number; y: number; s?: number; stop?: number; dashed?: number; blip?: number}> = ({x, y, s = 1, stop = 0, dashed = 0, blip = 1}) => {
  const X = (v: number) => x + v * s, Y = (v: number) => y + v * s;
  return (
    <g>
      <line x1={X(40)} y1={Y(10)} x2={X(40)} y2={Y(300)} stroke={rgba(C.slate, 0.8)} strokeWidth={14 * s} strokeLinecap="round" />
      <line x1={X(40)} y1={Y(10)} x2={X(40)} y2={Y(300)} stroke={C.gold} strokeWidth={2} strokeDasharray="10 10" />
      <path d={`M${X(40)},${Y(120)} Q${X(110)},${Y(130)} ${X(130)},${Y(200)}`} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={12 * s} strokeDasharray={dashed > 0.5 ? `${14 * s} ${12 * s}` : undefined} opacity={1 - 0.4 * dashed} />
      <rect x={X(64)} y={Y(116)} width={10 * s} height={34 * s} rx={3} fill={stop > 0 ? C.red : '#3a2226'} opacity={0.4 + 0.6 * stop} transform={`rotate(-20 ${X(69)} ${Y(133)})`} />
      {stop > 0 ? <circle cx={X(69)} cy={Y(133)} r={22 * s} fill={rgba(C.red, 0.22 * stop)} /> : null}
      <circle cx={X(40)} cy={Y(10 + 270 * blip)} r={10 * s} fill={C.text} />
      <rect x={X(112)} y={Y(204)} width={60 * s} height={26 * s} rx={5} fill={rgba(C.amber, 0.15)} stroke={C.amber} strokeWidth={2} />
      <text x={X(142)} y={Y(223)} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontWeight={800} fontSize={20 * s}>?</text>
    </g>
  );
};

// ---------------------------------------------------------------- the waypoint
/** A rose waypoint diamond. fill: status colour fill (null: open). crossed: struck through. */
export const Diamond: React.FC<{cx: number; cy: number; r?: number; c?: string; fill?: string | null; crossed?: number; glow?: number; o?: number}> = ({cx, cy, r = 34, c = ROSE, fill = null, crossed = 0, glow = 0, o = 1}) => (
  <g opacity={o}>
    {glow > 0 ? <circle cx={cx} cy={cy} r={r * 1.6} fill={rgba(fill || c, 0.25 * glow)} /> : null}
    <path d={`M${cx},${cy - r} L${cx + r},${cy} L${cx},${cy + r} L${cx - r},${cy} Z`} fill={fill ? rgba(fill, 0.85) : rgba(c, 0.12)} stroke={fill || c} strokeWidth={4} strokeLinejoin="round" />
    {crossed > 0 ? <line x1={cx - r * 1.2} y1={cy + r * 1.2} x2={cx - r * 1.2 + 2.4 * r * crossed} y2={cy + r * 1.2 - 2.4 * r * crossed} stroke={C.red} strokeWidth={6} strokeLinecap="round" /> : null}
  </g>
);

// ---------------------------------------------------------------- small shared pieces
/** A caption line in italics. */
export const Cap: React.FC<{at: K; d?: number; out?: K; x?: number; y: number; w?: number; c?: string; s?: number; center?: boolean; it?: boolean; children?: React.ReactNode}> = ({at, d = 0, out, x = 100, y, w = 1720, c = C.dim, s = 30, center, it = true, children}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from="fade">
    <div style={{textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontStyle: it ? 'italic' : undefined, fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** A label pill: small, coloured, on a dark ground so it never sits on a line. */
export const Pill: React.FC<{c?: string; s?: number; mono?: boolean; solid?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 24, mono, solid, style, children}) => (
  <span style={{display: 'inline-block', whiteSpace: 'nowrap', padding: `${s * 0.18}px ${s * 0.5}px`, borderRadius: 8, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: solid ? C.bg : c, background: solid ? c : rgba('#0b0d12', 0.92), border: `2px solid ${rgba(c, 0.8)}`, lineHeight: 1.2, ...style}}>{children}</span>
);

/** A file icon with a name. */
export const FileIcon: React.FC<{name: string; c?: string; s?: number; w?: number; h?: number; lit?: number; children?: React.ReactNode}> = ({name, c = C.slate, s = 24, w = 150, h = 180, lit = 0, children}) => (
  <div style={{position: 'relative', width: w}}>
    <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${rgba(c, 0.85)}`, background: rgba(c, 0.08 + 0.1 * lit), clipPath: `polygon(0 0, ${w - 36}px 0, 100% 36px, 100% 100%, 0 100%)`}}>
      {children}
    </div>
    <div style={{position: 'absolute', right: 0, top: 0, width: 36, height: 36, borderLeft: `3px solid ${rgba(c, 0.85)}`, borderBottom: `3px solid ${rgba(c, 0.85)}`, borderBottomLeftRadius: 8, boxSizing: 'border-box'}} />
    <div style={{marginTop: 8, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{name}</div>
  </div>
);

/** A split-flap row: text settles from left to right after `at`, cycling through letters first. */
const FLAPS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz ';
export const flapText = (f: number, start: number, from: string, to: string, n: number, speed = 0.9) => {
  if (f < start) return from.padEnd(n);
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const settle = start + 6 + i * speed;
    const target = to[i] ?? ' ';
    if (f >= settle) out.push(target);
    else out.push(FLAPS[Math.floor(rnd(`fl${i}-${Math.floor(f / 2)}`) * FLAPS.length)]);
  }
  return out.join('');
};
