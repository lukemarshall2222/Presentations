// Scenes for section 3: PID, one term at a time (S3-1 P, S3-2 I, S3-3 D, S3-4 the servo)
// The response curves are the joint simulation in motifs.tsx (sim, CURVES), drawn over compressed windows.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Joint, tipOf, TorqueArc, Arr, Spring, Capstan, Dashpot, LoopRing, ringPos, plotG, PlotAxes, Curve, angAt, peakOf, CURVES, CC, Sans, Mono, GREY, txt, lerp, clamp01, mix, bell, useFade, useEase, eqx, CurveK} from '../motifs';

const DEG = Math.PI / 180;
type SS = ReturnType<typeof useS>;
// shared layout of S3-1 … S3-3
const PX = 420, PY = 470, L = 340;
const P = plotG(1090, 270, 700, 440);
const AX = PX + L + 70, AY = PY; // the spring's anchor on the target line

/** Simulated time (s) at the current frame, from a piecewise map of [key, simulated time] pairs. */
const tmap = (S: SS, pts: [string, number][]) => {
  if (!S.on(pts[0][0])) return 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = S.at(pts[i][0]), b = S.at(pts[i + 1][0]);
    if (S.f < b) return lerp(pts[i][1], pts[i + 1][1], clamp01((S.f - a) / Math.max(1, b - a)));
  }
  return pts[pts.length - 1][1];
};
/** The formula under the plot: P, then + I, then + D. */
const Formula: React.FC<{i?: number; d?: number; o?: number}> = ({i = 0, d = 0, o = 1}) => (
  <div style={{position: 'absolute', left: P.x - 30, top: 812, ...txt(38, 700, C.text, true), opacity: o}}>
    <span style={{color: C.text}}>u = </span><span style={{color: C.blue}}>Kp · e</span>
    {i > 0 ? <span style={{color: C.green, opacity: i}}> + Ki ∫ e dt</span> : null}
    {d > 0 ? <span style={{color: C.amber, opacity: d}}> + Kd de/dt</span> : null}
  </div>
);
/** The spring from the target line to the link's tip (illustration of P), with a push arrow ∝ error. */
const PSpring: React.FC<{th: number; o?: number; thick?: number; arrow?: number; slack?: boolean}> = ({th, o = 1, thick = 0, arrow = 1, slack}) => {
  const t = tipOf(PX, PY, L, th);
  const e = 90 - th;
  const dx = Math.cos(th * DEG), dy = -Math.sin(th * DEG); // direction of increasing θ at the tip
  const len = Math.hypot(AX - t.x, AY - t.y);
  return (
    <g opacity={o}>
      <Spring x1={AX} y1={AY} x2={t.x + 34 * (AX - t.x) / Math.max(1, len)} y2={t.y + 34 * (AY - t.y) / Math.max(1, len)} n={Math.max(4, Math.min(12, Math.round(len / 24)))} hw={12 + 6 * thick} w={4 + 4 * thick} c={slack ? rgba(C.blue, 0.55) : C.blue} />
      <circle cx={AX} cy={AY} r={7} fill={C.blue} />
      {arrow > 0 && e > 1 && !slack ? <Arr x1={t.x + dx * 44} y1={t.y + dy * 44} x2={t.x + dx * (44 + Math.min(150, e * 1.6))} y2={t.y + dy * (44 + Math.min(150, e * 1.6))} c={C.blue} w={Math.max(3, Math.min(12, e * 0.12 + 2))} o={arrow} /> : null}
    </g>
  );
};
const Bracket: React.FC<{a0: number; a1: number; x: number; c?: string; label?: string; o?: number}> = ({a0, a1, x, c = C.red, label, o = 1}) => (
  <g opacity={o}>
    <path d={`M${x - 12},${P.Y(a0)} L${x},${P.Y(a0)} L${x},${P.Y(a1)} L${x - 12},${P.Y(a1)}`} fill="none" stroke={c} strokeWidth={4} />
    {label ? <Sans x={x + 12} y={(P.Y(a0) + P.Y(a1)) / 2 + 9} s={26} c={c} w={700}>{label}</Sans> : null}
  </g>
);

