// Scenes for section 7: The pin moves (S7-1 … S7-3)
import React from 'react';
import {C, MONO, FONT, rgba, useS, In, H, Svg, Ring, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, StopRow, cellL, rowW, Ok, No, CodeCard, KnobCell, WOOD} from '../motifs';
import {Schematic} from './s4';

// S7-1: the trace lifted and re-soldered one pin along; every IO1_2 in a spread of code lighting red
const SPREAD = [
  'P1OUT |= BIT2;  // IO1_2', 'status = IO1_2;', 'if (pin == IO1_2)', '#define BLINK IO1_2',
  'init(IO1_2);', 'IO1_2 high on error', 'pins[4] = IO1_2;', 'test_pin(IO1_2);',
  'blink(IO1_2, 500);', 'case IO1_2:', 'off(IO1_2);', 'mask = IO1_2;',
];
export const F24: React.FC = () => {
  const S = useS();
  const SC = 0.8, TX = 960 - 860 * SC, TY = 236 - 300 * SC;
  const glow = S.lin('4.56s', 6) * (1 - S.lin('4.56s', 16, 10));
  const lift = S.ease('10.64s', 30);
  const hl11 = S.lin('12.32s', 8);
  const pcb = S.ease('7.28s', 16);
  return (
    <>
      <H color={C.copper} at="0.20s">The LED moved</H>
      {/* the PCB outline under the schematic */}
      <div style={{position: 'absolute', left: TX + 440 * SC, top: TY + 270 * SC + (1 - pcb) * 120, width: 880 * SC, height: 590 * SC, borderRadius: 26, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.08), opacity: pcb}} />
      <Lb at="7.28s" x={TX + 440 * SC} y={TY + 870 * SC} s={26} c={C.slate} wt={700}>printed circuit board</Lb>
      <Svg>
        <g transform={`translate(${TX},${TY}) scale(${SC})`} opacity={S.lin('2.08s', 10)}>
          <Schematic glow10={glow} liftP={lift} hl11={hl11} />
        </g>
      </Svg>
      <In at="2.08s" x={TX + 1300 * SC} y={TY + 480 * SC} from="pop" out="10.64s"><Ok s={44} /></In>
      <In at="12.32s" x={TX + 1300 * SC} y={TY + 400 * SC} from="pop"><Pill c={C.lilac} s={28} mono>pin 11: IO1_3</Pill></In>
      <In at="14.00s" x={140} y={300} from="left"><Pill c={C.text} s={30}>prototype · LED on pin 10</Pill></In>
      <In at="14.00s" x={140} y={370} from="left" d={6}><Pill c={C.lilac} s={30}>PCB · LED on pin 11</Pill></In>
      <Lb at="14.00s" x={140} y={440} s={28} c={C.dim} wt={700}>both must keep working</Lb>
      {/* a dozen code cards that name the pin */}
      {SPREAD.map((t, k) => {
        const col = k % 4, row = Math.floor(k / 4);
        const red = S.lin(`${(23.92 + k * 0.145).toFixed(2)}s`, 6);
        const parts = t.split('IO1_2');
        return (
          <In key={k} at="20.24s" d={k * 2} x={130 + col * 420} y={690 + row * 104} w={390} h={84} from="up">
            <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 12, background: '#10141c', border: `2px solid ${red > 0 ? rgba(C.red, 0.7) : C.line}`, display: 'flex', alignItems: 'center', padding: '0 18px', ...txt(26, 600, C.text, true)}}>
              <span style={{whiteSpace: 'pre'}}>{parts[0]}<span style={{color: mix(C.lilac, C.red, red), fontWeight: 800}}>IO1_2</span>{parts[1]}</span>
            </div>
          </In>
        );
      })}
      <Illus x={130} y={1002 - 6} at="20.24s" t="for example" />
      <Lb at="23.92s" x={140} y={510} w={420} s={30} c={C.red} wt={700} wrap>names pins everywhere ⇒ changes everywhere</Lb>
    </>
  );
};

