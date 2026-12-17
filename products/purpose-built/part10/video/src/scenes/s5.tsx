// Scenes for section 5: The vector table (S5-1 … S5-5)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Bx, Isr, CodeCard, codeLineY, LoopRing, Mcu, PillAt, Pill, Mark, lapAng, lerp, clamp01, txt, Tx, Draw, mix} from '../motifs';

// S5-1: one pointer tile (callback S1-1) cloned into a column; assembly lines morphing into an array
const ASM = ['__vectors_table', 'DCD sfe(CSTACK)', 'DCD Reset_Handler', 'DCD NMI_Handler', '…'];
const ARR = ['{ Reset_Handler,', '  NMI_Handler,', '  … }', '', ''];
const morph = (a: string, b: string, p: number) => {
  const n = Math.max(a.length, b.length), k = Math.round(n * clamp01(p));
  return (b.padEnd(n, ' ').slice(0, k) + a.padEnd(n, ' ').slice(k)).replace(/\s+$/, '');
};
export const F14: React.FC = () => {
  const S = useS();
  const CX = 190, CY = 300, RW = 240, RH = 70, GAP = 20;
  const N = 6;
  const clone = S.ease('5.36s', 18);
  const bright = S.ease('4.08s', 10) * (1 - clone);
  const slot = S.ease('13.12s', 14);
  const morphP = S.lin('19.80s', S.at('23.0s') - S.at('19.80s'));
  const tokP = S.ease('16.20s', 14);
  return (
    <>
      <H color={C.teal} at="0.10s">An array of function pointers</H>
      {/* the slate memory strip it slots into */}
      {slot > 0 ? (
        <div style={{position: 'absolute', left: CX - 60, top: 240, width: RW + 120, height: 770, borderRadius: 16, border: `3px solid ${rgba(C.slate, 0.7 * slot)}`, background: rgba(C.slate, 0.07 * slot)}}>
          <div style={{position: 'absolute', left: 14, bottom: 10, ...txt(24, 700, C.slate), opacity: slot}}>memory</div>
        </div>
      ) : null}
      <Svg>
        {Array.from({length: N}, (_, i) => {
          const y = CY + i * (RH + GAP) * clone + RH / 2;
          const k = i === 0 ? '1.36s' : '7.92s';
          const d = i === 0 ? 0 : Math.round((i - 1) * ((S.at('9.04s') - S.at('7.92s')) / (N - 2)));
          if (i > 0 && clone <= 0) return null;
          const ty = i === 0 ? CY + RH / 2 + 60 * (1 - clone) : CY + i * (RH + GAP) + RH / 2;
          return <Arrow key={i} x1={CX + RW + 8} y1={y} x2={620} y2={ty} at={k} d={d} color={C.teal} w={4} />;
        })}
        {tokP > 0 && tokP < 1 ? <circle cx={lerp(CX - 120, CX + 20, tokP)} cy={CY + 3 * (RH + GAP) + RH / 2} r={14} fill={C.rose} stroke={C.text} strokeWidth={3} /> : null}
      </Svg>
      {Array.from({length: N}, (_, i) => {
        if (i > 0 && clone <= 0) return null;
        const y = CY + i * (RH + GAP) * clone;
        const read = i === 3 && S.on('16.20s', 14) ? 1 : 0;
        return (
          <div key={i} style={{position: 'absolute', left: CX, top: y, width: RW, height: RH, opacity: i === 0 ? S.ease('1.36s', 10) : clone}}>
            <Bx x={0} y={0} w={RW} h={RH} c={clone > 0.5 ? C.rose : C.blue} mono s={28} fill={0.14 + 0.25 * bright + 0.35 * read}>handler</Bx>
            {S.on('6.32s') ? <div style={{position: 'absolute', left: -40, top: 18, ...txt(28, 800, C.rose, true), opacity: S.ease('6.32s', 8)}}>{i}</div> : null}
          </div>
        );
      })}
      {Array.from({length: N}, (_, i) => {
        const k = i === 0 ? '1.36s' : '7.92s';
        const d = i === 0 ? 0 : Math.round((i - 1) * ((S.at('9.04s') - S.at('7.92s')) / (N - 2)));
        if (i > 0 && clone <= 0) return null;
        const y = i === 0 ? CY + 60 * (1 - clone) : CY + i * (RH + GAP);
        return <In key={'h' + i} at={k} d={d + 8} x={630} y={y} w={230} h={RH} from="left"><Bx x={0} y={0} w={230} h={RH} c={C.blue} s={26}>{`handler ${i}`}</Bx></In>;
      })}
      <Lb at="11.12s" x={CX - 60} y={250 - 4} s={30} c={C.rose} style={{transform: 'translateY(-20px)'}}>interrupt vector table</Lb>
      <Lb at="13.12s" x={CX - 60 + RW + 130} y={CY + N * (RH + GAP) + 4} s={26} c={C.gold}>a fixed place in memory</Lb>
      {/* the code card: assembly, then the array */}
      {S.on('18.80s') ? (
        <In at="18.80s" x={980} y={300} w={820} from="right">
          <CodeCard x={0} y={0} w={820} s={34} lines={ASM.map((a, i) => ({t: morphP > 0 ? morph(a, ARR[i], morphP * 1.3 - i * 0.08) : a, g: morphP > 0.6 ? (ARR[i] ? C.teal : undefined) : C.slate}))} />
        </In>
      ) : null}
      <PillAt at="22.4s" x={1000} y={640} c={C.teal} s={30}>an array of function pointers</PillAt>
      <Lb at="23.36s" x={1000} y={720} s={30} c={C.dim} it>you already know this</Lb>
    </>
  );
};

