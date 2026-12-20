// Evidence as an argument: a list of any length (ghost lists under a marker that hangs over nothing); the goal moved
// into the signature as ok and handed to the caller; a rabbit and a balance that settles on false (pause); ? and !.
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom, paintLean, fixW} from '../lean';
import {Illus, Lab, Tick, Question, useGapDim, useAfterGap} from '../motifs';
import {Ring} from '../kit';
import {GoalPanel, CodeFrame, Pt, Grow, typed, NopeNode} from '../goal';
import {lerp, Balance, Clock} from '../world';
import {INDEX_ERR1, THIRD_BAD, THIRD_ERR_FACTS, THIRD_OK, THIRD_CALL, OUT_SNAIL2, CHECK_LEN, CHECK_LEN_OUT, OK_FACT, RABBIT_CALL, RABBIT_ERR, THIRD_OPTION, THIRD_OPTION_OUT} from '../code';

/** A ghost list: n cells (of 3 slots) with a marker over slot 2. */
const GhostList: React.FC<{x: number; y: number; n: number; o: number; pop: number}> = ({x, y, n, o, pop}) => {
  const CW = 150, CH = 84, G = 18;
  const hit = n > 2;
  return (
    <Svg style={{opacity: o}}>
      <text x={x} y={y - 64} fill={C.dim} fontFamily={MONO} fontSize={28} fontWeight={600}>xs</text>
      <text x={x + 56} y={y - 64} fill={C.slate} fontFamily={FONT} fontSize={22} fontWeight={600}>{`= a list of ${n === 1 ? 'one' : n === 0 ? 'none' : n === 2 ? 'two' : 'three'}`}</text>
      {[0, 1, 2].map(i => {
        const cx = x + i * (CW + G);
        const live = i < n;
        return <g key={i}>
          {live ? <rect x={cx} y={y} width={CW} height={CH} rx={12} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={3} opacity={i === n - 1 ? pop : 1} />
            : <rect x={cx} y={y} width={CW} height={CH} rx={12} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={2} strokeDasharray="6 8" />}
          <text x={cx + CW / 2} y={y + CH + 34} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontSize={24}>{i}</text>
        </g>;
      })}
      {/* the marker at position two */}
      <g transform={`translate(${x + 2 * (CW + G) + CW / 2},${y - 10})`}>
        <polygon points="0,0 -18,-26 18,-26" fill={hit ? C.green : C.red} />
        {hit ? null : <rect x={-CW / 2} y={10} width={CW} height={CH} rx={12} fill={rgba(C.red, 0.08)} stroke={rgba(C.red, 0.8)} strokeWidth={3} strokeDasharray="10 8" />}
      </g>
      <text x={x + 3 * (CW + G) + 10} y={y + CH / 2 + 9} fill={hit ? C.green : C.red} fontFamily={FONT} fontSize={24} fontWeight={700}>{hit ? 'found' : 'nothing there'}</text>
    </Svg>
  );
};

