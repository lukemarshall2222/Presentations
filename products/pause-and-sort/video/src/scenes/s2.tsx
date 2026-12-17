// Chapter 2: Problem 1, the widest gap (P1-Q1 … P1-W4).
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, rgba, useS, Ring, interpolate, CL} from '../kit';
import {Fx, Illus} from '../fx';
import {QCard, QStrip, Answer, Banner, Work, Lab, Pl, X, Y, Axes, Sq, Tri, Flag, Four, SLine, ez, lin, win, clamp01, lerp} from '../motifs';

// ---------------------------------------------------------------- shared
const CARD = {x: 100, y: 130, w: 1500, h: 860};
const PW: Pl = {ox: 200, oy: 950, u: 60};     // the work-frame plot (fills the left two-thirds' height)
const PB: Pl = {ox: 200, oy: 870, u: 54};     // the same, lifted clear of the R5 banner
const COL = 1010;                             // work column
const STRIP1 = ['Find c on the +1 hull and d on the −1 hull, closest together', 'Which of the four points are the support vectors?', 'Find w and b: score +1 and −1 on the support vectors', 'Write w as a mix of the support vectors, with coefficients α'];

/** The plane's dots at whole-number coordinates (what dotGrid lays down, kept as plain SVG afterwards). */
const Dots: React.FC<{p: Pl; o?: number}> = ({p, o = 1}) => (
  <g opacity={o}>
    {Array.from({length: 169}, (_, i) => <circle key={i} cx={X(p, i % 13)} cy={Y(p, Math.floor(i / 13))} r={p.u * 0.08} fill={rgba(C.dim, 0.5)} />)}
  </g>
);
const seg = (p: Pl, a: readonly number[], b: readonly number[], c: string, w = 4, o = 1, t = 1) =>
  t <= 0 ? null : <line x1={X(p, a[0])} y1={Y(p, a[1])} x2={X(p, lerp(a[0], b[0], t))} y2={Y(p, lerp(a[1], b[1], t))} stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />;
const ring = (p: Pl, q: readonly number[], c: string, o = 1, r = 24) => (o <= 0 ? null : <circle cx={X(p, q[0])} cy={Y(p, q[1])} r={r} fill="none" stroke={c} strokeWidth={4} opacity={o} />);
const txt = (x: number, y: number, t: string, c: string, s = 28, o = 1, anchor: 'start' | 'middle' | 'end' = 'start', w = 700) =>
  o <= 0 ? null : <text x={x} y={y} fill={c} fontFamily={MONO} fontSize={s} fontWeight={w} textAnchor={anchor} opacity={o}>{t}</text>;
/** c and d, ringed and named. */
const CD: React.FC<{p: Pl; o?: number}> = ({p, o = 1}) => (
  <g opacity={o}>
    {ring(p, [4, 6], C.blue)}{ring(p, [8, 10], C.red, 1, 30)}
    {txt(X(p, 4) - 34, Y(p, 6) + 40, 'c', C.blue, 32, 1, 'middle')}
    {txt(X(p, 8) + 44, Y(p, 10) + 40, 'd', C.red, 32, 1, 'middle')}
  </g>
);
const Svg: React.FC<{w?: number; h?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w = 1920, h = 1080, children, style}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);

// ================================================================ S0201 P1-Q1: the closest points
const QP: Pl = {ox: 100, oy: 790, u: 50}; // in card coordinates
const ROWS = [
  {i: 1, x: '(2, 8)', y: '+1', c: C.blue, at: 'p1'},
  {i: 2, x: '(6, 4)', y: '+1', c: C.blue, at: 'p2'},
  {i: 3, x: '(8, 10)', y: '−1', c: C.red, at: 'p3'},
  {i: 4, x: '(10, 12)', y: '−1', c: C.red, at: 'p4'},
];
export const S0201: React.FC = () => {
  const S = useS();
  const g0 = 12, g1 = 112;                       // dotGrid window
  const ds = interpolate(S.f, [g0, g0 + 24], [0, 8], CL);
  const mk = ['p1', 'p2', 'p3', 'p4'].map(k => (S.on(k) ? S.sp(k, 0, {damping: 11, stiffness: 170}) : 0));
  const segT = ez(S, 'seg', 18);
  return (
    <>
      <QCard k={1} part={1} {...CARD} tx={790} tw={660} ty={360} s={30} paras={[
        {runs: ['Train a linear SVM on this dataset: two points in each class.']},
        {at: 'line', runs: ['The decision boundary will be a line separating the two classes.']},
        {at: 'part', runs: ['Part 1: find the point ', {t: 'c', b: true, mono: true, c: C.blue}, " in the +1 class's convex hull and the point ", {t: 'd', b: true, mono: true, c: C.red}, " in the −1 class's convex hull that are closest to each other."]},
        {at: 'find', runs: ['Do it by looking at the diagram.']},
      ]}>
        {S.f >= g0 && S.f < g1 ? (
          <Fx x={QP.ox - 25} y={QP.oy - 625} w={650} h={650} effects={[dotGrid({dotSize: ds, gridSize: 50})]}>
            <div style={{position: 'absolute', inset: 0, background: rgba(C.dim, 0.5)}} />
          </Fx>
        ) : null}
        <Svg w={CARD.w} h={CARD.h}>
          {S.f >= g1 ? <Dots p={QP} /> : null}
          <Axes p={QP} s={22} />
          {seg(QP, [2, 8], [6, 4], C.blue, 3.5, 0.9, segT)}
          {seg(QP, [8, 10], [10, 12], C.red, 3.5, 0.9, segT)}
          <Four p={QP} sc={mk} r={13} />
        </Svg>
        {/* the data table */}
        <div style={{position: 'absolute', left: 790, top: 96, width: 520}}>
          <div style={{display: 'flex', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim, padding: '0 18px 6px'}}>
            <span style={{width: 80}}>i</span><span style={{width: 240}}>xᵢ</span><span>yᵢ</span>
          </div>
          {ROWS.map((r, k) => {
            const on = S.on(r.at);
            const flash = on ? 1 - S.lin(r.at, 24) : 0;
            return (
              <div key={k} style={{display: 'flex', alignItems: 'center', height: 48, marginBottom: 4, padding: '0 18px', borderRadius: 10, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text,
                background: on ? rgba(r.c, 0.14 + 0.25 * flash) : rgba(C.panel, 0.6), border: `2px solid ${on ? rgba(r.c, 0.75) : rgba(C.line, 0.8)}`}}>
                <span style={{width: 80, color: C.dim}}>{r.i}</span><span style={{width: 240}}>{r.x}</span><span style={{color: on ? r.c : C.text}}>{r.y}</span>
              </div>
            );
          })}
        </div>
      </QCard>
      <Ring x={1760} y={190} />
    </>
  );
};