// S5-2: every unclaimed row's arrow converging on one default card; a frozen device versus a hitch in the loop
export const F15: React.FC = () => {
  const S = useS();
  const CX = 300, CY = 300, RW = 260, RH = 75, GAP = 22;
  const N = 6;
  const claimed = [0, 5];
  const DX = 900, DY = 430, DW = 400, DH = 190;
  const unc = [1, 2, 3, 4];
  const ret = S.on('21.84s');
  // the loop: laps, freezes on "stops", resumes on "return", hitches on "slowdown,"
  const fz = S.at('13.44s'), rs = S.at('21.84s'), hc = S.at('25.84s');
  const ang = lapAng(S.f, 0, 50, [[fz, rs], [hc, hc + 9]]);
  const hitch = S.f >= hc && S.f < hc + 9 ? 1 : 0;
  const dev = S.ease('16.56s', 14);
  const frozen = S.on('17.72s') && !ret ? 1 : 0;
  const intr1 = S.lin('13.44s', 14), intr2 = S.lin('23.6s', 14);
  const tokIn = (p: number) => {
    if (p <= 0 || p >= 1) return null;
    const ry = CY + 2 * (RH + GAP) + RH / 2;
    const x = p < 0.3 ? lerp(CX - 160, CX, p / 0.3) : lerp(CX + RW, DX, (p - 0.3) / 0.7);
    const y = p < 0.3 ? ry : lerp(ry, DY + DH / 2, (p - 0.3) / 0.7);
    return <circle cx={x} cy={y} r={14} fill={C.rose} stroke={C.text} strokeWidth={3} />;
  };
  const spin = S.on('10.80s') && !ret ? (S.f - S.at('10.80s')) * 10 : 0;
  return (
    <>
      <H color={C.teal} at="0.10s">Placeholders</H>
      <Svg>
        {claimed.map(i => {
          const y = CY + i * (RH + GAP) + RH / 2;
          return <Arrow key={i} x1={CX + RW + 8} y1={y} x2={DX - 8} y2={i === 0 ? 300 : 860} at="0.24s" color={C.teal} w={4} />;
        })}
        {unc.map((i, n) => {
          const y = CY + i * (RH + GAP) + RH / 2;
          const k = S.ease('4.88s', 12, Math.round(n * (S.at('7.52s') - S.at('4.88s')) / 4));
          if (k <= 0) return <circle key={i} cx={CX + RW + 22} cy={y} r={6} fill={C.dim} />;
          return <Arrow key={i} x1={CX + RW + 8} y1={y} x2={DX - 8} y2={DY + 40 + n * 36} at="4.88s" d={Math.round(n * (S.at('7.52s') - S.at('4.88s')) / 4)} color={C.teal} w={4} />;
        })}
        {tokIn(intr1)}{tokIn(intr2)}
        {/* the main loop, then the shipped device */}
        <g opacity={S.ease('8.72s', 10)}>
          {dev > 0 ? <rect x={1440} y={640} width={300} height={330} rx={36} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} opacity={dev} /> : null}
          {dev > 0 ? <rect x={1470} y={670} width={240} height={220} rx={14} fill={frozen ? rgba(C.dim, 0.25) : '#0f1116'} stroke={rgba(C.slate, 0.6)} strokeWidth={2} opacity={dev} /> : null}
          {dev > 0 ? <circle cx={1590} cy={930} r={14} fill="none" stroke={C.slate} strokeWidth={3} opacity={dev} /> : null}
          <LoopRing cx={1590} cy={780} r={lerp(110, 80, dev)} s={lerp(0.75, 0.55, dev)} ang={ang} hitch={hitch} o={frozen ? 0.5 : 1} />
        </g>
      </Svg>
      {Array.from({length: N}, (_, i) => {
        const lit = i === 2 && (S.on('13.44s', 4) && !S.on('16.56s') || S.on('23.6s', 4) && !S.on('26.96s'));
        return <In key={i} at="0.24s" d={i * 2} x={CX} y={CY + i * (RH + GAP)} w={RW} h={RH} from="fade"><Bx x={0} y={0} w={RW} h={RH} c={C.rose} s={26} mono fill={lit ? 0.45 : 0.12}>{`entry ${i}`}</Bx></In>;
      })}
      <In at="0.24s" x={DX} y={260} w={300} h={80} from="fade"><Bx x={0} y={0} w={300} h={80} c={C.blue} mono s={26}>my handler</Bx></In>
      <In at="0.24s" x={DX} y={820} w={300} h={80} from="fade"><Bx x={0} y={0} w={300} h={80} c={C.blue} mono s={26}>my handler</Bx></In>
      <Lb at="0.24s" x={DX + 320} y={280} s={26} c={C.blue}>claimed</Lb>
      <Lb at="0.24s" x={DX + 320} y={840} s={26} c={C.blue}>claimed</Lb>
      <PillAt at="1.92s" x={CX} y={230} c={C.slate} s={26}>startup code</PillAt>
      <In at="3.20s" x={DX} y={DY} w={DW} h={DH} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.dim}`, background: rgba(C.dim, 0.12), padding: '16px 22px'}}>
          <div style={{...txt(30, 700, C.text, true)}}>Default_Handler</div>
          {S.on('8.72s') ? <div style={{...txt(32, 600, ret ? C.green : C.gold, true), marginTop: 22, opacity: S.ease(ret ? '21.84s' : '8.72s', 8)}}>{ret ? 'return;' : 'while (1);'}</div> : null}
          {spin ? <svg width={60} height={60} style={{position: 'absolute', right: 30, bottom: 30}}><circle cx={30} cy={30} r={22} fill="none" stroke={rgba(C.gold, 0.4)} strokeWidth={3} /><circle cx={30 + 22 * Math.cos(spin * Math.PI / 180)} cy={30 + 22 * Math.sin(spin * Math.PI / 180)} r={7} fill={C.gold} /></svg> : null}
        </div>
      </In>
      <Lb at="8.72s" x={1460} y={590} s={26} c={C.blue} out="16.56s">main loop</Lb>
      <Lb at="8.72s" x={DX} y={DY + DH + 16} s={26} c={C.dim} out="21.84s">while debugging</Lb>
      <Lb at="21.84s" x={DX} y={DY + DH + 16} s={26} c={C.dim}>in a shipped product</Lb>
      <In at="15.60s" x={1440} y={300} out="16.56s" from="pop"><Mark s={36}>you'll notice</Mark></In>
      <Lb at="17.72s" x={1440} y={300} s={32} c={C.red} out="21.84s">✗ worse: frozen</Lb>
      <Lb at="26.96s" x={1380} y={300} w={460} s={30} c={C.text} wrap>still a bug, but no reboot</Lb>
      <Lb at="25.84s" x={1440} y={990 - 40} s={24} c={C.dim} out="26.96s">a hitch</Lb>
    </>
  );
};

// S5-3: a name slid down the table until its letters line up; an address flown into an AIC_SVR slot
const NAMES = ['Reset_Handler', 'NMI_Handler', '…', 'TIM2_IRQHandler', 'TIM3_IRQHandler', '…'];
const AT91 = [
  {t: 'interrupt void Timer1ISR(){', g: C.rose}, {t: '…', g: C.rose}, {t: '}', g: C.rose},
  {t: 'void FoodTimerInit(){', g: C.blue}, {t: '…', g: C.blue},
  {t: 'AT91C_BASE_AIC->AIC_SVR[AT91C_ID_TC1] = // Set TC1 IRQ handler', g: C.lilac},
  {t: '                                        // address in the IVT', g: C.lilac},
  {t: '    (unsigned long)Timer1ISR;           // Source Vector Register,', g: C.lilac},
  {t: '                                        // slot AT91C_ID_TC1', g: C.lilac},
  {t: '…', g: C.blue}, {t: '}', g: C.blue},
];
export const F16: React.FC = () => {
  const S = useS();
  const TX = 1320, TY = 300, RH = 78, TW = 460;
  const s3 = S.ease('17.20s', 14);
  const t1 = 1 - s3;
  // the name strip: lifts off the card, slides down beside the names, then into the TIM2 row
  const lift = S.ease('7.04s', 14);
  const slide = S.ease('7.04s', S.at('10.0s') - S.at('7.04s'), 14);
  const into = S.ease('10.0s', S.at('10.64s') - S.at('10.0s'));
  const sx0 = 150 + 220, sy0 = 400;
  const sx = lerp(lerp(sx0, TX - 470, lift), TX + 22, into);
  const sy = lerp(sy0, lerp(TY + 10, TY + 3 * RH + 10, slide), lift);
  const addr = S.ease('12.76s', 12);
  const wr = S.on('21.16s') ? 1 : 0;
  const fly = S.ease('26.96s', S.at('28.24s') - S.at('26.96s'));
  const en = S.ease('31.96s', 12);
  return (
    <>
      <H color={C.teal} at="0.10s">Two ways in</H>
      {/* the named table */}
      <div style={{position: 'absolute', inset: 0, opacity: t1}}>
        <Lb at="1.68s" x={TX} y={TY - 56} s={28} c={C.rose}>vector table</Lb>
        {NAMES.map((n, i) => (
          <In key={i} at="1.68s" d={i * 2} x={TX} y={TY + i * RH} w={TW} h={RH - 10} from="fade">
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${i === 3 && addr > 0 ? C.teal : rgba(C.rose, 0.6)}`, background: rgba(i === 3 && addr > 0 ? C.teal : C.rose, 0.1 + 0.15 * (i === 3 ? addr : 0)), display: 'flex', alignItems: 'center', padding: '0 22px', ...txt(30, 600, C.text, true)}}>{n}</div>
          </In>
        ))}
        {S.on('7.04s') ? <div style={{position: 'absolute', left: sx, top: sy, padding: '6px 0', ...txt(30, 700, C.teal, true), background: into < 1 ? rgba(C.teal, 0.15) : 'transparent', border: `2px solid ${rgba(C.teal, into < 1 ? 0.8 : 0)}`, borderRadius: 8, paddingLeft: into < 1 ? 10 : 0, paddingRight: 10}}>TIM2_IRQHandler</div> : null}
        <In at="6.00s" x={100} y={360} w={900}><CodeCard x={0} y={0} w={900} s={32} lines={[{t: 'void TIM2_IRQHandler(void) { … }', g: C.rose, hl: S.ease('7.04s', 8) * (1 - S.ease('10.64s', 10))}]} /></In>
        <PillAt at="5.24s" x={100} y={280} c={C.teal} s={28}>vendor's HAL</PillAt>
        <Svg>
          {S.on('11.88s') ? <g opacity={S.ease('11.88s', 10)}><rect x={760} y={640} width={240} height={110} rx={16} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={4} /><Tx x={880} y={706} s={32} c={C.teal}>linker</Tx></g> : null}
          {S.on('12.76s') ? <Arrow x1={1000} y1={680} x2={TX - 10} y2={TY + 3 * RH + 30} at="12.76s" color={C.teal} w={5} /> : null}
        </Svg>
        <Lb at="12.76s" x={TX + TW + 10 - 160} y={TY + 3 * RH + 18} s={24} c={C.teal}>← address</Lb>
        <Lb at="14.24s" x={100} y={860} s={36} c={C.text}>same name: the tools wire it up</Lb>
      </div>
      {/* the second way: write it in yourself */}
      {s3 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s3}}>
          <CodeCard x={80} y={250} w={1120} s={26} lines={AT91.map((l, i) => ({...l, hl: wr && i >= 5 && i <= 8 ? 1 : 0, hc: C.lilac}))} />
          <Lb at="17.20s" x={1280} y={250} s={28} c={C.dim} wrap w={540}>on other processors: write the address yourself</Lb>
        </div>
      ) : null}
      {S.on('24.96s') ? (
        <div style={{position: 'absolute', left: 1280, top: 420, opacity: S.ease('24.96s', 10)}}>
          <div style={{...txt(30, 800, C.lilac, true), marginBottom: 10}}>AIC_SVR[]</div>
          {['…', 'AT91C_ID_TC1', '…'].map((r, i) => (
            <div key={i} style={{width: 520, height: 64, boxSizing: 'border-box', borderRadius: 8, border: `2px solid ${C.lilac}`, background: rgba(C.lilac, i === 1 ? 0.1 + 0.2 * fly : 0.06), marginTop: 8, display: 'flex', alignItems: 'center', padding: '0 14px', ...txt(24, 600, C.dim, true)}}>
              {i === 1 && fly >= 1 ? <span style={{color: C.text}}>(unsigned long)Timer1ISR</span> : `[${r}]`}
            </div>
          ))}
        </div>
      ) : null}
      {fly > 0 && fly < 1 ? <div style={{position: 'absolute', left: lerp(200, 1294, fly), top: lerp(codeLineY(250, 7, 26) - 16, 420 + 46 + 72 + 16, fly), ...txt(24, 700, C.text, true), background: rgba(C.lilac, 0.3), borderRadius: 6, padding: '2px 8px'}}>(unsigned long)Timer1ISR</div> : null}
      <PillAt at="28.24s" x={1280} y={680} c={C.lilac} s={28}>timer channel 1</PillAt>
      <PillAt at="29.68s" x={80} y={760} c={C.lilac} s={30}>1 · write the address</PillAt>
      <Svg>
        {S.on('29.68s') ? (
          <g transform="translate(560,790)" opacity={S.ease('29.68s', 10)}>
            <rect x={0} y={-24} width={96} height={48} rx={24} fill={rgba(en > 0.5 ? C.green : C.dim, 0.3)} stroke={en > 0.5 ? C.green : C.dim} strokeWidth={3} />
            <circle cx={lerp(24, 72, en)} cy={0} r={18} fill={en > 0.5 ? C.green : C.dim} />
          </g>
        ) : null}
      </Svg>
      <Lb at="31.96s" x={680} y={766} s={30} c={C.green}>2 · then enable</Lb>
      <Lb at="29.68s" x={80} y={850} s={28} c={C.dim}>when you initialize the interrupt, before you enable it</Lb>
    </>
  );
};

