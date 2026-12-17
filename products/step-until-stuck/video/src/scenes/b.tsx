// Chapters 2 and 3: One step at a time; Let the machine write it, then fold it (S0201–S0303).
import React from 'react';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, Chip, interpolate, CL} from '../kit';
import {GoalView, GL} from '../GoalView';
import {CodePanel, CodeLine, paintLean} from '../lean';
import {P, monoStack} from '../palette';
import {SpecTable, Illus, Lab, Fx, Counter} from '../motifs';
import {verboseTactics, shortProof} from '../code';
import {lineTop} from './a';

// ================================================================ S0201 The arrow is where things can fail
const CH = [
  {t: 'let z ← x + y', bind: true, note: 'may fail on overflow'},
  {t: 'let w ← z * 2#u32', bind: true, note: 'may fail'},
  {t: 'ok w', bind: false, note: ''},
];
// modelled runs (check/check.py): 3,4 ⇒ ok 14; U32.max,1 ⇒ fail at the add; 2^31,0 ⇒ fail at the multiply
const RUNS = [
  {k: 'run', head: 'x = 3, y = 4', cells: ['z = 7', 'w = 14', 'ok 14'], failAt: -1},
  {k: 'max', head: 'x = U32.max, y = 1', cells: ['fail', '', ''], failAt: 0},
  {k: 'mul', head: 'x = 2^31, y = 0', cells: ['z = 2^31', 'fail', ''], failAt: 1},
];
export const S0201: React.FC = () => {
  const S = useS();
  const X = 100, Y0 = 380, RH = 118, W = 640;
  return (
    <>
      <H at={0}>The arrow is where things can fail</H>
      <In at="do" x={X} y={300}><CodeLine t="def my_function (x : U32) (y : U32) : Result U32 := do" s={24} abs={false} /></In>
      {CH.map((c, i) => {
        const y = Y0 + i * RH;
        const lit = (c.bind && S.on('bind')) ? S.lin('bind', 10) : 0;
        return (
          <In key={i} at="do" d={6 + i * 5} x={X} y={y}>
            <div style={{position: 'relative', width: W, height: RH - 22, boxSizing: 'border-box', borderRadius: 14, background: P.panel, border: `2px solid ${rgba(c.bind ? C.amber : C.slate, 0.35 + 0.5 * lit)}`, display: 'flex', alignItems: 'center', padding: '0 26px'}}>
              <CodeLine t={c.t} s={34} abs={false} />
              {c.note ? <span style={{marginLeft: 'auto', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>{c.note}</span> : null}
            </div>
            {c.bind ? <>
              <div style={{position: 'absolute', left: W, top: (RH - 22) / 2 - 7, width: 60, height: 14, background: rgba(C.amber, 0.35 + 0.4 * lit), borderRadius: 7}} />
              <div style={{position: 'absolute', left: W + 60, top: (RH - 22) / 2 - 22, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.red, border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 10, padding: '2px 10px'}}>fail</div>
            </> : null}
          </In>
        );
      })}
      {/* key patterns */}
      <In at="pure" x={X} y={Y0 + 3 * RH + 10}><T s={28} w={600}><span style={{fontFamily: MONO, color: C.teal}}>let x := e</span> <span style={{color: C.dim}}>pure: cannot fail, no outlet</span></T></In>
      <In at="okfail" x={X} y={Y0 + 3 * RH + 56}><T s={28} w={600}><span style={{fontFamily: MONO, color: C.green}}>ok v</span> <span style={{color: C.dim}}>succeeds ·</span> <span style={{fontFamily: MONO, color: C.red}}>fail</span> <span style={{color: C.dim}}>fails ·</span> <span style={{fontFamily: MONO, color: C.violet}}>massert c</span> <span style={{color: C.dim}}>fails if c is false</span></T></In>
      {/* the three modelled runs */}
      {RUNS.map((r, j) => {
        const rx = 960 + j * 300;
        return (
          <React.Fragment key={j}>
            <In at={r.k} x={rx} y={318}><Chip color={j === 0 ? C.green : C.red} size={22} mono>{r.head}</Chip></In>
            {r.cells.map((cv, i) => {
              const show = S.on(r.k, 8 + i * 10);
              if (!show || !cv) return null;
              const isFail = cv === 'fail';
              return (
                <In key={i} at={r.k} d={8 + i * 10} x={rx} y={Y0 + i * RH + 22}>
                  <div style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: isFail ? C.red : C.text, background: rgba(isFail ? C.red : C.green, 0.12), border: `2px solid ${rgba(isFail ? C.red : C.green, 0.6)}`, borderRadius: 10, padding: '4px 14px'}}>{cv}</div>
                </In>
              );
            })}
          </React.Fragment>
        );
      })}
      <Svg>
        <Arrow x1={960 + 300 - 10} y1={Y0 + 0 * RH + 48} x2={X + W + 120} y2={Y0 + 0 * RH + 48} at="max" d={10} color={C.red} w={4} bend={30} />
        <Arrow x1={960 + 600 - 10} y1={Y0 + 1 * RH + 48} x2={X + W + 120} y2={Y0 + 1 * RH + 48} at="mul" d={20} color={C.red} w={4} bend={40} />
      </Svg>
      <Illus x={1660} y={210} t="modelled" o={S.lin('run', 10)} />
    </>
  );
};