// ================================================================ S0202 P1-W1: two stains meet
export const S0202: React.FC = () => {
  const S = useS();
  const z = interpolate(S.f, [2, 26], [0, 1], {...CL});
  const p: Pl = {ox: lerp(CARD.x + QP.ox, PW.ox, z), oy: lerp(CARD.y + QP.oy, PW.oy, z), u: lerp(QP.u, PW.u, z)};
  const tags = [0, 1, 2, 3].map(i => ez(S, 'sum', 14, 6 + i * 6));
  // bead along the blue segment
  const bead = S.on('bead') ? S.ease('bead', 70) : 0;
  const beadO = win(S, 'bead', 'red', 8);
  const bq = [lerp(2, 6, bead), lerp(8, 4, bead)];
  const away = ez(S, 'away', 18);
  // ink stains: grow at the same speed until they touch at (6, 8)
  const R = 2 * Math.SQRT2;
  const grow = S.on('toward') ? interpolate(S.f, [S.at('toward'), S.at('land', -8)], [0, 1], CL) : 0;
  const r = R * grow;
  const touch = grow >= 1 ? 1 : 0;
  const lines = ez(S, 'land', 16);
  const stainO = S.on('land', 18) ? 1 - S.lin('land', 24, 18) : 1;
  const cdO = ez(S, 'land', 14, 16);
  const tri = ez(S, 'across', 18);
  const other = S.on('other') ? Math.min(S.lin('other', 8), 1 - S.lin('other', 12, 70)) : 0;
  const triLab = 1 - other;
  return (
    <>
      <QStrip k={1} part={1} text={STRIP1[0]} shrink from={CARD} />
      <Svg>
        <defs><filter id="ink" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={9} /></filter></defs>
        <Dots p={p} />
        <Axes p={p} s={24} />
        {r > 0 && stainO > 0 ? <g filter="url(#ink)" opacity={stainO}>
          <line x1={X(p, 2)} y1={Y(p, 8)} x2={X(p, 6)} y2={Y(p, 4)} stroke={rgba(C.blue, 0.32)} strokeWidth={2 * r * p.u} strokeLinecap="round" />
          <line x1={X(p, 8)} y1={Y(p, 10)} x2={X(p, 10)} y2={Y(p, 12)} stroke={rgba(C.red, 0.32)} strokeWidth={2 * r * p.u} strokeLinecap="round" />
        </g> : null}
        {touch && stainO > 0 ? <circle cx={X(p, 6)} cy={Y(p, 8)} r={10} fill={C.text} opacity={stainO} /> : null}
        {seg(p, [2, 8], [6, 4], C.blue, 4, 0.9)}
        {seg(p, [8, 10], [10, 12], C.red, 4, 0.9)}
        {away > 0 ? <g opacity={away}>
          <line x1={X(p, 10.25)} y1={Y(p, 12.25)} x2={X(p, lerp(10.25, 10.95, away))} y2={Y(p, lerp(12.25, 12.95, away))} stroke={rgba(C.red, 0.7)} strokeWidth={3} strokeDasharray="8 7" />
          <polygon points="0,0 -16,-9 -16,9" fill={rgba(C.red, 0.8)} transform={`translate(${X(p, 10.95)},${Y(p, 12.95)}) rotate(-45)`} opacity={clamp01(away * 2 - 1)} />
        </g> : null}
        {/* perpendiculars from the touching spot back to c and d */}
        {lines > 0 ? <>
          {seg(p, [6, 8], [4, 6], C.text, 3, 0.85, lines)}
          {seg(p, [6, 8], [8, 10], C.text, 3, 0.85, lines)}
          <path d={`M${X(p, 4.4)},${Y(p, 6.4)} L${X(p, 4.8)},${Y(p, 6)} L${X(p, 4.4)},${Y(p, 5.6)}`} fill="none" stroke={C.text} strokeWidth={2.5} opacity={cdO} />
        </> : null}
        {/* the right triangle for the gap */}
        {tri > 0 ? <g opacity={tri}>
          <polygon points={`${X(p, 4)},${Y(p, 6)} ${X(p, 8)},${Y(p, 6)} ${X(p, 8)},${Y(p, 10)}`} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={2.5} />
          <path d={`M${X(p, 7.6)},${Y(p, 6)} L${X(p, 7.6)},${Y(p, 6.4)} L${X(p, 8)},${Y(p, 6.4)}`} fill="none" stroke={C.slate} strokeWidth={2} />
          {txt(X(p, 6), Y(p, 6) + 36, '4', C.slate, 30, triLab, 'middle')}
          {txt(X(p, 8) + 18, Y(p, 8) + 10, '4', C.slate, 30, triLab, 'start')}
          {txt(X(p, 5.05), Y(p, 8.95), '4√2 ≈ 5.66', C.text, 30, triLab, 'middle')}
        </g> : null}
        {other > 0 ? <g opacity={other}>
          {seg(p, [2, 8], [8, 10], C.dim, 3, 0.8)}
          {seg(p, [6, 4], [8, 10], C.dim, 3, 0.8)}
          {txt(X(p, 4.1), Y(p, 10.0), '≈ 6.32', C.dim, 28, 1, 'middle')}
          {txt(X(p, 6.15), Y(p, 6.55), '≈ 6.32', C.dim, 28, 1, 'middle')}
        </g> : null}
        <Four p={p} r={15 * p.u / 60} />
        {cdO > 0 ? <CD p={p} o={cdO} /> : null}
        {/* s tags */}
        {txt(X(p, 2), Y(p, 8) - 32, 's = 10', C.blue, 28, tags[0], 'middle')}
        {txt(X(p, 6) + 28, Y(p, 4) + 36, '10', C.blue, 28, tags[1])}
        {txt(X(p, 8) + 30, Y(p, 10) + 4, '18', C.red, 28, tags[2] * (1 - cdO))}
        {txt(X(p, 10) + 30, Y(p, 12) + 10, '22', C.red, 28, tags[3])}
        {beadO > 0 ? <g opacity={beadO}>
          <circle cx={X(p, bq[0])} cy={Y(p, bq[1])} r={11} fill={C.text} stroke={C.blue} strokeWidth={4} />
          {txt(X(p, bq[0]) + 22, Y(p, bq[1]) - 18, 's = 10', C.text, 28)}
        </g> : null}
      </Svg>
      {r > 0 && stainO > 0 ? <Illus x={COL} y={950} t="ink: illustration" /> : null}
      <Work x={COL} y={230} dy={84} lines={[
        {at: 'sum', t: 's = x₁ + x₂', r: 'add the coordinates', c: C.gold},
        {at: 'bead', t: 'blue segment: s = 10', r: 'all along it'},
        {at: 'red', t: 'red points: s = 18, 22'},
        {at: 'away', t: 'd = (8, 10)', r: 'nearest red point', c: C.red},
        {at: 'land', t: 'c = (4, 6)', r: 'straight across, at a right angle', c: C.blue},
        {at: 'across', t: '|c − d| = 4√2 ≈ 5.66', r: '4 across, 4 up'},
      ]} />
      <Answer x={COL} y={760} at="last">c = (4, 6),  d = (8, 10)</Answer>
    </>
  );
};

