// Scenes for section 3: Reading a spec sheet (S3-1 … S3-3)
import React from 'react';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, MONO, rgba, useS, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {AMB, BLU, LIL, RED, GRN, BODY, DIM, TXT, INK, SLATE, lerp, clamp01, mix, fin, fez, fout, Lbl, Icon, P, poly, Brk, Tx, Tick} from '../motifs';

// ---------------------------------------------------------------- S3-1
const Board: React.FC<{x: number; y: number; r: number; o?: number; bull?: number; sx?: number; sy?: number}> = ({x, y, r, o = 1, bull = 0, sx = 1, sy = 1}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${sx},${sy})`}>
    {[1, 0.8, 0.6, 0.4, 0.2].map((k, i) => <circle key={k} r={r * k} fill={i % 2 ? '#2c313c' : '#232730'} stroke={SLATE} strokeWidth={2.5 / Math.max(0.2, sy)} />)}
    <circle r={r * 0.09} fill={mix('#2c313c', GRN, bull)} stroke={mix(SLATE, GRN, bull)} strokeWidth={3} />
  </g>
);
const Dart: React.FC<{x: number; y: number; p: number; c?: string}> = ({x, y, p, c = AMB}) => (p <= 0 ? null : (
  <g transform={`translate(${x},${y - (1 - p) * 120})`} opacity={Math.min(1, p * 2)}>
    <circle r={11} fill={c} stroke={INK} strokeWidth={2} />
  </g>
));
export const F10: React.FC = () => {
  const S = useS();
  const B1: P = [480, 560], B2: P = [1360, 560], R = 220;
  const board = fin(S, '4.40s', 14);
  const bull = fin(S, '5.40s', 12);
  const tight: P[] = [[96, -82], [114, -70], [104, -100], [84, -96], [118, -90]];
  const scat: P[] = [[-120, -40], [80, 130], [130, -70], [-60, 120], [-30, -140]];
  const unroll = fez(S, '23.92s', 30);
  const b2O = fin(S, '18.48s', 12) * (1 - unroll);
  // the kPa scale
  const SY = 620, X0 = 250, PX = 1100; // px per kPa
  const sx = (v: number) => X0 + (v - 99.9) * PX;
  const bx = lerp(B1[0], sx(101.0), unroll), by = lerp(B1[1], SY, unroll);
  const readings: {v: number; at: string; dy: number}[] = [{v: 100.2, at: '30.32s', dy: 0}, {v: 100.3, at: '31.72s', dy: 0}, {v: 100.2, at: '33.00s', dy: -28}];
  return (
    <>
      <H color={AMB} at={0}>Accurate versus precise</H>
      <Svg>
        <Board x={bx} y={by} r={R} o={board * (1 - unroll)} bull={bull} sx={1 + 0.6 * unroll} sy={1 - 0.97 * unroll} />
        {/* board 1: tight cluster in the wrong place */}
        <g opacity={1 - unroll}>
          {S.on('7.48s') ? <line x1={B1[0]} y1={B1[1]} x2={B1[0] + 100 * S.ease('7.48s', 14)} y2={B1[1] - 88 * S.ease('7.48s', 14)} stroke={GRN} strokeWidth={5} strokeLinecap="round" /> : null}
          {S.on('11.12s') ? <circle cx={B1[0] + 103} cy={B1[1] - 88} r={42} fill="none" stroke={AMB} strokeWidth={3} strokeDasharray="7 7" opacity={fin(S, '11.12s')} /> : null}
          {tight.map(([dx, dy], i) => <Dart key={i} x={B1[0] + dx} y={B1[1] + dy} p={S.on('14.20s', i * 3) ? S.ease('14.20s', 8, i * 3) : 0} />)}
          {S.on('5.40s') ? <text x={B1[0]} y={B1[1] + R + 50} fill={GRN} fontFamily={FONT} fontWeight={700} fontSize={30} textAnchor="middle" opacity={bull}>true value in the middle</text> : null}
        </g>
        {/* board 2: scattered, centred */}
        {b2O > 0 ? (
          <g opacity={b2O}>
            <Board x={B2[0]} y={B2[1]} r={R} bull={1} />
            {scat.map(([dx, dy], i) => <Dart key={i} x={B2[0] + dx} y={B2[1] + dy} p={S.on('18.48s', i * 3) ? S.ease('18.48s', 8, i * 3) : 0} />)}
            {S.on('19.48s') ? <g opacity={fin(S, '19.48s')} stroke={TXT} strokeWidth={5} strokeLinecap="round"><line x1={B2[0] - 16} y1={B2[1] - 16} x2={B2[0] + 16} y2={B2[1] + 16} /><line x1={B2[0] + 16} y1={B2[1] - 16} x2={B2[0] - 16} y2={B2[1] + 16} /></g> : null}
            {S.on('19.48s') ? <text x={B2[0] + 30} y={B2[1] + 56} fill={TXT} fontFamily={FONT} fontWeight={600} fontSize={26} opacity={fin(S, '19.48s')}>average</text> : null}
          </g>
        ) : null}
        {/* the scale */}
        {unroll > 0 ? (
          <g opacity={unroll}>
            <line x1={X0 - 40} y1={SY} x2={sx(101.3)} y2={SY} stroke={SLATE} strokeWidth={4} />
            {[100.0, 100.5, 101.0].map(v => <g key={v}><line x1={sx(v)} y1={SY - 10} x2={sx(v)} y2={SY + 10} stroke={DIM} strokeWidth={3} /><text x={sx(v)} y={SY + 50} fill={DIM} fontFamily={MONO} fontSize={28} textAnchor="middle">{v.toFixed(1)}</text></g>)}
            <text x={sx(101.3) + 20} y={SY + 10} fill={DIM} fontFamily={MONO} fontSize={28}>kPa</text>
            <line x1={sx(101.0)} y1={SY - 60} x2={sx(101.0)} y2={SY + 20} stroke={GRN} strokeWidth={8} strokeLinecap="round" />
            {S.on('26.16s') ? <text x={sx(101.0)} y={SY - 80} fill={GRN} fontFamily={MONO} fontWeight={700} fontSize={36} textAnchor="middle" opacity={fin(S, '26.16s')}>101.0</text> : null}
          </g>
        ) : null}
        {readings.map((r, i) => {
          if (!S.on(r.at)) return null;
          const p = S.ease(r.at, 10);
          return <g key={i} transform={`translate(${sx(r.v)},${SY - 20 + r.dy - (1 - p) * 140})`} opacity={p}><path d="M0,0 L-12,-26 L12,-26 Z" fill={AMB} /><line x1={0} y1={-26} x2={0} y2={-60} stroke={AMB} strokeWidth={4} /></g>;
        })}
        {S.on('30.32s') ? <text x={sx(100.25)} y={SY + 100} fill={AMB} fontFamily={MONO} fontWeight={700} fontSize={30} textAnchor="middle" opacity={fin(S, '30.32s')}>100.2 · 100.3 · 100.2</text> : null}
        {S.on('35.52s') ? <Brk x1={sx(100.2) - 4} y1={SY - 110} x2={sx(100.3) + 4} y2={SY - 110} c={AMB} label="0.1" s={30} o={fin(S, '35.52s')} /> : null}
        {S.on('38.16s') ? <Brk x1={sx(100.23)} y1={SY + 150} x2={sx(101.0)} y2={SY + 150} c={RED} side={1} label={S.on('41.20s') ? 'error  ≈ 0.8 kPa' : '≈ 0.8 kPa'} s={34} o={fin(S, '38.16s')} /> : null}
      </Svg>
      {/* definitions and verdicts */}
      <div style={{opacity: 1 - unroll}}>
        <Lbl x={100} y={890} at="7.48s" s={34} w={700} c={GRN}>accuracy: <span style={{color: TXT, fontWeight: 500}}>how close to the truth</span></Lbl>
        <Lbl x={100} y={942} at="11.12s" s={34} w={700} c={AMB}>precision: <span style={{color: TXT, fontWeight: 500}}>how close to each other</span></Lbl>
        <Lbl x={900} y={890} at="16.24s" s={32} w={700} c={GRN}>✓ <span style={{color: TXT}}>precise</span></Lbl>
        <Lbl x={1100} y={890} at="17.52s" s={32} w={700} c={RED}>✗ <span style={{color: TXT}}>accurate</span></Lbl>
        <Lbl x={900} y={942} at="21.36s" s={32} w={700} c={GRN}>✓ <span style={{color: TXT}}>accurate on average</span></Lbl>
        <Lbl x={1300} y={942} at="22.60s" s={32} w={700} c={RED}>✗ <span style={{color: TXT}}>precise</span></Lbl>
        <Lbl x={790} y={890} at="16.24s" s={26} w={600} c={DIM}>left:</Lbl>
        <Lbl x={790} y={946} at="21.36s" s={26} w={600} c={DIM}>right:</Lbl>
      </div>
      {S.on('26.16s') ? <Illus x={1520} y={420} at="26.16s" t="for example: true value" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-2 (noiseDisplacement)
const O0: P = [260, 900], XW = 1180, YH = 620;
const pt = (u: number, v: number): P => [O0[0] + XW * u, O0[1] - YH * v];
const wob = (u: number) => 0.035 * Math.sin(2 * Math.PI * 2.3 * u) + 0.02 * Math.sin(2 * Math.PI * 5 * u);
const KNEE = 0.78;
export const F11: React.FC = () => {
  const S = useS();
  const ax = fez(S, '2.88s', 14), ay = fez(S, '4.40s', 14), ideal = fez(S, '7.68s', 20);
  const lift = fez(S, '14.32s', 12);
  // the effect window: 15.28–17.12 s; the stroke itself settles into its fixed wobble meanwhile
  const nOn = S.on('15.28s') && !S.on('17.12s');
  const np = S.on('15.28s') ? clamp01((S.f - S.at('15.28s')) / (S.at('17.12s') - S.at('15.28s'))) : 0;
  const strength = Math.max(0, 34 * Math.sin(Math.PI * np));
  const w = S.on('15.28s') ? clamp01(np * 1.4) : 0;
  const sat = fez(S, '27.44s', 20);
  const real = (u: number) => {
    const base = u + w * wob(u);
    if (u <= KNEE) return base;
    const flat = KNEE + w * wob(KNEE) + 0.02 * (1 - Math.exp(-(u - KNEE) * 30));
    return lerp(base, flat, sat);
  };
  const N = 160;
  const realPts: P[] = Array.from({length: N + 1}, (_, i) => { const u = i / N; return pt(u, real(u)); });
  // the widest gap
  let uMax = 0, gMax = 0;
  for (let i = 0; i <= 200; i++) { const u = (i / 200) * KNEE; if (Math.abs(wob(u)) > gMax) { gMax = Math.abs(wob(u)); uMax = u; } }
  // the zoom on the staircase
  const zIn = fez(S, '19.52s', 30), zOut = fez(S, '24.90s', 22);
  const z = 1 + 3.2 * zIn * (1 - zOut);
  const uZ = 0.42;
  const Zc = pt(uZ, real(uZ));
  const stair = fin(S, '21.04s', 10) * (1 - zOut);
  const STEP = 0.025;
  const stairPts: P[] = [];
  let prevQ: number | null = null;
  for (let i = 0; i <= 60; i++) {
    const u = 0.3 + (i / 60) * 0.24, q = Math.floor(real(u) / STEP) * STEP;
    if (prevQ !== null && q !== prevQ) stairPts.push(pt(u, prevQ));
    stairPts.push(pt(u, q));
    prevQ = q;
  }
  const scr = (p: P): P => [Zc[0] + (p[0] - Zc[0]) * z, Zc[1] + (p[1] - Zc[1]) * z];
  // one step's height, bracketed
  const uS = 0.43, qS = Math.floor(real(uS) / STEP) * STEP;
  const sA = scr(pt(uS + 0.012, qS)), sB = scr(pt(uS + 0.012, qS + STEP));
  // saturation marker
  const push = S.on('25.68s') ? S.ease('25.68s', S.at('29.60s') - S.at('25.68s')) : 0;
  const uIn = lerp(0.35, 0.98, push);
  const triP = S.on('12.64s') ? S.ease('12.64s', 30) : 0;
  const tu = lerp(0.12, 0.3, triP);
  const curveLayer = (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={poly(realPts)} fill="none" stroke={AMB} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" transform={`translate(0,${-14 * lift * (1 - w)})`} />
    </svg>
  );
  return (
    <>
      <H color={AMB} at={0}>One curve, five numbers</H>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${Zc[0]}px ${Zc[1]}px`}}>
        <Svg>
          <line x1={O0[0]} y1={O0[1]} x2={O0[0] + (XW + 40) * ax} y2={O0[1]} stroke={BODY} strokeWidth={4} />
          <line x1={O0[0]} y1={O0[1]} x2={O0[0]} y2={O0[1] - (YH + 40) * ay} stroke={BODY} strokeWidth={4} />
          {ideal > 0 ? <line x1={O0[0]} y1={O0[1]} x2={lerp(O0[0], pt(1, 1)[0], ideal)} y2={lerp(O0[1], pt(1, 1)[1], ideal)} stroke={GRN} strokeWidth={4} strokeDasharray="14 10" /> : null}
          {S.on('9.12s') && !S.on('s2') ? (() => {
            const a = pt(tu, tu), b = pt(tu + 0.16, tu), c = pt(tu + 0.16, tu + 0.16);
            return <g opacity={fin(S, '9.12s')}><path d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}`} fill="none" stroke={TXT} strokeWidth={4} /><text x={(a[0] + b[0]) / 2} y={a[1] + 36} fill={TXT} fontFamily={MONO} fontSize={26} textAnchor="middle">Δ input</text><text x={b[0] + 14} y={(b[1] + c[1]) / 2 + 8} fill={TXT} fontFamily={MONO} fontSize={26}>Δ output</text></g>;
          })() : null}
        </Svg>
        {S.on('14.32s') ? (
          <div style={{opacity: lift * (1 - 0.85 * stair)}}>
            {nOn && strength > 0.01 ? (
              <Fx x={0} y={0} w={1920} h={1080} effects={[noiseDisplacement({center: [0.42, 0.55], radius: 0.95, strength, seed: 3, grainSize: 46, passes: 6, feather: 0.4})]}>{curveLayer}</Fx>
            ) : curveLayer}
          </div>
        ) : null}
        {stair > 0 ? <Svg><path d={poly(stairPts)} fill="none" stroke={AMB} strokeWidth={3} opacity={stair} /></Svg> : null}
        <Svg>
          {S.on('17.12s') ? (() => {
            const a = pt(uMax, uMax), b = pt(uMax, real(uMax));
            return <g opacity={fin(S, '17.12s')}><line x1={a[0] - 30} y1={a[1]} x2={a[0] + 30} y2={a[1]} stroke={RED} strokeWidth={3} /><line x1={b[0] - 30} y1={b[1]} x2={b[0] + 30} y2={b[1]} stroke={RED} strokeWidth={3} /><line x1={a[0] + 16} y1={a[1]} x2={b[0] + 16} y2={b[1]} stroke={RED} strokeWidth={4} /></g>;
          })() : null}
          {S.on('25.68s') ? (() => {
            const xi = pt(uIn, 0)[0], yo = pt(0, real(Math.min(uIn, 1)))[1];
            return <g opacity={fin(S, '25.68s')}><path d={`M${xi},${O0[1] + 6} l-14,26 h28 z`} fill={BLU} /><path d={`M${O0[0] - 6},${yo} l-26,-14 v28 z`} fill={BLU} /><line x1={xi} y1={O0[1]} x2={xi} y2={yo} stroke={BLU} strokeWidth={2} strokeDasharray="6 8" /><line x1={O0[0]} y1={yo} x2={xi} y2={yo} stroke={BLU} strokeWidth={2} strokeDasharray="6 8" /></g>;
          })() : null}
          {S.on('31.44s') ? <Brk x1={O0[0]} y1={O0[1] + 70} x2={lerp(O0[0], pt(KNEE, 0)[0], S.ease('31.44s', 20))} y2={O0[1] + 70} c={GRN} side={1} label={S.on('33.92s') ? 'range' : undefined} s={34} mono={false} /> : null}
        </Svg>
      </div>
      {/* labels outside the camera */}
      <Lbl x={100} y={260} at="2.88s" s={30} w={600} c={DIM} o={1 - zIn * (1 - zOut)}>output ↑</Lbl>
      <Lbl x={1480} y={930} at="2.88s" s={30} w={600} c={DIM} o={1 - zIn * (1 - zOut)}>input →</Lbl>
      <div style={{opacity: 1 - zIn * (1 - zOut)}}>
        <Lbl x={1500} y={300} at="9.92s" s={38} w={800} c={TXT}>sensitivity</Lbl>
        <Lbl x={1500} y={352} at="12.64s" s={28} w={600} c={DIM} mono>Δ output / Δ input</Lbl>
        <Lbl x={1500} y={430} at="18.28s" s={38} w={800} c={RED}>linearity</Lbl>
        <Lbl x={1500} y={482} at="18.28s" s={26} w={500} c={DIM}>the biggest gap from the line</Lbl>
        <Lbl x={1500} y={560} at="24.48s" s={38} w={800} c={AMB}>resolution</Lbl>
        <Lbl x={1500} y={612} at="24.48s" s={26} w={500} c={DIM}>the smallest step</Lbl>
        <Lbl x={pt(0.88, 0)[0]} y={pt(0, KNEE)[1] - 130} at="29.92s" s={38} w={800} c={RED} anchor="c">saturation</Lbl>
      </div>
      {S.on('22.40s') && zOut < 1 ? (
        <Svg>
          <g opacity={fin(S, '22.40s') * (1 - zOut)}>
            <line x1={sA[0] + 30} y1={sA[1]} x2={sB[0] + 30} y2={sB[1]} stroke={TXT} strokeWidth={4} />
            <line x1={sA[0] + 16} y1={sA[1]} x2={sA[0] + 44} y2={sA[1]} stroke={TXT} strokeWidth={4} />
            <line x1={sB[0] + 16} y1={sB[1]} x2={sB[0] + 44} y2={sB[1]} stroke={TXT} strokeWidth={4} />
            {S.on('24.48s') ? <text x={sA[0] + 64} y={(sA[1] + sB[1]) / 2 + 12} fill={TXT} fontFamily={FONT} fontWeight={800} fontSize={40}>resolution</text> : null}
          </g>
        </Svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3
export const F12: React.FC = () => {
  const S = useS();
  const T0 = 4.64, X0 = 300, PXS = 230, LOW = 740, HIGH = 380; // the time axis: 170 px per second from the step
  const xT = (t: number) => X0 + 50 + (t - T0) * PXS;
  const resp = (t: number) => (t < 6.5 ? 0 : 0.97 * (1 - Math.exp(-(t - 6.5) / 0.62)));
  const yR = (r: number) => LOW - (HIGH - LOW) * -r;
  const now = (S.f + 2) / 30 - 0.2; // the recording's clock at this frame
  const plot = fin(S, '1.84s', 12);
  const step = fez(S, '4.64s', 6);
  const amberEnd = S.on('6.16s') ? Math.min(now, 10.4) : 0;
  const ambPts: P[] = [];
  if (S.on('6.16s')) for (let t = T0 - 0.3; t <= amberEnd; t += 0.05) ambPts.push([xT(t), yR(resp(t))]);
  const cross = 6.5 - 0.62 * Math.log(1 - 0.95 / 0.97);
  const mv = fez(S, '17.92s', 26);
  const gs = lerp(1, 0.62, mv), gx = lerp(0, 614, mv), gy = lerp(0, 213, mv);
  const full: P[] = []; for (let t = T0 - 0.3; t <= 10.4; t += 0.05) full.push([xT(t), yR(resp(t))]);
  const over = (k: string, dy: number, dx = 0) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 14);
    const pts = full.slice(0, Math.max(2, Math.round(full.length * p))).map(([x, y]) => [x + dx, y + dy] as P);
    return <path key={k} d={poly(pts)} fill="none" stroke={AMB} strokeWidth={4} opacity={0.85} />;
  };
  return (
    <>
      <H color={AMB} at={0}>How fast, and how repeatable</H>
      <Svg>
        <g transform={`translate(${gx},${gy}) scale(${gs})`} opacity={plot}>
          <line x1={X0} y1={820} x2={1720} y2={820} stroke={BODY} strokeWidth={4} />
          <line x1={X0} y1={820} x2={X0} y2={300} stroke={BODY} strokeWidth={4} />
          <text x={1720} y={866} fill={DIM} fontFamily={FONT} fontSize={28} fontWeight={600} textAnchor="end">time</text>
          <text x={X0 + 20} y={300} fill={GRN} fontFamily={FONT} fontSize={30} fontWeight={700}>temperature</text>
          <text x={X0 + 220} y={300} fill={AMB} fontFamily={FONT} fontSize={30} fontWeight={700}>reading</text>
          {/* the step input */}
          <path d={`M${X0},${LOW} H${xT(T0)} V${lerp(LOW, HIGH, step)} H${S.on('4.64s') ? xT(10.4) : xT(T0)}`} fill="none" stroke={GRN} strokeWidth={5} />
          {ambPts.length > 1 && !S.on('17.92s') ? <path d={poly(ambPts)} fill="none" stroke={AMB} strokeWidth={6} strokeLinejoin="round" /> : null}
          {S.on('17.92s') ? <path d={poly(full)} fill="none" stroke={AMB} strokeWidth={6} /> : null}
          {S.on('10.48s') ? <g opacity={fin(S, '10.48s')}><line x1={X0} y1={yR(0.95)} x2={xT(10.4)} y2={yR(0.95)} stroke={TXT} strokeWidth={2.5} strokeDasharray="10 8" /><text x={X0 + 12} y={yR(0.95) + 36} fill={TXT} fontFamily={MONO} fontSize={28}>95%</text></g> : null}
          {S.on('12.68s') ? <g opacity={fin(S, '12.68s')}><line x1={xT(cross)} y1={yR(0.95)} x2={xT(cross)} y2={790} stroke={DIM} strokeWidth={2} strokeDasharray="5 6" /><Brk x1={xT(T0)} y1={790} x2={xT(cross)} y2={790} c={TXT} label="response time" s={30} mono={false} /></g> : null}
          {S.on('14.80s') && !S.on('17.92s') ? (
            <g opacity={fin(S, '14.80s')}>
              <line x1={xT(5.5)} y1={330} x2={xT(5.5)} y2={820} stroke={BLU} strokeWidth={4} />
              <circle cx={xT(5.5)} cy={HIGH} r={9} fill={GRN} /><circle cx={xT(5.5)} cy={yR(resp(5.5))} r={9} fill={AMB} />
              {S.on('17.04s') ? <g opacity={fin(S, '17.04s')}><line x1={xT(5.5) + 16} y1={LOW} x2={xT(5.5) + 120} y2={LOW} stroke={GRN} strokeWidth={4} strokeDasharray="8 6" opacity={0.6} />
                <text x={xT(5.5) + 20} y={560} fill={TXT} fontFamily={FONT} fontSize={28} fontWeight={600}>what it reports:</text><text x={xT(5.5) + 20} y={598} fill={TXT} fontFamily={FONT} fontSize={28} fontWeight={600}>a moment ago</text></g> : null}
            </g>
          ) : null}
          {over('21.96s', 0)}{over('22.52s', 0)}
          {over('27.56s', -16, 10)}{over('28.24s', 14, -8)}{over('28.72s', -30, 18)}
        </g>
      </Svg>
      {/* the cards */}
      {S.on('17.92s') ? (
        <div style={{position: 'absolute', left: 100, top: 280, width: 640, height: 280, opacity: fin(S, '17.92s', 14), borderRadius: 20, border: `2.5px solid ${rgba(AMB, 0.6)}`, background: rgba(AMB, 0.06), padding: '22px 28px', boxSizing: 'border-box'}}>
          <div style={{...txt0(38, 800, AMB)}}>repeatability</div>
          <div style={{...txt0(28, 500, TXT), marginTop: 10}}>same sensor, same conditions,<br />again and again: same answer?</div>
          <svg width={100} height={80} style={{position: 'absolute', right: 24, top: 18}}><Icon k="thermo" x={50} y={40} s={60} c={AMB} /></svg>
          {S.on('23.52s') ? <div style={{...txt0(32, 700, GRN), marginTop: 14, opacity: fin(S, '23.52s')}}>✓ repeatable</div> : null}
        </div>
      ) : null}
      {S.on('24.48s') ? (
        <div style={{position: 'absolute', left: 100, top: 600, width: 640, height: 300, opacity: fin(S, '24.48s', 14), borderRadius: 20, border: `2.5px solid ${rgba(AMB, 0.6)}`, background: rgba(AMB, 0.06), padding: '22px 28px', boxSizing: 'border-box'}}>
          <div style={{...txt0(38, 800, AMB)}}>reproducibility</div>
          <div style={{...txt0(28, 500, TXT), marginTop: 10}}>a different instrument, person or lab</div>
          <svg width={600} height={110} style={{position: 'absolute', left: 20, top: 160}}>
            {[{k: 'sensor', at: '27.56s', t: 'instrument'}, {k: 'hand', at: '28.24s', t: 'person'}, {k: 'building', at: '28.72s', t: 'lab'}].map((it, i) => S.on(it.at) ? (
              <g key={i} opacity={fin(S, it.at)}>
                {it.k === 'sensor' ? <Icon k="sound" x={80 + i * 190} y={40} s={60} c={BODY} /> : <Icon k={it.k} x={80 + i * 190} y={40} s={60} c={BODY} />}
                <text x={80 + i * 190} y={100} fill={DIM} fontFamily={FONT} fontSize={24} fontWeight={600} textAnchor="middle">{it.t}</text>
              </g>
            ) : null)}
          </svg>
        </div>
      ) : null}
    </>
  );
};
const txt0 = (s: number, w: number, c: string): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25});