// S5-4: the array lifted off the code card and docked at address zero
const G17 = [
  '__attribute__ ((section(".isr_vector")))',
  'void (* const g_pfnVectors[])(void) = {',
  '  // Core Level - CM3',
  '  (void (*)(void))&_estack, // The initial stack pointer',
  '  Reset_Handler,     // This is the very beginning of running',
  '  NMI_Handler,       // Nonmaskable fault handler',
  '  …',
  '  TIM2_IRQHandler,   // TIM2 global interrupt',
  '  TIM3_IRQHandler,',
  '  TIM4_IRQHandler,',
  '  …',
  '}',
];
export const F17: React.FC = () => {
  const S = useS();
  const X = 80, Y = 240, W = 1080, s = 25;
  const build = S.lin('2.40s', 40) * G17.length;
  const ly = (i: number) => codeLineY(Y, i, s);
  const hl = (i: number) => {
    if (i === 0 && S.on('3.84s') && !S.on('6.80s')) return 1;
    if (i === 1 && S.on('14.56s') && !S.on('17.68s')) return 1;
    if (i === 3 && S.on('17.68s') && !S.on('24.40s')) return 1;
    if (i === 4 && S.on('25.12s') && !S.on('29.76s')) return 1;
    return 0;
  };
  const nudge = S.ease('17.68s', 10) * (1 - S.ease('24.40s', 10));
  const dock = S.ease('12.64s', 22);
  const MX = 1420, MY = 300, MW = 400;
  const read = S.ease('37.28s', 12);
  return (
    <>
      <H color={C.teal} at="0.10s">The table in startup code</H>
      <CodeCard x={X} y={Y} w={W} s={s} show={build} lines={G17.map((t, i) => ({t, g: i < 2 ? C.teal : C.rose, hl: hl(i), hc: i === 3 ? C.lilac : C.gold, dx: i === 3 ? 30 * nudge : 0}))} style={{}} />
      {/* entry 0 nudged out */}
      {S.on('23.12s') && S.f < S.at('24.40s') ? <div style={{position: 'absolute', left: X + 30 + s * 1.1 + 2 * s * 0.6, top: ly(3) - s * 0.75, width: 16 * s * 0.6, height: s * 1.5, border: `3px solid ${C.lilac}`, borderRadius: 6}} /> : null}
      {S.on('14.56s') && !S.on('17.68s') ? <div style={{position: 'absolute', left: X + s * 1.1 + 4 * s * 0.6, top: ly(1) - s * 0.75, width: 9 * s * 0.6, height: s * 1.5, border: `3px solid ${C.gold}`, borderRadius: 6}} /> : null}
      <PillAt at="6.80s" x={X + 760} y={Y - 30} c={C.teal} s={26} mono>.isr_vector</PillAt>
      {/* the memory map */}
      {S.on('8.56s') ? (
        <div style={{position: 'absolute', left: MX, top: lerp(500, MY, S.ease('8.56s', 16)), width: MW, height: 660, opacity: S.ease('8.56s', 12), boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.08)}}>
          <div style={{position: 'absolute', left: 0, top: -40, ...txt(26, 700, C.slate)}}>memory map</div>
          <div style={{position: 'absolute', right: MW + 10, top: 4, ...txt(24, 700, C.dim, true)}}>0x00000000</div>
        </div>
      ) : null}
      {dock > 0 ? (
        <div style={{position: 'absolute', left: lerp(X + 40, MX + 10, dock), top: lerp(ly(4), MY + 10, dock), width: lerp(600, MW - 20, dock), opacity: Math.min(1, dock * 3), boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.teal}`, background: '#12202a', padding: '6px 10px'}}>
          {['entry 0: &_estack', 'entry 1: Reset_Handler', 'entry 2: NMI_Handler', '…'].map((r, i) => (
            <div key={i} style={{...txt(22, 600, i === 1 && read > 0 ? C.gold : C.text, true), padding: '3px 0', borderBottom: i < 3 ? `1px solid ${rgba(C.teal, 0.3)}` : undefined}}>{r}</div>
          ))}
        </div>
      ) : null}
      {/* tags under the card */}
      <Lb at="14.56s" x={X} y={760} s={30} c={C.gold} out="17.68s">an array of constant function pointers</Lb>
      <Lb at="18.92s" x={X} y={760} s={30} c={C.text} out="24.40s">entry 0: initial stack pointer</Lb>
      <PillAt at="20.84s" x={X} y={810} c={C.lilac} s={28} out="24.40s">an address, not a function</PillAt>
      <Lb at="25.12s" x={X} y={760} s={30} c={C.text} out="29.76s">entry 1: the reset vector</Lb>
      <Lb at="27.44s" x={X} y={810} s={28} c={C.dim} out="29.76s">runs at power-on and after every reset</Lb>
      {/* brackets: exceptions, peripherals */}
      <Svg>
        {S.on('30.40s') ? <path d={`M${X + W + 14},${ly(3) - 14} L${X + W + 30},${ly(3) - 14} L${X + W + 30},${ly(6) + 14} L${X + W + 14},${ly(6) + 14}`} fill="none" stroke={C.rose} strokeWidth={4} opacity={S.ease('30.40s', 8)} /> : null}
        {S.on('32.08s') ? <path d={`M${X + W + 14},${ly(7) - 14} L${X + W + 30},${ly(7) - 14} L${X + W + 30},${ly(10) + 14} L${X + W + 14},${ly(10) + 14}`} fill="none" stroke={C.rose} strokeWidth={4} opacity={S.ease('32.08s', 8)} /> : null}
        {S.on('36.32s') ? (
          <g opacity={S.ease('36.32s', 8)}>
            <Mcu x={180} y={830} w={200} h={130} n={3} />
            <g transform="translate(280,895)"><rect x={-40} y={-18} width={80} height={36} rx={18} fill={rgba(C.green, 0.25)} stroke={C.green} strokeWidth={3} /><circle cx={lerp(-22, 22, S.ease('36.32s', 8))} cy={0} r={13} fill={C.green} /></g>
          </g>
        ) : null}
        {read > 0 ? <Arrow x1={MX - 30} y1={MY + 60} x2={MX + 6} y2={MY + 60} at="37.28s" color={C.gold} w={5} /> : null}
        {S.on('38.48s') ? <Arrow x1={MX + MW / 2} y1={MY + 180} x2={1380} y2={880} at="38.48s" color={C.gold} w={5} bend={-60} /> : null}
      </Svg>
      <Lb at="30.40s" x={X + W + 44} y={ly(4) - 20} s={28} c={C.rose}>exceptions</Lb>
      <Lb at="32.08s" x={X + W + 44} y={ly(8) - 20} s={28} c={C.rose}>peripherals</Lb>
      <Lb at="36.32s" x={420} y={870} s={26} c={C.green}>power on</Lb>
      <In at="38.48s" x={1080} y={880} w={300} h={80} from="pop"><Isr x={0} y={0} w={300} h={80} t="Reset_Handler" s={28} style={{alignItems: 'center'}} /></In>
    </>
  );
};

// S5-5: a token hopping down the address column four bytes a hop, its hops counted
const NM: Record<number, string> = {0: 'initial stack pointer', 1: 'Reset_Handler', 2: 'NMI_Handler', 20: 'Timer3_IRQHandler', 21: 'UART0_IRQHandler'};
const hex = (n: number) => '0x' + (n * 4).toString(16).toUpperCase().padStart(2, '0');
export const F18: React.FC = () => {
  const S = useS();
  const CX = 560, CY = 250, RW = 420, RH = 31;
  const ry = (i: number) => CY + i * RH;
  const filled = S.on('9.60s') ? Math.min(22, Math.floor((S.f - S.at('9.60s')) / 1.2) + 1) : S.on('5.60s') ? 1 : 0;
  // token: 20, hopping 18.32 → ~20.2 s; then 21, hopping fast from 38.43 s
  const hop1 = S.on('18.32s') ? Math.min(20, Math.floor((S.f - S.at('18.32s')) / 2.7)) : -1;
  const second = S.on('s4');
  const hop2 = S.on('38.43s') ? Math.min(21, Math.floor((S.f - S.at('38.43s')) / 1.6)) : -1;
  const pos = second ? hop2 : hop1;
  const tokY = pos < 0 ? CY - 44 : ry(pos) + RH / 2;
  const tokN = second ? '21' : '20';
  const showTok = second ? S.on('30.88s') : S.on('15.36s');
  const lit20 = S.on('24.08s') && !second, lit21 = S.on('41.79s');
  const strip = second ? (S.on('40.31s') ? 1 : 0) : (S.on('20.28s') ? 1 : 0);
  const done = second ? S.on('41.79s') : S.on('22.08s');
  return (
    <>
      <H color={C.teal} at="0.10s">The lookup</H>
      {S.on('3.36s') ? (
        <div style={{position: 'absolute', left: CX, top: CY - 6, width: RW, height: 22 * RH + 12, opacity: S.ease('3.36s', 10), boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.07)}} />
      ) : null}
      <Lb at="3.36s" x={CX} y={CY - 50} s={26} c={C.slate}>code space</Lb>
      {Array.from({length: 22}, (_, i) => {
        if (i >= filled) return null;
        const lit = (i === 20 && lit20) || (i === 21 && lit21);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: ry(i), width: 1920, height: RH}}>
            <div style={{position: 'absolute', left: CX - 90, top: 2, ...txt(22, 600, C.dim, true)}}>{hex(i)}</div>
            <div style={{position: 'absolute', left: CX + 6, top: 1, width: RW - 12, height: RH - 4, borderRadius: 5, background: lit ? rgba(C.rose, 0.4) : 'transparent', borderBottom: `1px solid ${rgba(C.slate, 0.3)}`, paddingLeft: 12, ...txt(22, 600, NM[i] ? C.text : C.dim, true)}}>{NM[i] ?? '…'}</div>
            <div style={{position: 'absolute', left: CX + RW + 12, top: 2, ...txt(22, 800, C.rose, true)}}>{i}</div>
          </div>
        );
      })}
      <Svg>
        {S.on('10.80s') ? <path d={`M${CX - 104},${ry(0)} L${CX - 116},${ry(0)} L${CX - 116},${ry(3)} L${CX - 104},${ry(3)}`} fill="none" stroke={C.dim} strokeWidth={3} opacity={S.ease('10.80s', 8)} /> : null}
        {S.on('12.48s') ? <path d={`M${CX - 104},${ry(20)} L${CX - 116},${ry(20)} L${CX - 116},${ry(22)} L${CX - 104},${ry(22)}`} fill="none" stroke={C.dim} strokeWidth={3} opacity={S.ease('12.48s', 8)} /> : null}
        {S.on('25.20s') && !second ? <Arrow x1={CX + RW + 50} y1={ry(20) + RH / 2} x2={1240} y2={742} at="25.20s" color={C.rose} w={5} bend={-40} /> : null}
      </Svg>
      <Lb at="10.80s" x={CX - 410} y={ry(1) - 4} w={280} s={26} c={C.dim} right>exceptions</Lb>
      <Lb at="12.48s" x={CX - 410} y={ry(20) + 10} w={280} s={26} c={C.dim} right>peripheral interrupts</Lb>
      <Lb at="9.60s" x={CX - 410} y={ry(8)} w={280} s={26} c={C.dim} right wrap>one 32-bit address: four bytes</Lb>
      {/* the token */}
      {showTok ? (
        <div style={{position: 'absolute', left: CX + RW + 60, top: tokY - 26, width: 76, height: 52, borderRadius: 26, background: C.rose, ...txt(30, 800, C.bg, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{tokN}</div>
      ) : null}
      {showTok && pos >= 0 ? <div style={{position: 'absolute', left: CX + RW + 150, top: tokY - 18, ...txt(26, 700, C.dim, true)}}>{`hop ${pos}`}</div> : null}
      <Lb at="17.36s" x={CX + RW + 150} y={CY - 62} s={28} c={C.rose} out="18.32s">timer 3</Lb>
      {/* the strip */}
      {strip ? (
        <div style={{position: 'absolute', left: 1180, top: 330, padding: '12px 22px', borderRadius: 12, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.12), ...txt(40, 700, C.text, true), transform: S.on('27.36s') && !S.on('28.0s') && !second ? 'scale(1.06)' : undefined}}>
          {second ? '21 × 4 = 84' : '20 × 4 = 80'}{done ? <span style={{color: C.lilac}}>{second ? ' = 0x54' : ' = 0x50'}</span> : null}
        </div>
      ) : null}
      <In at="25.20s" x={1250} y={700} w={360} h={84} out="s4" from="pop"><Isr x={0} y={0} w={360} h={84} t="timer 3 handler" s={28} style={{alignItems: 'center'}} /></In>
      <Lb at="27.36s" x={1180} y={440} s={30} c={C.dim} out="s4">multiply, and read</Lb>
      <In at="32.40s" x={1250} y={560} w={620} from="fade">
        <div style={{...txt(34, 700, C.text), whiteSpace: 'normal', lineHeight: 1.3}}>Interrupt 21 arrives. Which address does the processor read?</div>
      </In>
      <In at="43.23s" x={1180} y={720} from="pop"><Mark ok s={36}>UART0_IRQHandler</Mark></In>
      <Ring x={1760} y={190} />
    </>
  );
};
