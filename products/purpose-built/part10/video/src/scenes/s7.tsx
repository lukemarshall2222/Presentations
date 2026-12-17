// Scenes for section 7: Acknowledge it (S7-1, S7-2, S7-3)
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, RegRow, bitsOf, Bx, Isr, CodeCard, Panel, Lamp, ChipG, PillAt, Pill, Mark, lerp, clamp01, txt, Tx, Draw, mix} from '../motifs';

const hexs = (v: number) => {
  const b = v.toString(2).padStart(8, '0');
  return `${b.slice(0, 4)} ${b.slice(4)} = 0x${v.toString(16).toUpperCase().padStart(2, '0')}`;
};

// S7-1: the copy away from home
export const F23: React.FC = () => {
  const S = useS();
  const RX = 420, RY = 300, CELL = 80;
  const regV = S.on('34.08s') ? 0x84 : S.on('31.28s') ? 0x84 : S.on('26.32s') ? 0x81 : 0x80;
  const shown = S.on('15.44s');
  const away = S.on('16.64s') && !S.on('31.28s');
  const valV = S.on('20.00s') ? 0x84 : 0x80;
  const drop = S.ease('31.28s', 16);
  const lostBlink = S.on('34.08s') ? (Math.floor((S.f - S.at('34.08s')) / 5) % 2 === 0 && S.f < S.at('34.08s') + 25 ? 1 : 0) : 0;
  const closeUp = S.ease('42.64s', 16);
  // three step boxes and two gaps; they close up into one on "atomic:"
  const SB = [420, 800, 1180].map((x, i) => lerp(x, 560 + i * 260, closeUp));
  const gapsLit = S.on('36.48s') && !S.on('42.64s') ? 1 : 0;
  const isr = S.ease('24.16s', 14);
  return (
    <>
      <H color={C.lilac} at="0.10s">Read, modify, write, interrupted</H>
      {S.on('2.56s') ? <RegRow x={RX} y={RY} cell={CELL} bits={shown ? bitsOf(regV) : Array(8).fill(0)} o={S.ease('2.56s', 10)} label="register" red={[0, 0, 0, 0, 0, 0, 0, lostBlink]} lit={S.on('26.32s') && !S.on('31.28s') ? [0, 0, 0, 0, 0, 0, 0, 1] : []} /> : null}
      {away ? <div style={{position: 'absolute', left: RX - 10, top: RY - 10, width: 8 * CELL + 14, height: CELL + 14, border: `3px dashed ${C.blue}`, borderRadius: 12}} /> : null}
      {shown ? <div style={{position: 'absolute', left: RX + 8 * CELL + 20, top: RY + 18, ...txt(32, 700, C.lilac, true)}}>{hexs(regV)}</div> : null}
      <Lb at="16.64s" x={RX} y={RY + CELL + 12} s={26} c={C.blue} it out="31.28s">the copy is away</Lb>
      {S.on('28.40s') ? <Illus x={RX + 8 * CELL + 20} y={RY - 40} t="illustration" /> : null}
      <In at="5.92s" x={1500} y={RY} w={280} h={74} from="pop"><Bx x={0} y={0} w={280} h={74} c={C.blue} s={30}>a variable</Bx></In>
      <Lb at="5.92s" x={1440} y={RY + 12} s={40} c={C.dim}>≠</Lb>
      <In at="8.00s" x={RX} y={RY + 130} from="fade"><div style={{...txt(34, 600, C.text, true)}}>memoryReg |= 0x01;</div></In>
      {/* the three steps and their gaps */}
      {S.on('12.00s') ? (
        <>
          {[0, 1].map(g => <div key={g} style={{position: 'absolute', left: SB[g] + 260, top: 500, width: lerp(120, 0, closeUp), height: 70, boxSizing: 'border-box', borderRadius: 10, border: `3px dashed ${gapsLit ? C.rose : rgba(C.slate, 0.5)}`, background: rgba(C.rose, 0.18 * gapsLit), opacity: S.ease('12.00s', 10) * (1 - closeUp)}} />)}
          {['read', 'modify', 'write'].map((t, i) => (
            <div key={t} style={{position: 'absolute', left: SB[i], top: 500, width: 260, height: 70, opacity: S.ease('12.00s', 10, i * 3)}}>
              <Bx x={0} y={0} w={260} h={70} c={closeUp > 0.9 ? C.green : C.blue} s={32}>{t}</Bx>
            </div>
          ))}
        </>
      ) : null}
      {/* the ISR slips into the second gap */}
      {isr > 0 ? <div style={{position: 'absolute', left: 1065, top: lerp(380, 500, isr), opacity: isr * (1 - S.ease('31.28s', 12))}}><Isr x={0} y={0} w={110} h={70} t="ISR" s={28} style={{alignItems: 'center', padding: 0}} /></div> : null}
      <Svg>
        {S.on('26.32s') && !S.on('31.28s') ? <Arrow x1={1120} y1={500} x2={RX + 7 * CELL + 37} y2={RY + CELL + 6} at="26.32s" color={C.rose} w={4} /> : null}
      </Svg>
      {/* the processor and its copy */}
      {S.on('16.64s') ? (
        <div style={{position: 'absolute', left: RX, top: 620, width: 1020, height: 330, boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.07), opacity: S.ease('16.64s', 10)}}>
          <div style={{position: 'absolute', right: 18, bottom: 12, ...txt(26, 700, C.slate)}}>processor</div>
        </div>
      ) : null}
      {S.on('16.64s') && drop < 1 ? (
        <div style={{position: 'absolute', left: lerp(lerp(RX, RX + 60, S.ease('16.64s', 16)), RX, drop), top: lerp(lerp(RY, 720, S.ease('16.64s', 16)), RY, drop), opacity: 1 - drop * 0.9}}>
          <div style={{position: 'absolute', left: -20, top: -20, width: 8 * 64 + 34, height: 64 + 34, borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12)}} />
          <div style={{position: 'absolute', left: -20, top: -58, ...txt(28, 800, C.blue, true)}}>val</div>
          <RegRow x={0} y={0} cell={64} bits={bitsOf(valV)} nums={false} lit={S.on('20.00s') && !S.on('23.2s') ? [0, 0, 0, 0, 0, 1, 0, 0] : []} />
        </div>
      ) : null}
      <Lb at="21.92s" x={RX + 620} y={740} s={30} c={C.blue} mono out="31.28s">val | 0x04 ⇒ 1000 0100 = 0x84</Lb>
      <Lb at="31.28s" x={RX + 40} y={720} s={32} c={C.lilac} mono out="35.12s">*(REGISTER_ADDRESS) = val;</Lb>
      <In at="34.08s" x={RX + 8 * CELL + 30} y={RY + 96} from="pop" out="42.64s"><Mark s={34}>bit 0 lost</Mark></In>
      <Lb at="37.76s" x={RX + 40} y={720} s={44} c={C.rose} wt={800} out="42.64s">race condition</Lb>
      <Lb at="42.64s" x={RX + 40} y={720} s={40} c={C.green} wt={800}>atomic: one instruction</Lb>
    </>
  );
};