// S7-2: pause. The name in front, the tracker behind re-hooked from bit 2 to bit 3
const HDR = ['#define LED_SET_DIRECTION (P1DIR)', '#define LED_REGISTER      (P1OUT)', '#define LED_BIT           (1 << 2)   /* old board */'];
const APP = ['LED_SET_DIRECTION |= LED_BIT;  // set the I/O to be output', 'LED_REGISTER |= LED_BIT;       // turn the LED on', 'LED_REGISTER &= ~LED_BIT;      // turn the LED off'];
export const F25: React.FC = () => {
  const S = useS();
  const CS = 56, G = 7, NG = 16, RX = 1180, RY = 760;
  const kx = (i: number) => cellL(RX, 8, CS, G, NG, i) + CS / 2;
  const up2 = S.ease('27.64s', 10);
  const in3 = S.ease('29.40s', 10);
  const hook = S.ease('29.40s', 16);
  const bit = lerp(2, 3, hook);
  const hx = lerp(kx(2), kx(3), hook);
  const CW = 16.8; // JetBrains Mono at 28 px
  const digitX = 102 + 12 + 8 + 28 * 0.6 + 32 * CW;
  const commentO = 1 - in3;
  const lineY = 238 + 16 + 2 * 28 * 1.45;
  const blue = (k: number) => S.lin('32.28s', 6, k * 8);
  return (
    <>
      <H color={C.teal} at="0.20s">Pause: what changes?</H>
      <CodeCard at="2.48s" x={100} y={236} w={1020} s={28} tc={C.teal} lines={[
        {t: HDR[0], g: 't', at: '4.56s'},
        {t: HDR[1], g: 't', at: '5.76s'},
        {t: S.on('27.64s') ? '#define LED_BIT           (1 <<  )' : HDR[2], g: 't', at: '7.96s', hl: S.on('11.68s') && !S.on('12.64s') ? 1 : 0},
      ]} />
      {S.on('27.64s') ? (
        <>
          <div style={{position: 'absolute', left: digitX, top: lineY - 14 * up2, opacity: (1 - in3) * (1 - 0.5 * up2), ...txt(28, 700, C.dim, true), lineHeight: 1.45}}>2</div>
          <div style={{position: 'absolute', left: digitX, top: lineY - 14 * (1 - in3), opacity: in3, ...txt(28, 800, C.gold, true), lineHeight: 1.45}}>3</div>
          <div style={{position: 'absolute', left: digitX + 5 * CW, top: lineY, opacity: commentO, ...txt(28, 500, rgba(C.green, 0.8), true), lineHeight: 1.45}}>/* old board */</div>
        </>
      ) : null}
      <Lb at="2.48s" x={1140} y={250} s={26} c={C.teal} wt={700}>board-specific header</Lb>
      <Lb at="36.44s" x={1140} y={290} s={30} c={C.gold} wt={800}>one number, one file</Lb>
      {/* the knob in front, the tracker behind */}
      {S.on('14.48s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}} opacity={S.lin('14.48s', 10)}>
          <path d={`M640,460 C640,560 ${hx},600 ${hx},${RY - 4}`} stroke={WOOD} strokeWidth={5} fill="none" strokeDasharray="10 6" />
          <circle cx={hx} cy={RY - 4} r={7} fill={WOOD} />
          <rect x={460} y={400} width={360} height={130} rx={14} fill={rgba(WOOD, 0.2)} stroke={WOOD} strokeWidth={3} />
          <KnobCell cx={540} cy={465} cs={96} p={1} />
          <text x={600} y={474} fill={C.teal} fontFamily={MONO} fontWeight={800} fontSize={30}>LED_BIT</text>
        </svg>
      ) : null}
      <Illus x={840} y={420} at="14.48s" t="illustration: knob and tracker" />
      <CodeCard at="12.64s" x={100} y={560} w={1020} s={28} tc={C.blue} lines={APP.map((t, k) => ({t, g: 'b' as const, hl: S.on('32.28s') && !S.on('35.00s') ? blue(k) : 0}))} />
      {APP.map((_, k) => <div key={k} style={{position: 'absolute', left: 1134, top: 576 + k * 40.6, opacity: S.lin('33.56s', 6, k * 4)}}><Ok s={32} /></div>)}
      <Lb at="33.56s" x={100} y={720} s={32} c={C.green} wt={800}>none change</Lb>
      <StopRow x={RX} y={RY} n={8} cs={CS} gap={G} ng={NG} d={(i) => (i === Math.round(bit) && (hook < 0.05 || hook > 0.95) ? 1 : 0)} o={S.lin('14.48s', 10)} hex={S.on('30.84s') ? '0x08' : '0x04'} hexS={30} hexC={S.on('30.84s') ? C.gold : C.lilac} lab={(i) => (i === Math.round(bit) ? 1 : 0)} />
      <In at="16.88s" x={RX} y={RY - 80} from="pop"><Pill c={C.copper} s={28}>LED now on IO1_3</Pill></In>
      {/* the questions */}
      <Lb at="20.52s" x={100} y={850} s={38} c={C.text} wt={700}>The new <span style={{fontFamily: MONO, color: C.teal}}>LED_BIT</span>, in hex?</Lb>
      <Lb at="22.64s" x={100} y={910} s={38} c={C.text} wt={700}>How many of the <span style={{color: C.blue}}>blue lines</span> change?</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// S7-3: two boards, one build switch; a token dropped through the #if chain
export const F26: React.FC = () => {
  const S = useS();
  const stack = S.ease('2.80s', 30), shrink = S.ease('6.00s', 16);
  const hdrO = 1 - S.ease('18.92s', 12);
  const CX = 700, CW = 520, GY = [480, 570, 660], FLOOR = 750, TOKX = CX + CW - 70;
  // token 1: dropped at 28.60, past #if at 31.52, through #elif at 32.48, rolls out to v2 at 33.92
  const tk1 = (() => {
    if (!S.on('28.60s')) return null;
    const f = S.f;
    const a = S.at('28.60s'), b = S.at('31.52s'), c = S.at('32.48s'), d = S.at('33.92s');
    let x = TOKX, y = 250;
    if (f < b) y = lerp(250, GY[0] - 30, clamp01((f - a) / 12));
    else if (f < c) y = lerp(GY[0] - 30, GY[1] - 30, clamp01((f - b) / 10));
    else if (f < d) y = lerp(GY[1] - 30, GY[1] + 10, clamp01((f - c) / 10));
    else { y = lerp(GY[1] + 10, 630, clamp01((f - d) / 14)); x = lerp(TOKX, 1500, clamp01((f - d) / 14)); }
    const o = 1 - S.lin('34.80s', 8);
    return {x, y, o};
  })();
  const tk2 = (() => {
    if (!S.on('34.80s')) return null;
    const f = S.f, a = S.at('34.80s'), b = S.at('36.08s');
    const y = f < b ? lerp(250, GY[1] + 40, clamp01((f - a) / 30)) : lerp(GY[1] + 40, FLOOR - 26, clamp01((f - b) / 8));
    return {x: TOKX, y, o: 1 - S.lin('s4', 10)};
  })();
  const elifOpen = S.ease('32.48s', 8) * (1 - S.lin('34.80s', 8));
  const v2lit = S.lin('33.92s', 8) * (1 - S.lin('34.80s', 10));
  const errFlash = S.lin('36.08s', 4) * (1 - 0.5 * S.lin('36.08s', 14, 6));
  const struck = S.ease('34.80s', 10);
  const chainIn = S.lin('18.92s', 10);
  const s4o = S.lin('s4', 10);
  return (
    <>
      <H color={C.teal} at="0.20s">Two boards, one build switch</H>
      {/* the three-define header, stacking up for more pins, then two lines */}
      <div style={{position: 'absolute', inset: 0, opacity: hdrO * S.lin('0.40s', 10)}}>
        {[3, 2, 1, 0].map(k => (
          <div key={k} style={{position: 'absolute', left: 560 + k * 26 * stack * (1 - shrink), top: 260 + k * 60 * stack * (1 - shrink), opacity: k === 0 ? 1 : stack * (1 - shrink)}}>
            <CodeCard x={0} y={0} w={800} s={28} tc={C.teal} lines={shrink > 0.5 ? [{t: '#define LED_PORT ...', g: 't'}, {t: '#define LED_PIN  ...', g: 't'}] : HDR.slice(0, 3).map(t => ({t: t.replace('   /* old board */', ''), g: 't' as const}))} />
          </div>
        ))}
        <Lb at="2.80s" x={1420} y={440} s={28} c={C.red} wt={700} out="6.00s">three defines per pin: unwieldy</Lb>
        <Lb at="6.00s" x={1420} y={300} s={28} c={C.teal} wt={700}>just a port and a pin</Lb>
      </div>
      {/* the two board headers */}
      {[['ioMapping_v1.h', '2', '10.08s', ['11.60s', '12.40s'], 140], ['ioMapping_v2.h', '3', '13.20s', ['13.20s', '15.36s'], 1280]].map(([name, pin, at, ks, x]: any, k) => {
        const lit = k === 1 ? v2lit : 0;
        return (
          <In key={name} at={at} x={x} y={580} w={500} from={k === 0 ? 'left' : 'right'}>
            <div style={{borderRadius: 14, background: '#10141c', border: `${lit > 0 ? 4 : 2}px solid ${lit > 0 ? C.gold : rgba(C.teal, 0.6)}`, boxShadow: lit > 0 ? `0 0 40px ${rgba(C.gold, 0.4 * lit)}` : undefined, overflow: 'hidden'}}>
              <div style={{...txt(26, 700, C.dim, true), padding: '8px 18px', background: C.panel2, borderBottom: `1px solid ${C.line}`}}>{name}</div>
              <div style={{padding: '10px 18px', ...txt(28, 600, C.text, true), lineHeight: 1.5}}>
                <div style={{opacity: S.lin(ks[0], 8)}}>#define <span style={{textDecoration: S.on('16.56s') ? `underline ${C.gold} 3px` : 'none', textUnderlineOffset: 6}}>LED_PORT</span> 1</div>
                <div style={{opacity: S.lin(ks[1], 8)}}>#define <span style={{textDecoration: S.on('16.56s') ? `underline ${C.gold} 3px` : 'none', textUnderlineOffset: 6}}>LED_PIN</span> <span style={{color: C.lilac}}>{pin}</span></div>
              </div>
            </div>
          </In>
        );
      })}
      <Lb at="16.56s" x={140} y={760} s={28} c={C.gold} wt={700} out="s1">same names, different numbers</Lb>
      {/* main.c */}
      <In at="22.40s" x={CX} y={300} w={CW} from="down">
        <div style={{borderRadius: 14, background: '#10141c', border: `2px solid ${rgba(C.blue, 0.7)}`, overflow: 'hidden'}}>
          <div style={{...txt(24, 700, C.dim, true), padding: '4px 16px', background: C.panel2}}>main.c</div>
          <div style={{display: 'flex', alignItems: 'center', padding: '6px 0'}}><div style={{width: 8, alignSelf: 'stretch', background: C.blue, margin: '0 14px 0 12px', borderRadius: 3}} /><span style={{...txt(26, 600, C.text, true)}}>#include "ioMapping.h"</span></div>
        </div>
      </In>
      <Lb at="38.88s" x={CX + CW + 20} y={330} s={26} c={C.blue} wt={700}>unchanged throughout</Lb>
      {/* the chain: ioMapping.h as three gates and a floor */}
      {S.on('18.92s') ? (
        <div style={{position: 'absolute', left: CX, top: 400, width: CW, height: 380, opacity: chainIn, borderRadius: 14, background: '#10141c', border: `2px solid ${rgba(C.teal, 0.7)}`}}>
          <div style={{...txt(24, 700, C.dim, true), padding: '4px 16px', background: C.panel2, borderRadius: '12px 12px 0 0'}}>ioMapping.h</div>
          {[['#if COMPILING_FOR_V1', 0], ['#elif COMPILING_FOR_V2', 1], ['#else', 2]].map(([t, k]: any) => (
            <div key={k} style={{position: 'absolute', left: 18, top: GY[k] - 400 - 20, ...txt(24, 700, k === 1 && elifOpen > 0 ? C.gold : C.teal, true)}}>{t}</div>
          ))}
          <div style={{position: 'absolute', left: 18, top: FLOOR - 400 - 40, ...txt(24, 700, errFlash > 0 ? C.red : C.dim, true)}}>#error</div>
        </div>
      ) : null}
      <Svg>
        {S.on('18.92s') ? (
          <g opacity={chainIn}>
            {GY.map((y, k) => {
              const open = k === 1 ? elifOpen : 0;
              return <line key={k} x1={TOKX - 44} y1={y} x2={TOKX - 44 + 88 * (1 - open)} y2={y + 30 * open} stroke={C.teal} strokeWidth={7} strokeLinecap="round" />;
            })}
            <rect x={CX + 10} y={FLOOR} width={CW - 20} height={14} rx={6} fill={errFlash > 0 ? mix(C.dim, C.red, errFlash) : C.dim} />
          </g>
        ) : null}
        {tk1 ? <circle cx={tk1.x} cy={tk1.y} r={18} fill={C.teal} opacity={tk1.o} /> : null}
        {tk2 ? <circle cx={tk2.x} cy={tk2.y} r={18} fill={C.teal} opacity={tk2.o} /> : null}
      </Svg>
      {/* the build-settings strip */}
      <In at="27.76s" x={1260} y={214} w={560} h={56} from="right">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.1), display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px'}}>
          <span style={{...txt(24, 700, C.dim)}}>build:</span>
          <span style={{position: 'relative', ...txt(24, 700, C.text, true), opacity: 1 - 0.6 * struck}}>-DCOMPILING_FOR_V2=1{struck > 0 ? <span style={{position: 'absolute', left: 0, top: '50%', height: 4, width: `${100 * struck}%`, background: C.red}} /> : null}</span>
          {S.on('37.12s') ? <No s={34} /> : null}
        </div>
      </In>
      <Lb at="27.76s" x={1260} y={278} s={24} c={C.dim} wt={700}>one way to do it</Lb>
      {S.on('36.08s') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 800, textAlign: 'center', opacity: S.lin('36.08s', 6) * (1 - s4o), ...txt(26, 700, C.red, true)}}>#error "No I/O map selected for the board. What is your target?"</div> : null}
      {/* the tip: spreadsheet → CSV → script → header ↔ schematic */}
      {S.on('44.08s') ? (
        <div style={{position: 'absolute', left: 140, top: 880, width: 1640, height: 120, opacity: S.lin('44.08s', 10)}}>
          <div style={{position: 'absolute', left: 0, top: 10, display: 'grid', gridTemplateColumns: 'repeat(3, 84px)', gap: 3}}>
            {['pin', 'port', 'bit', 'LED', '1', '3', 'BTN', '2', '0'].map((c, k) => <div key={k} style={{height: 30, background: k < 3 ? rgba(C.slate, 0.3) : rgba(C.slate, 0.12), ...txt(24, 700, C.text, true), textAlign: 'center', lineHeight: '30px'}}>{c}</div>)}
          </div>
          <div style={{position: 'absolute', left: 270, top: 10, ...txt(20, 700, C.dim)}}>EXAMPLE</div>
        </div>
      ) : null}
      <Svg>
        <Arrow x1={380} y1={930} x2={500} y2={930} at="45.92s" color={C.dim} w={4} />
        <Arrow x1={690} y1={930} x2={790} y2={930} at="47.12s" color={C.dim} w={4} />
        <Arrow x1={930} y1={930} x2={1030} y2={930} at="48.32s" color={C.dim} w={4} />
        {S.on('47.12s') ? (
          <g opacity={S.lin('47.12s', 8)} transform={`translate(860,930) rotate(${S.f * 2})`}>
            {Array.from({length: 8}, (_, k) => <rect key={k} x={-7} y={-40} width={14} height={18} fill={C.slate} transform={`rotate(${k * 45})`} />)}
            <circle r={28} fill={C.bg} stroke={C.slate} strokeWidth={8} />
          </g>
        ) : null}
        {S.on('50.16s') ? <line x1={1340} y1={930} x2={1460} y2={930} stroke={C.green} strokeWidth={4} strokeDasharray="6 6" opacity={S.lin('50.16s', 6)} /> : null}
      </Svg>
      <In at="45.92s" x={520} y={900} from="pop"><Pill c={C.slate} s={28} mono>.csv</Pill></In>
      <Lb at="47.12s" x={800} y={976} w={120} s={24} c={C.dim} center wt={700}>script</Lb>
      <In at="48.32s" x={1050} y={900} from="pop"><Pill c={C.teal} s={28} mono>ioMapping_v2.h</Pill></In>
      <In at="50.16s" x={1470} y={900} from="pop"><Pill c={C.slate} s={28}>schematic <span style={{color: C.green}}>✓</span></Pill></In>
    </>
  );
};
