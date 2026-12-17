// Scenes for section 1: Frames: rulers glued to things (S1-1 … S1-3)
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {sphere} from '@remotion/effects/sphere';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {R, L, txt, lerp, clamp01, bump, D2R, Benchmark, Frame3, view3, add3, sc3, V3, Ar, Arc, mix, Cap} from '../motifs';

// ---------------------------------------------------------------- S1-1 Rulers glued to things
const O = {x: 300, y: 880}, U = 140;
/** A ruler strip along a direction (degrees) from (x, y): a band with ticks every quarter unit. */
const Ruler: React.FC<{x: number; y: number; ang: number; len: number; p?: number; o?: number; c?: string; w?: number; nums?: boolean; label?: string}> = ({x, y, ang, len, p = 1, o = 1, c = R.geo, w = 20, nums, label}) => {
  if (p <= 0 || o <= 0) return null;
  const Lp = len * clamp01(p);
  const n = Math.floor(Lp / (U / 4));
  return (
    <g opacity={o} transform={`translate(${x},${y}) rotate(${-ang})`}>
      <rect x={0} y={-w / 2} width={Lp} height={w} rx={3} fill={rgba(c, 0.16)} stroke={c} strokeWidth={2.5} />
      {Array.from({length: n + 1}, (_, i) => i).map(i => <line key={i} x1={i * U / 4} y1={-w / 2} x2={i * U / 4} y2={-w / 2 + (i % 4 === 0 ? w * 0.85 : w * 0.4)} stroke={c} strokeWidth={i % 4 === 0 ? 3 : 1.8} />)}
      {nums ? Array.from({length: Math.floor(Lp / U)}, (_, i) => i + 1).map(i => <text key={'n' + i} x={i * U} y={w / 2 + 30} fill={rgba(c, 0.9)} fontFamily={MONO} fontSize={24} fontWeight={600} textAnchor="middle" transform={`rotate(${ang} ${i * U} ${w / 2 + 22})`}>{i}</text>) : null}
      {label && p >= 1 ? <text x={Lp + 26} y={10} fill={c} fontFamily={MONO} fontSize={28} fontWeight={700} transform={`rotate(${ang} ${Lp + 26} 0)`}>{label}</text> : null}
    </g>
  );
};