// S7-2: per-bit wires from SET and CLEAR that only carry a 1; the read bit dissolving
export const F24: React.FC = () => {
  const S = useS();
  const RX = 560, CELL = 80, SY = 280, FY = 480, KY = 680;
  const s3 = S.ease('s3', 14), s4 = S.ease('s4', 14);
  const setV = S.on('10.80s') ? 0x04 : 0;
  const clrV = S.on('18.40s') ? 0x80 : 0;
  const funV = S.on('20.32s') ? 0x04 : S.on('12.84s') ? 0x84 : 0x80;
  const pulseS = S.on('12.84s') ? Math.sin(Math.PI * S.lin('12.84s', 16)) : 0;
  const pulseC = S.on('20.32s') ? Math.sin(Math.PI * S.lin('20.32s', 16)) : 0;
  const cx = (i: number) => RX + i * CELL + (CELL - 6) / 2;
  const asm = 1 - s3;
  const fnY = lerp(FY, 380, s3);
  const stroke = S.ease('29.84s', 14);
  // read-to-clear
  const dOn = S.f >= S.at('36.56s') && S.f < S.at('38.40s');
  const dP = S.lin('36.56s', S.at('38.40s') - S.at('36.56s'));
  const cleared = S.on('38.40s');
  const STY = 380;
  return (
    <>
      <H color={C.lilac} at="0.10s">Set, clear, and read-to-clear</H>
      {/* the three rows and their wires */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - s4}}>
        <div style={{position: 'absolute', inset: 0, opacity: asm}}>
          <Svg>
            {S.on('1.80s') ? Array.from({length: 8}, (_, i) => {
              const bit = 7 - i;
              const sOn = bit === 2 ? pulseS : 0, cOn = bit === 7 ? pulseC : 0;
              return (
                <g key={i} opacity={S.ease('1.80s', 10)}>
                  <line x1={cx(i)} y1={SY + CELL - 4} x2={cx(i)} y2={FY - 30} stroke={sOn ? C.lilac : rgba(C.slate, 0.45)} strokeWidth={4 + 6 * sOn} />
                  <polygon points={`${cx(i)},${FY - 10} ${cx(i) - 8},${FY - 28} ${cx(i) + 8},${FY - 28}`} fill={sOn ? C.lilac : rgba(C.slate, 0.45)} />
                  <line x1={cx(i)} y1={KY - 4} x2={cx(i)} y2={FY + CELL + 22} stroke={cOn ? C.lilac : rgba(C.slate, 0.45)} strokeWidth={4 + 6 * cOn} />
                  <polygon points={`${cx(i)},${FY + CELL + 2} ${cx(i) - 8},${FY + CELL + 20} ${cx(i) + 8},${FY + CELL + 20}`} fill={cOn ? C.lilac : rgba(C.slate, 0.45)} />
                  {sOn ? <circle cx={cx(i)} cy={lerp(SY + CELL, FY - 20, S.lin('12.84s', 16))} r={10} fill={C.text} /> : null}
                  {cOn ? <circle cx={cx(i)} cy={lerp(KY, FY + CELL + 10, S.lin('20.32s', 16))} r={10} fill={C.text} /> : null}
                </g>
              );
            }) : null}
          </Svg>
          {S.on('3.44s') ? <RegRow x={RX} y={SY} cell={CELL} bits={bitsOf(setV)} label="SET" nums={false} o={S.ease('3.44s', 10)} /> : null}
          {S.on('4.56s') ? <RegRow x={RX} y={KY} cell={CELL} bits={bitsOf(clrV)} label="CLEAR" nums={false} o={S.ease('4.56s', 10)} /> : null}
          <Lb at="10.80s" x={RX + 8 * CELL + 30} y={SY + 18} s={28} c={C.lilac} mono>*(SET_REG_ADDRESS) = 0x04;</Lb>
          <Lb at="18.40s" x={RX + 8 * CELL + 30} y={KY + 18} s={28} c={C.lilac} mono>*(CLEAR_REG_ADDRESS) = 0x80;</Lb>
          <Lb at="14.56s" x={RX - 300} y={SY + 100} w={270} s={28} c={C.text} right>set bit 2</Lb>
          <Lb at="15.68s" x={RX - 300} y={SY + 140} w={270} s={24} c={C.dim} right>0 bits do nothing</Lb>
          <Lb at="20.32s" x={RX - 300} y={KY - 80} w={270} s={28} c={C.text} right>clear bit 7</Lb>
          <Lb at="24.08s" x={RX} y={KY + CELL + 40} s={34} c={C.green} wt={800}>one write: nothing to interrupt</Lb>
        </div>
        {S.on('1.80s') ? <RegRow x={RX} y={fnY} cell={CELL} bits={bitsOf(funV)} label={s3 > 0.5 ? 'register' : 'functional'} o={S.ease('6.64s', 10)} lit={pulseS ? [0, 0, 0, 0, 0, pulseS, 0, 0] : []} /> : null}
        {S.on('8.80s') ? <div style={{position: 'absolute', left: RX + 8 * CELL + 30, top: fnY + 18, ...txt(32, 700, C.lilac, true), opacity: asm}}>{hexs(funV)}</div> : null}
        <PillAt at="26.56s" x={RX + 8 * CELL + 30} y={380 + 10} c={C.dim} s={28}>write-only</PillAt>
        {S.on('27.92s') ? (
          <div style={{position: 'absolute', left: RX - 40, top: 620, width: 8 * CELL + 80, height: 170, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.06), opacity: S.ease('27.92s', 10)}}>
            <div style={{position: 'absolute', right: 14, bottom: 8, ...txt(24, 700, C.slate)}}>RAM</div>
            <RegRow x={40} y={40} cell={CELL} bits={bitsOf(funV)} nums={false} o={0.55} />
          </div>
        ) : null}
        <Lb at="27.92s" x={RX + 8 * CELL + 70} y={680} s={30} c={C.dim}>shadow copy</Lb>
        <Svg>{stroke > 0 ? <g opacity={1 - S.lin('30.4s', 8)}><rect x={RX} y={lerp(660, 380, stroke)} width={8 * CELL - 6} height={74} rx={8} fill={rgba(C.lilac, 0.35)} /></g> : null}</Svg>
        <Lb at="29.84s" x={RX + 8 * CELL + 70} y={540} s={30} c={C.lilac}>written whole, in one stroke</Lb>
      </div>
      {/* read-to-clear */}
      {s4 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s4}}>
          <RegRow x={RX} y={STY} cell={CELL} bits={Array(8).fill(0)} label="status" />
          {!cleared ? (
            <Fx x={RX + 6 * CELL - 10} y={STY - 10} w={CELL + 14} h={CELL + 14} effects={dOn ? [pixelDissolve({progress: clamp01(dP), columns: 6, rows: 6, feather: 0.1, seed: 4})] : []}>
              <div style={{position: 'absolute', left: 10, top: 10, width: CELL - 6, height: CELL - 6, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.8), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(CELL * 0.42, 800, C.bg, true)}}>1</div>
            </Fx>
          ) : null}
          <div style={{position: 'absolute', left: RX + 8 * CELL + 30, top: STY + 18, ...txt(32, 700, C.lilac, true)}}>{cleared ? hexs(0) : '0000 0010'}</div>
        </div>
      ) : null}
      <Lb at="33.28s" x={RX} y={530} s={32} c={C.lilac} mono>status = *(STATUS_REG_ADDRESS);</Lb>
      <In at="35.44s" x={RX} y={610} w={360} h={76} from="pop"><Bx x={0} y={0} w={360} h={76} c={C.blue} mono s={32}>status = 0x02</Bx></In>
      <Lb at="38.40s" x={RX} y={760} s={40} c={C.green} wt={800}>reading is the acknowledgement</Lb>
      <PillAt at="39.76s" x={RX} y={840} c={C.dim} s={28}>your manual says which</PillAt>
    </>
  );
};

