import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {C, FONT, MONO, rgba, useS, H, Svg, Arrow, In} from '../kit';
import {GoalView} from '../GoalView';
import {CodePanel} from '../lean';
import {P, monoStack} from '../palette';
import {ToolRack, Fx, Illus, Lab, HOOKS, lerp, clamp01} from '../motifs';
import {RackCorner, LeanAt, typed, bump, Pill} from './common';

// ---------------------------------------------------------------- S0001 One goal, many tools
export const S0001: React.FC = () => {
  const S = useS();
  const tries = ['simp', 'exact?', 'decide'];
  return (
    <>
      <Illus x={140} y={262} o={S.lin('goal', 10)} />
      <GoalView x={140} y={310} w={880} s={40} hyps={[{t: 'x : U32', at: 'goal'}, {t: 'h : x.val < 100', at: 'goal', d: 4}]} goals={[{t: 'x.val + 1 ≤ U32.max', at: 'goal', d: 8}]} />
      {S.on('fail') ? <Lab x={150} y={612} s={24} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>attempts</Lab> : null}
      {tries.map((t, i) => {
        const d = i * 20;
        if (!S.on('fail', d)) return null;
        const p = S.sp('fail', d);
        const grey = S.on('fail', d + 20) || i === tries.length - 1 && S.on('rack') ? 0.45 : 1;
        return (
          <div key={t} style={{position: 'absolute', left: 150, top: 652 + i * 54, display: 'flex', gap: 22, alignItems: 'center', opacity: Math.min(1, p * 1.5) * grey, transform: `translateX(${(1 - p) * -20}px)`}}>
            <span style={{fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 800, color: P.tactic}}>{t}</span>
            <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.red}}>✗</span>
            <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>goal unchanged</span>
          </div>
        );
      })}
      <ToolRack x={1100} y={300} scale={0.92} scene="S0001" draw="rack" />
    </>
  );
};

