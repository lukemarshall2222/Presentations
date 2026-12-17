// Scenes for section 8: Your processor (S8-1 a language, S8-2 what to read)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Chip, DevKit, Paper, Lines, Draw, Tick, Cross, Tx, txt, lerp, clamp01, bump, mix, PAPER, INK, INK2} from '../motifs';

// ================================================================ S8-1 Your processor is a language
const PER = [['timers', 'UART'], ['SPI', 'ADC', 'timers'], ['UART', 'ADC'], ['timers', 'SPI', 'UART', 'ADC']];
const KW: [string[], string][] = [[['if', 'else', 'while'], '34.72s'], [['enum', 'do', 'sizeof'], '35.76s'], [['static', 'volatile', 'union'], '37.20s']];
export const F30: React.FC = () => {
  const S = useS();
  const big = S.ease('0.64s', 14);
  const split = S.ease('6.16s', 20);
  const back = S.ease('s4', 18);
  const XS = [330, 760, 1190, 1620], Y = 500, W = 220;
  const core = (i: number) => S.ease('6.16s', 12, i * 6);
  const per = S.ease('11.60s', 18);
  const talks = S.ease('14.48s', 16);
  const hop = S.ease('18.08s', 16);
  const b8 = S.ease('19.24s', 12), b64 = S.ease('19.84s', 12);
  const diff = S.ease('21.72s', 10);
  const open = S.ease('28.84s', 18);
  const CODE = [1560, 250];
  const regLit = (j: number) => (j < 3 && S.on('34.72s')) || (j >= 3 && j < 7 && S.on('35.76s')) || (j >= 7 && S.on('37.20s'));
  return (
    <>
      <H color={C.lilac} at="0.30s">Your processor is a language</H>
      {/* code card */}
      <In at="2.40s" x={CODE[0]} y={CODE[1] - 40} w={240}>
        <div style={{background: '#0d1328', border: `2px solid ${C.blue}`, borderTop: `6px solid ${C.blue}`, borderRadius: 12, padding: '10px 16px'}}>
          <div style={txt(26, 700, C.blue)}>your code</div>
          {[80, 60].map((w, k) => <div key={k} style={{height: 8, borderRadius: 4, width: `${w}%`, background: rgba(C.text, 0.35), marginTop: 10}} />)}
        </div>
      </In>
      <Svg>
        {/* one big chip first, then four tablets */}
        {split < 1 ? (
          <g opacity={big * (1 - split)}>
            <Chip x={960} y={Y + 40} w={320} h={320} pins={7} />
            {S.on('2.40s') ? <line x1={1120} y1={Y - 60} x2={CODE[0]} y2={CODE[1] + 40} stroke={C.blue} strokeWidth={4} opacity={S.ease('2.40s', 12)} /> : null}
          </g>
        ) : null}
        {split > 0 && back < 1 ? XS.map((x, i) => (
          <g key={i} opacity={split * (1 - back)}>
            {/* peripherals ring */}
            {per > 0 ? PER[i].map((p, k) => {
              const a = (k / PER[i].length) * Math.PI * 2 + i * 0.7;
              const px = x + 150 * Math.cos(a), py = Y + 150 * Math.sin(a);
              return <rect key={k} x={px - 26} y={py - 16} width={52} height={32} rx={6} fill={rgba(C.slate, 0.25)} stroke={diff > 0 && (i === 1 || i === 2) ? mix(C.slate, C.red, diff) : C.slate} strokeWidth={3} opacity={per} />;
            }) : null}
            <Chip x={x} y={Y} w={W * 0.75} h={W * 0.75} pins={4} />
            {core(i) > 0 ? <rect x={x - 32} y={Y - 32 - 60 * (1 - core(i))} width={64} height={64} rx={6} fill={rgba(C.lilac, 0.5)} stroke={C.lilac} strokeWidth={3} opacity={core(i)} /> : null}
            {talks > 0 ? PER[i].slice(0, 1).map((p, k) => {
              const a = i * 0.7;
              return <line key={k} x1={CODE[0] + 20} y1={CODE[1] + 60} x2={x + 150 * Math.cos(a)} y2={Y + 150 * Math.sin(a) - 16} stroke={C.blue} strokeWidth={3} opacity={talks * 0.8} />;
            }) : null}
          </g>
        )) : null}
        {hop > 0 && back < 1 ? <Arrow x1={XS[1] + 40} y1={Y - 120} x2={XS[2] - 40} y2={Y - 120} at="18.08s" color={C.green} w={4} bend={-40} dur={14} /> : null}
        {/* 8-bit and 64-bit */}
        {b8 > 0 && back < 1 ? <g opacity={b8 * (1 - back)}><Chip x={220} y={880} w={60} h={60} pins={2} /></g> : null}
        {b64 > 0 && back < 1 ? <g opacity={b64 * (1 - back)}><Chip x={1660} y={860} w={180} h={110} pins={6} /><Arrow x1={300} y1={880} x2={1540} y2={880} at="19.84s" color={C.gold} w={4} dur={20} /></g> : null}
        {diff > 0 && back < 1 ? [0, 1].map(k => <circle key={k} cx={(XS[1] + XS[2]) / 2 + (k ? 40 : -40)} cy={Y + 170} r={10} fill={C.red} opacity={diff * (1 - back)} />) : null}
        {/* the chip opened into a library with a register interface */}
        {back > 0 ? (
          <g opacity={back}>
            <Chip x={960} y={440} w={lerp(260, 420, open)} h={lerp(260, 200, open)} pins={6} />
            {open > 0 ? Array.from({length: 12}, (_, j) => (
              <rect key={j} x={960 - 330 + j * 55} y={600} width={48} height={60} rx={5} fill={regLit(j) ? rgba(C.lilac, 0.75) : rgba(C.lilac, 0.15)} stroke={C.lilac} strokeWidth={3} opacity={clamp01(open * 3 - j * 0.12)} />
            )) : null}
          </g>
        ) : null}
      </Svg>
      {/* the core's label */}
      {back < 1 ? <Lb at="8.16s" x={XS[0] - 150} y={Y + 210} w={300} s={28} c={C.lilac} center>Arm Cortex-M4F</Lb> : null}
      {back < 1 ? <Illus x={XS[0] - 90} y={Y + 254} t="for example" at="8.16s" d={6} /> : null}
      {back < 1 ? <Illus x={XS[3] - 100} y={Y + 210} t="illustration" at="6.16s" d={12} /> : null}
      <Lb at="6.16s" x={700} y={250} s={30} c={C.lilac} out="s4">one core in four tablets</Lb>
      <Lb at="14.48s" x={700} y={300} s={28} c={C.blue} out="s4">your code talks to the peripherals</Lb>
      <Lb at="19.24s" x={140} y={930} s={28} c={C.dim} out="s4">8-bit</Lb>
      <Lb at="19.84s" x={1600} y={930} s={28} c={C.dim} out="s4">64-bit</Lb>
      <Lb at="18.08s" d={6} x={(XS[1] + XS[2]) / 2 - 95} y={Y - 108} w={140} s={28} c={C.green} center out="s4">easier</Lb>
      <Lb at="21.72s" x={(XS[1] + XS[2]) / 2 - 150} y={Y + 200} w={300} s={26} c={C.red} center out="s4">expect differences</Lb>
      <In at="25.84s" x={1220} y={410} from="left"><Pill c={C.blue} s={36} solid>language</Pill></In>
      <Lb at="30.96s" x={960 - 330} y={680} s={30} c={C.lilac}>registers: the interface</Lb>
      {/* the keywords */}
      {S.on('33.68s') ? (
        <div style={{position: 'absolute', left: 630, top: 760, width: 700, display: 'flex', gap: 12, flexWrap: 'wrap', opacity: S.ease('33.68s', 10)}}>
          {KW.flatMap(([ws, k]) => ws.map(w => <span key={w} style={{...txt(30, 700, S.on(k) ? C.lilac : C.dim, true), padding: '4px 12px', borderRadius: 8, border: `2px solid ${S.on(k) ? C.lilac : C.line}`}}>{w}</span>))}
        </div>
      ) : null}
      <Lb at="34.72s" x={630} y={900} s={26} c={C.dim} wt={600}>a few to start, more as you need them, the strange ones last</Lb>
    </>
  );
};

