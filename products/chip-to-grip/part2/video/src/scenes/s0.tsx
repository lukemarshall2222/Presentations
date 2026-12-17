// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg} from '../kit';
import {Illus} from '../fx';
import {AMB, BLU, LIL, RED, BODY, DIM, TXT, INK, lerp, clamp01, mix, fin, fez, fout, Lbl, Loop, Figure, arm, Icon, Pulse, DrawLine, P, along, txt} from '../motifs';

/** The hot plate (local): a slab with a glowing top, centred at x, top y. */
const Plate: React.FC<{x: number; y: number; w?: number; glow: number; o?: number}> = ({x, y, w = 420, glow, o = 1}) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y} width={w} height={34} rx={8} fill="#2a2f3a" stroke={BODY} strokeWidth={3} />
    <rect x={x - w / 2 + 14} y={y - 6} width={w - 28} height={10} rx={5} fill={mix('#3a404c', RED, glow)} />
    {glow > 0 ? <rect x={x - w / 2 + 6} y={y - 18} width={w - 12} height={30} rx={14} fill={RED} opacity={0.18 * glow} /> : null}
    <rect x={x - w / 2 + 30} y={y + 34} width={w - 60} height={30} rx={4} fill="#20242c" stroke={BODY} strokeWidth={2.5} />
  </g>
);

/** Cross-section of the spinal cord: a pale oval with its grey butterfly. */
const Cord: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o}>
    <ellipse cx={x} cy={y} rx={112} ry={84} fill={rgba(BODY, 0.08)} stroke={BODY} strokeWidth={3} />
    <path d={`M${x},${y - 10} C${x - 20},${y - 60} ${x - 70},${y - 60} ${x - 62},${y - 30} C${x - 56},${y - 10} ${x - 30},${y - 6} ${x - 24},${y} C${x - 30},${y + 8} ${x - 70},${y + 20} ${x - 60},${y + 50} C${x - 50},${y + 70} ${x - 14},${y + 36} ${x},${y + 10}
      C${x + 14},${y + 36} ${x + 50},${y + 70} ${x + 60},${y + 50} C${x + 70},${y + 20} ${x + 30},${y + 8} ${x + 24},${y} C${x + 30},${y - 6} ${x + 56},${y - 10} ${x + 62},${y - 30} C${x + 70},${y - 60} ${x + 20},${y - 60} ${x},${y - 10} Z`}
      fill={rgba(BODY, 0.28)} stroke={BODY} strokeWidth={2} />
    <circle cx={x} cy={y} r={5} fill={INK} stroke={BODY} strokeWidth={2} />
  </g>
);

