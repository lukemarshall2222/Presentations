// Scenes for section 3: Smarter fingers (S3-1)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {PAPER, LIL, lerp, clamp01, mix, txt, Lbl, Tg, StopTags, Scoreboard, chain, ChainDraw, emgPath, burst, DrawLine, along, polyD} from '../motifs';

type P = [number, number];

// ---------------------------------------------------------------- S3-1 A loop in every finger
export const F14: React.FC = () => {
  const S = useS();
  const BASE: P = [560, 330];
  const nudge = S.on('23.24s') ? Math.sin(Math.PI * S.lin('23.24s', 16)) * 6 : 0;
  const fin = chain(BASE, 60 - nudge, [150, 120, 90], [0, 25 + nudge, 25]);
  const tip = fin.pts[3];
  const fO = S.on('4.72s') ? S.lin('4.72s', 12) : 0;
  // the egg: slips (6.72) and cracks (9.84), both reset
  const slip = S.on('6.72s') ? Math.sin(Math.PI * clamp01(S.lin('6.72s', 50))) : 0;
  const crack = S.on('9.84s') ? S.lin('9.84s', 10) * (1 - S.lin('11.60s', 10)) : 0;
  const EGG: P = [600 + slip * 110, 778 + slip * 20];
  // the plot
  const PX0 = 1000, PX1 = 1780, PY0 = 300, PY1 = 700;
  const py = (f: number) => lerp(PY1, PY0, f);
  const plotO = S.on('s1') ? S.lin('s1', 12) * (S.on('s3') ? 1 - S.lin('s3', 12) : 1) : 0;
  const zLow = S.on('6.72s') ? S.lin('6.72s', 10) : 0, zHi = S.on('9.84s') ? S.lin('9.84s', 10) : 0;
  const SP = 0.55;
  const curveP = S.on('14.24s') ? clamp01((S.f - S.at('14.24s')) / (S.at('15.88s') + 26 - S.at('14.24s'))) : 0;
  const fcurve = (u: number) => { // force over time: rise, a small overshoot, settle on the set point
    const k = u * 6;
    return SP * (1 - Math.exp(-k) * (Math.cos(k * 1.6) + 0.35 * Math.sin(k * 1.6)));
  };
  const NC = 120;
  const cPts: P[] = Array.from({length: Math.max(2, Math.round(NC * curveP))}, (_, i) => { const u = i / (NC - 1); return [lerp(PX0 + 20, PX1 - 20, u), py(fcurve(u * 1.0))] as P; });
  // the loop round the finger
  const loopO = S.on('17.36s') ? S.ease('17.36s', 16) : 0;
  const CMP: P = [290, 560];
  const loopPath: P[] = [[CMP[0], CMP[1] - 44], [CMP[0], 356], [420, 328], [BASE[0] - 16, 328], tip, [380, 808], [CMP[0], 780], [CMP[0], CMP[1] + 44]];
  const lap = S.on('25.04s') ? ((S.f - S.at('25.04s')) / 40) % 1 : -1;
  const every = S.on('18.56s') ? S.ease('18.56s', 14) * (S.on('s3') ? 1 - S.lin('s3', 12) : 1) : 0;
  const s3 = S.on('s3') ? 1 : 0;
  const pinch = S.on('34.16s') ? S.lin('34.16s', 8) : 0, wrap = S.on('35.44s') ? S.lin('35.44s', 8) : 0;
  return (
    <>
      <StopTags cur={2} at="0.00s" />
      <H color={C.blue} at="0.20s">A loop in every finger</H>
      <Svg>
        {fO > 0 ? (
          <g opacity={fO}>
            <g transform={`rotate(${slip * 18} ${EGG[0]} ${EGG[1]})`}>
              <ellipse cx={EGG[0]} cy={EGG[1]} rx={92} ry={110} fill={rgba(PAPER, 0.2)} stroke={PAPER} strokeWidth={4} />
              {crack > 0 ? <path d={`M${EGG[0] - 10},${EGG[1] - 108} l14,30 l-18,22 l16,26 l-10,24`} fill="none" stroke={C.red} strokeWidth={4} opacity={crack} /> : null}
            </g>
            <rect x={BASE[0] - 70} y={BASE[1] - 50} width={140} height={50} rx={14} fill={rgba(LIL, 0.3)} stroke={LIL} strokeWidth={3} />
            <ChainDraw pts={fin.pts} w={40} c={LIL} />
            {S.on('12.64s') ? <circle cx={tip[0]} cy={tip[1] - 4} r={16} fill={C.amber} opacity={S.lin('12.64s', 8)} /> : null}
          </g>
        ) : null}
        {loopO > 0 ? (
          <g opacity={loopO}>
            <rect x={200} y={300} width={220} height={56} rx={12} fill={rgba(LIL, 0.18)} stroke={LIL} strokeWidth={3} />
            <text x={310} y={338} textAnchor="middle" fill={LIL} fontFamily={FONT} fontWeight={700} fontSize={28}>joint angle</text>
            <rect x={200} y={780} width={180} height={56} rx={12} fill={rgba(C.amber, 0.18)} stroke={C.amber} strokeWidth={3} />
            <text x={290} y={818} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontWeight={700} fontSize={28}>feel</text>
            <rect x={60} y={532} width={130} height={56} rx={12} fill={rgba(C.green, 0.18)} stroke={C.green} strokeWidth={3} />
            <text x={125} y={570} textAnchor="middle" fill={C.green} fontFamily={FONT} fontWeight={700} fontSize={28}>want</text>
            <circle cx={CMP[0]} cy={CMP[1]} r={44} fill="#1f232b" stroke={C.text} strokeWidth={3} />
            <text x={CMP[0]} y={CMP[1] + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={36}>−</text>
            <Arrow x1={192} y1={560} x2={CMP[0] - 48} y2={560} at="17.36s" color={C.green} w={4} />
            <Arrow x1={CMP[0]} y1={CMP[1] - 48} x2={CMP[0]} y2={360} at="17.36s" d={3} color={C.text} w={4} />
            <Arrow x1={424} y1={328} x2={BASE[0] - 74} y2={328} at="17.36s" d={6} color={LIL} w={4} />
            <Arrow x1={tip[0] - 30} y1={tip[1] + 20} x2={384} y2={800} at="17.36s" d={9} color={C.amber} w={4} bend={-40} />
            <Arrow x1={CMP[0]} y1={776} x2={CMP[0]} y2={CMP[1] + 48} at="17.36s" d={12} color={C.amber} w={4} />
            {lap >= 0 ? (() => { const q = along(loopPath, lap); return <circle cx={q[0]} cy={q[1]} r={13} fill="#ffffff" />; })() : null}
          </g>
        ) : null}
        {/* the force plot */}
        {plotO > 0 ? (
          <g opacity={plotO}>
            {zLow > 0 ? <rect x={PX0} y={py(0.22)} width={PX1 - PX0} height={py(0) - py(0.22)} fill={rgba(C.red, 0.18 * zLow)} /> : null}
            {zHi > 0 ? <rect x={PX0} y={py(1)} width={PX1 - PX0} height={py(0.82) - py(1)} fill={rgba(C.red, 0.18 * zHi)} /> : null}
            <line x1={PX0} y1={PY1} x2={PX1} y2={PY1} stroke={C.slate} strokeWidth={3} />
            <line x1={PX0} y1={PY0} x2={PX0} y2={PY1} stroke={C.slate} strokeWidth={3} />
            {S.on('14.24s') ? <line x1={PX0} y1={py(SP)} x2={PX1} y2={py(SP)} stroke={C.green} strokeWidth={4} strokeDasharray="14 8" opacity={S.lin('14.24s', 8)} /> : null}
            {curveP > 0 ? <path d={polyD(cPts)} fill="none" stroke={C.amber} strokeWidth={5} /> : null}
          </g>
        ) : null}
        {/* small hand icon: a loop on every finger */}
        {every > 0 ? (
          <g opacity={every}>
            <rect x={1040} y={860} width={190} height={110} rx={26} fill={rgba(LIL, 0.25)} stroke={LIL} strokeWidth={3} />
            {[0, 1, 2, 3].map(k => <g key={k}><rect x={1048 + k * 46} y={740} width={36} height={130} rx={18} fill={rgba(LIL, 0.3)} stroke={LIL} strokeWidth={3} /><circle cx={1066 + k * 46} cy={730} r={20} fill="none" stroke={C.green} strokeWidth={4} /><polygon points={`${1086 + k * 46},${730} ${1080 + k * 46},${718} ${1093 + k * 46},${720}`} fill={C.green} /></g>)}
            <rect x={1220} y={880} width={34} height={90} rx={17} transform="rotate(-30 1237 925)" fill={rgba(LIL, 0.3)} stroke={LIL} strokeWidth={3} />
          </g>
        ) : null}
        {/* s3: EMG says when; the phone says which */}
        {s3 ? (
          <g opacity={S.lin('26.96s', 10)}>
            <path d={emgPath(1000, 400, 760, 60, burst(0.35, 0.75), 'f14', 220, 1, 0.05)} fill="none" stroke={C.amber} strokeWidth={3} />
          </g>
        ) : null}
        {s3 && S.on('30.36s') ? (
          <g opacity={S.lin('30.36s', 10)}>
            <rect x={1000} y={490} width={300} height={500} rx={34} fill="#1d2129" stroke={PAPER} strokeWidth={4} />
            {Array.from({length: 16}, (_, k) => {
              const r = Math.floor(k / 4), c = k % 4, x = 1024 + c * 66, y = 560 + r * 66;
              const lit = k === 1 ? pinch : k === 6 ? wrap : 0;
              return (
                <g key={k}>
                  <rect x={x} y={y} width={56} height={56} rx={10} fill={lit ? rgba(C.blue, 0.2 + 0.5 * lit) : '#262b35'} stroke={lit ? C.blue : rgba(PAPER, 0.4)} strokeWidth={2} />
                  <circle cx={x + 28} cy={y + 30} r={8 + (k * 7) % 9} fill="none" stroke={rgba(PAPER, 0.6)} strokeWidth={2} />
                </g>
              );
            })}
            <text x={1150} y={940} textAnchor="middle" fill={PAPER} fontFamily={FONT} fontWeight={600} fontSize={24}>16 grasp types</text>
          </g>
        ) : null}
      </Svg>
      {plotO > 0 ? (
        <div style={{opacity: plotO}}>
          <div style={{position: 'absolute', left: PX1 - 90, top: PY1 + 14, ...txt(24, 600, C.dim)}}>time →</div>
          <div style={{position: 'absolute', left: PX0 + 12, top: PY0 - 2, ...txt(24, 600, C.dim)}}>force</div>
          <Lbl at="6.72s" x={PX1 - 120} y={py(0.13) - 18} s={28} w={700} c={C.red}>slips</Lbl>
          <Lbl at="9.84s" x={PX1 - 140} y={py(0.92) - 18} s={28} w={700} c={C.red}>cracks</Lbl>
          <Lbl at="14.24s" x={PX1 - 150} y={py(SP) - 46} s={28} w={700} c={C.green}>target</Lbl>
          <Illus at="s1" x={PX0 + 120} y={PY0 - 4} />
        </div>
      ) : null}
      <Lbl at="19.96s" x={CMP[0] + 60} y={CMP[1] - 20} s={30} w={700} c={C.text} mono>want − feel</Lbl>
      <Lbl at="17.36s" x={700} y={440} s={30} w={700} c={C.blue}>PID loop</Lbl>
      <Lbl at="25.04s" x={700} y={484} s={26} w={600} c={C.dim} it>over and over</Lbl>
      {every > 0 ? <div style={{position: 'absolute', left: 1280, top: 760, opacity: every, ...txt(28, 700, C.text)}}>a loop in<br />every finger</div> : null}
      {s3 ? <Lbl at="26.96s" x={1000} y={300} s={28} w={700} c={C.amber}>one EMG channel</Lbl> : null}
      {s3 ? <In at="26.96s" d={8} x={1440} y={290} from="pop"><Tg c={C.amber} s={28}>when</Tg></In> : null}
      {s3 ? <Illus at="30.36s" x={1000} y={455} t="sketch" /> : null}
      <Lbl at="30.36s" x={1330} y={500} s={28} w={700} c={C.text}>a phone app: which grasp</Lbl>
      <Lbl at="34.16s" x={1330} y={556} s={28} w={600} c={C.blue}>pinch · pen</Lbl>
      <Lbl at="35.44s" x={1330} y={604} s={28} w={600} c={C.blue}>wrap · ball</Lbl>
      <Scoreboard at="37.68s" fig="16 of 16" sub="grasp types working" line2="4 able-bodied volunteers · reported" />
    </>
  );
};
