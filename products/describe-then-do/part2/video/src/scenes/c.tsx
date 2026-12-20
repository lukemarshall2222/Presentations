// Actions in a list: six actions clipped on the launch sequence board; runActions, the board folded into one action and run
// as the clock counts down; the evaluation rewritten in place, then pageTurn to execution; Bonjour (pause).
import React from 'react';
import {pageTurn} from '@remotion/effects/page-turn';
import {C, FONT, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Info, Nope, paintLean} from '../lean';
import {Term} from '../term';
import {Fx, Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {ActCard, actW, Wall, Clock, SeqBoard, boardGeom, Window, mono, lerp, path, smooth, cl01, useUid} from '../world';
import {COUNTDOWN, LENGTH_EVAL, CD3_EVAL, SIX, CD3_ERR, RUNACTIONS, NTIMES, COUNTDOWN_CMD, COUNTDOWN_OUT, TRACE_DO, TRACE_STEPS, ENGLISH, ENGLISH_CMD, ENGLISH_OUT} from '../code';

// the six actions countdown 5 builds, as they're clipped on the board
const ACTS = [...['5', '4', '3', '2', '1'].map(n => `IO.println "${n}"`), 'IO.println "Blast off!"'];
/** A piece of the control room's wall behind a group of objects. */
const WallPanel: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => {
  const id = useUid();
  return (
    <g opacity={o}>
      <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={26} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><Wall x={x} y={y} w={w} h={h} /></g>
      <rect x={x} y={y} width={w} height={h} rx={26} fill="none" stroke="#0e1117" strokeWidth={3} />
    </g>
  );
};

// ------------------------------------------------------------------ S0301 countdown
const CD = {x: 70, y: 220, s: 28, w: 900};
const RB = {x: 1060, y: 436, w: 760, h: 496};
export const S0301: React.FC = () => {
  const S = useS();
  const g = leanGeom(CD.x, CD.y, CD.s);
  const lines = [...COUNTDOWN.split('\n'), '', {t: LENGTH_EVAL, at: 'length'}, {t: CD3_EVAL, at: 'show'}];
  const bg = boardGeom(RB.x, RB.y, RB.w, RB.h);
  const room = S.ease('because', 18);
  // each card clips on in order: the five numbers on "returns", Blast off on "blast"
  const clipAt = (i: number) => (i < 5 ? S.at('returns', 6 + i * 8) : S.at('blast', 4));
  const open = ACTS.map((_, i) => interpolate(S.f, [clipAt(i) - 2, clipAt(i) + 2, clipAt(i) + 12, clipAt(i) + 17], [0, 1, 1, 0], CL));
  const tally = (i: number) => S.at('length', 4 + i * 6);
  const plus = S.ease('plus', 12) * (1 - S.ease('length', 12));
  const gl = leanGeom(CD.x, CD.y, CD.s);
  return (<>
    <H at="because" color={C.gold}>countdown</H>
    <LeanCard x={CD.x} y={CD.y} w={CD.w} s={CD.s} at="code" lines={lines}
      hl={[{at: 'returns', a: 1, b: 3, c: C.teal, until: 'five'}, {at: 'five', a: 5, b: 5, c: C.gold, until: 'length'}, {at: 'length', a: 7, b: 7, c: C.gold, until: 'show'}, {at: 'show', a: 8, b: 8, c: C.red}]}
      marks={[{at: 'code', line: 1, a: 24, b: 36, c: C.teal, out: 'returns'}]} />
    {S.on('length', 36) ? <div style={{position: 'absolute', left: g.col(LENGTH_EVAL.length + 3), top: g.line(7) + 4, height: g.lh - 8, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', borderRadius: 10,
      border: `2px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.08), opacity: S.ease('length', 10, 36), fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.teal}}>Lean says <span style={{fontFamily: mono, fontSize: 28, color: C.gold}}>{SIX}</span></div> : null}
    <Nope x={CD.x} y={g.line(9) + 30} w={CD.w} s={24} at="cant" msg={CD3_ERR.split('\n')} />
    {S.on('show') ? <Illus x={CD.x + CD.w - 170} y={g.line(9) + 200} t="for example" o={S.ease('show', 10)} /> : null}
    {/* the control room: a dark clock above the launch sequence board */}
    <Svg style={{opacity: room}}>
      <WallPanel x={1020} y={190} w={840} h={810} />
      <Clock x={1240} y={220} w={400} h={150} text="T−5" lit={0} />
      <SeqBoard {...RB} open={open} />
    </Svg>
    {ACTS.map((t, i) => {
      const f0 = clipAt(i);
      if (S.f < f0 - 14) return null;
      const p = smooth((S.f - (f0 - 14)) / 14);
      const r = bg.rail(i);
      const glow = i === 5 ? plus : 0;
      return <ActCard key={i} x={lerp(980, r.cardX + 8, p)} y={r.cardY + 2 + (1 - p) * -30} t={t} s={24} o={Math.min(1, p * 2)} glow={glow} />;
    })}
    {S.on('quiet') ? <Lab x={1240} y={384} w={400} center s={24} c={C.dim} o={S.ease('quiet', 12)}>clock dark: nothing printed</Lab> : null}
    {/* the tally under the board */}
    {ACTS.map((_, i) => S.f < tally(i) ? null : (
      <div key={i} style={{position: 'absolute', left: RB.x + 120 + i * 92, top: RB.y + RB.h + 18, width: 64, height: 50, borderRadius: 12, background: rgba(C.gold, 0.16), border: `2px solid ${C.gold}`,
        fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${S.sp(tally(i))})`}}>{i + 1}</div>
    ))}
    {void gl}
  </>);
};

