// Scenes for section 5: A long wait: 13 Hz (S5-1, S5-2)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Board, Reg, Scope, sqEdges, CodeCard, Lb, Tx, Draw, Pill, Header, Footnote, Gear, lerp, clamp01, mix, txt, usePulse, TIMBER} from '../motifs';
import {Corner} from './s4';
import {GearTrain, GT} from './s3';

// S5-1: the gear train re-geared: compare's gear huge, the prescaler's shrunk to 5
export const F17: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const ph2 = S.ease('s2', 16);
  const gtIn = S.ease('26.16s', 18);
  const big = S.ease('27.84s', S.at('30.00s') - S.at('27.84s'));
  const small = S.ease('34.48s', S.at('36.64s') - S.at('34.48s'));
  const g1r = lerp(110, 44, small), g2r = lerp(150, 230, big);
  const K = 0.72, DX = 640, DY = 230;
  const g1x = GT.P0.x + GT.P0.r + g1r, g2x = g1x + 36 + g2r;
  const tr = (x: number, y: number) => ({x: x * K + DX, y: y * K + DY});
  const t = Math.max(0, S.f - S.at('26.16s'));
  const shaftEnd = tr(g2x + g2r + 120, GT.P0.y);
  const pulses = [0, 1, 2, 3, 4, 5].map(i => S.at('41.84s') + i * 40);
  const LX1 = 1840;
  return (
    <>
      <H color={C.gold} at="0.10s">13 Hz: too slow for this timer</H>
      <Header />
      <Svg>
        <Corner t={S.f} shut={{g1: 1, g2: S.ease('24.00s', 10)}} water={{e0: 1, e1n: 1, eb1: 1, e2n: S.ease('24.00s', 24)}} lit={{x: S.ease('24.00s', 24, 10)}} />
      </Svg>
      <In at="1.52s" x={100} y={250} w={600}><Pill c={C.gold} s={32} mono>{S.on('3.60s') ? '13 Hz interrupt' : '6.5 Hz'}</Pill>{S.on('3.60s') ? <span style={{...txt(26, 600, C.dim), marginLeft: 12}}>(6.5 Hz blink × 2)</span> : null}</In>
      {/* phase 1: the 8-bit timer can't */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - ph2}}>
        <In at="6.72s" x={100} y={340} w={500}><span style={txt(28, 600, C.lilac)}>compare </span><span style={{...txt(32, 700, C.text, true), border: `3px solid ${C.lilac}`, borderRadius: 10, padding: '2px 16px', background: rgba(C.lilac, 0.4)}}>255</span></In>
        <Lb at="11.04s" x={1250} y={300} s={46} c={C.text} mono align="center" w={1200}>4,000,000 / (13 × 255){S.on('13.64s') ? <span style={{color: C.gold}}> = 1,206.6</span> : null}</Lb>
        <Svg>
          {S.on('17.92s') ? <g opacity={S.ease('17.92s', 12)}><Reg x={800} y={450} n={10} cw={50} ch={54} bits={1023} /></g> : null}
        </Svg>
        <Lb at="17.92s" x={1320} y={456} s={34} c={C.lilac} mono>= 1,023</Lb>
        <Lb at="18.60s" x={1520} y={456} s={34} c={C.red} mono>1,206.6 &gt; 1,023</Lb>
        <Lb at="21.16s" x={1150} y={580} s={34} c={C.text} mono align="center" w={1100}>2^10 = 1,024 · 2^11 = 2,048</Lb>
        <Lb at="21.16s" d={8} x={1150} y={640} s={32} c={C.red} align="center" w={1100}>1,206.6 needs 11 bits</Lb>
        <Lb at="24.00s" x={1150} y={720} s={32} c={C.red} wt={700} align="center" w={1100}>the exception: this timer can't do it</Lb>
      </div>
      {/* phase 2: the 16-bit timer re-gears the train */}
      {gtIn > 0 ? <>
        <Svg>
          <g opacity={gtIn}>
            <GearTrain t={t} g1r={g1r} g2r={g2r} dx={DX} dy={DY} k={K} glow={{g2: 0.6 * pulse('48.68s', 30), g1: 0.6 * pulse('51.08s', 14)}} />
            <line x1={shaftEnd.x} y1={shaftEnd.y} x2={LX1} y2={shaftEnd.y} stroke={rgba(C.rose, 0.5)} strokeWidth={4} opacity={S.ease('41.84s', 10)} />
            {pulses.map((f, i) => { const p = (S.f - f) / 36; return p > 0 && p < 1 ? <circle key={i} cx={lerp(shaftEnd.x, LX1, p)} cy={shaftEnd.y} r={11} fill={C.rose} /> : null; })}
          </g>
        </Svg>
        <Illus x={DX + 60} y={DY + 120} />
        <Lb at="27.84s" x={tr(g2x, 0).x} y={tr(0, GT.P0.y).y + g2r * K + 20} s={28} c={C.lilac} mono align="center" w={600}>
          <span style={{display: 'inline-block', transform: `scale(${1 + 0.25 * pulse('48.68s', 24)})`, color: C.lilac}}>{S.on('38.48s') ? '÷ 61,538' : '÷ compare, up to 65,535'}</span>
        </Lb>
        <Lb at="34.48s" x={tr(g1x, 0).x} y={tr(0, GT.P0.y).y - 150} s={28} c={C.lilac} mono align="center" w={300}>
          <span style={{display: 'inline-block', transform: `scale(${1 + 0.3 * pulse('51.08s', 14)})`, color: C.lilac}}>{S.on('36.64s') ? '÷ 5' : '÷ 4.7…'}</span>
        </Lb>
        <Lb at="26.16s" x={1150} y={250} s={32} c={C.text} align="center" w={900}>the 16-bit timer: compare up to 65,535</Lb>
        <Lb at="41.84s" x={1660} y={shaftEnd.y - 70} s={34} c={C.rose} mono align="center" w={400}>13.0001 Hz</Lb>
        <Lb at="45.24s" x={1660} y={shaftEnd.y + 30} s={34} c={C.green} mono align="center" w={400}>✓ 0.0008%</Lb>
      </> : null}
      <Footnote />
    </>
  );
};

