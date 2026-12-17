// Scenes for section 2: A button on the board (S2-1, S2-2, S2-3)
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Ring, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Draw, Led, LED_C, Gnd, Res, ResV, CodeCard, PushBtn, lerp, clamp01, mix, bump} from '../motifs';

// ---------------------------------------------------------------- S2-1: a button, a pin and a pull-up
const PINS: [number, string, string][] = [[12, 'ADC3/', 'IO2_3'], [11, '', 'IO1_3'], [10, 'SCLK/', 'IO1_2'], [9, 'ADC2/', 'IO2_2'], [8, '', 'AREF'], [7, 'ADC1/', 'IO2_1']];
export const F04: React.FC = () => {
  const S = useS();
  const CX0 = 240, CX1 = 900, CY0 = 240, CY1 = 820;
  const py = (n: number) => 300 + (12 - n) * 90;
  const chip = S.ease('1.92s', 16);
  // pin labels write in from 7 up to 12 between "seven" and "twelve"
  const labO = (n: number) => S.ease('3.04s', 8, (n - 7) * 3);
  const led = S.ease('6.64s', 20);
  const s1 = S.ease('8.40s', 14);
  const p9box = S.on('10.00s') ? S.ease('10.00s', 10) : 0;
  const wire9 = S.ease('10.00s', 16);
  const closedBrief = S.on('12.72s') && !S.on('14.9s') ? 1 : 0;
  const gndW = S.ease('14.40s', 14);
  const adcLit = S.on('16.72s') ? S.ease('16.72s', 10) * (1 - S.ease('19.12s', 12)) : 0;
  const ioLit = S.on('19.12s') ? S.ease('19.12s', 12) : 0;
  // the floating gauge, then the pull-up
  const gauge = S.on('20.56s') ? S.ease('20.56s', 12) : 0;
  const t = S.f / 30;
  const wander = 0.5 + 0.42 * Math.sin(t * 2.3) * Math.cos(t * 0.9 + 1) ;
  const held = S.on('28.80s') ? S.ease('28.80s', 14) : 0;
  const drift = S.on('21.44s') ? 1 : 0;
  const needle = lerp(drift ? wander : 0.5, 1, held);
  const pull = S.ease('23.84s', 22);
  const PUx = 640;
  // the power remark: everyone's pull-ups, warming; then the unused switched off
  const allPU = S.on('35.76s') ? S.ease('35.76s', 14) : 0;
  const offs = [12, 11, 7].map((n, i) => S.on('38.88s', i * 8) ? S.ease('38.88s', 8, i * 8) : 0);
  const warmIn = S.on('35.76s') ? S.ease('35.76s', 37) : 0;
  const coolF0 = S.at('38.88s'), coolF1 = S.at('40.32s');
  const cool = clamp01((S.f - coolF0) / (coolF1 - coolF0));
  const temp = clamp01(0.8 * warmIn * (1 - cool));
  const fxOn = S.f >= S.at('35.76s') && S.f <= S.at('40.32s') + 2;
  const SX = 1140; // switch centre
  const swClosed = closedBrief;
  const FXX = 200, FXY = 220, FXW = 1180, FXH = 620;
  return (
    <>
      <H color={C.copper} at="0.30s">A button, a pin and a pull-up</H>
      <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={fxOn ? [whiteBalance({temperature: Math.max(-1, Math.min(1, temp)), tint: 0})] : []}>
        <svg width={FXW} height={FXH} viewBox={`${FXX} ${FXY} ${FXW} ${FXH}`} style={{position: 'absolute', left: 0, top: 0}}>
          <g opacity={chip}>
            <rect x={CX0} y={CY0} width={CX1 - CX0} height={CY1 - CY0} rx={22} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
            {PINS.map(([n, a, b]) => (
              <g key={n} opacity={labO(n)}>
                <line x1={CX1 - 230} y1={py(n)} x2={CX1} y2={py(n)} stroke={rgba(C.copper, 0.35)} strokeWidth={3} />
                <line x1={CX1} y1={py(n)} x2={CX1 + 50} y2={py(n)} stroke={n === 9 ? mix(C.copper, C.gold, p9box) : C.copper} strokeWidth={7} />
                <text x={CX1 + 26} y={py(n) - 14} fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">{n}</text>
                <text x={CX1 - 16} y={py(n) - 12} fontFamily={MONO} fontWeight={600} fontSize={28} textAnchor="end">
                  <tspan fill={n === 9 ? mix(C.dim, '#e6e9ef', adcLit) : C.dim} opacity={n === 9 ? 1 - 0.6 * ioLit : 1}>{a}</tspan>
                  <tspan fill={n === 9 ? mix(C.text, C.gold, ioLit) : C.text}>{b}</tspan>
                </text>
              </g>
            ))}
            {p9box > 0 ? <rect x={CX1 - 200} y={py(9) - 46} width={272} height={58} rx={10} fill="none" stroke={C.gold} strokeWidth={3} opacity={p9box} /> : null}
          </g>
          {/* LED circuit from pin 10 */}
          {led > 0 ? (
            <g>
              <Draw d={`M${CX1 + 50},${py(10)} L${CX1 + 110},${py(10)}`} p={led} c={C.copper} w={4} />
              {led > 0.3 ? <Led x={CX1 + 140} y={py(10) - 6} c={LED_C.red} r={22} /> : null}
              {led > 0.5 ? <g><line x1={CX1 + 170} y1={py(10)} x2={CX1 + 200} y2={py(10)} stroke={C.copper} strokeWidth={4} /><Res x1={CX1 + 200} x2={CX1 + 290} y={py(10)} /><text x={CX1 + 245} y={py(10) - 24} fill={C.copper} fontFamily={MONO} fontSize={24} textAnchor="middle">1 kΩ</text></g> : null}
              {led > 0.8 ? <g><path d={`M${CX1 + 290},${py(10)} L${CX1 + 340},${py(10)} L${CX1 + 340},${py(10) + 30}`} fill="none" stroke={C.copper} strokeWidth={4} /><Gnd x={CX1 + 340} y={py(10) + 36} /></g> : null}
            </g>
          ) : null}
          {/* S1 on pin 9 */}
          {s1 > 0 ? (
            <g opacity={s1}>
              <circle cx={SX - 40} cy={py(9)} r={7} fill={C.bg} stroke={C.copper} strokeWidth={4} />
              <circle cx={SX + 40} cy={py(9)} r={7} fill={C.bg} stroke={C.copper} strokeWidth={4} />
              <line x1={SX - 40} y1={py(9)} x2={SX + 44} y2={swClosed ? py(9) : py(9) - 34} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
              <text x={SX} y={py(9) + 46} fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">S1</text>
            </g>
          ) : null}
          <Draw d={`M${CX1 + 50},${py(9)} L${SX - 47},${py(9)}`} p={wire9} c={C.copper} w={4} />
          <Draw d={`M${SX + 47},${py(9)} L${SX + 160},${py(9)} L${SX + 160},${py(9) + 40}`} p={gndW} c={C.copper} w={4} />
          {gndW > 0.8 ? <Gnd x={SX + 160} y={py(9) + 46} /> : null}
          {/* the gauge by pin 9 */}
          {gauge > 0 ? (
            <g opacity={gauge} transform={`translate(${CX1 + 180},${py(9) + 130})`}>
              <path d="M-56,0 A56,56 0 0 1 56,0" fill="none" stroke={rgba(C.gold, 0.6)} strokeWidth={5} />
              <text x={-70} y={10} fill={C.gold} fontFamily={MONO} fontSize={26} textAnchor="end">0</text>
              <text x={70} y={10} fill={C.gold} fontFamily={MONO} fontSize={26} textAnchor="start">1</text>
              <line x1={0} y1={0} x2={50 * Math.cos(Math.PI * (1 - needle))} y2={-50 * Math.sin(Math.PI * (1 - needle))} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
              <circle cx={0} cy={0} r={7} fill={C.gold} />
              {drift && !held ? <text x={96} y={-10} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={40} textAnchor="middle" opacity={1 - held}>?</text> : null}
            </g>
          ) : null}
          {/* internal pull-up on pin 9 */}
          {pull > 0 ? (
            <g opacity={clamp01(pull * 2)}>
              <line x1={PUx - 120} y1={270} x2={PUx + 60} y2={270} stroke={C.gold} strokeWidth={4} />
              <text x={PUx - 130} y={279} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="end">3V3</text>
              <ResV x={PUx} y1={330} y2={480} dash />
              <path d={`M${PUx},270 L${PUx},330 M${PUx},480 L${PUx},${py(9)} L${CX1 - 230},${py(9)}`} fill="none" stroke={C.copper} strokeWidth={4} strokeDasharray="6 6" />
            </g>
          ) : null}
          {/* every input pin's own pull-up, with a current arrow */}
          {allPU > 0 ? [12, 11, 7].map((n, i) => {
            const o = allPU * (1 - offs[i]);
            if (o <= 0) return null;
            const x = 300 + i * 70;
            return (
              <g key={n} opacity={o}>
                <path d={`M${x},${py(n)} L${CX1 - 230},${py(n)}`} stroke={C.copper} strokeWidth={3} strokeDasharray="5 5" />
                <ResV x={x} y1={py(n) - 50} y2={py(n)} dash />
                <line x1={x - 16} y1={py(n) - 50} x2={x + 16} y2={py(n) - 50} stroke={C.gold} strokeWidth={4} />
                <path d={`M${x + 24},${py(n) - 44} L${x + 24},${py(n) - 10} M${x + 16},${py(n) - 20} L${x + 24},${py(n) - 8} L${x + 32},${py(n) - 20}`} fill="none" stroke={rgba(C.gold, 0.8)} strokeWidth={3} />
              </g>
            );
          }) : null}
          {allPU > 0 ? <path d={`M${PUx + 24},350 L${PUx + 24},400 M${PUx + 16},390 L${PUx + 24},402 L${PUx + 32},390`} fill="none" stroke={rgba(C.gold, 0.8)} strokeWidth={3} opacity={allPU} /> : null}
        </svg>
      </Fx>
      <Lb at="19.12s" x={CX0} y={850} s={28} c={C.dim} wt={600} it>also ADC2: make sure it's set up as I/O</Lb>
      <Lb at="28.80s" x={290} y={418} s={26} c={C.gold} wt={700}>internal pull-up</Lb>
      <Lb at="35.76s" x={CX0} y={910} s={30} c={C.gold} wt={700}>each one draws a little current</Lb>
      {/* the aside: a pull-down */}
      {S.on('32.16s') ? (
        <In at="32.16s" x={1420} y={600} w={400} h={360}>
          <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 20, border: `2px dashed ${rgba(C.slate, 0.7)}`, background: rgba(C.panel, 0.7)}} />
        </In>
      ) : null}
      <Svg>
        {S.on('32.16s') ? (
          <g opacity={S.ease('32.16s', 14, 6)}>
            <rect x={1450} y={680} width={110} height={180} rx={12} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
            <line x1={1560} y1={770} x2={1600} y2={770} stroke={C.copper} strokeWidth={6} />
            <path d="M1520,770 L1520,790" stroke={C.copper} strokeWidth={3} strokeDasharray="5 5" />
            <ResV x={1520} y1={790} y2={840} dash />
            <Gnd x={1520} y={846} />
            <path d="M1520,770 L1560,770" stroke={C.copper} strokeWidth={3} strokeDasharray="5 5" />
            <line x1={1600} y1={770} x2={1650} y2={770} stroke={C.copper} strokeWidth={4} />
            <circle cx={1650} cy={770} r={6} fill={C.bg} stroke={C.copper} strokeWidth={3} />
            <circle cx={1720} cy={770} r={6} fill={C.bg} stroke={C.copper} strokeWidth={3} />
            <line x1={1650} y1={770} x2={1722} y2={740} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
            <Draw d="M1726,770 L1770,770 L1770,700" p={S.ease('34.32s', 14)} c={C.copper} w={4} />
            {S.on('34.32s') ? <g opacity={S.ease('34.32s', 10, 8)}><line x1={1745} y1={700} x2={1795} y2={700} stroke={C.gold} strokeWidth={4} /><text x={1770} y={688} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={22} textAnchor="middle">3V3</text></g> : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="32.16s" d={10} x={1440} y={612} s={26} c={C.text} wt={700}>pull-down</Lb>
      <Lb at="32.16s" d={14} x={1440} y={890} w={360} s={24} c={C.dim} wt={600} it wrap>the same idea, upside down</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S2-2: pause: what does IOGet return?
export const F05: React.FC = () => {
  const S = useS();
  // the pin, large, at left
  const CX0 = 100, CX1 = 470, PY = 540;
  const base = S.ease('1.28s', 16);
  const dial = S.on('5.44s') ? S.ease('5.44s', 16) : 0;
  const adcGrey = S.on('6.40s') ? S.ease('6.40s', 10) : 0;
  const puClosed = S.on('8.64s') ? S.ease('8.64s', 10) : 0;
  const held = S.on('17.36s') ? S.ease('17.36s', 10) : 0;
  const ties = S.on('27.96s') ? S.ease('27.96s', 16) : 0;
  const low = S.on('30.20s');
  const dang = lerp(-50, 50, dial);
  const step = (k: string) => S.on(k) ? S.ease(k, 12) : 0;
  const stepsDim = S.on('17.04s') ? S.ease('17.04s', 14) : 0;
  return (
    <>
      <H color={C.copper} at="0.30s">Setting the pin up, and reading it</H>
      <Svg>
        <g opacity={base}>
          <rect x={CX0} y={260} width={CX1 - CX0} height={440} rx={20} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
          <line x1={CX1} y1={PY} x2={CX1 + 70} y2={PY} stroke={C.copper} strokeWidth={8} />
          <line x1={300} y1={PY} x2={CX1} y2={PY} stroke={rgba(C.copper, 0.45)} strokeWidth={3} />
          <text x={CX1 + 36} y={PY - 18} fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">9</text>
          <text x={CX1 - 14} y={PY + 40} fill={C.text} fontFamily={MONO} fontWeight={600} fontSize={26} textAnchor="end">IO2_2</text>
        </g>
        {/* step 2: the selector */}
        {S.on('5.44s') ? (
          <g opacity={S.ease('5.44s', 10)}>
            <circle cx={190} cy={650} r={30} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
            <line x1={190} y1={650} x2={190 + 26 * Math.sin(dang * Math.PI / 180)} y2={650 - 26 * Math.cos(dang * Math.PI / 180)} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
            <text x={112} y={604} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="start" opacity={1 - 0.6 * adcGrey} textDecoration={adcGrey > 0.5 ? 'line-through' : undefined}>ADC2</text>
            <text x={232} y={604} fill={dial > 0.5 ? C.teal : C.dim} fontFamily={MONO} fontWeight={700} fontSize={22}>IO input</text>
          </g>
        ) : null}
        {/* step 3: the pull-up switched in */}
        {S.on('8.64s') ? (
          <g opacity={S.ease('8.64s', 8)}>
            <line x1={230} y1={290} x2={340} y2={290} stroke={C.gold} strokeWidth={4} />
            <text x={226} y={298} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={22} textAnchor="end">3V3</text>
            <line x1={300} y1={290} x2={300} y2={320} stroke={C.copper} strokeWidth={4} />
            <ResV x={300} y1={320} y2={420} />
            <line x1={300} y1={420} x2={300} y2={445} stroke={C.copper} strokeWidth={4} />
            <circle cx={300} cy={448} r={5} fill={C.copper} />
            <line x1={300} y1={448} x2={300 + 30 * (1 - puClosed)} y2={490 - 4} stroke={C.copper} strokeWidth={5} strokeLinecap="round" />
            <circle cx={300} cy={490} r={5} fill={C.copper} />
            <line x1={300} y1={490} x2={300} y2={PY} stroke={C.copper} strokeWidth={4} />
          </g>
        ) : null}
        {/* the button path to ground */}
        <g opacity={base}>
          <path d={`M${CX1 + 70},${PY} L${CX1 + 70},760 L${CX1 - 30},760`} fill="none" stroke={ties > 0 ? mix(C.copper, C.gold, ties) : C.copper} strokeWidth={ties > 0 ? 6 : 4} />
          <PushBtn x={CX1 - 70} y={760} down={held} label={false} />
          <path d={`M${CX1 - 110},760 L${CX0 + 60},760 L${CX0 + 60},800`} fill="none" stroke={ties > 0 ? mix(C.copper, C.gold, ties) : C.copper} strokeWidth={ties > 0 ? 6 : 4} />
          <Gnd x={CX0 + 60} y={806} c={ties > 0 ? mix(C.copper, C.gold, ties) : C.copper} />
          <text x={CX1 - 70} y={812} fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">S1</text>
        </g>
      </Svg>
      {S.on('17.36s') ? <In at="17.36s" x={190} y={712}><Pill c={C.rose} s={24}>held</Pill></In> : null}
      {low ? <Lb at="30.20s" x={CX0} y={860} s={38} c={C.gold} mono>level = 0</Lb> : null}
      {S.on('31.72s') ? <In at="31.72s" x={CX0} y={920}><Pill c={C.gold} s={28}>active low: pressed = low</Pill></In> : null}
      {/* the three step slots */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.55 * stepsDim}}>
        {[
          {k: '4.08s', t: 'add it to the I/O map header', extra: <span style={{fontFamily: MONO, fontSize: 24, color: C.teal, marginLeft: 18, border: `2px solid ${rgba(C.teal, 0.6)}`, borderRadius: 8, padding: '2px 10px'}}>button: port 2, pin 2</span>},
          {k: '5.44s', t: 'make it an input', extra: S.on('6.40s') ? <span style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginLeft: 18, fontStyle: 'italic'}}>no other peripheral</span> : null},
          {k: '8.64s', t: 'turn on a pull-up, if it needs one', extra: null},
        ].map((s, i) => (
          <In key={i} at="1.28s" d={i * 4} x={600} y={250 + i * 96} w={940} h={80} from="left">
            <div style={{display: 'flex', alignItems: 'center', height: '100%', boxSizing: 'border-box', padding: '0 20px', borderRadius: 14, border: `2px ${S.on(s.k) ? 'solid' : 'dashed'} ${rgba(C.blue, S.on(s.k) ? 0.7 : 0.35)}`, background: rgba(C.blue, 0.06 + 0.06 * step(s.k))}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.bg, background: C.blue, borderRadius: 8, padding: '0 12px', marginRight: 18}}>{i + 1}</div>
              <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text, opacity: step(s.k)}}>{s.t}</div>
              <div style={{opacity: step(s.k)}}>{s.extra}</div>
            </div>
          </In>
        ))}
      </div>
      <CodeCard at="10.88s" x={600} y={560} w={940} s={32} color={C.teal} lines={[{t: 'bool IOGet(uint8_t port, uint8_t pin);', g: C.teal}]} />
      {S.on('13.68s') ? <In at="13.68s" x={600} y={665}><Pill c={C.gold} s={30} mono>high ⇒ true</Pill></In> : null}
      {S.on('15.36s') ? <In at="15.36s" x={880} y={665}><Pill c={C.gold} s={30} mono>low ⇒ false</Pill></In> : null}
      {S.on('21.84s') ? (
        <In at="21.84s" x={600} y={760} w={940} h={110} from="fade">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08), display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>
            Button held down. What does&nbsp;<span style={{fontFamily: MONO, color: C.teal}}>IOGet(2, 2)</span>&nbsp;return?
          </div>
        </In>
      ) : null}
      {S.on('26.36s') ? <Lb at="26.36s" x={620} y={895} s={48} c={C.green} mono>false</Lb> : null}
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S2-3: a facade for the button
export const F06: React.FC = () => {
  const S = useS();
  const LX = 100, LW = 790;
  const rise = S.on('14.08s') ? S.ease('14.08s', 40) : 0;
  const sealed = S.on('17.84s');
  // the level token: from the IOGet bar up into the facade, through the lens, out as true
  const lensX = LX + LW / 2, lensY = 520;
  const tokY = lerp(770, lensY, clamp01(rise * 2));
  const outY = lerp(lensY, 380, clamp01(rise * 2 - 1));
  const B = {
    main: {x: 1210, y: 250, w: 300, h: 90}, led: {x: 990, y: 420, w: 250, h: 90}, btn: {x: 1570, y: 420, w: 250, h: 90},
    map: {x: 990, y: 610, w: 330, h: 90}, ph: {x: 1440, y: 610, w: 380, h: 90}, hal: {x: 1440, y: 790, w: 380, h: 80},
  };
  const glowA = S.on('30.80s') ? bump(S.lin('30.80s', 28)) : 0;
  const glowB = S.on('31.84s') ? bump(S.lin('31.84s', 28)) : 0;
  const shared = S.on('33.68s') ? bump(S.lin('33.68s', 34)) : 0;
  const box = (b: {x: number; y: number; w: number; h: number}, k: string, c: string, label: React.ReactNode, glow = 0) => (
    <In at={k} x={b.x} y={b.y} w={b.w} h={b.h} from="pop">
      <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `3px solid ${c}`, background: rgba(c, 0.12 + 0.25 * glow), boxShadow: glow > 0 ? `0 0 ${40 * glow}px ${rgba(c, 0.7)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text}}>{label}</div>
    </In>
  );
  const ledMapC = glowA > 0 ? mix(C.teal, C.gold, glowA) : C.teal;
  const ledPhC = glowB > 0 ? mix(C.teal, C.gold, glowB) : C.teal;
  return (
    <>
      <H color={C.teal} at="0.30s">A facade for the button</H>
      {/* left: what the pin says vs what the program wants */}
      <In at="1.36s" x={LX} y={840} w={LW}>
        <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.gold}}>IO2_2 = 0</div>
      </In>
      <In at="1.36s" d={6} x={LX} y={700} w={LW} h={90}>
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>IOGet(2, 2) ⇒ false</div>
      </In>
      <In at="4.64s" x={LX + 150} y={250} w={LW - 300} h={90}>
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12 + (S.on('14.08s', 40) ? 0.2 : 0)), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, fontStyle: 'italic'}}>pressed?</div>
      </In>
      {/* the gap that stays open until the facade arrives */}
      {S.on('4.64s') && !S.on('6.56s') ? <Lb at="4.64s" d={8} x={LX} y={480} w={LW} s={28} c={C.dim} wt={600} center it>level ≠ what the person did</Lb> : null}
      <In at="6.56s" x={LX} y={460} w={LW} h={140} from="down">
        <div style={{position: 'relative', boxSizing: 'border-box', height: '100%', borderRadius: 18, border: `3px solid ${C.teal}`, background: `linear-gradient(180deg, ${rgba(C.teal, 0.25)}, ${rgba(C.teal, 0.12)})`, fontFamily: MONO, fontSize: 27, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
          <span style={{position: 'absolute', right: LW / 2 + 48, top: 46}}>void ButtonInit()</span><span style={{position: 'absolute', left: LW / 2 + 48, top: 46}}>bool ButtonPressed()</span>
        </div>
      </In>
      <Svg>
        {S.on('6.56s') ? (
          <g opacity={S.ease('6.56s', 12, 6)}>
            <circle cx={lensX} cy={lensY} r={36} fill={rgba(C.text, 0.1)} stroke={C.text} strokeWidth={3} />
            <text x={lensX} y={lensY + 17} fill={C.text} fontFamily={MONO} fontWeight={800} fontSize={48} textAnchor="middle">!</text>
          </g>
        ) : null}
        {rise > 0 && rise < 0.5 ? <text x={lensX} y={tokY + 14} fill={C.gold} fontFamily={MONO} fontWeight={800} fontSize={44} textAnchor="middle">0</text> : null}
        {rise >= 0.5 ? <text x={lensX} y={outY + 14} fill={C.blue} fontFamily={MONO} fontWeight={800} fontSize={40} textAnchor="middle" opacity={1 - clamp01((rise - 0.85) / 0.15)}>true</text> : null}
        {sealed ? <g opacity={S.ease('17.84s', 12)}><rect x={lensX - 18} y={lensY + 44} width={36} height={30} rx={6} fill={rgba(C.gold, 0.15)} stroke={C.gold} strokeWidth={2} /><text x={lensX} y={lensY + 67} fill={C.gold} fontFamily={MONO} fontWeight={800} fontSize={24} textAnchor="middle">0</text></g> : null}
      </Svg>
      {rise >= 0.5 ? <Lb at="14.08s" d={36} x={LX + 150 + LW - 300 + 20} y={270} s={36} c={C.blue} mono>true</Lb> : null}
      {sealed ? <Lb at="17.84s" x={LX} y={614} w={LW} s={26} c={C.dim} wt={600} center it>callers never see the 0</Lb> : null}
      {/* right: the architecture */}
      <Svg>
        <Arrow x1={1330} y1={344} x2={1140} y2={416} at="22.00s" color={C.blue} w={4} />
        <Arrow x1={1100} y1={514} x2={1120} y2={606} at="23.44s" color={ledMapC} w={glowA > 0 ? 6 : 4} />
        <Arrow x1={1200} y1={514} x2={1520} y2={606} at="26.48s" color={ledPhC} w={glowB > 0 ? 6 : 4} />
        <Arrow x1={1630} y1={704} x2={1630} y2={786} at="27.28s" color={C.teal} w={4} />
        <Arrow x1={1400} y1={344} x2={1660} y2={416} at="29.20s" color={C.blue} w={4} />
        <Arrow x1={1600} y1={514} x2={1290} y2={606} at="30.80s" color={C.teal} w={4} />
        <Arrow x1={1720} y1={514} x2={1700} y2={606} at="31.84s" color={C.teal} w={4} />
        {S.on('27.28s') ? <g opacity={S.ease('27.28s', 12)}><rect x={1490} y={890} width={280} height={80} rx={12} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={3} /><Tx x={1630} y={940} s={26} c={C.slate} w={700}>processor</Tx><line x1={1630} y1={870} x2={1630} y2={890} stroke={C.slate} strokeWidth={3} /></g> : null}
      </Svg>
      {box(B.main, '20.56s', C.blue, 'Main')}
      {box(B.led, '22.00s', C.blue, 'LED')}
      {box(B.map, '23.44s', C.teal, 'I/O mapping', shared)}
      {box(B.ph, '26.48s', C.teal, 'I/O pin handler', shared)}
      {box(B.hal, '27.28s', C.teal, 'Processor HAL')}
      {box(B.btn, '29.20s', C.blue, 'Button')}
      {S.on('24.64s') ? (
        <In at="24.64s" x={B.map.x + 40} y={B.map.y + 96}>
          <div style={{display: 'flex', gap: 10}}>
            {['V1', 'V2'].map(v => <span key={v} style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, border: `2px solid ${rgba(C.teal, 0.6)}`, borderRadius: 8, padding: '2px 12px'}}>{v}</span>)}
            <span style={{fontFamily: FONT, fontSize: 24, color: C.dim, alignSelf: 'center', fontStyle: 'italic'}}>one per board</span>
          </div>
        </In>
      ) : null}
    </>
  );
};
