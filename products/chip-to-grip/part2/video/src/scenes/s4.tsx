// Scenes for section 4: Actuators: the muscles (S4-1 … S4-6)
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, MONO, rgba, useS, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {AMB, BLU, LIL, RED, GRN, BODY, DIM, TXT, INK, OIL, SLATE, lerp, clamp01, mix, fin, fez, fout, Lbl, Icon, P, along, poly, Brk, Tx, Figure, arm, capsule, circ, Loop, Spring, txt} from '../motifs';

const rad = (a: number) => (a * Math.PI) / 180;
const pol = (p: P, a: number, l: number): P => [p[0] + Math.cos(rad(a)) * l, p[1] + Math.sin(rad(a)) * l];
/** A spur gear (SVG) centred at x, y. */
const Gear: React.FC<{x: number; y: number; r: number; n: number; ang: number; c?: string; o?: number}> = ({x, y, r, n, ang, c = LIL, o = 1}) => {
  const pts: string[] = [];
  for (let i = 0; i < n * 4; i++) {
    const a = (i / (n * 4)) * 2 * Math.PI, rr = i % 4 < 2 ? r + 10 : r - 4;
    pts.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`);
  }
  return (
    <g transform={`translate(${x},${y}) rotate(${ang})`} opacity={o}>
      <polygon points={pts.join(' ')} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
      <circle r={r * 0.25} fill={INK} stroke={c} strokeWidth={3} /><line x1={0} y1={0} x2={r * 0.7} y2={0} stroke={c} strokeWidth={3} />
    </g>
  );
};

// ---------------------------------------------------------------- S4-1
export const F13: React.FC = () => {
  const S = useS();
  const SH: P = [330, 350];
  const rot = S.on('10.96s') ? Math.sin(Math.PI * clamp01(S.lin('10.96s', 50))) : 0;
  const curl = fez(S, '15.20s', 24);
  const a2 = -38 * rot - 62 * curl;
  const A = arm(SH, 92, a2, {k: curl, side: 1, sc: 1.15});
  const A0 = arm(SH, 92, 0, {k: 0, side: 1, sc: 1.15});
  const armO = fin(S, '0.56s', 12);
  // the box and its energy
  const pills = [{k: 'bolt', t: 'electrical', at: '4.00s'}, {k: 'puff', t: 'compressed air', at: '4.88s'}, {k: 'drop', t: 'oil', at: '5.84s'}];
  const tendon = fez(S, '24.08s', 20);
  const mot: P = tendon > 0 ? [lerp(A.el[0], SH[0] + 6, tendon), lerp(A.el[1], SH[1] + 120, tendon)] : A.el;
  const attach = pol(A.el, a2, 90);
  const gearA = S.on('27.84s') ? (S.f - S.at('27.84s')) * 9 : 0;
  const list = [{t: 'gears', at: '24.08s'}, {t: 'chains', at: '24.96s'}, {t: 'belts', at: '25.48s'}, {t: 'cables', at: '26.04s'}, {t: 'screws', at: '26.64s'}];
  return (
    <>
      <H color={LIL} at={0}>Actuators: the muscles</H>
      <Svg>
        <g opacity={armO}>
          <Figure d={A.d} c={BODY} sw={2.5} />
          <path d={A.bic} fill={rgba(LIL, 0.4)} stroke={LIL} strokeWidth={3} />
          {/* rotary: a curved arrow about the elbow */}
          {S.on('10.96s') ? <path d={`M${A.el[0] + 300},${A.el[1] + 20} A300,300 0 0 0 ${A.el[0] + 300 * Math.cos(rad(-40))},${A.el[1] + 300 * Math.sin(rad(-40))}`} fill="none" stroke={LIL} strokeWidth={5} opacity={fin(S, '10.96s') * (1 - curl)} /> : null}
          {/* stroke: how far the biceps shortened */}
          {S.on('17.92s') ? (
            <g opacity={fin(S, '17.92s')}>
              <line x1={A0.b1[0] + 70} y1={A0.b1[1]} x2={A0.b1[0] + 90} y2={A0.b1[1]} stroke={TXT} strokeWidth={3} />
              <line x1={A.b1[0] + 70} y1={A.b1[1]} x2={A.b1[0] + 90} y2={A.b1[1]} stroke={TXT} strokeWidth={3} />
              <line x1={A.b1[0] + 80} y1={A.b1[1]} x2={A0.b1[0] + 80} y2={A0.b1[1]} stroke={TXT} strokeWidth={3} />
            </g>
          ) : null}
          {/* motor on the joint, then up the arm with a tendon-like cord */}
          {S.on('22.32s') ? <g opacity={fin(S, '22.32s')}>
            {tendon > 0 ? <path d={`M${mot[0] + 30},${mot[1]} Q${A.el[0] + 60},${A.el[1] - 20} ${attach[0]},${attach[1]}`} fill="none" stroke={S.on('26.04s') ? AMB : BODY} strokeWidth={5} strokeDasharray={`${600 * tendon} 900`} /> : null}
            <Icon k="motor" x={mot[0]} y={mot[1]} s={86} c={LIL} w={4} />
          </g> : null}
          {S.on('27.84s') ? <g opacity={fin(S, '27.84s')}><Gear x={300} y={890} r={40} n={8} ang={gearA * 2} /><Gear x={418} y={890} r={80} n={16} ang={-gearA + 11} /></g> : null}
        </g>
        {/* the actuator box and its energy */}
        <g opacity={fin(S, '2.00s')}>
          <rect x={1440} y={300} width={250} height={130} rx={20} fill={rgba(LIL, 0.16)} stroke={LIL} strokeWidth={4} />
          <text x={1565} y={378} fill={LIL} fontFamily={FONT} fontWeight={800} fontSize={38} textAnchor="middle">actuator</text>
        </g>
        {pills.map((p, i) => S.on(p.at) ? (
          <g key={i} opacity={fin(S, p.at)} transform={`translate(${lerp(-60, 0, S.ease(p.at, 14))},0)`}>
            <rect x={1080} y={262 + i * 72} width={290} height={58} rx={29} fill={rgba(BLU, 0.12)} stroke={rgba(BLU, 0.7)} strokeWidth={2.5} />
            <Icon k={p.k} x={1112} y={291 + i * 72} s={40} c={BLU} />
            <text x={1142} y={301 + i * 72} fill={TXT} fontFamily={FONT} fontWeight={600} fontSize={28}>{p.t}</text>
            <line x1={1376} y1={291 + i * 72} x2={1434} y2={365} stroke={DIM} strokeWidth={2.5} />
          </g>
        ) : null)}
        {S.on('7.68s') ? <Arrow x1={1700} y1={340} x2={1840} y2={340} at="7.68s" color={LIL} w={6} /> : null}
        {S.on('7.68s') ? <Tx x={1770} y={318} s={26} c={LIL} a="middle" w={700} o={fin(S, '7.68s')}>force</Tx> : null}
        {S.on('9.92s') ? <g opacity={fin(S, '9.92s')}><path d="M1716,420 A50,50 0 1 0 1800,400" fill="none" stroke={LIL} strokeWidth={6} /><path d="M1800,400 l-6,-24 l-16,18 z" fill={LIL} /><Tx x={1770} y={500} s={26} c={LIL} a="middle" w={700}>torque</Tx></g> : null}
      </Svg>
      <Lbl x={760} y={480} at="10.96s" s={32} w={700} c={LIL}>rotary: <span style={{color: TXT, fontWeight: 500}}>torque, speed</span></Lbl>
      <Lbl x={760} y={540} at="15.20s" s={32} w={700} c={LIL}>linear: <span style={{color: TXT, fontWeight: 500}}>{S.on('17.92s') ? 'stroke' : ''}{S.on('20.32s') ? ', force' : ''}{S.on('20.80s') ? ', speed' : ''}</span></Lbl>
      <Lbl x={A0.b1[0] + 100} y={A0.b1[1] - 40} at="17.92s" s={28} w={700} c={TXT}>stroke</Lbl>
      <Lbl x={mot[0] + 60} y={mot[1] - 20} at="22.32s" out="24.08s" s={28} w={700} c={LIL}>direct</Lbl>
      <div style={{position: 'absolute', left: 1080, top: 640, display: 'flex', gap: 14}}>
        {list.map((l, i) => S.on(l.at) ? <div key={i} style={{opacity: fin(S, l.at), padding: '8px 20px', borderRadius: 999, border: `2.5px solid ${l.t === 'cables' && S.on('26.04s') ? AMB : rgba(BODY, 0.5)}`, background: l.t === 'cables' && S.on('26.04s') ? rgba(AMB, 0.18) : 'transparent', ...txt(28, 700, l.t === 'cables' && S.on('26.04s') ? AMB : TXT)}}>{l.t}</div> : null)}
      </div>
      <Lbl x={1080} y={600} at="24.08s" s={26} w={600} c={DIM}>or through a transmission:</Lbl>
      <Lbl x={540} y={870} at="27.84s" s={34} w={700} c={TXT} mono>speed ⇒ force</Lbl>
      <Illus x={100} y={970} at="0.56s" />
    </>
  );
};

// ---------------------------------------------------------------- S4-2
export const F14: React.FC = () => {
  const S = useS();
  const CX = 620, CY = 600, D: P = [110, -80];
  const mags = fin(S, '1.20s', 12);
  const wireO = fin(S, '3.08s', 10) * fout(S, '9.84s', 14);
  const cur = S.on('3.84s');
  const bow = fez(S, '6.20s', 14) * (1 - fez(S, '9.84s', 14));
  const loopO = fez(S, '9.84s', 20);
  // current direction: +1 into the screen on the left side until 17.68 s, then reversed
  const rev = S.on('17.68s') ? -1 : 1;
  const flip = fez(S, '18.72s', 10);
  // the loop's angle: half a turn at 16.08 s, then the other way at 20.84 s
  const turn1 = fez(S, '16.08s', 30), turn2 = fez(S, '20.84s', 30);
  const spin = S.on('25.28s') ? (S.f - S.at('25.28s')) * 6 : 0;
  const th = 180 - 180 * turn1 + 180 * turn2 + (S.on('25.28s') ? -spin : 0);
  const R = 140;
  const sides = [0, 1].map(k => { const a = th + k * 180; const n: P = [CX + R * Math.cos(rad(a)), CY + R * Math.sin(rad(a))]; return {n, f: [n[0] + D[0], n[1] + D[1]] as P}; });
  const loopPts: P[] = [sides[0].n, sides[0].f, sides[1].f, sides[1].n];
  const t = (S.f / 30) * 0.6;
  const dots = (pts: P[], dir: number, n = 8) => pts.length < 2 ? null : Array.from({length: n}, (_, j) => { const [x, y] = along(pts, (((dir > 0 ? t : -t) + j / n) % 1 + 1) % 1); return <circle key={j} cx={x} cy={y} r={7} fill={BLU} />; });
  const wN: P = [CX - 30, CY + 60], wF: P = [CX - 30 + D[0] * 1.6, CY + 60 + D[1] * 1.6];
  const wM: P = [(wN[0] + wF[0]) / 2, (wN[1] + wF[1]) / 2 + 34 * bow];
  const handO = fin(S, '6.80s', 12) * fout(S, '9.84s', 12);
  const caseO = fin(S, '22.40s', 14);
  // AC
  const AX = 1480, AY = 600;
  const acO = fin(S, '26.64s', 14);
  const fi = S.on('29.28s') ? (S.f - S.at('29.28s')) * 4 : 0; // field angle, 120°/s
  const rho = S.on('32.72s') ? fi - 30 * S.ease('32.72s', 20) - 35 * (1 - S.ease('32.72s', 20)) - (S.f - S.at('32.72s')) * 0.15 : 0;
  const rotorOn = S.on('32.72s');
  const bars = fin(S, '30.52s', 14);
  const forceArrow = (s: {n: P; f: P}, up: boolean, o: number) => {
    const m: P = [(s.n[0] + s.f[0]) / 2, (s.n[1] + s.f[1]) / 2];
    const dir = up ? -1 : 1;
    return <g opacity={o}><line x1={m[0]} y1={m[1]} x2={m[0]} y2={m[1] + dir * 90} stroke={LIL} strokeWidth={6} /><path d={`M${m[0]},${m[1] + dir * 110} l-14,${-dir * 24} h28 z`} fill={LIL} /></g>;
  };
  // which side is pushed up: with the field left→right, current into the screen is pushed down
  const sideUp = (k: number) => ((k === 0 ? 1 : -1) * rev * (flip > 0.5 || rev > 0 ? 1 : -1)) < 0;
  return (
    <>
      <H color={LIL} at={0}>The electric motor</H>
      <Svg>
        {caseO > 0 ? <rect x={190} y={300} width={900} height={560} rx={60} fill="none" stroke={LIL} strokeWidth={4} opacity={caseO} /> : null}
        {caseO > 0 ? <Tx x={640} y={900} s={36} w={800} c={LIL} a="middle" o={caseO}>DC motor</Tx> : null}
        <g opacity={mags}>
          <rect x={230} y={400} width={120} height={360} rx={10} fill="#3a2f33" stroke={BODY} strokeWidth={3} />
          <rect x={930} y={400} width={120} height={360} rx={10} fill="#2d3340" stroke={BODY} strokeWidth={3} />
          <Tx x={290} y={600} s={64} w={800} c={BODY} a="middle">N</Tx>
          <Tx x={990} y={600} s={64} w={800} c={BODY} a="middle">S</Tx>
          {[450, 520, 590, 660, 730].map(y => <g key={y}><line x1={360} y1={y} x2={920} y2={y} stroke={SLATE} strokeWidth={2.5} strokeDasharray="10 10" opacity={0.6} /><path d={`M${910},${y} l-14,-7 v14 z`} fill={SLATE} opacity={0.6} /></g>)}
          <Tx x={640} y={800} s={26} w={600} c={DIM} a="middle">field →</Tx>
        </g>
        {/* one wire, into the screen */}
        {wireO > 0 ? (
          <g opacity={wireO}>
            <path d={`M${wN[0]},${wN[1]} Q${wM[0]},${wM[1] + 34 * bow} ${wF[0]},${wF[1]}`} fill="none" stroke={BLU} strokeWidth={9} strokeLinecap="round" />
            {cur ? dots([wN, wM, wF], 1, 6) : null}
            {bow > 0.05 ? <g opacity={bow}><line x1={wM[0] + 40} y1={wM[1]} x2={wM[0] + 40} y2={wM[1] + 110} stroke={LIL} strokeWidth={7} /><path d={`M${wM[0] + 40},${wM[1] + 134} l-15,-26 h30 z`} fill={LIL} /><Tx x={wM[0] + 64} y={wM[1] + 100} s={28} w={700} c={LIL}>push</Tx></g> : null}
            {cur ? <Tx x={wF[0] - 20} y={wF[1] - 34} s={26} w={600} c={BLU} a="end">current, into the screen</Tx> : null}
          </g>
        ) : null}
        {/* the left hand: three fingers at right angles */}
        {handO > 0 ? (
          <g opacity={handO} transform="translate(1400,560)">
            <Figure d={[circ(0, 0, 70), capsule(40, 0, 22, 230, 0, 16), capsule(20, -30, 20, 120, -150, 14), capsule(-10, 40, 22, -10, 220, 16)]} c={BODY} sw={2.5} />
            <line x1={70} y1={0} x2={222} y2={0} stroke={SLATE} strokeWidth={6} strokeLinecap="round" />
            <line x1={36} y1={-50} x2={114} y2={-142} stroke={BLU} strokeWidth={6} strokeLinecap="round" />
            <line x1={-10} y1={70} x2={-10} y2={212} stroke={LIL} strokeWidth={6} strokeLinecap="round" />
            <Tx x={250} y={10} s={28} w={700} c={SLATE}>field</Tx>
            <Tx x={140} y={-160} s={28} w={700} c={BLU}>current</Tx>
            <Tx x={20} y={226} s={28} w={700} c={LIL}>push</Tx>
            <Tx x={-90} y={-110} s={26} w={600} c={DIM} a="end">left hand</Tx>
          </g>
        ) : null}
        {/* the loop on a shaft */}
        {loopO > 0 ? (
          <g opacity={loopO}>
            <line x1={CX - D[0] * 0.9} y1={CY - D[1] * 0.9} x2={CX + D[0] * 1.6} y2={CY + D[1] * 1.6} stroke={BODY} strokeWidth={10} strokeLinecap="round" />
            <path d={poly(loopPts)} fill="none" stroke={BLU} strokeWidth={8} strokeLinejoin="round" />
            {dots(loopPts, rev, 10)}
            {S.on('13.44s') ? forceArrow(sides[sideUp(0) ? 0 : 1], true, fin(S, '13.44s') * (S.on('18.72s') && !S.on('18.72s', 10) ? 0 : 1)) : null}
            {S.on('15.24s') ? forceArrow(sides[sideUp(0) ? 1 : 0], false, fin(S, '15.24s') * (S.on('18.72s') && !S.on('18.72s', 10) ? 0 : 1)) : null}
            {S.on('25.28s') ? (
              <g transform={`translate(${CX - D[0] * 1.1},${CY - D[1] * 1.1}) rotate(${-spin * 1.5})`} opacity={fin(S, '25.28s')}>
                <circle r={70} fill={INK} stroke={BODY} strokeWidth={6} /><circle r={18} fill={BODY} />
                {[0, 60, 120].map(a => <line key={a} x1={-62 * Math.cos(rad(a))} y1={-62 * Math.sin(rad(a))} x2={62 * Math.cos(rad(a))} y2={62 * Math.sin(rad(a))} stroke={BODY} strokeWidth={4} />)}
              </g>
            ) : null}
          </g>
        ) : null}
        {/* AC induction motor */}
        {acO > 0 ? (
          <g opacity={acO}>
            {Array.from({length: 6}, (_, k) => {
              const a = k * 60;
              const d = Math.abs(((((fi - a) % 360) + 540) % 360) - 180);
              const lit = S.on('29.28s') ? clamp01(1 - d / 50) : 0;
              const [x, y] = pol([AX, AY], a, 210);
              return <g key={k} transform={`translate(${x},${y}) rotate(${a + 90})`}><rect x={-48} y={-26} width={96} height={52} rx={10} fill={rgba(LIL, 0.15 + 0.6 * lit)} stroke={LIL} strokeWidth={3} />{[-30, -10, 10, 30].map(q => <line key={q} x1={q} y1={-22} x2={q} y2={22} stroke={LIL} strokeWidth={2} opacity={0.6} />)}</g>;
            })}
            <g transform={`translate(${AX},${AY}) rotate(${rho})`}>
              <circle r={128} fill="#262b35" stroke={BODY} strokeWidth={4} />
              {Array.from({length: 12}, (_, k) => <rect key={k} x={-8} y={-118} width={16} height={36} rx={3} fill={mix('#4a5060', OIL, bars * 0.7)} transform={`rotate(${k * 30})`} />)}
              {rotorOn ? <line x1={0} y1={0} x2={100} y2={0} stroke={BODY} strokeWidth={6} strokeLinecap="round" /> : null}
              <circle r={14} fill={BODY} />
            </g>
            {S.on('29.28s') ? <g transform={`translate(${AX},${AY}) rotate(${fi})`} opacity={fin(S, '29.28s')}><line x1={0} y1={0} x2={150} y2={0} stroke={BLU} strokeWidth={7} strokeLinecap="round" /><path d="M170,0 l-26,-14 v28 z" fill={BLU} /></g> : null}
            {S.on('29.28s') ? <Tx x={AX} y={AY - 280} s={28} w={700} c={BLU} a="middle" o={fin(S, '29.28s')}>rotating field</Tx> : null}
          </g>
        ) : null}
        {S.on('34.64s') ? <Tx x={AX} y={AY + 330} s={36} w={800} c={LIL} a="middle" o={fin(S, '34.64s')}>induction motor</Tx> : null}
        {S.on('37.24s') ? <Icon k="factory" x={AX + 270} y={AY + 280} s={70} c={BODY} o={fin(S, '37.24s')} /> : null}
      </Svg>
      <Lbl x={1210} y={260} at="8.40s" out="9.84s" s={40} w={800} c={LIL}>Lorentz force</Lbl>
      {handO > 0 ? <Illus x={1400} y={880} at="6.80s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3
export const F15: React.FC = () => {
  const S = useS();
  const CX = 620, CY = 600;
  const coils = [-90, 0, 90, 180];
  const lights = ['3.68s', '7.44s', '10.88s', '12.12s'];
  const litIdx = [3, 2, 1, 0].find(i => S.on(lights[i]));
  const clicks: {at: string; to: number}[] = [{at: '5.60s', to: -90}, {at: '8.64s', to: 0}, {at: '10.88s', to: 90}, {at: '12.12s', to: 180}];
  let ang = -40;
  for (const c of clicks) if (S.on(c.at, c.at === '10.88s' || c.at === '12.12s' ? 6 : 0)) ang = lerp(ang, c.to, S.sp(c.at, c.at === '10.88s' || c.at === '12.12s' ? 6 : 0, {damping: 12, stiffness: 220}));
  const slip = S.on('23.84s') ? S.ease('23.84s', 6) : 0;
  const realAng = ang - 1.8 * slip;
  const ticks = [{at: '9.92s', a: 0}, {at: '10.88s', a: 90, d: 10}, {at: '12.12s', a: 180, d: 10}];
  const fine = fin(S, '14.08s', 20);
  const RD = 300;
  const printer = fin(S, '26.28s', 12);
  return (
    <>
      <H color={LIL} at={0}>The stepper motor</H>
      <Svg>
        <g opacity={fin(S, '0.24s', 14)}>
          <circle cx={CX} cy={CY} r={RD} fill="none" stroke={rgba(BODY, 0.25)} strokeWidth={2} />
          {fine > 0 ? Array.from({length: 200}, (_, k) => { const a = rad(k * 1.8 - 90); return <line key={k} x1={CX + Math.cos(a) * (RD - 14)} y1={CY + Math.sin(a) * (RD - 14)} x2={CX + Math.cos(a) * RD} y2={CY + Math.sin(a) * RD} stroke={BODY} strokeWidth={1.5} opacity={0.6 * fine} />; }) : null}
          {ticks.map((t, i) => S.on(t.at, t.d ?? 0) ? <line key={i} x1={CX + Math.cos(rad(t.a)) * (RD - 30)} y1={CY + Math.sin(rad(t.a)) * (RD - 30)} x2={CX + Math.cos(rad(t.a)) * (RD + 16)} y2={CY + Math.sin(rad(t.a)) * (RD + 16)} stroke={AMB} strokeWidth={7} strokeLinecap="round" /> : null)}
          {coils.map((a, i) => {
            const lit = litIdx === i ? 1 : 0;
            const [x, y] = pol([CX, CY], a, 205);
            return (
              <g key={a} transform={`translate(${x},${y}) rotate(${a + 90})`}>
                {lit ? <rect x={-80} y={-48} width={160} height={96} rx={20} fill={LIL} opacity={0.3} /> : null}
                <rect x={-62} y={-34} width={124} height={68} rx={10} fill={rgba(LIL, 0.12 + 0.6 * lit)} stroke={LIL} strokeWidth={4} />
                {[-40, -20, 0, 20, 40].map(q => <line key={q} x1={q} y1={-30} x2={q} y2={30} stroke={LIL} strokeWidth={2} opacity={0.7} />)}
              </g>
            );
          })}
          <g transform={`translate(${CX},${CY}) rotate(${realAng})`}>
            <circle r={110} fill="#262b35" stroke={BODY} strokeWidth={4} />
            <path d="M-80,0 L60,0" stroke={BODY} strokeWidth={10} strokeLinecap="round" />
            <path d="M100,0 L56,-24 L56,24 Z" fill={RED} />
            <Tx x={-58} y={-18} s={26} w={800} c={BODY}>S</Tx><Tx x={40} y={-18} s={26} w={800} c={RED}>N</Tx>
          </g>
          <circle cx={CX} cy={CY} r={12} fill={BODY} />
        </g>
        {S.on('17.20s') ? (() => {
          const a1 = rad(-90 + 1.8 * 20), a2 = rad(-90 + 1.8 * 21);
          return <g opacity={fin(S, '17.20s')}><path d={`M${CX + Math.cos(a1) * (RD + 20)},${CY + Math.sin(a1) * (RD + 20)} A${RD + 20},${RD + 20} 0 0 1 ${CX + Math.cos(a2) * (RD + 20)},${CY + Math.sin(a2) * (RD + 20)}`} stroke={GRN} strokeWidth={6} fill="none" />
            <Tx x={CX + Math.cos(a1) * (RD + 60) + 10} y={CY + Math.sin(a1) * (RD + 60)} s={34} w={700} c={GRN} mono>1.8°</Tx></g>;
        })() : null}
        {/* the slip: a magnified stretch of the dial */}
        {S.on('23.84s') ? (
          <g opacity={fin(S, '23.84s')}>
            <rect x={1110} y={640} width={420} height={210} rx={20} fill={C.panel} stroke={RED} strokeWidth={3} />
            {Array.from({length: 7}, (_, k) => <line key={k} x1={1170 + k * 50} y1={700} x2={1170 + k * 50} y2={730} stroke={BODY} strokeWidth={3} />)}
            <line x1={1320} y1={680} x2={1320} y2={760} stroke={GRN} strokeWidth={5} strokeDasharray="8 6" />
            <line x1={lerp(1320, 1270, slip)} y1={690} x2={lerp(1320, 1270, slip)} y2={760} stroke={LIL} strokeWidth={6} />
            <Tx x={1320} y={800} s={24} w={700} c={GRN} a="start">counted</Tx>
            <Tx x={1260} y={800} s={24} w={700} c={LIL} a="end">real</Tx>
            <Tx x={1320} y={836} s={24} w={700} c={RED} a="middle">one step lost</Tx>
            <Tx x={1130} y={672} s={22} w={600} c={DIM}>the dial, magnified</Tx>
          </g>
        ) : null}
        {S.on('23.84s') ? (() => { const k = S.ease('23.84s', 6); const [x, y] = pol([CX, CY], 180 + 20, 120 + 40 * (1 - k)); return <rect x={x - 40} y={y - 30} width={70} height={60} rx={8} fill="#4a5060" stroke={BODY} strokeWidth={3} opacity={1 - S.lin('23.84s', 20, 10)} />; })() : null}
        {printer > 0 ? (
          <g opacity={printer}>
            <line x1={1180} y1={940} x2={1660} y2={940} stroke={BODY} strokeWidth={5} />
            <g transform={`translate(${lerp(1220, 1560, (Math.sin((S.f - S.at('26.28s')) / 8) + 1) / 2)},940)`}><rect x={-30} y={-30} width={60} height={46} rx={6} fill={rgba(LIL, 0.3)} stroke={LIL} strokeWidth={3} /><path d="M-8,16 L0,32 L8,16 Z" fill={LIL} /></g>
          </g>
        ) : null}
      </Svg>
      <Lbl x={1110} y={300} at="15.76s" s={44} w={800} c={TXT} mono>200 a turn</Lbl>
      <Lbl x={1110} y={400} at="19.20s" s={36} w={700} c={AMB} mono>steps sent × 1.8° = angle</Lbl>
      <Lbl x={1110} y={470} at="21.88s" s={30} w={700} c={GRN}>no sensor</Lbl>
      {printer > 0 ? <Illus x={100} y={970} at="26.28s" t="for example: 3-D printer" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-4
export const F16: React.FC = () => {
  const S = useS();
  const BX = 560, BY = 320, BW = 600, BH = 400;
  const sec = fez(S, '5.52s', 20);
  const H0: P = [BX + 470, BY + 10]; // the output shaft
  // the horn angle: asked and read
  const target = S.on('21.12s') ? 60 : S.on('19.52s') ? 0 : S.on('16.80s') ? -60 : 0;
  const pulseSet = (k: string) => S.on(k) ? S.ease(k, 16) : 0;
  let hornA = 0;
  hornA = lerp(hornA, 12, S.on('12.16s') ? Math.sin(Math.PI * clamp01(S.lin('12.16s', 24))) : 0);
  if (S.on('16.80s')) hornA = lerp(0, -60, pulseSet('16.80s'));
  if (S.on('19.52s')) hornA = lerp(-60, 0, pulseSet('19.52s'));
  if (S.on('21.12s')) hornA = lerp(0, 60, pulseSet('21.12s'));
  // compares: asked becomes the middle, the motor runs until read meets it
  const asked = S.on('23.40s') ? 0 : target;
  if (S.on('23.40s')) hornA = lerp(60, 0, S.ease('24.60s', S.at('28.16s') - S.at('24.60s')));
  const knock = S.on('28.92s') ? S.ease('28.92s', 8) * (1 - (S.on('29.92s') ? S.ease('29.92s', 22) : 0)) : 0;
  hornA += 40 * knock;
  const read = hornA;
  const motorOn = (S.on('24.60s') && !S.on('28.16s')) || (S.on('29.92s') && !S.on('29.92s', 22));
  const loopO = fez(S, '31.44s', 20);
  const lblO = fout(S, '36.16s', 14);
  const pW = S.on('21.12s') ? 2 : S.on('19.52s') ? 1.5 : S.on('16.80s') ? 1 : 1.5;
  const PX0 = 120, PY0 = 900, MS = 16; // pulse plot: 16 px per ms
  const parts = [
    {t: 'motor', at: '6.96s', p: [BX + 40, BY + 260] as P, l: [BX - 30, BY + 220] as P, left: true},
    {t: 'gears', at: '7.68s', p: [BX + 500, BY + 240] as P, l: [1220, BY + 260] as P, left: false},
    {t: 'driver circuit', at: '8.56s', p: [BX + 60, BY + 140] as P, l: [BX - 30, BY + 100] as P, left: true},
    {t: 'potentiometer', at: '9.76s', p: [BX + 505, BY + 100] as P, l: [1220, BY + 100] as P, left: false},
  ];
  const gearSpin = motorOn ? S.f * 8 : 0;
  return (
    <>
      <H color={LIL} at={0}>The servo: a loop in a box</H>
      <Svg>
        {/* wires */}
        {[{c: RED, at: '3.32s', t: 'power'}, {c: BODY, at: '4.00s', t: 'ground'}, {c: BLU, at: '4.56s', t: 'signal'}].map((w, i) => S.on('2.24s') ? (
          <g key={i} opacity={S.on(w.at) ? 1 : 0.25}>
            <path d={`M${BX},${BY + 300 + i * 30} C${BX - 160},${BY + 300 + i * 30} ${BX - 200},${BY + 420 + i * 30} ${lerp(BX, 140, S.ease('2.24s', 16))},${BY + 420 + i * 30}`} fill="none" stroke={w.c} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : null)}
        {/* the box, then its section */}
        <g opacity={fin(S, '0.08s', 12)}>
          <rect x={BX} y={BY} width={BW} height={BH} rx={26} fill={rgba(LIL, 0.18 * (1 - sec) + 0.04)} stroke={LIL} strokeWidth={4} />
          <rect x={BX - 40} y={BY + 40} width={BW + 80} height={30} rx={8} fill="none" stroke={LIL} strokeWidth={3} />
          {sec > 0 ? (
            <g opacity={sec}>
              {/* motor */}
              <rect x={BX + 40} y={BY + 230} width={200} height={130} rx={16} fill={rgba(LIL, motorOn ? 0.4 : 0.12)} stroke={LIL} strokeWidth={3} />
              <circle cx={BX + 140} cy={BY + 295} r={36} fill="none" stroke={LIL} strokeWidth={2} />
              {/* gears */}
              <Gear x={BX + 300} y={BY + 200} r={44} n={10} ang={gearSpin} />
              <Gear x={BX + 400} y={BY + 140} r={30} n={7} ang={-gearSpin * 1.4} />
              <Gear x={BX + 470} y={BY + 210} r={56} n={13} ang={hornA} />
              {/* driver board */}
              <rect x={BX + 60} y={BY + 90} width={180} height={100} rx={10} fill={rgba(BLU, 0.2)} stroke={BLU} strokeWidth={3} />
              {[0, 1, 2].map(k => <rect key={k} x={BX + 80 + k * 52} y={BY + 120} width={36} height={40} rx={4} fill={rgba(BLU, 0.4)} />)}
              {/* potentiometer on the output shaft */}
              <circle cx={BX + 470} cy={BY + 110} r={40} fill={rgba(AMB, 0.25)} stroke={AMB} strokeWidth={4} />
              <line x1={BX + 470} y1={BY + 110} x2={BX + 470 + 32 * Math.sin(rad(hornA))} y2={BY + 110 - 32 * Math.cos(rad(hornA))} stroke={AMB} strokeWidth={5} />
              {/* leader lines */}
              {parts.map((p, i) => S.on(p.at) ? <g key={i} opacity={fin(S, p.at) * lblO}><circle cx={p.p[0]} cy={p.p[1]} r={6} fill={TXT} /><path d={`M${p.p[0]},${p.p[1]} L${p.l[0]},${p.l[1]}`} stroke={DIM} strokeWidth={2} fill="none" /></g> : null)}
            </g>
          ) : null}
        </g>
        {/* the horn */}
        <g transform={`translate(${H0[0]},${H0[1]}) rotate(${hornA})`} opacity={fin(S, '0.08s', 12)}>
          <rect x={-22} y={-170} width={44} height={180} rx={22} fill={rgba(LIL, 0.3)} stroke={LIL} strokeWidth={4} />
          <circle r={26} fill={INK} stroke={LIL} strokeWidth={4} />
        </g>
        {knock > 0.05 ? <g opacity={knock}><Icon k="finger" x={H0[0] + 170 * Math.sin(rad(hornA)) - 70} y={H0[1] - 170 * Math.cos(rad(hornA)) + 10} s={110} c={BODY} rot={70} /></g> : null}
        {/* the pulse plot */}
        {S.on('14.08s') ? (
          <g opacity={fin(S, '14.08s')}>
            <Tx x={PX0 + 44 * MS + 20} y={PY0 + 8} s={26} w={600} c={BLU}>on the signal wire</Tx>
            {(() => {
              const pts: P[] = [];
              for (let k = 0; k < 2; k++) { const x = PX0 + k * 20 * MS; pts.push([x, PY0], [x, PY0 - 60], [x + pW * MS, PY0 - 60], [x + pW * MS, PY0]); }
              pts.push([PX0 + 44 * MS, PY0]);
              return <path d={poly([[PX0 - 20, PY0], ...pts])} fill="none" stroke={BLU} strokeWidth={5} strokeLinejoin="round" />;
            })()}
            {S.on('14.80s') ? <Brk x1={PX0} y1={PY0 + 20} x2={PX0 + 20 * MS} y2={PY0 + 20} c={TXT} side={1} label="20 ms" s={28} /> : null}
            {S.on('16.80s') ? <Tx x={PX0 + 20 * MS + 40} y={PY0 - 76} s={30} w={700} c={BLU} mono>{pW === 1 ? '≈ 1 ms' : pW === 1.5 ? '1.5 ms' : '≈ 2 ms'}</Tx> : null}
          </g>
        ) : null}
        {/* asked and read */}
        {S.on('23.40s') ? (
          <g opacity={fin(S, '23.40s') * lblO} transform="translate(1520,820)">
            <circle r={90} fill={C.panel} stroke={BLU} strokeWidth={3} />
            <line x1={0} y1={0} x2={78 * Math.sin(rad(asked))} y2={-78 * Math.cos(rad(asked))} stroke={GRN} strokeWidth={6} strokeLinecap="round" />
            <line x1={0} y1={0} x2={70 * Math.sin(rad(read))} y2={-70 * Math.cos(rad(read))} stroke={AMB} strokeWidth={6} strokeLinecap="round" />
            <circle r={8} fill={TXT} />
            <Tx x={110} y={-20} s={28} w={700} c={GRN}>asked</Tx>
            <Tx x={110} y={20} s={28} w={700} c={AMB}>read</Tx>
          </g>
        ) : null}
        {/* the loop inside */}
        {loopO > 0 ? (
          <g opacity={loopO}>
            <rect x={BX + 422} y={BY + 62} width={96} height={96} rx={16} fill="none" stroke={AMB} strokeWidth={5} />
            <rect x={BX + 52} y={BY + 82} width={196} height={116} rx={14} fill="none" stroke={BLU} strokeWidth={5} />
            <rect x={BX + 32} y={BY + 222} width={216} height={146} rx={18} fill="none" stroke={LIL} strokeWidth={5} />
            <Arrow x1={BX + 420} y1={BY + 100} x2={BX + 256} y2={BY + 130} at="31.44s" color={AMB} w={5} />
            <Arrow x1={BX + 150} y1={BY + 200} x2={BX + 150} y2={BY + 218} at="31.44s" d={6} color={BLU} w={5} />
            <Arrow x1={H0[0] + 60} y1={H0[1] - 60} x2={BX + 525} y2={BY + 100} at="31.44s" d={12} color={GRN} w={5} bend={-30} />
          </g>
        ) : null}
      </Svg>
      {parts.map((p, i) => <Lbl key={i} x={p.left ? p.l[0] - 10 : p.l[0] + 12} y={p.l[1] - 20} anchor={p.left ? 'r' : 'l'} at={p.at} out="36.16s" s={32} w={700} c={i === 0 ? LIL : i === 2 ? BLU : i === 3 ? AMB : TXT}>{p.t}</Lbl>)}
      <Lbl x={110} y={830} at="3.32s" out="14.08s" s={28} w={700} c={TXT}>{S.on('4.56s') ? <><span style={{color: RED}}>power</span> · <span style={{color: BODY}}>ground</span> · <span style={{color: BLU}}>signal</span></> : S.on('4.00s') ? <><span style={{color: RED}}>power</span> · <span style={{color: BODY}}>ground</span></> : <span style={{color: RED}}>power</span>}</Lbl>
      <Lbl x={BX} y={BY + BH + 30} at="31.44s" s={32} w={700} c={GRN}>a robot loop in miniature</Lbl>
      <Illus x={1640} y={970} at="5.52s" />
    </>
  );
};

// ---------------------------------------------------------------- S4-5
export const F17: React.FC = () => {
  const S = useS();
  const s1O = fin(S, 's1', 12) * fout(S, 's2', 14);
  const wrap = fez(S, '5.20s', 34);
  const turnPh = S.on('6.72s') ? (S.f - S.at('6.72s')) * 2.2 : 0;
  const nutX = S.on('8.56s') ? lerp(0, 300, S.ease('8.56s', 40)) : 0;
  const RX0 = 520, RX1 = 1300, RY = 560, RH = 110, PITCH = 70;
  const helix = Math.floor(((RX1 - RX0) / PITCH) * wrap);
  // the linear actuator
  const act = S.on('s2');
  const sc = lerp(1, 0.66, fez(S, 's4', 24));
  const rodOut = (() => {
    let v = 0.5;
    if (S.on('16.24s')) v = lerp(0.5, 0, S.ease('16.24s', 8));
    if (S.on('16.56s')) v = lerp(0, 1, S.ease('16.56s', 14));
    if (S.on('18.32s')) v = 1;
    if (S.on('23.76s')) v = lerp(1, 0.3, S.ease('23.76s', 6)) ;
    if (S.on('23.76s', 6)) v = lerp(0.3, 1, S.ease('23.76s', 18, 6));
    return v;
  })();
  const NX0 = 820, NX1 = 1260; // the nut's travel
  const nx = lerp(NX0, NX1, rodOut);
  const plunger = S.on('28.24s') ? S.ease('28.24s', 5) : 0;
  const heat = fez(S, '33.00s', 10);
  return (
    <>
      <H color={LIL} at={0}>Straight-line motion</H>
      <Svg>
        <g opacity={fin(S, '0.24s')}>
          <g opacity={fout(S, 's2', 12)}><Arrow x1={500} y1={250} x2={1420} y2={250} at="0.24s" color={LIL} w={6} dur={18} /></g>
        </g>
        {S.on('2.72s') && !S.on('s2', 14) ? (
          <g opacity={fin(S, '2.72s') * fout(S, '4.72s', 10)} transform="translate(960,330)">
            <rect x={-150} y={-18} width={300} height={36} rx={6} fill="#4a5060" stroke={BODY} strokeWidth={3} />
            {Array.from({length: 9}, (_, k) => <line key={k} x1={-130 + k * 32} y1={-18} x2={-114 + k * 32} y2={18} stroke={BODY} strokeWidth={3} />)}
            <rect x={-200} y={-34} width={50} height={68} rx={6} fill="#4a5060" stroke={BODY} strokeWidth={3} />
          </g>
        ) : null}
        {/* the paper ramp rolled into a thread */}
        {s1O > 0 ? (
          <g opacity={s1O}>
            {S.on('4.72s') ? (
              <g opacity={fin(S, '4.72s') * (1 - wrap)} transform={`translate(${RX0},${RY + 160}) scale(${1 - 0.7 * wrap},1)`}>
                <path d={`M0,0 L${RX1 - RX0},0 L${RX1 - RX0},-260 Z`} fill="#e9e4da" opacity={0.9} />
                <line x1={0} y1={0} x2={RX1 - RX0} y2={-260} stroke={AMB} strokeWidth={6} />
                <Tx x={(RX1 - RX0) / 2 + 40} y={-150} s={30} w={700} c={AMB}>a ramp</Tx>
              </g>
            ) : null}
            {wrap > 0 ? (
              <g opacity={Math.min(1, wrap * 2)}>
                <rect x={RX0} y={RY - RH / 2} width={RX1 - RX0} height={RH} rx={10} fill="#4a5060" stroke={BODY} strokeWidth={3} />
                <rect x={RX0} y={RY - RH / 2 + 10} width={RX1 - RX0} height={20} fill="#ffffff" opacity={0.08} />
                {Array.from({length: helix}, (_, k) => {
                  const x = RX0 + k * PITCH + ((turnPh % PITCH) + PITCH) % PITCH * 0;
                  const sh = (turnPh % PITCH);
                  return <line key={k} x1={x + sh} y1={RY + RH / 2} x2={x + sh + PITCH * 0.5} y2={RY - RH / 2} stroke={AMB} strokeWidth={6} strokeLinecap="round" opacity={x + sh + PITCH * 0.5 < RX1 ? 1 : 0} />;
                })}
                <Tx x={RX1 + 30} y={RY + 10} s={30} w={700} c={AMB}>the thread</Tx>
              </g>
            ) : null}
            {S.on('7.60s') ? (
              <g opacity={fin(S, '7.60s')} transform={`translate(${RX0 + 160 + nutX},${RY})`}>
                <path d="M-40,-80 L40,-80 L50,0 L40,80 L-40,80 L-50,0 Z" fill={rgba(LIL, 0.35)} stroke={LIL} strokeWidth={4} />
                <Tx x={0} y={-100} s={28} w={700} c={LIL} a="middle">nut</Tx>
              </g>
            ) : null}
          </g>
        ) : null}
        {/* the linear actuator */}
        {act ? (
          <g opacity={fin(S, 's2', 14)} transform={`translate(100,${lerp(0, 120, 1 - sc)}) scale(${sc}) translate(-100,0)`}>
            {S.on('10.40s') ? <Tx x={120} y={410} s={38} w={800} c={LIL} o={fin(S, '10.40s')}>linear actuator</Tx> : null}
            {S.on('11.76s') ? <g opacity={fin(S, '11.76s')}><rect x={120} y={470} width={200} height={160} rx={18} fill={rgba(LIL, 0.2)} stroke={LIL} strokeWidth={4} /><Tx x={220} y={665} s={30} w={700} c={LIL} a="middle">motor</Tx></g> : null}
            {S.on('12.48s') ? <g opacity={fin(S, '12.48s')}><Gear x={380} y={515} r={34} n={8} ang={S.f * 3} /><Gear x={380} y={600} r={44} n={10} ang={-S.f * 2.3} /><Tx x={380} y={690} s={30} w={700} c={LIL} a="middle">gears</Tx></g> : null}
            {S.on('13.68s') ? (
              <g opacity={fin(S, '13.68s')}>
                <rect x={440} y={520} width={900} height={60} rx={8} fill="#2a2f3a" stroke={BODY} strokeWidth={3} />
                {Array.from({length: 26}, (_, k) => <line key={k} x1={450 + k * 34} y1={580} x2={466 + k * 34} y2={520} stroke={AMB} strokeWidth={3} opacity={0.8} />)}
                <Tx x={470} y={505} s={30} w={700} c={AMB}>screw</Tx>
                {/* the sliding sensor */}
                {S.on('19.44s') ? <g opacity={fin(S, '19.44s')}><rect x={NX0 - 40} y={440} width={NX1 - NX0 + 80} height={22} rx={6} fill={rgba(AMB, 0.4)} stroke={AMB} strokeWidth={2.5} /><path d={`M${nx},${466} l-12,-26 h24 z`} fill={AMB} /></g> : null}
                {/* nut and rod */}
                <rect x={nx - 40} y={500} width={80} height={100} rx={8} fill={rgba(LIL, 0.4)} stroke={LIL} strokeWidth={4} />
                <rect x={nx + 40} y={530} width={420} height={40} rx={8} fill={rgba(LIL, 0.25)} stroke={LIL} strokeWidth={3} />
                {S.on('18.32s') ? <Brk x1={NX0} y1={640} x2={NX1} y2={640} c={TXT} side={1} label="stroke" s={30} mono={false} o={fin(S, '18.32s')} /> : null}
                {S.on('21.12s') ? <g opacity={fin(S, '21.12s')}><rect x={NX0 - 10} y={712} width={NX1 - NX0 + 20} height={36} rx={8} fill={C.panel} stroke={AMB} strokeWidth={3} /><rect x={NX0} y={720} width={Math.max(0, nx - NX0)} height={20} rx={5} fill={AMB} /><Tx x={NX1 + 30} y={742} s={28} w={700} c={AMB}>readout: where the rod is</Tx></g> : null}
              </g>
            ) : null}
          </g>
        ) : null}
        {/* two smaller options */}
        {S.on('s4') ? (
          <g>
            <g opacity={fin(S, 's4', 14)}>
              <rect x={1250} y={300} width={570} height={300} rx={20} fill={rgba(LIL, 0.06)} stroke={rgba(LIL, 0.6)} strokeWidth={2.5} />
              <rect x={1250} y={640} width={570} height={330} rx={20} fill={rgba(LIL, 0.06)} stroke={rgba(LIL, 0.6)} strokeWidth={2.5} />
            </g>
            {S.on('26.64s') ? (
              <g opacity={fin(S, '26.64s')}>
                <Tx x={1280} y={350} s={34} w={800} c={LIL}>solenoid</Tx>
                {Array.from({length: 8}, (_, k) => <ellipse key={k} cx={1330 + k * 24} cy={470} rx={10} ry={56} fill="none" stroke={OIL} strokeWidth={4} />)}
                <rect x={lerp(1420, 1340, plunger)} y={452} width={260} height={36} rx={6} fill="#6b7280" stroke={BODY} strokeWidth={3} />
                {S.on('28.24s') ? <Arrow x1={1700} y1={560} x2={1580} y2={560} at="28.24s" color={LIL} w={5} dur={6} /> : null}
              </g>
            ) : null}
            {S.on('30.08s') ? (
              <g opacity={fin(S, '30.08s')}>
                <Tx x={1280} y={690} s={34} w={800} c={LIL}>muscle wire</Tx>
                <line x1={1440} y1={720} x2={1640} y2={720} stroke={BODY} strokeWidth={6} />
                <path d={`M1540,720 L1540,${lerp(860, 790, heat)}`} stroke={mix(BODY, '#ff8a4a', heat)} strokeWidth={heat > 0 ? 6 : 4} />
                {heat > 0 ? <path d={`M1540,720 L1540,${lerp(860, 790, heat)}`} stroke="#ff8a4a" strokeWidth={18} opacity={0.25 * heat} /> : null}
                <rect x={1500} y={lerp(860, 790, heat)} width={80} height={60} rx={6} fill="#4a5060" stroke={BODY} strokeWidth={3} />
                {S.on('31.92s') ? Array.from({length: 4}, (_, k) => { const y = 730 + ((S.f - S.at('31.92s')) * 4 + k * 30) % 120; return y < lerp(860, 790, heat) ? <circle key={k} cx={1540} cy={y} r={6} fill={BLU} /> : null; }) : null}
                {S.on('31.92s') ? <Tx x={1600} y={800} s={26} w={700} c={BLU}>current</Tx> : null}
              </g>
            ) : null}
          </g>
        ) : null}
      </Svg>
      <Lbl x={810} y={770} at="21.12s" s={28} w={600} c={AMB} out="s4">linear potentiometer</Lbl>
      {S.on('4.72s') && !S.on('s2') ? <Illus x={1640} y={970} at="4.72s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-6 (turbulentDisplace)
export const F18: React.FC = () => {
  const S = useS();
  const CX0 = 250, CW = 560, CH = 130, YA = 380, YO = 690; // cylinders: left x, width, height; tops
  const draw = fez(S, '0.56s', 18);
  const copy = fez(S, '0.56s', 18, 10);
  // upper rod: shoots out, then squashed and bouncing round a mark
  const t = (k: string) => (S.f - S.at(k)) / 30;
  let up = 0.15;
  if (S.on('7.20s')) up = lerp(0.15, 0.9, S.ease('7.20s', 8));
  if (S.on('8.72s')) up = 0.9 - 0.32 * (1 - Math.exp(-t('8.72s') * 3)) + 0.18 * Math.exp(-t('8.72s') * 1.2) * Math.sin(t('8.72s') * 9);
  const MARK = 0.58;
  if (S.on('11.88s')) up = MARK + 0.16 * Math.exp(-t('11.88s') * 1.6) * Math.cos(t('11.88s') * 7) ;
  if (S.on('13.56s')) up = MARK;
  if (S.on('30.32s')) up = lerp(MARK, 0.95, S.ease('30.32s', 12));
  let lo = 0.15;
  if (S.on('20.24s')) lo = 0.5;
  if (S.on('17.92s')) lo = lerp(0.15, 0.5, S.ease('17.92s', 20));
  if (S.on('22.48s')) lo = lerp(0.5, MARK, S.ease('22.48s', 12));
  if (S.on('30.32s')) lo = lerp(MARK, 0.95, S.ease('30.32s', 12));
  const crank = fez(S, '31.76s', 12);
  const crankA = S.on('32.64s') ? 360 * S.ease('32.64s', 32) : 0;
  const CR = 70, LC = 170;
  const ccx = CX0 + 40 + 0.95 * (CW - 120) + 30 + 420 - CR + LC;
  if (S.on('32.64s')) { const re = ccx + CR * Math.cos(rad(crankA)) - Math.sqrt(LC * LC - (CR * Math.sin(rad(crankA))) ** 2); lo = (re - 450 - CX0 - 40) / (CW - 120); }
  const pistonX = (v: number) => CX0 + 40 + v * (CW - 120);
  const loadUp = fin(S, '8.72s', 8) * fout(S, '13.56s', 10);
  const loadLo = fin(S, '20.24s', 8) * fout(S, '23.68s', 12);
  // the effect: 8.72–12.96 s on the air only
  const fxOn = S.on('8.72s') && !S.on('12.96s');
  const fxA = (S.on('8.72s') ? S.lin('8.72s', 8) : 0) * (S.on('12.20s') ? 1 - S.lin('12.20s', S.at('12.96s') - S.at('12.20s')) : 1);
  const airFill = fin(S, '4.40s', 14);
  const AIRW = 520;
  const pAir = pistonX(up) - CX0; // air region width in the cylinder (local)
  const particles = Array.from({length: 46}, (_, k) => {
    const rx = ((k * 37) % 100) / 100, ry = ((k * 61) % 100) / 100;
    return {x: 12 + rx * (pAir - 30), y: 16 + ry * (CH - 32)};
  });
  const grip = S.on('13.56s');
  const gripOpen = S.on('14.64s') && !S.on('15.20s') ? S.ease('14.64s', 6) : S.on('15.20s') ? 1 - S.ease('15.20s', 6) : 0.3;
  const rodEnd = (v: number) => pistonX(v) + 30 + 420;
  const bars = fez(S, '23.68s', 30);
  const cylinder = (y: number, v: number, fill: React.ReactNode, o: number) => (
    <g opacity={o}>
      {fill}
      <rect x={CX0} y={y} width={CW} height={CH} rx={12} fill="none" stroke={BODY} strokeWidth={4} />
      <rect x={pistonX(v)} y={y + 6} width={30} height={CH - 12} rx={5} fill="#6b7280" stroke={BODY} strokeWidth={3} />
      <rect x={pistonX(v) + 30} y={y + CH / 2 - 14} width={420} height={28} rx={6} fill="#4a5060" stroke={BODY} strokeWidth={3} />
    </g>
  );
  return (
    <>
      <H color={LIL} at={0}>Air and oil</H>
      {/* the air, churning under the load */}
      {airFill > 0 ? (
        <Fx x={CX0 + 4} y={YA + 4} w={AIRW} h={CH - 8} effects={fxOn && fxA > 0.001 ? [turbulentDisplace({displacement: 'turbulent', amount: Math.max(-200, Math.min(200, 26 * fxA)), size: 40, complexity: 2, evolution: (S.f - S.at('8.72s')) * 12, seed: 4, pinning: 'all'})] : []}>
          <svg width={AIRW} height={CH - 8} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={0} width={Math.max(1, pAir - 4)} height={CH - 8} fill={rgba(SLATE, 0.12)} opacity={airFill} />
            {particles.map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={5} fill={SLATE} opacity={airFill} />)}
          </svg>
        </Fx>
      ) : null}
      <Svg>
        {cylinder(YA, up, null, draw)}
        {cylinder(YO, lo, S.on('17.92s') ? <rect x={CX0 + 4} y={YO + 4} width={Math.max(0, (pistonX(lo) - CX0 - 4) * S.ease('17.92s', 16))} height={CH - 8} fill={OIL} opacity={0.75} /> : null, copy)}
        <Tx x={CX0 - 30} y={YA + CH / 2 + 12} s={36} w={800} c={SLATE} a="end" o={fin(S, '1.92s')}>air</Tx>
        <Tx x={CX0 - 30} y={YO + CH / 2 + 12} s={36} w={800} c={OIL} a="end" o={fin(S, '1.92s')}>oil</Tx>
        {/* loads */}
        {loadUp > 0 ? <g opacity={loadUp}><rect x={rodEnd(up)} y={YA - 10} width={110} height={CH + 20} rx={10} fill="#4a5060" stroke={BODY} strokeWidth={3} /><Arrow x1={rodEnd(up) + 220} y1={YA + CH / 2} x2={rodEnd(up) + 120} y2={YA + CH / 2} at="8.72s" color={BODY} w={5} dur={6} /></g> : null}
        {loadLo > 0 ? <g opacity={loadLo}><rect x={rodEnd(lo)} y={YO - 10} width={110} height={CH + 20} rx={10} fill="#4a5060" stroke={BODY} strokeWidth={3} /><Arrow x1={rodEnd(lo) + 220} y1={YO + CH / 2} x2={rodEnd(lo) + 120} y2={YO + CH / 2} at="20.24s" color={BODY} w={5} dur={6} /></g> : null}
        {/* the target mark */}
        {S.on('11.88s') ? <g opacity={fin(S, '11.88s')}><line x1={rodEnd(MARK)} y1={YA - 40} x2={rodEnd(MARK)} y2={YA + CH + 40} stroke={GRN} strokeWidth={4} strokeDasharray="10 8" /><Tx x={rodEnd(MARK)} y={YA - 52} s={26} w={700} c={GRN} a="middle">mark</Tx></g> : null}
        {S.on('22.48s') ? <g opacity={fin(S, '22.48s')}><line x1={rodEnd(MARK)} y1={YO - 40} x2={rodEnd(MARK)} y2={YO + CH + 40} stroke={GRN} strokeWidth={4} strokeDasharray="10 8" /></g> : null}
        {/* gripper */}
        {grip && !S.on('30.32s') ? (
          <g opacity={fin(S, '13.56s')} transform={`translate(${rodEnd(up)},${YA + CH / 2})`}>
            <line x1={0} y1={-60} x2={0} y2={60} stroke={LIL} strokeWidth={8} strokeLinecap="round" />
            <path d={`M0,-60 L80,${-60 + 40 * (1 - gripOpen) - 20 * gripOpen}`} stroke={LIL} strokeWidth={8} strokeLinecap="round" />
            <path d={`M0,60 L80,${60 - 40 * (1 - gripOpen) + 20 * gripOpen}`} stroke={LIL} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : null}
        {S.on('14.64s') && !S.on('16.24s') ? <Tx x={rodEnd(up) + 120} y={YA + CH / 2 + 10} s={28} w={700} c={LIL} o={fout(S, '16.24s')}>{S.on('15.20s') ? 'closed' : 'open'}</Tx> : null}
        {/* force bars */}
        {S.on('23.68s') ? (
          <g opacity={fin(S, '23.68s')}>
            <line x1={1440} y1={900} x2={1800} y2={900} stroke={BODY} strokeWidth={3} />
            <rect x={1470} y={900 - 90} width={100} height={90} rx={6} fill={SLATE} opacity={0.8} />
            <rect x={1640} y={900 - lerp(90, 560, bars)} width={100} height={lerp(90, 560, bars)} rx={6} fill={OIL} opacity={0.85} />
            <Tx x={1520} y={940} s={26} w={700} c={SLATE} a="middle">air</Tx>
            <Tx x={1690} y={940} s={26} w={700} c={OIL} a="middle">oil</Tx>
            <Tx x={1620} y={300} s={28} w={700} c={DIM} a="middle">force</Tx>
          </g>
        ) : null}
        {[{k: 'excavator', at: '26.12s', x: 1180}, {k: 'press', at: '27.08s', x: 1300}, {k: 'robot', at: '28.40s', x: 1420}].map(ic => S.on(ic.at) ? <Icon key={ic.k} k={ic.k} x={ic.x} y={300} s={84} c={BODY} o={fin(S, ic.at)} /> : null)}
        {/* the crank */}
        {crank > 0 ? (() => {
          const cx = ccx, cy = YO + CH / 2, r = CR;
          const px = cx + r * Math.cos(rad(crankA)), py = cy + r * Math.sin(rad(crankA));
          return <g opacity={crank}><circle cx={cx} cy={cy} r={r + 20} fill="none" stroke={LIL} strokeWidth={4} /><circle cx={cx} cy={cy} r={10} fill={LIL} /><line x1={cx} y1={cy} x2={px} y2={py} stroke={LIL} strokeWidth={8} /><line x1={rodEnd(lo)} y1={cy} x2={px} y2={py} stroke={BODY} strokeWidth={6} /><circle cx={px} cy={py} r={9} fill={TXT} /><Tx x={cx} y={cy + r + 64} s={28} w={700} c={LIL} a="middle">crank</Tx></g>;
        })() : null}
      </Svg>
    </>
  );
};
