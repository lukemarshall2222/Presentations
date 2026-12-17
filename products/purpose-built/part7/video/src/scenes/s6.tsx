// Scenes for section 6: When the LED won't light (S6-1 … S6-3)
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {C, MONO, FONT, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, StopRow, cellL, rowW, Ok, No, Board, BRD, CodeCard, Scope, sqWave, Tablet, Piston, Jamb, WOOD, KnobCell} from '../motifs';

// the six numbered checks down the right edge, shared by S6-1 and S6-2
const CHECKS = ['check your math', 'is the pin shared?', 'more setup?', 'is the code running?', 'inverted logic', 'the hardware'];
const Slots: React.FC<{lit: (k: number) => number; shown: (k: number) => number; at?: string}> = ({lit, shown, at = '0.00s'}) => {
  const S = useS();
  return (
    <>
      {CHECKS.map((t, k) => {
        const L = lit(k), sh = shown(k);
        return (
          <In key={k} at={at} d={k * 2} x={1420} y={240 + k * 118} w={400} h={100} from="right">
            <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${L > 0 ? C.copper : C.line}`, background: rgba(C.copper, 0.1 * L), display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px'}}>
              <div style={{...txt(34, 800, L > 0 ? C.bg : C.dim, true), background: L > 0 ? C.copper : C.line, borderRadius: 8, padding: '0 12px'}}>{k + 1}</div>
              <div style={{...txt(28, 700, C.text), opacity: sh, whiteSpace: 'normal', lineHeight: 1.1}}>{t}</div>
            </div>
          </In>
        );
      })}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {S.on(at) ? null : null}
      </svg>
    </>
  );
};

// S6-1: when the LED won't light; exposure for power; coupler tablets for configuration
export const F21: React.FC = () => {
  const S = useS();
  const BX = 500, BY = 470, BS = 0.9;
  const pin = {x: BX + 160 * BS, y: BY - 20 * BS};
  // exposure window: 23.52 s .. ~25.5 s
  const e0 = S.at('23.52s'), e1 = S.at('24.40s'), e2 = e1 + 30;
  const stops = S.f < e0 ? 0 : S.f < e0 + 9 ? lerp(0, -3, (S.f - e0) / 9) : S.f < e1 ? -3 : S.f < e2 ? lerp(-3, 0, (S.f - e1) / 30) : 0;
  const fxOn = S.f >= e0 && S.f <= e2;
  const plug = S.ease('24.40s', 10);
  const probeDown = S.ease('2.48s', 10), probeUp = S.ease('2.48s', 14, 16);
  const correct = S.on('18.08s');
  const step = S.ease('18.96s', 10);
  const t1 = S.on('34.80s') ? lerp(-1, 1, S.ease('34.80s', 12)) : S.on('31.44s') ? lerp(1, -1, S.ease('31.44s', 12)) : 1;
  const TB = [
    {a: 'SCLK (SPI)', b: 'I/O', k: '27.52s'},
    {a: 'off', b: 'power control: on', k: '39.52s'},
    {a: 'interrupt: off', b: 'on', k: '43.60s', left: true},
    {a: 'off', b: 'subsystem: on', k: '46.64s'},
    {a: 'off', b: 'clock: on', k: '48.08s'},
  ];
  const TX = 1080;
  const lit = (k: number) => (k === 0 ? S.lin('11.52s', 8) : k === 1 ? S.lin('27.52s', 8) : k === 2 ? S.lin('38.72s', 8) : 0) * (k === 0 && S.on('27.52s') ? 0.5 : 1) * (k === 1 && S.on('38.72s') ? 0.5 : 1);
  return (
    <>
      <H color={C.red} at="0.20s">When the LED won't light</H>
      <Slots lit={lit} shown={(k) => (k === 0 ? S.lin('11.52s', 8) : k === 1 ? S.lin('27.52s', 8) : k === 2 ? S.lin('38.72s', 8) : 0)} at="6.84s" />
      <Svg>{S.on('7.92s') ? <Arrow x1={1392} y1={250} x2={1392} y2={930} at="7.92s" color={C.dim} w={4} dur={20} /> : null}</Svg>
      <Lb at="7.92s" x={1230} y={940} s={26} c={C.dim} wt={700}>cheapest first</Lb>
      {/* the board, on its own layer for the exposure */}
      <Fx x={180} y={250} w={720} h={460} effects={fxOn ? [exposure({stops: Math.max(-5, Math.min(5, stops))})] : []}>
        <svg width={720} height={460} style={{position: 'absolute', left: 0, top: 0}}>
          <Board x={BX - 180} y={BY - 250} s={BS} led={0} id="f21" o={S.lin('1.28s', 10)} />
        </svg>
      </Fx>
      {/* the debugger probe that isn't there */}
      {S.on('2.48s') ? (
        <Svg>
          <g transform={`translate(0,${lerp(-80, 0, probeDown) - 120 * probeUp})`} opacity={1 - probeUp}>
            <rect x={340} y={180} width={60} height={110} rx={10} fill={rgba(C.dim, 0.2)} stroke={C.dim} strokeWidth={3} />
            <line x1={370} y1={290} x2={370} y2={330} stroke={C.dim} strokeWidth={5} />
          </g>
        </Svg>
      ) : null}
      <Lb at="3.20s" x={420} y={228} s={26} c={C.dim} wt={700} out="11.52s">JTAG: no debugger</Lb>
      {/* the plug */}
      {S.on('23.52s') ? (
        <Svg>
          <g opacity={S.lin('23.52s', 6) * (1 - S.lin('27.52s', 10))}>
            <line x1={BX + 330 * BS} y1={BY + 120} x2={BX + 330 * BS + 16} y2={BY + 120} stroke={C.slate} strokeWidth={10} />
            <g transform={`translate(${lerp(80, 0, plug)},0)`}>
              <rect x={BX + 330 * BS + 16} y={BY + 98} width={60} height={44} rx={8} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} />
              <line x1={BX + 330 * BS + 76} y1={BY + 120} x2={BX + 330 * BS + 130} y2={BY + 120} stroke={C.slate} strokeWidth={6} />
            </g>
          </g>
        </Svg>
      ) : null}
      <Lb at="23.52s" x={BX + 220} y={BY + 160} s={26} c={C.dim} wt={700} out="27.52s">power?</Lb>
      <Lb at="24.40s" x={BX + 340} y={BY + 160} s={26} c={C.dim} wt={700} out="27.52s">you'd be surprised</Lb>
      {/* check 1: the math */}
      <CodeCard at="16.56s" x={180} y={760} w={300} s={40} lines={[{t: correct ? '1 << 2' : '1 << 3', g: 'l'}]} />
      {S.on('16.56s') ? <StopRow x={520} y={772} n={8} cs={56} gap={8} ng={16} d={() => 0} lit={(i) => (i === 3 ? 1 - step : i === 2 ? step : 0)} lab={(i) => (i === 3 ? 1 - step : i === 2 ? step : 0)} o={S.lin('16.56s', 10)} /> : null}
      <Lb at="18.96s" x={180} y={860} s={26} c={C.red} wt={700}>a shift by three when you meant two</Lb>
      <Lb at="21.48s" x={180} y={920} s={30} c={C.text} wt={700}>pin 10 = IO1_2 <Ok s={30} /></Lb>
      {/* coupler tablets */}
      <Svg>
        {TB.map((t, k) => {
          if (!S.on(t.k)) return null;
          const a = S.ease(t.k, 12);
          const tilt = k === 0 ? t1 : (t.left ? lerp(0, -1, S.ease(t.k, 12, 8)) : lerp(0, 1, S.ease(t.k, 12, 8)));
          return <g key={k} opacity={a}><Tablet x={TX} y={300 + k * 92} w={420} tilt={tilt * 0.6} a={t.a} b={t.b} s={24} /></g>;
        })}
        {S.on('27.52s') ? <line x1={TX - 210} y1={300} x2={pin.x + 20} y2={pin.y} stroke={C.dim} strokeWidth={2.5} strokeDasharray="6 6" opacity={S.lin('27.52s', 10)} /> : null}
      </Svg>
      <Illus x={TX - 210} y={226} at="27.52s" t="illustration: coupler tablets" />
      <In at="50.72s" x={TX - 226} y={262} w={452} h={446} from="down">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `2px dashed ${C.teal}`, background: rgba(C.teal, 0.05)}} />
      </In>
      <Lb at="50.72s" x={TX - 226} y={718} w={452} s={26} c={C.teal} center wt={700}>vendor's example: matches</Lb>
    </>
  );
};

// S6-2: still dark; a general cancel; three boards with three faults
export const F22: React.FC = () => {
  const S = useS();
  const lit = (k: number) => (k < 3 ? 0.5 : k === 3 ? S.lin('2.00s', 8) * (S.on('16.00s') ? 0.5 : 1) : k === 4 ? S.lin('16.00s', 8) * (S.on('22.00s') ? 0.5 : 1) : S.lin('22.00s', 8));
  const shown = (k: number) => (k < 3 ? 1 : k === 3 ? S.lin('2.00s', 8) : k === 4 ? S.lin('16.00s', 8) : S.lin('22.00s', 8));
  const phaseB = S.ease('22.00s', 16);
  const split = S.ease('25.20s', 20);
  const KN = ['peripherals', 'interrupts', 'asserts', 'watchdog', 'LED pin'];
  const press = S.lin('12.24s', 4) * (1 - S.lin('12.24s', 8, 10));
  const home = (k: number) => (k === 4 ? 0 : S.ease('12.24s', 10, 4 + k * 12));
  const BXs = [lerp(560, 260, split), 640, lerp(560, 1020, split)];
  const flip = S.ease('29.20s', 14);
  return (
    <>
      <H color={C.red} at="0.20s">Still dark: code, wiring, parts</H>
      <Slots lit={lit} shown={shown} />
      {/* phase A: is the code running? */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - phaseB}}>
        <Svg><Board x={420} y={420} s={0.75} id="f22a" /></Svg>
        <In at="3.40s" x={140} y={630} w={520} h={130} from="up">
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 12, background: '#070b10', border: `2px solid ${C.line}`, padding: '12px 18px'}}>
            <div style={{...txt(26, 600, C.dim)}}>debug serial port</div>
            <div style={{...txt(32, 700, '#cfe8d6', true)}}>{S.on('5.12s') ? 'fw v1.0.4' : 'fw v1.0.3'}</div>
          </div>
        </In>
        <Lb at="3.40s" x={140} y={770} s={24} c={C.dim} wt={700}>for example</Lb>
        <Lb at="5.12s" x={680} y={680} s={28} c={C.green} wt={700}>the new build is running</Lb>
        <Lb at="7.28s" x={680} y={730} s={28} c={C.text} wt={700}>target: this chip <Ok s={28} /></Lb>
        {/* the general cancel */}
        {S.on('8.88s') ? (
          <Svg>
            <g opacity={S.lin('8.88s', 10)}>
              <rect x={720} y={250} width={660} height={220} rx={14} fill={rgba(WOOD, 0.16)} stroke={WOOD} strokeWidth={3} />
              {KN.map((n, k) => <KnobCell key={n} cx={800 + k * 125} cy={330} cs={84} p={1 - home(k)} c={k === 4 ? C.gold : C.lilac} />)}
              <Piston x={760} y={530} r={48} pressed={press} label="cancel" ls={24} />
            </g>
          </Svg>
        ) : null}
        {KN.map((n, k) => <Lb key={n} at="8.88s" x={800 + k * 125 - 64} y={388} w={128} s={24} c={k === 4 ? C.gold : C.dim} center wt={700} style={{whiteSpace: 'normal'}}>{n}</Lb>)}
        <Illus x={820} y={516} at="8.88s" t="illustration: a general cancel" />
        <Lb at="12.24s" x={820} y={560} s={28} c={C.text} wt={700}>strip it down: all off but the LED pin</Lb>
      </div>
      <In at="16.00s" x={1060} y={720} from="right" out="22.00s"><Pill c={C.dim} s={26}>inverted logic: next</Pill></In>
      {/* phase B: the hardware */}
      {S.on('22.00s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: phaseB}}>
          <Svg>
            {BXs.map((x, k) => (k === 1 && split <= 0 ? null : (
              <g key={k} opacity={k === 1 ? split : 1}>
                <Board x={x} y={470} s={0.6} id={`f22-${k}`} flip={k === 0 && flip > 0.5} />
              </g>
            )))}
            {S.on('24.32s') && split < 1 ? <path d={`M${560 + 160 * 0.6},${470 - 12} L${560 + 250 * 0.6},${470 - 12} L${560 + 250 * 0.6},${470 + 10}`} stroke={C.text} strokeWidth={3} strokeDasharray="5 6" fill="none" opacity={S.lin('24.32s', 8) * (1 - split)} /> : null}
            {/* the current gauge */}
            {S.on('32.40s') ? (
              <g opacity={S.lin('32.40s', 8)} transform="translate(640,640)">
                <path d="M-60,0 A60,60 0 0 1 60,0" fill="none" stroke={C.gold} strokeWidth={5} />
                <line x1={0} y1={0} x2={-50} y2={-18} stroke={C.red} strokeWidth={5} strokeLinecap="round" />
              </g>
            ) : null}
            {/* the solder blob */}
            {S.on('35.92s') ? <ellipse cx={1020 + 145 * 0.6} cy={470 + 80 * 0.6} rx={18} ry={22} fill={C.slate} opacity={S.lin('35.92s', 8)} /> : null}
          </Svg>
          <Lb at="25.20s" x={150} y={720} w={220} s={26} c={C.dim} wt={700} center>assembly defects?</Lb>
          <Lb at="29.20s" x={150} y={760} w={220} s={28} c={C.red} wt={700} center>LED backwards <No s={28} /></Lb>
          <Lb at="32.40s" x={530} y={690} w={220} s={26} c={C.gold} wt={700} center>current low:</Lb>
          <Lb at="32.40s" x={500} y={726} w={280} s={26} c={C.dim} wt={700} center>check the datasheet</Lb>
          <Lb at="35.92s" x={910} y={720} w={220} s={28} c={C.red} wt={700} center>shorted pins</Lb>
        </div>
      ) : null}
      {/* still dark */}
      <In at="38.96s" x={150} y={860} from="pop"><Pill c={C.text} s={30}>still dark? ask for help</Pill></In>
      {S.on('40.08s') ? (
        <Svg>
          <g opacity={S.lin('40.08s', 8)} transform="translate(640,900)">
            <rect x={-40} y={-56} width={80} height={112} rx={12} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={4} />
            <rect x={-28} y={-44} width={56} height={30} rx={4} fill="#070b10" stroke={C.gold} strokeWidth={2} />
            <circle cx={0} cy={20} r={16} fill="none" stroke={C.gold} strokeWidth={4} />
          </g>
        </Svg>
      ) : null}
      <Lb at="40.08s" x={700} y={884} s={26} c={C.gold} wt={700}>multimeter</Lb>
      {S.on('41.20s') ? (
        <Scope x={880} y={820} w={420} h={170} at="41.20s">
          <path d={sqWave(20, 400, 120, 50, 130)} stroke={C.gold} strokeWidth={4} fill="none" />
        </Scope>
      ) : null}
    </>
  );
};

// S6-3: inverted logic; voltage drawn as height
export const F23: React.FC = () => {
  const S = useS();
  const YT = 330, YB = 690; // 3V3 and 0 V
  const vY = (v: number) => lerp(YB, YT, v);
  // left: pin → anode; cathode → resistor → ground
  const lPin = S.ease('10.08s', 14);
  const lDiff = S.ease('11.24s', 12) * lPin;
  const lLit = S.ease('13.36s', 8);
  // right: supply → anode; cathode → pin
  let rPin = 1;
  if (S.on('26.96s')) rPin = 1 - S.ease('26.96s', 14);
  if (S.on('32.96s')) rPin = S.ease('32.96s', 14);
  const rLit = S.on('35.68s') ? 1 - S.ease('35.68s', 10) : S.on('28.00s') ? S.ease('28.00s', 8) : 0;
  const outline = S.ease('39.44s', 16);
  const Lx = 180, Rx = 1060;
  const scale = (x0: number, at: string) => (
    <g opacity={S.lin(at, 10)}>
      <line x1={x0} y1={YT} x2={x0} y2={YB} stroke={C.gold} strokeWidth={4} />
      {[0, 1].map(v => <line key={v} x1={x0 - 12} y1={vY(v)} x2={x0 + 12} y2={vY(v)} stroke={C.gold} strokeWidth={4} />)}
      <text x={x0 - 20} y={vY(1) + 9} textAnchor="end" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={26}>3V3</text>
      <text x={x0 - 20} y={vY(0) + 9} textAnchor="end" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={26}>0 V</text>
      <line x1={x0 + 20} y1={vY(1)} x2={x0 + 640} y2={vY(1)} stroke={rgba(C.gold, 0.18)} strokeWidth={2} strokeDasharray="6 8" />
      <line x1={x0 + 20} y1={vY(0)} x2={x0 + 640} y2={vY(0)} stroke={rgba(C.gold, 0.18)} strokeWidth={2} strokeDasharray="6 8" />
    </g>
  );
  // an LED drawn between two heights at x, anode at top
  const led = (x: number, ya: number, yk: number, litP: number, key: string, c: string = C.text, bar = 1) => (
    <g key={key}>
      {Math.abs(ya - yk) > 4 && bar > 0 ? <rect x={x - 46} y={Math.min(ya, yk)} width={14} height={Math.abs(ya - yk)} rx={4} fill={rgba(C.gold, 0.7 * bar)} /> : null}
      {litP > 0 ? <circle cx={x} cy={(ya + yk) / 2} r={70} fill={rgba(C.gold, 0.35 * litP)} /> : null}
      <path d={`M${x - 22},${(ya + yk) / 2 - 18} L${x + 22},${(ya + yk) / 2 - 18} L${x},${(ya + yk) / 2 + 16} Z`} fill={mix(rgba(C.gold, 0.1), C.gold, litP)} stroke={C.gold} strokeWidth={4} />
      <line x1={x - 24} y1={(ya + yk) / 2 + 18} x2={x + 24} y2={(ya + yk) / 2 + 18} stroke={C.gold} strokeWidth={4} />
      <line x1={x} y1={ya} x2={x} y2={(ya + yk) / 2 - 18} stroke={c} strokeWidth={4} />
      <line x1={x} y1={(ya + yk) / 2 + 18} x2={x} y2={yk} stroke={c} strokeWidth={4} />
    </g>
  );
  const node = (x: number, y: number, label: string, c = C.copper) => (
    <g>
      <rect x={x - 16} y={y - 16} width={32} height={32} rx={6} fill={c} />
      <text x={x} y={y - 26} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={800} fontSize={26}>{label}</text>
    </g>
  );
  const wireC = mix(C.copper, C.lilac, outline);
  return (
    <>
      <H color={C.red} at="0.20s">Inverted logic</H>
      <Svg>
        {scale(Lx + 60, '0.44s')}
        {scale(Rx + 60, '0.44s')}
        {/* left circuit */}
        {S.on('3.04s') ? <g opacity={S.lin('3.04s', 8)}>{node(Lx + 200, vY(lPin), 'pin')}<line x1={Lx + 216} y1={vY(lPin)} x2={Lx + 340} y2={vY(lPin)} stroke={C.copper} strokeWidth={4} /></g> : null}
        {S.on('4.56s') ? <g opacity={S.lin('4.56s', 8)}>{led(Lx + 340, vY(lPin) + (lPin < 0.05 ? -60 : 0), vY(0.12), lLit, 'l', C.text, lDiff)}</g> : null}
        {S.on('6.64s') ? (
          <g opacity={S.lin('6.64s', 8)}>
            <path d={`M${Lx + 340},${vY(0.12)} L${Lx + 500},${vY(0.12)} l8,-12 l16,24 l16,-24 l16,24 l8,-12 L${Lx + 600},${vY(0.12)} L${Lx + 600},${vY(0)}`} stroke={C.copper} strokeWidth={4} fill="none" />
            <path d={`M${Lx + 576},${vY(0)} L${Lx + 624},${vY(0)} M${Lx + 586},${vY(0) + 10} L${Lx + 614},${vY(0) + 10}`} stroke={C.copper} strokeWidth={4} />
          </g>
        ) : null}
        {/* right circuit */}
        {S.on('16.48s') ? <g opacity={S.lin('16.48s', 8)}>{node(Rx + 200, vY(1), 'supply', C.gold)}<line x1={Rx + 216} y1={vY(1)} x2={Rx + 340} y2={vY(1)} stroke={wireC} strokeWidth={outline > 0 ? 6 : 4} /></g> : null}
        {S.on('17.56s') ? (
          <g opacity={S.lin('17.56s', 8)}>
            {led(Rx + 340, vY(1), vY(rPin) + (rPin > 0.95 ? 70 : 0), rLit, 'r', wireC, rLit)}
            <line x1={Rx + 340} y1={vY(rPin) + (rPin > 0.95 ? 70 : 0)} x2={Rx + 480} y2={vY(rPin) + (rPin > 0.95 ? 70 : 0)} stroke={wireC} strokeWidth={outline > 0 ? 6 : 4} />
            {node(Rx + 496, vY(rPin) + (rPin > 0.95 ? 70 : 0), 'pin')}
          </g>
        ) : null}
        {S.on('23.20s') ? (
          <g opacity={S.lin('23.20s', 8)}>
            <rect x={Rx + 560} y={vY(0.85)} width={30} height={vY(0) - vY(0.85)} rx={4} fill={rgba(C.copper, 0.7)} />
            <rect x={Rx + 600} y={vY(0.45)} width={30} height={vY(0) - vY(0.45)} rx={4} fill={rgba(C.copper, 0.4)} />
          </g>
        ) : null}
      </Svg>
      <Illus x={Lx} y={250} at="0.44s" />
      <Lb at="2.24s" x={Lx + 60} y={740} s={30} c={C.dim} wt={700}>left: the pin drives the anode</Lb>
      <Lb at="8.08s" x={Lx + 60} y={784} s={30} c={C.copper} wt={800}>pin sources current</Lb>
      <Lb at="14.88s" x={Rx + 60} y={740} s={30} c={C.dim} wt={700}>right: the cathode comes back in</Lb>
      <Lb at="20.80s" x={Rx + 60} y={784} s={30} c={C.copper} wt={800}>pin sinks current</Lb>
      <Lb at="23.20s" x={Rx + 520} y={YB + 10} s={24} c={C.copper} wt={700}>sink &gt; source</Lb>
      <Lb at="25.44s" x={Rx + 400} y={784} s={30} c={C.dim} wt={700}>· common</Lb>
      <CodeCard at="30.08s" x={660} y={850} w={600} s={40} lines={[{t: 'P1OUT |= BIT2;', g: 'l'}]} />
      <Lb at="36.68s" x={0} w={1920} y={960} s={34} c={C.gold} center wt={800}>you turned it on by turning it off</Lb>
      <Lb at="39.44s" x={Rx + 520} y={300} s={30} c={C.lilac} wt={800}>read this first</Lb>
    </>
  );
};
