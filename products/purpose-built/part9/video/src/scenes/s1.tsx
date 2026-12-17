// Scenes for section 1: Where the time comes from (S1-1, S1-2)
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Reg, Scope, pwm, sqEdges, CodeCard, Lb, Tx, Draw, Pill, Header, bin4, lerp, clamp01, mix, txt, usePulse} from '../motifs';

// S1-1: a timer is a counter; where its clock comes from; an RC wave blurring with time (linearProgressiveBlur)
export const F03: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  // chip geometry (big chip view)
  const CX0 = 800, CX1 = 1720, CY0 = 250, CY1 = 680;
  const TB = {x: 1250, y: 420, w: 440, h: 230};
  const chip = S.ease('6.40s', 20);
  // the counter: ticks from "tick," once per clock rising edge
  const P = 60; // px per clock cycle in the scope lane
  const LX0 = 300, LX1 = 1790;
  const t0 = S.at('3.20s');
  const cursor = S.f < t0 ? LX0 : Math.min(LX1, LX0 + (S.f - t0) * 4);
  const count = S.f < t0 ? 0 : Math.min(255, Math.floor((cursor - LX0) / P) + 1);
  const into = chip; // counter moves into the timer block
  const cw = lerp(84, 50, into), cx = lerp(960 - 4 * 84, TB.x + 20, into), cy = lerp(330, TB.y + 70, into);
  const ctr = S.ease('1.04s', 14);
  const clk = S.ease('2.08s', 30);
  const bright = S.ease('11.92s', 12);
  const s1 = S.ease('s1', 16);
  const back = S.ease('14.92s', 26);
  const xtal = S.ease('18.28s', 16) * (1 - S.ease('26.08s', 16));
  const pll = S.ease('19.36s', 14);
  const w8 = S.ease('22.00s', 26);
  const w72 = S.ease('23.20s', 26);
  const fan = S.ease('23.80s', 20);
  const rc = S.ease('27.64s', 14);
  const s2 = S.ease('s2', 14);
  const rcw = S.ease('28.60s', 26);
  const drift = S.ease('30.88s', 50);
  const blurAmt = S.ease('30.88s', 61);
  const err = S.ease('32.88s', 14);
  // code marker: steady laps
  const mOn = S.on('7.16s');
  const lap = 30, mk = mOn ? ((S.f - S.at('7.16s')) % lap) / lap * 2 : 0;
  const mY = mk <= 1 ? mk * 2 : (2 - mk) * 2;
  // RC drift: edge k slips by k^2 * a
  const RP = 96, RX0 = 330, RX1 = 1780;
  const refEdges: number[] = [], rcEdges: number[] = [];
  for (let k = 0; k < 40; k++) { const e = RX0 + k * RP / 2; refEdges.push(e); rcEdges.push(e + drift * 0.11 * k * k); }
  const lastRef = RX0 + 28 * RP / 2, lastRc = lastRef + drift * 0.11 * 28 * 28;
  return (
    <>
      <H color={C.blue} at="0.30s">A timer is a counter</H>
      <Svg>
        {/* the chip */}
        {chip > 0 ? <g opacity={chip}>
          <rect x={CX0} y={CY0} width={CX1 - CX0} height={CY1 - CY0} rx={28} fill="#22262f" stroke={C.slate} strokeWidth={4} />
          {Array.from({length: 12}, (_, i) => <rect key={'t' + i} x={CX0 + 50 + i * 72} y={CY0 - 18} width={18} height={18} fill={C.copper} />)}
          {Array.from({length: 12}, (_, i) => <rect key={'b' + i} x={CX0 + 50 + i * 72} y={CY1} width={18} height={18} fill={C.copper} />)}
          <rect x={840} y={290} width={200} height={100} rx={14} fill={rgba(C.slate, 0.12)} stroke={rgba(C.slate, 0.7)} strokeWidth={3} />
          <Tx x={940} y={350} s={28} c={C.slate} a="middle" w={700}>core</Tx>
          <rect x={TB.x} y={TB.y} width={TB.w} height={TB.h} rx={18} fill="#2c323d" stroke={mix(C.slate, C.gold, bright * (1 - s1))} strokeWidth={4} />
          <Tx x={TB.x + 20} y={TB.y + 44} s={28} c={C.text} w={700}>timer</Tx>
        </g> : null}
        {/* the clock lane in the scope */}
        <Scope x={100} y={720} w={1720} h={230} o={clk} />
        {clk > 0 ? <g opacity={clk * (1 - back)}>
          <Tx x={130} y={845} s={28} c={C.gold} w={700}>clock</Tx>
          <Draw d={pwm(LX0, LX1, 800, 870, P, 0.5)} p={clk} c={mix(C.gold, '#fff0c8', bright)} w={bright > 0 ? 6 : 4} />
          {S.f >= t0 ? <line x1={cursor} y1={770} x2={cursor} y2={900} stroke={rgba(C.gold, 0.6)} strokeWidth={3} strokeDasharray="5 5" /> : null}
        </g> : null}
        {/* clock inside the timer block */}
        {chip > 0 ? <g opacity={chip * (1 - S.ease('22.00s', 14))}>
          <Draw d={pwm(TB.x + 20, TB.x + TB.w - 20, 600, 630, 28, 0.5, (S.f % 28))} p={1} c={mix(C.gold, '#fff0c8', bright)} w={3} />
        </g> : null}
        {/* the counter */}
        {ctr > 0 ? <g opacity={ctr}>
          <Reg x={cx} y={cy} n={8} cw={cw} ch={cw} bits={count} idx={into < 0.5} />
        </g> : null}
        {/* where the clock comes from: a gold line back to the chip's edge */}
        {back > 0 ? <Draw d={`M${TB.x},615 L${CX0},615`} p={back} c={C.gold} w={5} /> : null}
        {xtal > 0 ? <g opacity={xtal}>
          <line x1={720} y1={615} x2={CX0} y2={615} stroke={C.copper} strokeWidth={6} />
          <rect x={620} y={580} width={110} height={70} rx={35} fill="#2b303b" stroke={C.slate} strokeWidth={4} />
          <Tx x={675} y={690} s={26} c={C.slate} a="middle">crystal</Tx>
        </g> : null}
        {pll > 0 ? <g opacity={pll}>
          <rect x={960} y={575} width={150} height={80} rx={14} fill="#2c323d" stroke={C.slate} strokeWidth={4} />
          <Tx x={1035} y={625} s={30} c={C.text} a="middle" w={700}>PLL</Tx>
        </g> : null}
        {fan > 0 ? <g opacity={fan}>
          <Draw d={`M1110,600 L1170,600 L1170,370 L1040,370`} p={fan} c={C.gold} w={4} />
        </g> : null}
        {rc > 0 ? <g opacity={rc}>
          <rect x={840} y={430} width={180} height={90} rx={14} fill="#2c323d" stroke={C.slate} strokeWidth={4} />
          <Tx x={930} y={468} s={26} c={C.text} a="middle" w={700}>internal</Tx>
          <Tx x={930} y={500} s={26} c={C.text} a="middle" w={700}>RC</Tx>
        </g> : null}
        {/* 8 MHz in, 72 MHz out (for example) */}
        {w8 > 0 ? <g opacity={1 - s2}>
          <Tx x={130} y={790} s={26} c={C.gold} w={700}>8 MHz in</Tx>
          <Draw d={pwm(330, 1780, 760, 810, 160, 0.5)} p={w8} c={C.gold} w={4} />
        </g> : null}
        {w72 > 0 ? <g opacity={1 - s2}>
          <Tx x={130} y={900} s={26} c={C.gold} w={700}>72 MHz out</Tx>
          <Draw d={pwm(330, 1780, 870, 920, 160 / 9, 0.5)} p={w72} c={C.gold} w={3} />
        </g> : null}
        {/* reference wave (crisp, faint) */}
        {rcw > 0 ? <g opacity={s2}>
          <Tx x={130} y={790} s={26} c={C.dim} w={700}>reference</Tx>
          <Draw d={sqEdges(RX0, RX1, 760, 810, refEdges)} p={rcw} c={rgba(C.gold, 0.35)} w={4} />
          <Tx x={130} y={900} s={26} c={C.gold} w={700}>internal RC</Tx>
        </g> : null}
        {err > 0 ? <g opacity={err}>
          <line x1={lastRef} y1={826} x2={lastRef} y2={940} stroke={C.red} strokeWidth={3} strokeDasharray="5 5" />
          <path d={`M${lastRef},836 L${lastRef},848 M${lastRef},842 L${lastRc},842 M${lastRc},836 L${lastRc},848`} stroke={C.red} strokeWidth={4} fill="none" />
        </g> : null}
      </Svg>
      {/* the RC wave, on its own layer: the effect blurs it more and more toward the right */}
      {rcw > 0 ? (
        <Fx x={300} y={850} w={1500} h={90} effects={S.on('30.88s') ? [linearProgressiveBlur({start: [0, 0.5], end: [1, 0.5], startBlur: 0, endBlur: Math.max(0, 16 * blurAmt)})] : []}>
          <svg width={1500} height={90} style={{position: 'absolute', left: 0, top: 0}}>
            <Draw d={sqEdges(RX0 - 300, RX1 - 300, 20, 70, rcEdges.map(e => e - 300 + 0))} p={rcw} c={C.gold} w={5} />
          </svg>
        </Fx>
      ) : null}
      <Lb at="4.88s" out="6.40s" x={960} y={480} s={32} c={C.gold} align="center" w={600}>+1 per tick</Lb>
      <Lb at="10.00s" out="s1" x={100} y={500} s={30} c={C.text} w={640} wrap>runs in the silicon, beside your code</Lb>
      <Lb at="11.92s" out="s1" x={100} y={590} s={30} c={C.gold} w={640} wrap>only as precise as its clock</Lb>
      {S.on('23.20s') && !S.on('s2') ? <Illus x={1640} y={962} t="for example" at="23.20s" /> : null}
      <Lb at="32.88s" x={1790} y={958} s={30} c={C.red} align="right" w={900}>drift ⇒ timing error</Lb>
      <In at="7.16s" x={100} y={262} w={650} out="s1">
        <div style={{position: 'relative'}}>
          <CodeCard x={0} y={0} w={650} s={24} lines={[{t: 'loop forever:'}, {t: '    if enough time has passed: toggle LED'}, {t: '    if button pressed: halve the delay'}]}>
            {mOn ? <div style={{position: 'absolute', left: -26, top: 12 + 34.8 * mY + 8, width: 16, height: 16, borderRadius: 8, background: C.blue, boxShadow: `0 0 10px ${C.blue}`}} /> : null}
          </CodeCard>
        </div>
      </In>
      {S.on('s1') ? null : <Illus x={100} y={222} t="sketch" at="7.16s" />}
    </>
  );
};

