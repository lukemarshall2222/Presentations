// Close: descriptions first; same plan, any weather.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {Lab} from '../motifs';
import {paintLean} from '../lean';
import {lerp, cl01, smooth, mono, PAPER, INK, LaunchSite, Clipboard} from '../world';
import {DAVID_NL, HELLONAME} from '../code';
import {TITLE, SUB, SubLines} from './a';

const CODE = HELLONAME.split('\n');

// ------------------------------------------------------------------ S0601 Descriptions first
const EXEC = [2, 3, 5, 6, 9];                 // the five executed statements (1-based lines)
const ARROWS = [2, 3, 6];
const NX = 100, NY = 236, NH = 58, NG = 14, NW = 760;
export const S0601: React.FC = () => {
  const S = useS();
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  // the café's slips give way to the program's notes, one by one
  const swap = (i: number) => e('executes', 20 + i * 16, 16);
  const stack = e('whole', 0, 30);
  const card = e('whole', 18, 16);
  const lit = e('arrow', 0, 16);
  const slip = (t: string, col: string, x: number, y: number, o: number, rot: number) => (
    <div style={{position: 'absolute', left: x, top: y, width: 420, height: 150, opacity: o, transform: `rotate(${rot}deg)`, background: PAPER, borderRadius: 6, boxShadow: '8px 12px 0 rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 34, fontWeight: 700, color: col}}>{t}</div>
  );
  const slipsO = 1 - e('executes', 10, 20);
  const noteY = (i: number) => lerp(NY + i * (NH + NG), NY + 70 + i * 6, smooth(stack));
  return (<>
    <H at="so">Descriptions first</H>
    {slipsO > 0.01 ? <>
      {slip('stdin.getLine', INK, 140, 330, slipsO * e('so', 0, 12), -2)}
      {slip(DAVID_NL, '#a26a00', 520, 350, slipsO * e('so', 6, 12), 2)}
      <Lab x={140} y={540} w={800} s={28} c={C.teal} o={e('desc') * slipsO}>descriptions: IO actions</Lab>
    </> : null}
    {EXEC.map((ln, i) => {
      const o = swap(i) * (1 - card * 0.85);
      if (o <= 0.01) return null;
      const isA = ARROWS.includes(ln);
      const c = isA ? C.blue : C.line;
      return (
        <div key={ln} style={{position: 'absolute', left: NX, top: noteY(i), width: NW, height: NH, opacity: o, transform: `translateX(${(1 - swap(i)) * -30}px) rotate(${(1 - stack) * (i % 2 ? 0.6 : -0.6)}deg)`, boxSizing: 'border-box', borderRadius: 6,
          background: '#f2ecdd', border: `3px solid ${isA ? rgba(C.blue, lit) : 'transparent'}`, boxShadow: isA && lit > 0 ? `0 0 ${18 * lit}px ${rgba(C.blue, 0.45 * lit)}, 6px 8px 0 rgba(0,0,0,0.3)` : '6px 8px 0 rgba(0,0,0,0.3)',
          display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: mono, fontSize: 22, color: INK, whiteSpace: 'pre'}}>{CODE[ln - 1].trim()}</div>
      );
    })}
    {/* the one statement only evaluated: beside them, unlit */}
    {S.on('colon') ? <div style={{position: 'absolute', left: NX, top: NY + 5 * (NH + NG) + 16, width: NW, height: NH, opacity: e('colon') * (1 - card), boxSizing: 'border-box', borderRadius: 6, border: `2px dashed ${C.slate}`,
      display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: mono, fontSize: 22, color: C.dim, whiteSpace: 'pre'}}>{CODE[6].trim()}</div> : null}
    {S.on('colon') ? <Lab x={NX + NW + 20} y={NY + 5 * (NH + NG) + 30} w={260} s={24} c={C.dim} o={e('colon', 6) * (1 - card)}>only names a value</Lab> : null}
    {/* the counter, called back from the ratchet */}
    {S.on('executes', 100) ? <div style={{position: 'absolute', left: NX + NW + 40, top: NY, width: 150, textAlign: 'center', opacity: e('executes', 100) * (1 - card)}}>
      <div style={{margin: '0 auto', width: 110, height: 72, borderRadius: 12, background: '#101216', border: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 48, fontWeight: 800, color: C.gold, lineHeight: '72px'}}>5</div>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, marginTop: 8}}>executed</div>
    </div> : null}
    {/* main: one card */}
    {card > 0 ? <div style={{position: 'absolute', left: NX, top: NY + 40, width: NW, height: 300, opacity: card, transform: `scale(${0.94 + 0.06 * card})`, boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2.5px solid ${C.teal}`, boxShadow: `0 0 30px ${rgba(C.teal, 0.2)}`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: mono, fontSize: 48, whiteSpace: 'pre'}}>{paintLean('main : IO Unit', 'm')}</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 18}}>the description of a whole program</div>
    </div> : null}
    {/* the summary */}
    <div style={{position: 'absolute', left: 1110, top: 300, width: 760, fontFamily: FONT, fontSize: 32, fontWeight: 700, lineHeight: 1.5, color: C.text}}>
      <div style={{opacity: e('desc')}}>evaluate: <span style={{color: C.teal}}>describe</span> <span style={{color: C.dim, opacity: e('executes')}}>·</span> <span style={{opacity: e('executes')}}>execute: <span style={{color: C.gold}}>do</span></span></div>
      <div style={{opacity: e('arrow', 10), marginTop: 28}}><span style={{fontFamily: mono, color: C.blue}}>←</span> runs an action and names its result</div>
      <div style={{opacity: e('colon', 10), marginTop: 10}}><span style={{fontFamily: mono, color: C.violet}}>:=</span> names a value</div>
      <div style={{opacity: e('main', 10), marginTop: 28, fontSize: 28, color: C.dim}}><span style={{fontFamily: mono, color: C.text}}>main</span>: no arrow in its type, so not a function</div>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0602 Same plan, any weather
export const S0602: React.FC = () => {
  const S = useS();
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  // one slow plain colour change: grey to clear, over most of the scene
  const clear = lerp(0.12, 1, smooth(cl01(S.f / (S.at('world') + 40))));
  const lift = e('same', 6, 40);
  const back = e('world', 0, 54);
  // close up: as in the title; pulled back: the plan hangs on the fence by the pad
  const W = 1040, Hh = 680;
  const cx = lerp(1330, 1440 + 0.16 * 1120 / 2, back), cy = lerp(300, 860, back), sc = lerp(1, 0.16 * 1120 / W, back);
  const site = `translate(${lerp(-420, 0, back)},${lerp(40, 0, back)}) scale(${lerp(1.06, 1, back)})`;
  const cap = (1 - back);
  return (<>
    <Svg>
      <g transform={site}><LaunchSite clear={clear} clip={false} /></g>
      <g transform={`translate(${cx},${cy - 40 * sc}) scale(${sc}) translate(${-W / 2},40)`}>
        <line x1={W / 2} y1={-40} x2={W / 2} y2={10} stroke="#9aa1ab" strokeWidth={6} opacity={1 - back} />
        <Clipboard W={W} H={Hh} title={TITLE} nT={TITLE.length} lift={lift} extra={<SubLines W={W} l1={SUB[0]} l2={SUB[1]} />} />
      </g>
      {back < 1 ? <circle cx={cx} cy={cy - 46 * sc} r={10 * sc} fill="#c4cad2" stroke="#555b64" strokeWidth={3 * sc} opacity={1 - back} /> : null}
    </Svg>
    <Lab x={80} y={220} s={30} c={C.text} o={e('that', 10) * cap} style={{background: rgba(C.bg, 0.8), padding: '6px 14px', borderRadius: 10}}><span style={{fontFamily: mono, color: C.gold}}>1 + 2</span> is always <span style={{fontFamily: mono, color: C.gold}}>3</span></Lab>
    <Lab x={80} y={284} s={30} c={C.text} o={e('greet') * cap} style={{background: rgba(C.bg, 0.8), padding: '6px 14px', borderRadius: 10}}>yet a different greeting each time</Lab>
    <Lab x={80} y={348} s={30} c={C.text} o={e('evalmain') * cap} style={{background: rgba(C.bg, 0.8), padding: '6px 14px', borderRadius: 10}}>evaluating <span style={{fontFamily: mono}}>main</span>: the same plan</Lab>
    {S.on('same', 30) ? <Lab x={1330 - 260} y={980} w={520} center s={26} c={C.text} o={e('same', 30) * cap} style={{background: rgba(C.bg, 0.8), padding: '6px 14px', borderRadius: 10}}>the sheet underneath: identical</Lab> : null}
    {S.on('world', 40) ? <div style={{position: 'absolute', left: 0, width: 1920, top: 930, textAlign: 'center', opacity: e('world', 40, 20)}}>
      <span style={{fontFamily: FONT, fontSize: 56, fontWeight: 800, color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,0.6)', padding: '6px 28px', borderRadius: 14, background: rgba(C.bg, 0.55)}}>Describe, then do.</span>
    </div> : null}
  </>);
};
