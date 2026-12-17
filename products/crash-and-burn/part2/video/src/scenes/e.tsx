// "A type that checks itself" and the close.
import React from 'react';
import {C, FONT, MONO, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Val, Tick, Fx} from '../motifs';
import {R, monoStack} from '../palette';
import {Slip, GinWheel, Bucket} from '../site';
import {NavLights} from '../ship';
import {RANGE, RANGE_INPUTS, RANGE_MSG, GUESS} from '../code';
import {filmBurn} from '@remotion/effects/film-burn';

const mono = (t: React.ReactNode, c: string = C.gold) => <span style={{fontFamily: monoStack(MONO), color: c}}>{t}</span>;

// ------------------------------------------------------------------ S0701 Checking in the loop
export const S0701: React.FC = () => {
  const S = useS();
  const X = 90, Y = 220, s = 25;
  // check/expected/guess_range.txt: the range message for 0, 150 and -5; nothing for abc; then "You win!"
  const outFor = ['', RANGE_MSG, RANGE_MSG, RANGE_MSG, 'You win!'];
  const step = 9; // frames between inputs
  const tried = (i: number) => S.on('run', 6 + i * step);
  const lines = outFor.map((t, i) => ({t, i})).filter(o => o.t).map(o => ({t: o.t, at: 'run', d: 10 + o.i * step, c: o.t === 'You win!' ? C.green : R.termText}));
  const pile = S.on('every') ? S.lin('every', 60, 6) * 5 : 0;
  return (<>
    <H at="game" color={C.gold}>Checking in the loop</H>
    <Lab x={X} y={Y - 6} s={28} c={C.dim} o={S.ease('game', 12, 6)}>only {mono('1', C.gold)} to {mono('100', C.gold)} should count</Lab>
    <RustCard x={X} y={Y + 50} s={s} at="loop" code={RANGE} hl={[{line: 5, at: 'loop', d: 14, color: C.gold}]} />
    {S.on('run') ? <div style={{position: 'absolute', left: 1180, top: Y + 50, display: 'flex', gap: 12, alignItems: 'center', opacity: S.ease('run', 10)}}>
      <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>inputs</span>
      {RANGE_INPUTS.map((v, i) => (
        <div key={v} style={{position: 'relative', opacity: tried(i) ? 1 : 0.35}}>
          <Val t={v} s={26} color={v === 'abc' ? C.slate : C.gold} />
          {v === 'abc' && tried(i) ? <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.dim}}>skipped</div> : null}
        </div>
      ))}
    </div> : null}
    <Lab x={1180} y={Y + 140} s={22} c={C.dim} o={S.on('run') ? S.ease('run', 10) : 0}>secret: {mono('42', C.gold)} (for example)</Lab>
    <TerminalCard x={1180} y={Y + 180} s={20} w={660} at="run" cmd="cargo run -q" lines={lines} />
    {S.on('every') ? Array.from({length: 5}, (_, i) => {
      const p = interpolate(pile, [i, i + 1], [0, 1], CL);
      if (p <= 0) return null;
      return (
        <div key={i} style={{position: 'absolute', left: 110 + i * 26, top: 700 + i * 36 + (1 - p) * 40, width: 640, height: 100, opacity: Math.min(1, p * 2), borderRadius: 14, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `4px solid ${C.violet}`, boxShadow: '0 10px 24px rgba(0,0,0,0.5)', padding: '10px 20px', boxSizing: 'border-box'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 20, color: C.dim}}>fn …(guess: i32) {'{'}</div>
          <div style={{fontFamily: monoStack(MONO), fontSize: 20, whiteSpace: 'pre', marginTop: 4}}>{paintRust('    if guess < 1 || guess > 100 {')}</div>
        </div>
      );
    }) : null}
    {S.on('every') ? <Illus x={830} y={700} o={S.ease('every', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0702 The Guess type
/** The site-office hatch: a window with a counter; what's behind the glass can't be reached from outside. */
const Hatch: React.FC<{w: number; h: number; children?: React.ReactNode}> = ({w, h, children}) => (
  <div style={{position: 'absolute', inset: 0}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h - 40, background: 'linear-gradient(180deg,#46607a,#3a5068)', border: '6px solid #e8eef5', borderRadius: 6, boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: 30, top: 30, width: w - 60, height: h - 130, background: rgba('#bfe3ff', 0.18), border: '4px solid #c9d4df', boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: -20, top: h - 60, width: w + 40, height: 30, background: '#8d6a3b', borderRadius: 4}} />
    <div style={{position: 'absolute', left: 30, top: h - 100, width: w - 60, height: 40, background: '#2a3a4c'}} />
    {children}
  </div>
);
export const S0702: React.FC = () => {
  const S = useS();
  const X = 70, Y = 175, s = 22;
  const HX = 1190, HY = 190, HW = 620, HH = 380;
  const burn = S.on('bad') ? S.ease('bad', 36, 12) : 0;
  const v50 = S.on('fifty') ? S.ease('fifty', 40) : 0;
  const v200 = S.on('bad') ? S.ease('bad', 14) : 0;
  const pass = (p: number) => ({x: interpolate(p, [0, 0.4, 0.6, 1], [-80, 250, 250, 210], CL), y: interpolate(p, [0, 0.4, 0.6, 1], [HH - 92, HH - 92, HH - 92, HH + 16], CL)});
  const a = pass(v50);
  return (<>
    <RustCard x={X} y={Y} s={s} at="one" title="src/guessing_game.rs" code={GUESS}
      hl={[{line: 1, at: 'priv', color: C.violet}, ...[5, 6, 7, 8, 9, 10, 11, 12, 13].map(l => ({line: l, at: 'new', color: C.gold})), ...[15, 16, 17].map(l => ({line: l, at: 'get', color: C.blue}))]} />
    <Lab x={X + 560} y={Y + 46 + 22 + 1 * s * 1.5} s={24} c={C.violet} o={S.on('priv') ? S.ease('priv', 12) : 0}>no pub: private</Lab>
    {S.on('struct') ? <Fx x={HX - 30} y={HY - 30} w={HW + 60} h={HH + 60} effects={burn > 0.01 ? [filmBurn({progress: 0.2 * burn, center: [0.5, 0.55], seed: 21})] : []}>
      <div style={{position: 'absolute', left: 30, top: 30, width: HW, height: HH}}>
        <Hatch w={HW} h={HH}>
          {S.on('priv') ? <div style={{position: 'absolute', left: HW / 2 - 130, top: 90, width: 260, textAlign: 'center', opacity: S.ease('priv', 14)}}>
            <Val t={<><span style={{color: C.text}}>value: </span><span style={{color: C.teal}}>i32</span></>} s={30} color={C.violet} />
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, marginTop: 10}}>behind the glass</div>
          </div> : null}
        </Hatch>
      </div>
    </Fx> : null}
    <Lab x={HX} y={HY - 64} s={24} c={C.dim} o={S.on('struct') ? S.ease('struct', 12) : 0}>the only way in: {mono('Guess::new', C.blue)}</Lab>
    <Illus x={HX + HW - 160} y={HY - 66} o={S.on('struct') ? S.ease('struct', 12) : 0} />
    {S.on('fifty') ? <div style={{position: 'absolute', left: HX + a.x, top: HY + a.y, opacity: v50 > 0.98 ? 0 : 1}}><Val t="50" s={30} /></div> : null}
    {S.on('fifty') ? <Tick x={HX + 330} y={HY + HH - 150} at="fifty" d={16} s={44} /> : null}
    {v50 > 0.98 ? <div style={{position: 'absolute', left: HX + 200, top: HY + HH + 16}}><Val t={<><span style={{color: C.teal}}>Guess</span><span style={{color: C.dim}}> · value() = </span>50</>} s={26} /></div> : null}
    {S.on('bad') && burn < 0.5 ? <div style={{position: 'absolute', left: HX + interpolate(v200, [0, 1], [-80, 230]), top: HY + HH - 92}}><Val t="200" color={C.red} s={30} /></div> : null}
    <Lab x={HX - 50} y={HY + HH + 92} w={760} s={26} c={C.text} o={S.on('fn') ? S.ease('fn', 12) : 0}>a function that takes a {mono('Guess', C.teal)} needs no check of its own</Lab>
    <TerminalCard x={HX - 50} y={HY + HH + 150} s={17} w={730} at="fifty" cmd="cargo run -q" title="Terminal · thread id: yours will differ"
      lines={[{t: '50', at: 'fifty', d: 30}, {t: '', at: 'bad', d: 30}, {t: "thread 'main' (48270339) panicked at src/guessing_game.rs:8:13:", at: 'bad', d: 30, c: C.red}, {t: 'Guess value must be between 1 and 100, got 200.', at: 'bad', d: 34, c: C.red}]} />
  </>);
};

