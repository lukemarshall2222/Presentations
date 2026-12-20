// Tactics: the goal panel and goals splitting to none; why tactics, simp's hidden proof under regionBlur, grind all or nothing.
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, H, Svg, In, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, paintLean, fixW} from '../lean';
import {Fx, Illus, Lab, Tick} from '../motifs';
import {GoalPanel} from '../goal';
import {lerp, smooth} from '../world';
import {THM_DECIDE, GOAL_112, SNAIL, SIMP_EX, SIMP_TERM_W, SIMP_STEPS, GRIND_GOAL} from '../code';
const STEPS = SIMP_STEPS.split('\n');

// ------------------------------------------------------------------ S0201 Goals and by
const GoalChip: React.FC<{x: number; y: number; w: number; o: number; s?: number; t?: string; done?: number}> = ({x, y, w, o, s = 1, t = '⊢ …', done = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x - w / 2, top: y - 50 * s, width: w, height: 100 * s, opacity: o, borderRadius: 14, background: rgba(done > 0 ? C.green : C.teal, 0.1), border: `2.5px solid ${rgba(done > 0 ? C.green : C.teal, 0.85)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30 * s, color: C.text, whiteSpace: 'pre'}}>
    <span>{fixW(t)}</span>
  </div>
);
export const S0201: React.FC = () => {
  const S = useS();
  const s = 30, cx = 100, cy = 250;
  const g = leanGeom(cx, cy, s);
  const L = THM_DECIDE.split('\n');
  const dT = S.at('decide', 4);
  // the sketch: one goal, two, one, none
  const t0 = S.at('split');
  const k1 = S.ease(t0, 16, 4), k2 = S.ease(t0, 14, 34), k3 = S.ease(t0, 14, 64);
  const count = S.on(t0, 64 + 7) ? 0 : S.on(t0, 34 + 7) ? 1 : S.on(t0, 4 + 8) ? 2 : 1;
  const sk = S.ease('split', 12) * (1 - S.ease('proc', 14));
  const SX = 500, SY = 700;
  const lit = S.ease('proc', 12);
  return (<>
    <H at="writing" color={C.teal}>Goals and by</H>
    <LeanCard x={cx} y={cy} w={820} s={s} at="writing" lines={[L[0], {t: L[1], at: dT}]} marks={[{at: 'by', line: 1, a: 39, b: 41, c: C.violet}]} />
    {S.on('tactics') ? <Lab x={cx} y={cy + 140} s={28} c={C.dim} wt={600} o={S.ease('tactics', 12)}>a <span style={{color: C.blue}}>tactic</span>: a small program that builds evidence</Lab> : null}
    <GoalPanel x={980} y={cy} w={840} s={s} at="state" factRows={1} factsLit="facts"
      goals={[{t: GOAL_112, at: 'state', under: 'turn', test: dT + 8, out: dT + 16}]} caption={{t: 'no goals left', at: dT + 26}} />
    {S.on('turn') ? <Lab x={1000} y={cy + 232} s={24} c={C.gold} wt={700} o={S.ease('turn', 12)}>⊢ the turnstile: what's left to prove</Lab> : null}
    {/* a sketch: each tactic turns the goal into new goals */}
    {sk > 0 ? <div style={{position: 'absolute', inset: 0, opacity: sk}}>
      <GoalChip x={SX} y={SY} w={300} o={1 - k1} t="⊢ goal" />
      <GoalChip x={lerp(SX, SX - 170, k1)} y={SY} w={220} s={0.8} o={k1 * (1 - k3)} t="⊢ goal 1" done={k3} />
      <GoalChip x={lerp(SX, SX + 170, k1)} y={SY} w={220} s={0.8} o={k1 * (1 - k2)} t="⊢ goal 2" done={k2} />
      <div style={{position: 'absolute', left: 820, top: 600, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>goals</div>
      <div style={{position: 'absolute', left: 820, top: 636, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: count === 0 ? C.green : C.teal}}>{count}</div>
      <Illus x={140} y={800} />
    </div> : null}
    {/* the decide tactic */}
    {lit > 0 ? <div style={{position: 'absolute', left: 100, top: 560, opacity: lit, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, lineHeight: 1.5}}>
      <div><span style={{fontFamily: MONO, color: C.blue}}>decide</span> runs a <span style={{color: C.blue}}>decision procedure</span></div>
      <div style={{opacity: S.ease('either', 12), color: C.dim}}>true or false, it builds the evidence either way</div>
      <div style={{opacity: S.ease('concrete', 12), color: C.dim}}>for concrete values, like <span style={{fontFamily: MONO, color: C.gold}}>1</span> and <span style={{fontFamily: MONO, color: C.gold}}>2</span></div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Why tactics
const TERM = SIMP_TERM_W.split('\n');
export const S0202: React.FC = () => {
  const S = useS();
  const reason = (k: string, y: number, t: React.ReactNode) => <In at={k} x={100} y={y} from="left"><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}><span style={{color: C.blue, marginRight: 14}}>●</span>{t}</div></In>;
  // simp's rewrites, for example
  const r1 = S.ease('rewrites', 14, 10), r2 = S.ease('rewrites', 14, 40);
  const box = S.ease('long', 16);
  const blur = S.ease('long', 22, 14);
  const BX = 100, BY = 690, BW = 800, BH = 270;
  const gr = S.ease('grind', 14);
  const gTry = interpolate(S.f, [S.at('grind', 26), S.at('grind', 40)], [0, 1], CL);
  const tag = S.ease('behind', 14);
  const pulse = 0.5 + 0.5 * Math.sin((S.f - S.at('behind')) / 4);
  const lc = {x: 1100, y: 240, s: 28};
  const lg = leanGeom(lc.x, lc.y, lc.s);
  return (<>
    <H at="boring" color={C.blue}>Why tactics</H>
    {reason('boring', 236, 'they take care of the boring parts')}
    {reason('change', 290, 'they keep working when a definition changes')}
    {reason('many', 344, <>one tactic, many statements: <span style={{color: C.blue}}>Lean runs it for you</span></>)}
    {/* the cold open's lookup, with its tactic running behind the brackets */}
    <LeanCard x={lc.x} y={lc.y} w={680} s={lc.s} at="behind" lines={[SNAIL]} />
    {tag > 0 ? <div style={{position: 'absolute', left: lg.col(28) - 30, top: lg.line(1) + lg.lh + 18, opacity: tag * (0.55 + 0.45 * pulse), fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.blue, border: `2px dashed ${rgba(C.blue, 0.7)}`, borderRadius: 999, padding: '2px 12px'}}>tactic running</div> : null}
    {tag > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}><line x1={lg.col(30)} y1={lg.line(1) + lg.lh + 4} x2={lg.col(30)} y2={lg.line(1) + lg.lh + 18} stroke={C.blue} strokeWidth={2} opacity={tag} /></svg> : null}
    {S.on('index') ? <Lab x={lc.x} y={lc.y + 140} s={26} c={C.dim} wt={600} o={S.ease('index', 12)}>proving <span style={{fontFamily: MONO, color: C.text}}>{fixW('2 < woodlandCritters.length')}</span></Lab> : null}
    {S.on('using') ? <Lab x={lc.x} y={lc.y + 180} s={26} c={C.dim} wt={600} o={S.ease('using', 12)}>from arithmetic, and what's already known</Lab> : null}
    {S.on('two') ? <div style={{position: 'absolute', left: 100, top: 456, width: 1720, height: 2, background: C.line, opacity: S.ease('two', 12)}} /> : null}
    {/* simp */}
    {S.on('simp') ? <>
      <Lab x={100} y={490} s={40} mono c={C.blue} o={S.ease('simp', 12)}>simp</Lab>
      <Lab x={100} y={546} s={24} c={C.dim} wt={600} o={S.ease('simp', 12)}>rewrites the goal until it's simple</Lab>
      <div style={{position: 'absolute', left: 500, top: 490, width: 420, height: 84, opacity: S.ease('simp', 12, 6), borderRadius: 14, background: rgba(r2 > 0.5 ? C.green : C.teal, 0.1), border: `2.5px solid ${r2 > 0.5 ? C.green : C.teal}`, fontFamily: MONO, fontSize: 34, color: r2 > 0.5 ? C.green : C.text}}>
        {[[STEPS[0], 1 - r1], [STEPS[1], r1 * (1 - r2)], [STEPS[2], r2]].map(([t, o], i) => <div key={i} style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o as number, transform: `translateY(${(1 - (o as number)) * (i === 0 ? -10 : 10)}px)`, whiteSpace: 'pre', fontWeight: i === 2 ? 700 : 400}}><span>{i === 2 ? t : paintLean(t as string, 'sg' + i)}</span></div>)}
      </div>
      <Illus x={750} y={584} t="for example" o={S.ease("simp", 12, 6)} />
    </> : null}
    {/* the long, detailed proof it builds: real, checked, out of sight */}
    {box > 0 ? <Fx x={BX} y={BY - 10} w={BW} h={BH + 20} effects={[regionBlur({topLeft: [0, 0], bottomRight: [1, 1], blurRadius: 12 * blur, feather: 8})]}>
      <div style={{position: 'absolute', left: 0, top: 10, width: BW, height: BH * box, overflow: 'hidden', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`}}>
        {TERM.map((t, i) => <div key={i} style={{fontFamily: MONO, fontSize: 22, lineHeight: '26px', whiteSpace: 'pre', color: rgba(C.text, 0.8), paddingLeft: 18, paddingTop: i === 0 ? 8 : 0}}>{t}</div>)}
      </div>
    </Fx> : null}
    {box > 0 ? <Lab x={BX} y={BY + BH + 14} s={22} c={C.slate} wt={600} o={blur}>a proof term, built and checked: you never see it</Lab> : null}
    {box > 0 ? <Illus x={BX + BW - 170} y={BY + BH + 14} t="for example" o={box} /> : null}
    {/* grind */}
    {gr > 0 ? <>
      <Lab x={1100} y={490} s={40} mono c={C.blue} o={gr}>grind</Lab>
      <Lab x={1100} y={546} s={24} c={C.dim} wt={600} o={gr}>methods from automatic solvers</Lab>
      <div style={{position: 'absolute', left: 1100, top: 620, width: 560, height: 96, opacity: gr, borderRadius: 14, background: rgba(gTry > 0.5 ? C.green : C.teal, 0.08 + 0.12 * gTry), border: `3px solid ${gTry > 0.5 ? C.green : C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, color: C.text, whiteSpace: 'pre'}}><span>{paintLean(GRIND_GOAL, 'gr')}</span></div>
      <Illus x={1100} y={730} t="for example" o={gr} />
      <Tick x={1680} y={640} at="grind" d={40} s={56} />
    </> : null}
    {S.on('whole') ? <div style={{position: 'absolute', left: 1100, top: 790, opacity: S.ease('whole', 12), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>
      proves it all, <span style={{color: C.red}}>or fails</span>
      <div style={{display: 'flex', gap: 14, marginTop: 14}}>
        <div style={{width: 120, height: 40, borderRadius: 10, background: rgba(C.green, 0.3), border: `2px solid ${C.green}`}} />
        <div style={{width: 120, height: 40, borderRadius: 10, background: rgba(C.red, 0.3), border: `2px solid ${C.red}`}} />
        <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, alignSelf: 'center'}}>nothing between</div>
      </div>
    </div> : null}
    {void SIMP_EX}
  </>);
};
