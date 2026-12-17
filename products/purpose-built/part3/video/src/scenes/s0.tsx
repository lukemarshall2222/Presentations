// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, rgba, useS, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Cap, Draw, Tx, McuBoard, PINS, Scope, pulsePath, Led, Coupling, COUPLING_OPEN, Stub, Laptop, Drop, CodeCard, Tok, lerp, clamp01, mix, Pipe} from '../motifs';

// S0-1: the LED's light written as a trace, each pulse on its word, read back as S O S
export const F01: React.FC = () => {
  const S = useS();
  const BX = 1240, BY = 380;
  const p10: [number, number] = [BX + PINS['P1.0'][0], BY + PINS['P1.0'][1]]; // (1040, 330)
  const SX = 160, SY = 590, SW = 1600, SH = 340, LO = 250, HI = 110;
  // pulses: [word time, x0, x1, frames lit]
  const PU: [string, number, number, number][] = [
    ['6.64s', 50, 96, 7],
    ['9.04s', 230, 262, 5], ['9.28s', 300, 332, 5], ['9.68s', 370, 402, 5],
    ['10.32s', 500, 600, 9], ['10.64s', 640, 740, 9], ['11.00s', 780, 880, 9],
    ['11.64s', 1010, 1042, 5], ['11.88s', 1080, 1112, 5], ['12.16s', 1150, 1182, 5],
  ];
  let head = 0, lit = 0;
  PU.forEach(([k, , x1, n]) => {
    if (S.on(k)) { head = lerp(head, x1 + 24, S.lin(k, 4)); }
    const a = S.at(k);
    if (S.f >= a && S.f < a + n) lit = 1;
  });
  const path = pulsePath(PU.map(([, a, b]) => [a, b] as [number, number]), 0, SW, LO, HI);
  const ribbon = S.ease('20.28s', 18);
  const groups: [string, number, number, string][] = [['12.96s', 230, 402, 'S'], ['13.36s', 500, 880, 'O'], ['13.84s', 1010, 1182, 'S']];
  const life = S.ease('24.96s', 14);
  const shapeIdx = S.on('24.96s') && !S.on('25.44s') ? Math.floor((S.f - S.at('24.96s')) / 4) % 3 : 0;
  const shapes = [[-60, -40, 120, 80, 14], [-46, -46, 92, 92, 46], [-80, -30, 160, 60, 8]];
  const sh = shapes[shapeIdx];
  const ifc = S.ease('21.36s', 12);
  return (
    <>
      <H color={C.gold} at={0}>One LED, in Morse code</H>
      <Svg>
        <g opacity={S.ease('1.28s', 16)}><McuBoard x={BX} y={BY} /></g>
        {/* trace: P1.0 → resistor → LED → ground (illustration) */}
        <Draw d={`M${p10[0]},${p10[1]} L900,330 L880,330 L870,312 L850,348 L830,312 L810,348 L790,312 L780,330 L760,330`} p={S.ease('3.60s', 16)} c={C.copper} w={5} len={400} />
        <Draw d="M760,330 L640,330 L640,300" p={S.ease('4.64s', 12)} c={C.copper} w={5} len={200} />
        {S.on('4.64s') ? <g opacity={S.ease('4.64s', 12)}>
          <Led x={632} y={266} lit={lit} s={1.1} c={C.gold} />
          <Draw d="M624,300 L624,320 L560,320 L560,400" p={S.ease('4.64s', 14, 4)} c={C.copper} w={5} len={300} />
          <path d="M530,400 L590,400 M540,412 L580,412 M550,424 L570,424" stroke={C.slate} strokeWidth={4} />
        </g> : null}
        {/* scope panel and its probe on P1.0 */}
        <g opacity={S.ease('4.64s', 16, 4)}>
          <path d="M1000,330 L1000,560" stroke={C.gold} strokeWidth={3} strokeDasharray="8 7" />
          <circle cx={1000} cy={330} r={7} fill={C.gold} />
          <Scope x={SX} y={SY} w={SW} h={SH} label="P1.0">
            <clipPath id="f01head"><rect x={0} y={0} width={head} height={SH} /></clipPath>
            <g opacity={1 - ribbon}>
              <path d={path} fill="none" stroke={C.gold} strokeWidth={5} clipPath="url(#f01head)" strokeLinejoin="round" />
              {groups.map(([k, a, b, l]) => {
                const p = S.ease(k, 10);
                if (p <= 0) return null;
                return (
                  <g key={k + l}>
                    <Draw d={`M${a},${LO + 18} L${a},${LO + 32} L${b},${LO + 32} L${b},${LO + 18}`} p={p} c={C.gold} w={3.5} len={500} />
                    <Tx x={(a + b) / 2} y={LO + 76} s={44} c={C.gold} w={800} mono o={p}>{l}</Tx>
                  </g>
                );
              })}
            </g>
            {ribbon > 0 ? <g opacity={ribbon}>
              <rect x={50} y={130} width={lerp(130, 1130, ribbon)} height={90} rx={45} fill={rgba(C.gold, 0.22)} stroke={C.gold} strokeWidth={4} />
              <Tx x={110} y={188} s={36} c={C.gold} mono a="start" o={clamp01(ribbon * 2 - 1)}>"text message …"</Tx>
            </g> : null}
          </Scope>
        </g>
        {/* some interface: where the pin meets the outside */}
        {ifc > 0 ? <g opacity={ifc * (S.on('24.96s') && !S.on('25.44s') ? 0.75 : 1)}>
          <rect x={1000 + sh[0]} y={330 + sh[1]} width={sh[2]} height={sh[3]} rx={sh[4]} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="12 9" />
        </g> : null}
        {life > 0 ? <g>
          <Draw d="M160,990 L1320,990" p={life} c={C.dim} w={3} len={1200} />
          <path d={`M1320,990 l-16,-9 l0,18 z`} fill={C.dim} opacity={clamp01(life * 3 - 2)} />
        </g> : null}
      </Svg>
      <Illus x={470} y={420} t="illustration" at="4.64s" />
      <Cap at="14.80s" x={1440} y={845} s={34} c={C.dim} it>no joke</Cap>
      <Cap at="21.36s" x={880} y={232} s={32} c={C.teal}>some interface</Cap>
      <Cap at="24.96s" x={1350} y={968} s={30} c={C.dim}>the life of a product</Cap>
    </>
  );
};

