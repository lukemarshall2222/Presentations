// Scenes for section 5: The circuits between (S5-1 … S5-4)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {AMB, BLU, LIL, RED, GRN, BODY, DIM, TXT, INK, OIL, SLATE, lerp, clamp01, mix, fin, fez, fout, Lbl, Icon, P, poly, Brk, Tx, Rover, HBridge, hbPts, ChipG, Pulse, Figure, capsule, circ} from '../motifs';

const rad = (a: number) => (a * Math.PI) / 180;

// ---------------------------------------------------------------- S5-1
export const F19: React.FC = () => {
  const S = useS();
  const fold = fez(S, '8.80s', 20);
  const srcs = [{k: 'plug', at: '2.48s', t: 'mains'}, {k: 'cell', at: '3.28s', t: 'battery'}, {k: 'fuel', at: '4.00s', t: 'fuel cell'}, {k: 'solar', at: '5.04s', t: 'sun'}];
  const BASE = 880, PV = 30;
  const cols = [{x: 640, v: 12, c: GRN, at: '8.80s', lab: '12 V'}, {x: 960, v: 5, c: BLU, at: '14.40s', lab: '5 V'}, {x: 1260, v: 3.3, c: AMB, at: '17.04s', lab: '3.3 V'}];
  const RX = 1600, RY = 900, RS = 1.1;
  const gulp = S.on('22.48s') ? Math.sin(Math.PI * clamp01(S.lin('22.48s', 26))) : 0;
  const wheel = (S.on('11.76s') ? 360 * S.ease('11.76s', 24) : 0) + (S.on('22.48s') ? 120 * S.ease('22.48s', 12) : 0);
  const ghost = S.on('24.64s') ? S.ease('24.64s', 6) * (1 - (S.on('25.20s') ? S.lin('25.20s', 12) : 0)) : 0;
  const chipOff = S.on('24.64s', 4) && !S.on('24.64s', 14);
  // rails: from each column's top up to a bus, then across and down to the part
  const parts: P[] = [[RX - 165 * RS, RY - 53 * RS], [RX - 20 * RS, RY - 214 * RS], [RX - 177 * RS, RY - 216 * RS]]; // rear wheel (mirrored), chip, sensor
  const rails = [
    {pts: [[cols[0].x + 40, BASE - 12 * PV], [cols[0].x + 40, 280], [1870, 280], [1870, RY - 53 * RS], [RX + 150 * RS + 20, RY - 53 * RS]] as P[], at: '10.52s', c: GRN},
    {pts: [[cols[1].x + 40, BASE - 5 * PV], [cols[1].x + 40, 330], [RX - 20 * RS, 330], [RX - 20 * RS, RY - 214 * RS - 4]] as P[], at: '15.20s', c: BLU},
    {pts: [[cols[2].x + 40, BASE - 3.3 * PV], [cols[2].x + 40, 380], [RX - 177 * RS, 380], [RX - 177 * RS, RY - 216 * RS - 4]] as P[], at: '18.16s', c: AMB},
  ];
  void parts;
  return (
    <>
      <H color={BLU} at={0}>One battery, many voltages</H>
      <Svg>
        {/* the supply and its sources, folding into one battery */}
        <g opacity={fin(S, '0.48s') * (1 - fold)}>
          <rect x={120} y={600} width={380} height={150} rx={18} fill={rgba(BODY, 0.1)} stroke={BODY} strokeWidth={3.5} />
          <Tx x={310} y={688} s={38} w={700} c={BODY} a="middle">power supply</Tx>
          {srcs.map((s, i) => S.on(s.at) ? (
            <g key={i} opacity={fin(S, s.at)}>
              <Icon k={s.k} x={160 + i * 100} y={lerp(340, 400, S.ease(s.at, 14))} s={76} c={BODY} />
              <Tx x={160 + i * 100} y={lerp(340, 400, S.ease(s.at, 14)) + 72} s={24} w={600} c={DIM} a="middle">{s.t}</Tx>
              <line x1={160 + i * 100} y1={500} x2={310} y2={596} stroke={DIM} strokeWidth={2} />
            </g>
          ) : null)}
        </g>
        {fold > 0 ? <g opacity={fold}><Icon k="cell" x={330} y={720} s={190} c={GRN} w={4} /><line x1={390} y1={720} x2={cols[0].x} y2={BASE - 20} stroke={GRN} strokeWidth={3} /></g> : null}
        {/* the columns */}
        {cols.map((c, i) => {
          if (!S.on(c.at)) return null;
          const fillP = S.ease(c.at, 20);
          const dip = i === 0 ? 2.6 * gulp : 0;
          const lvl = BASE - (c.v - dip) * PV * fillP;
          return (
            <g key={i} opacity={fin(S, c.at)}>
              <rect x={c.x} y={BASE - 12.5 * PV} width={80} height={12.5 * PV} rx={8} fill="none" stroke={rgba(c.c, 0.4)} strokeWidth={2.5} />
              <rect x={c.x + 6} y={lvl} width={68} height={BASE - lvl} rx={5} fill={rgba(c.c, 0.55)} />
              {S.on('19.52s') ? <line x1={c.x - 20} y1={BASE - c.v * PV} x2={c.x + 100} y2={BASE - c.v * PV} stroke={c.c} strokeWidth={3} opacity={fin(S, '19.52s')} /> : null}
              <Tx x={c.x + 40} y={BASE + 44} s={34} w={700} c={c.c} a="middle" mono>{c.lab}</Tx>
            </g>
          );
        })}
        {/* the regulators */}
        {S.on('13.00s') ? <g opacity={fin(S, '13.00s')}><line x1={720} y1={BASE - 40} x2={790} y2={BASE - 40} stroke={GRN} strokeWidth={3} /><rect x={790} y={BASE - 80} width={140} height={80} rx={12} fill={rgba(BLU, 0.2)} stroke={BLU} strokeWidth={3.5} /><Tx x={860} y={BASE - 30} s={24} w={700} c={BLU} a="middle">regulator</Tx></g> : null}
        {S.on('16.44s') ? <g opacity={fin(S, '16.44s')}><path d={`M680,${BASE} V${BASE + 80} H1160 V${BASE - 2}`} fill="none" stroke={GRN} strokeWidth={3} /><rect x={1090} y={BASE - 80} width={140} height={80} rx={12} fill={rgba(BLU, 0.2)} stroke={BLU} strokeWidth={3.5} /><Tx x={1160} y={BASE - 30} s={24} w={700} c={BLU} a="middle">regulator</Tx></g> : null}
        {/* rails */}
        {rails.map((r, i) => S.on(r.at) ? <path key={i} d={poly(r.pts)} fill="none" stroke={r.c} strokeWidth={4} strokeDasharray={`${2000 * S.ease(r.at, 20)} 3000`} /> : null)}
        {/* the Rover (mirrored: its front faces the supply) */}
        {S.on('6.16s') ? (
          <g opacity={fin(S, '6.16s')} transform={`translate(${RX},${RY}) scale(-1,1) translate(${-RX},${-RY})`}>
            <Rover x={RX} y={RY} s={RS} wheel={wheel} tilt={gulp * 2} hl={{motors: 1, chip: chipOff ? -0.6 : 1, sensor: 1}} />
          </g>
        ) : null}
        {/* if it didn't hold */}
        {ghost > 0 ? (
          <g opacity={ghost}>
            <line x1={cols[1].x - 30} y1={BASE - 4 * PV} x2={cols[1].x + 110} y2={BASE - 4 * PV} stroke={RED} strokeWidth={3} strokeDasharray="8 6" />
            <rect x={cols[1].x + 6} y={BASE - lerp(5, 2.6, ghost) * PV} width={68} height={lerp(5, 2.6, ghost) * PV} rx={5} fill={RED} opacity={0.35} />
            <Tx x={cols[1].x - 50} y={BASE - 4 * PV - 12} s={26} w={700} c={RED} a="end">if it didn't hold: reset</Tx>
          </g>
        ) : null}
      </Svg>
      <Lbl x={RX - 220} y={RY + 20} at="6.16s" s={24} w={600} c={DIM}>motors · controller · sensors</Lbl>
      <Illus x={110} y={970} at="8.80s" t="for example: a 12 V battery" />
    </>
  );
};

