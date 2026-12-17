// Scenes for section 3: What to test (S3-1, S3-2)
import React from 'react';
import {C, MONO, rgba, useS, H} from '../kit';
import {Lb, Tx, Board, Layer, Draw, Tick, lerp, clamp01, mix, txt, SPI_Y} from '../motifs';

// S3-1: a schematic where only the software's four wires stay lit
const CHX = 360, CHY = 400, CHW = 200, PX = 1100;
const pinL = [440, 520, 600, 680], pinR = [440, 520, 600, 680]; // left 1..4 top-down; right 8,7,6,5 top-down
export const F06: React.FC = () => {
  const S = useS();
  const sheet = S.ease('1.88s', 16);
  const fade = S.ease('31.68s', 16); // everything but the four SPI lines greys
  const grey = (c: string) => mix(c, rgba(C.dim, 0.35), fade);
  const spiW = 4 + 2 * fade;
  const line = (d: string, k: string, len: number) => <Draw d={d} p={S.ease(k, 18)} c={C.copper} w={spiW} len={len} />;
  const csDip = S.on('30.24s') ? Math.sin(Math.PI * clamp01(S.lin('30.24s', 18))) : 0;
  const hi = S.ease('28.96s', 10);
  return (
    <>
      <H at="0.00s" color={C.copper}>Find the four wires</H>
      <Layer o={sheet}>
        {/* the sheet */}
        <rect x={100} y={240} width={1320} height={770} rx={14} fill={rgba(C.slate, 0.04)} stroke={C.line} strokeWidth={2} />
        {Array.from({length: 26}, (_, i) => <line key={'v' + i} x1={150 + i * 50} y1={250} x2={150 + i * 50} y2={1000} stroke={rgba(C.line, 0.35)} strokeWidth={1} />)}
        {Array.from({length: 15}, (_, i) => <line key={'h' + i} x1={110} y1={290 + i * 50} x2={1410} y2={290 + i * 50} stroke={rgba(C.line, 0.35)} strokeWidth={1} />)}
      </Layer>
      {/* the board that isn't here yet */}
      <Layer o={S.ease('3.68s', 14)}>
        <rect x={1490} y={380} width={320} height={380} rx={22} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="12 10" />
        <Tx x={1650} y={810} s={28} c={C.dim} w={700}>not here yet</Tx>
        {[0, 1, 2, 3].map(i => S.on('36.00s') ? <rect key={i} x={1560 + i * 50} y={560} width={26} height={26} rx={4} fill={C.copper} opacity={S.ease('36.00s', 8, i * 3)} /> : null)}
      </Layer>
      <Layer o={S.ease('5.20s', 14)}>
        {/* the chip */}
        <g>
          {pinL.map((y, i) => <line key={'l' + i} x1={CHX - 26} y1={y} x2={CHX} y2={y} stroke={grey(C.slate)} strokeWidth={4} />)}
          {pinR.map((y, i) => <line key={'r' + i} x1={CHX + CHW} y1={y} x2={CHX + CHW + 26} y2={y} stroke={grey(C.slate)} strokeWidth={4} />)}
          <rect x={CHX} y={CHY} width={CHW} height={320} rx={8} fill={rgba(C.slate, 0.1)} stroke={grey(C.slate)} strokeWidth={4} />
          <circle cx={CHX + 22} cy={CHY + 18} r={6} fill={grey(C.slate)} />
          {['CS#', 'SO', 'WP#', 'VSS'].map((t, i) => <text key={t} x={CHX + 14} y={pinL[i] + 8} fill={i === 0 || i === 1 ? C.text : grey(C.dim)} fontFamily={MONO} fontSize={24} fontWeight={700}>{t}</text>)}
          {['VCC', 'RST#', 'SCLK', 'SI'].map((t, i) => <text key={t} x={CHX + CHW - 14} y={pinR[i] + 8} textAnchor="end" fill={i >= 2 ? C.text : grey(C.dim)} fontFamily={MONO} fontSize={24} fontWeight={700}>{t}</text>)}
          <Tx x={CHX + CHW / 2} y={CHY - 22} s={28} c={grey(C.text)} w={800}>8 Mbit flash</Tx>
        </g>
        {/* the processor */}
        <rect x={PX} y={360} width={240} height={540} rx={12} fill={rgba(C.slate, 0.1)} stroke={grey(C.slate)} strokeWidth={4} />
        <Tx x={PX + 120} y={340} s={28} c={grey(C.text)} w={800}>processor</Tx>
      </Layer>
      <Layer>
        {/* the four SPI wires */}
        {line(`M${CHX - 26},440 L240,440 L240,860 L${PX},860`, '8.48s', 1700)}
        {line(`M${CHX + CHW + 26},600 L${PX},600`, '13.44s', 600)}
        {line(`M${PX},680 L${CHX + CHW + 26},680`, '16.08s', 600)}
        {line(`M${CHX - 26},520 L290,520 L290,810 L${PX},810`, '21.60s', 1700)}
        {S.on('16.08s') ? <polygon points={`${CHX + CHW + 34},680 ${CHX + CHW + 58},668 ${CHX + CHW + 58},692`} fill={C.copper} opacity={S.ease('16.08s', 10, 12)} /> : null}
        {S.on('21.60s') ? <polygon points={`${PX - 8},810 ${PX - 32},798 ${PX - 32},822`} fill={C.copper} opacity={S.ease('21.60s', 10, 14)} /> : null}
        {/* processor-side names */}
        {([['FlashCS#', 860, '8.48s'], ['uSCLK', 600, '13.44s'], ['uMOSI', 680, '16.08s'], ['uMISO', 810, '21.60s']] as [string, number, string][]).map(([t, y, k]) => (
          <g key={t} opacity={S.ease(k, 10, 10)}><text x={PX + 16} y={y + 8} fill={C.copper} fontFamily={MONO} fontSize={24} fontWeight={700}>{t}</text></g>
        ))}
        <g opacity={S.ease('8.48s', 10, 10) * (1 - fade)}><text x={PX - 20} y={892} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>chip select</text></g>
        <g opacity={S.ease('13.44s', 10, 10) * (1 - fade)}><text x={PX - 20} y={590} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>clock</text></g>
        {/* the quiet pins: power, ground, pull-ups */}
        <g opacity={S.ease('24.44s', 12)}>
          <path d={`M${CHX + CHW + 26},440 L640,440 L640,300`} fill="none" stroke={grey(C.slate)} strokeWidth={3} />
          <line x1={200} y1={300} x2={900} y2={300} stroke={grey(C.slate)} strokeWidth={4} />
          <Tx x={910} y={308} s={26} c={grey(C.text)} a="start" w={700}>3.3 V</Tx>
        </g>
        <g opacity={S.ease('25.12s', 12)}>
          <path d={`M${CHX - 26},680 L330,680 L330,740`} fill="none" stroke={grey(C.slate)} strokeWidth={3} />
          <line x1={306} y1={740} x2={354} y2={740} stroke={grey(C.slate)} strokeWidth={4} />
          <line x1={314} y1={750} x2={346} y2={750} stroke={grey(C.slate)} strokeWidth={4} />
          <line x1={322} y1={760} x2={338} y2={760} stroke={grey(C.slate)} strokeWidth={4} />
        </g>
        {S.on('26.16s') ? (
          <g opacity={S.ease('26.16s', 12)}>
            {/* pull-up on CS#: from the CS# route up to the rail */}
            <line x1={240} y1={440} x2={240} y2={420} stroke={grey(C.slate)} strokeWidth={3} />
            <path d="M240,420 l-12,-6 l24,-10 l-24,-10 l24,-10 l-24,-10 l24,-10 l-12,-6 L240,300" fill="none" stroke={grey(C.slate)} strokeWidth={3} />
            {/* pull-up on RST# */}
            <path d={`M${CHX + CHW + 26},520 L760,520 L760,420`} fill="none" stroke={grey(C.slate)} strokeWidth={3} />
            <path d="M760,420 l-12,-6 l24,-10 l-24,-10 l24,-10 l-24,-10 l24,-10 l-12,-6 L760,300" fill="none" stroke={grey(C.slate)} strokeWidth={3} />
            <Tx x={790} y={380} s={24} c={grey(C.dim)} a="start" w={600}>pull-ups</Tx>
          </g>
        ) : null}
        {/* level markers: high, CS# dips once */}
        {hi > 0 ? (
          <g opacity={hi * (1 - fade)}>
            {[[176, 480 + csDip * 30], [800, 500]].map(([x, y], i) => (
              <g key={i}>
                <rect x={x - 40} y={y - 22} width={80} height={36} rx={8} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={2.5} />
                <Tx x={x} y={y + 6} s={22} c={C.gold} w={800} mono>{i === 0 && csDip > 0.5 ? 'low' : 'high'}</Tx>
              </g>
            ))}
          </g>
        ) : null}
      </Layer>
      <Lb at="32.88s" x={1450} y={880} w={400} s={34} c={C.copper} wrap center>these four matter to software</Lb>
    </>
  );
};

