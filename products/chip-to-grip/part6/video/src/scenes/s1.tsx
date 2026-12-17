// Scenes for section 1: A rover for dangerous air (S1-1 … S1-5)
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {pageTurn} from '@remotion/effects/page-turn';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {PAPER, LIL, lerp, clamp01, mix, txt, Lbl, Tg, StopTags, RoverSide, solveRB, RB, sensorIcon, Handheld, PitTape, Hatch, DrawLine, along, polyD, BDG, BDWires, BDBoxes, Scoreboard, Motor} from '../motifs';

type P = [number, number];

// ---------------------------------------------------------------- S1-1 The job
export const F03: React.FC = () => {
  const S = useS();
  const GY = 900; // ground
  const BX0 = 140, BX1 = 1180, BY0 = 300;
  const DOOR = {x: BX1, y0: 700, y1: GY};
  const bld = S.on('1.44s') ? S.lin('1.44s', 14) : 0;
  const haze = S.on('6.64s') ? S.lin('6.64s', 24) : 0;
  const tapeP = S.on('9.36s') ? S.ease('9.36s', 16) : 0;
  // the rover: rolls up to the tape (12.40), passes under (13.48), then drives inside (14.52)
  const RS = 0.55;
  let rx = 1700;
  if (S.on('12.40s')) rx = lerp(1700, 1320, S.ease('12.40s', 26));
  if (S.on('13.48s')) rx = lerp(1320, 1080, S.ease('13.48s', 24));
  const DRV: P[] = [[1080, GY], [940, GY], [800, GY], [640, GY], [520, GY]];
  const dr = S.on('14.52s') ? S.ease('14.52s', Math.round((16.08 - 14.52) * 30)) : 0;
  if (S.on('14.52s')) rx = lerp(1080, 520, dr);
  const under = S.on('13.48s') ? Math.sin(Math.PI * clamp01(S.lin('13.48s', 24) * 1.15)) : 0;
  const lift = under > 0 ? under * 60 : 0;
  const sniff = S.on('16.08s') ? S.sp('16.08s') : 0;
  const link = S.on('17.28s') ? S.ease('17.28s', 20) : 0;
  const scr = S.on('19.76s') ? S.lin('19.76s', 10) : 0;
  const HH: P = [1610, 600];
  const spin = (S.on('12.40s') ? (1700 - rx) : 0) * 2;
  return (
    <>
      <StopTags cur={0} at="0.32s" />
      <H color={C.blue} at="0.32s">A job nobody wants</H>
      <Svg>
        <g opacity={bld}>
          <line x1={80} y1={GY} x2={1840} y2={GY} stroke={C.line} strokeWidth={4} />
          {/* the building, cut away */}
          <path d={`M${BX0},${GY} L${BX0},${BY0 + 60} L${(BX0 + BX1) / 2},${BY0 - 20} L${BX1},${BY0 + 60} L${BX1},${DOOR.y0}`} fill="none" stroke={C.slate} strokeWidth={8} strokeLinejoin="round" />
          <rect x={BX0} y={BY0 + 60} width={BX1 - BX0} height={GY - BY0 - 60} fill={rgba(C.slate, 0.05)} />
          <line x1={BX0} y1={600} x2={BX1 - 260} y2={600} stroke={C.slate} strokeWidth={6} />
          {/* a tunnel mouth going down at the left */}
          <path d={`M${BX0 + 40},${GY} L${BX0 + 40},${GY - 120} A90,90 0 0 1 ${BX0 + 220},${GY - 120} L${BX0 + 220},${GY}`} fill={rgba('#000000', 0.35)} stroke={C.slate} strokeWidth={5} />
          <text x={BX0 + 130} y={GY - 150 - 30} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>tunnel</text>
          <line x1={DOOR.x} y1={DOOR.y0} x2={DOOR.x - 50} y2={DOOR.y0} stroke={C.slate} strokeWidth={8} />
          <text x={(BX0 + BX1) / 2} y={BY0 + 120} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={28}>building</text>
          {/* the handheld on its post, outside */}
          <line x1={HH[0] + 55} y1={HH[1] + 170} x2={HH[0] + 55} y2={GY} stroke={C.slate} strokeWidth={8} />
          <Handheld x={HH[0]} y={HH[1]} s={1}>
            {scr > 0 ? <g opacity={scr}><path d="M55,30 a14,14 0 0 1 14,14 c0,12 -14,26 -14,26 c0,0 -14,-14 -14,-26 a14,14 0 0 1 14,-14 Z" fill={C.red} /><circle cx={55} cy={44} r={5} fill="#0d1016" /></g> : null}
          </Handheld>
          <text x={HH[0] + 55} y={HH[1] - 50} textAnchor="middle" fill={PAPER} fontFamily={FONT} fontWeight={600} fontSize={26}>handheld unit</text>
        </g>
        {/* the haze */}
        {haze > 0 ? (
          <g opacity={haze}>
            <defs><radialGradient id="hz"><stop offset="0" stopColor={C.amber} stopOpacity={0.32} /><stop offset="1" stopColor={C.amber} stopOpacity={0} /></radialGradient></defs>
            {[[420, 720, 300], [760, 470, 280], [900, 760, 260], [330, 460, 220], [620, 800, 240]].map(([x, y, r], i) => <circle key={i} cx={x + 14 * Math.sin(S.f / 40 + i)} cy={y} r={r} fill="url(#hz)" />)}
          </g>
        ) : null}
        {S.on('8.00s') ? [[380, 520], [700, 690], [960, 470]].map(([x, y], i) => {
          const o = S.lin('8.00s', 12, i * 5) * (1 - (S.on('14.52s') ? S.lin('14.52s', 12) : 0));
          const dy = -10 * Math.sin(S.f / 22 + i * 2);
          return <g key={i} opacity={o} transform={`translate(${x},${y + dy})`}><rect x={-26} y={-26} width={52} height={52} rx={10} fill="#262b35" stroke={PAPER} strokeWidth={3} /><text x={0} y={13} textAnchor="middle" fill={PAPER} fontFamily={FONT} fontWeight={800} fontSize={36}>?</text></g>;
        }) : null}
        {/* path behind the rover */}
        {dr > 0 ? <path d={`M1080,${GY + 30} L${rx},${GY + 30}`} stroke={C.amber} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" /> : null}
        {S.on('12.40s') ? <RoverSide x={rx} y={GY - RB.g * RS} s={RS} wheelSpin={spin} /> : null}
        {/* the hazard tape across the doorway, lifting as the rover passes under */}
        <PitTape id="tape1" x1={DOOR.x - 20} y1={DOOR.y1 - 140 - lift} x2={DOOR.x + 150} y2={DOOR.y1 - 140 - lift * 0.6} p={tapeP} h={30} />
        {tapeP > 0 ? <line x1={DOOR.x + 150} y1={DOOR.y1 - 160} x2={DOOR.x + 150} y2={GY} stroke={C.slate} strokeWidth={6} opacity={tapeP} /> : null}
        {/* reading chip */}
        {sniff > 0 ? <g transform={`translate(${rx},${GY - 150 - 30 * sniff})`} opacity={Math.min(1, sniff * 1.5)}><rect x={-70} y={-30} width={140} height={56} rx={12} fill={rgba(C.amber, 0.2)} stroke={C.amber} strokeWidth={3} /><text x={0} y={9} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontWeight={700} fontSize={26}>reading</text></g> : null}
        {link > 0 ? <DrawLine pts={Array.from({length: 30}, (_, i) => { const u = i / 29; return [lerp(rx + 30, HH[0] + 20, u), lerp(GY - 200, HH[1] + 40, u) - Math.sin(Math.PI * u) * 260] as P; })} p={link} c={C.blue} w={5} dash="16 12" /> : null}
      </Svg>
      <Lbl at="9.36s" d={10} x={1250} y={650} s={30} w={700} c={C.red}>people stop here</Lbl>
      {scr > 0 ? <Lbl at="19.76s" x={1520} y={440} s={30} w={700} c={C.text}>CO₂ · here</Lbl> : null}
      {scr > 0 ? <Illus at="19.76s" x={1520} y={400} t="for example" /> : null}
      <Illus at="1.44s" x={150} y={940} />
    </>
  );
};

// ---------------------------------------------------------------- S1-2 A body for rough ground
export const F04: React.FC = () => {
  const S = useS();
  const SC = 2.1, GY = 800, X0 = 900;
  const grow = S.on('0.72s') ? S.sp('0.72s', 0, {damping: 16}) : 0;
  const rk = S.on('8.72s') ? S.ease('8.72s', 12) * (1 - (S.on('10.72s') ? 0.7 * S.lin('10.72s', 10) : 0)) : 0;
  const bg = S.on('10.72s') ? S.ease('10.72s', 12) : 0;
  const piv = S.on('13.84s') ? S.lin('13.84s', 10) : 0;
  const lamps = S.on('s2') ? S.lin('s2', 10) : 0;
  const rockIn = S.on('16.24s') ? S.ease('16.24s', 20) : 0;
  const RH = 48; // rock height in local units
  const tilt = S.on('17.44s') ? S.ease('17.44s', 18) * 0.35 : 0;
  const climb = S.on('18.72s') ? S.ease('18.72s', 30) : 0;
  const h = RH * clamp01(tilt + climb * 0.65);
  const roll = climb * 40; // the rover edges forward as the wheel climbs (local units)
  const sideO = S.on('s3') ? 1 - S.lin('s3', 14) : 1;
  const top = S.on('s3') ? S.ease('s3', 18, 6) : 0;
  // front hub x (local) when lifted, to place the rock under it
  const L = solveRB(h);
  const frontX = X0 + (L.hubs[2][0] + roll) * SC;
  const rockX = lerp(1900, X0 + (RB.front[0] + RB.B[0] + 40) * SC + 10, rockIn);
  const rockCx = climb > 0 ? Math.max(frontX, rockX) : rockX;
  void rockCx;
  const contact = (p: P) => [X0 + (p[0] + roll) * SC, GY - RB.g * SC + (p[1] + RB.r) * SC];
  // top view
  const spot = S.on('29.64s') ? S.ease('29.64s', 26) : 0;
  const turn = S.on('29.64s') ? S.ease('29.64s', 36, 8) : 0;
  return (
    <>
      <StopTags cur={0} at={-100} />
      <H color={C.violet} at="0.20s">A body for rough ground</H>
      {sideO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: sideO}}>
          <Svg>
            {/* taped test field */}
            <rect x={100} y={GY} width={1720} height={14} fill="#2a2e38" />
            {Array.from({length: 29}, (_, k) => <rect key={k} x={100 + k * 60} y={GY + 20} width={30} height={8} fill={rgba(C.amber, 0.45)} />)}
            {rockIn > 0 ? <path d={`M${rockX - 70},${GY} C${rockX - 66},${GY - RH * SC - 14} ${rockX + 70},${GY - RH * SC - 18} ${rockX + 96},${GY} Z`} fill={rgba(PAPER, 0.25)} stroke={PAPER} strokeWidth={4} /> : null}
            <g opacity={Math.min(1, grow * 1.4)} transform={`translate(${X0},${GY}) scale(${0.3 + 0.7 * grow}) translate(${-X0},${-GY})`}>
              <RoverSide x={X0 + roll * SC} y={GY - RB.g * SC} s={SC} h={h} lit={{rocker: rk, bogie: bg}} lamps={0} />
            </g>
            {lamps > 0 ? [0, 1, 2].map(i => { const q = contact(L.hubs[i]); return <circle key={i} cx={q[0]} cy={q[1] - 4} r={12} fill={C.green} opacity={lamps} stroke={C.bg} strokeWidth={3} />; }) : null}
            {piv > 0 ? [L.P, L.B].map((p, i) => {
              const cx = X0 + (p[0] + roll) * SC, cy = GY - RB.g * SC + p[1] * SC;
              return <g key={i} opacity={piv}><path d={`M${cx - 40},${cy - 20} A44,44 0 0 1 ${cx + 40},${cy - 20}`} fill="none" stroke={C.text} strokeWidth={4} /><polygon points={`${cx + 40},${cy - 20} ${cx + 28},${cy - 36} ${cx + 48},${cy - 36}`} fill={C.text} transform={`rotate(20 ${cx + 40} ${cy - 20})`} /><path d={`M${cx + 40},${cy + 20} A44,44 0 0 1 ${cx - 40},${cy + 20}`} fill="none" stroke={C.text} strokeWidth={4} /><polygon points={`${cx - 40},${cy + 20} ${cx - 28},${cy + 36} ${cx - 48},${cy + 36}`} fill={C.text} transform={`rotate(20 ${cx - 40} ${cy + 20})`} /></g>;
            }) : null}
          </Svg>
          <Lbl at="1.92s" x={100} y={290} s={44} w={800} c={C.violet}>rocker-bogie</Lbl>
          <Lbl at="4.16s" x={100} y={350} s={30} w={500} c={C.dim} it>the layout planetary rovers use</Lbl>
          {rk > 0 ? <Lbl at="8.72s" x={X0 - 330 * SC / 2.1} y={GY + 50} s={32} w={700} c={C.violet}>rocker · back wheel</Lbl> : null}
          <Lbl at="10.72s" x={X0 + 30} y={GY + 50} s={32} w={700} c={C.violet}>bogie · middle and front wheels</Lbl>
          <Lbl at="13.84s" x={100} y={410} s={30} w={700} c={C.text}>both pivot freely</Lbl>
          {/* six contact lamps panel */}
          {lamps > 0 ? (
            <div style={{position: 'absolute', left: 1380, top: 290, opacity: lamps}}>
              <div style={{...txt(26, 700, C.text)}}>wheels on the ground</div>
              <div style={{display: 'flex', gap: 14, marginTop: 10}}>{[0, 1, 2, 3, 4, 5].map(i => <div key={i} style={{width: 34, height: 34, borderRadius: 17, background: C.green, boxShadow: `0 0 ${10 + 12 * (S.on('20.52s') ? Math.sin(Math.PI * S.lin('20.52s', 20)) : 0)}px ${C.green}`}} />)}</div>
              {S.on('20.52s') ? <div style={{...txt(30, 800, C.green), marginTop: 8, opacity: S.lin('20.52s', 10)}}>6 of 6, all the way over</div> : null}
            </div>
          ) : null}
          {S.on('22.32s') ? (
            <div style={{position: 'absolute', left: 1400, top: 470, opacity: S.lin('22.32s', 10)}}>
              <svg width={300} height={110}><path d="M10,55 l20,-30 l20,60 l20,-60 l20,60 l20,-60 l20,60 l20,-60 l20,60 l20,-30" fill="none" stroke={C.slate} strokeWidth={5} strokeLinejoin="round" /><line x1={0} y1={100} x2={240} y2={10} stroke={C.red} strokeWidth={7} strokeLinecap="round" /></svg>
              <div style={{...txt(30, 700, C.red)}}>no springs</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {top > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: top}}>
          <Svg>
            <g transform={`translate(960,600) rotate(${90 * turn}) scale(1,${0.6 + 0.4 * top})`}>
              <rect x={-250} y={-120} width={500} height={240} rx={26} fill={rgba(LIL, 0.25)} stroke={LIL} strokeWidth={5} />
              {[-1, 0, 1].map(i => [-1, 1].map(j => {
                const cx = i * 210, cy = j * 165;
                const corner = i !== 0;
                const ang = corner ? spot * (i * j > 0 ? -1 : 1) * 40 : 0;
                const wo = S.on('24.08s') ? S.lin('24.08s', 8, (i + 1) * 2) : 0;
                return (
                  <g key={`${i}${j}`} opacity={wo}>
                    <g transform={`translate(${cx},${cy}) rotate(${ang})`}><rect x={-46} y={-24} width={92} height={48} rx={12} fill="#2a2e38" stroke={C.slate} strokeWidth={5} /></g>
                    {S.on('25.44s') ? <circle cx={cx} cy={cy - j * 52} r={12} fill={LIL} opacity={S.lin('25.44s', 8)} /> : null}
                    {corner && S.on('27.36s') ? <path d={`M${cx - 60},${cy + j * 56} A70,70 0 0 ${j > 0 ? 0 : 1} ${cx + 60},${cy + j * 56}`} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="8 8" opacity={S.lin('27.36s', 10)} /> : null}
                  </g>
                );
              }))}
              <line x1={-150} y1={0} x2={150} y2={0} stroke={LIL} strokeWidth={8} strokeLinecap="round" />
            </g>
          </Svg>
          <Lbl at="23.76s" x={100} y={290} s={30} w={600} c={C.dim} it>seen from above</Lbl>
          <Lbl at="25.44s" x={1340} y={380} s={30} w={700} c={LIL}>a motor in every wheel</Lbl>
          <Lbl at="27.36s" x={1340} y={430} s={30} w={700} c={C.text}>four corners steer</Lbl>
          <Lbl at="29.64s" x={1340} y={480} s={30} w={700} c={C.text}>turns on the spot</Lbl>
          <Lbl at="24.08s" x={960} width={1200} center y={900} s={40} w={800} c={C.text}>six wheels, all driven, four steerable</Lbl>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-3 Its senses
export const F05: React.FC = () => {
  const S = useS();
  const SC = 1.6, GY = 900, X0 = 640;
  const sock = (i: number): P => [X0 + (-118 + i * 76) * SC, GY - RB.g * SC - 78 * SC];
  const clip = (k: string) => (S.on(k) ? S.sp(k, 0, {damping: 12, stiffness: 180}) : 0);
  const cl = [clip('2.16s'), clip('9.72s'), clip('17.12s'), clip('24.24s')];
  const roverO = S.on('0.92s') ? S.lin('0.92s', 12) : 0;
  const planUp = S.on('24.24s') ? S.ease('24.24s', 26, 14) : 0;
  // ultrasonic
  const usO = S.on('s2') ? 1 - S.lin('s2', 12) : 1;
  const WX = 1540;
  const s0 = sock(0);
  const out = S.on('4.00s') ? S.lin('4.00s', 22) : 0;
  const back = S.on('5.20s') ? S.lin('5.20s', 22) : 0;
  const tb = S.on('5.20s') ? S.ease('5.20s', 30) : 0;
  // PIR
  const pirO = S.on('9.72s') ? S.lin('9.72s', 12) * (S.on('s3') ? 1 - S.lin('s3', 12) : 1) : 0;
  const s1p = sock(1);
  const blobX = S.on('11.92s') ? lerp(1700, 1000, S.ease('11.92s', 80)) : 1700;
  const BLY = 560;
  const zoneA = (k: number) => -40 + k * 4.5; // zone edge angles (deg)
  const blobAng = Math.atan2(BLY - s1p[1] + 40, blobX - s1p[0]) * 180 / Math.PI;
  // gas
  const gasO = S.on('17.12s') ? S.lin('17.12s', 12) * (S.on('s4') ? 1 - S.lin('s4', 12) : 1) : 0;
  // plan
  const PX = 280, PY = 250, PW = 1360, PH = 640;
  const path: P[] = [[120, 560], [420, 560], [420, 330], [760, 330], [760, 520], [1080, 520], [1080, 160], [1240, 160]];
  const pins = [0.08, 0.22, 0.38, 0.52, 0.66, 0.8, 0.95];
  const pinsP = S.on('25.92s') ? S.lin('25.92s', 30) : 0;
  const ht = S.on('27.20s') ? S.ease('27.20s', 40) : 0;
  const htOn = S.on('27.20s');
  const strong = along(path, 0.3);
  const weak = along(path, 0.98);
  return (
    <>
      <StopTags cur={0} at={-100} />
      <H color={C.amber} at="0.20s">Its senses</H>
      {planUp < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: (1 - planUp) * roverO}}>
          <Svg>
            <line x1={100} y1={GY} x2={1820} y2={GY} stroke={C.line} strokeWidth={4} />
            <RoverSide x={X0} y={GY - RB.g * SC} s={SC} sensors={[-1, -1, -1, -1]} />
            {cl.map((v, i) => v > 0 ? <g key={i} transform={`translate(${sock(i)[0]},${sock(i)[1] - 14 * SC - (1 - v) * 60}) scale(${SC})`} opacity={Math.min(1, v * 2)}>{sensorIcon(i)}</g> : null)}
            {/* ultrasonic: click out, echo back, time bar, distance */}
            {usO > 0 && S.on('2.16s') ? (
              <g opacity={usO}>
                <rect x={WX} y={420} width={40} height={GY - 420} fill={rgba(PAPER, 0.3)} stroke={PAPER} strokeWidth={4} />
                <text x={WX + 20} y={400} textAnchor="middle" fill={PAPER} fontFamily={FONT} fontWeight={600} fontSize={26}>wall</text>
                {out > 0 && out < 1 ? [0, 1, 2].map(k => <path key={k} d={`M${lerp(s0[0], WX, out) - k * 18},${s0[1] - 80} a90,90 0 0 1 0,100`} transform={`translate(0,${-60})`} fill="none" stroke={C.amber} strokeWidth={5 - k} opacity={1 - k * 0.3} />) : null}
                {back > 0 && back < 1 ? [0, 1, 2].map(k => <path key={k} d={`M${lerp(WX, s0[0] + 40, back) + k * 18},${s0[1] - 80} a90,90 0 0 0 0,100`} transform={`translate(0,${-60})`} fill="none" stroke={C.amber} strokeWidth={5 - k} opacity={(1 - k * 0.3) * 0.8} />) : null}
                {tb > 0 ? (
                  <g>
                    <rect x={s0[0]} y={290} width={(WX - s0[0]) * tb} height={22} rx={11} fill={rgba(C.amber, 0.6)} />
                    <rect x={s0[0]} y={320} width={(WX - s0[0]) * clamp01(tb * 2 - 1)} height={22} rx={11} fill={rgba(C.amber, 0.35)} />
                    <text x={s0[0]} y={390} fill={C.amber} fontFamily={FONT} fontWeight={700} fontSize={30} opacity={clamp01(tb * 2 - 1)}>time there and back → distance</text>
                  </g>
                ) : null}
                {S.on('8.24s') ? <g opacity={S.lin('8.24s', 10)}><path d={`M${s0[0] + 40},${GY - 20} l0,-20 L${WX},${GY - 40} l0,20`} fill="none" stroke={C.text} strokeWidth={4} /><text x={(s0[0] + WX) / 2} y={GY - 56} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={30}>distance to the obstacle</text></g> : null}
              </g>
            ) : null}
            {/* PIR zones and the warm blob */}
            {pirO > 0 ? (
              <g opacity={pirO} clipPath="url(#pirclip)">
                <defs><clipPath id="pirclip"><rect x={0} y={250} width={1920} height={GY - 250} /></clipPath></defs>
                {Array.from({length: 10}, (_, k) => {
                  const a0 = zoneA(k), a1 = zoneA(k + 1), R = 1100;
                  const p0 = [s1p[0] + R * Math.cos(a0 * Math.PI / 180), s1p[1] - 40 + R * Math.sin(a0 * Math.PI / 180)], p1 = [s1p[0] + R * Math.cos(a1 * Math.PI / 180), s1p[1] - 40 + R * Math.sin(a1 * Math.PI / 180)];
                  const edge = Math.abs(blobAng - a0) < 2.2 ? 1 : 0;
                  return <g key={k}>{k % 2 === 0 ? <path d={`M${s1p[0]},${s1p[1] - 40} L${p0[0]},${p0[1]} L${p1[0]},${p1[1]} Z`} fill={rgba(C.amber, 0.08)} /> : null}<line x1={s1p[0]} y1={s1p[1] - 40} x2={p0[0]} y2={p0[1]} stroke={edge ? C.amber : rgba(C.amber, 0.3)} strokeWidth={edge ? 5 : 2} /></g>;
                })}
                {S.on('11.92s') ? <ellipse cx={blobX} cy={BLY} rx={70} ry={90} fill={rgba(C.amber, 0.55)} stroke={C.amber} strokeWidth={3} opacity={S.lin('11.92s', 10)} /> : null}
              </g>
            ) : null}
          </Svg>
          {pirO > 0 ? <div style={{opacity: pirO}}><Illus at="9.72s" x={1600} y={940} t="sketch" /><Lbl at="11.92s" x={1380} y={770} s={28} w={600} c={C.amber}>warmth of a moving body</Lbl>
            {S.on('14.72s') ? <div style={{position: 'absolute', left: 1600, top: 470, opacity: S.lin('14.72s', 8)}}><Tg c={C.red} s={30}>person?</Tg></div> : null}</div> : null}
          {gasO > 0 ? (
            <div style={{position: 'absolute', left: 1180, top: 330, opacity: gasO}}>
              <div style={{...txt(30, 700, C.amber), marginBottom: 16}}>gas sensors, each for different gases</div>
              {[['20.48s', 'CO₂', 'carbon dioxide'], ['21.64s', 'LPG', 'cooking gas'], ['22.64s', 'alcohol vapour', '']].map(([k, a, b], i) => {
                const on = S.on(k) ? S.lin(k, 8) : 0;
                return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14, opacity: 0.25 + 0.75 * on}}><div style={{width: 26, height: 40, borderRadius: 7, background: rgba(C.amber, 0.25 + 0.6 * on), border: `3px solid ${C.amber}`}} /><span style={txt(34, 800, mix(C.dim, C.amber, on))}>{a}</span>{b ? <span style={txt(28, 500, C.dim)}>{b}</span> : null}</div>;
              })}
            </div>
          ) : null}
        </div>
      ) : null}
      {/* the floor plan from above, and the gas on it (halftone-linear-gradient) */}
      {planUp > 0 ? (
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: planUp, transform: `scale(${0.9 + 0.1 * planUp})`}}>
          <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={0} width={PW} height={PH} rx={10} fill="#1a1d24" stroke={C.slate} strokeWidth={6} />
          </svg>
          {htOn ? (
            <Fx w={PW} h={PH} effects={[halftoneLinearGradient({colorMode: 'solid', dotColor: C.amber, gridSize: 20, maskToSourceAlpha: true,
              firstStopPosition: [strong[0] / PW, strong[1] / PH], secondStopPosition: [weak[0] / PW, weak[1] / PH],
              firstStopDotSize: Math.max(0, Math.round(20 * ht)), secondStopDotSize: 0})]}>
              <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
                <path d={polyD(path)} fill="none" stroke="#20242c" strokeWidth={Math.max(1, 150 * ht)} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Fx>
          ) : null}
          <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {/* walls */}
            {[[0, 240, 560, 240], [700, 240, 700, 640], [880, 0, 880, 420], [300, 420, 300, 640], [1000, 420, 1360, 420], [560, 0, 560, 140]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={C.slate} strokeWidth={6} />)}
            <path d={polyD(path)} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="3 13" strokeLinecap="round" />
            {pins.map((u, i) => {
              const q = along(path, u);
              const o = clamp01(pinsP * pins.length - i);
              return o > 0 ? <g key={i} transform={`translate(${q[0]},${q[1]})`} opacity={o}><path d="M0,0 c-14,-18 -16,-24 -16,-30 a16,16 0 0 1 32,0 c0,6 -2,12 -16,30 Z" fill={C.blue} stroke={C.bg} strokeWidth={2} /><circle cx={0} cy={-30} r={5} fill={C.bg} /></g> : null;
            })}
          </svg>
          <div style={{position: 'absolute', left: 0, top: PH + 14, ...txt(26, 600, C.dim)}}>floor plan, seen from above</div>
        </div>
      ) : null}
      {planUp > 0 ? <Lbl at="25.92s" x={PX + PW + 30} y={300} s={28} w={600} c={C.blue}>every reading</Lbl> : null}
      {planUp > 0 ? <Lbl at="25.92s" x={PX + PW + 30} y={338} s={28} w={600} c={C.blue}>has a position</Lbl> : null}
      {planUp > 0 ? <Lbl at="29.36s" x={960} width={800} center y={PY + PH + 50} s={38} w={800} c={C.amber}>where the gas is</Lbl> : null}
      {planUp > 0 ? <div style={{opacity: planUp}}><Illus x={PX + PW + 30} y={PY + PH - 30} /></div> : null}
      {planUp > 0 ? <Lbl at="24.24s" x={PX + PW + 30} y={400} s={28} w={600} c={C.amber}>GPS</Lbl> : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-4 Brain, muscles and a voice
const flash = (S: ReturnType<typeof useS>, k: string) => (S.on(k) ? Math.max(0, 1 - S.lin(k, 10, 4)) * S.lin(k, 3) : 0);
export const F06: React.FC = () => {
  const S = useS();
  const sens = S.on('2.48s') ? [0, 1, 2, 3].map(i => S.ease('2.48s', 12, i * 3)) : [0, 0, 0, 0];
  const chip = S.on('3.36s') ? S.ease('3.36s', 12) : 0;
  const mot = S.on('8.48s') ? S.ease('8.48s', 14) : 0;
  const drv = S.on('10.32s') ? S.ease('10.32s', 14) : 0;
  const flip = S.on('13.92s') ? (S.lin('13.92s', 24) > 0.05 && S.lin('13.92s', 24) < 0.6 ? 1 : 0) : 0;
  const radio = S.on('15.92s') ? S.ease('15.92s', 12) : 0;
  const zig = S.on('17.12s') ? S.lin('17.12s', 10) : 0;
  const hand = S.on('17.92s') ? S.lin('17.92s', 10) : 0;
  const reflex = S.on('24.16s') ? S.ease('24.16s', 14) * (S.on('31.84s') ? 1 - 0.85 * S.lin('31.84s', 14) : 1) : 0;
  const pulse = S.on('28.16s') ? Math.sin(Math.PI * S.lin('28.16s', 16)) : 0;
  const nn = S.on('31.84s') ? S.ease('31.84s', 14) : 0;
  const nnSettle = S.on('34.72s') ? S.ease('34.72s', 20) : 0;
  const ghost = S.on('0.56s') ? lerp(1, 0.14, S.ease('0.56s', 20)) : 1;
  const st = {sens, chip, mot, drv, flip, radio, zig, hand, reflex: clamp01(reflex + pulse * 0.6), nn, nnSettle};
  const G = BDG;
  // packets
  const pkt = (d: number) => {
    if (!S.on('17.92s', d)) return null;
    const u = S.lin('17.92s', 40, d);
    if (u >= 1) return null;
    const x = lerp(G.radio.x + G.radio.w, G.hand.x - 20, u), y = G.radio.y + G.radio.h / 2 - Math.abs(Math.sin(u * Math.PI * 3)) * 24;
    return <g key={d} transform={`translate(${x},${y})`}><rect x={-62} y={-22} width={124} height={40} rx={8} fill={C.panel2} stroke={C.blue} strokeWidth={2.5} /><text x={0} y={7} textAnchor="middle" fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={22}>{d % 2 ? 'position' : 'reading'}</text></g>;
  };
  const plugs: [string, P][] = [['3.36s', [G.chip.x, G.chip.y + 60]], ['8.48s', [G.mot[0].x, G.mot[0].y + 26]], ['10.32s', [G.drv[0].x, G.drv[0].y + 48]], ['10.32s', [G.drv[1].x, G.drv[1].y + 48]], ['15.92s', [G.chip.x + G.chip.w / 2, G.chip.y]]];
  return (
    <>
      <StopTags cur={0} at={-100} />
      <H color={C.blue} at="0.20s">Brain, muscles and a voice</H>
      <Svg>
        <rect x={80} y={236} width={1760} height={724} rx={22} fill={rgba(C.slate, 0.05)} stroke={rgba(C.slate, 0.35)} strokeWidth={3} opacity={S.lin('0.56s', 14)} />
        <RoverSide x={960} y={560} s={2.8} o={ghost} sensors={[1, 1, 1, 1]} chip={1} radio={1} />
        <BDWires st={st} />
        <BDBoxes st={st} />
        {plugs.map(([k, p], i) => { const f = flash(S, k); return f > 0 ? <circle key={i} cx={p[0]} cy={p[1]} r={10 + 16 * f} fill="none" stroke="#ffffff" strokeWidth={3} opacity={f} /> : null; })}
        {[0, 14, 28].map(d => pkt(d))}
      </Svg>
      {reflex > 0 ? <Lbl at="24.16s" x={1000} y={800} s={28} w={700} c={C.red} out="31.84s">reflex: something close ahead, steer away</Lbl> : null}
      <Illus at="31.84s" x={G.nn.x + G.nn.w + 20} y={G.nn.y + 10} t="sketch" />
      <Lbl at="34.72s" x={G.nn.x + G.nn.w + 20} y={G.nn.y + 60} s={26} w={600} c={C.dim} it>learned from examples</Lbl>
      <Scoreboard at="36.44s" fig="98 %" sub="gas named correctly, on average" line2="reported" />
    </>
  );
};

// ---------------------------------------------------------------- S1-5 Six months on a chart
const ROWS = [
  {t: 'design and build', a: 0, b: 3, c: C.violet},
  {t: 'test each part', a: 1, b: 4, c: C.amber},
  {t: 'navigation', a: 2, b: 5, c: C.blue},
  {t: 'communications', a: 4, b: 6, c: C.teal},
];
const Board: React.FC<{S: ReturnType<typeof useS>; W: number; H: number; spare?: number; frozen?: boolean}> = ({S, W, H, spare = 0, frozen}) => {
  const LX = 330, CW = (W - LX - 30) / 6, TOP = 90;
  const RH = [190, 110, 120, 120];
  const ry = (i: number) => TOP + RH.slice(0, i).reduce((a, b) => a + b, 0);
  const barK = ['6.64s', '14.16s', '18.72s', '25.88s'];
  const subs: [string, string][] = [['8.56s', 'CAD model'], ['9.20s', 'body'], ['9.92s', 'motors'], ['10.64s', 'sensors'], ['11.60s', 'GPS'], ['12.72s', 'radio']];
  const gridO = frozen ? 1 : S.on('3.72s') ? S.lin('3.72s', 12) : 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, borderRadius: 18, background: '#eceae4', boxShadow: 'inset 0 0 0 8px #9aa3b5', overflow: 'hidden', opacity: frozen ? 1 : gridO}}>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 7}, (_, k) => <line key={k} x1={LX + k * CW} y1={30} x2={LX + k * CW} y2={H - 24} stroke="#c3c7cf" strokeWidth={2} />)}
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={24} y1={ry(i)} x2={W - 24} y2={ry(i)} stroke="#d3d6dc" strokeWidth={2} />)}
      </svg>
      {Array.from({length: 6}, (_, k) => (frozen || S.on('4.36s')) ? <div key={k} style={{position: 'absolute', left: LX + k * CW, top: 34, width: CW, textAlign: 'center', ...txt(26, 700, '#3a404d'), opacity: frozen ? 1 : S.lin('4.36s', 8, k * 2)}}>month {k + 1}</div> : null)}
      {ROWS.map((r, i) => {
        const on = frozen ? 1 : S.on(barK[i]) ? S.ease(barK[i], 22) : 0;
        if (on <= 0) return null;
        const x = LX + r.a * CW + 8, w = (r.b - r.a) * CW - 16;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 30, top: ry(i) + 18, ...txt(30, 800, '#23272f'), opacity: Math.min(1, on * 2)}}>{r.t}</div>
            <div style={{position: 'absolute', left: x, top: ry(i) + 14, width: w * on, height: 48, background: r.c, opacity: 0.92, clipPath: 'polygon(0 0, 100% 0, calc(100% - 7px) 25%, 100% 50%, calc(100% - 7px) 75%, 100% 100%, 0 100%)', boxShadow: '0 3px 0 rgba(0,0,0,0.15)'}}>
              <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0 2px, transparent 2px 9px)'}} />
            </div>
            {i === 2 && on > 0.9 ? <div style={{position: 'absolute', left: x, top: ry(i) + 70, ...txt(26, 600, '#23272f')}}>flowchart · code · trials somewhere new</div> : null}
            {i === 3 && on > 0.9 ? <div style={{position: 'absolute', left: LX + 2 * CW, top: ry(i) + 70, width: (r.b - 2) * CW - 10, textAlign: 'right', ...txt(26, 600, '#23272f')}}>readings and position → handheld</div> : null}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: LX + 8, top: ry(0) + 76, display: 'flex', gap: 10}}>
        {subs.map(([k, t], j) => (frozen || S.on(k)) ? <div key={j} style={{opacity: frozen ? 1 : S.lin(k, 6), transform: `translateY(${frozen ? 0 : (1 - S.ease(k, 8)) * -14}px)`, padding: '4px 12px', borderRadius: 8, background: '#ffffff', border: '2px solid #b39dff', ...txt(24, 700, '#3a2f6b')}}>{t}</div> : null)}
      </div>
      {spare > 0 ? (
        <div style={{position: 'absolute', left: LX + 5 * CW + CW * 0.45, top: ry(3) + 8, width: CW * 0.55 - 8, height: 60, opacity: spare, background: 'repeating-linear-gradient(45deg, #ff6b6b 0 8px, rgba(255,107,107,0.2) 8px 16px)', border: '3px solid #ff6b6b', borderRadius: 6}} />
      ) : null}
    </div>
  );
};
export const F07: React.FC = () => {
  const S = useS();
  const BX = 110, BY = 250, BW = 1700, BH = 640;
  const turn = S.on('29.76s') ? clamp01((S.f - S.at('29.76s')) / (S.at('31.17s') - S.at('29.76s'))) : 0;
  const tE = turn * turn * (3 - 2 * turn);
  const spread = S.on('31.17s') ? S.ease('31.17s', 22, 4) : 0;
  const spare = S.on('33.92s') ? S.ease('33.92s', 12) : 0;
  const settle = S.on('35.76s') ? S.ease('35.76s', 16) : 0;
  const tiltL = (1 - settle) * -2.5 * spread, tiltR = (1 - settle) * 2.5 * spread;
  // after the turn: the plan as the left page (scaled), the drawing as the right page
  const half = (BW - 40) / 2;
  const PTOP = 400;
  const sL = lerp(1, half / BW, spread);
  const fold = (t: number): [number, number] => [lerp(1.25, -0.45, t), lerp(1.25, -0.45, t)];
  const scaleR = lerp(1, 0.5 + 0.5 * settle, spread);
  return (
    <>
      <StopTags cur={0} at={-100} />
      <H color={C.violet} at="0.20s">Six months on a chart</H>
      <Illus at="6.64s" x={BX + BW - 230} y={BY - 52} t="illustrative timing" />
      {/* the page under: the rover's build drawing */}
      {turn > 0 ? (
        <div style={{position: 'absolute', left: lerp(BX, BX + half + 40, spread), top: lerp(BY, PTOP, spread), width: BW, height: BH, transformOrigin: '0 0', transform: `scale(${lerp(1, half / BW, spread) * (spread > 0 ? (0.9 + 0.1 * settle) / (0.9 + 0.1 * settle) : 1)}) rotate(${tiltR}deg)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#15233d', boxShadow: 'inset 0 0 0 8px #9aa3b5', backgroundImage: 'linear-gradient(rgba(106,169,255,0.14) 2px, transparent 2px), linear-gradient(90deg, rgba(106,169,255,0.14) 2px, transparent 2px)', backgroundSize: '50px 50px'}} />
          <svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0}}>
            <RoverSide x={BW / 2} y={BH / 2 - 20} s={2.7} blueprint c="#9cc4ff" sensors={[1, 1, 1, 1]} chip={1} radio={1} />
            <line x1={BW / 2 - 140 * 2.7} y1={BH - 90} x2={BW / 2 + 140 * 2.7} y2={BH - 90} stroke="#9cc4ff" strokeWidth={3} />
            <text x={BW / 2} y={BH - 104} textAnchor="middle" fill="#9cc4ff" fontFamily={MONO} fontSize={34}>wheelbase</text>
          </svg>
          <div style={{position: 'absolute', left: 40, top: 30, ...txt(40, 700, '#9cc4ff')}}>build drawing</div>
        </div>
      ) : null}
      {/* the plan as the left page after the turn */}
      {spread > 0 ? (
        <div style={{position: 'absolute', left: BX, top: lerp(BY, PTOP, spread), width: BW, height: BH, transformOrigin: '0 0', transform: `scale(${sL}) rotate(${tiltL}deg)`, opacity: spread}}>
          <Board S={S} W={BW} H={BH} spare={spare} frozen />
        </div>
      ) : null}
      {/* the whiteboard sheet, turning over (page-turn) */}
      {turn < 1 ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH}}>
          <Fx w={BW} h={BH} effects={turn > 0 ? [pageTurn({foldPosition: fold(tE), foldRadius: 80, backPageOpacity: 0.15, paperColor: '#dcd9d2'})] : []}>
            <Board S={S} W={BW} H={BH} />
          </Fx>
        </div>
      ) : null}
      {/* spiral binding at the top */}
      {S.on('3.72s') ? <div style={{position: 'absolute', left: BX + 60, top: BY - 18, display: 'flex', gap: 46, opacity: S.lin('3.72s', 12) * (1 - spread)}}>{Array.from({length: 30}, (_, k) => <div key={k} style={{width: 12, height: 36, borderRadius: 6, border: `3px solid ${C.slate}`}} />)}</div> : null}
      <Lbl at="29.76s" x={960} width={1400} center y={BY + BH + 30} s={36} w={700} c={C.text} out="33.92s">a robot is a project before it's a machine</Lbl>
      {spare > 0 ? <Lbl at="33.92s" x={BX} y={PTOP + BH * half / BW + 24} s={30} w={700} c={C.red}>time for things going wrong</Lbl> : null}
      <Lbl at="35.76s" x={960} width={1400} center y={PTOP + BH * half / BW + 110} s={36} w={700} c={C.green}>the plan matters as much as the parts</Lbl>
      {void scaleR}
    </>
  );
};