// ---------------------------------------------------------------- S0-1
export const F01: React.FC = () => {
  const S = useS();
  const SH: P = [1140, 330];
  const lower = S.ease(0, 14);
  const swing = fez(S, '14.80s', 22);
  const a2 = lerp(152, 165, lower) + 52 * swing;
  const k = fez(S, '13.28s', 16);
  const A = arm(SH, 120, a2, {k, side: -1});
  const CX = 1440, CY = 590;
  const anat = 1 - 0.7 * fez(S, '16.88s', 24);
  const heat = fin(S, '0.40s', 14);
  // the sensory fibre: fingertip up the arm to the cord
  const sens: P[] = [A.tip, A.pa, A.wr, A.el, [SH[0] + 20, SH[1] + 30], [CX - 112, CY - 10]];
  const sensP = fez(S, '4.24s', 40);
  const pulse1 = S.on('6.60s') ? clamp01((S.f - S.at('6.60s')) / (S.at('8.32s') - S.at('6.60s'))) : 0;
  // the motor fibre: cord back to the biceps
  const bm: P = [(A.b0[0] + A.b1[0]) / 2, (A.b0[1] + A.b1[1]) / 2];
  const mot: P[] = [[CX - 100, CY + 30], [CX - 230, CY + 20], [1180, 520], bm];
  const motP = fez(S, '11.92s', 22);
  const pulse2 = S.on('11.92s', 8) ? clamp01((S.f - S.at('11.92s', 8)) / 34) : 0;
  // the dotted path up to the brain
  const BR: P = [1660, 200];
  const flick = S.on('10.32s') ? Math.sin(Math.PI * clamp01(S.lin('10.32s', 12))) : 0;
  // the whole arc traced as one bright closed line
  const arc: P[] = [...sens, [CX - 100, CY + 30], [CX - 230, CY + 20], [1180, 520], bm, A.el, A.wr, A.pa, A.tip];
  const arcP = fez(S, '16.88s', 30);
  const arcO = fout(S, '18.40s', 14);
  const row = fez(S, '18.20s', 18);
  const show = [S.sp('18.96s'), S.sp('20.80s'), S.sp('23.28s')].map((v, i) => (S.on(['18.96s', '20.80s', '23.28s'][i]) ? v : 0));
  const caps = [fin(S, '19.84s'), fin(S, '21.84s'), fin(S, '24.40s')];
  return (
    <>
      <Svg>
        <g opacity={anat}>
          {[470, 505, 800, 835].map((x, i) => (
            <path key={x} d={`M${x},700 q-10,-24 0,-48 t0,-48 t0,-40`} fill="none" stroke={RED} strokeWidth={3.5} strokeLinecap="round" opacity={heat * (0.75 - 0.1 * (i % 2))} />
          ))}
          <Plate x={650} y={714} glow={heat} />
          <text x={650} y={812} fill={DIM} fontFamily={FONT} fontSize={26} fontWeight={600} textAnchor="middle">hot plate</text>
          {/* the brain, unlit for the whole slide */}
          {S.on('3.08s') ? (
            <g opacity={fin(S, '3.08s', 12)}>
              <Icon k="brain" x={BR[0]} y={BR[1]} s={150} c={DIM} w={3} />
              <path d={`M${CX},${CY - 84} L${CX},${330} Q${CX},${250} ${BR[0] - 80},${BR[1] + 20}`} fill="none" stroke={mix(DIM, TXT, flick)} strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round" opacity={0.7 + 0.3 * flick} />
            </g>
          ) : null}
          {S.on('4.24s') ? <Cord x={CX} y={CY} o={fin(S, '4.24s', 12)} /> : null}
          {S.on('4.24s') ? <text x={CX} y={CY + 130} fill={DIM} fontFamily={FONT} fontSize={28} fontWeight={600} textAnchor="middle" opacity={fin(S, '4.24s', 12)}>spinal cord</text> : null}
          <Figure d={A.d} c={BODY} sw={2.5} />
          <path d={A.bic} fill={k > 0 || S.on('11.92s') ? rgba(LIL, 0.35 * Math.max(k, motP)) : 'none'} stroke={mix(BODY, LIL, Math.max(k, motP))} strokeWidth={2.5} />
          <DrawLine pts={sens} p={sensP} c={AMB} w={3.5} />
          <DrawLine pts={mot} p={motP} c={LIL} w={3.5} />
          <Pulse pts={sens} t={pulse1} />
          <Pulse pts={mot} t={pulse2} c={LIL} />
        </g>
        <DrawLine pts={arc} p={arcP} o={arcO} c="#fff1d0" w={6} glow />
        {row > 0 ? <line x1={960 - 570 * row} y1={908} x2={960 + 570 * row} y2={908} stroke="#fff1d0" strokeWidth={5} strokeLinecap="round" opacity={(1 - show[0]) * 0.9} /> : null}
      </Svg>
      {S.on('11.00s') ? <Lbl x={BR[0]} y={BR[1] + 90} at="11.00s" s={28} c={DIM} it anchor="c" o={anat > 0.5 ? 1 : 0.6}>not in this loop</Lbl> : null}
      <Loop x={390} y={860} bw={300} bh={96} gap={120} show={show} caps={caps} glow={[0, 0, 0]} s={36} />
      <Illus x={1640} y={970} at="4.24s" />
    </>
  );
};