// ---------------------------------------------------------------- S3-1 P: push in proportion to the error
export const F10: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const tsP = tmap(S, [['16.72s', 0], ['17.68s', 0.28], ['20.48s', 1.2], ['21.12s', 2]]);
  const ts60 = tmap(S, [['41.96s', 0], ['42.56s', 0.12], ['44.16s', 0.9], ['45.20s', 2]]);
  const reset = ez('38.56s', 24);
  let th = S.on('s1') ? angAt('p', tsP) : 0;
  if (S.on('38.56s')) th = lerp(angAt('p', 2), 0, reset);
  if (S.on('41.96s')) th = angAt('p60', ts60);
  const stiff = ez('38.56s', 14);
  // the ghost of "close: push gently"
  const ghost = fd('15.44s', 10) * (1 - fd('s1', 8));
  const balanced = fd('37.36s', 12) * (1 - fd('s3', 10));
  const t = tipOf(PX, PY, L, th);
  const shakeDot = S.on('49.60s') ? clamp01(S.lin('49.60s', 18)) : -1;
  return (
    <>
      <H color={C.blue} at="0.20s">P: push in proportion to the error</H>
      <Svg>
        <g opacity={fd('2.80s', 12)}>
          <Joint x={PX} y={PY} L={L} th={th} target={1} />
          {ghost > 0 ? (
            <g opacity={0.55 * ghost}>
              <Joint x={PX} y={PY} L={L} th={72} target={0} kg={false} />
              <PSpring th={72} arrow={1} />
            </g>
          ) : null}
          {S.on('11.12s') ? <PSpring th={th} o={fd('11.12s', 12)} thick={stiff} arrow={S.on('13.52s') ? fd('13.52s', 8) * (1 - balanced) : 0} /> : null}
          {S.on('25.68s') && !S.on('38.56s') ? (
            <g opacity={fd('25.68s', 10) * (1 - fd('38.56s', 8))}>
              <Arr x1={t.x + 50} y1={t.y + 10} x2={t.x + 50} y2={t.y + 110} c={GREY} w={6} />
              <Sans x={t.x + 66} y={t.y + 100} s={28} c={GREY} w={700}>m g</Sans>
            </g>
          ) : null}
          {S.on('28.08s') && !S.on('38.56s') ? <TorqueArc x={PX} y={PY} r={62} a0={150} a1={-30} p={S.ease('28.08s', 14)} c={C.violet} w={6} o={1 - fd('38.56s', 8)} /> : null}
          {balanced > 0 ? (
            <g opacity={balanced}>
              <Arr x1={t.x - 0.24 * 40} y1={t.y + 0.97 * 40} x2={t.x - 0.24 * 170} y2={t.y + 0.97 * 170} c={GREY} w={7} />
              <Arr x1={t.x + 0.24 * 40} y1={t.y - 0.97 * 40} x2={t.x + 0.24 * 170} y2={t.y - 0.97 * 170} c={C.blue} w={7} />
              <Sans x={t.x + 70} y={t.y - 130} s={26} c={C.blue} w={700}>Kp · e</Sans>
              <Sans x={t.x - 70} y={t.y + 150} s={26} c={GREY} w={700} a="end">gravity torque</Sans>
            </g>
          ) : null}
        </g>
        <g opacity={fd('6.04s', 12)}>
          <PlotAxes P={P} />
          <Curve P={P} k="p" p={tsP / 2} o={S.on('41.96s') ? 0.45 : 1} />
          <Curve P={P} k="p60" p={ts60 / 2} />
          {S.on('23.60s') ? <Bracket a0={angAt('p', 2)} a1={90} x={P.x + P.w + 26} c={C.red} label="droop" o={fd('23.60s')} /> : null}
          {S.on('20.48s') ? <Mono x={P.X(1.0)} y={P.Y(36)} s={28} c={C.amber} o={fd('20.48s')}>Kp 12: settles 76°</Mono> : null}
          {S.on('17.68s') ? <Mono x={P.X(0.28) + 16} y={P.Y(92.3) - 12} s={26} c={C.amber} o={fd('17.68s') * (1 - fd('41.96s', 8))}>92°</Mono> : null}
          {S.on('42.56s') ? <Mono x={P.X(0.12) + 20} y={P.Y(131.7) + 6} s={26} c={C.red} o={fd('42.56s')}>132°</Mono> : null}
          {S.on('44.16s') ? <Mono x={P.X(1.0)} y={P.Y(18)} s={28} c={C.red} o={fd('44.16s')}>Kp 60: settles 87°</Mono> : null}
          {shakeDot >= 0 && shakeDot < 1 ? <circle cx={P.X(shakeDot * 0.9)} cy={P.Y(angAt('p60', shakeDot * 0.9))} r={12} fill={C.red} stroke={C.text} strokeWidth={3} /> : null}
        </g>
      </Svg>
      {S.on('8.40s') ? <Formula o={fd('8.40s')} /> : null}
      <In at="11.12s" x={100} y={860} out="s1"><div style={{...txt(30, 600, C.dim)}}>a spring to the target: far, push hard; close, push gently</div></In>
      <In at="34.64s" x={PX + L + 80} y={PY + 30} out="s3"><div style={{...txt(30, 700, C.red, true)}}>e ≈ 14°</div></In>
      <In at="38.56s" x={100} y={860}><div style={{...txt(30, 700, C.blue)}}>stiffer spring: Kp × 5 <span style={{color: C.dim, fontWeight: 500}}>(run again from hanging)</span></div></In>
      <Illus x={100} y={960} at="11.12s" />
    </>
  );
};

