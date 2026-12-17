// Scenes for section 4: Making the pin an output (S4-1 … S4-4)
import React from 'react';
import {pageTurn} from '@remotion/effects/page-turn';
import {C, MONO, FONT, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, StopRow, cellL, rowW, Ok, No, Board, Piston, CodeCard, bitsOf, KnobCell} from '../motifs';

// S4-1: the pin's two-way arrow trimmed to one way; a level bar
export const F14: React.FC = () => {
  const S = useS();
  const BX = 600, BY = 600, BS = 1.5;
  const pin = {x: BX + 160 * BS, y: BY - 20 * BS};
  const inHead = S.lin('4.96s', 8) * (1 - S.ease('20.88s', 14));
  const outHead = S.lin('6.88s', 8);
  const lvl = S.ease('22.64s', 14) * (1 - S.ease('24.16s', 14));
  const led = Math.max(lvl, S.ease('34.56s', 12));
  const stack = S.ease('15.12s', 18);
  const TAGS = [['I/O pin', '9.52s', 420, 266], ['GPIO', '10.96s', 640, 246], ['DIO', '12.16s', 820, 266], ['GIO', '14.08s', 960, 286]] as const;
  const inset = S.ease('28.96s', 14), toCorner = S.ease('31.76s', 20);
  const AY = pin.y - 38;
  return (
    <>
      <H color={C.copper} at="0.20s">Driving a pin: two steps</H>
      <Svg>
        <Board x={BX} y={BY} s={BS} led={led} tr={lvl} id="f14" o={S.lin('0.80s', 10)} />
        {/* two-headed arrow over the pin */}
        {S.on('4.96s') ? (
          <g opacity={S.lin('4.96s', 8)}>
            <line x1={pin.x + 40} y1={AY} x2={pin.x + 200} y2={AY} stroke={C.copper} strokeWidth={6} />
            <polygon points={`${pin.x + 20},${AY} ${pin.x + 44},${AY - 14} ${pin.x + 44},${AY + 14}`} fill={mix(C.dim, C.copper, inHead)} transform={`translate(${pin.x + 32},${AY}) scale(${1 - S.ease('20.88s', 14) * 0.999}) translate(${-(pin.x + 32)},${-AY})`} />
            <polygon points={`${pin.x + 220},${AY} ${pin.x + 196},${AY - 14} ${pin.x + 196},${AY + 14}`} fill={mix(C.dim, C.copper, outHead)} />
          </g>
        ) : null}
        {/* the level bar */}
        {S.on('22.64s') ? (
          <g>
            <rect x={pin.x + 290} y={pin.y - 160} width={40} height={220} rx={8} fill="none" stroke={C.gold} strokeWidth={3} />
            <rect x={pin.x + 294} y={pin.y + 56 - 212 * lvl} width={32} height={212 * lvl} rx={6} fill={C.gold} />
          </g>
        ) : null}
      </Svg>
      <Lb at="4.96s" x={pin.x + 24} y={AY - 58} s={26} c={C.dim} wt={700} out="20.88s">read</Lb>
      <Lb at="6.88s" x={pin.x + 140} y={AY - 58} s={26} c={C.copper} wt={700}>drive</Lb>
      <Lb at="22.64s" x={pin.x + 280} y={pin.y - 210} s={28} c={C.gold} wt={700}>{lvl > 0.5 ? 'high' : 'low'}</Lb>
      {TAGS.map(([t, k, x, y], i) => (
        <In key={t} at={k} x={lerp(x, 400 + i * 7, stack)} y={lerp(y, 262 + i * 7, stack)} from="pop" style={{zIndex: 10 - i}}>
          <div style={{opacity: i === 0 ? 1 : 1 - 0.5 * stack}}><Pill c={C.copper} s={34} style={{background: i === 0 ? '#2a221d' : '#211c19', color: i === 0 || stack < 0.5 ? C.copper : 'transparent'}}>{t}</Pill></div>
        </In>
      ))}
      <Lb at="15.12s" x={620} y={272} s={30} c={C.dim} wt={600}>same thing</Lb>
      {/* two steps */}
      {[['1', 'make the pin an output', '20.88s'], ['2', 'drive it high for on, low for off', '22.64s']].map(([n, t, k], i) => {
        const lit = S.lin(k, 8);
        return (
          <In key={n} at="18.08s" d={i * 4} x={1300} y={420 + i * 120} w={540} h={96} from="right">
            <div style={{display: 'flex', alignItems: 'center', gap: 18, height: '100%', boxSizing: 'border-box', padding: '0 20px', borderRadius: 16, border: `2.5px solid ${lit > 0 ? C.copper : C.line}`, background: rgba(C.copper, 0.1 * lit)}}>
              <div style={{...txt(40, 800, lit > 0 ? C.bg : C.dim, true), background: lit > 0 ? C.copper : C.line, borderRadius: 10, padding: '0 14px'}}>{n}</div>
              <div style={{...txt(32, 700, C.text), whiteSpace: 'normal'}}>{t}</div>
            </div>
          </In>
        );
      })}
      {/* the inverted-logic inset, then a corner bookmark */}
      {inset > 0 ? (
        <div style={{position: 'absolute', left: lerp(1300, 1500, toCorner), top: lerp(700, 236, toCorner), width: 360, transform: `scale(${lerp(1, 0.6, toCorner)})`, transformOrigin: '0 0', opacity: inset * lerp(1, 0.7, toCorner)}}>
          <div style={{borderRadius: 16, border: `2.5px solid ${C.dim}`, background: rgba(C.dim, 0.08), padding: 14, height: 230, position: 'relative'}}>
            <svg width={330} height={170}>
              <text x={20} y={34} fill={C.dim} fontFamily={MONO} fontSize={26} fontWeight={700}>supply</text>
              <line x1={170} y1={24} x2={170} y2={50} stroke={C.dim} strokeWidth={4} />
              <path d="M150,50 L190,50 L170,84 Z" fill="none" stroke={C.dim} strokeWidth={4} />
              <line x1={148} y1={86} x2={192} y2={86} stroke={C.dim} strokeWidth={4} />
              <path d="M170,88 L170,100 l10,6 l-20,10 l20,10 l-10,6 L170,150" fill="none" stroke={C.dim} strokeWidth={4} />
              <text x={200} y={160} fill={C.dim} fontFamily={MONO} fontSize={26} fontWeight={700}>pin</text>
            </svg>
            <div style={{...txt(30, 800, C.text)}}>inverted logic</div>
          </div>
        </div>
      ) : null}
      <Lb at="31.76s" x={1500} y={390} s={26} c={C.dim} wt={700}>a trap: later</Lb>
      <Lb at="34.56s" x={1130} y={700} s={34} c={C.gold} wt={800}>here: high = on</Lb>
    </>
  );
};