// ---------------------------------------------------------------- S0-2
export const F02: React.FC = () => {
  const S = useS();
  const loopO = fout(S, '4.16s', 14);
  const pulseBox = (i: number) => {
    const t = S.f - S.at('1.36s') - i * 7;
    return t > 0 && t < 16 ? Math.sin((Math.PI * t) / 16) : 0;
  };
  const two = fez(S, '3.76s', 12);
  const lift = fez(S, '4.16s', 22);
  const tY = lerp(430, 130, lift), tS = lerp(120, 86, lift);
  // the nerve cell: endings at the left, a long fibre, a terminal on a strip of muscle
  const Y = 590;
  const cell = fez(S, '4.16s', 30);
  const fiber: P[] = [[470, Y], [1500, Y]];
  const ends = fin(S, '5.36s', 12);
  const fibB = fin(S, '18.00s', 12);
  const musL = fin(S, '12.24s', 12);
  const sq = (k: string) => (S.on(k) ? Math.sin(Math.PI * clamp01(S.lin(k, 14))) : 0);
  const contract = Math.max(sq('16.24s'), 0.6 * sq('18.64s'));
  const run: P[] = [[400, Y], [1560, Y]];
  const p1 = S.on('8.32s') ? 0.33 * S.ease('8.32s', 40) : 0;
  const p2 = S.on('18.00s') ? lerp(0.33, 1, clamp01(S.lin('18.00s', 18))) : p1;
  const pulseT = S.on('18.00s', 18) ? 0 : p2 > 0 ? Math.min(0.999, p2) : 0;
  const dend = (sx: number, sy: number) => [
    `M${sx},${sy} C${sx - 50},${sy - 30} ${sx - 90},${sy - 80} ${sx - 140},${sy - 110}`, `M${sx - 80},${sy - 60} C${sx - 110},${sy - 50} ${sx - 140},${sy - 50} ${sx - 170},${sy - 30}`,
    `M${sx},${sy} C${sx - 60},${sy + 10} ${sx - 110},${sy + 5} ${sx - 170},${sy + 20}`, `M${sx},${sy} C${sx - 40},${sy + 40} ${sx - 80},${sy + 90} ${sx - 130},${sy + 120}`,
    `M${sx - 75},${sy + 70} C${sx - 100},${sy + 70} ${sx - 130},${sy + 80} ${sx - 160},${sy + 70}`,
  ];
  const icons = [{k: 'sun', y: Y - 120}, {k: 'sound', y: Y}, {k: 'thermo', y: Y + 120}];
  return (
    <>
      {loopO > 0 ? (
        <div style={{opacity: loopO}}>
          <Loop x={390} y={700} show={[S.sp('0.08s'), S.sp('0.08s', 4), S.sp('0.08s', 8)]} caps={[0, 0, 0]} noCaps
            glow={[pulseBox(0) + 0.6 * two, pulseBox(1), pulseBox(2) + 0.6 * two]} o={[1, 1 - 0.6 * two, 1]} />
        </div>
      ) : null}
      {S.on('3.28s') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: tY, textAlign: 'center', opacity: fin(S, '3.28s', 12), transform: `scale(${0.94 + 0.06 * S.sp('3.28s')})`, ...txt(tS, 800, TXT)}}>Senses and Muscles</div>
      ) : null}
      {S.on('4.16s') ? (
        <Svg>
          <g opacity={cell}>
            {/* muscle strip */}
            <g transform={`translate(1660,${Y}) scale(${1 - 0.18 * contract},${1 + 0.12 * contract})`}>
              <rect x={-110} y={-80} width={220} height={160} rx={40} fill={rgba(LIL, 0.06 + 0.25 * musL)} stroke={mix(BODY, LIL, musL)} strokeWidth={3.5} />
              {[-60, -20, 20, 60].map(x => <line key={x} x1={x} y1={-64} x2={x} y2={64} stroke={mix(BODY, LIL, musL)} strokeWidth={2} opacity={0.6} />)}
            </g>
            {/* terminal */}
            {[-40, 0, 40].map(dy => <path key={dy} d={`M1500,${Y} Q1530,${Y + dy * 0.4} 1550,${Y + dy}`} fill="none" stroke={mix(BODY, BLU, fibB)} strokeWidth={4} strokeLinecap="round" />)}
            {[-40, 0, 40].map(dy => <circle key={'t' + dy} cx={1554} cy={Y + dy} r={7} fill={mix(BODY, BLU, fibB)} />)}
            {/* fibre */}
            <line x1={470} y1={Y} x2={lerp(470, 1500, cell)} y2={Y} stroke={mix(BODY, BLU, fibB)} strokeWidth={6} strokeLinecap="round" />
            {fibB > 0 ? <line x1={470} y1={Y} x2={1500} y2={Y} stroke={BLU} strokeWidth={22} opacity={0.15 * fibB} strokeLinecap="round" /> : null}
            {/* cell body and endings */}
            {dend(400, Y).map((d, i) => <path key={i} d={d} fill="none" stroke={mix(BODY, AMB, ends)} strokeWidth={4} strokeLinecap="round" />)}
            <circle cx={420} cy={Y} r={48} fill={rgba(mix(BODY, AMB, ends), 0.15)} stroke={mix(BODY, AMB, ends)} strokeWidth={4} />
            <circle cx={420} cy={Y} r={15} fill={mix(BODY, AMB, ends)} opacity={0.6} />
          </g>
          {S.on('7.68s') ? icons.map((ic, i) => {
            const p = S.ease('7.68s', 26, i * 4);
            const g = fout(S, '7.68s', 10, 30 + i * 4);
            return <Icon key={ic.k} k={ic.k} x={lerp(110, 250, p)} y={lerp(ic.y, Y + (ic.y - Y) * 0.4, p)} s={64} c={BODY} o={g} />;
          }) : null}
          <Pulse pts={run} t={pulseT} r={12} />
          {S.on('14.16s') ? null : null}
          {S.on('13.52s') ? <Icon k="motor" x={1590} y={Y + 150} s={70} c={LIL} o={fin(S, '13.52s')} /> : null}
          {S.on('14.16s') ? <Icon k="piston" x={1730} y={Y + 150} s={70} c={LIL} o={fin(S, '14.16s')} /> : null}
        </Svg>
      ) : null}
      <Lbl x={310} y={400} at="5.36s" s={38} w={800} c={AMB} anchor="c">1 · sensors</Lbl>
      <Lbl x={1660} y={400} at="12.24s" s={38} w={800} c={LIL} anchor="c">2 · actuators</Lbl>
      <Lbl x={985} y={500} at="18.00s" s={38} w={800} c={BLU} anchor="c">3 · the circuits in between</Lbl>
      {S.on('11.12s') ? (
        <div style={{position: 'absolute', left: 210, top: 780, width: 210, height: 150, opacity: fin(S, '11.12s'), transform: `translateY(${(1 - S.sp('11.12s')) * 20}px) rotate(-3deg)`, borderRadius: 10, background: '#e9e4da', boxShadow: '0 10px 30px rgba(0,0,0,0.4)', padding: '14px 18px', boxSizing: 'border-box'}}>
          <div style={{...txt(24, 800, '#2a2d34')}}>spec sheet</div>
          {[150, 120, 160, 100].map((w, i) => <div key={i} style={{height: 7, width: w, background: '#a7a39b', borderRadius: 4, marginTop: 13}} />)}
        </div>
      ) : null}
      <Illus x={1640} y={970} at="4.16s" />
    </>
  );
};
