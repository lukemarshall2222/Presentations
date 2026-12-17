// Scenes for section 5: How fast: the Jacobian (S5-1 … S5-3)
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {R, L, txt, lerp, clamp01, bump, D2R, Benchmark, Ar, Arc, mix, Cap, Arm, fk, P, Grid, Pin, RightMark, Mat, Map, jac} from '../motifs';

const TD = (n: string) => <span style={{fontFamily: MONO}}>θ̇{n}</span>;

// ---------------------------------------------------------------- S5-1 Wiggle one joint
const M21: Map = {ox: 400, oy: 800, u: 240};
export const F21: React.FC = () => {
  const S = useS();
  const m = M21;
  const map = S.ease('3.52s', 16), arm = S.ease('7.52s', 14), tag = S.lin('8.76s', 10);
  const pin1 = S.sp('9.60s');
  const rock1 = S.on('11.68s') && !S.on('15.44s') ? 7 * Math.sin((S.f - S.at('11.68s')) / 30 * 2 * Math.PI * 0.9) * (1 - S.lin('11.68s', 100)) : 0;
  const arc1 = S.ease('15.44s', 18), right1 = S.ease('18.24s', 14), v1 = S.ease('22.32s', 14);
  const pin2 = S.ease('24.80s', 14);
  const rock2 = S.on('26.88s') && !S.on('30.48s') ? 9 * Math.sin((S.f - S.at('26.88s')) / 30 * 2 * Math.PI * 0.9) * (1 - S.lin('26.88s', 90)) : 0;
  const arc2 = S.ease('28.32s', 18), right2 = S.ease('30.48s', 14), v2 = S.ease('32.56s', 14);
  const lift = S.ease('35.92s', 30);
  const jm = S.ease('38.40s', 14), heads = S.ease('41.04s', 12);
  const t1 = rock1, t2 = 90 + rock2;
  const O0 = P(m, 0, 0), E = P(m, 1, 0), T = P(m, 1, 1);
  const {e, h} = fk(1, 1, t1, t2);
  const pinAt = pin2 > 0 ? [lerp(E[0], O0[0], pin2), lerp(E[1], O0[1], pin2)] : E;
  const V1 = P(m, 0, 2), V2 = P(m, 0, 1);
  const J = jac(1, 1, 0, 90); // [[−1, −1], [1, 0]]
  const jx = 1260, jy = 430, CW = 130, CH = 84;
  const colX = (k: number) => jx + 14 + CW * k + CW / 2;
  // the two arrows, lifted off the tip and stood upright beside the bracket
  const arrow = (v: number[], c: string, p: number, k: number, lab: string) => {
    if (p <= 0) return null;
    const A0 = T, B0 = P(m, 1 + v[0], 1 + v[1]);
    const ax = colX(k), A1 = [ax + 70 - 40 * k, jy + 2 * CH + 10], B1 = [ax + 70 - 40 * k, jy];
    const A = [lerp(A0[0], A1[0], lift), lerp(A0[1], A1[1], lift)], B = [lerp(B0[0], B1[0], lift), lerp(B0[1], B1[1], lift)];
    const o = 1 - clamp01((lift - 0.7) / 0.3) * (jm > 0 ? 1 : 0.6);
    return <g opacity={o}>
      <Ar x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} c={c} w={7} p={p} />
      {lift < 0.3 ? <L x={B[0] - 20} y={B[1] + (k === 0 ? -14 : 40)} c={c} s={34} a="end" mono o={1 - lift * 3} bg>{lab}</L> : null}
    </g>;
  };
  return (
    <>
      <H color={R.geo} at="0.20s">Wiggle one joint</H>
      <Svg>
        <Grid m={m} x0={-0.6} x1={1.9} y0={-0.3} y1={2.2} o={map} step={0.5} />
        <Benchmark x={O0[0]} y={O0[1] + 4} o={map} s={0.8} />
        {arc1 > 0 ? <polyline points={Array.from({length: 31}, (_, i) => { const a = (25 + 45 * arc1 * i / 30) * D2R; return `${O0[0] + Math.SQRT2 * m.u * Math.cos(a)},${O0[1] - Math.SQRT2 * m.u * Math.sin(a)}`; }).join(' ')} fill="none" stroke={R.geo} strokeWidth={3} strokeDasharray="8 8" opacity={1 - S.lin('s2', 10) * 0.7} /> : null}
        {right1 > 0 ? <g opacity={right1 * (1 - S.lin('s2', 10) * 0.7)}>
          <line x1={O0[0]} y1={O0[1]} x2={T[0]} y2={T[1]} stroke={R.geo} strokeWidth={3} strokeDasharray="8 8" />
          <RightMark x={T[0]} y={T[1]} a={225} b={135} c={R.geo} />
        </g> : null}
        {arc2 > 0 ? <polyline points={Array.from({length: 31}, (_, i) => { const a = (60 + 60 * arc2 * i / 30) * D2R; return `${E[0] + m.u * Math.cos(a)},${E[1] - m.u * Math.sin(a)}`; }).join(' ')} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="8 8" opacity={1 - lift} /> : null}
        {right2 > 0 ? <RightMark x={T[0]} y={T[1]} a={270} b={180} c={C.blue} o={right2 * (1 - lift)} s={22} /> : null}
        <Arm m={m} t1={t1} t2={t2} o={arm} />
        {S.on('9.60s') ? <Pin x={pinAt[0]} y={pinAt[1]} drop={40 * (1 - pin1)} o={Math.min(1, pin1 * 1.5) * (1 - S.lin('s3', 12))} /> : null}
        {arrow([J[0][0], J[1][0]], R.geo, v1, 0, '(−1, 1)')}
        {arrow([J[0][1], J[1][1]], C.blue, v2, 1, '(−1, 0)')}
      </Svg>
      {tag > 0 ? <div style={{position: 'absolute', left: T[0] + 34, top: T[1] - 76, opacity: tag * (1 - lift), ...txt(34, 700, R.body, true)}}>(0°, 90°)</div> : null}
      <In at="12.96s" x={1060} y={280} from="left" out="s2"><div style={{...txt(36, 700, R.geo)}}>{TD('₁')} <span style={{fontFamily: MONO}}>= 1 rad/s</span>, elbow pinned</div></In>
      <In at="24.80s" x={1060} y={280} from="left" out="s3"><div style={{...txt(36, 700, C.blue)}}>{TD('₂')} <span style={{fontFamily: MONO}}>= 1 rad/s</span>, shoulder pinned</div></In>
      <In at="18.24s" x={1060} y={350} w={760} from="fade" out="s2"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}>the tip moves at right angles to the shoulder–tip line</div></In>
      <In at="30.48s" x={1060} y={350} w={760} from="fade" out="s3"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}>the tip moves at right angles to the second link</div></In>
      {jm > 0 ? <div style={{opacity: jm}}>
        <div style={{position: 'absolute', left: jx - 110, top: jy + CH - 30, ...txt(56, 800, C.text, true)}}>J =</div>
        <Mat x={jx} y={jy} cw={CW} ch={CH} s={48} cells={[[{t: '−1', c: R.geo}, {t: '−1', c: C.blue}], [{t: '1', c: R.geo}, {t: '0', c: C.blue}]]} />
      </div> : null}
      {heads > 0 ? <div style={{opacity: heads}}>
        <div style={{position: 'absolute', left: colX(0) - 80, width: 160, top: jy - 50, textAlign: 'center', ...txt(28, 700, R.geo)}}>shoulder</div>
        <div style={{position: 'absolute', left: colX(1) - 80, width: 160, top: jy - 50, textAlign: 'center', ...txt(28, 700, C.blue)}}>elbow</div>
        <div style={{position: 'absolute', left: jx - 120, top: jy + 2 * CH + 60, width: 600, ...txt(30, 600, C.dim), whiteSpace: 'normal'}}>one column per joint: what that joint alone does to the hand</div>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-2 Joint speeds in, hand speed out
const M22: Map = {ox: 1200, oy: 900, u: 190};
const GEN = [['−l₁ sin θ₁ − l₂ sin(θ₁+θ₂)', '−l₂ sin(θ₁+θ₂)'], ['l₁ cos θ₁ + l₂ cos(θ₁+θ₂)', 'l₂ cos(θ₁+θ₂)']];
const Fader: React.FC<{x: number; y: number; h: number; v: number; label: React.ReactNode; c: string; o?: number}> = ({x, y, h, v, label, c, o = 1}) => {
  const ky = y + h / 2 - (v * h) / 2;
  return (
    <g opacity={o}>
      <rect x={x - 6} y={y} width={12} height={h} rx={6} fill={rgba(C.dim, 0.3)} />
      {[-1, 0, 1].map(t => <g key={t}><line x1={x - 22} y1={y + h / 2 - (t * h) / 2} x2={x - 12} y2={y + h / 2 - (t * h) / 2} stroke={C.dim} strokeWidth={2} /><text x={x - 30} y={y + h / 2 - (t * h) / 2 + 8} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="end">{t === -1 ? '−1' : t}</text></g>)}
      <line x1={x} y1={y + h / 2} x2={x} y2={ky} stroke={c} strokeWidth={12} strokeLinecap="round" />
      <rect x={x - 26} y={ky - 12} width={52} height={24} rx={6} fill={c} />
      <text x={x} y={y + h + 46} fill={c} fontFamily={MONO} fontSize={30} fontWeight={700} textAnchor="middle">{label}</text>
    </g>
  );
};
export const F22: React.FC = () => {
  const S = useS();
  const gen = S.ease('1.92s', 16) * (1 - S.lin('15.68s', 12));
  const top = S.on('6.16s') && !S.on('6.80s'), bot = S.on('6.80s') && !S.on('8.32s');
  const cols = S.lin('8.32s', 10);
  const vv = S.lin('11.44s', 8), jj = S.lin('12.64s', 8), tt = S.lin('14.24s', 8);
  const num = S.ease('15.68s', 14, 12);
  const f1 = S.ease('21.44s', 16), arr1 = S.ease('23.20s', 14);
  const f2 = S.ease('28.08s', 16), mul = S.lin('29.84s', 10), res = S.ease('31.44s', 18);
  const dimF = S.ease('35.12s', 12), pick = bump(S.lin('37.68s', 20)), solve = S.ease('39.68s', 20);
  const six = S.ease('44.08s', 20), mv = S.lin('46.64s', 10), tn = S.lin('48.72s', 10);
  const eqO = 1 - S.lin('s4', 12);
  // fader values: set by hand, then reset and driven by the chosen hand velocity
  const reset = dimF * (1 - solve);
  const d1 = f1 * (1 - reset), d2 = -f2 * (1 - reset);
  const m = M22;
  const T = P(m, 1, 1);
  const J = jac(1, 1, 0, 90);
  const vel = [J[0][0] * d1 + J[0][1] * d2, J[1][0] * d1 + J[1][1] * d2];
  const shownV = S.on('31.44s') ? [lerp(J[0][0] * 1 + J[0][1] * -1 * 0 + J[0][0] * 0, 0, 0), 1] : vel;
  void shownV;
  const vNow = S.on('35.12s') ? [0, 1] : S.on('28.08s') ? [lerp(-1, 0, res), 1] : [-1 * arr1, 1 * arr1];
  const green = S.on('31.44s');
  const V = P(m, 1 + vNow[0], 1 + vNow[1]);
  const showArm = S.on('15.68s');
  const cw = 110;
  return (
    <>
      <H color={R.geo} at="0.20s">Joint speeds in, hand speed out</H>
      {gen > 0 ? <div style={{opacity: gen}}>
        <div style={{position: 'absolute', left: 110, top: 300, ...txt(48, 800, C.text, true)}}>J =</div>
        <Mat x={220} y={270} cw={[500, 290]} ch={72} s={28} cells={GEN.map((r, i) => r.map((t, k) => ({t, c: cols > 0 ? (k === 0 ? R.geo : C.blue) : C.text, bg: (top && i === 0) || (bot && i === 1) ? rgba(R.read, 0.22) : undefined})))} />
      </div> : null}
      {num > 0 ? <div style={{opacity: num}}>
        <div style={{position: 'absolute', left: 110, top: 300, ...txt(48, 800, C.text, true)}}>J =</div>
        <Mat x={220} y={262} cw={cw} ch={72} s={44} cells={[[{t: '−1', c: R.geo}, {t: '−1', c: C.blue}], [{t: '1', c: R.geo}, {t: '0', c: C.blue}]]} />
        <div style={{position: 'absolute', left: 500, top: 300, ...txt(30, 600, C.dim)}}>at (0°, 90°)</div>
      </div> : null}
      <In at="4.24s" x={110} y={440} w={900} from="fade" out="15.68s"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}>each entry: how fast the hand's x or y changes as one joint turns</div></In>
      <div style={{position: 'absolute', left: 1100, top: 270, ...txt(56, 800, C.text, true), opacity: Math.max(vv, 0)}}>
        <span style={{opacity: vv, color: R.ok}}>v</span><span style={{opacity: jj}}> = J</span><span style={{opacity: tt, color: R.read}}> θ̇</span>
      </div>
      {/* the worked products */}
      <div style={{opacity: eqO}}>
        <In at="23.20s" x={110} y={500} from="left"><div style={{...txt(40, 700, C.text, true)}}>J (1, 0) = <span style={{color: R.geo}}>(−1, 1)</span></div></In>
        {mul > 0 ? <div style={{position: 'absolute', left: 110, top: 580, opacity: mul, ...txt(40, 700, C.text, true)}}>J (1, −1) <span style={{opacity: res}}>= <span style={{color: R.ok}}>(0, 1)</span></span></div> : null}
        <In at="31.44s" d={10} x={110} y={650} from="fade"><div style={{...txt(30, 600, C.dim)}}>shoulder forward, elbow back: straight up</div></In>
        <In at="37.68s" x={110} y={740} w={860} from="left"><div style={{...txt(32, 600, C.text), whiteSpace: 'normal'}}>a controller picks the hand velocity, then solves for the joint speeds:</div></In>
        <In at="39.68s" x={110} y={830} from="up"><div style={{...txt(44, 700, R.read, true)}}>θ̇ = J⁻¹ v</div></In>
      </div>
      {six > 0 ? (
        <div style={{position: 'absolute', left: 110, top: 470, opacity: six}}>
          <div style={{position: 'relative', width: 400, height: 6 * 56 * six + 16, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 14, height: '100%', border: `4px solid ${C.dim}`, borderRight: 'none', boxSizing: 'border-box', borderRadius: '6px 0 0 6px'}} />
            <div style={{position: 'absolute', right: 0, top: 0, width: 14, height: '100%', border: `4px solid ${C.dim}`, borderLeft: 'none', boxSizing: 'border-box', borderRadius: '0 6px 6px 0'}} />
            {Array.from({length: 6}, (_, r) => <div key={r} style={{position: 'absolute', left: 30, top: 8 + r * 56, height: 56, display: 'flex', alignItems: 'center', gap: 34, ...txt(30, 700, r < 3 ? R.ok : R.read, true)}}>{Array.from({length: 6}, (_, k) => <span key={k}>·</span>)}</div>)}
          </div>
          <div style={{position: 'absolute', left: 420, top: 8, height: 3 * 56, borderLeft: `4px solid ${R.ok}`, paddingLeft: 18, display: 'flex', alignItems: 'center', opacity: mv, ...txt(32, 700, R.ok)}}>how fast it moves</div>
          <div style={{position: 'absolute', left: 420, top: 8 + 3 * 56 + 8, height: 3 * 56 - 8, borderLeft: `4px solid ${R.read}`, paddingLeft: 18, display: 'flex', alignItems: 'center', opacity: tn, ...txt(32, 700, R.read)}}>how fast it turns</div>
          <div style={{position: 'absolute', left: 0, top: 6 * 56 + 40, ...txt(28, 600, C.dim)}}>in 3-D: six rows, one column per joint</div>
        </div>
      ) : null}
      {showArm ? <Svg><g opacity={num}>
        <Grid m={m} x0={-0.3} x1={1.6} y0={-0.2} y1={2.2} labels={false} step={0.5} />
        <Arm m={m} t1={0} t2={90} w={13} ring={12} />
        {Math.hypot(vNow[0], vNow[1]) > 0.02 ? <Ar x1={T[0]} y1={T[1]} x2={V[0]} y2={V[1]} c={green ? R.ok : R.geo} w={7 + 4 * pick} /> : null}
        {Math.hypot(vNow[0], vNow[1]) > 0.5 ? <L x={V[0] + (green ? 70 : -60)} y={V[1] + 4} c={green ? R.ok : R.geo} s={30} mono bg>{green ? '(0, 1)' : '(−1, 1)'}</L> : null}
        <Fader x={1690} y={500} h={360} v={d1} label="θ̇₁" c={R.geo} o={1 - 0.6 * dimF * (1 - solve)} />
        <Fader x={1810} y={500} h={360} v={d2} label="θ̇₂" c={C.blue} o={1 - 0.6 * dimF * (1 - solve)} />
      </g></Svg> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-3 Singularity
const M23: Map = {ox: 300, oy: 780, u: 260};
export const F23: React.FC = () => {
  const S = useS();
  const m = M23;
  const st = S.ease('0.32s', 30);
  const replay = S.on('18.40s') && !S.on('s4') ? S.ease('18.40s', 18) : -1;
  const s4 = S.on('s4');
  const back = S.ease('37.84s', 30);
  let t2 = lerp(90, 0, st);
  if (replay >= 0) t2 = lerp(90, 0, replay);
  let t1 = 0;
  if (s4) { t2 = lerp(lerp(0, 10, S.ease('s4', 14)), 55, back); t1 = lerp(-5 * S.ease('s4', 14), -20, back); }
  const {e, h} = fk(1, 1, t1, t2);
  const E = P(m, e[0], e[1]), Tp = P(m, h[0], h[1]);
  const a1 = S.ease('2.96s', 14), a2 = S.ease('5.60s', 14), tog = S.ease('9.36s', 18);
  const arrO = 1 - S.lin('s2', 10);
  const staff = S.ease('12.28s', 16), form = S.ease('16.64s', 12);
  const det = s4 ? Math.sin(t2 * D2R) : replay >= 0 ? Math.sin(t2 * D2R) : 0;
  const zero = S.on('18.88s');
  const mark1 = S.ease('21.44s', 12);
  const dirA = S.ease('23.28s', 14), push = S.on('24.48s') && !S.on('27.12s') ? bump(S.lin('24.48s', 14)) : 0, strike = S.ease('27.12s', 10), sing = S.lin('30.08s', 10);
  const s3O = 1 - S.lin('s4', 10);
  const tiny = S.ease('32.80s', 10);
  const fxOn = S.on('34.56s') && !S.on('36.16s');
  const amt = fxOn ? 60 * bump(S.lin('34.56s', S.at('36.16s') - S.at('34.56s'))) : 0;
  const bars = S.ease('34.56s', 30);
  const band = S.ease('37.84s', 16);
  const SX = 1700, SY0 = 820, SH = 480;
  const sy = (v: number) => SY0 - v * SH;
  const tip0 = P(m, 2, 0);
  const content = (
    <>
      <H color={C.red} at="0.20s">Singularity</H>
      <Svg>
        <Grid m={m} x0={-0.3} x1={2.4} y0={-1.0} y1={2.1} o={1} step={0.5} labels={false} />
        <Benchmark x={m.ox} y={m.oy + 4} s={0.8} />
        {band > 0 ? <path d={`M${m.ox + 2 * m.u},${m.oy} A${2 * m.u},${2 * m.u} 0 0 0 ${m.ox + 2 * m.u * Math.cos(50 * D2R)},${m.oy - 2 * m.u * Math.sin(50 * D2R)} L${m.ox + 1.8 * m.u * Math.cos(50 * D2R)},${m.oy - 1.8 * m.u * Math.sin(50 * D2R)} A${1.8 * m.u},${1.8 * m.u} 0 0 1 ${m.ox + 1.8 * m.u},${m.oy} A${1.8 * m.u},${1.8 * m.u} 0 0 1 ${m.ox + 1.8 * m.u * Math.cos(-35 * D2R)},${m.oy - 1.8 * m.u * Math.sin(-35 * D2R)} L${m.ox + 2 * m.u * Math.cos(-35 * D2R)},${m.oy - 2 * m.u * Math.sin(-35 * D2R)} A${2 * m.u},${2 * m.u} 0 0 0 ${m.ox + 2 * m.u},${m.oy} Z`} fill={rgba(C.red, 0.25 * band)} stroke={rgba(C.red, 0.6 * band)} strokeWidth={2} /> : null}
        <Arm m={m} t1={t1} t2={t2} w={16} />
        {arrO > 0 ? <g opacity={arrO}>
          <Ar x1={tip0[0]} y1={tip0[1]} x2={tip0[0]} y2={tip0[1] - 2 * m.u} c={R.geo} w={8} p={a1} />
          {a1 >= 1 ? <L x={tip0[0] - 24} y={tip0[1] - 2 * m.u + 10} c={R.geo} s={32} a="end" mono bg>(0, 2)</L> : null}
          <Ar x1={tip0[0] + 60 * (1 - tog)} y1={tip0[1]} x2={tip0[0] + 60 * (1 - tog)} y2={tip0[1] - m.u} c={C.blue} w={8} p={a2} />
          {a2 >= 1 ? <L x={tip0[0] + 60 * (1 - tog) + 24} y={tip0[1] - m.u + 10} c={C.blue} s={32} a="start" mono bg>(0, 1)</L> : null}
          {tog >= 1 ? <L x={tip0[0] + 24} y={tip0[1] - 1.5 * m.u} c={C.text} s={28} a="start" it>same direction</L> : null}
        </g> : null}
        {dirA > 0 && s3O > 0 ? <g opacity={s3O}>
          <Ar x1={tip0[0] + 20} y1={tip0[1]} x2={tip0[0] + 20 + (130 + 20 * push) * dirA} y2={tip0[1]} c={C.red} w={8} />
          {strike > 0 ? <line x1={tip0[0] + 40} y1={tip0[1] + 40} x2={tip0[0] + 40 + 120 * strike} y2={tip0[1] - 40 * (2 * strike - 1)} stroke={C.red} strokeWidth={6} strokeLinecap="round" /> : null}
        </g> : null}
        {tiny > 0 ? <Ar x1={Tp[0]} y1={Tp[1]} x2={Tp[0] + 40 * tiny} y2={Tp[1] - 8 * tiny} c={R.ok} w={5} head={10} /> : null}
        {/* the levelling staff that reads det J */}
        {staff > 0 ? <g opacity={staff * (s4 ? 0.35 : 1)}>
          <rect x={SX - 24} y={sy(1.1)} width={48} height={1.1 * SH + 10} rx={4} fill={rgba(R.paper, 0.1)} stroke={R.grey} strokeWidth={2.5} />
          {Array.from({length: 11}, (_, i) => i / 10).map(v => <g key={v}><line x1={SX - 24} y1={sy(v)} x2={SX + (v * 10 % 5 === 0 ? 24 : 4)} y2={sy(v)} stroke={R.grey} strokeWidth={v * 10 % 5 === 0 ? 3 : 1.5} />{v * 10 % 5 === 0 ? <text x={SX - 36} y={sy(v) + 8} fill={R.grey} fontFamily={MONO} fontSize={24} textAnchor="end">{v}</text> : null}</g>)}
          <rect x={SX - 32} y={sy(det) - 7} width={64} height={14} rx={4} fill={zero && det < 0.02 ? C.red : R.read} />
          <text x={SX + 46} y={sy(det) + 10} fill={zero && det < 0.02 ? C.red : R.read} fontFamily={MONO} fontSize={30} fontWeight={700}>{det.toFixed(2)}</text>
          <text x={SX} y={sy(1.1) - 22} fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700} textAnchor="middle">det J</text>
          {mark1 > 0 ? <g opacity={mark1}><line x1={SX - 70} y1={sy(1)} x2={SX + 70} y2={sy(1)} stroke={R.ok} strokeWidth={3} strokeDasharray="8 6" /><text x={SX - 80} y={sy(1) + 8} fill={R.ok} fontFamily={FONT} fontSize={24} fontWeight={600} textAnchor="end">at (0°, 90°)</text></g> : null}
        </g> : null}
        {bars > 0 ? <g>
          {[0, 1].map(i => {
            const x = 1000 + i * 130, base = 820, hh = Math.min(430, 520 * bars * (i ? 1.1 : 0.9));
            return <g key={i}>
              <rect x={x} y={base - 300} width={70} height={300} rx={6} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={2} />
              <rect x={x + 8} y={base - hh} width={54} height={hh} rx={4} fill={rgba(C.red, 0.8)} />
              <text x={x + 35} y={base + 40} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle">{`θ̇${'₁₂'[i]}`}</text>
            </g>;
          })}
        </g> : null}
      </Svg>
      {bars > 0 ? <Illus x={990} y={880} at="34.56s" /> : null}
      {staff > 0 ? <Illus x={SX - 90} y={880} at="12.28s" /> : null}
      <In at="16.64s" x={1000} y={260} from="left" out="s4"><div style={{...txt(42, 700, R.read, true)}}>det J = l₁ l₂ sin θ₂</div></In>
      {sing > 0 ? <div style={{position: 'absolute', left: tip0[0] - 40, top: tip0[1] + 60, opacity: sing * s3O, ...txt(40, 800, C.red)}}>singularity</div> : null}
      <In at="23.28s" x={1000} y={420} w={520} from="fade" out="s4"><div style={{...txt(30, 600, C.text), whiteSpace: 'normal'}}>no joint speed moves the hand <span style={{color: C.red}}>straight out along the arm</span></div></In>
      <In at="34.56s" x={1260} y={430} w={340} from="fade"><div style={{...txt(30, 600, C.text), whiteSpace: 'normal'}}>near one: a small hand move, <span style={{color: C.red}}>enormous joint speeds</span></div></In>
      <In at="37.84s" x={1260} y={580} w={340} from="fade"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}>so controllers steer well clear</div></In>
    </>
  );
  return fxOn ? <Fx x={0} y={0} w={1920} h={1080} effects={[zoomBlur({amount: Math.max(0, Math.min(200, amt)), center: [E[0] / 1920, E[1] / 1080], samples: 32})]}>{content}</Fx> : content;
};