// ================================================================ S0203 P1-Q2: support vectors
const QP2: Pl = {ox: 880, oy: 770, u: 48};
export const S0203: React.FC = () => (
  <>
    <QCard k={1} part={2} {...CARD} tx={50} tw={740} ty={150} s={52} paras={[
      {at: 'sv', s: 36, c: C.dim, runs: ['The support vectors: the points that sit right on the edges of the widest gap.']},
      {at: 'which', runs: ['Part 2: which of the four points are the support vectors?']},
    ]}>
      <Svg w={CARD.w} h={CARD.h}>
        <Dots p={QP2} />
        <Axes p={QP2} s={22} />
        <Four p={QP2} r={13} />
        <CD p={QP2} />
      </Svg>
    </QCard>
    <Ring x={1760} y={190} />
  </>
);

// ================================================================ S0204 P1-W2: the edges close in
export const S0204: React.FC = () => {
  const S = useS();
  const p = PW;
  const tick = ez(S, 'half', 10);
  const gold = ez(S, 'half', 28, 8);
  const t = ez(S, 'edges', 40);
  const stopF = S.at('edges', 40);
  const jolt = S.f >= stopF && S.f < stopF + 10 ? Math.sin((S.f - stopF) * 2.2) * (1 - (S.f - stopF) / 10) * 0.12 : 0;
  const lo = 14 - 4 * t + (t >= 1 ? jolt : 0), hi = 14 + 4 * t;
  const touched = S.f >= stopF ? 1 - 0.6 * S.lin(stopF, 30, 10) : 0;
  const both = S.on('both') ? Math.max(0.4, 1 - S.lin('both', 30, 10)) : 0;
  const litBlue = Math.max(touched, both);
  const lit8 = S.on('eight') ? Math.max(0.4, 1 - S.lin('eight', 30, 10)) : S.f >= stopF ? 0.4 : 0;
  const labs = ez(S, stopF, 12, 4);
  // regionBlur window: (10, 12) goes soft; nudge drifts it
  const b0 = S.at('behind'), b1 = S.at('nudge', 60);
  const inWin = S.f >= b0 && S.f < b1;
  const blur = inWin ? Math.round(16 * Math.min(clamp01((S.f - b0) / 12), clamp01((b1 - S.f) / 14))) : 0;
  const veil = win(S, 'behind', b1 - 14, 12);
  const nudge = S.on('nudge') ? Math.sin(clamp01(S.lin('nudge', 40)) * Math.PI) * 0.45 : 0;
  const flags = ['three', 'three', 'three'].map((k, i) => (S.on(k, i * 5) ? S.sp(k, i * 5) : 0));
  const FX = {x: 120, y: 170, w: 840, h: 830};
  const uvX = (v: number) => (X(p, v) - FX.x) / FX.w, uvY = (v: number) => (Y(p, v) - FX.y) / FX.h;
  const effects = inWin ? [regionBlur({topLeft: [uvX(9.3), uvY(12.8)], bottomRight: [uvX(12.8), uvY(9.3)], blurRadius: blur, feather: 24, roundness: 0.6})] : [];
  return (
    <>
      <QStrip k={1} part={2} text={STRIP1[1]} />
      <Svg><Axes p={p} s={24} /></Svg>
      <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={effects}>
        <Svg style={{left: -FX.x, top: -FX.y}}>
          <Dots p={p} />
          {veil > 0 ? <g opacity={veil}>
            <polygon points={`${X(p, 6)},${Y(p, 12)} ${X(p, 12)},${Y(p, 12)} ${X(p, 12)},${Y(p, 6)}`} fill={rgba(C.bg, 0.55)} />
            <polygon points={`${X(p, 0)},${Y(p, 0)} ${X(p, 10)},${Y(p, 0)} ${X(p, 0)},${Y(p, 10)}`} fill={rgba(C.bg, 0.55)} />
          </g> : null}
          {seg(p, [4, 6], [8, 10], rgba(C.dim, 0.7), 2.5)}
          {seg(p, [2, 8], [6, 4], C.blue, 4, 0.9)}
          {seg(p, [8, 10], [10, 12], C.red, 4, 0.9)}
          <SLine p={p} s={14} t={gold} c={C.gold} w={5} />
          {t > 0 ? <>
            <SLine p={p} s={lo} c={C.slate} w={4} dash />
            <SLine p={p} s={hi} c={C.slate} w={4} dash />
          </> : null}
          {tick > 0 ? <path d={`M${X(p, 6) - 14},${Y(p, 8) - 14} L${X(p, 6) + 14},${Y(p, 8) + 14} M${X(p, 6) - 14},${Y(p, 8) + 14} L${X(p, 6) + 14},${Y(p, 8) - 14}`} stroke={C.gold} strokeWidth={4} opacity={tick} /> : null}
          <CD p={p} o={1} />
          <Sq x={X(p, 2)} y={Y(p, 8)} lit={litBlue} />
          <Sq x={X(p, 6)} y={Y(p, 4)} lit={litBlue} />
          <Tri x={X(p, 8)} y={Y(p, 10)} r={18} lit={lit8} />
          <Tri x={X(p, 10 + nudge)} y={Y(p, 12 - nudge * 0.6)} r={18} />
          {flags.map((f, i) => {
            const q = [[2, 8], [6, 4], [8, 10]][i];
            return <Flag key={i} x={X(p, q[0])} y={Y(p, q[1]) - 6} p={f} />;
          })}
        </Svg>
      </Fx>
      <Svg>
        {txt(X(p, 2) + 22, Y(p, 12) + 12, 's = 14', C.gold, 28, ez(S, 'fourteen', 12))}
        {txt(X(p, 0) + 18, Y(p, 10) - 16, 's = 10', C.slate, 28, labs)}
        {txt(X(p, 6) + 20, Y(p, 12) - 14, 's = 18', C.slate, 28, labs)}
      </Svg>
      <Work x={COL} y={230} dy={84} lines={[
        {at: 'fourteen', t: 'x₁ + x₂ = 14', r: 'halfway from c to d, at a right angle', c: C.gold},
        {at: 'edges', t: 'edges: s = 10, s = 18', r: 'parallel, through c and d', c: C.slate},
        {at: 'both', t: 'on s = 10: (2, 8), (6, 4)', r: 'the whole blue segment', c: C.blue},
        {at: 'eight', t: 'on s = 18: (8, 10)', c: C.red},
        {at: 'behind', t: '(10, 12): s = 22', r: 'behind the edge'},
        {at: 'nudge', t: '→ no change', r: 'nudge it'},
      ]} />
      <Answer x={COL} y={760} at="three" s={32}>Support vectors: (2, 8), (6, 4), (8, 10)</Answer>
    </>
  );
};

