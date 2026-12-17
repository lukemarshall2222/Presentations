// Scenes for section 4: A flash test (S4-1 … S4-8)
import React from 'react';
import {brightness} from '@remotion/effects/brightness';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, MONO, FONT, rgba, useS, In, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Board, Layer, Cells, CodeCard, Draw, Tick, Cross, Checklist, CapLamp, PanelFace, hex2, exByte, lerp, clamp01, mix, bump, txt, kf, PANEL, CAPOFF, codeLH, codePad} from '../motifs';

/** A labelled chip icon. */
const Chip: React.FC<{x: number; y: number; w?: number; h?: number; t: string; c?: string; o?: number}> = ({x, y, w = 150, h = 90, t, c = C.slate, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2, 3].map(i => <g key={i}><rect x={x - 10} y={y + 14 + i * 18} width={10} height={8} fill={C.copper} /><rect x={x + w} y={y + 14 + i * 18} width={10} height={8} fill={C.copper} /></g>)}
    <rect x={x} y={y} width={w} height={h} rx={10} fill={rgba(c, 0.14)} stroke={c} strokeWidth={3} />
    <Tx x={x + w / 2} y={y + h / 2 + 10} s={28} c={C.text} w={800}>{t}</Tx>
  </g>
);

// S4-1: the power cut. RAM goes blank, flash keeps its bytes; an erase that only sweeps whole sectors
export const F08: React.FC = () => {
  const S = useS();
  const dark = S.ease('4.88s', S.at('5.20s') - S.at('4.88s')) * (1 - S.ease('6.88s', S.at('8.00s') - S.at('6.88s')));
  const fxOn = S.on('4.88s') && !S.on('8.00s', 4);
  const cleared = S.on('6.40s');
  const ph1 = 1 - S.ease('s2', 14);
  // phase 2: an EEPROM row and a flash row
  const ROWX = 420, CW = 64, G = 6, EY = 400, FY = 540;
  const er = S.on('15.84s') && !S.on('15.84s', 16);
  const wByte = S.on('19.88s') ? S.ease('19.88s', 10) : 0;
  const wSingle = S.on('22.52s') ? S.ease('22.52s', 10) : 0;
  const eTry = S.on('24.16s') && !S.on('25.52s');
  const wipe = S.ease('25.52s', 16);
  const pull = S.ease('32.80s', 30);
  const cnt = Math.round(256 * S.ease('35.36s', 36));
  const eepO = S.ease('s2', 14) * (1 - S.ease('s3', 14));
  const flashVal = (i: number) => {
    if (er) return null;
    if (S.on('25.52s') && (i * (CW + G)) / (16 * (CW + G)) < wipe) return null;
    if (i === 9 && S.on('22.52s')) return '3C';
    return exByte(i, 3);
  };
  const eepVal = (i: number) => (er ? null : i === 5 && S.on('19.88s') ? 'A7' : exByte(i, 5));
  const bands = Array.from({length: 13}, (_, k) => k - 6);
  const wFlash = S.on('37.84s') ? bump(S.lin('37.84s', 20)) : 0;
  const eFlash = S.on('39.68s') ? bump(S.lin('39.68s', 20)) : 0;
  // pulled back: scale 0.36 around the band's centre, moved to the left half
  const sc = lerp(1, 0.36, pull), cx0 = ROWX + 8 * (CW + G), cy0 = FY + CW / 2;
  const tx = lerp(0, 760 - cx0, pull), ty = lerp(0, 560 - cy0, pull);
  return (
    <Fx x={0} y={0} w={1920} h={1080} effects={fxOn ? [brightness({amount: -clamp01(dark)})] : []}>
      <Layer>
        {/* phase 1: flash and RAM grids */}
        <g opacity={ph1 * S.ease('0.08s', 14)}>
          <Tx x={531} y={300} s={44} c={C.lilac} w={800}>flash</Tx>
          <Tx x={1391} y={300} s={44} c={C.text} w={800}>RAM</Tx>
          <Cells x={200} y={330} cols={8} n={32} cw={74} gap={10} fs={28} val={i => exByte(i, 2)} />
          <Cells x={1060} y={330} cols={8} n={32} cw={74} gap={10} fs={28} base={C.text} val={i => (cleared ? null : exByte(i, 9))} stroke={() => rgba(C.text, 0.4)} fill={() => rgba(C.text, 0.06)} tc={() => C.text} />
          {S.on('8.00s') ? <g opacity={S.ease('8.00s', 10)}><Tx x={1391} y={720} s={36} c={C.dim} w={700}>blank: volatile</Tx></g> : null}
          {S.on('8.40s') ? <g opacity={S.ease('8.40s', 10)}><Tx x={531} y={720} s={36} c={C.lilac} w={700}>kept: nonvolatile</Tx></g> : null}
          {S.on('9.84s') ? <Chip x={260} y={790} t="ROM" c={C.slate} o={S.ease('9.84s', 10)} /> : null}
          {S.on('10.56s') ? <Chip x={600} y={790} w={190} t="EEPROM" c={C.slate} o={S.ease('10.56s', 10)} /> : null}
        </g>
        {/* phase 2 */}
        {S.on('s2') ? (
          <g>
            <g opacity={eepO}>
              <Tx x={ROWX - 30} y={EY + 42} s={32} c={C.text} a="end" w={800}>EEPROM</Tx>
              <Cells x={ROWX} y={EY} cols={16} n={16} cw={CW} gap={G} fs={24} val={eepVal} fill={i => (i === 5 && wByte > 0 ? rgba(C.lilac, 0.12 + 0.4 * bump(wByte)) : rgba(C.lilac, 0.12))} />
              {wByte > 0 && !S.on('s3') ? <path d={`M${ROWX + 5 * (CW + G) + CW / 2},${EY - 14} l-14,-24 l28,0 Z`} fill={C.blue} /> : null}
            </g>
            <g transform={`translate(${tx},${ty}) translate(${cx0},${cy0}) scale(${sc}) translate(${-cx0},${-cy0})`}>
              {bands.map(k => k === 0 ? null : (
                <g key={k} opacity={pull * (eFlash > 0 && k === -3 ? 1 : 0.8)}>
                  <rect x={ROWX} y={FY + k * 90} width={16 * (CW + G) - G} height={CW} rx={8} fill={k === -3 && eFlash > 0 ? rgba(C.red, 0.15 + 0.5 * eFlash) : rgba(C.lilac, 0.16)} stroke={C.lilac} strokeWidth={3 / sc * 0.6} />
                  {k === 3 && wFlash > 0 ? <rect x={ROWX + 7 * (CW + G)} y={FY + k * 90} width={CW} height={CW} rx={6} fill={rgba(C.blue, wFlash)} /> : null}
                </g>
              ))}
              {pull > 0 ? <text x={ROWX + 8 * (CW + G)} y={FY - 6 * 90 - 60} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={80} fontWeight={800} opacity={pull}>⋮</text> : null}
              <Tx x={ROWX - 30} y={FY + 42} s={32} c={C.lilac} a="end" w={800} o={1 - pull}>flash</Tx>
              <Cells x={ROWX} y={FY} cols={16} n={16} cw={CW} gap={G} fs={24} val={flashVal} fill={i => (i === 9 && wSingle > 0 ? rgba(C.lilac, 0.12 + 0.4 * bump(wSingle)) : rgba(C.lilac, 0.12))} />
              {wSingle > 0 && !S.on('s3') ? <path d={`M${ROWX + 9 * (CW + G) + CW / 2},${FY - 14} l-14,-24 l28,0 Z`} fill={C.blue} /> : null}
              {eTry ? (
                <g>
                  <rect x={ROWX + 4 * (CW + G) - 4} y={FY - 60} width={CW + 8} height={36} rx={8} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={3} />
                  <Tx x={ROWX + 4 * (CW + G) + CW / 2} y={FY - 34} s={22} c={C.red} w={800}>erase</Tx>
                  <Cross x={ROWX + 4 * (CW + G) + CW / 2} y={FY + CW + 40} s={0.8} p={S.ease('24.16s', 8, 12)} />
                </g>
              ) : null}
              {wipe > 0 && wipe < 1 ? <rect x={ROWX + wipe * 16 * (CW + G) - 6} y={FY - 12} width={12} height={CW + 24} rx={6} fill={C.red} /> : null}
              {S.on('26.24s') ? (
                <g opacity={S.ease('26.24s', 10) * (1 - pull)}>
                  <path d={`M${ROWX},${FY + CW + 18} l0,16 L${ROWX + 16 * (CW + G) - G},${FY + CW + 34} l0,-16`} fill="none" stroke={C.lilac} strokeWidth={4} />
                  <Tx x={ROWX + 8 * (CW + G)} y={FY + CW + 82} s={36} c={C.lilac} w={800}>sector</Tx>
                </g>
              ) : null}
            </g>
          </g>
        ) : null}
      </Layer>
      <Lb at="15.84s" x={ROWX} y={300} s={34} c={C.text} out="s3">erase and rewrite</Lb>
      <Lb at="24.16s" d={14} x={ROWX} y={300} s={34} c={C.red} out="26.24s">can't erase one cell</Lb>
      <Lb at="28.96s" x={ROWX + 340} y={700} s={44} c={C.lilac} mono out="32.80s">4 KB</Lb>
      <Lb at="30.24s" x={ROWX + 500} y={700} s={44} c={C.lilac} mono out="32.80s">= 4,096 bytes</Lb>
      {S.on('35.36s') ? (
        <div style={{position: 'absolute', left: 1080, top: 380, opacity: S.ease('35.36s', 10)}}>
          <div style={{...txt(110, 800, C.lilac, true)}}>{cnt}</div>
          <div style={{...txt(36, 700, C.text)}}>sectors of 4 KB</div>
        </div>
      ) : null}
      <Lb at="35.36s" d={12} x={1080} y={640} s={36} c={C.text} mono>8 Mbit = 1 MB = 256 × 4 KB</Lb>
      <Lb at="37.84s" x={1080} y={760} s={34} c={C.blue}>write: a byte</Lb>
      <Lb at="39.68s" x={1080} y={820} s={34} c={C.red}>erase: only a sector</Lb>
      <Illus x={1600} y={140} at="0.08s" t="for example" />
    </Fx>
  );
};

