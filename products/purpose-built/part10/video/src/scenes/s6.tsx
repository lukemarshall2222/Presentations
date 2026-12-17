// Scenes for section 6: Call the ISR (S6-1 … S6-4)
import React from 'react';
import {vignette} from '@remotion/effects/vignette';
import {C, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Bx, Isr, CodeCard, codeLineY, LoopRing, Feeder, PillAt, Pill, Mark, Frame, lapAng, lerp, clamp01, txt, Tx, Draw, mix} from '../motifs';

// S6-1: an iceberg of calls hidden under one call
export const F19: React.FC = () => {
  const S = useS();
  const CW = 520, CY = 250;
  const CX = [100, 700, 1300];
  const card = (i: number, k: string, t: string, pulse = 0) => S.on(k) ? (
    <div style={{position: 'absolute', left: CX[i], top: CY + 50, width: CW, opacity: S.ease(k, 10)}}>
      <div style={{...txt(36, 800, C.rose), textAlign: 'center', transform: `scale(${1 + 0.08 * pulse})`}}>{t}</div>
    </div>
  ) : null;
  const nLines = S.on('5.60s') ? Math.min(6, Math.floor((S.f - S.at('5.60s')) / 10) + 1) : 0;
  const water = lerp(560, 600, S.ease('12.92s', 12));
  const tree = S.ease('12.92s', 14);
  const chips = S.on('13.68s');
  const t2 = S.on('21.56s') ? 1 : 0;
  const run = (ph: number) => S.on('19.84s') ? ((S.f / 40 + ph) % 1) : 0;
  const pulse = S.on('24.80s') ? Math.sin(Math.PI * S.lin('24.80s', 14)) : 0;
  const tok = (p: number) => [1340 + 330 * (0.5 + 0.45 * Math.cos(2 * Math.PI * p)), 800 + 70 * Math.sin(2 * Math.PI * p)];
  const tok2In = S.lin('21.56s', 14);
  return (
    <>
      <H color={C.rose} at="0.10s">Three rules for a handler</H>
      {CX.map((x, i) => S.on('2.80s') ? <div key={i} style={{position: 'absolute', left: x, top: CY, width: CW, height: 150, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${rgba(C.rose, i === 2 ? 0.6 + 0.4 * pulse : 0.6)}`, background: rgba(C.rose, 0.06 + 0.15 * (i === 2 ? pulse : 0)), opacity: S.ease('2.80s', 10, i * 3)}}>
        <div style={{position: 'absolute', left: 18, top: 12, ...txt(26, 800, C.dim, true)}}>{i + 1}</div>
      </div> : null)}
      {card(0, '4.40s', 'short')}{card(1, '8.88s', 'few function calls')}{card(2, '15.04s', 'nothing non-reentrant', pulse)}
      {/* rule 1: the handler gains lines, the time bar grows */}
      <In at="4.40s" x={140} y={440} w={340} h={330} from="fade">
        <Isr x={0} y={0} w={340} h={330} t="" s={24} style={{justifyContent: 'flex-start'}} />
        <div style={{position: 'absolute', left: 24, top: 20, ...txt(26, 700, C.rose)}}>handler</div>
        {Array.from({length: nLines}, (_, i) => <div key={i} style={{position: 'absolute', left: 24, top: 70 + i * 40, width: [240, 180, 260, 200, 230, 160][i], height: 18, borderRadius: 9, background: rgba(C.text, 0.35)}} />)}
      </In>
      {nLines > 0 ? <div style={{position: 'absolute', left: 520, top: 510, width: 30, height: nLines * 40, borderRadius: 8, background: C.gold}} /> : null}
      <Lb at="8.12s" x={140} y={800} w={480} s={28} c={C.gold} wrap>time when no other interrupt runs</Lb>
      {/* rule 2: the iceberg */}
      <Svg>
        {S.on('8.88s') ? <line x1={720} y1={water} x2={1200} y2={water} stroke={rgba('#cfe3ff', 0.5)} strokeWidth={4} strokeDasharray="14 10" opacity={S.ease('8.88s', 10)} /> : null}
        {tree > 0 ? <g opacity={tree} stroke={rgba(C.blue, 0.7)} strokeWidth={3}>
          <line x1={900} y1={530} x2={820} y2={650} /><line x1={900} y1={530} x2={1040} y2={650} /><line x1={820} y1={700} x2={760} y2={790} /><line x1={1040} y1={700} x2={980} y2={790} /><line x1={1040} y1={700} x2={1170} y2={790} />
        </g> : null}
      </Svg>
      <In at="8.88s" x={820} y={460} w={180} h={64} from="pop"><Bx x={0} y={0} w={180} h={64} c={C.blue} mono s={26}>helper();</Bx></In>
      <In at="8.88s" x={1010} y={474} from="pop"><Pill c={C.gold} s={22}>{S.on('11.44s') ? 'cost: cycles' : 'cost'}</Pill></In>
      {tree > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: tree}}>
          {[[740, 650], [960, 650], [680, 790], [900, 790], [1090, 790]].map(([x, y], i) => (
            <div key={i} style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 6, alignItems: 'center'}}>
              <div style={{width: 160, height: 50, boxSizing: 'border-box', borderRadius: 10, border: `2px solid ${rgba(C.blue, 0.7)}`, background: rgba(C.blue, 0.08), ...txt(24, 600, C.text), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>a call</div>
              {chips ? <div style={{width: 18, height: 18, borderRadius: 4, background: C.gold, opacity: S.ease('13.68s', 6, i * 2)}} /> : null}
            </div>
          ))}
        </div>
      ) : null}
      <Lb at="12.92s" x={720} y={870} w={500} s={28} c={C.dim} center>each can hide more beneath it</Lb>
      {/* rule 3 */}
      <PillAt at="17.76s" x={1330} y={440} c={C.red} s={30} mono>printf</PillAt>
      <PillAt at="18.64s" x={1520} y={440} c={C.red} s={30} mono>malloc</PillAt>
      <Lb at="19.84s" x={1300} y={520} w={540} s={28} c={C.text} wrap>reentrant: safe to call again while it's already running</Lb>
      <In at="21.56s" x={1300} y={680} w={420} h={240} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1), padding: '12px 20px', ...txt(28, 700, C.blue)}}>a function</div>
      </In>
      <Svg>
        {S.on('21.56s') ? (() => { const [x, y] = tok(run(0)); return <circle cx={x} cy={y} r={13} fill={C.blue} stroke={C.text} strokeWidth={3} />; })() : null}
        {t2 ? (() => { const [x, y] = tok2In < 1 ? [1510, lerp(640, 760, tok2In)] : tok(run(0.5)); return <circle cx={x} cy={y} r={13} fill={C.rose} stroke={C.text} strokeWidth={3} />; })() : null}
      </Svg>
    </>
  );
};

// S6-2: a shared lilac cell overwritten under a frozen trace; the frame closing in on the one spot
const SWAP = [
  'int t;', 'void swap(int* x, int* y) {', 't = *x;', '*x = *y;',
  '// hardware interrupt might invoke isr() here while', '// the function has been called from main or other', '// non-interrupt code',
  '*y = t;', '}', 'void isr(void) {', 'int x=1, y=2;', 'swap(&x, &y);', '}',
];
const Cell: React.FC<{x: number; y: number; n: string; v: string; c?: string; o?: number; bad?: boolean}> = ({x, y, n, v, c = C.lilac, o = 1, bad}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, width: 180, height: 76, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${bad ? C.red : c}`, background: rgba(bad ? C.red : c, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>{n} = {v}</div>
);
export const F20: React.FC = () => {
  const S = useS();
  const X = 80, Y = 300, W = 940, s = 26;
  const isrG = S.on('4.92s');
  const vIn = S.ease('15.04s', Math.round(0.66 * 30)), vOut = S.ease('22.16s', 14);
  const vAmt = vIn * (1 - vOut);
  const vOn = S.f >= S.at('15.04s') && S.f < S.at('22.16s') + 14 && vAmt > 0.001;
  const markRose = (S.on('15.04s') && !S.on('s4')) || (S.on('52.84s') && !S.on('54.5s'));
  const hl = (i: number) => {
    if (S.on('39.72s') && !S.on('44.92s')) return i === 7 ? 1 : 0;
    if (S.on('34.08s') && !S.on('38.56s')) return i >= 1 && i <= 8 ? 0.6 : 0;
    if (S.on('22.16s') && !S.on('s4')) return i >= 4 && i <= 6 ? 1 : 0;
    if (S.on('20.48s') && !S.on('22.16s')) return i === 3 ? 1 : 0;
    if (S.on('19.20s') && !S.on('20.48s')) return i === 2 ? 1 : 0;
    return 0;
  };
  const lines = SWAP.map((t, i) => ({t, g: i === 0 ? C.lilac : i >= 9 ? (isrG ? C.rose : C.slate) : C.blue, hl: hl(i), hc: (i >= 4 && i <= 6) || (S.on('34.08s') && !S.on('38.56s')) ? C.rose : C.gold, c: i >= 4 && i <= 6 && markRose ? C.rose : undefined}));
  const tV = S.on('35.80s') ? '1' : S.on('19.20s') ? '5' : '?';
  const aV = S.on('20.48s') ? '7' : '5';
  const bV = S.on('41.40s') ? '1' : '7';
  const CXc = 1120;
  return (
    <>
      <H color={C.rose} at="0.10s">Not safe to interrupt</H>
      <In at="8.32s" x={X} y={226} from="down"><div style={{...txt(28, 600, C.blue, true)}}>int a = 5, b = 7; swap(&a, &b);</div></In>
      <Illus x={X + 620} y={230} t="for example" at="8.32s" />
      <In at="1.04s" x={X} y={Y} w={W} h={13 * s * 1.45 + s * 1.2} from="fade">
        <Fx x={0} y={0} w={W} h={13 * s * 1.45 + s * 1.2} effects={vOn ? [vignette({amount: clamp01(0.88 * vAmt), radius: clamp01(lerp(0.7, 0.3, vAmt)), feather: 0.35, roundness: 0.6, color: '#16181d', mode: 'color', center: [0.42, (codeLineY(0, 5, s)) / (13 * s * 1.45 + s * 1.2)]})] : []}>
          <CodeCard x={0} y={0} w={W} s={s} lines={lines} />
        </Fx>
      </In>
      <Lb at="15.04s" x={X + W + 20} y={codeLineY(Y, 5, s) - 20} s={26} c={C.rose} out="s4">← an interrupt can land here</Lb>
      {/* the cells */}
      {S.on('2.24s') ? <Cell x={CXc} y={300} n="t" v={tV} o={S.ease('2.24s', 10)} /> : null}
      <Lb at="2.24s" x={CXc + 200} y={318} s={26} c={C.lilac}>global, shared</Lb>
      {S.on('11.12s') ? <Cell x={CXc} y={420} n="a" v={aV} c={C.blue} o={S.ease('11.12s', 8)} /> : null}
      {S.on('11.92s') ? <Cell x={CXc + 210} y={420} n="b" v={bV} c={C.blue} o={S.ease('11.92s', 8)} bad={S.on('41.40s')} /> : null}
      <Lb at="11.12s" x={CXc + 420} y={438} s={26} c={C.blue}>main</Lb>
      {S.on('23.68s') ? <Cell x={CXc} y={540} n="x" v={S.on('37.48s') ? '2' : '1'} c={C.rose} o={S.ease('23.68s', 8)} /> : null}
      {S.on('23.68s') ? <Cell x={CXc + 210} y={540} n="y" v={S.on('37.48s') ? '1' : '2'} c={C.rose} o={S.ease('23.68s', 8)} /> : null}
      <Lb at="23.68s" x={CXc + 420} y={558} s={26} c={C.rose}>isr()</Lb>
      <In at="37.48s" x={CXc + 480} y={556} from="pop"><Mark ok s={30} /></In>
      <Lb at="22.16s" x={CXc} y={640} s={28} c={C.gold} out="s4" it>frozen here</Lb>
      {/* the question */}
      <In at="27.44s" x={CXc} y={700} w={700} out="s5" from="fade">
        <div style={{...txt(32, 700, C.text), whiteSpace: 'normal', lineHeight: 1.3}}>The interrupt fires here, and the handler swaps its own 1 and 2. What are <span style={{fontFamily: 'monospace', color: C.blue}}>a</span> and <span style={{fontFamily: 'monospace', color: C.blue}}>b</span> when main's swap finishes?</div>
      </In>
      <Ring x={1760} y={190} />
      <Lb at="34.08s" x={CXc} y={640} s={30} c={C.rose} out="38.56s">isr() runs its own swap, start to finish</Lb>
      <Lb at="39.72s" x={CXc} y={640} s={30} c={C.gold} out="44.92s">main resumes at <span style={{fontFamily: 'JetBrains Mono', color: C.gold}}>*y = t;</span></Lb>
      <In at="44.92s" x={CXc} y={720} from="up"><div style={{display: 'flex', gap: 24, alignItems: 'center', ...txt(40, 800, C.text, true)}}>a = 7, b = 1 <Mark s={40} /></div></In>
      <Lb at="47.56s" x={CXc} y={800} s={32} c={C.dim} mono>b = 5 <span style={{fontFamily: 'Figtree', fontStyle: 'italic'}}>expected</span></Lb>
      <Lb at="56.04s" x={X} y={940} s={36} c={C.text} wt={800}>that's why interrupt bugs are hard to find</Lb>
    </>
  );
};

// S6-3: tethers from each function to the shared state it touches; a wiper that leaves RAM as it was
const FNS: [string, string, boolean][] = [['uses static', '3.52s', false], ['uses a global', '4.32s', false], ['C++ object', '8.00s', false], ['malloc', '12.00s', true], ['new', '12.96s', true], ['printf', '13.48s', true], ['any I/O', '14.64s', false]];
export const F21: React.FC = () => {
  const S = useS();
  const FW = 220, FX = (i: number) => 130 + i * 240, FY = 260, FHt = 110;
  const red = S.ease('5.76s', 10);
  const wipe = S.lin('18.48s', 24);
  const s4 = S.ease('26.72s', 12);
  const ram = S.ease('16.96s', 12) * (1 - s4);
  const tick = S.ease('28.88s', 12);
  const shared: [number, number, string, string][] = [[1, 470, 'global', '4.32s'], [3.5, 470, 'heap', '12.00s'], [5.5, 470, 'output stream', '13.48s']];
  return (
    <>
      <H color={C.rose} at="0.10s">What isn't reentrant</H>
      <Svg>
        {[[1, 0], [3, 1], [4, 1], [5, 2], [6, 2]].map(([fi, si], k) => {
          const key = FNS[fi][1];
          if (!S.on(key)) return null;
          const sx = FX(shared[si][0]) + FW / 2, x1 = FX(fi) + FW / 2;
          return <path key={k} d={`M${x1},${FY + FHt} C${x1},${FY + FHt + 60} ${sx},${430} ${sx},${470}`} fill="none" stroke={fi === 1 ? mix(C.lilac, C.red, red) : C.red} strokeWidth={4} strokeDasharray="1 0" opacity={S.ease(key, 10)} />;
        })}
      </Svg>
      {FNS.map(([t, k, mono], i) => (
        <In key={i} at={i < 2 ? '1.60s' : k} d={i < 2 ? i * 3 : 0} x={FX(i)} y={FY} w={FW} h={FHt} from="pop">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text, mono)}}>
            {i < 2 && !S.on(k) ? 'a function' : t}
            {i === 0 && S.on(k) ? <div style={{marginTop: 6, padding: '0 10px', borderRadius: 6, border: `2px solid ${mix(C.lilac, C.red, red)}`, background: rgba(C.lilac, 0.25), ...txt(22, 700, C.lilac, true)}}>static</div> : null}
            {i === 2 ? <div style={{display: 'flex', gap: 6, marginTop: 6}}>{[0, 1, 2].map(j => <div key={j} style={{width: 22, height: 22, borderRadius: 4, background: rgba(C.lilac, 0.5), border: `2px solid ${C.lilac}`}} />)}</div> : null}
          </div>
        </In>
      ))}
      {S.on('1.60s') ? [2, 3, 4, 5, 6].map(i => S.on(FNS[i][1]) ? null : <div key={i} style={{position: 'absolute', left: FX(i), top: FY, width: FW, height: FHt, boxSizing: 'border-box', borderRadius: 14, border: `3px dashed ${rgba(C.blue, 0.35)}`, opacity: S.ease('1.60s', 10)}} />) : null}
      {shared.map(([fx, y, t, k], i) => (
        <In key={t} at={k} x={FX(fx) + FW / 2 - 110} y={y} w={220} h={64} from="pop"><Bx x={0} y={0} w={220} h={64} c={C.lilac} s={26}>{t}</Bx></In>
      ))}
      <Lb at="5.76s" x={FX(0)} y={560} s={30} c={C.red}>unprotected</Lb>
      {/* the saved context against all of RAM */}
      {ram > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: ram}}>
          <Frame x={130} y={700} w={200} h={130} c={C.rose} title="context" />
          <div style={{position: 'absolute', left: 400, top: 640, width: 700, height: 300, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.06), overflow: 'hidden'}}>
            {Array.from({length: 24}, (_, i) => <div key={i} style={{position: 'absolute', left: 20 + (i % 8) * 84, top: 20 + Math.floor(i / 8) * 90, width: 64, height: 60, borderRadius: 6, background: rgba([C.lilac, C.blue, C.slate][i % 3], 0.35)}} />)}
            {wipe > 0 && wipe < 1 ? <div style={{position: 'absolute', left: wipe * 700 - 20, top: 0, width: 20, height: 300, background: rgba(C.text, 0.5)}} /> : null}
            <div style={{position: 'absolute', right: 14, bottom: 8, ...txt(24, 700, C.slate)}}>RAM</div>
          </div>
        </div>
      ) : null}
      <Lb at="16.96s" x={130} y={850} w={240} s={26} c={C.dim} wrap out="26.72s">a bare minimum</Lb>
      <Lb at="18.48s" x={400} y={950} s={30} c={C.text} out="26.72s">not a clean slate</Lb>
      {/* a global or two, protected */}
      <Svg>
        {S.on('20.00s') ? <LoopRing cx={1690} cy={790} r={80} s={0.55} ang={lapAng(S.f, S.at('20.00s'), 50)} o={S.ease('20.00s', 10)} /> : null}
        {S.on('22.32s') ? <Arrow x1={1400} y1={780} x2={1460} y2={780} at="22.32s" color={C.rose} w={4} /> : null}
        {S.on('22.32s') ? <Arrow x1={1590} y1={780} x2={1612} y2={780} at="22.32s" d={8} color={C.blue} w={4} head={false} /> : null}
        {S.on('24.96s') ? <rect x={1180} y={690} width={620} height={200} rx={20} fill="none" stroke={C.rose} strokeWidth={5} opacity={S.ease('24.96s', 10)} /> : null}
      </Svg>
      <In at="20.00s" x={1200} y={740} w={190} h={80} from="pop"><Isr x={0} y={0} w={190} h={80} t="handler" s={26} style={{alignItems: 'center'}} /></In>
      <In at="20.00s" x={1470} y={750} w={120} h={60} from="pop"><Bx x={0} y={0} w={120} h={60} c={C.lilac} s={24}>flag</Bx></In>
      <Lb at="24.96s" x={1190} y={900} s={28} c={C.rose}>protected</Lb>
      {/* the worst time */}
      {s4 > 0 ? (
        <div style={{position: 'absolute', left: 400, top: 660, opacity: s4}}>
          {[0, 1, 2].map(i => <div key={i} style={{width: [520, 420, 480][i], height: 26, borderRadius: 13, background: rgba(C.blue, 0.4), marginTop: 30}} />)}
        </div>
      ) : null}
      <Svg>{tick > 0 ? <g opacity={tick}><line x1={lerp(1000, 940, tick)} y1={lerp(620, 731, tick)} x2={lerp(1000, 940, tick) - 60} y2={lerp(620, 731, tick)} stroke={C.rose} strokeWidth={6} strokeLinecap="round" /><circle cx={lerp(1000, 940, tick)} cy={lerp(620, 731, tick)} r={10} fill={C.rose} /></g> : null}</Svg>
      <Lb at="28.88s" x={400} y={820} s={30} c={C.rose}>at the worst time</Lb>
    </>
  );
};