// ================================================================ S0205 P1-Q3: w and b
export const S0205: React.FC = () => {
  const S = useS();
  return (
    <>
      <QCard k={1} part={3} x={100} y={150} w={1480} h={800} tx={60} tw={1360} ty={140} s={50} paras={[
        {at: 'find', runs: ['Part 3: find the weight vector ', {t: 'w', b: true, mono: true, c: C.gold}, ' and bias ', {t: 'b', mono: true, c: C.gold}, '.']},
        {at: 'find', d: 50, gap: 4, runs: ['The decision function is ', {t: 'f(x) = wᵀx + b', mono: true, c: C.gold}, '.']},
        {at: 'find', d: 50, inst: true, s: 30, c: C.dim, gap: 26, runs: [{t: 'wᵀx', mono: true, c: C.dim}, ' is the same as ', {t: 'w·x', mono: true, c: C.dim}]},
        {at: 'pos', runs: ['It should be positive for the +1 class, negative for the −1 class,']},
        {at: 'exact', runs: ['and scaled to take the values ±1 on the support vectors.']},
      ]} />
      <Ring x={1760} y={190} />
    </>
  );
};

// ================================================================ the ramp (P1-W3, P1-W3b)
const RX = (s: number) => 560 + (s - 14) * 51;
const RY = (f: number) => 560 - f * 110;
const ramp = (s: number) => -(s - 14) / 4;
/** The plot, turning side-on: rotateZ to 45°, then rotateX to 88°. q = 0 flat, 1 side-on. */
const turn = (q: number) => {
  const az = 45 * clamp01(q / 0.45), ax = 88 * clamp01((q - 0.45) / 0.55);
  return `perspective(1800px) rotateX(${ax}deg) rotateZ(${az}deg)`;
};
const FlatPlot: React.FC<{p: Pl; q: number; o?: number; flags?: boolean}> = ({p, q, o = 1, flags = true}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: turn(q), transformOrigin: `${X(p, 6)}px ${Y(p, 8)}px`, opacity: o}}>
    <Svg>
      <Dots p={p} o={1 - q} />
      <Axes p={p} s={24} o={1 - clamp01(q * 3)} />
      <SLine p={p} s={14} c={C.gold} w={5} />
      <SLine p={p} s={10} c={C.slate} w={4} dash />
      <SLine p={p} s={18} c={C.slate} w={4} dash />
      <Four p={p} />
      {flags ? [[2, 8], [6, 4], [8, 10]].map((v, i) => <Flag key={i} x={X(p, v[0])} y={Y(p, v[1]) - 6} />) : null}
    </Svg>
  </div>
);
/** The s axis with the four points on it, and the f axis. */
const RampAxes: React.FC<{o: number; f: number}> = ({o, f}) => (
  <g opacity={o}>
    <line x1={RX(5.4)} y1={RY(0)} x2={RX(24.6)} y2={RY(0)} stroke={C.dim} strokeWidth={3} />
    {[6, 10, 14, 18, 22].map(s => <g key={s}>
      <line x1={RX(s)} y1={RY(0) - 8} x2={RX(s)} y2={RY(0) + 8} stroke={C.dim} strokeWidth={2.5} />
      {txt(RX(s), RY(0) + 40, String(s), C.dim, 24, 1, 'middle', 500)}
    </g>)}
    {txt(RX(24.6) + 16, RY(0) + 9, 's', C.dim, 32)}
    {f > 0 ? <g opacity={f}>
      <line x1={RX(6)} y1={RY(-2.6)} x2={RX(6)} y2={RY(lerp(-2.6, 2.4, f))} stroke={C.dim} strokeWidth={3} />
      {[-2, -1, 1, 2].map(v => <g key={v}>
        <line x1={RX(6) - 8} y1={RY(v)} x2={RX(6)} y2={RY(v)} stroke={C.dim} strokeWidth={2.5} />
        {txt(RX(6) - 16, RY(v) + 9, (v > 0 ? '+' : '−') + Math.abs(v), C.dim, 24, 1, 'end', 500)}
      </g>)}
      {txt(RX(6), RY(2.4) - 16, 'f', C.dim, 32, 1, 'middle')}
    </g> : null}
  </g>
);
const RampPts: React.FC<{o: number}> = ({o}) => (
  <g opacity={o}>
    <Sq x={RX(10)} y={RY(0) - 2} />
    <Sq x={RX(10)} y={RY(0) - 36} />
    <Tri x={RX(18)} y={RY(0) - 4} r={18} />
    <Tri x={RX(22)} y={RY(0) - 4} r={18} />
  </g>
);
const RampLine: React.FC<{t: number; o?: number}> = ({t, o = 1}) => {
  if (t <= 0) return null;
  // lays itself from the blue peg to the red peg, then extends to both ends
  const a = t < 0.5 ? 10 : lerp(10, 6, (t - 0.5) * 2), b = t < 0.5 ? lerp(10, 18, t * 2) : lerp(18, 24, (t - 0.5) * 2);
  return <line x1={RX(a)} y1={RY(ramp(a))} x2={RX(b)} y2={RY(ramp(b))} stroke={C.text} strokeWidth={6} strokeLinecap="round" opacity={o} />;
};
const Peg: React.FC<{s: number; f: number; c: string; p: number}> = ({s, f, c, p}) => (
  p <= 0 ? null : <g transform={`translate(${RX(s)},${RY(f) - (1 - p) * 60})`} opacity={clamp01(p * 2)}>
    <rect x={-7} y={-6} width={14} height={34} rx={3} fill={c} />
    <circle r={13} fill={c} stroke={C.bg} strokeWidth={3} />
  </g>
);

