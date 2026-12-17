// The recurring pieces of An Algorithm From Data: the face and the letter card, the dial board,
// the map of kinds, the loan scatter and the used-car data (both computed, not sketched), and small helpers.
import React from 'react';
import {HtmlInCanvas, interpolate, Easing} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {C, FONT, MONO, T, rgba, useS, CL} from './kit';

type K = string | number;

// ---------------------------------------------------------------- palette
/** Colours with a fixed meaning for the whole video (outline: Visual language). */
export const P = {
  raw: '#dfe5f5',     // raw data, unlabelled inputs
  par: C.amber,       // parameters: dials, θ, w
  lrn: C.teal,        // what was learned
  ok: C.green,        // low-risk, correct
  bad: C.red,         // high-risk, wrong
  prob: C.violet,     // probabilities
  hum: C.blue,        // people, hand-written things
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ck = (o: number, c = P.ok, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✓</span>;
export const xx = (o: number, c = P.bad, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✗</span>;

// ---------------------------------------------------------------- effects and labels
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>
);
/** Marks something drawn for the video rather than taken from the source. */
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
/** A small text label placed absolutely, fading in on a cue. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; c?: string; s?: number; w?: number; center?: boolean; mono?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, c = C.text, s = 28, w = 700, center, mono, o = 1, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, 10, d);
  return <div style={{position: 'absolute', left: center ? x - 400 : x, top: y, width: center ? 800 : undefined, textAlign: center ? 'center' : undefined, opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap'}}>{children}</div>;
};

// ---------------------------------------------------------------- the portrait (stylized)
export type Look = {light: number; hair: 0 | 1; glasses: number; beard: number};
/** A line-drawn face. light: -1 (lit from left) .. 1 (lit from right). */
export const Portrait: React.FC<{x: number; y: number; s?: number; look: Look; o?: number}> = ({x, y, s = 1, look, o = 1}) => {
  const lx = 50 + look.light * 45;
  return (
    <svg width={260 * s} height={300 * s} viewBox="0 0 260 300" style={{position: 'absolute', left: x, top: y, opacity: o}}>
      <defs>
        <radialGradient id={`lt${x}${y}`} cx={`${lx}%`} cy="35%" r="70%">
          <stop offset="0%" stopColor={rgba('#ffe6c4', 0.42)} /><stop offset="100%" stopColor={rgba('#ffe6c4', 0.02)} />
        </radialGradient>
      </defs>
      <ellipse cx={130} cy={150} rx={88} ry={112} fill={`url(#lt${x}${y})`} stroke={C.slate} strokeWidth={5} />
      {look.hair === 0
        ? <path d="M44,128 Q52,40 130,36 Q208,40 216,128 Q190,78 130,76 Q70,78 44,128 Z" fill={rgba(C.slate, 0.55)} stroke={C.slate} strokeWidth={4} />
        : <path d="M42,140 Q40,30 130,30 Q220,30 218,140 L206,108 Q196,66 150,64 L130,86 L112,64 Q64,66 54,108 Z" fill={rgba(C.gold, 0.4)} stroke={C.gold} strokeWidth={4} />}
      <ellipse cx={98} cy={140} rx={11} ry={7} fill={C.text} /><ellipse cx={162} cy={140} rx={11} ry={7} fill={C.text} />
      <path d="M130,150 L120,192 L138,194" fill="none" stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
      <path d="M104,222 Q130,240 156,222" fill="none" stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
      {look.glasses > 0 ? <g opacity={look.glasses} stroke={C.text} strokeWidth={5} fill={rgba('#0a0f1f', 0.5)}>
        <rect x={72} y={124} width={52} height={34} rx={12} /><rect x={136} y={124} width={52} height={34} rx={12} /><line x1={124} y1={138} x2={136} y2={138} />
      </g> : null}
      {look.beard > 0 ? <path opacity={look.beard} d="M50,176 Q56,262 130,268 Q204,262 210,176 Q190,236 130,240 Q70,236 50,176 Z" fill={rgba(C.slate, 0.75)} stroke={C.slate} strokeWidth={4} /> : null}
    </svg>
  );
};
export const LOOKS: Look[] = [
  {light: -1, hair: 0, glasses: 0, beard: 0},
  {light: 1, hair: 0, glasses: 0, beard: 0},
  {light: 0, hair: 1, glasses: 0, beard: 0},
  {light: 0, hair: 1, glasses: 1, beard: 0},
];

// ---------------------------------------------------------------- handwritten A's (stylized)
/** Six hands. Each A is a list of stroke paths in a 120 x 140 box. Index 5 (script) has no point. */
export const A_HANDS: {name: string; strokes: string[]}[] = [
  {name: 'upright', strokes: ['M20,130 L60,12 L100,130', 'M38,84 L84,84']},
  {name: 'slanted', strokes: ['M10,128 L72,14 L96,126', 'M34,86 L86,80']},
  {name: 'rounded', strokes: ['M22,130 Q30,40 60,14 Q90,40 98,130', 'M36,88 Q60,94 86,86']},
  {name: 'tall', strokes: ['M36,134 L60,4 L84,134', 'M46,96 L74,96']},
  {name: 'cramped', strokes: ['M30,130 L56,40 L62,40 L88,130', 'M40,96 L80,98']},
  {name: 'script', strokes: ['M86,60 Q58,34 38,62 Q20,100 46,118 Q72,128 86,92 L88,58 Q90,108 106,128']},
];
/** One handwritten A drawn stroke by stroke. p: 0..1 over all strokes; posterized by the caller. */
export const HandA: React.FC<{x: number; y: number; s?: number; i: number; p: number; c?: string; o?: number}> = ({x, y, s = 1, i, p, c = P.raw, o = 1}) => {
  const st = A_HANDS[i].strokes;
  return (
    <svg width={120 * s} height={140 * s} viewBox="0 0 120 140" style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}}>
      {st.map((d, k) => {
        const q = Math.max(0, Math.min(1, p * st.length - k));
        if (q <= 0) return null;
        const ev = evolvePath(q, d);
        return <path key={k} d={d} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />;
      })}
    </svg>
  );
};

