// Scenes for section 2: A tour of sensors (S2-1 … S2-4)
import React from 'react';
import {waves} from '@remotion/effects/waves';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, rgba, useS, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {AMB, BLU, LIL, RED, GRN, BODY, DIM, TXT, INK, OIL, SLATE, lerp, clamp01, mix, fin, fez, fout, Lbl, Icon, Pulse, DrawLine, P, along, poly, txt, ChipG, Rover, Spring, Brk, Tx} from '../motifs';

const WARM = C.orange;

// ---------------------------------------------------------------- S2-1
/** A plain grey walking figure with a soft warm halo. */
const Walker: React.FC<{x: number; y: number; ph: number; o?: number}> = ({x, y, ph, o = 1}) => {
  const sw = Math.sin(ph) * 24;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <circle r={92} cy={-10} fill={WARM} opacity={0.14} /><circle r={62} cy={-10} fill={WARM} opacity={0.14} />
      <g stroke={BODY} strokeWidth={6} strokeLinecap="round" fill="none">
        <circle cx={0} cy={-62} r={15} fill={INK} />
        <line x1={0} y1={-46} x2={0} y2={12} />
        <line x1={0} y1={-34} x2={Math.sin((sw * Math.PI) / 180) * 34} y2={-34 + 34 * Math.cos((sw * Math.PI) / 180)} />
        <line x1={0} y1={-34} x2={-Math.sin((sw * Math.PI) / 180) * 34} y2={-34 + 34 * Math.cos((sw * Math.PI) / 180)} />
        <line x1={0} y1={12} x2={Math.sin((sw * Math.PI) / 180) * 44} y2={12 + 44 * Math.cos((sw * Math.PI) / 180)} />
        <line x1={0} y1={12} x2={-Math.sin((sw * Math.PI) / 180) * 44} y2={12 + 44 * Math.cos((sw * Math.PI) / 180)} />
      </g>
    </g>
  );
};

