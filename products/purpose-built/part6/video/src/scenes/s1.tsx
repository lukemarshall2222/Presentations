// Scenes for section 1: What you need first (S1-1)
import React from 'react';
import {C, MONO, rgba, useS, H} from '../kit';
import {Illus} from '../fx';
import {Tx, Board, Layer, PANEL, lerp, clamp01, mix} from '../motifs';

const CX = [130, 555, 980, 1405], CY = 380, CW = 395, CH = 590;
const TITLES: [string, string, string][] = [['bring-up', 's1', C.blue], ['tools', 's2', C.gold], ['SPI', 's3', C.copper], ['log', 's4', C.blue]];

// S1-1: a pilot's kneeboard of four clipped cards, each with one live instrument
export const F03: React.FC = () => {
  const S = useS();
  const kb = S.ease('0.00s', 16);
  // card 2: the meter and the analyzer
  const volts = 3.3 * S.ease('9.28s', 24);
  const scroll = S.on('12.56s') ? Math.min(S.f, S.at('14.84s')) - S.at('12.56s') : 0;
  // card 3: SPI timing
  const csLow = S.ease('19.68s', 8);
  const clk = S.on('21.28s') ? S.f - S.at('21.28s') : -1;
  const outN = S.on('22.00s') ? Math.min(6, Math.floor((S.f - S.at('22.00s')) / 8) + 1) : 0;
  const backN = S.on('23.88s') ? Math.min(6, Math.floor((S.f - S.at('23.88s')) / 8) + 1) : 0;
  const ul = (k: string) => S.ease(k, 12);
  const trace = (i: number) => {
    const pts: string[] = [];
    const x0 = CX[1] + 40, x1 = CX[1] + CW - 30, y0 = CY + 400 + i * 40;
    const span = (x1 - x0) * clamp01(scroll / (S.at('14.84s') - S.at('12.56s')));
    for (let x = 0; x <= span; x += 4) {
      const v = Math.floor((x + i * 17) / [22, 34, 46, 28][i]) % 2;
      pts.push(`${x0 + x},${y0 - v * 22}`);
    }
    return pts.length > 1 ? <polyline key={i} points={pts.join(' ')} fill="none" stroke={C.gold} strokeWidth={3} /> : null;
  };
  const LY = [CY + 190, CY + 270, CY + 350, CY + 430]; // card 3 line heights
  const lx0 = CX[2] + 112, lx1 = CX[2] + CW - 112;
  return (
    <>
      <H at="0.00s" color={C.blue}>Four things you'll need</H>
      <Layer o={kb}>
        {/* the kneeboard */}
        <rect x={100} y={330 + (1 - kb) * 30} width={1720} height={680} rx={22} fill={PANEL} stroke={C.line} strokeWidth={3} />
        <rect x={760} y={312} width={400} height={40} rx={10} fill={C.slate} />
        <rect x={800} y={322} width={320} height={10} rx={5} fill={rgba('#ffffff', 0.25)} />
        {CX.map((x, i) => {
          const on = S.ease(TITLES[i][1], 12);
          return (
            <g key={i}>
              <rect x={x} y={CY} width={CW} height={CH} rx={12} fill="#2a2f39" stroke={mix(C.line, TITLES[i][2], on)} strokeWidth={3} />
              <g opacity={on}><Tx x={x + 26} y={CY + 52} s={32} c={TITLES[i][2]} a="start" w={800}>{TITLES[i][0]}</Tx></g>
              <line x1={x + 26} y1={CY + 72} x2={x + CW - 26} y2={CY + 72} stroke={C.line} strokeWidth={2} />
            </g>
          );
        })}
        {/* card 1: a new board, code, power */}
        {S.on('1.92s') ? (
          <g opacity={S.ease('1.92s', 10)}>
            <Board x={CX[0] + 26} y={CY + 130} s={0.45} labels={false} code={S.sp('3.52s')} power={S.on('4.64s') ? C.green : null} />
            <Tx x={CX[0] + CW / 2} y={CY + 420} s={26} c={C.text} w={600}>the first time</Tx>
            <Tx x={CX[0] + CW / 2} y={CY + 456} s={26} c={C.text} w={600}>software meets</Tx>
            <Tx x={CX[0] + CW / 2} y={CY + 492} s={26} c={C.text} w={600}>a new board</Tx>
          </g>
        ) : null}
        {/* card 2: the DMM on one pin, the logic analyzer on four */}
        {S.on('6.32s') ? (
          <g opacity={S.ease('6.32s', 10)}>
            <rect x={CX[1] + 30} y={CY + 100} width={150} height={150} rx={18} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
            <rect x={CX[1] + 46} y={CY + 118} width={118} height={56} rx={6} fill="#0b0d12" />
            <text x={CX[1] + 152} y={CY + 158} textAnchor="end" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>{volts.toFixed(1)} V</text>
            <Tx x={CX[1] + 105} y={CY + 228} s={24} c={C.slate} w={800}>DMM</Tx>
            <rect x={CX[1] + 300} y={CY + 150} width={60} height={14} fill={C.copper} />
            <path d={`M${CX[1] + 180},${CY + 200} C${CX[1] + 240},${CY + 210} ${CX[1] + 260},${CY + 160} ${lerp(CX[1] + 250, CX[1] + 298, S.ease('6.32s', 16))},${CY + 157}`} fill="none" stroke={C.red} strokeWidth={4} />
            <Tx x={CX[1] + 330} y={CY + 210} s={24} c={C.dim} w={600}>one pin</Tx>
          </g>
        ) : null}
        {S.on('11.92s') ? (
          <g opacity={S.ease('11.92s', 10)}>
            <Tx x={CX[1] + 30} y={CY + 320} s={26} c={C.text} a="start" w={700}>logic analyzer</Tx>
            {[0, 1, 2, 3].map(i => (
              <g key={i}>
                <rect x={CX[1] + 30} y={CY + 386 + i * 40} width={12} height={12} fill={C.copper} />
                <rect x={CX[1] + 26} y={CY + 380 + i * 40 - lerp(40, 0, S.ease('11.92s', 10, i * 2))} width={20} height={8} rx={3} fill={C.slate} />
              </g>
            ))}
            {[0, 1, 2, 3].map(trace)}
            <Tx x={CX[1] + CW / 2} y={CY + 562} s={24} c={C.dim} w={600}>several lines, over time</Tx>
          </g>
        ) : null}
        {/* card 3: SPI */}
        {S.on('s3') ? (
          <g opacity={S.ease('s3', 12)}>
            <rect x={CX[2] + 22} y={CY + 150} width={88} height={320} rx={10} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={3} />
            <text x={CX[2] + 66} y={CY + 310} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={24} transform={`rotate(-90 ${CX[2] + 66} ${CY + 310})`}>processor</text>
            <rect x={CX[2] + CW - 110} y={CY + 150} width={88} height={320} rx={10} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={3} />
            <text x={CX[2] + CW - 66} y={CY + 310} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={24} transform={`rotate(-90 ${CX[2] + CW - 66} ${CY + 310})`}>flash chip</text>
            {LY.map((ly, i) => (
              <g key={i}>
                <line x1={lx0} y1={ly + (i === 0 ? csLow * 8 : 0)} x2={lx1} y2={ly + (i === 0 ? csLow * 8 : 0)} stroke={C.copper} strokeWidth={4} />
                <text x={(lx0 + lx1) / 2} y={ly - 14} textAnchor="middle" fill={C.copper} fontFamily={MONO} fontWeight={700} fontSize={22}>{['CS#', 'SCLK', 'MOSI', 'MISO'][i]}</text>
              </g>
            ))}
            {csLow > 0 ? <g opacity={csLow}><Tx x={(lx0 + lx1) / 2 + 58} y={LY[0] - 14} s={22} c={C.gold} w={700} mono>low</Tx></g> : null}
            {clk >= 0 ? [0, 1, 2, 3, 4, 5].map(k => {
              const xx = lx0 + ((clk * 3 + k * 30) % (lx1 - lx0));
              return <line key={k} x1={xx} y1={LY[1] - 10} x2={xx} y2={LY[1] + 10} stroke={C.gold} strokeWidth={4} />;
            }) : null}
            {Array.from({length: outN}, (_, k) => <rect key={'o' + k} x={lerp(lx0 + 4, lx1 - 22, (outN - 1 - k) / 6) } y={LY[2] - 9} width={18} height={18} rx={3} fill={C.lilac} />)}
            {Array.from({length: backN}, (_, k) => <rect key={'b' + k} x={lerp(lx1 - 22, lx0 + 4, (backN - 1 - k) / 6)} y={LY[3] - 9} width={18} height={18} rx={3} fill={C.lilac} />)}
            <Tx x={CX[2] + CW / 2} y={CY + 530} s={24} c={C.dim} w={600}>a four-wire serial bus</Tx>
          </g>
        ) : null}
        {/* card 4: the log call */}
        {S.on('s4') ? (
          <g opacity={S.ease('s4', 12)}>
            <rect x={CX[3] + 20} y={CY + 100} width={CW - 40} height={190} rx={12} fill="#0f1218" stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
            <rect x={CX[3] + 20} y={CY + 100} width={8} height={190} fill={C.blue} />
            {['Log(LogUnitTest,', '    LogLevelError,', '    "…");'].map((t, i) => (
              <text key={i} x={CX[3] + 44} y={CY + 150 + i * 48} fill={C.text} fontFamily={MONO} fontWeight={500} fontSize={26} style={{whiteSpace: 'pre'}}>{t}</text>
            ))}
            {([['29.12s', 'which part', 106, 172, 0], ['30.48s', 'how serious', 106, 203, 1], ['31.60s', 'a message', 106, 47, 2]] as [string, string, number, number, number][]).map(([k, t, ox, w, i]) => (
              <g key={t} opacity={ul(k)}>
                <line x1={CX[3] + ox} y1={CY + 160 + i * 48} x2={CX[3] + ox + w * ul(k)} y2={CY + 160 + i * 48} stroke={C.gold} strokeWidth={4} />
                <Tx x={CX[3] + 58} y={CY + 340 + i * 38} s={26} c={C.gold} a="start" w={700}>{t}</Tx>
                <circle cx={CX[3] + 40} cy={CY + 331 + i * 38} r={7} fill={C.gold} />
              </g>
            ))}
            {S.on('31.60s') ? (
              <g opacity={S.ease('31.60s', 10, 6)}>
                <rect x={CX[3] + 20} y={CY + 466} width={CW - 40} height={70} rx={10} fill="#0b0d12" stroke={C.line} strokeWidth={2} />
                <text x={CX[3] + 38} y={CY + 510} fill="#cfd6c6" fontFamily={MONO} fontSize={22}>unit test · error · …</text>
              </g>
            ) : null}
          </g>
        ) : null}
      </Layer>
      <Illus x={CX[1] + 200} y={CY + 108} at="9.28s" t="for example" />
      <Illus x={CX[3] + 24} y={CY + CH - 40} at="31.60s" t="for example" />
    </>
  );
};