// ================================================================ S0202 What step peels
export const S0202: React.FC = () => {
  const S = useS();
  const GX = 100, GY = 300, GW = 1080;
  const hyps: GL[] = [
    {t: 'x y : U32'},
    {t: 'z : U32', at: 'replace', d: 10},
    {t: 'hz : z.val = x.val + y.val', at: 'replace', d: 18},
  ];
  const goals: GL[] = [
    {t: '(do let z ← x + y; let w ← z * 2#u32; ok w) ⦃ r => post r ⦄', out: 'replace', hl: 'one', hlUntil: 'replace'},
    {t: '(do let w ← z * 2#u32; ok w) ⦃ r => post r ⦄', at: 'replace', d: 12},
    {t: 'x.val + y.val ≤ U32.max', at: 'pre', c: C.amber},
  ];
  return (
    <>
      <H at={0}>What step peels</H>
      <GoalView x={GX} y={GY} w={GW} s={30} hyps={hyps} goals={goals} />
      <SpecTable x={1260} y={300} w={560} rows={[
        {f: 'my_function', spec: 'my_function_spec'},
        {f: 'x + y', spec: 'U32.add_spec', lit: 'find', litUntil: 'add'},
      ]} />
      <In at="add" x={1260} y={520} w={560}>
        <div style={{background: P.panel, border: `2px solid ${rgba(C.gold, 0.5)}`, borderRadius: 14, padding: '16px 22px'}}>
          <T s={22} w={700} c={C.dim} style={{textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8}}>U32.add_spec</T>
          <CodeLine t="pre:  x.val + y.val ≤ U32.max" s={24} abs={false} />
          <CodeLine t="post: z.val = x.val + y.val" s={24} abs={false} />
        </div>
      </In>
      <Svg>
        <Arrow x1={1260} y1={410} x2={GX + 600} y2={GY + 140} at="replace" d={4} color={C.gold} w={4} bend={-40} />
        <Arrow x1={1260} y1={410} x2={GX + 560} y2={GY + 330} at="pre" color={C.amber} w={4} bend={50} />
      </Svg>
      <In at="pre" x={GX} y={GY + 420}><T s={30} w={600}>the precondition becomes a <span style={{color: C.amber}}>side goal</span></T></In>
    </>
  );
};

// ================================================================ S0203 Pause: which line can fail?
const ZL3 = `let i1 := alloc.vec.Vec.len x
let i2 ← i + 1#usize
let x1 := index_mut_back 0#u32`;
export const S0203: React.FC = () => {
  const S = useS();
  const s = 36, X = 200, Y = 380;
  const ans = S.on('answer');
  return (
    <>
      <H at={0}>Which line can fail?</H>
      <CodePanel x={X} y={Y} w={1000} s={s} title="zero_loop's body (three of its lines)" code={ZL3} hl={ans ? [{at: 'answer', a: 2, b: 2, c: C.amber}] : []} />
      <In at="question" x={X} y={300}><T s={34} w={700} c={C.amber}>Which line can fail, and so needs a step?</T></In>
      <Ring x={1550} y={520} />
      {ans ? <>
        <div style={{position: 'absolute', left: X + 1000, top: Y + lineTop(s, 1) + s * 0.6, width: 70, height: 14, background: rgba(C.amber, 0.7), borderRadius: 7, opacity: S.lin('answer', 10)}} />
        <In at="answer" d={6} x={X + 1076} y={Y + lineTop(s, 1) + s * 0.1}><div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.red, border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 10, padding: '2px 10px'}}>fail</div></In>
      </> : null}
      <In at="pure" x={X + 1030} y={Y + lineTop(s, 0) + 4}><Chip color={C.teal} size={24}>pure</Chip></In>
      <In at="pure" d={6} x={X + 1030} y={Y + lineTop(s, 2) + 4}><Chip color={C.teal} size={24}>pure</Chip></In>
    </>
  );
};