export const F06: React.FC = () => {
  const S = useS();
  const pan = fez(S, '1.52s', 16);
  // active
  const EM: P = [300, 500], RC: P = [300, 640];
  const blockX = lerp(760, 560, fez(S, '8.80s', 30));
  const beamInv = fin(S, '5.04s', 10);
  const beamRed = fin(S, '5.68s', 10);
  const back = fez(S, '7.92s', 16);
  const close = fez(S, '10.96s', 16);
  const beamC = mix('#5a6070', '#ff7a7a', beamRed);
  const outPts: P[] = [EM, [blockX, (EM[1] + RC[1]) / 2]];
  const backPts: P[] = [[blockX, (EM[1] + RC[1]) / 2], RC];
  // passive
  const domeLift = fez(S, '16.40s', 20);
  const temp = S.on('16.40s', 10) ? fez(S, '16.40s', 70, 10) : 0; // rises, then holds from 20.16 s
  const plus = fin(S, '18.88s', 10) * (S.on('20.16s') ? 1 - S.lin('20.16s', 24) : 1);
  const two = fez(S, '21.44s', 14);
  const AX = 1140, BX = 1290, CY = 560;
  // the walker and the trace
  const wT0 = S.at('24.56s'), wT1 = S.at('29.76s');
  const px = (f: number) => lerp(1010, 1820, clamp01((f - wT0) / (wT1 - wT0)));
  const wA = (f: number) => (f < wT0 || f > wT1 ? 0 : Math.exp(-(((px(f) - 1250) / 130) ** 2)));
  const wB = (f: number) => (f < wT0 || f > wT1 ? 0 : Math.exp(-(((px(f) - 1560) / 130) ** 2)));
  const room = (f: number) => (f < S.at('30.64s') ? 0 : clamp01((f - S.at('30.64s')) / 30));
  const tr0 = S.at('24.56s'), tr1 = S.dur - 4;
  const TX0 = 1050, TX1 = 1780, TY = 830;
  const trN = Math.max(0, Math.min(140, Math.round(((S.f - tr0) / (tr1 - tr0)) * 140)));
  const trPts: P[] = Array.from({length: trN + 1}, (_, i) => { const f = tr0 + ((tr1 - tr0) * i) / 140; return [lerp(TX0, TX1, i / 140), TY - 80 * (wA(f) - wB(f))]; });
  const xAt = (k: string) => lerp(TX0, TX1, (S.at(k) - tr0) / (tr1 - tr0));
  const gA = Math.max(wA(S.f), 0.8 * room(S.f)), gB = Math.max(wB(S.f), 0.8 * room(S.f));
  const walking = S.on('24.56s') && !S.on('29.76s', 20);
  return (
    <>
      <H color={AMB} at={0}>Infrared, two ways</H>
      <Svg>
        {[[100, 'active'], [990, 'passive']].map(([x, t]) => (
          <g key={t as string} opacity={pan}>
            <rect x={x as number} y={240} width={830} height={760} rx={24} fill={rgba('#262b35', 0.7)} stroke={C.line} strokeWidth={2.5} />
            <text x={(x as number) + 34} y={296} fill={AMB} fontFamily={FONT} fontWeight={800} fontSize={38}>{t}</text>
          </g>
        ))}
        {/* active: emitter, receiver, a block */}
        {S.on('3.76s') ? (
          <g opacity={fin(S, '3.76s')}>
            <rect x={200} y={440} width={90} height={260} rx={14} fill={rgba(AMB, 0.14)} stroke={AMB} strokeWidth={4} />
            <circle cx={EM[0] - 10} cy={EM[1]} r={20} fill={INK} stroke={AMB} strokeWidth={4} />
            <circle cx={RC[0] - 10} cy={RC[1]} r={20} fill={INK} stroke={AMB} strokeWidth={4} />
            <text x={192} y={EM[1] + 8} fill={DIM} fontFamily={FONT} fontSize={22} fontWeight={600} textAnchor="end">emitter</text>
            <text x={192} y={RC[1] + 8} fill={DIM} fontFamily={FONT} fontSize={22} fontWeight={600} textAnchor="end">receiver</text>
            {/* the bar by the receiver */}
            <rect x={210} y={720} width={70} height={200} rx={8} fill="none" stroke={DIM} strokeWidth={2.5} />
            <rect x={216} y={914 - lerp(40, 180, close)} width={58} height={lerp(40, 180, close)} rx={5} fill={AMB} opacity={back} />
          </g>
        ) : null}
        {S.on('5.04s') ? (
          <g>
            <line x1={outPts[0][0] + 10} y1={outPts[0][1]} x2={lerp(EM[0] + 10, blockX, beamInv)} y2={lerp(EM[1], outPts[1][1], beamInv)} stroke={beamC} strokeWidth={beamRed ? 7 : 3} strokeDasharray={beamRed ? undefined : '6 10'} opacity={lerp(0.4, 0.85, beamRed)} strokeLinecap="round" />
            {back > 0 ? <line x1={blockX} y1={backPts[0][1]} x2={lerp(blockX, RC[0] + 10, back)} y2={lerp(backPts[0][1], RC[1], back)} stroke="#ff7a7a" strokeWidth={lerp(5, 14, close)} opacity={0.85} strokeLinecap="round" /> : null}
            {beamRed > 0 ? <text x={470} y={420} fill="#ff9a9a" fontFamily={FONT} fontWeight={600} fontSize={26} fontStyle="italic" opacity={beamRed} textAnchor="middle">infrared, drawn visible</text> : null}
          </g>
        ) : null}
        {S.on('7.92s') ? <rect x={blockX} y={470} width={90} height={200} rx={8} fill="#3a404c" stroke={BODY} strokeWidth={3} opacity={fin(S, '7.92s', 8)} /> : null}
        {/* passive */}
        {S.on('12.16s') ? (
          <g opacity={fin(S, '12.16s')}>
            {/* crystals and temperature bar */}
            <g opacity={domeLift}>
              {[AX, BX].map((x, i) => {
                const g = i ? gB : gA;
                const show = i === 0 ? 1 : two;
                return (
                  <g key={x} opacity={show}>
                    {g > 0.02 ? <rect x={x - 70} y={CY - 50} width={140} height={100} rx={16} fill={WARM} opacity={0.35 * g} /> : null}
                    <rect x={x - 50} y={CY - 30} width={100} height={60} rx={8} fill={rgba(AMB, 0.18)} stroke={AMB} strokeWidth={4} />
                    {S.on('21.44s') ? <text x={x} y={CY + 80} fill={AMB} fontFamily={MONO} fontWeight={700} fontSize={32} textAnchor="middle" opacity={two}>{i ? 'B' : 'A'}</text> : null}
                  </g>
                );
              })}
              {plus > 0 ? [[-34, -44], [0, -46], [34, -44], [-34, 46], [0, 48], [34, 46]].map(([dx, dy], k) => <text key={k} x={AX + dx} y={CY + dy + 10} fill={AMB} fontFamily={MONO} fontWeight={700} fontSize={28} textAnchor="middle" opacity={plus}>+</text>) : null}
              <rect x={1030} y={CY - 90} width={26} height={180} rx={8} fill="none" stroke={DIM} strokeWidth={2.5} opacity={1 - two} />
              <rect x={1034} y={CY + 86 - 172 * temp} width={18} height={172 * temp} rx={5} fill={RED} opacity={0.8 * (1 - two)} />
              {S.on('23.36s') ? <text x={(AX + BX) / 2} y={CY + 14} fill={TXT} fontFamily={MONO} fontWeight={700} fontSize={40} textAnchor="middle" opacity={fin(S, '23.36s')}>−</text> : null}
            </g>
            {/* the dome on top, lifting away */}
            <g transform={`translate(0,${-240 * domeLift})`} opacity={1 - domeLift}>
              <rect x={AX - 90} y={CY - 10} width={180} height={60} rx={8} fill={rgba(AMB, 0.14)} stroke={AMB} strokeWidth={4} />
              <path d={`M${AX - 80},${CY - 10} Q${AX - 80},${CY - 130} ${AX},${CY - 130} Q${AX + 80},${CY - 130} ${AX + 80},${CY - 10}`} fill={rgba(BODY, 0.1)} stroke={BODY} strokeWidth={3} />
              {[-50, -20, 10, 40].map(dx => <line key={dx} x1={AX + dx} y1={CY - 12} x2={AX + dx * 0.6 + 6} y2={CY - 124} stroke={BODY} strokeWidth={1.5} opacity={0.6} />)}
              <path d={`M${AX - 76},${CY - 60} Q${AX},${CY - 80} ${AX + 76},${CY - 60}`} fill="none" stroke={BODY} strokeWidth={1.5} opacity={0.6} />
            </g>
            {S.on('13.68s') ? <Icon k="lamp" x={1420} y={470} s={84} c={BODY} o={fin(S, '13.68s') * (1 - domeLift)} /> : null}
            {S.on('14.80s') ? (
              <g opacity={fout(S, '16.40s', 10)}>
                <line x1={AX} y1={CY - 140} x2={AX} y2={CY - 290} stroke={DIM} strokeWidth={4} strokeDasharray="8 8" />
                <line x1={AX - 50} y1={CY - 250} x2={AX + 50} y2={CY - 180} stroke={RED} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${130 * S.ease('14.80s', 10)} 200`} />
                <text x={AX + 70} y={CY - 210} fill={RED} fontFamily={FONT} fontWeight={700} fontSize={28}>no beam</text>
              </g>
            ) : null}
          </g>
        ) : null}
        {/* the walker, the room, the trace */}
        {S.on('30.64s') ? <rect x={992} y={330} width={826} height={668} rx={22} fill={WARM} opacity={0.12 * fez(S, '30.64s', 20)} /> : null}
        {walking ? <Walker x={px(S.f)} y={420} ph={(S.f - wT0) / 4} o={fin(S, '24.56s', 6) * fout(S, '29.76s', 14)} /> : null}
        {S.on('24.56s') ? (
          <g>
            <line x1={TX0} y1={TY} x2={TX1} y2={TY} stroke={C.line} strokeWidth={2.5} />
            <text x={TX0} y={TY + 130} fill={DIM} fontFamily={FONT} fontSize={26} fontWeight={600}>output</text>
            <path d={poly(trPts)} fill="none" stroke={AMB} strokeWidth={5} strokeLinejoin="round" />
          </g>
        ) : null}
        {S.on('23.36s') ? <text x={1580} y={CY + 14} fill={TXT} fontFamily={MONO} fontWeight={700} fontSize={36} textAnchor="middle" opacity={fin(S, '23.36s')}>output = A − B</text> : null}
        {S.on('35.36s') ? (
          <g opacity={fin(S, '35.36s')}>
            <ellipse cx={(xAt('24.56s') + xAt('29.76s')) / 2 + 10} cy={TY} rx={(xAt('29.76s') - xAt('24.56s')) / 2 + 24} ry={104} fill="none" stroke={GRN} strokeWidth={4} />
            <text x={(xAt('24.56s') + xAt('29.76s')) / 2} y={TY - 118} fill={GRN} fontFamily={FONT} fontWeight={700} fontSize={30} textAnchor="middle">moving</text>
          </g>
        ) : null}
        {S.on('37.16s') ? (
          <g>
            <rect x={1700} y={340} width={100} height={80} rx={16} fill={WARM} opacity={0.3 * fin(S, '37.16s')} />
            <Icon k="heater" x={1750} y={380} s={80} c={WARM} o={fin(S, '37.16s')} />
          </g>
        ) : null}
        {S.on('38.24s') ? <text x={xAt('33.68s') + 40} y={TY + 56} fill={DIM} fontFamily={FONT} fontWeight={700} fontSize={30} opacity={fin(S, '38.24s')}>ignored</text> : null}
      </Svg>
      <Illus x={140} y={950} at="5.68s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-2 (waves)
export const F07: React.FC = () => {
  const S = useS();
  const MX = 180, MY = 400, MW = 340, MH = 170, CYc = MY + MH / 2; // the module
  const SPK = MX + 80, MIC = MX + MW - 80;
  const WALL = 1600, AIR0 = MX + MW + 10;
  const dark = fez(S, '35.08s', 12);
  // the ping out and the echo back, as arcs
  const outP = S.on('6.12s') ? clamp01((S.f - S.at('6.12s')) / (S.at('8.96s') - S.at('6.12s'))) : 0;
  const backP = S.on('8.96s') ? clamp01((S.f - S.at('8.96s')) / (S.at('11.20s') - S.at('8.96s'))) : 0;
  const last = S.on('35.08s') ? clamp01(S.lin('35.08s', 30, 2)) : 0; // one last ping and echo, quick
  const arcs = (front: number, dir: number, o: number, key: string) => (o > 0 ? [0, 1, 2].map(k => {
    const x = front - dir * k * 34;
    if (dir > 0 ? x < AIR0 : x > WALL) return null;
    return <path key={key + k} d={`M${x},${CYc - 70} Q${x + dir * 34},${CYc} ${x},${CYc + 70}`} fill="none" stroke={AMB} strokeWidth={5} opacity={o * (1 - k * 0.28)} strokeLinecap="round" />;
  }) : null);
  const outFront = lerp(AIR0, WALL, outP), backFront = lerp(WALL, AIR0, backP);
  const flash = S.on('11.20s') ? Math.max(0, 1 - S.lin('11.20s', 14)) : 0;
  const lastOut = lerp(AIR0, WALL, clamp01(last * 2)), lastBack = lerp(WALL, AIR0, clamp01(last * 2 - 1));
  // the waves effect on the band of air, 6.12–8.40 s
  const wOn = S.on('6.12s') && !S.on('8.40s');
  const wIn = S.on('6.12s') ? S.lin('6.12s', 10) : 0;
  const wOut = S.on('7.90s') ? S.lin('7.90s', 15) : 0;
  const wA = clamp01(wIn * (1 - wOut));
  const BW = WALL - AIR0, BH = MH + 40;
  // the fold
  const PY = 640;
  const trip = fez(S, '21.32s', 30);
  const fold = fez(S, '23.04s', 24);
  const tape = fez(S, '32.08s', 20);
  return (
    <>
      <H color={AMB} at={0}>Ultrasonic: timing an echo</H>
      {wOn && wA > 0.001 ? (
        <Fx x={AIR0} y={MY - 20} w={BW} h={BH} effects={[waves({colors: ['#ffbf5e', '#2a2114'], direction: 'vertical', thickness: 16, gap: 26, amplitude: Math.max(0, Math.min(500, 14 * wA)), wavelength: 120, phase: Math.max(-360, Math.min(360, ((S.f - S.at('6.12s')) * 14) % 360)), offset: (S.f - S.at('6.12s')) * 9, maskToSourceAlpha: true})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: Math.max(1, BW * outP), height: BH, opacity: 0.55 * wA, background: 'linear-gradient(90deg, rgba(20,18,14,0.2), rgba(20,18,14,0.95))', borderRadius: 30}} />
        </Fx>
      ) : null}
      <Svg>
        {/* the wall */}
        <rect x={WALL} y={300} width={60} height={420} fill="#2a2f3a" stroke={BODY} strokeWidth={3} opacity={fin(S, '0.24s')} />
        <text x={WALL + 30} y={760} fill={DIM} fontFamily={FONT} fontSize={28} fontWeight={600} textAnchor="middle" opacity={fin(S, '0.24s')}>wall</text>
        {/* the module with its two cans */}
        <g opacity={fin(S, '0.24s')}>
          <rect x={MX} y={MY} width={MW} height={MH} rx={16} fill={rgba(AMB, 0.16)} stroke={AMB} strokeWidth={4} />
          {[SPK, MIC].map((x, i) => <g key={x}><circle cx={x} cy={CYc} r={52} fill="#2b2f38" stroke={BODY} strokeWidth={4} /><circle cx={x} cy={CYc} r={36} fill="none" stroke={BODY} strokeWidth={2} strokeDasharray="3 5" />
            {i === 1 && flash > 0 ? <circle cx={x} cy={CYc} r={60} fill={AMB} opacity={0.5 * flash} /> : null}</g>)}
        </g>
        {S.on('3.36s') ? <g opacity={fin(S, '3.36s')}><Icon k="mouth" x={SPK} y={MY - 80} s={64} /><text x={SPK + 30} y={MY - 136} fill={TXT} fontFamily={FONT} fontWeight={700} fontSize={28} textAnchor="end">speaker</text></g> : null}
        {S.on('4.24s') ? <g opacity={fin(S, '4.24s')}><Icon k="ear" x={MIC} y={MY - 80} s={64} /><text x={MIC - 30} y={MY - 136} fill={TXT} fontFamily={FONT} fontWeight={700} fontSize={28} textAnchor="start">microphone</text></g> : null}
        {/* the hearing scale */}
        {S.on('7.60s') ? (
          <g opacity={fin(S, '7.60s') * fout(S, '12.88s')}>
            <line x1={MX} y1={MY + MH + 60} x2={MX + 460} y2={MY + MH + 60} stroke={C.line} strokeWidth={4} />
            <rect x={MX} y={MY + MH + 48} width={200} height={24} rx={12} fill={BODY} opacity={0.7} />
            <text x={MX} y={MY + MH + 110} fill={DIM} fontFamily={FONT} fontSize={24} fontWeight={600}>what you hear</text>
            <circle cx={MX + 420} cy={MY + MH + 60} r={12} fill={AMB} />
            <text x={MX + 420} y={MY + MH + 110} fill={AMB} fontFamily={FONT} fontSize={24} fontWeight={700} textAnchor="middle">ping: above hearing</text>
          </g>
        ) : null}
        {arcs(outFront, 1, outP > 0 && outP < 1 ? 1 : 0, 'o')}
        {arcs(backFront, -1, backP > 0 && backP < 1 ? 1 : 0, 'b')}
        {/* the time strip */}
        {S.on('13.52s') ? (
          <g opacity={fin(S, '13.52s')}>
            <line x1={AIR0} y1={800} x2={lerp(AIR0, 1300, S.ease('13.52s', 20))} y2={800} stroke={BODY} strokeWidth={4} />
            <circle cx={AIR0} cy={800} r={8} fill={AMB} /><circle cx={1300} cy={800} r={8} fill={AMB} opacity={S.ease('13.52s', 20)} />
            <text x={AIR0} y={846} fill={DIM} fontFamily={FONT} fontSize={26} fontWeight={600} textAnchor="middle">ping</text>
            <text x={1300} y={846} fill={DIM} fontFamily={FONT} fontSize={26} fontWeight={600} textAnchor="middle">echo</text>
          </g>
        ) : null}
        {S.on('14.48s') ? <Brk x1={AIR0} y1={770} x2={1300} y2={770} c={AMB} o={fin(S, '14.48s')} label="5.8 ms" s={34} /> : null}
        {S.on('17.68s') ? <text x={1440} y={812} fill={TXT} fontFamily={MONO} fontWeight={700} fontSize={36} opacity={fin(S, '17.68s')}>343 m/s</text> : null}
        {/* the path out and back, folded at the wall */}
        {trip > 0 ? (
          <g>
            <DrawLine pts={[[AIR0, PY], [WALL - 6, PY]]} p={clamp01(trip * 2)} c={AMB} w={5} />
            <DrawLine pts={[[WALL - 6, PY], [WALL - 6, PY + lerp(40, 0, fold)], [lerp(AIR0, AIR0, 1), PY + lerp(40, 0, fold)]]} p={clamp01(trip * 2 - 1)} c={AMB} w={5} o={1 - 0.6 * fold} dash={fold > 0 ? '14 10' : undefined} />
            {fold > 0.5 ? <text x={(AIR0 + WALL) / 2} y={PY - 18} fill={AMB} fontFamily={FONT} fontSize={28} fontWeight={700} textAnchor="middle" opacity={fold}>one way = half the time</text> : null}
          </g>
        ) : null}
        {/* the tape */}
        {tape > 0 ? (
          <g opacity={tape}>
            <line x1={MX + MW} y1={330} x2={lerp(MX + MW, WALL, tape)} y2={330} stroke={GRN} strokeWidth={5} />
            <line x1={MX + MW} y1={312} x2={MX + MW} y2={348} stroke={GRN} strokeWidth={4} /><line x1={WALL} y1={312} x2={WALL} y2={348} stroke={GRN} strokeWidth={4} opacity={tape > 0.95 ? 1 : 0} />
            <text x={(MX + MW + WALL) / 2} y={314} fill={GRN} fontFamily={MONO} fontWeight={700} fontSize={36} textAnchor="middle">1 m</text>
          </g>
        ) : null}
      </Svg>
      <Lbl x={960} y={900} at="24.00s" s={46} w={700} mono anchor="c">343 m/s × 0.0058 s ÷ 2 {S.on('30.24s') ? <span style={{color: GRN, opacity: fin(S, '30.24s')}}>≈ 0.99 m</span> : null}</Lbl>
      {dark > 0 ? <div style={{position: 'absolute', inset: 0, background: '#050608', opacity: 0.82 * dark}} /> : null}
      {last > 0 ? <Svg>{arcs(lastOut, 1, last < 0.5 ? 1 : 0, 'lo')}{arcs(lastBack, -1, last >= 0.5 && last < 1 ? 1 : 0, 'lb')}</Svg> : null}
      <Illus x={1640} y={970} at="3.36s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-3
export const F08: React.FC = () => {
  const S = useS();
  const push = fez(S, '2.08s', 30);
  const rovO = fout(S, 's1', 12);
  const DX = 470, DY = 600, R = 220; // the disc
  const disc = fin(S, '4.80s', 12);
  const RATE = 40 / 30; // degrees per frame
  const t0 = S.at('9.44s'), tStop = S.at('13.90s');
  const ang = S.f < t0 ? 0 : (Math.min(S.f, tStop) - t0) * RATE;
  const slotOpen = (a: number) => ((a % 18) + 18) % 18 < 9;
  const beam = fin(S, '7.44s', 10);
  const TX0 = 800, KX = 700 / 180, TY = 420; // trace: x per degree
  const chop = S.on('10.88s');
  const trPts: P[] = [];
  if (S.on('9.44s')) {
    const aEnd = ang;
    for (let a = 0; a <= aEnd; a += 1.5) trPts.push([TX0 + a * KX, TY - (slotOpen(a) ? 70 : 0)]);
  }
  const lastA = (tStop - t0) * RATE; // ≈ 178°
  const b0 = lastA - 90; // the last five pulses
  const firstPulse = Math.ceil(b0 / 18) * 18;
  const pull = fez(S, 's3', 30);
  const tilt = fez(S, '33.84s', 24);
  const slideR = S.on('25.44s') ? S.ease('25.44s', 10) * 90 - (S.on('25.44s', 30) ? 0 : 0) : 0;
  const lag = S.on('26.80s', -40) ? (() => {
    const t = S.f - S.at('25.44s');
    if (t < 0) return 0;
    return -46 * Math.exp(-t / 22) * Math.cos(t / 8) * (t < 6 ? t / 6 : 1);
  })() : 0;
  const tiltSlide = fez(S, '35.60s', 24) * 50;
  const CXc = 1440, CYc = 600;
  const chipShow = fin(S, '22.40s', 14);
  return (
    <>
      <H color={AMB} at={0}>Encoders and accelerometers</H>
      {rovO > 0 ? (
        <Svg>
          <g opacity={rovO * fin(S, '1.12s', 10) * (1 - 0.85 * push)} transform={`translate(${lerp(305, DX, push)},${lerp(796, DY, push)}) scale(${lerp(1, 4.6, push)}) translate(-305,-796)`}>
            <Rover x={410} y={830} s={0.7} />
          </g>
        </Svg>
      ) : null}
      <div style={{position: 'absolute', inset: 0, transform: `scale(${lerp(1, 0.62, pull)})`, transformOrigin: '80px 640px', opacity: 1}}>
        <Svg>
          {disc > 0 ? (
            <g opacity={disc}>
              <g transform={`rotate(${ang} ${DX} ${DY})`}>
                <circle cx={DX} cy={DY} r={R} fill={rgba(LIL, 0.18)} stroke={LIL} strokeWidth={4} />
                {Array.from({length: 20}, (_, k) => <rect key={k} x={DX - 9} y={DY - R + 14} width={18} height={44} rx={3} fill={INK} stroke={LIL} strokeWidth={2} transform={`rotate(${k * 18} ${DX} ${DY})`} />)}
                <circle cx={DX} cy={DY} r={30} fill={INK} stroke={BODY} strokeWidth={4} />
              </g>
              {S.on('15.68s') ? <path d={`M${DX},${DY} L${DX},${DY - R} A${R},${R} 0 0 0 ${DX - R},${DY} Z`} fill={GRN} opacity={0.22 * fin(S, '15.68s')} stroke={GRN} strokeWidth={3} /> : null}
              {S.on('16.60s') ? <text x={DX - 90} y={DY - 70} fill={GRN} fontFamily={MONO} fontWeight={700} fontSize={44} textAnchor="middle" opacity={fin(S, '16.60s')}>90°</text> : null}
              {S.on('13.28s') ? <text x={DX} y={DY + R + 60} fill={LIL} fontFamily={MONO} fontWeight={700} fontSize={36} textAnchor="middle" opacity={fin(S, '13.28s')}>20 slots</text> : null}
            </g>
          ) : null}
          {/* emitter and receiver straddling the rim, a beam through one slot */}
          {beam > 0 ? (
            <g opacity={beam}>
              <rect x={DX - 34} y={DY - R - 60} width={68} height={36} rx={6} fill={rgba(AMB, 0.2)} stroke={AMB} strokeWidth={3} />
              <text x={DX - 50} y={DY - R - 34} fill={DIM} fontFamily={FONT} fontSize={24} fontWeight={600} textAnchor="end">emitter</text>
              <line x1={DX} y1={DY - R - 24} x2={DX} y2={DY - R + 60} stroke={AMB} strokeWidth={slotOpen(ang) ? 8 : 3} opacity={slotOpen(ang) ? 1 : 0.35} />
              {slotOpen(ang) ? <circle cx={DX} cy={DY - R + 36} r={16} fill={AMB} opacity={0.6} /> : null}
              <path d={`M${DX + 34},${DY - R - 42} H${TX0 - 60} V${TY}`} fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="6 6" />
              <rect x={TX0 - 90} y={TY - 30} width={60} height={60} rx={8} fill={rgba(AMB, 0.2)} stroke={AMB} strokeWidth={3} />
              <text x={TX0 - 60} y={TY + 62} fill={DIM} fontFamily={FONT} fontSize={24} fontWeight={600} textAnchor="middle">receiver</text>
            </g>
          ) : null}
          {trPts.length > 1 ? <path d={poly(trPts)} fill="none" stroke={AMB} strokeWidth={5} strokeLinejoin="round" opacity={chop ? 1 : 0.3} /> : null}
          {S.on('14.40s') ? (
            <g opacity={fin(S, '14.40s')}>
              <Brk x1={TX0 + firstPulse * KX - 6} y1={TY - 100} x2={TX0 + (firstPulse + 81) * KX + 6} y2={TY - 100} c={GRN} label="5 pulses" s={30} mono={false} />
              {[0, 1, 2, 3, 4].map(k => <circle key={k} cx={TX0 + (firstPulse + 4.5 + k * 18) * KX} cy={TY + 30} r={8} fill={GRN} opacity={S.on('14.40s', k * 3) ? 1 : 0} />)}
            </g>
          ) : null}
          {S.on('18.48s') ? (() => {
            const w = 40 * KX * 1, x = TX0 + lerp(0, lastA * KX - w, S.ease('18.48s', 28));
            return <g opacity={fin(S, '18.48s')}><rect x={x} y={TY - 110} width={w} height={150} rx={8} fill={BLU} opacity={0.14} stroke={BLU} strokeWidth={3} /><text x={x + w / 2} y={TY + 80} fill={BLU} fontFamily={MONO} fontSize={24} fontWeight={700} textAnchor="middle">1 s</text></g>;
          })() : null}
          {S.on('19.52s') ? <text x={TX0} y={TY + 170} fill={TXT} fontFamily={FONT} fontWeight={700} fontSize={38} opacity={fin(S, '19.52s')}>pulses per second ⇒ speed</text> : null}
        </Svg>
      </div>
      {/* the accelerometer */}
      {S.on('s3') ? (
        <Svg>
          <g opacity={fin(S, 's3', 14)}>
            <g transform={`translate(${CXc + slideR},${CYc}) rotate(${30 * tilt})`}>
              {S.on('38.80s') ? <rect x={-270} y={-190} width={540} height={380} rx={56} fill="none" stroke={BODY} strokeWidth={4} opacity={fin(S, '38.80s')} /> : null}
              <rect x={-220} y={-120} width={440} height={240} rx={18} fill={rgba(BLU, 0.08)} stroke={BLU} strokeWidth={4} />
              <text x={-206} y={-136} fill={DIM} fontFamily={FONT} fontSize={24} fontWeight={600}>inside the chip</text>
              {S.on('22.88s') ? (
                <g opacity={chipShow}>
                  {S.on('23.36s') ? <Spring x1={-220} y1={0} x2={-55 + lag + tiltSlide} y2={0} n={6} r={20} c={BODY} w={4} /> : null}
                  {S.on('23.36s') ? <Spring x1={55 + lag + tiltSlide} y1={0} x2={220} y2={0} n={6} r={20} c={BODY} w={4} /> : null}
                  <rect x={-55 + lag + tiltSlide} y={-55} width={110} height={110} rx={10} fill={rgba(AMB, 0.4)} stroke={AMB} strokeWidth={4} />
                  <text x={lag + tiltSlide} y={12} fill={TXT} fontFamily={FONT} fontWeight={700} fontSize={28} textAnchor="middle">mass</text>
                </g>
              ) : null}
            </g>
            {S.on('29.36s') ? <Arrow x1={CXc + slideR + tiltSlide * Math.cos(Math.PI / 6) * tilt} y1={CYc - 150} x2={CXc + slideR + tiltSlide * Math.cos(Math.PI / 6) * tilt} y2={CYc + 220} at="29.36s" color={BODY} w={6} dur={14} /> : null}
            {S.on('29.36s') ? <text x={CXc + slideR + 30} y={CYc + 250} fill={BODY} fontFamily={FONT} fontWeight={600} fontSize={26} opacity={fin(S, '29.36s')}>gravity</text> : null}
          </g>
        </Svg>
      ) : null}
      {S.on('32.24s') ? <Lbl x={CXc} y={930} at="32.24s" s={38} w={700} mono anchor="c">{S.on('35.60s', 10) ? 'z: 0.87 g · x: 0.5 g' : 'z: 1 g · x: 0'}</Lbl> : null}
      {S.on('40.32s') ? <Svg><Arrow x1={1800} y1={500} x2={1800} y2={380} at="40.32s" color={GRN} w={7} dur={6} /><Tx x={1800} y={350} s={28} w={700} c={GRN} a="middle">up</Tx></Svg> : null}
      <Illus x={110} y={970} at="33.84s" t="for example: 30° tilt" />
    </>
  );
};

// ---------------------------------------------------------------- S2-4 (speckle)
type Tile = {at: string; t: string; p: string; ic: string; c?: string};
const TILES: Tile[] = [
  {at: '2.72s', t: 'touch', p: "a finger's capacitance", ic: 'finger'},
  {at: '5.60s', t: 'pressure', p: 'resistance when squeezed', ic: 'palm'},
  {at: '9.04s', t: 'temperature chip', p: '', ic: 'skin'},
  {at: '12.88s', t: 'colour', p: 'red, green, blue apart', ic: 'eye'},
  {at: '16.80s', t: 'GPS', p: 'timing satellite signals', ic: 'circle'},
  {at: '19.88s', t: 'magnetic', p: "the Earth's field", ic: 'circle'},
  {at: '24.24s', t: 'sound', p: 'microphone + amplifier', ic: 'ear'},
  {at: '27.28s', t: 'flow', p: 'one pulse per turn', ic: 'circle'},
  {at: '31.36s', t: 'rain', p: 'water bridging its tracks', ic: 'skin'},
  {at: '34.92s', t: 'gas', p: 'a heated element', ic: 'nose'},
  {at: '39.36s', t: 'faces', p: 'a camera module', ic: 'eye'},
  {at: '41.92s', t: 'biosensor', p: 'a biological layer', ic: 'tongue'},
];
const RainTracks: React.FC<{w: number; h: number; bridge?: number}> = ({w, h, bridge = 0}) => {
  const n = 7, top = 60, bot = h - 60, x0 = 60, x1 = w - 60;
  const gy = (bot - top) / (2 * n);
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={w} height={h} rx={20} fill="#1d2a22" stroke={AMB} strokeWidth={3} />
      <rect x={x0 - 30} y={top} width={22} height={bot - top} fill="#c9a24a" />
      <rect x={x1 + 8} y={top} width={22} height={bot - top} fill="#c9a24a" />
      {Array.from({length: n}, (_, k) => <rect key={'a' + k} x={x0 - 10} y={top + k * 2 * gy} width={x1 - x0 - 60} height={14} fill="#c9a24a" />)}
      {Array.from({length: n}, (_, k) => <rect key={'b' + k} x={x0 + 60} y={top + (k * 2 + 1) * gy} width={x1 - x0 - 50} height={14} fill="#c9a24a" />)}
    </svg>
  );
};
export const F09: React.FC = () => {
  const S = useS();
  const GX = 100, GY = 260, TW = 415, TH = 226, G = 20;
  const grid = fez(S, '1.52s', 16);
  // the rain tile, enlarged 31.36–34.60 s
  const big = fez(S, '31.36s', 16) * (1 - fez(S, '34.30s', 14));
  const sOn = S.on('32.64s') && !S.on('34.30s');
  const sIn = S.on('32.64s') ? S.lin('32.64s', 10) : 0;
  const sOut = S.on('33.60s') ? S.lin('33.60s', 18) : 0;
  const sp = clamp01(sIn * (1 - sOut));
  const bridge = fez(S, '33.12s', 10);
  const RW = 820, RH = 560, RX = 550, RY = 330;
  const rgb = [fin(S, '14.16s'), fin(S, '14.64s'), fin(S, '15.20s')];
  return (
    <>
      <H color={AMB} at={0}>A sensor for almost everything</H>
      <Lbl x={GX + 4 * TW + 3 * G} y={212} at="1.52s" s={26} w={600} c={DIM} it anchor="r">corner: nearest human sense (illustration)</Lbl>
      <Svg>
        <g opacity={1 - 0.75 * big}>
          {TILES.map((tl, i) => {
            const col = i % 4, row = Math.floor(i / 4);
            const x = GX + col * (TW + G), y = GY + row * (TH + G);
            const on = S.on(tl.at) ? S.sp(tl.at) : 0;
            return (
              <g key={i} opacity={grid}>
                <rect x={x} y={y} width={TW} height={TH} rx={18} fill={rgba(AMB, 0.05 + 0.08 * on)} stroke={rgba(AMB, 0.35 + 0.5 * on)} strokeWidth={2.5} />
                {on > 0 ? (
                  <g opacity={Math.min(1, on * 1.5)}>
                    <text x={x + 24} y={y + 52} fill={AMB} fontFamily={FONT} fontWeight={800} fontSize={34}>{tl.t}</text>
                    <text x={x + 24} y={y + 96} fill={TXT} fontFamily={FONT} fontWeight={500} fontSize={26}>{tl.p}</text>
                    {tl.ic === 'circle' ? <circle cx={x + TW - 50} cy={y + 48} r={26} fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="6 6" /> : <Icon k={tl.ic} x={x + TW - 50} y={y + 48} s={56} c={BODY} />}
                  </g>
                ) : null}
              </g>
            );
          })}
          {/* small moving parts in the tiles */}
          {S.on('10.88s') ? <text x={GX + 2 * (TW + G) + 24} y={GY + 100} fill={TXT} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={fin(S, '10.88s')}>10 mV per °C</text> : null}
          {S.on('14.16s') ? [RED, GRN, BLU].map((c, k) => <rect key={k} x={GX + 3 * (TW + G) + 24 + k * 80} y={GY + 140} width={64} height={50} rx={8} fill={c} opacity={0.15 + 0.75 * rgb[k]} />) : null}
          {S.on('23.12s') ? (() => {
            const x = GX + (TW + G) + 90, y = GY + TH + G + 165;
            return <g opacity={fin(S, '23.12s')} transform={`translate(${x},${y}) rotate(${lerp(-60, 0, S.ease('23.12s', 20))})`}><circle r={34} fill={INK} stroke={AMB} strokeWidth={3} /><path d="M0,-28 L7,0 L-7,0 Z" fill={RED} /><path d="M0,28 L7,0 L-7,0 Z" fill={BODY} /></g>;
          })() : null}
          {S.on('23.12s') ? <text x={GX + (TW + G) + 140} y={GY + TH + G + 176} fill={AMB} fontFamily={FONT} fontWeight={700} fontSize={26} opacity={fin(S, '23.12s')}>N</text> : null}
          {S.on('28.80s') ? (() => {
            const x = GX + 3 * (TW + G) + 80, y = GY + TH + G + 160;
            return <g transform={`translate(${x},${y}) rotate(${360 * S.ease('28.80s', 24)})`} opacity={fin(S, '28.80s')}>{[0, 90, 180, 270].map(a => <path key={a} d="M0,0 L30,-10 L30,10 Z" fill={rgba(BLU, 0.5)} stroke={BLU} strokeWidth={2} transform={`rotate(${a})`} />)}<circle r={6} fill={BLU} /></g>;
          })() : null}
          {S.on('28.80s') ? <rect x={GX + 3 * (TW + G) + 150} y={GY + TH + G + 145} width={20} height={30} rx={3} fill={AMB} opacity={S.on('28.80s', 24) ? 1 : 0.2} /> : null}
          {S.on('35.64s') ? <path d={`M${GX + (TW + G) + 40},${GY + 2 * (TH + G) + 165} q20,-30 40,0 t40,0 t40,0 t40,0`} fill="none" stroke={mix(BODY, '#ff8a4a', fin(S, '35.64s', 14))} strokeWidth={7} strokeLinecap="round" /> : null}
          {S.on('41.92s') ? (() => {
            const x = GX + 3 * (TW + G) + 40, y = GY + 2 * (TH + G) + 170;
            const lock = fez(S, '46.12s', 12);
            return <g opacity={fin(S, '41.92s')}><rect x={x} y={y} width={240} height={20} rx={4} fill={rgba(GRN, 0.3)} stroke={GRN} strokeWidth={2} />
              <path d={`M${x + 100},${y} l10,-14 l20,0 l10,14`} fill={INK} stroke={GRN} strokeWidth={2.5} />
              <path d={`M${x + 110},${lerp(y - 60, y - 14, lock)} l20,0 l10,14 l-40,0 z`} fill={AMB} opacity={S.on('46.12s') ? 1 : 0} /></g>;
          })() : null}
        </g>
      </Svg>
      {/* the rain tile, enlarged, with speckle droplets */}
      {big > 0.001 ? (
        <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: RH, opacity: Math.min(1, big * 1.4), transform: `scale(${0.55 + 0.45 * big})`, transformOrigin: '50% 50%'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: '#9fd3ff'}} />
          <Fx x={0} y={0} w={RW} h={RH} effects={sOn && sp > 0.001 ? [speckle({density: Math.max(0, Math.min(1, 0.22 * sp)), size: Math.max(0, Math.min(50, 26)), randomness: 1})] : []}>
            <RainTracks w={RW} h={RH} />
          </Fx>
          {bridge > 0 ? (
            <svg width={RW} height={RH} style={{position: 'absolute', left: 0, top: 0}}>
              <circle cx={RW / 2} cy={60 + 1.5 * (RH - 120) / 14 + 7} r={34} fill="#9fd3ff" opacity={0.85 * bridge} stroke="#e6f4ff" strokeWidth={2} />
              <line x1={RW / 2} y1={60 + (RH - 120) / 14 + 7} x2={RW / 2} y2={60 + 2 * (RH - 120) / 14 + 7} stroke={BLU} strokeWidth={6} opacity={bridge} />
            </svg>
          ) : null}
          <div style={{position: 'absolute', left: 0, right: 0, top: RH + 16, textAlign: 'center', ...txt(30, 700, AMB)}}>water bridging the tracks</div>
        </div>
      ) : null}
    </>
  );
};