// S4-2: a sector that frays with every erase; scribble, magnifier and snapshot for the three test kinds
export const F09: React.FC = () => {
  const S = useS();
  const SX = 350, SY = 300, CW = 70, G = 6, N = 64;
  const restored = S.on('6.00s');
  const scrib = S.on('3.04s') && !restored ? S.ease('3.04s', 24) : 0;
  const mag = S.on('7.20s') ? S.lin('7.20s', 60) : -1;
  const uWrite = S.on('12.88s') ? clamp01((S.f - S.at('12.88s')) / (S.at('14.08s') - S.at('12.88s'))) : 0;
  const uChanged = S.on('12.88s') && !S.on('14.08s');
  const rough = S.ease('15.60s', S.at('19.28s') - S.at('15.60s'));
  const fxOn = S.on('15.60s') && !S.on('21.92s');
  const shrink = S.ease('21.92s', 20);
  const cycles = Math.round(100000 * S.ease('15.60s', S.at('17.56s') - S.at('15.60s')));
  const sweep = S.on('15.60s') && !S.on('21.92s') ? ((S.f - S.at('15.60s')) % 24) / 24 : -1;
  const val = (i: number) => {
    if (scrib > 0 && i / N < scrib * 1.1 && (i * 7) % 3 !== 0) return exByte(i, 11);
    if (uChanged && i / N < uWrite && i % 2 === 0) return exByte(i, 13);
    return exByte(i, 4);
  };
  const tc = (i: number) => (scrib > 0 && i / N < scrib * 1.1 && (i * 7) % 3 !== 0 ? C.red : uChanged && i / N < uWrite && i % 2 === 0 ? C.blue : C.lilac);
  const s5 = S.ease('s5', 14);
  const sx = (i: number) => SX + (i % 16) * (CW + G), sy = (i: number) => SY + Math.floor(i / 16) * (CW + G);
  const sector = (
    <svg width={1260} height={340} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${-SX + 20},${-SY + 20})`}>
        <Cells x={SX} y={SY} cols={16} n={N} cw={CW} gap={G} fs={26} val={val} tc={tc} />
        {sweep >= 0 ? <rect x={SX + sweep * 16 * (CW + G)} y={SY - 8} width={10} height={4 * (CW + G) + 8} rx={5} fill={C.red} opacity={0.8} /> : null}
      </g>
    </svg>
  );
  const listO = 1 - S.ease('s4', 10);
  return (
    <>
      {/* the sector (frays under the effect), then shrinks into a badge */}
      <div style={{position: 'absolute', left: lerp(SX - 20, 1560, shrink), top: lerp(SY - 20, 140, shrink), width: 1260, height: 340, transform: `scale(${lerp(1, 0.2, shrink)})`, transformOrigin: '0 0', opacity: (S.ease('0.80s', 12)) * (1 - s5)}}>
        <Fx x={0} y={0} w={1260} h={340} effects={fxOn ? [roughenEdges({amount: clamp01(rough), border: 9, scale: 0.6, seed: 231.2})] : []}>
          {sector}
        </Fx>
      </div>
      {shrink > 0.9 && !S.on('s5') ? <Lb at="21.92s" d={14} x={1590} y={220} s={30} c={C.red}>worn</Lb> : null}
      <Layer>
        {/* scribble */}
        {scrib > 0 ? <Draw d={`M${SX},${SY + 40} l120,190 l90,-200 l110,220 l100,-210 l130,230 l90,-220 l120,200 l110,-190 l130,210`} p={scrib} c={C.red} w={5} len={3200} o={0.8} /> : null}
        {/* magnifier */}
        {mag >= 0 && mag < 1 && !S.on('s3') ? (
          <g transform={`translate(${SX + mag * 16 * (CW + G)},${SY + 150})`}>
            <circle cx={0} cy={0} r={60} fill={rgba(C.blue, 0.06)} stroke={C.blue} strokeWidth={6} />
            <line x1={42} y1={42} x2={90} y2={90} stroke={C.blue} strokeWidth={12} strokeLinecap="round" />
          </g>
        ) : null}
        {/* version and graphics labels */}
        {S.on('9.68s') && !S.on('15.04s') ? (
          <g opacity={S.ease('9.68s', 10) * (1 - S.ease('s4', 10))}>
            <path d={`M${sx(0)},${SY - 14} l0,-12 L${sx(5) + CW},${SY - 26} l0,12`} fill="none" stroke={C.teal} strokeWidth={3} />
            <Tx x={(sx(0) + sx(5) + CW) / 2} y={SY - 40} s={26} c={C.teal} w={700}>version</Tx>
          </g>
        ) : null}
        {S.on('10.24s') && !S.on('15.04s') ? (
          <g opacity={S.ease('10.24s', 10) * (1 - S.ease('s4', 10))}>
            <path d={`M${sx(7)},${SY - 14} l0,-12 L${sx(15) + CW},${SY - 26} l0,12`} fill="none" stroke={C.teal} strokeWidth={3} />
            <Tx x={(sx(7) + sx(15) + CW) / 2} y={SY - 40} s={26} c={C.teal} w={700}>graphics data</Tx>
          </g>
        ) : null}
        {/* snapshot outline and write head */}
        {S.on('12.88s') && !S.on('s4') ? (
          <g opacity={1 - S.ease('s4', 8)}>
            <rect x={SX - 10} y={SY - 10} width={16 * (CW + G) + 14} height={4 * (CW + G) + 14} rx={12} fill="none" stroke={S.on('14.08s') ? C.green : C.dim} strokeWidth={3} strokeDasharray="6 8" />
            {uChanged ? <path d={`M${SX + uWrite * 16 * (CW + G)},${SY - 16} l-14,-24 l28,0 Z`} fill={C.blue} /> : null}
          </g>
        ) : null}
        {/* the cycle counter */}
        {S.on('15.60s') && !S.on('21.92s', 10) ? (
          <g opacity={S.ease('15.60s', 10) * (1 - S.ease('21.92s', 10))}>
            <rect x={SX} y={SY + 330} width={480} height={110} rx={16} fill={PANEL} stroke={C.gold} strokeWidth={3} />
            <text x={SX + 30} y={SY + 404} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={52}>{cycles.toLocaleString('en-US')}</text>
            <Tx x={SX + 500} y={SY + 380} s={30} c={C.gold} a="start" w={700}>erase/write cycles</Tx>
            {S.on('17.56s') ? <Tx x={SX + 500} y={SY + 420} s={28} c={C.dim} a="start" w={600}>~100,000 (often)</Tx> : null}
            {S.on('20.24s') ? <Tx x={SX + 500} y={SY + 470} s={28} c={C.dim} a="start" w={600} it>the datasheet gives the number</Tx> : null}
          </g>
        ) : null}
        {/* POST tag, full test struck */}
        {S.on('23.76s') ? (
          <g opacity={S.ease('23.76s', 10) * (1 - s5)}>
            <rect x={560} y={420} width={800} height={150} rx={18} fill={rgba(C.blue, 0.1)} stroke={C.blue} strokeWidth={3} />
            <Tx x={960} y={480} s={36} c={C.text} w={800}>POST</Tx>
            <Tx x={960} y={538} s={34} c={C.dim} w={700}>full flash test</Tx>
            <line x1={830} y1={527} x2={830 + 260 * S.ease('23.76s', 10, 8)} y2={527} stroke={C.red} strokeWidth={5} />
            <Cells x={650} y={630} cols={8} n={8} cw={70} gap={8} fs={26} val={i => (i === 4 && S.on('26.08s') ? null : exByte(i, 4))} fill={i => (i === 4 && S.on('26.08s') ? rgba(C.red, 0.4) : rgba(C.lilac, 0.12))} stroke={i => (i === 4 && S.on('26.08s') ? C.red : rgba(C.lilac, 0.55))} />
            {S.on('24.64s') ? <Tx x={960} y={780} s={30} c={C.text} w={600} o={S.ease('24.64s', 8)}>wears the part, can destroy data</Tx> : null}
          </g>
        ) : null}
        {/* s5: talk to the flash, read a header */}
        {s5 > 0 ? (
          <g opacity={s5}>
            <Board x={100} y={560} s={0.8} labels={false} code={1} power={C.green} spi={S.on('29.88s') && !S.on('29.88s', 40) ? S.f - S.at('29.88s') : null} flash={S.on('29.88s') ? bump(S.lin('29.88s', 30)) : 0} />
            <Cells x={SX} y={SY} cols={16} n={16} cw={CW} gap={G} fs={26} val={i => exByte(i, 4)} />
            {([['key', '32.40s', 0, 3], ['version', '33.04s', 4, 7], ['checksum', '33.76s', 8, 11]] as [string, string, number, number][]).map(([t, k, a, b]) => S.on('31.52s') ? (
              <g key={t} opacity={S.ease('31.52s', 10)}>
                <rect x={sx(a) - 6} y={SY - 8} width={sx(b) + CW - sx(a) + 12} height={CW + 16} rx={10} fill="none" stroke={S.on(k) ? C.green : C.teal} strokeWidth={4} />
                {S.on(k) ? <g opacity={S.ease(k, 8)}><Tx x={(sx(a) + sx(b) + CW) / 2} y={SY + CW + 52} s={30} c={C.text} w={700}>{t}</Tx><Tick x={(sx(a) + sx(b) + CW) / 2} y={SY + CW + 96} p={S.ease(k, 8, 4)} /></g> : null}
              </g>
            ) : null)}
            {S.on('31.52s') ? <Tx x={sx(12) + 60} y={SY + CW + 52} s={30} c={C.teal} w={800} a="start" o={S.ease('31.52s', 10)}>header</Tx> : null}
          </g>
        ) : null}
      </Layer>
      <div style={{opacity: listO}}>
        <Lb at="3.04s" x={SX} y={680} s={34} c={C.red}>bring-up test: anything goes</Lb>
        <Lb at="7.20s" x={SX} y={740} s={34} c={C.blue}>POST: read only</Lb>
        <Lb at="14.08s" x={SX} y={800} s={34} c={C.green}>unit test: leave it as you found it</Lb>
      </div>
      <div style={{opacity: 1 - S.ease('s4', 10)}}><Illus x={SX} y={250} at="0.80s" t="for example" /></div>
      {S.on('s5') ? <Illus x={SX} y={250} at="s5" t="for example" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3: the interface
const PROTO = [
  'int      FlashTest(uint32_t startAddress, uint8_t *memory, uint16_t memLength);',
  'uint16_t FlashRead(uint32_t addr, uint8_t *data, uint16_t dataLen);',
  'uint16_t FlashWrite(uint32_t addr, uint8_t *data, uint16_t dataLen);',
];
const CHW = 26 * 0.6; // JetBrains Mono advance at 24 px
/** A small round gauge with a gold target bug at 'asked' and a needle at v (0..1 of the bug). */
const Gauge: React.FC<{x: number; y: number; v: number; short?: boolean; label: string}> = ({x, y, v, short, label}) => {
  const ang = (t: number) => (-210 + 240 * t) * Math.PI / 180;
  const bugT = 0.85;
  const nt = bugT * v;
  const pt = (t: number, r: number) => [x + Math.cos(ang(t)) * r, y + Math.sin(ang(t)) * r];
  const [nx, ny] = pt(nt, 92);
  const [bx, by] = pt(bugT, 112);
  const arc = (a: number, b: number, r: number) => { const [x0, y0] = pt(a, r), [x1, y1] = pt(b, r); return `M${x0},${y0} A${r},${r} 0 ${(b - a) * 240 > 180 ? 1 : 0} 1 ${x1},${y1}`; };
  return (
    <g>
      <circle cx={x} cy={y} r={124} fill={PANEL} stroke={C.slate} strokeWidth={4} />
      <path d={arc(0, 1, 104)} fill="none" stroke={C.line} strokeWidth={6} />
      {short && v > 0.5 ? <path d={arc(nt, bugT, 104)} fill="none" stroke={C.red} strokeWidth={10} /> : null}
      <path d={`M${bx},${by} l${Math.cos(ang(bugT) + 0.25) * -26},${Math.sin(ang(bugT) + 0.25) * -26} l${Math.cos(ang(bugT) - 0.25) * 26 - Math.cos(ang(bugT) + 0.25) * 26},${Math.sin(ang(bugT) - 0.25) * 26 - Math.sin(ang(bugT) + 0.25) * 26} Z`} fill={C.gold} />
      <line x1={x} y1={y} x2={nx} y2={ny} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={10} fill={C.text} />
      <Tx x={x} y={y + 62} s={26} c={C.text} w={800} mono>{label}</Tx>
    </g>
  );
};
export const F10: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 130, LH = 44, PAD = 28;
  const tokX = (line: number, tok: string) => PX + PAD + PROTO[line].indexOf(tok) * CHW;
  const hl = (line: number, tok: string, k: string, until?: string) => {
    if (!S.on(k) || (until && S.on(until))) return null;
    return <rect x={tokX(line, tok) - 4} y={PY + 20 + line * LH - 2} width={tok.length * CHW + 8} height={LH - 2} rx={6} fill={rgba(C.gold, 0.22 * S.ease(k, 8))} stroke={C.gold} strokeWidth={2} />;
  };
  const g1 = S.ease('s1', 14) * (1 - S.ease('s2', 14));
  const needle = S.ease('11.52s', 16);
  const shortR = S.on('12.88s') ? lerp(1, 0.72, S.ease('12.88s', 12)) : 1;
  const s2o = S.ease('s2', 14) * (1 - S.ease('s3', 14));
  const drop = S.ease('15.60s', 22);
  const land = S.ease('17.92s', 16);
  // s3: sector above, RAM strip below
  const SX = 200, SY = 420, CW = 62, G = 6, SW = 16 * (CW + G) - G;
  const s3o = S.ease('s3', 14) * (1 - S.ease('s4', 12) * 0.75);
  const unroll = S.ease('19.92s', 20);
  const fit = S.ease('26.08s', 16);
  const ramW = lerp(SW * 0.62, SW, fit);
  const copy = S.ease('21.60s', 22);
  const s4o = S.ease('s4', 14);
  const single = S.lin('30.64s', 110), slab = S.ease('32.00s', 40);
  return (
    <>
      <Layer>
        <rect x={PX} y={PY} width={1300} height={PAD + 3 * LH + 16} rx={16} fill="#0f1218" stroke={C.teal} strokeWidth={2.5} opacity={S.ease('0.48s', 12)} />
        <rect x={PX} y={PY} width={10} height={PAD + 3 * LH + 16} rx={4} fill={C.teal} opacity={S.ease('0.48s', 12)} />
        {hl(0, 'startAddress', '15.60s', 's3')}
        {hl(0, 'memory', '19.92s', '20.80s')}
        {hl(0, 'memLength', '20.80s', '21.60s')}
        {hl(0, 'int', 's1', '7.44s')}
        {hl(1, 'uint16_t', '7.44s', 's2')}
        {hl(2, 'uint16_t', '8.56s', 's2')}
        {PROTO.map((t, i) => {
          const k = i === 0 ? '0.48s' : '2.96s';
          const n = Math.floor(clamp01((S.f - S.at(k, i === 2 ? 8 : 0)) / 26) * t.length);
          return S.on(k) ? <text key={i} x={PX + PAD} y={PY + 20 + i * LH + 30} fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={500} style={{whiteSpace: 'pre'}}>{t.slice(0, n)}</text> : null;
        })}
        {/* s1: error counter, two gauges */}
        {g1 > 0 ? (
          <g opacity={g1}>
            <Draw d={`M${PX - 2},${PY + 50} L66,${PY + 50} L66,435 L230,435`} p={S.ease('s1', 14)} c={C.blue} w={4} len={400} />
            <rect x={230} y={380} width={260} height={110} rx={14} fill={PANEL} stroke={C.blue} strokeWidth={3} />
            <text x={360} y={452} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={48}>0</text>
            <Tx x={360} y={530} s={28} c={C.text} w={700}>errors found</Tx>
            {S.on('7.44s') ? <g opacity={S.ease('7.44s', 10)}><Gauge x={820} y={560} v={needle * shortR} short label="FlashRead" /></g> : null}
            {S.on('8.56s') ? <g opacity={S.ease('8.56s', 10)}><Gauge x={1220} y={560} v={needle} label="FlashWrite" /></g> : null}
            {S.on('7.44s') ? <Tx x={1020} y={760} s={28} c={C.gold} w={700} o={S.ease('7.44s', 10)}>gold bug: asked, dataLen</Tx> : null}
            {S.on('12.88s') ? <Tx x={820} y={820} s={30} c={C.red} w={700} o={S.ease('12.88s', 10)}>can be fewer than asked</Tx> : null}
          </g>
        ) : null}
        {/* s2: the column of sectors */}
        {s2o > 0 ? (
          <g opacity={s2o}>
            {Array.from({length: 10}, (_, i) => {
              const used = i !== 6;
              const y = 360 + i * 60;
              return (
                <g key={i}>
                  <rect x={1100} y={y} width={420} height={48} rx={8} fill={used ? rgba(C.dim, 0.12) : rgba(C.lilac, 0.2 * land + 0.06)} stroke={used ? C.line : mix(C.line, C.lilac, land)} strokeWidth={3} />
                  {used ? <Tx x={1310} y={y + 33} s={24} c={C.dim} w={600}>in use</Tx> : null}
                </g>
              );
            })}
            <Tx x={1310} y={340} s={28} c={C.text} w={800}>flash</Tx>
            <Draw d={`M${tokX(0, 'startAddress') + 80},${PY + 196} C${tokX(0, 'startAddress') + 80},${500} 960,${lerp(400, 744, land)} 1090,${lerp(390, 744, land)}`} p={drop} c={C.gold} w={4} len={1400} />
            {land > 0 ? <g opacity={land}><Tx x={1310} y={744 + 8} s={28} c={C.lilac} w={800}>unused sector</Tx></g> : null}
          </g>
        ) : null}
        {/* s3: save the sector into a RAM buffer and put it back */}
        {s3o > 0 ? (
          <g opacity={s3o}>
            <Tx x={SX - 20} y={SY + 42} s={28} c={C.lilac} a="end" w={800}>sector</Tx>
            <Cells x={SX} y={SY} cols={16} n={16} cw={CW} gap={G} fs={24} val={i => exByte(i, 6)} />
            <Tx x={SX - 20} y={SY + 252} s={28} c={C.text} a="end" w={800}>RAM</Tx>
            <rect x={SX} y={SY + 210} width={ramW * unroll} height={CW} rx={8} fill={rgba(C.text, 0.05)} stroke={rgba(C.text, 0.5)} strokeWidth={2.5} />
            {S.on('20.80s') ? <g opacity={S.ease('20.80s', 8)}><line x1={SX + ramW} y1={SY + 196} x2={SX + ramW} y2={SY + 290} stroke={C.gold} strokeWidth={5} /><Tx x={SX + ramW} y={SY + 324} s={24} c={C.gold} w={700} mono>memLength</Tx></g> : null}
            {copy > 0 ? Array.from({length: 16}, (_, i) => {
              const cx = SX + i * (CW + G);
              if (cx > SX + ramW - CW + 2) return null;
              const p = clamp01(copy * 1.6 - i * 0.04);
              return <g key={i} opacity={p}><rect x={cx} y={SY + 210} width={CW} height={CW} rx={5} fill={rgba(C.lilac, 0.15)} stroke={rgba(C.lilac, 0.5)} strokeWidth={2} /><text x={cx + CW / 2} y={SY + 210 + CW / 2 + 9} textAnchor="middle" fill={C.lilac} fontFamily={MONO} fontSize={24}>{exByte(i, 6)}</text></g>;
            }) : null}
            {S.on('21.60s') ? <Draw d={`M${SX + SW + 30},${SY + 30} C${SX + SW + 110},${SY + 60} ${SX + SW + 110},${SY + 210} ${SX + SW + 30},${SY + 240}`} p={S.ease('21.60s', 14)} c={C.dim} w={4} len={400} /> : null}
            {S.on('23.52s') ? <Draw d={`M${SX + SW + 50},${SY + 210} C${SX + SW + 170},${SY + 180} ${SX + SW + 170},${SY + 60} ${SX + SW + 50},${SY + 40}`} p={S.ease('23.52s', 14)} c={C.green} w={4} len={400} /> : null}
            {S.on('23.52s') ? <Tx x={SX + SW + 160} y={SY + 140} s={28} c={C.green} a="start" w={700} o={S.ease('23.52s', 10)}>put back</Tx> : null}
            {S.on('21.60s') ? <Tx x={SX + SW + 100} y={SY + 140} s={28} c={C.dim} a="start" w={700} o={S.ease('21.60s', 10) * (1 - S.ease('23.52s', 8))}>save</Tx> : null}
            {S.on('26.08s') ? <Tx x={SX + SW / 2} y={SY + 370} s={32} c={C.text} w={800} mono o={S.ease('26.08s', 10)}>4,096 bytes</Tx> : null}
            {S.on('28.48s') ? <g opacity={S.ease('28.48s', 8)}><Tick x={SX + SW / 2 + 180} y={SY + 420} /><Tx x={SX + SW / 2 + 210} y={SY + 432} s={30} c={C.green} a="start" w={700}>nothing lost</Tx></g> : null}
          </g>
        ) : null}
        {/* s4: a byte at a time, or a block */}
        {s4o > 0 ? (
          <g opacity={s4o}>
            <line x1={260} y1={900} x2={1500} y2={900} stroke={C.copper} strokeWidth={5} />
            <Tx x={240} y={910} s={28} c={C.text} a="end" w={700}>flash</Tx>
            <Tx x={1520} y={910} s={28} c={C.text} a="start" w={700}>RAM</Tx>
            <rect x={lerp(270, 1440, single) - 25} y={852} width={50} height={36} rx={6} fill={C.lilac} />
            {S.on('32.00s') ? <rect x={lerp(270, 1180, slab)} y={914} width={320} height={36} rx={6} fill={rgba(C.lilac, 0.75)} /> : null}
            {S.on('33.76s') ? <Tx x={1340} y={990} s={28} c={C.gold} w={700} o={S.ease('33.76s', 8)}>block: faster</Tx> : null}
          </g>
        ) : null}
      </Layer>
      {S.on('35.20s') ? (() => {
        const j = S.ease('38.56s', 18);
        return (
          <>
            <div style={{position: 'absolute', left: lerp(lerp(270, 1440, single) - 90, 560, j), top: lerp(790, 330, j), padding: '2px 14px', borderRadius: 10, background: rgba(C.blue, 0.2), border: `2px solid ${C.blue}`, ...txt(28, 700, C.text), opacity: S.ease('35.20s', 8)}}>byte: bring-up</div>
            {S.on('38.56s') ? <div style={{position: 'absolute', left: 800, top: 330, padding: '2px 14px', borderRadius: 10, background: rgba(C.gold, 0.18), border: `2px solid ${C.gold}`, ...txt(28, 700, C.text), opacity: S.ease('38.56s', 10)}}>block</div> : null}
            {S.on('38.56s') ? <div style={{position: 'absolute', left: 940, top: 334, ...txt(28, 700, C.green), opacity: S.ease('38.56s', 10, 8)}}>FlashTest uses both</div> : null}
          </>
        );
      })() : null}
    </>
  );
};
void Ring; void In; void CodeCard; void CapLamp; void PanelFace; void hex2; void kf; void CAPOFF; void codeLH; void codePad; void Checklist;

// ---------------------------------------------------------------- S4-4: test 1
const T1 = [
  {t: "// Test 1: Read existing data in a block to make sure it's possible", g: 'b'},
  {t: 'dataLen = FlashRead(startAddress, memory, memLength);', g: 'b'},
  {t: 'if (dataLen != memLength) {', g: 'b'},
  {t: '    // read less than desired, note error', g: 'b'},
  {t: '    Log(LogUnitTest, LogLevelError, "Flash test: truncation on block read");', g: 'b'},
  {t: '    memLength = dataLen;', g: 'b'},
  {t: '    error++;', g: 'b'},
  {t: '}', g: 'b'},
];
/** A time-window line lighter for code cards: [from, until, a, b] lights lines a..b. */
const lighter = (S: ReturnType<typeof useS>, w: [string, string, number, number][]) => (i: number) => {
  let v = 0;
  for (const [k, u, a, b] of w) if (i >= a && i <= b && S.on(k) && !S.on(u)) v = S.ease(k, 8);
  return v;
};
export const F11: React.FC = () => {
  const S = useS();
  const SX = 260, SY = 560, CW = 62, G = 6, W = 16 * (CW + G) - G, RY = 800;
  const fill1 = S.ease('5.68s', 50);
  const replay = S.on('s3') && !S.on('s4');
  const fill3 = S.ease('s3', 26);
  const shortF = 0.75;
  const markBack = S.ease('22.44s', 14);
  const fill = !S.on('s3') ? fill1 : replay ? fill3 * shortF : lerp(shortF, 1, S.ease('s4', 16));
  const marker = !S.on('s3') ? 1 : replay ? lerp(1, shortF, markBack) : lerp(shortF, 1, S.ease('s4', 16));
  const count = S.on('21.28s') && !S.on('s4') ? 1 : 0;
  const nOn = Math.floor(16 * fill + 0.001);
  const streaming = (S.on('5.68s') && fill1 < 1 && !S.on('s3')) || (replay && fill3 < 1);
  const lights = [S.ease('10.88s', 10), S.ease('14.36s', 10), S.ease('17.12s', 10)];
  const LAB = ['pins set up as SPI', 'SPI configured', "you speak the chip's commands"];
  return (
    <>
      <CodeCard x={100} y={120} w={1170} s={24} at="0.00s" lines={T1}
        hl={lighter(S, [['3.28s', 's1', 1, 1], ['19.44s', '20.56s', 2, 7], ['20.56s', '21.28s', 4, 4], ['21.28s', '22.44s', 6, 6], ['22.44s', 's4', 5, 5]])} />
      <Layer>
        {/* gear lights */}
        {S.on('9.56s') ? (
          <g opacity={S.ease('9.56s', 10)}>
            <rect x={1310} y={120} width={510} height={370} rx={18} fill={PANEL} stroke={C.line} strokeWidth={3} />
            {lights.map((l, i) => (
              <g key={i}>
                {l > 0 ? <circle cx={1370} cy={190 + i * 112} r={40} fill={rgba(C.green, 0.25 * l)} /> : null}
                <circle cx={1370} cy={190 + i * 112} r={26} fill={mix(CAPOFF, C.green, l)} stroke={mix(C.slate, C.green, l)} strokeWidth={4} />
              </g>
            ))}
          </g>
        ) : null}
        {/* sector, SPI, RAM */}
        <g opacity={S.ease('0.00s', 12)}>
          <Tx x={SX - 20} y={SY + 42} s={28} c={C.lilac} a="end" w={800}>sector</Tx>
          <Cells x={SX} y={SY} cols={16} n={16} cw={CW} gap={G} fs={24} val={i => exByte(i, 8)} />
          {[0, 1, 2, 3].map(k => <line key={k} x1={SX + 200 + k * 30} y1={SY + CW + 8} x2={SX + 200 + k * 30} y2={RY - 8} stroke={C.copper} strokeWidth={4} />)}
          <Tx x={SX + 330} y={SY + 150} s={26} c={C.copper} a="start" w={700}>SPI</Tx>
          {streaming ? [0, 1, 2].map(k => <rect key={k} x={SX + 254} y={SY + CW + 10 + ((S.f * 4 + k * 40) % 120)} width={16} height={16} rx={3} fill={C.lilac} />) : null}
          <Tx x={SX - 20} y={RY + 42} s={28} c={C.text} a="end" w={800}>RAM</Tx>
          <rect x={SX} y={RY} width={W} height={CW} rx={8} fill={rgba(C.text, 0.04)} stroke={rgba(C.text, 0.45)} strokeWidth={2.5} />
          <Cells x={SX} y={RY} cols={16} n={nOn} cw={CW} gap={G} fs={24} val={i => exByte(i, 8)} />
          <line x1={SX + W * marker + 4} y1={RY - 14} x2={SX + W * marker + 4} y2={RY + CW + 14} stroke={C.gold} strokeWidth={5} />
          <Tx x={SX + W * marker + 4} y={RY + CW + 44} s={24} c={C.gold} w={700} mono>memLength</Tx>
          {replay && S.on('19.44s') ? (
            <g opacity={S.ease('19.44s', 8)}>
              <path d={`M${SX + W * shortF + 6},${RY - 20} l0,-14 L${SX + W},${RY - 34} l0,14`} fill="none" stroke={C.red} strokeWidth={4} />
              <Tx x={SX + W * 0.875} y={RY - 46} s={26} c={C.red} w={700}>short</Tx>
            </g>
          ) : null}
          {S.on('25.24s') ? (
            <g opacity={bump(S.lin('25.24s', 40)) + (S.on('25.24s', 40) ? 0.0 : 0)}>
              <path d={`M${SX},${RY - 18} l0,-20 L${SX + W},${RY - 38} l0,20`} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="8 6" />
              <Tx x={SX + W / 2} y={RY - 50} s={28} c={C.dim} w={700}>compare with … ?</Tx>
            </g>
          ) : null}
          {S.on('25.24s', 30) ? <Tx x={SX + W / 2} y={RY - 30} s={30} c={C.dim} w={700} o={S.ease('25.24s', 10, 30)}>data not checked</Tx> : null}
        </g>
        {/* the log window and the error counter */}
        {S.on('20.56s') ? (
          <g opacity={S.ease('20.56s', 10) * (1 - S.ease('s4', 10))}>
            <rect x={1470} y={540} width={350} height={150} rx={12} fill="#0b0d12" stroke={C.line} strokeWidth={2} />
            <text x={1490} y={590} fill="#cfd6c6" fontFamily={MONO} fontSize={22}>Flash test:</text>
            <text x={1490} y={625} fill="#cfd6c6" fontFamily={MONO} fontSize={22}>truncation on</text>
            <rect x={1486} y={637} width={160} height={34} rx={5} fill={rgba(C.gold, 0.25)} />
            <text x={1490} y={660} fill={C.gold} fontFamily={MONO} fontSize={22} fontWeight={700}>block read</text>
          </g>
        ) : null}
        {S.on('21.28s') ? (
          <g opacity={S.ease('21.28s', 10) * (1 - S.ease('s4', 10))}>
            <rect x={1470} y={720} width={350} height={100} rx={12} fill={PANEL} stroke={C.red} strokeWidth={3} />
            <text x={1500} y={784} fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700}>error = {count}</text>
          </g>
        ) : null}
        {S.on('27.04s') ? (
          <g opacity={S.ease('27.04s', 10)}>
            <rect x={1520} y={560} width={150} height={110} rx={10} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
            {[0, 1, 2, 3].map(i => <g key={i}><rect x={1510} y={576 + i * 22} width={10} height={8} fill={C.copper} /><rect x={1670} y={576 + i * 22} width={10} height={8} fill={C.copper} /></g>)}
            <Tx x={1595} y={720} s={28} c={C.dim} w={700}>might be empty</Tx>
          </g>
        ) : null}
      </Layer>
      {LAB.map((t, i) => <Lb key={t} at={['10.88s', '14.36s', '17.12s'][i]} x={1420} y={170 + i * 112} w={390} s={28} wrap>{t}</Lb>)}
      <Lb at="30.40s" x={100} y={950} w={1720} s={34} c={C.green} center>test 1: a block read returns every byte asked for</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S4-5: test 2
const T2 = [
  {t: 'uint8_t value;', g: 'b', f: true},
  {t: 'FlashEraseSector(startAddress);', g: 'b'},
  {t: "// want to put in an incrementing value but don't want it to be", g: 'b'},
  {t: '// the address', g: 'b'},
  {t: 'addValue = 0x55;', g: 'l'},
  {t: 'for (i=0; i< memLength; i++) {', g: 'b'},
  {t: '    value = i + addValue;', g: 'b'},
  {t: '    dataLen = FlashWrite(startAddress + i, &value, 1);', g: 'b'},
  {t: '    if (dataLen != 1) {', g: 'b'},
  {t: '        Log(LogUnitTest, LogLevelError, "Flash test: byte write error.");', g: 'b'},
  {t: '        error++;', g: 'b'},
  {t: '    }', g: 'b'},
  {t: '}', g: 'b'},
];
export const F12: React.FC = () => {
  const S = useS();
  const RX = 400, CW = 64, G = 6, AY = 650, VY = 700, CY = 760;
  const cx = (i: number) => RX + i * (CW + G);
  const erase = S.ease('3.60s', 18);
  // value-ruler offset: 0 → 0x55 on "plus", back to 0 on "add", out to 0x55 on "reading"
  const off = 0x55 * (S.ease('10.04s', 30) - S.ease('22.64s', 30) + S.ease('27.04s', 30));
  const shift = (off % 1) * (CW + G);
  // the write head: on cell 0 from "one", cell 1 on "one"(15.12), runs on from "so"
  const run = S.on('17.12s') ? Math.min(15, 1 + Math.floor((S.f - S.at('17.12s')) / 3)) : S.on('15.12s') ? 1 : 0;
  const filled = S.on('17.12s') ? run + 1 : S.on('15.12s') ? 2 : S.on('12.40s') ? 1 : 0;
  const head = S.on('6.64s') && !S.on('s3');
  const ret1 = S.on('19.08s') && !S.on('20.64s');
  const ghost = S.on('20.64s') && !S.on('20.64s', 40);
  const valsShown = S.on('s3') && !S.on('27.04s') ? 1 : 0;
  return (
    <>
      <CodeCard x={100} y={118} w={1090} s={22} at="0.00s" lines={T2}
        hl={lighter(S, [['3.60s', 's2', 1, 1], ['6.64s', '10.04s', 7, 7], ['10.04s', '12.40s', 4, 6], ['19.08s', '20.64s', 8, 8], ['20.64s', '22.00s', 9, 9]])} />
      <Layer>
        {/* address ruler */}
        {S.on('5.84s') ? (
          <g opacity={S.ease('5.84s', 10)}>
            <Tx x={RX - 20} y={AY + 8} s={26} c={C.dim} a="end" w={700}>address</Tx>
            {Array.from({length: 16}, (_, i) => <text key={i} x={cx(i) + CW / 2} y={AY + 8} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{hex2(i)}</text>)}
          </g>
        ) : null}
        {/* value ruler */}
        {S.on('10.04s') ? (
          <g opacity={S.ease('10.04s', 10)}>
            <Tx x={RX - 20} y={VY + 8} s={26} c={C.lilac} a="end" w={700}>value</Tx>
            <rect x={RX - 6} y={VY - 24} width={16 * (CW + G) + 6} height={40} rx={8} fill={rgba(C.lilac, 0.08)} stroke={rgba(C.lilac, 0.4)} strokeWidth={2} />
            <svg x={RX - 6} y={VY - 30} width={16 * (CW + G) + 6} height={52} overflow="hidden">
              {Array.from({length: 18}, (_, i) => <text key={i} x={6 + cx(i) - RX + CW / 2 - shift} y={38} textAnchor="middle" fill={C.lilac} fontFamily={MONO} fontSize={24} fontWeight={700}>{hex2(Math.floor(off) + i)}</text>)}
            </svg>
            <Tx x={RX + 16 * (CW + G) + 20} y={VY + 8} s={26} c={C.lilac} a="start" w={700} mono>{'+0x' + hex2(Math.round(off))}</Tx>
          </g>
        ) : null}
        {/* the sector: three rows, first in focus */}
        <Cells x={RX} y={CY} cols={16} n={48} cw={CW} ch={56} gap={G} fs={24}
          val={i => (i < 16 && i < filled ? hex2(i + 0x55) : erase > 0 && cx(i % 16) - RX < erase * 16 * (CW + G) ? null : exByte(i, 12))}
          tc={i => (i < 16 && i < filled ? C.text : rgba(C.lilac, 0.8))}
          fill={i => (i < 16 && i < filled ? rgba(C.lilac, 0.3) : rgba(C.lilac, i < 16 ? 0.12 : 0.05))} />
        {erase > 0 && erase < 1 ? <rect x={RX + erase * 16 * (CW + G) - 6} y={CY - 10} width={12} height={3 * 62 + 14} rx={6} fill={C.red} /> : null}
        {head ? <path d={`M${cx(run) + CW / 2},${CY - 4} l-14,-22 l28,0 Z`} fill={C.blue} /> : null}
        {ret1 ? <g><rect x={cx(run) + CW + 2} y={CY + 64} width={60} height={36} rx={8} fill={rgba(C.green, 0.2)} stroke={C.green} strokeWidth={2} /><Tx x={cx(run) + CW + 32} y={CY + 90} s={24} c={C.green} w={800} mono>1</Tx></g> : null}
        {ghost ? <g opacity={0.6 * (1 - S.ease('20.64s', 10, 30))}><rect x={cx(run) + CW + 2} y={CY + 64} width={60} height={36} rx={8} fill={rgba(C.red, 0.2)} stroke={C.red} strokeWidth={2} strokeDasharray="5 4" /><Tx x={cx(run) + CW + 32} y={CY + 90} s={24} c={C.red} w={800} mono>0</Tx></g> : null}
        {valsShown ? (
          <g opacity={S.ease('22.64s', 10, 20)}>
            <Cross x={RX + 16 * (CW + G) + 160} y={VY - 2} />
          </g>
        ) : null}
      </Layer>
      {S.on('20.64s') && !S.on('20.64s', 40) ? <Illus x={1220} y={940} t="for example" /> : null}
      <Lb at="6.64s" x={1230} y={200} w={600} s={30} wrap c={C.blue} out="s3">one byte per FlashWrite call</Lb>
      <Lb at="12.40s" x={1230} y={300} s={32} mono c={C.lilac} out="s3">offset 0 → 0x55</Lb>
      <Lb at="15.12s" x={1230} y={350} s={32} mono c={C.lilac} out="s3">offset 1 → 0x56</Lb>
      <Lb at="19.08s" x={1230} y={430} w={600} s={30} wrap c={C.text} out="s3">each write must report 1 byte</Lb>
      <Lb at="22.64s" d={20} x={1230} y={300} w={600} s={34} c={C.red} wrap out="27.04s">value = its own address: proves nothing</Lb>
      <Lb at="27.04s" d={20} x={1230} y={300} w={600} s={34} c={C.green} wrap>a value can't be mistaken for its address</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S4-6: pause beat 1, offset 0xAB
export const F13: React.FC = () => {
  const S = useS();
  const RX = 340, CW = 70, G = 6, RY = 420;
  const cx = (i: number) => RX + i * (CW + G);
  // run on: base rows 0x00 .. 0xA0 between "run" and "A-A"
  const base = S.on('3.12s') ? 0xA0 : Math.floor(10 * S.lin('0.72s', S.at('3.12s') - S.at('0.72s'))) * 16;
  const slowN = S.on('3.12s') ? Math.min(10, Math.floor(10 * S.lin('3.12s', S.at('5.28s') - S.at('3.12s') - 6))) : 16;
  let n = slowN; // filled cells in this row
  if (S.on('5.28s')) n = 11;
  if (S.on('26.39s', 10)) n = 12;
  if (S.on('27.95s')) n = 13;
  if (S.on('28.67s')) n = 14;
  const q = S.on('16.27s') && !S.on('26.39s', 10);
  const fall = S.ease('26.39s', 16);
  const grow = S.ease('21.39s', 12);
  const ninthGlow = S.on('24.03s') ? 1 : 0;
  const bits = S.on('26.39s', 10) ? '00000000' : S.on('21.39s') ? '00000000' : '11111111';
  const wrapO = S.ease('30.75s', 14);
  const sweep = S.on('34.43s') ? clamp01((S.f - S.at('34.43s')) / (S.at('44.43s') - S.at('34.43s'))) : 0;
  const qO = S.ease('11.12s', 12) * (1 - S.ease('17.79s', 12));
  const regX = 700, regY = 590, RC = 60;
  const sumO = S.ease('17.79s', 10) * (1 - S.ease('s3', 10));
  return (
    <>
      <CodeCard x={100} y={120} w={640} s={26} at="0.00s" lines={[{t: 'uint8_t value;', g: 'b', f: true}, {t: 'for (i=0; i< memLength; i++) {', g: 'b'}, {t: '    value = i + addValue;', g: 'b'}]}
        hl={i => (i === 2 || i === 0) && S.on('7.04s') && !S.on('s3') ? S.ease('7.04s', 8) : 0} />
      <Layer>
        <Tx x={RX - 20} y={RY - 22} s={24} c={C.dim} a="end" w={700}>offset</Tx>
        {Array.from({length: 16}, (_, i) => <text key={'a' + i} x={cx(i) + CW / 2} y={RY - 22} textAnchor="middle" fill={base + i === 0xAB && S.on('5.28s') ? C.text : C.dim} fontFamily={MONO} fontSize={24} fontWeight={base + i === 0xAB && S.on('5.28s') ? 800 : 400}>{hex2(base + i)}</text>)}
        <Cells x={RX} y={RY} cols={16} n={16} cw={CW} gap={G} fs={28}
          val={i => (i < n ? hex2(base + i + 0x55) : i === 11 && q ? '?' : null)}
          fill={i => (i === 10 && S.on('5.28s') && !S.on('26.39s', 10) ? rgba(C.lilac, 0.35) : i >= 11 && i < n ? rgba(C.lilac, 0.35) : rgba(C.lilac, 0.12))}
          tc={i => (i === 11 && q ? C.dim : C.lilac)} />
        {S.on('5.28s') && !S.on('s3') ? <path d={`M${cx(Math.min(15, n)) + CW / 2},${RY + CW + 8} l-14,22 l28,0 Z`} fill={C.blue} /> : null}
        {/* the register row: one byte, then a ninth bit that falls off */}
        {S.on('7.04s') && !S.on('s3') ? (
          <g opacity={S.ease('7.04s', 10) * (1 - S.ease('s3', 10))}>
            {bits.split('').map((b, i) => (
              <g key={i}>
                <rect x={regX + i * (RC + 6) + (i >= 4 ? 12 : 0)} y={regY} width={RC} height={RC} rx={8} fill={rgba(C.lilac, 0.16)} stroke={C.lilac} strokeWidth={3} />
                <text x={regX + i * (RC + 6) + (i >= 4 ? 12 : 0) + RC / 2} y={regY + RC / 2 + 11} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>{b}</text>
              </g>
            ))}
            <Tx x={regX + 8 * (RC + 6) + 40} y={regY + 42} s={30} c={C.lilac} a="start" w={700}>one byte</Tx>
            {grow > 0 ? (
              <g transform={`translate(${-fall * 500},${fall * 700}) rotate(${-fall * 40} ${regX - RC - 20} ${regY})`} opacity={grow * (1 - clamp01(fall * 1.4 - 0.4))}>
                <rect x={regX - RC - 22} y={regY} width={RC} height={RC} rx={8} fill={ninthGlow ? rgba(C.gold, 0.5) : rgba(C.lilac, 0.16)} stroke={ninthGlow ? C.gold : C.lilac} strokeWidth={3} />
                <text x={regX - 22 - RC / 2} y={regY + RC / 2 + 11} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>1</text>
              </g>
            ) : null}
            {ninthGlow && !S.on('26.39s') ? <Tx x={regX - RC / 2 - 22} y={regY - 18} s={24} c={C.gold} w={700}>ninth bit</Tx> : null}
          </g>
        ) : null}
        {/* the sixteen 256-byte stretches */}
        {wrapO > 0 ? (
          <g opacity={wrapO}>
            {Array.from({length: 16}, (_, k) => (
              <g key={k}>
                <rect x={RX + k * 76} y={820} width={70} height={60} rx={6} fill={rgba(k % 2 ? C.lilac : C.blue, 0.22)} stroke={k % 2 ? C.lilac : C.blue} strokeWidth={2} />
                <text x={RX + k * 76 + 35} y={859} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24}>55</text>
                {sweep > 0 && (k + 1) / 16 <= sweep + 0.001 ? <Tick x={RX + k * 76 + 35} y={910} s={0.7} p={1} w={5} /> : null}
              </g>
            ))}
            {sweep > 0 && sweep < 1 ? <path d={`M${RX + sweep * 16 * 76},812 l-12,-20 l24,0 Z`} fill={C.green} /> : null}
          </g>
        ) : null}
      </Layer>
      {qO > 0 ? (
        <div style={{position: 'absolute', left: 260, top: 760, width: 1400, padding: '22px 34px', boxSizing: 'border-box', borderRadius: 20, background: rgba(C.panel2, 0.95), border: `2.5px solid ${C.gold}`, opacity: qO, textAlign: 'center', ...txt(40, 700, C.text), whiteSpace: 'normal'}}>
          <span style={{fontFamily: MONO, color: C.lilac}}>value</span> is one byte. What does the loop write at offset <span style={{fontFamily: MONO, color: C.lilac}}>0xAB</span>?
        </div>
      ) : null}
      {sumO > 0 ? (
        <div style={{position: 'absolute', left: 0, width: 1920, textAlign: 'center', top: 690, opacity: sumO, ...txt(40, 700, C.lilac, true)}}>
          0xAB + 0x55{S.on('21.39s') ? <span style={{color: C.text}}> = 0x100</span> : null}
        </div>
      ) : null}
      <Lb at="30.75s" x={RX} y={900} w={16 * 76} s={30} c={C.text} center out="s3">wraps every 256 bytes</Lb>
      <Lb at="37.87s" x={RX} y={600} w={16 * 76} s={38} c={C.text} center mono>expected at offset i: (i + 0x55), <span style={{textDecoration: S.on('42.27s') ? 'underline' : 'none', textDecorationColor: C.gold, textUnderlineOffset: 8, color: S.on('42.27s') ? C.gold : C.text}}>low byte</span></Lb>
      <Lb at="34.43s" x={RX} y={700} w={16 * 76} s={30} c={C.dim} center>read back, byte by byte</Lb>
      <Lb at="44.43s" x={RX} y={950} w={16 * 76} s={32} c={C.green} center>every cell matches</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S4-7: test 3
const T3 = [
  {t: 'FlashEraseSector(startAddress);', g: 'b'},
  {t: 'dataLen = FlashWrite(startAddress, memory, memLength);', g: 'b'},
  {t: 'if (dataLen != memLength) {', g: 'b'},
  {t: '    LogWithNum(LogUnitTest, LogLevelError,', g: 'b'},
  {t: '               "Flash test: block write error, len ", dataLen);', g: 'b'},
  {t: '    error++;', g: 'b'},
  {t: '}', g: 'b'},
];
export const F14: React.FC = () => {
  const S = useS();
  const SX = 240, SY = 560, CW = 50, G = 6, RY = 780, W = 16 * (CW + G) - G;
  const erase = S.ease('s1', 16);
  const lift = S.ease('6.72s', 20);
  const sweep = S.on('11.84s') ? clamp01((S.f - S.at('11.84s')) / (S.at('15.92s') - S.at('11.84s'))) : 0;
  const leftO = 1 - 0.7 * S.ease('s3', 12);
  const GX = 1170, GY = 560, GW = 250, GH = 150;
  const cell = (r: number, c: number) => [GX + 120 + c * (GW + 12), GY + 50 + r * (GH + 12)] as const;
  const fillC = (k: string) => S.ease(k, 10);
  const hatch = S.ease('26.00s', 10);
  return (
    <>
      <CodeCard x={100} y={120} w={1120} s={26} at="0.00s" lines={T3}
        hl={lighter(S, [['s1', '6.72s', 0, 0], ['6.72s', '7.76s', 1, 1], ['7.76s', '9.44s', 2, 6], ['9.44s', '10.08s', 4, 4], ['10.08s', 's2', 5, 5]])} />
      {S.on('17.60s') ? <div style={{position: 'absolute', left: 120, top: 470, ...txt(28, 600, C.text, true), opacity: S.ease('17.60s', 10)}}>return error;  <span style={{color: C.green}}>→ 0</span></div> : null}
      <Layer>
        {/* error counter */}
        <g opacity={S.ease('9.44s', 10)}>
          <rect x={1300} y={150} width={300} height={100} rx={14} fill={PANEL} stroke={C.line} strokeWidth={3} />
          <text x={1330} y={214} fill={C.text} fontFamily={MONO} fontSize={34} fontWeight={700}>error = 0</text>
        </g>
        <g opacity={leftO}>
          <Tx x={SX - 20} y={SY + 38} s={28} c={C.lilac} a="end" w={800}>flash</Tx>
          <Cells x={SX} y={SY} cols={16} n={16} cw={CW} gap={G} fs={22}
            val={i => (lift >= 1 || !S.on('s1') ? exByte(i, 8) : erase > 0 && i / 16 < erase ? null : exByte(i, 8))}
            fill={i => (sweep > 0 && (i + 1) / 16 <= sweep + 0.001 ? rgba(C.green, 0.25) : rgba(C.lilac, 0.12))} />
          {erase > 0 && erase < 1 ? <rect x={SX + erase * W - 6} y={SY - 10} width={12} height={CW + 20} rx={6} fill={C.red} /> : null}
          {/* the RAM strip, saved in test 1, lifts into the sector in one piece */}
          <Tx x={SX - 20} y={RY + 38} s={28} c={C.text} a="end" w={800}>RAM</Tx>
          <g transform={`translate(0,${-(RY - SY) * lift})`} opacity={lift >= 1 ? 0 : 1}>
            <rect x={SX - 6} y={RY - 6} width={W + 12} height={CW + 12} rx={10} fill="none" stroke={S.on('1.44s') && !S.on('s1') ? C.gold : rgba(C.text, 0.4)} strokeWidth={S.on('1.44s') && !S.on('s1') ? 5 : 2.5} />
            <Cells x={SX} y={RY} cols={16} n={16} cw={CW} gap={G} fs={22} val={i => exByte(i, 8)} base={C.text} tc={() => C.text} stroke={() => rgba(C.text, 0.4)} fill={() => rgba(C.text, 0.06)} />
          </g>
          {lift >= 1 ? <Cells x={SX} y={RY} cols={16} n={16} cw={CW} gap={G} fs={22} val={i => exByte(i, 8)} base={C.text} tc={() => C.text} stroke={() => rgba(C.text, 0.4)} fill={() => rgba(C.text, 0.06)} /> : null}
          {sweep > 0 && sweep < 1 ? (
            <g>
              <line x1={SX + sweep * W} y1={SY - 16} x2={SX + sweep * W} y2={RY + CW + 16} stroke={C.green} strokeWidth={4} />
              {S.on('13.24s') ? <g><rect x={SX + sweep * W - 160} y={SY - 64} width={320} height={40} rx={10} fill={rgba(C.green, 0.18)} stroke={C.green} strokeWidth={2} /><Tx x={SX + sweep * W} y={SY - 35} s={24} c={C.text} w={700}>known good from test 2</Tx></g> : null}
            </g>
          ) : null}
          {S.on('15.92s') ? <Tx x={SX + W / 2} y={RY + CW + 60} s={30} c={C.green} w={700} o={S.ease('15.92s', 10)}>every byte matches</Tx> : null}
        </g>
        {/* the 2 × 2 coverage grid */}
        {S.on('19.60s') ? (
          <g opacity={S.ease('19.60s', 12)}>
            <Tx x={cell(0, 0)[0] + GW / 2} y={GY + 34} s={28} c={C.dim} w={800}>byte</Tx>
            <Tx x={cell(0, 1)[0] + GW / 2} y={GY + 34} s={28} c={C.dim} w={800}>block</Tx>
            <Tx x={GX + 100} y={cell(0, 0)[1] + GH / 2 + 10} s={28} c={C.dim} a="end" w={800}>write</Tx>
            <Tx x={GX + 100} y={cell(1, 0)[1] + GH / 2 + 10} s={28} c={C.dim} a="end" w={800}>read</Tx>
            {[[0, 0], [0, 1], [1, 0], [1, 1]].map(([r, c]) => <rect key={`${r}${c}`} x={cell(r, c)[0]} y={cell(r, c)[1]} width={GW} height={GH} rx={12} fill={PANEL} stroke={r === 1 && c === 1 && S.on('26.00s') ? C.gold : C.line} strokeWidth={3} />)}
            {([[0, 0, '20.76s'], [1, 0, '21.52s'], [0, 1, '23.52s']] as [number, number, string][]).map(([r, c, k]) => S.on(k) ? (
              <g key={k} opacity={fillC(k)}>
                <rect x={cell(r, c)[0] + 4} y={cell(r, c)[1] + 4} width={GW - 8} height={GH - 8} rx={10} fill={rgba(C.green, 0.25)} />
                <Tx x={cell(r, c)[0] + GW / 2} y={cell(r, c)[1] + GH / 2 + 12} s={32} c={C.text} w={800}>{c === 0 ? 'test 2' : 'test 3'}</Tx>
              </g>
            ) : null)}
            {S.on('29.68s') ? (
              <g opacity={S.ease('29.68s', 10)}>
                <rect x={cell(1, 1)[0] + 4} y={cell(1, 1)[1] + 4} width={GW - 8} height={GH / 2 - 4} rx={10} fill={rgba(C.green, 0.25)} />
                <Tx x={cell(1, 1)[0] + GW / 2} y={cell(1, 1)[1] + 50} s={26} c={C.text} w={700}>length ✓ (test 1)</Tx>
              </g>
            ) : null}
            {S.on('31.04s') ? (
              <g opacity={S.ease('31.04s', 10) * hatch}>
                <clipPath id="hh"><rect x={cell(1, 1)[0] + 4} y={cell(1, 1)[1] + GH / 2 + 2} width={GW - 8} height={GH / 2 - 6} rx={8} /></clipPath>
                <g clipPath="url(#hh)">{Array.from({length: 20}, (_, i) => <line key={i} x1={cell(1, 1)[0] - 80 + i * 22} y1={cell(1, 1)[1] + GH} x2={cell(1, 1)[0] + i * 22} y2={cell(1, 1)[1] + GH / 2} stroke={rgba(C.red, 0.5)} strokeWidth={3} />)}</g>
                <rect x={cell(1, 1)[0] + 30} y={cell(1, 1)[1] + GH - 52} width={GW - 60} height={38} rx={8} fill={C.bg} />
                <Tx x={cell(1, 1)[0] + GW / 2} y={cell(1, 1)[1] + GH - 24} s={24} c={C.red} w={700}>data: never compared</Tx>
              </g>
            ) : null}
            {S.on('35.84s') ? <Draw d={`M${GX + 300},${GY + 2 * GH + 110} C${GX + 360},${GY + 2 * GH + 60} ${cell(1, 1)[0] + 60},${GY + 2 * GH + 70} ${cell(1, 1)[0] + 90},${cell(1, 1)[1] + GH + 4}`} p={S.ease('35.84s', 12)} c={C.gold} w={3} dash="8 7" /> : null}
          </g>
        ) : null}
      </Layer>
      <Lb at="34.72s" x={100} y={950} w={1100} s={30} c={C.gold} wrap>to check block-read data too, block-read the pattern after test 2</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S4-8: the checklist for any memory
export const F15: React.FC = () => {
  const S = useS();
  const rows = ([['3.92s', '4.80s'], ['5.36s', '6.60s'], ['8.72s', '9.20s'], ['9.84s', '10.80s'], ['11.44s', '11.90s']] as [string, string][]).map(([a, b]) => (S.on(a) ? 0.5 * S.ease(a, 8) + 0.5 * S.ease(b, 8) : 0));
  const wv = S.on('18.64s') ? clamp01(S.lin('18.64s', 40)) : 0;
  const conf = S.ease('33.64s', 20);
  const dispO = S.ease('25.28s', 12), senO = S.ease('29.60s', 12);
  const gen = S.on('30.48s') ? S.f - S.at('30.48s') : 0;
  return (
    <>
      <Layer>
        <g opacity={S.ease('0.48s', 14)}><Checklist x={100} y={140} s={1.12} w={620} rows={rows} foot={S.ease('12.24s', 10)} /></g>
        {/* memory icons */}
        {S.on('2.88s') ? ['flash', 'EEPROM', 'RAM'].map((t, i) => (
          <g key={t} opacity={S.ease('2.88s', 10, i * 4)}>
            {[0, 1, 2].map(k => <g key={k}><rect x={826} y={196 + i * 150 + k * 20} width={10} height={8} fill={C.copper} /><rect x={1006} y={196 + i * 150 + k * 20} width={10} height={8} fill={C.copper} /></g>)}
            <rect x={836} y={180 + i * 150} width={170} height={90} rx={10} fill={rgba(i === 2 ? C.text : C.lilac, 0.1)} stroke={i === 2 ? C.text : C.lilac} strokeWidth={3} />
            <Tx x={921} y={236 + i * 150} s={28} c={C.text} w={800}>{t}</Tx>
          </g>
        )) : null}
        {/* driver vs chip */}
        {S.on('15.20s') ? (
          <g opacity={S.ease('15.20s', 12)}>
            <rect x={1120} y={150} width={420} height={70} rx={12} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} />
            <Tx x={1330} y={196} s={28} c={C.text} w={700}>test code</Tx>
            <rect x={1120} y={240} width={420} height={70} rx={12} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={4} />
            <Tx x={1330} y={286} s={30} c={C.text} w={800}>driver</Tx>
            <Tx x={1560} y={286} s={28} c={C.teal} a="start" w={700}>tested</Tx>
          </g>
        ) : null}
        {S.on('16.32s') ? (
          <g opacity={S.ease('16.32s', 12)}>
            <rect x={1120} y={330} width={420} height={70} rx={12} fill={rgba(C.dim, 0.08)} stroke={C.dim} strokeWidth={3} />
            <Tx x={1330} y={376} s={28} c={C.dim} w={700}>chip</Tx>
            <Tx x={1560} y={376} s={28} c={C.dim} a="start" w={700}>not tested</Tx>
          </g>
        ) : null}
        {S.on('17.28s') ? (
          <g opacity={S.ease('17.28s', 10)}>
            {Array.from({length: 8}, (_, i) => {
              const pinned = i === 5;
              const flipped = wv > 0 && (i + 1) / 8 <= wv + 0.001 && !pinned;
              return (
                <g key={i}>
                  <rect x={1100 + i * 76} y={450} width={64} height={64} rx={8} fill={pinned ? rgba(C.red, 0.25) : rgba(C.lilac, 0.14)} stroke={pinned ? C.red : C.lilac} strokeWidth={3} />
                  <text x={1132 + i * 76} y={493} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>{pinned ? '1' : flipped ? '0' : '1'}</text>
                </g>
              );
            })}
            {wv > 0 && wv < 1 ? <path d={`M${1100 + wv * 8 * 76},440 l-12,-20 l24,0 Z`} fill={C.blue} /> : null}
            <Tx x={1100 + 5 * 76 + 32} y={556} s={26} c={C.red} w={700}>sticky bit</Tx>
          </g>
        ) : null}
        {/* a display test pattern, checked by eye */}
        {dispO > 0 ? (
          <g opacity={dispO}>
            <rect x={860} y={660} width={270} height={190} rx={10} fill="#0b0d12" stroke={C.slate} strokeWidth={4} />
            {['#ff6b6b', '#ffbf5e', '#5fd99a', '#5ec4b6', '#6aa9ff', '#b39dff'].map((c, i) => <rect key={c} x={872 + i * 41} y={672} width={41} height={110} fill={c} opacity={0.8} />)}
            <line x1={872} y1={790} x2={1118} y2={838} stroke={C.text} strokeWidth={3} /><line x1={872} y1={838} x2={1118} y2={790} stroke={C.text} strokeWidth={3} />
            {S.on('28.48s') ? <g opacity={S.ease('28.48s', 10)}><ellipse cx={1200} cy={755} rx={40} ry={24} fill="none" stroke={C.text} strokeWidth={4} /><circle cx={1200} cy={755} r={11} fill={C.text} /><Tx x={995} y={890} s={26} c={C.text} w={700}>checked by eye</Tx></g> : null}
          </g>
        ) : null}
        {/* a sensor with a made-up input */}
        {senO > 0 ? (
          <g opacity={senO}>
            <rect x={1660} y={690} width={130} height={110} rx={14} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
            <path d="M1680,745 q15,-22 30,0 t30,0 t30,0" fill="none" stroke={C.slate} strokeWidth={4} />
            <Tx x={1725} y={840} s={26} c={C.text} w={700}>sensor</Tx>
            {S.on('30.48s') ? (
              <g opacity={S.ease('30.48s', 10)}>
                <rect x={1320} y={700} width={130} height={90} rx={10} fill={PANEL} stroke={C.gold} strokeWidth={3} />
                <path d={`M1334,745 ${Array.from({length: 26}, (_, i) => `L${1334 + i * 4},${745 - 22 * Math.sin((i * 4 + gen * 3) / 12)}`).join(' ')}`} fill="none" stroke={C.gold} strokeWidth={3} />
                <path d={`M1450,745 ${Array.from({length: 52}, (_, i) => `L${1452 + i * 4},${745 - 14 * Math.sin((i * 4 - gen * 3) / 12)}`).join(' ')}`} fill="none" stroke={C.gold} strokeWidth={3} />
                <Tx x={1385} y={840} s={26} c={C.gold} w={700}>a made-up input</Tx>
              </g>
            ) : null}
          </g>
        ) : null}
        {/* confidence bars (sketch) */}
        {conf > 0 ? (
          <g opacity={conf}>
            {[[100, 760, 0.9], [860, 920, 0.55], [1420, 920, 0.35]].map(([x, y, l], i) => (
              <g key={i}>
                <rect x={x} y={y} width={360} height={20} rx={10} fill={rgba(C.dim, 0.15)} />
                <rect x={x} y={y} width={360 * l * conf} height={20} rx={10} fill={rgba(C.green, 0.8)} />
                <Tx x={x} y={y + 56} s={26} c={C.dim} a="start" w={700}>confidence</Tx>
              </g>
            ))}
          </g>
        ) : null}
      </Layer>
      <Lb at="21.12s" x={1100} y={580} s={28} c={C.text}>a job for the manufacturer's tests</Lb>
      <Illus x={860} y={620} at="25.28s" t="for example" />
      <Illus x={560} y={760} at="33.64s" t="sketch" />
    </>
  );
};
