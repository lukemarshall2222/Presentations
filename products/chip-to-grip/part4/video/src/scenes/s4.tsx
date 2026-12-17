// Scenes for section 4: Forward and inverse (S4-1 … S4-7)
import React from 'react';
import {uvTranslate} from '@remotion/effects/translate';
import {tear} from '@remotion/effects/tear';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, rgba, useS, In, H, Svg, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {R, L, txt, lerp, clamp01, bump, D2R, Benchmark, Frame2, view3, V3, Ar, Arc, mix, Cap, Arm, fk, ik, P, Grid, Dial, Motor, Pin, Trig, RightMark, Map} from '../motifs';

const FX = 'x = l₁ cos θ₁ + l₂ cos(θ₁ + θ₂)';
const FY = 'y = l₁ sin θ₁ + l₂ sin(θ₁ + θ₂)';

// ---------------------------------------------------------------- S4-1 Two questions
const M14: Map = {ox: 1290, oy: 880, u: 150};
export const F14: React.FC = () => {
  const S = useS();
  const shrink = S.ease('0.32s', 22);
  const left = S.ease('4.96s', 16), mot = S.ease('6.72s', 12), right = S.ease('10.24s', 16);
  const fw = S.ease('12.32s', 16), set = S.ease('14.00s', 40);
  const inv = S.ease('21.36s', 16), pin = S.sp('23.76s');
  const two = S.ease('27.76s', 12), one = S.ease('28.80s', 22), none = S.ease('29.76s', 18);
  const a1 = lerp(20, 55, set), a2 = lerp(70, 35, set);
  const {h} = fk(1, 1, a1, a2);
  const dot = P(M14, h[0], h[1]);
  const dir = Math.atan2(1.0, 1.2);
  const r = lerp(lerp(Math.hypot(1.2, 1.0), 2, one), 2.35, none);
  const tx = r * Math.cos(dir), ty = r * Math.sin(dir);
  const sa = ik(1, 1, Math.min(r, 2) * Math.cos(dir), Math.min(r, 2) * Math.sin(dir), 1);
  const sb = ik(1, 1, Math.min(r, 2) * Math.cos(dir), Math.min(r, 2) * Math.sin(dir), -1);
  const ghostsOn = S.on('27.76s');
  const tp = P(M14, tx, ty);
  return (
    <>
      <div style={{position: 'absolute', left: lerp(260, 560, shrink), top: lerp(420, 236, shrink), transform: `scale(${lerp(1, 0.6, shrink)})`, transformOrigin: 'left top', padding: '10px 24px', borderRadius: 14, border: `2px solid ${rgba(R.ok, 0.4 + 0.3 * shrink)}`, background: rgba(R.ok, 0.08)}}>
        <div style={{...txt(48, 700, R.ok, true)}}>{FX}</div>
        <div style={{...txt(48, 700, R.ok, true)}}>{FY}</div>
      </div>
      <H color={R.ok} at="0.20s">Two questions</H>
      {left > 0 ? <div style={{position: 'absolute', left: 140, top: 380, width: 560, height: 560, opacity: left, borderRadius: 22, border: `3px solid ${rgba(R.body, 0.7)}`, background: rgba(R.body, 0.06)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', ...txt(30, 700, R.body)}}>joint angles</div>
      </div> : null}
      {right > 0 ? <div style={{position: 'absolute', left: 1220, top: 380, width: 560, height: 560, opacity: right, borderRadius: 22, border: `3px solid ${rgba(R.geo, 0.7)}`, background: rgba(R.geo, 0.05)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', ...txt(30, 700, R.geo)}}>where the hand is</div>
      </div> : null}
      <Svg>
        {left > 0 ? <g opacity={left}>
          <Dial x={290} y={600} r={100} a={ghostsOn ? NaN : a1} label="θ₁" read={ghostsOn ? '' : `${Math.round(a1)}°`} ghosts={ghostsOn ? (none > 0.5 ? [] : [sa.t1, sb.t1]) : []} grey={none} />
          <Dial x={550} y={600} r={100} a={ghostsOn ? NaN : a2} label="θ₂" read={ghostsOn ? '' : `${Math.round(a2)}°`} ghosts={ghostsOn ? (none > 0.5 ? [] : [sa.t2, sb.t2]) : []} grey={none} />
          <Motor x={290} y={830} o={mot} /><Motor x={550} y={830} o={mot} />
        </g> : null}
        {right > 0 ? <g opacity={right}>
          <Grid m={M14} x0={-0.4} x1={3.2} y0={-0.3} y1={3.3} labels={false} />
          <path d={`M${M14.ox + 2 * M14.u},${M14.oy} A${2 * M14.u},${2 * M14.u} 0 0 0 ${M14.ox},${M14.oy - 2 * M14.u}`} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={2.5} strokeDasharray="6 8" />
          <circle cx={M14.ox} cy={M14.oy} r={9} fill={R.body} />
          <circle cx={dot[0]} cy={dot[1]} r={13} fill={R.ok} opacity={1 - S.lin('s2', 10)} />
        </g> : null}
        {fw > 0 ? <g opacity={fw}><Ar x1={720} y1={520} x2={1200} y2={520} c={R.ok} w={7} p={fw} /></g> : null}
        {inv > 0 ? <g opacity={inv}><Ar x1={1200} y1={800} x2={720} y2={800} c={R.read} w={7} p={inv} /></g> : null}
        {S.on('23.76s') ? <g>
          <Pin x={tp[0]} y={tp[1]} drop={40 * (1 - pin)} o={Math.min(1, pin * 1.5)} c={none > 0.5 ? C.red : R.hi} />
        </g> : null}
      </Svg>
      <In at="12.32s" x={720} y={450} w={480} from="fade"><div style={{...txt(30, 700, R.ok), textAlign: 'center'}}>forward kinematics</div></In>
      <In at="18.96s" x={720} y={545} w={480} from="fade"><div style={{...txt(28, 600, C.text), textAlign: 'center', fontStyle: 'italic'}}>always one answer</div></In>
      <In at="21.36s" x={720} y={730} w={480} from="fade"><div style={{...txt(30, 700, R.read), textAlign: 'center'}}>inverse kinematics</div></In>
      <In at="27.76s" x={720} y={825} w={480} from="fade"><div style={{...txt(28, 600, C.text), textAlign: 'center', fontStyle: 'italic'}}>
        <span style={{opacity: 1 - one}}>two answers</span>
      </div></In>
      {one > 0 ? <div style={{position: 'absolute', left: 720, top: 825, width: 480, textAlign: 'center', ...txt(28, 600, C.text), fontStyle: 'italic', opacity: one * (1 - none)}}>one answer</div> : null}
      {none > 0 ? <div style={{position: 'absolute', left: 720, top: 825, width: 480, textAlign: 'center', ...txt(30, 800, C.red), opacity: none}}>none</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2 Forward: add the arrows
const M15: Map = {ox: 300, oy: 870, u: 270};
const A1 = 30, A2 = 50, A3 = -45, L3 = 0.5;
export const F15: React.FC = () => {
  const S = useS();
  const m = M15;
  const map = S.ease('0.48s', 16);
  const l1 = S.ease('6.00s', 18), arc1 = S.ease('8.64s', 14);
  const l2 = S.ease('12.40s', 18), ext = S.ease('15.72s', 14), lev = S.ease('18.40s', 16);
  const sum = S.ease('25.64s', 20), f1 = S.ease('28.32s', 12), plus = S.ease('30.40s', 24), same = S.ease('35.52s', 16);
  const l3 = S.ease('38.00s', 16), hd = S.ease('43.44s', 12);
  const {e, h} = fk(1, 1, A1, A2);
  const t3 = [h[0] + L3 * Math.cos((A1 + A2 + A3) * D2R), h[1] + L3 * Math.sin((A1 + A2 + A3) * D2R)];
  const O0 = P(m, 0, 0), E = P(m, e[0], e[1]), Hh = P(m, h[0], h[1]), T3 = P(m, t3[0], t3[1]);
  const read = S.on('41.12s') ? 'θ₁ + θ₂ + θ₃' : S.on('22.20s') ? 'θ₁ + θ₂' : S.on('8.64s') ? 'θ₁' : '';
  // across and up parts of each leg; on "plus" leg 2's parts slide onto the axes, stacked after leg 1's
  const seg = (x1: number, y1: number, x2: number, y2: number, c: string, o: number) => o > 0 ? <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={10} strokeLinecap="round" opacity={o} /> : null;
  const yAx = O0[1] + 22, xAx = O0[0] - 22;
  return (
    <>
      <H color={R.body} at="0.20s">Forward: add the arrows</H>
      <Svg>
        <Grid m={m} x0={-0.3} x1={2.0} y0={-0.3} y1={2.0} o={map} />
        <Benchmark x={O0[0]} y={O0[1] + 4} o={map} s={0.8} />
        {/* legs */}
        {l1 > 0 ? <line x1={O0[0]} y1={O0[1]} x2={lerp(O0[0], E[0], l1)} y2={lerp(O0[1], E[1], l1)} stroke={R.body} strokeWidth={14} strokeLinecap="round" /> : null}
        {l2 > 0 ? <line x1={E[0]} y1={E[1]} x2={lerp(E[0], Hh[0], l2)} y2={lerp(E[1], Hh[1], l2)} stroke={R.body} strokeWidth={12} strokeLinecap="round" /> : null}
        {l3 > 0 ? <line x1={Hh[0]} y1={Hh[1]} x2={lerp(Hh[0], T3[0], l3)} y2={lerp(Hh[1], T3[1], l3)} stroke={R.body} strokeWidth={10} strokeLinecap="round" /> : null}
        {[O0, l1 >= 1 ? E : null, l2 >= 1 ? Hh : null, l3 >= 1 ? T3 : null].map((q, i) => q ? <circle key={i} cx={q[0]} cy={q[1]} r={i === 3 ? 9 : 13} fill={C.bg} stroke={R.body} strokeWidth={5} /> : null)}
        {l1 >= 1 ? <L x={(O0[0] + E[0]) / 2 + 14} y={(O0[1] + E[1]) / 2 + 42} c={R.body} s={30} mono bg>l₁</L> : null}
        {l2 >= 1 ? <L x={(E[0] + Hh[0]) / 2 - 36} y={(E[1] + Hh[1]) / 2 - 10} c={R.body} s={30} mono bg>l₂</L> : null}
        <Arc x={O0[0]} y={O0[1]} r={90} a0={0} a1={A1} p={arc1} label="θ₁" lr={150} />
        {ext > 0 ? <line x1={E[0]} y1={E[1]} x2={E[0] + Math.cos(A1 * D2R) * 200 * ext} y2={E[1] - Math.sin(A1 * D2R) * 200 * ext} stroke={C.dim} strokeWidth={3} strokeDasharray="8 7" /> : null}
        <Arc x={E[0]} y={E[1]} r={100} a0={A1} a1={A1 + A2} p={ext} label="θ₂" lr={130} />
        {lev > 0 ? <line x1={E[0]} y1={E[1]} x2={E[0] + 260 * lev} y2={E[1]} stroke={C.dim} strokeWidth={3} strokeDasharray="4 8" /> : null}
        <Arc x={E[0]} y={E[1]} r={175} a0={0} a1={A1 + A2} p={lev} c={R.hi} label="θ₁ + θ₂" lr={215} ls={26} />
        {l3 > 0 ? <Arc x={Hh[0]} y={Hh[1]} r={70} a0={A1 + A2 + A3} a1={A1 + A2} p={l3} label="θ₃" lr={100} ls={26} /> : null}
        {hd > 0 ? <Ar x1={T3[0]} y1={T3[1]} x2={T3[0] + Math.cos((A1 + A2 + A3) * D2R) * 110} y2={T3[1] - Math.sin((A1 + A2 + A3) * D2R) * 110} c={R.read} w={6} p={hd} /> : null}
        {/* parts of each leg */}
        {sum > 0 ? <g opacity={1 - 0.6 * l3}>
          {seg(O0[0], yAx, E[0], yAx, R.geo, sum)}
          {seg(lerp(E[0], E[0], plus), lerp(E[1], yAx, plus), lerp(Hh[0], Hh[0], plus), lerp(E[1], yAx, plus), C.blue, sum)}
          {seg(lerp(E[0], xAx, plus), O0[1], lerp(E[0], xAx, plus), E[1], R.geo, sum)}
          {seg(lerp(Hh[0], xAx, plus), E[1], lerp(Hh[0], xAx, plus), Hh[1], C.blue, sum)}
          {plus >= 1 ? <>
            <line x1={Hh[0]} y1={Hh[1]} x2={Hh[0]} y2={yAx} stroke={R.ok} strokeWidth={2.5} strokeDasharray="6 6" />
            <line x1={Hh[0]} y1={Hh[1]} x2={xAx} y2={Hh[1]} stroke={R.ok} strokeWidth={2.5} strokeDasharray="6 6" />
          </> : null}
        </g> : null}
      </Svg>
      <In at="0.48s" x={1380} y={250} w={420} from="fade">
        <div style={{borderRadius: 16, border: `3px solid ${rgba(R.read, 0.7)}`, background: rgba(C.panel, 0.85), padding: '12px 22px', minHeight: 110}}>
          <div style={{...txt(24, 700, C.dim), letterSpacing: 2}}>HEADING</div>
          <div style={{...txt(40, 700, R.read, true), marginTop: 6}}>{read || ' '}</div>
        </div>
      </In>
      <In at="22.20s" x={1000} y={300} w={360} from="fade" out="s3"><div style={{...txt(32, 600, C.text), whiteSpace: 'normal'}}>angles add up along the chain</div></In>
      {f1 > 0 ? <div style={{position: 'absolute', left: 1000, top: 480, opacity: f1}}>
        <div style={{...txt(30, 600, C.dim)}}>hand =</div>
        <div style={{...txt(40, 700, R.geo, true), marginTop: 8}}>l₁ (cos θ₁, sin θ₁)</div>
        {plus > 0 ? <div style={{...txt(40, 700, C.blue, true), opacity: plus, marginTop: 6}}>+ l₂ (cos(θ₁ + θ₂), sin(θ₁ + θ₂))</div> : null}
      </div> : null}
      {same > 0 ? <div style={{position: 'absolute', left: 1000, top: 690, opacity: same, transform: `translateX(${(1 - same) * 120}px)`, display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{...txt(48, 700, C.text, true)}}>=</div>
        <div style={{padding: '8px 18px', borderRadius: 12, border: `2px solid ${rgba(R.ok, 0.6)}`, background: rgba(R.ok, 0.08)}}>
          <div style={{...txt(28, 700, R.ok, true)}}>{FX}</div><div style={{...txt(28, 700, R.ok, true)}}>{FY}</div>
        </div>
      </div> : null}
      <Cap at="35.52s" x={1000} y={830} w={820} left s={28} c={C.dim}>the same answer the matrices gave</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-3 Worked: forward
const M16: Map = {ox: 380, oy: 840, u: 300};
const V16 = view3(0, 0, 300, -18, 38);
export const F16: React.FC = () => {
  const S = useS();
  const m = M16;
  const tilt = S.ease('22.40s', 30);
  // the map in the flat view, or tilted back into 3-D
  const pr = (x: number, y: number, z = 0): [number, number] => {
    const f = P(m, x, y);
    const q = V16.pr([-y, x, z]);
    const t = [q[0] + 520, q[1] + 820];
    return [lerp(f[0], t[0], tilt), lerp(f[1] - z * m.u, t[1], tilt)];
  };
  const map = S.ease('0.48s', 16);
  const cap = S.ease('2.64s', 12);
  const d1 = S.ease('5.12s', 12), l1 = S.ease('7.52s', 18), e1 = S.ease('9.44s', 12);
  const d2 = S.ease('11.76s', 12), l2 = S.ease('13.92s', 18);
  const apart = S.ease('15.36s', 14);
  const fxOn = S.on('17.32s') && !S.on('18.12s');
  const shift = S.ease('17.32s', S.at('18.12s') - S.at('17.32s'));
  const after = S.on('18.12s');
  const dot = S.ease('20.24s', 12);
  const back = S.ease('s4', 16);
  const tilesO = apart * (1 - back);
  const armO = (1 - apart) + back;
  const chips = S.ease('24.60s', 18), thr = S.ease('27.28s', 18), hf = S.ease('30.56s', 14);
  const O0 = pr(0, 0), E = pr(1, 0), Hh = pr(1, 1);
  const lines: React.ReactNode[] = [];
  for (let v = -0.25; v <= 2.0001; v += 0.25) { const a = pr(v, -0.25), b = pr(v, 1.5); lines.push(<line key={'v' + v} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba('#8fa0b8', Math.abs(v - Math.round(v)) < 1e-6 ? 0.3 : 0.12)} strokeWidth={1.4} />); }
  for (let v = -0.25; v <= 1.5001; v += 0.25) { const a = pr(-0.25, v), b = pr(2.0, v); lines.push(<line key={'h' + v} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba('#8fa0b8', Math.abs(v - Math.round(v)) < 1e-6 ? 0.3 : 0.12)} strokeWidth={1.4} />); }
  const U = m.u;
  const chipPos = [[1150, 300], [1330, 300], [1510, 300], [1690, 300]];
  const joints = [O0, E, Hh];
  return (
    <>
      <H color={R.body} at="0.20s">Worked: forward</H>
      <Svg>
        <g opacity={map}>
          {lines}
          {(() => { const a = pr(-0.25, 0), b = pr(2.05, 0), c = pr(0, -0.25), d = pr(0, 1.55); return <><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba('#8fa0b8', 0.75)} strokeWidth={2.5} /><line x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke={rgba('#8fa0b8', 0.75)} strokeWidth={2.5} /></>; })()}
          {tilt < 0.2 ? [1, 2].map(v => <L key={v} x={P(m, v, 0)[0]} y={m.oy + 38} c={C.dim} s={24} w={500} mono o={1 - tilt * 5}>{v}</L>) : null}
          {tilt < 0.2 ? <L x={m.ox - 18} y={P(m, 0, 1)[1] + 8} c={C.dim} s={24} w={500} mono a="end" o={1 - tilt * 5}>1</L> : null}
        </g>
        {/* the arm */}
        {armO > 0 ? <g opacity={Math.min(1, armO)}>
          {l1 > 0 ? <line x1={O0[0]} y1={O0[1]} x2={lerp(O0[0], E[0], l1)} y2={lerp(O0[1], E[1], l1)} stroke={R.body} strokeWidth={16} strokeLinecap="round" /> : null}
          {l2 > 0 ? <line x1={E[0]} y1={E[1]} x2={lerp(E[0], Hh[0], l2)} y2={lerp(E[1], Hh[1], l2)} stroke={R.body} strokeWidth={14} strokeLinecap="round" /> : null}
          <circle cx={O0[0]} cy={O0[1]} r={17} fill={C.bg} stroke={R.body} strokeWidth={5} />
          {l1 >= 1 ? <circle cx={E[0]} cy={E[1]} r={15} fill={C.bg} stroke={R.body} strokeWidth={5} /> : null}
          {l2 >= 1 ? <circle cx={Hh[0]} cy={Hh[1]} r={11} fill={R.body} /> : null}
        </g> : null}
        {e1 > 0 && apart < 1 ? <L x={E[0] + 10} y={E[1] + 52} c={R.read} s={30} mono o={e1 * (1 - apart)} bg>(1, 0)</L> : null}
        {d1 > 0 && apart < 1 ? <Arc x={O0[0]} y={O0[1]} r={70} a0={0} a1={0.01} o={0} /> : null}
        {/* tile (1, 0) stays at the origin */}
        {tilesO > 0 ? <g opacity={tilesO}>
          <rect x={m.ox} y={m.oy - U} width={U} height={U} fill={rgba(R.geo, 0.08)} stroke={rgba(R.geo, 0.6)} strokeWidth={2.5} strokeDasharray="8 6" />
          <Ar x1={m.ox} y1={m.oy} x2={m.ox + U} y2={m.oy} c={R.geo} w={8} />
          <L x={m.ox + U / 2} y={m.oy - U / 2 + 50} c={R.geo} s={32} mono>(1, 0)</L>
        </g> : null}
        {after && tilesO > 0 ? <g opacity={tilesO}>
          <rect x={m.ox + U} y={m.oy - U} width={U} height={U} fill={rgba(C.blue, 0.08)} stroke={rgba(C.blue, 0.6)} strokeWidth={2.5} strokeDasharray="8 6" />
          <Ar x1={m.ox + U} y1={m.oy} x2={m.ox + U} y2={m.oy - U} c={C.blue} w={8} />
          <L x={m.ox + U + U / 2 + 20} y={m.oy - U / 2 - 10} c={C.blue} s={32} mono>(0, 1)</L>
        </g> : null}
        {dot > 0 ? <g opacity={dot * (1 - back)}>
          <circle cx={P(m, 1, 1)[0]} cy={P(m, 1, 1)[1]} r={14} fill={R.ok} />
          <L x={P(m, 1, 1)[0] + 26} y={P(m, 1, 1)[1] - 18} c={R.ok} s={38} a="start" mono bg>(1, 1)</L>
        </g> : null}
        {/* threads from the chips to the joints */}
        {thr > 0 ? joints.map((j, i) => <line key={i} x1={chipPos[i === 2 ? 3 : i][0]} y1={chipPos[0][1] + 40} x2={lerp(chipPos[i === 2 ? 3 : i][0], j[0], thr)} y2={lerp(chipPos[0][1] + 40, j[1], thr)} stroke={rgba(R.hi, 0.7)} strokeWidth={2} />) : null}
        {hf > 0 ? (() => {
          const a = pr(1, 1, 0), bx = pr(1, 1.35, 0), by = pr(0.65, 1, 0), bz = pr(1, 1, 0.35);
          const ar = (b: number[], lab: string) => <g><Ar x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} c={R.geo} w={4} p={hf} /><L x={b[0] + (b[0] - a[0]) * 0.35} y={b[1] + (b[1] - a[1]) * 0.35 + 8} c={R.geo} s={22} mono>{lab}</L></g>;
          return <g>{ar(bx, 'x')}{ar(by, 'y')}{ar(bz, 'z')}</g>;
        })() : null}
      </Svg>
      {/* tile (0, 1): shifted by exactly its own width with uvTranslate (u 0 ⇒ 1/2 of a two-tile box) */}
      {tilesO > 0 && !after ? (
        <Fx x={m.ox} y={m.oy - U - 10} w={2 * U + 60} h={U + 20} effects={fxOn ? [uvTranslate({u: (shift * U) / (2 * U + 60), v: 0})] : []}>
          <svg width={2 * U + 60} height={U + 20} style={{position: 'absolute', left: 0, top: 0, opacity: tilesO}}>
            <rect x={0} y={10} width={U} height={U} fill={rgba(C.blue, 0.08)} stroke={rgba(C.blue, 0.6)} strokeWidth={2.5} strokeDasharray="8 6" />
            <Ar x1={0} y1={U + 10} x2={0} y2={10} c={C.blue} w={8} />
            <L x={U / 2 + 20} y={U / 2} c={C.blue} s={32} mono>(0, 1)</L>
          </svg>
        </Fx>
      ) : null}
      <In at="2.64s" x={1100} y={260} from="fade" out="s4"><div style={{...txt(40, 700, C.text, true), opacity: cap}}>l₁ = l₂ = 1</div></In>
      <In at="5.12s" x={1100} y={360} from="fade" out="s4"><div style={{...txt(34, 600, C.dim)}}>shoulder <span style={{...txt(40, 700, R.read, true)}}>0°</span></div></In>
      <In at="11.76s" x={1100} y={430} from="fade" out="s4"><div style={{...txt(34, 600, C.dim)}}>elbow <span style={{...txt(40, 700, R.read, true)}}>90°</span></div></In>
      <In at="15.36s" x={1100} y={560} from="fade" out="s4"><div style={{...txt(44, 700, C.text, true)}}><span style={{color: R.geo}}>(1, 0)</span> + <span style={{color: C.blue}}>(0, 1)</span>{S.on('20.24s') ? <span style={{color: R.ok}}> = (1, 1)</span> : null}</div></In>
      {chips > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: chips}}>
        {['T₁', 'T₂', '⋯', 'Tₙ'].map((t, i) => <div key={i} style={{position: 'absolute', left: chipPos[i][0] - 60, top: chipPos[i][1] - 40 + (1 - chips) * 30, width: 120, height: 80, borderRadius: 12, border: `3px solid ${i === 2 ? 'transparent' : rgba(R.geo, 0.8)}`, background: i === 2 ? undefined : rgba(R.geo, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.text, true)}}>{t}</div>)}
      </div> : null}
      <In at="34.24s" x={1150} y={800} w={720} from="up">
        <div style={{...txt(48, 700, R.ok, true)}}>T = T₁ T₂ ⋯ Tₙ</div>
        <div style={{...txt(32, 600, C.dim), fontStyle: 'italic', marginTop: 8}}>the closure equation</div>
      </In>
      <Cap at="30.56s" x={1150} y={710} w={720} left s={30} c={C.dim}>position and orientation together</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-4 Inverse: find the triangle
const M17: Map = {ox: 300, oy: 870, u: 300};
const TG: [number, number] = [1.0, 1.3];
const UP = ik(1, 1, TG[0], TG[1], -1), DN = ik(1, 1, TG[0], TG[1], 1);
const Theodolite: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <line x1={0} y1={0} x2={-26} y2={64} stroke={R.grey} strokeWidth={4} /><line x1={0} y1={0} x2={26} y2={64} stroke={R.grey} strokeWidth={4} /><line x1={0} y1={0} x2={0} y2={66} stroke={R.grey} strokeWidth={4} />
    <rect x={-18} y={-30} width={36} height={30} rx={5} fill={rgba(R.grey, 0.2)} stroke={R.grey} strokeWidth={3} />
    <rect x={-30} y={-26} width={60} height={12} rx={4} fill={R.grey} transform="rotate(-12)" />
  </g>
);
export const F17: React.FC = () => {
  const S = useS();
  const m = M17;
  const map = S.ease('0.20s', 14);
  const tg = S.sp('2.48s');
  const base = S.ease('4.56s', 18), rl = S.lin('6.72s', 10);
  const tri = S.ease('10.40s', 20);
  const lb = ['12.08s', '13.28s', '13.92s'].map(k => S.lin(k, 8));
  const ticks = S.ease('15.84s', 14), theo = S.ease('17.20s', 12), th2 = S.ease('18.80s', 14);
  const typ = S.lin('19.92s', S.at('27.12s') - S.at('19.92s'));
  const flip = S.ease('30.00s', 36);
  const lu = S.lin('33.04s', 10), ld = S.lin('34.16s', 10);
  const ghostO = S.on('30.00s') ? 0.6 * (1 - S.lin('35.60s', 14)) : 0;
  const dirA = S.ease('38.40s', 16), minus = S.ease('39.84s', 16), th1 = S.ease('41.84s', 12);
  const O0 = P(m, 0, 0), T = P(m, TG[0], TG[1]);
  const eu = fk(1, 1, UP.t1, UP.t2).e, ed = fk(1, 1, DN.t1, DN.t2).e;
  // flip over the baseline: the elbow's projection as the triangle turns about the r line
  const r2 = TG[0] ** 2 + TG[1] ** 2, k = (eu[0] * TG[0] + eu[1] * TG[1]) / r2;
  const F = [TG[0] * k, TG[1] * k];
  const c = Math.cos(Math.PI * flip);
  const ew = [F[0] + (eu[0] - F[0]) * c, F[1] + (eu[1] - F[1]) * c];
  const E = P(m, ew[0], ew[1]);
  const Eu = P(m, eu[0], eu[1]), Ed = P(m, ed[0], ed[1]);
  const dirDeg = Math.atan2(TG[1], TG[0]) / D2R;
  const tick = (a: number[], b: number[], n: number) => Array.from({length: n}, (_, i) => (i + 1) / (n + 1)).map(t => {
    const x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t), dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy);
    return <line key={t} x1={x - (dy / Ln) * 9} y1={y + (dx / Ln) * 9} x2={x + (dy / Ln) * 9} y2={y - (dx / Ln) * 9} stroke={R.hi} strokeWidth={3} opacity={ticks} />;
  });
  const COS = 'cos θ₂ = (r² − l₁² − l₂²) / (2 l₁ l₂)';
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return (
    <>
      <H color={R.ok} at="0.20s">Inverse: find the triangle</H>
      <Svg>
        <Grid m={m} x0={-0.3} x1={1.8} y0={-0.25} y1={1.6} o={map} />
        <Benchmark x={O0[0]} y={O0[1] + 4} o={map} s={0.8} />
        {base > 0 ? <line x1={O0[0]} y1={O0[1]} x2={lerp(O0[0], T[0], base)} y2={lerp(O0[1], T[1], base)} stroke={R.ok} strokeWidth={4} strokeDasharray="12 9" /> : null}
        {rl > 0 ? <L x={mid(O0, T)[0] + 34} y={mid(O0, T)[1] + 20} c={R.ok} s={36} mono o={rl} bg>r</L> : null}
        {ghostO > 0 ? <g opacity={ghostO}>
          <polygon points={`${O0.join(',')} ${Eu.join(',')} ${T.join(',')}`} fill={rgba(R.body, 0.06)} stroke={R.body} strokeWidth={4} strokeDasharray="10 8" />
        </g> : null}
        {tri > 0 ? <g opacity={tri}>
          <polygon points={`${O0.join(',')} ${E.join(',')} ${T.join(',')}`} fill={rgba(R.body, 0.14)} stroke="none" />
          <line x1={O0[0]} y1={O0[1]} x2={E[0]} y2={E[1]} stroke={R.body} strokeWidth={12} strokeLinecap="round" />
          <line x1={E[0]} y1={E[1]} x2={T[0]} y2={T[1]} stroke={R.body} strokeWidth={10} strokeLinecap="round" />
          <circle cx={O0[0]} cy={O0[1]} r={15} fill={C.bg} stroke={R.body} strokeWidth={5} />
          <circle cx={E[0]} cy={E[1]} r={14} fill={C.bg} stroke={R.body} strokeWidth={5} />
          {flip === 0 ? <>{tick(O0, E, 3)}{tick(E, T, 3)}{tick(O0, T, 4)}</> : null}
        </g> : null}
        {flip === 0 && lb[0] > 0 ? <L x={mid(O0, Eu)[0] - 38} y={mid(O0, Eu)[1] + 10} c={R.body} s={32} mono o={lb[0]} bg>l₁</L> : null}
        {flip === 0 && lb[1] > 0 ? <L x={mid(Eu, T)[0]} y={mid(Eu, T)[1] - 22} c={R.body} s={32} mono o={lb[1]} bg>l₂</L> : null}
        {/* θ₂ measured from link 1's dashed extension */}
        {th2 > 0 && flip === 0 ? <g opacity={th2}>
          <line x1={Eu[0]} y1={Eu[1]} x2={Eu[0] + Math.cos(UP.t1 * D2R) * 150} y2={Eu[1] - Math.sin(UP.t1 * D2R) * 150} stroke={C.dim} strokeWidth={3} strokeDasharray="8 7" />
          <Arc x={Eu[0]} y={Eu[1]} r={80} a0={UP.t1 + UP.t2} a1={UP.t1} label="θ₂" lr={112} />
        </g> : null}
        <Theodolite x={Eu[0] - 80} y={Eu[1] - 40} o={theo * (1 - S.lin('s3', 10))} />
        {flip >= 1 && dirA > 0 ? <Arc x={O0[0]} y={O0[1]} r={120} a0={0} a1={dirDeg} p={dirA} c={R.read} /> : null}
        {flip >= 1 && minus > 0 ? <Arc x={O0[0]} y={O0[1]} r={175} a0={dirDeg} a1={DN.t1} p={minus} c={C.red} w={5} /> : null}
        {flip >= 1 && th1 > 0 ? <Arc x={O0[0]} y={O0[1]} r={240} a0={0} a1={DN.t1} p={th1} c={R.ok} w={7} label="θ₁" lr={272} ls={34} /> : null}
        <Trig x={T[0]} y={T[1]} o={Math.min(1, tg * 1.5)} s={0.6 + 0.4 * tg} />
      </Svg>
      {S.on('17.20s') && !S.on('s3') ? <Illus x={60} y={Eu[1] - 120} at="17.20s" /> : null}
      <In at="33.04s" x={Eu[0] - 230} y={Eu[1] - 60} from="fade" out="35.60s"><div style={{...txt(30, 700, R.body), fontStyle: 'italic'}}>elbow up</div></In>
      <In at="34.16s" x={Ed[0] + 30} y={Ed[1] + 10} from="fade"><div style={{...txt(30, 700, R.body), fontStyle: 'italic'}}>elbow down</div></In>
      <In at="15.84s" x={1000} y={280} w={820} from="left"><div style={{...txt(32, 600, C.text)}}>sides <span style={{fontFamily: MONO, color: R.body}}>l₁, l₂, r</span>: all known</div></In>
      {S.on('19.92s') ? <div style={{position: 'absolute', left: 1000, top: 370, ...txt(36, 700, R.read, true)}}>{COS.slice(0, Math.max(1, Math.round(COS.length * typ)))}</div> : null}
      <Cap at="17.20s" x={1000} y={440} w={820} left s={28} c={C.dim}>the law of cosines</Cap>
      <In at="28.00s" x={1000} y={540} w={820} from="left"><div style={{...txt(32, 600, C.text)}}>a triangle can flip over its base: <span style={{color: R.read}}>two answers</span></div></In>
      <In at="39.84s" x={1000} y={680} w={880} from="up">
        <div style={{...txt(34, 700, C.text, true)}}>θ₁ = <span style={{color: R.read}}>atan2(py, px)</span></div>
        <div style={{...txt(34, 700, C.red, true), marginLeft: 92}}>− atan2(l₂ sin θ₂, l₁ + l₂ cos θ₂)</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S4-5 Out of reach
const M18: Map = {ox: 520, oy: 610, u: 230};
const Q1 = 1, Q2 = 0.6;
export const F18: React.FC = () => {
  const S = useS();
  const m = M18;
  const in0 = S.ease('0.00s', 14);
  // the target slides outward along x and crosses the full reach on "triangle"
  const go = S.lin('3.60s', S.at('6.64s') - S.at('3.60s'));
  const go2 = S.ease('6.64s', 24);
  const r = lerp(lerp(1.15, 1.6, go), 1.85, go2);
  const out = r > 1.6;
  const outerC = S.ease('5.68s', 20);
  const fxOn = S.on('6.64s') && !S.on('7.60s');
  const tp = S.lin('6.64s', S.at('7.60s') - S.at('6.64s'));
  const sheetO = S.on('7.60s') ? 0 : in0;
  const gap = S.ease('11.04s', 12);
  const s2 = S.on('s2');
  const diffL = bump(S.lin('13.12s', 20));
  const hole = S.ease('14.24s', 18), close = S.sp('16.16s'), fold = S.ease('19.64s', 30);
  const sweep = S.lin('22.04s', S.at('24.72s') - S.at('22.04s'));
  const ring = S.ease('24.72s', 18);
  // arm pose
  let t1 = 0, t2 = 0;
  if (!s2) { const q = ik(Q1, Q2, Math.min(r, 1.6), 0, 1); t1 = q.t1; t2 = q.t2; if (S.on('9.52s')) { const k = S.ease('9.52s', 16); t1 = lerp(t1, 0, k); t2 = lerp(t2, 0, k); } }
  else if (!S.on('s3')) { t1 = 30 * fold; t2 = 180 * fold; }
  else {
    // stretched sweep of the outer circle, then folded sweep of the inner
    const ph = sweep;
    if (ph < 0.1) { t1 = 30; t2 = lerp(180, 0, ph / 0.1); }
    else if (ph < 0.5) { t1 = 30 + 360 * (ph - 0.1) / 0.4; t2 = 0; }
    else if (ph < 0.6) { t1 = 390; t2 = lerp(0, 180, (ph - 0.5) / 0.1); }
    else { t1 = 390 + 360 * Math.min(1, (ph - 0.6) / 0.4); t2 = 180; }
  }
  const outerTr = S.on('s3') ? clamp01((sweep - 0.1) / 0.4) : 0, innerTr = S.on('s3') ? clamp01((sweep - 0.6) / 0.4) : 0;
  const O0 = P(m, 0, 0);
  const T = P(m, r, 0);
  const {e: ew} = fk(Q1, Q2, t1, t2), E = P(m, ew[0], ew[1]);
  const {h: hw} = fk(Q1, Q2, t1, t2), Hh = P(m, hw[0], hw[1]);
  const qs = ik(Q1, Q2, Math.min(r, 1.6), 0, 1), Es = P(m, fk(Q1, Q2, qs.t1, qs.t2).e[0], fk(Q1, Q2, qs.t1, qs.t2).e[1]);
  const inT = P(m, 0.2 * Math.cos(30 * D2R), 0.2 * Math.sin(30 * D2R));
  const arcPath = (rad: number, p: number) => { const n = 72; const pts = Array.from({length: n + 1}, (_, i) => { const a = (30 + 360 * p * i / n) * D2R; return `${O0[0] + rad * m.u * Math.cos(a)},${O0[1] - rad * m.u * Math.sin(a)}`; }); return pts.join(' '); };
  const SB = {x0: -0.25, x1: 2.0, y0: -0.7, y1: 0.9};
  const sb = {x: P(m, SB.x0, 0)[0], y: P(m, 0, SB.y1)[1], w: (SB.x1 - SB.x0) * m.u, h: (SB.y1 - SB.y0) * m.u};
  const loc = (p: number[]) => `${p[0] - sb.x},${p[1] - sb.y}`;
  const sheet = (
    <svg width={sb.w} height={sb.h} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={sb.w} height={sb.h} rx={8} fill={rgba(R.body, 0.1)} stroke={rgba(R.body, 0.45)} strokeWidth={2} />
      <polygon points={`${loc(O0)} ${loc(Es)} ${loc(T)}`} fill={rgba(R.body, 0.35)} stroke={R.body} strokeWidth={3} />
    </svg>
  );
  return (
    <>
      <H color={C.red} at="0.20s">Out of reach</H>
      {sheetO > 0 && !s2 ? (
        <Fx x={sb.x} y={sb.y} w={sb.w} h={sb.h} effects={fxOn ? [tear({progress: 1.2 * tp, angle: 270, rotation: 18, jaggedness: 16})] : []} style={{opacity: sheetO * (fxOn ? 1 - clamp01((tp - 0.75) / 0.25) : 1)}}>
          {sheet}
        </Fx>
      ) : null}
      <Svg>
        <Grid m={m} x0={-1.9} x1={2.2} y0={-1.6} y1={1.6} o={in0 * 0.6} labels={false} step={0.5} />
        {ring > 0 ? <path d={`M${O0[0] + 1.6 * m.u},${O0[1]} A${1.6 * m.u},${1.6 * m.u} 0 1 0 ${O0[0] - 1.6 * m.u},${O0[1]} A${1.6 * m.u},${1.6 * m.u} 0 1 0 ${O0[0] + 1.6 * m.u},${O0[1]} M${O0[0] + 0.4 * m.u},${O0[1]} A${0.4 * m.u},${0.4 * m.u} 0 1 1 ${O0[0] - 0.4 * m.u},${O0[1]} A${0.4 * m.u},${0.4 * m.u} 0 1 1 ${O0[0] + 0.4 * m.u},${O0[1]}`} fill={rgba(R.geo, 0.22 * ring)} fillRule="evenodd" /> : null}
        {outerC > 0 ? <polyline points={Array.from({length: 73}, (_, i) => { const a = i * 5 * outerC * D2R; return `${O0[0] + 1.6 * m.u * Math.cos(a)},${O0[1] - 1.6 * m.u * Math.sin(a)}`; }).join(' ')} fill="none" stroke={rgba(C.text, 0.6)} strokeWidth={3} strokeDasharray="10 9" /> : null}
        {hole > 0 ? <polyline points={Array.from({length: 73}, (_, i) => { const a = i * 5 * hole * D2R; return `${O0[0] + 0.4 * m.u * Math.cos(a)},${O0[1] - 0.4 * m.u * Math.sin(a)}`; }).join(' ')} fill="none" stroke={rgba(C.text, 0.6)} strokeWidth={3} strokeDasharray="8 8" /> : null}
        {outerTr > 0 ? <polyline points={arcPath(1.6, outerTr)} fill="none" stroke={R.geo} strokeWidth={5} /> : null}
        {innerTr > 0 ? <polyline points={arcPath(0.4, innerTr)} fill="none" stroke={R.geo} strokeWidth={5} /> : null}
        {gap > 0 && !s2 ? <line x1={Hh[0]} y1={Hh[1]} x2={lerp(Hh[0], T[0], gap)} y2={T[1]} stroke={C.red} strokeWidth={8} opacity={0.85} /> : null}
        <Arm m={m} l1={Q1} l2={Q2} t1={t1} t2={t2} o={in0} w={16} ring={13} />
        {!s2 ? <Trig x={T[0]} y={T[1]} c={out ? C.red : R.ok} o={in0} /> : null}
        {s2 && close > 0 && !S.on('s3') ? <Trig x={inT[0]} y={inT[1]} c={C.red} s={0.6} o={Math.min(1, close * 1.5)} /> : null}
        {in0 > 0 && !S.on('s3') ? <>
          <L x={(O0[0] + E[0]) / 2 - 22} y={(O0[1] + E[1]) / 2 - 14} c={mix(R.body, '#ffffff', diffL)} s={30 + 6 * diffL} mono bg>1</L>
          <L x={(E[0] + Hh[0]) / 2 + 24} y={(E[1] + Hh[1]) / 2 - 14} c={mix(R.body, '#ffffff', diffL)} s={30 + 6 * diffL} mono bg>0.6</L>
        </> : null}
      </Svg>
      <Illus x={100} y={960} t="for example" />
      <In at="5.68s" x={P(m, 1.6, 0)[0] + 20} y={O0[1] - 1.25 * m.u} from="fade" out="s2"><div style={{...txt(28, 600, C.dim)}}>1 + 0.6 = 1.6</div></In>
      <In at="11.04s" x={1240} y={300} w={600} from="left"><div style={{...txt(32, 600, C.text), whiteSpace: 'normal'}}><span style={{color: C.red, fontWeight: 800}}>too far:</span> stretched straight, still short</div></In>
      <In at="16.16s" x={1240} y={400} w={600} from="left"><div style={{...txt(32, 600, C.text), whiteSpace: 'normal'}}><span style={{color: C.red, fontWeight: 800}}>too close:</span> the elbow can't fold in that far (1 − 0.6 = 0.4)</div></In>
      <In at="26.88s" x={1240} y={560} w={600} from="left"><div style={{...txt(36, 800, R.geo)}}>reachable workspace</div></In>
      <In at="30.40s" x={1240} y={630} w={640} from="up"><div style={{...txt(40, 700, C.text, true)}}>|l₁ − l₂| ≤ r ≤ l₁ + l₂</div></In>
    </>
  );
};

// ---------------------------------------------------------------- S4-6 Worked: inverse
const M19: Map = {ox: 300, oy: 870, u: 360};
export const F19: React.FC = () => {
  const S = useS();
  const m = M19;
  const map = S.ease('3.12s', 16), ref = S.lin('4.80s', 10);
  const lines = ['5.96s', '9.84s', '14.48s', '16.60s', '26.68s'].map(k => S.lin(k, 10));
  const base = S.ease('19.12s', 16), an1 = S.ease('19.12s', 16, 8), an2 = S.ease('24.08s', 16);
  const a1l1 = S.ease('30.64s', 16), a1l2 = S.ease('31.92s', 16), cap1 = S.lin('31.92s', 10, 12);
  const tiles = bump(S.lin('35.12s', 40));
  const a2l1 = S.ease('37.84s', 16), a2l2 = S.ease('39.12s', 16), cap2 = S.lin('39.12s', 10, 12);
  const sq = S.ease('41.12s', 16), pulse = bump(S.lin('43.36s', 16));
  const O0 = P(m, 0, 0), T = P(m, 1, 1), A = P(m, 1, 0), B = P(m, 0, 1);
  const seg = (a: number[], b: number[], p: number, w: number, c: string = R.body) => p > 0 ? <line x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], p)} y2={lerp(a[1], b[1], p)} stroke={c} strokeWidth={w} strokeLinecap="round" /> : null;
  const sheet = ['r² = 1² + 1² = 2', 'cos θ₂ = (2 − 1 − 1) / 2', '       = 0', 'θ₂ = ±90°', 'θ₁ = 45° ∓ 45° = 0° or 90°'];
  return (
    <>
      <H color={R.ok} at="0.20s">Worked: inverse</H>
      <Svg>
        <Grid m={m} x0={-0.3} x1={1.5} y0={-0.25} y1={1.45} o={map} step={0.25} />
        {sq > 0 ? <rect x={B[0]} y={B[1]} width={m.u} height={m.u} fill={rgba(R.ok, 0.1 * sq)} stroke={rgba(R.ok, 0.6 * sq)} strokeWidth={3} /> : null}
        {base > 0 ? <line x1={O0[0]} y1={O0[1]} x2={lerp(O0[0], T[0], base)} y2={lerp(O0[1], T[1], base)} stroke={R.ok} strokeWidth={4} strokeDasharray="12 9" /> : null}
        {an1 > 0 ? <Arc x={O0[0]} y={O0[1]} r={120} a0={0} a1={45} p={an1} label="45°" lr={160} ls={28} /> : null}
        {an2 > 0 ? <>
          <polyline points={`${O0.join(',')} ${A.join(',')} ${T.join(',')}`} fill="none" stroke={rgba(R.body, 0.5)} strokeWidth={3} strokeDasharray="8 8" opacity={an2 * (1 - a1l1)} />
          <polyline points={`${O0.join(',')} ${B.join(',')} ${T.join(',')}`} fill="none" stroke={rgba(R.body, 0.5)} strokeWidth={3} strokeDasharray="8 8" opacity={an2 * (1 - a2l1)} />
          <Arc x={O0[0]} y={O0[1]} r={200} a0={45} a1={90} p={an2} c={R.hi} label="45°" lr={240} ls={28} />
          <Arc x={O0[0]} y={O0[1]} r={200} a0={45} a1={0} p={an2} c={R.hi} />
        </> : null}
        {seg(O0, A, a1l1, 16)}{seg(A, T, a1l2, 14)}
        {seg(O0, B, a2l1, 16, '#d2c4ff')}{seg(B, T, a2l2, 14, '#d2c4ff')}
        {[O0, a1l1 >= 1 ? A : null, a2l1 >= 1 ? B : null].map((q, i) => q ? <circle key={i} cx={q[0]} cy={q[1]} r={15} fill={C.bg} stroke={R.body} strokeWidth={5} /> : null)}
        <Trig x={T[0]} y={T[1]} o={map} s={1 + 0.4 * pulse} />
        {ref > 0 ? <L x={T[0] + 30} y={T[1] - 26} c={R.ok} s={36} a="start" mono o={ref} bg>(1, 1)</L> : null}
      </Svg>
      {cap1 > 0 ? <div style={{position: 'absolute', left: A[0] + 26, top: A[1] - 60, opacity: cap1, ...txt(34, 700, R.body, true)}}>(0°, 90°)</div> : null}
      {tiles > 0 ? <div style={{position: 'absolute', left: A[0] + 26, top: A[1] + 50, opacity: tiles, ...txt(30, 700, C.text, true)}}><span style={{color: R.geo, border: `2px solid ${R.geo}`, padding: '0 8px', borderRadius: 6}}>(1, 0)</span> + <span style={{color: C.blue, border: `2px solid ${C.blue}`, padding: '0 8px', borderRadius: 6}}>(0, 1)</span></div> : null}
      {cap2 > 0 ? <div style={{position: 'absolute', left: B[0] + 24, top: B[1] - 84, opacity: cap2, ...txt(34, 700, '#d2c4ff', true)}}>(90°, −90°)</div> : null}
      <In at="5.76s" x={1000} y={260} w={820} h={480} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', background: rgba(R.paper, 0.07), border: `2px solid ${rgba(R.paper, 0.3)}`, borderRadius: 12, padding: '24px 32px', backgroundImage: `repeating-linear-gradient(180deg, transparent 0 71px, ${rgba(R.geo, 0.2)} 71px 73px)`, backgroundPosition: '0 22px'}}>
          {sheet.map((t, i) => <div key={i} style={{...txt(38, 700, i === 4 ? R.ok : C.text, true), height: 72, display: 'flex', alignItems: 'center', opacity: lines[i], whiteSpace: 'pre'}}>{t}</div>)}
        </div>
      </In>
      {S.on('5.76s') ? <Illus x={1000} y={756} at="5.76s" /> : null}
      <In at="41.12s" x={1000} y={830} w={820} from="up"><div style={{...txt(36, 700, C.text)}}>two arms, <span style={{color: R.ok}}>one hand position</span></div></In>
    </>
  );
};

// ---------------------------------------------------------------- S4-7 Bigger arms
const sixArm = (seed: string, bx: number, by: number, tx: number, ty: number, L0: number) => {
  const pts: number[][] = [[bx, by]];
  let a = -90 + (rnd(seed + 'a') - 0.5) * 60;
  for (let i = 0; i < 4; i++) {
    a += (rnd(seed + i) - 0.5) * 140;
    const p = pts[pts.length - 1];
    pts.push([p[0] + L0 * Math.cos(a * D2R), p[1] + L0 * Math.sin(a * D2R)]);
  }
  // the last two links close on the shared hand point (a 2-link solve, either elbow)
  const p = pts[pts.length - 1];
  const dx = tx - p[0], dy = ty - p[1], d = Math.hypot(dx, dy);
  const l = Math.max(L0, d / 2 + 2);
  const hgt = Math.sqrt(Math.max(0, l * l - (d / 2) ** 2)) * (rnd(seed + 's') > 0.5 ? 1 : -1);
  pts.push([p[0] + dx / 2 - (dy / d) * hgt, p[1] + dy / 2 + (dx / d) * hgt]);
  pts.push([tx, ty]);
  return pts;
};

export const F20: React.FC = () => {
  const S = useS();
  const arm = S.ease('0.72s', 16) * (1 - S.lin('4.48s', 10));
  const tri = S.ease('2.88s', 8) * (1 - S.lin('2.88s', 30, 10));
  const cards = S.ease('4.48s', 16);
  const shrink = S.ease('32.92s', 24);
  const six = S.ease('37.68s', 24);
  const ex = [960, 880, 900, 840, 960, 1060, 1180];
  const ey = [880, 760, 640, 520, 430, 360, 400];
  // left card: peeling
  const l1 = S.ease('s1', 12), inv1 = S.ease('9.76s', 14), meet = S.ease('11.44s', 16), ring = S.ease('15.84s', 12), solve = S.lin('17.20s', 10);
  const rep = S.ease('18.76s', 16), casc = ['21.04s', '21.20s', '21.36s', '21.52s'].map(k => S.lin(k, 6));
  // right card: the search
  const fld = S.ease('22.16s', 14);
  const fxOn = S.on('23.04s') && !S.on('31.12s', 12);
  const fadeG = 1 - S.lin('31.12s', 12);
  const guess = S.ease('24.64s', 10), miss = S.ease('27.12s', 10);
  const nsteps = 5;
  const stepT = S.on('28.00s') ? Math.min(nsteps, (S.f - S.at('28.00s')) / ((S.at('31.12s') - S.at('28.00s')) / nsteps)) : 0;
  const BX = 1090, BY = 720, U = 280;
  const TGT = [1.85, 0.18];
  const P0 = [0.25, 1.35];
  const hand = (k: number) => { const f = 1 - Math.pow(0.42, k); return [lerp(P0[0], TGT[0], f) + 0.08 * Math.sin(k * 1.7) * (1 - f), lerp(P0[1], TGT[1], f)]; };
  const k = Math.floor(stepT) + Math.min(1, (stepT % 1) * 2.5) * (stepT < nsteps ? 1 : 0);
  const hp = hand(Math.min(nsteps, k));
  const q = ik(1.05, 1.05, hp[0], hp[1], 1);
  const sc = (p: number[]) => [BX + U * p[0], BY - U * p[1]];
  const fw = {x: 1000, y: 330, w: 800, h: 520};
  const tok = (t: string, c: string, o = 1, extra: React.CSSProperties = {}) => <span style={{color: c, opacity: o, ...extra}}>{t}</span>;
  return (
    <>
      <H color={R.ok} at="0.20s">Bigger arms</H>
      {arm > 0 ? <Svg><g opacity={arm}>
        {ex.slice(0, -1).map((x, i) => <line key={i} x1={x} y1={ey[i]} x2={ex[i + 1]} y2={ey[i + 1]} stroke={R.body} strokeWidth={14 - i} strokeLinecap="round" />)}
        {ex.map((x, i) => <circle key={'j' + i} cx={x} cy={ey[i]} r={13 - i} fill={C.bg} stroke={R.body} strokeWidth={4} />)}
        {tri > 0 ? <polygon points={`${ex[0]},${ey[0]} ${ex[3]},${ey[3]} ${ex[6]},${ey[6]}`} fill="none" stroke={R.ok} strokeWidth={3} strokeDasharray="10 8" opacity={tri} transform={`rotate(${20 * (1 - tri)} 960 600)`} /> : null}
      </g></Svg> : null}
      {arm > 0 ? <Illus x={1100} y={880} t="sketch" /> : null}
      <div style={{position: 'absolute', inset: 0, opacity: cards * (1 - shrink), transform: `scale(${1 - 0.5 * shrink})`, transformOrigin: '960px 560px'}}>
        <div style={{position: 'absolute', left: 100, top: 250, width: 860, height: 700, borderRadius: 20, border: `2px solid ${rgba(R.geo, 0.5)}`, background: rgba(C.panel, 0.6)}}>
          <div style={{position: 'absolute', left: 28, top: 18, ...txt(28, 700, R.geo)}}>1. peel the matrices off</div>
          <div style={{position: 'absolute', left: 28, top: 100, opacity: l1, ...txt(32, 700, C.text, true)}}>
            {tok('T₁⁻¹ ', R.hi, inv1 * (1 - meet), {display: 'inline-block', width: inv1 * 100, overflow: 'hidden', verticalAlign: 'bottom'})}{tok('T₁ ', C.text, 1 - meet * 0.85)}T₂ T₃ T₄ T₅ T₆ = {tok('T₁⁻¹ ', R.hi, inv1, {display: 'inline-block', width: inv1 * 100, overflow: 'hidden', verticalAlign: 'bottom', borderRadius: 30, outline: ring > 0 ? `3px solid ${rgba(solve > 0 ? R.ok : R.read, ring)}` : undefined, color: solve > 0 ? R.ok : R.hi})}target
          </div>
          <div style={{position: 'absolute', left: 520, top: 160, opacity: ring, ...txt(26, 600, solve > 0 ? R.ok : R.read)}}>{solve > 0 ? <>solve for <span style={{fontFamily: MONO}}>θ₁</span> ✓</> : <>only <span style={{fontFamily: MONO}}>θ₁</span> unknown here</>}</div>
          <div style={{position: 'absolute', left: 28, top: 260, opacity: rep, ...txt(32, 700, C.text, true)}}>
            {tok('T₂⁻¹ T₂ ', R.hi, 1 - S.lin('19.60s', 14) * 0.85)}T₃ T₄ T₅ T₆ = {tok('T₂⁻¹ ', R.hi)}T₁⁻¹ target
          </div>
          <div style={{position: 'absolute', left: 520, top: 320, opacity: rep, ...txt(26, 600, R.ok)}}><>solve for <span style={{fontFamily: MONO}}>θ₂</span> ✓</></div>
          <div style={{position: 'absolute', left: 28, top: 420, display: 'flex', gap: 16, opacity: rep}}>
            {['θ₁', 'θ₂', 'θ₃', 'θ₄', 'θ₅', 'θ₆'].map((t, i) => {
              const done = i === 0 ? solve : i === 1 ? rep : casc[i - 2];
              return <div key={t} style={{width: 100, height: 76, borderRadius: 12, border: `3px solid ${mix('#5a606c', R.ok, done)}`, background: rgba(R.ok, 0.15 * done), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, mix(C.dim, R.ok, done), true)}}>{t}</div>;
            })}
          </div>
          <div style={{position: 'absolute', left: 28, top: 530, opacity: casc[3], ...txt(28, 600, C.dim), fontStyle: 'italic'}}>and so on down the chain</div>
        </div>
        <div style={{position: 'absolute', left: 980, top: 250, width: 840, height: 700, borderRadius: 20, border: `2px solid ${rgba(R.read, 0.5)}`, background: rgba(C.panel, 0.6)}}>
          <div style={{position: 'absolute', left: 28, top: 18, ...txt(28, 700, R.read)}}>2. search numerically</div>
        </div>
        {fld > 0 && fadeG > 0 && fxOn ? (
          <Fx x={fw.x} y={fw.y} w={fw.w} h={fw.h} effects={fxOn ? [linearGradient({start: [0.02, 0.04], end: [(sc(TGT)[0] - fw.x) / fw.w, (sc(TGT)[1] - fw.y) / fw.h], startColor: mix('#1a1d24', '#b27a2a', fld * fadeG), endColor: mix('#1a1d24', '#14402c', fld * fadeG)})] : []}>
            <div style={{position: 'absolute', inset: 0, background: '#1a1d24'}} />
          </Fx>
        ) : null}
        {fld > 0 ? <Svg>
          <circle cx={sc(TGT)[0]} cy={sc(TGT)[1]} r={46} fill="none" stroke={R.ok} strokeWidth={3} strokeDasharray="6 6" opacity={S.lin('31.12s', 10)} />
          <Trig x={sc(TGT)[0]} y={sc(TGT)[1]} s={0.7} />
          {guess > 0 ? <>
            {Array.from({length: Math.min(nsteps, Math.floor(stepT)) + 1}, (_, i) => <circle key={i} cx={sc(hand(i))[0]} cy={sc(hand(i))[1]} r={7} fill={R.read} opacity={0.6} />)}
            {miss > 0 ? <line x1={sc(hp)[0]} y1={sc(hp)[1]} x2={sc(TGT)[0]} y2={sc(TGT)[1]} stroke={C.red} strokeWidth={5} opacity={miss} /> : null}
            <Arm m={{ox: BX, oy: BY, u: U}} l1={1.05} l2={1.05} t1={q.t1} t2={q.t2} o={guess} w={12} ring={11} />
          </> : null}
        </Svg> : null}
        {fld > 0 ? <Illus x={fw.x + 10} y={fw.y + fw.h + 50} at="22.16s" /> : null}
        <In at="24.64s" x={1300} y={272} w={500} from="fade"><div style={{...txt(26, 600, C.dim), textAlign: 'right'}}>guess, measure the miss, nudge, repeat</div></In>
      </div>
      {six > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: six}}>
          <Svg>
            {Array.from({length: 16}, (_, i) => {
              const cx = 520 + (i % 4) * 230, cy = 250 + Math.floor(i / 4) * 185;
              const pts = sixArm('s' + i, cx + 40, cy + 160, cx + 150, cy + 40, 28);
              return <g key={i} opacity={clamp01(six * 3 - i * 0.12)}>
                <rect x={cx} y={cy} width={210} height={170} rx={10} fill={rgba(C.panel, 0.5)} stroke={rgba(C.dim, 0.3)} strokeWidth={1.5} />
                <clipPath id={'cl' + i}><rect x={cx + 3} y={cy + 3} width={204} height={164} rx={8} /></clipPath>
                <polyline clipPath={`url(#cl${i})`} points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={R.body} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
                <circle cx={cx + 150} cy={cy + 40} r={7} fill={R.ok} />
              </g>;
            })}
          </Svg>
          <div style={{position: 'absolute', left: 1460, top: 500, ...txt(56, 800, R.ok)}}>up to 16</div>
          <div style={{position: 'absolute', left: 1460, top: 580, width: 380, ...txt(28, 600, C.dim), whiteSpace: 'normal'}}>ways to put the hand in the same place</div>
          <Illus x={520} y={995} t="sketch" />
        </div>
      ) : null}
      <Cap at="32.92s" y={960} s={32} c={C.text} out="37.68s">either way: more joints, more answers</Cap>
    </>
  );
};
