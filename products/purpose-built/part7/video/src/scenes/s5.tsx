// Scenes for section 5: On, off, blink (S5-1 … S5-3)
import React from 'react';
import {halftone} from '@remotion/effects/halftone';
import {C, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, StopRow, cellL, rowW, Board, BRD, CodeCard, Scope, sqWave, WOOD, KnobCell} from '../motifs';

// S5-1: one console, two jambs, re-engraved for each chip
export const F18: React.FC = () => {
  const S = useS();
  const chip = S.on('21.28s') ? 2 : S.on('15.20s') ? 1 : S.on('5.52s') ? 0 : -1;
  const L = ['GPIOA->CRL', 'P1DIR', 'DDRB'], R = ['GPIOA->ODR', 'P1OUT', 'PORTB'];
  const engr = chip >= 0 ? S.lin(['5.52s', '15.20s', '21.28s'][chip], 10) : 0;
  const onK = ['13.92s', '20.00s', '24.80s'];
  const rOut = chip >= 0 ? S.ease(onK[chip], 10) : 0;
  const lOut = chip === 2 ? S.ease('29.60s', 10) : 0;
  const both = S.lin('27.12s', 8) * (1 - S.lin('27.12s', 12, 20));
  const outLit = S.lin('3.60s', 8) * (1 - S.lin('5.52s', 10));
  const CS = 48, G = 8, NG = 14;
  const JL = {x: 180, y: 300, w: 500, h: 330}, JR = {x: 1240, y: 300, w: 500, h: 330};
  const rowX = (j: typeof JL) => j.x + (j.w - rowW(8, CS, G, NG)) / 2;
  const RY = 470;
  const bit2 = (j: typeof JL) => cellL(rowX(j), 8, CS, G, NG, 2) + CS / 2;
  const lineP = S.ease('32.96s', 16);
  const jamb = (j: typeof JL, tag: string, lit: number) => (
    <div style={{position: 'absolute', left: j.x, top: j.y, width: j.w, height: j.h, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${lit > 0 ? mix(WOOD, C.gold, lit) : WOOD}`, background: rgba(WOOD, 0.14 + 0.12 * lit)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', ...txt(28, 700, C.dim)}}>{tag}</div>
    </div>
  );
  return (
    <>
      <H color={C.copper} at="0.20s">Turning it on</H>
      <In at="2.24s" x={140} y={250} w={1640} h={430} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 24, border: `2px dashed ${rgba(WOOD, 0.6)}`}} />
      </In>
      <Illus x={150} y={640} at="2.24s" />
      <div style={{position: 'absolute', inset: 0, opacity: S.lin('2.24s', 12)}}>
        {jamb(JL, 'direction', both)}
        {jamb(JR, 'output', Math.max(outLit, both))}
      </div>
      {chip >= 0 ? (
        <>
          <div style={{position: 'absolute', left: JL.x, width: JL.w, top: 370, textAlign: 'center', opacity: engr, ...txt(36, 800, C.lilac, true)}}>{L[chip]}</div>
          <div style={{position: 'absolute', left: JR.x, width: JR.w, top: 370, textAlign: 'center', opacity: engr, ...txt(36, 800, C.lilac, true)}}>{R[chip]}</div>
          {chip === 0 ? (
            <>
              <StopRow x={JL.x + (JL.w - rowW(4, CS, G, 0)) / 2} y={RY} n={4} cs={CS} gap={G} ng={0} d={() => 0} o={engr} lit={() => 0.3} />
              <div style={{position: 'absolute', left: JL.x, width: JL.w, top: RY + 66, textAlign: 'center', opacity: engr, ...txt(26, 700, C.gold)}}>pin 2: a 4-bit field</div>
            </>
          ) : (
            <StopRow x={rowX(JL)} y={RY} n={8} cs={CS} gap={G} ng={NG} d={(i) => (i === 2 ? lOut : 0)} o={engr} lab={(i) => (i === 2 ? 1 : 0)} />
          )}
          <StopRow x={rowX(JR)} y={RY} n={8} cs={CS} gap={G} ng={NG} d={(i) => (i === 2 ? rOut : 0)} o={engr} lab={(i) => (i === 2 ? 1 : 0)} />
        </>
      ) : null}
      <Svg>
        <Board x={900} y={470} s={0.62} led={rOut} tr={rOut} id="f18" o={S.lin('2.24s', 12)} />
        {lineP > 0 ? <path d={`M${bit2(JL)},${RY + 96} C${bit2(JL)},650 ${bit2(JR)},650 ${bit2(JR)},${RY + 96}`} stroke={C.lilac} strokeWidth={5} fill="none" strokeDasharray="1400" strokeDashoffset={1400 * (1 - lineP)} /> : null}
      </Svg>
      <Lb at="32.96s" x={760} y={656} w={400} s={30} c={C.lilac} center wt={800}>both times: bit 2</Lb>
      <CodeCard at="10.48s" x={140} y={740} w={1100} s={30} lines={[
        {t: 'GPIOA->ODR |= (1 << 2);   // IOA_2 high', g: 'l', hl: chip === 0 ? 1 : 0},
        {t: 'P1OUT |= BIT2;            // IO1_2 high', g: 'l', at: '17.20s', hl: chip === 1 ? 1 : 0},
        {t: 'PORTB |= 0x4;             // IOB_2 high', g: 'l', at: '22.88s', hl: chip === 2 ? 1 : 0},
      ]} />
      <Lb at="10.48s" x={1270} y={760} s={28} c={C.dim} wt={700}>STM32F103</Lb>
      <Lb at="17.20s" x={1270} y={804} s={28} c={C.dim} wt={700}>MSP430</Lb>
      <Lb at="22.88s" x={1270} y={848} s={28} c={C.dim} wt={700}>ATtiny</Lb>
    </>
  );
};

// S5-2: where GPIOA comes from; a zoom along an address line, then a struct template laid on memory
const DEFS = [
  '#define PERIPH_BASE      0x40000000UL',
  '#define APB2PERIPH_BASE  (PERIPH_BASE + 0x00010000UL)',
  '#define GPIOA_BASE       (APB2PERIPH_BASE + 0x00000800UL)',
  '#define GPIOA            ((GPIO_TypeDef *)GPIOA_BASE)',
];
const hex8 = (v: number) => '0x' + Math.round(v).toString(16).toUpperCase().padStart(8, '0');
export const F19: React.FC = () => {
  const S = useS();
  const X0 = 140, X1 = 1780, LY = 700;
  const BASE = 0x40010800;
  // marker hops
  const h1 = S.ease('8.16s', 10), h2 = S.ease('9.20s', 10), h3 = S.ease('10.32s', 10);
  const mAddr = 0x40000000 * h1 + 0x10000 * h2 + 0x800 * h3;
  // zoom levels: [lo, hi]
  const Z = [[0, 0x100000000], [0x40000000 - 0x8000, 0x40000000 + 0x18000], [0x40010000 - 0x400, 0x40010000 + 0xC00], [BASE - 4, BASE + 44]];
  const z1 = S.ease('8.50s', 22), z2 = S.ease('9.50s', 22), z3 = S.ease('10.62s', 26);
  const lerpRange = (a: number[], b: number[], t: number) => {
    // interpolate in log span, centre linear
    const sa = a[1] - a[0], sb = b[1] - b[0];
    const ca = (a[0] + a[1]) / 2, cb = (b[0] + b[1]) / 2;
    const sp = Math.exp(lerp(Math.log(sa), Math.log(sb), t));
    const cc = lerp(ca, cb, t);
    return [cc - sp / 2, cc + sp / 2];
  };
  let R = Z[0];
  R = lerpRange(R, Z[1], z1);
  if (z2 > 0) R = lerpRange(Z[1], Z[2], z2);
  if (z3 > 0) R = lerpRange(Z[2], Z[3], z3);
  const span = R[1] - R[0];
  const sx = (a: number) => X0 + ((a - R[0]) / span) * (X1 - X0);
  // ticks
  const cands = [] as number[];
  for (let k = 0; k <= 8; k++) { cands.push(Math.pow(16, k)); cands.push(Math.pow(16, k) * 4); }
  const step = cands.find(c => span / c <= 6) || 0x40000000;
  const t0 = Math.ceil(R[0] / step) * step;
  const ticks: number[] = [];
  for (let t = t0; t <= R[1] && ticks.length < 10; t += step) ticks.push(t);
  const bytes = span < 200;
  const tplIn = S.ease('18.52s', 16);
  const div4 = S.lin('22.80s', 10);
  const NAMES = ['CRL', 'CRH', 'IDR', 'ODR', 'BSRR', 'BRR', 'LCKR'];
  const NK = ['24.24s', '25.76s', '27.12s', '28.64s', '30.32s', '30.32s', '30.32s'];
  const lift = Math.sin(clamp01(S.lin('44.12s', 24)) * Math.PI) * 30;
  const tplOut = S.ease('47.12s', 16);
  const sumFlash = S.lin('45.92s', 6) * (1 - S.lin('45.92s', 14, 16));
  const lit = (k: number) => {
    if (sumFlash > 0) return sumFlash;
    if (k === 2 && S.on('13.52s') && !S.on('s2')) return 1;
    return 0;
  };
  const bw = (X1 - X0) / 48;
  const tx = sx(BASE);
  const labelName = S.on('10.32s') ? 'GPIOA_BASE' : S.on('9.20s') ? 'APB2PERIPH_BASE' : 'PERIPH_BASE';
  return (
    <>
      <H color={C.teal} at="0.20s">Where GPIOA comes from</H>
      <CodeCard at="5.00s" x={100} y={236} w={1100} s={28} tc={C.teal} lines={DEFS.map((t, k) => ({t, g: 't' as const, hl: lit(k)}))} />
      <Lb at="5.00s" x={1230} y={250} s={26} c={C.dim} wt={700}>the vendor's header</Lb>
      <Svg>
        {S.on('7.40s') ? (
          <g opacity={S.lin('7.40s', 10)}>
            <line x1={X0} y1={LY} x2={X1} y2={LY} stroke={C.slate} strokeWidth={4} />
            {!bytes ? ticks.map(t => <g key={t}><line x1={sx(t)} y1={LY - 10} x2={sx(t)} y2={LY + 10} stroke={C.slate} strokeWidth={3} /><text x={sx(t)} y={LY + 48} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{hex8(t)}</text></g>) : null}
            {bytes ? Array.from({length: 48}, (_, k) => {
              const a = Math.floor(R[0]) + k;
              const x = sx(a);
              return <rect key={k} x={x + 1} y={LY - 22} width={Math.max(1, sx(a + 1) - x - 2)} height={44} rx={3} fill={rgba(C.slate, 0.1)} stroke={rgba(C.slate, 0.5)} strokeWidth={1.5} opacity={clamp01(z3 * 2 - 1)} />;
            }) : null}
            {/* the marker */}
            {S.on('8.16s') ? (
              <g>
                <line x1={sx(mAddr)} y1={LY - 60} x2={sx(mAddr)} y2={LY + 26} stroke={C.gold} strokeWidth={5} />
                <circle cx={sx(mAddr)} cy={LY - 60} r={9} fill={C.gold} />
              </g>
            ) : null}
          </g>
        ) : null}
      </Svg>
      {S.on('8.16s') && !S.on('s2') ? (
        <div style={{position: 'absolute', left: Math.min(1500, sx(mAddr) - 40), top: LY - 150}}>
          <div style={{...txt(28, 700, C.teal, true)}}>{labelName}</div>
          <div style={{...txt(32, 800, C.gold, true)}}>{S.on('11.84s') ? '0x40010800' : hex8(mAddr)}</div>
        </div>
      ) : null}
      <Lb at="9.20s" x={1240} y={420} s={30} c={C.gold} wt={700} mono out="s2">+0x10000</Lb>
      <Lb at="10.32s" x={1240} y={466} s={30} c={C.gold} wt={700} mono out="s2">+0x800</Lb>
      <Lb at="7.40s" x={X0} y={LY + 70} s={24} c={C.dim} wt={600} out="8.50s">0x00000000</Lb>
      {/* the struct template */}
      {S.on('18.52s') ? (
        <div style={{position: 'absolute', left: tx, top: lerp(LY - 260, LY - 40, tplIn) - lift, width: 28 * bw, height: 80, opacity: tplIn * (1 - tplOut)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 8, border: `4px solid ${C.teal}`, background: rgba(C.teal, 0.12)}} />
          {Array.from({length: 7}, (_, k) => (
            <div key={k} style={{position: 'absolute', left: k * 4 * bw, top: 0, width: 4 * bw, height: 80, borderLeft: k > 0 ? `3px solid ${rgba(C.teal, div4)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin(NK[k], 8), ...txt(26, 800, k === 3 && S.on('39.68s') ? C.gold : C.text, true)}}>{NAMES[k]}</div>
          ))}
          <div style={{position: 'absolute', left: 0, top: -48, ...txt(28, 800, C.teal, true)}}>GPIO_TypeDef</div>
        </div>
      ) : null}
      {/* offsets, the twelve-byte bracket, ODR's address */}
      {['+0x00', '+0x04', '+0x08', '+0x0C'].map((o, k) => (
        <Lb key={o} at="35.20s" d={k * 3} x={tx + k * 4 * bw} y={LY + 52} w={4 * bw} s={24} c={C.teal} center mono out="47.12s">{o}</Lb>
      ))}
      <Svg>
        {S.on('36.40s') ? <path d={`M${tx},${LY + 96} L${tx},${LY + 108} L${tx + 12 * bw},${LY + 108} L${tx + 12 * bw},${LY + 96}`} stroke={C.gold} strokeWidth={4} fill="none" opacity={S.lin('36.40s', 8) * (1 - S.lin('47.12s', 10))} /> : null}
        {S.on('39.68s') ? <line x1={tx + 12 * bw} y1={LY + 96} x2={tx + 12 * bw} y2={LY + 150} stroke={C.gold} strokeWidth={3} opacity={S.lin('39.68s', 8)} /> : null}
      </Svg>
      <Lb at="36.40s" x={tx} y={LY + 116} w={12 * bw} s={26} c={C.gold} center out="47.12s">twelve bytes in</Lb>
      <Lb at="39.68s" x={tx + 12 * bw - 140} y={LY + 160} w={280} s={36} c={C.gold} center mono>0x4001080C</Lb>
      {/* another port, same layout */}
      {S.on('33.44s') ? (
        <div style={{position: 'absolute', left: 1240, top: 470, opacity: S.lin('33.44s', 10) * (1 - S.lin('47.12s', 10))}}>
          <div style={{display: 'flex'}}>{NAMES.map(n => <div key={n} style={{width: 72, height: 50, border: `2px dashed ${rgba(C.teal, 0.6)}`, marginLeft: -2, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(18, 700, rgba(C.text, 0.0), true)}}>.</div>)}</div>
          <div style={{...txt(26, 700, C.teal), marginTop: 8}}>same layout, another port</div>
        </div>
      ) : null}
      <Lb at="47.12s" x={X0} y={LY - 140} s={30} c={C.dim} wt={700}>a hardcoded address: the same thing, minus the names</Lb>
    </>
  );
};