// ---------------------------------------------------------------- the code panel (recurring element 1)
/** `is_this_an_A(image) {` with a blinking cursor; q (0..1) types `// ???`; fill replaces the gap. */
export const CodePanel: React.FC<{x: number; y: number; w?: number; q: number; f: number; fill?: React.ReactNode; o?: number}> = ({x, y, w = 560, q, f, fill, o = 1}) => {
  const typed = '// ???'.slice(0, Math.round(q * 6));
  const blink = Math.floor(f / 15) % 2 === 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(P.hum, 0.6)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', fontFamily: MONO, fontSize: 30, color: C.text, padding: '18px 26px', boxSizing: 'border-box'}}>
      <div><span style={{color: P.hum}}>is_this_an_A</span>(image) {'{'}</div>
      <div style={{minHeight: fill ? undefined : 52, paddingLeft: 34, color: rgba(C.green, 0.8)}}>{fill ?? <>{typed}<span style={{opacity: blink ? 1 : 0, color: C.text}}>▍</span></>}</div>
      <div>{'}'}</div>
    </div>
  );
};

// ---------------------------------------------------------------- the dial board (recurring element 2)
export type Dial = {v: number; label?: string};
/** A teal box of amber dials. v: angle in degrees (-135..135). */
export const DialBoard: React.FC<{x: number; y: number; dials: Dial[]; cols: number; size?: number; label?: string; plate?: React.ReactNode; err?: number; o?: number; lit?: boolean}> =
  ({x, y, dials, cols, size = 86, label = 'general model', plate, err, o = 1, lit}) => {
    const gap = 22, rows = Math.ceil(dials.length / cols);
    const W = cols * size + (cols - 1) * gap + 56, H = rows * (size + (dials.some(d => d.label) ? 34 : 0)) + (rows - 1) * gap + 96;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, opacity: o}}>
        <div style={{position: 'relative', width: W, height: H, borderRadius: 24, background: `linear-gradient(180deg, ${rgba(P.lrn, 0.16)}, ${rgba(P.lrn, 0.06)})`, border: `3px solid ${rgba(P.lrn, lit ? 1 : 0.7)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}}>
          <div style={{position: 'absolute', left: 24, top: 14, fontFamily: FONT, fontWeight: 800, fontSize: 22, letterSpacing: 2.5, textTransform: 'uppercase', color: P.lrn}}>{label}</div>
          {dials.map((d, i) => {
            const cx = 28 + (i % cols) * (size + gap), cy = 58 + Math.floor(i / cols) * (size + gap + (d.label ? 34 : 0));
            const r = size / 2, a = (d.v - 90) * Math.PI / 180;
            return (
              <div key={i} style={{position: 'absolute', left: cx, top: cy, width: size}}>
                <svg width={size} height={size}>
                  <circle cx={r} cy={r} r={r - 4} fill={rgba(P.par, 0.12)} stroke={P.par} strokeWidth={4} />
                  {[-135, -67, 0, 67, 135].map(t => { const b = (t - 90) * Math.PI / 180; return <line key={t} x1={r + Math.cos(b) * (r - 10)} y1={r + Math.sin(b) * (r - 10)} x2={r + Math.cos(b) * (r - 4)} y2={r + Math.sin(b) * (r - 4)} stroke={rgba(P.par, 0.6)} strokeWidth={3} />; })}
                  <line x1={r} y1={r} x2={r + Math.cos(a) * (r - 14)} y2={r + Math.sin(a) * (r - 14)} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={r} cy={r} r={7} fill={P.par} />
                </svg>
                {d.label ? <div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: P.par}}>{d.label}</div> : null}
              </div>
            );
          })}
          {err !== undefined ? (
            <div style={{position: 'absolute', right: -64, top: 20, bottom: 20, width: 30, borderRadius: 10, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.9), overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${err * 100}%`, background: rgba(P.bad, 0.85)}} />
            </div>
          ) : null}
          {err !== undefined ? <div style={{position: 'absolute', right: -104, bottom: -34, fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim}}>error</div> : null}
        </div>
        {plate ? <div style={{marginTop: 16, textAlign: 'center'}}>{plate}</div> : null}
      </div>
    );
  };