// ================================================================ S0301 step* and step*?
const SCRIPT_SKETCH = ['split', '· step', '  step', '  simp', '· simp at h'];
export const S0301: React.FC = () => {
  const S = useS();
  const br = S.ease('branch', 22);
  const pr = S.on('print');
  const st = (k: number) => S.on('print', 6 + k * 10);
  return (
    <>
      <H at={0}>Step star, and step star question</H>
      <In at={0} x={100} y={280}><CodeLine t={"list_nth_mut1 l i ⦃ x back => x = l.toList[i.val] ∧ … ⦄ := by"} s={28} abs={false} /></In>
      <In at="star" x={100} y={330}><CodeLine t={'  unfold list_nth_mut1 list_nth_mut1_loop'} s={28} abs={false} /></In>
      <In at="star" d={6} x={100} y={372}><CodeLine t={pr ? '  step*?' : '  step*'} s={28} abs={false} /></In>
      {/* the goal card dividing at the branch */}
      <div style={{position: 'absolute', left: 100, top: 460, width: 900, height: 420}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880, transform: `translateY(${-br * 0}px)`, opacity: 1 - br}}>
          <GoalView x={0} y={0} w={880} s={26} goals={[{t: 'match l with | CCons x tl => … | CNil => fail panic', at: 'star'}]} noGoals={false} />
        </div>
        {S.on('branch') ? <>
          <div style={{position: 'absolute', left: 0, top: br * 0, width: 430, opacity: br, transform: `translateX(${(1 - br) * 120}px)`}}>
            <GoalView x={0} y={0} w={430} s={24} title="CCons" goals={[{t: 'if i = 0 then … else …'}]} noGoals={false} />
          </div>
          <div style={{position: 'absolute', left: 450, top: br * 0, width: 430, opacity: br, transform: `translateX(${-(1 - br) * 120}px)`}}>
            <GoalView x={0} y={0} w={430} s={24} title="CNil" goals={[{t: 'fail panic …', closeAt: S.at('branch') + 30}]} />
          </div>
        </> : null}
      </div>
      {/* the printed script, each line tied to its goal change */}
      {pr ? (
        <div style={{position: 'absolute', left: 1120, top: 330, width: 700, opacity: S.lin('print', 10)}}>
          <div style={{background: P.panel, border: `2px solid ${rgba(C.teal, 0.5)}`, borderRadius: 16, padding: '14px 24px'}}>
            <T s={22} w={700} c={C.dim} style={{textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10}}>printed by step*?</T>
            {SCRIPT_SKETCH.map((l, k) => <div key={k} style={{opacity: st(k) ? 1 : 0, fontFamily: monoStack(MONO), fontSize: 28, lineHeight: 1.45, whiteSpace: 'pre'}}>{paintLean(l)}<span style={{color: C.dim}}>{k === 0 ? '' : '  …'}</span></div>)}
          </div>
          <Illus x={0} y={330} t="sketch of its shape" rel />
        </div>
      ) : null}
      <Svg>
        {SCRIPT_SKETCH.map((_, k) => <Arrow key={k} x1={1120} y1={392 + k * 41} x2={k === 0 ? 900 : k < 4 ? 520 : 780} y2={k === 0 ? 480 : 520} at="print" d={8 + k * 10} color={rgba(C.teal, 0.55)} w={2} head={false} bend={20} />)}
      </Svg>
    </>
  );
};