// S4-2: the schematic; the pin's name lifted out of the box and split at its slash
const LEFT = ['VCC', 'IO1_0/MOSI', 'RESET', 'IO1_1/MISO', 'IO2_0/ADC0', 'GND'];
const RIGHT = ['ADC3/IO2_3', 'IO1_3', 'SCLK/IO1_2', 'ADC2/IO2_2', 'AREF', 'ADC1/IO2_1'];
/** The schematic (the source's figure, redrawn), local SVG in frame coordinates: box 560..1040 × 300..780; pin 10 at y 500. */
export const Schematic: React.FC<{box?: number; stubs?: number; nums?: number; names?: number; trace?: number; res?: number; gnd?: number; hot?: number; tenGrey?: number; nameOut?: number; hl11?: number; liftP?: number; o?: number; glow10?: number}> =
  ({box = 1, stubs = 1, nums = 1, names = 1, trace = 1, res = 1, gnd = 1, hot = 0, tenGrey = 0, nameOut = 0, hl11 = 0, liftP = 0, o = 1, glow10 = 0}) => {
    const PY = (k: number) => 340 + k * 80;
    const ty = lerp(PY(2), PY(1), liftP);
    const lx = 1100 + 30 * Math.sin(Math.PI * clamp01(liftP));
    const tc = mix(mix(C.copper, C.gold, hot), C.gold, glow10);
    return (
      <g opacity={o}>
        {box > 0 ? <rect x={560} y={300} width={480} height={480} rx={10} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={4} opacity={box} /> : null}
        {[0, 1, 2, 3, 4, 5].map(k => (
          <g key={k} opacity={stubs}>
            <line x1={500} y1={PY(k)} x2={560} y2={PY(k)} stroke={C.copper} strokeWidth={6} />
            <line x1={1040} y1={PY(k)} x2={1100} y2={PY(k)} stroke={C.copper} strokeWidth={6} />
            <text x={490} y={PY(k) - 10} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={nums}>{k + 1}</text>
            <text x={1110} y={PY(k) - 10} fill={k === 2 ? mix(C.dim, rgba(C.dim, 0.35), tenGrey) : C.dim} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={nums}>{12 - k}</text>
            <text x={574} y={PY(k) + 9} fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={600} opacity={names}>{LEFT[k]}</text>
            <text x={1026} y={PY(k) + 9} textAnchor="end" fill={k === 1 && hl11 > 0 ? mix(C.text, C.lilac, hl11) : C.text} fontFamily={MONO} fontSize={26} fontWeight={600} opacity={names * (k === 2 ? 1 - nameOut : 1)}>{RIGHT[k]}</text>
          </g>
        ))}
        {/* pin → LED (anode up) → 1 kΩ → ground */}
        <Draw d={`M${lx},${ty} L1200,${ty} L1200,${PY(2) + 30}`} p={trace} c={tc} w={glow10 > 0 ? 5 + 4 * glow10 : 5} len={400} />
        {trace >= 1 ? (
          <g>
            <path d={`M1178,${PY(2) + 30} L1222,${PY(2) + 30} L1200,${PY(2) + 66} Z`} fill={rgba(C.gold, 0.1 + 0.6 * hot)} stroke={C.gold} strokeWidth={4} />
            <line x1={1176} y1={PY(2) + 68} x2={1224} y2={PY(2) + 68} stroke={C.gold} strokeWidth={4} />
            {hot > 0 ? <g opacity={hot}><path d={`M1232,${PY(2) + 36} l22,-16 M1232,${PY(2) + 52} l22,-16`} stroke={C.gold} strokeWidth={3} /><path d={`M1254,${PY(2) + 20} l-9,1 l4,7 Z M1254,${PY(2) + 36} l-9,1 l4,7 Z`} fill={C.gold} /></g> : null}
          </g>
        ) : null}
        <Draw d={`M1200,${PY(2) + 68} L1200,${PY(2) + 92} l14,7 l-28,14 l28,14 l-28,14 l28,14 l-14,7 L1200,${PY(2) + 190}`} p={res} c={C.copper} w={4} len={400} />
        {res > 0 ? <text x={1226} y={PY(2) + 150} fill={C.copper} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={res}>1 kΩ</text> : null}
        {gnd > 0 ? <path d={`M1176,${PY(2) + 190} L1224,${PY(2) + 190} M1186,${PY(2) + 200} L1214,${PY(2) + 200} M1194,${PY(2) + 210} L1206,${PY(2) + 210}`} stroke={C.copper} strokeWidth={4} opacity={gnd} /> : null}
      </g>
    );
  };