// ================================================================ S0206 P1-W3: the score as a ramp
export const S0206: React.FC = () => {
  const S = useS();
  const q = ez(S, 'sum', 50);
  const plotO = 1 - lin(S, 'sum', 12, 44);
  const axesO = lin(S, 'sum', 14, 40);
  const fAx = ez(S, 'eq', 20);
  const peg1 = S.on('ten') ? S.sp('ten', 0, {damping: 9, stiffness: 200}) : 0;
  const peg2 = S.on('eighteen') ? S.sp('eighteen', 0, {damping: 9, stiffness: 200}) : 0;
  const rampT = ez(S, 'eighteen', 40, 10);
  const run = ez(S, 'eight', 16), fall = ez(S, 'drops', 16);
  const slice = ez(S, 'quarter', 20);
  const cross = ez(S, 'halves', 16);
  const bigger = S.on('bigger') ? Math.max(0, 1 - S.lin('bigger', 40, 10)) : 0;
  // magnified slice: s from 11 to 12
  const MB = {x: 820, y: 196, w: 300, h: 190};
  return (
    <>
      <QStrip k={1} part={3} text={STRIP1[2]} />
      <FlatPlot p={PW} q={q} o={plotO} />
      <Svg>
        <RampAxes o={axesO} f={fAx} />
        {bigger > 0 ? <rect x={RX(5.6)} y={RY(0) - 70} width={RX(14) - RX(5.6)} height={90} rx={12} fill={rgba(C.blue, 0.14 * bigger)} /> : null}
        <RampPts o={axesO} />
        <RampLine t={rampT} />
        <Peg s={10} f={1} c={C.blue} p={peg1} />
        <Peg s={18} f={-1} c={C.red} p={peg2} />
        {run > 0 ? <g opacity={run}>
          <line x1={RX(10)} y1={RY(1)} x2={RX(lerp(10, 18, run))} y2={RY(1)} stroke={C.slate} strokeWidth={3} strokeDasharray="10 7" />
          <path d={`M${RX(10)},${RY(1) - 22} L${RX(10)},${RY(1) - 34} L${RX(18)},${RY(1) - 34} L${RX(18)},${RY(1) - 22}`} fill="none" stroke={C.slate} strokeWidth={3} />
          {txt(RX(14), RY(1) - 48, '8', C.slate, 34, 1, 'middle')}
        </g> : null}
        {fall > 0 ? <g opacity={fall}>
          <line x1={RX(18)} y1={RY(1)} x2={RX(18)} y2={RY(lerp(1, -1, fall))} stroke={C.slate} strokeWidth={3} strokeDasharray="10 7" />
          <path d={`M${RX(18) + 22},${RY(1)} L${RX(18) + 34},${RY(1)} L${RX(18) + 34},${RY(-1)} L${RX(18) + 22},${RY(-1)}`} fill="none" stroke={C.slate} strokeWidth={3} />
          {txt(RX(18) + 50, RY(0) - 14, '2', C.slate, 34)}
        </g> : null}
        {slice > 0 ? <g opacity={slice}>
          <line x1={RX(11)} y1={RY(ramp(11))} x2={RX(12)} y2={RY(ramp(12))} stroke={C.violet} strokeWidth={12} strokeLinecap="round" />
          <line x1={RX(12)} y1={RY(ramp(12))} x2={MB.x} y2={MB.y + MB.h} stroke={rgba(C.violet, 0.5)} strokeWidth={2} strokeDasharray="5 6" />
          <line x1={RX(12)} y1={RY(ramp(12))} x2={MB.x} y2={MB.y} stroke={rgba(C.violet, 0.5)} strokeWidth={2} strokeDasharray="5 6" />
          <rect x={MB.x} y={MB.y} width={MB.w} height={MB.h} rx={14} fill={rgba(C.panel, 0.95)} stroke={C.violet} strokeWidth={2.5} />
          <line x1={MB.x + 40} y1={MB.y + 50} x2={MB.x + 240} y2={MB.y + 100} stroke={C.violet} strokeWidth={7} strokeLinecap="round" />
          <line x1={MB.x + 40} y1={MB.y + 50} x2={MB.x + 240} y2={MB.y + 50} stroke={C.slate} strokeWidth={2.5} strokeDasharray="7 6" />
          <line x1={MB.x + 240} y1={MB.y + 50} x2={MB.x + 240} y2={MB.y + 100} stroke={C.slate} strokeWidth={2.5} strokeDasharray="7 6" />
          {txt(MB.x + 140, MB.y + 38, '1', C.slate, 30, 1, 'middle')}
          {txt(MB.x + 252, MB.y + 86, '1/4', C.slate, 30)}
          {txt(MB.x + 20, MB.y + MB.h - 22, 'one step of s', C.dim, 22, 1, 'start', 600)}
        </g> : null}
        {cross > 0 ? <g opacity={cross}>
          <circle cx={RX(14)} cy={RY(0)} r={14} fill={C.gold} />
          {txt(RX(14) + 6, RY(0) + 76, 's = 14', C.gold, 30, 1, 'middle')}
        </g> : null}
      </Svg>
      <Work x={1180} y={240} dy={82} lines={[
        {at: 'form', t: 'f = −k·s + b', r: 'bigger where s is smaller'},
        {at: 'w', t: 'w = (−k, −k)', c: C.gold},
        {at: 'ten', t: '−10k + b = 1', r: 'edge s = 10', c: C.blue},
        {at: 'eighteen', t: '−18k + b = −1', r: 'edge s = 18', c: C.red},
        {at: 'drops', t: <>8k = 2{S.on('quarter') ? <span style={{color: C.violet}}>{'  ⇒  k = 1/4'}</span> : null}</>, r: 'subtract'},
        {at: 'halves', t: 'b = 1 + 10/4 = 7/2'},
      ]} />
      <Answer x={1180} y={760} at="halves" d={20}>
        <span style={{fontFamily: MONO}}>w = (−1/4, −1/4),  b = 7/2</span>
        <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 500, color: C.dim, marginTop: 4}}>f(x) = −(x₁ + x₂)/4 + 7/2</div>
      </Answer>
    </>
  );
};