// S3-2: the flash test's footprint swallows the other two checks
const ROWS: [string, string, string, string][] = [
  ['the I/O lines move', 'DMM, outside', '4.48s', '8.88s'],
  ['SPI sends and receives bytes', 'logic analyzer, outside', '11.36s', '15.56s'],
  ['the flash reads and writes', 'the test reports it, inside', '19.12s', '22.48s'],
];
export const F07: React.FC = () => {
  const S = useS();
  const BX = 130, BY = 330, BS = 0.78;
  const bx = (lx: number) => BX + lx * BS, by = (ly: number) => BY + ly * BS;
  const fp = S.ease('26.32s', 18);
  const widen = S.ease('28.40s', 18) * (1 - S.ease('31.92s', 16));
  const failed = S.ease('31.92s', 10);
  const RY = [370, 530, 690], RH = 140, TX = 880, TW = 940;
  const ok = S.ease('30.80s', 10) * (1 - failed);
  const ready = S.ease('32.88s', 10);
  const brTop = lerp(RY[2], RY[0], widen), brBot = RY[2] + RH;
  return (
    <>
      <H at="0.00s" color={C.copper}>Three questions, three tools</H>
      <Layer>
        <g opacity={S.ease('0.56s', 14)}>
          <rect x={100} y={300} width={660} height={400} rx={26} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="12 10" />
          <Tx x={124} y={290} s={28} c={C.dim} a="start" w={800}>inside</Tx>
          <Tx x={680} y={950} s={28} c={C.dim} w={800}>outside</Tx>
          <Board x={BX} y={BY} s={BS} labels={false} code={1} power={C.green} />
        </g>
        {/* DMM from outside to a pin */}
        {S.on('8.88s') ? (
          <g opacity={S.ease('8.88s', 10)}>
            <rect x={130} y={790} width={170} height={110} rx={14} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
            <rect x={148} y={806} width={134} height={44} rx={6} fill="#0b0d12" />
            <Tx x={215} y={884} s={24} c={C.slate} w={800}>DMM</Tx>
            <Draw d={`M300,820 C340,790 ${bx(140)},${by(420)} ${bx(153)},${by(358)}`} p={S.ease('8.88s', 16)} c={C.red} w={4} len={500} />
          </g>
        ) : null}
        {/* logic analyzer clips onto the SPI lines from outside */}
        {S.on('15.56s') ? (
          <g opacity={S.ease('15.56s', 10)}>
            <rect x={480} y={740} width={250} height={70} rx={12} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
            <Tx x={605} y={786} s={24} c={C.slate} w={800}>logic analyzer</Tx>
            {SPI_Y.map((ly, i) => (
              <Draw key={i} d={`M${520 + i * 56},740 C${520 + i * 56},680 ${bx(360 + i * 30)},${by(330)} ${bx(360 + i * 30)},${by(ly)}`} p={S.ease('15.56s', 16, i * 3)} c={C.gold} w={3} len={600} />
            ))}
          </g>
        ) : null}
        {/* a log line from inside to the debug output */}
        {S.on('22.48s') ? (
          <g opacity={S.ease('22.48s', 10)}>
            <rect x={300} y={910} width={260} height={60} rx={10} fill="#0b0d12" stroke={C.blue} strokeWidth={2.5} />
            <Tx x={430} y={950} s={24} c={C.blue} w={700}>debug output</Tx>
            <Draw d={`M${bx(240)},${by(354)} C${bx(240)},${by(520)} 420,800 430,910`} p={S.ease('22.48s', 16)} c={C.blue} w={4} len={600} dash={undefined} />
          </g>
        ) : null}
        {/* the flash test's footprint on the board */}
        {fp > 0 ? (
          <rect x={bx(50)} y={by(90)} width={(700 - 50) * BS} height={(330 - 90) * BS + 20} rx={18} fill={rgba(failed > 0.5 ? C.red : C.green, 0.06)} stroke={mix(C.green, C.red, failed)} strokeWidth={5} opacity={fp} strokeDasharray={`${2400 * fp} 2400`} />
        ) : null}
        {fp > 0 ? (
          <g opacity={fp}>
            <line x1={TX + TW + 18} y1={brTop + 6} x2={TX + TW + 18} y2={brBot - 6} stroke={mix(C.green, C.red, failed)} strokeWidth={6} strokeLinecap="round" />
            <line x1={760} y1={by(200)} x2={TX - 12} y2={(brTop + brBot) / 2} stroke={mix(C.green, C.red, failed)} strokeWidth={3} strokeDasharray="8 8" />
          </g>
        ) : null}
      </Layer>
      {/* the table */}
      <Lb at="2.48s" x={TX + 20} y={300} s={26} c={C.dim} wt={800} style={{letterSpacing: 2, textTransform: 'uppercase'}}>what must work</Lb>
      <Lb at="2.48s" x={TX + 520} y={300} s={26} c={C.dim} wt={800} style={{letterSpacing: 2, textTransform: 'uppercase'}}>how you'll know</Lb>
      {ROWS.map(([a, b, k1, k2], i) => {
        const tickO = i < 2 ? ok : 0;
        return (
          <React.Fragment key={a}>
            {S.on(k1) ? (
              <div style={{position: 'absolute', left: TX, top: RY[i], width: TW, height: RH, borderRadius: 16, boxSizing: 'border-box', border: `2.5px solid ${i < 2 ? mix(C.line, C.green, tickO) : C.line}`, background: rgba(C.panel2, 0.9), opacity: S.ease(k1, 10)}}>
                <div style={{position: 'absolute', left: 24, top: 0, height: RH, width: 460, display: 'flex', alignItems: 'center', ...txt(32, 700, C.text), whiteSpace: 'normal'}}>{a}</div>
                {S.on(k2) ? <div style={{position: 'absolute', left: 520, top: 0, height: RH, width: 390, display: 'flex', alignItems: 'center', ...txt(30, 600, i === 2 ? C.blue : C.gold), whiteSpace: 'normal', opacity: S.ease(k2, 10)}}>{b}</div> : null}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <Layer>
        {[0, 1].map(i => ok > 0 ? <Tick key={i} x={TX + TW - 40} y={RY[i] + 30} p={ok} /> : null)}
        {ready > 0 ? (
          <g opacity={ready}>
            {[0, 1].map(i => <rect key={i} x={TX + TW - 112} y={RY[i] + 12} width={96} height={38} rx={10} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={2} />)}
            {[0, 1].map(i => <Tx key={'t' + i} x={TX + TW - 64} y={RY[i] + 40} s={24} c={C.gold} w={800}>ready</Tx>)}
          </g>
        ) : null}
        {S.on('34.24s') ? <g opacity={S.ease('34.24s', 8)}><circle cx={TX - 46} cy={RY[1] - 10} r={26} fill={rgba(C.gold, 0.15)} stroke={C.gold} strokeWidth={3} /><Tx x={TX - 46} y={RY[1] + 1} s={32} c={C.gold} w={800}>?</Tx></g> : null}
      </Layer>
      <Lb at="26.32s" x={TX} y={860} w={TW} s={32} c={C.green} center out="31.92s">the flash test uses pins, bus and chip</Lb>
      <Lb at="31.92s" x={TX} y={860} w={TW} s={32} c={C.red} center>if it fails, the other two find out why</Lb>
    </>
  );
};
