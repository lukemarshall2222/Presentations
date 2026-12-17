// Shared goal view for the Aeneas pair: hypotheses above a thin rule, goals below, as Lean's editor shows them.
// Copy unchanged; add behaviour in separate files.
//   <GoalView x y w hyps={[{t:'h : x.val < 100', at:'cue'}]} goals={[{t:'x.val + 1 ≤ U32.max', closeAt:'done'}]} />
//   A line appears on `at`, leaves (collapsing) on `out`, is lit (amber bar) from `hl` until `hlUntil`.
//   A goal with `closeAt` gets a green check, then fades and collapses. With no goals open, "no goals" shows in green.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {P, monoStack} from './palette';
import {paintLean} from './lean';

type K = string | number;
export type GL = {t: string; at?: K; d?: number; out?: K; hl?: K; hlUntil?: K; c?: string; closeAt?: K; bad?: K};

const Row: React.FC<{g: GL; s: number; goal: boolean}> = ({g, s, goal}) => {
  const S = useS();
  const lh = s * 1.42;
  const appear = g.at === undefined ? 1 : S.sp(g.at, g.d ?? 0);
  if (g.at !== undefined && !S.on(g.at, g.d ?? 0)) return null;
  const close = g.closeAt !== undefined ? S.lin(g.closeAt, 10) : 0;
  const leave = g.out !== undefined ? S.ease(g.out, 12) : g.closeAt !== undefined ? S.ease(g.closeAt, 14, 14) : 0;
  const lit = g.hl !== undefined && S.on(g.hl) && !(g.hlUntil !== undefined && S.on(g.hlUntil)) ? S.lin(g.hl, 8) : 0;
  const bad = g.bad !== undefined ? S.lin(g.bad, 8) : 0;
  const ix = g.t.indexOf(' : ');
  const body = goal ? paintLean(g.t, g.c ?? P.goal)
    : ix > 0 && ix < 24 ? [<span key="n" style={{color: rgba(P.hyp, 0.85), fontWeight: 700}}>{g.t.slice(0, ix)}</span>, <span key="c" style={{color: C.dim}}> : </span>, ...paintLean(g.t.slice(ix + 3), g.c ?? P.hyp)]
    : paintLean(g.t, g.c ?? P.hyp);
  return (
    <div style={{position: 'relative', height: lh * (1 - leave), opacity: Math.min(1, appear * 1.5) * (1 - leave), transform: `translateX(${(1 - appear) * -26}px)`, overflow: 'visible'}}>
      <div style={{position: 'absolute', left: -14, top: 2, bottom: 2, width: 6, borderRadius: 3, background: bad > 0 ? rgba(P.bad, bad) : rgba(C.gold, lit)}} />
      <div style={{fontFamily: monoStack(MONO), fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: goal ? P.goal : P.hyp, background: lit > 0 ? rgba(C.gold, 0.09 * lit) : undefined, opacity: 1 - 0.45 * close}}>
        {goal ? <span style={{color: C.dim, fontWeight: 700}}>{'⊢ '}</span> : null}{body}
      </div>
      {close > 0 ? <div style={{position: 'absolute', right: 6, top: 0, fontFamily: FONT, fontWeight: 900, fontSize: s * 1.05, lineHeight: `${lh}px`, color: P.ok, opacity: close, transform: `scale(${0.6 + 0.4 * close})`}}>✓</div> : null}
    </div>
  );
};

export const GoalView: React.FC<{x: number; y: number; w: number; h?: number; s?: number; hyps?: GL[]; goals?: GL[]; o?: number; title?: React.ReactNode; noGoals?: boolean; count?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h, s = 30, hyps = [], goals = [], o = 1, title, noGoals = true, count = true, style, children}) => {
    const S = useS();
    const open = goals.filter(g => (g.at === undefined || S.on(g.at, g.d ?? 0)) && !(g.closeAt !== undefined && S.on(g.closeAt, 20)) && !(g.out !== undefined && S.on(g.out, 12))).length;
    const anyShown = goals.some(g => g.at === undefined || S.on(g.at, g.d ?? 0));
    const none = noGoals && anyShown && open === 0;
    const noneP = none ? 1 : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: P.panel, border: `2px solid ${rgba(C.teal, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', padding: `${s * 0.5}px ${s * 0.9}px ${s * 0.7}px ${s * 1.1}px`, ...style}}>
        <div style={{fontFamily: FONT, fontSize: s * 0.7, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: s * 0.35, display: 'flex', justifyContent: 'space-between'}}>
          <span>{title ?? 'goal view'}</span>
          {count ? <span style={{color: none ? P.ok : C.teal}}>{none ? 'no goals' : `${open} goal${open === 1 ? '' : 's'}`}</span> : null}
        </div>
        {hyps.map((g, i) => <Row key={'h' + i} g={g} s={s} goal={false} />)}
        <div style={{height: 2, background: P.rule, margin: `${s * 0.3}px 0 ${s * 0.3}px`, borderRadius: 1}} />
        {goals.map((g, i) => <Row key={'g' + i} g={g} s={s} goal />)}
        {none ? <div style={{fontFamily: monoStack(MONO), fontSize: s, color: P.ok, fontWeight: 700, opacity: noneP}}>no goals</div> : null}
        {children}
      </div>
    );
  };