// S7-3: the party line: one line, four subscribers, each asked in turn
const SUBS = ['timer 1', 'timer 2', 'UART', 'ADC'];
const SubIcon: React.FC<{x: number; y: number; k: number; lit?: number}> = ({x, y, k, lit = 0}) => {
  const c = mix(C.slate, C.rose, lit);
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-60} y={-50} width={120} height={100} rx={16} fill={rgba(C.slate, 0.12 + 0.2 * lit)} stroke={c} strokeWidth={3} />
      {k < 2 ? <g><circle r={28} fill="none" stroke={C.text} strokeWidth={3} /><line x1={0} y1={0} x2={0} y2={-18} stroke={C.text} strokeWidth={3} /><line x1={0} y1={0} x2={14} y2={6} stroke={C.text} strokeWidth={3} /></g>
        : k === 2 ? <g stroke={C.text} strokeWidth={3} fill="none"><path d="M-30,-10 L26,-10 M14,-20 L26,-10 L14,0" /><path d="M30,12 L-26,12 M-14,2 L-26,12 L-14,22" /></g>
        : <path d="M-34,0 C-22,-30 -12,-30 0,0 C12,30 22,30 34,0" fill="none" stroke={C.text} strokeWidth={3} />}
    </g>
  );
};
export const F25: React.FC = () => {
  const S = useS();
  const s3 = S.ease('s3', 16);
  const party = 1 - s3;
  const LY = 300;
  const cur = S.on('14.48s') ? (S.on('15.84s') ? Math.min(3, 1 + Math.floor((S.f - S.at('15.84s')) / 30)) : 1) : 0;
  const bits = [0, S.on('15.84s') ? 1 : 0, S.on('17.68s') ? 1 : 0, 0];
  const RGX = 760, RGY = 420, RC = 110;
  const SX = [330, 640, 950, 1260], SY = 840;
  const lamps4 = [220, 330, 440, 550];
  const lab4 = ['timer 1', 'timer 2', 'timer 3', 'UART'];
  const t3 = S.on('25.84s') ? 1 : 0;
  return (
    <>
      <H color={C.rose} at="0.10s">One interrupt, many causes</H>
      <Svg>
        {S.on('4.04s') ? <g opacity={S.ease('4.04s', 10)}><Panel x={120} y={230} w={560} h={300} /></g> : null}
        {S.on('1.28s') ? <Draw d={`M${party > 0.5 ? 300 : 680},${LY + 60} L${party > 0.5 ? 300 : 680},${LY + 60} L1600,${LY + 60}`} p={S.ease('1.28s', 18)} c={C.rose} w={6} len={1500} /> : null}
        <ChipG x={1680} y={LY + 60} s={1.3} />
        {party > 0 && S.on('4.04s') ? <g opacity={party}><Lamp x={300} y={LY + 60} r={36} lit={S.on('9.36s') ? 0.9 : 0.3} /></g> : null}
        {s3 > 0 ? lamps4.map((x, i) => <g key={i} opacity={s3}><Lamp x={x} y={LY + 60} r={28} lit={i === 2 ? t3 : 0.15} /></g>) : null}
        {/* the shared line to the subscribers */}
        {S.on('9.36s') && party > 0 ? (
          <g opacity={party * S.ease('9.36s', 12)}>
            <path d={`M300,${LY + 100} L300,720 L${SX[3]},720`} fill="none" stroke={C.rose} strokeWidth={5} />
            {SX.map(x => <line key={x} x1={x} y1={720} x2={x} y2={SY - 52} stroke={C.rose} strokeWidth={5} />)}
            {SX.map((x, i) => <SubIcon key={i} x={x} y={SY} k={i} lit={bits[i]} />)}
          </g>
        ) : null}
        {/* GPIO: a bank of 8 pins sharing one lamp */}
        {S.on('38.88s') ? (
          <g opacity={S.ease('38.88s', 10)}>
            {Array.from({length: 8}, (_, i) => <g key={i}><rect x={300 + i * 70} y={860} width={26} height={60} rx={4} fill={C.copper} /><line x1={313 + i * 70} y1={860} x2={313 + i * 70} y2={820} stroke={C.copper} strokeWidth={4} /></g>)}
            <line x1={313} y1={820} x2={313 + 7 * 70} y2={820} stroke={C.copper} strokeWidth={4} />
            <line x1={313 + 3.5 * 70} y1={820} x2={313 + 3.5 * 70} y2={760} stroke={C.copper} strokeWidth={4} />
            <Lamp x={313 + 3.5 * 70} y={730} r={26} lit={0.9} />
          </g>
        ) : null}
      </Svg>
      <Lb at="6.64s" x={720} y={LY - 20} s={28} c={C.dim} out="s3">each interrupt line costs silicon and power</Lb>
      {/* the cause register */}
      {S.on('9.36s') && party > 0 ? (
        <div style={{position: 'absolute', left: RGX, top: RGY, opacity: party * S.ease('9.36s', 10)}}>
          <div style={{...txt(26, 700, C.slate), marginBottom: 8}}>cause register</div>
          <div style={{display: 'flex', gap: 8}}>
            {SUBS.map((t, i) => (
              <div key={t} style={{width: RC, height: 70, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${cur === i && S.on('10.48s') ? C.gold : C.slate}`, background: bits[i] ? rgba(C.rose, 0.6) : rgba(C.slate, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.text)}}>{t}</div>
            ))}
          </div>
          {S.on('19.52s') ? <div style={{position: 'absolute', top: 120, left: 0, width: 4 * (RC + 8), height: 40}}>
            <div style={{position: 'absolute', left: RC + 8 + RC / 2 - 16, ...txt(30, 800, C.gold, true)}}>1</div>
            <div style={{position: 'absolute', left: 2 * (RC + 8) + RC / 2 - 16, ...txt(30, 800, C.gold, true)}}>2</div>
          </div> : null}
        </div>
      ) : null}
      {SUBS.map((t, i) => <Lb key={t} at="9.36s" x={SX[i] - 90} y={SY + 60} w={180} s={26} c={C.text} center out="s3">{t}</Lb>)}
      {!S.on('s3') ? <Illus x={SX[3] + 100} y={SY + 20} t="for example" at="9.36s" /> : null}
      <In at="11.84s" x={RGX} y={RGY + 180} out="13.76s" from="fade"><Pill c={C.gold} s={30}>Timer 1, was it you?</Pill></In>
      <In at="13.76s" x={RGX} y={RGY + 180} out="14.48s" from="fade"><Pill c={C.dim} s={30}>No.</Pill></In>
      <In at="14.48s" x={RGX} y={RGY + 180} out="15.84s" from="fade"><Pill c={C.gold} s={30}>Timer 2?</Pill></In>
      <Lb at="15.84s" x={RGX} y={RGY + 180} s={28} c={C.text} out="19.52s">don't stop at the first hit</Lb>
      <Lb at="19.52s" x={RGX + 4 * (RC + 8) + 20} y={RGY + 112} s={28} c={C.gold} out="s3">you decide the order</Lb>
      {/* bigger processors: a line each; timer 3's own status */}
      {s3 > 0 ? lab4.map((t, i) => <div key={t} style={{position: 'absolute', left: lamps4[i] - 55, top: LY - 40 + (i % 2) * 0, width: 110, textAlign: 'center', opacity: s3, ...txt(22, 700, i === 2 ? C.rose : C.dim)}}>{t}</div>) : null}
      {/* timer 3's several purposes, for example */}
      {S.on('26.80s') && !S.on('s4', 10) ? (
        <div style={{position: 'absolute', left: 140, top: 720, display: 'flex', gap: 20, alignItems: 'center', opacity: 1 - S.lin('s4', 10)}}>
          {(['counter update', 'match 1: feeder timeout', 'match 2'] as const).map((t, i) => {
            const k = (['26.80s', '27.00s', '27.20s'] as const)[i];
            return <div key={t} style={{opacity: S.ease(k, 8), transform: `translateY(${(1 - S.ease(k, 8)) * 12}px)`}}><Pill c={C.rose} s={26}>{t}</Pill></div>;
          })}
        </div>
      ) : null}
      {S.on('26.80s') && !S.on('s4', 10) ? <div style={{opacity: 1 - S.lin('s4', 10)}}><Illus x={140} y={800} t="for example" at="26.80s" /></div> : null}
      {S.on('30.00s') ? (
        <div style={{position: 'absolute', left: RGX, top: RGY, opacity: S.ease('30.00s', 10)}}>
          <div style={{...txt(26, 700, C.lilac), marginBottom: 34}}>timer 3's status register</div>
          <RegRow x={0} y={84} cell={70} bits={[0, 0, 0, 0, 0, 0, 0, S.on('31.52s') ? 1 : 0]} lit={S.on('31.52s') ? [0, 0, 0, 0, 0, 0, 0, 1] : []} numS={22} />
        </div>
      ) : null}
      <In at="31.52s" x={140} y={600} w={1680} from="fade"><CodeCard x={0} y={0} w={1680} s={26} lines={[{t: "if (TIM3->SR & 0x1) { … } // interrupt occurs when timer's counter is updated", g: C.lilac}]} /></In>
      <PillAt at="34.16s" x={1100} y={760} c={C.rose} s={30}>SPI: sent · received · error</PillAt>
      <PillAt at="41.76s" x={1100} y={850} c={C.copper} s={30}>GPIO: which pin in the bank?</PillAt>
    </>
  );
};