// S5-3: off, and blink; the LED's glow broken into dots (halftone)
export const F20: React.FC = () => {
  const S = useS();
  const off = S.ease('5.68s', 10);
  const ledOff = 1 - S.ease('7.60s', 10);
  const phase2 = S.ease('s3', 18);
  // the scope's wave period in px (the panel shows 2 s across 1000 px)
  const down = S.ease('22.88s', 30);
  const up1 = S.ease('31.84s', 20);
  const up2 = S.ease('40.32s', 20);
  let period = lerp(240, 10, down);
  if (S.on('31.84s')) period = lerp(10, 50, up1);
  if (S.on('40.32s')) period = lerp(50, 500, up2);
  const blur = S.on('24.08s') && !S.on('31.84s');
  const knobAng = lerp(lerp(60, -110, down), 0, up1);
  // the halftone window: 27.36 s .. ~31.1 s
  const h0 = S.at('27.36s'), h1 = h0 + 112;
  const hOn = S.f >= h0 && S.f <= h1;
  const hp = clamp01((S.f - h0) / (h1 - h0));
  const dotSize = Math.max(1, Math.min(200, Math.round(lerp(14, 7, clamp01(hp / 0.47)))));
  const fadeIn = clamp01(hp / 0.12), fadeOut = 1 - clamp01((hp - 0.82) / 0.18);
  // the LED's brightness through the scene
  let led = ledOff;
  if (S.on('12.80s')) led = S.on('14.24s') ? 0 : 1;
  if (S.on('16.56s')) led = (Math.floor((S.f - S.at('16.56s')) / 12) % 2) ? 0.15 : 1;
  if (S.on('22.88s')) led = 0.95;
  if (S.on('27.36s')) led = 0;
  if (S.f > h1) led = 0.5;
  if (S.on('35.60s')) led = (Math.floor((S.f - S.at('35.60s')) / 2) % 2) ? 0.2 : 1;
  if (S.on('40.32s')) led = (Math.floor((S.f - S.at('40.32s')) / 15) % 2) ? 0.1 : 1;
  const BX = 1500, BY = 560, BS = 0.9;
  const LX = BX + BRD.led.x * BS, LY = BY + BRD.led.y * BS;
  const SX = 140, SY = 420, SW = 1000, SH = 300;
  return (
    <>
      <H color={C.gold} at="0.20s">Off, and blink</H>
      {/* phase 1: the off lines, the row, the board */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - phase2}}>
        <CodeCard at="1.76s" x={100} y={250} w={900} s={30} lines={[
          {t: 'GPIOA->ODR &= ~(1 << 2);  // IOA_2 low', g: 'l'},
          {t: 'P1OUT &= ~(BIT2);', g: 'l'},
          {t: 'PORTB &= ~0x4;', g: 'l'},
        ]} />
        <StopRow x={1060} y={270} n={8} cs={56} gap={8} ng={16} d={(i) => (i === 2 ? 1 - off : 0)} hex={off > 0.5 ? '0x00' : '0x04'} hexS={30} lab={(i) => (i === 2 ? 1 : 0)} />
      </div>
      {/* the loop: set direction once, then on, wait, off, wait */}
      <div style={{position: 'absolute', left: 100, top: 560, opacity: 1 - phase2}}>
        <In at="10.08s" x={0} y={60} w={220} h={90} from="left">
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...txt(28, 700, C.text), whiteSpace: 'normal'}}>set direction</div>
        </In>
        {S.on('11.52s') ? (
          <svg width={620} height={240} style={{position: 'absolute', left: 260, top: 0, overflow: 'visible'}}>
            <line x1={-36} y1={105} x2={14} y2={105} stroke={C.blue} strokeWidth={4} />
            <rect x={20} y={20} width={560} height={170} rx={85} fill="none" stroke={rgba(C.blue, 0.6)} strokeWidth={4} strokeDasharray="1500" strokeDashoffset={1500 * (1 - S.ease('11.52s', 20))} />
            {[['on', '12.80s', 110, 30], ['wait', '13.44s', 470, 30], ['off', '14.24s', 470, 180], ['wait', '14.96s', 110, 180]].map(([t, k, x, y]: any) => {
              const L = S.lin(k, 6);
              return (
                <g key={k} opacity={S.lin('11.52s', 10)}>
                  <rect x={x - 60} y={y - 26} width={120} height={52} rx={12} fill={mix(C.bg, rgba(C.blue, 0.6), L)} stroke={C.blue} strokeWidth={3} />
                  <text x={x} y={y + 10} textAnchor="middle" fill={C.text} fontFamily="Figtree, sans-serif" fontWeight={700} fontSize={28}>{t}</text>
                </g>
              );
            })}
          </svg>
        ) : null}
        <div style={{position: 'absolute', left: 300, top: 225, opacity: S.lin('11.52s', 10), ...txt(26, 600, C.dim)}}>loop forever</div>
      </div>
      {/* the board, its LED, and the halftone glow layer */}
      <Svg>
        <Board x={BX} y={BY} s={BS} led={hOn ? 0 : led} tr={led} id="f20" />
      </Svg>
      {S.on('27.36s') && S.f <= h1 ? (
        <Fx x={LX - 160} y={LY - 160} w={320} h={320} effects={hOn ? [halftone({shape: 'circle', dotSize, dotSpacing: 14, invert: true, colorMode: 'source'})] : []}>
          <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(circle, ${rgba(C.gold, 0.95 * fadeIn * fadeOut)} 0%, ${rgba(C.gold, 0.6 * fadeIn * fadeOut)} 35%, rgba(255,191,94,0) 70%)`}} />
        </Fx>
      ) : null}
      <Lb at="29.12s" x={LX - 200} y={LY + 190} w={400} s={30} c={C.gold} center wt={700} out="s5">it just looks dim</Lb>
      {/* the scope */}
      {S.on('16.56s') ? (
        <Scope x={SX} y={SY} w={SW} h={SH} at="16.56s">
          {(() => {
            const yH = 80, yL = 220;
            const p = S.ease('18.08s', 26);
            if (blur && period < 16) {
              return <rect x={40} y={yH} width={(SW - 80) * p} height={yL - yH} fill={rgba(C.gold, 0.55)} />;
            }
            return <Draw d={sqWave(40, SW - 40, period, yH, yL)} p={p} c={C.gold} w={5} len={20000} />;
          })()}
          {S.on('19.32s') && !S.on('s4') ? <text x={40 + period / 4} y={66} textAnchor="middle" fill={C.gold} fontFamily="Figtree, sans-serif" fontWeight={700} fontSize={26} opacity={S.lin('19.32s', 8)}>wait</text> : null}
          {S.on('20.48s') && !S.on('s4') ? <text x={40 + period * 3 / 4} y={258} textAnchor="middle" fill={C.gold} fontFamily="Figtree, sans-serif" fontWeight={700} fontSize={26} opacity={S.lin('20.48s', 8)}>wait</text> : null}
        </Scope>
      ) : null}
      <Lb at="16.56s" x={SX} y={SY - 46} s={26} c={C.dim} wt={700}>the pin, on a scope</Lb>
      {/* the rate knob */}
      {S.on('22.88s') ? (
        <div style={{position: 'absolute', left: 160, top: 770, opacity: S.lin('22.88s', 10)}}>
          <svg width={180} height={180}>
            <circle cx={90} cy={90} r={70} fill={rgba(WOOD, 0.25)} stroke={WOOD} strokeWidth={4} />
            <line x1={90} y1={90} x2={90 + 56 * Math.sin(knobAng * Math.PI / 180)} y2={90 - 56 * Math.cos(knobAng * Math.PI / 180)} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
          </svg>
          <div style={{position: 'absolute', left: 190, top: 50, ...txt(32, 800, C.gold)}}>delay</div>
        </div>
      ) : null}
      <Illus x={160} y={960} at="22.88s" t="illustration: like a tremulant's rate knob" />
      <Lb at="24.08s" x={SX + SW - 300} y={SY + SH + 16} w={300} s={28} c={C.gold} right wt={700} out="31.84s">too fast to follow</Lb>
      {/* the sums */}
      <Lb at="34.72s" x={560} y={790} s={34} c={C.gold} wt={700} mono>1 MHz</Lb>
      <Lb at="35.60s" x={560} y={836} s={34} c={C.gold} wt={700} mono>50,000 cycles = 50 ms <span style={{fontFamily: 'inherit', color: C.dim, fontSize: 28}}>a quick flicker</span></Lb>
      <Lb at="43.68s" x={560} y={882} s={34} c={C.gold} wt={700} mono>1 MHz × 0.5 s = 500,000 cycles</Lb>
      <Lb at="34.72s" x={560} y={936} s={26} c={C.dim} wt={700}>for example</Lb>
      <Lb at="40.32s" x={SX} y={SY + SH + 16} s={28} c={C.gold} wt={700}>half a second high, half a second low</Lb>
    </>
  );
};
