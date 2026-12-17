// Scenes for section 2: Five steps (S2-1, S2-2)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Panel, Lamp, Jack, Cord, LeverKey, ChipG, Button, Bx, Isr, Pill, lerp, clamp01, txt, Tx, Draw} from '../motifs';

// the five-slot rail
const SLOTS = ['IRQ', 'save the context', 'look up the handler', 'call the ISR', 'restore the context'];
const Slot: React.FC<{x: number; y: number; w: number; h: number; n: number; t: string; fill: number; lit?: number; s?: number}> = ({x, y, w, h, n, t, fill, lit = 0, s = 30}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, border: `3px ${fill > 0 ? 'solid' : 'dashed'} ${fill > 0 ? (lit ? C.rose : rgba(C.rose, 0.7)) : rgba(C.slate, 0.5)}`, background: rgba(C.rose, 0.04 + 0.1 * fill + 0.1 * lit), display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px'}}>
    <div style={{...txt(s * 1.1, 800, fill > 0 ? C.bg : C.dim, true), background: fill > 0 ? C.rose : 'transparent', border: `2px solid ${fill > 0 ? C.rose : rgba(C.slate, 0.6)}`, borderRadius: 10, minWidth: s * 1.4, textAlign: 'center'}}>{n}</div>
    <div style={{...txt(s, 700, C.text), opacity: fill, whiteSpace: 'normal', lineHeight: 1.15}}>{t}</div>
  </div>
);