export const F15: React.FC = () => {
  const S = useS();
  const push = S.ease('s2', 26);
  // push in on pin 10: frame point (1100, 500) maps to (820, 520), scale 1.15
  const sc = lerp(1, 1.15, push), tx = lerp(0, 820 - 1100 * 1.15, push), ty = lerp(0, 520 - 500 * 1.15, push);
  const lift = S.ease('24.16s', 22);
  const split = S.ease('30.48s', 16);
  const sclk = S.ease('34.24s', 22);
  const chips = S.ease('39.20s', 14);
  const drop = S.ease('51.52s', 20);
  const pin2 = {x: lerp(1520, 1180, drop), y: lerp(560, 800, drop)};
  const RX = 1100, RY = 860, CS = 64, G = 8, NG = 18;
  const bit2X = cellL(RX, 8, CS, G, NG, 2) + CS / 2;
  return (
    <>
      <H color={C.copper} at="0.20s">Reading the schematic</H>
      <Svg>
        <g transform={`translate(${tx},${ty}) scale(${sc})`} opacity={lerp(1, 0.75, S.ease('s3', 14))}>
          <Schematic box={S.ease('4.24s', 12)} stubs={S.ease('4.88s', 12)} nums={S.lin('7.04s', 10)} names={S.lin('10.48s', 10)}
            trace={S.ease('13.52s', 16)} res={S.ease('15.84s', 12)} gnd={S.lin('17.36s', 8)} hot={S.ease('19.36s', 12)} tenGrey={S.lin('22.40s', 10)} nameOut={S.lin('24.16s', 6)} />
        </g>
      </Svg>
      <Illus x={560} y={830} at="1.60s" t="redrawn" />
      <Lb at="22.40s" x={150} y={250} s={28} c={C.dim} wt={700} out="s3">10: where it sits on the package</Lb>
      {/* the lifted name */}
      {S.on('24.16s') ? (
        <>
          <div style={{position: 'absolute', left: lerp(700, 1190, lift), top: lerp(512, 300, lift), ...txt(lerp(30, 56, lift), 800, mix(C.text, C.lilac, lift), true), display: 'flex'}}>
            <span style={{opacity: 1 - sclk, transform: `translate(${-split * 30 - sclk * 40}px, ${sclk * 140}px)`, display: 'inline-block'}}>SCLK</span>
            <span style={{opacity: 1 - split}}>/</span>
            <span style={{transform: `translateX(${split * 60}px)`, display: 'inline-block', color: S.on('43.68s') ? C.lilac : mix(C.lilac, C.dim, split * 0.4), opacity: S.on('43.68s') ? 1 : 1 - chips * 0.5}}>IO1_2</span>
          </div>
          <Lb at="24.16s" d={12} x={1190} y={250} s={28} c={C.dim} wt={700}>what the software calls it</Lb>
        </>
      ) : null}
      <In at="34.24s" x={1150} y={470} w={330} from="fade">
        <div style={{borderRadius: 14, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.1), padding: '10px 16px', opacity: 0.85}}>
          <div style={{...txt(32, 800, C.teal, true)}}>SCLK</div>
          <div style={{...txt(24, 600, C.text), whiteSpace: 'normal'}}>SPI: another peripheral on this pin</div>
        </div>
      </In>
      <In at="39.20s" x={1520} y={420} from="pop"><Pill c={C.lilac} s={34}>port 1</Pill></In>
      {S.on('40.24s') ? (
        <div style={{position: 'absolute', left: pin2.x, top: pin2.y, opacity: S.lin('40.24s', 8) * (1 - S.lin('51.52s', 20, 14))}}><Pill c={C.lilac} s={34} solid={drop > 0}>pin 2</Pill></div>
      ) : null}
      <Lb at="42.60s" x={1190} y={392} s={24} c={C.dim} wt={700} out="s4">default: see the manual</Lb>
      <Lb at="46.88s" x={1520} y={640} s={28} c={C.dim} wt={600} mono out="51.52s">IO1_0 <span style={{color: C.copper}}>{S.on('48.88s') ? '→ 0' : ''}</span></Lb>
      <Lb at="47.52s" x={1520} y={690} s={28} c={C.dim} wt={600} mono out="51.52s">IO1_1 <span style={{color: C.copper}}>{S.on('48.88s') ? '→ 1' : ''}</span></Lb>
      <Lb at="48.88s" x={1700} y={566} s={28} c={C.copper} wt={700} mono out="51.52s">→ 2</Lb>
      <Lb at="48.88s" x={1520} y={740} s={26} c={C.dim} wt={700} out="51.52s">counting starts at 0</Lb>
      {/* onto the stop row */}
      {S.on('45.20s') ? <StopRow x={RX} y={RY} n={8} cs={CS} gap={G} ng={NG} d={(i) => (i === 2 ? S.ease('51.52s', 10, 16) : 0)} o={S.lin('45.20s', 10)} hex={S.on('54.88s') ? '0x04' : undefined} hexS={32} lab={(i) => (i === 2 ? 1 : 0)} labS={24} /> : null}
      <Lb at="54.88s" x={150} y={880} s={40} c={C.lilac} wt={800} mono>pin 2 ⇒ bit 2 ⇒ 0x04</Lb>
      {void bit2X}
    </>
  );
};

