// Scenes for section 1: Binary and hex (S1-1, S1-2, S1-3)
import React from 'react';
import {rings} from '@remotion/effects/rings';
import {C, MONO, rgba, useS, In, H, Svg, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, Jamb, StopRow, cellL, rowW, Pipe, Scope, sqBits, KnobCell} from '../motifs';

// S1-1: a row drawn out of an organ jamb; one knob's tracker pulled taut and its pin sounding (rings)
export const F03: React.FC = () => {
  const S = useS();
  const pull = S.ease('8.64s', 26);
  const sceneA = 1 - S.ease('8.64s', 14);
  // big row geometry
  const CS = lerp(40, 120, pull), GAP = lerp(25, 18, pull), NG = lerp(0, 30, pull);
  const W = rowW(8, CS, GAP, NG);
  const RX = lerp(170, (1920 - rowW(8, 120, 18, 30)) / 2 - 60, pull), RY = lerp(512, 300, pull);
  const bx = (i: number) => cellL(RX, 8, CS, GAP, NG, i) + CS / 2;
  const sw = S.ease('16.68s', 10);
  const fadeT = 1 - S.ease('20.04s', 14);
  const TY = 760; // the things below the row
  const P = {x: bx(2), y: TY}, CK = {x: bx(5), y: TY}, MD = {x: bx(7), y: TY};
  // rings window 16.68 s .. ~18.9 s
  const r0 = S.at('16.68s'), r1 = r0 + 66;
  const ringsOn = S.f >= r0 && S.f <= r1;
  const rp = clamp01((S.f - r0) / (r1 - r0));
  const off = rp * 140;
  const discR = lerp(60, 210, Math.min(1, rp * 2.2));
  const discA = rp < 0.7 ? 1 : 1 - (rp - 0.7) / 0.3;
  const readout = S.ease('21.92s', 12);
  const close = S.ease('24.08s', 14);
  const bits = '00000100';
  return (
    <>
      <H color={C.lilac} at="0.20s">Registers are the API</H>
      {/* scene A: a jamb, a chip, and the caption between */}
      <div style={{position: 'absolute', inset: 0, opacity: sceneA}}>
        <Svg>
          <g opacity={S.lin('1.12s', 10)}>
            <Jamb x={130} y={300} w={560} h={430} rows={5} cols={8} r={18} p={(r, c) => ((r * 3 + c * 5) % 4 === 0 ? 1 : 0)} o={(r) => (r === 2 ? 0 : 1)} />
          </g>
          <g opacity={S.lin('2.00s', 10)}>
            {[0, 1, 2, 3, 4, 5].map(k => <g key={k}><line x1={1440} y1={390 + k * 50} x2={1400} y2={390 + k * 50} stroke={C.copper} strokeWidth={7} /><line x1={1720} y1={390 + k * 50} x2={1760} y2={390 + k * 50} stroke={C.copper} strokeWidth={7} /></g>)}
            <rect x={1440} y={360} width={280} height={300} rx={14} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
            <text x={1580} y={522} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={32}>chip</text>
          </g>
        </Svg>
        <Illus x={130} y={756} at="1.12s" />
        <Lb at="2.00s" x={760} y={450} w={580} s={36} wrap center c={C.text}>the console is the API:<br /><span style={{color: C.lilac}}>knobs, never the pipes</span></Lb>
        {['0x0070C0', '0x0070C1', '0x0070C2', '0x0070C3', '0x0070C4'].map((a, k) => (
          <Lb key={a} at="7.80s" d={k * 2} x={700} y={300 + k * 86 + 26} s={24} c={C.dim} wt={600} mono>{a}</Lb>
        ))}
        <Lb at="7.80s" x={700} y={740} s={24} c={C.dim} wt={600}>addresses, for example</Lb>
      </div>
      {/* the pulled row, which becomes the stop row */}
      <StopRow x={RX} y={RY - CS / 2} n={8} cs={CS} gap={GAP} ng={NG} d={(i) => (i === 2 ? sw : 0)}
        lab={(i) => S.lin(`${(12.0 + i * 0.125).toFixed(2)}s`, 6)} labS={28}
        hex={close > 0 ? '0x04' : undefined} hexO={close} hexS={44} />
      {/* trackers to a pin, a clock, a mode switch */}
      <div style={{position: 'absolute', inset: 0, opacity: fadeT}}>
        <Svg>
          {[[2, P, C.copper, '16.68s'], [5, CK, C.gold, '18.32s'], [7, MD, C.slate, '19.04s']].map(([i, t, c, k]: any) => {
            const lit = S.lin(k, 6) * (i === 2 ? 1 : 1 - S.lin(k, 14, 18));
            const slack = i === 2 ? 1 - sw : 1;
            const y0 = RY + CS / 2 + 48, y1 = t.y - 44;
            return (
              <g key={i}>
                <Draw d={`M${bx(i)},${y0} Q${bx(i) + 26 * slack},${(y0 + y1) / 2} ${bx(i)},${y1}`} p={S.ease('15.76s', 14, i)} c={mix(rgba(C.text, 0.5), c, lit)} w={lit > 0 ? 5 : 3} len={600} />
              </g>
            );
          })}
          <g opacity={S.lin('15.76s', 10)}>
            <line x1={P.x} y1={P.y - 40} x2={P.x} y2={P.y + 30} stroke={C.copper} strokeWidth={10} strokeLinecap="round" />
            <circle cx={P.x} cy={P.y - 40} r={9} fill={C.copper} />
            <circle cx={CK.x} cy={CK.y} r={38} fill={rgba(C.gold, 0.1 + 0.3 * S.lin('18.32s', 6) * (1 - S.lin('18.32s', 14, 18)))} stroke={C.gold} strokeWidth={4} />
            <path d={`M${CK.x},${CK.y - 24} L${CK.x},${CK.y} L${CK.x + 18},${CK.y + 10}`} stroke={C.gold} strokeWidth={4} fill="none" strokeLinecap="round" />
            <rect x={MD.x - 46} y={MD.y - 24} width={92} height={48} rx={24} fill={rgba(C.slate, 0.12 + 0.3 * S.lin('19.04s', 6) * (1 - S.lin('19.04s', 14, 18)))} stroke={C.slate} strokeWidth={4} />
            <circle cx={MD.x + 22} cy={MD.y} r={16} fill={C.slate} />
          </g>
        </Svg>
        {S.on('16.68s') ? (
          <Fx x={P.x - 260} y={P.y - 300} w={520} h={520} effects={ringsOn ? [rings({colors: ['#b39dff', '#e08a5b'], center: [0.5, 300 / 520 - 40 / 520], thickness: 20, gap: 30, offset: off, maskToSourceAlpha: true})] : []}>
            {ringsOn ? <div style={{position: 'absolute', left: 260 - discR, top: 260 - discR, width: 2 * discR, height: 2 * discR, borderRadius: '50%', background: `radial-gradient(circle, rgba(0,0,0,${0.0}) 0%, rgba(20,20,30,${0.9 * discA}) 25%, rgba(20,20,30,${0.7 * discA}) 60%, rgba(20,20,30,0) 100%)`}} /> : null}
          </Fx>
        ) : null}
        <Lb at="15.76s" x={P.x - 100} y={P.y + 50} w={200} s={30} c={C.copper} center><span style={{background: C.bg, borderRadius: 8, padding: '0 10px'}}>a pin</span></Lb>
        <Lb at="15.76s" d={2} x={CK.x - 100} y={CK.y + 50} w={200} s={30} c={C.gold} center>a clock</Lb>
        <Lb at="15.76s" d={4} x={MD.x - 100} y={MD.y + 50} w={200} s={30} c={C.slate} center>a mode</Lb>
      </div>
      {/* s3: the row reads out in binary, then closes into hex */}
      {readout > 0 ? bits.split('').map((b, k) => {
        const i = 7 - k;
        const x0 = cellL(RX, 8, 120, 18, 30, i) + 60;
        const x1 = RX + W + 30 + 70;
        const x = lerp(x0, x1, close);
        return <div key={k} style={{position: 'absolute', left: x - 30, top: RY + 140, width: 60, textAlign: 'center', opacity: readout * (1 - close), ...txt(64, 700, b === '1' ? C.lilac : C.dim, true)}}>{b}</div>;
      }) : null}
      <Lb at="24.08s" x={0} w={1920} y={RY + 300} s={72} c={C.text} wt={700} center mono><span style={{color: C.dim}}>0000 0100</span> = <span style={{color: C.lilac}}>0x04</span></Lb>
      <Lb at="21.92s" x={RX} y={RY + 440} w={W / 2} s={34} c={C.dim} wt={600}>binary, to read it</Lb>
      <Lb at="24.08s" x={RX + W / 2} y={RY + 440} w={W / 2} s={34} c={C.lilac} wt={700} right>hex, to write it quickly</Lb>
    </>
  );
};

