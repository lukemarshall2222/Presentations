// Close: four lines with four pictures from earlier (outlines that coincide, the pair parting, the goal panel emptying,
// the carriage at its stop, whose stop is the ok parameter); the control card read at the finish, and the goal.
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {paintLean, fixW} from '../lean';
import {Illus, Lab} from '../motifs';
import {lerp, Carriage2D, ControlCard, cardSize, Pen, WOOD, WOOD2} from '../world';
import {THIRD_OK, INDEX_GOAL} from '../code';

// ------------------------------------------------------------------ S0701 What a proof is for
const Line: React.FC<{y: number; o: number; children: React.ReactNode}> = ({y, o, children}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 100, top: y, height: 120, display: 'flex', alignItems: 'center', opacity: o, transform: `translateX(${(1 - o) * -24}px)`, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text, whiteSpace: 'pre'}}>{children}</div>
);
const BLOB = 'M0,40 C0,10 30,0 70,0 L150,0 C190,0 210,20 210,50 C210,90 180,110 140,110 L60,110 C20,110 0,80 0,40 Z';
export const S0701: React.FC = () => {
  const S = useS();
  const Y = [250, 430, 610, 790];
  const PX = 1100;
  // 1: two outlines slide together and coincide
  const co = S.ease('prop', 26, 10);
  // 2: the welded pair, then one side
  const pair = S.ease('conn', 14);
  const part = S.ease('conn', 18, 40);
  // 3: goals emptying
  const t0 = S.at('tac');
  const g1 = S.ease(t0, 12, 16), g2 = S.ease(t0, 12, 30);
  // 4: the carriage at its stop; the stop is ok
  const car = S.ease('lookup', 30, 6);
  const okP = S.ease('caller', 16);
  const sig = THIRD_OK.slice(0, THIRD_OK.indexOf(' : α'));
  const okCol = sig.indexOf('(ok');
  return (<>
    <H at="prop" color={C.green}>What a proof is for</H>
    <Illus x={1660} y={160} o={S.ease('prop', 12)} />
    <Line y={Y[0]} o={S.ease('prop', 14)}>proposition = <span style={{color: C.teal}}>type</span></Line>
    <Line y={Y[1]} o={S.ease('ev', 14)}>evidence = <span style={{color: C.gold}}>a value of it</span></Line>
    <Line y={Y[2]} o={S.ease('tac', 14)}>tactics build evidence</Line>
    <Line y={Y[3]} o={S.ease('lookup', 14)}><span style={{fontFamily: MONO, fontWeight: 500}}>{paintLean('xs[i]', 'x')}</span> needs <span style={{fontFamily: MONO, fontWeight: 500}}>i</span> in bounds, proved</Line>
    <Svg>
      {/* 1 */}
      {S.on('prop') ? <g opacity={S.ease('prop', 14)}>
        <path d={BLOB} transform={`translate(${PX + 60 - 70 * (1 - co)},${Y[0] + 5})`} fill="none" stroke={co > 0.98 ? C.green : C.gold} strokeWidth={4} />
        <path d={BLOB} transform={`translate(${PX + 60 + 70 * (1 - co)},${Y[0] + 5})`} fill="none" stroke={co > 0.98 ? C.green : C.teal} strokeWidth={4} strokeDasharray={co > 0.98 ? undefined : '10 7'} />
        {co > 0.98 ? <text x={PX + 300} y={Y[0] + 66} fill={C.green} fontFamily={FONT} fontSize={24} fontWeight={700}>the same</text> : null}
      </g> : null}
      {/* 2 */}
      {pair > 0 ? <g opacity={pair}>
        {[0, 1].map(i => <g key={i} transform={`translate(${PX + 20 + i * 112 + (i === 0 ? -60 : 60) * part},${Y[1] + 18 + (i === 0 ? 40 : 0) * part})`}>
          <rect x={0} y={0} width={110} height={84} rx={10} fill={C.gold} />
          <rect x={0} y={0} width={110} height={16} rx={8} fill="#ffe2a8" opacity={0.8} />
          <text x={55} y={58} textAnchor="middle" fill="#3a2a10" fontFamily={MONO} fontWeight={700} fontSize={40}>{i === 0 ? 'a' : 'b'}</text>
        </g>)}
        <rect x={PX + 20 + 112 - 12} y={Y[1] + 52} width={20} height={14} rx={3} fill="#ffd27a" stroke="#8a5d1e" strokeWidth={2} opacity={1 - part} />
        <text x={PX + 330} y={Y[1] + 70} fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600}>{part > 0.5 ? 'or: one side' : 'and: a pair'}</text>
      </g> : null}
    </Svg>
    {/* 3 */}
    {S.on('tac') ? <div style={{position: 'absolute', left: PX, top: Y[2], width: 420, height: 120, opacity: S.ease('tac', 14), borderRadius: 12, border: `2px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.07), padding: '10px 18px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.teal}}>goal</div>
      <div style={{fontFamily: MONO, fontSize: 26, color: C.text, opacity: 1 - g1, lineHeight: 1.4}}>{paintLean('⊢ goal 1', 'a')}</div>
      <div style={{fontFamily: MONO, fontSize: 26, color: C.text, opacity: 1 - g2, lineHeight: 1.4}}>{paintLean('⊢ goal 2', 'b')}</div>
      {g2 > 0 ? <div style={{position: 'absolute', left: 18, top: 44, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.green, opacity: g2}}>no goals left</div> : null}
    </div> : null}
    {/* 4 */}
    {S.on('lookup') ? <div style={{position: 'absolute', inset: 0, opacity: S.ease('lookup', 14)}}>
      <Svg><Carriage2D x={PX} y={Y[3] + 6} w={460} atStop={car} />
        {okP > 0 ? <path d={`M${PX + okCol * 14.4 + 50},${Y[3] + 132} C${PX + okCol * 14.4 + 50},${Y[3] + 124} ${PX + 368},${Y[3] + 140} ${PX + 368},${Y[3] + 124}`} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="6 6" opacity={okP} /> : null}
      </Svg>
      {okP > 0 ? <div style={{position: 'absolute', left: PX, top: Y[3] + 134, fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', opacity: okP, transform: `translateY(${(1 - okP) * 10}px)`}}>
        <span>{paintLean(sig.slice(0, okCol), 's1')}</span><span style={{background: rgba(C.teal, 0.2), borderRadius: 6, padding: '0 2px'}}>{paintLean(sig.slice(okCol), 's2')}</span>
      </div> : null}
      {okP > 0 ? <Lab x={PX + 480} y={Y[3] + 60} s={22} c={C.teal} wt={700} o={okP}>the stop is ok</Lab> : null}
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0702 Show your card
export const S0702: React.FC = () => {
  const S = useS();
  const box = 170;
  const sz = cardSize(3, box);
  const slide = S.ease('next', 30);
  const CX = lerp(-sz.w - 60, (1920 - sz.w) / 2, slide), CY = 640;
  const rot = lerp(-8, -1.5, slide);
  const tk = (i: number) => S.ease('know', 10, 4 + i * 16);
  const ticks = [tk(0), tk(1), tk(2)];
  // the pen: from rest, to each course line in turn, then away
  const lx = 34 + 3 * (box + 26) + 10, ly = 46 + 34;
  const tickX = (i: number) => CX + lx + 160 + 30, tickY = (i: number) => CY + ly + 58 + i * 44 + 8;
  const k = S.on('know') ? Math.min(2, Math.floor((S.f - S.at('know', 4)) / 16)) : -1;
  const kp = k < 0 ? 0 : interpolate(S.f - S.at('know', 4) - k * 16, [0, 10], [0, 1], CL);
  const away = S.ease('know', 16, 4 + 3 * 16);
  const penX = k < 0 ? 1640 : tickX(k) - 40 + kp * 30 + away * 300;
  const penY = k < 0 ? 980 : tickY(k) - away * 200;
  const penIn = S.ease('next', 16, 20);
  const goal = S.sp('there', 0, {damping: 14});
  const words = S.ease('there', 18, 16);
  return (<>
    {/* the finish table */}
    <Svg>
      <path d="M60,700 L1860,700 L1860,1000 L60,1000 Z" fill={WOOD} />
      <path d="M60,700 L1860,700 L1860,718 L60,718 Z" fill="#a8855e" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M60,${745 + i * 36} C600,${735 + i * 36} 1300,${757 + i * 36} 1860,${745 + i * 36}`} fill="none" stroke={WOOD2} strokeWidth={2} opacity={0.35} />)}
      <ControlCard x={CX} y={CY} box={box} punched={[1, 1, 1]} ticks={ticks} rot={rot} />
      {penIn > 0 ? <g opacity={penIn}><Pen x={penX} y={penY} rot={-30} /></g> : null}
    </Svg>
    <Illus x={1660} y={230} o={S.ease('next', 12)} />
    {S.on('not') ? <Lab x={100} y={420} s={30} c={C.slate} wt={700} o={S.ease('not', 12) * (1 - S.ease('there', 10))} style={{textDecoration: 'line-through'}}>a test</Lab> : null}
    {/* the goal sets over the card */}
    {goal > 0 ? <div style={{position: 'absolute', left: 960 - 450, top: 240, width: 900, height: 120, opacity: Math.min(1, goal * 1.4), transform: `translateY(${(1 - goal) * -24}px) scale(${0.96 + 0.04 * goal})`,
      borderRadius: 18, border: `3px solid ${C.teal}`, background: 'rgba(17,25,30,0.94)', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, color: C.text, whiteSpace: 'pre'}}>
      <span>{paintLean(INDEX_GOAL, 'g')}</span>
    </div> : null}
    {words > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: FONT, fontSize: 80, fontWeight: 800, color: '#fff', opacity: words, transform: `translateY(${(1 - words) * 16}px)`, textShadow: '0 6px 24px rgba(0,0,0,0.6)'}}>Evidence, please.</div> : null}
    {void fixW}
  </>);
};