/** Twelve dial settings: a neutral start, two task settings, and the trained one. */
export const DIALS = {
  flat: Array.from({length: 12}, () => 0),
  spam: [80, -40, 120, 10, -100, 60, -20, 135, -60, 30, 90, -120],
  price: [-90, 110, -30, 70, 20, -130, 100, -10, 45, -80, -50, 15],
  trained: [35, -75, 95, -20, 60, 125, -110, 40, -5, 85, -45, 70],
};

// ---------------------------------------------------------------- the map of kinds (recurring element 3)
export const KINDS = ['what goes with what', 'which class', 'which number', 'no right answers', 'learning from the outcome'];
/** Five slate tiles along the bottom edge. lit: how many are lit (0..5), or an array of lit indices; pulse: index → 0..1. */
export const KindMap: React.FC<{lit: number[]; fresh?: number; fp?: number; y?: number; pulse?: Record<number, number>}> = ({lit, fresh = -1, fp = 1, y = 920, pulse = {}}) => {
  const w = 316, gap = 20, x0 = (1920 - (5 * w + 4 * gap)) / 2;
  return (
    <>
      {KINDS.map((k, i) => {
        const on = lit.includes(i);
        const pp = i === fresh ? fp : 1;
        const pl = pulse[i] ?? 0;
        return (
          <div key={i} style={{position: 'absolute', left: x0 + i * (w + gap), top: y, width: w, height: 74, borderRadius: 14, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 24,
            color: on ? C.text : C.dim, background: on ? rgba(P.lrn, 0.18 * pp + 0.04) : rgba(C.slate, 0.07), border: `2.5px solid ${on ? rgba(P.lrn, 0.3 + 0.7 * pp) : rgba(C.slate, 0.35)}`, transform: `scale(${1 + 0.06 * Math.sin(pl * Math.PI)})`}}>{k}</div>
        );
      })}
    </>
  );
};
export const KIND_X = (i: number) => (1920 - (5 * 316 + 4 * 20)) / 2 + i * 336 + 158;

