// Cold open (three built-in features, one shape), the title on the flight logger, and the recap of Option, lookups, match, pairs, fun.
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, leanGeom} from '../lean';
import {Illus, Lab} from '../motifs';
import {Ctor} from '../coupling';
import {Sketch, VChip, Probe, Hills, Sailplane, Logger, cl01, lerp, smooth, eo, NEVER} from '../world';
import {SKETCH_CS, SKETCH_TRY, SKETCH_LOG, RECAP_EVALS, RECAP_DESCRIBE, RECAP_DESC_EVALS, RECAP_PAIR, RECAP_FUN, RECAP_OUT} from '../code';

// ------------------------------------------------------------------ S0001 Three things other languages build in
const CARDS = [
  {k: 'cs', head: 'C#, Kotlin', line: SKETCH_CS, tag: 'built into the language'},
  {k: 'ex', head: 'exceptions', line: SKETCH_TRY, tag: 'built into the language'},
  {k: 'log', head: 'a logging framework', line: SKETCH_LOG, tag: 'side effects'},
];
const CW = 540, CH = 260, CY = 330, CX = [100, 690, 1280];
export const S0001: React.FC = () => {
  const S = useS();
  const trace = S.on('shape') ? S.ease('shape', 22) : 0;
  const stack = S.on('shape', 20) ? smooth(S.lin('shape', 34, 20)) : 0;
  const dimSk = 1 - 0.65 * stack;
  return (<>
    {CARDS.map((c, i) => {
      if (!S.on(c.k)) return null;
      const p = S.sp(c.k);
      // the tag: pinned to the card's top right corner, then peels off and drops out of frame on "pure"
      const tIn = S.on('built', i * 7) ? S.sp('built', i * 7) : 0;
      const peel = S.on('pure', i * 5) ? S.lin('pure', 34, i * 5) : 0;
      const tx = CX[i] + CW - 30, ty = CY - 22;
      const rot = peel > 0 ? 40 * smooth(cl01(peel * 2.5)) + 60 * peel : 0;
      const fall = peel > 0.25 ? Math.pow((peel - 0.25) / 0.75, 2) * 900 : 0;
      return (
        <React.Fragment key={c.k}>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 50}px)`}}>
            <Sketch x={CX[i]} y={CY} w={CW} head={c.head} lines={[c.line]} s={32} tag="sketch" dim={dimSk} style={{height: CH}} />
          </div>
          {tIn > 0 && fall < 900 ? (
            <div style={{position: 'absolute', left: tx, top: ty, transformOrigin: '100% 0', transform: `translate(-100%, ${fall}px) rotate(${-rot}deg) scale(${0.7 + 0.3 * tIn})`, opacity: Math.min(1, tIn * 1.5),
              fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.bg, background: C.slate, borderRadius: 8, padding: '4px 12px', whiteSpace: 'nowrap', boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}}>{c.tag}</div>
          ) : null}
        </React.Fragment>
      );
    })}
    {/* Lean: none of these built in */}
    {S.on('pure', 18) ? <Lab x={0} w={1920} center y={700} s={48} c={C.text} wt={700} o={S.ease('pure', 14, 18)} style={{transform: `translateY(${(1 - S.ease('pure', 14, 18)) * 16}px)`}}>
      <span style={{color: C.violet}}>Lean</span>: none of these built in
    </Lab> : null}
    {/* one shape: each outline traced in blue, then the three slide together onto the middle one */}
    {trace > 0 ? <Svg>
      {CX.map((x, i) => {
        const X = lerp(x, CX[1], stack);
        const per = 2 * (CW + CH);
        return <rect key={i} x={X - 4} y={CY - 4} width={CW + 8} height={CH + 8} rx={22} fill="none" stroke={C.blue} strokeWidth={4 + 2 * stack}
          strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - trace)} opacity={0.95} />;
      })}
      {stack >= 1 ? <rect x={CX[1] - 14} y={CY - 14} width={CW + 28} height={CH + 28} rx={30} fill="none" stroke={rgba(C.blue, 0.3)} strokeWidth={10} opacity={S.ease('shape', 12, 54)} /> : null}
    </Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title: the flight logger beeps it on
export const S0002: React.FC = () => {
  const S = useS();
  const sw = S.on('sw', 6) ? S.ease('sw', 6, 6) : 0;
  const lit = S.on('sw', 10) ? S.ease('sw', 8, 10) : 0;
  const words = ['Say', 'It', 'Once'];
  const n = S.on('title') ? Math.min(3, Math.floor((S.f - S.at('title')) / 8) + 1) : 0;
  const beep = S.on('title') ? (S.f - S.at('title')) % 8 : 99;
  const sub = S.on('sub') ? S.ease('sub', 24) : 0;
  return (<>
    {/* the airfield, far off: hills, the grass strip, a sailplane waiting at its end */}
    <Svg>
      <Hills y0={300} layers={3} />
      <path d="M560,392 L1360,392 L1500,430 L420,430 Z" fill={rgba('#5fa86a', 0.1)} stroke="#5f7a62" strokeWidth={2} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={470 + i * 120} y1={420} x2={500 + i * 116} y2={400} stroke="#4c6150" strokeWidth={1.5} />)}
      <Sailplane x={1180} y={396} k={0.8} />
      <path d="M1460,394 L1460,350 L1484,356 L1460,362" fill={C.red} stroke="#8a4b4b" strokeWidth={1.5} />
      {/* the cockpit rim and instrument panel, close up */}
      <path d="M160,1000 L160,600 Q160,470 330,470 L1590,470 Q1760,470 1760,600 L1760,1000 Z" fill="#1a1e25" stroke="#3a404d" strokeWidth={3} />
      <path d="M190,1000 L190,610 Q190,500 340,500 L1580,500 Q1730,500 1730,610 L1730,1000" fill="none" stroke="#2a2f38" strokeWidth={8} />
      {[[290, 640], [290, 830], [1630, 640], [1630, 830]].map(([x, y], i) => (
        <g key={i}><circle cx={x} cy={y} r={62} fill="#0e1116" stroke="#4a515d" strokeWidth={4} />
          {Array.from({length: 12}, (_, j) => { const a = j / 12 * Math.PI * 2; return <line key={j} x1={x + Math.sin(a) * 50} y1={y - Math.cos(a) * 50} x2={x + Math.sin(a) * 42} y2={y - Math.cos(a) * 42} stroke="#7c8592" strokeWidth={2} />; })}
          <line x1={x} y1={y} x2={x + Math.sin(0.7 + i) * 40} y2={y - Math.cos(0.7 + i) * 40} stroke="#e6e9ef" strokeWidth={3} strokeLinecap="round" /></g>
      ))}
    </Svg>
    <Logger x={470} y={560} w={980} h={300} lit={lit} switchOn={sw} fs={100}
      text={<span>{words.map((w, i) => <span key={w} style={{opacity: i < n ? 1 : 0}}>{(i ? ' ' : '') + w}</span>)}</span>} />
    {/* a beep: a small ring from the switch's lamp on each word */}
    {beep < 8 && n > 0 ? <Svg><circle cx={470 + 980 * 0.86} cy={560 + 150 + 60} r={10 + beep * 4} fill="none" stroke={C.green} strokeWidth={3} opacity={1 - beep / 8} /></Svg> : null}
    <Lab x={0} w={1920} center y={900} s={40} wt={600} c={C.text} o={sub} style={{transform: `translateY(${(1 - sub) * 14}px)`}}>one shape for missing values, errors, logs and counters</Lab>
    <Illus x={1600} y={210} />
  </>);
};

// ------------------------------------------------------------------ S0101 Options, lookups, pairs
const RC = {x: 980, y: 236, s: 26};
const RL = [...RECAP_EVALS.split('\n'), '', ...RECAP_DESCRIBE.split('\n'), ...RECAP_DESC_EVALS.split('\n'), RECAP_PAIR, RECAP_FUN];
const ROUT = RECAP_OUT.split('\n');
const ROW = {y: 320, xs: [420, 570, 720], cw: 140};
const PRB = {x0: 230, y: 450};
export const S0101: React.FC = () => {
  const S = useS();
  const g = leanGeom(RC.x, RC.y, RC.s);
  const W = 820;
  // the probe: out to index 2 under the full list, back with the 30; then out past the end of [10, 20], back empty
  const go1 = S.on('probe') ? S.ease('probe', 16) : 0, back1 = S.on('probe', 22) ? S.ease('probe', 18, 22) : 0;
  const go2 = S.on('short', 8) ? S.ease('short', 16, 8) : 0, back2 = S.on('short', 30) ? S.ease('short', 18, 30) : 0;
  const tipHome = PRB.x0 + 60, tipAt = ROW.xs[2];
  const tip = S.on('short', 8) ? lerp(lerp(tipHome, tipAt, go2), tipHome, back2) : lerp(lerp(tipHome, tipAt, go1), tipHome, back1);
  // the 30 drops into the cradle, rides back, and becomes a some frame at the grip
  const drop30 = S.on('probe', 16) ? S.ease('probe', 6, 16) : 0;
  const c30x = back1 > 0 ? tip : ROW.xs[2], c30y = lerp(ROW.y, PRB.y - 46, drop30);
  const wrap1 = S.on('probe', 40) ? S.ease('probe', 12, 40) : 0;
  const wrap2 = S.on('short', 48) ? S.ease('short', 12, 48) : 0;
  const third = S.on('short') ? 1 - S.ease('short', 10) : 1;
  // on "one arm for each case" the two frames slide to describe's arms
  const arms = S.on('arms') ? smooth(S.lin('arms', 26)) : 0;
  const armLit = S.on('arms', 22) ? S.ease('arms', 10, 22) : 0;
  const someHome = [PRB.x0 + 40, 540], noneHome = [PRB.x0 + 40, 640];
  const someArm = [g.col(26) + 70, g.mid(7)], noneArm = [g.col(22) + 70, g.mid(6)];
  // they fade out at home and fade in at the arms (a straight slide would cross the code)
  const late = arms >= 0.5;
  const hop = late ? Math.min(1, Math.max(0, (arms - 0.55) / 0.4)) : Math.min(1, Math.max(0, 1 - arms / 0.4));
  const drift = late ? -40 * (1 - hop) : 40 * (1 - hop);
  const sp = late ? [someArm[0] + drift, someArm[1]] : [someHome[0] + drift, someHome[1]];
  const np = late ? [noneArm[0] + drift, noneArm[1]] : [noneHome[0] + drift, noneHome[1]];
  const hopO = arms > 0 ? hop : 1;
  const fs = 30;
  const intro = (k: string) => (S.on(k) ? S.sp(k) : 0);
  return (<>
    <H at="opt">Options, lookups, pairs</H>
    {/* the Option: some of a value, or none (and other languages' null) */}
    <div style={{position: 'absolute', left: 120, top: 790, display: 'flex', alignItems: 'center', gap: 26}}>
      <div style={{opacity: S.ease('opt', 12, 10), fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.teal}}>Option α</div>
      <div style={{opacity: Math.min(1, intro('some') * 1.5), transform: `translateY(${(1 - intro('some')) * 20}px)`}}><Ctor k="some" v="value" s={28} /></div>
      <div style={{opacity: Math.min(1, intro('none') * 1.5), transform: `translateY(${(1 - intro('none')) * 20}px)`}}><Ctor k="none" s={28} /></div>
      <div style={{opacity: Math.min(1, intro('null') * 1.5), fontFamily: MONO, fontSize: 28, color: C.slate, border: `2px dashed ${rgba(C.slate, 0.6)}`, borderRadius: 10, padding: '4px 12px'}}>null</div>
    </div>
    {S.on('null') ? <Illus x={120} y={880} t="sketch: null in other languages" o={S.ease('null', 12)} /> : null}
    {/* the list: gold chips with their indices */}
    {S.on('probe', -10) ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('probe', 10, -10)}}>
      {[10, 20, 30].map((v, i) => {
        if (i === 2 && drop30 > 0 && !S.on('short')) return null;
        const o = i === 2 ? (S.on('short') ? 0 : 1) : 1;
        return <React.Fragment key={i}><VChip x={ROW.xs[i]} y={ROW.y} t={v} s={44} o={o * (i === 2 ? third : 1)} /></React.Fragment>;
      })}
      {S.on('short') ? <div style={{position: 'absolute', left: ROW.xs[2] - 54, top: ROW.y - 36, width: 108, height: 72, border: `2.5px dashed ${rgba(C.slate, 0.5)}`, borderRadius: 12, opacity: S.ease('short', 10, 6)}} /> : null}
      {[0, 1, 2].map(i => <Lab key={i} x={ROW.xs[i] - 20} w={40} center y={ROW.y + 46} s={24} c={C.slate} wt={600} o={i === 2 && S.on('short') ? 0.5 : 1}>{i}</Lab>)}
      <Lab x={ROW.xs[0] - 60} y={ROW.y - 96} s={26} c={C.dim} mono wt={600}>{S.on('short') ? '[10, 20][2]?' : '[10, 20, 30][2]?'}</Lab>
    </div> : null}
    {S.on('probe', -10) ? <Probe x0={PRB.x0} y={PRB.y} tipX={tip} o={S.ease('probe', 10, -10) * (1 - S.ease('arms', 10))} lit={wrap1 > 0 && wrap1 < 1 ? 1 : 0} /> : null}
    {drop30 > 0 && wrap1 < 1 ? <VChip x={c30x} y={c30y} t="30" s={44} /> : null}
    {/* the code card and what Lean says */}
    <LeanCard x={RC.x} y={RC.y} w={W} s={RC.s} at="opt" d={6}
      lines={RL.map((t, i) => (i === 9 ? {t, at: 'pair'} : i === 10 ? {t, at: 'fun'} : t))}
      hl={[{at: 'probe', a: 1, b: 1, c: C.blue, until: 'short'}, {at: 'short', a: 2, b: 2, c: C.blue, until: 'arms'}, {at: S.at('arms', 22), a: 6, b: 7, c: C.violet, until: 'pair'}]} />
    <Info x={RC.x} y={RC.y + 11 * RC.s * 1.45 + RC.s + 30} w={W} s={26}
      lines={[{t: ROUT[0], at: S.at('probe', 44)}, {t: ROUT[1], at: S.at('short', 52)}, {t: ROUT[4], at: S.at('arms', 30)}, {t: ROUT[5], at: S.at('arms', 36)}, {t: ROUT[3], at: S.at('pair', 6)}, {t: ROUT[2], at: S.at('fun', 6)}]}
      at="probe" d={40} />
    {/* the two frames that come back */}
    {wrap1 > 0 ? <div style={{position: 'absolute', left: sp[0], top: sp[1], transform: `translate(0, -50%) scale(${(0.8 + 0.2 * wrap1) * (1 - 0.22 * arms)})`, transformOrigin: '0 50%', opacity: wrap1 * hopO}}><Ctor k="some" v="30" s={fs} lit={armLit} /></div> : null}
    {wrap2 > 0 ? <div style={{position: 'absolute', left: np[0], top: np[1], transform: `translate(0, -50%) scale(${(0.8 + 0.2 * wrap2) * (1 - 0.22 * arms)})`, transformOrigin: '0 50%', opacity: wrap2 * hopO}}><Ctor k="none" s={fs} lit={armLit} /></div> : null}
    <Illus x={RC.x + W - 170} y={RC.y - 44} t="for example" o={S.ease('opt', 12, 6)} />
  </>);
};
void interpolate; void CL; void eo; void NEVER;