// S4-3: the manual's pages turned to the word "direction" (pageTurn)
const Page: React.FC<{head: string; lines: number; word?: number; seed: number}> = ({head, lines, word = 0, seed}) => (
  <div style={{position: 'absolute', inset: 0, background: '#d9dde6', padding: '34px 40px', boxSizing: 'border-box'}}>
    <div style={{...txt(34, 800, '#2a2f3a'), marginBottom: 22}}>{head}</div>
    {Array.from({length: lines}, (_, k) => (
      k === 4 && word > 0 ? (
        <div key={k} style={{display: 'flex', alignItems: 'center', gap: 10, height: 34}}>
          <div style={{width: 120, height: 12, borderRadius: 6, background: '#9aa1b0'}} />
          <span style={{...txt(32, 800, mix('#2a2f3a', '#7a5cff', word)), background: rgba(C.lilac, 0.35 * word), borderRadius: 6, padding: '0 6px'}}>direction</span>
          <div style={{width: 160, height: 12, borderRadius: 6, background: '#9aa1b0'}} />
        </div>
      ) : <div key={k} style={{height: 34, display: 'flex', alignItems: 'center'}}><div style={{width: `${60 + ((k * 37 + seed * 13) % 35)}%`, height: 12, borderRadius: 6, background: '#9aa1b0'}} /></div>
    ))}
  </div>
);
export const F16: React.FC = () => {
  const S = useS();
  const T = [S.at('5.52s'), S.at('7.28s'), S.at('8.30s')];
  const TD = [36, 30, 26];
  const turnP = (k: number) => clamp01((S.f - T[k]) / TD[k]);
  const turning = T.findIndex((t, k) => S.f >= t && S.f < t + TD[k]);
  const done = T.filter((t, k) => S.f >= t + TD[k]).length;
  const word = S.lin('9.20s', 8);
  const small = S.ease('10.48s', 22);
  const PW = 600, PH = 660;
  const MX = lerp(350, 100, small), MY = lerp(250, 226, small), MS = lerp(1, 0.17, small);
  const pages = [
    <Page key="a" head="Overview" lines={12} seed={1} />,
    <Page key="b" head="I/O configuration" lines={13} seed={2} />,
    <Page key="c" head="I/O ports" lines={13} seed={3} />,
    <Page key="d" head="I/O ports" lines={13} seed={4} word={word} />,
  ];
  const contents = ['1  Overview', '2  Memory map', '3  I/O configuration', '4  I/O ports', '5  Timers', '6  Interrupts'];
  const fold = (p: number) => {
    const v = lerp(1.25, -0.45, p);
    return [v, v] as [number, number];
  };
  const fxOn = turning >= 0;
  const RXr = 1720, CS = 34, G = 4, NG = 10;
  const rowL = (n: number) => RXr - rowW(n, CS, G, NG);
  const bit2 = (n: number, cs = CS, g = G, ng = NG) => cellL(RXr - rowW(n, cs, g, ng), n, cs, g, ng, 2) + cs / 2;
  const SL = [452, 616, 780];
  return (
    <>
      <H color={C.copper} at="0.20s">Finding the direction register</H>
      {/* the manual, open: contents on the left, the turning page on the right */}
      <div style={{position: 'absolute', left: MX, top: MY, width: 2 * PW + 20, height: PH, transform: `scale(${MS})`, transformOrigin: '0 0', opacity: S.lin('4.24s', 10)}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, background: '#c7ccd6', borderRadius: '12px 0 0 12px', padding: '34px 40px', boxSizing: 'border-box'}}>
          <div style={{...txt(34, 800, '#2a2f3a'), marginBottom: 22}}>Contents</div>
          {contents.map((c, k) => <div key={k} style={{...txt(30, 600, k === 2 || k === 3 ? '#3a2f8a' : '#2a2f3a', true), marginBottom: 14}}>{c}</div>)}
        </div>
        <div style={{position: 'absolute', left: PW, top: 0, width: 20, height: PH, background: '#8a91a0'}} />
        <div style={{position: 'absolute', left: PW + 20, top: 0, width: PW, height: PH, overflow: 'hidden'}}>
          {/* the page underneath */}
          <div style={{position: 'absolute', inset: 0}}>{pages[Math.min(3, done + 1)]}</div>
          {/* the page on top, turning */}
          {done < 3 ? (
            <Fx x={0} y={0} w={PW} h={PH} effects={fxOn ? [pageTurn({foldPosition: fold(turnP(turning)), foldDirection: 315, foldRadius: 70, paperColor: '#c9ced6', backPageOpacity: 0.2})] : []}>
              {pages[done]}
            </Fx>
          ) : null}
        </div>
      </div>
      {small < 1 ? <Illus x={MX} y={MY + PH * MS + 14} at="4.24s" /> : null}
      <Lb at="9.20s" x={MX + PW + 20} y={MY + PH + 20} s={32} c={C.lilac} wt={800} out="10.48s">search for "direction"</Lb>
      {/* the raw address */}
      <CodeCard at="11.68s" x={460} y={236} w={760} s={30} dim="16.24s" lines={[{t: '*((int*)0x0070C1) |= (1 << 2);', g: 'l'}]} />
      {S.on('13.60s') ? <div style={{position: 'absolute', left: 460 + 46, top: 296, width: 130, height: 4, background: C.red, opacity: S.lin('13.60s', 8) * (1 - 0.6 * S.lin('16.24s', 10))}} /> : null}
      <In at="16.24s" x={1240} y={240} from="pop"><span style={{display: 'flex', alignItems: 'center', gap: 10}}><No s={44} /><span style={{...txt(30, 700, C.red)}}>please don't</span></span></In>
      {/* the header strip */}
      <In at="17.92s" x={100} y={356} w={1720} h={60} from="fade">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.1), display: 'flex', alignItems: 'center', gap: 28, padding: '0 20px'}}>
          <span style={{...txt(26, 800, C.teal)}}>vendor header</span>
          {['P1DIR', 'P1OUT', 'DDRB', 'PORTB', 'GPIOA->CRL', 'GPIOA->ODR'].map((n, k) => <span key={n} style={{...txt(26, 700, C.lilac, true), opacity: S.lin('20.72s', 8, k * 3)}}>{n}</span>)}
        </div>
      </In>
      {/* three slots */}
      <Lb at="24.84s" x={100} y={SL[0] - 4} s={24} c={C.dim} wt={700}>MSP430 · 16-bit</Lb>
      <CodeCard at="24.84s" x={100} y={SL[0] + 28} w={860} s={26} lines={[{t: 'P1DIR |= BIT2; // set IO1_2 to be an output', g: 'l'}]} />
      {S.on('24.84s') ? <StopRow x={rowL(16)} y={SL[0] + 40} n={16} cs={CS} gap={G} ng={NG} d={(i) => (i === 2 ? S.ease('27.12s', 10) : 0)} o={S.lin('24.84s', 10)} /> : null}
      <Lb at="30.08s" x={100} y={SL[1] - 4} s={24} c={C.dim} wt={700}>ATtiny · 8-bit</Lb>
      <CodeCard at="30.08s" x={100} y={SL[1] + 28} w={860} s={26} lines={[{t: 'DDRB |= 0x4; // set IOB_2 to be an output', g: 'l'}]} />
      {S.on('30.08s') ? <StopRow x={rowL(8)} y={SL[1] + 40} n={8} cs={CS} gap={G} ng={NG} d={(i) => (i === 2 ? S.ease('32.56s', 10) : 0)} o={S.lin('30.08s', 10)} /> : null}
      <Svg>
        {S.on('34.84s') ? <line x1={bit2(16)} y1={SL[0] + 40 + CS + 2} x2={bit2(8)} y2={SL[1] + 38} stroke={C.lilac} strokeWidth={5} opacity={S.lin('34.84s', 8)} /> : null}
        {S.on('43.60s') ? (() => {
          const l = cellL(RXr - rowW(32, 18, 3, 8), 32, 18, 3, 8, 11), r = cellL(RXr - rowW(32, 18, 3, 8), 32, 18, 3, 8, 8) + 18;
          return <path d={`M${l},${SL[2] + 34} L${l},${SL[2] + 22} L${r},${SL[2] + 22} L${r},${SL[2] + 34}`} stroke={C.gold} strokeWidth={4} fill="none" opacity={S.lin('43.60s', 8)} />;
        })() : null}
      </Svg>
      <Lb at="34.84s" x={1040} y={SL[1] + 50} s={26} c={C.lilac} wt={700}>same bit</Lb>
      <Lb at="37.04s" x={100} y={SL[2] - 4} s={24} c={C.dim} wt={700}>STM32 · 32-bit</Lb>
      <In at="37.04s" x={100} y={SL[2] + 28} w={860} from="up">
        <div style={{borderRadius: 14, border: `2px dashed ${rgba(C.slate, 0.7)}`, padding: '10px 22px', ...txt(28, 600, C.text), whiteSpace: 'normal'}}>
          note: {S.on('45.68s') ? <span style={{color: C.gold}}>a 4-bit field per pin, not one bit</span> : 'four configuration bits per pin'}
        </div>
      </In>
      {S.on('39.48s') ? <StopRow x={RXr - rowW(32, 18, 3, 8)} y={SL[2] + 40} n={32} cs={18} gap={3} ng={8} d={() => 0} o={S.lin('39.48s', 10)} lit={(i) => (i >= 8 && i <= 11 ? S.lin('43.60s', 8) : 0)} /> : null}
      <Lb at="43.60s" x={cellL(RXr - rowW(32, 18, 3, 8), 32, 18, 3, 8, 11) - 60} y={SL[2] - 22} s={24} c={C.gold} wt={700}>pin 2's field: bits 8–11</Lb>
      {/* the pin points out */}
      <Svg>
        {S.on('47.04s') ? (
          <g opacity={S.lin('47.04s', 10)}>
            <Board x={760} y={950} s={0.3} id="f16" noLed pcb={false} />
            <line x1={812} y1={944} x2={812 + 80 * S.ease('52.40s', 10)} y2={944} stroke={C.copper} strokeWidth={5} />
            {S.on('52.40s') ? <polygon points="902,944 884,934 884,954" fill={C.copper} opacity={S.lin('52.40s', 6, 6)} /> : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="52.40s" x={930} y={924} s={30} c={C.text} wt={700}>a register says which way the pin points</Lb>
    </>
  );
};

// S4-4: read, modify, write; the combination action writes back its stale copy
export const F17: React.FC = () => {
  const S = useS();
  const TL = {x0: 760, x1: 1760, y: 300};
  const TX = [860, 1260, 1660];
  const RX = 140, RY = 560, CS = 84, G = 10, NG = 22;
  const MX = 1080, MY = 600, MCS = 62, MG = 8, MNG = 16;
  const copyP = S.ease('4.96s', 14);
  const memB2 = S.ease('9.76s', 10);
  const isr = S.ease('13.92s', 10);
  const press = S.lin('16.80s', 4) * (1 - S.lin('16.80s', 8, 10));
  const snap = S.ease('17.20s', 8);
  const wipe = S.ease('19.68s', 8);
  const reg = (i: number) => (i === 2 ? snap : i === 5 ? isr * (1 - Math.max(snap * 0, wipe)) : 0);
  const bolt1 = S.ease('11.52s', 12);
  const brk = S.ease('23.12s', 16);
  const bolt2 = S.ease('25.16s', 18);
  const boltPath = (x: number, y: number) => `M${x + 10},${y - 90} L${x - 14},${y - 40} L${x + 6},${y - 40} L${x - 12},${y}`;
  return (
    <>
      <H color={C.rose} at="0.20s">Read, modify, write</H>
      <CodeCard at="0.40s" x={100} y={250} w={520} s={40} lines={[{t: 'P1DIR |= BIT2;', g: 'l'}]} />
      <Lb at="4.12s" x={100} y={350} s={28} c={C.dim} wt={600}>looks like one: it's three</Lb>
      {/* the timeline */}
      <Svg>
        <g opacity={S.lin('4.12s', 10)}>
          <line x1={TL.x0} y1={TL.y} x2={TL.x1} y2={TL.y} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
          {TX.map((x, k) => <line key={k} x1={x} y1={TL.y - 18} x2={x} y2={TL.y + 18} stroke={C.gold} strokeWidth={6} opacity={S.lin('4.12s', 6, k * 4)} />)}
        </g>
        {/* the bolt, between modify and write */}
        {S.on('11.52s') && !S.on('23.12s') ? <path d={boltPath(1460, TL.y - 22 + (1 - bolt1) * -60)} stroke={C.rose} strokeWidth={7} fill="none" strokeLinejoin="round" opacity={bolt1} /> : null}
        {/* atomic bracket, and the bolt glancing off */}
        {brk > 0 ? <path d={`M${TX[0] - 30},${TL.y - 20} L${TX[0] - 30},${TL.y - 60 * brk} L${TX[2] + 30},${TL.y - 60 * brk} L${TX[2] + 30},${TL.y - 20}`} stroke={C.green} strokeWidth={5} fill="none" opacity={brk} /> : null}
        {S.on('25.16s') ? (() => {
          const x = lerp(1460, 1840, clamp01(bolt2 * 1.3 - 0.3)), y = lerp(TL.y - 120, TL.y - 80, Math.min(1, bolt2 * 2)) + (bolt2 > 0.5 ? (bolt2 - 0.5) * 60 : 0);
          return <path d={boltPath(x, y)} stroke={C.rose} strokeWidth={7} fill="none" strokeLinejoin="round" />;
        })() : null}
      </Svg>
      {['read', 'modify', 'write'].map((t, k) => <Lb key={t} at="4.12s" d={k * 4} x={TX[k] - 80} y={TL.y + 28} w={160} s={30} c={C.gold} center wt={700}>{t}</Lb>)}
      <Lb at="23.12s" x={TX[0]} y={TL.y - 120} w={TX[2] - TX[0]} s={32} c={C.green} center wt={800}>atomic</Lb>
      {/* the real register */}
      <Lb at="0.40s" x={RX} y={RY - 50} s={26} c={C.dim} wt={700}>REGISTER</Lb>
      <StopRow x={RX} y={RY} n={8} cs={CS} gap={G} ng={NG} d={reg} col={(i) => (i === 5 ? C.rose : C.lilac)} o={S.lin('0.40s', 10)} lab={() => 1} labS={24} />
      <In at="14.48s" x={cellL(RX, 8, CS, G, NG, 5) + 2} y={RY - 50} from="pop" out="19.68s"><Pill c={C.rose} s={26}>ISR</Pill></In>
      {S.on('19.68s') ? <div style={{position: 'absolute', left: cellL(RX, 8, CS, G, NG, 5) + 26, top: RY - 56, opacity: wipe}}><No s={48} /></div> : null}
      <Lb at="19.68s" x={RX} y={RY + 150} s={30} c={C.red} wt={700}>bit 5: wiped out</Lb>
      {/* the combination action's memory */}
      <In at="4.96s" x={MX - 30} y={MY - 80} w={rowW(8, MCS, MG, MNG) + 60} h={240} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid #a47c5b`, background: rgba('#a47c5b', 0.12)}}>
          <div style={{...txt(26, 700, C.dim), padding: '12px 20px'}}>stored copy</div>
        </div>
      </In>
      {S.on('4.96s') ? <StopRow x={lerp(RX + 200, MX, copyP)} y={MY} n={8} cs={MCS} gap={MG} ng={MNG} d={(i) => (i === 2 ? memB2 : 0)} o={copyP} /> : null}
      <Lb at="7.92s" x={MX} y={MY + 86} s={26} c={C.text} wt={600}>modified copy: OR in bit 2</Lb>
      <Svg>
        {S.on('4.96s') ? (
          <g opacity={S.lin('4.96s', 10)}>
            <Piston x={MX + rowW(8, MCS, MG, MNG) / 2} y={MY + 260} r={50} pressed={press} label="write" ls={24} />
            {snap > 0 && snap < 1 ? <path d={`M${MX - 40},${MY + 40} L${RX + rowW(8, CS, G, NG) + 20},${RY + 40}`} stroke={C.gold} strokeWidth={6} strokeDasharray="10 8" opacity={1 - snap} /> : null}
          </g>
        ) : null}
      </Svg>
      <Illus x={MX - 30} y={MY + 330} at="4.96s" t="illustration: a combination action" />
    </>
  );
};