// ------------------------------------------------------------------ S0401 A list of any length
export const S0401: React.FC = () => {
  const S = useS();
  const s = 32;
  const xi = THIRD_BAD.indexOf('xs[2]');
  const facts = THIRD_ERR_FACTS.split('\n');
  // ghost list length by cue: 3, 0, 1, 2
  const n = S.on('two') ? 2 : S.on('one') ? 1 : S.on('none') ? 0 : 3;
  const lastCue = S.on('two') ? 'two' : S.on('one') ? 'one' : S.on('none') ? 'none' : 'three';
  const pop = S.ease(lastCue, 8);
  const gl = S.ease('three', 14) * (1 - S.ease('nothing', 14));
  return (<>
    <H at="back" color={C.teal}>A list of any length</H>
    <LeanCard x={100} y={250} w={800} s={s} at="third" lines={[THIRD_BAD]}
      marks={[{at: 'rejects', line: 1, a: xi, b: xi + 5, c: C.red, wave: true}]} />
    <Nope x={100} y={380} w={800} s={24} at="rejects" msg={[INDEX_ERR1, '  …']} />
    {S.on('rejects') ? <Illus x={900 - 190} y={388} t="output trimmed" o={S.ease('rejects', 12)} /> : null}
    <GoalPanel x={1000} y={250} w={820} s={30} at="goal" factRows={3} factsLit="facts"
      facts={[{t: facts[0], at: 'facts'}, {t: facts[1], at: 'facts'}]} factsNote={{t: 'nothing about its length', at: 'nothing'}}
      goals={[{t: facts[2], at: 'goal'}]} />
    {S.on('goal') ? <Lab x={1020} y={590} s={24} c={C.dim} wt={600} o={S.ease('goal', 12, 6)}>two must be less than the length of xs</Lab> : null}
    {S.on('how') ? <Lab x={1020} y={630} s={24} c={C.dim} wt={600} o={S.ease('how', 12)}>how long is xs? nothing says</Lab> : null}
    {gl > 0 ? <GhostList x={140} y={680} n={n} o={gl} pop={pop} /> : null}
    {gl > 0 ? <Illus x={720} y={560} o={gl} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 The caller brings the evidence
export const S0402: React.FC = () => {
  const S = useS();
  const s = 30;
  const g = leanGeom(100, 250, s);
  const head = 'def third (xs : List α) ';
  const ins = '(ok : xs.length > 2) ';
  const tail = ': α := xs[2]';
  const grow = S.ease('len', 16);
  // the goal from S0401 lifts into the parameter list
  const fly = S.ease('add', 26, 4);
  const flyO = S.on('add') ? 1 - S.ease('len', 8) : 0;
  const px = g.col(head.length), py = g.line(1);
  const gx = lerp(1040, px, fly), gy = lerp(520, py - g.lh - 16, fly) + (g.lh + 16) * S.ease('len', 12);
  // camera: pans down to the call site on "whoever calls"
  const pan = 70 * S.ease('caller', 24);
  const callY = 860;
  const cg = leanGeom(100, callY, s);
  const callHead = '#eval third woodlandCritters ';
  const callArg = THIRD_CALL.slice(callHead.length); // "(by decide)"
  const sx = cg.col(callHead.length), sw = callArg.length * cg.cw;
  const dropP = S.ease('caller', 22, 10);
  const tp = S.lin('decide', 16);
  const chip = S.sp('decide', 20);
  const lens = (S.ease('decide', 10, 16) * (1 - S.ease('decide', 10, 30)));
  return (<>
    <div style={{opacity: 1 - S.ease('caller', 14)}}><H at={0} color={C.teal}>The caller brings the evidence</H></div>
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${-pan}px)`}}>
      <CodeFrame x={100} y={250} w={1220} s={s} rows={[<span key="r">
        <Pt t={head} k="h" />
        <span style={{display: 'inline-block', verticalAlign: 'top', background: rgba(C.teal, 0.14 * grow), borderRadius: 6}}><Grow t={ins} p={grow} s={s} k="i" /></span>
        <Pt t={tail} k="t" />
      </span>]} hl={S.on('inside') ? [{line: 1, c: C.green, p: S.ease('inside', 12, 14)}] : []} />
      {/* the goal travelling up out of the body */}
      {flyO > 0 ? <div style={{position: 'absolute', left: gx, top: gy, height: g.lh, display: 'flex', alignItems: 'center', padding: '0 10px', borderRadius: 8, background: rgba(C.teal, 0.16), border: `2px solid ${C.teal}`, fontFamily: MONO, fontSize: s, color: C.text, whiteSpace: 'pre', opacity: flyO, transform: 'translateX(-10px)'}}>
        <span>{paintLean(fly > 0.7 ? 'xs.length > 2' : '⊢ 2 < xs.length', 'gf')}</span>
      </div> : null}
      {S.on('len') ? <Lab x={g.col(head.length)} y={g.line(1) + g.lh + 26} s={24} c={C.teal} wt={700} o={S.ease('len', 12, 10)}>ok : evidence that xs has more than two entries</Lab> : null}
      {/* not a test: a proposition */}
      {S.on('test') ? <div style={{position: 'absolute', left: 100, top: 420, display: 'flex', alignItems: 'center', gap: 18, opacity: S.ease('test', 12), fontFamily: FONT, fontSize: 26, fontWeight: 700}}>
        <span style={{color: C.slate, textDecoration: S.on('prop') ? 'line-through' : undefined, textDecorationThickness: 3}}>a test that runs?</span>
        {S.on('prop') ? <span style={{color: C.teal, opacity: S.ease('prop', 12)}}>a proposition</span> : null}
      </div> : null}
      <LeanCard x={100} y={480} w={820} s={26} at="prop" lines={[CHECK_LEN]} />
      <Info x={100} y={556} w={820} s={26} at="prop" d={10} lines={[CHECK_LEN_OUT]} />
      <GoalPanel x={1000} y={420} w={820} s={26} at="inside" factRows={3}
        facts={[{t: 'α : Type ?u.3'}, {t: 'xs : List α'}, {t: OK_FACT, at: S.at('inside', 10)}]} factsLit={S.at('inside', 10)}
        goals={[{t: '⊢ 2 < xs.length', test: S.at('inside', 22), out: S.at('inside', 32)}]} caption={{t: 'lookup accepted', at: S.at('inside', 40)}} />
      {S.on('inside') ? <Illus x={1630} y={428} t="sketch" o={S.ease('inside', 12)} /> : null}
      {/* the call site */}
      {S.on('caller') ? <>
        <LeanCard x={100} y={callY} w={1000} s={s} at="caller" lines={[{t: callHead + (S.on('decide') ? typed(callArg, tp) : '')}]} />
        {/* the parameter's teal type arriving as an empty space */}
        {dropP < 1 ? <div style={{position: 'absolute', left: lerp(px, sx, dropP), top: lerp(py, cg.line(1), dropP), height: g.lh, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, color: C.teal, whiteSpace: 'pre', opacity: S.ease('caller', 8, 10) * (1 - dropP * 0.8)}}><span>{fixW('xs.length > 2', 'dp')}</span></div> : null}
        <Svg>
          <rect x={sx - 6} y={cg.line(1) + 4} width={sw + 12} height={cg.lh - 8} rx={8} fill={rgba(C.teal, 0.08 * (1 - chip))} stroke={C.teal} strokeWidth={2.5} strokeDasharray="8 7" opacity={S.ease('caller', 10, 26) * (1 - chip)} />
          {lens > 0 ? <rect x={sx - 10} y={cg.line(1)} width={sw + 20} height={cg.lh} rx={10} fill="none" stroke={C.green} strokeWidth={4} opacity={lens} /> : null}
        </Svg>
        {chip > 0 ? <div style={{position: 'absolute', left: sx + sw + 28, top: cg.line(1) + 2, width: 150 * chip, height: cg.lh - 4, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, #ffe2a8, ${C.gold})`, border: '3px solid #ffe7b8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#3a2a10', overflow: 'hidden', whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}}>evidence</div> : null}
        {S.on('caller') ? <Lab x={100} y={callY - 40} s={24} c={C.dim} wt={600} o={S.ease('caller', 12, 18)}>at the call: the caller owes the proof</Lab> : null}
        <Info x={1300} y={callY - 6} w={320} s={28} at="snail" lines={[OUT_SNAIL2]} />
      </> : null}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0403 Just a rabbit (pause)
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const s = 34;
  const g = leanGeom(100, 270, s);
  const head = '#eval third ["rabbit"] ';
  const arg = RABBIT_CALL.slice(head.length);
  const sx = g.col(head.length), sw = arg.length * g.cw;
  const rose = S.ease('fails', 12);
  // the balance: wobbles, then settles on "false"
  const bal = S.f < S.at('either') ? 0 : interpolate(S.f, [S.at('either'), S.at('either') + 10, S.at('either') + 22, S.at('false'), S.at('false') + 14], [0, -0.5, 0.35, 0.2, 1], CL);
  const L = RABBIT_ERR.split('\n');
  const lit = S.ease('lit', 12);
  return (<>
    <div style={{opacity: dim}}><H at="rabbit" color={C.gold}>Just a rabbit</H></div>
    <LeanCard x={100} y={270} w={900} s={s} at="rabbit" lines={[RABBIT_CALL]} />
    <Svg>
      <rect x={sx - 6} y={g.line(1) + 4} width={sw + 12} height={g.lh - 8} rx={8} fill={rgba(rose > 0 ? C.red : C.teal, 0.06)}
        stroke={rose > 0.5 ? C.red : C.teal} strokeWidth={3} strokeDasharray="8 7" opacity={S.ease('rabbit', 12, 10)} />
    </Svg>
    {S.on('rabbit') ? <Lab x={sx - 6} y={g.line(1) + g.lh + 14} s={24} c={rose > 0.5 ? C.red : C.teal} wt={700} o={S.ease('rabbit', 12, 14) * dim}>{rose > 0.5 ? 'no evidence' : 'the evidence space'}</Lab> : null}
    <Question at="q" y={560}>Call <span style={{fontFamily: MONO, color: C.text}}>third</span> on a one-entry list, with <span style={{fontFamily: MONO, color: C.violet}}>by decide</span>. What happens?</Question>
    <Ring x={1620} y={330} />
    {/* the balance: the decision was made */}
    {S.on('either') ? <div style={{position: 'absolute', inset: 0, opacity: S.ease('either', 12)}}>
      <Svg><Balance x={1440} y={330} tilt={bal} left="true" right="false" litRight={S.on('false') ? 1 : 0} /></Svg>
      <Illus x={1600} y={240} />
      <Lab x={1260} y={640} w={360} center s={24} c={C.dim} wt={600}>decided, not abandoned</Lab>
    </div> : null}
    <NopeNode x={100} y={600} w={1040} s={28} at="msg" lines={[
      <span key="a">{fixW(L[0], 'a')}</span>,
      <span key="b" style={{background: rgba(C.red, 0.22 * lit), borderRadius: 6, boxShadow: lit > 0 ? `0 0 0 3px ${rgba(C.red, 0.5 * lit)}` : undefined}}>{fixW(L[1], 'b')}</span>,
      <span key="c">{fixW(L[2], 'c')}</span>,
    ]} />
    {void after}
  </>);
};