// ---------------------------------------------------------------- S5-2
/** The inset: an elbow moved both ways by two muscles. */
const TwoMuscles: React.FC<{x: number; y: number; front: number; back: number; o: number}> = ({x, y, front, back, o}) => {
  const a2 = lerp(lerp(20, -30, front), 50, back);
  const sh: P = [x, y - 120], el: P = [x, y + 40];
  const wr: P = [el[0] + 170 * Math.cos(rad(a2)), el[1] + 170 * Math.sin(rad(a2))];
  return (
    <g opacity={o}>
      <rect x={x - 130} y={y - 190} width={400} height={330} rx={18} fill={C.panel} stroke={C.line} strokeWidth={2} />
      <Figure d={[capsule(sh[0], sh[1], 30, el[0], el[1], 24), capsule(el[0], el[1], 22, wr[0], wr[1], 15), circ(wr[0], wr[1], 20)]} c={BODY} sw={2} />
      <path d={capsule(x + 22, y - 90, lerp(10, 16, front), x + 22, y + 10, lerp(8, 13, front))} fill={rgba(LIL, 0.15 + 0.6 * front)} stroke={LIL} strokeWidth={2.5} />
      <path d={capsule(x - 22, y - 90, lerp(10, 16, back), x - 22, y + 10, lerp(8, 13, back))} fill={rgba(LIL, 0.15 + 0.6 * back)} stroke={LIL} strokeWidth={2.5} />
      <Tx x={x + 70} y={y - 150} s={22} w={600} c={DIM}>front</Tx>
      <Tx x={x - 110} y={y - 150} s={22} w={600} c={DIM}>back</Tx>
    </g>
  );
};
export const F20: React.FC = () => {
  const S = useS();
  const X = 640, Y = 300;
  const draw = [fez(S, '2.40s', 16), fez(S, '3.60s', 12), fez(S, '5.52s', 12)];
  let sw = [0, 0, 0, 0];
  const cl = (k: string) => (S.on(k) ? S.ease(k, 6) : 0);
  sw = [cl('7.60s'), 0, 0, cl('8.40s')];
  if (S.on('14.80s')) { const p = S.ease('14.80s', 8); sw = [1 - p, p, p, 1 - p]; }
  let swc = [BODY, BODY, BODY, BODY];
  const nev = S.on('19.52s');
  if (nev) {
    const p = S.ease('19.52s', 8);
    const g = S.on('21.68s') ? 1 : 0.45;
    sw = [g, g, (1 - p), 0];
    const sc = S.on('27.52s') ? S.lin('27.52s', 20) : 0;
    const col = mix(RED, '#2a1d1d', sc);
    swc = [col, col, BODY, BODY];
  }
  const tt = S.f / 26;
  const dots: {pts: P[]; t: number; c: string; o?: number}[] = [];
  if (S.on('9.92s') && !S.on('14.80s')) dots.push({pts: hbPts.diagA, t: tt % 1, c: AMB, o: fin(S, '9.92s')});
  if (S.on('16.64s') && !S.on('19.52s')) dots.push({pts: hbPts.diagB, t: tt % 1, c: AMB, o: fin(S, '16.64s')});
  if (S.on('24.32s')) dots.push({pts: hbPts.short, t: (S.f / 10) % 1, c: RED, o: fin(S, '24.32s', 6)});
  const ang = (S.on('12.68s') ? (Math.min(S.f, S.at('14.80s')) - S.at('12.68s')) * 8 : 0) - (S.on('18.24s') ? (Math.min(S.f, S.at('19.52s')) - S.at('18.24s')) * 8 : 0);
  const insetO = fin(S, '0.96s', 12) * (S.on('18.24s', 24) ? 1 - S.lin('18.24s', 16, 24) : 1);
  const front = S.on('12.68s') && !S.on('14.80s') ? S.ease('12.68s', 14) : 0;
  const back = S.on('18.24s') ? S.ease('18.24s', 14) : 0;
  return (
    <>
      <H color={BLU} at={0}>The H-bridge</H>
      <Svg>
        <HBridge x={X} y={Y} sw={sw} swc={swc} draw={draw} dots={dots} ang={ang} motorDark={S.on('24.32s') ? 1 : 0} />
        {S.on('12.68s') && !S.on('14.80s') ? <g opacity={fin(S, '12.68s')}><path d={`M${X + 280 - 90},${Y + 200} A95,95 0 0 1 ${X + 280 + 90},${Y + 200}`} fill="none" stroke={LIL} strokeWidth={5} /><path d={`M${X + 280 + 98},${Y + 214} l-4,-28 l-20,16 z`} fill={LIL} /><Tx x={X + 280} y={Y + 150} s={26} w={700} c={LIL} a="middle">clockwise</Tx></g> : null}
        {S.on('18.24s') && !S.on('19.52s') ? <g opacity={fin(S, '18.24s')}><path d={`M${X + 280 + 90},${Y + 200} A95,95 0 0 0 ${X + 280 - 90},${Y + 200}`} fill="none" stroke={LIL} strokeWidth={5} /><path d={`M${X + 280 - 98},${Y + 214} l4,-28 l20,16 z`} fill={LIL} /><Tx x={X + 280} y={Y + 150} s={26} w={700} c={LIL} a="middle">anticlockwise</Tx></g> : null}
        {S.on('9.92s') && !S.on('14.80s') ? <Tx x={X + 280} y={Y + 590} s={30} w={700} c={AMB} a="middle" o={fin(S, '9.92s')}>current: left to right</Tx> : null}
        {S.on('16.64s') && !S.on('19.52s') ? <Tx x={X + 280} y={Y + 590} s={30} w={700} c={AMB} a="middle" o={fin(S, '16.64s')}>current: right to left</Tx> : null}
        {insetO > 0 ? <TwoMuscles x={1570} y={420} front={front} back={back} o={insetO} /> : null}
        {S.on('26.16s') ? <Tx x={X - 130} y={Y + 270} s={40} w={800} c={RED} a="end" o={fin(S, '26.16s')}>shoot-through</Tx> : null}
        {S.on('26.16s') ? <Tx x={X - 130} y={Y + 312} s={26} w={600} c={TXT} a="end" o={fin(S, '26.16s')}>supply straight to ground</Tx> : null}
      </Svg>
      {S.on('19.52s') ? <Lbl x={X + 280} y={Y + 560} at="19.52s" s={32} w={700} c={RED} anchor="c">never both switches on one side</Lbl> : null}
      {insetO > 0 ? <Illus x={1450} y={580} at="0.96s" /> : null}
      <Lbl x={1440} y={770} at="18.24s" d={24} out="19.52s" s={30} w={700} c={LIL}>one motor, both ways</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S5-3
export const F21: React.FC = () => {
  const S = useS();
  const SWX = 220, SWY = 560, MX = 450, MY = 560;
  const WX0 = 640, WX1 = 1480, W0 = 640, W12 = 380, VPX = (W0 - W12) / 12;
  // which wave: duty and its melt
  const phase = S.on('s3') ? 3 : S.on('s2') ? 2 : S.on('s1') ? 1 : 0;
  const duty = phase === 0 ? 0.5 : phase === 1 ? 0.25 : phase === 2 ? 0.5 : 0.75;
  const meltK = phase === 1 ? '7.36s' : phase === 2 ? '11.84s' : phase === 3 ? '14.08s' : null;
  const melt = meltK && !S.on('s4') ? fez(S, meltK, 18) : 0;
  const waveIn = phase === 0 ? fez(S, '3.76s', 18) : phase === 1 ? fez(S, '5.20s', 10) : phase === 2 ? fez(S, '10.88s', 10) : fez(S, '13.04s', 10);
  const squeeze = fez(S, '16.24s', 50);
  const N = Math.round(lerp(4, 48, squeeze));
  const per = (WX1 - WX0) / N;
  const avgV = 12 * duty;
  const band = S.on('19.84s') ? fin(S, '19.84s') : 0;
  // the switch: flicks, then fast, then held for the words "fully on" / "fully off"
  let swOn = false;
  if (S.on('1.92s')) swOn = Math.floor((S.f - S.at('1.92s')) / 8) % 2 === 0;
  if (S.on('3.76s')) swOn = Math.floor(S.f / 2) % 2 === 0;
  if (S.on('28.40s')) swOn = true;
  if (S.on('29.68s')) swOn = false;
  // the motor: slow, medium, fast
  const spd = S.on('15.12s') ? 16 : S.on('11.84s') ? 8 : S.on('9.84s') ? 3 : 0;
  const mAng = (() => {
    let a = 0;
    const segs: [string, number][] = [['9.84s', 3], ['11.84s', 8], ['15.12s', 16]];
    for (let i = 0; i < segs.length; i++) {
      const f0 = S.at(segs[i][0]), f1 = i + 1 < segs.length ? S.at(segs[i + 1][0]) : Infinity;
      if (S.f > f0) a += (Math.min(S.f, f1) - f0) * segs[i][1];
    }
    return a;
  })();
  void spd;
  const pulses: React.ReactNode[] = [];
  for (let k = 0; k < N; k++) {
    const x = WX0 + k * per;
    const w = lerp(duty * per, per, melt), h = lerp(12, avgV, melt) * VPX;
    pulses.push(<rect key={k} x={x} y={W0 - h} width={Math.max(0.5, w - (melt > 0.98 ? 0 : 0))} height={h} fill={rgba(BLU, 0.28)} stroke={BLU} strokeWidth={squeeze > 0.5 ? 1.5 : 3} />);
  }
  const vLabel = phase === 1 ? '3 V' : phase === 2 ? '6 V' : phase === 3 ? '9 V' : '';
  const vAt = phase === 1 ? '7.92s' : phase === 2 ? '11.84s' : '14.08s';
  return (
    <>
      <H color={BLU} at={0}>Speed by switching: PWM</H>
      <Svg>
        {/* the switch and the motor */}
        <g opacity={fin(S, '1.36s')}>
          <line x1={SWX} y1={SWY - 200} x2={SWX} y2={SWY - 80} stroke={RED} strokeWidth={5} />
          <Tx x={SWX} y={SWY - 214} s={28} w={700} c={RED} a="middle" mono>12 V</Tx>
          <circle cx={SWX} cy={SWY - 80} r={8} fill="none" stroke={BODY} strokeWidth={4} />
          <circle cx={SWX} cy={SWY + 40} r={8} fill={BODY} />
          <line x1={SWX} y1={SWY + 40} x2={SWX + (swOn ? 0 : 66)} y2={SWY + 40 - (swOn ? 120 : 100)} stroke={BODY} strokeWidth={7} strokeLinecap="round" />
          <path d={`M${SWX},${SWY + 40} V${SWY + 120} H${MX} V${MY + 60}`} fill="none" stroke={BODY} strokeWidth={4} />
          <circle cx={MX} cy={MY} r={60} fill={rgba(LIL, 0.2)} stroke={LIL} strokeWidth={5} />
          <g transform={`translate(${MX},${MY}) rotate(${mAng})`}><line x1={-44} y1={0} x2={44} y2={0} stroke={LIL} strokeWidth={6} strokeLinecap="round" /><circle cx={38} cy={0} r={7} fill={LIL} /></g>
          <Tx x={MX + 74} y={MY + 10} s={26} w={700} c={LIL}>motor</Tx>
        </g>
        {/* the wave */}
        {S.on('3.76s') ? (
          <g opacity={waveIn}>
            <line x1={WX0 - 20} y1={W0} x2={WX1 + 20} y2={W0} stroke={C.line} strokeWidth={2.5} />
            <line x1={WX0 - 20} y1={W12} x2={WX1 + 20} y2={W12} stroke={C.line} strokeWidth={2} strokeDasharray="6 8" />
            <Tx x={WX0 - 34} y={W0 + 10} s={26} w={700} c={DIM} a="end" mono>0 V</Tx>
            <Tx x={WX0 - 34} y={W12 + 10} s={26} w={700} c={DIM} a="end" mono>12 V</Tx>
            {pulses}
            {phase > 0 && !S.on('16.24s') && S.on(vAt) ? <Tx x={WX1 + 30} y={W0 - avgV * VPX + 12} s={40} w={700} c={GRN} mono o={fin(S, vAt)}>{vLabel}</Tx> : null}
            {phase > 0 && !S.on('s4') ? <Tx x={WX0} y={W0 + 56} s={28} w={600} c={DIM}>{phase === 1 ? 'on a quarter of the time' : phase === 2 ? 'on half the time' : 'on three quarters of the time'}</Tx> : null}
            {band > 0 ? <g opacity={band}><line x1={WX0} y1={W0 - avgV * VPX} x2={WX1} y2={W0 - avgV * VPX} stroke={GRN} strokeWidth={6} /><line x1={WX0} y1={W0 - avgV * VPX} x2={WX1} y2={W0 - avgV * VPX} stroke={GRN} strokeWidth={22} opacity={0.2} /><Tx x={WX1 + 30} y={W0 - avgV * VPX + 12} s={32} w={700} c={GRN}>what the motor feels</Tx></g> : null}
          </g>
        ) : null}
        {/* the speed needle */}
        {S.on('18.52s') ? (
          <g opacity={fin(S, '18.52s')} transform={`translate(${MX},${MY - 190})`}>
            <path d="M-60,0 A60,60 0 0 1 60,0" fill="none" stroke={DIM} strokeWidth={3} />
            <line x1={0} y1={0} x2={50 * Math.cos(rad(-35))} y2={50 * Math.sin(rad(-35))} stroke={LIL} strokeWidth={5} strokeLinecap="round" />
            <Tx x={0} y={-72} s={24} w={600} c={DIM} a="middle">speed: steady</Tx>
          </g>
        ) : null}
        {/* the heat meter */}
        {S.on('25.08s') ? (
          <g opacity={fin(S, '25.08s')}>
            <rect x={SWX - 150} y={SWY - 120} width={30} height={160} rx={12} fill="none" stroke={DIM} strokeWidth={2.5} />
            <rect x={SWX - 145} y={SWY + 30} width={20} height={6} rx={3} fill={RED} />
            <Tx x={SWX - 135} y={SWY + 80} s={24} w={600} c={DIM} a="middle">heat</Tx>
          </g>
        ) : null}
        {S.on('28.40s') ? <Tx x={SWX - 20} y={SWY + 180} s={30} w={700} c={TXT}>{S.on('29.68s') ? 'fully off' : 'fully on'}</Tx> : null}
      </Svg>
      <Lbl x={1060} y={760} at="21.60s" s={44} w={800} c={TXT} anchor="c">pulse-width modulation</Lbl>
      <Lbl x={1060} y={830} at="23.36s" s={44} w={800} c={BLU} anchor="c" mono>PWM</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S5-4
export const F22: React.FC = () => {
  const S = useS();
  const AX = 900, AY = 470;
  const tri = (x: number, y: number, s: number, c: string, o: number, label?: string) => (
    <g opacity={o}>
      <path d={`M${x - s * 0.6},${y - s * 0.7} L${x + s * 0.7},${y} L${x - s * 0.6},${y + s * 0.7} Z`} fill={rgba(c, 0.16)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
      {label ? <Tx x={x - s * 0.1} y={y + s * 0.12} s={s * 0.26} w={700} c={c} a="middle" mono>{label}</Tx> : null}
    </g>
  );
  const wig = (u: number) => Math.sin(u * 2 * Math.PI * 3) * 0.7 + Math.sin(u * 2 * Math.PI * 7.3) * 0.3;
  const IN0 = 340, IN1 = 700, OUT0 = 1050, OUT1 = 1450;
  const inP = fez(S, '4.00s', 24);
  const inPts: P[] = Array.from({length: 120}, (_, i) => [IN0 + (IN1 - IN0) * (i / 119) * inP, AY - 6 * wig(i / 119)] as P);
  const copyP = S.on('8.12s') ? clamp01(S.lin('8.12s', 50)) : 0;
  const grow = lerp(0.15, 1, copyP);
  const outPts: P[] = Array.from({length: Math.max(2, Math.round(160 * copyP))}, (_, i, ) => { const u = i / 159; return [OUT0 + (OUT1 - OUT0) * u, AY - 90 * grow * wig(u)] as P; });
  const pen = outPts[outPts.length - 1];
  const overlay = S.on('9.12s') ? fin(S, '9.12s', 10) * fout(S, '10.16s', 12) : 0;
  const pulseT = S.on('12.64s') ? clamp01(S.lin('12.64s', 22)) : 0;
  // buffer
  const BX = 900, BY = 820;
  const thick = fez(S, '17.76s', 20);
  const reach = fez(S, '20.28s', 12);
  const load = S.on('20.76s') ? (S.f - S.at('20.76s')) * 10 : 0;
  return (
    <>
      <H color={BLU} at={0}>Small into big: the amplifier</H>
      <Svg>
        {tri(AX, AY, 200, BLU, fin(S, '0.88s'), undefined)}
        {S.on('0.88s') ? <Tx x={AX - 10} y={AY + 200} s={30} w={700} c={BLU} a="middle" o={fin(S, '0.88s')}>amplifier</Tx> : null}
        {/* the microphone and its tiny wiggle */}
        {S.on('2.48s') ? (
          <g opacity={fin(S, '2.48s')}>
            <rect x={200} y={AY - 60} width={70} height={110} rx={35} fill={rgba(BODY, 0.1)} stroke={BODY} strokeWidth={3.5} />
            <line x1={235} y1={AY + 50} x2={235} y2={AY + 100} stroke={BODY} strokeWidth={4} /><line x1={205} y1={AY + 100} x2={265} y2={AY + 100} stroke={BODY} strokeWidth={4} />
            <Tx x={235} y={AY + 150} s={26} w={600} c={DIM} a="middle">microphone</Tx>
          </g>
        ) : null}
        {inP > 0 ? (
          <g>
            <line x1={IN0} y1={AY - 40} x2={IN0} y2={AY + 40} stroke={C.line} strokeWidth={2} />
            <Tx x={IN0 - 8} y={AY - 52} s={26} w={700} c={S.on('4.96s') ? AMB : DIM} mono>mV</Tx>
            <path d={poly(inPts)} fill="none" stroke={AMB} strokeWidth={2} />
          </g>
        ) : null}
        {copyP > 0 ? (
          <g>
            <line x1={OUT0 - 10} y1={AY - 120} x2={OUT0 - 10} y2={AY + 120} stroke={C.line} strokeWidth={2} />
            {S.on('10.16s') ? <Tx x={OUT0 - 18} y={AY - 132} s={30} w={700} c={AMB} mono o={fin(S, '10.16s')}>V</Tx> : null}
            <path d={poly(outPts)} fill="none" stroke={AMB} strokeWidth={5} strokeLinejoin="round" />
            {copyP < 1 ? <circle cx={pen[0]} cy={pen[1]} r={9} fill={TXT} /> : null}
          </g>
        ) : null}
        {overlay > 0 ? <path d={poly(Array.from({length: 120}, (_, i) => [OUT0 + (OUT1 - OUT0) * (i / 119), AY - 6 * wig(i / 119) * 15] as P))} fill="none" stroke={TXT} strokeWidth={3} strokeDasharray="8 8" opacity={overlay} /> : null}
        {overlay > 0 ? <Tx x={OUT0 + 200} y={AY + 150} s={26} w={600} c={TXT} a="middle" o={overlay}>the original, scaled up: same shape</Tx> : null}
        {S.on('12.64s') ? <ChipG x={1700} y={AY} s={110} lit={S.on('12.64s', 22) ? 1 : 0} o={fin(S, '12.64s')} label="controller" /> : null}
        <Pulse pts={[[OUT1 + 20, AY], [1630, AY]]} t={pulseT} />
        {/* the buffer */}
        {S.on('14.40s') ? (
          <g opacity={fin(S, '14.40s')}>
            {tri(BX, BY, 120, BLU, 1, '×1')}
            <Tx x={BX - 10} y={BY + 120} s={28} w={700} c={BLU} a="middle">buffer</Tx>
            {S.on('15.60s') ? <g opacity={fin(S, '15.60s')}>
              <line x1={BX - 300} y1={BY - 40} x2={BX - 80} y2={BY - 40} stroke={AMB} strokeWidth={4} />
              <line x1={BX + 90} y1={BY - 40} x2={lerp(BX + 300, BX + 520, reach)} y2={BY - 40} stroke={AMB} strokeWidth={lerp(4, 40, thick)} strokeLinecap="round" opacity={0.9} />
              <Tx x={BX - 300} y={BY - 60} s={24} w={600} c={DIM}>same voltage in</Tx>
              <Tx x={BX + 100} y={BY - 76} s={24} w={600} c={DIM}>{S.on('17.76s') ? 'same voltage, more current' : 'same voltage out'}</Tx>
            </g> : null}
          </g>
        ) : null}
        {S.on('20.28s') ? (
          <g opacity={fin(S, '20.28s')} transform={`translate(${BX + 580},${BY - 40})`}>
            <circle r={50} fill={rgba(LIL, 0.2)} stroke={LIL} strokeWidth={4} />
            <g transform={`rotate(${load})`}><line x1={-36} y1={0} x2={36} y2={0} stroke={LIL} strokeWidth={6} strokeLinecap="round" /></g>
            <Tx x={0} y={82} s={24} w={700} c={LIL} a="middle">a hungry load</Tx>
          </g>
        ) : null}
      </Svg>
    </>
  );
};