// S6-4: the work sliding out of the handler card into the main loop
const FEED = [
  {t: 'volatile tBoolean gFeedChicken= FALSE; // global variable set by the interrupt', g: C.lilac},
  {t: '                                       // handler, which is cleared by normal', g: C.lilac},
  {t: '                                       // code when event handled', g: C.lilac},
  {t: '// disallow nesting of interrupts', g: C.rose},
  {t: 'void TIM2_IRQHandler(void){', g: C.rose},
  {t: '__disable_irq();', g: C.rose},
  {t: 'gFeedChicken = TRUE;', g: C.lilac},
  {t: "// acknowledge the timer's interrupt (see the manual)", g: C.teal},
  {t: '__enable_irq();', g: C.rose},
  {t: '}', g: C.rose},
];
export const F22: React.FC = () => {
  const S = useS();
  const X = 70, Y = 230, W = 1240, s = 24;
  const ack = S.ease('17.84s', 12);
  const hlOf = (i: number) => {
    if (i === 4 && S.on('2.08s') && !S.on('4.08s')) return 1;
    if (i === 6 && S.on('4.08s') && !S.on('5.68s')) return 1;
    if (i === 0 && S.on('5.68s') && !S.on('13.76s')) return 1;
    if ((i === 5 && S.on('13.76s') || i === 8 && S.on('14.60s')) && !S.on('17.84s')) return 1;
    if (i === 7 && S.on('17.84s') && !S.on('25.36s')) return 1;
    return 0;
  };
  const lines = FEED.map((l, i) => ({...l, hl: hlOf(i), hc: i === 7 ? C.teal : i === 0 ? C.lilac : C.gold, o: i === 7 ? ack : 1, dx: i === 7 ? -40 * (1 - ack) : 0}));
  const ly = (i: number) => codeLineY(Y, i, s);
  const pf = S.ease('25.36s', 30), fd = S.ease('26.72s', 30);
  const into = S.ease('28.64s', 26);
  const clr = S.ease('30.32s', 10);
  const turn = S.on('31.44s') ? (S.f - S.at('31.44s')) * 8 : 0;
  const ghost = S.on('22.96s') ? S.ease('22.96s', 14) * (1 - S.lin('24.4s', 12)) : 0;
  const LX = 820, LY = 840;
  return (
    <>
      <H color={C.rose} at="0.10s">The feed-the-chicken handler</H>
      <In at="0.56s" x={X} y={Y} w={W} from="fade"><CodeCard x={0} y={0} w={W} s={s} lines={lines} /></In>
      {/* margin tags */}
      <Lb at="5.68s" x={X + W + 24} y={ly(0) - 20} w={480} s={26} c={C.lilac} wrap>← changes outside the normal flow</Lb>
      <Lb at="10.32s" x={X + W + 24} y={ly(0) + 46} s={26} c={C.text}>always re-read it</Lb>
      <Lb at="13.76s" x={X + 560} y={ly(5) - 18} s={24} c={C.gold} out="17.84s">← off</Lb>
      <Lb at="14.60s" x={X + 560} y={ly(8) - 18} s={24} c={C.gold} out="17.84s">← on</Lb>
      <Svg>
        {S.on('15.52s') ? <path d={`M${X + W + 14},${ly(5) - 10} L${X + W + 30},${ly(5) - 10} L${X + W + 30},${ly(8) + 10} L${X + W + 14},${ly(8) + 10}`} fill="none" stroke={C.rose} strokeWidth={4} opacity={S.ease('15.52s', 8)} /> : null}
        {ghost > 0 ? <path d={`M${X + 300},${Y + 410} C${X + 140},${Y + 520} ${X - 40},${ly(5)} ${X + 30},${ly(4)}`} fill="none" stroke={C.rose} strokeWidth={5} strokeDasharray="12 8" opacity={ghost * 0.8} /> : null}
        {S.on('28.64s') ? <LoopRing cx={LX} cy={LY} r={110} s={0.7} ang={lapAng(S.f, S.at('28.64s'), 50)} o={S.ease('28.64s', 10)} /> : null}
      </Svg>
      <Lb at="15.52s" x={X + W + 44} y={ly(6) - 20} s={26} c={C.rose}>no nesting in here</Lb>
      <Lb at="22.96s" x={X + 330} y={Y + 420} s={26} c={C.rose} out="24.4s" it>without it: fires again</Lb>
      {/* printf and the feeder slide out of the handler, into the loop */}
      {S.on('25.36s') ? (
        <div style={{position: 'absolute', left: lerp(lerp(1500, 1180, pf), LX + 170, into), top: lerp(lerp(560, 600, pf) + 140 * bump2(pf), LY - 110, into), opacity: Math.min(1, pf * 3)}}>
          <Pill c={C.blue} s={28} mono>printf</Pill>
        </div>
      ) : null}
      {S.on('26.72s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <Feeder x={lerp(lerp(1600, 1260, fd), LX + 230, into)} y={lerp(lerp(700, 760, fd) + 140 * bump2(fd), LY + 40, into)} s={1.1} turn={turn} grain={turn ? 1 : 0} o={Math.min(1, fd * 3)} />
        </svg>
      ) : null}
      {S.on('28.64s') ? (
        <div style={{position: 'absolute', left: LX - 380, top: LY - 30, width: 220, height: 64, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.6 * (1 - clr) + 0.06), opacity: S.ease('28.64s', 10), ...txt(24, 700, clr > 0.5 ? C.dim : C.bg, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{clr > 0.5 ? 'FALSE' : 'TRUE'}</div>
      ) : null}
      <Lb at="28.64s" x={LX - 380} y={LY + 44} s={24} c={C.lilac}>gFeedChicken</Lb>
      <Lb at="28.64s" x={LX - 90} y={LY - 170} s={26} c={C.blue}>main loop</Lb>
      <PillAt at="33.76s" x={X + W - 200} y={Y + 420} c={C.rose} s={28}>it's time</PillAt>
      <PillAt at="35.76s" x={LX + 360} y={LY + 70} c={C.blue} s={28}>does the feeding</PillAt>
    </>
  );
};
const bump2 = (p: number) => Math.sin(Math.PI * clamp01(p)) * 0;