// S5-2: the pin's gear lifted out of mesh like a stone nut; ghost edges round a late toggle
export const F18: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const B = {x: 460, y: 440, s: 1};
  const lift = S.ease('3.12s', 20);
  const T0 = 300, TP = 56, TY = 740, HI = 806, LO = 870;
  const ticksP = S.ease('17.04s', 30);
  const trace = S.ease('18.56s', 30);
  const LATE = 13; // the toggle that lands late (tick index)
  const lateD = S.on('33.84s') ? 26 : 0;
  const ticks = Array.from({length: 27}, (_, k) => T0 + k * TP);
  const edges = ticks.filter((_, k) => k % 2 === 1).map(x => x + (Math.round((x - T0) / TP) === LATE ? lateD : 0));
  const smear = S.ease('36.48s', 16);
  const run = S.at('8.64s');
  const tg = S.f > run ? Math.floor((S.f - run) / 14) : 0;
  const cnt = tg % 2;
  const other = S.ease('30.40s', 14);
  const wait = S.on('32.40s') && !S.on('33.84s');
  const dotP = S.on('32.40s') ? Math.min(1, S.lin('32.40s', 10)) : 0;
  return (
    <>
      <H color={C.rose} at="0.10s">Or count in software</H>
      <Header />
      <Illus x={140} y={230} at="0.96s" />
      <Svg>
        <g opacity={S.ease('0.96s', 14)}>
          <Board {...B} timer={1} btnShow={0} led={S.on('18.56s') ? (edges.filter(e => e < lerp(T0, 1780, trace)).length % 2) : 0} pinLbl={false} />
          {/* meshed gears between the timer block and the LED's pin (illustration) */}
          <line x1={B.x + 150} y1={B.y + 110} x2={B.x + 250} y2={B.y + 110} stroke={TIMBER} strokeWidth={8} />
          <Gear x={B.x + 250} y={B.y + 110} r={34} teeth={10} ang={S.f * (lift > 0.5 ? 2 : 4)} />
          <g transform={`translate(${lift * 30} ${-lift * 34})`}>
            <Gear x={B.x + 318} y={B.y + 110} r={34} teeth={10} ang={lift > 0.5 ? 9 : -S.f * 4 + 18} />
            <line x1={B.x + 318} y1={B.y + 110} x2={B.x + 318} y2={B.y - 60} stroke={TIMBER} strokeWidth={8} />
          </g>
        </g>
        {/* timer → ISR card */}
        {S.on('6.80s') ? <Draw d={`M${B.x + 80},${B.y + 140} L${B.x + 80},${B.y + 220} L1060,${B.y + 220} L1060,420`} p={S.ease('6.80s', 18)} c={C.rose} w={5} /> : null}
        {wait ? <circle cx={1060} cy={lerp(B.y + 220, 440, dotP)} r={12} fill={C.rose} /> : null}
        {/* scope */}
        <Scope x={100} y={700} w={1720} h={240} o={S.ease('17.04s', 14)} />
        {ticksP > 0 ? ticks.map((x, k) => <line key={k} x1={x} y1={TY - 26} x2={x} y2={TY + 10} stroke={C.rose} strokeWidth={4} opacity={clamp01(ticksP * 27 - k)} />) : null}
        {trace > 0 ? <g opacity={1 - 0.6 * smear}><Draw d={sqEdges(T0, 1790, HI, LO, edges)} p={trace} c={C.gold} w={5} /></g> : null}
        {smear > 0 ? [-9, -4, 4, 9].map((o, j) => <path key={j} d={sqEdges(T0, 1790, HI, LO, edges.map((e, i) => e + o * ((i * 7 + j * 3) % 5) / 3))} fill="none" stroke={C.gold} strokeWidth={3} opacity={0.3 * smear} />) : null}
        {lateD > 0 ? (() => { const x = T0 + LATE * TP; return <g opacity={S.ease('33.84s', 10)}>
          <line x1={x} y1={HI - 30} x2={x} y2={LO + 10} stroke={C.red} strokeWidth={2} strokeDasharray="5 5" />
          <path d={`M${x},${HI - 20} L${x + lateD},${HI - 20}`} stroke={C.red} strokeWidth={5} />
        </g>; })() : null}
        {S.on('34.88s') ? <line x1={T0} y1={(HI + LO) / 2} x2={T0 + (1790 - T0) * S.ease('34.88s', 20)} y2={(HI + LO) / 2} stroke={C.gold} strokeWidth={3} strokeDasharray="12 9" /> : null}
      </Svg>
      <Lb at="4.40s" x={B.x + 400} y={B.y + 30} s={28} c={C.slate}><Pill c={C.slate} s={26}>disconnected</Pill></Lb>
      <Lb at="11.04s" x={1080} y={480} s={30} c={C.gold} mono>timer: 26 Hz</Lb>
      <Lb at="13.60s" x={1340} y={480} s={30} c={C.text} mono>666 × 231 ⇒ 26.00003 Hz</Lb>
      {/* the ISR card (sketch) and another interrupt in front of it */}
      <Illus x={1080} y={210} t="sketch" at="8.64s" />
      <CodeCard at="6.80s" x={1080} y={250} w={760} s={27} color={C.rose}
        title={<span style={{color: S.on('26.56s') ? C.rose : C.dim}}>{'timer interrupt (26 Hz):'}</span>}
        lines={S.on('8.64s') ? [{t: '    count = count + 1', g: C.rose}, {t: '    if count is 2: toggle LED, count = 0', g: C.rose}] : [{t: ' ', g: C.rose}, {t: ' ', g: C.rose}]}
        lit={S.on('8.64s') && !S.on('s2') ? (S.f - run) % 14 < 7 ? [0] : (cnt ? [1] : []) : []}>
        {S.on('26.56s') ? <div style={{position: 'absolute', inset: -4, borderRadius: 20, border: `4px solid ${rgba(C.rose, S.ease('26.56s', 10))}`, boxShadow: `0 0 30px ${rgba(C.rose, 0.4 * S.ease('26.56s', 10))}`}} /> : null}
      </CodeCard>
      {other > 0 ? <div style={{position: 'absolute', left: 1180, top: 330 - (1 - other) * 80, width: 560, opacity: other, boxSizing: 'border-box', padding: '16px 22px', borderRadius: 16, background: '#2a1f2c', border: `3px solid ${C.rose}`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
        <div style={txt(28, 700, C.text)}>another interrupt</div>
        <div style={{height: 10, borderRadius: 5, marginTop: 12, background: rgba(C.rose, 0.3)}}><div style={{width: `${clamp01((S.f - S.at('30.40s')) / 110) * 100}%`, height: 10, borderRadius: 5, background: C.rose}} /></div>
        <div style={{...txt(24, 600, C.dim), marginTop: 8}}>running…</div>
      </div> : null}
      {wait ? <Lb at="32.40s" x={1040} y={596} s={26} c={C.rose} align="right" w={400}>timer fired: waiting</Lb> : null}
      <Lb at="17.04s" x={120} y={TY - 22} s={24} c={C.rose}>interrupts</Lb>
      <Lb at="18.56s" x={120} y={HI + 14} s={24} c={C.gold}>LED</Lb>
      <Lb at="20.32s" x={1100} y={630} s={30} c={C.gold}>13 toggles a second</Lb>
      <Lb at="22.24s" x={1480} y={630} s={30} c={C.text}>· 6.5 Hz blink</Lb>
      <Lb at="33.84s" x={T0 + LATE * TP + 40} y={HI - 66} s={28} c={C.red} wt={700}>late</Lb>
      <Lb at="34.88s" x={1780} y={LO + 20} s={26} c={C.gold} align="right" w={600}>average: right</Lb>
      <Footnote />
    </>
  );
};
