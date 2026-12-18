// "Close": the bench, tidied; each piece lit as it's named; the order ticket, full; the figure puts on the cap.
import React from 'react';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {RustCard} from '../rustkit';
import {Lab} from '../motifs';
import {boilSeed} from '../gallery';
import {Tx, lerp, smooth, cl01, mono, INK, PAPER, BRASS, STEEL, GILT, MM, MET, DOG, MOUNT, WOOD, WOOD2, WOODD, Bench, Ticket, Cap, WizHat, Peg, Sketch, BreedSheet, Frame, Mount} from '../world';
import {Easel} from './e';
import {VecTray} from './f';
import {COUNTER_IMPL, OUTLINE_OUT1} from '../code';

const ITEM = COUNTER_IMPL.split('\n')[1].trim();
const ONWOOD: React.CSSProperties = {background: 'rgba(22,24,29,0.82)', padding: '3px 10px', borderRadius: 8};
const Glow: React.FC<{x: number; y: number; w: number; h: number; o: number; r?: number}> = ({x, y, w, h, o, r = 14}) =>
  o > 0 ? <div style={{position: 'absolute', left: x - 8, top: y - 8, width: w + 16, height: h + 16, borderRadius: r, border: `4px solid ${C.gold}`, boxShadow: `0 0 26px ${rgba(C.gold, 0.55)}`, opacity: o}} /> : null;

export const S0601: React.FC = () => {
  const S = useS();
  const lit = (k: string, next?: string) => S.ease(k, 10) * (next ? 1 - 0.75 * S.lin(next, 12) : 1);
  const HX = 750, HY = 590, HEAD = HY - 258;
  const still = S.on('say', 24);
  const seed = boilSeed(S.f, still);
  const wav = S.on('own') ? smooth(S.lin('own', 10)) * (1 - smooth(S.lin('say', 16))) : 0;
  const arm = lerp(14, 92 + 64 * Math.sin((S.f - S.at('own')) * 0.55), wav);
  const PEG1 = 990, PEG2 = 1110, PY = 260;
  const capGo = smooth(S.lin('say', 26, 6));
  const capX = lerp(PEG1, HX + 4, capGo), capY = lerp(PY + 70, HEAD - 26, capGo) - Math.sin(capGo * Math.PI) * 90;
  const tk = S.on('say') ? S.sp('say', 0, {damping: 13}) : 0;
  return (<>
    <Svg><Bench light={0.9} /></Svg>
    {/* associated type: the counter's slot, filled */}
    <RustCard x={80} y={214} s={30} code={ITEM} at="so" hl={[{line: 0, at: 'so', color: C.teal, from: 12, to: 15}]} />
    <Glow x={80} y={214} w={352} h={104} o={lit('assoc', 'dflt')} />
    <Lab x={80} y={336} s={22} c={C.teal} o={lit('assoc')} style={ONWOOD}>an associated type</Lab>
    {/* default type parameter: the rule with its total */}
    <Svg>
      <g transform="translate(80,420)">
        <rect x={6} y={8} width={440} height={70} rx={4} fill="#000" opacity={0.35} />
        <rect x={0} y={0} width={440} height={70} rx={4} fill={STEEL} />
        {Array.from({length: 45}, (_, i) => <line key={i} x1={10 + i * 9.5} x2={10 + i * 9.5} y1={0} y2={i % 5 ? 10 : 20} stroke="#2a2f3a" strokeWidth={1.4} />)}
        <rect x={10} y={30} width={70} height={30} rx={4} fill={rgba(MM, 0.45)} stroke={MM} strokeWidth={2.5} />
        <rect x={84} y={30} width={280} height={30} rx={4} fill={rgba(MET, 0.45)} stroke={MET} strokeWidth={2.5} />
        <Tx x={404} y={54} s={20} m c="#1d222b">2500</Tx>
      </g>
    </Svg>
    <Glow x={80} y={420} w={440} h={70} o={lit('dflt', 'own')} />
    <Lab x={80} y={508} s={22} c={MET} o={lit('dflt')} style={ONWOOD}>a default type parameter</Lab>
    {/* the figure and the hats */}
    <Svg>
      <rect x={608} y={218} width={300} height={500} fill="#000" opacity={0.35} />
      <rect x={600} y={210} width={300} height={500} fill={PAPER} />
      <Sketch x={HX} y={HY} seed={seed * 100} aL={arm} aR={arm} />
      <rect x={950} y={200} width={220} height={190} rx={8} fill={WOOD} />
      <rect x={950} y={200} width={220} height={6} rx={3} fill={WOOD2} />
      <Peg x={PEG1} y={PY} /><Peg x={PEG2} y={PY} />
      <WizHat x={PEG2} y={PY + 112} s={0.45} rot={6} />
      <Cap x={capX} y={capY} s={0.62} rot={(1 - capGo) * -6} />
    </Svg>
    <Glow x={600} y={210} w={300} h={500} o={lit('own', 'trait')} r={6} />
    <Glow x={950} y={200} w={220} h={190} o={lit('trait', 'fq')} r={10} />
    <Lab x={600} y={726} s={22} c={C.gold} o={lit('own')} style={ONWOOD}>the type's own comes first</Lab>
    <Lab x={950} y={404} s={22} c={C.violet} o={lit('trait')} style={ONWOOD}>a trait's name picks a trait</Lab>
    {/* type as trait: the dog's sheet */}
    <Svg><BreedSheet x={950} y={460} kind="Dog" young="puppy" w={260} under={S.lin('fq', 14, 6)} lit={lit('fq', 'super')} /></Svg>
    <Lab x={950} y={726} w={270} s={22} c={DOG} o={lit('fq')} style={ONWOOD}>the type as the trait: exactly one</Lab>
    {/* supertrait: the framed point on its easel */}
    <Svg>
      <Mount x={1270} y={214} w={340} h={210} win={[30, 26, 280, 158]} back="#f6efdf" />
      <Frame x={1256} y={200} w={368} h={238} t={16} c={GILT} />
    </Svg>
    <div style={{position: 'absolute', left: 1300, top: 240, width: 280, height: 158, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 24, fontWeight: 700, lineHeight: '28px', color: INK, whiteSpace: 'pre'}}>{OUTLINE_OUT1}</div>
    <Easel x={1250} y={442} w={380} h={100} />
    <Glow x={1250} y={200} w={380} h={342} o={lit('super', 'wrap')} />
    <Lab x={1650} y={300} w={210} s={22} c={C.teal} o={lit('super')} style={ONWOOD}>a supertrait to build on</Lab>
    {/* the wrapper: the vector in its mount */}
    <Svg><Mount x={1250} y={590} w={540} h={240} win={[80, 60, 380, 120]} back="#232831" /></Svg>
    <VecTray x={1330} y={650} />
    <Glow x={1250} y={590} w={540} h={240} o={lit('wrap', 'say')} r={6} />
    <Lab x={1250} y={846} s={22} c={C.gold} o={lit('wrap')} style={ONWOOD}>a thin wrapper past the orphan rule</Lab>
    {/* say which one: the order ticket, both boxes full */}
    <Svg>{tk > 0 ? <g transform={`translate(0,${(1 - tk) * 160})`} opacity={cl01(tk * 2)}><Ticket x={110} y={760} s={1} no="31" type="Dog" trait="Animal" tC={DOG} lit={S.ease('say', 10, 20)} /></g> : null}</Svg>
    <div style={{position: 'absolute', left: 580, top: 812, fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.gold, opacity: S.ease('say', 14, 24), letterSpacing: 1}}>say which one</div>
  </>);
};