// ------------------------------------------------------------------ S0404 Without evidence
const Form: React.FC<{x: number; y: number; t: string; lit: number; o: number; dimmed?: boolean}> = ({x, y, t, lit, o, dimmed}) => (
  <div style={{position: 'absolute', left: x - 110, top: y, width: 220, height: 90, borderRadius: 16, opacity: o * (dimmed ? 0.55 : 1),
    background: rgba(C.gold, 0.05 + 0.15 * lit), border: `${2 + lit}px solid ${rgba(lit > 0 ? C.gold : C.slate, 0.5 + 0.5 * lit)}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: MONO, fontSize: 40, color: C.text, whiteSpace: 'pre', transform: `scale(${1 + 0.06 * lit})`, boxShadow: lit > 0 ? `0 0 ${24 * lit}px ${rgba(C.gold, 0.35)}` : undefined}}>
    <span>{paintLean(t, t)}</span>
  </div>
);
export const S0404: React.FC = () => {
  const S = useS();
  const FX = [190, 450, 710], FY = 250;
  const forms = S.ease('two', 14);
  const q = S.ease('q', 12), bang = S.ease('bang', 12);
  // branches under xs[i]?
  const br = S.ease('some', 16);
  const nb = S.ease('none', 16);
  const someLit = S.ease('opt', 12), noneLit = S.ease('short', 12);
  const open = S.ease('opt', 18, 4);
  const BY = 500;
  const SOME = {x: 300, y: BY}, NONE = {x: 560, y: BY};
  const O = THIRD_OPTION.split('\n');
  const R = THIRD_OPTION_OUT.split('\n');
  const tick = S.f < S.at('bang') ? 0 : (S.f - S.at('bang')) / 90;
  return (<>
    <H at={0} color={C.gold}>Without evidence</H>
    <Form x={FX[0]} y={FY} t="xs[i]" lit={0} o={forms} dimmed />
    <Form x={FX[1]} y={FY} t="xs[i]?" lit={q * (1 - 0.6 * bang)} o={forms} />
    <Form x={FX[2]} y={FY} t="xs[i]!" lit={bang} o={forms} />
    {forms > 0 ? <Lab x={FX[0] - 120} y={FY + 104} w={240} center s={22} c={C.slate} wt={700} o={forms}>needs evidence</Lab> : null}
    {S.on('q') ? <Lab x={FX[1] - 120} y={FY + 104} w={240} center s={22} c={C.gold} wt={700} o={q}>gives an option</Lab> : null}
    {S.on('instead') ? <Lab x={FX[2] - 140} y={FY + 104} w={280} center s={22} c={C.gold} wt={700} o={S.ease('instead', 12)}>gives the entry itself</Lab> : null}
    {/* the clock on ! : the check moves to running time */}
    {S.on('bang') ? <Svg style={{opacity: bang}}><Clock x={FX[2] + 104} y={FY + 4} r={28} t={tick} /></Svg> : null}
    {S.on('bang') ? <Lab x={FX[2] - 140} y={FY - 46} w={280} center s={22} c={C.dim} wt={600} o={bang}>checked while it runs</Lab> : null}
    {S.on('stops') ? <div style={{position: 'absolute', left: FX[2] - 130, top: FY + 140, width: 260, padding: '10px 14px', borderRadius: 12, border: `2.5px solid ${C.red}`, background: rgba(C.red, 0.1), fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.red, textAlign: 'center', opacity: S.ease('stops', 12)}}>out of bounds: the program stops</div> : null}
    {/* the two outcomes of ? */}
    {br > 0 ? <Svg style={{opacity: br}}>
      <path d={`M${FX[1]},${FY + 140} C${FX[1]},${BY - 40} ${SOME.x},${BY - 60} ${SOME.x},${BY}`} fill="none" stroke={rgba(C.gold, 0.4 + 0.6 * someLit)} strokeWidth={3 + 2 * someLit} />
      {nb > 0 ? <path d={`M${FX[1]},${FY + 140} C${FX[1]},${BY - 40} ${NONE.x},${BY - 60} ${NONE.x},${BY}`} fill="none" stroke={rgba(C.slate, 0.5 + 0.5 * noneLit)} strokeWidth={3 + 2 * noneLit} opacity={nb} /> : null}
    </Svg> : null}
    {br > 0 ? <div style={{position: 'absolute', left: SOME.x - 120, top: BY, width: 240, height: 150 + 70 * open, borderRadius: 16, opacity: br, background: rgba(C.gold, 0.12 + 0.12 * someLit), border: `${3 + someLit}px solid ${C.gold}`, overflow: 'hidden', boxShadow: someLit > 0 ? `0 0 ${30 * someLit}px ${rgba(C.gold, 0.35)}` : undefined}}>
      <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold, textAlign: 'center', marginTop: 16}}>some</div>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, textAlign: 'center', opacity: 1 - open}}>the entry, if it's there</div>
      {open > 0 ? <div style={{margin: '10px auto 0', width: 180, height: 74 * open, borderRadius: 12, background: rgba(C.gold, 0.2), border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, color: C.text, overflow: 'hidden', opacity: open}}><span>{paintLean('"snail"', 'sn')}</span></div> : null}
    </div> : null}
    {nb > 0 ? <div style={{position: 'absolute', left: NONE.x - 120, top: BY, width: 240, height: 150, borderRadius: 16, opacity: nb * (0.6 + 0.4 * noneLit), background: rgba(C.slate, 0.06 + 0.1 * noneLit), border: `${3 + noneLit}px dashed ${noneLit > 0 ? C.text : C.slate}`}}>
      <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: noneLit > 0 ? C.text : C.slate, textAlign: 'center', marginTop: 16}}>none</div>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, textAlign: 'center'}}>if it isn't</div>
    </div> : null}
    {/* the code and its replies */}
    <LeanCard x={960} y={250} w={880} s={26} at="q" lines={[O[0], O[1], {t: O[2], at: 'opt'}, {t: O[3], at: 'short'}, {t: O[4], at: 'bang'}]}
      hl={[{at: 'opt', a: 3, b: 3, c: C.gold, until: 'short'}, {at: 'short', a: 4, b: 4, c: C.slate, until: 'bang'}, {at: 'deer', a: 5, b: 5, c: C.gold}]} />
    <Info x={960} y={530} w={880} s={26} at="opt" lines={[{t: R[0]}, {t: R[1], at: 'short'}, {t: R[2], at: 'deer'}]} />
  </>);
};
