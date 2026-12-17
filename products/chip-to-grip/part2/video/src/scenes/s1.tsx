// Scenes for section 1: What a sensor does (S1-1 … S1-3)
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, rgba, useS, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {AMB, BLU, LIL, RED, GRN, BODY, DIM, TXT, INK, OIL, lerp, clamp01, mix, fin, fez, fout, Lbl, Figure, arm, Icon, Pulse, DrawLine, P, along, poly, txt, ChipG, Eye, Rover, Spring, Tx} from '../motifs';

// ---------------------------------------------------------------- S1-1
export const F03: React.FC = () => {
  const S = useS();
  const BX = 430, BY = 520, BW = 230, BH = 150, MY = BY + BH / 2; // the sensor box
  const wire = fin(S, '2.48s', 12);
  const icons: {k: string; at: string}[] = [{k: 'thermo', at: '7.24s'}, {k: 'sun', at: '7.92s'}, {k: 'weight', at: '9.12s'}, {k: 'sound', at: '10.00s'}, {k: 'finger', at: '10.92s'}];
  const meterO = fin(S, '13.12s', 10) * fout(S, 's2', 10);
  const needle = fez(S, '13.12s', 20, 4);
  const fork = fez(S, 's2', 18);
  const FX = 800, UY = 390, LY = 830; // fork point, upper and lower branch heights
  const TX0 = 1090, TW = 330;
  // the analog trace: any level, pupil with it
  const aT0 = S.at('16.08s'), aT1 = S.at('19.20s');
  const av = (f: number) => 0.5 + 0.32 * Math.sin((f - aT0) / 9) + 0.12 * Math.sin((f - aT0) / 4.1);
  const aP = clamp01((S.f - aT0) / (aT1 - aT0));
  const aN = Math.max(2, Math.round(60 * aP));
  const aPts: P[] = Array.from({length: aN}, (_, i) => {
    const f = aT0 + ((aT1 - aT0) * aP * i) / (aN - 1);
    return [TX0 + ((f - aT0) / (aT1 - aT0)) * TW, UY + 60 - 120 * av(f)];
  });
  const aNow = S.f < aT0 ? 0.5 : av(Math.min(S.f, aT1));
  // the digital trace: two levels, the lid snaps with it
  const dT0 = S.at('19.36s'), dT1 = S.at('23.00s');
  const flips = [S.at('19.36s', 18), S.at('19.36s', 34), S.at('21.76s'), S.at('22.32s')];
  const lvl = (f: number) => flips.filter(x => f >= x).length % 2; // 0 shut, 1 open
  const dP = clamp01((S.f - dT0) / (dT1 - dT0));
  const dPts: P[] = [];
  if (dP > 0) {
    const fEnd = dT0 + (dT1 - dT0) * dP;
    let f = dT0;
    const X = (f: number) => TX0 + ((f - dT0) / (dT1 - dT0)) * TW, Yd = (l: number) => LY + 50 - 100 * l;
    dPts.push([X(f), Yd(lvl(f))]);
    for (const x of flips) { if (x > fEnd) break; dPts.push([X(x), Yd(lvl(x - 1))], [X(x), Yd(lvl(x))]); f = x; }
    dPts.push([X(fEnd), Yd(lvl(fEnd))]);
  }
  const dNow = S.f < dT0 ? 0 : lvl(S.f);
  const into = fez(S, '23.24s', 20);
  const CHX = 1690, CHY = (UY + LY) / 2;
  const upB: P[] = [[TX0 + TW + 10, UY], [TX0 + TW + 110, UY], [CHX - 80, CHY - 40]];
  const loB: P[] = [[TX0 + TW + 10, LY], [TX0 + TW + 110, LY], [CHX - 80, CHY + 40]];
  const pT = S.on('25.12s') ? clamp01(S.lin('25.12s', 16)) : 0;
  const lit = S.on('25.12s', 16) ? fin(S, '25.12s', 6, 14) : 0;
  return (
    <>
      <H color={AMB} at={0}>From the world to a signal</H>
      <Svg>
        {/* the sensor box, its input port and its wire */}
        <g opacity={fin(S, '0.16s', 12)}>
          <rect x={BX} y={BY} width={BW} height={BH} rx={20} fill={rgba(AMB, 0.14)} stroke={AMB} strokeWidth={4} />
          <text x={BX + BW / 2} y={MY + 13} fill={AMB} fontFamily={FONT} fontWeight={800} fontSize={38} textAnchor="middle">sensor</text>
          <circle cx={BX} cy={MY} r={22} fill={INK} stroke={AMB} strokeWidth={4} strokeDasharray="6 6" />
          <line x1={BX + BW} y1={MY} x2={FX} y2={MY} stroke={mix(DIM, AMB, wire)} strokeWidth={5} />
          {wire > 0 ? <line x1={BX + BW} y1={MY} x2={FX} y2={MY} stroke={AMB} strokeWidth={16} opacity={0.18 * wire} /> : null}
        </g>
        {/* the measurands arrive and are absorbed */}
        {icons.map((ic, i) => {
          if (!S.on(ic.at)) return null;
          const p = S.ease(ic.at, 16);
          const gone = S.lin(ic.at, 8, 16);
          return <Icon key={ic.k} k={ic.k} x={lerp(150, BX - 10, p)} y={MY} s={lerp(80, 30, gone)} c={BODY} o={1 - gone} />;
        })}
        {/* the meter */}
        {meterO > 0 ? (
          <g opacity={meterO}>
            <line x1={680} y1={MY} x2={680} y2={MY - 110} stroke={DIM} strokeWidth={3} strokeDasharray="5 6" />
            <rect x={590} y={MY - 330} width={180} height={220} rx={18} fill={C.panel} stroke={BLU} strokeWidth={3} />
            <path d={`M615,${MY - 230} A65,65 0 0 1 745,${MY - 230}`} fill="none" stroke={DIM} strokeWidth={3} />
            <line x1={680} y1={MY - 230} x2={680 + 58 * Math.cos(Math.PI * (1 - 0.15 - 0.55 * needle))} y2={MY - 230 - 58 * Math.sin(Math.PI * (1 - 0.15 - 0.55 * needle))} stroke={AMB} strokeWidth={5} strokeLinecap="round" />
            <text x={680} y={MY - 180} fill={TXT} fontFamily={MONO} fontWeight={700} fontSize={34} textAnchor="middle">V</text>
            {S.on('14.20s') ? <text x={680} y={MY - 132} fill={AMB} fontFamily={MONO} fontWeight={700} fontSize={34} textAnchor="middle" opacity={fin(S, '14.20s')}>A</text> : null}
          </g>
        ) : null}
        {/* the fork */}
        {fork > 0 ? (
          <g opacity={fork}>
            <path d={`M${FX},${MY} C${FX + 60},${MY} ${FX + 30},${UY} ${FX + 100},${UY}`} fill="none" stroke={AMB} strokeWidth={5} />
            <path d={`M${FX},${MY} C${FX + 60},${MY} ${FX + 30},${LY} ${FX + 100},${LY}`} fill="none" stroke={AMB} strokeWidth={5} />
          </g>
        ) : null}
        {S.on('16.08s') ? (
          <g opacity={fin(S, '16.08s', 10)}>
            <Eye x={985} y={UY} s={78} pr={0.3 + 0.6 * aNow} />
            {S.on('18.40s') ? [UY - 60, UY + 60].map(y => <line key={y} x1={TX0 - 10} y1={y} x2={TX0 + TW + 10} y2={y} stroke={DIM} strokeWidth={2.5} strokeDasharray="8 8" opacity={fin(S, '18.40s')} />) : null}
            <path d={poly(aPts)} fill="none" stroke={AMB} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
          </g>
        ) : null}
        {S.on('19.36s') ? (
          <g opacity={fin(S, '19.36s', 10)}>
            <Eye x={985} y={LY} s={78} pr={0.45} lid={dNow ? 0 : 1} />
            {dPts.length > 1 ? <path d={poly(dPts)} fill="none" stroke={AMB} strokeWidth={5} strokeLinejoin="round" /> : null}
            {S.on('21.76s') ? <text x={TX0 + TW + 40} y={LY - 36} fill={TXT} fontFamily={MONO} fontWeight={700} fontSize={36} opacity={S.on('22.32s') ? 0.4 : 1}>1</text> : null}
            {S.on('22.32s') ? <text x={TX0 + TW + 40} y={LY + 64} fill={TXT} fontFamily={MONO} fontWeight={700} fontSize={36}>0</text> : null}
          </g>
        ) : null}
        {into > 0 ? (
          <g opacity={into}>
            <DrawLine pts={upB} p={into} c={AMB} w={4} />
            <DrawLine pts={loB} p={into} c={AMB} w={4} />
            <ChipG x={CHX} y={CHY} s={130} lit={lit} label="controller" />
          </g>
        ) : null}
        <Pulse pts={upB} t={pT} /><Pulse pts={loB} t={pT} />
      </Svg>
      <Lbl x={BX - 10} y={BY - 70} at="5.76s" s={34} w={700} c={BODY} it anchor="c">measurand</Lbl>
      <Lbl x={1010} y={UY - 120} at="16.08s" s={34} w={800} c={AMB}>analog <span style={{color: DIM, fontWeight: 500, fontSize: 28}}>any value in its range</span></Lbl>
      <Lbl x={1010} y={LY - 140} at="19.36s" s={34} w={800} c={AMB}>digital <span style={{color: DIM, fontWeight: 500, fontSize: 28}}>fixed levels</span></Lbl>
      <Illus x={1640} y={970} at="16.08s" />
    </>
  );
};