// ------------------------------------------------------------------ S0801 Pass it up, or stop
export const S0801: React.FC = () => {
  const S = useS();
  const lp = S.ease('lights', 16);
  const slipUp = S.ease('lights', 40, 10);
  const lower = S.on('q') ? S.ease('q', 40) : 0;
  const top = interpolate(lower, [0, 1], [-200, 250]);
  const pts = [{k: 'lights', t: <>Hand errors up with {mono('Result', C.teal)}, and let {mono('?', C.gold)} do the work.</>}, {k: 'panic', t: <>Panic only when going on would be a bug, or unsafe.</>}, {k: 'types', t: <>Make types carry the checks you'd otherwise repeat.</>}];
  return (<>
    <NavLights x={200} y={220} s={1.2} ok={lp} err={lp} o={lp} />
    <Slip x={620} y={interpolate(slipUp, [0, 1], [420, 230])} s={1} rot={-6 + 8 * slipUp} o={lp} />
    {S.on('q') ? <>
      <GinWheel cx={1460 - 46} y={90} turn={-lower * 6} ropeTo={top - 48} />
      <Bucket cx={1460} top={top} w={320} h={150}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 110, fontWeight: 700, color: C.gold, marginTop: 10}}>?</div>
      </Bucket>
    </> : null}
    {pts.map((p, i) => (
      <Lab key={p.k} x={200} y={540 + i * 74} s={38} c={C.text} wt={600} o={S.on(p.k) ? S.ease(p.k, 12, p.k === 'lights' ? 20 : 0) : 0}>{p.t}</Lab>
    ))}
    <Lab x={0} y={820} w={1920} center s={46} c={C.gold} wt={800} o={S.on('end') ? S.ease('end', 16) : 0}>Hand the error up with {mono('?')}, and panic only when going on would be wrong.</Lab>
  </>);
};