// S0-2: one line of code; a union nut unscrewed and the next pipe threaded on, three times
export const F02: React.FC = () => {
  const S = useS();
  const CX = 960, CY = 430, OY = CY + COUPLING_OPEN; // pipe stubs hang from OY
  // nut spins: tight on 6.48, loose on 11.20, tight on 13.36, loose 16.16 (swap), tight
  const spin = S.ease('6.48s', 18) - S.ease('11.20s', 14) + S.ease('13.36s', 14) - S.ease('16.16s', 8) + S.ease('16.16s', 14, 8);
  const serIn = S.ease('6.48s', 18), serOut = S.ease('11.20s', 16);
  const ledIn = S.ease('13.36s', 16), ledOut = S.ease('16.16s', 10);
  const ramIn = S.ease('16.16s', 16, 8);
  const ghosts = S.ease('21.96s', 20);
  const rise = (p: number) => lerp(80, 0, p);
  // the drop: falls through the coupling and down whichever pipe is on
  const drop = (k: string, dur: number) => S.lin(k, dur);
  const d1 = drop('9.84s', 22), d2 = drop('14.00s', 16), d3 = drop('19.44s', 16);
  const dropY = (p: number) => lerp(330, OY + 130, Math.min(1, p * 1.4));
  const clock = S.on('19.44s') ? S.at('19.44s') * 9 : S.f * 9;
  const led = S.on('14.00s') ? clamp01(1 - Math.abs(S.f - S.at('14.00s') - 14) / 6) : 0;
  const title = S.ease('28.48s', 16);
  const glow = S.ease('25.68s', 12);
  return (
    <>
      <H color={C.teal} at={0}>One line, three pipes</H>
      <CodeCard x={470} y={228} w={980} s={40} gutter={C.blue} at="0.56s" lines={[
        {t: <><Tok at="1.20s">Log</Tok>(<Tok at="2.28s">eDisplay</Tok>, <Tok at="3.68s">eWarning</Tok>, <Tok at="4.64s">"frame late"</Tok>);</>},
      ]} label={glow > 0 ? <div style={{position: 'absolute', inset: 0, borderRadius: 16, boxShadow: `inset 0 0 0 3px ${rgba(C.blue, glow)}, 0 0 40px ${rgba(C.blue, 0.5 * glow)}`}} /> : null} />
      <Illus x={1470} y={256} t="for example" at="0.56s" />
      <Svg>
        <g opacity={S.ease('0.56s', 18, 6)}>
          <Coupling x={CX} y={CY} spin={spin} w={title > 0 ? lerp(170, 300, title) : 170} title={title > 0.3 ? 'One Interface, Any Pipe' : undefined} ns={34} glow={0} />
        </g>
        {/* the board, whose clock freezes when the processor is stopped */}
        <g opacity={S.ease('6.48s', 16)}><McuBoard x={330} y={800} s={0.78} clock={clock} frozen={S.ease('19.44s', 8)} pins={false} /></g>
        {/* serial port pipe → laptop */}
        <g opacity={1 - ghosts}>
          <Stub x={CX} y={OY - rise(serIn)} len={110} slide={serOut} o={serIn}>
            <Draw d="M0,0 L0,60 L420,60" p={S.ease('8.72s', 14)} c={C.copper} w={7} len={600} />
            <Laptop x={540} y={50} s={0.95} o={S.ease('8.72s', 12, 6)} text={S.on('9.84s', 22) ? 'frame late' : undefined} />
          </Stub>
          <Stub x={CX} y={OY - rise(ledIn)} len={70} slide={ledOut} o={ledIn}>
            <Led x={0} y={-6} lit={led} s={1.3} c={C.gold} />
          </Stub>
          <Stub x={CX} y={OY - rise(ramIn)} len={70} o={ramIn}>
            <rect x={-130} y={0} width={260} height={74} rx={10} fill={rgba(C.lilac, 0.14)} stroke={C.lilac} strokeWidth={4} />
            {[0, 1, 2, 3, 4].map(i => <rect key={i} x={-116 + i * 48} y={12} width={40} height={30} rx={4} fill={i < (S.on('19.44s', 14) ? 1 : 0) ? rgba(C.blue, 0.6) : 'none'} stroke={rgba(C.lilac, 0.6)} strokeWidth={2} />)}
            <Tx x={0} y={68} s={22} c={C.lilac} mono>RAM buffer</Tx>
            {S.on('18.00s') ? <g opacity={S.ease('18.00s', 10)}>
              <path d={`M130,30 L${lerp(400, 190, S.ease('18.00s', 12))},30`} stroke={C.gold} strokeWidth={4} />
              <rect x={lerp(400, 190, S.ease('18.00s', 12))} y={14} width={110} height={32} rx={8} fill={rgba(C.gold, 0.15)} stroke={C.gold} strokeWidth={3} />
              <Tx x={lerp(455, 245, S.ease('18.00s', 12))} y={38} s={22} c={C.gold} mono>JTAG</Tx>
            </g> : null}
          </Stub>
        </g>
        {/* the drop */}
        {[[d1, '9.84s'], [d2, '14.00s'], [d3, '19.44s']].map(([p, k]) => {
          const pp = p as number;
          if (pp <= 0 || pp >= 1) return null;
          return <Drop key={k as string} x={CX} y={dropY(pp)} s={0.9} o={clamp01((1 - pp) * 4)} />;
        })}
        {/* s4: three pipes ghosted side by side */}
        {ghosts > 0 ? <g opacity={ghosts}>
          {[[CX - 290, 'serial port'], [CX, 'LED'], [CX + 290, 'RAM over JTAG']].map(([x, l], i) => (
            <g key={i} opacity={0.6}>
              <Pipe d={`M${x},${OY + 20} L${x},${OY + 150}`} w={30} />
              <text x={x as number} y={OY + 196} textAnchor="middle" fill={mix(C.slate, C.text, 0.5)} fontFamily={FONT} fontSize={28} fontWeight={700}>{l as string}</text>
            </g>
          ))}
        </g> : null}
      </Svg>
      <Lb at="0.56s" d={8} x={CX + 200} y={CY + 64} s={28} c={C.teal}>logging interface</Lb>
      <Lb at="8.72s" x={CX + 30} y={OY + 120} s={26} c={C.slate} out="11.20s">serial port</Lb>
      <Cap at="25.68s" x={1470} y={318} s={28} c={C.blue}>the code doesn't change</Cap>
      <Lb at="19.44s" x={190} y={660} s={26} c={C.red}>processor stopped</Lb>
      <Illus x={1560} y={980} t="illustration" at="6.48s" />
    </>
  );
};