// ---------------------------------------------------------------- S1-2
/** One of the three panels. */
const Panel: React.FC<{x: number; y: number; w: number; h: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, o = 1, children}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={22} fill={rgba('#262b35', 0.9)} stroke={rgba(AMB, 0.45)} strokeWidth={2.5} />
    {children}
  </g>
);
export const F04: React.FC = () => {
  const S = useS();
  const PY = 250, PH = 500, PW = 520, PX = [140, 700, 1260];
  const pan = fez(S, '0.40s', 16);
  const letters = [{t: 'R', at: '5.68s', small: 's1'}, {t: 'C', at: '6.76s', small: 's2'}, {t: 'L', at: '7.84s', small: 's3'}];
  // the push-in to the etched comb
  const push = fez(S, '20.96s', 40) * (1 - fez(S, '27.00s', 36));
  const zoom = 1 + 1.6 * push;
  const comb = clamp01((push - 0.55) / 0.35);
  // left: the light-dependent resistor
  const ldr = fin(S, 's1', 12);
  const light = fez(S, '11.68s', 24);
  const trk: P[] = [];
  for (let i = 0; i <= 8; i++) { const x = PX[0] + 110 + i * 38; const top = i % 2 === 0; trk.push([x, top ? PY + 200 : PY + 360], [x, top ? PY + 360 : PY + 200]); }
  const ndots = Math.round(lerp(4, 14, light));
  const tt = S.f - S.at('s1');
  const drift = (tt * lerp(0.0006, 0.004, light));
  // middle: the sprung plate
  const shake = S.on('17.04s') ? Math.sin((S.f - S.at('17.04s')) * 0.9) * Math.exp(-(S.f - S.at('17.04s')) / 14) : 0;
  const closer = fez(S, '18.24s', 18);
  const gap = lerp(150, 70, closer) + 26 * shake;
  const mx = PX[1] + PW / 2;
  const lp = mx - gap / 2 - 70, rp = mx + gap / 2;
  // right: the coil and the metal block
  const blk = fez(S, '29.52s', 30);
  const bend = fez(S, '31.16s', 16);
  const cx = PX[2] + 200, cy = PY + 280;
  const out = fez(S, '33.20s', 20);
  const vtr = fez(S, '35.12s', 24);
  const pulse = S.on('36.48s') ? clamp01(S.lin('36.48s', 18)) : 0;
  const CB = {x: 780, y: 840, w: 360, h: 110};
  return (
    <>
      <div style={{opacity: 1 - clamp01(push * 3)}}><H color={AMB} at={0}>Resistance, capacitance, inductance</H></div>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: `${mx}px ${PY + 280}px`}}>
        <Svg>
          {PX.map((x, i) => <Panel key={i} x={x} y={PY} w={PW} h={PH} o={pan} />)}
          {letters.map((l, i) => {
            if (!S.on(l.at)) return null;
            const sm = fez(S, l.small, 14);
            return <text key={l.t} x={lerp(PX[i] + PW / 2, PX[i] + 44, sm)} y={lerp(PY + 300, PY + 70, sm)} fill={AMB} fontFamily={MONO} fontWeight={700} fontSize={lerp(150, 52, sm)} textAnchor={sm > 0.5 ? 'start' : 'middle'} opacity={fin(S, l.at, 8)}>{l.t}</text>;
          })}
          {/* LDR */}
          {ldr > 0 ? (
            <g opacity={ldr}>
              <rect x={PX[0] + 80} y={PY + 170} width={364} height={220} rx={110} fill="#2a2420" stroke={BODY} strokeWidth={3} />
              <path d={poly(trk)} fill="none" stroke={mix('#8a6a40', OIL, light)} strokeWidth={9} strokeLinejoin="round" />
              {Array.from({length: ndots}, (_, k) => { const [x, y] = along(trk, ((k / ndots + drift) % 1 + 1) % 1); return <circle key={k} cx={x} cy={y} r={7} fill={AMB} />; })}
              <line x1={PX[0] + 60} y1={PY + 420} x2={PX[0] + 120} y2={PY + 420} stroke={BODY} strokeWidth={4} />
              <line x1={PX[0] + 400} y1={PY + 420} x2={PX[0] + 460} y2={PY + 420} stroke={BODY} strokeWidth={4} />
              {light > 0 ? [0, 1, 2, 3, 4].map(k => (
                <line key={k} x1={PX[0] + 90 + k * 90} y1={PY + 100} x2={PX[0] + 120 + k * 80} y2={lerp(PY + 100, PY + 180, light)} stroke={OIL} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
              )) : null}
              {S.on('13.20s') ? <text x={PX[0] + PW / 2} y={PY + 470} fill={AMB} fontFamily={MONO} fontWeight={700} fontSize={40} textAnchor="middle" opacity={fin(S, '13.20s')}>R ↓</text> : null}
              <text x={PX[0] + PW - 30} y={PY + 66} fill={DIM} fontFamily={FONT} fontWeight={600} fontSize={24} textAnchor="end">light-dependent resistor</text>
            </g>
          ) : null}
          {/* sprung plates */}
          {S.on('14.80s') ? (
            <g opacity={fin(S, '14.80s') * (1 - comb)} transform={`translate(${18 * shake},0)`}>
              <rect x={lp} y={PY + 150} width={16} height={260} rx={4} fill={BODY} />
              <rect x={rp} y={PY + 150} width={16} height={260} rx={4} fill={BODY} />
              <Spring x1={rp + 16} y1={PY + 280} x2={PX[1] + PW - 30} y2={PY + 280} n={6} r={18} />
              <line x1={PX[1] + PW - 30} y1={PY + 220} x2={PX[1] + PW - 30} y2={PY + 340} stroke={BODY} strokeWidth={6} />
              {Array.from({length: Math.round(lerp(5, 11, closer))}, (_, k) => {
                const y = PY + 165 + (230 * k) / Math.max(1, Math.round(lerp(5, 11, closer)) - 1);
                return <line key={k} x1={lp + 20} y1={y} x2={rp - 4} y2={y} stroke={AMB} strokeWidth={2.5} opacity={0.75} />;
              })}
              {S.on('19.84s') ? <text x={mx} y={PY + 470} fill={AMB} fontFamily={MONO} fontWeight={700} fontSize={40} textAnchor="middle" opacity={fin(S, '19.84s')}>C ↑</text> : null}
              <text x={PX[1] + PW - 30} y={PY + 66} fill={DIM} fontFamily={FONT} fontWeight={600} fontSize={24} textAnchor="end">plates, one on a spring</text>
            </g>
          ) : null}
          {comb > 0 ? (
            <g opacity={comb}>
              <rect x={PX[1] + 70} y={PY + 150} width={PW - 140} height={260} rx={10} fill="#3a3f4a" stroke={BODY} strokeWidth={2} />
              <rect x={PX[1] + 90} y={PY + 170} width={40} height={220} fill="#59606e" />
              <rect x={PX[1] + PW - 130} y={PY + 170} width={40} height={220} fill="#7a8292" />
              {Array.from({length: 7}, (_, k) => <rect key={'a' + k} x={PX[1] + 130} y={PY + 180 + k * 31} width={200} height={11} fill="#59606e" />)}
              {Array.from({length: 7}, (_, k) => <rect key={'b' + k} x={PX[1] + PW - 130 - 200 - 12 * shake} y={PY + 195 + k * 31} width={200} height={11} fill="#7a8292" />)}
            </g>
          ) : null}
          {/* coil and block */}
          {S.on('s3') ? (
            <g opacity={fin(S, 's3')}>
              {[-1, 1].map(sd => [70, 120, 170].map((r, k) => (
                <path key={sd + '-' + k} d={`M${cx - 60},${cy} C${cx - 60},${cy - sd * r} ${cx + 60 + 140 * bend * (k === 0 ? 0.6 : 1)},${cy - sd * r * lerp(1, 0.6, bend)} ${cx + 60 + 70 * bend},${cy}`} fill="none" stroke={AMB} strokeWidth={2.5} opacity={0.6} strokeDasharray="8 8" />
              )))}
              {Array.from({length: 6}, (_, k) => <ellipse key={k} cx={cx - 50 + k * 20} cy={cy} rx={11} ry={60} fill="none" stroke={OIL} strokeWidth={5} />)}
              <rect x={lerp(PX[2] + PW + 20, cx + 110, blk)} y={cy - 70} width={90} height={140} rx={8} fill="#6b7280" stroke={BODY} strokeWidth={3} opacity={blk > 0 ? 1 : 0} />
              {S.on('31.76s') ? <text x={PX[2] + PW / 2} y={PY + 470} fill={AMB} fontFamily={MONO} fontWeight={700} fontSize={40} textAnchor="middle" opacity={fin(S, '31.76s')}>L changes</text> : null}
              <text x={PX[2] + PW - 30} y={PY + 66} fill={DIM} fontFamily={FONT} fontWeight={600} fontSize={24} textAnchor="end">a coil, metal near it</text>
            </g>
          ) : null}
        </Svg>
      </div>
      {/* MEMS, over the push-in */}
      <Lbl x={960} y={870} at="23.04s" out="27.00s" s={64} w={800} c={TXT} anchor="c">MEMS</Lbl>
      <Lbl x={960} y={950} at="23.92s" out="27.00s" s={34} w={600} c={DIM} anchor="c">micro-electro-mechanical systems</Lbl>
      {/* the readout circuit */}
      {out > 0 ? (
        <Svg>
          <g opacity={out}>
            {PX.map((x, i) => <path key={i} d={`M${x + PW / 2},${PY + PH} C${x + PW / 2},${PY + PH + 50} ${CB.x + 90 + i * 90},${CB.y - 60} ${CB.x + 90 + i * 90},${CB.y}`} fill="none" stroke={AMB} strokeWidth={4} strokeDasharray={`${400 * out} 600`} />)}
            <rect x={CB.x} y={CB.y} width={CB.w} height={CB.h} rx={18} fill={rgba(BLU, 0.16)} stroke={BLU} strokeWidth={4} />
            <text x={CB.x + CB.w / 2} y={CB.y + 68} fill={BLU} fontFamily={FONT} fontWeight={800} fontSize={36} textAnchor="middle">small circuit</text>
          </g>
          {vtr > 0 ? <path d={poly(Array.from({length: 40}, (_, k) => [CB.x + CB.w + 10 + k * 9 * vtr, CB.y + 55 - 26 * Math.sin(k / 3)] as P))} fill="none" stroke={AMB} strokeWidth={4} /> : null}
          {vtr > 0 ? <text x={CB.x + CB.w + 190} y={CB.y + 140} fill={AMB} fontFamily={FONT} fontWeight={700} fontSize={28} textAnchor="middle" opacity={vtr}>voltage</text> : null}
          {S.on('35.12s') ? <ChipG x={1660} y={CB.y + 55} s={100} lit={S.on('36.48s', 16) ? fin(S, '36.48s', 6, 16) : 0} o={fin(S, '35.12s')} label="ctrl" /> : null}
          <Pulse pts={[[CB.x + CB.w + 360, CB.y + 55], [1600, CB.y + 55]]} t={pulse} />
        </Svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-3 (regionBlur)
export const F05: React.FC = () => {
  const S = useS();
  const roll = fez(S, '1.28s', 40);
  const wide = fez(S, '19.76s', 30);
  const slide = fez(S, 's3', 30);
  const rx = lerp(lerp(-300, 960, roll), 720, wide) - 230 * slide;
  const rs = lerp(1.6, 1.0, wide) * lerp(1, 0.82, slide);
  const ry = lerp(800, 760, wide);
  const wheel = (1 - roll) * -260 + (S.on('7.92s') ? 90 * S.ease('7.92s', 16) : 0);
  const tilt = S.on('12.64s') ? 5 * Math.sin(Math.PI * 2 * clamp01(S.lin('12.64s', 26))) : 0;
  const dots = fin(S, '2.56s', 10);
  // the blur: eyes shut 37.92 s, open again 39.60 s
  const shut = S.on('37.92s') && !S.on('39.60s', 10);
  const bl = (S.on('37.92s') ? S.ease('37.92s', 10) : 0) * (S.on('39.60s') ? 1 - S.lin('39.60s', 10) : 1);
  const labelsO = fout(S, 's3', 12);
  const inA = (k: string) => (S.on(k) ? 1 : 0);
  const room = (
    <Svg>
      <g opacity={1}>
        {/* the wall and the table edge */}
        {wide > 0 ? (
          <g transform={`translate(${rx},${ry}) scale(${rs})`} opacity={wide}>
            <rect x={-700} y={0} width={960} height={30} fill="#2a2f3a" stroke={BODY} strokeWidth={3} />
            <line x1={260} y1={0} x2={260} y2={200} stroke={S.on('25.60s') ? AMB : BODY} strokeWidth={S.on('25.60s') ? 8 : 3} />
            <rect x={640} y={-520} width={50} height={560} fill="#2a2f3a" stroke={BODY} strokeWidth={3} />
            <text x={665} y={80} fill={DIM} fontFamily={FONT} fontSize={30} fontWeight={600} textAnchor="middle">wall</text>
            <text x={60} y={78} fill={S.on('25.60s') ? AMB : DIM} fontFamily={FONT} fontSize={30} fontWeight={600} textAnchor="middle">table edge</text>
          </g>
        ) : null}
        <Rover x={rx} y={ry} s={rs} tilt={tilt} wheel={wheel} outline={fin(S, '5.24s', 14)} hl={{battery: S.on('10.48s') ? 1 : 0}}>
          {/* mounting dots */}
          {dots > 0 ? [[-150, -48], [-90, -112], [20, -198], [205, -120], [180, -64], [90, -196], [-160, -322]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="4 4" opacity={dots} />) : null}
          {/* inside: encoder, battery monitor, accelerometer — arrows point in */}
          {S.on('6.44s') ? <g opacity={fin(S, '6.44s')}><circle cx={-150} cy={-48} r={30} fill={rgba(AMB, 0.3)} stroke={AMB} strokeWidth={5} /><Arrow x1={-150} y1={-48} x2={-60} y2={-115} at="6.44s" color={LIL} w={5} dur={10} /></g> : null}
          {S.on('10.48s') ? <g opacity={fin(S, '10.48s')}><rect x={-120} y={-130} width={56} height={30} rx={5} fill={rgba(AMB, 0.3)} stroke={AMB} strokeWidth={4} /><Arrow x1={-64} y1={-115} x2={-10} y2={-110} at="10.48s" color={LIL} w={5} dur={10} /></g> : null}
          {S.on('11.28s') ? <g opacity={fin(S, '11.28s')}><rect x={0} y={-214} width={50} height={32} rx={5} fill={rgba(AMB, 0.3)} stroke={AMB} strokeWidth={4} /><Arrow x1={25} y1={-182} x2={25} y2={-120} at="11.28s" color={LIL} w={5} dur={10} /></g> : null}
          {/* outside: ultrasound, IR, gas, GPS, compass — arrows point out */}
          {S.on('20.72s') ? <g opacity={fin(S, '20.72s')}><rect x={204} y={-140} width={34} height={44} rx={5} fill={rgba(AMB, 0.3)} stroke={AMB} strokeWidth={4} /><Arrow x1={240} y1={-118} x2={630} y2={-118} at="20.72s" color={AMB} w={6} dur={16} /></g> : null}
          {S.on('23.52s') ? <g opacity={fin(S, '23.52s')}><rect x={160} y={-66} width={40} height={18} rx={4} fill={rgba(AMB, 0.3)} stroke={AMB} strokeWidth={4} /><Arrow x1={190} y1={-46} x2={250} y2={10} at="23.52s" color={AMB} w={6} dur={12} /></g> : null}
          {S.on('26.48s') ? <g opacity={fin(S, '26.48s')}><rect x={70} y={-210} width={40} height={28} rx={5} fill={rgba(AMB, 0.3)} stroke={AMB} strokeWidth={4} />
            {S.on('27.28s') ? <path d="M90,-215 c-14,-20 14,-30 0,-50 c-14,-20 14,-30 0,-50" fill="none" stroke={AMB} strokeWidth={4} strokeLinecap="round" strokeDasharray={`${130 * S.ease('27.28s', 16)} 200`} /> : null}</g> : null}
          {S.on('28.72s') ? <g opacity={fin(S, '28.72s')}><circle cx={-160} cy={-308} r={18} fill={rgba(AMB, 0.4)} stroke={AMB} strokeWidth={4} /><Arrow x1={-160} y1={-330} x2={-160} y2={-480} at="28.72s" color={AMB} w={6} dur={12} /></g> : null}
          {S.on('30.72s') ? <g opacity={fin(S, '30.72s')} transform="translate(-60,-226)"><circle r={26} fill={INK} stroke={AMB} strokeWidth={4} />
            <g transform={`rotate(${lerp(70, 0, S.ease('30.72s', 24, 6))})`}><path d="M0,-20 L6,0 L0,4 L-6,0 Z" fill={RED} /><path d="M0,20 L6,0 L0,-4 L-6,0 Z" fill={BODY} /></g>
            <text x={0} y={-36} fill={AMB} fontFamily={FONT} fontWeight={700} fontSize={22} textAnchor="middle">N</text></g> : null}
        </Rover>
      </g>
    </Svg>
  );
  // the arm, known with the eyes shut
  const A = arm([1450, 450], 98, 12, {sc: 0.72, side: -1});
  const armO = fin(S, 's3', 14);
  const lid = S.on('37.92s') ? (S.on('39.60s') ? 1 - S.ease('39.60s', 8) : S.ease('37.92s', 8)) : 0;
  return (
    <>
      <H color={AMB} at={0}>Inside and outside</H>
      <Fx x={0} y={0} w={1920} h={1080} effects={shut && bl > 0.001 ? [regionBlur({topLeft: [-0.05, -0.05], bottomRight: [0.66, 1.05], blurRadius: Math.max(0, Math.min(200, 26 * bl)), feather: 160, roundness: 0.3})] : []}>
        {room}
        <div style={{opacity: labelsO}}>
          <Lbl x={110} y={300} at="14.96s" s={40} w={800} c={LIL}>proprioceptive</Lbl>
          <Lbl x={110} y={354} at="16.48s" s={28} w={500} c={DIM} it>proprius: one's own</Lbl>
          <Lbl x={1810} y={300} at="33.44s" s={40} w={800} c={AMB} anchor="r">exteroceptive</Lbl>
        </div>
        {S.on('s3') ? <Lbl x={110} y={300} at="s3" d={10} s={30} w={700} c={DIM}>the room</Lbl> : null}
      </Fx>
      {armO > 0 ? (
        <Svg>
          <g opacity={armO} transform={`translate(${(1 - armO) * 60},0)`}>
            <Figure d={A.d} c={BODY} sw={2.5} />
            {[A.sh, A.el, A.wr].map(([x, y], i) => <Arrow key={i} x1={x + 90} y1={y - 40} x2={x + 26} y2={y - 10} at="s3" d={8 + i * 4} color={LIL} w={4} dur={10} />)}
            <Eye x={1520} y={290} s={80} pr={0.42} lid={lid} />
            {S.on('39.60s') ? <Arrow x1={1420} y1={290} x2={1060} y2={330} at="39.60s" d={4} color={AMB} w={6} dur={12} /> : null}
          </g>
        </Svg>
      ) : null}
      {S.on('37.92s') ? <Lbl x={1560} y={850} at="37.92s" s={30} w={600} c={BODY} it anchor="c" out="39.60s">eyes shut: you still know where it is</Lbl> : null}
      <Illus x={1640} y={970} at="s3" />
    </>
  );
};