// ------------------------------------------------------------------ S0302 runActions
const RA = {x: 70, y: 210, s: 26, w: 700};
const NTs = {x: 880, y: 210, s: 22, w: 640};
const B2 = {x: 80, y: 540, w: 600, h: 460};
export const S0302: React.FC = () => {
  const S = useS();
  const g = leanGeom(RA.x, RA.y, RA.s), gn = leanGeom(NTs.x, NTs.y, NTs.s);
  const bg = boardGeom(B2.x, B2.y, B2.w, B2.h);
  const fold = S.ease('doesnt', 26);
  const slot = S.ease('main', 22);
  const glow = S.ease('builds', 12) * (1 - slot);
  // the countdown: one printed line every 14 frames from "five"; the clock shows the same number
  const C5 = S.at('c5');
  const printed = COUNTDOWN_OUT.split('\n').filter((_, i) => S.f >= C5 + i * 14).length;
  const clockText = printed === 0 ? 'T−5' : `T−${[5, 4, 3, 2, 1, 0][printed - 1]}`;
  const lit = S.ease('run', 14);
  const launch = C5 + 5 * 14;
  const lift = S.f < launch ? 0 : Math.pow(Math.max(0, S.f - launch - 6) / 34, 2) * 230;
  const flame = S.f < launch ? 0 : interpolate(S.f, [launch, launch + 6], [0, 1], CL);
  const smoke = S.f < launch ? 0 : interpolate(S.f, [launch, launch + 30], [0, 1], CL);
  // the fold: every card moves to the board's middle and becomes one card
  const mid = {x: B2.x + 120, y: B2.y + B2.h / 2 - 30};
  const one = 'runActions from5';
  const oneW = actW(one, 28);
  const tgt = {x: g.col(22) - 22, y: g.line(7) - 8};
  const join = (a: number, b: number, k: number) => {
    const p = S.ease('shape', 16, k * 6);
    if (p <= 0) return null;
    const x1 = RA.x + RA.w, y1 = g.mid(a), x2 = NTs.x, y2 = gn.mid(b);
    return <path key={k} d={`M${x1},${y1} C${x1 + 60},${y1} ${x2 - 60},${y2} ${x2},${y2}`} fill="none" stroke={rgba(C.violet, 0.8)} strokeWidth={3} strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - p} />;
  };
  return (<>
    <H at="code" color={C.gold}>runActions</H>
    <LeanCard x={RA.x} y={RA.y} w={RA.w} s={RA.s} at="code" lines={RUNACTIONS.split('\n')}
      hl={[{at: 'main', a: 7, b: 7, c: C.gold}]}
      marks={[{at: 'cell', line: 3, a: 4, b: 18, c: C.violet, out: 'doesnt'}]} />
    <LeanCard x={NTs.x} y={NTs.y} w={NTs.w} s={NTs.s} at="shape" d={-8} lines={NTIMES.split('\n')} style={{opacity: 0.85}}
      marks={[{at: 'num', line: 3, a: 4, b: 9, c: C.violet, out: 'doesnt'}]} />
    <Svg>{[[2, 2], [3, 3], [4, 4], [5, 5]].map(([a, b], k) => join(a, b, k))}</Svg>
    {S.on('shape') ? <Lab x={RA.x + RA.w + 14} y={RA.y - 40} s={22} c={C.violet} o={S.ease('shape', 12, 24)}>same shape</Lab> : null}
    {/* the board from the control room, folded into one action */}
    <Svg style={{opacity: 1 - fold}}>
      <SeqBoard {...B2} />
    </Svg>
    {fold < 1 ? ACTS.map((t, i) => {
      const r = bg.rail(i);
      return <ActCard key={i} x={lerp(r.cardX + 8, mid.x, fold)} y={lerp(r.cardY + 4, mid.y, fold)} t={t} s={20} o={1 - smooth((fold - 0.6) / 0.4)} scale={1 - 0.3 * fold} />;
    }) : null}
    {fold > 0.6 ? <ActCard x={lerp(mid.x, tgt.x, slot)} y={lerp(mid.y, tgt.y, slot)} t={one} s={28} w={oneW} o={smooth((fold - 0.6) / 0.4) * (1 - smooth((S.f - S.at('main', 20)) / 10))} glow={glow} scale={lerp(1, 0.93, slot)} /> : null}
    {S.on('builds') ? <Lab x={mid.x} y={mid.y + 84} s={26} c={C.teal} o={S.ease('builds', 12) * (1 - slot)}>one new action, not run yet</Lab> : null}
    {/* the control room: clock and window */}
    <Svg>
      <WallPanel x={720} y={500} w={440} h={500} />
      <Clock x={750} y={530} w={380} h={160} text={clockText} lit={lit} />
      <Window x={778} y={746} w={324} h={210} lift={lift} flame={flame} smoke={smoke} f={S.f} />
    </Svg>
    <Term x={1220} y={520} w={600} s={28} at="code" d={10} rows={7} exit={0} exitAt={S.at('c5', 5 * 14 + 10)}
      lines={[{t: COUNTDOWN_CMD, k: 'cmd', at: 'run'}, ...COUNTDOWN_OUT.split('\n').map((t, i) => ({t, at: C5 + i * 14}))]} />
  </>);
};