// ---------------------------------------------------------------- plots
export type Plot = {x: number; y: number; w: number; h: number; xmin: number; xmax: number; ymin: number; ymax: number};
export const px = (p: Plot, v: number) => p.x + ((v - p.xmin) / (p.xmax - p.xmin)) * p.w;
export const py = (p: Plot, v: number) => p.y + p.h - ((v - p.ymin) / (p.ymax - p.ymin)) * p.h;
/** Axes with labels (no numbers unless ticks are given). */
export const Axes: React.FC<{p: Plot; xl: string; yl: string; o?: number}> = ({p, xl, yl, o = 1}) => (
  <g opacity={o}>
    <line x1={p.x} y1={p.y + p.h} x2={p.x + p.w + 20} y2={p.y + p.h} stroke={C.dim} strokeWidth={4} />
    <line x1={p.x} y1={p.y + p.h} x2={p.x} y2={p.y - 20} stroke={C.dim} strokeWidth={4} />
    <polygon points={`${p.x + p.w + 34},${p.y + p.h} ${p.x + p.w + 16},${p.y + p.h - 9} ${p.x + p.w + 16},${p.y + p.h + 9}`} fill={C.dim} />
    <polygon points={`${p.x},${p.y - 34} ${p.x - 9},${p.y - 16} ${p.x + 9},${p.y - 16}`} fill={C.dim} />
    <text x={p.x + p.w} y={p.y + p.h + 48} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={28}>{xl}</text>
    <text x={p.x - 22} y={p.y - 10} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={28}>{yl}</text>
  </g>
);