// ---------------------------------------------------------------- S3-2 I: add up the past
export const F11: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const droop = angAt('p', 2);
  const creep = ez('12.88s', S.at('17.44s') - S.at('12.88s'));
  const th = lerp(droop, 90, creep);
  const t = tipOf(PX, PY, L, th);
  const CX = 760, CY = 300, CR = 44;
  // notches: one every 8 frames from "short," until "zero."; back two on "unwind."
  const notches = S.on('10.32s') ? Math.floor((Math.min(S.f, S.at('17.44s')) - S.at('10.32s')) / 8) + 1 : 0;
  const back = S.on('29.88s') ? Math.min(2, Math.floor((S.f - S.at('29.88s')) / 6) + 1) : 0;
  const rot = (notches - back) * 30 + (S.on('10.32s') && !S.on('17.44s') ? 30 * clamp01(((S.f - S.at('10.32s')) % 8) / 3) : 0);
  const pawl = S.on('17.44s') ? (S.on('29.88s') ? (S.on('29.88s', 14) ? S.lin('29.88s', 4, 14) : 0) : S.lin('17.44s', 4)) : 0;
  const tsPI = tmap(S, [['18.80s', 0], ['21.76s', 2]]);
  const shade = S.on('4.00s') ? S.ease('4.00s', 60) : 0;
  const pull = fd('12.88s', 10);
  const [pkT, pkA] = peakOf('pi');
  // area between the P curve and the 90° line, swept left to right
  const area = (() => {
    const pts = CURVES.p.filter(([tt]) => tt <= 2 * shade);
    if (pts.length < 2) return '';
    return `M${P.X(0)},${P.Y(90)} ` + pts.map(([tt, a]) => `L${P.X(tt)},${P.Y(Math.min(a, 90))}`).join(' ') + ` L${P.X(pts[pts.length - 1][0])},${P.Y(90)} Z`;
  })();
  return (
    <>
      <H color={C.green} at="0.20s">I: add up the past</H>
      <Svg>
        <Joint x={PX} y={PY} L={L} th={th} target={1} />
        <PSpring th={th} slack={S.on('17.44s')} arrow={1 - pull} />
        {S.on('3.60s') ? (
          <g opacity={fd('3.60s', 10)}>
            <line x1={CX} y1={CY + CR} x2={t.x} y2={t.y - 30} stroke={mix(rgba(C.green, 0.5), C.green, Math.min(1, notches / 4))} strokeWidth={3 + 4 * pull} />
            <Capstan x={CX} y={CY} r={CR} rot={rot} pawl={pawl} c={C.green} wound={Math.min(1, notches / 12)} />
            {pull > 0 && !S.on('17.44s') ? <Arr x1={t.x + 10} y1={t.y - 44} x2={t.x + 10 + (CX - t.x) * 0.35} y2={t.y - 44 + (CY + CR - t.y) * 0.35} c={C.green} w={4 + 6 * pull} /> : null}
          </g>
        ) : null}
        <PlotAxes P={P} />
        <Curve P={P} k="p" o={0.35} />
        {area ? <path d={area} fill={rgba(C.green, 0.3)} opacity={1 - 0.6 * fd('18.80s', 12)} /> : null}
        <Bracket a0={droop} a1={90} x={P.x + P.w + 26} c={C.red} label="droop" o={1 - fd('23.52s', 12)} />
        <Curve P={P} k="pi" p={tsPI / 2} />
        {S.on('25.84s') ? (
          <g opacity={fd('25.84s')}>
            <circle cx={P.X(pkT)} cy={P.Y(pkA)} r={24} fill="none" stroke={C.blue} strokeWidth={4} />
            <Mono x={P.X(pkT) + 34} y={P.Y(pkA) + 2} s={28} c={C.blue}>≈ 116°</Mono>
          </g>
        ) : null}
        {S.on('21.76s') ? <Mono x={P.X(1.5)} y={P.Y(90) - 18} s={28} c={C.blue} a="middle" o={fd('21.76s')}>PI: on 90°</Mono> : null}
      </Svg>
      <Formula i={fd('2.16s')} />
      <In at="4.00s" x={100} y={860} out="s2"><div style={{...txt(30, 600, C.green)}}>a capstan that winds in the running total of the error</div></In>
      <In at="s2" x={100} y={860}><div style={{...txt(30, 600, C.dim)}}>the capstan holds the weight; the spring hangs slack</div></In>
      <Illus x={100} y={960} />
    </>
  );
};

