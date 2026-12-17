// Scenes for section 2: The feedback loop (S2-1 the loop on a helm, S2-2 open loop meets a rug)
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, MONO, rgba, useS, In, H, Svg, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {LoopRing, ringPos, Water, Hull, Wheel, CompassGlyph, Arr, Dial, Sans, Mono, GREY, RUG, txt, lerp, clamp01, mix, bell, useFade, useEase} from '../motifs';

const DEG = Math.PI / 180;

// ---------------------------------------------------------------- S2-1 The loop, letter by letter
export const F08: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const RCX = 600, RCY = 570, R = 250;
  const P = ringPos(R);
  const show = {
    ring: S.on('2.24s') ? S.ease('2.24s', 30) : 0, r: fd('5.36s'), sum: fd('7.12s'), e: fd('10.08s'), ctl: fd('12.04s'), u: fd('13.76s'),
    rob: fd('15.76s'), x: fd('17.84s'), sen: fd('28.44s'), y: fd('32.16s'),
  };
  // the helm
  const WX = 1100, WY = 280, WW = 720, WH = 620, BY = 600, BX = 1320;
  const off1 = ez('24.48s', 24) * 14, fix = ez('40.48s', 40), gust = S.on('44.16s') ? bell(S.lin('44.16s', 22)) * 10 : 0;
  const head = (18 + off1) * (1 - fix) + gust;
  const rud = (S.on('13.76s') ? 16 * S.ease('13.76s', 14) : 0) * (1 - ez('40.48s', 40)) - (S.on('44.16s') ? bell(S.lin('44.16s', 22)) * 12 : 0);
  const boatO = fd('2.24s', 14);
  // the error readout
  const eVal = head;
  // the y readout seen through white noise (30.12 strong, 32.16 fine, 36.52 gone)
  const noiseAmt = S.on('30.12s') && !S.on('36.52s') ? (S.on('32.16s') ? lerp(0.85, 0.3, S.lin('32.16s', 12)) : 0.85 * S.lin('30.12s', 6)) : 0;
  const jitter = noiseAmt > 0 ? (rnd(`y${Math.floor(S.f / 3)}`) - 0.5) * 16 * (noiseAmt / 0.85) : 0;
  const yVal = head + jitter;
  const back = S.on('34.40s') ? S.ease('34.40s', 24) : 0;
  const yTok = (() => {
    const a = (135 + 45 * back) * DEG;
    return [RCX + R * Math.cos(a), RCY + R * Math.sin(a)];
  })();
  // course line direction: east; the error wedge between it and the heading line
  const wedge = fd('10.08s', 12);
  const bow = [BX + 70 * Math.cos(head * DEG), BY + 70 * Math.sin(head * DEG)];
  return (
    <>
      <H color={C.blue} at="0.20s">The loop, letter by letter</H>
      <Svg>
        <LoopRing cx={RCX} cy={RCY} R={R} show={show} lit={{r: fd('5.36s') * (1 - fd('7.12s')), e: S.on('40.48s') ? 0 : fd('10.08s') * (1 - fd('11.68s'))}} hideY={false} />
        {/* disturbance striking the robot box */}
        {S.on('24.48s') ? <Arr x1={RCX + R + 50} y1={RCY - 290} x2={RCX + R + 10} y2={RCY - 50} c={C.red} w={7} o={fd('24.48s', 8) * (1 - fd('s4', 14))} /> : null}
        {S.on('24.48s') ? <Sans x={RCX + R + 30} y={RCY - 300} s={28} c={C.red} w={700} a="end" o={fd('24.48s', 8) * (1 - fd('s4', 14))}>friction, load, bump</Sans> : null}
        {/* y running back to the minus */}
        {back > 0 && back < 1 ? <circle cx={yTok[0]} cy={yTok[1]} r={16} fill={C.amber} /> : null}
        {/* the helm */}
        <g opacity={boatO}>
          <Water x={WX} y={WY} w={WW} h={WH} />
          <line x1={WX + 30} y1={BY} x2={WX + WW - 30} y2={BY} stroke={C.green} strokeWidth={lerp(3, 6, fd('5.36s'))} opacity={lerp(0.45, 1, fd('5.36s'))} />
          <Sans x={WX + WW - 30} y={BY - 18} s={26} c={C.green} w={700} a="end" o={lerp(0.5, 1, fd('5.36s'))}>course to steer</Sans>
          {wedge > 0 && Math.abs(head) > 0.5 ? (
            <path d={`M${BX},${BY} L${BX + 300},${BY} A300,300 0 0 ${head > 0 ? 1 : 0} ${BX + 300 * Math.cos(head * DEG)},${BY + 300 * Math.sin(head * DEG)} Z`} fill={rgba(C.red, 0.35)} stroke={C.red} strokeWidth={2} opacity={wedge} />
          ) : null}
          <Hull x={BX} y={BY} a={head} rud={rud} s={1.3} head={1} headC={mix(C.dim, C.violet, fd('17.84s'))} headL={330} />
          {S.on('12.04s') ? <Wheel x={WX + 90} y={WY + 90} r={34} rot={rud * 3} o={fd('12.04s')} /> : null}
          {S.on('12.04s') ? <Sans x={WX + 150} y={WY + 100} s={26} c={C.blue} w={700} o={fd('12.04s')}>wheel</Sans> : null}
          {S.on('13.76s') ? <Sans x={BX - 150} y={BY + 90} s={26} c={C.violet} w={700} o={fd('13.76s')}>rudder</Sans> : null}
          {S.on('28.44s') ? <CompassGlyph x={WX + WW - 90} y={WY + WH - 90} r={36} nd={head} o={fd('28.44s')} /> : null}
          {S.on('28.44s') ? <Sans x={WX + WW - 140} y={WY + WH - 80} s={26} c={C.amber} w={700} a="end" o={fd('28.44s')}>compass</Sans> : null}
          {/* wind and current */}
          {S.on('24.48s') ? (
            <g opacity={fd('24.48s', 10)}>
              <Arr x1={BX + 120} y1={WY + 50} x2={BX + 120} y2={WY + 180} c={C.red} w={6} />
              <Arr x1={BX + 180} y1={WY + 50} x2={BX + 180} y2={WY + 180} c={C.red} w={6} />
              <Sans x={BX + 210} y={WY + 100} s={26} c={C.red} w={700}>wind</Sans>
              <path d={`M${WX + 60},${WY + WH - 60} q40,-30 80,0 t80,0 t80,0`} fill="none" stroke={C.red} strokeWidth={5} />
              <Arr x1={WX + 300} y1={WY + WH - 60} x2={WX + 350} y2={WY + WH - 60} c={C.red} w={5} />
              <Sans x={WX + 60} y={WY + WH - 90} s={26} c={C.red} w={700}>current</Sans>
            </g>
          ) : null}
        </g>
      </Svg>
      {/* the helm's legend: letter by letter */}
      {S.on('10.08s') ? (
        <div style={{position: 'absolute', left: 80, top: 250, ...txt(40, 700, C.red, true), opacity: fd('10.08s')}}>
          e = r − y
          <span style={{color: C.text, marginLeft: 26, fontSize: 34}}>{`${Math.max(0, eVal).toFixed(0)}°`}</span>
        </div>
      ) : null}
      {/* the y readout, through white noise */}
      {S.on('32.16s') || S.on('30.12s') ? (
        <Fx x={80} y={850} w={330} h={110} effects={noiseAmt > 0.01 ? [whiteNoise({amount: Math.min(1, Math.max(0, noiseAmt)), seed: Math.floor(S.f / 2)})] : []} style={{opacity: fd('30.12s', 6)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: C.panel2, border: `3px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(42, 700, C.amber, true)}}>
            y ≈ {Math.max(0, yVal).toFixed(0)}°
          </div>
        </Fx>
      ) : null}
      {S.on('30.12s') ? <div style={{position: 'absolute', left: 430, top: 880, ...txt(28, 600, C.dim), opacity: fd('30.12s')}}>{S.on('32.16s') ? 'an estimate of x' : 'never quite exact'}</div> : null}
      <In at="40.48s" x={1100} y={930} w={720} from="fade"><div style={{...txt(32, 700, C.green), textAlign: 'center'}}>e shrinks to zero: x follows r</div></In>
      <Illus x={1600} y={210} at="2.24s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-2 Open loop meets a rug
const X0 = 260, MPX = 1300; // start line and pixels per metre
const mx = (m: number) => X0 + m * MPX;
/** A rover, side view, at its front-axle position m (metres): lilac body, an amber encoder disc on the rear wheel. */
const Rover: React.FC<{m: number; y: number; o?: number}> = ({m, y, o = 1}) => {
  const x = mx(m);
  const rot = (m / 0.1) * 360; // one encoder turn per tick
  return (
    <g opacity={o}>
      <rect x={x - 150} y={y - 82} width={150} height={52} rx={12} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={4} />
      {[x - 125, x - 25].map((wx, i) => (
        <g key={i}>
          <circle cx={wx} cy={y - 20} r={20} fill={C.panel2} stroke={C.slate} strokeWidth={4} />
          {i === 0 ? <g transform={`rotate(${rot} ${wx} ${y - 20})`}><circle cx={wx} cy={y - 20} r={12} fill={rgba(C.amber, 0.4)} stroke={C.amber} strokeWidth={3} /><line x1={wx} y1={y - 20} x2={wx} y2={y - 32} stroke={C.amber} strokeWidth={4} /></g> : null}
        </g>
      ))}
    </g>
  );
};
/** Position (m) against progress u: full speed on bare floor, half speed on the rug (0.45–0.85 m). */
const posOf = (dist: number, u: number) => {
  // time units: bare 0..0.45 at 1, rug 0.45..0.85 at 1/2, bare beyond at 1
  const seg = [[0.45, 1], [0.4, 0.5], [10, 1]];
  const total = (() => { let t = 0, d = 0; for (const [len, v] of seg) { const l = Math.min(len, dist - d); if (l <= 0) break; t += l / v; d += l; } return t; })();
  let tleft = clamp01(u) * total, d = 0;
  for (const [len, v] of seg) { const tl = len / v; if (tleft <= tl) return d + tleft * v; tleft -= tl; d += len; }
  return d;
};

export const F09: React.FC = () => {
  const S = useS();
  const fd = useFade();
  const Y1 = 460, Y2 = 820;
  const lanes = fd('2.96s', 12), rug = S.on('5.04s') ? S.ease('5.04s', 16) : 0;
  const u1 = S.on('8.72s') ? clamp01((S.f - S.at('8.72s')) / (S.at('15.20s') - S.at('8.72s'))) : 0;
  const m1 = posOf(0.8, u1);
  const u2 = S.on('19.52s') ? clamp01((S.f - S.at('19.52s')) / (S.at('26.12s') - S.at('19.52s'))) : 0;
  const m2 = posOf(1.0, u2);
  const ticks = Math.min(10, Math.floor(m2 / 0.1 + 1e-6));
  const glow = S.on('29.12s') ? bell(S.lin('29.12s', 20)) : 0;
  const dialX = mx(m1) - 75;
  return (
    <>
      <H color={C.amber} at="0.20s">Open loop meets a rug</H>
      <Svg>
        <g opacity={lanes}>
          {[Y1, Y2].map((y, i) => (
            <g key={i}>
              <line x1={X0 - 120} y1={y} x2={mx(1) + 140} y2={y} stroke={C.slate} strokeWidth={4} />
              <line x1={X0} y1={y - 120} x2={X0} y2={y + 14} stroke={C.text} strokeWidth={3} strokeDasharray="8 6" />
              <line x1={mx(1)} y1={y - 150} x2={mx(1)} y2={y} stroke={C.text} strokeWidth={4} />
              <path d={`M${mx(1)},${y - 150} L${mx(1) + 56},${y - 132} L${mx(1)},${y - 114} Z`} fill={C.green} />
              <Mono x={mx(1)} y={y + 40} s={26} c={C.green} a="middle">1 m</Mono>
            </g>
          ))}
          <Sans x={X0 - 120} y={Y1 + 44} s={28} c={C.text} w={700}>open loop</Sans>
          <Sans x={X0 - 120} y={Y2 + 44} s={28} c={C.text} w={700}>closed loop</Sans>
        </g>
        {rug > 0 ? (
          <g opacity={rug}>
            {[Y1, Y2].map((y, i) => <rect key={i} x={mx(0.45)} y={y - 4} width={(mx(0.85) - mx(0.45)) * rug} height={12} rx={4} fill={RUG} />)}
            <Sans x={mx(0.65)} y={Y1 + 44} s={26} c={'#c69a72'} w={700} a="middle">rug</Sans>
          </g>
        ) : null}
        {/* top: the timer's rover */}
        <Rover m={m1} y={Y1} o={lanes} />
        {S.on('8.72s') ? <Dial x={dialX} y={Y1 - 160} r={40} p={u1} o={fd('8.72s', 8)} /> : null}
        {S.on('8.72s') ? <Mono x={dialX + 56} y={Y1 - 150} s={28} c={GREY} o={fd('8.72s', 8)}>4 s</Mono> : null}
        {S.on('32.56s') ? <Sans x={dialX} y={Y1 - 222} s={24} c={GREY} w={600} a="middle" o={fd('32.56s')}>set on bare floor</Sans> : null}
        {S.on('15.20s') ? (
          <g opacity={fd('15.20s', 10)}>
            <path d={`M${mx(0.8)},${Y1 + 70} L${mx(0.8)},${Y1 + 84} L${mx(1)},${Y1 + 84} L${mx(1)},${Y1 + 70}`} fill="none" stroke={C.red} strokeWidth={4} />
            <Sans x={mx(0.9)} y={Y1 + 120} s={28} c={C.red} w={700} a="middle">stops at about 0.8 m</Sans>
          </g>
        ) : null}
        {/* bottom: the encoder's rover, ticks on the floor */}
        {Array.from({length: ticks}, (_, i) => (
          <g key={i}>
            <line x1={mx((i + 1) * 0.1)} y1={Y2 - 4} x2={mx((i + 1) * 0.1)} y2={Y2 + 22} stroke={C.amber} strokeWidth={5 + 3 * glow} />
            {glow > 0 ? <circle cx={mx((i + 1) * 0.1)} cy={Y2 + 10} r={14} fill={rgba(C.amber, 0.35 * glow)} /> : null}
          </g>
        ))}
        <Rover m={m2} y={Y2} o={lanes} />
        {S.on('22.40s') ? (
          <g opacity={fd('22.40s')}>
            {Array.from({length: 10}, (_, i) => (
              <rect key={i} x={mx(0.1) - 60 + i * 72} y={Y2 - 250} width={56} height={56} rx={10} fill={i < ticks ? rgba(C.amber, 0.6) : 'none'} stroke={C.amber} strokeWidth={3} />
            ))}
            <Sans x={mx(0.1) - 60} y={Y2 - 270} s={26} c={C.amber} w={700}>ticks counted</Sans>
          </g>
        ) : null}
        {S.on('26.12s') ? <Mono x={mx(1) + 70} y={Y2 - 40} s={56} c={C.green} o={fd('26.12s')}>✓</Mono> : null}
      </Svg>
      <In at="24.32s" x={mx(0.45)} y={Y2 + 56} out="s3"><div style={{...txt(26, 600, C.dim)}}>slower on the rug; same spacing</div></In>
      <Illus x={1600} y={960} at="2.96s" />
    </>
  );
};