// ---------------------------------------------------------------- the loan data (redrawn Fig. 1.1, illustrative values)
/** Income and savings on 0..100 scales. θ1 = 50, θ2 = 45. Every + is in the corner, every − outside (checked below). */
export const TH1 = 50, TH2 = 45;
export const LOANS: {inc: number; sav: number; ok: boolean}[] = [
  {inc: 62, sav: 82, ok: true}, {inc: 74, sav: 64, ok: true}, {inc: 86, sav: 88, ok: true}, {inc: 58, sav: 56, ok: true},
  {inc: 80, sav: 52, ok: true}, {inc: 92, sav: 70, ok: true}, {inc: 66, sav: 72, ok: true},
  {inc: 14, sav: 80, ok: false}, {inc: 24, sav: 62, ok: false}, {inc: 38, sav: 54, ok: false}, {inc: 12, sav: 34, ok: false},
  {inc: 30, sav: 22, ok: false}, {inc: 44, sav: 30, ok: false}, {inc: 56, sav: 18, ok: false}, {inc: 70, sav: 34, ok: false},
  {inc: 84, sav: 26, ok: false}, {inc: 20, sav: 10, ok: false}, {inc: 46, sav: 66, ok: false}, {inc: 64, sav: 40, ok: false},
];
for (const l of LOANS) if ((l.inc > TH1 && l.sav > TH2) !== l.ok) throw new Error('loan data not separated by the corner');
export const LOAN_PLOT: Plot = {x: 300, y: 270, w: 760, h: 560, xmin: 0, xmax: 100, ymin: 0, ymax: 100};
/** Pause beat 1's applicant: far above θ1, just below θ2. */
export const PAUSE1 = {inc: 90, sav: 41};
/** A plus or minus mark. */
export const Mark: React.FC<{x: number; y: number; ok: boolean; s?: number; o?: number; c?: string}> = ({x, y, ok, s = 1, o = 1, c}) => {
  const col = c || (ok ? P.ok : P.bad), r = 17 * s;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill={rgba(col, 0.18)} stroke={col} strokeWidth={3} />
      <line x1={x - r * 0.55} y1={y} x2={x + r * 0.55} y2={y} stroke={col} strokeWidth={4} strokeLinecap="round" />
      {ok ? <line x1={x} y1={y - r * 0.55} x2={x} y2={y + r * 0.55} stroke={col} strokeWidth={4} strokeLinecap="round" /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the used cars (redrawn Fig. 1.2, illustrative values)
/** Mileage in thousands of km, price in thousands. The line is the least-squares fit, computed here. */
export const CARS: [number, number][] = [[8, 21.5], [22, 19.0], [35, 18.2], [61, 14.1], [88, 11.5], [97, 9.0], [120, 7.6]];
const n = CARS.length, mx = CARS.reduce((a, c) => a + c[0], 0) / n, my = CARS.reduce((a, c) => a + c[1], 0) / n;
export const W1 = CARS.reduce((a, c) => a + (c[0] - mx) * (c[1] - my), 0) / CARS.reduce((a, c) => a + (c[0] - mx) ** 2, 0);
export const W0 = my - W1 * mx;
/** Quadratic least squares (normal equations, 3 x 3), for the curve in S0702. */
const sums = (k: number) => CARS.reduce((a, c) => a + c[0] ** k, 0), sxy = (k: number) => CARS.reduce((a, c) => a + c[0] ** k * c[1], 0);
const solve3 = (A: number[][], b: number[]) => {
  const M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < 3; i++) { for (let j = i + 1; j < 3; j++) { const f = M[j][i] / M[i][i]; for (let k = i; k < 4; k++) M[j][k] -= f * M[i][k]; } }
  const x = [0, 0, 0]; for (let i = 2; i >= 0; i--) { x[i] = (M[i][3] - M[i].slice(i + 1, 3).reduce((a, v, k) => a + v * x[i + 1 + k], 0)) / M[i][i]; } return x;
};
export const Q = solve3([[n, sums(1), sums(2)], [sums(1), sums(2), sums(3)], [sums(2), sums(3), sums(4)]], [sxy(0), sxy(1), sxy(2)]); // [c0, c1, c2]
export const CAR_PLOT: Plot = {x: 360, y: 300, w: 820, h: 500, xmin: 0, xmax: 130, ymin: 0, ymax: 25};

// ---------------------------------------------------------------- small shapes
/** An SVG arc slice for a pie: progress 0..1 from 12 o'clock clockwise. */
export const pieD = (cx: number, cy: number, r: number, p: number) => {
  if (p <= 0) return '';
  if (p >= 0.9999) return `M${cx},${cy - r} A${r},${r} 0 1 1 ${cx - 0.01},${cy - r} Z`;
  const a = p * 2 * Math.PI - Math.PI / 2, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
  return `M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${p > 0.5 ? 1 : 0} 1 ${x},${y} Z`;
};
/** A speech-bubble callout with a pointer at (tx, ty). */
export const Callout: React.FC<{x: number; y: number; w: number; tx: number; ty: number; c: string; o?: number; children?: React.ReactNode}> = ({x, y, w, tx, ty, c, o = 1, children}) => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <line x1={x + w / 2} y1={y + 40} x2={tx} y2={ty} stroke={c} strokeWidth={3} />
      <circle cx={tx} cy={ty} r={6} fill={c} />
    </svg>
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '10px 18px', borderRadius: 16, background: rgba(c, 0.16), border: `2.5px solid ${c}`, fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.text, textAlign: 'center'}}>{children}</div>
  </>
);
export const ease = Easing.bezier(0.2, 0.7, 0.2, 1);
export {CL, interpolate, useS};
export type {K};