export const F03: React.FC = () => {
  const S = useS();
  const intro = S.ease('2.72s', 18) * (1 - S.ease('5.52s', 12));
  const floor = S.ease('5.52s', 26);
  const drop = S.sp('8.96s');
  const glue = S.ease('8.96s', 18, 10);
  const pulse = bump(S.lin('12.80s', 16));
  const fxOn = S.on('13.84s') && !S.on('16.16s');
  const mv = S.ease('13.84s', S.at('16.16s') - S.at('13.84s'));
  const after = S.on('16.16s');
  const ghostO = S.on('13.84s') ? 0.7 * S.lin('13.84s', 6) * (1 - S.lin('20.28s', 14)) : 0;
  const vec = S.ease('17.28s', 18) * (1 - S.lin('24.64s', 10));
  const turn = 35 * Math.min(1.04, S.sp('20.28s', 0, {damping: 14}));
  const arc = S.ease('22.24s', 14);
  const arcLit = 1 + bump(S.lin('27.20s', 20));
  const where = S.ease('25.20s', 20);
  const meas = S.ease('30.88s', 14);
  const bx = after ? 3 * U : 0, by = after ? -U : 0;
  const BW = 1.6 * U, BH = U;
  const blockO = drop > 0 ? Math.min(1, drop * 1.5) : 0;
  const blockRulerO = 1 - 0.55 * meas;
  const block = (rot: number) => (
    <g transform={`rotate(${-rot} ${O.x} ${O.y})`}>
      <rect x={O.x} y={O.y - BH} width={BW} height={BH} rx={6} fill={rgba(R.body, 0.35)} stroke={R.body} strokeWidth={4} />
      <g opacity={blockRulerO}>
        <Ruler x={O.x} y={O.y} ang={0} len={1.25 * U} p={glue} w={14 + 6 * pulse} c={R.geo} label="x" />
        <Ruler x={O.x} y={O.y} ang={90} len={0.85 * U} p={glue} w={14 + 6 * pulse} c={R.geo} label="y" />
      </g>
    </g>
  );
  const Cx = O.x + 3 * U, Cy = O.y - U; // the block's corner after the slide
  return (
    <>
      <H color={R.geo} at="0.20s">Rulers glued to things</H>
      {intro > 0 ? (
        <Svg><g opacity={intro}>
          <Ruler x={860} y={620} ang={0} len={300} p={intro} w={26} />
          <Ruler x={860} y={620} ang={90} len={300} p={intro} w={26} />
        </g></Svg>
      ) : null}
      <Svg>
        <g opacity={(0.75 + 0.25 * meas) * floor}>
          <Ruler x={O.x} y={O.y} ang={0} len={10 * U} p={floor} w={22} nums label="x" c={mix(R.geo, '#9ff0ff', meas)} />
          <Ruler x={O.x} y={O.y} ang={90} len={4 * U} p={floor} w={22} nums label="y" c={mix(R.geo, '#9ff0ff', meas)} />
        </g>
        <Benchmark x={O.x - 46} y={O.y + 4} o={floor} />
        {ghostO > 0 ? <rect x={O.x} y={O.y - BH} width={BW} height={BH} rx={6} fill="none" stroke={R.body} strokeWidth={3} strokeDasharray="10 8" opacity={ghostO} /> : null}
        {!fxOn && drop > 0 ? (
          <g opacity={blockO} transform={`translate(${bx} ${by - 40 * (1 - drop)})`}>{block(after ? turn * (S.on('20.28s') ? 1 : 0) : 0)}</g>
        ) : null}
        {vec > 0 ? <Ar x1={O.x} y1={O.y} x2={Cx} y2={Cy} p={vec} c={R.geo} w={6} /> : null}
        {arc > 0 ? <>
          <line x1={Cx} y1={Cy} x2={Cx + 1.5 * U} y2={Cy} stroke={rgba(R.read, 0.7)} strokeWidth={3} strokeDasharray="8 7" opacity={arc} />
          <Arc x={Cx} y={Cy} r={1.1 * U} a0={0} a1={35} p={arc} w={4 * arcLit} label="35°" lr={1.1 * U + 44} />
        </> : null}
        {where > 0 ? <g opacity={where}>
          <line x1={O.x} y1={O.y} x2={Cx} y2={Cy} stroke={R.read} strokeWidth={4} strokeDasharray="10 8" />
          <line x1={Cx} y1={Cy} x2={Cx} y2={lerp(Cy, O.y, where)} stroke={R.read} strokeWidth={3} strokeDasharray="6 6" />
          <line x1={Cx} y1={Cy} x2={lerp(Cx, O.x, where)} y2={Cy} stroke={R.read} strokeWidth={3} strokeDasharray="6 6" />
          <circle cx={Cx} cy={O.y} r={8} fill={R.read} /><circle cx={O.x} cy={Cy} r={8} fill={R.read} />
        </g> : null}
      </Svg>
      {fxOn ? (
        <Fx x={260} y={560} w={760} h={360} effects={[xyTranslate({x: 420 * mv, y: -140 * mv})]}>
          <svg width={760} height={360} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform="translate(-260 -560)">{block(0)}</g>
          </svg>
        </Fx>
      ) : null}
      <In at="5.52s" x={O.x + 20} y={O.y - 4 * U - 8} from="fade"><div style={{...txt(28, 700, R.geo)}}>fixed frame</div></In>
      <In at="8.96s" d={12} x={O.x + BW + 24} y={O.y - BH - 6} from="fade" out="13.84s"><div style={{...txt(28, 700, R.body)}}>moving frame</div></In>
      <In at="16.16s" x={Cx + BW + 30} y={Cy - BH - 50} from="fade"><div style={{...txt(28, 700, R.body)}}>moving frame</div></In>
      {S.on('19.40s') ? <In at="19.40s" x={O.x + 0.7 * U} y={O.y - 1.8 * U} from="fade" out="24.64s"><div style={{...txt(34, 700, R.geo, true)}}>+ (3, 1)</div></In> : null}
      {S.on('19.40s') && !S.on('24.64s') ? <Illus x={O.x + 0.7 * U} y={O.y - 1.8 * U + 52} t="for example" at="19.40s" /> : null}
      <In at="17.28s" x={1180} y={420} from="left"><div style={{...txt(34, 700, R.geo)}}>translation <span style={{color: C.dim, fontWeight: 500}}>: add a vector</span></div></In>
      <In at="23.68s" x={1180} y={480} from="left"><div style={{...txt(34, 700, R.read)}}>rotation <span style={{color: C.dim, fontWeight: 500}}>: turn</span></div></In>
      {where > 0 ? <In at="25.20s" d={10} x={Cx - 190} y={Cy - 20} from="fade"><div style={{...txt(34, 700, R.read, true)}}>(3, 1)</div></In> : null}
      <In at="34.56s" x={1180} y={250} w={640} from="up">
        <div style={{borderRadius: 16, border: `3px solid ${R.ok}`, background: rgba(R.ok, 0.1), padding: '14px 24px', ...txt(32, 600, C.text), whiteSpace: 'normal'}}>
          <span style={{color: R.ok, fontWeight: 800}}>pose</span> = where its frame is + which way it points, seen from the floor
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S1-2 Two ways to give a point
const V4 = view3(760, 650, 150, 30, 20);
const PT: V3 = [1.0, 1.4, 1.2];
const RHO = Math.hypot(...PT);
const TH = Math.acos(PT[2] / RHO) / D2R, PHI = Math.atan2(PT[1], PT[0]) / D2R;
const GR = RHO * V4.u; // globe radius in px
const GB = {x: 760 - GR * 2, y: 650 - GR, w: GR * 4, h: GR * 2}; // the graticule (2:1), centred on the origin
const sph = (t: number, p: number): V3 => [RHO * Math.sin(t * D2R) * Math.cos(p * D2R), RHO * Math.sin(t * D2R) * Math.sin(p * D2R), RHO * Math.cos(t * D2R)];

/** An equirectangular graticule (meridians and parallels every 30°), φ = 0 at u = 0.4167 (facing the x axis). */
const Graticule: React.FC<{w: number; h: number; a?: number}> = ({w, h, a = 1}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={0} width={w} height={h} fill={rgba('#0d1a22', 0.55 * a)} />
    {Array.from({length: 12}, (_, k) => ((0.41667 + k / 12) % 1) * w).map((x, k) => <line key={k} x1={x} y1={0} x2={x} y2={h} stroke={k === 0 ? R.geo : rgba(R.geo, 0.55)} strokeWidth={k === 0 ? 6 : 3} />)}
    {[1, 2, 3, 4, 5].map(k => <line key={'p' + k} x1={0} y1={h * k / 6} x2={w} y2={h * k / 6} stroke={k === 3 ? rgba(R.geo, 0.9) : rgba(R.geo, 0.45)} strokeWidth={k === 3 ? 5 : 3} />)}
  </svg>
);

export const F04: React.FC = () => {
  const S = useS();
  const v = V4;
  const ax = S.ease('3.04s', 20);
  const lx = S.ease('9.68s', 12), ly = S.ease('10.40s', 12), lz = S.ease('11.28s', 12);
  const legO = 1 - S.lin('s2', 10);
  const sheet = S.ease('s2', 14) * (1 - S.lin('14.16s', 10));
  const fxOn = S.on('14.16s') && !S.on('24.56s');
  const grow = S.ease('14.16s', 36);
  const rad = Math.max(1, lerp(GR * 0.35, GR, grow));
  const outl = S.on('24.56s') ? 1 - 0.55 * S.lin('24.56s', 20) : 0;
  const rho = S.ease('15.84s', 14), tA = S.ease('17.52s', 22), pA = S.ease('21.04s', 22);
  const O0 = v.pr([0, 0, 0]), Pp = v.pr(PT);
  const pX = v.pr([PT[0], 0, 0]), pXY = v.pr([PT[0], PT[1], 0]);
  const path = (pts: V3[]) => pts.map(q => v.pr(q)).map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  const thArc = Array.from({length: 31}, (_, i) => sph(TH * tA * i / 30, PHI));
  const phArc = Array.from({length: 31}, (_, i) => sph(90, PHI * pA * i / 30));
  const eq = Array.from({length: 73}, (_, i) => sph(90, i * 5));
  const right = S.ease('25.60s', 14);
  const cart = S.ease('28.24s', 12);
  const sum = S.ease('30.32s', 12);
  return (
    <>
      <H color={R.geo} at="0.20s">Two ways to give a point</H>
      {/* the graticule: flat, then wrapped into a globe of radius ρ by the effect */}
      {sheet > 0 ? (
        <div style={{position: 'absolute', left: GB.x, top: GB.y, width: GB.w, height: GB.h, opacity: sheet, transform: 'scale(0.55)', transformOrigin: '50% 50%'}}>
          <Graticule w={GB.w} h={GB.h} />
        </div>
      ) : null}
      {fxOn ? (
        <Fx x={GB.x} y={GB.y} w={GB.w} h={GB.h} effects={[sphere({radius: rad, position: [0.5, 0.5], rotationX: -20, shading: 0.35})]}>
          <Graticule w={GB.w} h={GB.h} />
        </Fx>
      ) : null}
      <Svg>
        {outl > 0 ? <g opacity={outl}>
          <circle cx={O0[0]} cy={O0[1]} r={GR} fill="none" stroke={R.geo} strokeWidth={3} />
          <path d={path(eq)} fill="none" stroke={rgba(R.geo, 0.6)} strokeWidth={2.5} strokeDasharray="8 8" />
        </g> : null}
        <Frame3 v={v} len={2.5} p={ax} ls={30} />
        <Benchmark x={O0[0]} y={O0[1] + 6} o={ax} s={0.8} />
        {legO > 0 ? <g opacity={legO}>
          {lx > 0 ? <line x1={O0[0]} y1={O0[1]} x2={lerp(O0[0], pX[0], lx)} y2={lerp(O0[1], pX[1], lx)} stroke={R.read} strokeWidth={4} strokeDasharray="10 8" /> : null}
          {ly > 0 ? <line x1={pX[0]} y1={pX[1]} x2={lerp(pX[0], pXY[0], ly)} y2={lerp(pX[1], pXY[1], ly)} stroke={R.read} strokeWidth={4} strokeDasharray="10 8" /> : null}
          {lz > 0 ? <line x1={pXY[0]} y1={pXY[1]} x2={lerp(pXY[0], Pp[0], lz)} y2={lerp(pXY[1], Pp[1], lz)} stroke={R.read} strokeWidth={4} strokeDasharray="10 8" /> : null}
        </g> : null}
        {rho > 0 ? <g>
          <line x1={O0[0]} y1={O0[1]} x2={lerp(O0[0], Pp[0], rho)} y2={lerp(O0[1], Pp[1], rho)} stroke={R.geo} strokeWidth={6} />
          {rho >= 1 ? <L x={(O0[0] + Pp[0]) / 2 - 26} y={(O0[1] + Pp[1]) / 2 + 4} c={R.geo} s={36} bg>ρ</L> : null}
        </g> : null}
        {tA > 0 ? <path d={path(thArc)} fill="none" stroke={R.read} strokeWidth={6} /> : null}
        {pA > 0 ? <path d={path(phArc)} fill="none" stroke={R.read} strokeWidth={6} /> : null}
        {S.on('19.36s') ? (() => { const q = v.pr(sph(TH / 2, PHI)); return <L x={q[0] + 30} y={q[1] - 6} c={R.read} s={36} o={S.lin('19.36s', 10)} bg>θ</L>; })() : null}
        {S.on('23.20s') ? (() => { const q = v.pr(sph(90, PHI / 2)); return <L x={q[0] - 4} y={q[1] + 46} c={R.read} s={36} o={S.lin('23.20s', 10)} bg>φ</L>; })() : null}
        {ax > 0 ? <circle cx={Pp[0]} cy={Pp[1]} r={12} fill={R.read} stroke={C.bg} strokeWidth={3} opacity={ax} /> : null}
        {ax > 0 ? <L x={Pp[0] + 24} y={Pp[1] - 14} c={R.read} s={32} a="start" o={ax} bg>P</L> : null}
      </Svg>
      {sheet > 0 ? <Illus x={GB.x + GB.w * 0.225} y={GB.y + GB.h * 0.775 + 16} /> : null}
      {S.on('14.16s') ? <Illus x={1100} y={880} at="14.16s" /> : null}
      <In at="11.28s" x={1180} y={300} from="left" out="s2"><div style={{...txt(40, 700, R.read, true)}}>P = (x, y, z)</div></In>
      {/* two readings side by side */}
      <In at="25.60s" x={1180} y={330} w={300} from="up">
        <div style={{...txt(24, 700, C.dim), letterSpacing: 2}}>CARTESIAN</div>
        <div style={{...txt(42, 700, mix(C.dim, C.text, 0.6 + 0.4 * cart), true), marginTop: 6, padding: '6px 12px', borderRadius: 10, border: `3px solid ${rgba(R.geo, 0.3 + 0.7 * cart)}`, background: rgba(R.geo, 0.12 * cart), display: 'inline-block'}}>(x, y, z)</div>
      </In>
      <In at="25.60s" d={4} x={1520} y={330} w={300} from="up" dim="28.24s">
        <div style={{...txt(24, 700, C.dim), letterSpacing: 2}}>SPHERICAL</div>
        <div style={{...txt(42, 700, C.text, true), marginTop: 6, padding: '6px 12px', display: 'inline-block'}}>(ρ, θ, φ)</div>
      </In>
      {right > 0 && sum > 0 ? (
        <div style={{position: 'absolute', left: 1180, top: 520, opacity: sum}}>
          <div style={{...txt(40, 700, C.text, true)}}>(1, 2, 0)</div>
          <div style={{...txt(40, 700, C.text, true)}}>+ (0, 1, 1)</div>
          <div style={{width: 330, height: 3, background: C.dim, margin: '8px 0'}} />
          <div style={{...txt(40, 700, R.ok, true)}}>= (1, 3, 1)</div>
          <div style={{marginTop: 14}}><span style={{...txt(20, 700, C.dim), letterSpacing: 2, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px'}}>FOR EXAMPLE</span></div>
        </div>
      ) : null}
      <Cap at="25.60s" x={1180} w={640} y={250} left s={30} c={C.dim}>same point, different numbers</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-3 A pose takes six numbers
const V5 = view3(520, 800, 330, 10, 20);
const DIR: V3 = [0.5, 0.5, Math.SQRT1_2];
const E1: V3 = [Math.SQRT1_2, -Math.SQRT1_2, 0];
const E2: V3 = [-0.5, -0.5, Math.SQRT1_2];
const SX = 1080, SW = 108, SY = 240;

export const F05: React.FC = () => {
  const S = useS();
  const v = V5;
  const slots = S.ease('1.08s', 14);
  const fill = ['4.24s', '4.72s', '5.28s'].map(k => S.lin(k, 8));
  const q = S.lin('8.04s', 10);
  const rpy = ['32.32s', '33.04s', '33.52s'].map(k => S.lin(k, 8));
  const grid = S.ease('36.24s', 20);
  const pen = S.ease('s1', 16);
  const arcs = S.ease('10.48s', 18);
  const spin = 90 * S.ease('13.84s', 75);
  const boxP = bump(S.lin('17.40s', 18));
  const ghost = S.lin('19.12s', 10);
  const diff = S.lin('22.40s', 10);
  const dirA = S.ease('25.20s', 18);
  const two = S.lin('26.56s', 12);
  const sOut = S.lin('s3', 14);
  const pAt = (t: number): V3 => sc3(DIR, t);
  const [ax0, ay0] = v.pr(pAt(0.25)), [ax1, ay1] = v.pr(pAt(1.75));
  const clip = (a: number, k = 0.075): [V3, V3] => {
    const off = add3(sc3(E2, k * Math.cos(a * D2R)), sc3(E1, k * Math.sin(a * D2R)));
    return [add3(pAt(1.2), off), add3(pAt(1.62), off)];
  };
  const [c0, c1] = clip(spin);
  const behind = v.depth(add3(c0, sc3(pAt(1.2), -1))) < 0;
  const clipEl = (p: [V3, V3], o: number, dash?: boolean) => { const a = v.pr(p[0]), b = v.pr(p[1]); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={R.read} strokeWidth={dash ? 5 : 9} strokeLinecap="round" opacity={o} strokeDasharray={dash ? '8 8' : undefined} />; };
  const slerp = (a: V3, b: V3, t: number): V3 => { const w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]); const s0 = Math.sin((1 - t) * w) / Math.sin(w), s1 = Math.sin(t * w) / Math.sin(w); return add3(sc3(a, s0), sc3(b, s1)); };
  const axes: V3[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const reads = ['60°', '60°', '45°'];
  return (
    <>
      <H color={R.read} at="0.20s">A pose takes six numbers</H>
      {/* six slots */}
      {Array.from({length: 6}, (_, i) => {
        const filled = i < 3 ? fill[i] : rpy[i - 3];
        const t = i < 3 ? ['x', 'y', 'z'][i] : ['roll', 'pitch', 'yaw'][i - 3];
        const inGrid = i >= 3 ? grid : 0;
        const x = SX + i * (SW + 12), y = SY;
        return (
          <div key={i} style={{position: 'absolute', left: lerp(x, 1440 + (i - 3) * 30, inGrid), top: lerp(y, 420, inGrid), width: SW, height: 84, borderRadius: 12, opacity: slots * (1 - inGrid), border: `3px solid ${i < 3 ? rgba(R.geo, 0.8) : rgba(R.read, 0.8)}`, background: rgba(i < 3 ? R.geo : R.read, 0.08 * filled), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{...txt(i < 3 ? 40 : 28, 700, i < 3 ? R.geo : R.read, i < 3), opacity: filled}}>{t}</span>
            {i >= 3 ? <span style={{position: 'absolute', ...txt(44, 700, C.dim), opacity: q * (1 - filled)}}>?</span> : null}
          </div>
        );
      })}
      <In at="1.08s" x={SX} y={SY + 96} from="fade"><div style={{...txt(26, 600, C.dim)}}>where</div></In>
      <In at="8.04s" x={SX + 3 * (SW + 12)} y={SY + 96} from="fade"><div style={{...txt(26, 600, C.dim)}}>which way</div></In>
      {grid > 0 ? (
        <div style={{position: 'absolute', left: 1450, top: 380, opacity: grid, transform: `scale(${0.6 + 0.4 * grid})`, transformOrigin: 'left top'}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 70px)', gap: 8, padding: 12, borderLeft: `4px solid ${R.geo}`, borderRight: `4px solid ${R.geo}`, borderRadius: 8}}>
            {Array.from({length: 9}, (_, k) => <div key={k} style={{width: 70, height: 60, borderRadius: 8, background: rgba(R.geo, 0.22), border: `2px solid ${rgba(R.geo, 0.7)}`}} />)}
          </div>
          <div style={{...txt(40, 800, R.geo, true), textAlign: 'center', marginTop: 10}}>R</div>
          <div style={{...txt(26, 600, C.dim), textAlign: 'center'}}>3 × 3 rotation matrix</div>
        </div>
      ) : null}
      {/* the pen in a faint frame */}
      <Svg>
        <g opacity={pen * (1 - 0.6 * sOut)}>
          <Frame3 v={v} len={1.5} op={0.55} ls={28} />
          {arcs > 0 ? axes.map((a, i) => {
            const pts = Array.from({length: 21}, (_, k) => v.pr(sc3(slerp(DIR, a, k / 20 * arcs), 0.62 + i * 0.12)));
            const m = v.pr(sc3(slerp(DIR, a, 0.5), 0.62 + i * 0.12));
            return <g key={i}>
              <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={R.read} strokeWidth={3.5} strokeDasharray="8 7" opacity={i === 2 ? 1 - 0.6 * two : 1} />
              {arcs >= 1 ? <L x={v.pr([0, 0, 0])[0] + (m[0] - v.pr([0, 0, 0])[0]) * 1.45} y={v.pr([0, 0, 0])[1] + (m[1] - v.pr([0, 0, 0])[1]) * 1.45 + 10} c={i === 2 ? mix(R.read, '#6a707c', two) : R.read} s={26} mono bg>{reads[i]}</L> : null}
            </g>;
          }) : null}
          {behind ? clipEl([c0, c1], 0.55) : null}
          <line x1={ax0} y1={ay0} x2={ax1} y2={ay1} stroke={R.grey} strokeWidth={26} strokeLinecap="round" />
          <line x1={ax0} y1={ay0} x2={ax1} y2={ay1} stroke={rgba('#ffffff', 0.35)} strokeWidth={6} strokeLinecap="round" transform="translate(-5 -5)" />
          {(() => { const t = v.pr(pAt(0.08)); return <polygon points={`${t[0]},${t[1]} ${ax0 - 12},${ay0 - 6} ${ax0 + 8},${ay0 + 12}`} fill={R.grey} />; })()}
          {ghost > 0 ? clipEl(clip(0), ghost * (1 - 0.2 * diff), true) : null}
          {!behind ? clipEl([c0, c1], 1) : null}
          {dirA > 0 ? (() => { const a = v.pr(pAt(0)), b = v.pr(pAt(2.05)); return <Ar x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} p={dirA} c={R.read} w={5} dash />; })() : null}
          {dirA >= 1 ? (() => { const b = v.pr(pAt(2.05)); return <L x={b[0] + 20} y={b[1] - 10} c={R.read} s={30} a="start" it>a direction</L>; })() : null}
        </g>
      </Svg>
      {diff > 0 ? (() => { const a = v.pr(c1); return <In at="22.40s" x={a[0] + 36} y={a[1] - 60} from="fade" out="s3"><div style={{...txt(30, 700, R.read), fontStyle: 'italic'}}>different way</div></In>; })() : null}
      {/* the readouts that refuse to move */}
      <In at="10.48s" x={1080} y={430} w={300} from="left" out="s3">
        <div style={{borderRadius: 14, border: `${3 + 5 * boxP}px solid ${rgba(R.read, 0.5 + 0.5 * boxP)}`, padding: '10px 20px', background: rgba(C.panel, 0.8)}}>
          {['to x', 'to y', 'to z'].map((t, i) => (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', opacity: i === 2 ? 1 - 0.6 * two : 1}}>
              <span style={{...txt(30, 600, C.dim)}}>{t}</span><span style={{...txt(34, 700, i === 2 ? mix(R.read, '#6a707c', two) : R.read, true)}}>{reads[i]}</span>
            </div>
          ))}
        </div>
      </In>
      {S.on('10.48s') && !S.on('s3') ? <Illus x={1080} y={620} t="for example" at="10.48s" /> : null}
      <In at="26.56s" x={1080} y={680} from="up" out="s3"><div style={{...txt(34, 700, C.text, true)}}>cos²α + cos²β + cos²γ = 1</div><div style={{...txt(26, 500, C.dim), marginTop: 6}}>only two are free</div></In>
    </>
  );
};