// ---------------------------------------------------------------- S3-3 D: watch the speed
export const F12: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const slow = tmap(S, [['5.60s', 0], ['12.72s', 0.22]]);
  const tsC = tmap(S, [['15.84s', 0], ['20.04s', 2]]);
  const ts = S.on('15.84s') ? Math.max(0.22, tsC) : slow;
  const th = S.on('5.60s') ? angAt('pid', ts) : 0;
  const thPrev = S.on('5.60s') ? angAt('pid', Math.max(0, ts - 0.02)) : 0;
  const om = (th - thPrev) / 0.02; // °/s, simulated
  const t = tipOf(PX, PY, L, th);
  const mid = tipOf(PX, PY, L * 0.5, th);
  const AN = {x: PX + 250, y: PY + 340};
  const e = 90 - th;
  const u = Math.max(0, 12 * e * DEG * 10 - 0.8 * om * DEG * 10 + 6); // net push, arbitrary display units
  const dIn = fd('3.84s', 10);
  const letter = (k: string) => fd(k, 10);
  const tP = 0.12, aP = angAt('pid', tP);
  const slope = (angAt('pid', tP + 0.01) - angAt('pid', tP - 0.01)) / 0.02;
  const pastArea = (() => {
    const pts = CURVES.pid.filter(([tt]) => tt <= tP);
    return `M${P.X(0)},${P.Y(90)} ` + pts.map(([tt, a]) => `L${P.X(tt)},${P.Y(a)}`).join(' ') + ` L${P.X(tP)},${P.Y(aP)} L${P.X(tP)},${P.Y(90)} Z`;
  })();
  return (
    <>
      <H color={C.amber} at="0.20s">D: watch the speed</H>
      <Svg>
        <Joint x={PX} y={PY} L={L} th={th} target={1} />
        <PSpring th={th} arrow={0.6} />
        {/* the capstan line (I) */}
        <line x1={760} y1={344} x2={t.x} y2={t.y - 30} stroke={rgba(C.green, 0.8)} strokeWidth={4} />
        <Capstan x={760} y={300} r={44} rot={0} pawl={1} c={C.green} wound={0.8} />
        {/* the damper (D), from a fixed anchor to the link's middle */}
        {dIn > 0 ? <Dashpot x1={AN.x} y1={AN.y} x2={mid.x} y2={mid.y} cylL={200} rod={220} c={C.amber} o={dIn} /> : null}
        {dIn > 0 ? <rect x={AN.x - 30} y={AN.y + 6} width={60} height={14} fill={C.slate} opacity={dIn} /> : null}
        {S.on('5.60s') && om > 5 ? <Arr x1={mid.x - 30 * Math.cos(th * DEG)} y1={mid.y + 30 * Math.sin(th * DEG)} x2={mid.x - (30 + Math.min(140, om * 0.12)) * Math.cos(th * DEG)} y2={mid.y + (30 + Math.min(140, om * 0.12)) * Math.sin(th * DEG)} c={C.amber} w={6} /> : null}
        {S.on('5.60s') && !S.on('s2') ? <TorqueArc x={PX} y={PY} r={70} a0={150} a1={150 - Math.min(200, u * 9)} p={1} c={C.blue} w={4 + Math.min(6, u * 0.3)} /> : null}
        {/* letters */}
        {S.on('24.00s') ? <Sans x={AX + 10} y={AY - 40} s={44} c={C.blue} w={800} o={letter('24.00s')}>P</Sans> : null}
        {S.on('25.36s') ? <Sans x={760 + 70} y={300 + 14} s={44} c={C.green} w={800} o={letter('25.36s')}>I</Sans> : null}
        {S.on('25.76s') ? <Sans x={AN.x + 44} y={AN.y - 10} s={44} c={C.amber} w={800} o={letter('25.76s')}>D</Sans> : null}
        <PlotAxes P={P} />
        <Curve P={P} k="pi" o={0.3} />
        <Curve P={P} k="pid" p={tsC / 2} sw={7} />
        {S.on('12.72s') ? (
          <g opacity={fd('12.72s')}>
            <line x1={P.X(0.2)} y1={P.Y(90) - 40} x2={P.X(0.2)} y2={P.Y(90) + 40} stroke={C.amber} strokeWidth={5} />
            <line x1={P.X(0.2)} y1={P.Y(90) - 40} x2={P.X(0.2) + 40} y2={P.Y(128)} stroke={C.amber} strokeWidth={2} />
            <Sans x={P.X(0.2) + 46} y={P.Y(128) + 8} s={26} c={C.amber} w={700}>ease off here</Sans>
          </g>
        ) : null}
        {S.on('20.04s') ? <Mono x={P.X(0.46) + 20} y={P.Y(104) - 14} s={28} c={C.green} o={fd('20.04s')}>≈ 104°</Mono> : null}
        {S.on('27.28s') ? <line x1={P.X(tP)} y1={P.Y(90)} x2={P.X(tP)} y2={P.Y(aP)} stroke={C.red} strokeWidth={7} opacity={fd('27.28s')} /> : null}
        {S.on('27.28s') ? <g opacity={fd('27.28s')}><rect x={P.X(0.95)} y={P.Y(48) - 16} width={30} height={14} fill={C.red} /><Sans x={P.X(0.95) + 44} y={P.Y(48)} s={28} c={C.red} w={700}>present: the gap now</Sans></g> : null}
        {S.on('28.48s') ? <path d={pastArea} fill={rgba(C.green, 0.35)} opacity={fd('28.48s')} /> : null}
        {S.on('28.48s') ? <g opacity={fd('28.48s')}><rect x={P.X(0.95)} y={P.Y(33) - 18} width={30} height={18} fill={rgba(C.green, 0.6)} /><Sans x={P.X(0.95) + 44} y={P.Y(33)} s={28} c={C.green} w={700}>past: the gap added up</Sans></g> : null}
        {S.on('30.96s') ? (() => {
          const dt = 0.12 * S.ease('30.96s', 12);
          return (
            <g>
              <line x1={P.X(tP)} y1={P.Y(aP)} x2={P.X(tP + dt)} y2={P.Y(aP + slope * dt)} stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
              <g opacity={fd('30.96s')}><rect x={P.X(0.95)} y={P.Y(18) - 12} width={30} height={6} fill={C.amber} /><Sans x={P.X(0.95) + 44} y={P.Y(18)} s={28} c={C.amber} w={700}>future: from its slope</Sans></g>
            </g>
          );
        })() : null}
      </Svg>
      <Formula i={1} d={fd('1.20s')} />
      <In at="33.28s" x={P.x - 30} y={890}>
        <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
          {[['Kp 12', C.blue], ['Ki 30', C.green], ['Kd 0.8', C.amber]].map(([l, c]) => (
            <span key={l} style={{...txt(30, 700, c, true), padding: '6px 18px', borderRadius: 999, border: `2.5px solid ${c}`, background: rgba(c, 0.14)}}>{l}</span>
          ))}
          <span style={{...txt(26, 600, C.dim), fontStyle: 'italic'}}>the simulation's</span>
        </div>
      </In>
      <In at="3.84s" x={100} y={860} out="s3"><div style={{...txt(30, 600, C.amber)}}>a damper: pushes back in proportion to speed</div></In>
      <Illus x={100} y={960} />
    </>
  );
};