// S1-2: the nibble table; place values as organ pipe lengths
const BX = [1290, 1200, 1110, 1020]; // bit 0 .. bit 3 column centres
const HXC = 900, DCC = 1420, TY0 = 380, RH = 36;
export const F04: React.FC = () => {
  const S = useS();
  const rowY = (r: number) => TY0 + r * RH;
  const empty = S.on('12.56s');
  const colRefill = [13.92, 16.08, 18.08, 18.9];
  // which row the left nibble mirrors, and its value
  const walk = [['19.84s', 1], ['20.48s', 2], ['21.00s', 4], ['21.44s', 8]] as const;
  const tags = [['31.04s', 5], ['32.08s', 10], ['34.56s', 6], ['37.52s', 12], ['39.76s', 15]] as const;
  let cur = -1;
  if (!S.on('s4')) {
    walk.forEach(([k, v]) => { if (S.on(k) && !S.on('s3')) cur = v; });
    tags.forEach(([k, v]) => { if (S.on(k)) cur = v; });
  }
  const pipesIn = S.ease('19.84s', 16);
  const PH = [24, 48, 96, 192];
  const pipeBase = 330;
  const seventeen = S.ease('42.72s', 16);
  const ghost = S.ease('46.72s', 18);
  // the left nibble row
  const nib = cur >= 0 ? cur : 0;
  const ghostByte = S.lin('4.88s', 10) * (1 - S.lin('6.20s', 14));
  return (
    <>
      <H color={C.lilac} at="0.20s">The nibble table</H>
      {/* left: the four-cell stop row, mirroring the row under discussion */}
      <StopRow x={140} y={420} n={4} cs={110} gap={14} ng={0} d={(i) => ((nib >> i) & 1)} o={S.lin('3.36s', 10)} lab={() => 1} labS={26}
        hex={cur >= 0 ? '0x' + cur.toString(16).toUpperCase() : undefined} hexS={40} />
      {ghostByte > 0 ? <StopRow x={140 + 4 * 124 + 12} y={420} n={4} cs={110} gap={14} ng={0} d={() => 0} o={0.4 * ghostByte} /> : null}
      <Lb at="4.88s" x={140} y={330} s={30} c={C.dim} wt={600} out="6.20s">nibble + nibble = byte</Lb>
      <Lb at="3.36s" x={140} y={590} s={30} c={C.dim} wt={600}>4 bits = 1 hex digit</Lb>
      <Lb at="24.56s" x={140} y={680} s={56} c={C.lilac} mono>1 {'<<'} n</Lb>
      {/* the table */}
      <Lb at="8.04s" x={HXC - 60} y={TY0 - 44} w={120} s={26} c={C.dim} center>hex</Lb>
      <Lb at="8.72s" x={BX[3] - 40} y={TY0 - 44} w={350} s={26} c={C.dim} center>binary</Lb>
      <Lb at="9.36s" x={DCC - 70} y={TY0 - 44} w={140} s={26} c={C.dim} center>decimal</Lb>
      <Svg>
        {Array.from({length: 16}, (_, r) => {
          const a = S.ease('6.80s', 10, r * 2);
          if (a <= 0) return null;
          const y = rowY(r);
          const hl = cur === r ? 1 : 0;
          return (
            <g key={r} opacity={a}>
              {hl ? <rect x={850} y={y + 1} width={640} height={RH - 2} rx={6} fill={rgba(C.lilac, 0.16)} stroke={rgba(C.lilac, 0.6)} strokeWidth={2} /> : null}
              <text x={HXC} y={y + 27} textAnchor="middle" fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={28} opacity={S.lin('8.04s', 8)}>{r.toString(16).toUpperCase()}</text>
              <text x={DCC} y={y + 27} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={500} fontSize={28} opacity={S.lin('9.36s', 8)}>{r}</text>
              {[0, 1, 2, 3].map(b => {
                const v = (r >> b) & 1;
                // before 12.56 s: digits; then empty; then each column refills top to bottom as a stripe
                let o = S.lin('8.72s', 8);
                let stripe = 0;
                if (empty) {
                  const t0 = colRefill[b];
                  const k = `${t0.toFixed(2)}s`;
                  const rp = S.lin(k, 3, r * 2);
                  o = Math.max(1 - S.lin('12.56s', 8), rp);
                  stripe = rp;
                }
                const isLeading = cur === r;
                return (
                  <g key={b}>
                    {stripe > 0 && v ? <rect x={BX[b] - 28} y={y + 3} width={56} height={RH - 6} rx={5} fill={rgba(C.gold, 0.5 * stripe)} /> : null}
                    <text x={BX[b]} y={y + 27} textAnchor="middle" fill={v ? (isLeading ? C.text : C.gold) : C.dim} fontFamily={MONO} fontWeight={700} fontSize={28} opacity={o}>{v}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
        {/* the pipes over the four columns: 1', 2', 4', 8' */}
        {pipesIn > 0 ? [0, 1, 2, 3].map(b => {
          const lit = cur >= 0 && ((cur >> b) & 1) ? (S.on('s3') ? 0.5 : 1) : 0;
          return <Pipe key={b} x={BX[b]} yBase={pipeBase} h={PH[b] * pipesIn} w={46} lit={lit} o={pipesIn} />;
        }) : null}
        {/* x 2 brackets */}
        {S.on('27.52s') ? [0, 1, 2].map(b => {
          const p = S.ease('27.52s', 10, b * 4);
          const y = pipeBase - PH[b] + 2;
          return (
            <g key={b} opacity={p}>
              <line x1={BX[b] - 23} y1={y} x2={BX[b + 1] + 23} y2={y} stroke={C.gold} strokeWidth={3} strokeDasharray="5 4" />
            </g>
          );
        }) : null}
        {/* the seventeenth row hangs off the left edge; a ghost 16' pipe with nowhere to stand */}
        {seventeen > 0 ? (
          <g opacity={seventeen}>
            <rect x={BX[3] - 128} y={rowY(16) + 3} width={BX[0] - BX[3] + 156} height={RH - 4} rx={6} fill="none" stroke={rgba(C.red, 0.6)} strokeWidth={2} strokeDasharray="6 6" />
            <text x={BX[3] - 90} y={rowY(16) + 27} textAnchor="middle" fill={C.red} fontFamily={MONO} fontWeight={700} fontSize={28}>1</text>
            {[0, 1, 2, 3].map(b => <text key={b} x={BX[b]} y={rowY(16) + 27} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={28}>0</text>)}
          </g>
        ) : null}
        {ghost > 0 ? <Pipe x={760} yBase={985} h={384 * ghost} w={52} dash o={0.75 * ghost} /> : null}
        {S.on('48.80s') ? <line x1={HXC - 14} y1={rowY(0) + 32} x2={HXC + 14} y2={rowY(0) + 32} stroke={C.gold} strokeWidth={4} opacity={S.lin('48.80s', 6)} /> : null}
      </Svg>
      {pipesIn > 0 ? [0, 1, 2, 3].map(b => (
        <div key={b} style={{position: 'absolute', left: BX[b] - 40, width: 80, top: pipeBase - PH[b] * pipesIn - 42, textAlign: 'center', opacity: pipesIn, ...txt(28, 700, PIPE_T, true)}}>{1 << b}′</div>
      )) : null}
      {[0, 1, 2].map(b => (
        <Lb key={b} at="27.52s" d={b * 4} x={(BX[b] + BX[b + 1]) / 2 - 30} y={330 - PH[b] - 30} w={60} s={24} c={C.gold} center>×2</Lb>
      ))}
      <Illus x={140} y={236} at="19.84s" t="illustration: stops are named by pipe length" />
      {/* tags for the rows worth knowing */}
      {[['31.04s', 5, 'every other bit'], ['32.08s', 10, 'every other bit'], ['34.56s', 6, '6 = 3 << 1'], ['37.52s', 12, 'C = 8 + 4'], ['39.76s', 15, 'F: all set']].map(([k, r, t]: any) => (
        <Lb key={r} at={k} x={1510} y={rowY(r) + 2} s={26} c={C.gold} wt={700} mono={r !== 5 && r !== 10} from="left">{r === 5 ? '5: every other bit' : r === 10 ? 'A: every other bit' : t}</Lb>
      ))}
      <Lb at="46.72s" x={140} y={840} w={580} s={32} c={C.red} wt={700} right>16 needs a fifth bit</Lb>
      <Lb at="46.72s" x={140} y={884} w={580} s={26} c={C.dim} wt={600} right>16′: no column to stand on</Lb>
      <Lb at="50.32s" x={1510} y={rowY(0) + 2} s={26} c={C.gold} wt={700}>addresses start at 0 too</Lb>
    </>
  );
};
const PIPE_T = '#c9ced6';

// S1-3: nibbles docking by shifts; a hex dump with the marker in it; mirror waves
export const F05: React.FC = () => {
  const S = useS();
  const CS = 84, G = 10, NG = 22;
  // part 1: a byte from two nibbles
  const fadeAB = 1 - S.ease('17.60s', 13);
  const X8 = 960 - rowW(8, CS, G, NG) / 2 - 120;
  const steps1 = Math.min(4, Math.floor(clamp01(S.lin('2.64s', 48)) * 4.999));
  const lock1 = S.ease('4.72s', 14);
  // nibble 1000 sits at slot offset steps1 (0 = low nibble)
  const slot = (i: number, n: number) => cellL(X8, n, CS, G, NG, i);
  const Y1 = 320, Y2 = 640;
  // part 2: a word from two bytes
  const X16 = 960 - rowW(16, 62, 6, 14) / 2 - 110;
  const steps2 = Math.min(8, Math.floor(clamp01(S.lin('11.92s', 20)) * 8.999));
  const lock2 = S.ease('12.56s', 14);
  const cs2 = 62;
  const b12 = 0x12, b34 = 0x34;
  // part 3: 0xDEADBEEF, the dump
  const p3 = S.on('16.40s');
  const shrink = S.ease('23.28s', 18);
  const drift = S.on('26.32s') ? S.at('26.32s') - S.at('23.28s') : Math.max(0, S.f - S.at('23.28s'));
  const spot = S.ease('26.32s', 10);
  const openRun = S.ease('29.44s', 20);
  const toTop = S.ease('30.64s', 18);
  const DIG = '3735928559';
  const ticks = Math.floor(clamp01(S.lin('19.80s', 36)) * 10.999);
  // dump bytes
  const ROWS = 15, COLS = 16;
  const marks: Record<number, number> = {3: 4, 8: 10, 12: 1};
  const byte = (r: number, c: number) => {
    const m = marks[r];
    if (m !== undefined && c >= m && c < m + 4) return ['DE', 'AD', 'BE', 'EF'][c - m];
    return Math.floor(rnd(`d${r}-${c}`) * 256).toString(16).toUpperCase().padStart(2, '0');
  };
  const scopeIn = S.on('32.16s');
  const W32 = rowW(32, 40, 4, 10), X32 = (1920 - W32) / 2;
  const bitsAA = [1, 0, 1, 0, 1, 0, 1, 0], bits55 = [0, 1, 0, 1, 0, 1, 0, 1];
  const pulse = S.lin('40.64s', 8) * (1 - S.lin('40.64s', 16, 10));
  return (
    <>
      <H color={C.lilac} at="0.20s">Bytes, words and test patterns</H>
      {/* part 1 */}
      <div style={{position: 'absolute', inset: 0, opacity: fadeAB}}>
        <StopRow x={X8} y={Y1} n={8} cs={CS} gap={G} ng={NG} d={() => 0} co={(i) => (i >= 4 ? 0.35 : (lock1 > 0 ? 1 : 0.35))} o={S.lin('0.96s', 10)} hex={lock1 > 0 ? '0x80' : undefined} hexO={lock1} hexS={36} />
        {S.on('0.96s') ? <StopRow x={slot(3 + steps1, 8) + 0} y={Y1} n={4} cs={CS} gap={G} ng={0} d={(i) => (i === 3 ? 1 : 0)} /> : null}
        {S.on('0.96s') && lock1 < 1 ? <StopRow x={slot(3, 8)} y={lerp(Y1 + 150, Y1, lock1)} n={4} cs={CS} gap={G} ng={0} d={() => 0} o={S.lin('0.96s', 10)} /> : null}
        <Lb at="0.96s" x={X8} y={Y1 - 60} s={34} c={C.dim} wt={600}>0x8 {'<<'} 4</Lb>
        <Lb at="6.52s" x={X8 + rowW(8, CS, G, NG) + 200} y={Y1 + 10} s={36} c={C.text} mono>= 128</Lb>
        {/* part 2 */}
        {S.on('9.12s') ? (
          <>
            <StopRow x={X16} y={Y2} n={16} cs={cs2} gap={6} ng={14} d={() => 0} co={() => 0.3} o={S.lin('9.12s', 10)} hex={S.on('14.72s') ? '0x1234' : undefined} hexO={S.lin('14.72s', 10)} hexS={34} />
            <StopRow x={cellL(X16, 16, cs2, 6, 14, 7 + steps2)} y={Y2} n={8} cs={cs2} gap={6} ng={14} d={(i) => (b12 >> i) & 1} o={S.lin('9.12s', 10)} />
            {steps2 >= 8 || S.on('12.56s') ? null : null}
            <StopRow x={cellL(X16, 16, cs2, 6, 14, 7)} y={lerp(Y2 + 150, Y2, lock2)} n={8} cs={cs2} gap={6} ng={14} d={(i) => (b34 >> i) & 1} o={S.lin('9.12s', 10) * (S.on('12.56s') ? 1 : 0.9)} />
          </>
        ) : null}
        <Lb at="9.12s" x={X16} y={Y2 - 60} s={34} c={C.dim} wt={600}>(0x12 {'<<'} 8) + 0x34</Lb>
        <Lb at="9.12s" x={cellL(X16, 16, cs2, 6, 14, 7 + steps2)} y={Y2 + 80} s={30} c={C.dim} wt={600}>0x12</Lb>
        <Lb at="9.12s" x={cellL(X16, 16, cs2, 6, 14, 7) + rowW(8, cs2, 6, 14) + 20} y={lerp(Y2 + 160, Y2 + 10, lock2)} s={30} c={C.dim} wt={600} out="14.72s">0x34</Lb>
      </div>
      {/* part 3: the 32-bit word and the dump */}
      {p3 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - toTop * 0}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, opacity: S.lin('18.04s', 10) * (1 - shrink)}}>
            <div style={{position: 'absolute', left: 960 - 4 * 120, top: 330, display: 'flex', gap: 12, transform: `scale(${1 - 0.6 * shrink})`, transformOrigin: '50% 0'}}>
              {'DEADBEEF'.split('').map((h, k) => <div key={k} style={{width: 108, height: 120, borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(72, 700, C.lilac, true)}}>{h}</div>)}
            </div>
            <div style={{position: 'absolute', left: 960 - 4 * 120 - 110, top: 370, ...txt(48, 700, C.dim, true)}}>0x</div>
            <div style={{position: 'absolute', left: 0, width: 1920, top: 500, textAlign: 'center', ...txt(30, 600, C.dim)}}>eight hex digits</div>
            <div style={{position: 'absolute', left: 960 - 5 * 62, top: 600, display: 'flex', gap: 4, opacity: S.lin('19.80s', 8)}}>
              {DIG.split('').map((d, k) => <div key={k} style={{width: 58, textAlign: 'center', ...txt(64, 700, k < ticks ? C.text : rgba(C.text, 0.3), true), borderBottom: `4px solid ${k < ticks ? C.gold : 'transparent'}`}}>{d}</div>)}
            </div>
            <div style={{position: 'absolute', left: 0, width: 1920, top: 710, textAlign: 'center', ...txt(30, 600, C.dim), opacity: S.lin('19.80s', 8, 30)}}>up to ten in decimal</div>
          </div>
          {shrink > 0 ? (
            <div style={{position: 'absolute', left: 160, top: 230, width: 1600, height: 700, overflow: 'hidden', opacity: shrink * (1 - openRun)}}>
              {Array.from({length: ROWS + 4}, (_, r) => {
                const y = 20 + r * 50 - drift * 1.2 + 120;
                return (
                  <div key={r} style={{position: 'absolute', left: 30, top: y, display: 'flex', gap: 0}}>
                    {Array.from({length: COLS}, (_, c) => {
                      const m = marks[r];
                      const isM = m !== undefined && c >= m && c < m + 4;
                      return <div key={c} style={{width: 96, ...txt(34, 600, isM ? mix(C.dim, C.gold, spot) : mix(rgba(C.dim, 0.9), rgba(C.dim, 0.35), spot), true), fontWeight: isM && spot > 0 ? 800 : 500}}>{byte(r, c)}</div>;
                    })}
                  </div>
                );
              })}
            </div>
          ) : null}
                    {shrink > 0 && openRun < 1 ? <Illus x={1580} y={240} at="23.28s" /> : null}
          <Lb at="26.32s" x={190} y={950} s={30} c={C.gold} out="29.44s">a marker value: easy to spot in a dump</Lb>
          {openRun > 0 ? (
            <div style={{position: 'absolute', inset: 0, transform: `translateY(${-toTop * 280}px)`}}>
              <StopRow x={X32} y={530} n={32} cs={40} gap={4} ng={10} d={(i) => (0xDEADBEEF >>> i) & 1} o={openRun} />
              {['D', 'E', 'A', 'D', 'B', 'E', 'E', 'F'].map((h, k) => <div key={k} style={{position: 'absolute', left: cellL(X32, 32, 40, 4, 10, 31 - 4 * k), width: 172, top: 586, textAlign: 'center', opacity: openRun, ...txt(34, 700, C.lilac, true)}}>{h}</div>)}
              <Lb at="29.44s" x={0} w={1920} y={440} s={34} c={C.text} center out="30.64s">hex is a way to read binary</Lb>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* part 4: test patterns on the scope */}
      {scopeIn ? (
        <Scope x={260} y={420} w={1400} h={560} at="32.16s">
          <text x={40} y={150} fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={40}>0xAA</text>
          <Draw d={sqBits(bitsAA, 240, 130, 70, 190)} p={S.ease('32.16s', 30)} c={C.gold} w={6} len={3000} />
          {S.on('33.52s') ? <text x={40} y={410} fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={40}>0x55</text> : null}
          <Draw d={sqBits(bits55, 240, 130, 330, 450)} p={S.ease('33.52s', 30)} c={C.gold} w={6} len={3000} />
          {S.on('36.16s') ? <line x1={240} y1={260} x2={240 + 8 * 130} y2={260} stroke={C.dim} strokeWidth={3} strokeDasharray="12 10" opacity={S.lin('36.16s', 10)} /> : null}
          {S.on('36.16s') ? bitsAA.map((b, k) => {
            const p = S.lin('36.16s', 6, k * 4);
            return <line key={k} x1={240 + k * 130 + 65} y1={b ? 70 : 190} x2={240 + k * 130 + 65} y2={bits55[k] ? 330 : 450} stroke={rgba(C.lilac, 0.6)} strokeWidth={3} strokeDasharray="4 8" opacity={p} />;
          }) : null}
          {pulse > 0 ? Array.from({length: 9}, (_, k) => (k === 0 ? null : (
            <g key={k}>
              <line x1={240 + k * 130} y1={70} x2={240 + k * 130} y2={190} stroke={C.text} strokeWidth={6 + 8 * pulse} opacity={pulse} />
              <line x1={240 + k * 130} y1={330} x2={240 + k * 130} y2={450} stroke={C.text} strokeWidth={6 + 8 * pulse} opacity={pulse} />
            </g>
          ))) : null}
          <text x={240} y={530} fill={C.dim} fontFamily="Figtree, sans-serif" fontWeight={600} fontSize={26}>bit 7 first</text>
        </Scope>
      ) : null}
      <Lb at="36.16s" x={1680} y={560} s={30} c={C.text} wt={700}>mirror</Lb>
      <Lb at="36.16s" x={1680} y={600} s={30} c={C.text} wt={700}>images</Lb>
      <Lb at="40.64s" x={1680} y={700} s={28} c={C.gold} wt={700} wrap w={220}>lots of bits change</Lb>
    </>
  );
};