// ------------------------------------------------------------------ S0303 Evaluate first, then execute
const PG = {x: 110, y: 220, w: 1100, h: 720};
const DO = TRACE_DO.split('\n');
const Page: React.FC<{head: string; color: string; children: React.ReactNode; counter?: React.ReactNode}> = ({head, color, children, counter}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #252a33, #1d2129)', border: `2px solid ${C.line}`, boxShadow: '0 20px 46px rgba(0,0,0,0.5)'}}>
    <div style={{position: 'absolute', left: 40, top: 26, fontFamily: FONT, fontSize: 40, fontWeight: 800, color}}>{head}</div>
    <div style={{position: 'absolute', left: 40, right: 40, top: 92, height: 2, background: rgba(color, 0.5)}} />
    {counter}
    {children}
  </div>
);
export const S0303: React.FC = () => {
  const S = useS();
  const s = 30, lh = s * 1.45;
  const stepCues = ['first', 's1', 's2', 's3', 's4'];
  const step = stepCues.filter(c => S.on(c)).length; // 1..5
  // the rewrite: the old text dissolves while the new one grows in its place
  const k = Math.max(0, step - 1);
  const pNew = step === 0 ? 0 : S.ease(stepCues[k], 16);
  const turn = S.on('turn') ? interpolate(S.f, [S.at('turn', 2), S.at('turn', 44)], [0, 1], CL) : 0;
  const fold = lerp(1.25, -0.6, turn);
  const textAt = (i: number) => (i < 4 ? [TRACE_STEPS[i]] : DO);
  const block = (i: number, o: number, sc: number, hlRow?: number, hlP = 0) => {
    const L = textAt(i);
    const top = PG.h / 2 - (L.length * lh) / 2 + 30;
    return (
      <div key={i} style={{position: 'absolute', left: 60, top, opacity: o, transform: `scale(${sc})`, transformOrigin: '0% 50%'}}>
        {L.map((t, j) => (
          <div key={j} style={{position: 'relative', fontFamily: mono, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text}}>
            {hlRow === j ? <div style={{position: 'absolute', left: -16, width: PG.w - 90, top: 0, height: lh, background: rgba(C.gold, 0.16 * hlP), borderLeft: `5px solid ${rgba(C.gold, hlP)}`}} /> : null}
            <span style={{position: 'relative'}}>{paintLean(t, `p${i}${j}`)}</span>
          </div>
        ))}
      </div>
    );
  };
  // the evaluate page's do block: a highlight sweeps the lines as they're named
  const sweep = S.on('lines') ? Math.min(6, Math.floor((S.f - S.at('lines')) / 9)) : -1;
  const counter = step > 0 ? <div style={{position: 'absolute', right: 40, top: 36, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>evaluating, step <span style={{color: C.blue}}>{step}</span> of 5</div> : null;
  // execution: one statement at a time
  const E = S.at('exec'), Pu = S.at('pure');
  const run = DO.map((_, j) => (j < 6 ? E + j * 10 : Pu));
  const cur = run.filter(f0 => S.f >= f0).length - 1;
  const TX = 1300;
  return (<>
    <H at="what" color={C.blue}>Evaluate first, then execute</H>
    <div style={{position: 'absolute', left: PG.x, top: PG.y, width: PG.w, height: PG.h, opacity: S.ease('what', 14)}}>
      {/* the execute page, under the evaluate page */}
      <Page head="execute" color={C.gold}>{block(4, 1, 1, cur >= 0 ? cur : undefined, cur >= 0 ? S.lin(run[cur], 6) : 0)}</Page>
      {turn < 1 ? (
        <Fx w={PG.w} h={PG.h} effects={turn > 0 ? [pageTurn({foldPosition: [fold, fold], foldDirection: 315, foldRadius: 90, backPageOpacity: 0.12, paperColor: '#3a404c'})] : []}>
          <Page head="evaluate" color={C.blue} counter={counter}>
            {step > 1 ? block(k - 1, 1 - pNew, 1 - 0.04 * pNew) : null}
            {step > 0 ? block(k, pNew, 0.92 + 0.08 * pNew, step === 5 && sweep >= 0 ? sweep : undefined, 1) : null}
          </Page>
        </Fx>
      ) : null}
    </div>
    <Illus x={PG.x} y={PG.y + PG.h + 14} t="illustration" o={S.ease('first', 12) * (1 - S.ease('turn', 10))} />
    <Term x={TX} y={300} w={560} s={28} at="what" d={8} rows={7} lines={[{t: COUNTDOWN_CMD, k: 'cmd', at: 'turn', d: 10}, ...COUNTDOWN_OUT.split('\n').map((t, i) => ({t, at: run[i] + 3}))]} />
    {S.on('turn') ? <Lab x={TX} y={260 - 40} w={520} center s={26} c={C.gold} o={S.ease('turn', 12, 30)}>only now: execution</Lab> : <Lab x={TX} y={220} w={520} center s={26} c={C.dim} o={S.ease('first', 12)}>no output while evaluating</Lab>}
    {S.on('pure') ? <Lab x={TX} y={740} w={520} s={28} c={C.dim} o={S.ease('pure', 12, 4)} style={{lineHeight: 1.3}}><span style={{fontFamily: mono, color: C.text}}>pure ()</span>: no effect, only the base case</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 Bonjour (pause)
const EN = {x: 110, y: 260, s: 32, w: 920};
export const S0304: React.FC = () => {
  const S = useS();
  const g = leanGeom(EN.x, EN.y, EN.s, true);
  const L = ENGLISH.split('\n');
  const dim = useGapDim();
  const after = useAfterGap();
  // the first statement's right side folds into a card set aside at the margin, then slides back into the third
  const rhs = L[1].indexOf('IO.println');
  const fromP = {x: g.col(rhs) - 10, y: g.line(2) - 6};
  const aside = {x: EN.x + 120, y: g.line(5) + 70};
  const back = {x: g.col(2) - 10, y: g.line(4) - 6};
  const ONLY = S.at('only'), EX = S.at('exec');
  const cx = path(S.f, [[ONLY, fromP.x], [ONLY + 22, aside.x], [EX, aside.x], [EX + 20, back.x]]);
  const cy = path(S.f, [[ONLY, fromP.y], [ONLY + 22, aside.y], [EX, aside.y], [EX + 20, back.y]]);
  const cardO = S.on('only') ? Math.min(1, S.ease('only', 8)) * (1 - smooth((S.f - EX - 22) / 8)) : 0;
  const out = ENGLISH_OUT.split('\n');
  return (<>
    <H at="prog" color={C.gold}>Step through it</H>
    <LeanCard x={EN.x} y={EN.y} w={EN.w} s={EN.s} title="Greetings.lean" at="prog" lines={L}
      hl={[{at: 'first', a: 2, b: 2, c: C.violet, until: 'q'}, {at: 'second', a: 3, b: 3, c: C.violet, until: 'q'}, {at: 'third', a: 4, b: 4, c: C.violet, until: 'q'},
        {at: 'bon', a: 3, b: 3, c: C.gold, until: 'exec'}, {at: 'exec', a: 4, b: 4, c: C.gold}]}
      marks={[{at: 'only', line: 2, a: rhs, b: L[1].length, c: C.teal}]} />
    {cardO > 0 ? <ActCard x={cx} y={cy} t="englishGreeting" s={28} o={cardO} glow={S.ease('exec', 10) * (1 - S.ease('exec', 10, 20))} /> : null}
    {S.on('only', 22) && !S.on('exec') ? <Lab x={aside.x + 340} y={aside.y + 12} s={26} c={C.dim} o={S.ease('only', 12, 22)}>named, not executed</Lab> : null}
    <div style={{opacity: dim}}>
      <Term x={1180} y={440} w={600} s={30} at="prog" d={6} rows={3}
        lines={[{t: ENGLISH_CMD, k: 'cmd', at: 'ans'}, {t: out[0], at: 'bon', d: 6}, {t: out[1], at: 'exec', d: 20}]} exit={0} exitAt={S.at('exec', 30)} />
    </div>
    <Question at="q" y={820} w={1100}>What does it print, and in what order?</Question>
    <Ring x={1750} y={240} />
    {void after}
  </>);
};