// ================================================================ S0207 P1-W3b: drop each point on the ramp
const Plumb: React.FC<{s: number; t: number; chip: string; side?: number; c: string; dy?: number}> = ({s, t, chip, side = 1, c, dy = 0}) => {
  if (t <= 0) return null;
  const f = ramp(s), y = RY(lerp(0, f, t));
  return (
    <g>
      <line x1={RX(s)} y1={RY(0)} x2={RX(s)} y2={y} stroke={c} strokeWidth={3} strokeDasharray="7 6" />
      <circle cx={RX(s)} cy={y} r={9} fill={c} />
      {t >= 1 ? <g>
        <rect x={side > 0 ? RX(s) + 18 : RX(s) - 18 - 76} y={y - 24 + dy} width={76} height={46} rx={10} fill={rgba(c, 0.2)} stroke={c} strokeWidth={2.5} />
        {txt(side > 0 ? RX(s) + 56 : RX(s) - 56, y + 11 + dy, chip, C.text, 30, 1, 'middle')}
      </g> : null}
    </g>
  );
};
export const S0207: React.FC = () => {
  const S = useS();
  const back = ez(S, 'width', 44);               // the side view turns back to the plane
  const chartO = 1 - lin(S, 'width', 12);
  const plotO = lin(S, 'width', 10, 6);
  const pl = [ez(S, 'p1', 16), ez(S, 'p2', 16), ez(S, 'p3', 16), ez(S, 'p4', 22)];
  const arrow = S.on('width', 40) ? S.sp('width', 40, {damping: 10, stiffness: 160}) : 0;
  const triIn = ez(S, 'dist', 10), slide = ez(S, 'dist', 30, 10);
  const p = PB;
  const sh = [-slide, slide];
  return (
    <>
      <QStrip k={1} part={3} text={STRIP1[2]} />
      {chartO > 0 ? <Svg style={{opacity: chartO}}>
        <RampAxes o={1} f={1} />
        <line x1={RX(6)} y1={RY(-1)} x2={RX(24)} y2={RY(-1)} stroke={rgba(C.slate, 0.35)} strokeWidth={2} strokeDasharray="4 8" />
        <RampLine t={1} />
        <circle cx={RX(14)} cy={RY(0)} r={12} fill={C.gold} />
        <Plumb s={10} t={pl[0]} chip="+1" side={-1} c={C.blue} />
        <Plumb s={10} t={pl[1]} chip="+1" c={C.blue} dy={-44} />
        <Plumb s={18} t={pl[2]} chip="−1" c={C.red} side={-1} dy={44} />
        <Plumb s={22} t={pl[3]} chip="−2" c={C.red} side={-1} dy={44} />
        <RampPts o={1} />
      </Svg> : null}
      {plotO > 0 ? <FlatPlot p={p} q={1 - back} o={plotO} /> : null}
      {arrow > 0 ? <Svg>
        <g opacity={clamp01(arrow * 2)}>
          {seg(p, [3, 7], [lerp(5, 7, arrow), lerp(9, 11, arrow)], C.slate, 4)}
          {seg(p, [lerp(5, 3, arrow), lerp(9, 7, arrow)], [7, 11], C.slate, 4)}
          <polygon points="0,0 -20,-11 -20,11" fill={C.slate} transform={`translate(${X(p, 7)},${Y(p, 11)}) rotate(-45)`} />
          <polygon points="0,0 -20,-11 -20,11" fill={C.slate} transform={`translate(${X(p, 3)},${Y(p, 7)}) rotate(135)`} />
          {txt(X(p, 4.3) - 24, Y(p, 9.6), 'width', C.slate, 28, 1, 'end')}
        </g>
        {triIn > 0 ? <g opacity={triIn} transform={`translate(${sh[0] * p.u},${-sh[1] * p.u})`}>
          <polygon points={`${X(p, 4)},${Y(p, 6)} ${X(p, 8)},${Y(p, 6)} ${X(p, 8)},${Y(p, 10)}`} fill={rgba(C.slate, 0.12)} stroke={C.text} strokeWidth={3} />
          {txt(X(p, 6), Y(p, 6) + 34, '4', C.slate, 28, 1, 'middle')}
          {txt(X(p, 8) + 16, Y(p, 8) + 10, '4', C.slate, 28)}
        </g> : null}
      </Svg> : null}
      <Work x={1150} y={240} dy={82} lines={[
        {at: 'p1', t: 'f(2, 8) = −10/4 + 7/2 = +1', c: C.blue},
        {at: 'p2', t: 'f(6, 4) = +1', c: C.blue},
        {at: 'p3', t: 'f(8, 10) = −18/4 + 7/2 = −1', c: C.red},
        {at: 'p4', t: 'f(10, 12) = −22/4 + 7/2 = −2', c: C.red},
        {at: 'width', d: 30, t: '2 / |w| = 2 / (√2/4)', r: 'width of the gap'},
        {at: 'width', d: 50, t: '      = 4√2 ≈ 5.66', r: <span style={{opacity: S.on('dist') ? 1 : 0}}>= |c − d|</span>},
      ]} />
      <Banner at="r5" s={30}>The widest line cuts the closest gap in half; its score is +1 and −1 on the gap's edges.</Banner>
    </>
  );
};