// S1-2: 200,000's 18 bits laid over the timers' rows, the overhang turning red
export const F04: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const lift = S.ease('19.60s', 22);
  const R = 1560, CW = 52;
  const r8 = S.ease('30.16s', 16), r16 = S.ease('31.88s', 16);
  const f8 = S.on('34.88s'), f16 = S.on('37.84s');
  const drop = S.ease('42.32s', 24);
  const red = S.ease('43.68s', 12);
  const Y0 = 490, Y8a = 610, Y8b = 700, Y16 = 800;
  const V = 200000;
  const s2o = 1 - S.ease('s3', 16) * 0.0;
  return (
    <>
      <H color={C.blue} at="0.30s">Divide by 200,000</H>
      <Header o={lift} />
      {/* the stat strip */}
      <In at="1.92s" x={360} y={290} w={1200} out="20.48s">
        <div style={{transform: `translateY(${-lift * 0}px)`}}>
          <div style={{display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', ...txt(24, 800, C.dim), letterSpacing: 2.5, textTransform: 'uppercase', padding: '0 24px 10px'}}>
            <div style={{color: C.dim}}>part</div><div style={{color: C.dim}}>bits</div><div style={{color: C.dim}}>clock</div>
          </div>
          {[['STM32F103', '32-bit', '72 MHz', '5.76s'], ['MSP430', '16-bit', '16 MHz', '11.52s'], ['our example chip', '8-bit', '4 MHz', '16.20s']].map(([a, b, c, k], i) => S.on(k) ? (
            <div key={i} style={{display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', padding: '14px 24px', marginBottom: 12, borderRadius: 14, background: rgba(C.slate, 0.1), border: `2px solid ${rgba(C.slate, i === 2 ? 0.8 : 0.4)}`, opacity: S.ease(k, 12) * (i < 2 ? 1 - 0.6 * S.ease('16.20s', 12) : 1 - lift), transform: i === 2 ? `translate(${lift * 400}px, ${-lift * 260}px) scale(${1 - 0.3 * lift})` : undefined}}>
              <div style={txt(38, 700, i === 2 ? C.text : C.text, i < 2)}>{a}</div>
              <div style={txt(38, 600, C.text, true)}>{b}</div>
              <div style={txt(38, 600, C.gold, true)}>{c}</div>
            </div>
          ) : null)}
        </div>
      </In>
      {/* s2: 4,000,000 ticks a second, down to 20 */}
      <Svg>
        {S.on('23.52s') ? <g opacity={S.ease('23.52s', 12)}>
          {Array.from({length: 46}, (_, i) => {
            const x = 110 + ((i * 10 + (S.f - S.at('23.52s')) * 6) % 460);
            return <line key={i} x1={x} y1={300} x2={x} y2={350} stroke={C.gold} strokeWidth={3} opacity={0.9} />;
          })}
        </g> : null}
      </Svg>
      <Lb at="23.52s" x={340} y={362} s={26} c={C.gold} align="center" w={500}>4,000,000 ticks a second</Lb>
      <In at="21.44s" x={1620} y={292} w={200} from="right">
        <div style={{textAlign: 'center'}}><Pill c={C.gold} s={40} mono>20 Hz</Pill><div style={{...txt(24, 600, C.dim), marginTop: 8}}>interrupt</div></div>
      </In>
      <Lb at="26.88s" x={1100} y={298} s={44} mono c={C.text} align="center" w={1000}>
        4,000,000 Hz ÷ 20 Hz = <span style={{color: C.gold, fontWeight: 700, opacity: S.ease('28.32s', 8), display: 'inline-block', transform: `scale(${1 + 0.3 * pulse('28.32s', 14)})`}}>200,000</span>
      </Lb>
      {/* s3: the timers' rows and 200,000's 18 bits */}
      <Svg>
        {drop > 0 ? <g opacity={clamp01(drop * 2)} transform={`translate(0 ${(1 - drop) * -120})`}>
          <Reg x={R} y={Y0} n={18} cw={CW} ch={CW} bits={V} right idx={false} c={C.gold} cellC={i => i >= 16 ? mix(C.gold, C.red, red) : i >= 8 ? mix(C.gold, C.red, red * 0.6) : undefined} />
          {[17, 16, 8, 0].map(i => <Tx key={i} x={R - i * CW - CW / 2} y={Y0 - 12} s={22} c={C.dim} a="middle" mono>{i}</Tx>)}
        </g> : null}
        {r8 > 0 ? <g opacity={r8}>
          <Reg x={R} y={Y8a} n={8} cw={CW} ch={CW} bits={f8 ? 255 : 0} right idx={false} />
        </g> : null}
        {r8 > 0 ? <g opacity={S.ease('30.16s', 16, 6)}>
          <Reg x={R} y={Y8b} n={8} cw={CW} ch={CW} bits={f8 ? 255 : 0} right idx={false} />
        </g> : null}
        {r16 > 0 ? <g opacity={r16}>
          <Reg x={R} y={Y16} n={16} cw={CW} ch={CW} bits={f16 ? 65535 : 0} right idx />
        </g> : null}
        {red > 0 ? <g opacity={red}>
          <path d={`M${R - 18 * CW},${Y0 - 40} L${R - 8 * CW},${Y0 - 40}`} stroke={C.red} strokeWidth={4} />
        </g> : null}
      </Svg>
      <Lb at="42.32s" x={R - 18 * CW - 20} y={Y0 + 8} s={30} c={C.gold} align="right" w={500} mono>200,000</Lb>
      <Lb at="42.32s" d={10} x={R - 18 * CW - 20} y={Y0 + 50} s={24} c={C.gold} mono align="right" w={500}>11 0000 1101 0100 0000</Lb>
      <Lb at="30.16s" x={R - 8 * CW - 20} y={Y8a + 8} s={30} c={C.text} align="right" w={400}>8-bit timer</Lb>
      <Lb at="30.16s" d={6} x={R - 8 * CW - 20} y={Y8b + 8} s={30} c={C.text} align="right" w={400}>8-bit timer</Lb>
      <Lb at="31.88s" x={R - 16 * CW - 20} y={Y16 + 8} s={30} c={C.text} align="right" w={400}>16-bit timer</Lb>
      <Lb at="34.88s" x={R + 24} y={Y8a + 8} s={32} c={C.lilac} mono>255</Lb>
      <Lb at="34.88s" x={R + 24} y={Y8b + 8} s={32} c={C.lilac} mono>255</Lb>
      <Lb at="37.84s" x={R + 24} y={Y16 + 8} s={32} c={C.lilac} mono>65,535</Lb>
      <Lb at="43.68s" x={R - 13 * CW} y={Y0 - 86} s={30} c={C.red} align="center" w={700}>18 bits: none of them can count that high</Lb>
      {/* s4: the prescaler */}
      <In at="46.96s" x={110} y={Y16 - 10} w={320} from="left">
        <div style={{boxSizing: 'border-box', padding: '12px 18px', borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.12), display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={txt(30, 700, C.text)}>prescaler</span>
          <span style={{...txt(40, 700, C.lilac, true), border: `2px dashed ${rgba(C.lilac, 0.7)}`, borderRadius: 10, padding: '0 14px'}}>÷</span>
        </div>
      </In>
    </>
  );
};
