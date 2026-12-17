// Scenes for section 1: The board and its parts (S1-1)
import React from 'react';
import {C, MONO, rgba, useS, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, txt, clamp01, lerp, mix} from '../motifs';

// S1-1: every wire shows its own traffic: bits one at a time, a row at once, a duty cycle setting the glow
const PX = 780, PY = 400, PW = 360, PH = 330; // processor
const FLX = 170, FLY = 470, FLW = 240, FLH = 190; // flash
const LX = 1420, LY = 370, LW = 330, LH = 260; // LCD
const BX = 1420, BY = 670, BW = 330, BH = 56; // backlight strip
const SPI_Y = [500, 540, 580, 620];
const SPI_T = ['CS', 'SCK', 'MOSI', 'MISO'];
const PAR_Y = Array.from({length: 8}, (_, i) => 415 + i * 22);
const PWM_Y = 698;
export const F03: React.FC = () => {
  const S = useS();
  const proc = S.ease('0.76s', 16);
  const fl = S.ease('4.96s', 16), flw = S.ease('4.96s', 24, 6);
  const lcd = S.ease('21.92s', 16), rib = S.ease('24.20s', 20);
  const bl = S.ease('28.56s', 16);
  const scope = S.ease('30.80s', 16);
  const run = S.on('32.72s') ? (S.f - S.at('32.72s')) / 30 : 0;
  const duty = lerp(1 / 3, 2 / 3, S.ease('34.56s', 30));
  const glow = S.ease('36.00s', 24);
  const sliv = S.ease('42.88s', 16);
  const dimOut = S.ease('47.44s', 20);
  const outO = 1 - 0.45 * dimOut;
  // bits on MOSI, one at a time (14.40 s .. 19.9 s), each with one SCK tick
  const b0 = S.at('14.40s'), b1 = S.at('19.90s');
  const bitPeriod = 14;
  const bits: number[] = [];
  if (S.f >= b0 && S.f < b1 + 30) for (let k = 0; k * bitPeriod <= S.f - b0 && b0 + k * bitPeriod < b1; k++) { const t = (S.f - b0 - k * bitPeriod) / 30; if (t < 1) bits.push(t); }
  const tick = S.f >= b0 && S.f < b1 ? ((S.f - b0) % bitPeriod) < 6 : false;
  // a whole row of bits at once, three times
  const r0 = S.at('25.56s');
  const waves = [0, 18, 36].map(o => (S.f - r0 - o) / 22).filter(t => t >= 0 && t <= 1);
  // the PWM scope
  const SX = 770, SY = 830, SW = 380, SH = 150;
  const per = 95;
  const wave = () => {
    let d = '';
    const off = (run * 60) % per;
    for (let x = -per; x < SW + per; x += per) {
      const a = x - off, b = a + per * duty;
      d += `M${SX + Math.max(0, a)},${SY + 120} L${SX + Math.max(0, Math.min(SW, a))},${SY + 120} `;
      if (a >= 0 && a <= SW) d += `M${SX + a},${SY + 120} L${SX + a},${SY + 40} `;
      if (b > 0 && a < SW) d += `M${SX + clamp01(Math.max(0, a) / SW) * SW},${SY + 40} L${SX + Math.min(SW, b)},${SY + 40} `;
      if (b >= 0 && b <= SW) d += `M${SX + b},${SY + 40} L${SX + b},${SY + 120} L${SX + Math.min(SW, a + per)},${SY + 120} `;
    }
    return d;
  };
  const shade = () => {
    const rects: React.ReactNode[] = [];
    const off = (run * 60) % per;
    for (let x = -per, i = 0; x < SW + per; x += per, i++) {
      const a = Math.max(0, x - off), b = Math.min(SW, x - off + per * duty);
      if (b > a) rects.push(<rect key={i} x={SX + a} y={SY + 40} width={b - a} height={80} fill={rgba(C.gold, 0.18)} />);
    }
    return rects;
  };
  return (
    <>
      <Svg>
        {/* processor with copper pins down both sides */}
        <g opacity={proc}>
          {Array.from({length: 9}, (_, i) => PY + 30 + i * 34).map(y => (
            <g key={y}><line x1={PX - 18} y1={y} x2={PX} y2={y} stroke={C.copper} strokeWidth={6} /><line x1={PX + PW} y1={y} x2={PX + PW + 18} y2={y} stroke={C.copper} strokeWidth={6} /></g>
          ))}
          <rect x={PX} y={PY} width={PW} height={PH} rx={18} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={5} />
        </g>
        {/* flash on SPI */}
        <g opacity={fl * outO}>
          <rect x={FLX} y={FLY} width={FLW} height={FLH} rx={14} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={5} />
          {[0, 1, 2, 3].map(i => <line key={i} x1={FLX + 40 + i * 54} y1={FLY + FLH} x2={FLX + 40 + i * 54} y2={FLY + FLH + 16} stroke={C.copper} strokeWidth={5} />)}
        </g>
        {SPI_Y.map((y, i) => {
          const p = clamp01(flw * 1.4 - i * 0.12);
          const hot = (i === 2 && bits.length > 0) || (i === 1 && tick);
          return <line key={i} x1={FLX + FLW} y1={y} x2={FLX + FLW + (PX - 18 - FLX - FLW) * p} y2={y} stroke={hot ? C.gold : C.copper} strokeWidth={hot ? 6 : 5} opacity={outO} />;
        })}
        {bits.map((t, i) => <rect key={i} x={lerp(PX - 40, FLX + FLW + 10, t)} y={SPI_Y[2] - 9} width={18} height={18} rx={3} fill={C.gold} />)}
        {/* picture and letter icons on the flash face */}
        <g opacity={S.ease('7.48s', 12) * outO}>
          <rect x={FLX + 34} y={FLY + 46} width={74} height={56} rx={6} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={3} />
          <path d={`M${FLX + 38},${FLY + 98} L${FLX + 60},${FLY + 70} L${FLX + 76},${FLY + 86} L${FLX + 90},${FLY + 72} L${FLX + 104},${FLY + 98} Z`} fill={rgba(C.blue, 0.6)} />
          <rect x={FLX + 132} y={FLY + 46} width={74} height={56} rx={6} fill="none" stroke={C.text} strokeWidth={3} />
          <text x={FLX + 169} y={FLY + 92} textAnchor="middle" fill={C.text} fontFamily="serif" fontSize={44} fontWeight={700}>A</text>
        </g>
        {/* LCD on a parallel ribbon */}
        <g opacity={lcd * outO}>
          <rect x={LX} y={LY} width={LW} height={LH} rx={16} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={5} />
          <rect x={LX + 26} y={LY + 26} width={LW - 52} height={LH - 52} rx={8} fill={rgba(C.bg, 0.8)} stroke={C.slate} strokeWidth={2.5} />
        </g>
        {PAR_Y.map((y, i) => {
          const hot = waves.length > 0;
          return <line key={i} x1={PX + PW + 18} y1={y} x2={PX + PW + 18 + (LX - PX - PW - 18) * rib} y2={y} stroke={hot ? C.gold : C.copper} strokeWidth={4} opacity={outO} />;
        })}
        {waves.map((t, k) => PAR_Y.map((y, i) => <rect key={k + '-' + i} x={lerp(PX + PW + 24, LX - 24, t)} y={y - 7} width={14} height={14} rx={2} fill={C.gold} />))}
        {/* backlight on one PWM line */}
        <g opacity={bl * outO}>
          <rect x={BX - 10} y={BY - 14} width={BW + 20} height={BH + 28} rx={20} fill={rgba('#fff4d6', 0.05 + 0.35 * glow * duty)} />
          <rect x={BX} y={BY} width={BW} height={BH} rx={12} fill={rgba('#ffe9b0', 0.18 + 0.6 * (scope > 0 ? 0.35 + 0.65 * glow * (duty - 1 / 3) * 3 : 0))} stroke={C.slate} strokeWidth={4} />
          <line x1={PX + PW + 18} y1={PWM_Y} x2={BX} y2={PWM_Y} stroke={C.copper} strokeWidth={5} />
        </g>
        {/* scope panel */}
        {scope > 0 ? (
          <g opacity={scope}>
            <rect x={SX - 20} y={SY} width={SW + 40} height={SH + 10} rx={14} fill={rgba(C.panel, 0.9)} stroke={C.line} strokeWidth={3} />
            {shade()}
            <path d={wave()} stroke={C.gold} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        ) : null}
        {/* driver slivers on the inside edge of each port */}
        {sliv > 0 ? (
          <g opacity={sliv}>
            <rect x={PX + 6} y={SPI_Y[0] - 16} width={16} height={SPI_Y[3] - SPI_Y[0] + 32} rx={6} fill={rgba(C.teal, 0.5)} stroke={C.teal} strokeWidth={2.5} />
            <rect x={PX + PW - 22} y={PAR_Y[0] - 14} width={16} height={PAR_Y[7] - PAR_Y[0] + 28} rx={6} fill={rgba(C.teal, 0.5)} stroke={C.teal} strokeWidth={2.5} />
            <rect x={PX + PW - 22} y={PWM_Y - 16} width={16} height={32} rx={6} fill={rgba(C.teal, 0.5)} stroke={C.teal} strokeWidth={2.5} />
          </g>
        ) : null}
        {/* labels on the SPI lines */}
        {SPI_T.map((t, i) => fl > 0 ? <text key={t} x={FLX + FLW + 14} y={SPI_Y[i] - 8} fill={C.copper} fontFamily={MONO} fontSize={22} fontWeight={700} opacity={clamp01(flw * 1.4 - i * 0.12) * outO}>{t}</text> : null)}
        <text x={PX + PW + 30} y={PWM_Y - 12} fill={C.copper} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={bl * outO}>PWM</text>
      </Svg>
      <Lb at="2.72s" x={PX} y={PY + 20} w={PW} s={34} c={C.slate} center>processor</Lb>
      <Lb at="37.60s" x={PX} y={PY + 150} w={PW} s={30} c={C.blue} center wt={600}>your code lives here</Lb>
      <Lb at="4.96s" x={FLX} y={FLY - 52} w={FLW} s={34} c={C.slate} center>flash</Lb>
      <div style={{position: 'absolute', left: 430, top: 422, opacity: fl * outO}}><Pill c={C.teal} s={28}>SPI</Pill></div>
      <Lb at="14.40s" x={415} y={650} w={360} s={28} c={C.gold} center wt={600}>one bit at a time</Lb>
      <Lb at="19.96s" x={FLX - 60} y={FLY + FLH + 30} w={FLW + 120} s={26} c={C.dim} center wt={600}>storage, not where code runs</Lb>
      <Lb at="21.92s" x={LX} y={LY - 52} w={LW} s={34} c={C.slate} center>LCD</Lb>
      <Lb at="24.20s" x={PX + PW + 20} y={PAR_Y[0] - 58} w={LX - PX - PW - 30} s={26} c={C.copper} center wt={600}>parallel</Lb>
      <Lb at="25.56s" x={PX + PW + 20} y={PAR_Y[7] + 14} w={LX - PX - PW - 30} s={26} c={C.gold} center wt={600}>many wires at once</Lb>
      <Lb at="28.56s" x={BX} y={BY + BH + 12} w={BW} s={30} c={C.slate} center>backlight</Lb>
      <Lb at="30.80s" x={SX + SW + 40} y={SY + 20} s={28} c={C.gold}>PWM</Lb>
      <Lb at="34.56s" x={SX + SW + 40} y={SY + 66} s={26} c={C.dim} wt={600}>more on-time,<br />more light</Lb>
      <Illus x={SX - 230} y={SY + 64} at="34.56s" />
      <Lb at="42.88s" x={100} y={200} w={1720} s={32} c={C.teal} center wt={700}>driver: the code that talks to one piece of hardware</Lb>
    </>
  );
};