// ================================================================ S8-2 What to read about your processor
export const F31: React.FC = () => {
  const S = useS();
  const fwd = S.ease('2.96s', 16);
  const openP = S.ease('5.68s', 16);
  const core = S.ease('12.80s', 16);
  const p88 = S.ease('19.76s', 22), p10 = S.ease('23.52s', 22), pf = S.ease('26.56s', 12);
  const fam = S.ease('30.72s', 14);
  const chap = S.ease('33.28s', 10);
  const s4 = S.ease('34.72s', 16);
  const s5 = S.ease('40.24s', 16);
  const away = S.ease('s4', 14);
  const MX = 160, MY = 330; // vendor manual
  const KX = 760, KY = 330, KW = 300, KH = 560; // core manual stack
  const h88 = KH * 0.88, h10 = KH * 0.1, hf = KH * 0.02 + 6;
  return (
    <>
      <H color={C.slate} at="0.30s">What to read about your processor</H>
      {/* three documents */}
      <div style={{opacity: 1 - 0.75 * away}}>
        {/* the vendor manual */}
        <div style={{position: 'absolute', left: MX, top: MY - 30 * fwd, width: 330, height: 480, opacity: S.ease('1.08s', 12), transform: `scale(${1 + 0.06 * fwd})`, transformOrigin: 'left top'}}>
          {[3, 2, 1].map(k => <div key={k} style={{position: 'absolute', left: k * 6, top: k * 6, width: 320, height: 470, borderRadius: 8, background: mix(PAPER, '#9a958b', 0.18 * k)}} />)}
          <Paper w={320} h={470} pad="18px 20px" style={{position: 'relative'}} edge={fam > 0 ? C.teal : undefined}>
            <div style={txt(28, 900, INK)}>{fwd > 0.5 ? 'user manual' : 'manual'}</div>
            {S.on('4.08s') ? <div style={{...txt(24, 600, INK2), opacity: S.ease('4.08s', 10)}}>or reference manual</div> : null}
            {openP > 0 ? (
              <div style={{marginTop: 14, opacity: openP}}>
                <div style={txt(24, 800, INK)}>Introduction</div>
                {S.on('8.40s') ? <div style={{...txt(24, 700, '#8a5a00'), marginTop: 8}}>timers: how many?</div> : null}
                {S.on('9.36s') ? <div style={{...txt(24, 700, '#8a5a00'), marginTop: 6}}>memory: how laid out?</div> : null}
              </div>
            ) : null}
            {/* the 10% slid in from the core stack */}
            {p10 > 0 ? <div style={{marginTop: 16, height: 40, borderRadius: 4, background: rgba(C.slate, 0.4), opacity: p10}} /> : null}
            {chap > 0 ? [0, 1, 2].map(k => <div key={k} style={{marginTop: 10, height: 12, width: `${60 + k * 10}%`, borderRadius: 4, background: rgba(C.gold, 0.9 * chap)}} />) : null}
          </Paper>
          {fam > 0 ? (
            <div style={{position: 'absolute', left: -20, top: 330, opacity: fam}}>
              <Pill c={C.teal} s={30} solid>STM32F10x</Pill>
              <div style={{...txt(24, 700, C.teal, true), marginTop: 6, marginLeft: 8}}>F103 · …</div>
            </div>
          ) : null}
        </div>
        <Lb at="2.96s" x={MX} y={MY + 500} s={28} c={C.text}>vendor’s manual</Lb>
        {/* thinner guide and slide deck, waiting */}
        {away < 1 ? (
          <>
            <Paper x={1440} y={360} w={210} h={300} pad="16px 18px" style={{opacity: S.ease('1.08s', 12, 4) * (1 - away)}}><div style={{...txt(24, 800, INK), whiteSpace: 'normal'}}>getting started guide</div></Paper>
            <Paper x={1690} y={400} w={160} h={130} pad="12px 14px" style={{opacity: S.ease('1.08s', 12, 8) * (1 - away)}}><div style={txt(24, 800, INK)}>slides</div></Paper>
          </>
        ) : null}
        <div style={{opacity: 1 - away}}>
        {/* the core manual's stack, split by thickness */}
        {core > 0 ? (
          <div style={{position: 'absolute', left: KX, top: KY, width: KW, height: KH, opacity: core}}>
            <div style={{position: 'absolute', left: 0, top: hf + h10, width: KW, height: h88, borderRadius: 6, background: `repeating-linear-gradient(0deg, ${PAPER} 0 6px, #cfc8b9 6px 8px)`, transform: `translate(${p88 * 240}px, ${p88 * 20}px)`, filter: `grayscale(${p88}) brightness(${1 - 0.5 * p88})`}} />
            <div style={{position: 'absolute', left: 0, top: hf, width: KW, height: h10, borderRadius: 4, background: `repeating-linear-gradient(0deg, ${PAPER} 0 6px, #cfc8b9 6px 8px)`, transform: `translate(${-(KX - MX - 20) * p10}px, ${(MY + 200 - KY) * p10}px)`, opacity: 1 - p10}} />
            <div style={{position: 'absolute', left: 0, top: 0, width: KW, height: hf, borderRadius: 3, background: PAPER, opacity: 1 - 0.6 * pf}} />
          </div>
        ) : null}
        <Lb at="12.80s" x={KX} y={KY - 50} s={28} c={C.text}>Arm core manual</Lb>
        <In at="14.32s" x={KX + KW + 30} y={KY - 60}><Pill c={C.slate} s={30}>STM32F103</Pill></In>
        <In at="18.40s" x={KX + KW + 30} y={KY}><Pill c={C.lilac} s={26}>Arm Cortex-M3 core</Pill></In>
        <Lb at="19.76s" x={KX + 260} y={KY + 300} s={32} c={C.dim}>88%: not for you</Lb>
        <Lb at="23.52s" x={MX + 385} y={MY + 190} w={210} s={28} c={C.slate} wrap>10%: in the STM32F10x family manual</Lb>
        <Lb at="26.56s" x={KX + KW + 30} y={KY + 60} s={28} c={C.dim}>a few %: rarely needed</Lb>
        </div>
      </div>
      {/* the getting started guide */}
      {s4 > 0 ? (
        <div style={{position: 'absolute', left: 1080, top: 300, width: 740, height: 420, opacity: s4 * (1 - 0.3 * s5)}}>
          <Paper w={740} h={420} pad="18px 24px" style={{position: 'relative'}}>
            <div style={txt(30, 900, INK)}>getting started guide</div>
          </Paper>
          <svg width={740} height={420} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={60} y={150} width={170} height={110} rx={10} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={4} />
            {Array.from({length: 8}, (_, i) => <rect key={i} x={74 + i * 19} y={158} width={9} height={12} fill={C.copper} />)}
            <path d="M230,205 C300,205 300,260 360,260" fill="none" stroke={INK2} strokeWidth={5} />
            <rect x={360} y={180} width={200} height={130} rx={8} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={4} />
            <rect x={340} y={310} width={240} height={14} rx={6} fill={C.blue} />
            {S.on('38.96s') ? <rect x={600} y={150} width={120} height={110} rx={10} fill="none" stroke={INK2} strokeWidth={3} strokeDasharray="8 6" opacity={S.ease('38.96s', 10)} /> : null}
          </svg>
          {[['compiler', '36.72s'], ['debugger', '37.28s']].map(([t, k], i) => S.on(k) ? (
            <div key={t} style={{position: 'absolute', left: 380, top: 196 + i * 40, ...txt(26, 800, '#1d8a54')}}>✓ {t}</div>
          ) : null)}
          <div style={{position: 'absolute', left: 60, top: 280, ...txt(24, 700, INK2)}}>dev kit</div>
          {S.on('38.96s') ? <div style={{position: 'absolute', left: 590, top: 270, ...txt(24, 700, INK2)}}>your board</div> : null}
        </div>
      ) : null}
      {/* the slides */}
      {s5 > 0 ? (
        <div style={{position: 'absolute', left: 1060, top: 740, width: 760, height: 360, opacity: s5}}>
          {[0, 1, 2].map(k => <Paper key={k} x={40 + k * 60} y={40 - k * 10} w={260} h={160} rot={-8 + k * 8 * s5} pad="10px 14px"><div style={txt(24, 800, INK)}>slide {k + 1}</div></Paper>)}
          {S.on('41.20s') ? <div style={{position: 'absolute', left: 470, top: 50, ...txt(30, 800, C.green)}}>✓ choosing a processor</div> : null}
          {S.on('43.20s') ? <div style={{position: 'absolute', left: 470, top: 110, ...txt(30, 800, C.dim)}}>✗ writing code</div> : null}
        </div>
      ) : null}
    </>
  );
};