// ---------------------------------------------------------------- S0002 Title
const Word: React.FC<{t: string; mode: 'peel' | 'split' | 'lift'; k: string; c: string}> = ({t, mode, k, c}) => {
  const S = useS();
  const p = S.sp(k, 0, {damping: 12});
  if (!S.on(k)) return <span style={{opacity: 0, fontSize: 150, fontWeight: 800}}>{t}</span>;
  const b = bump(S.lin(k, 26, 4));
  const base: React.CSSProperties = {display: 'inline-block', fontFamily: FONT, fontSize: 150, fontWeight: 800, color: c, lineHeight: 1, opacity: Math.min(1, p * 1.5)};
  if (mode === 'peel') {
    return (
      <span style={{position: 'relative', display: 'inline-block'}}>
        <span style={{...base, color: rgba(c, 0.35)}}>{t}</span>
        <span style={{...base, position: 'absolute', left: 0, top: 0, transformOrigin: '0% 100%', transform: `rotate(${-7 * b}deg) translateY(${-8 * b}px)`, textShadow: `0 ${10 * b}px ${18 * b}px rgba(0,0,0,0.55)`}}>{t}</span>
      </span>
    );
  }
  if (mode === 'split') {
    const gap = 9 * b;
    return (
      <span style={{position: 'relative', display: 'inline-block'}}>
        <span style={{...base, opacity: 0}}>{t}</span>
        <span style={{...base, position: 'absolute', left: 0, top: 0, clipPath: 'inset(0 50% 0 0)', transform: `translateX(${-gap}px)`}}>{t}</span>
        <span style={{...base, position: 'absolute', left: 0, top: 0, clipPath: 'inset(0 0 0 50%)', transform: `translateX(${gap}px)`}}>{t}</span>
      </span>
    );
  }
  return <span style={{...base, transform: `translateY(${-12 * b}px)`}}>{t}</span>;
};
export const S0002: React.FC = () => {
  const S = useS();
  return (
    <>
      <ToolRack x={1180} y={560} scale={0.8} scene="S0002" o={0.22} />
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', gap: 44, alignItems: 'baseline'}}>
        <Word t="Peel," mode="peel" k="peel" c={C.teal} />
        <Word t="Split," mode="split" k="split" c={C.green} />
        <Word t="Lift" mode="lift" k="lift" c={C.violet} />
      </div>
      <In at="sub" x={126} y={500}><div style={{fontFamily: FONT, fontSize: 52, fontWeight: 600, color: C.dim}}>The tactics behind Aeneas proofs</div></In>
      <In at="sub" d={6} x={126} y={580}><div style={{width: 520, height: 6, borderRadius: 3, background: rgba(C.teal, 0.7)}} /></In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Calls, bounds, bits and lists
const CARDS = [
  {k: 'call', t: 'let y ← g x; …', hook: 0, c: C.teal, label: 'a call'},
  {k: 'bound', t: 'x.val + 1 ≤ U32.max', hook: 1, c: C.blue, label: 'a bound'},
  {k: 'bits', t: '(x &&& 255#u32).val ≤ 255', hook: 3, c: C.violet, label: 'bits'},
  {k: 'list', t: '(l.set i v)[i] = v', hook: 2, c: C.gold, label: 'a list'},
];
export const S0101: React.FC = () => {
  const S = useS();
  const shrink = S.ease('spec', 20, 70);
  const glow = bump(S.lin('spec', 40, 22));
  const RX = 1100, RY = 330, RS = 0.92;
  const pos = [[100, 300], [100, 450], [100, 600], [100, 750]];
  return (
    <>
      <div style={{position: 'absolute', left: lerp(560, 100, shrink), top: lerp(420, 140, shrink), padding: '10px 26px', borderRadius: 16, boxShadow: glow > 0 ? `0 0 ${40 * glow}px ${rgba(C.gold, 0.55 * glow)}` : undefined, border: `2px solid ${rgba(C.gold, 0.6 * glow)}`, opacity: S.lin('spec', 10)}}>
        <LeanAt x={0} y={0} t="f x ⦃ r => P r ⦄" s={lerp(72, 40, shrink)} style={{position: 'relative'}} />
      </div>
      <In at="spec" d={74} x={126} y={226} from="fade"><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>it succeeds, and its result r satisfies P</div></In>
      {CARDS.map((c, i) => {
        const dealt = S.sp('deal', i * 5);
        if (!S.on('deal', i * 5)) return null;
        const named = S.on(c.k) ? S.lin(c.k, 10) : 0;
        const [x, y] = pos[i];
        return (
          <div key={c.k} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, dealt * 1.4), transform: `translate(${(1 - dealt) * -60}px, ${(1 - dealt) * 30}px)`}}>
            <GoalView x={x} y={y} w={760} s={26} title={<span style={{color: named > 0 ? c.c : undefined}}>{c.label}</span>} goals={[{t: c.t}]} noGoals={false}
              style={{borderTop: named > 0 ? `6px solid ${rgba(c.c, named)}` : undefined}} />
          </div>
        );
      })}
      <ToolRack x={RX} y={RY} scale={RS} scene="S0101" />
      <Svg>
        {CARDS.map((c, i) => {
          const hx = RX + (24 + c.hook * 148 + 74 - 6) * RS, hy = RY + 76 * RS;
          const [x, y] = pos[i];
          const sx = x + 760, sy = y + 64;
          return <Arrow key={c.k} x1={sx} y1={sy} x2={hx} y2={hy + 22} at={c.k} d={6} color={c.c} w={3} bend={-20 + i * 12} dur={18} />;
        })}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- S0201 What step does
const NAMES = ['U32.add_spec', 'Vec.push_spec', 'Array.index_usize_spec', 'my_func_spec', 'Vec.index_usize_spec'];
const THM = `@[step]
theorem my_func_spec (x : U32) (h : x.val < 100) :
  my_func x ⦃ r => r.val = x.val + 1 ⦄ := by ...`;
export const S0201: React.FC = () => {
  const S = useS();
  const q = typed(S, 'search', 'my_func x', 0.35);
  const keep = (n: string, i: number) => n === 'my_func_spec' || !S.on('search', 20 + i * 9);
  const burst = S.on('match') ? clamp01(1 - S.lin('match', 18, 6)) * clamp01(S.lin('match', 6)) : 0;
  const ix = NAMES.indexOf('my_func_spec');
  return (
    <>
      <H color={C.teal}>What step does</H>
      <Illus x={100} y={262} o={S.lin('bind', 10)} />
      <GoalView x={100} y={306} w={900} s={32}
        hyps={[{t: 'x : U32'}, {t: 'z : U32', at: 'apart', d: 4}, {t: 'hz : z.val = x.val + 1', at: 'apart', d: 10}]}
        goals={[{t: 'let z ← my_func x; …', out: 'apart', hl: 'bind', hlUntil: 'apart'}, {t: '…', at: 'apart', d: 14, c: C.dim}, {t: 'x.val < 100', at: 'apart', d: 18}]} />
      {S.on('apart', 18) ? <Lab x={720} y={590} s={24} c={C.amber} o={S.lin('apart', 10, 18)}>precondition, now a goal</Lab> : null}
      {/* the search box */}
      <In at="search" x={1080} y={306} w={720}>
        <div style={{boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.slate, 0.5)}`, padding: '14px 22px'}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>@[step] theorems</div>
          <div style={{marginTop: 10, fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.text, borderBottom: `2px solid ${rgba(C.teal, 0.6)}`, paddingBottom: 6}}><svg width={30} height={30} style={{verticalAlign: '-4px', marginRight: 10}}><circle cx={12} cy={12} r={9} fill="none" stroke={C.teal} strokeWidth={3.5} /><line x1={19} y1={19} x2={28} y2={28} stroke={C.teal} strokeWidth={4} strokeLinecap="round" /></svg>{q}<span style={{opacity: S.f % 20 < 10 ? 1 : 0}}>▏</span></div>
          <div style={{position: 'relative', height: NAMES.length * 46 + 10, marginTop: 10}}>
            {NAMES.map((n, i) => {
              const k = keep(n, i);
              const goneP = k ? 0 : S.lin('search', 8, 20 + i * 9);
              const top = n === 'my_func_spec' ? lerp(i * 46, 0, S.ease('search', 16, 64)) : i * 46;
              return <div key={n} style={{position: 'absolute', left: 0, top, fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: n === 'my_func_spec' && S.on('match') ? C.gold : C.slate, opacity: 1 - goneP}}>{n}</div>;
            })}
            {burst > 0 ? (
              <div style={{position: 'absolute', left: -20, top: -30, opacity: burst}}>
                <Fx w={360} h={110} effects={[starburst({rays: 18, colors: ['#8a6d2a', '#0d1328'], rotation: 20 * burst, smoothness: 0.6})]}>
                  <div style={{width: 360, height: 110}} />
                </Fx>
              </div>
            ) : null}
            {S.on('match') ? <div style={{position: 'absolute', left: 0, top: 0, fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 800, color: C.gold}}>{NAMES[ix]}</div> : null}
          </div>
        </div>
      </In>
      <CodePanel x={100} y={700} w={1260} s={28} title="spec" code={THM} o={S.lin('tag', 12)} hl={[{at: 'tag', a: 1, b: 1, c: C.green}]} />
      <RackCorner scene="S0201" />
    </>
  );
};

// ---------------------------------------------------------------- S0202 Five forms
const FORMS = [
  {k: 'stem', suf: '', c: C.teal, note: 'apply the matching spec'},
  {k: 'as', suf: ' as ⟨ x, h1, h2 ⟩', c: C.gold, note: 'name the result and hypotheses'},
  {k: 'with', suf: ' with my_theorem', c: C.violet, note: 'use a specific theorem'},
  {k: 'star', suf: '*', c: C.blue, note: 'repeat'},
  {k: 'q', suf: '*?', c: C.green, note: 'repeat, and print the script'},
];
export const S0202: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.teal}>Five forms of step</H>
      <div style={{position: 'absolute', left: 140, top: 320, width: 1640, height: 560, borderRadius: 20, background: P.panel, border: `2px solid ${rgba(C.slate, 0.4)}`, opacity: S.lin('stem', 10)}} />
      {FORMS.map((r, i) => {
        const y = 360 + i * 100;
        const suf = r.suf ? typed(S, r.k, r.suf, 1.1, 6) : '';
        const noteP = S.on(r.k) ? S.lin(r.k, 14, 10) : 0;
        return (
          <React.Fragment key={r.k}>
            <div style={{position: 'absolute', left: 200, top: y, fontFamily: monoStack(MONO), fontSize: 52, fontWeight: 800, whiteSpace: 'pre', opacity: S.lin('stem', 10, i * 3)}}>
              <span style={{color: P.tactic}}>step</span><span style={{color: r.c}}>{suf}</span>
            </div>
            <div style={{position: 'absolute', left: 1000, top: y + 10, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 600, color: P.comment, opacity: noteP}}>-- {r.note}</div>
          </React.Fragment>
        );
      })}
    </>
  );
};
