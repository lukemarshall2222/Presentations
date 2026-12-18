// S4 Shape the sum, second half: dividing by a constant with a multiply and a shift (a balance), scaling the input
// (levels on an engraved plate), the squared scale (barrelDistortion), and where the error comes from (blots).
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {levels} from '@remotion/effects/levels';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {C, FONT, HAND, MONO, SERIF, H, In, Ring, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Sheet, Shadow} from '../world';
import {Code, Fm, Lbl, Note, ez, li, since, lerp, clamp01, smooth, fmt, gen, R} from '../motifs';
import {bakeMatter, snapAt, Matter} from '../lib3d';

// ================================================================ the balance (S0405, S0406)
const ROWS = V.div6.rows as number[][];          // [M, 2^S, S, error %]
const KDEG = 2;                                   // beam tilt in degrees per percent of error
const PX = 1280, PY = 400, HB = 360, NEEDLE = 330;
const frac = (m: number, d: number) => `${fmt(m)}/${fmt(d)}`;
/** A brass weight with its fraction stamped on it. */
const Weight: React.FC<{x: number; y: number; t: string; o?: number}> = ({x, y, t, o = 1}) => { const hw = Math.max(62, t.length * 9 + 18); return (
  <g opacity={o}>
    <rect x={x - hw} y={y - 56} width={2 * hw} height={56} rx={8} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
    <rect x={x - 30} y={y - 70} width={60} height={16} rx={5} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
    <text x={x} y={y - 18} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={30} fill={C.ink}>{t}</text>
  </g>
); };
/** The balance: ang in degrees, positive when the right pan is lower. green: how lit the 1% band is. */
const Balance: React.FC<{ang: number; left: string; right: string; rightO?: number; rightDrop?: number; green?: number}> = ({ang, left, right, rightO = 1, rightDrop = 0, green = 0}) => {
  const a = ang * Math.PI / 180, ex = HB * Math.cos(a), ey = HB * Math.sin(a);
  const ends: [number, number][] = [[PX - ex, PY - ey], [PX + ex, PY + ey]];
  const pan = (x: number, y: number) => <g>
    <line x1={x} y1={y} x2={x - 90} y2={y + 200} stroke="#8d7440" strokeWidth={3} />
    <line x1={x} y1={y} x2={x + 90} y2={y + 200} stroke="#8d7440" strokeWidth={3} />
    <path d={`M ${x - 110} ${y + 200} Q ${x} ${y + 250} ${x + 110} ${y + 200} Z`} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2.5} />
  </g>;
  // an annular sector below the pivot, from -d to +d degrees off the vertical
  const pt = (r: number, d: number) => `${PX + r * Math.sin(d * Math.PI / 180)} ${PY + r * Math.cos(d * Math.PI / 180)}`;
  const sector = (r0: number, r1: number, d: number) => `M ${pt(r1, -d)} A ${r1} ${r1} 0 0 0 ${pt(r1, d)} L ${pt(r0, d)} A ${r0} ${r0} 0 0 1 ${pt(r0, -d)} Z`;
  const band = KDEG * 1;
  return <g>
    {/* the stand */}
    <rect x={PX - 220} y={900} width={440} height={40} rx={8} fill="url(#w-mah)" stroke="#1d0d08" strokeWidth={2} />
    <rect x={PX - 16} y={PY} width={32} height={900 - PY} fill="url(#w-brassH)" stroke="#6e5018" strokeWidth={1.5} />
    {/* the scale plate under the needle */}
    <path d={sector(NEEDLE - 20, NEEDLE + 40, 32)} fill="#efe3c4" stroke="#6e5018" strokeWidth={3} />
    <path d={sector(NEEDLE - 18, NEEDLE + 38, band)} fill={C.green} opacity={0.55 + 0.45 * green} />
    {[12.5, 6.25, 3.125].map(e => [-1, 1].map(s => { const d = s * KDEG * e * Math.PI / 180; return <line key={`${e}${s}`} x1={PX + (NEEDLE + 40) * Math.sin(d)} y1={PY + (NEEDLE + 40) * Math.cos(d)} x2={PX + (NEEDLE + 12) * Math.sin(d)} y2={PY + (NEEDLE + 12) * Math.cos(d)} stroke={C.ink} strokeWidth={2.5} />; }))}
    {[12.5, 6.25].map(e => { const d = -KDEG * e * Math.PI / 180; return <text key={e} x={PX + (NEEDLE + 70) * Math.sin(d)} y={PY + (NEEDLE + 70) * Math.cos(d) + 8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>{e}%</text>; })}
    <text x={PX} y={PY + NEEDLE + 74} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={green > 0.5 ? C.greenL : '#9fc79a'}>1%</text>
    {/* the beam and its needle */}
    <g transform={`rotate(${ang} ${PX} ${PY})`}>
      <line x1={PX} y1={PY} x2={PX} y2={PY + NEEDLE + 30} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${PX - HB - 10} ${PY - 8} L ${PX + HB + 10} ${PY - 8} L ${PX + HB + 10} ${PY + 8} L ${PX - HB - 10} ${PY + 8} Z`} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
      <path d={`M ${PX - 40} ${PY + 8} L ${PX} ${PY - 50} L ${PX + 40} ${PY + 8} Z`} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={2} />
    </g>
    <circle cx={PX} cy={PY} r={14} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
    {pan(...ends[0])}{pan(...ends[1])}
    <Weight x={ends[0][0]} y={ends[0][1] + 222} t={left} />
    <Weight x={ends[1][0]} y={ends[1][1] + 222 - rightDrop} t={right} o={rightO} />
  </g>;
};

// ================================================================ S0405 An empty pan (pause)
export const S0405: React.FC = () => {
  const S = useS();
  const tip = S.on('three') ? S.sp('three', 6, {damping: 9, stiffness: 60}) : 0;
  const [m, d, sh, err] = ROWS[0];
  return <>
    <H>Pause: divide by six with a shift</H>
    <Code at="six" x={110} y={250} s={34} text={'x / 6   →   (x × M) >> S'} />
    <In at="six" d={20} x={110} y={360}><Fm s={44}>{`1/6 = ${(1 / 6).toFixed(5)}`}</Fm></In>
    <In at="three" x={110} y={450}><Fm s={40}>{`M = ${m}, S = ${sh}:  ${frac(m, d)} = ${(m / d).toFixed(4)}`}</Fm></In>
    <In at="three" d={14} x={110} y={510}><Fm s={40} c="#e88a7e" plain>{`${err}% too big`}</Fm></In>
    <In at="smallest" x={110} y={620}><Fm s={40} c={C.brassL}>smallest S, and its M, within 1%?</Fm></In>
    {S.on('three') ? <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} opacity={li(S, 'three', 10)}>
      <Balance ang={KDEG * err * tip} left="1/6" right={frac(m, d)} />
    </svg> : null}
    <Illus x={110} y={980} t="balance: illustration" at="three" />
    <Ring x={1720} y={820} />
  </>;
};

// ================================================================ S0406 The beam comes level (Matter.js hinge)
const SWAP = [0, 12, 36, 60, 84];                 // frames after {eight}: rows 1 to 4 (to 43/256)
export const S0406: React.FC = () => {
  const S = useS();
  const sw = [...SWAP.map(f => S.at('eight', f)), S.at('halves', 0), S.at('halves', 20), S.at('halves', 40), S.at('halves', 56)];
  const rowAt = (f: number) => { let r = 0; sw.forEach((t, k) => { if (f >= t) r = k; }); return r; };
  // the hinge: the beam on its pivot, pulled by two springs towards the tilt set from the computed error
  const snaps = useMemo(() => bakeMatter(S.dur + 2, (e) => {
    e.gravity.y = 0;
    const beam = Matter.Bodies.rectangle(PX, PY, 2 * HB, 16, {density: 0.002, frictionAir: 0.03});
    const tgt = (a: number) => [{x: PX + HB * Math.cos(a), y: PY + HB * Math.sin(a)}, {x: PX - HB * Math.cos(a), y: PY - HB * Math.sin(a)}];
    const t0 = tgt(0);
    const piv = Matter.Constraint.create({pointA: {x: PX, y: PY}, bodyB: beam, pointB: {x: 0, y: 0}, length: 0, stiffness: 1});
    const sR = Matter.Constraint.create({pointA: t0[0], bodyB: beam, pointB: {x: HB, y: 0}, length: 0, stiffness: 0.003, damping: 0.015});
    const sL = Matter.Constraint.create({pointA: t0[1], bodyB: beam, pointB: {x: -HB, y: 0}, length: 0, stiffness: 0.003, damping: 0.015});
    Matter.Composite.add(e.world, [beam, piv, sR, sL]);
    Matter.Body.setAngle(beam, KDEG * ROWS[0][3] * Math.PI / 180);
    return {track: [beam], each: (k: number) => { const tt = tgt(KDEG * ROWS[rowAt(k)][3] * Math.PI / 180); sR.pointA = tt[0]; sL.pointA = tt[1]; }};
  }), [S.dur, ...sw]);
  const ang = snapAt(snaps, S.f)[0].a * 180 / Math.PI;
  const row = rowAt(S.f);
  const [m, d] = ROWS[row];
  const drop = 30 * (1 - clamp01((S.f - sw[row]) / 6));
  const lit = S.f >= sw[4] + 14;
  const green = Math.abs(ang) <= KDEG ? 1 : 0;
  const x245 = 245, q = (x245 * 171) >> 10;
  return <>
    <H>Answer: forty-three, shifted by eight</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Balance ang={ang} left="1/6" right={frac(m, d)} rightDrop={drop} green={green} />
      {/* the table, filling row by row */}
      <text x={130} y={258} fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={2} fill={C.dim}>M / 2^S</text>
      <text x={430} y={258} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={2} fill={C.dim}>TOO BIG</text>
      {ROWS.map(([mm, dd, , e], k) => S.f < sw[k] ? null : <g key={k} opacity={clamp01((S.f - sw[k]) / 6)}>
        {k === 4 && lit ? <rect x={112} y={272 + k * 46} width={340} height={42} rx={6} fill={rgba(C.green, 0.45)} /> : null}
        <text x={130} y={304 + k * 46} fontFamily={SERIF} fontWeight={k === 4 ? 700 : 500} fontSize={32} fill={C.text}>{frac(mm, dd)}</text>
        <text x={430} y={304 + k * 46} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={28} fill={e < 1 ? C.greenL : '#e88a7e'}>{e.toFixed(e >= 10 ? 1 : e >= 1 ? 2 : 2)}%</text>
      </g>)}
    </svg>
    <In at="halves" x={110} y={700}><Fm s={34} c={C.brassL} plain>each extra bit of shift halves the error</Fm></In>
    <In at="big" x={110} y={760}><Fm s={38} plain>{`${x245} × 171 = ${fmt(x245 * 171)} ≫ 10 = `}</Fm><Fm s={38} w={700} c={C.brassL} plain>{String(q)}</Fm><Fm s={30} c={C.dim} plain>{`   (${x245} ÷ 6 = ${(x245 / 6).toFixed(2)})`}</Fm></In>
    <In at="five15" x={110} y={830}><Fm s={34} c="#e88a7e" plain>{`exact only up to ${V.div6.first171 - 1}; from ${V.div6.first171}, sometimes one too many`}</Fm></In>
    <Note at="test" x={110} y={900} s={28}>test it across your range</Note>
    <Note at="compiler" x={110} y={962} s={28}>a constant divisor: the compiler may do it, exactly</Note>
    <Illus x={1520} y={968} t="balance: illustration" />
  </>;
};

// ================================================================ S0407 Opening up the range (levels)
const SI = V.scaleIn;
const PL = {x: 230, y: 380, w: 1460, h: 420};
/** The engraved plate: tone and curve both quantised. s is the scale (1 = plain integers, 1,024 = scaled). */
const Plate: React.FC<{s: number; ob: number; ow: number}> = ({s, ob, ow}) => {
  const lo = [58, 40, 16], hi = [246, 227, 168];
  const tone = (v: number) => { const t = v * 0.5 + 0.5; return `rgb(${lo.map((c, i) => Math.round(255 * (ob + ((c + (hi[i] - c) * t) / 255) * (ow - ob)))).join(',')})`; };
  const N = 292, q = (x: number) => Math.round(x * s) / s;
  const xs = d3.range(N + 1).map(i => -Math.PI + (2 * Math.PI * i) / N);
  const X = (x: number) => 40 + ((x + Math.PI) / (2 * Math.PI)) * (PL.w - 80), Y = (v: number) => PL.h / 2 - v * (PL.h / 2 - 50);
  const ys = xs.map(x => q(Math.sin(Math.max(-Math.PI, Math.min(Math.PI, q(x))))));
  const pts = xs.map((x, i) => [X(x), Y(ys[i])] as [number, number]);
  return (
    <svg width={PL.w} height={PL.h} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={PL.w} height={PL.h} rx={14} fill={tone(0)} />
      {xs.slice(0, -1).map((x, i) => <rect key={i} x={X(x)} y={34} width={X(xs[i + 1]) - X(x) + 0.6} height={PL.h - 68} fill={tone(ys[i])} />)}
      <path d={d3.line().curve(d3.curveStepAfter)(pts)!} fill="none" stroke={tone(-1)} strokeWidth={9} strokeLinejoin="round" />
      <path d={d3.line().curve(d3.curveStepAfter)(pts)!} fill="none" stroke={tone(1)} strokeWidth={3} strokeLinejoin="round" transform="translate(-2,-2)" />
      <rect x={6} y={6} width={PL.w - 12} height={PL.h - 12} rx={10} fill="none" stroke={tone(-0.6)} strokeWidth={6} />
    </svg>
  );
};
export const S0407: React.FC = () => {
  const S = useS();
  // the levels window: output black down, output white up, while the scale refines from 1 to 1,024
  const w0 = S.at('scale', 4), w1 = S.at('scale', 64);
  const p = smooth(clamp01((S.f - w0) / (w1 - w0 - 12)));
  const ob = lerp(0.43, 0, p), ow = lerp(0.57, 1, p);
  const s = 2 ** Math.round(10 * p);
  const inWin = S.f >= w0 && S.f <= w1;
  return <>
    <H>Scale the input</H>
    <In at="minus" x={110} y={232}><Fm s={40} plain>{'sine: input −π … π, output −1 … 1'}</Fm></In>
    <In at="seven" x={110} y={296}><Fm s={36} c="#e88a7e" plain>{`as integers: input −3 … 3, ${SI.inputs.length} values · output ${[...new Set(SI.plain as number[])].sort().map(v => (v < 0 ? '−' + -v : String(v))).join(', ')}`}</Fm></In>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><Shadow x={PL.x} y={PL.y} w={PL.w} h={PL.h} r={14} o={0.6} /></svg>
    <Fx x={PL.x} y={PL.y} w={PL.w} h={PL.h} effects={inWin ? [levels({outputBlack: ob, outputWhite: ow})] : []}>
      <Plate s={S.f < w0 ? 1 : s} ob={inWin ? 0 : ob} ow={inWin ? 1 : ow} />
    </Fx>
    {S.on('seven') ? <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}} opacity={li(S, 'seven', 10) * (1 - li(S, 'scale', 10))}>
      {(SI.inputs as number[]).map((v, i) => { const x = PL.x + 40 + ((v + Math.PI) / (2 * Math.PI)) * (PL.w - 80); return <g key={i}>
        <circle cx={x} cy={PL.y + PL.h + 30} r={7} fill={C.brassL} />
        <text x={x} y={PL.y + PL.h + 70} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.text}>{v < 0 ? '−' + -v : v}→{SI.plain[i] < 0 ? '−' + -SI.plain[i] : SI.plain[i]}</text>
      </g>; })}
    </svg> : null}
    <In at="scale" d={10} x={110} y={860}><Fm s={36} plain>{`× 1,024: input −${fmt(SI.scaledIn)} … ${fmt(SI.scaledIn)}, ${fmt(SI.nIn)} values`}</Fm></In>
    <In at="answer" x={110} y={920}><Fm s={36} plain>{'output −1,024 … 1,024, '}</Fm><Fm s={36} c={C.brassL} w={700} plain>{`${fmt(SI.nOut)} levels`}</Fm><Fm s={30} c={C.dim} plain>{'  (remember the × 1,024)'}</Fm></In>
    <Lbl at="bigger" x={PL.x + PL.w - 300} y={PL.y - 52} s={26} back={false} c={C.dim}>engraved plate: the sine</Lbl>
    <Illus x={1540} y={980} t="plate: illustration" at="bigger" />
  </>;
};

// ================================================================ S0408 Swelling (barrelDistortion)
const FS = V.fsinFull;
const FSX = FS.x as number[], FSY = FS.y as number[];
const CH = {x: 180, y: 330, w: 760, h: 460};              // the chart
const FXB = {x: 60, y: 240, w: 1000, h: 640};             // the effect's canvas: room for the bulge
const cxs = d3.scaleLinear().domain([-3216, 3216]).range([40, CH.w - 40]);
const cys = d3.scaleLinear().domain([-1150, 1150]).range([CH.h - 30, 30]);
/** The scaled sine on its grid, flat colours (it sits inside the effect). */
const Chart: React.FC<{mark?: number}> = ({mark = 0}) => (
  <g>
    <rect x={0} y={0} width={CH.w} height={CH.h} fill={C.paper} />
    {d3.range(-3072, 3073, 512).map(v => <line key={v} x1={cxs(v)} x2={cxs(v)} y1={20} y2={CH.h - 20} stroke="#9fb6c2" strokeWidth={1.5} />)}
    {d3.range(-1024, 1025, 256).map(v => <line key={v} x1={30} x2={CH.w - 30} y1={cys(v)} y2={cys(v)} stroke="#9fb6c2" strokeWidth={1.5} />)}
    <line x1={30} x2={CH.w - 30} y1={cys(0)} y2={cys(0)} stroke={C.ink} strokeWidth={2} />
    <line x1={cxs(0)} x2={cxs(0)} y1={20} y2={CH.h - 20} stroke={C.ink} strokeWidth={2} />
    <path d={d3.line()(FSX.map((x, i) => [cxs(x), cys(FSY[i])]))!} fill="none" stroke="#1f2a44" strokeWidth={5} />
    {[[1024, '1,024'], [-1024, '−1,024']].map(([v, l]) => <text key={l} x={cxs(0) - 10} y={cys(v as number) + 8} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.ink}>{l}</text>)}
    {[[-3216, '−3,216'], [3216, '3,216']].map(([v, l]) => <text key={l} x={cxs(v as number)} y={CH.h - 10} textAnchor={(v as number) < 0 ? 'start' : 'end'} fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.ink}>{l}</text>)}
    {mark > 0 ? <g opacity={mark}>
      <line x1={cxs(1608)} x2={cxs(1608)} y1={cys(0)} y2={cys(1024) - 10} stroke={C.red} strokeWidth={2.5} strokeDasharray="6 5" />
      <circle cx={cxs(1608)} cy={cys(V.fsin.pi2)} r={9} fill={C.red} />
    </g> : null}
  </g>
);
export const S0408: React.FC = () => {
  const S = useS();
  const sw0 = S.at('sq', 50), sw1 = S.at('sq', 90), snap0 = S.at('shift', 10), snap1 = S.at('shift', 18);
  const amt = 0.55 * smooth(clamp01((S.f - sw0) / (sw1 - sw0))) * (1 - clamp01((S.f - snap0) / (snap1 - snap0)));
  const inWin = S.f >= sw0 && S.f <= snap1;
  const nx = CH.w / FXB.w, ny = CH.h / FXB.h, grow = 1 + amt * (nx * nx + ny * ny) / 2;
  const pinY = lerp(FXB.y - 40, CH.y + 50, smooth(clamp01((S.f - S.at('shift')) / 10)));
  const mark = S.on('quarter') ? li(S, 'quarter', 10) : 0;
  const cx = CH.x + CH.w / 2 - FXB.x, cy = CH.y + CH.h / 2 - FXB.y;
  const k171 = 1024 / 6, k8 = 1024 / 120;
  return <>
    <H>Scale once, and only once</H>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Shadow x={CH.x} y={CH.y} w={CH.w} h={CH.h} r={4} o={0.55} />
    </svg>
    <Fx x={FXB.x} y={FXB.y} w={FXB.w} h={FXB.h} effects={inWin ? [barrelDistortion({amount: amt})] : []}>
      <svg width={FXB.w} height={FXB.h} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${cx},${cy}) scale(${grow}) translate(${-CH.w / 2},${-CH.h / 2})`}><Chart mark={mark} /></g>
      </svg>
    </Fx>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {/* the chart's true edge, so the bulge shows past it */}
      <rect x={CH.x} y={CH.y} width={CH.w} height={CH.h} fill="none" stroke={rgba(C.brassL, 0.85)} strokeWidth={3} strokeDasharray="10 7" />
      <text x={CH.x} y={CH.y - 14} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>sine × 1,024, input × 1,024</text>
      {S.on('shift') ? <g transform={`translate(${CH.x + CH.w - 44},${pinY})`}>
        <circle cx={0} cy={0} r={26} fill="url(#w-brassR)" stroke="#6e5018" strokeWidth={2} />
        <rect x={-5} y={24} width={10} height={30} rx={3} fill="#8d7440" />
        <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.ink}>≫10</text>
      </g> : null}
    </svg>
    <In at="sq" x={1110} y={250}><Fm s={34} plain>{`1,608 × 1,608 = ${fmt(FS.sq)}`}</Fm></In>
    <In at="sq" d={50} x={1110} y={300}><Fm s={28} c="#e88a7e" plain>the scale, squared: × 1,024 × 1,024</Fm></In>
    <Code at="shift" x={1110} y={360} s={30} text={'xSq = (x * x) >> 10;'} tag="÷ 1,024" />
    <In at="shift" d={12} x={1110} y={450}><Fm s={34} plain>{`${fmt(FS.sq)} ≫ 10 = ${fmt(FS.sqShift)}`}</Fm></In>
    <In at="consts" x={1110} y={530}><Fm s={28} c={C.dim} plain>constants, scaled too:</Fm></In>
    <In at="c171" x={1110} y={576}><Fm s={36} plain>{`1,024/3! = ${k171.toFixed(2)} → `}</Fm><Fm s={36} w={700} c={C.brassL} plain>{String(Math.round(k171))}</Fm></In>
    <In at="c8" x={1110} y={630}><Fm s={36} plain>{`1,024/5! = ${k8.toFixed(2)} → `}</Fm><Fm s={36} w={700} c={C.brassL} plain>{String(Math.trunc(k8))}</Fm></In>
    <In at="c7" x={1110} y={684}><Fm s={36} plain>{'7! = 5,040'}</Fm><Fm s={28} c={C.dim} plain>{'  still a division, by a constant'}</Fm></In>
    <In at="quarter" x={1110} y={770}><Fm s={32} plain>{'at x = 1,608 (π/2): sine '}</Fm><Fm s={38} w={700} c="#e88a7e" plain>{fmt(V.fsin.pi2)}</Fm></In>
    <In at="quarter" d={10} x={1110} y={822}><Fm s={30} c={C.dim} plain>should be 1,024</Fm></In>
  </>;
};