// ---------------------------------------------------------------- S3-4 A PID loop in a box
export const F13: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const BX = 380, BY = 330, BW = 680, BH = 420;
  const open = ez('2.56s', 18) * (1 - ez('26.24s', 18));
  const shaft = {x: 900, y: BY};
  const pot = {x: 900, y: 530}, motor = {x: 560, y: 520}, board = {x: 470, y: 640, w: 560, h: 80};
  const push = S.on('28.16s') ? ez('28.16s', 10) * (1 - ez('30.64s', 14)) : 0;
  const hornA = 12 * push;
  // the ring laid over the servo; each node snaps to its part as it is named
  const RCX = 720, RCY = 540, SC = 0.62, R = 250;
  const rp = ringPos(R);
  const loc = (x: number, y: number): [number, number] => [(x - RCX) / SC, (y - RCY) / SC];
  const snap = (k: string, key: string, to: [number, number]): [number, number] => {
    const p = S.on(key) ? S.ease(key, 12) : 0;
    return [lerp(rp[k][0], to[0], p), lerp(rp[k][1], to[1], p)];
  };
  const pos = {
    r: snap('r', '17.84s', loc(250, 680)),
    sum: snap('sum', '19.04s', loc(560, 680)),
    e: snap('e', '19.04s', loc(640, 680)),
    u: snap('u', '19.96s', loc(560, 600)),
    x: snap('x', '20.80s', loc(shaft.x, shaft.y - 40)),
    y: snap('y', '21.60s', loc(pot.x + 70, pot.y)),
  };
  const ringIn = fd('s2', 12);
  const ringFaint = 1 - 0.6 * ez('26.24s', 18);
  const tok = S.on('22.32s') ? clamp01(S.lin('22.32s', 30)) : -1;
  const pulse = fd('8.40s', 8);
  return (
    <>
      <H color={C.violet} at="0.20s">A PID loop in a box</H>
      <Svg>
        {/* signal wire and pulse train */}
        <g opacity={fd('1.60s', 12)}>
          <line x1={120} y1={680} x2={BX} y2={680} stroke={C.green} strokeWidth={5} />
          {pulse > 0 ? (
            <path d={Array.from({length: 4}, (_, i) => { const x0 = 130 + i * 60 + ((S.f - S.at('8.40s')) * 2) % 60; return `M${x0},680 L${x0},650 L${x0 + 18},650 L${x0 + 18},680`; }).join(' ')} fill="none" stroke={C.green} strokeWidth={4} opacity={pulse} />
          ) : null}
          {/* parts */}
          <g opacity={0.35 + 0.65 * open}>
            <circle cx={motor.x} cy={motor.y} r={84} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={4} />
            <Sans x={motor.x} y={motor.y + 10} s={28} c={C.text} w={700} a="middle">motor</Sans>
            {[[720, 430, 46], [800, 395, 30], [850, 440, 26]].map(([x, y, r], i) => (
              <g key={i} transform={`rotate(${(i % 2 ? -1 : 1) * hornA * 3} ${x} ${y})`}>
                <circle cx={x} cy={y} r={r} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={4} strokeDasharray="6 4" />
              </g>
            ))}
            <Sans x={760} y={505} s={24} c={C.slate} w={700} a="middle">gears</Sans>
            <circle cx={pot.x} cy={pot.y} r={48} fill={rgba(C.amber, 0.25 + 0.4 * bell(S.lin('10.72s', 24)) * (S.on('10.72s') ? 1 : 0))} stroke={C.amber} strokeWidth={4} />
            <Sans x={pot.x} y={pot.y + 82} s={24} c={C.amber} w={700} a="middle">pot</Sans>
            <rect x={board.x} y={board.y} width={board.w} height={board.h} rx={10} fill={rgba(C.blue, 0.22 + 0.4 * (S.on('15.28s') ? bell(S.lin('15.28s', 24)) : 0))} stroke={C.blue} strokeWidth={4} />
            <Sans x={board.x + board.w - 20} y={board.y + 52} s={26} c={C.text} w={700} a="end">driver board</Sans>
            <line x1={pot.x} y1={pot.y - 48} x2={shaft.x} y2={shaft.y} stroke={C.slate} strokeWidth={8} />
          </g>
          {/* case */}
          <rect x={BX} y={BY} width={BW} height={BH} rx={24} fill={rgba(C.violet, 0.9 * (1 - open))} stroke={C.violet} strokeWidth={5} />
          {open < 0.5 ? <Sans x={BX + BW / 2} y={BY + BH / 2 + 14} s={40} c={C.bg} w={800} a="middle" o={1 - open * 2}>hobby servo</Sans> : null}
          {/* horn on the output shaft */}
          <g transform={`rotate(${hornA} ${shaft.x} ${shaft.y - 24})`}>
            <rect x={shaft.x - 130} y={shaft.y - 40} width={260} height={30} rx={15} fill={C.panel2} stroke={C.text} strokeWidth={4} />
            <circle cx={shaft.x} cy={shaft.y - 24} r={10} fill={C.text} />
          </g>
        </g>
        {ringIn > 0 ? <LoopRing cx={RCX} cy={RCY} R={R} sc={SC} pos={pos} boxes={false} show={{ring: ringIn, ctl: 0, rob: 0, sen: 0}} o={ringIn * ringFaint} ringO={0.7} token={tok} /> : null}
        {S.on('28.16s') ? <Arr x1={shaft.x + 300} y1={shaft.y - 130} x2={shaft.x + 120} y2={shaft.y - 46} c={C.red} w={7} o={fd('28.16s', 6) * (1 - fd('30.64s', 10))} /> : null}
        {S.on('30.64s') ? <Arr x1={shaft.x + 110} y1={shaft.y - 60} x2={shaft.x + 250} y2={shaft.y - 150} c={C.violet} w={7} o={fd('30.64s', 6)} /> : null}
      </Svg>
      {/* what each part is, as it is named */}
      <div style={{position: 'absolute', left: 1180, top: 330, width: 640}}>
        {[
          ['8.40s', C.green, 'command pulse', 'the reference'],
          ['10.72s', C.amber, 'potentiometer', 'the sensor'],
          ['15.28s', C.blue, 'driver circuit', 'compares, runs the motor'],
        ].map(([k, c, a, b]) => S.on(k) ? (
          <div key={k} style={{opacity: fd(k, 12), marginBottom: 30}}>
            <div style={{...txt(36, 800, c)}}>{a}</div>
            <div style={{...txt(30, 600, C.text)}}>= {b}</div>
          </div>
        ) : null)}
      </div>
      <In at="23.52s" x={1180} y={760} w={640}><div style={{...txt(34, 700, C.green), whiteSpace: 'normal'}}>a complete feedback loop, sealed in a plastic box</div></In>
    </>
  );
};