// ================================================================ S0302 Review, automate, refold
const VLINES = verboseTactics.split('\n');
// the small facts that recur: `have hi : i.val = 0 := by scalar_tac` and `have hiEq : i1.val = i.val - 1 := by scalar_tac`
const HOT = VLINES.map(l => /have hi : i\.val = 0|have hiEq : i1\.val = i\.val - 1/.test(l) ? 1 : /simp only \[hi\]|simp only \[hiEq\]/.test(l) ? 0.7 : 0);
export const S0302: React.FC = () => {
  const S = useS();
  const heatOn = S.ease('find', 22);
  const cool = S.ease('fold', 30);
  const amt = heatOn * (1 - cool);
  const X = 100, Y = 250, W = 1100, LH = 18.5;
  return (
    <>
      <H at={0}>Review, automate, refold</H>
      <In at="paste" x={X} y={Y} w={W}>
        <Fx w={W} h={35 * LH + 40} effects={[thermalVision({amount: amt})]}>
          <div style={{position: 'absolute', inset: 0, background: '#070b18', borderRadius: 14, padding: '18px 24px', boxSizing: 'border-box'}}>
            {VLINES.map((l, i) => {
              const h = HOT[i] * heatOn * (1 - cool);
              return (
                <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 15, lineHeight: `${LH}px`, whiteSpace: 'pre', color: h > 0 ? `rgba(255,255,255,${0.55 + 0.45 * h})` : 'rgba(150,165,205,0.55)', background: h > 0 ? `rgba(255,255,255,${0.55 * h})` : undefined, borderRadius: 4}}>{l}</div>
              );
            })}
          </div>
        </Fx>
      </In>
      <In at="paste" x={X} y={Y + 35 * LH + 54}><T s={22} c={C.dim} w={600}>the verbose proof of list_nth_mut1, 35 lines: the same two facts recur</T></In>
      <In at="lemma" x={1260} y={300} w={560}>
        <div style={{background: P.panel, border: `2px solid ${rgba(C.green, 0.6)}`, borderRadius: 16, padding: '18px 24px'}}>
          <T s={22} w={700} c={C.dim} style={{textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8}}>prove it once</T>
          <CodeLine t="theorem my_lemma1 …" s={26} abs={false} />
          <CodeLine t="theorem my_lemma2 …" s={26} abs={false} />
        </div>
      </In>
      <In at="lemma" d={16} x={1260} y={470}><CodeLine t="attribute [local agrind] my_lemma1 my_lemma2" s={22} abs={false} /></In>
      {['run step*?', 'read it', 'automate', 'refold'].map((t, k) => (
        <In key={k} at={['paste', 'read', 'lemma', 'fold'][k]} d={4} x={1260} y={580 + k * 78}>
          <Chip color={k === 3 ? C.teal : C.slate} size={30}>{`${k + 1}  ${t}`}</Chip>
        </In>
      ))}
    </>
  );
};

// ================================================================ S0303 The same proof, twice
const GROUPS = [[0, 7], [7, 14], [14, 21], [21, 28], [28, 35]];
export const S0303: React.FC = () => {
  const S = useS();
  const f0 = S.at('four');
  const gone = (i: number) => {
    const g = GROUPS.findIndex(([a, b]) => i >= a && i < b);
    return interpolate(S.f, [f0 + g * 9, f0 + g * 9 + 10], [0, 1], CL);
  };
  const removed = GROUPS.reduce((n, [a, b], g) => n + (S.f >= f0 + g * 9 + 10 ? b - a : 0), 0);
  const count = S.on('four') ? Math.max(4, 35 - Math.round(removed * 31 / 35)) : 35;
  const LH = 19;
  // the four tactic lines (the file's /- … -/ comment block between them is left out, marked by its absence)
  const shortLines = shortProof.split('\n').slice(5).filter(l => !/^\s*(\/-|`step\*`|encounters|proof script)/.test(l));
  return (
    <>
      <H at={0}>The same proof, twice</H>
      <In at="long" x={100} y={250}>
        <div style={{width: 760, background: P.panel, borderRadius: 14, padding: '14px 20px', border: `2px solid ${rgba(C.slate, 0.4)}`, opacity: 1 - S.lin('four', 12, 46)}}>
          {VLINES.map((l, i) => {
            const gnn = gone(i);
            return <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 15, lineHeight: `${LH * (1 - gnn)}px`, height: LH * (1 - gnn), overflow: 'hidden', whiteSpace: 'pre', opacity: 1 - gnn, transform: `translateX(${gnn * 300}px)`}}>{paintLean(l)}</div>;
          })}
        </div>
      </In>
      <Counter x={900} y={260} t={`${count} lines`} o={S.lin('long', 10)} />
      <In at="four" d={50} x={900} y={400} w={920}>
        <CodePanel x={0} y={0} w={920} s={28} title="list_nth_mut1_spec'' (folded)" code={shortLines.join('\n')} />
      </In>
      <In at="both" x={900} y={340}><T s={26} c={C.dim} w={600}>both from the tutorial's solutions file</T></In>
    </>
  );
};