// S2-1: one call put through on the switchboard in five numbered moves
export const F04: React.FC = () => {
  const S = useS();
  const LAMPS = [220, 370, 520, 670, 820, 970];
  const LY = 320, JY = 410;
  const MJ = [1130, JY], CJ = [1290, JY];
  const undo = S.ease('25.76s', 16);
  const lit = S.ease('4.92s', 6) * (1 - undo);
  const hold = S.ease('10.56s', 10) * (1 - undo);
  const tray = S.ease('13.20s', 14) * (1 - undo);
  const dir = S.ease('16.00s', 18) * (1 - undo);
  const row = S.on('18.00s') ? 1 - undo : 0;
  const cord2 = S.ease('20.24s', 18) * (1 - S.ease('25.76s', 12));
  const fills = ['5.76s', '10.56s', '18.00s', '23.52s', '27.44s'].map(k => S.ease(k, 10));
  const words: [string, string][] = [['29.76s', 'Save,'], ['30.56s', 'look up,'], ['31.56s', 'call,'], ['32.36s', 'restore.']];
  const SW = 320, SG = 30;
  return (
    <>
      <H color={C.rose} at="0.10s">Five steps</H>
      <Svg>
        {S.on('1.60s') ? (
          <g opacity={S.ease('1.60s', 14)}>
            <Panel x={100} y={240} w={1720} h={470} />
            {LAMPS.map((x, i) => <g key={i}><Lamp x={x} y={LY} lit={i === 2 ? lit : 0} /><Jack x={x} y={JY} /><Tx x={x} y={LY - 40} s={22} c={C.dim} w={700}>{`line ${i + 1}`}</Tx></g>)}
            <Jack x={MJ[0]} y={MJ[1]} c={C.blue} /><Tx x={MJ[0]} y={JY - 44} s={24} c={C.blue} w={700}>main code</Tx>
            <Jack x={CJ[0]} y={CJ[1]} c={C.rose} /><Tx x={CJ[0]} y={JY - 44} s={24} c={C.rose} w={700}>jack C</Tx>
            {/* the call in progress */}
            <Cord x1={LAMPS[0]} y1={JY} x2={MJ[0]} y2={MJ[1]} sag={120} />
            <line x1={CJ[0]} y1={JY + 22} x2={CJ[0]} y2={540} stroke={C.copper} strokeWidth={5} />
            {/* the hold key and its lamp */}
            <LeverKey x={240} y={640} down={hold} label="hold" />
            <Lamp x={340} y={612} r={18} c={C.gold} lit={hold} />
            {/* the fresh cord: line 3 to jack C */}
            <Cord x1={LAMPS[2]} y1={JY} x2={CJ[0]} y2={CJ[1]} p={cord2} sag={60} />
          </g>
        ) : null}
        {S.on('7.92s') ? <g opacity={S.ease('7.92s', 10)}><ChipG x={1490} y={300} s={0.55} /></g> : null}
      </Svg>
      <Lb at="7.92s" x={1530} y={282} s={26} c={C.slate}>inside the processor</Lb>
      {/* the register tray */}
      {tray > 0 ? (
        <div style={{position: 'absolute', left: 380, top: lerp(700, 600, tray), opacity: tray, display: 'flex', gap: 8}}>
          {[0, 1, 2, 3].map(i => <div key={i} style={{width: 38, height: 38, borderRadius: 6, border: `2px solid ${C.lilac}`, background: rgba(C.lilac, 0.4)}} />)}
          <div style={{...txt(24, 700, C.lilac), marginLeft: 8, alignSelf: 'center'}}>registers</div>
        </div>
      ) : null}
      <In at="1.60s" x={CJ[0] - 120} y={540} w={240} h={70} from="fade">
        <Isr x={0} y={0} w={240} h={70} t="ISR" s={30} o={1} style={{alignItems: 'center'}} />
      </In>
      {/* the directory card rising from the shelf */}
      {dir > 0 ? (
        <div style={{position: 'absolute', left: 1440, top: lerp(700, 380, dir), width: 340, opacity: dir, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.slate}`, background: '#1b1f27', padding: '10px 18px'}}>
          <div style={{...txt(24, 800, C.slate), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6}}>directory</div>
          {['line 1 → main', 'line 2 → jack B', 'line 3 → jack C', 'line 4 → jack D'].map((r, i) => (
            <div key={i} style={{...txt(26, 700, i === 2 && row ? C.bg : C.text, true), background: i === 2 && row ? C.rose : 'transparent', borderRadius: 6, padding: '2px 8px', marginTop: 4}}>{r}</div>
          ))}
        </div>
      ) : null}
      {/* the rail */}
      {SLOTS.map((t, i) => (
        <In key={i} at="1.60s" d={4 + i * 2} x={100 + i * (SW + SG)} y={750} w={SW} h={120} from="up">
          <Slot x={0} y={0} w={SW} h={120} n={i + 1} t={t} fill={fills[i]} />
        </In>
      ))}
      {words.map(([k, w], i) => (
        <Lb key={k} at={k} x={100 + (i + 1) * (SW + SG)} y={890} w={SW} s={44} c={C.rose} wt={800} center>{w}</Lb>
      ))}
    </>
  );
};

// S2-2: a camera dolly along the five-slot rail; a three-stop processor scale
export const F05: React.FC = () => {
  const S = useS();
  const STEP = 1920;
  // camera stop: slot k at cue
  const k = S.ease('s2', 20) + S.ease('s3', 20) + S.ease('s4', 20) + S.ease('s5', 20);
  const back = S.ease('s6', 26);
  const stretch = S.ease('0.40s', 20);
  const sc = lerp(1, 0.19, back);
  const tx = lerp(-STEP * k, 960 - 0.19 * (4 * STEP + 960), back);
  const ty = lerp(0, 300 - 0.19 * 300, back);
  const content = 1 - S.lin('s6', 10);
  const compact = S.ease('s6', 14, 16);
  const SX = (i: number) => i * STEP + 160;
  const wire = S.ease('4.24s', 14);
  const LP = [1300, 620];
  return (
    <>
      <H color={C.rose} at="0.10s">Each step, in a line</H>
      {compact > 0 ? SLOTS.map((t, i) => (
        <div key={'c' + i} style={{position: 'absolute', left: 100 + i * 350, top: 300, opacity: compact}}>
          <Slot x={0} y={0} w={320} h={120} n={i + 1} t={t} fill={1} />
        </div>
      )) : null}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', opacity: 1 - compact, transform: `translate(${tx}px, ${ty}px) scale(${sc})`}}>
        {SLOTS.map((t, i) => (
          <div key={i} style={{position: 'absolute', left: SX(i) + lerp(560, 0, stretch) * 0, top: 260, opacity: stretch}}>
            <Slot x={0} y={0} w={1600} h={110} n={i + 1} t={t} fill={1} lit={Math.max(0, 1 - Math.abs(k - i)) * content} s={44} />
          </div>
        ))}
        <svg viewBox={`0 0 ${5 * STEP + 1920} 1080`} width={5 * STEP + 1920} height={1080} style={{position: 'absolute', left: 0, top: 70, overflow: 'visible', opacity: content}}>
          {/* slot 1: three inputs into one lamp */}
          <Lamp x={LP[0]} y={LP[1]} r={44} lit={S.ease('4.24s', 10)} />
          {S.on('4.24s') ? <g opacity={S.ease('4.24s', 10)}><Button x={330} y={480} /><Draw d={`M364,491 L900,491 Q1000,491 1100,560 L${LP[0] - 56},${LP[1] - 20}`} p={wire} c={C.copper} w={6} len={1200} /></g> : null}
          {S.on('6.64s') ? <Arrow x1={560} y1={640} x2={LP[0] - 60} y2={LP[1] + 4} at="6.64s" color={C.blue} w={5} /> : null}
          {S.on('8.24s') ? <g opacity={S.ease('8.24s', 10)}><ChipG x={420} y={800} s={0.9} c={C.red} /><Tx x={420} y={812} s={40} c={C.red} w={800}>✗</Tx></g> : null}
          {S.on('8.24s') ? <Arrow x1={490} y1={790} x2={LP[0] - 56} y2={LP[1] + 30} at="8.24s" color={C.red} w={5} bend={-40} /> : null}
          {/* slot 2: the bookmark */}
          {S.on('10.24s') ? (
            <g opacity={S.ease('10.24s', 12)} transform={`translate(${SX(1) + 620},${430 + 30 * (1 - S.ease('10.24s', 12))})`}>
              <path d="M0,0 L120,0 L120,260 L60,210 L0,260 Z" fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={5} strokeLinejoin="round" />
            </g>
          ) : null}
          {S.on('10.24s') ? <g opacity={S.ease('10.24s', 12)}><ChipG x={SX(1) + 300} y={560} s={1.3} /><Arrow x1={SX(1) + 380} y1={560} x2={SX(1) + 600} y2={560} at="10.24s" color={C.gold} w={6} /></g> : null}
          {/* slot 3: one entry per interrupt */}
          {S.on('18.36s') ? <Arrow x1={SX(2) + 760} y1={560} x2={SX(2) + 1100} y2={560} at="18.36s" color={C.teal} w={6} /> : null}
          {/* slot 5: the save, run backwards */}
          {S.on('28.16s') ? <g><ChipG x={SX(4) + 300} y={560} s={1.3} /><path d={`M${SX(4) + 620},430 L${SX(4) + 740},430 L${SX(4) + 740},690 L${SX(4) + 680},640 L${SX(4) + 620},690 Z`} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={5} strokeLinejoin="round" /><Arrow x1={SX(4) + 600} y1={560} x2={SX(4) + 390} y2={560} at="28.16s" color={C.gold} w={6} dur={20} /></g> : null}
        </svg>
        <div style={{position: 'absolute', left: 0, top: 70, width: 1920, height: 1080, opacity: content}}>
          <Lb at="4.24s" x={300} y={530} s={30} c={C.copper}>outside the chip</Lb>
          <In at="6.64s" x={240} y={606} from="left"><Pill c={C.blue} s={30}>software</Pill></In>
          <Lb at="8.24s" x={500} y={820} s={30} c={C.red}>a fault</Lb>
          <Lb at="4.24s" x={LP[0] + 70} y={LP[1] - 22} s={32} c={C.rose}>request</Lb>
          <Lb at="13.56s" x={SX(1) + 800} y={500} s={34} c={C.text} wrap w={700}>where it was · what it was holding</Lb>
          <Lb at="10.24s" x={SX(1) + 580} y={710} s={30} c={C.gold}>the context: a bookmark</Lb>
          {S.on('15.84s') ? (
            <div style={{position: 'absolute', left: SX(2) + 360, top: 400, width: 380, opacity: S.ease('15.84s', 12)}}>
              {['interrupt 0', 'interrupt 1', 'interrupt 2', 'interrupt 3', 'interrupt 4'].map((r, i) => (
                <div key={i} style={{...txt(28, 700, C.text, true), border: `2px solid ${i === 2 && S.on('18.36s') ? C.rose : rgba(C.slate, 0.6)}`, background: rgba(i === 2 && S.on('18.36s') ? C.rose : C.slate, 0.12), borderRadius: 8, padding: '4px 14px', marginTop: 8}}>{r}</div>
              ))}
            </div>
          ) : null}
          <In at="18.36s" x={SX(2) + 1120} y={520} w={340} h={84} from="pop"><Isr x={0} y={0} w={340} h={84} t="its handler" s={30} /></In>
          <Lb at="15.84s" x={SX(2) + 360} y={740} s={30} c={C.dim}>one entry per interrupt</Lb>
          <In at="20.88s" x={SX(3) + 500} y={400} w={600} h={300} from="pop">
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.blue}`, borderLeft: `14px solid ${C.rose}`, background: rgba(C.blue, 0.12), padding: '24px 30px'}}>
              <div style={{...txt(34, 700, C.blue)}}>a function you write</div>
              {S.on('21.6s') ? <div style={{...txt(34, 700, C.text), marginTop: 16, opacity: S.ease('21.6s', 10)}}>interrupt service routine</div> : null}
              {S.on('23.36s') ? <div style={{...txt(34, 800, C.rose, true), marginTop: 12, opacity: S.ease('23.36s', 10)}}>ISR</div> : null}
              {S.on('25.32s') ? <div style={{...txt(34, 700, C.text), marginTop: 12, opacity: S.ease('25.32s', 10)}}>interrupt handler</div> : null}
            </div>
          </In>
          <Lb at="28.16s" x={SX(4) + 420} y={710} s={32} c={C.gold}>the save, run backwards</Lb>
        </div>
      </div>
      {/* the three-stop scale */}
      {S.on('s6') ? (
        <Svg>
          <line x1={360} y1={760} x2={1560} y2={760} stroke={C.slate} strokeWidth={6} strokeLinecap="round" opacity={S.ease('s6', 14)} />
          {[[360, '31.44s'], [960, '37.60s'], [1560, '33.68s']].map(([x, kk]) => S.on(kk as string) ? <g key={kk as string} opacity={S.ease(kk as string, 10)}><circle cx={x as number} cy={760} r={12} fill={C.slate} /><ChipG x={x as number} y={650} s={0.9} /></g> : null)}
          {S.on('40.56s') ? (() => { const nx = lerp(1200, 960, S.ease('40.56s', 14)); return <polygon points={`${nx},742 ${nx - 18},712 ${nx + 18},712`} fill={C.gold} />; })() : null}
        </Svg>
      ) : null}
      <Lb at="31.44s" x={160} y={800} w={400} s={32} center c={C.text}>simpler: ATtiny</Lb>
      <Lb at="37.60s" x={710} y={800} w={500} s={32} center c={C.gold}>our example: STM32F103</Lb>
      <Lb at="33.68s" x={1310} y={800} w={500} s={32} center c={C.text}>more involved: MSP430</Lb>
    </>
  );
};