// ================================================================ S0208 P1-Q4: a mix of support vectors
const QP4: Pl = {ox: 880, oy: 770, u: 48};
export const S0208: React.FC = () => (
  <>
    <QCard k={1} part={4} {...CARD} tx={50} tw={740} ty={150} s={52} paras={[
      {at: 'mix', runs: ['Part 4 (optional): write ', {t: 'w', b: true, mono: true, c: C.gold}, ' as a combination of the support vectors, with coefficients ', {t: 'αᵢ', mono: true, c: C.violet}, '.']},
    ]}>
      <Svg w={CARD.w} h={CARD.h}>
        <Dots p={QP4} />
        <Axes p={QP4} s={22} />
        <SLine p={QP4} s={14} c={C.gold} w={4} />
        <SLine p={QP4} s={10} c={C.slate} w={3} dash o={0.7} />
        <SLine p={QP4} s={18} c={C.slate} w={3} dash o={0.7} />
        <Four p={QP4} r={13} />
        {[[2, 8], [6, 4], [8, 10]].map((v, i) => <Flag key={i} x={X(QP4, v[0])} y={Y(QP4, v[1]) - 6} s={0.85} />)}
      </Svg>
    </QCard>
    <Ring x={1760} y={190} />
  </>
);

// ================================================================ S0209 P1-W4: arrows tip to tail
const P4P: Pl = {ox: 150, oy: 830, u: 42};
/** A violet push arrow whose tip presses on the gold line at foot q, coming from direction dir (unit, in plot coords). */
const Push: React.FC<{p: Pl; q: number[]; dir: number[]; len: number; o?: number; label?: string; lc?: string; lo?: number[]}> = ({p, q, dir, len, o = 1, label, lc = C.violet, lo = [0, 0]}) => {
  if (o <= 0 || len <= 0) return null;
  const tx = X(p, q[0]) - dir[0] * 6, ty = Y(p, q[1]) + dir[1] * 6;
  const sx = tx - dir[0] * len, sy = ty + dir[1] * len;
  const ang = Math.atan2(-dir[1], dir[0]) * 180 / Math.PI;
  const lx = (sx + tx) / 2 + 0.95 * p.u + lo[0] * p.u, ly = (sy + ty) / 2 + 0.95 * p.u + lo[1] * p.u;
  return (
    <g opacity={o}>
      <line x1={sx} y1={sy} x2={tx - dir[0] * 16} y2={ty + dir[1] * 16} stroke={C.violet} strokeWidth={8} strokeLinecap="round" />
      <polygon points="0,0 -22,-13 -22,13" fill={C.violet} transform={`translate(${tx},${ty}) rotate(${ang})`} />
      {label ? txt(lx, ly + 10, label, lc, 28, 1, 'middle') : null}
    </g>
  );
};
export const S0209: React.FC = () => {
  const S = useS();
  const p = P4P;
  const g = 1 / Math.SQRT2;
  const grow = ez(S, 'balance', 20);
  // the red push wobbles until it equals the two blue ones together
  const settle = S.on('balance') ? clamp01(S.lin('balance', 90, 10)) : 0;
  const B = 46;
  const red = grow * (2 * B + (1 - settle) * 40 * Math.cos(settle * 14));
  const tremble = S.on('balance') && settle < 1 ? Math.sin(S.f * 1.7) * 5 * (1 - settle) : 0;
  const eq = ez(S, 'equal', 14);
  const vals = ez(S, 'thirty', 14);
  const lab = (a: string, b: string) => (vals > 0.5 ? b : eq > 0 ? a : undefined);
  // inset: tip to tail, in units of a
  const IN = {x: 1400, y: 300, w: 420, h: 460};
  const iu = 18, io = [IN.x + 210, IN.y + 50 + 13 * 18];
  const ix = (v: number) => io[0] + v * iu, iy = (v: number) => io[1] - v * iu;
  const inset = ez(S, 'add', 16);
  const a1 = ez(S, 't1', 18), a2 = ez(S, 't2', 18), a3 = ez(S, 't3', 22), gw = ez(S, 'gives', 18);
  const zero = ez(S, 'zero', 12);
  return (
    <>
      <QStrip k={1} part={4} text={STRIP1[3]} />
      {/* the rule */}
      <div style={{position: 'absolute', left: 100, top: 200, opacity: lin(S, 'rule', 14), display: 'flex', alignItems: 'baseline', gap: 26, whiteSpace: 'nowrap'}}>
        <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.gold}}>w = α₁y₁x₁ + α₂y₂x₂ + α₃y₃x₃</span>
        <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, opacity: lin(S, 'sign', 12)}}>each α ≥ 0;  y is the class, so the red point enters with a minus sign</span>
      </div>
      <Svg>
        <Dots p={p} />
        <Axes p={p} s={22} />
        <g transform={`translate(${tremble * g},${tremble * g})`}>
          <SLine p={p} s={14} c={C.gold} w={5} />
        </g>
        <SLine p={p} s={10} c={C.slate} w={3} dash o={0.6} />
        <SLine p={p} s={18} c={C.slate} w={3} dash o={0.6} />
        <Four p={p} r={13} o={[1, 1, 1, 1 - 0.5 * zero]} />
        {[[2, 8], [6, 4], [8, 10]].map((v, i) => <Flag key={i} x={X(p, v[0])} y={Y(p, v[1]) - 6} s={0.85} />)}
        {zero > 0 ? txt(X(p, 10) - 26, Y(p, 12) + 10, 'α = 0', C.violet, 28, zero, 'end') : null}
        <Push p={p} q={[4, 10]} dir={[g, g]} len={B * grow} label={lab('a', '1/32')} />
        <Push p={p} q={[8, 6]} dir={[g, g]} len={B * grow} label={lab('a', '1/32')} />
        <Push p={p} q={[6, 8]} dir={[-g, -g]} len={red} label={lab('2a', '1/16')} lo={[0.7, -0.7]} />
        {/* inset grid, tip to tail */}
        {inset > 0 ? <g opacity={inset}>
          <rect x={IN.x} y={IN.y} width={IN.w} height={IN.h} rx={16} fill={rgba(C.panel, 0.95)} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
          {Array.from({length: 9}, (_, i) => -8 + 2 * i).map(v => <line key={'v' + v} x1={ix(v)} y1={iy(-9)} x2={ix(v)} y2={iy(13)} stroke={rgba(C.line, 0.6)} strokeWidth={1} />)}
          {Array.from({length: 12}, (_, i) => -8 + 2 * i).map(v => <line key={'h' + v} x1={ix(-9)} y1={iy(v)} x2={ix(9)} y2={iy(v)} stroke={rgba(C.line, 0.6)} strokeWidth={1} />)}
          <line x1={ix(-9.5)} y1={iy(0)} x2={ix(9.5)} y2={iy(0)} stroke={C.dim} strokeWidth={2} />
          <line x1={ix(0)} y1={iy(-9.5)} x2={ix(0)} y2={iy(13.5)} stroke={C.dim} strokeWidth={2} />
          <line x1={ix(-9.5)} y1={iy(-9.5)} x2={ix(5)} y2={iy(5)} stroke={rgba(C.dim, 0.4)} strokeWidth={2} strokeDasharray="5 6" />
          {txt(IN.x + 4, IN.y - 12, 'magnified, in units of a', C.dim, 22, 1, 'start', 600)}
        </g> : null}
        {a1 > 0 ? <ArrowV x1={ix(0)} y1={iy(0)} x2={ix(2 * a1)} y2={iy(8 * a1)} c={C.blue} /> : null}
        {a2 > 0 ? <ArrowV x1={ix(2)} y1={iy(8)} x2={ix(2 + 6 * a2)} y2={iy(8 + 4 * a2)} c={C.blue} /> : null}
        {a3 > 0 ? <ArrowV x1={ix(8)} y1={iy(12)} x2={ix(8 - 16 * a3)} y2={iy(12 - 20 * a3)} c={C.red} /> : null}
        {gw > 0 ? <ArrowV x1={ix(0)} y1={iy(0)} x2={ix(-8 * gw)} y2={iy(-8 * gw)} c={C.gold} w={6} /> : null}
        {a1 >= 1 ? txt(ix(-0.6), iy(5), 'a·(2, 8)', C.blue, 22, 1 - 0.6 * gw, 'end', 700) : null}
        {a2 >= 1 ? txt(ix(-1.4), iy(11.6), 'a·(6, 4)', C.blue, 22, 1 - 0.6 * gw, 'start', 700) : null}
        {a3 >= 1 ? txt(ix(2.5), iy(0.6), '−2a·(8, 10)', C.red, 22, 1 - 0.6 * gw, 'start', 700) : null}
        {gw > 0 ? txt(ix(-4) + 30, iy(-4) + 50, vals > 0.5 ? '(−1/4, −1/4) = w' : 'a·(−8, −8)', C.gold, 24, gw, 'start', 700) : null}
      </Svg>
      <Illus x={400} y={262} at="balance" t="push arrows: illustration" />
      <Work x={720} y={330} dy={70} s={30} w={660} lines={[
        {at: 'balance', t: 'α₁ + α₂ = α₃', r: 'the pushes balance', c: C.violet},
        {at: 'calla', t: 'α₁ = α₂ = a,  α₃ = 2a', r: 'symmetric about c', c: C.violet},
        {at: 't1', t: <>w = a·(2, 8){S.on('t2') ? ' + a·(6, 4)' : ''}</>},
        {at: 't3', t: '    − 2a·(8, 10)'},
        {at: 'gives', t: <>  = a·(−8, −8){S.on('thirty') ? ' = (−1/4, −1/4)' : ''}</>, c: C.gold},
        {at: 'thirty', t: '8a = 1/4  ⇒  a = 1/32', c: C.violet},
      ]} />
      <Lab x={100} y={872} s={24} c={C.dim} w={600} mono o={lin(S, 'alphas', 12, 20) * (1 - lin(S, 'r5', 10))} wt={500}>
        Without the shortcut: 6α₁ + 2α₂ = 1/4 and 2α₁ + 6α₂ = 1/4, so α₁ = α₂ = 1/32.
      </Lab>
      <Answer x={720} y={780} at="alphas" d={4} s={29} k="Answer">
        <span style={{fontFamily: MONO}}>w = (1/32)(2, 8) + (1/32)(6, 4) − (1/16)(8, 10)</span>
        <div style={{fontSize: 27, fontWeight: 600, color: C.dim}}>α = 1/32, 1/32, 1/16, and 0 for (10, 12)</div>
      </Answer>
      <Banner at="r5">Only the points on the edges hold the line in place, and their pushes balance.</Banner>
    </>
  );
};
const ArrowV: React.FC<{x1: number; y1: number; x2: number; y2: number; c: string; w?: number}> = ({x1, y1, x2, y2, c, w = 5}) => {
  const L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 2) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - ux * 12} y2={y2 - uy * 12} stroke={c} strokeWidth={w} strokeLinecap="round" />
      <polygon points="0,0 -18,-10 -18,10" fill={c} transform={`translate(${x2},${y2}) rotate(${ang})`} />
    </g>
  );
};