// ================================================================ S0409 Three blots
const PARTS = V.fsin.parts as number[];          // series, 171 for 170.67, 8 for 8.53, rounding (× 1)
const P12 = V.parts12 as number[];               // at 4,096: series, 683 for 682.67, 34 for 34.13
const BMAX = Math.max(...PARTS.map(Math.abs));
const rOf = (p: number) => 150 * Math.sqrt(Math.abs(p) / BMAX);
/** An ink blot of radius r: a ragged disc with a few splashes, seeded. */
const Blot: React.FC<{x: number; y: number; r: number; seed: string; t: number}> = ({x, y, r, seed, t}) => {
  if (t <= 0) return null;
  const n = 36, rr = r * Math.min(1, t * 1.3);
  const pts = d3.range(n).map(i => { const a = (i / n) * Math.PI * 2, k = 1 + 0.16 * (rnd(seed + i) - 0.5) + 0.08 * Math.sin(a * 5 + rnd(seed) * 6); return [x + Math.cos(a) * rr * k, y + Math.sin(a) * rr * k] as [number, number]; });
  return <g opacity={Math.min(1, t * 2)}>
    <path d={d3.line().curve(d3.curveCardinalClosed)(pts)!} fill="#1f2433" />
    {[0, 1, 2].map(i => <circle key={i} cx={x + Math.cos(rnd(seed + 'a' + i) * 6.28) * rr * 1.25} cy={y + Math.sin(rnd(seed + 'a' + i) * 6.28) * rr * 1.25} r={Math.max(2, rr * 0.07 * (1 + rnd(seed + 'r' + i)))} fill="#1f2433" />)}
  </g>;
};
const BL = {x: 150, y: 360, w: 1520, h: 520};
export const S0409: React.FC = () => {
  const S = useS();
  // the blotter turns over at {scale}: scaleX 1 → 0 (old side), 0 → 1 (fresh side)
  const flip = clamp01((S.f - S.at('scale', 4)) / 24), sx = Math.abs(Math.cos(Math.PI * flip)), fresh = flip > 0.5;
  const XS = [BL.x + 280, BL.x + 640, BL.x + 1010, BL.x + 1330];
  const cy = BL.y + 230;
  const grow = (k: string, d = 0) => S.on(k, d) ? clamp01((S.f - S.at(k, d)) / 14) : 0;
  const before = [
    {p: PARTS[0], t: grow('series'), lab: 'the series, 4 terms'},
    {p: PARTS[1], t: grow('series', 40), lab: '171 for 170.67'},
    {p: PARTS[2], t: grow('one'), lab: '8 for 8.53'},
    {p: PARTS[3], t: grow('series', 54), lab: 'rounding in shifts'},
  ];
  const after = [
    {p: P12[0], t: 1, lab: 'the series, 4 terms'},
    {p: P12[1], t: 1, lab: '683 for 682.67'},
    {p: P12[2], t: 1, lab: '34 for 34.13'},
  ];
  const set = fresh ? after : before;
  const ringI = fresh ? 0 : 2;
  const ringOn = fresh ? S.on('biggest') : S.on('costs');
  const ring = gen.ellipse(XS[ringI], cy, rOf(set[ringI].p) * 2 + 70, rOf(set[ringI].p) * 2 + 60, {roughness: 1.4, strokeWidth: 4, stroke: C.pencil, seed: fresh ? 11 : 5});
  const sgn = (v: number) => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(3);
  return <>
    <H>Find the biggest error</H>
    <In at="half" x={110} y={232}><Fm s={36} plain>{'at π (x = 3,216): wanted 0, got '}</Fm><Fm s={40} w={700} c="#e88a7e" plain>{String(V.fsin.atPi)}</Fm><Fm s={30} c={C.dim} plain>{` (× 1,024): a quarter off`}</Fm></In>
    <In at="measure" x={110} y={296}><Fm s={32} c={C.brassL} plain>where from? measure it</Fm></In>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(${BL.x + BL.w / 2},0) scale(${Math.max(0.02, sx)},1) translate(${-BL.x - BL.w / 2},0)`}>
        <Shadow x={BL.x} y={BL.y} w={BL.w} h={BL.h} r={6} o={0.55} />
        <rect x={BL.x} y={BL.y} width={BL.w} height={BL.h} rx={6} fill={fresh ? '#ecd9cf' : '#e6d0c4'} />
        {[[BL.x, BL.y, 1, 1], [BL.x + BL.w, BL.y, -1, 1], [BL.x, BL.y + BL.h, 1, -1], [BL.x + BL.w, BL.y + BL.h, -1, -1]].map(([x, y, a, b], i) => <path key={i} d={`M ${x} ${y} l ${a * 90} 0 L ${x} ${y + b * 90} Z`} fill="url(#w-leather)" />)}
        {set.map((b, i) => <g key={i}>
          <Blot x={XS[i]} y={cy} r={Math.max(6, rOf(b.p))} seed={(fresh ? 'n' : 'o') + i} t={b.t} />
          {b.t > 0 ? <g opacity={clamp01(b.t * 2)}>
            <text x={XS[i]} y={BL.y + BL.h - 90} textAnchor="middle" fontFamily={SERIF} fontSize={30} fill={C.ink}>{b.lab}</text>
            <text x={XS[i]} y={BL.y + BL.h - 46} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={i === ringI ? C.red : C.ink}>{sgn(b.p)}</text>
          </g> : null}
        </g>)}
        {ringOn && flip === 0 || (fresh && S.on('biggest')) ? <R d={ring} t={fresh ? li(S, 'biggest', 16) : li(S, 'costs', 16)} /> : null}
      </g>
    </svg>
    <In at="scale" d={30} x={110} y={920}><Fm s={34} plain>{'scale by 4,096 (683 and 34): worst error '}</Fm><Fm s={34} plain c="#e88a7e">{V.fsin.worst10.toFixed(2)}</Fm><Fm s={34} plain>{' → '}</Fm><Fm s={38} w={700} plain c={C.greenL}>{V.fsin.worst12.toFixed(2)}</Fm></In>
    <Note at="biggest" x={1180} y={920} s={28}>spend your time on the biggest first</Note>
    <Illus x={1560} y={296} t="blotter: illustration" at="series" />
  </>;
};
